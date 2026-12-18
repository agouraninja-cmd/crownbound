// Lady Basilia's hall and its walled court, proved in plain node (a dev tool, not the game):
//   node scripts/bench/hall.node.mjs
// THE FOUR MASTERS put her hall and its gated court in the wood south-west of the village
// (src/scene/masters/hall.js, LAYOUT.masters.basilia). The whole village world is built for real (buildWorld),
// the masters' insides and the one room light made as main.js makes them, and the hall built as the glue will
// build it (DESIGN §6); then:
//   · THE PLACE — every field DESIGN §6 asks for; ONE LEVEL (every collider plain); its colliders on the END of
//     the world's list (the world's own untouched); its three floors (the hall's slab, the steps, the dais), its
//     one room with its light, the eye's boxes; no light added; what is seen within dressed for an inside;
//   · THE LAND — the hall's floor the site plan's (the highest land under it + 0.3); every wall's and pier's
//     footing under the land along both its faces, its top 2.7 over the highest of it; the court's ground the
//     land, bit for bit; the land as drawn under the hall's floor; the steps' foot sunk under the land;
//   · WHAT IS DRAWN, KEPT — every point of the place's solid things at a man's height inside a collider (to a
//     hand: he brushes, never walks through), every point of its shell over his head inside an eye's box;
//   · HER CHAIR'S FLAME — the gold on her great chair's back is a flame, never an upright crossed by a bar (no
//     religion anywhere): no row-to-row jump of its width, filling most of its hull, its size on the cloth;
//   · HER BRAZIER — everything of it inside the solids bodies.node.mjs stands her before (STATIONS.basilia), as
//     wide and as high as they are (her hands find its rim), its flames under her hands at their tallest flicker;
//   · THE WALK — the real createPlayer (REALM_BOUND, the village's ground with insides) walked in from the path's
//     mouth: stopped at the shut gate, in at the open one, about the court (before her, the straw men, the stone
//     bench), up the steps and stopped at the shut door, in at the open one, onto the dais, to the device bench
//     and the hall's straw man, and out, shutting the door and the gate behind him: no rise in one step taller
//     than STEP, never inside anything solid, his feet on the floor;
//   · THE GATE AND THE DOOR — E from both sides (main.js's own chooser); opened and shut; refused shut on a man
//     (in the way, or where a leaf sweeps); giving way to a man who steps into them closing; their boxes parked
//     and back with their place in the world's list kept, the eye's boxes in its guard only while shut; the
//     rider's bar; their sounds, once each, softer far off; the leaves, all through their swing, never in a wall
//     or under the ground, and folded flat against the wall when open, the way clear;
//   · THE EYE — the real createOrbitCamera, wired as main.js wires the village: in the hall kept in its room,
//     under its ceiling, never in a wall; in the court and about it never in a wall, never under the land, never
//     crowded where a man stands in the open; his back to the shut gate or door, stopped at the leaf (crowded);
//     the way open, through it; following him all the walk long;
//   · THE ARTS — src/combat/arts.js with the targets' y: every art of the five paths cast at each straw man
//     (two in the court, one in the hall), each doing what its own row says there — struck; or refused, and for
//     the right reason (a straw man has no mind to speak into; no Flight under the hall's roof; nothing in reach
//     to Absorb); or cast with its own effect on him — none left hanging, nothing left after a reset; bolts at
//     the walls end at their faces; nothing is struck through a wall (what is thrown high goes over the court's
//     and never comes down in the hall); the carries at the walls never take him through them — and a Shadow
//     Step begun under the sky, which no wall stops, never sets him down in the hall; a flight carried under
//     its roof ends at once;
//   · THE CORONATION — its mark planned as figures.md §6 plans it: the kneeling man and 8/8 of the guard on clear,
//     level, walkable ground with nothing drawn standing there, and the eye's whole path through the beats (the
//     real camera, the zoom carried on each glide) clear of everything drawn, on its side;
//   · update() — the furnishing, the straw men and the flames put away beyond 45, the shell beyond 170, and back;
//   · THE BUDGET — triangles and draw calls (the shadow pass counted in), near and far, by day and night.
// Exits 1 on any fault. Run it after touching src/scene/masters/hall.js, swing.js, insides.js, camera.js, the
// site plan (LAYOUT.masters.basilia) or the land about it (terrain.js, realm.js, scatter.js, masterwoods.js).
import './ascent-dom.mjs';
import { readFileSync } from 'node:fs';
globalThis.HTMLInputElement ??= class {}; // (camera.js asks whether a key went to a text box)
globalThis.HTMLTextAreaElement ??= class {};
const THREE = await import('three');
const { buildWorld } = await import('../../src/scene/world.js');
const { terrainHeight, landHeight, surfaceHeight } = await import('../../src/scene/terrain.js');
const { LAYOUT } = await import('../../src/scene/layout.js');
const { REALM_BOUND, masterGap, walkGap, underGap } = await import('../../src/scene/realm.js');
const { createInsides } = await import('../../src/scene/insides.js');
const { createRoomLight, insideMaterial } = await import('../../src/scene/interior.js');
const { daylight } = await import('../../src/scene/daylight.js');
const { CONFIG } = await import('../../src/state/config.js');
const S = await import('../../src/state/state.js');
const P = await import('../../src/state/paths.js');
const { createPlayer } = await import('../../src/player/player.js');
const { createOrbitCamera } = await import('../../src/player/camera.js');
const { createArtFx } = await import('../../src/combat/artFx.js');
const { createArts } = await import('../../src/combat/arts.js');
const { solidAt, rectOnLine } = await import('../../src/combat/bump.js');
const { STATIONS } = await import('../../src/ascent/bodies.js');
const { SAVE_KEY } = await import('../../src/proving/proving.js');
const { buildHall } = await import('../../src/scene/masters/hall.js');

// one stream of chance for the whole run, the same every run (a Starfall's stars come down where Math.random
// puts them: a check that passed must pass again)
let chance = 20261207;
Math.random = () => (chance = (chance * 1664525 + 1013904223) >>> 0) / 4294967296;

const faults = [];
const want = (ok, what) => {
  if (!ok) faults.push(what);
  return ok;
};
const say = (...a) => console.log(...a);
const f2 = (v) => (Math.round(v * 100) / 100).toFixed(2);
const f3 = (v) => (Math.round(v * 1000) / 1000).toFixed(3);
const DT = 1 / 60;
const section = (name) => say(`\n— ${name}`);
const M = LAYOUT.masters.basilia;
const RADIUS = 0.35; // (player.js: his girth)

// ---------- main.js's own pieces, lifted out of its text (main.js cannot be loaded in node) ----------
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
const worldColliders = world.colliders.slice();
const had = { colliders: world.colliders.length, rooms: insides.rooms.length, boxes: insides.boxes.length, surfaces: insides.surfaces.length };

// ---------- the hall, built as the glue will build it (DESIGN §6) ----------
const heard = []; // every sound the place asked for: [name, volume]
const t1 = Date.now();
const place = buildHall({ scene, colliders: world.colliders, insides, terrainHeight, landHeight, surfaceHeight, sound: (name, vol) => heard.push([name, vol]), fx, seed: 61 });
const builtIn = Date.now() - t1;
const own = world.colliders.slice(had.colliders);
const C = place.court;
const H = place.hall;
const T = C.wall;
const floor0 = place.floor;
const GX = (C.gate.x0 + C.gate.x1) / 2;
const HX = (H.door.x0 + H.door.x1) / 2;
const inside = H.inside;
say(`the world built in ${((t1 - t0) / 1000).toFixed(1)} s, the hall in ${builtIn} ms: ${own.length} colliders, ${place.targets.length} targets, ${insides.boxes.length - had.boxes} of the eye's boxes`);

// the player, as main.js stands him in the village: held by its bound, on its ground (the insides')
const player = createPlayer(scene, LAYOUT.playerSpawn);
player.bound = REALM_BOUND;
player.trySpend = () => true;
player.tire = () => {};
player.setEnabled(true);
lifted(piece(MAIN, 'player.groundAt = (x, z, fromY) =>'), { player, insides, field: world.field });
// Lady Basilia at her post: the glue stands her there with a collider on her (r 0.3, as every master's)
const lady = { x: place.post.x, z: place.post.z, r: 0.3 };
const solids = [...world.colliders, lady]; // (the same boxes as the world's list: the swings park them in place)

// the eye, wired as main.js wires the village (its ground, its rooms, its guard: homeSight among the lines)
const canvas = { addEventListener() {}, removeEventListener() {}, requestPointerLock: () => Promise.resolve() };
const villageRooms = lifted(piece(MAIN, 'const villageRooms = (x, y, z) => {'), { world, insides }, 'villageRooms');
const wireEye = (orbitCam) => lifted(lines(MAIN, 'const villageRooms = (x, y, z) => {', 'orbitCam.setGround(', 'orbitCam.setGuard(homeSight);'), { orbitCam, insides, villageRooms, world });
const cam = new THREE.PerspectiveCamera(60, 16 / 9, 0.1, 1000);
const orbit = createOrbitCamera(cam, canvas, () => false);
wireEye(orbit);
// E: main.js's own chooser, over the world's spots and the place's (the glue puts them in world.interactables)
const chooser = (w, p) => lifted(`${piece(MAIN, 'function insideHovel() {')}\n${piece(MAIN, 'function nearestInteractable() {')}`, { world: w, player: p, insides }, 'nearestInteractable');

