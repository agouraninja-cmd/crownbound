// Dame Idonea's stone house, proved in plain node (a dev tool, not the game):
//   node scripts/bench/house.node.mjs
// THE FOUR MASTERS put her house of two storeys in a clearing of the wood west of the village
// (src/scene/masters/house.js, LAYOUT.masters.idonea). The whole village world is built for real (buildWorld),
// the masters' insides and the one room light made as main.js makes them, and the house built as the glue will
// build it (DESIGN §6); then:
//   · THE PLACE — every field DESIGN §6 asks for; its colliders on the END of the world's list (the world's own
//     untouched), every one square to the map, heights only where a storey needs them; its floors (the hall's
//     slab, the steps, the stair, the upper floor), its two rooms with their lights and the study's peace, the
//     eye's boxes; no light added; what is seen within dressed for an inside;
//   · THE LAND — the floor the site plan's (the highest land under it + 0.3); the land as drawn under the flags;
//     no daylight under the walls; the steps from the sill down into the land, smooth to walk;
//   · HER LECTERN — everything of it inside the solids bodies.node.mjs stands her before (STATIONS.idonea), the
//     book's top where her palms rest;
//   · THE WALK — the real createPlayer (REALM_BOUND, the village's ground with insides) walked in from the path's
//     mouth: stopped at the shut door, in at the open one, about the hall (the bench, the targets, before her),
//     up the stair, about the study, held by the walls and rails upstairs, down and out, shutting the door behind
//     him: no rise in one step taller than STEP, never inside anything solid, his feet on the floor;
//   · THE FLOORS — every height of the doorway, the stair's side, the rails and the nook held as a storey needs;
//     wherever a man can stand on either floor, nothing drawn within his body (nor, low down, within his whole
//     girth, where his feet go); the upper floor held (its walls, its rails, the wall over the door); a Rising
//     Cut held by every rail, under the upper floor landing below it — and with a rail as low as a balustrade,
//     seen to go over it;
//   · THE DOOR — E from both sides (main.js's own chooser) and from no other floor; opened and shut; refused shut
//     on a man; giving way to a man who steps into it closing; its box parked and back with its place kept, the
//     eye's box in the guard only while shut; the rider's bar; its sounds; the leaf, all through its swing, never
//     in a wall or under the floor, folded flat against the wall when open, the way clear; shut, no line from
//     within the hall gets out past its edges to the day;
//   · THE EYE — the real createOrbitCamera, wired as main.js wires the village: in the hall and in the study kept in
//     its room, under its ceiling, never in a wall; on the stair never in a wall, and not crowded with the eye
//     behind him as he climbs; beside the stair's side, swung over the stair, never let past the side; about the
//     house (and swung up over the roof from beyond the eaves and the gables) never in a wall or the roof, never
//     under the land, never crowded where a man stands in the open; at rest, nothing of the house's between the
//     eye and him; his back to the shut door, stopped at the leaf (crowded); the way open, through it;
//   · THE ARTS — src/combat/arts.js with the targets' y: every art of the five paths cast at the oak post and at
//     the pillar, each doing what its own row says there — struck; or refused, and for the right reason (oak and
//     stone have no mind to speak into; no Flight under a roof; nothing in reach to Absorb); or cast with its own
//     effect on him — none left hanging, nothing left after a reset; Flight and Absorb out of doors, before the
//     house; bolts at the walls end at their faces; nothing struck through a wall or the shut door (what is thrown
//     high never comes down in the house from without) and struck through the open one; no art upstairs (the
//     study's peace); the carries at the walls and the stair's side never take him through them — and a Shadow
//     Step begun under the sky, which no wall stops, never sets him down in the house;
//   · THE CORONATION — its mark planned as figures.md §6 plans it: the master, the kneeling man and 8/8 of the
//     guard on clear, level, walkable ground with nothing drawn standing there, and the eye's whole path through
//     the beats (the real camera, the zoom carried on each glide) clear of everything drawn, on its side;
//   · update() — the furnishing, the oak post, the flames and the door's inner face put away beyond 45, the shell
//     beyond 170, and back; the windows keep the hour;
//   · THE BUDGET — triangles and draw calls (the shadow pass counted in), near and far, by day and night.
// Exits 1 on any fault. Run it after touching src/scene/masters/house.js, swing.js, insides.js, floors.js,
// camera.js, the site plan (LAYOUT.masters.idonea) or the land about it (terrain.js, realm.js, masterwoods.js).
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
const S = await import('../../src/state/state.js');
const P = await import('../../src/state/paths.js');
const { CONFIG } = await import('../../src/state/config.js');
const { createPlayer } = await import('../../src/player/player.js');
const { createOrbitCamera } = await import('../../src/player/camera.js');
const { createArtFx } = await import('../../src/combat/artFx.js');
const { createArts } = await import('../../src/combat/arts.js');
const { solidAt, rectOnLine } = await import('../../src/combat/bump.js');
const { STATIONS, buildMasterBody } = await import('../../src/ascent/bodies.js');
const { SAVE_KEY } = await import('../../src/proving/proving.js');
const { buildHouse } = await import('../../src/scene/masters/house.js');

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
const M = LAYOUT.masters.idonea;
const H = M.house;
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

// ---------- the house, built as the glue will build it (DESIGN §6) ----------
const heard = []; // every sound the place asked for: [name, volume]
const t1 = Date.now();
const place = buildHouse({ scene, colliders: world.colliders, insides, terrainHeight, landHeight, surfaceHeight, sound: (name, vol) => heard.push([name, vol]), fx, seed: 7 });
const builtIn = Date.now() - t1;
const own = world.colliders.slice(had.colliders);
const { floor0, floor1, ceil0, ceil1 } = place.floors;
const D = place.door; // the doorway: { x0, x1, z0 (the inner face), z1 (the outer), h }
const ST = place.stair; // the stair: { x0, x1, foot, head, side, rampAt }
const sw = place.swing;
const HALL = place.rooms.hall;
const STUDY = place.rooms.study;
const X = (H.minX + H.maxX) / 2;
const Z = (H.minZ + H.maxZ) / 2;
const inside = { minX: HALL.minX, maxX: HALL.maxX, minZ: HALL.minZ, maxZ: HALL.maxZ };
const DX = (D.x0 + D.x1) / 2;
const DZ = (D.z0 + D.z1) / 2;
const SX = (ST.x0 + ST.x1) / 2; // the stair's middle line
const guard = insides.boxes.slice(had.boxes).filter((b) => b !== sw.sightBox); // the place's own boxes for the eye
say(`the world built in ${((t1 - t0) / 1000).toFixed(1)} s, the house in ${builtIn} ms: ${own.length} colliders, ${place.targets.length} targets, ${guard.length} of the eye's boxes (and the door's)`);

// the player, as main.js stands him in the village: held by its bound, on its ground (the insides')
const player = createPlayer(scene, LAYOUT.playerSpawn);
player.bound = REALM_BOUND;
player.trySpend = () => true;
player.tire = () => {};
player.setEnabled(true);
lifted(piece(MAIN, 'player.groundAt = (x, z, fromY) =>'), { player, insides, field: world.field });
// Dame Idonea at her post: the glue stands her there with a collider on her (r 0.3, as every master's) — under
// her library, for her own storey only (mentors.js: else she would stand in the way of a man upstairs)
const herHeight = buildMasterBody('idonea').height;
const overHer = insides.groundAt(place.post.x, place.post.z);
const lady = { x: place.post.x, z: place.post.z, r: 0.3, ...(overHer > place.post.y + 1 ? { y0: place.post.y - 1, y1: Math.min(place.post.y + herHeight + 0.3, overHer - 0.35) } : {}) };
const solids = [...world.colliders, lady]; // (the same boxes as the world's list: the swing parks its box in place)

// the eye, wired as main.js wires the village (its ground, its rooms, its guard: homeSight among the lines)
const canvas = { addEventListener() {}, removeEventListener() {}, requestPointerLock: () => Promise.resolve() };
const villageRooms = lifted(piece(MAIN, 'const villageRooms = (x, y, z) => {'), { world, insides }, 'villageRooms');
const wireEye = (orbitCam) => lifted(lines(MAIN, 'const villageRooms = (x, y, z) => {', 'orbitCam.setGround(', 'orbitCam.setGuard(homeSight);'), { orbitCam, insides, villageRooms, world });
const cam = new THREE.PerspectiveCamera(60, 16 / 9, 0.1, 1000);
const orbit = createOrbitCamera(cam, canvas, () => false);
wireEye(orbit);
// E: main.js's own chooser, over the world's spots and the place's (the glue puts them in world.interactables)
const chooser = (w, p) => lifted(`${piece(MAIN, 'function insideHovel() {')}\n${piece(MAIN, 'function nearestInteractable() {')}`, { world: w, player: p, insides }, 'nearestInteractable');

// ---------- what is drawn, as triangles in the world (as yard.node.mjs and hall.node.mjs ask it) ----------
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
// EVERYTHING DRAWN about a point, as triangles in the world: the land's tiles, the wood, the house — every mesh
// the sun lights or the inside material dresses (the sky, the stars, the panes and the glows are unlit; sprites
// and points are no solid). Bucketed in plan, so a line asks only the triangles under it. (Taken as it stands
// when it is made: the door as it stands then.)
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
  const standing = (x, z, r, lo, hi, leave = () => false) => {
    const found = [];
    under(x - r, z - r, x + r, z + r, (t) => {
      if (owner[t].startsWith('terrain') || leave(owner[t])) return;
      const b = t * 9;
      if (Math.max(tri[b + 1], tri[b + 4], tri[b + 7]) < lo || Math.min(tri[b + 1], tri[b + 4], tri[b + 7]) > hi) return;
      if (near2D(x, z, r, tri[b], tri[b + 2], tri[b + 3], tri[b + 5], tri[b + 6], tri[b + 8])) found.push(owner[t]);
    });
    return found;
  };
  return { count: owner.length, hit, land, standing };
}

// what the eye may not be in: the place's boxes (insides.boxes: the walls, the upper floor, the roof, the stair's
// side, the nook, the chimney, the buttresses, the plinth — and the door's while it is shut)
const inBoxes = (boxes, e) => boxes.find((b) => e.x > b.minX + 1e-6 && e.x < b.maxX - 1e-6 && e.y > b.minY && e.y < b.maxY && e.z > b.minZ + 1e-6 && e.z < b.maxZ - 1e-6) ?? null;
const inRect = (r, x, z, pad = 0) => x > r.minX - pad && x < r.maxX + pad && z > r.minZ - pad && z < r.maxZ + pad;
// ...and the same told from the PLACE's own numbers, not from its boxes (so that a box left out of the guard is
// still seen): the walls to their tops, the wall over the door, the upper floor (open over the well), the
// stair's side as high as it is drawn, the roof
const wallTop = place.floors.wallTop;
const ownSolid = [
  ...place.colliders.walls.slice(0, 5).map((w) => ({ minX: w.minX, maxX: w.maxX, minZ: w.minZ, maxZ: w.maxZ, minY: floor0 - 0.5, maxY: wallTop, name: w.name })),
  { minX: D.x0, maxX: D.x1, minZ: D.z0, maxZ: D.z1, minY: floor0 + D.h, maxY: wallTop, name: 'the wall over the door' },
  { minX: ST.x1, maxX: inside.maxX, minZ: inside.minZ, maxZ: inside.maxZ, minY: ceil0, maxY: floor1, name: 'the upper floor' },
  { minX: inside.minX, maxX: ST.x1, minZ: inside.minZ, maxZ: ST.head, minY: ceil0, maxY: floor1, name: 'the landing' },
  { minX: inside.minX, maxX: ST.x1, minZ: ST.foot, maxZ: inside.maxZ, minY: ceil0, maxY: floor1, name: 'the upper floor beyond the well’s foot' },
];
const sideSolid = (e) => (inRect({ minX: ST.x1, maxX: ST.x1 + ST.side, minZ: ST.head, maxZ: ST.foot }, e.x, e.z, -1e-6) && e.y > floor0 && e.y < ST.rampAt(e.z) + 0.9 ? { minX: ST.x1, maxX: ST.x1 + ST.side, minY: floor0, maxY: ST.rampAt(e.z) + 0.9, minZ: ST.head, maxZ: ST.foot, name: 'the stair’s side' } : null);
// ...and the roof: the slates' plane meets the walls' outer faces at their tops and rises at the roof's pitch to
// the ridge (over z); under it, over the tie beams, is nowhere the eye may be either (the study's stops under them)
const ridgeY = place.floors.ridgeY;
const roofRise = (ridgeY - wallTop) / ((H.maxZ - H.minZ) / 2); // (its rise in 1)
const roofOver = (z) => ridgeY - Math.abs(z - Z) * roofRise + 0.05; // (the slates' thickness over the plane)
const roofSolid = (e) => (inRect(H, e.x, e.z, -1e-6) && e.y > ceil1 && e.y < roofOver(e.z) ? { minX: H.minX, maxX: H.maxX, minY: ceil1, maxY: roofOver(e.z), minZ: H.minZ, maxZ: H.maxZ, name: 'the roof' } : null);
const solidOf = (e) => inBoxes(ownSolid, e) ?? sideSolid(e) ?? roofSolid(e);
const inBox = (e) => inBoxes(insides.boxes, e) ?? solidOf(e);
// the eye sees him: nothing of the house's own (its walls, its floors, the stair's side, its roof) on the line from
// the eye to where that line is held (camera.js: 1.4 over his feet), looked along every 2 cm
const lineFrom = (p) => ({ x: p.x, y: p.y + 1.4, z: p.z });
const blockedOn = (a, b) => {
  const n = Math.ceil(Math.hypot(b.x - a.x, b.y - a.y, b.z - a.z) / 0.02);
  for (let i = 1; i < n; i++) {
    const s = solidOf({ x: a.x + ((b.x - a.x) * i) / n, y: a.y + ((b.y - a.y) * i) / n, z: a.z + ((b.z - a.z) * i) / n });
    if (s) return s;
  }
  return null;
};
// a man far off (the swing's man, out of every way)
const away = { pos: { x: X + 60, y: terrainHeight(X + 60, Z + 40), z: Z + 40 } };
const stepPlace = (seconds, man = away) => {
  for (let i = 0; i < Math.round(seconds / DT); i++) place.update(DT, man);
};
const shutDoor = () => {
  sw.close(away);
  stepPlace(2.2);
};

