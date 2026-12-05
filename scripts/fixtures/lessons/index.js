// What the lessons' checker is proved on:
//   node scripts/lessons-check.mjs --fixtures
//
//   sample101.js   a SOUND class file in the new shape, every new kind of step
//                  in it (a lab, a problem with a number for its answer and one
//                  with a word, phrase, speak, translate, listen) and an EXAM
//   sample102.js … sample106.js   files wrong AS FILES — no EXAM, its lessons
//                  under its own name, one that will not load, one with no
//                  lessons — and a sound one whose class no catalogue holds
//   CASES (below)  sample101 again with ONE thing changed at a time: a few
//                  that must still pass, and many that must be refused — each
//                  for the reason it names (`wants`: words of the problem the
//                  checker must raise; `also`: others the same change cannot
//                  help raising). Anything else raised fails the proof.
//   answers.js     typed answers, and whether each is right: the judge the
//                  checker proves a problem and a translation with
//                  (src/school/answercheck.js, the classroom's own)
//
// A new rule in the checker wants a case here that breaks it, and a new kind
// of step a place in sample101.js. Nothing here is a class of the university,
// and the game never loads it (the loader reads only src/school/lessons/).
import { LESSONS, EXAM } from './sample101.js';

// The room the sample class is "taught" in, as the catalogue would say it
// (ROOMS[room]): it speaks Spanish, it is a lab room, and it has three
// stations — so the class is a language class in a lab room. `computing`
// stands for a class of the Tech Campus (the catalogue's `campus`).
export const ROOM = {
  lang: 'es-MX',
  lab: 'language',
  stations: ['the demonstration table', 'the listening booth', 'the market stall'],
  computing: false,
};

// The sound class under another id, for the files beside this one.
export function renamed(id) {
  const lessons = structuredClone(LESSONS);
  lessons.forEach((l, i) => (l.id = `${id}-${i + 1}`));
  return { LESSONS: lessons, EXAM: structuredClone(EXAM) };
}

// The files, read from this folder as the real ones are read from theirs.
// `room: null` — no catalogue holds its class. `notes`: the note it must raise.
export const FILES = [
  { id: 'sample101', about: 'the sound class: every kind of step, and a final test', room: ROOM },
  { id: 'sample105', about: 'the same class where no catalogue holds it: a note, not a problem', room: null, notes: 'not in the catalogue' },
  { id: 'sample102', about: 'a file with no EXAM', room: ROOM, wants: 'exports EXAM' },
  { id: 'sample103', about: 'a new class with its lessons under its own name', room: ROOM, wants: 'a class file exports LESSONS' },
  { id: 'sample104', about: 'a file that will not load', room: ROOM, wants: 'the file will not load' },
  { id: 'sample106', about: 'a file with no lessons in it', room: ROOM, wants: 'LESSONS must be a non-empty array' },
];

// ---------- the sound class, changed ----------

// A case made: the sound class copied afresh (so one case never spoils the
// next), told what room it is in, and changed. → { id, lessons, exam, room }
export function build(c) {
  const made = { id: 'sample101', lessons: structuredClone(LESSONS), exam: structuredClone(EXAM), room: structuredClone(ROOM) };
  if (c.plain) plain(made);
  c.change?.(made);
  return made;
}

const SPOKEN = ['phrase', 'speak', 'translate', 'listen'];
// the same class in a room that speaks no language: its language steps taken
// out, its words cut to an ordinary lesson's eight — still a sound class
function plain(m) {
  m.room.lang = null;
  for (const l of m.lessons) {
    l.steps = l.steps.filter((s) => !SPOKEN.some((k) => k in s));
    l.words = l.words.slice(0, 8).map(({ term, means }) => ({ term, means }));
  }
}

// the class grown to `units` units of four: its lessons copied, renumbered and retitled; with `exam`, its test
// grown to twenty by ten copies with their asking changed
function grow(m, units, exam = false) {
  const base = m.lessons.slice(0, 4);
  for (let u = 1; u < units; u++) {
    base.forEach((l, i) => {
      const n = u * 4 + i + 1;
      m.lessons.push({ ...structuredClone(l), id: `sample101-${n}`, title: `${l.title} (unit ${u + 1})` });
    });
  }
  if (exam) m.exam.push(...structuredClone(m.exam).map((q, i) => ({ ...q, ask: `In a later unit, case ${i + 1}: ${q.ask}`.slice(0, 220), right: i % 4 })));
}

