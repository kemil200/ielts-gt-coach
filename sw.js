// Offline-first service worker. Bump VERSION when files change.
const VERSION = 'ieltsgt-v7';
const CORE = [
  './', './index.html', './manifest.webmanifest', './css/app.css',
  './js/app.js', './js/ui.js', './js/store.js', './js/scoring.js', './js/srs.js', './js/tts.js', './js/data.js', './js/dict.js', './js/asr.js', './js/cloud.js', './js/config.js', './js/piper.js', './js/pwa.js', './js/piper-worker.js', './js/views/voices.js',
  './js/vendor/gsap.min.js',
  './js/views/home.js', './js/views/learn.js', './js/views/practice.js', './js/views/test.js', './js/views/writing.js',
  './js/views/speaking.js', './js/views/vocab.js', './js/views/grammar.js', './js/views/progress.js', './js/views/drills.js', './js/views/resources.js', './js/views/plan.js', './js/langtool.js',
  './js/data/lessons.js', './js/data/reading.js', './js/data/listening.js', './js/data/writing.js',
  './js/data/speaking.js', './js/data/vocab.js', './js/data/grammar.js', './js/data/paraphrase.js', './js/data/repair.js',
  './icons/icon.svg', './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-512.png', './icons/apple-touch-icon.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION && k !== 'ieltsgt-dict' && k !== 'ieltsgt-fonts' && k !== 'ieltsgt-asr' && k !== 'ieltsgt-piper' && k !== 'ieltsgt-piper-rt').map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Google Fonts: cache at runtime so the app keeps its typography offline
  if (url.host === 'fonts.googleapis.com' || url.host === 'fonts.gstatic.com') {
    e.respondWith(caches.open('ieltsgt-fonts').then(async c => {
      const hit = await c.match(req); if (hit) return hit;
      try { const res = await fetch(req); if (res.ok || res.type === 'opaque') c.put(req, res.clone()); return res; } catch { return hit || Response.error(); }
    }));
    return;
  }
  // Dictionary API: cache-first (shared limit of 1,000 requests/hour per IP)
  if (url.host === 'freedictionaryapi.com') {
    e.respondWith(caches.open('ieltsgt-dict').then(async c => {
      const hit = await c.match(req); if (hit) return hit;
      try { const res = await fetch(req); if (res.ok || res.status === 404) c.put(req, res.clone()); return res; } catch { return Response.error(); }
    }));
    return;
  }
  if (url.origin !== location.origin) return;

  // Piper engine (ONNX Runtime + espeak-ng phonemizer, ~33 MB): cache-first, kept across versions.
  // Voice models themselves are stored by js/piper.js in the 'ieltsgt-piper' cache.
  if (url.pathname.includes('/js/vendor/piper/')) {
    e.respondWith(caches.open('ieltsgt-piper-rt').then(async c => {
      const hit = await c.match(req, { ignoreSearch: true }); if (hit) return hit;
      const res = await fetch(req); if (res.ok) c.put(req, res.clone()); return res;
    }));
    return;
  }

  // Heavy speech-recognition assets (5.8 MB engine + 40 MB model): cache-first, kept across versions
  if (url.pathname.endsWith('/js/vendor/vosk.js') || url.pathname.includes('/models/')) {
    e.respondWith(caches.open('ieltsgt-asr').then(async c => {
      const hit = await c.match(req, { ignoreSearch: true }); if (hit) return hit;
      const res = await fetch(req); if (res.ok) c.put(req, res.clone()); return res;
    }));
    return;
  }

  // Network-first (always fresh when online, 3 s timeout), cache fallback offline
  e.respondWith(caches.open(VERSION).then(async c => {
    const net = fetch(req).then(res => { if (res.ok) c.put(req, res.clone()); return res; });
    const timeout = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), 3000));
    try { return await Promise.race([net, timeout]); }
    catch {
      const hit = await c.match(req, { ignoreSearch: true });
      if (hit) return hit;
      if (req.mode === 'navigate') { const shell = await c.match('./index.html'); if (shell) return shell; }
      try { return await net; } catch { return Response.error(); }
    }
  }));
});
