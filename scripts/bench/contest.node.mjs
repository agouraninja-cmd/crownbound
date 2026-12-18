// THE ARTIFICERS' SQUARE, PROVED IN PLAIN NODE (a dev tool, not the game). Owner: SQUARE (the square builder).
//   node scripts/bench/contest.node.mjs        one `all good: …` line at the end, or the faults and exit 1
// It builds the whole world as main.js does, loads the REAL city (world.martia.load()), makes the glue
// (src/martia/martia.js initMartia) with a fake game whose save functions are state.js's OWN (as main.js hands them:
// spendCoins, addCoins, commitMartia, hasMet, meet, getState) and proves the site `square` and the district `contest`:
//   · THE CLOCK (contestClock.js, pure) over a week: a contest in every slot from 10:00 to 22:45 and none outside it
//     (every minute of the week, and to the second at each slot's edges); the three purposes every day; the same
//     date and slot give the same purpose, entrants, endings, scores and winner (asked twice, and of a second copy of
//     the module); every contest is 150–210 s long and names as winner the one with the highest total; all nine
//     inventions and both endings of each are met in the week; every beat's line, every board line through checkLine;
//   · THE SITE, built on its own: every solid thing inside the square's keep or exactly an artificer stall's pitch;
//     none on a crowd lane; ≤ 110 colliders; everything written on its ground; the spots (district 'contest', kinds the
//     kit knows, labels through checkLine), the places contest.js builds at; furnish() writes nothing; one draw;
//   · IN THE REAL CITY: the city holds the site's colliders and spots; after furnishAll() and a minute of stepping every
//     spot of city.sites.square is one of city.spots; the stage, the judges' bench, the benches, the board, the plinth
//     and the furnaces stop a walking man; every seat's stand point and every spot's point is clear, and the front of
//     every stall; on foot (martia-node.mjs's own flood from outside the South Gate) every spot is reached;
//   · THE TALKS, every one walked to every end (each line through checkLine, each reply ≤ 60 letters, every talk with a
//     free reply): both pitches of every stall, “And the catch?” and “Not now.”; the curio stall's every branch; the
//     songbird bought ONCE for 180 coins (nothing else in the save moves, field by field; stored, and refused after),
//     greyed short of coins; the judges (first meeting, entries “when the guild has its new rules written”, who they
//     are; busy during a contest); the notice board read to the end and put down; the watch spot; a bench seats him;
//   · BY THE CLOCK, stepped in game time: a contest begins at its slot, lasts 173 s (150–210), every beat captioned in
//     order, the winner named with the highest total, the bell rung; the judges, its three makers and its watchers
//     shown (a seat a watcher sits in refuses him; no spot of the city is ever switched off); leaving in the middle (abort 'left') changes nothing of it, no
//     caption while he is away, and coming back he sees it to its end;
//   · QUIET: no contest begins by the clock over a slot, the people stand at their posts; a hand start runs whole;
//   · PEOPLE: never more than 8 shown, walking through the square between contests and during one; a hidden
//     inventor's stall still answers E (he is shown at once);
//   · abort from every state; vet; the test world's row `contest`; dispose; the sacred rule's grep over the four files.
// The clock of the save is held at 2026-12-07 13:00 (as martia-node.mjs holds it); the city's clock is the fake
// game's, set by hand.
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

const faults = [];
let checks = 0;
const want = (ok, what) => {
  checks++;
  if (!ok) faults.push(what);
  return !!ok;
};
const say = (...a) => console.log(...a);
const js = (v) => JSON.stringify(v);

const THREE = await import('three');
const { buildWorld } = await import('../../src/scene/world.js');
const { toWorld, toMap } = await import('../../src/scene/realm.js');
const LAND = await import('../../src/scene/martiaLand.js');
const { PLAN, stallRect } = await import('../../src/scene/martia/plan.js');
const { createKit, SPOT_KINDS } = await import('../../src/scene/martia/citykit.js');
const { buildSquare } = await import('../../src/scene/martia/sites/square.js');
const { solidAt } = await import('../../src/combat/bump.js');
const { reaches } = await import('../../src/scene/floors.js');
const { checkLine, stringsIn } = await import('./martia-words.mjs');
const S = await import('../../src/state/state.js');
const { SAVE_KEY } = await import('../../src/proving/proving.js');
const { DATA } = await import('../../src/martia/data/contest.js');
const CLOCK = await import('../../src/martia/contestClock.js');
const CLOCK2 = await import('../../src/martia/contestClock.js?second-copy');
const CONTEST = await import('../../src/martia/contest.js');
const { DISTRICT_TABLE, initMartia } = await import('../../src/martia/martia.js');
const HOURS = await import('../../src/martia/data/hours.js');
const PEOPLE = await import('./martia-people.mjs');

const { SITES, LANES } = PLAN;
const SQ = SITES.artificersSquare;
const KEEP = SQ.keep;
const PITCHES = PLAN.STALLS.filter((s) => s.kind === 'artificer');
const inR = (r, x, z, pad = 0) => x >= r.x0 - pad && x <= r.x1 + pad && z >= r.z0 - pad && z <= r.z1 + pad;
const map = (p) => {
  const m = toMap(p.x, p.z);
  return { mx: m.x, mz: m.z };
};
const OUT = { n: [0, -1], s: [0, 1], e: [1, 0], w: [-1, 0] };
const SFX = new Set([...readFileSync(path.join(ROOT, 'src/ui/audio.js'), 'utf8').matchAll(/^ {2}([a-zA-Z]+): /gm)].map((m) => m[1]));

// ================================================================ THE DATA
{
  want(DATA.judges.length === 3 && new Set(DATA.judges.map((j) => j.id)).size === 3, 'there are not three judges');
  const inv = Object.entries(DATA.inventions);
  want(inv.length === 9, `${inv.length} inventions, not 9`);
  for (const p of CLOCK.PURPOSES) want(inv.filter(([, v]) => v.purpose === p).length === 3, `the purpose ${p} has not three inventions`);
  for (const [id, v] of inv) {
    want(v.name && v.maker?.name && v.intro && v.wind && v.act && v.works && v.misfire && v.worksSay && v.misfireSay && v.thanks, `the invention ${id} lacks a line`);
    want(SFX.has(v.sound?.works) && SFX.has(v.sound?.misfire), `the invention ${id}'s sounds ${js(v.sound)} are not the game's (src/ui/audio.js sfx)`);
  }
  want(js(Object.keys(DATA.stalls).sort()) === js(PITCHES.map((s) => s.id).sort()), `data/contest.js's stalls ${Object.keys(DATA.stalls)} are not the plan's artificer pitches ${PITCHES.map((s) => s.id)}`);
  const pitched = Object.values(DATA.stalls).flatMap((r) => r.pitches);
  want(pitched.length === 15 && new Set(pitched.map(p => p.id)).size === 15, 'expected 15 distinct inventions for sale');
  for (const p of pitched) {
    want(p.pitch.includes(p.name) && p.flaw && p.bye && p.use && p.result && SFX.has(p.sound), `incomplete pitch or missing effect: ${p.id}`);
    want(Number.isInteger(p.price) && p.price > 0, `${p.id} has no price`);
  }
  want(Object.values(DATA.stalls).filter((r) => r.curio).length === 1 && DATA.stalls[DATA.curio.stall]?.curio, 'the curio stall is not one, and DATA.curio.stall');
  want(DATA.curio.price === 180, `the songbird costs ${DATA.curio.price}, not 180`);
  want(DATA.figures.max === 10, `the square's figure ceiling is ${DATA.figures.max}, not 10 (RULINGS R22, raised by R38)`);
  want(DATA.purposes.weapon.call === 'Today: build the best long-ranged weapon!' && DATA.purposes.cyberware.call === 'Today: build the best piece of cyberware!' && DATA.purposes.robot.call === 'Today: build the best combat robot!', `the purposes are not in the owner's words: ${js(Object.values(DATA.purposes).map((p) => p.call))}`);
  want(/when the guild has its new rules written/.test(DATA.judgesTalk.enterNo), `the judges' answer on entering: “${DATA.judgesTalk.enterNo}”`);
  want(/not for sale yet/i.test(DATA.curio.compass) && /not for sale yet/i.test(DATA.curio.spyglass), 'the compass and the spyglass are not shown “not for sale yet”');
  let read = 0;
  for (const s of stringsIn(DATA)) {
    const filled = s.replace(/\{([a-z0-9]+)\}/gi, (m, k) => ({ time: '2:15 PM', title: 'the best combat robot', name: 'Sir Clank', maker: 'Mags Ironside', n: 'Nine' })[k] ?? 'Nine');
    const f = checkLine(filled, { max: s === DATA.command.usage || s === DATA.command.about ? 200 : 118 });
    read++;
    want(f.length === 0, `data/contest.js: “${s}”: ${f.join('; ')}`);
  }
  for (const r of Object.values(DATA.replies)) want(checkLine(r, { max: 60 }).length === 0, `the reply “${r}” is over 60 letters or faulted`);
  for (const r of [DATA.curio.buy, DATA.curio.compassAsk, DATA.curio.spyglassAsk, DATA.curio.newAsk]) want(checkLine(r, { max: 60 }).length === 0, `the reply “${r}”`);
  say(`data: ${inv.length} inventions, ${DATA.judges.length} judges, ${Object.keys(DATA.stalls).length} stalls, ${pitched.length} pitches, ${read} strings through checkLine`);
}

