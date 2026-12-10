// Course lessons — IELTS GT Coach. See docs/CONTENT_SCHEMA.md
export default [
  {
    id: "ov-format",
    module: "overview",
    title: "L'examen IELTS General Training : format complet",
    minutes: 12,
    summary: "Comprendre exactement ce qui t'attend dans les 4 épreuves, et ce qui distingue le General Training de l'Academic.",
    sections: [
      {
        h: "GT ou Academic : quelle différence ?",
        body: `<p>Il existe deux versions de l'IELTS. Elles partagent <strong>exactement le même Listening et le même Speaking</strong>. La différence est uniquement dans le <strong>Reading</strong> et le <strong>Writing</strong>.</p>
<table><tr><th>Épreuve</th><th>General Training (ta version)</th><th>Academic</th></tr>
<tr><td>Listening</td><td>Identique</td><td>Identique</td></tr>
<tr><td>Reading</td><td>Textes de la vie quotidienne et du travail : annonces, règlements, offres d'emploi, puis un article plus long</td><td>3 longs textes de type universitaire</td></tr>
<tr><td>Writing Task 1</td><td>Une <strong>lettre</strong> (formelle, semi-formelle ou informelle)</td><td>Décrire un graphique ou un schéma</td></tr>
<tr><td>Writing Task 2</td><td>Un essai argumentatif (sujets plutôt « grand public »)</td><td>Un essai argumentatif</td></tr>
<tr><td>Speaking</td><td>Identique</td><td>Identique</td></tr></table>
<p>Le GT est utilisé pour l'immigration (Canada, Australie, Royaume-Uni, Nouvelle-Zélande) et certains emplois. Ne prépare donc <strong>jamais</strong> de description de graphique : ce n'est pas ton examen.</p>`
      },
      {
        h: "Le déroulé et les timings",
        body: `<table><tr><th>Épreuve</th><th>Durée</th><th>Contenu</th></tr>
<tr><td>Listening</td><td>environ 30 min d'audio + 10 min de transfert (papier) ou 2 min de vérification (ordinateur)</td><td>4 parties, 40 questions, audio entendu <strong>une seule fois</strong></td></tr>
<tr><td>Reading</td><td>60 min, <strong>sans temps de transfert</strong></td><td>3 sections, 40 questions</td></tr>
<tr><td>Writing</td><td>60 min</td><td>Task 1 : lettre de 150 mots min. Task 2 : essai de 250 mots min.</td></tr>
<tr><td>Speaking</td><td>11 à 14 min</td><td>Entretien en face à face, 3 parties</td></tr></table>
<p>Listening, Reading et Writing se passent le même jour, à la suite, sans pause entre eux. Le Speaking peut être le même jour ou jusqu'à une semaine avant ou après.</p>
<p><strong>Piège classique :</strong> en Reading, il n'y a pas de temps supplémentaire pour reporter les réponses. Sur papier, tu écris directement sur la feuille de réponses pendant les 60 minutes.</p>`
      },
      {
        h: "Papier ou ordinateur ?",
        body: `<p>Le contenu et la difficulté sont identiques. Ce qui change :</p>
<ul><li><strong>Ordinateur :</strong> tu tapes ton Writing (compteur de mots automatique, plus rapide si tu tapes bien), tu surlignes dans les textes. En Listening, tu réponds pendant l'audio et tu as seulement 2 minutes à la fin.</li>
<li><strong>Papier :</strong> tu écris à la main (il faut une écriture lisible), et tu as 10 minutes en fin de Listening pour reporter tes réponses.</li></ul>
<p>Si tu tapes vite en anglais (clavier QWERTY ou AZERTY selon le centre, vérifie !), l'ordinateur est souvent un avantage pour le Writing : tu peux corriger et réorganiser sans rature.</p>`
      },
      {
        h: "Le Writing : deux tâches, deux poids",
        body: `<p>La Task 2 compte <strong>deux fois plus</strong> que la Task 1 dans la note de Writing. C'est pour cela qu'on conseille <strong>20 minutes pour la lettre et 40 minutes pour l'essai</strong>.</p>
<p>Exemple de consigne Task 1 GT :</p>
<p><em>You recently bought a coffee machine online, but it stopped working after two weeks. Write a letter to the company. In your letter: describe the problem, explain what you have already tried, say what you would like the company to do.</em></p>
<p>Exemple de consigne Task 2 GT :</p>
<p><em>Some people believe that working from home benefits both employees and employers. To what extent do you agree or disagree?</em></p>`
      },
      {
        h: "Le Speaking en 3 parties",
        body: `<ul><li><strong>Part 1 (4–5 min) :</strong> questions simples sur toi : travail, études, ville, loisirs. <em>Do you enjoy cooking?</em></li>
<li><strong>Part 2 (3–4 min) :</strong> une carte avec un sujet. 1 minute de préparation (tu peux prendre des notes), puis tu parles <strong>1 à 2 minutes</strong> seul.</li>
<li><strong>Part 3 (4–5 min) :</strong> discussion plus abstraite liée au thème de la Part 2. <em>Why do some people prefer to learn skills online?</em></li></ul>
<p>L'examinateur enregistre l'entretien. Il ne te juge pas sur tes idées, seulement sur ta façon de parler.</p>`
      }
    ],
    keyPoints: [
      "Listening et Speaking sont identiques en GT et Academic ; seuls Reading et Writing changent.",
      "Listening : 4 parties, 40 questions, audio une seule fois. Reading : 60 min, 40 questions, pas de temps de transfert.",
      "Writing GT : une lettre (150 mots, ~20 min) puis un essai (250 mots, ~40 min). La Task 2 pèse le double.",
      "Speaking : 11–14 min, 3 parties, dont un monologue de 1–2 min en Part 2."
    ],
    quiz: [
      {
        q: "Quelle épreuve est DIFFÉRENTE entre GT et Academic ?",
        options: ["Listening", "Speaking", "Writing Task 1", "Aucune"],
        answer: 2,
        explain: "En GT, la Task 1 est une lettre ; en Academic, c'est la description d'un graphique. Listening et Speaking sont identiques."
      },
      {
        q: "Combien de temps as-tu pour reporter tes réponses de Reading sur papier ?",
        options: ["10 minutes", "2 minutes", "Aucun temps supplémentaire", "5 minutes"],
        answer: 2,
        explain: "Le Reading dure 60 minutes au total, transfert inclus. Écris directement sur la feuille de réponses."
      },
      {
        q: "Pourquoi conseille-t-on 40 minutes pour la Task 2 ?",
        options: [
          "Parce qu'elle compte deux fois plus que la Task 1",
          "Parce que l'examinateur l'exige",
          "Parce qu'on peut écrire moins",
          "Parce qu'elle est plus facile"
        ],
        answer: 0,
        explain: "La Task 2 a un poids double dans la note de Writing, et demande 250 mots au lieu de 150."
      },
      {
        q: "En Speaking Part 2, combien de temps dois-tu parler ?",
        options: ["30 secondes", "1 à 2 minutes", "5 minutes", "Autant que tu veux"],
        answer: 1,
        explain: "Tu as 1 minute de préparation, puis tu parles 1 à 2 minutes. L'examinateur t'arrêtera à 2 minutes."
      }
    ]
  },
  {
    id: "ov-bands",
    module: "overview",
    title: "Les band scores : comment on calcule ta note",
    minutes: 15,
    summary: "Savoir combien de bonnes réponses il te faut pour 7.5, comment la moyenne est arrondie, et ce que signifie vraiment un niveau 7–8.",
    sections: [
      {
        h: "La note globale : une moyenne arrondie",
        body: `<p>Chaque épreuve reçoit une note de 0 à 9, par demi-points (6.5, 7, 7.5…). La note globale (<em>overall band</em>) est la <strong>moyenne des 4 notes</strong>, arrondie au demi-point le plus proche.</p>
<p>Règle pratique d'arrondi :</p>
<ul><li>Moyenne en .25 → on monte au .5 (6.25 → <strong>6.5</strong>)</li>
<li>Moyenne en .75 → on monte au point entier suivant (6.75 → <strong>7</strong>)</li>
<li>Moyenne en .125 → on descend (7.125 → <strong>7</strong>) ; en .375 → on monte (7.375 → <strong>7.5</strong>)</li></ul>
<p><strong>Exemple :</strong> Listening 8, Reading 7.5, Writing 7, Speaking 7 → total 29.5 ÷ 4 = 7.375 → <strong>7.5 overall</strong>.</p>
<p><strong>Exemple 2 :</strong> Listening 7.5, Reading 7, Writing 6.5, Speaking 7 → 28 ÷ 4 = 7 → <strong>7 overall</strong>. Un demi-point de plus en Writing aurait donné 7.125, toujours 7. Il en faudrait un de plus en Listening ou Reading aussi.</p>
<p>Attention : certains organismes d'immigration exigent aussi une <strong>note minimum par épreuve</strong> (par exemple 7 partout). Vérifie toujours les deux conditions.</p>`
      },
      {
        h: "Listening : de la note brute au band",
        body: `<p>Chaque bonne réponse vaut 1 point sur 40. Le tableau ci-dessous est <strong>approximatif</strong> : il varie légèrement d'une version d'examen à l'autre.</p>
<table><tr><th>Bonnes réponses / 40</th><th>Band</th></tr>
<tr><td>39–40</td><td>9</td></tr><tr><td>37–38</td><td>8.5</td></tr><tr><td>35–36</td><td>8</td></tr>
<tr><td>32–34</td><td>7.5</td></tr><tr><td>30–31</td><td>7</td></tr><tr><td>26–29</td><td>6.5</td></tr>
<tr><td>23–25</td><td>6</td></tr><tr><td>18–22</td><td>5.5</td></tr><tr><td>16–17</td><td>5</td></tr></table>
<p>Pour 7.5, vise <strong>33 bonnes réponses ou plus</strong> à l'entraînement, pour avoir une marge.</p>`
      },
      {
        h: "Reading GT : il faut plus de bonnes réponses !",
        body: `<p>Les textes GT sont réputés plus accessibles que les textes Academic. En compensation, <strong>il faut plus de bonnes réponses en GT pour obtenir le même band</strong>. Tableau approximatif :</p>
<table><tr><th>Band</th><th>GT Reading / 40</th><th>Academic Reading / 40</th></tr>
<tr><td>9</td><td>40</td><td>39–40</td></tr>
<tr><td>8.5</td><td>39</td><td>37–38</td></tr>
<tr><td>8</td><td>37–38</td><td>35–36</td></tr>
<tr><td>7.5</td><td>36</td><td>33–34</td></tr>
<tr><td>7</td><td>34–35</td><td>30–32</td></tr>
<tr><td>6.5</td><td>32–33</td><td>27–29</td></tr>
<tr><td>6</td><td>30–31</td><td>23–26</td></tr>
<tr><td>5.5</td><td>27–29</td><td>19–22</td></tr>
<tr><td>5</td><td>23–26</td><td>15–18</td></tr></table>
<p><strong>Conséquence concrète :</strong> pour 7.5 en GT Reading, tu peux te tromper sur <strong>4 questions seulement</strong>. Chaque faute d'orthographe, chaque mot en trop dans une réponse coûte cher. La précision compte autant que la compréhension.</p>`
      },
      {
        h: "Writing et Speaking : 4 critères chacun",
        body: `<p>Pas de note brute ici : l'examinateur évalue 4 critères, chacun noté de 0 à 9, et fait la moyenne.</p>
<ul><li><strong>Writing :</strong> Task Achievement (Task 1) / Task Response (Task 2), Coherence &amp; Cohesion, Lexical Resource, Grammatical Range &amp; Accuracy.</li>
<li><strong>Speaking :</strong> Fluency &amp; Coherence, Lexical Resource, Grammatical Range &amp; Accuracy, Pronunciation.</li></ul>
<p>Chaque critère a le même poids. Un seul critère faible (par exemple la grammaire à 6) tire toute la note vers le bas.</p>`
      },
      {
        h: "À quoi ressemble un niveau 7–8 ?",
        body: `<p>En termes simples :</p>
<ul><li><strong>Band 7 :</strong> tu communiques efficacement. Tu fais encore quelques erreurs, mais elles ne gênent pas la compréhension. Tu utilises des phrases complexes et un vocabulaire moins courant avec une certaine aisance. Tu développes tes idées clairement.</li>
<li><strong>Band 8 :</strong> les erreurs sont rares et non systématiques. Ton vocabulaire est précis et naturel (bonnes collocations). La majorité de tes phrases sont sans erreur. Tu ne cherches presque jamais tes mots.</li></ul>
<p>Exemple de différence à l'écrit :</p>
<p>Band 6 : <em>Many people think that technology is very good because it make life more easy.</em></p>
<p>Band 7 : <em>Many people believe that technology has made daily life considerably easier.</em></p>
<p>Band 8 : <em>It is widely argued that technology has streamlined many everyday tasks, from banking to booking medical appointments.</em></p>
<p>Ce qui fait la différence : <strong>exactitude</strong> (pas de « make » sans -s), <strong>précision</strong> (streamlined, considerably), et <strong>exemple concret</strong>.</p>`
      }
    ],
    keyPoints: [
      "La note globale = moyenne des 4 épreuves, arrondie au demi-point le plus proche (.25 monte à .5, .75 monte à l'entier).",
      "Listening : environ 32–34/40 pour 7.5 ; vise 33+ pour avoir une marge.",
      "GT Reading exige plus que l'Academic : environ 36/40 pour 7.5, donc 4 erreurs maximum.",
      "Writing et Speaking : 4 critères à poids égal ; un critère faible plombe la note.",
      "Band 7 = communication efficace avec quelques erreurs ; band 8 = erreurs rares, vocabulaire précis."
    ],
    quiz: [
      {
        q: "Notes : L 7.5, R 7.5, W 6.5, S 7. Quelle est la note globale ?",
        options: ["7", "7.5", "6.5", "7.25"],
        answer: 0,
        explain: "Total 28.5 ÷ 4 = 7.125, qui s'arrondit à 7. Il n'existe pas de note en .25."
      },
      {
        q: "Notes : L 8, R 7.5, W 7, S 7. Note globale ?",
        options: ["7", "7.25", "7.5", "8"],
        answer: 2,
        explain: "29.5 ÷ 4 = 7.375, plus proche de 7.5 que de 7. Résultat : 7.5."
      },
      {
        q: "En GT Reading, environ combien de bonnes réponses faut-il pour 7.5 ?",
        options: ["30", "33", "36", "39"],
        answer: 2,
        explain: "Environ 36/40 en GT. En Academic, 33–34 suffiraient : le GT est plus exigeant en nombre de réponses."
      },
      {
        q: "Quelle phrase ressemble le plus à un niveau 8 ?",
        options: [
          "Pollution is a big problem in many country.",
          "Pollution is a very big problem for everybody.",
          "Air pollution poses a serious threat to public health, particularly in densely populated cities."
        ],
        answer: 2,
        explain: "La 3e phrase est exacte, précise (poses a serious threat, densely populated) et ciblée. La 1re contient une erreur (country au lieu de countries), la 2e est vague."
      }
    ]
  },
  {
    id: "li-parts",
    module: "listening",
    title: "Listening : les 4 parties et l'art de prédire",
    minutes: 14,
    summary: "Connaître la logique des 4 parties et utiliser les secondes avant l'audio pour deviner le type de réponse attendu.",
    sections: [
      {
        h: "Les 4 parties, de la plus facile à la plus difficile",
        body: `<table><tr><th>Partie</th><th>Situation</th><th>Exemple</th></tr>
<tr><td>Part 1</td><td>Dialogue de la vie quotidienne, souvent un formulaire à remplir</td><td>Un client réserve une salle de sport par téléphone</td></tr>
<tr><td>Part 2</td><td>Monologue sur un sujet du quotidien</td><td>Un guide présente un parc naturel aux visiteurs</td></tr>
<tr><td>Part 3</td><td>Discussion entre 2 à 4 personnes, contexte études ou formation</td><td>Deux étudiants et leur tutrice parlent d'un projet</td></tr>
<tr><td>Part 4</td><td>Exposé académique, une seule personne, <strong>sans pause</strong></td><td>Une conférence sur l'histoire des marchés couverts</td></tr></table>
<p>Chaque partie a 10 questions. Les questions suivent <strong>l'ordre de l'audio</strong> : si tu entends la réponse à la question 7, la question 6 est passée.</p>`
      },
      {
        h: "La prédiction : ton arme principale",
        body: `<p>Avant chaque partie, tu as environ 30 secondes pour lire les questions. N'attends pas passivement : <strong>prédis</strong>.</p>
<p>Pour chaque blanc, demande-toi :</p>
<ol><li><strong>Quelle nature de mot ?</strong> Nom, verbe, adjectif, nombre ?</li>
<li><strong>Quel type d'information ?</strong> Une date, un prix, un nom de rue, un métier ?</li>
<li><strong>Singulier ou pluriel ?</strong> Regarde le mot avant (a, an, several, many).</li></ol>
<p>Exemple :</p>
<p><em>Membership fee: £___ per month</em> → un nombre, probablement entre 10 et 100.</p>
<p><em>Bring a ___ to the first session</em> → un nom singulier (a), un objet : towel ? padlock ? photo ?</p>
<p><em>The centre is closed on ___</em> → un jour de la semaine ou une date.</p>
<p>Souligne les <strong>mots-clés</strong> de chaque question (noms, chiffres, mots qui seront difficiles à paraphraser). Ce sont tes repères pour savoir où tu en es dans l'audio.</p>`
      },
      {
        h: "Écouter les paraphrases, pas les mots identiques",
        body: `<p>L'audio utilise rarement les mots exacts de la question. Il <strong>paraphrase</strong>.</p>
<p>Question : <em>What does the speaker say about the car park?</em> — A. It is too small.</p>
<p>Audio : <em>"…the car park only holds about thirty vehicles, so it fills up very quickly in the morning."</em></p>
<p>« too small » n'est jamais dit, mais « only holds about thirty vehicles » et « fills up very quickly » expriment la même idée. Entraîne-toi à anticiper : <em>expensive</em> → <em>costs a lot, isn't cheap, quite pricey</em>.</p>`
      },
      {
        h: "Garder le fil : quand tu perds une réponse",
        body: `<p>Tu vas parfois rater une réponse. La pire erreur est de rester bloqué dessus : tu rates alors les 3 suivantes.</p>
<ul><li>Mets un trait rapide à côté de la question manquée et <strong>passe immédiatement</strong> à la suivante.</li>
<li>Écoute en avance les mots-clés de la question <strong>suivante</strong> : s'ils arrivent, la précédente est perdue.</li>
<li>Au moment du transfert, fais une supposition intelligente (cohérente avec ta prédiction). Une case vide = 0 point garanti.</li></ul>`
      }
    ],
    keyPoints: [
      "Part 1–2 : vie quotidienne ; Part 3–4 : contexte études ; Part 4 se joue sans pause.",
      "Les réponses arrivent dans l'ordre des questions.",
      "Avant l'audio, prédis la nature du mot, le type d'information et singulier/pluriel.",
      "L'audio paraphrase : écoute le sens, pas les mots identiques.",
      "Si tu perds une réponse, passe tout de suite à la suivante ; ne laisse jamais de case vide."
    ],
    quiz: [
      {
        q: "Blanc : 'Please bring two ___ of identification.' Que prédire ?",
        options: ["Une date", "Un verbe", "Un nom pluriel", "Un adjectif"],
        answer: 2,
        explain: "Après « two », il faut un nom pluriel, par exemple « forms » ou « pieces ». Le -s final sera indispensable."
      },
      {
        q: "Quelle partie est un exposé académique sans pause au milieu ?",
        options: ["Part 1", "Part 2", "Part 3", "Part 4"],
        answer: 3,
        explain: "La Part 4 est un monologue de type conférence, joué d'une traite. Lis bien les 10 questions avant le début."
      },
      {
        q: "Tu n'as pas entendu la réponse à la question 14 et le locuteur parle déjà du sujet de la question 15. Que fais-tu ?",
        options: [
          "Je laisse tomber toute la partie",
          "J'attends que la réponse 14 revienne",
          "Je passe à la 15 et je devinerai la 14 plus tard"
        ],
        answer: 2,
        explain: "L'audio ne revient pas en arrière. Concentre-toi sur la 15 et fais une supposition logique pour la 14 au moment du transfert."
      },
      {
        q: "La question dit 'The tour is not suitable for young children'. Quelle phrase de l'audio exprime cette idée ?",
        options: ["Children love the tour.", "We'd advise against bringing anyone under eight.", "The tour starts at eight."],
        answer: 1,
        explain: "« advise against bringing anyone under eight » est une paraphrase de « not suitable for young children ». Le chiffre 8 dans l'option C est un piège sonore."
      }
    ]
  },
  {
    id: "li-distractors",
    module: "listening",
    title: "Listening : déjouer les distracteurs et les corrections",
    minutes: 12,
    summary: "Repérer les pièges volontaires : changements d'avis, corrections et options mentionnées puis rejetées.",
    sections: [
      {
        h: "Qu'est-ce qu'un distracteur ?",
        body: `<p>Un distracteur est une information <strong>volontairement placée</strong> pour te faire écrire la mauvaise réponse. Elle est souvent dite en premier, puis corrigée.</p>
<p>Exemple (Part 1) :</p>
<p><em>Receptionist: So the appointment is on Tuesday the 14th?<br>Caller: Actually, Tuesday doesn't work for me any more. Could we make it Thursday the 16th?</em></p>
<p>Réponse : <strong>Thursday 16th</strong>. Si tu écris dès que tu entends une date, tu tombes dans le piège.</p>`
      },
      {
        h: "Les mots-signaux de correction",
        body: `<p>Apprends à réagir à ces mots : ils annoncent que l'information va changer.</p>
<ul><li><strong>Actually…</strong> / <strong>Sorry, I mean…</strong> / <strong>No, wait…</strong></li>
<li><strong>Oh, I tell a lie…</strong> (= je me suis trompé)</li>
<li><strong>Well, it used to be…, but now…</strong></li>
<li><strong>That was the original plan, but…</strong></li>
<li><strong>Let me just check… no, it's…</strong></li></ul>
<p>Exemple : <em>"The fee is fifty pounds — no, sorry, that's last year's price. It's fifty-five now."</em> → Réponse : <strong>55</strong>.</p>
<p>Méthode : écris la première information <strong>au crayon léger</strong> dans ta tête ou en marge, et ne valide qu'à la fin de la phrase.</p>`
      },
      {
        h: "Les distracteurs en QCM",
        body: `<p>En QCM, le texte mentionne souvent <strong>les trois options</strong>. Deux sont éliminées, une seule est confirmée.</p>
<p>Question : <em>Why did Maria choose this course?</em> A. the price B. the location C. the teacher</p>
<p>Audio : <em>"Well, it's not the cheapest course in town, and it's quite a long bus ride from my flat. But I'd heard so much about the tutor that I didn't want to miss the chance."</em></p>
<p>A est rejetée (not the cheapest), B est rejetée (long bus ride), C est confirmée → <strong>C</strong>.</p>
<p>Conseil : pour chaque option, note mentalement ✔ ou ✘ pendant l'écoute. Celle qui n'a que des ✔ à la fin est la bonne.</p>`
      },
      {
        h: "Le piège de l'accord et du désaccord (Part 3)",
        body: `<p>En Part 3, un étudiant propose souvent une idée, et l'autre <strong>n'est pas d'accord</strong>. La réponse correspond à la décision finale.</p>
<p><em>Student A: Why don't we do the survey in the library?<br>Student B: Hmm, people won't want to talk in there. What about the canteen at lunchtime?<br>Student A: Good point. Let's go with that.</em></p>
<p>Où se fera l'enquête ? → <strong>the canteen</strong>. Le mot « library » est entendu en premier mais il est rejeté.</p>
<p>Écoute les marqueurs d'accord final : <em>Let's go with that / That makes sense / OK, agreed / I suppose you're right</em>.</p>`
      }
    ],
    keyPoints: [
      "La première information entendue n'est pas toujours la bonne : attends la fin de la phrase.",
      "Mots-signaux : actually, sorry I mean, no wait, that was the original plan but…",
      "En QCM, les 3 options sont souvent citées : élimine celles qui sont rejetées.",
      "En Part 3, la réponse est la décision finale, après désaccord éventuel."
    ],
    quiz: [
      {
        q: "Audio : 'My number is 0762 384 915 — oh sorry, the last bit is 951.' Quelle est la fin du numéro ?",
        options: ["915", "951", "384"],
        answer: 1,
        explain: "« oh sorry » annonce une correction. La fin correcte est 951."
      },
      {
        q: "Audio : 'We thought about Friday, but the hall's booked, so Saturday it is.' Quel jour ?",
        options: ["Friday", "Saturday", "Les deux"],
        answer: 1,
        explain: "Friday est envisagé puis rejeté (the hall's booked). La décision est Saturday."
      },
      {
        q: "Quel mot annonce le plus souvent une correction ?",
        options: ["Actually", "Firstly", "Therefore", "Moreover"],
        answer: 0,
        explain: "« Actually » introduit souvent une information qui corrige la précédente. Les autres mots ajoutent ou concluent."
      },
      {
        q: "Question : 'What is the main problem with the old website?' Audio : 'It looks a bit dated, sure, but honestly that doesn't matter much. What really drives customers away is how slowly the pages load.' Réponse ?",
        options: ["Its design is old-fashioned", "It is slow", "It has too many pages"],
        answer: 1,
        explain: "Le design daté est mentionné puis minimisé (doesn't matter much). Le vrai problème : how slowly the pages load."
      }
    ]
  },
  {
    id: "li-accuracy",
    module: "listening",
    title: "Listening : orthographe, nombres, pluriels et limites de mots",
    minutes: 14,
    summary: "Ne plus perdre de points bêtement : épeler, écrire les nombres et respecter la limite de mots.",
    sections: [
      {
        h: "L'alphabet anglais : les lettres qui piègent les francophones",
        body: `<p>En Part 1, on t'épelle des noms et des rues. Une seule lettre fausse = réponse fausse. Les pièges pour un francophone :</p>
<table><tr><th>Lettre</th><th>Se prononce comme…</th><th>Confusion fréquente</th></tr>
<tr><td>A</td><td>« ei »</td><td>avec E</td></tr>
<tr><td>E</td><td>« i »</td><td>avec I</td></tr>
<tr><td>I</td><td>« aï »</td><td>avec E</td></tr>
<tr><td>G</td><td>« dji »</td><td>avec J</td></tr>
<tr><td>J</td><td>« djei »</td><td>avec G</td></tr>
<tr><td>R</td><td>« ar »</td><td>avec A</td></tr>
<tr><td>Y</td><td>« waï »</td><td>avec I</td></tr>
<tr><td>W</td><td>« double-you »</td><td>—</td></tr></table>
<p>Retiens aussi : <em>double S</em> = SS, <em>double T</em> = TT. Exemple : <em>"It's Pennington: P-E-double N-I-N-G-T-O-N."</em></p>
<p>Entraînement quotidien : épelle à voix haute ton nom, ta rue, ta ville en anglais.</p>`
      },
      {
        h: "Les nombres, les dates et les heures",
        body: `<ul><li><strong>-teen vs -ty :</strong> fif<strong>TEEN</strong> (accent à la fin, « n » final) vs <strong>FIF</strong>ty (accent au début). 15 ≠ 50, 13 ≠ 30.</li>
<li><strong>Le zéro</strong> se dit souvent « oh » dans les numéros de téléphone : <em>oh-seven-seven…</em></li>
<li><strong>Double/triple :</strong> <em>double five</em> = 55, <em>triple two</em> = 222.</li>
<li><strong>Dates :</strong> tu peux écrire <em>14 March</em>, <em>March 14</em> ou <em>14/03</em>, mais l'ordre britannique jour-mois est le plus sûr. L'anglais dit <em>the fourteenth of March</em>.</li>
<li><strong>Prix :</strong> <em>twelve fifty</em> = 12.50. Si le symbole £ est déjà sur la feuille, n'écris que le nombre.</li></ul>
<p>Les nombres en chiffres sont acceptés et ne comptent pas comme des mots dans la limite.</p>`
      },
      {
        h: "Respecter la limite de mots",
        body: `<p>Consigne typique : <strong>Write NO MORE THAN TWO WORDS AND/OR A NUMBER for each answer.</strong></p>
<p>Ce que cela autorise : 1 mot, 2 mots, 1 nombre, 1 mot + 1 nombre, 2 mots + 1 nombre.</p>
<p>Exemple : <em>Parking is available behind the ___.</em> Audio : <em>"…you can leave your car behind the old fire station."</em></p>
<ul><li>✘ <em>old fire station</em> (3 mots, faux même si c'est le sens exact)</li>
<li>✔ <em>fire station</em> (2 mots, réponse attendue)</li></ul>
<p>Règles de comptage :</p>
<ul><li>Les articles (<em>a, the</em>) comptent comme des mots. N'en ajoute pas s'il y en a déjà un dans la phrase.</li>
<li>Un mot avec trait d'union (<em>part-time, well-known</em>) compte pour <strong>un</strong> mot.</li>
<li>Dépasser la limite = réponse fausse, même si l'information est correcte.</li></ul>`
      },
      {
        h: "Pluriels et grammaire de la phrase",
        body: `<p>Ta réponse doit rendre la phrase <strong>grammaticalement correcte</strong>. Le -s du pluriel est vérifié.</p>
<p><em>Visitors must wear protective ___.</em> Audio : <em>"…everyone has to put on gloves before entering."</em> → <strong>gloves</strong> (pas « glove »).</p>
<p><em>The course includes a free ___.</em> → un nom singulier après « a free ».</p>
<p>Vérifie aussi l'orthographe britannique ou américaine : les deux sont acceptées (<em>colour/color, centre/center</em>), mais sois cohérent.</p>
<p>Mots souvent mal orthographiés : <em>accommodation</em> (2 c, 2 m), <em>necessary</em>, <em>environment</em>, <em>Wednesday</em>, <em>February</em>, <em>library</em>, <em>restaurant</em>, <em>guarantee</em>, <em>questionnaire</em>.</p>`
      }
    ],
    keyPoints: [
      "Connais parfaitement l'alphabet anglais, surtout A/E/I, G/J, R, Y.",
      "Distingue -teen (accent final) et -ty (accent initial) : 15 ≠ 50.",
      "Dépasser la limite de mots = 0 point, même avec la bonne idée. Les articles comptent.",
      "Ta réponse doit s'insérer grammaticalement : attention au -s du pluriel.",
      "Apprends l'orthographe des mots pièges : accommodation, Wednesday, necessary…"
    ],
    quiz: [
      {
        q: "Limite : ONE WORD AND/OR A NUMBER. Blanc : 'The meeting room is on the ___ floor.' Audio : 'the third floor'. Que peux-tu écrire ?",
        options: ["third floor", "the third", "third / 3rd"],
        answer: 2,
        explain: "« the » et « floor » sont déjà dans la phrase. « third » ou « 3rd » respecte la limite d'un mot."
      },
      {
        q: "Comment écrire « G-R-E-Y » si tu entends « dji-ar-i-waï » ?",
        options: ["GREY", "GRAY", "JRIY"],
        answer: 0,
        explain: "G = « dji », R = « ar », E = « i », Y = « waï ». Le mot est GREY."
      },
      {
        q: "Combien de mots compte « a well-paid job » ?",
        options: ["2", "3", "4"],
        answer: 1,
        explain: "« a » (1) + « well-paid » (1, trait d'union) + « job » (1) = 3 mots."
      },
      {
        q: "Audio : 'The tickets cost thirteen pounds.' Que dois-tu bien entendre ?",
        options: ["L'accent sur la fin : thir-TEEN = 13", "L'accent au début : THIR-ty = 30", "Les deux se prononcent pareil"],
        answer: 0,
        explain: "« thirteen » porte l'accent sur -teen et se termine par un « n ». « thirty » a l'accent au début."
      }
    ]
  },
  {
    id: "li-mcq-transfer",
    module: "listening",
    title: "Listening : QCM, matching et transfert des réponses",
    minutes: 13,
    summary: "Une méthode claire pour les questions à choix et les appariements, puis les règles pour ne rien perdre au transfert.",
    sections: [
      {
        h: "QCM : lire la question, pas seulement les options",
        body: `<p>Avant l'audio, lis d'abord la <strong>question</strong> (le « stem ») et souligne ce qu'on te demande exactement : la raison ? le problème principal ? ce qui a surpris ?</p>
<p>Ensuite, résume chaque option en 1–2 mots-clés. Exemple :</p>
<p><em>What does Tom find most difficult about the job?</em><br>A. working at weekends → <strong>weekends</strong><br>B. dealing with complaints → <strong>complaints</strong><br>C. using the new software → <strong>software</strong></p>
<p>Pendant l'écoute, coche/élimine. Attention au mot <strong>most</strong> : Tom peut parler de plusieurs difficultés, mais une seule est « la plus » difficile.</p>
<p>Si on te demande de choisir <strong>TWO</strong> lettres, l'ordre n'a pas d'importance, mais chaque lettre vaut souvent un point séparé.</p>`
      },
      {
        h: "Matching : la liste d'options est ta carte",
        body: `<p>Exemple : associer des salles d'un musée (questions) à ce qu'on y trouve (options A–F).</p>
<ul><li>Les <strong>questions</strong> (salles) suivent l'ordre de l'audio.</li>
<li>Les <strong>options</strong> (A–F) sont dans le désordre, et certaines ne sont pas utilisées.</li></ul>
<p>Méthode : garde la liste des options sous les yeux et lis-la plusieurs fois avant l'audio pour la <strong>mémoriser à moitié</strong>. Pendant l'écoute, attends le nom de la salle, puis cherche quelle option correspond au sens.</p>
<p>Pour les plans et cartes (map labelling) : repère d'abord le point de départ et les mots de direction : <em>opposite, next to, at the far end, on your left as you enter, just past, in the corner</em>.</p>`
      },
      {
        h: "Les règles du transfert (version papier)",
        body: `<p>Tu as 10 minutes à la fin pour reporter les réponses. Les erreurs de transfert coûtent des points faciles :</p>
<ul><li><strong>Écris en MAJUSCULES</strong> : c'est accepté et cela évite les problèmes de lisibilité (a/o, u/v).</li>
<li>Vérifie que la réponse 17 est bien dans la case 17 (décalage = plusieurs réponses fausses).</li>
<li>Vérifie l'orthographe et le pluriel une dernière fois.</li>
<li>Ne recopie pas les mots déjà présents dans la phrase.</li>
<li>Remplis <strong>toutes</strong> les cases : pas de point négatif pour une erreur.</li></ul>
<p>Sur ordinateur : il n'y a que 2 minutes de vérification. Tape les réponses directement pendant l'audio.</p>`
      },
      {
        h: "Routine complète pour une partie",
        body: `<ol><li><strong>Avant :</strong> lis les consignes (limite de mots !), souligne les mots-clés, prédis le type de réponse.</li>
<li><strong>Pendant :</strong> suis l'ordre des questions, attends la fin des phrases (corrections), note vite et abrège si besoin.</li>
<li><strong>Entre deux parties :</strong> ne reviens pas sur la partie précédente. Utilise le temps pour lire la suivante.</li>
<li><strong>À la fin :</strong> transfert soigneux, majuscules, orthographe, aucune case vide.</li></ol>`
      }
    ],
    keyPoints: [
      "En QCM, lis la question avant les options et repère les mots comme most, main, first.",
      "En matching, les questions suivent l'audio, les options non ; certaines options sont inutilisées.",
      "Transfert : majuscules, bonne case, orthographe, aucune case vide.",
      "Entre les parties, lis la suivante au lieu de regretter la précédente."
    ],
    quiz: [
      {
        q: "Écrire toutes les réponses en majuscules au Listening papier, c'est…",
        options: ["Accepté et recommandé", "Accepté seulement pour les noms propres", "Interdit"],
        answer: 0,
        explain: "Les majuscules sont acceptées et évitent les confusions de lecture."
      },
      {
        q: "Dans un exercice de matching avec 7 options pour 5 questions…",
        options: [
          "Chaque option est utilisée une fois",
          "Deux options ne seront pas utilisées",
          "On peut utiliser deux options par question"
        ],
        answer: 1,
        explain: "Il y a plus d'options que de questions : certaines ne servent pas (sauf mention « You may use any letter more than once »)."
      },
      {
        q: "Tu dois choisir TWO lettres. Tu as écrit B, D ; la correction indique D, B. Que se passe-t-il ?",
        options: ["Seule la première est comptée", "C'est faux, l'ordre compte", "C'est correct, l'ordre ne compte pas"],
        answer: 2,
        explain: "Pour les questions « choose TWO », l'ordre des lettres n'a pas d'importance."
      },
      {
        q: "Mots typiques des plans (map labelling) ?",
        options: ["opposite, next to, at the far end", "firstly, secondly", "however, therefore"],
        answer: 0,
        explain: "Les plans utilisent des expressions de position et de direction."
      }
    ]
  },
  {
    id: "re-sections",
    module: "reading",
    title: "Reading GT : les 3 sections, skimming et scanning",
    minutes: 14,
    summary: "Savoir quel type de texte t'attend dans chaque section et lire vite grâce au skimming et au scanning.",
    sections: [
      {
        h: "Les 3 sections du GT Reading",
        body: `<table><tr><th>Section</th><th>Textes</th><th>Exemples</th><th>Difficulté</th></tr>
<tr><td>1 — Social survival</td><td>2 ou 3 textes courts de la vie quotidienne</td><td>Annonces de location, horaires de bus, publicités de cours du soir, règlement de piscine</td><td>Facile</td></tr>
<tr><td>2 — Workplace</td><td>2 textes liés au travail</td><td>Politique de congés, guide d'accueil d'un nouvel employé, conseils pour un entretien</td><td>Moyenne</td></tr>
<tr><td>3 — General reading</td><td>1 long texte d'intérêt général</td><td>Article sur l'histoire des phares, la psychologie des files d'attente</td><td>Difficile</td></tr></table>
<p>Les 40 questions sont réparties en général à peu près à égalité (environ 13–14 par section). Les sections 1 et 2 sont ta <strong>réserve de points</strong> : pour 36/40, tu dois y faire presque un sans-faute.</p>`
      },
      {
        h: "Skimming : lire pour l'idée générale",
        body: `<p>Le skimming (survol) consiste à lire très vite pour comprendre <strong>de quoi parle le texte et comment il est organisé</strong>, sans lire chaque mot.</p>
<p>Méthode (environ 2 minutes pour un long texte) :</p>
<ol><li>Lis le titre et le sous-titre.</li>
<li>Lis la <strong>première phrase</strong> de chaque paragraphe (souvent la phrase-thème).</li>
<li>Repère les mots répétés, les noms propres, les dates.</li>
<li>Note en marge 2–3 mots par paragraphe : <em>A = history, B = problems, C = solution</em>.</li></ol>
<p>Le skimming te donne une <strong>carte</strong> du texte. Ensuite, chaque question te dira où aller.</p>`
      },
      {
        h: "Scanning : chercher une information précise",
        body: `<p>Le scanning (balayage) consiste à chercher <strong>un mot ou un chiffre précis</strong> sans lire le reste, comme on cherche un nom dans un annuaire.</p>
<p>Exemple de question : <em>How much does the beginners' pottery class cost?</em></p>
<p>Tu ne lis pas le texte : tu balaies des yeux pour trouver « pottery » ou le symbole « £ ». Puis tu lis attentivement la phrase trouvée.</p>
<p>Ce qui se scanne facilement : <strong>nombres, dates, noms propres, majuscules, mots en gras ou en italique</strong>. Les mots ordinaires se scannent mal, car le texte les paraphrase souvent.</p>`
      },
      {
        h: "Exemple complet : une annonce en Section 1",
        body: `<p><em>BRIGHTWATER SWIMMING POOL — Opening hours: Mon–Fri 6.30 am–9 pm; Sat–Sun 8 am–6 pm. Lane swimming only before 9 am on weekdays. Children under 8 must be accompanied by an adult in the water. Lockers require a £1 coin, which is returned.</em></p>
<p>Question : <em>A ten-year-old can swim without an adult in the water.</em> → <strong>TRUE</strong>. La règle ne concerne que les moins de 8 ans.</p>
<p>Question : <em>The lockers cost £1 per use.</em> → <strong>FALSE</strong>. La pièce est rendue (<em>which is returned</em>), donc le casier est gratuit.</p>
<p>Ce petit exemple montre l'essentiel : les questions de la Section 1 testent la <strong>lecture attentive de détails</strong>, pas la culture générale.</p>`
      }
    ],
    keyPoints: [
      "Section 1 = vie quotidienne, Section 2 = travail, Section 3 = un long texte général.",
      "Les sections 1 et 2 doivent être quasi parfaites pour viser 7.5.",
      "Skimming : titre + premières phrases pour construire une carte du texte.",
      "Scanning : chercher nombres, dates, noms propres, puis lire la phrase en détail."
    ],
    quiz: [
      {
        q: "Un guide d'accueil pour les nouveaux employés d'un hôtel apparaîtra probablement dans…",
        options: ["Section 1", "Section 2", "Section 3"],
        answer: 1,
        explain: "La Section 2 contient des textes liés au monde du travail."
      },
      {
        q: "Question : 'In which year did the museum open?' Quelle technique ?",
        options: ["Lire tout le texte mot à mot", "Skimming", "Scanning"],
        answer: 2,
        explain: "On cherche une date précise : on balaie le texte à la recherche de nombres à 4 chiffres."
      },
      {
        q: "Pour le skimming, que lis-tu en priorité ?",
        options: ["Le titre et la première phrase de chaque paragraphe", "Les mots difficiles", "La dernière ligne du texte"],
        answer: 0,
        explain: "Le titre et les phrases-thèmes donnent l'idée générale et l'organisation du texte."
      }
    ]
  },
  {
    id: "re-tfng",
    module: "reading",
    title: "Reading : TRUE / FALSE / NOT GIVEN et YES / NO / NOT GIVEN",
    minutes: 18,
    summary: "Maîtriser la logique de NOT GIVEN, la question qui coûte le plus de points aux candidats.",
    sections: [
      {
        h: "TFNG et YNNG : même logique, objet différent",
        body: `<ul><li><strong>TRUE / FALSE / NOT GIVEN</strong> : on compare l'affirmation aux <strong>faits</strong> du texte.</li>
<li><strong>YES / NO / NOT GIVEN</strong> : on compare l'affirmation aux <strong>opinions ou affirmations de l'auteur</strong>.</li></ul>
<p>La logique est la même. Attention : écrire « YES » dans un exercice TFNG (ou « TRUE » dans un YNNG) est compté <strong>faux</strong>. Lis bien la consigne.</p>
<table><tr><th>Réponse</th><th>Signification</th></tr>
<tr><td>TRUE / YES</td><td>Le texte dit la même chose (souvent avec d'autres mots)</td></tr>
<tr><td>FALSE / NO</td><td>Le texte dit le <strong>contraire</strong> : les deux ne peuvent pas être vrais en même temps</td></tr>
<tr><td>NOT GIVEN</td><td>Le texte ne permet <strong>pas de savoir</strong> : l'information manque</td></tr></table>`
      },
      {
        h: "Le test décisif : FALSE ou NOT GIVEN ?",
        body: `<p>Pose-toi une seule question : <strong>« Le texte me permet-il de prouver que l'affirmation est impossible ? »</strong></p>
<ul><li>Si oui → FALSE.</li>
<li>Si l'affirmation pourrait être vraie ou fausse, et que le texte ne tranche pas → NOT GIVEN.</li></ul>
<p>Texte : <em>The library is open every day except Sunday. Free Wi-Fi is available to all registered members.</em></p>
<table><tr><th>Affirmation</th><th>Réponse</th><th>Pourquoi</th></tr>
<tr><td>The library is closed on Sundays.</td><td>TRUE</td><td>« every day except Sunday » = fermé le dimanche</td></tr>
<tr><td>The library opens seven days a week.</td><td>FALSE</td><td>Contradiction : 6 jours, pas 7</td></tr>
<tr><td>The Wi-Fi is fast.</td><td>NOT GIVEN</td><td>Rien sur la vitesse</td></tr>
<tr><td>Non-members can use the Wi-Fi.</td><td>NOT GIVEN</td><td>Le texte parle des membres ; il ne dit pas que les autres en sont exclus</td></tr></table>
<p>La dernière ligne est le piège classique : <strong>ne déduis pas</strong> ce que le texte ne dit pas. « Available to members » n'implique pas « unavailable to others ».</p>`
      },
      {
        h: "Les mots qui changent tout",
        body: `<p>Les affirmations contiennent souvent des mots de <strong>quantité, fréquence ou certitude</strong>. Compare-les mot à mot.</p>
<ul><li><strong>all / most / some</strong> : <em>Text: Most staff work part-time. Statement: All staff work part-time.</em> → FALSE.</li>
<li><strong>always / usually / never</strong> : <em>Text: Deliveries usually arrive within 3 days. Statement: Deliveries always arrive within 3 days.</em> → FALSE.</li>
<li><strong>only</strong> : <em>Text: The course is open to adults. Statement: The course is only open to adults.</em> → attention ! Si le texte ne dit pas que d'autres sont exclus → souvent NOT GIVEN.</li>
<li><strong>comparatifs</strong> : <em>Statement: The new building is larger than the old one.</em> → le texte doit comparer les deux. S'il ne donne que la taille du nouveau → NOT GIVEN.</li></ul>`
      },
      {
        h: "Exemple travaillé YES / NO / NOT GIVEN",
        body: `<p>Texte : <em>"In my view, open-plan offices were introduced mainly to cut costs, not to improve teamwork. Several surveys have found that employees in such spaces send more emails to colleagues sitting only metres away."</em></p>
<ol><li><em>The writer believes open-plan offices were designed primarily to save money.</em> → <strong>YES</strong> (mainly to cut costs = primarily to save money).</li>
<li><em>The writer thinks open-plan offices have improved communication.</em> → <strong>NO</strong>. L'auteur suggère le contraire (plus d'emails entre voisins).</li>
<li><em>The writer prefers working from home.</em> → <strong>NOT GIVEN</strong>. Le télétravail n'est jamais mentionné.</li></ol>`
      },
      {
        h: "Méthode en 4 étapes",
        body: `<ol><li>Souligne les mots-clés de l'affirmation, surtout les mots « forts » (only, all, always, first, more than).</li>
<li>Scanne pour trouver le passage correspondant (les questions suivent l'ordre du texte).</li>
<li>Lis le passage <strong>en entier</strong>, phrase avant et après comprises.</li>
<li>Applique le test : même sens → TRUE ; contradiction prouvée → FALSE ; impossible à vérifier → NOT GIVEN.</li></ol>
<p><strong>Ne passe pas plus de 90 secondes</strong> sur une affirmation. Si tu cherches longtemps sans trouver le passage, c'est souvent NOT GIVEN.</p>`
      }
    ],
    keyPoints: [
      "TFNG = faits ; YNNG = opinions de l'auteur. Ne mélange jamais les mots de réponse.",
      "FALSE = le texte contredit clairement ; NOT GIVEN = le texte ne permet pas de trancher.",
      "N'utilise jamais tes connaissances personnelles ni des déductions non écrites.",
      "Surveille les mots forts : only, all, always, never, more than, first.",
      "Les questions suivent l'ordre du texte."
    ],
    quiz: [
      {
        q: "Texte : 'Applicants must have at least two years' experience.' Affirmation : 'Applicants with one year's experience can apply.' ",
        options: ["TRUE", "FALSE", "NOT GIVEN"],
        answer: 1,
        explain: "Le texte exige au moins deux ans : une seule année contredit cette condition. C'est FALSE."
      },
      {
        q: "Texte : 'The festival takes place in July.' Affirmation : 'The festival is the largest in the region.'",
        options: ["TRUE", "FALSE", "NOT GIVEN"],
        answer: 2,
        explain: "Le texte ne parle pas de la taille du festival. L'information manque : NOT GIVEN."
      },
      {
        q: "Texte : 'Staff may wear casual clothes on Fridays.' Affirmation : 'Staff are not allowed to dress casually on other days.'",
        options: ["TRUE", "FALSE", "NOT GIVEN"],
        answer: 2,
        explain: "Le texte autorise le vendredi mais ne dit rien sur les autres jours. On ne peut pas déduire l'interdiction : NOT GIVEN."
      },
      {
        q: "Dans un exercice YES/NO/NOT GIVEN, tu écris 'TRUE'. Résultat ?",
        options: ["Accepté", "Compté faux", "Demi-point"],
        answer: 1,
        explain: "Il faut utiliser exactement les mots de la consigne : YES, NO ou NOT GIVEN."
      },
      {
        q: "Texte : 'The company was founded in 1998 by two brothers.' Affirmation : 'The company was set up by one person.'",
        options: ["TRUE", "FALSE", "NOT GIVEN"],
        answer: 1,
        explain: "Le texte parle de deux frères : « one person » est impossible. Contradiction prouvée : FALSE."
      }
    ]
  },
  {
    id: "re-matching",
    module: "reading",
    title: "Reading : matching headings et matching information",
    minutes: 15,
    summary: "Trouver l'idée principale d'un paragraphe et localiser une information précise dans un texte organisé en paragraphes.",
    sections: [
      {
        h: "Matching headings : trouver l'idée principale",
        body: `<p>On te donne une liste de titres (i, ii, iii…) et tu dois choisir le meilleur titre pour chaque paragraphe. Il y a toujours <strong>plus de titres que de paragraphes</strong>.</p>
<p>Le titre correct résume <strong>tout</strong> le paragraphe, pas un détail.</p>
<p>Paragraphe : <em>"Many new employees feel overwhelmed during their first week. To address this, the company now assigns each newcomer a 'buddy' from the same team, who answers practical questions and introduces them to colleagues. Feedback suggests that this has reduced early resignations."</em></p>
<ul><li>i. The causes of staff resignations ✘ (mentionné, mais pas le sujet)</li>
<li>ii. A scheme to help new staff settle in ✔</li>
<li>iii. How to choose a good team leader ✘</li></ul>
<p>Le mot « resignations » apparaît dans le texte ET dans le titre i : c'est un piège. Les titres corrects utilisent souvent des <strong>synonymes</strong>, les faux titres recopient des mots.</p>`
      },
      {
        h: "Méthode pour les headings",
        body: `<ol><li>Lis tous les titres et souligne le mot central de chacun (<em>scheme, causes, choose</em>).</li>
<li>Lis le paragraphe : première phrase, dernière phrase, puis survole le milieu.</li>
<li>Formule toi-même l'idée en 4–5 mots, puis compare avec la liste.</li>
<li>Commence par les paragraphes courts ou évidents ; élimine au fur et à mesure.</li>
<li>Si deux titres semblent possibles, note les deux et reviens après.</li></ol>
<p>Attention au paragraphe qui commence par <em>However</em> ou <em>Yet</em> : l'idée principale est souvent <strong>après</strong> ce mot.</p>`
      },
      {
        h: "Matching information : où se trouve l'info ?",
        body: `<p>Consigne : <em>Which paragraph contains the following information? You may use any letter more than once.</em></p>
<p>Ici, on cherche un <strong>détail</strong>, pas l'idée principale. Et les questions <strong>ne suivent pas</strong> l'ordre du texte.</p>
<p>Types d'informations demandées : <em>a reference to…, an example of…, a comparison between…, a reason for…, a warning about…</em></p>
<p>Exemple : <em>a mention of a financial penalty</em> → cherche le passage qui parle d'amende : <em>"…late returns will be charged at 50p per day"</em>. Le mot « penalty » n'apparaît pas, mais « charged » + « late » expriment l'idée.</p>
<p>Conseil : fais ce type d'exercice <strong>après</strong> les autres questions sur le même texte. Tu connaîtras alors mieux le contenu de chaque paragraphe.</p>`
      },
      {
        h: "Matching features : personnes, lieux, entreprises",
        body: `<p>Variante fréquente en GT : associer des affirmations à des options (par exemple 5 entreprises A–E, ou 4 chercheurs).</p>
<p>Méthode : scanne pour localiser chaque nom propre dans le texte et <strong>entoure-les</strong>. Puis lis autour de chaque nom ce qu'il dit ou fait. Les noms sont faciles à scanner : profite-en.</p>
<p>Exemple : <em>Which hotel offers free airport transfers?</em> → entoure les noms des 4 hôtels, puis cherche autour de chacun « airport », « shuttle », « pick-up ».</p>`
      }
    ],
    keyPoints: [
      "Headings : le titre résume tout le paragraphe ; il y a plus de titres que de paragraphes.",
      "Méfie-toi d'un titre qui recopie un mot du texte : c'est souvent un piège.",
      "Matching information : on cherche un détail, les questions ne suivent pas l'ordre.",
      "Fais le matching information en dernier, quand tu connais déjà le texte.",
      "Pour les noms propres, entoure-les d'abord, puis lis autour."
    ],
    quiz: [
      {
        q: "Paragraphe : explique pourquoi les loyers ont augmenté (demande, peu de constructions, taux d'intérêt). Meilleur titre ?",
        options: ["Factors behind rising rents", "Advice for first-time buyers", "The history of a city"],
        answer: 0,
        explain: "Le paragraphe entier liste des causes de la hausse des loyers : « Factors behind rising rents »."
      },
      {
        q: "Dans un matching information, les questions suivent-elles l'ordre du texte ?",
        options: ["Oui, toujours", "Non, pas forcément", "Seulement en Section 3"],
        answer: 1,
        explain: "Contrairement à TFNG, le matching information ne suit pas l'ordre du texte. Une même lettre peut même servir plusieurs fois."
      },
      {
        q: "Un titre contient le même mot rare qu'une phrase du paragraphe. Que penser ?",
        options: [
          "Ignore ce paragraphe",
          "C'est sûrement la bonne réponse",
          "C'est peut-être un piège : vérifie l'idée globale"
        ],
        answer: 2,
        explain: "Les concepteurs placent souvent des mots identiques dans des titres faux. Vérifie que le titre résume tout le paragraphe."
      },
      {
        q: "Un paragraphe commence par une idée, puis dit 'However, recent research shows…'. Où est probablement l'idée principale ?",
        options: ["Après However", "Dans le titre du texte", "Avant However"],
        answer: 0,
        explain: "« However » introduit souvent le vrai point de l'auteur, qui nuance ou contredit ce qui précède."
      }
    ]
  },
  {
    id: "re-completion",
    module: "reading",
    title: "Reading : réponses courtes et textes à compléter",
    minutes: 13,
    summary: "Recopier les bons mots du texte, dans la bonne forme, sans dépasser la limite.",
    sections: [
      {
        h: "La règle d'or : les mots viennent du texte",
        body: `<p>Pour les <strong>short answer questions</strong> et les <strong>completion</strong> (phrases, notes, tableaux, résumés, schémas), la réponse est presque toujours <strong>recopiée telle quelle</strong> depuis le texte.</p>
<ul><li>Ne reformule pas.</li>
<li>Ne change pas la forme du mot (si le texte dit <em>renovation</em>, n'écris pas <em>renovate</em>).</li>
<li>Recopie l'orthographe exacte : une faute de copie = 0.</li></ul>
<p>Exception : certains résumés proposent une <strong>liste de mots</strong> (A–H) ; dans ce cas, tu choisis dans la liste, et les mots sont souvent des synonymes de ceux du texte.</p>`
      },
      {
        h: "Exemple travaillé",
        body: `<p>Texte : <em>"New employees must complete an online safety course within their first ten days. Those who work in the warehouse must also attend a practical session on lifting techniques, which is held every Monday morning."</em></p>
<p>Consigne : <strong>NO MORE THAN THREE WORDS</strong>.</p>
<table><tr><th>Question</th><th>Réponse</th></tr>
<tr><td>What must all new staff finish within ten days?</td><td>(an) online safety course</td></tr>
<tr><td>Warehouse staff learn about ___ in a practical session.</td><td>lifting techniques</td></tr>
<tr><td>When is the practical session held?</td><td>(every) Monday morning</td></tr></table>
<p>Pour la première, « an online safety course » = 4 mots : trop long. Écris <strong>online safety course</strong> (3 mots).</p>`
      },
      {
        h: "Utiliser la grammaire pour vérifier",
        body: `<p>Avant de chercher, analyse le blanc :</p>
<p><em>The scheme was launched to reduce the number of ___ on the roads.</em> → après « the number of », un <strong>nom pluriel</strong> : <em>accidents</em>, <em>cars</em>…</p>
<p><em>Visitors are asked not to ___ the animals.</em> → après « not to », un <strong>verbe à la base</strong> : <em>feed</em>, <em>touch</em>.</p>
<p>Une fois la réponse trouvée, <strong>relis la phrase complète</strong> avec ton mot. Si elle sonne faux grammaticalement, la réponse est fausse.</p>`
      },
      {
        h: "Tableaux, notes et schémas",
        body: `<p>Les tableaux et les notes suivent généralement <strong>l'ordre du texte</strong>, et couvrent souvent une partie limitée (2–3 paragraphes).</p>
<ul><li>Lis les titres de colonnes et de lignes : ils te disent quel type d'information chercher.</li>
<li>Utilise les cases déjà remplies comme repères pour te situer dans le texte.</li>
<li>Pour un schéma (diagram labelling), cherche les mots de lieu et de processus : <em>attached to, beneath, is fed into, rotates</em>.</li></ul>`
      }
    ],
    keyPoints: [
      "Recopie les mots exacts du texte, sans changer leur forme.",
      "Respecte la limite : les articles comptent, les nombres en chiffres sont acceptés.",
      "Analyse la grammaire du blanc avant de chercher (nom pluriel ? verbe ?).",
      "Relis la phrase avec ta réponse : elle doit être grammaticalement correcte.",
      "Tableaux et notes suivent en général l'ordre du texte."
    ],
    quiz: [
      {
        q: "Texte : 'Parking permits can be obtained from the reception desk.' Question (ONE WORD ONLY) : 'Permits are available at ___.'",
        options: ["front desk", "reception", "the reception desk"],
        answer: 1,
        explain: "Un seul mot autorisé : « reception ». « front desk » n'est pas dans le texte."
      },
      {
        q: "Texte : 'Visitors should report to the security office on arrival.' Question (NO MORE THAN TWO WORDS) : 'On arrival, visitors must go to the ___.'",
        options: ["the security office", "security department", "security office"],
        answer: 2,
        explain: "« the » est déjà dans la phrase et la limite est de deux mots : « security office ». « department » n'est pas dans le texte."
      },
      {
        q: "Limite : TWO WORDS AND/OR A NUMBER. Réponse : '6 pm on Fridays'. Valide ?",
        options: ["Oui", "Non"],
        answer: 1,
        explain: "« pm », « on », « Fridays » = 3 mots + un nombre : trop long. Il faut probablement « 6 pm » ou « Fridays » selon la question."
      }
    ]
  },
  {
    id: "re-time",
    module: "reading",
    title: "Reading : gérer ses 60 minutes",
    minutes: 10,
    summary: "Un plan de temps simple, des règles pour ne jamais rester bloqué, et une stratégie pour la Section 3.",
    sections: [
      {
        h: "Le plan 20 / 20 / 20",
        body: `<p>Point de départ simple : <strong>20 minutes par section</strong>. Mais comme la Section 1 est la plus facile, adapte :</p>
<table><tr><th>Section</th><th>Temps conseillé</th><th>Objectif</th></tr>
<tr><td>1</td><td>15–17 min</td><td>13–14/14</td></tr>
<tr><td>2</td><td>18–20 min</td><td>12–13/13</td></tr>
<tr><td>3</td><td>23–25 min</td><td>10–11/13</td></tr></table>
<p>L'idée : <strong>gagner du temps sur les sections faciles</strong> pour le réinvestir dans la Section 3, qui est longue et plus dense. « Last but not least » : la Section 3 vaut autant de points que les autres.</p>`
      },
      {
        h: "La règle des 90 secondes",
        body: `<p>Aucune question ne mérite plus de <strong>90 secondes</strong>. Si tu bloques :</p>
<ol><li>Écris ta meilleure supposition tout de suite (sur papier, directement sur la feuille de réponses).</li>
<li>Entoure le numéro de la question.</li>
<li>Passe à la suivante. Reviens à la fin s'il reste du temps.</li></ol>
<p>Pourquoi ? Une question difficile vaut <strong>1 point, comme une question facile</strong>. Mieux vaut sécuriser 3 questions faciles que s'acharner sur une seule.</p>`
      },
      {
        h: "Ordre de travail à l'intérieur d'un texte",
        body: `<ul><li>Commence par les types de questions qui <strong>suivent l'ordre du texte</strong> (TFNG, completion, short answer) : elles te font parcourir le texte de façon logique.</li>
<li>Fais ensuite les questions <strong>globales</strong> (headings, matching information), car tu connais mieux le texte.</li>
<li>Pour la Section 3, fais un skimming rapide de 2 minutes avant de lire les questions.</li></ul>`
      },
      {
        h: "Pas de temps de transfert",
        body: `<p>Rappel crucial : en Reading papier, <strong>il n'y a pas de temps supplémentaire</strong> pour reporter les réponses. Deux options :</p>
<ul><li>Écrire directement sur la feuille de réponses au fur et à mesure (recommandé).</li>
<li>Ou reporter à la fin de chaque section, jamais à la fin de l'épreuve.</li></ul>
<p>Garde une alarme mentale : à <strong>55 minutes</strong>, toutes les cases doivent être remplies, même par des suppositions.</p>`
      }
    ],
    keyPoints: [
      "Environ 15 / 20 / 25 minutes : gagne du temps sur la Section 1 pour la Section 3.",
      "Maximum 90 secondes par question ; suppose, entoure, avance.",
      "Commence par les questions qui suivent l'ordre du texte.",
      "Pas de temps de transfert : réponds directement sur la feuille.",
      "À 55 minutes, aucune case vide."
    ],
    quiz: [
      {
        q: "Il te reste 12 minutes et tu n'as pas commencé la Section 3. Que fais-tu ?",
        options: [
          "Je lis tout le texte attentivement",
          "Je fais les questions qui suivent l'ordre du texte en scannant, et je devine le reste",
          "Je relis la Section 1"
        ],
        answer: 1,
        explain: "Avec peu de temps, privilégie les questions rapides (ordre du texte, scanning) et assure-toi qu'aucune case ne reste vide."
      },
      {
        q: "Pourquoi passer moins de 20 minutes sur la Section 1 ?",
        options: [
          "Ce n'est pas recommandé",
          "Elle compte moins de points",
          "Elle est plus facile, ce qui libère du temps pour la Section 3"
        ],
        answer: 2,
        explain: "Toutes les questions valent 1 point, mais la Section 1 se fait plus vite. Le temps gagné sert pour la Section 3."
      },
      {
        q: "Combien de temps de transfert as-tu en Reading papier ?",
        options: ["0 minute", "5 minutes", "10 minutes"],
        answer: 0,
        explain: "Aucun. Le transfert fait partie des 60 minutes."
      }
    ]
  },
  {
    id: "wr-t1-register",
    module: "writing",
    title: "Lettre (Task 1) : choisir le bon registre et annoncer le but",
    minutes: 15,
    summary: "Identifier en 10 secondes si la lettre est formelle, semi-formelle ou informelle, et ouvrir avec une phrase de but claire.",
    sections: [
      {
        h: "Les 3 registres : qui est le destinataire ?",
        body: `<p>Le registre dépend uniquement de <strong>ta relation avec le destinataire</strong>.</p>
<table><tr><th>Registre</th><th>Destinataire</th><th>Exemples de situations</th></tr>
<tr><td>Formel</td><td>Une personne ou une organisation que tu ne connais pas</td><td>Réclamation à une entreprise, candidature, lettre au conseil municipal</td></tr>
<tr><td>Semi-formel</td><td>Une personne que tu connais, mais avec qui la relation est professionnelle ou respectueuse</td><td>Ton manager, ton propriétaire, un voisin que tu connais peu, un professeur</td></tr>
<tr><td>Informel</td><td>Un ami, un membre de la famille</td><td>Inviter un ami, remercier ta cousine, donner des conseils à un ami</td></tr></table>
<p>Indice dans la consigne : <em>Begin your letter as follows: Dear Sir or Madam,</em> → formel. <em>Dear ...,</em> avec un ami → informel. Une personne connue dans un cadre pro → semi-formel.</p>`
      },
      {
        h: "Ouvertures et formules finales exactes",
        body: `<table><tr><th>Registre</th><th>Ouverture</th><th>Clôture</th><th>Signature</th></tr>
<tr><td>Formel (nom inconnu)</td><td>Dear Sir or Madam,</td><td>Yours faithfully,</td><td>Prénom + Nom</td></tr>
<tr><td>Formel / semi-formel (nom connu)</td><td>Dear Mr Patel, / Dear Ms Owusu,</td><td>Yours sincerely,</td><td>Prénom + Nom</td></tr>
<tr><td>Semi-formel (relation cordiale)</td><td>Dear Mrs Green,</td><td>Kind regards, / Best regards,</td><td>Prénom + Nom ou prénom</td></tr>
<tr><td>Informel</td><td>Dear Anna, / Hi Anna,</td><td>Best wishes, / All the best, / Take care, / Love,</td><td>Prénom seulement</td></tr></table>
<p>Erreurs à éviter absolument :</p>
<ul><li>✘ <em>Dear Sir or Madam … Yours sincerely</em> (mélange) → avec un nom inconnu, c'est <strong>faithfully</strong>.</li>
<li>✘ <em>Dear Mr John</em> → Mr/Ms + <strong>nom de famille</strong> : <em>Dear Mr Mensah</em>.</li>
<li>✘ <em>Dear Madam Akossiwa</em> → n'existe pas en anglais.</li>
<li>✘ Mettre <em>Love</em> dans une lettre à ton manager.</li></ul>
<p>Pas besoin d'adresse ni de date en IELTS.</p>`
      },
      {
        h: "La phrase de but (purpose statement)",
        body: `<p>La première ou les deux premières phrases doivent dire <strong>pourquoi tu écris</strong>. L'examinateur doit comprendre le but en 5 secondes.</p>
<p><strong>Formel :</strong></p>
<ul><li><em>I am writing to complain about the poor service I received at your Westgate branch on 3 May.</em></li>
<li><em>I am writing to apply for the position of part-time receptionist advertised on your website.</em></li>
<li><em>I am writing with regard to the planned closure of the Elm Street library.</em></li></ul>
<p><strong>Semi-formel :</strong></p>
<ul><li><em>I am writing to ask whether it would be possible to take two days' leave next month.</em></li>
<li><em>I'm writing to let you know about a problem with the heating in my flat.</em></li></ul>
<p><strong>Informel :</strong></p>
<ul><li><em>Thanks so much for your lovely letter — it was great to hear from you!</em></li>
<li><em>I'm writing because I've got some exciting news to share.</em></li>
<li><em>Sorry I haven't been in touch for ages — things have been really hectic.</em></li></ul>`
      },
      {
        h: "Le ton au-delà des formules",
        body: `<p>Le registre doit être cohérent <strong>dans tout le texte</strong>, pas seulement au début et à la fin.</p>
<table><tr><th>Formel</th><th>Informel</th></tr>
<tr><td>I would be grateful if you could…</td><td>Could you…?</td></tr>
<tr><td>I regret to inform you that…</td><td>I'm afraid…</td></tr>
<tr><td>I would like to request…</td><td>Can I ask you a favour?</td></tr>
<tr><td>Pas de contractions (I am, do not)</td><td>Contractions naturelles (I'm, don't)</td></tr>
<tr><td>I look forward to hearing from you.</td><td>Can't wait to see you! / Write back soon.</td></tr></table>
<p>Une lettre informelle trop formelle perd aussi des points : écrire à ton meilleur ami <em>I would be grateful if you could attend my birthday celebration</em> sonne étrange.</p>`
      }
    ],
    keyPoints: [
      "Le registre dépend de la relation : inconnu = formel, connu pro = semi-formel, ami = informel.",
      "Dear Sir or Madam → Yours faithfully ; Dear Mr/Ms + nom → Yours sincerely ; ami → Best wishes / Love.",
      "Mr/Ms + nom de famille, jamais + prénom.",
      "Ouvre avec une phrase de but claire dès la première ligne.",
      "Garde le même registre dans toute la lettre (contractions, vocabulaire, formules)."
    ],
    quiz: [
      {
        q: "Tu écris à une compagnie aérienne sans connaître le nom du responsable. Quelle clôture ?",
        options: ["Yours sincerely,", "Yours faithfully,", "Best wishes,"],
        answer: 1,
        explain: "Dear Sir or Madam (nom inconnu) va avec Yours faithfully."
      },
      {
        q: "Tu écris à ton propriétaire, M. Adjei, pour signaler une fuite. Quelle ouverture ?",
        options: ["Dear Kofi,", "Hi Mr Kofi,", "Dear Mr Adjei,"],
        answer: 2,
        explain: "Relation connue mais professionnelle : semi-formel, avec Mr + nom de famille."
      },
      {
        q: "Quelle phrase convient à une lettre FORMELLE ?",
        options: [
          "I would be grateful if you could arrange a full refund.",
          "Just send me my money back, OK?",
          "Can you send me a refund asap?"
        ],
        answer: 0,
        explain: "« I would be grateful if you could… » est la formule de demande polie typique du registre formel."
      },
      {
        q: "Quelle est la meilleure phrase d'ouverture pour une réclamation ?",
        options: [
          "Hello, how are you today?",
          "I am writing to complain about a faulty washing machine I bought from your store last week.",
          "My name is Kodjo and I live in Lomé."
        ],
        answer: 1,
        explain: "Elle annonce immédiatement le but (complain) et le sujet précis."
      }
    ]
  },
  {
    id: "wr-t1-bullets",
    module: "writing",
    title: "Lettre (Task 1) : développer les 3 points de la consigne",
    minutes: 15,
    summary: "Transformer chaque bullet point en un paragraphe complet et précis, pour obtenir 7+ en Task Achievement.",
    sections: [
      {
        h: "Le plan universel en 5 blocs",
        body: `<ol><li><strong>Salutation</strong> : Dear…,</li>
<li><strong>Paragraphe 1</strong> : but de la lettre (1–2 phrases).</li>
<li><strong>Paragraphes 2, 3, 4</strong> : un paragraphe par bullet point, dans l'ordre de la consigne.</li>
<li><strong>Phrase de clôture</strong> : action attendue ou mot de fin (<em>I look forward to hearing from you.</em>).</li>
<li><strong>Formule finale + nom</strong>.</li></ol>
<p>Objectif de longueur : <strong>160–190 mots</strong>. Moins de 150 = pénalité. Beaucoup plus de 200 = perte de temps pour la Task 2.</p>`
      },
      {
        h: "Couvrir CHAQUE point, complètement",
        body: `<p>En Task Achievement, oublier un bullet point limite souvent la note à <strong>5</strong>. Le traiter trop vaguement limite à <strong>6</strong>.</p>
<p>Consigne : <em>…say what you would like the company to do.</em></p>
<p>Band 5–6 : <em>Please solve this problem.</em> (vague)</p>
<p>Band 7–8 : <em>I would therefore like you to either replace the machine with a new one or issue a full refund of £89 to my credit card within the next fourteen days.</em></p>
<p>La différence : une <strong>action précise</strong>, un <strong>détail chiffré</strong>, un <strong>délai</strong>.</p>`
      },
      {
        h: "La technique « 3 détails » : inventer du concret",
        body: `<p>Pour chaque bullet, ajoute au moins <strong>trois détails inventés mais plausibles</strong> : qui, quoi, quand, où, combien, pourquoi.</p>
<p>Bullet : <em>describe the problem</em></p>
<p>✘ <em>The phone I bought doesn't work well.</em></p>
<p>✔ <em>The smartphone I purchased from your online store on 12 June (order number 45721) has developed a serious fault: the screen freezes several times a day, and the battery drains completely in less than three hours, even when the phone is not in use.</em></p>
<p>Tu as le droit d'inventer : l'examinateur ne vérifie pas la réalité, il évalue la qualité et la précision de la communication.</p>`
      },
      {
        h: "Exemple complet commenté (formel, réclamation)",
        body: `<p><em>Dear Sir or Madam,</em></p>
<p><em>I am writing to complain about a coffee machine I ordered from your website last month.</em> ← but</p>
<p><em>The Barista Pro 300 was delivered on 2 March, and for the first two weeks it worked perfectly. However, since then it has been leaking water from the base every time I use it, and yesterday it stopped heating altogether.</em> ← bullet 1 : le problème</p>
<p><em>I have followed every step in the troubleshooting section of the manual, including descaling the machine twice and checking that the water tank is correctly fitted. I also called your helpline twice, but on both occasions I was left on hold for over twenty minutes before the call was disconnected.</em> ← bullet 2 : ce que j'ai déjà essayé</p>
<p><em>As the machine is still under guarantee, I would like you to arrange for it to be collected and to send me a replacement as soon as possible. If this is not possible, I would expect a full refund of £129.</em> ← bullet 3 : ce que je veux</p>
<p><em>I look forward to your prompt reply.</em></p>
<p><em>Yours faithfully,<br>Kossi Amegah</em></p>
<p>Environ 175 mots. Chaque bullet a son paragraphe, avec des détails concrets et des connecteurs variés (<em>However, since then, also, As, If this is not possible</em>).</p>`
      },
      {
        h: "Lettre informelle : même rigueur, autre ton",
        body: `<p>Consigne : <em>A friend is coming to visit your city. Write a letter: suggest where they could stay, recommend things to do, offer to help.</em></p>
<p><em>Hi Sarah,</em></p>
<p><em>I'm so excited that you're finally coming to Lomé! … As for accommodation, I'd definitely recommend a small guesthouse near the beach called Le Palmier — it's clean, reasonably priced and only ten minutes from my place…</em></p>
<p>Les marqueurs informels : <em>I'm so excited, As for, I'd definitely recommend, it's</em>. Mais la structure reste la même : un paragraphe par point, des détails concrets.</p>`
      }
    ],
    keyPoints: [
      "Structure : salutation, but, un paragraphe par bullet, phrase de clôture, signature.",
      "Vise 160–190 mots.",
      "Oublier un bullet = band 5 max en Task Achievement ; être vague = band 6.",
      "Ajoute des détails précis inventés : dates, chiffres, noms, délais.",
      "Même rigueur de structure en informel ; seul le ton change."
    ],
    quiz: [
      {
        q: "Ta lettre traite très bien 2 bullets sur 3. Conséquence probable ?",
        options: [
          "Aucune si le vocabulaire est riche",
          "La Task Achievement est fortement limitée (autour de 5)",
          "Tu perds 1 mot"
        ],
        answer: 1,
        explain: "Chaque bullet doit être couvert. Un point manquant plafonne la Task Achievement."
      },
      {
        q: "Quelle phrase développe le mieux le bullet 'explain why you are late with the rent' ?",
        options: [
          "Unfortunately, my salary was paid ten days late this month because my employer changed banks, so I could not transfer the money on the 1st as usual.",
          "Sorry for being late.",
          "I had some problems."
        ],
        answer: 0,
        explain: "Elle donne une raison précise, une durée, une cause et une conséquence."
      },
      {
        q: "Combien de mots viser pour la lettre ?",
        options: ["120–140", "160–190", "250–300"],
        answer: 1,
        explain: "150 minimum ; 160–190 permet de couvrir les 3 points sans voler de temps à la Task 2."
      }
    ]
  },
  {
    id: "wr-t2-types",
    module: "writing",
    title: "Essai (Task 2) : reconnaître le type et choisir la structure",
    minutes: 18,
    summary: "Les 5 types d'essais, la structure adaptée à chacun, et comment exprimer une position claire.",
    sections: [
      {
        h: "Les 5 types de consignes",
        body: `<table><tr><th>Type</th><th>Formulation typique</th><th>Ce qu'on attend</th></tr>
<tr><td>Opinion</td><td>To what extent do you agree or disagree?</td><td>Ta position, défendue tout au long</td></tr>
<tr><td>Discussion</td><td>Discuss both views and give your own opinion.</td><td>Les deux points de vue + TON avis</td></tr>
<tr><td>Problem-solution / Causes-solutions</td><td>What problems does this cause? What can be done?</td><td>Problèmes (ou causes) + solutions</td></tr>
<tr><td>Advantages-disadvantages</td><td>Do the advantages outweigh the disadvantages?</td><td>Les deux côtés + lequel l'emporte</td></tr>
<tr><td>Two-part (direct questions)</td><td>Why is this happening? Is it a positive or negative development?</td><td>Une réponse claire à <strong>chaque</strong> question</td></tr></table>
<p>Lis la consigne <strong>deux fois</strong> et souligne chaque question. Répondre à une seule partie limite la Task Response à 5 ou 6.</p>`
      },
      {
        h: "Structure à 4 paragraphes (applicable à tous les types)",
        body: `<ol><li><strong>Introduction (2–3 phrases)</strong> : paraphrase du sujet + ta position ou le plan.</li>
<li><strong>Corps 1 (5–7 phrases)</strong> : première idée principale, développée.</li>
<li><strong>Corps 2 (5–7 phrases)</strong> : deuxième idée principale, développée.</li>
<li><strong>Conclusion (2–3 phrases)</strong> : résumé + position réaffirmée.</li></ol>
<p>Adaptation selon le type :</p>
<ul><li><strong>Opinion (accord fort)</strong> : corps 1 = raison 1, corps 2 = raison 2. Ou : corps 1 = l'argument opposé (concédé), corps 2 = ton argument (plus fort).</li>
<li><strong>Discussion</strong> : corps 1 = vue A, corps 2 = vue B + ton avis (ou ton avis dès l'intro et la conclusion).</li>
<li><strong>Problem-solution</strong> : corps 1 = problèmes/causes, corps 2 = solutions qui y <strong>répondent</strong>.</li>
<li><strong>Advantages</strong> : corps 1 = avantages, corps 2 = inconvénients ; ta conclusion dit lequel pèse le plus.</li>
<li><strong>Two-part</strong> : corps 1 = question 1, corps 2 = question 2.</li></ul>`
      },
      {
        h: "Écrire une position claire",
        body: `<p>Pour un essai d'opinion ou de discussion, ta position doit apparaître <strong>dans l'introduction et dans la conclusion</strong>, et rester la même tout du long.</p>
<p>Sujet : <em>Some people think that all young people should do a period of unpaid community work. To what extent do you agree?</em></p>
<p>✘ Position floue : <em>There are many advantages and disadvantages to this idea.</em></p>
<p>✔ Position claire : <em>While I accept that compulsory service could be difficult to organise, I largely agree that it would benefit both young people and society.</em></p>
<p>Formules utiles :</p>
<ul><li><em>I firmly believe that…</em> (accord total)</li>
<li><em>I largely agree that…, although…</em> (accord partiel)</li>
<li><em>I would argue that the advantages clearly outweigh the drawbacks.</em></li>
<li><em>In my view, the latter argument is more convincing.</em></li></ul>`
      },
      {
        h: "Paraphraser le sujet en introduction",
        body: `<p>Ne recopie jamais la consigne mot pour mot : ces mots ne comptent pas dans l'évaluation du vocabulaire. Paraphrase avec des synonymes et une autre structure.</p>
<p>Consigne : <em>Many people now work from home. What are the advantages and disadvantages?</em></p>
<p>Paraphrase : <em>Remote working has become increasingly common in recent years, particularly since the pandemic. This essay will examine the main benefits of this trend for employees, as well as the drawbacks it can create.</em></p>
<p>Techniques : synonymes (<em>work from home → remote working</em>), changement de nature (<em>many people now → has become increasingly common</em>), ajout d'un contexte (<em>since the pandemic</em>).</p>`
      }
    ],
    keyPoints: [
      "Identifie le type : opinion, discussion, problem-solution, advantages, two-part.",
      "Réponds à TOUTES les parties de la consigne.",
      "4 paragraphes : intro, corps 1, corps 2, conclusion.",
      "Position claire dans l'introduction ET la conclusion, cohérente partout.",
      "Paraphrase la consigne, ne la recopie pas."
    ],
    quiz: [
      {
        q: "'Discuss both views and give your own opinion.' Que se passe-t-il si tu ne donnes pas ton avis ?",
        options: [
          "Rien, c'est facultatif",
          "La Task Response est limitée car une partie de la consigne est ignorée",
          "Tu gagnes en objectivité"
        ],
        answer: 1,
        explain: "Ton opinion fait partie de la consigne. Sans elle, l'essai est incomplet."
      },
      {
        q: "'Why do people move to cities? Is this a positive development?' Quel type ?",
        options: ["Two-part question", "Advantages-disadvantages", "Opinion"],
        answer: 0,
        explain: "Deux questions directes : il faut répondre à chacune (causes + jugement)."
      },
      {
        q: "Quelle phrase exprime une position nuancée mais claire ?",
        options: [
          "This topic has two sides.",
          "Although remote work has some drawbacks, I believe its benefits are greater.",
          "Some people agree and some disagree."
        ],
        answer: 1,
        explain: "Elle reconnaît l'autre côté mais tranche clairement."
      },
      {
        q: "Dans un essai problem-solution, les solutions doivent…",
        options: [
          "Être plus nombreuses que les problèmes",
          "Être sans lien avec les problèmes",
          "Répondre directement aux problèmes identifiés"
        ],
        answer: 2,
        explain: "La cohérence exige que chaque solution réponde à un problème évoqué."
      }
    ]
  },
  {
    id: "wr-t2-peel",
    module: "writing",
    title: "Essai : développer un paragraphe avec PEEL",
    minutes: 15,
    summary: "Construire des paragraphes riches et logiques : Point, Explanation, Example, Link.",
    sections: [
      {
        h: "Le problème des paragraphes « liste »",
        body: `<p>Beaucoup de candidats à 6 écrivent des paragraphes qui empilent des idées sans les développer :</p>
<p><em>Public transport is good. It is cheap. It reduces pollution. It also reduces traffic. Many people use it.</em></p>
<p>5 idées, 0 développement. L'examinateur ne voit aucune idée <strong>étendue et justifiée</strong>, ce qui bloque la Task Response à 6.</p>
<p>Pour 7+, il vaut mieux <strong>une ou deux idées bien développées</strong> que cinq idées listées.</p>`
      },
      {
        h: "La méthode PEEL",
        body: `<table><tr><th>Étape</th><th>Rôle</th><th>Exemple</th></tr>
<tr><td><strong>P</strong>oint</td><td>La phrase-thème : l'idée du paragraphe</td><td><em>The most compelling argument for investing in public transport is its impact on air quality.</em></td></tr>
<tr><td><strong>E</strong>xplanation</td><td>Pourquoi / comment ? La logique</td><td><em>When reliable buses and trains are available, fewer commuters rely on private cars, which are a major source of urban emissions.</em></td></tr>
<tr><td><strong>E</strong>xample</td><td>Un cas concret, réel ou plausible</td><td><em>In cities such as Copenhagen, for instance, heavy investment in rail and cycling infrastructure has coincided with a significant fall in pollution levels.</em></td></tr>
<tr><td><strong>L</strong>ink</td><td>Retour à la question / conséquence</td><td><em>This suggests that public spending on transport is not merely a convenience but a public health measure.</em></td></tr></table>
<p>Ce paragraphe fait environ 90 mots et contient <strong>une seule idée</strong>, mais parfaitement développée.</p>`
      },
      {
        h: "Exemples : réels ou hypothétiques ?",
        body: `<p>Tu n'as pas besoin de statistiques réelles. Trois types d'exemples acceptables :</p>
<ul><li><strong>Exemple général connu :</strong> <em>Many European cities, such as Paris, have introduced car-free days.</em></li>
<li><strong>Exemple personnel :</strong> <em>In my own country, Togo, motorbike taxis are often the fastest way to cross Lomé during rush hour.</em></li>
<li><strong>Exemple hypothétique :</strong> <em>For instance, a teenager who spends five hours a day online may have less time for physical activity.</em></li></ul>
<p>À éviter : les statistiques inventées trop précises (<em>87.3% of people…</em>), qui paraissent peu crédibles.</p>`
      },
      {
        h: "Développer avec les bons outils",
        body: `<p>Pour allonger une explication de façon logique, utilise des chaînes de cause à effet :</p>
<ul><li><em>This means that…</em></li>
<li><em>As a result, …</em> / <em>Consequently, …</em></li>
<li><em>which in turn leads to…</em></li>
<li><em>This is particularly true for…</em></li>
<li><em>If this were not the case, …</em></li></ul>
<p>Exemple de chaîne : <em>Working from home removes the daily commute. <strong>This means that</strong> employees gain up to two hours a day, <strong>which in turn</strong> can be spent on exercise or family. <strong>As a result</strong>, many report lower stress levels.</em></p>`
      }
    ],
    keyPoints: [
      "Une ou deux idées bien développées valent mieux que cinq idées listées.",
      "PEEL : Point, Explanation, Example, Link.",
      "Chaque paragraphe de corps commence par une phrase-thème claire.",
      "Les exemples peuvent être généraux, personnels ou hypothétiques ; évite les faux chiffres précis.",
      "Utilise des chaînes de cause à effet pour approfondir."
    ],
    quiz: [
      {
        q: "Quel est le rôle du dernier 'L' dans PEEL ?",
        options: ["Relier le paragraphe à la question ou à la position", "Ajouter une citation", "Lister d'autres idées"],
        answer: 0,
        explain: "Le Link ramène l'idée vers la question et la position globale de l'essai."
      },
      {
        q: "Quel exemple est le plus crédible ?",
        options: [
          "Exactly 73.42% of teenagers are addicted to phones.",
          "In many schools, teachers now ask students to hand in their phones at the start of the day.",
          "Everybody knows phones are bad."
        ],
        answer: 1,
        explain: "Exemple concret et plausible. Les chiffres inventés trop précis et les généralisations absolues affaiblissent l'argument."
      },
      {
        q: "Un paragraphe de 5 phrases avec 5 idées différentes non développées vise plutôt…",
        options: ["Band 9", "Band 8", "Band 6 ou moins en Task Response"],
        answer: 2,
        explain: "Les descripteurs de 7+ demandent des idées étendues et soutenues. Une liste reste superficielle."
      }
    ]
  },
  {
    id: "wr-criteria",
    module: "writing",
    title: "Les 4 critères du Writing : passer de 6 à 7 puis à 8",
    minutes: 20,
    summary: "Comprendre concrètement ce que l'examinateur attend à chaque niveau pour chacun des 4 critères.",
    sections: [
      {
        h: "Task Achievement / Task Response (TA/TR)",
        body: `<p>« As-tu fait ce qu'on t'a demandé, complètement et clairement ? »</p>
<table><tr><th>Band</th><th>En clair</th></tr>
<tr><td>6</td><td>Toutes les parties sont abordées, mais certaines superficiellement. Position présente mais parfois floue ou répétitive. Lettre : registre parfois incohérent.</td></tr>
<tr><td>7</td><td>Toutes les parties traitées. Position claire du début à la fin. Idées principales développées et justifiées, même si certaines généralisent un peu. Lettre : but clair, ton adapté et constant.</td></tr>
<tr><td>8</td><td>Réponse complète et bien développée. Idées pertinentes, étendues et soutenues par des exemples. Lettre : tous les points couverts en détail, ton parfaitement maîtrisé.</td></tr></table>
<p><strong>Pour monter :</strong> ajoute un exemple concret par paragraphe, et vérifie que chaque phrase sert la question.</p>`
      },
      {
        h: "Coherence & Cohesion (CC)",
        body: `<p>« Le texte est-il organisé et facile à suivre ? »</p>
<table><tr><th>Band</th><th>En clair</th></tr>
<tr><td>6</td><td>Organisation globale correcte, mais les connecteurs sont mécaniques (<em>Firstly, Secondly, Moreover</em> au début de chaque phrase) ou parfois mal utilisés. Les références (<em>it, this</em>) ne sont pas toujours claires.</td></tr>
<tr><td>7</td><td>Progression logique claire. Chaque paragraphe a une idée centrale claire. Connecteurs variés, avec parfois un léger excès ou un manque.</td></tr>
<tr><td>8</td><td>Enchaînement fluide ; la cohésion passe inaperçue tant elle est naturelle. Paragraphes bien construits.</td></tr></table>
<p><strong>Pour monter :</strong> remplace certains connecteurs par des <strong>références</strong> (<em>this approach, such measures, these individuals</em>) et place parfois les connecteurs au milieu de la phrase : <em>Governments, however, …</em></p>`
      },
      {
        h: "Lexical Resource (LR)",
        body: `<p>« Ton vocabulaire est-il varié, précis et correct ? »</p>
<table><tr><th>Band</th><th>En clair</th></tr>
<tr><td>6</td><td>Vocabulaire suffisant ; tentatives de mots moins courants avec des imprécisions. Quelques fautes d'orthographe ou de formation des mots, sans gêner la compréhension.</td></tr>
<tr><td>7</td><td>Vocabulaire assez large pour être flexible et précis. Mots moins courants utilisés avec conscience du style et des <strong>collocations</strong>. Erreurs occasionnelles.</td></tr>
<tr><td>8</td><td>Large éventail utilisé avec aisance ; mots peu courants maîtrisés. Erreurs rares.</td></tr></table>
<p>Exemple de montée :</p>
<p>6 : <em>Pollution is a big problem and makes many diseases.</em></p>
<p>7 : <em>Pollution is a serious problem that causes a range of respiratory diseases.</em></p>
<p>8 : <em>Air pollution poses a significant threat to public health, contributing to a rise in respiratory conditions such as asthma.</em></p>
<p><strong>Pour monter :</strong> apprends des <strong>collocations</strong> (poses a threat, contributes to, a rise in), pas des mots isolés.</p>`
      },
      {
        h: "Grammatical Range & Accuracy (GRA)",
        body: `<p>« Utilises-tu des structures variées, et sans erreurs ? »</p>
<table><tr><th>Band</th><th>En clair</th></tr>
<tr><td>6</td><td>Mélange de phrases simples et complexes ; des erreurs, mais elles gênent rarement la compréhension.</td></tr>
<tr><td>7</td><td>Variété de structures complexes. Beaucoup de phrases sans aucune erreur. Bon contrôle, quelques erreurs persistent.</td></tr>
<tr><td>8</td><td>Large éventail de structures. La <strong>majorité</strong> des phrases sont sans erreur ; erreurs très occasionnelles.</td></tr></table>
<p>Structures à montrer (naturellement, pas forcées) : relatives (<em>which, who</em>), conditionnelles (<em>If governments invested…, fewer people would…</em>), passif (<em>It is widely believed that…</em>), propositions participiales (<em>Having lost their jobs, many workers…</em>), concessives (<em>Although…, Despite…</em>).</p>
<p><strong>Point clé :</strong> pour 7, la phrase complexe ne suffit pas, il faut aussi beaucoup de <strong>phrases sans erreur</strong>. Relis-toi pour les articles, les accords et les -s.</p>`
      },
      {
        h: "Résumé : les leviers de 6 → 7 → 8",
        body: `<table><tr><th>Critère</th><th>De 6 à 7</th><th>De 7 à 8</th></tr>
<tr><td>TA/TR</td><td>Position claire partout ; chaque idée développée</td><td>Exemples précis et pertinents ; rien d'inutile</td></tr>
<tr><td>CC</td><td>Une idée centrale par paragraphe ; connecteurs variés</td><td>Cohésion naturelle (références, synonymes), sans excès</td></tr>
<tr><td>LR</td><td>Collocations correctes ; quelques mots moins courants</td><td>Précision et naturel ; mots rares bien employés</td></tr>
<tr><td>GRA</td><td>Structures complexes variées ; beaucoup de phrases sans faute</td><td>Majorité de phrases parfaites</td></tr></table>`
      }
    ],
    keyPoints: [
      "4 critères à poids égal : TA/TR, CC, LR, GRA.",
      "TR 7 = position claire partout et idées développées ; 8 = idées bien soutenues et pertinentes.",
      "CC 7 = progression logique et connecteurs variés ; évite les connecteurs mécaniques.",
      "LR 7 = collocations et mots moins courants avec précision.",
      "GRA 7 = structures complexes ET beaucoup de phrases sans erreur."
    ],
    quiz: [
      {
        q: "Commencer chaque phrase par 'Moreover', 'Furthermore', 'In addition' montre…",
        options: ["Une cohésion mécanique, typique du band 6", "Une grammaire riche", "Une cohésion de band 8"],
        answer: 0,
        explain: "Les connecteurs répétés en début de phrase sont mécaniques. Le band 7+ varie leur place et utilise des références."
      },
      {
        q: "Quelle phrase montre le mieux le Lexical Resource de band 7+ ?",
        options: [
          "Many people do crimes in big cities.",
          "Crime rates tend to be higher in densely populated urban areas.",
          "There is a lot of crime in cities."
        ],
        answer: 1,
        explain: "« crime rates », « densely populated », « urban areas » sont des collocations précises. « do crimes » est une erreur (commit crimes)."
      },
      {
        q: "Ton essai a des phrases très complexes mais une erreur dans presque chacune. GRA probable ?",
        options: ["8", "7", "6 environ"],
        answer: 2,
        explain: "Le band 7 exige des phrases fréquemment sans erreur. La complexité seule ne suffit pas."
      },
      {
        q: "Quel critère pénalise une lettre au registre incohérent ?",
        options: ["Task Achievement", "Grammatical Range", "Aucun"],
        answer: 0,
        explain: "En Task 1 GT, le ton et le registre adaptés font partie du Task Achievement."
      }
    ]
  },
  {
    id: "wr-time-mistakes",
    module: "writing",
    title: "Writing : plan de temps et erreurs qui bloquent la note",
    minutes: 13,
    summary: "Répartir ses 60 minutes et éliminer les erreurs qui empêchent d'atteindre 7.",
    sections: [
      {
        h: "Le plan 20 + 40",
        body: `<table><tr><th>Tâche</th><th>Planifier</th><th>Écrire</th><th>Relire</th></tr>
<tr><td>Task 1 (lettre)</td><td>3 min</td><td>14 min</td><td>3 min</td></tr>
<tr><td>Task 2 (essai)</td><td>5–7 min</td><td>28–30 min</td><td>4–5 min</td></tr></table>
<p><strong>Faut-il commencer par la Task 2 ?</strong> C'est possible et souvent malin : elle compte double. Si tu manques de temps à la fin, c'est la lettre (plus courte, plus rapide) qui en souffre moins. Choisis une stratégie et entraîne-toi toujours de la même façon.</p>
<p>Planifier n'est pas une perte de temps : 5 minutes de plan évitent un essai hors sujet ou une conclusion contradictoire.</p>`
      },
      {
        h: "Les erreurs qui bloquent la note (Task Response)",
        body: `<ul><li><strong>Moins de 250 / 150 mots</strong> : pénalité directe. Compte tes lignes à l'entraînement pour connaître ta moyenne de mots par ligne.</li>
<li><strong>Hors sujet partiel</strong> : sujet sur « les jeunes et le sport », tu parles du sport en général.</li>
<li><strong>Position qui change</strong> : d'accord dans l'intro, pas d'accord dans la conclusion.</li>
<li><strong>Mémoriser des phrases toutes faites</strong> : les longues formules apprises par cœur sont repérées et ne comptent pas.</li>
<li><strong>Conclusion avec une idée nouvelle</strong> : la conclusion résume, elle n'ajoute rien.</li></ul>`
      },
      {
        h: "Les erreurs de langue typiques des francophones",
        body: `<table><tr><th>✘ Erreur</th><th>✔ Correction</th></tr>
<tr><td>The people are more and more stressed.</td><td>People are increasingly stressed. (pas d'article pour une généralité)</td></tr>
<tr><td>They give many informations.</td><td>They give a lot of information. (indénombrable)</td></tr>
<tr><td>It permits to save time.</td><td>It allows people to save time. / It saves time.</td></tr>
<tr><td>I am agree.</td><td>I agree.</td></tr>
<tr><td>Since 5 years, …</td><td>For five years, … / Over the past five years, …</td></tr>
<tr><td>Technology is useful, it saves time.</td><td>Technology is useful, as it saves time. / …useful; it saves time. (pas de virgule seule entre deux phrases)</td></tr>
<tr><td>In the other hand</td><td>On the other hand</td></tr>
<tr><td>Actually, many people work online. (= aujourd'hui)</td><td>Currently / Nowadays, many people work online.</td></tr></table>`
      },
      {
        h: "La checklist de relecture (3–5 min)",
        body: `<ol><li>Chaque partie de la consigne est-elle traitée ?</li>
<li>La position est-elle identique dans l'intro et la conclusion ?</li>
<li><strong>-s</strong> : pluriels et 3e personne (<em>he works</em>).</li>
<li><strong>Articles</strong> : a/an/the/rien.</li>
<li><strong>Temps</strong> : present perfect vs past simple.</li>
<li><strong>Virgules</strong> : pas deux phrases reliées par une simple virgule.</li>
<li>Lettre : formule finale assortie à l'ouverture.</li></ol>
<p>Astuce : relis en cherchant <strong>un seul type d'erreur à la fois</strong>. C'est plus efficace que de tout relire d'un coup.</p>`
      }
    ],
    keyPoints: [
      "20 min pour la lettre, 40 pour l'essai, dont 5 de plan et 4 de relecture.",
      "Moins de mots que le minimum = pénalité.",
      "Une position stable, pas d'idée nouvelle en conclusion, pas de phrases apprises par cœur.",
      "Pièges francophones : the + généralité, informations, permit to, I am agree, since 5 years, comma splice.",
      "Relis en chassant un type d'erreur à la fois."
    ],
    quiz: [
      {
        q: "Quelle phrase est correcte ?",
        options: ["I am agree with this idea.", "I agree with this idea.", "I am agreed with this idea."],
        answer: 1,
        explain: "« agree » est un verbe : I agree. « I am agree » est un calque du français."
      },
      {
        q: "Quelle phrase est correcte ?",
        options: ["A technology change our lives.", "The technology changes our lives.", "Technology is changing our lives."],
        answer: 2,
        explain: "Pour parler de la technologie en général, pas d'article. Et le verbe s'accorde : technology is / changes."
      },
      {
        q: "Ta conclusion introduit un nouvel argument fort. Bonne idée ?",
        options: [
          "Oui, ça impressionne",
          "Non, la conclusion doit résumer et réaffirmer la position",
          "Seulement en discussion essay"
        ],
        answer: 1,
        explain: "Un nouvel argument en conclusion nuit à la cohérence ; il aurait dû être développé dans le corps."
      }
    ]
  },
  {
    id: "sp-parts",
    module: "speaking",
    title: "Speaking : les 3 parties et l'art d'étendre ses réponses",
    minutes: 14,
    summary: "Savoir ce que chaque partie attend, et transformer une réponse courte en réponse de niveau 7.",
    sections: [
      {
        h: "Les 3 parties en détail",
        body: `<table><tr><th>Partie</th><th>Durée</th><th>Format</th><th>Longueur idéale de réponse</th></tr>
<tr><td>Part 1</td><td>4–5 min</td><td>Questions personnelles sur 2–3 thèmes</td><td>2–4 phrases (15–25 secondes)</td></tr>
<tr><td>Part 2</td><td>3–4 min</td><td>Carte-sujet, 1 min de préparation, 1–2 min de monologue</td><td>Parler jusqu'à ce que l'examinateur t'arrête (2 min)</td></tr>
<tr><td>Part 3</td><td>4–5 min</td><td>Discussion abstraite liée au thème de la Part 2</td><td>4–6 phrases (30–45 secondes)</td></tr></table>
<p>L'examinateur suit un script : il peut t'interrompre en Part 1 pour passer à la question suivante. Ce n'est pas un signe négatif, c'est le timing.</p>`
      },
      {
        h: "Le problème des réponses trop courtes",
        body: `<p><em>Examiner: Do you like cooking?<br>Candidate: Yes, I do.</em></p>
<p>Cette réponse est correcte mais ne montre <strong>rien</strong> : ni vocabulaire, ni grammaire, ni fluidité. L'examinateur ne peut pas te donner 7 s'il n'a rien entendu.</p>
<p>À l'inverse, une réponse de 2 minutes en Part 1 est trop longue : tu perds le fil et tu fais plus d'erreurs.</p>`
      },
      {
        h: "La formule : réponse + raison + exemple / détail",
        body: `<p><strong>A</strong>nswer → <strong>R</strong>eason → <strong>E</strong>xample (ou détail, contraste, futur).</p>
<p><em>Examiner: Do you like cooking?</em></p>
<p><em>Candidate: Yes, I really enjoy it, <strong>especially at the weekend when I'm not in a rush</strong>. <strong>I find it quite relaxing</strong> after a long week at work. <strong>For example, last Sunday I made a big pot of peanut soup for my family</strong>, which is a traditional dish where I'm from.</em></p>
<p>Autres façons d'étendre :</p>
<ul><li><strong>Contraste passé/présent :</strong> <em>When I was a child I hated vegetables, but these days I eat them every day.</em></li>
<li><strong>Nuance :</strong> <em>It depends — on weekdays I usually…, whereas on Sundays…</em></li>
<li><strong>Futur :</strong> <em>Actually, I'm hoping to take a proper cooking course next year.</em></li></ul>`
      },
      {
        h: "Exemple de Part 1 transformée",
        body: `<p><em>Examiner: Where do you live?</em></p>
<p>Band 5 : <em>I live in Lomé. It is a big city.</em></p>
<p>Band 7–8 : <em>I live in Lomé, the capital of Togo, in a fairly quiet neighbourhood not far from the coast. I've been there for about six years now, and what I like most is that I can walk to the beach in the evening. The downside is that the traffic can be pretty chaotic during rush hour.</em></p>
<p>Ce qui change : détails précis, present perfect (<em>I've been there for</em>), structure <em>what I like most is</em>, vocabulaire naturel (<em>the downside, rush hour</em>).</p>`
      }
    ],
    keyPoints: [
      "Part 1 : 2–4 phrases ; Part 2 : 2 minutes ; Part 3 : réponses de 30–45 secondes.",
      "Une réponse trop courte ne montre aucune compétence.",
      "Formule ARE : Answer, Reason, Example/Detail.",
      "Étends avec contraste passé/présent, nuance ou projet futur.",
      "Être interrompu en Part 1 est normal."
    ],
    quiz: [
      {
        q: "'Do you enjoy reading?' Meilleure réponse pour 7+ ?",
        options: [
          "Yes, I do, I like reading.",
          "Yes, quite a lot, mainly crime novels, because they help me switch off after work. I usually read for half an hour before bed.",
          "Yes."
        ],
        answer: 1,
        explain: "Réponse + précision + raison + habitude : environ 20 secondes, riche et naturel."
      },
      {
        q: "Combien de temps dois-tu parler en Part 2 ?",
        options: ["30 secondes", "Jusqu'à 2 minutes, l'examinateur t'arrête", "5 minutes"],
        answer: 1,
        explain: "Vise les 2 minutes complètes. S'arrêter à 1 minute montre un manque de développement."
      },
      {
        q: "L'examinateur te coupe en Part 1 au milieu d'une phrase. Cela signifie…",
        options: ["Qu'il doit suivre son timing", "Que tu as échoué", "Que ta réponse était mauvaise"],
        answer: 0,
        explain: "La Part 1 est minutée. Une interruption est normale et ne reflète pas ta note."
      }
    ]
  },
  {
    id: "sp-part2",
    module: "speaking",
    title: "Speaking Part 2 : la méthode des notes en 1 minute",
    minutes: 14,
    summary: "Utiliser la minute de préparation pour construire un plan qui te fait parler 2 minutes sans blanc.",
    sections: [
      {
        h: "La carte-sujet",
        body: `<p>Exemple de carte :</p>
<p><em>Describe a time when you helped someone.<br>You should say:<br>– who you helped<br>– what the situation was<br>– how you helped<br>and explain how you felt about helping this person.</em></p>
<p>Les 3 premiers points sont des faits ; le dernier (« and explain… ») est souvent le plus riche : sentiments, raisons, réflexion. Garde-lui <strong>du temps</strong>.</p>`
      },
      {
        h: "La minute de préparation : notes en mots-clés",
        body: `<p>N'écris pas de phrases : tu n'auras pas le temps et tu lirais ensuite. Écris <strong>des mots-clés</strong> pour chaque point, plus du vocabulaire précis.</p>
<table><tr><th>Point</th><th>Notes (exemple)</th></tr>
<tr><td>who</td><td>neighbour, Mrs A., 70s, lives alone</td></tr>
<tr><td>situation</td><td>last rainy season, flood, ground floor, power cut</td></tr>
<tr><td>how</td><td>moved furniture upstairs, called her son, stayed 2 nights</td></tr>
<tr><td>feelings</td><td>exhausted but proud, closer relationship, community spirit</td></tr></table>
<p>Ajoute 2–3 expressions que tu veux placer : <em>lend a hand, out of the blue, it really put things into perspective</em>.</p>`
      },
      {
        h: "Structure du monologue",
        body: `<ol><li><strong>Introduction (10 sec)</strong> : <em>I'd like to talk about a time when I helped my elderly neighbour during a flood last year.</em></li>
<li><strong>Points 1–3 (60–70 sec)</strong> : raconte au passé, avec des détails visuels et des chiffres.</li>
<li><strong>Le « explain » (30–40 sec)</strong> : sentiments, ce que tu as appris, pourquoi c'était important.</li>
<li><strong>Si tu as encore du temps</strong> : compare avec aujourd'hui, ou dis si tu le referais.</li></ol>
<p>Phrases de transition naturelles : <em>As for how I helped… / What made it memorable was… / Looking back, I think… / The reason this has stayed with me is…</em></p>`
      },
      {
        h: "Si tu n'as rien à dire sur le sujet",
        body: `<p>Le sujet est <em>Describe a famous person you admire</em> et tu ne vois personne ? Deux solutions :</p>
<ul><li><strong>Adapter</strong> : une personne connue localement (un musicien togolais, un entrepreneur de ta ville) est parfaitement acceptable.</li>
<li><strong>Inventer</strong> : l'examinateur évalue ton anglais, pas la vérité. Une histoire inventée mais détaillée vaut mieux qu'une vraie histoire de 40 secondes.</li></ul>
<p>Ne dis jamais <em>I don't know anything about this</em> : choisis vite et lance-toi.</p>`
      },
      {
        h: "Les temps verbaux en Part 2",
        body: `<p>La Part 2 est une excellente occasion de montrer ta grammaire :</p>
<ul><li>Past simple pour les événements : <em>I went, she called</em>.</li>
<li>Past continuous pour le contexte : <em>It was raining heavily when…</em></li>
<li>Past perfect pour un événement antérieur : <em>The water had already reached the kitchen by the time I arrived.</em></li>
<li>Present perfect pour le lien avec aujourd'hui : <em>Since then, we've become good friends.</em></li>
<li>Conditionnel 3 pour la réflexion : <em>If I hadn't been at home that day, she would have been completely alone.</em></li></ul>`
      }
    ],
    keyPoints: [
      "Pendant la minute : mots-clés seulement, un bloc par point de la carte.",
      "Réserve 30–40 secondes pour le point « explain ».",
      "Structure : intro courte, faits détaillés, réflexion, extension si besoin.",
      "Tu peux adapter ou inventer ; l'important est de parler 2 minutes avec précision.",
      "Montre plusieurs temps : past simple, continuous, perfect, conditionnel 3."
    ],
    quiz: [
      {
        q: "Pendant la minute de préparation, il vaut mieux…",
        options: ["Écrire un texte complet", "Noter des mots-clés pour chaque point", "Ne rien écrire"],
        answer: 1,
        explain: "Des mots-clés te guident sans te pousser à lire un texte."
      },
      {
        q: "Tu as fini les 4 points en 1 min 20. Que fais-tu ?",
        options: [
          "Je demande une nouvelle carte",
          "Je m'arrête",
          "J'étends : comparaison avec aujourd'hui, ce que j'ai appris, si je le referais"
        ],
        answer: 2,
        explain: "Continue jusqu'à ce que l'examinateur t'arrête : ajoute réflexion et comparaison."
      },
      {
        q: "Quelle phrase utilise un conditionnel 3 correct ?",
        options: [
          "If I hadn't helped her, she would have been alone.",
          "If I haven't helped her, she would be alone.",
          "If I didn't help her, she will be alone."
        ],
        answer: 0,
        explain: "Conditionnel 3 : If + past perfect, would have + participe passé."
      }
    ]
  },
  {
    id: "sp-part3",
    module: "speaking",
    title: "Speaking Part 3 : discuter d'idées abstraites",
    minutes: 15,
    summary: "Passer de l'expérience personnelle aux idées générales, comparer, spéculer et nuancer.",
    sections: [
      {
        h: "Ce qui change en Part 3",
        body: `<p>En Part 1 et 2, on parle de <strong>toi</strong>. En Part 3, on parle de <strong>la société, des gens en général, du futur</strong>.</p>
<p>Part 2 : <em>Describe a time when you helped someone.</em><br>Part 3 : <em>Why are some people more willing to help strangers than others? Do you think people today are less helpful than in the past?</em></p>
<p>Les questions demandent d'<strong>expliquer, comparer, évaluer, prédire</strong>. C'est la partie qui distingue le plus le 6 du 7–8.</p>`
      },
      {
        h: "Structure d'une réponse Part 3",
        body: `<p><strong>Position → Raison → Exemple → Nuance / conclusion.</strong></p>
<p><em>Examiner: Do you think people today are less helpful than in the past?</em></p>
<p><em>Candidate: <strong>I'd say not necessarily less helpful, but helpful in different ways.</strong> In the past, people tended to live in the same village all their lives, so they knew their neighbours well and helping each other was simply part of daily life. <strong>These days</strong>, in big cities, many people don't even know who lives next door. <strong>Having said that</strong>, I think technology has created new forms of help — <strong>for instance</strong>, crowdfunding sites where strangers donate money for someone's medical bills. <strong>So on balance</strong>, I'd argue that helpfulness hasn't disappeared; it's just moved online to some extent.</em></p>`
      },
      {
        h: "Les outils de la discussion abstraite",
        body: `<table><tr><th>Fonction</th><th>Expressions</th></tr>
<tr><td>Généraliser</td><td>Generally speaking, … / By and large, … / People tend to…</td></tr>
<tr><td>Comparer</td><td>Compared with my parents' generation, … / whereas / Unlike in the past, …</td></tr>
<tr><td>Spéculer sur le futur</td><td>I imagine that… / It's quite likely that… / In the long run, … / I wouldn't be surprised if…</td></tr>
<tr><td>Nuancer</td><td>Having said that, … / It depends to some extent on… / That's true up to a point, but…</td></tr>
<tr><td>Parler de différents groupes</td><td>For older people, …, while younger people… / In rural areas, … / From the government's point of view, …</td></tr></table>`
      },
      {
        h: "Quand la question est difficile",
        body: `<p>Tu n'as jamais réfléchi à la question ? C'est normal, et c'est voulu. Gagne quelques secondes naturellement :</p>
<ul><li><em>That's an interesting question — I've never really thought about it, but I suppose…</em></li>
<li><em>Well, it's hard to say for sure, but I'd guess that…</em></li>
<li><em>There are probably several reasons for that. The main one, I think, is…</em></li></ul>
<p>Tu peux aussi demander une clarification : <em>Sorry, do you mean in my country or in general?</em> C'est tout à fait acceptable.</p>
<p>À éviter : <em>I don't know.</em> suivi d'un silence. Même une idée simple bien développée vaut mieux.</p>`
      }
    ],
    keyPoints: [
      "Part 3 = idées générales : société, comparaisons, futur.",
      "Structure : position, raison, exemple, nuance.",
      "Utilise des expressions de généralisation, comparaison, spéculation et nuance.",
      "Pour gagner du temps : That's an interesting question… / It's hard to say, but…",
      "Tu peux demander une clarification ; évite le silence après « I don't know »."
    ],
    quiz: [
      {
        q: "Question Part 3 : 'Why do some people prefer to shop online?' Quelle ouverture est la meilleure ?",
        options: [
          "I shop online every week.",
          "I think the main reason is convenience — people can compare prices without leaving home.",
          "Online."
        ],
        answer: 1,
        explain: "La Part 3 demande une réponse générale (people), avec une raison et une explication."
      },
      {
        q: "Quelle expression sert à nuancer ?",
        options: ["In my country", "Firstly", "Having said that"],
        answer: 2,
        explain: "« Having said that » introduit une nuance ou une restriction à ce qui précède."
      },
      {
        q: "Tu ne comprends pas si la question porte sur ton pays ou le monde. Tu peux…",
        options: ["Demander : Do you mean in my country or in general?", "Répondre au hasard", "Rester silencieux"],
        answer: 0,
        explain: "Demander une clarification est naturel et n'est pas pénalisé."
      }
    ]
  },
  {
    id: "sp-criteria",
    module: "speaking",
    title: "Speaking : les 4 critères et comment rattraper une erreur",
    minutes: 15,
    summary: "Comprendre FC, LR, GRA et Pronunciation, et savoir se corriger sans perdre sa fluidité.",
    sections: [
      {
        h: "Fluency & Coherence (FC)",
        body: `<p>« Parles-tu de façon continue, logique, sans effort excessif ? »</p>
<ul><li><strong>6 :</strong> tu parles longuement, mais avec des répétitions, des hésitations et des auto-corrections fréquentes ; les connecteurs sont parfois mal choisis.</li>
<li><strong>7 :</strong> tu parles longuement sans effort visible ; quelques hésitations liées à la langue, mais tu utilises des connecteurs et marqueurs de discours variés.</li>
<li><strong>8 :</strong> tu parles avec aisance ; les hésitations portent sur les idées, rarement sur la langue. Développement cohérent et pertinent.</li></ul>
<p>Outils naturels : <em>Well, Actually, I mean, The thing is, As I said, On top of that</em>.</p>`
      },
      {
        h: "Lexical Resource (LR) et Grammar (GRA)",
        body: `<p><strong>LR :</strong></p>
<ul><li><strong>6 :</strong> vocabulaire suffisant pour discuter, sens clair malgré des imprécisions ; tu paraphrases en général avec succès.</li>
<li><strong>7 :</strong> vocabulaire flexible sur des sujets variés ; quelques mots moins courants et expressions idiomatiques, avec une conscience des collocations.</li>
<li><strong>8 :</strong> vocabulaire large et précis ; expressions idiomatiques bien utilisées, rares maladresses.</li></ul>
<p><strong>GRA :</strong></p>
<ul><li><strong>6 :</strong> mélange de structures simples et complexes, mais avec une flexibilité limitée ; erreurs fréquentes dans les phrases complexes.</li>
<li><strong>7 :</strong> structures complexes utilisées avec une certaine flexibilité ; beaucoup de phrases sans erreur.</li>
<li><strong>8 :</strong> large éventail de structures ; la majorité des phrases sont sans erreur.</li></ul>`
      },
      {
        h: "Pronunciation (P) : spécial francophones",
        body: `<p>On ne te demande pas un accent britannique. On évalue si tu es <strong>facile à comprendre</strong> et si tu utilises l'accent tonique et l'intonation.</p>
<ul><li><strong>Accent de mot :</strong> le français accentue la fin ; l'anglais non. <em>DEvelop</em> ✘ → <em>deVElop</em> ✔ ; <em>PHOtograph</em>, <em>phoTOgraphy</em>, <em>photoGRAphic</em>.</li>
<li><strong>Le « h »</strong> se prononce : <em>hotel, happy, hospital</em>. Et ne l'ajoute pas devant <em>eat, arm</em> !</li>
<li><strong>« th »</strong> : <em>think, three</em> (langue entre les dents) ; <em>this, the</em> (voisé).</li>
<li><strong>Voyelles courtes/longues :</strong> <em>ship/sheep, live/leave, full/fool</em>.</li>
<li><strong>Le -ed final :</strong> <em>worked</em> = « workt » (1 syllabe), pas « wor-ked ».</li>
<li><strong>Accent de phrase :</strong> accentue les mots importants : <em>I DIDN'T say SHE took it.</em></li></ul>`
      },
      {
        h: "Rattraper une erreur sans casser la fluidité",
        body: `<p>Tout le monde fait des erreurs, même à 8. Ce qui compte : <strong>corriger vite, puis continuer</strong>.</p>
<ul><li>Auto-correction rapide : <em>Last year I go — I went to Accra for work.</em> Une correction rapide montre ton contrôle grammatical.</li>
<li>Mot oublié → <strong>paraphrase</strong> : <em>I can't think of the word, but it's the thing you use to… / it's a kind of…</em> Exemple : oubli de « ladder » → <em>the thing with steps that you climb to reach a high shelf</em>.</li>
<li>Perdu dans ta phrase → recommence proprement : <em>Let me put that another way.</em></li>
<li>Question non comprise → <em>Could you repeat the question, please?</em> ou <em>What do you mean by "sustainable" here?</em> (en Part 3 l'examinateur peut reformuler ; en Part 1, il répète seulement).</li></ul>
<p>Ne corrige pas <strong>chaque</strong> petite erreur : trop d'auto-corrections nuisent à la fluidité (FC 6).</p>`
      }
    ],
    keyPoints: [
      "4 critères à poids égal : FC, LR, GRA, Pronunciation.",
      "FC 7 = parler longuement sans effort, avec des marqueurs de discours variés.",
      "Pronunciation : intelligibilité, accent de mot, h, th, -ed ; pas besoin d'accent britannique.",
      "Erreur → corrige vite et continue ; mot oublié → paraphrase.",
      "Trop d'auto-corrections font baisser la fluidité."
    ],
    quiz: [
      {
        q: "Tu as oublié le mot 'wardrobe'. Que dis-tu ?",
        options: [
          "Silence jusqu'à ce que le mot revienne",
          "It's the big piece of furniture where you hang your clothes.",
          "Je dis le mot en français"
        ],
        answer: 1,
        explain: "La paraphrase montre ta flexibilité lexicale et préserve la fluidité."
      },
      {
        q: "Comment se prononce 'walked' ?",
        options: ["walk-id", "walk-ed (2 syllabes)", "walkt (1 syllabe)"],
        answer: 2,
        explain: "Après un son sourd comme /k/, -ed se prononce /t/ en une seule syllabe."
      },
      {
        q: "Où est l'accent dans 'develop' ?",
        options: ["de-VE-lop", "de-ve-LOP", "DE-ve-lop"],
        answer: 0,
        explain: "deVElop : accent sur la 2e syllabe. Le réflexe francophone d'accentuer la fin est à éviter."
      },
      {
        q: "Faut-il avoir un accent britannique pour 8 en Pronunciation ?",
        options: ["Oui", "Non, il faut être facilement compréhensible et maîtriser accent tonique et intonation"],
        answer: 1,
        explain: "Un accent togolais est parfaitement acceptable s'il ne gêne pas la compréhension."
      }
    ]
  },
  {
    id: "st-plan",
    module: "strategy",
    title: "Plan d'étude 6–8 semaines pour viser 7.5+",
    minutes: 12,
    summary: "Un programme réaliste, semaine par semaine, pour progresser de B1–B2 vers un 7.5 en GT.",
    sections: [
      {
        h: "Principes du plan",
        body: `<ul><li><strong>Régularité :</strong> 60–90 minutes par jour valent mieux que 6 heures le dimanche.</li>
<li><strong>Diagnostic d'abord :</strong> un test complet en semaine 1 pour savoir où tu perds des points.</li>
<li><strong>Priorité au plus faible :</strong> pour la plupart des francophones, le Writing et la précision en Listening/Reading sont les leviers.</li>
<li><strong>Feedback :</strong> écrire sans se corriger ne fait pas progresser. Compare chaque texte à un modèle et note tes erreurs.</li></ul>`
      },
      {
        h: "Le programme semaine par semaine",
        body: `<table><tr><th>Semaine</th><th>Objectif</th><th>Activités clés</th></tr>
<tr><td>1</td><td>Diagnostic + format</td><td>Test complet chronométré ; leçons d'introduction ; démarrer le carnet d'erreurs</td></tr>
<tr><td>2</td><td>Listening & Reading : techniques</td><td>1 partie de Listening et 1 section de Reading par jour ; TFNG ; orthographe ; 15 mots de vocabulaire/jour</td></tr>
<tr><td>3</td><td>Writing Task 1</td><td>3 lettres (formelle, semi-formelle, informelle) ; formules d'ouverture et de clôture ; grammaire : articles, indénombrables</td></tr>
<tr><td>4</td><td>Writing Task 2</td><td>Un essai tous les 2 jours, 1 type différent à chaque fois ; PEEL ; collocations par thème</td></tr>
<tr><td>5</td><td>Speaking</td><td>S'enregistrer chaque jour : Part 1 (5 questions), 1 carte Part 2, 3 questions Part 3 ; réécouter et noter les erreurs</td></tr>
<tr><td>6</td><td>Tests complets</td><td>2 tests complets en conditions réelles ; analyse détaillée des erreurs</td></tr>
<tr><td>7–8 (option)</td><td>Consolidation</td><td>Travail ciblé sur les 3 erreurs les plus fréquentes ; 1 test complet par semaine ; révision espacée du vocabulaire</td></tr></table>`
      },
      {
        h: "Une journée type (90 minutes)",
        body: `<ul><li><strong>15 min</strong> : révision du vocabulaire et du carnet d'erreurs (répétition espacée).</li>
<li><strong>30 min</strong> : une partie de Listening ou une section de Reading chronométrée + correction.</li>
<li><strong>30 min</strong> : Writing (une lettre ou la moitié d'un essai) ou Speaking (enregistrement).</li>
<li><strong>15 min</strong> : un point de grammaire avec exercices.</li></ul>
<p>Le week-end : un test plus long ou deux essais complets.</p>`
      },
      {
        h: "Immersion utile au quotidien",
        body: `<ul><li>Écouter des podcasts en anglais britannique ou australien pendant les trajets (pour s'habituer aux accents).</li>
<li>Lire chaque jour un article de presse généraliste en anglais et relever 3 collocations.</li>
<li>Penser en anglais : décrire mentalement ce que tu fais (<em>I'm queuing at the bank because…</em>).</li>
<li>Changer la langue de ton téléphone en anglais.</li></ul>`
      }
    ],
    keyPoints: [
      "60–90 minutes par jour, régulièrement.",
      "Commencer par un diagnostic complet chronométré.",
      "Une semaine par grand bloc : L/R, lettre, essai, Speaking, puis tests complets.",
      "Toujours corriger et noter ses erreurs ; écrire sans feedback ne suffit pas.",
      "Immersion quotidienne : podcasts, articles, pensée en anglais."
    ],
    quiz: [
      {
        q: "Que faire en semaine 1 ?",
        options: ["Écrire 10 essais", "Apprendre 500 mots", "Passer un test complet chronométré pour diagnostiquer"],
        answer: 2,
        explain: "Le diagnostic montre où tu perds des points, pour cibler ton travail."
      },
      {
        q: "Quelle méthode est la plus efficace ?",
        options: ["6 heures le dimanche", "75 minutes chaque jour", "Seulement la veille de l'examen"],
        answer: 1,
        explain: "La régularité et la répétition espacée ancrent les apprentissages."
      },
      {
        q: "Tu écris un essai par jour mais ne le compares jamais à un modèle. Problème ?",
        options: ["Aucun", "Sans feedback, tu répètes les mêmes erreurs"],
        answer: 1,
        explain: "La progression vient de l'analyse des erreurs, pas seulement de la quantité."
      }
    ]
  },
  {
    id: "st-examday",
    module: "strategy",
    title: "La checklist du jour de l'examen",
    minutes: 8,
    summary: "Tout ce qu'il faut préparer et faire le jour J pour ne perdre aucun point à cause du stress ou de l'organisation.",
    sections: [
      {
        h: "La veille",
        body: `<ul><li>Prépare ta <strong>pièce d'identité</strong> : la même que celle utilisée à l'inscription (passeport en général). Sans elle, tu ne passes pas.</li>
<li>Vérifie l'adresse, l'heure de convocation et le trajet (prévois une marge d'au moins 30 minutes).</li>
<li>Pas de révision intensive : relis seulement ton carnet d'erreurs et tes formules de lettres.</li>
<li>Dors au moins 7 heures.</li></ul>`
      },
      {
        h: "Le matin",
        body: `<ul><li>Prends un vrai petit-déjeuner : l'épreuve écrite dure près de 3 heures sans pause.</li>
<li>Bois de l'eau, mais modérément.</li>
<li>Échauffe ton anglais : écoute 10 minutes d'un podcast en anglais dans les transports, lis un court article.</li>
<li>Laisse téléphone et objets personnels au vestiaire : ils sont interdits dans la salle. Une bouteille d'eau transparente sans étiquette est souvent autorisée.</li></ul>`
      },
      {
        h: "Pendant les épreuves",
        body: `<table><tr><th>Épreuve</th><th>À retenir</th></tr>
<tr><td>Listening</td><td>Lis les questions avant chaque partie ; respecte la limite de mots ; majuscules ; aucune case vide.</td></tr>
<tr><td>Reading</td><td>Montre en vue ; 90 secondes max par question ; réponses directement sur la feuille ; tout rempli à 55 min.</td></tr>
<tr><td>Writing</td><td>Commence par la tâche choisie à l'entraînement ; plan de 5 min ; compte tes mots ; relecture ciblée.</td></tr>
<tr><td>Speaking</td><td>Souris, parle à voix claire ; développe tes réponses ; utilise la minute de Part 2 ; demande une clarification si besoin.</td></tr></table>`
      },
      {
        h: "Gérer le stress",
        body: `<ul><li>Respiration 4-4-4 : inspire 4 secondes, bloque 4, expire 4, avant chaque épreuve.</li>
<li>Une partie ratée n'est pas un examen raté : 30/40 en Listening donne encore 7. Passe à la suite.</li>
<li>En Speaking, l'examinateur n'est pas ton ennemi : il veut t'entendre parler. Considère-le comme un interlocuteur curieux.</li></ul>`
      }
    ],
    keyPoints: [
      "Pièce d'identité identique à l'inscription ; arrivée avec 30 minutes de marge.",
      "Pas de révision intense la veille ; sommeil et petit-déjeuner.",
      "Échauffe ton anglais le matin.",
      "Applique les règles de chaque épreuve : limites de mots, aucune case vide, plan, développement.",
      "Une partie difficile ne ruine pas l'examen : passe à la suite."
    ],
    quiz: [
      {
        q: "La veille de l'examen, le plus utile est…",
        options: ["Apprendre 100 nouveaux mots", "Faire 3 tests complets", "Relire son carnet d'erreurs et bien dormir"],
        answer: 2,
        explain: "La veille, on consolide et on se repose ; la fatigue coûte plus de points qu'elle n'en rapporte."
      },
      {
        q: "Tu penses avoir raté la Part 3 du Listening. Que faire ?",
        options: ["Te concentrer à 100 % sur la Part 4", "Abandonner", "Y repenser pendant la Part 4"],
        answer: 0,
        explain: "Chaque partie est indépendante. Penser à la précédente te fait rater la suivante."
      },
      {
        q: "Quel document dois-tu apporter ?",
        options: ["N'importe quelle pièce d'identité", "La même pièce d'identité qu'à l'inscription", "Aucun"],
        answer: 1,
        explain: "Le centre vérifie que l'identité correspond à l'inscription, généralement le passeport."
      }
    ]
  },
  {
    id: "st-mistakes",
    module: "strategy",
    title: "Apprendre de ses erreurs : carnet d'erreurs et répétition espacée",
    minutes: 12,
    summary: "Transformer chaque erreur en progrès durable grâce à un carnet structuré et des révisions espacées.",
    sections: [
      {
        h: "Pourquoi un carnet d'erreurs ?",
        body: `<p>À ton niveau, tu ne fais pas des centaines d'erreurs différentes : tu fais <strong>les mêmes 10–15 erreurs</strong>, encore et encore. Les identifier, c'est déjà les corriger à moitié.</p>
<p>Un candidat qui supprime ses 5 erreurs les plus fréquentes gagne souvent un demi-band en Writing et en Speaking.</p>`
      },
      {
        h: "Comment le tenir",
        body: `<p>Pour chaque erreur, note 5 éléments :</p>
<table><tr><th>Date</th><th>Épreuve</th><th>Erreur</th><th>Correction</th><th>Type / règle</th></tr>
<tr><td>12/03</td><td>Writing</td><td>She give me many advices.</td><td>She gave me a lot of advice.</td><td>Indénombrable + passé</td></tr>
<tr><td>12/03</td><td>Reading</td><td>FALSE au lieu de NOT GIVEN</td><td>Le texte ne disait rien sur le prix</td><td>Ne pas déduire</td></tr>
<tr><td>14/03</td><td>Listening</td><td>accomodation</td><td>accommodation</td><td>Orthographe : 2 c, 2 m</td></tr></table>
<p>Chaque semaine, compte les <strong>types</strong> d'erreurs. Les 3 types les plus fréquents deviennent ta priorité de la semaine suivante.</p>`
      },
      {
        h: "La répétition espacée",
        body: `<p>Notre mémoire oublie vite, sauf si on revoit l'information <strong>juste avant de l'oublier</strong>. Les intervalles s'allongent à chaque révision réussie :</p>
<p><strong>Jour 1 → jour 2 → jour 4 → jour 8 → jour 16 → jour 32</strong></p>
<ul><li>Si tu te souviens facilement : l'intervalle double.</li>
<li>Si tu as oublié : retour à 1 jour.</li></ul>
<p>Cette application utilise ce principe pour le vocabulaire : réponds honnêtement quand tu révises, sinon le système ne peut pas t'aider.</p>`
      },
      {
        h: "Méthode Feynman pour les erreurs tenaces",
        body: `<p>Si une erreur revient malgré tout, applique la méthode Feynman :</p>
<ol><li>Explique la règle <strong>à voix haute, avec des mots simples</strong>, comme à un enfant de 12 ans.</li>
<li>Repère le moment où ton explication devient floue : c'est là que tu ne comprends pas vraiment.</li>
<li>Retourne à la leçon de grammaire, puis réexplique.</li>
<li>Crée 3 phrases personnelles correctes avec la règle.</li></ol>
<p>Exemple : « On dit <em>I have lived here for six years</em> parce que l'action a commencé dans le passé et continue maintenant ; le français utilise le présent, l'anglais le present perfect. »</p>`
      }
    ],
    keyPoints: [
      "Tu répètes surtout les mêmes 10–15 erreurs : identifie-les.",
      "Carnet : date, épreuve, erreur, correction, type de règle.",
      "Chaque semaine, cible les 3 types d'erreurs les plus fréquents.",
      "Répétition espacée : 1, 2, 4, 8, 16, 32 jours.",
      "Méthode Feynman : expliquer simplement la règle pour révéler ce qu'on ne comprend pas."
    ],
    quiz: [
      {
        q: "Qu'est-ce qui rend un carnet d'erreurs efficace ?",
        options: [
          "Le relire une fois à la fin",
          "Noter seulement la bonne réponse",
          "Noter l'erreur, la correction ET le type de règle"
        ],
        answer: 2,
        explain: "Le type de règle permet de regrouper les erreurs et de voir les tendances."
      },
      {
        q: "Tu as oublié un mot lors d'une révision. Selon la répétition espacée…",
        options: ["Tu reviens à un intervalle court (1 jour)", "Tu supprimes le mot", "L'intervalle double quand même"],
        answer: 0,
        explain: "Un oubli signifie que la mémoire n'est pas consolidée : on raccourcit l'intervalle."
      },
      {
        q: "Dans la méthode Feynman, que révèle une explication qui devient floue ?",
        options: ["Que la règle est fausse", "Le point précis que tu ne comprends pas encore", "Qu'il faut abandonner"],
        answer: 1,
        explain: "Le flou montre la lacune exacte à combler."
      }
    ]
  }
];
