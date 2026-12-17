// THE RACECOURSE, PROVED IN PLAIN NODE (a dev tool, not the game). Owner: RACE (the race builder).
//   node scripts/bench/race.node.mjs [--verbose]     one `all good: …` line at the end, or the faults and exit 1
// It builds the whole world as main.js does, loads the REAL city (world.martia.load()), stands the REAL player up
// (src/player/player.js: its keys pressed through its own listeners, as martia-body.node.mjs presses them) on a
// horse, makes the glue (src/martia/martia.js initMartia) with a game whose save functions are state.js's OWN, and
// proves the site `racecourse` (src/scene/martia/sites/racecourse.js) and the district `race` (src/martia/race.js):
//   · THE DATA: every string through checkLine (a line ≤ 118, a reply, a label or a board line ≤ 60), every line
//     the district builds (a place, a pay, a name of 20 letters), the numbers the brief names, the steward's own
//     words; the sacred rule's grep over the five files;
//   · THE TRACK (pure): the nine pairings of the 24 that keep the rule (the brief's example among them, the 1.03
//     never on −3), every date of a year dealt one of them, the same date the same field; a lane's points run on
//     without a jump and lie on their lane; the four gates: a lap ridden round counts, the line crossed after a
//     cut across the infield or after turning back does not, a gate backed over is taken back;
//   · THE SITE on its own kit: ≤ 110 colliders, the rails turned rects only (one a straight, chords round the
//     bends, no circle anywhere), everything on its ground (the street mark just outside the gate), no crowd lane's
//     band on its ground, its marks, places and the one spot (kind 'race', district 'race'), furnish / setNight /
//     update write nothing; the flats 0.05 up with polygonOffset (−2, −2) (the marks −4); no light;
//   · THE REAL CITY: every collider of the site in it; after furnishAll() and a minute of stepping every spot of
//     the site one of city.spots; ON FOOT from outside the South Gate the steward reached; ON HORSEBACK (R10's
//     colliders) from outside the South Gate the line and the steward reached and the infield never;
//   · THE RAILS hold her at a full gallop at 1/60, 1/30 and 1/20 (the player's own collision), on the straights
//     and on the bends, inner and outer;
//   · PEOPLE: none made far off; made one an update near; never more than 6 shown; all hidden beyond 60;
//   · THE TALKS walked to every end (no horse, on foot, tired, the rules, the times, the field, used today, a
//     priced reply greyed), with and without a name;
//   · THE RACES with the real player ridden by a script at a full gallop: a trial lap within 2% of its time, a
//     flying lap within 2% of the lane's length over a gallop; for each of the nine pairings the centre-line
//     placing THIRD and the inside line FIRST (so every date of a year); second place; a rail touched costing pace
//     and place; a bump costing pace; the fee taken as the count begins, kept after the race, given back when cut
//     short; 20 / 10 / 5 through the purse, a part of it and the ribbon past it; once a day; the bests saved and
//     vetted; every cut-short path (abortAll in the fade, the count and the race; his getting down; his leaving
//     the course; his stamina spent; `race reset`; a reload with the fee open); the horse as she was after; the
//     trot cap back off the course; nothing else of the save moved (field by field);
//   · THE RIDERS' OWN LAP by the clock over a whole week (8 to 23, within the hour's first minutes, once an hour),
//     ridden through once to the end; under quiet none and no hail, while a race begun by E runs whole with its
//     field; abort from every state leaves no timer; vet() refusing junk; the test world's row `race`; dispose.
// The save's clock is held at 2026-12-07 13:00 (as the other benches hold it); the city's clock is the game's,
// set by hand. Runs in about a minute.
import './ascent-dom.mjs';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const RealDate = Date;
const HELD = new RealDate(2026, 11, 7, 13, 0, 0).getTime();
globalThis.Date = class extends RealDate {
  constructor(...a) {
    if (a.length) super(...a);
    else super(HELD);
  }
  static now() {
    return HELD;
  }
};
const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '../..');
const T0 = performance.now();
const VERBOSE = process.argv.includes('--verbose');

const faults = [];
let checks = 0;
const want = (ok, what) => {
  checks++;
  if (!ok) faults.push(what);
  return !!ok;
};
const say = (...a) => console.log(...a);
const note = (...a) => VERBOSE && console.log('  ', ...a);
const js = (v) => JSON.stringify(v);
const flush = async (n = 6) => {
  for (let i = 0; i < n; i++) await new Promise((r) => setImmediate(r));
};

const THREE = await import('three');
const { buildWorld } = await import('../../src/scene/world.js');
const { terrainHeight } = await import('../../src/scene/terrain.js');
const { LAYOUT } = await import('../../src/scene/layout.js');
const { REALM_BOUND, toWorld, toMap } = await import('../../src/scene/realm.js');
const LAND = await import('../../src/scene/martiaLand.js');
const { PLAN } = await import('../../src/scene/martia/plan.js');
const { createKit } = await import('../../src/scene/martia/citykit.js');
const SITEMOD = await import('../../src/scene/martia/sites/racecourse.js');
const { solidAt } = await import('../../src/combat/bump.js');
const { reaches } = await import('../../src/scene/floors.js');
const { checkLine, stringsIn } = await import('./martia-words.mjs');
const S = await import('../../src/state/state.js');
const { CONFIG } = await import('../../src/state/config.js');
const { todayStr } = await import('../../src/state/dates.js');
const { createPlayer } = await import('../../src/player/player.js');
const RACE = await import('../../src/martia/race.js');
const { DATA } = await import('../../src/martia/data/race.js');
const { DISTRICT_TABLE, initMartia, CITY_TROT } = await import('../../src/martia/martia.js');
const PEOPLE = await import('./martia-people.mjs');

const { NUMBERS, STEWARD, TALK, CALLS, BOARD, PLACES, LABELS, COMMAND, FIELD } = DATA;
const SITE = PLAN.SITES.racecourse;
const RD = CONFIG.travel.ride;
const inR = (r, x, z, pad = 0) => x >= r.x0 - pad && x <= r.x1 + pad && z >= r.z0 - pad && z <= r.z1 + pad;
const mapOf = (p) => {
  const m = toMap(p.x, p.z);
  return { mx: m.x, mz: m.z };
};
const fill = (text, vals) => String(text).replace(/\{([a-z]+)\}/gi, (m, k) => (vals[k] !== undefined ? String(vals[k]) : m));

// ================================================================ THE DATA
{
  let read = 0;
  for (const s of stringsIn(DATA)) {
    read++;
    const f = checkLine(s);
    want(f.length === 0, `data/race.js: “${s}”: ${f.join('; ')}`);
  }
  const short = [...Object.values(TALK.replies), TALK.more, TALK.enough, ...Object.values(LABELS), ...Object.values(BOARD)];
  for (const r of short) want(checkLine(r, { max: 60 }).length === 0, `the reply, label or board line “${r}” is over 60 letters or breaks the words rule`);
  // every line the district builds, at its longest
  const T = RACE.timeWords(149.95);
  const long20 = 'Bartholomew Ashcombe';
  const built = [];
  for (const p of PLACES) {
    built.push(fill(CALLS.placed, { place: p, time: T }), fill(CALLS.placedNamed, { name: long20, place: p, time: T }));
  }
  for (const line of [fill(CALLS.won, { paid: 20 }), fill(CALLS.wonPart, { paid: 19, prize: 20 }), CALLS.ribbon, CALLS.noPrize]) built.push(line, `${line} ${CALLS.bestTwo}`);
  built.push(fill(CALLS.trialTime, { time: T }), fill(CALLS.trialBest, { time: T }), fill(CALLS.trialSlower, { time: T, best: T }), fill(CALLS.lap, { time: T }));
  built.push(fill(TALK.helloNamed, { name: long20 }), fill(TALK.timesBoth, { time: T, two: T }), fill(TALK.timesLap, { time: T }));
  for (const d of ['2027-01-01', '2027-06-15', '2027-11-30']) built.push(RACE.fieldLine(RACE.fieldFor(d, { straight: SITE.oval.straight, bendR: SITE.oval.bendR })));
  for (const k of ['noHorse', 'onFoot', 'tired', 'usedToday', 'noCoins']) built.push(fill(COMMAND.fail.refused, { why: TALK[k] }));
  for (const l of built) want(checkLine(l).length === 0, `a built line “${l}”: ${checkLine(l)}`);
  const boardRows = [];
  for (const r of RACE.fieldFor('2027-03-03', { straight: 60, bendR: 27 })) boardRows.push(fill(BOARD.row, { rider: r.name, sash: r.sash.word, time: RACE.timeWords(r.time) }));
  boardRows.push(fill(BOARD.you, { place: 'second', time: T }), fill(BOARD.two, { time: T }), fill(BOARD.lap, { time: T }));
  for (const l of boardRows) want(checkLine(l, { max: 60 }).length === 0, `a board line “${l}”: ${checkLine(l, { max: 60 })}`);
  want(NUMBERS.fee === 5 && js(NUMBERS.prizes) === js([20, 10, 5]) && NUMBERS.minStamina === 45 && NUMBERS.figures === 10, `the numbers: fee ${NUMBERS.fee}, prizes ${NUMBERS.prizes}, stamina ${NUMBERS.minStamina}, figures ${NUMBERS.figures}`);
  want(js(NUMBERS.paces) === js([0.93, 0.97, 1.0, 1.03]) && js(NUMBERS.lanes) === js([-3, -1, 1, 3]) && NUMBERS.laps.trial === 1 && NUMBERS.laps.stakes === 2 && NUMBERS.stakesPerDay === 1, 'the field\'s paces, lanes or laps are not the brief\'s');
  want(TALK.rules[0].replace('’', "'") === "Every horse here can run. The race is in the rider's line.", `the steward does not say it plainly: “${TALK.rules[0]}”`);
  want(CALLS.ribbon.includes('The stewards have paid one man all they may today.'), 'past the purse the stewards\' line is not said');
  want(TALK.replies.no === 'Not now.', 'the steward\'s talk has no free “Not now.”');
  // the sacred rule over the five files
  const files = ['src/scene/martia/sites/racecourse.js', 'src/martia/race.js', 'src/martia/data/race.js', 'scripts/bench/race.node.mjs', 'scripts/smoke-martia/race.mjs'];
  for (const f of files) {
    let src = '';
    try {
      src = readFileSync(path.join(ROOT, f), 'utf8');
    } catch {
      want(false, `${f} is missing`);
      continue;
    }
    const code = src.replace(/^\s*\/\/.*$/gm, '');
    if (f.startsWith('src/')) {
      want(!/\b(addXp|shareXp|drainStamina|spendStamina|completeDaily|postDaily|streak)\b/.test(code), `${f} touches XP, stamina or a streak`);
      want(!/Math\.random|Date\.now|setTimeout|setInterval|new Date\(\)/.test(code), `${f} draws Math.random, reads Date.now or new Date(), or sets a timer of its own`);
      want(!/\b(church|chapel|abbey|monk|priest|saint|holy|pray|bless|heaven|cross)\b/i.test(code.replace(/crossed|crosses|crossing|across/gi, '')), `${f} names something of religion`);
    }
    if (f.startsWith('src/martia/') && f !== 'src/martia/data/race.js') want(!/sites\/racecourse/.test(code) && !/state\/state\.js|martiaState/.test(code), `${f} imports its site or the save's modules`);
  }
  say(`data: ${read} strings, ${short.length} replies, labels and board lines, ${built.length + boardRows.length} built lines through checkLine`);
}