// ================================================================ THE CLOCK, OVER A WEEK
{
  const { SLOTS, LENGTH, contestAt, nextContest, program, purposeOf, boardLines, dayKey, slotStart } = CLOCK;
  want(SLOTS === 52 && LENGTH >= 150 && LENGTH <= 210, `SLOTS ${SLOTS} (52: 10:00 to 22:45), LENGTH ${LENGTH} (150–210 s)`);
  const seenEnd = new Set();
  const lines = new Set();
  let contests = 0;
  let minutesOn = 0;
  for (let day = 0; day < 7; day++) {
    const base = new RealDate(2026, 5, 1 + day);
    const dk = dayKey(base);
    // every minute of the day, at its 30th second: a contest iff in the first three minutes of a slot
    for (let m = 0; m < 1440; m++) {
      const at = contestAt(new RealDate(2026, 5, 1 + day, Math.floor(m / 60), m % 60, 30));
      const slot = (m - 600) / 15;
      const inSlot = m >= 600 && m < 600 + 15 * SLOTS && (m - 600) % 15 <= 2;
      if (at) minutesOn++;
      if (!want(!!at === inSlot, `${dk} ${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}:30: contest ${at ? 'ON' : 'off'}`)) break;
      if (at) want(at.slot === Math.floor(slot) && at.day === dk && at.since === 30 + 60 * ((m - 600) % 15), `${dk} minute ${m}: slot ${at.slot}, since ${at.since}`);
    }
    // the slots, to the second at their edges; the purposes; the programs
    const purposes = new Set();
    for (let s = 0; s < SLOTS; s++) {
      const start = slotStart(base, s);
      const t = start.getTime();
      want(start.getHours() * 60 + start.getMinutes() === 600 + 15 * s, `slot ${s} begins at ${start.toTimeString()}`);
      want(!contestAt(new RealDate(t - 1)) && contestAt(new RealDate(t))?.slot === s && contestAt(new RealDate(t + LENGTH * 1000 - 1))?.slot === s && !contestAt(new RealDate(t + LENGTH * 1000)), `${dk} slot ${s}: not exactly [start, start + ${LENGTH} s)`);
      const p = program(dk, s);
      const again = program(dk, s);
      const other = CLOCK2.program(dk, s);
      want(js(p) === js(again) && js(p) === js(other), `${dk} slot ${s}: the program is not the same asked twice, or of a second copy of the module`);
      want(p.purpose === purposeOf(dk, s) && p.purpose === contestAt(new RealDate(t + 5000)).purpose, `${dk} slot ${s}: the program's purpose is not the slot's`);
      purposes.add(p.purpose);
      contests++;
      want(p.length === LENGTH && p.length >= 150 && p.length <= 210, `${dk} slot ${s}: ${p.length} s long`);
      const theirs = Object.entries(DATA.inventions).filter(([, v]) => v.purpose === p.purpose).map(([id]) => id).sort();
      want(js(p.entrants.map((e) => e.id).sort()) === js(theirs), `${dk} slot ${s}: the entrants ${p.entrants.map((e) => e.id)} are not the ${p.purpose}'s three`);
      for (const e of p.entrants) seenEnd.add(`${e.id}:${e.works ? 'works' : 'misfires'}`);
      // the scores: 1–10, summed; the winner the one highest total, alone
      want(p.scores.length === 3 && p.scores.every((r) => r.length === 3 && r.every((n) => Number.isInteger(n) && n >= 1 && n <= 10)), `${dk} slot ${s}: the scores ${js(p.scores)}`);
      want(js(p.totals) === js(p.scores.map((r) => r.reduce((a, b) => a + b, 0))), `${dk} slot ${s}: the totals ${js(p.totals)} are not the sums`);
      const top = Math.max(...p.totals);
      want(p.totals[p.winner] === top && p.totals.filter((x) => x === top).length === 1, `${dk} slot ${s}: the winner ${p.winner} of ${js(p.totals)} is not the one highest`);
      // the beats: in order, inside the contest, each line through checkLine
      want(p.beats.every((b, i) => i === 0 || b.t >= p.beats[i - 1].t) && p.beats.at(-1).t < p.length && p.beats[0].t === 0, `${dk} slot ${s}: the beats are out of order or past the end`);
      want(p.beats[0].cue === 'bell' && p.beats[1].cue === 'purpose' && p.beats[1].text === DATA.purposes[p.purpose].call, `${dk} slot ${s}: it does not open with the bell and the purpose`);
      const cues = p.beats.map((b) => b.cue);
      want(['intro', 'wind', 'act', 'outcome', 'react'].every((c) => cues.filter((x) => x === c).length === 3) && cues.filter((c) => c === 'score').length === 9 && cues.includes('totals') && cues.includes('winner'), `${dk} slot ${s}: the beats are ${cues.join(' ')}`);
      const win = p.beats.find((b) => b.cue === 'winner');
      want(win.line.includes(DATA.inventions[p.entrants[p.winner].id].name), `${dk} slot ${s}: the winner's line “${win.line}” does not name ${DATA.inventions[p.entrants[p.winner].id].name}`);
      want(p.beats.filter((b) => b.cue === 'score').every((b) => /^[A-Z]/.test(b.text) && DATA.judges.some((j) => j.id === b.by)), `${dk} slot ${s}: a score beat is not a judge's`);
      want(p.beats.every((b) => b.hold >= 1.5), `${dk} slot ${s}: a beat is held under 1.5 s`);
      for (const b of p.beats) lines.add(b.line);
    }
    want(purposes.size === 3, `${dk}: the purposes of the day are ${[...purposes]}`);
    // the next contest, through the day
    for (let m = 0; m < 1440; m += 7) {
      const at = new RealDate(2026, 5, 1 + day, Math.floor(m / 60), m % 60, 10);
      const n = nextContest(at);
      const gap = n.start.getTime() - at.getTime();
      const late = m >= 600 + 15 * (SLOTS - 1);
      want(gap > 0 && (late || m < 600 ? n.slot === 0 : gap <= 15 * 60000), `${dk} ${m}: the next contest ${n.slot} is ${gap / 60000} minutes away`);
      want(late === n.tomorrow, `${dk} ${m}: tomorrow ${n.tomorrow}`);
    }
    // the board every quarter hour (and a minute in)
    for (let m = 0; m < 1440; m += 15) {
      for (const dm of [0, 1]) {
        const at = new RealDate(2026, 5, 1 + day, Math.floor((m + dm) / 60), (m + dm) % 60, 5);
        const b = boardLines(at);
        for (const l of b) lines.add(l);
        const on = contestAt(at);
        want(b[0] === DATA.board.title && b.length === (on ? 4 : 3) && (!on || b[2] === DATA.board.now.replace('{title}', DATA.purposes[on.purpose].title)), `${dk} ${m + dm}: the board says ${js(b)}`);
      }
    }
  }
  const all = Object.keys(DATA.inventions).flatMap((id) => [`${id}:works`, `${id}:misfires`]);
  want(all.every((k) => seenEnd.has(k)), `over the week the endings ${all.filter((k) => !seenEnd.has(k))} never came`);
  for (const l of lines) want(checkLine(l).length === 0 && !/[{}]/.test(l), `a contest's line “${l}”: ${checkLine(l)}`);
  want(minutesOn === 7 * SLOTS * 3, `${minutesOn} minutes of the week sampled on (${7 * SLOTS * 3})`);
  say(`the clock: ${contests} contests in the week, one in each slot 10:00–22:45 and none outside, three purposes a day, all ${all.length} endings met, ${lines.size} distinct lines through checkLine`);
}

// ================================================================ THE SITE, BUILT ON ITS OWN (its kit's stores)
const kit = createKit({ root: new THREE.Group(), live: new THREE.Group(), siteId: 'square' });
const built = buildSquare(kit, PLAN);
const store = kit.store;
const L = built.layout;
{
  want(store.colliders.length <= 110, `the site has ${store.colliders.length} colliders (110 at most)`);
  // (the kit turns every rect by the city's own turn into the WORLD: on the map none is turned)
  const turn = store.colliders.find((c) => c.cos !== undefined);
  want(store.colliders.every((c) => c.r !== undefined || (Math.abs(c.cos - turn.cos) < 1e-9 && Math.abs(c.sin - turn.sin) < 1e-9)), 'the site wrote a collider turned on the map (it writes none: the map is square)');
  const TURNED = (c) => {
    const m = toMap(c.x, c.z);
    if (c.r !== undefined) return { kind: 'circle', mx: m.x, mz: m.z, r: c.r, x0: m.x - c.r, x1: m.x + c.r, z0: m.z - c.r, z1: m.z + c.r };
    return { kind: 'rect', mx: m.x, mz: m.z, x0: m.x - c.halfX, x1: m.x + c.halfX, z0: m.z - c.halfZ, z1: m.z + c.halfZ };
  };
  const cs = store.colliders.map(TURNED);
  const near = (a, b) => Math.abs(a - b) < 1e-6;
  let atPitch = 0;
  for (const c of cs) {
    if (PITCHES.map(stallRect).some((r) => near(r.x0, c.x0) && near(r.x1, c.x1) && near(r.z0, c.z0) && near(r.z1, c.z1))) {
      atPitch++;
      continue;
    }
    want(KEEP.some((k) => c.x0 >= k.x0 - 1e-6 && c.x1 <= k.x1 + 1e-6 && c.z0 >= k.z0 - 1e-6 && c.z1 <= k.z1 + 1e-6), `a solid thing of the site at map (${c.mx.toFixed(2)}, ${c.mz.toFixed(2)}) is neither a stall pitch nor inside the keep`);
  }
  want(atPitch === PITCHES.length, `${atPitch} stall colliders lie exactly on the ${PITCHES.length} artificer pitches`);
  // no collider on a crowd lane's band
  const distTo = (c, x, z) => (c.kind === 'circle' ? Math.hypot(x - c.mx, z - c.mz) - c.r : Math.hypot(Math.max(0, c.x0 - x, x - c.x1), Math.max(0, c.z0 - z, z - c.z1)));
  const onLane = [];
  for (const l of LANES) {
    const len = Math.hypot(l.bx - l.ax, l.bz - l.az);
    const n = Math.max(1, Math.ceil(len / 0.2));
    for (const c of cs) {
      for (let i = 0; i <= n; i++) {
        const x = l.ax + ((l.bx - l.ax) * i) / n;
        const z = l.az + ((l.bz - l.az) * i) / n;
        if (distTo(c, x, z) < l.half) {
          onLane.push(`${l.id} at (${x.toFixed(1)}, ${z.toFixed(1)})`);
          break;
        }
      }
    }
  }
  want(onLane.length === 0, `colliders of the site lie on crowd lanes: ${onLane.slice(0, 4).join('; ')}`);
  // everything the site wrote lies on its ground
  const off = [...cs.map((c) => [c.mx, c.mz]), ...store.spots.map((s) => [map(s).mx, map(s).mz]), ...Object.values(store.marks).map((m) => [map(m).mx, map(m).mz])].filter(([x, z]) => !inR(SQ, x, z));
  want(off.length === 0, `the site writes outside its ground: ${off.slice(0, 3).map((p) => `(${p.map((v) => v.toFixed(1))})`).join(' ')}`);
  // the spots
  const ids = store.spots.map((s) => s.id);
  want(store.spots.every((s) => s.district === 'contest' && SPOT_KINDS.includes(s.kind)), 'a spot of the site does not name the district contest, or a kind the kit knows');
  want(new Set(ids).size === ids.length && !ids.includes('board'), 'two spots share an id, or one is `board`');
  want(PITCHES.every((s) => store.spots.find((p) => p.id === s.id)?.kind === (DATA.stalls[s.id].curio ? 'buy' : 'talk')), 'a stall has no spot of its kind (talk; the curio stall: buy)');
  want(['judges', 'contest-board', 'contest-watch'].every((id) => ids.includes(id)), `the spots are ${ids}`);
  const seats = store.spots.filter((s) => s.kind === 'sit');
  want(seats.length === 18 && seats.every((s) => s.seat && Number.isFinite(s.seat.x) && s.seat.stand), `${seats.length} seats (18, each with its seat and stand point)`);
  for (const s of store.spots) want(checkLine(s.label).length === 0, `the spot ${s.id}'s label “${s.label}”: ${checkLine(s.label)}`);
  // the places contest.js builds at
  const P = store.places;
  want(P.stage && Number.isFinite(P.stage.x) && P.stage.top === 1.0 && P.stage.halfU && P.stage.halfV, `places.stage ${js(P.stage)}`);
  want(Array.isArray(P.judges) && P.judges.length === 3 && P.judges.every((j, i) => j.id === DATA.judges[i].id), 'places.judges is not the three chairs, in DATA.judges order');
  want(Array.isArray(P.slates) && P.slates.length === 3 && P.slates.every((s) => s.y1 > s.y0 && s.half > 0), 'places.slates is not three slates');
  want(P.board && P.board.w > 0 && P.board.h > 0 && Number.isFinite(P.board.y), `places.board ${js(P.board)}`);
  want(Array.isArray(P.stalls) && P.stalls.length === 8 && Array.isArray(P.inventors) && P.inventors.length === 8, 'places.stalls / inventors are not 8');
  for (const h of P.inventors) {
    const s = PITCHES.find((x) => x.id === h.id);
    const m = map(h);
    want(s && inR(stallRect(s), m.mx, m.mz), `the inventor of ${h.id} stands outside his stall`);
  }
  want(Array.isArray(P.watchSeats) && P.watchSeats.length >= DATA.figures.watchers && P.watchSeats.every((w) => store.spots.find((s) => s.id === w.id)?.kind === 'sit'), 'places.watchSeats are not seat spots');
  want(store.marks.stage && store.marks.board, 'the marks stage and board are missing');
  // furnish() makes meshes only
  const counts = () => js([store.colliders.length, store.spots.length, store.rooms.length, store.sightBoxes.length, Object.keys(store.marks).length, Object.keys(store.places).length, store.doorways.length]);
  const before = counts();
  built.furnish();
  built.setNight(1);
  built.setNight(0);
  want(counts() === before, 'furnish() / setNight() wrote to the kit');
  let tris = 0;
  let draws = 0;
  let sprites = 0;
  kit.group.traverse((o) => {
    if (o.isMesh) {
      draws++;
      tris += o.geometry.attributes.position.count / 3;
    }
    if (o.isSprite) sprites++;
    if (o.isLight) want(false, `the site made a light: ${o.type}`);
  });
  want(draws === 1, `the site draws ${draws} meshes (1: all it built, in one)`);
  say(`site: ${store.colliders.length} colliders (${atPitch} stall pitches, ${store.colliders.length - atPitch} in the keep), ${store.spots.length} spots, ${store.sightBoxes.length} sight box; ${draws} mesh, ${tris} triangles, ${sprites} glow sprites`);
}