// ==================== 1. THE PLACE ====================
section('the PLACE (DESIGN §6)');
{
  const missing = ['id', 'group', 'post', 'bench', 'targets', 'ceremony', 'spots', 'within', 'update'].filter((k) => place[k] === undefined);
  want(missing.length === 0 && place.id === 'house' && M.place === 'house', `the PLACE lacks ${missing.join(', ') || 'nothing'}; its id ${place.id} (the site plan's ${M.place})`);
  want(place.group.parent === scene, 'its group is in the scene');
  const num = (o, keys) => !!o && keys.every((k) => Number.isFinite(o[k]));
  const { post, bench, ceremony } = place;
  // her post: in the hall, on its floor, looking at the door (straight down the hall)
  const toDoor = Math.atan2(DX - post.x, DZ - post.z);
  want(num(post, ['x', 'y', 'z', 'facing']) && post.y === floor0 && insides.groundAt(post.x, post.z, floor0 + 0.5) === floor0 && insides.roomAt(post.x, post.y, post.z)?.id === HALL.id && Math.abs(post.facing - toDoor) < 0.05, `her post is ${JSON.stringify(post)} (on the hall's floor ${f3(floor0)}, in its room, facing the door at ${f2(toDoor)})`);
  // the bench: in the hall, on its floor, facing the work table against the front wall
  want(num(bench, ['x', 'y', 'z', 'facing', 'radius']) && bench.room === HALL.id && insides.roomAt(bench.x, bench.y, bench.z)?.id === HALL.id && bench.y === floor0 && Math.abs(bench.facing) < 1e-9, `the bench is ${JSON.stringify(bench)} (in the hall, on its floor, facing the table at the front wall)`);
  // the ceremony: the site plan's mark, out of doors (DESIGN §6: { x, z, facing, side })
  want(num(ceremony, ['x', 'z', 'facing', 'side']) && ceremony.x === M.ceremony.x && ceremony.z === M.ceremony.z && ceremony.facing === M.ceremony.facing && ceremony.side === M.ceremony.side && !inRect(H, ceremony.x, ceremony.z, 1) && insides.roomAt(ceremony.x, terrainHeight(ceremony.x, ceremony.z), ceremony.z) === null, `the ceremony is ${JSON.stringify(ceremony)} (the site plan's ${JSON.stringify(M.ceremony)}, out of doors)`);
  // the targets: the oak post (a pivot at its foot that rocks, unturned) and the stone pillar (none), each on the
  // hall's floor (its y), in the hall, its top told from its foot, and a ROUND collider where it stands, as wide as
  // the stone at its foot (bump.js rectOnLine passes circles: a bolt reaches it, and is not stopped at its face)
  const kinds = place.targets.map((t) => t.kind).join();
  want(place.targets.length === 2 && kinds === 'post,pillar' && place.targets.every((t) => num(t, ['x', 'y', 'z', 'r', 'top'])), `the targets are ${place.targets.length}: ${kinds}`);
  for (const t of place.targets) {
    const floor = insides.groundAt(t.x, t.z, t.y + 0.5);
    const ring = own.find((c) => c.r !== undefined && Math.hypot(c.x - t.x, c.z - t.z) < 1e-9);
    want(t.y === floor0 && Math.abs(floor - t.y) < 1e-9 && insides.roomAt(t.x, t.y, t.z)?.id === HALL.id && t.top > 1.2 && t.top < 2.4 && ring && ring.r >= t.r && ring.r < t.r + 0.2, `the ${t.kind} at (${f2(t.x)}, ${f2(t.z)}): y ${f3(t.y)}, the floor there ${f3(floor)}, top ${f2(t.top)} over it; its collider ${JSON.stringify(ring ?? null)}`);
    if (t.kind === 'post') {
      const p = t.pivot?.position;
      want(t.pivot?.isObject3D && Math.abs(p.x - t.x) < 1e-9 && Math.abs(p.z - t.z) < 1e-9 && p.y - t.y >= 0 && p.y - t.y < 0.15 && t.pivot.rotation.x === 0 && t.pivot.rotation.y === 0 && t.pivot.rotation.z === 0 && t.pivot.parent === place.group, `the oak post's pivot at (${f2(p?.x)}, ${f3(p?.y)}, ${f2(p?.z)}) (its foot, on its socket stone, unturned, in the place's group)`);
    } else want(t.pivot === null, `the pillar has a pivot (${t.pivot})`);
  }
  // the spot: the door's, with its words, its floor, its act (and what to say when it is refused); its middle on
  // the wall's inner face, the doorway's middle in x (its reach is wanted within, past the leaf's sweep)
  const ids = place.spots.map((s) => s.id).join();
  want(ids === 'house-door', `the spots are ${ids}`);
  const s = place.spots[0];
  want(num(s, ['x', 'y', 'z', 'radius', 'raise']) && s.y === floor0 && Math.abs(s.x - DX) < 1e-9 && Math.abs(s.z - D.z0) < 1e-9 && typeof s.act === 'function' && s.off === false && s.refused === 'Step clear of the door first.' && s.room === undefined, `the spot house-door: ${JSON.stringify({ ...s, act: typeof s.act })}`);
  want(s.label === 'open the door', `shut at load, the spot says "${s.label}"`);
  // no light added: the house is lit by the one room light, at its rooms' `light`
  want(countLights() === lightsBefore, `the place added ${countLights() - lightsBefore} light(s)`);
  // the world's own colliders untouched, the place's on the end: the furnishing, the walls (the last word), and
  // the door's shut box (swing.js pushes it once, after the walls)
  want(world.colliders.slice(0, had.colliders).every((c, i) => c === worldColliders[i]), "the world's own colliders were moved or changed");
  const C = place.colliders;
  const tail = own.slice(own.length - 1 - C.walls.length);
  want(own.filter((c) => c === sw.shutBox).length === 1 && own.at(-1) === sw.shutBox && C.walls.every((w, i) => tail[i] === w) && own.length === C.own.length + C.walls.length + 1, `the place's colliders: ${own.length} (the furnishing ${C.own.length}, then the walls ${C.walls.length}, then the door's box last)`);
  // every one square to the map (floors.js, the camera's rooms and its guard are all square); every number a number
  const turned = own.filter((c) => c.cos !== undefined || c.halfX !== undefined);
  const holes = own.filter((c) => (c.r !== undefined ? ![c.x, c.z, c.r].every(Number.isFinite) : ![c.minX, c.maxX, c.minZ, c.maxZ].every(Number.isFinite)) || (c.y0 !== undefined && !(Number.isFinite(c.y0) && c.y1 > c.y0)));
  want(turned.length === 0 && holes.length === 0, `${turned.length} colliders turned on the map, ${holes.length} with a hole in their numbers`);
  // heights only where a storey needs them: the hall's own things under the upper floor (their tops under its
  // ceiling), and the named ones — the stair's side and the well's rail, the nook, the rail at the well's foot,
  // the wall over the door, the door's box. Everything else plain: the same on both floors.
  const named = new Set([C.stairSide, C.nook, C.wellFoot, C.overDoor, sw.shutBox]);
  const tall = own.filter((c) => c.y0 !== undefined && !named.has(c));
  const hallOnly = tall.filter((c) => c.y0 === floor0 - 1 && c.y1 <= ceil0 + 1e-9 && (c.r !== undefined ? inRect(inside, c.x, c.z, -c.r) : inRect(inside, c.minX, c.minZ, 1e-9) && inRect(inside, c.maxX, c.maxZ, 1e-9)));
  want(tall.length === hallOnly.length && tall.length === 4 && tall.includes(C.lectern), `${tall.length} of the place's colliders have heights beside the named ones; ${hallOnly.length} of them are the hall's own (the lectern, the pricket, the oak post, the hearth)`);
  want([...named].every((c) => own.includes(c) && c.y0 !== undefined), 'the stair’s side, the nook, the rails, the wall over the door and the door’s box are on the list with their heights');
  // the rooms: the hall and the study, each the whole inside, the stair split between them by his feet; each with
  // the room light's place, under its own ceiling; the study's peace
  const added = insides.rooms.slice(had.rooms);
  want(added.length === 2 && added[0] === HALL && added[1] === STUDY && HALL.id === 'house-hall' && STUDY.id === 'house-study', `the rooms: ${added.map((r) => r.id).join()}`);
  const sameRect = (r) => r.minX === H.minX + 0.8 && r.maxX === H.maxX - 0.8 && r.minZ === H.minZ + 0.8 && r.maxZ === H.maxZ - 0.8;
  want(sameRect(HALL) && sameRect(STUDY), 'the rooms are the inside of the walls (0.8 thick)');
  want(HALL.ceilY < ceil0 && HALL.ceilY > floor0 + 2.5 && STUDY.ceilY < ceil1 && STUDY.ceilY > floor1 + 2.5, `the eye's ceilings: the hall's ${f2(HALL.ceilY)} (its joists ${f2(ceil0)}), the study's ${f2(STUDY.ceilY)} (its tie beams ${f2(ceil1)})`);
  want(HALL.minY < floor0 && HALL.maxY === STUDY.minY && HALL.maxY > floor0 + 0.5 && HALL.maxY < floor1 - 0.5 && STUDY.maxY >= ceil1, `the storeys meet at feet ${f2(HALL.maxY)} (on the stair)`);
  for (const r of added) {
    const L = r.light;
    const floor = r === HALL ? floor0 : floor1;
    want(L && inRect(r, L.x, L.z, -0.5) && L.y > floor + 1.5 && L.y < r.ceilY && L.intensity > 0, `the ${r.id}'s light ${JSON.stringify(L)}`);
  }
  want(HALL.peace === undefined && STUDY.peace === 'Not among the books.', `peace: the hall ${HALL.peace}, the study "${STUDY.peace}"`);
  const at = (x, y, z) => insides.roomAt(x, y, z)?.id ?? null;
  const third = ST.foot - (ST.foot - ST.head) / 3;
  const twoThirds = ST.foot - ((ST.foot - ST.head) * 2) / 3;
  const roomCases = [
    ['in the hall', at(X, floor0, Z), HALL.id],
    ['in the study', at(X, floor1, Z), STUDY.id],
    ['a third up the stair', at(SX, ST.rampAt(third), third), HALL.id],
    ['two thirds up the stair', at(SX, ST.rampAt(twoThirds), twoThirds), STUDY.id],
    ['on the landing', at(SX, floor1, (ST.head + inside.minZ) / 2), STUDY.id],
    ['mid-leap in the hall (feet 1.6 up)', at(X, floor0 + 1.6, Z), HALL.id],
    ['in the doorway', at(DX, floor0, DZ), null],
    ['on the steps', at(DX, floor0 - 0.1, H.maxZ + 0.6), null],
  ];
  for (const [what, got, expected] of roomCases) want(got === expected, `roomAt ${what}: ${got}, not ${expected}`);
  want(insides.peaceAt(X, floor1, Z) === 'Not among the books.' && insides.peaceAt(X, floor0, Z) === null && insides.peaceAt(DX, terrainHeight(DX, H.maxZ + 4), H.maxZ + 4) === null, 'peaceAt: the study has its peace; the hall and the land none');
  // the floors: the hall's slab, the top step, the steps, the stair, the upper floor in three (open over the well)
  want(insides.surfaces.length === had.surfaces + 7, `the floors added: ${insides.surfaces.length - had.surfaces} (the hall, the top step, the steps, the stair, the upper floor's three)`);
  // the eye's boxes: the place's, and the door's while it is shut
  want(insides.boxes.filter((b) => b === sw.sightBox).length === 1 && guard.length > 20, `the eye's boxes: ${guard.length} of the place's, and the door's once`);
  // what is drawn: the shell throwing shadow (and a part of it that only takes it), what is seen within dressed
  // for an inside (fill 0.35) throwing none, the panes and the flames unlit, the halos one cloud of points, the
  // door's two faces
  const census = [];
  place.group.traverse((o) => (o.isMesh || o.isPoints) && census.push(o));
  const nameOf = (o) => {
    for (let p = o; p; p = p.parent) if (p.name && p.name !== 'house') return p.name;
    return o.type;
  };
  const by = (n) => census.filter((o) => nameOf(o) === n);
  const fill = insideMaterial(0.35);
  const shell = by('house-shell');
  const within = by('house-inside');
  const oak = by('house-oak-post');
  const doorMeshes = by('house-door');
  const panes = [...by('house-windows-out'), ...by('house-windows-in')];
  const flames = by('house-flames');
  const halos = by('house-halos');
  want(shell.length === 2 && shell.some((o) => o.castShadow && o.receiveShadow) && shell.some((o) => !o.castShadow && o.receiveShadow), `the shell is ${shell.length} meshes (one throwing shadow, one only taking it)`);
  want(within.length === 1 && within[0].material === fill && !within[0].castShadow && oak.length === 1 && oak[0].material === fill && !oak[0].castShadow, `what is seen within (${within.length}) and the oak post (${oak.length}) dressed for an inside, fill 0.35, throwing no shadow`);
  want(doorMeshes.length === 2 && doorMeshes.filter((o) => o.castShadow).length === 1 && doorMeshes.filter((o) => o.material === fill).length === 1, `the door is ${doorMeshes.length} meshes: its outer face throwing shadow, its inner face an inside`);
  want(panes.length === 2 && panes.every((o) => o.material.isMeshBasicMaterial) && flames.length === 1 && flames[0].material.isMeshBasicMaterial && halos.length === 1 && halos[0].isPoints, `the panes (${panes.length}) and the flames (${flames.length}) unlit; the halos (${halos.length}) one cloud of points`);
  want(census.length === 10, `${census.length} meshes and points in all (10 meant)`);
  // within(): the clearing, nothing far beyond it
  const w = place.within;
  const cl = M.pieces[0];
  want(w(X, Z) && w(DX, H.maxZ + 5) && w(M.path.at(-1)[0], M.path.at(-1)[1] - 1) && !w(M.mouth.x, M.mouth.z) && !w(cl.x + cl.hx + 2, cl.z) && !w(cl.x, cl.z - cl.hz - 2) && w(cl.x + cl.hx + 0.5, cl.z, 0, 1), 'within(): the clearing (the house, its forecourt, a pace in from the path’s end at its rim), nothing beyond it (but for the pad asked)');
  say(`post (${f2(post.x)}, ${f2(post.z)}) facing ${f2(post.facing)} on the hall's floor at ${f3(post.y)}; bench (${f2(bench.x)}, ${f2(bench.z)}) facing ${f2(bench.facing)} r ${bench.radius} in ${bench.room}; ceremony (${ceremony.x}, ${ceremony.z}) facing ${ceremony.facing} side ${ceremony.side}`);
  say(`targets: ${place.targets.map((t) => `${t.kind} (${f2(t.x)}, ${f3(t.y)}, ${f2(t.z)}) r ${t.r} top ${t.top}`).join('; ')}; spot ${s.id} (${f2(s.x)}, ${f3(s.y)}, ${f2(s.z)}) r ${s.radius} raise ${s.raise}`);
  for (const r of added) say(`room ${r.id} [${r.minX}, ${r.maxX}] × [${r.minZ}, ${r.maxZ}], feet ${f2(r.minY)}..${f2(r.maxY)}, ceilY ${f2(r.ceilY)} dist ${r.dist}${r.peace ? ` peace "${r.peace}"` : ''}; its light (${f2(r.light.x)}, ${f2(r.light.y)}, ${f2(r.light.z)}) ${r.light.intensity}`);
  say(`floors: the hall ${f3(floor0)}, its joists ${f3(ceil0)}, the study ${f3(floor1)}, its tie beams ${f3(ceil1)}; ${own.length} colliders (${tall.length + named.size} with heights); ${census.length} meshes and points; her height ${f2(herHeight)} (her collider to ${f2(lady.y1)})`);
}

// ==================== 2. THE LAND ====================
section('the land: the floor, the flags, the walls’ feet, the steps');
{
  const over = (x, z) => Math.max(terrainHeight(x, z), landHeight(x, z), surfaceHeight(x, z));
  // the floor: the site plan's — the highest land under the house + 0.3 (floors.js can only RAISE the ground)
  let hi = -Infinity;
  for (let x = H.minX; x <= H.maxX + 1e-9; x += 0.1) for (let z = H.minZ; z <= H.maxZ + 1e-9; z += 0.1) hi = Math.max(hi, over(x, z));
  want(floor0 === H.floor && floor0 >= hi + 0.25 && floor0 <= hi + 0.35, `the floor ${f3(floor0)} (the site plan's ${H.floor}); the highest land under the house ${f3(hi)}`);
  // the land as drawn under the flags everywhere within (no turf through the floor)
  let poke = -Infinity;
  for (let x = inside.minX; x <= inside.maxX + 1e-9; x += 0.2) for (let z = inside.minZ; z <= inside.maxZ + 1e-9; z += 0.2) poke = Math.max(poke, over(x, z) - floor0);
  want(poke < -0.1, `the land comes to ${f3(poke)} of the floor`);
  // the walls stand in the land: a level line just over the land, from a pace out to the wall, meets the
  // house's stone all round it (no daylight under a wall, no wall afloat)
  const drawnHere = drawnAbout(X, Z, 12);
  let gaps = 0;
  let asked = 0;
  const gapAt = [];
  const faces = [
    ['+z', (u) => ({ x: u, z: H.maxZ }), [H.minX + 0.2, H.maxX - 0.2], { x: 0, z: 1 }],
    ['-z', (u) => ({ x: u, z: H.minZ }), [H.minX + 0.2, H.maxX - 0.2], { x: 0, z: -1 }],
    ['+x', (u) => ({ x: H.maxX, z: u }), [H.minZ + 0.2, H.maxZ - 0.2], { x: 1, z: 0 }],
    ['-x', (u) => ({ x: H.minX, z: u }), [H.minZ + 0.2, H.maxZ - 0.2], { x: -1, z: 0 }],
  ];
  for (const [face, on, [u0, u1], n] of faces) {
    for (let u = u0; u <= u1 + 1e-9; u += 0.4) {
      const f = on(u);
      if (face === '+z' && Math.abs(f.x - X) < 1.45) continue; // (the steps stand before the doorway)
      const out = { x: f.x + n.x * 1.2, z: f.z + n.z * 1.2 };
      const y = Math.max(drawnHere.land(out.x, out.z), drawnHere.land(f.x + n.x * 0.05, f.z + n.z * 0.05)) + 0.04;
      asked++;
      const h = drawnHere.hit({ x: out.x, y, z: out.z }, { x: f.x - n.x * 0.3, y, z: f.z - n.z * 0.3 }, (name) => name.startsWith('masterwoods'));
      if (!h || !/house/.test(h.name)) {
        gaps++;
        if (gapAt.length < 4) gapAt.push(`${face} at ${f2(u)}: ${h?.name ?? 'nothing'}`);
      }
    }
  }
  want(gaps === 0, `under the walls, ${gaps} of ${asked} level lines just over the land met no stone of the house: ${gapAt.join('; ')}`);
  // the steps: from the floor at the doorway down to the land, smooth to walk (the ground never moves more in
  // 0.05 than a ramp does), the walked land and the land as drawn together at their foot
  let jump = 0;
  for (const x of [DX - 1.0, DX, DX + 1.0]) {
    let prev = insides.groundAt(x, D.z0 - 0.3, floor0 + 0.5);
    for (let z = D.z0 - 0.3; z <= H.maxZ + 3 + 1e-9; z += 0.05) {
      const g = insides.groundAt(x, z, prev + 0.5);
      jump = Math.max(jump, Math.abs(g - prev));
      prev = g;
    }
  }
  const sill = insides.groundAt(DX, DZ, floor0 + 0.5);
  const beyond = insides.groundAt(DX, H.maxZ + 3, floor0 + 0.5);
  want(sill === floor0 && Math.abs(beyond - terrainHeight(DX, H.maxZ + 3)) < 1e-9 && jump < 0.06, `the steps: the sill at ${f3(sill)}, the land 3 out at ${f3(beyond)}; the most the ground moves in 0.05 down them ${f3(jump)}`);
  const toe = Math.abs(surfaceHeight(DX, H.maxZ + 1.6) - terrainHeight(DX, H.maxZ + 1.6));
  want(toe < 0.12, `at the steps' foot the land as drawn stands ${f3(toe)} off the walked land`);
  say(`the floor ${f3(floor0)} = the highest land under the house ${f3(hi)} + ${f3(floor0 - hi)}; the land ${f3(-poke)} or more under the flags; ${asked} level lines just over the land all met the house's stone; the steps smooth (${f3(jump)} in 0.05 at the most)`);
}

