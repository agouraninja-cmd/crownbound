import * as THREE from 'three';
import { mesh, bake } from '../scene/meshUtils.js';
import { WOOD, WOOD_PALE, WOOD_DARK, IRON, ROPE, STRAW, box, cyl } from '../scene/kit.js';

// Chores: the work a villager is seen at. Both figures of the folk (the woman
// of figure.js, the man of man.js) put their hands where they are told, each
// arm solved to its hand — so a chore is nothing but a round of places for
// two hands, with how far the back bends and the knees give, and a tool to
// show. One table here serves both figures: every place is written for a body
// whose shoulders stand 1 above the ground (the woman's stand 0.96, the man's
// 1.035, and each chore is scaled to whoever does it).
//
// A figure's animator is handed a layer (createChores) and asks three things
// of it each step: step() — which chore, and how far into its round; the pose
// it gives (hands, lean, crouch); and place() — lay the tool where the hands
// have come to. The animator stays the only thing that turns a joint.
//
// The frame a chore is written in: from the spot the feet stand on, y up, z
// the way the body faces, and +x the body's own LEFT (as the rigs are built:
// arm 0, at -x, is the right arm). A chore done sitting is written from the
// hip joint instead (`seated`).
//
// To add a chore: one entry in CHORES (and a tool in TOOLS, if it wants a new
// one), then look at it on the bench: scripts/bench/chore.html.

const TAU = Math.PI * 2;
const R = 0; // the right arm
const L = 1; // the left

// ---------- the tools ----------
// A tool is built once, the first time its chore is taken up, for a body of
// shoulder height 1 (the layer scales it). How it is carried is its `mode`:
//   shaft    a long tool held in both hands: built along +z from the rear hand's grip, its head at the far
//            end, its working side toward -y; laid each step through the two hands
//   hand     a small thing in one fist (`arm`), fixed to the forearm: built from the fist, running on along the
//            forearm's own line (-y), +z ahead of the knuckles as the arm hangs
//   plumb    in one fist, but hanging true whatever the arm does (a pail, a basket, a staff carried)
//   planted  a staff stood on the ground before him, a hand on its head: laid from `foot` to that hand
//   held     a vessel between both hands, tipped by the pose's `tip`

const wood = (len, r = 0.016) => cyl(r, r * 1.15, len, 5);

function shaft(len, back, head) {
  const g = new THREE.Group();
  g.add(mesh(wood(len), WOOD_PALE, { z: len / 2 - back, rx: Math.PI / 2 }));
  head?.(g, len - back);
  return g;
}

