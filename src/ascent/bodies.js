import * as THREE from 'three';
import { mesh, bake, tone, hull, smoothstep } from '../scene/meshUtils.js';
import { buildMan, createManAnimator, MAN } from '../folk/man.js';
import { buildWoman, createWomanAnimator, FIGURE } from '../folk/figure.js';
import { createChores } from '../folk/chores.js';
import { skinFigure } from '../folk/skin.js';
import { glowSprite } from '../scene/sprites.js';
import { daylight } from '../scene/daylight.js';
import { buildKnight } from '../scene/trainingYard.js';

// The five masters' bodies (The Four Masters, five since The Five Virtues; DESIGN §5, §9): Sir Warin as v5 built him (trainingYard.js
// buildKnight), and three more built the way he is — the village's own rigs (a man of man.js, a woman of
// figure.js), their dress hung on the rig's own joints and folded with the rest into ONE skin (skin.js), so a
// master costs one draw call standing (and one in the sun's shadow pass), as a householder does.
//
//   Dame Idonea      the wizard: a woman of figure.js, tall for one; soot-black gown, a lichen-green hood with a
//                    long tail (a liripipe), a green mantle, a pewter brooch, a girdle book. Her lantern staff.
//   Master Gervase   the artificer: a man of man.js, stooped from his bench; an umber cote under a scorched leather
//                    over-cote, a soot felt cap, a grizzled beard, a glove, a satchel of drawings, a set square,
//                    a reading-stone on a cord, great compasses at his hip. His mallet.
//   Elder Oswin      the meric (The Five Virtues): a man of man.js; a long moss-green gown to his shins, a rope
//                    girdle, a seed pouch, herbs in his girdle, white hair and a long white beard; he leans on his
//                    staff (chores.js `lean`), talking or not, and keeps both hands on it as he turns to a man
//   Lady Basilia     the dragic (the sorcerer, until The Five Virtues): a woman of figure.js; a murrey gown, a black mantle lined with vair, the white
//                    barbette and fillet, her hair in a gold net, gilt at her girdle. Fire in her open palm.
//
// buildMasterBody(id, { seed }) → { id, group, rig, anim, height, idle, talk, extras, station, blow() }
//   group    stand it at the master's post: origin at his feet, on the floor there; rotation.y = a faces (sin a, cos a)
//   anim     the rig's own animator: anim.update(dt, intent) each step, anim.nod(), anim.headAt(out), anim.dim(k) …
//            For the three new masters its update also keeps what is theirs alone: the lantern's and the palm flame's
//            glow after dark (by daylight.night; NO light is added — a glow sprite, the village's way), the flame's
//            flicker, and — given no gaze — his eyes on the work of his idle (the book, the engine, the coals).
//   height   to the crown of the head, standing (an E spot's `raise` is height + 0.5)
//   idle     the intent to pass while nobody talks with the master; talk, the intent while he talks with someone.
//            Both are the master's own (frozen): add the owner's to a copy — anim.update(dt, { ...body.idle, gaze, speak })
//   extras   the things shown and hidden, each costing its draws only while shown (they hang on the rig's joints):
//            idonea { lanternStaff, lantern, lanternHalo } · gervase { mallet } · basilia { flame, flameHalo } · warin {}
//            · oswin { staff } (in his hands whenever he is drawn: he leans on it idle and talking alike)
//   station  what his intents want of the place, in his own frame (STATIONS below): the place builds it so
//   blow()   the sound of a blow of his that landed since it was last asked — 'tap' (the mallet), 'knock' (his
//            three raps: sfx.knock) — or null. Ask each step after anim.update and play it as householder.js plays
//            a neighbour's work, as loud as it is near.
//
// Whoever owns a master (src/ascent/mentors.js) stands the group at his post, on the floor there; turns him to the
// one he talks with (the head alone gives up past ~1.8 rad off his facing); and passes gaze within his watch.

export const MASTER_BODIES = ['warin', 'idonea', 'gervase', 'basilia', 'oswin'];

// How tall each is built: the two women and the stooped man stand about level with the player (his crown 1.53 above
// his feet), Sir Warin a little over (buildKnight's own 1.1).
const SIZE = { idonea: 1.1, gervase: 1.05, basilia: 1.1, oswin: 1.06 };
const STOOP = 0.1; // Master Gervase's back, bent over a bench all his life (radians)

