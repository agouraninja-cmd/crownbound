// Master Gervase's place — the glade, the knocking stone and the workshop under the ground — proved in plain node
// (a dev tool, not the game):
//   node scripts/bench/workshop.node.mjs             every check below; exits 1 if any fails
//   node scripts/bench/workshop.node.mjs --mutants   ...and then each guard taken out in turn, each in a node of its
//                                                    own: every one of those runs must FAIL (exits 1 if any passes)
// The whole village world is built for real (buildWorld), the masters' insides and the one room light made as
// main.js makes them, and the workshop built as the glue will build it (DESIGN §6: src/scene/masters/workshop.js,
// LAYOUT.masters.gervase); then, section by section (WS_ONLY=<section,...> runs only those):
//   place     every field DESIGN §6 asks for: the post at his table (bodies.js STATIONS.gervase, to the centimetre,
//             on the drawn table), the bench on the room's floor, the targets on it, the ceremony mark, the two
//             spots, the stone's face and its knock (the fist on the drawn face), the four rooms with their light,
//             no light added, the world's colliders untouched and the workshop's after them, walls last; what is
//             drawn, kept (within a hand of a collider, the rock of an eye's box); the stair's risers (never felt
//             on the ramp; a carry up the stair stopped while the ramp is in reach); built with no seed given,
//             the very workshop proved here (its seed unless given is this bench's, 7)
//   land      the shell on the BUILT meshes: the roofs 0.2 under the drawn land, the earth's guard boxes over it,
//             the stair's mouth (left undrawn by LAND) closed — no ray from anywhere inside gets out but through
//             the open doorway, and no ray from outside sees anything below but through it; the stone's foot in
//             the turf, and its top under the turf once it has sunk
//   floors    one level (interiors.md F9/F12: the topmost floor IS the floor under his feet, worst 0.000), the
//             ramp from the room's floor to the land at the stair's head exactly, every drawn tread over it by
//             no more than a rise, the room's drawn floor where his feet are
//   walk      the real createPlayer (REALM_BOUND, the village's ground with insides) in from the path's mouth, to
//             his post, to the stone (knocked open), down the stair, about the room (the bench, every target,
//             the forge, the lever — pulled), up and out and away along the path; every leg arrives, never in a
//             collider, his feet on the floor, no step taller than STEP; held at the shut stone (both sides), by
//             the outcrop, by the thicket's edge, by the room's lining and the stair's walls, and by the ring with
//             the realm's bound taken off (F12's own); the way out (a flood over the floors): open with the stone
//             open, none with it shut — and the walk home from here is main.js's fade
//   stone     its rules: shut at load, E only for a man the glue has turned it on for and only before its face,
//             opening in 2.6 s in jerks (a shake, dust at its jambs, the grind, the thud), its box parked at 0.9,
//             a close refused on a man in its way, a closing that gives way to him, shut 2 s after he has gone
//             down, 25 s after he has gone more than 6 off (and never while he stays near), the lever (room-gated)
//   eye       the real createOrbitCamera wired as main.js wires the village: following him on the walk (behind
//             him: crowded only with his back to the shut stone), swung all round at spots above and below —
//             never in anything drawn, never under the land, never through the shut stone, crowded only where
//             something drawn stands right behind him; in the room the orbit 3.0 under its ceiling (F9); a man
//             with his back to the patch, the eye at its lowest and longest, never under the glade (F12); the
//             showing's eye and Master Gervase's place beside the stone (the glue's) clear
//   arts      every art of the five paths cast at the gallery's shields, each doing what its own row says there:
//             struck (a Starfall, whose stars fall where chance puts them, in four casts at most); or refused, and
//             for the right reason (no mind in a shield, no Flight under the rock, nothing in reach to Absorb); or
//             cast with its own effect on him — no bolt left hanging, he on his feet in the room, nothing left
//             after a reset; everything loosed at the walls (down lanes clear of the furniture) and up the stair
//             stopped at them; the fast carries at the walls, the stone, up and down the stair and at the thicket
//             at 144/60/30/20 frames a second (never set under the treads) — the Shadow Step among them, held
//             under the ground as the Storm Step is; a Rising Cut under every ceiling; a Storm Step from anywhere
//             on the glade or its path never set down inside (the thicket's edge); a Shadow Step from the glade,
//             which no edge stops, never set down inside or over the workshop either (its own rule); Flight risen
//             from the glade, and refused in the rooms under the ground
//   ceremony  the Coronation's mark planned (figures.md §6): the master, the kneeling man and 8/8 of the guard on
//             clear, level, walkable ground with nothing drawn standing there, and the eye's whole path through
//             the ceremony's beats (the REAL camera, the zoom carried on each glide) clear of everything drawn —
//             cut in at the mark, and eased in from the talk that began it wherever about him he stood (a look
//             while the fade is still nine tenths dark told, not counted)
//   show      update(): what is drawn as he goes — nothing below while the stone is shut and he is out of doors,
//             the glade's things within 45, the rock and the thicket within 170, the stone hidden once sunk
//   budget    ≤ 25k triangles and ≤ 14 draw calls in view (the shadow pass counted in) wherever he is, day and
//             night, near and far
// Run it after touching src/scene/masters/workshop.js, LAYOUT.masters.gervase, or the land about it.
import { register } from 'node:module';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { readFileSync } from 'node:fs';

const ROOT = new URL('../../', import.meta.url);
const ONLY = process.env.WS_ONLY ? process.env.WS_ONLY.split(',') : null;
const FILE = 'src/scene/masters/workshop.js';

// Each guard taken out (or broken) in turn, in memory only, and the sections that must then fail.
const MUTANTS = {
  ring: { fails: ['walk'], edits: [[FILE, 'things.push({ x, z, r: 0.5 }); // the ring', '// the ring']] },
  edge: { fails: ['arts'], edits: [[FILE, "      things.push({ x, z, r: 0.5 });\n      const h = (Math.sin(x * 12.9898", "      const h = (Math.sin(x * 12.9898"]] },
  'stone-box': { fails: ['walk'], edits: [[FILE, 'const stoneBox = { minX: DOOR.minX, maxX: DOOR.maxX,', 'const stoneBox = { minX: DOOR.minX + 40, maxX: DOOR.maxX + 40,']] },
  lining: { fails: ['walk'], edits: [[FILE, '    block(inside, x0, x1, FLOOR - 0.3, CEIL + 0.01, z0, z1, DRESSED, { segs: 4, tint: coursed(DRESSED) });\n    rect(walls, x0, x1, z0, z1);', '    block(inside, x0, x1, FLOOR - 0.3, CEIL + 0.01, z0, z1, DRESSED, { segs: 4, tint: coursed(DRESSED) });']] },
  // (the passage's west side is held twice: by its own wall, and by the outcrop's rect, which stands to the
  // passage's inner face too — both taken out)
  'passage-walls': { fails: ['walk'], edits: [[FILE, '  rect(walls, WALL_X0, S.minX, S.minZ, S.maxZ);\n', ''], [FILE, '  rect(walls, FAR, WALL_X0 + S.wall, O.minZ, ST.z); // ...its wall with it\n', '']] },
  earth: { fails: ['eye'], edits: [[FILE, '  boxes.push(...earth);', '']] },
  room: { fails: ['eye', 'stone'], edits: [[FILE, "const workshopRoom = insides.addRoom({ id: 'workshop',", "const workshopRoom = ({ id: 'workshop',"]] },
  sweep: { fails: ['stone'], edits: [[FILE, '    sweep: rectSweep(DOOR),\n', '']] },
  'rider-bar': { fails: ['stone'], edits: [[FILE, '    riderBar: true,\n', '']] },
  'down-for': { fails: ['stone'], edits: [[FILE, 'downFor >= 2 ||', 'downFor >= 200 ||']] },
  'down-room': { fails: ['stone'], edits: [[FILE, '&& insideWalls(p.x, p.z, p.y);', '&& p.x > S.minX - 0.3 && p.x < S.maxX + 0.3 && p.z < S.maxZ && p.z > R.minZ - 0.5;']] },
  'away-for': { fails: ['stone'], edits: [[FILE, 'awayFor >= 25)', 'awayFor >= 250)']] },
  'stone-offered': { fails: ['stone'], edits: [[FILE, "return glueOff || swing.state !== 'shut' || (p !== null && !outsideFace(p));", 'return glueOff;']] },
  'lever-room': { fails: ['stone'], edits: [[FILE, "    room: 'workshop',\n", '']] },
  ramp: { fails: ['floors', 'walk'], edits: [[FILE, "  insides.ramp({ minX: S.minX, maxX: S.maxX, minZ: S.minZ, maxZ: S.maxZ, axis: 'z', y0: S.y0, y1: S.y1 });", '']] },
  'stone-sight': { fails: ['eye'], edits: [[FILE, '    sightBox: stoneSight,\n', '']] },
  // (camera.js's ease from room to room, on the stair: taken out, the box is changed at once)
  'room-ease': { fails: ['eye'], edits: [['src/player/camera.js', 'here !== room && indoor01 > 0.001 && pivotSnapped) {', 'here !== room && indoor01 > 0.001 && pivotSnapped && false) {']] },
  'passage-roof': { fails: ['land'], edits: [[FILE, '    block(inside, WALL_X0, WALL_X1, P.ceil, P.ceil + SLAB, P.minZ, P.maxZ, P.ceil === CEIL ? TIMBER_DARK : ROCK_DARK, {', '    if (P.ceil !== CEIL) block(inside, WALL_X0, WALL_X1, P.ceil, P.ceil + SLAB, P.minZ, P.maxZ, P.ceil === CEIL ? TIMBER_DARK : ROCK_DARK, {']] },
  skins: { fails: ['land'], edits: [[FILE, '      skin(WALL_X1, WALL_X1 + T, landUnder(WALL_X1, WALL_X1 + T, z0, z1), capTop + T, z0, z1, 42 + k * 3);', '']] },
  cap: { fails: ['land'], edits: [[FILE, 'skin(WALL_X0 - T, WALL_X1 + T, capTop, capTop + T, z0, z1, 43 + k * 3);', 'skin(WALL_X0 - T, WALL_X1 + T, capTop, capTop + T, P === mid ? z0 : top.minZ, z1, 43 + k * 3);']] },
  'show-below': { fails: ['show', 'budget'], edits: [[FILE, '    insideGroup.visible = below || doorway ||', '    insideGroup.visible = true ||']] },
  'stone-down': { fails: ['land'], edits: [[FILE, 'const SINK = ST.height + 0.2;', 'const SINK = ST.height - 0.2;']] },
  risers: { fails: ['place', 'arts'], edits: [[FILE, '  for (const c of risers) colliders.push(c);\n', '']] },
  'riser-gap': { fails: ['place'], edits: [[FILE, 'const RISER_EVERY = 0.3;', 'const RISER_EVERY = 0.9;']] },
  targets: { fails: ['arts'], edits: [[FILE, '    circle(x - 0.22, z + 0.1, 0.2);\n    circle(x, z + 0.12, 0.22);\n    circle(x + 0.22, z + 0.1, 0.2);', '    rect(things, x - 0.4, x + 0.4, z - 0.3, z + 0.34);']] },
  'rock-tops': { fails: ['place'], edits: [[FILE, 'if (top > minY) guard(minX, maxX, minY, top + 0.05, minZ, maxZ);', 'if (top > minY) guard(minX, maxX, minY, Math.min(top + 0.05, SILL + 2.4), minZ, maxZ);']] },
  lintel: { fails: ['place'], edits: [[FILE, '    rockGuard(DOOR.minX - 0.71, DOOR.maxX + 0.71, LINTEL - 0.05, DOOR.minZ - 0.11, ST.z + 0.18); // the lintel, from its foot\n', '']] },
  ropes: { fails: ['place'], edits: [[FILE, '        for (const f of [0.35, 0.55, 0.75, 0.93]) circle(px + (gx - px) * f, pz + (gz - pz) * f, 0.1);\n', '']] },
  hood: { fails: ['eye'], edits: [[FILE, '    guard(fx0, fx0 + 1.45, hearth + 0.58, hearth + 1.72, 19.32, 21.48); // the hood', '    // the hood']] },
  seed: { fails: ['place'], edits: [[FILE, 'fx = null, seed = 7 })', 'fx = null, seed = 37 })']] },
};

// ---------- the parent: each mutant in a node of its own ----------
if (process.argv.includes('--mutants') && !process.env.WS_MUTANT) {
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
        results[name] = await run({ WS_MUTANT: name, WS_ONLY: MUTANTS[name].fails.join(',') });
      })
    );
  }
  for (const name of names) {
    const { code, out } = results[name];
    const failed = MUTANTS[name].fails.filter((s) => out.includes(`FAIL ${s}:`));
    const broken = /text not found|Error:|TypeError|ReferenceError/.test(out) && !failed.length;
    const ok = code === 1 && failed.length === MUTANTS[name].fails.length && !broken;
    if (!ok) bad++;
    const first = out.split('\n').find((l) => l.startsWith('FAIL ')) ?? out.trim().split('\n').slice(-3).join(' / ');
    console.log(`${ok ? 'ok  ' : 'NOT CAUGHT'} ${name.padEnd(14)} ${ok ? '→ ' + first.slice(0, 170) : `(exit ${code}; failed ${failed.join(',') || 'none'} of ${MUTANTS[name].fails.join(',')}) ${first.slice(0, 300)}`}`);
  }
  console.log(bad ? `\n${bad} wrong` : `\nevery guard, taken out, is caught (${names.length})`);
  process.exit(bad ? 1 : 0);
}

// ---------- the loader: a mutant's edits, in memory ----------
const HOOK = `
import { fileURLToPath } from 'node:url';
let D;
export function initialize(data) { D = data; }
export async function load(url, context, next) {
  if (!D.edits.length || !url.startsWith(D.root) || !url.split('?')[0].endsWith('.js')) return next(url, context);
  const file = fileURLToPath(url.split('?')[0]).slice(fileURLToPath(D.root).length);
  const mine = D.edits.filter(([f]) => f === file);
  if (!mine.length) return next(url, context);
  const r = await next(url, context);
  let src = String(r.source);
  for (const [, from, to] of mine) {
    if (!src.includes(from)) throw new Error('workshop.node.mjs: text not found (the mutant) in ' + file + ': ' + from.slice(0, 90));
    src = src.replace(from, to);
  }
  return { format: 'module', source: src, shortCircuit: true };
}
`;
const MUTANT = process.env.WS_MUTANT ? MUTANTS[process.env.WS_MUTANT] : null;
if (process.env.WS_MUTANT && !MUTANT) throw new Error(`no such mutant: ${process.env.WS_MUTANT}`);
register(`data:text/javascript,${encodeURIComponent(HOOK)}`, { data: { root: ROOT.href, edits: MUTANT?.edits ?? [] } });
await import('./ascent-dom.mjs');
globalThis.HTMLInputElement ??= class {}; // (camera.js asks whether a key went to a text box)
globalThis.HTMLTextAreaElement ??= class {};
const THREE = await import('three');
const { buildWorld } = await import('../../src/scene/world.js');
const { terrainHeight, landHeight, surfaceHeight } = await import('../../src/scene/terrain.js');
const { LAYOUT } = await import('../../src/scene/layout.js');
const { REALM_BOUND, masterGap, walkGap, underGap } = await import('../../src/scene/realm.js');
const { createInsides } = await import('../../src/scene/insides.js');
const { createRoomLight } = await import('../../src/scene/interior.js');
const { daylight } = await import('../../src/scene/daylight.js');
const S = await import('../../src/state/state.js');
const P = await import('../../src/state/paths.js');
const { CONFIG } = await import('../../src/state/config.js');
const { createPlayer } = await import('../../src/player/player.js');
const { createOrbitCamera } = await import('../../src/player/camera.js');
const { createArtFx } = await import('../../src/combat/artFx.js');
const { createArts } = await import('../../src/combat/arts.js');
const { solidAt } = await import('../../src/combat/bump.js');
const { reaches } = await import('../../src/scene/floors.js');
const { SAVE_KEY } = await import('../../src/proving/proving.js');
const { STATIONS } = await import('../../src/ascent/bodies.js');
const { buildWorkshop, jerky } = await import('../../src/scene/masters/workshop.js');

// one stream of chance for the whole run, the same every run (the stone's shake, its dust, a Starfall's stars)
let chance = 20261207;
Math.random = () => (chance = (chance * 1664525 + 1013904223) >>> 0) / 4294967296;

