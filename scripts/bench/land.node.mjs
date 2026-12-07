// THE LAND BENCH — the ground the city of Martia stands on, proved in plain node (a dev tool, not the game).
// Owner in the Martia build: LAND (2026-12-07). Run from the repo's root:
//   node scripts/bench/land.node.mjs        one line per proof, then `all good` (exit 0) or what failed (exit 1)
// What it holds the land to:
//   the road     ROAD is the old east road bit for bit (at(d) for d = 0…old length, step 0.5) and its new stretch
//                ends on the South Gate's sill at map (0, -24), square to the gate
//   heights      the village's and the old walkable land's ground (farther than the blend from the walls) is what
//                it was; within CITY_FLAT (6) of the CITY line the ground is exactly 0; the blend out to 30 meets
//                the land with no step over 0.05 between samples 0.25 apart (or, where the land was already that
//                steep of its own, none steeper than it was)
//   the bound    walkGap < 0 along the whole road, through the gate, down the Strip's line to the North Gate and
//                out to NORTH_ROAD; > 0 a pace outside the wall wherever the Foregate's round, the road's band and
//                the north corridor do not reach; REALM_BOUND holds the city; regionAt as it was, and 'martia'
//                in the city
//   the way in   a walk (a circle r 0.35 on a 0.35 grid over world.colliders, the shut gates' bars aside: the
//                wall itself counted once the city is switched on) from the Foregate's spawn reaches
//                the sill; a rider (three circles r 0.31 in line, body 2.6) passes up the new stretch's middle
//                clear of every collider; the Foregate's signpost is where it was
//   triangles    the land's meshes ≤ 165k triangles in all, no tile of the city in terrain-far, the village's
//                blocks as they were (their triangles, every vertex and its color)
//   the cart     the chapwoman's two roads the same lengths as before and clear of every collider by > 0.3 (but
//                at her own pitch, where she always stood in her own cart's colliders)
// "As before" numbers are PINNED below, each taken from a bare copy of the BASE commit cf152f3 (the tree before
// the city's land: /tmp/…/martia/bin/snapshot.sh <dir>, no files laid over it) by a scratch script that ran the
// same sums as this file does, over the same points, there.
import './ascent-dom.mjs';
import { createHash } from 'node:crypto';

// the clock, held (as martia-baseline.mjs holds it), so the world is the same on any day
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

const THREE = await import('three');
const realm = await import('../../src/scene/realm.js');
const terrain = await import('../../src/scene/terrain.js');
const land = await import('../../src/scene/martiaLand.js');
const cart = await import('../../src/scene/cartday.js');
const { makeRng } = await import('../../src/scene/meshUtils.js');
const { buildWorld } = await import('../../src/scene/world.js');
const S = await import('../../src/state/state.js');

const { ROAD, LEGACY_ROAD, toWorld, toMap, walkGap, regionAt, REALM_BOUND, roadGap, northGap, cityGap, MARTIA } = realm;
const { terrainHeight, landHeight, surfaceHeight, heightAsItLay, CITY_FLAT, CITY_BLEND, tileCellsForBench } = terrain;
const { CITY, GATES, NORTH_ROAD, SIGN, cityGapMap } = land;