// What each master's intents want of the place, in his own frame — in metres, whatever his size: `ahead` before
// his feet along his facing, `up` above the floor his feet are on, `aside` to HIS RIGHT (positive) or left (negative).
// Measured on the bodies as built, every moment of their rounds; scripts/bench/bodies.node.mjs stands each piece of
// furniture here as a solid and fails if a hand misses it, or anything of him goes into it.
export const STATIONS = {
  warin: {}, // (as v5: he stands at his post; nothing before him)
  oswin: {}, // (he leans on his staff by his spring: nothing before him either)
  idonea: {
    // her idle (`read`): a book open on a lectern before her, her palms on its two pages; every 7 s her right hand
    // turns a page over to the left. A desk sloped up away from her, on a stand. Her forearms come down to the book
    // from above and before it (a reader's arms slope down to her elbows as the desk slopes up away from her): so the
    // desk begins just short of her palms, and nothing of the lectern stands nearer her than `near` above its foot.
    lectern: {
      near: 0.4, // the desk's near (low) edge, ahead of her feet
      far: 0.66, // …its far (high) edge
      nearUp: 0.913, // the top of the open book at the near edge — her palms rest on it 0.43 ahead (the board below it)
      slope: 0.3, // how steeply the desk rises away from her (rad): the book's top 0.08 higher at the far edge
      width: 0.56, // side to side, the book open (her palms rest either side of its middle, 0.2 apart)
      clear: 0.31, // nothing of the stand nearer her feet than this within 0.15 of the floor (her toes reach 0.28)
    },
    // her talk (`staffLean`): her lantern staff planted beside her right foot, the lantern hung at her head's height
    // a long arm out to her right. Keep this clear of walls and shelves: the staff stands 0.23 to her right and 0.2
    // ahead, the lantern 0.5 to her right; the whole of it within these (and up to `top`)
    staff: { aside: [0.2, 0.6], ahead: [0.1, 0.25], top: 1.76 },
    eyes: { ahead: 0.5, up: 0.94, aside: -0.02 }, // where her eyes rest while she reads (the book)
  },
  gervase: {
    // his idle (`peg`): at his trestle table, his gloved left hand on it beside the work (a small engine), steadying it;
    // the mallet's head coming down on the work once a round (the village's `hammer` would swing it past his face)
    table: {
      near: 0.26, // the table's near edge, ahead of his feet (his knees and the over-cote clear it)
      up: 0.7, // its top: his left hand rests on it 0.48 to 0.61 ahead, 0.14 to 0.25 to his LEFT — keep that free
      depth: 0.7, // near edge to far
      width: 1.6, // side to side (a trestle's length), centred on him
      // the work on it: its top `up` over the table, within `ahead` and `aside` (to his right). The mallet's head comes
      // down on it at `at` (to 0.835, the tap sounding a frame before); nothing of the mallet or his fist goes into it
      work: { up: 0.13, ahead: [0.55, 0.77], aside: [-0.12, 0.14], at: { ahead: 0.66, aside: 0.02 } },
    },
    // the knock (the chore `knock`, held one round): stand him `ahead` out from the face, square to it — his right fist
    // lands `up` above his feet, `aside` to his right of his middle (the player's own knock: 0.40 out, 1.16–1.21 up,
    // 0.47 to his right). One E's knock is one round of three raps.
    knock: { ahead: 0.42, up: 1.16, aside: 0.105 },
    eyes: { ahead: 0.66, up: 0.83, aside: 0.02 }, // the work under his mallet
  },
  basilia: {
    // her idle (`tend`): her hands held out over the coals of a great brazier on a stone stand
    brazier: {
      ahead: 0.56, // the bowl's middle, ahead of her feet
      rimUp: 0.68, // its rim, above her floor (her hands are held 0.13 to 0.21 over it: keep the flames lower than that)
      radius: 0.36, // the bowl's (its near rim then 0.2 ahead of her feet, clear of her gown)
      depth: 0.2, // the bowl, rim to foot
      clear: 0.31, // nothing of the stand nearer her feet than this within 0.15 of the floor (her toes reach 0.28)
    },
    eyes: { ahead: 0.56, up: 0.7, aside: 0 }, // the coals
  },
};

// the folk's chore frames: how high each body's shoulders stand (chores.js writes every hand place in these units)
const WOMAN_D = { H: FIGURE.hip + FIGURE.spine + FIGURE.shoulderY, upper: FIGURE.upperArm, fore: FIGURE.forearm, tall: FIGURE.height };
const MAN_D = { H: MAN.hip - 0.025 + MAN.spine + MAN.shoulderY, upper: MAN.upperArm, fore: MAN.forearm, tall: MAN.height };

