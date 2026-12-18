// THE FOUR MASTERS (and, since The Five Virtues, the fifth) — the land, proved in plain node (a dev tool, not the game):
//   node scripts/bench/land.node.mjs             every check below; exits 1 if any fails
//   node scripts/bench/land.node.mjs --mutants   ...and then each guard taken out in turn, each in a node of its
//                                                own: every one of those runs must FAIL (exits 1 if any passes)
// What DESIGN.md §10 asks of the land, held against the land the masters came INTO (BASE, read with `git show`;
// LAND_BASE=<commit> names another). On main that was the commit the masters were built on (b83597…); since the
// merge of main into the Martia branch (2026-12-16) it is the merge's FIRST PARENT, the Martia branch's tree
// before main came in (25c0ade…): Brackenley, the east road, the Foregate and the city of Martia, with no masters.
// (The base is read by `git -C <the tree> show`: run this in a tree git knows, or give GIT_DIR.)
//   backdrop  the wood's every batch.add as it was, but for the trees the masters' places took out — and those
//             drawn all the same (every random number still drawn, so no tree after them moved); the clearing's
//             own trees, rocks and colliders as they were; the trees kept standing on the drawn land
//   draws     every draw of the roadside and of the Foregate as it was, mesh for mesh
//   walkgap   walkGap as it was, at 20,000 spots
//   clamp     REALM_BOUND.clamp: every spot of a place or a path left alone, every spot outside put back on the
//             land, the same answer as before wherever the places are not the nearest edge, and 216 walks a
//             place into the corners: none leaves the land, none sticks
//   mouths    each path's mouth reached from the hovel (the walk home's planner), and each place's Coronation
//             ground walked to from there and back (colliders and all)
//   drawn     the drawn land = the walked within 14 of the places, and as it was past 40; the walked land as it
//             was off the workshop's carves
//   carves    the carves walked-only; the drawn land over the room and the covered stair above their roofs; the
//             stair's mouth left out of the drawn land exactly, and nothing else of it
//   meadow    the old yard gone: its meadow back tuft for tuft (as the base's would grow without its weeding
//             there), and the village's ground coloured as the base's without its paint
//   regions   regionAt: 'wood' exactly where a place, its path or the workshop is within 4; the rest as it was
//   woods     the masters' woods: a place ≤ 20,000 triangles and ≤ 3 draw calls; no tree on a place, a path or
//             in the workshop's thicket; colliders on exactly the trunks a man can reach; the markers (none at
//             Master Gervase's); scatter's lists untouched
//   fifth     The Five Virtues' place (Elder Oswin's grove, north-west) moved NOTHING ELSE: the five held
//             against the FOUR — our own files with the grove taken out of the site plan in memory (?nogrove) —
//             the masters' ground the old ground and the grove's; the walked land as it was everywhere, the
//             drawn land and its colours as they were past the grove's hollow (40); every backdrop tree drawn
//             as before (no re-roll), the only trees gone those the rule gives the grove and its path; the four
//             older woods mesh for mesh and collider for collider as they were, the grove's planted after them
//   map       The Bounds holds the five places, each drawn and noted in plain words; the workshop never named;
//             every note on the Map spelled the American way
//   plan      the site plan's own promises: square to the map, the sizes, the floors, the doors toward the
//             paths, the stone and its knock, the stair from the room to the land, the ring
// LAND_ONLY=<section,...> runs only those. Two of the game's modules are watched as they load (in memory only:
// nothing on disk is touched): meshUtils.js hands every batch.add to the bench, and scatter.js names each
// backdrop tree as soon as its place and size are drawn. The base's modules are loaded from git under
// file:///__land_base__/ (?nodrill: with the old yard's weeding and paint taken out; ours ?nocarve: without
// the carves; ours ?nogrove: without Elder Oswin's grove — a DEEP variant, carried to every module of the game
// that a module so loaded loads in its turn, so that the realm, the land, the scatter and the woods all read
// the same site plan of four).
import { register } from 'node:module';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = new URL('../../', import.meta.url);
const BASE = process.env.LAND_BASE || '25c0ade37e9d45ba25a95174e8a33d1c9634742a'; // the merge's first parent (on main: b83597132ffe1d528e67a516699209984220489b)
const ONLY = process.env.LAND_ONLY ? process.env.LAND_ONLY.split(',') : null;

// what is changed in memory as the modules load: [file, the text, what it becomes]
const WATCH = [
  ['src/scene/meshUtils.js', 'export function makeBatch({ sway = false } = {}) {\n  const geos = [];', 'export function makeBatch({ sway = false } = {}) {\n  const geos = []; const __id = (globalThis.__landBatch = (globalThis.__landBatch ?? 0) + 1);'],
  ['src/scene/meshUtils.js', '      if (sway && !geo.attributes.sway) setSway(geo, () => 0);\n      geos.push(geo);', '      if (sway && !geo.attributes.sway) setSway(geo, () => 0);\n      geos.push(geo);\n      globalThis.__landAdd?.(__id, geo, x, y, z);'],
  ['src/scene/scatter.js', 'const t = { x, z, s: opts.s0 + woodRng() * opts.s1, ry: woodRng() * Math.PI * 2 };', 'const t = { x, z, s: opts.s0 + woodRng() * opts.s1, ry: woodRng() * Math.PI * 2 }; globalThis.__landTree?.(x, z, t.s, batch === near);'],
];
const VARIANTS = {
  nodrill: [
    ['src/scene/flora.js', ' || drillGap(x, z) < 0.3 + pad', ''],
    ['src/scene/terrain.js', '    if (drill < 3) {', '    if (false) {'],
  ],
  nocarve: [['src/scene/terrain.js', 'function carvedAt(x, z) {', 'function carvedAt(x, z) {\n  return null;']],
  // the site plan as it was before The Five Virtues: Elder Oswin's place out of it, and his wood's row with it
  nogrove: [
    ['src/scene/layout.js', 'LAYOUT.masters.oswin.glade = LAYOUT.masters.oswin.pieces[0];', 'delete LAYOUT.masters.oswin;'],
    ['src/scene/masterwoods.js', "  { id: 'oswin', seed: 7907, marker: { kind: 'cairn', side: -1 } },\n", ''],
  ],
};
VARIANTS.nogrovewood = [VARIANTS.nogrove[1]]; // (not deep: the five-place land, and the grove's own wood not planted)
const DEEP = ['nogrove']; // the variants carried to all that their modules load

// What later work has changed in the land ON PURPOSE since the base, each change named: the base's own files
// are given it as they load, so that everything else is still held to the base bit for bit.
//   · The Farmer's Hand (2026-12-12): the thatcher's cottage became the farmhouse on the same plot, with a wider
//     and deeper yard (a barn, a rick and a dung heap behind) — the meadow weeded from it and its turf painted
//     worn, AFTER the draws, as every yard's is. So the meadow check below also proves it re-rolled nothing.
//   · Bonds & Bloodline (v4, 2026-12-03; carried onto main 2026-12-12): two more houses — the weaver's on the rise
//     east of the reeve's and the chandler's past the shepherd's — each with its yard, its doorstep and a lane to
//     the nearest way: the meadow weeded from them and their ground painted worn, AFTER the draws, as every yard's.
//   · LAND's mends of the review (RULINGS R43, 2026-12-16): the Foregate's house foregate-b5 moved off the east
//     road's line (owner-8; its look and its keepClear entry where it stood, the grass drawn there weeded AFTER
//     the draws); and away from the city the drawn land is the land as it would lie without the city, come back
//     on a cone from the city's land (5-5: the hills and the range east-north-east of Brackenley's green back).
// The Foregate horses gained a skinned head, muscles and reins. Pin the two
// model sources by Git blob so the yard and every collider stay on the original
// base, and even the replacement meshes are checked byte for byte.
const MODELS_SINCE = {
  'src/scene/horse.js': 'c40b921ea1488063f0af1bbe3cb0c97efc5819dd',
  'src/scene/livestock.js': '83f8f2b290314b7272a005810c3b1a7a5563f93f',
};
const SINCE = [
  ['src/scene/layout.js', "{ id: 'thatcher', row: 'lane', seed: 9621, x: 14.4, z: 24.6, rotY: 0.611, length: 4.2, width: 3.0, door: ['front', -0.4], yard: [-3.0, -2.4, 2.4, 2.4] }", "{ id: 'thatcher', row: 'lane', seed: 9621, x: 14.4, z: 24.6, rotY: 0.611, length: 4.2, width: 3.0, door: ['front', -0.4], yard: [-4.0, -5.1, 3.1, 2.6] }"],
  ['src/scene/layout.js', "{ id: 'woodward', row: 'hill', seed: 10014, x: 38.5, z: -3.5, rotY: -1.71, length: 5.2, width: 3.4, door: ['front', 0.6], yard: [-3.6, -3.4, 4.0, 3.2] },", "{ id: 'woodward', row: 'hill', seed: 10014, x: 38.5, z: -3.5, rotY: -1.71, length: 5.2, width: 3.4, door: ['front', 0.6], yard: [-3.6, -3.4, 4.0, 3.2] },\n    { id: 'weaver', row: 'hill', seed: 10145, x: 25.0, z: -14.5, rotY: -1.037, length: 5.2, width: 3.4, door: ['front', 0.5], yard: [-3.8, -3.2, 3.8, 3.8] },\n    { id: 'chandler', row: 'east', seed: 10276, x: -30.0, z: 24.5, rotY: 2.182, length: 5.2, width: 3.4, door: ['front', -0.5], yard: [-3.8, -3.2, 3.8, 3.8] },"],
  ['src/scene/layout.js', "[[9.5, 40], [4.9, 39.8]], // hayward", "[[9.5, 40], [4.9, 39.8]], // hayward\n    [[22.9, -12.7], [21.5, -12], [18.5, -12], [15.5, -10.5], [12.5, -7.5], [9.6, -5.0]], // weaver: round the reeve's and onto his lane\n    [[-27.5, 23.4], [-23.5, 25.8], [-17, 26.2], [-12.4, 25.8], [-9.1, 25.5]], // chandler: past the shepherd's to the east lane"],
  ["src/scene/foregate.js", "  { id: 'foregate-b5', x: 0.8, z: 38.5, rotY: Math.PI, length: 7.0, width: 4.4, eave: 2.6, thatch: 'reed', wash: WASH.ochre },\n];\n", "  { id: 'foregate-b5', x: 7.7, z: 38.5, was: { x: 0.8, z: 38.5 }, rotY: Math.PI, length: 7.0, width: 4.4, eave: 2.6, thatch: 'reed', wash: WASH.ochre },\n];\nconst MOVED = BACKDROP.filter((b) => b.was);\nconst onMovedHouse = (x, z) => MOVED.some((b) => { const dx = x - b.x; const dz = z - b.z; const u = dx * Math.cos(b.rotY) - dz * Math.sin(b.rotY); const v = dx * Math.sin(b.rotY) + dz * Math.cos(b.rotY); return Math.abs(u) < b.length / 2 + 0.8 && Math.abs(v) < b.width / 2 + 0.9; });\n"],
  ["src/scene/foregate.js", "seed: Math.round(hash2(spec.x * 10, spec.z * 10) * 1e6)", "seed: Math.round(hash2((spec.was || spec).x * 10, (spec.was || spec).z * 10) * 1e6)"],
  ["src/scene/foregate.js", "    keepClear.push({ x: b.x, z: b.z, hx: b.length / 2 + 0.8, hz: b.width / 2 + 0.9, rotY: b.rotY });", "    keepClear.push({ x: (b.was || b).x, z: (b.was || b).z, hx: b.length / 2 + 0.8, hz: b.width / 2 + 0.9, rotY: b.rotY });"],
  ["src/scene/foregate.js", "tufts.filter((t) => !clearedForCity(t.x, t.z))", "tufts.filter((t) => !clearedForCity(t.x, t.z) && !onMovedHouse(t.x, t.z))"],
  ["src/scene/foregate.js", "meadow.filter((t) => !clearedForCity(t.x, t.z))", "meadow.filter((t) => !clearedForCity(t.x, t.z) && !onMovedHouse(t.x, t.z))"],
  ["src/scene/foregate.js", "inPaddock(x, z, 0.3) || clearedForCity(x, z)) continue;", "inPaddock(x, z, 0.3) || clearedForCity(x, z) || onMovedHouse(x, z)) continue;"],
  ["src/scene/terrain.js", "  const walk = Math.min(dv - VILLAGE_R, road - ROAD_HALF, dm - MARTIA.r, city, northGap(x, z));\n  return { dv, dm, road, walk, city, m };", "  const north = northGap(x, z);\n  const land = Math.min(dv - VILLAGE_R, road - ROAD_HALF, dm - MARTIA.r);\n  const walk = Math.min(land, city, north);\n  return { dv, dm, road, walk, city, m, land, north };"],
  ["src/scene/terrain.js", "const valeX = (n) => roadX(n) - roadX(0) + NORTH_ROAD.x * smoothstep(-n, 0, 4); // the road north's line, n along the map's z from the North Gate (< 0 north of it)\n", "const valeX = (n) => roadX(n) - roadX(0) + NORTH_ROAD.x * smoothstep(-n, 0, 4); // the road north's line, n along the map's z from the North Gate (< 0 north of it)\nconst CITY_HILLS = 20;\nconst CITY_RISE = 0.9;\nfunction hillGapFar(w) { const n = w.m.z - GATES.north.z; const dn = Math.hypot(w.m.x - GATES.north.x, n); const off = (1 - smoothstep(-n, -6, 10)) * 300 + Math.max(0, dn - 80); return Math.min(w.land, Math.abs(w.m.x - valeX(n)) - 7 + off); }\nconst hillsAt = (x, z, g) => smoothstep(g, 14, 172) * (9 + 17 * fbm2(x * 0.011 + 40.3, z * 0.011 - 7.1, 3));\nconst peaksAt = (x, z, g) => smoothstep(g, 222, 352) * (26 + 105 * Math.pow(fbm2(x * 0.0065 - 13.2, z * 0.0065 + 29.6, 3), 1.4));\nfunction cityRise(x, z, w, rise) { const reach = Math.min(w.city, w.north) - CITY_HILLS; if (reach <= 0) return { add: 0, far: 0, k: 0 }; const far = hillGapFar(w); const d = hillsAt(x, z, far) + peaksAt(x, z, far) - rise; const lim = CITY_RISE * reach; if (d > lim) return { add: lim, far, k: lim / d }; if (d < -lim) return { add: -lim, far, k: -lim / d }; return { add: d, far, k: 1 }; }\n"],
  ["src/scene/terrain.js", "  const hills = smoothstep(g, 14, 172) * (9 + 17 * fbm2(x * 0.011 + 40.3, z * 0.011 - 7.1, 3));\n  const peaks = smoothstep(g, 222, 352) * (26 + 105 * Math.pow(fbm2(x * 0.0065 - 13.2, z * 0.0065 + 29.6, 3), 1.4));\n  return h + hills + peaks;", "  const hills = hillsAt(x, z, g);\n  const peaks = peaksAt(x, z, g);\n  const { add } = cityRise(x, z, w, hills + peaks);\n  return h + hills + peaks + add;"],
];

