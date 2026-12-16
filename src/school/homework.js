// In-game homework, and a tutor's practice test (The Tutors and the Quiet Rooms, 2026-12-13):
// questions on what he has already HEARD in class, to make it stick. Built afresh from the
// lessons each time (nothing of a question is saved — the save keeps only how it went:
// state.js homeworkOf / recordHomework, practiceOf / recordPractice). Words only, no DOM:
// it loads in plain node (scripts/bench/homework.node.mjs reads every lesson of every class).
//
// NOT the real-life homework of a lesson (lesson.homework — a deed for his journal): this is
// a set of practice questions done in the game, from the notebook (N), a carrel, a study
// room's table or with a tutor. It pays nothing — no XP, coins, stamina or streak.
//
//   homeworkSet(lessonId, { lessons, heard, exam, tries })
//       → { lessonId, classId, title, items: [ITEM] } | null
//       lessons = lessonsOf(classId) (LOADED: lessonLoader.js); heard = lessonsDone(); exam =
//       examOf(classId); tries = how many times it has been done (each try deals afresh).
//       CONFIG.school.homework.items (5) items: two multiple-choice from THIS lesson (its quick
//       checks, its labs' readings, its listenings), one typed (a problem worked out, or a
//       translation) if it has one — else a third multiple-choice —, one word (the term, four
//       meanings to choose from, the others the class's own words), and one from an EARLIER heard
//       lesson of the class (else another of this lesson's). Short of any, the rest are filled
//       from what is left: every lesson of the corpus yields a full set.
//   lessonItems(lesson, { lessons, exam, lang }) → every question a lesson could give (picks and typed)
//       (lessons: the class's — absent, those loaded; the guard needs them to know the first 26's "exam" is their checks)
//   judgeItem(item, answer) → { ok, said, empty? }
//       pick: the index of the reply chosen (as the item's replies stand) · solve: what he typed,
//       judged by answercheck.js rightAnswer · translate: rightTranslation
//   practicePool(classId, { lessons, heard, exam }) → [{ ask, replies, right, why, from, id, … }]
//       the multiple-choice questions of the HEARD lessons of a class (`from`: the lesson)
//   drawPractice(pool, { questions, rng }) → progress.js drawTest's shape, each item also
//       carrying `lesson` (its lesson), `id`, `source` and what it needs shown (context, text)
//   weakLessons(results) → [lessonId…]   the lessons most missed, worst first
//       results: [{ ok, lesson }] or [{ ok, item }] (an item's `lesson` or `from`)
//
// ITEM = { id, kind: 'pick' | 'solve' | 'translate', source, from, ask, … }
//   pick       replies, right, why; source 'check' | 'reading' | 'listen' | 'word'
//              (a reading: `context`, the lab it is taken from, as lines; a listening: `text`,
//              what is said, and `lang`; a word: `term`, its `say`)
//   solve      title, solve: { answer, tolerance?, unit?, accept? }, unit, hints, solution
//   translate  translate: { accept, lenient? }, hints, solution (the answer as a book prints it), lang
//   ids stay put when a lesson is edited around them (a hash of the words, never a step's place):
//   'c:<lesson>:<hash>' a check (study.js's own card id — so a miss can go into the carrel's deck),
//   'r:' a lab's reading, 'h:' a listening, 's:' a problem, 't:' a translation, and
//   'w:<term, lower-cased>' a word (study.js's, which is the same card wherever the word is met).
//
// THE FINAL TEST IS KEPT BACK: no question here asks what a question of the class's EXAM asks
// (word for word, case and marks aside: 84 checks and 3 readings of the corpus do). Every class has an
// EXAM of its own — the first 26 (CS, SE, ENG) were given theirs on 2026-12-14, questions none of their
// checks asks (lessons-check holds them to it), so their tests can no longer be seen in homework. A file
// with no EXAM still gets one made from its checks (lessonLoader.js examFromChecks), and then nothing
// is kept back (examGuard): what it would hold back is the teaching itself.

