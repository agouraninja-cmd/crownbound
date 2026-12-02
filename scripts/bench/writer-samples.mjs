// Sample writing exercises for the writing desk's bench (writer.html) — a
// fixture, not lessons (the real ones live in src/school/lessons/). Loads in
// the browser and in node alike. Run in node, it judges every sample with
// scripts/lessons-check.mjs's own checkExercise (which judges with
// src/school/writecheck.js): the good ones must pass, and each broken one
// must be caught for the reason it was broken.
//   node scripts/bench/writer-samples.mjs        exits 1 on any failure

export const SAMPLES = {
  // an empty page, a paragraph to write
  paragraph: {
    title: 'A Paragraph with a Point',
    kind: 'write',
    prompt:
      'Write one paragraph, 60 to 120 words, on why a small business should answer every email within a day.\n\nOpen with a topic sentence that makes the point, give a reason and one example, and end by tying it back.',
    starter: '',
    tests: [
      { name: 'One paragraph', paragraphs: [1, 1] },
      { name: '60 to 120 words', words: [60, 120] },
      { name: 'Four to eight sentences', sentences: [4, 8] },
      { name: 'A reason: **because** or **since**', uses: '\\b(because|since)\\b', flags: 'i' },
      { name: 'An example: **for example** or **for instance**', uses: '\\bfor (example|instance)\\b', flags: 'i' },
      { name: 'No **very**', lacks: '\\bvery\\b', flags: 'i' },
    ],
    hints: [
      'Start with the point itself: “A small business should answer every email within a day.” That is your topic sentence.',
      'Give the reason with “because”: what does a customer feel when nobody writes back?',
      'Add one real example — “For example, a renter who hears back in an hour signs the lease that week.” Then end by saying the point again in new words.',
    ],
    solution:
      'A small business should answer every email within a day. Customers decide quickly, because a fast reply tells them someone is paying attention. For example, a renter who asks about an apartment and hears back in an hour is far more likely to sign that week than one who waits three days. A slow answer costs nothing to send but can cost the sale. Answering within a day is the cheapest way a small business can look big.',
    review: 'A clear topic sentence, one reason that is really a reason, one concrete example, and a last sentence that ties back without repeating word for word.',
    after: 'That paragraph does its job: one point, proved, and tied off. That’s the shape of every good paragraph you’ll write.',
  },
  // a flawed sentence to fix
  tighten: {
    title: 'Cut the Clutter',
    kind: 'write',
    prompt: 'This email to a landlord says one thing in far too many words. Rewrite it so it is short, polite and clear: what is broken, and when you need it fixed.',
    starter:
      'Hello, I am basically writing to you today in order to let you know that the heater in my unit is really very broken, and it would be very nice if someone could maybe come and take a look at it at some point soon if that is possible.',
    tests: [
      { name: '35 words or fewer', words: [null, 35] },
      { name: 'No **very**, **really** or **basically**', lacks: '\\b(very|really|basically)\\b', flags: 'i' },
      { name: 'No **in order to**', lacks: '\\bin order to\\b', flags: 'i' },
      { name: 'Says what is broken: the heater', uses: '\\bheater\\b', flags: 'i' },
      { name: 'Asks for a day', uses: '\\b(monday|tuesday|wednesday|thursday|friday|saturday|sunday|tomorrow)\\b', flags: 'i' },
      { name: 'At most one **maybe** or **at some point**', count: '\\b(maybe|at some point)\\b', max: 1, flags: 'i' },
    ],
    hints: ['Find the one thing the email says: the heater is broken. Start there.', 'Cut every word that adds nothing: “basically”, “really”, “very”, “in order to”.', 'Ask for a day plainly: “Could someone fix it by Friday?”'],
    solution: 'Hi Ms. Reyes, the heater in unit 4 stopped working on Monday. Could someone fix it by Friday? Thank you.',
    review: 'Short, polite, one request, a day named. No filler.',
  },
  // passive to active
  active: {
    title: 'Make It Active',
    kind: 'write',
    prompt: 'Rewrite the sentence in the active voice: the person who did each thing comes first.',
    starter: 'The report was written by me, and the mistakes were found by my manager.',
    tests: [
      { name: 'No “was … by” or “were … by”', count: '\\b(was|were)\\s+\\w+\\s+by\\b', max: 0, flags: 'i' },
      { name: 'You come first: **I wrote**', uses: '\\bI wrote\\b' },
      { name: 'Your manager found them', uses: '\\bmanager found\\b', flags: 'i' },
      { name: 'One sentence', sentences: [1, 1] },
    ],
    hints: ['Who wrote the report? Start the sentence with that person: “I”.', 'Then the second half: who found the mistakes? Put them first too.'],
    solution: 'I wrote the report, and my manager found the mistakes.',
  },
};

