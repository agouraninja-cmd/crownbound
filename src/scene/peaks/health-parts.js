import * as THREE from 'three';
import { mesh, tone } from '../meshUtils.js';
import * as CAT from '../../school/catalogue.js';
import { glowing, halo } from './kit.js';
import * as PR from './props.js';

// HEARTSEASE's rooms: what stands in each classroom of the Health Campus (health.js places the halls; this file
// furnishes them). Every room is furnished in its ROOM FRAME (hallkit.js): u from the board wall (0) to the far
// wall (W: 9, or 13 large), v from the front wall (0, the door at u ≈ W − 1.9) to the back wall (10, windows).
// The lab third is u > 6.6; stations 1 and 2 stand against the far wall at v 4.6 and 7.3, their stands a pace
// in front (u W − 1.95); the exhibits stand along the back wall. A clear way is kept from the door down
// u ≈ W − 1.95 to every stand.
//
//   furnishRoom(R, rng)   the room's lab (by R.lab) or its ordinary furnishing (by R.id), and its people
//
// The catalogue's people of each room (ROOMS[id].people) are stood here, not by the kit (the halls are raised
// with people: false), so that a patient can lie in his bed, a volunteer walk on the treadmill and a patient
// actor lie back in the dental chair. Each keeps the catalogue's name, title and lines.

const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
const cyl = (rt, rb, h, seg = 8) => new THREE.CylinderGeometry(rt, rb, h, seg);
const ball = (r, w = 8, h = 6) => new THREE.SphereGeometry(r, w, h);
const hoop = (r, tube, seg = 12, sides = 4) => new THREE.TorusGeometry(r, tube, sides, seg);
const HALF = Math.PI / 2;

// the rooms' colours
export const WHITE = 0xf4f2ea;
export const STEEL = 0xb9c2c4;
export const CHROME = 0xd8dde0;
export const IRON = 0x4a4e52;
export const BRASS = 0xc9a14a;
export const SCRUB = 0x5fa596; // the theatre's green
export const DRAPE = 0x4f8fb0; // a sterile drape's blue
export const LINEN = 0xeef0ea;
export const BONE = 0xe8e0cc;
export const MUSCLE = 0xb04a3c;
export const TENDON = 0xe2d4ba;
export const LEAF = 0x2e8b57;
export const PAPER = 0xf2ecdc;
export const INK = 0x3a3a3a;
export const VINYL = 0x3f7f78; // a treatment table's padding
const GLOW_TRACE = 0x7cf0a0;
const GLOW_SCREEN = 0x9fe8d8;
const GLOW_AMBER = 0xffc05a;
const GLOW_RED = 0xff6a5a;
const GLOW_WHITE = 0xfff6dc;

// what the theatre's people wear: green scrubs and a cap
export const SCRUBS = { tunic: SCRUB, hood: SCRUB, head: 'hood', cape: false, apron: null, hose: tone(SCRUB, 0.85), belt: tone(SCRUB, 0.8), coif: SCRUB, gown: SCRUB, smock: SCRUB, linen: SCRUB, headdress: 'veil', tie: tone(SCRUB, 0.8) };
// a nurse's or a technician's white coat over green
export const WHITES = { tunic: WHITE, cape: false, apron: null, hose: tone(SCRUB, 0.8), belt: 0xd8d8d0, gown: WHITE, smock: WHITE, linen: WHITE };

export const add = (g, geo, color, o = {}) => {
  g.add(mesh(geo, color, o));
  return g;
};
export const lit = (g, geo, color, o = {}) => {
  g.add(glowing(geo, color, o));
  return g;
};

// ======================================================================================
// the room-frame helpers (tech.js's, the same names)
// ======================================================================================

// a station's plain table taken away; the apparatus stood in its place, against the far wall, facing the room
function atStation(R, i, group, { h = 1.4, hu = 0.42, hv = 0.77, turn = 'board' } = {}) {
  const st = R.station(i).clear();
  R.add(group, st.table.u, st.table.v, 0, turn);
  R.solid(st.table.u, st.table.v, { hu, hv }, h);
  return st;
}
// something on the demonstration table (station 0: its top 0.9 up)
function onDemo(R, group) {
  const st = R.station(0);
  R.add(group, st.table.u, st.table.v, st.table.top ?? 0.9, 'board');
}
// something against the back wall (v ≈ 9.3), facing the room
function atBack(R, u, group, { h = 2.2, hu = 0.5, hv = 0.38, v = 9.3 } = {}) {
  R.add(group, u, v, 0, 'front');
  R.solid(u, v, { hu, hv }, h);
}
// an exhibit's plain case taken away and the room's own piece stood in its place (its spot is kept)
function showcase(R, i, group, { h = 1.9, hu = 0.5, hv = 0.38 } = {}) {
  if (!R.exhibits[i]) return null;
  const e = R.exhibit(i).clear();
  R.add(group, e.u, e.v, 0, 'front');
  R.solid(e.u, e.v, { hu, hv }, h);
  return e;
}
// a bench top, 0.8 deep × 1.5 long, at h, with its cupboard under: the base most apparatus stands on
function benchTop(g, { h = 0.88, w = 1.5, d = 0.8, color = 0xdad6c8, top = 0xeeece4 } = {}) {
  add(g, box(w, 0.06, d), top, { y: h });
  add(g, box(w - 0.06, h - 0.06, d - 0.1), color, { y: (h - 0.06) / 2, z: -0.02 });
  return h + 0.03;
}
// a plinth of white stone with something on it (an exhibit's own model)
function plinth(model, { h = 0.95, w = 0.6 } = {}) {
  const g = new THREE.Group();
  add(g, box(w + 0.12, 0.08, w + 0.06), 0xd3cfc0, { y: 0.04 });
  add(g, box(w, h - 0.15, w - 0.06), 0xfbfaf4, { y: (h - 0.15) / 2 + 0.08 });
  add(g, box(w + 0.1, 0.07, w + 0.04), 0xd3cfc0, { y: h - 0.035 });
  model.position.y = h;
  g.add(model);
  return g;
}
// a framed board on two feet, its picture drawn by `paint(g, y0)` (the face is 0.94 square, its middle at 1.3)
function board(paint, { w = 1.06, frame = 0x624a2e } = {}) {
  const g = new THREE.Group();
  for (const x of [-w / 2 + 0.03, w / 2 - 0.03]) {
    add(g, box(0.08, 1.85, 0.08), frame, { x, y: 0.92 });
    add(g, box(0.1, 0.06, 0.5), frame, { x, y: 0.03 });
  }
  add(g, box(w, 1.06, 0.06), frame, { y: 1.3 });
  add(g, box(w - 0.12, 0.94, 0.02), PAPER, { y: 1.3, z: 0.035, shadow: false });
  paint(g, 1.3, w - 0.12);
  return g;
}
// lines of writing on a face (z the face's front)
function writing(g, { x = 0, y, z, n = 4, w = 0.6, gap = 0.08, color = 0x5a4a3a, rng = null }) {
  for (let k = 0; k < n; k++) {
    const len = w * (rng ? 0.55 + rng() * 0.45 : k % 2 ? 0.75 : 1);
    add(g, box(len, 0.022, 0.006), color, { x: x - (w - len) / 2, y: y - k * gap, z, shadow: false });
  }
}
// a slate on a stand, lit: a screen (w × h), its foot at y
function screenOn(g, { w = 0.5, h = 0.34, x = 0, y = 0, z = 0, tilt = 0.1, color = GLOW_SCREEN, ry = 0 } = {}) {
  add(g, box(0.06, 0.12, 0.1), IRON, { x, y: y + 0.06, z: z - 0.03, ry });
  add(g, box(w + 0.05, h + 0.05, 0.04), 0x22262a, { x, y: y + 0.12 + h / 2, z, rx: -tilt, ry });
  lit(g, box(w, h, 0.01), tone(color, 0.45), { x: x + Math.sin(ry) * 0.022, y: y + 0.12 + h / 2, z: z + Math.cos(ry) * 0.022, rx: -tilt, ry });
}
// a heart trace across a screen's face: the P, the tall QRS spike, the T (x0 its left end, len its width)
function heartTrace(g, { x0, y, z, len = 0.4, amp = 0.08, color = GLOW_TRACE, beats = 2 }) {
  const shape = [[0, 0], [0.12, 0], [0.16, 0.15], [0.2, 0], [0.3, 0], [0.33, -0.2], [0.37, 1], [0.41, -0.35], [0.45, 0], [0.6, 0], [0.68, 0.3], [0.76, 0], [1, 0]];
  const pts = [];
  for (let b = 0; b < beats; b++) for (const [t, a] of shape) pts.push([x0 + ((b + t) / beats) * len, y + a * amp]);
  for (let k = 1; k < pts.length; k++) {
    const [ax, ay] = pts[k - 1];
    const [bx, by] = pts[k];
    const l = Math.hypot(bx - ax, by - ay);
    if (l < 1e-4) continue;
    lit(g, box(l + 0.004, 0.008, 0.005), color, { x: (ax + bx) / 2, y: (ay + by) / 2, z, rz: Math.atan2(by - ay, bx - ax) });
  }
}
// a stool (a seat for someone working at a bench)
function stool(h = 0.62) {
  const g = new THREE.Group();
  add(g, cyl(0.19, 0.19, 0.06, 10), VINYL, { y: h - 0.03 });
  add(g, cyl(0.03, 0.03, h - 0.06, 6), CHROME, { y: (h - 0.06) / 2 });
  add(g, cyl(0.22, 0.24, 0.04, 10), IRON, { y: 0.02 });
  return g;
}
// an IV pole: a stand on five feet, a hook, a bag of fluid and its line
function ivPole() {
  const g = new THREE.Group();
  add(g, cyl(0.015, 0.015, 1.9, 5), CHROME, { y: 0.95 });
  for (let k = 0; k < 5; k++) add(g, box(0.26, 0.025, 0.03), CHROME, { x: Math.cos((k / 5) * Math.PI * 2) * 0.13, y: 0.04, z: Math.sin((k / 5) * Math.PI * 2) * 0.13, ry: -(k / 5) * Math.PI * 2 });
  add(g, box(0.24, 0.015, 0.015), CHROME, { y: 1.86 });
  add(g, box(0.13, 0.22, 0.04), 0xe6f2f0, { x: 0.1, y: 1.68 });
  add(g, box(0.006, 0.7, 0.006), 0xd8ece8, { x: 0.1, y: 1.22, shadow: false });
  return g;
}
// a patient monitor on a pole: its heart trace and its numbers
function monitor() {
  const g = new THREE.Group();
  add(g, cyl(0.02, 0.02, 1.35, 5), CHROME, { y: 0.68 });
  add(g, cyl(0.2, 0.22, 0.05, 8), IRON, { y: 0.025 });
  add(g, box(0.42, 0.3, 0.1), 0x2a2e32, { y: 1.5 });
  lit(g, box(0.36, 0.24, 0.01), 0x10241e, { y: 1.5, z: 0.051 });
  heartTrace(g, { x0: -0.17, y: 1.56, z: 0.058, len: 0.24, amp: 0.05 });
  lit(g, box(0.06, 0.04, 0.005), GLOW_TRACE, { x: 0.13, y: 1.57, z: 0.058 });
  lit(g, box(0.06, 0.04, 0.005), 0x8ac8ff, { x: 0.13, y: 1.5, z: 0.058 });
  lit(g, box(0.3, 0.008, 0.005), GLOW_AMBER, { x: -0.03, y: 1.43, z: 0.058 });
  return g;
}

// ======================================================================================
// the bodies, the bones and the models
// ======================================================================================