import { CONFIG } from '../state/config.js';
import { hashText } from './study.js';
import { rightAnswer, rightTranslation } from './answercheck.js';
import { drawTest } from './progress.js';
import { langOf } from './catalogue.js';
import { classOfLesson, lessonsOf } from './lessons/index.js';

export const HOMEWORK_ITEMS = () => CONFIG.school?.homework?.items ?? 5;
export const PRACTICE_QUESTIONS = () => CONFIG.school?.practice?.questions ?? CONFIG.school?.test?.questions ?? 12;
export const PRACTICE_MIN = 4; // fewer questions than this from the lessons heard: hear more first (the sheet and the tutors)

// a question's words as they are compared with the final test's: no case, marks or doubled spaces
// (the same words are compared again and again — every set reads its class's checks — so each is read once)
const plains = new Map();
export function plainAsk(s) {
  const key = String(s ?? '');
  let p = plains.get(key);
  if (p === undefined) {
    p = key
      .toLowerCase()
      .normalize('NFKD')
      .replace(/[^\p{L}\p{N} ]/gu, '')
      .replace(/\s+/g, ' ')
      .trim();
    if (plains.size > 60000) plains.clear();
    plains.set(key, p);
  }
  return p;
}

// the asks to keep back: the EXAM's — or none, where the "exam" is only the lessons' own checks
// (kept for the exam's own list: examOf hands back the same one for a class, its lessons loaded)
const guards = new WeakMap();
export function examGuard(exam, lessons = []) {
  const list = Array.isArray(exam) ? exam : [];
  const kept = guards.get(list);
  if (kept && kept.lessons === lessons && kept.n === lessons.length) return kept.asks;
  const asks = new Set(list.map((q) => plainAsk(q?.ask)).filter(Boolean));
  let out = asks;
  if (asks.size) {
    const checks = new Set();
    for (const l of lessons) for (const s of l?.steps ?? []) if (s.check) checks.add(plainAsk(s.check.ask));
    // (every one of them a check of the lessons: the class's test IS its checks, and nothing is kept back)
    if ([...asks].every((a) => checks.has(a))) out = new Set();
  }
  guards.set(list, { lessons, n: lessons.length, asks: out });
  return out;
}

