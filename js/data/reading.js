export default [
  // ───────────────────────────── SECTION 1 ─────────────────────────────
  {
    id: 'r1-1',
    section: 1,
    title: 'Ashby Green Community Noticeboard',
    level: '5-6',
    minutes: 15,
    passage: `<h4>Ashby Green Community Noticeboard</h4>
<p data-p="A"><strong>A — Ashby Green Bike Repairs</strong><br>Punctures, brakes, gears and full services for all types of bicycle, including electric bikes. Workshop visits are by appointment only, Tuesday to Saturday. Can't get to us? Our call-out service covers anywhere within 10 miles of the village. Every repair over £30 includes a free safety check.</p>
<p data-p="B"><strong>B — Little Steps Childminding</strong><br>Fully registered and first-aid trained childminder offering a warm, home-from-home setting for children aged one to four. I care for no more than four children at a time, so every child gets plenty of individual attention. Places available from September. Why not book a free trial morning to see if we suit you?</p>
<p data-p="C"><strong>C — Hollis &amp; Daughter Removals</strong><br>Family-run removal firm, local and long-distance. Boxes, tape and bubble wrap are available at cost price. All goods insured up to £50,000. Moving at the weekend? We charge exactly the same as on weekdays. Email us a list of your furniture and we'll send you a written quote within 24 hours.</p>
<p data-p="D"><strong>D — Green Thumb Garden Help</strong><br>Retired horticulturist offers hedge trimming, lawn care and seasonal planting. Reduced rates for anyone over 65. Please note: I do not take away garden waste, so you will need your own green bin or a trip to the recycling centre. Work in heavy rain is not possible; if the weather is bad, I will rearrange your visit at no extra charge.</p>
<p data-p="E"><strong>E — Speak Easy Language Café</strong><br>Want to practise a language in a relaxed atmosphere? Join us every Thursday, 7–9 pm, upstairs at Ashby Green Library. There are tables for Spanish, French and Portuguese, each with a fluent speaker to guide the conversation. Complete beginners are very welcome. Entry and drinks are free, although donations towards our costs are appreciated. Just turn up — there's no need to book.</p>
<p data-p="F"><strong>F — QuickFix Computer Help</strong><br>Slow laptop? Printer won't connect? Lost important files? We repair laptops, desktops and printers in your own home, with evening appointments available. If we can't fix the problem, you don't pay a penny. Students get 10% off on showing a valid student card.</p>`,
    groups: [
      {
        type: 'matching',
        instructions: 'Questions 1–9. Look at the six advertisements, A–F. Which advertisement mentions the following? Write the correct letter, A–F. You may use any letter more than once.',
        options: [
          { key: 'A', text: 'Ashby Green Bike Repairs' },
          { key: 'B', text: 'Little Steps Childminding' },
          { key: 'C', text: 'Hollis & Daughter Removals' },
          { key: 'D', text: 'Green Thumb Garden Help' },
          { key: 'E', text: 'Speak Easy Language Café' },
          { key: 'F', text: 'QuickFix Computer Help' }
        ],
        questions: [
          { n: 1, q: 'lower prices for older customers', answer: 'D', explain: "« Reduced rates for anyone over 65 » : « reduced rates » = prix plus bas, « over 65 » = personnes âgées. Paraphrase classique." },
          { n: 2, q: 'no payment if the service is unsuccessful', answer: 'F', explain: "« If we can't fix the problem, you don't pay a penny » : si la réparation échoue, on ne paie rien." },
          { n: 3, q: 'a chance to try the service without paying', answer: 'B', explain: "« book a free trial morning » : une matinée d'essai gratuite. Attention, E est aussi gratuit, mais ce n'est pas un « essai » d'un service payant." },
          { n: 4, q: 'no need to make a reservation', answer: 'E', explain: "« Just turn up — there's no need to book ». Piège : A parle de rendez-vous, mais pour dire le contraire (« by appointment only »)." },
          { n: 5, q: 'the same price at weekends as during the week', answer: 'C', explain: "« Moving at the weekend? We charge exactly the same as on weekdays »." },
          { n: 6, q: 'a price estimate that is written down', answer: 'C', explain: "« we'll send you a written quote within 24 hours » : « quote » = devis, « written » = par écrit." },
          { n: 7, q: 'an extra service included free with certain jobs', answer: 'A', explain: "« Every repair over £30 includes a free safety check » : seulement pour certaines réparations (plus de 30 £), d'où « certain jobs »." },
          { n: 8, q: 'a possible change of date because of conditions outside', answer: 'D', explain: "« if the weather is bad, I will rearrange your visit » : « rearrange » = changer la date, « weather » = conditions extérieures." },
          { n: 9, q: 'a limit on how many people are looked after together', answer: 'B', explain: "« I care for no more than four children at a time » : limite de quatre enfants en même temps." }
        ]
      },
      {
        type: 'tfng',
        instructions: 'Questions 10–14. Do the following statements agree with the information given in the advertisements? Write TRUE, FALSE or NOT GIVEN.',
        questions: [
          { n: 10, q: 'Little Steps accepts babies under one year old.', answer: 'FALSE', explain: "Le texte dit « children aged one to four » : l'âge minimum est un an, donc les bébés de moins d'un an ne sont pas acceptés." },
          { n: 11, q: 'Hollis & Daughter provide packing materials free of charge.', answer: 'FALSE', explain: "« Boxes, tape and bubble wrap are available at cost price » : « at cost price » = au prix coûtant, donc payant (mais sans marge). Ce n'est pas gratuit." },
          { n: 12, q: 'Each language group at the café is led by someone who speaks the language well.', answer: 'TRUE', explain: "« each with a fluent speaker to guide the conversation » : « fluent speaker » = quelqu'un qui parle bien, « guide » = mener." },
          { n: 13, q: 'Visitors to the language café have to pay for their drinks.', answer: 'FALSE', explain: "« Entry and drinks are free, although donations ... are appreciated » : les dons sont bienvenus mais pas obligatoires. Les boissons sont gratuites." },
          { n: 14, q: 'QuickFix can also repair mobile phones.', answer: 'NOT GIVEN', explain: "L'annonce cite seulement « laptops, desktops and printers ». Les téléphones ne sont jamais mentionnés : on ne peut ni confirmer ni contredire." }
        ]
      }
    ]
  },

  {
    id: 'r1-2',
    section: 1,
    title: 'Harbourside Leisure Centre — Changes from 1 March',
    level: '6-7',
    minutes: 20,
    passage: `<h4>Harbourside Leisure Centre</h4>
<p><strong>Important changes for members from 1 March</strong></p>
<p data-p="A"><strong>Pool refurbishment</strong><br>Our main pool will close on 1 March for six weeks while new filters and changing rooms are installed. The learner pool will remain open throughout for lessons and family sessions. During this period, members may use the lane-swimming sessions at Kingsmead Pool free of charge on presentation of a valid Harbourside membership card.</p>
<p data-p="B"><strong>Opening hours</strong><br>Following requests from members, we will open earlier on weekdays. New hours are: Monday to Friday 6.30 am–10 pm (previously 7 am–10 pm); Saturday and Sunday 8 am–8 pm; bank holidays 9 am–5 pm.</p>
<p data-p="C"><strong>Gym inductions</strong><br>All new members must complete a gym induction before using the fitness suite. Inductions last 45 minutes and can be booked at reception. Members who can show that they have trained regularly at another gym may choose a shorter 20-minute fitness review instead.</p>
<p data-p="D"><strong>Class bookings</strong><br>Classes can now be booked up to seven days in advance through our website or app. Members who do not attend a class and have not cancelled at least two hours before it starts will be charged £3. Gold members are not charged, but repeated non-attendance may result in their online booking being suspended for a month.</p>
<p data-p="E"><strong>Lockers</strong><br>The old coin-operated lockers have been replaced by digital lockers. Simply choose your own four-digit code each time you use one. Lockers are emptied every night at closing time; any items found will be kept at reception for 14 days.</p>
<p data-p="F"><strong>Parking</strong><br>Members may park free for up to three hours. To use this benefit, please give your vehicle's registration number at reception so that it can be added to our system. Non-members pay £1.50 per hour.</p>
<p data-p="G"><strong>Children in the pool</strong><br>Children under eight must be accompanied in the water by an adult aged 16 or over. One adult may supervise a maximum of two children under five.</p>`,
    groups: [
      {
        type: 'tfng',
        instructions: 'Questions 1–7. Do the following statements agree with the information given in the notice? Write TRUE, FALSE or NOT GIVEN.',
        questions: [
          { n: 1, q: 'Members will not be able to swim at Harbourside while the main pool is closed.', answer: 'FALSE', explain: "« The learner pool will remain open throughout » : on peut encore nager à Harbourside (petit bassin), donc l'affirmation est fausse." },
          { n: 2, q: 'Members must pay an extra fee to swim at Kingsmead Pool.', answer: 'FALSE', explain: "« free of charge on presentation of a valid Harbourside membership card » : c'est gratuit pour les membres." },
          { n: 3, q: 'The centre now opens earlier on weekdays than it did before.', answer: 'TRUE', explain: "« 6.30 am–10 pm (previously 7 am–10 pm) » : avant 7 h, maintenant 6 h 30, donc plus tôt." },
          { n: 4, q: 'Every new member has to complete a 45-minute induction before using the gym.', answer: 'FALSE', explain: "Le piège est « every ». Ceux qui s'entraînaient déjà ailleurs peuvent faire « a shorter 20-minute fitness review instead ». Ce n'est donc pas obligatoire pour tout le monde." },
          { n: 5, q: 'There is a charge for the 20-minute fitness review.', answer: 'NOT GIVEN', explain: "Le texte ne parle jamais du prix des inductions ni du « fitness review ». Information absente." },
          { n: 6, q: 'Gold members who miss classes will never face any penalty.', answer: 'FALSE', explain: "Ils ne paient pas les 3 £, mais « repeated non-attendance may result in their online booking being suspended ». « Never » est donc faux." },
          { n: 7, q: 'The new lockers are more secure than the old ones.', answer: 'NOT GIVEN', explain: "Le texte décrit les nouveaux casiers (« choose your own four-digit code ») mais ne compare jamais leur sécurité à celle des anciens." }
        ]
      },
      {
        type: 'short',
        instructions: 'Questions 8–13. Answer the questions below. Choose NO MORE THAN TWO WORDS AND/OR A NUMBER from the notice for each answer.',
        wordLimit: 2,
        questions: [
          { n: 8, q: 'Which part of the pool facilities will stay open during the refurbishment?', answer: ['learner pool', 'the learner pool'], explain: "« The learner pool will remain open throughout ». « Remain open » = rester ouvert." },
          { n: 9, q: 'How far ahead can members reserve a place in a class?', answer: ['seven days', '7 days', 'a week', 'one week'], explain: "« Classes can now be booked up to seven days in advance ». « reserve » = « book », « how far ahead » = « in advance »." },
          { n: 10, q: 'What do members need to choose in order to use a locker?', answer: ['four-digit code', '4-digit code', 'code', 'a code', 'four digit code'], explain: "« Simply choose your own four-digit code each time you use one ». Un mot composé avec trait d'union compte comme un seul mot." },
          { n: 11, q: 'For how long will items left in lockers overnight be kept?', answer: ['14 days', 'fourteen days'], explain: "« any items found will be kept at reception for 14 days »." },
          { n: 12, q: 'What information about their car must members give at reception to park for free?', answer: ['registration number', 'registration'], explain: "« please give your vehicle's registration number at reception » : le numéro d'immatriculation." },
          { n: 13, q: 'What is the minimum age of an adult who goes into the water with a child under eight?', answer: ['16', 'sixteen'], explain: "« accompanied in the water by an adult aged 16 or over » : 16 ans minimum." }
        ]
      }
    ]
  },

  {
    id: 'r1-3',
    section: 1,
    title: 'Island Link Ferries — Summer Service to Kerran',
    level: '5-6',
    minutes: 15,
    passage: `<h4>Island Link Ferries</h4>
<p><strong>Port Elwin – Kerran Island: summer timetable (1 May – 30 September)</strong></p>
<table>
<tr><th>Depart Port Elwin</th><th>Depart Kerran</th><th>Days</th></tr>
<tr><td>07.15</td><td>08.20</td><td>Monday–Friday only</td></tr>
<tr><td>09.30</td><td>10.45</td><td>Daily</td></tr>
<tr><td>12.00</td><td>13.30</td><td>Daily</td></tr>
<tr><td>15.45</td><td>17.00</td><td>Daily</td></tr>
<tr><td>18.30</td><td>19.45</td><td>Friday and Saturday only</td></tr>
</table>
<p>The crossing takes approximately 50 minutes.</p>
<p data-p="A"><strong>Fares</strong><br>Adult single £8.50, adult return £14.00. Children aged 5–15 travel at half the adult fare; children under five travel free. Bicycles are carried for £2 each way. Spaces for cars are limited and must be reserved in advance online or by phone. Foot passengers may buy tickets at the terminal kiosk (cards only) or on board (cash only).</p>
<p data-p="B"><strong>Saver Card</strong><br>Regular travellers can save money with a Saver Card, which gives 10 single journeys for £60. The card is valid for three months from the date of purchase and may only be used by the person whose name is printed on it.</p>
<p data-p="C"><strong>Luggage and pets</strong><br>Each passenger may bring up to two large items of luggage free of charge. Bulky items such as surfboards and kayaks can be carried for a fee of £5, but space must be arranged at least 24 hours before travel. Dogs are welcome on the outer deck only and must be kept on a lead at all times.</p>
<p data-p="D"><strong>Weather</strong><br>Sailings may be delayed or cancelled in strong winds. Up-to-date information is posted on our website, or you can receive it by signing up for free text alerts.</p>
<p data-p="E"><strong>Onward travel</strong><br>Bus 22 meets every ferry at Kerran harbour and runs to Westbay village. Show your ferry ticket to the driver for a half-price fare.</p>`,
    groups: [
      {
        type: 'short',
        instructions: 'Questions 1–7. Answer the questions below. Choose NO MORE THAN TWO WORDS AND/OR A NUMBER from the text for each answer.',
        wordLimit: 2,
        questions: [
          { n: 1, q: 'How long does the journey between Port Elwin and Kerran take?', answer: ['50 minutes', 'fifty minutes', 'approximately 50 minutes'], explain: "« The crossing takes approximately 50 minutes ». « Crossing » = la traversée = « journey »." },
          { n: 2, q: 'What time is the first ferry from Port Elwin on a Sunday?', answer: ['09.30', '9.30', '9:30', '09:30', '9.30 am'], explain: "Le départ de 07.15 est « Monday–Friday only ». Le premier départ quotidien (« Daily ») est donc 09.30. Piège : ne pas répondre 07.15." },
          { n: 3, q: 'How must foot passengers pay if they buy a ticket on the ferry?', answer: ['cash', 'in cash', 'cash only'], explain: "« on board (cash only) ». « On board » = sur le bateau. Piège : au guichet c'est l'inverse, « cards only »." },
          { n: 4, q: 'Which vehicles must be booked before travelling?', answer: ['cars'], explain: "« Spaces for cars are limited and must be reserved in advance » : « booked » = « reserved »." },
          { n: 5, q: 'How many large pieces of luggage can each passenger take without paying?', answer: ['two', '2'], explain: "« up to two large items of luggage free of charge »." },
          { n: 6, q: 'In which part of the ferry are dogs allowed?', answer: ['outer deck', 'the outer deck'], explain: "« Dogs are welcome on the outer deck only »." },
          { n: 7, q: 'Which bus connects with the ferry on Kerran?', answer: ['bus 22', '22', 'number 22'], explain: "« Bus 22 meets every ferry at Kerran harbour »." }
        ]
      },
      {
        type: 'completion',
        instructions: 'Questions 8–12. Complete the notes below. Choose NO MORE THAN TWO WORDS AND/OR A NUMBER from the text for each answer.',
        wordLimit: 2,
        questions: [
          { n: 8, q: 'Saver Card: covers ___ single journeys', answer: ['10', 'ten'], explain: "« a Saver Card, which gives 10 single journeys for £60 »." },
          { n: 9, q: 'Saver Card: can be used for ___ after it is bought', answer: ['three months', '3 months'], explain: "« The card is valid for three months from the date of purchase »." },
          { n: 10, q: "Saver Card: only for the person whose ___ appears on the card", answer: ['name'], explain: "« may only be used by the person whose name is printed on it » : la carte est nominative." },
          { n: 11, q: 'Surfboards and kayaks: extra charge of £___', answer: ['5', '5.00', 'five'], explain: "« Bulky items such as surfboards and kayaks can be carried for a fee of £5 »." },
          { n: 12, q: 'Cancellations: check the website or register for ___', answer: ['text alerts', 'free text alerts'], explain: "« you can receive it by signing up for free text alerts » : « register » = « sign up ». « free text alerts » fait trois mots ; « text alerts » respecte la limite." }
        ]
      }
    ]
  },

  // ───────────────────────────── SECTION 2 ─────────────────────────────
  {
    id: 'r2-1',
    section: 2,
    title: 'Brightwell Logistics — New Staff Handbook (extract)',
    level: '6-7',
    minutes: 20,
    passage: `<h4>Brightwell Logistics: Handbook for New Staff</h4>
<p data-p="A"><strong>A. Probation</strong><br>All new employees serve a six-month probationary period. You will have formal review meetings with your line manager at the end of your first, third and sixth months. If more time is needed to assess your performance, probation may be extended by up to three months. During probation, either side may end the employment with one week's notice; once your post is confirmed, the notice period rises to four weeks.</p>
<p data-p="B"><strong>B. Working hours and flexitime</strong><br>The standard working week is 37.5 hours. Office staff work flexitime: you must be present during the core hours of 10 am to 3.30 pm unless you are on approved leave, but you may start at any time between 7.30 and 10 am and finish at any time between 3.30 and 7 pm. Up to 7.5 hours of extra time may be carried forward to the following month; any additional hours will be lost. Warehouse staff work fixed shifts and are not covered by the flexitime scheme.</p>
<p data-p="C"><strong>C. Annual leave</strong><br>Full-time employees receive 25 days' paid leave per year in addition to public holidays. This increases by one day for each completed year of service, up to a maximum of 30 days. The leave year runs from April to March, and up to five unused days may be carried over, provided they are taken by the end of June. Requests for more than two weeks in a row must be approved by your head of department as well as your line manager. Because so many people wish to be away between 20 December and 3 January, leave during this period is allocated on a rota basis.</p>
<p data-p="D"><strong>D. Sickness absence</strong><br>If you are unable to come to work because of illness, you must telephone your line manager before 9.30 am on your first day of absence, or no later than one hour before your shift if you work shifts. Text messages and emails are not acceptable. For absences of up to seven calendar days, you should complete a self-certification form when you return. For longer absences, a fit note from your doctor is required. Your manager will hold a short return-to-work conversation with you after every absence, however brief.</p>
<p data-p="E"><strong>E. Training and development</strong><br>Every employee is entitled to three days of paid training per year. Courses should be relevant to your current role or to a role you are likely to take on in the future. Please note that if you leave the company within twelve months of completing a course that cost more than £1,000, you may be asked to repay part of the fee.</p>
<p data-p="F"><strong>F. Expenses</strong><br>Expense claims must be submitted through the online portal within 30 days of the cost being incurred, together with scanned receipts. Staff who use their own car for business journeys are paid 45p per mile. Rail travel should be standard class unless your manager has agreed otherwise in advance.</p>`,
    groups: [
      {
        type: 'matching',
        instructions: 'Questions 1–5. The handbook extract has six sections, A–F. Which section contains the following information? Write the correct letter, A–F.',
        options: [
          { key: 'A', text: 'Probation' },
          { key: 'B', text: 'Working hours and flexitime' },
          { key: 'C', text: 'Annual leave' },
          { key: 'D', text: 'Sickness absence' },
          { key: 'E', text: 'Training and development' },
          { key: 'F', text: 'Expenses' }
        ],
        questions: [
          { n: 1, q: 'a meeting that takes place no matter how short a period away from work has been', answer: 'D', explain: "« a short return-to-work conversation with you after every absence, however brief » : « however brief » = « no matter how short »." },
          { n: 2, q: 'a situation in which an employee might have to give money back to the company', answer: 'E', explain: "« you may be asked to repay part of the fee » si on part dans les 12 mois après une formation de plus de 1 000 £. « repay » = rendre de l'argent." },
          { n: 3, q: 'a group of employees to whom a particular arrangement does not apply', answer: 'B', explain: "« Warehouse staff work fixed shifts and are not covered by the flexitime scheme »." },
          { n: 4, q: 'how an initial period of employment may be made longer', answer: 'A', explain: "« probation may be extended by up to three months » : « extended » = prolongé." },
          { n: 5, q: 'a system for sharing out time off fairly during a busy period', answer: 'C', explain: "« leave during this period is allocated on a rota basis » : un roulement (« rota ») pour répartir équitablement les congés de fin d'année." }
        ]
      },
      {
        type: 'tfng',
        instructions: 'Questions 6–10. Do the following statements agree with the information given in the handbook? Write TRUE, FALSE or NOT GIVEN.',
        questions: [
          { n: 6, q: 'New employees have three formal reviews during their probation.', answer: 'TRUE', explain: "« formal review meetings ... at the end of your first, third and sixth months » : premier, troisième, sixième mois = trois réunions." },
          { n: 7, q: 'Office staff may choose to leave work at 3 pm.', answer: 'FALSE', explain: "Les « core hours » vont jusqu'à « 3.30 pm » et on peut finir « at any time between 3.30 and 7 pm ». Partir à 15 h est donc interdit (sauf congé approuvé)." },
          { n: 8, q: 'Staff wanting more than two consecutive weeks off need approval from someone more senior than their line manager.', answer: 'TRUE', explain: "« more than two weeks in a row must be approved by your head of department as well as your line manager ». « in a row » = « consecutive »." },
          { n: 9, q: 'An employee who has worked for the company for seven years receives 32 days of annual leave.', answer: 'FALSE', explain: "25 + 7 = 32, mais le texte précise « up to a maximum of 30 days ». Le piège est le calcul sans lire la limite." },
          { n: 10, q: 'Most employees use all of their training days each year.', answer: 'NOT GIVEN', explain: "Le texte dit que chacun a droit à « three days of paid training per year », mais ne dit rien sur le nombre de salariés qui les utilisent." }
        ]
      },
      {
        type: 'completion',
        instructions: 'Questions 11–14. Complete the sentences below. Choose NO MORE THAN TWO WORDS AND/OR A NUMBER from the handbook for each answer.',
        wordLimit: 2,
        questions: [
          { n: 11, q: 'An employee who is ill must ___ their line manager rather than sending a message.', answer: ['telephone', 'phone'], explain: "« you must telephone your line manager ... Text messages and emails are not acceptable »." },
          { n: 12, q: 'An absence of more than seven days requires a ___ from a doctor.', answer: ['fit note'], explain: "« For longer absences, a fit note from your doctor is required »." },
          { n: 13, q: 'Expense claims must be made within ___ of the cost.', answer: ['30 days', 'thirty days'], explain: "« within 30 days of the cost being incurred »." },
          { n: 14, q: 'Staff using their own vehicle for work receive ___ for every mile.', answer: ['45p', '45 pence', '£0.45'], explain: "« Staff who use their own car for business journeys are paid 45p per mile » : « per mile » = « for every mile »." }
        ]
      }
    ]
  },

  {
    id: 'r2-2',
    section: 2,
    title: 'Visitor Services Coordinator — Job Advert and Application Guidance',
    level: '6-7',
    minutes: 20,
    passage: `<h4>Northgate Museum and Gallery</h4>
<p><strong>Visitor Services Coordinator</strong><br>Permanent, full-time (35 hours per week, including one weekend day in every two)<br>Salary: £27,400–£30,100, depending on experience</p>
<p data-p="A"><strong>About the role</strong><br>Northgate welcomes more than 400,000 visitors a year, and our visitor services team is the first point of contact for every one of them. As coordinator, you will lead a team of 12 visitor assistants and around 40 volunteers. You will draw up weekly rotas, deal with any complaints that front-of-house staff are unable to resolve, and work closely with our learning team to welcome school groups. During major exhibitions, you will also manage our timed-entry ticketing system.</p>
<p data-p="B"><strong>About you</strong><br>Essential: at least two years' experience in a customer-facing role, including some supervision of staff or volunteers; excellent spoken and written communication; confident use of spreadsheets and booking software.<br>Desirable: experience in a museum, heritage or tourism setting; a second language; a current first aid certificate (training will be provided for the successful candidate if necessary). A university degree is not required.</p>
<p data-p="C"><strong>What we offer</strong><br>27 days' holiday plus bank holidays; a pension scheme; free entry for you and a guest to all paid exhibitions; 20% discount in our shop and café; and a cycle-to-work scheme. Staff who work on Sundays receive time off in lieu rather than overtime pay.</p>
<p data-p="D"><strong>How to apply</strong><br>Please complete our online application form. CVs are welcome as an addition to the form but will not be accepted in place of it. In your supporting statement, explain how you meet each of the essential criteria, giving specific examples from paid work, volunteering or education. Statements should not exceed 1,000 words; anything beyond this limit will not be read. If you need any adjustments to be made during the application process, please contact our HR team.</p>
<p data-p="E"><strong>References</strong><br>Please give the names of two referees, one of whom should be your current or most recent employer. We will not contact referees until a job offer has been made, unless you ask us to do so earlier.</p>
<p data-p="F"><strong>Selection process</strong><br>The closing date is 12 noon on Monday 14 April. Shortlisted candidates will be contacted by 25 April; if you have not heard from us by then, please assume that your application has not been successful on this occasion. Interviews will take place on 1 and 2 May before a panel of three. Candidates will be asked to give a 10-minute presentation on the question: How could Northgate attract more visitors aged 16–25? This will be followed by a role-play exercise based on a visitor complaint. Because of the large number of applications we receive, we are unable to offer feedback to candidates who are not shortlisted.</p>`,
    groups: [
      {
        type: 'tfng',
        instructions: 'Questions 1–6. Do the following statements agree with the information given in the advertisement? Write TRUE, FALSE or NOT GIVEN.',
        questions: [
          { n: 1, q: 'The successful candidate will have to work every weekend.', answer: 'FALSE', explain: "« including one weekend day in every two » : un jour de week-end sur deux, pas tous les week-ends." },
          { n: 2, q: 'The coordinator will handle all complaints made by visitors.', answer: 'FALSE', explain: "Seulement « any complaints that front-of-house staff are unable to resolve ». Le mot « all » rend l'affirmation fausse." },
          { n: 3, q: 'People without a first aid certificate can still apply for the job.', answer: 'TRUE', explain: "Le certificat est « Desirable », pas « Essential », et « training will be provided ... if necessary »." },
          { n: 4, q: 'Most of the museum’s visitors come from other countries.', answer: 'NOT GIVEN', explain: "Le texte donne le nombre total (« more than 400,000 visitors a year ») mais rien sur leur origine. Une deuxième langue est « desirable », mais cela ne prouve rien." },
          { n: 5, q: 'Staff are paid extra for working on Sundays.', answer: 'FALSE', explain: "« Staff who work on Sundays receive time off in lieu rather than overtime pay » : on récupère du temps, on n'est pas payé en plus." },
          { n: 6, q: 'A CV on its own is not an acceptable application.', answer: 'TRUE', explain: "« CVs ... will not be accepted in place of it » : le CV ne remplace pas le formulaire. Paraphrase avec une double négation, à lire lentement." }
        ]
      },
      {
        type: 'mcq',
        instructions: 'Questions 7–9. Choose the correct letter, A, B, C or D.',
        questions: [
          { n: 7, q: 'What does the advertisement say about the supporting statement?', options: ['A It should be no longer than two pages.', 'B It must show how the applicant meets every essential requirement.', 'C It should focus on paid employment only.', 'D It will be read in full whatever its length.'], answer: 'B', explain: "« explain how you meet each of the essential criteria ». C est faux (« paid work, volunteering or education ») ; D est faux (« anything beyond this limit will not be read »)." },
          { n: 8, q: 'When will the museum normally contact an applicant’s referees?', options: ['A as soon as the application is received', 'B before the interviews take place', 'C after offering the applicant the job', 'D only if the applicant refuses permission'], answer: 'C', explain: "« We will not contact referees until a job offer has been made, unless you ask us to do so earlier ». Normalement donc après l'offre. Le « unless » est l'exception, pas la règle." },
          { n: 9, q: 'Applicants who are not shortlisted will', options: ['A receive a phone call by 25 April.', 'B be sent written feedback.', 'C not hear anything further from the museum.', 'D be invited to apply for future posts.'], answer: 'C', explain: "« if you have not heard from us by then, please assume that your application has not been successful » et pas de « feedback ». A est un piège : ce sont les candidats retenus qui sont contactés." }
        ]
      },
      {
        type: 'completion',
        instructions: 'Questions 10–13. Complete the notes below. Choose NO MORE THAN TWO WORDS AND/OR A NUMBER from the text for each answer.',
        wordLimit: 2,
        questions: [
          { n: 10, q: 'Deadline: applications by ___ on 14 April', answer: ['12 noon', 'noon', 'midday', '12.00'], explain: "« The closing date is 12 noon on Monday 14 April »." },
          { n: 11, q: 'Interview panel: ___ people', answer: ['three', '3'], explain: "« before a panel of three »." },
          { n: 12, q: 'Presentation: length ___', answer: ['10 minutes', 'ten minutes', '10-minute'], explain: "« a 10-minute presentation »." },
          { n: 13, q: 'After the presentation: a ___ about a visitor complaint', answer: ['role-play exercise', 'role-play', 'role play', 'roleplay'], explain: "« followed by a role-play exercise based on a visitor complaint ». « role-play » compte pour un mot (trait d'union)." }
        ]
      }
    ]
  },

  // ───────────────────────────── SECTION 3 ─────────────────────────────
  {
    id: 'r3-1',
    section: 3,
    title: 'Mending the Throwaway Habit',
    level: '7-8',
    minutes: 20,
    passage: `<h4>Mending the Throwaway Habit</h4>
<p data-p="A">It is ten o'clock on a Saturday morning in a church hall on the edge of town, and a queue has already formed at the door. The people in it are holding a strange collection of objects: a lamp with a loose wire, a pair of jeans with a broken zip, a toaster that has stopped toasting. Inside, volunteers sit at long tables covered with screwdrivers, sewing machines and soldering irons. Forty minutes later, the toaster's owner leaves smiling, her machine working again. This is a repair café, and on mornings like this one the assumption that broken things belong in the bin is quietly but firmly challenged.</p>
<p data-p="B">The first repair café was held in Amsterdam in 2009. Its organiser, a former journalist concerned about the quantity of household waste being thrown away, had planned it as a one-off event to raise awareness. Yet the response was so enthusiastic that a second session was arranged, then a third, and within a few years a foundation had been set up to help other communities copy the model. Today there are well over two thousand repair cafés in more than thirty countries, from Japan to Chile, most of them meeting once a month and run entirely by unpaid volunteers.</p>
<p data-p="C">Part of the reason such places are needed is that many modern products are not designed with repair in mind. Casings are glued rather than screwed together; batteries are sealed inside devices; spare parts are expensive or simply unavailable; and repair manuals, once routinely supplied, are now often kept from the public. It is tempting to conclude that manufacturers deliberately build products to fail, a practice known as planned obsolescence. However, firm evidence for such deliberate strategies is surprisingly limited. More often, researchers suggest, the difficulty of repair is a side effect of efforts to make goods thinner, lighter and cheaper to produce.</p>
<p data-p="D">Visitors who arrive expecting a free repair service are often surprised. The guiding principle of most repair cafés is that the owner stays with the item and takes part in the repair, whether by holding a torch, removing screws or simply watching and asking questions. Many of the volunteers are retired engineers, electricians or dressmakers, although a good number are self-taught enthusiasts. Several of them say that the conversations matter as much as the repairs. For older residents who live alone, a monthly morning of coffee and shared problem-solving can be a valuable source of company, and organisers increasingly describe their events in social terms as much as technical ones.</p>
<p data-p="E">Measuring the impact of the movement is not straightforward. Many cafés record what is brought in and whether it is fixed, and the combined figures suggest that roughly six in every ten items leave in working order. Collectively, that amounts to hundreds of tonnes of goods saved from landfill each year. Critics point out that this is tiny compared with the tens of millions of tonnes of electronic waste the world generates annually. Supporters accept the comparison but argue that it misses the point: the real value of a repair café, they say, lies less in the objects it saves than in the habits it changes, as visitors learn to ask whether something can be mended before they replace it.</p>
<p data-p="F">There are signs that this question is now being asked in parliaments as well as in church halls. In recent years the European Union has introduced rules requiring the makers of certain appliances, such as washing machines and dishwashers, to keep spare parts available for a fixed number of years after a model is sold. Several states in the USA have passed similar right-to-repair laws covering electronic devices and farm machinery. Many manufacturers have resisted these measures, arguing that repairs by unqualified people could be unsafe or could expose customers' personal data, but the direction of policy appears to be clear.</p>
<p data-p="G">The movement nevertheless faces difficulties of its own. Organisers report that finding affordable insurance can be a challenge, and the volunteer base in many towns is ageing. Electronic goods increasingly depend on software that only the manufacturer can update, which limits what even a skilled amateur can do. In response, some cafés have begun working with local schools and colleges, inviting teenagers to learn basic repair skills alongside experienced volunteers. Perhaps the most unusual feature of the movement, though, is its stated long-term aim. As one organiser puts it, the ideal future is one in which products are so easy to fix, and repair skills so widespread, that repair cafés are no longer needed at all.</p>`,
    groups: [
      {
        type: 'headings',
        instructions: 'Questions 1–7. The text has seven paragraphs, A–G. Choose the correct heading for each paragraph from the list of headings below. Write the correct number, i–x.',
        options: [
          { key: 'i', text: 'Evidence that companies design products to break' },
          { key: 'ii', text: 'An everyday scene with an unexpected message' },
          { key: 'iii', text: 'How product design discourages repair' },
          { key: 'iv', text: 'The money that visitors can save' },
          { key: 'v', text: 'How a single event became a global network' },
          { key: 'vi', text: 'A meeting place as well as a workshop' },
          { key: 'vii', text: 'Why the statistics tell only part of the story' },
          { key: 'viii', text: 'Lawmakers begin to respond' },
          { key: 'ix', text: 'Training young people for a career in repair' },
          { key: 'x', text: 'Obstacles ahead and an unusual ambition' }
        ],
        questions: [
          { n: 1, q: 'Paragraph A', answer: 'ii', explain: "Le paragraphe décrit une scène banale (un samedi matin, une file d'attente) qui remet en cause une idée : « the assumption that broken things belong in the bin is quietly but firmly challenged ». iv est un piège : l'argent n'est pas le sujet." },
          { n: 2, q: 'Paragraph B', answer: 'v', explain: "« planned it as a one-off event » puis « well over two thousand repair cafés in more than thirty countries » : d'un seul événement à un réseau mondial." },
          { n: 3, q: 'Paragraph C', answer: 'iii', explain: "« many modern products are not designed with repair in mind » + exemples (colle, batteries scellées). Piège i : le texte dit justement que « firm evidence for such deliberate strategies is surprisingly limited »." },
          { n: 4, q: 'Paragraph D', answer: 'vi', explain: "« the conversations matter as much as the repairs » et « a valuable source of company » : un lieu social, pas seulement technique." },
          { n: 5, q: 'Paragraph E', answer: 'vii', explain: "Les chiffres (« six in every ten items ») semblent petits face aux déchets mondiaux, mais « the real value ... lies less in the objects it saves than in the habits it changes ». Les statistiques ne disent pas tout." },
          { n: 6, q: 'Paragraph F', answer: 'viii', explain: "« asked in parliaments », règles de l'Union européenne, lois américaines « right-to-repair » : les législateurs réagissent." },
          { n: 7, q: 'Paragraph G', answer: 'x', explain: "Difficultés (« insurance », « volunteer base ... is ageing », logiciels) puis objectif surprenant : que les repair cafés « are no longer needed at all ». ix est un piège : les écoles ne sont qu'un détail, et il ne s'agit pas d'une carrière." }
        ]
      },
      {
        type: 'tfng',
        instructions: 'Questions 8–13. Do the following statements agree with the information given in the text? Write TRUE, FALSE or NOT GIVEN.',
        questions: [
          { n: 8, q: 'The first repair café was intended to be a regular event.', answer: 'FALSE', explain: "« had planned it as a one-off event » : un événement unique, pas régulier. C'est le succès qui a entraîné d'autres sessions." },
          { n: 9, q: 'Most repair café volunteers have worked professionally in repair or technical trades.', answer: 'NOT GIVEN', explain: "Le texte dit « Many of the volunteers are retired engineers ... although a good number are self-taught ». « Many » n'est pas « most » : on ne connaît pas la proportion." },
          { n: 10, q: 'People who bring items are expected to take part in fixing them.', answer: 'TRUE', explain: "« the owner stays with the item and takes part in the repair »." },
          { n: 11, q: 'More than half of the items brought to repair cafés are successfully repaired.', answer: 'TRUE', explain: "« roughly six in every ten items leave in working order » : 60 % > 50 %. Paraphrase chiffrée typique." },
          { n: 12, q: 'Manufacturers have generally supported right-to-repair laws.', answer: 'FALSE', explain: "« Many manufacturers have resisted these measures » : ils s'y sont opposés, ils ne les ont pas soutenues." },
          { n: 13, q: 'Repair cafés usually receive financial support from local councils.', answer: 'NOT GIVEN', explain: "Le texte parle de bénévoles et d'assurance, mais jamais de financement par les collectivités locales." }
        ]
      }
    ]
  },

  {
    id: 'r3-2',
    section: 3,
    title: 'In Defence of Boredom',
    level: '7-8',
    minutes: 20,
    passage: `<h4>In Defence of Boredom</h4>
<p data-p="A">Few experiences are treated as quite such an urgent problem as boredom. The moment a queue slows down or a train is delayed, most of us reach for our phones, and studies of smartphone use suggest that the average adult checks a device dozens of times a day, often for no clear reason. Waiting, once an ordinary part of life, has become something to avoid at almost any cost. We have, in effect, built a world in which nobody ever needs to be bored. I want to argue that this is a mistake — not because boredom is pleasant, which it plainly is not, but because it is useful.</p>
<p data-p="B">It helps to be clear about what boredom actually is. Psychologists generally define it as the uncomfortable state of wanting to be engaged in something satisfying but being unable to achieve this. That distinguishes it from apathy, in which a person has no particular desire to do anything, and from relaxation, which is a state of contentment. Seen this way, boredom is less a failure than a signal. Just as hunger tells us that we need food, boredom tells us that what we are doing is not meeting our needs and that we should look for something else.</p>
<p data-p="C">There is also some evidence that boredom can make us more creative. In one frequently cited type of experiment, volunteers are first given a deliberately dull task, such as copying numbers from a list for fifteen minutes, and are then asked to think of as many uses as possible for an everyday object like a paper cup. Those who completed the dull task tend to produce more ideas, and more original ones, than those who went straight to the creative exercise. These results are intriguing, but I would treat them with some caution. The samples have often been small, most of the participants were university students, and a number of attempts to repeat the findings have not produced the same effect. The research is suggestive rather than conclusive.</p>
<p data-p="D">A more convincing explanation of boredom's value may come from what happens in the brain when it is left unoccupied. Neuroscientists have identified a set of connected regions, often called the default network, which becomes more active when we are not focused on an external task. This activity is associated with remembering the past, making plans and imagining the future — the kind of loose, wandering thought from which new ideas sometimes emerge. The concern is not that technology damages this process directly, but that it removes the opportunities for it. The small gaps in a day — waiting for a kettle to boil, standing at a bus stop — used to be moments when the mind could drift. Increasingly, they are filled before they begin.</p>
<p data-p="E">None of this means that boredom is always harmless. Researchers distinguish between occasional, situational boredom, which everyone experiences, and boredom proneness, a persistent tendency to feel bored across many situations. The second has been linked to a range of problems, including risky behaviour, overeating and depression. It would be foolish to romanticise a state that, for some people, is a genuine source of distress, and anyone who feels constantly empty should seek support rather than simply wait for inspiration to arrive.</p>
<p data-p="F">The question becomes especially sensitive where children are concerned. Many parents feel under pressure to fill every afternoon with organised activities, partly from a fear that an unoccupied child is a neglected one. My own view is that children who are given regular stretches of unstructured time learn to invent their own games and projects, and that this ability to entertain oneself is a skill worth protecting. I should admit, however, that this belief comes mainly from watching my own children rather than from any body of research, and other parents may reasonably see things differently.</p>
<p data-p="G">So what follows? I am not suggesting that anyone should throw away their phone; that would be neither realistic nor desirable. My proposal is more modest. The next time you feel the familiar restlessness of having nothing to do, try to wait two minutes before reaching for a device. Notice where your mind goes. Treat boredom as a question rather than an emergency, and you may find that it has something worth saying.</p>`,
    groups: [
      {
        type: 'ynng',
        instructions: 'Questions 1–5. Do the following statements agree with the claims of the writer? Write YES, NO or NOT GIVEN.',
        questions: [
          { n: 1, q: 'Boredom is an enjoyable feeling once people learn to accept it.', answer: 'NO', explain: "L'auteur dit le contraire : « not because boredom is pleasant, which it plainly is not ». Il défend l'ennui parce qu'il est utile, pas agréable." },
          { n: 2, q: 'Boredom has a similar purpose to the feeling of hunger.', answer: 'YES', explain: "« Just as hunger tells us that we need food, boredom tells us that what we are doing is not meeting our needs » : les deux sont des signaux." },
          { n: 3, q: 'The paper-cup experiments prove that boredom increases creativity.', answer: 'NO', explain: "« The research is suggestive rather than conclusive » : l'auteur refuse explicitement le mot « prove ». Attention aux verbes forts dans les affirmations." },
          { n: 4, q: 'Heavy smartphone use has reduced people’s intelligence.', answer: 'NOT GIVEN', explain: "L'auteur parle des occasions perdues de laisser l'esprit vagabonder (« it removes the opportunities »), mais jamais d'intelligence." },
          { n: 5, q: 'Some forms of boredom can be damaging to a person’s health.', answer: 'YES', explain: "« boredom proneness ... has been linked to ... overeating and depression » et « a genuine source of distress »." }
        ]
      },
      {
        type: 'mcq',
        instructions: 'Questions 6–8. Choose the correct letter, A, B, C or D.',
        questions: [
          { n: 6, q: 'According to the writer, how is boredom different from apathy?', options: ['A A bored person wants to be doing something.', 'B Apathy is a more unpleasant experience.', 'C Boredom usually lasts for a shorter time.', 'D Apathy is a recognised medical condition.'], answer: 'A', explain: "L'ennui = « wanting to be engaged ... but being unable », l'apathie = « no particular desire to do anything ». La différence est le désir d'agir." },
          { n: 7, q: 'What criticism does the writer make of the creativity research?', options: ['A The tasks were too difficult for the participants.', 'B The participants did not represent the general population well.', 'C The results have been repeated too many times.', 'D The researchers did not publish their methods.'], answer: 'B', explain: "« most of the participants were university students » : un échantillon peu représentatif. C est l'inverse du texte : « a number of attempts to repeat the findings have not produced the same effect »." },
          { n: 8, q: 'The writer’s opinion about children and unstructured time', options: ['A is supported by several large studies.', 'B is based mainly on personal observation.', 'C is shared by most parents.', 'D has recently been challenged by teachers.'], answer: 'B', explain: "« this belief comes mainly from watching my own children rather than from any body of research »." }
        ]
      },
      {
        type: 'completion',
        instructions: 'Questions 9–13. Complete the summary below. Choose NO MORE THAN TWO WORDS from the text for each answer.',
        wordLimit: 2,
        questions: [
          { n: 9, q: 'When we are not concentrating on an external task, a group of brain regions known as the ___ network becomes more active.', answer: ['default'], explain: "« a set of connected regions, often called the default network »." },
          { n: 10, q: 'This activity is linked to remembering, planning and imagining the ___.', answer: ['future', 'the future'], explain: "« remembering the past, making plans and imagining the future »." },
          { n: 11, q: 'The writer worries that technology fills the small ___ in our day when the mind used to wander.', answer: ['gaps'], explain: "« The small gaps in a day ... used to be moments when the mind could drift »." },
          { n: 12, q: 'The writer suggests waiting ___ before picking up a phone when feeling bored.', answer: ['two minutes', '2 minutes'], explain: "« try to wait two minutes before reaching for a device »." },
          { n: 13, q: 'Boredom should be seen as a ___ rather than an emergency.', answer: ['question'], explain: "« Treat boredom as a question rather than an emergency »." }
        ]
      }
    ]
  }
];
