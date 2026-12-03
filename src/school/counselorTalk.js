import { runTalk } from '../ui/talk.js';
import { MAJORS, PICKING, GEN_ED, UNIVERSITY, COUNSELOR, HALLS, ROOMS, majorById, classById, hallFor, firstClassFor, codeRange } from './catalogue.js';
import { school, enroll, heroName, metProfessor, meetProfessor } from '../state/state.js';

// The counselor at the gate of Highstrand University: the first person he
// meets on the summit. The first time, she congratulates him on making the
// journey, then asks the owner's question (2026-12-02): does he already have a
// major in mind, would he like help picking one, or would he rather enroll in
// general education? Each way ends with where to go: the hall of his first
// class — the Hall of Computer Science, east across the Great Lawn (Computer
// Science and Software Engineering), or the Scriptorium (the Hall of English),
// west of it. General education — ENG 101 to 104, which every major takes — is
// downstairs in the Scriptorium, and she says so to everyone (2026-12-03).
// After that, a visit is a word of welcome, directions, or a change of major.
// Every hall, room, class and professor she names is read from the catalogue
// (catalogue.js).
//
//   counsel({ onVoice, onHall }) → Promise<'hall' | null>   'hall': show him the way to a hall
//       onHall(hall): which hall she pointed him to ('cs' | 'en'), told just
//       before the promise resolves with 'hall' — always hallFor(school()),
//       the hall of the first class he should take
//   counselorTalk(t) → Promise<'hall' | null>   her script alone, for any speech box (or a stub)
//
// Her name is Maren. She speaks plainly, warmly, and briefly.

export { COUNSELOR };

export function counsel({ onVoice, onHall } = {}) {
  let point = null;
  return runTalk(
    async (t) => {
      point = await counselorTalk(t);
    },
    { onVoice }
  ).then(() => {
    if (point) onHall?.(hallFor(school()));
    return point;
  });
}

// Her script, for the speech box (runTalk's `t`): → 'hall' | null. Exported so
// it can be run against a stub box in plain node (every way in, every line's length).
export async function counselorTalk(t) {
  const say = (text, opts) => t.say(COUNSELOR.short, text, opts);
  const you = heroName();
  if (meetProfessor('counselor')) {
    await say(`Welcome to ${UNIVERSITY.name}${you ? `, ${you}` : ''}! You made it all the way up the Grimfells.`);
    await say('Congratulations on starting this. Most people only talk about learning something new. You came.');
    await say('I’m Maren, the counselor here. Part of my job is making sure nobody gets lost — on the campus or in their studies.');
    await choose(say);
    await say('Sit at any desk in a classroom and your professor will begin. Ask questions any time — just hold V and speak.');
    await say('Write things down, too. Your notebook goes with you — even out of here, into the real world.');
    return 'hall';
  }
  const book = school();
  const major = book?.major ? majorById(book.major) : null;
  const r = await say(`${you ? `${you}! ` : ''}Good to see you again. How are the studies going?`, {
    replies: ['Where do I go for class?', major ? `I’d like to change my major (now ${major.name})` : 'I’d like to choose a major', 'Just saying hello'],
  });
  if (r === 0) {
    await directions(say, book);
    return 'hall';
  }
  if (r === 1) {
    await choose(say, true);
    return 'hall';
  }
  await say(pickOne(['Keep going — a little every day beats a lot once in a while.', 'Proud of you for coming back. That’s the hard part.', 'Don’t forget your notebook. Future you will thank you.']));
  return null;
}

const pickOne = (list) => list[Math.floor(Math.random() * list.length)];
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const lower = (s) => s.charAt(0).toLowerCase() + s.slice(1);

// "the Scriptorium — the Hall of English —" / "the Hall of Computer Science"
const hallName = (h) => (HALLS[h].also ? `${HALLS[h].name} — ${lower(HALLS[h].also)} —` : HALLS[h].name);
const floorWord = (room) => (ROOMS[room].floor ? 'upstairs' : 'downstairs');

// where a class is taught, in a sentence's middle: "in the Quill Room, downstairs in the Scriptorium"
// (short: "in the Quill Room of the Scriptorium")
function placeOf(classId, short = false) {
  const c = classById(classId);
  const room = ROOMS[c.room];
  return short ? `in ${room.name} of ${HALLS[room.hall].name}` : `in ${room.name}, ${floorWord(c.room)} in ${HALLS[room.hall].name}`;
}

// the way to a hall: "The Hall of Computer Science, east across the Great Lawn, the one with the copper dome."
// or "The Scriptorium — the Hall of English — west of the Great Lawn, up the stone steps."
function wayTo(h) {
  const H = HALLS[h];
  return `${cap(hallName(h))}${H.also ? ' ' : ', '}${H.where}${H.mark ? `, ${H.mark}` : ''}.`;
}

// Her box holds about 118 letters (two rows, whatever his name).
const MAX = 118;
// a line, and a short sentence after it only if the two still fit her box
const withTail = (line, tail) => (`${line} ${tail}`.length <= MAX ? `${line} ${tail}` : line);
// two sentences said as one line when they fit, else one after the other
async function sayFit(say, a, b) {
  if (`${a} ${b}`.length <= MAX) return say(`${a} ${b}`);
  await say(a);
  return say(b);
}

