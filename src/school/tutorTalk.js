import { runTalk } from '../ui/talk.js';
import { fit } from './counselorTalk.js';
import { TUTORS, tutorById, tutorOfClass } from './tutors.js';
import { classById } from './catalogue.js';
import { lessonCount, lessonIds, classOfLesson, loadLessons, lessonById } from './lessons/index.js';
import { lessonsDone, heroName, meetProfessor, myProgram, homeworkWaiting } from '../state/state.js';

// The tutors of the Quiet Rooms, in the speech box (The Tutors and the Quiet
// Rooms, 2026-12-13): E at a tutor's table, and main.js stages the talk (talkTo)
// and runs this. The first time, the tutor says who they are and what they
// take; after that, "What shall we work on?" — a lesson, getting ready for a
// test, homework, or where to work in private. A lesson, a test or homework
// asks which class: his classes in THIS tutor's field (those with a lesson
// heard, the latest first, then the rest of his plan), a page of five at a
// time; a class of another field is sent to its own tutor, by name and table.
// The choice is handed back, and main.js opens the tutor's sheet on it
// (tutorSheet.js openTutor). Every line within the box's two rows (118 letters
// with a 20-letter name); every reply within 60. A talk pays nothing.
//
//   talkWithTutor({ tutorId, onVoice }) → Promise<{ mode: 'lesson' | 'test' | 'homework', classId, lessonId? } | null>
//   tutorTalk(t, { tutorId }) → the same, as a script for runTalk (talk.js) — for the benches' stub box
//   tutorLines() → every fixed line a tutor can say (for the benches to measure)
//   TABLES — where each tutor's table is, as said ("the middle table")

export const MAX = 118;
export const REPLY_MAX = 60;
const PAGE = 5; // classes a page of the picker
const LISTED = 15; // classes offered at most (three pages)

// where each table is, from the west (tutors.js `table`): the archway is on the north, the tables in a row
export const TABLES = ['the west table', 'the middle table', 'the east table'];
const tableOf = (T) => TABLES[T.table] ?? 'their table';

// each tutor's own words
const WORDS = {
  ines: {
    first: (you) => `Hello${you ? `, ${you}` : ''}! Pull up a chair. I’m Ines Duarte, one of the tutors here.`,
    hello: (you) => [`${you ? `${you}! ` : ''}Good to see you. What are we working on today?`, `${you ? `Hi, ${you}. ` : 'Hi. '}Sit down — what shall we work on?`],
    tip: 'One thing I tell everyone: write every step, even the easy ones. That’s where the mistakes hide.',
    bye: ['Good luck. Come back any time — I’m here most hours.', 'Write every step. It works, I promise.', 'Short and often beats long and once. See you soon.'],
  },
  theo: {
    first: (you) => `Oh — hello${you ? `, ${you}` : ''}! Have a seat. I’m Theo Lindqvist. I tutor here, between chapters of my thesis.`,
    hello: (you) => [`${you ? `${you}! ` : ''}Welcome back. What shall we work on?`, `${you ? `Hello again, ${you}. ` : 'Hello again. '}Sit down — what’s on your desk today?`],
    tip: 'My one piece of advice: read it out loud. Your ear catches what your eye skims past.',
    bye: ['Go well. Read one page tonight — just one.', 'Come back any time. I’ll be here, buried in old letters.', 'Good work today. Say it out loud once more on the way home.'],
  },
  hana: {
    first: (you) => `Hi${you ? `, ${you}` : ''}! Come in and sit down. I’m Hana Mensah, one of the tutors.`,
    hello: (you) => [`${you ? `${you}! ` : ''}Good to see you again. What are we working on?`, `${you ? `Hey, ${you}. ` : 'Hey. '}Take a seat — what can I help with?`],
    tip: 'My rule: if you can explain it to a friend in two sentences, you know it.',
    bye: ['Good luck — you’ve got this.', 'Come back before the test, not the night before.', 'See you soon. Explain it to someone tonight.'],
  },
};

const MENU = ['A lesson', 'Getting ready for a test', 'My homework', 'Where can I work in private?', 'Goodbye'];
const PRIVATE = [
  'Across the passage there are two study rooms, each with its own door and a big whiteboard on the far wall.',
  'Shut the door, sit at the table and write on the board. It keeps what you write, so you can come back to it.',
  'Sitting at the table there, your homework and your practice are at hand too. And it’s quiet.',
];
const NOTHING_YET = [
  'You haven’t started a class yet. Hear a first lesson in class, then come back, and we’ll go over it together.',
  'The counselor at the gate can tell you where your first class meets.',
];

