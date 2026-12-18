// THE BASELINE DUMP — what stood in the world before Martia was built, kept so that the city's builders can
// prove they moved none of it (a dev tool, not the game):
//   node scripts/bench/martia-baseline.mjs --check     build the present world, compare it with the dump,
//                                                       say what differs BY INDEX; exit 1 if anything does
//   node scripts/bench/martia-baseline.mjs --write     write the dump anew from the present tree (do this
//                                                       ONLY when a change to the old world is meant, and say so)
//   node scripts/bench/martia-baseline.mjs             the present world's counts and hashes, nothing written
// The dump is scripts/bench/martia-baseline.json, written first by the wiring commit (2026-12-07) from the tree of
// the committed rename (923fd71) with Martia's wiring laid in it and dormant; rewritten by LAND (the city's land
// laid in) and by the integration (2026-12-14: the alias marks.foregate.northRoad gone, the north-road spot at
// gate.js's NORTH_ROAD, the city built); and re-baselined at the merge of main 6bb20f8 (2026-12-16), where all that
// moved is main's work (its village and masterwoods, its drawn wood, its interactables); and rewritten by LAND's mend
// (RULINGS R43, owner-8, 2026-12-16): the Foregate's house foregate-b5 moved off the east road's line, its one
// collider (index 982) with it, nothing else. It holds, each with a hash:
//   colliders.village    world.colliders up to the roadside's first — index, shape and numbers
//   colliders.roadside   the east road's (roadside.js)
//   colliders.foregate   the Foregate's (foregate.js)
//   (whatever stands AFTER the Foregate's — the city's wall, the city — is counted and told, never compared)
//   forest               the backdrop forest's trees as planted (scatter.js `forest`): x, z, size, near or far
//   scatter              the clearing's own trees and boulders (world.mapMarks)
//   foregateTrees        the Foregate's trees as planted, on the MAP (foregate.js `trees`): x, z, size, which
//                        planting (yard, ring, far), solid or not
//   interactables        world.interactables: id, place, radius
//   marks                the Foregate's named places and world.martia's three
// A collider is { i, shape: 'circle' | 'rect' | 'turned', …its numbers } with i its index in world.colliders.
// Numbers are rounded to 1e-4. The world is built as the other node benches build it, with the clock held
// at 2026-12-07 13:00 (every `new Date()` and Date.now()), so the dump is the same on any day.
import './ascent-dom.mjs';
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

// the clock, held (before anything of the game is loaded)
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

const FILE = fileURLToPath(new URL('./martia-baseline.json', import.meta.url));
const mode = process.argv.includes('--write') ? 'write' : process.argv.includes('--check') ? 'check' : 'tell';

const THREE = await import('three');
const { buildWorld } = await import('../../src/scene/world.js');
const S = await import('../../src/state/state.js');

S.loadState();
const now = new Date();
const scene = new THREE.Scene();
const world = buildWorld(scene, () => now, () => now, { village: 'in', flaxwife: 'in', clerkwife: 'in', farmer: 'in' });

// ---------- the dump of the present world ----------
const r4 = (v) => (typeof v === 'number' ? Math.round(v * 1e4) / 1e4 : v);
const shapeOf = (c) => (c.r !== undefined ? 'circle' : c.cos !== undefined ? 'turned' : 'rect');
const FIELDS = { circle: ['x', 'z', 'r'], turned: ['x', 'z', 'halfX', 'halfZ', 'cos', 'sin'], rect: ['minX', 'maxX', 'minZ', 'maxZ'] };
function collider(c, i) {
  const shape = shapeOf(c);
  const out = { i, shape };
  for (const k of FIELDS[shape]) out[k] = r4(c[k]);
  if (c.y0 !== undefined) out.y0 = r4(c.y0);
  if (c.y1 !== undefined) out.y1 = r4(c.y1);
  return out;
}
const all = world.colliders;
const roadStart = all.indexOf(world.roadside.colliders[0]);
const foreStart = all.indexOf(world.foregate.colliders[0]);
const foreEnd = all.indexOf(world.foregate.colliders.at(-1)) + 1;
const slice = (a, b) => all.slice(a, b).map((c, k) => collider(c, a + k));
const point = (m) => ({ x: r4(m.x), z: r4(m.z), ...(m.facing !== undefined ? { facing: r4(m.facing) } : {}) });
const present = {
  colliders: { village: slice(0, roadStart), roadside: slice(roadStart, foreStart), foregate: slice(foreStart, foreEnd) },
  forest: world.mapMarks.forest.map((t, i) => ({ i, x: r4(t.x), z: r4(t.z), s: r4(t.s), far: t.far })),
  scatter: [...world.mapMarks.trees.map((t, i) => ({ i, what: 'tree', x: r4(t.x), z: r4(t.z), s: r4(t.s) })), ...world.mapMarks.rocks.map((t, i) => ({ i, what: 'rock', x: r4(t.x), z: r4(t.z), s: r4(t.s) }))],
  foregateTrees: world.foregate.trees.map((t, i) => ({ i, x: r4(t.x), z: r4(t.z), s: r4(t.s), of: t.of, solid: t.solid })),
  interactables: world.interactables.map((s, i) => ({ i, id: s.id, x: r4(s.x), z: r4(s.z), radius: r4(s.radius) })),
  marks: [...Object.entries(world.foregate.marks).map(([name, m]) => ({ name: `foregate.${name}`, ...point(m) })), ...Object.entries(world.martia.marks).map(([name, m]) => ({ name: `martia.${name}`, ...point(m) }))],
};
const LISTS = { 'colliders.village': present.colliders.village, 'colliders.roadside': present.colliders.roadside, 'colliders.foregate': present.colliders.foregate, forest: present.forest, scatter: present.scatter, foregateTrees: present.foregateTrees, interactables: present.interactables, marks: present.marks };
const hashOf = (list) => createHash('sha1').update(list.map((e) => JSON.stringify(e)).join('\n')).digest('hex').slice(0, 16);
const counts = Object.fromEntries(Object.entries(LISTS).map(([k, l]) => [k, l.length]));
const hashes = Object.fromEntries(Object.entries(LISTS).map(([k, l]) => [k, hashOf(l)]));
const after = all.length - foreEnd; // what stands after the Foregate's: nothing, until the city's wall and the city