// ---------- the pins (from the BASE's bare copy; see the head comment) ----------
const OLD_LENGTH = 294.86352103388003; // ROAD.length at BASE
const OLD_POINTS = 165; // ROAD.points.length at BASE
const H_ROAD = '968bc611483ce4cb'; // ROAD.at(d) → [x, z, dx, dz] for d = 0, 0.5, … < OLD_LENGTH (590 samples), JSON, sha1
const H_VILLAGE = '8bbcd7d76530d59b'; // terrainHeight on the integer grid x, z ∈ [-92, 92], x² + z² < 92² (26,561)
const H_ROADBAND = '902824679b760985'; // terrainHeight along the old road (d = 0, 1, …), offsets -24…24 step 2, where cityGap ≥ 30 (7,375)
const H_ROUND = '880f4a68ea8c9396'; // terrainHeight on the Foregate's round, map step 0.5, r ≤ 32, where cityGap ≥ 30 (4,965)
const H_REGION = '05ab883ed3609286'; // regionAt on x, z ∈ [-100, 100] step 4, then along the old road (d step 1, offsets -30…30 step 3) where cityGap ≥ 30 (8,796)
const H_VILLAGE_BLOCKS = '4a2fdd0c3fabbf96'; // those nine blocks' position and color arrays, byte for byte: sha1 of each (12 hex) in the order of VILLAGE_BLOCKS, sha1 of those
const VILLAGE_BLOCKS = { 'terrain-3-3': 512, 'terrain-4-3': 9216, 'terrain-5-3': 512, 'terrain-3-4': 9216, 'terrain-4-4': 32768, 'terrain-5-4': 9216, 'terrain-3-5': 512, 'terrain-4-5': 23552, 'terrain-5-5': 512 }; // the nine blocks about the clearing, triangles each, at BASE
const CART_IN = 278.50263086987997; // ROAD_IN.length at BASE
const CART_OUT = 99.9630719331181; // ROAD_OUT.length at BASE
const CART_SETS = 28563.9144742751; // timetable().sets at BASE (she sets out at 7:56:04)
const TRIANGLES_MAX = 165000;

const failed = [];
function check(name, ok, detail = '') {
  console.log(`${ok ? 'ok  ' : 'FAIL'}  ${name}${detail ? ` — ${detail}` : ''}`);
  if (!ok) failed.push(name);
}
const sha = (a) => createHash('sha1').update(JSON.stringify(a)).digest('hex').slice(0, 16);
const mapOf = (p) => toMap(p.x, p.z);
const at = (mx, mz) => toWorld(mx, mz);

// ---------- the road ----------
{
  check('the old road: length and points as at BASE', LEGACY_ROAD.length === OLD_LENGTH && LEGACY_ROAD.points.length === OLD_POINTS, `${LEGACY_ROAD.length}, ${LEGACY_ROAD.points.length} points`);
  const same = LEGACY_ROAD.points.every((p, i) => p[0] === ROAD.points[i][0] && p[1] === ROAD.points[i][1]);
  check('the road runs on from the old one: its first 165 points the old ones', same && ROAD.points.length > OLD_POINTS, `${ROAD.points.length} points, ${ROAD.length.toFixed(3)} long`);
  const s = [];
  const l = [];
  for (let d = 0; d < OLD_LENGTH; d += 0.5) {
    const p = ROAD.at(d);
    s.push([p.x, p.z, p.dx, p.dz]);
    const q = LEGACY_ROAD.at(d);
    l.push([q.x, q.z, q.dx, q.dz]);
  }
  check('ROAD.at(d) for d = 0…old length (step 0.5) is the BASE road, bit for bit', sha(s) === H_ROAD && sha(l) === H_ROAD, `${s.length} samples, ${sha(s)}`);
  const end = mapOf(ROAD.at(ROAD.length));
  check('the new stretch ends on the South Gate sill, map (0, -24)', Math.abs(end.x - GATES.south.x) < 1e-9 && Math.abs(end.z - GATES.south.z) < 1e-9, `(${end.x.toExponential(1)}, ${end.z})`);
  let off = 0;
  for (let d = ROAD.length - 4; d <= ROAD.length; d += 0.1) off = Math.max(off, Math.abs(mapOf(ROAD.at(d)).x - GATES.south.x));
  const e = ROAD.at(ROAD.length - 0.01);
  const a = toMap(e.x + e.dx, e.z + e.dz);
  const b = toMap(e.x, e.z);
  check('…square to the gate: its last 4 paces on the gate line, heading due north', off < 0.02 && Math.abs(a.x - b.x) < 1e-6 && a.z < b.z, `${off.toFixed(4)} off the line`);
  let wide = 0;
  for (let d = OLD_LENGTH; d <= ROAD.length; d += 0.25) {
    const p = ROAD.at(d);
    wide = Math.max(wide, Math.min(Math.hypot(p.x - MARTIA.x, p.z - MARTIA.z) - MARTIA.r, cityGap(p.x, p.z) - CITY_FLAT));
  }
  check('the new stretch lies on the Foregate round and the gate apron (the country is untouched)', wide <= 0, `${wide.toFixed(2)}`);
}

