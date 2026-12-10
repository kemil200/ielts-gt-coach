// Offline speech recognition: Vosk (Kaldi + OpenFST compiled to WebAssembly) via vosk-browser.
// The 40 MB English model is downloaded once, then served from the service-worker cache.
const LIB = new URL('../js/vendor/vosk.js', import.meta.url).href;
const MODEL = new URL('../models/vosk-model-small-en-us-0.15.tar.gz', import.meta.url).href;
const PREF = 'ieltsgt.asr';           // 'auto' | 'vosk' | 'web'
const READY = 'ieltsgt.vosk.ready';

let modelPromise = null;

export const webSupported = () => !!(window.SpeechRecognition || window.webkitSpeechRecognition);
export const voskSupported = () => typeof WebAssembly === 'object' && !!(window.AudioContext || window.webkitAudioContext);
export const isReady = () => { try { return localStorage.getItem(READY) === '1'; } catch { return false; } };

export function engine() {
  let p = 'auto'; try { p = localStorage.getItem(PREF) || 'auto'; } catch {}
  if (p === 'vosk' && voskSupported()) return 'vosk';
  if (p === 'web' && webSupported()) return 'web';
  if (isReady() && voskSupported()) return 'vosk';      // auto: prefer offline once the model is here
  if (webSupported()) return 'web';
  return voskSupported() ? 'vosk' : 'none';
}
export function setEngine(v) { try { localStorage.setItem(PREF, v); } catch {} }
export function preference() { try { return localStorage.getItem(PREF) || 'auto'; } catch { return 'auto'; } }

function loadScript(src) {
  if (window.Vosk) return Promise.resolve();
  return new Promise((res, rej) => {
    const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = () => rej(new Error('vosk.js introuvable'));
    document.head.appendChild(s);
  });
}

/** Load (and cache) the model. onStatus receives French status strings. */
export function loadModel(onStatus = () => {}) {
  if (modelPromise) return modelPromise;
  modelPromise = (async () => {
    onStatus('Chargement du moteur de reconnaissance…');
    await loadScript(LIB);
    onStatus(isReady() ? 'Ouverture du modèle anglais…' : 'Téléchargement du modèle anglais (≈ 40 Mo, une seule fois)…');
    const model = await window.Vosk.createModel(MODEL);
    try { localStorage.setItem(READY, '1'); } catch {}
    onStatus('Reconnaissance hors ligne prête');
    return model;
  })().catch(err => { modelPromise = null; throw err; });
  return modelPromise;
}

/**
 * Transcribe a live microphone stream offline.
 * Returns { stop(): Promise<string> }. onText(fullText) is called with partial + final text.
 */
export async function transcribe(stream, onText = () => {}, onStatus) {
  const model = await loadModel(onStatus);
  const Ctx = window.AudioContext || window.webkitAudioContext;
  const ctx = new Ctx();
  const rec = new model.KaldiRecognizer(ctx.sampleRate);
  let finalText = '', partial = '';
  const emit = () => onText((finalText + ' ' + partial).trim());
  rec.on('result', m => { const t = m.result?.text; if (t) finalText = (finalText + ' ' + t).trim(); partial = ''; emit(); });
  rec.on('partialresult', m => { partial = m.result?.partial || ''; emit(); });
  const source = ctx.createMediaStreamSource(stream);
  const node = ctx.createScriptProcessor(4096, 1, 1);
  node.onaudioprocess = e => { try { rec.acceptWaveform(e.inputBuffer); } catch {} };
  source.connect(node); node.connect(ctx.destination);
  return {
    async stop() {
      try { rec.retrieveFinalResult(); } catch {}
      await new Promise(r => setTimeout(r, 600));            // let the final result arrive
      try { node.disconnect(); source.disconnect(); } catch {}
      try { rec.remove(); } catch {}
      try { await ctx.close(); } catch {}
      return (finalText + ' ' + partial).trim();
    }
  };
}
