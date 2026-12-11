// Targeted drills: paraphrase recognition (Reading/Listening), sentence repair and band 6 → 8 rewrites (Writing).
// Each drill keeps a per-item history in state.drills so a session serves unseen items first, then past mistakes.
import { icon, esc, toast, shuffle, $$, pop, shake } from '../ui.js';
import { get, update, uid, today, logMinutes } from '../store.js';
import * as data from '../data.js';
import * as tts from '../tts.js';

const TYPE_FR = {
  synonym: 'Synonymes', 'word-form': 'Changement de nature du mot', 'active-passive': 'Actif ↔ passif', negative: 'Tournure négative',
  'general-specific': 'Général ↔ précis', 'number-time': 'Chiffres, dates, heures', phrase: 'Expression reformulée'
};
const ERR_FR = {
  articles: 'Articles', uncountable: 'Indénombrables', tense: 'Temps', agreement: 'Accord sujet–verbe', preposition: 'Préposition',
  'false-friend': 'Faux ami', 'word-order': 'Ordre des mots', collocation: 'Collocation', register: 'Registre', punctuation: 'Ponctuation',
  'word-form': 'Nature du mot', 'gerund-infinitive': '-ing ou to + infinitif', conditional: 'Conditionnel', relative: 'Relative',
  passive: 'Passif', comparison: 'Comparatif', spelling: 'Orthographe', plural: 'Pluriel', linker: 'Connecteur'
};
const FOCUS_FR = { lexical: 'Vocabulaire précis (LR)', grammar: 'Structures complexes (GRA)', cohesion: 'Enchaînement des idées (CC)', register: 'Registre', precision: 'Précision' };

function history(kind) { return get().drills?.[kind] || {}; }
function record(kind, id, ok) {
  update(s => {
    s.drills ||= {}; s.drills[kind] ||= {};
    const h = s.drills[kind][id] ||= { seen: 0, ok: 0, last: null, lastOk: null };
    h.seen++; if (ok) h.ok++; h.last = today(); h.lastOk = ok;
  });
}
/** Unseen items first, then items last answered wrong, then the rest (least seen first). */
function pickSession(items, kind, n) {
  const h = history(kind);
  const score = it => { const x = h[it.id]; if (!x) return 0; if (x.lastOk === false) return 1; return 2 + x.seen; };
  return shuffle(items).sort((a, b) => score(a) - score(b)).slice(0, n);
}
const progressText = (kind, total) => { const h = history(kind); const seen = Object.keys(h).length; const mastered = Object.values(h).filter(x => x.lastOk).length; return `${seen}/${total} vus · ${mastered} réussis à la dernière tentative`; };
const normalize = s => String(s).replace(/[’‘]/g, "'").replace(/[“”]/g, '"').replace(/\s+/g, ' ').replace(/\s+([,.;:!?])/g, '$1').trim();

