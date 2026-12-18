// THE CITY OF MARTIA, PROVED IN PLAIN NODE (a dev tool, not the game). Owner: CITY (CITY-assemble, 2026-12-07).
//   node scripts/bench/martia-node.mjs            one `all good: …` line at the end, or the faults and exit 1
// It builds the whole world as main.js does (gate.js's switch on), loads the REAL city through world.martia.load()
// and proves, against the colliders a man and a horse meet:
//   · the plan's own bench passes (scripts/bench/plan.node.mjs, run as it is);
//   · the city builds, with ≤ 1,500 colliders in all (the six sites' included) and ≤ 700 of the city's own;
//   · ON FOOT (a circle r 0.35 on a 0.35 grid, against the colliders floors.js `reaches(c, 0)` lets meet him: he
//     walks under a lintel): from outside the South Gate the flood reaches every LOT site's door, every stall pitch,
//     the North Gate and NORTH_ROAD beyond it, and finds NO way out of the walls but the two gates; every cell it
//     cannot reach inside the walls is listed as a POCKET with its block or site and area, and each must lie
//     wholly inside one 'houses' BLOCK (a yard) or one LOT site's rect (its builder's ground);
//   · ON HORSEBACK (three circles r 0.31 in line, 0.493 apart — maps/player.md §1, §6 — each tested with
//     combat/bump.js solidAt(list, x, z, 0.31), on a 0.5 grid in 8 headings): `list` is the colliders a body of
//     2.6 meets — floors.js reaches(c, 0, 2.6), CORE-body's rule as player.js's ride probes ask it (RULINGS R10)
//     — handed over as COPIES WITHOUT their y0 / y1, because FIGHT's solidAt reads heights for a body on the
//     ground and would pass under a lintel a rider meets. She reaches every `ride` street and square and the
//     racecourse's gate, and NO arcaded walk;
//   · every crowd LANE's band is clear of every collider a man meets (the crowd reads no colliders);
//   · no lamp, read board or piece of the city's dressing stands in a `keep` rect of plan.SITES (RULINGS R28);
//   · the triangles a block (a housing block ≤ 64 across) and a house's average; the build's time;
//   · the village's and the roadside's colliders are those of scripts/bench/martia-baseline.json, entry by entry;
//   · no addXp / streak / stamina grant anywhere under src/martia/ and src/scene/martia/ (the sacred rule);
//   · every word of Martia written by CITY (the read boards' words, the north road's label) passes checkLine.
// The clock is held at 2026-12-07 13:00, as martia-baseline.mjs holds it. Runs in about a minute.
import './ascent-dom.mjs';
import { spawnSync } from 'node:child_process';
import { readFileSync, readdirSync, statSync } from 'node:fs';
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

// ---------- the plan's own bench ----------
{
  const run = spawnSync(process.execPath, [path.join(HERE, 'plan.node.mjs')], { cwd: ROOT, encoding: 'utf8', timeout: 120000 });
  const last = (run.stdout ?? '').trim().split('\n').at(-1) ?? '';
  want(run.status === 0 && last.startsWith('all good'), `the plan's bench (plan.node.mjs) did not pass: ${last.slice(0, 200)}`);
  say(`plan.node.mjs: ${last.slice(0, 110)}…`);
}

const THREE = await import('three');
const { buildWorld } = await import('../../src/scene/world.js');
const { toWorld } = await import('../../src/scene/realm.js');
const LAND = await import('../../src/scene/martiaLand.js');
const { PLAN, stallRect } = await import('../../src/scene/martia/plan.js');
const GATE = await import('../../src/scene/martia/gate.js');
const { createSoup, writeLot } = await import('../../src/scene/martia/faces.js');
const { solidAt } = await import('../../src/combat/bump.js');
const { reaches } = await import('../../src/scene/floors.js');
const { checkLine } = await import('./martia-words.mjs');
const S = await import('../../src/state/state.js');

