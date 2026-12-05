// The Great Theater built in plain node (no browser): a dev tool, not the game.
//   node scripts/bench/theater-node.mjs        build it, walk it, play every show, read the clock for a week
// The canvas-drawn boards want a DOM; a stub that swallows every call is enough (as campus-node.mjs).
const swallow = new Proxy(function () {}, { get: (t, k) => (k === Symbol.toPrimitive ? () => 0 : swallow), apply: () => swallow, construct: () => swallow });
const canvas = { width: 64, height: 64, getContext: () => swallow, style: {}, addEventListener() {} };
globalThis.document = { createElement: () => ({ ...canvas }), createElementNS: () => ({ ...canvas }) };
globalThis.window = globalThis;
globalThis.self = globalThis;
if (!globalThis.performance) globalThis.performance = { now: () => Date.now() };

const { buildTheater, compileShow, performerAt, curtainAt, STAGE_BOUNDS, MARKS } = await import('../../src/scene/campus/theater.js');
const { createFloors, reaches } = await import('../../src/scene/floors.js');
const { CONFIG } = await import('../../src/state/config.js');

const O = { x: -45, z: 42, y: -6 }; // where the Commons puts it (commons.js THEATER_ORIGIN)
let now = new Date(2026, 5, 3, 13, 0); // a Wednesday afternoon
const clock = () => now;
const floors = createFloors(() => O.y);
const t0 = Date.now();
const th = buildTheater({ floors, origin: O, clock });
console.log(`built in ${Date.now() - t0} ms`);
const problems = [];
const say = (ok, what) => {
  if (!ok) problems.push(what);
};
const RADIUS = 0.35;
const G = (x, z, fromY) => floors.groundAt(x, z, fromY);
const L = (x, y, z) => ({ x: O.x + x, y: O.y + y, z: O.z + z });

// ---------- what it holds ----------
const st = th.stats();
console.log('stats', JSON.stringify(st));

// ---------- the ground at every place and spot ----------
for (const [id, p] of Object.entries(th.places)) {
  const y = G(p.x, p.z, p.y + 0.3);
  say(Math.abs(y - p.y) < 0.12, `place ${id}: ground ${y.toFixed(2)} but its y is ${p.y}`);
}
for (const s of th.spots) {
  const y = G(s.x, s.z, (s.y ?? 0) + 0.3);
  say(Math.abs(y - s.y) < 0.5 || s.kind === 'teacher', `spot ${s.id}: ground ${y.toFixed(2)}, y ${s.y}`);
}
// every spot can be stood at: some point within its reach clear of every collider
const clear = (p) => th.colliders.every((c) => {
  if (!reaches(c, p.y)) return true;
  if (c.r !== undefined) return Math.hypot(p.x - c.x, p.z - c.z) >= c.r + RADIUS - 0.02;
  return !(p.x > c.minX - RADIUS + 0.02 && p.x < c.maxX + RADIUS - 0.02 && p.z > c.minZ - RADIUS + 0.02 && p.z < c.maxZ + RADIUS - 0.02);
});
const standable = (s) => {
  for (let k = 0; k < 32; k++) {
    const a = (k / 32) * Math.PI * 2;
    for (const d of [0, 0.2, 0.4, 0.6, 0.8, 1.0, 1.2, 1.5]) {
      if (d > s.radius * 0.95) break;
      const p = { x: s.x + Math.sin(a) * d, z: s.z + Math.cos(a) * d };
      p.y = G(p.x, p.z, s.y + 0.3);
      if (Math.abs(p.y - s.y) < 0.5 && clear(p)) return true;
    }
  }
  return false;
};
// a seat is sat on, not stood at: its E-spot is reached from the row it is in (seats are not solid)
let unstandable = 0;
for (const s of th.spots) {
  if (!standable(s)) {
    unstandable++;
    say(false, `spot ${s.id} (${s.kind}) cannot be stood at`);
  }
}
console.log(`spots: ${th.spots.length} (${th.spots.filter((s) => s.kind === 'sit').length} seats), unstandable ${unstandable}`);

