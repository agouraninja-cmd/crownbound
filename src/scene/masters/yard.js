import * as THREE from 'three';
import { LAYOUT } from '../layout.js';
import { buildTrainingYard } from '../trainingYard.js';
import { daylight } from '../daylight.js';
import { smoothstep } from '../meshUtils.js';

// Sir Warin's training yard, out in the Brackenwood (THE FOUR MASTERS): his
// swordsmen train outside. It is v5's yard (src/scene/trainingYard.js — the
// rails, three pells, the straw butt, the rack, the workbench, the striped
// pavilion and its cresset), unchanged inside, stood at the back of its glade
// in the wood south of the village (LAYOUT.masters.warin, the site plan) and
// TURNED so that its open side looks down the glade at the end of the path.
//
// buildTrainingYard knows nothing of turning: it builds square to the axes, its
// open side on its own -x, and stands everything on whatever ground it is
// handed. So it is built here about a centre of its own (0, 0) on the ground
// of the glade turned back into its frame, its group is then turned and set
// down at the yard's middle, and every point and collider it hands back is
// carried through the same turn (every collider of it is a circle, so that is
// exact), the turn added to every facing.
//
// What the game ROCKS — the pells and the butt — is taken out of the turned
// group: the game tips a target's `pivot` about the WORLD's x and z (the blow's
// own way), which inside a turned group would be about the yard's. Each pivot
// stands in the place's root at its own spot in the world, unturned, the post
// itself turned inside it: at rest it is drawn exactly where it was.
//
//   buildYard({ scene, colliders, insides, terrainHeight, landHeight, surfaceHeight, sound, fx, seed })
//     → the PLACE (DESIGN §6): { id: 'yard', group, post, bench, targets, ceremony, spots: [], within, update,
//        yard }   (`yard`: the turned yard's own named points — tent, brazier, seat, pells, butt — for a bench)
// Outdoors and on one level: it adds no floor, room, guard box or light to `insides`. Its colliders go on the
// end of the world's list (it is built after world.js takes its statics: no villager plans a way round it).
// `seed` is not used: the yard keeps v5's own stream of chance (YARD_SEED), so it is drawn post for post as it
// was, whatever seed the caller hands every place.

const YARD_SEED = 4117; // trainer.js's: the yard as v5 drew it (a seeded stream is never re-rolled)
const FIRE_NEAR = 45; // the cresset's flames are puffed only for a man this near (trainer.js's own)
// What is put out of the scene's way far off (DESIGN §6). The yard's fixed parts — rails, rack, pavilion, bench —
// are baked by trainingYard.js into one mesh to cast shadows and one not: they go only with the whole yard. The
// pells and the butt are each a mesh of their own (the game rocks them), four draw calls and four more in the
// shadow pass: they go nearer, but not as near as a house's furnishing (~45): the yard is seen straight down its
// path, and a pell that came up halfway along it would be seen to. Past the path's mouth (58 from the yard's
// middle) they stand a few pixels tall at the end of a long view.
const LOOSE_FAR = 75;
const SHELL_FAR = 170; // beyond this the whole yard is put out of the scene's way
const PUFF = 0.09; // seconds between two puffs of its flame

