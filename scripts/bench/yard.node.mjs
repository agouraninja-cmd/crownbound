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
//   · THE ARTS — every art of the four paths cast at a pell and at the butt (src/combat/arts.js, the
//     targets with their y): each cast, each lands but the ward and the shout (and what is laid on the ground
//     for a foe to walk into), he is left on his feet, and no bolt is left hanging; bolts loosed out of the
//     yard over its rails end too; a Flash Step, a Lunge and a Storm Step at every fenced side, at 144, 60, 30
//     and 20 frames a second, never carry him out through a rail;
//   · THE CORONATION — its mark (the site plan's, ceremony) planned as figures.md §6 plans it: the kneeling
//     man and the eight of the guard on clear, walkable, level ground with nothing drawn standing there, and
//     the eye's whole path through the ceremony's beats (the REAL camera, the zoom carried on each glide —
//     camera.js glideTo's distance) clear of every drawn thing on the mark's side, the land under it all;
//   · update() — the cresset's flame puffed only for a man within 45 of it, its glow only after dark, the
//     yard put away beyond 170 and back within it;
//   · THE BUDGET — its triangles and draw calls (and the shadow pass's), by day and night, near and far.
// Exits 1 on any fault. Run it after touching src/scene/masters/yard.js, trainingYard.js, the site plan
// (LAYOUT.masters.warin) or the land about it (terrain.js, realm.js, scatter.js, masterwoods.js).
import './ascent-dom.mjs';
globalThis.HTMLInputElement ??= class {}; // (camera.js asks whether a key went to a text box)
globalThis.HTMLTextAreaElement ??= class {};
const THREE = await import('three');
const { buildWorld } = await import('../../src/scene/world.js');
const { terrainHeight, landHeight, surfaceHeight } = await import('../../src/scene/terrain.js');
const { LAYOUT } = await import('../../src/scene/layout.js');
const { REALM_BOUND, regionAt, masterGap } = await import('../../src/scene/realm.js');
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
const world = buildWorld(scene, 'clock', () => now, () => now, { village: 'in', flaxwife: 'in', clerkwife: 'in', thatcher: 'in' });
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
    want(Math.hypot(w.x - t.x, w.z - t.z) < 1e-6 && Math.abs(w.y - t.y) < 1e-9, `the ${t.kind} at (${f2(t.x)}, ${f2(t.z)}) is drawn at (${f2(w.x)}, ${f2(w.z)})`);
    want(Math.abs(t.y - terrainHeight(t.x, t.z)) < 1e-9, `the ${t.kind}'s y ${f2(t.y)} is not the land under it (${f2(terrainHeight(t.x, t.z))})`);
  }
  for (const [what, p] of [['post', place.post], ['bench', place.bench], ['ceremony', place.ceremony]]) {
    want(Math.abs(p.y - terrainHeight(p.x, p.z)) < 1e-9, `the ${what}'s y ${f2(p.y)} is not the land there`);
  }

  // every collider stands on something drawn: some triangle of the yard comes within its circle (in plan), at a
  // height a man could walk into. A turn the wrong way, or a collider left in the yard's own frame, would stand
  // most of them in bare turf.
  const near2D = (px, pz, r, ax, az, bx, bz, cx, cz) => {
    // the distance in plan from (px, pz) to the triangle a-b-c, against r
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
  };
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
  const atFire = puffs.every(([x, y, z]) => Math.hypot(x - fire.x, z - fire.z) < 0.1 && Math.abs(y - fire.y) < 1e-9);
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
  // the player himself, or anything with pos — or a bare position (swing.js's rule) — and nothing at all
  place.update(DT, { x: Y.x + 171, y: 0, z: Y.z });
  const bareFar = place.group.visible;
  place.update(DT, undefined);
  want(!bareFar && !place.group.visible, 'update() does not take a bare position, or something changed for no one');
  place.update(DT, man(Y.x, Y.z));
  say(`flame puffed ${nearPuffs}× in 2 s within 45, never beyond; glow after dark only (halo ${f2(lit)}); put away beyond 170`);
}

// ==================== 9. THE BUDGET ====================
section('the budget (DESIGN §6: ≤ 25k triangles and ≤ 14 draw calls in view)');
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
  budget.nightFar = at(Y.x + 171, Y.z, 1);
  daylight.night = 0;
  place.update(DT, { pos: { x: Y.x, y: 0, z: Y.z } });
  for (const [k, b] of Object.entries(budget)) say(`  ${k.padEnd(9)} ${String(b.tris).padStart(6)} triangles, ${b.calls} draw calls (+${b.shadow} in the shadow pass)`);
  want(budget.dayNear.tris <= 25000 && budget.nightNear.tris <= 25000, `the yard is ${budget.nightNear.tris} triangles (25k allowed)`);
  want(budget.dayNear.calls <= 14 && budget.nightNear.calls <= 14, `the yard is ${budget.nightNear.calls} draw calls (14 allowed)`);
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
