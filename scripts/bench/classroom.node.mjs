// The classroom's judges and reckonings, in plain node (RUNTIME §2.7): the
// answers of a problem (numbers, tolerance, units, accepted spellings), of a
// translation (accents, punctuation, romanization), of a phrase heard by the
// microphone; the final test's draw (8 of 10, no repeats, the replies
// shuffled and the right one followed); the pass mark scaled to a small pool;
// and what "finished" means (every lesson heard AND the test passed) — the
// very files the classroom and scripts/lessons-check.mjs use.
//
//   node scripts/bench/classroom.node.mjs
import { rightAnswer, rightTranslation, heardClose, editDistance } from '../../src/school/answercheck.js';
import { drawTest, passMarkFor, finishedClass, classProgress } from '../../src/school/progress.js';
import { lessonIds } from '../../src/school/lessonLoader.js';
import { CONFIG } from '../../src/state/config.js';
import { judgeItem, drawPractice, practicePool, homeworkSet } from '../../src/school/homework.js';

let failed = 0;
let passed = 0;
const ok = (cond, what) => {
  if (cond) passed++;
  else {
    failed++;
    console.log('FAIL', what);
  }
};

// ---------- a problem ----------
{
  const seven = { answer: 7, accept: ['siete'], unit: 'dollars' };
  ok(rightAnswer('7', seven), '7 is 7');
  ok(rightAnswer(' 7 ', seven), 'spaces do not count');
  ok(rightAnswer('$7', seven), 'a dollar sign does not count');
  ok(rightAnswer('7 dollars', seven), 'the unit typed after is taken off');
  ok(rightAnswer('7 dollar', seven), 'the unit in the singular too');
  ok(rightAnswer('Siete', seven), 'an accepted spelling, any case');
  ok(!rightAnswer('7.01', seven), 'a whole number under 1000 must be exact');
  ok(!rightAnswer('8', seven), '8 is not 7');
  ok(!rightAnswer('', seven), 'nothing typed is not right');
  ok(!rightAnswer('seven', seven), 'a spelling not accepted is not right');
  const dose = { answer: 12.5, unit: 'mL' };
  ok(rightAnswer('12.5 mL', dose), '12.5 mL');
  ok(rightAnswer('12.55', dose), 'within half a percent');
  ok(!rightAnswer('12.7', dose), 'outside half a percent');
  ok(rightAnswer('25/2', dose), 'a fraction is a number');
  const pi = { answer: 3.14, tolerance: 0.01 };
  ok(rightAnswer('3.1416', pi), 'within its own tolerance');
  ok(!rightAnswer('3.16', pi), 'outside its own tolerance');
  const big = { answer: 125000 };
  ok(rightAnswer('125,000', big), 'commas do not count');
  ok(rightAnswer('$125,400', big), 'a large number within half a percent');
  const word = { answer: 'dos', accept: ['2'] };
  ok(rightAnswer('DOS', word), 'a word answer, any case');
  ok(rightAnswer('2', word), 'a number among accept');
  ok(!rightAnswer('do', word), 'a string answer is exact');
  const bits = { answer: '0101' };
  ok(rightAnswer('0101', bits) && !rightAnswer('101', bits), 'a string answer keeps its zeros');
}

// ---------- a translation ----------
{
  const es = { accept: ['¿Cómo te llamas?', 'Cómo se llama usted'] };
  ok(rightTranslation('como te llamas', es), 'no accents, no marks, no case');
  ok(rightTranslation('¿CÓMO   te llamas?', es), 'doubled spaces and marks');
  ok(rightTranslation('como se llama usted.', es), 'the second accepted');
  ok(!rightTranslation('como te llama', es), 'a different word is wrong');
  ok(!rightTranslation('', es), 'nothing typed is wrong');
  const strict = { accept: ['él'], lenient: false };
  ok(rightTranslation('él', strict) && !rightTranslation('el', strict), 'lenient: false keeps the accent');
  const de = { accept: ['Die Straße'] };
  ok(rightTranslation('die strasse', de), 'ß as ss');
  const fr = { accept: ['Le cœur'] };
  ok(rightTranslation('le coeur', fr), 'œ as oe');
  const ja = { accept: ['こんにちは', "kon'nichiwa", 'konnichiwa'] };
  ok(rightTranslation('こんにちは', ja), 'kana as written');
  ok(rightTranslation('kon-nichi-wa', ja), 'a romanization with hyphens');
  ok(rightTranslation('Konnichi wa', ja), 'a romanization with a space');
  ok(rightTranslation('kon’nichiwa', ja), 'a curly apostrophe');
  ok(!rightTranslation('konbanwa', ja), 'another word is wrong');
  const ru = { accept: ['Спасибо', 'spasibo'] };
  ok(rightTranslation('спасибо!', ru) && rightTranslation('Spasibo', ru), 'Cyrillic and its romanization');
}

