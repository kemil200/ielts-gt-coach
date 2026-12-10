// IELTS GT Coach API — Neon Function (Hono).
// - /v1/state       : cloud copy of the app's progress (Lakebase Postgres, jsonb)
// - /v1/recordings  : Speaking recordings (Neon Object Storage, private bucket "uploads")
//
// Auth model: the PWA has no accounts. Each learner generates a random 256-bit
// "sync key" on their device and sends it as `Authorization: Bearer <key>`.
// The server stores only its SHA-256, so the key is both the identity and the
// secret: whoever holds it (e.g. the same learner on another device) can read
// and write that learner's data, nobody else can.
import { Hono, type Context } from "hono";
import { cors } from "hono/cors";
import { bodyLimit } from "hono/body-limit";
import { createHash, randomUUID } from "node:crypto";
import { Pool } from "pg";
import { attachDatabasePool } from "@neon/functions";
import { Files } from "files-sdk";
import { neon } from "files-sdk/neon";

const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) throw new Error("DATABASE_URL is required");

const pool = new Pool({ connectionString: databaseUrl, max: 5 });
attachDatabasePool(pool);
const files = new Files({ adapter: neon({ bucket: "uploads" }) });

const ALLOWED_ORIGINS = [
  "https://kemil200.github.io",
  "http://127.0.0.1:5173",
  "http://localhost:5173",
];
const KEY_RE = /^[A-Za-z0-9_-]{43,128}$/;
const MAX_STATE_BYTES = 2 * 1024 * 1024;
const MAX_AUDIO_BYTES = 15 * 1024 * 1024;
const MAX_RECORDINGS = 300;
const URL_TTL = 3600;
const AUDIO_TYPES: Record<string, string> = {
  "audio/webm": "webm",
  "audio/ogg": "ogg",
  "audio/mp4": "m4a",
  "audio/mpeg": "mp3",
  "audio/wav": "wav",
};

type User = { id: string };
type Env = { Variables: { keyHash: string } };

const app = new Hono<Env>();

app.use(
  "*",
  cors({
    origin: (origin) => (ALLOWED_ORIGINS.includes(origin) ? origin : null),
    allowMethods: ["GET", "PUT", "POST", "DELETE", "OPTIONS"],
    allowHeaders: ["Authorization", "Content-Type"],
    maxAge: 86400,
  }),
);

app.onError((err, c) => {
  console.error(err);
  return c.json({ error: "server_error" }, 500);
});

// Liveness + database reachability. No data, no auth.
app.get("/health", async (c) => {
  const { rows } = await pool.query("select now() as now");
  return c.json({ ok: true, db: true, now: rows[0].now });
});

// Every /v1 route needs a well-formed sync key, checked before any DB work.
app.use("/v1/*", async (c, next) => {
  if (c.req.method === "OPTIONS") return next();
  const auth = c.req.header("authorization") ?? "";
  const key = auth.startsWith("Bearer ") ? auth.slice(7).trim() : "";
  if (!KEY_RE.test(key)) return c.json({ error: "unauthorized" }, 401);
  c.set("keyHash", createHash("sha256").update(key).digest("hex"));
  await next();
});

async function findUser(c: Context<Env>): Promise<User | null> {
  const { rows } = await pool.query("select id from sync_users where key_hash = $1", [c.get("keyHash")]);
  return rows[0] ?? null;
}

async function ensureUser(c: Context<Env>): Promise<User> {
  const { rows } = await pool.query(
    `insert into sync_users (key_hash) values ($1)
     on conflict (key_hash) do update set key_hash = excluded.key_hash
     returning id`,
    [c.get("keyHash")],
  );
  return rows[0];
}

// ---------- Progress sync (Postgres) ----------

app.get("/v1/state", async (c) => {
  const { rows } = await pool.query(
    "select state, rev, updated_at from sync_users where key_hash = $1",
    [c.get("keyHash")],
  );
  const row = rows[0];
  if (!row || row.state === null) return c.json({ error: "not_found" }, 404);
  return c.json({ state: row.state, rev: row.rev, updatedAt: row.updated_at });
});