// ---------- the heights ----------
{
  const vil = [];
  for (let x = -92; x <= 92; x++) for (let z = -92; z <= 92; z++) if (x * x + z * z < 92 * 92) vil.push(terrainHeight(x, z));
  check("the village's ground as it was", sha(vil) === H_VILLAGE, `${vil.length} heights`);
  const away = (x, z, g) => cityGap(x, z) >= g;
  const band = [];
  for (let d = 0; d < OLD_LENGTH; d += 1) {
    const p = LEGACY_ROAD.at(d);
    for (let o = -24; o <= 24; o += 2) {
      const x = p.x - p.dz * o;
      const z = p.z + p.dx * o;
      if (away(x, z, 30)) band.push(terrainHeight(x, z));
    }
  }
  check("the old road's way as it was (beyond the blend)", sha(band) === H_ROADBAND, `${band.length} heights`);
  const round = [];
  for (let mx = -32; mx <= 32; mx += 0.5) {
    for (let mz = -32; mz <= 32; mz += 0.5) {
      if (mx * mx + mz * mz > 32 * 32 || cityGapMap(mx, mz) < 30) continue;
      const w = at(mx, mz);
      round.push(terrainHeight(w.x, w.z));
    }
  }
  check("the Foregate's round as it was (beyond the blend)", sha(round) === H_ROUND, `${round.length} heights`);

  // 400 seeded points inside the walls and on the apron: the ground exactly 0 (gameplay, drawn and, within the
  // walls, the mesh itself)
  const rng = makeRng(7101);
  let n = 0;
  let bad = 0;
  let inside = 0;
  let meshBad = 0;
  while (n < 400) {
    const mx = CITY.x0 - CITY_FLAT + rng() * (CITY.x1 - CITY.x0 + 2 * CITY_FLAT);
    const mz = CITY.z0 - CITY_FLAT + rng() * (CITY.z1 - CITY.z0 + 2 * CITY_FLAT);
    const g = cityGapMap(mx, mz);
    if (g >= CITY_FLAT) continue;
    n++;
    const w = at(mx, mz);
    if (terrainHeight(w.x, w.z) !== 0 || landHeight(w.x, w.z) !== 0) bad++;
    if (g < 0) {
      inside++;
      if (surfaceHeight(w.x, w.z) !== 0) meshBad++;
    }
  }
  check('the city flat: terrainHeight and landHeight exactly 0 at 400 seeded points inside and on the apron', bad === 0, `${bad} not 0`);
  check('…and the drawn ground (surfaceHeight) exactly 0 at the ones within the walls', meshBad === 0, `${inside} within, ${meshBad} not 0`);

  // 64 rays straight out from the wall, from 2 inside to 40 out, sampled every 0.25
  const per = 2 * (CITY.x1 - CITY.x0 + (CITY.z1 - CITY.z0));
  let worst = 0;
  let worstOwn = 0;
  let steeper = 0;
  for (let k = 0; k < 64; k++) {
    let s = ((k + 0.5) / 64) * per;
    const W = CITY.x1 - CITY.x0;
    const D = CITY.z1 - CITY.z0;
    let x;
    let z;
    let nx;
    let nz;
    if (s < W) [x, z, nx, nz] = [CITY.x0 + s, CITY.z1, 0, 1];
    else if ((s -= W) < D) [x, z, nx, nz] = [CITY.x1, CITY.z1 - s, 1, 0];
    else if ((s -= D) < W) [x, z, nx, nz] = [CITY.x1 - s, CITY.z0, 0, -1];
    else [x, z, nx, nz] = [CITY.x0, CITY.z0 + (s - W), -1, 0];
    let h0 = null;
    let o0 = null;
    for (let t = -2; t <= 40; t += 0.25) {
      const w = at(x + nx * t, z + nz * t);
      const h = terrainHeight(w.x, w.z);
      const o = heightAsItLay(w.x, w.z);
      if (h0 !== null) {
        const step = Math.abs(h - h0);
        const own = Math.abs(o - o0);
        worst = Math.max(worst, step);
        if (step > 0.05) {
          worstOwn = Math.max(worstOwn, own);
          if (step > own + 0.002) steeper++;
        }
      }
      h0 = h;
      o0 = o;
    }
  }
  check('the blend: no step over 0.05 per 0.25 on 64 rays out from the wall (none steeper than the land was of its own)', steeper === 0, `largest step ${worst.toFixed(4)}${worstOwn ? `, where the land as it lay stepped ${worstOwn.toFixed(4)} of its own` : ''}`);
}