// "Where do I go for class?" — the hall of his major, or general education's two
async function directions(say, book) {
  const m = majorById(book?.major);
  if (m?.open && m.hallId) {
    await say(withTail(wayTo(m.hallId), 'Basic classes downstairs, the rest upstairs.'));
    const H = HALLS[m.hallId];
    if (H.catalogue) await say(`The course catalogue is ${H.catalogue}.`);
    await genEdNote(say, m);
    return;
  }
  await say(`Your first classes are general education: ${codeRange(GEN_ED.classes)}, ${GEN_ED.where}.`);
  await genEdWhere(say);
}

// every major takes general education: where it is, and what it is to this major
async function genEdNote(say, m) {
  const range = codeRange(GEN_ED.classes);
  if (m.hallId === ROOMS[classById(GEN_ED.classes[0]).room].hall) {
    await say(`${range} are your general education too — every student takes them, whatever the major.`);
    return;
  }
  await say(withTail(`Every major also takes general education: ${range}, ${GEN_ED.where}.`, 'Fit them in alongside.'));
}

// the owner's three ways in
async function choose(say, changing = false) {
  const r = await say(changing ? 'Of course. Do you know what you’d like, or shall we work it out together?' : 'So tell me: do you have a major in mind, would you like help picking one, or shall we start with general education?', {
    replies: ['I already have a major in mind', 'Help me pick one', 'Enroll me in general education'],
  });
  if (r === 0) return pickMajor(say);
  if (r === 1) return helpPick(say);
  return genEd(say);
}

async function pickMajor(say) {
  const r = await say('Which one?', { replies: MAJORS.map((m) => `${m.name}${m.open ? '' : ' (hall being built)'}`) });
  await settle(say, MAJORS[r]);
}

// a major chosen: enrolled, and told where it is taught
async function settle(say, m) {
  enroll({ major: m.id });
  if (m.open && m.hallId) {
    const first = classById(firstClassFor({ major: m.id }));
    const teacher = ROOMS[first.room].teacher;
    await sayFit(say, `${m.name} — wonderful.`, m.about);
    await say(withTail(`Its hall is open: ${wayTo(m.hallId).replace(/^The /, 'the ')}`, 'The library is behind the waterfall.'));
    await say(`Start with ${first.code}, ${first.title}, in ${ROOMS[first.room].name} ${floorWord(first.room)}. ${teacher.short} will look after you.`);
    await genEdNote(say, m);
  } else {
    await sayFit(say, `${m.name} — a fine choice.`, m.about);
    await say(`${cap(m.hall)} is still being built — you’ll see its scaffolding on the way in.`);
    await say(`Until it opens, start with general education: ${codeRange(GEN_ED.classes)} count toward every major.`);
    await genEdWhere(say);
  }
}

async function helpPick(say) {
  await say('Happily. A few quick questions — there are no wrong answers.');
  const score = Object.fromEntries(MAJORS.map((m) => [m.id, 0]));
  for (const q of PICKING) {
    const r = await say(q.ask, { replies: q.replies.map((x) => x.say) });
    for (const mark of q.replies[r].marks) for (const m of MAJORS) if (m.likes.includes(mark)) score[m.id] += 1;
  }
  const ranked = [...MAJORS].sort((a, b) => score[b.id] - score[a.id] || (b.open ? 1 : 0) - (a.open ? 1 : 0));
  const [a, b] = ranked;
  const first = `From what you’ve told me, I’d look first at ${a.name}: ${lower(a.about)}`;
  if (first.length <= MAX) await say(first);
  else await sayFit(say, `From what you’ve told me, I’d look first at ${a.name}.`, a.about);
  const second = `${b.name} could suit you too: ${lower(b.about)}`;
  if (second.length <= MAX) await say(second);
  else await sayFit(say, `${b.name} could suit you too.`, b.about);
  const r = await say('What do you think?', { replies: [`${a.name} sounds right`, `${b.name} sounds right`, 'I’ll think about it — general education for now'] });
  if (r === 2) return genEd(say);
  await settle(say, r === 0 ? a : b);
}

async function genEd(say) {
  enroll({ major: null, track: 'gened' });
  await sayFit(say, 'General education it is.', GEN_ED.about);
  await genEdWhere(say);
  await say('Whenever a subject catches you, come and tell me. Choosing a major later is perfectly normal.');
}

// general education's first two classes, and where each is taught
async function genEdWhere(say) {
  const [c1, c2] = GEN_ED.start.map(classById);
  const h1 = ROOMS[c1.room].hall;
  const h2 = ROOMS[c2.room].hall;
  await sayClass(say, `Start with ${c1.code}, ${c1.title},`, c1.id);
  if (h2 === h1) await say(`Then ${c2.code}, ${c2.title}, in ${ROOMS[c2.room].name}, ${floorWord(c2.room)} in the same hall.`);
  else await sayClass(say, `Then ${c2.code}, ${c2.title},`, c2.id);
}

// "Start with ENG 101, Writing Clearly," + where it is taught and the way there, in one line or two
async function sayClass(say, head, classId) {
  const where = HALLS[ROOMS[classById(classId).room].hall].where;
  const long = `${head} ${placeOf(classId)} — ${where}.`;
  const short = `${head} ${placeOf(classId, true)} — ${where}.`;
  if (long.length <= MAX) return say(long);
  if (short.length <= MAX) return say(short);
  return sayFit(say, `${head} ${placeOf(classId, true)}.`, `It’s ${where}.`);
}