// ==================== 3. HER LECTERN ====================
section('her lectern, against the solids bodies.node.mjs stands her before (STATIONS.idonea)');
{
  const L = STATIONS.idonea.lectern;
  const post = place.post;
  // her frame (chore.stations.js): origin at her feet, +z before her, +x her LEFT
  const f = post.facing;
  const toHer = (x, y, z) => {
    const dx = x - post.x;
    const dz = z - post.z;
    return { x: dx * Math.cos(f) - dz * Math.sin(f), y: y - post.y, z: dx * Math.sin(f) + dz * Math.cos(f) };
  };
  // bodies.node.mjs's solids, as it builds them from STATIONS: the desk under the open book, the stand, the foot
  const top = (z) => L.nearUp + (z - L.near) * Math.tan(L.slope);
  const box3 = (x0, x1, y0, y1, z0, z1) => (p) => p.x > x0 && p.x < x1 && p.y > y0 && p.y < y1 && p.z > z0 && p.z < z1;
  const solid = {
    desk: (p) => p.z > L.near && p.z < L.far && Math.abs(p.x) < L.width / 2 && p.y < top(p.z) && p.y > top(p.z) - 0.07,
    stand: box3(-0.05, 0.05, 0.15, L.nearUp - 0.06, (L.near + L.far) / 2 - 0.05, (L.near + L.far) / 2 + 0.05),
    foot: box3(-0.2, 0.2, 0, 0.15, L.clear, L.far + 0.05),
  };
  // a corner of the lectern is in them if it is, or a hair (4 mm) off it is: on a solid's own face counts in
  const HAIR = 0.004;
  const offs = [];
  for (const a of [-HAIR, 0, HAIR]) for (const b of [-HAIR, 0, HAIR]) for (const c of [-HAIR, 0, HAIR]) offs.push([a, b, c]);
  const inSolids = (p) => offs.some(([a, b, c]) => Object.values(solid).some((s) => s({ x: p.x + a, y: p.y + b, z: p.z + c })));
  // everything drawn within, before her and up to her chest, off the flags: the lectern (her pricket candle stands
  // further to her left, 0.42 and more)
  const tri = worldTriangles(place.group.getObjectByName('house-inside'));
  let corners = 0;
  const out = [];
  let bookTop = -Infinity;
  let wide = 0;
  let nearest = Infinity;
  for (let i = 0; i < tri.length; i += 3) {
    const p = toHer(tri[i], tri[i + 1], tri[i + 2]);
    if (Math.abs(p.x) > 0.36 || p.z < 0.1 || p.z > 0.95 || p.y < 0.002 || p.y > 1.4) continue;
    corners++;
    if (!inSolids(p)) out.push(`(${f3(p.x)}, ${f3(p.y)}, ${f3(p.z)})`);
    bookTop = Math.max(bookTop, p.y - top(p.z));
    if (Math.abs(p.y - top(p.z)) < 0.005) wide = Math.max(wide, Math.abs(p.x));
    if (p.y < 0.15) nearest = Math.min(nearest, p.z);
  }
  want(corners > 40 && out.length === 0, `of the lectern's ${corners} corners, ${out.length} stand outside the solids her body is kept from (in her frame): ${[...new Set(out)].slice(0, 6).join(' ')}`);
  // ...and it fills them where her palms rest: the book's top on the slope, as wide as the book open
  want(Math.abs(bookTop) < 0.005 && wide > L.width / 2 - 0.04, `the open book's top ${f3(bookTop)} off the slope bodies.js gives (her palms rest on it), ${f3(wide)} out to each side (${L.width / 2})`);
  want(nearest >= L.clear - 1e-6, `the lectern's foot comes ${f3(nearest)} before her feet (STATIONS: no nearer than ${L.clear})`);
  // the collider over it: the glue's man is kept off it, she is not in it
  const box = place.colliders.lectern;
  want(box.minZ - post.z >= L.clear - 1e-9 && box.maxZ - post.z >= L.far && box.minX <= post.x - L.width / 2 && box.maxX >= post.x + L.width / 2 && !solidAt([box], post.x, post.z, 0.3, floor0), `the lectern's collider [${f2(box.minX)}, ${f2(box.maxX)}] × [${f2(box.minZ)}, ${f2(box.maxZ)}] covers it and leaves her room`);
  say(`her lectern: ${corners} corners, every one inside the solids bodies.node.mjs keeps her body from; the book's top on the slope (${f3(bookTop)} off it), ${f3(wide)} to each side; its foot ${f3(nearest)} before her feet`);
}

// ==================== 4. THE WALK ====================
section('the walk: in from the path’s mouth, about the hall, up the stair, about the study, and out');
// the eye, wherever it is: never in a box of the place's, never under the land (as walked and as drawn) out of
// doors, never crowded where a man has room; within, in its room and under its ceiling
const eye = { seen: 0, blocked: 0, blockedAt: null, inBox: 0, inBoxAt: null, low: Infinity, lowAt: null, crowded: 0, crowdedAt: new Set(), roomOut: 0, roomOutAt: null, run: 0, runAt: null, longest: 0, longestAt: null, passing: 0, deep: 0, deepAt: null, told: 0, toldAt: new Set() };
// (The eye on the move — swung by a glide as he walks at a wall — is drawn in to the wall's face by camera.js's
// guard EASED in, at 20 a second, after a line that is shortening as it swings: it may graze into a wall for a
// moment. That is camera.js's way everywhere (a house of the village the same), and is counted as it passes,
// with how deep it went: told, not a fault of the place's. AT REST the eye is never in a wall: that is the
// place's boxes, and a fault.)
const howDeep = (e, b) => Math.min(e.x - b.minX, b.maxX - e.x, e.z - b.minZ, b.maxZ - e.z, e.y - b.minY, b.maxY - e.y);
let drawn = null; // (made below: everything drawn about the place)
function lookAtEye(where, { crowdOk = false, moving = false, tellCrowded = false, from = null } = {}) {
  const e = cam.position;
  eye.seen++;
  // at rest, held on him at `from`, the eye sees him (on the move, catching up is camera.js's, as at a wall)
  const hid = from && !moving ? blockedOn(lineFrom(from), e) : null;
  if (hid) {
    eye.blocked++;
    eye.blockedAt ??= `${where}: (${f2(e.x)}, ${f2(e.y)}, ${f2(e.z)}), ${hid.name} between`;
  }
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
    // in its room: within the room's box, under its ceiling, over its floor — or, for the third of a second after
    // he has gone from one room into the other (camera.js eases the eye from the box of the room he left into this
    // one's), anywhere within the box about the two
    const floor = (r) => (r === STUDY ? floor1 : floor0);
    const was = feetRoom.since <= ROOM_EASE + 1e-9 ? feetRoom.was : null;
    const box = was
      ? { minX: Math.min(room.minX, was.minX), maxX: Math.max(room.maxX, was.maxX), minZ: Math.min(room.minZ, was.minZ), maxZ: Math.max(room.maxZ, was.maxZ), ceilY: Math.max(room.ceilY, was.ceilY), floor: Math.min(floor(room), floor(was)) }
      : { ...room, floor: floor(room) };
    if (!(e.x >= box.minX && e.x <= box.maxX && e.z >= box.minZ && e.z <= box.maxZ && e.y <= box.ceilY + 1e-9 && e.y > box.floor)) {
      eye.roomOut++;
      eye.roomOutAt ??= `${where}: (${f2(e.x)}, ${f2(e.y)}, ${f2(e.z)}) in ${room.id}${was ? ` (${f2(feetRoom.since)} s in from ${was.id})` : ''}`;
    }
  } else if (!inRect(H, e.x, e.z)) {
    const over = Math.min(e.y - terrainHeight(e.x, e.z), e.y - surfaceHeight(e.x, e.z), drawn ? e.y - drawn.land(e.x, e.z) : Infinity);
    if (over < eye.low) {
      eye.low = over;
      eye.lowAt = `${where}: (${f2(e.x)}, ${f2(e.y)}, ${f2(e.z)})`;
    }
  }
  if (orbit.crowded()) {
    if (tellCrowded) {
      eye.told++;
      eye.toldAt.add(where);
    } else if (!crowdOk) {
      eye.crowded++;
      eye.crowdedAt.add(where);
    }
  }
}
// the world stepped: him, the eye on him, the place (its door, its flames); and the room his feet are in, with the
// one they were in before it and how long ago they left it (camera.js eases the eye from room to room)
const ROOM_EASE = 0.35; // (camera.js's ease, in seconds)
const feetRoom = { now: null, was: null, since: Infinity };
function stepWorld() {
  player.update(DT, orbit.getYaw(), solids);
  orbit.update(DT, player.pos);
  place.update(DT, player);
  const r = insides.roomAt(player.pos.x, player.pos.y, player.pos.z);
  feetRoom.since += DT;
  if (r && feetRoom.now && r !== feetRoom.now) {
    feetRoom.was = feetRoom.now;
    feetRoom.since = 0;
  }
  if (r) feetRoom.now = r;
}
// how deep he stands in anything solid on his own floor: the most a girth less than his own still finds something
const sunk = () => {
  let deep = 0;
  for (const depth of [0.02, 0.05, 0.1]) if (solidAt(solids, player.pos.x, player.pos.z, RADIUS - depth, player.pos.y)) deep = Math.max(deep, depth);
  return deep;
};
// walked through points: arrived or not, and the worst of the way
function walk(points, seconds, what, { crowdOk = false, tellCrowded = false, swing = true } = {}) {
  let arrived = false;
  player.walkRoute(points, () => (arrived = true));
  const way = { arrived: false, rise: 0, drop: 0, deep: 0, feet: 0, off: 0, frames: 0 };
  let prev = player.pos.y;
  let glide = 0;
  for (let i = 0; i < Math.round(seconds / DT) && !arrived; i++) {
    // the eye swung about him as he goes (as a man's mouse would): round, up and down, in and out
    if (swing && i % 90 === 0) {
      glide++;
      orbit.glideTo(orbit.getYaw() + 1.3, [0.05, 0.45, 1.0, -0.08][glide % 4], 1.2, [4, 7, 10][glide % 3]);
    }
    stepWorld();
    way.frames++;
    way.rise = Math.max(way.rise, player.pos.y - prev);
    way.drop = Math.min(way.drop, player.pos.y - prev);
    prev = player.pos.y;
    way.deep = Math.max(way.deep, sunk());
    if (!player.airborne) way.feet = Math.max(way.feet, Math.abs(player.pos.y - player.groundAt(player.pos.x, player.pos.z, player.pos.y + 0.5)));
    if (REALM_BOUND.clamp({ x: player.pos.x, z: player.pos.z })) way.off++;
    lookAtEye(what, { crowdOk, tellCrowded, moving: true });
  }
  eye.run = 0;
  player.walkRoute([], () => {});
  way.arrived = arrived;
  return way;
}
// E where he stands: main.js's chooser over the world's spots and the place's
const choose = chooser({ interactables: [...place.spots, ...world.interactables], hovelInterior: world.hovelInterior }, player);
const beforeOf = (p, d) => ({ x: p.x + Math.sin(p.facing) * d, z: p.z + Math.cos(p.facing) * d });
const [oakT, pillarT] = place.targets;
{
  // everything drawn about the place and its path (the land, the wood, the house), and the land as drawn
  drawn = drawnAbout((M.mouth.x + X) / 2, (M.mouth.z + Z) / 2, Math.hypot(M.mouth.x - X, M.mouth.z - Z) / 2 + 40);
  // the instrument first: it sees the house's wall, the land and a trunk of the wood when a line goes through
  // them, and nothing on a line through the open air of the clearing
  const g = (x, z, up) => ({ x, y: terrainHeight(x, z) + up, z });
  const through = (a, b) => drawn.hit(a, b)?.name ?? null;
  const trunk = world.masterwoods.trees.find((t) => Math.hypot(t.x - X, t.z - Z) < 45 && world.masterwoods.colliders.some((c) => Math.hypot(c.x - t.x, c.z - t.z) < 0.01));
  const wall = through(g(H.minX - 2, Z, 1.5), { x: X, y: floor0 + 1.5, z: Z });
  const land = through(g(DX + 4, H.maxZ + 6, 1), g(DX + 5, H.maxZ + 6, -1));
  const tree = trunk ? through(g(trunk.x - 2, trunk.z, 1), g(trunk.x + 2, trunk.z, 1)) : null;
  const air = through(g(DX - 3, H.maxZ + 6, 1.4), g(DX + 2, H.maxZ + 9, 3));
  want(/house-shell/.test(wall ?? '') && /^terrain/.test(land ?? '') && /masterwoods/.test(tree ?? '') && air === null, `the line test is blind: through the house's wall ${wall}, into the land ${land}, through a trunk ${tree}, through the clearing's air ${air}`);
  say(`${drawn.count} drawn triangles about the place and its path (a line through the west wall meets ${wall?.split(' < ')[0]}, into the land ${land?.split(' < ')[0]}, through a trunk ${tree?.split(' < ')[0]}; through the clearing's air nothing)`);

  const end = { x: M.path.at(-1)[0], z: M.path.at(-1)[1] };
  const post = place.post;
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
    want(w.arrived && there < 0.3, `he did not get ${what}: stopped at (${f2(player.pos.x)}, ${f3(player.pos.y)}, ${f2(player.pos.z)}), ${f2(there)} short`);
    return w;
  };
  const press = (id, what) => {
    const s = choose();
    want(s?.id === id, `E ${what}: ${s?.id ?? 'nothing'} offered, not ${id}`);
    return s ? s.act(player) : null;
  };
  const onFloor = (y, what) => want(Math.abs(player.pos.y - y) < 1e-9, `${what}: he stands at ${f3(player.pos.y)}, not on the floor at ${f3(y)}`);
  player.respawn(M.mouth.x, M.mouth.z);
  orbit.setView(Math.atan2(M.mouth.x - end.x, M.mouth.z - end.z), 0.35, 7); // (behind him as he sets off)
  orbit.snap();
  leg('in along the path from its mouth', M.path.map(([x, z]) => ({ x, z })), 40);
  leg('across the forecourt to the steps’ foot', [{ x: DX, z: H.maxZ + 2.4 }], 10);
  // up the steps to the shut door: stopped at its face, on the top step
  let w = walk([{ x: DX, z: inside.maxZ - 2 }], 4, 'up the steps to the shut door', { crowdOk: true });
  add(w);
  const onStep = Math.abs(player.pos.y - insides.groundAt(player.pos.x, player.pos.z, player.pos.y + 0.5)) < 1e-9 && Math.abs(player.pos.y - floor0) < 1e-9;
  want(!w.arrived && Math.abs(player.pos.z - (D.z1 + RADIUS)) < 0.03 && onStep, `the shut door stops him at its face: ${f3(player.pos.z - D.z1)} out from it, on the top step at ${f3(player.pos.y)} (the floor within ${f3(floor0)})`);
  say(`the shut door: he stopped ${f3(player.pos.z - D.z1)} out from its face, on the top step (y ${f3(player.pos.y)})`);
  want(press('house-door', 'on the top step') === true && sw.state === 'opening', `the door opens (${sw.state})`);
  for (let i = 0; i < 110; i++) stepWorld();
  want(sw.state === 'open', `the door stood open after 1.8 s (${sw.state})`);
  leg('in at the door to the middle of the hall', [{ x: DX, z: inside.maxZ - 2.2 }], 10);
  onFloor(floor0, 'in the hall');
  want(insides.roomAt(player.pos.x, player.pos.y, player.pos.z)?.id === HALL.id, 'in the hall he is in its room');
  leg('to the work table (the bench)', [{ x: place.bench.x, z: place.bench.z }], 10);
  want(Math.abs(player.pos.y - floor0) < 1e-9 && !solidAt(solids, place.bench.x, place.bench.z, RADIUS, floor0) && insides.roomAt(place.bench.x, floor0, place.bench.z)?.id === place.bench.room, 'the bench: he stands there clear of everything, on the floor, in its room');
  leg('before the oak post', [{ x: oakT.x - 1.6, z: oakT.z }], 10);
  leg('before her, past the warded circle', [{ x: X, z: Z - 0.5 }, beforeOf(post, 1.6)], 12);
  leg('before the pillar', [{ x: pillarT.x + 1.6, z: pillarT.z }], 10);
  leg('to the stair’s foot', [{ x: pillarT.x + 1.4, z: inside.maxZ - 1.0 }, { x: SX, z: inside.maxZ - 0.75 }], 12);
  onFloor(floor0, 'at the stair’s foot');
  // up the stair onto the landing (the eye drawn in to his head when it is swung into the west wall: told)
  leg('up the stair onto the landing', [{ x: SX, z: (ST.head + inside.minZ) / 2 + 0.2 }], 12, { tellCrowded: true });
  onFloor(floor1, 'on the landing');
  leg('off the landing into the study', [{ x: ST.x1 + 1.0, z: ST.head - 0.6 }, { x: X, z: Z }], 12);
  onFloor(floor1, 'in the study');
  want(insides.roomAt(player.pos.x, player.pos.y, player.pos.z)?.id === STUDY.id, 'in the study he is in its room');
  leg('about the study: by the hearth’s breast, by the desk, by the window seat', [{ x: inside.maxX - 1.5, z: Z + 0.5 }, { x: inside.maxX - 1.5, z: inside.minZ + 1.6 }, { x: X, z: inside.minZ + 1.2 }], 16);
  leg('to the corner beyond the well’s foot', [{ x: X - 1.2, z: inside.maxZ - 0.7 }, { x: SX, z: inside.maxZ - 0.7 }], 12);
  onFloor(floor1, 'in the corner beyond the well’s foot');
  leg('back round the well to the landing', [{ x: X - 2, z: inside.maxZ - 0.7 }, { x: ST.x1 + 0.9, z: Z }, { x: ST.x1 + 0.9, z: ST.head - 0.6 }, { x: SX, z: ST.head - 0.6 }], 16);
  leg('down the stair to its foot', [{ x: SX, z: ST.foot + 0.6 }], 12, { tellCrowded: true });
  onFloor(floor0, 'at the stair’s foot again');
  leg('out at the door and down a step', [{ x: DX - 0.8, z: inside.maxZ - 0.8 }, { x: DX, z: inside.maxZ - 0.6 }, { x: DX, z: D.z1 + 0.8 }], 12);
  want(press('house-door', 'on the steps, the door open') === true && sw.state === 'closing', `the door shuts behind him (${sw.state})`);
  leg('down the steps and across the forecourt', [{ x: DX, z: H.maxZ + 2.4 }, end], 12);
  want(sw.state === 'shut', `the door is shut (${sw.state})`);
  leg('back along the path to its mouth', [...M.path.slice(0, -1).reverse().map(([x, z]) => ({ x, z }))], 40);
  want(sec.rise <= insides.STEP && sec.rise < 0.2, `the biggest rise in one step of the walk was ${f3(sec.rise)} (STEP ${insides.STEP})`);
  want(sec.deep === 0, `on the walk he stood ${sec.deep} inside something solid`);
  want(sec.feet < 1e-6, `on the walk his feet were ${f3(sec.feet)} off the floor under them`);
  want(sec.off === 0, `on the walk he was ${sec.off} frames off the walkable land`);
  say(`walked ${(sec.frames * DT).toFixed(1)} s: every leg arrived; the biggest rise in a step ${f3(sec.rise)}, the biggest drop ${f3(-sec.drop)}; never inside anything solid; his feet on the floor`);
}

