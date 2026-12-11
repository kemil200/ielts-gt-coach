// Local persistence: everything stays on the device (localStorage), exportable as JSON.
const KEY = 'ieltsgt.v1';

const DEFAULT = () => ({
  version: 1,
  profile: { name: '', target: 7.5, examDate: '', dailyMinutes: 45, onboarded: false },
  lessonsDone: {},        // id -> { date, quiz: 0..1 }
  attempts: [],           // { id, kind, itemIds, score, total, band, date, sec }
  writing: [],            // { id, task, promptId, text, words, date, sec, self:{TA,CC,LR,GRA}, band }
  speaking: [],           // { id, part, promptId, date, sec, self:{FC,LR,GRA,P}, band }
  srs: {},                // vocabId -> { box, due, reps, lapses }
  errors: [],             // { id, kind, itemId, n, q, your, correct, explain, date, unsure, reviewed }
  grammarDone: {},        // id -> { date, score }
  activity: {},           // 'YYYY-MM-DD' -> minutes
  notes: {},
  drills: {}              // para|repair|upgrade -> itemId -> { seen, ok, last, lastOk }
});

let state = load();
const listeners = new Set();

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return DEFAULT();
    return deepMerge(DEFAULT(), JSON.parse(raw));
  } catch { return DEFAULT(); }
}

function deepMerge(base, extra) {
  for (const k of Object.keys(extra || {})) {
    if (base[k] && typeof base[k] === 'object' && !Array.isArray(base[k]) && typeof extra[k] === 'object' && !Array.isArray(extra[k])) {
      base[k] = deepMerge(base[k], extra[k]);
    } else base[k] = extra[k];
  }
  return base;
}

export function get() { return state; }

export function save() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { console.warn('save failed', e); }
  listeners.forEach(fn => fn(state));
}

export function update(fn) { fn(state); save(); }
export function subscribe(fn) { listeners.add(fn); return () => listeners.delete(fn); }

export const today = (d = new Date()) => {
  const z = new Date(d.getTime() - d.getTimezoneOffset() * 60000);
  return z.toISOString().slice(0, 10);
};

export const uid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);

export function logMinutes(min) {
  if (!min || min < 0) return;
  update(s => { const t = today(); s.activity[t] = Math.round(((s.activity[t] || 0) + min) * 10) / 10; });
}

/** Tick a task of today's plan (ids built in views/home.js). */
export function markPlan(...ids) {
  update(s => {
    const t = today();
    s.notes.planDone = s.notes.planDone || {};
    const list = new Set(s.notes.planDone[t] || []);
    ids.forEach(id => list.add(id));
    s.notes.planDone = { [t]: [...list] };   // keep only today
  });
}

export function streak() {
  const a = state.activity; let n = 0; const d = new Date();
  if (!a[today(d)]) d.setDate(d.getDate() - 1);           // today not done yet: streak still alive from yesterday
  while (a[today(d)] > 0) { n++; d.setDate(d.getDate() - 1); }
  return n;
}

export function exportJSON() {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `ielts-gt-sauvegarde-${today()}.json`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}

export async function importJSON(file) {
  const data = JSON.parse(await file.text());
  if (!data || typeof data !== 'object' || !data.profile) throw new Error('Fichier invalide');
  replace(data);
}

// Replace the whole local state (used by import and by the cloud pull).
export function replace(data) { state = deepMerge(DEFAULT(), data); save(); }

export function reset() { state = DEFAULT(); save(); }
