// THE RACECOURSE'S DATA — src/martia/data/race.js. Owner: RACE. PURE (no DOM, no three): every tuning number of the
// racecourse and EVERY WORD a player reads there (the district src/martia/race.js and its site
// src/scene/martia/sites/racecourse.js read it; the bench scripts/bench/race.node.mjs runs every string of DATA
// through scripts/bench/martia-words.mjs). LAZY: reached only through the Martia chunk.
//
// Plain modern American English; a speech-box line ≤ 118 letters, a reply ≤ 60; no religion, no real place or
// year. A line that fills in his name has a second form that reads without one (facts().name may be ''). Fills:
// {name} his name · {time} a time as TIME_WORDS writes it · {n} {paid} {prize} numbers · {rider} a rider's name ·
// {sash} a sash's color · {place} a place as PLACES writes it · {list} the day's field, as FIELD writes it.
//
// The sacred rule: the course takes an ENTRY FEE (5 coins, kept when the race is run to its end, given back when it
// is cut short) and pays places 1–3 through the ONE purse. Nothing here pays or sells XP, streak or stamina.

// ------------------------------------------------------------------------------------------------ the numbers
export const NUMBERS = {
  near: 60, // his people are made and the lap is run only while he is within this of the course's ground…
  // …and DRAWN only within this (R37 (a): from farther he is behind the Strip's blocks or the walls, so the riders
  // 100–140 off cost ten draws a view he cannot see; made already, they are there the moment he comes in sight)
  shown: { near: 30, far: 34 },
  figures: 10, // the most of this district's people shown at once (R22, R38): the steward, four riders, a spectator, four watchers
  fee: 5, // the stakes race's entry fee (R23: a fee, not a stake)
  prizes: [20, 10, 5], // first, second, third — through the purse, whole
  minStamina: 45, // no race (a trial or the stakes) begins with less (DESIGN §3)
  laps: { trial: 1, stakes: 2 },
  stakesPerDay: 1,
  fade: 0.8, // seconds of dark while horse and rider are stood at the line
  beat: 1, // seconds a beat of the count ("Three…", "Two…", "One…")
  beats: 3,
  limit: { trial: 75, stakes: 120 }, // seconds after the flag: a trial not home by then has no time; the stakes race is called
  // the field: paces (of a gallop) and lanes (off the centre-line, − toward the infield) dealt to four riders by the date
  paces: [0.93, 0.97, 1.0, 1.03],
  lanes: [-3, -1, 1, 3],
  // the rule the deal keeps (brief: 9 of the 24 pairings): a clean centre-line gallop has exactly `ahead` rivals home
  // before it; a gallop on `insideLane` has none
  ahead: 2,
  insideLane: -4, // one unit off the inner rail
  // a bump (the riders are not solid): his horse inside a rival's box (along, across: half sizes) loses `keep` of
  // her pace, once a rival each `every` seconds
  bump: { along: 1.9, across: 0.8, keep: 0.85, every: 1.5 },
  // the riders after the line: reined in at `brake` to a walk, then home to the paddock at `walk`
  brake: 4,
  walk: 3.2,
  // the riders' own lap he may watch: on the hour, these hours, within the first `minutes` of it, once an hour
  show: { from: 8, to: 23, minutes: 10, wait: 2.5 },
  // a lap that does not count (the line crossed with a gate missed) is said again only after this many seconds
  noLapEvery: 6,
  // the steward's spot
  stewardRadius: 4.5,
};

// ------------------------------------------------------------------------------------------------ the people
export const STEWARD = {
  name: 'Kell Farrow',
  short: 'Kell',
  meet: 'martia:race-steward',
  flag: [0x2a4e8a, 0xf2ece0], // his tabard and his flag: blue and white
};
// the riders' names and the sashes they may wear (the date deals four of each; a sash's color is said by its word)
export const RIDERS = ['Tegan', 'Sully', 'Saffi', 'Coll', 'Mabry', 'Emlyn', 'Odo', 'Asta', 'Tolly', 'Tova', 'Orvin', 'Kerra'];
export const SASHES = [
  { word: 'blue', hex: 0x2f6fb0 },
  { word: 'red', hex: 0xb23a48 },
  { word: 'green', hex: 0x3a8a5a },
  { word: 'gold', hex: 0xd9a22a },
  { word: 'purple', hex: 0x7a3f9a },
  { word: 'teal', hex: 0x2f8f8a },
  { word: 'white', hex: 0xf2ece0 },
  { word: 'black', hex: 0x1a1a1e },
];
export const SILKS = [0xe8e0cc, 0x4a5a8a, 0x8a3a2a, 0x6a7a3a, 0xc9a23a, 0x3a6a7a];
// the spectator in the stand (a person of townfolk's 'diner' kind, seated on the front tier)
export const SPECTATOR = { kind: 'diner', woman: true };
// the watchers in the stand (RULINGS R38): townsfolk of the 'diner' kind seated on the stand's four watchers' seats
// (the site's places.watchers) through the course's hours (NUMBERS.show.from to .to, the hours the riders run their
// laps) and whenever a race is on; `seed`: the first of their own seeds (one a watcher: seed + i, never a stream drawn
// from elsewhere); `women`: which of them are women, in the seats' order
export const WATCHERS = { kind: 'diner', seed: 0x7ace30, women: [false, true, true, false] };

// ------------------------------------------------------------------------------------------------ the words
export const LABELS = {
  steward: 'Talk to the steward',
};

// a time: one place after the point
export const TIME_WORDS = { seconds: '{time} seconds', none: 'no time yet' };
export const PLACES = ['first', 'second', 'third', 'fourth', 'fifth'];