// ---------- the world, as main.js builds it, and the real city loaded in it ----------
S.loadState();
const now = new Date();
const scene = new THREE.Scene();
const world = buildWorld(scene, () => now, () => now, { village: 'in', flaxwife: 'in', clerkwife: 'in', farmer: 'in' });
want(GATE.CITY_BUILT === true, 'gate.js CITY_BUILT is not on');
const tLoad = performance.now();
const city = await world.martia.load();
const loadMs = performance.now() - tLoad;
const st = city.stats();
const { CITY, GATES, NORTH_ROAD } = LAND;
const { SITES, BLOCKS, STREETS, SQUARES, LANES, LAMPS, SIGNS, STALLS, LOTS, TERRACES } = PLAN;
want(city.colliders.length <= 1500, `the city has ${city.colliders.length} colliders (1,500 at most, the sites' own included)`);
want(st.cityColliders <= 700, `the city's own colliders are ${st.cityColliders} (700 at most)`);
say(`the city: ${city.colliders.length} colliders (${st.cityColliders} its own: ${Object.entries(st.collidersByKind).map(([k, n]) => `${k} ${n}`).join(', ')}); built in ${st.buildMs} ms of work (${loadMs.toFixed(0)} ms from load() to the handle; the longest step ${st.longestStep.ms} ms, ${st.longestStep.what})`);

// ---------- the colliders a man and a horse meet, bucketed by the world's 4 × 4 cells ----------
const all = world.colliders;
const man = all.filter((c) => reaches(c, 0));
// RULINGS R10: what a horse with him up meets is CORE-body's reaches(c, 0, body) with the ride probes' body (player.js
// RIDE_BODY, 2.6; the integration put the real function here in place of the builder's stand-in) — given as copies
// without their heights, because FIGHT's solidAt reads heights for a body on the ground (a man's 1.45)
const RIDE_BODY = 2.6; // (player.js's own, not exported: a horse with him up)
const horse = all.filter((c) => reaches(c, 0, RIDE_BODY)).map(({ y0, y1, ...rest }) => rest);
const CELL = 4;
function bucketsOf(list) {
  const map = new Map();
  for (const c of list) {
    let x0;
    let x1;
    let z0;
    let z1;
    if (c.r !== undefined) [x0, x1, z0, z1] = [c.x - c.r, c.x + c.r, c.z - c.r, c.z + c.r];
    else if (c.cos !== undefined) {
      const ex = Math.abs(c.cos) * c.halfX + Math.abs(c.sin) * c.halfZ;
      const ez = Math.abs(c.sin) * c.halfX + Math.abs(c.cos) * c.halfZ;
      [x0, x1, z0, z1] = [c.x - ex, c.x + ex, c.z - ez, c.z + ez];
    } else [x0, x1, z0, z1] = [c.minX, c.maxX, c.minZ, c.maxZ];
    if (x1 - x0 > 400 || z1 - z0 > 400) continue; // (nothing of the city's is so big; a realm's bound is not ours)
    for (let i = Math.floor((x0 - 1) / CELL); i <= Math.floor((x1 + 1) / CELL); i++) {
      for (let j = Math.floor((z0 - 1) / CELL); j <= Math.floor((z1 + 1) / CELL); j++) {
        const k = `${i},${j}`;
        (map.get(k) ?? map.set(k, []).get(k)).push(c);
      }
    }
  }
  return map;
}
const EMPTY = [];
const near = (map, x, z) => map.get(`${Math.floor(x / CELL)},${Math.floor(z / CELL)}`) ?? EMPTY;
const manB = bucketsOf(man);
const horseB = bucketsOf(horse);
const solidMap = (map, mx, mz, pad) => {
  const w = toWorld(mx, mz);
  return solidAt(near(map, w.x, w.z), w.x, w.z, pad);
};

// ---------- the ground the floods run on: inside the walls, and an apron beyond each gate ----------
const APRON = 6;
const aprons = [
  { x0: GATES.south.x - APRON, x1: GATES.south.x + APRON, z0: CITY.z1, z1: CITY.z1 + APRON },
  { x0: GATES.north.x - APRON, x1: GATES.north.x + APRON, z0: CITY.z0 - APRON, z1: CITY.z0 },
];
const inR = (r, x, z, pad = 0) => x >= r.x0 - pad && x <= r.x1 + pad && z >= r.z0 - pad && z <= r.z1 + pad;
const inCity = (x, z) => x > CITY.x0 && x < CITY.x1 && z > CITY.z0 && z < CITY.z1;
const inApron = (x, z) => aprons.some((a) => inR(a, x, z));
function grid(step) {
  const x0 = CITY.x0 - APRON - 2;
  const z0 = CITY.z0 - APRON - 2;
  const nx = Math.ceil((CITY.x1 - CITY.x0 + 2 * APRON + 4) / step);
  const nz = Math.ceil((CITY.z1 - CITY.z0 + 2 * APRON + 4) / step);
  return { x0, z0, nx, nz, step, at: (i, j) => [x0 + (i + 0.5) * step, z0 + (j + 0.5) * step], cell: (x, z) => [Math.floor((x - x0) / step), Math.floor((z - z0) / step)] };
}