// ================================================================ THE TRACK (pure)
const OVAL = { straight: SITE.oval.straight, bendR: SITE.oval.bendR };
{
  const P = RACE.pairings(OVAL);
  const lanesOf = (pm) => pm.map((k) => NUMBERS.paces[k]);
  want(P.length === 9, `${P.length} pairings keep the rule (the brief: 9 of 24)`);
  want(P.some((pm) => js(lanesOf(pm)) === js([1.0, 1.03, 0.97, 0.93])), 'the brief\'s pairing (1.03 on −1, 1.00 on −3, 0.97 on +1, 0.93 on +3) is not among them');
  want(P.every((pm) => lanesOf(pm)[0] !== 1.03), 'a pairing puts 1.03 on lane −3');
  // the rule itself, by the times
  const centre = RACE.twoLapTime(OVAL, 0, 1);
  const inside = RACE.twoLapTime(OVAL, NUMBERS.insideLane, 1);
  for (const pm of P) {
    const t = NUMBERS.lanes.map((L, i) => RACE.twoLapTime(OVAL, L, NUMBERS.paces[pm[i]]));
    want(t.filter((x) => x < centre).length === 2 && t.every((x) => x > inside), `the pairing ${lanesOf(pm)} does not keep the rule (${t.map((x) => x.toFixed(2))} vs ${centre.toFixed(2)} / ${inside.toFixed(2)})`);
  }
  // every date of a year: one of the nine; the same date the same field
  const seen = new Set();
  const byPairing = new Map(); // pairing → its first date
  let d = new RealDate(2027, 0, 1, 12);
  for (let i = 0; i < 365; i++, d = new RealDate(d.getTime() + 86400000)) {
    const date = todayStr(d);
    const f = RACE.fieldFor(date, OVAL);
    const key = js(f.map((r) => r.pace));
    want(P.some((pm) => js(lanesOf(pm)) === key), `${date}: the field ${key} keeps not the rule`);
    want(js(RACE.fieldFor(date, OVAL)) === js(f), `${date}: the same date dealt another field`);
    want(new Set(f.map((r) => r.name)).size === 4 && new Set(f.map((r) => r.sash.word)).size === 4, `${date}: two riders share a name or a sash`);
    want(js(f.map((r) => r.lane)) === js(NUMBERS.lanes), `${date}: the lanes are ${f.map((r) => r.lane)}`);
    seen.add(key);
    if (!byPairing.has(key)) byPairing.set(key, date);
  }
  want(seen.size === 9, `a year deals ${seen.size} of the 9 pairings`);
  globalThis.__pairingDates = [...byPairing.values()];
  // a lane's points: on their lane, and no jump between two near ones
  const F = RACE.frameOf({ x: 0, z: 0, facing: 0.7, straight: 60, bendR: 27, trackWidth: 10, lineA: -6 });
  for (const lane of [-4, -3, 0, 3]) {
    const len = RACE.loopLength(OVAL, lane);
    let prev = RACE.lanePoint(F, lane, 0);
    let worst = 0;
    let off = 0;
    for (let s = 0.25; s <= len + 0.01; s += 0.25) {
      const p = RACE.lanePoint(F, lane, s);
      worst = Math.max(worst, Math.hypot(p.x - prev.x, p.z - prev.z));
      const { a, b } = RACE.toTrack(F, p.x, p.z);
      const r = Math.abs(a) <= 30 ? Math.abs(b) : Math.hypot(Math.abs(a) - 30, b);
      off = Math.max(off, Math.abs(r - (27 + lane)));
      prev = p;
    }
    want(worst <= 0.2501 && off < 1e-6, `lane ${lane}: a jump of ${worst.toFixed(3)} between points 0.25 apart, or ${off} off its lane`);
    want(Math.abs(len - (120 + 2 * Math.PI * (27 + lane))) < 1e-9, `lane ${lane}'s length is ${len}`);
  }
  // the four gates
  const C = RACE.lapCounter(F);
  const ride = (lane, s0, s1, step = 0.5) => {
    let ev = [];
    let p = RACE.lanePoint(F, lane, s0);
    for (let s = s0 + step; s <= s1 + 1e-9; s += step) {
      const q = RACE.lanePoint(F, lane, s);
      const e = C.step(p.x, p.z, q.x, q.z);
      if (e) ev.push(e.kind);
      p = q;
    }
    return ev;
  };
  C.reset();
  const one = ride(0, 0, RACE.loopLength(OVAL, 0) + 1);
  want(js(one) === js(['lap']) && C.laps === 1, `a lap ridden round: ${js(one)}, laps ${C.laps}`);
  const two = ride(0, 1, RACE.loopLength(OVAL, 0) + 2);
  want(js(two) === js(['lap']) && C.laps === 2, `a second lap: ${js(two)}, laps ${C.laps}`);
  // the infield cut: up the home straight, then (as if over the infield) down the far straight and round to the line
  C.reset();
  const L0 = RACE.loopLength(OVAL, 0);
  const H1 = 36; // the home straight from the line to the north bend
  const cut1 = ride(0, 0, H1 - 2);
  const a = RACE.lanePoint(F, 0, H1 - 2);
  const b = RACE.lanePoint(F, 0, H1 + Math.PI * 27 + 2); // the far straight's top, the north bend skipped
  C.step(a.x, a.z, b.x, b.z);
  const cut2 = ride(0, H1 + Math.PI * 27 + 2, L0 + 1);
  want(!cut1.includes('lap') && !cut2.includes('lap') && cut2.includes('noLap') && C.laps === 0, `a cut across the infield counted: ${js([cut1, cut2])}, laps ${C.laps}`);
  // turned back: up past the north bend's apex, then back down the home straight over the line
  C.reset();
  ride(0, 0, 60);
  const back = [];
  let p = RACE.lanePoint(F, 0, 60);
  for (let s = 59.5; s >= -2; s -= 0.5) {
    const q = RACE.lanePoint(F, 0, s);
    const e = C.step(p.x, p.z, q.x, q.z);
    if (e) back.push(e.kind);
    p = q;
  }
  want(C.next === 0 && C.laps === 0 && !back.includes('lap'), `turned back over the gates: next ${C.next}, laps ${C.laps}, ${js(back)}`);
  // and from there forward over the line again: no lap
  const fwd = ride(0, -2, 3);
  want(!fwd.includes('lap'), `the line crossed again after turning back counted a lap: ${js(fwd)}`);
  // (the checker's) THE START: she stands a hair behind the line (placeAt's own rounding) — the first step over it
  // is nothing, never the no-lap line
  C.reset();
  const hair = RACE.toWorld(F, F.a0 - 1e-12, F.R0);
  const on = RACE.toWorld(F, F.a0 + 0.2, F.R0);
  want(C.step(hair.x, hair.z, on.x, on.z) === null && C.next === 0 && C.laps === 0, 'from a hair behind the line the first step over it was not nothing (the no-lap line at every start)');
  // (the checker's) THE REVERSAL: one lap, backed over the line, forward over it again — still ONE lap ('unlap', then 'lap')
  C.reset();
  const r1 = ride(0, 0, L0 + 1);
  const p1 = RACE.lanePoint(F, 0, L0 + 1);
  const p2 = RACE.toWorld(F, F.a0 - 2, F.R0);
  const un = C.step(p1.x, p1.z, p2.x, p2.z);
  const re = C.step(p2.x, p2.z, p1.x, p1.z);
  want(js(r1) === js(['lap']) && un?.kind === 'unlap' && C.laps === 1 && re?.kind === 'lap', `one lap, backed over the line and forward again: ${js([r1, un, re])}, laps ${C.laps} (one)`);
  say(`track: 9 pairings of 24 keep the rule; every date of a year deals one (all 9 seen), the same date the same field; the lanes' points on their lanes; the gates count a lap, refuse a cut and a turn back, say nothing at the start, take a lap back when she is backed over the line`);
}

// ================================================================ THE SITE, BUILT ON ITS OWN (its kit's stores)
const kit = createKit({ root: new THREE.Group(), live: new THREE.Group(), siteId: 'racecourse' });
const raised = SITEMOD.raiseRacecourse(kit, PLAN);
const store = kit.store;
{
  const counts = () => js([store.colliders.length, store.spots.length, store.rooms.length, store.sightBoxes.length, Object.keys(store.marks).length, Object.keys(store.places).length, store.doorways.length]);
  const before = counts();
  raised.built.furnish();
  raised.built.furnish();
  raised.built.setNight?.(1);
  raised.built.setNight?.(0);
  raised.built.update?.(1 / 30, toWorld(SITE.x0 + 5, SITE.z0 + 5));
  want(counts() === before, 'furnish() / setNight() / update() wrote to the kit');
  want(store.colliders.length <= 110, `the site has ${store.colliders.length} colliders (110 at most)`);
  want(store.colliders.every((c) => c.r === undefined && c.cos !== undefined), 'a collider of the site is a circle (the rails are turned rects only)');
  const runs = SITEMOD.railRuns(raised.layout);
  want(runs.inner.length === 2 + 2 * SITEMOD.RAIL.chordsIn && runs.outer.length === 3 + 2 * SITEMOD.RAIL.chordsOut, `the rails' runs: ${runs.inner.length} inner, ${runs.outer.length} outer`);
  // every collider (its four corners), spot, mark and place on the ground; the street mark just outside the gate
  // (a turned rect's local x runs (cos, −sin) in the world, its local z (sin, cos))
  const offC = store.colliders.filter((c) => {
    const pts = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => mapOf({ x: c.x + i * c.halfX * c.cos + j * c.halfZ * c.sin, z: c.z - i * c.halfX * c.sin + j * c.halfZ * c.cos }));
    return pts.some((p) => !inR(SITE, p.mx, p.mz, 1e-6));
  });
  want(offC.length === 0, `${offC.length} colliders of the site reach off its ground`);
  const places = Object.entries(store.places).flatMap(([k, v]) => (Array.isArray(v) ? v.map((p) => [k, p]) : [[k, v]]));
  const off = [...store.spots.map((s) => [s.id, mapOf(s)]), ...Object.entries(store.marks).filter(([k]) => k !== 'gate').map(([k, m]) => [k, mapOf(m)]), ...places.map(([k, p]) => [k, mapOf(p)])].filter(([, m]) => !inR(SITE, m.mx, m.mz));
  want(off.length === 0, `the site writes off its ground: ${off.map(([k]) => k)}`);
  const gm = mapOf(store.marks.gate);
  want(!inR(SITE, gm.mx, gm.mz) && inR(SITE, gm.mx, gm.mz, 2.5) && Math.abs(gm.mz - SITE.door.mz) < 0.01, `the street mark (${gm.mx.toFixed(2)}, ${gm.mz.toFixed(2)}) is not just outside the gate`);
  // no crowd lane's band on the ground
  const bands = PLAN.LANES.map((l) => ({ id: l.id, x0: Math.min(l.ax, l.bx) - l.half, x1: Math.max(l.ax, l.bx) + l.half, z0: Math.min(l.az, l.bz) - l.half, z1: Math.max(l.az, l.bz) + l.half }));
  const onLot = bands.filter((b) => b.x0 < SITE.x1 && b.x1 > SITE.x0 && b.z0 < SITE.z1 && b.z1 > SITE.z0);
  want(onLot.length === 0, `crowd lanes on the course's ground: ${onLot.map((b) => b.id)}`);
  want(js(Object.keys(store.marks).sort()) === js(['gate', 'line', 'railside', 'walk']), `the marks are ${Object.keys(store.marks)}`);
  want(['oval', 'steward', 'spectator', 'riders', 'gap', 'gateIn', 'board', 'post', 'paddock', 'stand'].every((k) => k in store.places) && store.places.riders.length === 4, `the places are ${Object.keys(store.places)}`);
  want(store.spots.length === 1 && store.spots[0].id === 'steward' && store.spots[0].kind === 'race' && store.spots[0].district === 'race', `the spots: ${js(store.spots.map((s) => [s.id, s.kind, s.district]))}`);
  want(checkLine(store.spots[0].label, { max: 60 }).length === 0, 'the steward spot\'s label breaks the words rule');
  const ov = store.places.oval;
  want(ov.straight === SITE.oval.straight && ov.bendR === SITE.oval.bendR && ov.trackWidth === SITE.oval.trackWidth && ov.lap === SITE.oval.lap, `the oval place ${js(ov)} is not the plan's`);
  const lm = mapOf(store.marks.line);
  want(Math.abs(lm.mx - (SITE.oval.x - SITE.oval.bendR)) < 1e-6 && Math.abs(lm.mz - (SITE.stand.z0 + SITE.stand.z1) / 2) < 1e-6, `the line mark (${lm.mx}, ${lm.mz}) is not on the home straight's centre-line at the stand's middle`);
  // the flats and the meshes
  const meshes = [];
  kit.group.traverse((o) => o.isMesh && meshes.push(o));
  const byName = Object.fromEntries(meshes.map((m) => [m.name, m]));
  const flatOk = (m, units, y = SITEMOD.FLAT_Y) => {
    if (!m) return false;
    const pos = m.geometry.attributes.position.array;
    for (let i = 1; i < pos.length; i += 3) if (Math.abs(pos[i] - y) > 1e-6) return false;
    return m.material.polygonOffset === true && m.material.polygonOffsetFactor === -2 && m.material.polygonOffsetUnits === units;
  };
  want(flatOk(byName['racecourse-ground'], -2) && flatOk(byName['racecourse-marks'], -4, SITEMOD.MARK_Y) && SITEMOD.MARK_Y > SITEMOD.FLAT_Y, 'the course\'s flats are not 0.05 up with polygonOffset (−2, −2), the line and the pond a hair over them with (−2, −4)');
  let lights = 0;
  kit.group.traverse((o) => o.isLight && lights++);
  want(lights === 0, `the site adds ${lights} lights`);
  let tris = 0;
  for (const m of meshes) tris += m.geometry.attributes.position.count / 3;
  say(`site: ${store.colliders.length} colliders (the rails ${runs.inner.length} + ${runs.outer.length} turned rects), 1 spot, ${Object.keys(store.marks).length} marks, ${Object.keys(store.places).length} places; ${meshes.length} meshes, ${tris} triangles; no lane on its ground`);
}

