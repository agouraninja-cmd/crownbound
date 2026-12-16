// Sir Warin's training yard in the Brackenwood, proved in plain node (a dev tool, not the game):
//   node scripts/bench/yard.node.mjs
// THE FOUR MASTERS move v5's yard (src/scene/trainingYard.js, unchanged inside) out of the meadow into a glade
// in the wood south of the village, turned so its open side looks down the glade at the end of its path
// (src/scene/masters/yard.js, LAYOUT.masters.warin). The whole village world is built for real (buildWorld),
// the masters' insides and the one room light made as main.js makes them, and the yard built as the glue will
// build it (DESIGN §6); then:
//   · THE PLACE — every field DESIGN §6 asks for, no light added, nothing added to the insides (it is outdoors
//     and on one level), its colliders on the END of the world's list (the world's own untouched);
//   · THE TURN — every pivot drawn where its target says, every target's y the land under it, every collider
//     on something drawn (a turn the wrong way, or a point left unturned, stands it in empty turf), the whole
//     yard inside its glade, its open side looking at the path's end, each facing turned with it (the knight
//     looks out of the open side, a man at the bench has the bench before him, the tent's door spot looks into
//     the tent), and a struck pell tipped AWAY from the blow (the game tips a pivot about the world's axes:
//     one left in the turned group would tip sideways);
//   · THE WALK — the real createPlayer, held by REALM_BOUND and stood on the village's ground (insides), walked
//     in from the path's mouth to the yard, before the knight, to the bench, before every target, to the
//     Coronation's mark and back out: every leg arrives, his feet on the land, never inside a collider; the
//     glade holds him (a walk out into the wood stops at its edge), and so do the rails;
//   · THE EYE — the real createOrbitCamera, wired as main.js wires the village, following him on the walk and
//     swung all round at points over the glade and the path, at every pitch and length: never under the
//     drawn land, never crowded (the yard has no wall and no door to be crowded against);
//   · THE ARTS — every art of the five paths (five since The Five Virtues, 2026-12-14) cast at a pell and at
//     the butt (src/combat/arts.js, the targets with their y), each doing what its own row says it does to a
//     thing with no mind that fights no one: it strikes; or it is refused (the dragic's arts that want a mind to
//     look at; Absorb with nothing in reach — and beside a trunk of the wood it takes the wood in); or it is cast
//     and strikes nothing, its own effect there (a ward, what waits for a foe, the Hush, False Selves, the Aura
//     Blast, another shape, a mending, a grove); the Shadow Step sets him down the way he looks at the farthest
//     spot a man may stand under the sky; Flight lifts him, and its key or its time sets him down where he rose.
//     Whatever the art, no bolt is left hanging, he is left on his feet (in the yard, but for the Shadow Step),
//     and after a reset nothing of it is left; bolts loosed out of the yard over its rails end too; a Flash
//     Step, a Lunge and a Storm Step at every fenced side, at 144, 60, 30 and 20 frames a second, never carry
//     him out through a rail — and a Shadow Step there, which no rail holds, comes down as its rule says;
//   · THE CORONATION — its mark (the site plan's, ceremony) planned as figures.md §6 plans it: the kneeling
//     man and the eight of the guard on clear, walkable, level ground with nothing drawn standing there, and
//     the eye's whole path through the ceremony's beats (the REAL camera, the zoom carried on each glide —
//     camera.js glideTo's distance) clear of every drawn thing on the mark's side, the land under it all;
//   · update() — the cresset's flame puffed only for a man within 45 of it, its glow only after dark, the
//     pells and the butt put away beyond 75 (but seen from the path's mouth), the whole yard beyond 170, and
//     each back within;
//   · THE BUDGET — its triangles and draw calls (and the shadow pass's), by day and night, near and far.
// Exits 1 on any fault. Run it after touching src/scene/masters/yard.js, trainingYard.js, the site plan
// (LAYOUT.masters.warin) or the land about it (terrain.js, realm.js, scatter.js, masterwoods.js).
import './ascent-dom.mjs';
import { readFileSync } from 'node:fs';
globalThis.HTMLInputElement ??= class {}; // (camera.js asks whether a key went to a text box)
globalThis.HTMLTextAreaElement ??= class {};
const THREE = await import('three');
const { buildWorld } = await import('../../src/scene/world.js');
const { terrainHeight, landHeight, surfaceHeight } = await import('../../src/scene/terrain.js');
const { LAYOUT } = await import('../../src/scene/layout.js');
const { REALM_BOUND, regionAt, masterGap, walkGap, underGap } = await import('../../src/scene/realm.js');
const { createInsides } = await import('../../src/scene/insides.js');
const { createRoomLight } = await import('../../src/scene/interior.js');
const { daylight } = await import('../../src/scene/daylight.js');
const S = await import('../../src/state/state.js');
const P = await import('../../src/state/paths.js');
const { createPlayer } = await import('../../src/player/player.js');
const { createOrbitCamera } = await import('../../src/player/camera.js');
const { createArtFx } = await import('../../src/combat/artFx.js');
const { createArts } = await import('../../src/combat/arts.js');
const { solidAt } = await import('../../src/combat/bump.js');
const { buildYard } = await import('../../src/scene/masters/yard.js');
const { buildTrainingYard } = await import('../../src/scene/trainingYard.js');
const { SAVE_KEY } = await import('../../src/proving/proving.js');
const { CONFIG } = await import('../../src/state/config.js');

// one stream of chance for the whole run, the same every run (a Starfall's stars come down where Math.random puts
// them: a check that passed must pass again)
let chance = 20261207;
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
const M = LAYOUT.masters.warin;
const Y = M.yard;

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

// ---------- the yard, built as the glue will build it (DESIGN §6) ----------
let puffs = []; // every flame the cresset asked for: [x, y, z]
const fxSeen = Object.create(fx);
fxSeen.flame = (x, y, z, ...rest) => {
  puffs.push([x, y, z]);
  return fx.flame(x, y, z, ...rest);
};
const heard = [];
const place = buildYard({ scene, colliders: world.colliders, insides, terrainHeight, landHeight, surfaceHeight, sound: (...a) => heard.push(a), fx: fxSeen, seed: 7 });
const own = world.colliders.slice(had.colliders);
say(`the world built in ${((Date.now() - t0) / 1000).toFixed(1)} s; the yard at (${f2(Y.x)}, ${f2(Y.z)}) turned ${Y.turn}: ${own.length} colliders, ${place.targets.length} targets`);

