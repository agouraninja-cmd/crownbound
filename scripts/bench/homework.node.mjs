// In-game homework and the practice test, over the whole corpus, in plain node (The Tutors and
// the Quiet Rooms, 2026-12-13): every lesson of every class (589 classes, 9,451 lessons) dealt
// its set by src/school/homework.js, and every set held to its rules —
//   · CONFIG.school.homework.items items, every lesson, every try; ids unique in a set, steady
//     from one deal to the next, and untouched when a lesson's steps are reordered (a hash of the
//     words, never a step's place); the recipe (two of the lesson's own picks, a typed one where
//     the lesson has one, a word, one from an earlier lesson heard)
//   · THE FINAL TEST KEPT BACK: no item asks what the class's EXAM asks (the file's own EXAM, read
//     here directly — not through the guard under test); the first 26 classes (no EXAM: their
//     test is their checks) keep nothing back
//   · lessonItems handed only the exam (no lessons) the same as with the class's lessons (the first 26's checks kept)
//   · every judge: each pick's right reply judged right and every other wrong; each typed item's
//     own answer (a problem's, a translation's as the book prints it) judged right, and '' and '0'
//     not (unless 0 is the answer); every word's four meanings different
//   · every line within its box (the asks, the replies, the whys, a lab's context, the end-of-lesson line)
//   · a practice test: a pool of 12 at least once a class's lessons are all heard, never an EXAM
//     ask, its draw following the right reply and carrying each question's lesson; the lessons
//     most missed, worst first
//   node scripts/bench/homework.node.mjs [class…]       exits 1 on any failure
import { pathToFileURL } from 'node:url';

const W = new URL('../../src', import.meta.url).href;
const store = new Map();
globalThis.localStorage = { getItem: (k) => (store.has(k) ? store.get(k) : null), setItem: (k, v) => store.set(k, String(v)), removeItem: (k) => store.delete(k), clear: () => store.clear() };

const started = Date.now();
const { CONFIG } = await import(`${W}/state/config.js`);
const { CLASSES } = await import(`${W}/school/catalogue.js`);
const { loadAll, lessonsOf, examOf, lessonCount } = await import(`${W}/school/lessons/index.js`);
const H = await import(`${W}/school/homework.js`);
const { rightAnswer } = await import(`${W}/school/answercheck.js`);

let fails = 0;
const bad = new Map(); // what failed → examples
const fault = (what, example) => {
  fails++;
  const list = bad.get(what) ?? [];
  if (list.length < 4) list.push(example);
  bad.set(what, list);
};
const ok = (name, cond, extra = '') => {
  if (!cond) fails++;
  console.log(`${cond ? 'ok  ' : 'FAIL'} ${name}${extra ? ` — ${extra}` : ''}`);
};

const want = process.argv.slice(2);
const classes = CLASSES.filter((c) => lessonCount(c.id) > 0 && (!want.length || want.includes(c.id)));
await loadAll(classes.map((c) => c.id));
const loadedAt = Date.now();

// the file's own EXAM, as it is written (not examOf, which for the first 26 is their checks)
const fileExam = async (id) => (await import(pathToFileURL(new URL(`../../src/school/lessons/${id}.js`, import.meta.url).pathname).href)).EXAM ?? null;

const N = CONFIG.school.homework.items;
const Q = CONFIG.school.practice.questions;
// the boxes (the sheet's card, two rows of the speech box): the lessons' own text is held to its format's
// lengths by lessons-check; these are the sheet's — what a question, a reply, a why may be and still sit well
const BOX = { ask: 420, reply: 200, why: 320, context: 600, line: 118 };
const PREFIX = { check: 'c:', reading: 'r:', listen: 'h:', word: 'w:', solve: 's:', translate: 't:' };

let lessons = 0;
let sets = 0;
let items = 0;
let changed = 0;
const kinds = {};
let typedShort = 0; // lessons with a typed question whose set holds none
let earlierUsed = 0;
let earlierPossible = 0;
let longest = { ask: 0, reply: 0, why: 0, context: 0 };
let guarded = 0;
let unguarded = 0;
let pools = { min: Infinity, max: 0 };