// ================================================================ THE WORLD AND THE REAL CITY
S.loadState();
const scene = new THREE.Scene();
const nowWorld = new Date();
const world = buildWorld(scene, () => nowWorld, () => nowWorld, { village: 'in', flaxwife: 'in', clerkwife: 'in', farmer: 'in' });
const city = await world.martia.load();
const site = city.sites.racecourse;
want(!!site, 'the real city has no site racecourse');
const M = site.marks;
const P = site.places;
const spotOf = (id) => site.spots.find((s) => s.id === id);
{
  const key = (c) => (c.r !== undefined ? `c${c.x.toFixed(4)},${c.z.toFixed(4)},${c.r}` : `r${c.x.toFixed(4)},${c.z.toFixed(4)},${c.halfX.toFixed(4)},${c.halfZ.toFixed(4)}`);
  const all = new Set(city.colliders.map(key));
  want(store.colliders.every((c) => all.has(key(c))), 'the city does not hold every collider the site wrote');
  want(site.spots.length === 1 && site.spots.every((s) => city.spots.includes(s)), 'the city does not offer the site\'s spot');
}

// the colliders a man meets, and a horse with him up (R10), bucketed (martia-node.mjs's own way)
const RIDE_BODY = 2.6;
const bucketsOf = (list) => {
  const CELL = 4;
  const b = new Map();
  for (const c of list) {
    let x0, x1, z0, z1;
    if (c.r !== undefined) [x0, x1, z0, z1] = [c.x - c.r, c.x + c.r, c.z - c.r, c.z + c.r];
    else if (c.cos !== undefined) {
      const ex = Math.abs(c.cos) * c.halfX + Math.abs(c.sin) * c.halfZ;
      const ez = Math.abs(c.sin) * c.halfX + Math.abs(c.cos) * c.halfZ;
      [x0, x1, z0, z1] = [c.x - ex, c.x + ex, c.z - ez, c.z + ez];
    } else [x0, x1, z0, z1] = [c.minX, c.maxX, c.minZ, c.maxZ];
    if (x1 - x0 > 400 || z1 - z0 > 400) continue;
    for (let i = Math.floor((x0 - 1) / CELL); i <= Math.floor((x1 + 1) / CELL); i++) for (let j = Math.floor((z0 - 1) / CELL); j <= Math.floor((z1 + 1) / CELL); j++) {
      const k = `${i},${j}`;
      (b.get(k) ?? b.set(k, []).get(k)).push(c);
    }
  }
  return (x, z) => b.get(`${Math.floor(x / CELL)},${Math.floor(z / CELL)}`) ?? [];
};
const manAt = bucketsOf(world.colliders.filter((c) => reaches(c, 0)));
const horseAt = bucketsOf(world.colliders.filter((c) => reaches(c, 0, RIDE_BODY)).map(({ y0, y1, ...rest }) => rest));
const solidM = (mx, mz, pad) => {
  const w = toWorld(mx, mz);
  return solidAt(manAt(w.x, w.z), w.x, w.z, pad);
};
const horseM = (mx, mz, pad) => {
  const w = toWorld(mx, mz);
  return solidAt(horseAt(w.x, w.z), w.x, w.z, pad);
};

// ---------------------------------------------------------------- the floods: on foot and on horseback
{
  const { CITY, GATES } = LAND;
  const APRON = 6;
  const step = 0.35;
  const x0 = CITY.x0 - APRON - 2;
  const z0 = CITY.z0 - APRON - 2;
  const nx = Math.ceil((CITY.x1 - CITY.x0 + 2 * APRON + 4) / step);
  const nz = Math.ceil((CITY.z1 - CITY.z0 + 2 * APRON + 4) / step);
  const at = (i, j) => [x0 + (i + 0.5) * step, z0 + (j + 0.5) * step];
  const cell = (x, z) => [Math.floor((x - x0) / step), Math.floor((z - z0) / step)];
  const aprons = [
    { x0: GATES.south.x - APRON, x1: GATES.south.x + APRON, z0: CITY.z1, z1: CITY.z1 + APRON },
    { x0: GATES.north.x - APRON, x1: GATES.north.x + APRON, z0: CITY.z0 - APRON, z1: CITY.z0 },
  ];
  const inside = (x, z) => (x > CITY.x0 && x < CITY.x1 && z > CITY.z0 && z < CITY.z1) || aprons.some((a) => inR(a, x, z));
  function flood(from, solid) {
    const N = nx * nz;
    const free = new Int8Array(N).fill(-1);
    const isFree = (i, j) => {
      const k = j * nx + i;
      if (free[k] < 0) {
        const [x, z] = at(i, j);
        free[k] = solid(x, z) ? 0 : 1;
      }
      return free[k] === 1;
    };
    const reached = new Uint8Array(N);
    const queue = new Int32Array(N);
    let head = 0;
    let tail = 0;
    const [si, sj] = cell(from.mx, from.mz);
    if (isFree(si, sj)) {
      reached[sj * nx + si] = 1;
      queue[tail++] = sj * nx + si;
    }
    while (head < tail) {
      const k = queue[head++];
      const i = k % nx;
      const j = (k - i) / nx;
      for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const a = i + di;
        const b = j + dj;
        if (a < 0 || b < 0 || a >= nx || b >= nz) continue;
        const kk = b * nx + a;
        if (reached[kk] || !isFree(a, b)) continue;
        const [ax, az] = at(a, b);
        if (!inside(ax, az)) continue;
        reached[kk] = 1;
        queue[tail++] = kk;
      }
    }
    const hits = (mx, mz, r = 0.6) => {
      const [ci, cj] = cell(mx, mz);
      const n = Math.ceil(r / step);
      for (let i = ci - n; i <= ci + n; i++) for (let j = cj - n; j <= cj + n; j++) if (i >= 0 && j >= 0 && i < nx && j < nz && reached[j * nx + i]) return true;
      return false;
    };
    return { hits, count: tail };
  }
  const from = { mx: GATES.south.x, mz: CITY.z1 + 3 };
  const foot = flood(from, (x, z) => solidM(x, z, 0.35));
  const st = mapOf(spotOf('steward'));
  want(foot.hits(st.mx, st.mz, 1.0), 'on foot from the South Gate the steward is not reached');
  const horse = flood(from, (x, z) => horseM(x, z, 0.31));
  const line = mapOf(M.line);
  const rail = mapOf(M.railside);
  want(horse.hits(line.mx, line.mz, 0.4) && horse.hits(rail.mx, rail.mz, 0.4), 'on horseback from the South Gate the line or the rail by the steward is not reached');
  want(horse.hits(st.mx, st.mz, NUMBERS.stewardRadius - 0.5), 'on horseback the steward is not reached within his spot\'s reach');
  const mid = { mx: SITE.oval.x, mz: SITE.oval.z };
  want(!horse.hits(mid.mx, mid.mz, 3) && !foot.hits(mid.mx, mid.mz, 3) && !horse.hits(SITE.oval.x, SITE.oval.z - 25, 1) && !horse.hits(SITE.oval.x, SITE.oval.z + 25, 1), 'the infield is reached (the inner rail is not closed)');
  // the far straight is reached on horseback (round the bends, along the track)
  want(horse.hits(SITE.oval.x + SITE.oval.bendR, SITE.oval.z, 0.4), 'on horseback the far straight is not reached');
  say(`floods: on foot the steward reached from the South Gate; on horseback the line, the rail by the steward and the far straight reached, the infield never (${horse.count} cells)`);
}

// ================================================================ THE GLUE: THE REAL PLAYER, THE REAL SAVE FUNCTIONS
const st = S.getState();
const got = [];
const wasAdd = globalThis.addEventListener;
globalThis.addEventListener = (type, f) => got.push([type, f]);
const player = createPlayer(scene, LAYOUT.playerSpawn);
globalThis.addEventListener = wasAdd;
player.bound = REALM_BOUND;
player.trySpend = () => true;
let tired = 0;
player.tire = (n) => (tired += n); // (the toll counted; the save's stamina is the bench's to set)
player.setEnabled(true);
const keyDown = got.filter(([t]) => t === 'keydown').map(([, f]) => f);
const keyUp = got.filter(([t]) => t === 'keyup').map(([, f]) => f);
const held = new Set();
const ev = (code) => ({ code, key: '', repeat: false, ctrlKey: false, metaKey: false, altKey: false, target: null, preventDefault() {} });
const hold = (...codes) => {
  for (const c of [...held]) {
    if (codes.includes(c)) continue;
    held.delete(c);
    for (const f of keyUp) f(ev(c));
  }
  for (const c of codes) {
    if (held.has(c)) continue;
    held.add(c);
    for (const f of keyDown) f(ev(c));
  }
};
want(keyDown.length > 0, 'the player\'s key listener could not be caught');
const makeSteed = (x, z, facing) => ({ x, y: 0, z, facing, pitch: 0, speed: 0, turn: 0, rider: null, body: { saddle: null, stance: null }, step() {}, colliders: [{ x: 1e6, z: 1e6, r: 0.288 }, { x: 1e6, z: 1e6, r: 0.304 }, { x: 1e6, z: 1e6, r: 0.288 }] });
let steed = makeSteed(0, 0, 0);

