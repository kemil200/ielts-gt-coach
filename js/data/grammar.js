// Grammar points — IELTS GT Coach. See docs/CONTENT_SCHEMA.md
export default [
  {
    id: "g-01",
    title: "Present perfect ou past simple ?",
    rule: `<p>Le français utilise souvent le passé composé là où l'anglais distingue deux temps.</p>
<ul><li><strong>Past simple</strong> (<em>I worked</em>) : action terminée à un moment <strong>précis et fini</strong> du passé : <em>yesterday, last year, in 2019, two days ago, when I was a child</em>.</li>
<li><strong>Present perfect</strong> (<em>I have worked</em>) : lien avec le présent, moment <strong>non précisé</strong> ou période <strong>pas terminée</strong> : <em>ever, never, already, yet, recently, so far, this year, since, for</em>.</li></ul>
<p>Test simple : si tu peux répondre à « quand exactement ? » avec une date finie, c'est le past simple.</p>
<p><em>I <strong>visited</strong> Ghana in 2021.</em> (date précise) / <em>I <strong>have visited</strong> Ghana three times.</em> (expérience, sans date)</p>`,
    wrong: "I have finished my degree in 2020.",
    right: "I finished my degree in 2020.",
    explain: "« in 2020 » est un moment fini et précis : on utilise le past simple, jamais le present perfect.",
    drill: [
      {
        q: "I ___ (live) in Lomé since 2018.",
        answer: ["have lived", "'ve lived", "have been living", "'ve been living"],
        hint: "« since » + situation qui continue : present perfect."
      },
      { q: "We ___ (move) to a new flat last March.", answer: ["moved"], hint: "« last March » = moment fini." },
      {
        q: "I ___ (never / visit) a volcano, but I'd love to.",
        answer: ["have never visited", "'ve never visited"],
        hint: "Expérience de vie, sans date : present perfect."
      },
      {
        q: "She ___ (not / reply) to my email yet.",
        answer: ["hasn't replied", "has not replied"],
        hint: "« yet » à la forme négative : present perfect."
      },
      {
        q: "The company ___ (open) its first branch twenty years ago.",
        answer: ["opened"],
        hint: "« ago » exige le past simple."
      },
      {
        q: "Unemployment ___ (fall) steadily over the past five years.",
        answer: ["has fallen", "has been falling"],
        hint: "« over the past five years » = période qui va jusqu'à aujourd'hui."
      }
    ]
  },
  {
    id: "g-02",
    title: "Since, for, ago : exprimer la durée",
    rule: `<p>Le français dit « depuis » pour tout. L'anglais distingue :</p>
<ul><li><strong>for</strong> + <strong>durée</strong> : <em>for three years, for a long time, for six months</em>.</li>
<li><strong>since</strong> + <strong>point de départ</strong> : <em>since 2019, since Monday, since I was ten</em>.</li>
<li><strong>ago</strong> = « il y a », après la durée, avec le <strong>past simple</strong> : <em>I arrived two years ago.</em></li></ul>
<p>Avec for/since pour une situation qui continue, on utilise le <strong>present perfect</strong>, pas le présent : <em>I <strong>have worked</strong> here for five years</em> (et pas <em>I work here since five years</em>).</p>`,
    wrong: "I work in this company since five years.",
    right: "I have worked for this company for five years.",
    explain: "Durée (five years) → for ; situation qui continue → present perfect. Et on travaille « for a company ».",
    drill: [
      { q: "I have been a nurse ___ 2015.", answer: ["since"], hint: "2015 est un point de départ." },
      { q: "She has studied English ___ four years.", answer: ["for"], hint: "Quatre ans est une durée." },
      { q: "We met each other ten years ___.", answer: ["ago"], hint: "« il y a » + past simple." },
      {
        q: "They have been waiting ___ the shop opened.",
        answer: ["since"],
        hint: "Le moment où le magasin a ouvert = point de départ."
      },
      { q: "He hasn't called me ___ ages.", answer: ["for"], hint: "« ages » = une longue durée." },
      { q: "How long ___ you known your manager? (auxiliaire)", answer: ["have"], hint: "How long + present perfect." }
    ]
  },
  {
    id: "g-03",
    title: "Les articles : a, an, the ou rien",
    rule: `<p>Erreur n°1 des francophones : mettre <strong>the</strong> pour parler d'une chose <strong>en général</strong>.</p>
<ul><li><strong>Généralité avec pluriel ou indénombrable</strong> → <strong>pas d'article</strong> : <em>Children need sleep. Technology changes fast. Unemployment is rising.</em></li>
<li><strong>the</strong> = une chose précise, identifiée, ou unique : <em>the children in my class, the technology we use at work, the government, the internet</em>.</li>
<li><strong>a/an</strong> = un élément parmi d'autres (singulier dénombrable) : <em>She is a teacher.</em> (pas <em>She is teacher</em>).</li></ul>
<p>Comparer : <em>Life is short.</em> / <em>The life of a farmer is hard.</em></p>
<p>Noms de pays : pas d'article (<em>Togo, France</em>), sauf ceux avec un nom commun ou pluriel (<em>the UK, the USA, the Netherlands</em>).</p>`,
    wrong: "The pollution is a serious problem for the people living in cities.",
    right: "Pollution is a serious problem for people living in cities.",
    explain: "Pollution et people sont pris au sens général : pas d'article. « The » n'est utilisé que pour une chose précise.",
    drill: [
      {
        q: "___ education is the key to a better future. (écris « the » ou « no article »)",
        answer: ["no article", "none", "zero article", "zero"],
        hint: "Éducation en général."
      },
      {
        q: "My brother is ___ engineer.",
        answer: ["an"],
        hint: "Métier : a/an ; « engineer » commence par un son voyelle."
      },
      {
        q: "___ information you gave me was very useful. (écris « the » ou « no article »)",
        answer: ["the"],
        hint: "Une information précise : celle que tu m'as donnée."
      },
      {
        q: "I would like to move to ___ United Kingdom.",
        answer: ["the"],
        hint: "Kingdom est un nom commun dans le nom du pays."
      },
      {
        q: "___ smartphones have changed the way we communicate. (écris « the » ou « no article »)",
        answer: ["no article", "none", "zero article", "zero"],
        hint: "Les smartphones en général."
      },
      {
        q: "She works as ___ university lecturer.",
        answer: ["a"],
        hint: "« university » se prononce « you- » : son consonne, donc « a »."
      }
    ]
  },
  {
    id: "g-04",
    title: "Les noms indénombrables : advice, information, equipment…",
    rule: `<p>Certains noms sont <strong>dénombrables en français mais indénombrables en anglais</strong>. Ils n'ont <strong>pas de pluriel</strong> et ne prennent <strong>pas a/an</strong>.</p>
<table><tr><th>✘ Faux</th><th>✔ Correct</th></tr>
<tr><td>advices / an advice</td><td>advice / a piece of advice</td></tr>
<tr><td>informations</td><td>information / some information</td></tr>
<tr><td>equipments</td><td>equipment / a piece of equipment</td></tr>
<tr><td>furnitures</td><td>furniture / a piece of furniture</td></tr>
<tr><td>researches</td><td>research</td></tr>
<tr><td>a news</td><td>news (verbe au singulier : <em>The news is good.</em>)</td></tr>
<tr><td>luggages, baggages</td><td>luggage, baggage</td></tr>
<tr><td>accommodations (UK)</td><td>accommodation</td></tr>
<tr><td>a work (= un emploi)</td><td>work / a job</td></tr>
<tr><td>a progress</td><td>progress</td></tr></table>
<p>Avec ces noms : <em>much, a lot of, some, little, a piece of</em>, et le verbe au <strong>singulier</strong>.</p>`,
    wrong: "Can you give me some advices and informations about the furnitures?",
    right: "Can you give me some advice and information about the furniture?",
    explain: "advice, information et furniture sont indénombrables : jamais de -s.",
    drill: [
      { q: "My tutor gave me some useful ___ (advice).", answer: ["advice"], hint: "Indénombrable : pas de -s." },
      {
        q: "The new office ___ (equipment) has arrived. (forme du nom)",
        answer: ["equipment"],
        hint: "Indénombrable."
      },
      {
        q: "The research ___ (show / present simple) that exercise improves memory.",
        answer: ["shows"],
        hint: "research = singulier."
      },
      { q: "How ___ luggage are you taking? (much / many)", answer: ["much"], hint: "Indénombrable → much." },
      { q: "She has made a lot of ___ (progress) this year.", answer: ["progress"], hint: "Pas de pluriel." },
      {
        q: "I'm looking for a ___ (job / work) in hospitality.",
        answer: ["job"],
        hint: "« a » + dénombrable : un emploi = a job."
      }
    ]
  },
  {
    id: "g-05",
    title: "Make ou do ?",
    rule: `<p>Le français dit « faire » pour les deux. Règle générale :</p>
<ul><li><strong>do</strong> = activités, tâches, travail : <em>do homework, do the shopping, do exercise, do a course, do research, do business, do your best, do someone a favour, do damage</em>.</li>
<li><strong>make</strong> = créer, produire, résultat : <em>make a cake, make a decision, make a mistake, make a complaint, make an appointment, make money, make progress, make an effort, make a phone call, make noise</em>.</li></ul>
<p>Beaucoup sont des collocations fixes : apprends-les par blocs.</p>`,
    wrong: "I did a mistake and I must do a complaint.",
    right: "I made a mistake and I must make a complaint.",
    explain: "make a mistake / make a complaint sont des collocations fixes.",
    drill: [
      { q: "I need to ___ an appointment with the dentist.", answer: ["make"], hint: "make an appointment." },
      { q: "Could you ___ me a favour?", answer: ["do"], hint: "do someone a favour." },
      {
        q: "The council has ___ a decision to close the pool. (participe passé)",
        answer: ["made"],
        hint: "make a decision."
      },
      { q: "I try to ___ exercise three times a week.", answer: ["do"], hint: "do exercise." },
      { q: "The storm ___ a lot of damage to the roof. (past simple)", answer: ["did"], hint: "do damage." },
      { q: "Our neighbours ___ too much noise every night.", answer: ["make"], hint: "make noise." }
    ]
  },
  {
    id: "g-06",
    title: "Say ou tell ?",
    rule: `<ul><li><strong>tell</strong> + <strong>personne</strong> : <em>She told <strong>me</strong> that she was tired.</em></li>
<li><strong>say</strong> + (to + personne) : <em>She said (to me) that she was tired.</em> Jamais <em>She said me</em>.</li></ul>
<p>Expressions fixes : <em>tell the truth, tell a lie, tell a story, tell the time, tell someone to do something</em> ; <em>say hello, say goodbye, say sorry, say yes/no</em>.</p>`,
    wrong: "My manager said me to finish the report.",
    right: "My manager told me to finish the report.",
    explain: "Avec un complément de personne direct, et pour un ordre (to + verbe), on utilise tell.",
    drill: [
      {
        q: "He ___ me that the meeting was cancelled. (past)",
        answer: ["told"],
        hint: "Complément « me » directement après le verbe."
      },
      { q: "She ___ that she would be late. (past)", answer: ["said"], hint: "Pas de personne après le verbe." },
      { q: "Always ___ the truth in an interview.", answer: ["tell"], hint: "Expression fixe." },
      { q: "The doctor ___ me to rest for a week. (past)", answer: ["told"], hint: "tell someone to do something." },
      { q: "Don't forget to ___ goodbye to your grandmother.", answer: ["say"], hint: "Expression fixe." },
      { q: "What did he ___ to you?", answer: ["say"], hint: "say + to + personne." }
    ]
  },
  {
    id: "g-07",
    title: "Les faux amis (false friends)",
    rule: `<table><tr><th>Mot anglais</th><th>Vrai sens</th><th>Pour dire le mot français…</th></tr>
<tr><td>actually</td><td>en fait, en réalité</td><td>actuellement → <em>currently, at present</em></td></tr>
<tr><td>eventually</td><td>finalement, à la fin</td><td>éventuellement → <em>possibly, perhaps</em></td></tr>
<tr><td>library</td><td>bibliothèque</td><td>librairie → <em>bookshop</em></td></tr>
<tr><td>sensible</td><td>raisonnable, sensé</td><td>sensible → <em>sensitive</em></td></tr>
<tr><td>assist</td><td>aider</td><td>assister à → <em>attend</em></td></tr>
<tr><td>propose</td><td>demander en mariage ; proposer (formel)</td><td>proposer une idée → <em>suggest</em></td></tr>
<tr><td>formation</td><td>formation (géologique, d'un groupe)</td><td>formation professionnelle → <em>training</em></td></tr>
<tr><td>experience</td><td>expérience vécue</td><td>expérience scientifique → <em>experiment</em></td></tr>
<tr><td>control</td><td>maîtrise, contrôle (pouvoir)</td><td>contrôle (examen) → <em>test, check</em></td></tr>
<tr><td>attend</td><td>assister à</td><td>attendre → <em>wait for</em></td></tr>
<tr><td>deception</td><td>tromperie</td><td>déception → <em>disappointment</em></td></tr>
<tr><td>resume</td><td>reprendre</td><td>résumer → <em>summarise</em></td></tr></table>`,
    wrong: "Actually, I assist to an English formation in a library near my home.",
    right: "Currently, I am attending an English training course at a bookshop near my home.",
    explain: "actuellement = currently ; assister à = attend ; formation = training course ; librairie = bookshop.",
    drill: [
      {
        q: "I ___ a three-day conference in Accra last month. (assister à, past)",
        answer: ["attended"],
        hint: "assister à = attend."
      },
      {
        q: "___, I work as a receptionist, but I'm looking for a new job. (actuellement)",
        answer: ["currently", "at present", "at the moment", "presently"],
        hint: "Pas « actually »."
      },
      {
        q: "I bought this novel at a ___ in town. (librairie)",
        answer: ["bookshop", "bookstore"],
        hint: "library = bibliothèque."
      },
      {
        q: "She is very ___ and cries easily. (sensible au sens français)",
        answer: ["sensitive"],
        hint: "sensible = raisonnable en anglais."
      },
      {
        q: "The company offers free ___ for new employees. (formation)",
        answer: ["training"],
        hint: "Formation professionnelle."
      },
      {
        q: "We waited for hours, and ___ the bus arrived. (finalement)",
        answer: ["eventually", "finally", "in the end"],
        hint: "eventually = finalement."
      }
    ]
  },
  {
    id: "g-08",
    title: "Verbe + -ing ou verbe + to + infinitif",
    rule: `<p>Certains verbes sont suivis de <strong>-ing</strong>, d'autres de <strong>to + base verbale</strong>. Il faut les apprendre.</p>
<ul><li><strong>+ -ing</strong> : enjoy, avoid, finish, mind, suggest, consider, recommend, keep, practise, look forward to, be used to, can't stand, admit, deny.</li>
<li><strong>+ to</strong> : want, decide, hope, plan, afford, agree, refuse, manage, offer, promise, expect, would like, need, learn.</li>
<li><strong>Après une préposition</strong> → toujours -ing : <em>interested in learning, before leaving, instead of driving</em>.</li>
<li><strong>Changement de sens</strong> : <em>stop smoking</em> (arrêter de fumer) / <em>stop to smoke</em> (s'arrêter pour fumer) ; <em>remember to call</em> (ne pas oublier) / <em>remember calling</em> (se souvenir d'avoir appelé).</li></ul>`,
    wrong: "I look forward to meet you and I suggest to discuss the details.",
    right: "I look forward to meeting you, and I suggest discussing the details.",
    explain: "look forward to + -ing (to est une préposition ici) ; suggest + -ing.",
    drill: [
      { q: "I look forward to ___ (hear) from you.", answer: ["hearing"], hint: "« to » est une préposition ici." },
      { q: "They can't afford ___ (buy) a new car.", answer: ["to buy"], hint: "afford + to." },
      { q: "Would you mind ___ (open) the window?", answer: ["opening"], hint: "mind + -ing." },
      { q: "She decided ___ (apply) for the manager's job.", answer: ["to apply"], hint: "decide + to." },
      {
        q: "I'm interested in ___ (join) the photography club.",
        answer: ["joining"],
        hint: "Après une préposition : -ing."
      },
      { q: "My doctor recommended ___ (reduce) my sugar intake.", answer: ["reducing"], hint: "recommend + -ing." }
    ]
  },
  {
    id: "g-09",
    title: "Les conditionnels : 0, 1, 2, 3 et mixtes",
    rule: `<table><tr><th>Type</th><th>Structure</th><th>Usage</th><th>Exemple</th></tr>
<tr><td>0</td><td>If + présent, présent</td><td>Vérité générale</td><td><em>If you heat ice, it melts.</em></td></tr>
<tr><td>1</td><td>If + présent, will + base</td><td>Futur réel, probable</td><td><em>If it rains, we will cancel the picnic.</em></td></tr>
<tr><td>2</td><td>If + prétérit, would + base</td><td>Hypothèse présente/future irréelle</td><td><em>If I had more time, I would learn Spanish.</em></td></tr>
<tr><td>3</td><td>If + past perfect, would have + participe</td><td>Passé irréel (regret)</td><td><em>If I had left earlier, I would have caught the train.</em></td></tr>
<tr><td>Mixte</td><td>If + past perfect, would + base</td><td>Cause passée, conséquence présente</td><td><em>If I had studied medicine, I would be a doctor now.</em></td></tr></table>
<p>Piège francophone : <strong>jamais de will ou would après if</strong> (comme « si » + futur est interdit en français). <em>If I will have time</em> ✘.</p>
<p>Formel : <em>If I were you…</em> ; <em>Were the government to invest…</em></p>`,
    wrong: "If I will have enough money, I would buy a house.",
    right: "If I have enough money, I will buy a house. / If I had enough money, I would buy a house.",
    explain: "Pas de will après if, et il faut accorder les deux parties : type 1 (have / will) ou type 2 (had / would).",
    drill: [
      {
        q: "If the train is late, I ___ (call) you.",
        answer: ["will call", "'ll call"],
        hint: "Type 1 : situation réelle future."
      },
      { q: "If I ___ (be) you, I would accept the offer.", answer: ["were", "was"], hint: "Type 2 : If I were you." },
      {
        q: "If she had applied earlier, she ___ (get) the job.",
        answer: ["would have got", "would have gotten", "'d have got"],
        hint: "Type 3 : would have + participe."
      },
      {
        q: "If people ___ (use) public transport more, there would be less pollution.",
        answer: ["used"],
        hint: "Type 2 : prétérit après if."
      },
      { q: "If you mix blue and yellow, you ___ (get) green.", answer: ["get"], hint: "Type 0 : vérité générale." },
      {
        q: "If I had learned English as a child, I ___ (be) fluent now.",
        answer: ["would be", "'d be"],
        hint: "Mixte : passé → conséquence présente."
      }
    ]
  },
  {
    id: "g-10",
    title: "Les propositions relatives : définissantes et non définissantes",
    rule: `<ul><li><strong>Définissante</strong> (pas de virgules) : indispensable pour savoir de qui/quoi on parle. <em>The man <strong>who lives next door</strong> is a doctor.</em> On peut utiliser <em>that</em>, et omettre le pronom s'il est complément : <em>The book (that) I bought…</em></li>
<li><strong>Non définissante</strong> (avec virgules) : information en plus, non nécessaire. <em>My brother, <strong>who lives in Paris</strong>, is a doctor.</em> <strong>Jamais that</strong> ; on ne peut pas omettre le pronom.</li></ul>
<p>Pronoms : <em>who</em> (personnes), <em>which</em> (choses), <em>whose</em> (possession), <em>where</em> (lieu), <em>when</em> (temps).</p>
<p><em>which</em> peut reprendre toute une phrase : <em>The bus was late, <strong>which</strong> meant I missed the meeting.</em></p>`,
    wrong: "Lomé, that is the capital of Togo, is on the coast.",
    right: "Lomé, which is the capital of Togo, is on the coast.",
    explain: "Relative non définissante (entre virgules) : which, jamais that.",
    drill: [
      { q: "The woman ___ car was stolen called the police.", answer: ["whose"], hint: "Possession." },
      { q: "This is the hotel ___ we stayed last year.", answer: ["where", "in which"], hint: "Lieu." },
      {
        q: "My manager, ___ is very kind, gave me a day off.",
        answer: ["who"],
        hint: "Personne, avec virgules : pas « that »."
      },
      {
        q: "The train was cancelled, ___ caused chaos at the station.",
        answer: ["which"],
        hint: "Reprend toute la phrase précédente."
      },
      {
        q: "Applicants ___ have no experience will receive training.",
        answer: ["who", "that"],
        hint: "Définissante, personnes."
      },
      { q: "I'll never forget the day ___ I arrived in Canada.", answer: ["when", "that", "on which"], hint: "Temps." }
    ]
  },
  {
    id: "g-11",
    title: "La voix passive",
    rule: `<p>Structure : <strong>be</strong> (au bon temps) + <strong>participe passé</strong>. On l'utilise quand l'action est plus importante que celui qui la fait, ou dans un style formel.</p>
<ul><li>Présent : <em>The rooms <strong>are cleaned</strong> every day.</em></li>
<li>Passé : <em>The bridge <strong>was built</strong> in 1960.</em></li>
<li>Present perfect : <em>The meeting <strong>has been postponed</strong>.</em></li>
<li>Futur / modal : <em>Applications <strong>will be reviewed</strong>. / Phones <strong>must be switched</strong> off.</em></li>
<li>Continu : <em>The road <strong>is being repaired</strong>.</em></li></ul>
<p>Passif impersonnel (très utile en Task 2) : <em><strong>It is widely believed that</strong>… / <strong>It has been argued that</strong>…</em></p>
<p>Le français utilise souvent « on » : <em>On m'a dit que…</em> → <em>I <strong>was told</strong> that…</em></p>`,
    wrong: "The new library was open by the mayor last week.",
    right: "The new library was opened by the mayor last week.",
    explain: "Au passif il faut le participe passé : opened.",
    drill: [
      {
        q: "The results ___ (announce) next Monday. (futur passif)",
        answer: ["will be announced"],
        hint: "will be + participe."
      },
      {
        q: "My bag ___ (steal) while I was on the bus. (past)",
        answer: ["was stolen"],
        hint: "was + participe irrégulier."
      },
      {
        q: "The road ___ (repair) at the moment, so expect delays.",
        answer: ["is being repaired"],
        hint: "Passif continu : is being + participe."
      },
      {
        q: "It ___ (widely / believe) that exercise reduces stress.",
        answer: ["is widely believed"],
        hint: "Passif impersonnel."
      },
      {
        q: "Mobile phones ___ (must / switch off) during the exam.",
        answer: ["must be switched off"],
        hint: "Modal + be + participe."
      },
      {
        q: "Over 500 trees ___ (plant) since the project started.",
        answer: ["have been planted"],
        hint: "since → present perfect passif."
      }
    ]
  },
  {
    id: "g-12",
    title: "Les modaux pour nuancer (hedging)",
    rule: `<p>À l'écrit académique et en Speaking Part 3, les affirmations trop absolues sonnent naïves : <em>Technology destroys families.</em> Nuancer montre la maturité de la pensée.</p>
<ul><li><strong>Modaux :</strong> <em>may, might, could</em> : <em>This <strong>may</strong> lead to higher costs.</em></li>
<li><strong>Verbes :</strong> <em>tend to, appear to, seem to</em> : <em>Young people <strong>tend to</strong> spend more time online.</em></li>
<li><strong>Adverbes :</strong> <em>often, generally, largely, arguably, to some extent</em>.</li>
<li><strong>Quantifieurs :</strong> <em>many, some, a significant number of</em> au lieu de <em>all, everyone</em>.</li>
<li><strong>Déduction :</strong> <em>must</em> (sûr), <em>can't</em> (impossible), <em>might have</em> (possible dans le passé).</li></ul>`,
    wrong: "Everybody knows that social media makes all teenagers depressed.",
    right: "Social media may contribute to anxiety among some teenagers.",
    explain: "On remplace l'affirmation absolue par un modal (may) et un quantifieur (some).",
    drill: [
      {
        q: "Working from home ___ improve productivity for some employees. (possibilité)",
        answer: ["may", "might", "can", "could"],
        hint: "Modal de possibilité."
      },
      {
        q: "Older people ___ to be less comfortable with online banking. (tendance)",
        answer: ["tend", "seem", "appear"],
        hint: "Verbe de tendance + to."
      },
      {
        q: "He's not answering. He ___ be in a meeting. (déduction probable)",
        answer: ["must", "might", "may", "could"],
        hint: "Déduction."
      },
      {
        q: "She ___ have taken the wrong bus — she's never late. (possibilité passée)",
        answer: ["might", "may", "could", "must"],
        hint: "modal + have + participe."
      },
      {
        q: "That ___ be Tom — he's in Canada this week. (impossibilité)",
        answer: ["can't", "cannot", "couldn't"],
        hint: "Le contraire de must pour la déduction."
      },
      {
        q: "___ people would agree that education is important. (au lieu de « All »)",
        answer: ["most", "many"],
        hint: "Quantifieur nuancé."
      }
    ]
  },
  {
    id: "g-13",
    title: "Les comparatifs et superlatifs",
    rule: `<ul><li>Adjectif court (1 syllabe, ou 2 en -y) : <em>cheap → cheaper → the cheapest</em> ; <em>easy → easier → the easiest</em>.</li>
<li>Adjectif long : <em>expensive → more expensive → the most expensive</em>.</li>
<li>Irréguliers : <em>good → better → the best</em> ; <em>bad → worse → the worst</em> ; <em>far → further → the furthest</em>.</li>
<li>Jamais de double comparatif : <em>more cheaper</em> ✘.</li>
<li>Comparatif + <strong>than</strong> (pas <em>that</em>) : <em>bigger than</em>.</li></ul>
<p>Pour 7+, nuancer la comparaison : <em>slightly, considerably, significantly, far, much, a lot</em> + comparatif ; <em>not as … as</em> ; <em>the more…, the more…</em> : <em>The more you practise, the more confident you become.</em></p>`,
    wrong: "Living in the city is more cheaper that living in the countryside.",
    right: "Living in the city is cheaper than living in the countryside.",
    explain: "Pas de double comparatif (more + -er) ; comparatif + than.",
    drill: [
      { q: "This flat is ___ (big) than my old one.", answer: ["bigger"], hint: "Doubler la consonne finale." },
      { q: "It was the ___ (bad) journey of my life.", answer: ["worst"], hint: "Irrégulier." },
      {
        q: "Trains are ___ (convenient) than buses for long distances.",
        answer: ["more convenient"],
        hint: "Adjectif long."
      },
      { q: "Rents are considerably higher here ___ in my hometown.", answer: ["than"], hint: "Mot de comparaison." },
      { q: "The ___ you read, the more vocabulary you learn.", answer: ["more"], hint: "the more…, the more…" },
      { q: "The second test was not ___ difficult as the first one.", answer: ["as", "so"], hint: "not as … as." }
    ]
  },
  {
    id: "g-14",
    title: "L'accord sujet–verbe",
    rule: `<p>Le <strong>-s</strong> de la 3e personne du singulier au présent est l'erreur la plus fréquente, même à un bon niveau.</p>
<ul><li><em>He work<strong>s</strong>, she ha<strong>s</strong>, it doe<strong>s</strong>n't</em>.</li>
<li>Le verbe s'accorde avec le <strong>noyau</strong> du sujet, pas avec le nom le plus proche : <em>The quality of the products <strong>is</strong> excellent.</em></li>
<li><em>Each / every / everyone / nobody</em> → singulier : <em>Everyone <strong>needs</strong> a break.</em></li>
<li><em>One of the + pluriel</em> → singulier : <em>One of my colleagues <strong>is</strong> ill.</em></li>
<li>Gérondif sujet → singulier : <em>Learning languages <strong>takes</strong> time.</em></li>
<li><em>The number of</em> → singulier ; <em>a number of</em> → pluriel.</li></ul>`,
    wrong: "The number of cars in cities have increased, and everyone want a solution.",
    right: "The number of cars in cities has increased, and everyone wants a solution.",
    explain: "« The number » est le sujet (singulier) ; « everyone » est singulier.",
    drill: [
      { q: "My sister ___ (work) in a bank.", answer: ["works"], hint: "3e personne du singulier." },
      {
        q: "The price of fruit and vegetables ___ (have) risen sharply.",
        answer: ["has"],
        hint: "Le sujet est « the price »."
      },
      { q: "Each of the rooms ___ (have) a private bathroom.", answer: ["has"], hint: "each → singulier." },
      {
        q: "A number of residents ___ (be) unhappy with the plan.",
        answer: ["are"],
        hint: "a number of = plusieurs → pluriel."
      },
      {
        q: "Doing homework every evening ___ (help) children develop discipline.",
        answer: ["helps"],
        hint: "Gérondif sujet = singulier."
      },
      { q: "One of the main problems ___ (be) the lack of parking.", answer: ["is"], hint: "One of … → singulier." }
    ]
  },
  {
    id: "g-15",
    title: "L'ordre des mots : adverbes et questions",
    rule: `<p><strong>Adverbes :</strong></p>
<ul><li>Ne place <strong>jamais</strong> un adverbe entre le verbe et son complément : <em>I like very much football</em> ✘ → <em>I like football very much</em> ✔.</li>
<li>Adverbes de fréquence (<em>always, often, usually, never</em>) : <strong>avant</strong> le verbe principal, <strong>après</strong> be et les auxiliaires : <em>I <strong>often</strong> go. / She is <strong>always</strong> late. / I have <strong>never</strong> seen it.</em></li></ul>
<p><strong>Questions :</strong></p>
<ul><li>Question directe : auxiliaire + sujet + verbe : <em>Where <strong>do you</strong> live?</em></li>
<li>Question <strong>indirecte</strong> (très utile dans les lettres polies) : <strong>ordre affirmatif</strong>, pas d'auxiliaire do : <em>Could you tell me where the station <strong>is</strong>?</em> (pas <em>where is the station</em>). <em>I would like to know when the course <strong>starts</strong>.</em></li></ul>`,
    wrong: "Could you tell me when does the course start? I speak very well English.",
    right: "Could you tell me when the course starts? I speak English very well.",
    explain: "Question indirecte : ordre sujet + verbe ; l'adverbe ne sépare pas le verbe de son complément.",
    drill: [
      {
        q: "Could you tell me how much the ticket ___? (cost)",
        answer: ["costs"],
        hint: "Question indirecte : ordre affirmatif."
      },
      { q: "I would like to know what time the office ___. (open)", answer: ["opens"], hint: "Pas de « does »." },
      {
        q: "She ___ late for work. (always / is) — écris les deux mots dans le bon ordre",
        answer: ["is always"],
        hint: "Après be."
      },
      {
        q: "We ___ go to the cinema. (rarely) — écris l'adverbe seul",
        answer: ["rarely"],
        hint: "Avant le verbe principal."
      },
      { q: "Where ___ you buy that jacket? (question directe, passé)", answer: ["did"], hint: "Auxiliaire + sujet." },
      {
        q: "Do you know where ___ ? (the nearest pharmacy / is) — écris la fin",
        answer: ["the nearest pharmacy is"],
        hint: "Question indirecte : sujet puis verbe."
      }
    ]
  },
  {
    id: "g-16",
    title: "Prépositions de temps et de lieu",
    rule: `<table><tr><th></th><th>at</th><th>on</th><th>in</th></tr>
<tr><td>Temps</td><td>heure précise, moments : <em>at 7 pm, at night, at the weekend (UK), at Christmas</em></td><td>jours, dates : <em>on Monday, on 5 May, on my birthday</em></td><td>mois, années, saisons, parties du jour : <em>in June, in 2024, in summer, in the morning</em></td></tr>
<tr><td>Lieu</td><td>point précis : <em>at the bus stop, at work, at home, at 12 Hill Street</em></td><td>surface, ligne : <em>on the wall, on the second floor, on the bus</em></td><td>espace fermé, ville, pays : <em>in the room, in Lomé, in Togo</em></td></tr></table>
<p>Autres pièges : <em>arrive <strong>in</strong> a city / <strong>at</strong> a place</em> (jamais <em>arrive to</em>) ; <em>by Friday</em> (au plus tard vendredi) vs <em>until Friday</em> (jusqu'à vendredi) ; <em>during the meeting</em> (pendant + nom) vs <em>for two hours</em> (pendant + durée).</p>`,
    wrong: "I arrived to Canada in 15 March and I will stay during two weeks.",
    right: "I arrived in Canada on 15 March and I will stay for two weeks.",
    explain: "arrive in + pays ; on + date ; for + durée.",
    drill: [
      { q: "The shop closes ___ 6 pm.", answer: ["at"], hint: "Heure précise." },
      { q: "My appointment is ___ Thursday morning.", answer: ["on"], hint: "Jour (même avec morning)." },
      { q: "She was born ___ 1995.", answer: ["in"], hint: "Année." },
      { q: "Please submit the form ___ Friday at the latest.", answer: ["by"], hint: "Date limite." },
      { q: "I fell asleep ___ the film.", answer: ["during"], hint: "pendant + nom d'événement." },
      { q: "We arrived ___ the airport two hours early.", answer: ["at"], hint: "Lieu précis." }
    ]
  },
  {
    id: "g-17",
    title: "Despite, in spite of, although, even though",
    rule: `<ul><li><strong>although / even though / though</strong> + <strong>sujet + verbe</strong> : <em>Although it was raining, we went out.</em></li>
<li><strong>despite / in spite of</strong> + <strong>nom ou -ing</strong> : <em>Despite the rain, we went out. / Despite being tired, she finished the report.</em></li>
<li>Pour garder une proposition après despite : <em>despite <strong>the fact that</strong> it was raining</em>.</li></ul>
<p>Erreurs typiques : <em>despite of</em> ✘ ; <em>despite it was raining</em> ✘ ; <em>although … but</em> ✘ (un seul connecteur suffit).</p>`,
    wrong: "Despite it was expensive, but I bought the tickets.",
    right: "Although it was expensive, I bought the tickets. / Despite the high price, I bought the tickets.",
    explain: "despite + nom ; although + proposition ; jamais although/despite + but.",
    drill: [
      { q: "___ the heavy traffic, we arrived on time.", answer: ["despite", "in spite of"], hint: "Suivi d'un nom." },
      {
        q: "___ she had little experience, she got the job.",
        answer: ["although", "even though", "though"],
        hint: "Suivi d'une proposition."
      },
      { q: "In spite ___ feeling ill, he went to work.", answer: ["of"], hint: "in spite of." },
      { q: "Despite ___ (work) long hours, she always seems relaxed.", answer: ["working"], hint: "despite + -ing." },
      {
        q: "Despite the fact ___ the hotel was full, they found us a room.",
        answer: ["that"],
        hint: "despite the fact that."
      },
      {
        q: "___ I studied hard, I didn't pass the first time. (renforcé)",
        answer: ["even though", "although", "though"],
        hint: "even though insiste."
      }
    ]
  },
  {
    id: "g-18",
    title: "Used to, be used to, get used to",
    rule: `<ul><li><strong>used to + base</strong> : habitude passée terminée. <em>I <strong>used to live</strong> in Kara.</em> (= j'habitais, ce n'est plus le cas). Négation : <em>didn't use to</em>.</li>
<li><strong>be used to + -ing / nom</strong> : être habitué à. <em>I <strong>am used to working</strong> at night.</em></li>
<li><strong>get used to + -ing / nom</strong> : s'habituer à (processus). <em>It took me months to <strong>get used to driving</strong> on the left.</em></li></ul>
<p>Dans <em>be/get used to</em>, <strong>to</strong> est une préposition → -ing.</p>`,
    wrong: "I am used to wake up early because I use to work in a bakery.",
    right: "I am used to waking up early because I used to work in a bakery.",
    explain: "be used to + -ing ; habitude passée = used to (avec d).",
    drill: [
      {
        q: "When I was a child, I ___ (play) football every day. (habitude passée)",
        answer: ["used to play"],
        hint: "used to + base."
      },
      { q: "I'm not used to ___ (drive) in heavy traffic.", answer: ["driving"], hint: "be used to + -ing." },
      {
        q: "It took her a while to get used to the cold ___. (nom : weather)",
        answer: ["weather"],
        hint: "get used to + nom."
      },
      { q: "We didn't ___ to have a car. (négation)", answer: ["use"], hint: "didn't use to." },
      { q: "Have you got used to ___ (live) in a big city yet?", answer: ["living"], hint: "get used to + -ing." },
      { q: "This building ___ to be a cinema. (habitude/état passé)", answer: ["used"], hint: "used to + be." }
    ]
  },
  {
    id: "g-19",
    title: "Le discours indirect (reported speech)",
    rule: `<p>Quand on rapporte des paroles avec un verbe au passé (<em>said, told, explained</em>), on recule généralement les temps :</p>
<table><tr><th>Discours direct</th><th>Discours indirect</th></tr>
<tr><td>present : « I <strong>am</strong> tired »</td><td>past : She said she <strong>was</strong> tired.</td></tr>
<tr><td>past / present perfect : « I <strong>lost</strong> / <strong>have lost</strong> my key »</td><td>past perfect : He said he <strong>had lost</strong> his key.</td></tr>
<tr><td>will : « I <strong>will</strong> call »</td><td>would : She said she <strong>would</strong> call.</td></tr>
<tr><td>can : « I <strong>can</strong> help »</td><td>could : He said he <strong>could</strong> help.</td></tr></table>
<p>Changent aussi : <em>today → that day, tomorrow → the next day, here → there, this → that</em>.</p>
<p>Questions rapportées : ordre affirmatif, <em>if/whether</em> pour les questions oui/non : <em>She asked me <strong>if I lived</strong> nearby.</em></p>`,
    wrong: "He asked me where did I work and said me he will call tomorrow.",
    right: "He asked me where I worked and told me he would call the next day.",
    explain: "Question rapportée = ordre affirmatif ; tell + personne ; will → would ; tomorrow → the next day.",
    drill: [
      { q: "« I am busy. » → She said she ___ busy.", answer: ["was"], hint: "present → past." },
      {
        q: "« We will send the documents. » → They said they ___ send the documents.",
        answer: ["would"],
        hint: "will → would."
      },
      {
        q: "« Do you have a car? » → He asked me ___ I had a car.",
        answer: ["if", "whether"],
        hint: "Question oui/non."
      },
      {
        q: "« I have finished the report. » → She told me she ___ finished the report.",
        answer: ["had"],
        hint: "present perfect → past perfect."
      },
      {
        q: "« Where is the station? » → She asked where the station ___.",
        answer: ["was"],
        hint: "Ordre affirmatif + recul."
      },
      {
        q: "« I can start tomorrow. » → He said he could start ___.",
        answer: ["the next day", "the following day"],
        hint: "tomorrow change."
      }
    ]
  },
  {
    id: "g-20",
    title: "Phrases complexes pour la GRA : participiales et inversion",
    rule: `<p>Pour atteindre 7+ en Grammatical Range, montre <strong>quelques</strong> structures avancées, correctement et naturellement.</p>
<p><strong>Propositions participiales</strong> (même sujet dans les deux parties !) :</p>
<ul><li>Action simultanée : <em><strong>Living</strong> in a small flat, I had to be very organised.</em></li>
<li>Action antérieure : <em><strong>Having finished</strong> the report, she went home.</em></li>
<li>Sens passif : <em><strong>Built</strong> in 1920, the station is a listed building.</em></li></ul>
<p>Piège : <em>Walking to work, the rain started.</em> ✘ (ce n'est pas la pluie qui marche !) → <em>Walking to work, I got caught in the rain.</em></p>
<p><strong>Inversion</strong> (registre formel, à utiliser 1 fois maximum par texte) :</p>
<ul><li><em><strong>Not only does</strong> remote work save time, <strong>but it</strong> also reduces costs.</em></li>
<li><em><strong>Rarely have</strong> I seen such poor service.</em></li>
<li><em><strong>Should you</strong> require further information, please contact me.</em> (= If you require…)</li>
<li><em><strong>Had I known</strong>, I would have called.</em> (= If I had known…)</li></ul>`,
    wrong: "Not only it saves money, but also it is good for health.",
    right: "Not only does it save money, but it is also good for health.",
    explain: "Après « Not only » en début de phrase : inversion auxiliaire + sujet (does it save).",
    drill: [
      {
        q: "___ (finish) my degree, I started looking for a job. (antériorité, 2 mots)",
        answer: ["having finished"],
        hint: "Having + participe."
      },
      {
        q: "___ you need any help, please let me know. (= If you need)",
        answer: ["should"],
        hint: "Inversion conditionnelle formelle."
      },
      { q: "Not only ___ the hotel noisy, but it was also dirty.", answer: ["was"], hint: "Inversion avec be." },
      {
        q: "___ I known about the delay, I would have taken a taxi. (= If I had known)",
        answer: ["had"],
        hint: "Inversion du conditionnel 3."
      },
      {
        q: "___ (locate) in the city centre, the hotel is ideal for business travellers.",
        answer: ["located"],
        hint: "Sens passif : participe passé."
      },
      { q: "Rarely ___ I seen such a beautiful sunset.", answer: ["have"], hint: "Inversion après Rarely." }
    ]
  },
  {
    id: "g-21",
    title: "La ponctuation : éviter la comma splice",
    rule: `<p>En français, on relie souvent deux phrases complètes par une virgule. En anglais, c'est une <strong>erreur</strong> appelée <em>comma splice</em>, sanctionnée en GRA.</p>
<p>✘ <em>The hotel was full, we had to find another one.</em></p>
<p>Quatre façons de corriger :</p>
<ol><li>Point : <em>The hotel was full. We had to find another one.</em></li>
<li>Point-virgule : <em>The hotel was full; we had to find another one.</em></li>
<li>Conjonction de coordination : <em>The hotel was full, <strong>so</strong> we had to find another one.</em> (and, but, so, or, yet)</li>
<li>Subordination : <em><strong>Because</strong> the hotel was full, we had to find another one.</em></li></ol>
<p>Attention : <em>however, therefore, moreover</em> ne sont <strong>pas</strong> des conjonctions. ✘ <em>It was late, however we continued.</em> ✔ <em>It was late; however, we continued.</em> ou <em>It was late. However, we continued.</em></p>
<p>Autres règles : virgule après une subordonnée en début de phrase (<em>If you are late, call me.</em>) ; pas de virgule avant <em>that</em> (<em>I think that…</em>).</p>`,
    wrong: "Many people work from home, therefore they save money on transport.",
    right: "Many people work from home; therefore, they save money on transport.",
    explain: "therefore est un adverbe : il faut un point ou un point-virgule avant, pas une simple virgule.",
    drill: [
      { q: "It was raining, ___ we stayed inside. (conjonction)", answer: ["so"], hint: "Conjonction de conséquence." },
      {
        q: "The service was slow; ___, the food was excellent. (adverbe de contraste)",
        answer: ["however", "nevertheless", "nonetheless"],
        hint: "Après un point-virgule."
      },
      {
        q: "___ the bus was late, I missed my interview. (subordonnant de cause)",
        answer: ["because", "as", "since"],
        hint: "Subordination."
      },
      {
        q: "We missed the last train. ___, we had to take a taxi. (connecteur de conséquence, après un point)",
        answer: ["therefore", "consequently", "as a result", "so"],
        hint: "Adverbe de conséquence suivi d'une virgule."
      },
      {
        q: "The flat is small, ___ it is very bright. (conjonction de contraste)",
        answer: ["but", "yet"],
        hint: "Conjonction de coordination."
      },
      {
        q: "I believe ___ education should be free. (sans virgule avant)",
        answer: ["that"],
        hint: "Pas de virgule avant that."
      }
    ]
  },
  {
    id: "g-22",
    title: "Pluriels particuliers : people, police, news, staff…",
    rule: `<ul><li><strong>people</strong> est <strong>pluriel</strong> : <em>People <strong>are</strong> friendly here.</em> (pas <em>peoples</em>, sauf « les peuples ») ; une personne = <em>a person</em>.</li>
<li><strong>police</strong> est toujours pluriel : <em>The police <strong>are</strong> investigating.</em></li>
<li><strong>news</strong> est singulier malgré le -s : <em>The news <strong>is</strong> on at 8.</em></li>
<li><strong>staff</strong> (le personnel) : nom collectif, souvent pluriel : <em>The staff <strong>are</strong> very helpful.</em> Un employé = <em>a member of staff</em>.</li>
<li><strong>Pluriels irréguliers</strong> : <em>child → children, woman → women, foot → feet, tooth → teeth, person → people</em>.</li>
<li><strong>Noms en -s singuliers</strong> : <em>mathematics, economics, physics</em> : <em>Economics <strong>is</strong> my favourite subject.</em></li>
<li><strong>Toujours pluriels</strong> : <em>clothes, trousers, jeans, scissors, glasses</em> : <em>My jeans <strong>are</strong> new.</em></li></ul>`,
    wrong: "The police has arrested two persons and the news are on TV.",
    right: "The police have arrested two people, and the news is on TV.",
    explain: "police = pluriel ; persons → people (usage courant) ; news = singulier.",
    drill: [
      { q: "Many ___ (person) attended the meeting.", answer: ["people"], hint: "Pluriel irrégulier." },
      { q: "The police ___ (be) looking for witnesses.", answer: ["are"], hint: "police = pluriel." },
      { q: "The news ___ (be) not very good today.", answer: ["is"], hint: "news = singulier." },
      {
        q: "Economics ___ (be) a popular subject at university.",
        answer: ["is"],
        hint: "Nom de matière en -s = singulier."
      },
      { q: "Three ___ (child) were waiting outside.", answer: ["children"], hint: "Pluriel irrégulier." },
      { q: "My new trousers ___ (be) too long.", answer: ["are"], hint: "Toujours pluriel." }
    ]
  }
];
