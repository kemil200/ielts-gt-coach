# IELTS GT Coach

Application web installable (PWA) pour préparer l'**IELTS General Training** et viser un band **7.5+**.
Elle fonctionne hors ligne une fois installée, sans compte ni serveur : la progression reste sur l'appareil.

Projet de **Kemil SOWAH** ([@kemil200](https://github.com/kemil200)).

## Ce que contient l'app

| Module | Contenu |
|---|---|
| **Cours** | Parcours complet en français : format de l'examen, calcul des bands, stratégies par type de question, critères des examinateurs, plan de révision. Chaque leçon se termine par un quiz. |
| **Listening** | Exercices Parts 1 à 4 au format officiel. L'audio est généré par la synthèse vocale du navigateur (accents britannique, australien, américain…). Une seule écoute, comme le jour J, ou mode entraînement. |
| **Reading** | Textes Sections 1 (vie quotidienne), 2 (travail) et 3 (texte long), chronométrés : TRUE/FALSE/NOT GIVEN, headings, matching, QCM, completion. |
| **Tests complets** | Listening 4 parties / 40 questions et Reading 3 sections / 60 min, avec conversion officielle approximative en band. |
| **Writing** | Lettres (formelle, semi-formelle, informelle) et essais, chronométrés, avec compteur de mots, vérifications automatiques (registre, contractions, connecteurs, répétitions), modèle band 8-9, auto-évaluation sur les 4 critères et message prêt à coller dans Claude pour une correction détaillée. |
| **Speaking** | Part 1 (questions lues à voix haute), cue cards Part 2 avec minute de préparation et 2 minutes enregistrées, Part 3, transcription automatique **hors ligne** (moteur Vosk : Kaldi + OpenFST compilés en WebAssembly, modèle anglais de 40 Mo téléchargé une fois) ou via le navigateur, statistiques (mots/min, mots de remplissage), modèles band 8, prononciation pour francophones. |
| **Vocabulaire** | ~300 mots B2–C1 par thème, avec cartes et répétition espacée (1, 3, 7, 16, 35 jours). Prononciation IPA britannique et américaine (FreeDictionaryAPI.com) et **mode audio** : dictée de mots pour travailler l'orthographe du Listening. |
| **Grammaire** | Les erreurs typiques des francophones et les structures qui font monter la note de GRA. |
| **Progrès** | Band estimé par épreuve et global, historique, carte d'activité, série de jours, carnet d'erreurs. |

### La méthode

Inspirée de [LearnHarness](https://github.com/amosblomqvist/learnharness) : **mesurer → planifier → apprendre → pratiquer → corriger**.

- Un premier exercice par épreuve mesure le niveau.
- Chaque jour, le *Plan du jour* propose la prochaine leçon, les révisions de vocabulaire et un exercice sur le point le plus faible.
- Chaque erreur, et chaque bonne réponse marquée « pas sûr », part dans le carnet d'erreurs pour être revue.

LearnHarness est une application de bureau (licence AGPL-3.0) qui fait du tutorat par IA avec ta propre clé d'API. Elle n'est pas intégrée dans ce code. Elle reste un bon complément pour approfondir un point précis avec un agent.

## Installer sur le téléphone

1. Ouvrir l'URL GitHub Pages du projet dans Chrome (Android) ou Safari (iPhone).
2. Android : menu ⋮ → **Installer l'application**. iPhone : **Partager → Sur l'écran d'accueil**.
3. L'app s'ouvre ensuite en plein écran et fonctionne hors ligne.

Pour l'audio du Listening et la transcription de l'oral, Chrome ou Edge donnent les meilleurs résultats.

## Développement

Aucune étape de build : HTML, CSS et modules JavaScript natifs.

```bash
python -m http.server 5173
# puis ouvrir http://localhost:5173
```

```
index.html, manifest.webmanifest, sw.js   coque PWA + service worker hors ligne
css/app.css                               design system (tokens ui-ux-pro-max)
js/app.js                                 routeur et coque
js/views/*.js                             écrans
js/data/*.js                              contenus (voir docs/CONTENT_SCHEMA.md)
js/store.js, scoring.js, srs.js, tts.js   stockage, bands, répétition espacée, synthèse vocale
js/dict.js, asr.js                        IPA (FreeDictionaryAPI), reconnaissance vocale hors ligne (Vosk)
models/                                   modèle Vosk anglais (40 Mo)
.claude/skills/                           skills Claude Code : ui-ux-pro-max, gsap-*
```

Pour ajouter des exercices, il suffit d'éditer `js/data/*.js` en suivant `docs/CONTENT_SCHEMA.md`. Pense à changer `VERSION` dans `sw.js` à chaque mise en ligne.

## Crédits et licences

- Reconnaissance vocale hors ligne : [vosk-browser](https://github.com/ccoreilly/vosk-browser) 0.0.8 (Apache-2.0) et le modèle [vosk-model-small-en-us-0.15](https://alphacephei.com/vosk/models) d'Alpha Cephei (Apache-2.0), reconditionné en `.tar.gz`. Vosk s'appuie sur Kaldi et [OpenFST](https://www.openfst.org).
- Animations : [GSAP](https://gsap.com) 3.13, sous la [licence standard gratuite de GreenSock](https://gsap.com/standard-license).
- Skills Claude Code inclus dans `.claude/skills/` : [ui-ux-pro-max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) (MIT) et [gsap-skills](https://github.com/greensock/gsap-skills) (MIT).
- Prononciations (IPA) : [FreeDictionaryAPI.com](https://freedictionaryapi.com), données du Wiktionary anglais sous licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). L'API ne fournit pas de fichiers audio : le son vient de la synthèse vocale de l'appareil. Limite : 1 000 requêtes par heure et par IP, d'où le cache local.
- Polices : Plus Jakarta Sans et Source Serif 4 (Google Fonts, licence OFL).
- Tous les textes, enregistrements et sujets d'entraînement sont originaux. IELTS est une marque du British Council, d'IDP et de Cambridge University Press & Assessment. Ce projet n'y est pas affilié. Les conversions en band sont des estimations.
