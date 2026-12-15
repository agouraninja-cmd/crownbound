// LINES THAT KNOW THE HOUR (RULINGS R38): which of Martia's spoken lines speak of a time of day, and the hours of
// the city clock (ctx.clock()) each one may be said in. PURE DATA + two tiny pure helpers: it imports nothing and
// loads in plain node, so every district's bench can read it.
// Owner: PEOPLE (src/martia/data/*.js).
//
//   import { TIME_WORDS, HOURS, TIMELESS, fitsHour, lineFor, callFor } from './data/hours.js';
//   fitsHour(text, hour)        → may this line be said at this hour (0–23)? (a line not in HOURS: yes, always)
//   lineFor([a, b, c], hour)    → the first of the lines that fits the hour (the last when none does: each
//                                 district's bench proves one fits at every hour its talk can be had)
//   callFor(list, i, hour)      → the i-th of a list of call-outs, or the next one round that fits the hour (no
//                                 draw of chance is added or lost: the caller draws `i` as it always did)
//
// THE CONTRACT
//   · HOURS maps a line's EXACT text to [from, to): whole hours of the city clock, `from` ≤ hour < `to`; a window
//     whose `from` is past its `to` wraps past midnight ([22, 6) is ten at night to six in the morning).
//   · TIMELESS maps a line's exact text to why its time word ties it to no hour (a habit, a pun, a story, a thing
//     sold). A line is one or the other, never both.
//   · Every string in the six districts' data that matches TIME_WORDS is in HOURS or in TIMELESS: each district's
//     bench scans its own data and fails on a line left in neither (so a line reworded in a time word, or a new
//     one, must be placed here first). Each bench also sweeps a whole day of its clock and fails on a line said
//     out of its hours.
//   · Where a line has a twin for the other hours (a greeting by day and by night), the twins sit side by side in
//     the district's data and the district says lineFor([...]) of them.

// the words that may tie a line to a time of day (whole words, any case)
export const TIME_WORDS = /\b(morning|mornings|noon|afternoon|evening|evenings|tonight|night|nights|midnight|young|early|late|sunrise|sunset|dawn|dusk|dark|lamp|lamps|lantern|lanterns|lunch|supper|breakfast)\b/i;

const W = (from, to) => Object.freeze([from, to]);

export const HOURS = new Map([
  // ---- the Strip (stalls.js): the food stalls' greetings (a few stay open all night by the night's deal)
  ['Honey cakes, baked at dawn. Still soft in the middle. Go on, smell one.', W(6, 24)],
  ['Fish off this morning’s carts, fried in good fat. On bread, with a squeeze of lemon.', W(7, 24)],
  ['Beef stew, on the fire since dawn. A bowl, a spoon, and a heel of bread.', W(7, 24)],
  // …their call-outs (the stalls are all open 8–22; the night's few call too)
  ['Cakes! Baked this morning, gone by noon!', W(6, 12)],
  ['Smell that? That is lunch!', W(11, 15)],
  ['Cheese and an apple! Lunch in one hand!', W(11, 15)],
  ['Beef stew! On the fire since dawn!', W(7, 24)],
  ['Lamps! Light your way home!', W(16, 23)],
  // …the guards' lines by night (stalls.js says a night line from DATA.hours.nightFrom to .nightTo)
  ['The gate stays open, but we watch it close. Get home safe, and keep to the lit streets.', W(19, 7)],
  ['Out late, or out early? Most stalls are shut, but the baker keeps a few rolls warm all night.', W(22, 8)],
  ['It gets cold on the north road at night. If you must go, take a lantern.', W(19, 7)],
  ['Quiet night. The clock keeps me company. It strikes, I count, I stay awake.', W(19, 7)],
  // ---- the smithy (smith.js): the apprentice minds the forge while the smith is abed (20–8)
  ['Evening! I’m Kip, the apprentice. Garrick’s asleep, so I mind the forge at night. Same work, same prices.', W(17, 24)],
  ['You’re up late! I’m Kip, the apprentice. Garrick’s asleep, so I mind the forge at night. Same work, same prices.', W(0, 5)],
  ['Morning! I’m Kip, the apprentice. Garrick’s not up yet, so I mind the forge till eight. Same work, same prices.', W(5, 12)],
  // ---- the dining houses (dining.js): the first house's toast when nothing is done yet, and one joke
  ['Nothing done yet today? The day is still young. A good roast is how big days begin!', W(5, 14)],
  ['Nothing done yet today? There’s still time. A good roast is how a big evening begins!', W(14, 21)],
  ['What did the plate say to the roast? Supper’s on me tonight!', W(12, 24)],
  // ---- the square (contest.js): told in a contest's program, and contests run 10:00–22:59
  ['Thank you! I will stoke the boiler in your honor tonight.', W(6, 24)],
]);

