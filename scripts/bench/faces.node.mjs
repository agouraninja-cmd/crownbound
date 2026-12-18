// THE FACES BENCH, in plain node: proves src/scene/martia/faces.js — the geometry writers of the stone city —
// without a browser. A dev tool, not the game. Owner: CITY · FACES (2026-12-07).
//
//   node scripts/bench/faces.node.mjs          → a table of counts, then `all good: …` (exit 0), or every fault (exit 1)
//
// What it proves (docs/martia/briefs/city-faces.md, "Proof"):
//   · over 1,000 seeded lots of every kind, width (6–9), depth (9–12), face, storeys, bare side and arcade flag:
//     triangles a house in HEAD, TAIL and PANES — the mean and the max — within the budgets (fabric ≤ 180 on
//     average and ≤ 400 at most, panes ≤ 30); no NaN; every vertex inside the lot's footprint (nothing beyond its
//     sides — the neighbors' ground — or its back line; over the street ≤ 0.5, and ≤ 1.2 for the furniture: a
//     stall board, an awning, a hanging board); nothing below the ground or above the eave + 4.6; the same lot
//     written twice is the same to the last bit; the window records cover the panes exactly, lit 0…1;
//   · writing 450 houses takes < 150 ms;
//   · CLOSED TO THE EYE: terraces of 4–8 lots (bare where PLAN flags them: the ends and every step down; every
//     fifth with the arcade before it), the wall, a tower, both gates, an arcade (the houses behind it a box), a
//     lamp, a yard wall: thousands of rays from eyes all about (never under the ground) toward points INSIDE the
//     houses' bodies and roofs' voids, the wall, the tower and the gatehouse: each ray must meet a FRONT face before
//     the point (back faces are culled: a ray that reaches the point through back faces alone is a hole the eye
//     sees through — a missing side wall, a roof open at its end, a gap at a step down);
//   · the wall run, the tower, the gate, the arcade, the paving, the lamp, a sign board: their triangles;
//   · the gate: all its stone within WALL.thick / 2 + 0.3 of the wall's line and gate.width / 2 + 4 along it, and
//     its passage EMPTY (no triangle in |along| < width / 2, y 0 … 4.6);
//   · the words: faces.js shows the player NO words (its strings are kinds, keys and errors) — nothing to check
//     with martia-words.mjs; the read boards' words are ASSEMBLE's.
import { performance } from 'node:perf_hooks';
import {
  createSoup, joinSoups, writeLot, writeArcade, writeWallRun, writeTower, writeGate, writePaving, writeLamp,
  writeSignBoard, writeBanner, writeYardWall, writeTerraceEnds, eaveOf, ROOF_ABOVE, PALETTE, PICTOGRAMS, paintPanes,
} from '../../src/scene/martia/faces.js';
import { makeRng } from '../../src/scene/meshUtils.js';

const faults = [];
const fault = (msg) => {
  faults.push(msg);
  if (faults.length <= 40) console.log('  FAULT ' + msg);
};
const outOf = () => ({ head: createSoup(), tail: createSoup(), panes: createSoup() });
const EPS = 1e-6;
const SIGNS = ['loaf', 'tankard', 'boot', 'anvil', 'cog', 'needle', 'fish', 'pot', 'key', 'book'];
const FACES = ['s', 'n', 'e', 'w'];

// ------------------------------------------------------------------------------------------------ the lots
// A lot as PLAN cuts them (city-plan.md: 6–9 wide, 9–12 deep, 2 or 3 storeys about 55 / 45; shops, workshops,
// houses), anywhere in the city's frame, from the bench's own stream.
function lotFrom(rng, i, x0, z0, face, w, d, extra = {}) {
  const alongX = face === 's' || face === 'n';
  const rect = alongX ? { x0, x1: x0 + w, z0, z1: z0 + d } : { x0, x1: x0 + d, z0, z1: z0 + w };
  const k = rng();
  const kind = k < 0.68 ? 'house' : k < 0.88 ? 'shop' : 'workshop';
  return {
    id: `L${i}`, terrace: 'T', block: 'B', ...rect, face, w, d,
    storeys: rng() < 0.55 ? 2 : 3, kind, seed: Math.floor(rng() * 4294967296),
    bareLeft: rng() < 0.3, bareRight: rng() < 0.3, district: 'D',
    sign: kind !== 'house' && rng() < 0.75 ? SIGNS[Math.floor(rng() * SIGNS.length)] : undefined,
    ...extra,
  };
}
const R = makeRng(0xfaced);
const LOTS = [];
for (let i = 0; i < 1000; i++) {
  const face = FACES[i % 4];
  const w = 6 + R() * 3;
  const d = 9 + R() * 3;
  const lot = lotFrom(R, i, -130 + R() * 240, -300 + R() * 260, face, w, d);
  lot.arcade = R() < 0.15;
  LOTS.push(lot);
}
// the lot's local (u along its front from the left, w out of it) from a map point
function localOf(lot, x, z) {
  switch (lot.face) {
    case 's': return [x - lot.x0, z - lot.z1];
    case 'n': return [lot.x1 - x, lot.z0 - z];
    case 'e': return [lot.z1 - z, x - lot.x1];
    default: return [z - lot.z0, lot.x0 - x];
  }
}
const isNum = (a) => {
  for (let i = 0; i < a.length; i++) if (!Number.isFinite(a[i])) return false;
  return true;
};