const TOOLS = {
  hoe: () => ({ mode: 'shaft', group: shaft(1.26, 0.14, (g, z) => g.add(mesh(box(0.15, 0.14, 0.022), IRON, { y: -0.07, z }))) }),
  spade: () => ({
    mode: 'shaft',
    group: shaft(0.98, 0.04, (g, z) => {
      g.add(mesh(box(0.15, 0.022, 0.24), WOOD, { z: z + 0.1 })); // a wooden blade…
      g.add(mesh(box(0.16, 0.026, 0.06), IRON, { z: z + 0.22 })); // …shod with iron
      g.add(mesh(box(0.13, 0.03, 0.03), WOOD_PALE, { z: -0.04 })); // the handle across its head
    }),
  }),
  rake: () => ({
    mode: 'shaft',
    group: shaft(1.42, 0.12, (g, z) => {
      g.add(mesh(box(0.46, 0.035, 0.035), WOOD, { z }));
      for (let i = 0; i < 6; i++) g.add(mesh(box(0.018, 0.09, 0.018), WOOD_DARK, { x: -0.2 + i * 0.08, y: -0.055, z, shadow: false }));
    }),
  }),
  fork: () => ({
    mode: 'shaft',
    group: shaft(1.36, 0.12, (g, z) => {
      g.add(mesh(box(0.2, 0.03, 0.03), WOOD_DARK, { z }));
      for (const s of [-1, 1]) g.add(mesh(box(0.024, 0.024, 0.3), WOOD_DARK, { x: s * 0.085, z: z + 0.15 }));
    }),
  }),
  besom: () => ({
    mode: 'shaft',
    group: shaft(1.0, 0.1, (g, z) => {
      g.add(mesh(new THREE.ConeGeometry(0.1, 0.34, 6), 0x7a6238, { z: z + 0.13, rx: -Math.PI / 2 }));
      g.add(mesh(cyl(0.045, 0.045, 0.035, 6), 0x8a6d43, { z: z - 0.02, rx: Math.PI / 2, shadow: false }));
    }),
  }),
  pole: () => ({ mode: 'shaft', group: shaft(1.5, 0.16, (g, z) => g.add(mesh(wood(0.3, 0.02), 0x2a2522, { z: z - 0.12, rx: Math.PI / 2 }))) }), // charred at its end
  peel: () => ({ mode: 'shaft', group: shaft(1.4, 0.14, (g, z) => g.add(mesh(box(0.26, 0.02, 0.32), WOOD_PALE, { z: z + 0.12 }))) }),
  paddle: () => ({
    mode: 'shaft',
    group: shaft(1.34, 0.42, (g, z) => {
      g.add(mesh(box(0.13, 0.03, 0.3), WOOD_PALE, { z: z + 0.1 }));
      g.add(mesh(box(0.2, 0.035, 0.035), WOOD_PALE, { z: -0.42 })); // the handle across its head
    }),
  }),
  dash: () => ({ mode: 'shaft', group: shaft(0.95, 0.08) }), // the churn's own: its foot is down in the cream
  axe: () => ({
    mode: 'shaft',
    group: shaft(0.72, 0.1, (g, z) => {
      g.add(mesh(box(0.03, 0.13, 0.17), IRON, { y: -0.05, z: z - 0.03 }));
    }),
  }),
  // the yard's rope, drawn down hand over hand (the well's)
  rope: () => {
    const g = new THREE.Group();
    g.add(mesh(wood(1.6, 0.011), ROPE, { z: 0.5, rx: Math.PI / 2 })); // down into the shaft, and a little slack behind her hands
    return { mode: 'shaft', group: g };
  },
  staff: () => ({ mode: 'planted', arm: R, group: shaft(1.0, 0, null), len: 1.0 }),
  crook: () => ({
    mode: 'planted',
    arm: R,
    len: 1.0,
    group: shaft(1.0, 0, (g, z) => {
      g.add(mesh(box(0.03, 0.03, 0.1), WOOD_PALE, { y: 0.02, z: z + 0.04 }));
      g.add(mesh(box(0.03, 0.09, 0.03), WOOD_PALE, { y: -0.03, z: z + 0.09 }));
    }),
  }),
  // A scholar's staff, taller than she is, with a lantern hung from a crook at its head (Dame Idonea's: she
  // walks a dark house with it). Planted as a staff is, her right hand on it: the planted frame runs z from the foot
  // (0) to that hand (1) — stretched to it — so the shaft built on to z 2 stands about twice her hand's height, over
  // her head. In that frame +x is her LEFT and -y is before her: the crook curls out to her right and a little
  // forward, so the lantern hangs beside her face and not before it. Its horn panes are unlit (a light burns in
  // them, as the village's windows and flames are drawn): one draw more while the staff is in her hand.
  lanternStaff: () => {
    const g = new THREE.Group();
    const STAFF = 0x4a3b2c; // old oak, dark with handling
    g.add(mesh(cyl(0.016, 0.021, 2.0, 6), STAFF, { z: 1.0, rx: Math.PI / 2 }));
    g.add(mesh(cyl(0.024, 0.024, 0.05, 6), IRON, { z: 0.025, rx: Math.PI / 2 })); // an iron ferrule at its foot
    // the crook: four short lengths curling out to her right, over, and down to a hook
    const joint = (a, b, r = 0.015) => {
      const from = new THREE.Vector3(...a);
      const to = new THREE.Vector3(...b);
      const m = mesh(cyl(r, r, from.distanceTo(to) + r, 5), STAFF);
      m.position.copy(from).add(to).multiplyScalar(0.5);
      m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), to.sub(from).normalize());
      g.add(m);
    };
    const crook = [[0, 0, 1.99], [-0.06, -0.01, 2.07], [-0.15, -0.03, 2.1], [-0.23, -0.045, 2.065], [-0.26, -0.05, 2.0]];
    for (let i = 0; i + 1 < crook.length; i++) joint(crook[i], crook[i + 1], 0.016 - i * 0.001);
    // the lantern, hung by a ring from the hook (from the top down: ring, a pointed cap, the rim, four horn panes in an
    // iron frame, its foot). Every piece of wood and iron throws its shadow, so that bake() folds them all into ONE mesh.
    const [lx, ly] = [-0.26, -0.05];
    const LZ = 1.86; // the middle of its panes
    g.add(mesh(new THREE.TorusGeometry(0.016, 0.004, 4, 8), IRON, { x: lx, y: ly, z: LZ + 0.125, rx: Math.PI / 2 }));
    g.add(mesh(new THREE.ConeGeometry(0.062, 0.055, 4), IRON, { x: lx, y: ly, z: LZ + 0.0825, rx: Math.PI / 2, ry: Math.PI / 4 }));
    g.add(mesh(box(0.09, 0.09, 0.01), IRON, { x: lx, y: ly, z: LZ + 0.05 })); // the rim under the cap
    g.add(mesh(box(0.09, 0.09, 0.014), IRON, { x: lx, y: ly, z: LZ - 0.052 })); // its foot
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) g.add(mesh(box(0.01, 0.01, 0.114), IRON, { x: lx + sx * 0.041, y: ly + sy * 0.041, z: LZ - 0.002 }));
    const panes = new THREE.Mesh(box(0.074, 0.074, 0.09), new THREE.MeshBasicMaterial({ color: 0xf0c470 }));
    panes.position.set(lx, ly, LZ);
    panes.name = 'lantern-panes';
    g.add(panes);
    return { mode: 'planted', arm: R, group: g, len: 1.0, lantern: { x: lx, y: ly, z: LZ } };
  },
  mallet: () => {
    const g = new THREE.Group();
    g.add(mesh(wood(0.26), WOOD_PALE, { y: -0.1, z: 0.02, rx: 0.15 }));
    g.add(mesh(cyl(0.05, 0.05, 0.15, 6), WOOD, { y: -0.22, z: 0.04, rz: Math.PI / 2 }));
    return { mode: 'hand', arm: R, group: g };
  },
  knife: () => {
    const g = new THREE.Group();
    g.add(mesh(box(0.02, 0.13, 0.028), IRON, { y: -0.09, z: 0.02 }));
    return { mode: 'hand', arm: R, group: g };
  },
  stick: () => {
    const g = new THREE.Group();
    g.add(mesh(wood(0.34, 0.013), 0xb59a68, { y: -0.03, z: 0.03, rx: Math.PI / 2 - 0.5 }));
    return { mode: 'hand', arm: L, group: g };
  },
  switch: () => {
    const g = new THREE.Group();
    g.add(mesh(wood(0.9, 0.009), 0x8a6f4c, { y: -0.4, z: 0.1, rx: 0.25 }));
    return { mode: 'hand', arm: R, group: g };
  },
  float: () => {
    const g = new THREE.Group();
    g.add(mesh(box(0.15, 0.022, 0.1), WOOD_PALE, { y: -0.06, z: 0.02 })); // a board to lay the daub on with
    return { mode: 'hand', arm: R, group: g };
  },
  brush: () => {
    const g = new THREE.Group();
    g.add(mesh(wood(0.16, 0.014), WOOD_PALE, { y: -0.08, z: 0.02 }));
    g.add(mesh(box(0.09, 0.07, 0.05), 0xe8e2d0, { y: -0.19, z: 0.02 })); // its bristles, white with lime
    return { mode: 'hand', arm: R, group: g };
  },
  hawk: () => {
    const g = new THREE.Group();
    g.add(mesh(box(0.2, 0.018, 0.2), WOOD, { y: 0.03 }));
    g.add(mesh(cyl(0.07, 0.085, 0.05, 6), 0x8c7a5c, { y: 0.06 })); // a lump of daub on it
    return { mode: 'plumb', arm: L, group: g };
  },
  pail: () => {
    const g = new THREE.Group();
    g.add(mesh(cyl(0.11, 0.09, 0.2, 8), WOOD_PALE, { y: -0.2 }));
    g.add(mesh(cyl(0.114, 0.114, 0.025, 8), 0x76592f, { y: -0.16, shadow: false }));
    g.add(mesh(cyl(0.098, 0.098, 0.012, 8), 0x4f6f78, { y: -0.105, shadow: false })); // the water in it
    for (const s of [-1, 1]) g.add(mesh(box(0.012, 0.1, 0.012), ROPE, { x: s * 0.1, y: -0.06, shadow: false }));
    return { mode: 'plumb', arm: R, group: g };
  },
  basket: () => {
    const g = new THREE.Group();
    g.add(mesh(cyl(0.15, 0.11, 0.15, 8), 0xa98a55, { y: -0.13 }));
    g.add(mesh(cyl(0.156, 0.156, 0.025, 8), 0x8f7342, { y: -0.06 }));
    return { mode: 'plumb', arm: L, group: g };
  },
  // a pail in both hands, to be tipped
  swill: () => {
    const g = new THREE.Group();
    g.add(mesh(cyl(0.12, 0.1, 0.22, 8), WOOD_PALE, { y: -0.02 }));
    g.add(mesh(cyl(0.124, 0.124, 0.025, 8), 0x76592f, { y: 0.03, shadow: false }));
    return { mode: 'held', group: g };
  },
  staffInHand: () => {
    const g = new THREE.Group();
    g.add(mesh(wood(1.3), WOOD_PALE, { y: 0.08 }));
    return { mode: 'plumb', arm: R, group: g };
  },
};