// ---------- walking ----------
function push(p) {
  for (const c of th.colliders) {
    if (!reaches(c, p.y)) continue;
    if (c.r !== undefined) {
      const dx = p.x - c.x;
      const dz = p.z - c.z;
      const m = c.r + RADIUS;
      const d2 = dx * dx + dz * dz;
      if (d2 < m * m && d2 > 1e-9) {
        const d = Math.sqrt(d2);
        p.x = c.x + (dx / d) * m;
        p.z = c.z + (dz / d) * m;
      }
    } else {
      const x0 = c.minX - RADIUS;
      const x1 = c.maxX + RADIUS;
      const z0 = c.minZ - RADIUS;
      const z1 = c.maxZ + RADIUS;
      if (p.x > x0 && p.x < x1 && p.z > z0 && p.z < z1) {
        const l = Math.min(p.x - x0, x1 - p.x, p.z - z0, z1 - p.z);
        if (l === p.x - x0) p.x = x0;
        else if (l === x1 - p.x) p.x = x1;
        else if (l === p.z - z0) p.z = z0;
        else p.z = z1;
      }
    }
  }
}
function walk(name, from, pts, wantY = null) {
  const p = { x: from.x, z: from.z, y: G(from.x, from.z, (from.y ?? 0) + 0.3) };
  let worstRise = 0;
  let falls = 0;
  let stuck = null;
  for (const q of pts) {
    let guard = 0;
    while (Math.hypot(q.x - p.x, q.z - p.z) > 0.12 && guard++ < 3000) {
      const d = Math.hypot(q.x - p.x, q.z - p.z);
      const s = Math.min(0.08, d);
      p.x += ((q.x - p.x) / d) * s;
      p.z += ((q.z - p.z) / d) * s;
      push(p);
      const y = G(p.x, p.z, p.y);
      if (y - p.y > worstRise) worstRise = y - p.y;
      if (p.y - y > 0.45) falls++;
      p.y = y;
    }
    if (Math.hypot(q.x - p.x, q.z - p.z) > 0.3) {
      stuck = `stuck at (${(p.x - O.x).toFixed(2)}, ${(p.z - O.z).toFixed(2)}) y ${(p.y - O.y).toFixed(2)} going to (${(q.x - O.x).toFixed(2)}, ${(q.z - O.z).toFixed(2)})`;
      break;
    }
  }
  const ok = !stuck && worstRise <= 0.46 && falls === 0 && (wantY === null || Math.abs(p.y - wantY) < 0.15);
  console.log(`  walk ${name.padEnd(26)} ${ok ? 'ok ' : 'BAD'} rise ${worstRise.toFixed(2)} falls ${falls} ends y ${(p.y - O.y).toFixed(2)}${stuck ? '  ' + stuck : ''}`);
  say(ok, `walk ${name}: ${stuck ?? ''} rise ${worstRise.toFixed(2)} falls ${falls} ends ${(p.y - O.y).toFixed(2)} (want ${wantY === null ? '-' : (wantY - O.y).toFixed(2)})`);
  return p;
}
const door = L(31.5, 0, 10);
const inFoyer = [L(29.6, 0.3, 10), L(27.35, 0.3, 10), L(27.35, 0.3, 6.5), L(20.4, 0.3, 6.5)];
const toHouseN = [...inFoyer, L(20.0, 0.3, 1.25), L(18.0, 0.3, 1.25)];
const toHouseS = [L(29.6, 0.3, 10), L(27.35, 0.3, 10), L(27.35, 0.3, 13.5), L(20.4, 0.3, 13.5), L(20.0, 0.3, 18.75), L(18.0, 0.3, 18.75)];
const upstairs = [L(29.6, 0.3, 10), L(27.6, 0.3, 10), L(20.8, 4.5, 10), L(19.8, 4.5, 10)];
const rowY = (r) => 0.3 + 0.2 * (r + 1);
walk('door → back-row seat', door, [...toHouseN, L(11.2, 0.3, 1.25), L(11.2, 0.3, 10), L(16.95, rowY(4), 10), L(16.95, rowY(4), 6.5)], O.y + rowY(4));
walk('door → front-row seat', door, [...toHouseS, L(11.2, 0.3, 18.75), L(11.2, 0.3, 12.0), L(12.65, rowY(0), 12.0)], O.y + rowY(0));
walk('door → stage (north stair)', door, [...toHouseN, L(11.2, 0.3, 1.25), L(9.9, 0.3, 1.4), L(9.9, 1.3, 3.6), L(6.0, 1.3, 10)], O.y + 1.3);
walk('door → stage (south stair)', door, [...toHouseS, L(11.2, 0.3, 18.75), L(9.9, 0.3, 18.6), L(9.9, 1.3, 16.4), L(6.0, 1.3, 10)], O.y + 1.3);
walk('stage → lighting gallery', L(6.0, 1.3, 10), [L(7.8, 1.3, 15.0), L(7.8, 1.3, 18.95), L(3.0, 4.3, 18.95), L(2.2, 4.3, 17.6)], O.y + 4.3);
walk('stage → wings (north)', L(6.0, 1.3, 10), [L(6.2, 1.3, 2.4), L(5.2, 1.3, 2.0)], O.y + 1.3);
walk('door → landing', door, upstairs, O.y + 4.5);
walk('landing → balcony seat', upstairs.at(-1), [L(18.0, 4.5, 10), L(18.0, 4.5, 6.0), L(16.8, 4.2, 6.0)], O.y + 4.2);
walk('landing → balcony front', upstairs.at(-1), [L(18.0, 4.5, 10), L(18.0, 4.5, 14.0), L(15.45, 3.9, 14.0)], O.y + 3.9);
walk('landing → studio', upstairs.at(-1), [L(19.95, 4.5, 7.6), L(24.95, 4.5, 7.6), L(24.85, 4.5, 4.6)], O.y + 4.5);
walk('landing → music room', upstairs.at(-1), [L(19.95, 4.5, 12.4), L(21.4, 4.5, 12.4), L(21.4, 4.5, 15.3), L(24.9, 4.5, 15.3)], O.y + 4.5);
// nobody walks off the balcony's edge or onto the stage from the house floor
{
  const p = walk('balcony rail holds', L(17.0, 4.2, 10.6), [L(13.5, 4.2, 10.6)]);
  void p;
}
problems.splice(problems.findIndex((s) => s.startsWith('walk balcony rail holds')), 1);
{
  const p = { x: O.x + 17.0, z: O.z + 10.6, y: O.y + 4.2 };
  for (let i = 0; i < 80; i++) {
    p.x -= 0.08;
    push(p);
    p.y = G(p.x, p.z, p.y);
  }
  say(p.y - O.y > 3.8, `the balcony's rail let him off: y ${(p.y - O.y).toFixed(2)} at x ${(p.x - O.x).toFixed(2)}`);
  const q = { x: O.x + 11.6, z: O.z + 10, y: O.y + 0.3 };
  for (let i = 0; i < 40; i++) {
    q.x -= 0.08;
    push(q);
    q.y = G(q.x, q.z, q.y);
  }
  say(q.y - O.y < 0.5, `climbed the apron's face from the floor: y ${(q.y - O.y).toFixed(2)}`);
  console.log(`  the rail: stopped at x ${(p.x - O.x).toFixed(2)} y ${(p.y - O.y).toFixed(2)} · the apron's face: x ${(q.x - O.x).toFixed(2)} y ${(q.y - O.y).toFixed(2)}`);
}
// every room's desks and stations, from the door of the room
// every room's desks, stations and the theater's spots, found by a search over the floor (a grid of 0.1,
// 8 ways, a step no higher than 0.45, never a drop) from the great door
const reachable = (() => {
  const STEP = 0.1;
  const seen = new Map();
  const key = (x, z, y) => `${Math.round(x / STEP)},${Math.round(z / STEP)},${Math.round(y * 4)}`;
  const start = { x: door.x, z: door.z, y: G(door.x, door.z, door.y + 0.3) };
  const queue = [start];
  seen.set(key(start.x, start.z, start.y), start);
  const free = (x, z, y) => th.colliders.every((c) => {
    if (!reaches(c, y)) return true;
    if (c.r !== undefined) return Math.hypot(x - c.x, z - c.z) >= c.r + RADIUS;
    return !(x > c.minX - RADIUS && x < c.maxX + RADIUS && z > c.minZ - RADIUS && z < c.maxZ + RADIUS);
  });
  while (queue.length) {
    const p = queue.shift();
    for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]) {
      const x = p.x + dx * STEP;
      const z = p.z + dz * STEP;
      if (x < O.x - 3 || x > O.x + 33 || z < O.z - 2 || z > O.z + 22) continue;
      const y = G(x, z, p.y);
      if (Math.abs(y - p.y) > 0.45) continue;
      const k = key(x, z, y);
      if (seen.has(k)) continue;
      if (!free(x, z, y)) continue;
      const q = { x, z, y };
      seen.set(k, q);
      queue.push(q);
    }
  }
  const pts = [...seen.values()];
  console.log(`  the floor searched from the door: ${pts.length} places`);
  // a seat or a desk: the nearest reached place within its reach (the chairs are not solid), at its height
  return (s, r = 0.6) => pts.some((q) => Math.hypot(q.x - s.x, q.z - s.z) < r && Math.abs(q.y - s.y) < 0.2);
})();
for (const [id, c] of Object.entries(th.classrooms)) {
  const seats = c.seats.filter((s) => reachable(s, 0.45)).length;
  const stations = c.stations.filter((s) => reachable(s, 0.5)).length;
  const teacher = reachable({ ...c.teacher, y: c.teacher.y }, 1.6);
  console.log(`  ${id.padEnd(12)} desks reached ${seats}/${c.seats.length} · stations ${stations}/${c.stations.length} · the professor ${teacher}`);
  say(seats === c.seats.length && stations === c.stations.length && teacher, `${id}: desks ${seats}/${c.seats.length}, stations ${stations}/${c.stations.length}, professor ${teacher}`);
}
{
  const missed = th.spots.filter((s) => !reachable(s, Math.min(s.radius, 1.2) * (s.kind === 'sit' ? 1.6 : 0.95)));
  console.log(`  spots reached from the door: ${th.spots.length - missed.length}/${th.spots.length}${missed.length ? ' — missed ' + missed.map((s) => s.id).join(', ') : ''}`);
  say(missed.length === 0, `spots not reached: ${missed.map((s) => s.id).join(', ')}`);
}

