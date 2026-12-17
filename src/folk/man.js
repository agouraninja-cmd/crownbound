import { dress } from './wardrobe.js';
import * as THREE from 'three';
import { mesh, bake, tone } from '../scene/meshUtils.js';

// A man of the village, for the folk who are more than scenery (src/folk/):
// a jointed figure in a knee-length tunic, built as the woman of figure.js is
// — every joint a Group pivoted where the bone turns — but on two legs, each
// solved to where its foot is wanted, as each arm is solved to its hand. So
// the same figure walks, climbs a ladder rung by rung, works on a roof, stoops
// to the ground and sits on a stool.
//
//   group ─ body (the hips)
//            ├ legs ×2: thigh ─ shin ─ foot      (0 at -x: his right · 1 at +x: his left)
//            └ chest (the spine, at the belt)
//               ├ arms ×2: upper ─ fore ─ (the leggett in his right hand; a hazel rod and the
//               │                          spar hook, seated)
//               ├ the yealm on his shoulder, when he carries one
//               └ head
//
// He faces +z, his feet on the ground at the group's origin when he stands.
// createManAnimator() is the only thing that turns these joints; whoever owns
// him (householder.js — Roger the farmer's body, since The Farmer's Hand) moves and turns the group, and says what he is about.

const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
const cyl = (rt, rb, h, seg = 8) => new THREE.CylinderGeometry(rt, rb, h, seg);
const ball = (r, w = 8, h = 6) => new THREE.SphereGeometry(r, w, h);
const flat = (m, z) => ((m.scale.z = z), m); // a round piece pressed flat front-to-back, the way a body is

// His measurements. The animator solves his limbs from the bone lengths:
// reshape the pieces freely, but a joint moved here must move its number too.
export const MAN = {
  hip: 0.6, // the hip joint above the ground, standing tall
  hipX: 0.085, // each hip joint out from his middle
  thigh: 0.28,
  shin: 0.27,
  ankle: 0.05, // the ankle above the sole
  spine: 0.11, // the chest pivot above the hips: the belt line
  shoulderX: 0.2,
  shoulderY: 0.35,
  upperArm: 0.23,
  forearm: 0.25, // elbow → the middle of the hand
  neck: 0.45,
  sitRise: 0.1, // seated, his hip joint rides this far above the seat
  footZ: 0.03, // each foot's middle, ahead of the hip line, standing
  height: 1.55,
};
const M = MAN;

// What he wears: a working man's — a tunic of undyed wool gone grey-brown, a
// russet hood thrown back over his shoulders, a linen coif tied under the
// chin, hose, shoes, and the thatcher's own: leather pads strapped over his
// knees for the roof, and a leather palm on his right hand for driving spars.
export const MAN_LOOK = {
  tunic: 0x7d7058,
  hood: 0x8a4f32,
  coif: 0xd9d0b4,
  hose: 0x5b4b3a,
  shoe: 0x3b2f25,
  belt: 0x5a3a24,
  leather: 0x7a5434,
  skin: 0xc99670,
  beard: 0x8d8475, // grey through brown
  brow: 0x6f665a,
  lips: 0x9a5a48,
  ash: 0xb79a6a, // the leggett's board
  hazel: 0x8a6f4c,
  iron: 0x6c6f72,
  straw: 0xd3b45e,
  bond: 0x8f7236,
  // For the householders (src/folk/householder.js) — each left as it is, he is the thatcher:
  pads: true, // leather pads strapped over his knees
  palm: true, // a leather palm on his right hand
  cape: true, // his hood thrown back: its cape over his shoulders, the hood lying on his back
  head: 'coif', // what he wears on it: 'coif' · 'bare' (his own hair) · 'hood' (the hood up) · 'hat' (a broad straw hat) · 'cap' (a felt cap)
  chin: 'short', // his beard's cut: 'short' · 'long' (an old man's) · 'none' (shaven, or too young)
  hair: 0x5a4632,
  apron: null, // a colour: a leather apron from his chest to his knees (a wright's, a potter's)
  sleeves: 'long', // or 'rolled': his forearms bare
  // child: true — a boy: the same rig and joints (scale the group to about 0.55–0.7), his head larger for his body,
  // no beard ever, no pouch or knife at his belt; unless the look says otherwise, his own hair (a fringe to it), no
  // hood on his shoulders, no pads, no palm, no apron.
  child: false,
};
const EYE = 0x241a12;
const BOY = { head: 'bare', cape: false, pads: false, palm: false, apron: null }; // what a boy wears, unless his look says otherwise
const CHILD_HEAD = 1.3; // a child's head, for his body (as figure.js's girl's)