// ---------- writing it: one entry a line ----------
function write() {
  const lines = ['{'];
  lines.push('  "what": "The baseline dump of the world before Martia was built: scripts/bench/martia-baseline.mjs --check compares the present world with it.",');
  lines.push('  "from": "the BASE (cf152f3) with the foundation laid in: LAND\'s land (5 approach colliders after the old 111, 83 Foregate trees weeded for the walls, marks.foregate.gateRoad) and the integration (2026-12-14: the alias marks.foregate.northRoad gone, the one north-road spot at gate.js\'s NORTH_ROAD, the city built); re-baselined at the merge of main 6bb20f8 (2026-12-16), where all that moved is main\'s work: its village and its masterwoods\' 35 colliders now stand before the road (the road\'s and the Foregate\'s indexes moved by 61), its drawn wood leaves out its masters\' 170 throwaway trees, and its interactables (farmer, weaver, chandler, wife, child in; board, thatcher, shop out); and rewritten by LAND\'s mend (RULINGS R43, owner-8, 2026-12-16): the Foregate\'s house foregate-b5 moved from map (0.8, 38.5), on the east road\'s line, to (7.7, 38.5), its one collider (982) with it, nothing else moved. Main 2cf409f removed the village lectern, its collider and its interaction. The clock held at 2026-12-07 13:00",');
  lines.push(`  "counts": ${JSON.stringify({ ...counts, 'colliders.all': foreEnd })},`);
  lines.push(`  "hashes": ${JSON.stringify(hashes)},`);
  const names = Object.keys(LISTS);
  names.forEach((name, n) => {
    lines.push(`  ${JSON.stringify(name)}: [`);
    const list = LISTS[name];
    list.forEach((e, i) => lines.push(`    ${JSON.stringify(e)}${i < list.length - 1 ? ',' : ''}`));
    lines.push(`  ]${n < names.length - 1 ? ',' : ''}`);
  });
  lines.push('}');
  writeFileSync(FILE, lines.join('\n') + '\n');
}

const summary = () => Object.entries(counts).map(([k, n]) => `${k} ${n} ${hashes[k]}`).join(' · ');

if (mode === 'write') {
  write();
  console.log(`written: ${FILE}\n${summary()}`);
  process.exit(0);
}
if (mode === 'tell') {
  console.log(`the present world: ${summary()}${after ? ` · ${after} more colliders after the Foregate’s` : ''}`);
  process.exit(0);
}

// ---------- --check: the present world against the dump, by index ----------
const base = JSON.parse(readFileSync(FILE, 'utf8'));
let differing = 0;
const SHOW = 40;
for (const name of Object.keys(LISTS)) {
  const was = (base[name] ?? []).map((e) => JSON.stringify(e));
  const is = LISTS[name].map((e) => JSON.stringify(e));
  if (was.length === is.length && was.every((e, i) => e === is[i])) continue;
  differing++;
  // an entry's own index aside (`i` moves when one before it is taken out), is it the same thing?
  const bare = (e) => e.replace(/^\{"i":\d+,/, '{');
  const wasBare = was.map(bare);
  const isBare = is.map(bare);
  const lines = [];
  if (was.length === is.length) {
    // the same count: each index that changed, as it was and as it is
    for (let i = 0; i < was.length; i++) if (was[i] !== is[i]) lines.push(`  changed  ${was[i]}\n       →   ${is[i]}`);
  } else {
    // entries gone or come: walked together, each told by its own index
    let i = 0;
    let j = 0;
    while (i < was.length || j < is.length) {
      if (i < was.length && j < is.length && wasBare[i] === isBare[j]) {
        i++;
        j++;
      } else if (i < was.length && (j >= is.length || isBare.indexOf(wasBare[i], j) === -1)) {
        lines.push(`  gone     ${was[i++]}`);
      } else {
        lines.push(`  new      ${is[j++]}`);
      }
    }
  }
  console.log(`DIFFERENT  ${name}: ${was.length} in the dump, ${is.length} now; ${lines.length} differ${lines.length > SHOW ? ` (the first ${SHOW} shown)` : ''}`);
  for (const l of lines.slice(0, SHOW)) console.log(l);
}
if (after) console.log(`(${after} more colliders stand after the Foregate’s — the city’s wall, the city: not compared)`);
if (differing) {
  console.log(`THE BASELINE: ${differing} of ${Object.keys(LISTS).length} lists differ from the dump.`);
  process.exit(1);
}
console.log(`all good: the world is the baseline’s — ${summary()}`);
process.exit(0);