// ---------- every show at 60 Hz ----------
const shows = CONFIG.theater.shows;
console.log(`shows: ${shows.map((s) => s.id).join(', ')}`);
say(shows.length >= 6, `only ${shows.length} kinds of show`);
for (const show of shows) {
  const comp = compileShow(show);
  let off = 0;
  let nan = 0;
  for (let tau = 0; tau <= comp.cycle + 1e-9; tau += 1 / 60) {
    for (const id of comp.castIds) {
      const s = performerAt(comp.per[id], tau);
      if (![s.x, s.z, s.bow].every(Number.isFinite)) nan++;
      if (s.shown && (s.x < STAGE_BOUNDS.x0 || s.x > STAGE_BOUNDS.x1 || s.z < STAGE_BOUNDS.z0 || s.z > STAGE_BOUNDS.z1)) off++;
    }
  }
  const endCurtain = curtainAt(comp.curtain, comp.cycle - 0.01);
  const startCurtain = curtainAt(comp.curtain, 0.01);
  const lastShown = comp.castIds.filter((id) => performerAt(comp.per[id], comp.cycle - 0.01).shown);
  const caps = comp.captions.length;
  console.log(`  ${show.id.padEnd(8)} acts ${comp.acts.length} cycle ${comp.cycle.toFixed(0)} s × ${comp.cycles} = ${(comp.length / 60).toFixed(1)} min · ${caps} captions · cast ${comp.castIds.length} · curtain ends ${endCurtain.toFixed(2)} · on stage at the end: ${lastShown.join(',') || 'none'}`);
  say(nan === 0, `${show.id}: ${nan} NaN`);
  say(off === 0, `${show.id}: ${off} frames off the stage`);
  say(endCurtain < 0.02 && startCurtain < 0.05, `${show.id}: curtain at the start ${startCurtain.toFixed(2)}, at the end ${endCurtain.toFixed(2)}`);
  say(lastShown.length === 0, `${show.id}: still on stage at the end of the cycle: ${lastShown.join(',')}`);
  say(comp.length >= 6 * 60 && comp.length <= 10 * 60, `${show.id}: a sitting of ${(comp.length / 60).toFixed(1)} min`);
  for (const id of comp.castIds) say(comp.per[id].length > 0, `${show.id}: ${id} never does anything`);
  for (const a of show.acts) for (const b of a.beats) for (const k of ['at', 'enter', 'to', 'exit']) for (const m of [].concat(b[k] ?? [])) say(MARKS[m], `${show.id}: no mark ${m}`);
}

