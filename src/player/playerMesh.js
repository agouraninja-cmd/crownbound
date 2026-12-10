import * as THREE from 'three';
import { mesh, bake, tone, hull } from '../scene/meshUtils.js';
import { glowSprite } from '../scene/sprites.js';
import { CONFIG } from '../state/config.js';

const TUNIC = 0x9a8164; // humble, patched wool
const TUNIC_DARK = 0x7a6650;
const COWL = 0x4a6072; // woad-blue hood, worn down about the shoulders
const SKIN = 0xd9a877;
const HAIR = 0x4a3220;
const HOSE = 0x5d4f3d;
const BOOT = 0x3d3127;
const LEATHER = 0x6b3a26;
const STICK = 0x7a5a35;

// how each weapon looks, by tier: 0 the trusty stick · 1 oaken cudgel ·
// 2 ash quarterstaff — the stick's mesh scaled (girth, length, girth) and
// recoloured — · 3 an arming sword · 4 a flanged mace, each built of its own
// pieces (`build`). The hand (player.js) and the rack at home (structures.js)
// both build theirs with weaponModel(tier).
const IRON = 0x8b9097; // a worked edge, worn bright
export const WEAPON_LOOKS = [
  { scale: [1, 1, 1], color: STICK },
  { scale: [1.7, 1.08, 1.7], color: 0x5a4028 },
  { scale: [1.3, 1.55, 1.3], color: 0x9a7a48 },
  { build: buildSword, top: 0.13, mid: -0.28, rest: 0.03, lie: [0, Math.PI / 2, Math.PI / 2], sling: [0, Math.PI / 2, 0] },
  { build: buildMace, top: 0.12, mid: -0.25, rest: 0.07 },
];
const EYE = 0x241a12;

const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
const cyl = (rt, rb, h, seg = 6) => new THREE.CylinderGeometry(rt, rb, h, seg);
const ball = (r) => new THREE.SphereGeometry(r, 6, 4);

// The weapon of a tier as a Group whose origin is the fist: the grip there,
// the rest running on down -y to the tip (the stick's own layout). `top` is
// how far its butt stands above the fist (where it hangs from the rack's
// pegs), `mid` where its middle is (slung on his back, that is what sits
// there), `rest` how far its middle lies above the ground when laid down (and
// stands off his back), `lie` how it is turned to lie flat and `sling` how it
// is turned on his back (player.js stowWeapon).
export function weaponModel(tier) {
  const look = WEAPON_LOOKS[tier] ?? WEAPON_LOOKS[0];
  const group = new THREE.Group();
  if (look.build) {
    look.build(group);
    return { group, top: look.top, mid: look.mid, rest: look.rest, lie: look.lie ?? [Math.PI / 2, 0, 0], sling: look.sling ?? [0, 0, 0] };
  }
  // the stick and its two cousins: one shaft, scaled and recoloured, with a
  // leather wrap where the hand goes, showing either side of the fist
  const shaft = mesh(cyl(0.028, 0.036, 0.75), look.color, { y: -RIG.stickDrop });
  shaft.add(mesh(cyl(0.039, 0.039, 0.17), LEATHER, { y: RIG.stickDrop }));
  shaft.scale.set(...look.scale);
  shaft.position.y = -RIG.stickDrop;
  shaft.userData.keep = true; // its wrap is a child: bake() would skip it anyway
  group.add(shaft);
  const sy = look.scale[1];
  return { group, top: 0.375 * sy - RIG.stickDrop, mid: -RIG.stickDrop, rest: 0.036 * look.scale[0], lie: [Math.PI / 2, 0, 0], sling: [0, 0, 0] };
}

