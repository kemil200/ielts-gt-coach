import { icon, esc, toast, setTitle, $$, pop, shake } from '../ui.js';
import { get, update, today, logMinutes, markPlan } from '../store.js';
import { normalize } from '../scoring.js';
import * as data from '../data.js';

export async function list(view) {
  const g = await data.grammar();
  const s = get().grammarDone;
  view.innerHTML = `
    <section class="card anim"><h1 class="mb0">Grammaire pour band 7+</h1><p class="muted small mb0">GRA = 25 % de ta note en Writing et en Speaking. Ces points ciblent les erreurs typiques des francophones.</p></section>
    ${g.map((p, i) => { const d = s[p.id]; return `<a class="list-item anim ${d && d.score >= .8 ? 'done' : ''}" href="#/grammar/${p.id}">
      <span class="lead" style="background:var(--c-gram)">${d && d.score >= .8 ? icon('check') : `<strong>${i + 1}</strong>`}</span>
      <span class="meta"><strong>${esc(p.title)}</strong><span>${d ? `Dernier score ${Math.round(d.score * 100)} %` : `${p.drill?.length || 0} exercices`}</span></span>${icon('right', 20)}</a>`; }).join('')}`;
}

export async function point(view, id) {
  const all = await data.grammar();
  const idx = all.findIndex(x => x.id === id); const p = all[idx];
  if (!p) { view.innerHTML = '<div class="empty">Introuvable.</div>'; return; }
  setTitle('Grammaire');
  const started = Date.now();
  view.innerHTML = `
    <section class="card anim" style="border-top:6px solid var(--c-gram)"><h1>${esc(p.title)}</h1><div class="prose">${p.rule}</div></section>
    <section class="card anim">
      <div class="q wrong" style="display:block"><strong>${icon('x', 16)} ${esc(p.wrong)}</strong></div>
      <div class="q right" style="display:block"><strong>${icon('check', 16)} ${esc(p.right)}</strong></div>
      <p class="muted small mb0">${esc(p.explain || '')}</p>
    </section>
    <section class="card anim"><h2>Exercices</h2>
      ${(p.drill || []).map((d, i) => `<div class="q" data-i="${i}"><div class="qtext"><span class="num">${i + 1}</span><div>${esc(d.q)}</div></div>
        <div class="ans-row"><input type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Réponse ${i + 1}"></div>
        <div class="feedback"></div></div>`).join('')}
      <button class="btn block green" id="check">${icon('check')} Vérifier</button>
    </section>
    ${all[idx + 1] ? `<a class="btn ghost block anim" href="#/grammar/${all[idx + 1].id}">Point suivant ${icon('right', 18)}</a>` : ''}`;
  view.querySelector('#check').addEventListener('click', () => {
    let ok = 0;
    $$('.q[data-i]', view).forEach(el => {
      const d = p.drill[+el.dataset.i]; const v = el.querySelector('input').value;
      const answers = Array.isArray(d.answer) ? d.answer : [d.answer];
      const good = answers.some(a => normalize(a) === normalize(v));
      if (good) ok++;
      el.classList.remove('right', 'wrong'); el.classList.add(good ? 'right' : 'wrong');
      el.querySelector('.feedback').innerHTML = good ? 'Exact.' : `<span class="correct">${esc(answers[0])}</span> ${d.hint ? `<span class="muted">· ${esc(d.hint)}</span>` : ''}`;
      good ? pop(el) : shake(el);
    });
    const n = p.drill?.length || 1;
    update(s => { s.grammarDone[p.id] = { date: today(), score: ok / n }; });
    logMinutes((Date.now() - started) / 60000);
    markPlan('grammar');
    toast(`${ok}/${n}`, ok / n >= .8 ? 'ok' : '');
  });
}
