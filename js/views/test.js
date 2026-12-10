// Reading & Listening practice: single items and full mock tests.
import { icon, esc, MODULES, toast, pop, timer, fmtTime, setTitle, $$, countUp } from '../ui.js';
import { get, update, uid, today, logMinutes, markPlan } from '../store.js';
import { isCorrect, estimateBand, rawToBand } from '../scoring.js';
import * as data from '../data.js';
import * as tts from '../tts.js';

const LABEL = {
  reading: { 1: 'Section 1 · Vie quotidienne', 2: 'Section 2 · Monde du travail', 3: 'Section 3 · Texte long' },
  listening: { 1: 'Part 1 · Dialogue du quotidien', 2: 'Part 2 · Monologue du quotidien', 3: 'Part 3 · Discussion (formation)', 4: 'Part 4 · Exposé' }
};
const groupKey = (kind, it) => kind === 'reading' ? it.section : it.part;
const countQ = it => it.groups.reduce((n, g) => n + g.questions.length, 0);

export async function list(view, kind) {
  const items = await data[kind]();
  const s = get();
  const best = id => { const xs = s.attempts.filter(a => a.itemIds?.length === 1 && a.itemIds[0] === id); return xs.length ? Math.max(...xs.map(x => x.score / x.total)) : null; };
  const keys = [...new Set(items.map(it => groupKey(kind, it)))].sort();
  const m = MODULES[kind];

  view.innerHTML = `
    <section class="card anim">
      <div class="row"><span class="badge-ico" style="width:48px;height:48px;border-radius:15px;display:grid;place-items:center;color:#fff;background:${m.color}">${icon(m.icon)}</span>
      <div class="grow"><h1 class="mb0">${m.label}</h1><div class="muted small">${kind === 'reading' ? '60 min · 40 questions · 3 sections' : '≈ 30 min · 40 questions · 4 parties · une écoute'}</div></div></div>
      <a class="btn block mt" href="#/mock/${kind}">${icon('clock')} Test complet en conditions réelles</a>
    </section>
    ${kind === 'listening' && !tts.supported() ? `<div class="callout anim">${icon('alert')}<div>Ton navigateur ne gère pas la synthèse vocale. Utilise Chrome ou Edge (Android ou ordinateur) pour l'audio.</div></div>` : ''}
    ${keys.map(k => `
      <div class="section-title anim"><h2>${LABEL[kind][k] || k}</h2></div>
      ${items.filter(it => groupKey(kind, it) === k).map(it => {
        const b = best(it.id);
        return `<a class="list-item anim ${b === 1 ? 'done' : ''}" href="#/${kind}/${it.id}">
          <span class="lead" style="background:${m.color}">${icon(b != null ? 'check' : m.icon)}</span>
          <span class="meta"><strong>${esc(it.title)}</strong><span>${countQ(it)} questions · niveau ${esc(it.level || '')}${it.minutes ? ` · ${it.minutes} min` : ''}</span></span>
          ${b != null ? `<span class="chip ${b >= .8 ? 'ok' : b >= .6 ? 'warn' : 'bad'}">${Math.round(b * 100)} %</span>` : icon('right', 20)}
        </a>`;
      }).join('')}
    `).join('')}
    ${!items.length ? `<div class="empty">${icon(m.icon, 40)}<p>Pas encore de contenu.</p></div>` : ''}
  `;
}

export async function run(view, kind, id) {
  const items = await data[kind]();
  const it = items.find(x => x.id === id);
  if (!it) { view.innerHTML = '<div class="empty">Exercice introuvable.</div>'; return; }
  setTitle(`${MODULES[kind].label} · ${kind === 'reading' ? 'Section ' + it.section : 'Part ' + it.part}`);
  return renderTest(view, kind, [it], { minutes: kind === 'reading' ? (it.minutes || 20) : null });
}

export async function mock(view, kind) {
  const items = await data[kind]();
  const s = get();
  const tries = id => s.attempts.filter(a => a.itemIds?.includes(id)).length;
  const pickFor = k => items.filter(it => groupKey(kind, it) === k).sort((a, b) => tries(a.id) - tries(b.id))[0];
  const chosen = kind === 'listening'
    ? [1, 2, 3, 4].map(pickFor).filter(Boolean)
    : (() => { const s1 = items.filter(it => it.section === 1).sort((a, b) => tries(a.id) - tries(b.id)).slice(0, 2); return [...s1, pickFor(2), pickFor(3)].filter(Boolean); })();
  if (!chosen.length) { view.innerHTML = '<div class="empty">Pas assez de contenu pour un test complet.</div>'; return; }
  setTitle(`${MODULES[kind].label} · test complet`);
  return renderTest(view, kind, chosen, { minutes: kind === 'reading' ? 60 : null, mock: true });
}

function renderQuestion(kind, g, q, key, num) {
  const unsure = `<button class="unsure" data-unsure="${key}" aria-pressed="false" title="Marquer comme incertain">${icon('flag', 14)} pas sûr</button>`;
  let qText = esc(q.q);
  let control = '';
  if (g.type === 'tfng' || g.type === 'ynng') {
    const opts = g.type === 'tfng' ? ['TRUE', 'FALSE', 'NOT GIVEN'] : ['YES', 'NO', 'NOT GIVEN'];
    control = `<div class="choice" data-key="${key}">${opts.map(o => `<button type="button" data-val="${o}" aria-pressed="false">${o}</button>`).join('')}</div>`;
  } else if (g.type === 'mcq') {
    control = `<div data-key="${key}" class="mcq">${(q.options || []).map((o, i) => {
      const letter = String.fromCharCode(65 + i);
      const text = String(o).replace(/^[A-H][.)]?\s+/, '');
      return `<button type="button" class="mcq-opt" data-val="${letter}" aria-pressed="false"><strong>${letter}</strong> <span>${esc(text)}</span></button>`;
    }).join('')}</div>`;
  } else if (g.type === 'matching' || g.type === 'headings') {
    control = `<select data-key="${key}" aria-label="Réponse ${num}"><option value="">Choisir…</option>${(g.options || []).map(o => `<option value="${esc(o.key)}">${esc(o.key)}${g.type === 'headings' ? '' : ' — ' + esc(o.text).slice(0, 60)}</option>`).join('')}</select>`;
  } else {
    const input = `<input type="text" data-key="${key}" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Réponse ${num}" placeholder="${g.wordLimit ? `max ${g.wordLimit} mot${g.wordLimit > 1 ? 's' : ''}` : 'réponse'}">`;
    if (/_{2,}/.test(q.q)) { qText = esc(q.q).replace(/_{2,}/, '<span class="chip pri">' + num + '</span>'); }
    control = input;
  }
  return `<div class="q" data-q="${key}">
    <div class="qtext"><span class="num">${num}</span><div class="grow">${qText}</div></div>
    <div class="ans-row">${control}${unsure}</div>
    <div class="feedback"></div>
  </div>`;
}