// Each guard taken out (or broken) in turn, and the sections that must then fail.
const MUTANTS = {
  reroll: { fails: ['backdrop'], edits: [['src/scene/scatter.js', 'const into = Math.min(masterGap(x, z), underGap(x, z)) < opts.clear(t.s) ? THROWAWAY : batch;', 'if (Math.min(masterGap(x, z), underGap(x, z)) < opts.clear(t.s)) continue;\n      const into = batch;']] },
  noskip: { fails: ['backdrop'], edits: [['src/scene/scatter.js', 'const into = Math.min(masterGap(x, z), underGap(x, z)) < opts.clear(t.s) ? THROWAWAY : batch;', 'const into = batch;']] },
  walkgap: { fails: ['walkgap'], edits: [['src/scene/realm.js', 'MARTIA.r, cityGap(x, z), northGap(x, z));\n}', 'MARTIA.r, cityGap(x, z), northGap(x, z), masterGap(x, z));\n}']] },
  'clamp-lanes': { fails: ['clamp'], edits: [['src/scene/realm.js', '  for (const l of LANES) {\n    const t =', '  for (const l of []) {\n    const t =']] },
  'clamp-pieces': { fails: ['clamp'], edits: [['src/scene/realm.js', '  for (const q of PIECES) {', '  for (const q of []) {']] },
  'hollow-off': { fails: ['drawn'], edits: [['src/scene/terrain.js', 'const hollow = w.dv < MASTERS_REACH + 40 ? smoothstep(masterGap(x, z), 14, 40) : 1;', 'const hollow = 1;']] },
  'hollow-far': { fails: ['drawn'], edits: [['src/scene/terrain.js', 'const hollow = w.dv < MASTERS_REACH + 40 ? smoothstep(masterGap(x, z), 14, 40) : 1;', 'const hollow = smoothstep(masterGap(x, z), 14, 90);']] },
  'carve-drawn': { fails: ['carves'], edits: [['src/scene/terrain.js', '  return drawn(x, z, where(x, z));\n}', '  const carved = carvedAt(x, z);\n  return carved !== null ? carved : drawn(x, z, where(x, z));\n}']] },
  'carve-gone': { fails: ['carves'], edits: [['src/scene/terrain.js', '  if (carved !== null) return carved;\n', '']] },
  'mouth-drawn': { fails: ['carves'], edits: [['src/scene/terrain.js', 'if (mouth && [a, b, cc, d].every((k) => inMouth(xs[k], zs[k]))) continue;', '']] },
  'mouth-loose': { fails: ['carves'], edits: [['src/scene/terrain.js', 'if (c === 1 && byMouth(x, z)) {', 'if (false) {']] },
  'room-shallow': { fails: ['carves'], edits: [['src/scene/layout.js', 'y: -4.7, top: -1.16,', 'y: -4.7, top: -0.9,']] },
  'stair-cover': { fails: ['carves'], edits: [['src/scene/layout.js', 'cover: 26.7, wall: 0.3', 'cover: 27.2, wall: 0.3']] },
  'meadow-weeded': { fails: ['meadow'], edits: [['src/scene/flora.js', '|| shedGap(x, z) < 0.35 + pad;', '|| shedGap(x, z) < 0.35 + pad || (Math.abs(x - 28) < 5.1 + pad && Math.abs(z + 5) < 8.3 + pad);']] },
  'yard-paint': { fails: ['meadow'], edits: [['src/scene/terrain.js', '    const shed = shedGap(x, z);', '    if (Math.abs(x - 28) < 6 && Math.abs(z + 5) < 9) out.lerp(DIRT, 0.7);\n    const shed = shedGap(x, z);']] },
  'region-wood': { fails: ['regions'], edits: [['src/scene/realm.js', "  if (Math.min(masterGap(x, z), underGap(x, z)) < 4) return 'wood';", '']] },
  'woods-budget': { fails: ['woods'], edits: [['src/scene/masterwoods.js', "if (t.kind === 'oak') addOak(batch, shape, t, y, { detail: 0, blobs: 3 });", "if (t.kind === 'oak') addOak(batch, shape, t, y, { detail: 2, blobs: 3 });"]] },
  'woods-calls': { fails: ['woods'], edits: [['src/scene/masterwoods.js', '    sub.add(trees);', '    sub.add(trees, trees.clone());']] },
  'woods-thicket': { fails: ['woods'], edits: [['src/scene/masterwoods.js', '  if (inThicket(x, z)) return false;\n', '']] },
  'woods-ground': { fails: ['woods'], edits: [['src/scene/masterwoods.js', '  if (Math.min(masterGap(x, z), underGap(x, z)) < 0.45 * s + EDGE) return false;', '']] },
  'woods-colliders': { fails: ['woods'], edits: [['src/scene/masterwoods.js', 'if (Math.min(masterGap(t.x, t.z), walkGap(t.x, t.z)) - 0.45 * t.s < REACH) colliders.push(', 'colliders.push(']] },
  'marker-gervase': { fails: ['woods'], edits: [['src/scene/masterwoods.js', "{ id: 'gervase', seed: 7877, marker: { kind: 'trunks' } },", "{ id: 'gervase', seed: 7877, marker: { kind: 'stone', side: 1 } },"]] },
  'path-blocked': { fails: ['mouths'], edits: [['src/scene/masterwoods.js', "colliders.push({ x: at.x, z: at.z, r: W.marker.kind === 'stone' ? 0.42 : W.marker.kind === 'cairn' ? 0.4 : 0.2 });", 'colliders.push({ x: at.x, z: at.z, r: 4 });']] },
  // the fifth place's own guards: a tree it takes re-rolled instead of drawn and skipped; its hollow reaching past
  // its 40; its wood planted before the older four; its marker left out, or put on the other side of its path
  'fifth-reroll': { fails: ['fifth'], edits: [['src/scene/scatter.js', 'const into = Math.min(masterGap(x, z), underGap(x, z)) < opts.clear(t.s) ? THROWAWAY : batch;', 'if (Math.min(masterGap(x, z), underGap(x, z)) < opts.clear(t.s)) continue;\n      const into = batch;']] },
  'fifth-hollow': { fails: ['fifth'], edits: [['src/scene/terrain.js', 'const hollow = w.dv < MASTERS_REACH + 40 ? smoothstep(masterGap(x, z), 14, 40) : 1;', 'const hollow = smoothstep(masterGap(x, z), 14, 90);']] },
  'fifth-order': { fails: ['fifth'], edits: [['src/scene/masterwoods.js', '  for (const W of WOODS) {', '  for (const W of [...WOODS].reverse()) {']] },
  'marker-oswin': { fails: ['woods'], edits: [['src/scene/masterwoods.js', "{ id: 'oswin', seed: 7907, marker: { kind: 'cairn', side: -1 } },", "{ id: 'oswin', seed: 7907, marker: { kind: 'cairn', side: 1 } },"]] },
  'map-note': { fails: ['map'], edits: [['src/ui/map.js', "A gruff old man works there.'", "A gruff old man works there, in a workshop under a stone.'"]] },
  'map-bounds': { fails: ['map'], edits: [['src/ui/map.js', "bounds: { cx: 0, cz: 0, r: 150,", "bounds: { cx: 0, cz: 0, r: 100,"]] },
  'map-british': { fails: ['map'], edits: [['src/ui/map.js', 'two stories of dark stone', 'two storeys of dark stone']] },
  'plan-floor': { fails: ['plan'], edits: [['src/scene/layout.js', "door: '+z', floor: 0.89 }", "door: '+z', floor: 0.6 }"]] },
  'plan-stair-head': { fails: ['plan'], edits: [['src/scene/layout.js', 'y1: -0.608,', 'y1: -0.75,']] },
  'plan-ring': { fails: ['plan'], edits: [['src/scene/layout.js', '/ 0.8 - 1e-9));', '/ 1.6 - 1e-9));']] },
};

// ---------- the parent: each mutant in a node of its own ----------
if (process.argv.includes('--mutants') && !process.env.LAND_MUTANT) {
  const self = fileURLToPath(import.meta.url);
  const run = (env) =>
    new Promise((done) => {
      const child = spawn(process.execPath, [self], { env: { ...process.env, ...env }, stdio: ['ignore', 'pipe', 'pipe'] });
      let out = '';
      child.stdout.on('data', (d) => (out += d));
      child.stderr.on('data', (d) => (out += d));
      child.on('close', (code) => done({ code, out }));
    });
  console.log('the checks, whole:');
  const whole = await run({});
  process.stdout.write(whole.out);
  let bad = whole.code !== 0 ? 1 : 0;
  console.log('\neach guard taken out in turn (each must fail):');
  const names = Object.keys(MUTANTS);
  const results = {};
  for (let i = 0; i < names.length; i += 4) {
    await Promise.all(
      names.slice(i, i + 4).map(async (name) => {
        results[name] = await run({ LAND_MUTANT: name, LAND_ONLY: MUTANTS[name].fails.join(',') });
      })
    );
  }
  for (const name of names) {
    const { code, out } = results[name];
    const failed = MUTANTS[name].fails.filter((s) => out.includes(`FAIL ${s}:`));
    const broken = /text not found|Error:|TypeError|ReferenceError/.test(out) && !failed.length;
    const ok = code === 1 && failed.length && !broken;
    if (!ok) bad++;
    const first = out.split('\n').find((l) => l.startsWith('FAIL ')) ?? out.trim().split('\n').slice(-3).join(' / ');
    console.log(`${ok ? 'ok  ' : 'NOT CAUGHT'} ${name.padEnd(16)} ${ok ? '→ ' + first.slice(0, 150) : `(exit ${code}) ${first.slice(0, 300)}`}`);
  }
  console.log(bad ? `\n${bad} wrong` : `\nevery guard, taken out, is caught (${names.length})`);
  process.exit(bad ? 1 : 0);
}

