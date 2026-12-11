import { icon, MODULES, esc } from '../ui.js';
import { get } from '../store.js';
import { skillBands } from '../scoring.js';

export function render(view) {
  const s = get(); const b = skillBands(s);
  const tile = (href, ic, color, title, sub, chip = '') => `
    <a class="tile anim" href="${href}">
      <div class="row between"><span class="badge-ico" style="background:${color}">${icon(ic)}</span>${chip}</div>
      <div><strong>${title}</strong><div class="muted small">${sub}</div></div>
    </a>`;
  const chip = k => b[k] != null ? `<span class="chip ${b[k] >= s.profile.target ? 'ok' : 'warn'}">≈ ${b[k]}</span>` : '';

  view.innerHTML = `
    <section class="card anim"><h1 class="mb0">S'entraîner</h1><p class="muted small mb0">Exercices au format officiel General Training, corrigés et expliqués.</p></section>
    <div class="grid2">
      ${tile('#/listening', 'headphones', MODULES.listening.color, 'Listening', '4 parties · audio généré', chip('listening'))}
      ${tile('#/reading', 'read', MODULES.reading.color, 'Reading', 'Sections 1, 2, 3', chip('reading'))}
      ${tile('#/writing', 'pen', MODULES.writing.color, 'Writing', 'Lettre + essai', chip('writing'))}
      ${tile('#/speaking', 'mic', MODULES.speaking.color, 'Speaking', 'Parts 1, 2, 3 enregistrées', chip('speaking'))}
    </div>
    <div class="section-title anim"><h2>Conditions d'examen</h2></div>
    <a class="list-item anim" href="#/mock/listening"><span class="lead" style="background:${MODULES.listening.color}">${icon('clock')}</span><span class="meta"><strong>Listening complet</strong><span>4 parties enchaînées · 40 questions · une seule écoute</span></span>${icon('right', 20)}</a>
    <a class="list-item anim" href="#/mock/reading"><span class="lead" style="background:${MODULES.reading.color}">${icon('clock')}</span><span class="meta"><strong>Reading complet</strong><span>Sections 1 à 3 · 60 minutes</span></span>${icon('right', 20)}</a>
    <div class="section-title anim"><h2>Entraînements ciblés</h2></div>
    <a class="list-item anim" href="#/paraphrase"><span class="lead" style="background:${MODULES.reading.color}">${icon('read')}</span><span class="meta"><strong>Paraphrases</strong><span>Repérer les reformulations · Reading et Listening</span></span>${icon('right', 20)}</a>
    <a class="list-item anim" href="#/repair"><span class="lead" style="background:${MODULES.writing.color}">${icon('pen')}</span><span class="meta"><strong>Phrases à réparer</strong><span>Une erreur par phrase · pièges des francophones</span></span>${icon('right', 20)}</a>
    <a class="list-item anim" href="#/upgrade"><span class="lead" style="background:${MODULES.writing.color}">${icon('spark')}</span><span class="meta"><strong>Band 6 → band 8</strong><span>Réécrire une phrase plate au niveau supérieur</span></span>${icon('right', 20)}</a>
    <div class="section-title anim"><h2>Fondations</h2></div>
    <a class="list-item anim" href="#/grammar"><span class="lead" style="background:var(--c-gram)">${icon('grammar')}</span><span class="meta"><strong>Grammaire pour band 7+</strong><span>Les erreurs typiques des francophones</span></span>${icon('right', 20)}</a>
    <a class="list-item anim" href="#/vocab/study"><span class="lead" style="background:var(--primary)">${icon('cards')}</span><span class="meta"><strong>Vocabulaire</strong><span>Cartes à répétition espacée</span></span>${icon('right', 20)}</a>
    <a class="list-item anim" href="#/errors"><span class="lead" style="background:var(--danger)">${icon('flag')}</span><span class="meta"><strong>Carnet d'erreurs</strong><span>${s.errors.filter(e => !e.reviewed).length} à revoir</span></span>${icon('right', 20)}</a>
    <a class="list-item anim" href="#/resources"><span class="lead" style="background:var(--accent)">${icon('book')}</span><span class="meta"><strong>Ressources gratuites</strong><span>Tests officiels, podcasts, dictionnaires</span></span>${icon('right', 20)}</a>
  `;
}
