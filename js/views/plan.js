// Week-by-week study plan up to the exam date: phases, weekly targets scaled to daily minutes,
// live progress for the current week computed from what the learner actually did.
import { icon, esc, MODULES, bars } from '../ui.js';
import { get } from '../store.js';
import { skillBands } from '../scoring.js';

const DAY = 86400000;
const monday = d => { const x = new Date(d); x.setHours(12, 0, 0, 0); x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); return x; };
const fmt = d => d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' });

const PHASES = {
  found: ['Fondations', 'Cours, grammaire et vocabulaire. Un premier test de chaque épreuve pour mesurer ton point de départ.', 'var(--c-gram)'],
  target: ['Entraînement ciblé', 'Exercices par épreuve, avec un effort supplémentaire sur ta plus faible. Une lettre et un essai par semaine.', 'var(--primary)'],
  exam: ['Conditions d\'examen', 'Tests complets chronométrés, copies en temps réel, Speaking enregistré. Le carnet d\'erreurs devient ta priorité.', 'var(--c-write)'],
  final: ['Dernière ligne droite', 'Un dernier test en début de semaine, puis révision légère. La veille : repos, rien de nouveau.', 'var(--accent)']
};

/** Assign a phase to each week index (0-based) for a plan of n weeks. */
function phaseOf(i, n) {
  if (i === n - 1) return 'final';
  const exam = Math.min(3, Math.max(1, Math.round(n * 0.25)));
  if (i >= n - 1 - exam) return 'exam';
  if (n <= 4) return 'target';
  return i < Math.max(1, Math.round(n * 0.35)) ? 'found' : 'target';
}

/** Weekly targets: [key, label, count, href]. */
function targets(phase, minutes, weak) {
  const f = Math.max(0.5, Math.min(2, minutes / 45));
  const n = x => Math.max(1, Math.round(x * f));
  const T = {
    found: [['lessons', 'Leçons du cours', n(4), '#/learn'], ['listening', 'Exercices Listening', n(2), '#/listening'], ['reading', 'Exercices Reading', n(2), '#/reading'],
      ['writing', 'Copie Writing (lettre ou essai)', 1, '#/writing'], ['speaking', 'Session Speaking', n(1), '#/speaking'], ['para', 'Séries Paraphrases', n(2), '#/paraphrase'], ['repair', 'Séries Phrases à réparer', n(2), '#/repair']],
    target: [['listening', 'Exercices Listening', n(3), '#/listening'], ['reading', 'Exercices Reading', n(3), '#/reading'], ['writing', 'Copies Writing (1 lettre + 1 essai)', 2, '#/writing'],
      ['speaking', 'Sessions Speaking', n(2), '#/speaking'], ['para', 'Séries Paraphrases', n(2), '#/paraphrase'], ['repair', 'Séries Phrases à réparer', n(1), '#/repair'], ['upgrade', 'Séries Band 6 → 8', n(1), '#/upgrade']],
    exam: [['mock-listening', 'Listening complet chronométré', 1, '#/mock/listening'], ['mock-reading', 'Reading complet chronométré', 1, '#/mock/reading'], ['writing', 'Copies Writing en 60 min', 2, '#/writing'],
      ['speaking', 'Sessions Speaking (Parts 1 à 3)', 2, '#/speaking'], ['errors', 'Erreurs revues', 10, '#/errors']],
    final: [['mock-listening', 'Dernier Listening complet', 1, '#/mock/listening'], ['mock-reading', 'Dernier Reading complet', 1, '#/mock/reading'], ['writing', 'Copie Writing', 1, '#/writing'], ['speaking', 'Session Speaking', 1, '#/speaking']]
  }[phase];
  if (weak && phase === 'target') { const t = T.find(x => x[0] === weak); if (t) { t[2] += weak === 'writing' ? 1 : 2; t[1] += ' · ta priorité'; } }
  return T;
}

/** What the learner did between two dates (inclusive start, exclusive end), by target key. */
function done(s, from, to) {
  const inWeek = d => { if (!d) return false; const t = new Date(d + 'T12:00:00').getTime(); return t >= from && t < to; };
  const series = (kind, size) => Math.floor(Object.values(s.drills?.[kind] || {}).filter(h => inWeek(h.last)).length / size);
  return {
    lessons: Object.values(s.lessonsDone).filter(x => inWeek(x.date)).length,
    listening: s.attempts.filter(a => a.kind === 'listening' && !a.mock && inWeek(a.date)).length,
    reading: s.attempts.filter(a => a.kind === 'reading' && !a.mock && inWeek(a.date)).length,
    'mock-listening': s.attempts.filter(a => a.kind === 'listening' && a.mock && inWeek(a.date)).length,
    'mock-reading': s.attempts.filter(a => a.kind === 'reading' && a.mock && inWeek(a.date)).length,
    writing: s.writing.filter(w => inWeek(w.date)).length,
    speaking: s.speaking.filter(x => inWeek(x.date)).length,
    para: series('para', 12), repair: series('repair', 10), upgrade: series('upgrade', 6),
    errors: s.errors.filter(e => e.reviewed && inWeek(e.reviewedOn)).length
  };
}

