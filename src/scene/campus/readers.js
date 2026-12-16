import * as THREE from 'three';
import { buildWoman, createWomanAnimator } from '../../folk/figure.js';
import { buildMan, createManAnimator } from '../../folk/man.js';
import { skinFigure } from '../../folk/skin.js';
import { LOOKS } from './scholars.js';
import { smoothstep } from '../meshUtils.js';

// The same seated rigs as the villagers, with the book's spine in the
// chair's frame. Fingers follow the free edge of the turning leaf.
const LOOK = [
  ['ines', 0x446667, 0xc69265, 0x261916], ['theo', 0x713445, 0x875238, 0x211517],
  ['hana', 0x37485e, 0xefba98, 0x903928], ['theo', 0x566339, 0xe6b990, 0xb58a4f],
  ['ines', 0x9b5340, 0x6a412f, 0x151214], ['theo', 0x534278, 0xb9754f, 0x422719],
];
const LEAF = new THREE.BoxGeometry(0.18, 0.003, 0.265).translate(-0.09, 0, 0);
const PAPER = new THREE.MeshLambertMaterial({ color: 0xf6e9d1 });

export function createReaders() {
  const students = [];
  function sit(parent, x, y, z, facing) {
    const i = students.length;
    const [kind, cloth, skin, hair] = LOOK[i % LOOK.length];
    const { woman, look } = LOOKS[kind];
    const rig = (woman ? buildWoman : buildMan)({
      ...look, gown: cloth, tunic: cloth, hood: cloth, skin, hair, brow: hair,
      head: i % 4 === 1 ? 'cap' : 'bare', tie: 0xe5b35a,
    });
    skinFigure(rig.group, rig.cloth, { shadow: false });
    const frame = new THREE.Group();
    frame.name = 'library-reader-' + i;
    frame.position.set(x, y, z);
    frame.rotation.y = facing;
    const leaf = new THREE.Mesh(LEAF, PAPER);
    leaf.position.set(0, 0.69, 0.5);
    frame.add(rig.group, leaf);
    parent.add(frame);
    const gaze = new THREE.Vector3();
    let clock = i * 2.74;
    let turn = 0;
    const chores = {
      k: 1, pose: { has: [true, true], lean: 0.2, crouch: 0, twist: 0 },
      reset() {}, place() {},
      step(dt) {
        clock += dt;
        const phase = (clock / (8 + i % 4)) % 1;
        const a = Math.PI * smoothstep(phase, 0.74, 0.86);
        leaf.rotation.z = -a;
        turn = (1 - Math.cos(a)) * (1 - smoothstep(phase, 0.86, 0.96));
        this.pose.lean = 0.19 + 0.03 * Math.sin(clock);
        gaze.set(0.1 * Math.sin(clock * 3), 0.7, 0.5).applyAxisAngle(UP, facing).add(frame.position);
      },
      target(hand, hips, v) {
        if (hand) return v.set(0.18, 0.716 - hips.y, 0.38);
        return v.set(-0.13 + 0.13 * turn, 0.72 - hips.y - 0.13 * Math.sin(leaf.rotation.z), 0.41);
      },
    };
    const anim = (woman ? createWomanAnimator : createManAnimator)(rig, { seatHeight: 0.335, seed: i * 103 + 53, chores });
    rig.group.position.z = anim.seatBack;
    anim.reset({ seat: 1 });
    students.push({ frame, anim, intent: { seat: 1, gaze } });
  }
  function update(dt, pos) {
    for (const { frame, anim, intent } of students) {
      const p = frame.position;
      frame.visible = !pos || (Math.abs((pos.y ?? p.y) - p.y) < 5.5 && Math.hypot(p.x - pos.x, p.z - pos.z) < 24);
      if (frame.visible) anim.update(dt, intent);
    }
  }
  return { sit, update };
}

const UP = new THREE.Vector3(0, 1, 0);