const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
const cyl = (rt, rb, h, seg = 8) => new THREE.CylinderGeometry(rt, rb, h, seg);
const flat = (m, k) => ((m.scale.z = k), m); // a round piece pressed flat front-to-back, the way a body is

// Pieces built in a joint's own frame, folded, and dressed in the figure's cloth (scholars.js's wear(), foeMesh.js's
// kit()): so skinFigure folds them into the one skin with the rest of the body.
function wear(rig, joint, build) {
  const g = new THREE.Group();
  build(g);
  bake(g);
  g.traverse((o) => {
    if (o.isMesh && o.material.vertexColors) o.material = rig.cloth;
  });
  joint.add(g);
  return g;
}
// A cloak's length (armor.js's way): a hull between two rings, each [y, half-width, z of its front edges, z at the
// back] — round the back from one front edge to the other.
function cloak(top, bottom) {
  const pts = [];
  for (const [y, w, zf, zb] of [top, bottom]) {
    for (let i = 0; i <= 6; i++) {
      const a = (i * Math.PI) / 6;
      pts.push([w * Math.cos(a), y, zf + (zb - zf) * Math.sin(a)]);
    }
  }
  return hull(pts);
}
// a bar from a to b (a cord, a strap, a tail of cloth)
function bar(g, a, b, w, color, d = w, opts = {}) {
  const from = new THREE.Vector3(...a);
  const to = new THREE.Vector3(...b);
  const m = mesh(box(w, from.distanceTo(to), d), color, opts);
  m.position.copy(from).add(to).multiplyScalar(0.5);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), to.sub(from).normalize());
  g.add(m);
  return m;
}
// What the woman's figure carries for the folk of the village and a master never wants (people.js's unburden):
// hidden they were never drawn, but each was walked every frame with the rest of her.
function unburden(rig, { keepLight = false } = {}) {
  for (const o of [rig.lapCloth, rig.lapFall, rig.bundle, rig.pod, ...rig.thread, ...(keepLight ? [] : [rig.rush])]) o.parent?.remove(o);
}
// …and the man's: the thatcher's five things
const THATCHERS = ['leggett', 'handful', 'rod', 'hook', 'shouldered'];

// Bake what was added to the joints, put the whole figure in its one cloth, size it, give it its animator, skin it.
function finish(rig, { size, woman, chores, seed, stoop = 0, steady = false }) {
  bake(rig.group);
  rig.group.traverse((o) => {
    if (o.isMesh && o.material.vertexColors && o.material !== rig.cloth) o.material = rig.cloth;
  });
  rig.group.scale.setScalar(size);
  const anim = woman ? createWomanAnimator(rig, { seed, chores, stoop }) : createManAnimator(rig, { seed, chores, stoop, steady });
  rig.group.updateMatrixWorld(true);
  rig.skin = skinFigure(rig.group, rig.cloth);
  rig.chores = chores;
  anim.reset({});
  rig.head.updateWorldMatrix(true, false);
  const height = rig.head.getWorldPosition(new THREE.Vector3()).y + 0.315 * size; // to the crown of the head, standing
  return { anim, height };
}

// after dark: how much a glow shows (as housewife.js lights her rushlight)
const dark = () => smoothstep(daylight.night, 0.3, 0.75);

