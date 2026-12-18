import { dress, restingFace } from './wardrobe.js';
import * as THREE from 'three';
import { mesh, bake, tone } from '../scene/meshUtils.js';
import { glowSprite } from '../scene/sprites.js';

// A woman of the village, for the folk who are more than scenery (src/folk/):
// a jointed figure in a long gown, built as the player is — every joint a
// Group pivoted where the bone turns — but with one skirt where he has two
// legs. The skirt is in two lengths, hip to knee and knee to hem: standing
// they hang in one line; sitting, the upper folds forward into a lap and the
// lower hangs from the knees, so the same figure stands, sits and walks.
//
//   group ─ body (the hips: rise and sink as she stands and sits)
//            ├ skirtUpper ─ skirtLower ─ feet ×2
//            └ chest (the spine, at the belt)
//               ├ arm ×2: upper ─ fore      (0 at -x: her right, the needle hand · 1 at +x: her left)
//               └ head
//
// She faces +z, her feet on the ground at the group's origin when she
// stands. createWomanAnimator() is the only thing that turns these joints;
// whoever owns her (flaxwife.js) moves and turns the group, and tells the
// animator what she is about.

const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
const cyl = (rt, rb, h, seg = 8) => new THREE.CylinderGeometry(rt, rb, h, seg);
const ball = (r, w = 8, h = 6) => new THREE.SphereGeometry(r, w, h);
// one length of the gown: ten-sided, turned so that a FLAT faces front and back (not an arris) — a level top to her
// lap when she sits, and a panel for her apron to lie on
const gore = (rt, rb, h) => new THREE.CylinderGeometry(rt, rb, h, 10, 1, false, Math.PI / 10);

// a round piece pressed flat front-to-back, the way a body is
function flat(m, z) {
  m.scale.z = z;
  return m;
}

// Her measurements. The animator solves her arms from the bone lengths and
// seats her from the heights: reshape the pieces freely, but a joint moved
// here must move its number too.
export const FIGURE = {
  hip: 0.53, // the hip joint above the ground, standing
  thigh: 0.255, // hip → knee
  shin: 0.275, // knee → the ground
  spine: 0.1, // the chest pivot above the hips: the belt line
  shoulderX: 0.2,
  shoulderY: 0.33, // above the chest pivot
  upperArm: 0.2, // shoulder → elbow
  forearm: 0.225, // elbow → the middle of the hand
  neck: 0.44, // the head pivot above the chest pivot
  height: 1.4,
  sitRise: 0.12, // seated, her hip joint rides this far above the seat
  seat: 0.243, // the seat that suits her — thighs 20° below level, shins plumb, soles flat: shin + thigh × cos(1.22) − sitRise
  footZ: 0.12, // the middle of each foot, ahead of the knee line, as she stands
};
const M = FIGURE;

// What she wears: all of it her own spinning or the dye-pot's. The gown is
// madder, a few washings on; the kerchief and apron unbleached linen; the
// cloth she sews, woad-blue wool — so the work shows on the apron in her lap.
// (Not hers: a wimple, a bodice, lacing, an apron with a bib or strings.)
export const WOMAN_LOOK = {
  gown: 0x9f4f3a,
  smock: 0xe6dcc0, // bleached linen, at the throat and the cuffs
  linen: 0xd8cfae, // unbleached: her kerchief and her apron
  hair: 0x452a18,
  skin: 0xdcae82,
  lips: 0xa85e4c,
  belt: 0x6b3a26,
  shoe: 0x3d3127,
  hose: 0x5d4f3d,
  work: 0x56719a, // the cloth in her lap
  thread: 0xf4eedb,
  tie: 0xd9b83a, // weld yarn, tying off her plait
  // What she covers her hair with: 'kerchief' (a working kerchief set back, her
  // plait over her shoulder) or 'veil' (a wife's: a linen veil to her shoulders
  // over a wimple about her chin and throat, not a hair showing).
  headdress: 'kerchief',
  // What she does seated: 'sew' (a seam, with needle and thread) or 'shell' (peas
  // from the garth into a bowl in her lap, the pods from a basket at her right).
  craft: 'sew',
  tally: false, // a notched tally stick hung at her girdle by her purse: she keeps a household's count
  // For the householders (src/folk/householder.js) — each left as it is, she is the woman of the flax garth:
  apron: true, // a linen apron from her girdle to her shins
  purse: true, // a purse at her right hip
  plait: true, // (under a kerchief) her plait, over her left shoulder — an older woman's hair is put up out of sight
  sleeves: 'long', // or 'rolled': her forearms bare to the elbow, for the dough or the churn
  hood: 0x8a4f32, // headdress 'hood': a woollen hood up over her hair, its cape on her shoulders
  // For the masters (src/ascent/bodies.js) — each left as it is, she is the woman of the flax garth:
  //   headdress 'barbette': a lady's — a linen band under her chin and up over her temples, a stiff linen fillet
  //   round her crown, and her hair gathered behind in a net of gold thread (`net`)
  net: 0xc9a14a,
  light: 'rush', // what `light` puts in her right hand: a rushlight — or 'palm': a flame held in her open palm, no rush
  // A maiden, a girl, a fitted gown, rushes — each nothing unless asked for:
  //   headdress 'maiden'  an unmarried girl's head: bare, her own hair on her crown and about her face, parted and
  //                       smoothed back. With plait false her hair hangs loose down her back.
  //   plait 'back'        one long thick plait from her nape down her back to her waist (any head her hair shows on)
  //   plait 'two'         two plaits from behind her ears, forward over both shoulders and down her front
  //   fillet              a colour: a narrow band of woven braid round her head at the brow (headdress 'maiden')
  //   chaplet             true: a ring of leaves and small flowers round her head instead (headdress 'maiden')
  //   slim                true: a gown fitted closer at the waist and the bust — a young woman's figure
  //   craft 'rush'        peeling rushes seated (for rushlights): a bundle of green rushes across her lap, a few peeled
  //                       pale beside it, one in hand stripped along its length; no needle, no thread. On her feet she
  //                       carries a small bundle of them in the crook of her arm.
  //   child               true: a girl — the same rig and joints (scale the group to about 0.55–0.7), her head larger
  //                       for her body; unless the look says otherwise, a maiden's head with her hair loose, and no
  //                       purse, tally or apron. A child's plait is short.
  fillet: null,
  chaplet: false,
  slim: false,
  child: false,
};
const EYE = 0x241a12;
// what a girl wears, unless her look says otherwise
const GIRL = { headdress: 'maiden', plait: false, apron: false, purse: false, tally: false };
export const CHILD_HEAD = 1.3; // a child's head, for its body: the figures' heads are scaled up by this (man.js too)
// rushes: green as they are cut, and the white pith of a peeled one
const RUSH = 0x5f7d36;
const PEELED = 0xe4dcb4;