// lesson n (from 1), and things in it
const lesson = (m, n) => m.lessons[n - 1];
const steps = (m, n, kind) => lesson(m, n).steps.filter((s) => kind in s);
const first = (m, n, kind) => steps(m, n, kind)[0][kind];
// the i-th step of a kind taken out of lesson n
function drop(m, n, kind, i = 0) {
  const l = lesson(m, n);
  l.steps.splice(l.steps.indexOf(steps(m, n, kind)[i]), 1);
}
// a say that writes no board, taken out
function dropSay(m, n) {
  const l = lesson(m, n);
  l.steps.splice(l.steps.findIndex((s) => 'say' in s && !s.board), 1);
}
const letters = (n) => 'x'.repeat(n);
// every right answer of the final test moved to the given places, turn about
function rightAt(m, places) {
  m.exam.forEach((q, i) => {
    const to = places[i % places.length];
    const [answer] = q.replies.splice(q.right, 1);
    q.replies.splice(to, 0, answer);
    q.right = to;
  });
}

// an exercise for the slate: the solution passes its test and the starter does not
const SLATE = {
  code: {
    title: 'Double it',
    kind: 'js',
    prompt: 'Write `double(n)`, which returns twice `n`.',
    starter: 'function double(n) {\n  // your code here\n}\n',
    tests: [{ name: 'double(4) is 8', run: 'double(4)', expect: 8 }],
    hints: ['Multiply `n` by 2.', '`return n * 2;`'],
    solution: 'function double(n) {\n  return n * 2;\n}\n',
  },
};