// ===================== Dame Idonea, the wizard =====================
const IDONEA_LOOK = {
  gown: 0x2f2a2c, // soot-black wool with a warm cast: her house's own dark
  smock: 0xd6ccb0, // unbleached linen at the throat and the cuffs
  linen: 0xd6ccb0,
  hair: 0xd8d2c6, // white: a line of it under the hood's edge
  skin: 0xd5a886,
  lips: 0x99594a,
  belt: 0x3b3438,
  shoe: 0x29231f,
  hose: 0x3a332d,
  headdress: 'hood',
  hood: 0x4d5440, // lichen green-grey: old stone and moss
  apron: false,
  purse: false,
  plait: false,
  tally: false,
  sleeves: 'long',
};
const PEWTER = 0x9ea3a6;
const CORD = 0xbdb39a;
function buildIdonea(seed) {
  const rig = buildWoman(IDONEA_LOOK);
  unburden(rig);
  const { chest, body } = rig;
  const HOOD = IDONEA_LOOK.hood;
  // A mantle of the hood's green down her back from her shoulders to the backs of her knees: its upper length hangs on
  // her chest, its lower on her hips (so it falls plumb as she bows to her book, not out behind her like a board),
  // the two meeting at her belt, about which her chest turns.
  wear(rig, chest, (g) => {
    g.add(mesh(cloak([0.43, 0.12, -0.04, -0.135], [0.3, 0.235, -0.06, -0.178]), HOOD));
    g.add(mesh(cloak([0.3, 0.235, -0.06, -0.178], [0.0, 0.25, -0.05, -0.2]), tone(HOOD, 0.95)));
    // …and a hand's breadth more of it below her belt, inside the lower length while she stands straight: as she bows,
    // the upper length's hem lifts off the lower at her back, and this fills what would open there
    g.add(mesh(cloak([0.0, 0.248, -0.05, -0.198], [-0.09, 0.256, -0.052, -0.212]), tone(HOOD, 0.95)));
    // the hood's long tail (a liripipe) down her back, lying on the mantle to below her belt (all of it hung from her
    // chest: as she bows to her book it swings a little out from her, as a tail of cloth does)
    bar(g, [0.0, 0.44, -0.165], [0.012, 0.3, -0.19], 0.05, tone(HOOD, 0.85), 0.026);
    bar(g, [0.012, 0.3, -0.19], [0.03, -0.1, -0.222], 0.046, tone(HOOD, 0.85), 0.024);
    // a pewter ring brooch at her throat, its pin across it
    g.add(mesh(new THREE.TorusGeometry(0.03, 0.008, 4, 10), PEWTER, { y: 0.37, z: 0.126, rx: -0.12, shadow: false }));
    g.add(mesh(box(0.07, 0.008, 0.008), tone(PEWTER, 0.8), { y: 0.37, z: 0.132, rz: 0.4, shadow: false }));
  });
  wear(rig, body, (g) => {
    // the mantle's lower length, from her belt (the chest's own pivot, 0.1 up) to the backs of her knees
    g.add(mesh(cloak([0.1, 0.25, -0.05, -0.2], [-0.2, 0.285, -0.06, -0.26]), tone(HOOD, 0.9)));
    g.add(mesh(cloak([-0.2, 0.285, -0.06, -0.26], [-0.225, 0.288, -0.06, -0.265]), tone(HOOD, 0.6))); // its hem, dark with the floor's dust
    // at her girdle: a cord, its two ends hanging, and a small book on a strap at her left hip (a girdle book)
    bar(g, [0.03, 0.1, 0.12], [0.05, -0.2, 0.15], 0.014, CORD);
    bar(g, [0.05, 0.1, 0.12], [0.09, -0.15, 0.14], 0.014, CORD);
    bar(g, [0.14, 0.09, 0.08], [0.16, -0.02, 0.1], 0.012, 0x4a3226);
    g.add(mesh(box(0.035, 0.12, 0.09), 0x5b2f2a, { x: 0.165, y: -0.08, z: 0.1, rz: -0.08 }));
    g.add(mesh(box(0.03, 0.11, 0.082), 0xe8dfc6, { x: 0.17, y: -0.08, z: 0.101, rz: -0.08, shadow: false }));
  });
  const chores = createChores(rig, WOMAN_D);
  const { anim, height } = finish(rig, { size: SIZE.idonea, woman: true, chores, seed });

  // her lantern staff, built now (hidden) so that its lantern can be given its glow: after dark, a halo about its
  // panes that breathes a little, as a flame behind horn does (it hangs on the staff, so it shows only with it)
  const made = chores.toolOf('lanternStaff');
  const lanternStaff = made.group;
  const lantern = lanternStaff.getObjectByName('lantern-panes');
  const lanternHalo = glowSprite(0xffb860, 0.55, 0.62);
  lanternHalo.position.set(made.lantern.x, made.lantern.y, made.lantern.z);
  lanternHalo.visible = false;
  lanternStaff.add(lanternHalo);
  let t = seed % 7;
  const after = (dt) => {
    t += dt;
    const k = dark();
    lanternHalo.visible = k > 0.05;
    lanternHalo.material.opacity = 0.62 * k * (1 + Math.sin(t * 7.3) * 0.05 + Math.sin(t * 17.9) * 0.04);
  };
  return {
    rig,
    anim,
    height,
    idle: { chore: 'read' },
    talk: { chore: 'staffLean' },
    extras: { lanternStaff, lantern, lanternHalo },
    after,
  };
}