export function buildWoman(look = {}) {
  const L = { ...WOMAN_LOOK, ...(look.child ? GIRL : null), ...look };
  const GOWN_DARK = tone(L.gown, 0.84);
  const group = new THREE.Group();
  const body = new THREE.Group();
  body.position.y = M.hip;
  group.add(body);
  // A fitted gown (slim): drawn in at the waist, closer at the bust; a girl's (child) is straight, with no bust to it.
  // Everything that lies on the gown there comes in with it. (Neither asked for, every number below is as it was.)
  const fitted = !!(L.slim || L.child);
  const waist = L.slim ? 0.88 : 1;
  const bust = L.child ? 0.9 : L.slim ? 0.93 : 1;
  // how far the front of the bodice comes in, high on the chest (the gown is pressed to 0.72 front to back there)
  const bodiceIn = fitted ? (0.14 * (1 - waist) + (0.3 / 0.33) * (0.166 * (1 - bust) - 0.14 * (1 - waist))) * 0.72 : 0;

  // the hips: a roll under the gown that fills the fold when she sits, and the
  // gown gathered in to the belt above it
  const roll = flat(mesh(ball(0.168), L.gown, { y: -0.01 }), 0.78);
  roll.scale.y = 0.74; // pressed: its underside rests ON a seat sitRise below the joint (round, it sank 6 cm into a 5.5 cm plank)
  body.add(roll);
  if (L.slim) {
    // the gown gathered in to a narrower waist (its foot still as wide as the hips), the girdle and its buckle in with it
    body.add(flat(mesh(cyl(0.14 * waist, 0.172, 0.13, 10), L.gown, { y: 0.045 }), 0.76));
    body.add(flat(mesh(cyl(0.131, 0.135, 0.04, 10), L.belt, { y: M.spine }), 0.76));
    body.add(mesh(box(0.04, 0.05, 0.02), 0xb08d4f, { y: M.spine, z: 0.106 }));
  } else {
    body.add(flat(mesh(cyl(0.14, 0.172, 0.13, 10), L.gown, { y: 0.045 }), 0.76));
    body.add(flat(mesh(cyl(0.146, 0.15, 0.04, 10), L.belt, { y: M.spine }), 0.76)); // the girdle
    body.add(mesh(box(0.04, 0.05, 0.02), 0xb08d4f, { y: M.spine, z: 0.118 })); // its buckle
  }
  if (L.purse) body.add(mesh(box(0.075, 0.1, 0.05), tone(L.belt, 0.86), { x: L.slim ? -0.128 : -0.135, y: 0.02, z: 0.08, rz: 0.12 })); // a purse at her right hip
  if (L.tally) {
    // a hazel tally on a thong at her left hip, its notches cut across the face of it
    body.add(mesh(box(0.022, 0.15, 0.022), 0xb59a68, { x: 0.142, y: -0.025, z: 0.07, rz: -0.1 }));
    for (let n = 0; n < 4; n++) body.add(mesh(box(0.026, 0.006, 0.01), 0x5a4428, { x: 0.142 + n * 0.0016, y: 0.02 - n * 0.026, z: 0.081, rz: -0.1, shadow: false }));
  }
  // her apron: a plain cloth hung from the girdle (this, its head; the rest rides the skirt, below)
  if (L.apron) body.add(mesh(box(0.2, 0.1, 0.012), L.linen, { y: 0.035, z: L.slim ? 0.1195 : 0.125, rx: -0.17 }));

  // the skirt, hip to knee: standing, part of the gown's fall; sitting, her lap
  const skirtUpper = new THREE.Group();
  body.add(skirtUpper);
  skirtUpper.add(flat(mesh(gore(0.168, 0.207, M.thigh), L.gown, { y: -M.thigh / 2 }), 0.79));
  // The knees, across the fold: a ball pressed long across her, which lies wholly within both lengths of the gown
  // while she stands and rounds the fold when she sits. (A roll — a cylinder laid across — cannot: its square ends
  // stand 5 cm proud of the gown's narrowing sides, front and back, whenever she is on her feet.)
  const knees = mesh(ball(0.148, 10, 6), L.gown, { y: -M.thigh });
  knees.scale.x = 1.33;
  skirtUpper.add(knees);
  if (L.apron) skirtUpper.add(mesh(box(0.24, M.thigh + 0.02, 0.012), L.linen, { y: -M.thigh / 2, z: 0.152, rx: -0.115 })); // the apron, down her lap
  // …and over her knees, seated: a quarter-pipe of linen about the knee line, open at its ends, from the foot of
  // this panel round to the head of the one below. Standing, it is out of sight between the gown and the apron's foot.
  const kneeCloth = mesh(new THREE.CylinderGeometry(0.153, 0.153, 0.24, 5, 1, true, -1.3, 1.38), L.linen, { y: -M.thigh, rz: Math.PI / 2 });
  if (L.apron) skirtUpper.add(kneeCloth);

  // …and knee to hem, which hangs plumb whatever the thighs do. The hem is
  // hitched clear of the ground, as a working woman's is: her shoes show.
  const skirtLower = new THREE.Group();
  skirtLower.position.y = -M.thigh;
  skirtUpper.add(skirtLower);
  const fall = M.shin - 0.075;
  skirtLower.add(flat(mesh(gore(0.207, 0.252, fall), L.gown, { y: -fall / 2 }), 0.79));
  skirtLower.add(flat(mesh(gore(0.254, 0.258, 0.035), GOWN_DARK, { y: -fall + 0.012 }), 0.79)); // the hem, darker with wear
  if (L.apron) {
    skirtLower.add(mesh(box(0.26, 0.115, 0.012), L.linen, { y: -0.062, z: 0.176, rx: -0.165 })); // the apron's foot
    skirtLower.add(mesh(box(0.26, 0.016, 0.014), tone(L.linen, 0.88), { y: -0.118, z: 0.186, rx: -0.165 })); // …its edge
  }
  const feet = [-1, 1].map((s) => {
    const foot = new THREE.Group();
    foot.position.set(s * 0.078, -M.shin + 0.03, M.footZ);
    foot.rotation.y = s * -0.1; // toes a little out
    foot.add(mesh(box(0.085, 0.055, 0.17), L.shoe, { z: 0.02 }));
    foot.add(mesh(box(0.075, 0.035, 0.05), tone(L.shoe, 1.25), { y: 0.012, z: 0.105, rx: 0.3 }));
    foot.add(mesh(cyl(0.03, 0.036, 0.1, 6), L.hose, { y: 0.07, z: -0.02 })); // her ankle, up into the skirt
    skirtLower.add(foot);
    return foot;
  });

  // the work, lying on the apron in her lap (it rides the skirt, so it is there only seated)
  const lapCloth = new THREE.Group();
  if (L.craft === 'shell') {
    // a turned bowl stood on her lap, its shelled peas showing: its axis is the world's up once she sits
    // (her thighs fold 1.22 rad on the seat that suits her, and the lap's own frame turns with them)
    const bowl = new THREE.Group();
    bowl.position.set(0, -0.135, 0.205);
    bowl.rotation.x = 1.22;
    bowl.add(mesh(cyl(0.095, 0.06, 0.065, 9), 0x9a7448));
    bowl.add(mesh(cyl(0.083, 0.083, 0.012, 9), 0x7fa548, { y: 0.026 })); // the peas, near the brim
    for (let i = 0; i < 3; i++) bowl.add(mesh(box(0.06, 0.012, 0.02), 0x6f9a44, { x: -0.03 + i * 0.03, y: 0.035, z: (i - 1) * 0.025, ry: i * 1.1 })); // a few pods not yet split
    lapCloth.add(bowl);
  } else if (L.craft === 'rush') {
    // A bundle of rushes cut green, laid across her lap and bound near one end; beside it, nearer her, a few already
    // peeled — the white pith with one strip of green left on it, for rushlights. (x across her; y down her thigh; z up
    // off the lap, once she sits.) Each: x, y, z, length, its turn in the lap, radius, shade.
    for (const [x, y, z, len, turn, r, k] of [
      [0.02, -0.152, 0.171, 0.6, 0.05, 0.0065, 1],
      [-0.03, -0.165, 0.173, 0.56, -0.04, 0.006, 0.88],
      [0.0, -0.139, 0.176, 0.62, -0.025, 0.0065, 1.12],
      [0.04, -0.158, 0.183, 0.54, 0.075, 0.006, 0.95],
      [-0.02, -0.147, 0.185, 0.58, 0.015, 0.006, 1.06],
      [0.01, -0.17, 0.18, 0.5, -0.065, 0.0055, 0.84],
    ])
      lapCloth.add(mesh(cyl(r * 0.75, r, len, 4), tone(RUSH, k), { x, y, z, rz: Math.PI / 2 + turn }));
    lapCloth.add(mesh(cyl(0.021, 0.021, 0.016, 6), tone(RUSH, 0.7), { x: 0.17, y: -0.154, z: 0.176, rz: Math.PI / 2 })); // the twist that binds them
    for (const [x, y, z, len, turn, k] of [
      [-0.06, -0.082, 0.168, 0.46, 0.1, 1],
      [-0.04, -0.07, 0.171, 0.42, 0.17, 0.94],
      [-0.07, -0.094, 0.173, 0.38, 0.05, 1.04],
    ])
      lapCloth.add(mesh(cyl(0.004, 0.005, len, 4), tone(PEELED, k), { x, y, z, rz: Math.PI / 2 + turn }));
  } else {
    lapCloth.add(mesh(box(0.22, 0.19, 0.014), L.work, { y: -0.145, z: 0.172, rx: -0.12 }));
    lapCloth.add(mesh(box(0.17, 0.012, 0.004), tone(L.work, 0.8), { y: -0.2, z: 0.182, rx: -0.12 })); // the hem she is turning
  }
  lapCloth.visible = false;
  skirtUpper.add(lapCloth);
  // …and where it falls over her knees (this part rides the lower skirt, which hangs plumb)
  const lapFall = new THREE.Group();
  if (L.craft !== 'shell' && L.craft !== 'rush') {
    lapFall.add(mesh(box(0.22, 0.05, 0.05), tone(L.work, 0.95), { y: 0.01, z: 0.17 }));
    lapFall.add(mesh(box(0.17, 0.07, 0.012), tone(L.work, 0.9), { x: 0.02, y: -0.04, z: 0.196, rx: -0.12, rz: 0.06 }));
  }
  lapFall.visible = false;
  skirtLower.add(lapFall);

  const chest = new THREE.Group();
  chest.position.y = M.spine;
  body.add(chest);
  chest.add(flat(mesh(cyl(fitted ? 0.166 * bust : 0.166, fitted ? 0.14 * waist : 0.14, 0.33, 10), L.gown, { y: 0.165 }), 0.72));
  chest.add(flat(mesh(cyl(0.1, 0.192, 0.075, 10), L.gown, { y: 0.365 }), 0.78)); // the shoulders
  chest.add(flat(mesh(cyl(0.07, 0.1, 0.04, 8), L.smock, { y: 0.415 }), 0.86)); // the smock's neck
  chest.add(mesh(box(0.07, 0.085, 0.02), L.smock, { y: 0.335, z: 0.127 - bodiceIn, rx: -0.12 })); // …showing at the gown's throat
  chest.add(mesh(box(0.012, 0.085, 0.022), GOWN_DARK, { x: -0.04, y: 0.335, z: 0.128 - bodiceIn, rx: -0.12, rz: 0.12 }));
  chest.add(mesh(box(0.012, 0.085, 0.022), GOWN_DARK, { x: 0.04, y: 0.335, z: 0.128 - bodiceIn, rx: -0.12, rz: -0.12 }));

  // Her plait: from the hair at her nape forward over her left shoulder, in
  // short lumps turned against one another (a straight run of it reads as a
  // strap), tied off with a thread of weld yarn. It lies on the chest: her
  // head turns above it.
  const hooded = L.headdress === 'hood';
  const barbette = L.headdress === 'barbette';
  const covered = L.headdress === 'veil' || hooded || barbette; // not a hair showing (under a barbette: none but in its net)
  const maiden = L.headdress === 'maiden';
  if (hooded) chest.add(flat(mesh(cyl(0.105, 0.225, 0.115, 10), L.hood, { y: 0.352 }), 0.8)); // the hood's cape, over her shoulders
  if (!covered) chest.add(mesh(box(0.13, 0.07, 0.07), L.hair, { x: maiden ? 0 : 0.02, y: 0.455, z: -0.075 })); // the hair at her nape
  // (fitted, the bodice is narrower under the plait: what lies on it comes in by as much)
  const onBodice = (x, y, z) => (fitted && y < 0.42 ? [x * (1 - bodiceIn / 0.12), y, z - Math.sign(z) * bodiceIn] : [x, y, z]);
  const plait = covered || L.plait !== true ? [] : [
    [0.075, 0.468, -0.045, 0.038],
    [0.118, 0.452, 0.012, 0.037],
    [0.136, 0.412, 0.062, 0.035],
    [0.138, 0.358, 0.096, 0.033],
    [0.133, 0.3, 0.114, 0.03],
    [0.127, 0.248, 0.12, 0.027],
  ];
  const lumps = (run, s = 1) =>
    run.forEach(([x0, y0, z0, r], i) => {
      const [x, y, z] = onBodice(x0, y0, z0);
      const lump = mesh(new THREE.IcosahedronGeometry(r, 0), tone(L.hair, i % 2 ? 1.22 : 0.92), { x, y, z, rz: (i % 2 ? 0.32 : -0.32) * s, ry: i * 0.9 * s });
      lump.scale.y = 1.25;
      chest.add(lump);
    });
  // the end of a plait: a thread of weld yarn tied round it, and the hair's end below
  const tieOff = (x0, y0, z0, r = 0.027) => {
    const [x, y, z] = onBodice(x0, y0, z0);
    chest.add(mesh(cyl(r, r, 0.022, 6), L.tie, { x, y, z }));
    chest.add(mesh(new THREE.ConeGeometry(r * 0.96, 0.05, 5), tone(L.hair, 1.1), { x: x - Math.sign(x) * 0.001, y: y - 0.034, z, rx: Math.PI }));
  };
  lumps(plait);
  if (plait.length) {
    if (fitted) tieOff(0.124, 0.212, 0.121);
    else {
      chest.add(mesh(cyl(0.027, 0.027, 0.022, 6), L.tie, { x: 0.124, y: 0.212, z: 0.121 }));
      chest.add(mesh(new THREE.ConeGeometry(0.026, 0.05, 5), tone(L.hair, 1.1), { x: 0.123, y: 0.178, z: 0.121, rx: Math.PI }));
    }
  }
  const girl = !!L.child; // (a girl's plaits are short: to her shoulder blades, or her collarbones)
  if (!covered && L.plait === 'back') {
    // one thick plait from her nape down her back: over the round of her shoulders, then lying in toward her waist
    const run = [
      [0, 0.468, -0.088, 0.041],
      [0.004, 0.424, -0.124, 0.042],
      [-0.003, 0.378, -0.152, 0.041],
      [0.003, 0.33, -0.17, 0.039],
      [-0.002, 0.28, -0.166, 0.037],
      [0.002, 0.231, -0.158, 0.035],
      [-0.002, 0.182, -0.15, 0.033],
      [0.002, 0.134, -0.143, 0.031],
      [-0.001, 0.088, -0.137, 0.028],
      [0.001, 0.046, -0.132, 0.026],
    ].slice(0, girl ? 6 : 10);
    lumps(run);
    const [x, y, z, r] = run.at(-1);
    tieOff(x, y - 0.035, z + 0.002, r * 0.9);
  } else if (!covered && L.plait === 'two') {
    // two plaits from behind her ears, forward over her shoulders and down her front to her breast
    for (const s of [-1, 1]) {
      const run = [
        [0.085, 0.47, -0.042, 0.036],
        [0.124, 0.45, 0.01, 0.036],
        [0.137, 0.41, 0.06, 0.035],
        [0.133, 0.358, 0.096, 0.033],
        [0.122, 0.302, 0.112, 0.031],
        [0.112, 0.25, 0.117, 0.029],
        [0.106, 0.2, 0.115, 0.027],
      ]
        .slice(0, girl ? 4 : 7)
        .map(([x, y, z, r]) => [s * x, y, z, r]);
      lumps(run, s);
      const [x, y, z, r] = run.at(-1);
      tieOff(x, y - 0.034, z, r * 0.95);
    }
  } else if (maiden && !L.plait) {
    // her hair let down, as a maid's may be: smoothed back from her crown and hanging down her back — a girl's, to
    // her shoulders
    chest.add(mesh(box(0.17, 0.1, 0.05), tone(L.hair, 0.96), { y: 0.43, z: -0.112, rx: 0.55 }));
    if (girl) chest.add(mesh(box(0.2, 0.09, 0.04), L.hair, { y: 0.365, z: -0.158, rx: 0.2 }));
    else {
      chest.add(mesh(box(0.22, 0.13, 0.04), L.hair, { y: 0.345, z: -0.168, rx: 0.12 }));
      chest.add(mesh(box(0.2, 0.12, 0.035), tone(L.hair, 1.08), { y: 0.235, z: -0.158, rx: -0.06 }));
      chest.add(mesh(new THREE.ConeGeometry(0.1, 0.08, 6), tone(L.hair, 0.94), { y: 0.14, z: -0.15, rx: Math.PI }));
    }
  }

  const makeArm = (s) => {
    const upper = new THREE.Group();
    upper.position.set(s * M.shoulderX, M.shoulderY, 0);
    upper.add(mesh(cyl(0.06, 0.052, M.upperArm), L.gown, { y: -M.upperArm / 2 }));
    upper.add(mesh(ball(0.054, 6, 4), tone(L.gown, 0.95), { y: -M.upperArm })); // the elbow
    const fore = new THREE.Group();
    fore.position.y = -M.upperArm;
    if (L.sleeves === 'rolled') {
      fore.add(mesh(cyl(0.044, 0.038, 0.165), L.skin, { y: -0.092 })); // her forearm, bare
      fore.add(mesh(cyl(0.058, 0.056, 0.045), L.smock, { y: -0.012 })); // …the sleeve rolled above the elbow
    } else {
      fore.add(mesh(cyl(0.05, 0.043, 0.165), L.gown, { y: -0.082 }));
      fore.add(mesh(cyl(0.046, 0.046, 0.03), L.smock, { y: -0.168 })); // the smock's cuff
    }
    fore.add(mesh(box(0.068, 0.085, 0.07), L.skin, { y: -M.forearm }));
    fore.add(mesh(box(0.028, 0.045, 0.035), tone(L.skin, 0.94), { x: -s * 0.04, y: -M.forearm + 0.01, z: 0.03 })); // the thumb
    upper.add(fore);
    chest.add(upper);
    return { upper, fore };
  };
  const arms = [makeArm(-1), makeArm(1)];

  // the work carried, folded, in her left hand (when she has it with her and is on her feet)
  const bundle = new THREE.Group();
  if (L.craft === 'shell') {
    bundle.add(mesh(cyl(0.095, 0.06, 0.065, 9), 0x9a7448, { y: -M.forearm - 0.02, z: 0.04 })); // the bowl, held at her side
    bundle.add(mesh(cyl(0.083, 0.083, 0.012, 9), 0x7fa548, { y: -M.forearm + 0.006, z: 0.04 }));
  } else if (L.craft === 'rush') {
    // a small bundle of rushes in her fist, lying along her forearm into the crook of her arm and out beyond her hand
    for (const [x, z, len, r, k] of [
      [-0.012, 0.03, 0.5, 0.0065, 1],
      [0.004, 0.038, 0.46, 0.006, 0.88],
      [-0.004, 0.022, 0.52, 0.0065, 1.1],
      [0.012, 0.03, 0.44, 0.006, 0.95],
      [-0.016, 0.042, 0.48, 0.006, 1.05],
    ])
      bundle.add(mesh(cyl(r * 0.75, r, len, 4), tone(RUSH, k), { x, y: -M.forearm + 0.06, z, rx: 0.06 }));
    bundle.add(mesh(cyl(0.004, 0.005, 0.42, 4), PEELED, { x: 0.004, y: -M.forearm + 0.05, z: 0.048, rx: 0.08 })); // and a peeled one
  } else {
    bundle.add(mesh(box(0.13, 0.075, 0.1), L.work, { y: -M.forearm - 0.01, z: 0.035 }));
    bundle.add(mesh(box(0.11, 0.02, 0.085), tone(L.work, 0.88), { y: -M.forearm + 0.035, z: 0.035 }));
  }
  bundle.visible = false;
  arms[1].fore.add(bundle);

  // a pea pod, in the right hand between the basket and the bowl (shelling)
  const pod = mesh(box(0.075, 0.016, 0.024), 0x6f9a44, { y: -M.forearm - 0.03, z: 0.02, keep: true, shadow: false });
  pod.visible = false;
  arms[0].fore.add(pod);

  const head = new THREE.Group();
  head.position.y = M.neck;
  chest.add(head);
  const neck = mesh(cyl(0.055, 0.066, 0.1), tone(L.skin, 0.92), { y: 0.0 }); // neck
  if (L.child) neck.scale.set(0.8 / CHILD_HEAD, 1, 0.8 / CHILD_HEAD); // (a girl's head is larger, her neck no thicker for it)
  head.add(neck);
  const skull = mesh(ball(0.15), L.skin, { y: 0.15 });
  skull.scale.set(1, 1.03, 0.95);
  head.add(skull);
  // The face. Her eyes are on a pivot of their own at the eye line, and her mouth on another at its upper lip: the
  // animator shuts the one for a blink and opens the other while a line of hers is said. (Two meshes more to the head;
  // the chest and the work in her lap give two back.)
  const eyes = new THREE.Group();
  eyes.position.set(0, 0.158, 0.133);
  head.add(eyes);
  const mouth = new THREE.Group();
  mouth.position.set(0, 0.0925, 0.134);
  head.add(mouth);
  for (const s of [-1, 1]) {
    eyes.add(mesh(box(0.027, 0.036, 0.02), EYE, { x: s * 0.057, shadow: false }));
    head.add(mesh(box(0.044, 0.008, 0.02), tone(L.hair, 1.45), { x: s * 0.058, y: 0.199, z: 0.134, rz: s * -0.07, shadow: false })); // a light brow, well clear of the eye
    if (!covered) head.add(mesh(box(0.03, 0.125, 0.08), L.hair, { x: s * 0.141, y: 0.158, z: 0.03 })); // her hair at the temple, down to the lobe of her ear
  }
  head.add(mesh(box(0.034, 0.05, 0.042), tone(L.skin, 0.93), { y: 0.137, z: 0.15 })); // nose
  mouth.add(mesh(box(0.052, 0.013, 0.02), L.lips, { y: -0.0065, shadow: false }));
  // Her hair, dark about her face, and the kerchief set well back on it and
  // knotted at the nape. (Pulled down to her brows it read, from across the
  // green, as an old woman's white hair: the dark hair is what gives her face
  // an edge against her own wall.)
  if (L.headdress === 'veil') {
    // A wife's head: the wimple, a linen band wound under her chin and about her throat (her face framed in it),
    // and over the crown a veil pinned at the brow, falling behind to her shoulders.
    head.add(mesh(new THREE.SphereGeometry(0.163, 8, 5, 0, Math.PI * 2, 0, 1.62), L.linen, { y: 0.16, z: -0.008, rx: -0.12 })); // the veil over her crown, down to her brow
    head.add(mesh(new THREE.CylinderGeometry(0.16, 0.172, 0.21, 9, 1, true), L.linen, { y: 0.06, z: -0.03 })); // …falling about the sides of her head
    head.add(mesh(box(0.3, 0.27, 0.03), tone(L.linen, 0.95), { y: -0.04, z: -0.15, rx: 0.12 })); // …and down her back to the shoulders
    head.add(mesh(cyl(0.118, 0.13, 0.11, 9), tone(L.linen, 1.04), { y: 0.03, z: 0.005 })); // the wimple: about her throat
    const chin = mesh(cyl(0.1, 0.11, 0.05, 9), tone(L.linen, 1.04), { y: 0.075, z: 0.03, rx: 0.5 }); // …and up under her chin
    chin.scale.z = 0.9;
    head.add(chin);
  } else if (hooded) {
    // a woollen hood, up: close about her face from brow to chin, a short point hanging behind
    head.add(mesh(new THREE.SphereGeometry(0.168, 8, 5, 0, Math.PI * 2, 0, 1.75), L.hood, { y: 0.158, z: -0.012, rx: -0.3 }));
    head.add(mesh(cyl(0.125, 0.14, 0.12, 9), tone(L.hood, 0.94), { y: 0.03, z: -0.005 })); // …about her throat
    head.add(mesh(new THREE.ConeGeometry(0.06, 0.16, 5), tone(L.hood, 0.9), { y: 0.1, z: -0.2, rx: -2.3 })); // its point
    head.add(mesh(box(0.2, 0.03, 0.03), L.hair, { y: 0.212, z: 0.118 })); // a line of hair under its edge
  } else if (barbette) {
    // A lady's head: her dark hair drawn back off her brow and gathered behind in a net of gold thread; the barbette,
    // a band of linen from under her chin up over both temples; and the fillet, a stiff linen band standing round her
    // crown like a low drum, its top closed.
    head.add(mesh(new THREE.SphereGeometry(0.158, 8, 5, 0, Math.PI * 2, 0, 1.5), L.hair, { y: 0.152, rx: -0.3 }));
    const bun = mesh(ball(0.095, 8, 6), L.hair, { y: 0.115, z: -0.125 });
    bun.scale.set(1.35, 0.95, 0.85);
    head.add(bun);
    for (let i = 0; i < 6; i++) head.add(mesh(box(0.016, 0.016, 0.016), L.net, { x: -0.06 + (i % 3) * 0.06, y: 0.09 + Math.floor(i / 3) * 0.055, z: -0.2 + Math.floor(i / 3) * 0.01, shadow: false })); // the net's knots
    head.add(mesh(new THREE.TorusGeometry(0.162, 0.019, 4, 16, Math.PI * 1.43), L.linen, { y: 0.13, z: 0.01, rx: 0.12, rz: Math.PI * 0.785 }));
    head.add(mesh(new THREE.CylinderGeometry(0.163, 0.17, 0.075, 12, 1, true), L.linen, { y: 0.268, z: -0.01, rx: -0.14 }));
    head.add(mesh(new THREE.CylinderGeometry(0.164, 0.164, 0.012, 12), tone(L.linen, 0.93), { y: 0.305, z: -0.015, rx: -0.14, shadow: false }));
  } else if (maiden) {
    // A maid's head, bare: her hair parted and smoothed back over her crown, down to her nape behind and over her ears
    // at the sides, framing her face — the line of it high on her brow. (The locks at her temples are above.)
    head.add(mesh(new THREE.SphereGeometry(0.163, 10, 6, 0, Math.PI * 2, 0, 1.55), L.hair, { y: 0.155, z: -0.006, rx: -0.5 }));
    // …and from behind her temples round the back of her head, over her ears and down to her nape (an open shell,
    // from a little behind one temple round to the other: her face is left bare)
    const fall = mesh(new THREE.SphereGeometry(0.161, 10, 6, Math.PI - 0.2, Math.PI + 0.4, 0.45, 1.85), tone(L.hair, 0.94), { y: 0.147, z: -0.01 });
    fall.scale.set(1, 1.06, 1);
    head.add(fall);
    // what is worn about her head lies on a ring at her brow, tipped up a little before and round over her hair behind
    const BROW = new THREE.Matrix4().compose(new THREE.Vector3(0, 0.207, -0.02), new THREE.Quaternion().setFromEuler(new THREE.Euler(-0.22, 0, 0)), new THREE.Vector3(1, 1, 1));
    const brow = (m) => (m.applyMatrix4(BROW), head.add(m));
    if (L.chaplet) {
      // a chaplet: a ring of green leaves at her brow, small flowers of the meadow set in it
      brow(mesh(new THREE.CylinderGeometry(0.161, 0.164, 0.016, 12, 1, true), 0x4a6e2e));
      const BLOOMS = [0xf3efe4, 0xe7c43c, 0x5c7ac4, 0xe58fa4, 0xf3efe4, 0xe7c43c, 0x5c7ac4, 0xf3efe4, 0xe58fa4];
      for (let i = 0; i < 14; i++) {
        const a = (i / 14) * Math.PI * 2 + 0.11;
        brow(mesh(box(0.034, 0.012, 0.022), tone(0x557c34, i % 2 ? 1.18 : 0.88), { x: Math.sin(a) * 0.167, y: 0.002, z: Math.cos(a) * 0.167, ry: a + 0.5, rz: 0.3 }));
      }
      BLOOMS.forEach((c, i) => {
        // thickest over her brow, thinning toward the back of her head
        const a = (i - (BLOOMS.length - 1) / 2) * 0.5;
        const bloom = mesh(new THREE.IcosahedronGeometry(0.017, 0), c, { x: Math.sin(a) * 0.17, y: 0.006, z: Math.cos(a) * 0.17, ry: a });
        bloom.scale.set(1, 0.7, 0.55);
        brow(bloom);
      });
    } else if (L.fillet !== null) {
      // a fillet: a narrow band of woven braid round her head at the brow, its pattern in two shades of the yarn
      brow(mesh(new THREE.CylinderGeometry(0.161, 0.164, 0.017, 14, 1, true), L.fillet));
      for (let i = 0; i < 14; i++) {
        const a = (i / 14) * Math.PI * 2;
        brow(mesh(box(0.012, 0.009, 0.006), tone(L.fillet, 1.45), { x: Math.sin(a) * 0.1645, y: 0, z: Math.cos(a) * 0.1645, ry: a, shadow: false }));
      }
    }
  } else {
    head.add(mesh(new THREE.SphereGeometry(0.157, 8, 5, 0, Math.PI * 2, 0, 1.4), L.hair, { y: 0.153, rx: -0.35 }));
    head.add(mesh(new THREE.SphereGeometry(0.163, 8, 5, 0, Math.PI * 2, 0, 1.45), L.linen, { y: 0.158, rx: -0.78 }));
    head.add(mesh(box(0.07, 0.05, 0.05), tone(L.linen, 0.9), { y: 0.072, z: -0.15 })); // the knot
    head.add(mesh(box(0.035, 0.07, 0.018), tone(L.linen, 0.93), { x: -0.04, y: 0.032, z: -0.158, rz: -0.6 })); // …and its two short ends
    head.add(mesh(box(0.035, 0.065, 0.018), tone(L.linen, 0.97), { x: 0.04, y: 0.035, z: -0.156, rz: 0.6 }));
  }
  // a girl: her head larger for her body (whoever owns her scales the whole of her down)
  if (L.child) head.scale.setScalar(CHILD_HEAD);

  // A rushlight, for after dark: a peeled rush dipped in fat, carried in her
  // right hand as she comes to her door or crosses to her bench — held at a
  // slant, as a rush burns. Its flame gives no light of its own here: whoever
  // owns her hangs the lamp on it.
  // (light 'palm', for a master: no rush at all — a flame stands upright in her open palm, and the light is hers)
  const palm = L.light === 'palm';
  const rush = new THREE.Group();
  rush.position.y = -M.forearm;
  if (!palm) rush.add(mesh(cyl(0.007, 0.009, 0.3, 4), 0xd8cfa0, { y: 0.11 }));
  const flame = new THREE.Mesh(palm ? new THREE.ConeGeometry(0.034, 0.13, 6) : new THREE.ConeGeometry(0.022, 0.07, 5), new THREE.MeshBasicMaterial({ color: 0xffd27a }));
  flame.position.y = palm ? 0.1 : 0.295;
  rush.add(flame);
  const halo = palm ? glowSprite(0xff9a40, 0.5, 0.6) : glowSprite(0xffb060, 0.34, 0.5);
  halo.position.y = palm ? 0.11 : 0.3;
  rush.add(halo);
  rush.visible = false;
  arms[0].fore.add(rush);

  // The thread, from the work to the needle hand: two slivers that meet at a belly, laid each step by the animator.
  // It is one length and does not stretch — taut only at the top of the draw, slack on her lap the rest of the round.
  const thread = [0, 1].map(() => {
    const sliver = mesh(box(0.005, 0.005, 1), L.thread, { keep: true, shadow: false });
    sliver.visible = false;
    body.add(sliver);
    return sliver;
  });
  // Peeling rushes (craft 'rush'): the one in hand, held by its butt in her left hand and stripped toward its tip by
  // her right — two slivers laid each step by the animator, the peeled white up to her right hand, green beyond it.
  const strand = L.craft !== 'rush' ? [] : [PEELED, RUSH].map((c) => {
    const sliver = mesh(box(0.009, 0.009, 1), c, { keep: true, shadow: false });
    sliver.visible = false;
    body.add(sliver);
    return sliver;
  });

  bake(group);
  // Every baked thing in the game wears ONE material (meshUtils.js). She gets a copy of her own, so that she alone
  // can be darkened: going in at her door she takes on the dark of the house, and is not seen to be cut off by it.
  const cloth = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true });
  group.traverse((o) => {
    if (o.isMesh && o.material.vertexColors) o.material = cloth;
  });
  return dress({ group, body, skirtUpper, skirtLower, feet, chest, arms, head, eyes, mouth, lapCloth, lapFall, bundle, thread, rush, flame, halo, cloth, pod, craft: L.craft, light: L.light, strand, child: !!L.child }, L);
}

