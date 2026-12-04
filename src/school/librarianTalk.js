import { runTalk } from '../ui/talk.js';
import { classById, CAMPUSES, HALLS, campusOfClass, hallOfClass } from './catalogue.js';
import { fit, placeOf } from './counselorTalk.js';
import { loadBook, currentClass, nextChapter, furtherFor } from './books.js';
import { school, lessonsDone, heroName, metProfessor, meetProfessor } from '../state/state.js';

// The librarian of the Library under the Falls: Aldous Penn, an old scholar
// in spectacles with the keys at his belt (scholars.js LOOKS.librarian). The
// first time the player speaks with him he introduces himself and says what the library is for
// (the shelves, the carrels, the computers and printers, the further-reading
// shelf). After that he asks what the player is looking for: where to find a thing,
// what to read next (by how far he has got), how the printers work — and
// answers until he says goodbye. Plain, warm and brief; every line within
// the speech box's two rows (about 118 letters).
//
//   librarianTalk(t) → Promise<point | null>   the script itself, for runTalk (talk.js)
//   talkWithLibrarian({ onVoice }) → Promise<point | null>   the same, run in the speech box
//   point: where he sent the player — a shelf id ('hall:<hall>', 'further'),
//          'carrel', 'computer', or 'campus:<peak>' for a book kept in another
//          peak's bookcase — or null (main.js may waymark it)
//
// What to read next follows his whole plan — his major, general education,
// his minor and his doctorate (books.js currentClass). This library shelves the
// books of the Commons' own halls, a run of shelves a hall (campus/library.js
// SHELF_HALL); every other class's book — Computer Science's and Software
// Engineering's too, on Coppercrown since the Ten Peaks — stands in the
// bookcase of its own peak (peaks/kit.js, shelf 'campus:<id>'), and he says so.
//   librarianLines() → Promise: the lines he would say, for the suite to measure
//
// What he should read next names a chapter, and a class's lessons are fetched
// only when wanted (lessonLoader.js): readNext() waits for that class's book,
// and in the talk Aldous thinks a moment while it comes.

export const LIBRARY = { name: 'the Library under the Falls', short: 'the Library' };
export const LIBRARIAN = { name: 'Aldous Penn', short: 'Aldous', title: 'the librarian' };

const pick = (list) => list[Math.floor(Math.random() * list.length)];

// the classes whose shelves stand in this library: since the Ten Peaks, every class of the Commons, a
// run of shelves a hall (campus/library.js SHELF_HALL, shelf 'hall:<id>'); Computer Science and Software
// Engineering went to Coppercrown with their hall, and their books to its bookcase
export const onOurShelves = (id) => !!classById(id) && campusOfClass(id) === 'commons';
// the class he is on, by his major, minor and doctorate
const classNow = (done, book) =>
  currentClass({ done, resume: book?.resume ?? null, track: book?.track ?? null, major: book?.major ?? null, minor: book?.minor ?? null, phd: book?.phd ?? null });
// every line said within the speech box (a long title is said over two)
const fitted = (lines) => lines.flatMap((l) => fit(l));
// where a class's book is: here, or in its peak's bookcase
function shelfOf(cid) {
  const c = classById(cid);
  const hall = hallOfClass(cid);
  if (onOurShelves(cid)) return { lines: [`The ${c.code} book, “${c.title}”, is on the shelves of ${HALLS[hall]?.name ?? 'its hall'} — each hall here has its own.`], point: hall ? `hall:${hall}` : null };
  const peak = campusOfClass(cid);
  return {
    lines: [`The ${c.code} book, “${c.title}”, isn’t kept here. It stands in the bookcase on ${CAMPUSES[peak]?.name ?? 'its own peak'}.`, 'Each peak keeps the books of the classes taught there. This library holds the books of the Commons’ own halls.'],
    point: `campus:${peak}`,
  };
}

// what to read next, by how far he has got: { lines, point } — once that class's book is in
export async function readNext({ done = lessonsDone(), book = school() } = {}) {
  const cid = classNow(done, book);
  if (!cid) {
    return {
      lines: ['You’ve heard every class there is! Re-read the books you liked best — they read differently the second time.', 'Then try the further-reading shelf. Those books are free online, and they never run out.'],
      point: 'further',
    };
  }
  const b = await loadBook(cid);
  const i = nextChapter(cid, done);
  const ch = b?.chapters[i ?? 0];
  const where = shelfOf(cid);
  if (!ch) {
    // (its book would not come just now: he can still say which shelf)
    const c = classById(cid);
    if (!onOurShelves(cid)) return { lines: fitted(where.lines), point: where.point };
    return { lines: fitted([`Your next book is “${c.title}”, for ${c.code}, on the shelves of ${HALLS[hallOfClass(cid)]?.name ?? 'its hall'}. Start where you left off.`]), point: where.point };
  }
  const lines = [];
  if (!done.length) {
    lines.push(`Start with the ${b.code} book, chapter 1: “${ch.title}”. A few pages, and you’ll know your way in.`);
    if (!onOurShelves(cid)) lines.push(where.lines[0]);
    const taught = `${b.author} teaches it ${placeOf(cid, 'commons')}.`;
    lines.push(taught.length <= 91 ? `Then hear it in class too. ${taught}` : taught);
  } else {
    lines.push(`Chapter ${ch.n} of the ${b.code} book: “${ch.title}”.`);
    lines.push(`Read it before ${b.author.replace(/^Professor \S+ /, 'Professor ')} teaches it, and the lesson will feel easy.`);
    if (!onOurShelves(cid)) lines.push(where.lines[0]);
    const f = furtherFor(cid)[0];
    if (f) lines.push(`And for home: ${f.title}, on the further-reading shelf. It goes well with ${b.code}.`);
  }
  return { lines: fitted(lines), point: where.point };
}