function renderGroups(kind, it, ii, offset) {
  return it.groups.map(g => {
    const first = g.questions[0]?.n, last = g.questions[g.questions.length - 1]?.n;
    const instr = String(g.instructions || '').replace(/^Questions?\s+\d+\s*[–-]\s*\d+\.?\s*/i, '');
    return `<div class="qgroup">
      <div class="instr">Questions ${first + offset}–${last + offset}. ${esc(instr)}</div>
      ${(g.type === 'matching' || g.type === 'headings') && g.options?.length ? `<ul class="optlist">${g.options.map(o => `<li><strong>${esc(o.key)}</strong> ${esc(o.text)}</li>`).join('')}</ul>` : ''}
      ${g.questions.map(q => renderQuestion(kind, g, q, `${ii}:${q.n}`, q.n + offset)).join('')}
    </div>`;
  }).join('');
}

function player(it, ii) {
  return `<div class="card tight" data-player="${ii}">
    <div class="muted small mb">${esc(it.context || '')}</div>
    <div class="player">
      <button class="btn" data-play="${ii}">${icon('play', 18)} Écouter</button>
      <span class="eq" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
      <span class="muted small" data-status="${ii}">Une seule écoute, comme à l'examen</span>
    </div>
  </div>`;
}

async function renderTest(view, kind, items, { minutes, mock = false }) {
  const started = Date.now();
  let offset = 0; const offsets = items.map(it => { const o = offset; offset += countQ(it); return o; });
  const total = offset;
  const practiceMode = { on: false };
  let ctrl = null;
  if (kind === 'reading') view.classList.add('wide');

  view.innerHTML = `
    <div class="test-head">
      <span class="timer" id="tmr">${icon('clock', 16)}<span>${minutes ? fmtTime(minutes * 60) : '00:00'}</span></span>
      <span class="grow small muted" id="progress-txt">0/${total} répondues</span>
      ${kind === 'listening' ? `<select id="rate" aria-label="Vitesse" style="width:auto;min-height:38px;padding:4px 8px"><option value="0.85">0.85×</option><option value="1" selected>1×</option><option value="1.1">1.1×</option></select>` : ''}
      ${kind === 'reading' ? `<span class="jump"><button class="btn sm ghost" data-jump="passage" aria-label="Aller au texte">${icon('read', 16)}</button><button class="btn sm ghost" data-jump="questions" aria-label="Aller aux questions">${icon('list', 16)}</button></span>` : ''}
      <button class="btn sm green" id="submit">${icon('check', 16)} Corriger</button>
    </div>
    <div id="result"></div>
    ${items.map((it, ii) => `
      <section class="anim" data-item="${ii}">
        ${items.length > 1 ? `<div class="section-title"><h2>${kind === 'reading' ? 'Section ' + it.section : 'Part ' + it.part} — ${esc(it.title)}</h2></div>` : (kind === 'reading' && /^\s*<h4/i.test(it.passage) ? '' : `<h1>${esc(it.title)}</h1>`)}
        ${kind === 'reading'
          ? `<div class="split"><div class="card passage passage-col">${it.passage}</div><div>${renderGroups(kind, it, ii, offsets[ii])}</div></div>`
          : `${player(it, ii)}<div>${renderGroups(kind, it, ii, offsets[ii])}</div><details class="acc" data-transcript="${ii}" hidden><summary>${icon('list')} Transcription</summary><div class="transcript">${it.script.map((l, li) => `<p data-line="${li}"><b>${esc((it.speakers.find(s => s.id === l.s) || {}).name || l.s)}</b>${esc(l.text)}</p>`).join('')}</div></details>`}
      </section>`).join('')}
    ${kind === 'listening' ? `<label class="row small muted anim" style="margin:8px 2px"><input type="checkbox" id="practice-mode"> Mode entraînement (réécoute autorisée)</label>` : ''}
    <button class="btn block green mt anim" id="submit2">${icon('check')} Corriger mes réponses</button>
  `;

  // paragraph letters already written in the text ("A — ...") -> hide the automatic label
  $$('.passage p[data-p]', view).forEach(p => { const lbl = p.dataset.p; const txt = p.textContent.trim().replace(/^\(/, ''); if (txt.startsWith(lbl) && /^[\s)]*[—–.:-]/.test(txt.slice(lbl.length))) p.classList.add('no-lbl'); });
  $$('[data-jump]', view).forEach(b => b.addEventListener('click', () => {
    const target = b.dataset.jump === 'passage' ? view.querySelector('.passage') : view.querySelector('.qgroup');
    target && window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 150, behavior: 'smooth' });
  }));

  // ---- answer capture
  const answers = {}; const unsure = new Set();
  const refreshCount = () => { view.querySelector('#progress-txt').textContent = `${Object.values(answers).filter(v => String(v).trim()).length}/${total} répondues`; };
  $$('.choice, .mcq', view).forEach(box => box.addEventListener('click', e => {
    const b = e.target.closest('button[data-val]'); if (!b || box.dataset.locked) return;
    box.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    answers[box.dataset.key] = b.dataset.val; refreshCount();
  }));
  $$('input[data-key], select[data-key]', view).forEach(inp => inp.addEventListener('input', () => { answers[inp.dataset.key] = inp.value; refreshCount(); }));
  $$('[data-unsure]', view).forEach(b => b.addEventListener('click', () => {
    const k = b.dataset.unsure; unsure.has(k) ? unsure.delete(k) : unsure.add(k);
    b.setAttribute('aria-pressed', String(unsure.has(k)));
  }));

  // ---- timer
  const tmrEl = view.querySelector('#tmr span');
  const t = timer(tmrEl, minutes ? minutes * 60 : 0, { countUp: !minutes, onEnd: () => { toast('Temps écoulé !', 'bad'); submit(); } }).start();

  // ---- listening audio
  if (kind === 'listening') {
    const pm = view.querySelector('#practice-mode');
    pm && pm.addEventListener('change', () => { practiceMode.on = pm.checked; });
    $$('[data-play]', view).forEach(btn => btn.addEventListener('click', async () => {
      const ii = +btn.dataset.play; const it = items[ii];
      if (!tts.supported()) { toast('Synthèse vocale indisponible sur ce navigateur', 'bad'); return; }
      if (ctrl) { ctrl.stop(); ctrl = null; }
      if (btn.dataset.playing) { delete btn.dataset.playing; btn.innerHTML = `${icon('play', 18)} Écouter`; return; }
      if (btn.dataset.used && !practiceMode.on && !submitted) { toast('À l\'examen, on n\'écoute qu\'une fois. Active le mode entraînement pour réécouter.'); return; }
      btn.dataset.used = '1'; btn.dataset.playing = '1';
      btn.innerHTML = `${icon('stop', 18)} Stop`;
      const status = view.querySelector(`[data-status="${ii}"]`);
      const eq = btn.parentElement.querySelectorAll('.eq i');
      const eqTween = window.gsap && eq.length ? window.gsap.to(eq, { height: '100%', duration: 0.35, ease: 'sine.inOut', yoyo: true, repeat: -1, stagger: { each: 0.12, from: 'random' } }) : null;
      const rate = +(view.querySelector('#rate')?.value || 1);
      ctrl = await tts.playScript(it.script, it.speakers, { rate, onLine: li => {
        status.textContent = `En cours… ${Math.round((li / it.script.length) * 100)} %`;
        if (submitted) { $$(`[data-transcript="${ii}"] p`, view).forEach(p => p.classList.toggle('now', +p.dataset.line === li)); }
      } });
      await ctrl.done;
      eqTween && eqTween.revert();
      delete btn.dataset.playing; btn.innerHTML = `${icon('play', 18)} Réécouter`;
      status.textContent = 'Écoute terminée';
    }));
  }

  // ---- submit
  let submitted = false;
  const submit = () => {
    if (submitted) return; submitted = true; t.stop(); if (ctrl) { ctrl.stop(); }
    let score = 0; const errs = [];
    items.forEach((it, ii) => it.groups.forEach(g => g.questions.forEach(q => {
      const key = `${ii}:${q.n}`; const given = answers[key] || '';
      const ok = isCorrect(q, given, g.type);
      if (ok) score++;
      const el = view.querySelector(`[data-q="${key}"]`);
      el.classList.add(ok ? 'right' : 'wrong');
      const correct = Array.isArray(q.answer) ? q.answer[0] : q.answer;
      el.querySelector('.feedback').innerHTML = `${ok ? '' : `<div><span class="correct">Réponse : ${esc(correct)}</span>${given ? ` <span class="muted">(toi : ${esc(given)})</span>` : ''}</div>`}<div class="muted">${esc(q.explain || '')}</div>`;
      $$('input,select', el).forEach(x => (x.disabled = true));
      $$('.choice,.mcq', el).forEach(x => (x.dataset.locked = '1'));
      if (!ok || unsure.has(key)) errs.push({ id: uid(), kind, itemId: it.id, n: q.n + offsets[ii], q: q.q, your: given, correct, explain: q.explain || '', date: today(), unsure: ok && unsure.has(key), reviewed: false, title: it.title });
    })));
    const band = mock && total >= 36 ? rawToBand(Math.round(score * 40 / total), kind) : estimateBand(score, total, kind);
    const sec = Math.round((Date.now() - started) / 1000);
    update(s => {
      s.attempts.push({ id: uid(), kind, itemIds: items.map(i => i.id), score, total, band, date: today(), sec, mock });
      s.errors.push(...errs);
      if (s.errors.length > 400) s.errors = s.errors.slice(-400);
    });
    logMinutes(sec / 60);
    markPlan(kind === 'listening' ? 'measure-l' : 'measure-r', 'practice-' + kind);

    const pct = score / total;
    const res = view.querySelector('#result');
    res.innerHTML = `<section class="card ${pct >= .75 ? '' : ''}" style="border-top:6px solid ${pct >= .75 ? 'var(--accent)' : pct >= .55 ? 'var(--warn)' : 'var(--danger)'}">
      <div class="row between">
        <div><div class="muted small">Score</div><div class="band-big"><span id="sc">0</span><span class="muted" style="font-size:1.4rem">/${total}</span></div></div>
        <div class="center"><div class="muted small">Band estimé</div><div class="band-big" style="color:var(--primary)" id="bd">${band}</div></div>
      </div>
      <p class="muted small mt mb0">${mock && total >= 36 ? 'Conversion officielle approximative (40 questions).' : `Estimation extrapolée sur 40 questions — indicative sur ${total} questions.`} Temps : ${fmtTime(sec)}. ${errs.length ? `${errs.length} question(s) ajoutée(s) au carnet d'erreurs.` : 'Aucune erreur, bravo.'}</p>
      <div class="btn-row mt">${errs.length ? `<a class="btn ghost" href="#/errors">${icon('flag', 18)} Carnet d'erreurs</a>` : ''}<a class="btn ghost" href="#/${kind}">${icon('list', 18)} Autres exercices</a></div>
    </section>`;
    countUp(res.querySelector('#sc'), score); pop(res.querySelector('#bd'));
    $$('[data-transcript]', view).forEach(d => { d.hidden = false; });
    // click a transcript line to hear it again
    $$('[data-transcript] p', view).forEach(p => p.addEventListener('click', () => {
      const ii = +p.closest('[data-transcript]').dataset.transcript; const it = items[ii]; const line = it.script[+p.dataset.line];
      const sp = it.speakers.find(s => s.id === line.s) || {}; tts.speak(line.text, sp.accent || 'en-GB', 0.95, sp.voice || 'female');
    }));
    ['#submit', '#submit2'].forEach(s => { const b = view.querySelector(s); if (b) b.disabled = true; });
    res.scrollIntoView({ behavior: 'smooth', block: 'start' });
    toast(`${score}/${total} · band ≈ ${band}`, pct >= .7 ? 'ok' : '');
  };
  view.querySelector('#submit').addEventListener('click', () => {
    const missing = total - Object.values(answers).filter(v => String(v).trim()).length;
    if (missing > 0 && !confirm(`${missing} question(s) sans réponse. Corriger quand même ? (À l'examen, ne laisse jamais de blanc.)`)) return;
    submit();
  });
  view.querySelector('#submit2').addEventListener('click', () => view.querySelector('#submit').click());

  return () => { t.stop(); if (ctrl) ctrl.stop(); tts.stopAll(); view.classList.remove('wide'); };
}
