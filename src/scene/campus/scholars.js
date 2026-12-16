import * as THREE from 'three';
import { mesh, bake } from '../meshUtils.js';
import { buildWoman, createWomanAnimator } from '../../folk/figure.js';
import { buildMan, createManAnimator } from '../../folk/man.js';
import { skinFigure } from '../../folk/skin.js';

// The people of Highstrand who stand in one place and talk: the counselor at
// the gate, the four professors of the Hall of Computer Science and the four of
// the Scriptorium (enghall.js), each at the front of their own classroom, and
// the librarian behind his counter in the Library under the Falls (library.js),
// and the three tutors at their tables in its Quiet Rooms (ines, theo, hana:
// graduate students, plainer than the professors — no cap, no hood, no cape).
// They are the village's own figures (figure.js, man.js) in academic dress:
// scholars' gowns in deep colours, the men in a scholar's felt cap and a hood
// of the university's teal or gold.
//
//   createScholar({ scene, look, woman, x, y, z, facing, seed }) → scholar
//   scholar.update(dt, { gaze, speak })   gaze: a point in the world to look at, or null
//   scholar.turnTo(x, z)                  turn (eased) to face a point; turnBack() to the way they were set
//   scholar.group, .x, .y, .z, .facing

export const LOOKS = {
  // Pia, the Lantern Café barista, in a linen apron and a copper fillet.
  pia: { woman: true, look: { gown: 0x1d6060, smock: 0xffedc7, linen: 0xf8e2b6, hair: 0x26161a, skin: 0x8e553b, apron: true, purse: false, plait: 'two', headdress: 'maiden', fillet: 0xd68646, tie: 0xe7ba64 } },
  counselor: { woman: true, look: { gown: 0xc9774f, smock: 0xf2ead6, linen: 0x2f7f7a, hair: 0x2e1c12, skin: 0xc58d63, apron: false, purse: false, plait: true, headdress: 'kerchief', tie: 0xd7a83f } },
  wren: { woman: true, look: { gown: 0x2b4a66, smock: 0xece4cf, linen: 0xd7a83f, hair: 0x7a4a26, skin: 0xe0b48c, apron: false, purse: true, plait: true, headdress: 'kerchief', belt: 0x3a2a1e } },
  hale: { woman: false, look: { tunic: 0x3a4258, hood: 0x2f7f7a, head: 'cap', chin: 'short', beard: 0x5a4a3a, hair: 0x4a3a2a, skin: 0xc99670, pads: false, palm: false, cape: true, sleeves: 'long', belt: 0x2a1f18 } },
  calder: { woman: true, look: { gown: 0x5a2f4a, smock: 0xf0e8d4, linen: 0xe8dcc0, hair: 0x1f1610, skin: 0xa8734f, apron: false, purse: false, plait: false, headdress: 'kerchief', belt: 0x2a1f18 } },
  okafor: { woman: false, look: { tunic: 0x2f4a3e, hood: 0xd7a83f, head: 'cap', chin: 'short', beard: 0x231812, hair: 0x1a120c, skin: 0x7a4e32, pads: false, palm: false, cape: true, sleeves: 'long', belt: 0x2a1f18 } },
  // the librarian: an old scholar in a wine-dark gown and a gold hood, his own grey hair and a long
  // grey beard, spectacles on his nose and the library's keys on a ring at his belt
  librarian: { woman: false, spectacles: true, keys: true, look: { tunic: 0x6a2a32, hood: 0xd7a83f, head: 'bare', chin: 'long', beard: 0xc4beb2, hair: 0xb2aa9c, brow: 0x9a9286, skin: 0xd6a582, pads: false, palm: false, cape: true, sleeves: 'long', belt: 0x2a1f18 } },
  // The Scriptorium's four, the Hall of English (enghall.js), each at the board of their own room:
  // Professor Elena Marsh, the Quill Room — a moss-green gown, auburn hair under a gold kerchief, her
  // plait tied with teal, and a quill tucked behind her right ear
  marsh: { woman: true, quill: true, look: { gown: 0x3e5a38, smock: 0xf0e8d4, linen: 0xd7a83f, hair: 0x8a3a1e, skin: 0xe2b590, apron: false, purse: false, plait: true, headdress: 'kerchief', tie: 0x2f7f7a, belt: 0x3a2a1e } },
  // Professor Desmond Abara, the Hearth Room — a gown the red of embers, an ivory hood thrown back, his
  // own close black hair and a short beard going grey, round gold spectacles
  abara: { woman: false, spectacles: true, look: { tunic: 0x7a3322, hood: 0xe6dcc4, head: 'bare', chin: 'short', beard: 0x57514c, hair: 0x15100c, brow: 0x1a1410, skin: 0x5a3622, pads: false, palm: false, cape: true, sleeves: 'long', belt: 0x2a1f18 } },
  // Professor Iris Vale, the Rose Room — a rose gown, an ivory kerchief, fair hair in a plait tied with
  // rose, a purse at her girdle and a little green book always in her hand
  vale: { woman: true, book: true, look: { gown: 0x9a4660, smock: 0xf2ead8, linen: 0xf0e6d2, hair: 0xb8925a, skin: 0xe8c09a, apron: false, purse: true, plait: true, headdress: 'kerchief', tie: 0xd9668a, belt: 0x4a2a2a } },
  // Professor Julian Thorne, the Bell Room — a gown of midnight blue, a crimson hood, silver hair and a
  // trim silver beard, and a gold chain of office on his chest
  thorne: { woman: false, chain: true, look: { tunic: 0x1f2a46, hood: 0x8a2230, head: 'bare', chin: 'short', beard: 0xcdc7bb, hair: 0xbab4a8, brow: 0x9a948a, skin: 0xd8a888, pads: false, palm: false, cape: true, sleeves: 'long', belt: 0x1a1410 } },
  // The library's three tutors (school/tutors.js), each at a table of their own in the Tutors' Room of the
  // Quiet Rooms (library.js): graduate students of the Graduate College, plainer than the professors — no
  // cap, no hood thrown over the shoulders, a working gown, and something of their own
  // Ines Duarte (physics): a slate-blue gown, her black hair bare and in one long plait down her back
  ines: { woman: true, look: { gown: 0x3c5568, smock: 0xeee6d2, linen: 0xe6dcc4, hair: 0x1b1410, skin: 0xc4926a, apron: false, purse: false, plait: 'back', headdress: 'maiden', tie: 0xd7a83f, slim: true, belt: 0x2a1f18 } },
  // Theo Lindqvist (a thesis on old letters): a plain brown gown, no hood, his own fair hair, clean-shaven,
  // round spectacles for the faded ink
  theo: { woman: false, spectacles: true, look: { tunic: 0x5a4632, hood: 0x5a4632, head: 'bare', chin: 'none', hair: 0xc8a36a, brow: 0xa8844e, skin: 0xe8c4a0, pads: false, palm: false, cape: false, sleeves: 'long', belt: 0x2a1f18 } },
  // Hana Mensah (the law program): a deep green gown, two plaits forward over her shoulders, and the
  // little green book of her notes in her hand
  hana: { woman: true, book: true, look: { gown: 0x2f5240, smock: 0xf0e8d4, linen: 0xece2cc, hair: 0x120c08, skin: 0x6e4630, apron: false, purse: false, plait: 'two', headdress: 'maiden', tie: 0xd7a83f, slim: true, belt: 0x3a2a1e } },
};

