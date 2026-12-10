import { icon, esc, toast, ring, rings, bars, $$, reducedMotion, pop } from '../ui.js';
import { get, logMinutes, markPlan } from '../store.js';
import * as data from '../data.js';
import * as srs from '../srs.js';
import * as tts from '../tts.js';

const TOPIC_FR = { work: 'Travail', housing: 'Logement', health: 'Santé', environment: 'Environnement', technology: 'Technologie', education: 'Éducation', travel: 'Voyage', shopping: 'Consommation', leisure: 'Loisirs', society: 'Société', letters: 'Lettres', linking: 'Connecteurs', family: 'Famille', food: 'Alimentation' };

export async function render(view) {
  const vocab = await data.vocab();
  const st = srs.stats(vocab);
  const { due, fresh } = srs.dueCards(vocab);
  const s = get().srs;
  const topics = [...new Set(vocab.map(v => v.topic))];
  view.innerHTML = `
    <section class="card anim">
      <div class="row">
        ${ring(st.total ? st.learned / st.total : 0, { size: 92, stroke: 10, label: st.learned, sub: `/ ${st.total}` })}
        <div class="grow"><h1 class="mb0">Vocabulaire</h1><div class="muted small">${st.mastered} maîtrisés · ${st.due} à réviser aujourd'hui</div></div>
      </div>
      <a class="btn block mt" href="#/vocab/study">${icon('cards')} Réviser (${due.length} + ${fresh.length} nouveaux)</a>
    </section>
    <div class="section-title anim"><h2>Par thème</h2><a href="#/vocab/list">Liste complète</a></div>
    ${topics.map(tp => {
      const words = vocab.filter(v => v.topic === tp); const learned = words.filter(v => s[v.id]).length;
      return `<a class="list-item anim" href="#/vocab/study?topic=${tp}"><span class="lead" style="background:var(--c-gram)">${icon('cards')}</span><span class="meta"><strong>${TOPIC_FR[tp] || tp}</strong><span>${learned}/${words.length} vus</span><div class="bar" style="margin-top:6px;height:6px"><i data-bar="${words.length ? learned / words.length : 0}" style="background:var(--c-gram)"></i></div></span>${icon('right', 20)}</a>`;
    }).join('')}
    <div class="callout info anim">${icon('spark')}<div>Répétition espacée : un mot réussi revient dans 1, 3, 7, 16 puis 35 jours. Un mot raté revient aujourd'hui. 10 minutes par jour suffisent.</div></div>
  `;
  rings(view); bars(view);
}

