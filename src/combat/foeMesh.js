import * as THREE from 'three';
import { mesh, bake, hull, tone, makeRng, flash as flashRed } from '../scene/meshUtils.js';
import { skinFigure } from '../folk/skin.js';
import { buildMan, MAN } from '../folk/man.js';

// The bodies of the foes on the road through the wood — a wolf and the pack's
// leader, a great boar, the bandits and their chief — and of the village
// militia who stand against them. Bodies only: whoever owns a foe moves its
// group over the ground and turns it, and says what it is about; this file
// builds the figure and moves its joints.
//
//   buildFoe(kind, { seed, look }) → { kind, group, radius, height, reach, update(dt, s), flash() }
//     seed     all its chance: its tones, the side it favours, when it flicks an ear or shifts its weight
//     look     for the men, which of them (a bandit's weapon: 0 cudgel · 1 falchion · 2 wood-axe; a militiaman's
//              hat and colours: 0 · 1 · 2); nothing to a beast. Or a STRING naming one of the Dented Helm's
//              duelists ('duel-1' … 'duel-5': DUEL_LOOKS; any other string throws): a knight in mail and a
//              surcoat, sword and shield, the CUT poses, reach 1.45 (Martia, CORE-fight's, 2026-12-07)
//     group    origin on the ground between its feet; with rotation.y = a it faces (sin a, cos a)
//     radius   its collision circle
//     height   the top of it above the ground, standing alert (a health bar hangs just over this)
//     reach    how far ahead of its centre its bite, its tusks or its blade lands
//     update   s = { speed, windup, attack, hurt, dead, alert } — every field may be left out:
//                speed   how fast its owner is carrying it over the ground now (units a second; 0 standing)
//                windup  0…1, the held telegraph before a blow
//                attack  -1 when not striking, else 0…1 through the blow, which LANDS AT 0.5
//                hurt    0…1, a flinch its owner lets die away
//                dead    0 alive; run 0 → 1 as it falls, then held at 1
//                alert   true once it has noticed someone; false at its ease
//     flash    the hit flash, as the rats and the dummy have it (meshUtils.flash)
//
// The beasts are drawn here from nothing; the men are the village's own man
// (folk/man.js) in other clothes, with this file's own way of moving him.
// Each foe is ONE skinned mesh (skin.js), as the horse and the householders
// are — a man's hat, shield and weapon folded in with him. Nothing is kept
// between two foes but what never changes (a material, a table of poses): any
// number of a kind may stand in the world at once, and all a foe's chance
// comes of its seed.

export const FOE_KINDS = ['wolf', 'alpha', 'boar', 'bandit', 'chief', 'militia'];

const TAU = Math.PI * 2;
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const clamp01 = (x) => Math.min(1, Math.max(0, x));
const lerp = (a, b, k) => a + (b - a) * k;
const smooth = (x, a, b) => {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const frac = (x) => x - Math.floor(x);
const toward = (now, want, rate, dt) => now + (want - now) * (1 - Math.exp(-dt * rate));
// 0 → 1 → 0 over a…d, held at 1 between b and c
const bell = (x, a, b, c, d) => smooth(x, a, b) * (1 - smooth(x, c, d));

// every beast wears this: colour rides on the vertices, and each is a skin
const HIDE = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true });

// ---------- drawing a beast ----------
// A beast is drawn as it stands, every point in one frame (x to its left, y
// up, z the way it faces, the ground at 0), and each piece is hung on the
// joint it moves with — the way the horse is drawn (scene/horse.js).
function pen() {
  // a joint: a Group at `at`, hung from `parent`
  const bone = (parent, at) => {
    const b = new THREE.Group();
    const p = parent.userData.at ?? [0, 0, 0];
    b.position.set(at[0] - p[0], at[1] - p[1], at[2] - p[2]);
    b.userData.at = at;
    parent.add(b);
    return b;
  };
  // a piece on joint b. colour: one colour, or (ny, cx, cy, cz, nx, nz) → the colour of each face, by the way it
  // looks (ny: 1 up … -1 down) and where it is — so a back is dark and a belly pale with no piece more
  const put = (b, geo, colour, shadow = true) => {
    const [x, y, z] = b.userData.at ?? [0, 0, 0];
    if (typeof colour !== 'function') {
      b.add(mesh(geo.translate(-x, -y, -z), colour, { shadow }));
      return;
    }
    const g = geo.index ? geo.toNonIndexed() : geo;
    const p = g.attributes.position;
    const by = new Map();
    for (let i = 0; i < p.count; i += 3) {
      const ax = p.getX(i), ay = p.getY(i), az = p.getZ(i);
      const ux = p.getX(i + 1) - ax, uy = p.getY(i + 1) - ay, uz = p.getZ(i + 1) - az;
      const vx = p.getX(i + 2) - ax, vy = p.getY(i + 2) - ay, vz = p.getZ(i + 2) - az;
      const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
      const len = Math.hypot(nx, ny, nz) || 1;
      const hex = colour(ny / len, ax + (ux + vx) / 3, ay + (uy + vy) / 3, az + (uz + vz) / 3, nx / len, nz / len);
      if (!by.has(hex)) by.set(hex, []);
      const out = by.get(hex);
      for (let k = 0; k < 3; k++) out.push(p.getX(i + k) - x, p.getY(i + k) - y, p.getZ(i + k) - z);
    }
    for (const [hex, tris] of by) {
      const part = new THREE.BufferGeometry();
      part.setAttribute('position', new THREE.Float32BufferAttribute(tris, 3));
      part.computeVertexNormals();
      b.add(mesh(part, hex, { shadow }));
    }
  };
  const solid = (b, pts, colour, shadow) => put(b, hull(pts), colour, shadow);
  return { bone, put, solid };
}
// a cross-section of a body at z: [half width, height] pairs, top to belly (a half width of 0 is one point)
const sec = (z, rows) => rows.flatMap(([w, y]) => (w ? [[w, y, z], [-w, y, z]] : [[0, y, z]]));
// a level ring about (x, y, z): a leg's cross-section
function ring(x, y, z, wx, wz, n = 5, turn = 0) {
  const pts = [];
  for (let i = 0; i < n; i++) {
    const a = turn + (i / n) * TAU;
    pts.push([x + Math.sin(a) * wx, y, z + Math.cos(a) * wz]);
  }
  return pts;
}
// a ring about c, square to the unit axis d (in the y-z plane): a tail's or a neck's cross-section
function loop(c, d, rx, ry, n = 5, turn = 0) {
  const pts = [];
  for (let i = 0; i < n; i++) {
    const a = turn + (i / n) * TAU;
    const u = Math.cos(a) * ry; // up, square to the axis
    pts.push([c[0] + Math.sin(a) * rx, c[1] + u * d[2], c[2] - u * d[1]]);
  }
  return pts;
}
const box = (w, h, d, x, y, z) => new THREE.BoxGeometry(w, h, d).translate(x, y, z);

// ---------- the wolf ----------
// Lean and rangy: deep in the chest and drawn up at the loin, long in the
// leg, a long muzzle, pricked ears, a brush carried low. 0.55 at the shoulder
// and 1.1 nose to rump as it is drawn; the pack's leader is the same drawing
// a quarter as big again, in a darker coat, with a ruff and a torn ear.
const WOLF_COAT = {
  coat: 0x878076, // grey-brown flanks
  back: 0x5b554d, // the saddle, darker
  belly: 0xcfc6b3,
  leg: 0x968d80,
  mask: 0x716a61,
  muzzle: 0xcabfab,
  ear: 0x5e564c,
  earIn: 0xd2c5ac,
  tip: 0x2f2a26, // the tail's end
  ruff: null,
  eye: 0xe9b93a,
  nose: 0x1b1512,
  mouth: 0x5a2420,
  tooth: 0xeee6d2,
  claw: 0x2b2420,
};
const ALPHA_COAT = {
  ...WOLF_COAT,
  coat: 0x4b453f,
  back: 0x211e1c, // near black
  belly: 0x8d8576,
  leg: 0x5a534b,
  mask: 0x2e2a27,
  muzzle: 0x9a917f,
  ear: 0x242120,
  earIn: 0x857a6a,
  tip: 0x171514,
  ruff: 0xbdb39e, // a pale ruff about the neck
  eye: 0xf2c232,
};