// ---------- the chores ----------
// A chore is a round, `period` seconds long, through `keys` — each a moment t
// (0…1) of the round, and where things are at it; between two keys the body
// goes smoothly ('in': gathering speed into the next, as a blow does).
//   two free hands:  R: [x, y, z], L: [x, y, z]   (leave one out and that hand is left to itself)
//   a shaft:         g: [x, y, z] the rear hand's grip, aim: [pitch, yaw] how the shaft runs on from it —
//                    pitch below level (negative: up), yaw toward the body's left
// …and at any key: lean (the back, radians forward), crouch (the knees, 0…1), twist (the shoulders, toward the
// left), tip (a held vessel, forward).
// Also:  tool / tools   what is in hand (TOOLS)        rear, gap   which arm has the shaft's rear grip; hands apart
//        seated         done sitting, written from the hip joint    walks   kept up on the move (a thing carried)
//        quick          the hands keep hard to the round (a blow)   hit     { t, sound }: a blow lands at t
const CHORES = {
  hoe: {
    period: 1.9, tool: 'hoe', rear: R, gap: 0.3, quick: true, hit: { t: 0.3, sound: 'hoe' },
    keys: [
      { t: 0, g: [-0.06, 1.0, 0.02], aim: [-0.32, 0], lean: 0.08, e: 'in' },
      { t: 0.3, g: [-0.06, 0.84, 0.12], aim: [0.72, 0], lean: 0.42, crouch: 0.15 },
      { t: 0.42, g: [-0.06, 0.84, 0.12], aim: [0.72, 0], lean: 0.42, crouch: 0.15 },
      { t: 0.68, g: [-0.06, 0.96, -0.04], aim: [0.95, 0], lean: 0.26, crouch: 0.05 },
      { t: 0.86, g: [-0.06, 1.0, 0], aim: [0.2, 0], lean: 0.12 },
    ],
  },
  dig: {
    period: 3.0, tool: 'spade', rear: R, gap: 0.34, hit: { t: 0.18, sound: 'hoe' },
    keys: [
      { t: 0, g: [-0.08, 0.98, 0.0], aim: [1.15, 0.05], lean: 0.18, e: 'in' },
      { t: 0.18, g: [-0.08, 0.86, 0.06], aim: [1.2, 0.05], lean: 0.36, crouch: 0.2 },
      { t: 0.34, g: [-0.1, 0.7, -0.04], aim: [0.92, 0.05], lean: 0.42, crouch: 0.3 },
      { t: 0.56, g: [-0.1, 0.78, 0.02], aim: [0.42, 0.25], lean: 0.25, crouch: 0.1 },
      { t: 0.72, g: [-0.06, 0.84, 0.0], aim: [0.3, 0.95], lean: 0.18, twist: 0.45 },
      { t: 0.88, g: [-0.08, 0.95, 0.0], aim: [0.8, 0.3], lean: 0.18 },
    ],
  },
  rake: {
    period: 2.3, tool: 'rake', rear: R, gap: 0.34,
    keys: [
      { t: 0, g: [-0.06, 0.9, 0.16], aim: [0.52, 0], lean: 0.36, crouch: 0.1 },
      { t: 0.5, g: [-0.06, 0.99, -0.06], aim: [0.84, 0], lean: 0.14 },
      { t: 0.7, g: [-0.06, 1.0, 0.0], aim: [0.4, 0], lean: 0.16 },
    ],
  },
  // a pole thrust into a low fire-hole and drawn back (the kiln's stoke hole)
  stoke: {
    period: 2.8, tool: 'pole', rear: R, gap: 0.36,
    keys: [
      { t: 0, g: [-0.1, 0.74, -0.14], aim: [0.2, 0.04], lean: 0.3, crouch: 0.3 },
      { t: 0.3, g: [-0.08, 0.7, 0.16], aim: [0.2, 0.0], lean: 0.5, crouch: 0.4 },
      { t: 0.45, g: [-0.08, 0.7, 0.12], aim: [0.24, 0.1], lean: 0.5, crouch: 0.4 },
      { t: 0.6, g: [-0.08, 0.7, 0.16], aim: [0.2, -0.08], lean: 0.5, crouch: 0.4 },
      { t: 0.8, g: [-0.1, 0.74, -0.14], aim: [0.2, 0.04], lean: 0.3, crouch: 0.3 },
    ],
  },
  // the baker's peel run into the oven's mouth and brought out
  peel: {
    period: 3.6, tool: 'peel', rear: R, gap: 0.38,
    keys: [
      { t: 0, g: [-0.1, 0.86, -0.2], aim: [0.02, 0], lean: 0.16 },
      { t: 0.3, g: [-0.08, 0.84, 0.14], aim: [0.04, 0], lean: 0.4, crouch: 0.15 },
      { t: 0.5, g: [-0.08, 0.84, 0.14], aim: [0.0, 0], lean: 0.4, crouch: 0.15 },
      { t: 0.8, g: [-0.1, 0.86, -0.2], aim: [0.02, 0], lean: 0.16 },
    ],
  },
  // hay taken up on a fork and pitched over
  fork: {
    period: 3.0, tool: 'fork', rear: R, gap: 0.36,
    keys: [
      { t: 0, g: [-0.1, 0.9, 0.0], aim: [0.5, -0.2], lean: 0.2, e: 'in' },
      { t: 0.2, g: [-0.12, 0.82, 0.08], aim: [0.76, -0.3], lean: 0.4, crouch: 0.15 },
      { t: 0.45, g: [-0.1, 0.92, 0.0], aim: [0.12, -0.1], lean: 0.2 },
      { t: 0.64, g: [-0.04, 1.02, 0.06], aim: [-0.5, 0.5], lean: 0.02, twist: 0.4 },
      { t: 0.78, g: [-0.04, 1.0, 0.06], aim: [-0.2, 0.55], lean: 0.08, twist: 0.4 },
    ],
  },
  sweep: {
    period: 1.4, tool: 'besom', rear: R, gap: 0.32,
    keys: [
      { t: 0, g: [-0.14, 0.92, 0.0], aim: [0.98, -0.42], lean: 0.24, twist: -0.3 },
      { t: 0.5, g: [-0.02, 0.92, 0.02], aim: [0.98, 0.42], lean: 0.24, twist: 0.3 },
    ],
  },
  // a paddle worked round in a vat that stands before her
  stir: {
    period: 2.6, tool: 'paddle', rear: R, gap: 0.3,
    keys: [
      { t: 0, g: [-0.3, 0.96, 0.3], aim: [0.86, 0.3], lean: 0.3 },
      { t: 0.25, g: [-0.22, 0.96, 0.22], aim: [0.74, 0.02], lean: 0.24, e: 'lin' },
      { t: 0.5, g: [-0.12, 0.96, 0.3], aim: [0.86, -0.22], lean: 0.3, e: 'lin' },
      { t: 0.75, g: [-0.22, 0.96, 0.38], aim: [0.98, 0.04], lean: 0.36, e: 'lin' },
    ],
  },
  // the dash of a churn that stands before her, up and down
  churn: {
    period: 0.95, tool: 'dash', rear: R, gap: 0.17, quick: true,
    keys: [
      { t: 0, g: [-0.02, 1.02, 0.42], aim: [1.5, 0], lean: 0.24 },
      { t: 0.5, g: [-0.02, 0.8, 0.42], aim: [1.5, 0], lean: 0.34, crouch: 0.1 },
    ],
  },
  // a log split on a block that stands before him
  chop: {
    period: 2.6, tool: 'axe', rear: R, gap: 0.26, quick: true, hit: { t: 0.46, sound: 'chop' },
    keys: [
      { t: 0, g: [-0.05, 0.86, 0.12], aim: [-0.25, 0], lean: 0.12 },
      { t: 0.32, g: [-0.04, 1.2, 0.0], aim: [-1.7, 0], lean: -0.06, e: 'in' },
      { t: 0.46, g: [-0.05, 0.8, 0.2], aim: [0.52, 0], lean: 0.46, crouch: 0.25 },
      { t: 0.62, g: [-0.05, 0.8, 0.2], aim: [0.52, 0], lean: 0.46, crouch: 0.25 },
      { t: 0.84, g: [-0.05, 0.86, 0.12], aim: [-0.25, 0], lean: 0.12 },
    ],
  },
  // a beam dressed with short strokes of the axe, at the waist
  hew: {
    period: 1.35, tool: 'axe', rear: R, gap: 0.24, quick: true, hit: { t: 0.42, sound: 'chop' },
    keys: [
      { t: 0, g: [-0.12, 1.02, 0.06], aim: [-0.7, 0.12], lean: 0.2, e: 'in' },
      { t: 0.42, g: [-0.12, 0.86, 0.2], aim: [0.62, 0.12], lean: 0.42, crouch: 0.1 },
      { t: 0.6, g: [-0.12, 0.86, 0.2], aim: [0.62, 0.12], lean: 0.42, crouch: 0.1 },
    ],
  },
  // a mallet on the work before him, the other hand steadying it
  hammer: {
    period: 1.7, tool: 'mallet', quick: true, hit: { t: 0.3, sound: 'tap' },
    keys: [
      { t: 0, R: [-0.17, 1.14, 0.3], L: [0.08, 0.74, 0.36], lean: 0.26, e: 'in' },
      { t: 0.3, R: [-0.08, 0.82, 0.4], L: [0.08, 0.74, 0.36], lean: 0.36 },
      { t: 0.4, R: [-0.14, 1.02, 0.34], L: [0.08, 0.74, 0.36], lean: 0.3, e: 'in' },
      { t: 0.58, R: [-0.08, 0.82, 0.4], L: [0.08, 0.74, 0.36], lean: 0.36 },
      { t: 0.75, R: [-0.12, 0.9, 0.36], L: [0.1, 0.76, 0.36], lean: 0.33 },
    ],
  },
  // the same, low: at a wheel or a yoke on the ground
  tinker: {
    period: 1.9, tool: 'mallet', quick: true, hit: { t: 0.3, sound: 'tap' },
    keys: [
      { t: 0, R: [-0.2, 0.74, 0.24], L: [0.1, 0.42, 0.42], lean: 0.62, crouch: 0.85, e: 'in' },
      { t: 0.3, R: [-0.08, 0.46, 0.44], L: [0.1, 0.42, 0.42], lean: 0.7, crouch: 0.85 },
      { t: 0.42, R: [-0.16, 0.64, 0.3], L: [0.1, 0.42, 0.42], lean: 0.64, crouch: 0.85, e: 'in' },
      { t: 0.6, R: [-0.08, 0.46, 0.44], L: [0.1, 0.42, 0.42], lean: 0.7, crouch: 0.85 },
      { t: 0.8, R: [-0.14, 0.52, 0.4], L: [0.12, 0.45, 0.4], lean: 0.66, crouch: 0.85 },
    ],
  },
  // dough, clay or curd worked on a board at the waist
  knead: {
    period: 1.3,
    keys: [
      { t: 0, R: [-0.1, 0.8, 0.3], L: [0.1, 0.74, 0.42], lean: 0.36 },
      { t: 0.5, R: [-0.1, 0.74, 0.42], L: [0.1, 0.8, 0.3], lean: 0.4 },
    ],
  },
  // a thing set down low before him, and squared: a pot on its drying board, a cheese, a sheaf
  setdown: {
    period: 3.6,
    keys: [
      { t: 0, R: [-0.12, 0.8, 0.3], L: [0.12, 0.8, 0.3], lean: 0.14 },
      { t: 0.3, R: [-0.12, 0.4, 0.46], L: [0.12, 0.4, 0.46], lean: 0.8, crouch: 0.65 },
      { t: 0.45, R: [-0.16, 0.38, 0.44], L: [0.08, 0.42, 0.48], lean: 0.82, crouch: 0.65 },
      { t: 0.6, R: [-0.08, 0.42, 0.48], L: [0.16, 0.38, 0.44], lean: 0.8, crouch: 0.65 },
      { t: 0.82, R: [-0.12, 0.8, 0.3], L: [0.12, 0.8, 0.3], lean: 0.14 },
    ],
  },
  // a board wiped down with a cloth
  wipe: {
    period: 2.2,
    keys: [
      { t: 0, R: [-0.24, 0.8, 0.36], L: [0.14, 0.78, 0.3], lean: 0.3 },
      { t: 0.25, R: [-0.08, 0.8, 0.46], L: [0.14, 0.78, 0.3], lean: 0.36 },
      { t: 0.5, R: [0.06, 0.8, 0.38], L: [0.14, 0.78, 0.3], lean: 0.32, twist: 0.15 },
      { t: 0.75, R: [-0.1, 0.8, 0.3], L: [0.14, 0.78, 0.3], lean: 0.28 },
    ],
  },
  // corn thrown to the fowl from a gathered apron
  scatter: {
    period: 2.8,
    keys: [
      { t: 0, R: [0.02, 0.76, 0.2], L: [0.1, 0.73, 0.2], lean: 0.1 },
      { t: 0.22, R: [0.02, 0.76, 0.2], L: [0.1, 0.73, 0.2], lean: 0.1, e: 'in' },
      { t: 0.42, R: [-0.46, 0.9, 0.36], L: [0.1, 0.73, 0.2], lean: 0.16, twist: -0.4 },
      { t: 0.6, R: [-0.34, 0.72, 0.32], L: [0.1, 0.73, 0.2], lean: 0.12, twist: -0.2 },
    ],
  },
  // stooped to the ground: windfalls, weeds, herbs — one hand picks, the other holds what is picked
  gather: {
    period: 2.6, tool: 'basket',
    keys: [
      { t: 0, R: [-0.14, 0.52, 0.4], L: [0.22, 0.52, 0.2], lean: 0.8, crouch: 0.7 },
      { t: 0.3, R: [-0.16, 0.16, 0.5], L: [0.22, 0.5, 0.2], lean: 1.0, crouch: 0.9 },
      { t: 0.42, R: [-0.1, 0.18, 0.46], L: [0.22, 0.5, 0.2], lean: 1.0, crouch: 0.9 },
      { t: 0.7, R: [0.12, 0.5, 0.26], L: [0.22, 0.52, 0.2], lean: 0.8, crouch: 0.7 },
    ],
  },
  // both hands up at something overhead: herbs hung to dry, a cheese turned, fruit picked
  reach: {
    period: 2.4,
    keys: [
      { t: 0, R: [-0.14, 1.3, 0.3], L: [0.12, 1.24, 0.3], lean: -0.04 },
      { t: 0.3, R: [-0.1, 1.34, 0.32], L: [0.14, 1.22, 0.28], lean: -0.05 },
      { t: 0.6, R: [-0.16, 1.26, 0.3], L: [0.1, 1.3, 0.32], lean: -0.04 },
    ],
  },
  // …and at the height of her chest: washing spread on a hedge, a skep looked into
  tend: {
    period: 2.8,
    keys: [
      { t: 0, R: [-0.16, 0.86, 0.4], L: [0.14, 0.84, 0.4], lean: 0.26 },
      { t: 0.3, R: [-0.24, 0.9, 0.42], L: [0.1, 0.82, 0.38], lean: 0.3 },
      { t: 0.65, R: [-0.12, 0.82, 0.38], L: [0.22, 0.9, 0.42], lean: 0.28 },
    ],
  },
  // daub laid on a wall before him with a float, off a board in the other hand
  daub: {
    period: 2.0, tools: ['float', 'hawk'],
    keys: [
      { t: 0, R: [-0.02, 0.8, 0.32], L: [0.2, 0.76, 0.26], lean: 0.1 },
      { t: 0.2, R: [-0.3, 0.74, 0.44], L: [0.2, 0.76, 0.26], lean: 0.16 },
      { t: 0.55, R: [-0.12, 1.2, 0.44], L: [0.2, 0.76, 0.26], lean: 0.08 },
      { t: 0.8, R: [-0.26, 0.96, 0.44], L: [0.2, 0.76, 0.26], lean: 0.12 },
    ],
  },
  // limewash, brushed on
  limewash: {
    period: 1.7, tool: 'brush',
    keys: [
      { t: 0, R: [-0.24, 0.7, 0.44], L: [0.18, 0.62, 0.06], lean: 0.14 },
      { t: 0.5, R: [-0.14, 1.24, 0.44], L: [0.18, 0.62, 0.06], lean: 0.04 },
    ],
  },
  // a beast's flank rubbed down with the flat of the hand
  groom: {
    period: 1.8,
    keys: [
      { t: 0, R: [-0.3, 0.9, 0.4], L: [0.14, 0.86, 0.38], lean: 0.2 },
      { t: 0.5, R: [0.0, 0.84, 0.44], L: [0.14, 0.86, 0.38], lean: 0.24 },
    ],
  },
  // the well's rope drawn up out of the shaft before her, a pull at a time
  haul: {
    period: 1.8, tool: 'rope', rear: R, gap: 0.26,
    keys: [
      { t: 0, g: [-0.03, 0.8, 0.3], aim: [1.02, 0], lean: 0.42, crouch: 0.2, e: 'in' },
      { t: 0.45, g: [-0.03, 1.1, 0.2], aim: [1.02, 0], lean: 0.12 },
      { t: 0.6, g: [-0.03, 1.1, 0.2], aim: [1.02, 0], lean: 0.12 },
    ],
  },
  // a hand quern turned on the ground: one hand to the handle, round and round, the other feeding the eye
  grind: {
    period: 1.5,
    keys: [
      { t: 0, R: [-0.2, 0.36, 0.46], L: [0.1, 0.4, 0.44], lean: 0.74, crouch: 0.9, e: 'lin' },
      { t: 0.25, R: [-0.08, 0.36, 0.58], L: [0.1, 0.4, 0.44], lean: 0.8, crouch: 0.9, e: 'lin' },
      { t: 0.5, R: [0.04, 0.36, 0.46], L: [0.1, 0.4, 0.44], lean: 0.74, crouch: 0.9, e: 'lin' },
      { t: 0.75, R: [-0.08, 0.36, 0.34], L: [0.1, 0.4, 0.44], lean: 0.7, crouch: 0.9, e: 'lin' },
    ],
  },
  // a pail lifted in both hands and tipped out before him
  pour: {
    period: 4.2, tool: 'swill',
    keys: [
      { t: 0, R: [-0.13, 0.7, 0.3], L: [0.13, 0.7, 0.3], lean: 0.2, tip: 0 },
      { t: 0.25, R: [-0.13, 0.82, 0.4], L: [0.13, 0.82, 0.4], lean: 0.3, tip: 0.2 },
      { t: 0.45, R: [-0.13, 0.74, 0.48], L: [0.13, 0.74, 0.48], lean: 0.42, crouch: 0.15, tip: 1.5 },
      { t: 0.7, R: [-0.13, 0.74, 0.48], L: [0.13, 0.74, 0.48], lean: 0.42, crouch: 0.15, tip: 1.6 },
      { t: 0.85, R: [-0.13, 0.72, 0.34], L: [0.13, 0.72, 0.34], lean: 0.24, tip: 0.1 },
    ],
  },
  // rods wound in and out of the stakes of a hurdle that stands before him
  weave: {
    period: 1.8,
    keys: [
      { t: 0, R: [-0.24, 0.96, 0.44], L: [0.1, 0.9, 0.3], lean: 0.2 },
      { t: 0.5, R: [-0.1, 0.9, 0.3], L: [0.24, 0.96, 0.44], lean: 0.2 },
    ],
  },
  // leaning on a staff stood before him, a hand on its head, looking out over his beasts
  lean: {
    period: 7, tool: 'staff',
    keys: [
      { t: 0, R: [-0.06, 0.98, 0.34], L: [0.0, 0.94, 0.33], lean: 0.14, twist: 0.06 },
      { t: 0.5, R: [-0.06, 0.98, 0.34], L: [0.0, 0.94, 0.33], lean: 0.18, twist: -0.06 },
    ],
  },
  crook: {
    period: 7, tool: 'crook',
    keys: [
      { t: 0, R: [-0.06, 0.98, 0.34], L: [0.0, 0.94, 0.33], lean: 0.14, twist: 0.06 },
      { t: 0.5, R: [-0.06, 0.98, 0.34], L: [0.0, 0.94, 0.33], lean: 0.18, twist: -0.06 },
    ],
  },
  // hands on his hips, looking the work over (the reeve's own chore)
  oversee: {
    period: 6,
    keys: [
      { t: 0, R: [-0.21, 0.6, -0.04], L: [0.21, 0.6, -0.04], lean: -0.03, twist: 0.1 },
      { t: 0.5, R: [-0.21, 0.6, -0.04], L: [0.21, 0.6, -0.04], lean: 0.0, twist: -0.1 },
    ],
  },
  // a tally stick notched with the knife, standing
  tally: {
    period: 2.4, tools: ['knife', 'stick'],
    keys: [
      { t: 0, R: [-0.06, 0.84, 0.3], L: [0.07, 0.8, 0.3], lean: 0.12 },
      { t: 0.2, R: [-0.02, 0.8, 0.32], L: [0.07, 0.8, 0.3], lean: 0.14, e: 'in' },
      { t: 0.32, R: [-0.1, 0.76, 0.28], L: [0.07, 0.8, 0.3], lean: 0.14 },
      { t: 0.5, R: [-0.02, 0.8, 0.32], L: [0.07, 0.8, 0.3], lean: 0.14, e: 'in' },
      { t: 0.62, R: [-0.1, 0.76, 0.28], L: [0.07, 0.8, 0.3], lean: 0.14 },
    ],
  },
  // a stick whittled, sitting: the knife sent away from him down its length
  whittle: {
    period: 1.6, tools: ['knife', 'stick'], seated: true,
    keys: [
      { t: 0, R: [-0.06, 0.24, 0.24], L: [0.07, 0.2, 0.3], lean: 0.18 },
      { t: 0.35, R: [0.02, 0.16, 0.38], L: [0.07, 0.2, 0.3], lean: 0.22 },
      { t: 0.6, R: [-0.06, 0.24, 0.24], L: [0.07, 0.2, 0.3], lean: 0.18 },
    ],
  },
  // straw coiled and bound, sitting: a skep, a basket, a net mended
  plait: {
    period: 2.2, seated: true,
    keys: [
      { t: 0, R: [-0.1, 0.2, 0.28], L: [0.1, 0.18, 0.3], lean: 0.2 },
      { t: 0.3, R: [-0.02, 0.26, 0.32], L: [0.1, 0.18, 0.3], lean: 0.24 },
      { t: 0.6, R: [-0.14, 0.22, 0.34], L: [0.08, 0.2, 0.28], lean: 0.22 },
    ],
  },
  // spinning with the distaff, on her feet: the spindle set turning at her thigh, the thread drawn out as it falls
  spin: {
    period: 4.2, custom: 'spin',
    keys: [
      { t: 0, R: [-0.17, 0.62, 0.14], L: [0.17, 1.06, 0.22], lean: 0.02, e: 'in' },
      { t: 0.1, R: [-0.2, 0.58, 0.2], L: [0.17, 1.06, 0.22], lean: 0.03 },
      { t: 0.24, R: [-0.02, 1.0, 0.26], L: [0.17, 1.06, 0.22], lean: 0.02 },
      { t: 0.7, R: [-0.2, 0.84, 0.3], L: [0.17, 1.06, 0.22], lean: 0.02 },
      { t: 0.9, R: [-0.2, 0.7, 0.2], L: [0.17, 1.06, 0.22], lean: 0.02 },
    ],
  },
  // ---------- the masters' (src/ascent/bodies.js says what each stands before) ----------
  // A book open on a lectern before her: her hands on its two pages, and every so often the right page turned — taken
  // up by its outer corner, lifted over the spine and laid down on the left — her left hand making room for it.
  read: {
    period: 7,
    keys: [
      { t: 0, R: [-0.1, 0.9, 0.34], L: [0.12, 0.9, 0.34], lean: 0.26 },
      { t: 0.6, R: [-0.1, 0.9, 0.34], L: [0.12, 0.9, 0.34], lean: 0.26 },
      { t: 0.66, R: [-0.14, 0.905, 0.36], L: [0.12, 0.9, 0.34], lean: 0.27, e: 'in' },
      { t: 0.72, R: [-0.02, 0.98, 0.37], L: [0.15, 0.9, 0.33], lean: 0.24 },
      { t: 0.8, R: [0.06, 0.91, 0.35], L: [0.15, 0.9, 0.33], lean: 0.26 },
      { t: 0.9, R: [-0.1, 0.9, 0.34], L: [0.12, 0.9, 0.34], lean: 0.26 },
    ],
  },
  // Standing with her lantern staff, leaning into it a little: her right hand on it at her waist, the staff planted
  // beside her right foot and a little before it — never before her, where a lectern or a table stands — her left
  // hand left to itself (folded at her girdle). The lantern hangs a long arm out to her right, at her head's height.
  staffLean: {
    period: 7, tool: 'lanternStaff',
    keys: [
      { t: 0, R: [-0.24, 0.78, 0.16], lean: 0.05, twist: -0.03 },
      { t: 0.5, R: [-0.24, 0.785, 0.17], lean: 0.07, twist: -0.06 },
    ],
  },
  // A peg tapped home in the work on his table (a small engine) with a mallet: one blow, then a look at the work, his
  // left hand on the table beside it, steadying it. The village's `hammer` swings its mallet up past the face of a man
  // as stooped as Master Gervase; this keeps it low and before him, and brings the head down on the work, not the fist.
  peg: {
    period: 1.5, tool: 'mallet', quick: true, hit: { t: 0.2, sound: 'tap' },
    keys: [
      { t: 0, R: [-0.2, 0.9, 0.44], L: [0.18, 0.7, 0.5], lean: 0.34, e: 'in' },
      { t: 0.2, R: [-0.1, 0.76, 0.42], L: [0.18, 0.7, 0.5], lean: 0.4 },
      { t: 0.32, R: [-0.11, 0.8, 0.4], L: [0.18, 0.7, 0.5], lean: 0.38 },
      { t: 0.7, R: [-0.11, 0.8, 0.4], L: [0.18, 0.7, 0.5], lean: 0.36 },
    ],
  },
  // Three raps of the right fist on a face before him — a door, a stone — as the player's own knock: 0.2 s apart, with
  // its ONE hit at the first, whose sound is the game's knock (sfx.knock: three raps 0.2 s apart). So one round is the
  // whole knock; hold it a round (choreIs('knock').period) and let it go. The fist is raised and held a breath — long
  // enough for a man who was standing at his ease to be wholly in the pose (the layer eases a chore in over ~0.8 s), so
  // the first rap lands as hard as the last — then raps, and comes down.
  knock: {
    period: 1.6, quick: true, hit: { t: 0.44, sound: 'knock' },
    keys: [
      { t: 0, R: [-0.15, 0.72, 0.22], lean: 0.03 },
      { t: 0.3, R: [-0.11, 1.05, 0.25], lean: 0.05 },
      { t: 0.38, R: [-0.11, 1.05, 0.25], lean: 0.05, e: 'in' },
      { t: 0.44, R: [-0.1, 1.05, 0.35], lean: 0.07 },
      { t: 0.5, R: [-0.11, 1.05, 0.27], lean: 0.06, e: 'in' },
      { t: 0.565, R: [-0.1, 1.05, 0.35], lean: 0.07 },
      { t: 0.625, R: [-0.11, 1.05, 0.27], lean: 0.06, e: 'in' },
      { t: 0.69, R: [-0.1, 1.05, 0.35], lean: 0.07 },
      { t: 0.78, R: [-0.12, 1.0, 0.25], lean: 0.05 },
      { t: 0.95, R: [-0.15, 0.72, 0.22], lean: 0.03 },
    ],
  },
  // ---------- things carried on the move ----------
  pail: { period: 1.2, tool: 'pail', walks: true, keys: [{ t: 0, R: [-0.25, 0.6, 0.03], lean: 0.02 }] },
  basket: { period: 1.2, tool: 'basket', walks: true, keys: [{ t: 0, L: [0.23, 0.74, 0.12] }] },
  stave: { period: 1.2, tool: 'staffInHand', walks: true, keys: [{ t: 0, R: [-0.24, 0.84, 0.2] }] },
};

