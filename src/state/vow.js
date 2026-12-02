// The Vow (2026-12-01, the owner: "Implement ideas 1 through 5 and 10" — of a
// list Claude gave him for helping with addictions): a thing he has sworn off,
// or cut down to so many times a week, and the days he has kept it. A slip is
// one day, never the whole road: nothing counts back down to nought, and
// nothing is paid or taken either way.
//
// This file only READS a vow — a day's verdict, the month's tally, the pattern
// of the pulls, his sleep and his coin set side by side. Pure: no state, no
// DOM; it loads in plain node. The changes are made in state.js; the panel is
// src/ui/vow.js; the candle stands on the hovel's pot shelf (structures.js).
//
// A vow (state.vow, absent = none — no saveVersion bump):
//   text     his words for it, named in code if he likes ("the old habit")
//   limit    times a week allowed: 0 = not at all
//   begun    the day it was sworn (earlier, if he had already kept it some days)
//   days     { 'YYYY-MM-DD': uses } — 0 kept clean, n times used; absent = not marked
//   cost     what a day of it would cost him, in real money (optional)
//   putBy    how much of the coin it kept he has put into savings
//   slips    [{ date, before?: [trigger], seen? }] — a day over the vow, looked at the next morning
//   urges    [{ at: ISO, before?, where?, instead?, outcome?: 'passed'|'gave' }] — every candle lit
//   candle   { lit: ISO } while one burns
//   instead  his own things to do instead, newest first
//   plans    [{ when, where, then }] — if-then plans
//   chips    { when: [], where: [] } — the times and places he has told it, newest first
import { todayStr, weekStartStr } from './dates.js';

export const VOW_WORDS_MAX = 40; // his words for it
export const INSTEAD_MAX = 40; // the words of one thing to do instead
export const CHIP_WORDS_MAX = 26; // a when or a where

// What can come before a pull or a slip — one tap each. (HALT, and two more
// that are common enough to name.)
export const TRIGGERS = {
  tired: 'Tired',
  lonely: 'Lonely',
  bored: 'Bored',
  stressed: 'Stressed',
  friends: 'With friends',
  hungry: 'Hungry',
};
// …as they read inside a sentence
export const TRIGGER_PHRASE = {
  tired: 'when tired',
  lonely: 'when lonely',
  bored: 'when bored',
  stressed: 'when stressed',
  friends: 'with friends',
  hungry: 'when hungry',
};
// one thing to try, by what came before
export const TRIGGER_HINTS = {
  tired: 'tiredness wears the will thin. On a long day, plan the evening before it comes — or simply go to bed early.',
  lonely: 'loneliness pulls hard. Reach for a person first: one message to a friend before anything else.',
  bored: 'boredom wants filling. Keep one thing close by that keeps your hands and head busy — a walk, a book, a chore.',
  stressed: 'stress wants relief. Find one that costs nothing: ten slow breaths, a walk round the block, a hot shower.',
  friends: 'among friends, the pull comes from the whole room. Decide before you go, and have your answer ready.',
  hungry: 'hunger can feel like craving. Eat something first, then see whether the pull is still there.',
};

// what the candle offers before he has written his own
export const DEFAULT_INSTEAD = ['a glass of water', 'a walk outside', 'ten push-ups', 'text a friend', 'a hot shower', 'something to eat'];
// the if-then plan's times and places before he has taught it his own
export const VOW_WHEN = ['late at night', 'after class', 'in the evening', 'when I wake', 'on the weekend'];
export const VOW_WHERE = ['at home', 'in my room', 'at a party', 'out with friends'];

// ---------- days ----------

export const dateOf = (ymd) => {
  const [y, m, d] = ymd.split('-').map(Number);
  return new Date(y, m - 1, d);
};
export const shiftDay = (ymd, n) => {
  const d = dateOf(ymd);
  d.setDate(d.getDate() + n);
  return todayStr(d);
};

// times used on a day: a whole number, or undefined while the day is not marked
export function usesOn(vow, date) {
  const n = vow.days?.[date];
  return Number.isFinite(n) ? n : undefined;
}

// the uses of a day's week (Monday on) up to and including that day
export function weekUses(vow, date) {
  let total = 0;
  for (let d = weekStartStr(dateOf(date)); d <= date; d = shiftDay(d, 1)) total += Math.max(0, usesOn(vow, d) ?? 0);
  return total;
}

// How a day stands: 'unmarked', 'kept' or 'slip'. A day of none is always
// kept; a day of some is kept while the week is still within the limit, and
// a slip once it goes past it (a vow of none: at the first).
export function dayVerdict(vow, date) {
  const n = usesOn(vow, date);
  if (n === undefined) return 'unmarked';
  if (n <= 0) return 'kept';
  const limit = vow.limit ?? 0;
  if (limit <= 0) return 'slip';
  return weekUses(vow, date) > limit ? 'slip' : 'kept';
}

// The counts: days kept and slipped since it began, and this month's — and the
// days of this month gone by without a mark (today is not counted unmarked:
// it is not over).
export function vowTally(vow, now = new Date()) {
  const today = todayStr(now);
  const month = today.slice(0, 7);
  const t = { kept: 0, slips: 0, monthKept: 0, monthSlips: 0, monthUnmarked: 0, begun: vow.begun };
  let d = vow.begun;
  for (let guard = 0; d <= today && guard < 4000; guard++, d = shiftDay(d, 1)) {
    const v = dayVerdict(vow, d);
    if (v === 'kept') t.kept += 1;
    else if (v === 'slip') t.slips += 1;
    if (d.slice(0, 7) !== month) continue;
    if (v === 'kept') t.monthKept += 1;
    else if (v === 'slip') t.monthSlips += 1;
    else if (d < today) t.monthUnmarked += 1;
  }
  return t;
}

