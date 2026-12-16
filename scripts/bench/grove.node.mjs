// Elder Oswin's grove in the wood north-west of the village, proved in plain node (a dev tool, not the game):
//   node scripts/bench/grove.node.mjs
// THE FIVE VIRTUES adds a fifth master's place: a glade on a slope where a meric learns his arts on what
// stands in it (src/scene/masters/grove.js, LAYOUT.masters.oswin) — out of doors and on one level as Sir
// Warin's yard is, and proved as his yard is (scripts/bench/yard.node.mjs, whose instruments these are). The
// whole village world is built for real (buildWorld), the masters' insides and the one room light made as
// main.js makes them, and the grove built as the glue builds it (masters/index.js); then:
//   · THE PLACE — every field of a PLACE (and `elements`, `overhead`), no light added, nothing added to the
//     insides, its colliders on the END of the world's list (the world's own untouched);
//   · THE GROUND — the glade slopes more than two paces and is lumpy with it, so: every thing the grove names
//     (`grove.things`) drawn down to the land as drawn and standing its height over it (nothing sunk past a
//     hand), nothing hung in the air over the turf (nothing floating), the spring's water over the turf all
//     round, every collider on something drawn and everything solid drawn within a collider, the whole grove
//     inside its glade, and the Coronation's ground (ceremony.free) clear of every collider and of everything
//     drawn below 3.4;
//   · THE WALK — the real createPlayer, held by REALM_BOUND and stood on the village's ground (insides), walked
//     in from the path's mouth, to the Coronation's mark, before the master, to the bench, before each figure,
//     beside each of the four elements, back to the mark and out: every leg arrives, his feet on the land,
//     never inside a collider; the glade holds him (a walk out into the wood stops at its edge), and what is
//     solid in it turns him (a walk at the hut, the oak, the spring and the fire ends outside each);
//   · THE EYE — the real createOrbitCamera, wired as main.js wires the village, following him on the walk and
//     swung all round at points over the glade and the path, at every pitch and length: never under the
//     drawn land, never crowded, never in a room;
//   · THE ARTS — every numbered art of the five paths cast at each of the three figures, sorted by what it is:
//     what STRIKES a thing lands on the figure; what works only on a MIND is refused ('nomind': straw has
//     none) or fells nothing; what is laid on HIMSELF or the ground is cast, strikes nothing, and is given back
//     (arts.reset(), or its own key for the Shape Shift and the Flight) with him on his feet in his own shape;
//     Absorb is refused with no element by ('nothing'). No bolt is left hanging; bolts loosed out of the glade
//     into the wood end too; a Flash Step, a Lunge, a Storm Step and a Shadow Step at the hut, the oak, the
//     spring and the glade's edge, at 144, 60, 30 and 20 frames a second, leave him outside each and on the land;
//   · THE ELEMENTS — water, fire, wood and lightning: each stands where something of the grove is drawn and
//     solid, can be come up to on ground a man can stand on (all round it, and at the spot the virtues' bench
//     uses), and Absorb takes THAT one from there (offered all four as the glue offers them: ascent.js
//     elementsNear), lets it out by the same key, and is refused far from them all;
//   · THE CORONATION — its mark (the site plan's) planned as the yard's is: the master, the kneeling man and
//     the eight of the guard on clear, walkable, level ground, and the eye's whole path through the ceremony's
//     beats (the REAL camera) clear of every drawn thing on the mark's side;
//   · update() — the fire's flame puffed only for a man within 45 of it, its glow only after dark, the three
//     figures put away beyond 75 (but seen from the path's mouth), the whole grove beyond 170, each back within;
//   · THE BUDGET — its triangles and draw calls (and the shadow pass's), by day and night, near and far.
// Exits 1 on any fault. Run it after touching src/scene/masters/grove.js, the site plan (LAYOUT.masters.oswin),
// the land about it (terrain.js, realm.js, scatter.js, masterwoods.js) or the arts (src/combat/arts.js).
import './ascent-dom.mjs';
import { readFileSync } from 'node:fs';
globalThis.HTMLInputElement ??= class {}; // (camera.js asks whether a key went to a text box)
globalThis.HTMLTextAreaElement ??= class {};
const THREE = await import('three');
const { buildWorld } = await import('../../src/scene/world.js');
const { terrainHeight, landHeight, surfaceHeight } = await import('../../src/scene/terrain.js');
const { LAYOUT } = await import('../../src/scene/layout.js');
const { REALM_BOUND, walkGap, masterGap } = await import('../../src/scene/realm.js');
const { createInsides } = await import('../../src/scene/insides.js');
const { createRoomLight } = await import('../../src/scene/interior.js');
const { daylight } = await import('../../src/scene/daylight.js');
const S = await import('../../src/state/state.js');
const P = await import('../../src/state/paths.js');
const { CONFIG, pathOfMaster } = await import('../../src/state/config.js');
const { createPlayer } = await import('../../src/player/player.js');
const { createOrbitCamera } = await import('../../src/player/camera.js');
const { createArtFx } = await import('../../src/combat/artFx.js');
const { createArts } = await import('../../src/combat/arts.js');
const { solidAt } = await import('../../src/combat/bump.js');
const { buildGrove } = await import('../../src/scene/masters/grove.js');

// one stream of chance for the whole run, the same every run (a Starfall's stars come down where Math.random puts
// them: a check that passed must pass again)
let chance = 20261214;
Math.random = () => (chance = (chance * 1664525 + 1013904223) >>> 0) / 4294967296;

const faults = [];
const want = (ok, what) => {
  if (!ok) faults.push(what);
  return ok;
};
const say = (...a) => console.log(...a);
const f2 = (v) => (Math.round(v * 100) / 100).toFixed(2);
const DT = 1 / 60;
const section = (name) => say(`\n— ${name}`);
const M = LAYOUT.masters.oswin;
const Y = M.grove; // its frame: { x, z, turn, half }

// ---------- the world, as main.js puts the village together ----------
S.loadState();
const st = S.getState();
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

// ---------- the grove, built as the glue builds it (src/scene/masters/index.js) ----------
let puffs = []; // every flame the fire asked for: [x, y, z]
const fxSeen = Object.create(fx);
fxSeen.flame = (x, y, z, ...rest) => {
  puffs.push([x, y, z]);
  return fx.flame(x, y, z, ...rest);
};
const place = buildGrove({ scene, colliders: world.colliders, insides, terrainHeight, landHeight, surfaceHeight, sound: () => {}, fx: fxSeen, seed: 7 });
const own = world.colliders.slice(had.colliders);
say(`the world built in ${((Date.now() - t0) / 1000).toFixed(1)} s; the grove at (${f2(Y.x)}, ${f2(Y.z)}) turned ${Y.turn}: ${own.length} colliders, ${place.targets.length} targets, ${place.elements?.length} elements`);

// the grove's own frame (as grove.js has it: rotation.y = turn, its +z looking back down the path)
const COS = Math.cos(Y.turn);
const SIN = Math.sin(Y.turn);
const toWorld = (lx, lz) => ({ x: Y.x + lx * COS + lz * SIN, z: Y.z - lx * SIN + lz * COS });
const toLocal = (x, z) => {
  const dx = x - Y.x;
  const dz = z - Y.z;
  return { x: dx * COS - dz * SIN, z: dx * SIN + dz * COS };
};
// the glade (the site plan's first piece) — how far inside it a spot lies (> 0 inside)
const G = M.pieces[0];
const inGlade = (x, z) => {
  const dx = x - G.x;
  const dz = z - G.z;
  const u = dx * Math.cos(G.yaw) - dz * Math.sin(G.yaw);
  const v = dx * Math.sin(G.yaw) + dz * Math.cos(G.yaw);
  return Math.min(G.hx - Math.abs(u), G.hz - Math.abs(v));
};