// A simulation mannequin lying on its back (head at -z, about its own middle), its skin a pale even tan
export function mannequin(g, { y = 0, skin = 0xd9b99a, gown = 0xcfe3e8 } = {}) {
  add(g, ball(0.11, 8, 6), skin, { y: y + 0.1, z: -0.76 });
  add(g, box(0.36, 0.16, 0.56), gown, { y: y + 0.08, z: -0.36 });
  for (const s of [-1, 1]) add(g, box(0.08, 0.08, 0.5), skin, { x: s * 0.23, y: y + 0.06, z: -0.28 });
  return g;
}
// a hospital bed: a white frame, raised rails, a wheeled foot; the blanket in the leaf's green (sleeper: raised over a body)
function hospitalBed({ sleeper = false, rails = true } = {}) {
  const b = PR.bed({ w: 0.95, len: 2.0, h: 0.62, sleeper, color: 0x9fd0b8, wood: 0xe8e8e2 });
  if (rails) for (const s of [-1, 1]) add(b, box(0.03, 0.18, 0.8), CHROME, { x: s * 0.5, y: 0.8, z: -0.35, shadow: false });
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) add(b, cyl(0.05, 0.05, 0.04, 6), IRON, { x: sx * 0.42, y: 0.05, z: sz * 0.92, rz: HALF });
  return b;
}
// a skull (a lump of bone with its eyes and jaw)
function skull(g, { x = 0, y = 0, z = 0, s = 1 } = {}) {
  const m = mesh(new THREE.IcosahedronGeometry(0.1 * s, 1), BONE, { x, y: y + 0.1 * s, z });
  m.scale.set(0.86, 1, 1.08);
  g.add(m);
  for (const e of [-1, 1]) add(g, ball(0.024 * s, 5, 4), 0x2a2420, { x: x + e * 0.035 * s, y: y + 0.1 * s, z: z + 0.085 * s, shadow: false });
  add(g, box(0.1 * s, 0.05 * s, 0.08 * s), tone(BONE, 0.94), { x, y: y + 0.025 * s, z: z + 0.04 * s });
}
// a long bone laid on a table (a femur: two knobs and a shaft)
function longBone(g, { x = 0, y = 0, z = 0, len = 0.42, ry = 0 } = {}) {
  const dx = Math.cos(ry) * len * 0.5;
  const dz = -Math.sin(ry) * len * 0.5;
  add(g, cyl(0.018, 0.022, len, 6), BONE, { x, y: y + 0.03, z, rz: HALF, ry });
  add(g, ball(0.035, 6, 4), BONE, { x: x - dx, y: y + 0.035, z: z - dz });
  add(g, ball(0.04, 6, 4), BONE, { x: x + dx, y: y + 0.035, z: z + dz });
}
// The heart, big as a melon on its stand: four chambers in red and blue, the aorta's arch, the great veins.
function heartModel(s = 1) {
  const g = new THREE.Group();
  add(g, cyl(0.03, 0.08, 0.2, 8), 0x8a6a44, { y: 0.1 });
  const y = 0.42 * s;
  const lv = mesh(ball(0.2 * s, 8, 5), 0xb83a34, { x: 0.05 * s, y, z: 0 });
  lv.scale.set(0.9, 1.15, 0.9);
  g.add(lv);
  const rv = mesh(ball(0.16 * s, 8, 5), 0x8a4a6a, { x: -0.1 * s, y: y + 0.02 * s, z: 0.05 * s });
  rv.scale.set(0.9, 1.1, 0.8);
  g.add(rv);
  add(g, ball(0.1 * s, 6, 4), 0xc8504a, { x: 0.1 * s, y: y + 0.2 * s, z: -0.05 * s }); // the left atrium
  add(g, ball(0.1 * s, 6, 4), 0x5a6ab0, { x: -0.13 * s, y: y + 0.2 * s, z: -0.02 * s }); // the right atrium
  add(g, hoop(0.1 * s, 0.035 * s, 8, 4), 0xd0504a, { x: 0.02 * s, y: y + 0.32 * s, rx: 0, ry: HALF, rz: 0 }); // the aortic arch
  add(g, cyl(0.035 * s, 0.035 * s, 0.22 * s, 6), 0x4a5aa8, { x: -0.16 * s, y: y + 0.32 * s }); // the vena cava
  add(g, cyl(0.03 * s, 0.03 * s, 0.18 * s, 6), 0x4a5aa8, { x: -0.03 * s, y: y + 0.3 * s, z: 0.06 * s, rz: 0.7 }); // the pulmonary trunk
  for (let k = 0; k < 3; k++) add(g, box(0.008, 0.2 * s, 0.008), 0xe0c040, { x: (k - 1) * 0.06 * s, y, z: 0.17 * s, rz: 0.3 - k * 0.3, shadow: false }); // the coronary vessels
  return g;
}
// A torso with its organs set in: the lungs, the heart between, the liver, the stomach, the coils of the gut.
function torsoModel() {
  const g = new THREE.Group();
  add(g, box(0.2, 0.06, 0.14), 0x8a6a44, { y: 0.03 });
  const shell = mesh(new THREE.CylinderGeometry(0.17, 0.14, 0.62, 10, 1, true, -HALF * 1.2, Math.PI * 1.2 + HALF * 1.2 - 0.2), 0xd9b99a, { y: 0.4, ry: Math.PI });
  g.add(shell);
  add(g, box(0.28, 0.6, 0.06), 0xc8a888, { y: 0.4, z: -0.1 }); // the back
  for (const s of [-1, 1]) {
    const lung = mesh(ball(0.08, 8, 6), 0xe0a0a8, { x: s * 0.075, y: 0.54, z: 0.02 });
    lung.scale.set(0.8, 1.5, 0.8);
    g.add(lung);
  }
  add(g, ball(0.045, 8, 6), 0xb83a34, { x: 0.01, y: 0.5, z: 0.07 });
  const liver = mesh(ball(0.08, 8, 6), 0x7a3a2a, { x: -0.06, y: 0.35, z: 0.04 });
  liver.scale.set(1.3, 0.6, 0.8);
  g.add(liver);
  add(g, ball(0.05, 8, 6), 0xd8a070, { x: 0.07, y: 0.34, z: 0.05 }); // the stomach
  for (let k = 0; k < 3; k++) add(g, hoop(0.05, 0.02, 10, 5), 0xe0a888, { x: (k - 1) * 0.04, y: 0.2 + k * 0.03, z: 0.05, rx: HALF + 0.3 });
  return g;
}
// A brain on a stand, its two halves
function brainModel() {
  const g = new THREE.Group();
  add(g, cyl(0.03, 0.06, 0.12, 6), 0x8a6a44, { y: 0.06 });
  for (const s of [-1, 1]) {
    const h = mesh(new THREE.IcosahedronGeometry(0.09, 1), 0xe8b0b0, { x: s * 0.048, y: 0.22 });
    h.scale.set(0.55, 0.75, 1.0);
    g.add(h);
  }
  add(g, ball(0.045, 6, 4), 0xd89898, { y: 0.17, z: -0.07 }); // the cerebellum
  return g;
}
// The muscle figure: a man without his skin, the muscles in red and the tendons pale, standing on a round foot.
function muscleFigure() {
  const g = new THREE.Group();
  add(g, cyl(0.26, 0.3, 0.06, 8), 0x8a6a44, { y: 0.03 });
  const part = (geo, color, o) => add(g, geo, color, o);
  part(ball(0.1, 8, 6), MUSCLE, { y: 1.65 });
  part(cyl(0.05, 0.06, 0.12, 6), MUSCLE, { y: 1.52 });
  const chest = mesh(box(0.36, 0.34, 0.2), MUSCLE, { y: 1.3 });
  g.add(chest);
  for (const s of [-1, 1]) part(box(0.14, 0.1, 0.04), tone(MUSCLE, 0.85), { x: s * 0.09, y: 1.32, z: 0.1 }); // the chest muscles
  for (let k = 0; k < 3; k++) for (const s of [-1, 1]) part(box(0.07, 0.07, 0.03), tone(MUSCLE, 0.92), { x: s * 0.045, y: 1.14 - k * 0.08, z: 0.09 }); // the belly's blocks
  part(box(0.3, 0.3, 0.17), MUSCLE, { y: 1.05 });
  part(box(0.32, 0.14, 0.2), tone(MUSCLE, 0.95), { y: 0.86 });
  for (const s of [-1, 1]) {
    part(ball(0.07, 6, 4), tone(MUSCLE, 1.05), { x: s * 0.22, y: 1.44 }); // the shoulders
    part(cyl(0.05, 0.04, 0.3, 6), MUSCLE, { x: s * 0.25, y: 1.25 });
    part(cyl(0.04, 0.03, 0.28, 6), MUSCLE, { x: s * 0.27, y: 0.95 });
    part(cyl(0.015, 0.015, 0.06, 4), TENDON, { x: s * 0.27, y: 0.79 });
    part(cyl(0.08, 0.055, 0.42, 6), MUSCLE, { x: s * 0.09, y: 0.58 });
    part(cyl(0.02, 0.02, 0.06, 4), TENDON, { x: s * 0.09, y: 0.35 }); // the knee's tendon
    part(cyl(0.055, 0.035, 0.36, 6), MUSCLE, { x: s * 0.09, y: 0.15 + 0.0 });
    part(box(0.07, 0.04, 0.16), TENDON, { x: s * 0.09, y: 0.08, z: 0.04 });
  }
  return g;
}
// The double helix: two brass rails twisting round each other, the rungs between them in four colours.
function helixModel({ h = 1.6, r = 0.2, turns = 2.2, rungs = 22 } = {}) {
  const g = new THREE.Group();
  add(g, cyl(0.22, 0.26, 0.06, 10), 0xd3cfc0, { y: 0.03 });
  add(g, cyl(0.015, 0.015, h, 5), CHROME, { y: h / 2 + 0.06 });
  const pair = [[0xd04a3a, 0x3a7ad0], [0xe0c040, 0x3aa05a]];
  for (let k = 0; k < rungs; k++) {
    const t = k / (rungs - 1);
    const a = t * turns * Math.PI * 2;
    const y = 0.12 + t * (h - 0.1);
    const [c1, c2] = pair[k % 2];
    for (const [s, c] of [[1, c1], [-1, c2]]) {
      add(g, box(0.06, 0.06, 0.06), BRASS, { x: Math.cos(a) * r * s, y, z: Math.sin(a) * r * s, ry: -a });
      add(g, box(r * 0.95, 0.025, 0.025), c, { x: (Math.cos(a) * r * s) / 2, y, z: (Math.sin(a) * r * s) / 2, ry: -a });
    }
  }
  return g;
}
// A model knee: the femur's end, the metal cap of the implant, the plastic spacer, the tibia's tray and shaft.
function kneeModel() {
  const g = new THREE.Group();
  add(g, cyl(0.06, 0.08, 0.06, 8), 0x8a6a44, { y: 0.03 });
  add(g, cyl(0.035, 0.04, 0.3, 8), BONE, { y: 0.66 });
  add(g, box(0.16, 0.08, 0.12), CHROME, { y: 0.48 }); // the femoral component
  add(g, box(0.16, 0.03, 0.12), 0xf6f6f0, { y: 0.425 }); // the polyethylene insert
  add(g, box(0.17, 0.02, 0.13), CHROME, { y: 0.4 }); // the tibial tray
  add(g, cyl(0.035, 0.03, 0.3, 8), BONE, { y: 0.24 });
  add(g, cyl(0.012, 0.012, 0.1, 5), CHROME, { y: 0.34 }); // the stem
  return g;
}
// A typodont: a model jaw, two horseshoes of white teeth in pink gums, hinged open.
function typodont() {
  const g = new THREE.Group();
  for (const [y, tilt] of [[0.05, 0], [0.17, -0.5]]) {
    const jaw = new THREE.Group();
    jaw.position.y = y;
    jaw.rotation.x = tilt;
    add(jaw, hoop(0.1, 0.035, 12, 5).rotateX(HALF), 0xe89aa0, { z: 0.02 });
    for (let k = 0; k < 14; k++) {
      const a = Math.PI * (0.08 + (k / 13) * 0.84);
      add(jaw, box(0.025, 0.035, 0.03), 0xfaf6ea, { x: Math.cos(a) * 0.1, y: tilt ? -0.03 : 0.03, z: 0.02 + Math.sin(a) * 0.1, ry: -a + HALF, shadow: false });
    }
    g.add(jaw);
  }
  add(g, box(0.04, 0.16, 0.04), CHROME, { y: 0.1, z: -0.1 });
  return g;
}

// ======================================================================================
// THE LABS
// ======================================================================================