// ---------- the loader: the base from git, the watch, a mutant ----------
const HOOK = `
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const VIRTUAL = 'file:///__land_base__/';
let D;
export function initialize(data) { D = data; }
export async function resolve(spec, context, next) {
  if (spec.startsWith(VIRTUAL)) return { url: spec, shortCircuit: true };
  const parent = context.parentURL ?? '';
  if (parent.startsWith(VIRTUAL)) {
    if (spec.startsWith('.')) return { url: new URL(spec, parent).href, shortCircuit: true };
    if (!spec.startsWith('/') && !/^[a-z]+:/.test(spec)) return next(spec, { ...context, parentURL: D.root + 'package.json' });
  }
  // a deep variant (of ours) is carried to every module of the game that a module so loaded loads in its turn
  const deep = D.deep.find((v) => parent.endsWith('?' + v));
  if (deep && spec.startsWith('.')) {
    const r = await next(spec, context);
    return r.url.startsWith(D.root) && r.url.includes('/src/') ? { ...r, url: r.url.split('?')[0] + '?' + deep, shortCircuit: true } : r;
  }
  return next(spec, context);
}
function apply(src, edits, file, why) {
  for (const [f, from, to] of edits) {
    if (f !== file) continue;
    if (!src.includes(from)) throw new Error('land.node.mjs: text not found (' + why + ') in ' + file + ': ' + from.slice(0, 90));
    src = src.replace(from, to);
  }
  return src;
}
export async function load(url, context, next) {
  let file;
  let src;
  const u = new URL(url);
  const variant = u.search.slice(1);
  if (url.startsWith(VIRTUAL)) {
    file = u.pathname.slice('/__land_base__/'.length);
    const ref = D.models[file] ?? D.base + ':' + file;
    src = execFileSync('git', ['-C', fileURLToPath(D.root), 'show', ref], { encoding: 'utf8', maxBuffer: 1 << 26 });
    src = apply(src, D.since, file, 'what changed since');
  } else if (url.startsWith(D.root) && u.pathname.endsWith('.js') && u.pathname.includes('/src/')) {
    file = fileURLToPath(url.split('?')[0]).slice(fileURLToPath(D.root).length);
    const r = await next(url, context);
    src = String(r.source);
    src = apply(src, D.mutant, file, 'the mutant');
  } else return next(url, context);
  src = apply(src, D.watch, file, 'the watch');
  if (variant) src = apply(src, D.variants[variant] ?? [], file, variant);
  return { format: 'module', source: src, shortCircuit: true };
}
`;
const MUTANT = process.env.LAND_MUTANT ? MUTANTS[process.env.LAND_MUTANT] : null;
if (process.env.LAND_MUTANT && !MUTANT) throw new Error(`no such mutant: ${process.env.LAND_MUTANT}`);
register(`data:text/javascript,${encodeURIComponent(HOOK)}`, { data: { root: ROOT.href, base: BASE, watch: WATCH, variants: VARIANTS, deep: DEEP, models: MODELS_SINCE, since: SINCE, mutant: MUTANT?.edits ?? [] } });
await import('./ascent-dom.mjs');
const THREE = await import('three');
const ours = (p, v = '') => import(new URL(p, ROOT).href + (v ? `?${v}` : ''));
const theirs = (p, v = '') => import(`file:///__land_base__/${p}${v ? `?${v}` : ''}`);

const realm = await ours('src/scene/realm.js');
const T = await ours('src/scene/terrain.js');
const { LAYOUT } = await ours('src/scene/layout.js');
const M = LAYOUT.masters;
const oRealm = await theirs('src/scene/realm.js');
const oT = await theirs('src/scene/terrain.js');

// ---------- telling ----------
let failures = 0;
const lines = [];
function check(section, ok, what) {
  if (!ok) failures++;
  const line = `${ok ? 'ok  ' : 'FAIL'} ${section}: ${what}`;
  lines.push(line);
  console.log(line);
}
const f2 = (v) => (Number.isFinite(v) ? v.toFixed(2) : String(v));
const f4 = (v) => (Number.isFinite(v) ? v.toFixed(4) : String(v));
const rngOf = (seed) => () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
const same = (a, b) => {
  if (a === b) return true;
  if (!a || !b || a.length !== b.length) return false;
  for (let i = 0; i < a.length; i++) if (!Object.is(a[i], b[i])) return false;
  return true;
};
const plain = (v) => JSON.stringify(v, (k, x) => (typeof x === 'function' || x?.isObject3D || x?.isBufferGeometry || x?.isMaterial ? undefined : x));
// every mesh under an object, in order: its name and every array it hands the GPU
function meshesOf(obj) {
  const out = [];
  obj.traverse((m) => {
    if (!m.geometry) return;
    const g = m.geometry;
    const arrays = Object.entries(g.attributes).map(([k, a]) => [k, a.array]);
    if (g.index) arrays.push(['index', g.index.array]);
    if (m.instanceMatrix) arrays.push(['instanceMatrix', m.instanceMatrix.array]);
    if (m.instanceColor) arrays.push(['instanceColor', m.instanceColor.array]);
    out.push({ name: m.name, count: m.count, arrays });
  });
  return out;
}
function sameMeshes(a, b) {
  if (a.length !== b.length) return `${a.length} meshes against ${b.length}`;
  for (let i = 0; i < a.length; i++) {
    if (a[i].name !== b[i].name || a[i].count !== b[i].count || a[i].arrays.length !== b[i].arrays.length) return `mesh ${i} (${a[i].name}) differs in kind`;
    for (let k = 0; k < a[i].arrays.length; k++) if (a[i].arrays[k][0] !== b[i].arrays[k][0] || !same(a[i].arrays[k][1], b[i].arrays[k][1])) return `mesh ${i} (${a[i].name}) differs in ${a[i].arrays[k][0]}`;
  }
  return null;
}
// a rect { x, z, hx, hz, yaw } or { minX, maxX, minZ, maxZ }: how far outside it a spot lies (< 0 inside)
const asRect = (r) => (r.hx !== undefined ? { yaw: 0, ...r } : { x: (r.minX + r.maxX) / 2, z: (r.minZ + r.maxZ) / 2, hx: (r.maxX - r.minX) / 2, hz: (r.maxZ - r.minZ) / 2, yaw: 0 });
function rectGap(r, x, z) {
  const c = Math.cos(r.yaw);
  const s = Math.sin(r.yaw);
  const u = Math.abs((x - r.x) * c - (z - r.z) * s) - r.hx;
  const v = Math.abs((x - r.x) * s + (z - r.z) * c) - r.hz;
  return Math.hypot(Math.max(u, 0), Math.max(v, 0)) + Math.min(Math.max(u, v), 0);
}
const corners = (r) => [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => ({ x: r.x + a * r.hx * Math.cos(r.yaw) + b * r.hz * Math.sin(r.yaw), z: r.z - a * r.hx * Math.sin(r.yaw) + b * r.hz * Math.cos(r.yaw) }));
const on = (x, z) => Math.min(realm.masterGap(x, z), realm.underGap(x, z)); // < 0 on a master's ground (or over the workshop)
const W = M.gervase;
const S = W.stair;
const R = W.room;
const treadAt = (z) => S.y0 + ((z - S.minZ) / (S.maxZ - S.minZ)) * (S.y1 - S.y0);
const CARVES = [
  { minX: R.minX - R.wall, maxX: R.maxX + R.wall, minZ: R.minZ - R.wall, maxZ: R.maxZ + R.wall },
  { minX: S.minX - S.wall, maxX: S.maxX + S.wall, minZ: S.minZ, maxZ: S.maxZ },
];
const inBox = (b, x, z, pad = 0) => x > b.minX - pad && x < b.maxX + pad && z > b.minZ - pad && z < b.maxZ + pad;
const carved = (x, z) => CARVES.some((c) => inBox(c, x, z));

// a run of one tree's scatter with every add recorded, each with the backdrop tree it belongs to (null: the clearing's)
function watchScatter(mod) {
  const rec = { adds: [], trees: [] };
  let tree = null;
  globalThis.__landBatch = 0;
  globalThis.__landTree = (x, z, s, near) => rec.trees.push((tree = { x, z, s, near, adds: [] }));
  globalThis.__landAdd = (id, geo, x, y, z) => {
    const a = { id, x, y, z, p: geo.attributes.position.array.slice(), c: geo.attributes.color?.array.slice() ?? null, w: geo.attributes.sway?.array.slice() ?? null };
    (tree ? tree.adds : rec.adds).push(a);
  };
  try {
    rec.out = mod.buildScatter();
  } finally {
    globalThis.__landTree = globalThis.__landAdd = undefined;
  }
  return rec;
}
let scatters = null;
async function bothScatters() {
  if (!scatters) scatters = { old: watchScatter(await theirs('src/scene/scatter.js')), now: watchScatter(await ours('src/scene/scatter.js')) };
  return scatters;
}

// ========== the sections ==========
const SECTIONS = {};

SECTIONS.backdrop = async () => {
  const { FAR_CLEAR } = await ours('src/scene/scatter.js');
  const { old, now } = await bothScatters();
  // every backdrop tree drawn, in the same order, at the same place and size
  let order = old.trees.length === now.trees.length;
  for (let i = 0; order && i < old.trees.length; i++) {
    const a = old.trees[i];
    const b = now.trees[i];
    order = a.x === b.x && a.z === b.z && a.s === b.s && a.near === b.near;
  }
  check('backdrop', order, `every one of the wood's ${old.trees.length} trees drawn as before, in order, at the same place and size (no re-roll)`);
  // each kept tree's adds as before, but stood on today's drawn land; each tree taken out, one the rule takes out
  let skipped = 0;
  let skippedNear = 0;
  let wrongSkip = 0;
  let wrongAdds = 0;
  let worstShape = 0;
  let off = 0;
  const kept = [];
  for (let i = 0; order && i < old.trees.length; i++) {
    const a = old.trees[i];
    const b = now.trees[i];
    const out = on(b.x, b.z) < (b.near ? 2.2 * b.s : FAR_CLEAR);
    if (out) {
      if (b.adds.length) wrongSkip++;
      skipped++;
      if (b.near) skippedNear++;
      continue;
    }
    if (!b.adds.length || b.adds.length !== a.adds.length) {
      wrongSkip++;
      continue;
    }
    kept.push({ x: b.x, z: b.z, s: b.s, near: b.near });
    const lift = T.surfaceHeight(b.x, b.z) - oT.surfaceHeight(b.x, b.z);
    for (let k = 0; k < a.adds.length; k++) {
      const p = a.adds[k];
      const q = b.adds[k];
      if (p.id !== q.id || p.x !== q.x || p.z !== q.z || !same(p.c, q.c) || !same(p.w, q.w) || p.p.length !== q.p.length) {
        wrongAdds++;
        continue;
      }
      if (Math.abs(q.y - p.y - lift) > 1e-9) off++;
      if (q.y === p.y) {
        if (!same(p.p, q.p)) wrongAdds++;
        continue;
      }
      for (let j = 0; j < p.p.length; j++) {
        const d = Math.abs(q.p[j] - (j % 3 === 1 ? q.y : 0) - (p.p[j] - (j % 3 === 1 ? p.y : 0)));
        if (d > worstShape) worstShape = d;
      }
    }
  }
  check('backdrop', !wrongSkip, `${skipped} trees taken out (${skippedNear} near, ${skipped - skippedNear} far), each exactly where the rule says (on a place, its path or the workshop within 2.2 × its size, or a far one within ${FAR_CLEAR}): ${wrongSkip} wrong`);
  check('backdrop', !wrongAdds && worstShape < 2e-4, `the ${kept.length} kept: every add the same batch, place, shape (worst ${worstShape.toExponential(1)}, 32-bit floats), colour and sway: ${wrongAdds} differ`);
  check('backdrop', !off, `the kept stand on today's drawn land (each lifted by exactly what the land under it moved): ${off} adds off`);
  check('backdrop', same(old.adds.map((a) => a.id), now.adds.map((a) => a.id)) && old.adds.every((a, k) => a.x === now.adds[k].x && a.y === now.adds[k].y && a.z === now.adds[k].z && same(a.p, now.adds[k].p) && same(a.c, now.adds[k].c)), `the clearing's own trees, rocks and pebbles (${old.adds.length} adds) bit for bit`);
  check('backdrop', plain(old.out.trees) === plain(now.out.trees) && plain(old.out.rocks) === plain(now.out.rocks) && plain(old.out.colliders) === plain(now.out.colliders), `scatter's trees (${now.out.trees.length}), rocks (${now.out.rocks.length}) and colliders (${now.out.colliders.length}) as they were`);
  check('backdrop', plain(now.out.wood) === plain(kept), `scatter.wood lists exactly the ${kept.length} trees kept`);
};

