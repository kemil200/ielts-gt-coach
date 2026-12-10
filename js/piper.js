// Piper neural TTS: full official voice catalogue (rhasspy/piper-voices), on-demand downloads kept
// offline in Cache Storage, synthesis in a worker (piper-worker.js), playback with Web Audio.
export const BASE = 'https://huggingface.co/rhasspy/piper-voices/resolve/main/';
const CATALOG_URL = BASE + 'voices.json';
const CACHE = 'ieltsgt-piper';
const ROLES_KEY = 'ieltsgt.piper.roles';

// Genders of single-speaker English voices (from the voice names / dataset descriptions).
// Multi-speaker voices are left unassigned: pick a speaker yourself in the voice manager.
const GENDER = {
  'en_GB-alan': 'male', 'en_GB-alba': 'female', 'en_GB-cori': 'female', 'en_GB-jenny_dioco': 'female',
  'en_GB-northern_english_male': 'male', 'en_GB-southern_english_female': 'female',
  'en_US-amy': 'female', 'en_US-bryce': 'male', 'en_US-danny': 'male', 'en_US-hfc_female': 'female', 'en_US-hfc_male': 'male',
  'en_US-joe': 'male', 'en_US-john': 'male', 'en_US-kathleen': 'female', 'en_US-kristin': 'female', 'en_US-kusal': 'male',
  'en_US-lessac': 'female', 'en_US-ljspeech': 'female', 'en_US-mike': 'male', 'en_US-norman': 'male',
  'en_US-reza_ibrahim': 'male', 'en_US-ryan': 'male'
};
// Recommended starter pack: two British and two American voices of each gender (~380 MB).
export const STARTER = ['en_GB-jenny_dioco-medium', 'en_GB-alan-medium', 'en_GB-northern_english_male-medium', 'en_GB-alba-medium', 'en_US-amy-medium', 'en_US-ryan-medium'];
export const ROLES = [['en-GB', 'female', 'Britannique · femme'], ['en-GB', 'male', 'Britannique · homme'], ['en-US', 'female', 'Américaine · femme'], ['en-US', 'male', 'Américaine · homme']];

export const supported = () => typeof Worker !== 'undefined' && typeof WebAssembly !== 'undefined' && 'caches' in self && !!(window.AudioContext || window.webkitAudioContext);

// ---------- catalogue ----------
let catalogP = null;
export function catalog() {
  if (!catalogP) catalogP = (async () => {
    const cache = await caches.open(CACHE);
    let res = null;
    try { res = await fetch(CATALOG_URL); if (res.ok) await cache.put(CATALOG_URL, res.clone()); else res = null; } catch { res = null; }
    if (!res) res = await cache.match(CATALOG_URL);
    if (!res) throw new Error('Catalogue Piper indisponible (connexion requise la première fois)');
    const json = await res.json();
    return Object.values(json).map(v => {
      const onnx = Object.keys(v.files).find(f => f.endsWith('.onnx'));
      const card = Object.keys(v.files).find(f => f.endsWith('MODEL_CARD'));
      const gender = GENDER[`${v.language.code}-${v.name}`] || null;
      return {
        key: v.key, name: v.name, quality: v.quality, lang: v.language, numSpeakers: v.num_speakers,
        speakers: Object.entries(v.speaker_id_map || {}).sort((a, b) => a[1] - b[1]).map(([n, id]) => ({ name: n, id })),
        modelUrl: BASE + onnx, configUrl: BASE + onnx + '.json', cardUrl: card ? BASE + card : null,
        size: v.files[onnx].size_bytes, gender
      };
    }).sort((a, b) => (a.lang.family === 'en' ? 0 : 1) - (b.lang.family === 'en' ? 0 : 1) || a.lang.code.localeCompare(b.lang.code) || a.name.localeCompare(b.name) || qRank(a.quality) - qRank(b.quality));
  })().catch(e => { catalogP = null; throw e; });
  return catalogP;
}
const qRank = q => ({ x_low: 0, low: 1, medium: 2, high: 3 }[q] ?? 4);
export async function voice(key) { return (await catalog()).find(v => v.key === key) || null; }

// ---------- installed voices ----------
export async function installed() {
  const cache = await caches.open(CACHE);
  const urls = new Set((await cache.keys()).map(r => r.url));
  return new Set((await catalog()).filter(v => urls.has(v.modelUrl) && urls.has(v.configUrl)).map(v => v.key));
}

export async function download(key, onProgress, signal) {
  const v = await voice(key); if (!v) throw new Error('Voix inconnue');
  const cache = await caches.open(CACHE);
  if (navigator.storage?.persist) navigator.storage.persist().catch(() => {});
  const cfg = await fetch(v.configUrl, { signal }); if (!cfg.ok) throw new Error(`Configuration introuvable (${cfg.status})`);
  const res = await fetch(v.modelUrl, { signal }); if (!res.ok || !res.body) throw new Error(`Modèle introuvable (${res.status})`);
  const total = +res.headers.get('content-length') || v.size;
  const reader = res.body.getReader(); const chunks = []; let loaded = 0;
  for (;;) {
    const { done, value } = await reader.read(); if (done) break;
    chunks.push(value); loaded += value.length; onProgress && onProgress(loaded, total);
  }
  await cache.put(v.configUrl, cfg);
  await cache.put(v.modelUrl, new Response(new Blob(chunks), { headers: { 'content-type': 'application/octet-stream', 'content-length': String(loaded) } }));
  return v;
}