// a steady chance, from words (a set dealt from a lesson and a try is the same every time)
function seeded(text) {
  let h = 2166136261;
  for (const ch of String(text)) h = Math.imul(h ^ ch.codePointAt(0), 16777619) >>> 0;
  return () => {
    h = (h + 0x6d2b79f5) >>> 0;
    let t = h;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffle(list, rng) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// a multiple-choice item's replies dealt afresh (in class the right one is often first)
function dealReplies(item, rng) {
  const order = shuffle(item.replies.map((_, i) => i), rng);
  return { ...item, replies: order.map((i) => item.replies[i]), right: order.indexOf(item.right) };
}

const okReplies = (replies, right) => Array.isArray(replies) && replies.length >= 2 && Number.isInteger(right) && right >= 0 && right < replies.length;

// what a lab's reading is asked in the middle of: the lab, the steps just before it, the one in hand
// (the tutors' "Quiz me" shows it too: a reading alone — "What is f(10)?" — has nothing to answer from)
export function labContext(lab, k) {
  const lines = [];
  const steps = lab.steps ?? [];
  for (let j = Math.max(0, k - 2); j < k; j++) {
    const st = steps[j];
    if (!st?.do) continue;
    lines.push(st.see ? `${st.do}: ${st.see}` : `${st.do}.`);
  }
  if (steps[k]?.do) lines.push(`${steps[k].do}.`);
  return { title: lab.title ?? 'A lab', lines };
}

const lessonsOfClass = (lesson) => {
  const loaded = lesson?.id ? lessonsOf(classOfLesson(lesson.id)) : [];
  return loaded.some((l) => l.id === lesson.id) ? loaded : [lesson];
};

// every question a lesson could give: its multiple-choice ones (picks) and its typed ones
export function lessonItems(lesson, { lessons = [], exam = [], lang = null, guard = null } = {}) {
  // (the guard wants the whole class to tell a real EXAM from the first 26's checks: given only the exam,
  // the class's lessons as loaded — or, short of them, this one — else an old class's checks all go)
  const keep = guard ?? examGuard(exam, lessons.length ? lessons : lessonsOfClass(lesson));
  const free = (ask) => !keep.has(plainAsk(ask));
  const picks = [];
  const typed = [];
  const id = lesson?.id;
  if (!id) return { picks, typed };
  const lg = lang ?? langOf(classOfLesson(id));
  for (const s of lesson.steps ?? []) {
    if (s.check && okReplies(s.check.replies, s.check.right) && free(s.check.ask)) {
      const c = s.check;
      picks.push({ id: `c:${id}:${hashText(c.ask)}`, kind: 'pick', source: 'check', from: id, ask: c.ask, replies: [...c.replies], right: c.right, why: c.why ?? '' });
    }
    if (s.lab) {
      (s.lab.steps ?? []).forEach((st, k) => {
        if (!st?.ask || !okReplies(st.replies, st.right) || !free(st.ask)) return;
        picks.push({ id: `r:${id}:${hashText(`${st.ask}\u0001${st.replies.join('\u0001')}`)}`, kind: 'pick', source: 'reading', from: id, ask: st.ask, replies: [...st.replies], right: st.right, why: st.why ?? '', context: labContext(s.lab, k) });
      });
    }
    if (s.listen && okReplies(s.listen.replies, s.listen.right) && free(s.listen.ask)) {
      const x = s.listen;
      picks.push({ id: `h:${id}:${hashText(`${x.ask}\u0001${x.text}`)}`, kind: 'pick', source: 'listen', from: id, ask: x.ask, replies: [...x.replies], right: x.right, why: x.why ?? '', text: x.text ?? '', lang: lg });
    }
    if (s.solve && s.solve.prompt && s.solve.answer !== undefined && free(s.solve.prompt)) {
      const v = s.solve;
      const solve = { answer: v.answer, ...(v.tolerance !== undefined ? { tolerance: v.tolerance } : {}), ...(v.unit ? { unit: v.unit } : {}), ...(v.accept ? { accept: [...v.accept] } : {}) };
      typed.push({ id: `s:${id}:${hashText(v.prompt)}`, kind: 'solve', source: 'solve', from: id, title: v.title ?? 'A problem', ask: v.prompt, solve, unit: v.unit ?? '', hints: [...(v.hints ?? [])], solution: v.solution ?? '' });
    }
    if (s.translate && Array.isArray(s.translate.accept) && s.translate.accept.length && free(s.translate.ask)) {
      const x = s.translate;
      typed.push({ id: `t:${id}:${hashText(x.ask)}`, kind: 'translate', source: 'translate', from: id, ask: x.ask, translate: { accept: [...x.accept], ...(x.lenient === false ? { lenient: false } : {}) }, hints: x.hint ? [x.hint] : [], solution: x.accept[0], lang: lg });
    }
  }
  // (a question asked twice in one lesson is one question)
  const once = (list) => [...new Map(list.map((it) => [it.id, it])).values()];
  return { picks: once(picks), typed: once(typed) };
}

// the words of a class, once each by term (the first meaning met), for a word's wrong choices
function classWords(lessons) {
  const seen = new Map();
  for (const l of lessons) for (const w of l?.words ?? []) {
    const k = String(w?.term ?? '').toLowerCase();
    if (k && w.means && !seen.has(k)) seen.set(k, { term: w.term, means: w.means, say: w.say });
  }
  return [...seen.values()];
}

// a word: the term, and four meanings to choose from — the others the class's other words', its own
// lesson's first (words met together are the ones worth telling apart)
function wordItem(word, from, pool, rng, near = []) {
  const mine = plainAsk(word.means);
  const taken = new Set([mine]);
  const others = [];
  for (const w of [...shuffle(near, rng), ...shuffle(pool, rng)]) {
    const p = plainAsk(w.means);
    if (String(w.term).toLowerCase() === String(word.term).toLowerCase() || taken.has(p) || !p) continue;
    taken.add(p);
    others.push(w.means);
    if (others.length === 3) break;
  }
  if (!others.length) return null;
  const replies = [word.means, ...others];
  const it = { id: `w:${String(word.term).toLowerCase()}`, kind: 'pick', source: 'word', from, term: word.term, ...(word.say ? { say: word.say } : {}), ask: `What does “${word.term}” mean?`, replies, right: 0, why: `“${word.term}” means ${String(word.means).replace(/[.\s]+$/, '')}.` };
  return dealReplies(it, rng);
}

const toSet = (heard) => (heard instanceof Set ? heard : new Set(Array.isArray(heard) ? heard : heard && typeof heard === 'object' ? Object.keys(heard) : []));

export function homeworkSet(lessonId, { lessons = [], heard = [], exam = [], tries = 0, items: size = HOMEWORK_ITEMS() } = {}) {
  const all = Array.isArray(lessons) ? lessons.filter(Boolean) : [];
  const at = all.findIndex((l) => l.id === lessonId);
  if (at < 0) return null;
  const lesson = all[at];
  const classId = classOfLesson(lessonId);
  const guard = examGuard(exam, all);
  const lang = langOf(classId);
  const rng = seeded(`${lessonId}#${Number(tries) || 0}`);
  const heardSet = toSet(heard);
  const own = lessonItems(lesson, { guard, lang });
  const mine = shuffle(own.picks, rng);
  const typed = shuffle(own.typed, rng);
  const pool = classWords(all);
  const words = shuffle(lesson.words ?? [], rng);
  const earlier = shuffle(all.slice(0, at).filter((l) => heardSet.has(l.id)).flatMap((l) => lessonItems(l, { guard, lang }).picks), rng);
  const items = [];
  const used = new Set();
  const take = (list) => {
    while (list.length) {
      const it = list.shift();
      if (used.has(it.id)) continue;
      used.add(it.id);
      items.push(it.kind === 'pick' && it.source !== 'word' ? dealReplies(it, rng) : it);
      return it;
    }
    return null;
  };
  const takeWord = (list = words, from = lessonId) => {
    while (list.length) {
      const w = list.shift();
      const id = `w:${String(w?.term ?? '').toLowerCase()}`;
      if (!w?.term || !w.means || used.has(id)) continue;
      const it = wordItem(w, from, pool, rng, (all.find((l) => l.id === from)?.words ?? []).filter((x) => x !== w && x?.means));
      if (!it) continue;
      used.add(id);
      items.push(it);
      return it;
    }
    return null;
  };
  // the recipe, slot by slot
  const recipe = [() => take(mine), () => take(mine), () => take(typed) ?? take(mine), () => takeWord(), () => take(earlier) ?? take(mine)];
  for (const slot of recipe.slice(0, size)) slot();
  // short of any (a lesson of one question, a class's first lesson): the rest from what is left,
  // and at the last from anywhere in the class
  let rest = null;
  let restWords = null;
  for (let n = 0; items.length < size && n < 200; n++) {
    if (take(mine) || take(typed) || takeWord() || take(earlier)) continue;
    rest ??= shuffle(all.filter((l) => l !== lesson).flatMap((l) => Object.values(lessonItems(l, { guard, lang })).flat()), rng);
    if (take(rest)) continue;
    restWords ??= shuffle(all.filter((l) => l !== lesson).flatMap((l) => (l.words ?? []).map((w) => ({ ...w, from: l.id }))), rng);
    const w = restWords.shift();
    if (!w) break;
    takeWord([w], w.from);
  }
  return { lessonId, classId, title: lesson.title ?? '', items: items.slice(0, size) };
}

// ---------- the line at a lesson's end (classroom.js finish) ----------

const NUMBER = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
export const numberWord = (n) => NUMBER[n] ?? String(n);

// what the professor says of the lesson's set: 'new' (given just now), 'waiting' (given before, not done), 'done'
export function lessonEndLine(how = 'new', n = HOMEWORK_ITEMS()) {
  if (how === 'done') return 'You’ve done its practice questions already. Try them again from your notebook any time.';
  if (how === 'waiting') return 'Its practice questions are still waiting in your notebook, under Homework.';
  return `And ${numberWord(n)} practice questions on this lesson are waiting in your notebook, under Homework.`;
}

// ---------- judging ----------

const unitAfter = (typed, unit) => (unit && !/[a-z]/i.test(typed) ? ` ${unit}` : '');

export function judgeItem(item, answer) {
  if (!item) return { ok: false, said: 'There is no question here.' };
  if (item.kind === 'pick') {
    const k = typeof answer === 'number' ? answer : Number.parseInt(answer, 10);
    if (!Number.isInteger(k) || k < 0 || k >= (item.replies?.length ?? 0)) return { ok: false, said: 'Choose an answer first.', empty: true };
    const ok = k === item.right;
    return { ok, said: ok ? 'Right.' : 'Not quite.' };
  }
  const typed = String(answer ?? '').trim();
  if (!typed) return { ok: false, said: 'Type an answer first.', empty: true };
  if (item.kind === 'solve') {
    const ok = rightAnswer(typed, item.solve ?? {});
    return { ok, said: ok ? `Right — ${typed}${unitAfter(typed, item.unit)}.` : 'Not quite.' };
  }
  if (item.kind === 'translate') {
    const ok = rightTranslation(typed, item.translate ?? {});
    const full = item.solution ?? '';
    return { ok, said: ok ? (full && full !== typed ? `Right. As it is written: “${full}”` : 'Right.') : 'Not quite.' };
  }
  return { ok: false, said: 'This question cannot be judged.' };
}

// ---------- a practice test ----------

export function practicePool(classId, { lessons = [], heard = [], exam = [] } = {}) {
  const all = (Array.isArray(lessons) ? lessons : []).filter((l) => l && classOfLesson(l.id) === classId);
  const heardSet = toSet(heard);
  const guard = examGuard(exam, all);
  const lang = langOf(classId);
  const out = [];
  const asks = new Set();
  const ids = new Set();
  for (const l of all) {
    if (!heardSet.has(l.id)) continue;
    for (const it of lessonItems(l, { guard, lang }).picks) {
      const a = plainAsk(it.ask) + (it.text ? `\u0001${plainAsk(it.text)}` : '');
      if (ids.has(it.id) || asks.has(a)) continue;
      ids.add(it.id);
      asks.add(a);
      out.push({ ask: it.ask, replies: it.replies, right: it.right, why: it.why, from: it.from, id: it.id, source: it.source, ...(it.context ? { context: it.context } : {}), ...(it.text ? { text: it.text, lang: it.lang } : {}) });
    }
  }
  return out;
}

export function drawPractice(pool, { questions = PRACTICE_QUESTIONS(), rng = Math.random } = {}) {
  const list = Array.isArray(pool) ? pool : [];
  const d = drawTest(list, { questions, rng });
  return {
    ...d,
    items: d.items.map((it) => {
      const q = list[it.from];
      return { ...it, lesson: q.from, id: q.id, source: q.source, ...(q.context ? { context: q.context } : {}), ...(q.text ? { text: q.text, lang: q.lang } : {}) };
    }),
  };
}

// the lessons most missed, worst first (the most misses; then the larger share missed; then the order met)
export function weakLessons(results = []) {
  const by = new Map();
  for (const r of results ?? []) {
    const id = r?.lesson ?? r?.item?.lesson ?? (typeof r?.item?.from === 'string' ? r.item.from : null) ?? (typeof r?.from === 'string' ? r.from : null);
    if (!id) continue;
    const e = by.get(id) ?? { id, n: 0, miss: 0, at: by.size };
    e.n++;
    if (!r.ok) e.miss++;
    by.set(id, e);
  }
  return [...by.values()]
    .filter((e) => e.miss > 0)
    .sort((a, b) => b.miss - a.miss || b.miss / b.n - a.miss / a.n || a.at - b.at)
    .map((e) => e.id);
}