function drawWolf(rig, C, rng, { torn = false } = {}) {
  const { bone, put, solid } = pen();
  const shade = (hex) => tone(hex, 0.95 + rng() * 0.1);
  const furs = (top, side, under) => (ny) => (ny > 0.5 ? top : ny < -0.35 ? under : side);
  const coat = shade(C.coat);
  const back = shade(C.back);
  const belly = shade(C.belly);
  const leg = shade(C.leg);
  const ruff = C.ruff ? shade(C.ruff) : 0;

  // ----- the trunk: the chest carries the forehand, the hips the quarters; they meet at the middle of the back -----
  const MID = [0, 0.455, -0.05];
  const chest = bone(rig, MID);
  solid(chest, [
    ...sec(0.37, [[0.028, 0.5], [0.05, 0.43], [0.026, 0.37]]),
    ...sec(0.25, [[0.04, 0.548], [0.086, 0.475], [0.09, 0.385], [0.05, 0.295], [0, 0.275]]),
    ...sec(0.1, [[0.04, 0.536], [0.09, 0.465], [0.092, 0.375], [0.05, 0.29], [0, 0.272]]),
    ...sec(-0.07, [[0.035, 0.526], [0.082, 0.46], [0.08, 0.385], [0.04, 0.315], [0, 0.305]]),
    ...sec(-0.15, [[0.03, 0.52], [0.066, 0.46], [0.06, 0.4], [0.02, 0.345]]),
  ], furs(back, coat, belly));
  const hips = bone(chest, MID);
  solid(hips, [
    ...sec(0.0, [[0.03, 0.522], [0.07, 0.46], [0.064, 0.39], [0, 0.325]]),
    ...sec(-0.2, [[0.036, 0.53], [0.074, 0.47], [0.068, 0.4], [0.028, 0.35], [0, 0.345]]),
    ...sec(-0.34, [[0.044, 0.526], [0.088, 0.462], [0.078, 0.39], [0.03, 0.352]]),
    ...sec(-0.455, [[0.024, 0.488], [0.044, 0.432], [0.02, 0.388]]),
  ], furs(back, coat, belly));

  // the hackles: a ridge of longer fur over the shoulders that stands when its blood is up (the joint is scaled)
  const hackles = bone(chest, [0, 0.535, 0.14]);
  for (const [z0, z1, h] of [[0.33, 0.2, 0.03], [0.23, 0.09, 0.038], [0.12, -0.02, 0.03]]) {
    solid(hackles, [[0.026, 0.53, z0], [-0.026, 0.53, z0], [0.03, 0.525, z1], [-0.03, 0.525, z1], [0, 0.545 + h, z1 + 0.02], [0, 0.54, z0 + 0.01]], tone(back, 0.86));
  }

  // ----- neck and head -----
  const neck = bone(chest, [0, 0.47, 0.27]);
  solid(neck, [
    [0.034, 0.548, 0.2], [-0.034, 0.548, 0.2], [0.078, 0.465, 0.26], [-0.078, 0.465, 0.26], [0.058, 0.385, 0.31], [-0.058, 0.385, 0.31], [0, 0.352, 0.335],
    [0.03, 0.672, 0.425], [-0.03, 0.672, 0.425], [0.06, 0.62, 0.455], [-0.06, 0.62, 0.455], [0.03, 0.556, 0.49], [-0.03, 0.556, 0.49],
  ], C.ruff ? furs(back, ruff, ruff) : furs(back, coat, belly));
  if (C.ruff) {
    // the leader's ruff: the pale fur of the neck standing out in points over the shoulders and the breast
    for (const s of [-1, 1]) {
      for (const [y, z, out, len] of [[0.535, 0.245, 0.062, 0.1], [0.47, 0.265, 0.092, 0.115], [0.4, 0.3, 0.078, 0.1]]) {
        solid(neck, [[s * (out - 0.012), y + 0.034, z + 0.05], [s * out, y - 0.03, z + 0.06], [s * (out - 0.04), y, z + 0.08], [s * (out + 0.022), y - 0.022, z - len]], tone(ruff, 0.9 + rng() * 0.12));
      }
    }
    solid(neck, [[0.04, 0.39, 0.345], [-0.04, 0.39, 0.345], [0, 0.41, 0.4], [0, 0.3, 0.3]], tone(ruff, 0.92));
  }
  const head = bone(neck, [0, 0.615, 0.455]);
  const mask = shade(C.mask);
  solid(head, [
    [0.044, 0.678, 0.425], [-0.044, 0.678, 0.425], [0.068, 0.63, 0.43], [-0.068, 0.63, 0.43], [0.044, 0.565, 0.455], [-0.044, 0.565, 0.455],
    [0.05, 0.674, 0.52], [-0.05, 0.674, 0.52], [0.07, 0.612, 0.53], [-0.07, 0.612, 0.53], [0.032, 0.63, 0.578], [-0.032, 0.63, 0.578], [0.044, 0.556, 0.54], [-0.044, 0.556, 0.54],
  ], (ny, cx, cy) => (cy < 0.6 ? C.muzzle : ny > 0.3 ? mask : coat));
  // the muzzle, long: its underside is the roof of the mouth
  solid(head, [
    [0.035, 0.626, 0.555], [-0.035, 0.626, 0.555], [0.04, 0.562, 0.55], [-0.04, 0.562, 0.55],
    [0.025, 0.604, 0.7], [-0.025, 0.604, 0.7], [0.027, 0.563, 0.705], [-0.027, 0.563, 0.705],
  ], (ny) => (ny < -0.6 ? C.mouth : ny > 0.4 ? mask : C.muzzle));
  solid(head, [[0.018, 0.608, 0.698], [-0.018, 0.608, 0.698], [0.016, 0.584, 0.722], [-0.016, 0.584, 0.722], [0, 0.612, 0.724], [0.014, 0.572, 0.704], [-0.014, 0.572, 0.704]], C.nose);
  for (const s of [-1, 1]) {
    // a cheek: the fur of the jaw standing out behind the mouth, the breadth of a wolf's face
    solid(head, [[s * 0.068, 0.618, 0.53], [s * 0.044, 0.556, 0.54], [s * 0.1, 0.57, 0.468], [s * 0.07, 0.535, 0.448], [s * 0.062, 0.635, 0.44], [s * 0.04, 0.58, 0.47]], C.ruff ? tone(C.ruff, 0.97) : C.muzzle);
    // a yellow eye, set aslant under a dark brow
    put(head, box(0.012, 0.02, 0.024, 0, 0, 0).rotateZ(s * -0.5).rotateY(s * 0.62).translate(s * 0.053, 0.641, 0.549), C.eye, false);
    solid(head, [[s * 0.047, 0.668, 0.53], [s * 0.066, 0.648, 0.535], [s * 0.05, 0.652, 0.566], [s * 0.04, 0.655, 0.545]], tone(mask, 0.55), false);
    // an upper fang (shut, it is inside the lower jaw)
    solid(head, [[s * 0.019, 0.566, 0.672], [s * 0.019, 0.566, 0.692], [s * 0.012, 0.566, 0.682], [s * 0.018, 0.538, 0.684]], C.tooth, false);
  }
  // the ears, pricked: each on a joint of its own (the leader's left is torn short, its tip gone)
  const ears = [-1, 1].map((s) => {
    const at = [s * 0.047, 0.668, 0.468];
    const ear = bone(head, at);
    ear.rotation.order = 'YXZ';
    const short = torn && s > 0;
    const tip = short ? [at[0] + s * 0.014, at[1] + 0.05, at[2] - 0.004] : [at[0] + s * 0.02, at[1] + 0.09, at[2] - 0.008];
    const base = [[at[0] - s * 0.03, at[1] - 0.004, at[2] + 0.016], [at[0] + s * 0.036, at[1] - 0.014, at[2] + 0.002], [at[0] + s * 0.004, at[1] - 0.004, at[2] - 0.03]];
    if (short) {
      // what is left of it: torn down the middle, a prong standing either side of the rent
      solid(ear, [base[0], base[2], [at[0], at[1] - 0.004, at[2]], [at[0] - s * 0.02, at[1] + 0.078, at[2] - 0.004]], C.ear);
      solid(ear, [base[1], base[2], [at[0], at[1] - 0.004, at[2]], [at[0] + s * 0.032, at[1] + 0.04, at[2] - 0.006]], C.ear);
    } else {
      solid(ear, [...base, tip], C.ear);
      // its hollow, pale, facing forward
      solid(ear, [[at[0] - s * 0.017, at[1] + 0.008, at[2] + 0.016], [at[0] + s * 0.022, at[1] + 0.002, at[2] + 0.008], [tip[0] - s * 0.002, tip[1] - 0.028, tip[2] + 0.008], [at[0], at[1] + 0.02, at[2] + 0.002]], C.earIn, false);
    }
    return ear;
  });
  // the lower jaw, on its hinge: its top is the floor of the mouth, and its fangs stand up into the muzzle
  const jaw = bone(head, [0, 0.558, 0.512]);
  solid(jaw, [
    [0.038, 0.559, 0.515], [-0.038, 0.559, 0.515], [0.034, 0.532, 0.512], [-0.034, 0.532, 0.512],
    [0.023, 0.561, 0.692], [-0.023, 0.561, 0.692], [0.019, 0.54, 0.688], [-0.019, 0.54, 0.688], [0, 0.531, 0.6],
  ], (ny) => (ny > 0.6 ? C.mouth : belly));
  for (const s of [-1, 1]) solid(jaw, [[s * 0.016, 0.558, 0.662], [s * 0.016, 0.558, 0.68], [s * 0.008, 0.558, 0.671], [s * 0.015, 0.584, 0.672]], C.tooth, false);
  solid(jaw, [[0.013, 0.561, 0.56], [-0.013, 0.561, 0.56], [0, 0.566, 0.655], [0, 0.569, 0.6]], 0xb0625a, false); // its tongue

  // ----- the legs -----
  // Each is three joints from the trunk down — fore: shoulder, elbow, wrist; hind: hip, stifle, hock — and the
  // paw is the last one's. Where each joint stands, and the spot under the paw, are handed on to the animator.
  const legs = [];
  const toes = tone(leg, 0.62);
  const paw = (b, x, z0, z1) => {
    // the paw, its toes to the front (z0 its heel, z1 its toes): the toes' own faces are darker
    solid(b, [
      [x + 0.027, 0, z0], [x - 0.027, 0, z0], [x + 0.035, 0, z1 - 0.022], [x - 0.035, 0, z1 - 0.022], [x + 0.02, 0, z1], [x - 0.02, 0, z1],
      [x + 0.024, 0.046, z0 + 0.012], [x - 0.024, 0.046, z0 + 0.012], [x + 0.025, 0.03, z1 - 0.03], [x - 0.025, 0.03, z1 - 0.03],
    ], (ny, cx, cy, cz, nx, nz) => (nz > 0.45 && cz > z1 - 0.03 ? toes : leg));
  };
  for (const s of [-1, 1]) {
    const x = s * 0.078;
    const root = [x, 0.46, 0.21];
    const knee = [x, 0.285, 0.135];
    const ankle = [x, 0.1, 0.2];
    const top = bone(rig, root);
    // the shoulder and the upper arm, lying along the chest
    solid(top, [...ring(x + s * 0.008, 0.5, 0.205, 0.022, 0.06, 5), ...ring(x + s * 0.012, 0.4, 0.175, 0.03, 0.075, 6), ...ring(x + s * 0.004, 0.29, 0.14, 0.032, 0.045, 5), [x, 0.275, 0.088]], (ny) => (ny > 0.55 ? back : coat));
    const mid = bone(top, knee);
    solid(mid, [...ring(x, 0.305, 0.14, 0.03, 0.04, 5), ...ring(x, 0.1, 0.2, 0.023, 0.027, 5)], leg);
    const low = bone(mid, ankle);
    solid(low, [...ring(x, 0.118, 0.2, 0.024, 0.028, 5), ...ring(x, 0.05, 0.215, 0.026, 0.03, 5)], leg);
    paw(low, x, 0.18, 0.272);
    legs.push({ top, mid, low, fore: true, side: s, root, knee, ankle, sole: [x, 0, 0.226], tip: 0.046 });
  }
  for (const s of [-1, 1]) {
    const x = s * 0.082;
    const root = [x, 0.445, -0.3];
    const knee = [x, 0.3, -0.215];
    const ankle = [x, 0.155, -0.345];
    const top = bone(rig, root);
    // the haunch: the round of the thigh down to the stifle
    solid(top, [...ring(x - s * 0.004, 0.505, -0.315, 0.024, 0.085, 5), ...ring(x + s * 0.01, 0.41, -0.285, 0.036, 0.105, 6), ...ring(x + s * 0.004, 0.305, -0.24, 0.034, 0.055, 5), [x, 0.3, -0.172]], (ny) => (ny > 0.55 ? back : coat));
    const mid = bone(top, knee);
    solid(mid, [...ring(x, 0.315, -0.225, 0.032, 0.048, 5), ...ring(x, 0.155, -0.345, 0.021, 0.027, 5), [x, 0.17, -0.388]], leg);
    const low = bone(mid, ankle);
    solid(low, [...ring(x, 0.17, -0.348, 0.021, 0.026, 5), ...ring(x, 0.05, -0.322, 0.025, 0.03, 5)], leg);
    paw(low, x, -0.35, -0.252);
    legs.push({ top, mid, low, fore: false, side: s, root, knee, ankle, sole: [x, 0, -0.3], tip: 0.048 });
  }

  // ----- the brush: two lengths, hanging -----
  const dn = [0, -0.8, -0.6];
  const along = (k) => [0, 0.47 + dn[1] * k, -0.445 + dn[2] * k];
  const tail = bone(hips, along(0));
  solid(tail, [...loop(along(-0.02), dn, 0.03, 0.03, 5), ...loop(along(0.12), dn, 0.05, 0.05, 6, 0.3), ...loop(along(0.2), dn, 0.056, 0.056, 6)], furs(back, coat, coat));
  const tailEnd = bone(tail, along(0.2));
  solid(tailEnd, [...loop(along(0.19), dn, 0.055, 0.055, 6), ...loop(along(0.31), dn, 0.046, 0.046, 6, 0.3)], furs(back, coat, coat));
  solid(tailEnd, [...loop(along(0.3), dn, 0.046, 0.046, 6, 0.3), along(0.4)], C.tip);

  return {
    parts: { chest, hips, neck, head, jaw, ears, tail: [tail, tailEnd], crest: hackles },
    legs,
    mid: MID,
  };
}

// ---------- the boar ----------
// A wedge of an animal: all shoulder and head, the back falling away from a
// high hump to narrow quarters, on short legs; a long straight head carried
// low, small eyes, two pale tusks curling up beside the snout; black bristles
// in a ridge down its spine that stand when it is roused; a thin tail with a
// tuft. 0.62 at the shoulder and 1.35 long as it is drawn.
const BOAR_COAT = {
  coat: 0x4b4037, // the flanks: dark, dusty brown
  back: 0x2b2420, // the back and the bristles, near black
  belly: 0x55483c,
  leg: 0x2a231f,
  head: 0x3b322c,
  snout: 0x574a40,
  disc: 0x7d6459, // the end of its snout
  jowl: 0x6c5f51, // the grizzled hair of the jaw
  ear: 0x2e2723,
  eye: 0xd9a53e,
  tusk: 0xeadfc4,
  hoof: 0x17120f,
  mouth: 0x4a1f1c,
};