// An arming sword, the knight's blade of its day: a wheel pommel, a grip
// bound in leather, a straight cross, and a double-edged blade tapering to a
// point with a fuller down its middle. The edges face the way the stick's
// blows travel (±z), so the edge leads the chop.
function buildSword(g) {
  const STEEL = 0xa9b0b8;
  g.add(mesh(cyl(0.03, 0.03, 0.025, 8), IRON, { y: 0.11, rx: Math.PI / 2 })); // the wheel pommel
  g.add(mesh(cyl(0.017, 0.017, 0.03, 6), IRON, { y: 0.085 }));
  g.add(mesh(cyl(0.027, 0.03, 0.15), 0x3a2416, { y: 0.0 })); // the grip, leather over wood
  for (const y of [0.05, -0.05]) g.add(mesh(cyl(0.031, 0.031, 0.012), 0x2a1a10, { y, shadow: false })); // its bindings
  g.add(mesh(box(0.034, 0.03, 0.22), IRON, { y: -0.09 })); // the cross
  const blade = hull([
    [-0.008, -0.105, -0.028], [0.008, -0.105, -0.028], [-0.008, -0.105, 0.028], [0.008, -0.105, 0.028],
    [-0.006, -0.6, -0.022], [0.006, -0.6, -0.022], [-0.006, -0.6, 0.022], [0.006, -0.6, 0.022],
    [0, -0.69, 0],
  ]);
  g.add(mesh(blade, STEEL, {}));
  g.add(mesh(box(0.0175, 0.42, 0.012), 0x7d848c, { y: -0.33, shadow: false })); // the fuller, a dark groove down the middle
}

// A flanged mace, a lord's weapon and the sign of his authority: an ash
// haft bound in leather at the hand, a brass collar, and an iron head of six
// flanges round a core, with a knob at its crown.
function buildMace(g) {
  const BRASS = 0xb08d3c;
  g.add(mesh(ball(0.032), BRASS, { y: 0.11 })); // the knob at the butt
  g.add(mesh(cyl(0.034, 0.034, 0.17), LEATHER, { y: 0.0 }));
  g.add(mesh(cyl(0.024, 0.028, 0.56), 0x5a4028, { y: -0.17 })); // the haft
  g.add(mesh(cyl(0.036, 0.036, 0.03, 8), BRASS, { y: -0.43 })); // the collar
  g.add(mesh(cyl(0.032, 0.038, 0.15, 8), IRON, { y: -0.52 })); // the head's core
  for (let k = 0; k < 6; k++) {
    const a = (k / 6) * Math.PI * 2;
    g.add(mesh(box(0.012, 0.13, 0.042), IRON, { x: Math.cos(a) * 0.05, y: -0.52, z: Math.sin(a) * 0.05, ry: -a }));
  }
  g.add(mesh(ball(0.03), IRON, { y: -0.61 })); // the crown
}

// The skeleton's measurements, shared with playerAnim.js: it solves the knees
// from the bone lengths and plants the feet from the heights. Reshape the
// pieces freely, but a joint moved here must move its number too.
export const RIG = {
  waist: 0.6, // the roller pivot above the ground, standing tall
  pelvis: -0.05, // the pelvis below that pivot
  hipX: 0.12, // each hip joint out from the midline
  thigh: 0.265, // hip → knee
  shin: 0.255, // knee → ankle
  ankle: 0.035, // the ankle above the ground with the sole planted
  ball: 0.11, // ankle → ball of the foot, the pivot of a toe-off
  spine: 0.12, // the chest pivot above the pelvis: the belt line
  shoulderX: 0.33,
  shoulderY: 0.38, // above the spine pivot
  upperArm: 0.22, // shoulder → elbow
  forearm: 0.27, // elbow → the fist
  neck: 0.5, // the head pivot above the spine pivot
  stickDrop: 0.265, // the fist → the middle of the stick: held near its butt, which shows past the little finger
  hoeDrop: 0.21, // the fist → the middle of the hoe's shaft: held a quarter of the way down it...
  hoeOffHand: -0.18, // ...and the other hand above, toward the shaft's end (negative: up the shaft)
  // How the stick lies in the fist: not on along the forearm but across the
  // palm, leaving the thumb side at this angle (rad) to the forearm with the
  // wrist straight — a little short of square, as a fist closes on a handle.
  // playerAnim.js cocks the wrist about it, within WRIST.
  hold: 1.3,
  // The weapon slung across his back (player.js stowWeapon): the middle of the
  // stick this high above the spine pivot and this far behind it (z, past
  // the hood's cape — a thicker weapon stands off further by its own girth),
  // leaned back a little (lean, rad) and laid across him (tilt, rad: the grip
  // end up toward side 1, the stick hand's shoulder).
  back: { y: 0.24, z: -0.255, lean: -0.22, tilt: -0.62 },
};