// ---------- the theater itself, run through a show at 60 Hz with him in a seat ----------
{
  const seat = th.spots.find((s) => s.id === 'sit:theater:r3:10');
  const at = { x: seat.x, y: seat.y, z: seat.z };
  for (const show of shows) {
    now = new Date(2026, 5, 3, 13, 0);
    say(th.shows.start(show.id), `start ${show.id}`);
    const comp = th.shows.compiled[show.id];
    let nan = 0;
    let offStage = 0;
    let shown = 0;
    let maxCurtain = 0;
    let caps = 0;
    const dt = 1 / 60;
    const ms0 = now.getTime();
    const steps = Math.round(comp.cycle / dt) + 30;
    for (let i = 0; i < steps; i++) {
      now = new Date(ms0 + (i + 1) * dt * 1000);
      th.update(dt, at);
      maxCurtain = Math.max(maxCurtain, th.current().curtain);
      if (th.shows.caption()) caps++;
      if (i % 6) continue;
      for (const p of th.performers()) {
        if (!p.shown) continue;
        shown++;
        const g = p.rig.group;
        if (![g.position.x, g.position.y, g.position.z, g.rotation.y].every(Number.isFinite)) nan++;
        g.updateMatrixWorld(true);
        g.traverse((o) => {
          if (o.isBone || o.type === 'Group') {
            const e = o.matrixWorld.elements;
            if (!e.every(Number.isFinite)) nan++;
          }
        });
        if (g.position.x < STAGE_BOUNDS.x0 || g.position.x > STAGE_BOUNDS.x1 || g.position.z < STAGE_BOUNDS.z0 || g.position.z > STAGE_BOUNDS.z1) offStage++;
      }
    }
    // to the end of the cycle the curtain closes
    const c = th.current();
    console.log(`  run ${show.id.padEnd(8)} performers seen ${shown} · NaN ${nan} · off ${offStage} · curtain max ${maxCurtain.toFixed(2)} now ${c.curtain.toFixed(2)} · caption frames ${caps} · audience shown ${th.audience.filter((a) => !a.hidden).length}`);
    say(nan === 0 && offStage === 0, `run ${show.id}: NaN ${nan}, off ${offStage}`);
    say(maxCurtain > 0.95 && c.curtain < 0.05, `run ${show.id}: curtain max ${maxCurtain.toFixed(2)} at the end ${c.curtain.toFixed(2)}`);
    say(th.audience.every((a) => !a.hidden), `run ${show.id}: the audience is not all in`);
    th.shows.stop();
  }
  // gone home: nothing on the stage, nobody in the seats
  now = new Date(2026, 5, 3, 11, 0);
  th.update(1 / 60, at);
  say(th.performers().every((p) => !p.shown), 'performers drawn when no show is on');
  say(th.audience.every((a) => a.hidden), 'the audience drawn when no show is on');
  // a show on, but he far off: nobody drawn
  now = new Date(2026, 5, 3, 19, 5);
  th.update(1 / 60, L(80, 0, 10));
  say(th.shows.now()?.id === 'miller', `19:05 on a Wednesday: ${th.shows.now()?.id}`);
  say(th.performers().every((p) => !p.shown) && th.audience.every((a) => a.hidden), 'performers or the audience drawn while he is far off');
  // the rehearsal: between shows, now and then
  now = new Date(2026, 5, 3, 15, 30);
  th.update(1 / 60, at);
  for (let i = 0; i < 600; i++) {
    now = new Date(now.getTime() + 1000 / 60);
    th.update(1 / 60, at);
  }
  const rehearsing = th.performers().filter((p) => p.shown).length;
  console.log(`  rehearsal at 3:30 PM: mode ${th.shows.mode()}, ${rehearsing} on stage, caption ${JSON.stringify(th.shows.caption())}`);
  say(th.shows.mode() === 'rehearsal' && rehearsing >= 1, 'no rehearsal at 3:30 PM');
  say(th.audience.every((a) => a.hidden), 'an audience at a rehearsal');
}