function drawBoar(rig, C, rng) {
  const { bone, put, solid } = pen();
  const shade = (hex) => tone(hex, 0.95 + rng() * 0.1);
  const furs = (top, side, under) => (ny) => (ny > 0.45 ? top : ny < -0.4 ? under : side);
  const coat = shade(C.coat);
  const back = shade(C.back);
  const belly = shade(C.belly);
  const leg = shade(C.leg);

  // ----- the trunk -----
  const MID = [0, 0.4, -0.06];
  const chest = bone(rig, MID);
  solid(chest, [
    ...sec(0.41, [[0.06, 0.565], [0.135, 0.455], [0.125, 0.31], [0.05, 0.225]]),
    ...sec(0.25, [[0.07, 0.62], [0.168, 0.5], [0.178, 0.35], [0.12, 0.215], [0, 0.18]]),
    ...sec(0.05, [[0.07, 0.6], [0.172, 0.48], [0.182, 0.34], [0.12, 0.208], [0, 0.175]]),
    ...sec(-0.16, [[0.06, 0.555], [0.156, 0.45], [0.162, 0.33], [0.1, 0.22], [0, 0.2]]),
  ], furs(back, coat, belly));
  const hips = bone(chest, MID);
  solid(hips, [
    ...sec(-0.1, [[0.06, 0.558], [0.15, 0.45], [0.156, 0.33], [0.09, 0.224]]),
    ...sec(-0.35, [[0.058, 0.52], [0.146, 0.43], [0.15, 0.31], [0.08, 0.232], [0, 0.222]]),
    ...sec(-0.53, [[0.05, 0.485], [0.124, 0.4], [0.12, 0.3], [0.05, 0.25]]),
    ...sec(-0.625, [[0.03, 0.43], [0.07, 0.365], [0.03, 0.295]]),
  ], furs(back, coat, belly));

  // the bristles: a ridge of them from the neck over the hump, which stands when it is roused (the joint is
  // scaled), and a lower one on down the back
  const bristle = tone(back, 0.8);
  const spike = (b, z0, z1, base, top, w = 0.034) => solid(b, [[w, base, z0], [-w, base, z0], [w * 0.85, base, z1], [-w * 0.85, base, z1], [0, top, z1 - 0.012], [0, base + (top - base) * 0.35, z0 + 0.006]], bristle);
  const crest = bone(chest, [0, 0.52, 0.12]);
  for (const [z0, z1, top] of [[0.44, 0.35, 0.69], [0.36, 0.27, 0.73], [0.28, 0.185, 0.735], [0.195, 0.1, 0.72], [0.11, 0.015, 0.7], [0.025, -0.07, 0.675], [-0.06, -0.15, 0.645]]) spike(crest, z0, z1, 0.53, top);
  for (const [z0, z1, base, top] of [[-0.12, -0.22, 0.52, 0.585], [-0.21, -0.31, 0.5, 0.565], [-0.3, -0.4, 0.485, 0.545]]) spike(hips, z0, z1, base, top, 0.028);

  // ----- neck and head: one long cone from the shoulders to the snout's end -----
  const neck = bone(chest, [0, 0.42, 0.34]);
  solid(neck, [
    ...sec(0.33, [[0.06, 0.575], [0.136, 0.46], [0.126, 0.31], [0.05, 0.23]]),
    ...sec(0.5, [[0.055, 0.532], [0.117, 0.44], [0.105, 0.315], [0.045, 0.25]]),
  ], furs(back, coat, belly));
  spike(neck, 0.53, 0.43, 0.52, 0.6, 0.03);
  const head = bone(neck, [0, 0.42, 0.45]);
  const skull = shade(C.head);
  solid(head, [
    ...sec(0.46, [[0.055, 0.526], [0.116, 0.44], [0.1, 0.318]]),
    ...sec(0.6, [[0.045, 0.441], [0.079, 0.376], [0.07, 0.3]]),
    ...sec(0.742, [[0.03, 0.353], [0.043, 0.316], [0.036, 0.282]]),
  ], (ny, cx, cy, cz) => (ny < -0.6 ? C.mouth : cz > 0.62 ? C.snout : ny > 0.45 ? back : skull));
  // the snout's end, and its nostrils
  solid(head, [[0.03, 0.353, 0.744], [-0.03, 0.353, 0.744], [0.043, 0.316, 0.75], [-0.043, 0.316, 0.75], [0.036, 0.282, 0.752], [-0.036, 0.282, 0.752], [0, 0.318, 0.764]], C.disc);
  for (const s of [-1, 1]) {
    solid(head, [[s * 0.012, 0.325, 0.759], [s * 0.026, 0.325, 0.756], [s * 0.019, 0.306, 0.759], [s * 0.019, 0.317, 0.767]], C.hoof, false);
    // the grizzled hair along the jaw
    solid(head, [[s * 0.1, 0.335, 0.47], [s * 0.118, 0.4, 0.475], [s * 0.076, 0.33, 0.585], [s * 0.082, 0.372, 0.59], [s * 0.112, 0.3, 0.5], [s * 0.07, 0.3, 0.52]], C.jowl);
    // a small eye, high on the head
    put(head, box(0.012, 0.015, 0.02, 0, 0, 0).rotateY(s * 0.3).translate(s * 0.092, 0.438, 0.548), C.eye, false);
    // a tusk: out of the jaw and up, curling back
    const t0 = [s * 0.058, 0.288, 0.652];
    const t1 = [s * 0.092, 0.345, 0.662];
    const t2 = [s * 0.084, 0.412, 0.628];
    solid(head, [[t0[0], t0[1], t0[2] - 0.02], [t0[0], t0[1], t0[2] + 0.02], [t0[0] + s * 0.024, t0[1] - 0.012, t0[2]], [t1[0] - s * 0.012, t1[1], t1[2] - 0.012], [t1[0] - s * 0.012, t1[1], t1[2] + 0.014], [t1[0] + s * 0.012, t1[1] - 0.004, t1[2]]], C.tusk);
    solid(head, [[t1[0] - s * 0.012, t1[1], t1[2] - 0.012], [t1[0] - s * 0.012, t1[1], t1[2] + 0.014], [t1[0] + s * 0.012, t1[1] - 0.004, t1[2]], t2], tone(C.tusk, 0.94));
  }
  const ears = [-1, 1].map((s) => {
    const at = [s * 0.088, 0.495, 0.475];
    const ear = bone(head, at);
    ear.rotation.order = 'YXZ';
    solid(ear, [[at[0] - s * 0.03, at[1] + 0.012, at[2] + 0.012], [at[0] + s * 0.022, at[1] - 0.03, at[2] + 0.008], [at[0], at[1] - 0.008, at[2] - 0.034], [at[0] + s * 0.04, at[1] + 0.088, at[2] - 0.018]], C.ear);
    return ear;
  });
  const jaw = bone(head, [0, 0.3, 0.49]);
  solid(jaw, [
    [0.086, 0.312, 0.48], [-0.086, 0.312, 0.48], [0.07, 0.25, 0.485], [-0.07, 0.25, 0.485],
    [0.06, 0.299, 0.6], [-0.06, 0.299, 0.6], [0.05, 0.255, 0.6], [-0.05, 0.255, 0.6],
    [0.03, 0.281, 0.716], [-0.03, 0.281, 0.716], [0.026, 0.262, 0.712], [-0.026, 0.262, 0.712],
  ], (ny) => (ny > 0.6 ? C.mouth : ny < -0.5 ? belly : skull));

  // ----- the legs: short, on small cloven hooves -----
  const legs = [];
  const hoof = (b, x, z0, z1) => solid(b, [[x + 0.03, 0, z0], [x - 0.03, 0, z0], [x + 0.034, 0, z1 - 0.02], [x - 0.034, 0, z1 - 0.02], [x, 0, z1], [x + 0.028, 0.05, z0 + 0.008], [x - 0.028, 0.05, z0 + 0.008], [x + 0.026, 0.045, z1 - 0.03], [x - 0.026, 0.045, z1 - 0.03]], C.hoof);
  for (const s of [-1, 1]) {
    const x = s * 0.116;
    const root = [x, 0.4, 0.23];
    const knee = [x, 0.245, 0.15];
    const ankle = [x, 0.075, 0.19];
    const top = bone(rig, root);
    solid(top, [...ring(x + s * 0.012, 0.47, 0.235, 0.03, 0.085, 5), ...ring(x + s * 0.02, 0.36, 0.2, 0.046, 0.1, 6), ...ring(x + s * 0.006, 0.25, 0.158, 0.044, 0.058, 5), [x, 0.232, 0.1]], (ny) => (ny > 0.6 ? back : coat));
    const mid = bone(top, knee);
    solid(mid, [...ring(x, 0.268, 0.155, 0.042, 0.052, 5), ...ring(x, 0.075, 0.19, 0.03, 0.034, 5)], leg);
    const low = bone(mid, ankle);
    solid(low, [...ring(x, 0.09, 0.19, 0.031, 0.035, 5), ...ring(x, 0.044, 0.198, 0.03, 0.034, 5)], leg);
    hoof(low, x, 0.158, 0.256);
    legs.push({ top, mid, low, fore: true, side: s, root, knee, ankle, sole: [x, 0, 0.205], tip: 0.05 });
  }
  for (const s of [-1, 1]) {
    const x = s * 0.102;
    const root = [x, 0.4, -0.38];
    const knee = [x, 0.27, -0.3];
    const ankle = [x, 0.14, -0.405];
    const top = bone(rig, root);
    solid(top, [...ring(x - s * 0.004, 0.465, -0.4, 0.03, 0.11, 5), ...ring(x + s * 0.016, 0.37, -0.37, 0.05, 0.13, 6), ...ring(x + s * 0.006, 0.275, -0.32, 0.046, 0.07, 5), [x, 0.262, -0.245]], (ny) => (ny > 0.6 ? back : coat));
    const mid = bone(top, knee);
    solid(mid, [...ring(x, 0.29, -0.31, 0.044, 0.06, 5), ...ring(x, 0.14, -0.405, 0.029, 0.034, 5), [x, 0.155, -0.45]], leg);
    const low = bone(mid, ankle);
    solid(low, [...ring(x, 0.155, -0.407, 0.029, 0.033, 5), ...ring(x, 0.044, -0.385, 0.03, 0.034, 5)], leg);
    hoof(low, x, -0.42, -0.322);
    legs.push({ top, mid, low, fore: false, side: s, root, knee, ankle, sole: [x, 0, -0.372], tip: 0.05 });
  }

  // ----- the tail: thin, with a tuft -----
  const dn = [0, -0.9, -0.436];
  const along = (k) => [0, 0.44 + dn[1] * k, -0.62 + dn[2] * k];
  const tail = bone(hips, along(0));
  solid(tail, [...loop(along(-0.02), dn, 0.016, 0.016, 4), ...loop(along(0.11), dn, 0.011, 0.011, 4, 0.4)], leg);
  const tailEnd = bone(tail, along(0.11));
  solid(tailEnd, [...loop(along(0.1), dn, 0.011, 0.011, 4, 0.4), ...loop(along(0.19), dn, 0.01, 0.01, 4)], leg);
  solid(tailEnd, [...loop(along(0.18), dn, 0.01, 0.01, 4), ...loop(along(0.23), dn, 0.022, 0.022, 4, 0.4), along(0.29)], bristle);

  return { parts: { chest, hips, neck, head, jaw, ears, tail: [tail, tailEnd], crest }, legs, mid: MID };
}

