import { makeRng } from '../scene/meshUtils.js';
import { DATA } from './data/contest.js';

// THE CONTESTS' TIMETABLE — src/martia/contestClock.js. Owner: SQUARE (the square builder). PURE: no DOM, no clock
// of its own, no state; every answer comes from the Date (or the day and slot) it is handed, so the same date and
// slot always give the same contest. Loads in plain node (scripts/bench/contest.node.mjs walks a whole week of it).
//
// A contest every DATA.schedule.every (15) minutes from .first (10:00) to .last (22:45): 52 a day, `slot` 0…51.
// Each lasts LENGTH seconds (173: the opening, three demonstrations of 44 s, the finale), well inside its quarter.
//
//   SLOTS                     52
//   LENGTH                    a contest's length in seconds (from DATA.timing)
//   PURPOSES                  ['weapon', 'cyberware', 'robot']
//   dayKey(date)              → 'YYYY-MM-DD' (the date's own local day)
//   slotAt(date)              → the slot whose quarter hour holds the date (0…51), or −1 outside 10:00–22:59
//   slotStart(date, slot)     → the Date that slot begins on the date's day
//   timeWords(slot)           → '2:30 PM' / '10 AM' — its start, as the board and the head judge say it
//   purposeOf(day, slot)      → 'weapon' | 'cyberware' | 'robot': each three slots in turn (0–2, 3–5, …) hold the
//                               three purposes in an order drawn from a stream of the day and that group of three —
//                               so every day shows all three, every 45 minutes, and the board can say which is next
//   contestAt(date)           → null, or the contest running at that instant: { day, slot, since, purpose, start }
//                               (`since` seconds into it, 0 ≤ since < LENGTH; start a Date)
//   nextContest(date)         → the next contest to BEGIN after that instant: { day, slot, purpose, start, tomorrow }
//                               (after 22:45 it is the next day's 10:00)
//   program(day, slot)        → the whole contest, composed: { day, slot, purpose, title, entrants, totals, winner,
//                               length, blocks, beats }
//       entrants  [{ id, name, maker, works }]  the purpose's three inventions in the order they are shown
//                 (id a key of DATA.inventions); works: true = the WORKS ending, false = the MISFIRES one
//       scores    [[q, s, w] …]  each judge's score for each entrant (1…10; DATA.judges' order), and totals [n, n, n]
//       winner    the index of the entrant whose total is the highest (always one alone: a tie is broken by the
//                 head judge's casting point, +1 on one of the tied, drawn from the same stream)
//       blocks    [{ t, id, works }]  where each demonstration begins (seconds from the start)
//       beats     [{ t, hold, by, who, text, line, cue }] in time order: `by` the speaker's id ('quill' | 'stroud'
//                 | 'wren' | an invention's id for its maker | null when told), `who` his name (or null), `text`
//                 the words, `line` the caption as it is shown ("Name: words", or the words alone when told),
//                 `hold` how long it stays (until the next beat), `cue` what the stage and the people do then
//                 ('bell', 'purpose', 'intro', 'wind', 'act', 'outcome', 'react', 'score', 'scoresIn', 'totals',
//                 'winner', 'thanks', 'next') and `i` the demonstration's index where there is one
//   boardLines(date)          → the notice board's words at that instant: [title, every, now-or-next(, next)]
//   seedOf(text)              → a 32-bit seed of a string (FNV-1a): the contests' own streams of chance
//
// Chance: makeRng (meshUtils) on seeds of `contest:<day>:<slot>` (a program) and `contest-purpose:<day>:<group>`
// (the purposes' order): streams of their own, drawn from nothing else.

export const PURPOSES = DATA.purposeOrder.slice();
const { first: FIRST, last: LAST, every: EVERY } = DATA.schedule;
export const SLOTS = Math.floor((LAST - FIRST) / EVERY) + 1;
const T = DATA.timing;
export const LENGTH = T.firstBlock + 3 * T.block + T.finale.end;
const JUDGES = DATA.judges;