// ------------------------------------------------------------------------------------------------ 1. every lot
const stats = { all: [], house: [], shop: [], workshop: [] };
const paneTris = [];
let worst = { front: 0, furn: 0, back: 0, side: 0, top: -Infinity, low: Infinity };
for (const lot of LOTS) {
  const out = outOf();
  const res = writeLot(out, lot, { arcade: lot.arcade });
  const fab = out.head.count() + out.tail.count();
  stats.all.push(fab);
  stats[lot.kind].push(fab);
  paneTris.push(out.panes.count());
  if (fab > 400) fault(`${lot.id}: ${fab} fabric triangles (max 400)`);
  if (out.panes.count() > 30) fault(`${lot.id}: ${out.panes.count()} pane triangles (max 30)`);
  for (const s of [out.head, out.tail, out.panes]) {
    if (!isNum(s.positions) || !isNum(s.colors)) fault(`${lot.id}: a NaN or Infinity in a soup`);
  }
  // the footprint, the furniture's ranges excepted from the 0.5 rule (but held to 1.2)
  const furn = { head: [], tail: [] };
  for (const [soup, a, b] of res.furniture) furn[soup].push([a, b]);
  const E = eaveOf(lot.storeys);
  const lim = E + ROOF_ABOVE;
  for (const [name, s] of [['head', out.head], ['tail', out.tail], ['panes', out.panes]]) {
    const p = s.positions;
    for (let v = 0; v < p.length / 3; v++) {
      const [u, w] = localOf(lot, p[v * 3], p[v * 3 + 2]);
      const y = p[v * 3 + 1];
      const isF = (furn[name] ?? []).some(([a, b]) => v >= a && v < b);
      if (u < -EPS || u > lot.w + EPS) { fault(`${lot.id} ${name}: a vertex ${u.toFixed(3)} along — beyond its sides (0…${lot.w.toFixed(2)})`); worst.side = Math.max(worst.side, Math.max(-u, u - lot.w)); }
      if (w < -lot.d - EPS) { fault(`${lot.id} ${name}: a vertex ${(-w).toFixed(3)} deep — behind its back line (${lot.d.toFixed(2)})`); worst.back = Math.max(worst.back, -w - lot.d); }
      if (isF) worst.furn = Math.max(worst.furn, w);
      else worst.front = Math.max(worst.front, w);
      if (w > (isF ? 1.2 : 0.5) + EPS) fault(`${lot.id} ${name}: a vertex ${w.toFixed(3)} over the street (${isF ? 'furniture ≤ 1.2' : '≤ 0.5'})`);
      if (y > lim + EPS) fault(`${lot.id} ${name}: a vertex at ${y.toFixed(3)}, above its eave + 4.6 (${lim.toFixed(2)})`);
      if (y < -EPS) fault(`${lot.id} ${name}: a vertex below the ground (${y})`);
      worst.top = Math.max(worst.top, y - lim);
      worst.low = Math.min(worst.low, y);
    }
  }
  // the windows: they cover the panes, in order, each lit 0…1
  let at = 0;
  for (const rec of res.windows) {
    if (rec.from !== at || rec.to <= rec.from) fault(`${lot.id}: a window record [${rec.from}, ${rec.to}) does not follow ${at}`);
    if (!(rec.lit >= 0 && rec.lit <= 1)) fault(`${lot.id}: a window lit ${rec.lit}`);
    at = rec.to;
  }
  if (at !== out.panes.vertexCount()) fault(`${lot.id}: the windows cover ${at} of ${out.panes.vertexCount()} pane vertices`);
  if (Math.abs(res.eave - E) > EPS) fault(`${lot.id}: eave ${res.eave} is not ${E}`);
  // the same lot twice: the same to the last bit
  const again = outOf();
  const res2 = writeLot(again, lot, { arcade: lot.arcade });
  for (const k of ['head', 'tail', 'panes']) {
    const a = out[k];
    const b = again[k];
    if (a.positions.length !== b.positions.length || a.positions.some((x, i) => x !== b.positions[i]) || a.colors.some((x, i) => x !== b.colors[i])) fault(`${lot.id}: written twice, its ${k} differs`);
  }
  if (JSON.stringify(res.windows) !== JSON.stringify(res2.windows)) fault(`${lot.id}: written twice, its windows differ`);
}
// a lot's look is its own: change one lot's seed and no other lot changes (each draws only from lot.seed)
{
  const a = outOf();
  writeLot(a, LOTS[1]);
  const b = outOf();
  writeLot(outOf(), { ...LOTS[0], seed: LOTS[0].seed ^ 0x5555 });
  writeLot(b, LOTS[1]);
  if (a.head.positions.some((x, i) => x !== b.head.positions[i])) fault('writing another lot first changed a lot');
}
const mean = (a) => a.reduce((s, x) => s + x, 0) / Math.max(1, a.length);
const max = (a) => a.reduce((s, x) => Math.max(s, x), 0);
console.log('lots: 1,000 seeded (68% houses, 20% shops, 12% workshops; 55% 2-storey; 15% arcaded)');
console.log(`  fabric triangles a lot: mean ${mean(stats.all).toFixed(1)}, max ${max(stats.all)}  (houses ${mean(stats.house).toFixed(1)} / ${max(stats.house)}, shops ${mean(stats.shop).toFixed(1)} / ${max(stats.shop)}, workshops ${mean(stats.workshop).toFixed(1)} / ${max(stats.workshop)})`);
console.log(`  pane triangles a lot: mean ${mean(paneTris).toFixed(1)}, max ${max(paneTris)}`);
console.log(`  furthest out over the street: ${worst.front.toFixed(3)} (furniture ${worst.furn.toFixed(3)}); beyond a side ${worst.side.toFixed(3)}; behind the back ${worst.back.toFixed(3)}; highest under eave+4.6 by ${(-worst.top).toFixed(3)}; lowest y ${worst.low.toFixed(3)}`);
if (mean(stats.all) > 180) fault(`fabric mean ${mean(stats.all).toFixed(1)} over 180`);