// ==================== 5. THE FLOORS ====================
section('the floors: every height held as a storey needs; the upper floor held; a Rising Cut at every rail');
{
  const C = place.colliders;
  // at every height his feet can be, the doorway (shut), the stair's side, the rails and the nook hold — or let
  // him by — as the storeys need
  const heights = [];
  for (let y = floor0 - 0.4; y <= ceil1 - 0.4 + 1e-9; y += 0.05) heights.push(y);
  const solidFor = (x, z, test) => heights.filter((y) => !test(y, solidAt(world.colliders, x, z, 0, y)));
  // shut: the doorway is solid at every height (the door's box below, the wall over the door above)
  shutDoor();
  const doorShut = solidFor(DX, DZ, (y, s) => s);
  sw.open();
  stepPlace(2.2);
  // open: the doorway is open to a man on the hall's floor (and to a Rising Cut's height in it), the wall over the
  // door solid to a man upstairs
  const doorOpen = solidFor(DX, DZ, (y, s) => (y < floor0 + 1.85 ? !s : y >= floor1 - 0.3 ? s : true));
  shutDoor();
  const side = solidFor(ST.x1 + ST.side / 2, (ST.head + ST.foot) / 2, (y, s) => s); // the stair's side: at every height
  const rail = solidFor(SX, ST.foot + ST.side / 2, (y, s) => (y < floor0 + 1.85 ? !s : y >= floor1 - 0.3 ? s : true)); // the well's foot: upstairs only
  const nook = solidFor(SX, (ST.head + inside.minZ) / 2, (y, s) => (y < floor0 + 1.85 ? s : y >= floor1 - 0.3 ? !s : true)); // the nook: the hall's, never the landing's
  const show = (list) => (list.length ? `${list.length} heights wrong (${list.slice(0, 3).map(f2).join(', ')}…)` : 'right at every height');
  want(doorShut.length === 0, `the shut doorway: ${show(doorShut)}`);
  want(doorOpen.length === 0, `the open doorway (open below, the wall over the door upstairs): ${show(doorOpen)}`);
  want(side.length === 0 && rail.length === 0 && nook.length === 0, `the stair's side ${show(side)}; the rail at the well's foot ${show(rail)}; the nook ${show(nook)}`);
  // the upper floor: nothing upstairs stands where nothing stands below it, but the rails and the wall over the
  // door — every collider with no heights holds a man on both floors where something is DRAWN on both floors
  const plain = C.own.filter((c) => c.y0 === undefined && inRect(inside, c.r !== undefined ? c.x : (c.minX + c.maxX) / 2, c.r !== undefined ? c.z : (c.minZ + c.maxZ) / 2));
  const bare = [];
  for (const c of plain) {
    const cx = c.r !== undefined ? c.x : (c.minX + c.maxX) / 2;
    const cz = c.r !== undefined ? c.z : (c.minZ + c.maxZ) / 2;
    const r = c.r !== undefined ? c.r : Math.min(c.maxX - c.minX, c.maxZ - c.minZ) / 2;
    for (const [floor, name] of [[floor0, 'the hall'], [floor1, 'the study']]) {
      if (drawn.standing(cx, cz, r, floor + 0.1, floor + 1.4, (n) => !/house-inside/.test(n)).length === 0) bare.push(`${c.name} in ${name}`);
    }
  }
  want(plain.length >= 6 && bare.length === 0, `of ${plain.length} colliders with no heights within, nothing is drawn at ${bare.join('; ') || 'none'}`);
  // ...and nothing a man walks into stands drawn where nothing holds him: on each floor, wherever his girth is
  // clear of every collider of that floor, nothing within (but the door's leaf) stands within his body
  const loose = [];
  const covered = [];
  const laid = []; // on each floor, how many places show its face, a rug on it, a joint in it
  let looked = 0;
  for (const [floor, name] of [[floor0, 'the hall'], [floor1, 'the study']]) {
    const seen = { name, face: 0, rug: 0, joint: 0 };
    laid.push(seen);
    for (let x = inside.minX + RADIUS; x <= inside.maxX - RADIUS + 1e-9; x += 0.25) {
      for (let z = inside.minZ + RADIUS; z <= inside.maxZ - RADIUS + 1e-9; z += 0.25) {
        const g = insides.groundAt(x, z, floor + 0.5);
        if (Math.abs(g - floor) > 1e-9 || solidAt(solids, x, z, RADIUS, g)) continue; // (the stair, the well; where he cannot stand)
        if (floor === floor0 && inRect({ minX: ST.x0, maxX: ST.x1 + ST.side, minZ: ST.head, maxZ: ST.foot }, x, z, RADIUS)) continue; // (under the stair: stone, sealed by its side, the walls and the ramp)
        looked++;
        // his body a hand within his girth; low down, his feet in a stride, out to it
        const found = [...drawn.standing(x, z, RADIUS - 0.12, g + 0.03, g + 1.45, (n) => !/house-inside/.test(n)), ...drawn.standing(x, z, RADIUS - 0.03, g + 0.03, g + 0.3, (n) => !/house-inside/.test(n))];
        if (found.length && loose.length < 6) loose.push(`${name} at (${f2(x)}, ${f2(z)})`);
        // and what he stands on, as drawn, is the floor itself (the flags, the boards; a joint between them shows
        // what they are laid on, a little lower), or a rug no thicker than 2 cm on it, nothing of the shell's —
        // but at the stair's head and foot, where the treads meet the floor
        const atTread = x > ST.x0 && x < ST.x1 && Math.min(Math.abs(z - ST.head), Math.abs(z - ST.foot)) < 0.13;
        const under = drawn.hit({ x, y: g + 0.5, z }, { x, y: g - 0.3, z });
        const at = under ? g + 0.5 - 0.8 * under.t : null;
        if (!atTread && (!under || !/house-inside/.test(under.name) || at > g + 0.02 || at < g - 0.04) && covered.length < 6) covered.push(`${name} at (${f2(x)}, ${f2(z)}): ${under ? `${under.name} at ${f3(at)}` : 'nothing'}`);
        // (the face is within a few millimetres of where he walks: the flags 4 mm under it, the boards 2; what
        // they are laid on shows lower, 1 cm and more — in a joint, or everywhere if they were sunk under it)
        if (!atTread && under && /house-inside/.test(under.name)) seen[at > g + 0.008 ? 'rug' : at < g - 0.008 ? 'joint' : 'face']++;
      }
    }
  }
  want(loose.length === 0, `something drawn stands where a man walks into it: ${loose.join('; ')}`);
  want(covered.length === 0, `the floor he stands on is not what is drawn under his feet: ${covered.join('; ')}`);
  // ...and it is the flags and the boards that are seen, not what they are laid on: joints are few (the places
  // are a grid, the boards a little wider than its step: one column in six falls in a seam, so up to a third)
  const laidSay = laid.map((l) => `${l.name} ${l.face} on its face, ${l.rug} on a rug, ${l.joint} in a joint`).join('; ');
  want(laid.every((l) => l.joint <= (l.face + l.rug + l.joint) / 3), `the floor seen is what it is laid on, not its flags or boards (a third of it or more a joint): ${laidSay}`);
  say(`the doorway, the stair's side, the well's foot and the nook right at all ${heights.length} heights from ${f2(heights[0])} to ${f2(heights.at(-1))}; ${plain.length} colliders with no heights each with something drawn on both floors; ${looked} places a man can stand, none of them in anything drawn, the floor as drawn under every one (${laidSay})`);

  // held upstairs: at the wall over the open door, at the well's rail, at the rail at its foot, at the walls
  sw.open();
  stepPlace(2.2);
  const held = [
    ['the wall over the open door', { x: DX, z: inside.maxZ - 2.5 }, { x: DX, z: H.maxZ + 3 }, () => player.pos.z < inside.maxZ - RADIUS + 0.03],
    ['the well’s rail, from the study', { x: ST.x1 + ST.side + 1.5, z: Z }, { x: ST.x0 - 1, z: Z }, () => player.pos.x > ST.x1 + ST.side + RADIUS - 0.03],
    ['the rail at the well’s foot', { x: SX, z: inside.maxZ - 0.6 }, { x: SX, z: Z }, () => player.pos.z > ST.foot + ST.side + RADIUS - 0.03],
    ['the back wall', { x: inside.maxX - 0.85, z: Z - 2 }, { x: inside.maxX - 0.85, z: H.minZ - 3 }, () => player.pos.z > inside.minZ + RADIUS - 0.03],
    ['the east wall', { x: inside.maxX - 2, z: Z + 3.2 }, { x: H.maxX + 3, z: Z + 3.2 }, () => player.pos.x < inside.maxX - RADIUS + 0.03],
    ['the front wall', { x: X - 2.6, z: inside.maxZ - 2 }, { x: X - 2.6, z: H.maxZ + 3 }, () => player.pos.z < inside.maxZ - RADIUS + 0.03],
    ['the west wall, from the landing', { x: ST.x1 - 0.2, z: (ST.head + inside.minZ) / 2 }, { x: H.minX - 3, z: (ST.head + inside.minZ) / 2 }, () => player.pos.x > inside.minX + RADIUS - 0.03],
  ];
  for (const [what, from, to, ok] of held) {
    player.respawn(from.x, from.z, floor1 + 0.05);
    orbit.snap();
    const w = walk([to], 5, `upstairs at ${what}`, { crowdOk: true });
    want(!w.arrived && ok() && Math.abs(player.pos.y - floor1) < 1e-9 && w.deep === 0, `upstairs, a walk at ${what} went to (${f2(player.pos.x)}, ${f3(player.pos.y)}, ${f2(player.pos.z)})`);
  }
  say(`the upper floor held him: ${held.length} walks at its walls, its rails and the wall over the open door`);
  shutDoor();

  // a Rising Cut (paths.js lift 9.4, the art's hang while he is at it), carried at a rail all the while
  const risingCut = (x, z, floor, vx, vz) => {
    player.respawn(x, z, floor + 0.05);
    player.startArt({ anim: 'rise', time: 1.4 });
    player.carry(vx, vz, 1.4);
    player.launch(9.4);
    let apex = player.pos.y;
    for (let i = 0; i < Math.round(2.2 / DT); i++) {
      stepWorld();
      apex = Math.max(apex, player.pos.y);
    }
    return { apex: apex - floor, x: player.pos.x, z: player.pos.z, y: player.pos.y };
  };
  const cuts = [
    ['at the well’s rail, from the study', ST.x1 + ST.side + 0.6, Z, floor1, -3.5, 0, (r) => r.x > ST.x1 + ST.side && Math.abs(r.y - floor1) < 1e-9],
    ['at the rail at the well’s foot', SX, inside.maxZ - 0.5, floor1, 0, -3.5, (r) => r.z > ST.foot + ST.side && Math.abs(r.y - floor1) < 1e-9],
    ['at the wall over the door', DX, inside.maxZ - 0.9, floor1, 0, 3.5, (r) => r.z < inside.maxZ && Math.abs(r.y - floor1) < 1e-9],
    ['on the stair, at its side', SX, Z, ST.rampAt(Z), 3.5, 0, (r) => r.x < ST.x1 && Math.abs(r.y - ST.rampAt(r.z)) < 1e-6],
    ['in the hall, at the stair’s side', ST.x1 + ST.side + 0.6, Z - 1, floor0, -3.5, 0, (r) => r.x > ST.x1 + ST.side && Math.abs(r.y - floor0) < 1e-9],
  ];
  let lowest = Infinity;
  for (const [what, x, z, floor, vx, vz, ok] of cuts) {
    const r = risingCut(x, z, floor, vx, vz);
    lowest = Math.min(lowest, r.apex);
    want(ok(r), `a Rising Cut ${what}: ended at (${f2(r.x)}, ${f3(r.y)}, ${f2(r.z)})`);
  }
  want(lowest > 1.4, `the Rising Cut lifted his feet only ${f3(lowest)} (it should clear a balustrade's 1.1)`);
  // a Rising Cut under the upper floor: he comes down where he went up, his head short of the joists
  const under = risingCut(X + 1, Z + 1, floor0, 0, 0);
  want(Math.abs(under.y - floor0) < 1e-9 && under.apex + 1.45 < ceil0 - floor0, `a Rising Cut under the upper floor lands on the hall's floor (y ${f3(under.y)}, his head at most ${f3(under.apex + 1.45)} up of ${f3(ceil0 - floor0)})`);
  // (the check can fail: with the well's rail only as high as a balustrade, the same Rising Cut goes over it)
  const railTop = C.stairSide.y1;
  C.stairSide.y1 = floor1 + 1.1;
  const over = risingCut(ST.x1 + ST.side + 0.6, Z, floor1, -3.5, 0);
  C.stairSide.y1 = railTop;
  want(over.x < ST.x1 + ST.side && over.y < floor1 - 0.5, `(the check can fail: a rail 1.1 high should let a Rising Cut over it — he ended at (${f2(over.x)}, ${f3(over.y)}))`);
  say(`a Rising Cut held at every rail (his feet ${f3(lowest)} up at the least), and under the upper floor lands below it (his head ${f3(under.apex + 1.45)} up of ${f3(ceil0 - floor0)}); with the well's rail 1.1 high he went over it, onto the stair at ${f3(over.y)}`);
}

