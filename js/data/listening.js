export default [
  // ───────────────────────────── PART 1 ─────────────────────────────
  {
    id: 'l1-1',
    part: 1,
    title: 'Reporting a lost bag',
    context: 'You will hear a man phoning a railway lost property office to report a bag he left on a train.',
    level: '5-6',
    speakers: [
      { id: 'A', name: 'Clerk', voice: 'female', accent: 'en-GB' },
      { id: 'B', name: 'Daniel', voice: 'male', accent: 'en-AU' }
    ],
    script: [
      { s: 'A', text: "Good afternoon, Westline Rail lost property office, Emma speaking. How can I help?" },
      { s: 'B', text: "Hi there. I left my bag on one of your trains yesterday, and I'm really hoping someone's handed it in." },
      { s: 'A', text: "Oh dear, I'm sorry to hear that. Let me take a few details and I'll fill in a report for you. Can I start with your name?" },
      { s: 'B', text: "Sure. It's Daniel Whitcombe." },
      { s: 'A', text: "Could you spell your surname for me, please?" },
      { s: 'B', text: "Yep. W, H, I, T, C, O, M, B, E." },
      { s: 'A', text: "W, H, I, T, C, O, M, B, E. Thank you. And which train were you on?" },
      { s: 'B', text: "The Bristol to London service. I want to say the ten fifteen, because that's the one I usually get, but no, I missed it yesterday because of the traffic. So it would have been the ten forty-five." },
      { s: 'A', text: "The ten forty-five from Bristol. That gets into London at about twelve thirty. Now, can you describe the bag for me?" },
      { s: 'B', text: "It's a backpack, medium-sized. It's green. Oh, hang on, no, sorry, that's my old one. The one I lost is black. Black with a grey zip." },
      { s: 'A', text: "Black. And is there a brand name on it anywhere?" },
      { s: 'B', text: "Yes, it's a Trekmor. That's T, R, E, K, M, O, R. The name's printed in white on the front pocket." },
      { s: 'A', text: "Lovely, that really helps. Could you tell me what was inside?" },
      { s: 'B', text: "Well, the main thing is my laptop, which is why I'm a bit worried. Then there's a book I borrowed from the library. It's due back next week, so I really need to find that. And there's a jacket I'd just bought for my daughter's birthday. Well, I say a jacket, but it's really more of a raincoat. Bright yellow." },
      { s: 'A', text: "I'll put down raincoat, then. Was there any money in the bag?" },
      { s: 'B', text: "There was a wallet in the front pocket with about fifty pounds in it." },
      { s: 'A', text: "Fifteen?" },
      { s: 'B', text: "No, fifty. Five, zero." },
      { s: 'A', text: "Fifty pounds, got it. Any bank cards in the wallet?" },
      { s: 'B', text: "No, just my gym card. I keep my bank cards on my phone these days." },
      { s: 'A', text: "That's one less thing to worry about, then. Do you remember where you were sitting?" },
      { s: 'B', text: "I was in coach F. I put the bag on the rack above my seat and completely forgot about it when I got off." },
      { s: 'A', text: "F for Freddie?" },
      { s: 'B', text: "That's right." },
      { s: 'A', text: "It happens more often than you'd think. Now, what's the best way to contact you?" },
      { s: 'B', text: "My mobile's best. But I'm at work all day and I can't really take calls, so could someone ring me after six in the evening?" },
      { s: 'A', text: "After six pm, no problem. I'll pass that on to the team. They check the trains at the end of each day, so if it's been handed in, it'll be at our London office." },
      { s: 'B', text: "Great. Is there anything else you need?" },
      { s: 'A', text: "No, I've created the report now. Your reference number is L, P, four, seven, nine, one. Oh, sorry, I've read that wrongly. It's four, seven, one, nine. So that's L, P, four, seven, one, nine." },
      { s: 'B', text: "L, P, four, seven, one, nine. Brilliant, I'll write that down." },
      { s: 'A', text: "If you ring us back, just quote that number and we can find your report straight away." },
      { s: 'B', text: "Thanks so much, Emma. You've been really helpful." }
    ],
    groups: [
      {
        type: 'completion',
        instructions: 'Questions 1–10. Complete the form below. Write ONE WORD AND/OR A NUMBER for each answer.',
        wordLimit: 1,
        questions: [
          { n: 1, q: 'Name: Daniel ___', answer: ['Whitcombe'], explain: "Le nom est épelé : « W, H, I, T, C, O, M, B, E ». Une seule faute d'orthographe = réponse fausse." },
          { n: 2, q: 'Train: Bristol to London, departing at ___', answer: ['10.45', '10:45', '1045', 'ten forty-five'], explain: "Piège : il commence par « the ten fifteen » puis se corrige : « I missed it ... So it would have been the ten forty-five »." },
          { n: 3, q: 'Colour of backpack: ___', answer: ['black'], explain: "Autocorrection : « It's green. Oh, hang on, no ... The one I lost is black ». Toujours attendre la fin de la phrase." },
          { n: 4, q: 'Brand: ___', answer: ['Trekmor'], explain: "Marque épelée : « T, R, E, K, M, O, R »." },
          { n: 5, q: 'Contents: laptop, a ___ book', answer: ['library'], explain: "« a book I borrowed from the library » devient « a library book » dans le formulaire." },
          { n: 6, q: 'a ___ (a present for his daughter)', answer: ['raincoat'], explain: "Il dit d'abord « a jacket » puis précise : « it's really more of a raincoat ». La clerk confirme « I'll put down raincoat »." },
          { n: 7, q: 'Cash in wallet: £___', answer: ['50', 'fifty'], explain: "Piège 15/50 : « Fifteen? » — « No, fifty. Five, zero »." },
          { n: 8, q: 'Seat location: coach ___', answer: ['F'], explain: "« I was in coach F » confirmé par « F for Freddie »." },
          { n: 9, q: 'Contact by mobile after ___ pm', answer: ['6', 'six', '6.00', '6pm'], explain: "« could someone ring me after six in the evening? » — « After six pm »." },
          { n: 10, q: 'Reference number: LP___', answer: ['4719', 'four seven one nine'], explain: "Piège : la clerk lit d'abord « four, seven, nine, one » puis corrige : « It's four, seven, one, nine »." }
        ]
      }
    ]
  },

  {
    id: 'l1-2',
    part: 1,
    title: 'Hiring a room for a party',
    context: 'You will hear a woman phoning a community venue to book a room for a family celebration.',
    level: '6-7',
    speakers: [
      { id: 'A', name: 'Tom (venue manager)', voice: 'male', accent: 'en-IE' },
      { id: 'B', name: 'Sarah', voice: 'female', accent: 'en-US' }
    ],
    script: [
      { s: 'A', text: "Good morning, the Old Mill, Tom speaking." },
      { s: 'B', text: "Oh, hi. I'm calling about hiring a room for a party. It's my parents' fortieth wedding anniversary." },
      { s: 'A', text: "Congratulations to them! We've got two rooms for private hire, so it depends on numbers really. How many guests are you expecting?" },
      { s: 'B', text: "Well, we sent out about fifty invitations, and forty people have said yes so far. A few haven't replied yet, so I'd say forty-five, to be safe." },
      { s: 'A', text: "Forty-five. Then I'm afraid the Garden Room would be too small. That only takes thirty. You'd want the Ashdown Room, which holds up to eighty." },
      { s: 'B', text: "The Ashdown Room. How do you spell that?" },
      { s: 'A', text: "A, S, H, D, O, W, N. Ashdown." },
      { s: 'B', text: "Got it. And what dates do you have in June? We were really hoping for Saturday the seventh." },
      { s: 'A', text: "Let me have a look. No, sorry, the seventh is already booked. But the fourteenth is free, and so is the twenty-first." },
      { s: 'B', text: "The twenty-first is my sister's graduation, so let's say the fourteenth." },
      { s: 'A', text: "Saturday the fourteenth of June. Lovely. Now, about the price. The Ashdown Room is three hundred and fifty pounds for an evening from Monday to Thursday, but on Friday and Saturday evenings it's four hundred and twenty." },
      { s: 'B', text: "Okay, so four hundred and twenty for us. And what time would we need to finish?" },
      { s: 'A', text: "You can have the room from six o'clock. The music has to stop at eleven, because we have neighbours very close by, and then you'd have until half past eleven to clear up and leave." },
      { s: 'B', text: "Eleven's fine. To be honest, my parents will be tired long before that." },
      { s: 'A', text: "To secure the date, we ask for a deposit of one hundred pounds." },
      { s: 'B', text: "Can I pay that by card over the phone now?" },
      { s: 'A', text: "We actually stopped taking card payments over the phone last year, for security reasons. It has to be by bank transfer. I'll email you our details." },
      { s: 'B', text: "Bank transfer is fine. What's included in the price?" },
      { s: 'A', text: "You get all the tables and chairs, and the sound system, so you can just plug in a phone or a laptop for your music. There's a small kitchen as well, but it's only for heating food up, not for cooking." },
      { s: 'B', text: "Do you provide tablecloths?" },
      { s: 'A', text: "We don't, I'm afraid. You'd need to bring your own tablecloths, or I can give you the number of a company that hires them out." },
      { s: 'B', text: "No, that's okay, I'll bring them. We've got plenty. What about parking? Some of the guests are quite elderly." },
      { s: 'A', text: "There are three disabled spaces right by the entrance. Apart from those, there's a free car park behind the church, which is about a two-minute walk. Please tell people not to use the supermarket car park across the road, though. They fine anyone who stays more than two hours." },
      { s: 'B', text: "Good to know. Thanks." },
      { s: 'A', text: "Right, and can I take a name for the booking?" },
      { s: 'B', text: "Yes, it's Sarah Mackey." },
      { s: 'A', text: "Is that M, A, C, K, A, Y?" },
      { s: 'B', text: "No, it ends in E, Y. So it's M, A, C, K, E, Y." },
      { s: 'A', text: "M, A, C, K, E, Y. Perfect. I'll send the confirmation and the bank details to you this afternoon." }
    ],
    groups: [
      {
        type: 'completion',
        instructions: 'Questions 1–10. Complete the notes below. Write NO MORE THAN TWO WORDS AND/OR A NUMBER for each answer.',
        wordLimit: 2,
        questions: [
          { n: 1, q: 'Number of guests: about ___', answer: ['45', 'forty-five', 'forty five'], explain: "Trois nombres entendus : « fifty invitations », « forty people have said yes », puis la décision : « I'd say forty-five »." },
          { n: 2, q: 'Room: the ___ Room', answer: ['Ashdown'], explain: "Le « Garden Room » est rejeté (« too small ... only takes thirty »). Nom épelé : « A, S, H, D, O, W, N »." },
          { n: 3, q: 'Date: Saturday ___ June', answer: ['14th', '14', 'fourteenth', 'the fourteenth', 'the 14th'], explain: "« the seventh is already booked » et le 21 ne convient pas : « let's say the fourteenth »." },
          { n: 4, q: 'Cost for the evening: £___', answer: ['420', 'four hundred and twenty'], explain: "350 £ c'est du lundi au jeudi. Pour un samedi : « on Friday and Saturday evenings it's four hundred and twenty »." },
          { n: 5, q: 'Music must stop at ___ pm', answer: ['11', 'eleven', '11.00'], explain: "« The music has to stop at eleven ». 23 h 30 est l'heure de départ, pas de fin de la musique." },
          { n: 6, q: 'Deposit of £100: pay by ___', answer: ['bank transfer'], explain: "Piège : elle propose la carte, mais « It has to be by bank transfer »." },
          { n: 7, q: 'Included: tables, chairs and the ___', answer: ['sound system'], explain: "« You get all the tables and chairs, and the sound system »." },
          { n: 8, q: 'Customer must bring her own ___', answer: ['tablecloths', 'table cloths'], explain: "« You'd need to bring your own tablecloths » — « I'll bring them »." },
          { n: 9, q: 'Free parking: behind the ___', answer: ['church', 'the church'], explain: "« a free car park behind the church ». Le parking du supermarché est un distracteur (amendes)." },
          { n: 10, q: 'Name for booking: Sarah ___', answer: ['Mackey'], explain: "Correction de l'orthographe : pas « M, A, C, K, A, Y » mais « it ends in E, Y ... M, A, C, K, E, Y »." }
        ]
      }
    ]
  },

  // ───────────────────────────── PART 2 ─────────────────────────────
  {
    id: 'l2-1',
    part: 2,
    title: 'Hartley Park reopens',
    context: 'You will hear the manager of a city park talking on local radio about its reopening after renovation.',
    level: '5-6',
    speakers: [
      { id: 'A', name: 'Park manager', voice: 'female', accent: 'en-AU' }
    ],
    script: [
      { s: 'A', text: "Good morning, and thanks for having me on the programme. As many of your listeners will know, Hartley Park has been closed for almost eighteen months, and I'm delighted to say that we'll be reopening to the public this Saturday." },
      { s: 'A', text: "A lot of people assumed we closed because of the floods two winters ago. It's true that the lake did overflow, but the water itself didn't cause much lasting damage. The real problem was underground. The drainage system was over a hundred years old, and parts of it had completely collapsed, which is why the paths kept turning into mud. Replacing it was the main job, and once the ground was dug up anyway, we took the chance to resurface the paths as well." },
      { s: 'A', text: "People also ask me who paid for it all. The council did contribute, and local residents raised an impressive twenty thousand pounds through events and donations. But the bulk of the money, around eighty per cent, came from a national heritage grant. Without that, the project simply wouldn't have happened." },
      { s: 'A', text: "Now, some practical information. Dogs are still very welcome. You'll be able to let them off the lead on the big open field, but in the formal gardens and around the lake they'll need to stay on a lead, mainly to protect the nesting birds. And dogs still aren't allowed in the children's play area at all. That hasn't changed." },
      { s: 'A', text: "Opening hours. In the past, the gates closed at dusk, which confused a lot of people. From now on we'll have fixed times. We'll open at eight every morning, all year round, and close at nine in the evening from April to September, and at five in the winter months." },
      { s: 'A', text: "We've also put in new recycling bins, and they're clearly labelled, so that should be easy. But there's one thing we'd really like to ask. Please don't feed bread to the ducks. I know it's a tradition, but bread is bad for them, and it pollutes the water. If you'd like to feed them, the café will be selling bags of proper duck food. And do go and enjoy the wildflower meadow. There are mown paths right through it, so you can walk wherever you like." },
      { s: 'A', text: "Right, let me take you round the park and tell you what's where. If you come in through the main gate on the north side, you'll find a new information point just inside. It's staffed at weekends, and you can pick up a free map there." },
      { s: 'A', text: "Walking down towards the lake, you'll come to the boathouse. You may remember that the café used to be in there. Well, it's moved, and I'll come to that in a moment. The boathouse is now where you can hire bikes, including tandems and children's bikes, by the hour." },
      { s: 'A', text: "So, the café is now in the old stables, which have been beautifully restored. There's a lot more seating, and a terrace looking out over the field. We had hoped to put an exhibition about the history of the park in the stables as well, but there just wasn't room, so that's planned for next year, somewhere else." },
      { s: 'A', text: "Then there's the walled garden. There's been a rumour going round that there's a second café in there. There isn't, I'm afraid! But our volunteer gardeners grow far more plants than we need, so they'll be selling them from a stall by the gate, with all the money going back into the park." },
      { s: 'A', text: "And finally, the bandstand, which had been fenced off for years because it wasn't safe. It's been completely rebuilt, and on Sunday afternoons throughout the summer, local bands and theatre groups will be putting on free shows there. Oh, and the new playground, by the way, is down by the south entrance, next to the tennis courts. So, plenty to see. We hope you'll all come along on Saturday." }
    ],
    groups: [
      {
        type: 'mcq',
        instructions: 'Questions 1–5. Choose the correct letter, A, B or C.',
        questions: [
          { n: 1, q: 'Why was Hartley Park closed?', options: ['A The lake had flooded the park.', 'B The old drains had failed.', 'C The paths needed to be made wider.'], answer: 'B', explain: "Distracteur A : « the water itself didn't cause much lasting damage ». La vraie cause : « The drainage system ... had completely collapsed »." },
          { n: 2, q: 'Most of the money for the work came from', options: ['A the local council.', 'B a national grant.', 'C local residents.'], answer: 'B', explain: "Les trois sources sont citées, mais « the bulk of the money, around eighty per cent, came from a national heritage grant ». « the bulk » = la plus grande partie." },
          { n: 3, q: 'What is the rule about dogs in the park?', options: ['A They must be kept on a lead everywhere.', 'B They may be off the lead in one area.', 'C They are now allowed in the play area.'], answer: 'B', explain: "« let them off the lead on the big open field » : une seule zone. C est faux : « dogs still aren't allowed in the children's play area »." },
          { n: 4, q: 'What change has been made to the opening hours?', options: ['A The gates will now close at dusk.', 'B The park will open later in winter.', 'C The park will have set closing times.'], answer: 'C', explain: "« From now on we'll have fixed times » : « fixed » = « set ». B est faux : ouverture « at eight every morning, all year round »." },
          { n: 5, q: 'Visitors are asked to', options: ['A use the new recycling bins.', 'B stop giving bread to the ducks.', 'C keep out of the wildflower meadow.'], answer: 'B', explain: "« there's one thing we'd really like to ask. Please don't feed bread to the ducks ». Les poubelles sont mentionnées sans demande, et pour la prairie : « you can walk wherever you like »." }
        ]
      },
      {
        type: 'matching',
        instructions: 'Questions 6–10. What can visitors find at each of the following places in the park? Choose FIVE answers from the box and write the correct letter, A–G, next to Questions 6–10.',
        options: [
          { key: 'A', text: 'bike hire' },
          { key: 'B', text: 'a café' },
          { key: 'C', text: 'an exhibition about the park’s history' },
          { key: 'D', text: 'a children’s play area' },
          { key: 'E', text: 'an information point' },
          { key: 'F', text: 'free performances' },
          { key: 'G', text: 'plants for sale' }
        ],
        questions: [
          { n: 6, q: 'the north gate', answer: 'E', explain: "« the main gate on the north side ... a new information point just inside »." },
          { n: 7, q: 'the boathouse', answer: 'A', explain: "Piège : « the café used to be in there ». Aujourd'hui : « The boathouse is now where you can hire bikes »." },
          { n: 8, q: 'the old stables', answer: 'B', explain: "« the café is now in the old stables ». L'exposition (C) était prévue, mais « there just wasn't room »." },
          { n: 9, q: 'the walled garden', answer: 'G', explain: "La rumeur d'un café est démentie (« There isn't »). Les bénévoles « will be selling them [plants] from a stall »." },
          { n: 10, q: 'the bandstand', answer: 'F', explain: "« local bands and theatre groups will be putting on free shows there ». « free shows » = « free performances ». L'aire de jeux (D) est à l'entrée sud, pas un des lieux de la liste." }
        ]
      }
    ]
  },

  {
    id: 'l2-2',
    part: 2,
    title: 'Briefing for festival volunteers',
    context: 'You will hear the volunteer coordinator of a town festival giving a talk to new and returning volunteers.',
    level: '6-7',
    speakers: [
      { id: 'A', name: 'Gareth (volunteer coordinator)', voice: 'male', accent: 'en-GB' }
    ],
    script: [
      { s: 'A', text: "Right, good evening, everyone, and thank you all for coming along tonight. My name's Gareth, and I'm the volunteer coordinator for the Seaview Festival. I know some of you have helped out before, but for about half of you this is your first year, so I'll go through everything from the beginning." },
      { s: 'A', text: "First, what's different this year. The festival still runs for three days, Friday to Sunday, so no change there, and it's still free to get in, apart from a few ticketed concerts in the evenings. The big change is the location. Because of the building work on the seafront, we've moved up the hill to Castle Fields, which actually gives us a lot more space. So please don't head down to the promenade on Friday morning out of habit!" },
      { s: 'A', text: "Now, your volunteer T-shirts. In previous years we handed them out on the first morning, and frankly it was chaos, with queues everywhere. So this year we're giving them out tonight, at the end of this session. Please don't leave without one, because there won't be a chance to pick them up from the town hall later on." },
      { s: 'A', text: "Shifts. Most of you will do one shift per day, and each shift lasts five hours. Some of you have asked whether it's six, like last year, but we've shortened them, because people were getting very tired. If you need to swap a shift with another volunteer, that's absolutely fine, but you must let me know first, so that the rota stays accurate." },
      { s: 'A', text: "What do you get in return? Well, you'll get a meal voucher for every shift you work, which you can use at any of the food stalls. I'm sorry to say we can't cover travel costs this year. And a few people have asked about a free ticket for next year's festival. That's still being discussed, so I really can't promise anything." },
      { s: 'A', text: "Okay, teams. You've each been put into one of three teams: Welcome, Stewarding or Green. Let me explain who does what, because every year there's some confusion." },
      { s: 'A', text: "The Welcome team are based in the big tent at the main entrance. You'll be giving out the festival maps, which are free, and answering general questions. Right next to the Welcome tent is the water refill station, but that is not run by the Welcome team. The Green team look after that, and I'll come back to them in a minute. Now, if a child gets separated from their family, they're always brought to the Welcome tent, and it's the Welcome team who look after them until their parents arrive. People often assume that's a job for the stewards, but it isn't." },
      { s: 'A', text: "The Stewarding team look after movement around the site. On Friday morning especially, you'll be directing traffic in the car park, because so many people will be looking for the new site. Stewards at each gate will also count how many people come in, using hand-held counters. That's important for safety, and it also helps us when we apply for funding. Bag checks, by the way, are done by a professional security company, so that's not something any of our volunteers will be asked to do." },
      { s: 'A', text: "And finally, the Green team. Your job is to keep the festival as low-waste as possible. As I said, you'll be running the water refill station, because we're trying to cut down on plastic bottles. And you'll be emptying the recycling points around the site regularly, so they don't overflow. Right, any questions so far?" }
    ],
    groups: [
      {
        type: 'mcq',
        instructions: 'Questions 1–4. Choose the correct letter, A, B or C.',
        questions: [
          { n: 1, q: 'What is different about the festival this year?', options: ['A It lasts longer.', 'B It is in a different place.', 'C It is free to enter.'], answer: 'B', explain: "Durée et gratuité : « no change there ». « The big change is the location ... we've moved up the hill to Castle Fields »." },
          { n: 2, q: 'Volunteers should collect their T-shirts', options: ['A at the end of this meeting.', 'B on the first morning of the festival.', 'C from the town hall.'], answer: 'A', explain: "« this year we're giving them out tonight, at the end of this session ». B, c'était les années précédentes ; C : « there won't be a chance to pick them up from the town hall »." },
          { n: 3, q: 'What does Gareth say about shifts?', options: ['A They are shorter than last year.', 'B They cannot be exchanged.', 'C They last six hours.'], answer: 'A', explain: "« each shift lasts five hours ... whether it's six, like last year, but we've shortened them ». B est faux : on peut échanger si on prévient." },
          { n: 4, q: 'Volunteers will definitely receive', options: ['A help with travel costs.', 'B a ticket for next year.', 'C food vouchers.'], answer: 'C', explain: "« a meal voucher for every shift ». Transport : « we can't cover travel costs » ; billet : « I really can't promise anything »." }
        ]
      },
      {
        type: 'matching',
        instructions: 'Questions 5–10. Which team is responsible for each of the following tasks? Write the correct letter, A, B or C. You may use any letter more than once.',
        options: [
          { key: 'A', text: 'Welcome team' },
          { key: 'B', text: 'Stewarding team' },
          { key: 'C', text: 'Green team' }
        ],
        questions: [
          { n: 5, q: 'giving out maps', answer: 'A', explain: "« The Welcome team ... You'll be giving out the festival maps »." },
          { n: 6, q: 'running the water refill station', answer: 'C', explain: "Piège : la station est à côté de la tente Welcome, mais « that is not run by the Welcome team. The Green team look after that »." },
          { n: 7, q: 'looking after lost children', answer: 'A', explain: "« it's the Welcome team who look after them ... People often assume that's a job for the stewards, but it isn't »." },
          { n: 8, q: 'directing cars', answer: 'B', explain: "« The Stewarding team ... you'll be directing traffic in the car park »." },
          { n: 9, q: 'recording visitor numbers', answer: 'B', explain: "« Stewards at each gate will also count how many people come in » : « count » = « record numbers ». Les fouilles de sacs ne sont faites par aucune équipe." },
          { n: 10, q: 'emptying recycling points', answer: 'C', explain: "« the Green team ... you'll be emptying the recycling points around the site »." }
        ]
      }
    ]
  },

  // ───────────────────────────── PART 3 ─────────────────────────────
  {
    id: 'l3-1',
    part: 3,
    title: 'Feedback on a student commuting survey',
    context: 'You will hear two students, Maya and Liam, discussing the draft of their research report with their tutor.',
    level: '6-7',
    speakers: [
      { id: 'A', name: 'Dr Okafor (tutor)', voice: 'male', accent: 'en-GB' },
      { id: 'B', name: 'Maya', voice: 'female', accent: 'en-US' },
      { id: 'C', name: 'Liam', voice: 'male', accent: 'en-IE' }
    ],
    script: [
      { s: 'A', text: "Come in, Maya, Liam, have a seat. So, I've read the draft of your report on how students travel to campus. Overall it's a solid piece of work, but there are a few things we need to talk about before you submit the final version." },
      { s: 'B', text: "Thanks. We were a bit worried about the survey part, actually." },
      { s: 'A', text: "Let's start there, then. Why did you decide to do the survey online, rather than face to face?" },
      { s: 'C', text: "Well, it was quicker, obviously, but that wasn't really the main reason." },
      { s: 'B', text: "No. We did think about standing outside the library with clipboards, but we realised we'd mostly get students who are on campus all day. Online, we could reach part-time students too, and they're often the ones who travel the furthest." },
      { s: 'A', text: "That's a sensible argument. Make sure it's actually in the report, because at the moment it isn't. Now, what was the most surprising finding for you?" },
      { s: 'C', text: "For me, it was the reason people drive. I was sure it would be cost, that people think the bus is too expensive. But actually most people said the bus was cheaper. The problem was reliability. They just couldn't trust it to get them in for a nine o'clock lecture." },
      { s: 'B', text: "And for me it was cycling. Only about six per cent of people cycle, which is way lower than I'd expected, considering how many bike racks there are on campus." },
      { s: 'A', text: "Interesting. Did you think about the time of year?" },
      { s: 'B', text: "Oh. We ran it in November." },
      { s: 'A', text: "Right. Well, in November the weather alone would put a lot of people off cycling. You don't need to run the survey again, there isn't time, but you should mention it as a limitation in your discussion." },
      { s: 'C', text: "Okay, that makes sense." },
      { s: 'A', text: "Now, my main concern overall is length. You're nearly two thousand words over the limit. There are a few small errors in the referencing too, but those are easy to fix. The length is the real problem." },
      { s: 'B', text: "We thought it might be a bit long." },
      { s: 'A', text: "Let me go through it section by section, and that'll show you where to cut. The introduction first. Maya, you mentioned in your email that you wanted to add more background there." },
      { s: 'B', text: "Yes, we thought it might be a bit thin." },
      { s: 'A', text: "I wouldn't add anything. It sets out your aims clearly and it's a good length. Leave it exactly as it is." },
      { s: 'C', text: "Great. What about the methodology?" },
      { s: 'A', text: "That's actually the one place where you need to write more, not less. You don't explain how you chose who to send the survey to, or what the questions were." },
      { s: 'C', text: "Should we include the whole questionnaire?" },
      { s: 'A', text: "Put that in an appendix, and describe it briefly in the section itself. Then the results. The content is good, but the pie chart on page six is very hard to read. There are far too many colours. A simple bar chart would be much clearer." },
      { s: 'B', text: "Okay, we'll redo that." },
      { s: 'A', text: "The discussion is where most of your extra words are. You repeat a lot of the results there, almost word for word. I'd cut it back by about half." },
      { s: 'C', text: "Right. And the recommendations? We were quite pleased with those." },
      { s: 'A', text: "So you should be. They're good, practical ideas. The trouble is they're hidden at the end of the discussion, where a reader might miss them. Take them out and put them in a separate section of their own, just before the conclusion." },
      { s: 'B', text: "That's really helpful. Thanks, Dr Okafor." }
    ],
    groups: [
      {
        type: 'mcq',
        instructions: 'Questions 1–5. Choose the correct letter, A, B or C.',
        questions: [
          { n: 1, q: 'Why did the students carry out their survey online?', options: ['A It was the quickest method.', 'B It reached a wider range of students.', 'C Students prefer answering questions online.'], answer: 'B', explain: "Liam : « it was quicker ... but that wasn't really the main reason ». Maya : « Online, we could reach part-time students too »." },
          { n: 2, q: 'What surprised Liam most?', options: ['A how expensive the buses are', 'B how important reliability was to drivers', 'C how many students drive to campus'], answer: 'B', explain: "Il pensait que ce serait le coût, mais « The problem was reliability. They just couldn't trust it »." },
          { n: 3, q: 'What does Maya say about cycling?', options: ['A Fewer students cycle than she had expected.', 'B The bike racks on campus are usually full.', 'C Cycling has become more popular recently.'], answer: 'A', explain: "« Only about six per cent ... which is way lower than I'd expected »." },
          { n: 4, q: 'What does the tutor say about the timing of the survey?', options: ['A The survey should be repeated in the summer.', 'B It should be mentioned as a weakness of the study.', 'C It is unlikely to have affected the results.'], answer: 'B', explain: "« You don't need to run the survey again ... you should mention it as a limitation » : « limitation » = « weakness »." },
          { n: 5, q: 'According to the tutor, the main problem with the report is', options: ['A its length.', 'B its referencing.', 'C its title.'], answer: 'A', explain: "« my main concern overall is length ». Les références : « small errors ... easy to fix »." }
        ]
      },
      {
        type: 'matching',
        instructions: 'Questions 6–10. What does the tutor say about each section of the report? Choose FIVE answers from the box and write the correct letter, A–F, next to Questions 6–10.',
        options: [
          { key: 'A', text: 'should be made shorter' },
          { key: 'B', text: 'needs more detail' },
          { key: 'C', text: 'should be moved' },
          { key: 'D', text: 'needs no changes' },
          { key: 'E', text: 'needs a clearer visual' },
          { key: 'F', text: 'needs more references' }
        ],
        questions: [
          { n: 6, q: 'Introduction', answer: 'D', explain: "Piège : les étudiants voulaient ajouter du contexte, mais le tuteur dit « I wouldn't add anything ... Leave it exactly as it is »." },
          { n: 7, q: 'Methodology', answer: 'B', explain: "« the one place where you need to write more, not less »." },
          { n: 8, q: 'Results', answer: 'E', explain: "« the pie chart ... is very hard to read ... A simple bar chart would be much clearer » : « chart » = « visual »." },
          { n: 9, q: 'Discussion', answer: 'A', explain: "« I'd cut it back by about half » : « cut back » = raccourcir." },
          { n: 10, q: 'Recommendations', answer: 'C', explain: "« Take them out and put them in a separate section of their own, just before the conclusion » : déplacer la section." }
        ]
      }
    ]
  },

  {
    id: 'l3-2',
    part: 3,
    title: 'Preparing a case study on the four-day week',
    context: 'You will hear two business students, Priya and Josh, discussing their case study presentation with their tutor.',
    level: '7-8',
    speakers: [
      { id: 'A', name: 'Dr Kelly (tutor)', voice: 'female', accent: 'en-IE' },
      { id: 'B', name: 'Priya', voice: 'female', accent: 'en-AU' },
      { id: 'C', name: 'Josh', voice: 'male', accent: 'en-US' }
    ],
    script: [
      { s: 'A', text: "So, you two are looking at the software company that switched to a four-day week. What made you choose that one? There are quite a few examples around now." },
      { s: 'C', text: "Well, to be honest, at first it was because it was all over the news last year, so we'd both heard of it." },
      { s: 'B', text: "But that's not really why we stuck with it. The main thing is that the company published really detailed data, month by month, for the whole trial. Most firms just put out a press release saying it went well." },
      { s: 'A', text: "That's a good reason. And what have you found so far about productivity?" },
      { s: 'C', text: "The headline figure is that overall productivity went up by eight per cent. But when you look at the departments separately, it's not that simple. Development and sales improved, but customer service actually got slightly worse, because there were fewer people answering calls on any one day." },
      { s: 'A', text: "That's exactly the kind of detail that will make your presentation stand out. Now, I'd suggest you don't spend too long on staff wellbeing. Everyone expects that people will be happier with an extra day off. What's much more interesting is whether this model could work in other kinds of organisation, a hospital, say, or a factory. Make that your focus." },
      { s: 'B', text: "Okay. Can I mention one problem we found, though? We assumed customers would complain, but there were actually very few complaints. The bigger issue was that some staff felt they had to squeeze five days of work into four, so they were doing ten-hour days and feeling quite stressed." },
      { s: 'A', text: "Yes, definitely include that. It connects to the question of whether it works elsewhere. Now, let's talk about your sources. What have you got?" },
      { s: 'B', text: "The main one is the company's annual report. That's where all the monthly figures are." },
      { s: 'A', text: "Good. Since it's the most detailed thing you have, build the presentation around that, but remember it was written by the company, so be aware of that." },
      { s: 'C', text: "Then there's a long newspaper article, which is where we first read about it." },
      { s: 'A', text: "Journalists tend to simplify things. I'd use it to set the scene, for background, but don't take any figures from it." },
      { s: 'B', text: "We also found a staff survey that was published by the union. It's useful, but some of the percentages don't quite add up." },
      { s: 'A', text: "Then don't throw it away, but go back to the original data and check those numbers carefully before you quote any of them." },
      { s: 'C', text: "We've also got government statistics on average working hours." },
      { s: 'A', text: "Those won't tell you anything about this company specifically, but they're useful context. Use them as background, to show how unusual a four-day week is." },
      { s: 'C', text: "And there's a blog by someone who says they used to work there. It's really entertaining, actually." },
      { s: 'B', text: "I'm not sure about that one, Josh. It's anonymous." },
      { s: 'A', text: "I agree with Priya. You can't check who wrote it, and the writer clearly has a grudge against the company. I'd leave it out altogether." },
      { s: 'C', text: "Fair enough. Last thing: how should we start the presentation? I thought we could begin with the history of the company." },
      { s: 'A', text: "Hmm, that risks being a bit dull for the first minute." },
      { s: 'B', text: "What if we start by asking the audience a question, like, how many of you would take a twenty per cent pay cut for a three-day weekend? Then we could reveal that the staff here didn't have to." },
      { s: 'C', text: "Oh, I like that. That's much better than the history." },
      { s: 'A', text: "Good. Go with that, and keep the company background short." }
    ],
    groups: [
      {
        type: 'mcq',
        instructions: 'Questions 1–5. Choose the correct letter, A, B or C.',
        questions: [
          { n: 1, q: 'Why did the students finally decide to use this company as their case study?', options: ['A It had received a lot of media attention.', 'B It had made detailed information publicly available.', 'C It was the only company that had tried a four-day week.'], answer: 'B', explain: "Piège A : c'était la raison de départ (« at first it was because it was all over the news »), mais « that's not really why we stuck with it. The main thing is that the company published really detailed data »." },
          { n: 2, q: 'What does Josh say about the productivity figures?', options: ['A They have probably been exaggerated.', 'B They hide differences between departments.', 'C They show that every team improved.'], answer: 'B', explain: "« when you look at the departments separately, it's not that simple ... customer service actually got slightly worse »." },
          { n: 3, q: 'The tutor advises the students to focus on', options: ['A how the four-day week affected staff wellbeing.', 'B whether other organisations could use the model.', 'C the financial cost of the scheme.'], answer: 'B', explain: "« What's much more interesting is whether this model could work in other kinds of organisation ... Make that your focus ». Le bien-être (A) est explicitement écarté." },
          { n: 4, q: 'What problem does Priya mention?', options: ['A Some employees worked very long days.', 'B Customers made a lot of complaints.', 'C Managers were opposed to the change.'], answer: 'A', explain: "« there were actually very few complaints » élimine B. « they were doing ten-hour days and feeling quite stressed »." },
          { n: 5, q: 'How do they decide to begin the presentation?', options: ['A with the history of the company', 'B with a question for the audience', 'C with the main findings'], answer: 'B', explain: "Josh propose l'histoire, le tuteur trouve cela « a bit dull ». Priya : « start by asking the audience a question » ; tuteur : « Go with that »." }
        ]
      },
      {
        type: 'matching',
        instructions: 'Questions 6–10. What do they decide to do with each of the following sources? Choose your answers from the box and write the correct letter, A–D, next to Questions 6–10. You may use any letter more than once.',
        options: [
          { key: 'A', text: 'use it as the main source' },
          { key: 'B', text: 'use it for background only' },
          { key: 'C', text: 'check its figures before using it' },
          { key: 'D', text: 'not use it at all' }
        ],
        questions: [
          { n: 6, q: 'the company’s annual report', answer: 'A', explain: "« build the presentation around that » : c'est la source principale (avec une réserve, car écrite par l'entreprise)." },
          { n: 7, q: 'the newspaper article', answer: 'B', explain: "« I'd use it to set the scene, for background, but don't take any figures from it »." },
          { n: 8, q: 'the staff survey', answer: 'C', explain: "« some of the percentages don't quite add up » → « check those numbers carefully before you quote any of them »." },
          { n: 9, q: 'the government statistics', answer: 'B', explain: "« they're useful context. Use them as background » : « context » = « background »." },
          { n: 10, q: 'the former employee’s blog', answer: 'D', explain: "Josh l'aime bien (« really entertaining »), mais la tutrice conclut : « I'd leave it out altogether »." }
        ]
      }
    ]
  },

  // ───────────────────────────── PART 4 ─────────────────────────────
  {
    id: 'l4-1',
    part: 4,
    title: 'The shipping container and world trade',
    context: 'You will hear part of a lecture on the history and impact of the shipping container.',
    level: '6-7',
    speakers: [
      { id: 'A', name: 'Lecturer', voice: 'male', accent: 'en-US' }
    ],
    script: [
      { s: 'A', text: "Good morning, everyone. Today I want to talk about an invention that most people never think about, but which has probably shaped your life more than the smartphone in your pocket. I'm talking about the shipping container, that simple steel box you see stacked on ships and trucks." },
      { s: 'A', text: "To understand why it mattered, we need to look at how goods were moved before it existed. Until the middle of the twentieth century, cargo was loaded onto ships piece by piece, by hand. Dock workers carried sacks, rolled barrels and lifted wooden crates, one at a time. It was slow, exhausting and dangerous work. A typical cargo ship could spend up to a week in port just being loaded and unloaded, which meant ships spent almost as much time tied up at the dock as they did at sea. And there was another problem. Theft was extremely common at the docks. With thousands of individual items passing through so many hands, a certain amount of cargo simply disappeared." },
      { s: 'A', text: "So who came up with the solution? The man usually given the credit was an American who, interestingly, didn't come from shipping at all. He ran a trucking company. His frustration was watching his trucks wait for hours at the port while their loads were taken off item by item. His idea was simple: why not lift the whole box off the truck and put it straight onto the ship? The first voyage using his containers took place in nineteen fifty-six." },
      { s: 'A', text: "Now, you might think the key innovation was the box itself. It wasn't, really. Boxes had been tried before. The real breakthrough came in the following decade, when the industry agreed on standard sizes. Once every container had the same dimensions, a box could move from a ship to a train to a truck without anyone ever opening it, and cranes, ships and ports could all be designed around it." },
      { s: 'A', text: "The effects were dramatic. People often assume the biggest benefit was speed, and loading certainly became much faster. But economists generally agree that the most important change was cost. The cost of loading a ship fell by more than ninety-five per cent. Suddenly, transport became such a small part of the price of goods that it hardly mattered where they were made." },
      { s: 'A', text: "This had consequences for cities, too. Traditional ports were in the middle of cities like London and New York, but container ports need enormous amounts of space, for stacking boxes and for trucks to move around. So ports moved out of city centres to new sites, often many miles away. And the human cost was heavy. Because one crane operator could now do the work of dozens of people, a huge number of dock workers lost their jobs within a generation." },
      { s: 'A', text: "Perhaps the biggest long-term effect, though, was on manufacturing. Before containers, it made sense to build factories close to their customers. Afterwards, a company could make its products on the other side of the world and still sell them cheaply. In that sense, the container is one of the foundations of what we now call globalisation." },
      { s: 'A', text: "Finally, a word about the problems. Container ships today are vast, carrying twenty thousand boxes or more. But they are not without risk. Every year, a number of containers are lost overboard, mostly during storms, when ships roll heavily and the stacks collapse. Some of these boxes float just below the surface for weeks, which is a real danger to smaller boats. Next week, we'll look at how the industry is trying to reduce its environmental impact." }
    ],
    groups: [
      {
        type: 'completion',
        instructions: 'Questions 1–10. Complete the notes below. Write ONE WORD AND/OR A NUMBER for each answer.',
        wordLimit: 1,
        questions: [
          { n: 1, q: 'Before containers: goods carried by hand, e.g. sacks, barrels and ___', answer: ['crates'], explain: "« Dock workers carried sacks, rolled barrels and lifted wooden crates ». Avec ONE WORD, on écrit seulement « crates »." },
          { n: 2, q: 'A ship could spend up to a ___ in port', answer: ['week'], explain: "« A typical cargo ship could spend up to a week in port »." },
          { n: 3, q: '___ was a frequent problem at docks', answer: ['theft'], explain: "« Theft was extremely common at the docks » : « extremely common » = « frequent »." },
          { n: 4, q: 'The inventor originally ran a ___ company', answer: ['trucking'], explain: "« didn't come from shipping at all. He ran a trucking company ». Piège : « shipping » est cité, mais pour être écarté." },
          { n: 5, q: 'Key breakthrough: agreement on standard ___', answer: ['sizes', 'dimensions'], explain: "« It wasn't [the box], really ... The real breakthrough came ... when the industry agreed on standard sizes »." },
          { n: 6, q: 'Cost of loading a ship fell by over ___ %', answer: ['95', 'ninety-five', 'ninety five'], explain: "« The cost of loading a ship fell by more than ninety-five per cent ». Piège : la vitesse est citée d'abord, mais le plus important est le coût." },
          { n: 7, q: 'Ports moved out of cities because they needed more ___', answer: ['space'], explain: "« container ports need enormous amounts of space »." },
          { n: 8, q: 'Many dock workers lost their ___', answer: ['jobs'], explain: "« a huge number of dock workers lost their jobs within a generation »." },
          { n: 9, q: 'Factories no longer needed to be near their ___', answer: ['customers'], explain: "« Before containers, it made sense to build factories close to their customers »." },
          { n: 10, q: 'Containers fall overboard, mainly during ___', answer: ['storms'], explain: "« a number of containers are lost overboard, mostly during storms » : « mostly » = « mainly »." }
        ]
      }
    ]
  },

  {
    id: 'l4-2',
    part: 4,
    title: 'Urban heat islands',
    context: 'You will hear a lecture on why cities are warmer than the surrounding countryside and what can be done about it.',
    level: '7-8',
    speakers: [
      { id: 'A', name: 'Lecturer', voice: 'female', accent: 'en-IE' }
    ],
    script: [
      { s: 'A', text: "Good afternoon. In today's session, I'm going to look at a phenomenon that affects more than half of the world's population, because more than half of us now live in cities. It's known as the urban heat island effect, and put simply, it describes the way in which cities tend to be noticeably warmer than the countryside around them." },
      { s: 'A', text: "How much warmer? Well, it depends very much on the time of day. During the day, the difference is often surprisingly small, perhaps one or two degrees. It's at night that the effect really shows itself. On a calm, clear night, a large city can be as much as seven degrees warmer than nearby rural areas. That's because the city goes on releasing heat long after the sun has gone down." },
      { s: 'A', text: "So what causes it? There are several factors, and they work together. The first is the materials cities are built from. Dark surfaces, and asphalt is the classic example, absorb a great deal of the sun's energy during the day and reflect very little of it back. Concrete and brick do something similar. They act like storage heaters, slowly giving off that heat through the night." },
      { s: 'A', text: "The second factor is what cities lack, and that's vegetation. In the countryside, plants cool the air through evaporation, as water passes from their leaves into the atmosphere. Replace fields and trees with roads and roofs, and you lose that natural cooling." },
      { s: 'A', text: "Third, cities produce their own heat. Vehicles, factories and, ironically, air conditioning units all release waste heat into the streets. And fourth, there's the shape of the city itself. Tall buildings close together create what we call urban canyons. They trap heat between them and reduce the wind, which would otherwise carry some of that warm air away." },
      { s: 'A', text: "Why does this matter? Partly it's economic. Hotter cities mean more demand for cooling, so electricity use rises sharply during heatwaves, which puts pressure on supply. But the more serious concern is health. High night-time temperatures prevent the body from recovering after a hot day, and the risk is greatest for the elderly, especially those who live alone. Several major heatwaves in recent decades have shown that the death rate in cities is significantly higher than in surrounding areas." },
      { s: 'A', text: "So what can be done? One of the simplest solutions is the so-called cool roof. This just means painting roofs white, or covering them with a reflective material, so that they reflect sunlight instead of absorbing it. Studies have shown that this can lower the temperature inside a top-floor flat by several degrees. However, there's a catch. In places with cold winters, a cool roof also reflects away heat that you actually want, so it can increase heating costs in winter. Planners need to weigh that up carefully." },
      { s: 'A', text: "The other main strategy is planting trees. Trees cool the air through evaporation, as I mentioned, but research suggests they're most effective when they're positioned to provide shade for pavements and walls, so that the sun never reaches those surfaces in the first place. A tree in the wrong place may do surprisingly little. So, simple ideas, but they need to be applied with some thought. Next time, we'll look at a few cities that have done this particularly well." }
    ],
    groups: [
      {
        type: 'completion',
        instructions: 'Questions 1–10. Complete the notes below. Write ONE WORD AND/OR A NUMBER for each answer.',
        wordLimit: 1,
        questions: [
          { n: 1, q: 'At night, a city can be up to ___ degrees warmer than the countryside', answer: ['7', 'seven'], explain: "Piège : le jour, « perhaps one or two degrees ». La nuit : « as much as seven degrees warmer »." },
          { n: 2, q: 'Dark surfaces such as ___ absorb the sun’s energy', answer: ['asphalt'], explain: "« Dark surfaces, and asphalt is the classic example, absorb a great deal of the sun's energy »." },
          { n: 3, q: 'Cities lack ___, which cools the air through evaporation', answer: ['vegetation', 'plants'], explain: "« what cities lack, and that's vegetation. In the countryside, plants cool the air through evaporation »." },
          { n: 4, q: 'Vehicles and air conditioning release waste ___', answer: ['heat'], explain: "« all release waste heat into the streets »." },
          { n: 5, q: 'Tall buildings trap heat and reduce the ___', answer: ['wind'], explain: "« They trap heat between them and reduce the wind »." },
          { n: 6, q: 'Effect: higher ___ use for cooling', answer: ['electricity'], explain: "« electricity use rises sharply during heatwaves »." },
          { n: 7, q: 'Health risk is greatest for the ___', answer: ['elderly'], explain: "« the risk is greatest for the elderly, especially those who live alone »." },
          { n: 8, q: 'Cool roofs: painted ___ or covered in reflective material', answer: ['white'], explain: "« This just means painting roofs white, or covering them with a reflective material »." },
          { n: 9, q: 'Drawback of cool roofs: higher heating costs in ___', answer: ['winter'], explain: "« there's a catch ... it can increase heating costs in winter ». « a catch » = un inconvénient caché." },
          { n: 10, q: 'Trees work best when placed to give ___ to pavements and walls', answer: ['shade'], explain: "« they're most effective when they're positioned to provide shade for pavements and walls »." }
        ]
      }
    ]
  }
];