// heads and tails apart (the far view draws the head alone)
{
  let h = 0;
  let t = 0;
  for (const lot of LOTS.slice(0, 400)) {
    const out = outOf();
    writeLot(out, lot, { arcade: lot.arcade });
    h += out.head.count();
    t += out.tail.count();
  }
  console.log(`  of it HEAD ${(h / 400).toFixed(1)} and TAIL ${(t / 400).toFixed(1)} a lot`);
}

// ------------------------------------------------------------------------------------------------ 2. speed
{
  const some = LOTS.slice(0, 450);
  const run = () => {
    const out = outOf();
    const t0 = performance.now();
    for (const lot of some) writeLot(out, lot, { arcade: lot.arcade });
    return [performance.now() - t0, out];
  };
  const [cold] = run();
  let best = Infinity;
  let last;
  for (let i = 0; i < 5; i++) {
    const [ms, out] = run();
    best = Math.min(best, ms);
    last = out;
  }
  const t0 = performance.now();
  const g = joinSoups([last.head, last.tail]);
  const gp = last.panes.toGeometry();
  const joinMs = performance.now() - t0;
  console.log(`speed: 450 houses written in ${cold.toFixed(1)} ms cold, ${best.toFixed(1)} ms warm; joined into geometry in ${joinMs.toFixed(1)} ms (${g.attributes.position.count / 3} + ${gp.attributes.position.count / 3} triangles)`);
  if (cold > 150) fault(`writing 450 houses took ${cold.toFixed(1)} ms (≤ 150)`);
  if (g.userData.head !== last.head.vertexCount()) fault('joinSoups: userData.head is not the head soup\'s vertex count');
  // the night repaint touches only the panes it is given
  const col = gp.attributes.color.array;
  const before = col.slice();
  paintPanes(col, [{ from: 0, to: 3, lit: 1, base: PALETTE.glass }], 1);
  if (col.slice(9).some((x, i) => x !== before[9 + i])) fault('paintPanes painted beyond its window');
}