// Math.random, for the length of one build, a stream of its own (the Foregate's chimney smoke is drawn from it)
function seeded(fn) {
  const was = Math.random;
  Math.random = rngOf(777);
  try {
    return fn();
  } finally {
    Math.random = was;
  }
}
SECTIONS.draws = async () => {
  for (const [name, path, fn] of [
    ['the roadside', 'src/scene/roadside.js', 'buildRoadside'],
    ['the Foregate', 'src/scene/foregate.js', 'buildForegate'],
  ]) {
    const build = async (mod) => {
      const scene = new THREE.Scene();
      const r = seeded(() => mod[fn]({ scene }));
      return { meshes: meshesOf(scene), data: plain({ colliders: r.colliders, spawn: r.spawn, spots: r.spots, marks: r.marks }) };
    };
    const a = await build(await theirs(path));
    const b = await build(await ours(path));
    const diff = sameMeshes(a.meshes, b.meshes);
    check('draws', !diff && a.data === b.data, `${name}: ${b.meshes.length} meshes bit for bit, and its colliders and spots as they were${diff ? ` — ${diff}` : ''}`);
  }
};

SECTIONS.walkgap = async () => {
  const rnd = rngOf(20241);
  let differ = 0;
  for (let i = 0; i < 20000; i++) {
    const near = i % 4 === 3; // a quarter about the Foregate and its road
    const x = near ? 134 + (rnd() * 2 - 1) * 120 : (rnd() * 2 - 1) * 300;
    const z = near ? 294 + (rnd() * 2 - 1) * 120 : (rnd() * 2 - 1) * 300;
    if (!Object.is(realm.walkGap(x, z), oRealm.walkGap(x, z))) differ++;
  }
  check('walkgap', !differ, `walkGap as it was at 20,000 spots: ${differ} differ`);
};

const clamp = realm.REALM_BOUND.clamp;
const inside = (x, z) => {
  const e = clamp({ x, z });
  return e === null || Math.hypot(e.x - x, e.z - z) < 1e-6;
};
SECTIONS.clamp = async () => {
  // 1. every spot of every place and path, edges and all, left where it is
  let moved = 0;
  let tried = 0;
  for (const m of Object.values(M)) {
    for (const q of m.pieces) {
      for (let u = -1; u <= 1.0001; u += 0.5 / q.hx) {
        for (let v = -1; v <= 1.0001; v += 0.5 / q.hz) {
          const uu = Math.max(-1, Math.min(1, u)) * q.hx;
          const vv = Math.max(-1, Math.min(1, v)) * q.hz;
          const x = q.x + uu * Math.cos(q.yaw) + vv * Math.sin(q.yaw);
          const z = q.z - uu * Math.sin(q.yaw) + vv * Math.cos(q.yaw);
          tried++;
          const e = clamp({ x, z });
          if (e && Math.hypot(e.x - x, e.z - z) > 1e-9) moved++;
        }
      }
    }
    for (let i = 0; i < m.path.length - 1; i++) {
      const [ax, az] = m.path[i];
      const [bx, bz] = m.path[i + 1];
      const L = Math.hypot(bx - ax, bz - az);
      for (let k = 0; k <= 1.0001; k += 0.01) {
        for (const o of [-0.98, 0, 0.98]) {
          const x = ax + (bx - ax) * k - ((bz - az) / L) * o * m.half;
          const z = az + (bz - az) * k + ((bx - ax) / L) * o * m.half;
          tried++;
          const e = clamp({ x, z });
          if (e && Math.hypot(e.x - x, e.z - z) > 1e-9) moved++;
        }
      }
    }
  }
  check('clamp', !moved, `${tried} spots on the places and paths (edges too) left alone: ${moved} moved`);
  // 2. spots outside, about each place: put on the land
  const rnd = rngOf(5);
  let bad = 0;
  let n = 0;
  const all = Object.values(M);
  for (let i = 0; i < 200000; i++) {
    const m = all[i % all.length];
    const x = m.x + (rnd() * 2 - 1) * 70;
    const z = m.z + (rnd() * 2 - 1) * 70;
    const e = clamp({ x, z });
    if (!e) continue;
    n++;
    if (!Number.isFinite(e.x) || !Number.isFinite(e.z) || clamp({ x: e.x - e.nx * 1e-7, z: e.z - e.nz * 1e-7 }) !== null) bad++;
  }
  check('clamp', !bad && n > 100000, `${n} spots outside, about the places, put back on the land: ${bad} put somewhere else`);
  // 3. the same answer as before wherever the places are not the nearest edge
  const oClamp = oRealm.REALM_BOUND.clamp;
  let differ = 0;
  let asked = 0;
  for (let i = 0; i < 100000; i++) {
    const x = (rnd() * 2 - 1) * 300;
    const z = (rnd() * 2 - 1) * 300 + 60;
    const a = oClamp({ x, z });
    const b = clamp({ x, z });
    if (a === null) {
      if (b !== null) differ++;
      continue;
    }
    if (on(x, z) <= Math.hypot(a.x - x, a.z - z) + 1e-9) continue; // a place is as near: its edge may win
    asked++;
    if (plain(a) !== plain(b)) differ++;
  }
  check('clamp', !differ, `as before at ${asked} spots where the old land's edge is the nearest, and inside it: ${differ} differ`);
  // 4. walked into the corners at 6 paces a second, 60 steps a second, 10 s each, every 5 degrees
  let escaped = 0;
  let stuck = 0;
  let walks = 0;
  let first = '';
  for (const [id, m] of Object.entries(M)) {
    const [ax, az] = m.path[0];
    const [bx, bz] = m.path[1];
    const L = Math.hypot(bx - ax, bz - az);
    const ux = (bx - ax) / L;
    const uz = (bz - az) / L;
    // (the path's last leg, for the start on the path near the place: some paths bend)
    const [px, pz] = m.path[m.path.length - 2];
    const [ex, ez] = m.path[m.path.length - 1];
    const le = Math.hypot(ex - px, ez - pz);
    const starts = [{ x: ax - ux * 6, z: az - uz * 6 }, { x: ex - ((ex - px) / le) * 3, z: ez - ((ez - pz) / le) * 3 }, { x: m.x, z: m.z }];
    for (const [si, s0] of starts.entries()) {
      for (let k = 0; k < 72; k++) {
        const ang = (k / 72) * Math.PI * 2;
        let p = { ...s0 };
        let v = { x: Math.cos(ang) * 6, z: Math.sin(ang) * 6 };
        let went = 0;
        walks++;
        for (let step = 0; step < 600; step++) {
          const q = { x: p.x + v.x / 60, z: p.z + v.z / 60 };
          const e = clamp(q);
          if (e) {
            q.x = e.x;
            q.z = e.z;
            const out = v.x * e.nx + v.z * e.nz;
            if (out > 0) v = { x: v.x - e.nx * out, z: v.z - e.nz * out };
            if (Math.hypot(v.x, v.z) < 1e-3) v = { x: Math.cos(ang) * 6, z: Math.sin(ang) * 6 }; // (he keeps pressing the key)
          }
          went += Math.hypot(q.x - p.x, q.z - p.z);
          p = q;
          if (!inside(p.x, p.z)) {
            escaped++;
            first ||= `${id} from ${['before the mouth', "near the path's end", 'the middle'][si]} at ${k * 5}°: out at (${f2(p.x)}, ${f2(p.z)})`;
            break;
          }
        }
        if (went < 1) {
          stuck++;
          first ||= `${id} from ${['before the mouth', "near the path's end", 'the middle'][si]} at ${k * 5}°: stuck at (${f2(p.x)}, ${f2(p.z)})`;
        }
      }
    }
  }
  check('clamp', walks === 216 * Object.keys(M).length && !escaped && !stuck, `${walks} walks into the corners (from before each mouth, near each path's end, each place's middle; every 5 degrees): ${escaped} left the land, ${stuck} stuck${first ? ' — the first: ' + first : ''}`);
};

// a man (a circle 0.35 across the middle) pushed out of every collider, then held to the land — as player.js does
const BODY = 0.35;
function pushOut(p, c) {
  if (c.y0 !== undefined && c.y0 > 1.8) return; // overhead
  if (c.r !== undefined) {
    const d = Math.hypot(p.x - c.x, p.z - c.z);
    if (d < c.r + BODY && d > 1e-9) {
      p.x = c.x + ((p.x - c.x) / d) * (c.r + BODY);
      p.z = c.z + ((p.z - c.z) / d) * (c.r + BODY);
    }
    return;
  }
  const turned = c.cos !== undefined;
  const cx = turned ? c.x : (c.minX + c.maxX) / 2;
  const cz = turned ? c.z : (c.minZ + c.maxZ) / 2;
  const hx = turned ? c.halfX : (c.maxX - c.minX) / 2;
  const hz = turned ? c.halfZ : (c.maxZ - c.minZ) / 2;
  const cos = turned ? c.cos : 1;
  const sin = turned ? c.sin : 0;
  const dx = p.x - cx;
  const dz = p.z - cz;
  let u = dx * cos - dz * sin;
  let v = dx * sin + dz * cos;
  const nu = Math.max(-hx, Math.min(hx, u));
  const nv = Math.max(-hz, Math.min(hz, v));
  const d = Math.hypot(u - nu, v - nv);
  if (d >= BODY) return;
  if (d > 1e-9) {
    u = nu + ((u - nu) / d) * BODY;
    v = nv + ((v - nv) / d) * BODY;
  } else if (hx - Math.abs(u) < hz - Math.abs(v)) u = Math.sign(u || 1) * (hx + BODY);
  else v = Math.sign(v || 1) * (hz + BODY);
  p.x = cx + u * cos + v * sin;
  p.z = cz - u * sin + v * cos;
}
function walk(cols, from, marks) {
  const p = { ...from };
  let time = 0;
  for (const t of marks) {
    let still = 0;
    while (Math.hypot(t.x - p.x, t.z - p.z) > 0.3) {
      const d = Math.hypot(t.x - p.x, t.z - p.z);
      const was = { ...p };
      p.x += ((t.x - p.x) / d) * Math.min(d, 6 / 60);
      p.z += ((t.z - p.z) / d) * Math.min(d, 6 / 60);
      for (const c of cols) pushOut(p, c);
      const e = clamp(p);
      if (e) {
        p.x = e.x;
        p.z = e.z;
      }
      time += 1 / 60;
      still = Math.hypot(p.x - was.x, p.z - was.z) < 0.02 ? still + 1 : 0;
      if (still > 120 || time > 120) return { ok: false, at: { ...p }, time };
    }
  }
  return { ok: true, at: p, time };
}