// ==================== 6. THE DOOR ====================
section('the door: E, refused shut on a man, the boxes, the bar, the sounds, the leaf');
{
  const man = (x, z, y) => ({ pos: { x, y: y ?? player.groundAt(x, z, Infinity), z } });
  shutDoor();
  const spot = place.spots[0];
  // E from both sides, and not from across the hall, from the steps' foot, or from upstairs over the doorway
  {
    const p = { pos: { x: 0, y: 0, z: 0 } };
    const nearest = chooser({ interactables: [...place.spots, ...world.interactables], hovelInterior: world.hovelInterior }, p);
    const at = (x, z, y) => {
      p.pos = { x, y: y ?? insides.groundAt(x, z, Infinity), z };
      return nearest()?.id ?? null;
    };
    const cases = [
      ['before the door, on the top step', at(DX, D.z1 + 0.6, floor0), 'house-door'],
      ['before the door, within the hall', at(DX, D.z0 - 0.9, floor0), 'house-door'],
      ['in the middle of the hall', at(X, Z, floor0), null],
      ['at the foot of the steps', at(DX, H.maxZ + 2.2), null],
      ['upstairs, over the doorway', at(DX, D.z0 - 0.6, floor1), null],
    ];
    for (const [what, got, expected] of cases) want(got === expected, `E ${what}: ${got}, not ${expected}`);
  }
  const list = world.colliders;
  const index = list.indexOf(sw.shutBox);
  const home = { ...sw.shutBox };
  heard.length = 0;
  // opened by E (its spot's act), its box parked as it passes half open, its eye's box out of the guard
  const near = man(DX, DZ + 1.5, floor0);
  place.update(0, near);
  want(spot.act(near.pos) === true && sw.state === 'opening' && sw.solid() && spot.label === 'shut the door', `E opens the door: ${sw.state}, still solid until half open; its spot now says "${spot.label}"`);
  let parkedAt = null;
  for (let i = 0; i < 150; i++) {
    place.update(DT, near);
    if (parkedAt === null && sw.shutBox.minX > 1e5) parkedAt = sw.at;
  }
  want(sw.state === 'open' && parkedAt !== null && parkedAt >= 0.5 && parkedAt < 0.6, `the door opened, its box parked at ${parkedAt}`);
  want(list.indexOf(sw.shutBox) === index && !insides.boxes.includes(sw.sightBox), 'open, the door’s box keeps its place in the world’s list, and its eye’s box is out of the guard');
  // refused shut on a man: in the way, at the way's edge, where the leaf sweeps; allowed beside; and E with no
  // man given (the glue's act()) asks the last man the door was told of
  for (const [what, m] of [['in the doorway', man(DX, DZ, floor0)], ['just outside it, his girth over it', man(DX, D.z1 + 0.3, floor0)], ['where the leaf sweeps', man(D.x0 + 0.5, D.z0 - 0.8, floor0)]]) {
    place.update(0, m);
    want(spot.act(m.pos) === 'in-the-way' && sw.state === 'open', `a close of the door with a man ${what}: ${sw.state}`);
    want(spot.act() === 'in-the-way' && sw.state === 'open', `a close of the door with no man given, the last told of ${what}: ${sw.state}`);
  }
  const beside = man(D.x1 + 1.3, D.z0 - 0.6, floor0);
  place.update(0, beside);
  want(!sw.inTheWay(beside), 'a man beside the door’s sweep is in its way');
  const tipAt = (out) => man(D.x0, D.z0 - 0.06 - (D.x1 - D.x0) - out, floor0);
  want(sw.inTheWay(tipAt(0.3)) && !sw.inTheWay(tipAt(0.6)), 'a man 0.3 past the door’s tip, half way round, is in its way; 0.6 past, not');
  // a close allowed with him clear; he steps into it: it gives way; asked again, it shuts — its box never back while
  // the leaf still stands half open or more on its way home (a man might yet pass there), and home once shut
  const clear = man(DX, DZ + 2.4);
  place.update(0, clear);
  want(spot.act(clear.pos) === true && sw.state === 'closing', `a close of the door with a man clear of it (${sw.state})`);
  stepPlace(0.4, clear);
  place.update(DT, man(DX, DZ, floor0));
  want(sw.state === 'opening', `a closing door gives way to a man who steps into it (${sw.state})`);
  stepPlace(2.0, clear);
  want(spot.act(clear.pos) === true, 'asked again with him clear, the door shuts');
  let early = 0;
  for (let i = 0; i < 150; i++) {
    place.update(DT, clear);
    if (sw.state === 'closing' && sw.shutBox.minX < 1e5 && sw.at >= 0.5) early++;
  }
  const box = sw.shutBox;
  want(sw.state === 'shut' && early === 0 && box.minX === home.minX && box.maxX === home.maxX && box.minZ === home.minZ && box.maxZ === home.maxZ && box.y0 === home.y0 && box.y1 === home.y1 && list.indexOf(box) === index, `shut, the door's box is home (back while the leaf still stood half open on ${early} frames), in its place in the list`);
  want(insides.boxes.filter((b) => b === sw.sightBox).length === 1, 'shut, the door’s eye’s box is in the guard once');
  // its sounds, at its frame: a creak as it leaves it, a thud as it meets it — once each a swing
  const told = heard.map(([n]) => n).join(' ');
  want(told === 'creak creak shut', `the door's sounds: ${told} (opened, opened again as it gave way, shut)`);
  want(heard.every(([, v]) => v > 0.8 && v <= 1), `the door heard near at ${heard.map(([, v]) => f2(v)).join(' ')}`);
  heard.length = 0;
  const off9 = man(DX + 9, DZ + 1);
  place.update(0, off9);
  sw.open();
  stepPlace(2.2, off9);
  sw.close(off9);
  stepPlace(2.2, off9);
  const soft = heard.slice();
  heard.length = 0;
  const off42 = man(DX + 30, DZ + 30);
  place.update(0, off42);
  sw.open();
  stepPlace(2.2, off42);
  sw.close(off42);
  stepPlace(2.2, off42);
  want(soft.length === 2 && soft.every(([, v]) => v > 0.2 && v < 0.6) && heard.length === 0, `the door heard 9 off at ${soft.map(([n, v]) => `${n} ${f2(v)}`).join(', ')}; 42 off: ${heard.length} sounds`);
  // the rider's bar: on horseback (or with the plough) the open way is held, by the box (its heights kept)
  sw.open();
  stepPlace(2.2, clear);
  const rider = man(DX, DZ + 2.4);
  rider.riding = true;
  place.update(DT, rider);
  want(sw.barred() && sw.shutBox.minX === home.minX, 'on horseback the open door is barred by its box');
  const hauler = man(DX, DZ + 2.4);
  hauler.haul = { fake: true };
  place.update(DT, hauler);
  want(sw.barred() && sw.shutBox.minX === home.minX, 'with the plough in his hands, the door is barred too');
  place.update(DT, clear);
  want(!sw.barred() && sw.shutBox.minX > 1e5, 'on foot again, the door’s way is open');
  shutDoor();
  want(sw.state === 'shut', 'the door is shut for what follows');

  // shut behind him, from within: the door open, a man backs away from the middle of its inner face along lines
  // turned −30…30° from square, pressing E at every 0.05 — main.js's chooser, then the spot's own act: on every
  // line it must shut somewhere before E stops offering it. (The leaf folds flat into the hall, a half turn about
  // a hinge beside the doorway, and a close is refused while he stands where it sweeps: the spot must reach past.)
  const shutWithin = [];
  {
    const p = { pos: { x: 0, y: 0, z: 0 } };
    const nearest = chooser({ interactables: [...place.spots, ...world.interactables], hovelInterior: world.hovelInterior }, p);
    for (const deg of [-30, -15, 0, 15, 30]) {
      sw.open();
      stepPlace(2.2);
      const a = (deg * Math.PI) / 180;
      let shut = null;
      let refused = 0;
      let offered = false;
      for (let d = 0.3; d <= 4 + 1e-9 && shut === null; d += 0.05) {
        const x = DX + Math.sin(a) * d;
        const z = D.z0 - Math.cos(a) * d;
        if (solidAt(solids, x, z, RADIUS, floor0)) continue; // (no man stands there)
        p.pos = { x, y: floor0, z };
        if (nearest() !== spot) {
          if (offered) break; // (the prompt is gone: he backed out of its reach)
          continue;
        }
        offered = true;
        if (spot.act(p.pos) === true) shut = d;
        else refused++;
      }
      want(shut !== null && sw.state === 'closing', `from within, backing away from the door ${deg}° from square: ${shut === null ? `never shut (refused ${refused} times, then E was gone)` : sw.state}`);
      shutWithin.push(`${deg}° ${shut === null ? 'never' : f2(shut)}`);
    }
    shutDoor();
    want(sw.state === 'shut', 'the door is shut again for what follows');
  }

  // the leaf, all through a swing open and shut: never in a wall, never under the floor; open, folded flat
  // against the wall within, west of the doorway, the way clear
  const r = { inWall: 0, at: null, low: Infinity, lowAt: null, frames: 0 };
  const look = () => {
    const tri = worldTriangles(sw.part);
    r.frames++;
    for (let i = 0; i < tri.length; i += 3) {
      const [x, y, z] = [tri[i], tri[i + 1], tri[i + 2]];
      const b = [...guard, ...ownSolid].find((g) => x > g.minX + 0.005 && x < g.maxX - 0.005 && z > g.minZ + 0.005 && z < g.maxZ - 0.005 && y > g.minY && y < g.maxY);
      if (b && r.inWall++ === 0) r.at = `(${f2(x)}, ${f2(y)}, ${f2(z)}) at ${f2(sw.at)} open`;
      const over = y - insides.groundAt(x, z, floor0 + 0.5);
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
  for (let i = 0; i < tri.length; i += 3) {
    const [x, y, z] = [tri[i], tri[i + 1], tri[i + 2]];
    if (!(z < inside.maxZ - 0.002 && z > inside.maxZ - 0.3 && x < D.x0 + 0.01 && y >= floor0)) bad.push(`(${f2(x)}, ${f2(y)}, ${f2(z)})`);
  }
  shutDoor();
  for (let i = 0; i < 2; i++) look();
  want(r.inWall === 0, `the door's leaf came into a wall ${r.inWall} times through a swing (first ${r.at})`);
  want(r.low > 0.005, `the door's leaf came ${f3(r.low)} over the floor (or under it) at ${r.lowAt}`);
  want(bad.length === 0, `open, ${bad.length} corners of the door are not folded back against the wall: ${bad.slice(0, 4).join(' ')}`);
  // open, the way is clear: walked through the middle and hard by each jamb
  sw.open();
  stepPlace(2.2);
  const ways = [
    ['through the open door, in its middle', { x: DX, z: D.z1 + 0.9 }, { x: DX, z: inside.maxZ - 1.5 }],
    ['through the open door, by its hinge side', { x: D.x0 + RADIUS + 0.03, z: inside.maxZ - 1.5 }, { x: D.x0 + RADIUS + 0.03, z: D.z1 + 0.9 }],
    ['through the open door, by its other jamb', { x: D.x1 - RADIUS - 0.03, z: D.z1 + 0.9 }, { x: D.x1 - RADIUS - 0.03, z: inside.maxZ - 1.5 }],
  ];
  for (const [what, from, to] of ways) {
    player.respawn(from.x, from.z, floor0 + 0.05);
    orbit.snap();
    const w = walk([to], 6, what, { crowdOk: true });
    want(w.arrived && w.deep === 0, `${what}: he did not get through (stopped at (${f2(player.pos.x)}, ${f2(player.pos.z)}))`);
  }
  shutDoor();
  // shut, it keeps the day out: from within the hall, looking past its edges at a slant along the wall (where the
  // hinge leaves a hand between the leaf and the wall), no line reaches out through the doorway — the drawn
  // world as it was made with the door shut
  const eyes = [[3.9, 2.0, 2.4], [2.4, 1.6, 1.2], [-2.4, 1.6, 1.2], [1.6, 2.7, 0.9], [-1.6, 2.7, 0.9], [3.0, 1.0, 1.0], [1.2, 0.4, 2.0]];
  let leaks = 0;
  let lines = 0;
  let leakAt = null;
  for (const [dx, up, back] of eyes) {
    const e = { x: DX + dx, y: floor0 + up, z: D.z0 - back };
    for (let x = D.x0 - 0.3; x <= D.x1 + 0.3 + 1e-9; x += 0.01) {
      for (let y = floor0 + 0.05; y <= floor0 + D.h + 0.4; y += 0.05) {
        const o = { x, y, z: D.z1 + 0.4 };
        const h = drawn.hit(e, o);
        lines++;
        if (h && e.z + (o.z - e.z) * h.t < D.z1 - 1e-3) continue; // (stopped within, at the leaf or the wall)
        if (leaks++ === 0) leakAt = `from (${f2(e.x)}, ${f2(e.y)}, ${f2(e.z)}) toward (${f2(x)}, ${f2(y)}): ${h ? `first met ${h.name} outside` : 'nothing'}`;
      }
    }
  }
  want(leaks === 0, `shut, the door lets the day through to the hall along ${leaks} of ${lines} lines (first ${leakAt})`);
  say(`the door: E from both sides, from no other floor; opened, refused shut on a man in the way (and with no man given), given way, shut, its box home; barred to a rider; heard once each, softer far off; its leaf never in a wall through ${r.frames} looks (${f3(r.low)} over the floor at the least), folded flat when open, the way clear; shut, no day past it along ${lines} lines from within`);
  say(`the door shut from within by E, backing away from the middle of its inner face: ${shutWithin.join(', ')} back`);
}

// ==================== 7. THE EYE ====================
section('the eye: in the hall, in the study, on the stair, about the house, at the door');
{
  const T3 = (x, z, y) => new THREE.Vector3(x, y ?? player.groundAt(x, z, Infinity), z);
  const settle = (target, yaw, pitch, dist, seconds = 2) => {
    player.respawn(target.x, target.z, target.y + 0.05);
    orbit.setView(yaw, pitch, dist);
    orbit.snap();
    for (let i = 0; i < Math.round(seconds * 60); i++) orbit.update(DT, target);
    return cam.position.clone();
  };
  const turns = [[0, 0.38, 6], [Math.PI, 0.38, 6], [Math.PI / 2, 1.1, 8], [-Math.PI / 2, -0.05, 9], [0.8, 0.7, 12], [2.4, 0.2, 5], [-2.4, 0.9, 7]];
  // within: kept in its room, under its ceiling, never in a wall, wherever he stands and however it is turned
  const rooms = [
    [HALL, floor0, [
      ['the middle of the hall', T3(X, Z, floor0)],
      ['before her', T3(place.post.x, place.post.z + 1.6, floor0)],
      ['at the bench', T3(place.bench.x, place.bench.z, floor0)],
      ['before the oak post', T3(oakT.x - 1.6, oakT.z, floor0)],
      ['before the pillar', T3(pillarT.x + 1.6, pillarT.z, floor0)],
      ['at the stair’s foot', T3(SX, inside.maxZ - 0.75, floor0)],
      ['by the hearth', T3(inside.maxX - 1.6, Z - 0.2, floor0)],
      ['in the corner by the door', T3(inside.maxX - 0.6, inside.maxZ - 1.2, floor0)],
    ]],
    [STUDY, floor1, [
      ['the middle of the study', T3(X, Z, floor1)],
      ['by her desk', T3(inside.maxX - 2.5, inside.minZ + 1.4, floor1)],
      ['by the window seat', T3(X, inside.minZ + 1.0, floor1)],
      ['at the well’s rail', T3(ST.x1 + ST.side + 0.45, Z, floor1)],
      ['on the landing', T3(SX, (ST.head + inside.minZ) / 2, floor1)],
      ['in the corner beyond the well’s foot', T3(SX, inside.maxZ - 0.6, floor1)],
      ['by the chimney breast', T3(inside.maxX - 1.3, Z, floor1)],
    ]],
  ];
  const high = {};
  for (const [room, floor, spots] of rooms) {
    high[room.id] = -Infinity;
    for (const [what, target] of spots) {
      for (const [yaw, pitch, dist] of turns) {
        const e = settle(target, yaw, pitch, dist);
        const boxed = e.x >= room.minX && e.x <= room.maxX && e.z >= room.minZ && e.z <= room.maxZ;
        const b = inBox(e);
        const hid = blockedOn(lineFrom(target), e);
        want(boxed && e.y <= room.ceilY + 1e-9 && e.y > floor && !b && !hid && orbit.indoors() > 0.99, `the eye ${what} (yaw ${f2(yaw)}): at (${f2(e.x)}, ${f2(e.y)}, ${f2(e.z)}) — in its room ${boxed}, under its ceiling ${e.y <= room.ceilY + 1e-9}, over the floor ${e.y > floor}, in a wall ${b ? JSON.stringify(b) : false}, ${hid ? `${hid.name} between it and him` : 'seeing him'}, indoors ${f2(orbit.indoors())}`);
        high[room.id] = Math.max(high[room.id], e.y);
      }
    }
  }
  say(`the eye in the hall: always in its room, at most ${f2(high[HALL.id])} up (its ceiling for the eye ${f2(HALL.ceilY)}; the joists ${f2(ceil0)}); in the study at most ${f2(high[STUDY.id])} (${f2(STUDY.ceilY)}; the tie beams ${f2(ceil1)})`);
  // on the stair: never in a wall however it is turned; with the eye behind him as he climbs (and as he comes
  // down), never crowded, in the room his feet are in
  let stairCrowded = 0;
  let stairLooks = 0;
  for (const k of [0.15, 0.35, 0.5, 0.65, 0.85]) {
    const z = ST.foot - (ST.foot - ST.head) * k;
    const target = T3(SX, z, ST.rampAt(z));
    for (const [yaw, pitch, dist] of turns) {
      const e = settle(target, yaw, pitch, dist);
      const b = inBox(e);
      const hid = blockedOn(lineFrom(target), e);
      want(!b && !hid, `the eye on the stair ${f2(k)} up (yaw ${f2(yaw)}, pitch ${pitch}): at (${f2(e.x)}, ${f2(e.y)}, ${f2(e.z)}), in a wall ${b ? JSON.stringify(b) : false}, ${hid ? `${hid.name} between it and him` : 'seeing him'}`);
      if (orbit.crowded()) stairCrowded++;
      stairLooks++;
    }
    for (const [yaw, how] of [[0, 'climbing'], [Math.PI, 'coming down']]) {
      const e = settle(target, yaw, 0.38, 6);
      const room = insides.roomAt(target.x, target.y, target.z);
      want(!orbit.crowded() && !inBox(e) && !blockedOn(lineFrom(target), e) && room && e.x >= room.minX && e.x <= room.maxX && e.z >= room.minZ && e.z <= room.maxZ && e.y <= room.ceilY + 1e-9, `the eye behind him ${how} the stair ${f2(k)} up: at (${f2(e.x)}, ${f2(e.y)}, ${f2(e.z)}), crowded ${orbit.crowded()}, in ${room?.id}`);
    }
  }
  say(`the eye on the stair: never in a wall (${stairLooks} turns); behind him climbing and coming down never crowded; turned into the west wall (the stair is 1.4 wide) drawn in to his head ${stairCrowded} times — camera.js's way at any wall`);
  // From the hall straight into the study, at the stair's middle (the room is his feet's: a storey each): camera.js
  // eases the eye from the box of the room he left to the box of the one he is in, never jumps. A man walked and
  // run (config.js's paces) up the stair and down it, his feet on the floors, the eye behind him at the usual view
  // (6 off, pitch 0.38) and swung 0.3 and 0.6 to either side: the most it moves in a frame at the change of room
  // and in the ease after it. (The box changed at once moved it as much as 1.5 in the one frame.)
  {
    const routes = [
      ['up', { x: SX, z: ST.foot + 1.0, y: floor0 }, { x: SX, z: ST.head + 0.4 }, 0],
      ['down', { x: SX, z: ST.head + 0.2, y: floor1 }, { x: SX, z: ST.foot + 0.8 }, Math.PI],
    ];
    let worst = 0;
    let worstAt = '';
    let changes = 0;
    const told = [];
    for (const [way, from, to, behind] of routes) {
      for (const [gait, pace] of [['walked', CONFIG.player.walkSpeed], ['run', CONFIG.player.walkSpeed * CONFIG.player.sprintMult]]) {
        let most = 0;
        for (const turn of [0, 0.3, -0.3, 0.6, -0.6]) {
          const p = { x: from.x, y: player.groundAt(from.x, from.z, from.y + 0.5), z: from.z };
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
            p.y = player.groundAt(p.x, p.z, p.y + 0.5);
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
            if (since <= ROOM_EASE + 1e-9) {
              most = Math.max(most, moved);
              if (moved > worst) {
                worst = moved;
                worstAt = `${way} ${gait}, swung ${turn}: ${change}, ${f2(since)} s after`;
              }
            }
            if (room) roomWas = room;
          }
        }
        told.push(`${way}, ${gait} ${f2(most)}`);
      }
    }
    if (want(changes === 20 && worst <= 0.7, `on the stair, from the hall into the study and back: the eye moved at most ${told.join('; ')} in a frame at the change of room or in the ${ROOM_EASE} s after (${changes} changes; ≤ 0.7; the most ${worstAt})`))
      say(`on the stair, from the hall into the study and back (${changes} changes of room), the eye eased, never more than ${f2(worst)} in a frame: ${told.join('; ')}`);
  }
  // in the hall beside the stair's side, the eye swung over the stair: drawn in before the side (crowded at worst,
  // camera.js's way at any wall), never let past it, where the side would stand between it and him
  let beside = 0;
  let besideCrowded = 0;
  for (const k of [0.55, 0.7, 0.85]) {
    const z = ST.foot - (ST.foot - ST.head) * k;
    const target = T3(ST.x1 + ST.side + RADIUS + 0.1, z, floor0);
    for (const pitch of [-0.08, 0.1, 0.3]) {
      const e = settle(target, -Math.PI / 2, pitch, 6);
      const b = inBox(e);
      const hid = blockedOn(lineFrom(target), e);
      want(!b && !hid, `the eye beside the stair's side ${f2(k)} up its run, swung over the stair (pitch ${pitch}): at (${f2(e.x)}, ${f2(e.y)}, ${f2(e.z)}), in a wall ${b ? JSON.stringify(b) : false}, ${hid ? `${hid.name} between it and him` : 'seeing him'}`);
      if (orbit.crowded()) besideCrowded++;
      beside++;
    }
  }
  say(`the eye beside the stair's side, swung over the stair: ${beside} looks, never past the side (drawn in to his head ${besideCrowded} times — camera.js's way at any wall)`);
  // about the house: never in a wall, never under the land, never crowded where a man stands in the open (two
  // paces and more from a wall)
  const open = [
    ['the forecourt’s middle', { x: DX, z: H.maxZ + 5 }],
    ['the Coronation’s mark', place.ceremony],
    ['the path’s end', { x: M.path.at(-1)[0], z: M.path.at(-1)[1] }],
    ['at the foot of the steps', { x: DX, z: H.maxZ + 2.4 }],
    ['behind the house', { x: X, z: H.minZ - 2.5 }],
    ['by the west wall, without', { x: H.minX - 2.5, z: Z }],
    ['by the east wall, without', { x: H.maxX + 2.5, z: Z - 1 }],
    ['by the herb bed', { x: X + 2.8, z: H.maxZ + 2.2 }],
  ];
  const before = { ...eye, crowdedAt: new Set(eye.crowdedAt) };
  let looks = 0;
  for (const [what, p] of open) {
    const target = T3(p.x, p.z);
    for (let a = 0; a < 12; a++)
      for (const [pitch, dist] of [[-0.08, 4], [0.35, 7], [0.9, 10]]) {
        settle(target, (a / 12) * Math.PI * 2, pitch, dist, 0.6);
        lookAtEye(`${what}, yaw ${f2((a / 12) * Math.PI * 2)} pitch ${pitch}`, { from: target });
        looks++;
      }
  }
  // from out beyond the eaves and the gables, the eye swung up over the house as far as it goes: over the walls'
  // tops its line meets the roof (or a gable), and the guard must stop it there
  const overRoof = [];
  for (const d of [7, 7.5, 8]) overRoof.push([`${d} before the front`, { x: X - 2, z: H.maxZ + d }, Math.PI]);
  for (const d of [7, 7.5]) overRoof.push([`${d} behind the back`, { x: X + 1, z: H.minZ - d }, 0]);
  for (const d of [4.5, 5.5]) overRoof.push([`${d} out from the east gable`, { x: H.maxX + d, z: Z }, -Math.PI / 2], [`${d} out from the west gable`, { x: H.minX - d, z: Z + 1 }, Math.PI / 2]);
  let roofLooks = 0;
  for (const [what, p, yaw] of overRoof) {
    const target = T3(p.x, p.z);
    for (const pitch of [0.7, 0.76, 0.82, 0.9, 1.0, 1.1]) {
      settle(target, yaw, pitch, 10, 0.6);
      lookAtEye(`${what}, pitch ${pitch}`, { from: target });
      roofLooks++;
    }
  }
  want(eye.blocked === before.blocked, `the eye did not see him ${eye.blocked - before.blocked} times about the house, the house between (first ${eye.blockedAt})`);
  want(eye.inBox === before.inBox, `the eye was in a wall ${eye.inBox - before.inBox} times about the house (first ${eye.inBoxAt})`);
  want(eye.crowded === before.crowded, `the eye was crowded ${eye.crowded - before.crowded} times where a man stands in the open: ${[...eye.crowdedAt].filter((w) => !before.crowdedAt.has(w)).slice(0, 4).join('; ')}`);
  say(`${looks} looks swung all round ${open.length} spots about the house, and ${roofLooks} swung up over the roof from beyond the eaves and the gables: never in a wall, never crowded, always seeing him`);
  // his back to the shut door, on the top step: the eye stops at the leaf, crowded (he is undrawn); open, it goes
  // in through the doorway, into the hall
  const e1 = settle(T3(DX, D.z1 + 0.55, floor0), Math.PI, 0.25, 6);
  want(sw.state === 'shut' && e1.z > D.z0 - 0.1 && e1.z < D.z1 + 0.2 && orbit.crowded(), `his back to the shut door: the eye at (${f2(e1.x)}, ${f2(e1.y)}, ${f2(e1.z)}), crowded ${orbit.crowded()}`);
  sw.open();
  stepPlace(2.2);
  const e2 = settle(T3(DX, D.z1 + 0.55, floor0), Math.PI, 0.25, 6);
  want(e2.z < inside.maxZ && !orbit.crowded() && !inBox(e2), `the door open, the eye goes through it: (${f2(e2.x)}, ${f2(e2.y)}, ${f2(e2.z)}), crowded ${orbit.crowded()}`);
  shutDoor();
  // within the hall, his back to the shut door: the room keeps the eye in, a pace off the wall
  const e3 = settle(T3(DX, inside.maxZ - 0.5, floor0), 0, 0.3, 6);
  want(e3.z <= inside.maxZ - 0.25 + 0.005 && e3.z > inside.maxZ - 0.6 && !inBox(e3), `within, his back to the shut door, the room keeps the eye in at ${f3(inside.maxZ - e3.z)} off the wall`);
  // walked out of the door: the room lets the eye go within a pace or so of the threshold
  sw.open();
  stepPlace(2);
  settle(T3(DX, inside.maxZ - 1.5, floor0), Math.PI, 0.38, 6);
  let outAt = null;
  let outIn = 0;
  for (let i = 0; i < 150; i++) {
    const z = inside.maxZ - 1.5 + (i / 150) * 4.5;
    orbit.update(DT, T3(DX, z, player.groundAt(DX, z, floor0 + 0.5)));
    if (outAt === null && z > D.z1 && orbit.indoors() < 0.5) outAt = z - D.z1;
    if (inBox(cam.position)) outIn++;
  }
  want(outAt !== null && outAt < 1.5 && outIn === 0, `walking out of the door, the room lets the eye go ${outAt === null ? 'never' : `${f3(outAt)} past the threshold`}; the eye in a wall ${outIn} times on the way`);
  // walked in at the door, the eye behind him: the room draws it in after him through the front wall's thickness
  // (told: camera.js's way with a room)
  let through = 0;
  for (const yaw of [0, 0.3, -0.3, 0.6]) {
    settle(T3(DX, D.z1 + 1.5), yaw, 0.38, 7);
    let run = 0;
    for (let i = 0; i < 150; i++) {
      const z = D.z1 + 1.5 - (i / 150) * 4.5;
      orbit.update(DT, T3(DX, z, player.groundAt(DX, z, floor0 + 0.5)));
      if (inBox(cam.position)) run++;
    }
    through = Math.max(through, run);
  }
  shutDoor();
  // and all the walk long (section 4): never in a wall at rest, never under the land, within in its room
  want(eye.inBox === 0, `the eye was in a wall ${eye.inBox} times (first ${eye.inBoxAt})`);
  want(eye.low > 0.1, `the eye went within ${f2(eye.low)} of the land, or under it (${eye.lowAt})`);
  want(eye.roomOut === 0, `within, the eye was out of its room ${eye.roomOut} times (${eye.roomOutAt})`);
  want(eye.crowded === 0, `the eye was crowded ${eye.crowded} times on the walk or about the house, his back to no shut door or wall: ${[...eye.crowdedAt].slice(0, 4).join('; ')}`);
  say(`${eye.seen} looks in all: the eye never in a wall at rest; never nearer the land than ${f2(eye.low)}; within always in its room`);
  say(`(told, camera.js's way: on the move, swung into a wall as he walked at it, the eye grazed into one ${eye.passing} frames of the walk's, at most ${eye.longest} on end and ${f2(eye.deep)} deep (${eye.longestAt}); on the stair, swung into the west wall, drawn in to his head ${eye.told} frames; walking in at the door, the room drew it through the front wall's thickness in ${through} frames)`);
}

// ==================== 8. THE ARTS ====================
section('the arts: cast at the oak post and the pillar (their y), at the walls, through them, and upstairs');
{
  const blank = JSON.parse(S.exportSave({ vow: true }));
  const ALL = P.allNumbered().map((a) => a.id);
  const LEVEL = 20; // (every one of the five virtues, but where a check asks for less: a King who knows every art)
  const trained = (keys, levels = {}) => {
    const stats = Object.fromEntries(Object.keys(S.STAT_NAMES).map((k) => [k, { level: levels[k] ?? LEVEL, xp: 0 }]));
    const save = { ...structuredClone(blank), rank: 'King', stats, history: [], training: { mentor: 'idonea', since: 'x', title: 'wizard', learned: Object.fromEntries(ALL.map((id) => [id, 'd'])), keys: [...keys, null, null, null, null, null, null].slice(0, 6), focus: 'staff' } };
    localStorage.setItem(SAVE_KEY, JSON.stringify(save));
    S.loadState();
  };
  const struck = [];
  const blocked = [];
  const told = []; // what an art found out or could not do, as it tells the narrator (hooks.say): [what, …]
  let camYaw = 0;
  const live = place.targets.map((t) => ({ ...t, alive: true, hostile: false, hit: () => true })); // (the glue's springs aside)
  let only = null; // one target standing alone (the other out of the arts' sight), or null for both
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
  // place offers of its own — the house offers nothing — and the nearest tree a man can reach, walls or no walls,
  // if it stands on ground near the height of his feet: the wood stands close about the clearing.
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
      blocked: (why, art, info) => blocked.push({ why, art: art?.id ?? null, line: info?.line }),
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
      place.update(dt, player);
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
  const nothing = { x: 1e5, z: 1e5, y: 0, r: 0.3, top: 1.6, alive: true, hostile: false, hit: () => true }; // (nothing to aim at)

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
  //   · begun UNDER THE OPEN SKY (on the topmost ground, in no room: the forecourt, the clearing about the house)
  //     nothing that stands between stops him, not a wall, not the house itself: he is still under the sky, on
  //     walkable land, in no room — NEVER in the house, on either of its floors (the threshold of its open door is
  //     not yet the room: the game's own roomAt says where the room begins) — at the FARTHEST such spot within his
  //     reach (felt for in the art's own steps of 0.4), or where he was if there is none;
  //   · begun IN THE HALL he goes as the Storm Step goes, as far as the room lets him, on its floor: nothing solid
  //     between where he stood and where he stands, the next step of 0.4 not his to take, and (the door shut) in
  //     the hall still.
  const underSky = (x, y, z) => !insides.roomAt(x, y, z) && Math.abs(insides.groundAt(x, z) - y) <= 0.05;
  const inHouse = (x, y, z) => !!insides.roomAt(x, y, z) || inRect(inside, x, z);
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
      if (!underSky(p.x, p.y, p.z) || inHouse(p.x, p.y, p.z)) wrong.push(`begun under the open sky, set down ${inHouse(p.x, p.y, p.z) ? 'in the house' : 'under a floor'}`);
      if (!mayStand(p.x, p.z, was) || REALM_BOUND.clamp({ x: p.x, z: p.z })) wrong.push('where no man may stand (off the walkable land)');
      let far = 0;
      const steps = Math.ceil(reach / 0.4 - 1e-6);
      for (let i = 1; i <= steps; i++) {
        const d = Math.min(reach, i * 0.4);
        const x = was.x + sx * d;
        const z = was.z + sz * d;
        const y = insides.groundAt(x, z); // (the topmost ground there: the upper floor, over the house)
        if (!solidAt(solids, x, z, 0.42, y) && mayStand(x, z, was) && !insides.roomAt(x, y, z)) far = d;
      }
      if (Math.abs(along - far) > 1e-6) wrong.push(`${f2(along)} off, not at the farthest spot a man may stand under the sky within his reach (${f2(far)} of ${reach})`);
    } else {
      if (insides.roomAt(p.x, p.y, p.z) !== insides.roomAt(was.x, was.y, was.z)) wrong.push(`begun in ${insides.roomAt(was.x, was.y, was.z)?.id ?? 'no room'}, set down in ${insides.roomAt(p.x, p.y, p.z)?.id ?? 'no room'}`);
      if (Math.abs(p.y - was.y) > 1e-6) wrong.push(`begun on the floor at ${f3(was.y)}, set down at ${f3(p.y)}`);
      for (let d = 0; d <= along; d += 0.05) {
        if (!solidAt(solids, was.x + sx * d, was.z + sz * d, 0, was.y)) continue;
        wrong.push(`through something solid ${f2(d)} along his way`);
        break;
      }
      const next = Math.min(reach, along + 0.4);
      if (along < reach - 1e-6 && !solidAt(solids, was.x + sx * next, was.z + sz * next, 0.42, was.y) && mayStand(was.x + sx * next, was.z + sz * next, was)) wrong.push(`stopped ${f2(along)} off with the way on clear (his reach ${reach})`);
    }
    return wrong.join('; ');
  };

  // WHAT EACH ART DOES AT THE OAK POST AND AT THE PILLAR — things with no mind (no XP of their own) that fight no
  // one, under the hall's ceiling — by its own row (paths.js; arts.js carries it out). Every art of the five paths
  // is named below, or it STRIKES: its blow, its bolt, its burst, its stones or its vines land on the target.
  //   REFUSED — the key does nothing, and the glue is told why (arts.js refusal): the dragic's four that want a
  //   mind to look at ('nomind'); Flight, under a roof ('roof': there is no sky in the house to rise into); and
  //   Absorb ('nothing') wherever neither the place nor the wood puts anything in his reach to take in.
  const NO_MIND = new Set(['mindspeech', 'readmind', 'dominate', 'bodyswitch']);
  //   QUIET — cast, and nothing struck: what there is of it instead, a second and a half after the key ('' if it
  //   is all there). A ward strikes nothing; caltrops, a snare and a grove's roots wait for a foe (arts.js: only
  //   what fights back walks into them); the Hush, False Selves, another shape and a mending are done to HIM;
  //   and the Aura Blast fells minds, and neither oak nor stone has one.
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
  //   AND THREE DONE TO HIM AND TO THE PLACE: the Shadow Step (shadowStepped, above); Flight where there is sky
  //   (flown, below: the forecourt); and Absorb where something does stand in his reach (takenIn, below).
  const APART = new Set(['shadowstep', 'flight', 'absorb']);
  // Afterwards, whatever the art: no bolt hangs; he stands on the hall's floor where he stood, out of every
  // solid; and after a reset nothing of it is left.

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
  // says — a burst all round him strikes the target if it stands within the round on his floor, no wall between
  // — and he holds nothing after.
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
      const open = Math.abs(target.y - player.pos.y) <= 2 && rectOnLine(solids, player.pos.x, player.pos.z, target.x, target.z, player.pos.y) < 0;
      want(struck.length > before === (open && off <= spec.out.radius + target.r), `${at}: let out ${f2(off)} from the target (its round ${spec.out.radius}; in the open from him ${open}), it ${struck.length > before ? 'struck' : 'did not strike'} it`);
    }
  };

  shutDoor();
  // every art of the five paths at each target, from the open hall before it (the oak post from the west, the
  // pillar from the east: the hall's floor clear between)
  const NEAR = new Set(['whirl', 'rising', 'storm', 'push', 'flames', 'stormstep', 'tempest', 'shout']);
  const tried = [];
  const stepped = [];
  const taken = [];
  let casts = 0;
  for (const target of live) {
    const way = target.kind === 'post' ? -1 : 1; // (the side of it he stands on, along x)
    for (const id of ALL) {
      const at = `${id} at the ${target.kind}`;
      trained([id]);
      clean();
      const d = id === 'lunge' || id === 'flash' ? 4 : NEAR.has(id) ? 1.6 : 5;
      only = target;
      put(target.x + way * d, target.z, target.x, target.z, target.y + 0.5);
      stepArts(0.25);
      const was = { x: player.pos.x, y: player.pos.y, z: player.pos.z };
      const look = camYaw + Math.PI;
      // what the place has to say of it: there is a roof over him (the hall's ceiling: no Flight), and does
      // anything stand in his reach to take in (the place offers nothing; a trunk of the wood would do)
      const roofed = insides.roomAt(was.x, was.y, was.z) === HALL;
      want(roofed, `${at}: before it he stands in ${insides.roomAt(was.x, was.y, was.z)?.id ?? 'no room'}, not the hall`);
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
      // the Wood lie on the floor while they hold — and, below, every one of the Unseen Hand's stones lands)
      if (id === 'vines' || id === 'wrath') want(arts.state().lingers === 1, `${at}: ${arts.state().lingers} tangles of vines lie where it struck`);
      if (cast && id === 'shadowstep') {
        const wrong = shadowStepped(was, look, arts.portReach(P.artById(id)));
        want(!wrong, `${at}: ${wrong}`);
        stepped.push(`${f2(Math.hypot(player.pos.x - was.x, player.pos.z - was.z))} paces from before the ${target.kind} (it stands ${f2(d)} off)`);
      }
      if (cast && id === 'absorb') {
        taken.push(`${arts.lasts().held?.kind ?? '?'} before the ${target.kind}`);
        takenIn(at, near, target);
      }
      // (another shape is put off by its own key at the oak post — and left on at the pillar, for the reset to take)
      if (cast && id === 'shapeshift' && target === live[0]) {
        const back = arts.use(1);
        want(back && !arts.lasts().shape && !player.shaped && player.kin === null && player.swift === 1 && arts.state().cooling.shapeshift > 0, `${at}: the same key did not turn him back (${back}; shaped ${player.shaped}, kin ${player.kin}, pace ${player.swift})`);
      }
      stepArts(3.5); // (every bolt flown out, every fire burned down)
      const s = arts.state();
      const onFloor = Math.abs(player.pos.y - floor0) < 1e-6;
      want(landed === strikes && (strikes || struck.length === 0 || id === 'absorb'), `${at}: landed ${landed}${strikes ? '' : ` (${struck.length} struck in all: none wanted)`}`);
      if (id === 'grasp') want(struck.length === rowOf(id, 'hurl').count, `${at}: ${struck.length} of its ${rowOf(id, 'hurl').count} stones landed`);
      want(s.bolts === 0, `${at}: ${s.bolts} bolt(s) still hanging 3.5 s after`);
      want(player.mode === 'normal' && onFloor && inRect(inside, player.pos.x, player.pos.z) && !solidAt(solids, player.pos.x, player.pos.z, RADIUS - 0.05, player.pos.y), `${at} left him at (${f2(player.pos.x)}, ${f3(player.pos.y)}, ${f2(player.pos.z)}), mode ${player.mode}, on the hall's floor ${onFloor}`);
      arts.reset();
      want(!leftOver(), `${at}: after a reset there is still ${leftOver()}`);
      tried.push(`${id}${why ? '✗' : landed ? '' : '·'}`);
      casts++;
    }
    if (target === live[0]) tried.push('| at the pillar:');
  }
  only = null;
  // OUT OF DOORS, before the house — what the hall's ceiling refused, and what the bench's own ear must be shown
  // to hear. Flight in the forecourt: he rises, and is set down by its key, and (again) by its time. And Absorb
  // beside the trunk of the wood nearest the house that a man can stand by: the wood is taken in, and let out.
  {
    const at = { x: DX + 3, z: H.maxZ + 6 };
    for (const byKey of [true, false]) {
      trained(['flight']);
      clean();
      only = nothing;
      put(at.x, at.z, at.x, at.z + 5);
      stepArts(0.25);
      const was = { x: player.pos.x, y: player.pos.y, z: player.pos.z };
      want(underSky(was.x, was.y, was.z), 'the forecourt before the house is not under the open sky');
      want(arts.use(1), `flight in the forecourt was not cast (${blocked.map((b) => b.why).join()})`);
      stepArts(4); // (eased up to his height: all but a hair of it by now)
      flown(`flight in the forecourt, ${byKey ? 'ended by its key' : 'left to its time'}`, was, byKey, 4);
      arts.reset();
      want(!leftOver(), `flight in the forecourt: after a reset there is still ${leftOver()}`);
    }
    const row = rowOf('absorb', 'absorb');
    let by = null;
    for (const tree of [...TREES].sort((a, b) => Math.hypot(a.x - X, a.z - Z) - Math.hypot(b.x - X, b.z - Z)).slice(0, 60)) {
      for (let a = 0; a < 16 && !by; a++) {
        for (let r = 1.2; r <= row.range - 0.4 && !by; r += 0.2) {
          const p = { x: tree.x + Math.sin((a * Math.PI) / 8) * r, z: tree.z + Math.cos((a * Math.PI) / 8) * r };
          if (!REALM_BOUND.clamp({ x: p.x, z: p.z }) && !solidAt(solids, p.x, p.z, RADIUS + 0.1) && underSky(p.x, insides.groundAt(p.x, p.z), p.z)) by = { ...p, tree, r };
        }
      }
      if (by) break;
    }
    if (want(!!by, 'no trunk of the wood about the house has ground a man can stand on within an Absorb’s reach of it')) {
      const what = `absorb beside the trunk at (${f2(by.tree.x)}, ${f2(by.tree.z)})`;
      trained(['absorb']);
      clean();
      only = nothing;
      put(by.x, by.z, by.tree.x, by.tree.z);
      stepArts(0.25);
      const near = elementsNear(player.pos.x, player.pos.z, player.pos.y, row.range).filter((e) => row.elements[e.kind]);
      want(near.some((e) => e.kind === 'wood'), `${what}: ${f2(by.r)} from it, the bench hears ${near.map((e) => e.kind).join(', ') || 'nothing'} in his reach`);
      want(arts.use(1), `${what} was not cast (${blocked.map((b) => b.why).join()})`);
      stepArts(1.5);
      takenIn(what, near, null);
      stepArts(3.5);
      want(arts.state().bolts === 0 && player.mode === 'normal', `${what}: ${arts.state().bolts} bolts hanging, mode ${player.mode}`);
      arts.reset();
      want(!leftOver(), `${what}: after a reset there is still ${leftOver()}`);
      taken.push(`wood ${f2(by.r)} from a trunk of the wood at (${f2(by.tree.x)}, ${f2(by.tree.z)})`);
    }
    only = null;
  }
  // a Starfall aimed at a lone mark lands on it every time, whatever the dice: its first star comes down on the
  // mark itself, at once (before, all eight could fall wide — about one cast in fifteen at a lone target)
  {
    let starfalls = 0;
    for (let k = 0; k < 24; k++) {
      trained(['starfall']);
      clean();
      only = live.find((t) => t.kind === 'pillar');
      const target = only;
      put(target.x + 5, target.z, target.x, target.z, target.y + 0.5);
      stepArts(0.25);
      arts.use(1);
      let t = 0;
      while (t < 1.3 && !struck.some((s) => s.t === target)) { // (the cast's moment, 0.5 s, and a star's fall, 0.42 s)
        stepArts(DT);
        t += DT;
      }
      if (struck.some((s) => s.t === target)) starfalls++;
      stepArts(3);
    }
    want(starfalls === 24, `a Starfall aimed at the pillar landed its first star on it ${starfalls} of 24 times`);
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
  // rising from the floor about him first, on his own side of it) — and, at the hall's own walls from within (the
  // last of a row: the stair's side is no wall of the room), what is thrown high as well: it comes down in the hall
  const BOLTS = ['edge', 'storm', 'firebolt', 'frost', 'fireball', 'crossbow', 'arbalest', 'wild', 'grasp'];
  const straight = ALL.filter((id) => P.artById(id).does.some((q) => (q.kind === 'bolt' && !q.lob) || q.kind === 'hurl'));
  want([...BOLTS].sort().join() === [...straight].sort().join(), `the arts that fly a bolt straight are ${straight.join()}: the walls are asked about ${BOLTS.join()}`);
  const walls = [
    ['the back wall, from within', { x: inside.maxX - 0.85, z: Z - 1.7 }, { x: inside.maxX - 0.85, z: H.minZ - 10 }, (p) => p.z > inside.minZ - 0.01, floor0 + 0.5, true], // (between the chest and the east shelves)
    ['the east wall, from within', { x: X - 1, z: Z + 3.2 }, { x: H.maxX + 10, z: Z + 3.2 }, (p) => p.x < inside.maxX + 0.01, floor0 + 0.5, true],
    ['the front wall beside the door, from within', { x: X - 2.6, z: Z - 2 }, { x: X - 2.6, z: H.maxZ + 10 }, (p) => p.z < inside.maxZ + 0.01, floor0 + 0.5, true],
    ['the shut door, from within', { x: DX, z: Z - 1 }, { x: DX, z: H.maxZ + 10 }, (p) => p.z < inside.maxZ + 0.01, floor0 + 0.5, true],
    ['the stair’s side, from the hall', { x: X + 1.5, z: Z - 0.5 }, { x: H.minX - 10, z: Z - 0.5 }, (p) => p.x > ST.x1 - 0.01, floor0 + 0.5, false],
    ['the west wall, from without', { x: H.minX - 6, z: Z }, { x: X + 10, z: Z }, (p) => p.x < H.minX + 0.01, Infinity, false],
    ['the shut door, from the forecourt', { x: DX, z: H.maxZ + 3 }, { x: DX, z: H.minZ - 10 }, (p) => p.z > H.maxZ - 0.01, Infinity, false],
  ];
  let ended = 0;
  let lobbedWithin = 0;
  for (const [what, from, to, ok, fromY, ofTheRoom] of walls) {
    for (const id of [...BOLTS, ...(ofTheRoom ? LOBS : [])]) {
      trained([id]);
      clean();
      only = nothing;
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
  // nothing struck through a wall or the shut door: from without the east wall at the oak post, from the steps at
  // the pillar with the door shut — and through the door open, the pillar is struck
  const AREA = new Set(['fireball', 'firepot', 'starfall', 'shout', 'tempest', 'chain', 'aura', 'vines', 'wrath']);
  // (the pillar is seen from here, in the forecourt, through the doorway's middle: a hand's bolt to either side of
  // the line still goes through)
  const fromStep = { x: DX + ((DX - pillarT.x) / (DZ - pillarT.z)) * (H.maxZ + 2.7 - DZ), z: H.maxZ + 2.7 };
  // (each with how deep in the house's stones a sighting is, and how thick they are there)
  const blinds = [
    ['the oak post, from without the east wall', { x: H.maxX + 3.5, z: oakT.z }, oakT, (p) => p.x > H.maxX - 0.01, (p) => H.maxX - p.x, H.maxX - inside.maxX],
    ['the pillar, from the forecourt, the door shut', fromStep, pillarT, (p) => p.z > H.maxZ - 0.01, (p) => H.maxZ - p.z, H.maxZ - inside.maxZ],
  ];
  const thrown = [];
  for (const [what, from, aim, ok, depth, thick] of blinds) {
    const target = live.find((t) => t.kind === aim.kind);
    for (const id of ALL) {
      trained([id]);
      clean();
      only = target;
      put(from.x, from.z, target.x, target.z);
      stepArts(0.25);
      arts.use(1);
      stepArts(5);
      const hit = struck.some((s) => s.t === target);
      const through = track.filter((p) => !ok(p));
      // what flies is stopped by the wall (none of it seen beyond it: but what is thrown high, and a fall of
      // stars from the sky), and none of it hangs
      const over = LOBS.includes(id) || SKY.includes(id);
      want((over || through.length === 0) && arts.state().bolts === 0, `${id} at ${what}: ${through.length} sightings beyond the wall; ${arts.state().bolts} hanging`);
      // what is thrown high, then, at a house: it is never seen in the hall — it ends in the wall's (or the shut
      // door's) own thickness, where the step of its flight that would have brought it under the roof began, and
      // bursts back out of the stones (arts.js outOfWalls)
      if (LOBS.includes(id)) {
        const inRoom = track.filter((p) => inRect(inside, p.x, p.z));
        const deep = Math.max(0, ...through.map(depth));
        want(track.length > 0 && inRoom.length === 0 && deep < thick, `${id} at ${what}: seen ${track.length} times, ${inRoom.length} of them in the hall, ${f2(deep)} deep in the wall (${f2(thick)} thick)`);
        thrown.push(`${id} at ${what} ended in the wall (seen ${through.length} times in its stones, ${f2(deep)} deep at most, of ${f2(thick)})`);
      }
      // and nothing is struck through it: not a bolt, and not what strikes all round a point — a blast (a
      // fireball's at the wall's face, a pot's or a seed's thrown at the house, a fall of stars), a shout, a
      // tempest, a chain of lightning, the Aura Blast, the vines of the Wrath of the Wood — for arts.js asks a wall
      // of each of those too, and what is thrown out of doors never comes down in a room (the review's combat-02
      // and combat-03: until they were mended, these were told here, not wanted)
      want(!hit, `${id} at ${what}: struck through the wall${AREA.has(id) ? ' (all round a point)' : ''}`);
    }
  }
  // (through the open door: every bolt loosed from his hand or his blade. The Unseen Hand's stones rise from a
  // ring about him, a pace and a half off — wider than the doorway — and each flies from where it rose: asked
  // of them, below, is only that what does not come through the door is stopped by the wall beside it.)
  sw.open();
  stepPlace(2.2);
  let inAtDoor = 0;
  let stonesIn = 0;
  for (const id of BOLTS) {
    trained([id]);
    clean();
    only = live.find((t) => t.kind === 'pillar');
    put(fromStep.x, fromStep.z, only.x, only.z);
    stepArts(0.25);
    arts.use(1);
    let t = 0;
    while (t < 4 && !struck.some((s) => s.t === only)) {
      stepArts(DT);
      t += DT;
    }
    if (id === 'grasp') {
      stepArts(3);
      stonesIn = struck.filter((s) => s.t === only).length;
      const inWall = track.filter((p) => p.z < H.maxZ - 0.01 && !(p.x > D.x0 && p.x < D.x1) && p.z > inside.maxZ);
      want(arts.state().bolts === 0 && inWall.length === 0, `grasp through the open door at the pillar: ${arts.state().bolts} stones hanging, ${inWall.length} sightings in the wall beside the door`);
      continue;
    }
    if (want(struck.some((s) => s.t === only), `${id} through the open door at the pillar did not strike it`)) inAtDoor++;
    stepArts(3);
  }
  shutDoor();
  only = null;
  // upstairs: no art among the books (the study's peace, and its words) — of any of the five paths
  const QUIET_ROOM = ['firebolt', 'lunge', 'whirl', 'crossbow', 'shadowstep', 'mend'];
  let refused = 0;
  for (const id of QUIET_ROOM) {
    trained([id]);
    clean();
    put(X, Z, X + 3, Z, floor1 + 0.5);
    stepArts(0.25);
    const cast = arts.use(1);
    const b = blocked.at(-1);
    if (want(!cast && b?.why === 'peace' && b.line === 'Not among the books.' && player.mode === 'normal', `${id} upstairs: cast ${cast}, refused ${b?.why} "${b?.line}"`)) refused++;
  }
  // the carries at the walls: a Flash Step, a Lunge and a Storm Step never take him through one (nor over the
  // stair's side, from the hall onto the stair) — nor does a Shadow Step begun in the hall, which goes as the
  // Storm Step goes. Begun out of doors, under the open sky, it is no wall's to stop (shadowStepped, above): from
  // without the west wall it sets him down beyond the house, in neither of its rooms.
  const carries = [
    ['the back wall', { x: X + 4.2, z: inside.minZ + 1.6 }, { x: X + 4.2, z: H.minZ - 8 }, () => inRect(inside, player.pos.x, player.pos.z) && Math.abs(player.pos.y - floor0) < 1e-6],
    ['the east wall', { x: inside.maxX - 1.4, z: Z + 3.2 }, { x: H.maxX + 8, z: Z + 3.2 }, () => inRect(inside, player.pos.x, player.pos.z) && Math.abs(player.pos.y - floor0) < 1e-6],
    ['the front wall beside the door', { x: X - 2.6, z: inside.maxZ - 1.4 }, { x: X - 2.6, z: H.maxZ + 8 }, () => inRect(inside, player.pos.x, player.pos.z) && Math.abs(player.pos.y - floor0) < 1e-6],
    ['the shut door', { x: DX, z: inside.maxZ - 1.4 }, { x: DX, z: H.maxZ + 8 }, () => inRect(inside, player.pos.x, player.pos.z) && Math.abs(player.pos.y - floor0) < 1e-6],
    ['the stair’s side, from the hall', { x: ST.x1 + ST.side + 1.4, z: Z - 0.5 }, { x: H.minX - 8, z: Z - 0.5 }, () => player.pos.x > ST.x1 + ST.side && Math.abs(player.pos.y - floor0) < 1e-6],
    ['the west wall, from without', { x: H.minX - 1.4, z: Z }, { x: X + 8, z: Z }, () => player.pos.x < H.minX],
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
        only = nothing;
        put(from.x, from.z, to.x, to.z, inRect(inside, from.x, from.z) ? floor0 + 0.5 : Infinity);
        stepArts(0.25, dt);
        const was = { x: player.pos.x, y: player.pos.y, z: player.pos.z };
        const look = camYaw + Math.PI;
        const cast = arts.use(key);
        stepArts(1.6, dt);
        if (id === 'shadowstep') {
          const sky = underSky(was.x, was.y, was.z);
          const wrong = cast ? shadowStepped(was, look, fullReach) : 'not cast';
          // (in the hall, the wall holds him as it holds the others; from without, he is past the whole house)
          const good = !wrong && (sky ? !inRect(H, player.pos.x, player.pos.z) && player.pos.x > H.maxX : ok());
          want(good, `shadowstep at ${Math.round(1 / dt)} frames a second at ${what}: ${wrong || `begun ${sky ? 'under the sky' : 'in the hall'}, he ended at (${f2(player.pos.x)}, ${f3(player.pos.y)}, ${f2(player.pos.z)})`}`);
          if (good && sky) {
            shadowOver++;
            beyond.add(`${f2(Math.hypot(player.pos.x - was.x, player.pos.z - was.z))} on from ${what}, ${f2(player.pos.x - H.maxX)} past the east wall`);
          } else if (good) shadowHeld++;
          continue;
        }
        const good = cast && ok() && player.mode === 'normal' && !solidAt(solids, player.pos.x, player.pos.z, RADIUS - 0.05, player.pos.y);
        want(good, `${id} at ${Math.round(1 / dt)} frames a second at ${what}: cast ${cast}, he ended at (${f2(player.pos.x)}, ${f3(player.pos.y)}, ${f2(player.pos.z)}), mode ${player.mode}`);
        if (good) held++;
        runs++;
      }
    }
  }
  only = null;

  // THE SHADOW STEP, NEVER INTO THE HOUSE. From every side of it out of doors he looks at five spots within it
  // and steps, at eleven of the Influences a Shadow Step can be thrown with — each has its own reach: every one
  // from the least (10 paces: the near wall, the middle of the house, its far wall) to 31, clean over it, and
  // three of the longer after, to the longest — the door shut and the door open. (Not all nineteen: each step
  // feels its whole reach through every solid of the world, here and in the bench's own count of it.) Wherever
  // his whole reach would end, he is set down as shadowStepped asks: under the sky, in no room — before the
  // house, or beyond it, or (the door open) on its threshold; never in the hall, and never on the floor of the
  // study over it.
  {
    const row = rowOf('shadowstep', 'port');
    const spots = [[0.5, 0.5], [0.25, 0.25], [0.75, 0.25], [0.25, 0.75], [0.75, 0.75]].map(([u, v]) => ({ x: inside.minX + (inside.maxX - inside.minX) * u, z: inside.minZ + (inside.maxZ - inside.minZ) * v }));
    // the stands: 3 off its outer faces, every 2.5 along them, wherever a man may stand out of doors
    const OFF = 3;
    const ring = [];
    for (let x = H.minX - OFF; x <= H.maxX + OFF + 1e-6; x += 2.5) ring.push({ x, z: H.maxZ + OFF, side: 'before it' }, { x, z: H.minZ - OFF, side: 'behind it' });
    for (let z = H.minZ - OFF + 2.5; z < H.maxZ + OFF - 1e-6; z += 2.5) ring.push({ x: H.minX - OFF, z, side: 'west of it' }, { x: H.maxX + OFF, z, side: 'east of it' });
    const LEVELS = [2, 3, 4, 5, 6, 7, 8, 9, 12, 16, LEVEL];
    want(LEVELS[0] === row.from && row.dist + row.more * (9 - row.from) > Math.hypot(H.maxX - H.minX, H.maxZ - H.minZ) + 2 * OFF, `the reaches tried at the house (Influence ${LEVELS.join(', ')}) do not run from the least to clean over it`);
    const stands = ring.filter((p) => {
      const y = insides.groundAt(p.x, p.z);
      return mayStand(p.x, p.z, { x: p.x, y, z: p.z }) && !REALM_BOUND.clamp({ x: p.x, z: p.z }) && !solidAt(solids, p.x, p.z, RADIUS + 0.1, y) && underSky(p.x, y, p.z);
    });
    const bySide = (side) => stands.filter((p) => p.side === side).length;
    want(stands.length >= 12 && bySide('before it') >= 3, `only ${stands.length} stands about the house where a man may stand out of doors (${bySide('before it')} before it)`);
    let steps = 0;
    let intoIt = 0; // (his whole reach ended in the house: the rule had something to refuse)
    let stayed = 0;
    let overIt = 0;
    let onThreshold = 0;
    const faults = [];
    for (const open of [false, true]) {
      if (open) sw.open();
      else sw.close(away);
      stepPlace(2.2);
      want(sw.state === (open ? 'open' : 'shut'), `the door is ${sw.state}, not ${open ? 'open' : 'shut'}`);
      for (const level of LEVELS) {
        trained(['shadowstep'], { inf: level });
        const reach = arts.portReach(P.artById('shadowstep'));
        want(reach === row.dist + row.more * (level - row.from), `a Shadow Step at Influence ${level} reaches ${reach}`);
        for (const stand of stands) {
          for (const spot of spots) {
            clean();
            only = nothing;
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
            const within = inHouse(p.x, p.y, p.z);
            if (wrong || within) faults.push(`at Influence ${level} (reach ${reach}), the door ${open ? 'open' : 'shut'}, from (${f2(was.x)}, ${f2(was.z)}) ${stand.side} looking at (${f2(spot.x)}, ${f2(spot.z)}): ${within ? 'SET DOWN IN THE HOUSE; ' : ''}${wrong}`);
            const went = Math.hypot(p.x - was.x, p.z - was.z);
            if (went < 1e-6) stayed++;
            else if (inRect(H, p.x, p.z)) onThreshold++;
            else if (rectOnLine(solids, was.x, was.z, p.x, p.z, was.y) >= 0) overIt++; // (a wall between where he stood and where he stands)
            steps++;
          }
        }
      }
    }
    shutDoor();
    want(sw.state === 'shut', `the door is ${sw.state} after the Shadow Steps at the house`);
    want(faults.length === 0, `${faults.length} of ${steps} Shadow Steps at the house from without went wrong: ${faults.slice(0, 4).join(' | ')}`);
    want(intoIt > 0 && overIt > 0, `the Shadow Steps at the house asked nothing of the rule: in ${intoIt} his whole reach ended in the house, ${overIt} set him down past a wall`);
    say(`${steps} Shadow Steps at the house from ${stands.length} stands out of doors (${['before it', 'behind it', 'west of it', 'east of it'].map((s) => `${bySide(s)} ${s}`).join(', ')}), at Influence ${LEVELS.join(', ')}, the door shut and open: never set down in the house (in ${intoIt} his whole reach ended in it; ${overIt} set him down past a wall or the house itself, ${stayed} left him where he stood, ${onThreshold} on the open door's threshold)`);
  }

  say(`${casts} casts of every art of the five paths at the oak post and the pillar, each as its own row says — ✗ refused, · cast and nothing struck, the rest struck: ${tried.join(' ')}`);
  say(`no bolt left hanging; he left on the hall's floor where he stood (the Shadow Step: ${stepped.join('; ')}); a reset left nothing of any of them; Flight rose from the forecourt and was set down by its key and by its time`);
  say(`Absorb: ${taken.join('; ') || 'nothing in his reach at either target'}`);
  say(`${ended} bolts at the walls, the stair's side and the shut door ended at their faces (and ${lobbedWithin} thrown high in the hall came down in it); nothing else struck through the east wall or the shut door; ${inAtDoor} of ${BOLTS.length - 1} bolts struck the pillar through the open door (and ${stonesIn} of the Unseen Hand's ${rowOf('grasp', 'hurl').count} stones, the rest stopped by the wall); ${refused} of ${QUIET_ROOM.length} arts refused upstairs ("Not among the books."); ${held} of ${runs} carries at the walls held`);
  say(`thrown high: ${thrown.join('; ')}`);
  say(`the Shadow Step at the walls (reach ${fullReach}): ${shadowHeld} begun in the hall held by its walls, ${shadowOver} begun without the west wall set down beyond the house (${[...beyond].join('; ')})`);
  localStorage.removeItem(SAVE_KEY);
  S.loadState();
}