for (const c of classes) {
  const all = lessonsOf(c.id);
  const exam = examOf(c.id);
  const written = await fileExam(c.id);
  const examAsks = new Set((written ?? []).map((q) => H.plainAsk(q.ask)));
  const guard = H.examGuard(exam, all);
  if (written) {
    guarded++;
    if (guard.size !== examAsks.size) fault('a class with an EXAM keeps back all of it', c.id);
  } else {
    unguarded++;
    if (guard.size) fault('a class with no EXAM (its test is its checks) keeps nothing back', c.id);
  }
  const ids = all.map((l) => l.id);
  const candidates = all.map((l) => H.lessonItems(l, { lessons: all, exam }));
  // a caller that hands only the exam (a tutor's "Quiz me") gets the same questions: the class's lessons are read as loaded
  for (const l of [all[0], all.at(-1)]) {
    const idsOf = (x) => [...x.picks, ...x.typed].map((it) => it.id).join('|');
    if (idsOf(H.lessonItems(l, { exam })) !== idsOf(H.lessonItems(l, { lessons: all, exam }))) fault('lessonItems given only the exam deals what it deals with the class', l.id);
  }
  // every question as the lesson writes it, and every word's meaning: a dealt pick's right reply must be the same words
  const wrote = new Map(candidates.flatMap((x) => x.picks).map((it) => [it.id, it.replies[it.right]]));
  for (const l of all) for (const w of l.words ?? []) wrote.set(`${l.id}|w:${String(w.term).toLowerCase()}`, w.means); // (a word: as its own lesson means it)
  all.forEach((lesson, at) => {
    lessons++;
    const heard = ids.slice(0, at + 1);
    const set = H.homeworkSet(lesson.id, { lessons: all, heard, exam, tries: 0 });
    const again = H.homeworkSet(lesson.id, { lessons: all, heard, exam, tries: 0 });
    const next = H.homeworkSet(lesson.id, { lessons: all, heard, exam, tries: 1 });
    sets++;
    if (!set) return fault('every lesson deals a set', lesson.id);
    if (set.lessonId !== lesson.id || set.classId !== c.id) fault('a set names its lesson and class', lesson.id);
    if (set.items.length !== N) fault(`every set holds ${N} items`, `${lesson.id} (${set.items.length})`);
    if (next?.items.length !== N) fault(`every try holds ${N} items`, lesson.id);
    if (JSON.stringify(set) !== JSON.stringify(again)) fault('the same try deals the same set', lesson.id);
    if (JSON.stringify(set.items) !== JSON.stringify(next.items)) changed++;
    const seen = new Set();
    // the candidates' ids do not move when the lesson's steps are put in another order
    const cands = candidates[at];
    const flipped = H.lessonItems({ ...lesson, steps: [...lesson.steps].reverse() }, { lessons: all, exam });
    const idsOf = (x) => [...x.picks, ...x.typed].map((it) => it.id).sort().join('|');
    if (idsOf(cands) !== idsOf(flipped)) fault('item ids do not depend on a step’s place', lesson.id);
    const own = cands.typed.length;
    if (own && !set.items.some((it) => it.kind !== 'pick' && it.from === lesson.id)) typedShort++;
    const earlierPicks = candidates.slice(0, at).some((x) => x.picks.length);
    if (earlierPicks) {
      earlierPossible++;
      if (set.items.some((it) => it.from !== lesson.id && it.source !== 'word')) earlierUsed++;
      else fault('one item from an earlier lesson heard, where there is one', lesson.id);
    }
    if (!set.items.some((it) => it.source === 'word')) fault('every set has a word', lesson.id);
    for (const it of set.items) {
      items++;
      kinds[it.source] = (kinds[it.source] ?? 0) + 1;
      if (seen.has(it.id)) fault('ids unique within a set', `${lesson.id} ${it.id}`);
      seen.add(it.id);
      if (!it.id.startsWith(PREFIX[it.source] ?? '?')) fault('an id says what it is', it.id);
      if (it.source !== 'word' && !it.id.startsWith(`${PREFIX[it.source]}${it.from}:`)) fault('an id names its lesson', it.id);
      if (!ids.includes(it.from)) fault('an item comes from a lesson of its class', `${lesson.id} ${it.from}`);
      if (!heard.includes(it.from)) fault('an item comes from a lesson heard', `${lesson.id} ${it.from}`);
      if (examAsks.has(H.plainAsk(it.ask))) fault('NO ITEM ASKS WHAT THE FINAL TEST ASKS', `${lesson.id}: ${it.ask.slice(0, 60)}`);
      if (!it.ask || it.ask.length > BOX.ask) fault(`an ask within ${BOX.ask} letters`, `${it.id} (${it.ask?.length})`);
      longest.ask = Math.max(longest.ask, it.ask?.length ?? 0);
      if (it.kind === 'pick') {
        if (!Array.isArray(it.replies) || it.replies.length < 2 || it.replies.length > 4) fault('a pick has 2–4 replies', it.id);
        if (!Number.isInteger(it.right) || it.right < 0 || it.right >= it.replies.length) fault('a pick’s right reply is one of them', it.id);
        if (it.replies[it.right] !== wrote.get(it.source === "word" ? `${it.from}|${it.id}` : it.id)) fault('a dealt pick’s right reply is the one the lesson wrote right', it.id);
        if (new Set(it.replies.map((r) => r.trim())).size !== it.replies.length) fault('a pick’s replies all differ', `${it.id}: ${it.replies.join(' | ').slice(0, 80)}`);
        it.replies.forEach((r, k) => {
          longest.reply = Math.max(longest.reply, r.length);
          if (r.length > BOX.reply) fault(`a reply within ${BOX.reply} letters`, it.id);
          const j = H.judgeItem(it, k);
          if (j.ok !== (k === it.right)) fault('each pick judged right only at its right reply', it.id);
          if (!j.said) fault('a judgment says something', it.id);
        });
        if (!H.judgeItem(it, -1).empty || !H.judgeItem(it, null).empty || H.judgeItem(it, it.replies.length).ok) fault('a pick with no reply chosen is not judged', it.id);
        if (!it.why) fault('a pick says why', it.id);
        longest.why = Math.max(longest.why, it.why?.length ?? 0);
        if ((it.why?.length ?? 0) > BOX.why) fault(`a why within ${BOX.why} letters`, it.id);
        if (it.source === 'word' && (it.replies.length !== 4 || it.replies[it.right] === undefined)) fault('a word has four meanings to choose from', it.id);
        if (it.source === 'reading') {
          const n = [it.context?.title ?? '', ...(it.context?.lines ?? [])].join(' ').length;
          longest.context = Math.max(longest.context, n);
          if (!it.context?.title || !it.context.lines?.length || n > BOX.context) fault('a reading carries its lab, within its box', it.id);
        }
        if (it.source === 'listen' && !it.text) fault('a listening carries what is said', it.id);
      } else if (it.kind === 'solve') {
        const ans = String(it.solve.answer);
        if (!rightAnswer(ans, it.solve) || !H.judgeItem(it, ans).ok) fault('a problem’s own answer is judged right', `${it.id}: ${ans}`);
        if (H.judgeItem(it, '').ok || !H.judgeItem(it, '').empty) fault('nothing typed is not right', it.id);
        if (Number(it.solve.answer) !== 0 && H.judgeItem(it, '0').ok) fault('"0" is not right', it.id);
        if ((it.hints?.length ?? 0) < 1 || !it.solution) fault('a problem has hints and a worked solution', it.id);
      } else if (it.kind === 'translate') {
        if (!H.judgeItem(it, it.solution).ok) fault('a translation’s own answer is judged right', it.id);
        // (a few of them: one translation accepts as many as 4,628 spellings, each judged against all the others)
        const acc = it.translate.accept;
        for (const a of acc.length > 12 ? [...acc.slice(0, 6), ...acc.slice(-6)] : acc) if (!H.judgeItem(it, a).ok) fault('every accepted translation is right', it.id);
        if (H.judgeItem(it, '').ok || H.judgeItem(it, '0').ok) fault('nothing (or "0") is no translation', it.id);
      } else fault('an item is a pick, a problem or a translation', it.id);
    }
  });
  // the practice test: every lesson heard
  const pool = H.practicePool(c.id, { lessons: all, heard: ids, exam });
  pools.min = Math.min(pools.min, pool.length);
  pools.max = Math.max(pools.max, pool.length);
  if (pool.length < Q) fault(`a practice pool of ${Q} at least, every lesson heard`, `${c.id} (${pool.length})`);
  if (pool.some((q) => examAsks.has(H.plainAsk(q.ask)))) fault('NO PRACTICE QUESTION ASKS WHAT THE FINAL TEST ASKS', c.id);
  if (new Set(pool.map((q) => q.id)).size !== pool.length) fault('a practice pool holds each question once', c.id);
  if (!pool.every((q) => ids.includes(q.from))) fault('a practice question names its lesson', c.id);
  let seed = 3 + c.id.length;
  const rng = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const d = H.drawPractice(pool, { rng });
  if (d.of !== Math.min(Q, pool.length) || d.items.length !== d.of) fault(`a practice test of ${Q}`, c.id);
  for (const it of d.items) {
    const q = pool[it.from];
    if (it.replies[it.right] !== q.replies[q.right] || it.lesson !== q.from || it.id !== q.id) fault('a practice draw follows the right reply and keeps its lesson', c.id);
  }
  // none heard: no pool; one heard: its own
  if (H.practicePool(c.id, { lessons: all, heard: [], exam }).length) fault('nothing heard, no practice', c.id);
  if (!H.practicePool(c.id, { lessons: all, heard: [ids[0]], exam }).every((q) => q.from === ids[0])) fault('only the lessons heard', c.id);
}

