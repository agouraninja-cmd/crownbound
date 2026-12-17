import * as THREE from 'three';
import { person, rider } from '../scene/martia/townfolk.js';
import { makeRng } from '../scene/meshUtils.js';
import { CONFIG } from '../state/config.js';
import { todayStr } from '../state/dates.js';
import { DATA, NUMBERS, STEWARD, RIDERS, SASHES, SILKS, SPECTATOR, WATCHERS, TIME_WORDS, PLACES, TALK, CALLS, BOARD, FIELD, COMMAND } from './data/race.js';

// A DISTRICT OF MARTIA — src/martia/race.js: THE RACECOURSE. Owner: RACE (with its site
// src/scene/martia/sites/racecourse.js and its data src/martia/data/race.js). LAZY: the one Martia chunk (the glue's
// DISTRICT_TABLE, id 'race', site 'racecourse').
//
// THE CONTRACT (DISTRICT-COMMON; the master design §3):
//   createRace(ctx) → { id: 'race', update(dt), interact(spot) → handled, step(dt), state(), abort(reason),
//                       vet(section), busy(), dispose(), command(args, fail, game) }
//   · It reads its site ONLY through ctx.city.sites.racecourse (marks line / walk / railside / gate; places oval,
//     steward, spectator, watchers, riders, gap, board, post, paddock; the spot `steward`; rect) — all WORLD.
//   · Its people (≤ NUMBERS.figures = 10: the steward, four riders, a spectator in the stand and four watchers seated
//     in it through the course's hours and while a race is on, R38) are made here with
//     townfolk.js (parent ctx.city.live), lazily, one a step, once he is within NUMBERS.near of the course's ground;
//     shown nearest first (drawn only within NUMBERS.shown of the ground: R37), stepped only while shown. The board's WORDS (a canvas on one small plane, only
//     where there is a document) and the steward's flag are this file's too (R21); dispose() takes them all out.
//   · update(dt) does the people, the board and the course's pace rule; step(dt) is the clockwork alone (the
//     count, the race's clock, his laps through the four gates, the field's run, a bump, the riders' lap on the
//     hour). Time is dt and ctx.clock(); chance is makeRng on a seed of the date and a name.
//   · command(args, fail, game) is ONE MORE method than the contract names: the test world's row (COMMANDS, the
//     word `race`) reaches the district through it (game.martia.districts.race.command).
//
// WHAT HAPPENS HERE
//   E at the steward (spot kind 'race': offered in the saddle and on foot). With no horse: Hugh at the Foregate.
//   On foot: get in the saddle. In the saddle, a TIME TRIAL (free, any number: one lap) or THE STAKES RACE (once a
//   day, 5 coins to enter, two laps against four riders), the rules, or the times. A race begins only with
//   NUMBERS.minStamina or more. Begun: the screen fades (ctx.fade), he is stood at the line in the saddle
//   (ctx.ride.placeAt), the keys held (ctx.ride.hold) through a three-beat count, and at the flag let go; the
//   course lets her gallop (ctx.ride.onCourse(true) whenever he is in the saddle on the course's ground, false
//   off it). The clock runs from the flag; a LAP counts only past four hidden gates in order (the north bend's apex,
//   the far straight, the south bend's apex, the home straight before the line) and then the line. The stakes' fee
//   is taken with spendCoins as the count begins (with the day's try: dayCount) and kept when the race is run to
//   its end; a place 1–3 is paid 20 / 10 / 5 WHOLE through the purse (purseWin: what it actually paid is said;
//   past it, a ribbon and the stewards' line). Places: 1 + the riders whose two-lap time (their run is exact: a
//   standing start at the gallop's own pick-up, then their pace) is under his.
//   THE FIELD: four riders on lanes −3 / −1 / +1 / +3 off the centre-line at 0.93 / 0.97 / 1.00 / 1.03 of a gallop,
//   which pace on which lane dealt by the date among the pairings that keep the rule (pairings(): a clean
//   centre-line gallop has exactly two of them home before it; one unit off the inner rail, none). Not solid: his
//   horse in a rider's box loses NUMBERS.bump.keep of her pace (once a rider each NUMBERS.bump.every seconds).
//   THE RIDERS' OWN LAP: on the hour from 8 to 23, within its first minutes, once an hour, while he is near and
//   no race of his is on (never under ctx.quiet): they walk out to the line, the steward flags them away, one lap,
//   and home to the paddock.
//   CUT SHORT (any abort — his leaving the course's ground, a journey or a deed's sheet; a panel only pauses it —,
//   his getting down, his stamina spent, the test world's `race reset`): no result — the fee back with addCoins, the day's try left used, nothing won, the keys
//   let go, the riders home. After a reload the fee comes back from section.open.
//
// THE SECTION (state.martia.race; every field optional): { lap: seconds (his best trial lap), two: seconds (his
//   best two laps, the stakes), open: { coins, date } (a fee in hand), last: { date, place 1…5, time } (his last
//   stakes race) }. vet() refuses anything else. The day's try is the tallies' own (dayCount('race', 'stakes')).
//
// The sacred rule holds here as everywhere: nothing in this file pays or sells XP, streak or stamina.

const ID = 'race';
const SITE = 'racecourse';
const YMD = /^\d{4}-\d{2}-\d{2}$/;
const KEYS = ['lap', 'two', 'open', 'last'];
const plain = (o) => !!o && typeof o === 'object' && !Array.isArray(o);
export const GALLOP = CONFIG.travel.ride.gallop; // your horse's top speed; a rival runs at its pace (NUMBERS paces) times this, and barding changes nothing
export const ACCEL = CONFIG.travel.ride.accel; // a horse's pick-up (player.js: her pace gathered at this)
const TURN_RATE = 3; // rad/s a walking rider turns

// a 32-bit hash of a string (FNV-1a): the seeds of the date and a name
export function hashOf(text) {
  let h = 0x811c9dc5;
  const s = String(text);
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}
const fill = (text, vals) => String(text).replace(/\{([a-z]+)\}/gi, (m, k) => (vals[k] !== undefined ? String(vals[k]) : m));
export const timeWords = (t) => (Number.isFinite(t) && t > 0 ? fill(TIME_WORDS.seconds, { time: t.toFixed(1) }) : TIME_WORDS.none);