// every triangle of a group, in the world: a flat list [ax, ay, az, bx, by, bz, cx, cy, cz, …]
function worldTriangles(root, { visibleOnly = true } = {}) {
  root.updateMatrixWorld(true);
  const out = [];
  const v = new THREE.Vector3();
  const m = new THREE.Matrix4();
  root.traverse((o) => {
    if (!o.isMesh || !o.geometry?.attributes?.position) return;
    if (visibleOnly) for (let p = o; p; p = p.parent) if (!p.visible) return;
    const pos = o.geometry.attributes.position;
    const index = o.geometry.index;
    const n = index ? index.count : pos.count;
    const count = o.isInstancedMesh ? o.count : 1;
    for (let k = 0; k < count; k++) {
      if (o.isInstancedMesh) {
        o.getMatrixAt(k, m);
        m.premultiply(o.matrixWorld);
      } else m.copy(o.matrixWorld);
      for (let i = 0; i < n; i++) {
        v.fromBufferAttribute(pos, index ? index.getX(i) : i).applyMatrix4(m);
        out.push(v.x, v.y, v.z);
      }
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

// EVERYTHING DRAWN about the glade, as triangles in the world: the land's tiles, the wood (scatter.js's and the
// masters' own), the grove — every mesh the sun lights (the sky, the stars and the glows are unlit; sprites and
// points are no solid). Bucketed in plan, so a line asks only the triangles under it.
const CELL = 2;
function drawnAbout(x0, z0, reach) {
  scene.updateMatrixWorld(true);
  const tri = [];
  const owner = []; // each triangle's mesh's name, its parents' after it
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
  // in plan, by cells of CELL: each triangle listed in every cell its bounds touch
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
  // the triangles whose cells the box (x0..x1, z0..z1) touches, each once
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
  // the drawn land's own height at (x, z): the land's tile over it (the triangles between the samples, not the
  // function they were sampled from)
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

// ==================== 1. THE PLACE ====================
section('the PLACE (src/scene/masters/index.js)');
{
  const missing = ['id', 'group', 'post', 'bench', 'targets', 'ceremony', 'spots', 'within', 'update', 'elements', 'overhead', 'grove'].filter((k) => place[k] === undefined);
  want(!missing.length, `the PLACE has no ${missing.join(', ')}`);
  want(place.id === 'grove', `its id is ${place.id}`);
  want(place.group?.parent === scene, 'its group is not in the scene (its root, already added)');
  want(countLights() === lightsBefore, `it added ${countLights() - lightsBefore} light(s): a place adds none`);
  const num = (o, keys) => keys.every((k) => Number.isFinite(o?.[k]));
  want(num(place.post, ['x', 'y', 'z', 'facing']), `the post is ${JSON.stringify(place.post)}`);
  want(num(place.bench, ['x', 'y', 'z', 'facing', 'radius']), `the bench is ${JSON.stringify(place.bench)}`);
  want(num(place.ceremony, ['x', 'y', 'z', 'facing']) && (place.ceremony.side === -1 || place.ceremony.side === 1), `the ceremony is ${JSON.stringify(place.ceremony)}`);
  const C = M.ceremony;
  want(place.ceremony.x === C.x && place.ceremony.z === C.z && place.ceremony.facing === C.facing && place.ceremony.side === C.side, `the ceremony is not the site plan's: ${JSON.stringify(place.ceremony)}`);
  want(Array.isArray(place.spots) && place.spots.length === 0, `the grove stands open: it offers no spot of its own (${JSON.stringify(place.spots)})`);
  want(Array.isArray(place.overhead) && place.overhead.length === 0, `nothing hangs low over a man in the grove (${JSON.stringify(place.overhead)})`);
  want(typeof place.within === 'function' && typeof place.update === 'function', 'within and update are not functions');
  const kinds = place.targets.map((t) => t.kind).join(',');
  want(kinds === 'figure,figure,figure', `the targets are ${kinds}, not the three figures`);
  for (const t of place.targets) {
    want(num(t, ['x', 'y', 'z', 'r', 'top']) && t.r > 0 && t.top > 1 && t.pivot?.isObject3D && t.xp === undefined, `a target is ${JSON.stringify({ ...t, pivot: !!t.pivot })} (a figure of straw has no mind: no xp)`);
  }
  const elements = (place.elements ?? []).map((e) => e.kind).sort().join(',');
  want(elements === 'fire,lightning,water,wood' && place.elements.every((e) => num(e, ['x', 'z', 'r']) && e.r > 0), `its elements are ${JSON.stringify(place.elements)}: one each of water, fire, wood and lightning`);
  // nothing added to the insides: no floor, room or guard box (it is outdoors, and on one level)
  want(insides.rooms.length === had.rooms && insides.boxes.length === had.boxes && insides.surfaces.length === had.surfaces, 'the grove added a room, a guard box or a floor to the insides');
  // its colliders on the END of the world's list: the world's own still there, in their order, untouched
  want(worldColliders.every((c, i) => world.colliders[i] === c), 'the world’s own colliders were moved, or something was put before them');
  want(own.length > 20 && own.every((c) => Number.isFinite(c.x) && Number.isFinite(c.z) && c.r > 0 && c.y0 === undefined), `the grove’s colliders: ${own.length} (circles, ground to sky)`);
  say(`post (${f2(place.post.x)}, ${f2(place.post.z)}) facing ${f2(place.post.facing)}; bench (${f2(place.bench.x)}, ${f2(place.bench.z)}) facing ${f2(place.bench.facing)}; ceremony (${f2(place.ceremony.x)}, ${f2(place.ceremony.z)}) facing ${f2(place.ceremony.facing)} side ${place.ceremony.side}; elements ${place.elements.map((e) => `${e.kind} (${f2(e.x)}, ${f2(e.z)})`).join(', ')}`);
}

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
// Elder Oswin at his post: the glue stands him there with a collider on him (mentors.js's, r 0.3)
const elder = { x: place.post.x, z: place.post.z, r: 0.3 };
const solids = [...world.colliders, elder];
const canvas = { addEventListener() {}, removeEventListener() {}, requestPointerLock: () => Promise.resolve() };
const villageRooms = lifted(piece(MAIN, 'const villageRooms = (x, y, z) => {'), { world, insides }, 'villageRooms');
// (its ground, its rooms, its guard: homeSight is among the lines lifted)
const wireEye = (orbitCam) =>
  lifted(lines(MAIN, 'const villageRooms = (x, y, z) => {', 'orbitCam.setGround(', 'orbitCam.setGuard(homeSight);'), { orbitCam, insides, villageRooms, world });
const cam = new THREE.PerspectiveCamera(60, 16 / 9, 0.1, 1000);
const orbit = createOrbitCamera(cam, canvas, () => false);
wireEye(orbit);

// everything drawn about the glade and its path (the land, the wood, the grove), and the land as drawn
const ALONG = { x: (M.mouth.x + G.x) / 2, z: (M.mouth.z + G.z) / 2 };
const drawn = drawnAbout(ALONG.x, ALONG.z, Math.hypot(M.mouth.x - G.x, M.mouth.z - G.z) / 2 + 40);
const HUT = place.grove.hut;
{
  // the instrument first: it sees the hut, the land and a trunk of the wood when a line goes through them, and
  // nothing on a line through the open air of the glade
  const through = (a, b) => drawn.hit(a, b)?.name ?? null;
  const g = (x, z, up) => ({ x, y: terrainHeight(x, z) + up, z });
  const trunk = world.masterwoods.trees.find((t) => Math.hypot(t.x - G.x, t.z - G.z) < 40 && world.masterwoods.colliders.some((c) => Math.hypot(c.x - t.x, c.z - t.z) < 0.01));
  const hut = through(g(HUT.x - 3, HUT.z, 1.2), g(HUT.x + 3, HUT.z, 1.2));
  const land = through(g(G.x, G.z, 1), g(G.x + 1, G.z, -1));
  const tree = trunk ? through(g(trunk.x - 2, trunk.z, 1), g(trunk.x + 2, trunk.z, 1)) : null;
  const air = through(g(place.ceremony.x, place.ceremony.z, 1.4), g(place.ceremony.x + 5 * Math.sin(M.ceremony.facing), place.ceremony.z + 5 * Math.cos(M.ceremony.facing), 3));
  want(/masters-grove/.test(hut ?? '') && /^terrain/.test(land ?? '') && /masterwoods/.test(tree ?? '') && air === null, `the line test is blind: through the hut ${hut}, into the land ${land}, through a trunk ${tree}, through open air ${air}`);
  say(`${drawn.count} drawn triangles about the glade and its path (a line through the hut meets ${hut?.split(' < ')[0]}, into the land ${land}, through a trunk ${tree?.split(' < ')[0]}; through the glade's air nothing)`);
}

// ==================== 2. THE GROUND ====================
section('the ground: everything of the grove on the land under it');
// what of the grove is solid to the eye: all it draws but the fire's glow (unlit, shown after dark)
const glowGroup = place.group.getObjectByName('grove-glow');
place.group.remove(glowGroup);
const groveTris = worldTriangles(place.group, { visibleOnly: false });
for (const t of place.targets) place.group.remove(t.pivot);
const fixedTris = worldTriangles(place.group, { visibleOnly: false }); // …and what of it never moves
for (const t of place.targets) place.group.add(t.pivot);
place.group.add(glowGroup);
// every height at which the upright line at (x, z) meets a triangle of the grove (its caps and tops: an
// upright face has no plan). Bucketed in plan by half paces.
const column = (() => {
  const STEP = 0.5;
  const cells = new Map();
  const key = (i, j) => i * 100003 + j;
  for (let b = 0; b < groveTris.length; b += 9) {
    const i1 = Math.floor(Math.max(groveTris[b], groveTris[b + 3], groveTris[b + 6]) / STEP);
    const j1 = Math.floor(Math.max(groveTris[b + 2], groveTris[b + 5], groveTris[b + 8]) / STEP);
    for (let i = Math.floor(Math.min(groveTris[b], groveTris[b + 3], groveTris[b + 6]) / STEP); i <= i1; i++)
      for (let j = Math.floor(Math.min(groveTris[b + 2], groveTris[b + 5], groveTris[b + 8]) / STEP); j <= j1; j++) {
        if (!cells.has(key(i, j))) cells.set(key(i, j), []);
        cells.get(key(i, j)).push(b);
      }
  }
  return (x, z) => {
    const ys = [];
    for (const b of cells.get(key(Math.floor(x / STEP), Math.floor(z / STEP))) ?? []) {
      const [ax, ay, az, bx, by, bz, cx, cy, cz] = [groveTris[b], groveTris[b + 1], groveTris[b + 2], groveTris[b + 3], groveTris[b + 4], groveTris[b + 5], groveTris[b + 6], groveTris[b + 7], groveTris[b + 8]];
      const det = (bz - cz) * (ax - cx) + (cx - bx) * (az - cz);
      if (Math.abs(det) < 1e-12) continue;
      const l1 = ((bz - cz) * (x - cx) + (cx - bx) * (z - cz)) / det;
      const l2 = ((cz - az) * (x - cx) + (ax - cx) * (z - cz)) / det;
      const l3 = 1 - l1 - l2;
      if (l1 < -1e-9 || l2 < -1e-9 || l3 < -1e-9) continue;
      ys.push(l1 * ay + l2 * by + l3 * cy);
    }
    return ys;
  };
})();
{
  // every pivot is drawn where its target stands, and every target's y is the land there
  for (const t of place.targets) {
    const w = t.pivot.getWorldPosition(new THREE.Vector3());
    want(Math.hypot(w.x - t.x, w.z - t.z) < 1e-6 && Math.abs(w.y - t.y) < 1e-9, `the figure at (${f2(t.x)}, ${f2(t.y)}, ${f2(t.z)}) is drawn at (${f2(w.x)}, ${f2(w.y)}, ${f2(w.z)})`);
    want(Math.abs(t.y - terrainHeight(t.x, t.z)) < 1e-9, `the figure's y ${f2(t.y)} is not the land under it (${f2(terrainHeight(t.x, t.z))})`);
    want(own.some((c) => Math.hypot(c.x - t.x, c.z - t.z) < 1e-6 && c.r === t.r), `the figure at (${f2(t.x)}, ${f2(t.z)}) has no collider of its own girth`);
  }
  for (const [what, p] of [['post', place.post], ['bench', place.bench], ['ceremony', place.ceremony]]) {
    want(Math.abs(p.y - terrainHeight(p.x, p.z)) < 1e-9, `the ${what}'s y ${f2(p.y)} is not the land there`);
  }

  // the land the grove was built on (terrainHeight) is the land as drawn, near enough: over the whole glade
  let lumps = 0;
  let fall = [Infinity, -Infinity];
  for (let u = -Y.half; u <= Y.half; u += 0.5)
    for (let v = -Y.half; v <= Y.half; v += 0.5) {
      const w = toWorld(u, v);
      const y = terrainHeight(w.x, w.z);
      lumps = Math.max(lumps, Math.abs(y - drawn.land(w.x, w.z)));
      fall = [Math.min(fall[0], y), Math.max(fall[1], y)];
    }
  want(lumps < 0.06, `the land as drawn lies ${f2(lumps)} off the land the grove was stood on`);

  // every collider stands on something drawn: some triangle of the grove comes within its circle (in plan), at a
  // height a man could walk into
  const bareAt = [];
  for (const c of own) {
    const g = terrainHeight(c.x, c.z);
    let found = false;
    for (let i = 0; i < groveTris.length && !found; i += 9) {
      const top = Math.max(groveTris[i + 1], groveTris[i + 4], groveTris[i + 7]);
      const low = Math.min(groveTris[i + 1], groveTris[i + 4], groveTris[i + 7]);
      if (top < g - 0.1 || low > g + 2.5) continue;
      if (near2D(c.x, c.z, c.r, groveTris[i], groveTris[i + 2], groveTris[i + 3], groveTris[i + 5], groveTris[i + 6], groveTris[i + 8])) found = true;
    }
    if (!found) bareAt.push(`(${f2(toLocal(c.x, c.z).x)}, ${f2(toLocal(c.x, c.z).z)}) r ${c.r}`);
  }
  want(!bareAt.length, `${bareAt.length} of ${own.length} colliders stand on nothing drawn (the grove's frame): ${bareAt.slice(0, 4).join(', ')}`);

  // …and everything solid drawn has a collider: every point of the grove between a man's knee and his shoulder
  // (0.5 to 1.5 over the land) lies within a collider, or a hand's breadth out of one (0.2). A figure's arms are
  // one rod of withy with a wisp of straw at each end, which a man brushes past (0.45 out of its stake's).
  const covered = (tris, slack) => {
    let worst = 0;
    let where = '';
    let looked = 0;
    const one = (x, y, z) => {
      const h = y - terrainHeight(x, z);
      if (h < 0.5 || h > 1.5) return;
      looked++;
      let out = Infinity;
      for (const c of own) out = Math.min(out, Math.hypot(x - c.x, z - c.z) - c.r);
      if (out > worst) {
        worst = out;
        where = `(${f2(toLocal(x, z).x)}, ${f2(toLocal(x, z).z)}) ${f2(h)} up`;
      }
    };
    for (let b = 0; b < tris.length; b += 9) {
      for (let c = 0; c < 9; c += 3) one(tris[b + c], tris[b + c + 1], tris[b + c + 2]);
      one((tris[b] + tris[b + 3] + tris[b + 6]) / 3, (tris[b + 1] + tris[b + 4] + tris[b + 7]) / 3, (tris[b + 2] + tris[b + 5] + tris[b + 8]) / 3);
    }
    want(looked > 500 && worst <= slack, `something solid is drawn ${f2(worst)} out of every collider at ${where} of the grove's frame (${slack} allowed; ${looked} points looked at)`);
    return worst;
  };
  const fixedOut = covered(fixedTris, 0.2);
  const figureTris = place.targets.flatMap((t) => worldTriangles(t.pivot, { visibleOnly: false }));
  const figureOut = covered(figureTris, 0.45);

  // the whole grove inside its glade: every collider, and every drawn point of it
  let worst = Infinity;
  for (const c of own) worst = Math.min(worst, inGlade(c.x, c.z) - c.r);
  let drawnWorst = Infinity;
  for (let i = 0; i < groveTris.length; i += 3) drawnWorst = Math.min(drawnWorst, inGlade(groveTris[i], groveTris[i + 2]));
  want(worst > 0.5 && drawnWorst > 0.3, `the grove reaches the glade's edge: colliders ${f2(worst)} inside it, drawn things ${f2(drawnWorst)}`);

  // every thing the grove names stands ON the land as drawn: within r of its middle it is drawn down to the
  // turf (0.04), and at its middle it stands its height over it (a hand allowed: 0.1)
  const things = place.grove.things;
  const wrong = [];
  for (const t of things) {
    const spots = [[t.x, t.z]];
    for (let i = 0; i < 8 && t.r > 0; i++) spots.push([t.x + Math.sin((i / 8) * Math.PI * 2) * t.r * 0.8, t.z + Math.cos((i / 8) * Math.PI * 2) * t.r * 0.8]);
    let gap = -Infinity;
    for (const [x, z] of spots) {
      const ys = column(x, z);
      gap = Math.max(gap, ys.length ? Math.min(...ys) - drawn.land(x, z) : Infinity);
    }
    const top = Math.max(-Infinity, ...column(t.x, t.z)) - drawn.land(t.x, t.z);
    if (gap > 0.04) wrong.push(`${t.name} at (${f2(toLocal(t.x, t.z).x)}, ${f2(toLocal(t.x, t.z).z)}) hangs ${f2(gap)} over the turf`);
    if (top < t.tall - 0.1) wrong.push(`${t.name} at (${f2(toLocal(t.x, t.z).x)}, ${f2(toLocal(t.x, t.z).z)}) stands ${f2(top)} over the turf, not ${t.tall}`);
  }
  want(things.length >= 20 && !wrong.length, `${wrong.length} of the grove's ${things.length} named things are not on the land: ${wrong.slice(0, 5).join('; ')}`);

  // nothing hangs in the air: wherever the lowest thing drawn over a spot of the glade (every tenth of a pace)
  // lies between a hand and a knee over the turf (0.1…0.5), something of the grove comes down to the turf
  // within half a pace of it (a root, a leaned pole, a board on its legs — not a thing set down on a slope
  // by the height of its middle)
  const grounded = new Map(); // by half paces: is a point of the grove at the turf here?
  const cellOf = (x, z) => Math.floor(x / 0.5) * 100003 + Math.floor(z / 0.5);
  const low = [];
  for (let i = 0; i < groveTris.length; i += 3) {
    if (groveTris[i + 1] > terrainHeight(groveTris[i], groveTris[i + 2]) + 0.1) continue;
    low.push(groveTris[i], groveTris[i + 2]);
    const k = cellOf(groveTris[i], groveTris[i + 2]);
    if (!grounded.has(k)) grounded.set(k, []);
    grounded.get(k).push(low.length - 2);
  }
  const groundedNear = (x, z, r) => {
    for (let di = -1; di <= 1; di++)
      for (let dj = -1; dj <= 1; dj++)
        for (const p of grounded.get(cellOf(x + di * 0.5, z + dj * 0.5)) ?? []) if (Math.hypot(low[p] - x, low[p + 1] - z) <= r) return true;
    return false;
  };
  let hung = 0;
  let over = 0;
  const hungAt = [];
  for (let u = -Y.half; u <= Y.half; u += 0.1)
    for (let v = -Y.half; v <= Y.half; v += 0.1) {
      const w = toWorld(u, v);
      const ys = column(w.x, w.z);
      if (!ys.length) continue;
      over++;
      const gap = Math.min(...ys) - drawn.land(w.x, w.z);
      if (gap <= 0.1 || gap >= 0.5 || groundedNear(w.x, w.z, 0.5)) continue;
      hung++;
      if (hungAt.length < 5) hungAt.push(`(${f2(u)}, ${f2(v)}) ${f2(gap)} up`);
    }
  want(over > 5000 && hung === 0, `${hung} spots of the glade have something of the grove hung in the air over them (the grove's frame): ${hungAt.join('; ')}`);

  // the spring: its water lies over the turf as drawn all round (no turf standing in the pool), and its wall
  // shows no more than a trough's height down the slope
  const water = place.elements.find((e) => e.kind === 'water');
  const pool = place.grove.spring;
  let turf = -Infinity;
  let shows = 0;
  for (let i = 0; i < 48; i++) {
    const a = (i / 48) * Math.PI * 2;
    for (const k of [0.3, 0.6, 0.95]) turf = Math.max(turf, drawn.land(pool.x + Math.sin(a) * (water.r - 0.36) * k, pool.z + Math.cos(a) * (water.r - 0.36) * k));
    shows = Math.max(shows, pool.y - drawn.land(pool.x + Math.sin(a) * water.r, pool.z + Math.cos(a) * water.r));
  }
  const face = Math.max(...column(pool.x, pool.z));
  want(Math.abs(face - pool.y) < 0.03 && turf < face - 0.005 && shows < 0.6, `the spring: its water's face at ${f2(face)} (the place says ${f2(pool.y)}), the turf within it up to ${f2(turf)}, its wall showing ${f2(shows)} at the most`);

  // the Coronation's ground (the site plan's ceremony.free) is clear: no collider of the grove's (nor the
  // master's own) in it, and nothing drawn — of the grove or of the wood, tall grass aside — standing in it
  // below 3.4
  const F = M.ceremony.free;
  const inFree = (x, z) => {
    const dx = x - F.x;
    const dz = z - F.z;
    return { u: dx * Math.cos(F.yaw) - dz * Math.sin(F.yaw), v: dx * Math.sin(F.yaw) + dz * Math.cos(F.yaw) };
  };
  const intruders = [...own, elder].filter((c) => {
    const { u, v } = inFree(c.x, c.z);
    return Math.hypot(Math.max(Math.abs(u) - F.hx, 0), Math.max(Math.abs(v) - F.hz, 0)) < c.r;
  });
  want(!intruders.length, `${intruders.length} colliders stand on the Coronation's ground: ${intruders.slice(0, 3).map((c) => `(${f2(toLocal(c.x, c.z).x)}, ${f2(toLocal(c.x, c.z).z)}) r ${c.r}`).join(', ')}`);
  const standing = new Set();
  let probes = 0;
  for (let u = -F.hx + 0.3; u <= F.hx - 0.3 + 1e-9; u += 0.45)
    for (let v = -F.hz + 0.3; v <= F.hz - 0.3 + 1e-9; v += 0.45) {
      const x = F.x + u * Math.cos(F.yaw) + v * Math.sin(F.yaw);
      const z = F.z - u * Math.sin(F.yaw) + v * Math.cos(F.yaw);
      const g = terrainHeight(x, z);
      probes++;
      for (const n of drawn.standing(x, z, 0.3, g + 0.15, g + 3.4)) if (!/-grass/.test(n)) standing.add(`${n.split(' < ')[0]} at (${f2(toLocal(x, z).x)}, ${f2(toLocal(x, z).z)})`);
    }
  want(probes > 200 && standing.size === 0, `on the Coronation's ground, below 3.4, there stands: ${[...standing].slice(0, 4).join('; ')}`);

  // within(): the glade's rect turned, and a little over
  const inside = (lx, lz, pad) => {
    const w = toWorld(lx, lz);
    return place.within(w.x, w.z, terrainHeight(w.x, w.z), pad);
  };
  const cases = [
    [0, 0, undefined, true],
    [-Y.half - 1.4, 0, undefined, true],
    [-Y.half - 1.6, 0, undefined, false],
    [0, Y.half + 1.4, undefined, true],
    [0, -Y.half - 1.6, undefined, false],
    [Y.half + 0.4, 0, 0.5, true],
    [Y.half + 0.6, 0, 0.5, false],
  ];
  for (const [lx, lz, pad, expected] of cases) want(inside(lx, lz, pad) === expected, `within() at (${lx}, ${lz}) of the grove's frame, pad ${pad ?? 'left out'}: ${!expected}`);
  want(!place.within(M.mouth.x, M.mouth.z) && place.within(place.post.x, place.post.z), 'within(): the master is not within, or the path’s mouth is');
  // the path's end lies straight out from the glade's front (its own +z), and the master looks that way
  const e = toLocal(M.path.at(-1)[0], M.path.at(-1)[1]);
  want(Math.abs(e.x) < 1.0 && e.z > 6, `the path's end lies at (${f2(e.x)}, ${f2(e.z)}) in the grove's frame: not straight out from its front`);
  const looks = { x: Math.sin(place.post.facing), z: Math.cos(place.post.facing) };
  const front = toWorld(0, 1);
  want(looks.x * (front.x - Y.x) + looks.z * (front.z - Y.z) > 0.95, `the master faces ${f2(place.post.facing)}, not down the glade at the way in`);
  // a man at the bench has the table before him: 1.1 ahead of him is its middle (a collider of it)
  const b = place.bench;
  const before = { x: b.x + Math.sin(b.facing) * 1.1, z: b.z + Math.cos(b.facing) * 1.1 };
  want(solidAt(own, before.x, before.z, 0) && !solidAt(own, b.x, b.z, RADIUS) && Math.hypot(before.x - place.grove.table.x, before.z - place.grove.table.z) < 0.05, `the table is not before a man stood at the bench's spot facing ${f2(b.facing)}`);
  say(`the glade falls ${f2(fall[1] - fall[0])} across (the land as drawn within ${f2(lumps)} of the land it was stood on); ${own.length} colliders on drawn things; everything solid within ${f2(fixedOut)} of a collider (a figure's arms ${f2(figureOut)}); all inside the glade (colliders ${f2(worst)} in, drawn things ${f2(drawnWorst)})`);
  say(`${things.length} named things down to the turf and standing their height; ${over} spots under the grove looked at, nothing hung in the air; the spring's water over the turf (its wall shows ${f2(shows)} at the most); the Coronation's ground clear (${probes} probes)`);
}

// the eye, wherever it is: above the land as drawn (the camera floors it on the WALKED land: the two must agree
// here), never crowded (the grove has no wall and no door to be crowded against), in no room
const eye = { low: Infinity, lowAt: null, crowded: 0, indoors: 0, hut: 0, hutAt: new Set(), seen: 0 };
function lookAtEye(where) {
  const e = cam.position;
  const over = Math.min(e.y - drawn.land(e.x, e.z), e.y - surfaceHeight(e.x, e.z));
  if (over < eye.low) {
    eye.low = over;
    eye.lowAt = `${where}: eye (${f2(e.x)}, ${f2(e.y)}, ${f2(e.z)})`;
  }
  if (orbit.crowded()) eye.crowded++;
  if (orbit.indoors() > 0.01) eye.indoors++;
  if (Math.hypot(e.x - HUT.x, e.z - HUT.z) < 1.5 && e.y < HUT.y + 3.2) {
    eye.hut++; // (in the hut: told, not a fault)
    eye.hutAt.add(where.split(',')[0]);
  }
  eye.seen++;
}

// ==================== 3. THE WALK ====================
section('the walk: in from the path’s mouth, about the grove, and out');
const L = (lx, lz) => toWorld(lx, lz);
const beforeOf = (p, d) => ({ x: p.x + Math.sin(p.facing) * d, z: p.z + Math.cos(p.facing) * d });
const clearance = (x, z, but = null) => {
  let least = Infinity;
  for (const c of solids) {
    if (c.r === undefined) continue; // (the village's boxes: far off)
    if (but && Math.hypot(c.x - but.x, c.z - but.z) < 1e-6) continue;
    const g = Math.hypot(x - c.x, z - c.z) - c.r - RADIUS;
    if (g < least) least = g;
  }
  return least;
};
// the way a man comes at a thing of the grove: of thirty-two ways, the one with the most room on it, from
// 0.9 out to 6.6 (clear of everything else that is solid, and inside the glade)
function approach(target) {
  let best = null;
  for (let i = 0; i < 32; i++) {
    const dir = { x: Math.sin((i / 32) * Math.PI * 2), z: Math.cos((i / 32) * Math.PI * 2) };
    let room = Infinity;
    for (let d = 0.9; d <= 6.6; d += 0.1) room = Math.min(room, clearance(target.x + dir.x * d, target.z + dir.z * d, target), inGlade(target.x + dir.x * d, target.z + dir.z * d) - 0.8);
    if (!best || room > best.room) best = { ...dir, room };
  }
  return best;
}
const WAYS = place.targets.map(approach);
const off = (p, way, d) => ({ x: p.x + way.x * d, z: p.z + way.z * d });
// beside an element: a little way off it, toward the middle of the glade (where the virtues' bench stands him)
const beside = (e, d = 2.6) => {
  const a = Math.atan2(Y.x - e.x, Y.z - e.z);
  return { x: e.x + Math.sin(a) * d, z: e.z + Math.cos(a) * d };
};
const element = (kind) => place.elements.find((e) => e.kind === kind);
function stepWorld(each) {
  player.update(DT, orbit.getYaw(), solids);
  orbit.update(DT, player.pos);
  place.update(DT, player);
  return each?.();
}
// walked through points: arrived or not, and the worst of the way
function walk(points, seconds, what) {
  let arrived = false;
  player.walkRoute(points, () => (arrived = true));
  const way = { arrived: false, tight: Infinity, feet: 0, off: 0, frames: 0 };
  let glide = 0;
  for (let i = 0; i < Math.round(seconds / DT) && !arrived; i++) {
    // the eye swung about him as he goes (as a man's mouse would): round, up and down, in and out
    if (i % 90 === 0) {
      glide++;
      orbit.glideTo(orbit.getYaw() + 1.3, [0.05, 0.45, 1.0, -0.08][glide % 4], 1.2, [4, 7, 10][glide % 3]);
    }
    stepWorld();
    way.frames++;
    way.tight = Math.min(way.tight, clearance(player.pos.x, player.pos.z));
    if (!player.airborne) way.feet = Math.max(way.feet, Math.abs(player.pos.y - drawn.land(player.pos.x, player.pos.z)));
    if (REALM_BOUND.clamp({ x: player.pos.x, z: player.pos.z })) way.off++;
    lookAtEye(what);
  }
  player.walkRoute([], () => {});
  way.arrived = arrived;
  return way;
}
{
  const end = { x: M.path.at(-1)[0], z: M.path.at(-1)[1] };
  const C = place.ceremony;
  const legs = [
    ['in along the path from its mouth', M.path.map(([x, z]) => ({ x, z })), 30],
    ['down the glade to the Coronation’s mark', [{ x: C.x, z: C.z }], 14],
    ['before the master', [beforeOf(place.post, 1.5)], 12],
    ['beside the spring', [beside(element('water'))], 12],
    ['before the first figure', [L(-3.2, 3.5), off(place.targets[0], WAYS[0], 1.3)], 14],
    ['before the second figure', [off(place.targets[0], WAYS[0], 2.4), off(place.targets[1], WAYS[1], 2.6), off(place.targets[1], WAYS[1], 1.3)], 14],
    ['before the third figure', [off(place.targets[1], WAYS[1], 2.6), off(place.targets[2], WAYS[2], 2.6), off(place.targets[2], WAYS[2], 1.3)], 14],
    ['to the bench', [off(place.targets[2], WAYS[2], 2.6), L(0, 7), { x: place.bench.x, z: place.bench.z }], 16],
    ['beside the fire', [beside(element('fire'))], 12],
    ['beside the storm-struck oak', [beside(element('lightning'))], 12],
    ['beside the great oak', [beside(element('wood'))], 12],
    ['back to the mark', [{ x: C.x, z: C.z }], 12],
    ['out along the path to its mouth', [end, ...M.path.slice(0, -1).reverse().map(([x, z]) => ({ x, z }))], 30],
  ];
  player.respawn(M.mouth.x, M.mouth.z);
  orbit.setView(Math.atan2(M.mouth.x - end.x, M.mouth.z - end.z), 0.35, 7); // (behind him as he sets off)
  orbit.snap();
  let worst = Infinity;
  let feet = 0;
  let offLand = 0;
  let frames = 0;
  for (const [what, points, seconds] of legs) {
    const w = walk(points, seconds, what);
    const last = points.at(-1);
    const there = Math.hypot(player.pos.x - last.x, player.pos.z - last.z);
    want(w.arrived && there < 0.3, `he did not get ${what}: stopped at (${f2(toLocal(player.pos.x, player.pos.z).x)}, ${f2(toLocal(player.pos.x, player.pos.z).z)}) of the grove's frame, ${f2(there)} short`);
    worst = Math.min(worst, w.tight);
    feet = Math.max(feet, w.feet);
    offLand += w.off;
    frames += w.frames;
  }
  want(worst > -0.02, `on the walk he stood ${f2(-worst)} inside something solid`);
  want(feet < 0.12, `on the walk his feet were ${f2(feet)} off the land as drawn`);
  want(offLand === 0, `on the walk he was ${offLand} frames off the walkable land`);
  want(WAYS.every((w) => w.room > 0.2), `a figure cannot be come at: the most room on the way to each is ${WAYS.map((w) => f2(w.room)).join(', ')}`);
  say(`${legs.length} legs walked (${(frames * DT).toFixed(1)} s): every one arrived; never nearer anything solid than ${f2(worst)} beyond his girth; feet within ${f2(feet)} of the land as drawn`);

  // the glade is open: nothing drawn stands on it but the grove — no trunk, bush or fern of the wood (tall grass
  // grows at its margin, and the eye looks over that); every pace of it looked at, 2 in from its edge
  let crowded = 0;
  const where = new Set();
  const gladeTo = (u, v) => ({ x: G.x + u * Math.cos(G.yaw) + v * Math.sin(G.yaw), z: G.z - u * Math.sin(G.yaw) + v * Math.cos(G.yaw) });
  for (let u = -G.hx + 2; u <= G.hx - 2; u += 1)
    for (let v = -G.hz + 2; v <= G.hz - 2; v += 1) {
      const { x, z } = gladeTo(u, v);
      const g = terrainHeight(x, z);
      const there = drawn.standing(x, z, 0.5, g + 0.3, g + 3).filter((n) => !/masters-grove|-grass/.test(n));
      if (there.length) {
        crowded++;
        where.add(`(${f2(x)}, ${f2(z)}) ${there[0].split(' < ')[0]}`);
      }
    }
  want(crowded === 0, `${crowded} spots of the glade have something of the wood standing on them: ${[...where].slice(0, 4).join('; ')}`);

  // the glade holds him: a walk out into the wood from its middle stops at its edge (or at a thing before it)
  const outs = [
    ['out of its left side', gladeTo(-G.hx - 10, 4)],
    ['out of its right side', gladeTo(G.hx + 10, 4)],
    ['out of its back', gladeTo(0.5, -G.hz - 10)],
    ['out of its front, beside the path', gladeTo(G.hx * 0.6, G.hz + 10)],
  ];
  for (const [what, to] of outs) {
    player.respawn(G.x + (to.x - G.x) * 0.02, G.z + (to.z - G.z) * 0.02);
    walk([to], 10, what);
    const inside = inGlade(player.pos.x, player.pos.z);
    want(inside > -0.05 && Math.hypot(player.pos.x - to.x, player.pos.z - to.z) > 5, `a walk ${what} of the glade went ${f2(-inside)} beyond its edge, to (${f2(player.pos.x)}, ${f2(player.pos.z)})`);
  }
  // …and what is solid in it turns him: a walk straight at each ends outside it
  const walls = [
    ['the hut', HUT, HUT.r],
    ['the great oak', element('wood'), element('wood').r],
    ['the spring', element('water'), element('water').r],
    ['the fire', element('fire'), element('fire').r],
  ];
  for (const [what, c, r] of walls) {
    const from = beside(c, r + 3);
    player.respawn(from.x, from.z);
    walk([{ x: c.x, z: c.z }], 6, `at ${what}`);
    const d = Math.hypot(player.pos.x - c.x, player.pos.z - c.z);
    want(d > r + RADIUS - 0.03 && d < r + RADIUS + 1.2 && clearance(player.pos.x, player.pos.z) > -0.03, `a walk at ${what} ended ${f2(d)} from its middle (it is ${r} wide, he ${RADIUS})`);
  }
  say(`the glade open (nothing of the wood standing on it); its edge held him (${outs.length} walks out into the wood); the hut, the oak, the spring and the fire turned him`);
}

// ==================== 4. THE EYE ====================
section('the eye: following him, and swung all round over the glade and the path');
{
  const spots = [
    ['the path’s mouth', M.mouth],
    ['the path’s middle', { x: (M.path[0][0] + M.path.at(-1)[0]) / 2, z: (M.path[0][1] + M.path.at(-1)[1]) / 2 }],
    ['the path’s end', { x: M.path.at(-1)[0], z: M.path.at(-1)[1] }],
    ['the Coronation’s mark', place.ceremony],
    ['the glade’s middle', L(0, 0)],
    ['before the master', beforeOf(place.post, 1.5)],
    ['the bench', place.bench],
    ['beside the spring', beside(element('water'))],
    ['beside the fire', beside(element('fire'))],
    ['under the great oak', beside(element('wood'), 1.6)],
    ['before the hut’s door', beside(HUT, HUT.r + 0.6)],
    ['among the figures', off(place.targets[1], WAYS[1], 1.3)],
    ['a corner of the glade', L(Y.half - 1, Y.half - 1)],
    ['its lowest corner', L(Y.half - 1, -Y.half + 1)],
  ];
  let views = 0;
  for (const [what, p] of spots) {
    if (REALM_BOUND.clamp({ x: p.x, z: p.z }) || solidAt(solids, p.x, p.z, RADIUS)) {
      want(false, `${what} (${f2(p.x)}, ${f2(p.z)}) is not ground a man can stand on`);
      continue;
    }
    const target = new THREE.Vector3(p.x, player.groundAt(p.x, p.z, Infinity), p.z);
    for (let a = 0; a < 16; a++)
      for (const pitch of [-0.08, 0.35, 0.8, 1.2])
        for (const dist of [3, 6.5, 10]) {
          orbit.setView((a / 16) * Math.PI * 2, pitch, dist);
          orbit.snap();
          for (let i = 0; i < 3; i++) orbit.update(DT, target);
          lookAtEye(`${what}, yaw ${f2((a / 16) * Math.PI * 2)} pitch ${pitch} dist ${dist}`);
          views++;
        }
  }
  want(eye.low > 0.1, `the eye went within ${f2(eye.low)} of the land as drawn, or under it (${eye.lowAt})`);
  want(eye.crowded === 0 && eye.indoors === 0, `the eye was crowded ${eye.crowded} times and in a room ${eye.indoors} times, out in the wood`);
  say(`${eye.seen} looks (${views} of them swung all round ${spots.length} spots): the eye never nearer the land as drawn than ${f2(eye.low)}, never crowded, never in a room; in the hut ${eye.hut} times (${[...eye.hutAt].join('; ') || 'never'}: camera.js has no guard for it, as it has none for the yard's pavilion — told, not a fault)`);
}

// ---------- a man trained in every art (of five virtues), for the arts, the carries and the elements ----------
const ALL = P.allNumbered().map((a) => a.id);
const VIRTUES = Object.keys(S.STAT_NAMES);
function man(levels = {}) {
  st.rank = 'King';
  st.stats = Object.fromEntries(VIRTUES.map((k) => [k, { level: levels[k] ?? 20, xp: 0 }]));
  st.training = { mentor: 'oswin', since: '2026-06-01', title: pathOfMaster('oswin'), learned: Object.fromEntries(ALL.map((id) => [id, '2026-06-01'])), keys: [null, null, null, null, null, null] };
  player.maxHp = CONFIG.player.maxHp * S.healthShare();
  player.hp = player.maxHp;
  player.armor = S.armorShare();
}
const struck = [];
const blocked = [];
let camYaw = 0;
const live = place.targets.map((t) => ({ ...t, alive: true, hostile: false, hit: () => true })); // (the glue's springs aside)
let alone = null; // one figure standing alone (the others taken out of the arts' sight), or null for all three
let offered = () => []; // what there is to take in (hooks.elements): nothing, until THE ELEMENTS
const arts = createArts({
  player,
  fx,
  targets: () => (alone ? [alone] : live),
  colliders: () => solids,
  groundAt: (x, z, fromY) => insides.groundAt(x, z, fromY),
  camYaw: () => camYaw,
  hooks: {
    struck: (t, damage, art) => struck.push({ t, damage, art: art?.id ?? 'swing' }),
    used: () => {},
    blocked: (why, art) => blocked.push({ why, art: art?.id ?? null }),
    sound: () => {},
    shake: () => {},
    tip: () => null,
    show: () => {},
    say: () => {},
    minds: () => [], // (no one is by: the figures have no mind)
    mind: () => {},
    elements: (x, z, y, range) => offered(x, z, y, range),
    walkable: (x, z) => Math.min(walkGap(x, z), masterGap(x, z)) < 0, // (as the glue has it: the walkable land, a master's ground)
  },
});
const art = (id) => P.artById(id);
const stepArts = (seconds, dt = DT) => {
  for (let t = 0; t < seconds - 1e-9; t += dt) {
    player.update(dt, camYaw, solids);
    arts.update(dt);
  }
};
// he is stood at (x, z), turned (and his eye turned) to (toX, toZ)
const put = (x, z, toX, toZ) => {
  player.respawn(x, z);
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
};
// nothing of an art is left on him: no hush, shape, flight, borrowed body, element or false self — and he is a
// man on the ground at his own pace
const himself = () => {
  const on = arts.lasts();
  return !on.hush && on.shape === null && on.flight === null && on.swap === null && on.held === null && on.doubles === 0 && !player.shaped && !player.aloft && !player.unseen && player.kin === null && player.swift === 1 && player.hushed === 0;
};
// how far off the walkable land a spot lies (0 on it; the land's very edge is on it, a hair either way)
const offLand = (x, z) => {
  const back = REALM_BOUND.clamp({ x, z });
  return back && Math.hypot(back.x - x, back.z - z) > 1e-6 ? Math.hypot(back.x - x, back.z - z) : 0;
};
// he stands, on the land, in nothing solid — and in the glade, unless the art's whole work was to carry him far
const onFeet = (anywhere = false) => {
  const standing = player.mode === 'normal' && !solidAt(solids, player.pos.x, player.pos.z, RADIUS - 0.05) && (anywhere || inGlade(player.pos.x, player.pos.z) > 0) && !offLand(player.pos.x, player.pos.z);
  const onLand = Math.abs(player.pos.y - player.groundAt(player.pos.x, player.pos.z, player.pos.y)) < 1e-6;
  return standing && onLand;
};
const whereHe = () => `(${f2(toLocal(player.pos.x, player.pos.z).x)}, ${f2(toLocal(player.pos.x, player.pos.z).z)}) of the grove's frame, in mode ${player.mode}, ${f2(player.pos.y - player.groundAt(player.pos.x, player.pos.z, player.pos.y))} over the ground`;

// ==================== 5. THE ARTS ====================
section('the arts: every art of the five paths cast at each of the three figures');
{
  // every numbered art, by what it is (src/state/paths.js: what each `does`)
  const SORT = {
    // …it strikes a thing: it must land on the figure
    strikes: ['lunge', 'whirl', 'rising', 'edge', 'flash', 'storm', 'firebolt', 'wild', 'frost', 'push', 'flames', 'fireball', 'shout', 'chain', 'stormstep', 'tempest', 'starfall', 'crossbow', 'firepot', 'springald', 'arbalest', 'grasp', 'vines', 'thorn', 'wrath'],
    // …it works on a mind, and one must be before him: refused, with the reason (straw has no mind)
    minds: ['mindspeech', 'readmind', 'dominate', 'bodyswitch'],
    // …it bursts on every mind about him: cast, and nothing mindless is struck
    wills: ['aura'],
    // …it is laid on himself or on the ground (for a foe to walk into): cast, nothing struck, and given back
    self: ['ward', 'caltrops', 'snare', 'shadowstep', 'hush', 'doubles', 'shapeshift', 'flight', 'mend', 'grove'],
    // …it needs an element by: refused with none (THE ELEMENTS gives it its four)
    element: ['absorb'],
  };
  const sortOf = (id) => Object.keys(SORT).filter((k) => SORT[k].includes(id));
  want(ALL.every((id) => sortOf(id).length === 1) && Object.values(SORT).flat().every((id) => ALL.includes(id)), `the arts are not sorted one each: ${ALL.filter((id) => sortOf(id).length !== 1).join(', ')} / ${Object.values(SORT).flat().filter((id) => !ALL.includes(id)).join(', ')}`);
  const LASTS = { hush: (on) => on.hush > 0, doubles: (on) => on.doubles > 0, shapeshift: (on) => on.shape !== null, flight: (on) => on.flight !== null }; // what is on him a second after
  const OWN_KEY = new Set(['shapeshift', 'flight']); // (ended by their own key)
  const NEAR = new Set(['whirl', 'rising', 'storm', 'push', 'flames', 'stormstep', 'tempest', 'shout', 'wrath']);
  const tried = [];
  live.forEach((target, n) => {
    const way = WAYS[n];
    for (const id of ALL) {
      const what = `${id} at figure ${n + 1}`;
      const sort = sortOf(id)[0];
      man();
      clean();
      const d = id === 'lunge' || id === 'flash' ? 4 : NEAR.has(id) ? 1.6 : 6;
      alone = target; // (which of many an art takes — the nearest, the one nearest his line — is arts.js's rule)
      const from = off(target, way, d);
      put(from.x, from.z, target.x, target.z);
      stepArts(0.25);
      const cast = arts.cast(art(id));
      const why = blocked.map((b) => b.why).join();
      let t = 0;
      while (t < 6 && !struck.some((s) => s.t === target) && sort === 'strikes') {
        stepArts(DT);
        t += DT;
      }
      if (sort !== 'strikes') stepArts(1.2);
      const landed = struck.some((s) => s.t === target);
      if (sort === 'strikes') {
        want(cast, `${what} was not cast (${why})`);
        want(landed, `${what}: it did not land`);
      } else if (sort === 'minds') {
        want(!cast && why === 'nomind' && !landed, `${what} (straw has no mind): cast ${cast}, refused "${why}", landed ${landed}`);
      } else if (sort === 'element') {
        want(!cast && why === 'nothing' && !landed, `${what} (no element by): cast ${cast}, refused "${why}", landed ${landed}`);
      } else {
        want(cast && !landed, `${what}: cast ${cast} (${why}), landed ${landed}`);
      }
      if (sort === 'self') {
        // what lasts is on him — and is given back: by arts.reset() (a fall, a journey, a death), or by its own
        // key for the two that are ended so (at the second and third figures)
        if (LASTS[id]) want(LASTS[id](arts.lasts()), `${what}: a second after, nothing of it is on him (${JSON.stringify(arts.lasts())})`);
        if (OWN_KEY.has(id) && n > 0) {
          want(arts.cast(art(id)), `${what}: its own key did not end it (${blocked.map((b) => b.why).join()})`);
        } else arts.reset();
        stepArts(2.5);
        want(himself(), `${what}: given back, something of it is on him still (${JSON.stringify(arts.lasts())}; swift ${player.swift}, aloft ${!!player.aloft}, shaped ${player.shaped}, unseen ${player.unseen}, kin ${player.kin}, hushed ${player.hushed})`);
      }
      stepArts(3.5); // (every bolt flown out, every fire burned down)
      const s = arts.state();
      want(s.bolts === 0, `${what}: ${s.bolts} bolt(s) still hanging 3.5 s after`);
      arts.reset();
      stepArts(0.5);
      // (the Shadow Step of a man this far in Influence carries him out of the glade and down the path: to ground he can stand on)
      want(onFeet(id === 'shadowstep') && himself(), `${what} left him at ${whereHe()}`);
      tried.push(`${id}${landed ? '' : sort === 'minds' || sort === 'element' ? '×' : '·'}`);
    }
  });
  alone = null;
  // bolts loosed out of the glade into the wood, over each of its sides: every one ends
  let loosed = 0;
  for (const [from, to] of [[L(0, -6), L(0.5, -30)], [L(-4, 4), L(-30, 5)], [L(4, 4), L(30, 5)]]) {
    for (const id of ['edge', 'firebolt', 'frost', 'fireball', 'crossbow', 'firepot', 'arbalest', 'wild', 'grasp', 'vines', 'thorn']) {
      man();
      clean();
      put(from.x, from.z, to.x, to.z);
      stepArts(0.25);
      want(arts.cast(art(id)), `${id} loosed into the wood was not cast (${blocked.map((b) => b.why).join()})`);
      stepArts(5);
      want(arts.state().bolts === 0, `${id} loosed into the wood: ${arts.state().bolts} bolt(s) still hanging 5 s after`);
      loosed++;
    }
  }
  clean();
  say(`${tried.length} casts (· = cast and nothing struck, × = refused, each as it should be): ${tried.slice(0, ALL.length).join(' ')}`);
  say(`every bolt ended, he was left on his feet in the glade as himself; ${loosed} bolts loosed out of the glade into the wood, every one ended`);
}

// ==================== 6. THE FAST CARRIES ====================
section('the fast carries at what is solid and at the glade’s edge, at 144, 60, 30 and 20 frames a second');
{
  const sides = [
    ['the hut', beside(HUT, HUT.r + 2.2), HUT],
    ['the great oak', beside(element('wood'), element('wood').r + 2.2), element('wood')],
    ['the spring', beside(element('water'), element('water').r + 2.2), element('water')],
    ['the glade’s edge', L(Y.half - 2.5, 5), L(Y.half + 12, 5)],
  ];
  let held = 0;
  let runs = 0;
  for (const dt of [1 / 144, 1 / 60, 1 / 30, 1 / 20]) {
    for (const [what, from, to] of sides) {
      for (const id of ['flash', 'lunge', 'stormstep', 'shadowstep']) {
        man();
        clean();
        put(from.x, from.z, to.x, to.z);
        stepArts(0.25, dt);
        const cast = arts.cast(art(id));
        stepArts(1.6, dt);
        const ok = cast && player.mode === 'normal' && !solidAt(solids, player.pos.x, player.pos.z, RADIUS - 0.05) && !offLand(player.pos.x, player.pos.z);
        want(ok, `${id} at ${Math.round(1 / dt)} frames a second at ${what}: cast ${cast} (${blocked.map((b) => b.why).join()}), he ended at ${whereHe()}`);
        if (ok) held++;
        runs++;
      }
    }
  }
  clean();
  say(`${held} of ${runs} Flash Steps, Lunges, Storm Steps and Shadow Steps at the hut, the oak, the spring and the glade's edge left him outside each, on the land`);
}

// ==================== 7. THE ELEMENTS ====================
section('the elements: water, fire, wood and lightning, each to be come up to and taken in');
{
  const row = art('absorb').does.find((d) => d.kind === 'absorb');
  // (as the glue offers them — ascent.js elementsNear: whatever of the grove's stands within the art's reach of him)
  offered = (x, z, y, range) => place.elements.filter((e) => Math.hypot(e.x - x, e.z - z) <= range + (e.r ?? 0));
  const named = { water: place.grove.spring, fire: place.grove.fire, wood: place.grove.oak, lightning: place.grove.struck };
  const told = [];
  for (const e of place.elements) {
    // it is where the grove draws it, and solid there
    const at = named[e.kind];
    want(Math.hypot(at.x - e.x, at.z - e.z) < 0.01 && own.some((c) => Math.hypot(c.x - e.x, c.z - e.z) < 1e-6 && c.r === e.r), `the ${e.kind} to take in is not where the grove draws it, or has no collider its own width (${JSON.stringify(e)})`);
    want(row.elements[e.kind], `Absorb knows no ${e.kind}`);
    // ground a man can stand on all round it, a pace off: on the walkable land, in the glade, clear of all that is solid
    let round = 0;
    let took = 0;
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      const x = e.x + Math.sin(a) * (e.r + RADIUS + 0.65);
      const z = e.z + Math.cos(a) * (e.r + RADIUS + 0.65);
      if (solidAt(solids, x, z, RADIUS) || REALM_BOUND.clamp({ x, z }) || inGlade(x, z) < 0.5) continue;
      round++;
      // …and from each, looking at it, Absorb takes IT (the others are offered too, where they are in reach)
      man();
      clean();
      put(x, z, e.x, e.z);
      stepArts(0.25);
      const cast = arts.cast(art('absorb'));
      stepArts(1.2);
      if (cast && arts.lasts().held?.kind === e.kind) took++;
    }
    want(round >= 10 && took === round, `the ${e.kind}: a man can stand at ${round} of 16 spots round it, and took it in from ${took} of them`);
    // from where the virtues' bench stands him (2.6 off, toward the glade's middle), at the edge of its reach, and out of it
    const tries = [['2.6 off', beside(e, 2.6), true], ['at its reach', beside(e, e.r + row.range - 0.1), true], ['out of its reach', beside(e, e.r + row.range + 0.6), false]];
    for (const [what, p, should] of tries) {
      man();
      clean();
      const lone = offered;
      offered = (x, z, y, range) => lone(x, z, y, range).filter((o) => o === e); // (this one alone: its own reach is what is asked)
      put(p.x, p.z, e.x, e.z);
      const free = !solidAt(solids, p.x, p.z, RADIUS) && !REALM_BOUND.clamp({ x: p.x, z: p.z });
      stepArts(0.25);
      const cast = arts.cast(art('absorb'));
      stepArts(1.2);
      const got = arts.lasts().held?.kind ?? null;
      offered = lone;
      want(free && cast === should && got === (should ? e.kind : null), `the ${e.kind} ${what} (${f2(Math.hypot(p.x - e.x, p.z - e.z))} from its middle; free ground ${free}): cast ${cast} (${blocked.map((b) => b.why).join()}), in him ${got}`);
      if (what !== '2.6 off') continue;
      // the same key lets it out, and nothing of it is left on him
      want(arts.cast(art('absorb')) === true, `the ${e.kind}: the same key did not let it out`);
      stepArts(2.5);
      want(arts.lasts().held === null && himself() && onFeet(), `the ${e.kind} let out: ${JSON.stringify(arts.lasts())}, he at ${whereHe()}`);
    }
    told.push(`${e.kind} (${round}/16 round it)`);
  }
  // far from them all (the path's mouth), there is nothing to take in
  man();
  clean();
  put(M.mouth.x, M.mouth.z, M.path.at(-1)[0], M.path.at(-1)[1]);
  stepArts(0.25);
  want(!arts.cast(art('absorb')) && blocked.some((b) => b.why === 'nothing'), `at the path's mouth Absorb is not refused for want of an element (${blocked.map((b) => b.why).join()})`);
  // …and arts.reset() gives one back
  man();
  clean();
  const w = beside(element('water'));
  put(w.x, w.z, element('water').x, element('water').z);
  stepArts(0.25);
  arts.cast(art('absorb'));
  stepArts(1.2);
  const had1 = arts.lasts().held?.kind;
  arts.reset();
  stepArts(0.5);
  want(had1 === 'water' && himself() && onFeet(), `the water in him (${had1}) is not given back by arts.reset(): ${JSON.stringify(arts.lasts())}`);
  offered = () => [];
  clean();
  say(`Absorb (reach ${row.range}) takes each from every spot a man can stand a pace off it, from 2.6 off toward the glade's middle and from the edge of its reach, and not from beyond: ${told.join(', ')}; the same key lets each out; refused at the path's mouth`);
}

// ==================== 8. THE CORONATION ====================
section('the Coronation: its mark, its people, and the eye through every beat (figures.md §6)');
{
  const C = place.ceremony;
  const f = C.facing;
  const ah = { x: Math.sin(f), z: Math.cos(f) }; // down the aisle
  const across = { x: Math.cos(f), z: -Math.sin(f) }; // (coronation.js's: his LEFT; the side -1 eye goes the other way)
  const at = (along, side) => ({ x: C.x + ah.x * along + across.x * side, z: C.z + ah.z * along + across.z * side });
  // the people: the master at the mark, the kneeling man 1.75 down the aisle, the guard in two lines of four
  const people = [['the master', at(0, 0), 0.35], ['the kneeling man', at(1.75, 0), 0.35]];
  for (let i = 0; i < 8; i++) people.push([`guard ${i + 1}`, at(2.9 + Math.floor(i / 2) * 1.55, (i % 2 ? 1 : -1) * 2.05), 0.45]);
  let stood = 0;
  let fall = 0;
  const g0 = terrainHeight(C.x, C.z);
  for (const [who, p, pad] of people) {
    const g = terrainHeight(p.x, p.z);
    const slope = Math.max(...[[0.5, 0], [-0.5, 0], [0, 0.5], [0, -0.5]].map(([dx, dz]) => Math.abs(terrainHeight(p.x + dx, p.z + dz) - g) / 0.5));
    const things = drawn.standing(p.x, p.z, pad, g + 0.15, g + 1.9);
    const ok = !solidAt(solids, p.x, p.z, pad) && !REALM_BOUND.clamp({ x: p.x, z: p.z }) && slope <= 0.35 && !things.length && Math.abs(g - drawn.land(p.x, p.z)) < 0.12;
    want(ok, `${who} at (${f2(p.x)}, ${f2(p.z)}): solid ${solidAt(solids, p.x, p.z, pad)}, off the walkable land ${!!REALM_BOUND.clamp({ x: p.x, z: p.z })}, slope ${f2(slope)}, drawn there: ${[...new Set(things)].join('; ') || 'nothing'}`);
    if (ok && who.startsWith('guard')) stood++;
    fall = Math.max(fall, Math.abs(g - g0));
  }
  want(stood === 8, `${stood}/8 of the guard can stand`);

  // the eye, the REAL camera, through the ceremony's beats (coronation.js; mirrored for the other side), the
  // zoom carried on each glide (glideTo's distance: figures.md §6.2). Its pivot the focus, 1.0 down the aisle on
  // the land (main.js focusOn); every 0.05 s the line from the pivot's head to the eye is asked of everything
  // drawn, and the eye of the land as drawn.
  const BEATS = [
    { at: 0, set: [0.2, 0.2, 8], glide: [-0.12, 0.17, 7, 8] }, // (8 carried as GLUE's coronation.js carries it: setView has just set it)
    { at: 3.6, glide: [-1.15, 0.12, 2.8, 4.4] },
    { at: 14.8, glide: [-1.35, 0.08, 2.4, 3.3] },
    { at: 18.2, glide: [-0.08, 0.24, 3.6, 8] },
  ];
  const END = 22.8;
  const focus = { x: C.x + ah.x, y: 0, z: C.z + ah.z };
  focus.y = insides.groundAt(focus.x, focus.z, focus.y + 1e6);
  function replay(side, from) {
    const S = side === -1 ? 1 : -1; // (the offsets as coronation.js writes them are the side -1 eye's)
    const out = { blocked: 0, by: new Map(), low: Infinity, aside: 0, ahead: [Infinity, -Infinity], samples: 0, came: Math.hypot(from.x - focus.x, from.z - focus.z) };
    const pivot = new THREE.Vector3(from.x, from.y, from.z); // (camera.js eases its pivot so, at 9)
    orbit.update(DT, from);
    let ev = 0;
    const steps = Math.round(END / DT);
    for (let i = 0; i <= steps; i++) {
      const t = i * DT;
      while (ev < BEATS.length && BEATS[ev].at <= t + 1e-9) {
        const b = BEATS[ev++];
        if (b.set) orbit.setView(f + S * b.set[0], b.set[1], b.set[2]);
        if (b.glide) orbit.glideTo(f + S * b.glide[0], b.glide[1], b.glide[2], b.glide[3]);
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
      out.low = Math.min(out.low, E.y - drawn.land(E.x, E.z), E.y - surfaceHeight(E.x, E.z));
      const rel = { x: E.x - C.x, z: E.z - C.z };
      out.aside = Math.max(out.aside, Math.abs(rel.x * across.x + rel.z * across.z));
      const along = rel.x * ah.x + rel.z * ah.z;
      out.ahead = [Math.min(out.ahead[0], along), Math.max(out.ahead[1], along)];
      out.samples++;
    }
    return out;
  }
  const tell = (r) => `${r.blocked} of ${r.samples} looks blocked${r.by.size ? ` (${[...r.by].map(([n, k]) => `${n} ×${k}`).join('; ')})` : ''}, the eye ${f2(r.low)} over the land at the least, out to ${f2(r.aside)} aside, ${f2(r.ahead[0])}…${f2(r.ahead[1])} down the aisle`;
  // cut to it under the fade (the pivot set at the focus) — and eased in from where he stood before the master
  orbit.snap();
  const mine = replay(C.side, focus);
  const talk = beforeOf(place.post, 1.5);
  orbit.snap();
  const eased = replay(C.side, { x: talk.x, y: terrainHeight(talk.x, talk.z), z: talk.z });
  orbit.snap();
  const other = replay(-C.side, focus);
  want(mine.blocked === 0 && mine.low > 0.1, `the Coronation's eye on its own side (${C.side}): ${tell(mine)}`);
  want(eased.blocked === 0 && eased.low > 0.1, `the Coronation's eye eased in from before the master: ${tell(eased)}`);
  say(`the people: ${stood}/8 of the guard, the master and the kneeling man on clear, level, walkable ground (the aisle falls ${f2(fall)} at the most)`);
  say(`the eye on its side (${C.side}), cut in: ${tell(mine)}`);
  say(`the eye on its side, its pivot eased in ${f2(eased.came)} from before the master: ${tell(eased)}`);
  say(`(the other side, ${-C.side}, for the record: ${tell(other)})`);
}

// ==================== 9. update(): the fire, the glow, far and near ====================
section('update()');
{
  const glow = place.group.getObjectByName('grove-glow');
  const halo = glow.children.find((o) => o.isSprite);
  const fire = place.grove.fire;
  const man = (x, z) => ({ pos: { x, y: terrainHeight(x, z), z } });
  const run = (who, seconds) => {
    for (let i = 0; i < Math.round(seconds / DT); i++) place.update(DT, who);
  };
  daylight.night = 0;
  puffs = [];
  run(man(fire.x + 44, fire.z), 2);
  const nearPuffs = puffs.length;
  // ...puffed over the fire's logs, as drawn (a hand and a half over the ash)
  const atFire = puffs.every(([x, y, z]) => Math.hypot(x - fire.x, z - fire.z) < 0.15 && Math.abs(y - fire.y) < 1e-6) && Math.abs(fire.y - terrainHeight(fire.x, fire.z) - 0.3) < 1e-6;
  puffs = [];
  run(man(fire.x + 46, fire.z), 2);
  want(nearPuffs >= 19 && atFire && puffs.length === 0, `the fire's flame: ${nearPuffs} puffs in 2 s for a man 44 off (at the fire: ${atFire}), ${puffs.length} for one 46 off`);
  want(!glow.visible, 'the fire glows by day');
  daylight.night = 1;
  run(man(fire.x + 30, fire.z), 0.2);
  want(glow.visible && place.group.visible, 'the fire does not glow after dark');
  const lit = halo.material.opacity;
  daylight.night = 0.2;
  run(man(fire.x + 30, fire.z), 0.2);
  want(!glow.visible, 'the fire still glows in the day’s last light (night 0.2)');
  daylight.night = 0;
  // the grove put away beyond 170 of its middle, and back within it
  run(man(Y.x + 171, Y.z), 0.1);
  const far = place.group.visible;
  run(man(Y.x + 169, Y.z), 0.1);
  want(!far && place.group.visible, `the grove beyond 170: shown ${far}; back within it: shown ${place.group.visible}`);
  // the three figures (each a mesh of its own) put away beyond 75 — past the path's mouth, from which the
  // grove is seen at the end of the path — the rest of the grove kept
  const shown = () => place.targets.every((t) => t.pivot.visible);
  const gone = () => place.targets.every((t) => !t.pivot.visible);
  run(man(M.mouth.x, M.mouth.z), 0.1);
  const atMouth = shown();
  run(man(Y.x + 76, Y.z), 0.1);
  const past = gone() && place.group.visible;
  run(man(Y.x + 74, Y.z), 0.1);
  want(atMouth && past && shown(), `the figures: shown from the path's mouth ${atMouth}; put away 76 off, the grove kept ${past}; back 74 off ${shown()}`);
  // the player himself, or anything with pos — or a bare position (swing.js's rule) — and nothing at all
  place.update(DT, { x: Y.x + 171, y: 0, z: Y.z });
  const bareFar = place.group.visible;
  place.update(DT, undefined);
  want(!bareFar && !place.group.visible, 'update() does not take a bare position, or something changed for no one');
  place.update(DT, man(Y.x, Y.z));
  say(`flame puffed ${nearPuffs}× in 2 s within 45, never beyond; glow after dark only (halo ${f2(lit)}); the figures put away beyond 75 (shown from the path's mouth, ${f2(Math.hypot(M.mouth.x - Y.x, M.mouth.z - Y.z))} off), the whole grove beyond 170`);
}

// ==================== 10. THE BUDGET ====================
section('the budget (a place: ≤ 6,000 triangles and ≤ 12 draw calls in view; less far off)');
const budget = {};
{
  const count = () => {
    let tris = 0;
    let calls = 0;
    let shadow = 0;
    place.group.traverse((o) => {
      if (!(o.isMesh || o.isSprite)) return;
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
  budget.dayNear = at(Y.x, Y.z, 0);
  budget.nightNear = at(Y.x, Y.z, 1);
  budget.dayMouth = at(M.mouth.x, M.mouth.z, 0);
  budget.dayAway = at(Y.x + 100, Y.z, 0);
  budget.nightAway = at(Y.x + 100, Y.z, 1);
  budget.nightFar = at(Y.x + 171, Y.z, 1);
  daylight.night = 0;
  place.update(DT, { pos: { x: Y.x, y: 0, z: Y.z } });
  for (const [k, b] of Object.entries(budget)) say(`  ${k.padEnd(9)} ${String(b.tris).padStart(6)} triangles, ${b.calls} draw calls (+${b.shadow} in the shadow pass)`);
  want(budget.dayNear.tris <= 6000 && budget.nightNear.tris <= 6000, `the grove is ${budget.nightNear.tris} triangles (6,000 allowed)`);
  want(budget.dayNear.calls <= 12 && budget.nightNear.calls <= 12, `the grove is ${budget.nightNear.calls} draw calls (12 allowed)`);
  want(budget.dayNear.calls === 5 && budget.dayNear.shadow === 4 && budget.nightNear.calls === 7, `near, the grove draws ${budget.dayNear.calls} things by day (+${budget.dayNear.shadow} in the shadow pass) and ${budget.nightNear.calls} at night (two fixed meshes, one of them throwing a shadow, the three figures, and the fire's embers and halo after dark)`);
  want(budget.dayAway.calls === 2 && budget.nightAway.calls === 4, `100 off, the grove draws ${budget.dayAway.calls} things by day and ${budget.nightAway.calls} at night (its fixed parts, and the fire's glow after dark)`);
  want(budget.nightFar.calls === 0, `the grove still draws ${budget.nightFar.calls} things beyond 170`);
}

// ==================== the verdict ====================
if (faults.length) {
  console.log(`\n${faults.length} FAULT${faults.length > 1 ? 'S' : ''}:`);
  for (const f of faults) console.log(`  ✗ ${f}`);
  process.exit(1);
}
console.log('\nall good');
process.exit(0);
