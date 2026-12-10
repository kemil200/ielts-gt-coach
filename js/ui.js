// DOM helpers, icons, motion.
const gsap = window.gsap;

export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

export function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

/** Tagged template: returns HTML string; interpolated arrays are joined. */
export function html(strings, ...vals) {
  return strings.reduce((out, s, i) => out + s + (i < vals.length ? (Array.isArray(vals[i]) ? vals[i].join('') : (vals[i] ?? '')) : ''), '');
}

// Icons: 24px stroke icons (Lucide-style geometry, drawn for this app).
const P = {
  home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h5v-6h4v6h5V9.5"/>',
  book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5"/><path d="M8 7h7"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
  cards: '<rect x="3" y="6" width="14" height="15" rx="2"/><path d="M7 3h12a2 2 0 0 1 2 2v12"/>',
  chart: '<path d="M4 20V10"/><path d="M10 20V4"/><path d="M16 20v-7"/><path d="M22 20H2"/>',
  headphones: '<path d="M3 14v-2a9 9 0 0 1 18 0v2"/><rect x="2" y="14" width="5" height="7" rx="2"/><rect x="17" y="14" width="5" height="7" rx="2"/>',
  read: '<path d="M2 4h7a3 3 0 0 1 3 3v14a2 2 0 0 0-2-2H2z"/><path d="M22 4h-7a3 3 0 0 0-3 3v14a2 2 0 0 1 2-2h8z"/>',
  pen: '<path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>',
  mic: '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0"/><path d="M12 18v4"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  check: '<path d="m5 12 5 5 9-10"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>',
  right: '<path d="m9 6 6 6-6 6"/>',
  left: '<path d="m15 6-6 6 6 6"/>',
  play: '<path d="M7 4v16l13-8z"/>',
  pause: '<path d="M7 4h3v16H7zM14 4h3v16h-3z"/>',
  stop: '<rect x="6" y="6" width="12" height="12" rx="1.5"/>',
  flame: '<path d="M12 22c4 0 7-2.7 7-6.6 0-3.6-2.4-5.5-3.8-7.7-.5 1.8-1.5 3-2.7 3.3.5-3.5-.9-6.6-3.5-8-.2 3.3-1.8 5.1-3.3 7C4.6 11.4 5 13 5 15.4 5 19.3 8 22 12 22z"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>',
  alert: '<path d="M12 3 2 20h20z"/><path d="M12 10v4M12 17.5v.01"/>',
  grammar: '<path d="M4 7V4h16v3"/><path d="M9 20h6"/><path d="M12 4v16"/>',
  list: '<path d="M8 6h13M8 12h13M8 18h13"/><path d="M3 6h.01M3 12h.01M3 18h.01"/>',
  volume: '<path d="M11 5 6 9H2v6h4l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a10 10 0 0 1 0 14"/>',
  copy: '<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"/>',
  flag: '<path d="M5 21V4"/><path d="M5 4h11l-2 4 2 4H5"/>',
  refresh: '<path d="M21 12a9 9 0 1 1-2.6-6.4"/><path d="M21 4v5h-5"/>',
  download: '<path d="M12 4v12"/><path d="m7 11 5 5 5-5"/><path d="M4 20h16"/>',
  upload: '<path d="M12 20V8"/><path d="m7 13 5-5 5 5"/><path d="M4 4h16"/>',
  trophy: '<path d="M8 21h8M12 17v4"/><path d="M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'
};

export function icon(name, size = 22, label = '') {
  const a11y = label ? `role="img" aria-label="${esc(label)}"` : 'aria-hidden="true"';
  return `<svg class="ico" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ${a11y}>${P[name] || ''}</svg>`;
}

export const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Page enter: header then staggered cards. */
export function animateIn(root) {
  if (!gsap || reducedMotion()) return;
  const tl = gsap.timeline({ defaults: { duration: 0.42, ease: 'power3.out' } });
  tl.fromTo(root, { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.3, clearProps: 'transform' });
  const items = $$('.anim', root);
  if (items.length) tl.fromTo(items, { autoAlpha: 0, y: 18, scale: 0.98 }, { autoAlpha: 1, y: 0, scale: 1, stagger: 0.05, ease: 'back.out(1.3)', clearProps: 'transform' }, '<0.05');
}

export function animateOut(root) {
  if (!gsap || reducedMotion() || !root.firstElementChild) return Promise.resolve();
  return new Promise(res => gsap.to(root, { autoAlpha: 0, y: -8, duration: 0.14, ease: 'power2.in', onComplete: res }));
}

export function pop(el) {
  if (!gsap || reducedMotion() || !el) return;
  gsap.fromTo(el, { scale: 0.9 }, { scale: 1, duration: 0.45, ease: 'elastic.out(1, 0.5)' });
}

export function shake(el) {
  if (!gsap || reducedMotion() || !el) return;
  gsap.fromTo(el, { x: -6 }, { x: 0, duration: 0.5, ease: 'elastic.out(1.2, 0.3)' });
}

