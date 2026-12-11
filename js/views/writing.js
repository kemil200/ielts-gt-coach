import { icon, esc, MODULES, toast, timer, fmtTime, wordCount, setTitle, $$, pop } from '../ui.js';
import { get, update, uid, today, logMinutes, markPlan } from '../store.js';
import { criteriaBand } from '../scoring.js';
import * as data from '../data.js';
import * as langtool from '../langtool.js';

// LanguageTool results: error-free sentence ratio, counts by criterion, each issue in context.
function renderLangTool(out, { matches, sentences, clean }, text, task, promptId) {
  const pct = sentences ? Math.round((clean / sentences) * 100) : 0;
  const verdict = pct >= 80 ? 'Niveau band 8 sur ce point : la grande majorité de tes phrases est sans erreur.'
    : pct >= 60 ? 'Niveau band 7 : beaucoup de phrases sans erreur. Vise 80 % pour le band 8.'
    : 'En dessous du band 7 : relis chaque phrase en cherchant les erreurs listées ci-dessous.';
  const byCrit = matches.reduce((a, m) => ((a[m.crit] = (a[m.crit] || 0) + 1), a), {});
  const ctx = m => {
    const a = Math.max(0, m.offset - 45), b = Math.min(text.length, m.offset + m.length + 45);
    return `${a > 0 ? '…' : ''}${esc(text.slice(a, m.offset))}<mark class="lt-bad">${esc(m.bad) || '␣'}</mark>${esc(text.slice(m.offset + m.length, b))}${b < text.length ? '…' : ''}`;
  };
  out.innerHTML = `
    <div class="grid4"><div class="kpi"><strong>${pct} %</strong><span>phrases sans erreur</span></div><div class="kpi"><strong>${matches.length}</strong><span>points relevés</span></div><div class="kpi"><strong>${byCrit.GRA || 0}</strong><span>grammaire (GRA)</span></div><div class="kpi"><strong>${byCrit.LR || 0}</strong><span>vocabulaire, orthographe (LR)</span></div></div>
    <p class="small mt">${clean}/${sentences} phrases sans erreur. ${verdict}</p>
    ${matches.length ? `<div class="lt-list">${matches.map((m, i) => `<div class="lt-item" data-i="${i}">
        <div class="row between wrap" style="gap:6px"><span class="chip">${esc(m.label)} · ${m.crit}</span>${m.replacements.length ? `<span class="small">→ ${m.replacements.map(r => `<strong>${esc(r) || '(supprimer)'}</strong>`).join(' / ')}</span>` : ''}</div>
        <p class="small mt mb0 lt-ctx">${ctx(m)}</p>
        <p class="tiny muted mt mb0">${esc(m.message)}</p>
      </div>`).join('')}</div>
      <button class="btn ghost block mt" id="lt-log">${icon('flag', 18)} Ajouter ces erreurs au carnet d'erreurs</button>
      <p class="tiny muted mt mb0">LanguageTool peut se tromper (noms propres, tournures rares) et ne voit pas tout : il ne remplace pas la relecture ni la note par critère.</p>`
    : '<p class="small mb0">Aucune erreur détectée. Vérifie quand même la variété de tes structures et la précision de ton vocabulaire.</p>'}`;
  const log = out.querySelector('#lt-log');
  if (log) log.onclick = () => {
    update(s => matches.forEach(m => s.errors.push({
      id: uid(), kind: 'writing', itemId: promptId, n: null, title: `Writing ${task === 'task1' ? 'Task 1' : 'Task 2'} · ${m.label}`,
      q: text.slice(Math.max(0, m.offset - 60), m.offset + m.length + 60).trim(), your: m.bad, correct: m.replacements[0] || '',
      explain: m.message, date: today(), unsure: false, reviewed: false
    })));
    log.disabled = true; log.textContent = 'Ajouté au carnet d\'erreurs'; toast(`${matches.length} erreur${matches.length > 1 ? 's' : ''} ajoutée${matches.length > 1 ? 's' : ''}`, 'ok');
  };
}