const seen = { toasts: [], captions: [], said: [], dims: [], commits: [], talkTo: [], added: [], released: 0, hails: [] };
let camYaw = 0;
let picks = [];
let offSeen = 0;
const box = {
  say: async (who, text, o = {}) => {
    const replies = o.replies ?? null;
    const f = checkLine(text);
    want(f.length === 0, `the talk said “${text}”: ${f.join('; ')}`);
    want(typeof who === 'string' && who.length > 0, `a line was said by no one: “${text}”`);
    const rs = replies ? replies.map((r) => (typeof r === 'string' ? { text: r } : r)) : null;
    for (const r of rs ?? []) want(checkLine(r.text, { max: 60 }).length === 0, `a reply “${r.text}”: ${checkLine(r.text, { max: 60 })}`);
    if (rs) want(rs.some((r) => !r.off && !Number.isFinite(r.price)), `a talk offered no free reply: ${js(rs)}`);
    seen.said.push({ who, text, replies: rs, deliberate: o.deliberate === true });
    if (!rs) return undefined;
    let i = picks.length ? picks.shift() : rs.length - 1;
    if (rs[i]?.off) {
      offSeen += 1;
      i = rs.length - 1;
    }
    return i;
  },
  pause: async () => {},
  wait: async (who, p) => p,
  left: () => false,
};
const runTalk = async (script) => {
  await script(box);
  return true;
};
let clockNow = new RealDate(2027, 2, 3, 14, 0, 0);
let dayHeld = null; // (the city's day held while the world clock moves on, as ?hour= moves it: RULINGS R43, economy-2)
let facts = { name: '', doneToday: [] };
function makeGame(quiet) {
  return {
    scene,
    world,
    player,
    camera: new THREE.PerspectiveCamera(60, 1.6, 0.1, 900),
    orbitCam: { getYaw: () => camYaw, snap() {} },
    quiet,
    toast: (t) => seen.toasts.push(t),
    caption: (t) => seen.captions.push(t),
    runTalk,
    talkTo: async (npc, script) => (seen.talkTo.push(npc), script()),
    talking: () => false,
    sfx: new Proxy({}, { get: () => () => {} }),
    foes: {},
    arts: {},
    ascent: {},
    hour: () => clockNow.getHours(),
    clock: () => clockNow,
    today: () => dayHeld ?? todayStr(clockNow), // (the city's day: the real date in play, R43; this stood-in game walks its own)
    facts: () => facts,
    openPanel: () => false,
    addCommands: (rows) => seen.added.push(...rows),
    state: {
      spendCoins: S.spendCoins,
      addCoins: S.addCoins,
      commit: (reason) => (seen.commits.push(reason), S.commitMartia(reason)),
      hasMet: S.hasMet,
      meet: S.meet,
      getState: S.getState,
    },
    release() {
      seen.released += 1;
      player.setEnabled(true);
    },
    dim: (on) => seen.dims.push(on),
  };
}
const ROW = DISTRICT_TABLE.find((r) => r.id === 'race');
want(ROW && ROW.site === 'racecourse' && ROW.create === RACE.createRace && ROW.commands === RACE.COMMANDS, 'martia.js DISTRICT_TABLE has not the row { race, racecourse, createRace, COMMANDS }');
let glue = initMartia(makeGame(false), { table: [ROW] });
let race = glue.districts.race;
want(!!race && race.id === 'race', 'the glue did not make the district race');
want(['update', 'interact', 'step', 'state', 'abort', 'vet', 'busy', 'dispose', 'command'].every((k) => typeof race[k] === 'function'), 'the district lacks a method of the contract');
want(seen.added.length === 1 && seen.added[0].name === 'race' && seen.added[0].group === 'Martia' && !!seen.added[0].usage && !!seen.added[0].about, `the test world was handed ${seen.added.map((r) => r.name)} (one row: race)`);
let ctx = glue.ctx;
const sec = () => S.getState().martia?.race ?? {};
const today = () => todayStr(clockNow);
// the day's tallies of the race and the purse, taken back by hand (the bench's own: a new try on the same date —
// the tallies are martiaState.js's { date, n: { 'race.stakes': 1, purse: … } })
const freshDay = () => {
  const n = S.getState().martia?.day?.n;
  if (n && typeof n === 'object') for (const k of Object.keys(n)) if (k.startsWith('race.') || k === 'purse') delete n[k];
};
const dateAt = (ymd, h = 14, m = 30) => { // (half past: the riders' own lap, on the hour, is not due)
  const [y, mo, d] = ymd.split('-').map(Number);
  return new RealDate(y, mo - 1, d, h, m, 0);
};

// a frame as main.js steps one: his body and the glue (and a breath for the promises between)
let DT = 1 / 60;
let worstShown = 0;
let stepsRun = 0;
function frameStep(steerFn) {
  if (steerFn) steerFn();
  player.update(DT, camYaw, world.colliders);
  glue.update(DT);
  stepsRun++;
  worstShown = Math.max(worstShown, race.state().shown);
}
async function run(seconds, steerFn = null) {
  const n = Math.round(seconds / DT);
  for (let i = 0; i < n; i++) {
    frameStep(steerFn);
    if (i % 30 === 0) await null;
  }
  await flush();
}
// put him in the saddle at a WORLD mark
function mountAt(mark) {
  if (player.riding) player.dismount({ atOnce: true });
  hold();
  player.respawn(mark.x, mark.z);
  player.setEnabled(true);
  steed = makeSteed(mark.x, mark.z, mark.facing ?? 0);
  want(player.mount(steed) === true, 'he could not be put in the saddle');
  ctx.ride.placeAt(mark);
  camYaw = (mark.facing ?? 0) + Math.PI;
}
function footAt(mark) {
  if (player.riding) player.dismount({ atOnce: true });
  hold();
  player.respawn(mark.x, mark.z);
  player.setEnabled(true);
}
// THE SCRIPTED RIDER: the camera turned so W points along the lane wanted (a lane's tangent, bent back toward it
// in proportion to how far off it she is, no more than CORR), W and Shift held — a full gallop
const OVALP = P.oval;
const FR = RACE.frameOf(OVALP);
const CORR = 0.35;
function headingFor(lane) {
  const s = steed;
  const R = FR.R0 + lane;
  const { a, b } = RACE.toTrack(FR, s.x, s.z);
  let ta, tb, oa, ob, err;
  if (Math.abs(a) > FR.H) {
    const ra = a - Math.sign(a) * FR.H;
    const rb = b;
    const r = Math.hypot(ra, rb) || 1;
    err = r - R;
    ta = rb / r;
    tb = -ra / r;
    oa = ra / r;
    ob = rb / r;
  } else if (b > 0) {
    err = b - R;
    [ta, tb, oa, ob] = [1, 0, 0, 1];
  } else {
    err = -b - R;
    [ta, tb, oa, ob] = [-1, 0, 0, -1];
  }
  const k = Math.max(-CORR, Math.min(CORR, 0.6 * err));
  const da = ta - k * oa;
  const db = tb - k * ob;
  const dx = da * FR.ux + db * FR.wx;
  const dz = da * FR.uz + db * FR.wz;
  return Math.atan2(dx, dz);
}
const galloping = (laneAt) => () => {
  const r = race.state().run;
  if (!r || r.phase !== 'run' || !player.riding) return hold();
  camYaw = headingFor(laneAt(r.t)) + Math.PI;
  hold('KeyW', 'ShiftLeft');
};

// the save, field by field
const copy = () => JSON.parse(JSON.stringify(S.getState()));
function diff(a, b, at = '', out = []) {
  if (a === b) return out;
  if (a === undefined && b && typeof b === 'object') a = Array.isArray(b) ? [] : {};
  if (b === undefined && a && typeof a === 'object') b = Array.isArray(a) ? [] : {};
  if (typeof a !== 'object' || typeof b !== 'object' || a === null || b === null || Array.isArray(a) !== Array.isArray(b)) {
    out.push(at || '(root)');
    return out;
  }
  for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) diff(a[k], b[k], at ? `${at}.${k}` : k, out);
  return out;
}
const only = (changed, allowed) => changed.filter((p) => !allowed.some((a) => (a instanceof RegExp ? a.test(p) : p === a || p.startsWith(`${a}.`))));
// what a stakes race may move: his coins, the race's section, the day's tallies (the try and the purse) — nothing else
const RACE_MOVES = ['coins', 'martia.race', 'martia.day'];

st.coins = 500;
st.stamina.current = 100;
st.horse = { bought: '2026-12-01', name: 'Clover' };

// ================================================================ PEOPLE: made near, shown nearest first
{
  footAt({ x: LAYOUT.playerSpawn.x, z: LAYOUT.playerSpawn.z });
  await run(0.5);
  want(race.state().made === 0, `far from the course ${race.state().made} of its people were made`);
  footAt(M.walk);
  await run(0.05);
  const after3 = race.state().made;
  await run(0.5);
  want(after3 >= 1 && after3 <= 3 && race.state().made === NUMBERS.figures, `by the steward the people were made ${after3} in 3 updates, ${race.state().made} in all (${NUMBERS.figures}: one an update)`);
  want(race.state().shown === NUMBERS.figures && race.state().steward?.shown, `by the steward ${race.state().shown} are shown (all ${NUMBERS.figures}, the steward among them)`);
  // the watchers (R38): four, each seated on its seat of the stand, the second tier's on a group at that tier's floor
  {
    const W = race.state().watchers ?? [];
    const seats = site.places.watchers ?? [];
    want(W.length === 4 && seats.length === 4 && W.every((w, i) => w.made && w.shown && w.seated && Math.hypot(w.x - seats[i].x, w.z - seats[i].z) < 0.4), `the watchers by the steward at 14:00: ${js(W)} on ${js(seats)}`);
    want(seats.filter((q) => q.tier === 0).length === 2 && seats.filter((q) => q.tier === 1).every((q) => Math.abs(q.floor - 0.46) < 1e-9), `the watchers' seats: ${js(seats)}`);
    const tier1 = city.live.children.find((o) => o.name === `martia-race-tier-${seats[2]?.floor}`);
    want(!!tier1 && Math.abs(tier1.position.y - seats[2].floor) < 1e-9 && tier1.children.filter((o) => /^townfolk:/.test(o.name)).length === 2, `the second tier's watchers are not on a group at its floor (${tier1?.position.y}, ${tier1?.children.map((o) => o.name)})`);
  }
  const live = city.live.children.filter((o) => /townfolk/.test(o.name));
  want(live.length >= 6, `the people are not in ctx.city.live (${live.length})`);
  footAt(toWorld(SITE.x0 - 70, SITE.z0 - 20));
  await run(0.2);
  want(race.state().shown === 0, `70 off the course ${race.state().shown} people are still shown`);
  footAt(M.walk);
  await run(0.2);
  say(`people: none made far off, ${NUMBERS.figures} made one an update by the steward, all shown there (four watchers seated in the stand, two a tier), none 70 off`);
}

// ================================================================ FURNISHED, AND A MINUTE ON: THE SPOT STILL ONE OF THE CITY'S
{
  footAt(M.walk);
  city.furnishAll();
  const was = DT;
  DT = 1 / 10;
  await run(60);
  DT = was;
  want(site.spots.every((s) => city.spots.includes(s)) && city.spots.filter((s) => s.district === 'race').length === 1, 'after furnishAll and a minute of stepping the steward\'s spot is not (only once) one of city.spots');
  want(worstShown <= NUMBERS.figures, `${worstShown} of the course's people shown at once`);
  say('furnished: after furnishAll() and a minute of stepping the steward\'s spot is one of city.spots');
}