// the yard's own frame (as yard.js has it: layout.js houseToWorld, rotation.y = turn)
const COS = Math.cos(Y.turn);
const SIN = Math.sin(Y.turn);
const toWorld = (lx, lz) => ({ x: Y.x + lx * COS + lz * SIN, z: Y.z - lx * SIN + lz * COS });
const toLocal = (x, z) => {
  const dx = x - Y.x;
  const dz = z - Y.z;
  return { x: dx * COS - dz * SIN, z: dx * SIN + dz * COS };
};
const ahead = (f) => ({ x: Math.sin(f), z: Math.cos(f) });
const angleTo = (a, b) => Math.abs(Math.atan2(Math.sin(a - b), Math.cos(a - b)));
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
// masters' own), the yard — every mesh the sun lights (the sky, the stars and the glows are unlit; sprites and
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
section('the PLACE (DESIGN §6)');
{
  const missing = ['id', 'group', 'post', 'bench', 'targets', 'ceremony', 'spots', 'within', 'update'].filter((k) => place[k] === undefined);
  want(!missing.length, `the PLACE has no ${missing.join(', ')}`);
  want(place.id === 'yard', `its id is ${place.id}`);
  want(place.group?.parent === scene, 'its group is not in the scene (DESIGN §6: its root, already added)');
  want(countLights() === lightsBefore, `it added ${countLights() - lightsBefore} light(s): a place adds none (DESIGN §6)`);
  const num = (o, keys) => keys.every((k) => Number.isFinite(o?.[k]));
  want(num(place.post, ['x', 'y', 'z', 'facing']), `the post is ${JSON.stringify(place.post)}`);
  want(num(place.bench, ['x', 'y', 'z', 'facing', 'radius']), `the bench is ${JSON.stringify(place.bench)}`);
  want(num(place.ceremony, ['x', 'z', 'facing']) && (place.ceremony.side === -1 || place.ceremony.side === 1), `the ceremony is ${JSON.stringify(place.ceremony)}`);
  want(Array.isArray(place.spots) && place.spots.length === 0, `the yard stands open: it offers no spot of its own (${JSON.stringify(place.spots)})`);
  want(typeof place.within === 'function' && typeof place.update === 'function', 'within and update are not functions');
  const kinds = place.targets.map((t) => t.kind).join(',');
  want(kinds === 'pell,pell,pell,butt', `the targets are ${kinds}, not the three pells and the butt`);
  for (const t of place.targets) {
    want(num(t, ['x', 'y', 'z', 'r', 'top']) && t.r > 0 && t.top > 1 && t.pivot?.isObject3D, `a target is ${JSON.stringify({ ...t, pivot: !!t.pivot })}`);
  }
  // nothing added to the insides: no floor, room or guard box (it is outdoors, and on one level)
  want(insides.rooms.length === had.rooms && insides.boxes.length === had.boxes && insides.surfaces.length === had.surfaces, 'the yard added a room, a guard box or a floor to the insides');
  // its colliders on the END of the world's list: the world's own still there, in their order, untouched
  want(worldColliders.every((c, i) => world.colliders[i] === c), 'the world’s own colliders were moved, or something was put before them');
  want(own.length === 110 && own.every((c) => Number.isFinite(c.x) && Number.isFinite(c.z) && c.r > 0 && c.y0 === undefined), `the yard’s colliders: ${own.length} (v5's yard has 110 circles, ground to sky)`);
  say(`post (${f2(place.post.x)}, ${f2(place.post.z)}) facing ${f2(place.post.facing)}; bench (${f2(place.bench.x)}, ${f2(place.bench.z)}) facing ${f2(place.bench.facing)}; ceremony (${f2(place.ceremony.x)}, ${f2(place.ceremony.z)}) facing ${f2(place.ceremony.facing)} side ${place.ceremony.side}`);
}

