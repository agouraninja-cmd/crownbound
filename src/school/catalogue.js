// Highstrand University's course catalogue: who teaches what, where, and in
// what order — words only, so the whole of it can be read and checked in one
// place (it loads in plain node, as householdWords.js does).
//
// The university is the one place in the game where the setting rule bends
// (the owner, 2026-12-02): every major is the real subject as it is studied
// today, dressed in fantasy — sandstone halls, a slate on every desk that is
// really a computer — so what is learned here can be carried out of the game
// and used. The lessons themselves are in ./lessons/ (one file a class; their
// shape is written at the top of ./lessons/index.js).
//
// THE TEN PEAKS (the owner, 2026-12-03: "I want Highstrand to be finished").
// The university is ten campuses, each on a mountain top of its own, and its
// catalogue is this file and the data files in ./catalogue/:
//   university.js       the university itself: the peaks and the ring of bridges, general
//                       education, the doctorate, help choosing a major and finding work
//   commons.js          Highstrand Commons — the Scriptorium: English, and general education
//   commons-sciences.js commons-social.js commons-arts.js      … the rest of the Commons
//   languages-a.js languages-b.js                              Manytongues
//   law.js · business.js · construction.js                     Gavelrock · Goldmark · Keystone
//   engineering-a.js engineering-b.js                          Ironhold
//   tech.js tech-more.js                                       Coppercrown
//   health-a.js health-b.js                                    Heartsease
//   sports.js · farming.js                                     Laurelcrest · Greenmantle
// This file joins them and holds every helper. THE REST OF THE GAME IMPORTS
// ONLY THIS FILE. `node scripts/catalogue-check.mjs` checks the whole of it, or
// one file by its name (`… business`); run it after touching any of them.
//
// ---- A DATA FILE -----------------------------------------------------------
//
//   export const CAMPUS = 'business';   which peak everything in the file stands on (CAMPUSES' key)
//
//   export const HALLS = {
//     ledger: {                         hall id: short, lower-case, its own in the whole university
//       name: 'the Ledger Hall',        in a sentence's middle (lower-case "the"), ≤ 40 letters
//       short: 'the Ledger Hall',       the name to use the second time
//       subject: 'Accounting & Finance',   what is taught there: its tab in the course catalogue, its sign
//       also: 'the Hall of Accounting',    optional: another name it goes by
//       look: '…',                      one sentence for the builders: what makes it itself, seen from outside (≤ 200)
//       where, mark,                    how to find it and know it on its campus: written when the hall is built
//       tab, catalogue,                 optional: its tab's own words; where its course catalogue hangs
//     },
//   };
//   A hall has 1–8 rooms: at most 4 on a floor, at most 2 floors.
//
//   export const ROOMS = {
//     ferrant: {                        room id: the professor's surname in lower-case ASCII letters — its own
//                                         in the whole university ('counselor' and 'librarian' are taken)
//       name: 'the Balance Room',       ≤ 24 letters, beginning "the "
//       hall: 'ledger',
//       floor: 0,                       0 the ground floor, 1 upstairs (basic classes downstairs)
//       lab: 'counting',                optional: the kind of lab or display room it is, a free word
//       labNote: '…',                   a lab's one sentence for the builders: what stands there, and who is at it (≤ 200)
//       stations: ['the demonstration table', 'the counting table'],
//                                       1–3 places in the room a lesson can send him to (a lab has 2–3), each
//                                         ≤ 28 letters, lower-case, beginning "the "
//       teacher: { name: 'Professor Lucia Ferrant' (≤ 34), short: 'Professor Ferrant', woman: true,
//         subject: 'Accounting',        what he or she teaches (the AI professor's charge follows it: src/ai/teacher.js)
//         about: '…',                   two sentences, third person (≤ 240)
//         hello: '…' },                 first person: what they teach, and one human touch (≤ 150)
//       lang: 'es-ES',                  language rooms only: the language the room speaks (BCP 47)
//     },
//   };
//   A room has one professor and holds 4–7 classes.
//
//   export const CLASSES = [
//     { id: 'acct201',                  the key everything else uses (the save, the lessons' file): its code in
//                                         lower case, the space taken out
//       code: 'ACCT 201',               as the board and the catalogue print it
//       title: 'Intermediate Accounting I',   ≤ 44 letters
//       level: 'intermediate',          'basic' (100s) | 'intermediate' (200s) | 'advanced' (300s and up)
//       room: 'ferrant',                the classroom it is taught in — one room; the room says which hall
//       needs: ['acct101'],             class ids to finish first: real prerequisites only, 0–2 of them
//       blurb: '…',                     one or two sentences: what it is (≤ 240)
//       learn: ['…', '…', '…'],         what you can do at the end of it, three or four (each ≤ 90)
//       world: '…' },                   how it carries into real life — the reason to take it (≤ 200)
//   ];
//   How many lessons a class has is NOT written here: it is read from what is on
//   the shelf (./lessons/manifest.js, written by scripts/lessons-sync.mjs).
//
//   export const MAJORS = [
//     { id: 'accounting', name: 'Accounting' (≤ 50), hallId: 'ledger', open: true,
//       about: '…',                     one sentence (≤ 160)
//       likes: ['numbers', 'money', 'puzzle'],   2–4 of MARKS (university.js): what a counselor's questions add to
//       degree: ['bus101', 'acct101', …],  8–13 class ids in the order best taken, shared foundations first
//                                         (where a peak's core and a major's own classes come to more,
//                                         the degree takes the part of the core that major needs most)
//       minor: ['acct101', …],          5 of them: the heart of the subject
//       careers: ['Staff accountant', 'Auditor', …],   3–5 real job titles (each ≤ 40)
//       kind: 'professional',           only a professional doctorate (the J.D.): its degree may run to 16
//       also: ['engineering'] },        other peaks whose counselors list it too (cross-listed)
//   ];
//   General education (ENG 101 and 102) is in no degree but English's own:
//   programOf() adds it to every one. A class another peak teaches is named by
//   its id and never written twice — the shared classes and the one file each
//   lives in are listed in scripts/catalogue-check.mjs (REGISTRY).
//
//   export const PATHS = [              the roads to a licensed profession that begin on this peak
//     { id: 'cpa', title: 'How to become a CPA', steps: ['…', '…'] },   5–8 real steps, each ≤ 160 letters
//   ];
//
// Everything a player reads is plain modern American English, and nothing in a
// subject is medieval. A professor's own story names no year, century or real
// country (the subject itself may, of course).
//
// ---- WHAT IS EXPORTED --------------------------------------------------------
//
// The data files' HALLS, ROOMS, CLASSES, MAJORS and PATHS joined, each entry
// given `campus`; a class also `lessons` (a number: 0 while its lessons are
// still being written), a major also `hall` (its hall's name, in words), and a
// hall with no `where` yet "on <its peak>". With them, university.js's own
// (UNIVERSITY, COUNSELOR, LEVELS, CAMPUSES, RING, GEN_ED, MARKS, PICKING,
// DOCTORAL, JOB_HUNT, MAJOR_ALIASES) and the helpers below.