// ---------- ON FOOT ----------
const tFoot = performance.now();
const G = grid(0.35);
const N = G.nx * G.nz;
const freeFoot = new Int8Array(N).fill(-1);
const isFree = (i, j) => {
  const k = j * G.nx + i;
  if (freeFoot[k] < 0) {
    const [x, z] = G.at(i, j);
    freeFoot[k] = solidMap(manB, x, z, 0.35) ? 0 : 1;
  }
  return freeFoot[k] === 1;
};
const reached = new Uint8Array(N);
const leaks = [];
{
  const [si, sj] = G.cell(GATES.south.x, CITY.z1 + 3);
  const queue = new Int32Array(N);
  let head = 0;
  let tail = 0;
  if (isFree(si, sj)) {
    reached[sj * G.nx + si] = 1;
    queue[tail++] = sj * G.nx + si;
  }
  while (head < tail) {
    const k = queue[head++];
    const i = k % G.nx;
    const j = (k - i) / G.nx;
    const [x, z] = G.at(i, j);
    const fromApron = inApron(x, z);
    for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const a = i + di;
      const b = j + dj;
      if (a < 0 || b < 0 || a >= G.nx || b >= G.nz) continue;
      const kk = b * G.nx + a;
      if (reached[kk] || !isFree(a, b)) continue;
      const [ax, az] = G.at(a, b);
      if (!inCity(ax, az) && !inApron(ax, az)) {
        // a step out of the ground: beyond a gate's apron that is the land outside; from anywhere else, a LEAK
        if (!fromApron) leaks.push([x.toFixed(1), z.toFixed(1)]);
        continue;
      }
      reached[kk] = 1;
      queue[tail++] = kk;
    }
  }
}
const reachedAt = (x, z, r = 0.6) => {
  const [ci, cj] = G.cell(x, z);
  const n = Math.ceil(r / G.step);
  for (let i = ci - n; i <= ci + n; i++) for (let j = cj - n; j <= cj + n; j++) if (i >= 0 && j >= 0 && i < G.nx && j < G.nz && reached[j * G.nx + i]) return true;
  return false;
};
want(leaks.length === 0, `on foot the flood leaves the walls ${leaks.length} times but by the gates: first at map ${leaks.slice(0, 3).map((p) => `(${p})`).join(' ')}`);
const OUT = { n: [0, -1], s: [0, 1], e: [1, 0], w: [-1, 0] };
const lotSites = Object.entries(SITES).filter(([, s]) => s.kind === 'lot');
for (const [id, s] of lotSites) {
  const [dx, dz] = OUT[s.face];
  want(reachedAt(s.door.mx + dx * 0.7, s.door.mz + dz * 0.7), `on foot the flood does not reach the door of '${id}' (map ${s.door.mx}, ${s.door.mz})`);
}
for (const s of STALLS) want(reachedAt(s.mx + OUT[s.face][0] * (s.d / 2 + 0.5), s.mz + OUT[s.face][1] * (s.d / 2 + 0.5), 0.8), `on foot the flood does not reach the front of the stall pitch '${s.id}' (map ${s.mx}, ${s.mz})`);
want(reachedAt(GATES.north.x, GATES.north.z), 'on foot the flood does not reach the North Gate');
want(reachedAt(NORTH_ROAD.x, NORTH_ROAD.z), 'on foot the flood does not reach NORTH_ROAD beyond the North Gate');