SECTIONS.mouths = async () => {
  const { buildWorld } = await ours('src/scene/world.js');
  const { planPath } = await ours('src/player/pathfind.js');
  const now = new Date(2026, 11, 7, 13, 0, 0);
  const world = buildWorld(new THREE.Scene(), () => now, () => now, {});
  const cols = world.colliders;
  const spawn = LAYOUT.playerSpawn;
  for (const [id, m] of Object.entries(M)) {
    const [ax, az] = m.path[0];
    const [bx, bz] = m.path[1];
    const L = Math.hypot(bx - ax, bz - az);
    const inner = { x: ax - ((bx - ax) / L) * 1.5, z: az - ((bz - az) / L) * 1.5 }; // a pace and a half inside the clearing
    const route = planPath(cols, spawn, inner);
    const end = route?.[route.length - 1];
    check('mouths', !!route && end.x === inner.x && end.z === inner.z, `${id}: the walk home's planner finds a way from the hovel to its path's mouth${route ? ` (${route.length} legs)` : ' — NONE'}`);
    // and on from the mouth along the path to the Coronation's ground, and back
    const marks = [...m.path.slice(1).map(([x, z]) => ({ x, z })), { x: m.ceremony.x, z: m.ceremony.z }];
    const there = walk(cols, inner, marks);
    const back = there.ok ? walk(cols, there.at, [...marks.slice(0, -1).reverse(), { x: ax, z: az }, inner]) : { ok: false, at: there.at, time: 0 };
    check('mouths', there.ok && back.ok, `${id}: walked from the mouth to the Coronation's ground (${f2(m.ceremony.x)}, ${f2(m.ceremony.z)}) in ${f2(there.time)} s and back${there.ok && back.ok ? '' : ` — held at (${f2((there.ok ? back : there).at.x)}, ${f2((there.ok ? back : there).at.z)})`}`);
  }
};

SECTIONS.drawn = async () => {
  const rnd = rngOf(99);
  let walked = 0;
  let walkedBad = 0;
  let near = 0;
  let nearBad = 0;
  let far = 0;
  let farBad = 0;
  let between = 0;
  let betweenBad = 0;
  for (let i = 0; i < 200000; i++) {
    const x = (rnd() * 2 - 1) * 300;
    const z = (rnd() * 2 - 1) * 300;
    const g = realm.masterGap(x, z);
    if (!carved(x, z)) {
      walked++;
      if (!Object.is(T.terrainHeight(x, z), oT.terrainHeight(x, z))) walkedBad++;
    }
    const drawn = T.landHeight(x, z);
    if (g < 14) {
      if (carved(x, z)) continue;
      near++;
      if (!Object.is(drawn, T.terrainHeight(x, z))) nearBad++;
    } else if (g > 40) {
      far++;
      if (!Object.is(drawn, oT.landHeight(x, z))) farBad++;
    } else {
      if (carved(x, z)) continue;
      between++;
      const h = T.terrainHeight(x, z);
      const was = oT.landHeight(x, z);
      if (Math.abs(drawn - h) > Math.abs(was - h) + 1e-9) betweenBad++; // let down toward the walked land, never past it
    }
  }
  check('drawn', !walkedBad, `the walked land as it was at ${walked} spots off the workshop's carves: ${walkedBad} differ`);
  check('drawn', !nearBad && near > 5000, `the drawn land IS the walked land within 14 of a place or its path, at ${near} spots: ${nearBad} differ`);
  check('drawn', !farBad && far > 100000, `the drawn land as it was past 40, at ${far} spots: ${farBad} differ`);
  check('drawn', !betweenBad, `between 14 and 40, let down toward the walked land and never past it, at ${between} spots: ${betweenBad} not`);
};

let terrainMesh = null;
const ourTerrain = () => (terrainMesh ??= T.buildTerrain());
// every triangle of a built land, as [ax, ay, az, bx, by, bz, cx, cy, cz]
function trianglesOf(group, keep) {
  const out = [];
  for (const mesh of group.children) {
    const p = mesh.geometry.attributes.position.array;
    for (let k = 0; k < p.length; k += 9) if (!keep || keep(p, k)) out.push(p.slice(k, k + 9));
  }
  return out;
}
SECTIONS.carves = async () => {
  const noCarve = await ours('src/scene/terrain.js', 'nocarve');
  // walked-only: inside every carve the walked land is the room's floor, the drawn land what it would be without them
  let floorBad = 0;
  let drawnBad = 0;
  let edgeBad = 0;
  let n = 0;
  for (const c of CARVES) {
    for (let x = c.minX + 0.013; x < c.maxX; x += 0.137) {
      for (let z = c.minZ + 0.011; z < c.maxZ; z += 0.137) {
        n++;
        if (T.terrainHeight(x, z) !== R.y) floorBad++;
        if (!Object.is(T.landHeight(x, z), noCarve.landHeight(x, z))) drawnBad++;
      }
    }
    // a hair outside each edge: the land as it is without the carves
    for (let t = 0.01; t < 1; t += 0.01) {
      for (const [x, z] of [[c.minX - 1e-6, c.minZ + (c.maxZ - c.minZ) * t], [c.maxX + 1e-6, c.minZ + (c.maxZ - c.minZ) * t], [c.minX + (c.maxX - c.minX) * t, c.minZ - 1e-6], [c.minX + (c.maxX - c.minX) * t, c.maxZ + 1e-6]]) {
        if (carved(x, z)) continue;
        if (!Object.is(T.terrainHeight(x, z), noCarve.terrainHeight(x, z))) edgeBad++;
      }
    }
  }
  check('carves', !floorBad && !edgeBad, `the walked land carved to the room's floor (${R.y}) under the room and the stair, walls and all, at ${n} spots (${floorBad} not), and only there (${edgeBad} spots a hair outside differ)`);
  check('carves', !drawnBad, `the drawn land over the carves as it is without them (the carves are walked-only): ${drawnBad} differ`);
  // the drawn land as built: its lowest vertex over the room and its walls and 1.7 round, and over the covered stair
  const land = ourTerrain();
  let lowRoom = Infinity;
  let lowStair = Infinity;
  for (const mesh of land.children) {
    const p = mesh.geometry.attributes.position.array;
    for (let k = 0; k < p.length; k += 3) {
      const x = p[k];
      const y = p[k + 1];
      const z = p[k + 2];
      if (inBox(CARVES[0], x, z, 1.7)) lowRoom = Math.min(lowRoom, y);
      // (1.7 round it every way, past the portal too: there the land is the mouth's edges and beside them)
      if (x > S.minX - S.wall - 1.7 && x < S.maxX + S.wall + 1.7 && z > S.minZ - 1.7 && z < S.cover + 1.7 && !inBox(CARVES[0], x, z)) lowStair = Math.min(lowStair, y);
    }
  }
  check('carves', lowRoom >= R.top + 0.2, `the drawn land over the room and its walls and 1.7 round: lowest ${f4(lowRoom)}, the roof's top ${R.top} — ${f2(lowRoom - R.top)} under it (≥ 0.2)`);
  const roofTop = treadAt(S.cover) + 2.3 + 0.3; // the covered stair's roof at its highest: its head's tread, headroom 2.3 and a slab 0.3
  check('carves', lowStair >= roofTop + 0.2, `the drawn land over the covered stair (to ${S.cover}) and 1.7 round: lowest ${f4(lowStair)}, its roof's top at most ${f4(roofTop)} — ${f2(lowStair - roofTop)} under it (≥ 0.2)`);
  // the mouth: the one hole in the whole land, and exactly the stair's open part between its walls
  const MOUTH = { minX: S.minX, maxX: S.maxX, minZ: S.cover, maxZ: S.maxZ };
  let signed = 0;
  let over = 0;
  const near = [];
  for (const t of trianglesOf(land)) {
    signed += ((t[3] - t[0]) * (t[8] - t[2]) - (t[6] - t[0]) * (t[5] - t[2])) / 2;
    const xs = [t[0], t[3], t[6]];
    const zs = [t[2], t[5], t[8]];
    if (Math.max(...xs) > MOUTH.minX - 2 && Math.min(...xs) < MOUTH.maxX + 2 && Math.max(...zs) > MOUTH.minZ - 2 && Math.min(...zs) < MOUTH.maxZ + 2) near.push(t);
  }
  // the land's whole square, from terrain.js's own grid (on main 40 × 46 tiles of 32; 49 × 51 since the city came in)
  const grid = T.tileCellsForBench();
  const full = grid.NX * grid.TILE * grid.NZ * grid.TILE;
  const hole = full - Math.abs(signed);
  const mouthArea = (MOUTH.maxX - MOUTH.minX) * (MOUTH.maxZ - MOUTH.minZ);
  const covered = (x, z) =>
    near.some((t) => {
      const d1 = (x - t[3]) * (t[2] - t[5]) - (t[0] - t[3]) * (z - t[5]);
      const d2 = (x - t[6]) * (t[5] - t[8]) - (t[3] - t[6]) * (z - t[8]);
      const d3 = (x - t[0]) * (t[8] - t[2]) - (t[6] - t[0]) * (z - t[2]);
      return !((d1 < 0 || d2 < 0 || d3 < 0) && (d1 > 0 || d2 > 0 || d3 > 0));
    });
  let inOpen = 0;
  let outBare = 0;
  for (let t = 0.02; t < 1; t += 0.04) {
    const x = MOUTH.minX + (MOUTH.maxX - MOUTH.minX) * t;
    const z = MOUTH.minZ + (MOUTH.maxZ - MOUTH.minZ) * t;
    for (const [px, pz] of [[MOUTH.minX + 0.01, z], [MOUTH.maxX - 0.01, z], [x, MOUTH.minZ + 0.01], [x, MOUTH.maxZ - 0.01], [x, z]]) if (covered(px, pz)) inOpen++;
    for (const [px, pz] of [[MOUTH.minX - 0.01, z], [MOUTH.maxX + 0.01, z], [x, MOUTH.minZ - 0.01], [x, MOUTH.maxZ + 0.01]]) if (!covered(px, pz)) outBare++;
  }
  check('carves', Math.abs(hole - mouthArea) < 1e-3 && !inOpen && !outBare, `the land is whole but for the stair's mouth (x ${MOUTH.minX}…${MOUTH.maxX}, z ${MOUTH.minZ}…${MOUTH.maxZ}): ${f4(hole)} left out against its ${f4(mouthArea)}; ${inOpen} points within it drawn, ${outBare} a hair outside it bare`);
};

SECTIONS.meadow = async () => {
  const layoutNow = await ours('src/scene/layout.js');
  const { LAYOUT: OLD } = await theirs('src/scene/layout.js');
  check('meadow', !('drill' in LAYOUT) && !('drillGap' in layoutNow) && !!OLD.drill, 'the old yard is gone from the site plan (LAYOUT.drill, drillGap)');
  // its meadow back, tuft for tuft: ours against the base's with its weeding there taken out (and the base's own)
  const { old, now } = await bothScatters();
  const ours_ = (await ours('src/scene/flora.js')).buildFlora(now.out);
  const without = (await theirs('src/scene/flora.js', 'nodrill')).buildFlora(old.out);
  const was = (await theirs('src/scene/flora.js')).buildFlora(old.out);
  const diff = sameMeshes(meshesOf(without), meshesOf(ours_));
  const Y = OLD.drill;
  const inYard = (g) => {
    let n = 0;
    for (const m of meshesOf(g)) {
      const p = m.arrays.find(([k]) => k === 'position')[1];
      for (let k = 0; k < p.length; k += 3) if (Math.abs(p[k] - Y.x) < Y.halfX && Math.abs(p[k + 2] - Y.z) < Y.halfZ) n++;
    }
    return n;
  };
  const back = inYard(ours_);
  const before = inYard(was);
  check('meadow', !diff, `the meadow bit for bit as the base's would grow without the old yard's weeding${diff ? ` — ${diff}` : ''}`);
  check('meadow', back > before + 500, `the old yard grown over again: ${back} points of meadow in it (the base: ${before})`);
  // the village's ground: coloured as the base's without the yard's paint (and the base's own did have it)
  const inVillage = (p, k) => {
    const x = (p[k] + p[k + 3] + p[k + 6]) / 3;
    const z = (p[k + 2] + p[k + 5] + p[k + 8]) / 3;
    // (within 85 of the middle the hills' gap is at most 7, so where a place is farther than 8 neither its earth
    // nor the forest floor folded with it can touch the colour)
    return x * x + z * z < 85 * 85 && realm.masterGap(x, z) > 8;
  };
  const colours = (land) => {
    const out = [];
    for (const mesh of land.children) {
      const p = mesh.geometry.attributes.position.array;
      const c = mesh.geometry.attributes.color.array;
      for (let k = 0; k < p.length; k += 9) if (inVillage(p, k)) out.push(...p.slice(k, k + 9), ...c.slice(k, k + 9));
    }
    return out;
  };
  const a = colours((await theirs('src/scene/terrain.js', 'nodrill')).buildTerrain());
  const b = colours(ourTerrain());
  const c = colours(oT.buildTerrain());
  check('meadow', same(a, b) && !same(c, b), `the village's ground (${a.length / 18} facets) coloured as the base's without the old yard's paint${same(a, b) ? '' : ' — NOT'}${same(c, b) ? ' (and no different from the base with it: the check sees nothing)' : ''}`);
};