// A babe in swaddling: wound in linen bands from its feet to its shoulders, a linen cap on its head, only its face
// showing. About 0.42 long, lying along its own +z (its head at +z) on its back, its face to the sky; its underside on
// the group's floor, so whoever has it lays it in a cradle or a lap as it is, or turns the group to hold it in arms.
//   head              a Group at the neck: turn it a little, and the babe turns its head
//   group.userData.eyes  its eyes (dots); scale them in y to shut them (0.15 is asleep)
//   group.userData.cloth / cloth   its own material, to darken it as the folk are darkened in a doorway
export function buildBabe({ skin = WOMAN_LOOK.skin, linen = WOMAN_LOOK.linen } = {}) {
  const group = new THREE.Group();
  const along = (m) => ((m.rotation.x = Math.PI / 2), m); // a round thing laid along the babe
  // the bundle: plump, narrower at the feet, flattened a little as it lies (y up) — from z -0.17 to 0.1
  const FLAT = 0.86;
  const wrap = along(mesh(cyl(0.064, 0.05, 0.27, 10), tone(linen, 0.94), { y: 0.055, z: -0.035 }));
  wrap.scale.z = FLAT;
  group.add(wrap);
  const feet = mesh(ball(0.052, 8, 5), tone(linen, 0.9), { y: 0.047, z: -0.17 });
  feet.scale.set(0.96, 0.84, 0.8);
  group.add(feet);
  // the swaddling bands, wound crosswise over it as they were wound: an X over its legs, its middle and its chest.
  // Each is a ring round the bundle slanted across it, drawn out so that it lies on the bundle all the way round.
  const SLANT = 0.5;
  for (const z of [-0.118, -0.045, 0.028]) {
    for (const side of [-1, 1]) {
      const r = 0.05 + (z + 0.17) * 0.052 + 0.003; // the bundle's girth there, and the band's thickness
      const g = cyl(r, r, 0.016, 10);
      g.rotateX(Math.PI / 2);
      g.scale(1 / Math.cos(SLANT), 1, 1);
      g.rotateY(side * SLANT);
      const band = mesh(g, tone(linen, 1.1), { y: 0.055, z });
      band.scale.y = FLAT;
      group.add(band);
    }
  }
  // the linen drawn up about its shoulders and under its chin
  const collar = along(mesh(cyl(0.054, 0.067, 0.04, 10), tone(linen, 1.03), { y: 0.057, z: 0.11 }));
  collar.scale.z = FLAT;
  group.add(collar);

  const head = new THREE.Group();
  head.position.set(0, 0.062, 0.125);
  group.add(head);
  const face = mesh(ball(0.047, 9, 7), skin, { y: 0.004, z: 0.04 });
  face.scale.set(1, 0.96, 1.04);
  head.add(face);
  // the cap: over its crown and the back of its head, round its face — tied under the chin
  head.add(mesh(new THREE.SphereGeometry(0.054, 9, 6, 0, Math.PI * 2, 0, 1.72), linen, { y: 0.002, z: 0.044, rx: Math.PI / 2 + 0.45 }));
  head.add(mesh(box(0.07, 0.012, 0.014), tone(linen, 0.94), { y: 0.03, z: 0.012, rx: -0.5 })); // the cap's band, under its chin
  head.add(mesh(box(0.012, 0.01, 0.014), tone(skin, 0.9), { y: 0.05, z: 0.044 })); // a button of a nose
  head.add(mesh(box(0.016, 0.006, 0.008), tone(skin, 0.8), { y: 0.046, z: 0.02, shadow: false })); // its mouth
  // the eyes: dots on its face, which looks up — their own frame turned so that y runs up its face (brow-ward, +z)
  const eyes = new THREE.Group();
  eyes.position.set(0, 0.049, 0.056);
  eyes.rotation.x = Math.PI / 2 - 0.35;
  head.add(eyes);
  for (const s of [-1, 1]) eyes.add(mesh(box(0.011, 0.009, 0.006), EYE, { x: s * 0.017, shadow: false }));
  head.rotation.x = -0.12; // its chin tucked a little

  bake(group);
  const cloth = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true });
  group.traverse((o) => {
    if (o.isMesh && o.material.vertexColors) o.material = cloth;
  });
  group.userData.eyes = eyes;
  group.userData.cloth = cloth;
  restingFace(group, { skin, linen }, true);
  return { group, head, eyes, cloth };
}