export function render(view) {
  const s = get(); const p = s.profile;
  const now = new Date(); const start = monday(now);
  const exam = p.examDate ? new Date(p.examDate + 'T09:00:00') : null;
  const valid = exam && exam > now;
  const weeks = valid ? Math.max(1, Math.ceil((monday(exam) - start) / (7 * DAY)) + 1) : 8;
  const bands = skillBands(s);
  const measured = ['listening', 'reading', 'writing', 'speaking'].filter(k => bands[k] != null);
  const missing = ['listening', 'reading', 'writing', 'speaking'].filter(k => bands[k] == null);
  const weak = measured.length >= 2 ? [...measured].sort((a, b) => bands[a] - bands[b])[0] : null;
  const minutes = p.dailyMinutes || 45;
  const days = valid ? Math.ceil((exam - now) / DAY) : null;

  const list = Array.from({ length: weeks }, (_, i) => {
    const from = new Date(start.getTime() + i * 7 * DAY); const to = new Date(from.getTime() + 7 * DAY);
    return { i, from, to, phase: phaseOf(i, weeks) };
  });
  const cur = list[0];
  const did = done(s, cur.from.getTime(), cur.to.getTime());
  const tg = targets(cur.phase, minutes, weak);
  const pct = Math.round(100 * tg.reduce((a, [k, , c]) => a + Math.min(1, (did[k] || 0) / c), 0) / tg.length);

  view.innerHTML = `
    <section class="card anim"><h1 class="mb0">Plan jusqu'à l'examen</h1>
      <p class="muted small mb0">${valid ? `Examen le <strong>${exam.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</strong> : ${days} jour${days > 1 ? 's' : ''}, ${weeks} semaine${weeks > 1 ? 's' : ''} de préparation à ${minutes} min par jour.`
        : `Pas de date d'examen${exam ? ' à venir' : ''} : voici un plan type de 8 semaines. <a href="#/settings">Ajoute ta date</a> pour l'adapter.`}</p>
      ${weak ? `<p class="small mt mb0">Épreuve la plus faible d'après tes résultats : <strong>${MODULES[weak].label}</strong> (band ≈ ${bands[weak]}). Elle reçoit plus de temps pendant l'entraînement ciblé.</p>` : ''}
      ${missing.length ? `<p class="small mt mb0">Pas encore mesuré : <strong>${missing.map(k => MODULES[k].label).join(', ')}</strong>. Fais au moins un exercice dans chaque épreuve pour que le plan renforce la plus faible.</p>` : ''}
    </section>

    <section class="card anim"><div class="row between"><h2 class="mb0">Cette semaine</h2><span class="chip" style="background:${PHASES[cur.phase][2]};color:#fff">${PHASES[cur.phase][0]}</span></div>
      <p class="muted small">${fmt(cur.from)} → ${fmt(new Date(cur.to.getTime() - DAY))} · ${PHASES[cur.phase][1]}</p>
      <div class="bar"><i data-bar="${pct / 100}" style="background:var(--accent)"></i></div><p class="tiny muted mt">${pct} % des objectifs de la semaine</p>
      ${tg.map(([k, label, c, href]) => { const d = Math.min(did[k] || 0, c); const ok = d >= c; return `<a class="list-item" href="${href}"><span class="lead" style="background:${ok ? 'var(--accent)' : 'var(--muted-fg, #94a3b8)'}">${icon(ok ? 'check' : 'right')}</span><span class="meta"><strong>${esc(label)}</strong><span>${d}/${c}</span></span></a>`; }).join('')}
      ${cur.phase === 'final' && valid && days <= 1 ? '<div class="callout info mt">' + icon('spark') + '<div>Demain c\'est le jour J : pas de nouvel exercice. Prépare ta pièce d\'identité, repère le trajet, dors tôt.</div></div>' : ''}
    </section>

    <div class="section-title anim"><h2>Toutes les semaines</h2></div>
    ${list.map(w => `<div class="list-item anim ${w.i === 0 ? 'done' : ''}" style="cursor:default">
        <span class="lead" style="background:${PHASES[w.phase][2]}">${icon(w.phase === 'final' ? 'trophy' : 'calendar')}</span>
        <span class="meta"><strong>Semaine ${w.i + 1} · ${PHASES[w.phase][0]}</strong><span>${fmt(w.from)} → ${fmt(new Date(w.to.getTime() - DAY))} · ${targets(w.phase, minutes, weak).map(t => `${t[2]} ${t[1].replace(/ · ta priorité/, '').replace(/^./, c => c.toLowerCase())}`).slice(0, 3).join(', ')}…</span></span>
      </div>`).join('')}
    <p class="tiny muted anim">Les objectifs s'ajustent à ton temps quotidien (réglages) et à tes résultats. La semaine commence le lundi.</p>`;
  bars(view);
}

/** Short summary for the home screen. */
export function summary() {
  const s = get(); const p = s.profile;
  if (!p.examDate) return null;
  const exam = new Date(p.examDate + 'T09:00:00'); const now = new Date();
  if (exam <= now) return null;
  const weeks = Math.max(1, Math.ceil((monday(exam) - monday(now)) / (7 * DAY)) + 1);
  return { weeks, phase: PHASES[phaseOf(0, weeks)][0] };
}
