// Piper TTS inference worker (classic worker): text -> phoneme ids (espeak-ng, WASM) -> VITS ONNX model -> PCM.
// Runs off the main thread so animations and the UI stay smooth while a sentence is synthesised.
/* global importScripts, ort, createPiperPhonemize */
const VENDOR = new URL('./vendor/piper/', self.location.href).href;
importScripts(VENDOR + 'ort.wasm.min.js', VENDOR + 'piper_phonemize.js');

ort.env.wasm.wasmPaths = VENDOR;
// Multi-threading needs cross-origin isolation, which static hosting (GitHub Pages) does not provide.
ort.env.wasm.numThreads = self.crossOriginIsolated ? Math.min(4, navigator.hardwareConcurrency || 1) : 1;

const MODELS_CACHE = 'ieltsgt-piper';
const MAX_SESSIONS = 3;                 // a Listening script uses up to ~3 voices; each session holds ~60-130 MB
const sessions = new Map();             // key -> { session, config }
let phon = null;                        // { wasm, data } preloaded once

async function cachedBytes(url) {
  const cache = await caches.open(MODELS_CACHE);
  let res = await cache.match(url);
  if (!res) {
    res = await fetch(url);
    if (!res.ok) throw new Error(`Téléchargement impossible (${res.status})`);
    await cache.put(url, res.clone());
  }
  return res.arrayBuffer();
}

async function loadPhonemizer() {
  if (phon) return phon;
  const get = async f => { const r = await fetch(VENDOR + f); if (!r.ok) throw new Error('Phonémiseur introuvable'); return r.arrayBuffer(); };
  const [wasm, data] = await Promise.all([get('piper_phonemize.wasm'), get('piper_phonemize.data')]);
  phon = { wasm, data };
  return phon;
}

async function phonemeIds(text, voice) {
  const { wasm, data } = await loadPhonemizer();
  // One JSON line is printed per sentence; callMain is synchronous, so all lines are in when it returns.
  const lines = [];
  const m = await createPiperPhonemize({
    noInitialRun: true,
    wasmBinary: wasm,
    getPreloadedPackage: () => data.slice(0),
    locateFile: f => VENDOR + f,
    print: line => lines.push(line),
    printErr: () => {}
  });
  m.callMain(['-l', voice, '--input', JSON.stringify([{ text }]), '--espeak_data', '/espeak-ng-data']);
  const ids = [];
  for (const l of lines) { try { ids.push(...JSON.parse(l).phoneme_ids); } catch { /* not a result line */ } }
  if (!ids.length) throw new Error('Phonémisation vide');
  return ids;
}

async function getSession(key, modelUrl, configUrl) {
  if (sessions.has(key)) { const s = sessions.get(key); sessions.delete(key); sessions.set(key, s); return s; }
  const [model, cfg] = await Promise.all([cachedBytes(modelUrl), cachedBytes(configUrl)]);
  const config = JSON.parse(new TextDecoder().decode(cfg));
  const session = await ort.InferenceSession.create(model, { executionProviders: ['wasm'], graphOptimizationLevel: 'all' });
  const entry = { session, config };
  sessions.set(key, entry);
  while (sessions.size > MAX_SESSIONS) {
    const [oldKey, old] = sessions.entries().next().value;
    sessions.delete(oldKey); old.session.release?.();
  }
  return entry;
}

async function synth({ key, modelUrl, configUrl, text, speaker = 0, rate = 1 }) {
  const { session, config } = await getSession(key, modelUrl, configUrl);
  const ids = await phonemeIds(text, config.espeak.voice);
  const inf = config.inference || {};
  const feeds = {
    input: new ort.Tensor('int64', BigInt64Array.from(ids.map(BigInt)), [1, ids.length]),
    input_lengths: new ort.Tensor('int64', BigInt64Array.from([BigInt(ids.length)]), [1]),
    scales: new ort.Tensor('float32', Float32Array.from([inf.noise_scale ?? 0.667, (inf.length_scale ?? 1) / Math.max(0.5, rate), inf.noise_w ?? 0.8]), [3])
  };
  if ((config.num_speakers || 1) > 1) feeds.sid = new ort.Tensor('int64', BigInt64Array.from([BigInt(speaker)]), [1]);
  const out = await session.run(feeds);
  const pcm = new Float32Array(out.output.data);
  return { pcm, sampleRate: config.audio.sample_rate };
}

self.onmessage = async ({ data: msg }) => {
  try {
    if (msg.type === 'synth') {
      const { pcm, sampleRate } = await synth(msg);
      self.postMessage({ id: msg.id, ok: true, pcm, sampleRate }, [pcm.buffer]);
    } else if (msg.type === 'warm') {
      await loadPhonemizer();
      self.postMessage({ id: msg.id, ok: true });
    } else if (msg.type === 'drop') {
      const s = sessions.get(msg.key); if (s) { sessions.delete(msg.key); s.session.release?.(); }
      self.postMessage({ id: msg.id, ok: true });
    }
  } catch (e) {
    self.postMessage({ id: msg.id, ok: false, error: String(e?.message || e) });
  }
};
