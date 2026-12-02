import * as THREE from 'three';
import { mesh, bake, tone, hull, makeRng, smoothstep } from './meshUtils.js';
import { skinFigure } from '../folk/skin.js';

// A riding horse: a palfrey, the ambling horse a traveller buys to ride the
// long roads on. Built as the folk are (src/folk/man.js) — every joint a Group
// pivoted where the bone turns, every piece hung on the joint it moves with —
// and then folded into ONE skinned mesh (src/folk/skin.js), so a whole horse,
// saddle and bridle and all, costs a single draw call however it moves.
//
//   group ─ rig (drawn in the horse's own measure, scaled to the game's)
//            ├ body (barrel, shoulders, quarters; the saddle and its girth)
//            │  ├ neck ─ crest ─ head ─ ears ×2     (the mane rides the neck, the bridle the head)
//            │  └ dock ─ tail ─ tail's end
//            └ legs ×4: forearm | gaskin ─ cannon (knee | hock) ─ pastern and hoof
//
// He faces +z, his hooves on the ground at the group's origin. The legs hang
// from the rig, not the body, so the barrel can breathe and roll over planted
// hooves without dragging them.
//
//   buildHorse({ coat, mane, saddled, halter, graze, dips, seed }) → { group, update(dt), hold(pose), grazing, parts }
//     coat     the body's colour (0x7a4a2a a bay · 0x9a5428 chestnut · 0xb8b2a6 grey · 0x3a2a20 near black · 0xb08d5a dun)
//     mane     mane and tail; when it is darker than the coat the legs darken toward it below the knee (a bay's points)
//     saddled  saddle, blanket, girth, stirrups, breast strap and crupper; a bridle, reins over the neck
//     halter   a rope halter and a lead hanging from it (no bridle: for a horse stood in a stall or at a rail)
//     graze    at grass: head down cropping most of the time, up now and then to look about
//     dips     false keeps his head up (a horse in a stall, over its bar): he never lowers it to sniff the ground
//     seed     his own white socks and face marking, his own tempo: no two stand in step
//   update(dt)   idle life: breathing, the head dipping and lifting (or grazing), an ear flicked or turned, a
//                swish of the tail, now and then the weight shifted onto three legs, a hind hoof rested on its toe
//   hold(pose)   pin a pose ({ graze 0…1, dip 0…1, rest -1 | 0 | 1, look -1…1 }) for a bench or a cut-scene —
//                rest -1 rests his near (left, +x) hind hoof, 1 his off (right) one; look turns his head to his
//                left (+) or right (−); hold(null) lets him go back to his own idling
//   grazing      true while his head is down at the grass
//   parts        his joints, by name (body, neck, crest, head, ears, dock, tail, tailEnd, legs, skin): for a rider's
//                reins, a cut-scene, a test
//
// HORSE is his measure, for whoever stands a rider or a tether beside him.

const WITHERS = 1.24; // the game's horse: a man (1.4 to the crown of his head) can just see over his back
const S = WITHERS / 1.55; // he is drawn below at 1.55 to the withers, and scaled by this

// The drawing below is put right in two ways as it is built (every point and joint goes through PLACE):
//   SHORT  the barrel and the legs under it drawn in fore and aft — point of shoulder to point of buttock
//          about his height at the withers, as a riding horse's is — the breast and all before it carried back
//   REACH  the neck drawn out longer, the head carried with it: nothing at the withers, all of it from the
//          poll on (only on the neck, the head and what hangs from them) — he can reach the grass
const SHORT = (z) => (z <= 0.8 ? z * 0.88 : z - 0.096);
const REACH = { y: 0.1, z: 0.24 };
function PLACE(x, y, z, reach = false) {
  if (reach) {
    const f = smoothstep(z, 0.45, 1.0);
    y += REACH.y * f;
    z += REACH.z * f;
  }
  return [x, y, SHORT(z)];
}
const G = (v) => Math.round(v * S * 1000) / 1000; // in the game's units
const muzzleAt = PLACE(0, 1.3, 1.42, true);
const pollAt = PLACE(0, 1.9, 1.03, true);

export const HORSE = {
  withers: WITHERS, // the top of the withers above the ground
  length: G(muzzleAt[2] - SHORT(-1.1)), // muzzle to the fall of the tail, standing at rest (along z)
  body: G(SHORT(0.86) - SHORT(-0.99)), // point of the shoulder to point of the buttock
  width: G(0.56), // across the barrel
  back: G(1.47), // the top of his back, where the saddle sits
  seat: { y: G(1.56), z: G(SHORT(0.16)) }, // the saddle's seat (a rider's hips), from the group's origin
  stirrup: { x: G(0.3), y: G(1.0), z: G(SHORT(0.27)) }, // each iron (±x)
  muzzle: { y: G(muzzleAt[1]), z: G(muzzleAt[2]) }, // head at rest: a lead rope is tied from here
  head: { y: G(pollAt[1]), z: G(pollAt[2]) }, // the poll, between his ears
  hooves: { x: G(0.14), front: G(SHORT(0.68)), hind: G(SHORT(-0.8)) },
  // circles along his length (z, r) that keep a man off him: turn them with the horse
  collide: [{ z: G(SHORT(0.7)), r: G(0.36) }, { z: G(SHORT(0.0)), r: G(0.38) }, { z: G(SHORT(-0.7)), r: G(0.36) }],
};

// head down at the grass: how far each joint of the neck turns, the head opened out on it, the forehand let down
const GRAZE = { neck: 1.5, crest: 0.45, head: -1.4, body: 0.08 };

// One material for every horse: colour rides on the vertices, and every horse is a skin.
const HIDE = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true });

const EYE = 0x17100c;
const HOOF = 0x3a302a;
const HOOF_PALE = 0x9a8a6a;
const WHITE = 0xe9e3d3;
const LEATHER = 0x6b3a26;
const LEATHER_DARK = 0x4a281a;
const IRON = 0x55575b;
const ROPE = 0xb8a57a;
// saddle cloths: madder red, woad blue, a dull green, undyed
const CLOTHS = [0x8c3a2e, 0x3f5a78, 0x5c6a3a, 0xb59f74];

const TAU = Math.PI * 2;
const lerpHex = (a, b, k) => new THREE.Color(a).lerp(new THREE.Color(b), k).getHex();
const lum = (hex) => ((hex >> 16) & 255) * 0.3 + ((hex >> 8) & 255) * 0.59 + (hex & 255) * 0.11;

