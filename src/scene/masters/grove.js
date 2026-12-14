import * as THREE from 'three';
import { LAYOUT } from '../layout.js';
import { mesh, bake, bakeDeep, tone, makeRng, smoothstep } from '../meshUtils.js';
import { box, cyl, WOOD, WOOD_DARK, WOOD_PALE, THATCH, THATCH_DARK, STONE, STONE_DARK, STRAW, DAUB, ROPE } from '../kit.js';
import { daylight } from '../daylight.js';
import { glowSprite } from '../sprites.js';

// Elder Oswin's grove (The Five Virtues, 2026-12-14): the meric's place, in the wood NORTH-WEST of the
// village — an open glade on a slope, out of doors and on one level as Sir Warin's yard is (no floor, no
// room, no guard box, no light). What a meric learns on stands in it:
//   a round wattle hut on a stone footing under a cone of thatch (where he sleeps) · a SPRING in a basin of
//   stones (water) · a FIRE in a ring of stones, two logs to sit on (fire) · a GREAT OAK (wood) and a
//   STORM-STRUCK one, split and charred, that still holds the storm (lightning) · two raised beds of herbs
//   and a wigwam of withies with peas up it · a rack of herbs drying · two straw skeps of bees on a stand ·
//   a split-log table (the bench: his own squire builds a device taught by Master Gervase there) · three
//   figures of straw and withy on stakes, to try an art on (they rock) · mossy stones where the path comes in.
// The middle of the glade is left open: his squires work there, and he crowns a king there.
//
// It is built in the glade's own frame (LAYOUT.masters.oswin.grove: `turn` its rotation.y, local +z looking
// back down the path) but set down thing by thing in WORLD coordinates, each on the land under it. The
// glade slopes more than two paces from its front left down to its back right, and the land is lumpy with
// it, so nothing here trusts one height:
//   · a small thing (a stone, a stake, a log's end) stands on the land at its own spot;
//   · a wide thing with a level top (the hut, a bed, the table) stands on the HIGHEST land under it and runs
//     down under the turf on its low side (a footing, a stump's foot, a bed's side);
//   · the spring's water lies level with the highest land under it (no turf stands in the pool), held by a
//     wall of stone that shows a hand or three down the slope, as a trough's does;
//   · a log laid on the ground is laid end to end on the land under each end, a little sunk in the turf.
// Everything that does not move is folded into two meshes (bakeDeep: what throws a shadow, and what only
// takes one); the three figures are a mesh each (the game rocks them: mentors.js), stood unturned.
//
// → a PLACE (src/scene/masters/index.js): { id, group, post, bench, targets, ceremony, spots, within, update,
//   overhead, elements, grove } — `elements`: what of the grove a meric may take into his body (src/combat/
//   arts.js Absorb); `grove`: its own named points, for a bench (scripts/bench/grove.node.mjs proves it:
//   `things` — every thing that stands on the land, { name, x, z, r, tall }: solid to the ground within r of
//   its middle, `tall` over the land there).

const FIRE_NEAR = 45; // the fire's flames are puffed only for a man this near
const LOOSE_FAR = 75; // the straw figures are put away beyond this (seen from the path's mouth, 36 off)
const SHELL_FAR = 170; // …and the whole grove beyond this
const PUFF = 0.1; // seconds between two puffs of its flame

const MOSS = 0x5f8a45;
const LEAF = 0x4f7f3a;
const LEAF_PALE = 0x6a9a48;
const LEAF_DEEP = 0x3f6a33;
const BARK = 0x5c4a36;
const CHAR = 0x2a2420;
const WATER = 0x5fa0b0;
const WITHY = 0x8a7a4a;
const EARTH = 0x4a3a28;
const UP = new THREE.Vector3(0, 1, 0);

// a round timber from a to b ([x, y, z] each), r0 thick at a and r1 at b: a log laid, a pole stood, a bough
function beam(a, b, r0, r1, color, seg = 6, opts = {}) {
  const from = new THREE.Vector3(...a);
  const to = new THREE.Vector3(...b);
  const m = mesh(cyl(r1, r0, from.distanceTo(to), seg), color, opts);
  m.position.copy(from).add(to).multiplyScalar(0.5);
  m.quaternion.setFromUnitVectors(UP, to.sub(from).normalize());
  return m;
}