// ---------- the walkable land ----------
{
  let worst = -Infinity;
  for (let d = 0; d <= ROAD.length; d += 0.5) {
    const p = ROAD.at(d);
    worst = Math.max(worst, walkGap(p.x, p.z));
  }
  const line = [];
  for (let mz = GATES.south.z + 3; mz >= GATES.north.z; mz -= 0.5) line.push([GATES.south.x, mz]);
  for (let k = 0; k <= 40; k++) line.push([GATES.north.x + ((NORTH_ROAD.x - GATES.north.x) * k) / 40, GATES.north.z + ((NORTH_ROAD.z - GATES.north.z) * k) / 40]);
  let worstLine = -Infinity;
  for (const [mx, mz] of line) {
    const w = at(mx, mz);
    worstLine = Math.max(worstLine, walkGap(w.x, w.z));
  }
  check('walkGap < 0 along the whole road', worst < 0, `at most ${worst.toFixed(3)}`);
  check("…through the South Gate, down the Strip's line to the North Gate and out to NORTH_ROAD", worstLine < 0, `at most ${worstLine.toFixed(3)}`);

  // a pace outside the wall, all round (step 0.5), where the round, the road's band and the north corridor do not reach
  let tried = 0;
  let wrong = 0;
  let southFar = 0;
  let southFarTried = 0;
  const ring = [];
  for (let mx = CITY.x0 - 1; mx <= CITY.x1 + 1; mx += 0.5) ring.push([mx, CITY.z1 + 1], [mx, CITY.z0 - 1]);
  for (let mz = CITY.z0; mz <= CITY.z1; mz += 0.5) ring.push([CITY.x0 - 1, mz], [CITY.x1 + 1, mz]);
  for (const [mx, mz] of ring) {
    const w = at(mx, mz);
    const southWall = mz === CITY.z1 + 1 && Math.abs(mx) > 26;
    if (southWall) southFar++;
    const reached = Math.hypot(w.x - MARTIA.x, w.z - MARTIA.z) - MARTIA.r < 1 || roadGap(w.x, w.z) - realm.ROAD_HALF < 1 || northGap(w.x, w.z) < 1;
    if (reached) continue;
    tried++;
    if (southWall) southFarTried++;
    if (!(walkGap(w.x, w.z) > 0)) wrong++;
  }
  check('walkGap > 0 a pace outside the wall (where nothing else reaches)', wrong === 0 && tried > 2000, `${tried} spots, ${wrong} wrong`);
  check('…on the south wall at every |map x| > 26', southFarTried === southFar && southFar > 0, `${southFarTried} of ${southFar}`);

  // REALM_BOUND: inside the walls it holds nothing back; outside, it puts him back on the land's edge
  const rng = makeRng(7102);
  let held = 0;
  for (let k = 0; k < 300; k++) {
    const w = at(CITY.x0 + rng() * (CITY.x1 - CITY.x0), CITY.z0 + rng() * (CITY.z1 - CITY.z0));
    if (REALM_BOUND.clamp(w) !== null) held++;
  }
  let off = 0;
  let edge = 0;
  for (let k = 0; k < 300; k++) {
    // a spot within 20 outside the wall, put back on the edge of the land
    const side = Math.floor(rng() * 4);
    const t = rng();
    const out = 0.5 + rng() * 20;
    const mx = side < 2 ? CITY.x0 + t * (CITY.x1 - CITY.x0) : side === 2 ? CITY.x0 - out : CITY.x1 + out;
    const mz = side === 0 ? CITY.z1 + out : side === 1 ? CITY.z0 - out : CITY.z0 + t * (CITY.z1 - CITY.z0);
    const w = at(mx, mz);
    const c = REALM_BOUND.clamp(w);
    if (c === null) continue; // (on the round, the road or the north corridor: walkable)
    edge++;
    off = Math.max(off, Math.abs(walkGap(c.x, c.z)));
  }
  check('REALM_BOUND holds the city: 300 spots within the walls held back nowhere', held === 0, `${held} held back`);
  check('…and puts a man back on the edge of the land from outside the wall', off < 1e-6 && edge > 200, `${edge} spots, |walkGap| at most ${off.toExponential(1)}`);

  const reg = [];
  for (let x = -100; x <= 100; x += 4) for (let z = -100; z <= 100; z += 4) reg.push(regionAt(x, z));
  for (let d = 0; d < OLD_LENGTH; d += 1) {
    const p = LEGACY_ROAD.at(d);
    for (let o = -30; o <= 30; o += 3) {
      const x = p.x - p.dz * o;
      const z = p.z + p.dx * o;
      if (cityGap(x, z) >= 30) reg.push(regionAt(x, z));
    }
  }
  check("regionAt: 'village' and 'road' where they were", sha(reg) === H_REGION, `${reg.length} spots`);
  const spawn = at(land.SPAWN.x, land.SPAWN.z);
  const named = [['the Foregate spawn', spawn], ['mid-city', at(0, -160)], ['the north corridor', at(1, -312)], ['the gate apron', at(0, -22)]];
  const wrongs = named.filter(([, p]) => regionAt(p.x, p.z) !== 'martia').map(([n]) => n);
  check("regionAt: 'martia' at the Foregate spawn, mid-city, the corridor and the apron", wrongs.length === 0, wrongs.join(', '));
}