// broken on purpose: each must be caught, for the reason named
export const BROKEN = [
  {
    why: /model answer fails "200 words or more"/,
    x: { title: 'Too long to pass', kind: 'write', prompt: 'p', starter: '', tests: [{ name: '200 words or more', words: [200, null] }], hints: ['a', 'b'], solution: 'Only a few words here.' },
  },
  {
    why: /starter already passes every test/,
    x: { title: 'Starter passes', kind: 'write', prompt: 'p', starter: 'Because it rains.', tests: [{ name: 'because', uses: '\\bbecause\\b', flags: 'i' }], hints: ['a', 'b'], solution: 'Because it is late.' },
  },
  {
    why: /regex: Invalid regular expression/,
    x: { title: 'Broken regex', kind: 'write', prompt: 'p', starter: '', tests: [{ name: 'bad', uses: '(unclosed' }], hints: ['a', 'b'], solution: 'Anything.' },
  },
  {
    why: /must be \[min, max\]/,
    x: { title: 'Bad range', kind: 'write', prompt: 'p', starter: '', tests: [{ name: 'words', words: [10] }], hints: ['a', 'b'], solution: 'Anything at all, really, is fine for this one.' },
  },
  {
    why: /exactly one of words\/sentences\/paragraphs\/uses\/lacks\/count/,
    x: { title: 'Two kinds', kind: 'write', prompt: 'p', starter: '', tests: [{ name: 'two', words: [1, 5], uses: 'a' }], hints: ['a', 'b'], solution: 'a b c' },
  },
  {
    why: /count needs a min or a max/,
    x: { title: 'Count of nothing', kind: 'write', prompt: 'p', starter: '', tests: [{ name: 'count', count: 'a' }], hints: ['a', 'b'], solution: 'a' },
  },
  {
    why: /give at least two hints/,
    x: { title: 'One hint', kind: 'write', prompt: 'p', starter: '', tests: [{ name: 'w', words: [3, null] }], hints: ['only one'], solution: 'one two three' },
  },
];

// run in node: every sample judged as lessons-check judges a lesson's exercise
const inNode = typeof process !== 'undefined' && !!process.versions?.node && typeof window === 'undefined';
if (inNode && /writer-samples\.mjs$/.test(process.argv[1] ?? '')) {
  const { checkExercise } = await import('../lessons-check.mjs');
  const { judgeWriting } = await import('../../src/school/writecheck.js');
  let fails = 0;
  const ok = (name, cond, extra = '') => {
    if (!cond) fails++;
    console.log(`${cond ? 'ok  ' : 'FAIL'} ${name}${extra ? ` — ${extra}` : ''}`);
  };
  for (const [id, x] of Object.entries(SAMPLES)) {
    const bad = [];
    checkExercise(x, id, bad);
    ok(`${id}: passes lessons-check (the model answer passes, the starter does not)`, !bad.length, bad.join(' | '));
    const c = judgeWriting(x.solution, x.tests).counts;
    console.log(`      model answer: ${c.words} words, ${c.sentences} sentences, ${c.paragraphs} paragraph(s)`);
  }
  for (const { why, x } of BROKEN) {
    const bad = [];
    checkExercise(x, x.title, bad);
    ok(`caught: ${x.title}`, bad.some((b) => why.test(b)), bad.join(' | ') || 'nothing caught');
  }
  console.log(fails ? `\n${fails} FAILED` : '\nall samples judged as they should be');
  process.exitCode = fails ? 1 : 0;
}