// ---------- the animator ----------

const SIT_DOWN = 1.05; // seconds to lower herself onto a seat
const STAND_UP = 0.95; // …and to rise from it
const STEP = 0.26; // ground covered in one step: as long a stride as her hem will let a planted foot keep to
const DUTY = 0.6; // the share of its round a foot is on the ground
const Z_LAND = 0.17; // where a foot comes down, ahead of the knee line (it leaves the ground DUTY × 2 × STEP behind that)
const LIFT = 0.03; // how high it is carried forward
const FEET = [-0.078, 0.078]; // each foot's place aside of her middle
const TURN_STEP = 0.25; // ground a turn on the spot counts for, a radian: she steps round, she is not swivelled
const STITCH = 2.9; // seconds from one stitch to the next
const THREADING = 2.8; // seconds she holds the needle up to the light to thread it — every half-minute or so
const HEAD_TURN = 0.85; // how far her head will turn to look at someone (rad)…
const CHEST_TURN = 0.36; // …her shoulders coming a third of the way with it…
const HEAD_TILT = 0.62; // …and tip up or down

const ease = (k) => k * k * (3 - 2 * k);
const wrap = (a) => a - Math.PI * 2 * Math.round(a / (Math.PI * 2));

const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const DOWN = new THREE.Vector3(0, -1, 0);
const TILT = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), 0.45); // how a carried rush leans