// ================================================================ THE TALKS
const said = (n) => seen.said.slice(n).map((s) => s.text);
async function pressSteward(expect = true) {
  await run(0.05);
  const a = glue.nearest();
  want(!expect || (a && a.id === 'steward' && a.spot.kind === 'race'), `by the steward (${player.riding ? 'in the saddle' : 'on foot'}) E would do ${a?.id ?? 'nothing'}`);
  if (!a || a.id !== 'steward') return false;
  const done = glue.interact(a);
  await flush(10);
  return done;
}
{
  // no horse
  const keep = st.horse;
  delete st.horse;
  footAt(M.walk);
  let n = seen.said.length;
  picks = [];
  await pressSteward();
  want(said(n).length === 1 && said(n)[0] === TALK.noHorse, `with no horse the steward says ${js(said(n))}`);
  st.horse = keep;
  // on foot with a horse
  n = seen.said.length;
  await pressSteward();
  want(said(n)[0] === TALK.onFoot, `on foot the steward says ${js(said(n))}`);
  // in the saddle: hello, the rules to the end, the times (none), the field, then "Not now."
  mountAt(M.railside);
  n = seen.said.length;
  picks = [2, 0, 0, 0, 0, 0, 3, 4];
  await pressSteward();
  const t = said(n);
  want(t[0] === TALK.hello && TALK.rules.every((l) => t.includes(l)) && t.includes(TALK.timesNone) && t.includes(RACE.fieldLine(RACE.fieldFor(today(), OVALP))) && t[t.length - 1] === TALK.bye, `the talk in the saddle went ${js(t)}`);
  want(!race.busy() && race.state().run === null, 'a talk that chose no race began one');
  // with a name
  facts = { name: 'Rowan', doneToday: [] };
  n = seen.said.length;
  picks = [4];
  await pressSteward();
  want(said(n)[0] === fill(TALK.helloNamed, { name: 'Rowan' }), `with a name the steward says ${said(n)[0]}`);
  facts = { name: '', doneToday: [] };
  // tired: both races refused
  st.stamina.current = 44;
  for (const pick of [0, 1]) {
    n = seen.said.length;
    picks = [pick];
    await pressSteward();
    want(said(n).includes(TALK.tired) && !race.busy(), `tired (44 stamina), the ${pick ? 'stakes' : 'trial'} was not refused with the tired line: ${js(said(n))}`);
  }
  st.stamina.current = 100;
  // the priced reply greyed when he is short
  st.coins = 3;
  n = seen.said.length;
  picks = [1];
  const off0 = offSeen;
  await pressSteward();
  const stakesReply = seen.said[n]?.replies?.[1];
  want(stakesReply?.off === true && stakesReply.price === NUMBERS.fee && offSeen === off0 + 1 && !race.busy(), `with 3 coins the stakes reply is ${js(stakesReply)} (greyed: off)`);
  st.coins = 500;
  say('talks: no horse, on foot, the rules to the end, the times, the field, a name, tired, the priced reply greyed — every line by the words rule, a free reply in every choice');
}

// ================================================================ THE HOUR (RULINGS R38): a whole day of the steward's talk
{
  const unplaced = PEOPLE.hourFaults(DATA, 'race');
  want(unplaced.length === 0, `the course's lines that know the hour: ${unplaced.slice(0, 3).join(' · ')}`);
  const out = [];
  let lines = 0;
  const keep = clockNow;
  mountAt(M.railside);
  for (const h of PEOPLE.DAY) {
    clockNow = new RealDate(2027, 2, 3, h, 20, 0);
    await run(0.1);
    race.abort('test');
    const n = seen.said.length;
    picks = [2, 0, 0, 0, 0, 0, 3, 4];
    await pressSteward();
    const t = said(n);
    lines += t.length;
    for (const x of PEOPLE.outOfHours(t, h)) out.push(`${h}:20: “${x}”`);
  }
  want(out.length === 0 && lines >= 24 * 5, `over a day the steward said ${lines} lines; out of their hours: ${out.slice(0, 4).join(' · ')}`);
  clockNow = keep;
  await run(0.1);
  say(`the hour: ${lines} lines of the steward's whole talk over a day (each hour at :20), none out of its hours; no line of the course's data speaks of a time of day`);
}

// ================================================================ THE RACES
// one race through the steward: he is stood by the rail in the saddle, E, the reply, the fade, the count, the run
async function rideRace(kind, { date, lane = 0, laneAt = null, during = null, limit = 200 } = {}) {
  if (date) clockNow = dateAt(date);
  st.stamina.current = 100;
  mountAt(M.railside);
  await run(0.05);
  picks = kind === 'trial' ? [0] : ctx.state.purseLeft() <= 0 ? [1, 0] : [1]; // (past the purse: "Race anyway.")
  const before = copy();
  const toasts0 = seen.toasts.length;
  const captions0 = seen.captions.length;
  await pressSteward();
  const began = race.busy();
  const steer = galloping(laneAt ?? (() => lane));
  let t = 0;
  let coinsAtCount = null;
  let paceOnCourse = null;
  let heldInCount = null;
  while (race.busy() && t < limit) {
    frameStep(() => {
      steer();
      during?.(race.state().run);
    });
    t += DT;
    const r = race.state().run;
    if (r?.phase === 'count' && coinsAtCount === null) {
      coinsAtCount = S.getState().coins;
      heldInCount = glue.state().held;
    }
    if (r?.phase === 'run' && r.t > 2 && paceOnCourse === null) paceOnCourse = player.paceCap;
    if (stepsRun % 30 === 0) await null;
  }
  hold();
  await flush();
  return { began, before, after: copy(), last: race.state().last, coinsAtCount, heldInCount, paceOnCourse, toasts: seen.toasts.slice(toasts0), captions: seen.captions.slice(captions0), secs: t };
}

let trialTime = null;
let centreTimes = [];
{
  // THE TRIAL: one lap on the centre-line at a full gallop
  const tired0 = tired;
  const r = await rideRace('trial', { date: '2027-03-03' });
  const L0 = RACE.loopLength(OVALP, 0);
  const want0 = RACE.timeFor(L0, RD.gallop);
  const t = r.last?.time;
  trialTime = t;
  want(r.began && r.last?.kind === 'trial' && Number.isFinite(t), `the trial did not run to a time: ${js(r.last)}`);
  want(Math.abs(t - want0) / want0 < 0.02, `the trial's standing lap ${t?.toFixed(2)} s is not within 2% of ${want0.toFixed(2)} s (the lap's ${L0.toFixed(1)} over a gallop of ${RD.gallop}, and her pick-up from a stand)`);
  note(`trial lap ${t?.toFixed(3)} s; lap/gallop ${(L0 / RD.gallop).toFixed(3)} s; with the start ${want0.toFixed(3)} s`);
  want(r.heldInCount === true && r.paceOnCourse === null, `the keys were not held through the count (${r.heldInCount}) or her pace was capped on the course (${r.paceOnCourse})`);
  want(Math.abs(sec().lap - t) < 0.01, `the board's best lap is ${sec().lap}, not ${t}`);
  want(only(diff(r.before, r.after), ['martia.race']).length === 0 && r.after.coins === r.before.coins, `a trial moved ${only(diff(r.before, r.after), ['martia.race'])} of the save`);
  want(r.captions.some((c) => c === CALLS.count[0]) && r.captions.includes(CALLS.go) && r.captions.some((c) => c.startsWith('One lap in')), `the trial's captions: ${js(r.captions)}`);
  want(!r.captions.includes(CALLS.noLap), `a clean trial said the no-lap line: ${js(r.captions)}`); // (the checker's)
  want(tired - tired0 > 10 && tired - tired0 < 25, `the ride's toll for a lap was ${(tired - tired0).toFixed(1)} (the body's: paid, never refunded)`);
  want(!glue.state().held && glue.state().pace === null && player.riding === steed && steed.rider === player, 'after the trial the horse is not as she was (held, capped, or he is out of the saddle)');
  // a second, slower trial: the best stays
  const r2 = await rideRace('trial', { date: '2027-03-03', laneAt: () => 3 });
  want(r2.last?.time > t && Math.abs(sec().lap - t) < 0.01 && r2.captions.some((c) => c === fill(CALLS.trialSlower, { time: RACE.timeWords(r2.last.time), best: RACE.timeWords(sec().lap) })), `a slower trial (${r2.last?.time}) changed the best (${sec().lap}) or did not say so`);
  say(`trial: one lap in ${t.toFixed(2)} s (${(((t - want0) / want0) * 100).toFixed(2)}% from the lap over a gallop from a stand; ${(((t - L0 / RD.gallop) / (L0 / RD.gallop)) * 100).toFixed(1)}% over the lap over a gallop alone); the best kept; the toll paid`);
}

{
  // THE STAKES, for each of the nine pairings: the centre-line third, the inside line first
  const dates = globalThis.__pairingDates;
  want(dates.length === 9, `${dates.length} dates found for the 9 pairings`);
  for (const date of dates) {
    const field = RACE.fieldFor(date, OVALP);
    // the centre-line
    const r = await rideRace('stakes', { date, lane: 0 });
    const paid = r.after.coins - r.before.coins + NUMBERS.fee;
    want(r.last?.kind === 'stakes' && r.last.place === 3, `${date} (${field.map((f) => f.pace)}): the centre-line placed ${r.last?.place} in ${r.last?.time?.toFixed(2)} s (third wanted)`);
    want(r.coinsAtCount === r.before.coins - NUMBERS.fee, `${date}: the fee was not taken as the count began (${r.before.coins} → ${r.coinsAtCount})`);
    want(paid === 5 && r.toasts.includes(fill(CALLS.won, { paid: 5 })), `${date}: third paid ${paid} (5 wanted): ${js(r.toasts)}`);
    want(only(diff(r.before, r.after), RACE_MOVES).length === 0, `${date}: the stakes moved ${only(diff(r.before, r.after), RACE_MOVES)}`);
    want(sec().open === undefined && sec().last?.date === date && sec().last?.place === 3, `${date}: the section after the race is ${js(sec())}`);
    centreTimes.push(r.last.time);
    // the inside line, the same date (the day's try given back by hand)
    freshDay();
    const r2 = await rideRace('stakes', { date, lane: NUMBERS.insideLane, laneAt: (tt) => (tt < 0.6 ? 0 : NUMBERS.insideLane) });
    const paid2 = r2.after.coins - r2.before.coins + NUMBERS.fee;
    want(paid2 === 20 && r2.toasts.some((x) => x.startsWith(fill(CALLS.won, { paid: 20 }))), `${date}: first paid ${paid2} (20 wanted): ${js(r2.toasts)}`);
    want(only(diff(r2.before, r2.after), RACE_MOVES).length === 0, `${date}: the inside race moved ${only(diff(r2.before, r2.after), RACE_MOVES)}`);
    want(r2.last?.place === 1, `${date}: the inside line placed ${r2.last?.place} in ${r2.last?.time?.toFixed(2)} s (first wanted; field ${field.map((f) => `${f.pace}@${f.lane}`)})`);
    note(`${date}: centre ${r.last.time.toFixed(2)} s third; inside ${r2.last?.time?.toFixed(2)} s first; the field ${field.map((f) => f.time.toFixed(2))}`);
  }
  say(`stakes: on each of the 9 pairings the centre-line placed third (${Math.min(...centreTimes).toFixed(2)}–${Math.max(...centreTimes).toFixed(2)} s) and the inside line first; so every date of a year`);
}

{
  // the flying lap within 2% of the lane's length over a gallop: the second lap of a clean centre-line run
  const date = '2027-04-10';
  clockNow = dateAt(date);
  freshDay();
  let lapAt = [];
  const r = await rideRace('stakes', {
    date,
    lane: 0,
    during: (run) => {
      if (run && run.splits.length > lapAt.length) lapAt = run.splits.slice();
    },
  });
  const t1 = lapAt[0];
  const t2 = r.last?.time;
  const flying = t2 - t1;
  const ideal = RACE.loopLength(OVALP, 0) / RD.gallop;
  want(Number.isFinite(flying) && Math.abs(flying - ideal) / ideal < 0.02, `the flying lap took ${flying?.toFixed(3)} s, not within 2% of ${ideal.toFixed(3)} s (the lap over a gallop)`);
  say(`the flying lap (the stakes' second): ${flying.toFixed(3)} s against ${ideal.toFixed(3)} s, ${(((flying - ideal) / ideal) * 100).toFixed(2)}%`);
}