// ---------- the clock: a week of times ----------
{
  let evenings = 0;
  let longest = 0;
  const kinds = new Set();
  let matinees = 0;
  for (let m = 0; m < 7 * 24 * 60; m += 5) {
    now = new Date(2026, 5, 1, 0, m); // Monday 1 June 2026
    const on = th.shows.now();
    const nx = th.shows.next();
    say(nx && nx.at > now, `next() at ${now} is ${nx?.at}`);
    if (on) {
      say(on.at <= now && now < on.until, `now() at ${now}: ${on.at}..${on.until}`);
      kinds.add(on.kind);
      if (on.at.getHours() < 17) matinees++;
    }
    const h = now.getHours() + now.getMinutes() / 60;
    if (h >= 17 && h <= 22) {
      evenings++;
      const wait = on ? 0 : (nx.at - now) / 60000;
      longest = Math.max(longest, wait);
      say(wait <= 60, `${now}: the next show is ${wait.toFixed(0)} min away`);
    }
  }
  // a weekday with no matinee; Saturday and Sunday each with one
  const daytime = (d) => {
    const out = [];
    for (let m = 9 * 60; m < 17 * 60; m += 5) {
      now = new Date(2026, 5, d, 0, m);
      const on = th.shows.now();
      if (on && !out.includes(on.id)) out.push(on.id);
    }
    return out;
  };
  const sat = daytime(6);
  const sun = daytime(7);
  const wed = daytime(3);
  console.log(`  a week: ${evenings} evening times, the longest wait ${longest.toFixed(0)} min; kinds ${[...kinds].join(', ')}; matinee times ${matinees}; Saturday's matinees ${sat.join(', ')}; Sunday's ${sun.join(', ')}; Wednesday's ${wed.join(', ') || 'none'}`);
  say(sat.length >= 1 && sun.length >= 1 && wed.length === 0, 'matinees: only at the weekend');
  say(kinds.size >= 6, `only ${kinds.size} kinds in a week`);
  now = new Date(2026, 5, 3, 13, 0);
  console.log('  the playbill at 1 PM on a Wednesday:', JSON.stringify(th.shows.playbill()));
  now = new Date(2026, 5, 3, 19, 20);
  console.log('  the playbill at 7:20 PM:', JSON.stringify(th.shows.playbill()));
  console.log('  now() at 7:20 PM:', JSON.stringify({ ...th.shows.now(), show: undefined }));
  console.log('  next() at 7:20 PM:', JSON.stringify({ ...th.shows.next(), show: undefined }));
}