// ---------- on four legs ----------
// One animator for any beast drawn as above. Its legs are set by where its
// paws are — each bent to reach its paw, an elbow back or a stifle forward —
// and a paw on the ground is carried back under it at the pace it is going,
// the stride counted off by the ground covered: so it keeps its place on the
// ground. The trunk rides over them (the chest, and the hips hinged on it),
// and what the beast is about — at ease, alert, wound up, striking, hurt,
// dying — is so many nudges to the trunk, the neck, the head, the ears, the
// tail and the paws (the kind's own `mood`), laid over one another.
//
// B, the kind:
//   size      the drawing's scale in the world
//   shift     the drawing carried back along its length (drawing measure), so its middle is the group's
//   gait      { walkTo, top, walk, run } — see WOLF_GAIT
//   reachLeg  how far a leg's top is carried along with its paw (the shoulder blade's swing)
//   lie       how it lies dead: { spine, half, side: it falls a little to that side }
//   mood(st, c)  what it is about, written into the nudges c
function createBeast(kind, B, drawn, seed) {
  const S = B.size;
  const dice = makeRng(seed * 977 + 31);
  const between = (a, b) => a + dice() * (b - a);
  const group = new THREE.Group();
  group.name = kind;
  const rig = new THREE.Group();
  rig.scale.setScalar(S);
  rig.position.z = B.shift * S;
  group.add(rig);
  rig.add(...drawn.rig.children.slice()); // (the drawing was made on a Group of its own)
  const { parts, legs } = drawn;
  const { chest, hips, neck, head, jaw, ears, tail, crest } = parts;
  for (const o of [chest, hips, neck, head, tail[0], tail[1]]) o.rotation.order = 'YXZ';

  // one skin
  bake(rig);
  rig.traverse((o) => {
    if (o.isMesh && o.material.vertexColors) o.material = HIDE;
  });
  const skin = skinFigure(rig, HIDE);
  skin.boundingSphere.set(new THREE.Vector3(0, 0.45, 0), 1.6); // (the rig's own measure: its scale is applied after)

  // ----- the legs' numbers -----
  const MID = new THREE.Vector3(...drawn.mid);
  const feet = legs.map((leg, i) => {
    const root = new THREE.Vector3(...leg.root);
    const knee = new THREE.Vector3(...leg.knee);
    const ankle = new THREE.Vector3(...leg.ankle);
    const sole = new THREE.Vector3(...leg.sole);
    leg.top.rotation.order = 'ZXY'; // swung fore and aft, then the whole leg leaned out
    leg.low.userData.sole = [sole.x - ankle.x, sole.y - ankle.y, sole.z - ankle.z]; // (for a bench: the spot under the paw)
    return {
      leg,
      i,
      fore: leg.fore,
      side: leg.side,
      bend: leg.fore ? -1 : 1, // an elbow points back, a stifle forward
      a: root.distanceTo(knee),
      b: knee.distanceTo(ankle),
      phi1: Math.atan2(knee.z - root.z, root.y - knee.y), // each bone's lean forward from plumb, as it stands
      phi2: Math.atan2(ankle.z - knee.z, knee.y - ankle.y),
      rise: [ankle.y - sole.y, ankle.z - sole.z], // the last joint from the spot under the paw, as it stands
      tip: leg.tip, // from that spot to the paw's toes (and to its heel)
      onTrunk: root.clone().sub(MID), // the leg's top on the chest (fore) or the hips (hind)
      N: sole.clone(), // where the paw stands when it stands square
      at: root.clone(), // the leg's top, now
      toe: sole.clone(), // the spot under the paw, now
      psi: 0, // the paw's roll: + over its toes, the heel up
    };
  });
  const tmp = new THREE.Vector3();
  const m4 = new THREE.Matrix4();

  // a leg bent to put its paw at ft.toe, rolled ft.psi, from its top at ft.at
  function solve(ft) {
    const { a, b } = ft;
    const lean = Math.atan2(ft.toe.x - ft.at.x, Math.max(0.02, ft.at.y - ft.toe.y));
    const up = -(ft.toe.x - ft.at.x) * Math.sin(lean) + (ft.toe.y - ft.at.y) * Math.cos(lean);
    const [y, z] = ft.rise;
    const c = Math.cos(ft.psi);
    const s = Math.sin(ft.psi);
    // rolled, a paw turns about its toes (or back on its heel), which stay on the ground: the spot under its
    // middle is carried up and on by as much
    const tip = ft.psi >= 0 ? ft.tip : -ft.tip;
    const drop = -(up + tip * s + y * c - z * s); // down the leg's own plane to its last joint
    const dz = ft.toe.z - ft.at.z + tip * (1 - c) + y * s + z * c;
    const d = clamp(Math.hypot(drop, dz), Math.abs(a - b) + 1e-3, (a + b) * 0.999);
    const to = Math.atan2(dz, drop);
    const fold = Math.acos(clamp((a * a + d * d - b * b) / (2 * a * d), -1, 1));
    const p1 = to + ft.bend * fold;
    const p2 = Math.atan2(d * Math.sin(to) - a * Math.sin(p1), d * Math.cos(to) - a * Math.cos(p1));
    const t0 = ft.phi1 - p1;
    const t1 = ft.phi2 - p2 - t0;
    const { top, mid, low } = ft.leg;
    top.position.copy(ft.at);
    top.rotation.x = t0;
    top.rotation.z = lean;
    mid.rotation.x = t1;
    low.rotation.x = ft.psi - (t0 + t1);
  }

  // ----- what it keeps from step to step -----
  const G = B.gait;
  const st = {
    kind,
    t: between(0, 50), // its own clock: no two breathe or idle in step
    dt: 0,
    v: 0, // its pace, eased (the drawing's measure a second, + forward)
    go: 0, // 0 stood … 1 going
    run: 0, // 0 the walk … 1 the run
    phase: dice(), // the stride's clock, in strides
    alert: 0,
    windup: 0,
    cock: 0, // gathered for a blow: by the windup, or by the blow's own beginning
    attack: -1,
    hurt: 0,
    dead: 0,
    turn: 0, // how fast its owner is turning it (radians a second, eased)
    blown: 0, // winded from a run
    side: dice() < 0.5 ? -1 : 1, // the side it favours: the paw that scrapes, the way it flinches, the side it falls to
    idle: { nose: 0, look: 0, shift: 0, ear: [9, 9], wag: 9 },
    want: { nose: 0, look: 0, shift: 0 },
    timer: { nose: between(0.5, 3), look: between(1, 4), shift: between(3, 9), ear: [between(1, 5), between(1, 5)], wag: between(2, 7) },
    dice,
    between,
  };
  let lastYaw = null;
  // the nudges, emptied each step and filled by the kind's mood and the gait
  const c = {
    lift: 0, fwd: 0, sway: 0, pitch: 0, yaw: 0, roll: 0, tuck: 0, wag: 0,
    neckP: 0, neckY: 0, headP: 0, headY: 0, headR: 0, jaw: 0,
    earP: [0, 0], earOut: [0, 0], tail: 0, tailEnd: 0, tailY: 0, crest: 0,
    paw: [0, 1, 2, 3].map(() => ({ x: 0, y: 0, z: 0, psi: 0 })),
    limp: 0, // 0 the mood has the body … 1 it is let fall (dead)
  };
  function empty() {
    for (const k in c) if (typeof c[k] === 'number') c[k] = 0;
    c.earP[0] = c.earP[1] = c.earOut[0] = c.earOut[1] = 0;
    for (const p of c.paw) p.x = p.y = p.z = p.psi = 0;
  }
  const mix = { stride: 1, duty: 0.6, beats: [0, 0, 0, 0], lift: 0, crouch: 0 };

  function idling(dt) {
    const { timer, want, idle } = st;
    timer.nose -= dt;
    timer.look -= dt;
    timer.shift -= dt;
    timer.wag -= dt;
    if (timer.nose <= 0) {
      want.nose = want.nose > 0.5 ? 0 : 1; // nose to the ground a while, then up
      timer.nose = want.nose ? between(2.2, 5) : between(1.5, 4);
    }
    if (timer.look <= 0) {
      want.look = dice() < 0.3 ? 0 : between(-1, 1);
      timer.look = between(1.5, 5);
    }
    if (timer.shift <= 0) {
      want.shift = dice() < 0.4 ? 0 : between(-1, 1);
      timer.shift = between(4, 11);
    }
    if (timer.wag <= 0) {
      idle.wag = 0;
      timer.wag = between(3, 9);
    }
    for (let i = 0; i < 2; i++) {
      if ((timer.ear[i] -= dt) <= 0) {
        idle.ear[i] = 0;
        timer.ear[i] = between(1.2, 6);
      }
      idle.ear[i] += dt;
    }
    idle.wag += dt;
    idle.nose = toward(idle.nose, want.nose, 2.2, dt);
    idle.look = toward(idle.look, want.look, 2.4, dt);
    idle.shift = toward(idle.shift, want.shift, 1.2, dt);
  }

  function update(dt, s = {}) {
    dt = clamp(dt || 0, 0, 0.1);
    const speed = (Number.isFinite(s.speed) ? s.speed : 0) / S;
    const windup = clamp01(s.windup || 0);
    const attack = s.attack >= 0 ? clamp01(s.attack) : -1;
    const dead = clamp01(s.dead || 0);
    st.dt = dt;
    st.t += dt;
    st.hurt = clamp01(s.hurt || 0);
    st.dead = dead;
    st.attack = dead > 0 ? -1 : attack;
    st.windup = dead > 0 ? 0 : toward(st.windup, windup, 16, dt);
    // gathered: all the while it is wound up, and through the first of a blow that had no windup
    st.cock = dead > 0 ? 0 : toward(st.cock, Math.max(windup, attack >= 0 && attack < 0.2 ? 1 : 0), 22, dt);
    st.alert = toward(st.alert, s.alert || windup > 0 || attack >= 0 ? 1 : 0, 5, dt);
    // how its owner is turning it
    const yawNow = group.rotation.y;
    let turned = 0;
    if (lastYaw !== null && dt > 0) {
      turned = Math.atan2(Math.sin(yawNow - lastYaw), Math.cos(yawNow - lastYaw)) / dt;
      if (Math.abs(turned) > 12) turned = 0; // set down facing another way: not a turn
    }
    lastYaw = yawNow;
    st.turn = toward(st.turn, turned, 6, dt);

    // ----- the stride -----
    st.v = toward(st.v, dead > 0 ? 0 : speed, 9, dt);
    const pace = Math.abs(st.v);
    const world = pace * S;
    st.go = smooth(pace, 0.03, 0.3);
    const run = smooth(world, G.walkTo - G.band, G.walkTo + G.band);
    st.run = run * st.go;
    const kw = clamp01(world / G.walkTo);
    const kr = clamp01((world - G.walkTo) / (G.top - G.walkTo));
    mix.stride = lerp(lerp(G.walk.stride[0], G.walk.stride[1], kw), lerp(G.run.stride[0], G.run.stride[1], kr), run);
    mix.duty = lerp(lerp(G.walk.duty[0], G.walk.duty[1], kw), lerp(G.run.duty[0], G.run.duty[1], kr), run);
    mix.lift = lerp(G.walk.lift, G.run.lift, run);
    mix.crouch = lerp(G.walk.crouch, G.run.crouch, run);
    for (let i = 0; i < 4; i++) mix.beats[i] = lerp(G.walk.beats[i], G.run.beats[i], run);
    st.phase = frac(st.phase + (pace * dt) / mix.stride);
    st.blown = clamp01(st.blown + (world > G.walkTo + 1 ? dt / 6 : -dt / 5));

    // ----- what it is about -----
    if (st.alert < 0.5 && dead === 0) idling(dt);
    empty();
    B.mood(st, c);

    // the gait's own carriage of the trunk
    const go = st.go;
    const ph = st.phase;
    c.lift -= mix.crouch * go;
    if (go > 0) {
      const walk = go * (1 - run);
      const gal = go * run;
      // the walk: a little rise and fall twice a stride, the hips swung from side to side, the head nodding
      c.lift += walk * G.walk.bob * Math.cos(2 * TAU * (ph - G.walk.beats[1]));
      c.wag += walk * G.walk.wag * Math.sin(TAU * (ph - G.walk.beats[3]));
      c.yaw -= walk * G.walk.wag * 0.4 * Math.sin(TAU * (ph - G.walk.beats[3]));
      c.roll += walk * G.walk.roll * Math.sin(TAU * (ph - G.walk.beats[1]));
      c.neckP += walk * G.walk.nod * Math.cos(2 * TAU * (ph - G.walk.beats[1] - 0.06));
      // the run: one bound a stride — up in its leap, the forehand let down as the fore paws take it, the back
      // bunched as the hind paws come under and thrown open as they drive
      c.lift += gal * G.run.bob * Math.cos(TAU * (ph - G.run.leap));
      c.pitch += gal * G.run.rock * Math.cos(TAU * (ph - G.run.fore));
      c.tuck += gal * G.run.flex * Math.cos(TAU * (ph - G.run.leap - 0.02));
      c.neckP -= gal * G.run.rock * 0.7 * Math.cos(TAU * (ph - G.run.fore)); // the head held steady against it
    }
    // turned by its owner as it goes, it bends to the turn
    const bendTo = clamp(st.turn * 0.09, -0.3, 0.3) * (0.4 + 0.6 * go) * (1 - c.limp);
    c.yaw += bendTo * 0.5;
    c.wag -= bendTo;
    c.neckY += bendTo * 0.8;
    c.headY += bendTo * 0.6;

    // ----- the trunk -----
    const live = 1 - c.limp;
    const breath = Math.sin(st.t * (1.9 + 5 * st.blown + 1.5 * st.alert)) * live;
    chest.position.set(MID.x + c.sway, MID.y + c.lift, MID.z + c.fwd);
    chest.rotation.set(c.pitch, c.yaw, c.roll);
    chest.scale.set(1 + 0.014 * breath * (1 + st.blown), 1 + 0.008 * breath * (1 + st.blown), 1);
    hips.rotation.set(-c.tuck, c.wag, 0);
    chest.updateMatrix();
    hips.updateMatrix();
    m4.multiplyMatrices(chest.matrix, hips.matrix);

    // ----- the paws -----
    const dir = st.v < 0 ? -1 : 1;
    for (const ft of feet) {
      const g = ft.fore ? G.fore : G.hind;
      // a paw is down no longer than its leg can reach under it: so what it covers on the ground while it is
      // down is just what the beast covers over it
      const D = Math.min(mix.duty, g.span / mix.stride);
      const span = D * mix.stride * go;
      const p = frac(ph - mix.beats[ft.i]);
      let dz;
      let dy = 0;
      let psi = 0;
      if (p < D) {
        const u = p / D;
        dz = span * (0.5 - u);
        psi = g.roll * smooth(u, 0.62, 1) * go; // over its toes as it leaves the ground
      } else {
        // through the air: off the ground going as the ground goes, and meeting it so
        const u = (p - D) / (1 - D);
        const m = (-span * (1 - D)) / D * 0.8;
        const u2 = u * u;
        const u3 = u2 * u;
        dz = (2 * u3 - 3 * u2 + 1) * (-span / 2) + (u3 - 2 * u2 + u) * m + (3 * u2 - 2 * u3) * (span / 2) + (u3 - u2) * m;
        dy = mix.lift * go * Math.sin(Math.PI * Math.pow(u, 0.85)) * (ft.fore ? 1 : 0.85);
        psi = go * (g.roll * (1 - smooth(u, 0, 0.35)) + g.fold * bell(u, 0, 0.35, 0.5, 0.95) - 0.25 * bell(u, 0.6, 0.9, 0.95, 1.0));
      }
      const n = c.paw[ft.i];
      ft.toe.set(ft.N.x + n.x, Math.max(0, dy + n.y), ft.N.z + g.set * go + dz * dir + n.z);
      ft.psi = psi + n.psi;
      // the leg's top: where the trunk has carried it, and a little way along with its paw
      ft.at.copy(ft.onTrunk).applyMatrix4(ft.fore ? chest.matrix : m4);
      ft.at.z += clamp((ft.toe.z - ft.N.z - c.fwd) * B.reachLeg, -0.06, 0.06) * live;
      if (c.limp > 0) {
        // let fall: the paw is no longer set on the ground but hangs from its leg, a little drawn up — and, the
        // beast lying on its flank, the two legs of the upper side sink toward the ground
        const L = B.lie;
        const under = ft.side === st.side; // (it lies on the flank of its side)
        tmp.set(ft.at.x + (under ? -L.rest : L.droop) * st.side, ft.at.y - (ft.a + ft.b) * L.slack - ft.rise[0], ft.at.z + (ft.fore ? L.fore : L.hind));
        ft.toe.lerp(tmp, c.limp);
        ft.psi = lerp(ft.psi, ft.fore ? L.pawFore : L.pawHind, c.limp);
      }
      solve(ft);
    }

    // ----- neck, head, ears, tail, crest -----
    neck.rotation.set(c.neckP, c.neckY, 0);
    head.rotation.set(c.headP, c.headY, c.headR);
    jaw.rotation.x = Math.max(0, c.jaw);
    for (let i = 0; i < 2; i++) ears[i].rotation.set(c.earP[i], 0, (i ? -1 : 1) * c.earOut[i]);
    tail[0].rotation.set(c.tail, c.tailY, 0);
    tail[1].rotation.set(c.tailEnd, c.tailY * 0.8, 0);
    if (crest) crest.scale.set(1 + 0.25 * c.crest, B.crestFlat + (1 + B.crest - B.crestFlat) * c.crest, 1);

    // ----- fallen: the whole of it laid over onto its side -----
    const L = B.lie;
    const over = c.limp > 0 ? smooth(dead, 0.12, 0.8) : 0;
    const th = L.fall * over * -st.side; // (+: its top goes to its right)
    const yc = lerp(L.spine, L.half, smooth(dead, 0.0, 0.7)); // how high its spine is carried as it goes down
    rig.rotation.z = th;
    rig.position.set((L.spine * Math.sin(th) + st.side * L.aside * over) * S, (yc - L.spine * Math.cos(th)) * S, B.shift * S);
  }

  update(0);
  group.updateMatrixWorld(true);
  return {
    kind,
    group,
    radius: B.radius,
    height: B.height,
    reach: B.reach,
    update,
    flash() {
      flashRed(group, 90);
    },
  };
}

// The wolf's gaits. Speeds are the world's; lengths the drawing's (they grow with the beast).
//   walkTo  the walk up to this speed, the run past it, part each across `band` either side
//   top     the speed its run is fullest at
//   walk / run:
//     stride  the ground one whole stride covers, slowest … fastest
//     duty    the share of a stride each paw is down
//     beats   when in the stride each paw comes down: right fore, left fore, right hind, left hind
//     lift    how high a paw is carried
//     crouch  how much lower it goes
//   fore / hind: span — the most ground a paw can cover while it is down; roll — over its toes as it leaves;
//     fold — tucked up in the air; set — where its stride is centred, from where it stands
const WOLF_GAIT = {
  walkTo: 2.2,
  band: 0.45,
  top: 6.5,
  walk: { stride: [0.46, 0.8], duty: [0.68, 0.6], beats: [0.75, 1.25, 0.5, 1.0], lift: 0.055, crouch: 0.012, bob: 0.006, wag: 0.07, roll: 0.025, nod: 0.035 },
  run: { stride: [1.1, 2.0], duty: [0.42, 0.3], beats: [1.05, 1.17, 0.7, 0.8], lift: 0.13, crouch: 0.035, bob: 0.035, rock: 0.1, flex: 0.2, leap: 0.58, fore: 0.26 },
  fore: { span: 0.46, roll: 0.5, fold: 0.9, set: -0.02 },
  hind: { span: 0.5, roll: 0.55, fold: 0.5, set: 0.02 },
};