// ---------- telling ----------
let failures = 0;
function check(section, ok, what) {
  if (!ok) failures++;
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${section}: ${what}`);
  return ok;
}
const note = (section, what) => console.log(`     ${section}: ${what}`);
const wanted = (section) => ONLY === null || ONLY.includes(section);
const f2 = (v) => (Number.isFinite(v) ? v.toFixed(2) : String(v));
const f3 = (v) => (Number.isFinite(v) ? v.toFixed(3) : String(v));
const DT = 1 / 60;
const W = LAYOUT.masters.gervase;
const ST = W.stone;
const SR = W.stair;
const R = W.room;
const O = W.outcrop;
const inRect = (r, x, z, pad = 0) => x > r.minX - pad && x < r.maxX + pad && z > r.minZ - pad && z < r.maxZ + pad;
const ahead = (f) => ({ x: Math.sin(f), z: Math.cos(f) });

// ---------- the world, as main.js puts the village together ----------
S.loadState();
const now = new Date(2026, 5, 15, 13, 0, 0);
const scene = new THREE.Scene();
const t0 = Date.now();
const world = buildWorld(scene, () => now, () => now, { village: 'in', flaxwife: 'in', clerkwife: 'in', farmer: 'in' });
const insides = createInsides(terrainHeight); // (main.js: made before the player's ground is set)
createRoomLight(scene); // (main.js: the one room light, at nothing)
const fx = createArtFx(scene);
const countLights = () => {
  let n = 0;
  scene.traverse((o) => o.isLight && n++);
  return n;
};
const lightsBefore = countLights();
const worldColliders = world.colliders.map((c) => ({ ...c }));
const had = { colliders: world.colliders.length, rooms: insides.rooms.length, boxes: insides.boxes.length, surfaces: insides.surfaces.length };

// ---------- the workshop, built as the glue will build it (DESIGN §6) ----------
const heard = []; // every sound the place made: [name, ...]
const sound = { grind: (vol, seconds) => heard.push(['grind', vol, seconds]), art: (name, vol) => heard.push([name, vol]) };
const dusts = []; // every puff of dust it raised: [x, y, z, n, spread, size]
const fxSeen = Object.create(fx);
fxSeen.dust = (...a) => {
  dusts.push(a);
  return fx.dust(...a);
};
const place = buildWorkshop({ scene, colliders: world.colliders, insides, terrainHeight, landHeight, surfaceHeight, sound, fx: fxSeen, seed: 7 });
const own = world.colliders.slice(had.colliders);
const K = place.parts; // what it is made of (FLOOR, CEIL, ROOF, SILL, LINTEL, SINK, DOOR, PASSAGE, …)
const stone = place.stone;
const [stoneSpot, leverSpot] = place.spots;
const swing = K.swing;
const STEP = insides.STEP;
console.log(`the world built in ${((Date.now() - t0) / 1000).toFixed(1)} s; the workshop: ${own.length} colliders, ${insides.boxes.length - had.boxes} guard boxes, ${insides.rooms.length - had.rooms} rooms, ${place.targets.length} targets`);

const rampAt = (z) => SR.y0 + ((Math.min(SR.maxZ, Math.max(SR.minZ, z)) - SR.minZ) / (SR.maxZ - SR.minZ)) * (SR.y1 - SR.y0);
const UNDER = [
  { ...R, maxX: R.maxX, top: K.CEIL, floor: () => K.FLOOR, name: 'the room' },
  ...K.PASSAGE.map((p) => ({ minX: SR.minX, maxX: SR.maxX, minZ: p.minZ, maxZ: p.maxZ, top: p.ceil, floor: (z) => (z < SR.minZ ? K.FLOOR : rampAt(z)), name: p.id })),
  { ...K.DOOR, top: K.LINTEL, floor: () => K.SILL - 0.1, name: 'the doorway' },
];
// is a point in the workshop's own air (the room, the passage, the doorway): where only its own walls are about it
const below = (x, y, z, pad = 0) => UNDER.some((u) => inRect(u, x, z, -pad) && y > u.floor(z) - 0.05 && y < u.top - pad);
const NEAR = { x: -110, z: 28 }; // the workshop's middle, near enough
const nearCols = () => world.colliders.filter((c) => (c.r !== undefined ? Math.hypot(c.x - NEAR.x, c.z - NEAR.z) < 70 : c.minX < 1e5 && Math.hypot((c.minX + c.maxX) / 2 - NEAR.x, (c.minZ + c.maxZ) / 2 - NEAR.z) < 70));
const parked = (c) => (c.r !== undefined ? c.x > 1e4 : c.minX > 1e4);

// ---------- everything drawn, as triangles in the world ----------
// Every lit mesh about the workshop (the land's tiles, the wood, the workshop: the glow, the halos and the sky are
// no solid), bucketed in plan. `all`: the workshop's meshes whatever they show now (to try its shell whole).
const CELL = 2;
function drawnAbout(x0, z0, reach, { all = false } = {}) {
  scene.updateMatrixWorld(true);
  const tri = [];
  const owner = [];
  const two = []; // its material drawn on both sides (a back face of the rest is not drawn: the renderer culls it)
  const m = new THREE.Matrix4();
  const c3 = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()];
  scene.traverse((o) => {
    if (!o.isMesh || o.isSprite || !o.geometry?.attributes?.position) return;
    if (o.material?.isMeshBasicMaterial) return;
    let ours = false;
    for (let p = o; p; p = p.parent) if (p === place.group) ours = true;
    if (!(all && ours)) for (let p = o; p; p = p.parent) if (!p.visible) return;
    const names = [];
    for (let p = o; p && p !== scene; p = p.parent) if (p.name) names.push(p.name);
    const name = names.join(' < ') || o.type;
    const pos = o.geometry.attributes.position;
    const index = o.geometry.index;
    const n = index ? index.count : pos.count;
    const count = o.isInstancedMesh ? o.count : 1;
    for (let k = 0; k < count; k++) {
      if (o.isInstancedMesh) {
        o.getMatrixAt(k, m);
        m.premultiply(o.matrixWorld);
      } else m.copy(o.matrixWorld);
      for (let i = 0; i + 2 < n; i += 3) {
        let near = false;
        for (let c = 0; c < 3; c++) {
          c3[c].fromBufferAttribute(pos, index ? index.getX(i + c) : i + c).applyMatrix4(m);
          if (Math.abs(c3[c].x - x0) < reach && Math.abs(c3[c].z - z0) < reach) near = true;
        }
        if (!near) continue;
        for (const c of c3) tri.push(c.x, c.y, c.z);
        owner.push(name);
        two.push(o.material?.side === THREE.DoubleSide);
      }
    }
  });
  const cells = new Map();
  const key = (i, j) => i * 100003 + j;
  for (let t = 0; t < owner.length; t++) {
    const b = t * 9;
    const i0 = Math.floor(Math.min(tri[b], tri[b + 3], tri[b + 6]) / CELL);
    const i1 = Math.floor(Math.max(tri[b], tri[b + 3], tri[b + 6]) / CELL);
    const j0 = Math.floor(Math.min(tri[b + 2], tri[b + 5], tri[b + 8]) / CELL);
    const j1 = Math.floor(Math.max(tri[b + 2], tri[b + 5], tri[b + 8]) / CELL);
    for (let i = i0; i <= i1; i++)
      for (let j = j0; j <= j1; j++) {
        const k = key(i, j);
        if (!cells.has(k)) cells.set(k, []);
        cells.get(k).push(t);
      }
  }
  const stamp = new Uint32Array(owner.length);
  let pass = 0;
  const under = (ax, az, bx, bz, each) => {
    pass++;
    for (let i = Math.floor(Math.min(ax, bx) / CELL); i <= Math.floor(Math.max(ax, bx) / CELL); i++)
      for (let j = Math.floor(Math.min(az, bz) / CELL); j <= Math.floor(Math.max(az, bz) / CELL); j++) {
        const list = cells.get(key(i, j));
        if (!list) continue;
        for (const t of list) {
          if (stamp[t] === pass) continue;
          stamp[t] = pass;
          if (each(t) === false) return;
        }
      }
  };
  // the first drawn thing on the line from A to B: { t, name, back } or null — `back`: the line meets it from
  // behind (from inside a solid, or from under the land's sheet), unless something faces it there too.
  // `cull`: what an eye at A SEES along it — a face met from behind is not drawn (unless drawn on both sides)
  const hit = (A, B, leave = () => false, cull = false) => {
    const dx = B.x - A.x;
    const dy = B.y - A.y;
    const dz = B.z - A.z;
    let first = null;
    under(A.x, A.z, B.x, B.z, (t) => {
      if (leave(owner[t])) return;
      const b = t * 9;
      const e1x = tri[b + 3] - tri[b];
      const e1y = tri[b + 4] - tri[b + 1];
      const e1z = tri[b + 5] - tri[b + 2];
      const e2x = tri[b + 6] - tri[b];
      const e2y = tri[b + 7] - tri[b + 1];
      const e2z = tri[b + 8] - tri[b + 2];
      const hx = dy * e2z - dz * e2y;
      const hy = dz * e2x - dx * e2z;
      const hz = dx * e2y - dy * e2x;
      const det = e1x * hx + e1y * hy + e1z * hz;
      if (Math.abs(det) < 1e-12) return;
      const inv = 1 / det;
      const sx = A.x - tri[b];
      const sy = A.y - tri[b + 1];
      const sz = A.z - tri[b + 2];
      const u = (sx * hx + sy * hy + sz * hz) * inv;
      if (u < 0 || u > 1) return;
      const qx = sy * e1z - sz * e1y;
      const qy = sz * e1x - sx * e1z;
      const qz = sx * e1y - sy * e1x;
      const w = (dx * qx + dy * qy + dz * qz) * inv;
      if (w < 0 || u + w > 1) return;
      const along = (e2x * qx + e2y * qy + e2z * qz) * inv;
      if (along < 0 || along > 1) return;
      const back = det < 0; // (the face's normal is e1 × e2: det < 0 means the line runs with it — from behind)
      if (cull && back && !two[t]) return;
      if (!first || along < first.t - 1e-7) first = { t: along, name: owner[t], back };
      else if (Math.abs(along - first.t) <= 1e-7 && !back) first.back = false;
    });
    return first;
  };
  // the drawn land's own height at (x, z): the land's tile over it
  const land = (x, z) => {
    let y = -Infinity;
    under(x, z, x, z, (t) => {
      if (!owner[t].startsWith('terrain')) return;
      const b = t * 9;
      const [ax, ay, az, bx, by, bz, cx, cy, cz] = [tri[b], tri[b + 1], tri[b + 2], tri[b + 3], tri[b + 4], tri[b + 5], tri[b + 6], tri[b + 7], tri[b + 8]];
      const det = (bz - cz) * (ax - cx) + (cx - bx) * (az - cz);
      if (Math.abs(det) < 1e-12) return;
      const l1 = ((bz - cz) * (x - cx) + (cx - bx) * (z - cz)) / det;
      const l2 = ((cz - az) * (x - cx) + (ax - cx) * (z - cz)) / det;
      const l3 = 1 - l1 - l2;
      if (l1 < -1e-9 || l2 < -1e-9 || l3 < -1e-9) return;
      y = Math.max(y, l1 * ay + l2 * by + l3 * cy);
    });
    return y;
  };
  // anything drawn but the land standing within r of (x, z) (in plan), between the heights lo and hi: each
  // triangle near enough in plan is felt over at points 2 cm apart, its height there and its distance both asked
  const standing = (x, z, r, lo, hi) => {
    const found = [];
    under(x - r, z - r, x + r, z + r, (t) => {
      if (owner[t].startsWith('terrain')) return;
      const b = t * 9;
      if (Math.max(tri[b + 1], tri[b + 4], tri[b + 7]) < lo || Math.min(tri[b + 1], tri[b + 4], tri[b + 7]) > hi) return;
      if (!near2D(x, z, r, tri[b], tri[b + 2], tri[b + 3], tri[b + 5], tri[b + 6], tri[b + 8])) return;
      const span = Math.max(Math.hypot(tri[b + 3] - tri[b], tri[b + 4] - tri[b + 1], tri[b + 5] - tri[b + 2]), Math.hypot(tri[b + 6] - tri[b], tri[b + 7] - tri[b + 1], tri[b + 8] - tri[b + 2]));
      const n = Math.max(2, Math.min(200, Math.ceil(span / 0.02)));
      for (let i = 0; i <= n; i++)
        for (let j = 0; i + j <= n; j++) {
          const u = i / n;
          const w = j / n;
          const px = tri[b] + (tri[b + 3] - tri[b]) * u + (tri[b + 6] - tri[b]) * w;
          const py = tri[b + 1] + (tri[b + 4] - tri[b + 1]) * u + (tri[b + 7] - tri[b + 1]) * w;
          const pz = tri[b + 2] + (tri[b + 5] - tri[b + 2]) * u + (tri[b + 8] - tri[b + 2]) * w;
          if (py >= lo && py <= hi && Math.hypot(px - x, pz - z) < r) {
            found.push(owner[t]);
            return;
          }
        }
    });
    return found;
  };
  // every triangle of the meshes named so, as [centroid, normal]
  const ofName = (re) => {
    const out = [];
    for (let t = 0; t < owner.length; t++) {
      if (!re.test(owner[t])) continue;
      const b = t * 9;
      const c = { x: (tri[b] + tri[b + 3] + tri[b + 6]) / 3, y: (tri[b + 1] + tri[b + 4] + tri[b + 7]) / 3, z: (tri[b + 2] + tri[b + 5] + tri[b + 8]) / 3 };
      const e1 = new THREE.Vector3(tri[b + 3] - tri[b], tri[b + 4] - tri[b + 1], tri[b + 5] - tri[b + 2]);
      const e2 = new THREE.Vector3(tri[b + 6] - tri[b], tri[b + 7] - tri[b + 1], tri[b + 8] - tri[b + 2]);
      const n = e1.cross(e2);
      if (n.lengthSq() < 1e-12) continue;
      out.push({ c, n: n.normalize(), name: owner[t] });
    }
    return out;
  };
  return { count: owner.length, hit, land, standing, ofName };
}
function near2D(px, pz, r, ax, az, bx, bz, cx, cz) {
  const sign = (x1, z1, x2, z2, x3, z3) => (x1 - x3) * (z2 - z3) - (x2 - x3) * (z1 - z3);
  const d1 = sign(px, pz, ax, az, bx, bz);
  const d2 = sign(px, pz, bx, bz, cx, cz);
  const d3 = sign(px, pz, cx, cz, ax, az);
  if (!((d1 < 0 || d2 < 0 || d3 < 0) && (d1 > 0 || d2 > 0 || d3 > 0))) return true;
  const seg = (x1, z1, x2, z2) => {
    const dx = x2 - x1;
    const dz = z2 - z1;
    const t = Math.max(0, Math.min(1, ((px - x1) * dx + (pz - z1) * dz) / (dx * dx + dz * dz || 1)));
    return Math.hypot(px - x1 - t * dx, pz - z1 - t * dz);
  };
  return Math.min(seg(ax, az, bx, bz), seg(bx, bz, cx, cz), seg(cx, cz, ax, az)) < r;
}
const OURS = /(^|< )workshop/;
// the stone stood shut (or sunk) for a picture of the drawn world, and put back after
function withStone(at, fn) {
  const g = K.meshes.stone;
  const was = g.position.clone();
  g.position.set(ST.x, K.SILL - K.SINK * at, ST.z);
  try {
    return fn();
  } finally {
    g.position.copy(was);
  }
}
const drawnShut = withStone(0, () => drawnAbout(NEAR.x, NEAR.z + 6, 48, { all: true }));
const drawnOpen = withStone(1, () => drawnAbout(NEAR.x, NEAR.z + 6, 48, { all: true }));

// ---------- him, and the eye: the real player and camera, wired as main.js wires the village ----------
// (main.js cannot be loaded in node — it opens the renderer at its top — so its own lines are lifted out of its
// text and run here, as insides.node.mjs does)
const MAIN = readFileSync(new URL('../../src/main.js', import.meta.url), 'utf8').replace(/\r\n/g, '\n'); // (a Windows checkout's line ends)
function piece(text, from) {
  const found = text.indexOf(from);
  if (found < 0) throw new Error(`main.js has no line beginning "${from}" — this check must be taught its new shape`);
  const at = text.lastIndexOf('\n', found) + 1;
  const eol = text.indexOf('\n', found);
  if (!/\{\s*$/.test(text.slice(at, eol))) return text.slice(at, eol);
  const close = /\n\};?\n/.exec(text.slice(eol));
  return text.slice(at, eol + close.index + close[0].length);
}
function lines(text, anchor, first, last) {
  const from = text.indexOf(first, text.indexOf(anchor));
  const to = text.indexOf(last, from);
  if (text.indexOf(anchor) < 0 || from < 0 || to < 0) throw new Error(`main.js has no "${first}" … "${last}" after "${anchor}" — this check must be taught its new shape`);
  return text.slice(text.lastIndexOf('\n', from) + 1, text.indexOf('\n', to));
}
const lifted = (text, scope, name) => new Function(...Object.keys(scope), `'use strict';\n${text}\nreturn ${name ?? 'undefined'};`)(...Object.values(scope));

const RADIUS = 0.35; // (player.js: his girth)
const player = createPlayer(scene, LAYOUT.playerSpawn);
player.bound = REALM_BOUND;
player.trySpend = () => true;
player.tire = () => {};
player.setEnabled(true);
lifted(piece(MAIN, 'player.groundAt = (x, z, fromY) =>'), { player, insides, field: world.field }); // the village ground, with insides
// Master Gervase at his post: the glue stands him there with a collider on him (r 0.3)
const master = { x: place.post.x, z: place.post.z, r: 0.3 };
const solids = world.colliders;
solids.push(master);
const canvas = { addEventListener() {}, removeEventListener() {}, requestPointerLock: () => Promise.resolve() };
const villageRooms = lifted(piece(MAIN, 'const villageRooms = (x, y, z) => {'), { world, insides }, 'villageRooms');
const wireEye = (orbitCam) => lifted(lines(MAIN, 'const villageRooms = (x, y, z) => {', 'orbitCam.setGround(', 'orbitCam.setGuard(homeSight);'), { orbitCam, insides, villageRooms, world });
const cam = new THREE.PerspectiveCamera(60, 16 / 9, 0.1, 1000);
const orbit = createOrbitCamera(cam, canvas, () => false);
wireEye(orbit);
// the E prompt's own choosing (main.js nearestInteractable), over the workshop's spots
const nearestInteractable = lifted(piece(MAIN, 'function nearestInteractable() {'), { world: { interactables: place.spots }, insideHovel: () => false, player, insides }, 'nearestInteractable');

const near = nearCols();
const gapTo = (c, x, z) => {
  if (parked(c)) return Infinity;
  if (c.r !== undefined) return Math.hypot(x - c.x, z - c.z) - c.r;
  const dx = Math.max(c.minX - x, 0, x - c.maxX);
  const dz = Math.max(c.minZ - z, 0, z - c.maxZ);
  if (dx > 0 || dz > 0) return Math.hypot(dx, dz);
  return -Math.min(x - c.minX, c.maxX - x, z - c.minZ, c.maxZ - z);
};
// (feet: his feet's height — a collider that does not reach his body there is not near him: floors.js reaches,
// as player.js asks; the stair's risers are felt only under the treads)
const clearance = (x, z, feet) => {
  let least = Infinity;
  for (const c of near) if (feet === undefined || reaches(c, feet)) least = Math.min(least, gapTo(c, x, z) - RADIUS);
  return Math.min(least, gapTo(master, x, z) - RADIUS);
};
const where = () => `(${f2(player.pos.x)}, ${f2(player.pos.y)}, ${f2(player.pos.z)})`;
// the stone shut, nobody about, the lever back up: every section starts so
function settle() {
  const far = { pos: { x: W.glade.x, y: terrainHeight(W.glade.x, W.glade.z + 6), z: W.glade.z + 6 } };
  if (stone.state() !== 'shut') stone.close(far);
  for (let i = 0; i < 900 && stone.state() !== 'shut'; i++) place.update(DT, far);
  for (let i = 0; i < 180; i++) place.update(DT, far);
  if (stone.state() !== 'shut') throw new Error('the stone would not shut for the next section');
}

// where a man can stand, a flood over the floors on a 0.25 grid (x -121…-98, z 3…50: the workshop and its
// glade) from the seeds given, stepping no higher than STEP from cell to cell, through the colliders as they
// stand now: { at(x, z) → the cell's floor if he can stand there, else null; reached; ... }
function reach(seeds) {
  const x0 = -121;
  const z0 = 3;
  const N = 0.25;
  const nx = Math.round((-98 - x0) / N);
  const nz = Math.round((50 - z0) / N);
  const cols = nearCols();
  const g = new Float64Array(nx * nz);
  const open = new Uint8Array(nx * nz);
  for (let i = 0; i < nx; i++)
    for (let j = 0; j < nz; j++) {
      const x = x0 + (i + 0.5) * N;
      const z = z0 + (j + 0.5) * N;
      const k = i * nz + j;
      g[k] = insides.groundAt(x, z);
      open[k] = !REALM_BOUND.clamp({ x, z }) && !solidAt(cols, x, z, RADIUS, g[k]) ? 1 : 0;
    }
  const cell = (x, z) => {
    const i = Math.floor((x - x0) / N);
    const j = Math.floor((z - z0) / N);
    return i < 0 || j < 0 || i >= nx || j >= nz ? -1 : i * nz + j;
  };
  const seen = new Uint8Array(nx * nz);
  const q = [];
  for (const s of seeds) {
    const k = cell(s.x, s.z);
    if (k >= 0 && open[k] && !seen[k]) {
      seen[k] = 1;
      q.push(k);
    }
  }
  while (q.length) {
    const k = q.pop();
    const i = Math.floor(k / nz);
    const j = k % nz;
    for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const a = i + di;
      const b = j + dj;
      if (a < 0 || b < 0 || a >= nx || b >= nz) continue;
      const n = a * nz + b;
      if (seen[n] || !open[n] || Math.abs(g[n] - g[k]) > STEP) continue;
      seen[n] = 1;
      q.push(n);
    }
  }
  return {
    reached: seen.reduce((t, v) => t + v, 0),
    at: (x, z) => {
      const k = cell(x, z);
      return k >= 0 && seen[k] ? g[k] : null;
    },
    // every floor he can stand on within r of (x, z)
    floorsNear: (x, z, r) => {
      const out = [];
      for (let i = Math.floor((x - r - x0) / N); i <= Math.floor((x + r - x0) / N); i++)
        for (let j = Math.floor((z - r - z0) / N); j <= Math.floor((z + r - z0) / N); j++) {
          if (i < 0 || j < 0 || i >= nx || j >= nz) continue;
          const k = i * nz + j;
          if (seen[k] && Math.hypot(x0 + (i + 0.5) * N - x, z0 + (j + 0.5) * N - z) < r) out.push(g[k]);
        }
      return out;
    },
  };
}

// the eye, wherever it is: never inside anything drawn, never under the land, never through the shut stone,
// crowded only where something drawn stands right behind him. (On the move — swung by a glide as he walks, or
// carried along as he goes through the doorway — the eye is drawn in to a wall's face by camera.js's guard EASED
// in, at 20 a second, and boxed into a room as he comes into it eased at 6: it may pass into a wall for a moment.
// That is camera.js's way everywhere, and is counted as it passes, with the longest run of frames: told, not a
// fault of the place's, unless it lasts — a run of more than half a second is a wall the guard does not see.
// AT REST the eye is never in anything drawn: that is the place's guard, and a fault. Foliage — the thicket's,
// the wood's — the eye goes into as it does into any tree's: counted, told.)
const FOLIAGE = /thicket|scatter|forest|flora|undergrowth|grass|trees/;
const freshEye = () => ({ seen: 0, inside: [], insideCount: 0, foliage: 0, foliageAt: '', passing: 0, run: 0, longest: 0, longestAt: '', through: [], throughCount: 0, crowdedBare: [], crowded: 0, crowdedAt: new Set(), low: Infinity, lowAt: '' });
let eye = freshEye();
const solidOf = (p) => {
  // inside a solid: the first drawn thing up from it is met from behind (the land's sheet from under it too)
  const d = place.stone.state() === 'shut' ? drawnShut : drawnOpen;
  const up = d.hit(p, { x: p.x, y: p.y + 40, z: p.z });
  return up && up.back ? up.name : null;
};
function lookAtEye(what, d, moving = false) {
  const e = cam.position;
  const head = { x: player.pos.x, y: player.pos.y + 1.4, z: player.pos.z };
  const spot = `${what}: eye (${f2(e.x)}, ${f2(e.y)}, ${f2(e.z)})`;
  eye.seen++;
  const inSolid = solidOf(e);
  if (inSolid && FOLIAGE.test(inSolid)) {
    eye.foliage++;
    eye.foliageAt ||= `${spot} in ${inSolid}`;
  } else if (inSolid && moving) {
    eye.passing++;
    if (++eye.run > eye.longest) {
      eye.longest = eye.run;
      eye.longestAt = `${spot} in ${inSolid}`;
    }
  } else if (inSolid) {
    eye.insideCount++;
    if (eye.inside.length < 6) eye.inside.push(`${spot} in ${inSolid}`);
  }
  if (!inSolid || FOLIAGE.test(inSolid)) eye.run = 0;
  if (!below(e.x, e.y, e.z)) {
    const ground = d.land(e.x, e.z);
    const over = e.y - (Number.isFinite(ground) ? ground : surfaceHeight(e.x, e.z));
    if (over < eye.low) {
      eye.low = over;
      eye.lowAt = spot;
    }
  } else if (!moving && !below(head.x, player.pos.y + 0.1, head.z) && stone.state() === 'shut' && !inRect(K.DOOR, head.x, head.z) && head.z > K.DOOR.minZ) {
    // he is out of doors and the stone is shut, but the eye is in the passage: it went through the stone
    eye.throughCount++;
    if (eye.through.length < 6) eye.through.push(spot);
  }
  if (orbit.crowded()) {
    eye.crowded++;
    eye.crowdedAt.add(what.split(',')[0]);
    // what stands behind him: the line from his head toward the eye, a little past it
    const len = Math.hypot(e.x - head.x, e.y - head.y, e.z - head.z) || 1;
    const k = 0.8 / len;
    const behind = d.hit(head, { x: head.x + (e.x - head.x) * k, y: head.y + (e.y - head.y) * k, z: head.z + (e.z - head.z) * k });
    if (!behind && !moving) eye.crowdedBare.push(`${spot}, nothing drawn behind him`);
  }
}
const eyeDrawn = () => (stone.state() === 'shut' ? drawnShut : drawnOpen);

// ==================== 1. THE PLACE ====================
if (wanted('place')) {
  const sec = 'place';
  const post = place.post;
  check(sec, place.id === 'workshop' && place.group.parent === scene, `id ${place.id}, its group in the scene: ${place.group.parent === scene}`);
  check(sec, Math.abs(post.y - terrainHeight(post.x, post.z)) < 1e-9 && Math.abs(post.y - insides.groundAt(post.x, post.z, post.y + 0.5)) < 1e-9 && post.facing === 0, `the post (${f2(post.x)}, ${f3(post.y)}, ${f2(post.z)}) facing ${post.facing}: on the glade's land`);
  // his table to the centimetre (STATIONS.gervase.table), as DRAWN: its top, its edges, the work on it
  {
    const T = STATIONS.gervase.table;
    const d = drawnShut;
    // (rays down from under the awning, 1.6 over his feet, at the glade's own mesh only)
    const down = (x, z) => d.hit({ x, y: post.y + 1.6, z }, { x, y: post.y - 0.5, z }, (n) => !/workshop-glade/.test(n));
    const yAt = (h) => (h ? post.y + 1.6 - h.t * 2.1 : -Infinity);
    // the board's top at eight spots clear of what stands on it (the work, the model, the gears, the drawing)
    const clear = [[-0.2, 0.3], [0.25, 0.3], [-0.3, 0.9], [0.2, 0.9], [0.75, 0.3], [-0.75, 0.3], [-0.75, 0.92], [0.3, 0.6]];
    const board = clear.map(([s, a]) => yAt(down(post.x + s, post.z + a)) - post.y);
    // off its edges: before it (his knees), past it, beyond its ends
    const off = [[0, T.near - 0.03], [0, T.near + T.depth + 0.03], [T.width / 2 + 0.03, T.near + 0.3], [-T.width / 2 - 0.03, T.near + 0.3]].map(([s, a]) => yAt(down(post.x + s, post.z + a)) - post.y);
    const W2 = T.work;
    const work = yAt(down(post.x - W2.at.aside, post.z + W2.at.ahead)) - post.y;
    // nothing of the work over its top, all over it (the mallet's head comes down on it)
    let workTop = -Infinity;
    for (let a = W2.ahead[0]; a <= W2.ahead[1] + 1e-9; a += 0.02) for (let s = -W2.aside[1]; s <= -W2.aside[0] + 1e-9; s += 0.02) workTop = Math.max(workTop, yAt(down(post.x + s, post.z + a)) - post.y);
    // his left hand's place, 0.48–0.61 ahead and 0.14–0.25 to his left: the bare board
    let hand = 0;
    for (let a = 0.48; a <= 0.61 + 1e-9; a += 0.026) for (let s = 0.14; s <= 0.25 + 1e-9; s += 0.022) hand = Math.max(hand, Math.abs(yAt(down(post.x + s, post.z + a)) - post.y - T.up));
    check(sec, board.every((y) => Math.abs(y - T.up) < 0.006) && off.every((y) => y < T.up - 0.3) && Math.abs(work - (T.up + W2.up)) < 0.006 && workTop < T.up + W2.up + 0.006 && hand < 0.006,
      `his table as drawn: its board ${board.map(f3).join(' ')} over his feet (STATIONS: ${T.up}); off its edges ${off.map(f2).join(' ')}; the work under the mallet ${f3(work)}, nothing of it over ${f3(workTop)} (${T.up + W2.up}); his left hand's place the bare board (${f3(hand)} off it)`);
  }
  const B = place.bench;
  check(sec, B.y === K.FLOOR && Math.abs(insides.groundAt(B.x, B.z, B.y + 0.5) - B.y) < 1e-9 && inRect(R, B.x, B.z) && B.radius > 1 && Number.isFinite(B.facing) && clearance(B.x, B.z, B.y) > 0, `the bench spot (${f2(B.x)}, ${f2(B.y)}, ${f2(B.z)}) facing ${B.facing}, radius ${B.radius}: on the room's floor, clear (${f2(clearance(B.x, B.z, B.y))})`);
  // the great bench drawn before him at it
  {
    // (a line from his chest down to the floor 2 ahead of him: the bench's near edge meets it)
    const h = drawnShut.hit({ x: B.x, y: B.y + 1.2, z: B.z }, { x: B.x + ahead(B.facing).x * 2, y: B.y + 0.3, z: B.z + ahead(B.facing).z * 2 });
    check(sec, h && /workshop-inside/.test(h.name) && h.t * 2 < 0.9, `the great bench before a man at the bench spot: ${h ? `${h.name.split(' < ')[0]} ${f2(h.t * 2)} ahead, ${f2(1.2 - h.t * 0.9)} up` : 'nothing'}`);
  }
  for (const [i, t] of place.targets.entries()) {
    const wp = t.pivot.getWorldPosition(new THREE.Vector3());
    const h = drawnShut.hit({ x: t.x, y: t.y + 1.12, z: t.z + 3 }, { x: t.x, y: t.y + 1.12, z: t.z - 1 });
    check(sec, t.y === K.FLOOR && Math.abs(insides.groundAt(t.x, t.z, t.y + 0.5) - t.y) < 1e-9 && wp.distanceTo(new THREE.Vector3(t.x, t.y, t.z)) < 1e-9 && t.r > 0 && t.top > 1 && t.kind === 'shield' && h && h.name.includes(`workshop-target-${i}`),
      `target ${i} (${f2(t.x)}, ${f2(t.y)}, ${f2(t.z)}) r ${t.r} top ${t.top} ${t.kind}: on the floor, its pivot there, its shield drawn (${h?.name.split(' < ')[0] ?? 'nothing'})`);
  }
  const C = place.ceremony;
  check(sec, C.x === W.ceremony.x && C.z === W.ceremony.z && C.facing === W.ceremony.facing && (C.side === 1 || C.side === -1), `the ceremony mark (${C.x}, ${C.z}) facing ${C.facing}, side ${C.side}: the site plan's`);
  check(sec, place.spots.length === 2 && stoneSpot === stone.spot && stoneSpot.id === 'workshop-stone' && stoneSpot.label === 'knock on the stone' && leverSpot.id === 'workshop-lever' && leverSpot.label === 'pull the lever' && leverSpot.room === 'workshop' && typeof leverSpot.act === 'function',
    `the spots: ${place.spots.map((s) => `${s.id} "${s.label}"${s.room ? ` (room ${s.room})` : ''}`).join(', ')}`);
  check(sec, stoneSpot.off === true && Math.abs(stoneSpot.y - K.SILL) < 1e-9 && leverSpot.y === K.FLOOR && place.spots.every((s) => s.radius > 0 && s.raise > 0), `the stone's E is off at build (the glue turns it on for a man shown it); the spots' floors: the sill ${f3(stoneSpot.y)}, the room's ${f3(leverSpot.y)}`);
  // the stone, and its knock (doors.md §4/§9; STATIONS.gervase.knock for the master's)
  {
    const F = stone.face;
    const at = stone.knockAt;
    const out = ahead(F.facing);
    const right = (f) => ({ x: -Math.cos(f), z: Math.sin(f) }); // (facing f: his right hand's way)
    const rel = { x: at.x - F.x, z: at.z - F.z };
    const outBy = rel.x * out.x + rel.z * out.z;
    const r = right(at.facing);
    const toFace = -(rel.x * r.x + rel.z * r.z); // the face's middle, to his right
    const feet = terrainHeight(at.x, at.z);
    const fist = (who, x, z, f, up, aside, reach) => {
      const y = terrainHeight(x, z) + up;
      const hx = x + right(f).x * aside;
      const hz = z + right(f).z * aside;
      const h = drawnShut.hit({ x: hx, y, z: hz }, { x: hx + ahead(f).x * (reach + 0.5), y, z: hz + ahead(f).z * (reach + 0.5) });
      return { who, h, y, gap: h ? h.t * (reach + 0.5) - reach : Infinity };
    };
    const mine = [1.16, 1.21].map((up) => fist('his', at.x, at.z, at.facing, up, 0.47, 0.4));
    const G = STATIONS.gervase.knock;
    const his = fist('the master\'s', stone.master.x, stone.master.z, stone.master.facing, G.up, G.aside, G.ahead);
    check(sec, F.x === ST.x && F.z === ST.z && F.y === K.SILL && F.facing === ST.facing && Math.abs(F.width - 1.2) < 0.15 && Math.abs(F.height - 1.7) < 0.15,
      `the stone's face (${F.x}, ${F.y}, ${F.z}) facing ${F.facing}, ${F.width} wide, ${F.height} tall (DESIGN: ~1.2 × 1.7 × 0.45; ${ST.thick} thick)`);
    check(sec, Math.abs(outBy - 0.4) < 0.005 && Math.abs(toFace - 0.47) < 0.005 && Math.abs(Math.cos(at.facing - F.facing) + 1) < 1e-4,
      `knockAt (${at.x}, ${at.z}) facing ${at.facing}: ${f3(outBy)} out, the face's middle ${f3(toFace)} to his right, square to it`);
    check(sec, [...mine, his].every((k) => k.h && /workshop-stone/.test(k.h.name) && Math.abs(k.gap) < 0.03 && k.y > K.SILL + 0.1 && k.y < K.LINTEL - 0.1),
      `the knock lands on the stone as drawn: ${[...mine, his].map((k) => `${k.who} fist at ${f2(k.y - (k.who === 'his' ? feet : terrainHeight(stone.master.x, stone.master.z)))} up meets ${k.h?.name.split(' < ')[0] ?? 'nothing'} ${f3(k.gap)} off its reach`).join('; ')}`);
    check(sec, stone.shownOnly === true && stone.state() === 'shut' && typeof stone.open === 'function' && typeof stone.close === 'function', `stone: shownOnly, ${stone.state()} at build, open() and close()`);
  }
  // the rooms: the workshop (≥ 14 × 18, ≥ 3.2 high, floor 4–5 under the sill) and the passage's three lengths,
  // each with its light within it
  {
    const rooms = insides.rooms.slice(had.rooms);
    const ids = rooms.map((r) => r.id);
    const ws = rooms.find((r) => r.id === 'workshop');
    // (the passage's three lengths share its one lamp, in a niche of its east wall)
    const lit = rooms.every((r) => r.light && below(r.light.x, r.light.y, r.light.z) && r.light.intensity > 0) && ws.light.x > ws.minX && ws.light.x < ws.maxX && ws.light.z > ws.minZ && ws.light.z < ws.maxZ;
    check(sec, ids.join() === 'workshop,workshop-stair,workshop-stair-mid,workshop-stair-top' && place.rooms.every((r, i) => r === rooms[i]) && lit,
      `rooms ${ids.join(', ')}, each with its light within the workshop's walls (the room's: (${f2(ws?.light?.x)}, ${f2(ws?.light?.y)}, ${f2(ws?.light?.z)}) at ${ws?.light?.intensity}; the passage's lamp (${rooms.slice(1).map((r) => `${f2(r.light.x)}, ${f2(r.light.y)}, ${f2(r.light.z)}`)[0]}) at ${rooms[1]?.light?.intensity})`);
    check(sec, R.maxX - R.minX >= 14 && R.maxZ - R.minZ >= 18 && K.CEIL - K.FLOOR >= 3.2 && K.SILL - K.FLOOR >= 4 && K.SILL - K.FLOOR <= 5 && ws.ceilY < K.CEIL && ws.light.y > K.FLOOR && ws.light.y < K.CEIL && ws.dist === 3,
      `the workshop ${R.maxX - R.minX} × ${R.maxZ - R.minZ} inside, ${f2(K.CEIL - K.FLOOR)} high, its floor ${f2(K.SILL - K.FLOOR)} under the sill; the eye's ceiling ${f2(ws.ceilY)}, its orbit ${ws.dist}`);
  }
  // WHAT IS DRAWN, KEPT (the hall's rule): every point of the place's solid things that a man can come to at
  // his height stands within A HAND of a collider — his girth (0.35) is wider than he is drawn, so a thing proud
  // of a collider by no more than that is brushed, never walked through. "Can come to": within his girth and a
  // hand of a floor he can stand on (a flood over the floors, the stone shut: the glade and its path, the room
  // and the stair), between his ankles and his crown over it (0.15 … 1.6; his crown is at 1.53). And every point
  // of the rock (the outcrop, its jambs and lintel, the stone) drawn over the land stands within a hand of an
  // eye's box: the eye in anything proud of a box by no more than that sees nothing of it and nothing it hides.
  // (The thicket is leaves: brushed, as any bush of the wood is — told. The glow and the halos are light.)
  {
    const HAND = 0.15;
    const reachable = reach([{ x: W.glade.x, z: W.glade.z }, { x: -109.8, z: 15.6 }]);
    scene.updateMatrixWorld(true);
    const pts = [];
    const v = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()];
    place.group.traverse((o) => {
      if (!o.isMesh || o.material?.isMeshBasicMaterial || o.name === 'workshop-glow') return;
      const pos = o.geometry.attributes.position;
      const index = o.geometry.index;
      const n = index ? index.count : pos.count;
      const thicket = o.name === 'workshop-thicket';
      const rock = o.name === 'workshop-outcrop' || o.name === 'workshop-stone-slab';
      for (let i = 0; i + 2 < n; i += 3) {
        for (let c = 0; c < 3; c++) v[c].fromBufferAttribute(pos, index ? index.getX(i + c) : i + c).applyMatrix4(o.matrixWorld);
        for (const [a, b, c] of [[1, 0, 0], [0, 1, 0], [0, 0, 1], [0.5, 0.5, 0], [0, 0.5, 0.5], [0.5, 0, 0.5], [1 / 3, 1 / 3, 1 / 3]])
          pts.push({ thicket, rock, name: o.name, x: v[0].x * a + v[1].x * b + v[2].x * c, y: v[0].y * a + v[1].y * b + v[2].y * c, z: v[0].z * a + v[1].z * b + v[2].z * c });
      }
    });
    const toBox = (p, b) => Math.hypot(Math.max(b.minX - p.x, 0, p.x - b.maxX), Math.max(b.minY - p.y, 0, p.y - b.maxY), Math.max(b.minZ - p.z, 0, p.z - b.maxZ));
    const at = (list) => [...new Set(list.map((p) => `${p.name.replace('workshop-', '')} (${p.x.toFixed(1)}, ${p.y.toFixed(1)}, ${p.z.toFixed(1)})`))].slice(0, 8).join(' ');
    const cols = nearCols().filter((c) => !K.risers.includes(c)); // (a riser keeps nothing: a man on the stair never feels one)
    const drawnLand = drawnShut.land;
    let body = 0;
    let rocks = 0;
    let leaves = 0;
    const loose = [];
    const open = [];
    const brushed = [];
    for (const p of pts) {
      // (a tread is walked on: a point of the stair no higher over the ramp than a rise is a step, not a thing)
      const tread = inRect(SR, p.x, p.z, 0.1) && p.y < rampAt(p.z) + K.RISE + 0.02;
      const atHisHeight = !tread && reachable.floorsNear(p.x, p.z, RADIUS + HAND).some((g) => p.y - g > 0.15 && p.y - g < 1.6);
      if (atHisHeight) {
        if (p.thicket) {
          leaves++;
          if (!solidAt(cols, p.x, p.z, HAND)) brushed.push(p);
        } else {
          body++;
          if (!solidAt(cols, p.x, p.z, HAND)) loose.push(p);
        }
      }
      if (p.rock && p.y > drawnLand(p.x, p.z) + 0.02) {
        rocks++;
        if (!insides.boxes.some((b) => toBox(p, b) <= HAND)) open.push(p);
      }
    }
    if (process.env.WS_DEBUG) {
      const tally = new Map();
      for (const p of [...loose, ...open]) {
        const k = `${p.name} ${Math.round(p.x * 2) / 2},${Math.round(p.y * 2) / 2},${Math.round(p.z * 2) / 2}`;
        tally.set(k, (tally.get(k) ?? 0) + 1);
      }
      console.log([...tally].sort((a, b) => b[1] - a[1]).slice(0, 60).map(([k, n]) => `${k}:${n}`).join('  '));
    }
    check(sec, body > 2000 && loose.length === 0, `what is drawn, kept: ${body} points of what is drawn where a man can come to it at his height (${reachable.reached} cells of floor he can stand on), ${loose.length ? `${loose.length} out of every collider by more than a hand (${HAND}): ${at(loose)}` : `every one within a hand (${HAND}) of a collider`}`);
    check(sec, rocks > 5000 && open.length === 0, `...and ${rocks} points of the rock drawn over the land (the outcrop, its jambs and lintel, the stone), ${open.length ? `${open.length} out of every eye's box by more than a hand: ${at(open)}` : "every one within a hand of an eye's box"}`);
    note(sec, `the thicket's leaves: ${leaves} points where a man can come to them at his height, ${brushed.length} of them out of its colliders by more than a hand — a bush, brushed${brushed.length ? ` (e.g. ${at(brushed.slice(0, 3))})` : ''}`);
  }
  // no light of its own; the world's colliders as they were, the workshop's after them, its walls last
  {
    const same = worldColliders.every((c, i) => JSON.stringify(c) === JSON.stringify(world.colliders[i]));
    const order = [...K.things, ...K.risers, swing.shutBox, ...K.walls];
    const inOrder = own.length === order.length && order.every((c, i) => own[i] === c);
    check(sec, countLights() === lightsBefore, `no light added (${countLights() - lightsBefore})`);
    const plain = own.filter((c) => !K.risers.includes(c));
    check(sec, same && inOrder && K.walls.every((c) => c.r === undefined && c.y0 === undefined) && plain.every((c) => c.y0 === undefined),
      `the world's ${had.colliders} colliders untouched; the workshop's ${own.length} after them (${K.things.length} things, ${K.risers.length} risers, the stone's box, ${K.walls.length} walls last), every one but the risers plain (one level)`);
    check(sec, insides.surfaces.length - had.surfaces === 1 && insides.boxes.length - had.boxes === K.boxes.length + 1, `insides: 1 ramp, ${K.boxes.length} guard boxes and the shut stone's`);
  }
  // built as the glue may build it, with no seed given, it is the workshop proved here: the rock and the
  // thicket, and the eye's boxes laid over the rock as drawn, were proved for the bench's seed (7) and no other
  {
    const again = [];
    const ins = createInsides(terrainHeight);
    const twin = buildWorkshop({ scene: new THREE.Scene(), colliders: again, insides: ins, terrainHeight, landHeight, surfaceHeight });
    const unlike = (xs, ys) => xs.filter((c, i) => JSON.stringify(c) !== JSON.stringify(ys[i])).length + Math.abs(xs.length - ys.length);
    const cols = unlike(again, own);
    const boxes = unlike(ins.boxes, insides.boxes.slice(had.boxes));
    const tris = (g) => {
      let n = 0;
      g.traverse((o) => o.isMesh && (n += (o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count) / 3));
      return n;
    };
    check(sec, cols === 0 && boxes === 0 && tris(twin.group) === tris(place.group),
      `built with no seed given, it is the workshop proved here (its colliders ${cols ? `${cols} not the same` : 'the same'}, its guard boxes ${boxes ? `${boxes} not the same` : 'the same'}, ${tris(twin.group)} triangles drawn against ${tris(place.group)}): its seed unless given is the bench's, 7`);
  }
  // THE RISERS: a man on the ramp never feels one; and a man carried up the stair faster than a step a frame
  // (his feet held where the frame began, as player.js holds them while it hops him on) is stopped by one while
  // the ramp is still in his reach (else he would be set on the walked land under the stair: the room's floor).
  // Asked every 2 cm along the stair, in three lanes, as player.js asks (floors.js reaches, his girth).
  {
    const felt = (x, z, feet) => K.risers.some((c) => reaches(c, feet) && x > c.minX - RADIUS && x < c.maxX + RADIUS && z > c.minZ - RADIUS && z < c.maxZ + RADIUS);
    const ground = (z) => (z < SR.minZ ? K.FLOOR : rampAt(z));
    const end = SR.maxZ - RADIUS; // (the shut stone's back: no rush goes further)
    let onIt = 0;
    let runs = 0;
    let caught = 0;
    let first = Infinity;
    const missed = [];
    const across = K.risers.every((c) => c.minX === SR.minX && c.maxX === SR.maxX && c.maxZ - c.minZ >= 0.1 - 1e-9);
    for (let z = SR.minZ - 0.5; z <= end; z += 0.02) {
      for (const x of [SR.minX + RADIUS, (SR.minX + SR.maxX) / 2, SR.maxX - RADIUS]) {
        const feet = ground(z);
        if (felt(x, z, feet)) onIt++;
        let stop = end;
        for (let zz = z; zz <= end; zz += 0.01) {
          if (felt(x, zz, feet)) {
            stop = zz - 0.01;
            break;
          }
        }
        runs++;
        if (ground(stop) <= feet + insides.STEP + 1e-9) caught++;
        else if (missed.length < 4) missed.push(`from z ${f2(z)} (feet ${f2(feet)}) on to ${f2(stop)}, the ramp there ${f2(ground(stop))}`);
        if (stop < end) first = Math.min(first, stop - z);
      }
    }
    check(sec, K.risers.length >= 20 && across && onIt === 0 && caught === runs,
      `the stair's ${K.risers.length} risers, each across the passage: a man standing on the ramp felt one ${onIt} times of ${runs}; carried up from there in one frame, he was stopped with the ramp still in his reach ${caught} of ${runs} times (by a riser no nearer than ${f2(first)} ahead)${missed.length ? `: ${missed.join('; ')}` : ''}`);
  }
}