// ==================== 2. THE TURN ====================
section('the turn');
const yardTris = worldTriangles(place.group, { visibleOnly: false });
{
  // every pivot is drawn where its target stands, and every target's y is the land there
  for (const t of place.targets) {
    const w = t.pivot.getWorldPosition(new THREE.Vector3());
    want(Math.hypot(w.x - t.x, w.z - t.z) < 1e-6 && Math.abs(w.y - t.y) < 1e-9, `the ${t.kind} at (${f2(t.x)}, ${f2(t.y)}, ${f2(t.z)}) is drawn at (${f2(w.x)}, ${f2(w.y)}, ${f2(w.z)})`);
    want(Math.abs(t.y - terrainHeight(t.x, t.z)) < 1e-9, `the ${t.kind}'s y ${f2(t.y)} is not the land under it (${f2(terrainHeight(t.x, t.z))})`);
  }
  for (const [what, p] of [['post', place.post], ['bench', place.bench], ['ceremony', place.ceremony]]) {
    want(Math.abs(p.y - terrainHeight(p.x, p.z)) < 1e-9, `the ${what}'s y ${f2(p.y)} is not the land there`);
  }

  // every collider stands on something drawn: some triangle of the yard comes within its circle (in plan), at a
  // height a man could walk into. A turn the wrong way, or a collider left in the yard's own frame, would stand
  // most of them in bare turf.
  let bare = 0;
  const bareAt = [];
  for (const c of own) {
    const g = terrainHeight(c.x, c.z);
    let found = false;
    for (let i = 0; i < yardTris.length && !found; i += 9) {
      const top = Math.max(yardTris[i + 1], yardTris[i + 4], yardTris[i + 7]);
      const low = Math.min(yardTris[i + 1], yardTris[i + 4], yardTris[i + 7]);
      if (top < g - 0.1 || low > g + 2.5) continue;
      if (near2D(c.x, c.z, c.r, yardTris[i], yardTris[i + 2], yardTris[i + 3], yardTris[i + 5], yardTris[i + 6], yardTris[i + 8])) found = true;
    }
    if (!found) {
      bare++;
      bareAt.push(`(${f2(c.x)}, ${f2(c.z)}) r ${c.r}`);
    }
  }
  want(bare === 0, `${bare} of ${own.length} colliders stand on nothing drawn: ${bareAt.slice(0, 4).join(', ')}`);

  // drawn as v5 drew it, turned: every point of every mesh of it, carried back through the turn into the yard's
  // own frame, is a point of v5's yard built in that frame on the same ground (its own seed: post for post) —
  // the pells and the butt too, each about its own pivot (a pivot out of the turned group with no turn inside it
  // would stand its post, and the butt's face, square to the map)
  {
    const reference = buildTrainingYard({ x: 0, z: 0, halfX: Y.halfX, halfZ: Y.halfZ, terrainHeight: (lx, lz) => terrainHeight(toWorld(lx, lz).x, toWorld(lx, lz).z), seed: 4117 });
    const points = (root, back) => {
      root.updateMatrixWorld(true);
      const out = [];
      const v = new THREE.Vector3();
      root.traverse((o) => {
        if (!o.isMesh || o.isSprite) return;
        const pos = o.geometry.attributes.position;
        for (let i = 0; i < pos.count; i++) {
          v.fromBufferAttribute(pos, i).applyMatrix4(o.matrixWorld);
          const l = back(v.x, v.z);
          out.push(`${l.x.toFixed(3)} ${v.y.toFixed(3)} ${l.z.toFixed(3)}`);
        }
      });
      return out.sort();
    };
    const ours = points(place.group, toLocal);
    const v5 = points(reference.group, (x, z) => ({ x, z }));
    let differ = ours.length === v5.length ? 0 : Infinity;
    for (let i = 0; i < ours.length && differ < Infinity; i++) if (ours[i] !== v5[i]) differ++;
    want(differ === 0, `the yard is not v5's yard turned: ${differ === Infinity ? `${ours.length} points against v5's ${v5.length}` : `${differ} of ${ours.length} points stand elsewhere`}`);
    say(`every one of its ${ours.length} drawn points, carried back through the turn, is v5's own`);
  }

  // the whole yard inside its glade: every collider, and every drawn point of it
  let worst = Infinity;
  for (const c of own) worst = Math.min(worst, inGlade(c.x, c.z) - c.r);
  let drawnWorst = Infinity;
  for (let i = 0; i < yardTris.length; i += 3) drawnWorst = Math.min(drawnWorst, inGlade(yardTris[i], yardTris[i + 2]));
  want(worst > 0.5 && drawnWorst > 0.3, `the yard reaches the glade's edge: colliders ${f2(worst)} inside it, drawn things ${f2(drawnWorst)}`);

  // its open side (its own -x) looks at the end of the path, down the glade
  const end = M.path.at(-1);
  const e = toLocal(end[0], end[1]);
  want(e.x < -Y.halfX && Math.abs(e.z) < 1.0, `the path's end lies at (${f2(e.x)}, ${f2(e.z)}) in the yard's frame: not straight out from its open side`);
  // the open side is open: nothing of the yard stands across it (no collider between its two corners)
  const across = own.filter((c) => {
    const l = toLocal(c.x, c.z);
    return Math.abs(l.x + Y.halfX) < c.r + 0.35 && Math.abs(l.z) < Y.halfZ - 0.6;
  });
  want(!across.length, `${across.length} colliders stand across the yard's open side`);

  // the facings, turned with it
  const post = place.post;
  const out = ahead(post.facing);
  // the knight looks out through the open side: along his facing he meets the line of the open side within it
  const lp = toLocal(post.x, post.z);
  const lo = { x: out.x * COS - out.z * SIN, z: out.x * SIN + out.z * COS }; // his facing, in the yard's frame
  const k = (-Y.halfX - lp.x) / lo.x;
  const zAt = lp.z + lo.z * k;
  want(lo.x < 0 && Math.abs(zAt) < Y.halfZ - 1, `the knight does not look out through the open side (he meets its line at ${f2(zAt)}, facing ${f2(post.facing)})`);
  // a man at the bench has it before him: 0.66 ahead of him is the bench's middle (a collider of it)
  const b = place.bench;
  const bf = ahead(b.facing);
  const before = { x: b.x + bf.x * 0.66, z: b.z + bf.z * 0.66 };
  const behind = { x: b.x - bf.x * 0.66, z: b.z - bf.z * 0.66 };
  want(solidAt(own, before.x, before.z, 0) && !solidAt(own, behind.x, behind.z, 0) && !solidAt(own, b.x, b.z, 0.3), `the bench is not before a man stood at its spot facing ${f2(b.facing)}`);
  // the tent's door spot looks into the tent
  const T = place.yard.tent;
  want(angleTo(T.door.facing, Math.atan2(T.x - T.door.x, T.z - T.door.z)) < 0.05, `the tent's door spot faces ${f2(T.door.facing)}, not the tent`);

  // a struck pell tips AWAY from the blow (trainer.js's spring: velX += dz/d·k, velZ -= dx/d·k, about the
  // world's x and z): its head goes the way the blow went
  for (const t of place.targets) {
    const pivot = t.pivot;
    const head = () => {
      pivot.updateMatrixWorld(true);
      const box = new THREE.Box3().setFromObject(pivot);
      return { x: (box.min.x + box.max.x) / 2, z: (box.min.z + box.max.z) / 2 };
    };
    const rest = head();
    for (const a of [0, 1.3, 2.6, 3.9, 5.2]) {
      const from = { x: t.x - Math.sin(a) * 2, z: t.z - Math.cos(a) * 2 }; // struck from here, toward the target
      const dx = t.x - from.x;
      const dz = t.z - from.z;
      const d = Math.hypot(dx, dz);
      pivot.rotation.x = (dz / d) * 0.25;
      pivot.rotation.z = -(dx / d) * 0.25;
      const tipped = head();
      const moved = { x: tipped.x - rest.x, z: tipped.z - rest.z };
      const along = (moved.x * dx + moved.z * dz) / d;
      const sideways = Math.abs((moved.x * dz - moved.z * dx) / d);
      want(along > 0.1 && sideways < along * 0.25, `a ${t.kind} struck from (${f2(from.x)}, ${f2(from.z)}) tipped ${f2(along)} away from the blow and ${f2(sideways)} aside`);
    }
    pivot.rotation.set(0, 0, 0);
    pivot.updateMatrixWorld(true);
  }

  // within(): the yard's rect turned, and a little over
  const inside = (lx, lz, pad) => {
    const w = toWorld(lx, lz);
    return place.within(w.x, w.z, terrainHeight(w.x, w.z), pad);
  };
  const cases = [
    [0, 0, undefined, true],
    [-Y.halfX - 1.4, 0, undefined, true],
    [-Y.halfX - 1.6, 0, undefined, false],
    [0, Y.halfZ + 1.4, undefined, true],
    [0, -Y.halfZ - 1.6, undefined, false],
    [Y.halfX + 0.4, 0, 0.5, true],
    [Y.halfX + 0.6, 0, 0.5, false],
  ];
  for (const [lx, lz, pad, expected] of cases) want(inside(lx, lz, pad) === expected, `within() at (${lx}, ${lz}) of the yard's frame, pad ${pad ?? 'left out'}: ${!expected}`);
  want(!place.within(end[0], end[1]) && place.within(post.x, post.z), 'within(): the knight is not within, or the path’s end is');
  say(`pivots, ys, ${own.length} colliders on drawn things, all inside the glade (${f2(worst)} in); the open side on the path's end (${f2(e.z)} off its middle); facings turned; pells tip away from a blow`);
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
// Sir Warin at his post: the glue stands him there with a collider on him (trainer.js's, r 0.3)
const knight = { x: place.post.x, z: place.post.z, r: 0.3 };
const solids = [...world.colliders, knight];
const canvas = { addEventListener() {}, removeEventListener() {}, requestPointerLock: () => Promise.resolve() };
const villageRooms = lifted(piece(MAIN, 'const villageRooms = (x, y, z) => {'), { world, insides }, 'villageRooms');
// (its ground, its rooms, its guard: homeSight is among the lines lifted)
const wireEye = (orbitCam) =>
  lifted(lines(MAIN, 'const villageRooms = (x, y, z) => {', 'orbitCam.setGround(', 'orbitCam.setGuard(homeSight);'), { orbitCam, insides, villageRooms, world });
const cam = new THREE.PerspectiveCamera(60, 16 / 9, 0.1, 1000);
const orbit = createOrbitCamera(cam, canvas, () => false);
wireEye(orbit);

// everything drawn about the glade and its path (the land, the wood, the yard), and the land as drawn
const ALONG = { x: (M.mouth.x + G.x) / 2, z: (M.mouth.z + G.z) / 2 };
const drawn = drawnAbout(ALONG.x, ALONG.z, Math.hypot(M.mouth.x - G.x, M.mouth.z - G.z) / 2 + 40);
{
  // the instrument first: it sees the pavilion, the land and a trunk of the wood when a line goes through them,
  // and nothing on a line through the open air of the glade
  const T0 = place.yard.tent;
  const through = (a, b) => drawn.hit(a, b)?.name ?? null;
  const g = (x, z, up) => ({ x, y: terrainHeight(x, z) + up, z });
  const trunk = world.masterwoods.trees.find((t) => Math.hypot(t.x - G.x, t.z - G.z) < 40 && world.masterwoods.colliders.some((c) => Math.hypot(c.x - t.x, c.z - t.z) < 0.01));
  const tent = through(g(T0.x - 3, T0.z, 1.2), g(T0.x + 3, T0.z, 1.2));
  const land = through(g(G.x, G.z, 1), g(G.x + 1, G.z, -1));
  const tree = trunk ? through(g(trunk.x - 2, trunk.z, 1), g(trunk.x + 2, trunk.z, 1)) : null;
  const air = through(g(place.ceremony.x, place.ceremony.z, 1.4), g(place.ceremony.x + 5 * Math.sin(1.26), place.ceremony.z + 5 * Math.cos(1.26), 3));
  want(/masters-yard/.test(tent ?? '') && /^terrain/.test(land ?? '') && /masterwoods/.test(tree ?? '') && air === null, `the line test is blind: through the pavilion ${tent}, into the land ${land}, through a trunk ${tree}, through open air ${air}`);
  say(`${drawn.count} drawn triangles about the glade and its path (a line through the pavilion meets ${tent?.split(' < ')[0]}, into the land ${land}, through a trunk ${tree?.split(' < ')[0]}; through the glade's air nothing)`);
}

// the eye, wherever it is: above the land as drawn (the camera floors it on the WALKED land: the two must agree
// here), never crowded (nothing here to be crowded against), in no room
const eye = { low: Infinity, lowAt: null, crowded: 0, indoors: 0, tent: 0, tentAt: new Set(), seen: 0 };
const T = place.yard.tent;
function lookAtEye(where) {
  const e = cam.position;
  const over = Math.min(e.y - drawn.land(e.x, e.z), e.y - surfaceHeight(e.x, e.z));
  if (over < eye.low) {
    eye.low = over;
    eye.lowAt = `${where}: eye (${f2(e.x)}, ${f2(e.y)}, ${f2(e.z)})`;
  }
  if (orbit.crowded()) eye.crowded++;
  if (orbit.indoors() > 0.01) eye.indoors++;
  if (Math.hypot(e.x - T.x, e.z - T.z) < T.r && e.y < T.y + 2.6) {
    eye.tent++; // (in the pavilion: told, not a fault)
    eye.tentAt.add(where.split(',')[0]);
  }
  eye.seen++;
}

// ==================== 3. THE WALK ====================
section('the walk: in from the path’s mouth, about the yard, and out');
const L = (lx, lz) => toWorld(lx, lz);
const beforeOf = (p, d) => ({ x: p.x + Math.sin(p.facing) * d, z: p.z + Math.cos(p.facing) * d });
const clearance = (x, z) => {
  let least = Infinity;
  for (const c of solids) {
    if (c.r === undefined) continue; // (the village's boxes: far off)
    const g = Math.hypot(x - c.x, z - c.z) - c.r - RADIUS;
    if (g < least) least = g;
  }
  return least;
};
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
    ['down the glade to the Coronation’s mark', [{ x: C.x, z: C.z }], 12],
    ['in through the open side, before the knight', [L(-3, 0.6), beforeOf(place.post, 1.5)], 12],
    ['to the bench', [L(-0.6, 3.6), { x: place.bench.x, z: place.bench.z }], 12],
    ['before the third pell', [L(-0.6, 3.6), L(1.3, 3)], 12],
    ['before the second pell', [L(1.3, 0)], 8],
    ['before the first pell', [L(1.3, -3)], 8],
    ['before the butt', [L(-0.8, -5.1)], 8],
    ['back out to the mark', [L(-3, -1), { x: C.x, z: C.z }], 12],
    ['out along the path to its mouth', [end, ...M.path.slice(0, -1).reverse().map(([x, z]) => ({ x, z }))], 30],
  ];
  player.respawn(M.mouth.x, M.mouth.z);
  orbit.setView(Math.atan2(M.mouth.x - end.x, M.mouth.z - end.z), 0.35, 7); // (behind him as he sets off)
  orbit.snap();
  let worst = Infinity;
  let feet = 0;
  let off = 0;
  let frames = 0;
  for (const [what, points, seconds] of legs) {
    const w = walk(points, seconds, what);
    const last = points.at(-1);
    const there = Math.hypot(player.pos.x - last.x, player.pos.z - last.z);
    want(w.arrived && there < 0.3, `he did not get ${what}: stopped at (${f2(player.pos.x)}, ${f2(player.pos.z)}), ${f2(there)} short`);
    worst = Math.min(worst, w.tight);
    feet = Math.max(feet, w.feet);
    off += w.off;
    frames += w.frames;
  }
  want(worst > -0.02, `on the walk he stood ${f2(-worst)} inside something solid`);
  want(feet < 0.12, `on the walk his feet were ${f2(feet)} off the land as drawn`);
  want(off === 0, `on the walk he was ${off} frames off the walkable land`);
  say(`${legs.length} legs walked (${(frames * DT).toFixed(1)} s): every one arrived; never nearer anything solid than ${f2(worst)} beyond his girth; feet within ${f2(feet)} of the land as drawn`);

  // the glade is open: nothing drawn stands on it but the yard — no trunk, bush or fern of the wood (tall grass
  // grows at its margin, and the eye looks over that); every pace of it looked at, 2 in from its edge
  let crowded = 0;
  const where = new Set();
  for (let u = -G.hx + 2; u <= G.hx - 2; u += 1)
    for (let v = -G.hz + 2; v <= G.hz - 2; v += 1) {
      const x = G.x + u * Math.cos(G.yaw) + v * Math.sin(G.yaw);
      const z = G.z - u * Math.sin(G.yaw) + v * Math.cos(G.yaw);
      const l = toLocal(x, z);
      if (Math.abs(l.x) < Y.halfX + 0.5 && Math.abs(l.z) < Y.halfZ + 0.5) continue; // (the yard's own ground)
      const g = terrainHeight(x, z);
      const there = drawn.standing(x, z, 0.5, g + 0.3, g + 3).filter((n) => !/masters-yard|-grass/.test(n));
      if (there.length) {
        crowded++;
        where.add(`(${f2(x)}, ${f2(z)}) ${there[0].split(' < ')[0]}`);
      }
    }
  want(crowded === 0, `${crowded} spots of the glade have something of the wood standing on them: ${[...where].slice(0, 4).join('; ')}`);

  // the glade holds him: a walk out into the wood from its middle stops at its edge (or at a trunk before it)
  const gladeTo = (u, v) => ({ x: G.x + u * Math.cos(G.yaw) + v * Math.sin(G.yaw), z: G.z - u * Math.sin(G.yaw) + v * Math.cos(G.yaw) });
  const outs = [
    ['out of its left side', gladeTo(-G.hx - 10, 4)],
    ['out of its right side', gladeTo(G.hx + 10, 4)],
    ['out of its back, beside the yard', gladeTo(G.hx - 1.5, -G.hz - 10)],
    ['out of its front, beside the path', gladeTo(G.hx * 0.6, G.hz + 10)],
  ];
  for (const [what, to] of outs) {
    player.respawn(G.x + (to.x - G.x) * 0.02, G.z + (to.z - G.z) * 0.02);
    walk([to], 10, what);
    const inside = inGlade(player.pos.x, player.pos.z);
    want(inside > -0.05 && Math.hypot(player.pos.x - to.x, player.pos.z - to.z) > 5, `a walk ${what} of the glade went ${f2(-inside)} beyond its edge, to (${f2(player.pos.x)}, ${f2(player.pos.z)})`);
  }
  // ...and so do the rails: a walk at each fenced side from inside ends inside
  const rails = [
    ['through the back rail', L(1.0, -5), L(10, -5)],
    ['through the rail on its -z side', L(0.6, -3.2), L(0.6, -14)],
    ['through the rail on its +z side', L(-2.5, 3.5), L(-2.5, 14)],
  ];
  for (const [what, from, to] of rails) {
    player.respawn(from.x, from.z);
    walk([to], 6, what);
    const l = toLocal(player.pos.x, player.pos.z);
    want(Math.abs(l.x) < Y.halfX && Math.abs(l.z) < Y.halfZ, `a walk ${what} went out of the yard, to (${f2(l.x)}, ${f2(l.z)}) in its frame`);
  }
  say(`the glade open (nothing of the wood standing on it); its edge held him (${outs.length} walks out into the wood); the rails held him (${rails.length} walks at them)`);
}