// where to find a thing: { replies, answers: [{ lines, point }] }
function whereTo() {
  const book = school();
  const cid = classNow(lessonsDone(), book);
  const c = cid ? classById(cid) : null;
  const here = c ? shelfOf(cid) : null;
  return {
    replies: [c ? `The book for ${c.code}` : 'The class books', 'Another peak’s books', 'Real books to read at home', 'A quiet place to study', 'A computer and a printer'],
    answers: [
      c
        ? { lines: fitted(here.lines), point: here.point }
        : { lines: ['Every hall of the Commons has its own shelves here. You’ve heard them all — read any you like.'], point: 'further' },
      {
        lines: [
          'This library shelves the books of the Commons’ own halls. Each peak keeps its own classes’ books.',
          'Look for the bookcase in a hall on any peak. Every book is the class itself: a chapter a lesson.',
        ],
        point: null,
      },
      { lines: ['The further-reading shelf. Every book on it is free online — open one and it goes home with you.'], point: 'further' },
      { lines: ['The carrels — the little desks with lamps. Sit at one and I’ll quiz you on what you’ve heard in class.'], point: 'carrel' },
      { lines: ['The computers are along the wall, with the printers beside them. Write, run, print — then take it from the tray.'], point: 'computer' },
    ],
  };
}

const PRINTERS = [
  'Sit at any computer. Write some code, or a page of your own — a letter, a plan, a note to a friend.',
  'Press Print and choose what to print: your code, a page, your notes, or a chapter’s summary.',
  'Then take it from the printer’s tray. It’s yours — kept with your papers, and you can download it.',
];

const GOODBYES = ['Come back any time. The books aren’t going anywhere.', 'Happy reading!', 'Ten minutes a day adds up. See you soon.'];

export async function librarianTalk(t) {
  let point = null;
  const you = heroName();
  const say = (text, opts) => t.say(LIBRARIAN.short, text, opts);
  const tell = async ({ lines, point: p }) => {
    for (const line of lines) await say(line);
    if (p) point = p;
  };
  // (the book he names is fetched first: an ellipsis under his name while it comes)
  const tellNext = async () => tell((await t.wait(LIBRARIAN.short, readNext())) ?? { lines: [], point: null });

  if (meetProfessor('librarian')) {
    await t.say('The librarian', `Welcome to ${LIBRARY.name}${you ? `, ${you}` : ''}! Mind the mist on the steps — the falls never stop.`);
    await say(`I’m ${LIBRARIAN.name}, the librarian. If it’s written down anywhere, I can help you find it.`);
    await say('Every class has a book: the class itself, each lesson a chapter, to read before or after.');
    await say('Every hall of the Commons has its shelves here: the sciences, English, the arts and more.');
    await say('Each of the other peaks keeps its books in a bookcase of its own.');
    await say('The carrels are for studying. Sit at one and I’ll quiz you on what you’ve heard in class — a few quick cards.');
    await say('The computers are yours to use: write code, build a page, write a letter. Press Print, collect it from the tray.');
    await say('And the further-reading shelf holds real books and courses, free online — to take into the real world.');
    const r = await say('Have a look around. Ask me anything.', { replies: ['Thank you — I’ll look around', 'Where should I start?'] });
    if (r === 1) await tellNext();
    return point;
  }

  let ask = `${you ? `${you}! ` : ''}Good to see you. What can I help you find?`;
  for (let turn = 0; turn < 12; turn++) {
    const r = await say(ask, { replies: ['Where do I find…?', 'What should I read next?', 'How do the printers work?', 'Goodbye'] });
    if (r === 0) {
      const w = whereTo();
      const k = await say('What are you looking for?', { replies: w.replies });
      await tell(w.answers[k]);
    } else if (r === 1) {
      await tellNext();
    } else if (r === 2) {
      for (const line of PRINTERS) await say(line);
      point = point ?? 'computer';
    } else {
      await say(pick(GOODBYES));
      return point;
    }
    ask = 'Anything else?';
  }
  return point;
}

// the talk run in the speech box (main.js stages it: talkTo)
export function talkWithLibrarian({ onVoice } = {}) {
  let point = null;
  return runTalk(
    async (t) => {
      point = await librarianTalk(t);
    },
    { onVoice, you: () => heroName() || 'You' }
  ).then(() => point);
}

// every fixed line he can say, and the ones he would say now (for a check of their lengths)
export async function librarianLines() {
  const lines = [...PRINTERS, ...GOODBYES];
  lines.push(...(await readNext()).lines);
  for (const a of whereTo().answers) lines.push(...a.lines);
  return lines;
}