{
  // SECOND PLACE: a lane where exactly one rider of the day's field is home before a clean gallop
  let date = null;
  let lane = null;
  for (let i = 0; i < 60 && date === null; i++) {
    const d = todayStr(new RealDate(2027, 5, 1 + i, 12));
    const field = RACE.fieldFor(d, OVALP);
    for (const L of [-2, -1, 1, 2]) {
      const mine = RACE.twoLapTime(OVALP, L, 1);
      const ahead = field.filter((f) => f.time < mine);
      const margin = Math.min(...field.map((f) => Math.abs(f.time - mine)));
      if (ahead.length === 1 && margin > 0.3) {
        date = d;
        lane = L;
        break;
      }
    }
  }
  want(date !== null, 'no date and lane found for a second place');
  if (date) {
    freshDay();
    const r = await rideRace('stakes', { date, laneAt: (tt) => (tt < 0.5 ? 0 : lane) });
    const paid = r.after.coins - r.before.coins + NUMBERS.fee;
    want(r.last?.place === 2 && paid === 10 && r.toasts.includes(fill(CALLS.won, { paid: 10 })), `on ${date} lane ${lane}: place ${r.last?.place}, paid ${paid} (second: 10)`);
  }
  // A RAIL TOUCHED: the centre-line, but along the far straight he steers into the inner rail for a while
  const d2 = globalThis.__pairingDates[0];
  freshDay();
  const r = await rideRace('stakes', { date: d2, laneAt: (tt) => (tt > 13 && tt < 15.5 ? -8 : 0) });
  const clean = centreTimes[0];
  want(r.last?.place >= 4 && r.last.time > clean + 0.3, `a rider who touched the rail placed ${r.last?.place} in ${r.last?.time?.toFixed(2)} s (clean: third in ${clean.toFixed(2)})`);
  want(r.toasts.includes(CALLS.noPrize) && r.after.coins === r.before.coins - NUMBERS.fee, `fourth or fifth: ${js(r.toasts)}, coins ${r.before.coins} → ${r.after.coins} (the fee kept, nothing paid)`);
  say(`second place paid 10; a rail touched: ${PLACES[(r.last?.place ?? 1) - 1]} in ${r.last?.time?.toFixed(2)} s, the fee kept, nothing paid`);
}

{
  // (the checker's) THE REVERSAL with the real player: one lap, then she is backed 3 behind the line (as a rein back
  // would) and galloped over it again — that is not the second lap: the race runs on round the course
  const date = globalThis.__pairingDates[1];
  freshDay();
  let backed = null;
  const r = await rideRace('stakes', {
    date,
    lane: 0,
    during: (run) => {
      if (!run || run.phase !== 'run' || backed !== null || run.splits.length !== 1) return;
      const p = RACE.toTrack(FR, steed.x, steed.z);
      const w = RACE.toWorld(FR, FR.a0 - 3, p.b);
      steed.x = w.x;
      steed.z = w.z;
      steed.speed = 0;
      backed = run.t;
    },
  });
  const clean = centreTimes[0];
  want(backed !== null && r.last?.kind === 'stakes' && r.last.time > clean + 0.5 && r.last.place >= 4, `one lap, backed over the line and over it again: ${js(r.last)} (backed at ${backed?.toFixed(2)} s; a full second lap wanted, so ${clean.toFixed(2)} s and more)`);
  say(`the reversal: backed over the line after one lap and over it again, the race ran on (${PLACES[(r.last?.place ?? 1) - 1]} in ${r.last?.time?.toFixed(2)} s)`);
}

{
  // A BUMP: his horse put inside a rider's box at a gallop loses NUMBERS.bump.keep of her pace, and is not bumped
  // by that rider again for NUMBERS.bump.every seconds (the riders are not solid: she runs on through)
  const date = '2027-05-05';
  freshDay();
  let put = null; // { rider, v } once she has been set beside a rider
  let after = null; // { speed, bumped } a frame later
  await rideRace('stakes', {
    date,
    lane: 0,
    during: (run) => {
      if (!run || run.phase !== 'run') return;
      if (put && !after) {
        after = { speed: steed.speed, bumped: run.bumped };
        return;
      }
      if (put || run.t < 6) return;
      // the rider nearest her, set right on it at a gallop along its way
      const rs = race.state().riders.filter((x) => x.mode === 'run');
      rs.sort((p, q) => Math.hypot(p.x - steed.x, p.z - steed.z) - Math.hypot(q.x - steed.x, q.z - steed.z));
      const rid = rs[0];
      if (!rid) return;
      const at = RACE.toTrack(FR, rid.x, rid.z);
      const back = RACE.toWorld(FR, at.a - 0.4 * Math.sign(at.b), at.b); // (a little behind it on a straight)
      steed.x = back.x;
      steed.z = back.z;
      steed.speed = RD.gallop;
      put = { rider: rid.key, v: RD.gallop, bumped: run.bumped };
    },
  });
  want(put && after && after.bumped === put.bumped + 1 && after.speed < RD.gallop * (NUMBERS.bump.keep + 0.02), `a bump: set on ${put?.rider} at ${put?.v}, a frame later ${js(after)} (her pace × ${NUMBERS.bump.keep} wanted, one bump)`);
  const bumps = race.state().last;
  want(bumps?.kind === 'stakes' && Number.isFinite(bumps.time), `the bumped race did not run to its end: ${js(bumps)}`);
  say(`a bump: her pace ${RD.gallop} → ${after?.speed?.toFixed(2)} in a rider's box, once; the race ran on to its end`);
}

{
  // THE PURSE: a part of the prize (7 of 20 left), then the ribbon and the stewards' line past it
  const date = todayStr(new RealDate(2027, 7, 1, 12));
  clockNow = dateAt(date);
  freshDay();
  const pre = ctx.state.purseWin(CONFIG.martia.purse - 7);
  const left = ctx.state.purseLeft();
  want(pre === CONFIG.martia.purse - 7 && left === 7, `the purse has ${left} after ${pre} paid (7 wanted)`);
  const r = await rideRace('stakes', { date, laneAt: (tt) => (tt < 0.6 ? 0 : NUMBERS.insideLane) });
  const paid = r.after.coins - r.before.coins + NUMBERS.fee;
  want(r.last?.place === 1 && paid === left && r.toasts.some((x) => x.startsWith(fill(CALLS.wonPart, { paid: left, prize: 20 }))), `first with ${left} left in the purse paid ${paid}: ${js(r.toasts)}`);
  want(only(diff(r.before, r.after), RACE_MOVES).length === 0, `a race paid in part moved ${only(diff(r.before, r.after), RACE_MOVES)}`);
  const date2 = todayStr(new RealDate(2027, 7, 2, 12));
  clockNow = dateAt(date2);
  freshDay();
  ctx.state.purseWin(CONFIG.martia.purse);
  want(ctx.state.purseLeft() === 0, 'the purse is not spent');
  const r2 = await rideRace('stakes', { date: date2, laneAt: (tt) => (tt < 0.6 ? 0 : NUMBERS.insideLane) });
  const paid2 = r2.after.coins - r2.before.coins + NUMBERS.fee;
  want(r2.last?.place === 1 && paid2 === 0 && r2.toasts.some((x) => x.startsWith(CALLS.ribbon)), `first past the purse paid ${paid2} and said ${js(r2.toasts)} (the ribbon and the stewards' line)`);
  // ONCE A DAY: the same date again, by the talk and by the command
  const n = seen.said.length;
  mountAt(M.railside);
  picks = [1];
  await pressSteward();
  want(said(n).includes(TALK.usedToday) && !race.busy(), `a second stakes race the same day was not refused: ${js(said(n))}`);
  let failed = null;
  try {
    race.command(['stakes'], (m) => {
      throw new Error(m);
    }, {});
  } catch (e) {
    failed = e.message;
  }
  want(failed === fill(COMMAND.fail.refused, { why: TALK.usedToday }), `race stakes a second time the same day answered ${failed}`);
  // the trial is still open that day
  picks = [0];
  await pressSteward();
  want(race.busy(), 'the trial was not open on a day the stakes race was run');
  glue.abortAll('travel');
  await run(0.1);
  say(`purse: ${left} of 20 paid with the part line, then the ribbon and the stewards' line past it; once a day (the talk and the command), the trial still open`);
}

{
  // TODAY'S PURSE SPENT, told before the fee (RULINGS R43, economy-3): the stakes chosen, the steward says so with a
  // priced "Race anyway." and a free "Not now."; "Not now." takes nothing; with coins left in the purse he says nothing
  const date = todayStr(new RealDate(2027, 7, 4, 12));
  clockNow = dateAt(date);
  freshDay();
  ctx.state.purseWin(CONFIG.martia.purse - 7);
  st.stamina.current = 100;
  mountAt(M.railside);
  let n = seen.said.length;
  picks = [1];
  await pressSteward();
  want(race.busy() && !said(n).includes(TALK.purseSpent), `with 7 in the purse the stakes began at once: ${js(said(n))}`);
  glue.abortAll('travel');
  await run(0.1);
  freshDay();
  ctx.state.purseWin(CONFIG.martia.purse);
  const c0 = S.getState().coins;
  n = seen.said.length;
  picks = [1, 1];
  await pressSteward();
  const t = said(n);
  const asked = seen.said.slice(n).find((x) => x.text === TALK.purseSpent);
  want(asked && asked.deliberate && asked.replies.length === 2 && asked.replies[0].price === NUMBERS.fee && !Number.isFinite(asked.replies[1].price), `the purse line's replies: ${js(asked)}`);
  want(t.indexOf(TALK.purseSpent) > 0 && t.at(-1) === TALK.bye && !race.busy() && S.getState().coins === c0 && ctx.state.dayCount('race', 'stakes', NUMBERS.stakesPerDay).left === NUMBERS.stakesPerDay, `the purse spent, "Not now.": ${js(t)}; busy ${race.busy()}, coins ${c0} → ${S.getState().coins}`);
  n = seen.said.length;
  picks = [1, 0];
  await pressSteward();
  want(said(n).includes(TALK.purseSpent) && said(n).includes(TALK.stakesGo) && race.busy(), `the purse spent, "Race anyway.": ${js(said(n))}, busy ${race.busy()}`);
  glue.abortAll('travel');
  await run(0.1);
  say('the purse spent: told before the fee, with "Race anyway." (priced) and "Not now." (free, taking nothing); not said while coins are left');
}

{
  // THE CITY'S DAY IS THE REAL DATE (RULINGS R43, economy-2): the world clock a day on, as ?hour= moves it, while the
  // city's day stands: today's purse stays spent and the day's stakes try stays used
  const date = todayStr(new RealDate(2027, 7, 5, 12));
  clockNow = dateAt(date);
  freshDay();
  ctx.state.purseWin(CONFIG.martia.purse);
  ctx.state.dayCount('race', 'stakes', NUMBERS.stakesPerDay).take();
  dayHeld = date;
  clockNow = dateAt(todayStr(new RealDate(2027, 7, 6, 12)));
  st.stamina.current = 100;
  mountAt(M.railside);
  const n = seen.said.length;
  picks = [1];
  await pressSteward();
  want(ctx.clock.today?.() === date && ctx.state.purseLeft() === 0 && said(n).includes(TALK.usedToday) && !race.busy(), `the world clock a day on: the city's day ${ctx.clock.today?.()}, the purse ${ctx.state.purseLeft()}, the steward ${js(said(n))}`);
  dayHeld = null;
  want(ctx.clock.today?.() === todayStr(clockNow) && ctx.state.purseLeft() === CONFIG.martia.purse, `the city's day come round: ${ctx.clock.today?.()}, the purse ${ctx.state.purseLeft()}`);
  say("the city's day: the world clock a day on while the day stands keeps the purse spent and the try used");
}