// lines whose time word ties them to no hour, and why (a district's bench fails on one in neither map)
export const TIMELESS = new Map([
  // the Strip
  ['Linnet’s lamps', 'a stall’s name'],
  ['lamps', 'a stall’s ware'],
  ['Brass lamps and tin lanterns. This little one is six coins and burns all night on a cup of oil.', 'a thing sold: how long it burns'],
  ['Come back when the nights get long.', 'the season, not the hour'],
  ['Lanterns! Brass and tin, bright as noon!', 'a likeness: bright as noon'],
  ['Honey cakes, warm from the oven. Soft in the middle and sticky on top. Go on, smell one.', 'the twin for the small hours'],
  ['Fresh fish, fried in good fat. On bread, with a squeeze of lemon.', 'the twin for the small hours'],
  ['Beef stew, slow on the fire for hours. A bowl, a spoon, and a heel of bread.', 'the twin for the small hours'],
  ['Good night.', 'his reply, given only to a guard’s line by night'],
  // the smithy
  ['Garrick’s asleep. I can sell you anything he would, at his prices.', 'said only while the smith is abed'],
  // the dining houses
  ['Nothing done yet today? Then tomorrow’s the day. A good roast helps you sleep on it!', 'the twin for the late hours, and the fallback'],
  ['Why did the knight bring a ladder to supper? He heard the roast was on the house!', 'a joke: the supper is the joke’s'],
  ['An artificer built a clockwork chicken. It lays alarm clocks. Breakfast is very loud now.', 'a joke: a habit'],
  ['What does a knight eat for breakfast? Eggs over easy. Nothing else is easy in armor.', 'a joke: a habit'],
  ['Why did the knight eat his supper in the stable? He wanted a horse-d’oeuvre.', 'a joke: a story'],
  ['What’s a knight’s favorite part of supper? The knight-cap. It’s a cup of cocoa.', 'a joke: a habit'],
  ['What’s a juggler’s favorite supper? Anything he can catch.', 'a joke: a habit'],
  // the club
  ['I wax it with beeswax and a drop of lamp oil. Don’t tell Sir Hamon. He would only tease.', 'lamp oil: a thing'],
  ['The carts from Saltmouth came in late again. Fish all over the east road, I hear.', 'late: behind time, any hour'],
  ['My husband says he’ll be a knight one day. He says it every night, right about here.', 'a habit'],
  ['The knights downstairs talk about the lords all night, they say. I’d give a lot to listen in.', 'a habit'],
  ['The lord of Wendham feeds the ducks on the Wend every morning. The ducks think they own the town now.', 'a habit'],
  ['Coldbrook’s lord counts his sheep at night to fall asleep. Trouble is, he owns twelve thousand.', 'a habit'],
  ['At the last council the king asked for a short meeting. It ran past midnight. Wendham read a poem.', 'a story of another day'],
  ['Coldbrook’s lord says the moor wind keeps him young. It has done fine work on his ears, anyway.', 'young: his age'],
  ['The king’s beard is so long now that a page carries the end of it on feast nights. A very tired page.', 'a habit'],
  ['The old king can still beat any of us at chess. He just takes the whole afternoon to do it.', 'a habit'],
  // the square
  ['Good knight, Sir Clank! I mean, good night, straw man.', 'a pun on knight'],
  ['The Clockwork Rooster! It crows at dawn, every dawn, without fail. Twenty coins.', 'a thing’s habit'],
  ['Also at noon, at supper, and twice at midnight. I cannot find where it keeps its schedule.', 'a thing’s habit'],
  ['They walk home at closing time whether you are in them or not. Mine left without me last night.', 'a story of another day'],
  ['The Up-and-Away Chair! When supper is done, a spring stands you up. No more dozing. Fifteen coins.', 'a thing’s habit'],
  ['It decides when supper is done. Usually at the soup.', 'a thing’s habit'],
  ['Wear it on calm days, and keep near a lamp post.', 'a lamp post: a thing'],
  ['Then it lets them all out at noon, at once. It sounds like a bear in a barrel.', 'a thing’s habit'],
  ['It knocks whether anyone is there or not. All night. Very politely.', 'a thing’s habit'],
]);

// may this line be said at this hour? (a line not in HOURS ties to no hour)
export function fitsHour(text, hour) {
  const w = HOURS.get(text);
  if (!w) return true;
  const h = ((Math.floor(Number(hour)) % 24) + 24) % 24;
  if (!Number.isFinite(h)) return true;
  const [from, to] = w;
  return from <= to ? h >= from && h < to : h >= from || h < to;
}

// the first of `lines` that fits the hour; the last when none does (the benches prove one always fits)
export function lineFor(lines, hour) {
  const list = (Array.isArray(lines) ? lines : [lines]).filter((l) => typeof l === 'string');
  return list.find((l) => fitsHour(l, hour)) ?? list.at(-1) ?? null;
}

// the i-th of a list of call-outs if it fits the hour, else the next one round the list that does (else the i-th)
export function callFor(list, i, hour) {
  const n = list?.length ?? 0;
  if (!n) return null;
  const at = ((Math.floor(i) % n) + n) % n;
  for (let k = 0; k < n; k++) {
    const line = list[(at + k) % n];
    if (fitsHour(line, hour)) return line;
  }
  return list[at];
}
