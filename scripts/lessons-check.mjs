// Checks the lessons (src/school/lessons/): the shape of every lesson and step,
// the lengths the classroom can show, and every JavaScript exercise run for
// real — its solution must pass all of its tests and its starter must not.
//   node scripts/lessons-check.mjs            every class file that exists
//   node scripts/lessons-check.mjs cs101 cs201
// Exits 1 on any problem, listing each. Web exercises' tests need a page to
// run in: here only their shape is checked (the slate itself runs them).
// Writing exercises (kind 'write', the writing desk) are judged by the desk's
// own file, src/school/writecheck.js: each test's shape is checked, the
// model answer must pass every test, and the starter must not pass them all.
//
// runJs() below is the same judgment the slate makes (src/school/runner.js):
// the code is run once with console.log caught, then each `run` expression is
// evaluated in the code's own scope. Keep the two in step.
//
// Imported (the slate's bench does, for runJs; the writer's for
// checkExercise), it checks nothing by itself: only run as a script.
import { existsSync, realpathSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import vm from 'node:vm';
import { CLASSES } from '../src/school/catalogue.js';
import { judgeWriting, writeTestProblems } from '../src/school/writecheck.js';

const root = fileURLToPath(new URL('..', import.meta.url));
const wanted = process.argv.slice(2);
const ids = wanted.length ? wanted : CLASSES.map((c) => c.id);

const STEP_KEYS = ['say', 'note', 'check', 'explain', 'code', 'pause'];
const MAX_SAY = 150;
const MAX_DEED = 80;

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

function checkBoard(b, where, bad) {
  if (!b || typeof b !== 'object') return bad.push(`${where}: board is not an object`);
  if (!b.title) bad.push(`${where}: board has no title`);
  if (b.lines && (!Array.isArray(b.lines) || b.lines.length > 5)) bad.push(`${where}: board lines must be an array of at most 5`);
  for (const l of b.lines ?? []) if (l.length > 70) bad.push(`${where}: board line over 70 letters: "${l}"`);
  if (b.code) {
    const rows = b.code.split('\n');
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
    if (k === 'code') checkExercise(s.code, where, bad);
  });
  if (!(l.steps ?? []).length) bad.push(`${at}: no steps`);
  if (!(l.steps ?? [])[0]?.board) bad.push(`${at}: the first step should write the board (the lesson's title slide)`);
  return kinds;
}

async function main() {
  const bad = [];
  let lessons = 0;
  let exercises = 0;
  let writing = 0;
  for (const id of ids) {
    const file = `${root}src/school/lessons/${id}.js`;
    if (!existsSync(file)) {
      if (wanted.length) bad.push(`${id}: no file ${file}`);
      continue;
    }
    const mod = await import(pathToFileURL(file).href);
    const list = mod[id.toUpperCase()];
    if (!Array.isArray(list) || !list.length) {
      bad.push(`${id}: the file must export ${id.toUpperCase()} as a non-empty array of lessons`);
      continue;
    }
    const meant = CLASSES.find((c) => c.id === id)?.lessons;
    if (meant !== undefined && meant !== list.length) bad.push(`${id}: the catalogue says ${meant} lessons, the file has ${list.length}`);
    list.forEach((l, i) => {
      const kinds = checkLesson(l, id, i + 1, bad);
      lessons++;
      exercises += kinds.code ?? 0;
      writing += (l.steps ?? []).filter((s) => s.code?.kind === 'write').length;
    });
    console.log(`${id}: ${list.length} lessons`);
  }
  if (bad.length) {
    console.log(`\n${bad.length} problem(s):`);
    for (const b of bad) console.log(' - ' + b);
    process.exitCode = 1;
  } else {
    console.log(`\nall good: ${lessons} lessons, ${exercises} exercises${writing ? ` (${writing} of them writing)` : ''}`);
  }
}

// run as a script (not when imported by a bench)
const asScript = (() => {
  try {
    return !!process.argv[1] && realpathSync(process.argv[1]) === realpathSync(fileURLToPath(import.meta.url));
  } catch {
    return false;
  }
})();
if (asScript) await main();
