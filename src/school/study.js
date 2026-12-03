// Studying at a carrel in the library: a short review of what he has learned,
// made from the lessons he has HEARD — their words (term ↔ meaning) and their
// quick checks. A handful of cards a sitting (SESSION), one at a time, and
// spaced: each card sits in a box (Leitner's boxes), and the higher its box
// the longer it waits before it comes round again. A card he knew climbs a
// box; one he missed goes back to the first, and is due again at once — so
// what he missed comes back soonest. Words only: loads in plain node.
//
//   loadStudyCards(done)                   → Promise<[CARD]>   the heard lessons fetched, then their cards
//   studyCards(done)                       → [CARD]   every card his heard lessons make — AT ONCE, from
//                                             the lessons loaded (lessonLoader.js): one not loaded makes none
//   drawSession(cards, progress, today, { size, rand, ahead })
//                                          → { cards, due, fresh, ahead }
//   grade(prev, ok, today)                 → the card's next entry for the save
//   tally(results)                         → { total, right, missed: [CARD] }
//   suggestion(results)                    → { kind: 'read', lesson } | { kind: 'ask' }
//   deckSummary(cards, progress, today)    → { total, due, fresh, learned }
//
// CARD = { id, kind: 'word', lesson, term, means }
//      | { id, kind: 'check', lesson, ask, replies, right, why }
// progress (the save's library.study.cards) = { [card id]: { box, due, seen, right, miss } }
//   box   1–5 (absent: never studied)   due  'YYYY-MM-DD'   right / miss  how often

import { lessonById, loadAll, classOfLesson } from './lessons/index.js';

export const SESSION = 10; // cards a sitting (8–12 asked; 10 is about three minutes)
// days a card waits in each box before it is due again (box 1 is "tomorrow")
export const BOX_DAYS = [0, 1, 3, 7, 16, 35];
export const TOP_BOX = BOX_DAYS.length - 1;

export function addDays(ymd, n) {
  const [y, m, d] = String(ymd).split('-').map(Number);
  const t = new Date(y, m - 1, d + n);
  return `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, '0')}-${String(t.getDate()).padStart(2, '0')}`;
}

// a short, steady name for a piece of text (a check's question): its card
// keeps its place in the save if the lesson around it is reordered
export function hashText(s) {
  let h = 5381;
  for (const ch of String(s)) h = ((h * 33) ^ ch.codePointAt(0)) >>> 0;
  return h.toString(36);
}

// Every card the heard lessons make, in the order the lessons were heard: a
// word once (where he first met it), and every quick check. Within a lesson
// the questions are dealt in among the words (two words, then a question), so
// a first sitting is never ten words in a row.
export function studyCards(done = []) {
  const cards = [];
  const words = new Set();
  for (const id of done) {
    const lesson = lessonById(id);
    if (!lesson) continue;
    const ws = [];
    for (const w of lesson.words ?? []) {
      const key = String(w.term).toLowerCase();
      if (words.has(key)) continue;
      words.add(key);
      ws.push({ id: `w:${key}`, kind: 'word', lesson: id, term: w.term, means: w.means });
    }
    const cs = (lesson.steps ?? [])
      .filter((step) => step.check)
      .map(({ check: c }) => ({ id: `c:${id}:${hashText(c.ask)}`, kind: 'check', lesson: id, ask: c.ask, replies: [...c.replies], right: c.right, why: c.why }));
    while (ws.length || cs.length) {
      cards.push(...ws.splice(0, 2));
      if (cs.length) cards.push(cs.shift());
    }
  }
  return cards;
}

// the same, the heard lessons' classes fetched first: what the carrel deals from
export const loadStudyCards = (done = []) => loadAll(done.map(classOfLesson)).then(() => studyCards(done));

// The deck in the order of his studies: the cards of the classes in his plan
// (catalogue.js planOf — his major, general education, his minor, his
// doctorate) first, in the plan's order, then the rest as they were heard.
// Within a class the cards keep the order he heard them in. New cards are
// dealt in this order, so a sitting starts with what his degree needs.
export function byPlan(cards, plan = []) {
  const rank = new Map(plan.map((id, i) => [id, i]));
  const at = (c) => rank.get(classOfLesson(c.lesson)) ?? plan.length;
  return cards.map((c, i) => [c, i]).sort((a, b) => at(a[0]) - at(b[0]) || a[1] - b[1]).map(([c]) => c);
}

const shuffle = (list, rand) => {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

// Today's sitting: the cards due first (the longest overdue, then the lowest
// box), then new ones, in the order he heard them — `size` in all. With
// nothing due and nothing new, `ahead: true` draws the soonest due anyway
// (a look ahead, never a blank sitting). The draw is shuffled so a word and a
// question take turns, and a check's replies are shuffled too (in class the
// right one is often the first).
export function drawSession(cards, progress = {}, today, { size = SESSION, rand = Math.random, ahead = false } = {}) {
  const due = cards.filter((c) => progress[c.id] && progress[c.id].due <= today).sort((a, b) => progress[a.id].due.localeCompare(progress[b.id].due) || progress[a.id].box - progress[b.id].box);
  const fresh = cards.filter((c) => !progress[c.id]);
  let pick = [...due, ...fresh].slice(0, size);
  let lookedAhead = false;
  if (!pick.length && ahead) {
    pick = cards.filter((c) => progress[c.id]).sort((a, b) => progress[a.id].due.localeCompare(progress[b.id].due)).slice(0, size);
    lookedAhead = pick.length > 0;
  }
  const drawn = shuffle(pick, rand).map((c) => {
    if (c.kind !== 'check') return { ...c };
    const order = shuffle(c.replies.map((_, i) => i), rand);
    return { ...c, replies: order.map((i) => c.replies[i]), right: order.indexOf(c.right) };
  });
  return { cards: drawn, due: due.length, fresh: fresh.length, ahead: lookedAhead };
}

// A card answered: `ok` is "I knew it", or a check right at the first try.
export function grade(prev, ok, today) {
  const box = ok ? Math.min(TOP_BOX, (prev?.box ?? 0) + 1) : 1;
  return {
    box,
    due: ok ? addDays(today, BOX_DAYS[box]) : today, // missed: due again at once — it comes back soonest
    seen: today,
    right: (prev?.right ?? 0) + (ok ? 1 : 0),
    miss: (prev?.miss ?? 0) + (ok ? 0 : 1),
  };
}

// results: [{ card, ok }] — one per card of the sitting, its first answer
export function tally(results = []) {
  const missed = results.filter((r) => !r.ok).map((r) => r.card);
  return { total: results.length, right: results.length - missed.length, missed };
}

// One thing to do next. Missed something: re-read the chapter most of the
// misses came from (the earliest, on a tie). Missed nothing: ask the
// professor the question he is most curious about.
export function suggestion(results = []) {
  const { missed } = tally(results);
  if (!missed.length) return { kind: 'ask' };
  const count = new Map();
  for (const c of missed) count.set(c.lesson, (count.get(c.lesson) ?? 0) + 1);
  let best = null;
  for (const [lesson, n] of count) if (!best || n > best.n) best = { lesson, n };
  return { kind: 'read', lesson: best.lesson, misses: best.n };
}

// what the deck holds now: for the carrel's first screen
export function deckSummary(cards, progress = {}, today) {
  let due = 0;
  let fresh = 0;
  let learned = 0;
  for (const c of cards) {
    const p = progress[c.id];
    if (!p) fresh++;
    else {
      if (p.due <= today) due++;
      if (p.box >= 3) learned++;
    }
  }
  return { total: cards.length, due, fresh, learned };
}