// the POCKETS: what is free inside the walls and not reached, in pieces, each with its block or site
const houseBlocks = BLOCKS.filter((b) => b.kind === 'houses');
const pockets = [];
{
  const seen = new Uint8Array(N);
  for (let j = 0; j < G.nz; j++) {
    for (let i = 0; i < G.nx; i++) {
      const k = j * G.nx + i;
      if (seen[k] || reached[k]) continue;
      const [x, z] = G.at(i, j);
      if (!inCity(x, z) || !isFree(i, j)) continue;
      const cells = [];
      const stack = [k];
      seen[k] = 1;
      while (stack.length) {
        const q = stack.pop();
        cells.push(q);
        const qi = q % G.nx;
        const qj = (q - qi) / G.nx;
        for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          const a = qi + di;
          const b = qj + dj;
          if (a < 0 || b < 0 || a >= G.nx || b >= G.nz) continue;
          const kk = b * G.nx + a;
          if (seen[kk] || reached[kk]) continue;
          const [ax, az] = G.at(a, b);
          if (!inCity(ax, az) || !isFree(a, b)) continue;
          seen[kk] = 1;
          stack.push(kk);
        }
      }
      const pts = cells.map((q) => G.at(q % G.nx, Math.floor(q / G.nx)));
      const holder = houseBlocks.find((b) => pts.every(([px, pz]) => inR(b, px, pz))) ?? lotSites.map(([sid, s]) => ({ id: sid, ...s })).find((s) => pts.every(([px, pz]) => inR(s, px, pz)));
      const xs = pts.map((p) => p[0]);
      const zs = pts.map((p) => p[1]);
      pockets.push({ in: holder ? (holder.kind === 'houses' ? `block ${holder.id}` : `site ${holder.id}`) : null, area: cells.length * G.step * G.step, at: [Math.min(...xs), Math.max(...xs), Math.min(...zs), Math.max(...zs)].map((v) => v.toFixed(1)) });
    }
  }
}
const stray = pockets.filter((p) => !p.in);
want(stray.length === 0, `${stray.length} walkable pockets lie outside any housing block or LOT site: ${stray.slice(0, 6).map((p) => `${p.area.toFixed(2)} m² at x ${p.at[0]}…${p.at[1]}, z ${p.at[2]}…${p.at[3]}`).join('; ')}`);
const footMs = performance.now() - tFoot;
const reachedN = reached.reduce((a, b) => a + b, 0);
say(`on foot: ${reachedN} cells of 0.35 reached (${(reachedN * 0.1225).toFixed(0)} m²) in ${(footMs / 1000).toFixed(1)} s; no way out but the gates (${leaks.length} leaks); every LOT door (${lotSites.length}), stall pitch (${STALLS.length}), the North Gate and NORTH_ROAD reached`);
say(`pockets (${pockets.length}, ${pockets.reduce((a, p) => a + p.area, 0).toFixed(0)} m² in all): ${pockets.map((p) => `${p.in ?? 'NOWHERE'} ${p.area.toFixed(1)}`).join(', ')}`);

