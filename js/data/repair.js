// Sentence repair & band upgrade — IELTS GT Coach. Original content.
export default {
  repair: [
    // ---------- Articles ----------
    {
      id: "r-001",
      task: "task1",
      error: "articles",
      grammar: "g-03",
      wrong: "My sister is engineer, so she could help you with the plans for your house.",
      right: ["My sister is an engineer, so she could help you with the plans for your house."],
      tip: "Devant un métier au singulier, l'anglais exige « a/an » : « she is an engineer ». Le français dit « elle est ingénieure » sans article, d'où l'oubli."
    },
    {
      id: "r-002",
      task: "task1",
      error: "articles",
      grammar: "g-03",
      wrong: "The hotel was in a quiet street, but there was no lift and our room was on fifth floor.",
      right: ["The hotel was in a quiet street, but there was no lift and our room was on the fifth floor."],
      tip: "Avec un nombre ordinal (first, second, fifth…), on met « the » : « on the fifth floor ». Ici, c'est le français qui a raison aussi : « au cinquième étage »."
    },
    {
      id: "r-003",
      task: "task2",
      error: "articles",
      grammar: "g-03",
      wrong: "The life in big cities is becoming more expensive every year.",
      right: ["Life in big cities is becoming more expensive every year."],
      tip: "Pour une idée générale, l'anglais n'utilise pas d'article : « life », pas « the life ». Le français dit « la vie », ce qui pousse à ajouter « the »."
    },
    {
      id: "r-004",
      task: "task2",
      error: "articles",
      grammar: "g-03",
      wrong: "Many young people feel that the society expects too much from them.",
      right: ["Many young people feel that society expects too much from them."],
      tip: "« Society » au sens général se passe d'article, comme « nature » ou « education ». « La société » ne se traduit pas mot à mot."
    },
    {
      id: "r-005",
      task: "task2",
      error: "articles",
      grammar: "g-03",
      wrong: "The technology has completely changed the way families communicate.",
      right: ["Technology has completely changed the way families communicate."],
      tip: "Les noms abstraits pris dans un sens général (technology, money, pollution) n'ont pas d'article. On garde « the » seulement pour une technologie précise déjà mentionnée."
    },
    {
      id: "r-006",
      task: "task2",
      error: "articles",
      grammar: "g-03",
      wrong: "Governments should invest more money in the public transport.",
      right: ["Governments should invest more money in public transport."],
      tip: "« Public transport » en général : pas d'article. Le réflexe « les transports publics » → « the public transport » est typique des francophones."
    },
    {
      id: "r-007",
      task: "task2",
      error: "articles",
      grammar: "g-03",
      wrong: "Children who learn a musical instrument often do better at the school.",
      right: ["Children who learn a musical instrument often do better at school."],
      tip: "« At school », « in hospital », « at work » : pas d'article quand on parle de l'activité, pas du bâtiment. « Do better at school » = réussir mieux en classe."
    },
    // ---------- Uncountable nouns ----------
    {
      id: "r-008",
      task: "task1",
      error: "uncountable",
      grammar: "g-04",
      wrong: "I would be grateful if you could send me some informations about your evening classes.",
      right: ["I would be grateful if you could send me some information about your evening classes."],
      tip: "« Information » est indénombrable : jamais de -s. Pour compter, on dit « a piece of information » ou « some details »."
    },
    {
      id: "r-009",
      task: "task1",
      error: "uncountable",
      grammar: "g-04",
      wrong: "We need to order some furnitures for the new office before the end of the month.",
      right: ["We need to order some furniture for the new office before the end of the month."],
      tip: "« Furniture » est indénombrable (= « des meubles »). Pour un seul meuble : « a piece of furniture »."
    },
    {
      id: "r-010",
      task: "task1",
      error: "uncountable",
      grammar: "g-04",
      wrong: "Could you give me an advice on which course would suit me best?",
      right: [
        "Could you give me some advice on which course would suit me best?",
        "Could you give me a piece of advice on which course would suit me best?",
        "Could you give me advice on which course would suit me best?"
      ],
      tip: "« Advice » est indénombrable : pas de « an », pas de -s. On dit « some advice » ou « a piece of advice » (« un conseil »)."
    },
    {
      id: "r-011",
      task: "task2",
      error: "uncountable",
      grammar: "g-04",
      wrong: "Thanks to the internet, students can access a huge amount of knowledges.",
      right: ["Thanks to the internet, students can access a huge amount of knowledge."],
      tip: "« Knowledge » est toujours singulier et indénombrable, même quand le français dit « des connaissances »."
    },
    {
      id: "r-012",
      task: "task2",
      error: "uncountable",
      grammar: "g-04",
      wrong: "Working from home could reduce the traffics in city centres.",
      right: ["Working from home could reduce the traffic in city centres."],
      tip: "« Traffic » (la circulation) est indénombrable : pas de -s. Pour parler des embouteillages, on peut dire « traffic jams »."
    },
    {
      id: "r-013",
      task: "task2",
      error: "uncountable",
      grammar: "g-04",
      wrong: "Many parents spend little time with their children because they have too many works.",
      right: ["Many parents spend little time with their children because they have too much work."],
      tip: "« Work » (le travail) est indénombrable : « too much work », pas « too many works ». « Works » au pluriel signifie « œuvres » ou « travaux de chantier »."
    },
    // ---------- Tenses ----------
    {
      id: "r-014",
      task: "task1",
      error: "tense",
      grammar: "g-02",
      wrong: "I am living in this neighbourhood since 2015, and the streets have never been so dirty.",
      right: [
        "I have lived in this neighbourhood since 2015, and the streets have never been so dirty.",
        "I have been living in this neighbourhood since 2015, and the streets have never been so dirty.",
        "I've lived in this neighbourhood since 2015, and the streets have never been so dirty.",
        "I've been living in this neighbourhood since 2015, and the streets have never been so dirty."
      ],
      tip: "« J'habite ici depuis 2015 » se dit au present perfect : « I have lived / have been living ». Avec « since » ou « for », le présent simple ou continu est impossible."
    },
    {
      id: "r-015",
      task: "task1",
      error: "tense",
      grammar: "g-01",
      wrong: "I have bought this washing machine from your store on 3 March.",
      right: ["I bought this washing machine from your store on 3 March."],
      tip: "Date précise (« on 3 March ») = past simple. Le passé composé français « j'ai acheté » pousse à tort vers « I have bought »."
    },
    {
      id: "r-016",
      task: "task1",
      error: "tense",
      grammar: "g-02",
      wrong: "I didn't see you since your wedding, so I really hope you can come.",
      right: [
        "I haven't seen you since your wedding, so I really hope you can come.",
        "I have not seen you since your wedding, so I really hope you can come."
      ],
      tip: "« Since » relie le passé au présent : on utilise le present perfect, « I haven't seen you since… ». Le past simple ne marche pas avec « since » dans la proposition principale."
    },
    {
      id: "r-017",
      task: "task2",
      error: "tense",
      grammar: "g-02",
      wrong: "Since the 1990s, the number of cars in many African cities increased dramatically.",
      right: ["Since the 1990s, the number of cars in many African cities has increased dramatically."],
      tip: "Une évolution qui dure jusqu'à aujourd'hui (« since the 1990s ») demande le present perfect : « has increased »."
    },
    {
      id: "r-018",
      task: "task2",
      error: "tense",
      grammar: "g-02",
      wrong: "A lot of young people have left rural areas ten years ago to find work in the capital.",
      right: ["A lot of young people left rural areas ten years ago to find work in the capital."],
      tip: "« Ago » situe l'action à un moment terminé : toujours le past simple. « Have left … ago » est impossible en anglais."
    },
    {
      id: "r-019",
      task: "task1",
      error: "tense",
      grammar: "g-01",
      wrong: "The parcel I ordered two weeks ago still didn't arrive.",
      right: [
        "The parcel I ordered two weeks ago still hasn't arrived.",
        "The parcel I ordered two weeks ago has still not arrived.",
        "The parcel I ordered two weeks ago still has not arrived."
      ],
      tip: "Le colis n'est toujours pas là maintenant : situation liée au présent, donc present perfect (« still hasn't arrived »)."
    },
    {
      id: "r-020",
      task: "task2",
      error: "tense",
      grammar: "g-02",
      wrong: "Online shopping is growing very quickly since the pandemic.",
      right: [
        "Online shopping has been growing very quickly since the pandemic.",
        "Online shopping has grown very quickly since the pandemic."
      ],
      tip: "« Depuis la pandémie » + présent en français devient present perfect (continu) en anglais : « has been growing »."
    },
    {
      id: "r-021",
      task: "task1",
      error: "tense",
      grammar: "g-19",
      wrong: "Your assistant told me that the parcel will arrive the next day, but it did not.",
      right: ["Your assistant told me that the parcel would arrive the next day, but it did not."],
      tip: "Au discours rapporté après « told me », « will » devient « would », surtout quand la prédiction s'est révélée fausse."
    },
    {
      id: "r-022",
      task: "task1",
      error: "tense",
      grammar: "g-18",
      wrong: "I use to walk to work, but now I take the bus.",
      right: ["I used to walk to work, but now I take the bus."],
      tip: "Pour une habitude passée, la forme est « used to » + base verbale. « I use to » n'existe pas à l'affirmatif."
    },
    // ---------- Subject–verb agreement ----------
    {
      id: "r-023",
      task: "task2",
      error: "agreement",
      grammar: "g-14",
      wrong: "The number of students who study abroad have risen sharply.",
      right: ["The number of students who study abroad has risen sharply."],
      tip: "Le sujet est « the number » (singulier), pas « students » : le verbe est donc « has risen ». Attention, « a number of students » prend en revanche un pluriel."
    },
    {
      id: "r-024",
      task: "task2",
      error: "agreement",
      grammar: "g-14",
      wrong: "Everyone need access to clean water and basic healthcare.",
      right: ["Everyone needs access to clean water and basic healthcare."],
      tip: "« Everyone », « everybody », « nobody » sont singuliers : le verbe prend un -s au présent. Ce -s s'oublie facilement car il ne s'entend pas en français."
    },
    {
      id: "r-025",
      task: "task1",
      error: "agreement",
      grammar: "g-14",
      wrong: "The noise from the building site start at six o'clock every morning.",
      right: ["The noise from the building site starts at six o'clock every morning."],
      tip: "Le sujet est « the noise » (singulier), même si « site » est plus proche du verbe : « starts »."
    },
    {
      id: "r-026",
      task: "task2",
      error: "agreement",
      grammar: "g-14",
      wrong: "One of the main reasons for traffic jams are the lack of reliable public transport.",
      right: ["One of the main reasons for traffic jams is the lack of reliable public transport."],
      tip: "Avec « one of the … », le sujet réel est « one » : verbe au singulier, « is »."
    },
    {
      id: "r-027",
      task: "task2",
      error: "agreement",
      grammar: null,
      wrong: "There are differents ways to reduce stress at work.",
      right: ["There are different ways to reduce stress at work."],
      tip: "En anglais, l'adjectif est invariable : jamais de -s, même devant un nom pluriel. « Different ways », pas « differents ways »."
    },
    {
      id: "r-028",
      task: "task2",
      error: "agreement",
      grammar: "g-14",
      wrong: "Each of these solutions have advantages and disadvantages.",
      right: ["Each of these solutions has advantages and disadvantages."],
      tip: "« Each » est singulier, même suivi de « of + pluriel » : « each of these solutions has »."
    },
    {
      id: "r-029",
      task: "task2",
      error: "agreement",
      grammar: "g-14",
      wrong: "Most people in my country does not own a car.",
      right: [
        "Most people in my country do not own a car.",
        "Most people in my country don't own a car."
      ],
      tip: "« People » est pluriel, donc « do not », pas « does not ». « In my country » ne change rien à l'accord."
    },
    // ---------- Special plurals ----------
    {
      id: "r-030",
      task: "task1",
      error: "plural",
      grammar: "g-22",
      wrong: "My two childrens are really looking forward to meeting your family.",
      right: ["My two children are really looking forward to meeting your family."],
      tip: "« Children » est déjà le pluriel de « child » : on n'ajoute pas de -s."
    },
    {
      id: "r-031",
      task: "task1",
      error: "plural",
      grammar: "g-22",
      wrong: "The police has not contacted me since I reported the theft.",
      right: [
        "The police have not contacted me since I reported the theft.",
        "The police haven't contacted me since I reported the theft."
      ],
      tip: "« The police » est toujours pluriel en anglais : « the police have », alors que le français dit « la police a »."
    },
    {
      id: "r-032",
      task: "task2",
      error: "plural",
      grammar: "g-22",
      wrong: "The news about climate change are often frightening for young people.",
      right: ["The news about climate change is often frightening for young people."],
      tip: "« News » se termine par -s mais est singulier et indénombrable : « the news is ». Le français « les nouvelles » trompe."
    },
    // ---------- Prepositions & verb patterns ----------
    {
      id: "r-033",
      task: "task2",
      error: "preposition",
      grammar: null,
      wrong: "A child's success at school depends of the support of the family.",
      right: ["A child's success at school depends on the support of the family."],
      tip: "On dit « depend on », jamais « depend of ». Le « dépendre de » français est la source de l'erreur."
    },
    {
      id: "r-034",
      task: "task1",
      error: "preposition",
      grammar: "g-16",
      wrong: "I will arrive to Accra on Friday morning.",
      right: ["I will arrive in Accra on Friday morning."],
      tip: "« Arrive in » pour une ville ou un pays, « arrive at » pour un lieu précis (gare, hôtel). Jamais « arrive to »."
    },
    {
      id: "r-035",
      task: "task1",
      error: "preposition",
      grammar: "g-16",
      wrong: "The interview will take place in Monday 14 June at 10 a.m.",
      right: ["The interview will take place on Monday 14 June at 10 a.m."],
      tip: "« On » devant un jour ou une date, « in » devant un mois ou une année, « at » devant une heure."
    },
    {
      id: "r-036",
      task: "task2",
      error: "preposition",
      grammar: "g-16",
      wrong: "In many countries, most shops are closed in Sundays, which is inconvenient for workers.",
      right: [
        "In many countries, most shops are closed on Sundays, which is inconvenient for workers.",
        "In many countries, most shops are closed on Sunday, which is inconvenient for workers."
      ],
      tip: "Devant un jour de la semaine, on utilise toujours « on » : « on Sundays » (le dimanche, en général). « In » est réservé aux mois, années et saisons."
    },
    {
      id: "r-037",
      task: "task2",
      error: "preposition",
      grammar: null,
      wrong: "Employers are responsible of the safety of their staff.",
      right: ["Employers are responsible for the safety of their staff."],
      tip: "« Responsible for » : la préposition est « for », pas « of » comme dans « responsable de »."
    },
    {
      id: "r-038",
      task: "task1",
      error: "preposition",
      grammar: null,
      wrong: "I would like to discuss about the possibility of working from home on Fridays.",
      right: ["I would like to discuss the possibility of working from home on Fridays."],
      tip: "« Discuss » est suivi directement de son complément : « discuss something ». Le « discuter de » français ajoute un « about » de trop."
    },
    {
      id: "r-039",
      task: "task1",
      error: "preposition",
      grammar: null,
      wrong: "Could you explain me why my order was cancelled?",
      right: [
        "Could you explain to me why my order was cancelled?",
        "Could you explain why my order was cancelled?"
      ],
      tip: "« Explain » ne prend pas de complément de personne direct : « explain something to someone » ou simplement « explain why… »."
    },
    // ---------- say / tell ----------
    {
      id: "r-040",
      task: "task2",
      error: "collocation",
      grammar: "g-06",
      wrong: "Teachers should say students why the rules are important.",
      right: ["Teachers should tell students why the rules are important."],
      tip: "« Tell » est suivi de la personne (« tell students »), « say » non (« say that… »). Le français utilise « dire » dans les deux cas."
    },
    {
      id: "r-041",
      task: "task1",
      error: "collocation",
      grammar: "g-06",
      wrong: "My manager told that I could take two days off in March.",
      right: [
        "My manager told me that I could take two days off in March.",
        "My manager said that I could take two days off in March."
      ],
      tip: "« Tell » a besoin d'un complément de personne (« told me that… »). Sans personne, on utilise « said that… »."
    },
    // ---------- make / do ----------
    {
      id: "r-042",
      task: "task1",
      error: "collocation",
      grammar: "g-05",
      wrong: "We are going to make a party for Kofi's thirtieth birthday.",
      right: [
        "We are going to have a party for Kofi's thirtieth birthday.",
        "We are going to throw a party for Kofi's thirtieth birthday.",
        "We are going to hold a party for Kofi's thirtieth birthday."
      ],
      tip: "On « have / throw / hold a party », on ne la « make » pas. « Faire une fête » ne se traduit pas avec « make »."
    },
    {
      id: "r-043",
      task: "task2",
      error: "collocation",
      grammar: "g-05",
      wrong: "Governments should do more efforts to protect forests.",
      right: [
        "Governments should make more effort to protect forests.",
        "Governments should make more efforts to protect forests.",
        "Governments should make a greater effort to protect forests."
      ],
      tip: "La collocation est « make an effort » : « faire des efforts » se dit avec « make », pas « do »."
    },
    {
      id: "r-044",
      task: "task2",
      error: "collocation",
      grammar: "g-05",
      wrong: "Many teenagers do mistakes when they manage money for the first time.",
      right: ["Many teenagers make mistakes when they manage money for the first time."],
      tip: "On dit toujours « make a mistake ». « Do » s'utilise plutôt pour les tâches (« do homework, do the shopping »)."
    },
    {
      id: "r-045",
      task: "task2",
      error: "collocation",
      grammar: "g-05",
      wrong: "Regular exercise does a big difference to mental health.",
      right: ["Regular exercise makes a big difference to mental health."],
      tip: "« Make a difference » est une collocation fixe. « Faire une différence » pousse vers « do », à tort."
    },
    // ---------- False friends ----------
    {
      id: "r-046",
      task: "task1",
      error: "false-friend",
      grammar: "g-07",
      wrong: "Our actual landlord refuses to repair the roof, so we are looking for a new flat.",
      right: [
        "Our current landlord refuses to repair the roof, so we are looking for a new flat.",
        "Our present landlord refuses to repair the roof, so we are looking for a new flat."
      ],
      tip: "« Actual » veut dire « réel, véritable », pas « actuel ». Pour « actuel », dis « current » ou « present » ; de même « actually » = « en fait », pas « actuellement »."
    },
    {
      id: "r-047",
      task: "task1",
      error: "false-friend",
      grammar: "g-07",
      wrong: "I assisted to a conference on digital marketing last week and found it very useful.",
      right: ["I attended a conference on digital marketing last week and found it very useful."],
      tip: "« Assister à » une réunion se dit « attend » (sans préposition). « Assist » signifie « aider »."
    },
    {
      id: "r-048",
      task: "task1",
      error: "false-friend",
      grammar: "g-07",
      wrong: "I would like to know if I could eventually change the date of my booking.",
      right: ["I would like to know if I could possibly change the date of my booking."],
      tip: "« Eventually » signifie « finalement, au bout du compte », pas « éventuellement ». Pour une possibilité, utilise « possibly » ou « if necessary »."
    },
    {
      id: "r-049",
      task: "task1",
      error: "false-friend",
      grammar: "g-07",
      wrong: "I would like to propose you to join us for dinner on Saturday.",
      right: ["I would like to invite you to join us for dinner on Saturday."],
      tip: "« Proposer à quelqu'un de venir » = « invite someone to ». « Propose » ne se construit pas avec « someone to do » (et évoque souvent une demande en mariage)."
    },
    {
      id: "r-050",
      task: "task2",
      error: "false-friend",
      grammar: "g-07",
      wrong: "Children are very sensible to advertising, especially on television.",
      right: [
        "Children are very sensitive to advertising, especially on television.",
        "Children are very susceptible to advertising, especially on television."
      ],
      tip: "« Sensible » en anglais = « raisonnable ». « Sensible » au sens français se dit « sensitive »."
    },
    {
      id: "r-051",
      task: "task2",
      error: "false-friend",
      grammar: "g-07",
      wrong: "Teachers should control students' homework more regularly.",
      right: ["Teachers should check students' homework more regularly."],
      tip: "« Contrôler » au sens de vérifier se dit « check ». « Control » signifie « maîtriser, diriger »."
    },
    {
      id: "r-052",
      task: "task2",
      error: "false-friend",
      grammar: "g-07",
      wrong: "Public transport in my city is not very performant.",
      right: [
        "Public transport in my city is not very efficient.",
        "Public transport in my city is not very effective."
      ],
      tip: "« Performant » n'existe pas en anglais. Selon le sens : « efficient », « effective » ou « reliable »."
    },
    {
      id: "r-053",
      task: "task2",
      error: "false-friend",
      grammar: "g-07",
      wrong: "Many students do a stage in a company before they graduate.",
      right: [
        "Many students do an internship in a company before they graduate.",
        "Many students do a work placement in a company before they graduate."
      ],
      tip: "Un « stage » en entreprise se dit « internship » ou « work placement ». « Stage » en anglais = la scène ou une étape."
    },
    {
      id: "r-054",
      task: "task1",
      error: "false-friend",
      grammar: "g-07",
      wrong: "I bought this dictionary in your library last week, but several pages are missing.",
      right: [
        "I bought this dictionary in your bookshop last week, but several pages are missing.",
        "I bought this dictionary in your bookstore last week, but several pages are missing."
      ],
      tip: "« Library » = bibliothèque (on emprunte). « Librairie » (on achète) se dit « bookshop »."
    },
    // ---------- Word order ----------
    {
      id: "r-055",
      task: "task1",
      error: "word-order",
      grammar: "g-15",
      wrong: "I visit regularly your shop in the city centre.",
      right: [
        "I regularly visit your shop in the city centre.",
        "I visit your shop in the city centre regularly."
      ],
      tip: "En anglais, on ne place jamais un adverbe entre le verbe et son complément d'objet. Mets-le avant le verbe ou en fin de phrase."
    },
    {
      id: "r-056",
      task: "task2",
      error: "word-order",
      grammar: "g-15",
      wrong: "People who work from home can often organise better their time.",
      right: ["People who work from home can often organise their time better."],
      tip: "« Better » se place après le complément : « organise their time better ». Le calque « organiser mieux leur temps » sépare à tort le verbe de son objet."
    },
    {
      id: "r-057",
      task: "task1",
      error: "word-order",
      grammar: "g-15",
      wrong: "Could you tell me what time does the course start?",
      right: ["Could you tell me what time the course starts?"],
      tip: "Dans une question indirecte (après « Could you tell me… »), on garde l'ordre sujet + verbe, sans « do/does »."
    },
    {
      id: "r-058",
      task: "task2",
      error: "word-order",
      grammar: "g-15",
      wrong: "Young people check always their phones during meals.",
      right: ["Young people always check their phones during meals."],
      tip: "Les adverbes de fréquence (always, often, never) se placent avant le verbe principal, pas après comme en français."
    },
    // ---------- Register ----------
    {
      id: "r-059",
      task: "task1",
      error: "register",
      grammar: null,
      wrong: "Hi Mrs Owusu,",
      right: ["Dear Mrs Owusu,"],
      tip: "Dans une lettre formelle ou semi-formelle, on commence par « Dear » + nom. « Hi » est réservé aux lettres à des amis."
    },
    {
      id: "r-060",
      task: "task1",
      error: "register",
      grammar: null,
      wrong: "I'm writing to complain about the delay in delivering my order.",
      right: ["I am writing to complain about the delay in delivering my order."],
      tip: "Les contractions (I'm, don't, can't) sont à éviter dans une lettre formelle. Écris les formes complètes."
    },
    {
      id: "r-061",
      task: "task1",
      error: "register",
      grammar: null,
      wrong: "I wanna know whether the price includes breakfast.",
      right: ["I would like to know whether the price includes breakfast."],
      tip: "« Wanna » est de l'oral très familier, à bannir à l'écrit. Dans une demande, « I would like to know » est poli et naturel."
    },
    {
      id: "r-062",
      task: "task1",
      error: "register",
      grammar: null,
      wrong: "Can't wait to see you next month! Yours faithfully, Selom",
      right: [
        "Can't wait to see you next month! Best wishes, Selom",
        "Can't wait to see you next month! Love, Selom",
        "Can't wait to see you next month! Take care, Selom",
        "Can't wait to see you next month! All the best, Selom"
      ],
      tip: "« Yours faithfully » est réservé aux lettres formelles à un destinataire inconnu. À un ami, termine par « Best wishes », « Love » ou « Take care »."
    },
    {
      id: "r-063",
      task: "task2",
      error: "register",
      grammar: null,
      wrong: "Kids nowadays spend too much time in front of screens.",
      right: ["Children nowadays spend too much time in front of screens."],
      tip: "« Kids » est familier : dans un essai, préfère « children » ou « young people »."
    },
    {
      id: "r-064",
      task: "task2",
      error: "register",
      grammar: null,
      wrong: "Governments can't solve this problem on their own.",
      right: ["Governments cannot solve this problem on their own."],
      tip: "Pas de contractions dans un essai IELTS : « cannot », « do not », « it is ». C'est un détail facile qui améliore le registre."
    },
    // ---------- Punctuation & capitals ----------
    {
      id: "r-065",
      task: "task1",
      error: "punctuation",
      grammar: "g-21",
      wrong: "Could you let me know when the next course starts ?",
      right: ["Could you let me know when the next course starts?"],
      tip: "En anglais, pas d'espace avant « ? », « ! », « : » ou « ; ». C'est une habitude typographique française."
    },
    {
      id: "r-066",
      task: "task2",
      error: "punctuation",
      grammar: "g-21",
      wrong: "Technology makes life easier, however it can also make people lazy.",
      right: [
        "Technology makes life easier; however, it can also make people lazy.",
        "Technology makes life easier. However, it can also make people lazy."
      ],
      tip: "« However » ne relie pas deux phrases avec une simple virgule : mets un point-virgule ou un point avant, et une virgule après."
    },
    {
      id: "r-067",
      task: "task2",
      error: "punctuation",
      grammar: "g-21",
      wrong: "Many people move to cities, they hope to find better jobs there.",
      right: [
        "Many people move to cities because they hope to find better jobs there.",
        "Many people move to cities. They hope to find better jobs there.",
        "Many people move to cities; they hope to find better jobs there.",
        "Many people move to cities, as they hope to find better jobs there."
      ],
      tip: "Deux phrases complètes ne peuvent pas être collées par une virgule (« comma splice »). Utilise un point, un point-virgule ou un mot de liaison."
    },
    {
      id: "r-068",
      task: "task1",
      error: "punctuation",
      grammar: "g-10",
      wrong: "My manager, who has worked with me for five years will be happy to give you a reference.",
      right: ["My manager, who has worked with me for five years, will be happy to give you a reference."],
      tip: "Une relative non déterminative (information en plus) s'ouvre et se ferme par une virgule. Ici, la seconde virgule manque avant « will »."
    },
    {
      id: "r-069",
      task: "task1",
      error: "spelling",
      grammar: null,
      wrong: "I am available on monday and wednesday afternoons.",
      right: ["I am available on Monday and Wednesday afternoons."],
      tip: "Les jours et les mois prennent une majuscule en anglais (Monday, June), contrairement au français."
    },
    {
      id: "r-070",
      task: "task2",
      error: "spelling",
      grammar: null,
      wrong: "Many french-speaking students find English spelling difficult.",
      right: ["Many French-speaking students find English spelling difficult."],
      tip: "Les nationalités et les langues prennent toujours une majuscule en anglais, même comme adjectifs : « French », « Togolese »."
    },
    // ---------- Linkers ----------
    {
      id: "r-071",
      task: "task2",
      error: "linker",
      grammar: null,
      wrong: "In the other hand, living in the countryside can be lonely.",
      right: ["On the other hand, living in the countryside can be lonely."],
      tip: "L'expression est « on the other hand » (avec « on »). « In the other hand » est un calque de « d'un autre côté »."
    },
    {
      id: "r-072",
      task: "task2",
      error: "linker",
      grammar: "g-17",
      wrong: "Despite it is expensive, public transport is better for the environment.",
      right: [
        "Although it is expensive, public transport is better for the environment.",
        "Despite being expensive, public transport is better for the environment.",
        "Despite the fact that it is expensive, public transport is better for the environment."
      ],
      tip: "« Despite » est suivi d'un nom ou d'un -ing, jamais d'une phrase avec sujet + verbe. Avec une phrase complète, utilise « although »."
    },
    {
      id: "r-073",
      task: "task2",
      error: "linker",
      grammar: "g-17",
      wrong: "Although people know smoking is harmful, but many continue to smoke.",
      right: [
        "Although people know smoking is harmful, many continue to smoke.",
        "People know smoking is harmful, but many continue to smoke."
      ],
      tip: "« Although » et « but » ne s'utilisent pas ensemble dans la même phrase : un seul connecteur de contraste suffit."
    },
    // ---------- Comparison ----------
    {
      id: "r-074",
      task: "task2",
      error: "comparison",
      grammar: "g-13",
      wrong: "Cycling to work is more easy than most people think.",
      right: ["Cycling to work is easier than most people think."],
      tip: "Les adjectifs courts (et ceux en -y) prennent -er : « easier », pas « more easy »."
    },
    {
      id: "r-075",
      task: "task2",
      error: "comparison",
      grammar: "g-13",
      wrong: "Online courses are often more cheaper than traditional ones.",
      right: ["Online courses are often cheaper than traditional ones."],
      tip: "On utilise soit « -er », soit « more », jamais les deux : « cheaper », pas « more cheaper »."
    },
    {
      id: "r-076",
      task: "task1",
      error: "comparison",
      grammar: "g-13",
      wrong: "It was the worse meal I have ever eaten in a restaurant.",
      right: ["It was the worst meal I have ever eaten in a restaurant."],
      tip: "Après « the » et avec « ever », il faut le superlatif : bad → worse → the worst."
    },
    // ---------- Gerund / infinitive ----------
    {
      id: "r-077",
      task: "task1",
      error: "gerund-infinitive",
      grammar: "g-08",
      wrong: "I look forward to hear from you.",
      right: ["I look forward to hearing from you."],
      tip: "Dans « look forward to », « to » est une préposition : il est suivi de -ing. C'est l'erreur de fin de lettre la plus fréquente."
    },
    {
      id: "r-078",
      task: "task2",
      error: "gerund-infinitive",
      grammar: "g-08",
      wrong: "Many people avoid to use public transport because it is unreliable.",
      right: ["Many people avoid using public transport because it is unreliable."],
      tip: "« Avoid » est toujours suivi de -ing, comme « enjoy », « finish » ou « consider »."
    },
    {
      id: "r-079",
      task: "task2",
      error: "gerund-infinitive",
      grammar: "g-08",
      wrong: "Children should be encouraged reading for pleasure.",
      right: ["Children should be encouraged to read for pleasure."],
      tip: "« Encourage someone to do something » : après « encourage », on utilise l'infinitif avec « to »."
    },
    {
      id: "r-080",
      task: "task2",
      error: "gerund-infinitive",
      grammar: "g-18",
      wrong: "Many older people are not used to use smartphones.",
      right: ["Many older people are not used to using smartphones."],
      tip: "« Be used to » (être habitué à) est suivi d'un nom ou d'un -ing, car « to » est ici une préposition."
    },
    // ---------- Conditionals ----------
    {
      id: "r-081",
      task: "task2",
      error: "conditional",
      grammar: "g-09",
      wrong: "If governments would invest more in trains, fewer people would drive.",
      right: ["If governments invested more in trains, fewer people would drive."],
      tip: "Pas de « would » après « if » : on met le prétérit dans la condition (« if they invested »), « would » seulement dans la conséquence."
    },
    {
      id: "r-082",
      task: "task1",
      error: "conditional",
      grammar: "g-09",
      wrong: "If you will need any further information, please do not hesitate to contact me.",
      right: ["If you need any further information, please do not hesitate to contact me."],
      tip: "Après « if », on utilise le présent même pour parler du futur : « if you need », pas « if you will need »."
    },
    // ---------- Relative clauses ----------
    {
      id: "r-083",
      task: "task2",
      error: "relative",
      grammar: "g-10",
      wrong: "People which live near factories often suffer from breathing problems.",
      right: [
        "People who live near factories often suffer from breathing problems.",
        "People that live near factories often suffer from breathing problems."
      ],
      tip: "« Which » est pour les choses, « who » (ou « that ») pour les personnes."
    },
    {
      id: "r-084",
      task: "task1",
      error: "relative",
      grammar: "g-10",
      wrong: "The flat that I rented it last year had a leaking roof.",
      right: [
        "The flat that I rented last year had a leaking roof.",
        "The flat I rented last year had a leaking roof."
      ],
      tip: "Dans une relative, le pronom « that » remplace déjà le complément : on ne répète pas « it »."
    },
    // ---------- Passive ----------
    {
      id: "r-085",
      task: "task1",
      error: "passive",
      grammar: "g-11",
      wrong: "My order was deliver to the wrong address.",
      right: ["My order was delivered to the wrong address."],
      tip: "Le passif se forme avec « be » + participe passé : « was delivered ». Le -ed est souvent oublié car il s'entend peu."
    },
    {
      id: "r-086",
      task: "task2",
      error: "passive",
      grammar: "g-11",
      wrong: "A new motorway is building near the city at the moment.",
      right: ["A new motorway is being built near the city at the moment."],
      tip: "L'autoroute ne construit rien : elle est construite. Au présent continu passif, on dit « is being built »."
    },
    // ---------- Word form ----------
    {
      id: "r-087",
      task: "task2",
      error: "word-form",
      grammar: null,
      wrong: "Smoking is extremely harmful to the healthy of young people.",
      right: ["Smoking is extremely harmful to the health of young people."],
      tip: "« Healthy » est un adjectif (en bonne santé). Après « the … of », il faut le nom : « health »."
    },
    {
      id: "r-088",
      task: "task1",
      error: "word-form",
      grammar: null,
      wrong: "I was very disappointing with the room.",
      right: ["I was very disappointed with the room."],
      tip: "« Disappointed » décrit ce que tu ressens, « disappointing » décrit ce qui déçoit. La chambre est « disappointing », toi tu es « disappointed »."
    },
    {
      id: "r-089",
      task: "task2",
      error: "word-form",
      grammar: null,
      wrong: "Unemployment is a serious economical problem in many countries.",
      right: ["Unemployment is a serious economic problem in many countries."],
      tip: "« Economic » = qui concerne l'économie. « Economical » = qui consomme peu, bon marché (« an economical car »)."
    },
    {
      id: "r-090",
      task: "task2",
      error: "word-form",
      grammar: null,
      wrong: "Children who grow up in a stable home tend to be more confidence.",
      right: ["Children who grow up in a stable home tend to be more confident."],
      tip: "Après « be more », il faut un adjectif : « confident ». « Confidence » est le nom (la confiance en soi)."
    }
  ],

  upgrade: [
    // ---------- Task 1: letters ----------
    {
      id: "u-001",
      task: "task1",
      focus: "register",
      band6: "I want you to give me my money back because the blender doesn't work.",
      band8: "As the blender stopped working after only a week, I would like to request a full refund.",
      keys: ["As the blender stopped working", "after only a week", "I would like to request a full refund"],
      why: "« I want you to » sonne comme un ordre ; « I would like to request » est ferme mais poli. On donne aussi la raison en premier avec « As… », ce qui rend la demande plus logique."
    },
    {
      id: "u-002",
      task: "task1",
      focus: "register",
      band6: "Please send me the information quickly because I need it.",
      band8: "I would be grateful if you could send me the details by the end of this week, as I need to make a decision shortly.",
      keys: ["I would be grateful if you could", "by the end of this week", "as I need to make a decision shortly"],
      why: "« I would be grateful if you could » est la formule de demande formelle par excellence. « Quickly » devient un délai précis, et la raison est plus convaincante."
    },
    {
      id: "u-003",
      task: "task1",
      focus: "precision",
      band6: "The room was not good and there were many problems.",
      band8: "The room was poorly cleaned, the air conditioning did not work and the shower had almost no hot water.",
      keys: ["poorly cleaned", "the air conditioning did not work", "almost no hot water"],
      why: "« Not good » et « many problems » ne disent rien. Trois problèmes concrets montrent au correcteur que tu développes vraiment le point demandé (Task Achievement)."
    },
    {
      id: "u-004",
      task: "task1",
      focus: "register",
      band6: "I am writing to inform you that I will get married in August.",
      band8: "I've got some exciting news: I'm getting married in August and I'd love you to be there!",
      keys: ["I've got some exciting news", "I'm getting married", "I'd love you to be there"],
      why: "Dans une lettre à un ami, « I am writing to inform you » est beaucoup trop formel. Les contractions et le ton chaleureux montrent que tu maîtrises le registre informel."
    },
    {
      id: "u-005",
      task: "task1",
      focus: "cohesion",
      band6: "I bought a jacket from your website. The jacket was too small. I sent the jacket back.",
      band8: "I recently ordered a jacket from your website, but it was too small, so I returned it the following day.",
      keys: ["but it was too small", "so I returned it", "the following day"],
      why: "La répétition de « the jacket » est remplacée par « it », et les phrases sont reliées par « but » et « so ». Le texte se lit comme une histoire, pas comme une liste."
    },
    {
      id: "u-006",
      task: "task1",
      focus: "grammar",
      band6: "I was very sorry because I did not come to your presentation.",
      band8: "I am truly sorry for missing your presentation, which I know you had worked hard on.",
      keys: ["I am truly sorry for missing", "which I know you had worked hard on"],
      why: "« Sorry for + -ing » et la relative avec plus-que-parfait montrent une grammaire variée. « Miss » est aussi le verbe exact pour « rater » un événement."
    },
    {
      id: "u-007",
      task: "task1",
      focus: "lexical",
      band6: "I have a lot of experience with customers and I am good with computers.",
      band8: "I have extensive experience in customer service and I am confident using standard office software.",
      keys: ["extensive experience in customer service", "confident using", "standard office software"],
      why: "« A lot of » et « good with computers » sont vagues et familiers. « Extensive experience » et « standard office software » sont les collocations attendues dans une candidature."
    },
    {
      id: "u-008",
      task: "task1",
      focus: "precision",
      band6: "The delivery came late.",
      band8: "The sofa, which was due to arrive on 12 May, was not delivered until 26 May.",
      keys: ["was due to arrive on 12 May", "was not delivered until 26 May"],
      why: "Les dates précises rendent la plainte crédible. « Be due to » et « not … until » sont deux structures naturelles qui remplacent « late »."
    },
    {
      id: "u-009",
      task: "task1",
      focus: "register",
      band6: "Thank you and I wait for your answer.",
      band8: "Thank you for your attention to this matter. I look forward to hearing from you.",
      keys: ["Thank you for your attention to this matter", "I look forward to hearing from you"],
      why: "« I wait for your answer » est un calque de « j'attends votre réponse » et sonne impatient. Les deux formules de clôture band 8 sont standard et polies."
    },
    {
      id: "u-010",
      task: "task1",
      focus: "lexical",
      band6: "Thank you very much for your help when I was sick. It was very nice of you.",
      band8: "I wanted to thank you for looking after the children while I was in hospital; it made a real difference to me.",
      keys: ["looking after the children", "while I was in hospital", "it made a real difference"],
      why: "« Your help » devient une action précise (« looking after the children »), et « very nice » est remplacé par « it made a real difference », plus sincère et naturel."
    },
    {
      id: "u-011",
      task: "task1",
      focus: "grammar",
      band6: "Can you tell me the price? Can you tell me if lunch is included?",
      band8: "Could you let me know how much the course costs and whether lunch is included?",
      keys: ["Could you let me know", "how much the course costs", "whether lunch is included"],
      why: "Deux questions répétitives deviennent une seule question indirecte bien construite (ordre sujet + verbe). « Whether » est plus soutenu que « if »."
    },
    {
      id: "u-012",
      task: "task1",
      focus: "grammar",
      band6: "I worked in a bank for three years. I also worked in a hotel. I learnt to deal with difficult customers.",
      band8: "Having worked in both a bank and a hotel, I have learnt how to deal calmly with difficult customers.",
      keys: ["Having worked in both a bank and a hotel", "how to deal calmly with"],
      why: "La proposition participiale « Having worked… » regroupe trois phrases courtes en une seule. C'est le type de structure complexe qui fait monter la note GRA."
    },
    {
      id: "u-013",
      task: "task1",
      focus: "cohesion",
      band6: "The heating is broken. Also the windows do not close. Also there is damp in the bedroom.",
      band8: "In addition to the broken heating, several windows do not close properly, and there is now damp on the bedroom wall.",
      keys: ["In addition to the broken heating", "do not close properly", "and there is now damp"],
      why: "« Also… Also… » est mécanique. « In addition to + nom » varie les liaisons, et « now » montre que la situation s'aggrave."
    },
    {
      id: "u-014",
      task: "task1",
      focus: "lexical",
      band6: "The staff were not nice to me and did not help.",
      band8: "The staff were dismissive and made no effort to resolve the problem.",
      keys: ["dismissive", "made no effort to resolve the problem"],
      why: "« Not nice » est enfantin. « Dismissive » décrit exactement l'attitude, et « made no effort to resolve » est une collocation précise et formelle."
    },
    {
      id: "u-015",
      task: "task1",
      focus: "precision",
      band6: "We are having a party soon at my house, please come.",
      band8: "We're having a small get-together at my place on Saturday 18th from about 7 p.m., and it would be great if you could make it.",
      keys: ["a small get-together", "on Saturday 18th from about 7 p.m.", "if you could make it"],
      why: "Une invitation doit donner la date et l'heure. « Make it » (pouvoir venir) et « get-together » sont naturels dans une lettre informelle."
    },
    {
      id: "u-016",
      task: "task1",
      focus: "register",
      band6: "Your dog barks all the time and it is very annoying, you must stop it.",
      band8: "I wonder if you are aware that your dog tends to bark for long periods while you are at work.",
      keys: ["I wonder if you are aware that", "tends to bark for long periods", "while you are at work"],
      why: "Avec un voisin, une plainte semi-formelle doit rester diplomatique. « I wonder if you are aware » ouvre le dialogue au lieu d'accuser, et « tends to » adoucit le reproche."
    },
    {
      id: "u-017",
      task: "task1",
      focus: "cohesion",
      band6: "I am sorry I missed the meeting. My son was ill. I had to take him to the doctor.",
      band8: "I apologise for missing yesterday's meeting. Unfortunately, my son fell ill that morning and I had to take him straight to the clinic.",
      keys: ["I apologise for missing yesterday's meeting", "Unfortunately", "that morning", "straight to the clinic"],
      why: "« Unfortunately » et « that morning » relient l'excuse à la cause, et « fell ill » raconte un événement au lieu d'un simple état."
    },
    {
      id: "u-018",
      task: "task1",
      focus: "grammar",
      band6: "First, the bus was late. Second, the driver was rude.",
      band8: "Not only was the bus forty minutes late, but the driver was also rude to several passengers.",
      keys: ["Not only was the bus", "but the driver was also rude"],
      why: "L'inversion « Not only was… but… also » met en valeur l'accumulation des problèmes. Utilisée une seule fois dans une lettre, elle est efficace sans paraître forcée."
    },
    {
      id: "u-019",
      task: "task1",
      focus: "lexical",
      band6: "I really want this job because I like helping people.",
      band8: "I am particularly drawn to this role because it would allow me to support people in my local community.",
      keys: ["I am particularly drawn to this role", "allow me to support people", "local community"],
      why: "« Be drawn to » exprime la motivation avec plus de nuance que « really want », et « support people in my local community » donne un objectif concret."
    },
    {
      id: "u-020",
      task: "task1",
      focus: "precision",
      band6: "I need some days off next month for family reasons.",
      band8: "I would like to request three days' leave from 10 to 12 June to attend my brother's wedding in Kpalimé.",
      keys: ["three days' leave", "from 10 to 12 June", "to attend my brother's wedding"],
      why: "Un responsable a besoin du nombre de jours, des dates et du motif. « Leave » est le mot professionnel pour « congé »."
    },
    // ---------- Task 2: essays ----------
    {
      id: "u-021",
      task: "task2",
      focus: "lexical",
      band6: "Nowadays a lot of young people cannot find a job.",
      band8: "Youth unemployment has become a serious concern in many countries.",
      keys: ["Youth unemployment", "a serious concern"],
      why: "Un nom composé précis (« youth unemployment ») remplace une périphrase, et « nowadays », mot très surutilisé, disparaît au profit du present perfect."
    },
    {
      id: "u-022",
      task: "task2",
      focus: "lexical",
      band6: "Cars make the air very dirty in big cities.",
      band8: "Vehicle emissions are a major cause of poor air quality in large cities.",
      keys: ["Vehicle emissions", "a major cause of", "poor air quality"],
      why: "« Make the air dirty » est familier. « Vehicle emissions » et « poor air quality » sont les termes exacts du sujet environnement."
    },
    {
      id: "u-023",
      task: "task2",
      focus: "grammar",
      band6: "Some people think that children should start school early. Other people disagree.",
      band8: "While some people believe children benefit from starting school early, others argue that young children learn best through play at home.",
      keys: ["While some people believe", "benefit from starting school early", "others argue that"],
      why: "« While » permet d'opposer deux points de vue dans une phrase complexe, et la version band 8 explique vraiment la position adverse au lieu de dire « disagree »."
    },
    {
      id: "u-024",
      task: "task2",
      focus: "cohesion",
      band6: "Working from home saves time. Also it saves money. But people can feel lonely.",
      band8: "Working from home saves both time and money; however, it can also leave people feeling isolated.",
      keys: ["saves both time and money", "; however,", "leave people feeling isolated"],
      why: "« Both… and » fusionne deux avantages, et « however » correctement ponctué marque le contraste. Trois phrases courtes deviennent une idée claire."
    },
    {
      id: "u-025",
      task: "task2",
      focus: "precision",
      band6: "Fast food is bad for people's health.",
      band8: "Regularly eating fast food, which is high in salt, sugar and fat, increases the risk of obesity and heart disease.",
      keys: ["which is high in salt, sugar and fat", "increases the risk of", "obesity and heart disease"],
      why: "« Bad for health » est trop général. On explique pourquoi (sel, sucre, gras) et quelles conséquences, ce qui développe l'argument."
    },
    {
      id: "u-026",
      task: "task2",
      focus: "grammar",
      band6: "Video games make children violent.",
      band8: "There is some evidence that violent video games may make certain children more aggressive, although the link is still debated.",
      keys: ["There is some evidence that", "may make certain children more aggressive", "although the link is still debated"],
      why: "Une affirmation trop catégorique affaiblit l'argument. Les modaux de prudence (« may », « some evidence ») et la concession montrent une pensée nuancée."
    },
    {
      id: "u-027",
      task: "task2",
      focus: "register",
      band6: "Governments have to do something about this problem right now.",
      band8: "Governments need to take urgent action to address this issue.",
      keys: ["take urgent action", "address this issue"],
      why: "« Do something » et « right now » sont oraux. « Take urgent action » et « address this issue » sont les collocations neutres et académiques attendues."
    },
    {
      id: "u-028",
      task: "task2",
      focus: "register",
      band6: "I think it's a really bad idea to ban cars from city centres.",
      band8: "In my view, banning cars from city centres entirely would be counterproductive.",
      keys: ["In my view", "entirely", "would be counterproductive"],
      why: "« Really bad idea » et la contraction sont familiers. « Counterproductive » exprime précisément que la mesure aurait l'effet inverse, et « entirely » nuance la position."
    },
    {
      id: "u-029",
      task: "task2",
      focus: "cohesion",
      band6: "Many people move to cities. This thing causes many problems.",
      band8: "Many people are moving to cities, and this rapid growth puts pressure on housing, schools and transport.",
      keys: ["and this rapid growth", "puts pressure on"],
      why: "« This thing » est un renvoi flou. « This rapid growth » reprend l'idée précédente avec un nom qui la résume : c'est un excellent outil de cohésion."
    },
    {
      id: "u-030",
      task: "task2",
      focus: "lexical",
      band6: "Teachers have a very important job but they don't get much money.",
      band8: "Teachers play a vital role in society, yet they are often poorly paid.",
      keys: ["play a vital role in society", "yet", "poorly paid"],
      why: "« Play a vital role » et « poorly paid » sont des collocations naturelles. « Yet » ajoute un contraste plus élégant que « but »."
    },
    {
      id: "u-031",
      task: "task2",
      focus: "grammar",
      band6: "If people use public transport more, there will be less traffic and less pollution.",
      band8: "The more people use public transport, the less congestion and pollution there will be.",
      keys: ["The more people use public transport", "the less congestion and pollution there will be"],
      why: "La structure « the more…, the less… » exprime une relation proportionnelle de façon compacte. « Congestion » est aussi plus précis que « traffic »."
    },
    {
      id: "u-032",
      task: "task2",
      focus: "precision",
      band6: "Technology has changed education a lot.",
      band8: "Online platforms now allow students in remote areas to attend lectures and access materials that were once available only in cities.",
      keys: ["Online platforms", "students in remote areas", "that were once available only in cities"],
      why: "« Technology » et « a lot » sont vagues. La version band 8 dit quelle technologie, pour qui et quel changement concret."
    },
    {
      id: "u-033",
      task: "task2",
      focus: "cohesion",
      band6: "Some parents work long hours. So they do not have time for their children. So children spend more time alone.",
      band8: "Because many parents work long hours, they have less time for their children, who as a result spend more time alone.",
      keys: ["Because many parents work long hours", "who as a result"],
      why: "La chaîne cause-conséquence est exprimée par « because » puis « as a result » dans une relative, au lieu de répéter « so »."
    },
    {
      id: "u-034",
      task: "task2",
      focus: "lexical",
      band6: "Many old buildings in cities are destroyed to build new things.",
      band8: "Many historic buildings are demolished to make way for modern developments.",
      keys: ["historic buildings", "demolished", "to make way for", "modern developments"],
      why: "« Old » devient « historic » (valeur patrimoniale), « destroyed » devient « demolished », et « new things » est remplacé par un terme d'urbanisme précis."
    },
    {
      id: "u-035",
      task: "task2",
      focus: "grammar",
      band6: "People throw a lot of plastic into the sea every year.",
      band8: "Millions of tonnes of plastic are dumped into the oceans every year.",
      keys: ["Millions of tonnes of plastic", "are dumped into the oceans"],
      why: "Le passif met l'accent sur le problème (le plastique) plutôt que sur un « people » vague. « Dumped » est plus fort et plus juste que « throw »."
    },
    {
      id: "u-036",
      task: "task2",
      focus: "register",
      band6: "Kids today are always on their phones and stuff.",
      band8: "Children today spend a considerable part of their free time on their phones.",
      keys: ["Children", "a considerable part of their free time"],
      why: "« Kids », « always » et « and stuff » relèvent de l'oral. La version band 8 est neutre et évite l'exagération."
    },
    {
      id: "u-037",
      task: "task2",
      focus: "precision",
      band6: "Exercise is good for you in many ways.",
      band8: "Regular exercise strengthens the heart, helps control weight and reduces stress.",
      keys: ["Regular exercise", "strengthens the heart", "helps control weight", "reduces stress"],
      why: "« In many ways » promet des exemples sans les donner. Trois verbes précis présentent trois bénéfices concrets."
    },
    {
      id: "u-038",
      task: "task2",
      focus: "precision",
      band6: "In conclusion, I think both sides have good points but I agree more with the first one.",
      band8: "In conclusion, although both views have some merit, I believe the benefits of studying abroad outweigh the drawbacks.",
      keys: ["although both views have some merit", "outweigh the drawbacks"],
      why: "« The first one » oblige le lecteur à revenir en arrière. La conclusion band 8 nomme clairement la position, et « outweigh the drawbacks » répond directement à la question."
    },
    {
      id: "u-039",
      task: "task2",
      focus: "grammar",
      band6: "There are many students. They study abroad. They often feel homesick in the first months.",
      band8: "Students studying abroad often feel homesick during their first few months.",
      keys: ["Students studying abroad", "during their first few months"],
      why: "Le participe « studying abroad » remplace une relative et deux phrases inutiles. La phrase est plus courte mais plus riche grammaticalement."
    },
    {
      id: "u-040",
      task: "task2",
      focus: "lexical",
      band6: "Big companies should help the environment more.",
      band8: "Large corporations should take greater responsibility for their environmental impact.",
      keys: ["Large corporations", "take greater responsibility for", "environmental impact"],
      why: "« Help the environment » est vague. « Take responsibility for their environmental impact » dit précisément ce qu'on attend des entreprises."
    },
    {
      id: "u-041",
      task: "task2",
      focus: "cohesion",
      band6: "Online learning is flexible. Online learning is cheap. Online learning can be boring.",
      band8: "Online learning is flexible and affordable, but without face-to-face contact it can quickly become demotivating.",
      keys: ["flexible and affordable", "but without face-to-face contact", "demotivating"],
      why: "Le sujet n'est plus répété trois fois : les avantages sont regroupés, puis le contraste est introduit par « but » avec une cause précise."
    },
    {
      id: "u-042",
      task: "task2",
      focus: "register",
      band6: "Lots of people say that money doesn't make you happy, and that's true.",
      band8: "It is widely argued that wealth alone does not guarantee happiness, and I largely agree.",
      keys: ["It is widely argued that", "wealth alone does not guarantee happiness", "I largely agree"],
      why: "« Lots of people say » et les contractions sont familiers. La tournure impersonnelle et « I largely agree » donnent un ton académique et nuancé."
    },
    {
      id: "u-043",
      task: "task2",
      focus: "precision",
      band6: "Traffic is a big problem in my city.",
      band8: "In many African capitals, a ten-kilometre commute can take more than an hour at peak times.",
      keys: ["a ten-kilometre commute", "more than an hour", "at peak times"],
      why: "Au lieu de dire que c'est « a big problem », on montre l'ampleur avec un exemple chiffré. « Commute » et « peak times » sont le vocabulaire exact."
    },
    {
      id: "u-044",
      task: "task2",
      focus: "grammar",
      band6: "Although the city has a lot of parks, people don't use them because they are not safe.",
      band8: "Despite the large number of parks in the city, many residents avoid them, mainly because they feel unsafe.",
      keys: ["Despite the large number of parks", "many residents avoid them", "mainly because they feel unsafe"],
      why: "« Despite + groupe nominal » varie les structures de concession. « Mainly » et « feel unsafe » nuancent la cause au lieu d'affirmer que les parcs sont dangereux."
    },
    {
      id: "u-045",
      task: "task2",
      focus: "lexical",
      band6: "Old people in my country live with their family and the family helps them.",
      band8: "In my country, elderly people usually live with relatives, who take care of them in their old age.",
      keys: ["elderly people", "live with relatives", "take care of them in their old age"],
      why: "« Elderly » est plus respectueux que « old people », et « relatives » évite la répétition de « family ». La relative relie les deux idées."
    },
    {
      id: "u-046",
      task: "task2",
      focus: "cohesion",
      band6: "Some people think university should be free. I think this is a good idea. The reason is that more people can study.",
      band8: "Some people believe university education should be free, a view I share because it would open higher education to talented students from poorer families.",
      keys: ["a view I share", "because it would open higher education to"],
      why: "« A view I share » relie ton opinion à celle présentée sans nouvelle phrase. La raison est aussi plus précise : qui en profiterait et pourquoi."
    },
    {
      id: "u-047",
      task: "task2",
      focus: "register",
      band6: "Honestly, I think that zoos are totally useless nowadays.",
      band8: "I would argue that zoos have largely lost their purpose in the modern world.",
      keys: ["I would argue that", "have largely lost their purpose"],
      why: "« Honestly » et « totally useless » sont émotionnels et absolus. « I would argue » et « largely » présentent une opinion ferme mais mesurée."
    },
    {
      id: "u-048",
      task: "task2",
      focus: "precision",
      band6: "Parents today give their children too many things.",
      band8: "Many parents today buy their children expensive gadgets and clothes, which may make them less appreciative of what they have.",
      keys: ["expensive gadgets and clothes", "which may make them less appreciative of what they have"],
      why: "« Too many things » devient des exemples concrets, et la relative explique la conséquence, ce qui transforme une plainte en argument."
    },
    {
      id: "u-049",
      task: "task2",
      focus: "grammar",
      band6: "Bad management makes employees leave their jobs, not low salaries.",
      band8: "It is often poor management, rather than low pay, that drives employees to leave their jobs.",
      keys: ["It is often poor management", "rather than low pay", "that drives employees to leave"],
      why: "La phrase clivée « It is … that… » met l'accent sur la vraie cause. « Rather than » et « drives employees to » sont naturels et précis."
    },
    {
      id: "u-050",
      task: "task2",
      focus: "cohesion",
      band6: "Tourism brings money. But it also brings problems, for example pollution.",
      band8: "Although tourism generates income, it can also create problems such as pollution and overcrowding.",
      keys: ["Although tourism generates income", "it can also create problems", "such as pollution and overcrowding"],
      why: "« Although » réunit avantage et inconvénient dans une seule phrase équilibrée, et « such as » introduit les exemples de façon fluide."
    }
  ]
};