// ==================== 2. THE LAND AND THE SHELL ====================
if (wanted('land')) {
  const sec = 'land';
  const d = drawnShut;
  // the roofs under the drawn land: the room's (to its walls' outer faces) and the covered passage's
  const lowest = (x0, x1, z0, z1) => {
    let lo = Infinity;
    let at = '';
    for (let x = x0; x <= x1 + 1e-9; x += 0.25)
      for (let z = z0; z <= z1 + 1e-9; z += 0.25) {
        const y = d.land(x, z);
        if (y < lo) {
          lo = y;
          at = `(${f2(x)}, ${f2(z)})`;
        }
      }
    return { lo, at };
  };
  const RW = R.wall;
  const room = lowest(R.minX - RW, R.maxX + RW, R.minZ - RW, R.maxZ + RW);
  const P0 = K.PASSAGE[0];
  const cov = lowest(SR.minX - SR.wall, SR.maxX + SR.wall, P0.minZ, P0.maxZ);
  check(sec, room.lo - K.ROOF >= 0.2 - 1e-9 && cov.lo - (P0.ceil + 0.3) >= 0.2 - 1e-9,
    `the roofs under the drawn land: the room's top ${f2(K.ROOF)}, the lowest land over it ${f3(room.lo)} at ${room.at} (${f3(room.lo - K.ROOF)} of earth); the covered passage's top ${f2(P0.ceil + 0.3)}, the land ${f3(cov.lo)} (${f3(cov.lo - P0.ceil - 0.3)})`);
  // the earth's guard boxes: over the whole of the room and the covered passage, each up to its land + 0.2
  {
    let bare = 0;
    let short = Infinity;
    let shortAt = '';
    for (let x = R.minX - RW + 0.05; x < R.maxX + RW; x += 0.25)
      for (let z = R.minZ - RW + 0.05; z < P0.maxZ; z += 0.25) {
        if (z > R.maxZ + RW && (x < SR.minX - SR.wall || x > SR.maxX + SR.wall)) continue;
        const box = K.earth.find((b) => x >= b.minX && x <= b.maxX && z >= b.minZ && z <= b.maxZ);
        if (!box) {
          bare++;
          continue;
        }
        const over = box.maxY - d.land(x, z);
        if (over < short) {
          short = over;
          shortAt = `(${f2(x)}, ${f2(z)})`;
        }
      }
    check(sec, bare === 0 && short >= 0.2 - 1e-9 && K.earth.every((b) => b.minY === K.CEIL), `the earth's ${K.earth.length} guard boxes cover the patch (${bare} spots bare), from the ceiling up, each ${f3(short)} over the drawn land at the least (${shortAt})`);
  }
  // the stair's mouth: no tile of the drawn land over it (LAND's), so the workshop closes it
  {
    let over = 0;
    for (let x = SR.minX + 0.05; x < SR.maxX; x += 0.1) for (let z = SR.cover + 0.05; z < SR.maxZ; z += 0.1) if (Number.isFinite(d.land(x, z))) over++;
    note(sec, `the drawn land over the stair's mouth (x ${SR.minX}…${SR.maxX}, z ${SR.cover}…${SR.maxZ}): ${over ? `${over} spots drawn` : 'none (LAND left it out): the passage closes it'}`);
  }
  // NO LEAK FROM INSIDE: from points all through the passage and the room, rays every way — each meets the
  // workshop's own work first (with the stone shut: nothing gets out at all; with it sunk: only by the doorway)
  const insidePoints = [];
  for (const p of K.PASSAGE) {
    for (let z = Math.max(p.minZ, SR.minZ) + 0.15; z < p.maxZ - 0.1; z += 0.5)
      for (const x of [SR.minX + 0.1, (SR.minX + SR.maxX) / 2, SR.maxX - 0.1])
        for (const k of [0.15, 0.5, 0.92]) {
          const lo = rampAt(z) + 0.05;
          insidePoints.push({ x, y: lo + (p.ceil - 0.05 - lo) * k, z });
        }
  }
  for (let x = R.minX + 0.3; x < R.maxX; x += 1.7) for (let z = R.minZ + 0.3; z < R.maxZ; z += 1.9) insidePoints.push({ x, y: K.FLOOR + 1.6 + ((x * 7 + z) % 1.3), z });
  for (const x of [SR.minX + 0.1, SR.maxX - 0.1]) insidePoints.push({ x, y: K.FLOOR + 1, z: R.maxZ + 0.2 }); // the room's doorway
  const DIRS = [];
  for (let i = 0; i < 26; i++) {
    // a sphere of ways (a golden spiral), and the four level ones
    const y = 1 - (2 * (i + 0.5)) / 26;
    const r = Math.sqrt(1 - y * y);
    const a = i * 2.39996;
    DIRS.push({ x: Math.cos(a) * r, y, z: Math.sin(a) * r });
  }
  DIRS.push({ x: 1, y: 0, z: 0 }, { x: -1, y: 0, z: 0 }, { x: 0, y: 0, z: 1 }, { x: 0, y: 0, z: -1 }, { x: 0, y: 1, z: 0 });
  const throughDoorway = (A, B) => {
    // does the line end on the doorway's own floor (the turf of its threshold), or cross the stone's face
    // (z = ST.z) within the doorway's opening?
    if (B.x > K.DOOR.minX - 0.05 && B.x < K.DOOR.maxX + 0.05 && B.z > K.DOOR.minZ - 0.05 && B.z < ST.z + 0.05 && B.y > K.SILL - 0.3 && B.y < K.SILL + 0.1) return true;
    if ((A.z - ST.z) * (B.z - ST.z) > 0) return false;
    const t = (ST.z - A.z) / (B.z - A.z);
    const x = A.x + (B.x - A.x) * t;
    const y = A.y + (B.y - A.y) * t;
    return x > K.DOOR.minX - 0.05 && x < K.DOOR.maxX + 0.05 && y > K.SILL - 0.3 && y < K.LINTEL + 0.05;
  };
  for (const [open, dd] of [[false, drawnShut], [true, drawnOpen]]) {
    let rays = 0;
    const out = [];
    for (const A of insidePoints)
      for (const v of DIRS) {
        const B = { x: A.x + v.x * 40, y: A.y + v.y * 40, z: A.z + v.z * 40 };
        rays++;
        const h = dd.hit(A, B, undefined, true);
        const len = h ? h.t * 40 : 40;
        const end = { x: A.x + v.x * len, y: A.y + v.y * len, z: A.z + v.z * len };
        if (h && OURS.test(h.name)) continue;
        if (open && throughDoorway(A, end)) continue; // (out by the open doorway: the glade, the sky)
        out.push(`from (${f2(A.x)}, ${f2(A.y)}, ${f2(A.z)}) way (${f2(v.x)}, ${f2(v.y)}, ${f2(v.z)}): ${h ? `${h.name.split(' < ')[0]} at ${f2(len)}` : 'nothing: the sky'}`);
      }
    check(sec, out.length === 0, `no way out but the doorway, with the stone ${open ? 'sunk' : 'shut'}: ${rays} rays from ${insidePoints.length} points in the passage and the room, each what an eye there SEES (a face from behind is not drawn)${out.length ? `, ${out.length} got out: ${out.slice(0, 4).join('; ')}` : `: every one met the workshop's own work${open ? ' or went out by the doorway' : ''}`}`);
  }
  // NO LEAK FROM OUTSIDE: from eyes all round the outcrop and over the thicket, lines to the faces of everything
  // below (its walls, roofs, treads, the room's furnishing): none is seen but through the doorway
  {
    const faces = drawnOpen.ofName(/workshop-inside|workshop-target|workshop-lever/);
    const eyes = [];
    for (let a = 0; a < 24; a++)
      for (const r of [3, 6, 11])
        for (const up of [0.6, 2.2, 5]) {
          const x = ST.x + Math.sin((a / 24) * Math.PI * 2) * r;
          const z = 28.5 + Math.cos((a / 24) * Math.PI * 2) * r;
          if (inRect({ minX: O.minX - 0.2, maxX: O.maxX + 0.2, minZ: O.minZ - 0.2, maxZ: O.maxZ }, x, z)) continue; // (in the rock)
          const g = d.land(x, z);
          if (!Number.isFinite(g)) continue;
          eyes.push({ x, y: g + up, z });
        }
    for (let x = R.minX - 2; x <= R.maxX + 2; x += 3) for (let z = R.minZ - 2; z <= SR.cover; z += 3) eyes.push({ x, y: d.land(x, z) + 1.6, z });
    let lines = 0;
    const seen = [];
    let k = 0;
    for (const E of eyes) {
      for (let i = k % 7; i < faces.length; i += 7) {
        const f = faces[i];
        // only a face turned toward the eye can be seen
        if ((E.x - f.c.x) * f.n.x + (E.y - f.c.y) * f.n.y + (E.z - f.c.z) * f.n.z <= 0) continue;
        lines++;
        const h = drawnOpen.hit(E, f.c, undefined, true);
        if (!h || h.t > 0.999) {
          if (throughDoorway(E, f.c)) continue;
          seen.push(`from (${f2(E.x)}, ${f2(E.y)}, ${f2(E.z)}): ${f.name.split(' < ')[0]} at (${f2(f.c.x)}, ${f2(f.c.y)}, ${f2(f.c.z)})`);
        } else if (/workshop-inside|workshop-target|workshop-lever/.test(h.name) && !throughDoorway(E, f.c)) {
          seen.push(`from (${f2(E.x)}, ${f2(E.y)}, ${f2(E.z)}): ${h.name.split(' < ')[0]} met first, short of (${f2(f.c.x)}, ${f2(f.c.y)}, ${f2(f.c.z)})`);
        }
      }
      k++;
    }
    check(sec, seen.length === 0, `nothing below seen from out of doors but through the doorway: ${lines} lines from ${eyes.length} eyes round the outcrop and over the thicket to the faces below${seen.length ? `, ${seen.length} saw in: ${seen.slice(0, 4).join('; ')}` : ''}`);
  }
  // the stone: shut, no chink of light at its foot, its edges or its top (lines at its face from before it, just
  // over the turf, just inside the jambs and just under the lintel, each meets the stone); sunk, its top under the turf
  {
    const chinks = [];
    let lines = 0;
    // (met by the stone, by the rock of its jambs and lintel before it, or by the turf before it: no chink;
    // by anything behind it, or nothing: a chink)
    const at = (x, y) => {
      lines++;
      const len = 1.2 + ST.thick + 0.3;
      const h = drawnShut.hit({ x, y, z: ST.z + 1.2 }, { x, y, z: ST.z + 1.2 - len }, (n) => !(OURS.test(n) || /^terrain/.test(n)), true); // (the glade's grass aside)
      const z = h ? ST.z + 1.2 - h.t * len : -Infinity;
      const ok = h && (/workshop-stone|workshop-outcrop/.test(h.name) || (/^terrain/.test(h.name) && z > ST.z - 0.02));
      if (!ok) chinks.push(`(${f2(x)}, ${f3(y)}): ${h ? `${h.name.split(' < ')[0]} at z ${f2(z)}` : 'nothing'}`);
    };
    for (let x = K.DOOR.minX + 0.01; x < K.DOOR.maxX; x += 0.05) {
      at(x, d.land(x, ST.z + 0.01) + 0.01); // its foot
      at(x, K.LINTEL - 0.01); // its top
    }
    for (let y = K.SILL + 0.05; y < K.LINTEL; y += 0.1) {
      at(K.DOOR.minX + 0.01, y); // its sides
      at(K.DOOR.maxX - 0.01, y);
    }
    let topOver = Infinity;
    for (let x = K.DOOR.minX + 0.05; x < K.DOOR.maxX; x += 0.1)
      for (let z = K.DOOR.minZ + 0.03; z < K.DOOR.maxZ; z += 0.1) topOver = Math.min(topOver, d.land(x, z) - (K.SILL - K.SINK + ST.height + 0.05));
    check(sec, chinks.length === 0 && topOver > 0.05, `shut, no chink at the stone's foot, sides or top (${lines} lines at its face${chinks.length ? `; through: ${chinks.slice(0, 4).join('; ')}` : ', every one met it'}); sunk, its top ${f3(topOver)} under the drawn land over its footprint`);
  }
}

// ==================== 3. THE FLOORS ====================
if (wanted('floors')) {
  const sec = 'floors';
  // one level: the topmost floor is the floor under his feet (F9, F12), everywhere under the room and the stair
  let worst = 0;
  let pts = 0;
  for (const u of UNDER.slice(0, -1))
    for (let x = u.minX + 0.02; x < u.maxX; x += 0.2)
      for (let z = u.minZ + 0.02; z < u.maxZ; z += 0.2) {
        const feet = u.floor(z);
        const top = insides.groundAt(x, z);
        const his = insides.groundAt(x, z, feet + 0.5);
        worst = Math.max(worst, Math.abs(top - his));
        pts++;
      }
  check(sec, worst === 0, `one level (F9, F12): at ${pts} points under the room and the stair the topmost floor is the floor under his feet, worst ${f3(worst)}`);
  // the ramp: the room's floor at its foot, the land at its head EXACTLY
  {
    // (the ramp is level across; the land at its head is not quite: exact at the doorway's middle, and within a
    // centimetre or so where his feet can be — the doorway less his girth each side; under the jambs, more)
    const off = (x) => Math.abs(insides.groundAt(x, SR.maxZ - 1e-4, 0) - terrainHeight(x, SR.maxZ + 1e-4));
    let feet = 0;
    let door = 0;
    let foot = 0;
    for (let x = SR.minX + 0.02; x < SR.maxX; x += 0.05) {
      if (x > K.DOOR.minX + RADIUS && x < K.DOOR.maxX - RADIUS) feet = Math.max(feet, off(x));
      if (x > K.DOOR.minX && x < K.DOOR.maxX) door = Math.max(door, off(x));
      foot = Math.max(foot, Math.abs(insides.groundAt(x, SR.minZ + 1e-4, K.FLOOR + 0.5) - K.FLOOR));
    }
    const room = Math.abs(insides.groundAt(-112.8, R.maxZ + 0.2, K.FLOOR + 0.5) - K.FLOOR);
    check(sec, off(ST.x) < 0.003 && feet < 0.02 && foot < 1e-3 && room < 1e-6, `the stair: from the room's floor (${f3(foot)} off it at its foot; the room's doorway ${f3(room)}) to the land at its head: ${f3(off(ST.x))} off it at the doorway's middle, ${f3(feet)} at the most where his feet can be (${f3(door)} at the doorway's edges)`);
  }
  // the drawn treads: each one's top the ramp's height at its upper edge — over the ramp by no more than a rise
  {
    let worstOver = -Infinity;
    let worstUnder = Infinity;
    for (let z = SR.minZ + 0.01; z < SR.maxZ; z += 0.05)
      for (const x of [SR.minX + 0.1, (SR.minX + SR.maxX) / 2, SR.maxX - 0.1]) {
        const h = drawnShut.hit({ x, y: rampAt(z) + 1, z }, { x, y: rampAt(z) - 1, z }, (n) => !/workshop-inside/.test(n));
        const y = rampAt(z) + 1 - (h ? h.t * 2 : 9);
        worstOver = Math.max(worstOver, y - rampAt(z));
        worstUnder = Math.min(worstUnder, y - rampAt(z));
      }
    check(sec, worstUnder > -0.003 && worstOver <= K.RISE + 0.003 && K.RISE < STEP, `the drawn treads: over the walked ramp by ${f3(worstUnder)} … ${f3(worstOver)} (a rise is ${f3(K.RISE)}, STEP ${STEP}): his feet go into a tread by a rise at most, never through one`);
  }
  // the room's drawn floor: where his feet are (open floor, away from the furnishing)
  {
    let worst = 0;
    let n = 0;
    for (let x = R.minX + 0.3; x < R.maxX; x += 0.5)
      for (let z = R.minZ + 0.3; z < R.maxZ; z += 0.5) {
        if (clearance(x, z, K.FLOOR) < 0.3) continue;
        const h = drawnShut.hit({ x, y: K.FLOOR + 0.5, z }, { x, y: K.FLOOR - 0.5, z });
        if (!h) {
          worst = Infinity;
          continue;
        }
        worst = Math.max(worst, Math.abs(K.FLOOR + 0.5 - h.t - K.FLOOR));
        n++;
      }
    check(sec, worst < 0.06, `the room's drawn floor within ${f3(worst)} of his feet at ${n} open spots (the flags ±0.005; the gallery's shooting line 0.05)`);
  }
  // the doorway: the walked land from the glade to the stair's head, smooth
  {
    let big = 0;
    for (let x = K.DOOR.minX + 0.3; x < K.DOOR.maxX - 0.25; x += 0.2) {
      let last = insides.groundAt(x, SR.maxZ - 0.5, 1);
      for (let z = SR.maxZ - 0.5; z < ST.z + 1; z += 0.02) {
        const g = insides.groundAt(x, z, last + 0.5);
        big = Math.max(big, Math.abs(g - last));
        last = g;
      }
    }
    check(sec, big < 0.02, `over the threshold (the stair's head to the glade) no step of the ground over ${f3(big)} in 0.02`);
  }
}

// ==================== 4. THE WALK ====================
// stepped as the game steps it: the man, the eye, the place
function stepWorld() {
  player.update(DT, orbit.getYaw(), solids);
  orbit.update(DT, player.pos);
  place.update(DT, player);
}
const walkLog = { step: 0, stepAt: '', frames: 0 };
// walked through points: arrived or not, and the worst of the way
function walk(points, seconds, what, { eyeBehind = true, onFrame = null } = {}) {
  let arrived = false;
  player.walkRoute(points, () => (arrived = true));
  const way = { arrived: false, tight: Infinity, tightAt: '', feet: 0, feetAt: '', off: 0, frames: 0 };
  let lastY = player.pos.y;
  let glide = 0;
  for (let i = 0; i < Math.round(seconds / DT) && !arrived; i++) {
    if (eyeBehind && i % 90 === 0) {
      glide++;
      orbit.glideTo(player.facing + Math.PI + [0, 0.5, -0.5][glide % 3], [0.05, 0.35, 0.8][glide % 3], 1.0, [4, 7, 10][(glide + 1) % 3]);
    }
    stepWorld();
    onFrame?.(i);
    way.frames++;
    const x = player.pos.x;
    const z = player.pos.z;
    const c = clearance(x, z, player.pos.y);
    if (c < way.tight) {
      way.tight = c;
      way.tightAt = where();
    }
    if (!player.airborne) {
      const off = Math.abs(player.pos.y - insides.groundAt(x, z, player.pos.y + 0.5));
      if (off > way.feet) {
        way.feet = off;
        way.feetAt = where();
      }
      const dy = Math.abs(player.pos.y - lastY);
      if (dy > walkLog.step) {
        walkLog.step = dy;
        walkLog.stepAt = `${what} ${where()}`;
      }
    }
    lastY = player.pos.y;
    if (REALM_BOUND.clamp({ x, z })) way.off++;
    lookAtEye(what, eyeDrawn(), true);
  }
  player.walkRoute([], () => {});
  way.arrived = arrived;
  walkLog.frames += way.frames;
  return way;
}
// he walks into something from `from` toward `to`, for a while: where he ends
function walkInto(from, to, seconds = 4) {
  player.respawn(from.x, from.z, from.y ?? Infinity);
  walk([to], seconds, 'a walk into', { eyeBehind: false });
  return { x: player.pos.x, y: player.pos.y, z: player.pos.z };
}
const waitFor = (cond, seconds, each) => {
  for (let i = 0; i < Math.round(seconds / DT); i++) {
    if (cond()) return i * DT;
    stepWorld();
    each?.();
  }
  return cond() ? seconds : -1;
};
if (wanted('walk')) {
  const sec = 'walk';
  settle();
  const path = W.path.map(([x, z]) => ({ x, z }));
  const post = place.post;
  const at = stone.knockAt;
  const mid = (SR.minX + SR.maxX) / 2;
  const T = place.targets;
  player.respawn(W.mouth.x, W.mouth.z);
  orbit.setView(Math.atan2(W.mouth.x - path[1].x, W.mouth.z - path[1].z), 0.35, 7);
  orbit.snap();
  const legs = [];
  const leg = (what, points, seconds, opts) => {
    const w = walk(points, seconds, what, opts);
    const last = points.at(-1);
    const there = Math.hypot(player.pos.x - last.x, player.pos.z - last.z);
    legs.push({ what, w, there });
    return w;
  };
  leg('in along the path from its mouth', [path[1]], 30);
  // (round the awning's corner pole and the table's end, to his side)
  leg('across the glade to Master Gervase', [{ x: post.x - 2.4, z: post.z + 2.9 }, { x: post.x - 2.3, z: post.z + 0.1 }, { x: post.x - 1.25, z: post.z + 0.1 }], 14);
  leg('to the stone, where a knock is made', [{ x: at.x, z: at.z }], 12);
  player.faceYaw(at.facing);
  // the knock (the glue's), and the stone opens
  stone.open(player);
  const opened = waitFor(() => stone.state() === 'open', 4);
  check(sec, opened > 2.5 && opened < 2.7, `knocked on, the stone opened in ${f2(opened)} s (2.6)`);
  let goneDown = -1;
  let closedAt = -1;
  const t0 = walkLog.frames;
  // (watched on every frame from here to the lever: when he went a step under the sill, when it began to shut)
  const watch = (i) => {
    if (goneDown < 0 && player.pos.z < SR.maxZ && player.pos.y < K.SILL - STEP) goneDown = (walkLog.frames + i - t0) * DT;
    if (closedAt < 0 && stone.state() === 'closing') closedAt = (walkLog.frames + i - t0) * DT;
  };
  leg('down through the doorway and the stair into the room', [{ x: ST.x, z: ST.z - 0.25 }, { x: mid, z: 29.5 }, { x: mid, z: 25.4 }, { x: mid, z: 23.6 }], 20, { onFrame: watch });
  // (round the great bench's west end to its near side: the spot faces it from the south)
  leg('to the great bench', [{ x: -111.2, z: 19.0 }, { x: -111.2, z: 16.4 }, { x: place.bench.x, z: place.bench.z }], 15, { onFrame: watch });
  for (const [i, t] of T.entries()) leg(`before target ${i}, on the gallery's line`, [{ x: t.x, z: K.GALLERY.line + 0.4 }], 12, { onFrame: watch });
  leg('to the forge', [{ x: -113.3, z: 21.0 }], 12, { onFrame: watch });
  leg('to the lever', [{ x: -113.3, z: 23.6 }, { x: leverSpot.x, z: leverSpot.z }], 12, { onFrame: watch });
  // ...he went down 2 s before it began to shut, and it shut behind him while he was below
  const shut = stone.state() === 'shut';
  check(sec, goneDown > 0 && closedAt > 0 && Math.abs(closedAt - goneDown - 2) < 0.05 && shut, `gone down past the threshold at ${f2(goneDown)} s, the stone began to shut at ${f2(closedAt)} s (${f2(closedAt - goneDown)} after), and was shut behind him (${stone.state()})`);
  // the lever: offered to him here (main.js's own choosing), pulled: the stone opens at once
  const offered = nearestInteractable();
  const pulled = offered === leverSpot && leverSpot.act() === true;
  stepWorld();
  check(sec, pulled && stone.state() === 'opening', `at the lever the E prompt offers ${offered?.id ?? 'nothing'}; pulled, the stone is ${stone.state()}`);
  leg('up the stair and out', [{ x: mid, z: 23.6 }, { x: mid, z: 25.4 }, { x: mid, z: 31.2 }, { x: ST.x, z: ST.z + 0.6 }, { x: ST.x, z: ST.z + 2.5 }], 25);
  leg('into the glade, away from the stone', [{ x: W.glade.x, z: W.glade.z }], 12);
  const awayFrom = waitFor(() => stone.state() === 'closing', 40);
  check(sec, awayFrom > 0, `stood ${f2(Math.hypot(player.pos.x - ST.x, player.pos.z - ST.z))} off it, the stone began to shut ${f2(awayFrom)} s later (the stone section times it)`);
  leg('back to the path', [path[1]], 12);
  leg('out along the path to its mouth', [path[0]], 30);
  let worst = Infinity;
  let worstAt = '';
  let feet = 0;
  let feetAt = '';
  let off = 0;
  let missed = [];
  for (const { what, w, there } of legs) {
    if (!(w.arrived && there < 0.3)) missed.push(`${what} (${f2(there)} short)`);
    if (w.tight < worst) {
      worst = w.tight;
      worstAt = `${what} ${w.tightAt}`;
    }
    if (w.feet > feet) {
      feet = w.feet;
      feetAt = `${what} ${w.feetAt}`;
    }
    off += w.off;
  }
  check(sec, missed.length === 0, `${legs.length} legs walked (${(walkLog.frames * DT).toFixed(1)} s)${missed.length ? `: did not get ${missed.join('; ')}` : ': every one arrived'}`);
  check(sec, worst > -0.02 && feet < 0.01 && off === 0, `never nearer anything solid than ${f3(worst)} beyond his girth (${worstAt}); his feet within ${f3(feet)} of the floor (${feetAt || 'everywhere'}); ${off} frames off the walkable land`);
  check(sec, walkLog.step <= STEP, `the largest step in one frame ${f3(walkLog.step)} (STEP ${STEP}; ${walkLog.stepAt})`);

  // held
  settle();
  const held = [];
  const holds = (what, ok, end) => held.push({ what, ok, end });
  const out = (p) => !below(p.x, p.y, p.z) && !inRect(K.DOOR, p.x, p.z);
  {
    const e = walkInto({ x: ST.x, z: ST.z + 1.2 }, { x: ST.x, z: ST.z - 4 });
    holds('into the shut stone from the glade', e.z > K.DOOR.maxZ + RADIUS - 0.03 && out(e), e);
  }
  for (const x of [O.minX + 1.1, O.maxX - 1.1]) {
    const e = walkInto({ x, z: ST.z + 1.2 }, { x, z: ST.z - 5 });
    holds(`into the outcrop's face at x ${f2(x)}`, e.z > O.maxZ + RADIUS - 0.03 && out(e), e);
  }
  for (const x of [O.minX - 1.5, (R.minX + O.minX) / 2 - 0.5, O.maxX + 1.5, -104]) {
    const e = walkInto({ x, z: ST.z + 1.5 }, { x, z: 20 });
    holds(`into the thicket at x ${f2(x)}`, e.z > W.glade.z - W.glade.hz - 0.05 && out(e), e);
  }
  // in the room, at its lining
  const rc = { x: (R.minX + R.maxX) / 2, z: 16 };
  for (const [what, to, ok] of [
    ['west', { x: R.minX - 4, z: 16 }, (e) => e.x > R.minX + RADIUS - 0.03],
    ['east', { x: R.maxX + 4, z: 16 }, (e) => e.x < R.maxX - RADIUS + 0.03],
    ['south', { x: -108, z: R.minZ - 4 }, (e) => e.z > R.minZ + RADIUS - 0.03],
    ['north, beside the doorway', { x: -106, z: R.maxZ + 4 }, (e) => e.z < R.maxZ - RADIUS + 0.03],
  ]) {
    const from = what === 'south' ? { x: -108, z: 11 } : what.startsWith('north') ? { x: -106, z: 20 } : rc;
    const e = walkInto(from, to, 6);
    holds(`at the room's ${what} wall`, ok(e) && inRect(R, e.x, e.z) && Math.abs(e.y - K.FLOOR) < 1e-6, e);
  }
  // in the passage, at its walls (each length — and at 25.4, under the earth short of the outcrop, where its
  // own walls are all that hold him: further up the outcrop's rects stand at their faces too), and at the shut
  // stone from within
  for (const z of [25.4, 25.8, 27.6, 30.2]) {
    for (const s of [-1, 1]) {
      const e = walkInto({ x: mid, z, y: rampAt(z) + 0.1 }, { x: mid + s * 4, z }, 3);
      holds(`at the passage's ${s < 0 ? 'west' : 'east'} wall at z ${z}`, e.x > SR.minX + RADIUS - 0.03 && e.x < SR.maxX - RADIUS + 0.03 && Math.abs(e.y - insides.groundAt(e.x, e.z, e.y + 0.5)) < 1e-6, e);
    }
  }
  {
    const e = walkInto({ x: ST.x, z: 30.6, y: rampAt(30.6) + 0.1 }, { x: ST.x, z: ST.z + 4 }, 4);
    holds('into the shut stone from within', e.z < K.DOOR.minZ - RADIUS + 0.03 && below(e.x, e.y + 0.1, e.z), e);
  }
  // the ring by itself (F12's own: the realm's bound taken off, a man set down on the thicket between the edge
  // and the ring — nowhere he can be in the game — walks for the room: the ring holds him)
  player.bound = { x: 0, z: 0, r: 1e5 };
  // (its stones r 0.5 every 0.8: a man can come into the notch between two, to sqrt(0.85² − 0.4²) of its line)
  const notch = Math.sqrt((0.5 + RADIUS) ** 2 - 0.4 ** 2) - 0.03;
  for (const [what, from, to, ok] of [
    ['over the room from the north', { x: -106, z: 29.4 }, { x: -106, z: 15 }, (e) => e.z > R.maxZ + R.wall + 0.8 + notch],
    ['over the room from the west', { x: -121.5, z: 15 }, { x: -108, z: 15 }, (e) => e.x < R.minX - R.wall - 0.8 - notch],
    ['over the room from the south', { x: -109, z: 2.5 }, { x: -109, z: 15 }, (e) => e.z < R.minZ - R.wall - 0.8 - notch],
    ['over the room from the east', { x: -97.5, z: 15 }, { x: -110, z: 15 }, (e) => e.x > R.maxX + R.wall + 0.8 + notch],
  ]) {
    const e = walkInto({ ...from, y: landHeight(from.x, from.z) }, to, 6);
    holds(`the ring, ${what}`, ok(e), e);
  }
  player.bound = REALM_BOUND;
  const bad = held.filter((h) => !h.ok);
  check(sec, bad.length === 0, `held: ${held.length} walks into the stone (both sides), the outcrop, the thicket, the lining, the passage's walls and the ring${bad.length ? ` — NOT held ${bad.map((h) => `${h.what}: ended (${f2(h.end.x)}, ${f2(h.end.y)}, ${f2(h.end.z)})`).join('; ')}` : ', every one held'}`);

  // the way out (F9's walk home): a flood over the floors from the room's middle, stepping no higher than STEP
  // between cells, through the colliders as they stand — with the stone open, out to the glade; shut, nowhere
  const flood = () => {
    const x0 = -121;
    const z0 = 3;
    const N = 0.25;
    const nx = Math.round((-98 - x0) / N);
    const nz = Math.round((50 - z0) / N);
    const cols = nearCols();
    const g = new Float64Array(nx * nz);
    const open = new Uint8Array(nx * nz);
    for (let i = 0; i < nx; i++)
      for (let j = 0; j < nz; j++) {
        const x = x0 + (i + 0.5) * N;
        const z = z0 + (j + 0.5) * N;
        const k = i * nz + j;
        g[k] = insides.groundAt(x, z);
        open[k] = !REALM_BOUND.clamp({ x, z }) && !solidAt(cols, x, z, RADIUS, g[k]) ? 1 : 0;
      }
    const cell = (x, z) => Math.floor((x - x0) / N) * nz + Math.floor((z - z0) / N);
    const seen = new Uint8Array(nx * nz);
    const start = cell(-109.8, 15.6);
    const q = [start];
    seen[start] = 1;
    while (q.length) {
      const k = q.pop();
      const i = Math.floor(k / nz);
      const j = k % nz;
      for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const a = i + di;
        const b = j + dj;
        if (a < 0 || b < 0 || a >= nx || b >= nz) continue;
        const n = a * nz + b;
        if (seen[n] || !open[n] || Math.abs(g[n] - g[k]) > STEP) continue;
        seen[n] = 1;
        q.push(n);
      }
    }
    return { out: !!seen[cell(W.glade.x, W.glade.z)], reached: seen.reduce((s, v) => s + v, 0) };
  };
  const shutWay = flood();
  stone.open(player);
  const far = { pos: { x: -109.8, y: K.FLOOR, z: 15.6 } };
  waitFor(() => stone.state() === 'open', 4);
  const openWay = flood();
  for (let i = 0; i < 10; i++) place.update(DT, far);
  check(sec, openWay.out && !shutWay.out, `the way out: with the stone open the room's floor leads to the glade (${openWay.reached} cells); shut, it does not (${shutWay.reached} cells, all below)`);
  // ...and the walk home from here is main.js's fade, whatever the stone (the far-off rule: more than 72 out)
  const fade = /Math\.hypot\(player\.pos\.x, player\.pos\.z\) > 72/.test(MAIN);
  const nearest = Math.min(...[[R.minX, R.maxZ], [R.maxX, R.maxZ], [SR.maxX, SR.maxZ], [W.glade.x + W.glade.hx, W.glade.z - W.glade.hz]].map(([x, z]) => Math.hypot(x, z)));
  check(sec, fade && nearest > 72, `the walk home from the workshop is main.js's fade: every part of it more than 72 from the village's middle (the nearest ${f2(nearest)}), and main.js hurries a spent man home from there`);
  settle();
}