// --- the Skeleton Room: anatomy ---
function anatomy(R, rng) {
  // the demonstration table: a tray of bones, a skull, a brain on its stand
  const demo = new THREE.Group();
  add(demo, box(0.5, 0.02, 0.9), 0x8a8478, { y: 0.01 });
  skull(demo, { z: -0.3 });
  longBone(demo, { x: 0.05, z: 0.08, ry: 0.1 });
  longBone(demo, { x: -0.1, z: 0.25, len: 0.32, ry: -0.2 });
  for (let k = 0; k < 6; k++) add(demo, box(0.03, 0.03, 0.04), BONE, { x: 0.12 + (k % 3) * 0.05, y: 0.02, z: 0.3 + Math.floor(k / 3) * 0.05, shadow: false });
  const br = brainModel();
  br.position.set(0, 0, 0.55);
  demo.add(br);
  onDemo(R, demo);
  // station 1: the skeleton on its stand
  const st1 = R.station(1).clear();
  R.put(PR.skeleton({ h: 1.75 }), st1.table.u, st1.table.v, { turn: 'board' });
  // station 2: the organ models, laid out on a white bench
  const organs = new THREE.Group();
  const top = benchTop(organs);
  const torso = torsoModel();
  torso.position.set(0, top, -0.05);
  organs.add(torso);
  const heart = heartModel(0.5);
  heart.position.set(0.0, top, 0.45);
  organs.add(heart);
  for (const s of [-1, 1]) {
    const k = mesh(ball(0.05, 8, 6), 0x8a3a3a, { x: 0.22, y: top + 0.05, z: -0.48 + s * 0.08 });
    k.scale.set(0.7, 1, 0.5);
    organs.add(k); // a pair of kidneys
  }
  const bb = brainModel();
  bb.position.set(0, top, -0.5);
  organs.add(bb);
  atStation(R, 2, organs, { h: 1.6 });
  // the three exhibits, made real: a skeleton in its case, the great heart, the muscle figure
  showcase(R, 0, (() => {
    const g = new THREE.Group();
    add(g, box(0.9, 0.12, 0.6), 0x624a2e, { y: 0.06 });
    const sk = PR.skeleton({ h: 1.7 });
    sk.position.y = 0.12;
    g.add(sk);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) add(g, box(0.04, 2.0, 0.04), BRASS, { x: sx * 0.43, y: 1.12, z: sz * 0.28, shadow: false });
    add(g, box(0.9, 0.04, 0.6), 0x624a2e, { y: 2.12 });
    add(g, box(0.84, 1.95, 0.01), 0xd8ecea, { y: 1.12, z: 0.29, shadow: false });
    return g;
  })(), { h: 2.2, hu: 0.48, hv: 0.34 });
  showcase(R, 1, plinth(heartModel(1.0)), { h: 1.7, hu: 0.4, hv: 0.36 });
  showcase(R, 2, muscleFigure(), { h: 1.8, hu: 0.32, hv: 0.3 });
  // a cabinet of bones and specimen jars in the corner by the board, a bucket of plaster bones by the window
  atBack(R, R.W - 0.75, PR.shelf({ w: 0.8, h: 1.9, with: 'jars', rng }), { hu: 0.42, hv: 0.22, v: 9.55 });
  cast(R, rng, { Odalys: { seat: 0.5, stool: true, chore: 'tend' } });
}

// --- the Nursing Ward: four beds, the medication cart, the sink ---
function nursing(R, rng) {
  const W = R.W;
  // the demonstration table: a blood-pressure cuff, a stethoscope, a tray of dressings
  const demo = new THREE.Group();
  add(demo, box(0.16, 0.1, 0.12), 0x3a4a5a, { x: -0.1, y: 0.05, z: -0.35 });
  lit(demo, box(0.1, 0.05, 0.005), GLOW_TRACE, { x: -0.1, y: 0.07, z: -0.288 });
  add(demo, hoop(0.08, 0.012, 10, 4), 0x2a2a2a, { y: 0.012, z: 0.05, rx: HALF });
  add(demo, cyl(0.025, 0.025, 0.02, 8), CHROME, { x: 0.09, y: 0.02, z: 0.05 });
  add(demo, box(0.3, 0.02, 0.22), CHROME, { y: 0.01, z: 0.4 });
  for (let k = 0; k < 4; k++) add(demo, box(0.08, 0.015, 0.06), 0xf8f8f4, { x: -0.08 + (k % 2) * 0.12, y: 0.03, z: 0.35 + Math.floor(k / 2) * 0.09, shadow: false });
  onDemo(R, demo);
  // station 1: the patient bed — Mr. Alder lies in it, the monitor at his head, a drip on its pole
  const st1 = R.station(1).clear();
  const bedU = W - 0.9;
  R.put(hospitalBed({ sleeper: true }), bedU, st1.table.v, { turn: 'front' });
  R.add(monitor(), W - 0.35, st1.table.v - 1.3, 0, 'board');
  R.solid(W - 0.35, st1.table.v - 1.3, 0.24, 1.7);
  R.add(ivPole(), W - 0.3, st1.table.v + 1.15, 0, 'board');
  R.solid(W - 0.3, st1.table.v + 1.15, 0.18, 1.9);
  // station 2: the medication cart — drawers in rows, a slate of the orders, the sharps box, a cup of pills
  const cart = new THREE.Group();
  add(cart, box(0.62, 0.9, 0.5), 0xe8ecec, { y: 0.5 });
  for (let r = 0; r < 4; r++) for (let c = 0; c < 2; c++) add(cart, box(0.27, 0.17, 0.01), [0x9fd0b8, 0xf2e8b0, 0xb8d0e8, 0xf0c0b0][r], { x: -0.145 + c * 0.29, y: 0.18 + r * 0.2, z: 0.255, shadow: false });
  add(cart, box(0.66, 0.04, 0.54), 0xc8d0d0, { y: 0.97 });
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) add(cart, cyl(0.04, 0.04, 0.04, 6), IRON, { x: sx * 0.26, y: 0.03, z: sz * 0.2, rz: HALF });
  add(cart, box(0.12, 0.16, 0.1), 0xd84a3a, { x: 0.22, y: 1.07, z: -0.12 }); // the sharps box
  screenOn(cart, { w: 0.3, h: 0.2, x: -0.12, y: 0.99, z: -0.12 });
  for (let k = 0; k < 3; k++) add(cart, cyl(0.025, 0.02, 0.04, 6), 0xf8f8f4, { x: 0.06 + k * 0.05, y: 1.01, z: 0.12 });
  atStation(R, 2, cart, { h: 1.3, hu: 0.32, hv: 0.36 });
  // two more beds against the back wall and one in the bay, each with its mannequin — the third exhibit is a bed
  const backBed = (u) => {
    const b = hospitalBed({ sleeper: true });
    mannequin(b, { y: 0.64 });
    R.put(b, u, 8.3, { turn: 'front' });
    R.add(ivPole(), u - 0.75, 9.3, 0, 'front');
    R.solid(u - 0.75, 9.3, 0.18, 1.9);
  };
  if (R.exhibits[2]) R.exhibit(2).clear();
  backBed(R.exhibits[2]?.u ?? 7.8);
  backBed(W - 3.0);
  const bay = hospitalBed({ sleeper: true });
  mannequin(bay, { y: 0.64 });
  R.put(bay, W - 4.0, 2.75, { turn: 'back' });
  // the curtains on their rails, drawn back between the beds
  for (const u of [W - 2.25, (R.exhibits[2]?.u ?? 7.8) + 0.62]) {
    const c = new THREE.Group();
    add(c, box(0.02, 0.02, 2.1), CHROME, { y: 3.2 });
    for (let k = 0; k < 4; k++) add(c, box(0.05, 2.3, 0.22), k % 2 ? 0xbfe0d0 : 0xa8d0c0, { x: (k % 2) * 0.03, y: 1.95, z: 0.85 - k * 0.2, ry: k % 2 ? 0.4 : -0.4, shadow: false });
    R.add(c, u, 8.3, 0, 'front');
  }
  // the hand-washing sink on the far wall, by the door: a basin, its tap, the soap and the towels
  const sink = new THREE.Group();
  add(sink, box(0.6, 0.18, 0.45), WHITE, { y: 0.9 });
  add(sink, box(0.5, 0.04, 0.35), 0xcfe8ec, { y: 0.97, shadow: false });
  add(sink, cyl(0.02, 0.02, 0.22, 5), CHROME, { y: 1.1, z: -0.16 });
  add(sink, box(0.03, 0.03, 0.12), CHROME, { y: 1.2, z: -0.1 });
  add(sink, box(0.1, 0.16, 0.06), 0x9fd0b8, { x: 0.38, y: 1.35, z: -0.18 });
  add(sink, box(0.26, 0.3, 0.1), WHITE, { x: -0.42, y: 1.4, z: -0.18 });
  add(sink, box(0.08, 0.8, 0.08), WHITE, { y: 0.4, z: -0.12 });
  R.add(sink, W - 0.5, 2.15, 0, 'board');
  R.solid(W - 0.5, 2.15, { hu: 0.25, hv: 0.34 }, 1.3);
  cast(R, rng, {
    'Mr. Alder': { u: bedU, v: st1.table.v, lie: 0.62, to: 'front', role: 'patient' },
    Caleb: { u: W - 0.95, v: 6.45, look: WHITES },
  });
}

// --- the Operating Room: the table under its lamp, the instrument tray, the scrub sink ---
function operating(R, rng) {
  const W = R.W;
  // the demonstration table: a wrapped sterile pack, its indicator tape striped
  const demo = new THREE.Group();
  add(demo, box(0.4, 0.14, 0.32), DRAPE, { y: 0.07, z: -0.2 });
  for (const z of [-0.28, -0.12]) add(demo, box(0.42, 0.02, 0.03), 0xf0f0e8, { y: 0.14, z, shadow: false });
  for (let k = 0; k < 5; k++) add(demo, box(0.012, 0.01, 0.16 + (k % 2) * 0.04), CHROME, { x: -0.12 + k * 0.06, y: 0.01, z: 0.3, shadow: false });
  onDemo(R, demo);
  // the operating table in the bay, under the great lamp; a mannequin draped on it; the anaesthesia cart at its head
  const tu = W - 4.0;
  const tv = 5.6;
  const table = new THREE.Group();
  add(table, box(0.62, 0.08, 2.0), 0x3a4048, { y: 0.92 });
  add(table, box(0.66, 0.05, 2.04), DRAPE, { y: 0.98, shadow: false });
  add(table, box(0.3, 0.75, 0.5), 0x8a9298, { y: 0.47 });
  add(table, box(0.7, 0.08, 0.9), 0x5a6068, { y: 0.04 });
  mannequin(table, { y: 1.0, gown: DRAPE });
  add(table, box(0.7, 0.04, 1.1), 0x6fa8c8, { y: 1.12, z: 0.35 }); // the drape over him
  R.add(table, tu, tv, 0, 'far');
  R.solid(tu, tv, { hu: 1.02, hv: 0.36 }, 1.3);
  // the lamp: two great dishes on jointed arms from the ceiling, their faces bright
  const lamp = new THREE.Group();
  add(lamp, cyl(0.06, 0.06, 0.5, 6), CHROME, { y: 3.35 });
  for (const [dx, dz] of [[0.35, 0.1], [-0.35, -0.15]]) {
    add(lamp, box(0.04, 0.04, Math.hypot(dx, dz) + 0.2), CHROME, { x: dx / 2, y: 3.05, z: dz / 2, ry: Math.atan2(dx, dz) });
    add(lamp, cyl(0.28, 0.34, 0.12, 12), 0xe8ecec, { x: dx, y: 2.55, z: dz });
    lit(lamp, cyl(0.26, 0.26, 0.01, 12), GLOW_WHITE, { x: dx, y: 2.485, z: dz });
  }
  lamp.add(halo(GLOW_WHITE, 2.4, { y: 2.2, opacity: 0.35 }));
  R.add(lamp, tu, tv, 0, 'board');
  // the anaesthesia cart at the table's head (toward the board wall), its gauges and its bag
  const gas = new THREE.Group();
  add(gas, box(0.6, 1.1, 0.5), 0xd8dcd8, { y: 0.6 });
  screenOn(gas, { w: 0.34, h: 0.24, y: 1.15, z: -0.1, color: GLOW_TRACE });
  heartTrace(gas, { x0: -0.15, y: 1.39, z: -0.065, len: 0.28, amp: 0.05 });
  for (const [x, c] of [[-0.2, 0x3aa05a], [0, 0x3a7ad0], [0.2, 0xf4f2ea]]) add(gas, cyl(0.05, 0.05, 0.6, 6), c, { x, y: 0.45, z: -0.3 });
  add(gas, ball(0.09, 6, 4), 0x2a2a2a, { x: 0.33, y: 0.95, z: 0.2 });
  R.add(gas, tu - 1.55, tv, 0, 'far');
  R.solid(tu - 1.55, tv, { hu: 0.28, hv: 0.33 }, 1.6);
  // station 1: the instrument tray — a Mayo stand over a draped back table, the instruments laid in their rows
  const tray = new THREE.Group();
  const top = benchTop(tray, { color: 0x8a9298, top: DRAPE, h: 0.9 });
  const kinds = [[0.2, 0.012], [0.16, 0.02], [0.18, 0.025], [0.22, 0.015], [0.14, 0.03]];
  for (let r = 0; r < 4; r++) {
    for (let k = 0; k < 7; k++) {
      const [len, w] = kinds[(r + k) % kinds.length];
      add(tray, box(w, 0.012, len), CHROME, { x: -0.6 + k * 0.17, y: top + 0.008, z: -0.27 + r * 0.17, shadow: false });
      if ((r + k) % 3 === 0) add(tray, hoop(0.018, 0.005, 8, 3), CHROME, { x: -0.6 + k * 0.17, y: top + 0.012, z: -0.27 + r * 0.17 + len / 2 + 0.01, rx: HALF, shadow: false });
    }
  }
  add(tray, box(0.5, 0.03, 0.36), DRAPE, { x: 0.2, y: 1.25, z: 0.5 }); // the Mayo stand's tray, swung over
  add(tray, cyl(0.02, 0.02, 1.25, 5), CHROME, { x: 0.2, y: 0.62, z: 0.25 });
  for (let k = 0; k < 4; k++) add(tray, box(0.015, 0.01, 0.18), CHROME, { x: 0.05 + k * 0.1, y: 1.275, z: 0.5, shadow: false });
  atStation(R, 1, tray, { h: 1.35 });
  // station 2: the scrub sink — a long steel trough, three knee-worked taps, the brushes in their box
  const scrub = new THREE.Group();
  add(scrub, box(1.45, 0.85, 0.6), STEEL, { y: 0.43 });
  add(scrub, box(1.35, 0.18, 0.5), 0x9aa4a8, { y: 0.95 });
  add(scrub, box(1.25, 0.02, 0.44), 0xcfe8ec, { y: 1.045, shadow: false });
  for (const x of [-0.45, 0, 0.45]) {
    add(scrub, cyl(0.015, 0.015, 0.4, 5), CHROME, { x, y: 1.25, z: -0.2 });
    add(scrub, box(0.02, 0.02, 0.16), CHROME, { x, y: 1.44, z: -0.12 });
    add(scrub, box(0.12, 0.1, 0.06), CHROME, { x, y: 0.55, z: 0.31 });
  }
  add(scrub, box(0.4, 0.25, 0.2), 0xe8ecec, { y: 1.6, z: -0.22 }); // the brushes in their box
  add(scrub, box(0.5, 0.22, 0.12), 0x2a2e32, { y: 2.1, z: -0.25 }); // the scrub timer over it
  lit(scrub, box(0.34, 0.12, 0.01), GLOW_RED, { y: 2.1, z: -0.185 });
  atStation(R, 2, scrub, { h: 1.3, hu: 0.32 });
  // the sterile back wall: a warmer cabinet, the suture rack
  atBack(R, W - 1.3, (() => {
    const c = PR.cabinet({ w: 1.0, h: 1.8, color: 0xd8dcd8 });
    for (let k = 0; k < 3; k++) add(c, box(0.8, 0.01, 0.3), DRAPE, { y: 0.5 + k * 0.4, z: 0.25, shadow: false });
    return c;
  })(), { hu: 0.52, hv: 0.26, v: 9.5 });
  cast(R, rng, {});
  // the team at the table: the surgeon at its side, the scrub nurse across, both gowned in green
  R.person('worker', tu, tv - 0.95, { u: tu, v: tv }, { woman: false, chore: 'tend', look: SCRUBS, wear: ['spectacles'], id: `surgeon:${R.id}` });
  R.person('worker', tu + 0.5, tv + 0.9, { u: tu, v: tv }, { woman: true, chore: 'setdown', look: SCRUBS, id: `scrub:${R.id}` });
}

