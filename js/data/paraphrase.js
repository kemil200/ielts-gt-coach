// Paraphrase trainer — IELTS GT Coach. Original content.
export default [
  {
    id: "p-001",
    skill: "reading",
    topic: "Workplace",
    type: "synonym",
    level: "5-6",
    question: "Staff must wear their identity badges at all times.",
    answer: "Employees are required to have their ID cards visible whenever they are on site.",
    distractors: [
      "Staff must wear their identity badges only when visitors are present.",
      "Employees may leave their ID cards at reception during their breaks.",
      "Staff must wear protective clothing at all times."
    ],
    pairs: [["staff", "employees"], ["must", "are required to"], ["identity badges", "ID cards"], ["at all times", "whenever they are on site"]],
    explain: "« at all times » devient « whenever they are on site » et « identity badges » devient « ID cards ». Piège de mots-clés : la 1re et la 3e option reprennent les mots de la question mais ajoutent une condition ou changent l'objet."
  },
  {
    id: "p-002",
    skill: "reading",
    topic: "Rental",
    type: "synonym",
    level: "5-6",
    question: "Tenants are responsible for minor repairs.",
    answer: "Occupants must deal with small maintenance jobs themselves.",
    distractors: [
      "The landlord will arrange all repairs, however minor.",
      "Tenants are responsible for reporting major repairs.",
      "Occupants must pay for redecorating at the end of the lease."
    ],
    pairs: [["tenants", "occupants"], ["are responsible for", "must deal with ... themselves"], ["minor", "small"], ["repairs", "maintenance jobs"]],
    explain: "« minor repairs » = « small maintenance jobs ». Piège de mots-clés : « Tenants are responsible for… » est repris mot pour mot, mais il s'agit de signaler les grosses réparations, pas de faire les petites."
  },
  {
    id: "p-003",
    skill: "reading",
    topic: "Travel",
    type: "synonym",
    level: "6-7",
    question: "Passengers can obtain a refund if their train is cancelled.",
    answer: "Travellers are entitled to their money back when a service does not run.",
    distractors: [
      "Passengers can obtain a refund only if they booked online.",
      "Travellers receive a voucher, not cash, when a service is delayed.",
      "If their train is cancelled, passengers can obtain a free seat on the next one."
    ],
    pairs: [["passengers", "travellers"], ["obtain a refund", "are entitled to their money back"], ["train is cancelled", "a service does not run"]],
    explain: "« a refund » = « their money back » et « is cancelled » = « does not run ». Piège de mots-clés : deux options reprennent « passengers can obtain » mais changent la condition ou ce qu'on obtient."
  },
  {
    id: "p-004",
    skill: "reading",
    topic: "Health",
    type: "synonym",
    level: "6-7",
    question: "Patients should bring a list of their current medication.",
    answer: "Those attending are advised to provide details of any medicines they are taking at present.",
    distractors: [
      "Patients should bring their current medication in its original packaging.",
      "Those attending will be given a list of medicines at reception.",
      "Patients should stop their current medication before the appointment."
    ],
    pairs: [["patients", "those attending"], ["should", "are advised to"], ["a list", "details"], ["current medication", "medicines they are taking at present"]],
    explain: "On demande des informations écrites (« details »), pas les médicaments eux-mêmes. Piège de mots-clés : « bring their current medication » et « stop their current medication » reprennent les mots mais changent l'action."
  },
  {
    id: "p-005",
    skill: "reading",
    topic: "Consumer rights",
    type: "synonym",
    level: "6-7",
    question: "Faulty goods can be exchanged free of charge.",
    answer: "Defective items may be replaced at no cost to the customer.",
    distractors: [
      "Goods can be exchanged free of charge only with the original receipt.",
      "Defective items may be repaired, but a small fee applies.",
      "Unwanted goods can be exchanged free of charge."
    ],
    pairs: [["faulty", "defective"], ["goods", "items"], ["exchanged", "replaced"], ["free of charge", "at no cost"]],
    explain: "« faulty » = « defective », « free of charge » = « at no cost ». Piège de mots-clés : « Unwanted goods » remplace un seul mot et change tout (un article qui ne plaît pas n'est pas défectueux)."
  },
  {
    id: "p-006",
    skill: "reading",
    topic: "Science",
    type: "synonym",
    level: "7-8",
    question: "The researchers' findings challenged a widely held belief.",
    answer: "The study's results cast doubt on an assumption shared by many.",
    distractors: [
      "The researchers' findings confirmed a widely held belief.",
      "The study's results were rejected by many experts.",
      "A widely held belief led the researchers to change their methods."
    ],
    pairs: [["findings", "results"], ["challenged", "cast doubt on"], ["widely held", "shared by many"], ["belief", "assumption"]],
    explain: "« challenged » = « cast doubt on » (remettre en cause). Piège de mots-clés : « confirmed » dit l'inverse avec les mêmes mots, et la 3e option inverse la relation de cause."
  },
  {
    id: "p-007",
    skill: "reading",
    topic: "Local council",
    type: "synonym",
    level: "6-7",
    question: "The council hopes to cut household waste.",
    answer: "The local authority wants to reduce the amount of rubbish that homes throw away.",
    distractors: [
      "The council hopes to collect household waste more often.",
      "The local authority plans to charge homes for each bag of rubbish.",
      "Residents hope the council will cut the cost of waste collection."
    ],
    pairs: [["council", "local authority"], ["hopes", "wants"], ["cut", "reduce"], ["household waste", "rubbish that homes throw away"]],
    explain: "« cut » = « reduce » et « household waste » = « rubbish that homes throw away ». Piège de mots-clés : la 1re et la 3e option gardent « council », « cut », « waste » mais parlent de collecte ou de coût."
  },
  {
    id: "p-008",
    skill: "reading",
    topic: "Courses",
    type: "word-form",
    level: "5-6",
    question: "Attendance at every session is compulsory.",
    answer: "Students have to attend each class.",
    distractors: [
      "Attendance at every session is recorded but not checked.",
      "Students can miss one class without giving a reason.",
      "Learners have to pay for each class they attend."
    ],
    pairs: [["attendance", "attend"], ["every session", "each class"], ["is compulsory", "have to"]],
    explain: "Le nom « attendance » devient le verbe « attend », et l'adjectif « compulsory » devient « have to ». Piège de mots-clés : la 1re option reprend « Attendance at every session » mais dit que la présence n'est pas contrôlée."
  },
  {
    id: "p-009",
    skill: "reading",
    topic: "Job ads",
    type: "word-form",
    level: "6-7",
    question: "The company requires applicants to have fluency in French.",
    answer: "Candidates must be able to speak French fluently.",
    distractors: [
      "The company requires applicants to translate French documents.",
      "Candidates who speak French will be paid a higher salary.",
      "Some knowledge of French would be useful but is not essential."
    ],
    pairs: [["requires", "must"], ["applicants", "candidates"], ["fluency", "fluently"]],
    explain: "Le nom « fluency » devient l'adverbe « fluently ». Piège de mots-clés : « requires applicants to… French » est repris, mais la tâche (traduire) est différente ; la dernière option contredit « requires »."
  },
  {
    id: "p-010",
    skill: "reading",
    topic: "Banking",
    type: "word-form",
    level: "6-7",
    question: "There has been a significant increase in online banking fraud.",
    answer: "Cases of internet account scams have grown considerably.",
    distractors: [
      "There has been a significant increase in the number of people banking online.",
      "Internet account scams have fallen slightly this year.",
      "Scams are still rare, although customers worry about them."
    ],
    pairs: [["significant", "considerably"], ["increase", "have grown"], ["online banking", "internet account"], ["fraud", "scams"]],
    explain: "« a significant increase » (adjectif + nom) devient « have grown considerably » (verbe + adverbe). Piège de mots-clés : la 1re option garde « significant increase » et « online banking » mais parle des utilisateurs, pas de la fraude."
  },
  {
    id: "p-011",
    skill: "reading",
    topic: "Insurance",
    type: "word-form",
    level: "7-8",
    question: "Claims will be rejected in cases of negligence.",
    answer: "If the policyholder has acted carelessly, the insurer will refuse to pay.",
    distractors: [
      "Claims will be rejected in cases of late submission.",
      "The insurer will pay even if the policyholder was careless.",
      "Careless policyholders must pay a higher premium the following year."
    ],
    pairs: [["negligence", "acted carelessly"], ["claims will be rejected", "the insurer will refuse to pay"], ["in cases of", "if"]],
    explain: "Le nom « negligence » devient « acted carelessly » (verbe + adverbe). Piège de mots-clés : « Claims will be rejected in cases of… » est identique mais la cause (retard) n'est pas la bonne."
  },
  {
    id: "p-012",
    skill: "reading",
    topic: "History",
    type: "word-form",
    level: "7-8",
    question: "The invention of the printing press led to a rapid expansion of literacy.",
    answer: "After movable type was developed, far more people learned to read in a short time.",
    distractors: [
      "The printing press was invented because literacy was already expanding rapidly.",
      "After movable type was developed, books became too expensive for most people.",
      "Literacy expanded slowly, even though printed books became more common."
    ],
    pairs: [["invention", "was developed"], ["led to", "after"], ["rapid", "in a short time"], ["expansion of literacy", "far more people learned to read"]],
    explain: "Les noms « invention » et « expansion » deviennent des verbes (« was developed », « learned to read »). Piège de mots-clés : la 1re option reprend presque tous les mots mais inverse la cause et l'effet."
  },
  {
    id: "p-013",
    skill: "reading",
    topic: "Community events",
    type: "word-form",
    level: "5-6",
    question: "Participation in the festival is free.",
    answer: "Anyone can take part in the celebration without paying.",
    distractors: [
      "Participation in the festival is free for children only.",
      "Visitors must buy a ticket to join the celebration.",
      "Volunteers who take part in the celebration receive a free meal."
    ],
    pairs: [["participation", "take part"], ["festival", "celebration"], ["free", "without paying"]],
    explain: "Le nom « participation » devient le verbe « take part ». Piège de mots-clés : « Participation in the festival is free » est repris mais limité aux enfants."
  },
  {
    id: "p-014",
    skill: "reading",
    topic: "Health",
    type: "word-form",
    level: "6-7",
    question: "Early diagnosis improves the chances of recovery.",
    answer: "If an illness is identified at an initial stage, patients are more likely to get better.",
    distractors: [
      "Early diagnosis is rarely possible, which reduces the chances of recovery.",
      "Patients who get better quickly rarely need a second appointment.",
      "Identifying an illness at an initial stage makes treatment more expensive."
    ],
    pairs: [["diagnosis", "is identified"], ["early", "at an initial stage"], ["improves the chances", "are more likely"], ["recovery", "get better"]],
    explain: "Le nom « diagnosis » devient le verbe passif « is identified » et « recovery » devient « get better ». Piège de mots-clés : la 1re option garde « early diagnosis » et « chances of recovery » mais dit le contraire."
  },
  {
    id: "p-015",
    skill: "reading",
    topic: "Workplace",
    type: "active-passive",
    level: "5-6",
    question: "The manager will approve all overtime.",
    answer: "All additional hours of work have to be signed off by the head of department.",
    distractors: [
      "The manager will pay for all overtime at the end of the month.",
      "Staff can work additional hours without asking permission.",
      "The head of department will decide how many hours each person works."
    ],
    pairs: [["the manager will approve", "have to be signed off by the head of department"], ["overtime", "additional hours of work"]],
    explain: "Phrase active → passive : le responsable devient le complément « by the head of department ». Piège de mots-clés : la 1re option reprend « manager » et « all overtime » mais parle de paiement, pas d'autorisation."
  },
  {
    id: "p-016",
    skill: "reading",
    topic: "Rental",
    type: "active-passive",
    level: "6-7",
    question: "The landlord carries out a safety inspection of the gas boiler every year.",
    answer: "The heating system is checked annually by the property owner to make sure it is not dangerous.",
    distractors: [
      "The landlord carries out a safety inspection only when tenants move in.",
      "Tenants must have the heating system checked at their own cost.",
      "The heating system was replaced last year by the property owner."
    ],
    pairs: [["landlord", "property owner"], ["carries out a safety inspection", "is checked to make sure it is not dangerous"], ["gas boiler", "heating system"], ["every year", "annually"]],
    explain: "Actif → passif : « The landlord carries out… » devient « … is checked by the property owner ». Piège de mots-clés : la 1re option garde « carries out a safety inspection » mais change la fréquence."
  },
  {
    id: "p-017",
    skill: "reading",
    topic: "Community events",
    type: "active-passive",
    level: "6-7",
    question: "Volunteers clean the riverbanks once a year.",
    answer: "The waterside area is tidied annually by unpaid helpers.",
    distractors: [
      "Once a year, volunteers are paid to clean the riverbanks.",
      "The waterside area is tidied by council workers every autumn.",
      "Unpaid helpers plant trees along the waterside every year."
    ],
    pairs: [["volunteers", "unpaid helpers"], ["clean", "is tidied"], ["riverbanks", "waterside area"], ["once a year", "annually"]],
    explain: "Actif → passif, et « volunteers » = « unpaid helpers ». Piège de mots-clés : la 1re option garde « volunteers », « clean », « riverbanks » mais affirme qu'ils sont payés, ce qui contredit « unpaid »."
  },
  {
    id: "p-018",
    skill: "reading",
    topic: "Science",
    type: "active-passive",
    level: "7-8",
    question: "Scientists first identified the virus in 1976.",
    answer: "The pathogen was initially recognised by researchers in 1976.",
    distractors: [
      "Scientists first identified a cure for the virus in 1976.",
      "Researchers recognised the pathogen only after it had spread widely in the 1980s.",
      "The pathogen was named in 1976, but it had been discovered much earlier."
    ],
    pairs: [["scientists", "researchers"], ["first", "initially"], ["identified", "was recognised"], ["virus", "pathogen"]],
    explain: "Actif → passif avec synonymes (« virus » = « pathogen »). Piège de mots-clés : la 1re option reprend toute la question mais ajoute « a cure » : c'est le remède, pas le virus, qui aurait été identifié."
  },
  {
    id: "p-019",
    skill: "reading",
    topic: "Travel",
    type: "active-passive",
    level: "6-7",
    question: "The airline will charge passengers for any extra luggage.",
    answer: "A fee is payable by travellers for additional baggage.",
    distractors: [
      "The airline will not charge passengers for any extra luggage.",
      "Travellers must pay a fee if they change their flight.",
      "Additional baggage is limited to one bag per traveller."
    ],
    pairs: [["will charge", "a fee is payable by"], ["passengers", "travellers"], ["extra luggage", "additional baggage"]],
    explain: "La compagnie (sujet actif) disparaît : « A fee is payable by travellers ». Piège de mots-clés : la 1re option est la question mot pour mot avec « not », donc le sens inverse."
  },
  {
    id: "p-020",
    skill: "reading",
    topic: "Courses",
    type: "active-passive",
    level: "5-6",
    question: "Teachers mark all assignments within two weeks.",
    answer: "Every piece of coursework is graded by tutors in under a fortnight.",
    distractors: [
      "Students must hand in all assignments within two weeks.",
      "Tutors grade coursework only at the end of the course.",
      "Every piece of coursework is checked by other students."
    ],
    pairs: [["teachers", "tutors"], ["mark", "is graded"], ["all assignments", "every piece of coursework"], ["within two weeks", "in under a fortnight"]],
    explain: "Actif → passif, et « two weeks » = « a fortnight ». Piège de mots-clés : la 1re option garde « all assignments within two weeks » mais c'est l'étudiant qui rend, pas le professeur qui corrige."
  },
  {
    id: "p-021",
    skill: "reading",
    topic: "History",
    type: "active-passive",
    level: "7-8",
    question: "The bridge was designed by an engineer who had never built anything so large.",
    answer: "A man with no experience of a project of that size produced the plans for the crossing.",
    distractors: [
      "The bridge was designed by an engineer who had built many large structures.",
      "The plans for the crossing were changed because the project was too large.",
      "A man with no experience of such projects was hired to build the road to the crossing."
    ],
    pairs: [["was designed by", "produced the plans for"], ["had never built anything so large", "no experience of a project of that size"], ["bridge", "crossing"]],
    explain: "Passif → actif : l'ingénieur devient sujet. Piège de mots-clés : la 1re option reprend « designed by an engineer who had… built » mais dit qu'il avait beaucoup d'expérience."
  },
  {
    id: "p-022",
    skill: "reading",
    topic: "Workplace",
    type: "negative",
    level: "6-7",
    question: "Employees cannot take more than ten days of leave in a row.",
    answer: "Staff are limited to a maximum of ten consecutive days off.",
    distractors: [
      "Employees cannot take leave in the first ten days of the year.",
      "Staff must take at least ten consecutive days off each year.",
      "Staff can take more than ten days off in a row if they ask early."
    ],
    pairs: [["employees", "staff"], ["cannot take more than", "are limited to a maximum of"], ["in a row", "consecutive"], ["leave", "days off"]],
    explain: "La négation « cannot… more than » devient une limite positive « a maximum of ». Piège de mots-clés : la 1re option garde « cannot take leave » et « ten days » mais parle d'une période de l'année ; « at least » est l'inverse de « maximum »."
  },
  {
    id: "p-023",
    skill: "reading",
    topic: "Rental",
    type: "negative",
    level: "5-6",
    question: "Pets are not allowed in the flats.",
    answer: "Residents are forbidden to keep animals in the apartments.",
    distractors: [
      "Pets are allowed in the flats if they are small.",
      "Residents must keep their animals on a lead in the garden.",
      "Animals may be kept in the apartments with the owner's permission."
    ],
    pairs: [["pets", "animals"], ["are not allowed", "are forbidden"], ["flats", "apartments"]],
    explain: "« not allowed » = « forbidden » : la négation passe dans le verbe. Piège de mots-clés : « Pets are allowed in the flats » reprend les mots mais supprime l'interdiction."
  },
  {
    id: "p-024",
    skill: "reading",
    topic: "Consumer rights",
    type: "negative",
    level: "7-8",
    question: "Sale items cannot be returned unless they are faulty.",
    answer: "Discounted goods may only be brought back if they are defective.",
    distractors: [
      "Sale items cannot be returned, even if they are faulty.",
      "Discounted goods may be brought back within 14 days for any reason.",
      "Defective discounted goods can be repaired but never refunded."
    ],
    pairs: [["sale items", "discounted goods"], ["cannot be returned unless", "may only be brought back if"], ["faulty", "defective"]],
    explain: "« cannot… unless » = « only… if » : double négation transformée en restriction positive. Piège de mots-clés : « even if » remplace « unless » et inverse complètement le sens."
  },
  {
    id: "p-025",
    skill: "reading",
    topic: "Health",
    type: "negative",
    level: "5-6",
    question: "You do not need an appointment for a flu vaccination.",
    answer: "Flu jabs are offered on a walk-in basis.",
    distractors: [
      "You need an appointment for a flu vaccination if you are over 65.",
      "Flu jabs must be booked at least a week in advance.",
      "Walk-in patients can see a doctor without waiting."
    ],
    pairs: [["do not need an appointment", "on a walk-in basis"], ["vaccination", "jabs"], ["you", "are offered"]],
    explain: "« walk-in » signifie qu'on vient sans rendez-vous : la négation disparaît. Piège de mots-clés : la 1re option reprend « need an appointment for a flu vaccination » en ajoutant une condition."
  },
  {
    id: "p-026",
    skill: "reading",
    topic: "Banking",
    type: "negative",
    level: "7-8",
    question: "The bank will never ask customers to reveal their PIN by email.",
    answer: "Any electronic message requesting your secret four-digit code is fraudulent.",
    distractors: [
      "The bank will only ask customers to reveal their PIN by phone.",
      "Customers must change their secret code every three months.",
      "Messages requesting your code are genuine if they show the company logo."
    ],
    pairs: [["will never ask", "any message requesting ... is fraudulent"], ["PIN", "secret four-digit code"], ["by email", "electronic message"], ["reveal", "requesting"]],
    explain: "« never ask » est reformulé par la conséquence : toute demande est frauduleuse. Piège de mots-clés : la 1re option garde « ask customers to reveal their PIN » et prétend que la banque le fait par téléphone."
  },
  {
    id: "p-027",
    skill: "reading",
    topic: "Environment",
    type: "negative",
    level: "7-8",
    question: "Few species can survive in such dry conditions.",
    answer: "Most plants and animals are unable to live in an environment with so little water.",
    distractors: [
      "Many species can survive in such dry conditions.",
      "Most plants and animals need very little water to live.",
      "The environment has become drier because many species have disappeared."
    ],
    pairs: [["few ... can survive", "most ... are unable to live"], ["species", "plants and animals"], ["dry conditions", "environment with so little water"]],
    explain: "« Few can » (sens négatif) = « Most are unable to ». Piège de mots-clés : « Many species can survive in such dry conditions » ne change qu'un mot et dit l'inverse."
  },
  {
    id: "p-028",
    skill: "reading",
    topic: "Job ads",
    type: "general-specific",
    level: "6-7",
    question: "Staff receive a range of benefits.",
    answer: "Employees are given free gym membership, a pension scheme and private health cover.",
    distractors: [
      "Staff receive a range of benefits after five years of service.",
      "Employees can choose either a pension scheme or health cover.",
      "Employees pay a reduced rate for gym membership."
    ],
    pairs: [["staff", "employees"], ["receive", "are given"], ["a range of benefits", "free gym membership, a pension scheme and private health cover"]],
    explain: "La question est générale (« a range of benefits »), le texte donne la liste précise. Piège de mots-clés : la 1re option reprend la question et ajoute une condition d'ancienneté absente du texte."
  },
  {
    id: "p-029",
    skill: "reading",
    topic: "Travel",
    type: "general-specific",
    level: "5-6",
    question: "The hotel provides transport to the airport.",
    answer: "Guests can take a minibus from the accommodation to the terminal building.",
    distractors: [
      "The hotel provides transport from the airport only on arrival.",
      "Guests have to arrange their own taxi to the terminal building.",
      "A minibus takes guests from the accommodation to the city centre."
    ],
    pairs: [["hotel", "accommodation"], ["transport", "minibus"], ["airport", "terminal building"]],
    explain: "« transport » (général) = « a minibus » (précis). Piège de mots-clés : la 1re option garde « hotel provides transport… airport » mais inverse le trajet (depuis l'aéroport, à l'arrivée seulement)."
  },
  {
    id: "p-030",
    skill: "reading",
    topic: "Courses",
    type: "general-specific",
    level: "6-7",
    question: "The course covers a variety of practical skills.",
    answer: "Learners will be taught basic plumbing, electrical wiring and tiling.",
    distractors: [
      "The course covers the theory behind a variety of practical skills.",
      "Learners will be taught how to manage a small building business.",
      "Learners will choose one practical skill to study in depth."
    ],
    pairs: [["covers", "will be taught"], ["a variety of practical skills", "basic plumbing, electrical wiring and tiling"]],
    explain: "Les trois métiers cités illustrent « a variety of practical skills ». Piège de mots-clés : la 1re option reprend la question mais parle de théorie, et la 3e réduit à une seule compétence."
  },
  {
    id: "p-031",
    skill: "reading",
    topic: "Science",
    type: "general-specific",
    level: "7-8",
    question: "The device is affected by changes in the weather.",
    answer: "Heavy rain and high winds can interfere with the equipment's performance.",
    distractors: [
      "The device can predict changes in the weather.",
      "The equipment works equally well in all conditions.",
      "Heavy rain caused the equipment to be moved indoors."
    ],
    pairs: [["device", "equipment"], ["is affected by", "can interfere with"], ["changes in the weather", "heavy rain and high winds"]],
    explain: "« changes in the weather » (général) = « heavy rain and high winds » (exemples précis). Piège de mots-clés : « The device can predict changes in the weather » réutilise les mots mais change la relation."
  },
  {
    id: "p-032",
    skill: "reading",
    topic: "Sports club",
    type: "general-specific",
    level: "5-6",
    question: "Members have access to several facilities.",
    answer: "Those who join can use the pool, the sauna and the tennis courts.",
    distractors: [
      "Members have to pay extra for access to several facilities.",
      "Those who join can use the pool but not the tennis courts.",
      "Non-members can use the sauna on weekdays."
    ],
    pairs: [["members", "those who join"], ["have access to", "can use"], ["several facilities", "the pool, the sauna and the tennis courts"]],
    explain: "« several facilities » est détaillé en trois équipements. Piège de mots-clés : la 1re option garde « members… access to several facilities » mais ajoute un coût supplémentaire."
  },
  {
    id: "p-033",
    skill: "reading",
    topic: "History",
    type: "general-specific",
    level: "7-8",
    question: "The region's economy depended on agriculture.",
    answer: "Most local people earned their living by growing wheat and raising sheep.",
    distractors: [
      "The region's economy depended on imports of agricultural products.",
      "Most local people earned their living from fishing and trade.",
      "Farming became important only after the region's mines closed."
    ],
    pairs: [["depended on", "earned their living by"], ["agriculture", "growing wheat and raising sheep"], ["region's", "local"]],
    explain: "« agriculture » (général) = « growing wheat and raising sheep » (précis). Piège de mots-clés : la 1re option garde « economy depended on » mais il s'agit d'importer des produits, pas de les produire."
  },
  {
    id: "p-034",
    skill: "reading",
    topic: "Rental",
    type: "number-time",
    level: "5-6",
    question: "Tenants must give two months' notice before leaving.",
    answer: "Occupants are required to inform the agency eight weeks before they move out.",
    distractors: [
      "Tenants must pay two months' rent before moving in.",
      "Occupants are required to inform the agency four weeks before they move out.",
      "The agency will give occupants eight weeks to find a new home."
    ],
    pairs: [["tenants", "occupants"], ["two months", "eight weeks"], ["give notice", "inform the agency"], ["leaving", "move out"]],
    explain: "« two months » ≈ « eight weeks ». Piège de mots-clés : la 1re option reprend « Tenants must… two months' » mais parle de loyer à l'entrée ; « four weeks » est le mauvais chiffre."
  },
  {
    id: "p-035",
    skill: "reading",
    topic: "Workplace",
    type: "number-time",
    level: "6-7",
    question: "The office is closed for a fortnight in August.",
    answer: "The premises shut for fourteen days in August.",
    distractors: [
      "The office is open for only a fortnight in August.",
      "The premises shut for four days in August.",
      "Staff must take a fortnight off before the end of August."
    ],
    pairs: [["office", "premises"], ["is closed", "shut"], ["a fortnight", "fourteen days"]],
    explain: "« a fortnight » = deux semaines = « fourteen days ». Piège de mots-clés : la 1re et la 3e option gardent « fortnight in August » mais changent le sens (ouvert / congé obligatoire) ; attention à « four » vs « fourteen »."
  },
  {
    id: "p-036",
    skill: "reading",
    topic: "Banking",
    type: "number-time",
    level: "6-7",
    question: "Interest is paid twice a year.",
    answer: "Savers receive their earnings on the account every six months.",
    distractors: [
      "Interest rates are reviewed twice a year.",
      "Savers receive their earnings on the account every three months.",
      "Savers receive earnings only after keeping the account for two years."
    ],
    pairs: [["is paid", "receive"], ["interest", "earnings on the account"], ["twice a year", "every six months"]],
    explain: "« twice a year » = « every six months ». Piège de mots-clés : « Interest rates are reviewed twice a year » garde la fréquence mais parle de révision des taux, pas de paiement."
  },
  {
    id: "p-037",
    skill: "reading",
    topic: "Local council",
    type: "number-time",
    level: "6-7",
    question: "The town hall was built over a century ago.",
    answer: "The municipal building has been standing for more than a hundred years.",
    distractors: [
      "The town hall was rebuilt a century after the fire.",
      "The municipal building has been standing for almost a hundred years.",
      "The municipal building will celebrate its hundredth birthday next year."
    ],
    pairs: [["town hall", "municipal building"], ["over", "more than"], ["a century", "a hundred years"], ["was built ... ago", "has been standing for"]],
    explain: "« over a century » = « more than a hundred years ». Pièges : « almost » (moins de cent ans) et « hundredth birthday next year » (99 ans) ; la 1re option est un piège de mots-clés avec « town hall » et « century »."
  },
  {
    id: "p-038",
    skill: "reading",
    topic: "Health",
    type: "number-time",
    level: "7-8",
    question: "The clinic's opening hours have been extended until 8 p.m. on weekdays.",
    answer: "The surgery now stays open until eight in the evening from Monday to Friday.",
    distractors: [
      "The clinic's opening hours have been reduced to 8 p.m. on weekends.",
      "The surgery now opens at eight in the morning from Monday to Friday.",
      "The surgery now stays open until eight in the evening on Saturdays."
    ],
    pairs: [["clinic", "surgery"], ["opening hours have been extended", "now stays open"], ["8 p.m.", "eight in the evening"], ["weekdays", "Monday to Friday"]],
    explain: "« weekdays » = « Monday to Friday » et « 8 p.m. » = « eight in the evening ». Piège de mots-clés : la 1re option garde « opening hours… 8 p.m. » mais dit « reduced » et « weekends »."
  },
  {
    id: "p-039",
    skill: "reading",
    topic: "Workplace",
    type: "phrase",
    level: "7-8",
    question: "The new system will be introduced gradually.",
    answer: "The software will be phased in over time.",
    distractors: [
      "The new system will be introduced immediately to all staff.",
      "The software will be phased out over time.",
      "The software will be tested gradually before a decision is made."
    ],
    pairs: [["will be introduced gradually", "will be phased in over time"], ["system", "software"]],
    explain: "« phase in » = introduire progressivement. Attention : « phase out » signifie supprimer progressivement. Piège de mots-clés : la 1re option garde « new system will be introduced » mais dit « immediately »."
  },
  {
    id: "p-040",
    skill: "reading",
    topic: "Job ads",
    type: "phrase",
    level: "6-7",
    question: "The successful candidate will be expected to work flexible hours.",
    answer: "Whoever gets the job should be prepared to change their working times when necessary.",
    distractors: [
      "The successful candidate will be able to choose flexible hours.",
      "Whoever gets the job will work a fixed timetable from nine to five.",
      "Whoever gets the job will be expected to travel abroad regularly."
    ],
    pairs: [["the successful candidate", "whoever gets the job"], ["will be expected to", "should be prepared to"], ["work flexible hours", "change their working times when necessary"]],
    explain: "« successful candidate » = « whoever gets the job ». Piège de mots-clés : la 1re option garde « successful candidate… flexible hours » mais transforme l'obligation de l'employeur en liberté du salarié."
  },
  {
    id: "p-041",
    skill: "reading",
    topic: "Consumer rights",
    type: "phrase",
    level: "7-8",
    question: "The company refused to accept responsibility for the delay.",
    answer: "The firm would not admit that it was at fault for the hold-up.",
    distractors: [
      "The company accepted responsibility for the delay and offered compensation.",
      "The firm admitted it was at fault but refused to pay compensation.",
      "The company refused to deliver the goods until payment was received."
    ],
    pairs: [["company", "firm"], ["refused to accept responsibility", "would not admit that it was at fault"], ["delay", "hold-up"]],
    explain: "« accept responsibility » = « admit it was at fault ». Piège de mots-clés : la 1re option reprend « accepted responsibility for the delay » au sens inverse, la 3e garde « company refused to »."
  },
  {
    id: "p-042",
    skill: "reading",
    topic: "Insurance",
    type: "phrase",
    level: "6-7",
    question: "You should keep your receipts in case you need to make a claim.",
    answer: "Hold on to proof of purchase so that you can request compensation if necessary.",
    distractors: [
      "You should make a claim as soon as you lose your receipts.",
      "Proof of purchase is not needed when requesting compensation.",
      "Hold on to your policy documents until the end of the year."
    ],
    pairs: [["keep", "hold on to"], ["receipts", "proof of purchase"], ["make a claim", "request compensation"], ["in case you need to", "if necessary"]],
    explain: "« keep » = « hold on to » et « make a claim » = « request compensation ». Piège de mots-clés : la 1re option réutilise « make a claim » et « receipts » mais n'a plus du tout le même sens."
  },
  {
    id: "p-043",
    skill: "reading",
    topic: "Environment",
    type: "phrase",
    level: "7-8",
    question: "Rising sea levels pose a threat to coastal communities.",
    answer: "As the oceans get higher, towns by the shore are in danger.",
    distractors: [
      "Coastal communities pose a threat to sea life.",
      "As the oceans get higher, towns by the shore are attracting more tourists.",
      "Towns by the shore are protected by walls, so higher oceans are no longer a danger."
    ],
    pairs: [["rising sea levels", "the oceans get higher"], ["pose a threat to", "are in danger"], ["coastal communities", "towns by the shore"]],
    explain: "« pose a threat to » = « be in danger » (avec inversion du sujet). Piège de mots-clés : « Coastal communities pose a threat to sea life » garde les expressions clés mais inverse qui menace qui."
  },
  {
    id: "p-044",
    skill: "reading",
    topic: "Sports club",
    type: "phrase",
    level: "5-6",
    question: "Beginners are welcome to join.",
    answer: "People with no experience can sign up.",
    distractors: [
      "Beginners are welcome to watch matches but not to play.",
      "Only experienced players are allowed to sign up.",
      "Beginners are welcome to join after a six-month waiting period."
    ],
    pairs: [["beginners", "people with no experience"], ["are welcome to join", "can sign up"]],
    explain: "« sign up » = s'inscrire = « join ». Pièges de mots-clés : deux options commencent par « Beginners are welcome » mais limitent ou retardent l'inscription."
  },
  {
    id: "p-045",
    skill: "listening",
    topic: "Travel",
    type: "synonym",
    level: "5-6",
    question: "The coach leaves from the main entrance.",
    answer: "So the bus will depart from right outside the front doors, OK?",
    distractors: [
      "Right, the coach won't leave from the main entrance this time, it's the side gate.",
      "So the bus will pick you up from the car park behind the building, OK?",
      "So the bus will drop you off at the front doors on the way back, OK?"
    ],
    pairs: [["coach", "bus"], ["leaves", "depart"], ["main entrance", "front doors"]],
    explain: "« leaves » = « depart » et « main entrance » = « front doors ». Piège de mots-clés : la 1re option répète « coach », « leave », « main entrance » mais avec une négation ; la 3e parle du retour."
  },
  {
    id: "p-046",
    skill: "listening",
    topic: "Courses",
    type: "synonym",
    level: "6-7",
    question: "Students should arrive early on the first day.",
    answer: "On the opening morning, it'd be a good idea to get here a little ahead of time.",
    distractors: [
      "On the opening morning, there's no need to get here before the start time.",
      "Students arriving early on the first day will have to wait outside, I'm afraid.",
      "On the opening morning, it'd be a good idea to bring a packed lunch."
    ],
    pairs: [["should", "it'd be a good idea to"], ["arrive early", "get here a little ahead of time"], ["the first day", "the opening morning"]],
    explain: "« arrive early » = « get here a little ahead of time ». Piège de mots-clés : la 2e option reprend « arriving early on the first day » mais ce n'est pas un conseil."
  },
  {
    id: "p-047",
    skill: "listening",
    topic: "Health",
    type: "synonym",
    level: "6-7",
    question: "The receptionist suggests phoning the pharmacy.",
    answer: "What I'd do is give the chemist a ring.",
    distractors: [
      "The pharmacy will phone you when your prescription's ready, so don't worry.",
      "What I'd do is pop into the chemist on your way home.",
      "What I'd do is give the doctor a ring first."
    ],
    pairs: [["suggests", "what I'd do is"], ["phoning", "give ... a ring"], ["pharmacy", "chemist"]],
    explain: "« pharmacy » = « chemist » (anglais britannique) et « phone » = « give a ring ». Piège de mots-clés : la 1re option contient « pharmacy » et « phone », mais c'est la pharmacie qui appelle."
  },
  {
    id: "p-048",
    skill: "listening",
    topic: "Community events",
    type: "synonym",
    level: "5-6",
    question: "The summer event has been postponed.",
    answer: "I'm afraid we've had to put off the July fair.",
    distractors: [
      "I'm afraid we've had to call off the July fair completely.",
      "I'm afraid we've had to bring the July fair forward by a week.",
      "The summer event hasn't been postponed, whatever you might have heard."
    ],
    pairs: [["postponed", "put off"], ["event", "fair"], ["summer", "July"]],
    explain: "« postpone » = « put off » (reporter). Attention : « call off » = annuler, « bring forward » = avancer. Piège de mots-clés : la 3e option répète « summer event » et « postponed » avec une négation."
  },
  {
    id: "p-049",
    skill: "listening",
    topic: "Sports club",
    type: "synonym",
    level: "7-8",
    question: "The coach was impressed by the team's determination.",
    answer: "Honestly, what really struck me about the squad was how they just refused to give up.",
    distractors: [
      "The coach was impressed by the team's new kit, believe it or not.",
      "Honestly, the squad gave up far too easily in the second half.",
      "Honestly, what struck me was how quickly the squad's fitness improved."
    ],
    pairs: [["was impressed by", "what really struck me"], ["team", "squad"], ["determination", "refused to give up"]],
    explain: "« determination » = « refused to give up ». Piège de mots-clés : « The coach was impressed by the team's… » est repris, mais c'est l'équipement qui impressionne."
  },
  {
    id: "p-050",
    skill: "listening",
    topic: "Workplace",
    type: "word-form",
    level: "6-7",
    question: "The speaker is concerned about the reliability of the new printers.",
    answer: "What worries me is whether the new machines can be relied on, to be honest.",
    distractors: [
      "I'm concerned about the cost of replacing the new printers, to be honest.",
      "To be honest, the new machines have been completely trouble-free.",
      "What worries me is that nobody's been trained to use the new machines."
    ],
    pairs: [["is concerned about", "what worries me"], ["reliability", "can be relied on"], ["printers", "machines"]],
    explain: "Le nom « reliability » devient le verbe « be relied on ». Piège de mots-clés : la 1re option garde « concerned about » et « new printers » mais l'inquiétude porte sur le coût."
  },
  {
    id: "p-051",
    skill: "listening",
    topic: "Banking",
    type: "word-form",
    level: "5-6",
    question: "Applicants must show proof of their identity.",
    answer: "You'll need to bring something that identifies you, like a passport.",
    distractors: [
      "You'll need to bring proof of your address, like a utility bill.",
      "Applicants must show their identity card only if they're under eighteen.",
      "You won't need to bring anything, we can check it all online."
    ],
    pairs: [["must", "you'll need to"], ["show proof", "bring something"], ["identity", "identifies"]],
    explain: "Le nom « identity » devient le verbe « identifies ». Piège de mots-clés : la 2e option reprend « Applicants must show… identity » mais ajoute une condition d'âge."
  },
  {
    id: "p-052",
    skill: "listening",
    topic: "Environment",
    type: "word-form",
    level: "7-8",
    question: "There has been a dramatic decline in the bee population.",
    answer: "What we've seen is that the number of these insects has fallen dramatically.",
    distractors: [
      "There's been a dramatic decline in the use of chemicals that harm bees.",
      "What we've seen is that the number of these insects has fallen slightly.",
      "What we've seen is that these insects are moving to colder regions."
    ],
    pairs: [["dramatic", "dramatically"], ["decline", "has fallen"], ["bee population", "the number of these insects"]],
    explain: "« a dramatic decline » (adjectif + nom) devient « has fallen dramatically » (verbe + adverbe). Piège de mots-clés : la 1re option garde « dramatic decline » et « bees » mais parle des pesticides."
  },
  {
    id: "p-053",
    skill: "listening",
    topic: "Local council",
    type: "active-passive",
    level: "6-7",
    question: "The council will repair the road next month.",
    answer: "So, the street's going to be resurfaced by the local authority within the next few weeks.",
    distractors: [
      "The council will close the road next month while they decide what to do.",
      "So, the street was resurfaced by the local authority a few weeks ago.",
      "So, residents are being asked to pay for the street to be resurfaced."
    ],
    pairs: [["council", "local authority"], ["will repair", "is going to be resurfaced by"], ["road", "street"], ["next month", "within the next few weeks"]],
    explain: "Actif → passif (« … be resurfaced by the local authority »). Piège de mots-clés : la 1re option garde « council… road next month » mais il s'agit de fermer, pas de réparer ; la 2e est au passé."
  },
  {
    id: "p-054",
    skill: "listening",
    topic: "Workplace",
    type: "active-passive",
    level: "7-8",
    question: "Staff were not informed about the changes in advance.",
    answer: "Nobody told us beforehand that any of this was going to happen.",
    distractors: [
      "Staff were informed about the changes in advance by email.",
      "They told us beforehand, but nobody really paid attention.",
      "Nobody asked us beforehand whether we agreed with any of this."
    ],
    pairs: [["were not informed", "nobody told us"], ["in advance", "beforehand"], ["the changes", "any of this"]],
    explain: "Passif négatif → actif avec « Nobody told us ». Piège de mots-clés : la 1re option reprend la question sans « not ». « asked » (consulter) n'est pas « told » (informer)."
  },
  {
    id: "p-055",
    skill: "listening",
    topic: "Travel",
    type: "active-passive",
    level: "5-6",
    question: "Tickets can be bought on board the ferry.",
    answer: "You can just pay the crew once you're on the boat.",
    distractors: [
      "Tickets can't be bought on board the ferry, so book ahead.",
      "You have to pay at the harbour office before you get on the boat.",
      "You can buy snacks from the crew once you're on the boat."
    ],
    pairs: [["can be bought", "you can pay"], ["on board", "once you're on"], ["ferry", "boat"]],
    explain: "Passif → actif : « Tickets can be bought » = « You can pay the crew ». Piège de mots-clés : la 1re option répète la question avec « can't » ; la 3e parle de nourriture, pas de billets."
  },
  {
    id: "p-056",
    skill: "listening",
    topic: "Courses",
    type: "negative",
    level: "6-7",
    question: "No previous experience is necessary.",
    answer: "It's open to complete beginners, so don't worry about that.",
    distractors: [
      "Some previous experience is necessary, I'm afraid.",
      "It's really aimed at people who've done a bit of this before.",
      "It's open to complete beginners, but only if there are spaces left."
    ],
    pairs: [["no previous experience", "complete beginners"], ["is necessary", "it's open to"]],
    explain: "La négation « No experience is necessary » devient une affirmation : « open to complete beginners ». Piège de mots-clés : « Some previous experience is necessary » garde les mots mais dit le contraire."
  },
  {
    id: "p-057",
    skill: "listening",
    topic: "Health",
    type: "negative",
    level: "7-8",
    question: "The treatment is not suitable for children under twelve.",
    answer: "We only use it for patients who are twelve or older.",
    distractors: [
      "The treatment is suitable for children under twelve if a parent is present.",
      "We only use it for patients who are under twelve.",
      "We only use it for patients over twenty-one."
    ],
    pairs: [["is not suitable for", "we only use it for"], ["children under twelve", "patients who are twelve or older"], ["treatment", "it"]],
    explain: "« not suitable for under twelve » = « only for twelve or older » : la négation devient une restriction. Piège de mots-clés : la 1re option reprend la question en supprimant « not »."
  },
  {
    id: "p-058",
    skill: "listening",
    topic: "Insurance",
    type: "negative",
    level: "6-7",
    question: "The basic policy does not include cover for jewellery.",
    answer: "Rings and necklaces are only protected if you pay extra for the premium plan.",
    distractors: [
      "The basic policy does include cover for jewellery up to five hundred pounds.",
      "Rings and necklaces are protected on every plan, even the cheapest one.",
      "Rings and necklaces aren't protected on any plan we offer, I'm afraid."
    ],
    pairs: [["does not include cover for", "are only protected if you pay extra"], ["jewellery", "rings and necklaces"], ["basic policy", "premium plan"]],
    explain: "« does not include » devient « only… if you pay extra » : la formule de base ne couvre pas les bijoux. Piège de mots-clés : la 1re option répète « basic policy… cover for jewellery » en affirmant le contraire."
  },
  {
    id: "p-059",
    skill: "listening",
    topic: "Community events",
    type: "negative",
    level: "5-6",
    question: "Visitors are not allowed to bring their own food.",
    answer: "Just so you know, you'll have to buy anything you eat from the stalls inside.",
    distractors: [
      "Visitors are allowed to bring their own food but not drinks.",
      "Just so you know, you're welcome to bring a picnic.",
      "Just so you know, the stalls inside only take cash."
    ],
    pairs: [["are not allowed to bring their own food", "you'll have to buy anything you eat"], ["visitors", "you"]],
    explain: "L'interdiction est reformulée par l'obligation d'acheter sur place. Piège de mots-clés : « Visitors are allowed to bring their own food » reprend la question sans négation."
  },
  {
    id: "p-060",
    skill: "listening",
    topic: "Travel",
    type: "general-specific",
    level: "6-7",
    question: "The tour includes visits to several historic buildings.",
    answer: "We'll be stopping at the old castle, the cathedral and the eighteenth-century market hall.",
    distractors: [
      "The tour includes a talk about historic buildings, but we won't go inside any.",
      "We'll be stopping at the modern art gallery and the new shopping centre.",
      "We'll only have time to stop at the castle, I'm afraid."
    ],
    pairs: [["includes visits to", "we'll be stopping at"], ["several historic buildings", "the old castle, the cathedral and the eighteenth-century market hall"]],
    explain: "« several historic buildings » = trois lieux anciens précis. Piège de mots-clés : la 1re option garde « tour includes… historic buildings » mais sans visite ; la 3e n'en cite qu'un."
  },
  {
    id: "p-061",
    skill: "listening",
    topic: "Workplace",
    type: "general-specific",
    level: "6-7",
    question: "The new employee will need some equipment.",
    answer: "We'll have to sort out a laptop, a desk phone and a security pass for her.",
    distractors: [
      "The new employee will need some training before using the equipment.",
      "She's bringing her own laptop, so we don't need to sort anything out.",
      "We'll have to sort out a parking space for her as well."
    ],
    pairs: [["will need", "we'll have to sort out"], ["some equipment", "a laptop, a desk phone and a security pass"], ["the new employee", "her"]],
    explain: "« some equipment » (général) = ordinateur, téléphone, badge (précis). Piège de mots-clés : la 1re option reprend « new employee will need some… equipment » mais le besoin porte sur la formation."
  },
  {
    id: "p-062",
    skill: "listening",
    topic: "Environment",
    type: "general-specific",
    level: "7-8",
    question: "The project volunteers monitor local wildlife.",
    answer: "Basically, we keep a record of the otters, kingfishers and frogs along this stretch of the river.",
    distractors: [
      "The project volunteers feed local wildlife during the winter.",
      "Basically, we plant trees along this stretch of the river.",
      "Basically, we count the people who fish along this stretch of the river."
    ],
    pairs: [["monitor", "keep a record of"], ["local wildlife", "the otters, kingfishers and frogs along this stretch"], ["the project volunteers", "we"]],
    explain: "« monitor » = « keep a record of » et « wildlife » = des animaux précis. Piège de mots-clés : la 1re option garde « volunteers… local wildlife » mais l'action est de nourrir, pas d'observer."
  },
  {
    id: "p-063",
    skill: "listening",
    topic: "Science",
    type: "general-specific",
    level: "7-8",
    question: "The professor's research focuses on renewable energy.",
    answer: "Her work's mainly about how we can get more power from the wind and the tides.",
    distractors: [
      "The professor's research was paid for by a renewable energy company.",
      "Her work's mainly about reducing the amount of power that homes use.",
      "Her work's mainly about the history of coal mining in the region."
    ],
    pairs: [["research", "work"], ["focuses on", "is mainly about"], ["renewable energy", "power from the wind and the tides"]],
    explain: "« renewable energy » (général) = vent et marées (précis). Piège de mots-clés : la 1re option garde « professor's research » et « renewable energy » mais parle du financement, pas du sujet."
  },
  {
    id: "p-064",
    skill: "listening",
    topic: "Banking",
    type: "number-time",
    level: "5-6",
    question: "The bank closes at 4.30 p.m.",
    answer: "We shut at half past four in the afternoon.",
    distractors: [
      "We shut at a quarter past four in the afternoon.",
      "The cash machine closes at 4.30, but we're open until six.",
      "We shut at four, then open again at half past for appointments."
    ],
    pairs: [["closes", "shut"], ["4.30 p.m.", "half past four in the afternoon"]],
    explain: "« 4.30 » se dit « half past four ». Piège de mots-clés : la 2e option répète « closes at 4.30 » mais pour le distributeur ; « quarter past » = 4 h 15."
  },
  {
    id: "p-065",
    skill: "listening",
    topic: "Rental",
    type: "number-time",
    level: "5-6",
    question: "The deposit is £1,200.",
    answer: "It's twelve hundred pounds for the security payment.",
    distractors: [
      "It's one thousand and twenty pounds for the security payment.",
      "The rent is £1,200 a month, and the deposit's on top of that.",
      "It's twelve hundred pounds for the first month's rent."
    ],
    pairs: [["deposit", "security payment"], ["£1,200", "twelve hundred pounds"]],
    explain: "« twelve hundred » = 1 200 (façon courante de dire ce nombre à l'oral). Piège de mots-clés : la 2e option répète « £1,200 » et « deposit » mais le montant concerne le loyer ; 1 020 ≠ 1 200."
  },
  {
    id: "p-066",
    skill: "listening",
    topic: "Travel",
    type: "number-time",
    level: "6-7",
    question: "The flight takes approximately 90 minutes.",
    answer: "You'll be in the air for about an hour and a half.",
    distractors: [
      "The flight's delayed by approximately 90 minutes, I'm afraid.",
      "You'll be in the air for about an hour and fifteen minutes.",
      "You need to check in about an hour and a half before you take off."
    ],
    pairs: [["the flight takes", "you'll be in the air"], ["approximately", "about"], ["90 minutes", "an hour and a half"]],
    explain: "« 90 minutes » = « an hour and a half ». Piège de mots-clés : la 1re option garde « flight… approximately 90 minutes » mais c'est un retard ; la 3e parle de l'enregistrement."
  },
  {
    id: "p-067",
    skill: "listening",
    topic: "Courses",
    type: "number-time",
    level: "6-7",
    question: "Classes run fortnightly on Wednesdays.",
    answer: "We meet every other Wednesday.",
    distractors: [
      "We meet twice a week, on Wednesdays and Fridays.",
      "We meet every Wednesday for two hours.",
      "Classes run for a fortnight, starting on a Wednesday."
    ],
    pairs: [["fortnightly", "every other"], ["classes run", "we meet"]],
    explain: "« fortnightly » = toutes les deux semaines = « every other Wednesday ». Piège de mots-clés : « Classes run for a fortnight » garde les mots mais parle de durée totale, pas de fréquence."
  },
  {
    id: "p-068",
    skill: "listening",
    topic: "History",
    type: "number-time",
    level: "7-8",
    question: "The castle was completed in the early 1600s.",
    answer: "The building work was finally finished in the first decade or so of the seventeenth century.",
    distractors: [
      "The building work was finally finished in the early sixteenth century.",
      "The castle was begun in the early 1600s, but it was never really completed.",
      "The building work was finally finished in the late seventeenth century."
    ],
    pairs: [["was completed", "was finally finished"], ["early", "first decade or so"], ["1600s", "seventeenth century"]],
    explain: "Les années 1600 = le XVIIe siècle (« seventeenth century »), pas le XVIe. Piège de mots-clés : la 2e option répète « castle… early 1600s… completed » mais dit que le château n'a jamais été achevé."
  },
  {
    id: "p-069",
    skill: "listening",
    topic: "Workplace",
    type: "phrase",
    level: "6-7",
    question: "The manager will look into the complaint.",
    answer: "Leave it with me, I'll find out exactly what happened with your problem.",
    distractors: [
      "The manager won't look into the complaint until next month.",
      "I'm afraid there's nothing I can do about your problem.",
      "I'll pass your problem on to head office and they'll deal with it."
    ],
    pairs: [["look into", "find out exactly what happened"], ["complaint", "your problem"], ["will", "leave it with me, I'll"]],
    explain: "« look into » = enquêter = « find out what happened ». Piège de mots-clés : la 1re option garde « manager… look into the complaint » mais repousse l'action ; la 3e confie l'affaire au siège."
  },
  {
    id: "p-070",
    skill: "listening",
    topic: "Health",
    type: "phrase",
    level: "6-7",
    question: "Patients should cut down on salt.",
    answer: "You really ought to reduce your sodium intake.",
    distractors: [
      "You really ought to cut out sodium completely.",
      "Patients should cut down on sugar rather than salt.",
      "You really ought to increase the amount of water you drink."
    ],
    pairs: [["should", "ought to"], ["cut down on", "reduce"], ["salt", "sodium intake"]],
    explain: "« cut down on » = réduire, alors que « cut out » = supprimer totalement. Piège de mots-clés : la 2e option garde « Patients should cut down on… salt » mais vise le sucre."
  },
  {
    id: "p-071",
    skill: "listening",
    topic: "Community events",
    type: "phrase",
    level: "5-6",
    question: "The organisers need more people to help.",
    answer: "We're really short of volunteers this year.",
    distractors: [
      "We've got more than enough volunteers this year, thanks.",
      "The organisers need more people to buy tickets.",
      "We're really short of money for prizes this year."
    ],
    pairs: [["need more", "are short of"], ["people to help", "volunteers"], ["the organisers", "we"]],
    explain: "« be short of » = manquer de, donc avoir besoin de plus. Piège de mots-clés : « The organisers need more people to… » est repris mais pour acheter des billets."
  },
  {
    id: "p-072",
    skill: "listening",
    topic: "Consumer rights",
    type: "phrase",
    level: "7-8",
    question: "The customer intends to take the matter further.",
    answer: "If this isn't sorted out, I'm going to escalate my complaint to the ombudsman.",
    distractors: [
      "The customer intends to drop the matter if she gets an apology.",
      "If this isn't sorted out, I'll just shop somewhere else from now on.",
      "I'm happy to let it go now that you've apologised."
    ],
    pairs: [["intends to", "I'm going to"], ["take the matter further", "escalate my complaint"]],
    explain: "« take the matter further » = porter plainte plus haut (« escalate »). Piège de mots-clés : la 1re option garde « customer intends to… the matter » mais dit qu'elle abandonnera."
  }
];
