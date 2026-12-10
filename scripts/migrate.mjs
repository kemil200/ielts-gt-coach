// Applies api/schema.sql over the direct (unpooled) connection.
// Usage: npm run db:migrate   (reads .env.local written by `neon deploy`)
import { readFile } from "node:fs/promises";
import pg from "pg";

const url = process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL;
if (!url) throw new Error("DATABASE_URL_UNPOOLED is missing: run `neon env pull` first");

const sql = await readFile(new URL("../api/schema.sql", import.meta.url), "utf8");
const client = new pg.Client({ connectionString: url });
await client.connect();
try {
  await client.query(sql);
  const { rows } = await client.query(
    "select table_name from information_schema.tables where table_schema = 'public' and table_name in ('sync_users','recordings') order by 1"
  );
  console.log("Schema OK:", rows.map((r) => r.table_name).join(", "));
} finally {
  await client.end();
}