{
  // THE BESTS saved and vetted
  await run(0.05);
  const s = sec();
  want(Number.isFinite(s.lap) && Number.isFinite(s.two) && s.two > s.lap && race.vet(JSON.parse(JSON.stringify(s))), `the section ${js(s)} is not sound or not vetted`);
  const board = race.state().board;
  want(board[0] === BOARD.title && board.some((l) => l === fill(BOARD.lap, { time: RACE.timeWords(s.lap) })) && board.some((l) => l === fill(BOARD.two, { time: RACE.timeWords(s.two) })), `the board says ${js(board)}`);
  const junk = [null, [], 'x', 5, { lap: -1 }, { lap: 'fast' }, { two: Infinity }, { open: 5 }, { open: { coins: 5 } }, { open: { coins: 5, date: 'today' } }, { open: { coins: 2.5, date: '2027-01-01' } }, { open: { coins: 5, date: '2027-01-01', more: 1 } }, { last: { date: '2027-01-01', place: 6, time: 40 } }, { last: { date: '2027-01-01', place: 2 } }, { more: 1 }, { lap: 4.2 }, { two: 9 }, { last: { date: '2027-01-01', place: 1, time: 3 } }]; // (the last three: under any lap's 10 s, R43 4-5)
  want(junk.every((v) => race.vet(v) === false), `vet accepts junk: ${js(junk.filter((v) => race.vet(v) !== false))}`);
  // the steward tells the times
  mountAt(M.railside);
  const n0 = seen.said.length;
  picks = [3, 4];
  await pressSteward();
  want(said(n0).includes(fill(TALK.timesBoth, { time: RACE.timeWords(s.lap), two: RACE.timeWords(s.two) })), `the steward's times: ${js(said(n0))}`);
  want(race.vet({}) && race.vet({ lap: 21.5, two: 43.1, open: { coins: 5, date: '2027-01-01' }, last: { date: '2027-01-01', place: 2, time: 42.2 } }), 'vet refuses a sound section');
  say('bests: the board\'s lap and two laps saved, vetted, written on the board; vet refuses junk');
}

// ================================================================ CUT SHORT
async function startStakes(date) {
  clockNow = dateAt(date);
  freshDay();
  st.stamina.current = 100;
  mountAt(M.railside);
  picks = [1];
  await pressSteward();
}
async function stepUntil(test, limit = 20) {
  let t = 0;
  while (!test() && t < limit) {
    frameStep(galloping(() => 0));
    t += DT;
    if (stepsRun % 30 === 0) await null;
  }
  await flush();
  return test();
}
const dayUsed = () => ctx.state.dayCount('race', 'stakes', 1).left === 0;
const cleanAfter = (what) => {
  want(!race.busy() && race.state().timers === 0 && !glue.state().held && glue.state().pace === null, `${what}: left busy ${race.busy()}, timers ${race.state().timers}, held ${glue.state().held}, pace ${glue.state().pace}`);
  want(race.state().riders.every((r) => r.mode === 'rest'), `${what}: the riders are not home (${race.state().riders.map((r) => r.mode)})`);
  want(spotOf('steward').off === false, `${what}: the steward's spot is left off`);
};
{
  const paths = [];
  // 1. abortAll in the fade: nothing taken, nothing used
  await startStakes('2027-09-01');
  let c0 = S.getState().coins;
  want(race.state().run?.phase === 'fade', 'the race did not begin with the fade');
  glue.abortAll('travel');
  await run(1.5);
  want(S.getState().coins === c0 && !dayUsed() && sec().open === undefined, `cut in the fade: coins ${c0} → ${S.getState().coins}, day used ${dayUsed()}`);
  cleanAfter('cut in the fade');
  want(glue.state().timers === 0, `cut in the fade: the glue has ${glue.state().timers} timers`);
  paths.push('the fade');
  // 2. abortAll in the count: the fee back, the day used
  await startStakes('2027-09-02');
  c0 = S.getState().coins;
  await stepUntil(() => race.state().run?.phase === 'count');
  want(S.getState().coins === c0 - 5 && sec().open?.coins === 5, `in the count the fee is not taken (${c0} → ${S.getState().coins}, open ${js(sec().open)})`);
  glue.abortAll('travel');
  want(S.getState().coins === c0 && dayUsed() && sec().open === undefined, `cut in the count: coins ${c0} → ${S.getState().coins}, day used ${dayUsed()}, open ${js(sec().open)}`);
  cleanAfter('cut in the count');
  paths.push('the count');
  // 3. abortAll in the race
  await startStakes('2027-09-03');
  c0 = S.getState().coins;
  await stepUntil(() => race.state().run?.phase === 'run' && race.state().run.t > 5);
  const toasts = seen.captions.length;
  glue.abortAll('lock');
  want(S.getState().coins === c0 && dayUsed() && seen.captions.slice(toasts).includes(CALLS.cutStakes), `cut in the race: coins ${c0} → ${S.getState().coins}, said ${js(seen.captions.slice(toasts))}`);
  cleanAfter('cut in the race');
  want(player.riding === steed && steed.rider === player, 'cut in the race: he is out of the saddle (the horse not as she was)');
  paths.push('the race (abortAll)');
  // 4. he gets down mid-race
  await startStakes('2027-09-04');
  c0 = S.getState().coins;
  await stepUntil(() => race.state().run?.phase === 'run' && race.state().run.t > 3);
  player.dismount({ atOnce: true });
  await run(0.1);
  want(S.getState().coins === c0 && dayUsed() && !race.busy(), `got down mid-race: coins ${c0} → ${S.getState().coins}, busy ${race.busy()}`);
  cleanAfter('got down mid-race');
  paths.push('getting down');
  // 5. he leaves the course mid-race (set past its ground: the glue tells 'left')
  await startStakes('2027-09-05');
  c0 = S.getState().coins;
  await stepUntil(() => race.state().run?.phase === 'run' && race.state().run.t > 3);
  ctx.ride.placeAt({ ...toWorld(SITE.x0 - 8, SITE.door.mz), facing: M.gate.facing }); // (out of the gate, 8 past the lot: past the margin)
  await run(0.2);
  want(S.getState().coins === c0 && dayUsed() && !race.busy(), `left the course mid-race: coins ${c0} → ${S.getState().coins}, busy ${race.busy()}`);
  cleanAfter('left the course');
  want(player.paceCap === CITY_TROT && glue.state().onCourse === false, `off the course the trot cap is ${player.paceCap} (onCourse ${glue.state().onCourse})`);
  paths.push('leaving the course');
  // 6. his stamina spent mid-race
  await startStakes('2027-09-06');
  c0 = S.getState().coins;
  await stepUntil(() => race.state().run?.phase === 'run' && race.state().run.t > 3);
  st.stamina.current = 0;
  await run(0.1);
  want(S.getState().coins === c0 && dayUsed() && !race.busy() && race.state().last?.cut === 'spent', `spent mid-race: coins ${c0} → ${S.getState().coins}, last ${js(race.state().last)}`);
  st.stamina.current = 100;
  cleanAfter('spent mid-race');
  paths.push('stamina spent');
  // 7. `race reset` mid-race: cut short (the fee back), and the day's stakes entry struck (the test world's: a new day)
  await startStakes('2027-09-07');
  c0 = S.getState().coins;
  await stepUntil(() => race.state().run?.phase === 'run' && race.state().run.t > 3);
  const purseThen = ctx.state.purseLeft();
  const said7 = race.command(['reset'], (m) => {
    throw new Error(m);
  }, {});
  want(said7 === COMMAND.done.reset && S.getState().coins === c0 && !race.busy() && !dayUsed() && ctx.state.purseLeft() === purseThen && !glue.state().pinned, `race reset mid-race: ${said7}; coins ${c0} → ${S.getState().coins}, busy ${race.busy()}, the day's try used ${dayUsed()}, the purse ${purseThen} → ${ctx.state.purseLeft()}, the clock pinned ${glue.state().pinned}`);
  cleanAfter('race reset');
  paths.push('race reset');
  // 8. the trial cut short: nothing to give back
  clockNow = dateAt('2027-09-08');
  mountAt(M.railside);
  picks = [0];
  await pressSteward();
  await stepUntil(() => race.state().run?.phase === 'run' && race.state().run.t > 2);
  const cap0 = seen.captions.length;
  glue.abortAll('travel');
  want(!race.busy() && seen.captions.slice(cap0).includes(CALLS.cutTrial), `the trial cut short said ${js(seen.captions.slice(cap0))}`);
  cleanAfter('the trial cut');
  paths.push('a trial');
  // 9. a reload with the fee open: a new glue gives it back
  await startStakes('2027-09-09');
  c0 = S.getState().coins;
  await stepUntil(() => race.state().run?.phase === 'run');
  want(sec().open?.coins === 5 && S.getState().coins === c0 - 5, `the fee is not open in the save during the race (${js(sec().open)})`);
  // the page goes: the save as it stood is what the next load reads (the old district's own figures are taken out
  // by its dispose, which cuts the race and gives the fee back — so the save is put back as it stood before that)
  const mid = copy();
  race.dispose();
  st.coins = mid.coins;
  st.martia = mid.martia;
  glue = initMartia(makeGame(false), { table: [ROW] });
  race = glue.districts.race;
  ctx = glue.ctx;
  want(S.getState().coins === c0 && sec().open === undefined && seen.toasts[seen.toasts.length - 1] === CALLS.reload, `after a reload with the fee open: coins ${c0} → ${S.getState().coins}, open ${js(sec().open)}, toast ${seen.toasts[seen.toasts.length - 1]}`);
  // (RULINGS R43, 4-4) a fee open in a section that is bad elsewhere: the fee is vetted on its own and given back
  race.dispose();
  st.coins = c0 - 5;
  st.martia.race = { open: { coins: 5, date: '2027-09-09' }, lap: 'fast' };
  const toasts44 = seen.toasts.length;
  glue = initMartia(makeGame(false), { table: [ROW] });
  race = glue.districts.race;
  ctx = glue.ctx;
  want(S.getState().coins === c0 && sec().open === undefined && !('lap' in sec()) && seen.toasts.slice(toasts44).includes(CALLS.reload), `a bad section with the fee open: coins ${c0 - 5} → ${S.getState().coins}, the section ${js(sec())}, toasts ${js(seen.toasts.slice(toasts44))}`);
  hold();
  await run(0.3);
  paths.push('a reload');
  say(`cut short: ${paths.join(', ')} — the fee back when it was taken, the day's try left used, the keys free, the riders home, no timer`);
}

{
  // ABORT FROM EVERY STATE leaves no timer (idle, the fade, the count, the race, after the finish)
  for (const at of ['idle', 'fade', 'count', 'run']) {
    if (at !== 'idle') {
      await startStakes(`2027-10-1${['fade', 'count', 'run'].indexOf(at)}`);
      await stepUntil(() => race.state().run?.phase === at);
    }
    glue.abortAll('travel');
    await run(0.05);
    want(race.state().timers === 0 && glue.state().timers === 0 && !glue.state().held && !race.busy(), `abort in ${at}: timers ${race.state().timers} / ${glue.state().timers}, held ${glue.state().held}`);
  }
  say('abort from idle, the fade, the count and the race: no timer, the keys free');
}

