// Front-end build check: the PWA ships as native ES modules (no bundler), so
// "build" = syntax-check every module + make sure the service worker precaches
// every file it lists.
import { readdir, readFile, access } from "node:fs/promises";
import { execFileSync } from "node:child_process";
import { join } from "node:path";

async function walk(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) { if (e.name !== "vendor") out.push(...(await walk(p))); }
    else if (p.endsWith(".js")) out.push(p);
  }
  return out;
}

const files = [...(await walk("js")), "sw.js"];
for (const f of files) execFileSync(process.execPath, ["--check", f], { stdio: "inherit" });

const sw = await readFile("sw.js", "utf8");
const core = [...sw.matchAll(/'\.\/([^']*)'/g)].map((m) => m[1]).filter(Boolean);
const missing = [];
for (const p of core) { try { await access(p); } catch { missing.push(p); } }
if (missing.length) { console.error("sw.js precaches missing files:", missing); process.exit(1); }
console.log(`Front-end OK: ${files.length} modules parsed, ${core.length} precached files present.`);
