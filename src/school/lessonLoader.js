// The lessons' loader. The university has hundreds of classes, a file of
// lessons each (./lessons/<class id>.js — the shape of a lesson is written at
// the top of ./lessons/index.js), and their words are most of the game's
// weight. So no lesson file is imported by name anywhere: a class's file is
// fetched the first time its lessons are wanted, and kept from then on. What
// can be known without the words — which classes have lessons, how many, and
// their ids — is read from the manifest (./lessons/manifest.js, written by
// scripts/lessons-sync.mjs), which is small and comes with the game.
//
//   loadLessons(classId)    → Promise<lesson[]>     its lessons, fetched once and kept; [] for a class
//                                                   with none on the shelf (the manifest does not list it)
//   loadAll(classIds)       → Promise<void>         several classes at once
//   loadLesson(lessonId)    → Promise<lesson|null>  one lesson ('math201-3' fetches math201)
//   lessonsOf(classId)      → lesson[]              AT ONCE: what is loaded ([] until its file is in)
//   lessonById(lessonId)    → lesson|null           AT ONCE, from what is loaded
//   examOf(classId)         → question[]            AT ONCE, once loaded: its final test's questions —
//                                                   its EXAM, or, for a class written before there
//                                                   were tests, its lessons' own quick questions
//   lessonCount(classId)    → number                from the manifest: nothing is fetched
//   lessonIds(classId)      → ['math201-1', …]      from the manifest: a lesson's id is always its
//                                                   class's id, a hyphen, and its number from 1
//   classOfLesson(lessonId) → 'math201'
//   unitOf(classId, n)      → 0–3: which of its four units lesson n (from 1) is in (lessons/index.js,
//                                                   THE FOUR UNITS); UNITS[i] is its name
//   unitsOf(classId)        → [[1, 2, 3, 4], [5 … 8], …]  its lessons' numbers, unit by unit, from the manifest
//
// So counts and ids never wait ("3/5", "finished ✓", a class's `needs`), and
// only the words do (teaching, a book, the study deck, the glossary): whoever
// wants them awaits a load first, and may read lessonsOf / lessonById after.
//
// A load never rejects. A file that cannot be fetched (the network down, a new
// build put up under an open tab) is told of in the console and comes back as
// [] — and is asked for afresh the next time, so a second try can succeed.
//
// Words only: this loads in plain node as it is (scripts/lessons-check.mjs and
// the benches read the lessons through it).
import { MANIFEST } from './lessons/manifest.js';

// How a class's file is fetched. Vite has to know while it builds every file a
// dynamic import might ask for, so that it can cut each into a chunk of its
// own. Written plainly — import(`./lessons/${id}.js`) — it takes that to mean
// every .js file in the folder, index.js and manifest.js with them, and warns
// at each build that those two are imported both ways. So the build is handed
// the list itself, less those two: import.meta.glob, which only Vite knows
// (import.meta.env is how to tell it is there). Plain node has neither, and
// imports the file by its path — which Vite is told to leave alone.
const CHUNKS = import.meta.env ? import.meta.glob(['./lessons/*.js', '!./lessons/index.js', '!./lessons/manifest.js']) : null;
const fetchFile = (classId) => (CHUNKS ? CHUNKS[`./lessons/${classId}.js`]() : import(/* @vite-ignore */ `./lessons/${classId}.js`));

const loaded = new Map(); // class id → { lessons, exam } once its file is in (exam: made when first asked for)
const loading = new Map(); // class id → the promise of a fetch still on its way
const byId = new Map(); // lesson id → lesson, of everything loaded

// ---- from the manifest: nothing is fetched ----

// how many lessons a class has on the shelf (0: they are still being written)
export const lessonCount = (classId) => (Object.hasOwn(MANIFEST, classId ?? '') ? MANIFEST[classId] : 0);

// a class's lesson ids, in order
export const lessonIds = (classId) => Array.from({ length: lessonCount(classId) }, (_, i) => `${classId}-${i + 1}`);

// the class a lesson belongs to: 'math201-3' → 'math201'
export function classOfLesson(lessonId) {
  const id = String(lessonId ?? '');
  const cut = id.lastIndexOf('-');
  return cut < 0 ? id : id.slice(0, cut);
}

// ---- its units (lessons/index.js, THE FOUR UNITS) ----