// ---------- what is drawn, as triangles in the world (as yard.node.mjs asks it) ----------
// every triangle of a group, in the world: a flat list [ax, ay, az, bx, by, bz, cx, cy, cz, …]
function worldTriangles(root) {
  root.updateMatrixWorld(true);
  const out = [];
  const v = new THREE.Vector3();
  root.traverse((o) => {
    if (!o.isMesh || !o.geometry?.attributes?.position) return;
    const pos = o.geometry.attributes.position;
    const index = o.geometry.index;
    const n = index ? index.count : pos.count;
    for (let i = 0; i < n; i++) {
      v.fromBufferAttribute(pos, index ? index.getX(i) : i).applyMatrix4(o.matrixWorld);
      out.push(v.x, v.y, v.z);
    }
  });
  return out;
}
// is the triangle a-b-c (in plan) within r of (px, pz)?
function near2D(px, pz, r, ax, az, bx, bz, cx, cz) {
  const sign = (x1, z1, x2, z2, x3, z3) => (x1 - x3) * (z2 - z3) - (x2 - x3) * (z1 - z3);
  const d1 = sign(px, pz, ax, az, bx, bz);
  const d2 = sign(px, pz, bx, bz, cx, cz);
  const d3 = sign(px, pz, cx, cz, ax, az);
  if (!((d1 < 0 || d2 < 0 || d3 < 0) && (d1 > 0 || d2 > 0 || d3 > 0))) return true; // inside it
  const seg = (x1, z1, x2, z2) => {
    const dx = x2 - x1;
    const dz = z2 - z1;
    const t = Math.max(0, Math.min(1, ((px - x1) * dx + (pz - z1) * dz) / (dx * dx + dz * dz || 1)));
    return Math.hypot(px - x1 - t * dx, pz - z1 - t * dz);
  };
  return Math.min(seg(ax, az, bx, bz), seg(bx, bz, cx, cz), seg(cx, cz, ax, az)) < r;
}
// EVERYTHING DRAWN about a point, as triangles in the world: the land's tiles, the wood, the hall — every
// mesh the sun lights (the sky, the stars and the glows are unlit; sprites and points are no solid).
// Bucketed in plan, so a line asks only the triangles under it. (Taken as it stands when it is made:
// the gate and the door as they stand then.)
const CELL = 2;
function drawnAbout(x0, z0, reach) {
  scene.updateMatrixWorld(true);
  const tri = [];
  const owner = [];
  const m = new THREE.Matrix4();
  const corners = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()];
  scene.traverse((o) => {
    if (!o.isMesh || o.isSprite || !o.geometry?.attributes?.position) return;
    if (o.material?.isMeshBasicMaterial) return;
    for (let p = o; p; p = p.parent) if (!p.visible) return;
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
          corners[c].fromBufferAttribute(pos, index ? index.getX(i + c) : i + c).applyMatrix4(m);
          if (Math.abs(corners[c].x - x0) < reach && Math.abs(corners[c].z - z0) < reach) near = true;
        }
        if (!near) continue;
        for (const c of corners) tri.push(c.x, c.y, c.z);
        owner.push(name);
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
  // the first drawn thing on the line from P to E (Moller-Trumbore, the line's own length): { t, name } or null
  const hit = (P, E, leave = () => false) => {
    const dx = E.x - P.x;
    const dy = E.y - P.y;
    const dz = E.z - P.z;
    let first = null;
    under(P.x, P.z, E.x, E.z, (t) => {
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
      const sx = P.x - tri[b];
      const sy = P.y - tri[b + 1];
      const sz = P.z - tri[b + 2];
      const u = (sx * hx + sy * hy + sz * hz) * inv;
      if (u < 0 || u > 1) return;
      const qx = sy * e1z - sz * e1y;
      const qy = sz * e1x - sx * e1z;
      const qz = sx * e1y - sy * e1x;
      const w = (dx * qx + dy * qy + dz * qz) * inv;
      if (w < 0 || u + w > 1) return;
      const along = (e2x * qx + e2y * qy + e2z * qz) * inv;
      if (along < 0 || along > 1) return;
      if (!first || along < first.t) first = { t: along, name: owner[t] };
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
  // anything drawn but the land standing within r of (x, z) (in plan), between the heights lo and hi
  const standing = (x, z, r, lo, hi) => {
    const found = [];
    under(x - r, z - r, x + r, z + r, (t) => {
      if (owner[t].startsWith('terrain')) return;
      const b = t * 9;
      if (Math.max(tri[b + 1], tri[b + 4], tri[b + 7]) < lo || Math.min(tri[b + 1], tri[b + 4], tri[b + 7]) > hi) return;
      if (near2D(x, z, r, tri[b], tri[b + 2], tri[b + 3], tri[b + 5], tri[b + 6], tri[b + 8])) found.push(owner[t]);
    });
    return found;
  };
  return { count: owner.length, hit, land, standing };
}

// what the eye may not be in: the place's boxes (insides.boxes: the walls, the piers, the hall and its roof,
// the plinth — and the gate's and the door's while they are shut)
const inBox = (e) => insides.boxes.find((b) => e.x > b.minX + 1e-6 && e.x < b.maxX - 1e-6 && e.y > b.minY && e.y < b.maxY && e.z > b.minZ + 1e-6 && e.z < b.maxZ - 1e-6) ?? null;
const inRect = (r, x, z, pad = 0) => x > r.minX - pad && x < r.maxX + pad && z > r.minZ - pad && z < r.maxZ + pad;
// a man far off (a swing's man, out of every way)
const away = { pos: { x: GX + 60, y: terrainHeight(GX + 60, C.maxZ + 40), z: C.maxZ + 40 } };
const stepPlace = (seconds, man = away) => {
  for (let i = 0; i < Math.round(seconds / DT); i++) place.update(DT, man);
};

// ==================== 1. THE PLACE ====================
section('the PLACE (DESIGN §6)');
{
  const missing = ['id', 'group', 'post', 'bench', 'targets', 'ceremony', 'spots', 'within', 'update'].filter((k) => place[k] === undefined);
  want(missing.length === 0 && place.id === 'hall' && M.place === 'hall', `the PLACE lacks ${missing.join(', ') || 'nothing'}; its id ${place.id} (the site plan's ${M.place})`);
  const num = (o, keys) => !!o && keys.every((k) => Number.isFinite(o[k]));
  const { post, bench, ceremony } = place;
  want(num(post, ['x', 'y', 'z', 'facing']) && Math.abs(post.y - terrainHeight(post.x, post.z)) < 1e-9, `her post is ${JSON.stringify(post)} (its y the land there)`);
  want(num(bench, ['x', 'y', 'z', 'facing', 'radius']) && bench.room === place.room.id && insides.roomAt(bench.x, bench.y, bench.z)?.id === bench.room && Math.abs(bench.y - floor0) < 1e-9, `the bench is ${JSON.stringify(bench)} (in the room it names, on its floor)`);
  want(num(ceremony, ['x', 'y', 'z', 'facing']) && ceremony.x === M.ceremony.x && ceremony.z === M.ceremony.z && ceremony.facing === M.ceremony.facing && ceremony.side === M.ceremony.side && Math.abs(ceremony.y - terrainHeight(ceremony.x, ceremony.z)) < 1e-9, `the ceremony is ${JSON.stringify(ceremony)} (the site plan's ${JSON.stringify(M.ceremony)})`);
  // the targets: three straw men, each on the floor under it (its y), its pivot at its foot, unturned (the glue
  // tips it about the world's x and z as it is struck)
  want(place.targets.length === 3 && place.targets.every((t) => num(t, ['x', 'y', 'z', 'r', 'top']) && t.kind === 'straw' && t.pivot?.isObject3D), `the targets are ${place.targets.length}: ${JSON.stringify(place.targets.map((t) => [t.kind, t.x, t.z]))}`);
  for (const t of place.targets) {
    const floor = insides.groundAt(t.x, t.z, t.y + 0.5);
    const p = t.pivot.position;
    want(Math.abs(t.y - floor) < 1e-9 && Math.abs(p.x - t.x) < 1e-9 && Math.abs(p.y - t.y) < 1e-9 && Math.abs(p.z - t.z) < 1e-9 && t.pivot.rotation.x === 0 && t.pivot.rotation.y === 0 && t.pivot.rotation.z === 0, `the straw man at (${f2(t.x)}, ${f2(t.z)}): y ${f3(t.y)}, the floor there ${f3(floor)}; its pivot at (${f2(p.x)}, ${f3(p.y)}, ${f2(p.z)}), turned ${t.pivot.rotation.y}`);
  }
  const inHall = place.targets.filter((t) => insides.roomAt(t.x, t.y, t.z)?.id === place.room.id);
  const inCourt = place.targets.filter((t) => inRect(C, t.x, t.z, -0.5));
  want(inHall.length === 1 && inCourt.length === 2, `two straw men in the court (${inCourt.length}), one in the hall (${inHall.length})`);
  // the spots: the gate's and the door's, each with its words, its floor, its act
  const ids = place.spots.map((s) => s.id).join();
  want(ids === 'hall-gate,hall-door', `the spots are ${ids}`);
  for (const s of place.spots) {
    want(num(s, ['x', 'y', 'z', 'radius', 'raise']) && typeof s.act === 'function' && s.off === false && /^Step clear of the (gate|door) first\.$/.test(s.refused), `the spot ${s.id}: ${JSON.stringify({ ...s, act: typeof s.act })}`);
  }
  want(place.spots[0].label === 'open the gate' && place.spots[1].label === 'open the door', `shut at load, the spots say "${place.spots[0].label}" and "${place.spots[1].label}"`);
  // no light added: the hall is lit by the one room light, at its room's `light`
  want(countLights() === lightsBefore, `the place added ${countLights() - lightsBefore} light(s)`);
  // the world's own colliders untouched, the place's on the end of the list; ONE LEVEL: every one plain
  want(world.colliders.slice(0, had.colliders).every((c, i) => c === worldColliders[i]), "the world's own colliders were moved or changed");
  const tall = own.filter((c) => c.y0 !== undefined || c.y1 !== undefined);
  want(tall.length === 0, `ONE LEVEL: ${tall.length} of the place's colliders have heights`);
  want(own.filter((c) => c === place.gate.shutBox).length === 1 && own.filter((c) => c === place.door.shutBox).length === 1, "the gate's and the door's shut boxes are on the world's list, once each");
  // the insides: one room with its light, three floors, the eye's boxes
  const room = place.room;
  const L = room.light;
  want(insides.rooms.length === had.rooms + 1 && insides.rooms.at(-1) === room && room.id === 'hall-hall', `the rooms: ${insides.rooms.map((r) => r.id).join()}`);
  want(room.minX === inside.minX && room.maxX === inside.maxX && room.minZ === inside.minZ && room.maxZ === inside.maxZ && room.ceilY < H.ceiling && room.ceilY > floor0 + 3, `the room is the hall within its walls, its eye's ceiling ${f2(room.ceilY)} under the beams (${f2(H.ceiling)})`);
  want(L && inRect(room, L.x, L.z, -0.5) && L.y > floor0 + 1.5 && L.y < room.ceilY && L.intensity > 0, `the room's light ${JSON.stringify(L)}`);
  want(insides.surfaces.length === had.surfaces + 3, `the floors added: ${insides.surfaces.length - had.surfaces} (the hall's slab, the steps, the dais)`);
  want(insides.boxes.length - had.boxes === place.guard.length + 2 && place.guard.every((b) => insides.boxes.includes(b)) && insides.boxes.includes(place.gate.sightBox) && insides.boxes.includes(place.door.sightBox), `the eye's boxes: ${insides.boxes.length - had.boxes} added (the place's ${place.guard.length}, the gate's and the door's)`);
  // what is drawn: the shell and the swings throwing shadow, what is seen within dressed for an inside (fill
  // 0.5), the flames one unlit mesh, the halos one cloud of points
  const census = [];
  place.group.traverse((o) => (o.isMesh || o.isPoints) && census.push(o));
  const within = census.filter((o) => o.material === insideMaterial(0.5));
  const glows = census.filter((o) => o.material?.isMeshBasicMaterial);
  const points = census.filter((o) => o.isPoints);
  const nameOf = (o) => {
    for (let p = o; p; p = p.parent) if (p.name && p.name !== 'masters-hall') return p.name;
    return o.type;
  };
  const shell = census.filter((o) => nameOf(o) === 'hall-shell');
  const gate = census.filter((o) => nameOf(o) === 'hall-gate');
  const door = census.filter((o) => nameOf(o) === 'hall-door');
  want(shell.length === 1 && shell[0].castShadow && shell[0].receiveShadow, `the shell is ${shell.length} mesh(es), throwing shadow ${shell[0]?.castShadow}`);
  want(gate.length === 1 && gate[0].castShadow && door.length === 1 && door[0].castShadow, `the gate (${gate.length}) and the door (${door.length}) one mesh each, throwing shadow`);
  want(census.filter((o) => nameOf(o) === 'hall-within').every((o) => o.material === insideMaterial(0.5) && !o.castShadow) && within.length === 3, `what is seen within dressed for an inside, fill 0.5, throwing no shadow (${within.length} meshes: within, the hall's straw man, the door)`);
  want(glows.length === 1 && glows[0].name === 'hall-flames' && points.length === 1 && points[0].name === 'hall-halos', `the flames: ${glows.map((o) => o.name).join()} unlit; the halos: ${points.map((o) => o.name).join()}`);
  // within(): the court within its walls and the hall, nothing else
  const w = place.within;
  want(w(GX, (C.minZ + C.maxZ) / 2) && w(HX, (H.minZ + H.maxZ) / 2) && w(C.minX - T + 0.05, C.maxZ) && !w(GX, C.maxZ + T + 0.3) && !w(C.maxX + T + 0.3, C.minZ + 2) && !w(H.minX - 0.3, H.minZ + 1) && w(GX, C.maxZ + T + 0.3, 0, 0.5), 'within(): the court within its walls and the hall, nothing beyond them (but for the pad asked)');
  say(`post (${f2(post.x)}, ${f2(post.z)}) facing ${f2(post.facing)} on the land at ${f3(post.y)}; bench (${f2(bench.x)}, ${f2(bench.z)}) facing ${f2(bench.facing)} in ${bench.room}; ceremony (${ceremony.x}, ${ceremony.z}) facing ${ceremony.facing} side ${ceremony.side}`);
  say(`targets: ${place.targets.map((t) => `(${f2(t.x)}, ${f3(t.y)}, ${f2(t.z)})`).join(' ')}; spots: ${place.spots.map((s) => `${s.id} (${f2(s.x)}, ${f3(s.y)}, ${f2(s.z)}) r ${s.radius}`).join('; ')}`);
  say(`room ${room.id} [${room.minX}, ${room.maxX}] × [${room.minZ}, ${room.maxZ}] ceilY ${f2(room.ceilY)} dist ${room.dist}, its light ${L ? `(${f2(L.x)}, ${f2(L.y)}, ${f2(L.z)}) ${L.intensity}` : 'none'}; ${own.length} plain colliders; ${census.length} meshes and points`);
}

// ==================== 2. THE LAND ====================
section('the land: the hall’s floor, the footings, the court’s ground, the steps');
{
  const over = (x, z) => Math.max(terrainHeight(x, z), landHeight(x, z), surfaceHeight(x, z));
  const under = (x, z) => Math.min(terrainHeight(x, z), landHeight(x, z), surfaceHeight(x, z));
  // the hall's floor: the site plan's — the highest land under the hall + 0.3 (floors.js can only RAISE the ground)
  let hi = -Infinity;
  for (let x = H.minX; x <= H.maxX + 1e-9; x += 0.1) for (let z = H.minZ; z <= H.maxZ + 1e-9; z += 0.1) hi = Math.max(hi, over(x, z));
  want(floor0 === M.hall.floor && floor0 >= hi + 0.3 - 0.005 && floor0 <= hi + 0.3 + 0.05, `the hall's floor ${f3(floor0)} (the site plan's ${M.hall.floor}); the highest land under it ${f3(hi)}`);
  // every bay of wall and every pier: its footing under the land along both its faces, its top 2.7 over the
  // highest of it (the coping's crown, 0.15 over the wall's top; a pier's cap 0.62 over its own)
  let worstFoot = Infinity;
  let worstTop = Infinity;
  const bad = [];
  for (const b of place.wallTops) {
    let lo = Infinity;
    let top = -Infinity;
    const pad = b.along === 'pier' ? 0 : 0.35;
    for (let x = b.minX - (b.along === 'z' ? pad : 0); x <= b.maxX + (b.along === 'z' ? pad : 0) + 1e-9; x += 0.1)
      for (let z = b.minZ - (b.along !== 'z' ? pad : 0); z <= b.maxZ + (b.along !== 'z' ? pad : 0) + 1e-9; z += 0.1) {
        lo = Math.min(lo, under(x, z));
        top = Math.max(top, over(x, z));
      }
    const sunk = lo - b.foot;
    const tallest = b.top - (b.along === 'pier' ? 0.62 + 0.45 : 0.15) - top;
    worstFoot = Math.min(worstFoot, sunk);
    worstTop = Math.min(worstTop, tallest);
    if (sunk < 0.3 || tallest < 2.7 - 1e-6) bad.push(`${b.along} [${f2(b.minX)}, ${f2(b.maxX)}] × [${f2(b.minZ)}, ${f2(b.maxZ)}]: foot ${f2(sunk)} under the land, top ${f2(tallest)} over it`);
  }
  want(bad.length === 0, `walls and piers: ${bad.join('; ')}`);
  // the hall's plinth: its foot under the land about it
  let plinthLo = Infinity;
  for (let x = H.minX - 0.4; x <= H.maxX + 0.4 + 1e-9; x += 0.2) for (let z = H.minZ - 0.4; z <= H.maxZ + 0.4 + 1e-9; z += 0.2) plinthLo = Math.min(plinthLo, under(x, z));
  want(H.plinthFoot < plinthLo - 0.3, `the plinth's foot ${f3(H.plinthFoot)}, the lowest land about it ${f3(plinthLo)}`);
  // the court keeps the land: off the steps, its ground is the land, bit for bit, from any height
  const steps = H.steps;
  let n = 0;
  let differ = 0;
  let apart = 0;
  for (let x = C.minX + 0.05; x < C.maxX; x += 0.137) {
    for (let z = C.minZ + 0.05; z < C.maxZ; z += 0.141) {
      if (x > steps.minX - 0.3 && x < steps.maxX + 0.3 && z < steps.maxZ) continue; // (the steps and their cheeks)
      n++;
      for (const fromY of [undefined, 0, 2, 100]) if (insides.groundAt(x, z, fromY) !== terrainHeight(x, z)) differ++;
      apart = Math.max(apart, Math.abs(surfaceHeight(x, z) - terrainHeight(x, z)));
    }
  }
  want(differ === 0, `the court's ground is not the land at ${differ} of ${n * 4} asks`);
  want(apart < 0.12, `the land as drawn stands ${f3(apart)} off the walked land in the court (his feet would sink or float)`);
  // ...and the land as drawn under the hall's floor everywhere within (no turf through the flags)
  let poke = -Infinity;
  for (let x = inside.minX; x <= inside.maxX + 1e-9; x += 0.2) for (let z = inside.minZ; z <= inside.maxZ + 1e-9; z += 0.2) poke = Math.max(poke, over(x, z) - floor0);
  want(poke < -0.1, `the land comes to ${f3(poke)} of the hall's floor`);
  // the steps: from the hall's floor at the door's sill down to under the land at their foot; smooth to walk
  let toeOver = Infinity;
  for (let x = steps.minX; x <= steps.maxX + 1e-9; x += 0.1) toeOver = Math.min(toeOver, terrainHeight(x, steps.maxZ) - steps.y1);
  let jump = 0;
  for (let x = steps.minX + 0.2; x < steps.maxX; x += 0.4) {
    let prev = insides.groundAt(x, steps.minZ - 0.3, floor0 + 0.5);
    for (let z = steps.minZ - 0.3; z <= steps.maxZ + 0.8 + 1e-9; z += 0.05) {
      const g = insides.groundAt(x, z, prev + 0.5);
      jump = Math.max(jump, Math.abs(g - prev));
      prev = g;
    }
  }
  want(steps.y0 === floor0 && toeOver > 0.02 && jump < 0.05, `the steps: from ${f3(steps.y0)} down to ${f3(steps.y1)}, their toe ${f3(toeOver)} under the land at their foot; the most the ground moves in 0.05 down them ${f3(jump)}`);
  // the dais: a step up, no more than a man steps without a leap
  const d = H.dais;
  const up = insides.groundAt((d.minX + d.maxX) / 2, d.maxZ - 0.1, floor0 + 0.5) - insides.groundAt((d.minX + d.maxX) / 2, d.maxZ + 0.1, floor0 + 0.5);
  want(Math.abs(up - 0.3) < 1e-9 && up <= insides.STEP, `the dais stands ${f3(up)} over the floor (a man steps ${insides.STEP})`);
  say(`the hall's floor ${f3(floor0)} = the highest land under it ${f3(hi)} + 0.3 (to the mason's 5 cm); walls and piers sunk ${f2(worstFoot)} or more under the land, ${f2(worstTop)} or more over its highest; the plinth's foot ${f2(plinthLo - H.plinthFoot)} under it`);
  say(`the court's ground the land at all ${n} points (the land as drawn within ${f3(apart)} of it); the steps ${f2(steps.maxZ - steps.minZ)} long, ${f3(steps.y0 - steps.y1)} down, their toe ${f3(toeOver)} under the land; the dais ${f2(up)} up`);
}

// ==================== 2b. WHAT IS DRAWN, KEPT ====================
section('what is drawn, kept: by the colliders at a man’s height, by the eye’s boxes over his head');
{
  // every corner, every edge's middle and every middle of the triangles of the place's solid things: the
  // shell, what is within, the straw men (not the gate and the door: theirs are the swings' boxes, proved
  // below; not the flames and the halos, which are light)
  place.group.updateMatrixWorld(true);
  const pts = [];
  const v = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()];
  const nameOf = (o) => {
    for (let p = o; p; p = p.parent) if (p.name && p.name !== 'masters-hall') return p.name;
    return o.type;
  };
  place.group.traverse((o) => {
    if (!o.isMesh || !/^hall-(shell|within|straw-man)$/.test(nameOf(o))) return;
    const shell = nameOf(o) === 'hall-shell';
    const pos = o.geometry.attributes.position;
    const index = o.geometry.index;
    const n = index ? index.count : pos.count;
    for (let i = 0; i + 2 < n; i += 3) {
      for (let c = 0; c < 3; c++) v[c].fromBufferAttribute(pos, index ? index.getX(i + c) : i + c).applyMatrix4(o.matrixWorld);
      for (const [a, b, c] of [[1, 0, 0], [0, 1, 0], [0, 0, 1], [0.5, 0.5, 0], [0, 0.5, 0.5], [0.5, 0, 0.5], [1 / 3, 1 / 3, 1 / 3]])
        pts.push({ shell, x: v[0].x * a + v[1].x * b + v[2].x * c, y: v[0].y * a + v[1].y * b + v[2].y * c, z: v[0].z * a + v[1].z * b + v[2].z * c });
    }
  });
  // the ground under a point: the highest a man can stand within a hand of it (the dais's lip, a step's nose)
  const groundBy = (x, z, y) => {
    let g = -Infinity;
    for (const dx of [-0.1, 0, 0.1]) for (const dz of [-0.1, 0, 0.1]) g = Math.max(g, insides.groundAt(x + dx, z + dz, y + 0.02));
    return g;
  };
  // A HAND: his girth (0.35) is wider than he is drawn, so a thing proud of a collider by no more than this —
  // a sill, a hanging, a leaf of the vine — is brushed, never walked through; and the eye in anything proud of
  // a box by no more than this sees nothing of it (its faces all turned away) and nothing it hides
  const HAND = 0.15;
  const toBox = (p, b) => Math.hypot(Math.max(b.minX - p.x, 0, p.x - b.maxX), Math.max(b.minY - p.y, 0, p.y - b.maxY), Math.max(b.minZ - p.z, 0, p.z - b.maxZ));
  const where = (list) => [...new Set(list.map((p) => `(${p.x.toFixed(1)}, ${p.y.toFixed(1)}, ${p.z.toFixed(1)})`))].slice(0, 6).join(' ');
  let body = 0;
  let over = 0;
  const loose = [];
  const open = [];
  for (const p of pts) {
    const up = p.y - groundBy(p.x, p.z, p.y);
    // at a man's height (over his ankles, under the top of his head): kept by a collider
    if (up > 0.15 && up < 1.75) {
      body++;
      if (!solidAt(world.colliders, p.x, p.z, HAND)) loose.push(p);
    }
    // the shell over his head, where the eye goes: kept by an eye's box (what is lower — the bench, the
    // braziers, the steps' cheeks — the eye may look over)
    if (p.shell && up > 1.2) {
      over++;
      if (!insides.boxes.some((b) => toBox(p, b) <= HAND)) open.push(p);
    }
  }
  want(body > 10000 && loose.length === 0, `${loose.length} of ${body} points of what is drawn at a man's height stand out of every collider by more than a hand: ${where(loose)}`);
  want(over > 10000 && open.length === 0, `${open.length} of ${over} points of the shell over his head stand out of every eye's box by more than a hand: ${where(open)}`);
  say(`${body} points of what is drawn at a man's height, every one within a hand (${HAND}) of a collider; ${over} of the shell over his head, every one within a hand of an eye's box`);
}

// ==================== 2c. HER CHAIR'S FLAME ====================
section('her chair’s flame: gold on the cloth, never an upright crossed by a bar');
{
  // No religion anywhere (the owner, 2026-12-07): the gold on her great chair's back was an upright crossed high by
  // a shorter bar — a cross. It is her flame. Found in what is drawn within the hall by its color (hall.js GOLD),
  // on the chair's back (hall.js: the chair stands on the dais at the hall's middle, 0.95 in from the dais's back;
  // its cloth's face 0.185 before the chair's middle, the gold proud of it; its gilt finials, higher, are not on
  // the cloth), and laid flat on the cloth's plane as cells of 5 mm.
  const d = H.dais;
  const cx = (H.minX + H.maxX) / 2;
  const cz = d.minZ + 0.95;
  const GOLD = new THREE.Color(0xc9a14a); // hall.js GOLD (bodies.js: her net)
  const CELL = 0.005;
  const [x0, y0] = [cx - 0.3, d.y + 0.5];
  const [nx, ny] = [Math.round(0.6 / CELL), Math.round(1.32 / CELL)];
  const on = new Uint8Array(nx * ny);
  const tri = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()];
  let golds = 0;
  place.group.updateMatrixWorld(true);
  place.group.getObjectByName('hall-within').traverse((o) => {
    if (!o.isMesh) return;
    const pos = o.geometry.attributes.position;
    const col = o.geometry.attributes.color;
    if (!col) return;
    for (let i = 0; i + 2 < pos.count; i += 3) {
      if (Math.abs(col.getX(i) - GOLD.r) > 1e-4 || Math.abs(col.getY(i) - GOLD.g) > 1e-4 || Math.abs(col.getZ(i) - GOLD.b) > 1e-4) continue;
      for (let c = 0; c < 3; c++) tri[c].fromBufferAttribute(pos, i + c).applyMatrix4(o.matrixWorld);
      const [a, b, c] = tri;
      const mx = (a.x + b.x + c.x) / 3;
      const my = (a.y + b.y + c.y) / 3;
      const mz = (a.z + b.z + c.z) / 3;
      if (Math.abs(mx - cx) > 0.3 || my < d.y + 0.5 || my > d.y + 1.82 || mz < cz - 0.2 || mz > cz - 0.17) continue;
      golds++;
      const area = (b.x - a.x) * (c.y - a.y) - (c.x - a.x) * (b.y - a.y);
      if (Math.abs(area) < 1e-9) continue; // (an edge-on face: its side)
      for (let j = 0; j < ny; j++) {
        const py = y0 + (j + 0.5) * CELL;
        for (let k = 0; k < nx; k++) {
          const px = x0 + (k + 0.5) * CELL;
          const w0 = (b.x - px) * (c.y - py) - (c.x - px) * (b.y - py);
          const w1 = (c.x - px) * (a.y - py) - (a.x - px) * (c.y - py);
          const w2 = (a.x - px) * (b.y - py) - (b.x - px) * (a.y - py);
          if ((w0 >= 0 && w1 >= 0 && w2 >= 0) || (w0 <= 0 && w1 <= 0 && w2 <= 0)) on[j * nx + k] = 1;
        }
      }
    }
  });
  // its shape: the width of each row, its extent, and how much of its outline's convex hull it fills
  const rows = [];
  const pts = [];
  let cells = 0;
  let [lo, hi, left, right] = [Infinity, -Infinity, Infinity, -Infinity];
  for (let j = 0; j < ny; j++) {
    let n = 0;
    for (let k = 0; k < nx; k++) {
      if (!on[j * nx + k]) continue;
      n++;
      [lo, hi, left, right] = [Math.min(lo, j), Math.max(hi, j), Math.min(left, k), Math.max(right, k)];
      pts.push([k, j], [k + 1, j], [k, j + 1], [k + 1, j + 1]);
    }
    rows.push(n * CELL);
    cells += n;
  }
  const area = cells * CELL * CELL;
  const width = (right - left + 1) * CELL;
  const height = (hi - lo + 1) * CELL;
  // the convex hull of the cells' corners (Andrew's monotone chain) and its area
  const P = [...new Map(pts.map((p) => [`${p[0]},${p[1]}`, p])).values()].sort((p, q) => p[0] - q[0] || p[1] - q[1]);
  const cross = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const half = (list) => {
    const h = [];
    for (const p of list) {
      while (h.length >= 2 && cross(h[h.length - 2], h[h.length - 1], p) <= 0) h.pop();
      h.push(p);
    }
    return h.slice(0, -1);
  };
  const ring = P.length > 2 ? [...half(P), ...half([...P].reverse())] : [];
  const hullArea = (Math.abs(ring.reduce((s, p, i) => s + cross([0, 0], p, ring[(i + 1) % ring.length]), 0)) / 2) * CELL * CELL;
  const solidity = hullArea ? area / hullArea : 0;
  // A CROSS is an upright crossed by a bar: going up it, the width jumps at least twice over from one row to the
  // next where the bar begins, and back where it ends. A flame widens and narrows row by row. (Rows narrower than a
  // quarter of the widest — the very tip and foot — are left out: there one cell more is twice as wide.)
  const widest = Math.max(...rows);
  const jumps = [];
  for (let j = 1; j < ny; j++) {
    const [a, b] = [rows[j - 1], rows[j]];
    if (Math.min(a, b) < widest / 4) continue;
    if (Math.max(a, b) / Math.min(a, b) >= 2) jumps.push(f3(y0 + j * CELL - d.y));
  }
  want(golds > 0 && area > 0.02, `her chair's back shows ${golds} gold triangles, ${area.toFixed(4)} m² of gold on its cloth (her flame is gone?)`);
  want(width >= 0.2 && width <= 0.28 && height >= 0.4 && height <= 0.5, `the gold on her chair is ${f3(width)} wide and ${f3(height)} high (her flame fills the cloth's middle as the old gold did: about 0.24 by 0.45)`);
  want(jumps.length === 0, `the gold on her chair is an upright crossed by a bar: its width jumps twice over at ${jumps.join(', ')} over the dais (a cross; it must read as a flame)`);
  want(solidity >= 0.8, `the gold on her chair fills only ${solidity.toFixed(2)} of its outline's hull (arms reaching out from a stem, as a cross's do; a flame is a full tongue: at least 0.8)`);
  say(`her chair's flame: ${golds} gold triangles, ${f3(width)} by ${f3(height)} on the cloth, ${area.toFixed(4)} m², filling ${solidity.toFixed(2)} of its hull; ${jumps.length ? `its width jumps twice over at ${jumps.join(', ')}` : 'no row-to-row jump of its width (no bar across an upright)'}`);
}

// ==================== 3. HER BRAZIER ====================
section('her brazier, against the solids bodies.node.mjs stands her before (STATIONS.basilia)');
{
  const B = STATIONS.basilia.brazier;
  const post = place.post;
  // her frame (chore.stations.js): origin at her feet, +z before her, +x her LEFT
  const f = post.facing;
  const toHer = (x, y, z) => {
    const dx = x - post.x;
    const dz = z - post.z;
    return { x: dx * Math.cos(f) - dz * Math.sin(f), y: y - post.y, z: dx * Math.sin(f) + dz * Math.cos(f) };
  };
  // bodies.node.mjs's solids, as it builds them from STATIONS: the bowl, the stand, the foot
  const r2 = (p) => p.x * p.x + (p.z - B.ahead) * (p.z - B.ahead);
  const solid = {
    bowl: (p) => p.y > B.rimUp - B.depth && p.y < B.rimUp && r2(p) < B.radius * B.radius,
    stand: (p) => p.y >= 0.15 && p.y < B.rimUp - B.depth && r2(p) < 0.15 * 0.15,
    foot: (p) => p.y < 0.15 && p.z > B.clear && r2(p) < 0.3 * 0.3,
  };
  // a corner of the brazier is in them if it is, or a hair (4 mm) off it is: on a solid's own face counts in
  const HAIR = 0.004;
  const offs = [];
  for (const a of [-HAIR, 0, HAIR]) for (const b of [-HAIR, 0, HAIR]) for (const c of [-HAIR, 0, HAIR]) offs.push([a, b, c]);
  const inSolids = (p) => offs.some(([a, b, c]) => Object.values(solid).some((s) => s({ x: p.x + a, y: p.y + b, z: p.z + c })));
  // everything of the shell about the bowl: from under her floor to well over the rim, within 0.6 of its middle
  const shell = place.group.getObjectByName('hall-shell');
  const tri = worldTriangles(shell);
  const bz = place.brazier;
  let corners = 0;
  const out = [];
  let top = -Infinity;
  let wide = 0;
  for (let i = 0; i < tri.length; i += 3) {
    const [x, y, z] = [tri[i], tri[i + 1], tri[i + 2]];
    if (Math.hypot(x - bz.x, z - bz.z) > 0.6 || y < post.y - 0.8 || y > post.y + 1.5) continue;
    const p = toHer(x, y, z);
    corners++;
    if (!inSolids(p)) out.push(`(${f3(p.x)}, ${f3(p.y)}, ${f3(p.z)})`);
    top = Math.max(top, p.y);
    if (Math.abs(p.y - B.rimUp) < 0.03) wide = Math.max(wide, Math.sqrt(r2(p)));
  }
  want(corners > 50 && out.length === 0, `of the brazier's ${corners} corners, ${out.length} stand outside the solids her body is kept from (in her frame): ${[...new Set(out)].slice(0, 6).join(' ')}`);
  // ...and it fills them where her hands go: its rim at the rim's height, as wide as the bowl
  want(Math.abs(top - B.rimUp) < 0.005 && wide > B.radius - 0.01, `the bowl's rim stands ${f3(top)} over her floor (STATIONS ${B.rimUp}), ${f3(wide)} out from its middle (${B.radius})`);
  want(Math.abs(bz.rim - (post.y + B.rimUp)) < 1e-9 && Math.abs(Math.hypot(bz.x - post.x, bz.z - post.z) - B.ahead) < 1e-9, `the brazier's middle ${f3(Math.hypot(bz.x - post.x, bz.z - post.z))} before her feet (${B.ahead}), its rim at ${f3(bz.rim - post.y)} over her floor`);
  // the flames: within the bowl, under her hands (0.13 over the rim at their lowest) at the tallest flicker
  const glow = place.group.getObjectByName('hall-flames');
  const man = { pos: { x: post.x + 2, y: post.y, z: post.z + 2 } };
  let flameTop = -Infinity;
  let flameOut = 0;
  const pos = glow.geometry.attributes.position;
  for (let k = 0; k < 600; k++) {
    place.update(DT, man);
    if (k % 3) continue;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      if (Math.hypot(x - bz.x, z - bz.z) > 0.6) continue;
      const p = toHer(x, pos.getY(i), z);
      flameTop = Math.max(flameTop, p.y);
      if (Math.sqrt(r2(p)) > B.radius - 0.02) flameOut++;
    }
  }
  want(flameTop < B.rimUp + 0.13 && flameTop <= bz.flameTop - post.y + 1e-6 && flameOut === 0, `her flames reach ${f3(flameTop)} over her floor (her hands at ${f2(B.rimUp + 0.13)} at their lowest; the place says ${f3(bz.flameTop - post.y)}); ${flameOut} corners outside the bowl`);
  say(`her brazier: ${corners} corners, every one inside the solids bodies.node.mjs keeps her body from; its rim ${f3(top)} over her floor and ${f3(wide)} wide (STATIONS: ${B.rimUp}, ${B.radius}); its flames at most ${f3(flameTop)} (her hands from ${f2(B.rimUp + 0.13)})`);
}