// ------------------------------------------------------------------------------------------------ 3. closed to the eye
// Every triangle of some soups, with its plane (its normal by its winding: the side it shows).
function trisOf(...soups) {
  const out = [];
  for (const s of soups) {
    const p = s.positions;
    for (let i = 0; i < p.length; i += 9) {
      const a = [p[i], p[i + 1], p[i + 2]];
      const e1 = [p[i + 3] - a[0], p[i + 4] - a[1], p[i + 5] - a[2]];
      const e2 = [p[i + 6] - a[0], p[i + 7] - a[1], p[i + 8] - a[2]];
      const n = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]];
      if (Math.hypot(...n) < 1e-10) continue;
      out.push({ a, e1, e2, n, src: `${soups.indexOf(s)}:${i / 9}`, lo: [Math.min(p[i], p[i + 3], p[i + 6]), Math.min(p[i + 1], p[i + 4], p[i + 7]), Math.min(p[i + 2], p[i + 5], p[i + 8])], hi: [Math.max(p[i], p[i + 3], p[i + 6]), Math.max(p[i + 1], p[i + 4], p[i + 7]), Math.max(p[i + 2], p[i + 5], p[i + 8])] });
    }
  }
  return out;
}
// Möller–Trumbore, both faces; t in (0, tMax). What the eye sees along a ray is its first FRONT face (a back face is
// culled: the eye looks through it). Returns the nearest front face, and how many back faces lie before it.
function firstFront(tris, o, d, tMax) {
  let best = Infinity;
  let which = null;
  for (const tr of tris) {
    if (tr.n[0] * d[0] + tr.n[1] * d[1] + tr.n[2] * d[2] >= 0) continue; // a back face: culled
    const { a, e1, e2 } = tr;
    const px = d[1] * e2[2] - d[2] * e2[1];
    const py = d[2] * e2[0] - d[0] * e2[2];
    const pz = d[0] * e2[1] - d[1] * e2[0];
    const det = e1[0] * px + e1[1] * py + e1[2] * pz;
    if (Math.abs(det) < 1e-12) continue;
    const inv = 1 / det;
    const sx = o[0] - a[0], sy = o[1] - a[1], sz = o[2] - a[2];
    const u = (sx * px + sy * py + sz * pz) * inv;
    if (u < -1e-9 || u > 1 + 1e-9) continue;
    const qx = sy * e1[2] - sz * e1[1];
    const qy = sz * e1[0] - sx * e1[2];
    const qz = sx * e1[1] - sy * e1[0];
    const v = (d[0] * qx + d[1] * qy + d[2] * qz) * inv;
    if (v < -1e-9 || u + v > 1 + 1e-9) continue;
    const t = (e2[0] * qx + e2[1] * qy + e2[2] * qz) * inv;
    if (t <= 1e-7 || t >= tMax || t >= best) continue;
    best = t;
    which = tr;
  }
  return which ? { t: best, which } : null;
}
// Rays toward each point INSIDE a closed thing from eyes all about it (never under the ground): the eye must meet a
// front face before the point. Reaching it through nothing but back faces (or nothing at all) is a hole — the eye
// would look into the house and out through its far side.
function closure(name, tris, targets, rng, perTarget = 24) {
  let rays = 0;
  let open = 0;
  const shown = [];
  for (const tg of targets) {
    for (let i = 0; i < perTarget; i++) {
      // a direction from the point out to the eye: from 40° below the horizon to 80° above it, any bearing
      const az = rng() * Math.PI * 2;
      const el = -0.7 + rng() * 2.1;
      const dir = [Math.cos(az) * Math.cos(el), Math.sin(el), Math.sin(az) * Math.cos(el)];
      const dist = 60;
      const o = [tg[0] + dir[0] * dist, tg[1] + dir[1] * dist, tg[2] + dir[2] * dist];
      if (o[1] < 0.3) continue; // an eye under the ground sees the open bottoms, as it should
      rays++;
      const d = [-dir[0], -dir[1], -dir[2]];
      if (!firstFront(tris, o, d, dist - 1e-4)) {
        open++;
        if (shown.length < 4) shown.push(`open to ${tg.map((x) => x.toFixed(3)).join(',')} from ${o.map((x) => x.toFixed(3)).join(',')}`);
      }
    }
  }
  console.log(`  ${name}: ${rays} rays to ${targets.length} points inside — ${open} saw in`);
  if (open) fault(`${name}: not closed to the eye (${open} rays saw in): ${shown.join('; ')}`);
}