// ==================== 4. THE EYE ====================
section('the eye: following him, and swung all round over the glade and the path');
{
  const spots = [
    ['the path’s mouth', M.mouth],
    ['the path’s middle', { x: (M.path[0][0] + M.path.at(-1)[0]) / 2, z: (M.path[0][1] + M.path.at(-1)[1]) / 2 }],
    ['the path’s end', { x: M.path.at(-1)[0], z: M.path.at(-1)[1] }],
    ['the Coronation’s mark', place.ceremony],
    ['the yard’s middle', L(0, 0)],
    ['before the knight', beforeOf(place.post, 1.5)],
    ['the bench', place.bench],
    ['by the butt and the rack', L(-2.2, -6)],
    ['behind the yard’s back rail', L(Y.halfX + 1.2, 0)],
    ['a corner of the glade', { x: G.x + (G.hx - 1) * Math.cos(G.yaw) + (G.hz - 1) * Math.sin(G.yaw), z: G.z - (G.hx - 1) * Math.sin(G.yaw) + (G.hz - 1) * Math.cos(G.yaw) }],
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
  say(`${eye.seen} looks (${views} of them swung all round ${spots.length} spots): the eye never nearer the land as drawn than ${f2(eye.low)}, never crowded, never in a room; in the pavilion ${eye.tent} times (${[...eye.tentAt].join('; ')}: camera.js has no guard for it, nor had v5's yard — told, not a fault)`);
}

// ---------- a man trained in every art, for the arts and the carries ----------
S.loadState();
const blank = JSON.parse(S.exportSave({ vow: true }));
const ALL = P.allNumbered().map((a) => a.id);
const LEVEL = 20; // (every one of the five virtues: a King who knows every art)
function trained(keys) {
  const stats = Object.fromEntries(Object.keys(S.STAT_NAMES).map((k) => [k, { level: LEVEL, xp: 0 }]));
  const save = { ...structuredClone(blank), rank: 'King', stats, history: [], training: { mentor: 'warin', since: 'x', title: 'sword', learned: Object.fromEntries(ALL.map((id) => [id, 'd'])), keys: [...keys, null, null, null, null, null, null].slice(0, 6), focus: 'staff' } };
  localStorage.setItem(SAVE_KEY, JSON.stringify(save));
  S.loadState();
  return S.getState();
}
const struck = [];
const blocked = [];
const told = []; // what an art found out or could not do, as it tells the narrator (hooks.say): [what, …]
let camYaw = 0;
const live = place.targets.map((t) => ({ ...t, alive: true, hostile: false, hit: () => true })); // (the glue's springs aside)
let alone = null; // one target standing alone (the others taken out of the arts' sight), or null for all four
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
// place offers of its own — the yard offers nothing — and the nearest tree a man can reach, and the wood stands
// all round the glade. (The village's fire and its water are the village's: none of them is near.)
const TREES = [...world.mapMarks.trees.filter((t) => Math.hypot(t.x, t.z) < 96), ...(world.roadside?.trees ?? []), ...(world.masterwoods?.trees ?? [])];
function elementsNear(x, z, y, range) {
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
}
const arts = createArts({
  player,
  fx,
  targets: () => (alone ? [alone] : live),
  colliders: () => solids,
  groundAt: (x, z, fromY) => insides.groundAt(x, z, fromY),
  roomAt: (x, y, z) => insides.roomAt(x, y, z), // (as the game's: Flight asks for the open sky, a Shadow Step comes down in no room)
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
  told.length = 0;
};

// ---------- The Five Virtues: what an art leaves on him, and where a step through shadow sets him down ----------
const rowOf = (id, kind) => P.artById(id).does.find((q) => q.kind === kind);
// what an art's own number comes to in his hands (arts.js damageOf: his rank's power × the power of its own virtue)
const worth = (id, n) => n * (CONFIG.paths.rankPower[S.getState().rank] ?? 1) * S.pathPower(P.artById(id).path);
// everything an art has left on him, in the air or on the ground — '' when there is nothing (after a reset)
function leftOver() {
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
}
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
//   · begun UNDER THE OPEN SKY (on the topmost ground, in no room — and the yard has no roof) nothing that stands
//     between stops him, not a rail, a pell or a trunk of the wood: he is still under the sky, on walkable land,
//     in no room — at the FARTHEST such spot within his reach (felt for in the art's own steps of 0.4), or where
//     he was if there is none. (So he may come down beyond the rails, down the glade or out along its path.)
const underSky = (x, y, z) => !insides.roomAt(x, y, z) && Math.abs(insides.groundAt(x, z) - y) <= 0.05;
function shadowStepped(was, look, reach) {
  const p = player.pos;
  const sx = Math.sin(look);
  const sz = Math.cos(look);
  const along = (p.x - was.x) * sx + (p.z - was.z) * sz;
  const aside = Math.abs((p.x - was.x) * sz - (p.z - was.z) * sx);
  const wrong = [];
  if (player.mode !== 'normal') wrong.push(`in mode ${player.mode}`);
  if (Math.abs(p.y - player.groundAt(p.x, p.z, p.y)) > 1e-6) wrong.push('off the floor');
  if (solidAt(solids, p.x, p.z, RADIUS - 0.05, p.y)) wrong.push('in something solid');
  if (along < -1e-6 || along > reach + 1e-6 || aside > 1e-6) wrong.push(`${f2(along)} along the way he looked and ${f2(aside)} aside of it (his reach ${reach})`);
  if (angleTo(player.facing, look) > 1e-6) wrong.push(`turned to ${f2(player.facing)}, not the way he looked (${f2(look)})`);
  if (!underSky(was.x, was.y, was.z)) wrong.push('he did not begin under the open sky (the yard has no roof)');
  if (!underSky(p.x, p.y, p.z)) wrong.push('set down in a room, or under a floor');
  if (!mayStand(p.x, p.z, was) || REALM_BOUND.clamp({ x: p.x, z: p.z })) wrong.push('where no man may stand (off the walkable land)');
  let far = 0;
  const steps = Math.ceil(reach / 0.4 - 1e-6);
  for (let i = 1; i <= steps; i++) {
    const d = Math.min(reach, i * 0.4);
    const x = was.x + sx * d;
    const z = was.z + sz * d;
    const y = insides.groundAt(x, z);
    if (!solidAt(solids, x, z, 0.42, y) && mayStand(x, z, was) && !insides.roomAt(x, y, z)) far = d;
  }
  if (Math.abs(along - far) > 1e-6) wrong.push(`${f2(along)} off, not at the farthest spot a man may stand under the sky within his reach (${f2(far)} of ${reach})`);
  return wrong.join('; ');
}

// ==================== 5. THE ARTS ====================
section('the arts: every art of the five paths cast at a pell and at the butt');
{
  // WHAT EACH ART DOES AT A PELL OR THE BUTT — a thing with no mind (no XP of its own) that fights no one — by its
  // own row (paths.js; arts.js carries it out). Every art of the five paths is named below, or it STRIKES: its
  // blow, its bolt, its burst, its stones or its vines land on the target.
  //   REFUSED — the key does nothing, and the glue is told why (arts.js refusal): the dragic's four that want a
  //   mind to look at ('nomind'); and Absorb ('nothing') wherever neither the yard nor the wood puts anything in
  //   his reach to take in.
  const NO_MIND = new Set(['mindspeech', 'readmind', 'dominate', 'bodyswitch']);
  //   QUIET — cast, and nothing struck: what there is of it instead, a second and a half after the key ('' if it
  //   is all there). A ward strikes nothing; caltrops, a snare and a grove's roots wait for a foe (arts.js: only
  //   what fights back walks into them); the Hush, False Selves, another shape and a mending are done to HIM;
  //   and the Aura Blast fells minds, and a pell has none.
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
  //   AND THREE DONE TO HIM AND TO THE PLACE: the Shadow Step (shadowStepped, above); Flight (flown, below); and
  //   Absorb where something does stand in his reach (takenIn, below).
  const APART = new Set(['shadowstep', 'flight', 'absorb']);
  // (the arts of a short reach, cast from 1.6 off; a Lunge and a Flash Step from 4; the rest from 6)
  const NEAR = new Set(['whirl', 'rising', 'storm', 'push', 'flames', 'stormstep', 'tempest', 'shout']);
  // Afterwards, whatever the art: no bolt hangs; he stands on the land, out of every solid — in the yard, but for
  // a step through shadow, which may set him down beyond its rails; and after a reset nothing of it is left.

  // FLIGHT, begun under the open sky (`sinceKey` seconds ago): he is `height` over the land and held there, out
  // of every reach (player.aloft); the same key sets him down (byKey) or its own time does; and only then is he
  // on the ground again — where he rose, for nothing steered him.
  function flown(at, was, byKey, sinceKey) {
    const row = rowOf('flight', 'fly');
    const up = () => player.pos.y - player.groundAt(player.pos.x, player.pos.z, player.pos.y);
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
  }
  // ABSORB with something in his reach: one of the kinds that stand near is taken in and is part of him (wood
  // turns blows aside, lightning quickens him: its row's `held`); the same key lets it out as its row's `out`
  // says — a burst all round him strikes the target if it stands within the round — and he holds nothing after.
  function takenIn(at, near, target) {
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
      want(struck.length > before === off <= spec.out.radius + target.r, `${at}: let out ${f2(off)} from the ${target.kind} (its round ${spec.out.radius}), it ${struck.length > before ? 'struck' : 'did not strike'} it`);
    }
  }

  const tried = [];
  const stepped = [];
  const taken = [];
  for (const target of [live[1], live[3]]) {
    // from the open side for a pell, from the yard's middle for the butt (it faces +z in the yard's frame)
    const tl = toLocal(target.x, target.z);
    const way = target.kind === 'butt' ? { x: 0, z: 1 } : { x: -1, z: 0 };
    for (const id of ALL) {
      const at = `${id} at the ${target.kind}`;
      trained([id]);
      clean();
      const d = id === 'lunge' || id === 'flash' ? 4 : NEAR.has(id) ? 1.6 : 6;
      alone = target; // (which of many an art takes — the nearest, the one nearest his line — is arts.js's rule)
      const from = L(tl.x + way.x * d, tl.z + way.z * d);
      put(from.x, from.z, target.x, target.z);
      stepArts(0.25);
      const was = { x: player.pos.x, y: player.pos.y, z: player.pos.z };
      const look = camYaw + Math.PI;
      // what the place has to say of it: the open sky is over him (Flight may be begun), and whatever stands in
      // his reach to take in (the yard offers nothing; a trunk of the wood would do)
      const roofed = !!insides.roomAt(was.x, was.y, was.z);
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
        const l = toLocal(player.pos.x, player.pos.z);
        stepped.push(`${f2(Math.hypot(player.pos.x - was.x, player.pos.z - was.z))} paces from before the ${target.kind}, to (${f2(l.x)}, ${f2(l.z)}) in the yard's frame`);
      }
      if (cast && id === 'flight') flown(at, was, target === live[1], t);
      if (cast && id === 'absorb') {
        takenIn(at, near, target);
        taken.push(`${arts.lasts().held?.kind ?? near[0].kind} before the ${target.kind}`);
      }
      // (another shape is put off by its own key at the pell — and left on at the butt, for the reset to take)
      if (cast && id === 'shapeshift' && target === live[1]) {
        const back = arts.use(1);
        want(back && !arts.lasts().shape && !player.shaped && player.kin === null && player.swift === 1 && arts.state().cooling.shapeshift > 0, `${at}: the same key did not turn him back (${back}; shaped ${player.shaped}, kin ${player.kin}, pace ${player.swift})`);
      }
      stepArts(3.5); // (every bolt flown out, every fire burned down)
      const s = arts.state();
      const l = toLocal(player.pos.x, player.pos.z);
      const inYard = Math.abs(l.x) < Y.halfX && Math.abs(l.z) < Y.halfZ;
      const standing = player.mode === 'normal' && !solidAt(solids, player.pos.x, player.pos.z, RADIUS - 0.05) && (inYard || id === 'shadowstep');
      const onLand = Math.abs(player.pos.y - player.groundAt(player.pos.x, player.pos.z, player.pos.y)) < 1e-6;
      want(landed === strikes && (strikes || struck.length === 0 || id === 'absorb'), `${at}: landed ${landed}${strikes ? '' : ` (${struck.length} struck in all: none wanted)`}`);
      if (id === 'grasp') want(struck.length === rowOf(id, 'hurl').count, `${at}: ${struck.length} of its ${rowOf(id, 'hurl').count} stones landed`);
      want(s.bolts === 0, `${at}: ${s.bolts} bolt(s) still hanging 3.5 s after`);
      want(standing && onLand, `${at} left him at (${f2(l.x)}, ${f2(l.z)}) in the yard's frame, in mode ${player.mode}, ${onLand ? 'on' : 'off'} the ground`);
      arts.reset();
      want(!leftOver(), `${at}: after a reset there is still ${leftOver()}`);
      tried.push(`${id}${why ? '✗' : landed ? '' : '·'}`);
    }
  }
  alone = null;
  // (the instrument: the bench's own ear for what stands in his reach is not deaf. Beside the trunk of the wood
  // nearest the yard that a man can stand by, the same Absorb takes the wood in, and the same key lets it out)
  {
    const row = rowOf('absorb', 'absorb');
    let by = null;
    for (const tree of [...TREES].sort((a, b) => Math.hypot(a.x - Y.x, a.z - Y.z) - Math.hypot(b.x - Y.x, b.z - Y.z)).slice(0, 40)) {
      const off = Math.hypot(Y.x - tree.x, Y.z - tree.z);
      for (let r = 1.2; r <= row.range - 0.4 && !by; r += 0.2) {
        const p = { x: tree.x + ((Y.x - tree.x) / off) * r, z: tree.z + ((Y.z - tree.z) / off) * r };
        if (!REALM_BOUND.clamp({ x: p.x, z: p.z }) && !solidAt(solids, p.x, p.z, RADIUS + 0.1)) by = { ...p, tree, r };
      }
      if (by) break;
    }
    if (want(!!by, 'no trunk of the wood about the yard has ground a man can stand on within an Absorb’s reach of it')) {
      const at = `absorb beside the trunk at (${f2(by.tree.x)}, ${f2(by.tree.z)})`;
      trained(['absorb']);
      clean();
      alone = live[1];
      put(by.x, by.z, by.tree.x, by.tree.z);
      stepArts(0.25);
      const near = elementsNear(player.pos.x, player.pos.z, player.pos.y, row.range).filter((e) => row.elements[e.kind]);
      want(near.some((e) => e.kind === 'wood'), `${at}: ${f2(by.r)} from it, the bench hears ${near.map((e) => e.kind).join(', ') || 'nothing'} in his reach`);
      want(arts.use(1), `${at} was not cast (${blocked.map((b) => b.why).join()})`);
      stepArts(1.5);
      takenIn(at, near, alone); // (let out, the vines burst all round him: a pell within their round is struck)
      stepArts(3.5);
      want(arts.state().bolts === 0 && player.mode === 'normal', `${at}: ${arts.state().bolts} bolts hanging, mode ${player.mode}`);
      arts.reset();
      want(!leftOver(), `${at}: after a reset there is still ${leftOver()}`);
      taken.push(`wood ${f2(by.r)} from a trunk of the wood, ${f2(Math.hypot(by.x - Y.x, by.z - Y.z))} from the yard's middle`);
    }
    alone = null;
  }
  // bolts loosed out of the yard, over each rail, into the wood: every one ends (the dragic's stones and the
  // meric's seeds among them)
  let loosed = 0;
  for (const [from, to] of [[L(3.4, -5), L(10, -5)], [L(0.6, -6.4), L(0.6, -14)], [L(-2.5, 6.0), L(-2.5, 14)]]) {
    for (const id of ['edge', 'firebolt', 'frost', 'fireball', 'crossbow', 'firepot', 'arbalest', 'wild', 'grasp', 'vines']) {
      trained([id]);
      clean();
      put(from.x, from.z, to.x, to.z);
      stepArts(0.25);
      want(arts.use(1), `${id} loosed over a rail was not cast (${blocked.map((b) => b.why).join()})`);
      stepArts(5);
      want(arts.state().bolts === 0, `${id} loosed over a rail: ${arts.state().bolts} bolt(s) still hanging 5 s after`);
      loosed++;
    }
  }
  say(`${tried.length} casts (✗ = refused, as it should be: ${[...NO_MIND].join(', ')} for want of a mind, absorb with nothing in reach; · = cast and nothing struck, as it should be: ${Object.keys(QUIET).join(', ')}, and the two that move him)`);
  say(`${tried.join(' ')}`);
  say(`every bolt ended; he was left on his feet in the yard — but for the Shadow Step, set down under the sky ${stepped.join('; ')}; Flight held him ${rowOf('flight', 'fly').height} up and set him down where he rose, by its key and by its time; Absorb took in ${taken.join('; ') || 'nothing anywhere'}; nothing of any art left after a reset`);
  say(`${loosed} bolts loosed over the rails into the wood, every one ended`);
}