// ==================== 4. THE WALK ====================
section('the walk: in from the path’s mouth, about the court and the hall, and out');
// the eye, wherever it is: never in a box of the place's, never under the land (as walked and as drawn) out of
// doors, never crowded out in the court; in the hall in its room and under its ceiling
const eye = { seen: 0, inBox: 0, inBoxAt: null, low: Infinity, lowAt: null, crowded: 0, crowdedAt: new Set(), roomOut: 0, roomOutAt: null, run: 0, runAt: null, longest: 0, longestAt: null, passing: 0, deep: 0, deepAt: null };
// (The eye on the move — swung by a glide as he walks at a wall — is drawn in to the wall's face by camera.js's
// guard EASED in, at 20 a second, after a line that is shortening as it swings: it may graze into a wall for a
// moment. That is camera.js's way everywhere (a house of the village the same), and is counted as it passes,
// with how deep it went: told, not a fault of the place's. AT REST the eye is never in a wall: that is the
// place's boxes, and a fault.)
const howDeep = (e, b) => Math.min(e.x - b.minX, b.maxX - e.x, e.z - b.minZ, b.maxZ - e.z, e.y - b.minY, b.maxY - e.y);
let drawn = null; // (made below: everything drawn about the place)
function lookAtEye(where, { crowdOk = false, moving = false } = {}) {
  const e = cam.position;
  eye.seen++;
  const b = inBox(e);
  const at = () => `${where}: (${f2(e.x)}, ${f2(e.y)}, ${f2(e.z)}) in [${f2(b.minX)}, ${f2(b.maxX)}] × [${f2(b.minY)}, ${f2(b.maxY)}] × [${f2(b.minZ)}, ${f2(b.maxZ)}]`;
  if (b && moving) {
    eye.passing++;
    if (eye.run++ === 0) eye.runAt = at();
    if (eye.run > eye.longest) {
      eye.longest = eye.run;
      eye.longestAt = eye.runAt;
    }
    if (howDeep(e, b) > eye.deep) {
      eye.deep = howDeep(e, b);
      eye.deepAt = at();
    }
  } else if (b) {
    eye.inBox++;
    eye.inBoxAt ??= at();
  } else eye.run = 0;
  const room = insides.roomAt(player.pos.x, player.pos.y, player.pos.z);
  if (room && orbit.indoors() > 0.99) {
    if (!(e.x >= room.minX && e.x <= room.maxX && e.z >= room.minZ && e.z <= room.maxZ && e.y <= room.ceilY + 1e-9 && e.y > floor0)) {
      eye.roomOut++;
      eye.roomOutAt ??= `${where}: (${f2(e.x)}, ${f2(e.y)}, ${f2(e.z)})`;
    }
  } else if (!inRect(H, e.x, e.z)) {
    const over = Math.min(e.y - terrainHeight(e.x, e.z), e.y - surfaceHeight(e.x, e.z), drawn ? e.y - drawn.land(e.x, e.z) : Infinity);
    if (over < eye.low) {
      eye.low = over;
      eye.lowAt = `${where}: (${f2(e.x)}, ${f2(e.y)}, ${f2(e.z)})`;
    }
  }
  if (orbit.crowded() && !crowdOk) {
    eye.crowded++;
    eye.crowdedAt.add(where);
  }
}
// the world stepped: him, the eye on him, the place (its gate, its door, its flames)
function stepWorld() {
  player.update(DT, orbit.getYaw(), solids);
  orbit.update(DT, player.pos);
  place.update(DT, player);
}
// walked through points: arrived or not, and the worst of the way
function walk(points, seconds, what, { crowdOk = false } = {}) {
  let arrived = false;
  player.walkRoute(points, () => (arrived = true));
  const way = { arrived: false, rise: 0, drop: 0, deep: 0, feet: 0, off: 0, frames: 0 };
  let prev = player.pos.y;
  let glide = 0;
  for (let i = 0; i < Math.round(seconds / DT) && !arrived; i++) {
    // the eye swung about him as he goes (as a man's mouse would): round, up and down, in and out
    if (i % 90 === 0) {
      glide++;
      orbit.glideTo(orbit.getYaw() + 1.3, [0.05, 0.45, 1.0, -0.08][glide % 4], 1.2, [4, 7, 10][glide % 3]);
    }
    stepWorld();
    way.frames++;
    way.rise = Math.max(way.rise, player.pos.y - prev);
    way.drop = Math.min(way.drop, player.pos.y - prev);
    prev = player.pos.y;
    // how deep he stands in anything solid: the most a girth less than his own still finds something
    for (const depth of [0.02, 0.05, 0.1]) if (solidAt(solids, player.pos.x, player.pos.z, RADIUS - depth)) way.deep = Math.max(way.deep, depth);
    if (!player.airborne) way.feet = Math.max(way.feet, Math.abs(player.pos.y - player.groundAt(player.pos.x, player.pos.z, player.pos.y + 0.5)));
    if (REALM_BOUND.clamp({ x: player.pos.x, z: player.pos.z })) way.off++;
    lookAtEye(what, { crowdOk, moving: true });
  }
  eye.run = 0;
  player.walkRoute([], () => {});
  way.arrived = arrived;
  return way;
}
// E where he stands: main.js's chooser over the world's spots and the place's
const choose = chooser({ interactables: [...place.spots, ...world.interactables], hovelInterior: world.hovelInterior }, player);
const beforeOf = (p, d) => ({ x: p.x + Math.sin(p.facing) * d, z: p.z + Math.cos(p.facing) * d });
{
  // everything drawn about the place and its path (the land, the wood, the hall), and the land as drawn
  drawn = drawnAbout((M.mouth.x + M.x) / 2, (M.mouth.z + M.z) / 2, Math.hypot(M.mouth.x - M.x, M.mouth.z - M.z) / 2 + 40);
  // the instrument first: it sees a court wall, the hall, the land and a trunk of the wood when a line goes
  // through them, and nothing on a line through the open air of the court
  const g = (x, z, up) => ({ x, y: terrainHeight(x, z) + up, z });
  const through = (a, b) => drawn.hit(a, b)?.name ?? null;
  const trunk = world.masterwoods.trees.find((t) => Math.hypot(t.x - M.x, t.z - M.z) < 45 && world.masterwoods.colliders.some((c) => Math.hypot(c.x - t.x, c.z - t.z) < 0.01));
  const wall = through(g(C.minX + 1, -108, 1.2), g(C.minX - T - 1, -108, 1.2));
  const hall = through(g(HX + 3, C.minZ + 2, 1.5), { x: HX + 3, y: floor0 + 1.5, z: H.minZ + 2 });
  const land = through(g(-40, -108, 1), g(-39, -108, -1)); // (off the walk of flags)
  const tree = trunk ? through(g(trunk.x - 2, trunk.z, 1), g(trunk.x + 2, trunk.z, 1)) : null;
  const air = through(g(-43, -112, 1.4), g(-43 - 4, -109, 3));
  want(/hall-shell/.test(wall ?? '') && /hall-shell/.test(hall ?? '') && /^terrain/.test(land ?? '') && /masterwoods/.test(tree ?? '') && air === null, `the line test is blind: through a court wall ${wall}, the hall ${hall}, into the land ${land}, through a trunk ${tree}, through the court's air ${air}`);
  say(`${drawn.count} drawn triangles about the place and its path (a line through a court wall meets ${wall?.split(' < ')[0]}, into the land ${land?.split(' < ')[0]}, through a trunk ${tree?.split(' < ')[0]}; through the court's air nothing)`);

  const end = { x: M.path.at(-1)[0], z: M.path.at(-1)[1] };
  const post = place.post;
  const [tA, tB, tH] = place.targets;
  const sec = { rise: 0, drop: 0, deep: 0, feet: 0, off: 0, frames: 0 };
  const add = (w) => {
    sec.rise = Math.max(sec.rise, w.rise);
    sec.drop = Math.min(sec.drop, w.drop);
    sec.deep = Math.max(sec.deep, w.deep);
    sec.feet = Math.max(sec.feet, w.feet);
    sec.off += w.off;
    sec.frames += w.frames;
  };
  const leg = (what, points, seconds, opts) => {
    const w = walk(points, seconds, what, opts);
    add(w);
    const last = points.at(-1);
    const there = Math.hypot(player.pos.x - last.x, player.pos.z - last.z);
    want(w.arrived && there < 0.3, `he did not get ${what}: stopped at (${f2(player.pos.x)}, ${f2(player.pos.z)}), ${f2(there)} short`);
    return w;
  };
  const press = (id, what) => {
    const s = choose();
    want(s?.id === id, `E ${what}: ${s?.id ?? 'nothing'} offered, not ${id}`);
    return s ? s.act(player) : null;
  };
  player.respawn(M.mouth.x, M.mouth.z);
  orbit.setView(Math.atan2(M.mouth.x - end.x, M.mouth.z - end.z), 0.35, 7); // (behind him as he sets off)
  orbit.snap();
  leg('in along the path from its mouth', M.path.map(([x, z]) => ({ x, z })), 40);
  leg('to the gate', [{ x: GX, z: C.maxZ + T + 1.2 }], 10);
  // the gate shut: he is stopped at its face
  let w = walk([{ x: GX, z: C.maxZ - 2 }], 3, 'at the shut gate', { crowdOk: true });
  add(w);
  want(!w.arrived && Math.abs(player.pos.z - (C.maxZ + T + RADIUS)) < 0.03, `the shut gate stops him at its face: ${f3(player.pos.z - (C.maxZ + T))} out from it (his girth ${RADIUS})`);
  say(`the shut gate: he stopped ${f3(player.pos.z - (C.maxZ + T))} out from its face`);
  want(press('hall-gate', 'before the shut gate') === true && place.gate.state === 'opening', `the gate opens (${place.gate.state})`);
  for (let i = 0; i < 130; i++) stepWorld();
  want(place.gate.state === 'open', `the gate stood open after 2.2 s (${place.gate.state})`);
  leg('in through the gate and down the walk', [{ x: GX, z: C.maxZ - 4 }], 10);
  leg('before her, across her brazier', [{ x: -47.5, z: -108.5 }, beforeOf(post, 1.9)], 12);
  leg('before the first straw man', [{ x: tB.x + 1.5, z: tB.z }], 10);
  leg('before the second straw man', [{ x: tA.x + 1.5, z: tA.z }], 10);
  leg('to the stone bench by the sunny wall', [{ x: -41, z: -108 }, { x: C.maxX - 0.46 - 0.03 - RADIUS - 0.25, z: -112.5 }], 14);
  leg('to the foot of the steps', [{ x: HX, z: H.steps.maxZ + 0.6 }], 10);
  // up the steps to the shut door: stopped at its face, on the steps
  w = walk([{ x: HX, z: inside.maxZ - 2 }], 4, 'up the steps to the shut door', { crowdOk: true });
  add(w);
  const onSteps = Math.abs(player.pos.y - insides.groundAt(player.pos.x, player.pos.z, player.pos.y + 0.5)) < 1e-9 && player.pos.y > floor0 - 0.3;
  want(!w.arrived && Math.abs(player.pos.z - (H.door.z1 + RADIUS)) < 0.03 && onSteps, `the shut door stops him at its face: ${f3(player.pos.z - H.door.z1)} out from it, on the steps at ${f3(player.pos.y)} (the floor within ${f3(floor0)})`);
  say(`the shut door: he stopped ${f3(player.pos.z - H.door.z1)} out from its face, on the top of the steps (y ${f3(player.pos.y)})`);
  want(press('hall-door', 'at the top of the steps') === true && place.door.state === 'opening', `the door opens (${place.door.state})`);
  for (let i = 0; i < 110; i++) stepWorld();
  want(place.door.state === 'open', `the door stood open after 1.8 s (${place.door.state})`);
  leg('in at the door to the middle of the hall', [{ x: HX, z: inside.maxZ - 2.2 }], 10);
  want(Math.abs(player.pos.y - floor0) < 1e-9 && insides.roomAt(player.pos.x, player.pos.y, player.pos.z)?.id === place.room.id, `in the hall he stands on its floor (${f3(player.pos.y)}) in its room`);
  const d = H.dais;
  leg('up onto the dais, beside her chair', [{ x: HX + 1.5, z: inside.maxZ - 5 }, { x: HX + 1.0, z: d.minZ + 0.6 }], 12);
  want(Math.abs(player.pos.y - d.y) < 1e-9, `on the dais he stands at ${f3(player.pos.y)} (its floor ${f3(d.y)})`);
  leg('down off the dais to the device bench', [{ x: HX + 3, z: d.maxZ + 1.2 }, { x: place.bench.x, z: place.bench.z }], 12);
  want(Math.abs(player.pos.y - floor0) < 1e-9 && !solidAt(solids, place.bench.x, place.bench.z, RADIUS) && insides.roomAt(place.bench.x, floor0, place.bench.z)?.id === place.bench.room, 'the bench: he stands there clear of everything, on the floor, in its room');
  leg('before the straw man of the hall', [{ x: HX + 1, z: inside.maxZ - 1.8 }, { x: tH.x + 1.5, z: tH.z }], 14);
  leg('out at the door and down the steps', [{ x: HX, z: inside.maxZ - 1.2 }, { x: HX, z: H.door.z1 + 0.8 }], 10);
  want(press('hall-door', 'on the steps, the door open') === true && place.door.state === 'closing', `the door shuts behind him (${place.door.state})`);
  leg('down the steps and back up the walk', [{ x: HX, z: H.steps.maxZ + 0.8 }, { x: GX, z: C.maxZ - 3 }], 12);
  leg('out through the gate', [{ x: GX, z: C.maxZ + T + 1.0 }], 8);
  want(place.door.state === 'shut', `the door is shut (${place.door.state})`);
  want(press('hall-gate', 'outside the open gate') === true && place.gate.state === 'closing', `the gate shuts behind him (${place.gate.state})`);
  for (let i = 0; i < 130; i++) stepWorld();
  want(place.gate.state === 'shut', `the gate is shut (${place.gate.state})`);
  leg('back along the path to its mouth', [end, ...M.path.slice(0, -1).reverse().map(([x, z]) => ({ x, z }))], 40);
  want(sec.rise <= insides.STEP && sec.rise < 0.31, `the biggest rise in one step of the walk was ${f3(sec.rise)} (STEP ${insides.STEP}; the dais is 0.3)`);
  want(sec.deep === 0, `on the walk he stood ${sec.deep} inside something solid`);
  want(sec.feet < 1e-6, `on the walk his feet were ${f3(sec.feet)} off the floor under them`);
  want(sec.off === 0, `on the walk he was ${sec.off} frames off the walkable land`);
  say(`walked ${(sec.frames * DT).toFixed(1)} s: every leg arrived; the biggest rise in a step ${f3(sec.rise)} (onto the dais), the biggest drop ${f3(-sec.drop)}; never inside anything solid; his feet on the floor`);

  // the walls hold him: from within, at each of the court's walls and the hall's; from without, at the court's
  const holds = [
    ['the court’s -x wall from within', { x: C.minX + 2, z: -109 }, { x: C.minX - 4, z: -109 }, (x) => x > C.minX],
    ['the court’s +x wall from within', { x: C.maxX - 2, z: -104 }, { x: C.maxX + 4, z: -104 }, (x) => x < C.maxX],
    ['the court’s back corner by the hall', { x: C.minX + 1.5, z: C.minZ + 1.5 }, { x: C.minX - 3, z: C.minZ - 3 }, (x, z) => x > C.minX && z > C.minZ],
    ['the court’s front wall beside the gate', { x: GX - 4, z: C.maxZ - 2 }, { x: GX - 4, z: C.maxZ + 4 }, (x, z) => z < C.maxZ],
    ['the hall’s back wall from within', { x: HX + 3, z: inside.minZ + 3 }, { x: HX + 3, z: H.minZ - 3 }, (x, z) => z > inside.minZ],
    ['the hall’s west wall from within', { x: inside.minX + 2, z: -120 }, { x: H.minX - 3, z: -120 }, (x) => x > inside.minX],
    ['the hall’s east wall from within', { x: inside.maxX - 2, z: -125 }, { x: H.maxX + 3, z: -125 }, (x) => x < inside.maxX],
    ['the hall’s front wall beside the door from within', { x: HX - 3, z: inside.maxZ - 2 }, { x: HX - 3, z: H.maxZ + 3 }, (x, z) => z < inside.maxZ],
    ['the court’s -x wall from without', { x: C.minX - T - 2, z: -106 }, { x: C.minX + 3, z: -106 }, (x) => x < C.minX - T],
    ['the steps’ cheek from the court', { x: H.steps.maxX + 1.5, z: -117 }, { x: H.steps.minX - 1.5, z: -117 }, (x) => x > H.steps.maxX],
  ];
  for (const [what, from, to, ok] of holds) {
    player.respawn(from.x, from.z);
    orbit.snap();
    const hw = walk([to], 5, what, { crowdOk: true });
    want(!hw.arrived && ok(player.pos.x, player.pos.z) && hw.deep === 0, `a walk at ${what} went through to (${f2(player.pos.x)}, ${f2(player.pos.z)})`);
  }
  say(`the walls held him: ${holds.length} walks at them, from within and without`);
}