export function buildGrove({ scene, colliders, terrainHeight, fx, seed = 7 }) {
  const M = LAYOUT.masters.oswin;
  const G = M.grove;
  const cos = Math.cos(G.turn);
  const sin = Math.sin(G.turn);
  const toWorld = (lx, lz) => ({ x: G.x + lx * cos + lz * sin, z: G.z - lx * sin + lz * cos });
  const toLocal = (x, z) => {
    const dx = x - G.x;
    const dz = z - G.z;
    return { x: dx * cos - dz * sin, z: dx * sin + dz * cos };
  };
  const facing = (a) => Math.atan2(Math.sin(a + G.turn), Math.cos(a + G.turn)); // a facing of the grove's, in the world
  const land = (lx, lz) => {
    const w = toWorld(lx, lz);
    return terrainHeight(w.x, w.z);
  };
  const at = (lx, lz) => ({ ...toWorld(lx, lz), y: land(lx, lz) });
  // the highest and the lowest land under a round footprint
  const under = (lx, lz, r) => {
    let hi = land(lx, lz);
    let lo = hi;
    for (const k of [1, 0.66, 0.33]) {
      for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        const y = land(lx + Math.sin(a) * r * k, lz + Math.cos(a) * r * k);
        hi = Math.max(hi, y);
        lo = Math.min(lo, y);
      }
    }
    return { hi, lo };
  };
  const rng = makeRng(seed * 131 + 17);

  const group = new THREE.Group();
  group.name = 'masters-grove';
  const fixed = new THREE.Group(); // all that stands still: folded into two meshes below
  fixed.name = 'grove-fixed';
  group.add(fixed);
  const things = []; // (for the bench: what stands on the land, and how)
  // One thing of the grove: a Group stood at a spot of the glade, turned `a` (the grove's own), its origin at
  // the height `y` (left out: the land at its middle). g.rise(dx, dz): how far the land at a spot of ITS frame
  // lies over (or under) its origin — what a piece that must meet the ground itself is set down by.
  const stand = (lx, lz, a = 0, y = land(lx, lz)) => {
    const g = new THREE.Group();
    const p = toWorld(lx, lz);
    g.position.set(p.x, y, p.z);
    g.rotation.y = a + G.turn;
    const c = Math.cos(a);
    const s = Math.sin(a);
    g.spot = (dx, dz) => [lx + dx * c + dz * s, lz - dx * s + dz * c]; // a spot of its frame, in the glade's
    g.rise = (dx, dz) => land(...g.spot(dx, dz)) - y;
    fixed.add(g);
    return g;
  };
  const solid = (lx, lz, r) => {
    const w = toWorld(lx, lz);
    colliders.push({ x: w.x, z: w.z, r });
  };
  const thing = (name, lx, lz, r, tall) => things.push({ name, ...toWorld(lx, lz), r, tall });
  // a stone on the land of a thing's frame: half sunk, turned any way
  const stone = (g, dx, dz, r, color = STONE, lift = 0.32) => {
    const m = mesh(new THREE.DodecahedronGeometry(r, 0), tone(color, 0.85 + rng() * 0.3), { x: dx, y: g.rise(dx, dz) + r * lift, z: dz, rx: rng() * 3, ry: rng() * 3 });
    m.scale.y = 0.8;
    g.add(m);
    return m;
  };
  // a log lying on the land between two spots of a thing's frame, a little sunk into the turf
  const lay = (g, [ax, az], [bx, bz], r0, r1, color, seg = 7) => g.add(beam([ax, g.rise(ax, az) + r0 * 0.72, az], [bx, g.rise(bx, bz) + r1 * 0.72, bz], r0, r1, color, seg));

  // ----- where things stand, in the glade's own frame (x across, +z back down the path) -----
  // The open middle is kept: the Coronation's ground (LAYOUT.masters.oswin.ceremony.free: x -4.4…2.5,
  // z -3.55…6.0 of this frame) and the way in down the glade's middle line.
  const AT = {
    post: [-5.0, -3.3],
    spring: [M.spring.u, M.spring.v],
    hut: [M.hut.u, M.hut.v],
    rack: [-2.4, -8.7],
    skeps: [-9.4, -4.0],
    oak: [5.2, -6.4],
    struck: [8.3, -3.4],
    limb: [9.55, -1.2],
    fire: [6.8, 1.6],
    seats: [[8.75, 2.35, 0.9], [7.35, 3.7, 2.2]], // [x, z, the log's own turn]
    table: [8.4, 7.0],
    peas: [-8.7, 1.5],
    beds: [[-8.7, 3.8], [-8.7, 6.4]],
    figures: [[-5.6, 6.7], [-7.9, 8.8], [-4.5, 9.3]],
    gate: [[-2.75, 9.9], [2.75, 9.9]],
  };

  // ----- the hut: a round wall of wattle and daub on a footing of stone, under a cone of thatch -----
  {
    const R = 1.5;
    const door = Math.atan2(AT.post[0] + 1.5 - AT.hut[0], AT.post[1] - AT.hut[1]); // (its door looks out by where he stands)
    const g = stand(...AT.hut, door, under(...AT.hut, R + 0.16).hi + 0.02);
    const FLOOR = 0.14; // the footing's top over the highest land under it
    const turn = Math.PI / 12; // (a flat of its twelve-sided wall to the door)
    g.add(mesh(cyl(R + 0.1, R + 0.16, 1.0, 12), tone(STONE_DARK, 0.92), { y: FLOOR - 0.5, ry: turn })); // the footing: more of it shows down the slope
    g.add(mesh(cyl(R, R + 0.02, 1.36, 12), DAUB, { y: FLOOR + 0.68, ry: turn }));
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2 + turn;
      g.add(mesh(cyl(0.045, 0.05, 1.36, 5), WOOD_DARK, { x: Math.sin(a) * (R + 0.01), y: FLOOR + 0.68, z: Math.cos(a) * (R + 0.01) }));
    }
    // the thatch, in two courses and a cap, a peg through its knot
    g.add(mesh(new THREE.ConeGeometry(2.1, 1.95, 12), THATCH, { y: 2.42, ry: turn }));
    g.add(mesh(cyl(2.12, 2.16, 0.12, 12), THATCH_DARK, { y: 1.5, ry: turn }));
    g.add(mesh(cyl(1.36, 1.46, 0.07, 12), THATCH_DARK, { y: 2.1, ry: turn, shadow: false }));
    g.add(mesh(new THREE.ConeGeometry(0.92, 0.78, 12), THATCH_DARK, { y: 3.12, ry: turn }));
    g.add(mesh(cyl(0.025, 0.04, 0.34, 5), WOOD_DARK, { y: 3.6 }));
    // the doorway: dark within, two posts and a lintel, a flat stone for a step, a hurdle leaned beside it
    const face = R * Math.cos(turn) + 0.01;
    g.add(mesh(box(0.74, 1.26, 0.06), 0x1c1712, { y: FLOOR + 0.63, z: face, shadow: false }));
    for (const s of [-1, 1]) g.add(mesh(box(0.09, 1.34, 0.11), WOOD, { x: s * 0.42, y: FLOOR + 0.67, z: face + 0.02 }));
    g.add(mesh(box(0.96, 0.1, 0.13), WOOD, { y: FLOOR + 1.36, z: face + 0.02 }));
    g.add(mesh(box(0.92, 0.7, 0.44), STONE, { y: FLOOR - 0.33, z: face + 0.26 }));
    g.add(mesh(box(0.7, 1.4, 0.05), WITHY, { x: 1.1, y: FLOOR + 0.34, z: face - 0.06, rz: -0.12, ry: -0.5 })); // (its foot in the turf)
    for (const y of [0.25, 0.55, 0.85]) g.add(mesh(box(0.72, 0.03, 0.07), tone(WITHY, 0.8), { x: 1.1, y: FLOOR + y, z: face - 0.05, rz: -0.12, ry: -0.5, shadow: false }));
    solid(...AT.hut, M.hut.r); // (out to its eaves: they hang at a man's shoulder)
    thing('hut', ...AT.hut, R + 0.1, 3.4);
  }

  // ----- the spring: a basin of stones, the water rising under a mossy stone -----
  // Its water lies level with the highest land under it, so the turf never stands in the pool: down the slope
  // the basin's wall shows a hand or two, as a spring's stone trough does.
  const springAt = at(...AT.spring);
  const SPRING_R = M.spring.r; // the water's own reach; the wall and its rim stones stand 0.34 beyond
  {
    const R = SPRING_R;
    const g = stand(...AT.spring, 0, under(...AT.spring, R + 0.34).hi + 0.03); // (its origin: the water's face)
    springAt.y = g.position.y;
    g.add(mesh(cyl(R + 0.26, R + 0.34, 0.95, 14), tone(STONE_DARK, 0.8), { y: -0.495 })); // the wall, down under the turf
    g.add(mesh(cyl(R, R, 0.05, 14), WATER, { y: -0.005, shadow: false }));
    // (it rises on the side the bank is highest)
    let high = 0;
    for (let i = 1; i < 16; i++) if (g.rise(Math.sin((i / 16) * Math.PI * 2) * R, Math.cos((i / 16) * Math.PI * 2) * R) > g.rise(Math.sin(high) * R, Math.cos(high) * R)) high = (i / 16) * Math.PI * 2;
    g.add(mesh(cyl(0.4, 0.4, 0.052, 9), tone(WATER, 1.2), { x: Math.sin(high) * 0.5, y: 0, z: Math.cos(high) * 0.5, shadow: false }));
    for (let i = 0; i < 13; i++) {
      // the rim: a ring of stones sat on the wall's top
      const a = high + ((i + 0.5) / 13) * Math.PI * 2;
      const r = 0.2 + rng() * 0.09;
      const m = mesh(new THREE.DodecahedronGeometry(r, 0), tone(i % 3 ? STONE : STONE_DARK, 0.85 + rng() * 0.3), { x: Math.sin(a) * (R + 0.15), y: -0.02 + r * 0.42, z: Math.cos(a) * (R + 0.15), rx: rng() * 3, ry: rng() * 3 });
      m.scale.y = 0.8;
      g.add(m);
    }
    g.add(mesh(new THREE.DodecahedronGeometry(0.44, 0), STONE_DARK, { x: Math.sin(high) * (R + 0.06), y: 0.16, z: Math.cos(high) * (R + 0.06), rx: 0.4, ry: 1.1 })); // the stone it rises from under
    g.add(mesh(new THREE.DodecahedronGeometry(0.24, 0), MOSS, { x: Math.sin(high) * (R + 0.08), y: 0.5, z: Math.cos(high) * (R + 0.08), shadow: false }));
    solid(...AT.spring, R + 0.36);
    thing('the spring', ...AT.spring, R + 0.2, 0);
  }

  // ----- the fire: a ring of stones, three logs laid to a point over the ash — and two logs to sit on -----
  const fire = at(...AT.fire);
  fire.y += 0.3;
  {
    const g = stand(...AT.fire);
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * Math.PI * 2;
      stone(g, Math.sin(a) * 0.62, Math.cos(a) * 0.62, 0.16 + rng() * 0.06, STONE_DARK, 0.4);
    }
    g.add(mesh(cyl(0.5, 0.58, 0.34, 10), 0x2a211a, { y: -0.13, shadow: false })); // a mound of ash
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2 + 0.4;
      g.add(beam([Math.sin(a) * 0.42, 0.06, Math.cos(a) * 0.42], [-Math.sin(a) * 0.06, 0.4, -Math.cos(a) * 0.06], 0.07, 0.055, i ? WOOD_DARK : CHAR, 6));
    }
    solid(...AT.fire, 0.8);
    thing('fire', ...AT.fire, 0.5, 0.04);
    for (const [lx, lz, a] of AT.seats) {
      const s = stand(lx, lz, a);
      lay(s, [-0.6, 0], [0.6, 0], 0.22, 0.2, BARK, 8);
      for (const k of [-0.36, 0.36]) solid(...s.spot(k, 0), 0.3);
      for (const k of [-0.45, 0, 0.45]) thing('a log to sit on', ...s.spot(k, 0), 0.06, 0.2);
    }
  }
  // what glows of it (unlit; shown after dark only): its embers, and a halo — no light is added
  const embers = new THREE.Mesh(new THREE.CircleGeometry(0.3, 8), new THREE.MeshBasicMaterial({ color: 0xff7a2a, transparent: true, opacity: 0.9, fog: false }));
  embers.rotation.x = -Math.PI / 2;
  embers.position.set(fire.x, fire.y - 0.2, fire.z);
  const halo = glowSprite(0xffa050, 2.4, 0.5);
  halo.position.set(fire.x, fire.y + 0.2, fire.z);
  const glow = new THREE.Group();
  glow.name = 'grove-glow';
  glow.add(embers, halo);
  glow.visible = false;
  group.add(glow);

  // ----- the great oak: a bole two men could not reach round, roots like knees, a crown over half the glade's back -----
  {
    const g = stand(...AT.oak, 0.7);
    g.add(mesh(cyl(0.42, 0.88, 5.7, 9), BARK, { y: 2.35 })); // (up into its crown)
    g.add(mesh(cyl(0.9, 1.02, 0.5, 9), tone(BARK, 0.92), { y: -0.05 })); // its foot, wide in the turf
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + 0.3;
      const out = 1.45 + rng() * 0.3;
      g.add(beam([Math.sin(a) * 0.5, 0.75, Math.cos(a) * 0.5], [Math.sin(a) * out, g.rise(Math.sin(a) * out, Math.cos(a) * out) - 0.14, Math.cos(a) * out], 0.3, 0.1, tone(BARK, 0.86 + rng() * 0.12), 5));
    }
    // its boughs, and the masses of its crown (none lower than a tall man's reach twice over)
    const crown = [
      [0, 6.7, 0, 2.35, LEAF],
      [2.1, 5.9, 0.7, 1.85, LEAF_PALE],
      [-2.0, 6.0, -0.6, 1.9, LEAF],
      [0.5, 5.8, -2.2, 1.8, LEAF_DEEP],
      [-0.6, 5.7, 2.2, 1.75, LEAF_PALE],
      [-2.2, 5.6, 1.8, 1.45, LEAF_DEEP],
      [2.0, 5.6, -1.7, 1.5, LEAF],
    ];
    for (const [x, y, z, r, c] of crown) {
      const m = mesh(new THREE.IcosahedronGeometry(r, 1), c, { x, y, z, ry: rng() * 3 });
      m.scale.y = 0.8;
      g.add(m);
    }
    for (const [x, y, z] of crown.slice(1)) g.add(beam([x * 0.14, 3.5 + y * 0.06, z * 0.14], [x * 0.92, y - 0.5, z * 0.92], 0.24, 0.1, BARK, 5));
    solid(...AT.oak, 0.98);
    thing('the great oak', ...AT.oak, 0.85, 6);
  }

  // ----- the storm-struck oak: split down its middle, charred, bare — the storm is in it still -----
  {
    const g = stand(...AT.struck, 2.1);
    g.add(mesh(cyl(0.44, 0.62, 2.1, 8), tone(BARK, 0.8), { y: 0.55 }));
    g.add(beam([-0.14, 1.3, 0], [-0.82, 4.1, 0.1], 0.3, 0.12, CHAR, 6));
    g.add(beam([0.16, 1.3, 0], [0.9, 3.5, -0.12], 0.27, 0.1, tone(CHAR, 1.3), 6));
    g.add(beam([-0.6, 3.2, 0.08], [-1.5, 3.9, 0.5], 0.09, 0.04, CHAR, 5));
    g.add(beam([0.62, 2.7, -0.08], [1.35, 3.3, -0.6], 0.08, 0.035, CHAR, 5));
    g.add(beam([-0.72, 3.7, 0.1], [-0.6, 4.7, -0.3], 0.07, 0.03, CHAR, 5));
    g.add(mesh(box(0.14, 1.5, 0.5), 0x15110e, { y: 1.45, shadow: false })); // the split, black within
    solid(...AT.struck, 0.68);
    thing('the storm-struck oak', ...AT.struck, 0.5, 2.1); // (at its middle: the stump and the black of its split — its two halves lean apart)
  }
  {
    // the limb it dropped, lying along the glade's edge, and a broken stub of it standing up
    const g = stand(...AT.limb);
    lay(g, [-0.42, -0.8], [0.42, 0.8], 0.24, 0.16, tone(BARK, 0.7), 7);
    g.add(beam([0.2, g.rise(0.2, 0.4) + 0.2, 0.4], [0.58, g.rise(0.58, 0.34) + 0.58, 0.34], 0.08, 0.04, tone(CHAR, 1.4), 5));
    for (const k of [-0.5, 0.5]) solid(...g.spot(0.42 * k, 0.8 * k), 0.32);
    for (const k of [-0.8, 0, 0.8]) thing('its fallen limb', ...g.spot(0.42 * k, 0.8 * k), 0.06, 0.2);
  }

  // ----- two raised beds of herbs, held by split logs; a wigwam of withies with peas up it -----
  for (const [lx, lz] of AT.beds) {
    const { hi, lo } = under(lx, lz, 1.35);
    const g = stand(lx, lz, 0, hi);
    const TOP = 0.14; // the earth's top over the highest land under the bed
    const deep = hi - lo + 0.3;
    g.add(mesh(box(1.0, TOP + deep, 2.1), EARTH, { y: (TOP - deep) / 2 }));
    for (const s of [-1, 1]) {
      // its sides: split logs set on edge, their feet in the turf all along (more of them shows down the slope)
      g.add(mesh(box(0.13, TOP + 0.05 + deep, 2.36), WOOD, { x: s * 0.565, y: (TOP + 0.05 - deep) / 2 }));
      g.add(mesh(box(1.0, TOP + 0.05 + deep, 0.13), tone(WOOD, 0.88), { y: (TOP + 0.05 - deep) / 2, z: s * 1.115 }));
    }
    for (let i = 0; i < 10; i++) {
      const c = [MOSS, LEAF_PALE, 0x7aa860, 0x8a9a58, 0x9aa0c0][i % 5]; // (the last a herb in flower)
      const h = 0.2 + rng() * 0.16;
      g.add(mesh(new THREE.ConeGeometry(0.11 + rng() * 0.06, h, 5), tone(c, 0.9 + rng() * 0.25), { x: (i % 2 ? 0.22 : -0.22) + (rng() - 0.5) * 0.1, y: TOP + h / 2, z: -0.86 + (i >> 1) * 0.43 + (rng() - 0.5) * 0.1, shadow: false }));
    }
    for (const k of [-0.72, 0, 0.72]) solid(lx, lz + k, 0.6);
    thing('a bed of herbs', lx, lz, 0.5, TOP);
  }
  {
    const g = stand(...AT.peas);
    const feet = [0, 1, 2, 3].map((i) => [Math.sin(i * 1.57 + 0.4) * 0.44, Math.cos(i * 1.57 + 0.4) * 0.44]);
    for (const [dx, dz] of feet) g.add(beam([dx, g.rise(dx, dz) - 0.12, dz], [-dx * 0.12, 2.15, -dz * 0.12], 0.028, 0.02, WITHY, 5));
    g.add(mesh(cyl(0.06, 0.06, 0.07, 6), ROPE, { y: 1.9, shadow: false }));
    for (let i = 0; i < 11; i++) {
      const a = i * 1.9;
      const y = 0.22 + i * 0.15;
      const r = 0.4 * (1 - y / 2.3);
      g.add(mesh(new THREE.IcosahedronGeometry(0.13 + rng() * 0.05, 0), [LEAF_PALE, 0x7aa860, LEAF][i % 3], { x: Math.sin(a) * r, y, z: Math.cos(a) * r, ry: rng() * 3, shadow: false }));
    }
    solid(...AT.peas, 0.5);
  }

  // ----- a rack of herbs hung to dry, by the hut -----
  {
    const g = stand(...AT.rack);
    const posts = [-0.85, 0.85].map((dx) => [dx, g.rise(dx, 0)]);
    const top = Math.max(posts[0][1], posts[1][1]) + 1.5;
    for (const [dx, y] of posts) g.add(beam([dx, y - 0.25, 0], [dx, top + 0.06, 0], 0.05, 0.04, WOOD_DARK, 5));
    g.add(beam([-1.0, top, 0], [1.0, top, 0], 0.03, 0.03, WOOD, 5));
    for (let i = 0; i < 7; i++) {
      const c = [MOSS, 0x8a9a58, 0x9aa0c0, LEAF_PALE, 0xb0a060][i % 5];
      const h = 0.3 + rng() * 0.14;
      g.add(mesh(new THREE.ConeGeometry(0.075 + rng() * 0.03, h, 5), tone(c, 0.9 + rng() * 0.2), { x: -0.66 + i * 0.22, y: top - 0.05 - h / 2, shadow: false })); // (hung head down: the cone's point at the rail)
    }
    for (const dx of [-0.7, 0, 0.7]) solid(...g.spot(dx, 0), 0.3);
    for (const [dx] of posts) thing('a post of the drying rack', ...g.spot(dx, 0), 0, 1.5);
  }

  // ----- two skeps of bees on a stand -----
  {
    const g = stand(...AT.skeps, 0.25);
    const legs = [-0.5, 0.5].map((dz) => [dz, g.rise(0, dz)]);
    const top = Math.max(legs[0][1], legs[1][1]) + 0.42;
    for (const [dz, y] of legs) g.add(mesh(box(0.42, top - y + 0.25, 0.1), WOOD_DARK, { y: (top + y - 0.25) / 2, z: dz }));
    g.add(mesh(box(0.5, 0.06, 1.3), WOOD_PALE, { y: top + 0.03 }));
    for (const dz of [-0.33, 0.33]) {
      const y = top + 0.06;
      g.add(mesh(cyl(0.2, 0.23, 0.14, 9), STRAW, { y: y + 0.07, z: dz }));
      g.add(mesh(cyl(0.16, 0.2, 0.12, 9), tone(STRAW, 0.93), { y: y + 0.2, z: dz }));
      g.add(mesh(new THREE.ConeGeometry(0.16, 0.14, 9), tone(STRAW, 0.86), { y: y + 0.33, z: dz }));
      g.add(mesh(box(0.02, 0.035, 0.07), 0x1c1712, { x: 0.225, y: y + 0.03, z: dz, shadow: false })); // the way in, toward the glade
    }
    for (const dz of [-0.33, 0.33]) solid(...g.spot(0, dz), 0.42);
    for (const [dz] of legs) thing('a leg of the bees’ stand', ...g.spot(0, dz), 0.04, 0.4);
  }

  // ----- the split-log table (the bench), a mallet, a bowl of seed and a bundle of withies on it -----
  {
    const g = stand(...AT.table);
    const stumps = [-0.62, 0.62].map((dz) => [dz, g.rise(0, dz)]);
    const top = Math.max(stumps[0][1], stumps[1][1]) + 0.6;
    for (const [dz, y] of stumps) g.add(mesh(cyl(0.2, 0.24, top - y + 0.3, 7), BARK, { y: (top + y - 0.3) / 2, z: dz }));
    g.add(mesh(box(0.38, 0.1, 1.95), WOOD_PALE, { x: -0.19, y: top + 0.05 }));
    g.add(mesh(box(0.38, 0.09, 1.9), WOOD, { x: 0.19, y: top + 0.045 }));
    const T = top + 0.1;
    g.add(mesh(cyl(0.13, 0.09, 0.08, 8), 0x9a6a48, { x: -0.1, y: T + 0.04, z: 0.5 })); // a bowl of seed
    g.add(mesh(cyl(0.1, 0.1, 0.02, 8), 0xd8c890, { x: -0.1, y: T + 0.075, z: 0.5, shadow: false }));
    g.add(mesh(box(0.1, 0.1, 0.2), WOOD_DARK, { x: 0.1, y: T + 0.05, z: -0.3 })); // the mallet's head…
    g.add(mesh(cyl(0.02, 0.02, 0.34, 5), WOOD, { x: 0.1, y: T + 0.05, z: -0.05, rx: Math.PI / 2 })); // …and its haft
    for (let i = 0; i < 4; i++) g.add(mesh(cyl(0.014, 0.014, 0.9, 4), WITHY, { x: -0.22 + i * 0.03, y: T + 0.016, z: -0.5, rx: Math.PI / 2, shadow: false }));
    for (const dz of [-0.62, 0, 0.62]) solid(AT.table[0], AT.table[1] + dz, 0.46);
    for (const [dz] of stumps) thing('a stump of the table', AT.table[0], AT.table[1] + dz, 0.17, 0.6);
  }

  // ----- mossy stones where the path comes in, and a few flowers in the turf by the water -----
  for (const [lx, lz] of AT.gate) {
    const g = stand(lx, lz, rng() * 3);
    stone(g, 0, 0, 0.52, STONE_DARK, 0.5);
    stone(g, 0.5 * Math.sign(lx), 0.3, 0.28, STONE, 0.4);
    g.add(mesh(new THREE.DodecahedronGeometry(0.3, 0), MOSS, { y: 0.56, x: 0.05, shadow: false }));
    solid(lx, lz, 0.55);
    thing('a stone at the way in', lx, lz, 0.3, 0.55);
  }
  {
    const g = stand(...AT.spring);
    for (let i = 0; i < 14; i++) {
      const a = rng() * Math.PI * 2;
      const d = 1.9 + rng() * 1.3;
      const dx = Math.sin(a) * d;
      const dz = Math.cos(a) * d;
      const [sx, sz] = g.spot(dx, dz);
      if (sx > -4.8 || Math.hypot(sx - AT.post[0], sz - AT.post[1]) < 0.9) continue; // (not on the Coronation's ground, nor under his feet)
      const y = g.rise(dx, dz);
      g.add(mesh(cyl(0.008, 0.01, 0.2, 3), LEAF, { x: dx, y: y + 0.08, z: dz, shadow: false }));
      g.add(mesh(new THREE.OctahedronGeometry(0.045, 0), [0xf2ecd8, 0xe8d05a, 0xc9b6e6][i % 3], { x: dx, y: y + 0.2, z: dz, shadow: false }));
    }
  }

  fixed.updateMatrixWorld(true);
  bakeDeep(fixed, { smallBelow: 0.3 });

  // ----- three figures of straw and withy on stakes (the arts are tried on them: they rock) -----
  const targets = AT.figures.map(([lx, lz], i) => {
    const p = at(lx, lz);
    const pivot = new THREE.Group();
    pivot.name = `grove-figure-${i}`;
    pivot.position.set(p.x, p.y, p.z);
    const inner = new THREE.Group();
    inner.rotation.y = facing(Math.atan2(-lx, 2 - lz)); // (each looks at the middle of the glade)
    inner.add(mesh(cyl(0.05, 0.06, 2.2, 6), WOOD_DARK, { y: 0.8 })); // the stake, a foot of it in the ground
    inner.add(mesh(cyl(0.2, 0.27, 0.76, 8), STRAW, { y: 1.02 })); // a body of bound straw
    for (const y of [0.76, 1.04, 1.32]) inner.add(mesh(cyl(0.245, 0.25, 0.04, 8), ROPE, { y }));
    inner.add(mesh(new THREE.IcosahedronGeometry(0.17, 0), tone(STRAW, 0.92), { y: 1.58 })); // its head
    inner.add(mesh(cyl(0.04, 0.04, 1.2, 5), WITHY, { y: 1.3, rz: Math.PI / 2 })); // arms: one withy rod across
    for (const s of [-1, 1]) inner.add(mesh(new THREE.ConeGeometry(0.07, 0.2, 5), tone(STRAW, 0.85), { x: s * 0.66, y: 1.3, rz: s * -Math.PI / 2 })); // a wisp of straw for each hand
    inner.add(mesh(new THREE.TorusGeometry(0.158, 0.026, 4, 9), LEAF_PALE, { y: 1.62, rx: Math.PI / 2 - 0.22 })); // a band of green withy round its brow
    bake(inner); // (every piece of it throws a shadow: one mesh)
    pivot.add(inner);
    group.add(pivot);
    colliders.push({ x: p.x, z: p.z, r: 0.33 });
    return { x: p.x, y: p.y, z: p.z, r: 0.33, top: 1.78, kind: 'figure', pivot };
  });

  scene.add(group);
  group.updateMatrixWorld(true);

  const post = { ...at(...AT.post), facing: facing(0) }; // (he looks down the glade, at the way in)
  // the bench: a man stands before the table's long side, the table before him
  const bench = { ...at(AT.table[0] - 1.1, AT.table[1]), facing: facing(Math.PI / 2), radius: 1.9 };
  const C = M.ceremony;
  const ceremony = { x: C.x, y: terrainHeight(C.x, C.z), z: C.z, facing: C.facing, side: C.side };
  // what a meric may take into his body here (src/combat/arts.js Absorb): r, how wide each stands
  const el = (kind, [lx, lz], r) => ({ kind, ...toWorld(lx, lz), r });
  const elements = [el('water', AT.spring, SPRING_R + 0.36), el('fire', AT.fire, 0.8), el('wood', AT.oak, 0.98), el('lightning', AT.struck, 0.68)];

  let puff = 0;
  let t = 0;
  function update(dt, player) {
    const p = player?.pos ?? player;
    if (!p || !Number.isFinite(p.x) || !Number.isFinite(p.z)) return;
    t += dt;
    const off = Math.hypot(p.x - G.x, p.z - G.z);
    group.visible = off <= SHELL_FAR;
    if (!group.visible) return;
    for (const f of targets) f.pivot.visible = off <= LOOSE_FAR;
    const dark = smoothstep(daylight.night, 0.3, 0.75);
    glow.visible = dark > 0.05;
    if (glow.visible) {
      embers.material.opacity = 0.9 * dark;
      halo.material.opacity = 0.5 * dark * (1 + Math.sin(t * 7.3) * 0.06 + Math.sin(t * 17.1) * 0.04);
    }
    // its flames: puffs, as the yard's cresset burns (only for a man near enough to see them)
    if (fx && Math.hypot(p.x - fire.x, p.z - fire.z) < FIRE_NEAR) {
      puff -= dt;
      while (puff <= 0) {
        puff += PUFF;
        fx.flame(fire.x + (Math.random() - 0.5) * 0.2, fire.y, fire.z + (Math.random() - 0.5) * 0.2, 0, 0, 0.24, 'fire');
      }
    }
  }

  return {
    id: 'grove',
    overhead: [], // (out of doors: nothing hangs low over a man in the grove — the oak's lowest leaves are twice his height)
    group,
    post,
    bench,
    targets,
    ceremony,
    spots: [], // (no door, no gate: the grove stands open)
    elements,
    // is a spot at the grove — within its glade, a little over?
    within(x, z, y, pad = 1.5) {
      const l = toLocal(x, z);
      return Math.abs(l.x) < G.half + pad && Math.abs(l.z) < G.half + pad;
    },
    update,
    grove: {
      rect: { x: G.x, z: G.z, half: G.half, turn: G.turn },
      fire,
      spring: springAt,
      oak: at(...AT.oak),
      struck: at(...AT.struck),
      hut: { ...at(...AT.hut), r: M.hut.r },
      table: at(...AT.table),
      things,
    },
  };
}