// ------------------------------------------------------------------------------------------------ the track (pure)
// The oval's frame from the site's place `oval` (WORLD): u runs up the home straight (the race's way out of the
// line), w points from the oval's middle to the home straight. A point is (a along u, b along w); lane L runs at
// b = bendR + L on the home straight (− toward the infield).
export function frameOf(oval) {
  const f = oval.facing;
  return { cx: oval.x, cz: oval.z, ux: Math.sin(f), uz: Math.cos(f), wx: Math.cos(f), wz: -Math.sin(f), H: oval.straight / 2, R0: oval.bendR, half: oval.trackWidth / 2, a0: oval.lineA };
}
export const loopLength = (oval, lane) => 2 * oval.straight + 2 * Math.PI * (oval.bendR + lane);
// a standing start: the distance covered after t seconds, and the time to cover d, at top speed v with pick-up a
export function distAt(t, v, a = ACCEL) {
  if (!(t > 0)) return 0;
  const tv = v / a;
  return t <= tv ? 0.5 * a * t * t : 0.5 * v * tv + v * (t - tv);
}
export function timeFor(d, v, a = ACCEL) {
  const dv = (v * v) / (2 * a);
  return d <= dv ? Math.sqrt((2 * d) / a) : v / a + (d - dv) / v;
}
// where on lane `lane` a rider is after s along it from the line → { a, b, da, db } (da, db: his way)
export function trackPoint(F, lane, s) {
  const R = F.R0 + lane;
  const L1 = F.H - F.a0;
  const L2 = Math.PI * R;
  const L3 = 2 * F.H;
  const total = 4 * F.H + 2 * Math.PI * R;
  let d = ((s % total) + total) % total;
  if (d < L1) return { a: F.a0 + d, b: R, da: 1, db: 0, seg: 1 };
  d -= L1;
  if (d < L2) {
    const th = d / R;
    return { a: F.H + R * Math.sin(th), b: R * Math.cos(th), da: Math.cos(th), db: -Math.sin(th), seg: 2 };
  }
  d -= L2;
  if (d < L3) return { a: F.H - d, b: -R, da: -1, db: 0, seg: 3 };
  d -= L3;
  if (d < L2) {
    const th = d / R;
    return { a: -F.H - R * Math.sin(th), b: -R * Math.cos(th), da: -Math.cos(th), db: Math.sin(th), seg: 4 };
  }
  d -= L2;
  return { a: -F.H + d, b: R, da: 1, db: 0, seg: 5 };
}
export function toWorld(F, a, b) {
  return { x: F.cx + a * F.ux + b * F.wx, z: F.cz + a * F.uz + b * F.wz };
}
export function toTrack(F, x, z) {
  const dx = x - F.cx;
  const dz = z - F.cz;
  return { a: dx * F.ux + dz * F.uz, b: dx * F.wx + dz * F.wz };
}
// a lane's point as the world has it: { x, z, facing }
export function lanePoint(F, lane, s) {
  const p = trackPoint(F, lane, s);
  const w = toWorld(F, p.a, p.b);
  const dx = p.da * F.ux + p.db * F.wx;
  const dz = p.da * F.uz + p.db * F.wz;
  return { x: w.x, z: w.z, facing: Math.atan2(dx, dz) };
}

// THE FOUR GATES and the line, as a counter of his laps. step(x0, z0, x1, z1) → null | { kind: 'lap' | 'noLap' |
// 'unlap', frac } (frac: how far along the step the line was crossed). A gate counts crossed forward only in its
// turn; a gate crossed backward (her backing over it) takes it back; the line forward is a lap only with all four
// behind. The line forward with a gate passed out of turn or some but not all in turn is 'noLap' (a cut, a turn
// back); with none passed at all it is nothing (the start: she stands a hair behind the line). The line crossed
// BACKWARD just after a lap takes that lap back ('unlap': the caller drops its split), so backing over the line and
// riding over it again is never a second lap.
export function lapCounter(F) {
  const slack = 1.5; // (the rails' breadth and a little: a horse on the rail still passes a gate)
  const lo = F.R0 - F.half - slack;
  const hi = F.R0 + F.half + slack;
  const gates = [
    { axis: 'b', at: 0, dir: -1, min: F.H + lo, max: F.H + hi }, // the north bend's apex
    { axis: 'a', at: 0, dir: -1, min: -hi, max: -lo }, // the far straight's middle
    { axis: 'b', at: 0, dir: 1, min: -F.H - hi, max: -F.H - lo }, // the south bend's apex
    { axis: 'a', at: (F.a0 - F.H) / 2, dir: 1, min: lo, max: hi }, // the home straight, before the line
  ];
  const line = { axis: 'a', at: F.a0, dir: 1, min: lo, max: hi };
  const c = { next: 0, laps: 0, any: false }; // any: a gate crossed forward since the start or the last lap
  // → 0 (not crossed), else ±1 (+1: the gate's own way) and the fraction of the step
  function crossed(g, p, q) {
    const pa = g.axis === 'a' ? p.a : p.b;
    const qa = g.axis === 'a' ? q.a : q.b;
    const fwd = pa < g.at && qa >= g.at;
    const back = pa >= g.at && qa < g.at;
    if (!fwd && !back) return null;
    const frac = (g.at - pa) / (qa - pa);
    const po = g.axis === 'a' ? p.b : p.a;
    const qo = g.axis === 'a' ? q.b : q.a;
    const o = po + frac * (qo - po);
    if (o < g.min || o > g.max) return null;
    return { way: (fwd ? 1 : -1) * g.dir, frac };
  }
  c.reset = () => {
    c.next = 0;
    c.laps = 0;
    c.any = false;
  };
  c.step = (x0, z0, x1, z1) => {
    const p = toTrack(F, x0, z0);
    const q = toTrack(F, x1, z1);
    const l = crossed(line, p, q);
    if (l && l.way > 0) {
      if (c.next === 4) {
        c.laps++;
        c.next = 0;
        c.any = false;
        return { kind: 'lap', frac: l.frac };
      }
      return c.any || c.next > 0 ? { kind: 'noLap', frac: l.frac } : null;
    }
    if (l && l.way < 0 && c.next === 0 && c.laps > 0) {
      c.laps--;
      c.next = 4;
      return { kind: 'unlap', frac: l.frac };
    }
    for (let i = 0; i < gates.length; i++) {
      const g = crossed(gates[i], p, q);
      if (!g) continue;
      if (g.way > 0) c.any = true;
      if (g.way > 0 && i === c.next) c.next++;
      else if (g.way < 0 && i === c.next - 1) c.next--;
    }
    return null;
  };
  return c;
}