export function buildMan(look = {}) {
  const L = { ...MAN_LOOK, ...(look.child ? BOY : null), ...look };
  if (L.child) L.chin = 'none';
  const group = new THREE.Group();
  const body = new THREE.Group();
  body.position.y = M.hip;
  group.add(body);

  // the hips, the tunic's skirt hanging from the belt to above his knees, his belt and what hangs from it
  body.add(flat(mesh(ball(0.15), L.tunic, { y: -0.01 }), 0.75));
  body.add(flat(mesh(cyl(0.165, 0.215, 0.27, 10), L.tunic, { y: -0.07 }), 0.78));
  body.add(flat(mesh(cyl(0.216, 0.222, 0.03, 10), tone(L.tunic, 0.82), { y: -0.2 }), 0.78)); // the hem, darker with wear
  body.add(flat(mesh(cyl(0.155, 0.16, 0.04, 10), L.belt, { y: M.spine - 0.02 }), 0.78));
  if (!L.child) {
    body.add(mesh(box(0.08, 0.1, 0.045), tone(L.belt, 0.86), { x: 0.14, y: 0.02, z: 0.07, rz: -0.12 })); // a pouch at his left hip
    body.add(mesh(box(0.025, 0.16, 0.03), 0x3a2a1c, { x: -0.15, y: 0.0, z: 0.03, rz: 0.15 })); // his knife's sheath
  }

  // the legs: thigh, shin and foot, each a Group at its joint
  const legs = [-1, 1].map((s) => {
    const thigh = new THREE.Group();
    thigh.position.set(s * M.hipX, 0, 0);
    thigh.add(mesh(cyl(0.062, 0.05, M.thigh), L.hose, { y: -M.thigh / 2 }));
    const shin = new THREE.Group();
    shin.position.y = -M.thigh;
    shin.add(mesh(ball(0.05, 6, 4), L.hose)); // the knee
    if (L.pads) {
      shin.add(mesh(box(0.105, 0.11, 0.035), L.leather, { y: -0.01, z: 0.05 })); // the pad strapped over it
      shin.add(mesh(box(0.11, 0.018, 0.1), tone(L.leather, 0.8), { y: -0.05, z: 0.012 })); // …and its strap
    }
    shin.add(mesh(cyl(0.048, 0.038, M.shin), L.hose, { y: -M.shin / 2 }));
    const foot = new THREE.Group();
    foot.position.y = -M.shin;
    foot.add(mesh(cyl(0.04, 0.045, 0.07, 6), L.shoe, { y: -0.015 }));
    foot.add(mesh(box(0.09, 0.055, 0.2), L.shoe, { y: -M.ankle + 0.028, z: 0.045 }));
    shin.add(foot);
    thigh.add(shin);
    body.add(thigh);
    return { thigh, shin, foot };
  });

  const chest = new THREE.Group();
  chest.position.y = M.spine;
  body.add(chest);
  chest.add(flat(mesh(cyl(0.17, 0.15, 0.32, 10), L.tunic, { y: 0.16 }), 0.72));
  // the hood thrown back: a cape over his shoulders, and the hood itself lying on his back
  if (L.cape || L.head === 'hood') {
    chest.add(flat(mesh(cyl(0.11, 0.235, 0.12, 10), L.hood, { y: 0.34 }), 0.8));
    chest.add(flat(mesh(cyl(0.1, 0.12, 0.05, 8), tone(L.hood, 0.9), { y: 0.41 }), 0.85));
  } else {
    chest.add(flat(mesh(cyl(0.1, 0.2, 0.09, 10), L.tunic, { y: 0.355 }), 0.78)); // his shoulders, in the tunic alone
    chest.add(flat(mesh(cyl(0.075, 0.1, 0.04, 8), tone(L.tunic, 0.86), { y: 0.41 }), 0.85)); // …and its neck
  }
  if (L.cape && L.head !== 'hood') {
    const hoodBack = mesh(new THREE.ConeGeometry(0.1, 0.22, 6), tone(L.hood, 0.92), { y: 0.3, z: -0.15, rx: Math.PI + 0.5 });
    hoodBack.scale.z = 0.6;
    chest.add(hoodBack);
  }
  if (L.apron !== null) {
    // a leather apron: a bib on his chest, and its skirt hung from the belt to his knees
    chest.add(mesh(box(0.2, 0.2, 0.014), L.apron, { y: 0.17, z: 0.128, rx: -0.03 }));
    body.add(mesh(box(0.27, 0.3, 0.014), tone(L.apron, 0.94), { y: -0.07, z: 0.158, rx: -0.14 }));
  }

  const makeArm = (s) => {
    const upper = new THREE.Group();
    upper.position.set(s * M.shoulderX, M.shoulderY, 0);
    upper.add(mesh(cyl(0.058, 0.05, M.upperArm), L.tunic, { y: -M.upperArm / 2 }));
    upper.add(mesh(ball(0.052, 6, 4), tone(L.tunic, 0.95), { y: -M.upperArm }));
    const fore = new THREE.Group();
    fore.position.y = -M.upperArm;
    if (L.sleeves === 'rolled') {
      fore.add(mesh(cyl(0.043, 0.038, 0.18), L.skin, { y: -0.1 })); // his forearm, bare
      fore.add(mesh(cyl(0.056, 0.054, 0.045), tone(L.tunic, 0.9), { y: -0.012 })); // …the sleeve pushed up
    } else {
      fore.add(mesh(cyl(0.048, 0.04, 0.18), L.tunic, { y: -0.09 }));
    }
    fore.add(mesh(box(0.072, 0.09, 0.075), s < 0 && L.palm ? L.leather : L.skin, { y: -M.forearm })); // his right in its leather palm
    fore.add(mesh(box(0.03, 0.05, 0.035), tone(L.skin, 0.94), { x: -s * 0.042, y: -M.forearm + 0.012, z: 0.03 })); // the thumb
    upper.add(fore);
    chest.add(upper);
    return { upper, fore };
  };
  const arms = [makeArm(-1), makeArm(1)];

  // The leggett, in his right hand on the roof: a square board with a short
  // handle, its face ridged, for beating the straw up into place. It is held
  // by the handle, the board out beyond the fist, its face forward.
  const leggett = new THREE.Group();
  leggett.position.y = -M.forearm;
  leggett.add(mesh(cyl(0.017, 0.02, 0.16, 5), L.ash, { y: -0.05, rx: 0 }));
  leggett.add(mesh(box(0.15, 0.03, 0.17), tone(L.ash, 0.92), { y: -0.14, z: 0.03, rx: 0.3 }));
  for (let i = 0; i < 4; i++) leggett.add(mesh(box(0.15, 0.012, 0.012), tone(L.ash, 0.75), { y: -0.17 + i * 0.03, z: 0.08 - i * 0.014, rx: 0.3, shadow: false }));
  leggett.visible = false;
  arms[0].fore.add(leggett);
  // a handful of straw in his left hand, taken from the burden and laid
  const handful = new THREE.Group();
  handful.position.y = -M.forearm;
  handful.add(mesh(cyl(0.05, 0.07, 0.34, 6), L.straw, { y: -0.03, z: 0.06, rx: 1.35 }));
  handful.visible = false;
  arms[1].fore.add(handful);
  // seated at his spars: a hazel rod in his left hand, the spar hook in his right
  const rod = new THREE.Group();
  rod.position.y = -M.forearm;
  rod.add(mesh(cyl(0.013, 0.016, 0.62, 5), L.hazel, { y: -0.02, z: 0.04, rx: Math.PI / 2 }));
  rod.visible = false;
  arms[1].fore.add(rod);
  const hook = new THREE.Group();
  hook.position.y = -M.forearm;
  hook.add(mesh(cyl(0.016, 0.019, 0.12, 5), L.hazel, { z: 0.02, rx: Math.PI / 2 }));
  hook.add(mesh(box(0.012, 0.05, 0.13), L.iron, { y: -0.01, z: 0.14 }));
  hook.add(mesh(box(0.012, 0.05, 0.03), L.iron, { y: -0.04, z: 0.2, rx: 0.9 }));
  hook.visible = false;
  arms[0].fore.add(hook);

  // A yealm carried up the ladder on his left shoulder, steadied by his left hand.
  const shouldered = new THREE.Group();
  shouldered.position.set(0.17, M.shoulderY + 0.07, -0.02);
  shouldered.rotation.set(0.25, 0.1, 0.12);
  shouldered.add(mesh(cyl(0.085, 0.14, 0.52, 6), L.straw, { y: 0.05, rx: Math.PI / 2, z: -0.18 }));
  shouldered.add(mesh(cyl(0.13, 0.085, 0.42, 6), tone(L.straw, 0.95), { y: 0.05, rx: Math.PI / 2, z: 0.28 }));
  shouldered.add(mesh(cyl(0.095, 0.095, 0.06, 6), L.bond, { y: 0.05, rx: Math.PI / 2, z: 0.09 }));
  shouldered.visible = false;
  chest.add(shouldered);

  const head = new THREE.Group();
  head.position.y = M.neck;
  chest.add(head);
  const neck = mesh(cyl(0.055, 0.066, 0.1), tone(L.skin, 0.92), { y: 0.0 });
  if (L.child) neck.scale.set(0.8 / CHILD_HEAD, 1, 0.8 / CHILD_HEAD); // (a boy's head is larger, his neck no thicker for it)
  head.add(neck);
  const skull = mesh(ball(0.15), L.skin, { y: 0.15 });
  skull.scale.set(1, 1.05, 0.96);
  head.add(skull);
  const eyes = new THREE.Group();
  eyes.position.set(0, 0.165, 0.133);
  head.add(eyes);
  const mouth = new THREE.Group();
  mouth.position.set(0, 0.075, 0.142);
  if (L.child) mouth.position.z = 0.128; // (a boy has no beard for it to sit in: on his face)
  head.add(mouth);
  for (const s of [-1, 1]) {
    eyes.add(mesh(box(0.026, 0.026, 0.02), EYE, { x: s * 0.056, shadow: false }));
    if (L.child) head.add(mesh(box(0.042, 0.01, 0.02), L.brow, { x: s * 0.058, y: 0.202, z: 0.134, rz: s * -0.05, shadow: false })); // a boy's brow, open
    else head.add(mesh(box(0.05, 0.016, 0.022), L.brow, { x: s * 0.058, y: 0.2, z: 0.136, rz: s * 0.12, shadow: false })); // a heavy brow, knit a little
    head.add(mesh(box(0.03, 0.06, 0.04), tone(L.skin, 0.9), { x: s * 0.152, y: 0.15, z: 0.0 })); // an ear, out past the coif's edge
  }
  if (L.child) head.add(mesh(box(0.03, 0.045, 0.04), tone(L.skin, 0.9), { y: 0.135, z: 0.148 })); // a small nose
  else head.add(mesh(box(0.04, 0.06, 0.05), tone(L.skin, 0.9), { y: 0.135, z: 0.152 })); // a broad nose
  // His beard: short, grey through brown, from ear to ear under the jaw — and the mouth set in it.
  if (L.chin !== 'none') {
    const beard = mesh(new THREE.SphereGeometry(0.152, 8, 5, 0, Math.PI * 2, Math.PI * 0.52, Math.PI * 0.4), L.beard, { y: 0.15, z: 0.012 });
    beard.scale.set(1.0, L.chin === 'long' ? 1.5 : 1.15, 1.02);
    head.add(beard);
    head.add(mesh(box(0.1, 0.03, 0.03), tone(L.beard, 1.1), { y: 0.095, z: 0.14 })); // the moustache
    if (L.chin === 'long') head.add(mesh(new THREE.ConeGeometry(0.075, 0.2, 5), tone(L.beard, 1.06), { y: -0.07, z: 0.1, rx: Math.PI - 0.25 })); // …and the length of it, down on his chest
  }
  mouth.add(mesh(box(0.05, 0.012, 0.02), L.lips, { y: -0.006, shadow: false }));
  if (L.head === 'coif') {
    // the coif: close linen over the crown and the ears' tops, its strings tied under his chin
    head.add(mesh(new THREE.SphereGeometry(0.158, 8, 5, 0, Math.PI * 2, 0, 1.25), L.coif, { y: 0.16, rx: -0.12 }));
    for (const s of [-1, 1]) head.add(mesh(box(0.012, 0.13, 0.012), tone(L.coif, 0.92), { x: s * 0.11, y: 0.06, z: 0.06, rz: s * 0.35, shadow: false }));
  } else if (L.head === 'hood') {
    // the hood up: close about his face, a point hanging behind
    head.add(mesh(new THREE.SphereGeometry(0.168, 8, 5, 0, Math.PI * 2, 0, 1.75), L.hood, { y: 0.158, z: -0.012, rx: -0.3 }));
    head.add(mesh(cyl(0.125, 0.14, 0.12, 9), tone(L.hood, 0.94), { y: 0.03, z: -0.008 }));
    head.add(mesh(new THREE.ConeGeometry(0.06, 0.2, 5), tone(L.hood, 0.9), { y: 0.1, z: -0.21, rx: -2.3 }));
  } else {
    // his own hair: a cap of it over the crown and down to the nape
    head.add(mesh(new THREE.SphereGeometry(0.157, 8, 5, 0, Math.PI * 2, 0, 1.35), L.hair, { y: 0.158, rx: -0.42 }));
    head.add(mesh(box(0.2, 0.1, 0.06), tone(L.hair, 0.92), { y: 0.09, z: -0.125 }));
    if (L.child) head.add(mesh(new THREE.CylinderGeometry(0.128, 0.141, 0.056, 7, 1, true, -0.95, 1.9), tone(L.hair, 1.04), { y: 0.231 })); // a boy's fringe, from his hair's edge down to his brow, cut straight across
    if (L.head === 'hat') {
      // a broad hat of plaited straw, for the sun
      head.add(mesh(cyl(0.3, 0.31, 0.02, 10), L.straw, { y: 0.262, rx: -0.06 }));
      head.add(mesh(cyl(0.12, 0.15, 0.1, 8), tone(L.straw, 0.94), { y: 0.31, rx: -0.06 }));
    } else if (L.head === 'cap') {
      // a felt cap, close and round, its edge turned up
      head.add(mesh(new THREE.SphereGeometry(0.162, 8, 4, 0, Math.PI * 2, 0, 1.05), L.hood, { y: 0.17, rx: -0.1 }));
      head.add(mesh(cyl(0.166, 0.166, 0.035, 9), tone(L.hood, 0.86), { y: 0.25, rx: -0.1 }));
    }
  }
  // a boy: his head larger for his body (whoever owns him scales the whole of him down)
  if (L.child) head.scale.setScalar(CHILD_HEAD);

  bake(group);
  const cloth = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true });
  group.traverse((o) => {
    if (o.isMesh && o.material.vertexColors) o.material = cloth;
  });
  return dress({ group, body, legs, chest, arms, head, eyes, mouth, leggett, handful, rod, hook, shouldered, cloth, child: !!L.child }, L);
}