// --- the Rehabilitation Gym: the parallel bars, the treatment table, the balance board, the wall pulleys ---
function rehab(R, rng) {
  const W = R.W;
  const demo = new THREE.Group();
  // a goniometer, a reflex hammer and a coil of band
  add(demo, cyl(0.08, 0.08, 0.01, 12), 0xd8e0e0, { y: 0.01, z: -0.2 });
  add(demo, box(0.3, 0.012, 0.03), 0xd8e0e0, { x: 0.12, y: 0.015, z: -0.24, ry: 0.5 });
  add(demo, box(0.3, 0.012, 0.03), 0xd8e0e0, { x: 0.15, y: 0.02, z: -0.2 });
  add(demo, hoop(0.1, 0.02, 10, 4), 0xd8504a, { y: 0.02, z: 0.2, rx: HALF });
  add(demo, hoop(0.08, 0.02, 10, 4), 0x4a9a5a, { y: 0.04, z: 0.22, rx: HALF });
  add(demo, box(0.02, 0.02, 0.2), 0x2a2a2a, { x: -0.1, y: 0.01, z: 0.45 });
  onDemo(R, demo);
  // station 1: the parallel bars, along the far wall; Walt walks between them
  const st1 = R.station(1).clear();
  const bu = W - 0.95;
  const bars = new THREE.Group();
  add(bars, box(1.1, 0.04, 3.0), 0x5a7a9a, { y: 0.02 });
  for (const x of [-0.42, 0.42]) {
    add(bars, cyl(0.025, 0.025, 2.8, 6), 0xc8a060, { x, y: 0.95, rx: HALF });
    for (const z of [-1.3, 0, 1.3]) add(bars, cyl(0.03, 0.035, 0.95, 6), CHROME, { x, y: 0.48, z });
  }
  R.add(bars, bu, 4.1, 0, 'front');
  R.solid(bu, 4.1, { hu: 0.52, hv: 1.45 }, 1.3);
  // station 2: the treatment table — a padded plinth, a pillow, a towel
  const tt = new THREE.Group();
  add(tt, box(0.7, 0.12, 1.9), VINYL, { y: 0.66 });
  add(tt, box(0.6, 0.6, 1.7), 0xc8c0b0, { y: 0.3 });
  add(tt, box(0.4, 0.1, 0.3), 0xeeeeea, { y: 0.77, z: -0.7 });
  add(tt, box(0.5, 0.02, 0.4), 0x9fd0b8, { y: 0.73, z: 0.4, shadow: false });
  atStation(R, 2, tt, { h: 0.9, hu: 0.38, hv: 0.97, turn: 'front' });
  // the wall pulleys on the back wall: two weight stacks, their ropes and handles
  const pull = new THREE.Group();
  for (const x of [-0.4, 0.4]) {
    add(pull, box(0.08, 2.1, 0.08), IRON, { x, y: 1.05, z: -0.1 });
    for (let k = 0; k < 5; k++) add(pull, box(0.2, 0.06, 0.12), k < 3 ? 0x3a3a3a : 0x5a5a5a, { x: x * 1.4, y: 0.12 + k * 0.08, z: -0.05 });
    add(pull, ball(0.05, 6, 4), CHROME, { x, y: 2.0, z: 0 });
    add(pull, box(0.008, 1.1, 0.008), 0xd8c8a0, { x, y: 1.45, z: 0.05, shadow: false });
    add(pull, box(0.14, 0.03, 0.03), 0x2a2a2a, { x, y: 0.88, z: 0.05 });
  }
  atBack(R, W - 1.7, pull, { hu: 0.65, hv: 0.2, v: 9.5 });
  // the training steps: two stairs and a landing with handrails, by the bars
  const steps = new THREE.Group();
  for (let k = 0; k < 3; k++) add(steps, box(0.8, 0.15 * (k + 1), 0.32), 0xb89a6a, { y: 0.075 * (k + 1), z: -0.48 + k * 0.32 });
  for (const x of [-0.42, 0.42]) {
    add(steps, cyl(0.02, 0.02, 1.2, 5), CHROME, { x, y: 0.88, z: 0, rx: 0.4 });
    for (const z of [-0.55, 0.45]) add(steps, cyl(0.02, 0.02, 0.9 + (z > 0 ? 0.3 : 0), 5), CHROME, { x, y: (0.9 + (z > 0 ? 0.3 : 0)) / 2, z });
  }
  R.add(steps, W - 4.2, 2.3, 0, 'board');
  R.solid(W - 4.2, 2.3, { hu: 0.55, hv: 0.5 }, 1.2);
  // therapy balls and a mat in the bay; a rack of light dumbbells
  const mat = new THREE.Group();
  add(mat, box(1.0, 0.05, 1.9), 0x4f8a6a, { y: 0.025 });
  add(mat, ball(0.32, 10, 8), 0x9fd0b8, { x: 0.9, y: 0.32, z: -0.5 });
  add(mat, ball(0.26, 10, 8), 0xe0c060, { x: 0.95, y: 0.26, z: 0.25 });
  R.add(mat, W - 3.9, 6.9, 0, 'board');
  R.solid(W - 3.4, 7.8, 0.35, 0.7);
  R.solid(W - 4.15, 7.85, 0.3, 0.6);
  // the balance board and the goniometer, made real on the back wall's plinths
  showcase(R, 2, (() => {
    const g = new THREE.Group();
    add(g, cyl(0.25, 0.25, 0.04, 14), 0xc8a060, { y: 0.1 });
    add(g, ball(0.09, 8, 4), 0x3a3a3a, { y: 0.06 });
    add(g, box(0.7, 0.04, 0.5), 0x4f8a6a, { y: 0.01 });
    return g;
  })(), { h: 0.4, hu: 0.35, hv: 0.28 });
  showcase(R, 1, board((g, y, w) => {
    // a goniometer drawn large: its circle, its two arms at an angle, the degrees round it
    add(g, cyl(0.2, 0.2, 0.01, 18), 0xd8e0e0, { y, z: 0.05, rx: HALF });
    add(g, box(0.42, 0.04, 0.01), 0x3a7a9a, { x: 0.2, y, z: 0.06 });
    add(g, box(0.42, 0.04, 0.01), 0x3a7a9a, { x: 0.15, y: y + 0.13, z: 0.06, rz: 0.6 });
    for (let k = 0; k < 12; k++) add(g, box(0.004, 0.03, 0.004), INK, { x: Math.cos((k / 12) * Math.PI) * 0.18, y: y + Math.sin((k / 12) * Math.PI) * 0.18, z: 0.062, rz: (k / 12) * Math.PI - HALF, shadow: false });
    writing(g, { x: 0, y: y - 0.3, z: 0.05, n: 2, w: w * 0.7 });
  }), { h: 1.9 });
  cast(R, rng, {
    Walt: { u: bu, v: 3.55, to: { u: bu, v: 6 }, role: 'patient', chore: null },
    Priya: { u: bu - 0.05, v: 5.95, to: { u: bu, v: 3.5 }, chore: 'oversee' },
  });
}