console.log('closed to the eye:');
{
  const rng = makeRng(0xc105ed);
  let total = 0;
  for (let k = 0; k < 40; k++) {
    // a terrace of 4–8 lots along a front, bare where PLAN flags them
    const face = FACES[k % 4];
    const n = 4 + Math.floor(rng() * 5);
    const d = 9 + rng() * 3;
    const arcade = k % 5 === 4;
    const lots = [];
    let a = 0;
    const widths = Array.from({ length: n }, () => 6 + rng() * 3);
    const total_ = widths.reduce((s, x) => s + x, 0);
    // terrace rect, and its lots from the viewer's left to right along the front
    const x0 = -40;
    const z0 = -200;
    const alongX = face === 's' || face === 'n';
    const T = alongX ? { x0, x1: x0 + total_, z0, z1: z0 + d } : { x0, x1: x0 + d, z0, z1: z0 + total_ };
    for (let i = 0; i < n; i++) {
      const w = widths[i];
      // left to right as the man in the street sees it: s → +x, n → −x, e → −z, w → +z
      let rect;
      if (face === 's') rect = { x0: T.x0 + a, x1: T.x0 + a + w, z0: T.z0, z1: T.z1 };
      else if (face === 'n') rect = { x0: T.x1 - a - w, x1: T.x1 - a, z0: T.z0, z1: T.z1 };
      else if (face === 'e') rect = { x0: T.x0, x1: T.x1, z0: T.z1 - a - w, z1: T.z1 - a };
      else rect = { x0: T.x0, x1: T.x1, z0: T.z0 + a, z1: T.z0 + a + w };
      const lot = lotFrom(rng, i, 0, 0, face, w, d);
      Object.assign(lot, rect, { w, d });
      lots.push(lot);
      a += w;
    }
    for (let i = 0; i < n; i++) {
      const me = lots[i].storeys;
      lots[i].bareLeft = i === 0 || lots[i - 1].storeys < me;
      lots[i].bareRight = i === n - 1 || lots[i + 1].storeys < me;
    }
    const out = outOf();
    const targets = [];
    for (const lot of lots) {
      const res = writeLot(out, lot, { arcade });
      const E = res.eave;
      const wb = -lot.d + 0.08;
      const toMap = (u, y, w) => {
        if (face === 's') return [lot.x0 + u, y, lot.z1 + w];
        if (face === 'n') return [lot.x1 - u, y, lot.z0 - w];
        if (face === 'e') return [lot.x1 + w, y, lot.z1 - u];
        return [lot.x0 - w, y, lot.z0 + u];
      };
      for (let j = 0; j < 3; j++) targets.push(toMap(0.1 + rng() * (lot.w - 0.2), 0.1 + rng() * (E - 0.2), wb + 0.1 + rng() * (-wb - 0.2)));
      // and one in the roof's void, over the middle of the lot
      targets.push(toMap(lot.w / 2 - 0.4 + rng() * 0.8, E + 0.05 + rng() * 0.5, (0.2 + wb) / 2 - 0.4 + rng() * 0.8));
    }
    if (writeTerraceEnds(out, T, lots) !== 0) fault('writeTerraceEnds wrote a wall on a terrace whose ends are bare');
    if (arcade) {
      // the arcade stands on the street in front of the lots (5 deep)
      const r = face === 's' ? { x0: T.x0, x1: T.x1, z0: T.z1, z1: T.z1 + 5 } : face === 'n' ? { x0: T.x0, x1: T.x1, z0: T.z0 - 5, z1: T.z0 } : face === 'e' ? { x0: T.x1, x1: T.x1 + 5, z0: T.z0, z1: T.z1 } : { x0: T.x0 - 5, x1: T.x0, z0: T.z0, z1: T.z1 };
      writeArcade(out, r.x0, r.x1, r.z0, r.z1, face, Math.round(total_ / 4.2), { seed: k });
    }
    total += targets.length;
    closure(`terrace ${k} (${face}, ${n} lots${arcade ? ', arcaded' : ''})`, trisOf(out.head, out.tail, out.panes), targets, rng, 30);
  }
}