export const UNITS = ['Foundations', 'Practice', 'On the Job', 'Your Project'];
// the first 26 classes were written with five lessons (CS 101 with six) before
// there were units: those are their first unit, and the units after run on in fours
const FIRST_26 = /^(cs(10[1-4]|20[1-3]|30[1-3])|se(20[1-3]|30[1-3])|eng(10[1-4]|20[1-3]|30[1-3]))$/;
export const firstUnitLength = (classId) => (classId === 'cs101' ? 6 : FIRST_26.test(classId ?? '') ? 5 : 4);
export const unitOf = (classId, n) => {
  const first = firstUnitLength(classId);
  return n <= first ? 0 : Math.min(UNITS.length - 1, 1 + Math.floor((n - first - 1) / 4));
};
export function unitsOf(classId) {
  const out = [];
  for (let n = 1; n <= lessonCount(classId); n++) (out[unitOf(classId, n)] ??= []).push(n);
  return out.filter(Boolean);
}

// ---- the words: fetched ----

// What a class's file holds. A new file exports LESSONS (and EXAM, its final
// test); the first 26 classes export their own name — CS101, ENG203 … — and,
// since 2026-12-14, an EXAM too. ⚠ scripts/lessons-sync.mjs counts a file by the same rule (its
// lessonsIn): keep the two in step.
function lessonsIn(mod, classId) {
  if (mod.LESSONS !== undefined) return Array.isArray(mod.LESSONS) ? mod.LESSONS : null;
  const own = mod[classId.toUpperCase()];
  if (Array.isArray(own)) return own;
  const arrays = Object.entries(mod).filter(([k, v]) => k !== 'EXAM' && Array.isArray(v));
  return arrays.length === 1 ? arrays[0][1] : null;
}

function keep(classId, mod) {
  const lessons = lessonsIn(mod, classId);
  if (!lessons) throw new Error('the file exports no array of lessons');
  const own = Array.isArray(mod.EXAM) && mod.EXAM.length > 0;
  loaded.set(classId, { lessons, exam: own ? mod.EXAM : null, own });
  for (const l of lessons) if (l?.id) byId.set(l.id, l);
  return lessons;
}

export function loadLessons(classId) {
  const have = loaded.get(classId);
  if (have) return Promise.resolve(have.lessons);
  if (!lessonCount(classId)) return Promise.resolve([]);
  let coming = loading.get(classId);
  if (!coming) {
    coming = Promise.resolve()
      .then(() => fetchFile(classId))
      .then((mod) => keep(classId, mod))
      .catch((err) => {
        console.warn(`The lessons of ${classId} could not be loaded:`, err?.message ?? err);
        return [];
      })
      .finally(() => loading.delete(classId));
    loading.set(classId, coming);
  }
  return coming;
}

export function loadAll(classIds) {
  const ids = [...new Set(classIds ?? [])].filter(Boolean);
  return Promise.all(ids.map(loadLessons)).then(() => {});
}

export const loadLesson = (lessonId) => loadLessons(classOfLesson(lessonId)).then(() => lessonById(lessonId));

// ---- what is loaded, at once ----

export const lessonsOf = (classId) => loaded.get(classId)?.lessons ?? [];
export const lessonById = (lessonId) => byId.get(lessonId) ?? null;

// The final test's questions for a class written before there were tests:
// every quick question its lessons ask, in the order they are asked, each
// once. (Such a question has 2–4 replies, where an EXAM's always has 4.)
function examFromChecks(lessons) {
  const asked = new Set();
  const out = [];
  for (const l of lessons) {
    for (const s of l.steps ?? []) {
      const c = s.check;
      if (!c || asked.has(c.ask)) continue;
      asked.add(c.ask);
      out.push({ ask: c.ask, replies: [...c.replies], right: c.right, why: c.why });
    }
  }
  return out;
}

// whether its file gives it a final test of its own (every class since 2026-12-14; before that the first 26
// had none, and examOf made one from their checks — the fallback is kept for a file that still has none)
export const hasOwnExam = (classId) => Boolean(loaded.get(classId)?.own);

export function examOf(classId) {
  const have = loaded.get(classId);
  if (!have) return [];
  have.exam ??= examFromChecks(have.lessons);
  return have.exam;
}