// ==================== 9. THE CORONATION ====================
section('the Coronation: its mark, its people, and the eye through every beat (figures.md §6)');
{
  shutDoor();
  const CM = place.ceremony;
  const f = CM.facing;
  const ah = { x: Math.sin(f), z: Math.cos(f) }; // down the aisle
  const across = { x: Math.cos(f), z: -Math.sin(f) }; // (coronation.js's)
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
    const floorHere = insides.groundAt(p.x, p.z, g0 + 0.5);
    const ok = !solidAt(world.colliders, p.x, p.z, pad, g) && !REALM_BOUND.clamp({ x: p.x, z: p.z }) && slope <= 0.35 && !things.length && Math.abs(g - drawn.land(p.x, p.z)) < 0.12 && place.within(p.x, p.z) && !inRect(H, p.x, p.z, pad) && Math.abs(floorHere - g) < 1e-9;
    want(ok, `${who} at (${f2(p.x)}, ${f2(p.z)}): solid ${solidAt(world.colliders, p.x, p.z, pad, g)}, off the walkable land ${!!REALM_BOUND.clamp({ x: p.x, z: p.z })}, slope ${f2(slope)}, the floor there ${f3(floorHere)} (the land ${f3(g)}), drawn there: ${[...new Set(things)].join('; ') || 'nothing'}`);
    if (ok && who.startsWith('guard')) stood++;
    fall = Math.max(fall, Math.abs(g - g0));
  }
  want(stood === 8, `${stood}/8 of the guard can stand`);
  // the eye, the REAL camera, through the ceremony's beats (coronation.js; mirrored for the other side), the zoom
  // carried on each glide (glideTo's distance: figures.md §6.2). Its pivot the focus, 1.0 down the aisle on the
  // land (main.js focusOn); every 0.05 s the line from the pivot's head to the eye is asked of everything drawn,
  // and the eye of the land as drawn.
  const BEATS = [
    { at: 0, set: [0.2, 0.2, 8], glide: [-0.12, 0.17, 7, 8] },
    { at: 3.6, glide: [-1.15, 0.12, 2.8, 4.4] },
    { at: 14.8, glide: [-1.35, 0.08, 2.4, 3.3] },
    { at: 18.2, glide: [-0.08, 0.24, 3.6, 8] },
  ];
  const END = 22.8;
  const focus = { x: CM.x + ah.x, y: 0, z: CM.z + ah.z };
  focus.y = insides.groundAt(focus.x, focus.z, terrainHeight(focus.x, focus.z) + 0.5);
  function replay(side, from) {
    const Sg = side === -1 ? 1 : -1; // (the offsets as coronation.js writes them are the side -1 eye's)
    const out = { blocked: 0, blockedLate: 0, lastBlocked: -1, by: new Map(), low: Infinity, aside: 0, ahead: [Infinity, -Infinity], samples: 0, inBox: 0, inBoxLate: 0, came: Math.hypot(from.x - focus.x, from.z - focus.z) };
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
        if (t > 0.4) out.blockedLate++;
        out.lastBlocked = t;
        out.by.set(h.name, (out.by.get(h.name) ?? 0) + 1);
      }
      if (inBox(E)) {
        out.inBox++;
        if (t > 0.4) out.inBoxLate++;
      }
      out.low = Math.min(out.low, E.y - drawn.land(E.x, E.z), E.y - surfaceHeight(E.x, E.z));
      const rel = { x: E.x - CM.x, z: E.z - CM.z };
      out.aside = Math.max(out.aside, Math.abs(rel.x * across.x + rel.z * across.z));
      const along = rel.x * ah.x + rel.z * ah.z;
      out.ahead = [Math.min(out.ahead[0], along), Math.max(out.ahead[1], along)];
      out.samples++;
    }
    return out;
  }
  const tell = (r) => `${r.blocked} of ${r.samples} looks blocked${r.by.size ? ` (${[...r.by].map(([n, k]) => `${n.split(' < ')[0]} ×${k}`).join('; ')}; the last at ${f2(r.lastBlocked)} s)` : ''}, in a wall ${r.inBox}, the eye ${f2(r.low)} over the land at the least, out to ${f2(r.aside)} aside, ${f2(r.ahead[0])}…${f2(r.ahead[1])} down the aisle`;
  // he talked with her before it, in the hall before her lectern (the door open behind him): the eye there
  sw.open();
  stepPlace(2.2);
  const talk = beforeOf(place.post, 1.6);
  const talkAt = new THREE.Vector3(talk.x, floor0, talk.z);
  orbit.setView(Math.PI * 0.8, 0.3, 5);
  orbit.snap();
  for (let i = 0; i < 180; i++) orbit.update(DT, talkAt);
  // cut to it under the fade (the pivot set at the focus) — and, as coronation.js has it now, eased in from
  // before her (the pivot carried out through the house at camera.js's pace while the fade lifts, 0.7 s)
  orbit.snap();
  const mine = replay(CM.side, focus);
  orbit.snap();
  for (let i = 0; i < 180; i++) orbit.update(DT, talkAt);
  const eased = replay(CM.side, { x: talk.x, y: floor0, z: talk.z });
  orbit.snap();
  const other = replay(-CM.side, focus);
  shutDoor();
  want(mine.blocked === 0 && mine.inBox === 0 && mine.low > 0.1, `the Coronation's eye on its own side (${CM.side}): ${tell(mine)}`);
  want(eased.blockedLate === 0 && eased.inBoxLate === 0 && eased.low > 0.1, `the Coronation's eye eased in from before her, after the fade's first 0.4 s: ${tell(eased)}`);
  say(`the people: ${stood}/8 of the guard, the master and the kneeling man on clear, level, walkable ground in the forecourt (the aisle falls ${f2(fall)} at the most)`);
  say(`the eye on its side (${CM.side}), cut in: ${tell(mine)}`);
  say(`the eye on its side, its pivot eased in ${f2(eased.came)} from before her (through the house): ${tell(eased)}`);
  say(`(the other side, ${-CM.side}, for the record: ${tell(other)})`);
}