export function buildYard({ scene, colliders, terrainHeight, fx }) {
  const M = LAYOUT.masters.warin;
  const Y = M.yard;
  const turn = Y.turn;
  const cos = Math.cos(turn);
  const sin = Math.sin(turn);
  // the yard's own frame (its middle at the origin, its open side on -x) and the world's: a house plot's way
  // (layout.js houseToWorld) — rotation.y = turn
  const toWorld = (lx, lz) => ({ x: Y.x + lx * cos + lz * sin, z: Y.z - lx * sin + lz * cos });
  const toLocal = (x, z) => {
    const dx = x - Y.x;
    const dz = z - Y.z;
    return { x: dx * cos - dz * sin, z: dx * sin + dz * cos };
  };
  const ground = (lx, lz) => {
    const p = toWorld(lx, lz);
    return terrainHeight(p.x, p.z);
  };
  const facing = (a) => Math.atan2(Math.sin(a + turn), Math.cos(a + turn)); // a facing of the yard's, in the world
  const at = (p) => {
    const w = toWorld(p.x, p.z);
    return { x: w.x, y: terrainHeight(w.x, w.z), z: w.z };
  };

  const built = buildTrainingYard({ x: 0, z: 0, halfX: Y.halfX, halfZ: Y.halfZ, terrainHeight: ground, seed: YARD_SEED });

  const group = new THREE.Group();
  group.name = 'masters-yard';
  built.group.position.set(Y.x, 0, Y.z);
  built.group.rotation.y = turn;
  group.add(built.group);

  // the things that rock: out of the turned group, each at its own spot in the world, the turn inside it
  const rocking = (thing) => {
    const pivot = thing.pivot;
    const inner = new THREE.Group();
    inner.name = `${pivot.name}-turned`;
    inner.rotation.y = turn;
    for (const child of [...pivot.children]) inner.add(child);
    pivot.add(inner);
    const w = toWorld(pivot.position.x, pivot.position.z);
    pivot.position.set(w.x, pivot.position.y, w.z);
    group.add(pivot);
    return pivot;
  };
  const target = (thing, kind) => ({ ...at(thing), r: thing.r, top: thing.top, kind, pivot: rocking(thing) });
  const targets = [...built.pells.map((p) => target(p, 'pell')), target(built.butt, 'butt')];

  // every collider is a circle: its middle carried through the turn
  for (const c of built.colliders) {
    const w = toWorld(c.x, c.z);
    colliders.push({ x: w.x, z: w.z, r: c.r });
  }

  scene.add(group);
  group.updateMatrixWorld(true);

  const post = { ...at(built.post), facing: facing(built.post.facing) };
  const bench = { ...at(built.bench), facing: facing(built.bench.facing), radius: 1.9 }; // (trainer.js's bench spot)
  const C = M.ceremony;
  const ceremony = { x: C.x, y: terrainHeight(C.x, C.z), z: C.z, facing: C.facing, side: C.side };
  const fire = at(built.brazier);
  fire.y = built.brazier.y; // (the fire basket's own height, not the ground under it)
  const yard = {
    rect: { x: Y.x, z: Y.z, halfX: Y.halfX, halfZ: Y.halfZ, turn },
    post,
    bench,
    pells: targets.slice(0, 3),
    butt: targets[3],
    tent: { ...at(built.tent), r: built.tent.r, door: { ...at(built.tent.door), facing: facing(built.tent.door.facing) } },
    brazier: fire,
    seat: { ...at(built.seat), facing: facing(built.seat.facing), height: built.seat.height },
  };

  // the cresset after dark: its embers, two tongues of flame and a halo (unlit: no light is added), shown as the
  // dark comes on the way the masters' own glows are (bodies.js: smoothstep(night, 0.3, 0.75))
  const glow = built.brazier.glow;
  const { embers, flames, halo } = glow.userData;
  const flameOpacity = flames.map((f) => f.material.opacity);
  const haloOpacity = halo.material.opacity;
  const emberOpacity = embers.material.opacity;

  let puff = 0;
  let t = 0;
  function update(dt, player) {
    const p = player?.pos ?? player;
    if (!p || !Number.isFinite(p.x) || !Number.isFinite(p.z)) return;
    t += dt;
    const off = Math.hypot(p.x - Y.x, p.z - Y.z);
    group.visible = off <= SHELL_FAR;
    if (!group.visible) return;
    for (const thing of targets) thing.pivot.visible = off <= LOOSE_FAR;
    const dark = smoothstep(daylight.night, 0.3, 0.75);
    glow.visible = dark > 0.05;
    if (glow.visible) {
      const flicker = 1 + Math.sin(t * 9.7) * 0.07 + Math.sin(t * 23.1) * 0.05;
      flames.forEach((f, i) => {
        f.material.opacity = flameOpacity[i] * dark;
        f.scale.set(1, flicker + i * 0.04 * Math.sin(t * 17.3), 1);
      });
      embers.material.opacity = emberOpacity * dark;
      halo.material.opacity = haloOpacity * dark * (1 + Math.sin(t * 7.3) * 0.05);
    }
    // a little fire in the cresset, always (trainer.js's own puffs), for a man near enough to see it
    if (fx && Math.hypot(p.x - fire.x, p.z - fire.z) < FIRE_NEAR) {
      puff -= dt;
      while (puff <= 0) {
        puff += PUFF;
        fx.flame(fire.x + (Math.random() - 0.5) * 0.14, fire.y, fire.z + (Math.random() - 0.5) * 0.14, 0, 0, 0.22, 'fire');
      }
    }
  }

  return {
    id: 'yard',
    overhead: [], // (out of doors: nothing hangs over a man in the yard)
    group,
    post,
    bench,
    targets,
    ceremony,
    spots: [], // (no door, no gate: the yard stands open)
    // is a spot at the yard — within its rails, a little over (trainer.js's within, turned)?
    within(x, z, y, pad = 1.5) {
      const l = toLocal(x, z);
      return Math.abs(l.x) < Y.halfX + pad && Math.abs(l.z) < Y.halfZ + pad;
    },
    update,
    yard,
  };
}