// The wrist's reach either side of a straight hold (rad, the grip pivot's
// turn): cocked back toward the thumb, or snapped through toward the little
// finger. Every stick pose keeps inside it.
export const WRIST = { back: -0.35, snap: 0.6 };

// a round piece pressed flat front-to-back, the way a body is
function flat(m, z) {
  m.scale.z = z;
  return m;
}

// A jointed figure, facing +z. Every joint is a Group pivoted where the bone
// turns, with its geometry hanging below:
//
//   group ─ roller (the waist: leans, somersaults, lies down)
//            └ hips (the pelvis: twists and tilts with the stride)
//               ├ leg ×2: thigh ─ shin ─ foot
//               └ chest (the spine, at the belt)
//                  ├ arm ×2: upper ─ fore ( ─ grip ─ hold ─ slot ─ weapon / hoe, and the sickle, on arm 1)
//                  ├ back (the weapon slung across it, where it is not to be swung: player.js)
//                  └ head
//
// Side 0 is the figure's -x, side 1 its +x (the weapon hand). The animator
// (playerAnim.js) is the only thing that turns these joints.
export function buildPlayerMesh() {
  const group = new THREE.Group();
  const roller = new THREE.Group();
  roller.position.y = RIG.waist;
  group.add(roller);

  const hips = new THREE.Group();
  hips.position.y = RIG.pelvis;
  roller.add(hips);

  // the tunic's skirt flaring below the belt
  hips.add(flat(mesh(cyl(0.255, 0.305, 0.25, 8), tone(TUNIC, 0.96), { y: 0.0 }), 0.74));
  hips.add(flat(mesh(cyl(0.26, 0.26, 0.065, 8), LEATHER, { y: 0.12 }), 0.74)); // belt
  hips.add(mesh(box(0.06, 0.07, 0.03), 0xb08d4f, { y: 0.12, z: 0.19 })); // buckle
  hips.add(mesh(box(0.1, 0.13, 0.07), tone(LEATHER, 0.85), { x: 0.2, y: 0.03, z: 0.09, rz: -0.1 })); // belt pouch

  // legs: woollen hose into turned-down boots, bending at knee and ankle
  const makeLeg = (side) => {
    const thigh = new THREE.Group();
    thigh.position.set(side * RIG.hipX, 0, 0);
    thigh.rotation.order = 'ZXY'; // swing fore-and-aft first, then out to the side
    thigh.add(mesh(cyl(0.097, 0.088, RIG.thigh), HOSE, { y: -RIG.thigh / 2 }));
    thigh.add(mesh(ball(0.09), tone(HOSE, 0.94), { y: -RIG.thigh })); // the knee

    const shin = new THREE.Group();
    shin.position.y = -RIG.thigh;
    shin.add(mesh(cyl(0.086, 0.078, 0.15), HOSE, { y: -0.075 }));
    shin.add(mesh(cyl(0.086, 0.082, 0.14), BOOT, { y: -0.19 }));
    shin.add(mesh(cyl(0.096, 0.09, 0.045), LEATHER, { y: -0.125 })); // the boot's cuff
    thigh.add(shin);

    const foot = new THREE.Group();
    foot.position.y = -RIG.shin;
    foot.rotation.y = side * 0.12; // toes turned a little out
    foot.add(mesh(box(0.16, 0.09, 0.26), BOOT, { y: -0.01, z: 0.035 }));
    foot.add(mesh(box(0.14, 0.05, 0.08), tone(BOOT, 1.25), { y: 0.02, z: 0.15, rx: 0.3 })); // toe cap
    shin.add(foot);

    hips.add(thigh);
    return { thigh, shin, foot };
  };
  const legs = [makeLeg(-1), makeLeg(1)];

  const chest = new THREE.Group();
  chest.position.y = RIG.spine;
  hips.add(chest);

  // tunic: the chest and one honest patch
  chest.add(flat(mesh(cyl(0.225, 0.25, 0.46, 8), TUNIC, { y: 0.21 }), 0.72));
  chest.add(mesh(box(0.15, 0.13, 0.03), TUNIC_DARK, { x: 0.09, y: 0.24, z: 0.158, rz: 0.2 })); // patch
  // the hood, down: a cape over the shoulders and its cowl bunched at the nape
  chest.add(flat(mesh(cyl(0.19, 0.31, 0.17, 8), COWL, { y: 0.385 }), 0.8));
  chest.add(flat(mesh(cyl(0.12, 0.19, 0.08, 8), tone(COWL, 0.86), { y: 0.5 }), 0.86));
  chest.add(mesh(box(0.22, 0.13, 0.12), tone(COWL, 0.9), { y: 0.48, z: -0.15, rx: -0.25 }));

  // arms: a sleeve bending at the elbow, a cuff, a hand
  const makeArm = (side) => {
    const upper = new THREE.Group();
    upper.position.set(side * RIG.shoulderX, RIG.shoulderY, 0);
    upper.add(mesh(cyl(0.078, 0.07, RIG.upperArm), TUNIC, { y: -RIG.upperArm / 2 }));
    upper.add(mesh(ball(0.071), tone(TUNIC, 0.95), { y: -RIG.upperArm })); // the elbow

    const fore = new THREE.Group();
    fore.position.y = -RIG.upperArm;
    fore.add(mesh(cyl(0.069, 0.062, 0.2), TUNIC, { y: -0.1 }));
    fore.add(mesh(cyl(0.068, 0.068, 0.04), TUNIC_DARK, { y: -0.19 }));
    fore.add(mesh(box(0.1, 0.11, 0.1), SKIN, { y: -RIG.forearm }));
    upper.add(fore);

    chest.add(upper);
    return { upper, fore };
  };
  const arms = [makeArm(-1), makeArm(1)];

  // the stick hand closes: knuckles rolled over, the thumb wrapped round the
  // front of what it holds
  arms[1].fore.add(mesh(box(0.104, 0.035, 0.09), tone(SKIN, 0.9), { y: -RIG.forearm - 0.055, z: 0.005 }));
  arms[1].fore.add(mesh(box(0.035, 0.05, 0.04), tone(SKIN, 0.95), { x: -0.045, y: -RIG.forearm - 0.03, z: 0.04 }));

  // the trusty stick (or a sword, once he is a knight), turning in the fist at
  // the grip (the wrist). It lies across the fist, not along the arm: `hold`
  // turns it out of the thumb side.
  const grip = new THREE.Group();
  grip.position.y = -RIG.forearm;
  grip.rotation.order = 'YXZ'; // the forearm's twist first, then the wrist
  arms[1].fore.add(grip);
  const hold = new THREE.Group();
  hold.rotation.x = -RIG.hold;
  grip.add(hold);
  // `slot` holds the stick and nothing else: hidden while the weapon hangs on
  // the rack at home (player.setUnarmed), whatever else shows or hides it
  const slot = new THREE.Group();
  hold.add(slot);
  // every tier's weapon is built once and shown one at a time (player.js
  // setWeaponTier); `weapon` is what is in the fist, whichever it is
  const weapon = new THREE.Group();
  const weaponTiers = WEAPON_LOOKS.map((_, t) => {
    const w = weaponModel(t);
    w.group.visible = t === 0;
    weapon.add(w.group);
    return w;
  });
  slot.add(weapon);

  // Tools for the miller's strip, held in the same fist: hidden until he
  // works a ridge, when player.js swaps one in for the stick. Each is its own
  // Group, so it bakes apart and can be shown and hidden. The hoe is gripped
  // like the stick, across the fist (on `hold`), a quarter of the way down its
  // shaft — the other hand takes it above (playerAnim.js graspShaft) — its
  // blade hooked toward the side the blow travels. The sickle still runs on
  // down the line of the forearm.
  const hoe = new THREE.Group();
  hoe.add(mesh(cyl(0.022, 0.026, 0.92), tone(STICK, 1.15), { y: -RIG.hoeDrop })); // the shaft
  // the blade, set across the shaft's end and swept back a little toward the hand
  hoe.add(mesh(box(0.16, 0.035, 0.13), IRON, { y: -RIG.hoeDrop - 0.45, z: -0.055, rx: 0.4 }));
  const sickle = new THREE.Group();
  sickle.add(mesh(cyl(0.025, 0.022, 0.2), STICK, { y: -0.04 })); // the handle
  // the blade: a crescent of short flats hooking forward from the handle's end
  const HOOK = 0.14; // the crescent's radius
  for (let k = 0; k < 6; k++) {
    const a = 0.25 + k * 0.62; // round the crescent, from the handle
    sickle.add(
      mesh(box(0.012, 0.035 - k * 0.004, HOOK * 0.7), IRON, {
        y: -0.16 - HOOK * Math.sin(a),
        z: HOOK - HOOK * Math.cos(a),
        rx: Math.PI / 2 - a, // each flat lies along the curve
      })
    );
  }
  hoe.visible = false;
  sickle.visible = false;
  hold.add(hoe);
  grip.add(sickle);

  // The seedlip, for sowing: a shallow wicker basket of seed carried at his
  // left hip, the off hand steadying its rim while the stick hand casts from
  // it. It rides the chest, not a fist. (It has no shoulder strap: a straight
  // band across a round chest read as a stick run through his stomach.)
  const seedlip = new THREE.Group();
  const WICKER = 0xa8864f;
  const basket = mesh(cyl(0.17, 0.13, 0.11, 10), WICKER, { x: -0.13, y: 0.0, z: 0.25, rx: 0.25 });
  basket.scale.set(1.15, 1, 0.8);
  seedlip.add(basket);
  const rim = mesh(cyl(0.18, 0.18, 0.025, 10), tone(WICKER, 0.8), { x: -0.13, y: 0.055, z: 0.26, rx: 0.25 });
  rim.scale.set(1.15, 1, 0.8);
  seedlip.add(rim);
  const seed = mesh(cyl(0.16, 0.16, 0.02, 10), 0xd8c690, { x: -0.13, y: 0.05, z: 0.26, rx: 0.25 }); // the seed heaped in it
  seed.scale.set(1.12, 1, 0.78);
  seedlip.add(seed);
  seedlip.visible = false;
  chest.add(seedlip);

  // The hand lantern, hung at the off hip from a strap on the belt. Hidden
  // until he owns it (player/lantern.js shows it and lights it). Built before
  // bake() so the iron and horn fold into one mesh; the flame and the glow
  // stay apart, because they are not the shared Lambert material.
  const lantern = new THREE.Group();
  lantern.name = 'hand-lantern-model';
  // out to the off side and a little behind the hip, so the chase camera
  // (behind him) sees the cage and not only the pool of light
  lantern.position.set(-0.4, 0.1, -0.18);
  lantern.rotation.z = 0.35;
  lantern.scale.setScalar(1.55);
  const CAGE = 0x3a3a3f;
  const HORN = 0xc4924a;
  lantern.add(mesh(box(0.016, 0.055, 0.012), LEATHER, { y: 0.02, shadow: false })); // the strap
  lantern.add(mesh(cyl(0.016, 0.016, 0.012, 6), CAGE, { y: -0.012, shadow: false })); // the ring
  lantern.add(mesh(new THREE.ConeGeometry(0.055, 0.04, 4), CAGE, { y: -0.046, ry: Math.PI / 4, shadow: false }));
  for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
    lantern.add(mesh(box(0.012, 0.1, 0.012), CAGE, { x: x * 0.036, y: -0.11, z: z * 0.036, shadow: false }));
  }
  lantern.add(mesh(box(0.064, 0.082, 0.01), HORN, { y: -0.11, z: 0.038, shadow: false }));
  lantern.add(mesh(box(0.064, 0.082, 0.01), HORN, { y: -0.11, z: -0.038, shadow: false }));
  lantern.add(mesh(box(0.01, 0.082, 0.064), HORN, { x: 0.038, y: -0.11, shadow: false }));
  lantern.add(mesh(box(0.01, 0.082, 0.064), HORN, { x: -0.038, y: -0.11, shadow: false }));
  lantern.add(mesh(box(0.078, 0.016, 0.078), CAGE, { y: -0.162, shadow: false }));
  lantern.add(mesh(cyl(0.012, 0.014, 0.045, 5), 0xefe6cc, { y: -0.125, shadow: false })); // the candle
  const flame = new THREE.Mesh(new THREE.ConeGeometry(0.013, 0.038, 5), new THREE.MeshBasicMaterial({ color: 0xffe08a }));
  flame.name = 'flame';
  flame.position.y = -0.09;
  lantern.add(flame);
  const glow = glowSprite(0xffc266, 1.15, 0.7);
  glow.name = 'glow';
  glow.position.y = -0.1;
  lantern.add(glow);
  lantern.visible = false;
  chest.add(lantern);

  // Where the weapon rides when it is not in his hand and not laid down: slung
  // across his back, the grip up over the stick-hand shoulder (player.js
  // moves the weapon mesh here — where swinging is not allowed, and in the
  // water). Nothing of its own: no strap (a straight band across a round
  // chest reads as a stick through his stomach). RIG.back is its place.
  const back = new THREE.Group();
  back.position.set(0, RIG.back.y, RIG.back.z);
  back.rotation.set(RIG.back.lean, 0, RIG.back.tilt);
  chest.add(back);

  // head: a faceted skull under a thatch of dark hair
  const head = new THREE.Group();
  head.position.y = RIG.neck;
  chest.add(head);
  head.add(mesh(cyl(0.07, 0.085, 0.1), tone(SKIN, 0.92), { y: 0.0 })); // neck
  const skull = mesh(new THREE.SphereGeometry(0.17, 8, 6), SKIN, { y: 0.17 });
  skull.scale.set(1, 1.02, 0.96);
  head.add(skull);
  for (const s of [-1, 1]) {
    head.add(mesh(box(0.028, 0.06, 0.045), tone(SKIN, 0.9), { x: s * 0.17, y: 0.15, z: 0.0 })); // ear
    head.add(mesh(box(0.036, 0.046, 0.02), EYE, { x: s * 0.066, y: 0.187, z: 0.15, shadow: false })); // an eye each side of the nose
  }
  head.add(mesh(box(0.042, 0.058, 0.05), tone(SKIN, 0.93), { y: 0.155, z: 0.17 })); // nose
  head.add(mesh(box(0.062, 0.012, 0.02), 0x8a5a44, { y: 0.1, z: 0.153, shadow: false })); // mouth

  // the hair, the brows and whatever beard and lines his years have given
  // him: a Group of its own, rebuilt when his looks change (applyLooks)
  const hairdo = new THREE.Group();
  head.add(hairdo);
  dressHead(hairdo, lookFor(CONFIG.hero.looks));

  bake(group);
  return { group, roller, hips, chest, head, hairdo, legs, arms, grip, hold, slot, back, weapon, weaponTiers, lantern, tools: { hoe, sickle, seedlip } };
}