const TYPE_FR = { formal: 'Formelle', 'semi-formal': 'Semi-formelle', informal: 'Informelle', opinion: 'Opinion', discussion: 'Discussion', 'problem-solution': 'Problème / solution', advantages: 'Avantages / inconvénients', 'two-part': 'Question double' };

// Simplified, paraphrased criteria (French) — what each band typically looks like.
const CRITERIA = {
  task1: [
    ['TA', 'Task Achievement', { 5: 'Objectif flou, un point oublié ou à peine traité, ton incohérent.', 6: 'Les 3 points sont traités mais inégalement ; ton parfois inadapté.', 7: 'Les 3 points sont couverts et développés ; objectif clair ; ton globalement juste.', 8: 'Les 3 points sont bien développés ; ton parfaitement adapté et constant.', 9: 'Réponse complète et naturelle ; registre impeccable du début à la fin.' }],
    ['CC', 'Coherence & Cohesion', { 5: 'Organisation approximative, connecteurs répétitifs ou erronés.', 6: 'Organisation claire, mais connecteurs mécaniques ; paragraphes parfois mal découpés.', 7: 'Progression logique, connecteurs variés, un paragraphe par point.', 8: 'Enchaînement fluide, références (this, these, which) maîtrisées.', 9: 'La cohésion ne se remarque même pas tant elle est naturelle.' }],
    ['LR', 'Lexical Resource', { 5: 'Vocabulaire limité, erreurs qui gênent parfois.', 6: 'Vocabulaire suffisant, quelques tentatives de mots moins courants, erreurs d\'orthographe.', 7: 'Mots moins courants et collocations utilisés avec justesse ; rares erreurs.', 8: 'Vocabulaire riche et précis ; erreurs très rares.', 9: 'Lexique naturel et sophistiqué, aucune erreur notable.' }],
    ['GRA', 'Grammatical Range & Accuracy', { 5: 'Phrases surtout simples ; erreurs fréquentes.', 6: 'Mélange de phrases simples et complexes ; erreurs qui gênent rarement.', 7: 'Variété de structures complexes ; beaucoup de phrases sans erreur.', 8: 'Majorité de phrases sans erreur ; erreurs ponctuelles.', 9: 'Grande variété, précision quasi totale.' }]
  ]
};
CRITERIA.task2 = [['TR', 'Task Response', { 5: 'Position floue ou absente, idées peu développées.', 6: 'Position présente mais conclusions parfois floues ; idées pas toujours étayées.', 7: 'Position claire tout au long ; idées principales développées et justifiées.', 8: 'Réponse complète, idées bien développées et pertinentes.', 9: 'Réponse entièrement développée, position nuancée et convaincante.' }], ...CRITERIA.task1.slice(1)];

const LINKERS = ['however', 'moreover', 'furthermore', 'in addition', 'therefore', 'consequently', 'as a result', 'for instance', 'for example', 'nevertheless', 'on the other hand', 'whereas', 'although', 'despite', 'in contrast', 'similarly', 'in conclusion', 'to sum up', 'firstly', 'secondly', 'finally', 'not only', 'thus', 'hence', 'admittedly', 'that said'];