app.put("/v1/state", bodyLimit({ maxSize: MAX_STATE_BYTES, onError: (c) => c.json({ error: "too_large" }, 413) }), async (c) => {
  const body = await c.req.json<{ state?: unknown; rev?: number; force?: boolean }>().catch(() => null);
  if (!body || typeof body.state !== "object" || body.state === null || Array.isArray(body.state)) {
    return c.json({ error: "bad_request" }, 400);
  }
  const user = await ensureUser(c);
  // Optimistic concurrency: refuse to overwrite a newer cloud copy unless forced.
  const params: unknown[] = [user.id, JSON.stringify(body.state)];
  let guard = "";
  if (!body.force) {
    params.push(Number.isInteger(body.rev) ? body.rev : 0);
    guard = "and rev = $3";
  }
  const { rows } = await pool.query(
    `update sync_users set state = $2::jsonb, rev = rev + 1, updated_at = now()
     where id = $1 ${guard} returning rev, updated_at`,
    params,
  );
  if (!rows[0]) {
    const cur = await pool.query("select rev, updated_at from sync_users where id = $1", [user.id]);
    return c.json({ error: "conflict", rev: cur.rows[0].rev, updatedAt: cur.rows[0].updated_at }, 409);
  }
  return c.json({ rev: rows[0].rev, updatedAt: rows[0].updated_at });
});

// ---------- Speaking recordings (Object Storage + Postgres row) ----------

type RecRow = {
  id: string; object_key: string; content_type: string; size_bytes: number;
  label: string | null; duration_sec: number | null; transcript: string | null; created_at: string;
};

async function withUrl(r: RecRow) {
  return {
    id: r.id,
    label: r.label,
    contentType: r.content_type,
    sizeBytes: r.size_bytes,
    durationSec: r.duration_sec,
    transcript: r.transcript,
    createdAt: r.created_at,
    url: await files.url(r.object_key, { expiresIn: URL_TTL }),
  };
}

app.post("/v1/recordings", bodyLimit({ maxSize: MAX_AUDIO_BYTES + 256 * 1024, onError: (c) => c.json({ error: "too_large" }, 413) }), async (c) => {
  const form = await c.req.parseBody().catch(() => null);
  const file = form?.file;
  if (!(file instanceof File) || file.size === 0) return c.json({ error: "bad_request" }, 400);
  const type = file.type.split(";")[0].trim().toLowerCase();
  const ext = AUDIO_TYPES[type];
  if (!ext) return c.json({ error: "unsupported_type" }, 415);
  if (file.size > MAX_AUDIO_BYTES) return c.json({ error: "too_large" }, 413);

  const user = await ensureUser(c);
  const count = await pool.query("select count(*)::int as n from recordings where user_id = $1", [user.id]);
  if (count.rows[0].n >= MAX_RECORDINGS) return c.json({ error: "quota_reached" }, 429);

  const str = (v: unknown, max: number) => (typeof v === "string" && v.trim() ? v.trim().slice(0, max) : null);
  const duration = Number(form?.duration);
  const key = `recordings/${user.id}/${randomUUID()}.${ext}`;

  await files.upload(key, new Uint8Array(await file.arrayBuffer()), { contentType: type });
  try {
    const { rows } = await pool.query<RecRow>(
      `insert into recordings (user_id, object_key, content_type, size_bytes, label, duration_sec, transcript)
       values ($1, $2, $3, $4, $5, $6, $7) returning *`,
      [user.id, key, type, file.size, str(form?.label, 200), Number.isFinite(duration) && duration > 0 ? duration : null, str(form?.transcript, 20000)],
    );
    return c.json(await withUrl(rows[0]), 201);
  } catch (err) {
    await files.delete(key).catch(() => {}); // keep bucket and table consistent
    throw err;
  }
});

app.get("/v1/recordings", async (c) => {
  const user = await findUser(c);
  if (!user) return c.json({ recordings: [] });
  const { rows } = await pool.query<RecRow>(
    "select * from recordings where user_id = $1 order by created_at desc limit 100",
    [user.id],
  );
  return c.json({ recordings: await Promise.all(rows.map(withUrl)) });
});

app.delete("/v1/recordings/:id", async (c) => {
  const id = c.req.param("id");
  if (!/^[0-9a-f-]{36}$/i.test(id)) return c.json({ error: "not_found" }, 404);
  const user = await findUser(c);
  if (!user) return c.json({ error: "not_found" }, 404);
  const { rows } = await pool.query<{ object_key: string }>(
    "delete from recordings where id = $1 and user_id = $2 returning object_key",
    [id, user.id],
  );
  if (!rows[0]) return c.json({ error: "not_found" }, 404);
  await files.delete(rows[0].object_key);
  return c.body(null, 204);
});

// Erase everything stored for this sync key (rows + audio files).
app.delete("/v1/account", async (c) => {
  const user = await findUser(c);
  if (!user) return c.body(null, 204);
  const { rows } = await pool.query<{ object_key: string }>("select object_key from recordings where user_id = $1", [user.id]);
  await Promise.all(rows.map((r) => files.delete(r.object_key)));
  await pool.query("delete from sync_users where id = $1", [user.id]);
  return c.body(null, 204);
});

app.notFound((c) => c.json({ error: "not_found" }, 404));

export default app;
