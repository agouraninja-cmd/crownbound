// Checks the lessons (src/school/lessons/): the shape of every lesson and step,
// the lengths the classroom can show, and every JavaScript exercise run for
// real — its solution must pass all of its tests and its starter must not.
//   node scripts/lessons-check.mjs               every class file in the folder
//   node scripts/lessons-check.mjs cs101 math201 only these classes (a writer checking his own: quick)
//   node scripts/lessons-check.mjs --quiet       (-q) only the classes with something to say, and the total
//   node scripts/lessons-check.mjs --full        a class with fewer than its four units is a problem, not a note
//   node scripts/lessons-check.mjs --fixtures    proves the checker itself, on scripts/fixtures/lessons/
// Prints a line a class and a grand total, lists every problem, and exits 1 on
// any. Web exercises' tests need a page to run in: here only their shape is
// checked (the slate itself runs them).
// Writing exercises (kind 'write', the writing desk) are judged by the desk's
// own file, src/school/writecheck.js: each test's shape is checked, the
// model answer must pass every test, and the starter must not pass them all.
//
// runJs() below is the same judgment the slate makes (src/school/runner.js):
// the code is run once with console.log caught, then each `run` expression is
// evaluated in the code's own scope. Keep the two in step.
//
// THE CLASS FILES are read from the folder, not from a list: whatever
// <class id>.js is there is a class (index.js and manifest.js are not).
//   · A file that exports LESSONS is held to the NEW measure — everything
//     written at the top of src/school/lessons/index.js under A NEW LESSON, BY
//     THE NUMBERS: four lessons, the counts of their steps, the new kinds of
//     step (lab, solve, phrase, speak, translate, listen) and its EXAM, the
//     final test. Its numbers are NEW, below.
//   · The first 26 classes (FIRST_CLASSES) export their lessons under their
//     own name; their first unit is judged as it always was. Every file must
//     export an EXAM — theirs (since 2026-12-14) none of whose questions a
//     quick check of their lessons asks.
//   · What depends on a class's room is read from the catalogue: a room that
//     speaks a language (`lang`) makes its classes language classes; a lab
//     room (`lab`) wants a lab in two of the four lessons; a lab's `at` must
//     be one of the room's stations; and code on the slate (kind 'js' / 'web')
//     is for the classes of the Tech Campus alone. A file whose class is not
//     in the catalogue (yet) is a NOTE, not a problem: it is judged by the
//     rules that need no room.
//   · A problem's answer (solve) and a translation's are proved with the
//     classroom's own judge, src/school/answercheck.js: the answer and every
//     `accept` must pass it, and nothing typed, "0" and a wrong number must not.
//   · The manifest (src/school/lessons/manifest.js) must agree with the folder.
//     Checking everything, a stale manifest is a problem (run
//     `node scripts/lessons-sync.mjs`); checking named classes it is a note.
//     Checking everything also reads each class back through the game's own
//     loader (src/school/lessonLoader.js), which must find what was judged.
//
// Imported (the slate's bench does, for runJs; the writer's for
// checkExercise; the library's for FIRST_CLASSES), it checks nothing by
// itself: only run as a script.
import { realpathSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import vm from 'node:vm';
import { CONFIG } from '../src/state/config.js';
import { judgeWriting, writeTestProblems } from '../src/school/writecheck.js';
import { rightAnswer, rightTranslation, otherScript, plainAnswer, numberOf } from '../src/school/answercheck.js';
import { CLASS_ID, classFiles, readClassFile, readManifest, manifestDrift } from './lessons-sync.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const FIXTURES_DIR = `${root}scripts/fixtures/lessons/`;

const STEP_KEYS = ['say', 'note', 'check', 'explain', 'code', 'pause'];
const MAX_SAY = 150;
const MAX_DEED = 80;

// The first 26 classes, written before LESSONS and EXAM. Only these may export
// their lessons under their own name (CS101 …) and go without an EXAM, and
// they are judged by the measure they were written to.
export const FIRST_CLASSES = new Set([
  'cs101', 'cs102', 'cs103', 'cs104', 'cs201', 'cs202', 'cs203', 'cs301', 'cs302', 'cs303',
  'se201', 'se202', 'se203', 'se301', 'se302', 'se303',
  'eng101', 'eng102', 'eng103', 'eng104', 'eng201', 'eng202', 'eng203', 'eng301', 'eng302', 'eng303',
]);
// How many lessons each of them was written with (its first unit, at the old
// measure): CS 101 six, the rest five. The lessons after those — its three
// later units, four lessons each — are held to the new measure.
// (the game's loader says the same: firstUnitLength — kept in one place)
import { firstUnitLength as firstLength } from '../src/school/lessonLoader.js';

// The new measure, every number of it (src/school/lessons/index.js says the
// same in words: change one, change the other). A pair is "from … to".
const NEW = {
  lessons: 4, // a UNIT: a class is written a unit of four lessons at a time …
  full: 16, // … four units in all (THE FOUR UNITS in lessons/index.js); fewer is a note, or with --full a problem
  title: 60,
  minutes: [8, 14],
  goals: 3,
  recap: [3, 4],
  recapLine: 150,
  words: [3, 8],
  vocabulary: [8, 14], // a language lesson's words, each with `say`
  says: [12, 18],
  boards: [4, 6],
  boardLine: 64,
  checks: [2, 3],
  ask: 150, // a question's asking: a check's, a lab's reading, a listen's — and a note's prompt, an explain's ask
  reply: 90,
  why: 200,
  lab: { title: 60, intro: 150, steps: [3, 6], do: 60, see: 220, record: 150, after: 150, stations: 3 },
  solve: { title: 60, prompt: 400, unit: 40, solution: 500, after: 150 },
  phrase: { text: 80, say: 100, means: 100 },
  translate: { accept: 120, hint: 100 },
  language: { phrase: 4, speak: 3, translate: 2, listen: 1 }, // at least so many in every language lesson
  labLessons: 2, // of a lab room's first four lessons, so many have a lab — and every later unit at least one
  exam: { questions: 10, full: 20, ask: 220, replies: 4, reply: 110, why: 220, places: 3, fullPlaces: 4 }, // ten while the class has one unit to three, twenty once it has all four
};
const NEW_STEP_KEYS = [...STEP_KEYS, 'lab', 'solve', 'phrase', 'speak', 'translate', 'listen'];
const LANGUAGE_STEPS = ['phrase', 'speak', 'translate', 'listen'];
// the campus whose classes may set code on the slate: Coppercrown, the Tech Campus (catalogue.js CAMPUSES)
const COMPUTING_CAMPUS = 'tech';
// replies that only make sense in one order — and a test's replies are shuffled
const BY_PLACE = /\b(all|none|both) of the above\b/i;

export function show(v) {
  if (typeof v === 'string') return v;
  if (v === undefined) return 'undefined';
  if (typeof v === 'function') return `[function ${v.name || 'anonymous'}]`;
  try {
    return JSON.stringify(v);
  } catch {
    return String(v);
  }
}

export function same(a, b) {
  if (a === b) return true;
  if (typeof a === 'number' && typeof b === 'number') return Number.isNaN(a) && Number.isNaN(b);
  if (!a || !b || typeof a !== 'object' || typeof b !== 'object') return false;
  if (Array.isArray(a) !== Array.isArray(b)) return false;
  const ka = Object.keys(a);
  const kb = Object.keys(b);
  if (ka.length !== kb.length) return false;
  return ka.every((k) => same(a[k], b[k]));
}

// → { error: string|null, logs: string[], results: [{ name, pass, why }] }
export function runJs(code, tests) {
  const logs = [];
  const say = (...a) => logs.push(a.map(show).join(' '));
  const probes = tests.map((t) => (t.run ? `() => (${t.run})` : 'null'));
  const src = `${code}\n;__done([${probes.join(',')}]);`;
  let probed = null;
  let error = null;
  try {
    vm.runInNewContext(
      `(function (console) {\n${src}\n})(__console)`,
      { __console: { log: say, info: say, warn: say, error: say }, __done: (fns) => (probed = fns) },
      { timeout: 2000 }
    );
  } catch (e) {
    error = String(e?.message ?? e);
  }
  const results = tests.map((t, i) => {
    if (t.uses) {
      const ok = new RegExp(t.uses, t.flags ?? '').test(code);
      return { name: t.name, pass: ok, why: ok ? '' : 'the code does not do what this test looks for' };
    }
    if (error) return { name: t.name, pass: false, why: error };
    if (t.logs) {
      const got = logs.map((l) => l.trim());
      const ok = got.length === t.logs.length && got.every((l, j) => l === String(t.logs[j]).trim());
      return { name: t.name, pass: ok, why: ok ? '' : `printed ${show(got)}, wanted ${show(t.logs)}` };
    }
    if (t.run) {
      try {
        const v = probed?.[i]?.();
        const ok = same(v, t.expect);
        return { name: t.name, pass: ok, why: ok ? '' : `${t.run} gave ${show(v)}, wanted ${show(t.expect)}` };
      } catch (e) {
        return { name: t.name, pass: false, why: String(e?.message ?? e) };
      }
    }
    return { name: t.name, pass: false, why: 'a test with nothing to check' };
  });
  return { error, logs, results };
}

function checkBoard(b, where, bad, lineMax = 70) {
  if (!b || typeof b !== 'object') return bad.push(`${where}: board is not an object`);
  if (!b.title) bad.push(`${where}: board has no title`);
  if (b.lines && (!Array.isArray(b.lines) || b.lines.length > 5)) bad.push(`${where}: board lines must be an array of at most 5`);
  for (const l of Array.isArray(b.lines) ? b.lines : []) {
    if (typeof l !== 'string') bad.push(`${where}: a board line must be a line of words`);
    else if (l.length > lineMax) bad.push(`${where}: board line over ${lineMax} letters: "${l}"`);
  }
  if (b.code) {
    const rows = String(b.code).split('\n');
    if (rows.length > 12) bad.push(`${where}: board code over 12 lines`);
    for (const r of rows) if (r.length > 48) bad.push(`${where}: board code line over 48 letters: "${r}"`);
  }
}

// a writing exercise (the writing desk): the tests' shapes, then the model
// answer judged by the desk's own judgment, and the starter
function checkWriting(x, where, bad) {
  if (typeof x.solution !== 'string' || !x.solution.trim()) bad.push(`${where}: a writing exercise needs a model answer (solution)`);
  if (x.review !== undefined && (typeof x.review !== 'string' || !x.review.trim())) bad.push(`${where}: review, if given, is a line of words`);
  let shapes = 0;
  for (const t of x.tests) {
    const p = writeTestProblems(t);
    shapes += p.length;
    for (const w of p) bad.push(`${where}: ${w}`);
  }
  if (shapes || typeof x.solution !== 'string') return;
  const good = judgeWriting(x.solution, x.tests);
  for (const r of good.results) if (!r.pass) bad.push(`${where}: the model answer fails "${r.name}" — ${r.why}`);
  const start = judgeWriting(x.starter ?? '', x.tests);
  if (start.results.every((r) => r.pass)) bad.push(`${where}: the starter already passes every test`);
}

export function checkExercise(x, where, bad) {
  for (const k of ['title', 'kind', 'prompt', 'tests', 'hints', 'solution']) if (x[k] === undefined) bad.push(`${where}: exercise lacks ${k}`);
  if (!['js', 'web', 'write'].includes(x.kind)) bad.push(`${where}: kind must be js, web or write`);
  if (typeof x.starter !== 'string') bad.push(`${where}: starter must be a string`);
  if (!Array.isArray(x.tests) || !x.tests.length) return bad.push(`${where}: no tests`);
  if (!Array.isArray(x.hints) || x.hints.length < 2) bad.push(`${where}: give at least two hints`);
  if (x.kind === 'write') return checkWriting(x, where, bad);
  for (const t of x.tests) {
    if (!t.name) bad.push(`${where}: a test has no name`);
    const kinds = x.kind === 'js' ? ['logs', 'run', 'uses'] : ['query', 'uses'];
    if (!kinds.some((k) => t[k] !== undefined)) bad.push(`${where}: test "${t.name}" has none of ${kinds.join('/')}`);
    if (t.run !== undefined && !('expect' in t)) bad.push(`${where}: test "${t.name}" runs with no expect`);
    if (t.uses) {
      try {
        new RegExp(t.uses, t.flags ?? '');
      } catch (e) {
        bad.push(`${where}: test "${t.name}" regex: ${e.message}`);
      }
    }
  }
  if (x.kind !== 'js') return;
  const good = runJs(x.solution, x.tests);
  for (const r of good.results) if (!r.pass) bad.push(`${where}: the SOLUTION fails "${r.name}" — ${r.why}`);
  const start = runJs(x.starter, x.tests);
  if (start.results.every((r) => r.pass)) bad.push(`${where}: the starter already passes every test`);
}

// ---------- a lesson of the first 26 classes: judged as it always was ----------

function checkLesson(l, classId, n, bad) {
  const at = l.id ?? `${classId} lesson ${n}`;
  if (l.id !== `${classId}-${n}`) bad.push(`${at}: id should be ${classId}-${n}`);
  for (const k of ['title', 'minutes', 'goals', 'steps', 'recap', 'homework']) if (l[k] === undefined) bad.push(`${at}: lacks ${k}`);
  if (!Array.isArray(l.goals) || l.goals.length < 2) bad.push(`${at}: goals should be 2–4`);
  if (!Array.isArray(l.recap) || l.recap.length < 3) bad.push(`${at}: recap should be 3–5`);
  if (l.words && !l.words.every((w) => w.term && w.means)) bad.push(`${at}: a word lacks term or means`);
  const hw = l.homework ?? {};
  if (!hw.deed || hw.deed.length > MAX_DEED) bad.push(`${at}: homework.deed must be 1–${MAX_DEED} letters (is ${hw.deed?.length})`);
  if (!hw.how) bad.push(`${at}: homework.how is missing`);
  if (hw.link && !/^https:\/\//.test(hw.link)) bad.push(`${at}: homework.link must be https`);
  const kinds = {};
  (l.steps ?? []).forEach((s, i) => {
    const where = `${at} step ${i + 1}`;
    const keys = Object.keys(s).filter((k) => k !== 'board');
    if (keys.length !== 1 || !STEP_KEYS.includes(keys[0])) return bad.push(`${where}: a step has exactly one of ${STEP_KEYS.join('/')} (has ${Object.keys(s).join(', ')})`);
    const k = keys[0];
    kinds[k] = (kinds[k] ?? 0) + 1;
    if (s.board && k !== 'say') bad.push(`${where}: only a say step may write the board`);
    if (s.board) checkBoard(s.board, where, bad);
    if (k === 'say' && (typeof s.say !== 'string' || s.say.length > MAX_SAY)) bad.push(`${where}: say over ${MAX_SAY} letters (${s.say?.length}): "${s.say}"`);
    if (k === 'pause' && (typeof s.pause !== 'string' || s.pause.length > MAX_SAY)) bad.push(`${where}: pause over ${MAX_SAY} letters`);
    if (k === 'note' && !s.note?.prompt) bad.push(`${where}: note has no prompt`);
    if (k === 'check') {
      const c = s.check;
      if (!c.ask || !Array.isArray(c.replies) || c.replies.length < 2 || c.replies.length > 4) bad.push(`${where}: check needs ask and 2–4 replies`);
      else if (!(c.right >= 0 && c.right < c.replies.length)) bad.push(`${where}: check's right index is out of range`);
      if (!c.why) bad.push(`${where}: check has no why`);
      if (c.ask?.length > MAX_SAY) bad.push(`${where}: check ask over ${MAX_SAY} letters`);
      for (const r of c.replies ?? []) if (r.length > 90) bad.push(`${where}: a reply over 90 letters: "${r}"`);
    }
    if (k === 'explain' && (!s.explain.ask || !s.explain.model || !Array.isArray(s.explain.look))) bad.push(`${where}: explain needs ask, look[] and model`);
    if (k === 'code') {
      checkExercise(s.code, where, bad);
      if (s.code?.kind === 'write') kinds.write = (kinds.write ?? 0) + 1;
    }
  });
  if (!(l.steps ?? []).length) bad.push(`${at}: no steps`);
  if (!(l.steps ?? [])[0]?.board) bad.push(`${at}: the first step should write the board (the lesson's title slide)`);
  return kinds;
}

// ---------- the new measure ----------

const isObj = (v) => !!v && typeof v === 'object' && !Array.isArray(v);
const isText = (v) => typeof v === 'string' && v.trim() !== '';
const clip = (s, n = 70) => (String(s).length > n ? `${String(s).slice(0, n)}…` : String(s));
const within = (n, [lo, hi]) => n >= lo && n <= hi;
const span = ([lo, hi]) => (lo === hi ? `${lo}` : `${lo}–${hi}`);
const some = (n, one, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;

// a line of words of at most `max` letters; says what is wrong with it, and answers whether it is words at all
function line(bad, where, name, v, max, { optional = false } = {}) {
  if (v === undefined && optional) return true;
  if (!isText(v)) {
    bad.push(`${where}: ${name} ${v === undefined ? 'is missing' : 'must be a line of words'}`);
    return false;
  }
  if (max && v.length > max) bad.push(`${where}: ${name} is ${v.length} letters, at most ${max}: "${clip(v)}"`);
  return true;
}

// the keys a thing may have: a misspelt one is named, not passed over
function onlyKeys(bad, where, name, o, known) {
  for (const k of Object.keys(o)) if (!known.includes(k)) bad.push(`${where}: ${name} has a key it does not know, "${k}" (it knows ${known.join(', ')})`);
}

// a question he picks an answer to — a check, a lab's reading, a listen, the final test's
function checkQuestion(q, where, name, bad, { ask = NEW.ask, replies = [2, 4], reply = NEW.reply, why = NEW.why } = {}) {
  line(bad, where, `${name}.ask`, q.ask, ask);
  if (!Array.isArray(q.replies) || !within(q.replies.length, replies)) {
    bad.push(`${where}: ${name} needs ${span(replies)} replies (has ${Array.isArray(q.replies) ? q.replies.length : 'none'})`);
  } else {
    q.replies.forEach((r, i) => line(bad, where, `${name} reply ${i + 1}`, r, reply));
    const said = q.replies.filter(isText).map((r) => r.trim().toLowerCase());
    if (new Set(said).size < said.length) bad.push(`${where}: ${name} has the same reply twice`);
    if (!Number.isInteger(q.right) || q.right < 0 || q.right >= q.replies.length) bad.push(`${where}: ${name}.right must be the index of the right reply (0–${q.replies.length - 1}), is ${show(q.right)}`);
  }
  line(bad, where, `${name}.why`, q.why, why);
}

// how a thing is said, in plain letters: a pronunciation, or the romanization of another script
function checkSaid(v, where, name, bad) {
  if (line(bad, where, name, v, NEW.phrase.say) && otherScript(v)) bad.push(`${where}: ${name} is how it is said, in plain letters (a pronunciation or a romanization) — not in another script: "${clip(v)}"`);
}

// a lab or a demonstration at a station
function checkLab(x, where, room, bad) {
  if (!isObj(x)) return bad.push(`${where}: lab must be an object`);
  onlyKeys(bad, where, 'lab', x, ['title', 'at', 'intro', 'steps', 'record', 'after']);
  line(bad, where, 'lab.title', x.title, NEW.lab.title);
  if (x.at !== undefined) {
    // (a room the catalogue does not know yet has stations 0 … 2 at the most)
    const stations = room?.stations ?? NEW.lab.stations;
    if (!Number.isInteger(x.at) || x.at < 0) bad.push(`${where}: lab.at is which of the room's stations, counted from 0 (is ${show(x.at)})`);
    else if (x.at >= stations) bad.push(`${where}: lab.at is ${x.at}, and ${room ? `its room has ${some(stations, 'station')}` : 'a room has three stations at the most'} (0–${stations - 1})`);
  }
  line(bad, where, 'lab.intro', x.intro, NEW.lab.intro);
  if (!Array.isArray(x.steps) || !within(x.steps.length, NEW.lab.steps)) bad.push(`${where}: a lab has ${span(NEW.lab.steps)} steps (this one has ${Array.isArray(x.steps) ? x.steps.length : 'none'})`);
  (Array.isArray(x.steps) ? x.steps : []).forEach((s, i) => {
    const at = `${where}, lab step ${i + 1}`;
    if (!isObj(s)) return bad.push(`${at}: must be an object`);
    onlyKeys(bad, at, 'a lab step', s, ['do', 'see', 'ask', 'replies', 'right', 'why']);
    line(bad, at, 'do', s.do, NEW.lab.do);
    const asks = s.ask !== undefined || s.replies !== undefined || s.right !== undefined || s.why !== undefined;
    if (asks === (s.see !== undefined)) bad.push(`${at}: a lab step has either what he sees (see) or a question on it (ask, replies, right, why) — ${asks ? 'this one has both' : 'this one has neither'}`);
    else if (asks) checkQuestion(s, at, 'the question', bad);
    else line(bad, at, 'see', s.see, NEW.lab.see);
  });
  line(bad, where, 'lab.record', x.record, NEW.lab.record, { optional: true });
  line(bad, where, 'lab.after', x.after, NEW.lab.after);
}

// a problem worked on paper: its shape, then its own answers proved with the classroom's judge
function checkSolve(x, where, bad) {
  if (!isObj(x)) return bad.push(`${where}: solve must be an object`);
  onlyKeys(bad, where, 'solve', x, ['title', 'prompt', 'answer', 'tolerance', 'unit', 'accept', 'hints', 'solution', 'after']);
  line(bad, where, 'solve.title', x.title, NEW.solve.title);
  line(bad, where, 'solve.prompt', x.prompt, NEW.solve.prompt);
  const number = typeof x.answer === 'number';
  const answered = number ? Number.isFinite(x.answer) : isText(x.answer);
  if (!answered) bad.push(`${where}: solve.answer must be a number or a string (is ${show(x.answer)})`);
  if (x.tolerance !== undefined) {
    if (!number) bad.push(`${where}: solve.tolerance is for a number answer — this answer is ${typeof x.answer === 'string' ? 'a string' : 'not a number'}`);
    else if (typeof x.tolerance !== 'number' || !Number.isFinite(x.tolerance) || x.tolerance < 0) bad.push(`${where}: solve.tolerance must be a number, 0 or more (is ${show(x.tolerance)})`);
  }
  line(bad, where, 'solve.unit', x.unit, NEW.solve.unit, { optional: true });
  const accept = x.accept === undefined ? [] : x.accept;
  if (!Array.isArray(accept) || !accept.every(isText)) bad.push(`${where}: solve.accept, if given, is a list of other spellings to take as right`);
  if (!Array.isArray(x.hints) || x.hints.length < 2 || !x.hints.every(isText)) bad.push(`${where}: solve.hints — give at least two hints (the last nearly the answer)`);
  line(bad, where, 'solve.solution', x.solution, NEW.solve.solution);
  line(bad, where, 'solve.after', x.after, NEW.solve.after, { optional: true });
  if (!answered || !Array.isArray(accept) || !accept.every(isText)) return;
  // the judge's own word on it (a tolerance that was refused above is left out of the proof)
  const q = { answer: x.answer, unit: isText(x.unit) ? x.unit : undefined, accept, tolerance: number && typeof x.tolerance === 'number' && x.tolerance >= 0 ? x.tolerance : undefined };
  if (!rightAnswer(String(x.answer), q)) bad.push(`${where}: solve.answer does not pass its own judge (${show(x.answer)})`);
  for (const a of accept) if (!rightAnswer(a, q)) bad.push(`${where}: solve.accept "${clip(a)}" does not pass the judge (nothing is left of it once case, spaces, commas, $ and % are taken out)`);
  if (rightAnswer('', q)) bad.push(`${where}: solve — nothing typed passes`);
  // ("0" is what a guess looks like — unless nought is the answer, or one of its spellings)
  const zero = [x.answer, ...accept].some((a) => numberOf(plainAnswer(a)) === 0);
  if (!zero && rightAnswer('0', q)) bad.push(`${where}: solve — "0" passes: the tolerance (${show(x.tolerance)}) is wider than the answer`);
  const wrong = number ? (x.answer === 0 ? 1 : x.answer * 2) : `${x.answer}x`;
  if (rightAnswer(String(wrong), q)) bad.push(`${where}: solve — a wrong answer passes (${show(wrong)}): the tolerance (${show(x.tolerance)}) is too wide`);
}

// a phrase said to him, or one he says: text, say, means
function checkPhrase(x, where, kind, bad) {
  if (!isObj(x)) return bad.push(`${where}: ${kind} must be an object`);
  onlyKeys(bad, where, kind, x, ['text', 'say', 'means']);
  line(bad, where, `${kind}.text`, x.text, NEW.phrase.text);
  checkSaid(x.say, where, `${kind}.say`, bad);
  line(bad, where, `${kind}.means`, x.means, NEW.phrase.means);
}

// a translation typed: its shape, then proved with the classroom's judge
function checkTranslate(x, where, bad) {
  if (!isObj(x)) return bad.push(`${where}: translate must be an object`);
  onlyKeys(bad, where, 'translate', x, ['ask', 'accept', 'hint', 'lenient']);
  line(bad, where, 'translate.ask', x.ask, NEW.ask);
  const hinted = line(bad, where, 'translate.hint', x.hint, NEW.translate.hint);
  if (x.lenient !== undefined && typeof x.lenient !== 'boolean') bad.push(`${where}: translate.lenient is true or false (is ${show(x.lenient)})`);
  if (!Array.isArray(x.accept) || !x.accept.length) return bad.push(`${where}: translate.accept lists every answer to take as right (at least one)`);
  let words = true;
  x.accept.forEach((a, i) => (words = line(bad, where, `translate.accept ${i + 1}`, a, NEW.translate.accept) && words));
  if (!words) return;
  const q = { accept: x.accept, lenient: x.lenient !== false };
  for (const a of x.accept) if (!rightTranslation(a, q)) bad.push(`${where}: translate.accept "${clip(a)}" does not pass the judge (nothing is left of it once the sentence marks are taken out)`);
  if (rightTranslation('', q)) bad.push(`${where}: translate — nothing typed passes`);
  if (x.accept.every(otherScript)) bad.push(`${where}: translate.accept is all in a script he cannot yet type — accept the romanization too (a spelling in plain letters)`);
  if (hinted && rightTranslation(x.hint, q)) bad.push(`${where}: translate.hint gives the whole answer away ("${clip(x.hint)}")`);
}

// a sentence heard, and a question on it
function checkListen(x, where, bad) {
  if (!isObj(x)) return bad.push(`${where}: listen must be an object`);
  onlyKeys(bad, where, 'listen', x, ['text', 'ask', 'replies', 'right', 'why']);
  line(bad, where, 'listen.text', x.text, NEW.phrase.text);
  checkQuestion(x, where, 'listen', bad);
}

// One lesson held to the new measure. `room`: what the catalogue says of its
// class's room — { lang, lab, stations, computing } — or null for a class the
// catalogue does not hold (then what depends on the room is not judged).
function checkNewLesson(l, classId, n, room, bad) {
  const at = isText(l?.id) ? l.id : `${classId} lesson ${n}`;
  const kinds = Object.fromEntries([...NEW_STEP_KEYS, 'board', 'write', 'slate'].map((k) => [k, 0]));
  if (!isObj(l)) {
    bad.push(`${at}: a lesson must be an object`);
    return kinds;
  }
  if (l.id !== `${classId}-${n}`) bad.push(`${at}: id should be ${classId}-${n}`);
  line(bad, at, 'title', l.title, NEW.title);
  if (typeof l.minutes !== 'number' || !within(l.minutes, NEW.minutes)) bad.push(`${at}: minutes should be ${span(NEW.minutes)} (is ${show(l.minutes)})`);
  if (!Array.isArray(l.goals) || l.goals.length !== NEW.goals) bad.push(`${at}: goals — a lesson has ${NEW.goals} (this one has ${Array.isArray(l.goals) ? l.goals.length : 'none'})`);
  (Array.isArray(l.goals) ? l.goals : []).forEach((g, i) => line(bad, at, `goal ${i + 1}`, g));
  if (!Array.isArray(l.recap) || !within(l.recap.length, NEW.recap)) bad.push(`${at}: recap — a lesson has ${span(NEW.recap)} lines (this one has ${Array.isArray(l.recap) ? l.recap.length : 'none'})`);
  (Array.isArray(l.recap) ? l.recap : []).forEach((r, i) => line(bad, at, `recap line ${i + 1}`, r, NEW.recapLine));

  // the words: a language lesson's are its vocabulary, each with how it is said
  const language = !!room?.lang;
  const wordRange = language ? NEW.vocabulary : room ? NEW.words : [NEW.words[0], NEW.vocabulary[1]];
  if (!Array.isArray(l.words) || !within(l.words.length, wordRange)) bad.push(`${at}: words — ${language ? 'a language lesson' : 'a lesson'} has ${span(wordRange)} (this one has ${Array.isArray(l.words) ? l.words.length : 'none'})`);
  const terms = new Set();
  (Array.isArray(l.words) ? l.words : []).forEach((w, i) => {
    if (!isObj(w) || !isText(w.term) || !isText(w.means)) return bad.push(`${at}: word ${i + 1} lacks term or means`);
    const key = w.term.trim().toLowerCase();
    if (terms.has(key)) bad.push(`${at}: the word "${clip(w.term)}" is there twice`);
    terms.add(key);
    if (language || w.say !== undefined) checkSaid(w.say, at, `word "${clip(w.term, 30)}" say`, bad);
  });

  const hw = isObj(l.homework) ? l.homework : {};
  if (!isObj(l.homework)) bad.push(`${at}: lacks homework`);
  else {
    if (!isText(hw.deed) || hw.deed.length > MAX_DEED) bad.push(`${at}: homework.deed must be 1–${MAX_DEED} letters (is ${hw.deed?.length})`);
    line(bad, at, 'homework.how', hw.how);
    if (hw.link !== undefined && !(typeof hw.link === 'string' && /^https:\/\/\S+$/.test(hw.link))) bad.push(`${at}: homework.link must be https`);
  }

  const steps = Array.isArray(l.steps) ? l.steps : [];
  if (!steps.length) bad.push(`${at}: no steps`);
  steps.forEach((s, i) => {
    const where = `${at} step ${i + 1}`;
    if (!isObj(s)) return bad.push(`${where}: a step must be an object`);
    const keys = Object.keys(s).filter((k) => k !== 'board');
    if (keys.length !== 1 || !NEW_STEP_KEYS.includes(keys[0])) return bad.push(`${where}: a step has exactly one of ${NEW_STEP_KEYS.join('/')} (has ${Object.keys(s).join(', ') || 'nothing'})`);
    const k = keys[0];
    kinds[k]++;
    if (s.board !== undefined) {
      if (k !== 'say') bad.push(`${where}: only a say step may write the board`);
      else {
        kinds.board++;
        checkBoard(s.board, where, bad, NEW.boardLine);
      }
    }
    if (LANGUAGE_STEPS.includes(k) && room && !room.lang) bad.push(`${where}: a ${k} step is for a language class — this class's room speaks none (the catalogue's ROOMS[room].lang)`);
    if (k === 'say') line(bad, where, 'say', s.say, MAX_SAY);
    else if (k === 'pause') line(bad, where, 'pause', s.pause, MAX_SAY);
    else if (k === 'note') {
      if (!isObj(s.note)) return bad.push(`${where}: note must be an object`);
      onlyKeys(bad, where, 'note', s.note, ['prompt', 'example']);
      line(bad, where, 'note.prompt', s.note.prompt, NEW.ask);
      line(bad, where, 'note.example', s.note.example, 0, { optional: true });
    } else if (k === 'check') {
      if (!isObj(s.check)) return bad.push(`${where}: check must be an object`);
      onlyKeys(bad, where, 'check', s.check, ['ask', 'replies', 'right', 'why']);
      checkQuestion(s.check, where, 'check', bad);
    } else if (k === 'explain') {
      const x = s.explain;
      if (!isObj(x)) return bad.push(`${where}: explain must be an object`);
      onlyKeys(bad, where, 'explain', x, ['ask', 'look', 'model']);
      line(bad, where, 'explain.ask', x.ask, NEW.ask);
      line(bad, where, 'explain.model', x.model);
      if (!Array.isArray(x.look) || !x.look.length || !x.look.every(isText)) bad.push(`${where}: explain.look lists words a good answer usually has (at least one)`);
    } else if (k === 'code') {
      if (!isObj(s.code)) return bad.push(`${where}: code must be an object (an exercise)`);
      checkExercise(s.code, where, bad);
      if (s.code.kind === 'write') kinds.write++;
      else if (room && !room.computing) bad.push(`${where}: code on the slate (kind '${s.code.kind}') is for the computing classes alone — set a writing exercise (kind 'write'), a problem (solve) or a lab`);
      else kinds.slate++;
    } else if (k === 'lab') checkLab(s.lab, where, room, bad);
    else if (k === 'solve') checkSolve(s.solve, where, bad);
    else if (k === 'phrase' || k === 'speak') checkPhrase(s[k], where, k, bad);
    else if (k === 'translate') checkTranslate(s.translate, where, bad);
    else if (k === 'listen') checkListen(s.listen, where, bad);
  });

  // the lesson's make-up
  const count = (what, n, range) => {
    if (!within(n, range)) bad.push(`${at}: ${what} — a lesson has ${span(range)} (this one has ${n})`);
  };
  if (steps.length) {
    count('say steps', kinds.say, NEW.says);
    count('say steps that write the board', kinds.board, NEW.boards);
    if (!steps[0]?.board) bad.push(`${at}: the first step should write the board (the lesson's title slide)`);
    count('quick checks', kinds.check, NEW.checks);
    if (kinds.note + kinds.explain !== 1) bad.push(`${at}: a lesson has one note OR one explain (this one has ${some(kinds.note, 'note')} and ${some(kinds.explain, 'explain')})`);
    if (kinds.pause !== 1) bad.push(`${at}: a lesson has one pause (this one has ${kinds.pause})`);
    const spoken = LANGUAGE_STEPS.reduce((sum, k) => sum + kinds[k], 0);
    if (language) {
      for (const [k, least] of Object.entries(NEW.language)) if (kinds[k] < least) bad.push(`${at}: a language lesson has at least ${least} ${k} step${least === 1 ? '' : 's'} (this one has ${kinds[k]})`);
    } else if (!(kinds.lab + kinds.solve + kinds.write + kinds.slate + (room ? 0 : spoken))) {
      bad.push(`${at}: a lesson has at least one activity — a lab, a problem (solve) or ${room?.computing ? 'an exercise (code)' : "a writing exercise (code, kind 'write')"}`);
    }
  }
  return kinds;
}

// The final test: ten questions on the whole class — twenty once it has all
// four units (the first ten on the first unit, ten more on the three after it).
export function checkExam(exam, classId, bad, want = NEW.exam.questions) {
  const where = `${classId} EXAM`;
  const E = NEW.exam;
  if (!Array.isArray(exam)) return bad.push(`${where}: must be a list of ${want} questions`);
  if (exam.length !== want) bad.push(`${where}: the final test has ${want} questions${want === E.full ? ' once a class has all four units (ten on the first, ten more on the three after it)' : ''} (this one has ${exam.length})`);
  const needPlaces = exam.length >= E.full ? E.fullPlaces : E.places;
  const asked = new Map();
  const places = new Set();
  exam.forEach((q, i) => {
    const at = `${where} question ${i + 1}`;
    if (!isObj(q)) return bad.push(`${at}: must be an object`);
    onlyKeys(bad, at, 'a question', q, ['ask', 'replies', 'right', 'why']);
    checkQuestion(q, at, 'the question', bad, { ask: E.ask, replies: [E.replies, E.replies], reply: E.reply, why: E.why });
    for (const r of Array.isArray(q.replies) ? q.replies : []) if (isText(r) && BY_PLACE.test(r)) bad.push(`${at}: no reply may be "${clip(r)}" — a test's replies are shuffled`);
    if (isText(q.ask)) {
      const key = q.ask.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
      if (asked.has(key)) bad.push(`${at}: asks the same as question ${asked.get(key)}`);
      else asked.set(key, i + 1);
    }
    if (Number.isInteger(q.right) && q.right >= 0 && q.right < E.replies) places.add(q.right);
  });
  if (exam.length >= E.places && places.size < needPlaces) {
    bad.push(`${where}: the right answers stand in only ${some(places.size, 'place')} of the four (${[...places].sort().map((p) => p + 1).join(', ') || 'none'}) — spread them over at least ${needPlaces}`);
  }
}

// One class judged. → { bad: [problem], counts }
//   file  { id, lessons, exam, old }   old: one of the first 26, in the shape they were written in
//   room  what the catalogue says of its room — { lang, lab, stations, computing } — or null
// counts: { lessons, exercises, writing, labs, problems, spoken, exam } (exam: its questions, or null for none)
export function checkClass(file, room = null) {
  const { id, lessons, exam, old = false } = file;
  const bad = [];
  const counts = { lessons: lessons.length, exercises: 0, writing: 0, labs: 0, problems: 0, spoken: 0, exam: Array.isArray(exam) ? exam.length : null, short: false };
  const withLab = [];
  // the first unit: four lessons (one of the first 26 classes: as many as it was written with)
  const first = old ? firstLength(id) : NEW.lessons;
  lessons.forEach((l, i) => {
    const kinds = old && i < first ? checkLesson(l, id, i + 1, bad) : checkNewLesson(l, id, i + 1, room, bad);
    counts.exercises += kinds.code ?? 0;
    counts.writing += kinds.write ?? 0;
    counts.labs += kinds.lab ?? 0;
    counts.problems += kinds.solve ?? 0;
    counts.spoken += LANGUAGE_STEPS.reduce((sum, k) => sum + (kinds[k] ?? 0), 0);
    if (kinds.lab) withLab.push(i + 1);
  });
  // the units: the first, then up to three more of four lessons each
  const later = lessons.length - first;
  const units = 1 + Math.max(0, later) / NEW.lessons;
  const fullCount = first + NEW.full - NEW.lessons;
  if (later < 0 || later % NEW.lessons || units > NEW.full / NEW.lessons) {
    bad.push(`${id}: a class is written in units — its first ${first} lessons, then up to three more units of ${NEW.lessons} (${first}, ${first + 4}, ${first + 8} or ${fullCount} lessons; this file has ${lessons.length})`);
  } else counts.short = lessons.length < fullCount;
  const titles = new Map();
  lessons.forEach((l, i) => {
    if (!isText(l?.title)) return;
    const key = l.title.trim().toLowerCase();
    if (titles.has(key)) bad.push(`${id}: lessons ${titles.get(key)} and ${i + 1} share a title ("${clip(l.title)}")`);
    else titles.set(key, i + 1);
  });
  if (room?.lab) {
    const inFirst = withLab.filter((n) => n <= first);
    if (inFirst.length < NEW.labLessons) bad.push(`${id}: a class taught in a lab room has a lab in at least ${NEW.labLessons} of its first ${first} lessons (${inFirst.length ? `only lesson ${inFirst.join(', ')} has one` : 'none has one'})`);
    for (let u = first; u < lessons.length; u += NEW.lessons) {
      if (!withLab.some((n) => n > u && n <= u + NEW.lessons)) bad.push(`${id}: a class taught in a lab room has a lab in every later unit too — lessons ${u + 1}–${u + NEW.lessons} have none`);
    }
  }
  const wantExam = lessons.length >= fullCount ? NEW.exam.full : NEW.exam.questions;
  if (old) {
    // One of the first 26 has an EXAM of its own (since 2026-12-14, at the owner's word: "they have to be
    // separate questions so they don't cheat on the test"): held to a final test's rules, and no question of
    // it may ask what a quick check of its lessons asks — the checks are what homework, practice tests and a
    // tutor's quiz are dealt from, so the test must be questions none of them can show him.
    if (exam === undefined || exam === null) bad.push(`${id}: a class file exports EXAM, its final test (${wantExam} questions) — separate questions from its lessons' checks`);
    else {
      checkExam(exam, id, bad, wantExam);
      const plain = (t) => String(t ?? '').toLowerCase().normalize('NFKD').replace(/[^\p{L}\p{N} ]/gu, '').replace(/\s+/g, ' ').trim();
      const checks = new Set();
      for (const l of lessons) for (const s of l?.steps ?? []) if (s?.check) checks.add(plain(s.check.ask));
      if (Array.isArray(exam)) exam.forEach((q, i) => { if (checks.has(plain(q?.ask))) bad.push(`${id} EXAM question ${i + 1}: asks what a quick check of its lessons asks ("${clip(q.ask)}") — the final test's questions are its own`); });
    }
    return { bad, counts };
  }
  if (exam === undefined || exam === null) bad.push(`${id}: a class file exports EXAM, its final test (${wantExam} questions)`);
  else checkExam(exam, id, bad, wantExam);
  return { bad, counts };
}

// ---------- the run ----------

// A class file read and judged: → { id, bad, notes, counts, lessons: n | null }
// roomOf(id) → the room as the catalogue has it, or null; `inCatalogue` false: there is no catalogue to ask.
// full: a class short of its four units is a problem (true), a note (false) or nothing said (null: the fixtures, one unit each)
async function judgeFile(id, dir, roomOf, inCatalogue = true, full = false) {
  const out = { id, bad: [], notes: [], counts: null, lessons: null };
  if (!CLASS_ID.test(id)) {
    out.bad.push(`${id}: not a class's file name (a class id is letters then a number: math201.js)`);
    return out;
  }
  const r = await readClassFile(id, dir);
  if (r.error) {
    out.bad.push(`${id}: ${r.error}`);
    return out;
  }
  const first = FIRST_CLASSES.has(id);
  const old = first && r.mod.LESSONS === undefined;
  let lessons = r.lessons;
  if (old) {
    lessons = r.mod[id.toUpperCase()];
    if (!Array.isArray(lessons) || !lessons.length) {
      out.bad.push(`${id}: the file must export ${id.toUpperCase()} as a non-empty array of lessons`);
      return out;
    }
  } else {
    if (r.mod.LESSONS === undefined) out.bad.push(`${id}: a class file exports LESSONS (its lessons) and EXAM (its final test) — only the first 26 classes export their own name`);
    if (!Array.isArray(lessons) || !lessons.length) {
      out.bad.push(`${id}: LESSONS must be a non-empty array of lessons`);
      return out;
    }
  }
  const room = roomOf(id);
  if (!room && inCatalogue) out.notes.push(`${id}: not in the catalogue (yet) — judged by the rules that need no room (a language's steps, a lab room's labs, a lab's station and code on the slate are not held to it)`);
  out.lessons = lessons.length;
  try {
    const judged = checkClass({ id, lessons, exam: r.mod.EXAM, old }, room);
    out.bad.push(...judged.bad);
    out.counts = judged.counts;
    if (judged.counts.short && full !== null) {
      const units = 1 + (lessons.length - (old ? firstLength(id) : NEW.lessons)) / NEW.lessons;
      (full ? out.bad : out.notes).push(`${id}: ${units} of its four units written (${lessons.length} lessons) — THE FOUR UNITS in src/school/lessons/index.js`);
    }
  } catch (e) {
    // (a file so far from the shape that the checks themselves fell over)
    out.bad.push(`${id}: could not be judged — ${String(e?.message ?? e).split('\n')[0]}`);
  }
  return out;
}

// a class's line: "math201: 4 lessons · exam 10 · 1 lab · 3 problems — ok"
function tell(j) {
  const c = j.counts;
  const parts = [];
  if (c) {
    parts.push(some(c.lessons, 'lesson'));
    if (c.exam !== null) parts.push(`exam ${c.exam}`);
    if (c.exercises) parts.push(`${some(c.exercises, 'exercise')}${c.writing ? ` (${c.writing} writing)` : ''}`);
    if (c.labs) parts.push(some(c.labs, 'lab'));
    if (c.problems) parts.push(some(c.problems, 'problem'));
    if (c.spoken) parts.push(some(c.spoken, 'language step'));
  }
  return `${j.id}: ${parts.join(' · ') || 'not read'} — ${j.bad.length ? some(j.bad.length, 'PROBLEM') : 'ok'}`;
}

// the catalogue's word on a class's room (the catalogue is read as it stands today: a field it lacks is none)
async function readCatalogue() {
  try {
    const cat = await import('../src/school/catalogue.js');
    return {
      roomOf(id) {
        const c = cat.classById(id);
        if (!c) return null;
        const r = cat.ROOMS?.[c.room] ?? {};
        return { lang: r.lang ?? null, lab: r.lab ?? null, stations: Array.isArray(r.stations) && r.stations.length ? r.stations.length : 1, computing: c.campus === COMPUTING_CAMPUS };
      },
    };
  } catch (e) {
    return { failed: String(e?.message ?? e).split('\n')[0], roomOf: () => null };
  }
}

async function main(args) {
  const flags = args.filter((a) => a.startsWith('-'));
  const unknown = flags.filter((f) => !['--quiet', '-q', '--fixtures', '--full'].includes(f));
  if (unknown.length) {
    console.log(`lessons-check does not know ${unknown.join(', ')}. It takes class ids (cs101 math201), --quiet, --full and --fixtures.`);
    process.exitCode = 1;
    return;
  }
  if (flags.includes('--fixtures')) return proveOnFixtures();
  const quiet = flags.includes('--quiet') || flags.includes('-q');
  // a class by its id — or by its code ("MATH201") or its file's path, which mean the same
  const named = args.filter((a) => !a.startsWith('-')).map((a) => a.replace(/^.*[\\/]/, '').replace(/\.js$/, '').toLowerCase());
  const everything = !named.length;
  const ids = everything ? classFiles() : [...new Set(named)];

  const bad = [];
  const notes = [];
  const cat = await readCatalogue();
  if (cat.failed) (everything ? bad : notes).push(`the catalogue will not load (${cat.failed}) — every class was judged by the rules that need no room`);

  const full = flags.includes('--full');
  const judged = await Promise.all(ids.map((id) => judgeFile(id, undefined, cat.roomOf, !cat.failed, full)));
  const total = { classes: 0, lessons: 0, exercises: 0, writing: 0, labs: 0, problems: 0, spoken: 0, exams: 0 };
  const onShelf = {};
  let failing = 0;
  for (const j of judged) {
    if (j.bad.length) failing++;
    if (!quiet || j.bad.length || j.notes.length) console.log(tell(j));
    bad.push(...j.bad);
    notes.push(...j.notes);
    if (j.lessons) onShelf[j.id] = j.lessons;
    if (!j.counts) continue;
    total.classes++;
    for (const k of ['lessons', 'exercises', 'writing', 'labs', 'problems', 'spoken']) total[k] += j.counts[k];
    if (j.counts.exam !== null) total.exams++;
  }

  // the manifest: it must say what the folder holds
  const manifest = readManifest();
  if (everything) {
    const drift = manifest ? manifestDrift(manifest, onShelf) : ['there is no manifest (src/school/lessons/manifest.js)'];
    for (const d of drift) bad.push(`the manifest is stale — ${d}: run node scripts/lessons-sync.mjs`);
    // and the game's own loader must find what was judged (it reads the manifest, then the files)
    if (!drift.length) await readBack(onShelf, bad, notes);
  } else {
    for (const id of Object.keys(onShelf)) {
      if (manifest?.[id] !== onShelf[id]) notes.push(`${id}: the manifest ${manifest?.[id] === undefined ? 'does not list it' : `says ${some(manifest[id], 'lesson')}`}, the file has ${onShelf[id]} — run node scripts/lessons-sync.mjs before the game can load it`);
    }
  }

  if (notes.length) {
    console.log(`\n${some(notes.length, 'note')}:`);
    for (const n of notes) console.log(' ~ ' + n);
  }
  const sum = `${some(total.classes, 'class', 'classes')}, ${some(total.lessons, 'lesson')}, ${some(total.exercises, 'exercise')}${total.writing ? ` (${total.writing} of them writing)` : ''}`;
  const more = [total.labs && some(total.labs, 'lab'), total.problems && some(total.problems, 'problem'), total.spoken && some(total.spoken, 'language step'), total.exams && some(total.exams, 'final test')].filter(Boolean);
  const tally = more.length ? `${sum}, ${more.join(', ')}` : sum;
  if (bad.length) {
    console.log(`\n${bad.length} problem(s):`);
    for (const b of bad) console.log(' - ' + b);
    console.log(`\nFAILED: ${some(bad.length, 'problem')}${failing ? ` in ${failing} of ${some(ids.length, 'class', 'classes')}` : ''} (${tally})`);
    process.exitCode = 1;
  } else {
    console.log(`\nall good: ${tally}`);
  }
}

// Every class read back through the game's loader: it must hold as many lessons
// as were judged, and a pool of test questions big enough to draw a test from.
async function readBack(onShelf, bad, notes) {
  let loader;
  try {
    loader = await import('../src/school/lessonLoader.js');
  } catch (e) {
    bad.push(`the loader will not load (src/school/lessonLoader.js) — ${String(e?.message ?? e).split('\n')[0]}`);
    return;
  }
  const asked = CONFIG.school?.test?.questions ?? 0;
  await Promise.all(Object.keys(onShelf).map((id) => loader.loadLessons(id)));
  for (const [id, n] of Object.entries(onShelf)) {
    const got = loader.lessonsOf(id).length;
    if (got !== n) bad.push(`${id}: the game's loader reads ${some(got, 'lesson')} from its file, the checker ${n} — lessonLoader.js and lessons-sync.mjs read a file by different rules (their lessonsIn)`);
    const pool = loader.examOf(id).length;
    if (pool < asked) notes.push(`${id}: its final test draws ${asked} questions (CONFIG.school.test) and its pool holds ${pool} — it has no EXAM of its own, and its lessons ask only ${some(pool, 'quick question')}`);
  }
}

// ---------- the checker proved on its fixtures (--fixtures) ----------
//
// scripts/fixtures/lessons/ holds one sound class file — every new kind of
// step, and a final test — and things broken on purpose: a few broken files,
// and a list of that sound class with one thing wrong at a time. The sound
// ones must pass with nothing said of them; each broken one must be refused,
// and for ITS reason: every problem found must be one of those it names.
// It holds, too, a list of typed answers and whether each is right
// (answers.js), for the judge the checker proves every problem and
// translation with — src/school/answercheck.js, the classroom's own.
async function proveOnFixtures() {
  const { FILES, CASES, build } = await import(pathToFileURL(`${FIXTURES_DIR}index.js`).href);
  let fails = 0;
  const say = (ok, name, extra = '') => {
    if (!ok) fails++;
    console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}${extra ? ` — ${extra}` : ''}`);
  };
  const stationsOf = (room) => (room ? { lang: room.lang ?? null, lab: room.lab ?? null, stations: room.stations?.length || 1, computing: !!room.computing } : null);
  // refused, and for its own reason
  const refused = (name, problems, wants, also = []) => {
    const hit = problems.find((p) => p.includes(wants));
    const stray = problems.filter((p) => ![wants, ...also].some((w) => p.includes(w)));
    if (!hit) return say(false, `refused: ${name}`, problems.length ? `refused, but not for "${wants}": ${problems.slice(0, 3).join(' | ')}` : 'it PASSED');
    if (stray.length) return say(false, `refused: ${name}`, `…and for other reasons too: ${stray.slice(0, 3).join(' | ')}`);
    return say(true, `refused: ${name}`, clip(hit, 130));
  };

  // the files, read from the folder as the real ones are
  for (const f of FILES) {
    const j = await judgeFile(f.id, FIXTURES_DIR, () => stationsOf(f.room), f.room !== undefined, null);
    if (f.wants) refused(`${f.id}.js, ${f.about}`, j.bad, f.wants, f.also);
    else {
      // (a sound file is passed with nothing said of it — but for the note a fixture is there to raise)
      const noted = f.notes ? j.notes.length === 1 && j.notes[0].includes(f.notes) : !j.notes.length;
      say(!j.bad.length && noted, `passes: ${f.id}.js, ${f.about}`, j.bad.length || !noted ? [...j.bad, ...j.notes].slice(0, 4).join(' | ') || 'the note it should raise was not raised' : `${tell(j)}${f.notes ? `, with its note (“${f.notes}”)` : ''}`);
    }
  }
  // the sound class with one thing changed at a time
  for (const c of CASES) {
    const made = build(c);
    const { bad } = checkClass({ id: made.id, lessons: made.lessons, exam: made.exam }, stationsOf(made.room));
    if (c.wants) refused(c.about, bad, c.wants, c.also);
    else say(!bad.length, `passes: ${c.about}`, bad.slice(0, 4).join(' | '));
  }
  // the judge of a typed answer, on answers written out by hand
  const { SOLVED, TRANSLATED } = await import(pathToFileURL(`${FIXTURES_DIR}answers.js`).href);
  const misjudged = [
    ...SOLVED.filter(([typed, q, right]) => rightAnswer(typed, q) !== right).map(([typed, q, right]) => `"${typed}" for ${show(q.answer)} should be ${right ? 'right' : 'wrong'}`),
    ...TRANSLATED.filter(([typed, q, right]) => rightTranslation(typed, q) !== right).map(([typed, q, right]) => `"${typed}" for "${q.accept[0]}" should be ${right ? 'right' : 'wrong'}`),
  ];
  say(!misjudged.length, `the judge of a typed answer (src/school/answercheck.js): ${SOLVED.length} answers to problems, ${TRANSLATED.length} translations`, misjudged.slice(0, 6).join(' | '));

  const refusals = FILES.filter((f) => f.wants).length + CASES.filter((c) => c.wants).length;
  console.log(fails ? `\n${fails} FAILED` : `\nthe checker judges its fixtures as it should: ${FILES.length + CASES.length - refusals} pass, ${refusals} refused, each for its own reason — and the judge marks ${SOLVED.length + TRANSLATED.length} typed answers rightly`);
  if (fails) process.exitCode = 1;
}

// run as a script (not when imported by a bench)
const asScript = (() => {
  try {
    return !!process.argv[1] && realpathSync(process.argv[1]) === realpathSync(fileURLToPath(import.meta.url));
  } catch {
    return false;
  }
})();
if (asScript) await main(process.argv.slice(2));