SECTIONS.regions = async () => {
  const rnd = rngOf(4242);
  let bad = 0;
  let wood = 0;
  for (let i = 0; i < 100000; i++) {
    const x = (rnd() * 2 - 1) * 260;
    const z = (rnd() * 2 - 1) * 260 + (i % 5 === 0 ? 200 : 0);
    const a = oRealm.regionAt(x, z);
    const b = realm.regionAt(x, z);
    const want = a === 'martia' || a === 'village' ? a : on(x, z) < 4 ? 'wood' : 'road';
    if (b === 'wood') wood++;
    if (b !== want) bad++;
  }
  check('regions', !bad && wood > 1000, `regionAt at 100,000 spots: 'wood' exactly where a place, its path or the workshop is within 4 (${wood} spots), 'martia', 'village' and 'road' as they were: ${bad} wrong`);
};

SECTIONS.woods = async () => {
  const { now } = await bothScatters();
  const { buildMasterwoods } = await ours('src/scene/masterwoods.js');
  const before = plain({ trees: now.out.trees, wood: now.out.wood });
  const adds = [];
  globalThis.__landAdd = (id, geo, x, y, z) => adds.push({ x, z });
  let mw;
  try {
    mw = buildMasterwoods({ scene: new THREE.Scene(), wood: now.out.wood, trees: now.out.trees });
  } finally {
    globalThis.__landAdd = undefined;
  }
  check('woods', plain({ trees: now.out.trees, wood: now.out.wood }) === before, "scatter's lists untouched by the masters' woods (theirs is a list of its own)");
  // a place's cost
  for (const id of Object.keys(M)) {
    const sub = mw.group.getObjectByName(`masterwoods-${id}`);
    let tris = 0;
    let calls = 0;
    sub?.traverse((o) => {
      if (!o.isMesh) return;
      const g = o.geometry;
      tris += (g.index ? g.index.count : g.attributes.position.count) / 3;
      calls += 1 + (o.castShadow ? 1 : 0);
    });
    const trees = sub?.getObjectByName(`masterwoods-${id}-trees`);
    check('woods', !!sub && tris <= 20000 && calls <= 3 && tris > 2000, `${id}: ${tris} triangles (≤ 20,000), ${calls} draw calls with the shadow's (≤ 3)`);
    check('woods', !!trees?.castShadow && !!trees?.geometry.attributes.sway, `${id}: its trees cast shadows and sway`);
  }
  // where they stand
  const T_ = W.thicket;
  let onGround = 0;
  let inThicket = 0;
  let byWalk = 0;
  for (const t of mw.trees) {
    if (on(t.x, t.z) < 0.45 * t.s + 0.15 - 1e-9) onGround++;
    if (inBox(T_, t.x, t.z)) inThicket++;
    if (realm.walkGap(t.x, t.z) < 0.45 * t.s + 1 - 1e-9 && !isGervaseTrunk(t)) byWalk++;
  }
  check('woods', !onGround && !byWalk && mw.trees.length > 300, `${mw.trees.length} trees, none on (or within 0.15 of) a place, a path or the workshop, none in the clearing's or the road's way: ${onGround} / ${byWalk}`);
  const deep = adds.filter((a) => inBox(T_, a.x, a.z, -3)).length;
  let grassIn = 0;
  mw.group.traverse((o) => {
    if (!o.isMesh || !o.name.endsWith('-grass')) return;
    const p = o.geometry.attributes.position.array;
    for (let k = 0; k < p.length; k += 3) if (inBox(T_, p[k], p[k + 2], -0.8)) grassIn++;
  });
  check('woods', !inThicket && !deep && !grassIn, `the workshop's thicket left to its builder: ${inThicket} trees in it, ${deep} parts of plants more than 3 into it, ${grassIn} blades in it`);
  check('woods', CARVES.every((c) => c.minX >= T_.minX && c.maxX <= T_.maxX && c.minZ >= T_.minZ && c.maxZ <= T_.maxZ), 'the carves lie inside the thicket, so no tree of theirs stands on one');
  // colliders: on exactly the trunks a man can reach, and the four markers
  const want = new Set(mw.trees.filter((t) => Math.min(realm.masterGap(t.x, t.z), realm.walkGap(t.x, t.z)) - 0.45 * t.s < 1).map((t) => `${t.x},${t.z},${0.45 * t.s}`));
  const got = mw.colliders.filter((c) => mw.trees.some((t) => t.x === c.x && t.z === c.z));
  const gotSet = new Set(got.map((c) => `${c.x},${c.z},${c.r}`));
  const sameSet = want.size === gotSet.size && [...want].every((k) => gotSet.has(k));
  check('woods', sameSet && mw.colliders.length === got.length + 4, `colliders on the ${want.size} trunks a man can reach (within 1 of where he may stand) and on nothing else but the 4 markers: ${got.length} on trunks, ${mw.colliders.length - got.length} others`);
  const markers = mw.colliders.filter((c) => !got.includes(c));
  const SIDES = { warin: 1, idonea: -1, basilia: 1, oswin: -1 };
  let markersOk = markers.length === 4;
  for (const [id, side] of Object.entries(SIDES)) {
    const m = M[id];
    const [ax, az] = m.path[0];
    const [bx, bz] = m.path[1];
    const L = Math.hypot(bx - ax, bz - az);
    const ux = (bx - ax) / L;
    const uz = (bz - az) / L;
    const x = ax + ux * 0.6 - uz * side * (m.half + 1);
    const z = az + uz * 0.6 + ux * side * (m.half + 1);
    if (!markers.some((c) => Math.hypot(c.x - x, c.z - z) < 1e-9)) markersOk = false;
  }
  const g0 = M.gervase.path[0];
  const nearGervase = mw.colliders.filter((c) => Math.hypot(c.x - g0[0], c.z - g0[1]) < 6 && !isGervaseTrunk(c));
  check('woods', markersOk && !nearGervase.length, "a marker at the mouths of Sir Warin's, Dame Idonea's, Lady Basilia's and Elder Oswin's paths, beside each, a pace out; none at Master Gervase's (only his two trunks)");
};
// The Five Virtues (2026-12-14) added a FIFTH place — Elder Oswin's grove, in the wood north-west — after the
// four were built and proved. The base knows no master's place at all, so every section here already holds the
// five against it by the places' own rules. This one holds the five against the FOUR: our own files with the
// grove taken out of the site plan in memory (?nogrove). Whatever differs must be the grove's own — its
// ground, its hollow, its paint, the trees it and its path take, its wood — and nothing else may have moved.
SECTIONS.fifth = async () => {
  const FOUR = 'nogrove';
  const { FAR_CLEAR } = await ours('src/scene/scatter.js');
  const fRealm = await ours('src/scene/realm.js', FOUR);
  const fT = await ours('src/scene/terrain.js', FOUR);
  const fM = (await ours('src/scene/layout.js', FOUR)).LAYOUT.masters;
  const O = M.oswin;
  const older = Object.keys(fM);
  check('fifth', older.length === 4 && Object.keys(M).join() === [...older, 'oswin'].join() && older.every((id) => plain(M[id]) === plain(fM[id])), `the site plan: the four older places as they were (${older.join(', ')}), Elder Oswin's the last of it`);
  // how far a spot lies outside the grove's own ground and path (< 0 on them)
  const groveGap = (x, z) => {
    let g = Infinity;
    for (const q of O.pieces) g = Math.min(g, rectGap({ yaw: 0, ...q }, x, z));
    for (let k = 0; k < O.path.length - 1; k++) {
      const [ax, az] = O.path[k];
      const [bx, bz] = O.path[k + 1];
      const t = Math.min(1, Math.max(0, ((x - ax) * (bx - ax) + (z - az) * (bz - az)) / ((bx - ax) ** 2 + (bz - az) ** 2)));
      g = Math.min(g, Math.hypot(x - ax - t * (bx - ax), z - az - t * (bz - az)) - O.half);
    }
    return g;
  };

  // the realm: the masters' ground is the old ground and the grove's; the village's, the road's and the
  // workshop's as they were; the regions as they were more than 4 from the grove; the land's far gate unmoved
  const rnd = rngOf(1214);
  let gapBad = 0;
  let restBad = 0;
  let regionBad = 0;
  let walkedBad = 0;
  let farLand = 0;
  let farBad = 0;
  let hollow = 0;
  let nearGrove = 0;
  let farTiles = 0;
  let tilesBad = 0;
  // The drawn land is laid in tiles of 32, each as fine as it must be (terrain.js tileCells): a place makes a tile
  // fine when the tile's middle is within 14 and half a tile's diagonal of its ground, and a tile that changes
  // may move the edge of the tile beside it (a fine edge is laid along a coarse one). So the grove cannot have
  // touched a tile whose middle is farther from it than that and one tile more.
  const TILE = 32;
  const TILES_OUT = 14 + TILE * Math.SQRT1_2 + TILE;
  const tileGap = (x, z) => groveGap((Math.floor((x + 576) / TILE) + 0.5) * TILE - 576, (Math.floor((z + 576) / TILE) + 0.5) * TILE - 576);
  const N = 60000;
  for (let i = 0; i < N; i++) {
    // (a third of the spots about the grove itself, the rest over the whole land)
    const x = i % 3 ? (rnd() * 2 - 1) * 300 : O.x + (rnd() * 2 - 1) * 80;
    const z = i % 3 ? (rnd() * 2 - 1) * 300 : O.z + (rnd() * 2 - 1) * 80;
    const g = groveGap(x, z);
    if (Math.abs(realm.masterGap(x, z) - Math.min(fRealm.masterGap(x, z), g)) > 1e-9) gapBad++;
    if (!Object.is(realm.underGap(x, z), fRealm.underGap(x, z)) || !Object.is(realm.walkGap(x, z), fRealm.walkGap(x, z))) restBad++;
    if (g > 4 + 1e-9 && realm.regionAt(x, z) !== fRealm.regionAt(x, z)) regionBad++;
    // the land: walked as it was everywhere; drawn as it was past the grove's hollow (40) — and its facets as they
    // were in every tile the grove cannot have touched (below)
    if (!Object.is(T.terrainHeight(x, z), fT.terrainHeight(x, z))) walkedBad++;
    if (g > 40) {
      farLand++;
      if (!Object.is(T.landHeight(x, z), fT.landHeight(x, z))) farBad++;
      if (tileGap(x, z) > TILES_OUT) {
        farTiles++;
        if (!Object.is(T.surfaceHeight(x, z), fT.surfaceHeight(x, z))) tilesBad++;
      }
    } else if (g < 14) {
      nearGrove++;
      if (!Object.is(T.landHeight(x, z), fT.landHeight(x, z))) hollow++;
    }
  }
  check('fifth', !gapBad && !restBad && realm.MASTERS_REACH === fRealm.MASTERS_REACH, `at ${N} spots the masters' ground is the four's and the grove's (${gapBad} wrong); the clearing's, the road's and the workshop's gaps bit for bit (${restBad} wrong); the land's far gate unmoved (MASTERS_REACH ${f2(realm.MASTERS_REACH)})`);
  check('fifth', !regionBad, `regionAt as it was wherever the grove and its path are more than 4 off: ${regionBad} wrong`);
  check('fifth', !walkedBad && !farBad && farLand > 20000, `the walked land as it was at every spot (${walkedBad} moved); the drawn land as it was at the ${farLand} spots more than 40 from the grove (${farBad} moved)`);
  check('fifth', hollow > 100, `(the check sees the grove's hollow: within 14 of it the drawn land moved at ${hollow} of ${nearGrove} spots)`);
  check('fifth', !tilesBad && farTiles > 20000, `the ground as its facets lie (surfaceHeight) as it was at the ${farTiles} spots in tiles the grove cannot have touched (${tilesBad} moved)`);

  // the ground's facets and colours: as they were, corner for corner, in every tile the grove cannot have touched;
  // its own ground seen; and what its finer tiles cost
  const facets = (land, keep) => {
    const out = [];
    for (const mesh of land.children) {
      const p = mesh.geometry.attributes.position.array;
      const c = mesh.geometry.attributes.color.array;
      for (let k = 0; k < p.length; k += 9) if (keep((p[k] + p[k + 3] + p[k + 6]) / 3, (p[k + 2] + p[k + 5] + p[k + 8]) / 3)) out.push(...p.slice(k, k + 9), ...c.slice(k, k + 9));
    }
    return out;
  };
  const count = (land) => land.children.reduce((n, mesh) => n + mesh.geometry.attributes.position.count / 3, 0);
  const fLand = fT.buildTerrain();
  const far5 = facets(ourTerrain(), (x, z) => tileGap(x, z) > TILES_OUT);
  const far4 = facets(fLand, (x, z) => tileGap(x, z) > TILES_OUT);
  const on5 = facets(ourTerrain(), (x, z) => groveGap(x, z) < 0);
  const on4 = facets(fLand, (x, z) => groveGap(x, z) < 0);
  check('fifth', same(far5, far4) && far5.length > 18 * 10000, `the ground's ${far5.length / 18} facets in tiles the grove cannot have touched (a tile's middle more than ${f2(TILES_OUT)} from it): every corner and colour as it was${same(far5, far4) ? '' : ' — NOT'}`);
  check('fifth', on5.length > 0 && !same(on5, on4), `(the check sees the grove's own ground: ${on5.length / 18} facets on it now, ${on4.length / 18} before; the tiles it makes fine cost ${count(ourTerrain()) - count(fLand)} facets more, of ${count(ourTerrain())})`);

  // the backdrop: every tree of the wood drawn as before, in order (no re-roll); the only trees gone are those
  // the rule gives the grove and its path; every other as it was, stood on today's drawn land
  const five = (await bothScatters()).now;
  const four = watchScatter(await ours('src/scene/scatter.js', FOUR));
  let order = five.trees.length === four.trees.length;
  for (let i = 0; order && i < five.trees.length; i++) {
    const a = four.trees[i];
    const b = five.trees[i];
    order = a.x === b.x && a.z === b.z && a.s === b.s && a.near === b.near;
  }
  check('fifth', order, `every one of the wood's ${four.trees.length} trees drawn as before the grove, in order, at the same place and size (no re-roll)`);
  let taken = 0;
  let takenNear = 0;
  let wrongTake = 0;
  let wrongAdds = 0;
  let worstShape = 0;
  let off = 0;
  let kept = 0;
  for (let i = 0; order && i < five.trees.length; i++) {
    const a = four.trees[i];
    const b = five.trees[i];
    if (!a.adds.length) {
      if (b.adds.length) wrongTake++; // (a tree the four took out, standing again)
      continue;
    }
    if (!b.adds.length) {
      taken++;
      if (b.near) takenNear++;
      if (!(groveGap(b.x, b.z) < (b.near ? 2.2 * b.s : FAR_CLEAR))) wrongTake++;
      continue;
    }
    kept++;
    if (a.adds.length !== b.adds.length) {
      wrongAdds++;
      continue;
    }
    const lift = T.surfaceHeight(b.x, b.z) - fT.surfaceHeight(b.x, b.z);
    for (let k = 0; k < a.adds.length; k++) {
      const p = a.adds[k];
      const q = b.adds[k];
      if (p.id !== q.id || p.x !== q.x || p.z !== q.z || !same(p.c, q.c) || !same(p.w, q.w) || p.p.length !== q.p.length) {
        wrongAdds++;
        continue;
      }
      if (Math.abs(q.y - p.y - lift) > 1e-9) off++;
      if (q.y === p.y) {
        if (!same(p.p, q.p)) wrongAdds++;
        continue;
      }
      for (let j = 0; j < p.p.length; j++) worstShape = Math.max(worstShape, Math.abs(q.p[j] - (j % 3 === 1 ? q.y : 0) - (p.p[j] - (j % 3 === 1 ? p.y : 0))));
    }
  }
  check('fifth', order && taken > 10 && !wrongTake, `the grove and its path take ${taken} trees of the wood (${takenNear} near, ${taken - takenNear} far), each one the rule gives them (within 2.2 × its size, or a far one within ${FAR_CLEAR}), and no other tree came or went: ${wrongTake} wrong`);
  check('fifth', order && !wrongAdds && !off && worstShape < 2e-4, `the ${kept} trees kept by both: every add the same batch, place, shape (worst ${worstShape.toExponential(1)}), colour and sway (${wrongAdds} differ), each on today's drawn land (${off} off)`);
  check('fifth', same(four.adds.map((a) => a.id), five.adds.map((a) => a.id)) && four.adds.every((a, k) => a.x === five.adds[k].x && a.y === five.adds[k].y && a.z === five.adds[k].z && same(a.p, five.adds[k].p) && same(a.c, five.adds[k].c)) && plain(four.out.trees) === plain(five.out.trees) && plain(four.out.rocks) === plain(five.out.rocks) && plain(four.out.colliders) === plain(five.out.colliders), `the clearing's own trees, rocks and pebbles (${five.adds.length} adds) and scatter's lists bit for bit as before the grove`);

  // the masters' woods. Each wood has streams of its own and is planted in the site plan's order, the grove's
  // last: so (1) with the grove's own wood left unplanted, the four older woods are bit for bit what they are
  // with it — its trees stand after theirs in the lists, its colliders after theirs.
  const planted = (mod, sc) => {
    const adds = [];
    const batches = []; // (a batch is told by its place in this build: the first one made, the second…)
    globalThis.__landAdd = (id, geo, x, y, z) => {
      if (!batches.includes(id)) batches.push(id);
      adds.push({ id: batches.indexOf(id), x, y, z, p: geo.attributes.position.array.slice(), c: geo.attributes.color?.array.slice() ?? null });
    };
    try {
      return { ...mod.buildMasterwoods({ scene: new THREE.Scene(), wood: sc.out.wood, trees: sc.out.trees }), adds };
    } finally {
      globalThis.__landAdd = undefined;
    }
  };
  const mw5 = planted(await ours('src/scene/masterwoods.js'), five);
  const bare = planted(await ours('src/scene/masterwoods.js', 'nogrovewood'), five);
  const mw4 = planted(await ours('src/scene/masterwoods.js', FOUR), four);
  const sub = (mw, id) => mw.group.getObjectByName(`masterwoods-${id}`);
  const unlike = (a, b) => (a && b ? sameMeshes(meshesOf(a), meshesOf(b)) : 'not built');
  const disturbed = older.map((id) => [id, unlike(sub(bare, id), sub(mw5, id))]).filter(([, d]) => d);
  const own = mw5.trees.slice(bare.trees.length);
  const ownWood = sub(mw5, 'oswin');
  check('fifth', !disturbed.length && plain(mw5.trees.slice(0, bare.trees.length)) === plain(bare.trees) && plain(mw5.colliders.slice(0, bare.colliders.length)) === plain(bare.colliders), `the four older woods planted before the grove's and untouched by it, mesh for mesh; their ${bare.trees.length} trees and ${bare.colliders.length} colliders the first of the lists${disturbed.map(([id, d]) => ` — ${id}: ${d}`).join('')}`);
  let astray = 0;
  for (const t of own) if (groveGap(t.x, t.z) > FAR_CLEAR + 1e-9 || on(t.x, t.z) < 0) astray++;
  check('fifth', own.length > 30 && !!ownWood && !sub(mw4, 'oswin') && !sub(bare, 'oswin') && mw5.group.children.at(-1) === ownWood && !astray, `the grove's wood planted last: ${own.length} trees and ${mw5.colliders.length - bare.colliders.length} colliders (its cairn among them), every tree within ${FAR_CLEAR} of its ground or path and none on a master's ground (${astray} astray)`);

  // (2) The four older woods against what they were BEFORE the grove. A place far from it (its ground more than
  // twice the woods' reach off) keeps its wood bit for bit. A neighbor's wood gives way to it only by the woods'
  // own rule: a tree is gone only within the woods' reach of the grove (nearer its ground than its own place's,
  // or on it, by its path or over its Coronation's ground) — or because a tree planted before it now stands in
  // its room; a tree has come only where one that stood in its room is gone. All else planted of it (ferns,
  // bushes) more than the reach and a tree's room from the grove is as it was.
  const apart = (id) => {
    let least = Infinity;
    const m = M[id];
    const gap = (x, z) => {
      let g = Infinity;
      for (const q of m.pieces) if (!q.under) g = Math.min(g, rectGap({ yaw: 0, ...q }, x, z));
      for (let k = 0; k < m.path.length - 1; k++) {
        const [ax, az] = m.path[k];
        const [bx, bz] = m.path[k + 1];
        const t = Math.min(1, Math.max(0, ((x - ax) * (bx - ax) + (z - az) * (bz - az)) / ((bx - ax) ** 2 + (bz - az) ** 2)));
        g = Math.min(g, Math.hypot(x - ax - t * (bx - ax), z - az - t * (bz - az)) - m.half);
      }
      return g;
    };
    for (let x = O.x - 60; x <= O.x + 60; x += 1) for (let z = O.z - 60; z <= O.z + 60; z += 1) if (groveGap(x, z) <= 0) least = Math.min(least, gap(x, z));
    return least;
  };
  const far = older.filter((id) => apart(id) > 2 * FAR_CLEAR);
  const neighbors = older.filter((id) => !far.includes(id));
  const farUnlike = far.map((id) => [id, unlike(sub(mw4, id), sub(bare, id))]).filter(([, d]) => d);
  check('fifth', far.length >= 3 && !farUnlike.length, `the woods of the places far from the grove (${far.map((id) => `${id} ${f2(apart(id))} off`).join(', ')}): mesh for mesh, bit for bit, as they were before it${farUnlike.map(([id, d]) => ` — ${id}: ${d}`).join('')}`);
  const keyOf = (t) => `${t.x},${t.z},${t.s},${t.ry},${t.kind}`;
  const was = new Set(mw4.trees.map(keyOf));
  const is = new Set(bare.trees.map(keyOf));
  const gone = mw4.trees.filter((t) => !is.has(keyOf(t)));
  const come = bare.trees.filter((t) => !was.has(keyOf(t)));
  const felled = four.out.wood.filter((t) => !five.out.wood.some((k) => k.x === t.x && k.z === t.z)); // (the backdrop's trees the grove took)
  const inRoom = (t, others) => others.some((o) => Math.hypot(o.x - t.x, o.z - t.z) < 0.8 * (o.s + t.s));
  const goneWrong = gone.filter((t) => !(groveGap(t.x, t.z) < FAR_CLEAR) && !inRoom(t, come));
  const comeWrong = come.filter((t) => !inRoom(t, gone) && !inRoom(t, felled));
  const reach = Math.max(0, ...gone.map((t) => groveGap(t.x, t.z)), ...come.map((t) => groveGap(t.x, t.z)));
  check('fifth', !goneWrong.length && !comeWrong.length, `the neighbor's wood (${neighbors.map((id) => `${id} ${f2(apart(id))} off`).join(', ') || 'none'}): ${gone.length} of its trees gone to the grove's side, ${come.length} come where one gone or taken left room — none farther than ${f2(reach)} from the grove; every other of the four's ${mw4.trees.length} trees as it was: ${goneWrong.length} gone and ${comeWrong.length} come unaccounted for${[...goneWrong, ...comeWrong].slice(0, 3).map((t) => ` (${f2(t.x)}, ${f2(t.z)})`).join('')}`);
  const OUT = FAR_CLEAR + 6;
  const addKey = (a) => `${a.id},${a.x},${a.z},${a.p.length}`;
  const farAdds = (mw) => mw.adds.filter((a) => groveGap(a.x, a.z) > OUT);
  const a4 = farAdds(mw4);
  const a5 = farAdds(bare);
  let addsBad = a4.length === a5.length ? 0 : Infinity;
  for (let k = 0; addsBad === 0 && k < a4.length; k++) {
    const p = a4[k];
    const q = a5[k];
    if (addKey(p) !== addKey(q) || !same(p.c, q.c)) addsBad++;
    else for (let j = 0; j < p.p.length; j++) if (Math.abs(q.p[j] - (j % 3 === 1 ? q.y : 0) - (p.p[j] - (j % 3 === 1 ? p.y : 0))) > 2e-4) { addsBad++; break; }
  }
  check('fifth', !addsBad && a4.length > 2000, `all that the four older woods plant more than ${OUT} from the grove (${a4.length} of ${mw4.adds.length} trees, ferns and bushes' parts): the same, in the same order, each its own shape on today's land${addsBad ? ` — ${addsBad === Infinity ? `${a4.length} against ${a5.length}` : 'NOT'}` : ''}`);
};