// --- the Dental Clinic: two reclining chairs and their lamps, the tray of instruments ---
function dentalChair() {
  const g = new THREE.Group();
  add(g, cyl(0.25, 0.3, 0.08, 10), 0xd8dcd8, { y: 0.04 });
  add(g, cyl(0.1, 0.12, 0.45, 8), 0xd8dcd8, { y: 0.3 });
  add(g, box(0.62, 0.12, 1.1), VINYL, { y: 0.56, z: 0.15 }); // the seat and legs, almost flat
  add(g, box(0.6, 0.12, 0.8), VINYL, { y: 0.66, z: -0.75, rx: -0.22 }); // the back, a little raised
  add(g, box(0.3, 0.1, 0.22), tone(VINYL, 0.85), { y: 0.82, z: -1.22, rx: -0.3 });
  for (const s of [-1, 1]) add(g, box(0.08, 0.06, 0.45), 0xd8dcd8, { x: s * 0.36, y: 0.72, z: -0.2 });
  // the light on its arm, swung over the mouth (its post on the chair's -x side, with the delivery arm's)
  add(g, cyl(0.03, 0.03, 1.7, 6), 0xe8ecec, { x: -0.5, y: 0.85, z: -0.6 });
  add(g, box(0.04, 0.04, 0.6), 0xe8ecec, { x: -0.3, y: 1.7, z: -0.85, ry: -0.6 });
  add(g, box(0.3, 0.1, 0.18), 0xe8ecec, { x: -0.05, y: 1.62, z: -1.05 });
  lit(g, box(0.24, 0.01, 0.12), GLOW_WHITE, { x: -0.05, y: 1.565, z: -1.05 });
  // the delivery arm: the handpieces in their holsters
  add(g, box(0.4, 0.04, 0.28), 0xe8ecec, { x: -0.55, y: 0.95, z: -0.1 });
  for (let k = 0; k < 4; k++) add(g, cyl(0.012, 0.012, 0.18, 5), k % 2 ? CHROME : 0x3a3a3a, { x: -0.7 + k * 0.1, y: 1.05, z: -0.1, rx: 0.4 });
  add(g, cyl(0.03, 0.03, 0.9, 6), 0xe8ecec, { x: -0.55, y: 0.48, z: -0.1 });
  return g;
}
function dental(R, rng) {
  const W = R.W;
  const demo = new THREE.Group();
  const ty = typodont();
  ty.position.set(0, 0, -0.2);
  demo.add(ty);
  for (let k = 0; k < 4; k++) add(demo, cyl(0.005, 0.005, 0.16, 4), CHROME, { x: -0.06 + k * 0.04, y: 0.01, z: 0.25, rx: HALF, shadow: false });
  add(demo, box(0.08, 0.05, 0.05), 0x5aa0d0, { x: 0.1, y: 0.025, z: 0.45 }); // a fluoride varnish
  onDemo(R, demo);
  // station 1: the dental chair, along the far wall, Marcus lying back in it
  const st1 = R.station(1).clear();
  const cu = W - 1.05;
  R.add(dentalChair(), cu, st1.table.v, 0, 'front');
  R.solid(cu, st1.table.v, { hu: 0.4, hv: 0.95 }, 1.2);
  R.solid(cu + 0.5, st1.table.v + 0.35, 0.2, 1.8); // the lamp's and the delivery arm's posts
  // station 2: the instrument tray — a cart with its sealed pouches, the tray laid in order
  const tray = new THREE.Group();
  const top = benchTop(tray, { h: 0.86, color: 0xd8dcd8, top: 0xeeeeea });
  add(tray, box(0.5, 0.02, 0.34), 0x9fd0e0, { y: top + 0.01, z: 0.1 });
  for (let k = 0; k < 6; k++) add(tray, box(0.012, 0.012, 0.26), CHROME, { x: -0.18 + k * 0.07, y: top + 0.03, z: 0.1, shadow: false });
  for (let k = 0; k < 5; k++) add(tray, box(0.22, 0.01, 0.12), 0xf4f0e0, { x: -0.45, y: top + 0.01 + k * 0.012, z: -0.2, ry: (k - 2) * 0.05, shadow: false });
  add(tray, box(0.36, 0.3, 0.3), 0xd8dcd8, { x: 0.45, y: top + 0.15, z: -0.15 }); // the autoclave
  lit(tray, box(0.08, 0.04, 0.005), GLOW_TRACE, { x: 0.45, y: top + 0.22, z: 0.005 });
  atStation(R, 2, tray, { h: 1.2 });
  // the second chair in the bay, an empty one, its lamp turned away; the hygienist's stool beside it
  R.add(dentalChair(), W - 3.7, 7.35, 0, 'board');
  R.solid(W - 3.7, 7.35, { hu: 0.95, hv: 0.45 }, 1.2);
  R.solid(W - 3.5, 6.85, 0.22, 1.8);
  R.add(stool(0.55), W - 3.0, 6.55, 0, 'board');
  R.solid(W - 3.0, 6.55, 0.22, 0.6);
  // the exhibits made real: the typodont on its plinth; the probe drawn large; the fluoride poster
  showcase(R, 0, plinth(typodont(), { h: 1.0 }), { h: 1.3, hu: 0.4, hv: 0.36 });
  showcase(R, 1, board((g, y, w) => {
    // a probe across the face, its millimetre bands, and a tooth with its gum pocket
    add(g, box(0.62, 0.02, 0.01), CHROME, { x: -0.05, y: y + 0.25, z: 0.05 });
    for (let k = 0; k < 6; k++) add(g, box(0.03, 0.025, 0.012), k % 2 ? INK : CHROME, { x: 0.12 + k * 0.035, y: y + 0.25, z: 0.052, shadow: false });
    add(g, box(0.2, 0.28, 0.012), 0xfaf6ea, { x: -0.1, y: y - 0.05, z: 0.05 });
    add(g, box(0.36, 0.1, 0.012), 0xe89aa0, { x: -0.1, y: y - 0.17, z: 0.052 });
    writing(g, { y: y - 0.32, z: 0.05, n: 2, w: w * 0.7 });
  }));
  showcase(R, 2, plinth((() => {
    const g = new THREE.Group();
    add(g, box(0.5, 0.36, 0.03), 0x5aa0d0, { y: 0.18 });
    add(g, box(0.16, 0.22, 0.01), 0xfaf6ea, { x: -0.1, y: 0.2, z: 0.02 });
    add(g, box(0.18, 0.02, 0.01), 0xfaf6ea, { x: 0.12, y: 0.26, z: 0.02 });
    add(g, box(0.14, 0.02, 0.01), 0xfaf6ea, { x: 0.12, y: 0.2, z: 0.02 });
    return g;
  })(), { h: 0.8 }), { h: 1.3, hu: 0.4, hv: 0.36 });
  cast(R, rng, {
    Marcus: { u: cu, v: st1.table.v + 0.15, lie: 0.66, to: 'front', role: 'patient', solid: false },
    Linh: { chore: 'setdown', look: WHITES },
  });
}

// --- the Pre-Med Lab: microscopes, the centrifuge, the double helix ---
function microscope(g, x, z, y) {
  add(g, box(0.16, 0.03, 0.2), 0x2a2e32, { x, y: y + 0.015, z });
  add(g, box(0.05, 0.3, 0.05), 0x2a2e32, { x, y: y + 0.17, z: z - 0.07, rx: 0.15 });
  add(g, box(0.12, 0.02, 0.12), 0x3a3e42, { x, y: y + 0.12, z: z + 0.01 });
  add(g, cyl(0.025, 0.02, 0.16, 6), 0xe8ecec, { x, y: y + 0.27, z: z + 0.02, rx: -0.5 });
  add(g, cyl(0.015, 0.015, 0.06, 5), 0x2a2e32, { x, y: y + 0.17, z: z + 0.03 });
  add(g, box(0.05, 0.005, 0.02), 0xd8ecea, { x, y: y + 0.135, z: z + 0.01, shadow: false });
}
function biochem(R, rng) {
  const W = R.W;
  const demo = new THREE.Group();
  for (let k = 0; k < 8; k++) add(demo, cyl(0.012, 0.012, 0.12, 5), [0xd04a3a, 0xe0c040, 0x3a7ad0, 0x9fd0b8][k % 4], { x: -0.15 + (k % 4) * 0.1, y: 0.1, z: -0.3 + Math.floor(k / 4) * 0.08 });
  add(demo, box(0.45, 0.06, 0.18), 0xe8ecec, { y: 0.03, z: -0.26 }); // the rack
  add(demo, box(0.03, 0.2, 0.03), 0xe8ecec, { x: 0.05, y: 0.1, z: 0.2 }); // a pipette
  add(demo, box(0.025, 0.05, 0.025), 0x3a7ad0, { x: 0.05, y: 0.22, z: 0.2 });
  for (let k = 0; k < 3; k++) add(demo, cyl(0.04, 0.04, 0.006, 10), 0xf0e0b0, { x: -0.1 + k * 0.1, y: 0.003, z: 0.45, shadow: false }); // the petri dishes
  onDemo(R, demo);
  // station 1: the microscopes, three on a long bench; a slide box; a stool for each
  const bench = new THREE.Group();
  const top = benchTop(bench);
  for (const x of [-0.5, 0, 0.5]) microscope(bench, x, 0, top);
  add(bench, box(0.12, 0.05, 0.2), 0x3a6a8a, { x: 0.25, y: top + 0.025, z: 0.2 });
  atStation(R, 1, bench, { h: 1.3 });
  // station 2: the centrifuge — a round-lidded drum on its own cart, its dial lit
  const cf = new THREE.Group();
  const ctop = benchTop(cf, { h: 0.8 });
  add(cf, cyl(0.28, 0.3, 0.32, 14), 0xe8ecec, { y: ctop + 0.16 });
  add(cf, cyl(0.24, 0.24, 0.04, 14), 0x9aa4a8, { y: ctop + 0.34, rx: -0.12 });
  lit(cf, box(0.1, 0.05, 0.005), GLOW_TRACE, { y: ctop + 0.2, z: 0.3 });
  add(cf, box(0.3, 0.2, 0.26), 0x3a5a6a, { y: ctop + 0.1, z: -0.55 }); // a small fridge of samples
  add(cf, cyl(0.05, 0.05, 0.12, 6), 0x9fd0e0, { y: ctop + 0.06, z: 0.55 });
  atStation(R, 2, cf, { h: 1.3 });
  // the double helix, made real in its place on the back wall; the enzyme case keeps the kit's glass
  showcase(R, 0, helixModel({ rungs: 16 }), { h: 1.8, hu: 0.32, hv: 0.3 });
  // the fume hood against the back wall's far end
  const hood = new THREE.Group();
  add(hood, box(1.0, 0.85, 0.7), 0xd8dcd8, { y: 0.43 });
  add(hood, box(1.0, 1.1, 0.06), 0xd8dcd8, { y: 1.45, z: -0.32 });
  add(hood, box(0.06, 1.1, 0.7), 0xd8dcd8, { x: -0.47, y: 1.45 });
  add(hood, box(0.06, 1.1, 0.7), 0xd8dcd8, { x: 0.47, y: 1.45 });
  add(hood, box(1.0, 0.3, 0.7), 0xd8dcd8, { y: 2.15 });
  add(hood, box(0.88, 0.55, 0.02), 0xbfe0dc, { y: 1.55, z: 0.33, shadow: false });
  for (let k = 0; k < 3; k++) add(hood, cyl(0.04, 0.05, 0.16, 6), [0xd8a0d0, 0x9fd0b8, 0xf0e0a0][k], { x: -0.25 + k * 0.25, y: 0.94 });
  atBack(R, W - 1.25, hood, { hu: 0.52, hv: 0.37, v: 9.4 });
  cast(R, rng, { Tomasz: { chore: 'tend' }, Simone: { chore: 'tally' } });
  // a student on a stool at the demonstration table, counting colonies on the plates
  R.add(stool(0.5), 1.45, 2.65, 0, 'board');
  R.person('student', 1.45, 2.65, { u: 1.45, v: 1.55 }, { seat: 0.5, woman: true, chore: 'tend', id: `student:${R.id}:plates`, name: 'Ada', title: 'a student', lines: ['Red cells look like little dimpled discs. Mine keep drifting off the slide.', 'Tomasz says to focus with the fine knob, never the coarse one, once you are close.'] });
}