// What a wolf is about.
function wolfMood(st, c) {
  const { t, go } = st;
  const A = st.alert;
  const W = st.windup;
  const K = st.cock;
  const ease = 1 - A;
  const still = 1 - go;
  const a = st.attack;
  // its blow, a spring: gathered (to 0.16), thrown forward off its hind legs and into the air — the jaws meet at
  // 0.5, at the far end of it — then down on its fore paws (by 0.62) and back to where it stood
  const out = a < 0 ? 0 : a < 0.5 ? Math.pow(smooth(a, 0.16, 0.5), 1.4) : 1 - smooth(a, 0.62, 0.98);
  const crouch = K * (1 - out);
  const bristle = Math.max(K, a < 0 ? 0 : 1 - smooth(a, 0.7, 1));

  // at ease: head low, nosing the ground and lifting to look about; the brush hanging; an ear flicked
  const nose = st.idle.nose * still + 0.35 * go;
  c.neckP += ease * (0.38 + 0.78 * nose + 0.03 * Math.sin(t * 13) * nose);
  c.headP += ease * (-0.08 + 0.2 * nose);
  c.neckY += ease * (st.idle.look * 0.5 * (1 - nose) + 0.12 * Math.sin(t * 0.9) * nose);
  c.headY += ease * st.idle.look * 0.35 * (1 - nose);
  c.pitch += ease * 0.05 * nose;
  c.lift -= ease * 0.012 * nose;
  c.sway += ease * still * st.idle.shift * 0.012;
  c.roll += ease * still * st.idle.shift * 0.03;
  c.tail += ease * (0.03 * Math.sin(t * 1.1) + 0.3 * go);
  c.tailY += ease * (0.1 * Math.sin(t * 0.8 + 1) + 0.35 * Math.sin(st.idle.wag * 9) * Math.max(0, 1 - st.idle.wag / 1.4));
  for (let i = 0; i < 2; i++) {
    const flick = st.idle.ear[i] < 0.28 ? Math.sin((st.idle.ear[i] / 0.28) * Math.PI) : 0;
    c.earP[i] += ease * (-0.25 - 0.3 * flick);
    c.earOut[i] += ease * (0.3 + 0.25 * flick);
  }

  // alert: head up and still, ears pricked forward, the brush lifted from its hang
  c.neckP += A * (-0.1 + 0.02 * Math.sin(t * 2.3));
  c.headP += A * 0.06;
  c.tail += A * 0.35;
  for (let i = 0; i < 2; i++) c.earP[i] += A * 0.14;

  // running: the neck let out, the nose pushed forward, the brush streaming, ears laid back, mouth open when blown
  c.neckP += st.run * 0.55;
  c.headP -= st.run * 0.42;
  c.tail += st.run * (0.5 + 0.06 * Math.sin(t * 17));
  c.tailEnd += st.run * 0.25;
  for (let i = 0; i < 2; i++) c.earP[i] -= st.run * 0.5;
  c.jaw += 0.2 * st.blown * (0.6 + 0.4 * Math.sin(t * 9));

  // wound up: sunk back on its haunches, head low and level, ears flat, hackles up, lips drawn, the brush stiff
  c.lift -= crouch * 0.1;
  c.fwd -= crouch * 0.085;
  c.tuck += crouch * 0.34;
  c.pitch += crouch * 0.1;
  c.neckP += crouch * 0.62;
  c.headP -= crouch * 0.5;
  c.jaw += K * (0.16 + 0.03 * Math.sin(t * 21));
  c.crest += Math.max(bristle, 0.15 * A);
  c.tail += K * (0.25 + 0.03 * Math.sin(t * 19));
  c.tailEnd += K * 0.2;
  c.sway += W * 0.006 * Math.sin(t * 5.3);
  for (let i = 0; i < 2; i++) {
    c.earP[i] -= bristle * 1.15;
    c.earOut[i] += bristle * 0.3;
  }

  // the blow
  if (a >= 0) {
    const flyFore = bell(a, 0.2, 0.36, 0.52, 0.62);
    const flyHind = bell(a, 0.36, 0.46, 0.54, 0.63);
    const land = bell(a, 0.5, 0.61, 0.66, 0.86);
    const hop = bell(a, 0.64, 0.74, 0.84, 0.97); // hopped back to its place
    c.fwd += out * 0.27;
    c.lift += flyHind * 0.045 - land * 0.045;
    c.pitch += -0.2 * bell(a, 0.17, 0.3, 0.36, 0.5) + 0.12 * land; // the forehand up as it springs, down as it lands
    c.tuck -= 0.2 * bell(a, 0.3, 0.44, 0.54, 0.7); // its back thrown open
    c.neckP += out * 0.42;
    c.headP -= out * 0.3;
    c.jaw += a < 0.5 ? 0.85 * smooth(a, 0.1, 0.34) * (1 - smooth(a, 0.455, 0.5)) : 0.3 * bell(a, 0.56, 0.68, 0.74, 0.92);
    c.tail += out * 0.55;
    c.tailEnd += out * 0.2;
    for (let i = 0; i < 2; i++) {
      // the fore paws: off the ground and reaching, down ahead of it, and hopped back
      c.paw[i].z += out * 0.3 * smooth(a, 0.2, 0.32) + flyFore * 0.04;
      c.paw[i].y += flyFore * 0.15 + hop * 0.03;
      c.paw[i].psi += flyFore * 0.8;
      // the hind paws: driving off their toes, trailing behind it in the air, down under it again
      c.paw[i + 2].z += a < 0.5 ? (0.27 * out - 0.15) * smooth(a, 0.36, 0.48) : 0.12 * out;
      c.paw[i + 2].y += flyHind * 0.07 + hop * 0.025;
      c.paw[i + 2].psi += 0.75 * bell(a, 0.16, 0.34, 0.52, 0.64);
    }
  }

  // hurt: a flinch away from the blow — sunk and twisted, the head thrown round, a yelp, the brush clamped down
  const H = st.hurt;
  if (H > 0) {
    const sd = st.side;
    c.lift -= H * 0.05;
    c.fwd -= H * 0.05;
    c.yaw += H * 0.22 * sd;
    c.roll += H * 0.14 * sd;
    c.tuck += H * 0.25;
    c.neckP += H * 0.1;
    c.neckY += H * 0.55 * sd;
    c.headP -= H * 0.35;
    c.headR += H * 0.3 * sd;
    c.jaw += H * 0.5;
    c.tail -= H * 0.75;
    c.tailEnd -= H * 0.5;
    for (let i = 0; i < 2; i++) c.earP[i] -= H * 0.9;
  }

  // dying: its legs go, it rolls onto its side, the head falls
  const D = st.dead;
  if (D > 0) {
    const sd = -st.side;
    const gone = smooth(D, 0, 0.45);
    for (const k of ['lift', 'fwd', 'sway', 'pitch', 'yaw', 'roll', 'tuck', 'wag', 'neckP', 'neckY', 'headP', 'headY', 'headR', 'jaw', 'tail', 'tailEnd', 'tailY', 'crest']) c[k] *= 1 - gone;
    for (let i = 0; i < 2; i++) {
      c.earP[i] = lerp(c.earP[i], -0.6, gone);
      c.earOut[i] = lerp(c.earOut[i], 0.3, gone);
    }
    c.limp = smooth(D, 0.05, 0.6);
    const down = smooth(D, 0.35, 0.95);
    c.neckP += 0.5 * gone + 0.1 * down;
    c.neckY += 0.34 * down * sd;
    c.headP += -0.2 * gone;
    c.headY += 0.1 * down * sd;
    c.headR += 0.25 * down * sd;
    c.jaw += 0.3 * gone;
    c.tail += 0.1 * gone;
    c.tailY += 0.3 * down * sd;
    c.tuck += 0.12 * gone;
  }
}

const WOLF = {
  size: 1,
  shift: -0.08,
  radius: 0.38,
  height: 0.78,
  reach: 0.9,
  gait: WOLF_GAIT,
  reachLeg: 0.3,
  crest: 1.1, // how far its hackles stand, over their drawn height
  crestFlat: 0.3, // and how they lie when they do not
  lie: { spine: 0.44, half: 0.095, fall: 1.5, aside: 0.16, rest: 0.03, droop: 0.1, slack: 0.86, fore: 0.07, hind: -0.03, pawFore: 0.5, pawHind: 0.35 },
  mood: wolfMood,
  draw: (rig, rng) => drawWolf(rig, WOLF_COAT, rng),
};
const ALPHA = {
  ...WOLF,
  size: 1.25,
  radius: 0.46,
  height: 0.97,
  reach: 1.1,
  draw: (rig, rng) => drawWolf(rig, ALPHA_COAT, rng, { torn: true }),
};

const BOAR_GAIT = {
  walkTo: 2.2,
  band: 0.45,
  top: 9,
  walk: { stride: [0.36, 0.62], duty: [0.66, 0.58], beats: [0.75, 1.25, 0.5, 1.0], lift: 0.04, crouch: 0.008, bob: 0.006, wag: 0.05, roll: 0.03, nod: 0.03 },
  run: { stride: [0.95, 2.1], duty: [0.4, 0.26], beats: [1.04, 1.14, 0.68, 0.78], lift: 0.1, crouch: 0.02, bob: 0.04, rock: 0.13, flex: 0.07, leap: 0.56, fore: 0.25 },
  fore: { span: 0.34, roll: 0.35, fold: 0.7, set: -0.01 },
  hind: { span: 0.38, roll: 0.4, fold: 0.4, set: 0.02 },
};

// What a boar is about.
function boarMood(st, c) {
  const { t, go } = st;
  const A = st.alert;
  const W = st.windup;
  const K = st.cock;
  const ease = 1 - A;
  const still = 1 - go;
  const sd = st.side;
  const a = st.attack;
  // its blow, a toss of the tusks: the head dropped and turned aside (to 0.3), then thrown up and across with a
  // heave of the shoulders — the tusks pass their mark at 0.5, rising — on to the top of the toss (0.64), and down
  const dip = a < 0 ? 0 : bell(a, 0, 0.24, 0.32, 0.5);
  const toss = a < 0 ? 0 : smooth(a, 0.36, 0.7) * (1 - smooth(a, 0.76, 1));
  const surge = a < 0 ? 0 : a < 0.5 ? Math.pow(smooth(a, 0.18, 0.5), 1.3) : 1 - smooth(a, 0.62, 0.98);
  const low = K * (1 - smooth(a, 0.3, 0.5)); // its head held low, till the toss takes it
  const roused = Math.max(K, a < 0 ? 0 : 1 - smooth(a, 0.75, 1));

  // at ease: rooting — its snout in the earth, shoved and swept about — and lifting its head to chew and listen
  const root = st.idle.nose * still;
  c.pitch += ease * 0.12 * root;
  c.lift -= ease * 0.02 * root;
  c.neckP += ease * (0.1 + 0.42 * root);
  c.headP += ease * (0.04 + root * (0.46 + 0.07 * Math.sin(t * 7.3) * Math.sin(t * 1.9)));
  c.headY += ease * (root * 0.2 * Math.sin(t * 1.7) + (1 - root) * st.idle.look * 0.3);
  c.neckY += ease * (1 - root) * st.idle.look * 0.25;
  c.fwd += ease * root * 0.012 * Math.sin(t * 7.3);
  c.jaw += ease * (1 - root) * still * 0.09 * Math.max(0, Math.sin(t * 7));
  c.sway += ease * still * st.idle.shift * 0.012;
  c.roll += ease * still * st.idle.shift * 0.025;
  c.tail += ease * 0.08 * Math.sin(t * 1.3);
  c.tailY += ease * (0.25 * Math.sin(t * 2.1) + 0.8 * Math.sin(st.idle.wag * 14) * Math.max(0, 1 - st.idle.wag / 0.9));
  c.tailEnd += ease * 0.2 * Math.sin(t * 2.7);
  for (let i = 0; i < 2; i++) {
    const flick = st.idle.ear[i] < 0.24 ? Math.sin((st.idle.ear[i] / 0.24) * Math.PI) : 0;
    c.earP[i] += ease * (-0.1 - 0.5 * flick);
    c.earOut[i] += ease * (0.25 + 0.2 * flick);
  }

  // alert: head up and square to what it has heard, ears forward, bristles lifting, the tail straight up
  c.neckP -= A * (0.2 - 0.015 * Math.sin(t * 2.6));
  c.headP -= A * 0.2;
  c.tail += A * 1.9;
  c.tailEnd += A * 0.3;
  c.crest += 0.4 * A;
  for (let i = 0; i < 2; i++) c.earP[i] += A * 0.35;

  // charging: head down a little and thrust out, ears back
  c.neckP += st.run * 0.16;
  c.headP += st.run * 0.06;
  c.tailEnd += st.run * 0.08 * Math.sin(t * 23);
  for (let i = 0; i < 2; i++) c.earP[i] -= st.run * 0.5;
  c.jaw += 0.1 * st.blown * (0.5 + 0.5 * Math.sin(t * 10));

  // wound up: head lowered, weight thrown onto its forehand, bristles on end, champing — and a forefoot raking
  // the ground
  c.neckP += low * 0.32;
  c.headP += low * 0.34;
  c.pitch += low * 0.07;
  c.fwd += low * 0.03;
  c.lift -= low * 0.012;
  c.crest += 0.6 * roused;
  c.jaw += K * 0.1 * Math.max(0, Math.sin(t * 15));
  c.headR += W * 0.05 * Math.sin(t * 4.8);
  for (let i = 0; i < 2; i++) c.earP[i] -= roused * 0.75;
  if (W > 0) {
    const q = frac(t * 2.4);
    const paw = c.paw[sd > 0 ? 1 : 0];
    if (q < 0.42) {
      const u = q / 0.42; // down, and dragged back through the dirt
      paw.z += W * (0.085 - 0.17 * u);
      paw.psi += W * 0.35 * u;
    } else {
      const u = (q - 0.42) / 0.58; // lifted and brought forward again
      paw.z += W * (-0.085 + 0.17 * smooth(u, 0, 1));
      paw.y += W * 0.075 * Math.sin(Math.PI * u);
      paw.psi += W * (0.35 * (1 - u) + 0.5 * Math.sin(Math.PI * u));
    }
    c.sway -= W * 0.012 * sd;
  }

  // the blow
  if (a >= 0) {
    c.fwd += surge * 0.37;
    c.pitch += 0.08 * dip - 0.13 * toss;
    c.lift += 0.03 * toss - 0.015 * dip;
    c.neckP += 0.3 * dip - 0.5 * toss;
    c.headP += 0.3 * dip - 0.62 * toss;
    c.headY += sd * (0.3 * dip - 0.3 * toss);
    c.headR += sd * (0.22 * dip - 0.2 * toss);
    c.neckY += sd * (0.12 * dip - 0.14 * toss);
    c.yaw += sd * (0.06 * dip - 0.08 * toss);
    c.jaw += 0.22 * bell(a, 0.3, 0.42, 0.6, 0.8);
    const hopF = bell(a, 0.2, 0.3, 0.38, 0.48) + bell(a, 0.62, 0.72, 0.84, 0.97);
    const hopH = bell(a, 0.42, 0.5, 0.56, 0.66) + bell(a, 0.66, 0.76, 0.88, 0.99);
    for (let i = 0; i < 2; i++) {
      c.paw[i].z += 0.37 * surge * (a < 0.5 ? smooth(a, 0.2, 0.44) : 1);
      c.paw[i].y += 0.045 * hopF;
      c.paw[i + 2].z += 0.26 * surge * (a < 0.5 ? smooth(a, 0.4, 0.5) : 1);
      c.paw[i + 2].y += 0.035 * hopH;
      c.paw[i + 2].psi += 0.4 * bell(a, 0.2, 0.36, 0.44, 0.54);
    }
  }

  // hurt: a squeal — flung back on its haunches, the head wrenched aside
  const H = st.hurt;
  if (H > 0) {
    c.lift -= H * 0.03;
    c.fwd -= H * 0.07;
    c.tuck += H * 0.2;
    c.pitch -= H * 0.06;
    c.yaw += H * 0.14 * sd;
    c.roll += H * 0.1 * sd;
    c.neckP -= H * 0.25;
    c.neckY += H * 0.4 * sd;
    c.headP -= H * 0.2;
    c.headR += H * 0.25 * sd;
    c.jaw += H * 0.4;
    c.tail -= H * 1.2;
    for (let i = 0; i < 2; i++) c.earP[i] -= H * 0.8;
  }

  // dying: its legs go, it rolls onto its side, the head falls
  const D = st.dead;
  if (D > 0) {
    const gone = smooth(D, 0, 0.45);
    for (const k of ['lift', 'fwd', 'sway', 'pitch', 'yaw', 'roll', 'tuck', 'wag', 'neckP', 'neckY', 'headP', 'headY', 'headR', 'jaw', 'tail', 'tailEnd', 'tailY', 'crest']) c[k] *= 1 - gone;
    for (let i = 0; i < 2; i++) {
      c.earP[i] = lerp(c.earP[i], -0.5, gone);
      c.earOut[i] = lerp(c.earOut[i], 0.3, gone);
    }
    c.limp = smooth(D, 0.05, 0.6);
    const down = smooth(D, 0.35, 0.95);
    c.neckP += 0.2 * gone;
    c.neckY -= 0.16 * down * sd;
    c.headP += 0.12 * gone;
    c.headR -= 0.2 * down * sd;
    c.jaw += 0.2 * gone;
    c.tail += 0.3 * gone;
    c.tuck += 0.08 * gone;
  }
}

const BOAR = {
  size: 1.35, // the GREAT boar: chest-high to a man (a common one is drawn at 1)
  shift: -0.03,
  radius: 0.84,
  height: 1.03,
  reach: 1.45,
  gait: BOAR_GAIT,
  reachLeg: 0.3,
  crest: 0.3, // its bristles stand to this much over their drawn height
  crestFlat: 0.72,
  lie: { spine: 0.5, half: 0.17, fall: 1.5, aside: 0.2, rest: 0.03, droop: 0.12, slack: 0.9, fore: 0.05, hind: -0.03, pawFore: 0.3, pawHind: 0.2 },
  mood: boarMood,
  draw: (rig, rng) => drawBoar(rig, BOAR_COAT, rng),
};

const BEASTS = { wolf: WOLF, alpha: ALPHA, boar: BOAR };