// ===================== Master Gervase, the artificer =====================
const GERVASE_LOOK = {
  tunic: 0x6b5a3c, // a cote of oiled umber
  hood: 0x2f2b28, // his felt cap, soot-dark
  hose: 0x3d3630,
  shoe: 0x2c241d,
  belt: 0x3a2a1c,
  leather: 0x6a4a30,
  skin: 0xc4916a,
  beard: 0x7d756a, // grizzled
  brow: 0x5e564c,
  hair: 0x857d72,
  lips: 0x92574a,
  head: 'cap',
  chin: 'short',
  cape: false,
  pads: false,
  palm: false,
  apron: null,
  sleeves: 'long',
};
const BRASS = 0xb8913c;
const OAK_DARK = 0x5a4632;
const SCORCHED = 0x4a3423;
function buildGervase(seed) {
  const rig = buildMan({ ...GERVASE_LOOK, overcoat: true });
  for (const k of THATCHERS) rig[k].removeFromParent();
  const { chest, body, arms } = rig;
  // a sleeveless over-cote of scorched leather, to the knee and split at the sides, over the cote
  wear(rig, chest, (g) => {
    g.add(flat(mesh(cyl(0.18, 0.162, 0.33, 10), SCORCHED, { y: 0.163 }), 0.76));
    g.add(flat(mesh(cyl(0.11, 0.205, 0.09, 10), tone(SCORCHED, 0.96), { y: 0.357 }), 0.8));
    for (const [x, y] of [[-0.06, 0.24], [0.05, 0.12], [-0.02, 0.06]]) g.add(mesh(box(0.04, 0.03, 0.01), 0x2a1d14, { x, y, z: 0.135, shadow: false })); // burns
    // a reading-stone on a cord round his neck: a brass rim and a pale lens, on his breastbone
    bar(g, [-0.07, 0.4, 0.1], [0, 0.26, 0.135], 0.008, 0x3a2a1c);
    bar(g, [0.07, 0.4, 0.1], [0, 0.26, 0.135], 0.008, 0x3a2a1c);
    g.add(mesh(new THREE.TorusGeometry(0.03, 0.007, 4, 10), BRASS, { y: 0.24, z: 0.142, rx: -0.1, shadow: false }));
    g.add(mesh(cyl(0.026, 0.026, 0.006, 10), 0xcfe0dd, { y: 0.24, z: 0.142, rx: Math.PI / 2 - 0.1, shadow: false }));
    // the satchel's strap, over his right shoulder to his left hip, before and behind
    bar(g, [-0.15, 0.4, 0.05], [0.16, 0.0, 0.14], 0.03, 0x5a3a24, 0.012);
    bar(g, [-0.15, 0.4, -0.06], [0.16, 0.0, -0.13], 0.03, 0x5a3a24, 0.012);
  });
  wear(rig, body, (g) => {
    g.add(flat(mesh(cyl(0.18, 0.235, 0.34, 10), SCORCHED, { y: -0.08 }), 0.8));
    g.add(flat(mesh(cyl(0.236, 0.24, 0.025, 10), tone(SCORCHED, 0.8), { y: -0.25 }), 0.8));
    // the satchel at his left hip, two rolls of drawings standing out of it
    g.add(mesh(box(0.06, 0.15, 0.17), 0x5a3a24, { x: 0.215, y: -0.03, z: 0.02 }));
    g.add(mesh(box(0.065, 0.04, 0.175), tone(0x5a3a24, 0.8), { x: 0.216, y: 0.035, z: 0.02 }));
    g.add(mesh(cyl(0.022, 0.022, 0.22, 6), 0xe3d7b8, { x: 0.215, y: 0.09, z: -0.02, rz: 0.15 }));
    g.add(mesh(cyl(0.018, 0.018, 0.2, 6), 0xd9cba7, { x: 0.212, y: 0.08, z: 0.04, rz: 0.25 }));
    // a pair of great compasses hung at his right hip, points down: the master builder's mark
    const comp = new THREE.Group();
    comp.position.set(-0.2, 0.06, 0.06);
    comp.rotation.set(0.1, 0, 0.08);
    bar(comp, [0, 0, 0], [-0.03, -0.42, 0.0], 0.016, OAK_DARK, 0.012);
    bar(comp, [0, 0, 0], [0.03, -0.42, 0.0], 0.016, OAK_DARK, 0.012);
    comp.add(mesh(cyl(0.022, 0.022, 0.02, 8), BRASS, { rx: Math.PI / 2 }));
    for (const s of [-1, 1]) comp.add(mesh(new THREE.ConeGeometry(0.009, 0.04, 4), 0x8a8f94, { x: s * 0.031, y: -0.44, rx: Math.PI }));
    g.add(comp);
    // a set square tucked in his belt behind
    bar(g, [0.04, 0.14, -0.16], [0.04, -0.12, -0.18], 0.03, OAK_DARK, 0.012);
    bar(g, [0.04, -0.12, -0.18], [0.2, -0.12, -0.15], 0.03, OAK_DARK, 0.012);
  });
  // a leather glove on his left hand, burnt dark at the fingers (the hand he holds hot work with)
  wear(rig, arms[1].fore, (g) => {
    g.add(mesh(box(0.08, 0.1, 0.082), 0x6a4a30, { y: -MAN.forearm }));
    g.add(mesh(cyl(0.052, 0.048, 0.07, 8), 0x6a4a30, { y: -MAN.forearm + 0.07 }));
  });
  const chores = createChores(rig, MAN_D);
  // (steady: watching a man come near, he turns his head alone — his glove kept on his table, his mallet on the work)
  const { anim, height } = finish(rig, { size: SIZE.gervase, woman: false, chores, seed, stoop: STOOP, steady: true });
  const mallet = chores.toolOf('mallet').group;
  return { rig, anim, height, idle: { chore: 'peg' }, talk: {}, extras: { mallet } };
}

