# Content schema — IELTS GT Coach

All content lives in `js/data/*.js` as **ES modules** with a single `export default`.
No imports, no functions — plain data literals only (so the files stay easy to edit).
Use template literals (backticks) for long HTML strings. Escape backticks and `${` inside them.

Language rules:
- Learner is a French native speaker (Togo), intermediate English, target band 7.5+ in **IELTS General Training**.
- Explanations, tips and notes: **French** (clear, direct, Feynman-style, short sentences).
- Exam material (passages, scripts, questions, prompts, model answers, examples): **English**, exactly like the real exam.
- All texts must be **original** (do not copy Cambridge/IDP/British Council material). Realistic GT style: notices, ads, workplace policies, job info, general-interest articles.
- Allowed HTML inside strings: `<p> <strong> <em> <ul> <ol> <li> <h4> <br> <table> <tr> <th> <td> <mark>`. No classes, no inline styles, no scripts.

## Shared: question groups (used by reading.js and listening.js)

```js
{
  type: 'tfng' | 'ynng' | 'mcq' | 'short' | 'completion' | 'matching' | 'headings',
  instructions: 'Questions 1–7. Do the following statements agree with the information given in the text? Write TRUE, FALSE or NOT GIVEN.',
  wordLimit: 2,            // for 'short' / 'completion': max words (NO MORE THAN TWO WORDS AND/OR A NUMBER)
  options: [               // for 'matching' and 'headings' only: the shared list
    { key: 'A', text: 'Westfield Sports Centre' }, ...
  ],
  questions: [
    {
      n: 1,                               // question number, continuous across the whole test item
      q: 'Members can bring a guest on weekdays.',   // for completion use ___ for the gap: 'The course costs £___ per week.'
      options: ['A ...', 'B ...', 'C ...', 'D ...'],  // mcq only (prefix letters in the text as shown)
      answer: 'TRUE',                     // tfng: 'TRUE'|'FALSE'|'NOT GIVEN'; ynng: 'YES'|'NO'|'NOT GIVEN'
                                          // mcq/matching/headings: the letter or roman numeral, e.g. 'B' or 'iv'
                                          // short/completion: array of accepted answers, e.g. ['7.30', '7:30', 'half past seven']
      explain: 'FR: pourquoi c\'est la bonne réponse + la phrase-clé du texte citée en anglais.'
    }
  ]
}
```

Answer checking is case-insensitive and trims spaces/punctuation, so `['bus pass']` matches "Bus pass".

## reading.js

```js
export default [
  {
    id: 'r1-1',
    section: 1,               // 1 = social survival (ads, notices, timetables), 2 = workplace, 3 = general long text
    title: 'Riverside Community Centre — Evening Classes',
    level: '5-6' | '6-7' | '7-8',
    minutes: 20,              // suggested time
    passage: `<h4>...</h4><p data-p="A">...</p><p data-p="B">...</p>`,  // data-p labels paragraphs for matching/headings
    groups: [ /* question groups */ ]
  }
]
```

## listening.js

Audio is generated in the browser with the Web Speech API, so the script must be speakable text (no stage directions inside `text`).

```js
export default [
  {
    id: 'l1-1',
    part: 1,                  // 1 = everyday dialogue (form filling), 2 = monologue everyday, 3 = discussion (training/study context), 4 = monologue talk
    title: 'Booking a removal company',
    context: 'You will hear a woman phoning a removal company to book a service.',
    level: '5-6' | '6-7' | '7-8',
    speakers: [ { id: 'A', name: 'Receptionist', voice: 'female', accent: 'en-GB' }, { id: 'B', name: 'Caller', voice: 'male', accent: 'en-AU' } ],
    script: [ { s: 'A', text: 'Good morning, Swift Removals, how can I help?' }, ... ],
    groups: [ /* question groups — questions must follow the order of the script */ ]
  }
]
```

Part 1 must include classic traps: spelling of names/streets, numbers, corrections ("no, sorry, it's 15 not 50"), dates.