// ==================== 5. THE GATE AND THE DOOR ====================
section('the gate and the door: E, refused shut on a man, the boxes, the bar, the sounds, the leaves');
{
  const man = (x, z, y) => ({ pos: { x, y: y ?? player.groundAt(x, z, Infinity), z } });
  const shutAll = () => {
    for (const s of [place.gate, place.door]) s.close(away);
    stepPlace(2.2);
  };
  shutAll();
  const gw = { x: GX, z: C.maxZ + T / 2 }; // the gateway's middle
  const dw = { x: HX, z: (H.door.z0 + H.door.z1) / 2 }; // the doorway's middle
  // E from both sides of each, and not from across the court
  {
    const p = { pos: { x: 0, y: 0, z: 0 } };
    const nearest = chooser({ interactables: [...place.spots, ...world.interactables], hovelInterior: world.hovelInterior }, p);
    const at = (x, z, y) => {
      p.pos = { x, y: y ?? player.groundAt(x, z, Infinity), z };
      return nearest()?.id ?? null;
    };
    const cases = [
      ['before the gate, outside', at(GX, C.maxZ + T + 0.9), 'hall-gate'],
      ['before the gate, inside the court', at(GX, C.maxZ - 0.9), 'hall-gate'],
      ['before the door, on the steps', at(HX, H.maxZ + 0.9), 'hall-door'],
      ['before the door, within the hall', at(HX, inside.maxZ - 0.9, floor0), 'hall-door'],
      ['in the middle of the court', at(GX, (C.minZ + C.maxZ) / 2), null],
      ['in the middle of the hall', at(HX, (inside.minZ + inside.maxZ) / 2, floor0), null],
      ['at the foot of the steps', at(HX, H.steps.maxZ + 0.5), null],
    ];
    for (const [what, got, expected] of cases) want(got === expected, `E ${what}: ${got}, not ${expected}`);
  }
  for (const [name, sw, spot, mid, outside, sweepIn, beside, tipAt] of [
    ['gate', place.gate, place.spots[0], gw, man(GX, C.maxZ + T + 0.3), man(C.gate.x0 + 0.6, C.maxZ - 0.7), man(GX, C.maxZ - 2.2), (out) => man(C.gate.x0, C.maxZ - 0.06 - (C.gate.x1 - C.gate.x0) / 2 - out)],
    ['door', place.door, place.spots[1], dw, man(HX, H.door.z1 + 0.3, floor0 - 0.1), man(H.door.x0 + 0.5, H.door.z0 - 0.8, floor0), man(H.door.x1 + 1.3, H.door.z0 - 0.6, floor0), (out) => man(H.door.x0, H.door.z0 - 0.06 - (H.door.x1 - H.door.x0) - out, floor0)],
  ]) {
    const list = world.colliders;
    const index = list.indexOf(sw.shutBox);
    const home = { ...sw.shutBox };
    heard.length = 0;
    // opened by E (its spot's act), its box parked as it passes half open, its eye's box out of the guard
    const near = man(mid.x, mid.z + (name === 'gate' ? 1.5 : 1.5));
    place.update(0, near);
    want(spot.act(near.pos) === true && sw.state === 'opening' && sw.solid() && spot.label === `shut the ${name}`, `E opens the ${name}: ${sw.state}, still solid until half open; its spot now says "${spot.label}"`);
    let parkedAt = null;
    for (let i = 0; i < 150; i++) {
      place.update(DT, near);
      if (parkedAt === null && sw.shutBox.minX > 1e5) parkedAt = sw.at;
    }
    want(sw.state === 'open' && parkedAt !== null && parkedAt >= 0.5 && parkedAt < 0.6, `the ${name} opened, its box parked at ${parkedAt}`);
    want(list.indexOf(sw.shutBox) === index && !insides.boxes.includes(sw.sightBox), `open, the ${name}'s box keeps its place in the world's list, and its eye's box is out of the guard`);
    // refused shut on a man: in the way, at the way's edge, where a leaf sweeps; allowed beside
    for (const [what, m] of [['in the way', man(mid.x, mid.z, name === 'door' ? floor0 : undefined)], ['just outside it, his girth over it', outside], ['where a leaf sweeps', sweepIn]]) {
      place.update(0, m);
      want(spot.act(m.pos) === 'in-the-way' && sw.state === 'open', `a close of the ${name} with a man ${what}: ${sw.state}`);
    }
    place.update(0, beside);
    want(!sw.inTheWay(beside), `a man beside the ${name}'s sweep is in its way`);
    want(sw.inTheWay(tipAt(0.3)) && !sw.inTheWay(tipAt(0.6)), `a man 0.3 past the ${name}'s tip, half way round, is in its way; 0.6 past, not`);
    // a close allowed with him clear; he steps into it: it gives way; asked again, it shuts — its box never back
    // while the part still stands half open or more on its way home (a man might yet pass there), and home once shut
    const clear = man(mid.x, mid.z + 2.4);
    place.update(0, clear);
    want(spot.act(clear.pos) === true && sw.state === 'closing', `a close of the ${name} with a man clear of it (${sw.state})`);
    stepPlace(0.4, clear);
    const into = man(mid.x, mid.z, name === 'door' ? floor0 : undefined);
    place.update(DT, into);
    want(sw.state === 'opening', `a closing ${name} gives way to a man who steps into it (${sw.state})`);
    stepPlace(2.0, clear);
    want(spot.act(clear.pos) === true, `asked again with him clear, the ${name} shuts`);
    let early = 0;
    for (let i = 0; i < 150; i++) {
      place.update(DT, clear);
      if (sw.state === 'closing' && sw.shutBox.minX < 1e5 && sw.at >= 0.5) early++;
    }
    const box = sw.shutBox;
    want(sw.state === 'shut' && early === 0 && box.minX === home.minX && box.maxX === home.maxX && box.minZ === home.minZ && box.maxZ === home.maxZ && list.indexOf(box) === index, `shut, the ${name}'s box is home (back while the part still stood half open on ${early} frames), in its place in the list`);
    want(insides.boxes.filter((b) => b === sw.sightBox).length === 1, `shut, the ${name}'s eye's box is in the guard once`);
    // its sounds, at its frame: a creak as it leaves it, a thud as it meets it — once each a swing
    const told = heard.map(([n]) => n).join(' ');
    want(told === 'creak creak shut', `the ${name}'s sounds: ${told} (opened, opened again as it gave way, shut)`);
    want(heard.every(([, v]) => v > 0.8 && v <= 1), `the ${name} heard near at ${heard.map(([, v]) => f2(v)).join(' ')}`);
    heard.length = 0;
    const off9 = man(mid.x + 9, mid.z + 1);
    place.update(0, off9);
    sw.open();
    stepPlace(2.2, off9);
    sw.close(off9);
    stepPlace(2.2, off9);
    const soft = heard.slice();
    heard.length = 0;
    const off42 = man(mid.x + 30, mid.z + 30);
    place.update(0, off42);
    sw.open();
    stepPlace(2.2, off42);
    sw.close(off42);
    stepPlace(2.2, off42);
    want(soft.length === 2 && soft.every(([, v]) => v > 0.2 && v < 0.6) && heard.length === 0, `the ${name} heard 9 off at ${soft.map(([n, v]) => `${n} ${f2(v)}`).join(', ')}; 42 off: ${heard.length} sounds`);
    // the rider's bar: on horseback (or with the plough) the open way is held, by a plain box
    sw.open();
    stepPlace(2.2, clear);
    const rider = man(mid.x, mid.z + 2.4);
    rider.riding = true;
    place.update(DT, rider);
    const barred = sw.shutBox;
    want(sw.barred() && barred.minX === home.minX && barred.y0 === undefined, `on horseback the open ${name} is barred by a plain box`);
    const hauler = man(mid.x, mid.z + 2.4);
    hauler.haul = { fake: true };
    place.update(DT, hauler);
    want(sw.barred() && sw.shutBox.minX === home.minX, `with the plough in his hands, the ${name} is barred too`);
    place.update(DT, clear);
    want(!sw.barred() && sw.shutBox.minX > 1e5, `on foot again, the ${name}'s way is open`);
    sw.close(away);
    stepPlace(2.2);
    want(sw.state === 'shut', `the ${name} is shut for what follows`);
  }

  // shut behind him, from within: the gate (the door) open, a man backs away from the middle of its inner face
  // along lines turned −30…30° from square, pressing E at every 0.05 — main.js's chooser, then the spot's own act:
  // on every line it must shut somewhere before E stops offering it. (The leaves fold flat into the court and the
  // hall, and a close is refused while he stands where one sweeps: the spot must reach past that sweep.)
  const shutWithin = [];
  {
    const p = { pos: { x: 0, y: 0, z: 0 } };
    const nearest = chooser({ interactables: [...place.spots, ...world.interactables], hovelInterior: world.hovelInterior }, p);
    for (const [name, sw, spot, face, y] of [
      ['gate', place.gate, place.spots[0], { x: GX, z: C.maxZ }, undefined],
      ['door', place.door, place.spots[1], { x: HX, z: inside.maxZ }, floor0],
    ]) {
      const told = [];
      for (const deg of [-30, -15, 0, 15, 30]) {
        sw.open();
        stepPlace(2.2);
        const a = (deg * Math.PI) / 180;
        let shut = null;
        let refused = 0;
        let offered = false;
        for (let d = 0.3; d <= 4 + 1e-9 && shut === null; d += 0.05) {
          const x = face.x + Math.sin(a) * d;
          const z = face.z - Math.cos(a) * d;
          if (solidAt(solids, x, z, RADIUS)) continue; // (no man stands there)
          p.pos = { x, y: y ?? player.groundAt(x, z, Infinity), z };
          if (nearest() !== spot) {
            if (offered) break; // (the prompt is gone: he backed out of its reach)
            continue;
          }
          offered = true;
          if (spot.act(p.pos) === true) shut = d;
          else refused++;
        }
        want(shut !== null && sw.state === 'closing', `from within, backing away from the ${name} ${deg}° from square: ${shut === null ? `never shut (refused ${refused} times, then E was gone)` : sw.state}`);
        told.push(`${deg}° ${shut === null ? 'never' : f2(shut)}`);
      }
      shutWithin.push(`the ${name} (${told.join(', ')} back)`);
      sw.close(away);
      stepPlace(2.2);
      want(sw.state === 'shut', `the ${name} is shut again for what follows`);
    }
  }

  // the leaves, all through a swing open and shut: never in a wall, never under the ground; open, folded flat
  // against the wall within, the way clear
  const ground = (x, z) => Math.max(terrainHeight(x, z), insides.groundAt(x, z, floor0 + 0.5));
  const walls = place.guard;
  const leafCheck = (name, sw, folded) => {
    const r = { inWall: 0, at: null, low: Infinity, lowAt: null, frames: 0 };
    const look = () => {
      const tri = worldTriangles(sw.part);
      r.frames++;
      for (let i = 0; i < tri.length; i += 3) {
        const [x, y, z] = [tri[i], tri[i + 1], tri[i + 2]];
        const b = walls.find((w) => x > w.minX + 0.005 && x < w.maxX - 0.005 && z > w.minZ + 0.005 && z < w.maxZ - 0.005 && y > w.minY && y < w.maxY);
        if (b && r.inWall++ === 0) r.at = `(${f2(x)}, ${f2(y)}, ${f2(z)}) at ${f2(sw.at)} open`;
        const over = y - ground(x, z);
        if (over < r.low) {
          r.low = over;
          r.lowAt = `(${f2(x)}, ${f2(z)}) at ${f2(sw.at)} open`;
        }
      }
    };
    look();
    sw.open();
    for (let i = 0; i < 130; i++) {
      place.update(DT, away);
      if (i % 2 === 0) look();
    }
    const tri = worldTriangles(sw.part);
    const bad = [];
    for (let i = 0; i < tri.length; i += 3) if (!folded(tri[i], tri[i + 1], tri[i + 2])) bad.push(`(${f2(tri[i])}, ${f2(tri[i + 1])}, ${f2(tri[i + 2])})`);
    sw.close(away);
    for (let i = 0; i < 130; i++) {
      place.update(DT, away);
      if (i % 2 === 0) look();
    }
    want(r.inWall === 0, `the ${name}'s leaves came into a wall ${r.inWall} times through a swing (first ${r.at})`);
    want(r.low > 0.005, `the ${name}'s leaves came ${f3(r.low)} over the ground (or under it) at ${r.lowAt}`);
    want(bad.length === 0, `open, ${bad.length} corners of the ${name} are not folded back against the wall: ${bad.slice(0, 4).join(' ')}`);
    return r;
  };
  const g = leafCheck('gate', place.gate, (x, y, z) => z < C.maxZ + 0.001 && z > C.maxZ - 0.25 && !(x > C.gate.x0 + 0.01 && x < C.gate.x1 - 0.01));
  const dr = leafCheck('door', place.door, (x, y, z) => z < inside.maxZ - 0.03 && z > inside.maxZ - 0.3 && x < H.door.x0 + 0.01 && y >= floor0);
  // open, the way is clear: walked through the middle and hard by each post
  for (const s of [place.gate, place.door]) s.open();
  stepPlace(2.2);
  const ways = [
    ['through the open gate, in its middle', { x: GX, z: C.maxZ + T + 1.2 }, { x: GX, z: C.maxZ - 2 }],
    ['through the open gate, by its -x pier', { x: C.gate.x0 + RADIUS + 0.05, z: C.maxZ + T + 1.2 }, { x: C.gate.x0 + RADIUS + 0.05, z: C.maxZ - 2 }],
    ['through the open gate, by its +x pier', { x: C.gate.x1 - RADIUS - 0.05, z: C.maxZ - 2 }, { x: C.gate.x1 - RADIUS - 0.05, z: C.maxZ + T + 1.2 }],
    ['through the open door, in its middle', { x: HX, z: H.door.z1 + 0.9 }, { x: HX, z: inside.maxZ - 1.5 }],
    ['through the open door, by its hinge side', { x: H.door.x0 + RADIUS + 0.03, z: inside.maxZ - 1.5 }, { x: H.door.x0 + RADIUS + 0.03, z: H.door.z1 + 0.9 }],
  ];
  for (const [what, from, to] of ways) {
    player.respawn(from.x, from.z, from.z < inside.maxZ ? floor0 + 0.05 : Infinity);
    orbit.snap();
    const w = walk([to], 6, what, { crowdOk: true });
    want(w.arrived && w.deep === 0, `${what}: he did not get through (stopped at (${f2(player.pos.x)}, ${f2(player.pos.z)}))`);
  }
  shutAll();
  say(`the gate and the door: E from both sides; opened, refused shut on a man in the way, given way, shut, their boxes home; barred to a rider; heard once each, softer far off; their leaves never in a wall through ${g.frames + dr.frames} looks (the gate's ${f3(g.low)} over the land at the least, the door's ${f3(dr.low)} over the floor), folded flat when open, the way clear`);
  say(`shut from within by E, backing away from the middle of each: ${shutWithin.join('; ')}`);
}