// ===================== Lady Basilia, the dragic (v5's sorcerer) =====================
const BASILIA_LOOK = {
  gown: 0x5c1d31, // murrey: a deep red-purple
  smock: 0xefe7d3,
  linen: 0xf1ece0, // her barbette and fillet, white
  hair: 0x1e1612,
  skin: 0xc58d63,
  lips: 0xa0464a,
  belt: 0x2b1b1f,
  shoe: 0x281e1e,
  hose: 0x3a2c2c,
  headdress: 'barbette',
  net: 0xc9a14a,
  light: 'palm',
  apron: false,
  purse: false,
  plait: false,
  tally: false,
  sleeves: 'long',
};
const GOLD = 0xc9a14a;
const VAIR = 0xd8d3c9; // grey-white squirrel: a lady's fur lining
const MANTLE = 0x1f1b24;
function buildBasilia(seed) {
  const rig = buildWoman(BASILIA_LOOK);
  unburden(rig, { keepLight: true });
  const { chest, body, arms } = rig;
  // A black mantle off both shoulders to her calves, lined with vair that shows at its front edges: its upper length on
  // her chest, its lower on her hips, meeting at her belt.
  wear(rig, chest, (g) => {
    g.add(mesh(cloak([0.42, 0.17, -0.02, -0.14], [0.33, 0.27, 0.04, -0.19]), MANTLE));
    g.add(mesh(cloak([0.33, 0.27, 0.04, -0.19], [0.0, 0.3, 0.07, -0.23]), tone(MANTLE, 0.94)));
    g.add(mesh(cloak([0.0, 0.297, 0.068, -0.227], [-0.09, 0.306, 0.07, -0.243]), tone(MANTLE, 0.94))); // (as Dame Idonea's: what her bow opens at her back)
    for (const s of [-1, 1]) bar(g, [s * 0.27, 0.33, 0.05], [s * 0.3, 0.0, 0.08], 0.035, VAIR, 0.035); // the lining at the front edges
    // the mantle's cord across her breast, between two gilt bosses
    for (const s of [-1, 1]) g.add(mesh(cyl(0.026, 0.026, 0.014, 8), GOLD, { x: s * 0.12, y: 0.31, z: 0.122, rx: Math.PI / 2 - 0.12, shadow: false }));
    bar(g, [-0.12, 0.31, 0.13], [0.12, 0.29, 0.13], 0.01, GOLD, 0.008, { shadow: false });
  });
  wear(rig, body, (g) => {
    // the mantle's lower length, from her belt to her calves
    g.add(mesh(cloak([0.1, 0.3, 0.07, -0.23], [-0.26, 0.34, 0.08, -0.3]), MANTLE));
    g.add(mesh(cloak([-0.26, 0.34, 0.08, -0.3], [-0.285, 0.342, 0.08, -0.305]), tone(MANTLE, 0.7))); // its hem
    for (const s of [-1, 1]) bar(g, [s * 0.3, 0.1, 0.08], [s * 0.34, -0.27, 0.09], 0.035, VAIR, 0.035);
    // a girdle of gilt plaques, its end hanging down her front
    for (let i = 0; i < 6; i++) {
      const a = -1.1 + i * 0.44;
      g.add(mesh(box(0.03, 0.03, 0.01), GOLD, { x: Math.sin(a) * 0.15, y: 0.1, z: Math.cos(a) * 0.118, ry: a, shadow: false }));
    }
    bar(g, [0.02, 0.09, 0.122], [0.04, -0.28, 0.17], 0.024, tone(BASILIA_LOOK.belt, 1.3), 0.008);
  });
  // gold rings on her fingers
  for (const arm of arms) wear(rig, arm.fore, (g) => g.add(mesh(box(0.074, 0.016, 0.074), GOLD, { y: -FIGURE.forearm - 0.03, shadow: false })));
  const chores = createChores(rig, WOMAN_D);
  const { anim, height } = finish(rig, { size: SIZE.basilia, woman: true, chores, seed });

  // the fire in her palm: upright, a little alive, and glowing after dark (figure.js's `light`, built 'palm')
  const { flame, halo: flameHalo } = rig;
  flameHalo.visible = false;
  let t = seed % 7;
  const after = (dt) => {
    t += dt;
    flame.scale.set(1 + Math.sin(t * 9.1) * 0.06, 1 + Math.sin(t * 13.7) * 0.12 + Math.sin(t * 5.3) * 0.06, 1 + Math.sin(t * 9.1) * 0.06);
    const k = dark();
    flameHalo.visible = k > 0.05;
    flameHalo.material.opacity = 0.6 * k;
  };
  return { rig, anim, height, idle: { chore: 'tend' }, talk: { light: true }, extras: { flame, flameHalo }, after };
}