// ---------- the men ----------
// The bandits, their chief and the village's militia are the village's own
// man (folk/man.js) — the same jointed figure, in other clothes, with a
// weapon — folded into one skin as the householders are, his kit with him.
// What moves him is this file's own: a stride for a man who runs and fights
// (the village's animator walks him at a villager's pace), his hands solved to
// where his weapon is wanted, and a body that is a handful of held poses — at
// ease, on guard, wound up, the blow, its follow-through, fallen — passed
// between as his owner asks.
const M = MAN;
const V3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const Y_DOWN = V3(0, -1, 0);
const X_LEFT = V3(1, 0, 0);
const Z_FWD = V3(0, 0, 1);
const STEEL = 0xa3a5a6;
const IRON = 0x4b4b50;
const RUSTY = 0x75665a;
const ASH = 0xa98e63;
const OAK = 0x55402d;
const HIDE_LEATHER = 0x5d3c27;
// a round bar along y: r0 at y0, r1 at y1
const bar = (r0, r1, y0, y1, seg = 6) => new THREE.CylinderGeometry(r1, r0, y1 - y0, seg).translate(0, (y0 + y1) / 2, 0);
const slab = (w, h, d, x, y, z) => new THREE.BoxGeometry(w, h, d).translate(x, y, z);
const pressed = (m, z) => ((m.scale.z = z), m);

// A weapon is drawn along +y from the fist at its origin, its edge toward +z.
const WEAPONS = {
  // a cudgel: a knotted club of oak, studded
  club(g) {
    g.add(mesh(bar(0.017, 0.024, -0.09, 0.36), OAK));
    g.add(mesh(bar(0.028, 0.052, 0.34, 0.5), tone(OAK, 0.9)));
    g.add(mesh(bar(0.052, 0.038, 0.5, 0.6), tone(OAK, 0.8)));
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2 + 0.4;
      g.add(mesh(slab(0.024, 0.024, 0.024, Math.sin(a) * 0.048, 0.45 + (i % 2) * 0.08, Math.cos(a) * 0.048), IRON, { shadow: false }));
    }
  },
  // a falchion: a short broad blade with one edge, heavy toward its clipped point
  falchion(g) {
    g.add(mesh(new THREE.SphereGeometry(0.024, 5, 4).translate(0, -0.095, 0), IRON));
    g.add(mesh(bar(0.016, 0.016, -0.085, 0.05, 5), HIDE_LEATHER));
    g.add(mesh(slab(0.03, 0.022, 0.13, 0, 0.06, 0.005), IRON));
    g.add(mesh(hull([[0.007, 0.07, -0.022], [-0.007, 0.07, -0.022], [0, 0.07, 0.03], [0.007, 0.5, -0.022], [-0.007, 0.5, -0.022], [0, 0.44, 0.078], [0, 0.57, 0.03], [0, 0.61, -0.018]]), STEEL));
  },
  // a wood-axe, off somebody's chopping block
  axe(g) {
    g.add(mesh(bar(0.017, 0.015, -0.12, 0.56), ASH));
    g.add(mesh(hull([[0.02, 0.44, -0.035], [-0.02, 0.44, -0.035], [0.02, 0.52, -0.035], [-0.02, 0.52, -0.035], [0.012, 0.455, 0.05], [-0.012, 0.455, 0.05], [0.012, 0.515, 0.05], [-0.012, 0.515, 0.05], [0, 0.4, 0.15], [0, 0.565, 0.14]]), IRON));
    g.add(mesh(hull([[0.005, 0.41, 0.142], [-0.005, 0.41, 0.142], [0, 0.4, 0.158], [0, 0.565, 0.148], [0.005, 0.555, 0.134], [-0.005, 0.555, 0.134]]), STEEL, { shadow: false }));
  },
  // an arming sword: wheel pommel, straight cross, a tapering blade
  sword(g) {
    g.add(mesh(new THREE.SphereGeometry(0.028, 6, 4).translate(0, -0.105, 0), RUSTY));
    g.add(mesh(bar(0.016, 0.016, -0.09, 0.05, 5), HIDE_LEATHER));
    g.add(mesh(slab(0.03, 0.024, 0.2, 0, 0.06, 0), IRON));
    g.add(mesh(hull([[0, 0.07, 0.028], [0, 0.07, -0.028], [0.008, 0.07, 0], [-0.008, 0.07, 0], [0, 0.6, 0.018], [0, 0.6, -0.018], [0.006, 0.6, 0], [-0.006, 0.6, 0], [0, 0.72, 0]]), STEEL));
  },
  // a spear: an ash shaft taller than a man, a leaf of iron at its end (the fist 0.8 up it from the butt)
  spear(g) {
    g.add(mesh(bar(0.015, 0.013, -0.8, 0.95), ASH));
    g.add(mesh(bar(0.018, 0.012, 0.92, 1.0, 5), IRON));
    g.add(mesh(hull([[0, 0.99, 0], [0.007, 1.035, 0], [-0.007, 1.035, 0], [0, 1.045, 0.034], [0, 1.045, -0.034], [0, 1.15, 0]]), STEEL));
  },
};
// a round shield of boards, iron-bound, its face toward +z: two dull red bars painted across it, one above the boss
// and one below (never two bands crossed: there is no cross on anything in this game — the owner, 2026-12-07)
function shieldKit(g) {
  g.add(mesh(new THREE.CylinderGeometry(0.29, 0.29, 0.03, 12).rotateX(Math.PI / 2), 0x8b6b43));
  g.add(mesh(new THREE.CylinderGeometry(0.302, 0.302, 0.018, 12).rotateX(Math.PI / 2).translate(0, 0, -0.008), IRON));
  g.add(mesh(new THREE.SphereGeometry(0.075, 6, 3, 0, TAU, 0, Math.PI / 2).rotateX(Math.PI / 2).translate(0, 0, 0.012), RUSTY));
  for (const s of [-1, 1]) g.add(mesh(slab(0.44, 0.05, 0.008, 0, s * 0.135, 0.017), 0x6e2f25, { shadow: false })); // (0.44 across: inside the boards' edge at that height)
}
// a kettle hat: an iron crown and a broad brim sloping down all round
function kettleHat(g, colour) {
  g.add(mesh(new THREE.SphereGeometry(0.17, 8, 3, 0, TAU, 0, Math.PI / 2).scale(1, 0.8, 1.03).translate(0, 0.232, -0.008), colour));
  g.add(mesh(new THREE.CylinderGeometry(0.17, 0.25, 0.05, 10).translate(0, 0.232, -0.008), tone(colour, 0.84)));
}
// a coat over his tunic — a quilted jack, a mail shirt, a leather jerkin: over his chest, his shoulders and his
// hips, the tunic's sleeves left showing (sleeves: the coat's own, to the elbow)
function coat(rig, colour, { quilt = 0, bands = 0, skirt = 0.19, sleeves = false } = {}) {
  kit(rig, rig.chest, (g) => {
    g.add(pressed(mesh(new THREE.CylinderGeometry(0.181, 0.161, 0.33, 10), colour, { y: 0.16 }), 0.745));
    g.add(pressed(mesh(new THREE.CylinderGeometry(0.106, 0.21, 0.09, 10), tone(colour, 0.95), { y: 0.358 }), 0.8));
    // a jack's quilting: seams down it, before and behind
    for (let i = 0; i < quilt; i++) {
      const x = (i / (quilt - 1) - 0.5) * 0.24;
      const z = 0.745 * Math.sqrt(0.172 * 0.172 - x * x) + 0.001;
      for (const s of [-1, 1]) g.add(mesh(slab(0.009, 0.3, 0.008, x, 0.165, s * z), tone(colour, 0.76), { shadow: false }));
    }
    // mail: its rows
    for (let i = 0; i < bands; i++) g.add(pressed(mesh(new THREE.CylinderGeometry(0.183 - 0.012 * (1 - i / bands), 0.182 - 0.014 * (1 - i / bands), 0.014, 10), tone(colour, 0.78), { y: 0.06 + (i * 0.24) / Math.max(1, bands - 1) }), 0.75));
  });
  kit(rig, rig.body, (g) => {
    g.add(pressed(mesh(new THREE.CylinderGeometry(0.172, 0.172 + skirt * 0.19, skirt, 10), colour, { y: 0.065 - skirt / 2 }), 0.8));
    g.add(pressed(mesh(new THREE.CylinderGeometry(0.173 + skirt * 0.19, 0.175 + skirt * 0.19, 0.022, 10), tone(colour, 0.78), { y: 0.065 - skirt }), 0.8));
  });
  if (sleeves) for (const arm of rig.arms) kit(rig, arm.upper, (g) => g.add(mesh(new THREE.CylinderGeometry(0.066, 0.06, 0.17, 8), tone(colour, 0.94), { y: -0.075 })));
}
// pieces put together on a Group of their own, folded, and worn as the figure's own cloth: so the whole man, his
// hat and his weapon with him, is one skin
function kit(rig, parent, build) {
  const g = new THREE.Group();
  build(g);
  bake(g);
  g.traverse((o) => {
    if (o.isMesh && o.material.vertexColors) o.material = rig.cloth;
  });
  parent.add(g);
  return g;
}

// ----- a man's poses -----
// A pose is where his hips are carried and how they and his chest are turned, where his two hands are (from the
// hip joint's middle, in the frame of his feet: x to his left, y up, z the way he faces — so his right hand
// hangs at about [-0.24, 0.05, 0.03]), which way his weapon points (D), which way his shield faces (N), how far up
// the shaft from his right hand his left has hold of it (grip: 0, it is his right hand's alone), and each foot's
// place from where it stands square: [aside, lifted, forward, its pitch — toes down —, its turn].
const POSE0 = {
  bx: 0, by: 0, bz: 0, lean: 0, twist: 0, roll: 0, bend: 0, turn: 0, tilt: 0, headP: 0, headY: 0, headR: 0, grip: 0,
  R: [-0.235, 0.05, 0.03], L: [0.235, 0.05, 0.03], D: [0, -1, 0], N: [1, 0, 0.1],
  fR: [0, 0, 0, 0, 0], fL: [0, 0, 0, 0, 0],
};
const pose = (p) => ({ ...POSE0, ...p });
const newPose = () => {
  const o = {};
  for (const k in POSE0) o[k] = typeof POSE0[k] === 'number' ? POSE0[k] : POSE0[k].slice();
  return o;
};
// out = a → b by k (out may be a)
function mixPose(out, a, b, k) {
  for (const key in POSE0) {
    const A = a[key];
    const B = b[key];
    if (typeof A === 'number') out[key] = A + (B - A) * k;
    else for (let i = 0; i < A.length; i++) out[key][i] = A[i] + (B[i] - A[i]) * k;
  }
  return out;
}
const FOOTED = { fL: [0.01, 0, 0.13, 0, 0.12], fR: [-0.02, 0, -0.11, 0, -0.5] }; // on guard: left foot forward

// one weapon in the right hand, swung down from over the shoulder (the bandits; and the chief, behind his shield)
const CUT = {
  ease: pose({ R: [-0.25, 0.06, 0.05], D: [0.12, -0.8, 0.58], bend: 0.07, headP: 0.07, N: [1, 0, 0.12], L: [0.25, 0.06, 0.04] }),
  guard: pose({ R: [-0.2, 0.2, 0.26], D: [0.2, 0.86, 0.47], L: [0.2, 0.24, 0.24], N: [0.3, 0.05, 0.95], turn: -0.3, twist: -0.15, by: -0.04, lean: 0.06, bend: 0.06, ...FOOTED }),
  windup: pose({ R: [-0.32, 0.72, -0.14], D: [-0.2, 0.5, -0.84], L: [0.16, 0.34, 0.3], N: [0.2, 0.1, 0.97], turn: -0.65, twist: -0.25, bz: -0.05, by: -0.05, lean: -0.02, bend: -0.08, ...FOOTED }),
  impact: pose({ R: [-0.02, 0.32, 0.56], D: [0.12, -0.42, 0.9], L: [0.27, 0.12, -0.02], N: [0.85, 0, 0.5], turn: 0.5, twist: 0.15, bz: 0.14, by: -0.07, lean: 0.16, bend: 0.2, fL: [0.01, 0, 0.17, 0, 0.12], fR: [-0.02, 0, -0.11, 0.5, -0.4] }),
  follow: pose({ R: [0.14, 0.08, 0.42], D: [0.35, -0.82, 0.45], L: [0.3, 0.1, -0.08], N: [0.9, 0, 0.4], turn: 0.75, twist: 0.2, bz: 0.16, by: -0.09, lean: 0.2, bend: 0.28, fL: [0.01, 0, 0.17, 0, 0.12], fR: [-0.02, 0, -0.11, 0.6, -0.4] }),
  dead: pose({ R: [-0.46, 0.3, -0.07], D: [-0.55, 0.83, 0], L: [0.42, 0.0, -0.06], N: [0.1, 0, 1], bend: -0.04, turn: 0.12, headP: -0.12, headY: 0.55, fR: [-0.07, 0, -0.07, 0.55, -0.5], fL: [0.05, 0.13, -0.02, 0.45, 0.45] }),
  // the blow's way from wound up to its mark: over the top (the hand's, and the weapon's own turning)
  arcR: [-0.3, 1.05, 0.3],
  arcD: [0, 1.7, 1.0],
};
// a spear in both hands, thrust
const THRUST = {
  ease: pose({ R: [-0.27, 0.2, 0.1], D: [0.02, 1, 0.03], bend: 0.04, headP: 0.04 }), // stood at his side, its butt on the ground
  guard: pose({ R: [-0.16, 0.2, -0.08], D: [0.1, 0.06, 0.99], grip: 0.38, turn: -0.5, twist: -0.2, by: -0.04, lean: 0.05, fL: [0.01, 0, 0.16, 0, 0.1], fR: [-0.02, 0, -0.12, 0, -0.55] }),
  windup: pose({ R: [-0.2, 0.28, -0.3], D: [0.08, 0.02, 1], grip: 0.4, turn: -0.8, twist: -0.3, bz: -0.07, by: -0.06, lean: -0.03, fL: [0.01, 0, 0.16, 0, 0.1], fR: [-0.02, 0, -0.12, 0, -0.55] }),
  impact: pose({ R: [-0.06, 0.36, 0.32], D: [0.03, -0.05, 1], grip: 0.2, turn: -0.05, twist: 0.05, bz: 0.16, by: -0.1, lean: 0.2, bend: 0.12, fL: [0.01, 0, 0.26, 0, 0.1], fR: [-0.02, 0, -0.12, 0.5, -0.45] }),
  follow: pose({ R: [-0.06, 0.35, 0.34], D: [0.03, -0.06, 1], grip: 0.2, turn: 0, twist: 0.06, bz: 0.17, by: -0.11, lean: 0.21, bend: 0.13, fL: [0.01, 0, 0.26, 0, 0.1], fR: [-0.02, 0, -0.12, 0.55, -0.45] }),
  dead: pose({ R: [-0.44, 0.28, -0.07], D: [-0.3, 0.95, 0], L: [0.42, 0.02, -0.06], bend: -0.04, turn: -0.1, headP: -0.12, headY: -0.5, fR: [-0.06, 0.1, -0.02, 0.45, -0.45], fL: [0.07, 0, -0.07, 0.55, 0.5] }),
};