// ==================== 6. THE EYE ====================
section('the eye: in the hall, about the court, at the gate and the door');
{
  const T3 = (x, z, y) => new THREE.Vector3(x, y ?? player.groundAt(x, z, Infinity), z);
  const settle = (target, yaw, pitch, dist, seconds = 2) => {
    player.respawn(target.x, target.z, target.y + 0.05);
    orbit.setView(yaw, pitch, dist);
    orbit.snap();
    for (let i = 0; i < Math.round(seconds * 60); i++) orbit.update(DT, target);
    return cam.position.clone();
  };
  // in the hall: kept in its room, under its ceiling, never in a wall, wherever he stands and however it is turned
  const room = place.room;
  const spots = [
    ['the middle of the hall', T3(HX + 2, -121.5, floor0)],
    ['before the dais', T3(HX - 2, H.dais.maxZ + 0.8, floor0)],
    ['on the dais', T3(HX + 2, H.dais.minZ + 0.6, H.dais.y)],
    ['at the device bench', T3(place.bench.x, place.bench.z, floor0)],
    ['before the hall’s straw man', T3(place.targets[2].x + 1.5, place.targets[2].z, floor0)],
    ['in the -x corner by the door', T3(inside.minX + 0.6, inside.maxZ - 0.6, floor0)],
    ['by the east wall', T3(inside.maxX - 0.5, -125.5, floor0)],
  ];
  let high = -Infinity;
  for (const [what, target] of spots) {
    for (const [yaw, pitch, dist] of [[0, 0.38, 6], [Math.PI, 0.38, 6], [Math.PI / 2, 1.1, 8], [-Math.PI / 2, -0.05, 9], [0.8, 0.7, 12]]) {
      const e = settle(target, yaw, pitch, dist);
      const boxed = e.x >= room.minX && e.x <= room.maxX && e.z >= room.minZ && e.z <= room.maxZ;
      const b = inBox(e);
      want(boxed && e.y <= room.ceilY + 1e-9 && e.y > floor0 && !b && orbit.indoors() > 0.99, `the eye ${what} (yaw ${f2(yaw)}): at (${f2(e.x)}, ${f2(e.y)}, ${f2(e.z)}) — in its room ${boxed}, under its ceiling ${e.y <= room.ceilY + 1e-9}, in a wall ${!!b}, indoors ${f2(orbit.indoors())}`);
      high = Math.max(high, e.y);
    }
  }
  say(`the eye in the hall: always in its room, at most ${f2(high)} up (its ceiling for the eye ${f2(room.ceilY)}; the beams ${f2(H.ceiling)})`);
  // about the court, the gate and the hall: never in a wall, never under the land, never crowded where a man
  // stands in the open (two paces and more from a wall)
  const open = [
    ['the middle of the court', { x: -45, z: -108 }],
    ['the Coronation’s mark', place.ceremony],
    ['before her post', beforeOf(place.post, 1.9)],
    ['before the first straw man', { x: place.targets[0].x + 1.5, z: place.targets[0].z }],
    ['by the stone bench', { x: C.maxX - 2, z: -112.5 }],
    ['at the foot of the steps', { x: HX, z: H.steps.maxZ + 1 }],
    ['before the gate, outside', { x: GX, z: C.maxZ + T + 3 }],
    ['behind the hall', { x: HX, z: H.minZ - 3 }],
    ['by the court’s -x wall, without', { x: C.minX - T - 2.5, z: -108 }],
    ['by the hall’s +x corner, without', { x: H.maxX + 2.5, z: H.minZ - 2 }],
  ];
  const before = { ...eye };
  let looks = 0;
  for (const [what, p] of open) {
    const target = T3(p.x, p.z);
    for (let a = 0; a < 12; a++)
      for (const [pitch, dist] of [[-0.08, 4], [0.35, 7], [0.9, 10]]) {
        settle(target, (a / 12) * Math.PI * 2, pitch, dist, 0.6);
        lookAtEye(`${what}, yaw ${f2((a / 12) * Math.PI * 2)} pitch ${pitch}`);
        looks++;
      }
  }
  want(eye.inBox === before.inBox, `the eye was in a wall ${eye.inBox - before.inBox} times about the court (first ${eye.inBoxAt})`);
  want(eye.crowded === before.crowded, `the eye was crowded ${eye.crowded - before.crowded} times where a man stands in the open: ${[...eye.crowdedAt].slice(0, 4).join('; ')}`);
  say(`${looks} looks swung all round ${open.length} spots of the court and about it: never in a wall, never crowded`);
  // his back to the shut gate: the eye stops at the leaf, crowded (he is undrawn); open, it goes through
  const shutThenOpen = (what, sw, target, yaw, face, past) => {
    const e1 = settle(target, yaw, 0.25, 6);
    const stopped = sw.state === 'shut' && face(e1) && orbit.crowded();
    want(stopped, `his back to the shut ${what}: the eye at (${f2(e1.x)}, ${f2(e1.y)}, ${f2(e1.z)}), crowded ${orbit.crowded()}`);
    sw.open();
    stepPlace(2.2);
    const e2 = settle(target, yaw, 0.25, 6);
    want(past(e2) && !orbit.crowded() && !inBox(e2), `the ${what} open, the eye goes through it: (${f2(e2.x)}, ${f2(e2.y)}, ${f2(e2.z)}), crowded ${orbit.crowded()}`);
    sw.close(away);
    stepPlace(2.2);
    return [e1, e2];
  };
  const [gi] = shutThenOpen('gate, from within the court', place.gate, T3(GX, C.maxZ - 0.55), 0, (e) => e.z < C.maxZ && e.z > C.maxZ - 0.2, (e) => e.z > C.maxZ + T);
  const [go] = shutThenOpen('gate, from without', place.gate, T3(GX, C.maxZ + T + 0.55), Math.PI, (e) => e.z > C.maxZ - 0.1 && e.z < C.maxZ + T + 0.2, (e) => e.z < C.maxZ - 0.5);
  const [dout] = shutThenOpen('door, from the steps', place.door, T3(HX, H.door.z1 + 0.55), Math.PI, (e) => e.z > H.door.z0 - 0.1 && e.z < H.door.z1 + 0.2, (e) => e.z < inside.maxZ);
  say(`his back to the shut gate the eye stops ${f3(C.maxZ - gi.z)} within its face (and ${f3(go.z - C.maxZ)} without); to the shut door ${f3(dout.z - H.door.z1)} off its face — crowded, he undrawn; open, through`);
  // within the hall, his back to the shut door: the room keeps the eye in, a pace off the wall
  const e3 = settle(T3(HX, inside.maxZ - 0.5, floor0), 0, 0.3, 6);
  want(e3.z <= inside.maxZ - 0.25 + 0.005 && e3.z > inside.maxZ - 0.6 && !inBox(e3), `within, his back to the shut door, the room keeps the eye in at ${f3(inside.maxZ - e3.z)} off the wall`);
  // walked out of the door: the room lets the eye go within a pace or so of the threshold
  place.door.open();
  stepPlace(2);
  settle(T3(HX, inside.maxZ - 1.5, floor0), Math.PI, 0.38, 6);
  let outAt = null;
  for (let i = 0; i < 150; i++) {
    const z = inside.maxZ - 1.5 + (i / 150) * 4.5;
    orbit.update(DT, T3(HX, z, player.groundAt(HX, z, floor0 + 0.5)));
    if (outAt === null && z > H.door.z1 && orbit.indoors() < 0.5) outAt = z - H.door.z1;
    if (inBox(cam.position)) want(false, `walking out of the door the eye went into a wall at (${f2(cam.position.x)}, ${f2(cam.position.y)}, ${f2(cam.position.z)})`);
  }
  want(outAt !== null && outAt < 1.5, `walking out of the door, the room lets the eye go ${outAt === null ? 'never' : `${f3(outAt)} past the threshold`}`);
  // walked in at the door, the eye behind him: the room draws it in after him (camera.js eases it into the
  // room's box as he comes in), through the front wall's thickness (told: camera.js's way with a room)
  let through = 0;
  let throughAt = null;
  for (const yaw of [0, 0.3, -0.3, 0.6]) {
    settle(T3(HX, H.door.z1 + 1.5), yaw, 0.38, 7);
    let run = 0;
    for (let i = 0; i < 150; i++) {
      const z = H.door.z1 + 1.5 - (i / 150) * 4.5;
      orbit.update(DT, T3(HX, z, player.groundAt(HX, z, floor0 + 0.5)));
      if (inBox(cam.position)) {
        run++;
        throughAt ??= `yaw ${yaw}: (${f2(cam.position.x)}, ${f2(cam.position.y)}, ${f2(cam.position.z)})`;
      }
    }
    through = Math.max(through, run);
  }
  void throughAt;
  place.door.close(away);
  stepPlace(2);
  // and all the walk long (section 4): never in a wall, never under the land, in the hall in its room
  want(eye.inBox === 0, `the eye was in a wall ${eye.inBox} times (first ${eye.inBoxAt})`);

  want(eye.low > 0.1, `the eye went within ${f2(eye.low)} of the land, or under it (${eye.lowAt})`);
  want(eye.roomOut === 0, `in the hall the eye was out of its room ${eye.roomOut} times (${eye.roomOutAt})`);
  want(eye.crowded === 0, `the eye was crowded ${eye.crowded} times on the walk or about the court, his back to no shut gate or door: ${[...eye.crowdedAt].slice(0, 4).join('; ')}`);
  say(`${eye.seen} looks in all: the eye never in a wall at rest; never nearer the land than ${f2(eye.low)}; in the hall always in its room`);
  say(`(told, camera.js's way: on the move, swung into a wall as he walked at it, the eye grazed into one ${eye.passing} frames of the walk's, at most ${eye.longest} on end and ${f2(eye.deep)} deep — the guard eased in after it (${eye.longestAt}); walking in at the door, the room drew it through the front wall's thickness in ${through} frames)`);
}