// the last `n` days, oldest first, ending today
export function lastDays(n, now = new Date()) {
  const today = todayStr(now);
  return Array.from({ length: n }, (_, i) => shiftDay(today, i - (n - 1)));
}

// the slips the morning looks at: from a day before today, not looked at yet
export function slipsToLookAt(vow, now = new Date()) {
  const today = todayStr(now);
  return (vow.slips ?? []).filter((s) => !s.seen && s.date < today);
}

// ---------- the candle ----------

// seconds left to the candle lit at `litIso`, which burns `minutes`
export function candleLeft(litIso, minutes, now = new Date()) {
  return Math.max(0, minutes * 60 - (now.getTime() - new Date(litIso).getTime()) / 1000);
}

// ---------- the pattern of the pulls ----------

export function hourBand(h) {
  if (h >= 5 && h < 12) return 'in the morning';
  if (h >= 12 && h < 17) return 'in the afternoon';
  if (h >= 17 && h < 22) return 'in the evening';
  return 'late at night';
}

const top = (tally) => Object.entries(tally).sort((a, b) => b[1] - a[1])[0] ?? null;

// The pulls (each candle lit) and the slips of the last `days` days: when the
// pulls come, what comes before them and where he is, and how many he rode out.
export function urgePattern(vow, days = 30, now = new Date()) {
  const from = shiftDay(todayStr(now), -days);
  const urges = (vow.urges ?? []).filter((u) => todayStr(new Date(u.at)) >= from);
  const slips = (vow.slips ?? []).filter((s) => s.date >= from);
  const bands = {};
  const tags = {};
  const wheres = {};
  const label = {}; // a place as he first wrote it
  let passed = 0;
  let gave = 0;
  for (const u of urges) {
    const band = hourBand(new Date(u.at).getHours());
    bands[band] = (bands[band] ?? 0) + 1;
    for (const t of u.before ?? []) tags[t] = (tags[t] ?? 0) + 1;
    if (u.where) {
      const k = u.where.toLowerCase();
      wheres[k] = (wheres[k] ?? 0) + 1;
      label[k] ??= u.where;
    }
    if (u.outcome === 'passed') passed += 1;
    else if (u.outcome === 'gave') gave += 1;
  }
  for (const s of slips) for (const t of s.before ?? []) tags[t] = (tags[t] ?? 0) + 1;
  const where = top(wheres);
  return {
    days,
    urges: urges.length,
    slips: slips.length,
    passed,
    gave,
    band: top(bands), // ['late at night', 5]
    tags: Object.entries(tags).sort((a, b) => b[1] - a[1]), // [['tired', 4], …]
    where: where ? [label[where[0]], where[1]] : null,
    told: urges.length + slips.filter((s) => s.before?.length).length, // how much there is to read
  };
}

// The pattern said in a sentence, or '' while there is too little to read.
export function patternWords(p) {
  if (p.told < 3) return '';
  const parts = [];
  if (p.band && p.urges >= 2) parts.push(`mostly ${p.band[0]} (${p.band[1]} of ${p.urges})`);
  if (p.tags.length) parts.push(`most often ${TRIGGER_PHRASE[p.tags[0][0]]}`);
  if (p.where && p.where[1] >= 2) parts.push(`usually “${p.where[0]}”`);
  if (!parts.length) return '';
  const last = parts.length > 1 ? `, and ${parts.pop()}` : '';
  return `The pull comes ${parts.join(', ')}${last}.`;
}

// ---------- sleep and coin, side by side ----------

// the day a night belongs to: a bed at 1 AM is still the night of the day before
export function nightOf(bedIso) {
  return todayStr(new Date(new Date(bedIso).getTime() - 6 * 3600e3));
}

// His nights after a day the vow was kept, against his nights after a slip:
// how many of each and their average hours. Only nights with a morning marked.
export function sleepSideBySide(vow, sleepLog = []) {
  const out = { kept: { nights: 0, hours: 0 }, slip: { nights: 0, hours: 0 } };
  for (const n of sleepLog) {
    if (!n.bed || !n.wake) continue;
    const hours = (new Date(n.wake) - new Date(n.bed)) / 3600e3;
    if (!(hours >= 1 && hours <= 16)) continue;
    const v = dayVerdict(vow, nightOf(n.bed));
    if (v === 'unmarked') continue;
    out[v].nights += 1;
    out[v].hours += hours;
  }
  for (const k of ['kept', 'slip']) out[k].hours = out[k].nights ? Math.round((out[k].hours / out[k].nights) * 10) / 10 : 0;
  return out;
}

const cents = (n) => Math.round(n * 100) / 100;

// The coin a clean day kept from going out (days of none, at what a day of it
// costs), what of that he has already put into savings, and what is left to.
export function coinKept(vow) {
  const cost = vow.cost > 0 ? vow.cost : 0;
  let clean = 0;
  for (const [d, n] of Object.entries(vow.days ?? {})) if (n === 0 && d >= vow.begun) clean += 1;
  const kept = cents(clean * cost);
  const putBy = vow.putBy ?? 0;
  return { clean, cost, kept, putBy, unbanked: Math.max(0, cents(kept - putBy)) };
}

// ---------- the if-then plans ----------

const tidy = (s) => String(s ?? '').replace(/\s+/g, ' ').trim();

// "If late at night, in my room — a walk outside instead."
export function planWords(p) {
  const cond = [tidy(p.when), tidy(p.where)].filter(Boolean).join(', ');
  return `If ${cond} — ${tidy(p.then)} instead.`;
}