// ---------- ON HORSEBACK ----------
const tHorse = performance.now();
const H = grid(0.5);
const HN = H.nx * H.nz;
const HEADS = 8;
const OFF = 0.493;
const R = 0.31;
const freeHorse = new Int8Array(HN * HEADS).fill(-1);
const hFree = (i, j, h) => {
  const k = (j * H.nx + i) * HEADS + h;
  if (freeHorse[k] < 0) {
    const [x, z] = H.at(i, j);
    const a = (h * Math.PI) / HEADS; // headings over half a turn: a body in line is the same either way
    const dx = Math.cos(a) * OFF;
    const dz = Math.sin(a) * OFF;
    freeHorse[k] = solidMap(horseB, x, z, R) || solidMap(horseB, x + dx, z + dz, R) || solidMap(horseB, x - dx, z - dz, R) ? 0 : 1;
  }
  return freeHorse[k] === 1;
};
const hReached = new Uint8Array(HN * HEADS);
const hCell = new Uint8Array(HN);
let hLeaks = 0;
{
  const [si, sj] = H.cell(GATES.south.x, CITY.z1 + 3);
  const queue = new Int32Array(HN * HEADS);
  let head = 0;
  let tail = 0;
  for (let h = 0; h < HEADS; h++) {
    if (hFree(si, sj, h)) {
      hReached[(sj * H.nx + si) * HEADS + h] = 1;
      queue[tail++] = (sj * H.nx + si) * HEADS + h;
    }
  }
  while (head < tail) {
    const s = queue[head++];
    const h = s % HEADS;
    const c = (s - h) / HEADS;
    const i = c % H.nx;
    const j = (c - i) / H.nx;
    hCell[c] = 1;
    const [x, z] = H.at(i, j);
    const fromApron = inApron(x, z);
    // turn in place, or move a cell any of eight ways at the same heading
    const next = [[i, j, (h + 1) % HEADS], [i, j, (h + HEADS - 1) % HEADS]];
    for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]) next.push([i + di, j + dj, h]);
    for (const [a, b, hh] of next) {
      if (a < 0 || b < 0 || a >= H.nx || b >= H.nz) continue;
      const kk = (b * H.nx + a) * HEADS + hh;
      if (hReached[kk] || !hFree(a, b, hh)) continue;
      const [ax, az] = H.at(a, b);
      if (!inCity(ax, az) && !inApron(ax, az)) {
        if (!fromApron) hLeaks++;
        continue;
      }
      hReached[kk] = 1;
      queue[tail++] = kk;
    }
  }
}
const hReachedIn = (r, inset = 0) => {
  const [i0, j0] = H.cell(r.x0 + inset, r.z0 + inset);
  const [i1, j1] = H.cell(r.x1 - inset, r.z1 - inset);
  for (let i = Math.max(0, i0); i <= Math.min(H.nx - 1, i1); i++) for (let j = Math.max(0, j0); j <= Math.min(H.nz - 1, j1); j++) if (hCell[j * H.nx + i]) return true;
  return false;
};
want(hLeaks === 0, `on horseback the flood leaves the walls ${hLeaks} times but by the gates`);
const rideWays = [...STREETS.filter((s) => s.ride), ...SQUARES.filter((s) => s.ride)];
for (const s of rideWays) want(hReachedIn(s, 0.5), `on horseback she does not reach the ride street '${s.id}'`);
{
  const rc = SITES.racecourse;
  const [dx, dz] = OUT[rc.face];
  const gx = rc.door.mx + dx * 1.5;
  const gz = rc.door.mz + dz * 1.5;
  want(hReachedIn({ x0: gx - 0.75, x1: gx + 0.75, z0: gz - 0.75, z1: gz + 0.75 }), 'on horseback she does not reach the racecourse’s gate');
}
// the arcaded walks, as the city wrote them (stats().arcades: each covered walk before an arcaded terrace — the walk
// may stop short of the terrace's end where a crossing lane passes in the open)
const walks = st.arcades.map((a) => ({ id: a.terrace, x0: a.x0, x1: a.x1, z0: a.z0, z1: a.z1 }));
want(walks.length === TERRACES.filter((t) => t.arcade).length, `${walks.length} arcades written for ${TERRACES.filter((t) => t.arcade).length} arcaded terraces`);
for (const w of walks) want(!hReachedIn(w, 0.3), `on horseback she reaches the arcaded walk before ${w.id}`);
const horseMs = performance.now() - tHorse;
say(`on horseback (R10's rule: ${horse.length} of ${all.length} colliders, heights stripped): ${hCell.reduce((a, b) => a + b, 0)} cells of 0.5 reached in ${(horseMs / 1000).toFixed(1)} s; every ride way (${rideWays.length}) and the racecourse's gate reached; none of the ${walks.length} arcaded walks`);

// ---------- the crowd's lanes: every band clear of what a man meets ----------
{
  let bad = 0;
  const first = [];
  for (const l of LANES) {
    const x0 = Math.min(l.ax, l.bx) - l.half + 0.01;
    const x1 = Math.max(l.ax, l.bx) + l.half - 0.01;
    const z0 = Math.min(l.az, l.bz) - l.half + 0.01;
    const z1 = Math.max(l.az, l.bz) + l.half - 0.01;
    let hit = null;
    for (let x = x0; x <= x1 + 1e-9 && !hit; x += Math.min(0.2, x1 - x0 || 1)) {
      for (let z = z0; z <= z1 + 1e-9 && !hit; z += Math.min(0.2, z1 - z0 || 1)) if (solidMap(manB, x, z, 0)) hit = [x.toFixed(2), z.toFixed(2)];
    }
    if (hit) {
      bad++;
      if (first.length < 5) first.push(`${l.id} at (${hit})`);
    }
  }
  want(bad === 0, `${bad} crowd lanes run into a collider a man meets: ${first.join('; ')}`);
  say(`lanes: ${LANES.length - bad} of ${LANES.length} bands clear of every collider a man meets (sampled every 0.2)`);
}