// ---------- the budget ----------
{
  const tri = (root) => {
    let t = 0;
    let calls = 0;
    root.traverse((o) => {
      if (!o.visible) return;
      let v = o;
      while (v) {
        if (!v.visible) return;
        v = v.parent;
      }
      if (o.isMesh && o.geometry) {
        calls++;
        t += (o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count) / 3;
      }
    });
    return { triangles: Math.round(t), calls };
  };
  const at = th.spots.find((s) => s.id === 'sit:theater:r3:10');
  now = new Date(2026, 5, 3, 11, 0);
  th.update(1 / 60, at);
  const dark = tri(th.group);
  now = new Date(2026, 5, 3, 19, 4);
  for (let i = 0; i < 5; i++) th.update(1 / 60, at);
  const lit = tri(th.group);
  th.update(1 / 60, L(80, 0, 10));
  const far = tri(th.group);
  th.update(1 / 60, L(120, 0, 10));
  const away = tri(th.group);
  console.log(`  drawn: dark stage from a seat ${JSON.stringify(dark)} · mid-show ${JSON.stringify(lit)} · from the plaza (80 east) ${JSON.stringify(far)} · from 120 east ${JSON.stringify(away)}`);
  say(lit.triangles <= 60000 + 30000, `mid-show ${lit.triangles} triangles`);
  say(dark.triangles <= 60000, `the building ${dark.triangles} triangles`);
  say(lit.calls <= 60, `mid-show ${lit.calls} draw calls`);
}

console.log(problems.length ? `\n${problems.length} PROBLEMS:\n  ${problems.join('\n  ')}` : '\nTHEATER OK');
process.exit(problems.length ? 1 : 0);