## writing.js

```js
export default {
  task1: [ { id: 'w1-1', register: 'formal' | 'semi-formal' | 'informal', situation: 'complaint' | 'request' | 'apology' | 'invitation' | 'application' | 'thanks' | 'advice' | 'information',
             prompt: `<p>...You recently ...</p><p>Write a letter to ... In your letter</p><ul><li>...</li><li>...</li><li>...</li></ul><p>Write at least 150 words. You do NOT need to write any addresses. Begin your letter as follows: <strong>Dear ...,</strong></p>`,
             model: `<p>Dear ...</p>...`,       // band 8-9 model answer, 170-200 words
             plan: ['FR: étape 1', ...],         // paragraph plan in French
             keyPhrases: ['I am writing to ...', ...],
             notes: 'FR: pièges, ton, formule de politesse adaptée au registre' } ],
  task2: [ { id: 'w2-1', type: 'opinion' | 'discussion' | 'problem-solution' | 'advantages' | 'two-part',
             prompt: `<p>...</p><p>Give reasons for your answer and include any relevant examples from your own knowledge or experience.</p><p>Write at least 250 words.</p>`,
             model: `<p>...</p>`,  // band 8-9, 270-310 words
             plan: ['FR ...'], keyPhrases: [...], notes: 'FR ...' } ],
  phrases: { formalOpen: [...], formalClose: [...], informalOpen: [...], informalClose: [...], linking: [...], hedging: [...], opinion: [...], examples: [...], concluding: [...] }
}
```

## speaking.js

```js
export default {
  part1: [ { topic: 'Hometown', questions: ['...', ...], tips: 'FR' } ],
  part2: [ { id: 's2-1', topic: 'A skill you learned', cue: 'Describe a skill you learned as an adult.', bullets: ['what the skill is', 'how you learned it', 'how long it took', 'and explain why you decided to learn it.'],
             followUp: ['Do you still use it?'], sample: `<p>...</p>` /* band 8, ~280 words */, vocab: ['steep learning curve', ...], part3: ['...', '...', '...', '...'] } ],
  phrases: { buyingTime: [...], opinions: [...], speculating: [...], comparing: [...], rephrasing: [...] },
  pronunciation: [ { title: 'FR', body: 'FR + EN examples' } ]
}
```

## lessons.js — the course

```js
export default [
  {
    id: 'lesson-id',
    module: 'overview' | 'listening' | 'reading' | 'writing' | 'speaking' | 'grammar' | 'strategy',
    title: 'FR title',
    minutes: 10,
    summary: 'FR one sentence',
    sections: [ { h: 'FR heading', body: `HTML, FR explanations with EN examples` } ],
    keyPoints: ['FR', ...],               // 3-5 takeaways
    quiz: [ { q: 'FR or EN', options: ['...', '...', '...'], answer: 0, explain: 'FR' } ]   // 3-5 checks; answer = index
  }
]
```

## vocab.js

```js
export default [
  { id: 'v-001', word: 'commute', pos: 'n./v.', fr: 'trajet domicile-travail', def: 'EN learner definition', example: 'EN sentence', topic: 'work' | 'housing' | 'health' | 'environment' | 'technology' | 'education' | 'travel' | 'shopping' | 'leisure' | 'society' | 'letters' | 'linking' | 'family' | 'food', level: 'B1' | 'B2' | 'C1', collocations: ['daily commute', 'commute to work'] }
]
```

## grammar.js

Focus on errors francophone learners make and grammar that lifts GRA (Grammatical Range & Accuracy) to 7+.

```js
export default [
  { id: 'g-01', title: 'FR title', rule: `HTML FR explanation`, wrong: 'EN incorrect sentence', right: 'EN corrected sentence', explain: 'FR',
    drill: [ { q: 'EN sentence with a ___ gap or an error to fix', answer: ['accepted', 'answers'], hint: 'FR' } ] }
]
```
