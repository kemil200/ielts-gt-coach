import { $, $$, icon, animateIn, animateOut, esc, setTitle } from './ui.js';
import { get, streak, subscribe } from './store.js';
import { stopAll } from './tts.js';
import * as cloud from './cloud.js';
import { initPwaMode } from './pwa.js';

import * as home from './views/home.js';
import * as learn from './views/learn.js';
import * as practice from './views/practice.js';
import * as test from './views/test.js';
import * as writing from './views/writing.js';
import * as speaking from './views/speaking.js';
import * as vocab from './views/vocab.js';
import * as grammar from './views/grammar.js';
import * as progress from './views/progress.js';
import * as voices from './views/voices.js';
import * as drills from './views/drills.js';
import * as resources from './views/resources.js';
import * as plan from './views/plan.js';

// route pattern -> [render(view, params) => cleanup?, tab, title, back]
const routes = [
  [/^\/$/, home.render, 'home', 'IELTS GT Coach'],
  [/^\/welcome$/, progress.onboarding, 'home', 'Bienvenue'],
  [/^\/learn$/, learn.list, 'learn', 'Cours'],
  [/^\/learn\/([\w-]+)$/, learn.lesson, 'learn', 'Leçon', '#/learn'],
  [/^\/practice$/, practice.render, 'practice', 'Entraînement'],
  [/^\/(reading|listening)$/, test.list, 'practice', null, '#/practice'],
  [/^\/(reading|listening)\/([\w-]+)$/, test.run, 'practice', null, null],
  [/^\/mock\/(reading|listening)$/, test.mock, 'practice', 'Test complet', '#/practice'],
  [/^\/writing$/, writing.list, 'practice', 'Writing', '#/practice'],
  [/^\/writing\/(task1|task2)\/([\w-]+)$/, writing.run, 'practice', 'Writing', '#/writing'],
  [/^\/writing\/phrases$/, writing.phrases, 'practice', 'Expressions utiles', '#/writing'],
  [/^\/speaking$/, speaking.list, 'practice', 'Speaking', '#/practice'],
  [/^\/speaking\/p1$/, speaking.part1, 'practice', 'Speaking — Part 1', '#/speaking'],
  [/^\/speaking\/p2\/([\w-]+)$/, speaking.part2, 'practice', 'Speaking — Part 2 & 3', '#/speaking'],
  [/^\/speaking\/pron$/, speaking.pron, 'practice', 'Prononciation', '#/speaking'],
  [/^\/vocab$/, vocab.render, 'vocab', 'Vocabulaire'],
  [/^\/vocab\/study$/, vocab.study, 'vocab', 'Révision', '#/vocab'],
  [/^\/vocab\/list$/, vocab.list, 'vocab', 'Tous les mots', '#/vocab'],
  [/^\/vocab\/audio$/, vocab.audio, 'vocab', 'Mode audio', '#/vocab'],
  [/^\/paraphrase$/, drills.paraphrase, 'practice', 'Paraphrases', '#/practice'],
  [/^\/repair$/, drills.repair, 'practice', 'Phrases à réparer', '#/practice'],
  [/^\/upgrade$/, drills.upgrade, 'practice', 'Band 6 → 8', '#/practice'],
  [/^\/resources$/, resources.render, 'practice', 'Ressources', '#/practice'],
  [/^\/plan$/, plan.render, 'home', "Plan d'examen", '#/'],
  [/^\/grammar$/, grammar.list, 'practice', 'Grammaire', '#/practice'],
  [/^\/grammar\/([\w-]+)$/, grammar.point, 'practice', 'Grammaire', '#/grammar'],
  [/^\/progress$/, progress.render, 'progress', 'Progrès'],
  [/^\/errors$/, progress.errors, 'progress', 'Carnet d\'erreurs', '#/progress'],
  [/^\/settings$/, progress.settings, 'progress', 'Réglages', '#/progress'],
  [/^\/voices$/, voices.render, 'progress', 'Voix Piper', '#/settings']
];

const TABS = [
  ['home', '#/', 'home', 'Accueil'],
  ['learn', '#/learn', 'book', 'Cours'],
  ['practice', '#/practice', 'target', 'S\'entraîner'],
  ['vocab', '#/vocab', 'cards', 'Mots'],
  ['progress', '#/progress', 'chart', 'Progrès']
];

let cleanup = null;
let navToken = 0;

function shell() {
  document.body.innerHTML = `
    <a class="sr-only" href="#view">Aller au contenu</a>
    <header class="topbar">
      <a id="back" class="icon-btn" href="#/" aria-label="Retour" hidden>${icon('left')}</a>
      <div class="title" id="title">IELTS GT Coach</div>
      <span class="streak-chip" id="streak" title="Jours d'affilée">${icon('flame', 18)}<span>0</span></span>
      <a class="icon-btn" href="#/settings" aria-label="Réglages">${icon('settings', 20)}</a>
    </header>
    <main id="view" tabindex="-1"></main>
    <nav class="tabbar" aria-label="Navigation principale">
      ${TABS.map(([id, href, ic, label]) => `<a class="tab" data-tab="${id}" href="${href}"><span class="pill">${icon(ic)}</span>${label}</a>`).join('')}
    </nav>
    <div id="toast" class="toast" role="status" aria-live="polite"></div>`;
}

function paintStreak() { const el = $('#streak span'); if (el) el.textContent = streak(); }

// setTitle lives in ui.js

async function navigate() {
  const token = ++navToken;
  const path = (location.hash.replace(/^#/, '') || '/').split('?')[0];
  if (!get().profile.onboarded && path !== '/welcome') { location.replace('#/welcome'); return; }

  const view = $('#view');
  if (typeof cleanup === 'function') { try { cleanup(); } catch {} }
  cleanup = null; stopAll();

  let match = null, r;
  for (r of routes) { const m = path.match(r[0]); if (m) { match = m; break; } }
  if (!match) { location.replace('#/'); return; }
  const [, renderFn, tab, title, back] = r;

  $$('.tab').forEach(t => t.setAttribute('aria-current', t.dataset.tab === tab ? 'page' : 'false'));
  const backEl = $('#back');
  const backHref = back ?? (match[1] === 'reading' || match[1] === 'listening' ? `#/${match[1]}` : null);
  backEl.hidden = !backHref; if (backHref) backEl.href = backHref;
  setTitle(title || (match[1] === 'reading' ? 'Reading' : match[1] === 'listening' ? 'Listening' : 'IELTS GT Coach'));

  await animateOut(view);
  if (token !== navToken) return;
  view.classList.remove('wide');
  view.innerHTML = '';
  view.style.opacity = ''; view.style.visibility = ''; view.style.transform = '';
  try {
    const out = await renderFn(view, ...match.slice(1));
    if (token !== navToken) return;
    cleanup = out;
  } catch (e) {
    console.error(e);
    view.innerHTML = `<div class="card"><h2>Oups</h2><p class="muted">Ce contenu n'a pas pu être chargé.</p><pre class="tiny">${esc(e.message)}</pre></div>`;
  }
  window.scrollTo(0, 0);
  animateIn(view);
  paintStreak();
}

function boot() {
  initPwaMode();
  cloud.init();
  const saved = localStorage.getItem('ieltsgt.theme');
  if (saved) document.documentElement.dataset.theme = saved;
  shell();
  subscribe(paintStreak);
  window.addEventListener('hashchange', navigate);
  navigate().then(() => { const s = document.getElementById('splash'); s && s.remove(); });

  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    navigator.serviceWorker.register('./sw.js').catch(err => console.warn('SW', err));
  }
}

boot();