/** Count a number up inside an element. */
export function countUp(el, to, { decimals = 0, duration = 0.9 } = {}) {
  if (!el) return;
  if (!gsap || reducedMotion()) { el.textContent = Number(to).toFixed(decimals); return; }
  const o = { v: 0 };
  gsap.to(o, { v: to, duration, ease: 'power2.out', onUpdate: () => (el.textContent = o.v.toFixed(decimals)) });
}

/** Animate SVG progress rings: elements with data-ring="0..1". */
export function rings(root) {
  $$('[data-ring]', root).forEach(c => {
    const r = +c.getAttribute('r'); const len = 2 * Math.PI * r; const p = Math.max(0, Math.min(1, +c.dataset.ring));
    c.style.strokeDasharray = len;
    if (!gsap || reducedMotion()) { c.style.strokeDashoffset = len * (1 - p); return; }
    gsap.fromTo(c, { strokeDashoffset: len }, { strokeDashoffset: len * (1 - p), duration: 1.1, ease: 'power3.out', delay: 0.15 });
  });
}

export function bars(root) {
  $$('[data-bar]', root).forEach(b => {
    const p = Math.max(0, Math.min(1, +b.dataset.bar));
    if (!gsap || reducedMotion()) { b.style.transform = `scaleX(${p})`; return; }
    gsap.fromTo(b, { scaleX: 0 }, { scaleX: p, duration: 0.9, ease: 'power3.out', delay: 0.1 });
  });
}

let toastTimer;
export function toast(msg, kind = '') {
  let t = $('#toast');
  t.className = `toast show ${kind}`; t.textContent = msg;
  if (gsap && !reducedMotion()) gsap.fromTo(t, { y: 30, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.35, ease: 'back.out(1.6)' });
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    const hide = () => { t.className = 'toast'; t.style.opacity = ''; t.style.visibility = ''; t.style.transform = ''; };
    if (gsap && !reducedMotion()) gsap.to(t, { autoAlpha: 0, y: 20, duration: 0.25, ease: 'power2.in', onComplete: hide });
    else hide();
  }, 2600);
}

export function ring(p, { size = 64, stroke = 7, label = '', sub = '', color = 'var(--primary)' } = {}) {
  const r = (size - stroke) / 2;
  return `<div class="ring" style="width:${size}px;height:${size}px">
    <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" aria-hidden="true">
      <circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="var(--track)" stroke-width="${stroke}"/>
      <circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${color}" stroke-width="${stroke}" stroke-linecap="round" transform="rotate(-90 ${size / 2} ${size / 2})" data-ring="${p}"/>
    </svg>
    <div class="ring-label"><strong>${label}</strong>${sub ? `<small>${sub}</small>` : ''}</div>
  </div>`;
}

export function fmtTime(sec) {
  sec = Math.max(0, Math.round(sec));
  return `${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`;
}

export function shuffle(a) { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

export function wordCount(t) { return (String(t).trim().match(/[A-Za-zÀ-ÿ0-9'’-]+/g) || []).length; }

export const MODULES = {
  listening: { label: 'Listening', fr: 'Écoute', icon: 'headphones', color: 'var(--c-listen)' },
  reading: { label: 'Reading', fr: 'Lecture', icon: 'read', color: 'var(--c-read)' },
  writing: { label: 'Writing', fr: 'Écrit', icon: 'pen', color: 'var(--c-write)' },
  speaking: { label: 'Speaking', fr: 'Oral', icon: 'mic', color: 'var(--c-speak)' },
  overview: { label: 'Overview', fr: 'L\'examen', icon: 'target', color: 'var(--primary)' },
  grammar: { label: 'Grammar', fr: 'Grammaire', icon: 'grammar', color: 'var(--c-gram)' },
  vocab: { label: 'Vocabulaire', fr: 'Vocabulaire', icon: 'cards', color: 'var(--c-gram)' },
  strategy: { label: 'Strategy', fr: 'Stratégie', icon: 'trophy', color: 'var(--accent)' }
};

/** Simple countdown timer bound to an element. */
export function timer(el, seconds, { onEnd, countUp: up = false } = {}) {
  let left = seconds, elapsed = 0, id = null;
  const paint = () => { el.textContent = fmtTime(up ? elapsed : left); el.classList.toggle('warn', !up && left <= 60); };
  paint();
  const api = {
    start() { if (id) return api; id = setInterval(() => { elapsed++; left--; paint(); if (!up && left <= 0) { api.stop(); onEnd && onEnd(); } }, 1000); return api; },
    stop() { clearInterval(id); id = null; return api; },
    get elapsed() { return elapsed; },
    get left() { return left; }
  };
  return api;
}

export function setTitle(t) { const el = document.getElementById('title'); if (el) el.textContent = t; document.title = `${t} · IELTS GT Coach`; }
