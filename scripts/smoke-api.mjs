// End-to-end check of the deployed API: Postgres sync + Object Storage recordings.
// Usage: API_URL=https://...neon.tech/ npm run test:api
import { randomBytes } from "node:crypto";
import assert from "node:assert/strict";

const base = process.env.API_URL || "https://br-winter-hill-bep8g2tz-api.compute.c-9.us-east-2.aws.neon.tech/";
const key = randomBytes(32).toString("base64url");
const auth = { authorization: `Bearer ${key}` };
const call = (path, init = {}) => fetch(new URL(path, base), { ...init, headers: { ...auth, ...(init.headers || {}) } });
const step = (msg) => console.log("✓", msg);

// 1. health + auth
let r = await fetch(new URL("health", base));
assert.equal(r.status, 200); step(`GET /health → ${r.status} ${JSON.stringify(await r.json())}`);
r = await fetch(new URL("v1/state", base));
assert.equal(r.status, 401); step("GET /v1/state without key → 401");

// 2. Postgres: state round-trip + optimistic concurrency
r = await call("v1/state"); assert.equal(r.status, 404); step("GET /v1/state for new key → 404");
const state = { profile: { name: "Smoke", target: 7.5 }, attempts: [{ skill: "reading", band: 8 }] };
r = await call("v1/state", { method: "PUT", headers: { "content-type": "application/json" }, body: JSON.stringify({ state, rev: 0 }) });
const put1 = await r.json(); assert.equal(r.status, 200); assert.equal(put1.rev, 1); step(`PUT /v1/state → rev ${put1.rev}`);
r = await call("v1/state"); const got = await r.json();
assert.deepEqual(got.state, state); step("GET /v1/state → same JSON read back from Postgres");
r = await call("v1/state", { method: "PUT", headers: { "content-type": "application/json" }, body: JSON.stringify({ state, rev: 0 }) });
assert.equal(r.status, 409); step("PUT with stale rev → 409 conflict");

// 3. Object Storage: upload a real WAV, list, download via presigned URL, delete
const sr = 8000, n = sr; const wav = Buffer.alloc(44 + n * 2);
wav.write("RIFF", 0); wav.writeUInt32LE(36 + n * 2, 4); wav.write("WAVEfmt ", 8); wav.writeUInt32LE(16, 16);
wav.writeUInt16LE(1, 20); wav.writeUInt16LE(1, 22); wav.writeUInt32LE(sr, 24); wav.writeUInt32LE(sr * 2, 28);
wav.writeUInt16LE(2, 32); wav.writeUInt16LE(16, 34); wav.write("data", 36); wav.writeUInt32LE(n * 2, 40);
for (let i = 0; i < n; i++) wav.writeInt16LE(Math.round(8000 * Math.sin((2 * Math.PI * 440 * i) / sr)), 44 + i * 2);
const fd = new FormData();
fd.append("file", new Blob([wav], { type: "audio/wav" }), "test.wav");
fd.append("label", "Smoke test · Part 2"); fd.append("duration", "1"); fd.append("transcript", "hello world");
r = await call("v1/recordings", { method: "POST", body: fd });
const rec = await r.json(); assert.equal(r.status, 201); step(`POST /v1/recordings → 201 id ${rec.id} (${rec.sizeBytes} bytes)`);
r = await call("v1/recordings"); const list = await r.json();
assert.equal(list.recordings.length, 1); step("GET /v1/recordings → 1 row from Postgres");
r = await fetch(list.recordings[0].url); const bytes = Buffer.from(await r.arrayBuffer());
assert.equal(r.status, 200); assert.ok(bytes.equals(wav)); step(`presigned GET → ${r.status}, ${bytes.length} bytes, identical to upload`);
r = await call("v1/recordings", { method: "POST", body: (() => { const f = new FormData(); f.append("file", new Blob(["x"], { type: "text/html" }), "x.html"); return f; })() });
assert.equal(r.status, 415); step("POST non-audio → 415");
r = await call(`v1/recordings/${rec.id}`, { method: "DELETE" }); assert.equal(r.status, 204); step("DELETE /v1/recordings/:id → 204");
r = await fetch(list.recordings[0].url); assert.notEqual(r.status, 200); step(`object gone from bucket (presigned GET → ${r.status})`);

// 4. isolation: another key sees nothing
const other = { authorization: `Bearer ${randomBytes(32).toString("base64url")}` };
r = await fetch(new URL("v1/state", base), { headers: other }); assert.equal(r.status, 404); step("other key → cannot read this state (404)");

// 5. cleanup
r = await call("v1/account", { method: "DELETE" }); assert.equal(r.status, 204);
r = await call("v1/state"); assert.equal(r.status, 404); step("DELETE /v1/account → data erased");
console.log("All API checks passed.");