// Small things a scholar wears that the figures do not: built in the joint's own
// frame, folded to one mesh in the figure's cloth, so skinFigure() takes them in
// with the rest and they ride the joint they hang from.
function wear(rig, joint, build) {
  const g = new THREE.Group();
  build(g);
  bake(g);
  g.traverse((o) => {
    if (o.isMesh) o.material = rig.cloth;
  });
  joint.add(g);
}
const GOLD_WIRE = 0xc9a14a;
// spectacles: two round rims before his eyes, a bridge, and the sides back to his ears (a man's head, man.js)
function spectacles(g) {
  for (const s of [-1, 1]) {
    g.add(mesh(new THREE.TorusGeometry(0.031, 0.006, 3, 10), GOLD_WIRE, { x: s * 0.057, y: 0.163, z: 0.158, shadow: false }));
    g.add(mesh(new THREE.BoxGeometry(0.006, 0.006, 0.17), GOLD_WIRE, { x: s * 0.118, y: 0.168, z: 0.078, ry: -s * 0.39, shadow: false }));
  }
  g.add(mesh(new THREE.BoxGeometry(0.032, 0.006, 0.006), GOLD_WIRE, { y: 0.17, z: 0.16, shadow: false }));
}
// a ring of keys at his right hip, on the belt (the hips' own frame, man.js)
function keyRing(g) {
  g.add(mesh(new THREE.TorusGeometry(0.032, 0.006, 3, 10), 0xb08a3a, { x: -0.12, y: 0.06, z: 0.1, ry: 0.5, shadow: false }));
  for (let i = 0; i < 3; i++) {
    const a = -0.35 + i * 0.35;
    g.add(mesh(new THREE.BoxGeometry(0.01, 0.075, 0.006), i === 1 ? 0x8a8580 : 0xb08a3a, { x: -0.12 + Math.sin(a) * 0.03, y: 0.0, z: 0.11, rz: a * 0.6, shadow: false }));
    g.add(mesh(new THREE.BoxGeometry(0.022, 0.012, 0.006), i === 1 ? 0x8a8580 : 0xb08a3a, { x: -0.115 + Math.sin(a) * 0.04, y: -0.035, z: 0.11, shadow: false }));
  }
}