const pick = (list) => list[Math.floor(Math.random() * list.length)];
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

// "MATH 101 · College Algebra", cut at a word to fit a reply button
export function classLabel(c) {
  const whole = `${c.code} · ${c.title}`;
  if (whole.length <= REPLY_MAX) return whole;
  const room = REPLY_MAX - c.code.length - 4;
  const cut = c.title.slice(0, room).replace(/\s+\S*$/, '');
  return `${c.code} · ${cut || c.title.slice(0, room)}…`;
}

// his classes, the latest heard first, then the rest of his plan (classes with lessons written)
export function hisClasses() {
  const heard = [];
  for (const id of lessonsDone()) {
    const c = classOfLesson(id);
    if (classById(c) && !heard.includes(c)) heard.push(c);
  }
  heard.reverse();
  const plan = (myProgram() ?? []).filter((id) => classById(id) && lessonCount(id) > 0 && !heard.includes(id));
  return { heard, plan };
}

// the lesson to open a class on: the latest he has heard, else its first
export function lessonToOpen(classId) {
  const done = new Set(lessonsDone());
  const ids = lessonIds(classId);
  for (let i = ids.length - 1; i >= 0; i--) if (done.has(ids[i])) return ids[i];
  return ids[0] ?? null;
}

// "For HIST 101, see Theo — the middle table."
export function sendTo(classId) {
  const c = classById(classId);
  const T = tutorOfClass(classId);
  if (!c || !T) return 'That one I can’t place. Ask the librarian.';
  return `For ${c.code}, see ${T.short} — ${tableOf(T)}.`;
}

// a long list a page at a time (the counselor's way): entries [{ label, value }], tails on every page
async function menu(say, ask, entries, tails) {
  const pages = [];
  for (let i = 0; i < entries.length; i += PAGE) pages.push(entries.slice(i, i + PAGE));
  if (!pages.length) pages.push([]);
  let p = 0;
  for (;;) {
    const list = pages[p];
    const paging = pages.length > 1;
    const replies = [...list.map((e) => e.label), ...(paging ? [p < pages.length - 1 ? `More… (page ${p + 2} of ${pages.length})` : 'Back to the first page'] : []), ...tails.map((e) => e.label)];
    const r = await say(ask, { replies });
    if (r < list.length) return list[r].value;
    if (paging && r === list.length) {
      p = (p + 1) % pages.length;
      continue;
    }
    return tails[r - list.length - (paging ? 1 : 0)].value;
  }
}

const ASKS = {
  lesson: 'Which class shall we go over?',
  test: 'Which class has a test coming up?',
  homework: 'Homework for which class?',
};

// which class: → a class id of this tutor's, or null (back to the menu)
async function whichClass(T, say, sayAll, mode) {
  const { heard, plan } = hisClasses();
  const pool = mode === 'homework' ? heard : [...heard, ...plan];
  const mine = pool.filter((id) => tutorOfClass(id)?.id === T.id).slice(0, LISTED);
  const others = pool.filter((id) => tutorOfClass(id) && tutorOfClass(id).id !== T.id);
  if (!mine.length) {
    if (!pool.length) {
      for (const line of mode === 'homework' ? ['You’ve no homework yet: it comes with each lesson you hear in class.', NOTHING_YET[1]] : NOTHING_YET) await say(line);
      return null;
    }
    await sayAll(`None of your classes${mode === 'homework' ? ' with homework' : ''} are mine, I’m afraid. ${sendTo(others[0])}`);
    const rest = [...new Set(others.slice(1).map((id) => tutorOfClass(id).id))].filter((id) => id !== tutorOfClass(others[0]).id);
    if (rest.length) {
      const R = tutorById(rest[0]);
      await say(`${R.short} — ${tableOf(R)} — takes the others.`);
    }
    return null;
  }
  const tails = [...(others.length ? [{ label: 'A class of another field', value: 'other' }] : []), { label: 'Never mind', value: null }];
  const got = await menu(say, ASKS[mode], mine.map((id) => ({ label: classLabel(classById(id)), value: id })), tails);
  if (got !== 'other') return got;
  const list = others.slice(0, LISTED).map((id) => ({ label: classLabel(classById(id)), value: id }));
  const which = await menu(say, 'Which one? I’ll tell you who takes it.', list, [{ label: 'Never mind', value: null }]);
  if (which) await sayAll(sendTo(which));
  return null;
}