// ---------- the world: the way to the gate against the real colliders ----------
S.loadState();
const now = new Date();
const scene = new THREE.Scene();
const world = buildWorld(scene, 'clock', () => now, () => now, { village: 'in', flaxwife: 'in', clerkwife: 'in', thatcher: 'in' });
// Every collider of the world but the shut gates' bars. Once the city is switched on (martia/gate.js CITY_BUILT)
// the wall's ring stands here and is counted; but until the city has loaded, each gate's opening is barred by one
// rect laid across it (the gate's width × the wall's thickness, centred on the gate), which load() takes away.
// The way to the sill is proved as it will be once the gate opens: through the wall's real opening.
// (The independent check, 2026-12-07: with CITY_BUILT true this bench failed on the bar alone.)
const barred = (c) => c.cos !== undefined && [GATES.south, GATES.north].some((g) => {
  const w = toWorld(g.x, g.z);
  return Math.hypot(c.x - w.x, c.z - w.z) < 1e-6 && Math.abs(c.halfX - g.width / 2) < 1e-9;
});
const colliders = world.colliders.filter((c) => !barred(c));
const wallsUp = world.colliders.length - colliders.length;
// does a circle (x, z, r) overlap a collider? (the player's own test: player.js jammed / blockedAt)
function hits(c, x, z, r) {
  if (c.r !== undefined) return Math.hypot(x - c.x, z - c.z) < c.r + r;
  if (c.cos !== undefined) {
    const dx = x - c.x;
    const dz = z - c.z;
    return Math.abs(dx * c.cos - dz * c.sin) < c.halfX + r && Math.abs(dx * c.sin + dz * c.cos) < c.halfZ + r;
  }
  return x > c.minX - r && x < c.maxX + r && z > c.minZ - r && z < c.maxZ + r;
}
const reachOf = (c) => (c.r !== undefined ? c.r : c.cos !== undefined ? Math.hypot(c.halfX, c.halfZ) : Math.hypot(c.maxX - c.minX, c.maxZ - c.minZ) / 2);
const centreOf = (c) => (c.minX !== undefined ? { x: (c.minX + c.maxX) / 2, z: (c.minZ + c.maxZ) / 2 } : c);
// the colliders within `pad` of a spot of the world (each one's own reach counted)
const near = (x, z, pad) => colliders.filter((c) => {
  const o = centreOf(c);
  return Math.hypot(o.x - x, o.z - z) < pad + reachOf(c);
});
{
  // the walk: a 0.35 grid on the city's map over the Foregate and the apron, flooded from the spawn
  const R = 0.35;
  const STEP = 0.35;
  const box = { x0: -34, x1: 34, z0: -24.4, z1: 34 };
  const local = near(MARTIA.x, MARTIA.z, 60);
  const nx = Math.round((box.x1 - box.x0) / STEP) + 1;
  const nz = Math.round((box.z1 - box.z0) / STEP) + 1;
  const open = new Uint8Array(nx * nz);
  for (let j = 0; j < nz; j++) {
    for (let i = 0; i < nx; i++) {
      const w = at(box.x0 + i * STEP, box.z0 + j * STEP);
      open[j * nx + i] = walkGap(w.x, w.z) <= 0 && !local.some((c) => hits(c, w.x, w.z, R)) ? 1 : 0;
    }
  }
  const cell = (mx, mz) => [Math.round((mx - box.x0) / STEP), Math.round((mz - box.z0) / STEP)];
  const sp = mapOf(world.foregate.spawn);
  const [si, sj] = cell(sp.x, sp.z);
  const seen = new Uint8Array(nx * nz);
  const queue = [sj * nx + si];
  seen[queue[0]] = 1;
  while (queue.length) {
    const k = queue.pop();
    const i = k % nx;
    const j = (k - i) / nx;
    for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const a = i + di;
      const b = j + dj;
      if (a < 0 || b < 0 || a >= nx || b >= nz) continue;
      const q = b * nx + a;
      if (!seen[q] && open[q]) {
        seen[q] = 1;
        queue.push(q);
      }
    }
  }
  const [gi, gj] = cell(GATES.south.x, GATES.south.z);
  check("a walk from the Foregate's spawn reaches the South Gate's sill (r 0.35, 0.35 grid, every collider)", open[sj * nx + si] === 1 && seen[gj * nx + gi] === 1, `spawn open ${open[sj * nx + si] === 1}, ${seen.reduce((a, b) => a + b, 0)} spots reached${wallsUp ? ` (the city on: ${wallsUp} shut gates' bars set aside, the wall counted)` : ''}`);

  // the rider: three circles r 0.31 along a body 2.6 long, up the new stretch's middle
  let blocked = null;
  for (let d = OLD_LENGTH; d <= ROAD.length && !blocked; d += 0.1) {
    const p = ROAD.at(d);
    for (const s of [-0.99, 0, 0.99]) {
      const x = p.x + p.dx * s;
      const z = p.z + p.dz * s;
      const c = local.find((k) => hits(k, x, z, 0.31));
      if (c) {
        blocked = { d, c };
        break;
      }
    }
  }
  check('a rider passes up the new stretch to the sill clear of every collider', !blocked, blocked ? `${(blocked.d - OLD_LENGTH).toFixed(1)} along, ${JSON.stringify(blocked.c)}` : `${(ROAD.length - OLD_LENGTH).toFixed(1)} long`);
  const sign = at(SIGN.x, SIGN.z);
  const post = colliders.find((c) => c.r === 0.3 && Math.hypot(c.x - sign.x, c.z - sign.z) < 1e-6);
  check("the Foregate's signpost stands where it stood, map (1.34, -20.5) r 0.3", !!post, post ? `(${mapOf(post).x.toFixed(2)}, ${mapOf(post).z.toFixed(2)})` : 'gone');
  // the new stretch's own things (the roadside's colliders after the old 111): clear of every other collider by 0.3
  // (a circle of its own grown by 0.3; a rail walked along its middle every 0.1, its half-width grown by 0.3)
  const mine = world.roadside.colliders.slice(111);
  const others = local.filter((c) => !mine.includes(c));
  const spotsOf = (c) => {
    if (c.r !== undefined) return [[c.x, c.z, c.r]];
    const out = [];
    for (let u = -c.halfX; u <= c.halfX + 1e-9; u += 0.1) out.push([c.x + u * c.cos, c.z - u * c.sin, c.halfZ]);
    return out;
  };
  const overlap = mine.filter((c) => spotsOf(c).some(([x, z, r]) => others.some((k) => hits(k, x, z, r + 0.3))));
  check("the new stretch's things stand clear of every other collider by 0.3", overlap.length === 0 && mine.length === 5, `${mine.length} of them (3 trees, a rail, a milestone), ${overlap.length} too close`);
}

// ---------- the triangles ----------
{
  const tris = {};
  scene.traverse((o) => {
    if (o.isMesh && /^terrain-/.test(o.name)) tris[o.name] = (o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count) / 3;
  });
  const total = Object.values(tris).reduce((a, b) => a + b, 0);
  check(`the land: ${total} triangles in ${Object.keys(tris).length} meshes (≤ ${TRIANGLES_MAX})`, total <= TRIANGLES_MAX, Object.entries(tris).map(([k, v]) => `${k.replace('terrain-', '')} ${v}`).join(' · '));
  const moved = Object.entries(VILLAGE_BLOCKS).filter(([k, v]) => tris[k] !== v).map(([k]) => k);
  const bytes = {};
  scene.traverse((o) => {
    if (!o.isMesh || !(o.name in VILLAGE_BLOCKS)) return;
    const k = createHash('sha1');
    for (const a of ['position', 'color']) k.update(Buffer.from(o.geometry.attributes[a].array.buffer));
    bytes[o.name] = k.digest('hex').slice(0, 12);
  });
  const all = createHash('sha1');
  for (const name of Object.keys(VILLAGE_BLOCKS)) all.update(bytes[name] ?? '');
  check("the village's nine blocks: the triangles they had, every vertex and its color", moved.length === 0 && all.digest('hex').slice(0, 16) === H_VILLAGE_BLOCKS, moved.join(', '));
  const grid = tileCellsForBench();
  let far = null;
  scene.traverse((o) => {
    if (o.isMesh && o.name === 'terrain-far') far = o;
  });
  const pos = far.geometry.attributes.position;
  let cityTris = 0;
  let inWalls = 0;
  for (let k = 0; k < pos.count; k += 3) {
    const cx = (pos.getX(k) + pos.getX(k + 1) + pos.getX(k + 2)) / 3;
    const cz = (pos.getZ(k) + pos.getZ(k + 1) + pos.getZ(k + 2)) / 3;
    const i = Math.floor((cx - grid.X0) / grid.TILE);
    const j = Math.floor((cz - grid.Z0) / grid.TILE);
    if (grid.city[j * grid.NX + i]) cityTris++;
    for (const v of [k, k + 1, k + 2]) if (cityGap(pos.getX(v), pos.getZ(v)) < 0) inWalls++;
  }
  check('no tile of the city in terrain-far (and no vertex of it within the walls)', cityTris === 0 && inWalls === 0, `${pos.count / 3} far triangles`);
}

// ---------- the chapwoman's roads ----------
{
  const { ROAD_IN, ROAD_OUT, timetable } = cart;
  check('her roads the lengths they were; she sets out when she did', ROAD_IN.length === CART_IN && ROAD_OUT.length === CART_OUT && timetable().sets === CART_SETS, `in ${ROAD_IN.length.toFixed(3)}, out ${ROAD_OUT.length.toFixed(3)}`);
  // (all but the last 4 paces in and the first 4 out, at her pitch, where she stands in her own cart's colliders —
  // the r 1.5 at the pitch, LAYOUT.cart, and the r 0.9 beside it — as she did at BASE: 276.75…278.5 in, 0…3 out)
  let bad = null;
  for (const [name, road, from, to] of [['in', ROAD_IN, 0, ROAD_IN.length - 4], ['out', ROAD_OUT, 4, ROAD_OUT.length]]) {
    for (let d = from; d <= to && !bad; d += 0.25) {
      const p = road.at(d);
      const c = colliders.find((k) => hits(k, p.x, p.z, 0.3));
      if (c) bad = `${name} at ${d.toFixed(2)}: ${JSON.stringify(c)}`;
    }
  }
  check('her two roads clear of every collider by > 0.3 (her own pitch aside)', !bad, bad ?? '');
}

if (failed.length) {
  console.log(`THE LAND: ${failed.length} failed — ${failed.join('; ')}`);
  process.exit(1);
}
console.log('all good: the land holds the city, and the old world is what it was');
process.exit(0);
