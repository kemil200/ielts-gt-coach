// Curated free resources (links only). Selection inspired by the community list github.com/ucatal/awesome-ielts.
import { icon, esc } from '../ui.js';

const GROUPS = [
  ['Tests officiels', 'target', 'Les seuls sujets qui ont exactement le niveau de l\'examen. Garde-les pour les tests blancs des dernières semaines.', [
    ['IELTS.org · ressources de préparation', 'https://ielts.org/take-a-test/preparation-resources', 'Le site des trois partenaires officiels : exemples de questions General Training pour les 4 épreuves.'],
    ['IDP IELTS · Prepare', 'https://ielts.idp.com/prepare', 'Tests d\'entraînement gratuits, vidéos et webinaires (IDP gère l\'examen dans une grande partie de l\'Afrique de l\'Ouest).'],
    ['British Council · Take IELTS', 'https://takeielts.britishcouncil.org/', 'Rubrique « Prepare » : tests d\'entraînement gratuits Listening, Reading et Writing General Training.'],
    ['Cambridge English · IELTS', 'https://www.cambridgeenglish.org/exams-and-tests/ielts/', 'Présentation officielle et liens vers les livres Cambridge IELTS General Training (payants, les meilleurs tests blancs).']
  ]],
  ['Listening', 'headphones', 'Écoute active : réécoute avec le script, note les reformulations.', [
    ['BBC Learning English · 6 Minute English', 'https://www.bbc.co.uk/learningenglish/english/features/6-minute-english', 'Anglais britannique, 6 minutes, script et vocabulaire fournis.'],
    ['elllo', 'http://elllo.org/', 'Milliers de courtes conversations avec des accents du monde entier, avec quiz.'],
    ['Luke\'s English Podcast', 'https://teacherluke.co.uk/', 'Anglais britannique naturel et long : idéal pour le rythme des Parts 3 et 4.'],
    ['TED Talks', 'https://www.ted.com/talks', 'Monologues type Part 4, transcriptions disponibles. Active les sous-titres en anglais, jamais en français.'],
    ['Speech Accent Archive', 'http://accent.gmu.edu/', 'Le même texte lu par des locuteurs de centaines de pays : habitue ton oreille aux accents.']
  ]],
  ['Reading', 'read', 'Le GT mélange documents pratiques (sections 1 et 2) et un long texte (section 3).', [
    ['Breaking News English', 'https://breakingnewsenglish.com/', 'Actualités réécrites en 7 niveaux, avec exercices. Lis le niveau 5-6 en temps limité.'],
    ['BBC Learning English', 'https://www.bbc.co.uk/learningenglish/', 'Articles et séries par niveau.']
  ]],
  ['Writing', 'pen', 'Écrire beaucoup, se faire corriger, réécrire.', [
    ['Write & Improve (Cambridge)', 'https://writeandimprove.com/', 'Correction automatique gratuite par Cambridge, avec niveau CECRL estimé. Complète le correcteur de l\'app.'],
    ['LanguageTool', 'https://languagetool.org/', 'Le correcteur intégré à l\'app, utilisable aussi en ligne ou en extension de navigateur.']
  ]],
  ['Speaking et prononciation', 'mic', 'Entends comment les natifs utilisent un mot en contexte.', [
    ['YouGlish', 'https://youglish.com/', 'Tape un mot : des centaines de vidéos YouTube où il est prononcé, filtrables UK / US / AU.'],
    ['All Ears English', 'https://www.allearsenglish.com/', 'Podcast américain sur la conversation naturelle et les expressions idiomatiques.']
  ]],
  ['Vocabulaire et dictionnaires', 'cards', 'Toujours vérifier la collocation et le registre, pas seulement le sens.', [
    ['Cambridge Dictionary', 'https://dictionary.cambridge.org/', 'Définitions pour apprenants, prononciation UK et US, exemples.'],
    ['Oxford 3000 et 5000', 'https://www.oxfordlearnersdictionaries.com/wordlists/oxford3000-5000', 'Les mots les plus utiles par niveau CECRL : vise le B2 et le C1.'],
    ['Anki', 'https://apps.ankiweb.net/', 'Cartes à répétition espacée, si tu veux réviser hors de l\'app.']
  ]]
];

export function render(view) {
  view.innerHTML = `
    <section class="card anim"><h1 class="mb0">Ressources gratuites</h1>
      <p class="muted small mb0">Une sélection courte et fiable pour compléter l'app. Tous les liens ouvrent le site d'origine. Sélection inspirée de la liste communautaire <a href="https://github.com/ucatal/awesome-ielts" target="_blank" rel="noopener">awesome-ielts</a>.</p></section>
    <section class="card anim"><h2>Méthode conseillée</h2><ul class="keypoints">
      <li><span>${icon('check', 20)}</span><span>Chaque jour : <strong>20 min d'écoute</strong> (BBC ou podcast) + tes exercices dans l'app.</span></li>
      <li><span>${icon('check', 20)}</span><span>Chaque semaine : <strong>1 lettre et 1 essai</strong>, passés au correcteur puis réécrits.</span></li>
      <li><span>${icon('check', 20)}</span><span>Les <strong>3 dernières semaines</strong> : tests officiels en conditions réelles, un par semaine au minimum.</span></li>
    </ul></section>
    ${GROUPS.map(([title, ic, intro, links]) => `
      <div class="section-title anim"><h2>${esc(title)}</h2></div>
      <p class="muted small anim">${esc(intro)}</p>
      ${links.map(([name, url, desc]) => `<a class="list-item anim" href="${esc(url)}" target="_blank" rel="noopener"><span class="lead" style="background:var(--primary)">${icon(ic)}</span><span class="meta"><strong>${esc(name)}</strong><span>${esc(desc)}</span></span>${icon('right', 20)}</a>`).join('')}`).join('')}
    <p class="tiny muted anim">Ces sites appartiennent à leurs auteurs et ne sont pas affiliés à l'app. Leur disponibilité dépend de ta connexion.</p>`;
}