export async function tutorTalk(t, { tutorId }) {
  const T = tutorById(tutorId);
  if (!T) return null;
  const W = WORDS[T.id];
  const you = heroName();
  const say = (text, opts) => t.say(T.short, text, opts);
  // a text said as the lines the box will take, the replies with the last
  const sayAll = async (text, opts = {}) => {
    const lines = fit(text, MAX);
    const { replies, ...rest } = opts;
    for (let i = 0; i < lines.length - 1; i++) await say(lines[i], rest);
    return say(lines[lines.length - 1], opts);
  };

  let ask;
  if (meetProfessor(`tutor:${T.id}`)) {
    await t.say('A tutor', W.first(you));
    await say(T.about);
    await sayAll(`I take the classes of ${T.field}.`);
    const others = TUTORS.filter((x) => x.id !== T.id);
    await say(`For the rest, see ${others.map((x) => `${x.short} at ${tableOf(x)}`).join(' or ')}.`);
    await say('Bring me a lesson to go over, a test coming up, or your homework. It’s free — that’s what we’re here for.');
    await say(W.tip);
    ask = 'So — what shall we work on?';
  } else ask = pick(W.hello(you));

  for (let turn = 0; turn < 12; turn++) {
    const r = await say(ask, { replies: MENU });
    if (r === 4) {
      await say(pick(W.bye));
      return null;
    }
    if (r === 3) {
      for (const line of PRIVATE) await say(line);
      ask = 'Anything else?';
      continue;
    }
    const mode = r === 0 ? 'lesson' : r === 1 ? 'test' : 'homework';
    const classId = await whichClass(T, say, sayAll, mode);
    if (!classId) {
      ask = 'Anything else I can help with?';
      continue;
    }
    const c = classById(classId);
    // (its lessons fetched while the tutor finds them: an ellipsis under the name)
    await t.wait(T.short, loadLessons(classId));
    if (mode === 'lesson') {
      const lessonId = lessonToOpen(classId);
      const L = lessonById(lessonId);
      const n = Number(String(lessonId).split('-').pop());
      const heard = lessonsDone().includes(lessonId);
      await sayAll(L ? `${heard ? 'Let’s go over' : 'Let’s look at'} ${c.code}, lesson ${n}: “${L.title}”. Pick any other lesson at the top.` : `Let’s go over ${c.code}. Pick a lesson at the top.`);
      return { mode, classId, lessonId };
    }
    if (mode === 'test') {
      await sayAll(`Good — let’s get you ready for the ${c.code} final test. First, where you stand.`);
      return { mode, classId };
    }
    const waiting = homeworkWaiting().filter((id) => classOfLesson(id) === classId);
    if (waiting.length) {
      const n = Number(String(waiting[0]).split('-').pop());
      await sayAll(`You have ${waiting.length === 1 ? 'a practice set' : `${waiting.length} practice sets`} waiting for ${c.code}. Let’s start with lesson ${n}’s.`);
      return { mode, classId, lessonId: waiting[0] };
    }
    await sayAll(`No practice sets waiting for ${c.code} — so let’s look at its real-life homework together.`);
    return { mode, classId };
  }
  return null;
}

// the talk run in the speech box (main.js stages it: talkTo)
export function talkWithTutor({ tutorId, onVoice } = {}) {
  let choice = null;
  return runTalk(
    async (t) => {
      choice = await tutorTalk(t, { tutorId });
    },
    { onVoice, you: () => heroName() || 'You' }
  ).then(() => choice);
}

// every fixed line a tutor can say, with a name as long as a name may be (for the benches)
export function tutorLines(name = 'Bartholomew Ashgrove') {
  const lines = [...MENU, ...PRIVATE, ...NOTHING_YET, 'You’ve no homework yet: it comes with each lesson you hear in class.', ...Object.values(ASKS), 'Which one? I’ll tell you who takes it.', 'So — what shall we work on?', 'Anything else?', 'Anything else I can help with?', 'Bring me a lesson to go over, a test coming up, or your homework. It’s free — that’s what we’re here for.'];
  for (const T of TUTORS) {
    const W = WORDS[T.id];
    lines.push(W.first(name), W.first(''), ...W.hello(name), ...W.hello(''), W.tip, ...W.bye, T.about, ...fit(`I take the classes of ${T.field}.`, MAX));
    const others = TUTORS.filter((x) => x.id !== T.id);
    lines.push(`For the rest, see ${others.map((x) => `${x.short} at ${tableOf(x)}`).join(' or ')}.`, `${T.short} — ${tableOf(T)} — takes the others.`);
  }
  return lines.map(String);
}