export function seedOf(text) {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}
const pad = (n) => String(n).padStart(2, '0');
export const dayKey = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const minutesOf = (d) => d.getHours() * 60 + d.getMinutes() + d.getSeconds() / 60 + d.getMilliseconds() / 60000;
const fill = (text, map) => String(text).replace(/\{([a-z0-9]+)\}/gi, (m, k) => (k in map ? String(map[k]) : m));

export function slotAt(date) {
  const s = Math.floor((minutesOf(date) - FIRST) / EVERY);
  return s >= 0 && s < SLOTS ? s : -1;
}
export function slotStart(date, slot) {
  const m = FIRST + slot * EVERY;
  return new Date(date.getFullYear(), date.getMonth(), date.getDate(), Math.floor(m / 60), m % 60, 0, 0);
}
export function timeWords(slot) {
  const m = FIRST + slot * EVERY;
  const h = Math.floor(m / 60);
  const mm = m % 60;
  return `${h % 12 || 12}${mm ? `:${pad(mm)}` : ''} ${h < 12 ? 'AM' : 'PM'}`;
}

// each group of three slots holds the three purposes, in an order of the day and the group
export function purposeOf(day, slot) {
  const g = Math.floor(slot / 3);
  const rng = makeRng(seedOf(`contest-purpose:${day}:${g}`));
  const order = [0, 1, 2];
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return PURPOSES[order[slot % 3]];
}

export function contestAt(date) {
  const slot = slotAt(date);
  if (slot < 0) return null;
  const start = slotStart(date, slot);
  const since = (date.getTime() - start.getTime()) / 1000;
  if (!(since >= 0) || since >= LENGTH) return null;
  const day = dayKey(date);
  return { day, slot, since, purpose: purposeOf(day, slot), start };
}

export function nextContest(date) {
  let slot = Math.max(0, Math.floor((minutesOf(date) - FIRST) / EVERY) + 1);
  if (minutesOf(date) < FIRST) slot = 0;
  let base = date;
  let tomorrow = false;
  if (slot >= SLOTS) {
    base = new Date(date.getFullYear(), date.getMonth(), date.getDate() + 1, 12, 0, 0);
    slot = 0;
    tomorrow = true;
  }
  const day = dayKey(base);
  return { day, slot, purpose: purposeOf(day, slot), start: slotStart(base, slot), tomorrow };
}

export function boardLines(date) {
  const B = DATA.board;
  const out = [B.title, B.every];
  const now = contestAt(date);
  if (now) out.push(fill(B.now, { title: DATA.purposes[now.purpose].title }));
  const n = nextContest(date);
  out.push(fill(n.tomorrow ? B.tomorrow : B.next, { time: timeWords(n.slot), title: DATA.purposes[n.purpose].title }));
  return out;
}

// ------------------------------------------------------------------------------------------------ one contest
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const span = (rng, [a, b]) => a + Math.floor(rng() * (b - a + 1));
const pick = (rng, list) => list[Math.floor(rng() * list.length) % list.length];