// A man's stride (his own measure: lengths as he was built, speeds over them).
const MAN_GAIT = {
  walkTo: 2.2,
  band: 0.4,
  top: 4.5,
  span: 0.58, // the most ground a foot can cover while it is down
  walk: { stride: [0.7, 1.15], duty: [0.64, 0.56], lift: 0.07, drop: 0.025, lean: 0.05, bob: 0.012, swing: 0.1 },
  run: { stride: [1.3, 2.0], duty: [0.4, 0.3], lift: 0.17, drop: 0.05, lean: 0.2, bob: 0.03, swing: 0.17 },
};
const FEET_X = [-0.1, 0.1];
const BALL = 0.09; // the ball of his foot ahead of his ankle, and his heel behind it
const HEEL = 0.055;

function createFighter(kind, F, seed, lookAsked) {
  const dice = makeRng(seed * 613 + 17);
  const between = (a, b) => a + dice() * (b - a);
  // a number: a row of the kind's own looks (taken round); a string: a row of the duelists' table (F is DUELIST)
  const looks = F.looks;
  const L = typeof lookAsked === 'string' ? DUELISTS[lookAsked] : looks[((Math.round(lookAsked) % looks.length) + looks.length) % looks.length];
  const rig = buildMan({ pads: false, palm: false, overcoat: !!(L.jerkin || L.jack || F.shield), ...L.man });
  for (const k of ['leggett', 'handful', 'rod', 'hook', 'shouldered']) rig[k].removeFromParent(); // the thatcher's things
  F.dress(rig, L, dice);
  const weapon = kit(rig, rig.chest, WEAPONS[L.weapon]);
  const shield = F.shield ? kit(rig, rig.chest, shieldKit) : null;
  const S = F.scale;
  const POSES = F.poses;
  const G = MAN_GAIT;

  const group = new THREE.Group();
  group.name = kind;
  const fall = new THREE.Group(); // what lays him out, dead
  group.add(fall);
  rig.group.scale.setScalar(S);
  fall.add(rig.group);
  group.updateMatrixWorld(true);
  skinFigure(rig.group, rig.cloth);

  const { body, legs, chest, arms, head, eyes } = rig;
  body.rotation.order = 'YXZ';
  chest.rotation.order = 'YXZ';
  head.rotation.order = 'YXZ';
  const v = V3();
  const w = V3();
  const aim = V3();
  const knee = V3();
  const pole = V3();
  const handR = V3();
  const handL = V3();
  const elbowL = V3();
  const dir = V3();
  const edge = V3();
  const across = V3();
  const q = new THREE.Quaternion();
  const qi = new THREE.Quaternion();
  const qbInv = new THREE.Quaternion();
  const qcInv = new THREE.Quaternion();
  const qInv = new THREE.Quaternion(); // from the frame of his feet into his chest's
  const euler = new THREE.Euler(0, 0, 0, 'YXZ');
  const basis = new THREE.Matrix4();
  // two bones from `root` to `target` (both in the parent's frame), the middle joint bent toward `bend` (man.js)
  function solve(upper, lower, a, b, root, target, bend) {
    aim.copy(target).sub(root);
    const d = clamp(aim.length(), Math.abs(a - b) + 0.01, a + b - 0.004);
    if (aim.lengthSq() < 1e-8) aim.set(0, -1, 0);
    aim.normalize();
    const along = (a * a - b * b + d * d) / (2 * d);
    const off = Math.sqrt(Math.max(0, a * a - along * along));
    pole.copy(bend).addScaledVector(aim, -bend.dot(aim));
    if (pole.lengthSq() < 1e-8) pole.set(0, 0, 1);
    pole.normalize();
    knee.copy(aim).multiplyScalar(along).addScaledVector(pole, off);
    q.setFromUnitVectors(Y_DOWN, w.copy(knee).normalize());
    upper.quaternion.copy(q);
    knee.multiplyScalar(-1).addScaledVector(aim, d).normalize();
    qi.copy(q).invert();
    lower.quaternion.setFromUnitVectors(Y_DOWN, knee.applyQuaternion(qi));
  }
  const ELBOW = [V3(-0.5, -0.75, -0.45), V3(0.5, -0.75, -0.45)];
  const KNEE = [V3(-0.15, 0, 1), V3(0.15, 0, 1)];
  const hipAt = [V3(-M.hipX, 0, 0), V3(M.hipX, 0, 0)];
  for (const leg of legs) leg.foot.userData.sole = [0, -M.ankle, 0]; // (for a bench: the spot under his ankle)
  // where an arm's hand has come to (and its elbow), in the chest's frame
  function handOf(i, out, elbowOut) {
    const { upper, fore } = arms[i];
    v.set(0, -M.upperArm, 0).applyQuaternion(upper.quaternion).add(upper.position);
    if (elbowOut) elbowOut.copy(v);
    q.copy(upper.quaternion).multiply(fore.quaternion);
    return out.set(0, -M.forearm, 0).applyQuaternion(q).add(v);
  }

  const st = {
    t: between(0, 40),
    v: 0,
    phase: dice(),
    alert: 0,
    windup: 0,
    cock: 0,
    side: dice() < 0.5 ? -1 : 1,
    look: 0,
    lookTo: 0,
    lookIn: between(1, 4),
    shift: 0,
    shiftTo: 0,
    shiftIn: between(2, 6),
    blinkIn: between(1, 4),
    blink: 0,
  };
  const P = newPose();
  const Q = newPose();
  const T = newPose();

  function update(dt, s = {}) {
    dt = clamp(dt || 0, 0, 0.1);
    const speed = Number.isFinite(s.speed) ? s.speed / S : 0;
    const windup = clamp01(s.windup || 0);
    const dead = clamp01(s.dead || 0);
    const hurt = clamp01(s.hurt || 0);
    const a = dead > 0 || !(s.attack >= 0) ? -1 : clamp01(s.attack);
    st.t += dt;
    const t = st.t;
    st.windup = dead > 0 ? 0 : toward(st.windup, windup, 16, dt);
    // wound up: all the while his owner holds him so, and through a blow's own beginning if it had no windup
    st.cock = dead > 0 ? 0 : toward(st.cock, Math.max(windup, a >= 0 && a < 0.5 ? 1 : 0), 24, dt);
    st.alert = toward(st.alert, s.alert || windup > 0 || a >= 0 ? 1 : 0, 6, dt);

    // ----- his stride -----
    st.v = toward(st.v, dead > 0 ? 0 : speed, 10, dt);
    const pace = Math.abs(st.v);
    const go = smooth(pace, 0.04, 0.35);
    const run = smooth(pace, G.walkTo - G.band, G.walkTo + G.band);
    const kw = clamp01(pace / G.walkTo);
    const kr = clamp01((pace - G.walkTo) / (G.top - G.walkTo));
    const stride = lerp(lerp(G.walk.stride[0], G.walk.stride[1], kw), lerp(G.run.stride[0], G.run.stride[1], kr), run);
    const duty = Math.min(lerp(lerp(G.walk.duty[0], G.walk.duty[1], kw), lerp(G.run.duty[0], G.run.duty[1], kr), run), G.span / stride);
    st.phase = frac(st.phase + (pace * dt) / stride);
    const ph = st.phase;
    const gait = (k) => lerp(G.walk[k], G.run[k], run);

    // ----- at his ease, his own small doings -----
    if (dead === 0) {
      if ((st.lookIn -= dt) <= 0) {
        st.lookTo = dice() < 0.35 ? 0 : between(-1, 1);
        st.lookIn = between(1.5, 5);
      }
      if ((st.shiftIn -= dt) <= 0) {
        st.shiftTo = between(-1, 1);
        st.shiftIn = between(3, 9);
      }
      if ((st.blinkIn -= dt) <= 0) {
        st.blink = 0.13;
        st.blinkIn = between(1.6, 5.5);
      }
    }
    st.look = toward(st.look, st.lookTo, 2.5, dt);
    st.shift = toward(st.shift, st.shiftTo, 1.1, dt);
    st.blink = Math.max(0, st.blink - dt);

    // ----- the pose he is in -----
    mixPose(P, POSES.ease, POSES.guard, st.alert);
    if (st.cock > 0.001) mixPose(P, P, POSES.windup, st.cock);
    if (a >= 0) {
      if (a < 0.5) {
        // the blow, gathering pace all the way to its mark
        const k = Math.pow(clamp01((a - 0.14) / 0.36), 2.2);
        const k0 = (1 - k) * (1 - k);
        const k1 = 2 * k * (1 - k);
        const k2 = k * k;
        const I = POSES.impact;
        for (let i = 0; i < 3; i++) {
          // (a cut goes over the top, by way of arcR and arcD; a thrust goes straight)
          T.R[i] = POSES.arcR ? k0 * P.R[i] + k1 * POSES.arcR[i] + k2 * I.R[i] : P.R[i] + (I.R[i] - P.R[i]) * k;
          T.D[i] = POSES.arcD ? k0 * P.D[i] + k1 * POSES.arcD[i] + k2 * I.D[i] : P.D[i] + (I.D[i] - P.D[i]) * k;
        }
        mixPose(P, P, I, k);
        for (let i = 0; i < 3; i++) {
          P.R[i] = T.R[i];
          P.D[i] = T.D[i];
        }
      } else {
        // through it, and back to how he stood
        const u = clamp01((a - 0.5) / 0.13);
        mixPose(Q, POSES.impact, POSES.follow, 1 - (1 - u) * (1 - u));
        mixPose(P, Q, P, smooth(a, 0.62, 1));
      }
    }
    const ease = (1 - st.alert) * (dead > 0 ? 0 : 1);
    const still = 1 - go;
    // breathing; his weight shifted from foot to foot, his eyes about him; on guard, a little spring in the knees
    const breath = Math.sin(t * (1.7 + 1.2 * st.alert + 2.5 * run * go));
    P.bend += 0.012 * breath;
    P.R[1] += 0.004 * breath;
    P.L[1] += 0.004 * breath;
    P.bx += ease * still * st.shift * 0.022;
    P.roll += ease * still * st.shift * 0.03;
    P.tilt -= ease * still * st.shift * 0.03;
    P.headY += ease * st.look * 0.6;
    P.by += st.alert * still * 0.007 * Math.sin(t * 3.3);
    P.R[1] += st.windup * 0.006 * Math.sin(t * 21);
    // hurt: knocked back — his chest thrown back, his head with it, a hand flung up
    if (hurt > 0) {
      P.bz -= 0.07 * hurt;
      P.by -= 0.04 * hurt;
      P.lean -= 0.1 * hurt;
      P.bend -= 0.2 * hurt;
      P.turn += 0.3 * hurt * st.side;
      P.tilt += 0.1 * hurt * st.side;
      P.headP -= 0.3 * hurt;
      P.L[1] += 0.14 * hurt;
      P.L[0] += 0.08 * hurt;
      P.R[2] -= 0.08 * hurt;
    }
    // dead: his knees go, and he is thrown down on his back
    const gone = dead > 0 ? smooth(dead, 0.08, 0.7) : 0;
    if (dead > 0) {
      mixPose(P, P, POSES.dead, gone);
      P.by -= 0.14 * bell(dead, 0, 0.22, 0.34, 0.7);
      P.bend += 0.3 * bell(dead, 0, 0.2, 0.3, 0.6);
    }

    // ----- the stride's own carriage of him -----
    const live = 1 - gone;
    if (go > 0) {
      const walk = go * (1 - run) * live;
      const gal = go * run * live;
      P.by -= go * live * gait('drop');
      P.by -= walk * G.walk.bob * Math.cos(2 * TAU * ph) + gal * G.run.bob * Math.cos(2 * TAU * (ph - duty / 2));
      P.lean += go * live * gait('lean');
      const sw = go * live * Math.cos(TAU * ph); // + as his right foot comes down ahead
      P.twist += 0.1 * sw;
      P.turn -= 0.2 * sw;
      const arm = gait('swing') * sw;
      P.L[2] += arm * (P.grip > 0.05 ? 0.2 : 1);
      P.L[1] += Math.abs(arm) * 0.35 + 0.08 * gal * (P.grip > 0.05 ? 0 : 1);
      P.R[2] -= arm * 0.35;
      P.roll += 0.03 * go * live * Math.sin(TAU * ph);
    }

    // ----- hips, chest, head -----
    body.position.set(P.bx, M.hip + P.by, P.bz);
    body.rotation.set(P.lean, P.twist, P.roll);
    chest.rotation.set(P.bend, P.turn, P.tilt);
    // his head keeps to what he faces, whatever his shoulders do
    head.rotation.set(clamp(P.headP - 0.6 * (P.lean + P.bend) * live, -0.7, 0.7), clamp(P.headY - 0.85 * (P.twist + P.turn) * live, -1.2, 1.2), P.headR);
    eyes.scale.y = dead > 0.3 || st.blink > 0 ? 0.12 : 1;
    qbInv.copy(body.quaternion).invert();
    qcInv.copy(chest.quaternion).invert();
    qInv.copy(qcInv).multiply(qbInv);

    // ----- his feet -----
    const span = duty * stride * go;
    const back = st.v < 0 ? -1 : 1;
    for (let i = 0; i < 2; i++) {
      const f = i ? P.fL : P.fR;
      const p = frac(ph + i * 0.5);
      let dz = 0;
      let lift = 0;
      let pitch = 0;
      if (go > 0) {
        if (p < duty) {
          const u = p / duty; // down: carried back under him at his own pace — on its heel, flat, then off its toes
          dz = span * (0.5 - u);
          pitch = go * (-0.28 * (1 - smooth(u, 0, 0.22)) * (1 - 0.6 * run) + (0.5 + 0.2 * run) * smooth(u, 0.6, 1));
        } else {
          const u = (p - duty) / (1 - duty); // through the air: leaving the ground as the ground goes, and meeting it so
          const m = ((-span * (1 - duty)) / duty) * 0.8;
          const u2 = u * u;
          const u3 = u2 * u;
          dz = (2 * u3 - 3 * u2 + 1) * (-span / 2) + (u3 - 2 * u2 + u) * m + (3 * u2 - 2 * u3) * (span / 2) + (u3 - u2) * m;
          lift = gait('lift') * go * Math.sin(Math.PI * Math.pow(u, 0.8));
          pitch = go * ((0.5 + 0.2 * run) * (1 - smooth(u, 0, 0.3)) + (0.5 + 0.5 * run) * bell(u, 0, 0.3, 0.45, 0.8) - 0.28 * (1 - 0.6 * run) * smooth(u, 0.75, 1));
        }
      }
      const th = pitch * live + f[3];
      // the spot on the ground under his ankle; rolled, the foot turns on its ball (or back on its heel)
      const gx = FEET_X[i] * lerp(1, 0.65, run * go) + f[0];
      const gz = M.footZ + f[2] * lerp(still, 1, gone) + dz * back * live;
      const gy = lift * live + f[1];
      const c = Math.cos(th);
      const sn = Math.sin(th);
      const piv = th >= 0 ? BALL : -HEEL;
      v.set(gx, gy + M.ankle * c + piv * sn, gz + piv * (1 - c) + M.ankle * sn);
      // into the hips' frame, and the leg bent to it
      v.sub(body.position).applyQuaternion(qbInv);
      const { thigh, shin, foot } = legs[i];
      solve(thigh, shin, M.thigh, M.shin, hipAt[i], v, KNEE[i]);
      q.copy(body.quaternion).multiply(thigh.quaternion).multiply(shin.quaternion).invert();
      foot.quaternion.copy(q).multiply(qi.setFromEuler(euler.set(th, f[4] * lerp(still, 1, gone), 0)));
    }

    // ----- his hands, and what is in them -----
    dir.set(P.D[0], P.D[1], P.D[2]).normalize();
    v.set(P.R[0], P.R[1], P.R[2]).applyQuaternion(qbInv).sub(chest.position).applyQuaternion(qcInv);
    solve(arms[0].upper, arms[0].fore, M.upperArm, M.forearm, arms[0].upper.position, v, ELBOW[0]);
    handOf(0, handR);
    v.set(P.L[0], P.L[1], P.L[2]).applyQuaternion(qbInv).sub(chest.position).applyQuaternion(qcInv);
    if (P.grip > 0.02) {
      // his left hand on the shaft, ahead of his right
      w.copy(dir).applyQuaternion(qInv).multiplyScalar(P.grip).add(handR);
      v.lerp(w, smooth(P.grip, 0.02, 0.16));
    }
    solve(arms[1].upper, arms[1].fore, M.upperArm, M.forearm, arms[1].upper.position, v, ELBOW[1]);
    // the weapon: in his right fist, pointed as the pose has it, its edge leading the way it is swung
    edge.crossVectors(X_LEFT, dir);
    if (edge.lengthSq() < 0.02) edge.crossVectors(dir, Z_FWD);
    edge.normalize();
    across.crossVectors(dir, edge);
    weapon.position.copy(handR);
    weapon.quaternion.setFromRotationMatrix(basis.makeBasis(across, dir, edge)).premultiply(qInv);
    if (shield) {
      // the shield: on his left forearm, its face turned as the pose has it
      handOf(1, handL, elbowL);
      dir.set(P.N[0], P.N[1], P.N[2]).normalize();
      shield.quaternion.setFromUnitVectors(Z_FWD, dir).premultiply(qInv);
      shield.position.copy(elbowL).lerp(handL, 0.6).addScaledVector(dir.applyQuaternion(qInv), 0.05);
    }

    // ----- fallen: turned over backward about his hips, and let down onto the ground -----
    if (dead > 0) {
      const th = -(Math.PI / 2 - 0.04) * Math.pow(smooth(dead, 0.06, 0.82), 1.4);
      const drop = (M.hip - F.lies) * smooth(dead, 0, 0.75);
      fall.rotation.set(th, 0.35 * st.side * smooth(dead, 0.1, 0.8), 0, 'YXZ');
      fall.position.set(0, (M.hip * (1 - Math.cos(th)) - drop) * S, -M.hip * Math.sin(th) * S * 0.75);
    } else if (fall.rotation.x !== 0) {
      fall.rotation.set(0, 0, 0);
      fall.position.set(0, 0, 0);
    }
  }

  update(0);
  group.updateMatrixWorld(true);
  return {
    kind,
    group,
    radius: F.radius,
    height: L.height ?? F.height,
    reach: F.reach,
    update,
    flash() {
      flashRed(group, 90);
    },
  };
}

