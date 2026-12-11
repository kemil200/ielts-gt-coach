import { icon, ring, rings, bars, countUp, MODULES, esc } from '../ui.js';
import { get, today, streak } from '../store.js';
import { skillBands } from '../scoring.js';
import * as data from '../data.js';
import { dueCards } from '../srs.js';

function daysTo(dateStr) {
  if (!dateStr) return null;
  const d = new Date(dateStr + 'T09:00:00'); const n = new Date();
  return Math.ceil((d - n) / 86400000);
}

/** Today's plan — Mesurer → Planifier → Apprendre → Pratiquer (inspired by LearnHarness). */
export async function buildPlan() {
  const s = get();
  const [lessons, vocab, reading, listening] = await Promise.all([data.lessons(), data.vocab(), data.reading(), data.listening()]);
  const bands = skillBands(s);
  const tasks = [];
  const t = today();
  const doneToday = id => (s.notes.planDone?.[t] || []).includes(id);

  // 1. Measure: no baseline yet
  const hasL = s.attempts.some(a => a.kind === 'listening');
  const hasR = s.attempts.some(a => a.kind === 'reading');
  if (!hasL && listening.length) tasks.push({ id: 'measure-l', icon: 'headphones', color: MODULES.listening.color, title: 'Mesurer ton niveau en écoute', sub: 'Un exercice Part 1 pour calibrer ton plan', href: `#/listening/${listening[0].id}` });
  if (!hasR && reading.length) tasks.push({ id: 'measure-r', icon: 'read', color: MODULES.reading.color, title: 'Mesurer ton niveau en lecture', sub: 'Un texte Section 1 chronométré', href: `#/reading/${reading[0].id}` });

  // 2. Learn: next lesson in the path
  const next = lessons.find(l => !s.lessonsDone[l.id]);
  if (next) tasks.push({ id: 'lesson', icon: MODULES[next.module]?.icon || 'book', color: MODULES[next.module]?.color, title: next.title, sub: `Leçon · ${next.minutes} min`, href: `#/learn/${next.id}` });

  // 3. Vocabulary reviews
  const { due, fresh } = dueCards(vocab, { limitNew: 10 });
  if (due.length + fresh.length) tasks.push({ id: 'vocab', icon: 'cards', color: 'var(--c-gram)', title: `${due.length} révisions + ${fresh.length} nouveaux mots`, sub: 'Répétition espacée · 8 min', href: '#/vocab/study' });

  // 4. Practice the weakest skill (or rotate)
  const known = ['listening', 'reading', 'writing', 'speaking'].filter(k => bands[k] != null);
  let weakest;
  if (known.length) weakest = known.sort((a, b) => bands[a] - bands[b])[0];
  if (!weakest || known.length < 4) {
    const missing = ['writing', 'speaking', 'reading', 'listening'].filter(k => bands[k] == null);
    weakest = missing[0] || weakest;
  }
  const rot = ['writing', 'speaking', 'reading', 'listening'][new Date().getDay() % 4];
  const target = weakest || rot;
  const practiceMap = {
    writing: { title: 'Rédiger une lettre (Task 1)', sub: '20 min chrono · auto-évaluation', href: '#/writing' },
    speaking: { title: 'Cue card Part 2 enregistrée', sub: '1 min de préparation + 2 min de parole', href: '#/speaking' },
    reading: { title: 'Texte de lecture chronométré', sub: 'Vise 0 faute sur les TRUE/FALSE/NOT GIVEN', href: '#/reading' },
    listening: { title: 'Exercice d\'écoute', sub: 'Une seule écoute, comme le jour J', href: '#/listening' }
  };
  tasks.push({ id: 'practice-' + target, icon: MODULES[target].icon, color: MODULES[target].color, title: practiceMap[target].title, sub: (bands[target] != null ? `Ton point faible (≈ ${bands[target]}) · ` : '') + practiceMap[target].sub, href: practiceMap[target].href });

  // 5. Error log
  const open = s.errors.filter(e => !e.reviewed).length;
  if (open >= 3) tasks.push({ id: 'errors', icon: 'flag', color: 'var(--danger)', title: `Revoir ${open} erreurs`, sub: 'Comprendre pourquoi, puis reformuler', href: '#/errors' });

  return { tasks: tasks.slice(0, 5).map(x => ({ ...x, done: doneToday(x.id) })), bands, next };
}