// ---------- a phrase heard ----------
{
  ok(editDistance('kitten', 'sitting') === 3, 'the edit distance');
  ok(heardClose('Buenos días', 'Buenos días'), 'heard exactly');
  ok(heardClose('buenos dias señor', 'Buenos días'), 'heard with more words around it');
  ok(heardClose('buenos dia', 'Buenos días'), 'heard nearly (one letter)');
  ok(!heardClose('hola', 'Buenos días'), 'another phrase is not close');
  ok(!heardClose('', 'Buenos días'), 'nothing heard is not close');
  ok(heardClose('こんにちは', 'こんにちは'), 'kana heard');
  ok(heardClose('こん にちは', 'こんにちは'), 'kana heard with a space in it');
  ok(heardClose('Спасибо', 'спасибо'), 'Cyrillic heard');
}

// ---------- the final test's draw ----------
{
  const T = CONFIG.school?.test ?? { questions: 12, pass: 9 };
  ok(T.questions === 12 && T.pass === 9, `the config's test is 12 questions, 9 to pass (${T.questions}, ${T.pass})`);
  ok(passMarkFor(12) === 9, 'pass 9 of 12');
  ok(passMarkFor(10) === 8, 'pass 8 of 10 (a class still at its first unit: a pool of ten)');
  ok(passMarkFor(8) === 6, 'pass 6 of 8');
  ok(passMarkFor(7) === 6, 'pass 6 of 7 (a pool of 7: the share kept, rounded up)');
  ok(passMarkFor(4) === 3, 'pass 3 of 4');
  ok(passMarkFor(0) === 0, 'nothing of nothing');
  const pool = Array.from({ length: 20 }, (_, i) => ({ ask: `Q${i}`, replies: [`a${i}`, `b${i}`, `c${i}`, `d${i}`], right: i % 4, why: `because ${i}` }));
  let seed = 7;
  const rng = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const seen = new Set();
  let order = 0;
  for (let k = 0; k < 200; k++) {
    const t = drawTest(pool, { rng });
    ok(t.of === 12 && t.items.length === 12 && t.pass === 9, 'twelve drawn of twenty, nine to pass');
    const from = t.items.map((q) => q.from);
    ok(new Set(from).size === 12, 'no question twice');
    for (const q of t.items) {
      const src = pool[q.from];
      ok(q.ask === src.ask, 'the question is the pool’s');
      ok(q.replies.length === 4 && new Set(q.replies).size === 4 && q.replies.every((r) => src.replies.includes(r)), 'its replies, all of them, once');
      ok(q.replies[q.right] === src.replies[src.right], 'the right reply followed through the shuffle');
      ok(q.why === src.why, 'its why kept');
      if (q.replies[0] !== src.replies[0]) order++;
      seen.add(q.from);
    }
  }
  ok(seen.size === 20, 'every question of the pool drawn at one time or another');
  ok(order > 400, 'the replies shuffled (not always in the written order)');
  const small = drawTest(pool.slice(0, 7), { rng });
  ok(small.of === 7 && small.pass === 6, 'a pool of seven: seven drawn, six to pass');
  ok(drawTest([], { rng }).of === 0, 'an empty pool: no test');
}