ok(`${sets} sets dealt over ${lessons} lessons of ${classes.length} classes (${items} items: ${Object.entries(kinds).map(([k, n]) => `${n} ${k}`).join(', ')})`, sets === lessons && items === lessons * N);
ok(`the classes with an EXAM keep it back (${guarded}); those with none keep nothing (${unguarded})`, !bad.has('a class with an EXAM keeps back all of it') && !bad.has('a class with no EXAM (its test is its checks) keeps nothing back'));
ok(`every class has an EXAM of its own (${unguarded} without)`, unguarded === 0);
ok(`a second try deals another set (${changed} of ${lessons})`, changed > lessons * 0.9);
ok(`a typed question in every set whose lesson has one (${typedShort} short)`, typedShort === 0);
ok(`one from an earlier lesson heard, where there is one (${earlierUsed} of ${earlierPossible})`, earlierUsed === earlierPossible);
ok(`practice pools of ${pools.min}–${pools.max} questions with every lesson heard`, pools.min >= Q);
ok(`the longest ask ${longest.ask}, reply ${longest.reply}, why ${longest.why}, lab context ${longest.context}`, longest.ask <= BOX.ask && longest.reply <= BOX.reply && longest.why <= BOX.why && longest.context <= BOX.context);

// ---- the judges, by hand ----
const pick = { kind: 'pick', replies: ['a', 'b', 'c'], right: 2 };
ok('a pick: its right reply, by number or by words', H.judgeItem(pick, 2).ok && H.judgeItem(pick, '2').ok && !H.judgeItem(pick, 1).ok && H.judgeItem(pick, 5).empty);
const solve = { kind: 'solve', solve: { answer: 37.8, tolerance: 0.06, unit: '°C' }, unit: '°C' };
ok('a problem: within its tolerance, the unit typed after', H.judgeItem(solve, '37.8').ok && H.judgeItem(solve, '37.85 °C').ok && !H.judgeItem(solve, '38').ok && /Right — 37\.8 °C\./.test(H.judgeItem(solve, '37.8').said));
const tr = { kind: 'translate', translate: { accept: ['Me llamo Ana.', 'Soy Ana.'] }, solution: 'Me llamo Ana.' };
ok('a translation: no case, marks or accents; told as it is written', H.judgeItem(tr, 'me llamo ana').ok && H.judgeItem(tr, 'soy ana').ok && !H.judgeItem(tr, 'me llama ana').ok && /As it is written: “Me llamo Ana\.”/.test(H.judgeItem(tr, 'soy ana').said));
ok('no item, nothing judged', !H.judgeItem(null, 1).ok);