// ------------------------------------------------------------------------------------------------ the field (pure)
// two laps on a lane at a pace (of a gallop), from a standing start
export const twoLapTime = (oval, lane, pace) => timeFor(NUMBERS.laps.stakes * loopLength(oval, lane), pace * GALLOP);
// THE PAIRINGS that keep the rule: [paceIndex for each of NUMBERS.lanes]… — a clean centre-line gallop has exactly
// NUMBERS.ahead riders home before it, and a gallop on NUMBERS.insideLane none
export function pairings(oval) {
  const out = [];
  const centre = twoLapTime(oval, 0, 1);
  const inside = twoLapTime(oval, NUMBERS.insideLane, 1);
  const perm = (left, done) => {
    if (!left.length) {
      const times = NUMBERS.lanes.map((lane, i) => twoLapTime(oval, lane, NUMBERS.paces[done[i]]));
      if (times.filter((t) => t < centre).length === NUMBERS.ahead && times.every((t) => t > inside)) out.push(done);
      return;
    }
    left.forEach((p, i) => perm([...left.slice(0, i), ...left.slice(i + 1)], [...done, p]));
  };
  perm([0, 1, 2, 3], []);
  return out;
}
const pairingsCache = new Map();
// THE DAY'S FIELD: four riders, in the order of NUMBERS.lanes → [{ name, sash: { word, hex }, silk, pace, lane,
// time (two laps), seed }]. The same date deals the same field.
export function fieldFor(date, oval) {
  const key = `${oval.straight}:${oval.bendR}`;
  let P = pairingsCache.get(key);
  if (!P) pairingsCache.set(key, (P = pairings(oval)));
  const rng = makeRng(hashOf(`race-field:${date}`));
  const pm = P[Math.floor(rng() * P.length) % P.length];
  const names = RIDERS.slice();
  const sashes = SASHES.slice();
  return NUMBERS.lanes.map((lane, i) => {
    const name = names.splice(Math.floor(rng() * names.length), 1)[0];
    const sash = sashes.splice(Math.floor(rng() * sashes.length), 1)[0];
    const silk = SILKS[Math.floor(rng() * SILKS.length)];
    const pace = NUMBERS.paces[pm[i]];
    return { name, sash, silk, pace, lane, time: twoLapTime(oval, lane, pace), seed: hashOf(`race-rider:${date}:${name}`) % 99991 };
  });
}
// the day's field said in a line: "Tegan in blue, Sully in gold, …"
export const fieldLine = (field) => fill(TALK.field, { list: field.map((r) => fill(FIELD.one, { rider: r.name, sash: r.sash.word })).join(FIELD.join) });

// ------------------------------------------------------------------------------------------------ the test world's row
export const COMMANDS = [
  {
    name: 'race',
    group: 'Martia',
    usage: COMMAND.usage,
    about: COMMAND.about,
    run(args, game, { fail }) {
      const race = game?.martia?.districts?.race;
      if (!race || typeof race.command !== 'function') fail(COMMAND.fail.city);
      return race.command(args ?? [], fail, game);
    },
  },
];