// ==================== 5. THE STONE ====================
if (wanted('stone')) {
  const sec = 'stone';
  settle();
  const at = stone.knockAt;
  const man = (x, z, y) => ({ pos: { x, y: y ?? insides.groundAt(x, z), z } });
  const outside = man(at.x, at.z);
  const run = (who, seconds, each) => {
    for (let i = 0; i < Math.round(seconds / DT); i++) {
      place.update(DT, who);
      each?.(i);
    }
  };
  const box = swing.shutBox;
  const home = { minX: K.DOOR.minX, maxX: K.DOOR.maxX, minZ: K.DOOR.minZ, maxZ: K.DOOR.maxZ };
  const boxHome = () => box.minX === home.minX && box.maxX === home.maxX && box.minZ === home.minZ && box.maxZ === home.maxZ;
  const sightIn = () => insides.boxes.includes(swing.sightBox);
  // at load: shut, its box across the doorway and in the eye's guard, its E off
  check(sec, stone.state() === 'shut' && boxHome() && world.colliders.includes(box) && sightIn() && stoneSpot.off === true, `at load: ${stone.state()}, its box across the doorway, in the eye's guard, its E off`);
  // E: only for a man the glue has turned it on for, only before its face, only while it is shut
  run(outside, 0.1);
  stoneSpot.off = false; // (the glue: he has been shown it)
  const offered = (who, spot = stoneSpot) => {
    player.respawn(who.pos.x, who.pos.z, who.pos.y);
    place.update(DT, player);
    return nearestInteractable() === spot;
  };
  const before = offered(outside);
  const behind = offered(man(ST.x, SR.maxZ - 0.4, rampAt(SR.maxZ - 0.4)));
  stoneSpot.off = true;
  const notShown = offered(outside);
  stoneSpot.off = false;
  check(sec, before && !behind && !notShown, `its E: offered before its face to a man shown it (${before}); not from behind it (${behind}); not to a man not shown it (${notShown})`);
  // opening: 2.6 s, in jerks, shaking, dust at its jambs, the grind as it goes and the thud as it is down
  heard.length = 0;
  dusts.length = 0;
  stone.open(outside);
  const ys = [];
  const xs = [];
  let parkedAt = -1;
  let sightOut = -1;
  const g = K.meshes.stone;
  run(outside, 3, (i) => {
    ys.push(g.position.y);
    xs.push(g.position.x - ST.x);
    if (parkedAt < 0 && box.minX > 1e4) parkedAt = (i + 1) * DT;
    if (sightOut < 0 && !sightIn()) sightOut = (i + 1) * DT;
  });
  const openOff = stoneSpot.off;
  const k90 = (() => {
    for (let k = 0; k <= 1; k += 1 / 2600) if (jerky(k) >= 0.9) return k * 2.6;
    return NaN;
  })();
  const speeds = ys.slice(1, 156).map((y, i) => Math.abs(y - ys[i]));
  const mean = speeds.reduce((s, v) => s + v, 0) / speeds.length;
  let catches = 0;
  for (let i = 1; i < speeds.length - 1; i++) if (speeds[i] < mean * 0.15 && speeds[i - 1] >= mean * 0.15) catches++;
  const shook = xs.slice(0, 150).some((x) => Math.abs(x) > 0.002);
  const down = Math.abs(g.position.y - (K.SILL - K.SINK)) < 1e-9 && Math.abs(g.position.x - ST.x) < 1e-9;
  const grind = heard.filter((h) => h[0] === 'grind');
  const thud = heard.filter((h) => h[0] === 'thud');
  const atJambs = dusts.every(([x, y, z]) => Math.abs(Math.abs(x - ST.x) - (ST.width / 2 - 0.1)) < 1e-9 && y === K.SILL && Math.abs(z - (ST.z + 0.08)) < 1e-9);
  check(sec, stone.state() === 'open' && down && catches >= 4 && shook, `opened: ${stone.state()}, sunk ${f2(K.SINK)} into the ground (down it is not seen: the land section); in jerks (${catches} catches), shaking as it went`);
  check(sec, Math.abs(parkedAt - k90) < 0.03 && Math.abs(sightOut - parkedAt) < 1e-9 && !world.colliders.includes(null), `its box parked at ${f2(parkedAt)} s (90% down: ${f2(k90)} s) and out of the eye's guard with it`);
  check(sec, grind.length === 1 && grind[0][2] === 2.6 && thud.length === 1 && dusts.length >= 4 && atJambs, `heard: the grind (${grind.map((h) => `${f2(h[1])}, ${h[2]} s`).join()}), the thud (${thud.map((h) => f2(h[1])).join()}); ${dusts.length} puffs of dust, at its jambs`);
  check(sec, openOff === true, `open, its E is off (${openOff})`);
  // never shut on a man: refused with him in the doorway; closing, it gives way to a man who steps in
  const inDoor = man(ST.x + 0.3, (K.DOOR.minZ + K.DOOR.maxZ) / 2, K.SILL);
  const refused = stone.close(inDoor);
  run(inDoor, 1);
  const still = stone.state();
  const begun = stone.close(outside);
  run(outside, 0.8);
  const midWay = stone.state();
  run(inDoor, 0.2);
  const gave = stone.state();
  run(inDoor, 30);
  const stayed = stone.state();
  check(sec, refused === 'in-the-way' && still === 'open' && begun === true && midWay === 'closing' && gave === 'opening' && stayed === 'open',
    `never shut on a man: a close with him in the doorway ${refused} (${still}); begun with him out of it (${midWay}), it gave way when he stepped in (${gave}), and stood open while he stood there (${stayed} after 30 s)`);
  // the rider's bar, as at Dame Idonea's door and Lady Basilia's gate: on horseback (or with the plough in his
  // hands) the open doorway is held — by a box with no height, for the horse's circles and the plough's ask with
  // none (player.js) — and on foot again the way is open. (Without it a rider rode in through the open stone, his
  // head through the rock of its lintel, and down the stair into the room.)
  settle();
  stone.open(outside);
  run(outside, 3);
  {
    const mid = { x: (K.DOOR.minX + K.DOOR.maxX) / 2, z: (K.DOOR.minZ + K.DOOR.maxZ) / 2 };
    const toHer = () => solidAt(world.colliders.filter((c) => c.y0 === undefined), mid.x, mid.z, 0.29); // (her circles: r 0.29 to 0.3)
    const was = { riding: player.riding, haul: player.haul };
    player.respawn(at.x, at.z + 0.6);
    Object.assign(player, { riding: null, haul: null });
    run(player, 0.1);
    const onFoot = stone.state() === 'open' && !swing.barred() && !toHer();
    player.riding = { rider: player }; // (in the saddle, as glue.node.mjs puts him there at Lady Basilia's gate)
    run(player, 0.1);
    const riding = swing.barred() && toHer() && boxHome();
    player.riding = null;
    player.haul = { probes: [], place() {} };
    run(player, 0.1);
    const hauling = swing.barred() && toHer();
    player.haul = null;
    run(player, 0.1);
    const again = stone.state() === 'open' && !swing.barred() && !toHer();
    Object.assign(player, was);
    check(sec, onFoot && riding && hauling && again, `the rider's bar: open, its doorway clear to a man on foot (${onFoot}); on horseback held by a box with no height (${riding}); with the plough in his hands, too (${hauling}); on foot again, open (${again})`);
  }
  // ...and the rules: shut 2 s after a man who came in has gone down; 25 s after he has gone more than 6 off;
  // and never while he stays near
  settle();
  stone.open(outside);
  run(outside, 3);
  let downAt = -1;
  let closeAt = -1;
  const stair = (t) => {
    // down the middle of the stair at a walk, his feet on the ramp
    const z = Math.max(SR.minZ + 0.2, ST.z - 0.3 - t * 2.2);
    return man(ST.x, z, z > SR.maxZ ? terrainHeight(ST.x, z) : rampAt(z));
  };
  for (let i = 0; i < 600 && closeAt < 0; i++) {
    const who = stair(i * DT);
    place.update(DT, who);
    if (downAt < 0 && who.pos.y < K.SILL - STEP && who.pos.z < SR.maxZ) downAt = i * DT;
    if (closeAt < 0 && stone.state() === 'closing') closeAt = i * DT;
  }
  check(sec, downAt > 0 && Math.abs(closeAt - downAt - 2) < 0.05, `he came in and went down: his feet a step under the sill at ${f2(downAt)} s, the stone began to shut at ${f2(closeAt)} s (${f2(closeAt - downAt)} after; 2)`);
  // ...and the same 2 s wherever below he goes on to: run (or walked) from the stone down the stair and on about the
  // room — straight at the great bench (it stops him at its north side), round its west end to its spot, to the
  // lever. (The rule once counted only the stair's line: a man who went on to the bench or the lever left it in
  // under 2 s, and the stone stood open ~25 s more.) The lines are ones the real man was seen to walk and run on.
  {
    const foot = [ST.x, SR.minZ + 0.15];
    const errands = [
      ['straight at the great bench', [[ST.x, SR.minZ + 0.4], [place.bench.x, 18.8]]],
      ['round its west end to its spot', [foot, [-110.9, 18.0], [-110.3, 16.3], [place.bench.x, place.bench.z]]],
      ['to the lever', [foot, [leverSpot.x, leverSpot.z]]],
    ];
    const told = [];
    let late = 0;
    for (const [what, points] of errands) {
      for (const [gait, pace] of [['walked', CONFIG.player.walkSpeed], ['run', CONFIG.player.walkSpeed * CONFIG.player.sprintMult]]) {
        settle();
        stone.open(outside);
        run(outside, 3);
        const path = [[at.x, at.z], [ST.x, SR.maxZ + 0.2], ...points]; // (in at the doorway's middle)
        const who = man(at.x, at.z);
        let leg = 1;
        let down = -1;
        let shut = -1;
        for (let i = 0; i < 40 / DT && shut < 0; i++) {
          let step = pace * DT;
          while (step > 0 && leg < path.length) {
            const [tx, tz] = path[leg];
            const d = Math.hypot(tx - who.pos.x, tz - who.pos.z);
            const go = Math.min(step, d);
            if (d > 0) {
              who.pos.x += ((tx - who.pos.x) / d) * go;
              who.pos.z += ((tz - who.pos.z) / d) * go;
            }
            step -= go;
            if (go === d) leg++;
          }
          who.pos.y = who.pos.z > SR.maxZ ? terrainHeight(who.pos.x, who.pos.z) : rampAt(who.pos.z); // (his feet on the floor: the land, the ramp, the room's)
          place.update(DT, who);
          if (down < 0 && who.pos.y < K.SILL - STEP && who.pos.z < SR.maxZ) down = i * DT;
          if (shut < 0 && stone.state() === 'closing') shut = i * DT;
        }
        const after = down >= 0 && shut >= 0 ? shut - down : NaN;
        if (!(Math.abs(after - 2) < 0.05)) late++;
        told.push(`${what}, ${gait} ${f2(after)}`);
      }
    }
    check(sec, late === 0, `gone down and on about the room, the stone began to shut 2 s after his feet were a step under the sill: ${told.join('; ')} s after (2)`);
  }
  settle();
  stone.open(outside);
  run(outside, 3);
  const off = man(W.glade.x, W.glade.z);
  let awayAt = -1;
  for (let i = 0; i < 40 * 60 && awayAt < 0; i++) {
    place.update(DT, off);
    if (stone.state() === 'closing') awayAt = i * DT;
  }
  check(sec, Math.abs(awayAt - 25) < 0.05, `left open with him ${f2(Math.hypot(off.pos.x - ST.x, off.pos.z - ST.z))} off, it began to shut ${f2(awayAt)} s later (25)`);
  settle();
  stone.open(outside);
  run(outside, 3);
  const nearMan = man(ST.x + 3, ST.z + 4.5);
  run(nearMan, 60);
  check(sec, stone.state() === 'open', `with him ${f2(Math.hypot(nearMan.pos.x - ST.x, nearMan.pos.z - ST.z))} off for a minute it stood open (${stone.state()})`);
  settle();
  // the lever: in the room, room-gated (offered only in the room, as main.js chooses), pulled: open at once
  {
    const lever = K.meshes.lever;
    const there = man(leverSpot.x, leverSpot.z, K.FLOOR);
    const atLever = offered(there, leverSpot);
    const stairFoot = offered(man(SR.minX + 0.3, R.maxZ + 0.35, K.FLOOR), leverSpot); // (in the passage, within its reach through the corner)
    const up = lever.rotation.x;
    const pulled = leverSpot.act();
    let low = up;
    run(there, 0.4, () => (low = Math.min(low, lever.rotation.x)));
    const opening = stone.state();
    const again = leverSpot.act();
    const offWhile = leverSpot.off;
    run(there, 2.2);
    const back = Math.abs(lever.rotation.x - up) < 1e-9;
    check(sec, atLever && !stairFoot && pulled === true && opening === 'opening' && low < up - 1 && again === false && offWhile === true && back,
      `the lever: offered at it in the room (${atLever}), not from the stair's foot beside it (${stairFoot}); pulled (${pulled}): the stone ${opening}, the lever down ${f2(up - low)} rad and back up; not again while it opens (${again})`);
  }
  // he came from within: the 2-s rule is not his (the stone stays open while he is about it), the 25-s one is
  {
    run(man(ST.x, 27, rampAt(27)), 3);
    const stays = stone.state();
    let t = -1;
    const deep = man(-109.8, 15.6, K.FLOOR);
    for (let i = 0; i < 40 * 60 && t < 0; i++) {
      place.update(DT, deep);
      if (stone.state() === 'closing') t = i * DT;
    }
    check(sec, stays === 'open' && Math.abs(t - 25) < 0.05, `opened from within: he stood on the stair below it and it stood open (${stays}); gone back into the room, it shut ${f2(t)} s later`);
  }
  settle();
  // update() takes the player, anything with pos, or a bare position; and nothing at all keeps the last man
  {
    const bare = { x: W.glade.x + 200, y: 0, z: W.glade.z };
    place.update(DT, bare);
    const hidden = !K.meshes.outcrop.visible;
    place.update(DT, undefined);
    const still = !K.meshes.outcrop.visible;
    place.update(DT, man(W.glade.x, W.glade.z));
    check(sec, hidden && still && K.meshes.outcrop.visible, `update() takes a bare position (${hidden}), keeps the last man with none given (${still})`);
  }
  stoneSpot.off = true;
}