export const CASES = [
  // ---- still sound ----
  { about: 'the sound class, built in memory' },
  { about: 'the same class in a room that speaks no language (its language steps taken out)', plain: true },
  {
    about: 'a class of the Tech Campus with code on the slate',
    plain: true,
    change: (m) => {
      m.room.computing = true;
      lesson(m, 2).steps.push(SLATE);
    },
  },
  {
    about: 'a class in a plain room, with one lab at the demonstration table',
    plain: true,
    change: (m) => {
      m.room.lab = null;
      m.room.stations = ['the demonstration table'];
      delete first(m, 1, 'lab').at;
      drop(m, 3, 'lab');
    },
  },
  { about: 'a translation in another script with its romanization beside it', change: (m) => (first(m, 1, 'translate').accept = ['おはよう', 'ohayō']) },
  { about: 'a problem with a tolerance of its own', change: (m) => (first(m, 2, 'solve').tolerance = 0.5) },
  {
    about: 'a problem whose answer is nought',
    change: (m) => Object.assign(first(m, 2, 'solve'), { answer: 0, accept: ['cero', 'nada'] }),
  },
  { about: 'a word for an answer, with "0" among its other spellings', change: (m) => Object.assign(first(m, 3, 'solve'), { answer: 'cero', accept: ['0'] }) },
  {
    about: 'a class of the Tech Campus whose only activity is code on the slate',
    plain: true,
    change: (m) => {
      m.room.computing = true;
      const l = lesson(m, 2);
      l.steps[l.steps.indexOf(steps(m, 2, 'solve')[0])] = SLATE;
    },
  },
  { about: 'the right answers of the test in three of the four places', change: (m) => rightAt(m, [0, 1, 2]) },

  // ---- the final test ----
  { about: 'a final test of nine questions', wants: 'the final test has 10 questions (this one has 9)', change: (m) => m.exam.pop() },
  { about: 'no final test at all', wants: 'exports EXAM', change: (m) => (m.exam = undefined) },
  { about: 'every right answer in the first place', wants: 'the right answers stand in only 1 place', change: (m) => rightAt(m, [0]) },
  { about: 'the right answers in two places only', wants: 'the right answers stand in only 2 places', change: (m) => rightAt(m, [1, 3]) },
  { about: 'a question asked twice', wants: 'asks the same as question 1', change: (m) => (m.exam[9].ask = m.exam[0].ask.toUpperCase()) },
  { about: 'a reply of “All of the above”', wants: 'no reply may be', change: (m) => (m.exam[2].replies[3] = 'All of the above') },
  { about: 'a test question with three replies', wants: 'the question needs 4 replies (has 3)', change: (m) => m.exam[1].replies.pop() },
  { about: 'a test reply of 111 letters', wants: 'reply 1 is 111 letters, at most 110', change: (m) => (m.exam[3].replies[0] = letters(111)) },
  { about: 'a test question of 221 letters', wants: 'the question.ask is 221 letters, at most 220', change: (m) => (m.exam[6].ask = letters(221)) },
  { about: 'a right answer that is no reply', wants: 'the question.right must be the index of the right reply', change: (m) => (m.exam[0].right = 4) },
  { about: 'a test question with no why', wants: 'the question.why is missing', change: (m) => delete m.exam[4].why },
  { about: 'a misspelt key in a test question', wants: 'a question has a key it does not know, "wy"', change: (m) => (m.exam[5].wy = 'because') },
  { about: 'the same reply twice', wants: 'has the same reply twice', change: (m) => (m.exam[7].replies[2] = m.exam[7].replies[1]) },

  // ---- a lab ----
  { about: 'a lab at a station its room has not', wants: 'lab.at is 3, and its room has 3 stations', change: (m) => (first(m, 1, 'lab').at = 3) },
  { about: 'labs at stations in a room with only the demonstration table', wants: 'and its room has 1 station', change: (m) => (m.room.stations = ['the demonstration table']) },
  { about: 'a lab of two steps', wants: 'a lab has 3–6 steps (this one has 2)', change: (m) => (first(m, 1, 'lab').steps.length = 2) },
  { about: 'a lab step with nothing seen and nothing asked', wants: 'this one has neither', change: (m) => delete first(m, 1, 'lab').steps[0].see },
  { about: 'a lab step with something seen AND a question', wants: 'this one has both', change: (m) => (first(m, 1, 'lab').steps[1].see = 'The needle swings.') },
  { about: 'a lab button of 61 letters', wants: 'do is 61 letters, at most 60', change: (m) => (first(m, 3, 'lab').steps[0].do = letters(61)) },
  { about: 'a lab with nothing said after it', wants: 'lab.after is missing', change: (m) => delete first(m, 1, 'lab').after },
  { about: 'a lab’s question whose right answer is no reply', wants: 'the question.right must be the index of the right reply', change: (m) => (first(m, 1, 'lab').steps[1].right = 3) },
  { about: 'a lab room’s class with a lab in one lesson only', wants: 'has a lab in at least 2 of its first 4 lessons', change: (m) => drop(m, 3, 'lab') },

  // ---- a problem ----
  { about: 'a tolerance on an answer that is a word', wants: 'solve.tolerance is for a number answer', change: (m) => (first(m, 3, 'solve').tolerance = 1) },
  { about: 'a problem with one hint', wants: 'give at least two hints', change: (m) => first(m, 2, 'solve').hints.pop() },
  { about: 'a tolerance so wide that 0 is right', wants: '"0" passes', also: ['a wrong answer passes'], change: (m) => (first(m, 2, 'solve').tolerance = 10) },
  { about: 'a problem with no answer', wants: 'solve.answer must be a number or a string', change: (m) => delete first(m, 2, 'solve').answer },
  { about: 'a problem of 401 letters', wants: 'solve.prompt is 401 letters, at most 400', change: (m) => (first(m, 2, 'solve').prompt = letters(401)) },
  { about: 'another spelling that is a number, not a spelling', wants: 'solve.accept, if given, is a list of other spellings', change: (m) => (first(m, 2, 'solve').accept = [7]) },
  { about: 'another spelling of nothing but marks', wants: 'does not pass the judge', change: (m) => (first(m, 2, 'solve').accept = ['$ %']) },
  { about: 'a misspelt key in a problem', wants: 'solve has a key it does not know, "answers"', change: (m) => (first(m, 3, 'solve').answers = ['dos']) },

  // ---- a language class ----
  {
    about: 'a language lesson with three phrases',
    wants: 'a language lesson has at least 4 phrase steps (this one has 3)',
    change: (m) => {
      drop(m, 4, 'phrase');
      drop(m, 4, 'phrase');
    },
  },
  { about: 'a language lesson with two things to say aloud', wants: 'at least 3 speak steps (this one has 2)', change: (m) => drop(m, 1, 'speak') },
  { about: 'a language lesson with one translation', wants: 'at least 2 translate steps (this one has 1)', change: (m) => drop(m, 2, 'translate') },
  { about: 'a language lesson with nothing to listen to', wants: 'at least 1 listen step (this one has 0)', change: (m) => drop(m, 3, 'listen') },
  { about: 'a word of the vocabulary with no way to say it', wants: 'word "hola" say is missing', change: (m) => delete lesson(m, 1).words[0].say },
  { about: 'a vocabulary of seven words', wants: 'words — a language lesson has 8–14 (this one has 7)', change: (m) => lesson(m, 3).words.pop() },
  { about: 'a translation only in a script he cannot type', wants: 'accept the romanization too', change: (m) => (first(m, 1, 'translate').accept = ['おはよう']) },
  { about: 'a pronunciation written in another script', wants: 'in plain letters', change: (m) => (first(m, 1, 'phrase').say = 'オラ') },
  { about: 'a hint that is the whole answer', wants: 'translate.hint gives the whole answer away', change: (m) => (first(m, 1, 'translate').hint = 'Buenos días.') },
  { about: 'a translation with nothing to take as right', wants: 'translate.accept lists every answer to take as right', change: (m) => (first(m, 1, 'translate').accept = []) },
  { about: '`lenient` that is not true or false', wants: 'translate.lenient is true or false', change: (m) => (first(m, 1, 'translate').lenient = 'yes') },
  { about: 'a phrase of 81 letters', wants: 'phrase.text is 81 letters, at most 80', change: (m) => (first(m, 1, 'phrase').text = letters(81)) },
  { about: 'what was heard, with a right answer that is no reply', wants: 'listen.right must be the index of the right reply', change: (m) => (first(m, 2, 'listen').right = -1) },
  {
    about: 'language steps in a room that speaks no language',
    wants: 'is for a language class',
    also: ['words — a lesson has 3–8'],
    change: (m) => (m.room.lang = null),
  },

  // ---- a lesson's make-up ----
  { about: 'a lesson of eleven says', wants: 'say steps — a lesson has 12–18 (this one has 11)', change: (m) => dropSay(m, 1) },
  {
    about: 'a lesson of nineteen says',
    wants: 'say steps — a lesson has 12–18 (this one has 19)',
    change: (m) => {
      for (let i = 0; i < 7; i++) lesson(m, 2).steps.push({ say: `And one more thing, number ${i + 1}.` });
    },
  },
  { about: 'a lesson with three boards', wants: 'say steps that write the board — a lesson has 4–6 (this one has 3)', change: (m) => delete lesson(m, 1).steps.filter((s) => s.board)[1].board },
  {
    about: 'a lesson that does not open on the board',
    wants: 'the first step should write the board',
    also: ['say steps that write the board'],
    change: (m) => delete lesson(m, 2).steps[0].board,
  },
  { about: 'a lesson with one quick check', wants: 'quick checks — a lesson has 2–3 (this one has 1)', change: (m) => drop(m, 3, 'check') },
  {
    about: 'a lesson with a note AND an explain',
    wants: 'a lesson has one note OR one explain (this one has 1 note and 1 explain)',
    change: (m) => lesson(m, 1).steps.push(steps(m, 2, 'explain')[0]),
  },
  { about: 'a lesson with neither a note nor an explain', wants: 'a lesson has one note OR one explain (this one has 0 notes and 0 explains)', change: (m) => drop(m, 1, 'note') },
  { about: 'a lesson with no pause', wants: 'a lesson has one pause (this one has 0)', change: (m) => drop(m, 4, 'pause') },
  { about: 'a lesson with two goals', wants: 'goals — a lesson has 3 (this one has 2)', change: (m) => lesson(m, 2).goals.pop() },
  { about: 'a lesson of twenty minutes', wants: 'minutes should be 8–14 (is 20)', change: (m) => (lesson(m, 3).minutes = 20) },
  { about: 'a recap of five lines', wants: 'recap — a lesson has 3–4 lines (this one has 5)', change: (m) => lesson(m, 1).recap.push('One more.', 'And another.') },
  { about: 'a recap line of 151 letters', wants: 'recap line 1 is 151 letters, at most 150', change: (m) => (lesson(m, 4).recap[0] = letters(151)) },
  { about: 'a title of 61 letters', wants: 'title is 61 letters, at most 60', change: (m) => (lesson(m, 2).title = letters(61)) },
  { about: 'a lesson under the wrong id', wants: 'id should be sample101-3', change: (m) => (lesson(m, 3).id = 'sample101-33') },
  { about: 'a deed of 81 letters', wants: 'homework.deed must be 1–80 letters (is 81)', change: (m) => (lesson(m, 1).homework.deed = letters(81)) },
  { about: 'a homework link that is not https', wants: 'homework.link must be https', change: (m) => (lesson(m, 1).homework.link = 'http://example.com/') },
  { about: 'the same word twice', wants: 'the word "hola" is there twice', change: (m) => lesson(m, 1).words.push({ ...lesson(m, 1).words[0] }) },
  { about: 'a say of 151 letters', wants: 'say is 151 letters, at most 150', change: (m) => (lesson(m, 1).steps[1].say = letters(151)) },
  { about: 'a board line of 65 letters', wants: 'board line over 64 letters', change: (m) => (lesson(m, 1).steps[0].board.lines[0] = letters(65)) },
  { about: 'a board of six lines', wants: 'board lines must be an array of at most 5', change: (m) => lesson(m, 2).steps[1].board.lines.push('6 seis') },
  { about: 'a board written by a check', wants: 'only a say step may write the board', change: (m) => (steps(m, 1, 'check')[0].board = { title: 'A board', lines: [] }) },
  { about: 'a step of a kind nobody knows', wants: 'a step has exactly one of', change: (m) => lesson(m, 1).steps.push({ quiz: { ask: 'What is this?' } }) },
  {
    about: 'a step of two kinds at once',
    wants: 'a step has exactly one of',
    also: ['say steps — a lesson has 12–18 (this one has 11)'],
    change: (m) => (lesson(m, 1).steps[1].pause = 'Any questions?'),
  },
  { about: 'a quick check whose why runs to 201 letters', wants: 'check.why is 201 letters, at most 200', change: (m) => (first(m, 1, 'check').why = letters(201)) },
  { about: 'a writing exercise whose model answer fails its own checks', wants: 'the model answer fails', change: (m) => (first(m, 4, 'code').solution = 'Hola.') },

  // ---- the class ----
  {
    about: 'a class of five lessons',
    wants: 'a class is written in units',
    also: ['has a lab in every later unit too'],
    change: (m) => m.lessons.push({ ...structuredClone(lesson(m, 4)), id: 'sample101-5', title: 'Once More, With Feeling' }),
  },
  { about: 'a class of three lessons', wants: 'a class is written in units', change: (m) => m.lessons.pop() },
  // the later units: the four lessons copied as more units (each with a lab, as a lab room's must), the test grown with them
  { about: 'a class of two units (eight lessons)', change: (m) => grow(m, 2) },
  { about: 'a class of all four units, and a final test of twenty', change: (m) => grow(m, 4, true) },
  { about: 'all four units but a final test of ten', wants: 'the final test has 20 questions', change: (m) => grow(m, 4) },
  { about: 'a later unit with no lab in a lab room', wants: 'lessons 5–8 have none', change: (m) => (grow(m, 2), m.lessons.slice(4).forEach((l) => (l.steps = l.steps.filter((s) => !('lab' in s))))) },
  { about: 'two lessons under one title', wants: 'lessons 1 and 2 share a title', change: (m) => (lesson(m, 2).title = lesson(m, 1).title) },

  // ---- a class in a room that speaks no language ----
  { about: 'a lesson with no activity', plain: true, wants: 'a lesson has at least one activity', change: (m) => drop(m, 2, 'solve') },
  {
    about: 'a Tech Campus lesson with no activity',
    plain: true,
    wants: 'a lesson has at least one activity — a lab, a problem (solve) or an exercise (code)',
    change: (m) => {
      m.room.computing = true;
      drop(m, 2, 'solve');
    },
  },
  { about: 'code on the slate in a class that is not of the Tech Campus', plain: true, wants: 'is for the computing classes alone', change: (m) => lesson(m, 2).steps.push(SLATE) },
  { about: 'nine words in an ordinary lesson', plain: true, wants: 'words — a lesson has 3–8 (this one has 9)', change: (m) => lesson(m, 1).words.push({ term: 'sí', means: 'yes' }) },
];
