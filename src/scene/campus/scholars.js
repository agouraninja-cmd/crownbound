import * as THREE from 'three';
import { mesh, bake } from '../meshUtils.js';
import { buildWoman, createWomanAnimator } from '../../folk/figure.js';
import { buildMan, createManAnimator } from '../../folk/man.js';
import { skinFigure } from '../../folk/skin.js';

// The people of Highstrand who stand in one place and talk: the counselor at
// the gate, the four professors of the Hall of Computer Science, each at the
// front of their own classroom, and the librarian behind his counter in the
// Library under the Falls (library.js). They are the village's own figures
// (figure.js, man.js) in academic dress: scholars' gowns in deep colours, the
// men in a scholar's felt cap and a hood of the university's teal or gold.
//
//   createScholar({ scene, look, woman, x, y, z, facing, seed }) → scholar
//   scholar.update(dt, { gaze, speak })   gaze: a point in the world to look at, or null
//   scholar.turnTo(x, z)                  turn (eased) to face a point; turnBack() to the way they were set
//   scholar.group, .x, .y, .z, .facing

export const LOOKS = {
  counselor: { woman: true, look: { gown: 0xc9774f, smock: 0xf2ead6, linen: 0x2f7f7a, hair: 0x2e1c12, skin: 0xc58d63, apron: false, purse: false, plait: true, headdress: 'kerchief', tie: 0xd7a83f } },
  wren: { woman: true, look: { gown: 0x2b4a66, smock: 0xece4cf, linen: 0xd7a83f, hair: 0x7a4a26, skin: 0xe0b48c, apron: false, purse: true, plait: true, headdress: 'kerchief', belt: 0x3a2a1e } },
  hale: { woman: false, look: { tunic: 0x3a4258, hood: 0x2f7f7a, head: 'cap', chin: 'short', beard: 0x5a4a3a, hair: 0x4a3a2a, skin: 0xc99670, pads: false, palm: false, cape: true, sleeves: 'long', belt: 0x2a1f18 } },
  calder: { woman: true, look: { gown: 0x5a2f4a, smock: 0xf0e8d4, linen: 0xe8dcc0, hair: 0x1f1610, skin: 0xa8734f, apron: false, purse: false, plait: false, headdress: 'kerchief', belt: 0x2a1f18 } },
  okafor: { woman: false, look: { tunic: 0x2f4a3e, hood: 0xd7a83f, head: 'cap', chin: 'short', beard: 0x231812, hair: 0x1a120c, skin: 0x7a4e32, pads: false, palm: false, cape: true, sleeves: 'long', belt: 0x2a1f18 } },
  // the librarian: an old scholar in a wine-dark gown and a gold hood, his own grey hair and a long
  // grey beard, spectacles on his nose and the library's keys on a ring at his belt
  librarian: { woman: false, spectacles: true, keys: true, look: { tunic: 0x6a2a32, hood: 0xd7a83f, head: 'bare', chin: 'long', beard: 0xc4beb2, hair: 0xb2aa9c, brow: 0x9a9286, skin: 0xd6a582, pads: false, palm: false, cape: true, sleeves: 'long', belt: 0x2a1f18 } },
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

export function createScholar({ scene, kind, x, y, z, facing = 0, seed = 1 }) {
  const { woman, look, spectacles: specs = false, keys = false } = LOOKS[kind];
  const rig = woman ? buildWoman(look) : buildMan(look);
  const anim = woman ? createWomanAnimator(rig, { seed: seed * 131 + 7 }) : createManAnimator(rig, { seed: seed * 131 + 7 });
  if (specs && !woman) wear(rig, rig.head, spectacles);
  if (keys && !woman) wear(rig, rig.body, keyRing);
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
