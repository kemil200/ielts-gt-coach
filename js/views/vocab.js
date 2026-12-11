import { icon, esc, toast, ring, rings, bars, $$, reducedMotion, pop } from '../ui.js';
import { get, update, uid, today, logMinutes, markPlan } from '../store.js';
import { normalize } from '../scoring.js';
import * as dict from '../dict.js';
import * as data from '../data.js';
import * as srs from '../srs.js';
import * as tts from '../tts.js';

/** Fill an element with UK / US IPA from FreeDictionaryAPI + accent-specific playback. */
export async function pronBlock(el, word) {
  if (!el) return;
  el.innerHTML = `<span class="muted tiny">Prononciation…</span>`;
  const d = await dict.lookup(word);
  const row = (flag, accent, ipas) => `<button type="button" class="pron-btn" data-accent="${accent}" aria-label="Écouter en accent ${flag}">${icon('volume', 16)}<strong>${flag}</strong><span>${ipas.length ? esc(ipas.join('  ·  ')) : '—'}</span></button>`;
  const yg = `<div class="tiny mt"><a href="https://youglish.com/pronounce/${encodeURIComponent(word)}/english/uk" target="_blank" rel="noopener">${icon('play', 12)} YouGlish UK</a> · <a href="https://youglish.com/pronounce/${encodeURIComponent(word)}/english/us" target="_blank" rel="noopener">YouGlish US</a> <span class="muted">(vraies vidéos)</span></div>`;
  if (!d) {
    el.innerHTML = `${row('UK', 'en-GB', [])}${row('US', 'en-US', [])}<div class="tiny muted">IPA indisponible (hors ligne ou expression composée).</div>${yg}`;
  } else {
    el.innerHTML = `${row('UK', 'en-GB', d.uk)}${row('US', 'en-US', d.us)}<div class="tiny muted"><a href="${esc(d.url)}" target="_blank" rel="noopener">Wiktionary</a> via FreeDictionaryAPI.com</div>${yg}`;
  }
  $$('.pron-btn', el).forEach(b => b.addEventListener('click', e => { e.stopPropagation(); tts.speak(word, b.dataset.accent, 0.85); }));
}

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
      <a class="btn ghost block mt" href="#/vocab/audio">${icon('headphones')} Mode audio · dictée de mots</a>
    </section>
    <div class="section-title anim"><h2>Par thème</h2><a href="#/vocab/list">Liste complète</a></div>
    ${topics.map(tp => {
      const words = vocab.filter(v => v.topic === tp); const learned = words.filter(v => s[v.id]).length;
      return `<a class="list-item anim" href="#/vocab/study?topic=${tp}"><span class="lead" style="background:var(--c-gram)">${icon('cards')}</span><span class="meta"><strong>${TOPIC_FR[tp] || tp}</strong><span>${learned}/${words.length} vus</span><div class="bar" style="margin-top:6px;height:6px"><i data-bar="${words.length ? learned / words.length : 0}" style="background:var(--c-gram)"></i></div></span>${icon('right', 20)}</a>`;
    }).join('')}
    <p class="tiny muted anim center">${dict.ATTRIBUTION}</p>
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
            <div class="row between"><strong style="font-size:1.3rem">${esc(v.word)}</strong><button class="icon-btn" id="say" aria-label="Écouter l'exemple">${icon('volume', 20)}</button></div>
            <div class="pron" data-pron></div>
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
      pronBlock(card.querySelector('[data-pron]'), v.word);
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
      <div><div class="pron" data-pron-word="${esc(v.word)}"></div><p class="small mb0">${esc(v.def || '')}</p><p class="small"><em>${esc(v.example || '')}</em></p>${v.collocations?.length ? `<div class="row wrap" style="gap:6px">${v.collocations.map(c => `<span class="chip pri">${esc(c)}</span>`).join('')}</div>` : ''}</div></details>`).join('') || '<div class="empty">Aucun résultat.</div>';
  };
  res.addEventListener('toggle', e => { const d = e.target; if (d.open) { const p = d.querySelector('[data-pron-word]'); if (p && !p.dataset.done) { p.dataset.done = '1'; pronBlock(p, p.dataset.pronWord); } } }, true);
  paint('');
  let tmo; view.querySelector('#q').addEventListener('input', e => { clearTimeout(tmo); tmo = setTimeout(() => paint(e.target.value), 150); });
}

/** Mode audio: hear a word (UK or US voice), type its spelling — trains Listening spelling. */
export async function audio(view) {
  const vocab = await data.vocab();
  const s = get().srs;
  const single = vocab.filter(v => /^[a-z'-]+$/.test(dict.headword(v.word)));
  const mix = a => a.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(p => p[1]);
  const pool = [...mix(single.filter(v => s[v.id])).slice(0, 10), ...mix(single.filter(v => !s[v.id]))].slice(0, 15);
  let i = 0, score = 0, accent = 'en-GB';
  try { accent = localStorage.getItem('ieltsgt.accent') || 'en-GB'; } catch {}
  const started = Date.now(); const missed = [];
  if (!tts.supported()) { view.innerHTML = `<div class="card empty">${icon('alert', 40)}<p>Synthèse vocale indisponible sur ce navigateur. Utilise Chrome ou Edge.</p></div>`; return; }
  if (!pool.length) { view.innerHTML = `<div class="card empty">${icon('cards', 40)}<p>Pas de mots disponibles.</p></div>`; return; }

  const paint = () => {
    const v = pool[i]; const w = dict.headword(v.word);
    view.innerHTML = `
      <div class="row between anim mb"><span class="muted small">${i + 1} / ${pool.length} · ${score} juste${score > 1 ? 's' : ''}</span>
        <div class="seg" role="group" aria-label="Accent">${[['en-GB', 'UK'], ['en-US', 'US']].map(([k, l]) => `<button data-acc="${k}" aria-pressed="${accent === k}">${l}</button>`).join('')}</div></div>
      <div class="bar anim mb"><i style="transform:scaleX(${i / pool.length});transform-origin:left"></i></div>
      <section class="card anim center">
        <p class="muted small">Écoute le mot puis écris-le. À l'examen, une faute d'orthographe = réponse fausse.</p>
        <div class="btn-row"><button class="btn" id="play">${icon('volume')} Écouter</button><button class="btn ghost" id="slow">Lentement</button></div>
        <label class="field mt"><span class="sr-only">Orthographe</span><input type="text" id="ans" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Tape le mot entendu" style="text-align:center;font-size:1.2rem"></label>
        <button class="btn green block" id="check">${icon('check')} Vérifier</button>
        <div id="fb" class="mt" style="text-align:left"></div>
      </section>
      <p class="tiny muted center anim">${dict.ATTRIBUTION}</p>`;
    const say = rate => tts.speak(w, accent, rate);
    setTimeout(() => say(0.9), 250);
    view.querySelector('#play').onclick = () => say(0.9);
    view.querySelector('#slow').onclick = () => say(0.6);
    $$('[data-acc]', view).forEach(b => (b.onclick = () => {
      accent = b.dataset.acc; try { localStorage.setItem('ieltsgt.accent', accent); } catch {}
      $$('[data-acc]', view).forEach(x => x.setAttribute('aria-pressed', String(x === b))); say(0.9);
    }));
    const input = view.querySelector('#ans'); input.focus();
    const check = () => {
      const ok = normalize(input.value) === normalize(w);
      if (ok) { score++; srs.review(v.id, 2); } else { srs.review(v.id, 0); missed.push({ v, given: input.value }); }
      input.disabled = true;
      const fb = view.querySelector('#fb');
      fb.innerHTML = `<div class="q ${ok ? 'right' : 'wrong'}" style="display:block"><strong>${ok ? 'Exact :' : 'Orthographe :'} ${esc(w)}</strong>${!ok && input.value ? ` <span class="muted">(toi : ${esc(input.value)})</span>` : ''}<div class="small">${esc(v.fr || '')}</div></div><div class="pron" data-pron></div><p class="small"><em>${esc(v.example || '')}</em></p>`;
      if (ok) pop(fb.firstElementChild);
      pronBlock(fb.querySelector('[data-pron]'), w);
      const btn = view.querySelector('#check'); btn.innerHTML = `${i + 1 < pool.length ? 'Mot suivant' : 'Terminer'} ${icon('right', 18)}`;
      btn.onclick = () => { i++; i < pool.length ? paint() : finish(); };
    };
    view.querySelector('#check').onclick = check;
    input.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); view.querySelector('#check').click(); } });
    // the router animates the first word; later words animate here (never both: two gsap.from() on one element freeze it invisible)
    if (i > 0 && window.gsap && !reducedMotion()) window.gsap.fromTo($$('.anim', view), { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, stagger: 0.04, duration: 0.3 });
  };

  const finish = () => {
    logMinutes((Date.now() - started) / 60000); markPlan('vocab');
    if (missed.length) update(st => { st.errors.push(...missed.map(m => ({ id: uid(), kind: 'vocab', itemId: m.v.id, n: 0, q: `Dictée : ${m.v.fr}`, your: m.given, correct: dict.headword(m.v.word), explain: m.v.example || '', date: today(), unsure: false, reviewed: false, title: 'Mode audio' }))); });
    view.innerHTML = `<div class="card center anim">${icon('headphones', 48)}<h1 class="mt">${score}/${pool.length}</h1><p class="muted">${missed.length ? `Mots à retravailler : ${missed.map(m => esc(dict.headword(m.v.word))).join(', ')}. Ils reviennent en révision aujourd'hui.` : 'Orthographe parfaite.'}</p><div class="btn-row"><button class="btn" id="again">Recommencer</button><a class="btn ghost" href="#/vocab">Vocabulaire</a></div></div>`;
    view.querySelector('#again').onclick = () => audio(view);
    pop(view.querySelector('.card'));
  };
  paint();
  return () => tts.stopAll();
}