// ---------- the animator ----------

const STEP = 0.32; // ground covered in one step
const DUTY = 0.6; // the share of its round a foot is on the ground
const Z_LAND = 0.12; // where a foot comes down ahead of his hips, walking on
const LIFT = 0.05;
const FEET = [-0.1, 0.1];
const TURN_STEP = 0.25;
const LIMB_MOVE = 0.3; // seconds for a hand or a foot to go from one rung to the next
const HEAD_TURN = 0.9;
const CHEST_TURN = 0.4;
const HEAD_TILT = 0.65;
const SIT = 0.9; // seconds to sit down on his stool, or to get up off it
const THATCH = 5.2; // seconds from one handful laid to the next
const SPAR = 2.4; // seconds from one spar split to the next

const ease = (k) => k * k * (3 - 2 * k);
const wrap = (a) => a - Math.PI * 2 * Math.round(a / (Math.PI * 2));
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const DOWN = new THREE.Vector3(0, -1, 0);

// where his hands go when they are not on a ladder or at work, in the body's frame (from the hip joint; -x his right)
const HANDS = {
  hang: [[-0.235, 0.05, 0.03], [0.235, 0.05, 0.03]],
  rest: [[-0.17, 0.12, 0.1], [0.17, 0.12, 0.1]], // thumbs in his belt, near enough, standing to talk
  knees: [[-0.13, 0.03, 0.3], [0.13, 0.03, 0.3]], // seated, on his knees
  carry: [null, [0.2, 0.52, 0.06]], // steadying the yealm on his shoulder
};
// seated at his spars: the rod held upright on his left knee, the hook drawn up along it and brought down
const SPAR_HANDS = { rod: [0.07, 0.12, 0.3], hookUp: [-0.02, 0.36, 0.3], hookDown: [-0.02, 0.17, 0.31] };