// ---------- the keeps (RULINGS R28): no lamp, read board or dressing in one ----------
{
  const keeps = Object.entries(SITES).flatMap(([id, s]) => (s.keep ?? []).map((k) => ({ id, ...k })));
  const overlap = (a, b) => a.x0 < b.x1 && a.x1 > b.x0 && a.z0 < b.z1 && a.z1 > b.z0;
  const things = [
    ...LAMPS.map((l, i) => ({ what: `lamp ${i}`, r: { x0: l.mx - 0.2, x1: l.mx + 0.2, z0: l.mz - 0.2, z1: l.mz + 0.2 } })),
    ...SIGNS.map((s) => ({ what: `board ${s.id}`, r: { x0: s.mx - 1.0, x1: s.mx + 1.0, z0: s.mz - 1.0, z1: s.mz + 1.0 } })),
    ...st.dressing.map((d, i) => ({ what: `dressing ${i} (${d.kind}, ${d.block})`, r: d.rect })),
  ];
  const inKeep = things.filter((t) => keeps.some((k) => overlap(t.r, k)));
  want(inKeep.length === 0, `in a keep: ${inKeep.map((t) => t.what).join(', ')}`);
  const inKeepN = inKeep.length;
  // …and the dressing's own pieces clear of every lane's band, every LOT site's ground and apron, and every stall
  const bands = LANES.map((l) => ({ x0: Math.min(l.ax, l.bx) - l.half, x1: Math.max(l.ax, l.bx) + l.half, z0: Math.min(l.az, l.bz) - l.half, z1: Math.max(l.az, l.bz) + l.half }));
  const grounds = lotSites.flatMap(([, s]) => [s, s.apron].filter(Boolean));
  const stalls = STALLS.map((s) => stallRect(s));
  const street = st.dressing.filter((d) => !d.garden);
  const crossed = street.filter((d) => bands.some((b) => overlap(d.rect, b)) || grounds.some((g) => overlap(d.rect, g)) || stalls.some((s) => overlap(d.rect, s)));
  want(crossed.length === 0, `dressing on a lane's band, a LOT site's ground or apron, or a stall: ${crossed.map((d) => `${d.kind} at (${d.mx.toFixed(1)}, ${d.mz.toFixed(1)})`).join(', ')}`);
  const garden = SITES.garden;
  want(st.dressing.filter((d) => d.garden).every((d) => overlap(d.rect, garden) && d.rect.x0 >= garden.x0 && d.rect.x1 <= garden.x1 && d.rect.z0 >= garden.z0 && d.rect.z1 <= garden.z1), 'the garden’s benches and planters do not stand inside the garden');
  say(`keeps: ${keeps.length} keep rects, ${inKeepN ? `${inKeepN} things in them` : 'none'} holds a lamp (${LAMPS.length}), a read board (${SIGNS.length}) or a piece of dressing (${st.dressing.length}: ${['barrel', 'planter', 'bench'].map((k) => `${st.dressing.filter((d) => d.kind === k).length} ${k === 'bench' ? 'benches' : `${k}s`}`).join(', ')}); the street's dressing clear of every band, LOT ground, apron and stall`);
}