// ==================== 10. update() ====================
section('update(): near and far, the windows by the hour');
{
  const shell = place.group.getObjectByName('house-shell');
  const within = place.group.getObjectByName('house-inside');
  const glow = place.group.getObjectByName('house-glow');
  const flames = place.group.getObjectByName('house-flames');
  const paneIn = place.group.getObjectByName('house-windows-in');
  const paneOut = place.group.getObjectByName('house-windows-out');
  const oak = place.targets[0].pivot;
  const door = sw.part;
  const leaves = door.children; // [the outer face, the inner face] (each a group of baked meshes)
  const off = (d) => ({ pos: { x: X + d, y: 0, z: Z } }); // a man d from the house's middle, to the +x
  const shown = () => ({ near: within.visible && glow.visible && oak.visible && paneIn.visible && leaves[1].visible, far: shell.visible && paneOut.visible && door.visible && leaves[0].visible });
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
  // ...and from the path's mouth, the house is seen whole
  place.update(DT, { pos: { x: M.mouth.x, y: 0, z: M.mouth.z } });
  const mouth = shown();
  want(mouth.near && mouth.far, `from the path's mouth the house is seen whole: ${JSON.stringify(mouth)}`);
  // the flames flicker only for a man near
  const ys = () => Array.from(flames.geometry.attributes.position.array).filter((_, i) => i % 3 === 1);
  place.update(DT, off(10));
  const y1 = ys();
  place.update(DT * 7, off(10));
  const y2 = ys();
  place.update(DT, off(60));
  const y3 = ys();
  place.update(DT * 7, off(60));
  const y4 = ys();
  want(y1.some((v, i) => v !== y2[i]) && y3.every((v, i) => v === y4[i]), 'the flames flicker for a man near, and are let be far off');
  // the windows keep the hour: from without dark glass by day and the firelight after dark; from within the sky
  daylight.night = 0;
  place.update(DT, off(10));
  const dayOut = paneOut.material.color.clone();
  daylight.night = 1;
  place.update(DT, off(10));
  const nightOut = paneOut.material.color.clone();
  daylight.night = 0;
  place.update(DT, off(10));
  const lum = (c) => 0.2126 * c.r + 0.7152 * c.g + 0.0722 * c.b;
  want(lum(dayOut) < 0.05 && lum(nightOut) > 0.25 && nightOut.r > nightOut.b * 2, `the windows from without: by day ${dayOut.getHexString()}, by night ${nightOut.getHexString()} (dark glass, then firelight)`);
  // the door's outer face is drawn as the shell is while shut, as an inside once swung in past half way
  const fill = insideMaterial(0.35);
  const outer = () => leaves[0].children.map((o) => o.material);
  const outerShut = outer().every((m) => m !== fill);
  sw.open();
  stepPlace(2.2, off(10));
  const outerOpen = outer().every((m) => m === fill);
  shutDoor();
  place.update(DT, off(10));
  want(outerShut && outerOpen && outer().every((m) => m !== fill), `the door's outer face: shut, drawn as the shell (${outerShut}); open, as an inside (${outerOpen}); shut again, as the shell`);
  // update() with a bare position (swing.js's rule), and with nothing at all
  let threw = null;
  try {
    place.update(DT, { x: X, y: 0, z: Z + 20 });
    place.update(DT);
  } catch (err) {
    threw = err.message;
  }
  want(threw === null, `update() with a bare position or none: ${threw}`);
  place.update(DT, off(10));
  say('the furnishing, the oak post, the flames and the door’s inner face put away beyond 45 of the house, the shell, the outer panes and the door beyond 170; all of it seen from the path’s mouth; the flames still far off; the windows dark by day, firelit by night; the door’s outer face as the shell shut, an inside open');
}