// ---------- the drawing (in his own measure: 1.55 to the withers, facing +z) ----------

// The torso, as cross-sections nose to tail: z, the top of the back and the
// belly's line there, half his width, and how each half is shaped (1 round,
// under 1 fuller, over 1 drawn up to a ridge — the withers, the breastbone).
const TORSO = [
  [0.93, 1.24, 1.02, 0.1, 1, 1], // the breast, between the shoulders
  [0.84, 1.42, 0.9, 0.17, 1.3, 0.9], // at the point of the shoulder
  [0.62, 1.53, 0.8, 0.2, 1.7, 0.8], // behind the shoulder blade
  [0.44, 1.56, 0.77, 0.235, 1.7, 0.75], // the withers, and the girth under them
  [0.22, 1.5, 0.75, 0.26, 1.2, 0.8],
  [0.0, 1.465, 0.745, 0.275, 1.0, 0.85], // the barrel, the back dipped a little
  [-0.22, 1.475, 0.78, 0.27, 0.95, 0.95],
  [-0.42, 1.5, 0.86, 0.255, 0.85, 1.0], // the loin, the flank drawn up
  [-0.62, 1.535, 0.92, 0.245, 0.75, 0.9], // the croup, broad over the points of the hips
  [-0.8, 1.5, 0.95, 0.215, 0.85, 0.85],
  [-0.93, 1.41, 1.04, 0.155, 1, 1], // the buttocks
  [-0.99, 1.31, 1.14, 0.07, 1, 1],
];

// The neck: the crest's line and the throat's, ring by ring, root to poll ([y, z] each), and its half width.
const NECK = [
  [[1.5, 0.4], [1.0, 0.8], 0.175], // buried in the shoulders
  [[1.6, 0.55], [1.13, 0.9], 0.158],
  [[1.71, 0.7], [1.28, 0.97], 0.135],
  [[1.8, 0.83], [1.42, 1.02], 0.116], // where the crest's joint turns
  [[1.855, 0.94], [1.53, 1.07], 0.102],
  [[1.875, 1.02], [1.62, 1.1], 0.094], // the throat-latch, into the head
];

// The head: the face's line (forehead to nose) and the jaw's (jowl to chin), ring by ring, and its half width.
const HEAD = [
  [[1.89, 1.03], [1.64, 1.06], 0.098, 0.8, 1.1], // the poll
  [[1.82, 1.11], [1.52, 1.09], 0.118, 0.6, 0.9], // the broad forehead over the jowl
  [[1.7, 1.2], [1.45, 1.18], 0.093, 0.7, 1.1],
  [[1.58, 1.29], [1.37, 1.26], 0.073, 0.8, 1.1], // the bridge of the nose
  [[1.47, 1.37], [1.3, 1.32], 0.077, 0.9, 0.9], // the muzzle, a little fuller
  [[1.41, 1.415], [1.3, 1.385], 0.063, 1, 0.8],
];

// the points of one cross-section, from its top T to its bottom B ([y, z] each), halfW to either side: from / to are
// how far round it runs (0 the top … π the bottom), grow scales it out from its middle (a saddle cloth over it)
function section(T, B, halfW, { top = 1, bot = 1, n = 5, from = 0, to = Math.PI, grow = 1 } = {}) {
  const pts = [];
  const my = (T[0] + B[0]) / 2;
  const mz = (T[1] + B[1]) / 2;
  for (let i = 0; i <= n; i++) {
    const a = from + ((to - from) * i) / n;
    const k = (1 - Math.cos(a)) / 2;
    const y = my + (T[0] + (B[0] - T[0]) * k - my) * grow;
    const z = mz + (T[1] + (B[1] - T[1]) * k - mz) * grow;
    const s = Math.max(0, Math.sin(a));
    const w = halfW * grow * Math.pow(s, a < Math.PI / 2 ? top : bot);
    if (w < 1e-4) pts.push([0, y, z]);
    else pts.push([w, y, z], [-w, y, z]);
  }
  return pts;
}

// the torso's cross-section at any z, blended between the rows of TORSO
function torsoAt(z) {
  let i = 0;
  while (i < TORSO.length - 2 && z < TORSO[i + 1][0]) i++;
  const a = TORSO[i];
  const b = TORSO[i + 1];
  const k = Math.min(1, Math.max(0, (z - a[0]) / (b[0] - a[0])));
  const m = (j) => a[j] + (b[j] - a[j]) * k;
  return { T: [m(1), z], B: [m(2), z], halfW: m(3), top: m(4), bot: m(5) };
}

// a level ring about (x, y, z), wx across and wz fore-and-aft: a leg's cross-section
function ringH(x, y, z, wx, wz, n = 6, turn = 0) {
  const pts = [];
  for (let i = 0; i < n; i++) {
    const a = turn + (i / n) * TAU;
    pts.push([x + Math.cos(a) * wx, y, z + Math.sin(a) * wz]);
  }
  return pts;
}

const lerp3 = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];

// ---------- one horse ----------