// --- the Compounding Room: shelves of jars, the brass balance, the mortars ---
function jarShelf(rng, { w = 1.4, h = 2.0, rows = 5 } = {}) {
  const g = new THREE.Group();
  // an open case: a back, two sides and a top (the jars stand inside it, in front of the back)
  add(g, box(w, h, 0.03), 0x5a4230, { y: h / 2, z: -0.2 });
  for (const sx of [-1, 1]) add(g, box(0.04, h, 0.36), 0x6a5038, { x: (sx * (w - 0.04)) / 2, y: h / 2, z: -0.03 });
  add(g, box(w, 0.04, 0.38), 0x6a5038, { y: h - 0.02, z: -0.03 });
  const salts = [0x4fa391, 0xc84a3a, 0xe0c040, 0x3a6ab0, 0xf2f1ea, 0x8a4ab0, 0xe08a3a, 0x7ac070];
  for (let r = 0; r < rows; r++) {
    const y = 0.12 + (r * (h - 0.2)) / rows;
    add(g, box(w - 0.06, 0.03, 0.34), 0x7a5a40, { y, z: -0.03 });
    const n = Math.floor((w - 0.1) / 0.17);
    for (let k = 0; k < n; k++) {
      const x = -w / 2 + 0.12 + k * 0.17;
      const c = salts[Math.floor(rng() * salts.length)];
      const jh = 0.16 + rng() * 0.1;
      add(g, cyl(0.06, 0.06, jh, 5), tone(c, 0.95), { x, y: y + 0.015 + jh / 2, z: 0.0 });
      add(g, box(0.1, 0.03, 0.1), 0x3a2a1c, { x, y: y + 0.03 + jh, z: 0.0 });
      if (k % 2 === 0) add(g, box(0.07, 0.05, 0.005), PAPER, { x, y: y + 0.02 + jh * 0.5, z: 0.061, shadow: false }); // the label
    }
  }
  return g;
}
function balance(g, { x = 0, y = 0, z = 0, s = 1 } = {}) {
  add(g, box(0.36 * s, 0.06 * s, 0.2 * s), 0x3a2a1c, { x, y: y + 0.03 * s, z });
  add(g, cyl(0.015 * s, 0.02 * s, 0.32 * s, 6), BRASS, { x, y: y + 0.22 * s, z });
  add(g, box(0.44 * s, 0.012 * s, 0.02 * s), BRASS, { x, y: y + 0.38 * s, z });
  for (const sx of [-1, 1]) {
    add(g, box(0.004, 0.14 * s, 0.004), BRASS, { x: x + sx * 0.2 * s, y: y + 0.31 * s, z, shadow: false });
    add(g, cyl(0.07 * s, 0.05 * s, 0.015 * s, 10), BRASS, { x: x + sx * 0.2 * s, y: y + 0.24 * s, z });
  }
  add(g, box(0.01 * s, 0.1 * s, 0.01 * s), BRASS, { x, y: y + 0.44 * s, z });
}
function mortar(g, { x = 0, y = 0, z = 0, s = 1, color = 0xf2f1ea } = {}) {
  add(g, cyl(0.08 * s, 0.05 * s, 0.08 * s, 10), color, { x, y: y + 0.04 * s, z });
  add(g, cyl(0.015 * s, 0.02 * s, 0.14 * s, 6), color, { x: x + 0.02 * s, y: y + 0.12 * s, z, rz: -0.4 });
}
function pharmacy(R, rng) {
  const W = R.W;
  const demo = new THREE.Group();
  mortar(demo, { z: -0.3 });
  for (let k = 0; k < 5; k++) add(demo, cyl(0.03, 0.03, 0.1, 6), [0xf2f1ea, 0xc84a3a, 0x4fa391][k % 3], { x: -0.12 + (k % 3) * 0.1, y: 0.05, z: 0.05 + Math.floor(k / 3) * 0.1 });
  add(demo, box(0.2, 0.01, 0.12), PAPER, { y: 0.005, z: 0.4, ry: 0.2, shadow: false }); // a prescription
  onDemo(R, demo);
  // station 1: the compounding bench — mortars, an ointment slab and its spatula, a graduated cylinder, a beaker
  const bench = new THREE.Group();
  const top = benchTop(bench, { color: 0x8a6a44, top: 0xe8e4d8 });
  mortar(bench, { x: 0.05, y: top, z: -0.45, s: 1.3 });
  mortar(bench, { x: -0.15, y: top, z: -0.2 });
  add(bench, box(0.3, 0.015, 0.3), 0xf8f8f4, { x: 0.05, y: top + 0.008, z: 0.15 }); // the ointment slab
  add(bench, box(0.02, 0.006, 0.2), CHROME, { x: 0.1, y: top + 0.02, z: 0.15, ry: 0.3, shadow: false });
  add(bench, cyl(0.03, 0.035, 0.3, 8), 0xd8ecea, { x: -0.2, y: top + 0.15, z: 0.5 }); // the graduated cylinder
  for (let k = 0; k < 6; k++) add(bench, box(0.02, 0.003, 0.003), INK, { x: -0.17, y: top + 0.05 + k * 0.04, z: 0.5, shadow: false });
  add(bench, cyl(0.06, 0.05, 0.12, 8), 0xd8ecea, { x: 0.1, y: top + 0.06, z: 0.55 });
  add(bench, cyl(0.055, 0.045, 0.06, 8), 0xf0e0b0, { x: 0.1, y: top + 0.03, z: 0.55 });
  atStation(R, 1, bench, { h: 1.3 });
  // station 2: the jars and the scales — the brass prescription balance before a tall shelf of jars
  const sc = new THREE.Group();
  const stop = benchTop(sc, { h: 0.9, color: 0x8a6a44, top: 0x5a4430 });
  balance(sc, { y: stop, z: 0.1, s: 1.2 });
  add(sc, box(0.22, 0.08, 0.14), 0x3a2a1c, { x: 0, y: stop + 0.04, z: -0.45 }); // the box of weights
  for (let k = 0; k < 5; k++) add(sc, cyl(0.012 + k * 0.004, 0.012 + k * 0.004, 0.03, 6), BRASS, { x: -0.07 + k * 0.035, y: stop + 0.095, z: -0.45 });
  const tall = jarShelf(rng, { w: 1.4, h: 1.2, rows: 3 });
  tall.position.set(0, stop + 0.05, -0.25);
  tall.rotation.y = 0;
  tall.scale.set(1, 1, 0.6);
  sc.add(tall);
  atStation(R, 2, sc, { h: 2.3 });
  // the jars all along the back wall, under and between the windows; the exhibits made real
  showcase(R, 0, plinth((() => {
    const g = new THREE.Group();
    mortar(g, { s: 2.6, color: 0xe8e4d8 });
    return g;
  })(), { h: 0.85 }), { h: 1.4, hu: 0.4, hv: 0.36 });
  showcase(R, 1, (() => {
    const g = new THREE.Group();
    add(g, box(0.9, 0.82, 0.6), 0x6a5038, { y: 0.41 });
    add(g, box(0.86, 0.5, 0.56), 0xd8ecea, { y: 1.08, shadow: false });
    add(g, box(0.92, 0.05, 0.62), 0x624a2e, { y: 1.35 });
    balance(g, { y: 0.82, s: 1.4 });
    return g;
  })(), { h: 1.45, hu: 0.48, hv: 0.32 });
  showcase(R, 2, board((g, y, w) => {
    // the five rights, a coloured tick before each line
    for (let k = 0; k < 5; k++) {
      add(g, box(0.06, 0.06, 0.01), LEAF, { x: -w / 2 + 0.1, y: y + 0.3 - k * 0.15, z: 0.05, shadow: false });
      add(g, box(0.5 + (k % 2) * 0.1, 0.03, 0.006), INK, { x: 0.02, y: y + 0.3 - k * 0.15, z: 0.05, shadow: false });
    }
  }));
  atBack(R, W - 0.95, jarShelf(rng, { w: 1.0, h: 2.2, rows: 6 }), { hu: 0.52, hv: 0.22, v: 9.55 });
  cast(R, rng, { Odessa: { chore: 'stir' }, Ravi: { chore: 'tally' } });
}

// --- the Devices Lab: the signal bench and its heart trace, the treadmill and its monitors ---
function devices(R, rng) {
  const W = R.W;
  const demo = new THREE.Group();
  // a fingertip oximeter, its two red numbers; a set of electrodes on their card
  add(demo, box(0.08, 0.05, 0.12), 0x3a3e42, { y: 0.025, z: -0.3 });
  lit(demo, box(0.05, 0.003, 0.04), GLOW_RED, { y: 0.052, z: -0.3 });
  add(demo, box(0.24, 0.005, 0.16), PAPER, { y: 0.003, z: 0.1, shadow: false });
  for (let k = 0; k < 6; k++) add(demo, cyl(0.022, 0.022, 0.006, 8), 0xe8ecec, { x: -0.08 + (k % 3) * 0.08, y: 0.008, z: 0.06 + Math.floor(k / 3) * 0.08, shadow: false });
  const knee = kneeModel();
  knee.position.set(0, 0, 0.48);
  knee.scale.setScalar(0.7);
  demo.add(knee);
  onDemo(R, demo);
  // station 1: the signal bench — a brass amplifier, the lead wires, and a slate with the heart trace running
  const bench = new THREE.Group();
  const top = benchTop(bench);
  add(bench, box(0.34, 0.16, 0.26), BRASS, { x: 0.05, y: top + 0.08, z: 0.4 });
  for (let k = 0; k < 4; k++) add(bench, cyl(0.025, 0.025, 0.02, 8), 0x2a2a2a, { x: -0.06 + k * 0.07, y: top + 0.12, z: 0.53, rx: HALF });
  for (let k = 0; k < 5; k++) add(bench, box(0.012, 0.012, 0.5), [0xd04a3a, 0xe0c040, 0x3aa05a, 0x2a2a2a, 0xf4f2ea][k], { x: 0.25 - k * 0.04, y: top + 0.01, z: 0.05, shadow: false });
  add(bench, box(0.1, 1.0, 0.1), IRON, { y: top + 0.5, z: -0.28, x: -0.2 });
  add(bench, box(0.9, 0.55, 0.05), 0x1e2226, { x: -0.1, y: top + 0.85, z: -0.22 });
  lit(bench, box(0.84, 0.49, 0.01), 0x10241e, { x: -0.1, y: top + 0.85, z: -0.19 });
  heartTrace(bench, { x0: -0.5, y: top + 0.92, z: -0.18, len: 0.8, amp: 0.12, beats: 3 });
  heartTrace(bench, { x0: -0.5, y: top + 0.7, z: -0.18, len: 0.8, amp: 0.05, beats: 3, color: 0x8ac8ff });
  atStation(R, 1, bench, { h: 1.9 });
  // station 2: the treadmill and its monitors — the belt, its rails, the console; Dev walks on it
  const st2 = R.station(2).clear();
  const tm = new THREE.Group();
  add(tm, box(0.75, 0.16, 1.9), 0x3a3e42, { y: 0.08 });
  add(tm, box(0.55, 0.02, 1.7), 0x1e1e20, { y: 0.17 });
  for (const s of [-1, 1]) {
    add(tm, box(0.06, 0.06, 0.08), 0x3a3e42, { x: s * 0.33, y: 0.2, z: 0.9 });
    add(tm, cyl(0.025, 0.025, 1.2, 6), CHROME, { x: s * 0.34, y: 0.75, z: -0.75 });
    add(tm, box(0.03, 0.03, 0.6), CHROME, { x: s * 0.34, y: 1.1, z: -0.45 });
  }
  add(tm, box(0.72, 0.3, 0.12), 0x3a3e42, { y: 1.42, z: -0.82, rx: -0.4 });
  lit(tm, box(0.5, 0.18, 0.01), tone(GLOW_SCREEN, 0.5), { y: 1.44, z: -0.75, rx: -0.4 });
  R.add(tm, W - 1.05, st2.table.v, 0, 'back');
  R.solid(W - 1.05, st2.table.v, { hu: 0.4, hv: 0.98 }, 1.5);
  // the monitors on their cart beside it
  R.add(monitor(), W - 0.4, st2.table.v + 1.3, 0, 'board');
  R.solid(W - 0.4, st2.table.v + 1.3, 0.24, 1.7);
  // the exhibits made real: the heart trace drawn large, the knee on its plinth, the oximeter in its case
  showcase(R, 0, board((g, y, w) => {
    add(g, box(w - 0.06, 0.5, 0.01), 0xf6e8e0, { y: y + 0.12, z: 0.047, shadow: false });
    for (let k = 0; k < 8; k++) add(g, box(0.004, 0.5, 0.004), 0xe0a0a0, { x: -0.38 + k * 0.11, y: y + 0.12, z: 0.053, shadow: false });
    heartTrace(g, { x0: -0.4, y: y + 0.08, z: 0.056, len: 0.8, amp: 0.18, beats: 3, color: 0x2a2a2a });
    writing(g, { y: y - 0.25, z: 0.05, n: 2, w: w * 0.7 });
  }));
  showcase(R, 1, plinth(kneeModel(), { h: 0.85 }), { h: 1.7, hu: 0.4, hv: 0.36 });
  cast(R, rng, {
    Marisol: { chore: 'tinker' },
    Dev: { u: W - 1.05, v: st2.table.v - 0.2, y: 0.18, to: 'front', role: 'athlete', chore: null },
  });
}