// ==================== 6. THE EYE ====================
if (wanted('eye')) {
  const sec = 'eye';
  settle();
  // following him: walked in from the glade to the stone, down, about the room and back up, the eye behind him
  eye = freshEye();
  const at = stone.knockAt;
  const mid = (SR.minX + SR.maxX) / 2;
  player.respawn(W.glade.x, W.glade.z);
  orbit.setView(0, 0.35, 7);
  orbit.snap();
  const crowdedWhere = [];
  const onWalk = () => {
    if (orbit.crowded()) {
      const atStone = stone.state() === 'shut' && Math.hypot(player.pos.x - ST.x, player.pos.z - (K.DOOR.minZ + K.DOOR.maxZ) / 2) < 1.6;
      if (!atStone) crowdedWhere.push(where());
    }
  };
  walk([{ x: at.x, z: at.z }], 12, 'following him to the stone', { onFrame: onWalk });
  stone.open(player);
  waitFor(() => stone.state() === 'open', 4);
  walk([{ x: ST.x, z: ST.z - 0.25 }, { x: mid, z: 29.5 }, { x: mid, z: 25.4 }, { x: mid, z: 23.6 }, { x: -111.2, z: 19.5 }, { x: -109, z: 12 }, { x: -105, z: 15 }], 30, 'following him down and about the room', { onFrame: onWalk });
  walk([{ x: -111.2, z: 16 }, { x: -111.2, z: 19.5 }, { x: -113.3, z: 23.6 }, { x: leverSpot.x, z: leverSpot.z }], 14, 'following him to the lever', { onFrame: onWalk });
  if (stone.state() === 'shut') leverSpot.act();
  walk([{ x: mid, z: 23.6 }, { x: mid, z: 30.8 }], 12, 'following him up to the shut stone', { onFrame: onWalk });
  const moving = eye;
  eye = freshEye(); // (from here the eye at rest)
  // ...his back to the shut stone (the eye between him and it): crowded there, and only there
  settle();
  player.respawn(ST.x, 31.35, rampAt(31.35) + 0.1);
  orbit.setView(0, 0.2, 7);
  orbit.snap();
  let backToStone = 0;
  for (let i = 0; i < 90; i++) {
    stepWorld();
    if (i < 30) continue; // (settling)
    lookAtEye('his back to the shut stone, within', eyeDrawn());
    if (orbit.crowded()) backToStone++;
  }
  check(sec, crowdedWhere.length === 0 && backToStone === 60, `following him (the eye behind him) from the glade to the stone, down, about the room and back up: crowded ${crowdedWhere.length ? `away from the shut stone at ${crowdedWhere.slice(0, 3).join('; ')}` : 'nowhere'}; with his back to the shut stone, crowded (${backToStone} of 60 frames)`);
  check(sec, moving.longest <= 30, `on the move (${moving.seen} frames) the eye passed into the rock or the walls for ${moving.passing} frames, the longest run ${moving.longest} frames (camera.js's guard eases in: told, not the place's${moving.longestAt ? `; ${moving.longestAt}` : ''}); a run of more than 30 would be a wall its guard does not see`);
  // swung all round at spots above and below, at every pitch and length
  const spots = [
    ['the glade\'s middle', { x: W.glade.x, z: W.glade.z }],
    ['before his post', { x: place.post.x - 1.15, z: place.post.z + 0.3 }],
    ['the Coronation\'s mark', place.ceremony],
    ['the stone, where a knock is made', at],
    ['the glade\'s south-west corner, by the thicket', { x: W.glade.x - W.glade.hx + 0.5, z: W.glade.z - W.glade.hz + 0.5 }],
    ['the glade\'s south-east corner, by the thicket', { x: W.glade.x + W.glade.hx - 0.5, z: W.glade.z - W.glade.hz + 0.5 }],
    ['beside the outcrop, east', { x: O.maxX + 0.6, z: O.maxZ + 0.6 }],
    ['beside the outcrop, west', { x: O.minX - 0.6, z: O.maxZ + 0.6 }],
    ['the path\'s end', { x: W.path[1][0], z: W.path[1][1] }],
    ['the room\'s middle', { x: -109.8, z: 15.6, y: K.FLOOR }],
    ['the bench', { x: place.bench.x, z: place.bench.z, y: K.FLOOR }],
    ['the gallery', { x: -112.9, z: 12, y: K.FLOOR }],
    ['by the forge', { x: -113.3, z: 21, y: K.FLOOR }],
    ['the stair\'s foot', { x: mid, z: 25.6, y: rampAt(25.6) }],
    ['the stair\'s middle', { x: mid, z: 27.6, y: rampAt(27.6) }],
    ['the stair\'s head', { x: mid, z: 30.4, y: rampAt(30.4) }],
    // ...his back to the room's walls and its corners, a pace off them (the racks, the forge, the drawings)
    ['by the west wall, the parts shelf', { x: R.minX + 0.75, z: 16, y: K.FLOOR }],
    ['by the west wall, the tools', { x: R.minX + 0.75, z: 11.5, y: K.FLOOR }],
    ['by the east wall, the quarrels', { x: R.maxX - 0.75, z: 16, y: K.FLOOR }],
    ['by the east wall, north', { x: R.maxX - 0.75, z: 23.6, y: K.FLOOR }],
    ['by the north wall, beside the lever', { x: -115.6, z: R.maxZ - 0.75, y: K.FLOOR }],
    ['by the north wall, east of the stair', { x: -108, z: R.maxZ - 0.75, y: K.FLOOR }],
    ['by the south wall, behind the targets', { x: -106.5, z: R.minZ + 0.75, y: K.FLOOR }],
    ['the room\'s south-west corner', { x: R.minX + 0.75, z: R.minZ + 2.2, y: K.FLOOR }],
    ['the room\'s north-east corner', { x: R.maxX - 0.75, z: R.maxZ - 0.75, y: K.FLOOR }],
    // ...and before the outcrop's face, its far ends
    ['before the face, east', { x: O.maxX - 0.5, z: ST.z + 0.8 }],
    ['before the face, west', { x: O.minX + 0.5, z: ST.z + 0.8 }],
  ];
  let views = 0;
  const inRoom = [];
  for (const open of [false, true]) {
    settle();
    if (open) {
      stone.open({ pos: { x: at.x, y: 0, z: at.z } });
      for (let i = 0; i < 200; i++) place.update(DT, { pos: { x: at.x, y: terrainHeight(at.x, at.z), z: at.z } });
    }
    for (const [what, p] of [...spots, ...(open ? [['the open doorway', { x: ST.x, z: (K.DOOR.minZ + K.DOOR.maxZ) / 2, y: K.SILL }]] : [])]) {
      const y = p.y ?? insides.groundAt(p.x, p.z);
      player.respawn(p.x, p.z, y + 0.1);
      for (let a = 0; a < 12; a++)
        for (const pitch of [-0.08, 0.2, 0.5, 0.8, 1.2])
          for (const dist of [3, 6.5, 10]) {
            orbit.setView((a / 12) * Math.PI * 2, pitch, dist);
            orbit.snap();
            for (let i = 0; i < 60; i++) {
              orbit.update(DT, player.pos);
              if (i % 10 === 0) place.update(DT, player);
            }
            lookAtEye(`${what}${open ? ' (open)' : ''}, yaw ${f2((a / 12) * Math.PI * 2)} pitch ${pitch} dist ${dist}`, eyeDrawn());
            views++;
            const room = insides.roomAt(player.pos.x, player.pos.y, player.pos.z);
            if (room && cam.position.y > room.ceilY + 0.01) inRoom.push(`${what}: eye ${f2(cam.position.y)} over ${room.id}'s ${f2(room.ceilY)}`);
          }
    }
  }
  settle();
  check(sec, !eye.insideCount, `never inside anything drawn (the stone, the rock, the walls, the roofs, the earth): ${eye.seen} looks${eye.insideCount ? `; ${eye.insideCount} inside: ${eye.inside.join('; ')}` : ''}`);
  check(sec, eye.low > 0.1, `out of doors the eye never nearer the land as drawn than ${f2(eye.low)} (${eye.lowAt})`);
  check(sec, !eye.throughCount, `never through the shut stone into the passage from out of doors${eye.throughCount ? `: ${eye.throughCount} times: ${eye.through.join('; ')}` : ''}`);
  check(sec, eye.crowdedBare.length === 0, `crowded ${eye.crowded} times, every one with something drawn right behind him${eye.crowdedBare.length ? ` — but not at ${eye.crowdedBare.slice(0, 3).join('; ')}` : ` (${[...eye.crowdedAt].slice(0, 6).join('; ')})`}`);
  check(sec, inRoom.length === 0, `boxed in under each room's ceiling: ${views} views swung all round ${spots.length + 1} spots${inRoom.length ? `; over it: ${inRoom.slice(0, 3).join('; ')}` : ''}`);
  note(sec, `in foliage (the thicket's bushes, the wood's trees) ${eye.foliage + moving.foliage} times, as the eye goes into any tree's${eye.foliageAt || moving.foliageAt ? `: ${eye.foliageAt || moving.foliageAt}` : ''}`);
  // F9: in the room, the orbit 3.0 under its ceiling at three yaws
  {
    const p = { x: -109.8, z: 15.6 };
    player.respawn(p.x, p.z, K.FLOOR + 0.1);
    const got = [];
    for (const yaw of [0.4, 2.5, 4.4]) {
      orbit.setView(yaw, 0.35, 10);
      orbit.snap();
      for (let i = 0; i < 150; i++) {
        orbit.update(DT, player.pos);
        place.update(DT, player);
      }
      const e = cam.position;
      got.push({ d: Math.hypot(e.x - p.x, e.y - (K.FLOOR + 1.4), e.z - p.z), y: e.y });
    }
    const ws = insides.rooms.find((r) => r.id === 'workshop');
    check(sec, !!ws && got.every((g) => Math.abs(g.d - 3) < 0.05 && g.y <= ws.ceilY + 1e-6), `in the room the orbit is ${got.map((g) => f2(g.d)).join(' / ')} at three yaws (F9: 3.0), the eye under its ceiling (${got.map((g) => f2(g.y)).join(' ')} ≤ ${f2(ws?.ceilY)})`);
    // on the stair, for the record (F9 measured 2.2 / 0.625 / 1.854 in its 1.6-wide way)
    const stairs = [];
    for (const z of [25.8, 27.6, 30.4]) {
      player.respawn(mid, z, rampAt(z) + 0.1);
      const ds = [];
      for (const yaw of [0, Math.PI / 2, Math.PI]) {
        orbit.setView(yaw, 0.35, 10);
        orbit.snap();
        for (let i = 0; i < 150; i++) {
          orbit.update(DT, player.pos);
          place.update(DT, player);
        }
        ds.push(Math.hypot(cam.position.x - mid, cam.position.y - (player.pos.y + 1.4), cam.position.z - z));
      }
      stairs.push(`z ${z}: ${ds.map(f2).join(' / ')}`);
    }
    note(sec, `on the stair the orbit (up it / side-on / down it): ${stairs.join('; ')}`);
  }
  // From one of the eye's rooms straight into the next, on the stair (the room, the stair, its middle and its head:
  // four rooms, each with a ceiling of its own): camera.js eases the eye from the box of the room his feet left to
  // the box of the one they are in, never jumps. A man walked and run (config.js's paces) down from the doorway into
  // the room and back up, his feet on the floors, the eye behind him at the usual view (6 off, pitch 0.38) and
  // swung 0.3 and 0.6 to either side: the most it moves in a frame at each change of room and in the ease after
  // it. (A box changed at once moved it as much as 3.8 in the one frame.)
  {
    const EASE = 0.35; // (camera.js's ease from room to room, in seconds)
    const routes = [
      ['down', { x: mid, z: SR.maxZ + 0.15 }, { x: mid, z: 21.5 }, 0],
      ['up', { x: mid, z: 21.5 }, { x: mid, z: SR.maxZ - 0.05 }, Math.PI],
    ];
    let worst = 0;
    let worstAt = '';
    let elsewhere = 0;
    let elsewhereAt = '';
    let changes = 0;
    const told = [];
    for (const [way, from, to, behind] of routes) {
      for (const [gait, pace] of [['walked', CONFIG.player.walkSpeed], ['run', CONFIG.player.walkSpeed * CONFIG.player.sprintMult]]) {
        let most = 0;
        for (const turn of [0, 0.3, -0.3, 0.6, -0.6]) {
          settle();
          stone.open(way === 'down' ? { pos: { x: at.x, y: terrainHeight(at.x, at.z), z: at.z } } : { pos: { x: from.x, y: K.FLOOR, z: from.z } });
          const p = { x: from.x, y: insides.groundAt(from.x, from.z, way === 'down' ? K.SILL + 0.5 : K.FLOOR + 0.5), z: from.z };
          for (let i = 0; i < 200; i++) place.update(DT, { pos: p }); // (open)
          orbit.setView(behind + turn, 0.38, 6);
          orbit.snap();
          for (let i = 0; i < 90; i++) orbit.update(DT, p); // (settled behind him, standing)
          const prev = cam.position.clone();
          let roomWas = insides.roomAt(p.x, p.y, p.z);
          let since = Infinity; // seconds since his room last changed
          let change = '';
          const len = Math.hypot(to.x - from.x, to.z - from.z);
          for (let f = 1; f * DT * pace < len + pace * 0.5; f++) {
            const k = Math.min(1, (f * DT * pace) / len);
            p.x = from.x + (to.x - from.x) * k;
            p.z = from.z + (to.z - from.z) * k;
            p.y = insides.groundAt(p.x, p.z, p.y + 0.5);
            place.update(DT, { pos: p });
            orbit.update(DT, p);
            const moved = cam.position.distanceTo(prev);
            prev.copy(cam.position);
            const room = insides.roomAt(p.x, p.y, p.z);
            since += DT;
            if (room && roomWas && room !== roomWas) {
              since = 0;
              changes++;
              change = `${roomWas.id} into ${room.id}`;
            }
            if (since <= EASE + 1e-9) {
              most = Math.max(most, moved);
              if (moved > worst) {
                worst = moved;
                worstAt = `${way} ${gait}, swung ${turn}: ${change}, ${f2(since)} s after`;
              }
            } else if (moved > elsewhere) {
              elsewhere = moved;
              elsewhereAt = `${way} ${gait}, swung ${turn}, his feet at z ${f2(p.z)} in ${room?.id ?? 'no room'}`;
            }
            if (room) roomWas = room;
          }
        }
        told.push(`${way}, ${gait} ${f2(most)}`);
      }
    }
    settle();
    check(sec, changes >= 60 && worst <= 0.7, `on the stair, from room to room: the eye moved at most ${told.join('; ')} in a frame at a change of room or in the ${EASE} s after (${changes} changes; ≤ 0.7; the most ${worstAt})`);
    note(sec, `(elsewhere on those ways the eye moved at most ${f2(elsewhere)} in a frame: ${elsewhereAt})`);
  }
  // F12: a man with his back to the patch, the eye at its lowest and longest over it: never under the glade
  {
    let low = Infinity;
    let lowAt = '';
    let over = 0;
    let n = 0;
    const d = drawnShut;
    for (let x = W.glade.x - W.glade.hx + 0.5; x <= W.glade.x + W.glade.hx - 0.5; x += 1) {
      if (x > O.minX - 0.6 && x < O.maxX + 0.6) continue; // (the outcrop)
      for (const z of [W.glade.z - W.glade.hz + 0.4, W.glade.z - W.glade.hz + 1.5]) {
        player.respawn(x, z);
        for (const yaw of [Math.PI - 0.6, Math.PI - 0.3, Math.PI, Math.PI + 0.3, Math.PI + 0.6]) {
          orbit.setView(yaw, -0.08, 10);
          orbit.snap();
          for (let i = 0; i < 60; i++) {
            orbit.update(DT, player.pos);
            place.update(DT, player);
          }
          const e = cam.position;
          const g = d.land(e.x, e.z);
          if (e.y - g < low) {
            low = e.y - g;
            lowAt = `from (${f2(x)}, ${f2(z)}) yaw ${f2(yaw)}: eye (${f2(e.x)}, ${f2(e.y)}, ${f2(e.z)})`;
          }
          if (inRect({ minX: R.minX - R.wall, maxX: R.maxX + R.wall, minZ: R.minZ - R.wall, maxZ: K.PASSAGE[0].maxZ }, e.x, e.z)) over++;
          n++;
        }
      }
    }
    check(sec, low > 0.1 && over > 0, `F12: ${n} eyes from a man with his back to the patch, pitch −0.08, orbit 10 (${over} of them over the room or the covered stair): never nearer the drawn land than ${f2(low)} (${lowAt})`);
  }
  // the showing (the glue's): Master Gervase a pace to the stone's side away from the man, the eye before the face
  // on his side — that spot and that eye clear of the rocks
  {
    const F = stone.face;
    const out = ahead(F.facing);
    const along = { x: out.z, z: -out.x };
    const side = Math.sign((at.x - F.x) * along.x + (at.z - F.z) * along.z) || 1;
    const gx = F.x + out.x * 0.9 - along.x * side * 1.3;
    const gz = F.z + out.z * 0.9 - along.z * side * 1.3;
    const gy = terrainHeight(gx, gz);
    const things = drawnShut.standing(gx, gz, 0.3, gy + 0.15, gy + 1.9).filter((n) => !/-grass/.test(n));
    const solid = solidAt(nearCols(), gx, gz, 0.3);
    const ground = insides.groundAt(at.x, at.z, F.y + 1);
    let blocked = 0;
    let lowest = Infinity;
    let samples = 0;
    for (const from of [0, 0.6, -0.6, 1.2]) {
      player.respawn(at.x, at.z);
      player.faceYaw(at.facing);
      orbit.setView(at.facing + Math.PI + from, 0.35, 7);
      orbit.snap();
      const focus = { x: F.x + out.x * 1.2, y: ground, z: F.z + out.z * 1.2 };
      orbit.glideTo(Math.atan2(out.x, out.z) - side * 0.55, 0.2, 1.2, 4.8);
      for (let i = 0; i < 150; i++) {
        orbit.update(DT, focus);
        if (i < 40) continue; // (under the fade's last moment)
        const e = cam.position;
        const h = drawnShut.hit({ x: focus.x, y: focus.y + 1.4, z: focus.z }, e);
        if (h) blocked++;
        lowest = Math.min(lowest, e.y - drawnShut.land(e.x, e.z));
        samples++;
      }
    }
    check(sec, !things.length && !solid && blocked === 0 && lowest > 0.1, `the showing: Master Gervase's place (${f2(gx)}, ${f2(gz)}) clear (${things.length ? things.slice(0, 2).join('; ') : 'nothing drawn there'}, ${solid ? 'solid' : 'no collider'}); its eye glided in from four ways: ${blocked} of ${samples} looks blocked, ${f2(lowest)} over the land at the least`);
  }
  settle();
}