export function program(day, slot) {
  if (typeof day !== 'string' || !Number.isInteger(slot) || slot < 0 || slot >= SLOTS) throw new Error(`contestClock: no contest at ${day} slot ${slot}`);
  const rng = makeRng(seedOf(`contest:${day}:${slot}`));
  const purpose = purposeOf(day, slot);
  const ids = Object.keys(DATA.inventions).filter((id) => DATA.inventions[id].purpose === purpose);
  for (let i = ids.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [ids[i], ids[j]] = [ids[j], ids[i]];
  }
  const entrants = ids.map((id) => ({ id, name: DATA.inventions[id].name, maker: DATA.inventions[id].maker.name, works: rng() < DATA.chance.works }));
  // each judge's score and remark for each entrant
  const scores = entrants.map((e) =>
    JUDGES.map((j) => {
      const how = e.works ? 'works' : 'misfire';
      return clamp(span(rng, DATA.scores[how]) + j.lean[how], 1, 10);
    }),
  );
  // (a judge never says the same remark twice in one contest: each pick is from his lines not yet said, one draw as
  // before, so nothing after it is re-rolled — the district join's check, 2026-12-15: two misfires drew the same quip)
  const said = JUDGES.map(() => new Set());
  const remarks = entrants.map((e) =>
    JUDGES.map((j, k) => {
      const all = j[e.works ? 'works' : 'misfire'];
      const fresh = all.filter((line) => !said[k].has(line));
      const line = pick(rng, fresh.length ? fresh : all);
      said[k].add(line);
      return line;
    }),
  );
  const sum = (i) => scores[i].reduce((a, b) => a + b, 0);
  // one winner alone: a tie at the top is broken by the head judge's casting point
  for (let guard = 0; guard < 20; guard++) {
    const totals = scores.map((_, i) => sum(i));
    const best = Math.max(...totals);
    const tied = totals.map((t, i) => (t === best ? i : -1)).filter((i) => i >= 0);
    if (tied.length === 1) break;
    const lucky = tied[Math.floor(rng() * tied.length) % tied.length];
    if (scores[lucky][0] < 10) scores[lucky][0] += 1;
    else for (const i of tied) if (i !== lucky) scores[i][0] -= 1;
  }
  const totals = scores.map((_, i) => sum(i));
  const winner = totals.indexOf(Math.max(...totals));

  // ---- the beats
  const beats = [];
  const head = JUDGES[0];
  const add = (t, cue, by, text, i = null) => {
    const who = by === null ? null : JUDGES.find((j) => j.id === by)?.name ?? DATA.inventions[by]?.maker.name ?? null;
    beats.push({ t, cue, by, who, text, line: who ? `${who}: ${text}` : text, i, hold: 0 });
  };
  add(T.opening.bell, 'bell', head.id, DATA.lines.bell);
  add(T.opening.purpose, 'purpose', head.id, DATA.purposes[purpose].call);
  const blocks = [];
  entrants.forEach((e, i) => {
    const t0 = T.firstBlock + i * T.block;
    const inv = DATA.inventions[e.id];
    blocks.push({ t: t0, id: e.id, works: e.works });
    add(t0 + T.demo.intro, 'intro', e.id, inv.intro, i);
    add(t0 + T.demo.wind, 'wind', null, inv.wind, i);
    add(t0 + T.demo.act, 'act', null, inv.act, i);
    add(t0 + T.demo.outcome, 'outcome', null, e.works ? inv.works : inv.misfire, i);
    add(t0 + T.demo.react, 'react', e.id, e.works ? inv.worksSay : inv.misfireSay, i);
    JUDGES.forEach((j, k) => add(t0 + T.demo.judges[k], 'score', j.id, `${DATA.numbers[scores[i][k]]}. ${remarks[i][k]}`, i));
  });
  const f0 = T.firstBlock + entrants.length * T.block;
  const F = T.finale;
  add(f0 + F.scores, 'scoresIn', head.id, DATA.lines.scoresIn);
  add(f0 + F.totals, 'totals', null, fill(DATA.lines.totals, { a: entrants[0].maker, an: totals[0], b: entrants[1].maker, bn: totals[1], c: entrants[2].maker, cn: totals[2] }));
  const w = entrants[winner];
  add(f0 + F.winner, 'winner', head.id, fill(w.works ? DATA.lines.winner : DATA.lines.winnerMisfire, { name: w.maker, invention: w.name }), winner);
  add(f0 + F.thanks, 'thanks', w.id, DATA.inventions[w.id].thanks, winner);
  const after = slot + 1 < SLOTS ? slot + 1 : -1;
  add(f0 + F.next, 'next', head.id, after < 0 ? DATA.lines.last : fill(DATA.lines.next, { time: timeWords(after), title: DATA.purposes[purposeOf(day, after)].title }));
  const length = f0 + F.end;
  beats.forEach((b, i) => {
    const next = beats[i + 1]?.t ?? length;
    b.hold = Math.max(1.5, next - b.t - 0.3);
  });
  return { day, slot, purpose, title: DATA.purposes[purpose].title, entrants, scores, totals, winner, length, blocks, beats };
}

// the beat in force at `since` seconds into a program (null before its first)
export function beatAt(prog, since) {
  let at = null;
  for (const b of prog.beats) {
    if (b.t <= since) at = b;
    else break;
  }
  return at;
}