// ---- the lessons most missed ----
const weak = H.weakLessons([
  { lesson: 'x-1', ok: true },
  { lesson: 'x-2', ok: false },
  { lesson: 'x-3', ok: false },
  { lesson: 'x-3', ok: false },
  { item: { from: 'x-4' }, ok: false },
  { item: { lesson: 'x-2' }, ok: true },
  { from: 7, ok: false }, // (a draw's pool index is no lesson)
]);
ok('weakLessons: the most missed first, then the larger share, then the order met; none for no misses', JSON.stringify(weak) === JSON.stringify(['x-3', 'x-4', 'x-2']) && H.weakLessons([{ lesson: 'x-1', ok: true }]).length === 0);

// ---- what is said ----
const lines = [H.lessonEndLine('new'), H.lessonEndLine('waiting'), H.lessonEndLine('done')];
ok(`the line at a lesson's end fits the box (longest ${Math.max(...lines.map((l) => l.length))})`, lines.every((l) => l.length <= BOX.line) && /five practice questions/.test(lines[0]));
ok('plain modern English, no "for real"', !lines.some((l) => /\bfor real\b|\b(thee|thou|thy)\b/i.test(l)));
ok('a lesson not in the class deals nothing', H.homeworkSet('nope-1', { lessons: lessonsOf(classes[0].id) }) === null && H.homeworkSet(`${classes[0].id}-1`, { lessons: [] }) === null);

for (const [what, list] of bad) console.log(`FAIL ${what}: ${list.join(' · ')}`);
console.log(`(loaded in ${((loadedAt - started) / 1000).toFixed(1)} s, checked in ${((Date.now() - loadedAt) / 1000).toFixed(1)} s)`);
console.log(fails ? `\n${fails} FAILED` : '\nall good');
process.exit(fails ? 1 : 0);