import { MANIFEST } from './lessons/manifest.js';
import { UNIVERSITY, COUNSELOR, LEVELS, CAMPUSES, RING, GEN_ED, MARKS, PICKING, DOCTORAL, JOB_HUNT, MAJOR_ALIASES } from './catalogue/university.js';
import * as tech from './catalogue/tech.js';
import * as commons from './catalogue/commons.js';
import * as commonsSciences from './catalogue/commons-sciences.js';
import * as commonsSocial from './catalogue/commons-social.js';
import * as commonsArts from './catalogue/commons-arts.js';
import * as languagesA from './catalogue/languages-a.js';
import * as languagesB from './catalogue/languages-b.js';
import * as law from './catalogue/law.js';
import * as business from './catalogue/business.js';
import * as construction from './catalogue/construction.js';
import * as engineeringA from './catalogue/engineering-a.js';
import * as engineeringB from './catalogue/engineering-b.js';
import * as techMore from './catalogue/tech-more.js';
import * as healthA from './catalogue/health-a.js';
import * as healthB from './catalogue/health-b.js';
import * as sports from './catalogue/sports.js';
import * as farming from './catalogue/farming.js';

export { UNIVERSITY, COUNSELOR, LEVELS, CAMPUSES, RING, GEN_ED, MARKS, PICKING, DOCTORAL, JOB_HUNT, MAJOR_ALIASES };

// The data files, in the order they are joined — which is the order of CLASSES
// and MAJORS, and the game leans on it: a newcomer with no major begins at the
// first class on the list, and the library's shelves stand in its order
// (books.js). So the two files of what was taught before the Ten Peaks come
// first, their classes in the order they always had (CS and SE, then English),
// and the rest follow peak by peak round the ring.
const FILES = [
  tech, commons,
  commonsSciences, commonsSocial, commonsArts,
  languagesA, languagesB,
  law, business, construction,
  engineeringA, engineeringB,
  techMore,
  healthA, healthB,
  sports, farming,
];

// how many lessons a class has on the shelf (0: they are still being written)
export const lessonCount = (classId) => (Object.hasOwn(MANIFEST, classId) ? MANIFEST[classId] : 0);

