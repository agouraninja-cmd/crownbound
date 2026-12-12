import { runTalk } from '../ui/talk.js';
import { CONFIG } from '../state/config.js';
import {
  UNIVERSITY, COUNSELOR, CAMPUSES, RING, MAJORS, PICKING, GEN_ED, DOCTORAL, JOB_HUNT, HALLS, ROOMS,
  majorById, classById, majorsOfCampus, minorOf, degreeOf, pathsOfCampus, careersOf, codeRange, genEdCodes,
  hallsOfCampus, roomsOfHall, planOf, programOf, lessonCount, CLASSES,
} from './catalogue.js';
import {
  school, enroll, heroName, meetProfessor, setMajor, setMinor, dropMinor, beginPhd, leavePhd,
  tickPath, pathTicks, postDaily, calendarDays, deedsOn, dayRoom, dayFullWords,
} from '../state/state.js';
import { finishedClass, classProgress } from './progress.js';

// The counselors of Highstrand University (RUNTIME §4). Every peak has one —
// Maren at the Commons' gate, where the road from the village arrives, and
// each of the other nine its own (CAMPUSES[id].advisor) — and they all share
// this one talk, read from the catalogue:
//
//   Maren, the first time: she congratulates him on making the journey and
//   asks the owner's question (2026-12-02) — a major in mind, help picking one,
//   or general education? — then where to go.
//   A peak's counselor, the first time: who she is, what her peak teaches.
//   After that, on every peak, six things (the owner, 2026-12-03: "have the
//   counselor show you how to become a doctor or a lawyer and help you find an
//   internship or job"; "Create a PhD and a minor option as well"):
//     1 choose or change his major — this peak's majors (another peak's too),
//       or "help me pick", which scores every open major in the university;
//       general education told to every student
//     2 a minor — any major's five classes; or drop it
//     3 a doctorate — in any field: its degree (finished, or attested on his
//       honor) and then the Graduate College's four; the J.D. at Gavelrock
//     4 "How do I become a …?" — this peak's roads to a profession (PATHS), step
//       by step, each step his to tick off, the next one onto his Quest Board
//     5 an internship or a job — JOB_HUNT's steps, his major's careers, the real
//       places to look on a card he can click, a deed onto his Quest Board
//     6 where things are — his next class, a class he names (its code or its
//       title, typed: findClasses), a hall here, or another peak (by bridge, by
//       blimp) — the owner, 2026-12-07: "make it so the counselor can show you
//       where a certain class is that you are looking for"
//   A menu of more than six goes in pages ("More…"): a list is never a wall.
//
// Nothing here pays anything. A deed he posts pays as any deed does, when DONE.
//
//   counsel({ campus, onVoice, onHall }) → Promise<point | null>
//       the talk run in the speech box (main.js stages it: talkTo). `campus`:
//       the peak he is on (CAMPUSES' key; absent: the Commons). onHall(hall,
//       campus, point) is told just before a 'hall' point resolves.
//   counselorTalk(t, { campus, card }) → Promise<point | null>
//       the script alone, for any speech box (or a stub, in plain node).
//       card(links | null): show the places to look for work (JOB_HUNT.links)
//       as a card he can click, or take it down; counsel() draws it in the DOM.
//   point: where she pointed him last —
//       { point: 'hall', campus, hall, room?, cls? }   a hall (HALLS' key) on a peak: the hall
//                                         of his next class, a class he named, or one he asked for;
//                                         room and cls (ROOMS' and CLASSES' keys) when it was a class —
//                                         main.js's mark then leads on into that very room (roomway.js)
//       { point: 'peak', campus }         another peak he asked the way to
//       null                              nowhere
//
// Every line she says fits the speech box (MAX letters, whatever his name):
// a long sentence from the catalogue is said in two, never cut short (fit).

export { COUNSELOR };

export const MAX = 118; // the speech box's two rows
export const REPLY_MAX = 60; // a reply button's words
const PAGE = 6; // replies a page of a long menu

export function counsel({ campus = 'commons', onVoice, onHall } = {}) {
  let point = null;
  const card = linksCard();
  return runTalk(
    async (t) => {
      point = await counselorTalk(t, { campus, card: card.show });
    },
    { onVoice, you: () => heroName() || 'You' }
  )
    .then(() => {
      if (point?.point === 'hall') onHall?.(point.hall, point.campus, point);
      return point;
    })
    .finally(() => card.show(null));
}

// ---------- words ----------

