// Pronunciation data from FreeDictionaryAPI.com (English Wiktionary, CC BY-SA 4.0).
// The API returns IPA with accent tags (UK / US) but no audio files: sound is produced
// by the device's speech synthesis in the matching accent.
// Limit: 1,000 requests/hour per IP — every result is cached on the device.
const API = 'https://freedictionaryapi.com/api/v1/entries/en/';
const KEY = 'ieltsgt.dict.v1';
let cache = {};
try { cache = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch { cache = {}; }
const inflight = {};

function persist() { try { localStorage.setItem(KEY, JSON.stringify(cache)); } catch {} }

/** Headword used for lookup: "commute (v.)" -> "commute"; phrases are looked up as typed. */
export function headword(w) { return String(w).toLowerCase().replace(/\(.*?\)/g, '').replace(/[^a-z' -]/g, '').trim(); }

function parse(j) {
  const prons = (j.entries || []).flatMap(e => e.pronunciations || []).filter(p => p.type === 'ipa');
  const pick = re => [...new Set(prons.filter(p => (p.tags || []).some(t => re.test(t))).map(p => p.text))].slice(0, 2);
  let uk = pick(/received pronunciation|\buk\b|british|england|southern england/i);
  let us = pick(/general american|\bus\b|american/i);
  if (!uk.length && !us.length && prons.length) uk = [prons[0].text];
  const sense = (j.entries || []).flatMap(e => (e.senses || []).map(s => ({ pos: e.partOfSpeech, def: s.definition })))[0] || null;
  return { uk, us, url: j.source?.url || `https://en.wiktionary.org/wiki/${encodeURIComponent(j.word || '')}`, sense, t: Date.now() };
}

/** Returns { uk:[ipa], us:[ipa], url, sense } or null (not found / offline). */
export async function lookup(word) {
  const w = headword(word);
  if (!w) return null;
  if (cache[w] !== undefined) return cache[w];
  if (inflight[w]) return inflight[w];
  inflight[w] = (async () => {
    try {
      const res = await fetch(API + encodeURIComponent(w));
      if (res.status === 404) { cache[w] = null; persist(); return null; }
      if (!res.ok) return null;                     // 429 / 5xx: don't cache, retry later
      const data = parse(await res.json());
      cache[w] = data.uk.length || data.us.length ? data : null; persist();
      return cache[w];
    } catch { return null; }                        // offline
    finally { delete inflight[w]; }
  })();
  return inflight[w];
}

export const ATTRIBUTION = 'Prononciations : <a href="https://freedictionaryapi.com" target="_blank" rel="noopener">FreeDictionaryAPI.com</a> · Wiktionary (<a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a>)';