export const CHORE_NAMES = Object.keys(CHORES);
export const choreIs = (name) => CHORES[name] ?? null;

const EASE = {
  io: (u) => u * u * (3 - 2 * u),
  in: (u) => u * u,
  lin: (u) => u,
};

// rig: { body, chest, arms } of a built figure · D: { H: how high its shoulders stand, upper, fore: its arm's
// two lengths, hip: its hip joint above the ground, standing }
export function createChores(rig, D) {
  const { body, chest, arms } = rig;
  const reach = D.upper + D.fore - 0.004;
  const tools = new Map(); // by name: { mode, group, arm, … } — built the first time each is wanted
  let name = null; // the chore in hand
  let def = null;
  let p = 0; // how far round it
  let k = 0; // how far into it, 0…1
  const pose = { hands: [new THREE.Vector3(), new THREE.Vector3()], has: [false, false], lean: 0, crouch: 0, twist: 0, tip: 0, quick: false, seated: false };
  const dir = new THREE.Vector3();
  const a = new THREE.Vector3();
  const b = new THREE.Vector3();
  const x = new THREE.Vector3();
  const y = new THREE.Vector3();
  const m4 = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const q2 = new THREE.Quaternion();
  const UP = new THREE.Vector3(0, 1, 0);
  const got = [new THREE.Vector3(), new THREE.Vector3()]; // where each hand has really come to (body frame)
  // spinning's own: the distaff under her arm, the spindle below her hand, and the thread between
  let spin = null;

  function tool(kind) {
    if (!tools.has(kind)) {
      const made = TOOLS[kind]();
      bake(made.group); // one mesh a tool
      made.group.scale.setScalar(D.H);
      made.group.visible = false;
      if (made.mode === 'hand' || made.mode === 'plumb') {
        made.group.position.y = -D.fore;
        arms[made.arm].fore.add(made.group);
      } else {
        body.add(made.group);
      }
      tools.set(kind, made);
    }
    return tools.get(kind);
  }
  const inHand = (d) => (d ? (d.tools ?? (d.tool ? [d.tool] : [])) : []);

  function buildSpin() {
    const H = D.H;
    const distaff = new THREE.Group(); // tucked in her girdle at the left, its head up past her shoulder
    distaff.add(mesh(wood(0.74 * H, 0.012), WOOD_PALE, { y: 0.33 * H }));
    const tow = mesh(new THREE.IcosahedronGeometry(0.085 * H, 0), 0xddd2a8, { y: 0.62 * H });
    tow.scale.y = 1.5;
    distaff.add(tow);
    distaff.position.set(0.17 * H, 0.02, 0.07 * H);
    distaff.rotation.set(0.12, 0, -0.1);
    const spindle = new THREE.Group();
    spindle.add(mesh(wood(0.2 * H, 0.008), WOOD_DARK, {}));
    spindle.add(mesh(cyl(0.035 * H, 0.035 * H, 0.02 * H, 6), 0x8d8a82, { y: -0.07 * H }));
    spindle.add(mesh(cyl(0.022 * H, 0.014 * H, 0.08 * H, 5), 0xefe6cb, { y: 0.0 }));
    const threads = [0, 1].map(() => mesh(box(0.004, 0.004, 1), 0xf4eedb, { shadow: false, keep: true }));
    bake(distaff);
    bake(spindle);
    for (const o of [distaff, spindle, ...threads]) {
      o.visible = false;
      body.add(o);
    }
    // (where the thread leaves the tow, in the body's frame: the distaff's head, leaned as it is)
    spin = { distaff, spindle, threads, head: new THREE.Vector3(0.232 * H, 0.02 + 0.6 * H, 0.144 * H), turn: 0 };
  }

  // the round's place at p, written into the pose
  function sample() {
    const keys = def.keys;
    let i = keys.length - 1;
    while (i > 0 && keys[i].t > p) i--;
    const k0 = keys[i];
    const k1 = keys[(i + 1) % keys.length];
    const t1 = i + 1 < keys.length ? k1.t : 1 + keys[0].t;
    const u = EASE[k0.e ?? 'io'](t1 > k0.t ? Math.min(1, Math.max(0, (p - k0.t) / (t1 - k0.t))) : 0);
    const mix = (f) => (k0[f] ?? 0) + ((k1[f] ?? 0) - (k0[f] ?? 0)) * u;
    const H = D.H;
    pose.lean = mix('lean');
    pose.crouch = mix('crouch');
    pose.twist = mix('twist');
    pose.tip = mix('tip');
    pose.quick = !!def.quick;
    pose.seated = !!def.seated;
    if (k0.g) {
      // a shaft: the rear hand at its grip, the other `gap` along it
      const pitch = k0.aim[0] + (k1.aim[0] - k0.aim[0]) * u;
      const yaw = k0.aim[1] + (k1.aim[1] - k0.aim[1]) * u;
      dir.set(Math.sin(yaw) * Math.cos(pitch), -Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch));
      const rear = def.rear ?? R;
      pose.hands[rear].set(k0.g[0] + (k1.g[0] - k0.g[0]) * u, k0.g[1] + (k1.g[1] - k0.g[1]) * u, k0.g[2] + (k1.g[2] - k0.g[2]) * u).multiplyScalar(H);
      pose.hands[1 - rear].copy(pose.hands[rear]).addScaledVector(dir, def.gap * H);
      pose.has[0] = pose.has[1] = true;
    } else {
      for (const [i2, f] of [[R, 'R'], [L, 'L']]) {
        pose.has[i2] = !!k0[f];
        if (k0[f]) pose.hands[i2].set(k0[f][0] + (k1[f][0] - k0[f][0]) * u, k0[f][1] + (k1[f][1] - k0[f][1]) * u, k0[f][2] + (k1[f][2] - k0[f][2]) * u).multiplyScalar(H);
      }
    }
  }

  const layer = {
    pose,
    hit: null, // the sound of a blow that landed this step (whoever owns the figure reads it, and clears it)
    get k() {
      return k;
    },
    get name() {
      return name;
    },
    get phase() {
      return p;
    },
    // want: the chore asked for (a CHORES name, or null) · state: { seated, standing, still } how the body is
    step(dt, want, state) {
      const wanted = CHORES[want] ? want : null;
      if (wanted !== name && k < 0.03) {
        for (const t of inHand(def)) tool(t).group.visible = false;
        if (spin) for (const o of [spin.distaff, spin.spindle, ...spin.threads]) o.visible = false;
        name = wanted;
        def = wanted ? CHORES[wanted] : null;
        p = 0;
        k = 0;
        if (def?.custom === 'spin' && !spin) buildSpin();
      }
      const fit = def && wanted === name && (def.seated ? state.seated : state.standing) && (def.walks || state.still);
      k += ((fit ? 1 : 0) - k) * (1 - Math.exp(-dt * (fit ? 4.5 : 7)));
      if (!def) return;
      const was = p;
      if (k > 0.3) p = (p + dt / def.period) % 1;
      if (def.hit && k > 0.8 && ((was < def.hit.t && p >= def.hit.t) || (p < was && (def.hit.t <= p || def.hit.t > was)))) layer.hit = def.hit.sound;
      sample();
    },
    // where hand i is wanted, in the body's frame (from the hip joint) — hipAt: where the hip joint stands, from the feet
    target(i, hipAt, out) {
      out.copy(pose.hands[i]);
      if (!pose.seated) out.sub(hipAt);
      return out;
    },
    // lay the tool where the hands have come to: hands: [right, left] in the body's frame, as the animator has them
    place(hands) {
      const shown = k > 0.5;
      // (a hand asked further than its arm will go stops short: the tool is laid to where it stopped)
      for (let i = 0; i < 2; i++) {
        a.copy(arms[i].upper.position).applyQuaternion(chest.quaternion).add(chest.position); // the shoulder, in the body's frame
        got[i].copy(hands[i]).sub(a);
        if (got[i].length() > reach) got[i].setLength(reach);
        got[i].add(a);
      }
      for (const t of inHand(def)) {
        const made = tool(t);
        made.group.visible = shown;
        if (!shown) continue;
        if (made.mode === 'shaft') {
          const rear = def.rear ?? R;
          dir.copy(got[1 - rear]).sub(got[rear]).normalize();
          x.crossVectors(UP, dir);
          if (x.lengthSq() < 1e-4) x.set(1, 0, 0);
          x.normalize();
          y.crossVectors(dir, x);
          made.group.quaternion.setFromRotationMatrix(m4.makeBasis(x, y, dir));
          made.group.position.copy(got[rear]);
        } else if (made.mode === 'planted') {
          // from where it stands on the ground, a little before him, up to the hand on its head
          a.set(got[made.arm].x, -body.position.y, got[made.arm].z + 0.04 * D.H);
          dir.copy(got[made.arm]).sub(a);
          const len = dir.length();
          dir.normalize();
          x.set(1, 0, 0);
          y.crossVectors(dir, x).normalize();
          x.crossVectors(y, dir);
          made.group.quaternion.setFromRotationMatrix(m4.makeBasis(x, y, dir));
          made.group.position.copy(a);
          made.group.scale.set(D.H, D.H, len / made.len);
        } else if (made.mode === 'plumb') {
          const fore = arms[made.arm].fore;
          fore.updateWorldMatrix(true, false);
          made.group.quaternion.copy(fore.getWorldQuaternion(q).invert()).multiply(body.getWorldQuaternion(q2));
        } else if (made.mode === 'held') {
          made.group.position.copy(got[0]).add(got[1]).multiplyScalar(0.5);
          made.group.rotation.set(pose.tip, 0, 0);
        }
      }
      if (spin) {
        const on = shown && def?.custom === 'spin';
        for (const o of [spin.distaff, spin.spindle, ...spin.threads]) o.visible = on;
        if (on) {
          // the spindle hangs below her right hand by as much thread as she has drawn; it turns as it hangs
          const H = D.H;
          const drawn = p < 0.1 ? 0.12 : p < 0.24 ? 0.12 + ((p - 0.1) / 0.14) * 0.1 : p < 0.9 ? 0.22 + ((p - 0.24) / 0.66) * 0.26 : 0.48 - ((p - 0.9) / 0.1) * 0.36;
          spin.turn += 0.5;
          a.copy(got[R]);
          a.y -= drawn * H;
          spin.spindle.position.copy(a);
          spin.spindle.rotation.y = spin.turn;
          // the thread: from the tow on the distaff to her right hand, and on down to the spindle
          const lay = (sliver, from, to) => {
            sliver.position.copy(from).add(to).multiplyScalar(0.5);
            sliver.scale.z = Math.max(from.distanceTo(to), 0.004);
            dir.copy(to).sub(from).normalize();
            sliver.quaternion.setFromUnitVectors(b.set(0, 0, 1), dir);
          };
          lay(spin.threads[0], spin.head, got[R]);
          a.y += 0.1 * H;
          lay(spin.threads[1], got[R], a);
        }
      }
    },
    // the tool of that name as it hangs on the figure (built now, hidden, if it was not yet): for whoever gives a tool
    // something of its own — a master's lantern its glow after dark (src/ascent/bodies.js). Null for no such tool.
    toolOf(kind) {
      return TOOLS[kind] ? tool(kind) : null;
    },
    // at once in the chore, with nothing to ease from (a figure set down at its work)
    reset(want) {
      for (const made of tools.values()) made.group.visible = false;
      name = CHORES[want] ? want : null;
      def = name ? CHORES[name] : null;
      if (def?.custom === 'spin' && !spin) buildSpin();
      p = 0;
      k = def ? 1 : 0;
      layer.hit = null;
      if (def) sample();
    },
  };
  return layer;
}
