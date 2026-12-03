// When & where, made quick (2026-12-01, the owner: "Create the 3 alternatives"
// — one-tap chips of his own places and times, an "Add to my calendar" link, and
// an ink icon for each place). Since The Calendar (2026-12-02) a daily deed is
// set at an HOUR of the Quest Board's calendar and given a place, and its plan
// is written from the two ("at 3 PM, at the library") for whoever reads a
// deed's when & where. This file reads a plan into its two halves, writes one
// from an hour and a place, and makes the Google Calendar link. Pure: no
// state, no DOM — it loads in plain node, and the smoke suite reads it there.

// What the chips offer before he has taught them his own: words a student's
// day is made of. Learned ones come first and push these off the row.
export const DEFAULT_WHEN = ['this morning', 'after class', 'before dinner', 'this evening'];
export const DEFAULT_WHERE = ['at home', 'at the library', 'at the gym', 'at the courts'];
export const CHIPS_SHOWN = 6; // chips in each row
export const CHIPS_KEPT = 8; // learned words kept, newest first
export const CHIP_MAX = 26; // a half longer than this is not a chip, only a plan

const TIME_WORDS =
  /\b(morning|afternoon|evening|night|tonight|today|noon|midday|lunch|breakfast|dinner|supper|before|after|class|lecture|practice|wake|bed|first thing|o'?clock|am|pm|a\.m\.|p\.m\.)\b|\d/i;
export const isWhen = (words) => TIME_WORDS.test(words);

const tidy = (s) => String(s ?? '').replace(/\s+/g, ' ').trim();

// "after class, at the library" → { when: 'after class', where: 'at the library' }.
// Split at the first comma; each half is told by whether it speaks of time.
// One half alone is a when if it speaks of time, else a where.
export function splitPlan(text) {
  const t = tidy(text);
  if (!t) return { when: '', where: '' };
  const cut = t.indexOf(',');
  if (cut < 0) return isWhen(t) ? { when: t, where: '' } : { when: '', where: t };
  const a = tidy(t.slice(0, cut));
  const b = tidy(t.slice(cut + 1));
  // written the other way round: "at the gym, at 7am"
  if (!isWhen(a) && isWhen(b)) return { when: b, where: a };
  return { when: a, where: b };
}

export function composePlan({ when, where }) {
  return [tidy(when), tidy(where)].filter(Boolean).join(', ');
}

const same = (a, b) => tidy(a).toLowerCase() === tidy(b).toLowerCase();
export const sameWords = same;

// A chip's words learned from a plan he set, newest first, no twice, at most
// CHIPS_KEPT. Returns a new list (or the old one, untouched, if nothing is new).
export function learnChip(list, words) {
  const w = tidy(words);
  if (!w || w.length > CHIP_MAX) return list;
  return [w, ...list.filter((x) => !same(x, w))].slice(0, CHIPS_KEPT);
}

// What a row of chips shows: his own words first, then the defaults he has
// not already got, CHIPS_SHOWN in all.
export function chipRow(learned, defaults) {
  const out = [...learned];
  for (const d of defaults) if (!out.some((x) => same(x, d))) out.push(d);
  return out.slice(0, CHIPS_SHOWN);
}

// A chip's label: its words with a capital ("At the library").
export const chipLabel = (w) => (w ? w[0].toUpperCase() + w.slice(1) : w);

// ---------- the hour and the place (the Quest Board's calendar) ----------

export const WHERE_MAX = 40; // a place's words, at most

// 15 → "3 PM", 0 → "12 AM", 12 → "12 PM"
export function hourLabel(h) {
  const h12 = ((h + 11) % 12) + 1;
  return `${h12} ${h < 12 ? 'AM' : 'PM'}`;
}

export const tidyWhere = (w) => tidy(w).slice(0, WHERE_MAX);

// a place said after "at 3 PM, …": "the library" → "at the library", "in my
// room" as it is (words that already start with their own little word)
const PLACE_WORD = /^(at|in|on|by|near|with|from|to|inside|outside|around|under|over|behind|beside|up|down|into|out)\b/i;
export const placeWords = (w) => {
  const t = tidy(w);
  return !t || PLACE_WORD.test(t) ? t : `at ${t}`;
};

// A time of day as the calendar says it: 915 (minutes from midnight) → "3:15 PM",
// 900 → "3 PM", 0 or 1440 → "12 AM".
export function timeLabel(min) {
  const h = Math.floor(min / 60) % 24;
  const m = min % 60;
  return `${((h + 11) % 12) + 1}${m ? `:${String(m).padStart(2, '0')}` : ''} ${h < 12 ? 'AM' : 'PM'}`;
}

// A deed's span: "3:15 – 4:15 PM", or "11:30 AM – 12:30 PM" across noon.
export function spanLabel(at, mins) {
  const a = timeLabel(at);
  const b = timeLabel(at + mins);
  return a.slice(-2) === b.slice(-2) ? `${a.slice(0, -3)} – ${b}` : `${a} – ${b}`;
}

// How long: "15 min", "1 hr", "1 hr 30 min", "2 hrs".
export function lengthLabel(mins) {
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  const hrs = h ? `${h} hr${h > 1 ? 's' : ''}` : '';
  return [hrs, m ? `${m} min` : ''].filter(Boolean).join(' ');
}

// A deed's plan, written from its start (minutes from midnight) and place:
// "at 3:15 PM, at the library".
export function deedPlan(at, where = '') {
  return composePlan({ when: `at ${timeLabel(at)}`, where: placeWords(where) });
}

// ---------- Google Calendar ----------

// Words of the day and the hour each most likely means (24h). The first that
// appears in the when wins, so the longer phrases come first.
const HOURS = [
  [/before breakfast/, 7],
  [/first thing|wake|breakfast/, 8],
  [/after (dinner|supper)/, 19],
  [/before (dinner|supper)/, 17],
  [/after lunch/, 13],
  [/before lunch/, 11],
  [/before bed/, 21],
  [/lunch|noon|midday/, 12],
  [/after class|after practice/, 15],
  [/afternoon/, 14],
  [/dinner|supper/, 18],
  [/morning/, 9],
  [/evening|tonight/, 19],
  [/night|bed/, 21],
];

// "7pm" "7:30 pm" "at 4" "16:00" → [hour, minute]; a bare 1–7 is taken as
// the afternoon (nobody plans a deed for four in the morning).
function clockIn(when) {
  const m = when.match(/\b(\d{1,2})(?::(\d{2}))?\s*(a\.?m\.?|p\.?m\.?)?(?![\d:])/i);
  if (!m) return null;
  let h = Number(m[1]);
  const min = Number(m[2] ?? 0);
  const ap = (m[3] ?? '').toLowerCase().replace(/\./g, '');
  if (h > 23 || min > 59) return null;
  if (ap === 'pm' && h < 12) h += 12;
  else if (ap === 'am' && h === 12) h = 0;
  else if (!ap && h >= 1 && h <= 7) h += 12;
  return [h, min];
}

// When today the deed most likely starts, by its when: a clock time if one is
// written, else the hour its words mean, else (or if that hour is gone) the
// next half hour from now. Google's editor lets him move it before he saves.
export function planStart(plan, now = new Date()) {
  const { when } = splitPlan(plan);
  const w = when.toLowerCase();
  let hm = clockIn(w);
  if (!hm) {
    const hit = HOURS.find(([re]) => re.test(w));
    if (hit) hm = [hit[1], 0];
  }
  if (hm) {
    const at = new Date(now.getFullYear(), now.getMonth(), now.getDate(), hm[0], hm[1]);
    if (at > now) return at;
  }
  const next = new Date(now.getFullYear(), now.getMonth(), now.getDate(), now.getHours(), now.getMinutes() < 30 ? 30 : 60);
  return next;
}

const pad = (n) => String(n).padStart(2, '0');
// Google's floating local time: YYYYMMDDTHHMMSS, read in the calendar's own zone
const stamp = (d) => `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(d.getHours())}${pad(d.getMinutes())}00`;

export const EVENT_MINUTES = 60; // a plan's event, when nothing says how long

// A link that opens Google Calendar's new-event page with the deed filled in.
// Nothing is sent anywhere until he follows it; nothing is saved until he
// presses Save there. No key, no account of ours. `start` is the deed's own
// hour on the calendar when it has one; else the plan's words are read for one.
export function calendarUrl(deedText, { plan = '', where = '', start = null, minutes = EVENT_MINUTES, now = new Date() } = {}) {
  const from = start ?? planStart(plan, now);
  const end = new Date(from.getTime() + minutes * 60000);
  const p = new URLSearchParams({
    action: 'TEMPLATE',
    text: tidy(deedText),
    dates: `${stamp(from)}/${stamp(end)}`,
    details: 'A deed set on the Quest Board’s calendar.',
  });
  // "at the library" → "the library" for the location box
  const place = tidy(where || splitPlan(plan).where).replace(/^at\s+/i, '');
  if (place) p.set('location', place);
  try {
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (zone) p.set('ctz', zone);
  } catch {
    // no zone known: Google reads the time in the calendar's own
  }
  return `https://calendar.google.com/calendar/render?${p}`;
}