function autoChecks(task, item, text) {
  const words = wordCount(text);
  const paras = text.split(/\n\s*\n|\n/).map(p => p.trim()).filter(Boolean).length;
  const lower = text.toLowerCase();
  const checks = [];
  const min = task === 'task1' ? 150 : 250;
  checks.push([words >= min, `${words} mots (minimum ${min})`, words < min ? 'Sous le minimum : pénalité directe en Task Achievement/Response.' : '']);
  checks.push([paras >= (task === 'task1' ? 4 : 4), `${paras} paragraphes`, paras < 4 ? 'Sépare clairement : introduction, un paragraphe par idée/point, conclusion.' : '']);
  if (task === 'task1') {
    const contr = (text.match(/\b\w+(n't|'re|'ve|'ll|'m)\b|\bI'd\b/gi) || []);
    const reg = item.register;
    if (reg !== 'informal') checks.push([contr.length === 0, contr.length ? `Contractions : ${contr.slice(0, 4).join(', ')}` : 'Pas de contractions', contr.length ? 'Dans une lettre formelle ou semi-formelle, écris « I am », « do not »…' : '']);
    const first = lower.split('\n').find(l => l.trim()) || '';
    if (reg === 'formal') {
      checks.push([/dear sir or madam|dear sir\/madam/.test(first), 'Ouverture « Dear Sir or Madam, »', 'Destinataire inconnu → Dear Sir or Madam.']);
      checks.push([/yours faithfully/.test(lower), 'Clôture « Yours faithfully, »', 'Avec Dear Sir or Madam, termine par Yours faithfully.']);
    } else if (reg === 'semi-formal') {
      checks.push([/dear (mr|mrs|ms|miss|dr)\.? [a-z]/.test(first), 'Ouverture « Dear Mr/Ms + nom »', 'Tu connais le nom → Dear Mr Smith (sans le prénom).']);
      checks.push([/yours sincerely|kind regards|best regards/.test(lower), 'Clôture « Yours sincerely, »', 'Avec un nom de famille → Yours sincerely.']);
    } else {
      checks.push([/^dear [a-z]+,?$|^hi [a-z]+/.test(first.trim()), 'Ouverture « Dear + prénom »', 'Ami ou proche → Dear Sam,']);
      checks.push([/best wishes|love|take care|all the best|cheers|see you/.test(lower), 'Clôture amicale', 'Termine par Best wishes / Take care / Love.']);
    }
  } else {
    checks.push([/\b(i (strongly )?(believe|think|agree|disagree|would argue)|in my (view|opinion)|from my perspective|i am convinced)\b/.test(lower), 'Position personnelle exprimée', 'Annonce ta position dès l\'introduction et rappelle-la en conclusion.']);
    const used = LINKERS.filter(l => lower.includes(l));
    checks.push([used.length >= 5, `${used.length} connecteurs différents`, used.length < 5 ? 'Varie les connecteurs (however, as a result, for instance, whereas…), sans en abuser.' : '']);
  }
  // repetition
  const freq = {}; (lower.match(/\b[a-z]{5,}\b/g) || []).forEach(w => (freq[w] = (freq[w] || 0) + 1));
  const stop = new Set(['which', 'their', 'there', 'these', 'those', 'would', 'could', 'should', 'about', 'other', 'people', 'where', 'because', 'being', 'while']);
  const rep = Object.entries(freq).filter(([w, n]) => n >= 6 && !stop.has(w)).map(([w, n]) => `${w} ×${n}`);
  checks.push([rep.length === 0, rep.length ? `Répétitions : ${rep.slice(0, 4).join(', ')}` : 'Pas de répétition excessive', rep.length ? 'Utilise des synonymes ou des pronoms pour varier (Lexical Resource).' : '']);
  return checks;
}

function aiPrompt(task, item, text, words) {
  const crit = task === 'task1' ? 'Task Achievement, Coherence and Cohesion, Lexical Resource, Grammatical Range and Accuracy' : 'Task Response, Coherence and Cohesion, Lexical Resource, Grammatical Range and Accuracy';
  const tmp = document.createElement('div'); tmp.innerHTML = item.prompt;
  return `You are a certified IELTS examiner. Assess this IELTS General Training Writing ${task === 'task1' ? 'Task 1 (letter)' : 'Task 2 (essay)'} answer.

TASK:
${tmp.textContent.trim()}

CANDIDATE ANSWER (${words} words):
${text}

Please:
1. Give a band (0-9, half bands allowed) for each criterion: ${crit}, and the overall band for this task.
2. For each criterion, quote 2 specific sentences from my answer that limit the score and explain why (in French).
3. List every grammar and vocabulary error with the correction.
4. Rewrite my two weakest paragraphs at band 8 level, keeping my ideas.
5. Give me 3 concrete priorities to reach band 7.5+.
Answer in French, but keep all English examples in English.`;
}

export async function list(view) {
  const w = await data.writing();
  const s = get();
  const doneIds = new Set(s.writing.map(x => x.promptId));
  const last = s.writing.slice(-5).reverse();
  const item = (task, it) => `<a class="list-item anim ${doneIds.has(it.id) ? 'done' : ''}" href="#/writing/${task}/${it.id}">
      <span class="lead" style="background:${MODULES.writing.color}">${icon(doneIds.has(it.id) ? 'check' : 'pen')}</span>
      <span class="meta"><strong>${esc(stripTags(it.prompt).slice(0, 90))}…</strong><span>${TYPE_FR[it.register || it.type] || ''}${it.situation ? ' · ' + it.situation : ''}</span></span>${icon('right', 20)}</a>`;

  view.innerHTML = `
    <section class="card anim">
      <h1 class="mb0">Writing</h1>
      <p class="muted small">60 minutes au total : Task 1 (lettre, 150 mots, ≈ 20 min) puis Task 2 (essai, 250 mots, ≈ 40 min). La Task 2 compte double.</p>
      <div class="seg" role="group" aria-label="Filtre"><button aria-pressed="true" data-f="task1">Task 1 · Lettre</button><button aria-pressed="false" data-f="task2">Task 2 · Essai</button></div>
    </section>
    <a class="list-item anim" href="#/writing/phrases"><span class="lead" style="background:var(--primary)">${icon('list')}</span><span class="meta"><strong>Expressions utiles</strong><span>Ouvertures, clôtures, connecteurs, nuance…</span></span>${icon('right', 20)}</a>
    <div id="wl"></div>
    ${last.length ? `<div class="section-title anim"><h2>Tes dernières copies</h2></div>${last.map(x => `<div class="list-item anim"><span class="lead" style="background:var(--muted-fg)">${x.task === 'task1' ? 'T1' : 'T2'}</span><span class="meta"><strong>${x.words} mots · band ≈ ${x.band || '–'}</strong><span>${x.date} · ${fmtTime(x.sec || 0)}</span></span></div>`).join('')}` : ''}
  `;
  const paint = f => {
    const arr = w[f] || [];
    view.querySelector('#wl').innerHTML = `<div class="section-title"><h2>${f === 'task1' ? 'Lettres' : 'Essais'}</h2><span class="muted small">${arr.length} sujets</span></div>` + arr.map(it => item(f, it)).join('');
  };
  paint('task1');
  $$('.seg button', view).forEach(b => b.addEventListener('click', () => { $$('.seg button', view).forEach(x => x.setAttribute('aria-pressed', String(x === b))); paint(b.dataset.f); }));
}

function stripTags(h) { const d = document.createElement('div'); d.innerHTML = h || ''; return d.textContent.replace(/\s+/g, ' ').trim(); }

export async function run(view, task, id) {
  const w = await data.writing();
  const item = (w[task] || []).find(x => x.id === id);
  if (!item) { view.innerHTML = '<div class="empty">Sujet introuvable.</div>'; return; }
  setTitle(task === 'task1' ? 'Writing · Task 1' : 'Writing · Task 2');
  const min = task === 'task1' ? 150 : 250;
  const minutes = task === 'task1' ? 20 : 40;
  const draftKey = `draft-${id}`;
  const draft = get().notes[draftKey] || '';
  const started = Date.now();

  view.innerHTML = `
    <div class="test-head">
      <span class="timer" id="tmr">${icon('clock', 16)}<span>${fmtTime(minutes * 60)}</span></span>
      <span class="grow small">Mots : <span class="wc low" id="wc">0</span> / ${min}</span>
      <button class="btn sm green" id="done">${icon('check', 16)} Terminer</button>
    </div>
    <section class="card anim"><span class="chip pri">${TYPE_FR[item.register || item.type] || ''}</span><div class="prose mt">${item.prompt}</div></section>
    <details class="acc anim"><summary>${icon('spark')} Plan conseillé (à ouvrir seulement si tu bloques)</summary><div><ol>${(item.plan || []).map(p => `<li>${esc(p)}</li>`).join('')}</ol></div></details>
    <label class="field anim"><span class="sr-only">Ta réponse</span><textarea class="essay" id="txt" placeholder="${task === 'task1' ? 'Dear …' : 'Écris ton essai ici…'}" spellcheck="false">${esc(draft)}</textarea></label>
    <p class="muted tiny anim">Correcteur orthographique désactivé, comme à l'examen. Brouillon enregistré automatiquement.</p>
    <div id="review"></div>
  `;
  const txt = view.querySelector('#txt'); const wc = view.querySelector('#wc');
  const paintWc = () => { const n = wordCount(txt.value); wc.textContent = n; wc.className = `wc ${n >= min ? 'ok' : 'low'}`; };
  paintWc();
  let saveT;
  txt.addEventListener('input', () => { paintWc(); clearTimeout(saveT); saveT = setTimeout(() => update(s => { s.notes[draftKey] = txt.value; }), 600); });
  const t = timer(view.querySelector('#tmr span'), minutes * 60, { onEnd: () => toast('Temps écoulé : termine ta phrase et passe à la relecture.', 'bad') });
  txt.addEventListener('focus', () => t.start(), { once: true });

  view.querySelector('#done').addEventListener('click', () => {
    const text = txt.value.trim();
    if (wordCount(text) < 30) { toast('Écris au moins quelques paragraphes avant de terminer.'); return; }
    t.stop();
    const sec = Math.round((Date.now() - started) / 1000);
    const words = wordCount(text);
    const checks = autoChecks(task, item, text);
    const crit = CRITERIA[task];
    const self = {};
    const rv = view.querySelector('#review');
    rv.innerHTML = `
      <section class="card"><h2>Vérifications automatiques</h2>
        <ul class="keypoints">${checks.map(([ok, label, tip]) => `<li><span style="color:${ok ? 'var(--accent)' : 'var(--danger)'}">${icon(ok ? 'check' : 'x', 20)}</span><span><strong>${esc(label)}</strong>${!ok && tip ? `<br><span class="muted small">${esc(tip)}</span>` : ''}</span></li>`).join('')}</ul>
      </section>
      <section class="card"><h2>Grammaire et orthographe</h2>
        <p class="muted small">Vérification par <a href="https://languagetool.org" target="_blank" rel="noopener">LanguageTool</a> (open source). Ta copie est envoyée à son serveur public au moment où tu cliques, pas avant.</p>
        <button class="btn ghost block" id="lt">${icon('spark', 18)} Vérifier ma copie</button>
        <div id="lt-out" class="mt" hidden></div>
      </section>
      <section class="card"><h2>Compare avec un modèle band 8-9</h2><div class="model">${item.model || ''}</div>
        ${item.keyPhrases?.length ? `<h3 class="mt">Expressions à réutiliser</h3><div class="row wrap" style="gap:6px">${item.keyPhrases.map(p => `<span class="chip pri">${esc(p)}</span>`).join('')}</div>` : ''}
        ${item.notes ? `<div class="callout info mt">${icon('spark')}<div>${esc(item.notes)}</div></div>` : ''}
      </section>
      <section class="card"><h2>Auto-évaluation (critères officiels)</h2><p class="muted small">Sois exigeant : relis ta copie à côté du modèle, puis choisis la description qui correspond vraiment.</p>
        ${crit.map(([k, name, desc]) => `<div class="crit" data-crit="${k}"><strong>${k} · ${name}</strong>
          <div class="seg" role="group" aria-label="${name}">${[5, 6, 7, 8, 9].map(b => `<button data-b="${b}" aria-pressed="false">${b}</button>`).join('')}</div>
          <div class="muted small mt" data-desc>Choisis une note pour voir la description.</div></div>`).join('')}
        <div class="row between mt"><span>Band estimé de la tâche</span><strong class="band-big" style="font-size:2rem" id="wb">–</strong></div>
      </section>
      <section class="card"><h2>Correction détaillée par IA</h2><p class="muted small">Copie ce message et colle-le dans Claude : tu obtiens une note par critère, la liste de tes erreurs et une réécriture band 8 de tes paragraphes faibles.</p>
        <button class="btn ghost block" id="copy">${icon('copy', 18)} Copier le message de correction</button></section>
      <button class="btn block green" id="save">${icon('check')} Enregistrer cette copie</button>`;
    rv.scrollIntoView({ behavior: 'smooth' });
    $$('.crit', rv).forEach(c => {
      const k = c.dataset.crit; const d = crit.find(x => x[0] === k)[2];
      $$('button', c).forEach(b => b.addEventListener('click', () => {
        $$('button', c).forEach(x => x.setAttribute('aria-pressed', String(x === b)));
        self[k] = +b.dataset.b; c.querySelector('[data-desc]').textContent = d[b.dataset.b];
        const band = criteriaBand(self); const el = rv.querySelector('#wb'); el.textContent = Object.keys(self).length === 4 ? band : '…'; if (Object.keys(self).length === 4) pop(el);
      }));
    });
    rv.querySelector('#lt').addEventListener('click', async e => {
      const btn = e.currentTarget; const out = rv.querySelector('#lt-out');
      btn.disabled = true; btn.textContent = 'Vérification…';
      try { renderLangTool(out, await langtool.check(text), text, task, id); out.hidden = false; btn.remove(); }
      catch (err) { toast(err.message, 'bad'); btn.disabled = false; btn.innerHTML = `${icon('spark', 18)} Réessayer`; }
    });
    rv.querySelector('#copy').addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(aiPrompt(task, item, text, words)); toast('Copié. Colle-le dans Claude.', 'ok'); }
      catch { toast('Copie impossible : sélectionne le texte manuellement.', 'bad'); }
    });
    rv.querySelector('#save').addEventListener('click', () => {
      const band = Object.keys(self).length === 4 ? criteriaBand(self) : null;
      if (!band) { toast('Note les 4 critères pour enregistrer un band.', ''); }
      update(s => { s.writing.push({ id: uid(), task, promptId: id, text, words, date: today(), sec, self: { ...self }, band }); delete s.notes[draftKey]; });
      logMinutes(sec / 60); markPlan('practice-writing');
      toast('Copie enregistrée', 'ok'); location.hash = '#/writing';
    });
  });
  return () => { t.stop(); clearTimeout(saveT); if (txt.value) update(s => { s.notes[draftKey] = txt.value; }); };
}

export async function phrases(view) {
  const w = await data.writing();
  const p = w.phrases || {};
  const NAMES = { formalOpen: 'Ouvrir une lettre formelle', formalClose: 'Conclure une lettre formelle', informalOpen: 'Ouvrir une lettre amicale', informalClose: 'Conclure une lettre amicale', linking: 'Connecteurs logiques', hedging: 'Nuancer (hedging)', opinion: 'Donner son opinion', examples: 'Introduire un exemple', concluding: 'Conclure un essai' };
  view.innerHTML = `<section class="card anim"><h1 class="mb0">Expressions utiles</h1><p class="muted small mb0">À adapter, jamais à réciter : les examinateurs repèrent les phrases apprises par cœur.</p></section>
    ${Object.entries(p).map(([k, arr]) => `<details class="acc anim"><summary>${esc(NAMES[k] || k)} <span class="chip">${arr.length}</span></summary><div><ul class="keypoints">${arr.map(x => `<li>${icon('right', 18)}<span>${esc(x)}</span></li>`).join('')}</ul></div></details>`).join('')}`;
}