// ==================== 6. THE FAST CARRIES ====================
section('the fast carries at the rails, at 144, 60, 30 and 20 frames a second');
{
  trained(['flash', 'lunge', 'stormstep', 'shadowstep']);
  const sides = [
    ['the back rail', L(1.2, -5), L(10, -5)],
    ['the rail on its -z side', L(0.6, -3.2), L(0.6, -14)],
    ['the rail on its +z side', L(-2.5, 3.5), L(-2.5, 14)],
  ];
  let held = 0;
  let runs = 0;
  for (const dt of [1 / 144, 1 / 60, 1 / 30, 1 / 20]) {
    for (const [what, from, to] of sides) {
      for (const [key, id] of [[1, 'flash'], [2, 'lunge'], [3, 'stormstep']]) {
        clean();
        put(from.x, from.z, to.x, to.z);
        stepArts(0.25, dt);
        const cast = arts.use(key);
        stepArts(1.6, dt);
        const l = toLocal(player.pos.x, player.pos.z);
        const ok = cast && Math.abs(l.x) < Y.halfX && Math.abs(l.z) < Y.halfZ && player.mode === 'normal' && !solidAt(solids, player.pos.x, player.pos.z, RADIUS - 0.05);
        want(ok, `${id} at ${Math.round(1 / dt)} frames a second at ${what}: cast ${cast}, he ended at (${f2(l.x)}, ${f2(l.z)}) in the yard's frame, mode ${player.mode}`);
        if (ok) held++;
        runs++;
      }
    }
  }
  // The Shadow Step is no such carry: out here under the sky no rail holds it (arts.js stepThrough). At the same
  // sides, at the same frames a second, he comes down beyond the rail — where its rule says: the farthest spot
  // within his reach, the way he looked, where a man may stand under the sky (shadowStepped, above).
  const reach = arts.portReach(P.artById('shadowstep'));
  const row = rowOf('shadowstep', 'port');
  want(reach === row.dist + row.more * (LEVEL - row.from), `the Shadow Step's reach at Influence ${LEVEL} is ${reach}, not ${row.dist} and ${row.more} more a level after ${row.from}`);
  let through = 0;
  let steps = 0;
  const beyond = [];
  for (const dt of [1 / 144, 1 / 60, 1 / 30, 1 / 20]) {
    for (const [what, from, to] of sides) {
      clean();
      put(from.x, from.z, to.x, to.z);
      stepArts(0.25, dt);
      const was = { x: player.pos.x, y: player.pos.y, z: player.pos.z };
      const cast = arts.use(4);
      stepArts(1.6, dt);
      const wrong = shadowStepped(was, camYaw + Math.PI, reach);
      const l = toLocal(player.pos.x, player.pos.z);
      const out = Math.abs(l.x) > Y.halfX || Math.abs(l.z) > Y.halfZ;
      want(cast && !wrong, `shadowstep at ${Math.round(1 / dt)} frames a second at ${what}: cast ${cast}; ${wrong}`);
      if (cast && !wrong) {
        steps++;
        if (out) through++;
        if (dt === 1 / 60) beyond.push(`${what}: ${f2(Math.hypot(player.pos.x - was.x, player.pos.z - was.z))} on`);
      }
    }
  }
  // …and it goes the way he LOOKS, drawn to nothing (its row: cast.straight): a pell four paces off, a quarter of
  // a radian aside of his line — where any other art would turn itself on it — does not turn it
  {
    const target = live[1];
    const tl = toLocal(target.x, target.z);
    const from = L(tl.x - 4, tl.z);
    const aside = 0.25;
    clean();
    alone = target;
    put(from.x, from.z, target.x, target.z);
    camYaw += aside;
    stepArts(0.25);
    const was = { x: player.pos.x, y: player.pos.y, z: player.pos.z };
    const drawn = arts.aim().target === target; // (the instrument: an art that aims WOULD be drawn to the pell)
    const cast = arts.use(4);
    stepArts(1.6);
    const wrong = shadowStepped(was, camYaw + Math.PI, reach);
    want(drawn && cast && !wrong, `a Shadow Step with a pell ${aside} rad aside of the way he looks (an aimed art drawn to it: ${drawn}): cast ${cast}; ${wrong}`);
    alone = null;
  }
  say(`${held} of ${runs} Flash Steps, Lunges and Storm Steps at the three fenced sides held inside the yard`);
  say(`${steps} of ${sides.length * 4} Shadow Steps (reach ${reach} at Influence ${LEVEL}) at the same sides came down where a man may stand under the sky, ${through} of them beyond the rail (${beyond.join('; ')}); a pell aside of his line did not draw it`);
}