export async function remove(key) {
  const v = await voice(key); if (!v) return;
  const cache = await caches.open(CACHE);
  await Promise.all([cache.delete(v.modelUrl), cache.delete(v.configUrl)]);
  rpc({ type: 'drop', key }).catch(() => {});
  const roles = getRoles(); let changed = false;
  for (const k of Object.keys(roles)) if (roles[k]?.key === key) { delete roles[k]; changed = true; }
  if (changed) setRoles(roles);
}

// ---------- roles: which voice reads which kind of speaker ----------
export function getRoles() { try { return JSON.parse(localStorage.getItem(ROLES_KEY)) || {}; } catch { return {}; } }
export function setRoles(r) { localStorage.setItem(ROLES_KEY, JSON.stringify(r)); }
export const roleKey = (accent, gender) => `${accent}|${gender}`;

/** Effective roles: the learner's own choice when that voice is installed, otherwise an automatic pick
 *  (same accent and gender first, then same gender). Automatic picks are never stored, so installing
 *  a better-matching voice later takes over by itself. Each role carries `auto: true|false`. */
export async function autoRoles() {
  const inst = await installed(); const cat = await catalog(); const chosen = getRoles(); const roles = {};
  for (const [accent, gender] of ROLES) {
    const k = roleKey(accent, gender);
    if (chosen[k] && inst.has(chosen[k].key)) { roles[k] = { ...chosen[k], auto: false }; continue; }
    const code = accent.replace('-', '_');
    const pool = cat.filter(v => inst.has(v.key) && v.gender === gender);
    const pick = pool.find(v => v.lang.code === code && v.quality === 'medium') || pool.find(v => v.lang.code === code) || pool.find(v => v.lang.family === 'en') || pool[0];
    if (pick) roles[k] = { key: pick.key, speaker: 0, auto: true };
  }
  return roles;
}

/** Voices for a script's speakers: accent (en-GB/en-US/en-AU/en-IE) + gender, distinct voices when possible. */
export async function cast(speakers) {
  const inst = await installed(); if (!inst.size) return null;
  const cat = await catalog(); const roles = await autoRoles();
  const used = new Set(); const map = {};
  const alt = (gender) => cat.filter(v => inst.has(v.key) && v.lang.family === 'en' && v.gender === gender);
  for (const sp of speakers) {
    const accent = sp.accent === 'en-US' ? 'en-US' : sp.accent === 'en-GB' ? 'en-GB' : null;
    const order = accent ? [roleKey(accent, sp.voice)] : [roleKey('en-GB', sp.voice), roleKey('en-US', sp.voice)];
    let choice = null;
    for (const rk of order) { const r = roles[rk]; if (r && inst.has(r.key) && !used.has(`${r.key}#${r.speaker}`)) { choice = r; break; } }
    if (!choice) { const v = alt(sp.voice).find(x => !used.has(`${x.key}#0`)); if (v) choice = { key: v.key, speaker: 0 }; }
    if (!choice) { const r = roles[order[0]] || Object.values(roles)[0]; if (r) choice = r; }
    if (!choice) { const any = cat.find(v => inst.has(v.key) && v.lang.family === 'en'); if (any) choice = { key: any.key, speaker: 0 }; }
    if (choice) { used.add(`${choice.key}#${choice.speaker || 0}`); map[sp.id] = choice; }
  }
  return Object.keys(map).length ? map : null;
}

// ---------- worker RPC ----------
let worker = null, seq = 0; const pending = new Map();
function rpc(msg) {
  if (!worker) {
    worker = new Worker(new URL('./piper-worker.js', import.meta.url));
    worker.onmessage = ({ data }) => { const p = pending.get(data.id); if (!p) return; pending.delete(data.id); data.ok ? p.resolve(data) : p.reject(new Error(data.error)); };
    worker.onerror = e => { for (const p of pending.values()) p.reject(new Error(e.message || 'Erreur du moteur Piper')); pending.clear(); worker = null; };
  }
  return new Promise((resolve, reject) => { const id = ++seq; pending.set(id, { resolve, reject }); worker.postMessage({ ...msg, id }); });
}

export async function synth(key, text, { speaker = 0, rate = 1 } = {}) {
  const v = await voice(key); if (!v) throw new Error('Voix inconnue');
  const r = await rpc({ type: 'synth', key, modelUrl: v.modelUrl, configUrl: v.configUrl, text, speaker, rate });
  return { pcm: r.pcm, sampleRate: r.sampleRate };
}

// ---------- playback ----------
let ctx = null;
export function audioCtx() { if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)(); if (ctx.state === 'suspended') ctx.resume().catch(() => {}); return ctx; }

export function playPcm({ pcm, sampleRate }) {
  const c = audioCtx();
  const buf = c.createBuffer(1, pcm.length, sampleRate); buf.copyToChannel(pcm, 0);
  const src = c.createBufferSource(); src.buffer = buf; src.connect(c.destination);
  const ended = new Promise(res => (src.onended = res));
  src.start();
  return { src, ended, stop() { try { src.stop(); } catch {} } };
}