export async function study(view) {
  const all = await data.vocab();
  const topic = new URLSearchParams(location.hash.split('?')[1] || '').get('topic');
  const pool = topic ? all.filter(v => v.topic === topic) : all;
  const { queue } = srs.dueCards(pool, { limitNew: topic ? 15 : 10 });
  const started = Date.now();
  let i = 0, flipped = false, reviewed = 0;

  if (!queue.length) {
    view.innerHTML = `<div class="card empty anim">${icon('check', 44)}<h2>Rien à réviser</h2><p>Reviens demain, ou choisis un thème pour apprendre de nouveaux mots.</p><a class="btn" href="#/vocab">Thèmes</a></div>`;
    return;
  }

  const paint = () => {
    const v = queue[i]; flipped = false;
    view.innerHTML = `
      <div class="row between anim mb"><span class="muted small">${i + 1} / ${queue.length}</span><span class="chip">${TOPIC_FR[v.topic] || v.topic} · ${v.level || ''}</span></div>
      <div class="bar anim mb"><i style="transform:scaleX(${i / queue.length});transform-origin:left"></i></div>
      <div class="flash-wrap anim">
        <div class="flash" id="card" role="button" tabindex="0" aria-label="Retourner la carte">
          <div class="face front">
            <div class="muted small">${esc(v.pos || '')}</div>
            <div class="word">${esc(v.word)}</div>
            <p class="muted mt">${esc(v.def || '')}</p>
            <p class="tiny muted">Touchez pour voir la traduction</p>
          </div>
          <div class="face back">
            <div class="row between"><strong style="font-size:1.3rem">${esc(v.word)}</strong><button class="icon-btn" id="say" aria-label="Écouter">${icon('volume', 20)}</button></div>
            <p class="mt" style="font-size:1.15rem;font-weight:750;color:var(--primary)">${esc(v.fr)}</p>
            <p><em>${esc(v.example || '')}</em></p>
            ${v.collocations?.length ? `<div class="row wrap" style="gap:6px">${v.collocations.map(c => `<span class="chip pri">${esc(c)}</span>`).join('')}</div>` : ''}
          </div>
        </div>
      </div>
      <div class="grade-row anim" id="grades" style="visibility:hidden">
        <button class="btn danger" data-g="0">À revoir<small>aujourd'hui</small></button>
        <button class="btn ghost" data-g="1">Difficile<small>bientôt</small></button>
        <button class="btn green" data-g="2">Facile<small>plus tard</small></button>
      </div>`;
    const card = view.querySelector('#card');
    const flip = () => {
      if (flipped) return; flipped = true;
      if (window.gsap && !reducedMotion()) window.gsap.to(card, { rotationY: 180, duration: 0.55, ease: 'power3.inOut' });
      else card.style.transform = 'rotateY(180deg)';
      const g = view.querySelector('#grades'); g.style.visibility = 'visible';
      if (window.gsap && !reducedMotion()) window.gsap.from(g.children, { y: 16, autoAlpha: 0, stagger: 0.06, duration: 0.3, delay: 0.25 });
      tts.speak(v.word, 'en-GB', 0.9);
    };
    card.addEventListener('click', e => { if (e.target.closest('#say')) { tts.speak(`${v.word}. ${v.example || ''}`, 'en-GB', 0.9); return; } flip(); });
    card.addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); flip(); } });
    $$('#grades button', view).forEach(b => b.addEventListener('click', () => {
      srs.review(v.id, +b.dataset.g); reviewed++;
      if (+b.dataset.g === 0) queue.push(v);           // see it again in this session
      const go = () => { i++; i < queue.length ? paint() : finish(); };
      if (window.gsap && !reducedMotion()) window.gsap.to(card, { x: +b.dataset.g === 0 ? -60 : 60, autoAlpha: 0, duration: 0.22, ease: 'power2.in', onComplete: go });
      else go();
    }));
  };

  const finish = () => {
    logMinutes((Date.now() - started) / 60000); markPlan('vocab');
    view.innerHTML = `<div class="card center anim">${icon('trophy', 48)}<h1 class="mt">Session terminée</h1><p class="muted">${reviewed} cartes revues. Prochaine révision programmée automatiquement.</p><div class="btn-row"><a class="btn" href="#/">Accueil</a><a class="btn ghost" href="#/vocab">Vocabulaire</a></div></div>`;
    pop(view.querySelector('.card'));
  };

  paint();
  return () => tts.stopAll();
}

export async function list(view) {
  const vocab = await data.vocab();
  const s = get().srs;
  view.innerHTML = `
    <label class="field anim"><span class="sr-only">Rechercher</span><input type="text" id="q" placeholder="Rechercher un mot (anglais ou français)…" autocomplete="off"></label>
    <div id="res"></div>`;
  const res = view.querySelector('#res');
  const paint = q => {
    q = q.trim().toLowerCase();
    const list = vocab.filter(v => !q || v.word.toLowerCase().includes(q) || (v.fr || '').toLowerCase().includes(q)).slice(0, 120);
    res.innerHTML = list.map(v => `<details class="acc"><summary><span class="grow"><strong>${esc(v.word)}</strong> <span class="muted small">${esc(v.fr)}</span></span>${s[v.id] ? `<span class="chip ${s[v.id].box >= 4 ? 'ok' : ''}">boîte ${s[v.id].box}</span>` : ''}</summary>
      <div><p class="small mb0">${esc(v.def || '')}</p><p class="small"><em>${esc(v.example || '')}</em></p>${v.collocations?.length ? `<div class="row wrap" style="gap:6px">${v.collocations.map(c => `<span class="chip pri">${esc(c)}</span>`).join('')}</div>` : ''}</div></details>`).join('') || '<div class="empty">Aucun résultat.</div>';
  };
  paint('');
  let tmo; view.querySelector('#q').addEventListener('input', e => { clearTimeout(tmo); tmo = setTimeout(() => paint(e.target.value), 150); });
}