// ==================== 11. THE BUDGET ====================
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
    dayNear: at(DX, H.maxZ + 5, 0),
    nightNear: at(DX, H.maxZ + 5, 1),
    dayInside: at(X, Z, 0),
    dayMouth: at(M.mouth.x, M.mouth.z, 0),
    dayAway: at(X + 100, Z, 0),
    nightAway: at(X + 100, Z, 1),
    nightFar: at(X + 171, Z, 1),
  };
  daylight.night = 0;
  place.update(DT, { pos: { x: DX, y: 0, z: H.maxZ + 5 } });
  for (const [k, b] of Object.entries(budget)) say(`  ${k.padEnd(9)} ${String(b.tris).padStart(6)} triangles, ${b.calls} draw calls (+${b.shadow} in the shadow pass) = ${b.calls + b.shadow}`);
  want(budget.dayNear.tris <= 25000 && budget.nightNear.tris <= 25000, `the house is ${budget.nightNear.tris} triangles (25k allowed)`);
  want(budget.dayNear.calls + budget.dayNear.shadow <= 14 && budget.nightNear.calls + budget.nightNear.shadow <= 14, `the house is ${budget.nightNear.calls} + ${budget.nightNear.shadow} draw calls (14 allowed, the shadow pass counted in)`);
  want(budget.dayAway.calls === 4 && budget.dayAway.shadow === 2 && budget.nightAway.calls === 4 && budget.dayAway.tris < budget.dayNear.tris / 2, `100 off, the house draws ${budget.dayAway.calls} things (+${budget.dayAway.shadow}), ${budget.dayAway.tris} triangles: the shell (2), the outer panes, the door's outer face`);
  want(budget.nightFar.calls === 0, `the house still draws ${budget.nightFar.calls} things beyond 170`);
}

// ==================== the verdict ====================
if (faults.length) {
  console.log(`\n${faults.length} FAULT${faults.length > 1 ? 'S' : ''}:`);
  for (const f of faults) console.log(`  ✗ ${f}`);
  process.exit(1);
}
console.log('\nall good');
process.exit(0);