const cap = (s) => String(s).charAt(0).toUpperCase() + String(s).slice(1);
const lower = (s) => String(s).charAt(0).toLowerCase() + String(s).slice(1);
const pickOne = (list) => list[Math.floor(Math.random() * list.length)];
const NUMBER = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
// 'a, b and c'
const andList = (xs, and = 'and') => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} ${and} ${xs[xs.length - 1]}`);
// the first label that fits a reply button
const fitLabel = (...tries) => tries.find((s) => s.length <= REPLY_MAX) ?? tries[tries.length - 1].slice(0, REPLY_MAX);

// Where a long line may be broken: a sentence's end (not an abbreviation's dot:
// "U.S.", "e.g.", "Dr."), else a clause's (", " "; " ": " " — "), else a space.
const ABBREV = /(?:\b[A-Z]\.[A-Z]\.|\be\.g\.|\bi\.e\.|\b(?:Dr|Mr|Ms|Mrs|St|Jr|Sr|vs|No|Prof)\.)$/;
function sentencesOf(text) {
  const parts = String(text).trim().split(/(?<=[.!?…][”’)]?)\s+(?=[“"‘(A-Z0-9])/);
  const out = [];
  for (const p of parts) {
    if (out.length && ABBREV.test(out[out.length - 1])) out[out.length - 1] += ` ${p}`;
    else out.push(p);
  }
  return out;
}

// a sentence too long for the box, broken where it reads best: at the strongest
// clause break (a semicolon or a dash, then a colon, then a comma) that leaves
// both halves within `max`, the one nearest the middle among equals; else at a space
const STRENGTH = { ';': 3, '—': 3, '–': 3, ':': 2, ',': 1 };
function breakSentence(s, max) {
  if (s.length <= max) return [s];
  const mid = s.length / 2;
  const at = [];
  for (const m of s.matchAll(/[,;:] |\s[—–] /g)) at.push({ i: m.index + m[0].length - 1, k: STRENGTH[m[0].trim()] ?? 1 });
  const fits = (i) => s.slice(0, i).trim().length <= max && s.slice(i).trim().length <= max;
  const near = (a, b) => Math.abs(a - mid) - Math.abs(b - mid);
  let cut = at.filter((x) => fits(x.i)).sort((a, b) => b.k - a.k || near(a.i, b.i))[0]?.i;
  if (cut === undefined) {
    // no clause will do: the clause nearest the middle, then each half again
    cut = at.sort((a, b) => near(a.i, b.i))[0]?.i;
    if (cut === undefined || Math.min(cut, s.length - cut) < 12) {
      const spaces = [...s.matchAll(/ /g)].map((m) => m.index);
      cut = spaces.filter(fits).sort(near)[0] ?? spaces.sort(near)[0];
    }
  }
  if (cut === undefined) return [s]; // one unbroken word: nothing to do
  return [...breakSentence(s.slice(0, cut).trim(), max), ...breakSentence(s.slice(cut).trim(), max)];
}

// A text as the lines the box will take, each within `max`: whole sentences
// packed together while they fit, a sentence too long broken at a clause. No
// word of it is left out.
export function fit(text, max = MAX) {
  const s = String(text ?? '').trim();
  if (s.length <= max) return [s];
  const lines = [];
  let cur = '';
  for (const sen of sentencesOf(s)) {
    if (!cur) cur = sen;
    else if (`${cur} ${sen}`.length <= max) cur = `${cur} ${sen}`;
    else {
      lines.push(cur);
      cur = sen;
    }
    if (cur.length > max) {
      const parts = breakSentence(cur, max);
      lines.push(...parts.slice(0, -1));
      cur = parts[parts.length - 1];
    }
  }
  if (cur) lines.push(cur);
  return lines;
}

// "Accounting: keep the score for businesses…" as one line when it fits; else the
// head said on its own ("First, Accounting, on Goldmark.") and then the rest
const headThen = (say, head, body, opts) => {
  const one = `${head}: ${lower(body)}`;
  return one.length <= MAX ? say(one, opts) : say(`${head}.`).then(() => sayAll(say, body, opts));
};

// a line and a short sentence after it, only if the two still fit
const withTail = (line, tail) => (`${line} ${tail}`.length <= MAX ? `${line} ${tail}` : null);

// what the box says: every line of `text` in turn, `opts` (replies, aside) with the last
async function sayAll(say, text, opts = {}) {
  const lines = fit(text);
  const { replies, ...rest } = opts;
  for (let i = 0; i < lines.length - 1; i++) await say(lines[i], rest);
  return say(lines[lines.length - 1], opts);
}

// A head and a list said as few lines as will hold them: "With Accounting, people
// start as: Staff accountant, Auditor, Tax preparer or Controller."
async function sayList(say, head, items, { and = 'or' } = {}) {
  const whole = `${head} ${andList(items, and)}.`;
  if (whole.length <= MAX) return say(whole);
  // the head, then the items packed a line at a time
  await say(head);
  let cur = [];
  const line = (xs, last) => `${xs.join(', ')}${last ? '.' : ','}`;
  // (measured as the last line is said: "a, b or c." — longer than "a, b, c.")
  const last = (xs) => `${xs.length > 1 ? andList(xs, and) : xs[0]}.`;
  for (let i = 0; i < items.length; i++) {
    const tryIt = [...cur, items[i]];
    if (Math.max(line(tryIt, true).length, last(tryIt).length) > MAX && cur.length) {
      await say(line(cur, false));
      cur = [items[i]];
    } else cur = tryIt;
  }
  if (cur.length) await say(last(cur));
}

// ---------- a long menu, a page at a time ----------

// entries: [{ label, value }] — a page of PAGE at a time, "More…" between the
// pages; tails ([{ label, value }]: "Never mind", "Another campus…") on every page
async function menu(say, ask, entries, tails = []) {
  const pages = [];
  for (let i = 0; i < entries.length; i += PAGE) pages.push(entries.slice(i, i + PAGE));
  if (!pages.length) pages.push([]);
  let p = 0;
  for (;;) {
    const list = pages[p];
    const replies = list.map((e) => e.label);
    const paging = pages.length > 1;
    if (paging) replies.push(p < pages.length - 1 ? `More… (page ${p + 2} of ${pages.length})` : 'Back to the first page');
    replies.push(...tails.map((e) => e.label));
    const paged = `${ask} (page ${p + 1} of ${pages.length})`;
    const r = await say(p > 0 && paged.length <= MAX ? paged : ask, { replies });
    if (r < list.length) return list[r].value;
    if (paging && r === list.length) {
      p = (p + 1) % pages.length;
      continue;
    }
    return tails[r - list.length - (paging ? 1 : 0)].value;
  }
}

// ---------- the catalogue, in words ----------

const peakName = (c) => CAMPUSES[c]?.name ?? UNIVERSITY.short;
// "Goldmark, the Business Campus"
const peakFull = (c) => `${CAMPUSES[c].name}, ${CAMPUSES[c].plain}`;
const advisorOf = (c) => (c === 'commons' ? COUNSELOR : CAMPUSES[c]?.advisor ?? COUNSELOR);
// where a hall's way is written for its own peak ("east across the Great Lawn"): on another peak, the peak's name
const onPeak = (campus, here) => (campus === here ? '' : ` on ${peakName(campus)}`);

// is a hall two storeys? (a one-storey hall has no "downstairs")
const twoFloors = (hall) => roomsOfHall(hall).some((r) => ROOMS[r].floor === 1);

// where a class is taught, in a sentence's middle:
// "in the Balance Room, downstairs in the Counting House on Goldmark"
// (the library's sheets and the librarian say it too)
export function placeOf(classId, here) {
  const c = classById(classId);
  const room = ROOMS[c?.room];
  if (!room) return `on ${peakName(c?.campus)}`;
  const hall = HALLS[room.hall];
  const floor = twoFloors(room.hall) ? (room.floor ? ' upstairs' : ' downstairs') : '';
  return `in ${room.name},${floor} in ${hall?.name ?? 'its hall'}${onPeak(c.campus, here)}`;
}

// the way to a hall: "The Hall of Computer Science: east across the Great Lawn, the one with the copper dome."
function wayTo(hall) {
  const H = HALLS[hall];
  return `${cap(H.name)}${H.also ? ` (${H.also})` : ''}: ${H.where}${H.mark ? `, ${H.mark}` : ''}.`;
}

// how far another peak is: "Ironhold is two bridges away, by way of Keystone — or one blimp ride, 10 coins."
function wayToPeak(there, here) {
  const i = RING.indexOf(here);
  const j = RING.indexOf(there);
  const n = RING.length;
  const fwd = (j - i + n) % n;
  const steps = Math.min(fwd, n - fwd);
  const via = CAMPUSES[RING[(i + (fwd <= n - fwd ? 1 : n - 1)) % n]].name;
  const fare = CONFIG.travel?.blimp?.fare ?? 10;
  const blimp = `one blimp ride from the dock, ${fare} coins`;
  if (steps === 1) return `${peakName(there)} is the next peak over: one bridge, free to walk — or ${blimp}.`;
  return `${peakName(there)} is ${NUMBER[steps] ?? steps} bridges away, by way of ${via} — or ${blimp}.`;
}

// the classes of a list he has finished (lessons heard and test passed)
const finishedOf = (book, ids) => ids.filter((id) => finishedClass(book, id));

// The class he should go to next: the first of everything he has taken on that
// he has not finished (planOf leaves out a doctorate's degree attested on his
// word — attested in his own major, the Graduate College is next, as she told
// him when he began).
function nextClassOf(book) {
  return planOf(book).find((id) => classById(id) && !finishedClass(book, id)) ?? null;
}

// point him at a class's hall — and the room in it, which the mark leads into
function pointAt(ctx, classId) {
  const c = classById(classId);
  const hall = ROOMS[c?.room]?.hall;
  if (hall) ctx.point = { point: 'hall', campus: c.campus, hall, room: c.room, cls: c.id };
}

// "Start with ACCT 101, Financial Accounting, in the Balance Room, downstairs in the Counting House."
async function sayClass(ctx, head, classId) {
  const c = classById(classId);
  const line = `${head} ${c.code}, ${c.title}, ${placeOf(classId, ctx.here)}.`;
  const teacher = ROOMS[c.room]?.teacher;
  const written = lessonCount(classId) > 0;
  // every lesson heard (a save from before the final tests, say): only its test is left — said, not left to guess
  const testLeft = written && classProgress(school(), classId).heardAll;
  const tail = testLeft
    ? 'You’ve heard all its lessons: only its final test is left.'
    : written ? (teacher ? `${teacher.short} will look after you.` : null) : 'Its lessons are still being written.';
  const both = tail && withTail(line, tail);
  if (both) return ctx.say(both);
  await sayAll(ctx.say, line);
  if (!written || testLeft) await ctx.say(tail);
}

// ---------- the talk ----------

export async function counselorTalk(t, { campus = 'commons', card = () => {} } = {}) {
  const here = CAMPUSES[campus] ? campus : 'commons';
  const A = advisorOf(here);
  const say = (text, opts) => t.say(A.short, text, opts);
  const ctx = { t, say, here, card, point: null };
  const you = heroName();

  if (here === 'commons' && meetProfessor('counselor')) {
    // Maren, the first time: the congratulation, and the owner's three ways in
    await say(`Welcome to ${UNIVERSITY.name}${you ? `, ${you}` : ''}! You made it all the way up the Grimfells.`);
    await say('Congratulations on starting this. Most people only talk about learning something new. You came.');
    await say('I’m Maren, the counselor here. Part of my job is making sure nobody gets lost — on the campus or in their studies.');
    // a choice he made with another peak's counselor before he met her is his: she asks, never undoes it
    const had = majorById(school()?.major);
    if (had || school()?.track === 'gened') {
      await say(had ? `I see you’ve chosen ${had.name} already. A fine choice.` : 'I see you’ve started with general education already. A fine way to begin.');
      const r = await say('Would you like to look at it again, or keep it as it is?', { replies: ['Let’s look at it again', had ? fitLabel(`Keep ${had.name}`, 'Keep my major') : 'Keep general education'] });
      if (r === 0) await choose(ctx, true);
    } else await choose(ctx, false);
    await say('Sit at any desk in a classroom and your professor will begin. Ask questions any time — just hold V and speak.');
    await say('Write things down, too. Your notebook goes with you — even out of here, into the real world.');
    await say(`${UNIVERSITY.short} is ten campuses on ten peaks, joined by bridges, with a blimp between them. Every one has a counselor.`);
    await say('Come back any time: for a minor, a PhD, the road to a career, or help finding an internship or a job.');
    if (!ctx.point) pointAt(ctx, nextClassOf(school()));
    return ctx.point;
  }

  if (here !== 'commons' && meetProfessor(`advisor:${here}`)) {
    // a peak's counselor, the first time: who she is, and what her peak teaches
    await say(`Welcome to ${peakFull(here)}${you ? `, ${you}` : ''}!`);
    await say(`I’m ${A.short}, the counselor for the ${CAMPUSES[here].college}.`);
    await sayAll(say, CAMPUSES[here].about);
    await say('I can help you choose a major or a minor, plan a PhD, map the road to a career, or find an internship or a job.');
    return visit(ctx, 'What can I do for you?');
  }

  const hello = here === 'commons' ? `${you ? `${you}! ` : ''}Good to see you again. How are the studies going?` : `${you ? `${you}! ` : ''}Good to see you on ${peakName(here)} again. How can I help?`;
  return visit(ctx, hello);
}

// the six things, offered until he has what he came for
async function visit(ctx, opening) {
  const { say, here } = ctx;
  let ask = opening;
  for (let turn = 0; turn < 24; turn++) {
    const book = school();
    const m = majorById(book?.major);
    const minor = majorById(book?.minor);
    const paths = pathsOfCampus(here);
    const roles = paths.map((p) => roleOf(p));
    const items = [
      { label: m ? fitLabel(`Change my major — now ${m.name}`, 'Change my major') : 'I’d like to choose a major', go: () => choose(ctx, true) },
      { label: minor ? fitLabel(`My minor: ${minor.name}`, 'My minor') : 'I’d like to add a minor', go: () => minorTalk(ctx) },
      { label: majorById(book?.phd?.field) ? 'My doctorate (PhD)' : 'Tell me about a doctorate (PhD)', go: () => phdTalk(ctx) },
      ...(paths.length ? [{ label: fitLabel(`How do I become ${andList(roles.slice(0, 2), 'or')}${roles.length > 2 ? '…' : ''}?`, `How do I become ${roles[0]}…?`, 'How do I become a …?'), go: () => pathTalk(ctx) }] : []),
      { label: 'Help me find an internship or a job', go: () => jobTalk(ctx) },
      { label: 'Where do I find…?', go: () => whereTalk(ctx) },
    ];
    const bye = here === 'commons' ? 'Just saying hello' : 'That’s all for now — thank you';
    const r = await say(ask, { replies: [...items.map((x) => x.label), bye] });
    if (r >= items.length) {
      await say(pickOne(['Keep going — a little every day beats a lot once in a while.', 'Proud of you for coming back. That’s the hard part.', 'Don’t forget your notebook. Future you will thank you.']));
      return ctx.point;
    }
    await items[r].go();
    ask = 'Anything else I can help with?';
  }
  return ctx.point;
}

// "How to become a doctor" → "a doctor"
const roleOf = (p) => String(p.title).replace(/^How to become\s+/i, '');

// ---------- 1 · a major ----------

// the owner's three ways in (changing: a major already chosen, or general education)
async function choose(ctx, changing) {
  const { say } = ctx;
  for (;;) {
    const r = await say(changing ? 'Of course. Do you know what you’d like, or shall we work it out together?' : 'So tell me: do you have a major in mind, would you like help picking one, or shall we start with general education?', {
      replies: ['I already have a major in mind', 'Help me pick one', changing ? 'General education for now' : 'Enroll me in general education', ...(changing ? ['Never mind'] : [])],
    });
    if (r === 0) {
      const m = await findMajor(ctx);
      if (!m) continue;
      return settle(ctx, m, changing);
    }
    if (r === 1) {
      const m = await helpPick(ctx, changing && !!school()?.major);
      if (m === 'gened') return genEd(ctx);
      if (!m) continue;
      return settle(ctx, m, changing);
    }
    if (r === 2) return genEd(ctx);
    return undefined;
  }
}

// a peak chosen from the ten (or nine: not `exclude`): its id, or null
async function pickPeak(ctx, ask, { exclude = null, first = null } = {}) {
  const order = first ? [first, ...RING.filter((c) => c !== first)] : RING;
  const entries = order
    .filter((c) => c !== exclude)
    .map((c) => ({ label: fitLabel(`${CAMPUSES[c].name}${c === ctx.here ? ' (here)' : ''} — ${CAMPUSES[c].plain}`, `${CAMPUSES[c].name} — ${CAMPUSES[c].plain}`, CAMPUSES[c].name), value: c }));
  return menu(ctx.say, ask, entries, [{ label: 'Never mind', value: null }]);
}

// a major's label in a list: "Mechanical Engineering (Coppercrown)" when another peak teaches it
const majorLabel = (m, campus) => fitLabel(`${m.name}${m.campus !== campus ? ` (${peakName(m.campus)})` : ''}`, m.name);

// a major chosen from a peak's list (its cross-listed ones too), or from another peak's:
// { major } | null. kinds: which may be chosen ('minor' leaves out the J.D. and his own major)
async function majorFromPeak(ctx, campus, ask, { minor = false } = {}) {
  let peak = campus;
  for (;;) {
    const book = school();
    const list = majorsOfCampus(peak).filter((m) => m.open && (!minor || (m.kind !== 'professional' && m.id !== majorById(book?.major)?.id && minorOf(m.id).length)));
    const there = `Which one? These are taught on ${peakName(peak)}.`;
    const v = await menu(ctx.say, peak === campus ? ask : there, list.map((m) => ({ label: majorLabel(m, peak), value: m })), [
      { label: minor ? 'A minor from another campus…' : 'A major on another campus…', value: 'other' },
      { label: 'Never mind', value: null },
    ]);
    if (v !== 'other') return v;
    const p = await pickPeak(ctx, 'Which campus teaches it?', { exclude: peak });
    if (!p) return null;
    peak = p;
  }
}

// "I already have a major in mind": at the Commons (where everyone arrives), which campus
// first; on another peak, its own majors first
async function findMajor(ctx) {
  for (;;) {
    let m;
    if (ctx.here === 'commons') {
      const p = await pickPeak(ctx, 'Wonderful. Which campus teaches it? Every peak has its own subjects.', { first: 'commons' });
      if (!p) return null;
      m = await majorFromPeak(ctx, p, `Which one? These are taught on ${peakName(p)}.`);
    } else {
      m = await majorFromPeak(ctx, ctx.here, 'Which one?');
    }
    if (!m) return null;
    if (await describe(ctx, m)) return m;
  }
}

// a major described (its about, where, its first class): does he choose it?
async function describe(ctx, m) {
  const { say, here } = ctx;
  await headThen(say, m.name, m.about);
  const first = classById(degreeOf(m.id)[0]);
  if (m.campus !== here) await say(`It’s taught on ${peakFull(m.campus)}.`);
  if (first) await sayAll(say, `It starts with ${first.code}, ${first.title}. ${degreeOf(m.id).length} classes in all, plus general education.`);
  const r = await say('What do you think?', { replies: [fitLabel(`Make ${m.name} my major`, 'Make it my major'), 'Show me the others'] });
  return r === 0;
}

// a major chosen: enrolled (every class finished kept), and told where to begin
async function settle(ctx, m, changing) {
  const { say } = ctx;
  const was = majorById(school()?.major);
  const wasMinor = majorById(school()?.minor);
  setMajor(m.id);
  const book = school();
  await say(`${m.name} it is. Wonderful.`);
  if (wasMinor?.id === m.id) await say('It was your minor, so I’ve taken it off as a minor. A subject is one or the other.');
  const plan = planOf({ major: m.id });
  const kept = finishedOf(book, plan).length;
  if (changing && was && was.id !== m.id) await sayAll(say, `Changing majors keeps every class you’ve finished. ${kept ? `${cap(NUMBER[kept] ?? String(kept))} of them count toward ${m.name} already.` : 'None of them are in this degree yet — but they stay yours.'}`);
  const next = nextClassOf(book);
  if (next) {
    await sayClass(ctx, finishedOf(book, plan).length ? 'Your next class is' : 'Start with', next);
    pointAt(ctx, next);
  } else await say('You’ve finished every class it asks for. Remarkable.');
  await genEdNote(ctx, m);
}

// every major takes general education: what it is to this one
async function genEdNote(ctx, m) {
  const range = genEdCodes();
  if (GEN_ED.classes.every((id) => degreeOf(m.id).includes(id))) {
    await say2(ctx, `${range} are your general education too — every student takes them, whatever the major.`);
    return;
  }
  await sayAll(ctx.say, `Every major also takes general education: ${range}, ${GEN_ED.where}${onPeak('commons', ctx.here)}.`);
}
const say2 = (ctx, text) => sayAll(ctx.say, text);

// "Help me pick": four questions, and every open major in the university scored by
// the marks his answers add (MAJORS[].likes) → the best three, each with its peak.
// Returns the major he chose, 'gened', or null.
export function rankMajors(marks, here = 'commons') {
  const count = new Map();
  for (const k of marks) count.set(k, (count.get(k) ?? 0) + 1);
  const scored = MAJORS.filter((m) => m.open && m.kind !== 'professional').map((m, i) => {
    const hits = m.likes.reduce((n, k) => n + (count.get(k) ?? 0), 0);
    return { m, i, hits, share: m.likes.length ? hits / m.likes.length : 0, home: m.campus === here ? 1 : 0 };
  });
  scored.sort((a, b) => b.hits - a.hits || b.share - a.share || b.home - a.home || a.i - b.i);
  return scored.map((x) => x.m);
}

async function helpPick(ctx, keeping = false) {
  const { say } = ctx;
  await say('Happily. A few quick questions — there are no wrong answers.');
  const marks = [];
  for (const q of PICKING) {
    const r = await say(q.ask, { replies: q.replies.map((x) => x.say) });
    marks.push(...q.replies[r].marks);
  }
  const best = rankMajors(marks, ctx.here).slice(0, 3);
  await say(`From what you’ve told me, I’d look at these three — out of all ${MAJORS.filter((m) => m.open).length} majors at ${UNIVERSITY.short}.`);
  for (const [i, m] of best.entries()) {
    await headThen(say, `${['First', 'Second', 'Third'][i]}, ${m.name}, on ${peakName(m.campus)}`, m.about);
  }
  const r = await say('Do any of them feel right?', {
    replies: [...best.map((m) => majorLabel(m, '')), keeping ? 'None of these — let me think' : 'None yet — general education for now'],
  });
  if (r >= best.length) return keeping ? null : 'gened';
  return best[r];
}

async function genEd(ctx) {
  const { say } = ctx;
  enroll({ major: null, track: 'gened' });
  await sayAll(say, `General education it is. ${GEN_ED.about}`);
  const [c1, c2] = GEN_ED.start.map(classById);
  await sayClass(ctx, 'Start with', c1.id);
  if (c2) await sayClass(ctx, 'Then', c2.id);
  pointAt(ctx, nextClassOf(school()) ?? c1.id);
  await say('Whenever a subject catches you, come and tell me. Choosing a major later is perfectly normal.');
}

// ---------- 2 · a minor ----------

async function minorTalk(ctx) {
  const { say, here } = ctx;
  const book = school();
  const has = majorById(book?.minor);
  if (has) {
    const ids = minorOf(has.id);
    await sayAll(say, `Your minor is ${has.name}: ${codeRange(ids)}. You’ve finished ${finishedOf(book, ids).length} of ${ids.length}.`);
    const r = await say('What would you like to do?', { replies: ['Change my minor', 'Drop my minor', 'Keep it as it is'] });
    if (r === 1) {
      dropMinor();
      await say('Done — no minor. Every class you finished stays yours, and counts wherever it belongs.');
      return;
    }
    if (r === 2) return;
  } else {
    await say('A minor is a second subject beside your major: the five classes at the heart of it.');
  }
  for (;;) {
    const m = await majorFromPeak(ctx, here, here === 'commons' ? 'Which subject? Here are the Commons’ — any campus’s will do.' : `Which subject? Here are ${peakName(here)}’s — any campus’s will do.`, { minor: true });
    if (!m) return;
    const ids = minorOf(m.id);
    await sayAll(say, `A minor in ${m.name}: ${codeRange(ids)}.${m.campus !== here ? ` Taught on ${peakName(m.campus)}.` : ''}`);
    const done = finishedOf(school(), ids).length;
    if (done) await say(`You’ve finished ${NUMBER[done] ?? done} of them already.`);
    const r = await say('Shall I add it?', { replies: [fitLabel(`Add ${m.name} as my minor`, 'Add it as my minor'), 'Show me the others', 'Never mind'] });
    if (r === 2) return;
    if (r === 1) continue;
    setMinor(m.id);
    await sayAll(say, `${m.name} is your minor now. Its classes are on your plan, in the catalogue’s Degrees tab.`);
    return;
  }
}

// ---------- 3 · a doctorate ----------

// "at the Graduate College on Highstrand Commons"
const graduateAt = (here) => {
  const c = classById(DOCTORAL.classes[0]);
  return `at ${DOCTORAL.college}${c ? onPeak(c.campus, here) : ''}`;
};
// the field's name without its note ('Physical Therapy (Pre-PT)' → 'Physical Therapy')
const fieldName = (m) => String(m.name).replace(/\s*\([^)]*\)\s*$/, '');

async function phdTalk(ctx) {
  const { say, here } = ctx;
  const book = school();
  if (book?.phd && majorById(book.phd.field)) {
    const f = majorById(book.phd.field);
    const degree = degreeOf(f.id);
    const grad = DOCTORAL.classes;
    await sayAll(say, `You’re working toward a ${DOCTORAL.title(fieldName(f))}.`);
    if (book.phd.attested) await sayAll(say, `Your degree in ${fieldName(f)} is done — on your word, which is good enough for me.`);
    else await say(`Its degree first: you’ve finished ${finishedOf(book, degree).length} of its ${degree.length} classes.`);
    await sayAll(say, `Then the Graduate College’s four, ${codeRange(grad)}: you’ve finished ${finishedOf(book, grad).length}. The last is your dissertation.`);
    const r = await say('Anything you’d like to change?', { replies: ['How does a PhD work again?', 'Leave the doctorate', 'No — keep going'] });
    if (r === 0) await explainPhd(ctx);
    else if (r === 1) {
      leavePhd();
      await say('Done. Every class you finished stays yours — and the door stays open if you ever want to come back to it.');
    }
    return;
  }
  await explainPhd(ctx);
  const m = majorById(book?.major);
  const ownOk = m?.open && m.kind !== 'professional';
  for (;;) {
    const replies = [...(ownOk ? [fitLabel(`In my major, ${fieldName(m)}`, 'In my major')] : []), 'In another field', 'What about law — the J.D.?', 'Not now'];
    const r = await say('In what field would you take it?', { replies });
    const k = ownOk ? r : r + 1;
    if (k === 3) return;
    if (k === 2) {
      if (await explainJd(ctx)) return;
      continue;
    }
    const field = k === 0 ? m : await majorFromPeak(ctx, here, 'In which field? Any major can lead to a PhD.', { minor: false });
    if (!field || field.kind === 'professional') {
      if (field) await say('The J.D. is a doctorate already — the law’s own. A PhD is the research degree of the other fields.');
      continue;
    }
    return startPhd(ctx, field);
  }
}

async function explainPhd(ctx) {
  const { say, here } = ctx;
  await sayAll(say, `A PhD — a ${DOCTORAL.name} — is the highest degree there is.`);
  await sayAll(say, DOCTORAL.about);
  await sayAll(say, `The four are ${codeRange(DOCTORAL.classes)}, taught ${graduateAt(here)}, whatever your field.`);
}

async function startPhd(ctx, f) {
  const { say } = ctx;
  const book = school();
  const degree = degreeOf(f.id);
  const done = finishedOf(book, degree).length;
  const first = classById(DOCTORAL.classes[0]);
  if (degree.length && done === degree.length) {
    beginPhd({ field: f.id });
    await sayAll(say, `You’ve finished the ${fieldName(f)} degree here already, so you begin at once: ${first.code}, ${first.title}, ${graduateAt(ctx.here)}.`);
    pointAt(ctx, first.id);
    return;
  }
  const r = await sayAll(say, `Have you finished a degree in ${fieldName(f)} already — here or anywhere else?`, { replies: ['Yes, I have', 'Not yet'] });
  if (r === 0) {
    beginPhd({ field: f.id, attested: true });
    await sayAll(say, `On your word, then — that’s how we do things here. Your doctorate begins with ${first.code}, ${first.title}, ${graduateAt(ctx.here)}.`);
    pointAt(ctx, first.id);
  } else {
    beginPhd({ field: f.id });
    await sayAll(say, `Then the degree comes first: ${degree.length} classes, ${done ? `and you’ve finished ${done}` : 'none finished yet'}. The Graduate College’s four come after.`);
    const next = nextClassOf(school());
    if (next) pointAt(ctx, next);
  }
  await sayAll(say, `You’re on the road to a ${DOCTORAL.title(fieldName(f))}. I’m proud of you for aiming that high.`);
}

// the J.D.: explained in full at Gavelrock (and made his major, if he likes); elsewhere, where to ask
async function explainJd(ctx) {
  const { say, here } = ctx;
  const jd = MAJORS.find((m) => m.kind === 'professional');
  if (!jd) {
    await say('Law has a doctorate of its own, the J.D. Ask on the Law Campus.');
    return false;
  }
  if (here !== jd.campus) {
    await sayAll(say, `The J.D. is the law’s own doctorate — the degree a lawyer needs. It’s taught on ${peakFull(jd.campus)}.`);
    await say(`${CAMPUSES[jd.campus].advisor.short}, the counselor there, can tell you all about it — and how to become a lawyer.`);
    return false;
  }
  await sayAll(say, `The J.D. is the law’s own doctorate: a professional degree, not a research one. It’s what a lawyer needs before the bar exam.`);
  const jdc = degreeOf(jd.id).map(classById).filter(Boolean);
  await sayAll(say, `Here it’s a major of its own, ${jdc.length} classes. They run from ${jdc[0]?.code}, ${jdc[0]?.title}, to ${jdc[jdc.length - 1]?.code}, ${jdc[jdc.length - 1]?.title}.`);
  await say('After it, the bar exam. Ask me “How do I become a lawyer?” and I’ll walk you through every step.');
  if (majorById(school()?.major)?.id === jd.id) {
    await say('And it’s your major already, so you’re well on your way.');
    return true;
  }
  const r = await say('Would you like it as your major?', { replies: ['Make the J.D. my major', 'Not now'] });
  if (r === 0) {
    await settle(ctx, jd, !!school()?.major);
    return true;
  }
  return false;
}

// ---------- 4 · how do I become a …? ----------

// a step of a road as a deed for his Quest Board (the board takes 120 letters): its
// first sentence, or its first clause, said plainly
export function stepDeed(path, i) {
  const s = path.steps[i];
  const first = sentencesOf(s)[0];
  let text = first.length <= 110 ? first : null;
  if (!text) {
    // its first clause — unless that is only a lead-in ("In the first two years", "For a technician job",
    // nothing to do), then the longest that fits; with no clause, cut before a bracket or an "and"
    const clause = first.match(/^(.{20,108}?)[,;:—]/)?.[1];
    const longest = first.match(/^(.{20,108})[,;:—]/)?.[1];
    const leadIn = clause && /^(In|For|On|At|When|If|Once|After|Before|During|As|By|With|To)\b/.test(clause);
    const cut = Math.max(first.lastIndexOf(' (', 108), first.lastIndexOf(' and ', 108), first.lastIndexOf(' then ', 108));
    text = ((leadIn ? longest : clause) ?? (cut > 20 ? first.slice(0, cut) : first.slice(0, first.lastIndexOf(' ', 105)) + '…')).trim();
  }
  return text.replace(/[.,;:]$/, '');
}

async function pathTalk(ctx) {
  const { say, here } = ctx;
  // this peak's roads first; any other peak's are hers to read out too (a doctor's road asked for on the
  // Commons, a lawyer's on Heartsease), so no student is told "not here" and left to guess which peak
  let campus = here;
  let p = null;
  for (;;) {
    const paths = pathsOfCampus(campus);
    const ask = campus === here ? 'Which one? Each is the real road, as it’s done today.' : `The roads ${peakName(campus)} teaches toward:`;
    const another = { label: 'A career on another campus…', value: 'another' };
    p = await menu(say, ask, paths.map((x) => ({ label: fitLabel(cap(roleOf(x)), x.title), value: x })), [another, { label: 'Never mind', value: null }]);
    if (p !== 'another') break;
    const c = await pickPeak(ctx, 'Which campus teaches toward it?', { exclude: campus });
    if (!c) return;
    campus = c;
  }
  if (!p) return;
  const n = p.steps.length;
  const ticked = () => new Set(pathTicks(p.id));
  await sayAll(say, `${p.title}: ${NUMBER[n] ?? n} steps. Tick off each one you’ve done — I’ll keep track.`);
  let from = 0;
  const firstOpen = () => [...Array(n).keys()].find((i) => !ticked().has(i));
  if (ticked().size) {
    const k = firstOpen();
    if (k === undefined) {
      await say(`You’ve ticked off every step of it already. ${pickOne(['Remarkable.', 'Well done — truly.'])}`);
      const r = await say('Go through them again?', { replies: ['Yes, from the first step', 'No, thank you'] });
      if (r === 1) return;
    } else {
      const r = await say(`You’ve done ${ticked().size} of the ${n}. Where shall we start?`, { replies: [`At step ${k + 1}, the next one`, 'From the first step'] });
      from = r === 0 ? k : 0;
    }
  }
  for (let i = from; i < n; i++) {
    const done = ticked().has(i);
    const last = i === n - 1;
    const r = await sayAll(say, p.steps[i], {
      aside: `Step ${i + 1} of ${n}${done ? ' · done ✓' : ''}`,
      replies: [last ? 'That’s the last one' : 'Next step', done ? 'I haven’t done this one after all' : 'I’ve done this one', 'Stop here'],
    });
    if (r === 1) tickPath(p.id, i, !done);
    if (r === 2) break;
  }
  const k = firstOpen();
  if (k === undefined) {
    await say('Every step ticked off. Whatever you set out for, you got there. Congratulations.');
    return;
  }
  const r = await say(`Your next step is step ${k + 1}. Shall I put it on your Quest Board?`, { replies: ['Put the next step on my Quest Board', 'Not now'] });
  if (r === 0) await postDeed(ctx, stepDeed(p, k), 'wis');
}

// a deed onto his Quest Board for tomorrow (the board's own day)
async function postDeed(ctx, text, virtue) {
  const days = calendarDays();
  const date = days[1] ?? days[0];
  const colour = { wis: 'Wisdom’s yellow', inf: 'Influence’s purple', int: 'Intelligence’s blue', ath: 'Athleticism’s red' }[virtue] ?? '';
  if (deedsOn(date).some((d) => d.text === text)) {
    await say2(ctx, 'It’s on your board for tomorrow already. Do it in real life, then mark it done.');
    return false;
  }
  const q = postDaily(text, { date, virtues: [virtue] });
  await sayAll(ctx.say, q ? `It’s on your Quest Board for tomorrow${colour ? `, in ${colour}` : ''}. Do it in real life, then mark it done.` : dayFullWords(dayRoom(deedsOn(date)).left, { name: 'Tomorrow' }));
  return !!q;
}

// ---------- 5 · an internship or a job ----------

async function jobTalk(ctx) {
  const { say } = ctx;
  const r = await say('Gladly. Which are you after?', { replies: ['An internship', 'A job', 'Never mind'] });
  if (r === 2) return;
  const kind = r === 0 ? 'internship' : 'job';
  const hunt = JOB_HUNT[kind];
  await say(`Here’s how ${kind === 'internship' ? 'an internship' : 'a job'} is found today, in ${NUMBER[hunt.steps.length] ?? hunt.steps.length} steps.`);
  for (const [i, step] of hunt.steps.entries()) await sayAll(say, step, { aside: `Step ${i + 1} of ${hunt.steps.length}` });
  const book = school();
  const m = majorById(book?.major);
  const careers = m ? careersOf(m.id) : [];
  if (careers.length) await sayList(say, `With ${m.name}, people start as:`, careers);
  else await say('Once you choose a major, I can name the jobs it leads to.');
  const minor = majorById(book?.minor);
  if (minor && careersOf(minor.id).length) await sayList(say, `Your minor in ${minor.name} opens doors too:`, careersOf(minor.id).slice(0, 3));
  ctx.card(JOB_HUNT.links);
  await say('I’ve put the best places to look on a card for you. Click any of them — it opens in a new tab.');
  const d = await say('Shall I put one of these on your Quest Board?', { replies: [...hunt.deeds, 'Not now'] });
  if (d < hunt.deeds.length) await postDeed(ctx, hunt.deeds[d], 'inf');
}

// ---------- 6 · where do I find …? ----------

async function whereTalk(ctx) {
  const { say, here } = ctx;
  const r = await say('What are you looking for?', { replies: ['My next class', 'A particular class', `A hall here on ${peakName(here)}`, 'Another campus', 'Never mind'] });
  if (r === 4) return;
  if (r === 1) return classTalk(ctx);
  if (r === 0) {
    const book = school();
    const next = nextClassOf(book);
    if (!next) {
      await say('You’ve finished every class you signed up for! Come and choose what’s next.');
      return;
    }
    await sayClass(ctx, 'Your next class is', next);
    const c = classById(next);
    if (c.campus !== here) await sayAll(say, wayToPeak(c.campus, here));
    pointAt(ctx, next);
    return;
  }
  if (r === 2) {
    const halls = hallsOfCampus(here);
    const h = await menu(say, 'Which hall?', halls.map((id) => ({ label: fitLabel(`${cap(HALLS[id].name)} — ${HALLS[id].subject}`, cap(HALLS[id].name)), value: id })), [{ label: 'Never mind', value: null }]);
    if (!h) return;
    await sayAll(say, wayTo(h));
    await sayAll(say, `It teaches ${HALLS[h].subject}.`);
    ctx.point = { point: 'hall', campus: here, hall: h };
    return;
  }
  const p = await pickPeak(ctx, 'Which campus?', { exclude: here });
  if (!p) return;
  await headThen(say, peakFull(p), CAMPUSES[p].about);
  await sayAll(say, wayToPeak(p, here));
  ctx.point = { point: 'peak', campus: p };
}

// ---------- a class he names ----------

// "chem 101" → "chem101"; "Organic Chemistry!" → "organic chemistry"
const squash = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, '');
const wordsOf = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim().split(' ').filter(Boolean);
export const FOUND_MAX = 18; // matches offered at most (three pages of the menu)

// The classes a few typed words name, best first (pure; the bench reads it):
//   a code, however spaced or cased ("CHEM 101", "chem101") → that class alone;
//   a code's start ("CHEM", "chem 1") → every class it begins, in code order;
//   else words of the title (every word found in it, whole or a word's start:
//   "organic chem"), a title that begins with them first.
export function findClasses(query) {
  const q = squash(query);
  if (!q) return [];
  const byCode = (a, b) => a.code.localeCompare(b.code, 'en', { numeric: true });
  const exact = CLASSES.filter((c) => squash(c.code) === q);
  if (exact.length) return exact;
  const begun = CLASSES.filter((c) => squash(c.code).startsWith(q)).sort(byCode);
  if (begun.length) return begun;
  const words = wordsOf(query);
  const hits = CLASSES.filter((c) => {
    const title = wordsOf(c.title);
    return words.every((w) => title.some((t) => t.startsWith(w)));
  });
  const starts = (c) => (squash(c.title).startsWith(q) ? 0 : 1);
  return hits.sort((a, b) => starts(a) - starts(b) || byCode(a, b));
}

// "Which class?" — typed, then found, told and pointed at
async function classTalk(ctx) {
  const { say, here } = ctx;
  let ask = 'Which class? Tell me its code or its name, and I’ll tell you where it meets.';
  for (let tries = 0; tries < 6; tries++) {
    const typed = await say(ask, { ask: { lead: 'The class', max: 40, placeholder: 'e.g. CHEM 101 or Organic Chemistry', plain: true, optional: true, button: 'Ask' } });
    if (!typed || !String(typed).trim()) return;
    const found = findClasses(typed);
    let id = null;
    if (found.length === 1) id = found[0].id;
    else if (found.length) {
      const shown = found.slice(0, FOUND_MAX);
      const head = found.length > shown.length ? `That could be a lot of classes. Here are the first ${shown.length} — which one?` : `I know ${NUMBER[found.length] ?? found.length} that fit. Which one?`;
      id = await menu(say, head, shown.map((c) => ({ label: fitLabel(`${c.code} — ${c.title}`, c.code), value: c.id })), [
        { label: 'Look for another', value: 'again' },
        { label: 'Never mind', value: null },
      ]);
      if (id === 'again') {
        ask = 'Of course. Which class?';
        continue;
      }
      if (!id) return;
    } else {
      const r = await say('Hmm — I don’t know a class by that name. A code like “BIO 101” is surest.', { replies: ['Let me try again', 'Never mind'] });
      if (r !== 0) return;
      ask = 'Which class? Its code or its name.';
      continue;
    }
    await sayClass(ctx, 'That’s', id);
    const c = classById(id);
    if (c.campus !== here) await sayAll(say, wayToPeak(c.campus, here));
    if (ROOMS[c.room]?.hall) await say(c.campus === here ? 'I’ll mark the way to its room for you.' : 'I’ll mark the way for you.');
    pointAt(ctx, id);
    return;
  }
}

// ---------- the card of places to look ----------

const escHtml = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

// The real places to look for work, as a small card he can click (each opens in a
// new tab), beside the speech box while the talk goes on. show(null) takes it down.
function linksCard() {
  let el = null;
  const show = (links) => {
    el?.remove();
    el = null;
    if (!links?.length || typeof document === 'undefined' || typeof document.createElement !== 'function') return;
    el = document.createElement('div');
    el.id = 'sc-links';
    el.className = 'sc-card';
    el.innerHTML = `<h3>Where to look</h3><ul>${links
      .map((l) => `<li><a href="${escHtml(l.url)}" target="_blank" rel="noopener noreferrer">${escHtml(l.name)} ↗</a><span>${escHtml(l.what)}</span></li>`)
      .join('')}</ul><div class="sc-links-foot"><button type="button" data-close>Close</button></div>`;
    // a click here is the card's, not the world's
    for (const ev of ['pointerdown', 'mousedown', 'mouseup', 'click', 'wheel']) el.addEventListener(ev, (e) => e.stopPropagation());
    el.querySelector('[data-close]').addEventListener('click', () => show(null));
    document.body.appendChild(el);
  };
  return { show };
}