// ---------- a man trained in every art, for the arts and the carries ----------
S.loadState();
const blank = JSON.parse(S.exportSave({ vow: true }));
const ALL = P.allNumbered().map((a) => a.id);
const LEVEL = 20; // (every one of the five virtues, but where a check asks for less: a King who knows every art)
function trained(keys, levels = {}) {
  const stats = Object.fromEntries(Object.keys(S.STAT_NAMES).map((k) => [k, { level: levels[k] ?? LEVEL, xp: 0 }]));
  const save = { ...structuredClone(blank), rank: 'King', stats, history: [], training: { mentor: 'gervase', since: 'x', title: 'sword', learned: Object.fromEntries(ALL.map((id) => [id, 'd'])), keys: [...keys, null, null, null, null, null, null].slice(0, 6), focus: 'staff' } };
  localStorage.setItem(SAVE_KEY, JSON.stringify(save));
  S.loadState();
  return S.getState();
}
const struck = [];
const blocked = [];
const told = []; // what an art found out or could not do, as it tells the narrator (hooks.say): [what, …]
let camYaw = 0;
const live = place.targets.map((t) => ({ ...t, alive: true, hostile: false, hit: () => true })); // (the glue's springs aside)
let alone = null;
const track = []; // where every bolt was seen in flight, and where each ended
const stones = new Map(); // the Unseen Hand's stones, which leave no trail: each followed from its second frame
const fxArts = Object.create(fx);
fxArts.trail = (x, y, z, ...a) => {
  track.push([x, y, z]);
  return fx.trail(x, y, z, ...a);
};
fxArts.smoke = (x, y, z, ...a) => {
  track.push([x, y, z, 'lob']);
  return fx.smoke(x, y, z, ...a);
};
fxArts.stone = () => {
  const o = fx.stone();
  stones.set(o, true);
  return o;
};
fxArts.release = (o) => {
  stones.delete(o);
  return fx.release(o);
};
// Where a man may stand, as the glue tells the arts — the glue's OWN line, lifted out of ascent.js's text as
// main.js's lines are above (ascent.js cannot be loaded in node either): the walkable land, a master's ground,
// and under the ground only from under it. A Shadow Step comes down nowhere else. (`from`: the man who asks,
// where he stood when he asked — the glue's line reads its `player`.)
const GLUE = readFileSync(new URL('../../src/ascent/ascent.js', import.meta.url), 'utf8').replace(/\r\n/g, '\n');
const asker = { pos: { x: 0, y: 0, z: 0 } };
const glueWalkable = lifted(`const hooks = {\n${piece(GLUE, 'walkable: (x, z) =>')}\n};`, { walkGap, masterGap, underGap, player: asker }, 'hooks.walkable');
const mayStand = (x, z, from) => {
  asker.pos.x = from.x;
  asker.pos.y = from.y;
  asker.pos.z = from.z;
  return glueWalkable(x, z) !== false;
};
// What of the world a meric may take into his body, as the glue tells the arts (ascent.js elementsNear): what the
// place offers of its own — the workshop offers nothing, not its forge — and the nearest tree a man can reach, if
// the ground at its foot, found from his own feet, is near their height.
const TREES = [...world.mapMarks.trees.filter((t) => Math.hypot(t.x, t.z) < 96), ...(world.roadside?.trees ?? []), ...(world.masterwoods?.trees ?? [])];
const elementsNear = (x, z, y, range) => {
  const out = (place.elements ?? []).filter((e) => Math.hypot(e.x - x, e.z - z) <= range + (e.r ?? 0));
  let tree = null;
  let nearest = range + 0.8;
  for (const t of TREES) {
    const d = Math.hypot(t.x - x, t.z - z);
    if (d < nearest) {
      nearest = d;
      tree = t;
    }
  }
  if (tree && Math.abs(insides.groundAt(tree.x, tree.z, y + 0.5) - y) < 2.5) out.push({ kind: 'wood', x: tree.x, z: tree.z });
  return out;
};
const arts = createArts({
  player,
  fx: fxArts,
  targets: () => (alone ? [alone] : live),
  colliders: () => solids,
  groundAt: (x, z, fromY) => insides.groundAt(x, z, fromY),
  roomAt: (x, y, z) => insides.roomAt(x, y, z), // (as the game's: a pot thrown in a room comes down in it; no Flight under a roof; a Shadow Step comes down in no room)
  camYaw: () => camYaw,
  hooks: {
    struck: (t, damage, art) => struck.push({ t, damage, art: art?.id ?? 'swing' }),
    used: () => {},
    blocked: (why, art) => blocked.push({ why, art: art?.id ?? null }),
    sound: () => {},
    shake: () => {},
    tip: () => null,
    show: () => {},
    say: (...a) => told.push(a),
    elements: elementsNear,
    walkable: (x, z) => mayStand(x, z, player.pos),
  },
});
const stepArts = (seconds, dt = DT) => {
  for (let t = 0; t < seconds - 1e-9; t += dt) {
    player.update(dt, camYaw, solids);
    arts.update(dt);
    place.update(dt, player);
    for (const [o, fresh] of stones) {
      if (fresh) stones.set(o, false);
      else track.push([o.position.x, o.position.y, o.position.z, 'stone']);
    }
  }
};
const put = (x, z, toX, toZ, y = Infinity) => {
  player.respawn(x, z, y);
  player.setEnabled(true);
  const yaw = Math.atan2(toX - x, toZ - z);
  player.faceYaw(yaw);
  camYaw = yaw - Math.PI;
};
const clean = () => {
  arts.reset();
  arts.readyAll();
  struck.length = 0;
  blocked.length = 0;
  told.length = 0;
  track.length = 0;
};