// rig: what buildMan() returned.
//
// update(dt, intent) each step, where intent says what he is about:
//   ladder  { rungs: [THREE.Vector3…] in the world, lowest first; across: unit along a rung; out: unit from the
//           ladder toward his back } — on it: his feet and hands take the rungs by how high his hips are (the
//           group's own height + MAN.hip), each moving to the next as he goes up or down. null: on his feet.
//   lean    how far his body leans in over the ladder (rad), or forward to the ground
//   work    { at, from } world points: laying straw on the roof (on the ladder) — the left hand takes a handful
//           from `from` (the burden) and lays it at `at`, the right beats it up with the leggett
//   carry   a yealm on his shoulder (one hand climbs, the other steadies it)
//   stoop   a world point to reach down to with both hands (he bends at the hips and knees)
//   seat    seated (1) or standing (0); `seatHeight` is the seat's top above his feet' ground
//   spars   seated, at his spars: the rod and the hook in hand
//   gaze    { x, y, z } a point for his eyes, or null
//   speak   a line of his is being said
// Walking is measured as hers is: from how the group was moved since the last
// step, so a planted foot keeps to the ground. SITTING NEVER MOVES HIS FEET:
// stand the group where his feet go, `seatBack` before the seat's middle.
//
// For the householders (src/folk/householder.js), three things more, each nothing unless asked for:
//   chores   a chore layer (chores.js createChores) — then intent.chore names the work he is at
//   stoop    how far an old man's back is bent, always (radians)
//   intent.duck  0…1: he bows under a low lintel
// …and for a master at his station (src/ascent/bodies.js), one more: `steady` — at his chore a gaze turns his head
// alone, his shoulders kept square to his work (his hands rest on his station's furniture, measured with them square)
// …and he may be built smaller or taller: scale the group, and his stride is measured in his own lengths.
export function createManAnimator(rig, { seatHeight = 0.385, seed = Math.random() * 1e4, chores = null, stoop: bent = 0, steady = false } = {}) {
  const { group, body, legs, chest, arms, head, eyes, mouth, leggett, handful, rod, hook, shouldered, cloth } = rig;
  const seatBack = 0.27;
  let roll = seed;
  const chance = () => ((roll = (roll * 16807 + 11) % 2147483647), (roll % 9973) / 9973);
  let t = seed % 10;
  let phase = 0;
  let last = null;
  let going = 0;
  let reachOut = 0;
  let settle = false;
  let seatK = 0;
  let seat01 = 0;
  let climb01 = 0; // 0 on his feet … 1 on a ladder
  let stoop01 = 0;
  let work01 = 0;
  let carry01 = 0;
  let spar01 = 0;
  let speak01 = 0;
  let workT = 0;
  let sparT = 0;
  let headYaw = 0;
  let headPitch = 0;
  let chestYaw = 0;
  let leanNow = 0.04;
  let nodT = -1;
  let blinkIn = 1.5;
  let blink = 0;
  let duck01 = 0; // bowed under a lintel
  const choreState = { seated: false, standing: true, still: true };
  const foot = FEET.map((x) => ({ x, z: M.footZ, yaw: 0, fx: x, fz: M.footZ, fyaw: 0, down: true }));
  // on a ladder, each limb's rung: the rung it is on or bound for, where it set out from, and how far it has got
  const holds = [0, 1, 2, 3].map(() => ({ idx: null, from: new THREE.Vector3(), now: new THREE.Vector3(), k: 1 }));
  const v = new THREE.Vector3();
  const w = new THREE.Vector3();
  const aim = new THREE.Vector3();
  const knee = new THREE.Vector3();
  const pole = new THREE.Vector3();
  const q = new THREE.Quaternion();
  const qi = new THREE.Quaternion();
  const qy = new THREE.Quaternion();
  const unlean = new THREE.Quaternion();
  const bodyInv = new THREE.Matrix4();
  const hands = [new THREE.Vector3(...HANDS.hang[0]), new THREE.Vector3(...HANDS.hang[1])]; // body frame
  const want = [new THREE.Vector3(), new THREE.Vector3()];
  const feetAt = [new THREE.Vector3(), new THREE.Vector3()]; // where each foot's ankle is wanted, body frame
  const shade = new THREE.Color();
  const UP = new THREE.Vector3(0, 1, 0);

  // two bones from `root` to `target` (both in the parent's frame), the middle joint bent toward `bend`
  function solve(upper, lower, a, b, root, target, bend) {
    aim.copy(target).sub(root);
    const d = clamp(aim.length(), Math.abs(a - b) + 0.01, a + b - 0.004);
    aim.normalize();
    const along = (a * a - b * b + d * d) / (2 * d);
    const off = Math.sqrt(Math.max(0, a * a - along * along));
    pole.copy(bend).addScaledVector(aim, -bend.dot(aim)).normalize();
    knee.copy(aim).multiplyScalar(along).addScaledVector(pole, off);
    q.setFromUnitVectors(DOWN, w.copy(knee).normalize());
    upper.quaternion.copy(q);
    knee.multiplyScalar(-1).addScaledVector(aim, d).normalize();
    qi.copy(q).invert();
    lower.quaternion.setFromUnitVectors(DOWN, knee.applyQuaternion(qi));
  }
  const ELBOW = [new THREE.Vector3(-0.45, -0.8, -0.45), new THREE.Vector3(0.45, -0.8, -0.45)];
  const KNEE = [new THREE.Vector3(-0.15, 0, 1), new THREE.Vector3(0.15, 0, 1)];
  const reachArm = (i, target) => solve(arms[i].upper, arms[i].fore, M.upperArm, M.forearm, arms[i].upper.position, target, ELBOW[i]);
  const hipAt = [new THREE.Vector3(-M.hipX, 0, 0), new THREE.Vector3(M.hipX, 0, 0)];
  // a leg to an ankle (body frame); the foot then laid level in the world and turned `yaw` from his facing
  function reachLeg(i, ankle, yaw) {
    const { thigh, shin, foot: f } = legs[i];
    solve(thigh, shin, M.thigh, M.shin, hipAt[i], ankle, KNEE[i]);
    q.copy(body.quaternion).multiply(thigh.quaternion).multiply(shin.quaternion).invert();
    f.quaternion.copy(q).multiply(qy.setFromAxisAngle(UP, yaw));
  }

  // which rung, of `rungs`, a height reaches to: fractional, by the rungs' own heights
  function rungAt(rungs, y) {
    if (y <= rungs[0].y) return (y - rungs[0].y) / 0.3;
    for (let i = 1; i < rungs.length; i++) if (y <= rungs[i].y) return i - 1 + (y - rungs[i - 1].y) / (rungs[i].y - rungs[i - 1].y);
    return rungs.length - 1 + (y - rungs.at(-1).y) / 0.3;
  }

  function update(dt, intent = {}) {
    const { ladder = null, lean = null, work = null, carry = false, stoop = null, seat = 0, spars = false, gaze = null, speak = false, chore = null, duck = 0 } = intent;
    t += dt;
    const k = (rate) => 1 - Math.exp(-dt * rate);
    const size = group.scale.y || 1; // (a smaller man covers the same ground in more steps)
    climb01 += ((ladder ? 1 : 0) - climb01) * k(9);
    stoop01 += ((stoop ? 1 : 0) - stoop01) * k(5);
    work01 += ((work && ladder ? 1 : 0) - work01) * k(4);
    carry01 += ((carry ? 1 : 0) - carry01) * k(8);
    seatK = seat ? Math.min(1, seatK + dt / SIT) : Math.max(0, seatK - dt / SIT);
    seat01 = ease(seatK);
    spar01 += ((spars && seat01 > 0.95 ? 1 : 0) - spar01) * k(5);
    speak01 += ((speak ? 1 : 0) - speak01) * k(6);
    leanNow += ((lean ?? (stoop ? 0.85 : 0.05)) - leanNow) * k(6);
    if (work01 > 0.01) workT = (workT + dt / THATCH) % 1;
    if (spar01 > 0.01) sparT = (sparT + dt / SPAR) % 1;

    // ----- how the group was moved since the last step, in his own frame -----
    let ahead = 0;
    let aside = 0;
    let turned = 0;
    if (last) {
      const dx = group.position.x - last.x;
      const dz = group.position.z - last.z;
      const sin = Math.sin(group.rotation.y);
      const cos = Math.cos(group.rotation.y);
      ahead = (dx * sin + dz * cos) / size;
      aside = (dx * cos - dz * sin) / size;
      turned = wrap(group.rotation.y - last.yaw);
    }
    if (!last) last = { x: 0, z: 0, yaw: 0 };
    last.x = group.position.x;
    last.z = group.position.z;
    last.yaw = group.rotation.y;
    if (Math.hypot(ahead, aside) > 0.6 || ladder) ahead = aside = turned = 0; // set down elsewhere, or carried up a ladder: no stride
    const covered = Math.hypot(ahead, aside) + TURN_STEP * Math.abs(turned);
    const moving = dt > 0 && covered > 0.05 * dt && seat01 < 0.05 && climb01 < 0.5;
    going += ((moving ? 1 : 0) - going) * k(7);
    if (moving) {
      phase = (phase + covered / (2 * STEP)) % 1;
      settle = true;
    } else if (settle && dt > 0) {
      if (foot.some((f, i) => !f.down || Math.abs(f.z - M.footZ) > 0.025 || Math.abs(f.x - FEET[i]) > 0.025)) phase = (phase + dt * 1.6) % 1;
      else settle = false;
    }
    reachOut += ((moving && covered > 0 ? Math.max(0, ahead) / covered : 0) - reachOut) * k(8);
    // his chore, if he has one in hand: how far into it he is, and the pose it asks
    duck01 += (duck - duck01) * k(7);
    let ck = 0;
    if (chores) {
      choreState.seated = seat01 > 0.97;
      choreState.standing = seat01 < 0.03 && climb01 < 0.03;
      choreState.still = going < 0.15;
      chores.step(dt, chore, choreState);
      ck = chores.k;
    }
    const crouch = Math.min(1, (ck ? ck * chores.pose.crouch : 0) + duck01 * 0.8); // 0 upright … 1 his knees well bent

    // ----- the hips -----
    const beat = Math.cos(4 * Math.PI * phase);
    const side = Math.sin(2 * Math.PI * (phase - DUTY / 2));
    const pump = Math.cos(2 * Math.PI * phase);
    const tip = side * 0.025 * going * (1 - climb01);
    const standY = M.hip - 0.025 - (0.008 + 0.008 * beat) * going - 0.17 * stoop01 - 0.3 * crouch;
    const sitY = seatHeight + M.sitRise;
    body.position.set(0, standY + (sitY - standY) * seat01, -seatBack * seat01 - 0.06 * stoop01 - 0.1 * crouch);
    body.rotation.set(0, 0, tip);
    body.updateMatrix();
    group.updateMatrixWorld(true);
    bodyInv.copy(body.matrixWorld).invert();

    // ----- his feet: on the ground (planted, as hers are) or on the rungs -----
    const tc = Math.cos(turned);
    const ts = Math.sin(turned);
    for (let i = 0; i < 2; i++) {
      const f = foot[i];
      const ph = (phase + i * 0.5) % 1;
      let up = 0;
      if (ph < DUTY) {
        const x = f.x * tc - f.z * ts;
        const z = f.x * ts + f.z * tc;
        f.x = x - aside;
        f.z = z - ahead;
        f.yaw -= turned;
        f.down = true;
      } else {
        if (f.down) {
          f.fx = f.x;
          f.fz = f.z;
          f.fyaw = f.yaw;
          f.down = false;
        }
        const u = (ph - DUTY) / (1 - DUTY);
        const e = ease(u);
        f.x = f.fx + (FEET[i] - f.fx) * e;
        f.z = f.fz + (M.footZ + (Z_LAND - M.footZ) * reachOut - f.fz) * e;
        f.yaw = f.fyaw * (1 - e);
        up = LIFT * Math.sin(Math.PI * Math.pow(u, 0.8));
      }
      // seated, his feet go out before the stool (his feet stay where they were: it is his hips that went back)
      const fz = f.z + 0.12 * seat01;
      feetAt[i].set(f.x, M.ankle + up, fz).applyMatrix4(group.matrixWorld).applyMatrix4(bodyInv);
    }

    // ----- on a ladder: which rung each hand and foot is on, by how high his hips are -----
    if (ladder) {
      const rungs = ladder.rungs;
      const hipY = group.position.y + M.hip;
      const footR = rungAt(rungs, hipY - 0.5);
      const handR = rungAt(rungs, hipY + 0.42);
      const pick = [
        Math.floor(footR + 0.5), // his right foot…
        Math.floor(footR), // …and his left a rung below it, or above as he goes: they take it in turns
        Math.floor(handR), // his right hand…
        Math.floor(handR + 0.5), // …and his left, out of step with his feet
      ];
      const top = rungs.length - 1;
      for (let j = 0; j < 4; j++) {
        const h = holds[j];
        const s = j % 2 === 0 ? -1 : 1;
        const isFoot = j < 2;
        let idx = clamp(pick[j], isFoot ? -1 : 0, top - (isFoot ? 2 : 0));
        if (!isFoot && work01 > 0.5) idx = h.idx ?? idx; // at work, the hand that holds on stays where it is
        // where on that rung (or, below the lowest, the ground at the ladder's foot)
        const target = (n) => {
          if (n < 0) return v.copy(rungs[0]).addScaledVector(ladder.out, 0.12).setY(group.position.y + M.ankle).addScaledVector(ladder.across, s * 0.1);
          return v.copy(rungs[n]).addScaledVector(ladder.across, s * (isFoot ? 0.1 : 0.15)).addScaledVector(ladder.out, isFoot ? 0.06 : 0.02).add(w.set(0, isFoot ? 0.04 : 0.03, 0));
        };
        if (h.idx === null) {
          h.idx = idx;
          h.k = 1;
          h.now.copy(target(idx));
        } else if (idx !== h.idx) {
          h.from.copy(h.now);
          h.idx = idx;
          h.k = 0;
        }
        const goal = target(h.idx);
        if (h.k < 1) {
          h.k = Math.min(1, h.k + dt / LIMB_MOVE);
          h.now.lerpVectors(h.from, goal, ease(h.k)).addScaledVector(ladder.out, Math.sin(Math.PI * h.k) * (isFoot ? 0.09 : 0.06));
        } else {
          h.now.copy(goal);
        }
      }
    } else {
      for (const h of holds) h.idx = null;
    }
    for (let i = 0; i < 2; i++) {
      const onRung = w.copy(holds[i].now).applyMatrix4(bodyInv);
      if (climb01 > 0.001 && holds[i].idx !== null) feetAt[i].lerp(onRung, climb01);
      reachLeg(i, feetAt[i], foot[i].yaw * (1 - climb01) + (i ? -0.1 : 0.1));
    }

    // ----- the spine -----
    const breath = Math.sin(t * 1.15);
    const lean_ = leanNow + 0.35 * Math.sin(Math.PI * seatK) * (seat ? 1 : 1) + 0.06 * spar01 + bent + (ck ? ck * chores.pose.lean : 0) + 0.6 * duck01;
    // ----- where he looks: his head, and his shoulders a part of the way -----
    let yaw = 0;
    let pitch = 0.05 + 0.3 * spar01 + 0.25 * work01;
    let turn = 0;
    const workAt = work && ladder ? (workT < 0.5 ? work.from : work.at) : null;
    if (gaze || workAt || stoop) {
      const p = gaze ?? workAt ?? stoop;
      body.updateWorldMatrix(true, false);
      v.set(p.x, p.y, p.z).applyMatrix4(bodyInv);
      v.y -= M.spine + M.neck + 0.16;
      const gy = Math.atan2(v.x, v.z);
      if (Math.abs(gy) < HEAD_TURN + CHEST_TURN + 0.5) {
        turn = clamp(gy * 0.35, -CHEST_TURN, CHEST_TURN);
        if (steady && ck) turn *= 1 - ck; // (a master at his station: his head alone, as he works)
        yaw = clamp(gy - turn, -HEAD_TURN, HEAD_TURN);
        pitch = clamp(-Math.atan2(v.y, Math.hypot(v.x, v.z)) - lean_, -HEAD_TILT, HEAD_TILT);
      }
    }
    if (ck) turn += ck * chores.pose.twist; // (the work turns his shoulders too)
    chestYaw += (turn - chestYaw) * k(ck > 0.5 ? 9 : 3.2);
    headYaw += (yaw - headYaw) * k(6);
    headPitch += (pitch - headPitch) * k(5);
    chest.rotation.set(lean_ + breath * 0.014 + 0.03 * going, chestYaw - pump * 0.07 * going, Math.sin(t * 0.57 + 1.1) * 0.012 - tip * 0.7, 'YXZ');
    chest.scale.setScalar(1 + breath * 0.006);
    chest.updateMatrix();
    unlean.copy(chest.quaternion).invert();

    // ----- his hands -----
    const standing = (1 - seat01) * (1 - climb01) * (1 - stoop01);
    const idle = standing * (1 - going);
    for (let i = 0; i < 2; i++) {
      const up = v.set(...HANDS.hang[i]);
      up.lerp(w.set(...HANDS.rest[i]), idle);
      up.z += (i ? 1 : -1) * pump * 0.09 * going * (i ? 1 - carry01 : 1);
      want[i].copy(up);
      if (seat01 > 0.01) want[i].lerp(w.set(...HANDS.knees[i]), seat01);
    }
    if (spar01 > 0.01) {
      // the rod stood on his left knee; the hook drawn up it and brought down, splitting a spar off
      want[1].lerp(w.set(...SPAR_HANDS.rod), spar01);
      const s = sparT < 0.55 ? ease(sparT / 0.55) : 1 - ease((sparT - 0.55) / 0.12 > 1 ? 1 : (sparT - 0.55) / 0.12);
      want[0].lerp(w.set(...SPAR_HANDS.hookDown).lerp(v.set(...SPAR_HANDS.hookUp), s), spar01);
    }
    if (stoop01 > 0.01 && stoop) {
      for (let i = 0; i < 2; i++) {
        w.set(stoop.x, stoop.y, stoop.z).applyMatrix4(bodyInv);
        w.x += i ? 0.08 : -0.08;
        want[i].lerp(w, stoop01);
      }
    }
    if (climb01 > 0.01) {
      for (let i = 0; i < 2; i++) {
        const h = holds[2 + i];
        if (h.idx === null) continue;
        want[i].lerp(w.copy(h.now).applyMatrix4(bodyInv), climb01);
      }
    }
    if (work01 > 0.01 && work) {
      // the left hand: to the burden for a handful, across to lay it, back to the rung
      const p = workT;
      const from = w.set(work.from.x, work.from.y, work.from.z).applyMatrix4(bodyInv).clone();
      const at = w.set(work.at.x, work.at.y, work.at.z).applyMatrix4(bodyInv).clone();
      let left = null;
      if (p < 0.18) left = v.copy(want[1]).lerp(from, ease(p / 0.18));
      else if (p < 0.24) left = v.copy(from);
      else if (p < 0.42) left = v.copy(from).lerp(at, ease((p - 0.24) / 0.18));
      else if (p < 0.5) left = v.copy(at);
      else if (p < 0.62) left = v.copy(at).lerp(want[1], ease((p - 0.5) / 0.12));
      if (left) want[1].lerp(left, work01);
      // the right: the leggett brought up to the laid straw and beaten home — five blows, then rest
      if (p > 0.45 && p < 0.92) {
        const b = (p - 0.45) / 0.47;
        const blow = Math.abs(Math.sin(b * Math.PI * 5));
        const n = w.set(0, 0, -1); // toward the roof, in his frame (he faces it)
        const r = v.copy(at).addScaledVector(n, -0.08 - 0.14 * blow);
        r.x -= 0.1;
        r.y -= 0.05;
        want[0].lerp(r, work01 * Math.sin(Math.min(1, b * 6) * Math.PI * 0.5) * Math.sin(Math.min(1, (1 - b) * 6) * Math.PI * 0.5));
      }
      handful.visible = work01 > 0.5 && p > 0.2 && p < 0.47;
    } else {
      handful.visible = false;
    }
    if (carry01 > 0.01) want[1].lerp(w.set(...HANDS.carry[1]), carry01);
    if (speak01 > 0.01 && climb01 < 0.5 && seat01 < 0.5) {
      want[0].y += (0.05 + Math.sin(t * 4.7) * 0.025) * speak01;
      want[0].z += (0.06 + Math.sin(t * 3.1 + 1) * 0.02) * speak01;
    }
    if (ck > 0.01) {
      // his chore's own places for his hands (written from his feet: brought into the body's frame)
      for (let i = 0; i < 2; i++) if (chores.pose.has[i]) want[i].lerp(chores.target(i, body.position, v), ck);
    }
    for (let i = 0; i < 2; i++) {
      hands[i].lerp(want[i], k(climb01 > 0.5 || work01 > 0.5 || (ck > 0.5 && chores.pose.quick) ? 30 : ck > 0.5 ? 14 : 10));
      reachArm(i, v.copy(hands[i]).sub(chest.position).applyQuaternion(unlean));
    }
    if (chores) chores.place(hands);
    leggett.visible = work01 > 0.5;
    shouldered.visible = carry01 > 0.5;
    rod.visible = hook.visible = spar01 > 0.4;

    // ----- his head and face -----
    let nod = 0;
    if (nodT >= 0) {
      nodT += dt;
      const n = Math.min(1, nodT / 0.8);
      nod = Math.sin(n * Math.PI) * 0.28;
      if (n === 1) nodT = -1;
    }
    head.rotation.set(headPitch + nod + Math.sin(t * 5.9) * 0.035 * speak01, headYaw, Math.sin(t * 0.43) * 0.02, 'YXZ');
    if ((blinkIn -= dt) <= 0) {
      blinkIn = 2.4 + chance() * 3.6;
      blink = 0.13;
    }
    if (blink > 0) blink -= dt;
    eyes.scale.y = blink > 0 ? 1 - 0.9 * Math.sin((Math.PI * (0.13 - blink)) / 0.13) : 1;
    mouth.scale.y = 1 + speak01 * 2.4 * Math.max(0, Math.sin(t * 16)) * (0.55 + 0.45 * Math.sin(t * 5.1));
  }

  return {
    update,
    seatBack,
    get seat01() {
      return seat01;
    },
    get climb01() {
      return climb01;
    },
    blink() {
      blink = 0.13;
    },
    nod() {
      nodT = 0;
    },
    // set down at once, with nothing to ease from (a load, or a place given at once)
    reset({ seat = 0, ladder = null, spars = false, work = null, chore = null } = {}) {
      chores?.reset(chore);
      duck01 = 0;
      last = null;
      settle = false;
      reachOut = 0;
      phase = 0;
      foot.forEach((f, i) => Object.assign(f, { x: FEET[i], z: M.footZ, yaw: 0, down: true }));
      for (const h of holds) h.idx = null;
      headYaw = headPitch = chestYaw = 0;
      seatK = seat01 = seat ? 1 : 0;
      climb01 = ladder ? 1 : 0;
      work01 = work && ladder ? 1 : 0;
      spar01 = spars && seat ? 1 : 0;
      going = speak01 = stoop01 = carry01 = 0;
      for (let i = 0; i < 2; i++) hands[i].set(...(seat ? HANDS.knees[i] : HANDS.hang[i]));
      update(0, { seat, ladder, spars, work, chore });
      if (chores?.k) for (let i = 0; i < 2; i++) if (chores.pose.has[i]) hands[i].copy(chores.target(i, body.position, v)); // set down at his work: his hands are on it already
      update(0, { seat, ladder, spars, work, chore });
      group.updateMatrixWorld(true);
    },
    headAt(out) {
      head.updateWorldMatrix(true, false);
      return out.set(0, 0.15, 0).applyMatrix4(head.matrixWorld);
    },
    dim(k, dark = 0x1c130c) {
      cloth.color.setRGB(1, 1, 1).lerp(shade.setHex(dark), clamp(k, 0, 1));
    },
    beat: () => workT, // for the smoke suite: where he is in laying a handful
  };
}
