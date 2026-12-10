// Optional cloud sync with the Neon backend (Lakebase Postgres + Object Storage).
// The app stays offline-first: localStorage is the source of truth on the device,
// the cloud keeps a copy (progress) and the Speaking recordings.
import { API_URL } from './config.js';
import { get, replace, subscribe } from './store.js';

const META = 'ieltsgt.sync';   // { key, rev, dirty, last }
const listeners = new Set();
let meta = readMeta();
let applying = false, timer = null, status = meta.key ? 'idle' : 'off';

function readMeta() { try { return JSON.parse(localStorage.getItem(META)) || {}; } catch { return {}; } }
function writeMeta(patch) { meta = { ...meta, ...patch }; localStorage.setItem(META, JSON.stringify(meta)); emit(); }
function setStatus(s) { status = s; emit(); }
function emit() { listeners.forEach(fn => fn(info())); }

export class ConflictError extends Error { constructor(rev) { super('conflict'); this.rev = rev; } }

export const enabled = () => !!meta.key;
export const key = () => meta.key || '';
export function info() { return { enabled: enabled(), status, rev: meta.rev || 0, dirty: !!meta.dirty, last: meta.last || null }; }
export function onChange(fn) { listeners.add(fn); return () => listeners.delete(fn); }

function newKey() {
  const b = crypto.getRandomValues(new Uint8Array(32));
  return btoa(String.fromCharCode(...b)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
export const validKey = k => /^[A-Za-z0-9_-]{43,128}$/.test(k);

async function api(path, init = {}) {
  if (!meta.key) throw new Error('Synchro non activée');
  const res = await fetch(new URL(path, API_URL), { ...init, headers: { authorization: `Bearer ${meta.key}`, ...(init.headers || {}) } });
  if (res.status === 409) { const b = await res.json(); throw new ConflictError(b.rev); }
  if (res.status === 404 && (init.method || 'GET') === 'GET') return null;
  if (!res.ok) throw new Error(`Serveur : ${res.status}`);
  return res.status === 204 ? null : res.json();
}

// ---- progress ----
export async function push({ force = false } = {}) {
  setStatus('syncing');
  try {
    const r = await api('v1/state', { method: 'PUT', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ state: get(), rev: meta.rev || 0, force }) });
    writeMeta({ rev: r.rev, dirty: false, last: r.updatedAt }); setStatus('idle'); return r;
  } catch (e) { setStatus(e instanceof ConflictError ? 'conflict' : navigator.onLine ? 'error' : 'offline'); throw e; }
}

export async function pull() {
  setStatus('syncing');
  try {
    const r = await api('v1/state');
    if (r) { applying = true; try { replace(r.state); } finally { applying = false; } writeMeta({ rev: r.rev, dirty: false, last: r.updatedAt }); }
    setStatus('idle'); return r;
  } catch (e) { setStatus(navigator.onLine ? 'error' : 'offline'); throw e; }
}

/** Turn sync on with a fresh key and upload this device's progress. */
export async function enable() { writeMeta({ key: newKey(), rev: 0, dirty: true, last: null }); return push(); }

/** Use an existing key (from another device): cloud copy replaces local progress. */
export async function link(k) {
  if (!validKey(k)) throw new Error('Clé invalide');
  writeMeta({ key: k, rev: 0, dirty: false, last: null });
  const r = await pull();
  if (!r) { writeMeta({ dirty: true }); await push(); }
  return r;
}

export function disable() { clearTimeout(timer); localStorage.removeItem(META); meta = {}; setStatus('off'); }

export async function erase() { await api('v1/account', { method: 'DELETE' }); disable(); }

// ---- Speaking recordings (Object Storage) ----
export async function uploadRecording(blob, { label = '', duration = 0, transcript = '' } = {}) {
  const fd = new FormData();
  const type = (blob.type || 'audio/webm').split(';')[0];
  fd.append('file', new Blob([blob], { type }), 'take');
  fd.append('label', label); fd.append('duration', String(Math.round(duration))); fd.append('transcript', transcript);
  return api('v1/recordings', { method: 'POST', body: fd });
}
export async function listRecordings() { const r = await api('v1/recordings'); return r ? r.recordings : []; }
export const deleteRecording = id => api(`v1/recordings/${encodeURIComponent(id)}`, { method: 'DELETE' });

// ---- background sync: debounce local changes, catch up on start / reconnect ----
function schedule() {
  clearTimeout(timer);
  timer = setTimeout(() => { if (enabled() && navigator.onLine && status !== 'conflict') push().catch(() => {}); }, 4000);
}

async function catchUp() {
  if (!enabled() || !navigator.onLine) return;
  try {
    const r = await api('v1/state');
    if (r && r.rev > (meta.rev || 0)) {
      if (meta.dirty) return setStatus('conflict');           // both sides changed: let the learner choose
      applying = true; try { replace(r.state); } finally { applying = false; }
      writeMeta({ rev: r.rev, dirty: false, last: r.updatedAt });
    } else if (meta.dirty) await push();
    setStatus('idle');
  } catch (e) { setStatus(e instanceof ConflictError ? 'conflict' : 'error'); }
}

export function init() {
  subscribe(() => { if (applying || !enabled()) return; if (!meta.dirty) writeMeta({ dirty: true }); schedule(); });
  window.addEventListener('online', catchUp);
  catchUp();
}