// ------------------------------------------------------------------------------------------------ the district
export function createRace(ctx) {
  const S = () => ctx.city.sites[SITE];
  // the city's DAY: the real date (the glue's clock.today(), RULINGS R43 — never the world clock's, which ?hour= moves)
  const today = () => ctx.clock.today?.() ?? todayStr(ctx.clock());
  const read = () => {
    const m = ctx.state.getState()?.martia?.[ID];
    return plain(m) ? m : {};
  };
  const sec = () => ctx.state.martiaSave(ID);
  const stamina = () => Number(ctx.state.getState()?.stamina?.current) || 0;
  const coins = () => Number(ctx.state.getState()?.coins) || 0;
  const hasHorse = () => !!ctx.state.getState()?.horse;
  const him = () => ctx.player.pos;
  const steed = () => ctx.player.riding ?? null;
  const log = (what, e) => console.error(`Martia: the racecourse — ${what}.`, e);
  // the gap from a WORLD point to a turned rect (0 inside)
  const gapTo = (r, p) => {
    if (!r) return Infinity;
    const dx = p.x - r.x;
    const dz = p.z - r.z;
    const u = Math.abs(dx * r.cos - dz * r.sin) - r.halfX;
    const w = Math.abs(dx * r.sin + dz * r.cos) - r.halfZ;
    return Math.hypot(Math.max(0, u), Math.max(0, w));
  };
  const ground = () => S().rect ?? S().rects?.[0];
  const onCourseGround = (p) => {
    const r = ground();
    if (!r) return false;
    const dx = p.x - r.x;
    const dz = p.z - r.z;
    return Math.abs(dx * r.cos - dz * r.sin) < r.halfX && Math.abs(dx * r.sin + dz * r.cos) < r.halfZ;
  };
  let F = null; // the oval's frame (made as the site is first read)
  const frame = () => F ?? (F = frameOf(S().places.oval));
  let gapA = null;
  const gapAlong = () => gapA ?? (gapA = toTrack(frame(), S().places.gap.x, S().places.gap.z).a);

  // ---------------------------------------------------------------------------------------- timers
  const timers = new Set(); // cancel functions of ctx.later
  function later(seconds, fn) {
    let cancel = null;
    cancel = ctx.later(seconds, () => {
      timers.delete(cancel);
      try {
        fn();
      } catch (e) {
        log('a timer failed', e);
      }
    });
    timers.add(cancel);
    return cancel;
  }
  function dropTimers() {
    for (const c of timers) c();
    timers.clear();
  }

  // ---------------------------------------------------------------------------------------- the field of the day
  let dealt = { date: null, field: null };
  const fieldToday = () => {
    const oval = S()?.places?.oval;
    if (!oval) return []; // (no course in this city — a fixture's: no field)
    const d = today();
    if (dealt.date !== d) dealt = { date: d, field: fieldFor(d, oval) };
    return dealt.field;
  };

  // ---------------------------------------------------------------------------------------- the people
  // cast: the steward, the spectator, four riders (the riders' looks are the day's field: remade as the date turns)
  const cast = [];
  let castMade = false;
  function plan() {
    const P = S().places;
    const parent = ctx.city.live;
    cast.push({ key: 'steward', make: () => person('steward', { parent, at: P.steward, look: { flag: STEWARD.flag }, seed: 0x7ace1 }), p: null });
    cast.push({ key: 'spectator', make: () => person(SPECTATOR.kind, { parent, at: P.spectator, seat: P.spectator, look: { woman: SPECTATOR.woman }, seed: 0x7ace2 }), p: null });
    for (let i = 0; i < 4; i++) {
      const rest = P.riders[i];
      cast.push({ key: `rider${i}`, i, rest, mode: 'rest', x: rest.x, z: rest.z, facing: rest.facing, v: 0, path: null, then: null, date: null, make: null, p: null });
    }
    for (const c of cast) if (c.key.startsWith('rider')) c.make = () => makeRider(c);
    // the watchers (R38): seated on the stand's seats, each on its tier (made after the riders: a lap waits for those)
    (P.watchers ?? []).forEach((seat, i) => {
      const at = { x: seat.x, z: seat.z, facing: seat.facing };
      const woman = !!WATCHERS.women[i % WATCHERS.women.length];
      cast.push({ key: `watcher${i}`, watch: true, seat, p: null, make: () => person(WATCHERS.kind, { parent: tierOf(seat.floor), at, seat: at, look: { woman }, seed: WATCHERS.seed + i }) });
    });
    castMade = true;
  }
  // a tier of the stand: a group at the height the seated figure's feet rest on (a figure sits SEAT_H above its
  // parent's floor: townfolk.js); the front tier's is the ground itself
  const tiers = new Map();
  function tierOf(floor) {
    const y = Number(floor) || 0;
    if (y <= 0) return ctx.city.live;
    if (!tiers.has(y)) {
      const g = new THREE.Group();
      g.name = `martia-race-tier-${y}`;
      g.position.y = y;
      ctx.city.live.add(g);
      tiers.set(y, g);
    }
    return tiers.get(y);
  }
  // the watchers sit in the stand through the hours the riders run their laps, and whenever a race is on
  function watching() {
    if (run || show) return true;
    const h = ctx.clock?.()?.getHours?.();
    return !Number.isFinite(h) || (h >= NUMBERS.show.from && h <= NUMBERS.show.to);
  }
  const entry = (key) => cast.find((c) => c.key === key);
  const figure = (key) => entry(key)?.p ?? null;
  const riders = () => cast.filter((c) => c.key.startsWith('rider'));
  function makeRider(c) {
    const r = fieldToday()[c.i];
    c.date = dealt.date;
    c.name = r.name;
    return rider({ silk: r.silk, sash: r.sash.hex, cap: r.sash.hex }, { parent: ctx.city.live, at: { x: c.x, z: c.z, facing: c.facing }, seed: r.seed });
  }
  function makeNext() {
    const c = cast.find((x) => !x.p && !x.failed);
    if (!c) return false;
    try {
      c.p = c.make();
      c.p.show(false);
    } catch (e) {
      log(`${c.key} could not be made`, e);
      c.p = null;
      c.failed = true;
    }
    return true;
  }
  function makeAll() {
    if (!castMade) plan();
    while (makeNext());
  }
  // a rider of yesterday's field, at rest and not wanted, is made again in today's colors
  function redeal() {
    if (run || show) return;
    const d = today();
    for (const c of riders()) {
      if (!c.p || c.date === d || c.mode !== 'rest') continue;
      try {
        c.p.dispose();
      } catch (e) {
        log('a rider could not be taken out', e);
      }
      c.p = null;
    }
  }
  let shown = 0;
  let drawn = false; // his people drawn (within NUMBERS.shown of the course's ground, R37 (a))
  function arrange(p, far) {
    const list = cast.filter((c) => c.p);
    if (far) {
      for (const c of list) if (c.p.shown) c.p.show(false);
      shown = 0;
      return;
    }
    const at = (c) => (c.key.startsWith('rider') ? c : c.p);
    list.sort((a, b) => Math.hypot(at(a).x - p.x, at(a).z - p.z) - Math.hypot(at(b).x - p.x, at(b).z - p.z));
    const seated = watching();
    let n = 0;
    for (const c of list) {
      const on = n < NUMBERS.figures && (!c.watch || seated);
      if (on) n++;
      if (c.p.shown !== on) c.p.show(on);
    }
    shown = n;
  }

  // a rider's place, as the world has it (set on the figure, if it is made)
  function setRider(c, x, z, facing, v) {
    c.x = x;
    c.z = z;
    c.facing = facing;
    c.v = v;
    if (c.p) {
      c.p.place({ x, z, facing });
      c.p.setPace(v);
    }
  }
  const restAt = (c) => setRider(c, c.rest.x, c.rest.z, c.rest.facing, 0);
  function home(c) {
    c.mode = 'rest';
    c.path = null;
    c.then = null;
    restAt(c);
  }
  // a walk along points (WORLD), then `then`
  function walk(c, points, then) {
    c.mode = 'walk';
    c.path = points.slice();
    c.then = then ?? null;
  }
  const onTrack = (a, b) => toWorld(frame(), a, b);
  const outside = () => frame().R0 + frame().half + 1.6; // b in the paddock, through the gap
  const inside = () => frame().R0 + frame().half - 1.0; // b on the track, by the gap
  // home from the track, by the gap
  const homeWay = (c) => [onTrack(gapAlong(), inside()), onTrack(gapAlong(), outside()), { x: c.rest.x, z: c.rest.z }];

  // ---------------------------------------------------------------------------------------- the spot
  function refreshSpots() {
    for (const s of S()?.spots ?? []) if (s.district === ID) s.off = !!run;
  }

  // ---------------------------------------------------------------------------------------- the board's words
  let board = null; // { mesh, canvas, c2, map }
  let boardText = '';
  let boardClock = 0;
  function boardLines() {
    const s = read();
    const field = fieldToday();
    const lines = [BOARD.title, s.lap ? fill(BOARD.lap, { time: timeWords(s.lap) }) : BOARD.none];
    if (s.two) lines.push(fill(BOARD.two, { time: timeWords(s.two) }));
    lines.push(BOARD.field);
    for (const r of field) lines.push(fill(BOARD.row, { rider: r.name, sash: r.sash.word, time: timeWords(r.time) }));
    if (s.last && s.last.date === today()) lines.push(fill(BOARD.you, { place: PLACES[s.last.place - 1], time: timeWords(s.last.time) }));
    return lines;
  }
  function buildBoard() {
    const at = S().places.board;
    if (board || !at || typeof document === 'undefined') return;
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = Math.round((512 * at.h) / at.w);
    const c2 = canvas.getContext?.('2d');
    if (!c2) return;
    const map = new THREE.CanvasTexture(canvas);
    map.colorSpace = THREE.SRGBColorSpace;
    map.anisotropy = 4;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(at.w * 0.96, at.h * 0.92), new THREE.MeshLambertMaterial({ map }));
    m.position.set(at.x + Math.sin(at.facing) * 0.006, at.y, at.z + Math.cos(at.facing) * 0.006);
    m.rotation.y = at.facing;
    m.name = 'martia-race-board';
    m.receiveShadow = true;
    ctx.city.live.add(m);
    board = { mesh: m, canvas, c2, map };
    document.fonts?.ready?.then?.(() => {
      if (board) drawBoard(boardText.split('|'));
    });
  }
  function drawBoard(lines) {
    if (!board) return;
    const { canvas, c2, map } = board;
    const W = canvas.width;
    const H = canvas.height;
    c2.fillStyle = '#e4dcc6';
    c2.fillRect(0, 0, W, H);
    c2.fillStyle = '#2b2118';
    c2.textAlign = 'center';
    c2.textBaseline = 'middle';
    const font = (px) => `${px}px 'IM Fell English', Georgia, serif`;
    const step = H / (lines.length + 0.6);
    lines.forEach((l, i) => {
      const start = i === 0 ? 34 : 24;
      c2.font = font(start);
      const wide = Number(c2.measureText(l)?.width) || 0;
      let size = start;
      while (size > 12 && (wide * size) / start > W * 0.92) size -= 2;
      c2.font = font(size);
      c2.fillText(l, W / 2, step * (i + 0.8));
    });
    map.needsUpdate = true;
  }
  function refreshBoard(dt) {
    if ((boardClock -= dt) > 0) return;
    boardClock = 1;
    const text = boardLines().join('|');
    if (text === boardText) return;
    boardText = text;
    buildBoard();
    if (board) drawBoard(text.split('|'));
  }

  // ---------------------------------------------------------------------------------------- talks
  let talking = false;
  async function talk(script) {
    if (talking) return false;
    talking = true;
    const p = figure('steward');
    const onVoice = (who, on) => {
      if (who === STEWARD.name) p?.say?.(on);
    };
    const go = () => ctx.runTalk(script, { onVoice });
    try {
      if (p && p.shown && typeof ctx.talkTo === 'function') return await ctx.talkTo(p, go);
      return await go();
    } catch (e) {
      log('a talk failed', e);
      return false;
    } finally {
      talking = false;
    }
  }
  const start = (promise) => {
    Promise.resolve(promise).catch((e) => log('a talk failed', e));
    return true;
  };
  // why a race may not begin now (a line of the steward's), or null
  function refusal(kind) {
    if (!hasHorse()) return TALK.noHorse;
    if (!ctx.ride.mounted()) return TALK.onFoot;
    if (stamina() < NUMBERS.minStamina) return TALK.tired;
    if (kind === 'stakes') {
      if (ctx.state.dayCount(ID, 'stakes', NUMBERS.stakesPerDay).left <= 0) return TALK.usedToday;
      if (coins() < NUMBERS.fee) return TALK.noCoins;
    }
    return null;
  }
  function timesLine() {
    const s = read();
    if (!s.lap && !s.two) return TALK.timesNone;
    if (s.lap && s.two) return fill(TALK.timesBoth, { time: timeWords(s.lap), two: timeWords(s.two) });
    if (s.lap) return fill(TALK.timesLap, { time: timeWords(s.lap) });
    return fill(TALK.timesBoth, { time: TIME_WORDS.none, two: timeWords(s.two) });
  }
  function stewardTalk() {
    const N = STEWARD.name;
    let after = null;
    const done = talk(async (t) => {
      if (!hasHorse()) return t.say(N, TALK.noHorse);
      if (!ctx.ride.mounted()) return t.say(N, TALK.onFoot);
      if (!ctx.state.hasMet(STEWARD.meet)) ctx.state.meet(STEWARD.meet);
      const name = ctx.facts?.()?.name ?? '';
      const hello = name ? fill(TALK.helloNamed, { name }) : TALK.hello;
      const R = TALK.replies;
      let line = hello;
      for (;;) {
        // (deliberate: a priced reply is never lit by default, so a quick E buys nothing — RULINGS R43, review 4-2)
        const i = await t.say(N, line, { replies: [R.trial, { text: R.stakes, price: NUMBERS.fee }, R.rules, R.times, R.no], deliberate: true });
        if (i === 0 || i === 1) {
          const kind = i === 0 ? 'trial' : 'stakes';
          const no = refusal(kind);
          if (no) return t.say(N, no);
          if (kind === 'stakes' && ctx.state.purseLeft() <= 0) {
            // today's purse is spent: he is told so before the fee, and may still go (RULINGS R43, economy-3)
            const go = await t.say(N, TALK.purseSpent, { replies: [{ text: R.anyway, price: NUMBERS.fee }, R.no], deliberate: true });
            if (go !== 0) return t.say(N, TALK.bye);
          }
          await t.say(N, kind === 'trial' ? TALK.trialGo : TALK.stakesGo);
          after = kind;
          return true;
        }
        if (i === 2) {
          for (let k = 0; k < TALK.rules.length; k++) {
            const last = k === TALK.rules.length - 1;
            const j = await t.say(N, TALK.rules[k], { replies: last ? [TALK.enough] : [TALK.more, TALK.enough] });
            if (last || j !== 0) break;
          }
          line = hello;
          continue;
        }
        if (i === 3) {
          await t.say(N, timesLine());
          line = fieldLine(fieldToday());
          continue;
        }
        return t.say(N, TALK.bye);
      }
    });
    return Promise.resolve(done).then((r) => {
      if (after) begin(after);
      return r;
    });
  }

  // ---------------------------------------------------------------------------------------- a race of his
  let run = null; // { kind, phase: 'fade' | 'count' | 'run', t, beat, beatT, laps, counter, splits, field, bumps, noLapAt }
  let stewardFlag = 0; // seconds the steward has left of flagging
  function flag(seconds) {
    stewardFlag = Math.max(stewardFlag, seconds);
    figure('steward')?.chore('flag');
  }
  const say = (text, seconds = 5) => {
    try {
      ctx.caption?.(text, seconds);
    } catch (e) {
      log('a caption failed', e);
    }
  };
  const toast = (text, style = '') => {
    try {
      ctx.toast?.(text, style);
    } catch (e) {
      log('a toast failed', e);
    }
  };

  // begun from the steward's talk or the test world: the dark, then the line-up
  function begin(kind) {
    if (run) return false;
    if (refusal(kind)) return false;
    dropShow();
    run = { kind, phase: 'fade', t: 0, beat: 0, beatT: 0, laps: NUMBERS.laps[kind], counter: null, splits: [], field: [], bumps: [0, 0, 0, 0], noLapAt: -Infinity, fee: false };
    refreshSpots();
    const p = ctx.fade(NUMBERS.fade);
    if (p && typeof p.then === 'function') p.then(() => {}, () => {});
    later(NUMBERS.fade, lineUp);
    return true;
  }
  function lineUp() {
    if (!run || run.phase !== 'fade') return;
    if (!ctx.ride.mounted()) return cut('dismounted');
    makeAll();
    if (!ctx.ride.placeAt(S().marks.line)) return cut('placed');
    ctx.ride.hold(true);
    ctx.ride.onCourse(true);
    const F_ = frame();
    for (const c of riders()) home(c);
    if (run.kind === 'stakes') {
      const field = fieldToday();
      riders().forEach((c, i) => {
        const r = field[i];
        const at = lanePoint(F_, r.lane, 0);
        c.mode = 'grid';
        c.lane = r.lane;
        c.pace = r.pace;
        c.target = run.laps * loopLength(S().places.oval, r.lane);
        c.finishT = timeFor(c.target, r.pace * GALLOP);
        setRider(c, at.x, at.z, at.facing, 0);
        run.field.push(c);
      });
      // the fee, as the count begins (R23), and the day's try with it
      const paid = ctx.state.spendCoins(NUMBERS.fee);
      if (!paid?.ok) {
        say(TALK.noCoins);
        return cut('coins');
      }
      run.fee = true;
      ctx.state.dayCount(ID, 'stakes', NUMBERS.stakesPerDay).take();
      sec().open = { coins: NUMBERS.fee, date: today() };
      ctx.state.commit('martia');
      toast(CALLS.fee);
    }
    run.phase = 'count';
    run.beat = 0;
    run.beatT = 0;
    flag(NUMBERS.beats * NUMBERS.beat + 2);
    say(CALLS.count[0], NUMBERS.beat + 0.2);
  }
  function goNow() {
    run.phase = 'run';
    run.t = 0;
    ctx.ride.hold(false);
    say(CALLS.go, 1.5);
    const s = steed();
    run.counter = lapCounter(frame());
    run.last = s ? { x: s.x, z: s.z } : null;
    for (const c of run.field) {
      c.mode = 'run';
      c.t = 0;
      c.s = 0;
    }
  }
  function raceStep(dt) {
    run.t += dt;
    const s = steed();
    if (!s || !ctx.ride.mounted()) return cut('dismounted');
    if (stamina() <= 0) return cut('spent');
    // his laps
    const was = run.last ?? { x: s.x, z: s.z };
    const ev = run.counter.step(was.x, was.z, s.x, s.z);
    run.last = { x: s.x, z: s.z };
    if (ev?.kind === 'lap') {
      const at = run.t - dt + ev.frac * dt;
      run.splits.push(at);
      if (run.splits.length >= run.laps) return finish(at);
      say(fill(CALLS.lap, { time: timeWords(at) }), 3);
    } else if (ev?.kind === 'unlap') run.splits.pop(); // (backed over the line: that lap is taken back, and its time)
    else if (ev?.kind === 'noLap' && run.t - run.noLapAt > NUMBERS.noLapEvery) {
      run.noLapAt = run.t;
      say(CALLS.noLap, 4);
    }
    // a bump: his horse in a rider's box
    if (run.kind === 'stakes') {
      const B = NUMBERS.bump;
      run.field.forEach((c, i) => {
        run.bumps[i] = Math.max(0, run.bumps[i] - dt);
        if (c.mode !== 'run' || run.bumps[i] > 0) return;
        const dx = s.x - c.x;
        const dz = s.z - c.z;
        const fx = Math.sin(c.facing);
        const fz = Math.cos(c.facing);
        if (Math.abs(dx * fx + dz * fz) < B.along && Math.abs(dx * fz - dz * fx) < B.across) {
          s.speed *= B.keep;
          run.bumps[i] = B.every;
          run.bumped = (run.bumped ?? 0) + 1;
        }
      });
    }
    if (run.t > NUMBERS.limit[run.kind]) return outOfTime();
  }
  // the place he came: 1 + the riders home before him
  const placeOf = (time, field) => 1 + field.filter((c) => c.finishT < time).length;
  function finish(time) {
    const r = run;
    run = null;
    refreshSpots();
    ctx.ride.hold(false);
    flag(3);
    const s = sec();
    if (r.kind === 'trial') {
      const best = Number(s.lap) || 0;
      if (!best || time < best) {
        s.lap = round(time);
        say(best ? fill(CALLS.trialBest, { time: timeWords(time) }) : fill(CALLS.trialTime, { time: timeWords(time) }), 6);
      } else say(fill(CALLS.trialSlower, { time: timeWords(time), best: timeWords(best) }), 6);
      ctx.state.commit('martia');
      lastResult = { kind: 'trial', time };
      return;
    }
    const place = placeOf(time, r.field);
    const name = ctx.facts?.()?.name ?? '';
    const placed = fill(name ? CALLS.placedNamed : CALLS.placed, { name, place: PLACES[place - 1], time: timeWords(time) });
    let line = CALLS.noPrize;
    let paid = 0;
    if (place <= NUMBERS.prizes.length) {
      const prize = NUMBERS.prizes[place - 1];
      paid = ctx.state.purseWin(prize);
      line = paid >= prize ? fill(CALLS.won, { paid }) : paid > 0 ? fill(CALLS.wonPart, { paid, prize }) : CALLS.ribbon;
      if (place === 1) for (const c of cast) if (c.key === 'spectator' || c.watch) c.p?.cheer?.();
    }
    const two = Number(s.two) || 0;
    const better = !two || time < two;
    if (better) s.two = round(time);
    s.last = { date: today(), place, time: round(time) };
    delete s.open;
    ctx.state.commit('martia');
    say(placed, 6);
    toast(better && two ? `${line} ${CALLS.bestTwo}` : line, paid > 0 ? 'gold' : '');
    lastResult = { kind: 'stakes', time, place, paid, line, placed };
    boardClock = 0;
  }
  function outOfTime() {
    const r = run;
    if (r.kind === 'trial') {
      run = null;
      refreshSpots();
      ctx.ride.hold(false);
      say(CALLS.trialOut, 5);
      lastResult = { kind: 'trial', time: null };
      return;
    }
    // the stakes race is called: he is placed last; the fee stays (the race was run to its end)
    run = null;
    refreshSpots();
    ctx.ride.hold(false);
    const s = sec();
    s.last = { date: today(), place: 5, time: round(NUMBERS.limit.stakes) };
    delete s.open;
    ctx.state.commit('martia');
    say(CALLS.called, 5);
    toast(CALLS.noPrize);
    for (const c of r.field) if (c.mode === 'grid' || c.mode === 'run') c.mode = 'cool';
    lastResult = { kind: 'stakes', time: null, place: 5, paid: 0 };
  }
  // CUT SHORT: no result. The fee back (if it was taken), the day's try left used, the keys let go, the riders home.
  function cut(reason) {
    const r = run;
    run = null;
    refreshSpots();
    ctx.ride.hold(false);
    dropTimers();
    stewardFlag = 0;
    figure('steward')?.chore(null);
    for (const c of riders()) home(c);
    if (!r) return;
    const open = read().open;
    if (r.fee && plain(open)) {
      refund(open);
      say(CALLS.cutStakes, 5);
    } else say(r.kind === 'trial' ? CALLS.cutTrial : CALLS.cutRace, 4);
    lastResult = { kind: r.kind, cut: reason };
  }
  function refund(open) {
    const n = Math.max(0, Math.floor(Number(open?.coins) || 0));
    if (n > 0) ctx.state.addCoins(n);
    delete sec().open;
    ctx.state.commit('martia');
    return n;
  }
  const round = (t) => Math.round(t * 1000) / 1000;
  let lastResult = null;

  // ---------------------------------------------------------------------------------------- the riders' own lap
  let show = null; // { phase: 'out' | 'wait' | 'run' | 'back', t }
  let shownHour = null; // `${date}:${hour}` of the last show begun
  function maybeShow(near) {
    if (ctx.quiet || run || show || !near) return;
    const now = ctx.clock();
    const h = now.getHours();
    const key = `${todayStr(now)}:${h}`; // (an hour of the world clock's: a show is no tally, so not the city's day)
    if (h < NUMBERS.show.from || h > NUMBERS.show.to || now.getMinutes() >= NUMBERS.show.minutes || shownHour === key) return;
    if (riders().some((c) => !c.p)) return; // (it waits for its riders, made one an update as he comes near)
    shownHour = key;
    show = { phase: 'out', t: 0, hour: key };
    shows++;
    const field = fieldToday();
    const F_ = frame();
    riders().forEach((c, i) => {
      const r = field[i];
      c.lane = r.lane;
      c.pace = r.pace;
      c.target = loopLength(S().places.oval, r.lane);
      c.finishT = timeFor(c.target, r.pace * GALLOP);
      const grid = lanePoint(F_, r.lane, 0);
      walk(c, [onTrack(gapAlong(), outside()), onTrack(gapAlong(), inside()), { x: grid.x, z: grid.z }], () => {
        c.mode = 'grid';
        setRider(c, grid.x, grid.z, grid.facing, 0);
      });
    });
    const st = S().places.steward;
    ctx.hail(STEWARD.short, CALLS.showHail, st);
  }
  function showStep(dt) {
    if (!show) return;
    show.t += dt;
    const rs = riders();
    if (show.phase === 'out' && rs.every((c) => c.mode === 'grid')) {
      show.phase = 'wait';
      show.t = 0;
      flag(NUMBERS.show.wait + 2);
    } else if (show.phase === 'wait' && show.t >= NUMBERS.show.wait) {
      show.phase = 'run';
      for (const c of rs) {
        c.mode = 'run';
        c.t = 0;
        c.s = 0;
      }
    } else if (show.phase === 'run' && rs.every((c) => c.mode === 'rest')) show = null;
  }
  function dropShow() {
    if (!show) return;
    show = null;
    for (const c of riders()) home(c);
  }
  let shows = 0;

  // ---------------------------------------------------------------------------------------- the riders' clockwork
  function riderStep(c, dt) {
    const F_ = frame();
    if (c.mode === 'walk') {
      const target = c.path?.[0];
      if (!target) {
        const then = c.then;
        c.mode = 'rest';
        c.then = null;
        if (then) then();
        else restAt(c);
        return;
      }
      const dx = target.x - c.x;
      const dz = target.z - c.z;
      const d = Math.hypot(dx, dz);
      const stepLen = NUMBERS.walk * dt;
      const want = Math.atan2(dx, dz);
      let turn = want - c.facing;
      turn = Math.atan2(Math.sin(turn), Math.cos(turn));
      const facing = c.facing + Math.max(-TURN_RATE * dt, Math.min(TURN_RATE * dt, turn));
      if (d <= stepLen) {
        c.path.shift();
        setRider(c, target.x, target.z, facing, NUMBERS.walk);
      } else setRider(c, c.x + (dx / d) * stepLen, c.z + (dz / d) * stepLen, facing, NUMBERS.walk);
      return;
    }
    if (c.mode === 'run') {
      c.t += dt;
      const v = c.pace * GALLOP;
      c.s = distAt(c.t, v);
      const speed = Math.min(v, ACCEL * c.t);
      if (c.s >= c.target) {
        c.mode = 'cool';
        c.v = speed;
      }
      const at = lanePoint(F_, c.lane, c.s);
      setRider(c, at.x, at.z, at.facing, speed);
      return;
    }
    if (c.mode === 'cool') {
      const speed = Math.max(NUMBERS.walk, c.v - NUMBERS.brake * dt);
      c.s += speed * dt;
      const p = trackPoint(F_, c.lane, c.s);
      const at = lanePoint(F_, c.lane, c.s);
      setRider(c, at.x, at.z, at.facing, speed);
      if (p.seg === 1 && p.a >= gapAlong() - 3) walk(c, homeWay(c), () => home(c));
    }
  }

  // ---------------------------------------------------------------------------------------- update and step
  function step(dt) {
    if (!(dt >= 0) || !Number.isFinite(dt) || !S()) return;
    if (run?.phase === 'count') {
      run.beatT += dt;
      if (run.beatT >= NUMBERS.beat) {
        run.beatT -= NUMBERS.beat;
        run.beat++;
        if (run.beat < NUMBERS.beats) say(CALLS.count[run.beat], NUMBERS.beat + 0.2);
        else goNow();
      }
    } else if (run?.phase === 'run') raceStep(dt);
    if (castMade) for (const c of riders()) riderStep(c, dt);
    showStep(dt);
    if (stewardFlag > 0 && (stewardFlag -= dt) <= 0) {
      stewardFlag = 0;
      figure('steward')?.chore(null);
    }
  }
  function update(dt) {
    if (!(dt >= 0) || !Number.isFinite(dt)) return;
    const site = S();
    if (!site) return;
    const p = him();
    // the course lets her go: in the saddle on its ground, no trot (and the city's trot again off it)
    ctx.ride.onCourse(!!ctx.player.riding && onCourseGround(p));
    const gap = gapTo(ground(), p);
    const near = gap <= NUMBERS.near;
    if (near) {
      if (!castMade) plan();
      redeal();
      makeNext();
    }
    maybeShow(near);
    step(dt);
    if (!castMade) return;
    // drawn only within NUMBERS.shown of the course's ground (R37 (a)), stepped while drawn
    drawn = gap <= (drawn ? NUMBERS.shown.far : NUMBERS.shown.near);
    arrange(p, !near || !drawn);
    if (near) {
      for (const c of cast) {
        if (!c.p || !c.p.shown) continue;
        try {
          if (c.key.startsWith('rider')) c.p.update(dt);
          else c.p.update(dt, p);
        } catch (e) {
          log(`${c.key} could not be stepped`, e);
        }
      }
      refreshBoard(dt);
    }
  }

  // ---------------------------------------------------------------------------------------- E
  function interact(spot) {
    if (!spot || spot.district !== ID || spot.id !== 'steward' || run || talking) return false;
    return start(stewardTalk());
  }

  // ---------------------------------------------------------------------------------------- abort, vet, state
  function abort(reason) {
    dropTimers();
    if (run) cut(reason);
    else {
      const open = read().open;
      if (plain(open)) {
        refund(open);
        toast(CALLS.reload);
      }
    }
    if (show) dropShow();
    for (const c of riders()) if (c.mode !== 'rest') home(c);
    stewardFlag = 0;
    figure('steward')?.chore(null);
    refreshSpots();
  }
  function vet(section) {
    if (!plain(section)) return false;
    for (const k of Object.keys(section)) if (!KEYS.includes(k)) return false;
    const secs = (v) => typeof v === 'number' && Number.isFinite(v) && v >= 10 && v < 1e4; // (no lap of the course is under 10 s)
    if ('lap' in section && !secs(section.lap)) return false;
    if ('two' in section && !secs(section.two)) return false;
    if ('open' in section) {
      const o = section.open;
      if (!plain(o) || Object.keys(o).some((k) => k !== 'coins' && k !== 'date')) return false;
      if (!Number.isInteger(o.coins) || o.coins < 1 || o.coins > 1000 || typeof o.date !== 'string' || !YMD.test(o.date)) return false;
    }
    if ('last' in section) {
      const l = section.last;
      if (!plain(l) || Object.keys(l).some((k) => k !== 'date' && k !== 'place' && k !== 'time')) return false;
      if (typeof l.date !== 'string' || !YMD.test(l.date) || !Number.isInteger(l.place) || l.place < 1 || l.place > 5 || !secs(l.time)) return false;
    }
    return true;
  }
  function state() {
    return {
      id: ID,
      run: run ? { kind: run.kind, phase: run.phase, t: run.t, beat: run.beat, laps: run.counter?.laps ?? 0, next: run.counter?.next ?? 0, splits: run.splits.slice(), bumped: run.bumped ?? 0, fee: run.fee } : null,
      show: show ? { phase: show.phase, t: show.t, hour: show.hour } : null,
      shows,
      riders: castMade ? riders().map((c) => ({ key: c.key, name: c.name ?? null, mode: c.mode, lane: c.lane ?? null, pace: c.pace ?? null, x: c.x, z: c.z, v: c.v, made: !!c.p, shown: !!c.p?.shown })) : [],
      made: cast.filter((c) => c.p).length,
      shown,
      watchers: cast.filter((c) => c.watch).map((c) => ({ key: c.key, made: !!c.p, shown: !!c.p?.shown, seated: !!c.p?.seated, x: c.p ? c.p.x : c.seat.x, z: c.p ? c.p.z : c.seat.z })),
      steward: figure('steward') ? { made: true, shown: figure('steward').shown, flag: stewardFlag > 0 } : null,
      field: fieldToday().map((r) => ({ name: r.name, sash: r.sash.word, pace: r.pace, lane: r.lane, time: r.time })),
      board: boardText ? boardText.split('|') : S() ? boardLines() : [],
      boardMesh: !!board,
      timers: timers.size,
      talking,
      last: lastResult,
      section: JSON.parse(JSON.stringify(read())),
    };
  }
  function busy() {
    return !!run;
  }
  function dispose() {
    dropTimers();
    if (run) cut('dispose');
    for (const c of cast) {
      try {
        c.p?.dispose();
      } catch (e) {
        log(`${c.key} could not be taken out`, e);
      }
      c.p = null;
    }
    for (const g of tiers.values()) ctx.city.live.remove(g);
    tiers.clear();
    if (board) {
      ctx.city.live.remove(board.mesh);
      board.mesh.geometry.dispose();
      board.mesh.material.dispose();
      board.map.dispose();
      board = null;
    }
  }

  // ---------------------------------------------------------------------------------------- the test world's word
  // race go | trial | stakes | reset
  function command(args, fail, game) {
    const word = String(args?.[0] ?? '').toLowerCase();
    if (word === 'reset') {
      // a new day for the course (the test world's alone, as the club's `club reset`): a race on is cut short (the
      // fee back), and today's stakes entry is struck from the day's tallies. The purse is the city's, left as it is.
      if (run) cut('reset');
      const day = ctx.state.getState()?.martia?.day;
      if (plain(day?.n)) delete day.n[`${ID}.stakes`];
      ctx.state.commit('martia');
      return COMMAND.done.reset;
    }
    if (word !== 'go' && word !== 'trial' && word !== 'stakes') return fail(COMMAND.fail.word);
    if (!S()) return fail(COMMAND.fail.city);
    if (run) return fail(COMMAND.fail.busy);
    if (!hasHorse()) return fail(COMMAND.fail.horse);
    if (!ctx.ride.mounted()) {
      const s = game?.steed?.();
      if (!s || !ctx.player.mount?.(s)) return fail(COMMAND.fail.mount);
      for (const k of s.colliders ?? []) {
        k.x = 1e6; // (her colliders parked while he rides her, as main.js settleSteed does)
        k.z = 1e6;
      }
    }
    if (word === 'go') {
      if (!ctx.ride.placeAt(S().marks.line)) return fail(COMMAND.fail.mount);
      ctx.ride.onCourse(true);
      return COMMAND.done.go;
    }
    const no = refusal(word);
    if (no) return fail(fill(COMMAND.fail.refused, { why: no }));
    begin(word);
    return COMMAND.done[word];
  }

  return { id: ID, update, interact, step, state, abort, vet, busy, dispose, command };
}

export { DATA };