// ==================== 7. THE CORONATION ====================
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
  // cut to it under the fade (the pivot set at the focus) — and eased in from where he stood before the knight
  orbit.snap();
  const mine = replay(C.side, focus);
  const talk = beforeOf(place.post, 1.5);
  orbit.snap();
  const eased = replay(C.side, { x: talk.x, y: terrainHeight(talk.x, talk.z), z: talk.z });
  orbit.snap();
  const other = replay(-C.side, focus);
  want(mine.blocked === 0 && mine.low > 0.1, `the Coronation's eye on its own side (${C.side}): ${tell(mine)}`);
  want(eased.blocked === 0 && eased.low > 0.1, `the Coronation's eye eased in from before the knight: ${tell(eased)}`);
  say(`the people: ${stood}/8 of the guard, the master and the kneeling man on clear, level, walkable ground (the aisle falls ${f2(fall)} at the most)`);
  say(`the eye on its side (${C.side}), cut in: ${tell(mine)}`);
  say(`the eye on its side, its pivot eased in ${f2(eased.came)} from before the knight: ${tell(eased)}`);
  say(`(the other side, ${-C.side}, for the record: ${tell(other)})`);
}

// ==================== 8. update(): the fire, the glow, far and near ====================
section('update()');
{
  const glow = place.group.getObjectByName('cresset-glow');
  const fire = place.yard.brazier;
  const man = (x, z) => ({ pos: { x, y: terrainHeight(x, z), z } });
  const run = (who, seconds) => {
    for (let i = 0; i < Math.round(seconds / DT); i++) place.update(DT, who);
  };
  daylight.night = 0;
  puffs = [];
  run(man(fire.x + 44, fire.z), 2);
  const nearPuffs = puffs.length;
  // ...puffed in the fire basket, as drawn (the glow stands in it: trainingYard.js, 0.02 under the fire's own height)
  const basket = glow.getWorldPosition(new THREE.Vector3());
  const atFire = puffs.every(([x, y, z]) => Math.hypot(x - basket.x, z - basket.z) < 0.1 && Math.abs(y - (basket.y + 0.02)) < 1e-6);
  puffs = [];
  run(man(fire.x + 46, fire.z), 2);
  want(nearPuffs >= 20 && atFire && puffs.length === 0, `the cresset's flame: ${nearPuffs} puffs in 2 s for a man 44 off (at the fire: ${atFire}), ${puffs.length} for one 46 off`);
  want(!glow.visible, 'the cresset glows by day');
  daylight.night = 1;
  run(man(fire.x + 30, fire.z), 0.2);
  want(glow.visible && place.group.visible, 'the cresset is not lit after dark');
  const lit = glow.userData.halo.material.opacity;
  daylight.night = 0.2;
  run(man(fire.x + 30, fire.z), 0.2);
  want(!glow.visible, 'the cresset still glows in the day’s last light (night 0.2)');
  daylight.night = 0;
  // the yard put away beyond 170 of its middle, and back within it
  run(man(Y.x + 171, Y.z), 0.1);
  const far = place.group.visible;
  run(man(Y.x + 169, Y.z), 0.1);
  want(!far && place.group.visible, `the yard beyond 170: shown ${far}; back within it: shown ${place.group.visible}`);
  // the pells and the butt (each a mesh of its own) put away beyond 75 — past the path's mouth, from which
  // the yard is seen at the end of the path — the rest of the yard kept
  const shown = () => place.targets.every((t) => t.pivot.visible);
  const gone = () => place.targets.every((t) => !t.pivot.visible);
  run(man(M.mouth.x, M.mouth.z), 0.1);
  const atMouth = shown();
  run(man(Y.x + 76, Y.z), 0.1);
  const past = gone() && place.group.visible;
  run(man(Y.x + 74, Y.z), 0.1);
  want(atMouth && past && shown(), `the pells and the butt: shown from the path's mouth ${atMouth}; put away 76 off, the yard kept ${past}; back 74 off ${shown()}`);
  // the player himself, or anything with pos — or a bare position (swing.js's rule) — and nothing at all
  place.update(DT, { x: Y.x + 171, y: 0, z: Y.z });
  const bareFar = place.group.visible;
  place.update(DT, undefined);
  want(!bareFar && !place.group.visible, 'update() does not take a bare position, or something changed for no one');
  place.update(DT, man(Y.x, Y.z));
  say(`flame puffed ${nearPuffs}× in 2 s within 45, never beyond; glow after dark only (halo ${f2(lit)}); the pells and the butt put away beyond 75 (shown from the path's mouth, ${f2(Math.hypot(M.mouth.x - Y.x, M.mouth.z - Y.z))} off), the whole yard beyond 170`);
}

// ==================== 9. THE BUDGET ====================
section('the budget (DESIGN §6: ≤ 25k triangles and ≤ 14 draw calls in view; less far off)');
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
  want(budget.dayNear.tris <= 25000 && budget.nightNear.tris <= 25000, `the yard is ${budget.nightNear.tris} triangles (25k allowed)`);
  want(budget.dayNear.calls <= 14 && budget.nightNear.calls <= 14, `the yard is ${budget.nightNear.calls} draw calls (14 allowed)`);
  want(budget.dayAway.calls === 2 && budget.nightAway.calls === 6, `100 off, the yard draws ${budget.dayAway.calls} things by day and ${budget.nightAway.calls} at night (its fixed parts, and the cresset's glow after dark)`);
  want(budget.nightFar.calls === 0, `the yard still draws ${budget.nightFar.calls} things beyond 170`);
}

// ==================== the verdict ====================
if (faults.length) {
  console.log(`\n${faults.length} FAULT${faults.length > 1 ? 'S' : ''}:`);
  for (const f of faults) console.log(`  ✗ ${f}`);
  process.exit(1);
}
console.log('\nall good');
process.exit(0);