// ----- who they are -----
const BANDIT = {
  scale: 1,
  radius: 0.3,
  height: 1.5,
  reach: 1.25,
  lies: 0.16, // his hips above the ground, on his back
  poses: CUT,
  // by `look`: a cudgel, a falchion, a wood-axe — and the man who carries it
  looks: [
    { weapon: 'club', man: { tunic: 0x5c5a46, hood: 0x3d4534, head: 'hood', cape: true, chin: 'short', beard: 0x3b2f25, brow: 0x2c231b, hose: 0x473d32, shoe: 0x2e251e, belt: 0x3d2a1c }, patch: 0x7a6a4c },
    { weapon: 'falchion', man: { tunic: 0x6b5140, head: 'bare', cape: false, chin: 'short', hair: 0x2d231b, beard: 0x2d231b, brow: 0x21180f, hose: 0x3e3931, shoe: 0x2e251e, belt: 0x2f2118, sleeves: 'rolled' }, jerkin: 0x4a3222, patch: 0x57422f },
    { weapon: 'axe', man: { tunic: 0x514d47, hood: 0x5b3c2c, head: 'hood', cape: true, chin: 'none', brow: 0x3a2c20, hose: 0x4e4234, shoe: 0x2e251e, belt: 0x3d2a1c }, patch: 0x6d6250 },
  ],
  dress(rig, L, dice) {
    if (L.jerkin) coat(rig, L.jerkin, { skirt: 0.12 });
    // his tunic patched, and a strap across him
    kit(rig, rig.chest, (g) => {
      if (!L.jerkin) g.add(mesh(slab(0.075, 0.085, 0.012, 0.05 - dice() * 0.1, 0.1 + dice() * 0.05, 0.121), L.patch, { shadow: false }));
      g.add(mesh(slab(0.034, 0.36, 0.012, 0, 0, 0).rotateZ(0.7).translate(0.0, 0.2, 0.128), tone(HIDE_LEATHER, 0.8), { shadow: false }));
    });
    kit(rig, rig.body, (g) => g.add(mesh(slab(0.085, 0.075, 0.012, 0, 0, 0).rotateX(-0.13).translate(-0.08 + dice() * 0.14, -0.1, 0.162), tone(L.patch, 0.9), { shadow: false })));
  },
};
const CHIEF = {
  scale: 1.12,
  radius: 0.3,
  height: 1.72,
  reach: 1.5,
  lies: 0.17,
  poses: CUT,
  shield: true,
  looks: [{ weapon: 'sword', man: { tunic: 0x5b2e25, head: 'bare', cape: false, chin: 'short', hair: 0x7a4322, beard: 0xa65f30, brow: 0x6a3a1c, hose: 0x3a3029, shoe: 0x2a211b, belt: 0x2b1d14 } }],
  dress(rig) {
    coat(rig, 0x6f6a64, { bands: 4, skirt: 0.24, sleeves: true }); // a mail shirt, gone rusty
    kit(rig, rig.head, (g) => kettleHat(g, RUSTY));
  },
};
const MILITIA = {
  scale: 1,
  radius: 0.3,
  height: 1.54,
  reach: 1.6,
  lies: 0.16,
  poses: THRUST,
  // by `look`: a kettle hat, a coif, a kettle hat — and the colours of his jack and his tunic
  looks: [
    { weapon: 'spear', jack: 0xb9a985, hat: 0x7b7d80, man: { tunic: 0x6f7a58, head: 'bare', cape: false, chin: 'none', hair: 0x5a4632, brow: 0x4a3828, hose: 0x5b4b3a } },
    { weapon: 'spear', jack: 0xa59371, hat: 0, height: 1.5, man: { tunic: 0x7e5a41, head: 'coif', cape: false, chin: 'none', hose: 0x4f4335 } },
    { weapon: 'spear', jack: 0xc3b695, hat: 0x6f6a66, man: { tunic: 0x4f6170, head: 'bare', cape: false, chin: 'short', hair: 0x8a8378, beard: 0x9a9388, brow: 0x7a7368, hose: 0x54483b } },
  ],
  dress(rig, L) {
    coat(rig, L.jack, { quilt: 6, skirt: 0.2 });
    if (L.hat) kit(rig, rig.head, (g) => kettleHat(g, L.hat));
  },
};
const FIGHTERS = { bandit: BANDIT, chief: CHIEF, militia: MILITIA };

// ----- the duelists of the Dented Helm (Martia's club; CORE-fight's, 2026-12-07, RULINGS R18, R25) -----
// A man's body asked for with a STRING look ('duel-1' … 'duel-5': DUEL_LOOKS) is one of these, whatever kind
// he was asked as (the club asks for a 'militia', and foes.js gives him the militia's wits with other numbers).
// Each is a knight in plain mail with a surcoat over it, a device on its breast — a chevron (two bands meeting at
// the top) or two bars across, NEVER two bands crossed — an arming sword in his right hand, swung down from over
// the shoulder (CUT, the bandits' and the chief's way), and the iron-bound round shield on his left arm. None
// wears Sir Warin's own white with a red chevron. The village's militia (MILITIA.looks, numbers) is untouched.
const MAIL = 0x7d8084;
// a surcoat over his mail: a sleeveless coat of one colour on his chest and hips, its device on his breast
function surcoat(rig, colour, device, charge) {
  kit(rig, rig.chest, (g) => {
    g.add(pressed(mesh(new THREE.CylinderGeometry(0.188, 0.17, 0.3, 10), colour, { y: 0.15 }), 0.76));
    // (each band a thin slab sunk into the cloth, its face just proud of it)
    if (device === 'chevron') {
      // two bands from either flank, meeting at the top of his breast (an inverted V): a band `len` long, turned
      // by `a`, has its upper end at (−sin a, cos a)·len/2 — moved so that end is the apex
      const len = 0.12;
      for (const s of [-1, 1]) {
        const a = s * 0.8;
        g.add(mesh(slab(0.034, len, 0.03, 0, 0, 0).rotateZ(a).translate((Math.sin(a) * len) / 2, 0.235 - (Math.cos(a) * len) / 2, 0.13), charge, { shadow: false }));
      }
    } else {
      // two bars straight across his breast
      for (const y of [0.2, 0.12]) g.add(mesh(slab(0.17, 0.032, 0.03, 0, y, 0.13), charge, { shadow: false }));
    }
  });
  kit(rig, rig.body, (g) => {
    g.add(pressed(mesh(new THREE.CylinderGeometry(0.178, 0.222, 0.2, 10), colour, { y: -0.035 }), 0.82));
  });
}
const DUELIST = {
  scale: 1,
  radius: 0.3,
  height: 1.56,
  reach: 1.45,
  lies: 0.16,
  poses: CUT,
  shield: true,
  dress(rig, L) {
    coat(rig, MAIL, { bands: 5, skirt: 0.24, sleeves: true }); // plain mail, to his elbows and his thighs
    surcoat(rig, L.surcoat, L.device, L.charge);
  },
};
const DUELISTS = {
  'duel-1': { weapon: 'sword', surcoat: 0x3f5f8a, device: 'chevron', charge: 0xe8e2d0, man: { tunic: 0x4a4038, head: 'bare', cape: false, chin: 'none', hair: 0x3b2a1c, brow: 0x2e2115, hose: 0x3a3a3c, shoe: 0x2a211b, belt: 0x2b1d14 } },
  'duel-2': { weapon: 'sword', surcoat: 0x2f6b4a, device: 'bars', charge: 0xc9a43a, man: { tunic: 0x4f4a3e, head: 'coif', coif: MAIL, cape: false, chin: 'short', beard: 0x6a4a2c, brow: 0x5a3e24, hose: 0x3d3a33, shoe: 0x2a211b, belt: 0x2b1d14 } },
  'duel-3': { weapon: 'sword', surcoat: 0x7a2f2a, device: 'chevron', charge: 0xc9a43a, man: { tunic: 0x3e3a36, head: 'bare', cape: false, chin: 'short', hair: 0x1f1a16, beard: 0x1f1a16, brow: 0x1a1410, hose: 0x2f2c2a, shoe: 0x2a211b, belt: 0x2b1d14 } },
  'duel-4': { weapon: 'sword', surcoat: 0x5a4a6e, device: 'bars', charge: 0xe8e2d0, man: { tunic: 0x45403a, head: 'coif', coif: MAIL, cape: false, chin: 'none', brow: 0x4a3828, hose: 0x37343a, shoe: 0x2a211b, belt: 0x2b1d14 } },
  'duel-5': { weapon: 'sword', surcoat: 0x1f2a36, device: 'chevron', charge: 0xb8bcc0, height: 1.58, man: { tunic: 0x3a3836, head: 'bare', cape: false, chin: 'short', hair: 0x9a958c, beard: 0xa8a39a, brow: 0x8a857c, hose: 0x2c2c30, shoe: 0x2a211b, belt: 0x2b1d14 } },
};
export const DUEL_LOOKS = Object.keys(DUELISTS);

// A body gone from the world for good gives its buffers back. (Each is built fresh — its one
// merged skin and its skeleton are its own — and a band is built again every time he comes
// near its ground: let go without this, a ride up and down the east road would leave a band's
// worth of vertices behind it each time. The hide they wear is everyone's, and is kept.)
export function disposeFoe(body) {
  body.group.traverse((o) => {
    if (!o.isMesh) return;
    o.geometry?.dispose();
    o.skeleton?.dispose();
  });
}

export function buildFoe(kind, { seed = 1, look = 0 } = {}) {
  const F = FIGHTERS[kind];
  if (F && typeof look === 'string') {
    // one of the club's duelists (DUEL_LOOKS), in the duelists' own dress, weapon, poses and measure
    if (!Object.hasOwn(DUELISTS, look)) throw new Error(`buildFoe: no such duelist as "${look}" (${DUEL_LOOKS.join(', ')})`);
    return createFighter(kind, DUELIST, seed, look);
  }
  if (F) return createFighter(kind, F, seed, Number.isFinite(look) ? look : 0);
  const B = BEASTS[kind];
  if (!B) throw new Error(`buildFoe: no such foe as "${kind}" (${FOE_KINDS.join(', ')})`);
  const rig = new THREE.Group();
  const drawn = B.draw(rig, makeRng(seed * 7919 + 101));
  return createBeast(kind, B, { ...drawn, rig }, seed);
}