// --- the Outbreak Room: the wall map of the district and its pins, the survey desk, the epidemic curve ---
function districtMap(rng, { w = 1.5, h = 1.6 } = {}) {
  const g = new THREE.Group();
  add(g, box(w + 0.1, h + 0.1, 0.05), 0x624a2e, { y: 1.55, z: -0.32 });
  add(g, box(w, h, 0.02), 0xe8e0c0, { y: 1.55, z: -0.29, shadow: false });
  // the streets, a river, the blocks of houses; the pins: red cases, a cluster about one place
  add(g, box(w * 0.92, 0.12, 0.01), 0x8ac0d8, { y: 1.15, z: -0.275, rz: 0.08, shadow: false });
  for (let k = 0; k < 4; k++) add(g, box(w * 0.9, 0.025, 0.01), 0xb8a888, { y: 1.0 + k * 0.32, z: -0.275, shadow: false });
  for (let k = 0; k < 4; k++) add(g, box(0.025, h * 0.9, 0.01), 0xb8a888, { x: -0.55 + k * 0.37, y: 1.55, z: -0.275, shadow: false });
  for (let k = 0; k < 9; k++) add(g, box(0.2, 0.18, 0.008), 0xd8cca8, { x: -0.55 + 0.18 + (k % 3) * 0.37, y: 1.15 + 0.16 + Math.floor(k / 3) * 0.32, z: -0.276, shadow: false });
  for (let k = 0; k < 26; k++) {
    const near = k < 18;
    const x = near ? 0.12 + (rng() - 0.5) * 0.4 : (rng() - 0.5) * w * 0.85;
    const y = near ? 1.65 + (rng() - 0.5) * 0.36 : 1.55 + (rng() - 0.5) * h * 0.85;
    add(g, ball(0.018, 5, 3), near ? 0xd03a2a : 0x3a6ab0, { x, y, z: -0.26, shadow: false });
  }
  add(g, cyl(0.03, 0.03, 0.02, 8), 0x2a2a2a, { x: 0.12, y: 1.65, z: -0.265, rx: HALF, shadow: false }); // the pump the cases gather about
  return g;
}
function outbreak(R, rng) {
  const W = R.W;
  const demo = new THREE.Group();
  // a box of pins, the case forms in their tray
  add(demo, box(0.2, 0.04, 0.14), 0x8a6a44, { y: 0.02, z: -0.3 });
  for (let k = 0; k < 8; k++) add(demo, ball(0.012, 4, 3), k % 3 ? 0xd03a2a : 0x3a6ab0, { x: -0.07 + (k % 4) * 0.045, y: 0.05, z: -0.33 + Math.floor(k / 4) * 0.06, shadow: false });
  for (let k = 0; k < 5; k++) add(demo, box(0.21, 0.004, 0.28), PAPER, { y: 0.004 + k * 0.006, z: 0.2, ry: (k - 2) * 0.04, shadow: false });
  onDemo(R, demo);
  // station 1: the outbreak map, wall-sized, over a low table of case cards
  const map = districtMap(rng, { w: 1.5, h: 1.6 });
  benchTop(map, { h: 0.72, d: 0.5 });
  atStation(R, 1, map, { h: 2.4 });
  // station 2: the survey desk — clipboards, the interview forms, a telephone of the old kind, a pot of pencils
  const desk = new THREE.Group();
  const top = benchTop(desk, { h: 0.76, color: 0x8a6a44, top: 0x6a5038 });
  for (let k = 0; k < 3; k++) {
    add(desk, box(0.24, 0.012, 0.32), 0x8a6a44, { x: -0.1 + k * 0.03, y: top + 0.006 + k * 0.012, z: -0.35 + k * 0.32, ry: (k - 1) * 0.15 });
    add(desk, box(0.2, 0.005, 0.26), PAPER, { x: -0.1 + k * 0.03, y: top + 0.016 + k * 0.012, z: -0.35 + k * 0.32, ry: (k - 1) * 0.15, shadow: false });
  }
  add(desk, cyl(0.04, 0.04, 0.1, 6), 0x3a6a8a, { x: 0.25, y: top + 0.05, z: 0.5 });
  screenOn(desk, { w: 0.4, h: 0.26, x: 0.2, y: top, z: -0.2 });
  atStation(R, 2, desk, { h: 1.0 });
  // the exhibits: the cholera map (the streets, the deaths as bars at each door, the pump), the epidemic
  // curve drawn as bars, the vaccination chart's line
  showcase(R, 0, board((g, y, w) => {
    for (let k = 0; k < 3; k++) add(g, box(w - 0.1, 0.03, 0.01), 0xb8a888, { y: y - 0.25 + k * 0.25, z: 0.05, shadow: false });
    for (let k = 0; k < 3; k++) add(g, box(0.03, 0.8, 0.01), 0xb8a888, { x: -0.25 + k * 0.25, y, z: 0.05, shadow: false });
    for (let k = 0; k < 22; k++) {
      const a = rng() * Math.PI * 2;
      const d = 0.04 + rng() * 0.22;
      add(g, box(0.03, 0.012, 0.008), INK, { x: Math.cos(a) * d, y: y + Math.sin(a) * d, z: 0.055, shadow: false });
    }
    add(g, cyl(0.025, 0.025, 0.01, 8), 0xc84a3a, { y, z: 0.058, rx: HALF, shadow: false });
  }));
  showcase(R, 1, board((g, y, w) => {
    const hs = [0.04, 0.08, 0.16, 0.3, 0.42, 0.38, 0.26, 0.16, 0.1, 0.05, 0.03];
    hs.forEach((h, k) => add(g, box(0.06, h, 0.01), 0xc84a3a, { x: -0.36 + k * 0.072, y: y - 0.3 + h / 2, z: 0.05, shadow: false }));
    add(g, box(w - 0.1, 0.01, 0.01), INK, { y: y - 0.31, z: 0.05 });
  }));
  showcase(R, 2, board((g, y, w) => {
    // cases falling away as a vaccine comes in: a line down, a green bar for the doses climbing
    let px = -0.38;
    let py = y + 0.3;
    for (let k = 1; k <= 8; k++) {
      const nx = -0.38 + k * 0.095;
      const ny = y + 0.3 - 0.55 * (1 - Math.exp(-k / 2.5));
      const l = Math.hypot(nx - px, ny - py);
      add(g, box(l, 0.02, 0.01), 0xc84a3a, { x: (px + nx) / 2, y: (py + ny) / 2, z: 0.05, rz: Math.atan2(ny - py, nx - px), shadow: false });
      add(g, box(0.05, 0.04 + k * 0.05, 0.008), LEAF, { x: nx, y: y - 0.3 + (0.04 + k * 0.05) / 2, z: 0.046, shadow: false });
      px = nx;
      py = ny;
    }
  }));
  cast(R, rng, { Lupe: { chore: 'reach' }, Amir: { chore: 'tally' } });
}

// --- the Water Room: sample bottles, the turbidity tube, the pH meter; the air sampler on its stand ---
function water(R, rng) {
  const W = R.W;
  const demo = new THREE.Group();
  for (let k = 0; k < 6; k++) {
    const c = [0xd8ecea, 0xe8e0b0, 0xd8ecea, 0xc8d8a8, 0xd8ecea, 0xe0d8c0][k];
    add(demo, cyl(0.04, 0.04, 0.16, 7), c, { x: -0.12 + (k % 3) * 0.12, y: 0.08, z: -0.3 + Math.floor(k / 3) * 0.12 });
    add(demo, cyl(0.025, 0.025, 0.03, 6), 0x3a6ab0, { x: -0.12 + (k % 3) * 0.12, y: 0.175, z: -0.3 + Math.floor(k / 3) * 0.12 });
  }
  for (let k = 0; k < 3; k++) add(demo, cyl(0.045, 0.045, 0.008, 10), 0xf0e0b0, { x: -0.1 + k * 0.1, y: 0.004, z: 0.3, shadow: false }); // the plates
  onDemo(R, demo);
  // station 1: the testing bench — the turbidity tube on its stand, a pH meter lit, bottles in a rack, a sink
  const bench = new THREE.Group();
  const top = benchTop(bench);
  add(bench, cyl(0.035, 0.035, 0.9, 8), 0xd8ecea, { x: -0.1, y: top + 0.5, z: -0.5 });
  add(bench, cyl(0.03, 0.03, 0.5, 8), 0xd8d0a0, { x: -0.1, y: top + 0.3, z: -0.5 });
  add(bench, box(0.14, 0.04, 0.14), IRON, { x: -0.1, y: top + 0.02, z: -0.5 });
  add(bench, box(0.16, 0.08, 0.22), 0xe8ecec, { x: 0.1, y: top + 0.04, z: 0 });
  lit(bench, box(0.09, 0.04, 0.005), GLOW_TRACE, { x: 0.1, y: top + 0.07, z: 0.112 });
  add(bench, cyl(0.012, 0.012, 0.22, 5), 0x2a2a2a, { x: -0.05, y: top + 0.11, z: 0.05 });
  add(bench, box(0.4, 0.05, 0.2), 0xe8ecec, { x: 0, y: top + 0.025, z: 0.45 });
  for (let k = 0; k < 5; k++) add(bench, cyl(0.03, 0.03, 0.14, 6), 0xd8ecea, { x: -0.16 + k * 0.08, y: top + 0.1, z: 0.45 });
  atStation(R, 1, bench, { h: 1.5 });
  // station 2: the sampling station — an air sampler's pump on a tripod, its filter cassette at breathing height
  const st2 = R.station(2).clear();
  const as = new THREE.Group();
  for (let k = 0; k < 3; k++) {
    const a = (k / 3) * Math.PI * 2;
    add(as, cyl(0.015, 0.015, 1.5, 5), IRON, { x: Math.cos(a) * 0.18, y: 0.72, z: Math.sin(a) * 0.18, rz: Math.cos(a) * 0.12, rx: -Math.sin(a) * 0.12 });
  }
  add(as, box(0.16, 0.1, 0.08), 0x3a6a8a, { y: 1.45 });
  lit(as, box(0.05, 0.02, 0.005), GLOW_AMBER, { y: 1.47, z: 0.041 });
  add(as, cyl(0.03, 0.03, 0.05, 8), 0xe8ecec, { y: 1.55, z: 0.06, rx: HALF });
  add(as, box(0.01, 0.4, 0.01), 0x2a2a2a, { y: 1.3, z: 0.05, shadow: false });
  R.add(as, st2.table.u - 0.2, st2.table.v - 0.25, 0, 'board');
  R.solid(st2.table.u - 0.2, st2.table.v - 0.25, 0.25, 1.6);
  const case2 = new THREE.Group();
  add(case2, box(0.5, 0.3, 0.36), 0x3a3e42, { y: 0.15 });
  add(case2, box(0.52, 0.03, 0.38), 0xe0c040, { y: 0.31 });
  R.add(case2, st2.table.u, st2.table.v + 0.5, 0, 'board');
  R.solid(st2.table.u, st2.table.v + 0.5, { hu: 0.2, hv: 0.27 }, 0.5);
  // the sample rack, made real; a refrigerator of samples by the back wall's end
  showcase(R, 0, (() => {
    const g = new THREE.Group();
    add(g, box(0.9, 0.82, 0.5), 0xd8dcd8, { y: 0.41 });
    for (let r = 0; r < 3; r++) {
      add(g, box(0.86, 0.03, 0.4), STEEL, { y: 0.95 + r * 0.25 });
      for (let k = 0; k < 7; k++) add(g, cyl(0.035, 0.035, 0.16, 6), [0xd8ecea, 0xe8e0b0, 0xc8d8a8][(r + k) % 3], { x: -0.36 + k * 0.12, y: 1.05 + r * 0.25 });
    }
    add(g, box(0.04, 0.8, 0.04), STEEL, { x: -0.43, y: 1.22 });
    add(g, box(0.04, 0.8, 0.04), STEEL, { x: 0.43, y: 1.22 });
    return g;
  })(), { h: 1.7, hu: 0.48, hv: 0.28 });
  atBack(R, W - 0.95, (() => {
    const f = new THREE.Group();
    add(f, box(0.8, 1.8, 0.6), 0xe8ecec, { y: 0.9 });
    add(f, box(0.02, 0.5, 0.03), CHROME, { x: 0.3, y: 1.2, z: 0.31 });
    lit(f, box(0.08, 0.04, 0.005), 0x8ac8ff, { x: -0.25, y: 1.6, z: 0.302 });
    return f;
  })(), { hu: 0.42, hv: 0.32, v: 9.4 });
  cast(R, rng, { Bettina: { chore: 'tally' }, Cal: { chore: 'pour' } });
}