export function buildHorse({ coat = 0x7a4a2a, mane = 0x2a1a10, saddled = false, halter = false, graze = false, dips = true, seed = 1 } = {}) {
  const rng = makeRng(seed * 7919 + 101);
  const group = new THREE.Group();
  group.name = 'horse';
  const rig = new THREE.Group();
  rig.scale.setScalar(S);
  group.add(rig);

  // a joint: a Group at `at` (in the drawing's frame), hung from `parent`; reach: it is the neck's, or hangs from it
  const bone = (parent, at, reach = parent.userData.reach ?? false) => {
    const b = new THREE.Group();
    const [x, y, z] = PLACE(...at, reach);
    const [px, py, pz] = parent.userData.at ? PLACE(...parent.userData.at, parent.userData.reach) : [0, 0, 0];
    b.position.set(x - px, y - py, z - pz);
    b.userData.at = at;
    b.userData.reach = reach;
    parent.add(b);
    return b;
  };
  // a piece, drawn in the drawing's frame, hung on the joint it moves with
  const put = (b, geo, colour, shadow = true) => {
    const reach = b.userData.reach;
    const [x, y, z] = PLACE(...(b.userData.at ?? [0, 0, 0]), reach);
    const p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const [vx, vy, vz] = PLACE(p.getX(i), p.getY(i), p.getZ(i), reach);
      p.setXYZ(i, vx - x, vy - y, vz - z);
    }
    b.add(mesh(geo, colour, { shadow }));
  };
  const solid = (b, pts, colour, shadow = true) => put(b, hull(pts), colour, shadow);
  // A lofted run of whole cross-sections (section()'s points, from 0 to π): the skin between each pair of
  // neighbours, and a cap at either end — no inner walls where one length meets the next.
  const loop = (pts) => {
    const R = [];
    const L = [];
    for (let i = 1; i < pts.length - 1; i += 2) {
      R.push(pts[i]);
      L.push(pts[i + 1]);
    }
    return [pts[0], ...R, pts[pts.length - 1], ...L.reverse()];
  };
  const centre = (ring) => ring.reduce((m, p) => [m[0] + p[0] / ring.length, m[1] + p[1] / ring.length, m[2] + p[2] / ring.length], [0, 0, 0]);
  const facet = (out, a, b, c, toward) => {
    // wound so its face looks away from `toward` (a point inside the solid)
    const n = [(b[1] - a[1]) * (c[2] - a[2]) - (b[2] - a[2]) * (c[1] - a[1]), (b[2] - a[2]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[2] - a[2]), (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])];
    const d = n[0] * (a[0] - toward[0]) + n[1] * (a[1] - toward[1]) + n[2] * (a[2] - toward[2]);
    out.push(...a, ...(d >= 0 ? b : c), ...(d >= 0 ? c : b));
  };
  const loft = (b, rings, colours) => {
    const loops = rings.map(loop);
    const mids = loops.map(centre);
    for (let i = 0; i < loops.length - 1; i++) {
      const A = loops[i];
      const B = loops[i + 1];
      const inside = mids[i].map((v, j) => (v + mids[i + 1][j]) / 2);
      const p = [];
      for (let k = 0; k < A.length; k++) {
        const k1 = (k + 1) % A.length;
        facet(p, A[k], A[k1], B[k1], inside);
        facet(p, A[k], B[k1], B[k], inside);
      }
      // the two ends are closed, each facing out along the run
      if (i === 0) for (let k = 1; k < A.length - 1; k++) facet(p, A[0], A[k], A[k + 1], mids[1]);
      if (i === loops.length - 2) for (let k = 1; k < B.length - 1; k++) facet(p, B[0], B[k], B[k + 1], mids[i]);
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
      geo.computeVertexNormals();
      put(b, geo, typeof colours === 'function' ? colours(i) : colours);
    }
  };
  // a strap from a to b, `w` wide, its face turned toward `out` (all in the drawing's frame). Lying on him it is
  // only ever seen from outside, so it is one face standing `t` proud of where it lies; `solidStrap` makes it a
  // thin block instead, for what hangs free and is seen from both sides (the reins, the stirrups, a lead rope);
  // `ext` is how far it runs on past its ends, to meet the next length of a run
  const X = new THREE.Vector3();
  const Y = new THREE.Vector3();
  const Z = new THREE.Vector3();
  const m4 = new THREE.Matrix4();
  const strap = (b, a, c, w, t, colour, out = [0, 1, 0], solidStrap = false, ext = w * 0.6) => {
    X.set(c[0] - a[0], c[1] - a[1], c[2] - a[2]);
    const len = X.length();
    X.normalize();
    Z.set(...out).addScaledVector(X, -X.dot(Z.set(...out))).normalize();
    Y.crossVectors(Z, X);
    const geo = solidStrap ? new THREE.BoxGeometry(len + ext, w, t) : new THREE.PlaneGeometry(len + ext, w);
    const lift = solidStrap ? 0 : t / 2;
    m4.makeBasis(X, Y, Z).setPosition((a[0] + c[0]) / 2 + Z.x * lift, (a[1] + c[1]) / 2 + Z.y * lift, (a[2] + c[2]) / 2 + Z.z * lift);
    geo.applyMatrix4(m4);
    put(b, geo, colour, solidStrap);
  };
  const run = (b, pts, w, t, colour, out, solidStrap = false) => {
    for (let i = 0; i < pts.length - 1; i++) strap(b, pts[i], pts[i + 1], w, t, colour, typeof out === 'function' ? out(pts[i], pts[i + 1]) : out, solidStrap);
  };

  // ----- his colours -----
  const dark = lum(mane) < lum(coat) - 25; // a bay's or a dun's black points
  const legLow = dark ? lerpHex(coat, mane, 0.78) : tone(coat, 0.9);
  const legMid = dark ? lerpHex(coat, mane, 0.35) : tone(coat, 0.95);
  const muzzle = lerpHex(coat, lum(coat) > 150 ? 0x6a625a : 0x2c2622, 0.55);
  const belly = tone(coat, 0.93);
  const shade = tone(coat, 0.9);
  // white socks, more often behind, and a mark on his face, by his seed
  const socks = [0, 1, 2, 3].map((i) => rng() < (i < 2 ? 0.16 : 0.3));
  const stocking = socks.map((s) => s && rng() < 0.35);
  const face = ['none', 'none', 'star', 'star', 'blaze', 'strip'][Math.floor(rng() * 6)];
  const cloth = CLOTHS[Math.floor(rng() * CLOTHS.length)];

  // ----- the body -----
  const body = bone(rig, [0, 1.12, 0]);
  const rings = TORSO.map(([z, yt, yb, hw, top, bot]) => section([yt, z], [yb, z], hw, { top, bot }));
  loft(body, rings, (i) => (i === 0 ? tone(coat, 1.04) : i >= 3 && i <= 6 ? coat : i % 2 ? tone(coat, 0.97) : coat));
  // the belly's line, a shade under the flank
  for (const z of [0.2, -0.2]) {
    const t = torsoAt(z);
    solid(body, [...section(t.T, t.B, t.halfW, { top: t.top, bot: t.bot, from: 2.3, to: Math.PI, n: 3, grow: 1.01 }), ...(() => {
      const u = torsoAt(z + 0.24);
      return section(u.T, u.B, u.halfW, { top: u.top, bot: u.bot, from: 2.3, to: Math.PI, n: 3, grow: 1.01 });
    })()], belly, false);
  }
  // the shoulders: the blade sloping down to the point of the shoulder, the arm back to the elbow
  for (const s of [-1, 1]) {
    solid(body, [
      [s * 0.1, 1.52, 0.56], [s * 0.2, 1.42, 0.44], [s * 0.225, 1.22, 0.46], [s * 0.2, 1.14, 0.84], [s * 0.205, 1.0, 0.78],
      [s * 0.2, 0.84, 0.56], [s * 0.18, 0.86, 0.74], [s * 0.22, 1.02, 0.52], [s * 0.13, 1.2, 0.9], [s * 0.06, 1.0, 0.7], [s * 0.06, 1.4, 0.5],
    ], tone(coat, 1.03));
    // the quarters: the round of the hip down the back of the thigh to the gaskin, and forward to the stifle
    solid(body, [
      [s * 0.245, 1.4, -0.56], [s * 0.235, 1.33, -0.8], [s * 0.175, 1.19, -0.98], [s * 0.15, 0.96, -0.96], [s * 0.165, 0.85, -0.84],
      [s * 0.21, 0.88, -0.54], [s * 0.255, 1.14, -0.48], [s * 0.26, 1.2, -0.7], [s * 0.06, 1.0, -0.86], [s * 0.07, 0.95, -0.6], [s * 0.06, 1.34, -0.72],
    ], tone(coat, 1.02));
  }

  // ----- the legs (from the rig, not the body) -----
  const legs = [];
  // (below the knee and the hock the legs are drawn a shade stouter than life: thinner, they read as twigs)
  const legRing = (x, y, z, wx, wz, n, turn) => (y < 0.56 ? ringH(x, y, z, wx * 1.14, wz * 1.1, n, turn) : ringH(x, y, z, wx, wz, n, turn));
  // a front leg: forearm (elbow → knee), cannon (knee → fetlock), pastern and hoof
  const frontLeg = (s, i) => {
    const x = s * 0.13;
    const white = socks[i];
    const forearm = bone(rig, [x, 0.86, 0.63]);
    solid(forearm, [...legRing(x, 1.0, 0.64, 0.075, 0.12), ...legRing(x, 0.8, 0.635, 0.07, 0.1), [x, 0.82, 0.52]], tone(coat, 0.98));
    solid(forearm, [...legRing(x, 0.8, 0.635, 0.07, 0.1), ...legRing(x, 0.52, 0.64, 0.045, 0.055)], legMid);
    const cannon = bone(forearm, [x, 0.47, 0.64]);
    solid(cannon, [...legRing(x, 0.53, 0.64, 0.05, 0.058), ...legRing(x, 0.42, 0.642, 0.047, 0.056)], legLow); // the knee
    solid(cannon, [...legRing(x, 0.43, 0.638, 0.036, 0.046), ...legRing(x, 0.3, 0.635, 0.034, 0.045)], legLow);
    solid(cannon, [...legRing(x, 0.31, 0.635, 0.034, 0.045), ...legRing(x, 0.2, 0.632, 0.035, 0.046)], white && stocking[i] ? WHITE : legLow);
    const pastern = bone(cannon, [x, 0.19, 0.632]);
    solid(pastern, [...legRing(x, 0.235, 0.632, 0.04, 0.05), ...legRing(x, 0.15, 0.628, 0.043, 0.058)], white ? WHITE : legLow); // the fetlock
    solid(pastern, [...legRing(x, 0.16, 0.638, 0.034, 0.038), ...legRing(x, 0.085, 0.672, 0.04, 0.044)], white ? WHITE : legLow);
    solid(pastern, [...legRing(x, 0.088, 0.678, 0.041, 0.043, 8), ...legRing(x, 0.0, 0.69, 0.055, 0.06, 8)], white ? HOOF_PALE : HOOF);
    legs.push({ top: forearm, mid: cannon, low: pastern, hind: false, side: s });
  };
  // a hind leg: gaskin (stifle → hock), cannon (hock → fetlock), pastern and hoof
  const hindLeg = (s, i) => {
    const x = s * 0.145;
    const white = socks[i];
    const gaskin = bone(rig, [x, 0.92, -0.68]);
    solid(gaskin, [...legRing(x, 0.98, -0.72, 0.08, 0.16), ...legRing(x, 0.8, -0.79, 0.068, 0.11), [x, 0.95, -0.9]], tone(coat, 0.98));
    solid(gaskin, [...legRing(x, 0.8, -0.79, 0.068, 0.11), ...legRing(x, 0.6, -0.87, 0.048, 0.07)], legMid);
    const cannon = bone(gaskin, [x, 0.57, -0.87]);
    solid(cannon, [...legRing(x, 0.64, -0.87, 0.05, 0.07), ...legRing(x, 0.5, -0.865, 0.044, 0.062), [x, 0.6, -0.955], [x, 0.66, -0.92]], legLow); // the hock, its point behind
    solid(cannon, [...legRing(x, 0.52, -0.866, 0.038, 0.052), ...legRing(x, 0.33, -0.86, 0.035, 0.048)], legLow);
    solid(cannon, [...legRing(x, 0.34, -0.86, 0.035, 0.048), ...legRing(x, 0.2, -0.856, 0.035, 0.048)], white && stocking[i] ? WHITE : legLow);
    const pastern = bone(cannon, [x, 0.19, -0.856]);
    solid(pastern, [...legRing(x, 0.235, -0.856, 0.04, 0.052), ...legRing(x, 0.15, -0.852, 0.043, 0.058)], white ? WHITE : legLow);
    solid(pastern, [...legRing(x, 0.16, -0.846, 0.034, 0.038), ...legRing(x, 0.085, -0.812, 0.04, 0.044)], white ? WHITE : legLow);
    solid(pastern, [...legRing(x, 0.088, -0.806, 0.041, 0.043, 8), ...legRing(x, 0.0, -0.794, 0.054, 0.058, 8)], white ? HOOF_PALE : HOOF);
    legs.push({ top: gaskin, mid: cannon, low: pastern, hind: true, side: s });
  };
  frontLeg(-1, 0);
  frontLeg(1, 1);
  hindLeg(-1, 2);
  hindLeg(1, 3);

  // ----- the neck and the mane -----
  const neck = bone(body, [0, 1.4, 0.56], true);
  const crest = bone(neck, [0, 1.66, 0.89]); // the upper neck turns on the lower, so it can arch down to graze
  const nr = NECK.map(([T, B, hw]) => section(T, B, hw, { top: 1.5, bot: 1.2 }));
  loft(neck, nr.slice(0, 4), (i) => [tone(coat, 1.02), coat, tone(coat, 0.98)][i]);
  // the upper neck reaches back past its joint, so no crease opens on the crest as it bends
  const back = section(...(() => {
    const [T0, B0, h0] = NECK[2];
    const [T1, B1, h1] = NECK[3];
    return [[(T0[0] + T1[0]) / 2, (T0[1] + T1[1]) / 2], [(B0[0] + B1[0]) / 2, (B0[1] + B1[1]) / 2], (h0 + h1) / 2 - 0.004];
  })(), { top: 1.5, bot: 1.2 });
  loft(crest, [back, nr[3], nr[4], nr[5]], (i) => [tone(coat, 0.99), tone(coat, 0.99), coat][i]);
  // the jugular groove, a shade darker along the lower neck
  for (const s of [-1, 1]) solid(neck, [[s * 0.1, 1.2, 0.86], [s * 0.106, 1.24, 0.82], [s * 0.084, 1.45, 0.99], [s * 0.08, 1.48, 0.96]], shade, false);
  // the mane: a ridge along the crest, and locks falling to his right (−x) side, ragged at their ends
  const crestPts = NECK.map(([T]) => T);
  const crestAt = (k) => {
    const f = k * (crestPts.length - 1);
    const i = Math.min(crestPts.length - 2, Math.floor(f));
    const u = f - i;
    return [crestPts[i][0] + (crestPts[i + 1][0] - crestPts[i][0]) * u, crestPts[i][1] + (crestPts[i + 1][1] - crestPts[i][1]) * u];
  };
  const LOCKS = 9;
  for (let i = 0; i < LOCKS; i++) {
    const k0 = 0.12 + (i / LOCKS) * 0.86;
    const k1 = 0.12 + ((i + 1) / LOCKS) * 0.86 + 0.02;
    const [y0, z0] = crestAt(k0);
    const [y1, z1] = crestAt(k1);
    const fall = 0.17 + rng() * 0.08 - k0 * 0.04; // longest toward the withers
    const lift = 0.035;
    const pts = [
      [0.02, y0 + lift, z0], [0.02, y1 + lift, z1], [-0.035, y0 + lift * 0.6, z0], [-0.035, y1 + lift * 0.6, z1],
      [-0.1, y0 - fall * 0.55, z0 + 0.02], [-0.1, y1 - fall * 0.55, z1 + 0.02], [-0.085, y0 - fall, z0 + 0.05 + rng() * 0.03],
      [-0.03, y0 - 0.02, z0 + 0.01], [-0.03, y1 - 0.02, z1 + 0.01],
    ];
    solid(k0 < 0.6 ? neck : crest, pts, tone(mane, 0.85 + rng() * 0.3));
  }
  // the forelock and the crest's ridge between the ears are the head's

  // ----- the head -----
  const head = bone(crest, [0, 1.79, 1.05]);
  const hr = HEAD.map(([F, U, hw, top, bot]) => section(F, U, hw, { top, bot }));
  loft(head, hr, (i) => (i < 3 ? (i === 1 ? tone(coat, 1.03) : coat) : muzzle));
  // the head reaches back into the neck: hidden there while he holds it up, it fills the throat as the head
  // opens out on the neck to graze
  solid(head, [...section(...NECK[4].slice(0, 2), NECK[4][2] - 0.008, { top: 1.5, bot: 1.2 }), ...hr[0]], coat);
  // the round of the jowl, each side
  for (const s of [-1, 1]) {
    const pts = [];
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * TAU;
      for (const dx of [0.07, 0.112]) pts.push([s * dx, 1.565 + Math.sin(a) * 0.08 * (dx > 0.1 ? 0.8 : 1), 1.11 + Math.cos(a) * 0.075 * (dx > 0.1 ? 0.8 : 1)]);
    }
    solid(head, pts, tone(coat, 0.97));
    // the eye, set high and to the side, under a bony brow
    strap(head, [s * 0.103, 1.722, 1.13], [s * 0.097, 1.716, 1.166], 0.032, 0.014, EYE, [s, 0.15, 0.3]);
    strap(head, [s * 0.1, 1.748, 1.122], [s * 0.093, 1.744, 1.17], 0.016, 0.016, tone(coat, 0.86), [s, 0.6, 0.3]);
    // a nostril, opening forward and out
    strap(head, [s * 0.036, 1.375, 1.404], [s * 0.046, 1.345, 1.398], 0.024, 0.01, EYE, [s * 0.45, 0.2, 1]);
    // the line of the mouth
    strap(head, [s * 0.046, 1.314, 1.39], [s * 0.054, 1.33, 1.32], 0.01, 0.008, tone(muzzle, 0.6), [s, -0.2, 0]);
  }
  // a mark on his face: a star on the forehead, a blaze down it, or a thin strip
  if (face !== 'none') {
    const F = HEAD.map(([f]) => f);
    const fy = (k) => {
      const f = k * (F.length - 1);
      const i = Math.min(F.length - 2, Math.floor(f));
      const u = f - i;
      return [0, F[i][0] + (F[i + 1][0] - F[i][0]) * u + 0.004, F[i][1] + (F[i + 1][1] - F[i][1]) * u + 0.004];
    };
    if (face === 'star') {
      strap(head, fy(0.28), fy(0.4), 0.05, 0.008, WHITE, [0, 0.62, 0.78], false, 0);
      strap(head, fy(0.31), fy(0.37), 0.075, 0.008, WHITE, [0, 0.62, 0.78], false, 0);
    } else {
      const w = face === 'blaze' ? 0.075 : 0.04;
      const steps = face === 'blaze' ? [0.26, 0.42, 0.6, 0.78, 0.9] : [0.3, 0.45, 0.6, 0.72];
      for (let i = 0; i < steps.length - 1; i++) strap(head, fy(steps[i]), fy(steps[i + 1]), w * (1 - i * 0.1), 0.008, WHITE, [0, 0.62, 0.78], false, 0.01);
    }
  }
  // the forelock, falling between the eyes
  solid(head, [[0.035, 1.915, 1.035], [-0.035, 1.915, 1.035], [0.045, 1.84, 1.118], [-0.04, 1.83, 1.122], [0.005, 1.8, 1.14], [0.02, 1.885, 1.065], [-0.02, 1.87, 1.09]], tone(mane, 0.95));
  // the ears: on joints of their own at the poll, upright and pricked a little forward
  const ears = [-1, 1].map((s) => {
    const ear = bone(head, [s * 0.052, 1.9, 1.035]);
    ear.rotation.order = 'YXZ';
    const up = [s * 0.22, 1, 0.12];
    const L = Math.hypot(...up);
    const u = up.map((v) => v / L);
    const tip = [s * 0.052 + u[0] * 0.15, 1.9 + u[1] * 0.15, 1.035 + u[2] * 0.15];
    const mid = (k, w, d) => {
      const c = [s * 0.052 + u[0] * 0.15 * k, 1.9 + u[1] * 0.15 * k, 1.035 + u[2] * 0.15 * k];
      return [[c[0] + w, c[1], c[2] - d], [c[0] - w, c[1], c[2] - d], [c[0], c[1], c[2] - d * 2.2], [c[0] + w * 0.7, c[1], c[2] + d * 0.5], [c[0] - w * 0.7, c[1], c[2] + d * 0.5]];
    };
    solid(ear, [...mid(0, 0.027, 0.018), ...mid(0.5, 0.031, 0.02), tip], tone(coat, 0.95));
    // the hollow of it, facing forward
    solid(ear, [lerp3([s * 0.052, 1.9, 1.035], tip, 0.12).map((v, j) => v + [0, 0, 0.011][j]), [s * 0.052 + 0.017, 1.915, 1.047], [s * 0.052 - 0.017, 1.915, 1.047], lerp3([s * 0.052, 1.9, 1.035], tip, 0.8).map((v, j) => v + [0, 0, 0.005][j])], tone(coat, 0.55), false);
    return ear;
  });

  // ----- the tail: the dock, and the hair falling from it in two lengths -----
  const dock = bone(body, [0, 1.43, -0.95]);
  solid(dock, [...ringH(0, 1.45, -0.94, 0.05, 0.05, 6), ...ringH(0, 1.33, -1.02, 0.048, 0.05, 6), [0, 1.49, -0.96]], tone(mane, 1.0));
  const tail = bone(dock, [0, 1.33, -1.02]);
  solid(tail, [...ringH(0, 1.37, -1.0, 0.055, 0.06, 7), ...ringH(0, 1.15, -1.07, 0.075, 0.085, 7, 0.3), ...ringH(0, 0.98, -1.1, 0.085, 0.095, 7)], tone(mane, 1.1));
  const tailEnd = bone(tail, [0, 0.99, -1.1]);
  solid(tailEnd, [...ringH(0, 1.02, -1.1, 0.086, 0.096, 7), ...ringH(0, 0.66, -1.085, 0.088, 0.098, 7, 0.4)], tone(mane, 0.96));
  // its ragged end: locks of differing lengths
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * TAU + rng();
    const x = Math.cos(a) * 0.05;
    const z = -1.085 + Math.sin(a) * 0.055;
    solid(tailEnd, [...ringH(x, 0.7, z, 0.042, 0.046, 4, a), [x * 1.4, 0.47 + rng() * 0.1, z + Math.sin(a) * 0.02]], tone(mane, 0.82 + rng() * 0.3));
  }

  // ----- saddle and bridle -----
  if (saddled) {
    // the saddle cloth, over the back and well down his sides, its edge bound darker
    const arcs = (zs, opts) => zs.flatMap((z) => {
      const t = torsoAt(z);
      return section(t.T, t.B, t.halfW, { top: t.top, bot: t.bot, n: 8, ...opts });
    });
    const sweep = 1.98; // how far round the sides it reaches (0 the spine … π the belly)
    solid(body, arcs([0.53, 0.38, 0.18, -0.02, -0.16], { from: -sweep, to: sweep, grow: 1.035 }), cloth);
    solid(body, arcs([0.55, -0.18], { from: -sweep - 0.04, to: sweep + 0.04, grow: 1.03 }), tone(cloth, 0.7));
    // the seat: leather over the tree, its pommel standing up before, the cantle curving up behind
    solid(body, arcs([0.42, 0.28, 0.12, -0.01], { from: -1.15, to: 1.15, grow: 1.075 }), LEATHER);
    const pommel = torsoAt(0.43);
    solid(body, [...section(pommel.T, pommel.B, pommel.halfW, { top: pommel.top, from: -0.6, to: 0.6, n: 4, grow: 1.08 }), ...section([pommel.T[0] + 0.02, 0.39], [pommel.T[0] - 0.05, 0.39], 0.1, { n: 2, from: -1.2, to: 1.2 }), [0.04, 1.665, 0.45], [-0.04, 1.665, 0.45]], LEATHER_DARK);
    const cantle = torsoAt(-0.02);
    solid(body, [...section(cantle.T, cantle.B, cantle.halfW, { top: cantle.top, from: -0.8, to: 0.8, n: 4, grow: 1.08 }), ...section([cantle.T[0] + 0.03, 0.02], [cantle.T[0] - 0.05, 0.02], 0.13, { n: 2, from: -1.3, to: 1.3 }), [0.1, 1.63, -0.05], [-0.1, 1.63, -0.05], [0.05, 1.655, -0.055], [-0.05, 1.655, -0.055]], LEATHER_DARK);
    // the flaps hanging over the cloth, and the girth under his belly behind the elbow
    for (const s of [-1, 1]) {
      const flap = [0.34, 0.06].flatMap((z) => {
        const t = torsoAt(z);
        return section(t.T, t.B, t.halfW, { top: t.top, bot: t.bot, n: 3, from: 1.05, to: 1.75, grow: 1.1 }).filter(([x]) => Math.sign(x) === s);
      });
      solid(body, [...flap, ...flap.map(([x, y, z]) => [x * 0.94, y, z])], tone(LEATHER, 0.92));
    }
    const girth = (z) => {
      const t = torsoAt(z);
      return section(t.T, t.B, t.halfW, { top: t.top, bot: t.bot, n: 7, grow: 1.025 });
    };
    solid(body, [...girth(0.4), ...girth(0.34)], tone(LEATHER, 0.8));
    // stirrup leathers and their irons
    for (const s of [-1, 1]) {
      strap(body, [s * 0.285, 1.36, 0.26], [s * 0.3, 1.0, 0.27], 0.035, 0.012, LEATHER_DARK, [s, 0, 0], true);
      strap(body, [s * 0.3, 1.0, 0.22], [s * 0.3, 1.0, 0.32], 0.03, 0.02, IRON, [0, 1, 0], true); // the tread
      strap(body, [s * 0.3, 1.0, 0.22], [s * 0.3, 1.1, 0.265], 0.018, 0.018, IRON, [s, 0, 0], true);
      strap(body, [s * 0.3, 1.0, 0.32], [s * 0.3, 1.1, 0.275], 0.018, 0.018, IRON, [s, 0, 0], true);
      // the breast strap, from the saddle's front round the point of the shoulder to the breast
      run(body, [[s * 0.2, 1.42, 0.5], [s * 0.2, 1.2, 0.78], [s * 0.1, 1.11, 0.92], [0, 1.09, 0.95]], 0.04, 0.012, LEATHER_DARK, (a, b) => [s * 0.7, 0, 0.7]);
    }
    // the crupper, from the cantle along the croup to under the tail
    run(body, [-0.06, -0.3, -0.5, -0.66, -0.8, -0.9].map((z) => [0, torsoAt(z).T[0] + 0.012, z]), 0.035, 0.012, LEATHER_DARK, [0, 1, 0]);
    // the bridle: crownpiece behind the ears, browband, cheekpieces down to the bit, a noseband round the nose
    for (const s of [-1, 1]) {
      run(head, [[s * 0.104, 1.6, 1.12], [s * 0.1, 1.82, 1.05], [s * 0.04, 1.915, 1.02], [0, 1.92, 1.02]], 0.026, 0.01, LEATHER_DARK, [s, 0.4, -0.2]);
      run(head, [[s * 0.104, 1.6, 1.12], [s * 0.08, 1.45, 1.27], [s * 0.072, 1.345, 1.355]], 0.024, 0.01, LEATHER_DARK, [s, 0, 0.2]);
      run(head, [[s * 0.112, 1.8, 1.1], [s * 0.06, 1.835, 1.13], [0, 1.845, 1.14]], 0.022, 0.01, cloth, [0, 0.6, 0.8]);
      // the bit's ring at the corner of his mouth
      solid(head, [...ringH(0, 0, 0, 0.02, 0.02, 6).map(([x, , z]) => [s * 0.072, 1.335 + x, 1.36 + z]), ...ringH(0, 0, 0, 0.02, 0.02, 6).map(([x, , z]) => [s * 0.082, 1.335 + x, 1.36 + z])], IRON, false);
    }
    const nose = (k) => {
      const [F, U, hw] = [lerp3([0, ...HEAD[2][0]], [0, ...HEAD[3][0]], k), lerp3([0, ...HEAD[2][1]], [0, ...HEAD[3][1]], k), HEAD[2][2] + (HEAD[3][2] - HEAD[2][2]) * k];
      return section([F[1], F[2]], [U[1], U[2]], hw, { top: 0.8, bot: 1.1, n: 7, grow: 1.07 });
    };
    solid(head, [...nose(0.55), ...nose(0.75)], LEATHER_DARK);
    // the reins: from the bit back along his neck to lie over it before the pommel
    for (const s of [-1, 1]) {
      strap(head, [s * 0.08, 1.335, 1.36], [s * 0.112, 1.44, 1.14], 0.026, 0.01, LEATHER, [s, 0, 0], true);
      strap(crest, [s * 0.112, 1.44, 1.14], [s * 0.125, 1.4, 0.92], 0.026, 0.01, LEATHER, [s, 0, 0], true);
      run(neck, [[s * 0.125, 1.4, 0.92], [s * 0.16, 1.38, 0.74], [s * 0.15, 1.5, 0.52], [s * 0.04, 1.6, 0.46]], 0.026, 0.01, LEATHER, [s, 0.3, 0], true);
    }
  } else if (halter) {
    // a rope halter: round the nose, up each cheek and over the poll, a throat-rope, and the lead hanging from the chin
    const nose = (k) => {
      const [F, U, hw] = [lerp3([0, ...HEAD[2][0]], [0, ...HEAD[3][0]], k), lerp3([0, ...HEAD[2][1]], [0, ...HEAD[3][1]], k), HEAD[2][2] + (HEAD[3][2] - HEAD[2][2]) * k];
      return section([F[1], F[2]], [U[1], U[2]], hw, { top: 0.8, bot: 1.1, n: 7, grow: 1.08 });
    };
    solid(head, [...nose(0.6), ...nose(0.75)], ROPE);
    for (const s of [-1, 1]) {
      run(head, [[s * 0.085, 1.5, 1.24], [s * 0.104, 1.62, 1.12], [s * 0.1, 1.82, 1.05], [s * 0.04, 1.915, 1.02], [0, 1.92, 1.02]], 0.026, 0.02, ROPE, [s, 0.3, 0]);
      strap(head, [s * 0.09, 1.62, 1.12], [0, 1.6, 1.07], 0.024, 0.02, ROPE, [s * 0.3, -1, 0], true);
    }
    run(head, [[0, 1.37, 1.27], [0.01, 1.22, 1.29], [0.02, 1.08, 1.27], [0.02, 0.98, 1.24]], 0.03, 0.03, ROPE, [1, 0, 0], true);
  }

  // ----- one skin -----
  bake(rig);
  rig.traverse((o) => {
    if (o.isMesh && o.material.vertexColors) o.material = HIDE;
  });
  const skin = skinFigure(rig, HIDE);
  skin.boundingSphere.set(new THREE.Vector3(0, 1.0, 0.1), 1.9);
  group.updateMatrixWorld(true);

  // ---------- idling ----------
  // Each horse keeps his own tempo and his own dice: the seed sets both.
  const dice = makeRng(seed * 131 + 7);
  const between = (a, b) => a + dice() * (b - a);
  const ease = (now, want, rate, dt) => now + (want - now) * (1 - Math.exp(-dt * rate));
  let t = dice() * 100;
  const breath = between(3.2, 4.4);
  const now = { graze: graze ? 1 : 0, dip: 0, rest: [0, 0], look: 0, tailLift: 0 };
  const want = { graze: now.graze, dip: 0, rest: [0, 0], look: 0 };
  let held = null;
  const lead = dice() < 0.5 ? -1 : 1; // the forefoot he puts forward to graze
  const timers = {
    head: between(2, 10), // next time the head goes down to sniff, or up from grazing
    look: between(3, 9),
    rest: between(4, 20),
    swish: between(1, 7),
    ears: [between(1, 6), between(1, 6)],
  };
  let swish = { t: 9, amp: 0, side: 1 };
  const earNow = [{ turn: 0, flick: 9 }, { turn: 0, flick: 9 }];
  const earWant = [0, 0];

  function schedule(dt) {
    for (const k of ['head', 'look', 'rest', 'swish']) timers[k] -= dt;
    if (timers.head <= 0) {
      if (graze) {
        // at grass: a long while cropping, then a little while with his head up, looking about
        want.graze = want.graze > 0.5 ? 0 : 1;
        timers.head = want.graze ? between(14, 34) : between(4, 9);
      } else {
        // stood about: now and then the head goes down to sniff the ground, or droops in a doze
        want.dip = want.dip > 0.5 || !dips ? 0 : 1;
        timers.head = want.dip ? between(1.5, 4) : between(7, 18);
      }
    }
    if (timers.look <= 0) {
      want.look = dice() < 0.35 ? 0 : between(-1, 1);
      timers.look = between(3, 9);
    }
    if (timers.rest <= 0) {
      // the weight shifted: one hind hoof rested on its toe, or square on all four again
      const r = dice();
      want.rest = r < 0.38 ? [1, 0] : r < 0.76 ? [0, 1] : [0, 0];
      timers.rest = between(12, 32);
    }
    if (timers.swish <= 0) {
      swish = { t: 0, amp: between(0.35, 0.6), side: dice() < 0.5 ? -1 : 1 };
      timers.swish = between(3.5, 11);
    }
    for (let i = 0; i < 2; i++) {
      timers.ears[i] -= dt;
      if (timers.ears[i] <= 0) {
        if (dice() < 0.55) earNow[i].flick = 0; // a quick flick, at a fly
        else earWant[i] = dice() < 0.4 ? 0 : between(-1, 1); // turned to a sound, or forward again
        timers.ears[i] = between(1.5, 7);
      }
    }
  }

  function update(dt) {
    t += dt;
    if (held) {
      Object.assign(want, { graze: held.graze ?? 0, dip: held.dip ?? 0, look: held.look ?? 0, rest: [held.rest === -1 ? 1 : 0, held.rest === 1 ? 1 : 0] });
    } else {
      schedule(dt);
    }
    now.graze = ease(now.graze, want.graze, 1.6, dt);
    now.dip = ease(now.dip, want.dip, 1.8, dt);
    now.look = ease(now.look, want.look, 1.2, dt);
    for (let i = 0; i < 2; i++) now.rest[i] = ease(now.rest[i], want.rest[i], 1.4, dt);
    const g = now.graze;
    const up = 1 - g;

    // breathing: the barrel swells and settles
    const b = Math.sin((t * TAU) / breath);
    body.scale.set(1 + 0.012 * b, 1 + 0.005 * b, 1);
    // the weight on three legs: the rested side's hip lets down a little
    const [rl, rr] = now.rest;
    body.rotation.z = (rl - rr) * 0.028;
    body.position.y = 1.12 - 0.012 * Math.max(rl, rr);
    body.rotation.x = GRAZE.body * g; // the forehand let down a little to reach
    for (const leg of legs) {
      if (!leg.hind) {
        // grazing, he steps one forefoot forward a little to reach
        const fore = leg.side === lead; // the leading foot reaches forward, the other stays back under him
        leg.top.rotation.x = g * (fore ? -0.22 : 0.06);
        leg.mid.rotation.x = g * (fore ? 0.06 : -0.02);
        leg.low.rotation.x = g * (fore ? 0.16 : -0.04);
        continue;
      }
      const k = leg.side < 0 ? rr : rl;
      // the rested hind leg: the stifle eased forward, the hock let down and bent, the hoof tipped onto its toe
      leg.top.rotation.x = -0.1 * k;
      leg.mid.rotation.x = -0.3 * k;
      leg.low.rotation.x = 0.95 * k;
      leg.top.position.y = leg.top.userData.at[1] - 0.02 * k;
    }

    // the head: idle drift, a dip to sniff or doze, or down at the grass cropping
    const drift = Math.sin(t * 0.31 + seed) * 0.05 + Math.sin(t * 0.17 + seed * 2.3) * 0.04;
    const crop = g * Math.max(0, Math.sin(t * 7.5)) * 0.05; // each mouthful torn
    neck.rotation.set(0.04 + drift * up + now.dip * 0.42 + g * GRAZE.neck, now.look * 0.16 * up + g * 0.1 * Math.sin(t * 0.23 + seed), 0, 'YXZ');
    crest.rotation.set(drift * 0.6 * up + now.dip * 0.22 + g * GRAZE.crest, now.look * 0.24 * up, now.look * -0.06 * up, 'YXZ');
    head.rotation.set(-0.04 + drift * 0.5 - now.dip * 0.2 + g * GRAZE.head + crop, now.look * 0.3 * up, 0, 'YXZ');

    // the ears: pricked, turned toward a sound, flicked at a fly; laid a little back while he grazes
    for (let i = 0; i < 2; i++) {
      const s = i ? 1 : -1;
      const e = earNow[i];
      e.turn = ease(e.turn, held ? 0 : earWant[i], 6, dt);
      e.flick += dt;
      const flick = e.flick < 0.3 ? Math.sin((e.flick / 0.3) * Math.PI) : 0;
      ears[i].rotation.set(-0.15 + 0.35 * g + 0.25 * flick, s * (e.turn * 0.9) + now.look * 0.25, s * (0.12 * flick));
    }

    // the tail: hanging easy, swaying a hair; now and then a swish from side to side, the end lagging the root
    swish.t += dt;
    const fade = Math.max(0, 1 - swish.t / 1.6);
    const w = swish.amp * fade * fade;
    dock.rotation.x = -0.06 * w - 0.03;
    dock.rotation.z = swish.side * Math.sin(swish.t * 7) * w * 0.4;
    tail.rotation.z = Math.sin(t * 0.7 + seed) * 0.025 + swish.side * Math.sin(swish.t * 7 - 0.5) * w;
    tailEnd.rotation.z = Math.sin(t * 0.7 + seed - 0.6) * 0.03 + swish.side * Math.sin(swish.t * 7 - 1.2) * w * 1.2;
    tail.rotation.x = -0.05 * w;
  }

  update(0);
  for (let i = 0; i < 4; i++) update(0.5); // settled: not every horse starts in the same pose

  return {
    group,
    update,
    hold(pose) {
      held = pose;
      if (pose) {
        // set down in it at once
        now.graze = want.graze = pose.graze ?? 0;
        now.dip = want.dip = pose.dip ?? 0;
        now.look = want.look = pose.look ?? 0;
        now.rest = [pose.rest === -1 ? 1 : 0, pose.rest === 1 ? 1 : 0];
        swish = { t: 9, amp: 0, side: 1 };
        update(0);
      }
    },
    get grazing() {
      return now.graze > 0.5;
    },
    parts: { body, neck, crest, head, ears, dock, tail, tailEnd, legs, skin },
  };
}