// ---------- his height and his age (CONFIG.hero; the save's `looks`) ----------

const GREY = 0x8f8b84;
const WHITE = 0xe2ded4;
const lerp = (a, b, t) => a + (b - a) * t;
function mixHex(a, b, t) {
  const c = (sh) => Math.round(lerp((a >> sh) & 255, (b >> sh) & 255, t));
  return (c(16) << 16) | (c(8) << 8) | c(0);
}
const span = (v, a, b) => Math.min(1, Math.max(0, (v - a) / (b - a)));

// What a height (inches) and an age (years) make of him — pure, so the
// creator's words and the smoke suite read the same thing the body wears:
//   scale       the whole figure, against the height it is built at
//   head        the head against the body: a short man's head is larger for
//               his frame, a tall man's a little smaller, a boy's larger yet
//   hair        its colour: dark till his late thirties, greying, white past seventy
//   recede      0 a full head of hair · 1 the brow gone back · 2 thin on top · 3 bald but for a fringe round the back
//   beard       0 none (he is young, or shaves — the default 25 has none) · 1 short · 2 full
//   lines       lines on the brow: 0, 1, 2
//   stoop       how far his back has bent (rad), past fifty-five
export function lookFor({ height, age } = CONFIG.hero.looks) {
  const H = CONFIG.hero;
  const h = Math.min(H.height.max, Math.max(H.height.min, Number(height) || H.looks.height));
  const a = Math.min(H.age.max, Math.max(H.age.min, Number(age) || H.looks.age));
  const scale = h / H.height.base;
  const head = Math.pow(scale, -0.22) * (1 + 0.012 * Math.max(0, 18 - a));
  const greying = span(a, 38, 60) * 0.7 + span(a, 60, 76) * 0.3;
  const hair = greying < 0.7 ? mixHex(HAIR, GREY, greying / 0.7) : mixHex(GREY, WHITE, (greying - 0.7) / 0.3);
  const recede = a >= 80 ? 3 : a >= 68 ? 2 : a >= 55 ? 1 : 0;
  const beard = a >= 45 ? 2 : a >= 28 ? 1 : 0;
  const lines = a >= 65 ? 2 : a >= 50 ? 1 : 0;
  const stoop = 0.3 * span(a, 55, 88);
  return { height: h, age: a, scale, head, hair, recede, beard, lines, stoop };
}