export const TALK = {
  // E at the steward
  hello: 'Welcome to the course. A time trial is free, any time. The stakes race is once a day, 5 coins to enter.',
  helloNamed: 'Welcome to the course, {name}. A time trial is free. The stakes race is once a day, 5 coins to enter.',
  noHorse: 'You need a horse to race here. Hugh at the Foregate sells good ones. Come back in the saddle.',
  onFoot: 'Get up on your horse and ride her over to the rail. Then we can talk about a race.',
  tired: 'You look worn out, friend. Rest up and come back. No race starts here under 45 stamina.',
  replies: {
    trial: 'Ride a time trial.',
    stakes: 'Enter the stakes race.',
    rules: 'How does it work?',
    times: 'What are the times?',
    no: 'Not now.',
    anyway: 'Race anyway.',
  },
  bye: 'Any time. The course is open.',
  // the stakes chosen while today's purse is spent: said before the fee (RULINGS R43, economy-3)
  purseSpent: 'You’ve won all the prize money the city pays one person in a day. Win now and it’s a ribbon, not coins.',
  // the rules, one line a press of "More."
  rules: [
    'Every horse here can run. The race is in the rider’s line.',
    'The horses are about as fast as each other today. Barding looks fine, but it changes nothing on the turf.',
    'Hold the inside and you run less ground. Touch a rail and she loses her pace. Bump a rider and you lose a little.',
    'Cut across the infield and it’s no lap. You have to go all the way around, past the far side.',
    'Win and the course pays 20. Second gets 10, third gets 5. The entry fee stays with the course.',
  ],
  more: 'More.',
  enough: 'Got it.',
  // the times
  timesNone: 'You have no times on the board yet. One lap against the clock is free whenever you like.',
  timesLap: 'Your best lap is {time}.',
  timesBoth: 'Your best lap is {time}. Your best two laps are {two}.',
  field: 'Today’s field: {list}.',
  // the stakes, refused
  usedToday: 'You’ve run today’s stakes race. Come back tomorrow. The time trial is open whenever you like.',
  noCoins: 'The stakes race is 5 coins to enter. Come back when you have them.',
  // the start
  trialGo: 'One lap against the clock. I’ll count three, then the flag. The clock stops at the line.',
  stakesGo: 'Two laps, five horses. I’ll count three, then the flag. Keep your line.',
};

// what is said over the race (captions: no box, no reply)
export const CALLS = {
  count: ['Three...', 'Two...', 'One...'],
  go: 'Go!',
  fee: 'You pay the 5-coin entry fee.',
  noLap: 'That doesn’t count as a lap. Go all the way around the course.',
  lap: 'One lap down in {time}. One more!',
  // the trial's end
  trialTime: 'One lap in {time}.',
  trialBest: 'One lap in {time}. That’s your best lap yet!',
  trialSlower: 'One lap in {time}. Your best is still {best}.',
  trialOut: 'Time’s up. That lap had no time.',
  // the stakes' end
  placed: 'You finish {place} in {time}.',
  placedNamed: '{name} finishes {place} in {time}!',
  won: 'The course pays you {paid} coins.',
  wonPart: 'The course pays you {paid} of the {prize} coins. That’s all it can pay today.',
  ribbon: 'A ribbon for you. The stewards have paid one man all they may today.',
  noPrize: 'No prize this time. The entry fee stays with the course.',
  bestTwo: 'That’s your best two laps yet!',
  called: 'The race is called. You finish fifth.',
  // cut short
  cutStakes: 'The race is off. Your 5 coins are back.',
  cutTrial: 'The trial is off.',
  cutRace: 'The race is off.',
  reload: 'The last race was cut short. Your 5 coins are back.',
  // the riders' own lap on the hour (a hail from the steward, never under quiet)
  showHail: 'Riders out! Watch from the rail.',
};

// the TIMES BOARD (the words the district draws on the blank board the site built), one string a line
export const BOARD = {
  title: 'Times',
  lap: 'Your best lap: {time}',
  two: 'Your best two laps: {time}',
  none: 'Your best lap: no time yet',
  field: 'Today’s field, two laps',
  row: '{rider}, {sash} sash: {time}',
  you: 'You today: {place}, {time}',
};
// the day's field said in one line: "Tegan in blue, Saffi in gold, …"
export const FIELD = { one: '{rider} in {sash}', join: ', ' };

// the test world's row (src/proving/commands.js): the word `race`
export const COMMAND = {
  usage: 'race go | trial | stakes | reset',
  about: 'The racecourse: be put in the saddle at the start line, run a time trial or the stakes race, or begin a new day.',
  fail: {
    city: 'The city is not loaded yet. Try `martia load` first.',
    word: 'Say `race go`, `race trial`, `race stakes` or `race reset`.',
    horse: 'You have no horse. Try `horse give` first.',
    mount: 'She could not be mounted here. Stand clear and try again.',
    busy: 'A race is on. Finish it or ride off the course first.',
    refused: 'The steward said no: {why}',
  },
  done: {
    go: 'In the saddle at the line.',
    trial: 'A time trial begins.',
    stakes: 'The stakes race begins.',
    reset: 'A new day at the course: the stakes race may be run again.',
  },
};

// everything at once, for the words bench (stringsIn) and the district
export const DATA = { NUMBERS, STEWARD, RIDERS, SASHES, SILKS, SPECTATOR, WATCHERS, LABELS, TIME_WORDS, PLACES, TALK, CALLS, BOARD, FIELD, COMMAND };
