// Listening audio via the Web Speech API (voices come from the device; best on Chrome/Edge/Android).
let voices = [];
const ready = new Promise(res => {
  if (!('speechSynthesis' in window)) return res([]);
  const load = () => { voices = speechSynthesis.getVoices(); if (voices.length) res(voices); };
  load();
  speechSynthesis.onvoiceschanged = load;
  setTimeout(() => res(voices), 1500);
});

export const supported = () => 'speechSynthesis' in window;

const FEMALE = /female|woman|zira|susan|hazel|libby|sonia|natasha|karen|catherine|samantha|victoria|moira|tessa|fiona|serena|emma|aria|jenny|ava|olivia|amy|joanna|nicole|google uk english female|clara|emily|ruth|heera/i;
const MALE = /male|man|david|george|ryan|thomas|daniel|james|william|alex|fred|guy|brian|christopher|eric|mark|google uk english male|liam|connor|richard/i;

function pick(accent = 'en-GB', gender = 'female', avoid = []) {
  const en = voices.filter(v => /^en[-_]/i.test(v.lang));
  const sameLang = en.filter(v => v.lang.replace('_', '-').toLowerCase() === accent.toLowerCase());
  const pools = [sameLang, en.filter(v => v.lang.toLowerCase().startsWith('en-gb')), en];
  for (const pool of pools) {
    if (!pool.length) continue;
    const re = gender === 'male' ? MALE : FEMALE;
    const notFemale = v => !(gender === 'male' && /female/i.test(v.name));
    const byGender = pool.filter(v => re.test(v.name) && notFemale(v) && !avoid.includes(v));
    if (byGender.length) return byGender[0];
    const any = pool.filter(v => !avoid.includes(v));
    if (any.length) return any[0];
  }
  return null;
}

/**
 * Play a script: [{ s, text }] with speakers [{ id, voice, accent }].
 * Returns a controller { stop(), pause(), resume(), done: Promise }.
 */
export async function playScript(script, speakers, { rate = 1, onLine } = {}) {
  await ready;
  speechSynthesis.cancel();
  const map = {}; const used = [];
  for (const sp of speakers) {
    const v = pick(sp.accent, sp.voice, used);
    map[sp.id] = { voice: v, pitch: sp.voice === 'male' ? 0.9 : 1.08, lang: sp.accent || 'en-GB' };
    if (v) used.push(v);
  }
  let stopped = false; let i = 0;
  let resolveDone; const done = new Promise(r => (resolveDone = r));

  const next = () => {
    if (stopped || i >= script.length) { resolveDone(!stopped); return; }
    const line = script[i];
    const cfg = map[line.s] || Object.values(map)[0] || {};
    // Split long lines into sentences: avoids Chrome cutting utterances after ~15s.
    const parts = line.text.match(/[^.!?]+[.!?]*\s*/g) || [line.text];
    onLine && onLine(i);
    let j = 0;
    const speakPart = () => {
      if (stopped) return resolveDone(false);
      if (j >= parts.length) { i++; setTimeout(next, 350); return; }
      const u = new SpeechSynthesisUtterance(parts[j].trim());
      if (cfg.voice) u.voice = cfg.voice;
      u.lang = cfg.lang; u.rate = rate; u.pitch = cfg.pitch || 1;
      u.onend = () => { j++; speakPart(); };
      u.onerror = () => { j++; speakPart(); };
      speechSynthesis.speak(u);
    };
    speakPart();
  };
  next();

  return {
    done,
    stop() { stopped = true; speechSynthesis.cancel(); resolveDone(false); },
    pause() { speechSynthesis.pause(); },
    resume() { speechSynthesis.resume(); },
    get index() { return i; }
  };
}

export function speak(text, accent = 'en-GB', rate = 0.95) {
  if (!supported()) return;
  ready.then(() => {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    const v = pick(accent, 'female'); if (v) u.voice = v;
    u.lang = accent; u.rate = rate;
    speechSynthesis.speak(u);
  });
}

export function stopAll() { if (supported()) speechSynthesis.cancel(); }
