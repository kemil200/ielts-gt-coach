// Speech output. Two engines:
//  - Piper (neural voices, offline once downloaded, identical on every device) when voices are installed;
//  - the Web Speech API (device voices; best on Chrome/Edge/Android) as fallback.
import * as piper from './piper.js';

const PREF = 'ieltsgt.tts';  // 'auto' | 'piper' | 'web'
export const preference = () => localStorage.getItem(PREF) || 'auto';
export function setEngine(v) { localStorage.setItem(PREF, v); }
async function usePiper() {
  if (preference() === 'web' || !piper.supported()) return false;
  try { return (await piper.installed()).size > 0; } catch { return false; }
}
const sleep = ms => new Promise(r => setTimeout(r, ms));
const sentences = t => (String(t).match(/[^.!?]+[.!?]*\s*/g) || [String(t)]).map(x => x.trim()).filter(Boolean);
let piperCtl = null;  // the Piper playback currently running, so stopAll() can cut it
let voices = [];
const ready = new Promise(res => {
  if (!('speechSynthesis' in window)) return res([]);
  const load = () => { voices = speechSynthesis.getVoices(); if (voices.length) res(voices); };
  load();
  speechSynthesis.onvoiceschanged = load;
  setTimeout(() => res(voices), 1500);
});

const webSupported = () => 'speechSynthesis' in window;
export const supported = () => webSupported() || piper.supported();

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
export async function playScript(script, speakers, opts = {}) {
  stopAll();
  if (await usePiper()) {
    try { const ctl = await playScriptPiper(script, speakers, opts); if (ctl) return ctl; }
    catch (e) { console.warn('Piper indisponible, voix du navigateur utilisées', e); }
  }
  return playScriptWeb(script, speakers, opts);
}

/** Piper: synthesise sentence k+1 in the worker while sentence k is playing. */
async function playScriptPiper(script, speakers, { rate = 1, onLine } = {}) {
  const map = await piper.cast(speakers);
  if (!map) return null;
  const parts = [];
  script.forEach((line, i) => {
    const segs = sentences(line.text);
    segs.forEach((text, j) => parts.push({ i, text, v: map[line.s] || Object.values(map)[0], last: j === segs.length - 1 }));
  });
  if (!parts.length) return null;
  let stopped = false, current = null, lineIdx = -1, resolveDone;
  const done = new Promise(r => (resolveDone = r));
  const synthAt = k => (parts[k] ? piper.synth(parts[k].v.key, parts[k].text, { speaker: parts[k].v.speaker || 0, rate }) : null);
  piper.audioCtx();
  const first = synthAt(0);
  await first;  // surface a broken engine to playScript() so it can fall back to device voices
  (async () => {
    let next = first;
    for (let k = 0; k < parts.length && !stopped; k++) {
      let audio = null;
      try { audio = await next; } catch (e) { console.warn('Piper', e); }
      next = synthAt(k + 1);
      if (stopped) break;
      if (!audio) continue;
      if (parts[k].i !== lineIdx) { lineIdx = parts[k].i; onLine && onLine(lineIdx); }
      current = piper.playPcm(audio); await current.ended; current = null;
      await sleep(parts[k].last ? 350 : 90);
    }
    if (piperCtl === ctl) piperCtl = null;
    resolveDone(!stopped);
  })();
  const ctl = {
    done,
    stop() { stopped = true; current && current.stop(); resolveDone(false); if (piperCtl === ctl) piperCtl = null; },
    pause() { piper.audioCtx().suspend(); },
    resume() { piper.audioCtx().resume(); },
    get index() { return lineIdx; }
  };
  piperCtl = ctl;
  return ctl;
}

async function playScriptWeb(script, speakers, { rate = 1, onLine } = {}) {
  await ready;
  if (!webSupported()) return { done: Promise.resolve(false), stop() {}, pause() {}, resume() {}, index: 0 };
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

export function speak(text, accent = 'en-GB', rate = 0.95, gender = 'female') {
  stopAll();
  (async () => {
    if (await usePiper()) {
      try {
        const ctl = await playScriptPiper([{ s: 'a', text }], [{ id: 'a', accent, voice: gender }], { rate: Math.min(1.2, rate + 0.05) });
        if (ctl) return;
      } catch (e) { console.warn('Piper', e); }
    }
    speakWeb(text, accent, rate, gender);
  })();
}

function speakWeb(text, accent, rate, gender) {
  if (!webSupported()) return;
  ready.then(() => {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    const v = pick(accent, gender); if (v) u.voice = v;
    u.lang = accent; u.rate = rate;
    speechSynthesis.speak(u);
  });
}

export function stopAll() {
  if (piperCtl) piperCtl.stop();
  if (webSupported()) speechSynthesis.cancel();
}