// ---------- triangles: a block's, a house's ----------
{
  const per = [];
  city.root.traverse((o) => {
    if (o.isMesh && o.name.startsWith('martia-fabric-')) per.push({ id: o.name.slice('martia-fabric-'.length), tris: o.geometry.attributes.position.count / 3, head: o.geometry.userData.head / 3 });
  });
  const housing = per.filter((p) => houseBlocks.some((b) => b.id === p.id));
  const widest = Math.max(...houseBlocks.map((b) => Math.max(b.x1 - b.x0, b.z1 - b.z0)));
  want(widest <= 64, `a housing block is ${widest.toFixed(1)} across (64 at most)`);
  let lotTris = 0;
  let lotHead = 0;
  let lotMost = 0;
  let lotPanes = 0;
  const displays = [];
  for (const lot of LOTS) {
    const out = { head: createSoup(), tail: createSoup(), panes: createSoup() };
    const { fascia } = writeLot(out, lot, { arcade: !!TERRACES.find((t) => t.id === lot.terrace)?.arcade });
    if (lot.kind === 'shop' || lot.kind === 'workshop') {
      want(fascia?.trade === lot.sign, lot.id + ' trade mark changed');
      if (fascia) displays.push(fascia);
    }
    lotTris += out.head.count() + out.tail.count();
    lotMost = Math.max(lotMost, out.head.count() + out.tail.count());
    lotPanes = Math.max(lotPanes, out.panes.count());
    lotHead += out.head.count();
  }
  const { nameShops } = await import('../../src/scene/martia/shopSigns.js');
  nameShops(displays);
  const { DATA: smith } = await import('../../src/martia/data/smith.js');
  const names = [...displays.map(s => s.text), ...['r1', 'r2', 'r3', 'r4'].map(id => SITES[id].name), smith.labels.name];
  want(names.every(n => !checkLine(n).length) && new Set(names).size === names.length, 'shop names must be distinct and pass the words check');
  const letters = city.root.getObjectByName('martia-trade-names');
  want(letters?.geometry.index.count === names.length * 6, 'every shop and restaurant should have one lettered board');
  const most = housing.reduce((a, b) => (b.tris > a.tris ? b : a), housing[0]);
  const tr = st.triangles;
  say(`triangles: ${housing.length} housing blocks (the widest ${widest.toFixed(1)} across), ${Math.round(housing.reduce((a, b) => a + b.tris, 0) / housing.length)} a block on average, the most ${most.tris} (${most.id}, the wall's pieces and lamps nearest it included); a house ${(lotTris / LOTS.length).toFixed(0)} (its head ${(lotHead / LOTS.length).toFixed(0)}; the most ${lotMost}; panes ${lotPanes} at most) over ${LOTS.length}`);
  say(`triangles by kind: head ${tr.head}, tail ${tr.tail}, panes ${tr.panes}, paving ${tr.paving}, dressing ${tr.dressing}, the garden's trees ${tr.trees}, words ${tr.words}; ${tr.total} in all; ${st.meshes} meshes`);
  // DESIGN §8's kit numbers: a house ≤ 180 fabric triangles on average and 400 at most; its panes ≤ 30
  want(lotTris / LOTS.length <= 180 && lotMost <= 400 && lotPanes <= 30, `a house averages ${(lotTris / LOTS.length).toFixed(0)} fabric triangles (180 at most), the most ${lotMost} (400), its panes ${lotPanes} at most (30)`);
}

// ---------- the build's time ----------
want(st.buildMs <= 1200, `the city took ${st.buildMs} ms of work to build (1,200 at most)`);
say(`build: ${st.buildMs} ms of work (${st.sliced ? `in slices; the longest ${st.longestSliceMs} ms, its longest step ${st.longestStep.ms} ms (${st.longestStep.what})` : 'at once'}); ${st.houses} houses in ${st.terraces} terraces`);

// ---------- the old world: the village's and the roadside's colliders as the baseline has them ----------
{
  const base = JSON.parse(readFileSync(path.join(HERE, 'martia-baseline.json'), 'utf8'));
  const r4 = (v) => (typeof v === 'number' ? Math.round(v * 1e4) / 1e4 : v);
  const FIELDS = { circle: ['x', 'z', 'r'], turned: ['x', 'z', 'halfX', 'halfZ', 'cos', 'sin'], rect: ['minX', 'maxX', 'minZ', 'maxZ'] };
  const shapeOf = (c) => (c.r !== undefined ? 'circle' : c.cos !== undefined ? 'turned' : 'rect');
  const dump = (c, i) => {
    const shape = shapeOf(c);
    const out = { i, shape };
    for (const k of FIELDS[shape]) out[k] = r4(c[k]);
    if (c.y0 !== undefined) out.y0 = r4(c.y0);
    if (c.y1 !== undefined) out.y1 = r4(c.y1);
    return JSON.stringify(out);
  };
  const roadStart = all.indexOf(world.roadside.colliders[0]);
  const foreStart = all.indexOf(world.foregate.colliders[0]);
  const village = all.slice(0, roadStart).map((c, i) => dump(c, i));
  const roadside = all.slice(roadStart, foreStart).map((c, k) => dump(c, roadStart + k));
  const same = (a, b) => a.length === b.length && a.every((e, i) => e === JSON.stringify(b[i]));
  want(same(village, base['colliders.village']), `the village's colliders differ from the baseline (${village.length} now, ${base['colliders.village'].length} then)`);
  want(same(roadside, base['colliders.roadside']), `the roadside's colliders differ from the baseline (${roadside.length} now, ${base['colliders.roadside'].length} then)`);
  say(`the old world: the village's ${village.length} and the roadside's ${roadside.length} colliders are the baseline's, entry by entry`);
}