// ===================== Elder Oswin, the meric (The Five Virtues, 2026-12-14) =====================
// An old man who grows things: a long moss-green gown over his cote, a rope girdle, a pouch of seeds at his
// hip, a hood thrown back on his shoulders, white hair and a long white beard. He leans on his staff by his
// spring, and goes on leaning on it while he talks.
const OSWIN_LOOK = {
  tunic: 0x5d7a4a, // moss-green wool, long worn
  hood: 0x48603a,
  hose: 0x5a4e3c,
  shoe: 0x3a2e22,
  belt: 0xb8a57a, // a rope girdle
  leather: 0x6a5238,
  skin: 0xc99a72,
  beard: 0xe6e2d8,
  brow: 0xcfcabe,
  hair: 0xe6e2d8,
  lips: 0x94604e,
  head: 'bare',
  chin: 'long',
  cape: true, // (his hood, down on his shoulders)
  pads: false,
  palm: false,
  apron: null,
  sleeves: 'long',
};
// One ring of his gown's skirt, in the frame of his hips: at a height y, half as wide as `side`, standing `front`
// out before him and `back` behind (a skirt hangs wider before a man than behind him: his knees come forward).
function gownRing(y, side, front, back) {
  const pts = [];
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const z = Math.cos(a);
    pts.push([Math.sin(a) * side, y, z * (z > 0 ? front : back)]);
  }
  return pts;
}
function buildOswin(seed) {
  const rig = buildMan(OSWIN_LOOK);
  for (const k of THATCHERS) rig[k].removeFromParent();
  const { chest, body } = rig;
  const GOWN = OSWIN_LOOK.tunic;
  wear(rig, body, (g) => {
    // The skirt of his gown, from his girdle to his shins. It hangs from his hips and does not move with his legs,
    // so it is cut to hold them wherever they go as he steps round to a man (man.js lifts a knee 0.21 before his
    // hips, and sets a foot 0.17 out to a side — scripts/bench/bodies.node.mjs steps him and fails if a leg shows
    // through): out over his knees, then nearly plumb to its hem.
    const top = gownRing(0.07, 0.18, 0.143, 0.143);
    const knee = gownRing(-0.22, 0.245, 0.255, 0.18);
    const hem = gownRing(-0.4, 0.262, 0.272, 0.21);
    g.add(mesh(hull([...top, ...knee]), GOWN));
    g.add(mesh(hull([...knee, ...hem]), tone(GOWN, 0.93)));
    g.add(mesh(hull([...gownRing(-0.4, 0.266, 0.276, 0.214), ...gownRing(-0.425, 0.268, 0.278, 0.216)]), tone(GOWN, 0.72))); // its hem, dark with the grove's wet
    // his rope girdle's two ends, knotted at his left and hanging down the gown's front
    g.add(mesh(box(0.034, 0.03, 0.03), OSWIN_LOOK.belt, { x: 0.075, y: 0.085, z: 0.156 }));
    bar(g, [0.07, 0.08, 0.158], [0.062, -0.13, 0.213], 0.016, OSWIN_LOOK.belt);
    bar(g, [0.085, 0.08, 0.158], [0.1, -0.08, 0.2], 0.016, tone(OSWIN_LOOK.belt, 0.9));
    // a pouch of seeds at his right hip, and a bunch of herbs tucked in his girdle on the left
    g.add(mesh(box(0.07, 0.1, 0.06), 0x8a6a42, { x: -0.212, y: -0.03, z: 0.05 }));
    g.add(mesh(box(0.074, 0.03, 0.064), 0x6a5238, { x: -0.212, y: 0.02, z: 0.05 }));
    bar(g, [-0.2, 0.085, 0.04], [-0.21, 0.03, 0.05], 0.012, 0x6a5238); // (its thong, over the girdle)
    bar(g, [0.172, 0.1, 0.1], [0.215, -0.07, 0.115], 0.03, 0x5f8a45, 0.02);
    bar(g, [0.19, 0.1, 0.085], [0.235, -0.04, 0.09], 0.02, 0x7aa860, 0.016);
  });
  wear(rig, chest, (g) => {
    // a sprig of something green pinned at his breast
    bar(g, [-0.03, 0.31, 0.128], [0.02, 0.21, 0.134], 0.012, 0x4f8a3a);
    g.add(mesh(box(0.045, 0.03, 0.01), 0x6aa84a, { x: 0.03, y: 0.215, z: 0.138, rz: 0.5, shadow: false }));
  });
  const chores = createChores(rig, MAN_D);
  // His staff never leaves his hands. The village's `lean` is a chore done standing still: a man who steps lets go
  // of it (and its staff is put away till he stands again) — and a master is turned to whoever speaks to him. So
  // the layer his animator is handed is told he stands still, always: he shuffles round on his feet with both hands
  // on his staff, as an old man does. (He is never walked anywhere: mentors.js sets him down.)
  const leaning = Object.create(chores);
  leaning.step = (dt, want, state) => chores.step(dt, want, { ...state, still: true });
  const { anim, height } = finish(rig, { size: SIZE.oswin, woman: false, chores: leaning, seed, stoop: 0.06 });
  rig.chores = chores; // (the layer itself: blow() asks it)
  const staff = chores.toolOf('staff').group;
  return { rig, anim, height, idle: { chore: 'lean' }, talk: { chore: 'lean' }, extras: { staff } };
}