// Where her hands go, in the body's frame: from the hip joint, y up, z before
// her — and, as she faces +z, -x is her own RIGHT. Each pose is [right hand
// (arm 0), left hand (arm 1)].
const HANDS = {
  hang: [[-0.228, 0.035, 0.035], [0.228, 0.035, 0.035]],
  folded: [[-0.04, 0.165, 0.163], [0.035, 0.15, 0.17]], // one hand over the other before her girdle
  carry: [[-0.228, 0.035, 0.035], [0.15, 0.17, 0.14]], // the work held to her left side
  lap: [[-0.065, 0.14, 0.235], [0.075, 0.133, 0.225]], // at rest on the work
  sew: [[-0.02, 0.157, 0.248], [0.07, 0.147, 0.235]], // the needle at the stitch; the cloth held
  eye: [[-0.22, 0.68, 0.22], [-0.1, 0.64, 0.25]], // both hands held up to the light at her right: the thread put to the needle
  light: [[-0.27, 0.2, 0.2], [-0.13, 0.31, 0.27]], // a rushlight held out before her — and her free hand cupped round its flame
  palm: [[-0.19, 0.32, 0.25], [0.035, 0.15, 0.17]], // (light 'palm') a flame held up in her open right hand; her left at her girdle
};
const NEEDLE = 0; // the arm that sews: her right
const DRAWN = [-0.47, 0.4, 0.2]; // the needle hand at the top of its draw: out to her right and up, the thread taut (an arm's draw: 0.33 from her shoulder, where it was 0.22)
const STITCH_AT = [0.0, 0.143, 0.248]; // where the thread leaves the cloth
const THREAD = Math.hypot(DRAWN[0] - STITCH_AT[0], DRAWN[1] + 0.03 - STITCH_AT[1], DRAWN[2] - STITCH_AT[2]); // its length
const LAP_Y = 0.136; // the slack of it lies no lower than this: the top of the work in her lap
// Shelling (craft 'shell'): the right hand goes out to the basket of pods on the seat at her right, takes one, brings
// it back over the bowl, and both hands split it there, a round each STITCH.
const TO_BASKET = [-0.33, 0.07, 0.06]; // the pods, on the seat beside her right hip (the body's frame)
const SPLIT_AT = [0.02, 0.2, 0.25]; // over the bowl, where her two hands meet to split a pod
// Peeling rushes (craft 'rush'): her left hand holds a rush by its butt over her lap, the rest of it out to her right;
// her right takes the peel at the butt, strips it along toward the tip, flicks it away and comes back — a round each
// STITCH. (In the body's frame, as the hands are.)
const RUSH_HELD = [0.075, 0.165, 0.24]; // the butt, in her left fist
const RUSH_PULL = [-0.33, 0.215, 0.29]; // her right hand at the end of a strip
const RUSH_LONG = 0.5; // the rush in hand

