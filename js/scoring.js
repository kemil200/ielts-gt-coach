// Band conversion. Raw-score tables are the commonly published approximations
// (IELTS adjusts them per test version, so treat results as estimates).

const LISTENING = [ [39, 9], [37, 8.5], [35, 8], [32, 7.5], [30, 7], [26, 6.5], [23, 6], [18, 5.5], [16, 5], [13, 4.5], [10, 4], [8, 3.5], [6, 3], [4, 2.5], [0, 0] ];
// General Training Reading needs more correct answers than Academic for the same band.
const GT_READING = [ [40, 9], [39, 8.5], [37, 8], [36, 7.5], [34, 7], [32, 6.5], [30, 6], [27, 5.5], [23, 5], [19, 4.5], [15, 4], [12, 3.5], [9, 3], [6, 2.5], [0, 0] ];

export function rawToBand(raw40, kind) {
  const table = kind === 'listening' ? LISTENING : GT_READING;
  for (const [min, band] of table) if (raw40 >= min) return band;
  return 0;
}

/** Scale a partial score (e.g. 9/13) to /40, then convert. */
export function estimateBand(score, total, kind) {
  if (!total) return 0;
  return rawToBand(Math.round((score / total) * 40), kind);
}

export function roundOverall(avg) {
  // IELTS rounds the average of the 4 skills to the nearest half band (.25 -> .5, .75 -> next whole)
  const f = avg - Math.floor(avg);
  if (f < 0.25) return Math.floor(avg);
  if (f < 0.75) return Math.floor(avg) + 0.5;
  return Math.floor(avg) + 1;
}

export function criteriaBand(obj) {
  const v = Object.values(obj || {}).filter(x => typeof x === 'number');
  if (!v.length) return 0;
  // Writing/Speaking: mean of criteria rounded DOWN to the nearest half band
  return Math.floor((v.reduce((a, b) => a + b, 0) / v.length) * 2) / 2;
}

export function normalize(s) {
  return String(s ?? '').toLowerCase()
    .replace(/[’']/g, "'")
    .replace(/[^a-z0-9£$€%:.'\- ]/g, ' ')
    .replace(/\s+/g, ' ')
    .replace(/(\d)[ ,](?=\d)/g, '$1')       // "4 7 1 9" / "4,719" -> "4719"
    .replace(/^(the|a|an) /, '')
    .replace(/[.\s]+$/, '')
    .trim();
}

export function isCorrect(question, given, type) {
  const g = normalize(given);
  if (!g) return false;
  const ans = question.answer;
  if (Array.isArray(ans)) return ans.some(a => normalize(a) === g);
  if (type === 'tfng' || type === 'ynng') return g === normalize(ans);
  return g === normalize(ans);
}

/** Latest band estimate per skill from saved attempts (mean of the last 3). */
export function skillBands(state) {
  const out = {};
  for (const k of ['listening', 'reading']) {
    const xs = state.attempts.filter(a => a.kind === k).slice(-3);
    out[k] = xs.length ? avgHalf(xs.map(x => x.band)) : null;
  }
  const w = state.writing.filter(x => x.band).slice(-3);
  out.writing = w.length ? avgHalf(w.map(x => x.band)) : null;
  const sp = state.speaking.filter(x => x.band).slice(-3);
  out.speaking = sp.length ? avgHalf(sp.map(x => x.band)) : null;
  const known = Object.values(out).filter(v => v != null);
  out.overall = known.length === 4 ? roundOverall(known.reduce((a, b) => a + b, 0) / 4) : null;
  return out;
}

function avgHalf(xs) { return Math.round((xs.reduce((a, b) => a + b, 0) / xs.length) * 2) / 2; }