// Word-level diff (LCS) to show what changed between two sentences.
function diff(a, b) {
  const A = a.split(/(\s+)/).filter(x => x.trim()), B = b.split(/(\s+)/).filter(x => x.trim());
  const L = Array.from({ length: A.length + 1 }, () => new Array(B.length + 1).fill(0));
  for (let i = A.length - 1; i >= 0; i--) for (let j = B.length - 1; j >= 0; j--) L[i][j] = A[i] === B[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const out = []; let i = 0, j = 0;
  while (i < A.length || j < B.length) {
    if (i < A.length && j < B.length && A[i] === B[j]) { out.push(esc(A[i])); i++; j++; }
    else if (j < B.length && (i >= A.length || L[i][j + 1] >= L[i + 1][j])) { out.push(`<ins>${esc(B[j])}</ins>`); j++; }
    else { out.push(`<del>${esc(A[i])}</del>`); i++; }
  }
  return out.join(' ');
}

function hub(title, intro, kind, total, filters, start) {
  return `<section class="card anim"><h1 class="mb0">${title}</h1><p class="muted small">${intro}</p><p class="small mb0"><strong>${progressText(kind, total)}</strong></p></section>
    <section class="card anim">${filters}<button class="btn block mt" id="go">${icon('play', 18)} ${start}</button></section>`;
}

// ---------- Paraphrase ----------
export async function paraphrase(view) {
  const all = await data.paraphrase();
  if (!all.length) { view.innerHTML = '<div class="card empty">Contenu indisponible.</div>'; return; }
  let skill = 'all', level = 'all';
  view.innerHTML = hub('Paraphrases',
    'À l\'examen, la question ne reprend presque jamais les mots du texte ou de l\'audio : elle les <strong>reformule</strong>. Tu lis (ou entends) la formulation de la question, et tu choisis comment le document le dit vraiment. En mode écoute, les options sont seulement lues à voix haute, comme au Listening.',
    'para', all.length,
    `<label class="field"><span>Épreuve</span><div class="seg" role="group">${[['all', 'Les deux'], ['reading', 'Reading (lire)'], ['listening', 'Listening (écouter)']].map(([k, l]) => `<button data-skill="${k}" aria-pressed="${k === skill}">${l}</button>`).join('')}</div></label>
     <label class="field mb0"><span>Niveau</span><div class="seg" role="group">${[['all', 'Tous'], ['5-6', '5-6'], ['6-7', '6-7'], ['7-8', '7-8']].map(([k, l]) => `<button data-level="${k}" aria-pressed="${k === level}">${l}</button>`).join('')}</div></label>`,
    'Commencer 12 questions');
  $$('[data-skill]', view).forEach(b => b.onclick = () => { skill = b.dataset.skill; $$('[data-skill]', view).forEach(x => x.setAttribute('aria-pressed', String(x === b))); });
  $$('[data-level]', view).forEach(b => b.onclick = () => { level = b.dataset.level; $$('[data-level]', view).forEach(x => x.setAttribute('aria-pressed', String(x === b))); });
  view.querySelector('#go').onclick = () => {
    const pool = all.filter(x => (skill === 'all' || x.skill === skill) && (level === 'all' || x.level === level));
    if (!pool.length) { toast('Aucune question pour ce filtre'); return; }
    runParaphrase(view, pickSession(pool, 'para', 12));
  };
  return () => tts.stopAll();
}

// Explanations name traps by their place in `distractors` (« la 1re option »); options are shuffled on screen,
// so rewrite those references with the letter actually displayed.
function letterRefs(text, it, opts) {
  const L = 'ABCD'; const at = n => L[opts.indexOf(it.distractors[n])];
  const num = { '1re': 0, '2e': 1, '3e': 2, 'dernière': it.distractors.length - 1 };
  return text
    .replace(/la (1re|2e|3e|dernière) et la (1re|2e|3e|dernière) option/g, (_, a, b) => `les options ${[at(num[a]), at(num[b])].sort().join(' et ')}`)
    .replace(/la (1re|2e|3e|dernière) option/g, (_, a) => `l'option ${at(num[a])}`);
}

function runParaphrase(view, items) {
  const started = Date.now(); let i = 0, good = 0; const missed = [];
  const step = () => {
    if (i >= items.length) return finish();
    const it = items[i]; const opts = shuffle([it.answer, ...it.distractors]); const L = 'ABCD';
    const ear = it.skill === 'listening';
    view.innerHTML = `
      <div class="test-head"><span class="grow small">Question ${i + 1}/${items.length}</span><span class="chip">${ear ? icon('headphones', 14) + ' Écoute' : icon('read', 14) + ' Lecture'}</span><span class="chip">${esc(TYPE_FR[it.type] || it.type)}</span></div>
      <section class="card anim"><p class="tiny muted mb0">Formulation de la question · ${esc(it.topic)}</p><p class="mt mb0" style="font-size:1.12rem"><strong>${esc(it.question)}</strong></p></section>
      <section class="card anim"><p class="small muted mt0">${ear ? 'Écoute les 4 versions, puis choisis celle qui dit la même chose.' : 'Quelle phrase du texte dit la même chose ?'}</p>
        <div id="opts">${opts.map((o, k) => `<button class="mcq-opt" data-k="${k}"><b>${L[k]}.</b> <span data-t>${ear ? '<em class="muted">Version ' + L[k] + '</em>' : esc(o)}</span></button>${ear ? `<button class="btn ghost sm" data-say="${k}" style="margin:-4px 0 10px">${icon('volume', 16)} Écouter ${L[k]}</button>` : ''}`).join('')}</div>
        <div id="fb"></div></section>`;
    if (ear) {
      const accents = shuffle(['en-GB', 'en-US', 'en-GB', 'en-US']);
      $$('[data-say]', view).forEach(b => b.onclick = () => tts.speak(opts[+b.dataset.say], accents[+b.dataset.say], 0.95, +b.dataset.say % 2 ? 'male' : 'female'));
    }
    $$('.mcq-opt', view).forEach(b => b.onclick = () => {
      if (view.querySelector('#opts').dataset.done) return;
      view.querySelector('#opts').dataset.done = '1'; tts.stopAll();
      const k = +b.dataset.k; const ok = opts[k] === it.answer;
      $$('.mcq-opt', view).forEach(x => { const kk = +x.dataset.k; if (ear) x.querySelector('[data-t]').textContent = opts[kk]; if (opts[kk] === it.answer) x.classList.add('correct'); else if (kk === k) x.classList.add('wrong'); });
      $$('[data-say]', view).forEach(x => x.remove());
      ok ? (good++, pop(b)) : (shake(b), missed.push(it));
      record('para', it.id, ok);
      view.querySelector('#fb').innerHTML = `<div class="callout ${ok ? 'ok' : 'bad'} mt">${icon(ok ? 'check' : 'x')}<div><strong>${ok ? 'Bien vu.' : 'Pas cette fois.'}</strong> ${esc(letterRefs(it.explain, it, opts))}</div></div>
        <table class="pairs mt"><thead><tr><th>Question</th><th>${ear ? 'Audio' : 'Texte'}</th></tr></thead><tbody>${it.pairs.map(([a, c]) => `<tr><td>${esc(a)}</td><td><strong>${esc(c)}</strong></td></tr>`).join('')}</tbody></table>
        <button class="btn block mt" id="next">${i + 1 < items.length ? 'Question suivante' : 'Voir le bilan'} ${icon('right', 18)}</button>`;
      view.querySelector('#next').onclick = () => { i++; step(); };
      view.querySelector('#next').scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  };
  const finish = () => {
    logMinutes((Date.now() - started) / 60000);
    if (missed.length) update(s => missed.forEach(it => s.errors.push({ id: uid(), kind: it.skill, itemId: it.id, n: null, title: 'Paraphrases', q: it.question, your: '', correct: it.answer, explain: it.explain.replace(/la (1re|2e|3e|dernière) et la (1re|2e|3e|dernière) option/g, 'deux des pièges').replace(/la (1re|2e|3e|dernière) option/g, 'un des pièges'), date: today(), unsure: false, reviewed: false })));
    view.innerHTML = `<section class="card anim center"><h1>${good}/${items.length}</h1><p class="muted">${good >= items.length * 0.8 ? 'Excellent repérage des reformulations.' : 'Les questions manquées sont dans ton carnet d\'erreurs : relis les correspondances mot à mot.'}</p>
      <div class="btn-row" style="justify-content:center"><a class="btn" href="#/paraphrase">${icon('refresh', 18)} Nouvelle série</a><a class="btn ghost" href="#/practice">Retour</a></div></section>`;
  };
  step();
}

// ---------- Sentence repair ----------
export async function repair(view) {
  const d = await data.repair(); const all = d.repair || [];
  if (!all.length) { view.innerHTML = '<div class="card empty">Contenu indisponible.</div>'; return; }
  let task = 'all';
  view.innerHTML = hub('Phrases à réparer',
    'Chaque phrase contient <strong>une seule erreur</strong>, choisie parmi celles que font le plus souvent les francophones (faux amis, articles, indénombrables, temps, registre…). Corrige-la directement dans le champ, en changeant le moins de mots possible.',
    'repair', all.length,
    `<label class="field mb0"><span>Type de texte</span><div class="seg" role="group">${[['all', 'Tout'], ['task1', 'Lettres (Task 1)'], ['task2', 'Essais (Task 2)']].map(([k, l]) => `<button data-task="${k}" aria-pressed="${k === task}">${l}</button>`).join('')}</div></label>`,
    'Commencer 10 phrases');
  $$('[data-task]', view).forEach(b => b.onclick = () => { task = b.dataset.task; $$('[data-task]', view).forEach(x => x.setAttribute('aria-pressed', String(x === b))); });
  view.querySelector('#go').onclick = () => runRepair(view, pickSession(all.filter(x => task === 'all' || x.task === task), 'repair', 10));
}

function runRepair(view, items) {
  const started = Date.now(); let i = 0, good = 0; const tags = {};
  const step = () => {
    if (i >= items.length) return finish();
    const it = items[i];
    view.innerHTML = `
      <div class="test-head"><span class="grow small">Phrase ${i + 1}/${items.length}</span><span class="chip">${it.task === 'task1' ? 'Lettre' : 'Essai'}</span></div>
      <section class="card anim"><p class="tiny muted mt0">Trouve et corrige l'erreur :</p><p class="mb0" style="font-size:1.08rem">${esc(it.wrong)}</p></section>
      <section class="card anim"><label class="field"><span>Ta correction</span><textarea id="fix" rows="3" spellcheck="false" autocapitalize="off">${esc(it.wrong)}</textarea></label>
        <div class="btn-row"><button class="btn" id="check">${icon('check', 18)} Vérifier</button><button class="btn ghost" id="hint">${icon('eye', 18)} Indice</button></div>
        <div id="fb"></div></section>`;
    const fix = view.querySelector('#fix');
    view.querySelector('#hint').onclick = e => { e.currentTarget.outerHTML = `<span class="chip warn">Type d'erreur : ${esc(ERR_FR[it.error] || it.error)}</span>`; };
    view.querySelector('#check').onclick = () => {
      const mine = normalize(fix.value);
      if (mine === normalize(it.wrong)) { toast('Modifie la phrase : elle contient une erreur.'); shake(fix); return; }
      const ok = it.right.some(r => normalize(r) === mine) || it.right.some(r => normalize(r).toLowerCase() === mine.toLowerCase() && it.error !== 'spelling' && it.error !== 'punctuation');
      if (ok) good++; else tags[it.error] = (tags[it.error] || 0) + 1;
      record('repair', it.id, ok); fix.disabled = true;
      view.querySelector('#check').remove(); view.querySelector('#hint')?.remove();
      view.querySelector('#fb').innerHTML = `<div class="callout ${ok ? 'ok' : 'bad'} mt">${icon(ok ? 'check' : 'x')}<div><strong>${ok ? 'Corrigé !' : 'Pas tout à fait.'}</strong> <span class="chip">${esc(ERR_FR[it.error] || it.error)}</span><br>${esc(it.tip)}</div></div>
        <p class="small mt mb0">Correction attendue :</p><p class="diff mb0">${diff(it.wrong, it.right[0])}</p>
        ${!ok ? `<p class="small mt mb0">Ta version :</p><p class="diff mb0">${diff(it.wrong, fix.value.trim())}</p>` : ''}
        ${it.right.length > 1 ? `<p class="tiny muted mt mb0">Aussi accepté : ${it.right.slice(1).map(esc).join(' · ')}</p>` : ''}
        <div class="btn-row mt">${it.grammar ? `<a class="btn ghost sm" href="#/grammar/${esc(it.grammar)}">${icon('grammar', 16)} Revoir la règle</a>` : ''}<button class="btn" id="next">${i + 1 < items.length ? 'Phrase suivante' : 'Voir le bilan'} ${icon('right', 18)}</button></div>`;
      if (!ok) update(s => s.errors.push({ id: uid(), kind: 'writing', itemId: it.id, n: null, title: `Phrases à réparer · ${ERR_FR[it.error] || it.error}`, q: it.wrong, your: fix.value.trim(), correct: it.right[0], explain: it.tip, date: today(), unsure: false, reviewed: false }));
      view.querySelector('#next').onclick = () => { i++; step(); };
    };
  };
  const finish = () => {
    logMinutes((Date.now() - started) / 60000);
    const weak = Object.entries(tags).sort((a, b) => b[1] - a[1]);
    view.innerHTML = `<section class="card anim center"><h1>${good}/${items.length}</h1><p class="muted">${weak.length ? 'À retravailler : ' + weak.map(([t, n]) => `${esc(ERR_FR[t] || t)} (${n})`).join(', ') + '.' : 'Aucune erreur : bravo.'}</p>
      <div class="btn-row" style="justify-content:center"><a class="btn" href="#/repair">${icon('refresh', 18)} Nouvelle série</a><a class="btn ghost" href="#/upgrade">Band 6 → 8</a></div></section>`;
  };
  step();
}

// ---------- Band 6 → band 8 ----------
export async function upgrade(view) {
  const d = await data.repair(); const all = d.upgrade || [];
  if (!all.length) { view.innerHTML = '<div class="card empty">Contenu indisponible.</div>'; return; }
  let focus = 'all';
  view.innerHTML = hub('Band 6 → band 8',
    'Une phrase correcte mais plate, niveau band 6. Réécris-la au niveau band 8 : vocabulaire plus précis, structure plus riche, meilleur enchaînement. Compare ensuite avec la version modèle et repère les « mouvements » réutilisables.',
    'upgrade', all.length,
    `<label class="field mb0"><span>Objectif</span><div class="seg" role="group" style="flex-wrap:wrap">${[['all', 'Tout'], ...Object.entries(FOCUS_FR)].map(([k, l]) => `<button data-focus="${k}" aria-pressed="${k === focus}">${l.replace(/ \(.*\)/, '')}</button>`).join('')}</div></label>`,
    'Commencer 6 phrases');
  $$('[data-focus]', view).forEach(b => b.onclick = () => { focus = b.dataset.focus; $$('[data-focus]', view).forEach(x => x.setAttribute('aria-pressed', String(x === b))); });
  view.querySelector('#go').onclick = () => runUpgrade(view, pickSession(all.filter(x => focus === 'all' || x.focus === focus), 'upgrade', 6));
}

function runUpgrade(view, items) {
  const started = Date.now(); let i = 0;
  const mark = (s, keys) => { let h = esc(s); for (const k of [...keys].sort((a, b) => b.length - a.length)) { const e = esc(k); if (e && h.includes(e)) h = h.split(e).join(`<mark>${e}</mark>`); } return h; };
  const step = () => {
    if (i >= items.length) return finish();
    const it = items[i];
    view.innerHTML = `
      <div class="test-head"><span class="grow small">Phrase ${i + 1}/${items.length}</span><span class="chip">${esc(FOCUS_FR[it.focus] || it.focus)}</span><span class="chip">${it.task === 'task1' ? 'Lettre' : 'Essai'}</span></div>
      <section class="card anim"><p class="tiny muted mt0">Version band 6</p><p class="mb0" style="font-size:1.08rem">${esc(it.band6)}</p></section>
      <section class="card anim"><label class="field"><span>Ta version band 8</span><textarea id="mine" rows="4" spellcheck="false" placeholder="Réécris la phrase…"></textarea></label>
        <button class="btn" id="show">${icon('eye', 18)} Comparer avec le modèle</button><div id="fb"></div></section>`;
    view.querySelector('#show').onclick = e => {
      const mine = view.querySelector('#mine').value.trim();
      if (mine.split(/\s+/).length < 5) { toast('Écris d\'abord ta version.'); return; }
      e.currentTarget.remove(); view.querySelector('#mine').disabled = true;
      const used = it.keys.filter(k => mine.toLowerCase().includes(k.toLowerCase()));
      view.querySelector('#fb').innerHTML = `<p class="tiny muted mt">Version band 8</p><p class="model mb0">${mark(it.band8, it.keys)}</p>
        <p class="small mt">${esc(it.why)}</p>
        <p class="small mb0">Mouvements clés : ${it.keys.map(k => `<span class="chip ${used.includes(k) ? 'ok' : ''}">${esc(k)}</span>`).join(' ')}</p>
        <p class="tiny muted">Il n'y a pas une seule bonne réponse : ta version peut être différente et tout aussi bonne.</p>
        <p class="small mb0">Ta version est…</p>
        <div class="seg mt" role="group">${[['0', 'moins forte'], ['1', 'comparable'], ['2', 'aussi forte']].map(([k, l]) => `<button data-self="${k}">${l}</button>`).join('')}</div>`;
      $$('[data-self]', view).forEach(b => b.onclick = () => { record('upgrade', it.id, b.dataset.self !== '0'); i++; step(); });
    };
  };
  const finish = () => {
    logMinutes((Date.now() - started) / 60000);
    view.innerHTML = `<section class="card anim center"><h1>Série terminée</h1><p class="muted">Recopie dans tes notes deux « mouvements » que tu n'as pas utilisés, et place-les dans ton prochain essai.</p>
      <div class="btn-row" style="justify-content:center"><a class="btn" href="#/upgrade">${icon('refresh', 18)} Nouvelle série</a><a class="btn ghost" href="#/writing">Writing</a></div></section>`;
  };
  step();
}