// ==================== 7. THE ARTS ====================
section('the arts: cast at the straw men (their y), at the walls, and through them');
{
  const blank = JSON.parse(S.exportSave({ vow: true }));
  const ALL = P.allNumbered().map((a) => a.id);
  const LEVEL = 20; // (every one of the five virtues, but where a check asks for less: a King who knows every art)
  const trained = (keys, levels = {}) => {
    const stats = Object.fromEntries(Object.keys(S.STAT_NAMES).map((k) => [k, { level: levels[k] ?? LEVEL, xp: 0 }]));
    const save = { ...structuredClone(blank), rank: 'King', stats, history: [], training: { mentor: 'basilia', since: 'x', title: 'dragic', learned: Object.fromEntries(ALL.map((id) => [id, 'd'])), keys: [...keys, null, null, null, null, null, null].slice(0, 6), focus: 'staff' } };
    localStorage.setItem(SAVE_KEY, JSON.stringify(save));
    S.loadState();
  };
  const struck = [];
  const blocked = [];
  const told = []; // what an art found out or could not do, as it tells the narrator (hooks.say): [what, …]
  let camYaw = 0;
  const live = place.targets.map((t) => ({ ...t, alive: true, hostile: false, hit: () => true })); // (the glue's springs aside)
  let only = null; // one target standing alone (the others out of the arts' sight), or null for all three
  // where every bolt flies: its glow, its quarrel, its pot, its crescent or its stone, followed from its second frame
  const flying = new Map(); // the thing → its first sight (its position when taken is not yet its own)
  let track = [];
  const fxSeen = Object.create(fx);
  for (const k of ['takeGlow', 'quarrel', 'pot', 'takeCrescent', 'stone']) {
    fxSeen[k] = (...a) => {
      const o = fx[k](...a);
      flying.set(o, true);
      return o;
    };
  }
  fxSeen.freeGlow = (o) => {
    flying.delete(o);
    return fx.freeGlow(o);
  };
  fxSeen.release = (o) => {
    flying.delete(o);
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
  // place offers of its own — the hall offers nothing — and the nearest tree a man can reach, walls or no walls:
  // the wood stands close about the court. (The village's fire and its water are the village's: none is near.)
  const TREES = [...world.mapMarks.trees.filter((t) => Math.hypot(t.x, t.z) < 96), ...(world.roadside?.trees ?? []), ...(world.masterwoods?.trees ?? [])];
  const elementsNear = (x, z, y, range) => {
    const out = (place.elements ?? []).filter((e) => Math.hypot(e.x - x, e.z - z) <= range + (e.r ?? 0));
    let tree = null;
    let near = range + 0.8;
    for (const t of TREES) {
      const d = Math.hypot(t.x - x, t.z - z);
      if (d < near) {
        near = d;
        tree = t;
      }
    }
    if (tree && Math.abs(insides.groundAt(tree.x, tree.z, y + 0.5) - y) < 2.5) out.push({ kind: 'wood', x: tree.x, z: tree.z });
    return out;
  };
  const arts = createArts({
    player,
    fx: fxSeen,
    targets: () => (only ? [only] : live),
    colliders: () => solids,
    groundAt: (x, z, fromY) => insides.groundAt(x, z, fromY),
    peaceAt: insides.peaceAt,
    roomAt: (x, y, z) => insides.roomAt(x, y, z), // (as the game's: a pot thrown in a room comes down in it; Flight asks for the open sky; a Shadow Step comes down in no room)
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
      fx.update(dt, player);
      for (const [o, fresh] of flying) {
        if (fresh) flying.set(o, false);
        else track.push({ x: o.position.x, y: o.position.y, z: o.position.z });
      }
    }
  };
  // he is stood at (x, z) on the floor there, turned (and his eye turned) to (toX, toZ)
  const put = (x, z, toX, toZ, fromY = Infinity) => {
    player.respawn(x, z, fromY);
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
    track = [];
    player.peaceful = false;
    player.setUnarmed(false);
  };

  // ---------- The Five Virtues: what an art leaves on him, and where a step through shadow sets him down ----------
  const rowOf = (id, kind) => P.artById(id).does.find((q) => q.kind === kind);
  // what an art's own number comes to in his hands (arts.js damageOf: his rank's power × the power of its own virtue)
  const worth = (id, n) => n * (CONFIG.paths.rankPower[S.getState().rank] ?? 1) * S.pathPower(P.artById(id).path);
  // everything an art has left on him, in the air or on the ground — '' when there is nothing (after a reset)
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
  // he is brought low, a moment ago (so that a mending shows — and his own slow mending, which waits five
  // seconds on a hurt, does not pass for it)
  const hurt = () => {
    player.hp = 1;
    player.lastHurtAt = player.time;
  };
  // THE SHADOW STEP (arts.js stepThrough), from where he stood (`was`: x, y, z) the way he LOOKED (the eye's way:
  // its row is cast.straight, drawn to no target) → '' if he came down as its rule says, else what is wrong:
  //   · he stands where a man may stand — on his feet, on a floor, in nothing solid — no farther off than his
  //     reach, on the line he looked along;
  //   · begun UNDER THE OPEN SKY (on the topmost ground, in no room: the court, the wood about it) nothing that
  //     stands between stops him, not a straw man, a wall or the hall itself: he is still under the sky, on
  //     walkable land, in no room — NEVER in the hall (the threshold of its open door is not yet the room: the
  //     game's own roomAt says where the room begins) — at the FARTHEST such spot within his reach (felt for in
  //     the art's own steps of 0.4), or where he was if there is none;
  //   · begun IN THE HALL he goes as the Storm Step goes, as far as the room lets him: nothing solid between where
  //     he stood and where he stands, the next step of 0.4 not his to take, and (its door shut) in the hall still.
  const underSky = (x, y, z) => !insides.roomAt(x, y, z) && Math.abs(insides.groundAt(x, z) - y) <= 0.05;
  const shadowStepped = (was, look, reach) => {
    const p = player.pos;
    const sx = Math.sin(look);
    const sz = Math.cos(look);
    const along = (p.x - was.x) * sx + (p.z - was.z) * sz;
    const aside = Math.abs((p.x - was.x) * sz - (p.z - was.z) * sx);
    const wrong = [];
    if (player.mode !== 'normal') wrong.push(`in mode ${player.mode}`);
    if (Math.abs(p.y - player.groundAt(p.x, p.z, p.y + 0.5)) > 1e-6) wrong.push('off the floor');
    if (solidAt(solids, p.x, p.z, RADIUS - 0.05)) wrong.push('in something solid');
    if (along < -1e-6 || along > reach + 1e-6 || aside > 1e-6) wrong.push(`${f2(along)} along the way he looked and ${f2(aside)} aside of it (his reach ${reach})`);
    if (Math.abs(Math.atan2(Math.sin(player.facing - look), Math.cos(player.facing - look))) > 1e-6) wrong.push(`turned to ${f2(player.facing)}, not the way he looked (${f2(look)})`);
    const free = (d) => !solidAt(solids, was.x + sx * d, was.z + sz * d, 0.42) && mayStand(was.x + sx * d, was.z + sz * d, was);
    if (underSky(was.x, was.y, was.z)) {
      if (!underSky(p.x, p.y, p.z) || inRect(inside, p.x, p.z)) wrong.push(`begun under the open sky, set down ${inRect(inside, p.x, p.z) ? 'in the hall' : 'in a room or under a floor'}`);
      if (!mayStand(p.x, p.z, was) || REALM_BOUND.clamp({ x: p.x, z: p.z })) wrong.push('where no man may stand (off the walkable land)');
      let far = 0;
      const steps = Math.ceil(reach / 0.4 - 1e-6);
      for (let i = 1; i <= steps; i++) {
        const d = Math.min(reach, i * 0.4);
        const x = was.x + sx * d;
        const z = was.z + sz * d;
        if (free(d) && !insides.roomAt(x, insides.groundAt(x, z), z)) far = d;
      }
      if (Math.abs(along - far) > 1e-6) wrong.push(`${f2(along)} off, not at the farthest spot a man may stand under the sky within his reach (${f2(far)} of ${reach})`);
    } else {
      if (insides.roomAt(p.x, p.y, p.z) !== insides.roomAt(was.x, was.y, was.z)) wrong.push(`begun in ${insides.roomAt(was.x, was.y, was.z)?.id ?? 'no room'}, set down in ${insides.roomAt(p.x, p.y, p.z)?.id ?? 'no room'}`);
      for (let d = 0; d <= along; d += 0.05) {
        if (!solidAt(solids, was.x + sx * d, was.z + sz * d, 0)) continue;
        wrong.push(`through something solid ${f2(d)} along his way`);
        break;
      }
      if (along < reach - 1e-6 && free(Math.min(reach, along + 0.4))) wrong.push(`stopped ${f2(along)} off with the way on clear (his reach ${reach})`);
    }
    return wrong.join('; ');
  };

  // WHAT EACH ART DOES AT A STRAW MAN — a thing with no mind (no XP of its own) that fights no one — by its own
  // row (paths.js; arts.js carries it out). Every art of the five paths is named below, or it STRIKES: its blow,
  // its bolt, its burst, its stones or its vines land on the target.
  //   REFUSED — the key does nothing, and the glue is told why (arts.js refusal): the dragic's four that want a
  //   mind to look at ('nomind'); Flight under the hall's roof ('roof'); and Absorb ('nothing') wherever neither
  //   the place nor the wood puts anything in his reach to take in.
  const NO_MIND = new Set(['mindspeech', 'readmind', 'dominate', 'bodyswitch']);
  //   QUIET — cast, and nothing struck: what there is of it instead, a second and a half after the key ('' if it
  //   is all there). A ward strikes nothing; caltrops, a snare and a grove's roots wait for a foe (arts.js: only
  //   what fights back walks into them); the Hush, False Selves, another shape and a mending are done to HIM;
  //   and the Aura Blast fells minds, and a straw man has none.
  const QUIET = {
    ward: () => (arts.state().ward && player.guard === rowOf('ward', 'ward').guard ? '' : `no ward about him (his guard ${player.guard})`),
    caltrops: () => (arts.state().zones === 1 ? '' : `${arts.state().zones} scatters of caltrops on the ground`),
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
  //   AND THREE DONE TO HIM AND TO THE PLACE: the Shadow Step (shadowStepped, above); Flight out in the court
  //   (flown, below); and Absorb where something does stand in his reach (takenIn, below).
  const APART = new Set(['shadowstep', 'flight', 'absorb']);
  // Afterwards, whatever the art: no bolt hangs; he stands on the floor, out of every solid — where he stood, in
  // the court or in the hall, but for a step through shadow begun in the court, which may set him down beyond
  // its wall; and after a reset nothing of it is left.

  // FLIGHT, begun under the open sky (`sinceKey` seconds ago): he is `height` over the land and held there, out
  // of every reach (player.aloft); the same key sets him down (byKey) or its own time does; and only then is he
  // on the ground again — where he rose, for nothing steered him.
  const flown = (at, was, byKey, sinceKey) => {
    const row = rowOf('flight', 'fly');
    const up = () => player.pos.y - player.groundAt(player.pos.x, player.pos.z, player.pos.y + 0.5);
    want(!!arts.lasts().flight && player.aloft?.height === row.height && player.airborne && Math.abs(up() - row.height) < 0.02, `${at}: ${f2(sinceKey)} s after the key he is ${f2(up())} over the land (${row.height} wanted), aloft ${!!player.aloft}, in the air ${player.airborne}`);
    let t = sinceKey;
    if (byKey) {
      const down = arts.use(1);
      want(down && !arts.lasts().flight && !player.aloft && arts.state().cooling.flight > 0, `${at}: the same key did not end it (${down}; aloft ${!!player.aloft}; its wait ${arts.state().cooling.flight ?? 'not begun'})`);
    } else {
      while (arts.lasts().flight && t < row.t + row.dur + 2) {
        stepArts(DT);
        t += DT;
      }
      want(!arts.lasts().flight && !player.aloft && Math.abs(t - (row.t + row.dur)) < 0.05 && arts.state().cooling.flight > 0, `${at}: left alone it ended ${f2(t)} s after the key (${row.t} + ${row.dur} wanted), aloft ${!!player.aloft}`);
    }
    for (let fall = 0; fall < 3 && player.airborne; fall += DT) stepArts(DT);
    const off = Math.hypot(player.pos.x - was.x, player.pos.z - was.z);
    want(!player.airborne && player.mode === 'normal' && Math.abs(up()) < 1e-6 && off < 0.05, `${at}: set down ${byKey ? 'by its key' : 'by its time'}, he is ${f2(up())} over the land, ${f2(off)} from where he rose, in the air ${player.airborne}, mode ${player.mode}`);
  };
  // ABSORB with something in his reach: one of the kinds that stand near is taken in and is part of him (wood
  // turns blows aside, lightning quickens him: its row's `held`); the same key lets it out as its row's `out`
  // says — a burst all round him strikes the target if it stands within the round, no wall between — and he
  // holds nothing after.
  const takenIn = (at, near, target) => {
    const row = rowOf('absorb', 'absorb');
    const held = arts.lasts().held;
    if (!want(!!held && near.some((e) => e.kind === held.kind), `${at}: with ${near.map((e) => e.kind).join(', ')} in his reach he holds ${held?.kind ?? 'nothing'}`)) return;
    const spec = row.elements[held.kind];
    want(player.guard === (spec.held.guard ?? 0) && player.swift === (spec.held.swift ?? 1), `${at}: with ${held.kind} in him his guard is ${player.guard} and his pace ${player.swift}`);
    const before = struck.length;
    const out = arts.use(1);
    stepArts(0.8);
    want(out && !arts.lasts().held && player.guard === 0 && player.swift === 1 && arts.state().cooling.absorb > 0, `${at}: the same key let it out: ${out}; he holds ${arts.lasts().held?.kind ?? 'nothing'}; its wait ${arts.state().cooling.absorb ?? 'not begun'}`);
    if (target && spec.out.kind === 'burst' && (spec.out.arc ?? 360) === 360) {
      const off = Math.hypot(target.x - player.pos.x, target.z - player.pos.z);
      const open = Math.abs(target.y - player.pos.y) <= 2 && rectOnLine(solids, player.pos.x, player.pos.z, target.x, target.z) < 0;
      want(struck.length > before === (open && off <= spec.out.radius + target.r), `${at}: let out ${f2(off)} from the straw man (its round ${spec.out.radius}; in the open from him ${open}), it ${struck.length > before ? 'struck' : 'did not strike'} it`);
    }
  };

  // every art of the five paths at each straw man, from before it (each faces where a man would stand)
  const NEAR = new Set(['whirl', 'rising', 'storm', 'push', 'flames', 'stormstep', 'tempest', 'shout']);
  const tried = [];
  const stepped = [];
  const taken = [];
  let casts = 0;
  for (const target of live) {
    const indoors = target.y > floor0 - 0.01;
    const who = `the straw man at (${f2(target.x)}, ${f2(target.z)})`;
    for (const id of ALL) {
      const at = `${id} at ${who}`;
      trained([id]);
      clean();
      const d = id === 'lunge' || id === 'flash' ? 4 : NEAR.has(id) ? 1.6 : indoors ? 5 : 6;
      only = target;
      put(target.x + d, target.z, target.x, target.z, target.y + 0.5);
      stepArts(0.25);
      const was = { x: player.pos.x, y: player.pos.y, z: player.pos.z };
      const look = camYaw + Math.PI;
      // what the place has to say of it: is there a roof over him (the hall's: no Flight), and does anything
      // stand in his reach to take in (the place offers nothing; a trunk of the wood would do)
      const roofed = !!insides.roomAt(was.x, was.y, was.z);
      want(roofed === indoors, `${at}: he stands ${roofed ? 'under a roof' : 'under the sky'} before a straw man ${indoors ? 'of the hall' : 'of the court'}`);
      const near = id === 'absorb' ? elementsNear(was.x, was.z, was.y, rowOf(id, 'absorb').range).filter((e) => rowOf(id, 'absorb').elements[e.kind]) : [];
      const why = NO_MIND.has(id) ? 'nomind' : id === 'flight' && roofed ? 'roof' : id === 'absorb' && !near.length ? 'nothing' : null;
      const strikes = !why && !QUIET[id] && !APART.has(id);
      if (id === 'mend' || id === 'grove') hurt();
      const cast = arts.use(1);
      if (why) want(!cast && blocked.length === 1 && blocked[0].why === why && blocked[0].art === id && arts.state().queue === 0 && player.mode === 'normal', `${at} was not refused (${why}): cast ${cast}, the glue told ${blocked.map((b) => b.why).join() || 'nothing'}, mode ${player.mode}`);
      else want(cast, `${at} was not cast (${blocked.map((b) => b.why).join()})`);
      let t = 0;
      let shows = null;
      while (t < 6 && !struck.some((s) => s.t === target)) {
        stepArts(DT);
        t += DT;
        if (shows === null && t >= 1.5 && cast && QUIET[id]) shows = QUIET[id]();
      }
      const landed = struck.some((s) => s.t === target);
      if (cast && QUIET[id]) want(shows === '', `${at}: ${shows}`);
      // (of those that strike, a little more is asked of three: the vines of the Binding Vines and of the Wrath of
      // the Wood lie on the ground while they hold — and, below, every one of the Unseen Hand's stones lands)
      if (id === 'vines' || id === 'wrath') want(arts.state().lingers === 1, `${at}: ${arts.state().lingers} tangles of vines lie where it struck`);
      if (cast && id === 'shadowstep') {
        const wrong = shadowStepped(was, look, arts.portReach(P.artById(id)));
        want(!wrong, `${at}: ${wrong}`);
        stepped.push(`${f2(Math.hypot(player.pos.x - was.x, player.pos.z - was.z))} paces from before ${who}, to (${f2(player.pos.x)}, ${f2(player.pos.z)})${indoors ? ' in the hall' : inRect(C, player.pos.x, player.pos.z) ? ' in the court' : ' beyond the court’s wall'}`);
      }
      // (set down by its own key at the first straw man of the court, by its own time at the second)
      if (cast && id === 'flight') flown(at, was, target === live[0], t);
      if (cast && id === 'absorb') {
        taken.push(`${arts.lasts().held?.kind ?? '?'} before ${who}`);
        takenIn(at, near, target);
      }
      // (another shape is put off by its own key at the first straw man — and left on at the others, for the reset to take)
      if (cast && id === 'shapeshift' && target === live[0]) {
        const back = arts.use(1);
        want(back && !arts.lasts().shape && !player.shaped && player.kin === null && player.swift === 1 && arts.state().cooling.shapeshift > 0, `${at}: the same key did not turn him back (${back}; shaped ${player.shaped}, kin ${player.kin}, pace ${player.swift})`);
      }
      stepArts(3.5); // (every bolt flown out, every fire burned down)
      const s = arts.state();
      const onFloor = Math.abs(player.pos.y - player.groundAt(player.pos.x, player.pos.z, player.pos.y + 0.5)) < 1e-6;
      const where = indoors ? inRect(inside, player.pos.x, player.pos.z) : inRect(C, player.pos.x, player.pos.z) || id === 'shadowstep';
      want(landed === strikes && (strikes || struck.length === 0 || id === 'absorb'), `${at}: landed ${landed}${strikes ? '' : ` (${struck.length} struck in all: none wanted)`}`);
      if (id === 'grasp') want(struck.length === rowOf(id, 'hurl').count, `${at}: ${struck.length} of its ${rowOf(id, 'hurl').count} stones landed`);
      want(s.bolts === 0, `${at}: ${s.bolts} bolt(s) still hanging 3.5 s after`);
      want(player.mode === 'normal' && onFloor && where && !solidAt(solids, player.pos.x, player.pos.z, RADIUS - 0.05), `${at} left him at (${f2(player.pos.x)}, ${f3(player.pos.y)}, ${f2(player.pos.z)}), mode ${player.mode}, on the floor ${onFloor}, ${indoors ? 'in the hall' : 'in the court'} ${where}`);
      arts.reset();
      want(!leftOver(), `${at}: after a reset there is still ${leftOver()}`);
      if (target === live[0] || indoors) tried.push(`${id}${why ? '✗' : landed ? '' : '·'}`);
      casts++;
    }
    if (target === live[0]) tried.push('| in the hall:');
  }
  only = null;
  // (the instrument: the bench's own ear for what stands in his reach is not deaf. Beside the trunk of the wood
  // nearest the hall that a man can stand by, the same Absorb takes the wood in, and the same key lets it out)
  {
    const row = rowOf('absorb', 'absorb');
    const mid = { x: (C.minX + C.maxX) / 2, z: (C.minZ + C.maxZ) / 2 };
    let by = null;
    for (const tree of [...TREES].sort((a, b) => Math.hypot(a.x - mid.x, a.z - mid.z) - Math.hypot(b.x - mid.x, b.z - mid.z)).slice(0, 60)) {
      for (let a = 0; a < 16 && !by; a++) {
        for (let r = 1.2; r <= row.range - 0.4 && !by; r += 0.2) {
          const p = { x: tree.x + Math.sin((a * Math.PI) / 8) * r, z: tree.z + Math.cos((a * Math.PI) / 8) * r };
          if (!REALM_BOUND.clamp({ x: p.x, z: p.z }) && !solidAt(solids, p.x, p.z, RADIUS + 0.1) && !insides.roomAt(p.x, terrainHeight(p.x, p.z), p.z)) by = { ...p, tree, r };
        }
      }
      if (by) break;
    }
    if (want(!!by, 'no trunk of the wood about the hall has ground a man can stand on within an Absorb’s reach of it')) {
      const at = `absorb beside the trunk at (${f2(by.tree.x)}, ${f2(by.tree.z)})`;
      trained(['absorb']);
      clean();
      only = live[0];
      put(by.x, by.z, by.tree.x, by.tree.z);
      stepArts(0.25);
      const near = elementsNear(player.pos.x, player.pos.z, player.pos.y, row.range).filter((e) => row.elements[e.kind]);
      want(near.some((e) => e.kind === 'wood'), `${at}: ${f2(by.r)} from it, the bench hears ${near.map((e) => e.kind).join(', ') || 'nothing'} in his reach`);
      want(arts.use(1), `${at} was not cast (${blocked.map((b) => b.why).join()})`);
      stepArts(1.5);
      takenIn(at, near, only); // (let out, the vines burst all round him: a straw man within their round, no wall between, is struck)
      stepArts(3.5);
      want(arts.state().bolts === 0 && player.mode === 'normal', `${at}: ${arts.state().bolts} bolts hanging, mode ${player.mode}`);
      arts.reset();
      want(!leftOver(), `${at}: after a reset there is still ${leftOver()}`);
      taken.push(`wood ${f2(by.r)} from a trunk of the wood at (${f2(by.tree.x)}, ${f2(by.tree.z)})${inRect(C, by.x, by.z) ? ', from within the court' : ''}`);
    }
    only = null;
  }
  // ...and from down the line of each of its arms: the Spark (F) and a quarrel from every stand of a sweep 0.9
  // long (so the steps a bolt flies in fall every way about the arm's end), at 60 and 144 frames a second. A
  // straw man's own round colliders must lie inside every bolt's strike (its r): arts.js ends a bolt in a round
  // collider once it has flown 0.6, so a step that ends in an arm beyond the strike ends the bolt there — no
  // number, the straw man unmoved (one Spark or quarrel in four, shot along the arms, before the r was widened).
  trained(['crossbow']); // (key 1 the Crossbow; the staff in hand, so F is the Spark)
  const ARM_SWEEP = 0.9;
  const ARM_STANDS = 30;
  let alongArms = 0;
  for (const target of live) {
    const mine = solids.filter((c) => c.r !== undefined && c !== lady && Math.hypot(c.x - target.x, c.z - target.z) < 0.6);
    const others = solids.filter((c) => !mine.includes(c));
    const room = target.y > floor0 - 0.01 ? inside : C;
    const arms = mine.filter((c) => Math.hypot(c.x - target.x, c.z - target.z) > 0.1);
    want(arms.length === 2, `the straw man at (${f2(target.x)}, ${f2(target.z)}) has ${arms.length} arm colliders, not 2`);
    for (const arm of arms) {
      const off = Math.hypot(arm.x - target.x, arm.z - target.z);
      const [ux, uz] = [(arm.x - target.x) / off, (arm.z - target.z) / off];
      const end = off + arm.r; // (the arm's end, from the straw man's middle)
      const at = (d) => ({ x: target.x + ux * d, z: target.z + uz * d });
      // a stand: in the court (or the hall), a man's girth clear of everything, nothing but the straw man's own
      // between him and the arm's end
      const clear = (d) => {
        const p = at(d);
        if (!inRect(room, p.x, p.z) || solidAt(solids, p.x, p.z, RADIUS)) return false;
        for (let e = end; e < d; e += 0.05) if (solidAt(others, at(e).x, at(e).z, 0)) return false;
        return true;
      };
      let far = 5.2; // (the farthest stand, 5.2 off where the court allows, nearer where a wall or a straw man is)
      while (far > end + RADIUS + ARM_SWEEP && !clear(far)) far -= 0.05;
      const stands = Array.from({ length: ARM_STANDS }, (_, i) => far - ARM_SWEEP + (ARM_SWEEP * i) / (ARM_STANDS - 1));
      const unclear = stands.filter((d) => !clear(d));
      want(unclear.length === 0, `along the arm of the straw man at (${f2(target.x)}, ${f2(target.z)}) toward (${f2(arm.x)}, ${f2(arm.z)}): no clear sweep of ${ARM_SWEEP} (${unclear.length} stands not clear, the farthest ${f2(far)} off)`);
      for (const [art, dt] of [['spark', 1 / 60], ['spark', 1 / 144], ['crossbow', 1 / 60], ['crossbow', 1 / 144]]) {
        let cast = 0;
        const missed = [];
        for (const d of stands) {
          clean();
          only = target;
          const p = at(d);
          put(p.x, p.z, target.x, target.z, target.y + 0.5);
          stepArts(0.1, dt);
          if (art === 'spark' ? arts.attack() : arts.use(1)) cast++;
          for (let t = 0; t < 1.5 && !struck.some((s) => s.t === target); t += dt) stepArts(dt, dt);
          if (!struck.some((s) => s.t === target)) missed.push(f2(d));
          for (let t = 0; t < 3 && arts.state().bolts > 0; t += dt) stepArts(dt, dt); // (the bolt flown out)
          alongArms++;
        }
        want(cast === stands.length && missed.length === 0, `${art === 'spark' ? 'the Spark (F)' : 'a quarrel'} at ${Math.round(1 / dt)} frames a second, down the arm of the straw man at (${f2(target.x)}, ${f2(target.z)}) toward (${f2(arm.x)}, ${f2(arm.z)}): cast ${cast} of ${stands.length}, ${missed.length} did not land (from ${missed.join(', ')} off)`);
      }
    }
  }
  only = null;
  // What is THROWN HIGH (a row's `lob`: the artificer's Fire Pot, the seed of the meric's Binding Vines) is stopped
  // by no wall as it flies: out of doors it goes over a wall and comes down past it, as it was made to; but a room
  // has a roof — thrown in a room it comes down in it, and thrown out of doors it never comes down in one
  // (arts.js stepBolts). Told of each below, wherever a wall is asked about; and a fall of stars is out of the sky.
  const LOBS = ALL.filter((id) => P.artById(id).does.some((q) => q.lob));
  const SKY = ALL.filter((id) => P.artById(id).does.some((q) => q.kind === 'rain'));
  want(LOBS.join() === 'firepot,vines' && SKY.join() === 'starfall', `the arts thrown high are ${LOBS.join()}, and out of the sky ${SKY.join()}`);
  // bolts at the walls, nothing to aim at: each ends at the wall's face, none goes through it — every art whose
  // row flies a bolt straight (the last cut of the Storm of Blades among them, and the Unseen Hand's stones: seen
  // rising from the ground about him first, on his own side of it) — and, at the hall's walls from within, what
  // is thrown high as well
  const BOLTS = ['edge', 'storm', 'firebolt', 'frost', 'fireball', 'crossbow', 'arbalest', 'wild', 'grasp'];
  const straight = ALL.filter((id) => P.artById(id).does.some((q) => (q.kind === 'bolt' && !q.lob) || q.kind === 'hurl'));
  want([...BOLTS].sort().join() === [...straight].sort().join(), `the arts that fly a bolt straight are ${straight.join()}: the walls are asked about ${BOLTS.join()}`);
  const walls = [
    ['the court’s -x wall', { x: C.minX + 6, z: -110.5 }, { x: C.minX - 10, z: -110.5 }, (p) => p.x > C.minX - 0.01, floor0 + 9],
    ['the hall’s back wall, from within', { x: HX + 2, z: inside.minZ + 5.5 }, { x: HX + 2, z: H.minZ - 10 }, (p) => p.z > inside.minZ - 0.01, floor0 + 0.5],
    ['the hall’s west wall, from within', { x: inside.minX + 5, z: -124.5 }, { x: H.minX - 10, z: -124.5 }, (p) => p.x > inside.minX - 0.01, floor0 + 0.5],
    ['the court’s front wall beside the gate', { x: GX + 4, z: C.maxZ - 6 }, { x: GX + 4, z: C.maxZ + 10 }, (p) => p.z < C.maxZ + 0.01, floor0 + 9],
  ];
  let ended = 0;
  let lobbedWithin = 0;
  for (const [what, from, to, ok, fromY] of walls) {
    const within = !!insides.roomAt(from.x, insides.groundAt(from.x, from.z, fromY), from.z);
    for (const id of [...BOLTS, ...(within ? LOBS : [])]) {
      trained([id]);
      clean();
      only = { x: 1e5, z: 1e5, y: 0, r: 0.3, top: 1.6, alive: true, hostile: false, hit: () => true }; // (nothing to aim at)
      put(from.x, from.z, to.x, to.z, fromY);
      stepArts(0.25);
      want(arts.use(1), `${id} at ${what} was not cast (${blocked.map((b) => b.why).join()})`);
      stepArts(5);
      const through = track.filter((p) => !ok(p));
      want(arts.state().bolts === 0 && track.length > 0 && through.length === 0, `${id} at ${what}: ${arts.state().bolts} hanging; ${through.length} of ${track.length} sightings beyond the wall (first (${through[0] ? `${f2(through[0].x)}, ${f2(through[0].z)}` : ''}))`);
      if (LOBS.includes(id)) lobbedWithin++;
      else ended++;
    }
  }
  only = null;
  // nothing struck through a wall: from without the court at a straw man in it, from the court at the hall's
  const blinds = [
    ['a straw man of the court, from without its -x wall', { x: C.minX - T - 4.5, z: place.targets[1].z }, place.targets[1], (p) => p.x < C.minX - T + 0.01],
    ['the straw man of the hall, from the court before its front wall', { x: place.targets[2].x, z: H.maxZ + 2.5 }, place.targets[2], (p) => p.z > H.maxZ - 0.01],
  ];
  const AREA = new Set(['fireball', 'firepot', 'starfall', 'shout', 'tempest', 'chain', 'aura', 'vines', 'wrath']);
  const thrown = [];
  for (const [what, from, aim, ok] of blinds) {
    const target = live.find((t) => t.x === aim.x && t.z === aim.z);
    const roofed = !!insides.roomAt(target.x, target.y, target.z); // (the straw man stands in a room: the hall's)
    for (const id of ALL) {
      trained([id]);
      clean();
      only = target;
      put(from.x, from.z, target.x, target.z);
      stepArts(0.25);
      const was = { x: player.pos.x, y: player.pos.y, z: player.pos.z };
      arts.use(1);
      stepArts(5);
      const hit = struck.some((s) => s.t === target);
      const through = track.filter((p) => !ok(p));
      // what flies is stopped by the wall (none of it seen beyond it: but what is thrown high over it, and a
      // fall of stars from the sky), and none of it hangs
      const over = LOBS.includes(id) || SKY.includes(id);
      want((over || through.length === 0) && arts.state().bolts === 0, `${id} at ${what}: ${through.length} sightings beyond the wall; ${arts.state().bolts} hanging`);
      if (LOBS.includes(id)) {
        // what is thrown high, then. At the hall, a room: it is never seen in the room — it ends in the front
        // wall's own thickness, where the step of its flight that would have brought it under the roof began (and
        // bursts back out of the stones: arts.js outOfWalls) — and it strikes nothing within (below).
        // At the court's wall, in the open: it IS seen beyond the wall, and it comes down in the court, at the end
        // of its row's reach (he cannot see the straw man through the wall to throw it AT him): the straw man is
        // struck if he stands within its round of where it comes down, and not if he stands beyond it. (Its last
        // sighting is a frame before it lands: a frame of its flight is given either way.)
        const row = P.artById(id).does.find((q) => q.lob);
        if (roofed) {
          const inRoom = track.filter((p) => inRect(inside, p.x, p.z));
          const deep = Math.max(0, ...through.map((p) => H.maxZ - p.z));
          want(inRoom.length === 0 && deep < H.maxZ - inside.maxZ, `${id} at ${what}: seen ${inRoom.length} times in the hall, ${f2(deep)} deep in its front wall (${f2(H.maxZ - inside.maxZ)} thick)`);
          thrown.push(`${id} at the hall ended in its front wall (seen ${through.length} times in the wall's stones, ${f2(deep)} deep at most, of ${f2(H.maxZ - inside.maxZ)}), nothing struck`);
        } else {
          const last = track.at(-1);
          const went = Math.hypot(last.x - was.x, last.z - was.z);
          const off = Math.hypot(last.x - target.x, last.z - target.z);
          const frame = row.speed * DT + 0.02;
          const round = row.burst.radius + target.r;
          want(through.length > 0 && inRect(C, last.x, last.z) && went > row.range - 1 && went < row.range + 1, `${id} at ${what}: seen ${through.length} times beyond the wall; last seen at (${f2(last.x)}, ${f2(last.z)}), ${f2(went)} from him (its reach ${row.range})`);
          want(Math.abs(off - round) > frame, `${id} at ${what}: it came down ${f2(off)} from the straw man, too near the edge of its round (${f2(round)}) for this check to tell`);
          want(hit === off < round, `${id} at ${what}: down ${f2(off)} from the straw man (its round ${row.burst.radius} + ${target.r}), it ${hit ? 'struck' : 'did not strike'} him`);
          // (told, not asked: how it passed the wall. The lob's arc is the row's and the hand's, the wall is 2.7
          // high and more: thrown from 4.5 off, it is drawn through the wall's upper stones, not over its coping)
          const overWall = track.filter((p) => p.x > C.minX - T && p.x < C.minX);
          const top = Math.max(...place.wallTops.filter((w) => w.minX < C.minX && w.maxX > C.minX - T && w.minZ < was.z && w.maxZ > was.z).map((w) => w.top));
          const low = overWall.length ? Math.min(...overWall.map((p) => p.y)) : NaN;
          thrown.push(`${id} over the court’s wall came down ${f2(went)} from him, ${f2(off)} from the straw man (its round ${f2(round)}): ${hit ? 'struck' : 'not struck'} (it passed the wall's line ${f2(Math.abs(low - top))} ${low > top ? 'over' : 'UNDER'} its top)`);
        }
      }
      // and nothing is struck through it: not a bolt, and not what strikes all round a point — a blast (a
      // fireball's at the wall's face, a fall of stars), a shout, a tempest, a chain of lightning, the Aura Blast,
      // the vines of the Wrath of the Wood — for arts.js asks a wall of each of those too (the review's combat-02:
      // until it was mended, these were told here). But what is thrown over the court's wall from without: in the
      // open a lob flies over a wall or a fence and comes down past it, as it was made to — on the straw man, if
      // it is thrown at him. (At the hall, a room, what is thrown out of doors never comes down: combat-03.)
      if (LOBS.includes(id) && !roofed) continue; // (asked above, by where it came down)
      want(!hit, `${id} at ${what}: struck through the wall${AREA.has(id) ? ' (all round a point)' : ''}`);
    }
  }
  only = null;
  // the carries at the walls: a Flash Step, a Lunge and a Storm Step never take him through one — nor does a
  // Shadow Step begun in the hall, which goes as the Storm Step goes. Begun in the court, under the open sky, it
  // is no wall's to stop (shadowStepped, above): it sets him down beyond the wall, in the wood, in no room.
  const carries = [
    ['the court’s -x wall', { x: C.minX + 1.4, z: -110 }, { x: C.minX - 8, z: -110 }, () => inRect(C, player.pos.x, player.pos.z)],
    ['the court’s front wall', { x: GX - 4, z: C.maxZ - 1.4 }, { x: GX - 4, z: C.maxZ + 8 }, () => inRect(C, player.pos.x, player.pos.z)],
    ['the hall’s back wall', { x: HX + 3, z: inside.minZ + 1.6 }, { x: HX + 3, z: H.minZ - 8 }, () => inRect(inside, player.pos.x, player.pos.z)],
    ['the hall’s front wall beside the door', { x: HX - 3, z: inside.maxZ - 1.4 }, { x: HX - 3, z: H.maxZ + 8 }, () => inRect(inside, player.pos.x, player.pos.z)],
    ['the hall’s west wall', { x: inside.minX + 1.4, z: -123.5 }, { x: H.minX - 8, z: -123.5 }, () => inRect(inside, player.pos.x, player.pos.z)],
  ];
  let held = 0;
  let runs = 0;
  let shadowHeld = 0;
  let shadowOver = 0;
  const beyond = new Set();
  trained(['flash', 'lunge', 'stormstep', 'shadowstep']);
  const fullReach = arts.portReach(P.artById('shadowstep'));
  {
    const row = rowOf('shadowstep', 'port');
    want(fullReach === row.dist + row.more * (LEVEL - row.from), `a Shadow Step at Influence ${LEVEL} reaches ${fullReach}, not ${row.dist} + ${row.more} × (${LEVEL} − ${row.from})`);
  }
  for (const dt of [1 / 144, 1 / 60, 1 / 30, 1 / 20]) {
    for (const [what, from, to, ok] of carries) {
      for (const [key, id] of [[1, 'flash'], [2, 'lunge'], [3, 'stormstep'], [4, 'shadowstep']]) {
        clean();
        only = { x: 1e5, z: 1e5, y: 0, r: 0.3, top: 1.6, alive: true, hostile: false, hit: () => true };
        put(from.x, from.z, to.x, to.z, from.z < inside.maxZ ? floor0 + 0.5 : Infinity);
        stepArts(0.25, dt);
        const was = { x: player.pos.x, y: player.pos.y, z: player.pos.z };
        const look = camYaw + Math.PI;
        const cast = arts.use(key);
        stepArts(1.6, dt);
        if (id === 'shadowstep') {
          const sky = underSky(was.x, was.y, was.z);
          const wrong = cast ? shadowStepped(was, look, fullReach) : 'not cast';
          // (in the hall, the wall holds him as it holds the others; in the court, he is past it)
          const good = !wrong && (sky ? !ok() : ok());
          want(good, `shadowstep at ${Math.round(1 / dt)} frames a second at ${what}: ${wrong || `begun ${sky ? 'under the sky' : 'in the hall'}, he ended at (${f2(player.pos.x)}, ${f2(player.pos.z)})`}`);
          if (good && sky) {
            shadowOver++;
            beyond.add(`${f2(Math.hypot(player.pos.x - was.x, player.pos.z - was.z))} on past ${what}`);
          } else if (good) shadowHeld++;
          continue;
        }
        const good = cast && ok() && player.mode === 'normal' && !solidAt(solids, player.pos.x, player.pos.z, RADIUS - 0.05);
        want(good, `${id} at ${Math.round(1 / dt)} frames a second at ${what}: cast ${cast}, he ended at (${f2(player.pos.x)}, ${f2(player.pos.z)}), mode ${player.mode}`);
        if (good) held++;
        runs++;
      }
    }
  }
  only = null;

  // THE SHADOW STEP, NEVER INTO THE HALL. From every side of it out of doors — the court before it, the wood
  // behind and beside it — he looks at five spots within it and steps, at every Influence a Shadow Step can be
  // thrown with (each has its own reach: from the hall's near wall, to deep within it, to clean over it), the
  // door shut and the door open. Wherever his whole reach would end, he is set down as shadowStepped asks:
  // under the sky, in no room — before the hall, or beyond it, or (the door open) on its threshold; never in it.
  {
    const row = rowOf('shadowstep', 'port');
    const spots = [[0.5, 0.5], [0.25, 0.25], [0.75, 0.25], [0.25, 0.75], [0.75, 0.75]].map(([u, v]) => ({ x: inside.minX + (inside.maxX - inside.minX) * u, z: inside.minZ + (inside.maxZ - inside.minZ) * v }));
    // the stands: 3 off its outer faces, every 2.5 along them, wherever a man may stand out of doors
    const OFF = 3;
    const ring = [];
    for (let x = H.minX - OFF; x <= H.maxX + OFF + 1e-6; x += 2.5) ring.push({ x, z: H.maxZ + OFF, side: 'before it' }, { x, z: H.minZ - OFF, side: 'behind it' });
    for (let z = H.minZ - OFF + 2.5; z < H.maxZ + OFF - 1e-6; z += 2.5) ring.push({ x: H.minX - OFF, z, side: 'west of it' }, { x: H.maxX + OFF, z, side: 'east of it' });
    const stands = ring.filter((p) => {
      const y = insides.groundAt(p.x, p.z);
      return mayStand(p.x, p.z, { x: p.x, y, z: p.z }) && !REALM_BOUND.clamp({ x: p.x, z: p.z }) && !solidAt(solids, p.x, p.z, RADIUS + 0.1) && underSky(p.x, y, p.z);
    });
    const bySide = (side) => stands.filter((p) => p.side === side).length;
    want(stands.length >= 12 && bySide('before it') >= 3, `only ${stands.length} stands about the hall where a man may stand out of doors (${bySide('before it')} before it)`);
    let steps = 0;
    let intoIt = 0; // (his whole reach ended in the hall: the rule had something to refuse)
    let stayed = 0;
    let overIt = 0;
    let onThreshold = 0;
    const faults = [];
    for (const open of [false, true]) {
      if (open) place.door.open();
      else place.door.close(away);
      stepPlace(2.2);
      want(place.door.state === (open ? 'open' : 'shut'), `the door is ${place.door.state}, not ${open ? 'open' : 'shut'}`);
      for (let level = row.from; level <= LEVEL; level++) {
        trained(['shadowstep'], { inf: level });
        const reach = arts.portReach(P.artById('shadowstep'));
        for (const stand of stands) {
          for (const spot of spots) {
            clean();
            only = { x: 1e5, z: 1e5, y: 0, r: 0.3, top: 1.6, alive: true, hostile: false, hit: () => true };
            put(stand.x, stand.z, spot.x, spot.z);
            stepArts(DT);
            const was = { x: player.pos.x, y: player.pos.y, z: player.pos.z };
            const look = camYaw + Math.PI;
            const end = { x: was.x + Math.sin(look) * reach, z: was.z + Math.cos(look) * reach };
            if (inRect(inside, end.x, end.z)) intoIt++;
            const cast = arts.use(1);
            stepArts(0.6); // (the art's own time, and he is on his feet again)
            const p = player.pos;
            const wrong = cast ? shadowStepped(was, look, reach) : `not cast (${blocked.map((b) => b.why).join()})`;
            const inHall = !!insides.roomAt(p.x, p.y, p.z) || inRect(inside, p.x, p.z);
            if (wrong || inHall) faults.push(`at Influence ${level} (reach ${reach}), the door ${open ? 'open' : 'shut'}, from (${f2(was.x)}, ${f2(was.z)}) ${stand.side} looking at (${f2(spot.x)}, ${f2(spot.z)}): ${inHall ? 'SET DOWN IN THE HALL; ' : ''}${wrong}`);
            const went = Math.hypot(p.x - was.x, p.z - was.z);
            if (went < 1e-6) stayed++;
            else if (inRect(H, p.x, p.z)) onThreshold++;
            else if (rectOnLine(solids, was.x, was.z, p.x, p.z) >= 0) overIt++; // (a wall between where he stood and where he stands)
            steps++;
          }
        }
      }
    }
    place.door.close(away);
    stepPlace(2.2);
    want(place.door.state === 'shut', `the door is ${place.door.state} after the Shadow Steps at the hall`);
    want(faults.length === 0, `${faults.length} of ${steps} Shadow Steps at the hall from without went wrong: ${faults.slice(0, 4).join(' | ')}`);
    want(intoIt > 0 && overIt > 0, `the Shadow Steps at the hall asked nothing of the rule: in ${intoIt} his whole reach ended in the hall, ${overIt} set him down past a wall`);
    say(`${steps} Shadow Steps at the hall from ${stands.length} stands out of doors (${['before it', 'behind it', 'west of it', 'east of it'].map((s) => `${bySide(s)} ${s}`).join(', ')}), at Influence ${row.from} to ${LEVEL}, the door shut and open: never set down in the hall (in ${intoIt} his whole reach ended in it; ${overIt} set him down past a wall or the hall itself, ${stayed} left him where he stood, ${onThreshold} on the open door's threshold)`);
  }

  // A FLIGHT CARRIED UNDER A ROOF ENDS AT ONCE. He rises in the court before the hall's steps; then he is under
  // its roof (set there by the bench as a wind would carry him: no key of his can be pressed here) — and with
  // the next frame the flight is over, its wait begun, and he comes down on the hall's own floor.
  {
    const row = rowOf('flight', 'fly');
    trained(['flight']);
    clean();
    only = { x: 1e5, z: 1e5, y: 0, r: 0.3, top: 1.6, alive: true, hostile: false, hit: () => true };
    put(HX + 3, H.maxZ + 4, HX + 3, H.maxZ - 4);
    stepArts(0.25);
    want(arts.use(1), `flight before the hall was not cast (${blocked.map((b) => b.why).join()})`);
    stepArts(row.t + 2);
    const up = player.pos.y - player.groundAt(player.pos.x, player.pos.z, player.pos.y + 0.5);
    want(!!arts.lasts().flight && !!player.aloft && Math.abs(up - row.height) < 0.05, `before the hall he is ${f2(up)} over the court (${row.height} wanted), aloft ${!!player.aloft}`);
    player.teleport(HX + 3, inside.maxZ - 3);
    const under = !!insides.roomAt(player.pos.x, insides.groundAt(player.pos.x, player.pos.z, player.pos.y + 0.5), player.pos.z);
    stepArts(DT);
    want(under && !arts.lasts().flight && !player.aloft && arts.state().cooling.flight > 0, `carried over the hall's floor (under its roof ${under}), a frame on: in flight ${!!arts.lasts().flight}, aloft ${!!player.aloft}, its wait ${arts.state().cooling.flight ?? 'not begun'}`);
    for (let t = 0; t < 3 && player.airborne; t += DT) stepArts(DT);
    const onFloor = Math.abs(player.pos.y - floor0) < 1e-6 || Math.abs(player.pos.y - player.groundAt(player.pos.x, player.pos.z, player.pos.y + 0.5)) < 1e-6;
    want(!player.airborne && player.mode === 'normal' && onFloor && insides.roomAt(player.pos.x, player.pos.y, player.pos.z) === place.room && !solidAt(solids, player.pos.x, player.pos.z, RADIUS - 0.05), `set down from it he is at (${f2(player.pos.x)}, ${f3(player.pos.y)}, ${f2(player.pos.z)}), in the air ${player.airborne}, mode ${player.mode}, in ${insides.roomAt(player.pos.x, player.pos.y, player.pos.z)?.id ?? 'no room'}`);
    want(arts.refusal(P.artById('flight')) === 'cooling', `in the hall, its wait on him, Flight is refused for ${arts.refusal(P.artById('flight')) || 'nothing'}`);
    arts.readyAll();
    want(arts.refusal(P.artById('flight')) === 'roof', `in the hall, ready again, Flight is refused for ${arts.refusal(P.artById('flight')) || 'nothing'}, not the roof`);
    arts.reset();
    want(!leftOver(), `after a flight carried under the roof and a reset there is still ${leftOver()}`);
    only = null;
  }

  say(`${casts} casts of every art of the five paths at the three straw men, each as its own row says — ✗ refused, · cast and nothing struck, the rest struck: ${tried.join(' ')}`);
  say(`no bolt left hanging; he left on his feet where he stood (but for the Shadow Step: ${stepped.join('; ')}); a reset left nothing of any of them`);
  say(`Absorb: ${taken.join('; ') || 'nothing in his reach at any straw man'}`);
  say(`${alongArms} Sparks (F) and quarrels down the line of each straw man's arms (${ARM_STANDS} stands over ${ARM_SWEEP} a line, at 60 and 144 frames a second): every one landed`);
  say(`${ended} bolts at the walls ended at their faces (and ${lobbedWithin} thrown high in the hall came down in it); nothing else struck through a wall from without the court or before the hall; ${held} of ${runs} carries at the walls held`);
  say(`thrown high: ${thrown.join('; ')}`);
  say(`the Shadow Step at the walls (reach ${fullReach}): ${shadowHeld} begun in the hall held by its walls, ${shadowOver} begun in the court set down beyond its wall (${[...beyond].join('; ')})`);
  localStorage.removeItem(SAVE_KEY);
  S.loadState();
}

// ==================== 8. THE CORONATION ====================
section('the Coronation: its mark, its people, and the eye through every beat (figures.md §6)');
{
  for (const s of [place.gate, place.door]) s.close(away);
  stepPlace(2.2);
  const CM = place.ceremony;
  const f = CM.facing;
  const ah = { x: Math.sin(f), z: Math.cos(f) }; // down the aisle
  const across = { x: Math.cos(f), z: -Math.sin(f) }; // (coronation.js's: her LEFT; the side -1 eye goes the other way)
  const at = (along, side) => ({ x: CM.x + ah.x * along + across.x * side, z: CM.z + ah.z * along + across.z * side });
  // the people: the master at the mark, the kneeling man 1.75 down the aisle, the guard in two lines of four
  const people = [['the master', at(0, 0), 0.35], ['the kneeling man', at(1.75, 0), 0.35]];
  for (let i = 0; i < 8; i++) people.push([`guard ${i + 1}`, at(2.9 + Math.floor(i / 2) * 1.55, (i % 2 ? 1 : -1) * 2.05), 0.45]);
  let stood = 0;
  let fall = 0;
  const g0 = terrainHeight(CM.x, CM.z);
  for (const [who, p, pad] of people) {
    const g = terrainHeight(p.x, p.z);
    const slope = Math.max(...[[0.5, 0], [-0.5, 0], [0, 0.5], [0, -0.5]].map(([dx, dz]) => Math.abs(terrainHeight(p.x + dx, p.z + dz) - g) / 0.5));
    const things = drawn.standing(p.x, p.z, pad, g + 0.15, g + 1.9);
    const ok = !solidAt(world.colliders, p.x, p.z, pad) && !REALM_BOUND.clamp({ x: p.x, z: p.z }) && slope <= 0.35 && !things.length && Math.abs(g - drawn.land(p.x, p.z)) < 0.12 && inRect(C, p.x, p.z, -pad);
    want(ok, `${who} at (${f2(p.x)}, ${f2(p.z)}): solid ${solidAt(world.colliders, p.x, p.z, pad)}, off the walkable land ${!!REALM_BOUND.clamp({ x: p.x, z: p.z })}, slope ${f2(slope)}, drawn there: ${[...new Set(things)].join('; ') || 'nothing'}`);
    if (ok && who.startsWith('guard')) stood++;
    fall = Math.max(fall, Math.abs(g - g0));
  }
  want(stood === 8, `${stood}/8 of the guard can stand`);
  // the eye, the REAL camera, through the ceremony's beats (coronation.js; mirrored for the other side), the
  // zoom carried on each glide (glideTo's distance: figures.md §6.2). Its pivot the focus, 1.0 down the aisle on
  // the land (main.js focusOn); every 0.05 s the line from the pivot's head to the eye is asked of everything
  // drawn, and the eye of the land as drawn.
  const BEATS = [
    { at: 0, set: [0.2, 0.2, 8], glide: [-0.12, 0.17, 7] },
    { at: 3.6, glide: [-1.15, 0.12, 2.8, 4.4] },
    { at: 14.8, glide: [-1.35, 0.08, 2.4, 3.3] },
    { at: 18.2, glide: [-0.08, 0.24, 3.6, 8] },
  ];
  const END = 22.8;
  const focus = { x: CM.x + ah.x, y: 0, z: CM.z + ah.z };
  focus.y = insides.groundAt(focus.x, focus.z, focus.y + 1e6);
  function replay(side, from) {
    const Sg = side === -1 ? 1 : -1; // (the offsets as coronation.js writes them are the side -1 eye's)
    const out = { blocked: 0, by: new Map(), low: Infinity, aside: 0, ahead: [Infinity, -Infinity], samples: 0, inBox: 0, came: Math.hypot(from.x - focus.x, from.z - focus.z) };
    const pivot = new THREE.Vector3(from.x, from.y, from.z); // (camera.js eases its pivot so, at 9)
    orbit.update(DT, from);
    let ev = 0;
    const steps = Math.round(END / DT);
    for (let i = 0; i <= steps; i++) {
      const t = i * DT;
      while (ev < BEATS.length && BEATS[ev].at <= t + 1e-9) {
        const b = BEATS[ev++];
        if (b.set) orbit.setView(f + Sg * b.set[0], b.set[1], b.set[2]);
        if (b.glide) orbit.glideTo(f + Sg * b.glide[0], b.glide[1], b.glide[2], b.glide[3]);
      }
      orbit.update(DT, focus);
      pivot.lerp(focus, 1 - Math.exp(-DT * 9));
      if (i % 3) continue;
      const E = cam.position;
      const head = { x: pivot.x, y: pivot.y + 1.4, z: pivot.z };
      const h = drawn.hit(head, E);
      if (h) {
        out.blocked++;
        out.by.set(h.name, (out.by.get(h.name) ?? 0) + 1);
      }
      if (inBox(E)) out.inBox++;
      out.low = Math.min(out.low, E.y - drawn.land(E.x, E.z), E.y - surfaceHeight(E.x, E.z));
      const rel = { x: E.x - CM.x, z: E.z - CM.z };
      out.aside = Math.max(out.aside, Math.abs(rel.x * across.x + rel.z * across.z));
      const along = rel.x * ah.x + rel.z * ah.z;
      out.ahead = [Math.min(out.ahead[0], along), Math.max(out.ahead[1], along)];
      out.samples++;
    }
    return out;
  }
  const tell = (r) => `${r.blocked} of ${r.samples} looks blocked${r.by.size ? ` (${[...r.by].map(([n, k]) => `${n} ×${k}`).join('; ')})` : ''}, in a wall ${r.inBox}, the eye ${f2(r.low)} over the land at the least, out to ${f2(r.aside)} aside, ${f2(r.ahead[0])}…${f2(r.ahead[1])} down the aisle`;
  // he talked with her before it, out in the court: the eye there, out of every room
  const talk = beforeOf(place.post, 1.9);
  const talkAt = new THREE.Vector3(talk.x, terrainHeight(talk.x, talk.z), talk.z);
  orbit.setView(Math.PI * 0.8, 0.3, 5);
  orbit.snap();
  for (let i = 0; i < 180; i++) orbit.update(DT, talkAt);
  // cut to it under the fade (the pivot set at the focus) — and eased in from where he stood before her
  orbit.snap();
  const mine = replay(CM.side, focus);
  orbit.snap();
  const eased = replay(CM.side, { x: talk.x, y: terrainHeight(talk.x, talk.z), z: talk.z });
  orbit.snap();
  const other = replay(-CM.side, focus);
  want(mine.blocked === 0 && mine.inBox === 0 && mine.low > 0.1, `the Coronation's eye on its own side (${CM.side}): ${tell(mine)}`);
  want(eased.blocked === 0 && eased.inBox === 0 && eased.low > 0.1, `the Coronation's eye eased in from before her: ${tell(eased)}`);
  say(`the people: ${stood}/8 of the guard, the master and the kneeling man on clear, level, walkable ground in the court (the aisle falls ${f2(fall)} at the most)`);
  say(`the eye on its side (${CM.side}), cut in: ${tell(mine)}`);
  say(`the eye on its side, its pivot eased in ${f2(eased.came)} from before her: ${tell(eased)}`);
  say(`(the other side, ${-CM.side}, for the record: ${tell(other)})`);
}

// ==================== 9. update() ====================
section('update(): near and far');
{
  const shell = place.group.getObjectByName('hall-shell');
  const within = place.group.getObjectByName('hall-within');
  const glow = place.group.getObjectByName('hall-flames');
  const halos = place.group.getObjectByName('hall-halos');
  const gate = place.gate.part;
  const door = place.door.part;
  // a man off the place's whole rect (the court with its walls, the hall) by `d`, to the +x
  const xEdge = C.maxX + T;
  const off = (d) => ({ pos: { x: xEdge + d, y: 0, z: -110 } });
  const shown = () => ({ near: within.visible && glow.visible && halos.visible && place.targets.every((t) => t.pivot.visible), far: shell.visible && gate.visible && door.visible });
  place.update(DT, off(44));
  const a = shown();
  place.update(DT, off(46));
  const b = shown();
  place.update(DT, off(169));
  const c = shown();
  place.update(DT, off(171));
  const d = shown();
  place.update(DT, off(44));
  const e = shown();
  want(a.near && a.far && !b.near && b.far && !c.near && c.far && !d.near && !d.far && e.near && e.far, `put away: 44 off ${JSON.stringify(a)}, 46 off ${JSON.stringify(b)}, 169 off ${JSON.stringify(c)}, 171 off ${JSON.stringify(d)}, 44 again ${JSON.stringify(e)}`);
  // ...and from the path's mouth, the hall is seen whole
  place.update(DT, { pos: { x: M.mouth.x, y: 0, z: M.mouth.z } });
  const mouth = shown();
  want(mouth.near && mouth.far, `from the path's mouth the hall is seen whole: ${JSON.stringify(mouth)}`);
  // the flames flicker only for a man near
  const ys = () => Array.from(glow.geometry.attributes.position.array).filter((_, i) => i % 3 === 1);
  place.update(DT, off(10));
  const y1 = ys();
  place.update(DT * 7, off(10));
  const y2 = ys();
  place.update(DT, off(60));
  const y3 = ys();
  place.update(DT * 7, off(60));
  const y4 = ys();
  want(y1.some((v, i) => v !== y2[i]) && y3.every((v, i) => v === y4[i]), 'the flames flicker for a man near, and are let be far off');
  // update() with a bare position (swing.js's rule), and with nothing at all
  let threw = null;
  try {
    place.update(DT, { x: GX, y: 0, z: -108 });
    place.update(DT);
  } catch (err) {
    threw = err.message;
  }
  want(threw === null, `update() with a bare position or none: ${threw}`);
  place.update(DT, off(10));
  say('the furnishing, the straw men and the flames put away beyond 45 of the place, the shell, the gate and the door beyond 170; all of it seen from the path’s mouth; the flames still far off');
}

// ==================== 10. THE BUDGET ====================
section('the budget (DESIGN §6: ≤ 25k triangles and ≤ 14 draw calls in view, the shadow pass counted in)');
{
  const count = () => {
    let tris = 0;
    let calls = 0;
    let shadow = 0;
    place.group.traverse((o) => {
      if (!(o.isMesh || o.isPoints || o.isSprite)) return;
      for (let p = o; p; p = p.parent) if (!p.visible) return;
      calls++;
      if (o.castShadow) shadow++;
      if (o.isMesh) tris += (o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count) / 3;
    });
    return { tris: Math.round(tris), calls, shadow };
  };
  const at = (x, z, night) => {
    daylight.night = night;
    place.update(DT, { pos: { x, y: terrainHeight(x, z), z } });
    return count();
  };
  const budget = {
    dayNear: at(GX, -108, 0),
    nightNear: at(GX, -108, 1),
    dayMouth: at(M.mouth.x, M.mouth.z, 0),
    dayAway: at(C.maxX + T + 100, -110, 0),
    nightAway: at(C.maxX + T + 100, -110, 1),
    nightFar: at(C.maxX + T + 171, -110, 1),
  };
  daylight.night = 0;
  place.update(DT, { pos: { x: GX, y: 0, z: -108 } });
  for (const [k, b] of Object.entries(budget)) say(`  ${k.padEnd(9)} ${String(b.tris).padStart(6)} triangles, ${b.calls} draw calls (+${b.shadow} in the shadow pass) = ${b.calls + b.shadow}`);
  want(budget.dayNear.tris <= 25000 && budget.nightNear.tris <= 25000, `the hall is ${budget.nightNear.tris} triangles (25k allowed)`);
  want(budget.dayNear.calls + budget.dayNear.shadow <= 14 && budget.nightNear.calls + budget.nightNear.shadow <= 14, `the hall is ${budget.nightNear.calls} + ${budget.nightNear.shadow} draw calls (14 allowed, the shadow pass counted in)`);
  want(budget.dayAway.calls === 3 && budget.dayAway.shadow === 3 && budget.nightAway.calls === 3, `100 off, the hall draws ${budget.dayAway.calls} things (+${budget.dayAway.shadow}): the shell, the gate and the door`);
  want(budget.nightFar.calls === 0, `the hall still draws ${budget.nightFar.calls} things beyond 170`);
}

// ==================== the verdict ====================
if (faults.length) {
  console.log(`\n${faults.length} FAULT${faults.length > 1 ? 'S' : ''}:`);
  for (const f of faults) console.log(`  ✗ ${f}`);
  process.exit(1);
}
console.log('\nall good');
process.exit(0);