// ================================================================ THE RIDERS' OWN LAP, BY THE CLOCK, OVER A WEEK
{
  footAt(M.walk);
  hold();
  const begun = [];
  const start = new RealDate(2027, 10, 1, 0, 0, 30);
  for (let h = 0; h < 24 * 7; h++) {
    const at = new RealDate(start.getTime() + h * 3600000);
    clockNow = at;
    const shows0 = race.state().shows;
    await run(0.2);
    if (race.state().shows > shows0) begun.push(at.getHours());
    // within the hour a second look begins none
    clockNow = new RealDate(at.getTime() + 4 * 60000);
    const shows1 = race.state().shows;
    await run(0.1);
    want(race.state().shows === shows1, `at ${todayStr(at)} ${at.getHours()}:04 a second riders' lap began in the same hour`);
    race.abort('test');
    // past the hour's first minutes none
    clockNow = new RealDate(at.getTime() + (NUMBERS.show.minutes + 5) * 60000 + 3600000 * 0);
    void 0;
  }
  const perDay = begun.length / 7;
  const hours = [...new Set(begun)].sort((a, b) => a - b);
  want(perDay === 16 && js(hours) === js([8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23]), `over a week the riders' laps began at ${js(hours)} (${begun.length} in all; 16 a day, 8 to 23)`);
  // late in an hour: none
  clockNow = new RealDate(2027, 10, 9, 10, NUMBERS.show.minutes + 2, 0);
  const s0 = race.state().shows;
  await run(0.2);
  want(race.state().shows === s0, `at 10:${NUMBERS.show.minutes + 2} a riders' lap began`);
  // one ridden through: out to the line, flagged away, a lap, home — never more than NUMBERS.figures (10) shown
  clockNow = new RealDate(2027, 10, 10, 15, 0, 10);
  worstShown = 0;
  await run(0.2);
  want(race.state().show?.phase === 'out', `at 15:00 the riders' lap is ${js(race.state().show)}`);
  const phases = new Set();
  let t = 0;
  while (race.state().show && t < 150) {
    frameStep(null);
    phases.add(race.state().show?.phase);
    t += DT;
    if (stepsRun % 30 === 0) await null;
  }
  want(!race.state().show && ['out', 'wait', 'run'].every((p) => phases.has(p)) && race.state().riders.every((r) => r.mode === 'rest'), `the riders' lap went ${js([...phases])} and ended ${js(race.state().show)} in ${t.toFixed(0)} s, the riders ${race.state().riders.map((r) => r.mode)}`);
  want(worstShown <= NUMBERS.figures, `${worstShown} of the course's people were shown at once`);
  // the watchers (R38) in the small hours, no lap or race on: the stand empty; at half past three, full again
  {
    const keepClock = clockNow;
    clockNow = new RealDate(2027, 10, 10, 3, 30, 0);
    await run(0.2);
    const night = race.state();
    want(!night.show && !night.run && night.watchers.length === 4 && night.watchers.every((w) => !w.shown) && night.shown <= NUMBERS.figures - 4, `at 03:30, no race on, ${night.shown} shown, the watchers ${js(night.watchers.map((w) => w.shown))}`);
    clockNow = new RealDate(2027, 10, 10, 15, 30, 0);
    await run(0.2);
    want(race.state().watchers.every((w) => w.shown && w.seated), `at 15:30 the watchers ${js(race.state().watchers)}`);
    clockNow = keepClock;
  }
  say(`the watchers: none in the stand at 03:30 with no race on, all four seated again at 15:30`);
  say(`the riders' own lap: ${begun.length} over a week (8 to 23, once an hour, within its first ${NUMBERS.show.minutes} minutes), one ridden through in ${t.toFixed(0)} s, never more than ${NUMBERS.figures} shown`);
}

// ================================================================ QUIET: none of the city's own, his whole
{
  race.dispose();
  const hails0 = glue.state().hails;
  void hails0;
  glue = initMartia(makeGame(true), { table: [ROW] });
  race = glue.districts.race;
  ctx = glue.ctx;
  footAt(M.walk);
  clockNow = new RealDate(2027, 11, 1, 9, 0, 30);
  await run(1);
  want(race.state().shows === 0 && race.state().show === null && glue.state().hails === 0, `under quiet the riders' lap began (${race.state().shows}) or a hail was made (${glue.state().hails})`);
  freshDay();
  const r = await rideRace('stakes', { date: '2027-12-01', laneAt: (tt) => (tt < 0.6 ? 0 : NUMBERS.insideLane) });
  want(r.last?.kind === 'stakes' && r.last.place === 1 && race.state().riders.length === 4, `under quiet the stakes begun by E did not run whole: ${js(r.last)}`);
  // the riders ran with him (their modes went past 'grid'), and are home again in a while
  await run(25);
  want(race.state().riders.every((x) => x.mode === 'rest'), `under quiet after the race the riders are ${race.state().riders.map((x) => x.mode)}`);
  say('quiet: no riders\' lap of their own and no hail; the stakes begun by E ran whole with its field');
}

// ================================================================ THE RAILS HOLD HER AT A GALLOP
{
  // She is set on the track at a full gallop, aimed into a rail at about 60° to it, and galloped at it for two
  // seconds by the player's own step and collision, the glue stepped with it (its pace rule: none on the course):
  // her middle is never past the rail's line. The rails are chords INSCRIBED in the circles of railIn / railOut,
  // so a horse held off a chord is held off the circle too.
  const L = raised.layout;
  const north = { x: L.oval.x, z: L.northZ };
  const south = { x: L.oval.x, z: L.southZ };
  // a point at radius r from a bend's centre, at angle th (MAP: 0 east, −π/2 north)
  const polar = (c, r, th) => ({ mx: c.x + r * Math.cos(th), mz: c.z + r * Math.sin(th) });
  // how far she is from the oval's middle in the rails' own measure (the straights: across; the bends: round)
  const radiusOf = (mx, mz) => {
    const a = Math.abs(mz - L.oval.z) <= L.oval.straight / 2 ? 0 : Math.abs(mz - L.oval.z) - L.oval.straight / 2;
    return Math.hypot(a, mx - L.oval.x);
  };
  // a bend's start at angle phi (MAP, from its centre): the race's way there is phi + π/2; into the inner rail at
  // 60° to it is phi + π/2 + π/3, into the outer phi + π/2 − π/3. The straights: north on the home side, south on
  // the far side.
  const into = (phi, side) => phi + Math.PI / 2 + (side === 'in' ? 1 : -1) * (Math.PI / 3);
  const tests = [
    // [name, start, the way she is aimed (MAP, radians from east toward south), inner or outer]
    ['the inner rail, the home straight', { mx: L.homeX + 2.5, mz: L.lineZ - 10 }, -Math.PI / 2 + Math.PI / 3, 'in'],
    ['the inner rail, the north bend', polar(north, 24, -Math.PI * 0.6), into(-Math.PI * 0.6, 'in'), 'in'],
    ['the inner rail, the far straight', { mx: L.oval.x + 24, mz: L.oval.z + 5 }, Math.PI / 2 + Math.PI / 3, 'in'],
    ['the inner rail, the south bend', polar(south, 24, Math.PI * 0.35), into(Math.PI * 0.35, 'in'), 'in'],
    ['the outer rail, the home straight', { mx: L.homeX - 2.5, mz: L.lineZ + 8 }, -Math.PI / 2 - Math.PI / 3, 'out'],
    ['the outer rail, the north bend', polar(north, 29.5, -Math.PI * 0.4), into(-Math.PI * 0.4, 'out'), 'out'],
    ['the outer rail, the far straight (the east fence)', { mx: L.oval.x + 29.5, mz: L.oval.z }, Math.PI / 2 - Math.PI / 3, 'out'],
    ['the outer rail, the south bend', polar(south, 29.5, Math.PI * 0.7), into(Math.PI * 0.7, 'out'), 'out'],
  ];
  const results = [];
  const before = DT;
  for (const dt of [1 / 60, 1 / 30, 1 / 20]) {
    DT = dt;
    for (const [name, at, thMap, side] of tests) {
      const w = toWorld(at.mx, at.mz);
      const aim = toWorld(at.mx + Math.cos(thMap), at.mz + Math.sin(thMap));
      const facing = Math.atan2(aim.x - w.x, aim.z - w.z);
      mountAt({ x: w.x, z: w.z, facing });
      steed.speed = RD.gallop;
      camYaw = facing + Math.PI;
      hold('KeyW', 'ShiftLeft');
      const r0 = radiusOf(at.mx, at.mz);
      let through = false;
      let top = 0;
      let closest = Infinity;
      for (let i = 0; i < Math.round(2 / dt); i++) {
        frameStep(null);
        top = Math.max(top, steed.speed);
        const m = mapOf(steed);
        const r = radiusOf(m.mx, m.mz);
        closest = Math.min(closest, Math.abs(r - (side === 'in' ? L.railIn : L.railOut)));
        if (side === 'in' ? r < L.railIn : r > L.railOut) through = true;
      }
      hold();
      const met = closest < 1.2; // (she did reach the rail: the test aimed her at it)
      want(!through && met && top >= RD.gallop * 0.99, `at 1/${Math.round(1 / dt)} s, ${name}: ${through ? 'she went through' : met ? 'held' : 'she never reached it'} (from ${r0.toFixed(2)}, nearest ${closest.toFixed(2)} off the rail's line, top ${top.toFixed(2)})`);
      results.push(!through && met);
    }
  }
  DT = before;
  await flush();
  say(`rails: ${results.filter(Boolean).length} of ${results.length} gallops into a rail held (inner and outer, both straights and both bends, at 1/60, 1/30 and 1/20)`);
}

// ================================================================ THE TEST WORLD'S ROW, DISPOSE
{
  const row = RACE.COMMANDS[0];
  want(RACE.COMMANDS.length === 1 && row.name === 'race' && row.group === 'Martia' && row.usage === COMMAND.usage && row.about === COMMAND.about, 'the row is not one `race` of the Martia group with usage and about');
  const failWith = (args, game) => {
    try {
      row.run(args, game, {
        fail: (m) => {
          throw new Error(m);
        },
      });
      return null;
    } catch (e) {
      return e.message;
    }
  };
  want(failWith(['go'], { martia: { districts: {} } }) === COMMAND.fail.city, 'the row did not refuse before the city stands');
  const game = { martia: glue, steed: () => steed };
  want(failWith(['fly'], game) === COMMAND.fail.word, 'the row took a word it does not know');
  // race go: from on foot, his horse in the world, he is up and at the line
  footAt(M.walk);
  steed = makeSteed(M.walk.x + 1, M.walk.z, 0);
  const out = row.run(['go'], game, {
    fail: (m) => {
      throw new Error(m);
    },
  });
  const atLine = Math.hypot(steed.x - M.line.x, steed.z - M.line.z);
  want(out === COMMAND.done.go && player.riding === steed && atLine < 0.01 && steed.colliders.every((k) => k.x > 1e5), `race go answered ${out}; in the saddle ${player.riding === steed}, ${atLine.toFixed(2)} from the line, her colliders parked`);
  // race trial: begun from the line
  clockNow = dateAt('2027-12-20');
  const out2 = row.run(['trial'], game, {
    fail: (m) => {
      throw new Error(m);
    },
  });
  want(out2 === COMMAND.done.trial && race.busy(), `race trial answered ${out2}, busy ${race.busy()}`);
  want(failWith(['stakes'], game) === COMMAND.fail.busy, 'race stakes during a trial was not refused as busy');
  glue.abortAll('travel');
  await run(0.1);
  // no horse
  const keep = st.horse;
  delete st.horse;
  player.dismount({ atOnce: true });
  want(failWith(['go'], game) === COMMAND.fail.horse, 'race go with no horse was not refused');
  st.horse = keep;
  // dispose: the district's meshes out of ctx.city.live
  await run(0.1);
  const mine0 = city.live.children.length;
  race.dispose();
  const mine1 = city.live.children.length;
  want(mine0 - mine1 >= NUMBERS.figures && !city.live.children.some((o) => o.name === 'martia-race-board' || /townfolk:rider/.test(o.name) || /^martia-race-tier-/.test(o.name)), `dispose took ${mine0 - mine1} things out of ctx.city.live`);
  say('the row `race`: go (up and at the line), trial, busy, an unknown word, no horse, no city; dispose clean');
}

// ================================================================ E PRESSED QUICKLY NEVER BUYS (RULINGS R43, review 4-2)
{
  const priced = seen.said.filter((x) => x.replies?.some((r) => Number.isFinite(r.price)));
  const loose = priced.filter((x) => !x.deliberate);
  want(priced.length > 0 && loose.length === 0, `of ${priced.length} talks with a priced reply ${loose.length} were not deliberate: ${js(loose.slice(0, 2))}`);
  say(`deliberate: all ${priced.length} talks with a priced reply passed deliberate (no reply lit by default)`);
}

// ================================================================ THE END
const secs = ((performance.now() - T0) / 1000).toFixed(1);
if (faults.length) {
  for (const f of faults) console.log(`FAULT: ${f}`);
  console.log(`${faults.length} faults of ${checks} checks (${secs} s, ${stepsRun} steps)`);
  process.exit(1);
}
console.log(`all good: ${checks} checks — the racecourse built, reached, railed; the trial and the stakes ridden by the real player; places, fee, purse, cut short, the riders' lap by the clock, quiet (${secs} s, ${stepsRun} steps)`);