// ================================================================ THE WORLD AND THE REAL CITY
S.loadState();
const scene = new THREE.Scene();
const nowWorld = new Date();
const world = buildWorld(scene, () => nowWorld, () => nowWorld, { village: 'in', flaxwife: 'in', clerkwife: 'in', farmer: 'in' });
const city = await world.martia.load();
const site = city.sites.square;
want(!!site, 'the real city has no site square');
{
  const key = (c) => (c.r !== undefined ? `c${c.x.toFixed(4)},${c.z.toFixed(4)},${c.r}` : `r${c.x.toFixed(4)},${c.z.toFixed(4)},${c.halfX.toFixed(4)},${c.halfZ.toFixed(4)}`);
  const all = new Set(city.colliders.map(key));
  want(store.colliders.every((c) => all.has(key(c))), 'the city does not hold every collider the site wrote');
  want(site.spots.length === store.spots.length, `the city's site has ${site.spots.length} spots, the site wrote ${store.spots.length}`);
}

const man = world.colliders.filter((c) => reaches(c, 0));
const CELL = 4;
const buckets = new Map();
for (const c of man) {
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
    (buckets.get(k) ?? buckets.set(k, []).get(k)).push(c);
  }
}
const nearC = (x, z) => buckets.get(`${Math.floor(x / CELL)},${Math.floor(z / CELL)}`) ?? [];
const solidW = (x, z, pad) => solidAt(nearC(x, z), x, z, pad);
const solidM = (mx, mz, pad) => {
  const w = toWorld(mx, mz);
  return solidW(w.x, w.z, pad);
};

// the solid things stop a walking man; every seat's stand point, every spot's point and every stall's front is clear
{
  const things = [['the stage', L.stage], ['the judges’ bench', { mx: L.bench.mx - 0.7, mz: L.bench.mz }], ['the notice board', L.board], ['the plinth', L.statue], ...L.benches.map((b, i) => [`bench ${i}`, b]), ...L.furnaces.flatMap((f, i) => [[`furnace ${i}`, f], [`workbench ${i}`, f.benchAt]]), ...PITCHES.map((s) => [s.id, s])];
  for (const [what, at] of things) want(solidM(at.mx, at.mz, 0.35), `a walking man passes through ${what} at map (${at.mx}, ${at.mz})`);
  for (const sp of site.spots) {
    want(!solidW(sp.x, sp.z, 0.35), `the spot ${sp.id}'s own point is inside something solid`);
    if (sp.seat) want(solidW(sp.seat.x, sp.seat.z, 0.1) && !solidW(sp.seat.stand.x, sp.seat.stand.z, 0.35), `the seat ${sp.id}: its seat is not solid, or its stand point is not clear`);
  }
  for (const s of PITCHES) want(!solidM(s.mx + OUT[s.face][0] * (s.d / 2 + 0.5), s.mz + OUT[s.face][1] * (s.d / 2 + 0.5), 0.35), `the front of the stall ${s.id} is blocked`);
}

// ---------------------------------------------------------------- ON FOOT: the flood from outside the South Gate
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
  const N = nx * nz;
  const free = new Int8Array(N).fill(-1);
  const isFree = (i, j) => {
    const k = j * nx + i;
    if (free[k] < 0) {
      const [x, z] = at(i, j);
      free[k] = solidM(x, z, 0.35) ? 0 : 1;
    }
    return free[k] === 1;
  };
  const reached = new Uint8Array(N);
  const queue = new Int32Array(N);
  let head = 0;
  let tail = 0;
  const [si, sj] = cell(GATES.south.x, CITY.z1 + 3);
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
  const reachedAt = (x, z, r = 0.6) => {
    const [ci, cj] = cell(x, z);
    const n = Math.ceil(r / step);
    for (let i = ci - n; i <= ci + n; i++) for (let j = cj - n; j <= cj + n; j++) if (i >= 0 && j >= 0 && i < nx && j < nz && reached[j * nx + i]) return true;
    return false;
  };
  const missed = site.spots.filter((sp) => {
    const m = map(sp);
    return !reachedAt(m.mx, m.mz, Math.min(0.6, sp.radius));
  });
  want(missed.length === 0, `on foot from the South Gate the flood does not reach the spots ${missed.map((s) => s.id).join(', ')}`);
  say(`on foot: every one of the ${site.spots.length} spots reached from outside the South Gate`);
}

// ================================================================ THE GLUE, WITH A FAKE GAME AND THE REAL SAVE FUNCTIONS
const save = S.getState();
const seen = { toasts: [], added: [], said: [], captions: [], sfx: [], talkTo: [] };
let stepT = 0; // seconds stepped (the bench's own count)
const player = {
  pos: { x: 0, y: 0, z: 0 },
  riding: null,
  hp: 10,
  maxHp: 10,
  onHpChange: () => {},
  peaceful: true,
  paceCap: null,
  mode: 'walk',
  facing: 0,
  sitAtDesk() {
    this.mode = 'desk';
    return true;
  },
  leaveDesk() {
    this.mode = 'walk';
  },
  groundAt: () => 0,
  setEnabled() {},
  faceToward() {},
};
let picks = [];
const pricedTalks = []; // every talk with a priced reply, and whether it was deliberate (RULINGS R43, review 4-2)
let clockNow = new RealDate(2026, 5, 3, 13, 0, 0);
const runTalk = async (script) => {
  const box = {
    say: async (who, text, o = {}) => {
      const replies = o.replies ?? null;
      seen.said.push({ who, text, replies: replies ? replies.map((r) => (typeof r === 'string' ? { text: r } : r)) : null });
      if (replies?.some((r) => r && typeof r === 'object' && Number.isFinite(r.price))) pricedTalks.push({ text, deliberate: o.deliberate === true }); // (R43 4-2)
      if (!replies) return undefined;
      let i = picks.length ? picks.shift() : replies.findIndex((r) => !(r && typeof r === 'object' && r.off));
      if (replies[i] && typeof replies[i] === 'object' && replies[i].off) {
        faults.push(`the fake picked a reply that is off: “${replies[i].text}”`);
        i = replies.length - 1;
      }
      return i;
    },
    pause: async () => {},
    wait: async (who, p) => p,
    left: () => false,
  };
  await script(box);
  return true;
};
const sfx = new Proxy({}, { get: (_, k) => (typeof k === 'string' ? (...a) => seen.sfx.push({ k, a, t: stepT }) : undefined) });
function makeGame(quiet) {
  return {
    scene,
    world,
    player,
    camera: new THREE.PerspectiveCamera(60, 1.6, 0.1, 900),
    orbitCam: {},
    quiet,
    toast: (t) => seen.toasts.push(t),
    caption: (text, seconds) => seen.captions.push({ text, seconds, t: stepT }),
    runTalk,
    talkTo: async (npc, script) => (seen.talkTo.push(npc), script()),
    talking: () => false,
    sfx,
    foes: {},
    arts: {},
    ascent: {},
    hour: () => clockNow.getHours(),
    clock: () => clockNow,
    facts: () => ({ name: '', doneToday: [] }),
    openPanel: () => {},
    addCommands: (rows) => seen.added.push(...rows),
    state: { spendCoins: S.spendCoins, addCoins: S.addCoins, commit: S.commitMartia, hasMet: S.hasMet, meet: S.meet, getState: S.getState },
  };
}
const ROW = DISTRICT_TABLE.find((r) => r.id === 'contest');
want(ROW && ROW.site === 'square' && ROW.create === CONTEST.createContest && ROW.commands === CONTEST.COMMANDS, 'martia.js DISTRICT_TABLE has not the row { contest, square, createContest, COMMANDS }');
const glue = initMartia(makeGame(false), { table: [ROW] });
const d = glue.districts.contest;
want(!!d, 'the glue did not make the district contest');
want(seen.added.length === 1 && seen.added[0].name === 'contest' && seen.added[0].group === 'Martia' && seen.added[0].usage && seen.added[0].about, `the test world was handed ${seen.added.map((r) => r.name)} (one row: contest)`);
const ctx = glue.ctx;
const setAt = (mx, mz) => {
  const w = toWorld(mx, mz);
  player.pos.x = w.x;
  player.pos.z = w.z;
};
const stepFor = (seconds, dt = 1 / 30, each = null) => {
  const n = Math.round(seconds / dt);
  for (let i = 0; i < n; i++) {
    glue.update(dt);
    stepT += dt;
    if (each?.(i) === false) return i;
  }
  return n;
};
const settle = async () => {
  for (let i = 0; i < 30; i++) await new Promise((r) => setImmediate(r));
};
const spot = (id) => site.spots.find((s) => s.id === id);
const STAGE = map(site.marks.stage); // the aisle before the stage
const FAR = { mx: 0, mz: -100 }; // on the Strip, far from the square
const shownNow = () => d.figures().filter((f) => f.shown).length;

