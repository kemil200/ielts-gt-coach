import { icon, esc, MODULES, toast, pop, shake, bars, setTitle } from '../ui.js';
import { get, update, today, logMinutes, markPlan } from '../store.js';
import * as data from '../data.js';

const ORDER = ['overview', 'listening', 'reading', 'writing', 'speaking', 'grammar', 'strategy'];

export async function list(view) {
  const lessons = await data.lessons();
  const s = get();
  const done = lessons.filter(l => s.lessonsDone[l.id]).length;
  const groups = ORDER.map(m => [m, lessons.filter(l => l.module === m)]).filter(([, ls]) => ls.length);

  view.innerHTML = `
    <section class="card anim">
      <div class="row between"><div><h1 class="mb0">Le cours complet</h1><div class="muted small">Format, stratégies et critères des examinateurs, module par module.</div></div></div>
      <div class="row mt"><div class="bar grow"><i data-bar="${lessons.length ? done / lessons.length : 0}"></i></div><strong class="small">${done}/${lessons.length}</strong></div>
    </section>
    ${groups.map(([m, ls]) => `
      <div class="section-title anim"><h2>${MODULES[m]?.fr || m}</h2><span class="muted small">${ls.filter(l => s.lessonsDone[l.id]).length}/${ls.length}</span></div>
      ${ls.map((l, i) => {
        const d = s.lessonsDone[l.id];
        return `<a class="list-item anim ${d ? 'done' : ''}" href="#/learn/${l.id}">
          <span class="lead" style="background:${MODULES[l.module]?.color}">${d ? icon('check') : `<strong>${i + 1}</strong>`}</span>
          <span class="meta"><strong>${esc(l.title)}</strong><span>${l.minutes} min${d ? ` · quiz ${Math.round((d.quiz || 0) * 100)} %` : ''}</span></span>
          ${icon('right', 20)}
        </a>`;
      }).join('')}
    `).join('')}
    ${!lessons.length ? `<div class="empty">${icon('book', 40)}<p>Le contenu du cours n'est pas encore chargé.</p></div>` : ''}
  `;
  bars(view);
}

export async function lesson(view, id) {
  const lessons = await data.lessons();
  const idx = lessons.findIndex(l => l.id === id);
  const l = lessons[idx];
  if (!l) { view.innerHTML = `<div class="empty">Leçon introuvable.</div>`; return; }
  setTitle(MODULES[l.module]?.fr || 'Leçon');
  const started = Date.now();
  const nextL = lessons[idx + 1];

  view.innerHTML = `
    <section class="card anim" style="border-top:6px solid ${MODULES[l.module]?.color}">
      <span class="chip pri">${MODULES[l.module]?.fr || ''} · ${l.minutes} min</span>
      <h1 class="mt">${esc(l.title)}</h1>
      <p class="muted mb0">${esc(l.summary || '')}</p>
    </section>
    ${(l.sections || []).map(sec => `
      <section class="card anim prose"><h2>${esc(sec.h)}</h2>${sec.body}</section>`).join('')}
    ${l.keyPoints?.length ? `<section class="card anim"><h2>À retenir</h2><ul class="keypoints">${l.keyPoints.map(k => `<li>${icon('check', 20)}<span>${esc(k)}</span></li>`).join('')}</ul></section>` : ''}
    ${l.quiz?.length ? `<section class="card anim" id="quiz"><h2>Vérifie ta compréhension</h2>
      <p class="muted small">Explique-toi la réponse avant de cliquer (méthode Feynman).</p>
      ${l.quiz.map((q, qi) => `
        <div class="q" data-qi="${qi}">
          <div class="qtext"><span class="num">${qi + 1}</span><div>${esc(q.q)}</div></div>
          ${q.options.map((o, oi) => `<button class="mcq-opt" data-oi="${oi}" aria-pressed="false">${String.fromCharCode(65 + oi)}. ${esc(o)}</button>`).join('')}
          <div class="feedback"></div>
        </div>`).join('')}
    </section>` : ''}
    <div class="btn-row anim">
      <button class="btn green" id="finish">${icon('check')} Leçon terminée</button>
      ${nextL ? `<a class="btn ghost" href="#/learn/${nextL.id}">Suivante ${icon('right', 18)}</a>` : ''}
    </div>
  `;

  const answers = {};
  view.querySelectorAll('#quiz .q').forEach(qEl => {
    const qi = +qEl.dataset.qi; const q = l.quiz[qi];
    qEl.querySelectorAll('.mcq-opt').forEach(btn => btn.addEventListener('click', () => {
      if (answers[qi] != null) return;
      const oi = +btn.dataset.oi; answers[qi] = oi;
      btn.setAttribute('aria-pressed', 'true');
      const ok = oi === q.answer;
      qEl.classList.add(ok ? 'right' : 'wrong');
      qEl.querySelector('.feedback').innerHTML = `<span class="correct">${ok ? 'Exact.' : `Réponse : ${String.fromCharCode(65 + q.answer)}.`}</span> ${esc(q.explain || '')}`;
      ok ? pop(qEl) : shake(qEl);
    }));
  });

  view.querySelector('#finish').addEventListener('click', () => {
    const n = l.quiz?.length || 0;
    const correct = Object.entries(answers).filter(([qi, oi]) => l.quiz[qi].answer === oi).length;
    update(s => { s.lessonsDone[l.id] = { date: today(), quiz: n ? correct / n : 1 }; });
    logMinutes(Math.max(1, Math.min(l.minutes || 10, (Date.now() - started) / 60000)));
    markPlan('lesson');
    toast(n ? `Leçon validée · quiz ${correct}/${n}` : 'Leçon validée', 'ok');
    location.hash = nextL ? `#/learn/${nextL.id}` : '#/learn';
  });
}