// ===================== Sir Warin, the swordsman =====================
function buildWarin(seed) {
  const knight = buildKnight({ seed });
  return { rig: knight.rig, anim: knight.anim, height: knight.height, idle: {}, talk: {}, extras: {} };
}

const BUILDERS = { warin: buildWarin, idonea: buildIdonea, gervase: buildGervase, basilia: buildBasilia, oswin: buildOswin };
const SEEDS = { warin: 77, idonea: 11, gervase: 37, basilia: 23, oswin: 53 }; // (Sir Warin's is trainer.js's own)

// The animator stepped as before, then what is the master's own (`after`). And given no gaze, a master at the work of
// his idle keeps his eyes on it (his station's `eyes`) — a reader on her page — till someone comes within his watch.
function keepAt(made, eyes) {
  const { rig, anim, idle, after } = made;
  const step = anim.update;
  const work = new THREE.Vector3();
  anim.update = (dt, intent = {}) => {
    if (eyes && !intent.gaze && idle.chore && intent.chore === idle.chore) {
      const k = 1 / rig.group.scale.y; // (the station is in metres; his own frame is in his own lengths)
      rig.group.updateWorldMatrix(true, false);
      intent = { ...intent, gaze: rig.group.localToWorld(work.set(-eyes.aside * k, eyes.up * k, eyes.ahead * k)) };
    }
    step(dt, intent);
    after?.(dt);
  };
}

export function buildMasterBody(id, { seed = SEEDS[id] } = {}) {
  if (!Object.hasOwn(BUILDERS, id)) throw new Error(`no master's body for "${id}"`);
  const made = BUILDERS[id](seed);
  made.rig.group.name = `master:${id}`;
  if (made.after || STATIONS[id].eyes) keepAt(made, STATIONS[id].eyes);
  const layer = made.rig.chores ?? null; // (Sir Warin has none: buildKnight's)
  return {
    id,
    group: made.rig.group,
    rig: made.rig,
    anim: made.anim,
    height: made.height,
    idle: Object.freeze(made.idle),
    talk: Object.freeze(made.talk),
    extras: made.extras,
    station: STATIONS[id],
    blow() {
      const sound = layer?.hit ?? null;
      if (layer) layer.hit = null;
      return sound;
    },
  };
}