export const HALLS = {};
export const ROOMS = {};
export const CLASSES = [];
export const MAJORS = [];
export const PATHS = [];
// The joining is forgiving — a file half written must not stop the game from
// loading: what is not an entry is left out, and a list that is missing is
// empty. (What is wrong with a file is the checker's to say, not the game's.)
const listOf = (v) => (Array.isArray(v) ? v : []);
const entriesOf = (v) => Object.entries(v && typeof v === 'object' ? v : {}).filter(([, it]) => it && typeof it === 'object');
const rowsOf = (v) => listOf(v).filter((it) => it && typeof it === 'object');
for (const file of FILES) {
  const campus = file.CAMPUS;
  // a hall whose way has not been written yet (it is, when the hall is built) is at least on its peak
  for (const [id, hall] of entriesOf(file.HALLS)) HALLS[id] = { ...hall, where: hall.where ?? `on ${CAMPUSES[campus]?.name ?? 'the mountain'}`, campus };
  for (const [id, room] of entriesOf(file.ROOMS)) ROOMS[id] = { ...room, campus };
  for (const c of rowsOf(file.CLASSES)) CLASSES.push({ ...c, needs: listOf(c.needs), learn: listOf(c.learn), campus, lessons: lessonCount(c.id) });
  for (const m of rowsOf(file.MAJORS)) MAJORS.push({ ...m, likes: listOf(m.likes), campus });
  for (const p of rowsOf(file.PATHS)) PATHS.push({ ...p, steps: listOf(p.steps), campus });
}
// a major's hall in words, as the counselor and the catalogue say it ("Taught in the Scriptorium")
for (const m of MAJORS) m.hall ??= HALLS[m.hallId]?.name ?? CAMPUSES[m.campus]?.name ?? UNIVERSITY.short;

// Each list's entries by id, so that a lookup does not walk hundreds of classes.
// The first of an id is the one found, as in the list itself; and what a bench
// adds to a list afterwards is still found, the slow way.
function indexOf(list) {
  const index = new Map();
  for (const it of list) if (!index.has(it.id)) index.set(it.id, it);
  return (id) => index.get(id) ?? list.find((it) => it.id === id) ?? null;
}
const findClass = indexOf(CLASSES);
const findMajor = indexOf(MAJORS);
const findPath = indexOf(PATHS);

export const classById = (id) => findClass(id);
// a major by its id, or by an id it used to go by (MAJOR_ALIASES); null for one the
// catalogue does not hold — a save may name a major that is gone, or not written yet
export function majorById(id) {
  const old = typeof id === 'string' && Object.hasOwn(MAJOR_ALIASES, id) ? MAJOR_ALIASES[id] : null;
  return findMajor(id) ?? (old ? findMajor(old) : null);
}

// is this class general education?
export const isGenEd = (id) => GEN_ED.classes.includes(id);
// an open major's own classes (its degree), in order; [] for a major with none
export const degreeOf = (majorId) => {
  const m = majorById(majorId);
  return m?.open ? [...(m.degree ?? [])] : [];
};
// everything a major asks of a student: its degree, then the general education it does not
// already hold; with no open major, general education alone
export const programOf = (majorId) => {
  const own = degreeOf(majorId);
  return [...own, ...GEN_ED.classes.filter((id) => !own.includes(id))];
};
// Everything a student has taken on (RUNTIME §4): his major's program (programOf), then
// his minor's classes and his doctorate's, each class once, in that order. `book` is the
// save's `school` ({ major, minor, phd: { field } }); a minor or a field the catalogue
// does not hold adds nothing. (Added by the advising work, 2026-12-03: programOf knows
// only the major.)
// A doctorate's degree ATTESTED on his word (phd.attested: he finished it elsewhere) is
// done already, its general education with it: those classes are left out, unless a
// different major of his here or his minor still asks for them — so "what comes next"
// is the Graduate College, everywhere the plan is read (the counselor, the notebook,
// the library's "what to read next", the study deck).
export function planOf(book = null) {
  const out = programOf(book?.major ?? null);
  const add = (ids) => {
    for (const id of ids) if (!out.includes(id)) out.push(id);
  };
  if (book?.minor) add(minorOf(book.minor));
  if (book?.phd?.field) add(doctorateOf(book.phd.field));
  const field = majorById(book?.phd?.field)?.id ?? null;
  if (!book?.phd?.attested || !field) return out;
  const major = majorById(book?.major)?.id ?? null;
  const attested = new Set(programOf(field));
  const still = new Set([...(major && major !== field ? programOf(major) : []), ...minorOf(book?.minor)]);
  return out.filter((id) => !attested.has(id) || still.has(id));
}
// the open majors a class counts toward (general education counts toward every one)
export const majorsOfClass = (id) => MAJORS.filter((m) => m.open && (isGenEd(id) || (m.degree ?? []).includes(id)));
// classes as a line of codes, runs of three or more shortened:
// ['eng101' … 'eng104'] → 'ENG 101–104'; CS 101–104 and 201–203 → 'CS 101–104, CS 201–203'
// (signs.js codeList does the same for the signs, from codes)
export function codeRange(ids) {
  const parsed = ids.map((id) => classById(id)?.code).filter(Boolean).map((c) => {
    const m = /^(.*?)(\d+)$/.exec(c);
    return m ? { pre: m[1], n: +m[2], c } : { pre: c, n: NaN, c };
  });
  const out = [];
  for (let i = 0; i < parsed.length; ) {
    let j = i;
    while (j + 1 < parsed.length && parsed[j + 1].pre === parsed[i].pre && parsed[j + 1].n === parsed[j].n + 1) j++;
    if (j - i >= 2) out.push(`${parsed[i].c}–${parsed[j].n}`);
    else for (let k = i; k <= j; k++) out.push(parsed[k].c);
    i = j + 1;
  }
  return out.join(', ');
}