// ---------- the sacred rule: nothing of Martia grants XP, a streak or stamina ----------
{
  const files = [];
  const walkDir = (d) => {
    for (const f of readdirSync(d)) {
      const p = path.join(d, f);
      if (statSync(p).isDirectory()) walkDir(p);
      else if (/\.(js|mjs)$/.test(f)) files.push(p);
    }
  };
  walkDir(path.join(ROOT, 'src/martia'));
  walkDir(path.join(ROOT, 'src/scene/martia'));
  const GRANT = [/\baddXp\s*\(/, /\b(grant|give|award|add|raise|bump|restore|refill)(Xp|XP|Streak|Stamina)\s*\(/, /\b(xp|streak|stamina)\s*(\+=|\+\+|-=)/i, /\.(xp|streak|stamina)\s*=[^=]/i];
  const hits = [];
  for (const f of files) {
    readFileSync(f, 'utf8')
      .split('\n')
      .forEach((line, n) => {
        const code = line.replace(/\/\/.*$/, '');
        if (GRANT.some((re) => re.test(code))) hits.push(`${path.relative(ROOT, f)}:${n + 1}: ${line.trim().slice(0, 90)}`);
      });
  }
  want(hits.length === 0, `an XP / streak / stamina grant under src/martia or src/scene/martia: ${hits.join(' | ')}`);
  say(`the sacred rule: ${files.length} files under src/martia/ and src/scene/martia/ grant no XP, streak or stamina`);
}

// ---------- the words CITY wrote ----------
{
  const north = world.interactables.filter((s) => s.id === 'north-road');
  const lines = [...st.boards.map((b) => b.text), ...north.map((s) => s.label)];
  const bad = lines.map((l) => [l, checkLine(l)]).filter(([, f]) => f.length);
  want(bad.length === 0, `words that fail checkLine: ${bad.map(([l, f]) => `“${l}”: ${f.join(', ')}`).join('; ')}`);
  const road = toWorld(NORTH_ROAD.x, NORTH_ROAD.z);
  want(north.some((s) => Math.abs(s.x - road.x) < 1e-9 && Math.abs(s.z - road.z) < 1e-9 && s.radius === 2.6 && s.label === 'the road north to Highstrand'), 'gate.js did not push the north-road spot at NORTH_ROAD (RULINGS R6)');
  say(`words: ${lines.length} lines pass checkLine (the ${st.boards.length} read boards, the north road's label); ${north.length} 'north-road' spot${north.length === 1 ? '' : 's'} in world.interactables`);
}

const secs = ((performance.now() - T0) / 1000).toFixed(1);
if (faults.length) {
  console.error(`MARTIA, BUILT: ${faults.length} FAULT${faults.length === 1 ? '' : 'S'} (${checks} checks, ${secs} s)\n  · ${faults.join('\n  · ')}`);
  process.exit(1);
}
say(`all good: ${checks} checks in ${secs} s — the real city of ${st.houses} houses and ${st.terraces} terraces, ${city.colliders.length} colliders (${st.cityColliders} the city's own), walked from the South Gate to every door, stall, the North Gate and the road beyond; ridden on every ride way and to the racecourse's gate, never under an arcade; no way out but the gates; ${pockets.length} pockets, every one a yard or a site's own ground`);
process.exit(0);