// a height in inches, as it is said: 5 ft 7 in → "5′7″"
export function heightWords(inches) {
  const ft = Math.floor(inches / 12);
  const inch = Math.round(inches - ft * 12);
  return `${ft}′${inch}″`;
}

// Hair, brows, beard and the lines on his brow, laid into `g` (the head's
// hairdo group, emptied first). At 25 with dark hair it is exactly the
// figure as it was first built.
function dressHead(g, look) {
  for (const c of [...g.children]) {
    g.remove(c);
    c.geometry?.dispose();
  }
  const HAIRC = look.hair;
  // the cap: tipped back off the brow, further back as the brow recedes; gone
  // to a fringe round the back of the head at the last
  if (look.recede < 3) {
    const theta = [1.72, 1.62, 1.4][look.recede];
    const rx = [-0.5, -0.78, -1.05][look.recede];
    g.add(mesh(new THREE.SphereGeometry(0.183, 8, 5, 0, Math.PI * 2, 0, theta), HAIRC, { y: 0.18, rx }));
  } else {
    g.add(mesh(new THREE.SphereGeometry(0.181, 8, 4, Math.PI * 0.62, Math.PI * 0.76, 1.2, 0.75), HAIRC, { y: 0.17 })); // a fringe round the back
  }
  if (look.recede === 0) {
    // the ragged fringe over the brow
    g.add(mesh(box(0.25, 0.055, 0.06), HAIRC, { y: 0.275, z: 0.125, rx: 0.35 }));
    g.add(mesh(box(0.09, 0.05, 0.06), tone(HAIRC, 1.15), { x: -0.05, y: 0.262, z: 0.14, rx: 0.3, rz: 0.25 }));
  }
  for (const s of [-1, 1]) {
    g.add(mesh(box(0.03, 0.1, 0.08), HAIRC, { x: s * 0.162, y: 0.19, z: 0.02 })); // tufts by the ears
    // the brows: bushier past sixty-five
    const bushy = look.lines >= 2 ? 1.5 : 1;
    g.add(mesh(box(0.058, 0.014 * bushy, 0.02), HAIRC, { x: s * 0.066, y: 0.228, z: 0.152, rz: s * -0.14, shadow: false }));
  }
  // the beard: a short one along the jaw, or a full one down off the chin
  if (look.beard) {
    const full = look.beard === 2;
    const beardC = tone(HAIRC, 0.95);
    for (const s of [-1, 1]) g.add(mesh(box(0.035, 0.11, 0.13), beardC, { x: s * 0.138, y: 0.11, z: 0.065 }));
    g.add(mesh(box(0.2, full ? 0.13 : 0.07, full ? 0.09 : 0.07), beardC, { y: full ? 0.05 : 0.075, z: full ? 0.12 : 0.125, rx: full ? 0.18 : 0 }));
    g.add(mesh(box(0.1, 0.024, 0.03), tone(HAIRC, 0.88), { y: 0.125, z: 0.168, shadow: false })); // the moustache, over the mouth
  }
  // lines on the brow
  for (let k = 0; k < look.lines; k++) {
    g.add(mesh(box(0.11 - k * 0.02, 0.007, 0.01), tone(SKIN, 0.72), { y: 0.247 + k * 0.016, z: 0.148 - k * 0.006, shadow: false }));
  }
  bake(g);
}

// His height and age put on the figure: its size, the head against it, and
// a head of hair to suit his years. Returns the look (player.js keeps it:
// the animator reads its stoop, the seats its scale).
export function applyLooks(m, looks) {
  const look = lookFor(looks);
  m.group.scale.setScalar(look.scale);
  m.head.scale.setScalar(look.head);
  dressHead(m.hairdo, look);
  m.look = look;
  return look;
}