// Master Gervase's two trunks stand hard by his narrow way on purpose (masterwoods.js): 3 along it, just off its edge
function isGervaseTrunk(t) {
  const m = M.gervase;
  const [ax, az] = m.path[0];
  const [bx, bz] = m.path[1];
  const L = Math.hypot(bx - ax, bz - az);
  const along = ((t.x - ax) * (bx - ax) + (t.z - az) * (bz - az)) / L;
  return Math.abs(along - 3) < 1e-6;
}

// what a player reads is plain modern American English (masters.node.mjs's list, which is catalogue-check.mjs's
// and a few of the game's own)
const BRITISH = new RegExp(
  '\\b(?:' +
    [
      '(?:colour|favour|honour|labour|neighbour|behaviour|armour|rumour|valour|vigour|splendour|harbour|odour|parlour)(?:s|ed|ing|ful|able|hood|ers?|y)?',
      '(?:centre|theatre|metre|litre|programme|defence|offence|sabre|sceptre|spectre)[sd]?',
      '(?:organis|realis|recognis|specialis|summaris|apologis|memoris|practis|criticis)(?:e[sd]?|ing|ations?)',
      'analys(?:e|ed|ing)',
      '(?:travell|modell|cancell|levell|jewell|signall|labell)(?:ed|ing|ers?)',
      'grey|maths|whilst|amongst|learnt|spelt|dreamt|storeys?|cheque|gaol|tyres?|kerb|mould',
    ].join('|') +
    ')\\b',
  'i'
);