// ------------------------------------------------------------------------------------------------ 4. the wall, a tower, a gate
const WALL = { thick: 2.4, height: 7, runs: [], towers: [] };
console.log('the wall:');
{
  const out = outOf();
  const run = { x0: 10, x1: 60, z0: -25.2, z1: -22.8 }; // a stretch of the south wall, 50 long
  writeWallRun(out, run, WALL);
  const n = out.head.count() + out.tail.count();
  console.log(`  a run of 50: ${n} triangles (${((n / 50) * 10).toFixed(1)} a stretch of 10; ~46 the budget)`);
  if ((n / 50) * 10 > 60) fault(`the wall: ${((n / 50) * 10).toFixed(1)} triangles a stretch of 10`);
  const rng = makeRng(0x3a11);
  const targets = Array.from({ length: 30 }, () => [12 + rng() * 46, 0.2 + rng() * 5, -24 - 0.9 + rng() * 1.6]);
  closure('a wall run', trisOf(out.head, out.tail), targets, rng, 30);
  // The breastwork above the walk is visible from the street even when
  // distant detail is culled. Check the supporting stone under the merlons.
  const parapet = Array.from({ length: 16 }, (_, i) => [12.5 + 3 * i, WALL.height - 1, run.z1 - .25]);
  closure('the parapet', trisOf(out.head), parapet, rng, 30);
  // a west run, the outside to −x
  const o2 = outOf();
  writeWallRun(o2, { x0: -141.2, x1: -138.8, z0: -200, z1: -150 }, WALL);
  closure('a west run', trisOf(o2.head, o2.tail), Array.from({ length: 20 }, () => [-140 - 0.6 + rng() * 1.2, 0.2 + rng() * 5, -198 + rng() * 46]), rng, 30);
}
{
  const out = outOf();
  const tower = { mx: -60, mz: -24, r: 3.2 };
  writeTower(out, tower, WALL);
  const n = out.head.count() + out.tail.count();
  console.log(`  a tower: ${n} triangles (~120 the budget)`);
  if (n > 180) fault(`a tower: ${n} triangles`);
  const rng = makeRng(0x70e);
  const targets = Array.from({ length: 30 }, () => {
    const a = rng() * Math.PI * 2;
    const r = rng() * 2.5;
    return [tower.mx + Math.cos(a) * r, 0.2 + rng() * 8.5, tower.mz + Math.sin(a) * r];
  });
  closure('a tower', trisOf(out.head, out.tail), targets, rng, 30);
  // every tower position flies or not by its own hash; count the flags over a ring
  let flags = 0;
  for (let i = 0; i < 24; i++) {
    const o = outOf();
    if (writeTower(o, { mx: Math.cos(i) * 100, mz: -160 + Math.sin(i) * 120, r: 3.2 }, WALL).flag) flags++;
  }
  console.log(`  flags on ${flags} of 24 towers`);
}
for (const [name, gate] of [['the South Gate', { x: 0, z: -24, width: 7, mx: 0, mz: -24, face: 's' }], ['the North Gate', { x: 0, z: -310, width: 7, mx: 0, mz: -310, face: 'n' }]]) {
  const out = outOf();
  writeGate(out, gate, WALL);
  const n = out.head.count() + out.tail.count();
  console.log(`  ${name}: ${n} triangles (≤ 1,500)`);
  if (n > 1500) fault(`${name}: ${n} triangles`);
  const across = WALL.thick / 2 + 0.3;
  const along = gate.width / 2 + 4;
  let maxA = 0;
  let maxL = 0;
  let inPassage = 0;
  let lowY = Infinity;
  for (const s of [out.head, out.tail, out.panes]) {
    const p = s.positions;
    for (let i = 0; i < p.length; i += 3) {
      const l = Math.abs(p[i] - gate.mx); // both gates' walls run east–west
      const c = Math.abs(p[i + 2] - gate.mz);
      maxA = Math.max(maxA, c);
      maxL = Math.max(maxL, l);
      lowY = Math.min(lowY, p[i + 1]);
    }
    // a triangle in the passage: any part of it in |along| < width/2 − 1e-4, y 0 … 4.6 (box against triangle)
    for (let i = 0; i < p.length; i += 9) {
      const xs = [p[i], p[i + 3], p[i + 6]].map((x) => x - gate.mx);
      const ys = [p[i + 1], p[i + 4], p[i + 7]];
      if (triInBox(xs, ys, gate.width / 2 - 1e-4, 4.6)) inPassage++;
    }
  }
  console.log(`  ${name}: stone to ${maxA.toFixed(3)} across the line (≤ ${across}) and ${maxL.toFixed(3)} along (≤ ${along}); ${inPassage} triangles in the passage`);
  if (maxA > across + EPS) fault(`${name}: stone ${maxA.toFixed(3)} across the wall's line`);
  if (maxL > along + EPS) fault(`${name}: stone ${maxL.toFixed(3)} along the wall`);
  if (inPassage) fault(`${name}: ${inPassage} triangles in the passage`);
  if (lowY < -EPS) fault(`${name}: below the ground`);
  const rng = makeRng(0x6a7e);
  const sgn = gate.face === 's' ? 1 : -1;
  const targets = Array.from({ length: 30 }, () => {
    const side = rng() < 0.5 ? -1 : 1;
    return [gate.mx + side * (3.7 + rng() * 2.6), 0.2 + rng() * 9, gate.mz + sgn * (-1.1 + rng() * 2.2)];
  });
  for (let i = 0; i < 10; i++) targets.push([gate.mx - 3 + rng() * 6, 8.5 + rng() * 0.8, gate.mz - 1.1 + rng() * 2.2]);
  closure(name, trisOf(out.head, out.tail), targets, rng, 30);
}
// is any part of a triangle (in the plane x–y: along the wall, up) inside |x| < hx, 0 < y < hy? (its z is
// anything: the passage runs right through the wall)
function triInBox(xs, ys, hx, hy) {
  // clip the triangle to the box (Sutherland–Hodgman) and see if anything is left with an area or a point
  let poly = xs.map((x, i) => [x, ys[i]]);
  const clip = (inside, cut) => {
    const out = [];
    for (let i = 0; i < poly.length; i++) {
      const a = poly[i];
      const b = poly[(i + 1) % poly.length];
      const ia = inside(a);
      const ib = inside(b);
      if (ia) out.push(a);
      if (ia !== ib) out.push(cut(a, b));
    }
    poly = out;
  };
  const lerpAt = (a, b, k, v) => {
    const t = (v - a[k]) / (b[k] - a[k]);
    return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  };
  clip((p) => p[0] > -hx, (a, b) => lerpAt(a, b, 0, -hx));
  if (poly.length) clip((p) => p[0] < hx, (a, b) => lerpAt(a, b, 0, hx));
  if (poly.length) clip((p) => p[1] > 1e-4, (a, b) => lerpAt(a, b, 1, 1e-4));
  if (poly.length) clip((p) => p[1] < hy, (a, b) => lerpAt(a, b, 1, hy));
  return poly.length > 0;
}