// --- the Records Room: rolling shelves of paper charts, the coding desk and its code book ---
function chartShelf(rng, { w = 1.4, h = 2.0, rows = 5 } = {}) {
  const g = new THREE.Group();
  // a steel stack open at the front: its back, its two ends, its top; the charts stand on its shelves
  add(g, box(w, h, 0.03), 0xb8bcb8, { y: h / 2 + 0.08, z: -0.23 });
  for (const sx of [-1, 1]) add(g, box(0.04, h, 0.42), 0xc8ccc8, { x: (sx * (w - 0.04)) / 2, y: h / 2 + 0.08, z: -0.04 });
  add(g, box(w, 0.04, 0.44), 0xc8ccc8, { y: h + 0.08, z: -0.04 });
  for (const s of [-1, 1]) add(g, box(0.05, 0.06, 0.44), IRON, { x: s * (w / 2 - 0.1), y: 0.03 });
  const tabs = [0xd04a3a, 0x3a6ab0, 0xe0c040, 0x3aa05a, 0x8a4ab0, 0xe08a3a];
  for (let r = 0; r < rows; r++) {
    const y = 0.16 + (r * (h - 0.15)) / rows;
    add(g, box(w - 0.08, 0.025, 0.4), 0xb8bcb8, { y: y - 0.005, z: -0.04, shadow: false });
    // the charts in bundles of three, a coloured tab standing proud of each bundle
    const n = Math.floor((w - 0.1) / 0.15);
    for (let k = 0; k < n; k++) {
      const x = -w / 2 + 0.12 + k * 0.15;
      add(g, box(0.135, 0.28 + rng() * 0.03, 0.3), k % 2 ? 0xe8d8a8 : 0xdccb98, { x, y: y + 0.15, z: 0.02, shadow: false });
      add(g, box(0.04, 0.05, 0.02), tabs[Math.floor(rng() * tabs.length)], { x: x + (rng() - 0.5) * 0.08, y: y + 0.22, z: 0.18, shadow: false });
    }
  }
  return g;
}
function codeBook(g, { y = 0, z = 0, s = 1 } = {}) {
  add(g, box(0.36 * s, 0.1 * s, 0.26 * s), 0x2e6a4a, { y: y + 0.05 * s, z, rx: -0.3 });
  add(g, box(0.34 * s, 0.09 * s, 0.24 * s), PAPER, { y: y + 0.055 * s, z: z + 0.01, rx: -0.3, shadow: false });
}
function records(R, rng) {
  const W = R.W;
  const demo = new THREE.Group();
  for (let k = 0; k < 4; k++) add(demo, box(0.24, 0.025, 0.32), [0xe8d8a8, 0xd8e8f0, 0xe8d8a8, 0xf0d8d0][k], { y: 0.012 + k * 0.026, z: -0.2, ry: (k - 1.5) * 0.06 });
  screenOn(demo, { w: 0.38, h: 0.24, z: 0.35 });
  onDemo(R, demo);
  // station 1: the file shelves — a rolling stack of paper charts, coloured tabs, the wheel to crank them along
  const sh = chartShelf(rng, { w: 1.4, h: 1.9 });
  add(sh, cyl(0.14, 0.14, 0.03, 10), CHROME, { x: 0.5, y: 1.1, z: 0.2, rx: HALF });
  atStation(R, 1, sh, { h: 2.1, hu: 0.32 });
  // station 2: the coding desk — the code book open on its stand, a slate of the electronic record, the query pad
  const desk = new THREE.Group();
  const top = benchTop(desk, { h: 0.76, color: 0x8a6a44, top: 0x6a5038 });
  codeBook(desk, { y: top, z: 0.35, s: 1.2 });
  screenOn(desk, { w: 0.5, h: 0.32, y: top, z: -0.2, color: 0xb8e0f0 });
  for (let k = 0; k < 5; k++) lit(desk, box(0.3 - (k % 2) * 0.1, 0.015, 0.005), 0x3a6ab0, { x: -0.05 * (k % 2), y: top + 0.42 - k * 0.05, z: -0.15, rx: -0.1 });
  atStation(R, 2, desk, { h: 1.1 });
  // a second rolling stack along the back wall; the exhibits made real (the chart cart, the code book on a lectern)
  atBack(R, W - 1.0, chartShelf(rng, { w: 1.0, h: 2.0 }), { hu: 0.52, hv: 0.26, v: 9.5 });
  showcase(R, 0, (() => {
    const g = new THREE.Group();
    add(g, box(0.9, 0.04, 0.5), 0xc8ccc8, { y: 0.3 });
    add(g, box(0.9, 0.04, 0.5), 0xc8ccc8, { y: 0.8 });
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) add(g, box(0.03, 1.0, 0.03), IRON, { x: sx * 0.43, y: 0.52, z: sz * 0.23 });
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) add(g, cyl(0.04, 0.04, 0.03, 6), 0x2a2a2a, { x: sx * 0.4, y: 0.04, z: sz * 0.2, rz: HALF });
    for (const y of [0.32, 0.82]) for (let k = 0; k < 14; k++) add(g, box(0.04, 0.3, 0.32), k % 4 ? 0xe8d8a8 : 0xd8c8e0, { x: -0.37 + k * 0.057, y: y + 0.17, shadow: false });
    return g;
  })(), { h: 1.2, hu: 0.48, hv: 0.28 });
  showcase(R, 1, (() => {
    const g = PR.lectern({ h: 1.05, book: false });
    codeBook(g, { y: 1.05, s: 1.4 });
    return g;
  })(), { h: 1.3, hu: 0.32, hv: 0.26 });
  cast(R, rng, { Gus: { chore: 'reach' }, Priyanka: { chore: 'tally' } });
}

// ======================================================================================
// THE ORDINARY ROOMS: a touch of their subject
// ======================================================================================

// the Word Room: medical language — the word wall of word parts, a dictionary, flash cards
function wordRoom(R, rng) {
  const demo = new THREE.Group();
  add(demo, box(0.36, 0.08, 0.5), 0x7a2e2a, { y: 0.04, z: -0.2 });
  add(demo, box(0.5, 0.02, 0.36), PAPER, { y: 0.09, z: -0.2, rz: 0.06, shadow: false }); // the dictionary, open
  for (let k = 0; k < 7; k++) add(demo, box(0.1, 0.004, 0.07), [0x9fd0b8, PAPER, 0xf2e0a0][k % 3], { x: -0.1 + (k % 3) * 0.1, y: 0.004 + Math.floor(k / 3) * 0.004, z: 0.3 + Math.floor(k / 3) * 0.04, ry: rng() - 0.5, shadow: false });
  onDemo(R, demo);
  // station 1: the word wall — word parts on cards in three colours: prefixes, roots and suffixes
  const wall = new THREE.Group();
  add(wall, box(1.5, 1.7, 0.06), 0x6a5038, { y: 1.55, z: -0.32 });
  add(wall, box(1.4, 1.6, 0.02), 0xe8dcbc, { y: 1.55, z: -0.29, shadow: false });
  const parts = [0x9fd0b8, PAPER, 0xf2d080];
  for (let r = 0; r < 7; r++) {
    for (let c = 0; c < 3; c++) {
      add(wall, box(0.36, 0.14, 0.01), parts[c], { x: -0.46 + c * 0.46, y: 2.18 - r * 0.21, z: -0.275, shadow: false });
      add(wall, box(0.2 + rng() * 0.08, 0.025, 0.004), INK, { x: -0.46 + c * 0.46, y: 2.18 - r * 0.21, z: -0.268, shadow: false });
    }
  }
  benchTop(wall, { h: 0.6, d: 0.45, w: 1.2 });
  atStation(R, 1, wall, { h: 2.4 });
  cast(R, rng, {});
  // two students on stools by the word wall, quizzing each other with cards
  for (const [v, w, other] of [[6.6, true, 7.8], [7.8, false, 6.6]]) {
    R.add(stool(0.5), R.W - 1.2, v, 0, 'board');
    R.person('student', R.W - 1.2, v, { u: R.W - 1.2, v: other }, { seat: 0.5, woman: w, chore: 'tally', id: `student:${R.id}:${v}` });
  }
}
// the Rounds Room: evidence-based nursing — the evidence board, patient charts, a stethoscope on the table
function roundsRoom(R, rng) {
  const demo = new THREE.Group();
  for (let k = 0; k < 3; k++) add(demo, box(0.24, 0.02, 0.32), 0x8a6a44, { x: -0.05 + k * 0.02, y: 0.01 + k * 0.02, z: -0.25 + k * 0.05, ry: (k - 1) * 0.1 });
  add(demo, hoop(0.09, 0.012, 10, 4), 0x2a2a2a, { y: 0.012, z: 0.35, rx: HALF });
  add(demo, cyl(0.03, 0.03, 0.02, 8), CHROME, { x: 0.1, y: 0.02, z: 0.35 });
  onDemo(R, demo);
  // station 1: the evidence board — a cork board, papers pinned, the pyramid drawn at its head
  const ev = new THREE.Group();
  add(ev, box(1.5, 1.6, 0.06), 0xb88a5a, { y: 1.55, z: -0.32 });
  for (let k = 0; k < 5; k++) {
    const w = 0.3 - k * 0.05;
    add(ev, box(w * 1.6, 0.13, 0.01), [0x2e8b57, 0x4fa391, 0x9fd0b8, 0xd8e8c0, 0xf0ead0][k], { x: -0.4, y: 2.15 - (4 - k) * 0.14 - 0.2, z: -0.285, shadow: false });
  }
  for (let k = 0; k < 7; k++) add(ev, box(0.22, 0.28, 0.006), PAPER, { x: 0.05 + (k % 3) * 0.22, y: 2.0 - Math.floor(k / 3) * 0.36, z: -0.285, rz: (rng() - 0.5) * 0.12, shadow: false });
  benchTop(ev, { h: 0.7, d: 0.45, w: 1.2 });
  atStation(R, 1, ev, { h: 2.4 });
  // a rolling rack of charts by the back wall
  atBack(R, R.W - 0.95, chartShelf(rng, { w: 0.9, h: 1.3, rows: 3 }), { hu: 0.47, hv: 0.26, v: 9.5 });
  cast(R, rng, { Carla: { chore: 'tally' } });
}
// the Stewardship Room: healthcare management — the whiteboard wall and its budget, the ledgers
function stewardRoom(R, rng) {
  const demo = new THREE.Group();
  for (let k = 0; k < 3; k++) add(demo, box(0.26, 0.06, 0.34), [0x2e4a6a, 0x6a2e2a, 0x2e6a4a][k], { y: 0.03 + k * 0.06, z: -0.2, ry: (k - 1) * 0.08 });
  screenOn(demo, { w: 0.38, h: 0.24, z: 0.35, color: 0xb8e0f0 });
  onDemo(R, demo);
  // station 1: the whiteboard wall — a budget sketched as a pie, the bars of the year's costs
  const wb = new THREE.Group();
  add(wb, box(1.5, 1.2, 0.05), 0xf8f8f4, { y: 1.6, z: -0.32 });
  add(wb, box(1.56, 1.26, 0.03), CHROME, { y: 1.6, z: -0.345 });
  const slices = [0x2e8b57, 0x3a6ab0, 0xe0c040, 0xc84a3a];
  let a = 0;
  for (const [k, f] of [[0, 0.56], [1, 0.2], [2, 0.14], [3, 0.1]].map(([k, f]) => [k, f])) {
    const geo = new THREE.CircleGeometry(0.32, 10, a, f * Math.PI * 2);
    add(wb, geo, slices[k], { x: -0.35, y: 1.62, z: -0.293, shadow: false });
    a += f * Math.PI * 2;
  }
  for (let k = 0; k < 5; k++) add(wb, box(0.08, 0.1 + k * 0.08, 0.008), 0x3a6ab0, { x: 0.15 + k * 0.12, y: 1.15 + (0.1 + k * 0.08) / 2, z: -0.29, shadow: false });
  add(wb, box(0.4, 0.04, 0.06), CHROME, { y: 0.98, z: -0.28 });
  benchTop(wb, { h: 0.72, d: 0.45, w: 1.2 });
  atStation(R, 1, wb, { h: 2.3 });
  atBack(R, R.W - 0.95, PR.cabinet({ w: 0.9, h: 1.6, color: 0x6a5038 }), { hu: 0.47, hv: 0.24, v: 9.5 });
  cast(R, rng, { Winston: { chore: 'tally' } });
}

const LABS = { anatomy, nursing, operating, rehab, dental, biochem, pharmacy, devices, outbreak, water, records };
const ORDINARY = { halvorsen: wordRoom, villaverde: roundsRoom, ezeigwe: stewardRoom };

// ======================================================================================
// THE PEOPLE: the catalogue's own, stood where their work is
// ======================================================================================

// Every person of ROOMS[R.id].people, at their station's keeper unless `poses[name]` says otherwise:
//   { u, v, to (a place or a direction), chore, seat, lie, role, look, y (above the floor), solid, stool }
function cast(R, rng, poses = {}) {
  const def = CAT.ROOMS?.[R.id];
  const taken = R.stations.map(() => 0);
  for (const who of def?.people ?? []) {
    const st = R.stations[Math.min(who.at ?? 0, R.stations.length - 1)];
    const k = st.keepers[Math.min(taken[st.index]++, 1)];
    const pose = poses[who.name] ?? {};
    const u = pose.u ?? k.u;
    const v = pose.v ?? k.v;
    if (pose.stool) {
      R.add(stool(pose.seat ?? 0.62), u, v, 0, 'board');
    }
    const opts = {
      woman: who.woman ?? null,
      chore: pose.chore === undefined ? choreOf(R.lab, st.index) : pose.chore,
      name: who.name, title: who.title, lines: who.lines,
    };
    const look = pose.look ?? (R.lab === 'operating' ? SCRUBS : null);
    if (look) opts.look = look;
    if (pose.seat) opts.seat = pose.seat;
    if (pose.lie) opts.lie = pose.lie;
    if (pose.y) opts.y = R.y + pose.y;
    if (pose.solid === false) opts.solid = false;
    R.person(pose.role ?? 'assistant', u, v, pose.to ?? st.table, opts);
  }
}
const CHORE_OF = { anatomy: 'tend', nursing: 'tend', operating: 'setdown', rehab: 'oversee', dental: 'setdown', biochem: 'tend', pharmacy: 'pour', devices: 'tinker', outbreak: 'reach', water: 'pour', records: 'tally' };
function choreOf(lab, i) {
  return CHORE_OF[lab] ?? (i === 0 ? 'setdown' : 'tally');
}

// The room furnished: its lab by its kind, an ordinary room by its id, and its people
export function furnishRoom(R, rng) {
  const build = LABS[R.lab] ?? ORDINARY[R.id];
  if (build) build(R, rng);
  else cast(R, rng, {});
}