export async function render(view) {
  const s = get();
  const { tasks, bands, next } = await buildPlan();
  const left = daysTo(s.profile.examDate);
  const mins = s.activity[today()] || 0;
  const goal = s.profile.dailyMinutes || 45;
  const name = s.profile.name ? esc(s.profile.name) : '';
  const hour = new Date().getHours();
  const hello = hour < 12 ? 'Bonjour' : hour < 18 ? 'Bon après-midi' : 'Bonsoir';

  view.innerHTML = `
    <section class="card hero anim">
      <div class="row between">
        <div class="grow">
          <div class="muted small">${hello}${name ? ', ' + name : ''}</div>
          <h1 style="margin:.2em 0 .35em">Objectif band ${s.profile.target}</h1>
          <div class="muted small">${left != null ? (left > 0 ? `<a href="#/plan" style="color:inherit;text-decoration:underline">${left} jours avant l'examen · voir le plan</a>` : left === 0 ? 'C\'est aujourd\'hui. Respire.' : 'Date d\'examen passée — mets-la à jour') : '<a href="#/plan" style="color:inherit;text-decoration:underline">Voir le plan d\'examen</a>'}</div>
        </div>
        ${ring(Math.min(1, mins / goal), { size: 84, stroke: 9, label: `${Math.round(mins)}`, sub: `/ ${goal} min`, color: '#fff' })}
      </div>
      <div class="row mt" style="gap:18px">
        <div><div class="muted tiny">Score estimé</div><div class="band-big" id="overall">${bands.overall ?? '–'}</div></div>
        <div class="grow muted small">${bands.overall ? `Écart à l'objectif : <strong style="color:#fff">${Math.max(0, s.profile.target - bands.overall).toFixed(1)}</strong>` : 'Le score global apparaît quand les 4 épreuves ont au moins un résultat.'}</div>
        <div class="row" style="gap:6px">${icon('flame', 18)}<strong>${streak()}</strong><span class="muted tiny">jours</span></div>
      </div>
    </section>

    <div class="section-title anim"><h2>Plan du jour</h2><span class="muted small">${tasks.filter(t => t.done).length}/${tasks.length}</span></div>
    <div>
      ${tasks.map(t => `
        <a class="list-item anim ${t.done ? 'done' : ''}" href="${t.href}" data-task="${t.id}">
          <span class="lead" style="background:${t.color || 'var(--primary)'}">${icon(t.done ? 'check' : t.icon)}</span>
          <span class="meta"><strong>${esc(t.title)}</strong><span>${esc(t.sub)}</span></span>
          ${icon('right', 20)}
        </a>`).join('')}
    </div>

    <div class="section-title anim"><h2>Tes 4 épreuves</h2><a href="#/progress">Détails</a></div>
    <div class="grid2">
      ${['listening', 'reading', 'writing', 'speaking'].map(k => {
        const b = bands[k]; const m = MODULES[k];
        return `<a class="tile anim" href="#/${k}">
          <div class="row between"><span class="badge-ico" style="background:${m.color}">${icon(m.icon)}</span><span class="chip ${b == null ? '' : b >= s.profile.target ? 'ok' : 'warn'}">${b == null ? 'à mesurer' : 'band ' + b}</span></div>
          <div><strong>${m.label}</strong><div class="muted small">${m.fr}</div></div>
          <div class="bar"><i data-bar="${b == null ? 0 : b / 9}" style="background:${m.color}"></i></div>
        </a>`;
      }).join('')}
    </div>

    ${next ? `<div class="section-title anim"><h2>Continuer le cours</h2><a href="#/learn">Tout voir</a></div>
    <a class="card anim row" href="#/learn/${next.id}" style="text-decoration:none;color:inherit">
      <span class="badge-ico" style="width:48px;height:48px;border-radius:15px;display:grid;place-items:center;color:#fff;background:${MODULES[next.module]?.color}">${icon(MODULES[next.module]?.icon || 'book')}</span>
      <span class="grow"><strong>${esc(next.title)}</strong><br><span class="muted small">${esc(next.summary || '')}</span></span>
      ${icon('right')}
    </a>` : ''}

    <div class="callout info anim mt">${icon('spark')}<div><strong>Méthode :</strong> mesurer → apprendre → pratiquer → corriger. Chaque erreur (et chaque réponse « pas sûr ») part dans ton carnet d'erreurs pour être revue.</div></div>
  `;
  rings(view); bars(view);
  if (bands.overall) countUp(view.querySelector('#overall'), bands.overall, { decimals: 1 });
}