// ------------------------------------------------------------------------------------------------ 5. the rest
console.log('the rest:');
{
  const out = outOf();
  const bays = 12;
  const r = writeArcade(out, 11, 16, -150, -100, 'w', bays, { seed: 7 });
  const n = out.head.count() + out.tail.count();
  console.log(`  an arcade of ${bays} bays (with its two ends and ${r.windows.length / 4} lanterns): ${n} triangles, ${(n / bays).toFixed(1)} a bay (~40 the budget); ${out.panes.count()} pane triangles`);
  if (n / bays > 60) fault(`the arcade: ${(n / bays).toFixed(1)} triangles a bay`);
  // its arches: a man (to 2.2) walks under the front between the piers — nothing of the arcade in the band
  // just behind its front at the middle of a bay below 2.25
  const p = [...out.head.positions, ...out.tail.positions];
  let low = 0;
  for (let b = 0; b < bays; b++) {
    const zc = -150 + (50 * (b + 0.5)) / bays;
    for (let i = 0; i < p.length; i += 9) {
      const xs = [p[i], p[i + 3], p[i + 6]];
      const ys = [p[i + 1], p[i + 4], p[i + 7]];
      const zs = [p[i + 2], p[i + 5], p[i + 8]];
      if (Math.max(...xs) < 11 || Math.min(...xs) > 16) continue;
      if (Math.min(...zs) < zc + 0.6 && Math.max(...zs) > zc - 0.6 && Math.min(...ys) < 2.25 && Math.max(...xs) > 11.1 && Math.min(...xs) < 11.5) low++;
    }
  }
  if (low) fault(`the arcade: ${low} triangles lower than 2.25 in a bay's middle`);
  // the houses behind it, as a plain box, close its back
  const houses = createSoup();
  const box = (x0, x1, y1, z0, z1) => {
    houses.quad([x0, 0, z1], [x0, 0, z0], [x0, y1, z0], [x0, y1, z1], 0xffffff); // −x
    houses.quad([x1, 0, z0], [x1, 0, z1], [x1, y1, z1], [x1, y1, z0], 0xffffff); // +x
    houses.quad([x0, 0, z0], [x1, 0, z0], [x1, y1, z0], [x0, y1, z0], 0xffffff); // −z
    houses.quad([x1, 0, z1], [x0, 0, z1], [x0, y1, z1], [x1, y1, z1], 0xffffff); // +z
    houses.quad([x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0], 0xffffff); // up
  };
  box(16, 26, 9, -150, -100);
  closure('an arcade (its roof void)', trisOf(out.head, out.tail, houses), Array.from({ length: 20 }, (_, i) => [11.7 + (i % 4) * 1.1, 4.0 + (i % 3) * 0.05, -148 + i * 2.3]), makeRng(9), 30);
}
for (const kind of ['street', 'square', 'strip', 'walk', 'yard']) {
  const s = createSoup();
  const rect = kind === 'strip' ? { x0: -11, x1: 11, z0: -152, z1: -48 } : kind === 'square' ? { x0: -20, x1: 20, z0: -60, z1: -30 } : { x0: -30, x1: 30, z0: -90, z1: -78 };
  writePaving(s, rect, kind, 3);
  const area = (rect.x1 - rect.x0) * (rect.z1 - rect.z0);
  let lo = Infinity;
  let hi = -Infinity;
  let outside = 0;
  for (let i = 0; i < s.positions.length; i += 3) {
    lo = Math.min(lo, s.positions[i + 1]);
    hi = Math.max(hi, s.positions[i + 1]);
    if (s.positions[i] < rect.x0 - EPS || s.positions[i] > rect.x1 + EPS || s.positions[i + 2] < rect.z0 - EPS || s.positions[i + 2] > rect.z1 + EPS) outside++;
  }
  console.log(`  paving '${kind}' ${rect.x1 - rect.x0} × ${rect.z1 - rect.z0}: ${s.count()} triangles (${((s.count() / area) * 9).toFixed(2)} a 3 × 3 cell), y ${lo.toFixed(2)}…${hi.toFixed(2)}`);
  if (Math.abs(lo - 0.03) > 1e-6) fault(`paving ${kind}: its lowest is ${lo}, not 0.03 proud`);
  if (outside) fault(`paving ${kind}: ${outside} vertices outside its rect`);
  if ((s.count() / area) * 9 > 3.2) fault(`paving ${kind}: ${((s.count() / area) * 9).toFixed(2)} triangles a cell`);
  // all of it faces up (the curbs' faces aside)
  let down = 0;
  const p = s.positions;
  for (let i = 0; i < p.length; i += 9) {
    const ny = (p[i + 5] - p[i + 2]) * (p[i + 6] - p[i]) - (p[i + 3] - p[i]) * (p[i + 8] - p[i + 2]);
    if (ny < -1e-9) down++;
  }
  if (down) fault(`paving ${kind}: ${down} triangles face down`);
}
{
  const out = outOf();
  const r = writeLamp(out, 3, -60);
  const n = out.head.count() + out.tail.count();
  console.log(`  a lamp: ${n} triangles and ${out.panes.count()} of glass (~40 the budget), lit ${r.windows.map((w) => w.lit).join(',')}`);
  if (n + out.panes.count() > 60) fault(`a lamp: ${n} + ${out.panes.count()} triangles`);
  closure('a lamp', trisOf(out.head, out.tail, out.panes), [[3, 3.35, -60], [3, 0.2, -60], [3, 2, -60]], makeRng(5), 30);
}
{
  for (const face of FACES) {
    const out = outOf();
    const r = writeSignBoard(out, 5, -70, face, 'book');
    const n = out.tail.count() + out.head.count();
    const b = r.board;
    const ok = Number.isFinite(b.mx) && Number.isFinite(b.my) && Number.isFinite(b.mz) && b.w > 0 && b.h > 0;
    if (!ok) fault(`a sign board (${face}): its board is not told`);
    const fwd = [Math.sin(b.facingMap), Math.cos(b.facingMap)];
    const dx = b.mx - 5;
    const dz = b.mz - -70;
    if (dx * fwd[0] + dz * fwd[1] < 0.01) fault(`a sign board (${face}): its front is not toward its facing`);
    if (face === 's') console.log(`  a sign board with a pictogram: ${n} triangles; its board ${b.w} × ${b.h} at y ${b.my.toFixed(2)}, its front ${(dx * fwd[0] + dz * fwd[1]).toFixed(3)} out`);
  }
  const out = outOf();
  writeBanner(out, { mx: 0, mz: -30, y: 6, face: 's', device: 'beast', seed: 1 });
  console.log(`  a banner (a beast): ${out.tail.count()} triangles`);
  const yw = outOf();
  writeYardWall(yw, { x0: 0, x1: 12, z0: -100.3, z1: -99.7 }, { seed: 2 });
  console.log(`  a yard wall of 12: ${yw.head.count() + yw.tail.count()} triangles`);
  closure('a yard wall', trisOf(yw.head, yw.tail), Array.from({ length: 10 }, (_, i) => [0.5 + i * 1.1, 1.2, -100]), makeRng(4), 30);
}
{
  // every pictogram on a shop's hanging board, both faces, and a lot asked for each
  const rng = makeRng(77);
  for (const sign of SIGNS) {
    if (!PICTOGRAMS.includes(sign)) fault(`no pictogram '${sign}'`);
    const lot = lotFrom(rng, 0, 0, 0, 's', 7, 10, { kind: 'shop', sign });
    const out = outOf();
    writeLot(out, lot);
  }
}

// ------------------------------------------------------------------------------------------------ the end
if (faults.length) {
  console.log(`\n${faults.length} fault(s)`);
  process.exit(1);
}
console.log(`\nall good: 1,000 lots within the budgets (fabric ${mean(stats.all).toFixed(0)} a lot on average, ${max(stats.all)} at most; panes ${max(paneTris)} at most), inside their footprints, the same each time; 450 written well under 150 ms; terraces, the wall, a tower, both gates, an arcade, a lamp and a yard wall closed to the eye; both gates' passages empty and their stone within its limits`);