// ==================== 7. THE ARTS ====================
if (wanted('arts')) {
  const sec = 'arts';
  settle();
  chance = 31337; // (the arts' own chance, the same whichever sections ran before: a Starfall's stars, a spread)
  const inRoom = (p, pad = 0) => p.x > R.minX + pad && p.x < R.maxX - pad && p.z > R.minZ + pad && p.z < R.maxZ - pad;
  // a lane to each of the room's walls, clear of everything but the wall by a man's girth and a hand — the one
  // clear furthest out from the wall (up to 2.6), the nearest the wall's middle of those (the north wall's away
  // from the stair's mouth): what is shot or carried at the wall meets the wall, not the furniture before it
  const lanes = (() => {
    const cols = solids.filter((c) => !K.walls.includes(c));
    const free = (x, z) => !solidAt(cols, x, z, RADIUS + 0.15, K.FLOOR);
    const OUT = 2.6;
    const pick = (lo, hi, at, skip = () => false) => {
      const mid = (lo + hi) / 2;
      let best = { a: NaN, out: 0 };
      for (let a = lo + 1; a <= hi - 1 + 1e-9; a += 0.1) {
        if (skip(a)) continue;
        let out = RADIUS;
        while (out + 0.05 <= OUT + 1e-9 && free(...at(a, out + 0.05))) out += 0.05;
        if (!free(...at(a, RADIUS))) out = 0;
        if (out > best.out + 1e-9 || (Math.abs(out - best.out) < 1e-9 && Math.abs(a - mid) < Math.abs(best.a - mid))) best = { a, out };
      }
      return best;
    };
    const mouth = (x) => x > SR.minX - RADIUS - 0.5 && x < SR.maxX + RADIUS + 0.5;
    return {
      west: pick(R.minZ, R.maxZ, (a, d) => [R.minX + d, a]),
      east: pick(R.minZ, R.maxZ, (a, d) => [R.maxX - d, a]),
      south: pick(R.minX, R.maxX, (a, d) => [a, R.minZ + d]),
      north: pick(R.minX, R.maxX, (a, d) => [a, R.maxZ - d], mouth),
    };
  })();
  const shotOut = (l) => Math.min(2.5, l.out - 0.05); // (where a bolt is loosed from: as far out as the lane is clear)
  check(sec, Object.values(lanes).every((l) => Number.isFinite(l.a) && l.out >= 1.5), `the lanes to the walls, clear of all else by his girth and a hand: ${Object.entries(lanes).map(([k, l]) => `the ${k} wall's at ${k === 'west' || k === 'east' ? 'z' : 'x'} ${f2(l.a)}, clear ${f2(l.out)} out`).join('; ')}`);
  // ---------- The Five Virtues: what an art leaves on him, and where a step through shadow sets him down ----------
  const rowOf = (id, kind) => P.artById(id).does.find((q) => q.kind === kind);
  // what an art's own number comes to in his hands (arts.js damageOf: his rank's power × the power of its own virtue)
  const worth = (id, n) => n * (CONFIG.paths.rankPower[S.getState().rank] ?? 1) * S.pathPower(P.artById(id).path);
  // everything an art has left on him, in the air or on the floor — '' when there is nothing (after a reset)
  const leftOver = () => {
    const s = arts.state();
    const l = arts.lasts();
    const left = ['bolts', 'zones', 'traps', 'turrets', 'queue', 'stars', 'lingers', 'doubles'].filter((k) => s[k]).map((k) => `${s[k]} ${k}`);
    if (s.ward) left.push('a ward');
    if (s.showing) left.push(`${s.showing} in his hand`);
    for (const k of ['hush', 'shape', 'flight', 'swap', 'held']) if (l[k]) left.push(`${k} on him`);
    if (player.hushed || player.silent || player.shaped || player.kin || player.aloft || player.unseen || player.swift !== 1 || player.guard !== 0 || player.ghost || player.dropping) {
      left.push(`he is hushed ${player.hushed}, silent ${player.silent}, shaped ${player.shaped}, kin ${player.kin}, aloft ${!!player.aloft}, unseen ${player.unseen}, swift ${player.swift}, guard ${player.guard}`);
    }
    return left.join(', ');
  };
  // THE SHADOW STEP (arts.js stepThrough), from where he stood (`was`: x, y, z) the way he LOOKED (the eye's way:
  // its row is cast.straight, drawn to no target) → '' if he came down as its rule says, else what is wrong:
  //   · he stands where a man may stand — on his feet, on a floor, in nothing solid — no farther off than his
  //     reach, on the line he looked along;
  //   · begun UNDER THE OPEN SKY (on the topmost ground, in no room: the glade, its path) nothing that stands
  //     between stops him, not the outcrop, not the thicket's edge: he is still under the sky, on walkable land,
  //     in no room, and NEVER below (not in the workshop, not on the turf over it) — at the FARTHEST such spot
  //     within his reach (felt for in the art's own steps of 0.4), or where he was if there is none;
  //   · begun UNDER THE GROUND (the room, the stair, the doorway) he goes as the Storm Step goes, as far as the
  //     walls let him and no farther: his feet carried along the floor step by step (up the stair, tread by tread),
  //     stopped at the first step a wall, a riser or the shut stone stands in — where the glue says a man may stand.
  const underSky = (x, y, z) => !insides.roomAt(x, y, z) && Math.abs(insides.groundAt(x, z) - y) <= 0.05;
  const stepsOf = (reach) => Array.from({ length: Math.ceil(reach / 0.4 - 1e-6) }, (_, i) => Math.min(reach, (i + 1) * 0.4));
  const shadowStepped = (was, look, reach) => {
    const p = player.pos;
    const sx = Math.sin(look);
    const sz = Math.cos(look);
    const along = (p.x - was.x) * sx + (p.z - was.z) * sz;
    const aside = Math.abs((p.x - was.x) * sz - (p.z - was.z) * sx);
    const wrong = [];
    if (player.mode !== 'normal') wrong.push(`in mode ${player.mode}`);
    if (Math.abs(p.y - player.groundAt(p.x, p.z, p.y + 0.5)) > 1e-6) wrong.push('off the floor');
    if (solidAt(solids, p.x, p.z, RADIUS - 0.05, p.y)) wrong.push('in something solid');
    if (along < -1e-6 || along > reach + 1e-6 || aside > 1e-6) wrong.push(`${f2(along)} along the way he looked and ${f2(aside)} aside of it (his reach ${reach})`);
    if (Math.abs(Math.atan2(Math.sin(player.facing - look), Math.cos(player.facing - look))) > 1e-6) wrong.push(`turned to ${f2(player.facing)}, not the way he looked (${f2(look)})`);
    if (underSky(was.x, was.y, was.z)) {
      if (!underSky(p.x, p.y, p.z) || below(p.x, p.y, p.z) || underGap(p.x, p.z) <= 0) wrong.push(`begun under the open sky, set down ${below(p.x, p.y, p.z) ? 'below' : underGap(p.x, p.z) <= 0 ? 'over the workshop' : 'in a room or under a floor'}`);
      if (!mayStand(p.x, p.z, was) || REALM_BOUND.clamp({ x: p.x, z: p.z })) wrong.push('where no man may stand (off the walkable land)');
      let far = 0;
      for (const d of stepsOf(reach)) {
        const x = was.x + sx * d;
        const z = was.z + sz * d;
        const y = insides.groundAt(x, z); // (the topmost ground there)
        if (!solidAt(solids, x, z, 0.42, y) && mayStand(x, z, was) && !insides.roomAt(x, y, z)) far = d;
      }
      if (Math.abs(along - far) > 1e-6) wrong.push(`${f2(along)} off, not at the farthest spot a man may stand under the sky within his reach (${f2(far)} of ${reach})`);
    } else {
      let far = 0;
      let y = was.y;
      for (const d of stepsOf(reach)) {
        const x = was.x + sx * d;
        const z = was.z + sz * d;
        if (solidAt(solids, x, z, 0.42, y) || !mayStand(x, z, was)) break;
        far = d;
        y = insides.groundAt(x, z, y);
      }
      if (Math.abs(along - far) > 1e-6 || Math.abs(p.y - y) > 1e-6) wrong.push(`${f2(along)} off at ${f2(p.y)}, not as far as the way lets him go, on the floor it comes to (${f2(far)} of ${reach}, at ${f2(y)})`);
      if (underSky(p.x, p.y, p.z)) wrong.push('begun under the ground, set down under the open sky past a shut way');
    }
    return wrong.join('; ');
  };
  {
    // WHAT EACH ART DOES AT THE GALLERY'S SHIELDS — things with no mind (no XP of their own) that fight no one,
    // under the workshop's roof — by its own row (paths.js; arts.js carries it out). Every art of the five paths
    // is named below, or it STRIKES: its blow, its bolt, its burst, its stones or its vines land on the shield.
    //   REFUSED — the key does nothing, and the glue is told why (arts.js refusal): the dragic's four that want a
    //   mind to look at ('nomind'); Flight, under a roof ('roof': the rock is over him); and Absorb ('nothing')
    //   where the glue puts nothing in his reach to take in.
    const NO_MIND = new Set(['mindspeech', 'readmind', 'dominate', 'bodyswitch']);
    //   QUIET — cast, and nothing struck: what there is of it instead, a second and a half after the key ('' if it
    //   is all there). A ward strikes nothing; caltrops, a snare and a grove's roots wait for a foe (arts.js: only
    //   what fights back walks into them); the Hush, False Selves, another shape and a mending are done to HIM;
    //   and the Aura Blast fells minds, and a shield has none.
    const QUIET = {
      ward: () => (arts.state().ward && player.guard === rowOf('ward', 'ward').guard ? '' : `no ward about him (his guard ${player.guard})`),
      caltrops: () => (arts.state().zones === 1 ? '' : `${arts.state().zones} scatters of caltrops on the floor`),
      snare: () => (arts.state().traps === 1 ? '' : `${arts.state().traps} snares set`),
      hush: () => (arts.lasts().hush > 0 && player.hushed === rowOf('hush', 'hush').hear && player.silent ? '' : `he is not hushed (${f2(arts.lasts().hush)} s of it left, a foe's notice of him ${player.hushed}, silent ${player.silent})`),
      doubles: () => (arts.lasts().doubles === rowOf('doubles', 'decoy').count ? '' : `${arts.lasts().doubles} false selves walk off, not ${rowOf('doubles', 'decoy').count}`),
      aura: () => (told.some(([what, felled, stood]) => what === 'aura' && felled === 0 && stood === 0) ? '' : `it told ${JSON.stringify(told)}, not that no mind was near enough to feel it`),
      shapeshift: () => {
        const form = rowOf('shapeshift', 'shift').form; // (he looks at no creature: the row's own shape)
        return arts.lasts().shape?.kind === form && player.shaped && player.kin === form && arts.refusal(P.artById('firebolt')) === 'shape' ? '' : `he wears ${arts.lasts().shape?.kind ?? 'no shape'} (shaped ${player.shaped}, kin ${player.kin}; a spell in it: ${arts.refusal(P.artById('firebolt')) || 'not refused'})`;
      },
      mend: () => (Math.abs(player.hp - Math.min(player.maxHp, 1 + worth('mend', rowOf('mend', 'heal').amount))) < 1e-6 ? '' : `brought down to 1, he has ${f2(player.hp)} of ${player.maxHp} (the mending is worth ${f2(worth('mend', rowOf('mend', 'heal').amount))})`),
      grove: () => {
        const row = rowOf('grove', 'zone');
        return arts.state().zones === 1 && player.hp >= Math.min(player.maxHp, 1 + worth('grove', row.mend) * row.tick) - 1e-6 ? '' : `${arts.state().zones} groves about him; brought down to 1, he has ${f2(player.hp)} (a beat of it mends ${f2(worth('grove', row.mend) * row.tick)})`;
      },
    };
    //   AND THREE DONE TO HIM AND TO THE PLACE: the Shadow Step (shadowStepped, above: under the ground it goes as
    //   the Storm Step goes); Flight where there is sky (the glade: below); and Absorb where something does stand in
    //   his reach — then one of the kinds near is taken in and is part of him (its row's `held`), the same key lets
    //   it out as its row's `out` says, and he holds nothing after.
    const APART = new Set(['shadowstep', 'flight', 'absorb']);
    // Afterwards, whatever the art: no bolt hangs; he stands on the room's floor, in the room, out of every solid;
    // and after a reset nothing of it is left.
    const NEARBY = new Set(['whirl', 'rising', 'storm', 'push', 'flames', 'stormstep', 'tempest', 'shout']);
    // (stars come down where chance puts them, over a ground 9 across: one cast in eight or so has none fall
    // near the mark. Such an art is cast up to four times; it is a fault only if none of them lands)
    const CHANCY = new Set(ALL.filter((id) => P.artById(id)?.does?.some((d) => d.kind === 'rain')));
    const tried = [];
    const faults = [];
    const tries = [];
    const stepped = [];
    const taken = [];
    for (const target of [live[1], live[0]]) {
      for (const id of ALL) {
        const at = `${id} at target ${target.x}`;
        trained([id]);
        let cast = false;
        let landed = false;
        let why = null;
        let strikes = false;
        let n = 0;
        while (n < (CHANCY.has(id) ? 4 : 1) && !landed) {
          n++;
          clean();
          const d = id === 'lunge' || id === 'flash' ? 4 : NEARBY.has(id) ? 1.6 : 5.6;
          alone = target;
          put(target.x, target.z + d, target.x, target.z, K.FLOOR + 0.1);
          stepArts(0.25);
          const was = { x: player.pos.x, y: player.pos.y, z: player.pos.z };
          const look = camYaw + Math.PI;
          // what the place has to say of it: there is a roof over him (no Flight), and does anything stand in his
          // reach to take in (the workshop offers nothing; the glue's ear for a tree is asked as the glue asks it)
          if (insides.roomAt(was.x, was.y, was.z)?.id !== 'workshop') faults.push(`${at}: before it he stands in ${insides.roomAt(was.x, was.y, was.z)?.id ?? 'no room'}`);
          const near = id === 'absorb' ? elementsNear(was.x, was.z, was.y, rowOf(id, 'absorb').range).filter((e) => rowOf(id, 'absorb').elements[e.kind]) : [];
          why = NO_MIND.has(id) ? 'nomind' : id === 'flight' ? 'roof' : id === 'absorb' && !near.length ? 'nothing' : null;
          strikes = !why && !QUIET[id] && !APART.has(id);
          if (id === 'mend' || id === 'grove') {
            player.hp = 1; // (brought low a moment ago: a mending shows, and his own slow mending does not pass for it)
            player.lastHurtAt = player.time;
          }
          cast = arts.use(1);
          if (why && !(!cast && blocked.length === 1 && blocked[0].why === why && blocked[0].art === id && arts.state().queue === 0 && player.mode === 'normal')) faults.push(`${at}: not refused (${why}): cast ${cast}, the glue told ${blocked.map((b) => b.why).join() || 'nothing'}, mode ${player.mode}`);
          if (!why && !cast) faults.push(`${at}: not cast (${blocked.map((b) => b.why).join()})`);
          let t = 0;
          let shows = null;
          while (t < 6 && !struck.some((s) => s.t === target)) {
            stepArts(DT);
            t += DT;
            if (shows === null && t >= 1.5 && cast && QUIET[id]) shows = QUIET[id]();
          }
          landed = struck.some((s) => s.t === target);
          if (cast && QUIET[id] && shows !== '') faults.push(`${at}: ${shows}`);
          // (of those that strike, a little more is asked of three: the vines of the Binding Vines and of the Wrath
          // of the Wood lie on the floor while they hold — and, below, every one of the Unseen Hand's stones lands)
          if ((id === 'vines' || id === 'wrath') && arts.state().lingers !== 1) faults.push(`${at}: ${arts.state().lingers} tangles of vines lie where it struck`);
          if (cast && id === 'shadowstep') {
            const wrong = shadowStepped(was, look, arts.portReach(P.artById(id)));
            if (wrong) faults.push(`${at}: ${wrong}`);
            stepped.push(`${f2(Math.hypot(player.pos.x - was.x, player.pos.z - was.z))} of the ${f2(d)} to the shield at ${target.x}`);
          }
          if (cast && id === 'absorb') {
            const row = rowOf(id, 'absorb');
            const held = arts.lasts().held;
            taken.push(`${held?.kind ?? 'nothing'} before the shield at ${target.x} (the glue's ear: ${near.map((e) => `${e.kind} at (${f2(e.x)}, ${f2(e.z)})`).join(', ')})`);
            if (!held || !near.some((e) => e.kind === held.kind)) faults.push(`${at}: with ${near.map((e) => e.kind).join(', ')} in his reach he holds ${held?.kind ?? 'nothing'}`);
            else {
              const spec = row.elements[held.kind];
              if (player.guard !== (spec.held.guard ?? 0) || player.swift !== (spec.held.swift ?? 1)) faults.push(`${at}: with ${held.kind} in him his guard is ${player.guard} and his pace ${player.swift}`);
              const out = arts.use(1);
              stepArts(0.8);
              if (!(out && !arts.lasts().held && player.guard === 0 && player.swift === 1 && arts.state().cooling.absorb > 0)) faults.push(`${at}: the same key let it out: ${out}; he holds ${arts.lasts().held?.kind ?? 'nothing'}; its wait ${arts.state().cooling.absorb ?? 'not begun'}`);
            }
          }
          // (another shape is put off by its own key at the first shield — and left on at the other, for the reset to take)
          if (cast && id === 'shapeshift' && target === live[1]) {
            const back = arts.use(1);
            if (!(back && !arts.lasts().shape && !player.shaped && player.kin === null && player.swift === 1 && arts.state().cooling.shapeshift > 0)) faults.push(`${at}: the same key did not turn him back (${back}; shaped ${player.shaped}, kin ${player.kin}, pace ${player.swift})`);
          }
          stepArts(3.5);
        }
        if (CHANCY.has(id)) tries.push(`${id} at ${target.x}: ${landed ? `landed on cast ${n}` : `none of ${n} landed`}`);
        const s = arts.state();
        const standing = player.mode === 'normal' && !solidAt(solids, player.pos.x, player.pos.z, RADIUS - 0.05, player.pos.y) && inRoom(player.pos, RADIUS - 0.03);
        const onFloor = Math.abs(player.pos.y - K.FLOOR) < 1e-6;
        if (landed !== strikes || (!strikes && struck.length && id !== 'absorb')) faults.push(`${at}: landed ${landed}${strikes ? '' : ` (${struck.length} struck in all: none wanted)`}`);
        if (id === 'grasp' && struck.length !== rowOf(id, 'hurl').count) faults.push(`${at}: ${struck.length} of its ${rowOf(id, 'hurl').count} stones landed`);
        if (s.bolts) faults.push(`${id}: ${s.bolts} bolt(s) still hanging 3.5 s after`);
        if (!(standing && onFloor)) faults.push(`${id} left him at ${where()} in mode ${player.mode}`);
        arts.reset();
        if (leftOver()) faults.push(`${at}: after a reset there is still ${leftOver()}`);
        tried.push(`${id}${why ? '✗' : landed ? '' : '·'}`);
      }
    }
    alone = null;
    check(sec, faults.length === 0, `${tried.length} arts of the five paths cast at the gallery's shields, each as its own row says (✗ refused: no mind in a shield, no Flight under the rock, nothing to Absorb; · cast and nothing struck: ward, caltrops, snare, the Shadow Step, the Hush, False Selves, the Aura Blast, another shape, a mending, a grove; the rest struck)${faults.length ? `: ${faults.slice(0, 5).join('; ')}${faults.length > 5 ? ` … and ${faults.length - 5} more` : ''}` : ': every one did as its row says, every bolt ended, he on his feet in the room, nothing left after a reset'} (${tries.join('; ')})`);
    note(sec, `as cast: ${tried.join(' ')}`);
    note(sec, `the Shadow Step under the roof went as the Storm Step goes, to the shield's own foot: ${stepped.join('; ')}. Absorb: ${taken.join('; ') || 'nothing in his reach at either shield'}`);
  }
  // bolts loosed at the walls: every one stopped at the wall's face — a pot too, and the seed of the Binding Vines:
  // thrown in the room, it comes down in it (arts.js asks it the room it was thrown in; until the review's combat-03
  // was mended a pot rose through the rock and burst on the turf over the workshop, and that was told here, not
  // wanted). Every art whose row looses something through the air is asked: a bolt flown straight (the last cut of
  // the Storm of Blades and the Unseen Hand's stones among them), what is thrown high, a chain of lightning.
  {
    const LOOSED = ['edge', 'storm', 'firebolt', 'frost', 'fireball', 'crossbow', 'firepot', 'arbalest', 'wild', 'chain', 'grasp', 'vines'];
    const flown = ALL.filter((id) => P.artById(id).does.some((q) => q.kind === 'bolt' || q.kind === 'hurl' || q.kind === 'chain'));
    check(sec, [...LOOSED].sort().join() === [...flown].sort().join(), `the arts that loose something through the air are ${flown.join()}: the walls are asked about ${LOOSED.join()}`);
    const shots = [
      ['the west wall', { x: R.minX + shotOut(lanes.west), z: lanes.west.a }, { x: R.minX - 5, z: lanes.west.a }, (p) => p[0] > R.minX - 0.05],
      ['the east wall', { x: R.maxX - shotOut(lanes.east), z: lanes.east.a }, { x: R.maxX + 5, z: lanes.east.a }, (p) => p[0] < R.maxX + 0.05],
      ['the south wall', { x: lanes.south.a, z: R.minZ + shotOut(lanes.south) }, { x: lanes.south.a, z: R.minZ - 5 }, (p) => p[2] > R.minZ - 0.05],
      ['the north wall', { x: lanes.north.a, z: R.maxZ - shotOut(lanes.north) }, { x: lanes.north.a, z: R.maxZ + 5 }, (p) => p[2] < R.maxZ + 0.05],
      ['the shut stone, up the stair', { x: (SR.minX + SR.maxX) / 2, z: 29.6, y: rampAt(29.6) + 0.1 }, { x: ST.x, z: ST.z + 6 }, (p) => p[2] < K.DOOR.minZ + 0.05],
      // (from the stair's foot: a bolt loosed up it ends in the treads — the risers — never under them)
      ['the stair, from its foot', { x: (SR.minX + SR.maxX) / 2, z: R.maxZ - 0.6 }, { x: (SR.minX + SR.maxX) / 2, z: ST.z + 6 }, (p) => p[2] < K.DOOR.minZ + 0.05 && (p[2] < SR.minZ || p[1] > rampAt(p[2]) - 0.05)],
    ];
    const faults = [];
    let loosed = 0;
    for (const [what, from, to, ok] of shots) {
      for (const id of LOOSED) {
        trained([id]);
        clean();
        put(from.x, from.z, to.x, to.z, from.y ?? K.FLOOR + 0.1);
        stepArts(0.25);
        if (!arts.use(1)) {
          faults.push(`${id} at ${what}: not cast (${blocked.map((b) => b.why).join()})`);
          continue;
        }
        stepArts(5);
        loosed++;
        const past = track.filter((p) => !ok(p));
        if (past.length) faults.push(`${id} at ${what}: seen past it at (${past[0].slice(0, 3).map(f2).join(', ')})`);
        if (arts.state().bolts) faults.push(`${id} at ${what}: ${arts.state().bolts} bolt(s) still hanging 5 s after`);
      }
    }
    check(sec, faults.length === 0, `${loosed} bolts loosed at the room's four walls and up the stair at the shut stone: ${faults.length ? faults.slice(0, 4).join('; ') : 'every one stopped at its face, and ended'}`);
  }
  // the fast carries: at the walls, the stone and the thicket, at 144, 60, 30 and 20 frames a second — and the
  // Shadow Step at the same places. Begun under the ground it is held as the Storm Step is, by the same walls (and
  // asked the same of: each place's own rule below, and shadowStepped); begun on the glade, under the open sky, no
  // wall and no thicket stops it — it sets him down on the glade or the walkable land beyond, never inside.
  {
    trained(['flash', 'lunge', 'stormstep', 'shadowstep']);
    const fullReach = arts.portReach(P.artById('shadowstep'));
    const glade = (p) => !below(p.x, p.y, p.z) && underGap(p.x, p.z) > 0 && !REALM_BOUND.clamp({ x: p.x, z: p.z });
    const mid = (SR.minX + SR.maxX) / 2;
    const onIt = (p) => Math.abs(p.y - (p.z < SR.minZ ? K.FLOOR : rampAt(p.z))) < 1e-6; // (on the floor or the ramp there, not under it)
    const sides = [
      ['the room\'s west wall', { x: R.minX + 1.2, z: lanes.west.a }, { x: R.minX - 9, z: lanes.west.a }, (p) => inRoom(p, RADIUS - 0.03) && Math.abs(p.y - K.FLOOR) < 1e-6],
      ['the room\'s east wall', { x: R.maxX - 1.2, z: lanes.east.a }, { x: R.maxX + 9, z: lanes.east.a }, (p) => inRoom(p, RADIUS - 0.03) && Math.abs(p.y - K.FLOOR) < 1e-6],
      ['the room\'s south wall', { x: lanes.south.a, z: R.minZ + 1.2 }, { x: lanes.south.a, z: R.minZ - 9 }, (p) => inRoom(p, RADIUS - 0.03) && Math.abs(p.y - K.FLOOR) < 1e-6],
      ['the room\'s north wall', { x: lanes.north.a, z: R.maxZ - 1.2 }, { x: lanes.north.a, z: R.maxZ + 9 }, (p) => inRoom(p, RADIUS - 0.03) && Math.abs(p.y - K.FLOOR) < 1e-6],
      ['the passage\'s wall', { x: mid, z: 27.6, y: rampAt(27.6) + 0.1 }, { x: mid + 9, z: 27.6 }, (p) => p.x < SR.maxX - RADIUS + 0.03 && below(p.x, p.y + 0.1, p.z) && onIt(p)],
      ['the shut stone from within', { x: mid, z: 29.8, y: rampAt(29.8) + 0.1 }, { x: mid, z: 40 }, (p) => p.z < K.DOOR.minZ - RADIUS + 0.03 && below(p.x, p.y + 0.1, p.z) && onIt(p)],
      // up the stair and down it (the risers: never set under the treads, whatever the frames)
      ['the stair, up from the room', { x: mid, z: R.maxZ - 1.0 }, { x: mid, z: 40 }, (p) => p.z < K.DOOR.minZ - RADIUS + 0.03 && below(p.x, p.y + 0.1, p.z) && onIt(p) && p.z > R.maxZ - 0.6],
      ['the stair, up from its middle', { x: mid, z: 27.6, y: rampAt(27.6) + 0.1 }, { x: mid, z: 40 }, (p) => p.z < K.DOOR.minZ - RADIUS + 0.03 && below(p.x, p.y + 0.1, p.z) && onIt(p) && p.z > 27.9],
      ['the stair, down from its head', { x: mid, z: 31.3, y: rampAt(31.3) + 0.1 }, { x: mid, z: 10 }, (p) => below(p.x, p.y + 0.1, p.z) && onIt(p) && p.z < 30.5],
      ['the shut stone from the glade', { x: ST.x, z: ST.z + 1.3 }, { x: ST.x, z: 20 }, (p) => p.z > K.DOOR.maxZ + RADIUS - 0.03 && glade(p)],
      ['the thicket east of the outcrop', { x: -106, z: W.glade.z - W.glade.hz + 0.6 }, { x: -106, z: 10 }, glade],
      ['the thicket west of the outcrop', { x: -116.8, z: W.glade.z - W.glade.hz + 0.6 }, { x: -116.8, z: 10 }, glade],
      ['the thicket, slant, from the glade\'s corner', { x: W.glade.x + W.glade.hx - 0.4, z: W.glade.z - W.glade.hz + 0.4 }, { x: -96, z: 24 }, glade],
    ];
    let held = 0;
    let runs = 0;
    const faults = [];
    let shadowHeld = 0;
    let shadowOver = 0;
    let shadowRuns = 0;
    const shadowFaults = [];
    const shadowWent = new Set();
    for (const dt of [1 / 144, 1 / 60, 1 / 30, 1 / 20]) {
      for (const [what, from, to, ok] of sides) {
        for (const [key, id] of [[1, 'flash'], [2, 'lunge'], [3, 'stormstep'], [4, 'shadowstep']]) {
          settle();
          clean();
          put(from.x, from.z, to.x, to.z, from.y ?? Infinity);
          stepArts(0.25, dt);
          const was = { x: player.pos.x, y: player.pos.y, z: player.pos.z };
          const look = camYaw + Math.PI;
          const cast = arts.use(key);
          stepArts(1.6, dt);
          const p = { x: player.pos.x, y: player.pos.y, z: player.pos.z };
          if (id === 'shadowstep') {
            const sky = underSky(was.x, was.y, was.z);
            const wrong = cast ? shadowStepped(was, look, fullReach) : 'not cast';
            // (under the ground: the place's own rule, as for the others. From the glade: on the glade's side of
            // things still — out of doors, not over the workshop, on the walkable land)
            const good = !wrong && (sky ? glade(p) : ok(p)) && !solidAt(solids, p.x, p.z, RADIUS - 0.05, p.y);
            if (good && sky) shadowOver++;
            else if (good) shadowHeld++;
            else {
              // (not moved at all, with nothing solid in the first step of his way: then it is the glue's own line
              // that calls the floor before him no place for a man — told, for whoever reads the fault)
              const next = { x: was.x + Math.sin(look) * 0.4, z: was.z + Math.cos(look) * 0.4 };
              const refusedByGlue = !sky && Math.hypot(p.x - was.x, p.z - was.z) < 1e-6 && !solidAt(solids, next.x, next.z, 0.42, was.y) && !mayStand(next.x, next.z, was);
              shadowFaults.push(`at ${Math.round(1 / dt)} fps at ${what}: begun at (${f2(was.x)}, ${f2(was.y)}, ${f2(was.z)}) ${sky ? 'under the sky' : 'under the ground'}, ended ${where()} mode ${player.mode}${wrong ? `: ${wrong}` : ': not where this place lets a carry end'}${refusedByGlue ? ' — he did not move, though nothing solid stands in his first step: the glue\'s walkable (ascent.js) says no man may stand there, asked from feet at this height' : ''}`);
            }
            shadowWent.add(`${what}: ${f2(Math.hypot(p.x - was.x, p.z - was.z))} on`);
            shadowRuns++;
            continue;
          }
          const good = cast && ok(p) && player.mode === 'normal' && !solidAt(solids, p.x, p.z, RADIUS - 0.05, p.y);
          if (good) held++;
          else faults.push(`${id} at ${Math.round(1 / dt)} fps at ${what}: cast ${cast}, ended ${where()} mode ${player.mode}${process.env.WS_DEBUG ? ` ok ${ok(p)} solid ${solidAt(solids, p.x, p.z, RADIUS - 0.05, p.y)} ${solids.filter((c) => solidAt([c], p.x, p.z, RADIUS - 0.05, p.y)).map((c) => JSON.stringify(c)).join(' ')}` : ''}`);
          runs++;
        }
      }
    }
    check(sec, held === runs, `${held} of ${runs} Flash Steps, Lunges and Storm Steps at the walls, the stone and the thicket held${faults.length ? `: ${faults.slice(0, process.env.WS_DEBUG ? 99 : 4).join('; ')}` : ''}`);
    check(sec, shadowHeld + shadowOver === shadowRuns, `${shadowHeld + shadowOver} of ${shadowRuns} Shadow Steps (reach ${fullReach}) at the same places went as their rule says — ${shadowHeld} begun under the ground held as the Storm Step is, ${shadowOver} begun on the glade set down out of doors on walkable land${shadowFaults.length ? `: ${shadowFaults.slice(0, process.env.WS_DEBUG ? 99 : 4).join('; ')}` : ''}`);
    note(sec, `how far the Shadow Step went: ${[...shadowWent].join('; ')}`);
  }
  // a Rising Cut under every ceiling, in the doorway and before the stone: up, and down on the floor he left
  {
    trained(['rising']);
    const mid = (SR.minX + SR.maxX) / 2;
    const spots = [
      ['the room', { x: -109.8, z: 15.6, y: K.FLOOR }],
      ['the stair\'s foot', { x: mid, z: 25.6, y: rampAt(25.6) }],
      ['the stair\'s middle', { x: mid, z: 27.6, y: rampAt(27.6) }],
      ['the stair\'s head', { x: mid, z: 30.6, y: rampAt(30.6) }],
      ['before the stone', { x: stone.knockAt.x, z: stone.knockAt.z, y: terrainHeight(stone.knockAt.x, stone.knockAt.z) }],
    ];
    const faults = [];
    const heads = [];
    for (const [what, p] of spots) {
      settle();
      clean();
      put(p.x, p.z, p.x, p.z - 1, p.y + 0.1);
      const floor = player.pos.y;
      stepArts(0.25);
      const cast = arts.use(1);
      let top = floor;
      for (let t = 0; t < 2.5; t += DT) {
        stepArts(DT);
        top = Math.max(top, player.pos.y);
      }
      const room = insides.roomAt(p.x, floor, p.z);
      heads.push(`${what} ${f2(top - floor)} up${room ? ` (his crown ${f2(top + 1.53 - (room.ceilY + 0.25))} from the ceiling)` : ''}`);
      if (!cast || Math.abs(player.pos.y - insides.groundAt(player.pos.x, player.pos.z, player.pos.y + 0.5)) > 1e-6 || Math.abs(player.pos.y - floor) > 0.3 || player.mode !== 'normal' || solidAt(solids, player.pos.x, player.pos.z, RADIUS - 0.05, player.pos.y)) faults.push(`${what}: cast ${cast}, ended ${where()} mode ${player.mode}`);
    }
    check(sec, faults.length === 0, `a Rising Cut in the room, on the stair and before the stone came down on the floor it left${faults.length ? `: ${faults.join('; ')}` : ''}`);
    note(sec, `how high: ${heads.join('; ')} (a crown past the ceiling is his head in the beams for a moment: the eye stays under it)`);
  }
  // THE THICKET'S EDGE: a Storm Step from anywhere on the glade or its path, any way, never set down inside — the
  // arts' own blink (7.5, felt for in 0.4 steps at 0.42) and the realm's bound, from 3,780 spots × 120 ways
  {
    const blink = P.allNumbered().find((a) => a.id === 'stormstep').does.find((q) => q.kind === 'blink');
    const cols = nearCols();
    let starts = 0;
    let bad = 0;
    const where2 = [];
    for (let x = -125; x <= -94; x += 0.25)
      for (let z = 24; z <= 46; z += 0.25) {
        if (REALM_BOUND.clamp({ x, z }) || underGap(x, z) <= 0 || masterGap(x, z) > 0 || solidAt(cols, x, z, RADIUS)) continue;
        starts++;
        const feet = terrainHeight(x, z);
        for (let a = 0; a < 360; a += 3) {
          const sx = Math.sin((a * Math.PI) / 180);
          const sz = Math.cos((a * Math.PI) / 180);
          let px = x;
          let pz = z;
          const steps = Math.ceil(blink.dist / 0.4 - 1e-6);
          for (let i = 1; i <= steps; i++) {
            const dd = Math.min(blink.dist, i * 0.4);
            if (solidAt(cols, x + sx * dd, z + sz * dd, 0.42, feet)) break;
            px = x + sx * dd;
            pz = z + sz * dd;
          }
          const e = REALM_BOUND.clamp({ x: px, z: pz });
          const ex = e ? e.x : px;
          const ez = e ? e.z : pz;
          if (underGap(ex, ez) <= 1e-9) {
            bad++;
            if (where2.length < 3) where2.push(`from (${f2(x)}, ${f2(z)}) way ${a}°: to (${f2(px)}, ${f2(pz)}), put by the bound at (${f2(ex)}, ${f2(ez)}), the floor there ${f2(insides.groundAt(ex, ez, feet))}`);
          }
        }
      }
    // ...and the real thing, from the worst of the old spots: the glade's south edge, east and west of the outcrop
    trained(['stormstep']);
    const real = [];
    for (const [x, z, toX, toZ] of [[-110.25, 33.5, -105.84, 27.43], [-117.75, 32.5, -117.75, 26.9], [-117.75, 32.5, -116.15, 29.73]]) {
      settle();
      clean();
      put(x, z, toX, toZ);
      stepArts(0.25);
      arts.use(1);
      stepArts(1.5);
      real.push({ ok: underGap(player.pos.x, player.pos.z) > 0 && !below(player.pos.x, player.pos.y, player.pos.z), at: where() });
    }
    check(sec, bad === 0 && real.every((r) => r.ok), `the thicket's edge: of ${starts} spots of the glade and its path × 120 ways, ${bad} Storm Steps were put down inside${where2.length ? ` (${where2.join('; ')})` : ''}; the real art, cast from the three worst spots, ended at ${real.map((r) => r.at).join(', ')}`);
  }
  // THE THICKET'S EDGE, AND THE SHADOW STEP. Under the open sky a Shadow Step is stopped by nothing that stands
  // between — not the outcrop, not the thicket's edge that holds every other carry — so it is the art's own rule
  // that keeps him out of the workshop: he comes down only where a man may stand out of doors (never in a room,
  // never on the turf over the workshop, which is no man's ground from above). The real art, from spots all over
  // the glade and its path, sixteen ways, at three reaches (the least, 10 paces; 22; the longest, 64) — and, the
  // stone open, from before it straight down its doorway at every one of the reaches a tenth virtue apart.
  {
    const row = rowOf('shadowstep', 'port');
    const cols = nearCols();
    const starts = [];
    for (let x = -125; x <= -94; x += 2)
      for (let z = 24; z <= 46; z += 2) {
        if (REALM_BOUND.clamp({ x, z }) || underGap(x, z) <= 0 || masterGap(x, z) > 0 || solidAt(cols, x, z, RADIUS + 0.1)) continue;
        starts.push({ x, z });
      }
    // (...and the worst of the Storm Step's old spots, at the glade's south edge)
    starts.push({ x: -110.25, z: 33.5 }, { x: -117.75, z: 32.5 });
    const faults = [];
    let steps = 0;
    let overIt = 0; // (his whole reach ended over the workshop: the rule had something to refuse)
    let past = 0; // (set down past something solid: the edge did not hold him, as it should not)
    let stayed = 0;
    let lowest = Infinity;
    const one = (from, look, level, reach, how) => {
      clean();
      player.respawn(from.x, from.z);
      player.setEnabled(true);
      player.faceYaw(look);
      camYaw = look - Math.PI;
      stepArts(DT);
      const was = { x: player.pos.x, y: player.pos.y, z: player.pos.z };
      lowest = Math.min(lowest, was.y);
      const end = { x: was.x + Math.sin(look) * reach, z: was.z + Math.cos(look) * reach };
      if (underGap(end.x, end.z) <= 0) overIt++;
      const cast = arts.use(1);
      stepArts(0.5); // (the art's own time, and he is on his feet again)
      const p = player.pos;
      const wrong = !underSky(was.x, was.y, was.z) ? 'the bench stood him under no open sky' : cast ? shadowStepped(was, look, reach) : `not cast (${blocked.map((b) => b.why).join()})`;
      const inside = below(p.x, p.y, p.z) || underGap(p.x, p.z) <= 0 || !!insides.roomAt(p.x, p.y, p.z);
      if (wrong || inside) faults.push(`at Influence ${level} (reach ${reach})${how}, from (${f2(was.x)}, ${f2(was.y)}, ${f2(was.z)}) looking ${Math.round((look * 180) / Math.PI)}°: ${inside ? `SET DOWN INSIDE at ${where()}; ` : ''}${wrong}`);
      const went = Math.hypot(p.x - was.x, p.z - was.z);
      if (went < 1e-6) stayed++;
      else if (stepsOf(went).some((d) => solidAt(cols, was.x + Math.sin(look) * d, was.z + Math.cos(look) * d, 0, insides.groundAt(was.x + Math.sin(look) * d, was.z + Math.cos(look) * d)))) past++;
      steps++;
    };
    settle();
    for (const level of [2, 6, LEVEL]) {
      trained(['shadowstep'], { inf: level });
      const reach = arts.portReach(P.artById('shadowstep'));
      if (reach !== row.dist + row.more * (level - row.from)) faults.push(`a Shadow Step at Influence ${level} reaches ${reach}`);
      for (const from of starts) for (let a = 0; a < 16; a++) one(from, (a * Math.PI) / 8, level, reach, ', the stone shut');
    }
    // the stone open: down its doorway, from before it and from either side of its face
    const far = { pos: { x: W.glade.x, y: terrainHeight(W.glade.x, W.glade.z + 6), z: W.glade.z + 6 } };
    stone.open(far);
    for (let i = 0; i < 600 && stone.state() !== 'open'; i++) place.update(DT, far);
    let openSteps = 0;
    const doorway = { x: ST.x, z: (K.DOOR.minZ + K.DOOR.maxZ) / 2 };
    for (let level = row.from; level <= LEVEL; level += 2) {
      trained(['shadowstep'], { inf: level });
      const reach = arts.portReach(P.artById('shadowstep'));
      for (const from of [{ x: ST.x, z: ST.z + 1.3 }, { x: ST.x - 1.2, z: ST.z + 2 }, { x: ST.x + 1.2, z: ST.z + 2 }, { x: ST.x, z: ST.z + 4 }]) {
        if (stone.state() !== 'open') faults.push(`the stone was ${stone.state()}, not open, for a Shadow Step down its doorway`);
        one(from, Math.atan2(doorway.x - from.x, doorway.z - from.z), level, reach, ', the stone open');
        openSteps++;
      }
    }
    settle();
    check(sec, faults.length === 0 && overIt > 0 && past > 0, `the Shadow Step from the glade: ${steps} cast under the open sky from ${starts.length} spots of the glade and its path (the lowest ground among them ${f2(lowest)}), ${openSteps} of them down the open stone's doorway — in ${overIt} his whole reach ended over the workshop, ${past} set him down past something solid, ${stayed} left him where he stood${faults.length ? `; ${faults.length} went wrong: ${faults.slice(0, 4).join(' | ')}` : '; none set him down inside, over the workshop, or in a room'}`);
  }
  // FLIGHT wants the open sky. On the glade he rises, is held `height` over the land, and the same key sets him
  // down where he rose; in the rooms under the ground — on the stair, at its head — there is none to rise into,
  // and the key is refused ('roof').
  {
    const row = rowOf('flight', 'fly');
    trained(['flight']);
    const faults = [];
    settle();
    clean();
    put(W.glade.x, W.glade.z + 3, W.glade.x, W.glade.z + 8);
    stepArts(0.25);
    const was = { x: player.pos.x, y: player.pos.y, z: player.pos.z };
    const up = () => player.pos.y - player.groundAt(player.pos.x, player.pos.z, player.pos.y + 0.5);
    if (!arts.use(1)) faults.push(`on the glade it was not cast (${blocked.map((b) => b.why).join()})`);
    stepArts(4); // (eased up to his height: all but a hair of it by now)
    const high = up();
    if (!(arts.lasts().flight && player.aloft?.height === row.height && player.airborne && Math.abs(high - row.height) < 0.02)) faults.push(`on the glade, 4 s after the key, he is ${f2(high)} over the land (${row.height} wanted), aloft ${!!player.aloft}`);
    const down = arts.use(1);
    if (!(down && !arts.lasts().flight && !player.aloft && arts.state().cooling.flight > 0)) faults.push(`on the glade the same key did not end it (${down}; aloft ${!!player.aloft})`);
    for (let t = 0; t < 3 && player.airborne; t += DT) stepArts(DT);
    const off = Math.hypot(player.pos.x - was.x, player.pos.z - was.z);
    if (!(!player.airborne && player.mode === 'normal' && Math.abs(up()) < 1e-6 && off < 0.05)) faults.push(`set down on the glade he is ${f2(up())} over the land, ${f2(off)} from where he rose, mode ${player.mode}`);
    arts.reset();
    if (leftOver()) faults.push(`after the flight on the glade and a reset there is still ${leftOver()}`);
    // under the ground
    const mid = (SR.minX + SR.maxX) / 2;
    const refusals = [];
    for (const [what, p] of [['on the stair\'s middle', { x: mid, z: 27.6, y: rampAt(27.6) }], ['at the stair\'s head', { x: mid, z: 31.6, y: rampAt(31.6) }]]) {
      clean();
      put(p.x, p.z, p.x, p.z - 1, p.y + 0.1);
      stepArts(0.1);
      const stood = where();
      const cast = arts.use(1);
      const why = blocked.at(-1)?.why ?? null;
      stepArts(1.5);
      refusals.push(`${what} ${cast ? 'CAST' : `refused (${why})`}`);
      if (cast || why !== 'roof' || blocked.length !== 1 || player.aloft || Math.abs(player.pos.y - p.y) > 0.3) faults.push(`${what}, at ${stood}: cast ${cast}, the glue told ${blocked.map((b) => b.why).join() || 'nothing'}; 1.5 s on he is at ${where()}, aloft ${!!player.aloft}`);
      arts.reset();
    }
    check(sec, faults.length === 0, `Flight: on the glade he rose ${f2(high)} over the land and its key set him down where he rose; under the ground: ${refusals.join('; ')}${faults.length ? ` — ${faults.join(' | ')}` : ''}`);
    // (told, not asked: the doorway itself. The stone open, a man on its sill stands in none of the place's rooms —
    // they end at the stone's back — and on the topmost ground there, so the arts take him for a man under the open
    // sky though the lintel and the outcrop's rock are over his head: what Flight does of it is told here.)
    {
      const far = { pos: { x: W.glade.x, y: terrainHeight(W.glade.x, W.glade.z + 6), z: W.glade.z + 6 } };
      stone.open(far);
      for (let i = 0; i < 600 && stone.state() !== 'open'; i++) place.update(DT, far);
      clean();
      put(ST.x, (K.DOOR.minZ + K.DOOR.maxZ) / 2, ST.x, K.DOOR.minZ - 1, K.SILL + 0.1);
      stepArts(0.1);
      const stood = where();
      const feet = player.pos.y;
      const cast = arts.use(1);
      const why = blocked.at(-1)?.why ?? null;
      stepArts(4);
      const hung = where();
      const rose = player.pos.y - feet;
      if (cast) arts.use(1);
      for (let t = 0; t < 4 && player.airborne; t += DT) stepArts(DT);
      note(sec, `Flight on the sill of the open doorway, at ${stood} (the lintel ${f2(K.LINTEL - feet)} over his feet): ${cast ? `CAST — he rose ${f2(rose)}, through the lintel and the rock over it, to ${hung}; its key set him down at ${where()}` : `refused (${why})`}`);
      arts.reset();
    }
  }
  settle();
}

// ==================== 8. THE CORONATION ====================
if (wanted('ceremony')) {
  const sec = 'ceremony';
  settle();
  const C = place.ceremony;
  const f = C.facing;
  const ah = ahead(f); // down the aisle
  const across = { x: Math.cos(f), z: -Math.sin(f) };
  const at = (along, side) => ({ x: C.x + ah.x * along + across.x * side, z: C.z + ah.z * along + across.z * side });
  const people = [['the master', at(0, 0), 0.35], ['the kneeling man', at(1.75, 0), 0.35]];
  for (let i = 0; i < 8; i++) people.push([`guard ${i + 1}`, at(2.9 + Math.floor(i / 2) * 1.55, (i % 2 ? 1 : -1) * 2.05), 0.45]);
  let stood = 0;
  let fall = 0;
  const g0 = terrainHeight(C.x, C.z);
  const bad = [];
  const d = drawnShut;
  for (const [who, p, pad] of people) {
    const g = terrainHeight(p.x, p.z);
    const slope = Math.max(...[[0.5, 0], [-0.5, 0], [0, 0.5], [0, -0.5]].map(([dx, dz]) => Math.abs(terrainHeight(p.x + dx, p.z + dz) - g) / 0.5));
    const things = d.standing(p.x, p.z, pad, g + 0.15, g + 1.9).filter((n) => !/-grass/.test(n));
    const solid = solidAt(solids.filter((c) => c !== master), p.x, p.z, pad);
    const ok = !solid && !REALM_BOUND.clamp({ x: p.x, z: p.z }) && slope <= 0.35 && !things.length && Math.abs(g - d.land(p.x, p.z)) < 0.12;
    if (!ok) bad.push(`${who} at (${f2(p.x)}, ${f2(p.z)}): solid ${solid}, slope ${f2(slope)}, drawn there: ${[...new Set(things)].join('; ') || 'nothing'}`);
    else if (who.startsWith('guard')) stood++;
    fall = Math.max(fall, Math.abs(g - g0));
  }
  check(sec, stood === 8 && bad.length === 0, `the people: the master, the kneeling man and ${stood}/8 of the guard on clear, level, walkable ground (the aisle falls ${f2(fall)} at the most)${bad.length ? `: ${bad.join('; ')}` : ''}`);
  // the eye, the REAL camera, through the ceremony's beats (coronation.js; mirrored for the other side), the
  // zoom carried on each glide; its pivot the focus, 1.0 down the aisle on the land; every 0.05 s the line from
  // the pivot's head to the eye is asked of everything drawn, and the eye of the land as drawn
  const BEATS = [
    { at: 0, set: [0.2, 0.2, 8], glide: [-0.12, 0.17, 7, 8] },
    { at: 3.6, glide: [-1.15, 0.12, 2.8, 4.4] },
    { at: 14.8, glide: [-1.35, 0.08, 2.4, 3.3] },
    { at: 18.2, glide: [-0.08, 0.24, 3.6, 8] },
  ];
  const END = 22.8;
  const focus = { x: C.x + ah.x, y: 0, z: C.z + ah.z };
  focus.y = insides.groundAt(focus.x, focus.z, focus.y + 1e6);
  // the fade over it all, t seconds after coronation.js lifts it as the first beat is set (ui.css #fade:
  // its opacity over 0.7 s, 'ease' — cubic-bezier(0.25, 0.1, 0.25, 1)): a look while it is still nine
  // tenths dark is told, not counted (the eye's pivot is still easing over from where he stood)
  const fadeLeft = (t) => {
    const x = Math.min(1, t / 0.7);
    const bx = (u) => 3 * (1 - u) ** 2 * u * 0.25 + 3 * (1 - u) * u * u * 0.25 + u ** 3;
    const by = (u) => 3 * (1 - u) ** 2 * u * 0.1 + 3 * (1 - u) * u * u + u ** 3;
    let lo = 0;
    let hi = 1;
    for (let k = 0; k < 40; k++) {
      const m = (lo + hi) / 2;
      if (bx(m) < x) lo = m;
      else hi = m;
    }
    return 1 - by((lo + hi) / 2);
  };
  function replay(side, from) {
    const S2 = side === -1 ? 1 : -1; // (the offsets as coronation.js writes them are the side -1 eye's)
    const out = { blocked: 0, dark: 0, by: new Map(), low: Infinity, samples: 0, came: Math.hypot(from.x - focus.x, from.z - focus.z) };
    const pivot = new THREE.Vector3(from.x, from.y, from.z);
    orbit.update(DT, from);
    let ev = 0;
    for (let i = 0; i <= Math.round(END / DT); i++) {
      const t = i * DT;
      while (ev < BEATS.length && BEATS[ev].at <= t + 1e-9) {
        const b = BEATS[ev++];
        if (b.set) orbit.setView(f + S2 * b.set[0], b.set[1], b.set[2]);
        if (b.glide) orbit.glideTo(f + S2 * b.glide[0], b.glide[1], b.glide[2], b.glide[3]);
      }
      orbit.update(DT, focus);
      pivot.lerp(focus, 1 - Math.exp(-DT * 9));
      if (i % 3) continue;
      const E = cam.position;
      const h = d.hit({ x: pivot.x, y: pivot.y + 1.4, z: pivot.z }, E);
      if (h && fadeLeft(t) >= 0.9) out.dark++;
      else if (h) {
        out.blocked++;
        out.by.set(h.name, (out.by.get(h.name) ?? 0) + 1);
        if (process.env.WS_DEBUG) console.log(`  blocked at t ${t.toFixed(2)}: pivot (${f2(pivot.x)}, ${f2(pivot.y)}, ${f2(pivot.z)}) eye (${f2(E.x)}, ${f2(E.y)}, ${f2(E.z)}) by ${h.name} at (${f2(pivot.x + (E.x - pivot.x) * h.t)}, ${f2(pivot.y + 1.4 + (E.y - pivot.y - 1.4) * h.t)}, ${f2(pivot.z + (E.z - pivot.z) * h.t)}) ${h.back ? "from behind" : ""}`);
      }
      out.low = Math.min(out.low, E.y - d.land(E.x, E.z), E.y - surfaceHeight(E.x, E.z));
      out.samples++;
    }
    return out;
  }
  const tell = (r) => `${r.blocked} of ${r.samples} looks blocked${r.by.size ? ` (${[...r.by].map(([n, k]) => `${n} ×${k}`).join('; ')})` : ''}${r.dark ? ` (and ${r.dark} under the fade, nine tenths dark)` : ''}, the eye ${f2(r.low)} over the land at the least`;
  orbit.snap();
  const mine = replay(C.side, focus);
  // eased in from the talk that began it: he stood about the master at his post, wherever he came up to him
  // (eight ways round, 1.6 and 2.4 off, where a man can stand there; and beside the table's end, at his
  // right hand), the eye's pivot between the two (main.js: 0.55 of the way from the master to him)
  const eased = [];
  const WAYS = ['north', 'north-east', 'east', 'south-east', 'south', 'south-west', 'west', 'north-west'];
  const about = [{ x: place.post.x - 1.15, z: place.post.z + 0.3, k: 'beside the table, at his right hand' }];
  for (const d of [1.6, 2.4]) for (let k = 0; k < 8; k++) about.push({ x: place.post.x + Math.sin((k / 8) * Math.PI * 2) * d, z: place.post.z + Math.cos((k / 8) * Math.PI * 2) * d, k: `${d} to the ${WAYS[k]}` });
  for (const man of about) {
    const k = man.k;
    const gy = terrainHeight(man.x, man.z);
    if (solidAt(solids, man.x, man.z, RADIUS, gy) || REALM_BOUND.clamp({ x: man.x, z: man.z })) {
      if (process.env.WS_DEBUG) console.log(`  (no man stands ${k}: ${solidAt(solids, man.x, man.z, RADIUS, gy) ? 'solid' : 'off the land'})`);
      continue;
    }
    const pv = { x: place.post.x + (man.x - place.post.x) * 0.55, z: place.post.z + (man.z - place.post.z) * 0.55 };
    orbit.setView(Math.atan2(pv.x - man.x, pv.z - man.z) + Math.PI, 0.3, 5); // (the talk's eye, behind him)
    orbit.snap();
    const talkAt = new THREE.Vector3(pv.x, terrainHeight(pv.x, pv.z), pv.z);
    for (let i = 0; i < 120; i++) orbit.update(DT, talkAt);
    eased.push({ k, ...replay(C.side, talkAt) });
  }
  orbit.snap();
  const other = replay(-C.side, focus);
  check(sec, mine.blocked === 0 && mine.low > 0.1, `the eye on its own side (${C.side}), cut in: ${tell(mine)}`);
  const worst = eased.reduce((w, r) => (r.blocked > w.blocked || (r.blocked === w.blocked && r.dark > w.dark) ? r : w), eased[0]);
  check(sec, eased.length >= 8 && eased.every((r) => r.blocked === 0 && r.low > 0.1),
    `the eye eased in from the talk, from ${eased.length} spots round Master Gervase where a man can stand (${f2(Math.min(...eased.map((r) => r.came)))}…${f2(Math.max(...eased.map((r) => r.came)))} off): ${eased.reduce((n, r) => n + r.blocked, 0)} of ${eased.reduce((n, r) => n + r.samples, 0)} looks blocked${eased.some((r) => r.dark) ? `, ${eased.reduce((n, r) => n + r.dark, 0)} under the fade` : ''}; the worst, from ${worst.k}: ${tell(worst)}`);
  note(sec, `(the other side, ${-C.side}, for the record: ${tell(other)})`);
  // nothing of the workshop's in the ceremony's free ground (the site plan's `free`)
  {
    const F = W.ceremony.free;
    const cos = Math.cos(F.yaw);
    const sin = Math.sin(F.yaw);
    const inFree = (x, z) => {
      const dx = x - F.x;
      const dz = z - F.z;
      return Math.abs(dx * cos - dz * sin) < F.hx && Math.abs(dx * sin + dz * cos) < F.hz;
    };
    const mineIn = own.filter((c) => (c.r !== undefined ? inFree(c.x, c.z) : inFree((c.minX + c.maxX) / 2, (c.minZ + c.maxZ) / 2)));
    check(sec, mineIn.length === 0, `the ceremony's free ground holds none of the workshop's colliders (${mineIn.length})`);
  }
  settle();
}

// ==================== 9. update(): WHAT IS DRAWN AS HE GOES ====================
const M = K.meshes;
const shown = () => ({
  below: M.inside.parent.visible,
  lever: M.lever.visible,
  targets: M.targets.every((t) => t.visible),
  glade: M.glade.visible,
  outcrop: M.outcrop.visible,
  stone: M.stone.visible,
  thicket: M.thicket.visible,
});
const spell = (s) => Object.entries(s).filter(([, v]) => v).map(([k]) => k).join(' ') || 'nothing';
if (wanted('show')) {
  const sec = 'show';
  settle();
  const man = (x, z, y) => ({ pos: { x, y: y ?? insides.groundAt(x, z), z } });
  const at = stone.knockAt;
  const look = (who) => {
    place.update(DT, who);
    return shown();
  };
  const mid = (SR.minX + SR.maxX) / 2;
  const rows = [];
  const row = (what, s, ok) => {
    rows.push(`${what}: ${spell(s)}`);
    check(sec, ok(s), `${what}: ${spell(s)}`);
  };
  row('by his post, the stone shut', look(man(place.post.x, place.post.z - 1)), (s) => !s.below && !s.lever && !s.targets && s.glade && s.outcrop && s.stone && s.thicket);
  row('before the stone, shut', look(man(at.x, at.z)), (s) => !s.below && s.stone && s.glade);
  stone.open(man(at.x, at.z));
  for (let i = 0; i < 60; i++) place.update(DT, man(at.x, at.z));
  row('before the stone, opening', look(man(at.x, at.z)), (s) => s.below && s.stone && !s.lever && !s.targets);
  for (let i = 0; i < 160; i++) place.update(DT, man(at.x, at.z));
  row('before the stone, open (sunk)', look(man(at.x, at.z)), (s) => s.below && !s.stone && s.glade);
  row('open, 29 off', look(man(ST.x + 29 * Math.sin(0.3), ST.z + 29 * Math.cos(0.3))), (s) => s.below);
  row('open, 31 off', look(man(ST.x + 31 * Math.sin(0.3), ST.z + 31 * Math.cos(0.3))), (s) => !s.below);
  row('in the doorway, open', look(man(ST.x, (K.DOOR.minZ + K.DOOR.maxZ) / 2, K.SILL)), (s) => s.below && s.glade && s.outcrop);
  row('on the stair, open', look(man(mid, 28, rampAt(28))), (s) => s.below && s.lever && s.targets && s.glade && !s.thicket);
  settle();
  row('on the stair, shut', look(man(mid, 28, rampAt(28))), (s) => s.below && s.lever && s.targets && !s.glade && s.outcrop && s.stone && !s.thicket);
  row('in the room', look(man(-109.8, 15.6, K.FLOOR)), (s) => s.below && s.lever && s.targets && !s.glade && !s.thicket);
  row('on the glade, shut, 44 from his post', look(man(place.post.x + 44, place.post.z)), (s) => s.glade && !s.below);
  row('46 from his post', look(man(place.post.x + 46, place.post.z)), (s) => !s.glade && s.outcrop && s.thicket);
  row('169 from the glade', look(man(W.glade.x + 169, W.glade.z)), (s) => s.outcrop && s.stone && s.thicket);
  row('171 from the glade', look(man(W.glade.x + 171, W.glade.z)), (s) => !s.outcrop && !s.stone && !s.thicket && !s.glade && !s.below);
  row('back on the glade', look(man(W.glade.x, W.glade.z)), (s) => s.glade && s.outcrop && s.stone && s.thicket && !s.below);
  settle();
}

// ==================== 10. THE BUDGET ====================
if (wanted('budget')) {
  const sec = 'budget';
  settle();
  const count = () => {
    let tris = 0;
    let calls = 0;
    let shadow = 0;
    const what = [];
    place.group.traverse((o) => {
      if (!(o.isMesh || o.isPoints || o.isSprite)) return;
      for (let p = o; p; p = p.parent) if (!p.visible) return;
      calls++;
      what.push(o.name);
      if (o.castShadow) shadow++;
      if (o.isMesh) tris += (o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count) / 3;
    });
    return { tris: Math.round(tris), calls, shadow, what };
  };
  const man = (x, z, y) => ({ pos: { x, y: y ?? insides.groundAt(x, z), z } });
  const at = stone.knockAt;
  const mid = (SR.minX + SR.maxX) / 2;
  const rows = {};
  const take = (name, who, night = 0, steps = 1) => {
    daylight.night = night;
    for (let i = 0; i < steps; i++) place.update(DT, who);
    rows[name] = count();
  };
  for (const night of [0, 1]) {
    const n = night ? ' night' : '';
    settle();
    take(`the glade${n}`, man(W.glade.x, W.glade.z), night);
    take(`the stone, shut${n}`, man(at.x, at.z), night);
    take(`the stair, shut${n}`, man(mid, 28, rampAt(28)), night);
    take(`the room, shut${n}`, man(-109.8, 15.6, K.FLOOR), night);
    stone.open(man(at.x, at.z));
    take(`the stone, opening${n}`, man(at.x, at.z), night, 60);
    take(`the stair, opening${n}`, man(mid, 30, rampAt(30)), night, 30);
    take(`the doorway, opening${n}`, man(ST.x, (K.DOOR.minZ + K.DOOR.maxZ) / 2, K.SILL), night, 30);
    take(`the stone, open${n}`, man(at.x, at.z), night, 200);
    take(`the stair, open${n}`, man(mid, 28, rampAt(28)), night);
    take(`the room, open${n}`, man(-109.8, 15.6, K.FLOOR), night);
    take(`the path's mouth${n}`, man(W.mouth.x, W.mouth.z), night);
    take(`100 off${n}`, man(W.glade.x + 100, W.glade.z), night);
    take(`171 off${n}`, man(W.glade.x + 171, W.glade.z), night);
  }
  daylight.night = 0;
  let worstTris = 0;
  let worstCalls = 0;
  for (const [k, b] of Object.entries(rows)) {
    note(sec, `${k.padEnd(26)} ${String(b.tris).padStart(6)} triangles, ${b.calls} draw calls + ${b.shadow} in the shadow pass = ${b.calls + b.shadow}`);
    worstTris = Math.max(worstTris, b.tris);
    worstCalls = Math.max(worstCalls, b.calls + b.shadow);
  }
  check(sec, worstTris <= 25000, `at the most ${worstTris} triangles in view (25k allowed)`);
  check(sec, worstCalls <= 14, `at the most ${worstCalls} draw calls in view, the shadow pass counted in (14 allowed)`);
  check(sec, rows['171 off'].calls === 0 && rows['100 off'].calls <= 4, `far off: ${rows['100 off'].calls} draw calls 100 off (the rock, the stone, the thicket), ${rows['171 off'].calls} beyond 170`);
  settle();
}

// ==================== the verdict ====================
console.log(failures ? `\n${failures} FAULT${failures > 1 ? 'S' : ''}` : '\nall good');
process.exit(failures ? 1 : 0);
