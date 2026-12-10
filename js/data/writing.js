export default {
  task1: [
    // ---------------------------------------------------------------- FORMAL
    {
      id: "w1-1",
      register: "formal",
      situation: "complaint",
      prompt: `<p>You recently bought a washing machine from an online store. When it was delivered, there was a problem.</p><p>Write a letter to the customer services manager. In your letter</p><ul><li>give details of your order</li><li>explain what the problem was</li><li>say what you would like the company to do</li></ul><p>Write at least 150 words. You do NOT need to write any addresses. Begin your letter as follows: <strong>Dear Sir or Madam,</strong></p>`,
      model: `<p>Dear Sir or Madam,</p><p>I am writing to complain about a washing machine that I ordered from your website and which was delivered to my home last Thursday, 14 March.</p><p>The order, reference number WM-48213, was for a Selcor 8kg model priced at £429, and I chose your premium delivery option, which promised installation within two hours of arrival. Unfortunately, neither the product nor the service met that standard.</p><p>When the drivers unpacked the machine, I immediately noticed that the door seal was torn and that the front panel had a deep dent. Despite this, they insisted that they were not authorised to take it back and left without connecting it. As a result, I have had no working machine for almost a week, and my family has had to rely on a launderette at considerable expense.</p><p>I would therefore be grateful if you could arrange for a replacement to be delivered and properly installed within the next seven days, and refund the £35 I paid for premium delivery. I would also appreciate written confirmation of these arrangements.</p><p>I look forward to your prompt reply.</p><p>Yours faithfully,<br>Daniel Mensah</p>`,
      plan: [
        "§1 But de la lettre dès la 1re phrase : je me plains d'une machine livrée (date).",
        "§2 Puce 1 — détails de la commande : référence, modèle, prix, option de livraison payée.",
        "§3 Puce 2 — le problème précis (joint déchiré, bosse) + conséquence concrète (une semaine sans machine, laverie payante).",
        "§4 Puce 3 — ce que je veux : remplacement + installation sous 7 jours + remboursement de la livraison + confirmation écrite.",
        "Clôture : I look forward to your prompt reply. / Yours faithfully, + nom complet."
      ],
      keyPhrases: [
        "I am writing to complain about ...",
        "The order, reference number ..., was for ...",
        "Unfortunately, neither the product nor the service met that standard.",
        "Despite this, they insisted that ...",
        "As a result, I have had no ... for almost a week.",
        "I would therefore be grateful if you could arrange for ...",
        "I would also appreciate written confirmation of ...",
        "I look forward to your prompt reply."
      ],
      notes: "Registre formel : destinataire inconnu → « Dear Sir or Madam » + « Yours faithfully ». Jamais « Yours sincerely » ici. Aucune contraction (I am, not I'm). Le but (complain) apparaît dans la 1re ligne : l'examinateur doit le comprendre immédiatement. Piège n°1 : rester vague. Donnez des détails vérifiables (référence, prix, date). Piège n°2 : être agressif. On peut être ferme (« I would therefore be grateful if... ») sans insulter. Piège n°3 : oublier la demande précise : dites ce que vous voulez ET dans quel délai."
    },
    {
      id: "w1-2",
      register: "formal",
      situation: "application",
      prompt: `<p>You saw an advertisement in a local newspaper for a part-time job as a weekend receptionist at a hotel.</p><p>Write a letter to the hotel manager. In your letter</p><ul><li>say which job you are applying for and where you saw it</li><li>describe your relevant experience and skills</li><li>explain when you would be available for an interview</li></ul><p>Write at least 150 words. You do NOT need to write any addresses. Begin your letter as follows: <strong>Dear Sir or Madam,</strong></p>`,
      model: `<p>Dear Sir or Madam,</p><p>I am writing to apply for the position of weekend receptionist at the Harbour View Hotel, which was advertised in the Westbridge Gazette on 3 May.</p><p>For the past two years, I have worked as a part-time sales assistant in a busy department store, where I deal with customer enquiries, handle payments and resolve complaints. Before that, I spent a summer at the front desk of a guesthouse run by a family friend, so I am familiar with booking systems and guest check-in procedures. In addition, I speak French and Ewe fluently and have a good working knowledge of Spanish, which I believe would be an asset in a hotel that welcomes many international visitors.</p><p>I am currently studying accounting on weekdays, which is why weekend work would suit me perfectly. I am reliable and punctual, and I genuinely enjoy working in a team.</p><p>I would be available for an interview on any weekday afternoon after 2 p.m. or on Saturday mornings. I have enclosed my CV and the details of two referees.</p><p>Thank you for considering my application.</p><p>Yours faithfully,<br>Kossi Agbeko</p>`,
      plan: [
        "§1 Poste visé + où et quand j'ai vu l'annonce (puce 1).",
        "§2 Expérience pertinente : emploi actuel (contact client), expérience d'accueil, langues → lien avec un hôtel international (puce 2).",
        "§3 Pourquoi ce poste me convient (études en semaine) + qualités personnelles.",
        "§4 Disponibilités précises pour l'entretien (puce 3) + CV joint.",
        "Clôture polie : Thank you for considering my application. / Yours faithfully,"
      ],
      keyPhrases: [
        "I am writing to apply for the position of ...",
        "which was advertised in ... on ...",
        "For the past two years, I have worked as ...",
        "I am familiar with ...",
        "I have a good working knowledge of ...",
        "which I believe would be an asset in ...",
        "I would be available for an interview on ...",
        "I have enclosed my CV.",
        "Thank you for considering my application."
      ],
      notes: "Lettre de candidature = formelle même si l'annonce est dans un petit journal. Ne racontez pas toute votre vie : choisissez 2-3 expériences et RELIEZ-les au poste (« which I believe would be an asset »). Utilisez le present perfect pour une expérience qui continue (I have worked... for two years) — erreur très fréquente chez les francophones : « I work here since 2022 » est faux. Les disponibilités doivent être concrètes (jours, heures). Pas de « Hope to hear from you soon » trop familier."
    },
    {
      id: "w1-3",
      register: "formal",
      situation: "request",
      prompt: `<p>You want to take an evening course at a local college, but the college website does not give enough information about it.</p><p>Write a letter to the course administrator. In your letter</p><ul><li>say which course you are interested in</li><li>explain why you want to take this course</li><li>ask for the information you need</li></ul><p>Write at least 150 words. You do NOT need to write any addresses. Begin your letter as follows: <strong>Dear Sir or Madam,</strong></p>`,
      model: `<p>Dear Sir or Madam,</p><p>I am writing to enquire about the Introduction to Web Design evening course which, according to your website, is due to start in September.</p><p>I currently work as an administrative assistant for a small travel agency, and I have recently been asked to help update our company website. Although I am comfortable with basic software, I have no formal training in design or coding, and I would like to gain the practical skills needed to take on this responsibility with confidence. In the longer term, I hope the course might also lead to a more technical role.</p><p>Unfortunately, your website does not answer several of my questions. Firstly, could you tell me how many evenings per week the classes take place and at what time they finish? As I work until 6 p.m., I need to be sure that I can arrive on time. Secondly, I would like to know whether the fee of £320 includes software and materials. Finally, is a certificate awarded at the end of the course, and is it recognised by employers?</p><p>I would be grateful for any further details you can provide.</p><p>Yours faithfully,<br>Ama Dossou</p>`,
      plan: [
        "§1 But : demande d'informations + nom exact du cours (puce 1).",
        "§2 Pourquoi ce cours : situation professionnelle actuelle + besoin concret + objectif à long terme (puce 2).",
        "§3 Questions précises, annoncées par Firstly / Secondly / Finally, chacune justifiée si possible (puce 3).",
        "Clôture : I would be grateful for any further details... / Yours faithfully,"
      ],
      keyPhrases: [
        "I am writing to enquire about ...",
        "according to your website, ...",
        "I have recently been asked to ...",
        "I would like to gain the practical skills needed to ...",
        "Could you tell me how many / whether ...?",
        "I would like to know whether ...",
        "I need to be sure that ...",
        "I would be grateful for any further details you can provide."
      ],
      notes: "Pour une demande, l'erreur classique est de poser une seule question vague (« Can you give me information? »). Posez 3 questions précises et variez la forme : questions indirectes (Could you tell me how many... / I would like to know whether...) = bonus en grammaire. Attention à l'ordre des mots dans la question indirecte : « Could you tell me what time they finish? » et non « what time do they finish ». « Enquire about » = formel ; « ask about » est acceptable mais moins soutenu."
    },
    {
      id: "w1-4",
      register: "formal",
      situation: "information",
      prompt: `<p>A local newspaper is preparing a series of articles about community projects and has asked readers to send in information.</p><p>Write a letter to the editor about a project in your area. In your letter</p><ul><li>describe the project</li><li>explain how it has helped local people</li><li>say how readers could get involved</li></ul><p>Write at least 150 words. You do NOT need to write any addresses. Begin your letter as follows: <strong>Dear Sir or Madam,</strong></p>`,
      model: `<p>Dear Sir or Madam,</p><p>I am writing in response to your request for information about community projects, as I would like to tell your readers about the Greenway Community Garden in Northfield.</p><p>The project began three years ago, when a group of residents obtained permission from the council to transform an abandoned car park into a shared garden. Today, the site contains over forty vegetable plots, a small orchard and a covered area where free workshops are held on composting and healthy cooking.</p><p>The garden has made a real difference to the neighbourhood. Many families who live in flats without outdoor space can now grow their own food, which has helped them to cut their shopping bills. Moreover, the weekly sessions for retired people have reduced loneliness among older residents, several of whom now run workshops themselves.</p><p>Readers who would like to take part are very welcome. Volunteers are needed every Saturday morning, and no experience is required. Local businesses can also support the project by donating tools or seeds. Further details are available from the garden coordinator on 01632 555418.</p><p>Yours faithfully,<br>Grace Lawson</p>`,
      plan: [
        "§1 Pourquoi j'écris : réponse à l'appel du journal + nom du projet.",
        "§2 Puce 1 — description : origine (quand, qui, comment) puis situation actuelle (chiffres, équipements).",
        "§3 Puce 2 — bénéfices concrets pour 2 groupes différents (familles, personnes âgées).",
        "§4 Puce 3 — comment participer : bénévoles, entreprises, contact.",
        "Clôture : Yours faithfully, + nom."
      ],
      keyPhrases: [
        "I am writing in response to your request for ...",
        "I would like to tell your readers about ...",
        "The project began three years ago, when ...",
        "The garden has made a real difference to ...",
        "which has helped them to ...",
        "Moreover, ...",
        "Readers who would like to take part are very welcome.",
        "Further details are available from ..."
      ],
      notes: "Lettre d'information à un journal : formelle, mais le ton peut être enthousiaste. Le piège est de décrire sans montrer l'impact : donnez des exemples précis de personnes aidées (le critère Task Achievement exige que chaque puce soit « fully developed »). Utilisez des relatives non-définissantes (« several of whom... », « which has helped... ») : excellent pour la note GRA. Évitez les listes télégraphiques : écrivez des phrases complètes."
    },
    // ---------------------------------------------------------------- SEMI-FORMAL
    {
      id: "w1-5",
      register: "semi-formal",
      situation: "apology",
      prompt: `<p>Last week you missed an important meeting with a client that your manager, Mrs Reid, had arranged. You did not tell anyone in advance.</p><p>Write a letter to your manager. In your letter</p><ul><li>apologise and explain why you missed the meeting</li><li>say what you have done since then to improve the situation</li><li>suggest arrangements for a new meeting</li></ul><p>Write at least 150 words. You do NOT need to write any addresses. Begin your letter as follows: <strong>Dear Mrs Reid,</strong></p>`,
      model: `<p>Dear Mrs Reid,</p><p>I am writing to apologise sincerely for missing last Tuesday's meeting with the representatives from Carlton Supplies, and for not letting you know in advance.</p><p>On the morning of the meeting, my son's school phoned to say that he had been taken ill and needed to be collected immediately. In the rush to get him to the doctor, I completely forgot to inform you or the team. I realise that this put you in a very awkward position, and I deeply regret the impression it may have given our visitors.</p><p>Since then, I have contacted Mr Fuller at Carlton Supplies personally to explain what happened, and he was very understanding. I have also emailed him the pricing proposal that I was due to present, so that his team can review it in the meantime.</p><p>If it is convenient for you, I would suggest holding a new meeting at our office early next week, perhaps on Monday or Tuesday afternoon. I would be happy to prepare a short written summary beforehand so that it runs efficiently.</p><p>Once again, please accept my apologies.</p><p>Yours sincerely,<br>Kofi Amouzou</p>`,
      plan: [
        "§1 Excuses immédiates et claires (ce que j'ai manqué + ne pas avoir prévenu).",
        "§2 Puce 1 — raison crédible et précise + reconnaître les conséquences pour la manager.",
        "§3 Puce 2 — actions déjà faites (appel au client, envoi du document).",
        "§4 Puce 3 — proposition concrète : lieu, jours, préparation.",
        "Clôture : Once again, please accept my apologies. / Yours sincerely,"
      ],
      keyPhrases: [
        "I am writing to apologise sincerely for ...",
        "for not letting you know in advance",
        "I realise that this put you in a very awkward position.",
        "I deeply regret ...",
        "Since then, I have contacted ... personally to explain ...",
        "so that ... can review it in the meantime",
        "If it is convenient for you, I would suggest ...",
        "Once again, please accept my apologies."
      ],
      notes: "Semi-formel : on connaît le nom → « Dear Mrs Reid » + « Yours sincerely ». Pas de prénom, pas de contractions, mais un ton plus personnel qu'une lettre formelle. Une bonne excuse = (1) s'excuser, (2) expliquer sans se justifier à l'excès, (3) reconnaître l'impact sur l'autre, (4) réparer. Utilisez le present perfect pour les actions récentes qui ont un résultat maintenant (I have contacted..., I have emailed...). Ne commencez pas par la raison : l'excuse vient en premier."
    },
    {
      id: "w1-6",
      register: "semi-formal",
      situation: "request",
      prompt: `<p>You would like to take a part-time course which would mean changing your working hours.</p><p>Write a letter to your manager, Mr Owusu. In your letter</p><ul><li>describe the course you want to take</li><li>explain how it would benefit your work</li><li>suggest how you could change your working hours</li></ul><p>Write at least 150 words. You do NOT need to write any addresses. Begin your letter as follows: <strong>Dear Mr Owusu,</strong></p>`,
      model: `<p>Dear Mr Owusu,</p><p>I am writing to ask whether it would be possible to adjust my working hours for the next six months so that I can attend a part-time course.</p><p>The course, a Certificate in Project Management, is run by Lakeside College on Wednesday and Friday afternoons from 2 p.m. to 5 p.m. It covers planning, budgeting and risk assessment, and it ends with a practical project which participants complete in their own workplace.</p><p>I am confident that the qualification would benefit both me and the department. As you know, I have been coordinating the move to our new ordering system, and I have realised that I lack formal training in scheduling and managing budgets. The skills I would gain would allow me to lead similar projects more efficiently, and I could base my final assignment on one of our own planned improvements.</p><p>To make up the six hours I would miss each week, I would propose starting at 7.30 a.m. instead of 9 a.m. from Monday to Thursday. I would, of course, remain available by phone for anything urgent.</p><p>I would be grateful if we could discuss this at your convenience.</p><p>Yours sincerely,<br>Efua Lawson</p>`,
      plan: [
        "§1 Demande directe : modifier mes horaires pendant 6 mois pour suivre un cours.",
        "§2 Puce 1 — le cours : nom, organisme, jours/horaires, contenu.",
        "§3 Puce 2 — bénéfice pour l'entreprise (pas seulement pour moi) avec un exemple concret.",
        "§4 Puce 3 — proposition chiffrée qui compense les heures perdues + disponibilité en cas d'urgence.",
        "Clôture : demande d'entretien poli / Yours sincerely,"
      ],
      keyPhrases: [
        "I am writing to ask whether it would be possible to ...",
        "so that I can attend ...",
        "It covers ..., and it ends with ...",
        "I am confident that the qualification would benefit both me and the department.",
        "As you know, I have been ...",
        "The skills I would gain would allow me to ...",
        "To make up the hours I would miss, I would propose ...",
        "I would be grateful if we could discuss this at your convenience."
      ],
      notes: "Ici, le lecteur doit dire « oui » : montrez l'intérêt pour LUI (l'équipe, l'entreprise). Les chiffres doivent être cohérents (6 heures manquées = 6 heures rattrapées) : un examinateur remarque les incohérences. Le conditionnel (would) adoucit la demande : « I would propose », « The skills I would gain ». Évitez « I want to change my hours » : trop direct pour une lettre à un supérieur."
    },
    {
      id: "w1-7",
      register: "semi-formal",
      situation: "thanks",
      prompt: `<p>You recently visited a branch of your company in another country. A colleague there, Ms Laurent, organised your visit.</p><p>Write a letter to Ms Laurent. In your letter</p><ul><li>thank her for organising the visit</li><li>say what you found most useful</li><li>invite her to visit your branch</li></ul><p>Write at least 150 words. You do NOT need to write any addresses. Begin your letter as follows: <strong>Dear Ms Laurent,</strong></p>`,
      model: `<p>Dear Ms Laurent,</p><p>I am writing to thank you for organising my visit to the Lyon office last week. Your careful planning meant that every part of the trip ran smoothly, from the airport transfer on the first morning to the team dinner on my final evening.</p><p>The most valuable part of the visit was undoubtedly the two days I spent with your customer service team. Seeing how they use a shared online system to track every complaint until it is resolved was extremely instructive, and I have already presented the idea to my own manager. She was so impressed that we are now planning a three-month trial of a similar system here in Accra.</p><p>I would be delighted to return your hospitality. Would you be interested in visiting our branch in the autumn? October would be ideal, as the weather is pleasant and our new training centre will have opened by then. I would be happy to arrange meetings with the relevant departments and to show you something of the city.</p><p>Thank you once again for your generosity and your time.</p><p>Yours sincerely,<br>Senam Kpodar</p>`,
      plan: [
        "§1 Remerciement immédiat + un détail qui montre que l'organisation était soignée (puce 1).",
        "§2 Ce qui a été le plus utile + conséquence concrète dans mon entreprise (puce 2).",
        "§3 Invitation : période proposée + raison + ce que j'organiserai (puce 3).",
        "Clôture : Thank you once again... / Yours sincerely,"
      ],
      keyPhrases: [
        "I am writing to thank you for ...",
        "Your careful planning meant that ...",
        "The most valuable part of the visit was undoubtedly ...",
        "was extremely instructive",
        "She was so impressed that ...",
        "I would be delighted to return your hospitality.",
        "Would you be interested in ...?",
        "will have opened by then",
        "Thank you once again for your generosity and your time."
      ],
      notes: "Une lettre de remerciement faible se limite à « Thank you very much, it was great ». Pour un band 7+, expliquez POURQUOI c'était utile et ce que cela a changé. Structures à remarquer : « so impressed that... » (conséquence), « will have opened by then » (futur antérieur) — c'est ce genre de variété qui fait monter la note GRA. Ms = forme neutre pour une femme quand on ne connaît pas sa situation."
    },
    {
      id: "w1-8",
      register: "semi-formal",
      situation: "complaint",
      prompt: `<p>Your neighbour, Mr Dawson, is having building work done on his house, and this is causing problems for you.</p><p>Write a letter to Mr Dawson. In your letter</p><ul><li>explain what the problems are</li><li>describe how they are affecting you</li><li>suggest what he could do</li></ul><p>Write at least 150 words. You do NOT need to write any addresses. Begin your letter as follows: <strong>Dear Mr Dawson,</strong></p>`,
      model: `<p>Dear Mr Dawson,</p><p>I hope you are well. I am writing about the renovation work on your house, which I understand is due to continue for several more weeks.</p><p>I appreciate that building work is bound to cause some disturbance, but a few issues have become difficult to manage. The builders often start using power tools as early as 7 a.m., even at weekends, and the skip outside your gate frequently blocks part of my driveway. In addition, a fine layer of dust now covers my garden furniture and car most days.</p><p>These problems are affecting my family more than you may realise. I work night shifts at the hospital twice a week, so the early noise makes it almost impossible for me to sleep. On two occasions I have also been late for work because I could not get my car out.</p><p>I wonder whether you could ask the builders to begin after 9 a.m. at weekends and to keep the skip clear of my driveway. Covering the scaffolding with protective sheeting might also reduce the dust.</p><p>I am sure we can sort this out amicably.</p><p>Yours sincerely,<br>Abla Sossou</p>`,
      plan: [
        "§1 Ouverture polie + sujet de la lettre (les travaux).",
        "§2 Puce 1 — reconnaître que des travaux dérangent forcément, puis 3 problèmes précis (bruit, benne, poussière).",
        "§3 Puce 2 — impact personnel concret (travail de nuit, sommeil, retards).",
        "§4 Puce 3 — suggestions formulées poliment (I wonder whether..., might also...).",
        "Clôture conciliante : I am sure we can sort this out amicably. / Yours sincerely,"
      ],
      keyPhrases: [
        "I hope you are well.",
        "I am writing about ...",
        "I appreciate that ... is bound to cause some disturbance, but ...",
        "have become difficult to manage",
        "These problems are affecting my family more than you may realise.",
        "makes it almost impossible for me to ...",
        "I wonder whether you could ...",
        "... might also reduce ...",
        "I am sure we can sort this out amicably."
      ],
      notes: "Plainte à un voisin = semi-formel. Vous allez continuer à vivre à côté de lui : le ton doit rester courtois. Technique « concession + problème » : « I appreciate that..., but... ». Les suggestions passent par des formes indirectes (I wonder whether you could..., ...might help). Évitez les impératifs (« Stop the noise! ») qui font chuter la note Task Achievement pour ton inadapté. Pas de contractions, même si le ton est plus chaleureux."
    },
    // ---------------------------------------------------------------- INFORMAL
    {
      id: "w1-9",
      register: "informal",
      situation: "invitation",
      prompt: `<p>You are organising a party to celebrate an important event in your life.</p><p>Write a letter to a friend, Sam, to invite them. In your letter</p><ul><li>explain what you are celebrating</li><li>describe what you have planned for the party</li><li>tell your friend how to get there</li></ul><p>Write at least 150 words. You do NOT need to write any addresses. Begin your letter as follows: <strong>Dear Sam,</strong></p>`,
      model: `<p>Dear Sam,</p><p>How are things? It's been ages since we last caught up, so I've got some news that I hope will tempt you down for a weekend!</p><p>As you know, I've been studying for my nursing degree for the past three years, and I'm thrilled to say I passed my final exams last week. To celebrate, I'm throwing a party on Saturday 21 June, and it really wouldn't be the same without you.</p><p>I've booked the back room of the Old Mill, a lovely little restaurant by the river. There'll be a buffet with plenty of vegetarian dishes, so don't worry about your diet, and my cousin's band has agreed to play for a couple of hours. Things kick off at seven, but feel free to turn up whenever suits you.</p><p>Getting here is easy. Just take the train to Hadley Junction and give me a ring when you're about ten minutes away, and I'll pick you up from the station. You're more than welcome to stay at mine afterwards, so there's no need to rush back on Sunday.</p><p>Let me know if you can make it. Fingers crossed!</p><p>Best wishes,<br>Leila</p>`,
      plan: [
        "§1 Ouverture amicale (How are things?) + annonce d'une nouvelle.",
        "§2 Puce 1 — ce que je fête (diplôme) + date + pourquoi sa présence compte.",
        "§3 Puce 2 — programme : lieu, repas, musique, heure.",
        "§4 Puce 3 — comment venir + proposition d'hébergement.",
        "Clôture : Let me know if you can make it. / Best wishes, + prénom."
      ],
      keyPhrases: [
        "How are things?",
        "It's been ages since we last caught up.",
        "I'm thrilled to say ...",
        "I'm throwing a party on ...",
        "it really wouldn't be the same without you",
        "Things kick off at seven.",
        "feel free to turn up whenever suits you",
        "You're more than welcome to stay at mine.",
        "Let me know if you can make it."
      ],
      notes: "Informel = prénom (Dear Sam) + Best wishes / Love / All the best + votre prénom seulement. Ici, les contractions sont attendues (I've, it's, you're) : leur absence rend la lettre raide. Les phrasal verbs et expressions idiomatiques (catch up, kick off, turn up) montrent un vocabulaire naturel. Piège : informel ne veut pas dire SMS. Pas de « u », « gonna », « lol », ni d'émojis. La lettre doit rester bien organisée en paragraphes."
    },
    {
      id: "w1-10",
      register: "informal",
      situation: "advice",
      prompt: `<p>A friend of yours, Maya, is planning to move to the city where you live and has asked for your advice.</p><p>Write a letter to Maya. In your letter</p><ul><li>give her advice about where to live</li><li>suggest how she could find a job</li><li>tell her about things to do in her free time</li></ul><p>Write at least 150 words. You do NOT need to write any addresses. Begin your letter as follows: <strong>Dear Maya,</strong></p>`,
      model: `<p>Dear Maya,</p><p>Great to hear from you, and what exciting news! I'm so glad you've finally decided to move here, and of course I'm happy to share what I've learnt.</p><p>If I were you, I'd look for a flat in Riverside or Eastgate. They're both a bit further out than the centre, but rents are much lower and there's a fast tram line into town. I'd avoid the area near the stadium, though, as it gets really noisy on match days.</p><p>As for work, since you've got experience in marketing, I'd sign up with a couple of recruitment agencies as soon as you arrive. It's also worth joining the city's young professionals network online, because loads of jobs here are filled through contacts rather than adverts.</p><p>When you're not working, you'll never be bored! There's a brilliant Saturday market by the harbour, and the hiking trails in the hills are only half an hour away. You could also join my salsa class on Thursdays. It's a great way to make friends.</p><p>Let me know when you're coming and I'll show you around.</p><p>Lots of love,<br>Yawa</p>`,
      plan: [
        "§1 Réaction chaleureuse à la nouvelle.",
        "§2 Puce 1 — quartiers conseillés + raison + quartier à éviter.",
        "§3 Puce 2 — stratégie concrète pour trouver un emploi, reliée à son profil.",
        "§4 Puce 3 — 3 activités variées dont une qu'on peut faire ensemble.",
        "Clôture : proposition d'aide + Lots of love, + prénom."
      ],
      keyPhrases: [
        "Great to hear from you!",
        "If I were you, I'd ...",
        "I'd avoid ..., though.",
        "As for work, ...",
        "It's also worth ...ing ...",
        "loads of jobs are filled through contacts",
        "You could also ...",
        "It's a great way to ...",
        "I'll show you around."
      ],
      notes: "Variez les formes de conseil : If I were you, I'd... / It's worth + -ing / You could... / I'd avoid... Répéter « you should » cinq fois limite votre note LR. « If I were you » (et non « If I was you ») : c'est la forme attendue à l'écrit. Le registre informel autorise « loads of », « brilliant », « though » en fin de phrase. Gardez quand même une logique claire : un paragraphe par puce."
    },
    {
      id: "w1-11",
      register: "informal",
      situation: "thanks",
      prompt: `<p>You recently stayed with a friend for a few days while you were travelling.</p><p>Write a letter to your friend, Tom. In your letter</p><ul><li>thank him for having you to stay</li><li>say what you enjoyed most about your stay</li><li>invite him to come and stay with you</li></ul><p>Write at least 150 words. You do NOT need to write any addresses. Begin your letter as follows: <strong>Dear Tom,</strong></p>`,
      model: `<p>Dear Tom,</p><p>I just wanted to drop you a line to say a huge thank you for putting me up last week. After all the delays on my journey, it was such a relief to arrive at your place and be made to feel so at home.</p><p>I honestly enjoyed every minute, but the highlight was definitely our day trip to the coast. I'd never been on a fishing boat before, and even though I was hopeless at actually catching anything, I loved being out on the water with you and your brother. That seafood barbecue on the beach afterwards was the best meal of my whole trip!</p><p>Now it's my turn to return the favour. Why don't you come over to Lomé in the summer? You could stay in our spare room for as long as you like, and I'd love to show you the Grand Marché and take you to the lagoon at Aného. I promise the food will be just as good!</p><p>Thanks again for everything, and say hello to your family for me.</p><p>All the best,<br>Mawuli</p>`,
      plan: [
        "§1 Remerciement + contexte émotionnel (voyage difficile → accueil chaleureux).",
        "§2 Puce 2 — le meilleur moment, raconté avec un détail vivant (past perfect : I'd never been...).",
        "§3 Puce 3 — invitation : quand, où dormir, ce qu'on fera.",
        "Clôture : Thanks again for everything / All the best, + prénom."
      ],
      keyPhrases: [
        "I just wanted to drop you a line to say ...",
        "a huge thank you for putting me up",
        "it was such a relief to ...",
        "be made to feel so at home",
        "the highlight was definitely ...",
        "even though I was hopeless at ...",
        "Now it's my turn to return the favour.",
        "Why don't you come over ...?",
        "Say hello to your family for me."
      ],
      notes: "Lettre amicale : le lecteur doit « entendre » votre voix. Racontez un souvenir précis plutôt que « everything was nice ». Le past perfect (I'd never been on a boat before) montre une maîtrise des temps. Attention : « put somebody up » = héberger (phrasal verb très naturel). Fin informelle : All the best / Best wishes / Take care / Love. Jamais « Yours faithfully » avec un prénom."
    },
    {
      id: "w1-12",
      register: "informal",
      situation: "information",
      prompt: `<p>You have recently started a new job.</p><p>Write a letter to a friend, Jess, to tell her about it. In your letter</p><ul><li>describe your new job</li><li>explain what you like and dislike about it</li><li>tell her about your plans for the future</li></ul><p>Write at least 150 words. You do NOT need to write any addresses. Begin your letter as follows: <strong>Dear Jess,</strong></p>`,
      model: `<p>Dear Jess,</p><p>Sorry I haven't been in touch for a while. Things have been pretty hectic since I started my new job, and I've finally got a quiet evening to fill you in!</p><p>I'm now working as a junior lab technician at a water treatment company just outside town. Basically, I test samples from local reservoirs to make sure the water's safe to drink, and then I write up short reports for the engineers.</p><p>I really love the hands-on side of it, and my colleagues have been fantastic, always ready to explain things when I get stuck. The only downside is the shift pattern. Once a month I have to work a week of nights, and I'm still struggling to adjust my sleep. I end up wandering round like a zombie!</p><p>As for the future, the company runs a training scheme for staff who want to become fully qualified chemists, so I'm hoping to apply next year. If I get a place, they'll even cover the fees, which would be amazing.</p><p>Anyway, enough about me. How's life with you? Write back soon!</p><p>Take care,<br>Ines</p>`,
      plan: [
        "§1 Excuse pour le silence + annonce du sujet.",
        "§2 Puce 1 — le poste et les tâches concrètes.",
        "§3 Puce 2 — ce que j'aime (2 éléments) puis ce que je n'aime pas (1 élément développé).",
        "§4 Puce 3 — projet d'avenir + condition (If I get a place, ...).",
        "Clôture : question à l'ami + Take care, + prénom."
      ],
      keyPhrases: [
        "Sorry I haven't been in touch for a while.",
        "Things have been pretty hectic since ...",
        "to fill you in",
        "Basically, I ...",
        "I really love the hands-on side of it.",
        "The only downside is ...",
        "I'm still struggling to ...",
        "As for the future, ...",
        "I'm hoping to ...",
        "Anyway, enough about me. How's life with you?"
      ],
      notes: "Pour « like and dislike », traitez les DEUX : beaucoup de candidats oublient la partie négative, ce qui laisse une puce incomplète. Since + passé simple (since I started) avec present perfect dans la principale (Things have been hectic) : structure clé. Terminez en vous tournant vers l'ami (How's life with you?) : c'est naturel dans une lettre informelle et montre que vous maîtrisez le but communicatif."
    }
  ],

  task2: [
    {
      id: "w2-1",
      type: "opinion",
      prompt: `<p>Since the pandemic, many companies have allowed their staff to work from home. Some people now believe that employees should have the right to work from home permanently if they wish.</p><p>To what extent do you agree or disagree?</p><p>Give reasons for your answer and include any relevant examples from your own knowledge or experience.</p><p>Write at least 250 words.</p>`,
      model: `<p>Remote working, once a privilege reserved for a handful of freelancers, has become routine for millions of office employees. While I accept that working from home suits many people and many tasks, I do not believe it should be an unconditional, permanent right, because both organisations and employees lose something important when colleagues never meet.</p><p>There are clear arguments in favour of the idea. The most obvious is time: an employee who no longer commutes for an hour each way gains ten hours a week, which can be spent with family, exercising or simply resting. Home working also widens opportunities for people who find a daily journey difficult, such as parents of young children or those with disabilities. Furthermore, many employers have found that productivity on focused, individual tasks does not fall, and sometimes even rises, when staff are free from office interruptions.</p><p>However, a universal right to remote work would ignore the less visible functions of the workplace. Junior employees, in particular, learn a great deal by observing how experienced colleagues handle a difficult client or solve an unexpected problem, and this informal training is almost impossible to reproduce on a video call. Teams that never meet in person also tend to communicate only about immediate tasks, so trust and the creative exchange of ideas gradually weaken. Finally, not every employee has a quiet space at home, and for some, isolation can harm their mental health.</p><p>In my view, the most sensible approach is a flexible arrangement agreed between each team and its manager, typically combining two or three days at home with regular days in the office. This would preserve the genuine benefits of remote work while protecting the training, collaboration and sense of belonging that only shared spaces provide.</p>`,
      plan: [
        "Intro : paraphrase du sujet + position nuancée annoncée dès la fin de l'intro (en partie d'accord, mais pas comme droit permanent).",
        "§2 Concession : arguments POUR (temps gagné, inclusion, productivité) avec exemples chiffrés.",
        "§3 Argument principal CONTRE : formation informelle des juniors, confiance d'équipe, isolement.",
        "Conclusion : solution concrète (modèle hybride) qui découle logiquement des deux paragraphes."
      ],
      keyPhrases: [
        "once a privilege reserved for ...",
        "While I accept that ..., I do not believe ...",
        "There are clear arguments in favour of ...",
        "widens opportunities for people who ...",
        "However, a universal right to ... would ignore ...",
        "this informal training is almost impossible to reproduce",
        "tend to communicate only about ...",
        "In my view, the most sensible approach is ...",
        "This would preserve ... while protecting ..."
      ],
      notes: "TR : la question est « to what extent » → votre degré d'accord doit être clair dans l'intro ET identique dans la conclusion. Une position nuancée est acceptée à condition d'être cohérente. CC : chaque paragraphe a UNE idée centrale annoncée dans sa 1re phrase (topic sentence). LR : « commute », « productivity », « isolation », « sense of belonging » sont précis ; évitez les formules apprises comme « In this day and age ». GRA : relatives (which can be spent...), propositions concessives (While I accept...), passif (was reserved), structures conditionnelles implicites (This would preserve...)."
    },
    {
      id: "w2-2",
      type: "discussion",
      prompt: `<p>Some people think that parents should teach children how to manage money, while others believe that schools should be responsible for this.</p><p>Discuss both these views and give your own opinion.</p><p>Give reasons for your answer and include any relevant examples from your own knowledge or experience.</p><p>Write at least 250 words.</p>`,
      model: `<p>Financial skills such as budgeting, saving and understanding debt have a direct impact on adult life, yet many young people leave home without them. There is disagreement about who should provide this education. Although parents have an important role to play, I believe schools are better placed to ensure that every child receives it.</p><p>Those who see money management as a family responsibility point out that children learn most from everyday experience. A child who receives a small weekly allowance and has to decide whether to spend it immediately or save for something larger is practising real financial decision-making. Parents can also adapt these lessons to the family's own values and circumstances, for instance by explaining why they are saving for a house or how they cope with an unexpected bill. Such conversations are personal and concrete in a way that classroom lessons rarely are.</p><p>On the other hand, relying on parents alone means that financial knowledge is passed on very unevenly. Many adults struggle with money themselves, and some are reluctant to discuss it openly, so their children inherit the same gaps and habits. Schools, by contrast, can offer a structured programme to all pupils, regardless of background, covering topics such as interest rates, mobile banking fraud and the true cost of borrowing. These lessons can also be linked to mathematics, which makes abstract calculations more meaningful.</p><p>In my opinion, the strongest solution combines the two, but with schools taking the lead. A compulsory, well-designed curriculum would guarantee a basic level of financial literacy for everyone, while parents could reinforce these lessons at home through pocket money and honest discussion. In this way, children would gain both the theoretical knowledge and the practical habits they need to become responsible adults.</p>`,
      plan: [
        "Intro : importance du sujet + les deux camps + mon opinion (l'école, avec soutien des parents).",
        "§2 Vue 1 (parents) : apprentissage par l'expérience (argent de poche), adaptation aux valeurs familiales.",
        "§3 Vue 2 (école) : inégalités entre familles, programme structuré pour tous, lien avec les maths.",
        "Conclusion : mon opinion détaillée — l'école en premier, les parents en renfort."
      ],
      keyPhrases: [
        "have a direct impact on ...",
        "Although parents have an important role to play, I believe ...",
        "are better placed to ...",
        "Those who see ... as ... point out that ...",
        "in a way that classroom lessons rarely are",
        "relying on ... alone means that ...",
        "is passed on very unevenly",
        "regardless of background",
        "by contrast",
        "the strongest solution combines the two"
      ],
      notes: "TR : « Discuss both views AND give your opinion » = trois tâches. Une erreur fréquente est de ne donner son avis qu'à la dernière ligne ; ici il apparaît dès l'intro et est développé en conclusion. Les deux vues doivent être développées de façon équilibrée (environ 80-90 mots chacune). CC : « Those who... », « On the other hand », « by contrast » organisent la comparaison sans répétition mécanique de « Firstly/Secondly ». LR : « financial literacy », « allowance », « reinforce » sont des collocations naturelles. GRA : gérondif sujet (relying on parents alone means...), relatives, conditionnel (would guarantee)."
    },
    {
      id: "w2-3",
      type: "problem-solution",
      prompt: `<p>In many cities around the world, traffic congestion is becoming a serious problem.</p><p>What are the main causes of this problem? What measures could be taken to reduce it?</p><p>Give reasons for your answer and include any relevant examples from your own knowledge or experience.</p><p>Write at least 250 words.</p>`,
      model: `<p>Long queues of vehicles at rush hour have become a familiar sight in cities from Lagos to London. This congestion wastes time, pollutes the air and costs economies billions every year. In this essay, I will examine its main causes and suggest how authorities and individuals could tackle it.</p><p>The root cause is that urban populations are growing much faster than transport networks. As people move to cities in search of work, housing in central areas becomes unaffordable, so many families settle on the outskirts and commute long distances. Where public transport is unreliable or infrequent, private cars and motorbike taxis become the only practical option, and the number of vehicles quickly exceeds what the roads were designed for. Poor planning makes matters worse: when offices, schools and markets are concentrated in a single district, everyone travels in the same direction at the same time.</p><p>Several measures could ease the situation. The most effective long-term solution is investment in fast, affordable mass transit, such as dedicated bus lanes or light rail, because people will only leave their cars if the alternative is genuinely convenient. In the shorter term, city authorities could introduce congestion charges in the busiest areas, as Singapore and Stockholm have done, and use the revenue to fund public transport. Employers also have a part to play, since staggered working hours would spread demand more evenly across the day. Finally, planners should encourage mixed-use neighbourhoods where people can live, work and shop within a short distance.</p><p>In conclusion, traffic congestion results mainly from rapid urban growth combined with inadequate transport and planning. Although no single policy will solve it, a combination of better public transport, pricing measures and smarter urban design could make cities far easier to move around.</p>`,
      plan: [
        "Intro : situation + conséquences en une phrase + annonce du plan (causes puis solutions).",
        "§2 Causes : croissance urbaine → logements en périphérie → longs trajets ; transports publics faibles ; mauvaise planification.",
        "§3 Solutions classées du long terme au court terme : transports de masse, péage urbain (exemples réels), horaires décalés, quartiers mixtes.",
        "Conclusion : résumé causes + solutions, sans nouvelle idée."
      ],
      keyPhrases: [
        "have become a familiar sight",
        "The root cause is that ...",
        "in search of work",
        "settle on the outskirts",
        "exceeds what the roads were designed for",
        "makes matters worse",
        "Several measures could ease the situation.",
        "The most effective long-term solution is ...",
        "Employers also have a part to play.",
        "results mainly from ... combined with ...",
        "Although no single policy will solve it, ..."
      ],
      notes: "TR : chaque solution doit répondre à une cause identifiée (transports faibles → investir dans les transports ; tout le monde part en même temps → horaires décalés). C'est ce lien logique que l'examinateur récompense. Pas besoin de donner votre opinion personnelle dans ce type de sujet, mais vous pouvez hiérarchiser (« The most effective... »). CC : chaîne de cause à effet avec « As..., so... », « Where..., ... ». LR : « congestion charge », « mass transit », « staggered working hours », « mixed-use neighbourhoods ». GRA : inversion de structure (Where public transport is unreliable...), comparatifs, passif."
    },
    {
      id: "w2-4",
      type: "advantages",
      prompt: `<p>Nowadays, many people do most of their shopping and banking online rather than in person.</p><p>Do the advantages of this development outweigh the disadvantages?</p><p>Give reasons for your answer and include any relevant examples from your own knowledge or experience.</p><p>Write at least 250 words.</p>`,
      model: `<p>Over the past decade, smartphones have turned shopping and banking into activities that can be done from a sofa at midnight. While this shift has some drawbacks, particularly for certain groups, I believe its benefits are considerably greater.</p><p>The most significant advantage is convenience. Paying a bill, transferring money to a relative or ordering a spare part for a fridge now takes minutes rather than a trip across town and a long queue. This is especially valuable for people in rural areas, who may live far from a bank branch or a well-stocked shop. Online platforms also make it easier to compare prices, so consumers can find better deals and are less dependent on a single local supplier. In many developing countries, mobile money services have even allowed people who never had a bank account to save and borrow safely for the first time.</p><p>Nevertheless, there are genuine disadvantages. Online fraud has grown rapidly, and older people or those with limited digital skills are often the main targets of fake messages and websites. The decline in physical customers has also led to the closure of many bank branches and small shops, which can damage the life of a neighbourhood. In addition, one-click purchasing can encourage impulse buying and debt.</p><p>However, most of these problems can be reduced. Banks and governments can invest in stronger security and public awareness campaigns, while community centres can offer basic digital training for older citizens. Consumers, too, can learn to set spending limits. By contrast, the time saved and the financial access gained are benefits that would be very difficult to replace.</p><p>Overall, therefore, I am convinced that the advantages of online shopping and banking outweigh the disadvantages, provided that vulnerable users are properly protected.</p>`,
      plan: [
        "Intro : paraphrase + réponse directe à la question (les avantages l'emportent).",
        "§2 Avantages : commodité, zones rurales, comparaison des prix, inclusion financière (mobile money).",
        "§3 Inconvénients : fraude, fermeture des agences et commerces, achats impulsifs.",
        "§4 Pesée : les inconvénients peuvent être réduits, les avantages sont difficiles à remplacer → justification du jugement.",
        "Conclusion : réponse répétée + condition (provided that...)."
      ],
      keyPhrases: [
        "have turned ... into ...",
        "While this shift has some drawbacks, I believe ...",
        "The most significant advantage is ...",
        "This is especially valuable for ...",
        "are less dependent on ...",
        "Nevertheless, there are genuine disadvantages.",
        "has led to the closure of ...",
        "However, most of these problems can be reduced.",
        "benefits that would be very difficult to replace",
        "provided that ..."
      ],
      notes: "TR : la question « Do the advantages outweigh...? » exige un JUGEMENT. Lister avantages et inconvénients sans trancher = Task Response limité à 5-6. Le paragraphe 4 est la clé : il explique POURQUOI les avantages pèsent plus lourd. CC : progression claire Advantage → Nevertheless → However → Overall. LR : « drawbacks », « impulse buying », « financial access », « well-stocked ». GRA : gérondifs sujets (Paying a bill... takes minutes), relatives non-définissantes, « provided that » (condition)."
    },
    {
      id: "w2-5",
      type: "two-part",
      prompt: `<p>People today tend to buy far more clothes, gadgets and other goods than they actually need.</p><p>Why is this the case? Is this a positive or negative development?</p><p>Give reasons for your answer and include any relevant examples from your own knowledge or experience.</p><p>Write at least 250 words.</p>`,
      model: `<p>In many societies, homes are filled with clothes that are rarely worn and devices that are replaced long before they stop working. This pattern of overconsumption has several causes, and in my view its overall impact is negative, both for individuals and for the planet.</p><p>One major reason is that goods have become cheaper and easier to obtain than ever before. Mass production and fast delivery services mean that a new shirt or pair of headphones can arrive the next day for a modest price, so buying feels almost effortless. Marketing has also become far more targeted. Social media platforms track users' interests and show them carefully chosen products, often promoted by influencers who present constant novelty as a normal lifestyle. Finally, many manufacturers release updated models every year or make repairs deliberately difficult, which pushes consumers to replace items that still work.</p><p>Some argue that this trend has benefits, since high consumer spending supports jobs in manufacturing, retail and transport. However, I believe these gains are outweighed by the costs. Producing and shipping goods that are barely used consumes huge amounts of water, energy and raw materials, and much of it ends up in landfill within a few years. On a personal level, the habit of buying to keep up with others can lead to debt and, ironically, rarely brings lasting satisfaction.</p><p>In conclusion, people buy more than they need mainly because products are cheap, heavily advertised and designed to be replaced quickly. Although this supports economic activity in the short term, I consider it a negative development, and both consumers and governments should do more to encourage repair, reuse and more thoughtful purchasing.</p>`,
      plan: [
        "Intro : image concrète + annonce des deux réponses (causes multiples ; évolution négative).",
        "§2 Question 1 — causes : prix bas et livraison rapide, marketing ciblé et influenceurs, obsolescence programmée.",
        "§3 Question 2 — concession (emplois) puis arguments décisifs (environnement, dette, satisfaction).",
        "Conclusion : résumé des deux réponses + recommandation brève."
      ],
      keyPhrases: [
        "This pattern of overconsumption has several causes.",
        "cheaper and easier to obtain than ever before",
        "buying feels almost effortless",
        "Marketing has also become far more targeted.",
        "present constant novelty as a normal lifestyle",
        "Some argue that ..., since ...",
        "these gains are outweighed by the costs",
        "ends up in landfill",
        "the habit of buying to keep up with others",
        "rarely brings lasting satisfaction"
      ],
      notes: "TR : sujet à deux questions → répondez aux DEUX, de façon équilibrée. Beaucoup de candidats écrivent 200 mots sur les causes et 2 lignes sur « positive or negative ». Un paragraphe par question est la structure la plus sûre. CC : « One major reason... also... Finally » pour les causes ; « Some argue... However » pour l'opinion. LR : « overconsumption », « targeted », « landfill », « keep up with others ». GRA : comparatifs (cheaper than ever before), passif (are outweighed), structures avec « so » de conséquence."
    },
    {
      id: "w2-6",
      type: "opinion",
      prompt: `<p>Some people think that university education should be free for all students, whatever their background.</p><p>To what extent do you agree or disagree?</p><p>Give reasons for your answer and include any relevant examples from your own knowledge or experience.</p><p>Write at least 250 words.</p>`,
      model: `<p>Whether higher education should be funded entirely by the state is a question that divides governments and voters alike. Although free tuition sounds fair in principle, I largely disagree with offering it to every student, as I believe public money would achieve more if it were targeted at those who need it most.</p><p>Admittedly, there are strong arguments for universal free tuition. A highly educated workforce benefits the whole of society, since graduates tend to earn more, pay more tax and contribute to progress in fields such as medicine and engineering. Free tuition also removes the fear of debt, which can discourage capable young people from applying, especially if no one in their family has studied at university before.</p><p>However, making university free for everyone is extremely expensive, and the cost is shared by all taxpayers, including many who never benefit from higher education themselves. In practice, students from wealthier families are more likely to reach university in the first place, so a universal subsidy can end up transferring resources from poorer households to richer ones. Furthermore, when funding is spread too thinly, universities may respond by increasing class sizes or cutting staff, which lowers the quality of teaching.</p><p>A fairer alternative would be a means-tested system. Students from low-income families could receive full grants covering both fees and living costs, while those from comfortable backgrounds would contribute according to their parents' income or repay part of the cost once they are earning a good salary. This would protect access for disadvantaged students without placing an unreasonable burden on public finances.</p><p>In conclusion, while I recognise the value of making higher education accessible, I believe targeted support is a more effective and equitable policy than free tuition for all.</p>`,
      plan: [
        "Intro : paraphrase + position claire (plutôt en désaccord) + raison principale (aide ciblée).",
        "§2 Concession : arguments POUR (main-d'œuvre qualifiée, peur de la dette).",
        "§3 Arguments CONTRE : coût pour tous les contribuables, effet anti-redistributif, baisse de qualité.",
        "§4 Alternative concrète : système selon les revenus (bourses complètes / remboursement).",
        "Conclusion : position répétée avec d'autres mots."
      ],
      keyPhrases: [
        "is a question that divides ... alike",
        "sounds fair in principle",
        "I largely disagree with ...",
        "if it were targeted at those who need it most",
        "Admittedly, there are strong arguments for ...",
        "A highly educated workforce benefits the whole of society.",
        "In practice, ...",
        "can end up transferring resources from ... to ...",
        "when funding is spread too thinly",
        "A fairer alternative would be a means-tested system.",
        "without placing an unreasonable burden on ..."
      ],
      notes: "TR : « largely disagree » est une position nette et nuancée — parfait pour un band 8. Montrer le contre-argument (Admittedly...) PUIS le réfuter prouve une réflexion mûre. CC : un paragraphe = une fonction (concession, réfutation, alternative). LR : « means-tested », « subsidy », « equitable », « burden » sont des termes précis du domaine. GRA : conditionnel 2 (if it were targeted), relatives, participiales (covering both fees...). Évitez d'inventer des statistiques précises : un exemple général crédible suffit."
    },
    {
      id: "w2-7",
      type: "discussion",
      prompt: `<p>Some people believe that governments should take responsibility for people's health, for example by taxing unhealthy food. Others think that individuals should be free to make their own lifestyle choices.</p><p>Discuss both these views and give your own opinion.</p><p>Give reasons for your answer and include any relevant examples from your own knowledge or experience.</p><p>Write at least 250 words.</p>`,
      model: `<p>Rising rates of obesity, diabetes and heart disease have put pressure on health systems worldwide, raising the question of how far the state should intervene in citizens' lifestyles. While personal freedom is important, I believe governments have both the right and the duty to shape the choices people make.</p><p>Supporters of individual responsibility argue that adults should be trusted to decide what they eat and how they live. Taxes on sugary drinks or fast food, they claim, are paternalistic and fall hardest on low-income families, who spend a larger proportion of their earnings on food. They also point out that health depends on many factors, such as genetics and stress, so it is unfair to penalise particular products. From this perspective, the government's role should be limited to providing clear information and leaving the final decision to consumers.</p><p>On the other hand, those who favour state action note that personal choices are heavily influenced by price, advertising and availability. When cheap, highly processed food is sold on every corner and fresh produce is expensive, simply telling people to eat better has little effect. Measures such as a sugar tax have encouraged some manufacturers to reduce the sugar content of their drinks, which benefits everyone without requiring individuals to change their habits. Moreover, since treatment for preventable diseases is often paid for by public funds, society as a whole has a legitimate interest in prevention.</p><p>In my view, the second argument is more convincing. People remain free to buy whatever they wish, but governments can make the healthy choice the easy and affordable one, for example by using revenue from taxes on unhealthy products to subsidise fruit, vegetables and sports facilities. Such policies support individual freedom rather than limiting it.</p>`,
      plan: [
        "Intro : contexte (maladies liées au mode de vie) + question + ma position (l'État doit agir).",
        "§2 Vue 1 (liberté individuelle) : paternalisme, impact sur les pauvres, causes multiples → rôle limité à l'information.",
        "§3 Vue 2 (État) : choix influencés par prix et pub, exemple de la taxe sur le sucre, coût public des maladies.",
        "Conclusion : mon avis + solution qui concilie liberté et santé publique."
      ],
      keyPhrases: [
        "raising the question of how far ...",
        "have both the right and the duty to ...",
        "Supporters of ... argue that ...",
        "they claim",
        "fall hardest on low-income families",
        "From this perspective, ...",
        "those who favour ... note that ...",
        "are heavily influenced by ...",
        "has little effect",
        "has a legitimate interest in ...",
        "make the healthy choice the easy and affordable one"
      ],
      notes: "TR : présentez honnêtement la vue avec laquelle vous n'êtes pas d'accord. L'examinateur vérifie que vous la comprenez vraiment (ici : paternalisme, impact sur les pauvres). CC : référencement efficace (they claim, They also point out, those who favour) pour éviter de répéter les mêmes noms. LR : « paternalistic », « preventable diseases », « subsidise », « fresh produce ». GRA : propositions participiales (raising the question...), passif (are heavily influenced), subordonnées de temps (When cheap food is sold...)."
    },
    {
      id: "w2-8",
      type: "problem-solution",
      prompt: `<p>In many countries, a large amount of food is thrown away by households, shops and restaurants.</p><p>What problems does this cause? What can be done to reduce food waste?</p><p>Give reasons for your answer and include any relevant examples from your own knowledge or experience.</p><p>Write at least 250 words.</p>`,
      model: `<p>It is often estimated that roughly a third of all food produced worldwide is never eaten. This waste occurs at every stage, from supermarket shelves to family kitchens, and it creates serious environmental, economic and moral problems. However, there are practical steps that could significantly reduce it.</p><p>The most damaging consequence is environmental. When food is discarded, all the water, land, fuel and fertiliser used to grow, process and transport it are wasted too. In addition, food that rots in landfill sites releases methane, a greenhouse gas far more powerful than carbon dioxide. There is also an economic cost: households effectively throw money into the bin, while businesses lose profits that could have been invested elsewhere. Perhaps most troubling of all, this waste takes place in a world where millions of people still go hungry every day.</p><p>Tackling the problem requires action from several groups. Supermarkets could stop rejecting fruit and vegetables purely because of their shape or size, and they could donate unsold products to food banks, as French retailers are now legally required to do. Restaurants might offer smaller portions or encourage customers to take leftovers home. Governments, meanwhile, could simplify confusing date labels, since many consumers throw away food marked 'best before' even though it is perfectly safe to eat. Finally, public campaigns and school lessons could teach simple habits such as planning meals, writing shopping lists and using leftovers creatively.</p><p>In conclusion, food waste harms the environment, wastes money and is morally difficult to justify. If retailers, restaurants, governments and households each take responsibility for their part of the problem, the amount of food that is thrown away could be reduced dramatically.</p>`,
      plan: [
        "Intro : fait frappant + annonce des problèmes (environnement, économie, morale) + solutions possibles.",
        "§2 Problèmes, du plus grave au moins grave : ressources gaspillées, méthane, coût financier, faim dans le monde.",
        "§3 Solutions par acteur : supermarchés, restaurants, gouvernement, éducation.",
        "Conclusion : synthèse + idée de responsabilité partagée."
      ],
      keyPhrases: [
        "It is often estimated that ...",
        "This waste occurs at every stage, from ... to ...",
        "The most damaging consequence is ...",
        "far more powerful than ...",
        "could have been invested elsewhere",
        "Perhaps most troubling of all, ...",
        "Tackling the problem requires action from several groups.",
        "are now legally required to ...",
        "Governments, meanwhile, could ...",
        "each take responsibility for their part of the problem"
      ],
      notes: "TR : organiser les solutions PAR ACTEUR (supermarchés, restaurants, État, ménages) est une technique simple qui garantit une réponse complète et logique. CC : « The most damaging... In addition... Perhaps most troubling of all » crée une gradation. LR : « discarded », « leftovers », « food banks », « date labels ». GRA : modal parfait (could have been invested), passif (is thrown away, are legally required), condition réelle (If retailers... take responsibility, ... could be reduced). Les « hedging » comme « It is often estimated » évitent d'affirmer un chiffre comme une vérité absolue."
    },
    {
      id: "w2-9",
      type: "advantages",
      prompt: `<p>Increasing numbers of skilled workers, such as doctors and engineers, are leaving their home countries to work abroad.</p><p>What are the advantages and disadvantages of this trend for the countries they leave?</p><p>Give reasons for your answer and include any relevant examples from your own knowledge or experience.</p><p>Write at least 250 words.</p>`,
      model: `<p>Every year, thousands of qualified professionals leave developing countries for better-paid jobs in Europe, North America or the Gulf. This migration is often described simply as a 'brain drain', but in reality it brings both gains and losses for the countries of origin.</p><p>The main advantage is financial. Workers abroad typically send part of their income home, and in many countries these remittances now exceed foreign aid. The money pays for school fees, medical care and small businesses, and therefore supports entire families and communities. Moreover, many emigrants eventually return, or collaborate remotely with partners at home, bringing new skills, professional contacts and ideas. A doctor who has trained in specialist techniques abroad, for instance, may later establish a modern clinic in her home city. The prospect of working overseas can also motivate young people to pursue higher qualifications.</p><p>Nevertheless, the disadvantages can be severe. When doctors, nurses and engineers leave in large numbers, public services suffer directly: hospitals become understaffed, waiting times increase and rural areas may be left without any qualified medical staff at all. Furthermore, these professionals were usually educated at public expense, so the country loses the return on a major investment just as they become productive. Over time, the departure of the most ambitious people can also slow innovation and weaken the institutions that need them most.</p><p>In conclusion, the emigration of skilled workers provides valuable income and, in some cases, a transfer of knowledge, but it can also undermine essential services and long-term development. Governments therefore need policies that make staying at home more attractive, such as better pay and working conditions, while also encouraging those abroad to invest their money and expertise in their country of origin.</p>`,
      plan: [
        "Intro : le phénomène + nuance (« brain drain » n'est pas que négatif) → annonce des deux côtés.",
        "§2 Avantages : transferts d'argent, retour de compétences, motivation des jeunes (exemple du médecin).",
        "§3 Inconvénients : services publics en sous-effectif, perte de l'investissement en formation, institutions affaiblies.",
        "Conclusion : bilan + recommandations brèves pour l'État."
      ],
      keyPhrases: [
        "This migration is often described as ..., but in reality ...",
        "brings both gains and losses",
        "these remittances now exceed foreign aid",
        "supports entire families and communities",
        "bringing new skills, professional contacts and ideas",
        "The prospect of ... can also motivate ...",
        "Nevertheless, the disadvantages can be severe.",
        "were educated at public expense",
        "the return on a major investment",
        "undermine essential services",
        "make staying at home more attractive"
      ],
      notes: "TR : la question précise « for the countries they leave » : ne parlez PAS des avantages pour le pays d'accueil ou pour le migrant lui-même, sinon vous êtes hors sujet partiellement. Lisez toujours le sujet mot par mot. Pas d'opinion exigée ici, mais une conclusion équilibrée et une recommandation sont appréciées. LR : « remittances », « understaffed », « country of origin ». GRA : participiales (bringing new skills...), passif (were educated at public expense), relatives définissantes."
    },
    {
      id: "w2-10",
      type: "two-part",
      prompt: `<p>Children today spend much more time using phones, tablets and computers than children did in the past.</p><p>Why is this happening? What effects does this have on family life?</p><p>Give reasons for your answer and include any relevant examples from your own knowledge or experience.</p><p>Write at least 250 words.</p>`,
      model: `<p>Walk into almost any home in the evening, and you are likely to see children absorbed in a screen. This change has happened remarkably quickly, and it has had a noticeable, though not entirely negative, influence on family relationships.</p><p>Several factors explain this trend. Firstly, digital devices have become far cheaper, so many children now own a phone or tablet from a young age rather than sharing a single family computer. Secondly, schools increasingly rely on technology for homework and research, which means that some screen use is unavoidable. In addition, the apps and games that children use are deliberately designed to hold attention, with rewards, notifications and endless videos that make it hard to stop. Finally, busy parents sometimes use devices to keep children occupied while they work or cook, and safety concerns mean that fewer children play outside unsupervised.</p><p>The effects on family life are mixed. On the positive side, technology allows children to stay in touch with grandparents and relatives who live far away, and some families enjoy playing games or watching films together. However, the overall impact is often harmful. When each member of the household is focused on a separate device, conversations at mealtimes become shorter, and parents may find it harder to notice when a child is anxious or struggling. Arguments about screen time have also become a frequent source of conflict between parents and teenagers.</p><p>In conclusion, children's screen use has increased because devices are cheaper, schools depend on them and apps are designed to be addictive. While technology can bring distant relatives closer, it frequently reduces meaningful interaction within the home, so families would benefit from agreeing on clear limits, such as phone-free meals, to protect their time together.</p>`,
      plan: [
        "Intro : image d'accroche + annonce : changement rapide, effet nuancé sur la famille.",
        "§2 Question 1 — causes : prix, école, conception addictive des applis, parents occupés / sécurité.",
        "§3 Question 2 — effets : positifs (lien avec la famille éloignée) puis négatifs (moins de conversation, conflits).",
        "Conclusion : résumé des deux réponses + suggestion concrète."
      ],
      keyPhrases: [
        "you are likely to see ...",
        "a noticeable, though not entirely negative, influence",
        "Several factors explain this trend.",
        "are deliberately designed to hold attention",
        "keep children occupied",
        "The effects on ... are mixed.",
        "On the positive side, ...",
        "the overall impact is often harmful",
        "a frequent source of conflict between ... and ...",
        "would benefit from ..."
      ],
      notes: "TR : les deux questions sont traitées dans deux paragraphes distincts, et la conclusion reprend les deux réponses. CC : « Firstly / Secondly / In addition / Finally » sont acceptables quand on énumère des causes, mais ne les utilisez pas dans TOUS les paragraphes (risque de « mechanical cohesion »). LR : « absorbed in », « unsupervised », « meaningful interaction ». GRA : impératif d'accroche (Walk into...), comparatifs (far cheaper), subordonnées de temps (When each member...)."
    },
    {
      id: "w2-11",
      type: "opinion",
      prompt: `<p>Some people think that all advertising aimed at children should be banned.</p><p>To what extent do you agree or disagree?</p><p>Give reasons for your answer and include any relevant examples from your own knowledge or experience.</p><p>Write at least 250 words.</p>`,
      model: `<p>Children today are exposed to advertising not only on television but also through games, videos and social media. Although a complete ban may seem extreme, I strongly agree that advertising targeted at young children should be prohibited, as they are unable to understand or resist its persuasive techniques.</p><p>My main reason is that young children cannot reliably distinguish between entertainment and commercial messages. Research suggests that, until the age of about eight, most children believe advertisements simply provide information and do not realise that they are designed to sell. When a cartoon character they love recommends a sugary cereal or a new toy, they accept the message without question. Exploiting this trust seems fundamentally unfair.</p><p>Secondly, advertising aimed at children has harmful consequences for their health and for family life. Many of the products promoted most heavily are snacks and drinks high in sugar and fat, which contribute to rising levels of childhood obesity. Advertisers also rely on what is sometimes called 'pester power', encouraging children to nag their parents until they give in. This creates tension at home and puts pressure on families with limited budgets.</p><p>Opponents of a ban argue that advertising funds children's television and free online content, and that parents, not governments, should control what their children watch. However, it is unrealistic to expect parents to supervise every minute of screen time, especially when advertisements are hidden inside games or presented by online personalities. Moreover, countries such as Sweden and Norway have restricted television advertising to children for decades, and their media industries have continued to thrive.</p><p>In conclusion, I believe a ban on advertising aimed at children is justified, because it protects a vulnerable group from manipulation and encourages healthier choices.</p>`,
      plan: [
        "Intro : contexte (publicité partout) + position forte (tout à fait d'accord) + raison principale.",
        "§2 Raison 1 : les jeunes enfants ne distinguent pas pub et divertissement → injustice.",
        "§3 Raison 2 : santé (obésité) et vie familiale (« pester power »).",
        "§4 Contre-argument (financement des programmes, rôle des parents) + réfutation avec exemple de pays.",
        "Conclusion : position confirmée."
      ],
      keyPhrases: [
        "are exposed to ... not only ... but also ...",
        "Although a complete ban may seem extreme, I strongly agree that ...",
        "cannot reliably distinguish between ... and ...",
        "Research suggests that ...",
        "Exploiting this trust seems fundamentally unfair.",
        "has harmful consequences for ...",
        "the products promoted most heavily",
        "Opponents of a ban argue that ...",
        "it is unrealistic to expect ... to ...",
        "have continued to thrive",
        "protects a vulnerable group from manipulation"
      ],
      notes: "TR : une position forte (« strongly agree ») est tout à fait acceptée, à condition de traiter le contre-argument et de le réfuter (§4). Cela montre que vous n'êtes pas naïf. CC : « My main reason... Secondly... Opponents argue... However » = structure argumentative claire. LR : « persuasive techniques », « pester power », « vulnerable », « thrive ». GRA : not only... but also, participe passé adjectival (products promoted most heavily), « it is unrealistic to expect... ». Conseil : « Research suggests » est prudent ; n'inventez pas de nom d'étude."
    },
    {
      id: "w2-12",
      type: "discussion",
      prompt: `<p>Some people believe it is better to rent a home, while others think that buying a home is a better choice.</p><p>Discuss both these views and give your own opinion.</p><p>Give reasons for your answer and include any relevant examples from your own knowledge or experience.</p><p>Write at least 250 words.</p>`,
      model: `<p>For most people, housing is the largest expense they will ever face, so the choice between renting and buying has long-lasting consequences. Both options have their supporters, and in my opinion the right decision depends largely on a person's stage of life, although buying is usually the wiser long-term goal.</p><p>Those who prefer renting emphasise flexibility and lower initial costs. A tenant can move relatively easily to take up a new job or to live in a different neighbourhood, which is particularly valuable for young people whose careers and relationships are still developing. Renting also avoids the need for a large deposit and protects people from unexpected expenses such as a leaking roof or a broken water pump, since these are normally the landlord's responsibility. In cities where property prices are extremely high, renting may be the only realistic option.</p><p>On the other hand, many people regard buying a home as a sound investment and a source of security. Monthly mortgage repayments gradually build up ownership of a valuable asset, whereas rent is money that will never be recovered. Owners are also protected from sudden rent increases or eviction, and they are free to decorate, extend or adapt the property as they wish. Over several decades, the value of a house usually rises, providing financial stability in retirement or an inheritance for children.</p><p>Personally, I believe that renting makes sense in early adulthood, when mobility and savings matter more than stability. However, once people have a steady income and wish to settle in one place, buying generally offers greater security and better value. Ideally, governments should support both routes, by regulating rents fairly and helping first-time buyers to save for a deposit.</p>`,
      plan: [
        "Intro : enjeu (plus grosse dépense de la vie) + les deux camps + mon opinion (selon l'âge, mais l'achat à long terme).",
        "§2 Vue 1 (louer) : flexibilité, pas d'apport, réparations à la charge du propriétaire, villes chères.",
        "§3 Vue 2 (acheter) : patrimoine, sécurité, liberté d'aménager, valeur qui augmente.",
        "Conclusion : mon opinion détaillée par étape de vie + rôle de l'État."
      ],
      keyPhrases: [
        "has long-lasting consequences",
        "Both options have their supporters.",
        "depends largely on a person's stage of life",
        "Those who prefer ... emphasise ...",
        "lower initial costs",
        "which is particularly valuable for ...",
        "regard ... as a sound investment",
        "whereas rent is money that will never be recovered",
        "are protected from sudden rent increases or eviction",
        "makes sense in early adulthood",
        "Ideally, governments should ..."
      ],
      notes: "TR : une opinion « ça dépend » est valable SEULEMENT si vous précisez de quoi cela dépend (ici l'étape de vie) et que vous tranchez quand même (l'achat est le meilleur objectif à long terme). Sinon l'examinateur considère que la position n'est pas claire. CC : contrastes avec « whereas », « On the other hand », « However, once... ». LR : « tenant », « landlord », « deposit », « mortgage repayments », « eviction », « asset ». GRA : relatives (whose careers...), subordonnées de temps (once people have...), participiales (providing financial stability)."
    }
  ],

  phrases: {
    formalOpen: [
      "I am writing to complain about ...",
      "I am writing to enquire about ...",
      "I am writing to apply for the position of ...",
      "I am writing in response to your advertisement in ...",
      "I am writing with regard to ...",
      "I am writing to inform you that ...",
      "I am writing to request ...",
      "I am writing to express my dissatisfaction with ...",
      "I am writing to apologise for ...",
      "I am writing to thank you for ...",
      "Further to our telephone conversation on ..., I ...",
      "I would like to draw your attention to ..."
    ],
    formalClose: [
      "I look forward to hearing from you.",
      "I look forward to your prompt reply.",
      "I would be grateful if you could look into this matter as soon as possible.",
      "I would appreciate it if you could reply at your earliest convenience.",
      "Please do not hesitate to contact me if you require any further information.",
      "Thank you for your time and consideration.",
      "Thank you in advance for your help.",
      "Once again, please accept my sincere apologies.",
      "I trust that this matter will be resolved quickly.",
      "Yours faithfully, (after Dear Sir or Madam)",
      "Yours sincerely, (after Dear Mr / Mrs / Ms + surname)"
    ],
    informalOpen: [
      "How are things?",
      "How are you doing? I hope everything's going well.",
      "It's been ages since we last caught up!",
      "Great to hear from you!",
      "Thanks so much for your letter. It was lovely to hear your news.",
      "Sorry I haven't been in touch for a while.",
      "I just wanted to drop you a line to ...",
      "Guess what? I've got some exciting news!",
      "I hope you and the family are all well.",
      "I'm writing to let you know that ...",
      "You'll never believe what happened last week!"
    ],
    informalClose: [
      "Let me know if you can make it.",
      "Write back soon!",
      "Can't wait to see you!",
      "Looking forward to catching up.",
      "Say hello to everyone for me.",
      "Give my love to your family.",
      "Anyway, enough about me. How's life with you?",
      "Take care,",
      "Best wishes,",
      "All the best,",
      "Lots of love,",
      "See you soon,"
    ],
    linking: [
      "Furthermore, ... / Moreover, ...",
      "In addition, ...",
      "However, ... / Nevertheless, ...",
      "On the other hand, ...",
      "By contrast, ...",
      "Although / Even though ..., ...",
      "While it is true that ..., ...",
      "As a result, ... / Consequently, ...",
      "This means that ...",
      "For this reason, ...",
      "Despite / In spite of + noun or -ing",
      "whereas ...",
      "provided that ... / as long as ...",
      "Meanwhile, ..."
    ],
    hedging: [
      "It could be argued that ...",
      "It is often claimed that ...",
      "This tends to ...",
      "In many cases, ...",
      "This may / might lead to ...",
      "There is some evidence that ...",
      "Research suggests that ...",
      "It seems likely that ...",
      "to a certain extent",
      "This is not always the case, however.",
      "arguably, ...",
      "in most circumstances"
    ],
    opinion: [
      "In my view, ...",
      "In my opinion, ...",
      "I strongly believe that ...",
      "I am convinced that ...",
      "I largely agree / disagree that ...",
      "I partly agree with this view, but ...",
      "From my perspective, ...",
      "Personally, I would argue that ...",
      "It seems to me that ...",
      "I would maintain that ...",
      "I am inclined to believe that ...",
      "My own view is that ..."
    ],
    examples: [
      "For example, ... / For instance, ...",
      "such as ...",
      "A good example of this is ...",
      "This can be seen in ...",
      "To illustrate this, ...",
      "In countries such as ...",
      "Take ..., for example.",
      "This is particularly true of ...",
      "A case in point is ...",
      "In my own country, ...",
      "namely ..."
    ],
    concluding: [
      "In conclusion, ...",
      "To conclude, ...",
      "To sum up, ...",
      "Overall, ...",
      "All things considered, ...",
      "Taking everything into account, ...",
      "On balance, I believe that ...",
      "For all these reasons, ...",
      "Ultimately, ...",
      "In the light of these arguments, ..."
    ]
  }
};