SECTIONS.map = async () => {
  const map = await ours('src/ui/map.js');
  const { CONFIG } = await ours('src/state/config.js');
  const MS = CONFIG.masters;
  const notes = map.notesById();
  const name = (m) => `${m.honor} ${m.name}`;
  const want = {
    yard: `The training yard — ${name(MS.warin)}’s, in the wood south of the village. He takes squires.`,
    'stone-house': `${name(MS.idonea)}’s stone house — two stories of dark stone in the wood west of the village.`,
    hall: `${name(MS.basilia)}’s hall and its walled court, in the wood south-west of the village.`,
    glade: 'A clearing in the wood south-east of the village. A gruff old man works there.',
  };
  for (const [id, text] of Object.entries(want)) check('map', notes[id] === text, `the note on '${id}': ${notes[id]}`);
  check('map', !/workshop|stone|door|stair|under|cellar|forge/i.test(notes.glade), "Master Gervase's clearing never tells of a workshop, a stone or a door");
  // Elder Oswin's grove (The Five Virtues): its note is the map's own to word — one sentence, under 150 letters,
  // that names him, and no year, no country and nothing of religion
  const grove = notes.grove ?? '';
  const UNFIT = /\d|\b(?:england|english|britain|british|gods?|pray\w*|priest\w*|bless\w*|spirits?|holy|sacred|saint\w*|church\w*|shrine\w*|druid\w*|monk\w*|heaven\w*|souls?)\b/i;
  check('map', typeof notes.grove === 'string' && grove.includes(name(MS.oswin)) && grove.length < 150 && /^[^.!?]+[.!?]$/.test(grove) && !UNFIT.test(grove), `the note on 'grove' (one sentence under 150 letters naming ${name(MS.oswin)}; no year, country or religion): ${notes.grove}`);
  // every note on the Map is read by the player: plain modern American English (masters.node.mjs's list, as
  // character.node.mjs carries it — "storey" was made American in The Ten Peaks; its plural too)
  const british = Object.entries(notes).filter(([, note]) => BRITISH.test(note));
  check('map', !british.length, `every note on the Map spelled the American way${british.map(([id, note]) => ` · '${id}' (“${BRITISH.exec(note)[0]}”): ${note}`).join('')}`);
  const body = { html: '', set innerHTML(v) { this.html = v; }, get innerHTML() { return this.html; }, querySelectorAll: () => [], querySelector: () => null };
  map.renderMap(body, { x: M.warin.x, z: M.warin.z, facing: 0, trees: [], rocks: [], market: false, looks: [], travel: { at: 'village', destinations: [], note: '' } });
  const html = body.html;
  const opened = (html.match(/data-view="(\w+)" class="on"/) || [])[1];
  const drawn = ['yard', 'stone-house', 'hall', 'glade', 'grove'].filter((id) => html.includes(`class="m-site" data-place="${id}"`));
  check('map', opened === 'bounds' && drawn.length === 5, `The Bounds opens at Sir Warin's yard, and draws the five places (${drawn.join(', ')})`);
  check('map', !/drill/i.test(html), 'the old yard is not drawn');
  // The Bounds holds them: every point of each one's drawing within the plan's square (400 across)
  for (const id of ['yard', 'stone-house', 'hall', 'glade', 'grove']) {
    const at = html.indexOf(`<g class="m-site" data-place="${id}">`);
    const g = at < 0 ? '' : html.slice(at, html.indexOf('</g>', at));
    const pts = [];
    for (const d of g.matchAll(/ d="([^"]*)"/g)) for (const [, x, y] of d[1].matchAll(/(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/g)) pts.push([+x, +y]);
    for (const [, x, y] of g.matchAll(/cx="(-?[\d.]+)" cy="(-?[\d.]+)"/g)) pts.push([+x, +y]);
    const outside = pts.filter(([x, y]) => x < 0 || x > 400 || y < 0 || y > 400).length;
    check('map', pts.length >= 4 && !outside, `'${id}' drawn within The Bounds: ${pts.length} points, ${outside} outside the plan`);
  }
};

SECTIONS.plan = async () => {
  const I = M.idonea;
  const B = M.basilia;
  const dims = (r) => [r.maxX - r.minX, r.maxZ - r.minZ];
  const [hw, hd] = dims(I.house);
  const [cw, cd] = dims(B.court);
  const [lw, ld] = dims(B.hall);
  const [rw, rd] = dims(R);
  const square = [I, B, W].every((m) => m.pieces.every((q) => q.yaw === 0));
  check('plan', square && Math.abs(hw - 12) <= 1 && Math.abs(hd - 12) <= 1 && Math.min(lw, ld) >= 9.5 && Math.max(lw, ld) <= 14.5 && cw >= 16 && cd >= 16 && B.court.wall === 0.5 && rw >= 14 && rd >= 18 && R.top - R.y >= 3.5, `square to the map, the stone house ${hw} × ${hd}, the hall ${lw} × ${ld}, the court ${cw} × ${cd} inside (walls ${B.court.wall}), the workshop ${rw} × ${rd} inside and ${f2(R.top - R.y - 0.3)} high under a 0.3 roof`);
  // floors: the highest land under the footprint + 0.3
  for (const [who, r] of [['the stone house', I.house], ['the hall', B.hall]]) {
    let hi = -Infinity;
    for (let x = r.minX; x <= r.maxX + 1e-9; x += 0.25) for (let z = r.minZ; z <= r.maxZ + 1e-9; z += 0.25) hi = Math.max(hi, T.terrainHeight(x, z));
    check('plan', r.floor >= hi + 0.3 - 0.006 && r.floor <= hi + 0.3 + 0.011, `${who}'s floor ${r.floor}: the highest land under it ${f4(hi)} + 0.3`);
  }
  // the doors and the gate face the path's end
  const end = (m) => m.path[m.path.length - 1];
  check('plan', I.house.door === '+z' && end(I)[1] >= I.house.maxZ && B.court.gate === '+z' && end(B)[1] >= B.court.maxZ && B.hall.door === '+z' && B.hall.maxZ === B.court.minZ, "Dame Idonea's door, Lady Basilia's gate toward their paths; the hall's door onto the court");
  // each place's ground and path are one walkable land, and its Coronation's free ground lies on it, clear of what is built
  for (const [id, m] of Object.entries(M)) {
    const f = asRect(m.ceremony.free);
    const off = corners(f).filter((p) => realm.masterGap(p.x, p.z) > 1e-6).length;
    const built = [m.yard && { x: m.yard.x, z: m.yard.z, hx: m.yard.halfX, hz: m.yard.halfZ, yaw: m.yard.turn }, m.house && asRect(m.house), m.hall && asRect(m.hall)].filter(Boolean);
    const hit = built.filter((b) => {
      for (let u = -1; u <= 1; u += 0.1) for (let v = -1; v <= 1; v += 0.1) {
        const x = f.x + u * f.hx * Math.cos(f.yaw) + v * f.hz * Math.sin(f.yaw);
        const z = f.z - u * f.hx * Math.sin(f.yaw) + v * f.hz * Math.cos(f.yaw);
        if (rectGap(b, x, z) < 0) return true;
      }
      return false;
    }).length;
    check('plan', !off && !hit && realm.masterGap(m.mouth.x, m.mouth.z) <= 1e-9 && Math.hypot(m.mouth.x, m.mouth.z) >= 76, `${id}: its Coronation ground on its land (${off} corners off) and clear of what is built (${hit}); its mouth on the clearing's rim (r ${f2(Math.hypot(m.mouth.x, m.mouth.z))})`);
  }
  // the stone, its knock, the stair from the room to the land exactly, the ring
  const st = W.stone;
  const fx = Math.sin(st.facing);
  const fz = Math.cos(st.facing);
  const out = (W.stone.knockAt.x - st.x) * fx + (W.stone.knockAt.z - st.z) * fz;
  check('plan', Math.abs(out - 0.4) < 1e-6 && Math.abs(Math.abs(W.stone.knockAt.facing - st.facing) - Math.PI) < 1e-3, `the knock spot 0.40 before the stone's face (${f4(out)}), facing it`);
  const head = T.landHeight((S.minX + S.maxX) / 2, S.maxZ);
  const slope = (S.y1 - S.y0) / (S.maxZ - S.minZ);
  check('plan', S.y0 === R.y && Math.abs(S.y1 - head) < 1e-3 && Math.abs(S.maxZ - (st.z - st.thick)) < 1e-9 && Math.abs(S.minZ - (R.maxZ + R.wall)) < 1e-9 && slope <= 0.6 && Math.abs(st.sill - T.landHeight(st.x, st.z)) < 1e-3, `the stair from the room's floor ${S.y0} up to ${S.y1} at the stone's back, the land there ${f4(head)}; slope ${f4(slope)} (≤ 0.6); the sill ${st.sill} the land at the stone`);
  const ring = W.ring;
  let step = 0;
  for (let i = 1; i < ring.length; i++) step = Math.max(step, Math.hypot(ring[i][0] - ring[i - 1][0], ring[i][1] - ring[i - 1][1]));
  const walls = [
    { minX: R.minX - R.wall, maxX: R.maxX + R.wall, minZ: R.minZ - R.wall, maxZ: R.maxZ + R.wall },
    { minX: S.minX - S.wall, maxX: S.maxX + S.wall, minZ: S.minZ, maxZ: S.cover },
  ];
  let nearest = Infinity;
  for (const [x, z] of ring) for (const w of walls) nearest = Math.min(nearest, rectGap(asRect(w), x, z));
  const ends = [ring[0], ring[ring.length - 1]].every(([x, z]) => Math.abs(z - st.z) < 1e-9);
  check('plan', step <= 0.8 + 1e-9 && nearest >= 0.8 - 1e-6 && ends && ring.length > 60, `the ring: ${ring.length} circles, ${f4(step)} apart at most (≤ 0.8), ${f4(nearest)} outside the walls at the nearest (≥ 0.8), open only at the stone`);
};

// ========== run them ==========
const order = ['plan', 'walkgap', 'clamp', 'drawn', 'regions', 'carves', 'backdrop', 'draws', 'meadow', 'woods', 'fifth', 'map', 'mouths'];
for (const name of order) {
  if (ONLY && !ONLY.includes(name)) continue;
  try {
    await SECTIONS[name]();
  } catch (e) {
    check(name, false, `threw: ${e.stack ?? e}`);
  }
}
console.log(failures ? `\n${failures} failed` : `\nall ${lines.length} checks pass`);
process.exit(failures ? 1 : 0);
