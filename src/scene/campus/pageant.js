import * as THREE from 'three';
import { mesh, makeRng, bakeDeep } from '../meshUtils.js';
import { lookFor, personSeed } from '../peaks/people.js';
import { buildWoman, createWomanAnimator } from '../../folk/figure.js';
import { buildMan, createManAnimator } from '../../folk/man.js';
import { skinFigure } from '../../folk/skin.js';
import { lantern, flowerPot } from './stone.js';

// The colors on the stage floor, the rivals' outfits and their spell lights
// match. Each has their own stance, hair and tournament dress.
const DRESS = {
  Nell: { gown: 0xb83c22, headdress: 'maiden', plait: 'back', fillet: 0xffb45d, belt: 0xe69533 },
  Otis: { tunic: 0x68459b, head: 'hood', hood: 0x362c59, cape: true },
  Moss: { tunic: 0x4a853b, head: 'bare', chin: 'none', skin: 0xb97a55, hair: 0x4d2c23 },
  Fern: { gown: 0x2a806a, headdress: 'maiden', chaplet: true, plait: 'two', skin: 0xb97a55, hair: 0x4d2c23 },
  Juno: { gown: 0x4d2751, headdress: 'barbette', linen: 0xefce77, sleeves: 'long', net: 0xffd264 },
};

export function rivalAt(parent, origin, { name, woman, color }) {
  const { look, size } = lookFor(name, { woman, role: 'athlete', colors: { primary: color, accent: 0xeec34e } });
  const rig = (woman ? buildWoman : buildMan)({ ...look, ...DRESS[name] });
  skinFigure(rig.group, rig.cloth, { shadow: false });
  const { group } = rig;
  group.position.set(origin.x, origin.y, origin.z - 1.8);
  group.rotation.y = 0.22;
  group.scale.setScalar(size);
  parent.add(group);
  // Drive both hand targets through the villager animators' two-bone solve.
  let cast = 0;
  let time = 0;
  const hands = {
    k: 1,
    pose: { has: [true, true], quick: true, lean: 0, twist: 0, crouch: 0 },
    place() {}, reset() {},
    step(dt, turn) {
      time += dt;
      const pulse = (center, span) => Math.max(0, 1 - Math.abs((turn?.t ?? -10) - center) / span);
      const recoil = turn?.hit ? pulse(0.52, 0.18) : 0;
      cast = turn?.incoming ? pulse(0.78, 0.23) : 0;
      this.pose.crouch = 0.12 + recoil * 0.34;
      this.pose.twist = 0.18 - 0.47 * cast;
      this.pose.lean = 0.04 + 0.14 * cast - 0.18 * recoil;
    },
    target(i, hips, out) {
      const dy = 0.032 * Math.sin(time * 2.2 + i);
      if (i === 1) return out.set(0.18 - 0.1 * cast, 0.93 + dy - hips.y + 0.13 * cast, 0.28 + 0.27 * cast);
      return out.set(-0.17, 0.82 + dy - hips.y + cast * 0.15, 0.22 - cast * 0.12);
    },
  };
  const anim = (woman ? createWomanAnimator : createManAnimator)(rig, { seed: personSeed(name) % 9000, chores: hands });
  anim.reset();
  return {
    setHidden(hide) { group.visible = !hide; },
    nod: anim.nod,
    update(dt, options) { anim.update(dt, options); },
  };
}

// The university's golden sun rises over the Grimfells. Its rays are the
// five paths. This temporary set comes down even if the event is cut short.
export function pageantSet(parent, origin) {
  const set = new THREE.Group();
  const rng = makeRng(1208);
  const gilt = 0xf4c35d;
  set.position.copy(origin);
  parent.add(set);
  const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
  const cloth = 0x153046;
  set.add(mesh(box(0.12, 4, 2.05), cloth, { x: -4.2, y: 2.67 }));
  for (const s of [-1, 1]) {
    set.add(mesh(box(0.05, 4, 0.04), gilt, { x: -4.12, y: 2.67, z: 0.96 * s }));
    for (const i of [0, 1]) {
      set.add(mesh(box(0.05, 0.06, 1.02), i ? 0x71cfbe : 0xfaf2ce, { x: -4.09, y: 1.3 - 0.2 * i, z: 0.375 * s, rx: -0.62 * s }));
      set.add(mesh(box(0.04, 0.04, 1.04), gilt, { x: -4.1, y: 0.73 + 0.09 * i, z: 0.51 * s }));
    }
    for (const z of [3.65, 5.6]) {
      set.add(mesh(box(0.32, 5.6, 0.32), 0x4d291a, { x: -3.8, y: 2.8, z: s * z }));
      for (const y of [0.7, 0.83, 2.78, 2.9]) set.add(mesh(box(0.35, 0.06, 0.35), gilt, { x: -3.8, y, z: s * z }));
      for (const j of [0, 1, 2]) {
        const offset = z + j * 0.45 - 0.45;
        lantern(set, { x: -3.35, y: 2.2 - (j % 2) * 0.58, z: s * offset, chain: 2 });
        flowerPot(set, { x: -3.2 + j * 0.23, y: 0, z: s * offset, r: j === 1 ? 0.37 : 0.25, bloom: j ? 0xed5d59 : 0xffefc5, rng });
      }
    }
  }
  set.add(mesh(new THREE.CircleGeometry(0.38, 24), gilt, { x: -4.06, y: 2.28, ry: Math.PI / 2 }));
  for (let i = -2; i <= 2; i++) {
    const a = i * Math.PI / 4;
    set.add(mesh(box(0.04, 0.29, 0.06), gilt, { x: -4.06, y: 2.28 + Math.cos(a) * 0.62, z: Math.sin(a) * 0.62, rx: a }));
  }
  bakeDeep(set, { smallBelow: 10 });
  set.visible = false;
  return set;
}
