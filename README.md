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
| **Writing** | Lettres (formelle, semi-formelle, informelle) et essais, chronométrés, avec compteur de mots, vérifications automatiques (registre, contractions, connecteurs, répétitions), modèle band 8-9, auto-évaluation sur les 4 critères, **correcteur LanguageTool** (grammaire, orthographe, part de phrases sans erreur, ajout au carnet d'erreurs) et message prêt à coller dans Claude pour une correction détaillée. |
| **Speaking** | Part 1 (questions lues à voix haute), cue cards Part 2 avec minute de préparation et 2 minutes enregistrées, Part 3, transcription automatique **hors ligne** (moteur Vosk : Kaldi + OpenFST compilés en WebAssembly, modèle anglais de 40 Mo téléchargé une fois) ou via le navigateur, statistiques (mots/min, mots de remplissage), modèles band 8, prononciation pour francophones. |
| **Vocabulaire** | ~300 mots B2–C1 par thème, avec cartes et répétition espacée (1, 3, 7, 16, 35 jours). Prononciation IPA britannique et américaine (FreeDictionaryAPI.com) et **mode audio** : dictée de mots pour travailler l'orthographe du Listening. |
| **Entraînements ciblés** | **Paraphrases** (reconnaître la reformulation question/texte, à lire ou à écouter), **Phrases à réparer** (une erreur typique de francophone par phrase, correction libre) et **Band 6 → 8** (réécrire une phrase plate puis comparer au modèle). Les questions jamais vues et les erreurs passées reviennent en premier. |
| **Plan d'examen** | Planning semaine par semaine jusqu'à la date de l'examen (fondations, entraînement ciblé, conditions d'examen, dernière ligne droite), objectifs ajustés au temps quotidien et à l'épreuve la plus faible, progression de la semaine en direct. |
| **Ressources** | Sélection de ressources gratuites (tests officiels, podcasts, dictionnaires) et liens YouGlish sur chaque mot de vocabulaire. |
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

## Voix Piper (lecture neuronale hors ligne)

**Réglages → Gérer les voix Piper** affiche tout le catalogue officiel [rhasspy/piper-voices](https://huggingface.co/rhasspy/piper-voices) : 191 voix, 64 langues, dont 40 anglaises (britanniques et américaines, certaines à 4, 12, 18, 24, 109 ou 904 locuteurs).

- **Téléchargement à la demande** : une voix, le pack conseillé (6 voix, 379 Mo), toutes les voix anglaises (2,9 Go) ou tout le catalogue (12,6 Go). Les voix restent dans le navigateur (Cache Storage) et marchent hors ligne. Elles ne sont pas dans le dépôt : 12,6 Go dépasse largement la limite de GitHub Pages.
- **Moteur** : ONNX Runtime Web et le phonémiseur espeak-ng de Piper en WebAssembly (`js/vendor/piper/`, 33 Mo, chargés seulement si Piper sert), dans un worker (`js/piper-worker.js`) pour garder l'interface fluide.
- **Qui lit quoi** : chaque type de locuteur (britannique ou américain, femme ou homme) reçoit une voix, automatiquement ou au choix, y compris un locuteur précis d'une voix multi-locuteurs. Les accents australien et irlandais des scripts utilisent les voix britanniques : Piper n'en a pas.
- Si aucune voix n'est installée, ou en choisissant « Navigateur », l'app reprend les voix de l'appareil.

## Backend Neon (synchro cloud, optionnelle)

L'app reste hors ligne d'abord : la progression vit sur l'appareil. Dans **Réglages → Synchronisation cloud**, on peut en garder une copie en ligne et sauver ses prises Speaking.

- **Neon Function `api`** (`api/index.ts`, Hono) : la seule porte d'entrée, appelée par la PWA.
- **Lakebase Postgres** : table `sync_users` (progression en `jsonb`, numéro de version contre les écrasements) et table `recordings` (métadonnées des prises). Schéma : `api/schema.sql`.
- **Object Storage** : bucket privé `uploads`, fichiers audio servis par URL signée valable 1 h.
- **Pas de compte** : chaque appareil génère une clé secrète de 256 bits envoyée en `Authorization: Bearer`. Le serveur n'en garde que le SHA-256. La même clé, collée sur un autre appareil, récupère la progression.
- CORS limité à `kemil200.github.io` et au serveur local.

```bash
npm install
neon deploy --env .env.local   # crée bucket + fonction, écrit les variables dans .env.local (ignoré par git)
npm run db:migrate             # applique api/schema.sql
npm run build                  # typecheck de la fonction + vérification des modules et du cache hors ligne
npm run test:api               # test de bout en bout contre la fonction déployée
```

L'URL de la fonction est dans `js/config.js` (publique : chaque requête est autorisée par la clé de l'utilisateur).

## Crédits et licences

- Reconnaissance vocale hors ligne : [vosk-browser](https://github.com/ccoreilly/vosk-browser) 0.0.8 (Apache-2.0) et le modèle [vosk-model-small-en-us-0.15](https://alphacephei.com/vosk/models) d'Alpha Cephei (Apache-2.0), reconditionné en `.tar.gz`. Vosk s'appuie sur Kaldi et [OpenFST](https://www.openfst.org).
- Voix neuronales : [Piper](https://github.com/rhasspy/piper) (MIT) et ses [voix](https://huggingface.co/rhasspy/piper-voices), chacune sous sa propre licence (voir la fiche MODEL_CARD de chaque voix ; certaines sont réservées à un usage non commercial). Moteur : [ONNX Runtime Web](https://onnxruntime.ai) 1.31.1 (MIT) et [piper-wasm](https://www.npmjs.com/package/@diffusionstudio/piper-wasm) 1.0.0 (MIT), qui embarque [espeak-ng](https://github.com/espeak-ng/espeak-ng) (GPL-3.0).
- Animations : [GSAP](https://gsap.com) 3.13, sous la [licence standard gratuite de GreenSock](https://gsap.com/standard-license).
- Skills Claude Code inclus dans `.claude/skills/` : [ui-ux-pro-max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) (MIT) et [gsap-skills](https://github.com/greensock/gsap-skills) (MIT).
- Prononciations (IPA) : [FreeDictionaryAPI.com](https://freedictionaryapi.com), données du Wiktionary anglais sous licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). L'API ne fournit pas de fichiers audio : le son vient de la synthèse vocale de l'appareil. Limite : 1 000 requêtes par heure et par IP, d'où le cache local.
- Correcteur : [LanguageTool](https://languagetool.org) (LGPL-2.1), via son API publique gratuite (environ 20 requêtes par minute). Le texte n'est envoyé qu'au clic sur « Vérifier ma copie ».
- Idées d'entraînements et sélection de ressources inspirées de la liste [awesome-ielts](https://github.com/ucatal/awesome-ielts). Aucun contenu n'en est repris : paraphrases, phrases à réparer et réécritures sont originales.
- Polices : Plus Jakarta Sans et Source Serif 4 (Google Fonts, licence OFL).
- Tous les textes, enregistrements et sujets d'entraînement sont originaux. IELTS est une marque du British Council, d'IDP et de Cambridge University Press & Assessment. Ce projet n'y est pas affilié. Les conversions en band sont des estimations.