// a quill tucked behind her right ear, its feather rising behind her head (a woman's head, figure.js; her right is -x)
function quillBehindEar(g) {
  g.add(mesh(new THREE.BoxGeometry(0.01, 0.01, 0.3), 0xe8e0cc, { x: -0.166, y: 0.2, z: -0.02, rx: 0.95, shadow: false }));
  g.add(mesh(new THREE.BoxGeometry(0.006, 0.055, 0.19), 0xf6f1e4, { x: -0.168, y: 0.262, z: -0.065, rx: 0.95, shadow: false }));
}
// a little book in her left hand (the forearm's own frame, figure.js: the hand at -forearm)
function bookInHand(g) {
  g.add(mesh(new THREE.BoxGeometry(0.035, 0.15, 0.115), 0x2f5a3a, { y: -0.235, z: 0.045, shadow: false }));
  g.add(mesh(new THREE.BoxGeometry(0.03, 0.14, 0.105), 0xf1e8d2, { x: 0.004, y: -0.235, z: 0.05, shadow: false }));
  g.add(mesh(new THREE.BoxGeometry(0.037, 0.018, 0.117), 0xc9a14a, { y: -0.185, z: 0.045, shadow: false }));
}
// a chain of office: gold links over his shoulders and down his chest to a round medal (the chest's own frame, man.js)
function chainOfOffice(g) {
  for (let i = 0; i <= 10; i++) {
    const t = -1 + i / 5;
    g.add(mesh(new THREE.BoxGeometry(0.03, 0.022, 0.014), 0xd7a83f, { x: 0.13 * t, y: 0.205 + 0.15 * t * t, z: 0.142 + 0.05 * t * t, rz: -t * 0.9, shadow: false }));
  }
  g.add(mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.012, 10), 0xd7a83f, { y: 0.175, z: 0.142, rx: Math.PI / 2, shadow: false }));
  g.add(mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.014, 8), 0x8a2230, { y: 0.175, z: 0.149, rx: Math.PI / 2, shadow: false }));
}

export function createScholar({ scene, kind, x, y, z, facing = 0, seed = 1 }) {
  const { woman, look, spectacles: specs = false, keys = false, quill = false, book = false, chain = false } = LOOKS[kind];
  const rig = woman ? buildWoman(look) : buildMan(look);
  const anim = woman ? createWomanAnimator(rig, { seed: seed * 131 + 7 }) : createManAnimator(rig, { seed: seed * 131 + 7 });
  if (specs && !woman) wear(rig, rig.head, spectacles);
  if (keys && !woman) wear(rig, rig.body, keyRing);
  if (quill && woman) wear(rig, rig.head, quillBehindEar);
  if (book && woman) wear(rig, rig.arms[1].fore, bookInHand);
  if (chain && !woman) wear(rig, rig.chest, chainOfOffice);
  rig.group.updateMatrixWorld(true);
  skinFigure(rig.group, rig.cloth);
  rig.group.position.set(x, y, z);
  rig.group.rotation.y = facing;
  rig.group.name = kind;
  scene.add(rig.group);
  anim.reset?.({});

  let want = facing; // where they are turning to
  const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));
  const s = {
    group: rig.group,
    kind,
    x,
    y,
    z,
    facing,
    turnTo(px, pz) {
      want = Math.atan2(px - x, pz - z);
    },
    turnBack() {
      want = facing;
    },
    nod: () => anim.nod?.(),
    update(dt, { gaze = null, speak = false } = {}) {
      // turn on the spot, a little at a time: the animator steps the feet round
      const d = wrap(want - rig.group.rotation.y);
      rig.group.rotation.y += Math.sign(d) * Math.min(Math.abs(d), dt * 2.2);
      anim.update(dt, { gaze, speak });
    },
  };
  return s;
}