// general education's classes as words: 'ENG 101 and 102' (a pair reads badly
// with a comma in a sentence's middle)
export function genEdCodes() {
  const codes = GEN_ED.classes.map((id) => classById(id)?.code).filter(Boolean);
  if (codes.length !== 2) return codeRange(GEN_ED.classes);
  const [a, b] = codes.map((c) => /^(.*?)(\d+)$/.exec(c));
  return a && b && a[1] === b[1] ? `${codes[0]} and ${b[2]}` : `${codes[0]} and ${codes[1]}`;
}

// which hall a class is taught in (HALLS' key), a hall's classes and its rooms
export const hallOfClass = (id) => ROOMS[classById(id)?.room]?.hall ?? null;
export const classesOfHall = (hall) => CLASSES.filter((c) => ROOMS[c.room]?.hall === hall);
export const roomsOfHall = (hall) => Object.keys(ROOMS).filter((r) => ROOMS[r].hall === hall);

// The first class for a student: an open major's own first class (the first of
// its degree that is in the catalogue), else general education's first.
// { major } as the save keeps it (state.js school()).
export function firstClassFor({ major = null } = {}) {
  return degreeOf(major).find((id) => classById(id)) ?? GEN_ED.start[0];
}

// The hall a student is pointed to (HALLS' key): the hall of his first class.
// (The Scriptorium, should the catalogue ever lack that class: general education is taught there.)
export const hallFor = (book) => hallOfClass(firstClassFor(book ?? {})) ?? 'en';

// ---- the peaks ----

// which peak a hall, a room, a class or a major is on (CAMPUSES' key; null for a stranger)
export const campusOfHall = (hall) => HALLS[hall]?.campus ?? null;
export const campusOfRoom = (room) => ROOMS[room]?.campus ?? null;
export const campusOfClass = (id) => classById(id)?.campus ?? null;
export const campusOfMajor = (id) => majorById(id)?.campus ?? null;

// a peak's halls and rooms (their ids) and its classes
export const hallsOfCampus = (campus) => Object.keys(HALLS).filter((h) => HALLS[h].campus === campus);
export const roomsOfCampus = (campus) => Object.keys(ROOMS).filter((r) => ROOMS[r].campus === campus);
export const classesOfCampus = (campus) => CLASSES.filter((c) => c.campus === campus);
// a peak's majors: its own, then — unless `cross` is false — the ones another peak
// teaches that its counselor lists too (MAJORS[].also)
export function majorsOfCampus(campus, { cross = true } = {}) {
  const own = MAJORS.filter((m) => m.campus === campus);
  return cross ? [...own, ...MAJORS.filter((m) => m.campus !== campus && (m.also ?? []).includes(campus))] : own;
}

// ---- a minor, a doctorate, and work ----

// a major taken as a minor: its five classes ([] for a major with none)
export const minorOf = (majorId) => [...(majorById(majorId)?.minor ?? [])];
// what a PhD in a field asks: that field's degree, then the Graduate College's classes
export const doctorateOf = (majorId) => {
  const own = degreeOf(majorId);
  return [...own, ...DOCTORAL.classes.filter((id) => !own.includes(id))];
};
// the jobs a major leads to, as they are called
export const careersOf = (majorId) => [...(majorById(majorId)?.careers ?? [])];
// the road maps to a licensed profession (a peak's PATHS)
export const pathById = (id) => findPath(id);
export const pathsOfCampus = (campus) => PATHS.filter((p) => p.campus === campus);

// ---- a room ----

// the kind of lab or display room a classroom is (a free word), or null for a plain one
export const labOf = (room) => ROOMS[room]?.lab ?? null;
// the places in a room a lesson can send him to: every room has at least a demonstration table
export const stationsOf = (room) => {
  const list = ROOMS[room]?.stations;
  return Array.isArray(list) && list.length ? [...list] : ['the demonstration table'];
};
// the language a class's room speaks (BCP 47: 'es-ES'), or null where the lessons are in English
export const langOf = (classId) => ROOMS[classById(classId)?.room]?.lang ?? null;