// rig: what buildWoman() returned. seatHeight: how far above the ground she
// stands on the top of her seat is (FIGURE.seat suits her; 0.2 to 0.3 will do,
// her thighs sloping the more the higher it stands).
//
// update(dt, intent) each step, where intent says what she is about:
//   seat    1 to be sitting, 0 standing (she takes about a second over it: read seat01)
//   sew     at her needle (seated): the loop runs. Off, her hands rest on the work.
//   work    she has the work with her: in her lap seated, in the crook of her arm on her feet
//   pace    left out, she measures her own going from how the group has been moved and turned since the last
//           step, and steps to it; a number (units a second) is for a bench that poses her without moving her
//   gaze    { x, y, z } a point in the world for her eyes, or null (her work, or straight ahead)
//   speak   a line of hers is being said: her head and a hand keep time with it
//   light   she carries her rushlight (on her feet, after dark): held up in her right hand — or, built with
//           light 'palm' (a master), a flame stands upright in her open right hand, her left at her girdle
// What it promises whoever moves her: SITTING NEVER MOVES HER FEET. Stand her
// (the group) before her seat, its middle `seatBack` behind her (about 0.24),
// and leave her there: seat 1 lowers her hips back and down onto it about her
// knees, which stay where they were — so do her shins, her hem and her soles —
// and seat 0 brings her up again over the same feet.
//
// For the householders (src/folk/householder.js), three things more, each nothing unless asked for:
//   chores   a chore layer (chores.js createChores) — then intent.chore names the work she is at, standing
//   stoop    how far an old woman's back is bent, always (radians)
//   intent.duck  0…1: she bows under a low lintel
// …and she may be built smaller or taller: scale the group, and her stride is measured in her own lengths.
export function createWomanAnimator(rig, { seatHeight = M.seat, seed = Math.random() * 1e4, chores = null, stoop = 0 } = {}) {
  const { group, body, skirtUpper, skirtLower, feet, chest, arms, head, eyes, mouth, lapCloth, lapFall, bundle, thread, rush, cloth, pod, strand = [] } = rig;
  const shells = rig.craft === 'shell'; // her work is peas, not a seam: no needle to thread, no thread to lay
  const LIGHT = rig.light === 'palm' ? HANDS.palm : HANDS.light; // where her hands go to hold her light
  const upright = rig.light === 'palm'; // a flame in the palm stands straight; a rush is carried leaning
  const rushes = rig.craft === 'rush'; // …or rushes peeled for rushlights: no needle either, and the rush in hand is laid instead
  const needle = !shells && !rushes; // a seam: a needle to thread now and then, and a thread to lay
  // how far her thighs fold forward from the plumb to sit on THIS seat with her shins plumb and her soles flat
  const sitThigh = Math.acos(clamp((seatHeight + M.sitRise - M.shin) / M.thigh, 0.17, 0.62));
  const seatBack = M.thigh * Math.sin(sitThigh);
  let roll = seed; // her own run of chance (seeded: a bench or a test can have her the same every time)
  const chance = () => ((roll = (roll * 16807 + 11) % 2147483647), (roll % 9973) / 9973);
  let t = seed % 10;
  let seatK = 0; // 0 standing … 1 seated, linear in time
  let seat01 = 0; // …eased
  let phase = 0; // the round of her stride, 0..1: foot 0 comes down at 0, foot 1 at a half — by ground covered, not by the clock
  let last = null; // where the group stood, and how it was turned, a step ago
  let going = 0; // 0 still … 1 walking, eased
  let sew01 = 0;
  let work01 = 0;
  let speak01 = 0;
  let light01 = 0;
  let stitchT = 0;
  let eye01 = 0; // threading her needle: both hands held up to the light
  let eyeLeft = 0; // seconds of it left
  let eyeIn = 12 + Math.random() * 20; // …and till the next
  let headYaw = 0;
  let headPitch = 0;
  let chestYaw = 0;
  let nodT = -1;
  let blinkIn = 1.5; // seconds to her next blink
  let blink = 0; // seconds of this one left
  let rest = 0; // seconds she rests her needle between two stitches (now and then)
  const hands = [new THREE.Vector3(...HANDS.hang[0]), new THREE.Vector3(...HANDS.hang[1])]; // where each hand is now (body frame)
  const want = [new THREE.Vector3(), new THREE.Vector3()];
  const v = new THREE.Vector3();
  const w = new THREE.Vector3();
  const aim = new THREE.Vector3();
  const elbow = new THREE.Vector3();
  const pole = new THREE.Vector3();
  const q = new THREE.Quaternion();
  const qi = new THREE.Quaternion();
  const unlean = new THREE.Quaternion(); // out of the chest's own turn
  const drawn = new THREE.Vector3(...DRAWN);
  const basket = new THREE.Vector3(...TO_BASKET);
  const splitAt = new THREE.Vector3(...SPLIT_AT);
  let podIn = false; // a pod in her hand (shelling)
  const rushHeld = new THREE.Vector3(...RUSH_HELD);
  const rushPull = new THREE.Vector3(...RUSH_PULL);
  const rushAlong = rushPull.clone().sub(rushHeld).normalize(); // the way the rush in hand lies, from its butt
  const pinch = rushHeld.clone().addScaledVector(rushAlong, 0.06).add(new THREE.Vector3(0, 0.012, 0.01)); // the peel taken at the butt
  const flung = rushPull.clone().add(new THREE.Vector3(-0.03, -0.1, -0.04)); // …and the strip flicked away, down at her side
  let peeled = 0; // how far along the rush in hand the peel is off
  const stitchAt = new THREE.Vector3(...STITCH_AT);
  const belly = new THREE.Vector3();
  const shade = new THREE.Color();
  // her feet, in her own frame (x aside, z ahead of the knee line, yaw against her own turning): where each is now,
  // where its carry began, and whether it is on the ground
  const foot = FEET.map((x) => ({ x, z: M.footZ, yaw: 0, fx: x, fz: M.footZ, fyaw: 0, down: true }));
  let reachOut = 0; // 0 a foot is only brought under her (turning, settling) … 1 it is put out ahead (walking on)
  let settle = false; // she has stopped with her feet apart: they are brought together
  let duck01 = 0; // bowed under a lintel
  const choreState = { seated: false, standing: true, still: true };

  const mix = (out, a, b, k) => out.set(a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k);

  // Put the hand of arm `i` at `target` (chest frame): a two-bone solve, the
  // elbow hanging down, a little out and back, as an elbow does.
  function reach(i, target) {
    const s = i ? 1 : -1;
    const { upper, fore } = arms[i];
    aim.copy(target).sub(upper.position);
    const a = M.upperArm;
    const b = M.forearm;
    const d = clamp(aim.length(), Math.abs(a - b) + 0.01, a + b - 0.004);
    aim.normalize();
    const along = (a * a - b * b + d * d) / (2 * d);
    const off = Math.sqrt(Math.max(0, a * a - along * along));
    pole.set(s * 0.45, -0.8, -0.45); // (out and back alone, a raised arm's elbow was thrown level behind her, like an archer's)
    pole.addScaledVector(aim, -pole.dot(aim)).normalize();
    // the elbow, from the shoulder
    elbow.copy(aim).multiplyScalar(along).addScaledVector(pole, off);
    q.setFromUnitVectors(DOWN, pole.copy(elbow).normalize());
    upper.quaternion.copy(q);
    // the forearm, in the upper arm's own frame
    elbow.multiplyScalar(-1).addScaledVector(aim, d).normalize();
    qi.copy(q).invert();
    fore.quaternion.setFromUnitVectors(DOWN, elbow.applyQuaternion(qi));
  }

  // lay one sliver of the thread from a to b (the body's frame)
  function lay(sliver, a, b) {
    sliver.position.copy(a).add(b).multiplyScalar(0.5);
    sliver.scale.z = Math.max(a.distanceTo(b), 0.004);
    sliver.lookAt(w.copy(b).applyMatrix4(body.matrixWorld));
  }

  function update(dt, { seat = 0, sew = false, work = false, pace = null, gaze = null, speak = false, light = false, chore = null, duck = 0 } = {}) {
    t += dt;
    const k = (rate) => 1 - Math.exp(-dt * rate);
    const size = group.scale.y || 1; // (a smaller woman covers the same ground in more steps)

    // how she has been moved since the last step, in her own frame — ahead, aside, and turned
    let ahead = 0;
    let aside = 0;
    let turned = 0;
    if (pace != null) ahead = pace * dt;
    else if (last) {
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
    if (Math.hypot(ahead, aside) > 0.6) ahead = aside = turned = 0; // set down somewhere else: that was no stride
    const covered = Math.hypot(ahead, aside) + TURN_STEP * Math.abs(turned); // a turn on the spot counts for some ground: she steps round

    // down onto the seat and up off it, each at its own pace
    seatK = seat ? Math.min(1, seatK + dt / SIT_DOWN) : Math.max(0, seatK - dt / STAND_UP);
    seat01 = ease(seatK);
    const moving = dt > 0 && covered > 0.05 * dt && seat01 < 0.05;
    going += ((moving ? 1 : 0) - going) * k(7);
    // her chore, if she has one in hand: how far into it she is, and the pose it asks
    duck01 += (duck - duck01) * k(7);
    let ck = 0;
    if (chores) {
      choreState.seated = seat01 > 0.97;
      choreState.standing = seat01 < 0.03;
      choreState.still = going < 0.15;
      chores.step(dt, chore, choreState);
      ck = chores.k;
    }
    const crouch = Math.min(1, (ck ? ck * chores.pose.crouch : 0) + duck01 * 0.9); // 0 upright … 1 her knees well bent
    if (moving) {
      phase = (phase + covered / (2 * STEP)) % 1;
      settle = true;
    } else if (settle && dt > 0) {
      // stopped: the round runs on till both feet have come down under her again (a closing step, not a slide)
      if (foot.some((f, i) => !f.down || Math.abs(f.z - M.footZ) > 0.025 || Math.abs(f.x - FEET[i]) > 0.025)) phase = (phase + dt * 1.5) % 1;
      else settle = false;
    }
    reachOut += ((moving && covered > 0 ? Math.max(0, ahead) / covered : 0) - reachOut) * k(8);
    const sewing = sew && seat01 > 0.97;
    sew01 += ((sewing ? 1 : 0) - sew01) * k(5);
    work01 += ((work ? 1 : 0) - work01) * k(6);
    speak01 += ((speak ? 1 : 0) - speak01) * k(6);
    light01 += ((light && seat01 < 0.3 ? 1 : 0) - light01) * k(6);
    // now and then the thread runs out, and a new one is put to the needle — held up to the light to see the eye
    if (sewing && needle && eyeLeft <= 0 && (eyeIn -= dt) <= 0 && stitchT > 0.9) eyeLeft = THREADING;
    if (!sewing) eyeLeft = 0;
    if (eyeLeft > 0 && (eyeLeft -= dt) <= 0) eyeIn = 28 + Math.random() * 14;
    eye01 += ((eyeLeft > 0.35 ? 1 : 0) - eye01) * k(7);
    if (sewing && eyeLeft <= 0) {
      if (rest > 0) rest -= dt;
      else {
        const was = stitchT;
        stitchT = (stitchT + dt / STITCH) % 1;
        if (stitchT < was && chance() < 0.2) rest = 0.9 + chance() * 1.3; // a stitch set: now and then she looks it over before the next
      }
    }

    // The hips. To sit they swing back and down ABOUT HER KNEES, which stay where they are: so her shins, her hem
    // and her feet never move for it (set between two heights instead, her feet rode up off the ground as she sat).
    // Walking, her weight goes from foot to foot: the hips tip, and are carried sideways by as much as keeps her feet
    // under her where they were (a tip about the joint alone drags both feet across the ground and back at every step).
    const fold = Math.max(sitThigh * seat01, 0.95 * crouch);
    const beat = Math.cos(4 * Math.PI * phase); // +1 as each foot comes down
    const side = Math.sin(2 * Math.PI * (phase - DUTY / 2)); // which foot bears her: − over foot 0, + over foot 1
    const pump = Math.cos(2 * Math.PI * phase); // +1 as foot 0 reaches forward
    const tip = side * 0.03 * going;
    body.position.set(-M.hip * Math.sin(tip), M.shin + M.thigh * Math.cos(fold) - (0.007 + 0.007 * beat) * going, -M.thigh * Math.sin(fold));
    body.rotation.z = tip;

    // the skirt: folded into a lap as she sits (the lower length hangs plumb from her knees whatever the upper does)
    skirtUpper.rotation.x = -fold;
    skirtLower.rotation.x = fold;
    // Her feet, each in its turn. PLANTED, a foot stays where it is in the world: she goes on over it and turns over
    // it, so in her own frame it is carried back and round by exactly as much as she has moved. Then it is CARRIED
    // forward to come down ahead of her (walking on) or only under her (turning, or closing up as she stops).
    const tc = Math.cos(turned);
    const ts = Math.sin(turned);
    for (let i = 0; i < 2; i++) {
      const f = foot[i];
      const ph = (phase + i * 0.5) % 1;
      let lift = 0;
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
        const e = u * u * (3 - 2 * u);
        f.x = f.fx + (FEET[i] - f.fx) * e;
        f.z = f.fz + (M.footZ + (Z_LAND - M.footZ) * reachOut - f.fz) * e;
        f.yaw = f.fyaw * (1 - e);
        lift = LIFT * Math.sin(Math.PI * Math.pow(u, 0.8));
      }
      feet[i].position.set(f.x, -M.shin + 0.03 + lift, f.z);
      feet[i].rotation.y = (i ? -0.1 : 0.1) + f.yaw; // toes a little out
    }

    // the spine: she leans over her feet to rise and to sit, bends a little to
    // her needle, and breathes
    const breath = Math.sin(t * 1.25);
    const lean = Math.sin(Math.PI * seatK) * 0.42 + 0.17 * sew01 * (1 - eye01) + 0.04 * seat01 * (1 - sew01) + stoop + (ck ? ck * chores.pose.lean : 0) + 0.5 * duck01;

    // ----- where she looks: her head, and her shoulders a third of the way with it -----
    // left to itself: down at the needle, or level
    let yaw = (shells ? -0.35 * sew01 * Math.sin(Math.PI * clamp(stitchT / 0.5, 0, 1)) : -0.12 * sew01 * (stitchT > 0.1 && stitchT < 0.6 ? 1 : 0.3)) * (1 - eye01) - 0.33 * eye01; // her eyes go a little way with the needle (or to the basket)
    let pitch = (0.38 * sew01 + 0.05) * (1 - eye01) - 0.13 * eye01 - (rest > 0 ? 0.1 : 0); // bowed to her work — or lifted to the needle, held up to the light
    let turn = -0.3 * eye01; // (she turns to the light to thread her needle)
    if (gaze) {
      // …and at whoever she is given to look at: measured from her hips, so that her own turning does not chase itself
      body.updateWorldMatrix(true, false);
      v.set(gaze.x, gaze.y, gaze.z);
      body.worldToLocal(v);
      v.y -= M.spine + M.neck + 0.158; // from her eyes
      const gy = Math.atan2(v.x, v.z);
      if (Math.abs(gy) < HEAD_TURN + CHEST_TURN + 0.45) {
        turn = clamp(gy * 0.3, -CHEST_TURN, CHEST_TURN);
        yaw = clamp(gy - turn, -HEAD_TURN, HEAD_TURN);
        pitch = clamp(-Math.atan2(v.y, Math.hypot(v.x, v.z)) - lean, -HEAD_TILT, HEAD_TILT); // (her head rides a leaning chest)
      }
    }
    if (ck) turn += ck * chores.pose.twist; // (the work turns her shoulders too)
    chestYaw += (turn - chestYaw) * k(ck > 0.5 ? 9 : 3.2); // the shoulders follow the head, a beat behind
    headYaw += (yaw - headYaw) * k(6);
    headPitch += (pitch - headPitch) * k(5);
    // the shoulders turn against the stride, and stay level over tipping hips
    chest.rotation.set(lean + breath * 0.014 + 0.03 * going, chestYaw - pump * 0.06 * going, Math.sin(t * 0.61 + 1.3) * 0.012 - tip * 0.7, 'YXZ');
    chest.scale.setScalar(1 + breath * 0.006);

    // ----- her hands -----
    // what they are about, blended: hanging or carrying the work on her feet,
    // folded before her when she stands to talk; on the work, or sewing it, seated
    const standing = 1 - seat01;
    const idle = standing * (1 - going) * (1 - work01); // standing still, empty-handed: hands folded
    for (let i = 0; i < 2; i++) {
      const up = v.set(...HANDS.hang[i]);
      up.lerp(w.set(...HANDS.carry[i]), work01);
      up.lerp(w.set(...HANDS.folded[i]), idle * (1 - light01));
      // her light held out — and the other hand, if it is free, cupped round the flame
      up.lerp(w.set(...LIGHT[i]), light01 * (i === NEEDLE ? 1 : (1 - work01) * (1 - going)));
      // the arms swing against the stride (the one that carries, less)
      up.z += (i ? 1 : -1) * pump * 0.085 * going * (i ? 1 - 0.8 * work01 : 1 - 0.9 * light01);
      const down = mix(w, HANDS.lap[i], HANDS.sew[i], sew01);
      want[i].copy(up).lerp(down, seat01);
    }
    podIn = false;
    if (sew01 > 0.01 && shells) {
      // one pod: out to the basket, taken up, brought back over the bowl, and split there with both hands
      const p = stitchT;
      let out = 0;
      let take = 0;
      let split = 0;
      if (p < 0.26) out = ease(p / 0.26);
      else if (p < 0.36) (out = 1), (take = Math.sin(((p - 0.26) / 0.1) * Math.PI));
      else if (p < 0.6) out = 1 - ease((p - 0.36) / 0.24);
      else if (p < 0.92) split = Math.sin(((p - 0.6) / 0.32) * Math.PI);
      podIn = p > 0.31 && p < 0.86;
      v.set(...HANDS.sew[NEEDLE]);
      v.lerp(basket, out);
      v.y += Math.sin(out * Math.PI) * 0.06 - take * 0.03; // over in a bow, and down into the basket
      v.lerp(splitAt, split * 0.8);
      want[NEEDLE].lerp(v, sew01);
      want[1 - NEEDLE].lerp(w.copy(splitAt).setX(splitAt.x + 0.05), split * 0.8 * sew01); // the other hand comes up from the bowl's rim to meet it
      want[1 - NEEDLE].y += Math.sin(p * Math.PI * 14) * 0.006 * split * sew01; // the pod worked open between thumbs
    } else if (sew01 > 0.01 && rushes) {
      // one rush: the peel taken at the butt, stripped along toward the tip, flicked off, and back for the next
      const p = stitchT;
      if (p < 0.1) v.copy(pinch).y -= Math.sin((p / 0.1) * Math.PI) * 0.012;
      else if (p < 0.55) {
        const u = (p - 0.1) / 0.45;
        v.copy(pinch).lerp(rushPull, ease(u)).y += Math.sin(u * Math.PI) * 0.02; // along the rush, in a shallow bow
      } else if (p < 0.66) v.copy(rushPull).lerp(flung, ease((p - 0.55) / 0.11));
      else {
        const u = (p - 0.66) / 0.34;
        v.copy(flung).lerp(pinch, ease(u)).y -= Math.sin(u * Math.PI) * 0.02; // back low, under the rush
      }
      want[NEEDLE].lerp(v, sew01);
      w.copy(rushHeld);
      if (p > 0.1 && p < 0.55) w.x += Math.sin(((p - 0.1) / 0.45) * Math.PI) * 0.014; // the left hand holds against the pull
      want[1 - NEEDLE].lerp(w, sew01);
    } else if (sew01 > 0.01) {
      // one stitch: the needle put in, drawn up and out till the thread is taut, and brought back
      const p = stitchT;
      let out = 0; // how far along the draw the needle hand is
      let dip = 0;
      if (p < 0.1) dip = Math.sin((p / 0.1) * Math.PI);
      else if (p < 0.46) out = ease((p - 0.1) / 0.36);
      else if (p < 0.56) out = 1 + Math.sin(((p - 0.46) / 0.1) * Math.PI) * 0.04; // the little tug that sets it
      else if (p < 0.88) out = 1 - ease((p - 0.56) / 0.32);
      v.set(...HANDS.sew[NEEDLE]);
      v.lerp(drawn, out);
      v.y += Math.sin(Math.min(out, 1) * Math.PI) * 0.05 - dip * 0.018; // the draw goes up in a shallow bow, not along a ruler
      want[NEEDLE].lerp(v, sew01);
      want[1 - NEEDLE].y += Math.sin(p * Math.PI * 2) * 0.004 * sew01; // the other hand shifts the cloth along
      if (out > 0.9) want[1 - NEEDLE].x -= (out - 0.9) * 0.06 * sew01; // …and feels the tug that sets the stitch
    }
    if (eye01 > 0.01) for (let i = 0; i < 2; i++) want[i].lerp(v.set(...HANDS.eye[i]), eye01);
    if (speak01 > 0.01 && sew01 < 0.5 && light01 < 0.5) {
      // a hand keeps time with what she says
      want[NEEDLE].y += (0.05 + Math.sin(t * 5.1) * 0.022) * speak01;
      want[NEEDLE].z += (0.04 + Math.sin(t * 3.3 + 1) * 0.02) * speak01;
      want[NEEDLE].x -= 0.03 * speak01;
    }
    if (ck > 0.01) {
      // her chore's own places for her hands (written from her feet: brought into the body's frame)
      for (let i = 0; i < 2; i++) if (chores.pose.has[i]) want[i].lerp(chores.target(i, body.position, v), ck);
    }
    unlean.copy(chest.quaternion).invert();
    for (let i = 0; i < 2; i++) {
      hands[i].lerp(want[i], k(sew01 > 0.5 ? 26 : ck > 0.5 ? (chores.pose.quick ? 30 : 14) : 9));
      reach(i, v.copy(hands[i]).sub(chest.position).applyQuaternion(unlean));
    }
    if (chores) chores.place(hands);

    // her light: tipped a little forward of plumb, as a rush is burnt, whatever her arm is about
    rush.visible = light01 > 0.5;
    if (rush.visible) {
      arms[0].fore.updateWorldMatrix(true, false);
      rush.quaternion.copy(arms[0].fore.getWorldQuaternion(q).invert()).multiply(group.getWorldQuaternion(qi));
      if (!upright) rush.quaternion.multiply(TILT);
    }

    // the work: in her lap, or folded in her hand
    lapCloth.visible = lapFall.visible = work01 > 0.5 && seat01 > 0.6;
    bundle.visible = work01 > 0.5 && seat01 <= 0.6;
    // The thread: from the stitch to its belly to the needle hand (a touch above the hand's middle). It is one
    // length, so the belly hangs by what is left over: nothing at the top of the draw, where it is taut — a hand's
    // depth and more as the needle comes back, when it lies slack on her lap. It stays while her needle is in hand.
    pod.visible = podIn && sew01 > 0.5;
    const threaded = needle && sew01 > 0.12 && seat01 > 0.9 && eye01 < 0.15;
    thread[0].visible = thread[1].visible = threaded;
    if (threaded) {
      v.copy(hands[NEEDLE]);
      v.y += 0.03;
      const span = v.distanceTo(stitchAt);
      const sag = 0.5 * Math.sqrt(Math.max(0, THREAD * THREAD - span * span));
      belly.copy(stitchAt).lerp(v, 0.42);
      belly.y = Math.max(LAP_Y, belly.y - sag);
      body.updateWorldMatrix(true, false);
      lay(thread[0], stitchAt, belly);
      lay(thread[1], belly, v);
    }
    // The rush in hand (peeling rushes): from her left fist out along its line, white as far as the peel is off — up to
    // her right hand as it strips, all of it once the strip is away — and green beyond. A new one each round.
    const peeling = rushes && sew01 > 0.12 && seat01 > 0.9;
    for (const s of strand) s.visible = peeling;
    if (peeling) {
      v.copy(hands[1 - NEEDLE]).addScaledVector(rushAlong, -0.03); // its butt, just through the fist
      const at = w.copy(hands[NEEDLE]).sub(v).dot(rushAlong);
      if (stitchT < 0.1) peeled = 0.05;
      else if (stitchT < 0.55) peeled = Math.max(peeled, clamp(at, 0.05, RUSH_LONG));
      else peeled = RUSH_LONG;
      body.updateWorldMatrix(true, false);
      belly.copy(v).addScaledVector(rushAlong, peeled);
      lay(strand[0], v, belly);
      lay(strand[1], belly, w.copy(v).addScaledVector(rushAlong, RUSH_LONG + 0.004));
    }

    // ----- her head -----
    let nod = 0;
    if (nodT >= 0) {
      nodT += dt;
      const n = Math.min(1, nodT / 0.9);
      nod = Math.sin(n * Math.PI) * 0.3;
      if (n === 1) nodT = -1;
    }
    head.rotation.set(headPitch + nod + Math.sin(t * 6.3) * 0.035 * speak01, headYaw, Math.sin(t * 0.47) * 0.02 + Math.sin(t * 4.1) * 0.02 * speak01, 'YXZ');

    // her face: a blink every few seconds, and a mouth that moves while a line of hers is said
    if ((blinkIn -= dt) <= 0) {
      blinkIn = 2.2 + chance() * 3.8;
      blink = 0.14;
    }
    if (blink > 0) blink -= dt;
    eyes.scale.y = blink > 0 ? 1 - 0.9 * Math.sin((Math.PI * (0.14 - blink)) / 0.14) : 1;
    mouth.scale.y = 1 + speak01 * 2.2 * Math.max(0, Math.sin(t * 17)) * (0.55 + 0.45 * Math.sin(t * 5.3));
  }

  return {
    update,
    // 0 standing … 1 seated, eased
    get seat01() {
      return seat01;
    },
    seatBack, // how far behind where she stands the middle of her seat must be (her feet stay; her hips go back onto it)
    sitThigh, // how far her thighs fold forward from the plumb to sit on it (rad)
    // her eyes shut for a moment (as they come up to someone)
    blink() {
      blink = 0.14;
    },
    // a dip of the head: a greeting
    nod() {
      nodT = 0;
    },
    // set down at once in a pose, with nothing to ease from (placing her at a load)
    reset({ seat = 0, sew = false, work = false, light = false, stitch = stitchT, stride = phase, chore = null } = {}) {
      chores?.reset(chore);
      duck01 = 0;
      stitchT = stitch;
      phase = stride;
      last = null;
      settle = false;
      reachOut = 0;
      foot.forEach((f, i) => Object.assign(f, { x: FEET[i], z: M.footZ, yaw: 0, down: true }));
      rest = 0;
      headYaw = headPitch = chestYaw = 0;
      seatK = seat01 = seat ? 1 : 0;
      sew01 = sew && seat ? 1 : 0;
      work01 = work ? 1 : 0;
      light01 = light && !seat ? 1 : 0;
      going = speak01 = 0;
      for (let i = 0; i < 2; i++) hands[i].set(...(seat ? (sew ? HANDS.sew[i] : HANDS.lap[i]) : work ? HANDS.carry[i] : HANDS.folded[i]));
      update(0, { seat, sew, work, light, chore });
      if (chores?.k) {
        // set down at her work: her hands are on it already
        for (let i = 0; i < 2; i++) if (chores.pose.has[i]) hands[i].copy(chores.target(i, body.position, v));
        update(0, { seat, sew, work, light, chore });
      }
      group.updateMatrixWorld(true);
    },
    // where her head is, in the world (for the eye, and for whoever looks at her)
    headAt(out) {
      head.updateWorldMatrix(true, false);
      return out.set(0, 0.15, 0).applyMatrix4(head.matrixWorld);
    },
    // how far she has gone into the dark of a doorway (0 in the open … 1 gone into it), and the dark's own colour
    dim(k, dark = 0x1c130c) {
      cloth.color.setRGB(1, 1, 1).lerp(shade.setHex(dark), clamp(k, 0, 1));
    },
    stitch: () => stitchT, // for the smoke suite: the needle's place in its round
    stride: () => phase, // …and her feet's in theirs
    // …and a new thread wanted at once (the bench: to look at her threading her needle)
    thread() {
      eyeIn = 0;
    },
  };
}
