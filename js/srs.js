// Leitner-style spaced repetition (5 boxes). Simple, robust, explainable.
import { get, update, today } from './store.js';

const INTERVALS = [0, 1, 3, 7, 16, 35]; // days for box 0..5

function addDays(n) { const d = new Date(); d.setDate(d.getDate() + n); return today(d); }

export function cardState(id) { return get().srs[id]; }

export function dueCards(vocab, { limitNew = 10 } = {}) {
  const s = get().srs; const t = today();
  const due = vocab.filter(v => s[v.id] && s[v.id].due <= t);
  const fresh = vocab.filter(v => !s[v.id]).slice(0, limitNew);
  return { due, fresh, queue: [...due, ...fresh] };
}

/** grade: 0 = à revoir, 1 = difficile, 2 = facile */
export function review(id, grade) {
  update(st => {
    const c = st.srs[id] || { box: 0, due: today(), reps: 0, lapses: 0 };
    if (grade === 0) { c.box = 1; c.lapses++; c.due = today(); }
    else if (grade === 1) { c.box = Math.max(1, c.box); c.due = addDays(INTERVALS[c.box]); }
    else { c.box = Math.min(5, c.box + 1); c.due = addDays(INTERVALS[c.box]); }
    c.reps++;
    st.srs[id] = c;
  });
}

export function stats(vocab) {
  const s = get().srs; const t = today();
  let learned = 0, mastered = 0, due = 0;
  for (const v of vocab) {
    const c = s[v.id]; if (!c) continue;
    learned++; if (c.box >= 4) mastered++; if (c.due <= t) due++;
  }
  return { learned, mastered, due, total: vocab.length };
}