{
  setAt(STAGE.mx, STAGE.mz);
  city.furnishAll();
  stepFor(60, 1 / 10);
  want(site.spots.every((s) => city.spots.includes(s)), 'after furnishAll and a minute of stepping a spot of the square is not one of city.spots');
  const mine = city.live.children.filter((o) => o.name.startsWith('martia-contest-')).map((o) => o.name);
  want(mine.includes('martia-contest-live') && mine.includes('martia-contest-board'), `the district's meshes in ctx.city.live are ${mine}`);
  want(d.state().board.split('|')[0] === DATA.board.title, `the notice board says ${d.state().board}`);
  want(d.vet({}) === true && d.vet({ songbird: '2026-06-03' }) === true, 'vet refuses {} or a songbird');
  want([null, [], 'x', 5, { songbird: 5 }, { songbird: 'yesterday' }, { coins: 3 }, { songbird: '2026-06-03', more: 1 }].every((v) => d.vet(v) === false), 'vet accepts junk');
  want(d.interact({ id: 'none', kind: 'talk', district: 'contest' }) === false && d.interact(null) === false && d.interact({ ...spot('judges') }) === false, 'interact answers true for a spot that is none of its own');
}

// ================================================================ THE TALKS AND THE MONEY
const lines = [];
const sayLog = () => {
  const out = seen.said.splice(0);
  lines.push(...out);
  return out;
};
const snapshot = () => JSON.parse(JSON.stringify(save));
function sameBut(before, after, allowed, what) {
  const diffs = [];
  const walk = (a, b, p) => {
    if (allowed.includes(p)) return;
    if (a && b && typeof a === 'object' && typeof b === 'object') {
      for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) walk(a[k], b[k], p ? `${p}.${k}` : k);
    } else if (js(a) !== js(b)) diffs.push(p);
  };
  walk(before, after, '');
  want(diffs.length === 0, `${what}: the save changed beyond ${allowed.join(', ')}: ${diffs.slice(0, 6).join(', ')}`);
}
async function press(id, choose = []) {
  picks = [...choose];
  const handled = glue.interact({ spot: spot(id) });
  await settle();
  return { handled, said: sayLog() };
}
{
  clockNow = new RealDate(2026, 5, 3, 13, 5, 0); // between contests
  setAt(STAGE.mx, STAGE.mz);
  stepFor(2);
  want(!d.state().running, 'at 13:05 a contest is running');
  // every stall but the curio stall: both pitches, “And the catch?” to the end, and “Not now.”
  for (const s of PITCHES.filter((x) => !DATA.stalls[x.id].curio)) {
    const row = DATA.stalls[s.id];
    const heard = new Set();
    save.coins = 50;
    const b = snapshot();
    for (let k = 0; k < row.pitches.length * 2; k++) {
      const r = await press(s.id, [0, 0]);
      const p = row.pitches.find((x) => x.pitch === r.said[0]?.text);
      want(r.handled === true && p && r.said[1]?.text === p.flaw && r.said[2]?.text === p.bye && r.said.length === 3, `${s.id}: the pitch walked to its end said ${js(r.said.map((l) => l.text))}`);
      want(r.said[0].who === row.name && r.said[0].replies[1].price === p.price && r.said[1].replies[1].price === p.price, `${s.id}: price before or after hearing the catch`);
      if (p) heard.add(p.pitch);
    }
    want(heard.size === row.pitches.length, `${s.id}: ${heard.size} of his ${row.pitches.length} pitches heard in ${row.pitches.length * 2} asks`);
    const r = await press(s.id, [3]);
    want(r.said.length === 2 && r.said[1].text === DATA.notNowBye, `${s.id}: “Not now.” said ${js(r.said.map((l) => l.text))}`);
    sameBut(b, snapshot(), [], `${s.id}: pitches`);
  }
  // the curio stall: every branch; the songbird greyed short of coins; bought once; refused after
  {
    const C = DATA.curio;
    const id = C.stall;
    const row = DATA.stalls[id];
    want(!save.martia?.contest?.songbird, 'the save begins with a songbird');
    // (the district join, R37) the bird AT HOME: main.js's own homeGoods() and its 'martia' listener (read out of
    // main.js) laid on state.js's own onChange and this very world, so the purchase below must set it on the
    // hovel's shelf through the real commit; hidden before, on the shelf clear of the pot, the other goods untouched
    {
      const mainSrc = readFileSync(path.join(path.dirname(fileURLToPath(import.meta.url)), '../../src/main.js'), 'utf8');
      const goodsSrc = /function homeGoods\(\) \{[\s\S]*?\n\}/.exec(mainSrc)?.[0];
      const heardSrc = /onChange\(\(reason\) => \{\n  if \(reason === 'martia'\) world\.applyHomeUpgrades\(homeGoods\(\)\);\n\}\);/.exec(mainSrc)?.[0];
      want(!!goodsSrc && !!heardSrc && /world\.setRackWeapons\(looks\);\n  world\.applyHomeUpgrades\(homeGoods\(\)\);\n\}/.test(mainSrc), 'main.js does not show the home goods (homeGoods) in applyPurchases or on the reason martia');
      // …and the lark as he comes into the hovel while he owns the bird (main.js step(), its own lines): never as
      // he wakes inside, never without the bird, once each time he comes in
      const tuneSrc = /\n  const inHovel = insideHovel\(\);\n  if \(inHovel && !wasInHovel && getState\(\)\.martia\?\.contest\?\.songbird\) sfx\.stageTune\('lark', 0\.45\);\n  wasInHovel = inHovel;\n/.exec(mainSrc)?.[0];
      want(!!tuneSrc && /\nlet wasInHovel = true;[^\n]*\nfunction insideHovel\(\) \{/.test(mainSrc), 'main.js does not sing the songbird in at the hovel door');
      for (const [has, want2] of [[false, 0], [true, 2]]) {
        const sung = [];
        const fake = { martia: has ? { contest: { songbird: '2026-06-03' } } : {} };
        let inside = true;
        const step = new Function('insideHovel', 'getState', 'sfx', `let wasInHovel = true; return () => {${tuneSrc ?? ''}};`)(() => inside, () => fake, { stageTune: (n, v) => sung.push([n, v]) });
        for (const at of [true, true, false, false, true, true, false, true, true]) {
          inside = at;
          step();
        }
        want(sung.length === want2 && sung.every(([n, v]) => n === 'lark' && v === 0.45), `the songbird's tune at the door (bird ${has}): ${js(sung)}`);
      }
      if (goodsSrc && heardSrc) new Function('getState', 'world', 'onChange', `${goodsSrc}\n${heardSrc}`)(S.getState, world, S.onChange);
      const bird = world.homeUpgrades.songbird;
      want(bird?.isObject3D && bird.visible === false && bird.children.length > 0, `the hovel has no hidden songbird among its goods (${Object.keys(world.homeUpgrades)})`);
      // on the pot shelf (structures.js's own numbers, read from its source): the stand's foot on its top and within
      // its ends, the whole bird ≥ 0.02 clear of the westmost pot's widest (every point of the bird, baked or not,
      // in the hovel's own frame: the bird's Group stands at its origin)
      const src = readFileSync(path.join(path.dirname(fileURLToPath(import.meta.url)), '../../src/scene/structures.js'), 'utf8');
      const shelfSrc = src.slice(src.indexOf('// pot shelf on the -z wall'));
      const shelf = /add\(box\(([\d.]+), ([\d.]+), [\d.]+\), WOOD_PALE, \{ x: (-?[\d.]+), y: ([\d.]+), z: -1\.18 \}\);/.exec(shelfSrc);
      const pot = /add\(cyl\(([\d.]+), ([\d.]+), [\d.]+, 7\), CLAY, \{ x: (-?[\d.]+),/.exec(shelfSrc);
      const pts = [new THREE.Vector3(Infinity, -Infinity, 0)]; // (no bird: a point that fails both checks below)
      bird?.updateMatrix();
      for (const m of bird?.children ?? []) {
        m.updateMatrix();
        const a = m.geometry.attributes.position;
        const v = new THREE.Vector3();
        for (let i = 0; i < a.count; i++) pts.push(v.fromBufferAttribute(a, i).applyMatrix4(m.matrix).applyMatrix4(bird.matrix).clone());
      }
      if (bird) pts.shift();
      const lowY = Math.min(...pts.map((q) => q.y));
      const foot = pts.filter((q) => q.y < lowY + 0.001);
      const top = shelf ? +shelf[4] + +shelf[2] / 2 : NaN;
      const ends = shelf ? [+shelf[3] - +shelf[1] / 2, +shelf[3] + +shelf[1] / 2] : [NaN, NaN];
      const potWest = pot ? +pot[3] - Math.max(+pot[1], +pot[2]) : NaN;
      const footX = [Math.min(...foot.map((q) => q.x)), Math.max(...foot.map((q) => q.x))];
      const maxX = Math.max(...pts.map((q) => q.x));
      want(Math.abs(lowY - top) < 0.002 && footX[0] >= ends[0] - 1e-9 && footX[1] <= ends[1], `the songbird's stand is not on the shelf (y ${lowY.toFixed(3)} on ${top}; x ${footX.map((x) => x.toFixed(3))} in ${ends})`);
      want(maxX <= potWest - 0.02, `the songbird reaches x ${maxX.toFixed(3)}, within 0.02 of the pot at ${potWest}`);
      want(bird?.parent && bird.parent === world.homeUpgrades.rug.parent, 'the songbird is not in the hovel with the other goods');
    }
    save.coins = 100;
    let b = snapshot();
    let r = await press(id, [1]);
    want(r.said[0].text === C.greet && r.said[0].replies[0].text === C.buy && r.said[0].replies[0].price === 180 && r.said[0].replies[0].off === true, `short of coins, the songbird is not greyed: ${js(r.said[0])}`);
    want(r.said[1]?.text === C.compass, `the compass: ${js(r.said[1])}`);
    r = await press(id, [2]);
    want(r.said[1]?.text === C.spyglass, `the spyglass: ${js(r.said[1])}`);
    r = await press(id, [3, 0]);
    want(row.pitches.some((p) => p.pitch === r.said[1]?.text) && r.said.length === 4, `the curio stall's pitch: ${js(r.said.map((l) => l.text))}`);
    r = await press(id, [3, 2]);
    want(r.said.at(-1)?.text === DATA.notNowBye, `the curio stall's pitch put off: ${js(r.said.map((l) => l.text))}`);
    r = await press(id, [4]);
    want(r.said[1]?.text === C.bye && r.said[0].replies.some((x) => !x.price), `“Not now.” at the curio stall: ${js(r.said.map((l) => l.text))}`);
    sameBut(b, snapshot(), [], 'the curio stall, looked at');
    // bought: 180 coins, the songbird in the section, nothing else
    save.coins = 500;
    b = snapshot();
    seen.toasts.length = 0;
    seen.sfx.length = 0;
    r = await press(id, [0]);
    const day = CLOCK.dayKey(clockNow);
    want(save.coins === 320 && save.martia?.contest?.songbird === day, `the songbird bought: ${save.coins} coins, section ${js(save.martia?.contest)}`);
    // (R37) …and it stands on the hovel's shelf now (the commit's 'martia', heard by main.js's own listener), the
    // chapwoman's goods as the save says
    {
      const up = world.homeUpgrades;
      want(up.songbird?.visible === true && ['rug', 'trophy', 'bolster', 'cloth'].every((k) => up[k].visible === save.shop.owned.includes(k)), `after the sale the hovel shows ${js(Object.fromEntries(Object.entries(up).map(([k, o]) => [k, o.visible])))}`);
    }
    want(js(save.martia.contest) === js({ songbird: day }), `the section after the bird: ${js(save.martia.contest)}`);
    const allowed = ['coins', !b.martia ? 'martia' : !b.martia.contest ? 'martia.contest' : 'martia.contest.songbird'];
    sameBut(b, snapshot(), allowed, 'the songbird');
    want(r.said[1]?.text === C.sold && seen.toasts.includes(C.soldToast) && seen.sfx.some((s) => s.k === 'stageTune' && s.a[0] === 'lark'), `the sale's line, toast or song: ${js(r.said.map((l) => l.text))} ${js(seen.toasts)}`);
    const stored = JSON.parse(globalThis.localStorage.getItem(SAVE_KEY) || 'null');
    want(stored?.coins === 320 && stored?.martia?.contest?.songbird === day, `the stored save after the bird: ${js({ coins: stored?.coins, contest: stored?.martia?.contest })}`);
    // refused a second time: no buy reply at all; nothing moves
    b = snapshot();
    r = await press(id, [0]);
    want(r.said[0].text === C.greetOwned && r.said[0].replies.every((x) => x.text !== C.buy && !x.price) && r.said[1]?.text === C.compass, `owning the bird, the stall offers ${js(r.said[0].replies)}`);
    sameBut(b, snapshot(), [], 'the songbird, owned');
    want(d.state().songbird === true, 'the district does not know the songbird is his');
  }
  // Tilda's rooster is still available after buying her songbird. Each other maker can switch
  // items during a pitch as well as alternate what they show each time the player returns.
  {
    const day = CLOCK.dayKey(clockNow);
    const bought = new Set();
    for (const [id, { pitches, curio }] of Object.entries(DATA.stalls)) {
      const greeting = curio ? [2] : [];
      const opening = greeting.length;
      save.coins = 0;
      const short = snapshot();
      for (let n = 0; n < pitches.length; n++) {
        const r = await press(id, [...greeting, 0, 0]);
        const pitch = r.said[opening];
        want(pitch.replies[1].off && r.said[opening + 1].replies[1].off, `${id}: cannot afford ${pitch.text}`);
      }
      if (!curio) {
        const r = await press(id, [2, 3]);
        want(r.said[0].text !== r.said[1].text && r.said[1].replies[1].off, `${id}: a different invention on request`);
      }
      sameBut(short, snapshot(), [], `${id}: no money`);
      save.coins = pitches.reduce((total, p) => total + p.price, 0);
      for (let n = 0; n < pitches.length; n++) {
        const before = snapshot();
        const r = await press(id, [...greeting, ...(n ? [0, 1] : [1])]);
        const pitch = r.said[opening];
        const item = pitches.find(p => p.pitch === pitch.text);
        want(!bought.has(item.id) && pitch.replies[1].text.includes(item.name) && !pitch.replies[1].off, `${id}: exact offer`);
        bought.add(item.id);
        want(r.said.at(-1).text === DATA.sale.sold && save.coins === before.coins - item.price, `${id}: sale of ${item.name}`);
        sameBut(before, snapshot(), ['coins', 'martia.contest.' + item.id], `${id}: purchase`);
        const stored = JSON.parse(globalThis.localStorage.getItem(SAVE_KEY));
        want(stored.coins === save.coins && stored.martia.contest[item.id] === day && d.vet(stored.martia.contest), `${id}: persists with coin balance`);
      }
      want(save.coins === 0, `${id}: last coin spent`);
      save.coins = 200;
      const before = snapshot();
      for (let n = 0; n < pitches.length; n++) {
        const r = await press(id, [...greeting, 1]);
        const pitch = r.said[opening];
        const item = pitches.find(p => p.pitch === pitch.text);
        want(!pitch.replies[1].price && r.said.at(-1).text === item.result && seen.sfx.at(-1).k === item.sound, `${id}: free repeat use of ${item.name}`);
      }
      sameBut(before, snapshot(), [], `${id}: no repeat sales`);
    }
    want(bought.size === 15 && d.state().inventions.length === 15 && d.state().songbird, 'all pitched inventions and the bird can be owned together');
  }
  // Read the saved items back at home. Every illustrated switch starts its own moving part
  // and uses the matching sound and words. Only the purchased inventions get a switch.
  {
    const { showInventions } = await import('../../src/ui/inventions.js');
    const items = Object.values(DATA.stalls).flatMap(r => r.pitches);
    const place = {
      querySelectorAll() {
        return [...this.innerHTML.matchAll(/data-try="(\w+)"/g)].map(([, id]) => {
          const status = {};
          let moved = false;
          const row = { querySelector: () => status, querySelectorAll: () => [{ beginElement() { moved = true; } }] };
          return {
            dataset: { try: id },
            closest: () => row,
            addEventListener(event, use) {
              const item = items.find(p => p.id === id);
              use();
              want(event === 'click' && moved && status.textContent === item.result && seen.sfx.at(-1).k === item.sound, `chest action: ${id}`);
            },
          };
        });
      },
    };
    const stored = JSON.parse(globalThis.localStorage.getItem(SAVE_KEY));
    showInventions(place, stored.martia.contest, sfx);
    want(!place.innerHTML.includes('undefined') && items.every(item => place.innerHTML.includes(`data-try="${item.id}"`)), 'the chest contains all the saved inventions');
    showInventions(place, { rover: '2026-06-03' }, sfx);
    want(place.innerHTML.includes('Brass Rover') && place.innerHTML.match(/data-try=/g)?.length === 1, 'the chest contains only owned inventions');
  }
  // the judges: the first meeting, entering, who they are, nothing
  {
    const J = DATA.judgesTalk;
    const head = DATA.judges[0];
    if (save.met) delete save.met[`martia:contest-${head.id}`];
    const b = snapshot();
    let r = await press('judges', [0]);
    want(r.said[0]?.who === head.name && /Next|next/.test(r.said[0].text) && !/[{}]/.test(r.said[0].text) && r.said[0].text.includes(CLOCK.timeWords(CLOCK.nextContest(clockNow).slot)), `the judges' first line: ${js(r.said[0])}`);
    want(S.hasMet(`martia:contest-${head.id}`), 'the head judge did not meet him');
    want(r.said[1]?.text === J.enterNo && r.said[2]?.text === J.enterMore, `entering: ${js(r.said.map((l) => l.text))}`);
    sameBut(b, snapshot(), ['met'], 'the judges, met');
    r = await press('judges', [1]);
    want(r.said[0]?.text === J.greet.replace('{time}', CLOCK.timeWords(CLOCK.nextContest(clockNow).slot)).replace('{title}', DATA.purposes[CLOCK.nextContest(clockNow).purpose].title) && r.said[1]?.text === J.who, `the judges again: ${js(r.said.map((l) => l.text))}`);
    r = await press('judges', [2]);
    want(r.said.length === 1, `“Not now.” to the judges: ${js(r.said.map((l) => l.text))}`);
    // (the checker's) every line that names the next contest, at EVERY time it can name, the longest of them
    // "10 AM tomorrow" (asked after the day's last contest): within the words rule each time
    const times = [...Array(CLOCK.SLOTS).keys()].map((s) => CLOCK.timeWords(s)).concat([`${CLOCK.timeWords(0)} tomorrow`]);
    let named = 0;
    for (const time of times) {
      for (const p of Object.values(DATA.purposes)) {
        for (const tpl of [J.first, J.greet, DATA.watch.next, DATA.watch.on]) {
          const l = tpl.replace('{time}', time).replace('{title}', p.title);
          named++;
          want(checkLine(l).length === 0, `a line naming the next contest: “${l}”: ${checkLine(l).join('; ')}`);
        }
      }
    }
    clockNow = new RealDate(2026, 5, 3, 22, 50, 0); // after the last: the next is tomorrow's first
    stepFor(1);
    if (save.met) delete save.met[`martia:contest-${head.id}`];
    r = await press('judges', [2]);
    want(r.said[0]?.text.includes('10 AM tomorrow') && checkLine(r.said[0].text).length === 0, `the judges' first line after the last contest: ${js(r.said[0]?.text)} ${checkLine(r.said[0]?.text ?? '')}`);
    want(named === times.length * 3 * 4, 'the lines naming the next contest were not all tried');
    clockNow = new RealDate(2026, 5, 3, 13, 5, 0);
    stepFor(1);
  }
  // the board: read to the end, and put down after the first
  {
    const b = CLOCK.boardLines(clockNow);
    let r = await press('contest-board', b.map(() => 0));
    want(js(r.said.map((l) => l.text)) === js(b) && r.said.at(-1).replies.length === 1, `the board read: ${js(r.said.map((l) => l.text))}`);
    r = await press('contest-board', [1]);
    want(r.said.length === 1, '“Done.” did not put the board down');
  }
  // the watch spot: what comes next
  {
    seen.toasts.length = 0;
    const r = await press('contest-watch');
    const n = CLOCK.nextContest(clockNow);
    want(r.handled && seen.toasts.length === 1 && seen.toasts[0].includes(DATA.purposes[n.purpose].title), `the watch spot toasted ${js(seen.toasts)}`);
    for (const t of seen.toasts) want(checkLine(t).length === 0, `the toast “${t}”: ${checkLine(t)}`);
  }
  // a bench: he sits on its own seat; cut short, he is up
  {
    const sp = spot('seat-1w1');
    glue.interact({ spot: sp });
    want(ctx.seated() === sp.seat && player.mode === 'desk', 'E at a seat did not sit him on its own seat');
    // (the checker's) sat — his body where the seat is, as player.js eases it there — E offers no seat of the
    // benches (his own is 0.66 off, beyond its spot's reach), and E at his own seat says nothing
    {
      const was = { x: player.pos.x, z: player.pos.z };
      player.pos.x = sp.seat.x;
      player.pos.z = sp.seat.z;
      const a = glue.nearest();
      want(!a || a.spot.kind !== 'sit', `sat on ${sp.id}, E offers the seat ${a?.id}`);
      seen.toasts.length = 0;
      want(d.interact(sp) === true && seen.toasts.length === 0 && ctx.seated() === sp.seat, `E at his own seat while on it: ${js(seen.toasts)}`);
      player.pos.x = was.x;
      player.pos.z = was.z;
    }
    d.abort('left');
    want(ctx.seated() === null && player.mode === 'walk', 'abort() left him seated');
    glue.interact({ spot: sp });
    player.mode = 'walk';
    glue.update(0.05);
    want(ctx.seated() === null, 'the glue did not stand him up');
  }
  // every line said: the words rule; every reply ≤ 60 letters; every talk with a free reply
  for (const l of lines) {
    want(checkLine(l.text).length === 0 && !/[{}]/.test(l.text), `a line said: “${l.text}”: ${checkLine(l.text).join('; ')}`);
    for (const r of l.replies ?? []) want(checkLine(r.text, { max: 60 }).length === 0, `a reply “${r.text}”: ${checkLine(r.text, { max: 60 })}`);
    if (l.replies) want(l.replies.some((r) => !r.price), `a line with no free reply: “${l.text}”`);
  }
  say(`talks: ${lines.length} lines walked (7 stalls' pitches to both ends; the curio stall's every branch and the songbird, once; the judges; the board; the watch spot; a bench)`);
}

// ================================================================ BY THE CLOCK: a contest stepped in game time
let maxDrawn = 0;
{
  const slot = 17; // 14:15
  const start = CLOCK.slotStart(new RealDate(2026, 5, 3), slot);
  const prog = CLOCK.program(CLOCK.dayKey(start), slot);
  clockNow = new RealDate(start.getTime() - 5000);
  setAt(STAGE.mx, STAGE.mz);
  seen.captions.length = 0;
  seen.sfx.length = 0;
  const w0 = d.state().wholes;
  let began = null;
  let ended = null;
  let most = 0;
  let duringOk = true;
  const seatsTakenSeen = new Set();
  let spotsOff = 0;
  let tried = null;
  const makerAt = [];
  const looked = new Set();
  const T = DATA.timing;
  const base = stepT;
  stepFor(200, 1 / 30, () => {
    const st = d.state();
    if (st.running && began === null) began = stepT;
    if (!st.running && began !== null && ended === null) ended = stepT;
    most = Math.max(most, st.shown);
    maxDrawn = Math.max(maxDrawn, st.drawn);
    if (st.drawnOver) duringOk = false;
    for (const s of st.seatsTaken) seatsTakenSeen.add(s);
    spotsOff = Math.max(spotsOff, st.spotsOff.length, site.spots.filter((x) => x.off).length);
    // E at a seat a watcher sits in: refused with a toast, he is not sat (tried once, mid-contest)
    if (st.running && st.t > 60 && !tried && st.seatsTaken.length) {
      const sp = spot(st.seatsTaken[0]);
      const toasts = seen.toasts.length;
      const handled = glue.interact({ spot: sp });
      tried = { handled, seated: ctx.seated(), toast: seen.toasts.slice(toasts) };
    }
    if (st.running) {
      for (let i = 0; i < 3; i++) {
        const tt = st.t - (T.firstBlock + i * T.block);
        if (tt >= 15 && !looked.has(i)) {
          looked.add(i);
          const f = d.figures().find((x) => x.id === `maker-${prog.entrants[i].id}`);
          makerAt.push({ i, f });
        }
      }
      if (st.t > 20 && st.t < 150) {
        const figs = d.figures().filter((f) => f.shown);
        const ids = new Set(figs.map((f) => f.id));
        const wanted = [...DATA.judges.map((j) => `judge-${j.id}`), ...prog.entrants.map((e) => `maker-${e.id}`)];
        if (!wanted.every((id) => ids.has(id)) || figs.filter((f) => f.kind === 'watcher').length !== DATA.figures.watchers) duringOk = false;
      }
    }
    return ended === null;
  });
  stepFor(2);
  const st = d.state();
  want(began !== null && began - base > 4.9 && began - base < 5.2, `the contest by the clock began ${(began - base).toFixed(2)} s after 14:14:55 (5 wanted)`);
  const length = ended - began;
  want(ended !== null && length >= 150 && length <= 210 && Math.abs(length - prog.length) < 0.2, `the contest stepped in game time lasted ${length?.toFixed(2)} s (${prog.length}; 150–210)`);
  want(st.wholes === w0 + 1 && st.last?.whole === true && st.last.key === `${prog.day}:${slot}` && st.last.how === 'clock', `the contest did not end whole: ${js(st.last)}`);
  want(st.last.fired === prog.beats.length, `${st.last.fired} beats fired of ${prog.beats.length}`);
  const capt = seen.captions.map((c) => c.text);
  want(js(capt) === js(prog.beats.map((b) => b.line)), `the captions were not the program's lines in order: ${capt.length} of ${prog.beats.length}; first ${js(capt.slice(0, 3))}`);
  const win = seen.captions.find((c) => c.text === prog.beats.find((b) => b.cue === 'winner').line);
  want(win && win.text.includes(DATA.inventions[prog.entrants[prog.winner].id].name), `the winner was not named: ${win?.text}`);
  want(prog.totals[prog.winner] === Math.max(...prog.totals), `the winner's total ${prog.totals[prog.winner]} is not the highest of ${prog.totals}`);
  for (const c of seen.captions) want(checkLine(c.text).length === 0 && c.seconds >= 1.5, `a caption “${c.text}” (${c.seconds} s): ${checkLine(c.text)}`);
  const bell = seen.sfx.filter((s) => s.k === 'stageBell');
  want(bell.length === 1 && Math.abs(bell[0].t - began) < 0.1, `the bell rang ${bell.length} times (once, at the start)`);
  want(seen.sfx.some((s) => s.k === 'applause') && seen.sfx.some((s) => s.k === 'fanfare'), 'no applause and fanfare for the winner');
  want(seen.sfx.every((s) => SFX.has(s.k)), `a sound that is not the game's: ${[...new Set(seen.sfx.map((s) => s.k).filter((k) => !SFX.has(k)))]}`);
  want(most <= DATA.figures.max, `${most} of the square's figures shown at once`);
  want(duringOk, 'during the contest the judges, its three makers or its watchers (DATA.figures.watchers) were not all shown, or the writer ran over');
  want(seatsTakenSeen.size === DATA.figures.watchers && st.seatsTaken.length === 0 && spotsOff === 0, `the watchers' seats ${[...seatsTakenSeen]}; after it ${st.seatsTaken}; spots off ${spotsOff}`);
  want(tried?.handled === true && tried.seated === null && js(tried.toast) === js([DATA.benchTaken]), `E at a watcher's seat: ${js(tried)}`);
  // each maker at his place on the stage while he shows (15 s into his block)
  const P = site.places.stage;
  for (const { i, f } of makerAt) {
    const u = (f.x - P.x) * Math.sin(P.facing) + (f.z - P.z) * Math.cos(P.facing);
    const v = (f.x - P.x) * Math.cos(P.facing) - (f.z - P.z) * Math.sin(P.facing);
    want(f.shown && Math.abs(u - 0.6) < 0.35 && Math.abs(v + 3.5) < 0.35, `the maker of ${prog.entrants[i].id} stands at stage (u ${u.toFixed(2)}, v ${v.toFixed(2)}) 15 s into his show (0.6, −3.5)`);
  }
  want(makerAt.length === 3, `${makerAt.length} makers looked at`);
  want(maxDrawn > 100 && maxDrawn < 4000, `the stage's writer drew at most ${maxDrawn} vertices (some, under 4000)`);
  // once over: the clock's contest is not begun again in the same slot, the makers hidden
  stepFor(5);
  want(!d.state().running && d.figures().filter((f) => f.kind === 'maker').every((f) => !f.shown), 'after the contest it began again, or a maker is still shown');
  say(`by the clock: slot ${slot} (${prog.purpose}) began on time, lasted ${length.toFixed(2)} s stepped, ${capt.length} captions in order, winner ${prog.entrants[prog.winner].id} (${prog.totals}); at most ${most} shown; ${maxDrawn} vertices drawn at most`);
}

// leaving in the middle (abort 'left'), and coming back
{
  const slot = 18; // 14:30
  const start = CLOCK.slotStart(new RealDate(2026, 5, 3), slot);
  const prog = CLOCK.program(CLOCK.dayKey(start), slot);
  clockNow = new RealDate(start.getTime() - 2000);
  setAt(STAGE.mx, STAGE.mz);
  stepFor(62);
  const mid = d.state();
  want(mid.running && mid.t > 55 && mid.t < 62, `the second contest by the clock: ${js({ running: mid.running, t: mid.t })}`);
  const aborts = [];
  const realAbort = d.abort;
  d.abort = (why) => (aborts.push(why), realAbort(why));
  const c0 = seen.captions.length;
  setAt(FAR.mx, FAR.mz);
  stepFor(40);
  const away = d.state();
  want(aborts.includes('left'), `walking off the square the district was told ${js(aborts)}`);
  want(away.running && away.t > mid.t + 39, `walking off the square stopped the contest: ${js({ running: away.running, t: away.t })}`);
  want(seen.captions.length === c0, `${seen.captions.length - c0} captions while he was away`);
  want(away.shown === 0, `${away.shown} figures shown while he was away`);
  setAt(STAGE.mx, STAGE.mz);
  let end = null;
  stepFor(120, 1 / 30, () => {
    if (!d.state().running) {
      end = d.state().last;
      return false;
    }
    return true;
  });
  want(seen.captions.length > c0 + 3, `coming back he heard ${seen.captions.length - c0} captions`);
  want(end?.whole === true && end.key === `${prog.day}:${slot}`, `the contest he came back to did not end whole: ${js(end)}`);
  d.abort = realAbort;
  stepFor(2);
  say(`come and go: left at ${mid.t.toFixed(1)} s, no caption while away, the contest ran on; back, ${seen.captions.length - c0} captions to its end`);
}

// ================================================================ THE HOUR (RULINGS R38): no line said out of its hours
{
  const unplaced = PEOPLE.hourFaults(DATA, 'contest');
  want(unplaced.length === 0, `the square's lines that know the hour: ${unplaced.slice(0, 3).join(' · ')}`);
  // every contest of a month, every beat's words at the hour of the clock they are said (contestClock.program)
  const out = [];
  let beats = 0;
  let gatedSaid = 0;
  for (let day = 0; day < 31; day++) {
    const date = new RealDate(2026, 6, 1 + day);
    for (let slot = 0; slot < 52; slot++) {
      const start = CLOCK.slotStart(date, slot);
      const prog = CLOCK.program(CLOCK.dayKey(start), slot);
      for (const b of prog.beats) {
        beats++;
        const hr = new RealDate(start.getTime() + b.t * 1000).getHours();
        if (HOURS.HOURS.has(b.text)) gatedSaid++;
        if (!HOURS.fitsHour(b.text, hr)) out.push(`${CLOCK.dayKey(start)} slot ${slot} at ${hr}: “${b.text}”`);
      }
    }
  }
  // the talks at every hour of a day (at :07, between contests): each inventor's pitch to its end, the judges, the board
  let talks = 0;
  for (const h of PEOPLE.DAY) {
    clockNow = new RealDate(2026, 5, 3, h, 7, 0);
    setAt(STAGE.mx, STAGE.mz);
    stepFor(1);
    for (const s of PITCHES) {
      const r = await press(s.id, DATA.stalls[s.id].curio ? [] : [0, 0]);
      talks++;
      for (const t of PEOPLE.outOfHours(r.said.map((l) => l.text), h)) out.push(`${h}:07 at ${s.id}: “${t}”`);
    }
    for (const [id, pick] of [['judges', [1]], ['contest-board', []]]) {
      const r = await press(id, pick);
      talks++;
      for (const t of PEOPLE.outOfHours(r.said.map((l) => l.text), h)) out.push(`${h}:07, ${id}: “${t}”`);
    }
  }
  want(out.length === 0, `a line said out of its hours: ${out.slice(0, 4).join(' · ')}`);
  want(beats > 31 * 52 * 10 && gatedSaid > 0 && talks >= 24 * 9, `the sweep: ${beats} beats (${gatedSaid} of them gated lines), ${talks} talks`);
  clockNow = new RealDate(2026, 5, 3, 13, 5, 0);
  stepFor(1);
  say(`the hour: ${beats} beats of every contest of a month at the hour each is said (${gatedSaid} of them lines that know the hour), and ${talks} talks over a whole day (each hour at :07): none out of its hours`);
}

// ================================================================ PEOPLE: never more than 8 shown; a hidden inventor answers
{
  clockNow = new RealDate(2026, 5, 3, 15, 5, 0); // between contests
  stepFor(1);
  const sq = SQ;
  const path = [[(sq.x0 + sq.x1) / 2, sq.z1 + 4], [(sq.x0 + sq.x1) / 2, sq.z1 - 3], [sq.x0 + 3, sq.z1 - 3], [sq.x0 + 3, sq.z0 + 3], [sq.x1 - 3, sq.z0 + 3], [sq.x1 - 3, sq.z1 - 3], [STAGE.mx, STAGE.mz]];
  const walk = () => {
    let most = 0;
    let over = null;
    setAt(...path[0]);
    for (let i = 1; i < path.length; i++) {
      const [ax, az] = path[i - 1];
      const [bx, bz] = path[i];
      const n = Math.ceil(Math.hypot(bx - ax, bz - az) / (4.2 / 30));
      for (let k = 1; k <= n; k++) {
        setAt(ax + ((bx - ax) * k) / n, az + ((bz - az) * k) / n);
        glue.update(1 / 30);
        stepT += 1 / 30;
        const s = shownNow();
        most = Math.max(most, s);
        if (s > DATA.figures.max && !over) over = `${s} at map (${(ax + ((bx - ax) * k) / n).toFixed(1)}, ${(az + ((bz - az) * k) / n).toFixed(1)})`;
      }
    }
    return { most, over };
  };
  const between = walk();
  want(!between.over && between.most === DATA.figures.max, `between contests, walking the square: at most ${between.most} shown (${DATA.figures.max}) ${between.over ?? ''}`);
  // the people at their posts: the judges sat at their bench, the inventors in their stalls
  stepFor(3);
  for (const f of d.figures().filter((x) => x.shown && (x.kind === 'judge' || x.kind === 'inventor'))) {
    const at = f.kind === 'judge' ? site.places.judges.find((j) => `judge-${j.id}` === f.id) : site.places.inventors.find((s) => s.id === f.id);
    want(at && Math.hypot(f.x - at.x, f.z - at.z) < 0.5 && (f.kind !== 'judge' || f.seated), `${f.id} is not at his post: ${js(f)}`);
  }
  // during a contest (by hand)
  want(d.start(30) === true && d.state().how === 'hand', 'start(30) did not begin a contest by hand');
  stepFor(25);
  const during = walk();
  want(!during.over && during.most === DATA.figures.max, `during a contest, walking the square: at most ${during.most} shown (${DATA.figures.max}) ${during.over ?? ''}`);
  // a hidden inventor's stall answers E: he is shown at once, within the ceiling
  setAt(STAGE.mx, STAGE.mz);
  stepFor(2);
  const hidden = d.figures().find((f) => f.kind === 'inventor' && !f.shown);
  want(!!hidden, 'during the contest every inventor is shown');
  if (hidden) {
    picks = [1];
    glue.interact({ spot: spot(hidden.id) });
    const now = d.figures().find((f) => f.id === hidden.id);
    want(now.shown === true && shownNow() <= DATA.figures.max, `E at the hidden ${hidden.id}: shown ${now.shown}, ${shownNow()} shown`);
    await settle();
    sayLog();
  }
  // the judges are busy while it runs; the watch spot says what is on
  seen.toasts.length = 0;
  await press('judges');
  await press('contest-watch');
  want(seen.toasts[0] === DATA.judgesTalk.busy && seen.toasts[1]?.includes(DATA.purposes[d.state().purpose].title), `during a contest the judges and the watch spot toasted ${js(seen.toasts)}`);
  for (const t of seen.toasts) want(checkLine(t).length === 0, `the toast “${t}”`);
  d.abort('travel');
  want(!d.state().running && d.state().last.how === 'hand' && !d.state().last.whole, 'abort(travel) did not cut the contest begun by hand');
  stepFor(2);
  say(`people: at most ${between.most} shown walking between contests, ${during.most} during one; the judges and inventors at their posts; a hidden inventor shown for E`);
}

// ================================================================ THE INVENTIONS ON THE STAGE: all nine, both endings
// Contests begun by hand (the day set by the clock at 9:00, before the first) that between them show every invention
// working and misfiring; at every step the stage's mesh is sound: every vertex a number, on the stage or by it (the
// slates by the judges' bench; a knocked-off head on the square before it), none under the ground, never past the
// writer's room.
{
  const want18 = new Set(Object.keys(DATA.inventions).flatMap((id) => [`${id}:works`, `${id}:misfires`]));
  const picked = [];
  for (let day = 1; day <= 28 && want18.size; day++) {
    const dk = CLOCK.dayKey(new RealDate(2026, 6, day));
    for (let slot = 0; slot < CLOCK.SLOTS && want18.size; slot++) {
      const p = CLOCK.program(dk, slot);
      const ends = p.entrants.map((e) => `${e.id}:${e.works ? 'works' : 'misfires'}`);
      if (ends.some((k) => want18.has(k))) {
        picked.push({ day, slot, ends });
        for (const k of ends) want18.delete(k);
      }
    }
  }
  want(want18.size === 0, `no contest in four weeks shows ${[...want18]}`);
  const P = site.places.stage;
  const geo = city.live.getObjectByName('martia-contest-live').geometry;
  const bad = [];
  let most = 0;
  let steps = 0;
  setAt(STAGE.mx, STAGE.mz);
  for (const { day, slot } of picked) {
    clockNow = new RealDate(2026, 6, day, 9, 0, 0);
    stepFor(0.2);
    want(d.start(slot) === true, `start(${slot}) on July ${day} was refused`);
    while (d.state().running) {
      glue.update(0.1);
      stepT += 0.1;
      steps++;
      const n = geo.drawRange.count;
      most = Math.max(most, n);
      if (d.state().drawnOver) bad.push(`July ${day} slot ${slot}: the writer ran out of room`);
      const a = geo.attributes.position.array;
      for (let i = 0; i < n; i++) {
        const x = a[i * 3];
        const y = a[i * 3 + 1];
        const z = a[i * 3 + 2];
        const far = Math.hypot(x - P.x, z - P.z);
        if (!Number.isFinite(x + y + z) || far > 14 || y < -0.02 || y > P.top + 6) {
          bad.push(`July ${day} slot ${slot} at ${d.state().t.toFixed(1)} s (${d.state().entrants}): a vertex at ${far.toFixed(2)} m from the stage, height ${y.toFixed(2)}`);
          break;
        }
      }
      if (bad.length > 5) break;
    }
  }
  want(bad.length === 0, `the stage's mesh: ${bad.slice(0, 4).join('; ')}`);
  want(most > 0 && most < 4000, `the stage's writer drew at most ${most} vertices`);
  maxDrawn = Math.max(maxDrawn, most);
  say(`the inventions: ${picked.length} contests begun by hand show all nine working and misfiring; ${steps} steps, every vertex sound, at most ${most} vertices`);
}

// ================================================================ CUT SHORT, AND THE TEST WORLD'S ROW
{
  setAt(STAGE.mx, STAGE.mz);
  // a hand run: 'left' and 'stood' change nothing of it; 'reload' cuts it
  d.start(3);
  stepFor(10);
  d.abort('left');
  d.abort('stood');
  want(d.state().running, 'abort(left / stood) cut a contest');
  for (const why of ['deed', 'fell']) d.abort(why);
  d.abort('reload');
  want(!d.state().running, 'abort(reload) did not cut the contest begun by hand');
  // seated mid-contest, then cut short: up, free
  d.start(4);
  stepFor(3);
  const sp = spot('seat-1e1');
  glue.interact({ spot: sp });
  want(ctx.seated() === sp.seat, 'he could not sit during a contest');
  for (const why of ['left', 'travel', 'reload', 'fell']) d.abort(why);
  want(ctx.seated() === null && player.mode === 'walk' && d.busy() === false && glue.holdsKeys() === false && d.state().talking === false && glue.state().timers === 0, 'abort left him seated, a talk, a timer or the keys held');
  want(d.figures().every((f) => f.kind !== 'maker' || !f.shown), 'a cut contest left a maker on the stage');
  // the row
  const row = CONTEST.COMMANDS[0];
  want(CONTEST.COMMANDS.length === 1 && row.name === 'contest' && row.group === 'Martia', 'COMMANDS is not one row: contest, Martia');
  const moved = [];
  const fake = { martia: glue, moveTo: (x, z) => moved.push([x, z]), face: () => {} };
  const fail = (m) => {
    throw new Error(m);
  };
  const run = (...a) => {
    try {
      return row.run(a, fake, { fail });
    } catch (e) {
      return `FAILED ${e.message}`;
    }
  };
  let out = run('go');
  want(/^He stands before the stage/.test(out) && moved.length === 1 && Math.hypot(moved[0][0] - site.marks.stage.x, moved[0][1] - site.marks.stage.z) < 1e-6, `contest go: ${out}`);
  out = run('go', 'board');
  want(/board/.test(out) && moved.length === 2, `contest go board: ${out}`);
  want(/^FAILED/.test(run('go', 'moon')), 'contest go moon was not refused');
  out = run('start', '7');
  want(/^Contest 7/.test(out) && d.state().slot === 7 && d.state().how === 'hand', `contest start 7: ${out}`);
  out = run('start', 'robot');
  want(/^Contest \d+/.test(out) && d.state().purpose === 'robot', `contest start robot: ${out}`);
  want(/^FAILED/.test(run('start', '52')) && /^FAILED/.test(run('start', 'cannon')) && /^FAILED/.test(run('jump')), 'contest start 52 / cannon or contest jump was not refused');
  d.abort('travel');
  clockNow = new RealDate(2026, 5, 4, 11, 2, 0);
  stepFor(1);
  out = run('next');
  const n = CLOCK.nextContest(clockNow);
  want(/^The clock stands at/.test(out) && Math.abs(ctx.clock().getTime() - (n.start.getTime() - 5000)) < 1, `contest next: ${out} (the clock ${ctx.clock()})`);
  stepFor(8);
  want(d.state().running && d.state().how === 'clock' && d.state().slot === n.slot, `after contest next and 8 s the contest ${n.slot} is not running by the clock: ${js({ running: d.state().running, slot: d.state().slot })}`);
  glue.setClock(null);
  stepFor(1);
  // (the checker's) the row as the TEST WORLD hands it: game.martia is main.js's door (src/martia/door.js), which has
  // `glue`, `districts` and `setClock` and no ctx of its own — `contest go` stands him up off a bench through the glue
  {
    const door = { glue, get districts() { return glue.districts; }, setClock: (t) => glue.setClock(t) };
    const viaDoor = { martia: door, moveTo: (x, z) => moved.push([x, z]), face: () => {} };
    const seat = spot('seat-2e1');
    glue.interact({ spot: seat });
    want(ctx.seated() === seat.seat, 'he could not sit before contest go');
    let said;
    try {
      said = row.run(['go'], viaDoor, { fail });
    } catch (e) {
      said = `FAILED ${e.message}`;
    }
    want(/^He stands before the stage/.test(said) && ctx.seated() === null, `contest go through the door, seated: ${said} (seated ${!!ctx.seated()})`);
    player.mode = 'walk';
  }
  for (const s of [row.usage, row.about]) want(checkLine(s, { max: 200 }).length === 0, `the row's words “${s}”: ${checkLine(s, { max: 200 })}`);
  say('cut short: up off the bench, a hand contest cut by reload and travel and kept by left and stood, no timer, the keys free; the row contest go / next / start');
}

// ================================================================ QUIET: nothing by the clock; the people at their posts; a hand start runs whole
{
  clockNow = new RealDate(2026, 5, 5, 16, 59, 0);
  stepFor(1);
  const q = initMartia(makeGame(true), { table: [ROW] });
  const dq = q.districts.contest;
  setAt(STAGE.mx, STAGE.mz);
  for (let i = 0; i < 2400; i++) {
    q.update(0.1);
    stepT += 0.1;
  }
  const st = dq.state();
  want(st.runs === 0 && !st.running, `under quiet ${st.runs} contests began by the clock over 17:00`);
  const figs = dq.figures().filter((f) => f.shown);
  want(figs.length === DATA.figures.max && figs.filter((f) => f.kind === 'judge').length === 3 && figs.every((f) => f.kind === 'judge' || f.kind === 'inventor'), `under quiet the people shown are ${js(figs.map((f) => f.id))}`);
  // a hand start runs whole
  seen.captions.length = 0;
  want(dq.start(9) === true, 'under quiet start(9) was refused');
  const prog = CLOCK.program(CLOCK.dayKey(clockNow), 9);
  let t = 0;
  while (dq.state().running && t < 250) {
    q.update(1 / 30);
    stepT += 1 / 30;
    t += 1 / 30;
  }
  const end = dq.state();
  want(!end.running && end.wholes === 1 && end.last.whole && end.last.fired === prog.beats.length && Math.abs(t - prog.length) < 0.2, `under quiet the hand start did not run whole: ${js(end.last)} after ${t.toFixed(2)} s`);
  want(seen.captions.length === prog.beats.length, `under quiet the hand contest was captioned ${seen.captions.length} times of ${prog.beats.length}`);
  // (the checker's) `contest next` through the test world's door says that, quiet, nothing begins by the clock
  {
    const door = { glue: q, get districts() { return q.districts; }, setClock: (at) => q.setClock(at) };
    let said;
    try {
      said = CONTEST.COMMANDS[0].run(['next'], { martia: door, moveTo: () => {}, face: () => {} }, { fail: (m) => { throw new Error(m); } });
    } catch (e) {
      said = `FAILED ${e.message}`;
    }
    want(/^The clock stands at/.test(said) && /Quiet: nothing begins by the clock/.test(said), `contest next, quiet, through the door: ${said}`);
    q.setClock(null);
  }
  dq.dispose();
  want(dq.figures().every((f) => !f.made), 'dispose left figures');
  const left = city.live.children.filter((o) => o.name.startsWith('martia-contest-') && !o.name.startsWith('martia-contest-lift-'));
  want(left.length === 2, `after the quiet district's dispose the city's live holds ${left.map((o) => o.name)} (the first district's two)`);
  say(`quiet: no contest by the clock over 17:00; ${figs.length} at their posts; a hand start ran whole in ${t.toFixed(2)} s with ${seen.captions.length} captions`);
}

// ================================================================ WEIGHT, THE SACRED RULE, DISPOSE
{
  const FILES = ['src/scene/martia/sites/square.js', 'src/martia/contest.js', 'src/martia/contestClock.js', 'src/martia/data/contest.js'];
  const BAD = [/addXp\s*\(/, /(grant|give|award|add|raise|bump|restore|refill)(Xp|XP|Streak|Stamina)\s*\(/, /\b(xp|streak|stamina)\s*(\+=|\+\+|-=)/i, /\.(xp|streak|stamina)\s*=[^=]/i, /Math\.random\(|Date\.now\(|setTimeout\(|setInterval\(|new Date\(\)/, /\.later\(/];
  for (const f of FILES) {
    const text = readFileSync(path.join(ROOT, f), 'utf8');
    for (const re of BAD) want(!re.test(text), `${f} holds ${re}`);
  }
  d.dispose();
  want(city.live.children.filter((o) => o.name.startsWith('martia-contest-')).length === 0 && d.figures().every((f) => !f.made), 'dispose left meshes, lifts or figures');
  say(`weight: the stage's writer at most ${maxDrawn} vertices (${Math.round(maxDrawn / 3)} triangles) in one draw; the board one draw; figures one draw each, ≤ ${DATA.figures.max}`);
}

// ================================================================ RULINGS R43, review 4-2: E PRESSED QUICKLY NEVER BUYS
{
  const priced = pricedTalks;
  const loose = priced.filter((x) => !x.deliberate);
  want(priced.length > 0 && loose.length === 0, `of ${priced.length} talks with a priced reply ${loose.length} were not deliberate: ${js(loose.slice(0, 2).map((x) => x.text))}`);
  say(`deliberate: all ${priced.length} talks with a priced reply (inventors and songbird) passed deliberate`);
}

const ms = ((performance.now() - T0) / 1000).toFixed(1);
if (faults.length) {
  console.log(`\n${faults.length} FAULTS (of ${checks} checks):`);
  for (const f of faults.slice(0, 80)) console.log(`  · ${f}`);
  process.exit(1);
}
console.log(`all good: ${checks} checks of the square (the week's clock, site, spots, flood, talks, the songbird, a contest by the clock, come and go, figures, quiet, cut short, the row) in ${ms} s`);
process.exit(0);