// ---------- finished: every lesson heard AND the test passed ----------
{
  const id = 'cs101';
  const ids = lessonIds(id);
  ok(ids.length > 0, `${id} has lessons in the manifest (${ids.length})`);
  const all = Object.fromEntries(ids.map((l) => [l, '2026-12-03']));
  const some = Object.fromEntries(ids.slice(0, 1).map((l) => [l, '2026-12-03']));
  ok(!finishedClass(null, id), 'no school: not finished');
  ok(!finishedClass({ done: all }, id), 'every lesson heard, no test: not finished');
  ok(!finishedClass({ done: all, tests: { [id]: { best: 5, of: 8, tries: 1 } } }, id), 'every lesson heard, the test failed: not finished');
  ok(!finishedClass({ done: some, tests: { [id]: { passed: '2026-12-03', best: 8, of: 8, tries: 1 } } }, id), 'the test passed, a lesson unheard: not finished');
  ok(finishedClass({ done: all, tests: { [id]: { passed: '2026-12-03', best: 7, of: 8, tries: 2 } } }, id), 'every lesson heard and the test passed: finished');
  ok(!finishedClass({ done: {}, tests: { nope999: { passed: '2026-12-03' } } }, 'nope999'), 'a class with no lessons is never finished');
  ok(classProgress({ done: all }, id).word === `${ids.length} of ${ids.length} · test not yet taken`, 'the word: test not yet taken');
  ok(classProgress({ done: all, tests: { [id]: { best: 5, of: 8, tries: 1 } } }, id).word === `${ids.length} of ${ids.length} · test not passed yet (best 5 of 8)`, 'the word: not passed yet');
  ok(classProgress({ done: all, tests: { [id]: { passed: 'x', best: 8, of: 8, tries: 1 } } }, id).word === 'finished ✓', 'the word: finished');
  ok(classProgress({ done: some, tests: { [id]: { passed: 'x', best: 8, of: 8, tries: 1 } } }, id).word === `1 of ${ids.length} · test passed`, 'the word: test passed, lessons to go');
  ok(classProgress({}, 'nope999').word === 'lessons still being written', 'the word: no lessons yet');
}

// ---------- the in-game homework judged by the same judges; a practice test drawn as the real one ----------
// (the whole corpus is scripts/bench/homework.node.mjs's: here, that the homework's judge IS the classroom's)
{
  const solve = { answer: 7, accept: ['siete'], unit: 'dollars' };
  const it = { kind: 'solve', solve, unit: 'dollars' };
  for (const typed of ['7', '$7', '7 dollars', 'Siete', '7.01', '8', '', 'seven']) ok(judgeItem(it, typed).ok === rightAnswer(typed, solve), `a homework problem is judged as the classroom judges it ("${typed}")`);
  const tr = { accept: ['¿Cómo te llamas?', 'Cómo se llama usted'] };
  const ti = { kind: 'translate', translate: tr, solution: tr.accept[0] };
  for (const typed of ['como te llamas', 'como te llama', '', 'COMO SE LLAMA USTED.']) ok(judgeItem(ti, typed).ok === rightTranslation(typed, tr), `a homework translation is judged as the classroom judges it ("${typed}")`);
  const P = CONFIG.school?.practice ?? { questions: 12 };
  ok(P.questions === CONFIG.school.test.questions, `a practice test is as long as the real one (${P.questions})`);
  const pool = Array.from({ length: 20 }, (_, i) => ({ ask: `Q${i}`, replies: [`a${i}`, `b${i}`, `c${i}`], right: i % 3, why: `w${i}`, from: `x101-${(i % 4) + 1}`, id: `c:x101-${(i % 4) + 1}:${i}`, source: 'check' }));
  let seed = 11;
  const rng = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (let k = 0; k < 50; k++) {
    const d = drawPractice(pool, { rng });
    ok(d.of === P.questions && d.pass === passMarkFor(P.questions), 'a practice test: twelve, nine to pass');
    ok(d.items.every((q) => q.replies[q.right] === pool[q.from].replies[pool[q.from].right] && q.lesson === pool[q.from].from && q.id === pool[q.from].id), 'its right reply followed, its lesson and id kept');
  }
  const lessons = [{ id: 'x101-1', steps: [{ check: { ask: 'Kept back?', replies: ['y', 'n'], right: 0, why: 'w' } }, { check: { ask: 'Taught', replies: ['y', 'n'], right: 0, why: 'w' } }], words: [] }];
  const exam = [{ ask: 'Kept back?', replies: ['a', 'b', 'c', 'd'], right: 0, why: '' }, { ask: 'Unseen', replies: ['a', 'b', 'c', 'd'], right: 0, why: '' }];
  ok(practicePool('x101', { lessons, heard: ['x101-1'], exam }).map((q) => q.ask).join() === 'Taught', 'a question the final test asks is never practiced');
  ok(practicePool('x101', { lessons, heard: ['x101-1'], exam: [{ ask: 'Taught' }, { ask: 'Kept back?' }] }).length === 2, '…where the test is only the lessons’ own checks, nothing is kept back');
  ok(homeworkSet('x101-1', { lessons, heard: ['x101-1'], exam }).items.every((q) => q.ask !== 'Kept back?'), 'nor in a homework set');
}

console.log(failed ? `${failed} FAILED, ${passed} passed` : `classroom judges and reckonings: all good (${passed} checks)`);
process.exit(failed ? 1 : 0);
