import * as THREE from 'three';
import { mesh, bake, bakeDeep, hull, tone, makeRng } from './meshUtils.js';
import { box, cyl, WOOD, WOOD_DARK, WOOD_PALE, STRAW, THATCH_DARK, LEATHER, IRON, ROPE, STONE, STONE_DARK, INK } from './kit.js';
import { glowSprite } from './sprites.js';
import { buildMan, createManAnimator } from '../folk/man.js';
import { skinFigure } from '../folk/skin.js';

// The training yard, and the knight who keeps it: a fenced rectangle of trodden
// ground open along its west side, with three pells to hack at, a straw butt to
// shoot at, a rack of spears and wooden swords, a trestle bench where bolts and
// bows are mended, a striped arming pavilion and the cresset that lights it.
// This file only BUILDS them: what happens there is the game's.
//
// A word on the compass. In THIS FILE's comments north, south, east and west
// are the builder's own: −z, +z, +x and −x. They are NOT the Map's (layout.js
// NORTH, by which the Map is drawn and the sun rises): by the Map the +z fence —
// the workbench's — is the yard's EAST side, the −z end — the straw butt's — its
// WEST, and the open −x side looks south-east, toward the green. What the player
// is TOLD (Sir Warin's words in src/ascent/voices/warin.js, the Character page, How
// to Play) follows the Map.
//
// Everything is made in WORLD coordinates and stands on the real ground — the
// site may slope, so anything with a level top (the bench, the rack, the
// pavilion's eave) has each leg run down to the ground under it.
//
//   buildTrainingYard({ x, z, halfX, halfZ, terrainHeight, seed }) → { group, colliders, pells, butt, bench,
//                                                                      post, tent, brazier, seat }
//   buildKnight({ seed }) → { group, rig, anim, height }

const TAU = Math.PI * 2;
const UP = new THREE.Vector3(0, 1, 0);
const ALONG_X = new THREE.Vector3(1, 0, 0);
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const ball = (r, w = 7, h = 5) => new THREE.SphereGeometry(r, w, h);
const cone = (r, h, seg = 6) => new THREE.ConeGeometry(r, h, seg);
const hoop = (r, tube, seg = 8) => new THREE.TorusGeometry(r, tube, 4, seg); // lies in x–y: turn it rx π/2 to lay it flat

const RED = 0xa63a2c; // madder
const WHITE = 0xe6dfcd; // bleached linen
const LINING = 0x4b4136; // the pavilion's inside, in its own shade
const STEEL = 0x9aa0a6;
const GILT = 0xb8963f;
const ASH = 0xb89f72; // spear shafts, wooden swords
const SACKING = 0xb5a078;
const CHAR = 0x2b2623;
const OAK = 0x5f4a31;

// A timber from a to b (Vector3s in the world), `w` high and `d` deep — field.js's own.
function timber(g, a, b, w, d, color, shadow = true) {
  const m = mesh(box(a.distanceTo(b), w, d), color, { shadow });
  m.position.copy(a).add(b).multiplyScalar(0.5);
  m.quaternion.setFromUnitVectors(ALONG_X, b.clone().sub(a).normalize());
  g.add(m);
  return m;
}

// A round pole from a (radius r0) to b (radius r1).
function pole(g, a, b, r0, r1, color, seg = 5, shadow = true) {
  const m = mesh(cyl(r1, r0, a.distanceTo(b), seg), color, { shadow });
  m.position.copy(a).add(b).multiplyScalar(0.5);
  m.quaternion.setFromUnitVectors(UP, b.clone().sub(a).normalize());
  g.add(m);
  return m;
}

// Cloth: triangles given corner by corner, counter-clockwise as seen from the side that shows.
function cloth(tris) {
  const pos = [];
  for (const t of tris) for (const p of t) pos.push(p.x, p.y, p.z);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.computeVertexNormals();
  return geo;
}
const quad = (a, b, c, d) => [[a, b, c], [a, c, d]];
const flip = (tris) => tris.map(([a, b, c]) => [a, c, b]);

// A heater shield: flat-topped, drawn in to a point. It faces +z, its middle a little above the origin;
// `chip` takes a top corner off it.
function heater(w, h, thick = 0.032, chip = 0) {
  const line = [[-0.5, 0.42], [0.5, 0.42], [0.5, 0.04], [0.4, -0.2], [0.24, -0.42], [0, -0.58], [-0.24, -0.42], [-0.4, -0.2], [-0.5, 0.04]];
  if (chip) line.splice(1, 1, [0.5 - chip, 0.42], [0.5, 0.42 - chip * 1.2]);
  const pts = [];
  for (const [u, v] of line) pts.push([u * w, v * h, thick / 2], [u * w, v * h, -thick / 2]);
  return hull(pts);
}

// A chevron on a flat face that looks along +z: two bars meeting at a point, `w` across.
function chevron(g, w, color, { y = 0, z = 0 } = {}) {
  const len = w * 0.62;
  for (const s of [-1, 1]) g.add(mesh(box(len, w * 0.17, 0.008), color, { x: s * w * 0.235, y: y - w * 0.14, z, rz: -s * 0.62, shadow: false }));
}

// A small pennon caught in the middle of a flutter: three lengths of cloth, each a little off the line of the
// last. `at` is the foot of its hoist on the staff, `dir` the way it flies (a unit vector on the ground).
function pennon(g, at, dir, len, hoist, color) {
  const side = V(dir.z, 0, -dir.x);
  const off = [0, 0.05, -0.035, 0.03];
  const station = (k) => {
    const t = k / 3;
    const mid = at.clone().addScaledVector(dir, len * t).addScaledVector(side, off[k]);
    mid.y += hoist / 2 - 0.09 * t * t;
    const half = (hoist / 2) * (1 - 0.8 * t);
    return [mid.clone().setY(mid.y + half), mid.clone().setY(mid.y - half)];
  };
  for (let k = 0; k < 3; k++) {
    const pts = [];
    for (const p of [...station(k), ...station(k + 1)]) {
      for (const o of [-0.007, 0.007]) pts.push([p.x + side.x * o, p.y, p.z + side.z * o]);
    }
    g.add(mesh(hull(pts), tone(color, k === 1 ? 0.88 : 1.04), { shadow: false }));
  }
}

// Fold a thing the game rocks (a pell, the butt) into ONE mesh on its pivot: bakeDeep keeps what throws a
// shadow apart from what does not, so every piece of it is made to throw one first.
function oneMesh(pivot) {
  pivot.traverse((o) => {
    if (o.isMesh) o.castShadow = o.receiveShadow = true;
  });
  return bakeDeep(pivot);
}

export function buildTrainingYard({ x: yx, z: yz, halfX, halfZ, terrainHeight, seed = 77 }) {
  const rng = makeRng(seed);
  const H = terrainHeight;
  const W = yx - halfX; // the open side
  const E = yx + halfX;
  const N = yz - halfZ;
  const S = yz + halfZ;
  const P = (px, pz, up = 0) => V(px, H(px, pz) + up, pz);
  // the lowest ground under a thing of this girth: set down there, nothing of it hangs in the air
  const low = (px, pz, r) => {
    let y = H(px, pz);
    for (let k = 0; k < 6; k++) y = Math.min(y, H(px + Math.cos((k / 6) * TAU) * r, pz + Math.sin((k / 6) * TAU) * r));
    return y - 0.012;
  };
  // which way the ground faces at a spot (for what lies on it)
  const lie = (px, pz) => {
    const e = 0.3;
    return V(-(H(px + e, pz) - H(px - e, pz)) / (2 * e), 1, -(H(px, pz + e) - H(px, pz - e)) / (2 * e)).normalize();
  };

  const group = new THREE.Group();
  group.name = 'training-yard';
  const fixed = new THREE.Group(); // everything that never moves: baked into two meshes at the end
  group.add(fixed);
  const colliders = [];
  const solid = (px, pz, r) => colliders.push({ x: px, z: pz, r });
  // a Group stood on the ground at a spot, turned `ry`; `flat` lays it to the slope
  const stand = (px, pz, ry = 0, { flat = false, y = null } = {}) => {
    const g = new THREE.Group();
    g.position.set(px, y ?? H(px, pz), pz);
    g.quaternion.setFromAxisAngle(UP, ry);
    if (flat) g.quaternion.premultiply(new THREE.Quaternion().setFromUnitVectors(UP, lie(px, pz)));
    fixed.add(g);
    return g;
  };

  // ---------- the fence: north, east and south; the west side stands open ----------
  {
    const key = (px, pz) => `${px.toFixed(2)},${pz.toFixed(2)}`;
    const posted = new Set([key(W, N), key(W, S)]); // the west corners carry the pennon staves instead
    const post = (px, pz) => {
      if (posted.has(key(px, pz))) return;
      posted.add(key(px, pz));
      const p = P(px, pz, 0.4);
      fixed.add(mesh(cyl(0.045, 0.062, 1.1, 5), tone(WOOD_DARK, 0.9 + rng() * 0.3), { x: p.x, y: p.y, z: p.z, rx: (rng() - 0.5) * 0.08, rz: (rng() - 0.5) * 0.08 }));
    };
    // one straight run: posts a couple of strides apart, two split rails between (as round the miller's strip)
    const run = (x0, z0, x1, z1, from = 0) => {
      const len = Math.hypot(x1 - x0, z1 - z0);
      const bays = Math.max(1, Math.round(len / 1.7));
      const at = (t, up) => P(x0 + (x1 - x0) * t, z0 + (z1 - z0) * t, up);
      for (let k = 0; k <= bays; k++) {
        post(x0 + ((x1 - x0) * k) / bays, z0 + ((z1 - z0) * k) / bays);
        if (k === bays) break;
        for (const h of [0.36, 0.74]) {
          const a = at(k / bays, h + (rng() - 0.5) * 0.07);
          const b = at((k + 1) / bays, h + (rng() - 0.5) * 0.07);
          timber(fixed, a, b, 0.07, 0.045, tone(rng() < 0.5 ? WOOD : WOOD_PALE, 0.85 + rng() * 0.3));
        }
      }
      const n = Math.max(1, Math.round(len / 0.4));
      for (let i = from; i <= n; i++) solid(x0 + ((x1 - x0) * i) / n, z0 + ((z1 - z0) * i) / n, 0.22);
    };
    run(W, N, E, N);
    run(E, N, E, S, 1);
    run(E, S, W, S, 1);

    // a tall staff at each west corner, a small red pennon at its head
    const fly = V(0.48, 0, -0.877);
    for (const pz of [N, S]) {
      const head = P(W, pz, 2.72);
      pole(fixed, P(W, pz, -0.35), head, 0.075, 0.048, tone(WOOD_DARK, 1.08 + rng() * 0.1), 6);
      fixed.add(mesh(ball(0.05, 6, 4), GILT, { x: head.x, y: head.y + 0.03, z: head.z }));
      fixed.add(mesh(cyl(0.06, 0.06, 0.05, 6), IRON, { x: W, y: H(W, pz) + 0.78, z: pz }));
      pennon(fixed, V(W, head.y - 0.36, pz).addScaledVector(fly, 0.05), fly, 0.74, 0.27, RED);
    }
  }

  // ---------- the pells: three stout oak posts in a row inside the east fence ----------
  const PELL_TOPS = [1.3, 1.25, 1.18];
  const PROFILES = [
    [[-0.3, 0.138], [0.3, 0.13], [0.58, 0.122], [0.72, 0.09], [0.86, 0.114], [1.08, 0.108], [1.3, 0.1]],
    [[-0.3, 0.142], [0.4, 0.132], [0.7, 0.126], [0.82, 0.098], [0.93, 0.12], [1.25, 0.108]],
    [[-0.3, 0.134], [0.3, 0.126], [0.52, 0.094], [0.68, 0.118], [1.0, 0.11], [1.18, 0.102]],
  ];
  function buildPell(kind, px, pz) {
    // the game tips `pivot` about the world's x and z, so it stays unturned: the post inside it is what faces west
    const pivot = new THREE.Group();
    pivot.name = `pell-${kind}`;
    pivot.position.set(px, H(px, pz), pz);
    const fig = new THREE.Group();
    const yaw = -Math.PI / 2 + (rng() - 0.5) * 0.3; // its hacked face to the open yard
    fig.rotation.set((rng() - 0.5) * 0.05, yaw, (rng() - 0.5) * 0.05); // no old post stands quite true
    pivot.add(fig);
    const prof = PROFILES[kind];
    const girth = (y) => {
      for (let i = 1; i < prof.length; i++) {
        if (y <= prof[i][0]) return prof[i - 1][1] + ((prof[i][1] - prof[i - 1][1]) * (y - prof[i - 1][0])) / (prof[i][0] - prof[i - 1][0]);
      }
      return prof.at(-1)[1];
    };
    // the post, in lengths: stout at the foot, hacked thin where the blows land (the wood paler there)
    for (let i = 1; i < prof.length; i++) {
      const [y0, r0] = prof[i - 1];
      const [y1, r1] = prof[i];
      const worn = Math.min(r0, r1) < 0.1;
      fig.add(mesh(cyl(r1, r0, y1 - y0, 7), tone(worn ? WOOD : OAK, (worn ? 1.0 : 1.05) + rng() * 0.12), { y: (y0 + y1) / 2, ry: rng() * 0.3 }));
    }
    const top = PELL_TOPS[kind];
    fig.add(mesh(cyl(0.06, girth(top), 0.04, 7), tone(WOOD_PALE, 0.95), { y: top + 0.015, rz: 0.1, rx: -0.08 })); // its head, split and weathered
    // sword cuts: pale slashes across the face it shows the yard, and a deep notch or two
    const cuts = kind === 2 ? 6 : 9;
    for (let i = 0; i < cuts; i++) {
      const a = (rng() - 0.5) * 2.7;
      const y = 0.42 + rng() * (top - 0.56);
      const r = girth(y) - 0.005;
      fig.add(mesh(box(0.07 + rng() * 0.07, 0.022, 0.022), tone(WOOD_PALE, 1.08 + rng() * 0.18), { x: Math.sin(a) * r, y, z: Math.cos(a) * r, ry: a, rz: (rng() < 0.5 ? -1 : 1) * (0.3 + rng() * 0.6), shadow: false }));
    }
    for (let i = 0; i < 2; i++) {
      const a = (rng() - 0.5) * 1.6;
      const y = 0.6 + rng() * (top - 0.8);
      const r = girth(y) - 0.012;
      fig.add(mesh(box(0.11, 0.04, 0.035), tone(WOOD_DARK, 0.6), { x: Math.sin(a) * r, y, z: Math.cos(a) * r, ry: a, rz: 0.2 }));
      fig.add(mesh(box(0.11, 0.022, 0.04), tone(WOOD_PALE, 1.15), { x: Math.sin(a) * r, y: y - 0.03, z: Math.cos(a) * r, ry: a, rz: 0.2, shadow: false }));
    }

    let height = top + 0.03;
    if (kind === 0) {
      // a crossbar lashed across its head, and an old battered shield hung from one arm of it
      fig.add(mesh(box(0.68, 0.07, 0.075), tone(WOOD, 0.95), { y: 1.05, z: -0.015, rz: 0.035 }));
      fig.add(mesh(cyl(0.13, 0.13, 0.1, 7), ROPE, { y: 1.05 }));
      fig.add(mesh(box(0.05, 0.2, 0.03), tone(ROPE, 0.88), { y: 1.05, z: 0.118, rz: 0.75 }));
      fig.add(mesh(box(0.05, 0.2, 0.03), tone(ROPE, 0.94), { y: 1.05, z: 0.122, rz: -0.75 }));
      const sh = new THREE.Group();
      sh.position.set(0.24, 0.8, 0.13);
      sh.rotation.set(-0.06, 0.14, 0.09);
      sh.add(mesh(heater(0.4, 0.5, 0.034, 0.16), 0xa98e58)); // its paint faded to the colour of the boards
      sh.add(mesh(box(0.385, 0.09, 0.008), 0x8e4d3b, { y: 0.045, z: 0.019, shadow: false })); // what is left of a red band
      for (const [gx, gy, gr, gl] of [[-0.07, 0.12, 0.7, 0.16], [0.06, -0.06, -0.5, 0.2], [-0.03, -0.14, 0.25, 0.12]]) {
        sh.add(mesh(box(gl, 0.016, 0.01), tone(INK, 0.9), { x: gx, y: gy, z: 0.022, rz: gr, shadow: false })); // gashes
      }
      sh.add(mesh(box(0.1, 0.02, 0.01), tone(WOOD_PALE, 1.2), { x: 0.09, y: 0.14, z: 0.022, rz: -0.9, shadow: false })); // one of them fresh
      fig.add(sh);
      fig.add(mesh(box(0.028, 0.27, 0.014), LEATHER, { x: 0.2, y: 0.985, z: 0.085, rz: 0.12, rx: -0.2 })); // its strap, over the bar
      fig.add(mesh(box(0.028, 0.27, 0.014), tone(LEATHER, 0.9), { x: 0.29, y: 0.985, z: 0.085, rz: -0.14, rx: -0.2 }));
    } else if (kind === 1) {
      // bound with rope where the blows fall, turn on turn, a frayed end hanging
      const bind = (from, turns) => {
        for (let i = 0; i < turns; i++) {
          const y = from + i * 0.037;
          fig.add(mesh(cyl(girth(y) + 0.022, girth(y) + 0.022, 0.035, 7), tone(ROPE, i % 2 ? 0.86 : 1.0), { y, rx: (rng() - 0.5) * 0.12, rz: (rng() - 0.5) * 0.12, ry: rng() }));
        }
      };
      bind(0.47, 5);
      bind(0.98, 4);
      fig.add(mesh(box(0.026, 0.2, 0.026), tone(ROPE, 0.92), { x: 0.1, y: 0.38, z: 0.11, rz: 0.2 }));
      fig.add(mesh(ball(0.026, 5, 3), tone(ROPE, 1.06), { x: 0.12, y: 0.275, z: 0.11 }));
    } else {
      // a straw-stuffed sack for a head, tied at the neck, its mouth gathered in a knot at the crown
      fig.add(mesh(cyl(0.112, 0.152, 0.14, 7), tone(SACKING, 0.9), { y: 1.11 })); // the sack's skirt, below the tie
      fig.add(mesh(cyl(0.104, 0.104, 0.035, 7), ROPE, { y: 1.195 }));
      const sackHead = mesh(ball(0.172, 7, 5), SACKING, { y: 1.375, ry: 0.4 });
      sackHead.scale.set(1, 1.1, 0.95);
      fig.add(sackHead);
      fig.add(mesh(cyl(0.028, 0.06, 0.08, 5), tone(SACKING, 0.84), { y: 1.585, rz: 0.12 }));
      fig.add(mesh(cyl(0.05, 0.05, 0.022, 5), ROPE, { y: 1.562, rz: 0.12 }));
      fig.add(mesh(box(0.12, 0.11, 0.012), tone(SACKING, 0.78), { x: -0.045, y: 1.33, z: 0.158, rz: 0.2, rx: 0.12 })); // a patch stitched on
      fig.add(mesh(box(0.014, 0.15, 0.012), tone(INK, 1.0), { x: 0.085, y: 1.4, z: 0.142, rz: 0.5, rx: -0.1 })); // a cut that opened it…
      fig.add(mesh(box(0.01, 0.12, 0.014), tone(STRAW, 1.15), { x: 0.092, y: 1.398, z: 0.143, rz: 0.5, rx: -0.1 })); // …the straw showing in it
      for (let i = 0; i < 5; i++) {
        const a = (i / 5) * TAU + 0.4;
        fig.add(mesh(cone(0.022, 0.11, 4), tone(STRAW, 1.0 + (i % 2) * 0.1), { x: Math.sin(a) * 0.135, y: 1.15, z: Math.cos(a) * 0.135, rx: Math.PI - Math.cos(a) * 0.5, rz: Math.sin(a) * 0.5 })); // wisps of it under the tie
      }
      height = 1.63;
    }

    // what stands still about its foot: wedging stones, and the chips of a season's blows
    for (let i = 0; i < 3; i++) {
      const a = rng() * TAU;
      const sx = px + Math.cos(a) * 0.17;
      const sz = pz + Math.sin(a) * 0.17;
      const stone = mesh(ball(0.06 + rng() * 0.03, 5, 3), tone(rng() < 0.5 ? STONE : STONE_DARK, 0.9 + rng() * 0.2), { x: sx, y: H(sx, sz) + 0.01, z: sz, ry: rng() * TAU });
      stone.scale.y = 0.6;
      fixed.add(stone);
    }
    for (let i = 0; i < 7; i++) {
      const a = Math.PI + (rng() - 0.5) * 2.6; // strewn to the west of it, where the striker stands
      const d = 0.28 + rng() * 0.75;
      const sx = px + Math.cos(a) * d;
      const sz = pz + Math.sin(a) * d;
      fixed.add(mesh(box(0.05 + rng() * 0.06, 0.024, 0.025 + rng() * 0.025), tone(WOOD_PALE, 1.02 + rng() * 0.22), { x: sx, y: H(sx, sz) + 0.006, z: sz, ry: rng() * TAU, rx: (rng() - 0.5) * 0.5, shadow: false }));
    }

    solid(px, pz, 0.2);
    if (kind === 0) {
      pivot.updateMatrixWorld(true);
      const at = fig.localToWorld(V(0.26, 0, 0.11));
      solid(at.x, at.z, 0.17); // the shield on its arm
    }
    oneMesh(pivot);
    group.add(pivot);
    return { x: px, z: pz, r: 0.2, top: height, pivot };
  }
  const pellX = E - 2.2;
  const pells = [-3, 0, 3].map((dz, i) => buildPell(i, pellX, yz + dz));

  // ---------- the archery butt: a round of coiled straw on its stand, at the north end ----------
  const butt = (() => {
    const px = yx - 0.8;
    const pz = N + 1.25;
    const base = H(px, pz);
    const pivot = new THREE.Group();
    pivot.name = 'butt';
    pivot.position.set(px, base, pz);
    const fig = new THREE.Group(); // (unturned: it faces +z, south, as built)
    pivot.add(fig);
    const foot = (lx, lz) => V(lx, H(px + lx, pz + lz) - base - 0.06, lz);
    // the stand: two legs before and a prop behind, lashed at the head
    const legs = [[foot(-0.45, 0.2), V(-0.09, 1.4, -0.16)], [foot(0.45, 0.2), V(0.09, 1.4, -0.16)]];
    for (const [a, b] of legs) pole(fig, a, b, 0.036, 0.028, tone(WOOD, 0.9 + rng() * 0.2), 5);
    pole(fig, foot(0, -0.68), V(0, 1.36, -0.11), 0.034, 0.026, tone(WOOD_DARK, 1.15), 5);
    fig.add(mesh(cyl(0.075, 0.08, 0.1, 6), ROPE, { y: 1.34, z: -0.145 }));
    // the bar the round rests on, pegged across the two legs
    const on = ([a, b], y) => a.clone().lerp(b, (y - a.y) / (b.y - a.y));
    const barL = on(legs[0], 0.4);
    const barR = on(legs[1], 0.4);
    barL.z += 0.05;
    barR.z += 0.05;
    timber(fig, barL.clone().add(V(-0.1, 0, 0)), barR.clone().add(V(0.1, 0, 0)), 0.06, 0.06, tone(WOOD_DARK, 1.1));
    // the round: straw rope coiled and stitched, a patch of linen pinned at its heart
    const round = new THREE.Group();
    round.position.set(0, 0.99, 0.125);
    round.rotation.x = -0.2; // leaned back on its stand
    const RADII = [0.56, 0.45, 0.34, 0.23, 0.12];
    RADII.forEach((r, k) => {
      round.add(mesh(cyl(r, r, 0.2 + k * 0.012, 14), tone(k % 2 ? THATCH_DARK : STRAW, k % 2 ? 1.02 : 1.04), { rx: Math.PI / 2 }));
    });
    round.add(mesh(cyl(0.062, 0.062, 0.27, 10), WHITE, { rx: Math.PI / 2 }));
    round.add(mesh(cyl(0.014, 0.014, 0.275, 5), INK, { rx: Math.PI / 2, shadow: false }));
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * TAU + 0.2;
      round.add(mesh(box(0.016, 0.4, 0.012), tone(ROPE, 0.68), { x: Math.sin(a) * 0.34, y: Math.cos(a) * 0.34, z: 0.122, rz: -a, shadow: false })); // the stitching
    }
    // two arrows somebody left standing in it
    for (const [ax, ay, dx, dy] of [[0.23, 0.15, 0.05, 0.07], [-0.17, -0.29, -0.03, 0.1]]) {
      const tip = V(ax, ay, 0.1);
      const tail = V(ax + dx, ay + dy, 0.56);
      pole(round, tip, tail, 0.008, 0.008, tone(ASH, 1.05), 4, false);
      for (const rz of [0.5, -0.9]) round.add(mesh(box(0.05, 0.004, 0.1), 0xd3ccba, { x: tail.x - dx * 0.12, y: tail.y - dy * 0.12, z: 0.5, rz, shadow: false }));
    }
    fig.add(round);
    pivot.updateMatrixWorld(true);
    const mark = round.localToWorld(V(0, 0, 0.14)); // the pin at its heart, in the world
    const top = round.localToWorld(V(0, 0.56, 0)).y - base;
    oneMesh(pivot);
    group.add(pivot);
    solid(px, pz, 0.56);
    return { x: px, z: pz, r: 0.56, top, pivot, mark: { x: mark.x, y: mark.y, z: mark.z } };
  })();

  // trusses of straw piled against the fence behind the butt, to stop what flies wide: two, and a third on them
  {
    const lying = (px, pz, ry, lift = 0) => {
      const g = stand(px, pz, ry, { flat: true });
      g.position.y += lift;
      g.add(mesh(cyl(0.2, 0.2, 0.8, 7), tone(STRAW, 0.94 + rng() * 0.1), { y: 0.185, rz: Math.PI / 2 }));
      for (const s of [-1, 1]) {
        g.add(mesh(cyl(0.208, 0.208, 0.045, 7), tone(THATCH_DARK, 0.9), { x: s * 0.2, y: 0.185, rz: Math.PI / 2 }));
        g.add(mesh(cyl(0.2, 0.15, 0.06, 7), tone(STRAW, 1.12), { x: s * 0.42, y: 0.185, rz: -s * (Math.PI / 2) }));
      }
      if (!lift) solid(px, pz, 0.3);
    };
    lying(butt.x - 0.2, N + 0.4, 0.06);
    lying(butt.x + 0.68, N + 0.42, -0.1);
    lying(butt.x + 0.26, N + 0.47, 0.03, 0.34);
    // an arrow that fell short, standing in the turf
    const miss = P(butt.x - 0.75, butt.z + 0.5);
    pole(fixed, miss.clone().add(V(0, -0.05, 0)), miss.clone().add(V(0.05, 0.4, 0.2)), 0.008, 0.008, tone(ASH, 1.05), 4, false);
    fixed.add(mesh(box(0.05, 0.004, 0.1), 0xd3ccba, { x: miss.x + 0.045, y: miss.y + 0.36, z: miss.z + 0.18, rx: -0.45, rz: 0.6, shadow: false }));
  }

  // ---------- the weapon rack, against the north fence toward the west corner ----------
  {
    const cx = W + 1.65;
    const cz = N + 0.42;
    const T = H(cx, cz) + 1.14; // its top rail, level
    const half = 0.82;
    for (const s of [-1, 1]) pole(fixed, P(cx + s * half, cz, -0.3), V(cx + s * half, T + 0.13, cz), 0.05, 0.042, tone(WOOD_DARK, 1.0 + rng() * 0.15), 6);
    const face = cz + 0.065; // the rails are pegged to the yard's side of the posts
    timber(fixed, V(cx - half - 0.1, T, face), V(cx + half + 0.1, T, face), 0.07, 0.05, tone(WOOD, 1.0));
    timber(fixed, V(cx - half - 0.06, T - 0.62, face), V(cx + half + 0.06, T - 0.62, face), 0.06, 0.045, tone(WOOD_PALE, 0.9));
    // three spears leaned on the top rail, each butt on its own ground
    for (let j = 0; j < 3; j++) {
      const sx = cx - 0.64 + j * 0.21;
      const butt0 = P(sx + (rng() - 0.5) * 0.06, cz + 0.5 + j * 0.05, -0.02);
      const rest = V(sx, T + 0.04, face + 0.04);
      const dir = rest.clone().sub(butt0).normalize();
      const neck = butt0.clone().addScaledVector(dir, 1.95 + j * 0.07);
      pole(fixed, butt0, neck, 0.017, 0.013, tone(ASH, 0.9 + rng() * 0.2), 5);
      const q = new THREE.Quaternion().setFromUnitVectors(UP, dir);
      const socket = mesh(cyl(0.012, 0.018, 0.08, 5), tone(IRON, 1.5));
      socket.position.copy(neck).addScaledVector(dir, 0.03);
      socket.quaternion.copy(q);
      const blade = mesh(hull([[0, 0.17, 0], [0.03, 0.02, 0], [-0.03, 0.02, 0], [0, -0.06, 0], [0, 0.02, 0.008], [0, 0.02, -0.008]]), STEEL);
      blade.position.copy(neck).addScaledVector(dir, 0.11);
      blade.quaternion.copy(q);
      fixed.add(socket, blade);
    }
    // two wooden swords hung by their crosses between pegs
    for (let k = 0; k < 2; k++) {
      const sx = cx + 0.14 + k * 0.25;
      for (const s of [-1, 1]) fixed.add(mesh(cyl(0.011, 0.011, 0.11, 4), WOOD_DARK, { x: sx + s * 0.032, y: T + 0.005, z: face + 0.06, rx: Math.PI / 2, shadow: false }));
      const sw = new THREE.Group();
      sw.position.set(sx, T + 0.016, face + 0.075);
      sw.rotation.set(0.05, 0, (rng() - 0.5) * 0.14);
      const wood = tone(ASH, 1.02 + k * 0.1);
      sw.add(mesh(box(0.05, 0.62, 0.018), wood, { y: -0.31 }));
      sw.add(mesh(box(0.17, 0.028, 0.03), tone(wood, 0.85), { y: 0.014 }));
      sw.add(mesh(cyl(0.015, 0.017, 0.12, 5), LEATHER, { y: 0.09 }));
      sw.add(mesh(cyl(0.028, 0.028, 0.02, 7), tone(wood, 0.8), { y: 0.162, rz: Math.PI / 2 }));
      fixed.add(sw);
    }
    // a plain practice shield hung on the east post
    const sh = new THREE.Group();
    sh.position.set(cx + half - 0.06, T - 0.36, cz + 0.085);
    sh.rotation.set(-0.08, 0, -0.05);
    sh.add(mesh(heater(0.42, 0.54), 0xc4aa78)); // limewood, never painted
    sh.add(mesh(box(0.4, 0.03, 0.008), tone(LEATHER, 0.9), { y: 0.2, z: 0.019, shadow: false }));
    sh.add(mesh(box(0.012, 0.5, 0.006), tone(WOOD, 0.85), { x: -0.07, y: -0.02, z: 0.018, shadow: false })); // the joins of its boards
    sh.add(mesh(box(0.012, 0.46, 0.006), tone(WOOD, 0.85), { x: 0.07, y: 0.0, z: 0.018, shadow: false }));
    fixed.add(sh);
    for (const dx of [-0.62, 0, 0.62]) solid(cx + dx, cz + 0.14, 0.34);
  }

  // ---------- the arming pavilion, in the south-east corner ----------
  const R = 1.5;
  const tx = E - 1.85;
  const tz = S - 1.85;
  const DOOR = (-3 * Math.PI) / 4; // its door looks north-west: (sin, cos) = (-0.707, -0.707)
  const out = V(Math.sin(DOOR), 0, Math.cos(DOOR)); // out of the door
  const aside = V(out.z, 0, -out.x); // to the left hand of a man coming out of it
  {
    const GORES = 12;
    const a0 = DOOR - Math.PI / GORES; // gore 0 is the door's
    const base = H(tx, tz);
    const eave = base + 1.45;
    const peak = eave + 1.3;
    const at = (i, r, y) => {
      const a = a0 + (i / GORES) * TAU;
      return V(tx + Math.sin(a) * r, y, tz + Math.cos(a) * r);
    };
    const footAt = (i, r) => {
      const p = at(i, r, 0);
      p.y = H(p.x, p.z) - 0.07;
      return p;
    };
    const Rr = R + 0.12; // the roof's edge overhangs the wall
    const Rm = Rr * 0.5;
    const ym = eave + (peak - eave) * 0.45; // (a straight cone would have it at half: the cloth sags a little)
    const apex = V(tx, peak, tz);
    const shell = { [RED]: [], [WHITE]: [], [LINING]: [] };
    for (let i = 0; i < GORES; i++) {
      const hue = i % 2 ? WHITE : RED;
      const other = i % 2 ? RED : WHITE;
      if (i > 0) {
        shell[hue].push(...quad(footAt(i, R + 0.07), footAt(i + 1, R + 0.07), at(i + 1, R, eave), at(i, R, eave)));
        shell[LINING].push(...flip(quad(footAt(i, R + 0.03), footAt(i + 1, R + 0.03), at(i + 1, R - 0.035, eave), at(i, R - 0.035, eave))));
      }
      shell[hue].push(...quad(at(i, Rr, eave), at(i + 1, Rr, eave), at(i + 1, Rm, ym), at(i, Rm, ym)), [at(i, Rm, ym), at(i + 1, Rm, ym), apex]);
      shell[LINING].push(
        ...flip(quad(at(i, Rr - 0.035, eave - 0.03), at(i + 1, Rr - 0.035, eave - 0.03), at(i + 1, Rm - 0.03, ym - 0.03), at(i, Rm - 0.03, ym - 0.03))),
        [at(i, Rm - 0.03, ym - 0.03), apex.clone().setY(peak - 0.05), at(i + 1, Rm - 0.03, ym - 0.03)]
      );
      // the valance: a dagged tongue hung from the eave over each gore, in the other colour
      const tongue = (r) => {
        const tl = at(i, r + 0.02, eave + 0.012);
        const tr = at(i + 1, r + 0.02, eave + 0.012);
        const tip = at(i + 0.5, r, eave - 0.27);
        return [[tl, at(i, r, eave - 0.13), tip], [tl, tip, at(i + 1, r, eave - 0.13)], [tl, at(i + 1, r, eave - 0.13), tr]];
      };
      shell[other].push(...tongue(Rr - 0.01));
      shell[LINING].push(...flip(tongue(Rr - 0.04)));
    }
    // the door: its cloth parted and drawn back to either hand, tied half way down
    const doorY = Math.min(H(at(0, R, 0).x, at(0, R, 0).z), H(at(1, R, 0).x, at(1, R, 0).z));
    const flaps = (o) => {
      const tie = doorY + 0.78;
      const L = [at(0, R + 0.015 - o, eave), footAt(0, R + 0.07 - o), footAt(0.07, R + 0.13 - o), at(0.11, R + 0.18 - o, tie), at(0.3, R + 0.015 - o, eave)];
      const Rt = [at(1, R + 0.015 - o, eave), footAt(1, R + 0.07 - o), footAt(0.93, R + 0.13 - o), at(0.89, R + 0.18 - o, tie), at(0.7, R + 0.015 - o, eave)];
      return [[L[0], L[1], L[2]], [L[0], L[2], L[3]], [L[0], L[3], L[4]], [Rt[0], Rt[2], Rt[1]], [Rt[0], Rt[3], Rt[2]], [Rt[0], Rt[4], Rt[3]]];
    };
    shell[RED].push(...flaps(0));
    shell[LINING].push(...flip(flaps(0.025)));
    for (const hue of [RED, WHITE, LINING]) fixed.add(mesh(cloth(shell[hue]), hue));
    for (const i of [0.11, 0.89]) {
      const tie = at(i, R + 0.19, doorY + 0.78);
      fixed.add(mesh(box(0.05, 0.07, 0.05), ROPE, { x: tie.x, y: tie.y, z: tie.z, ry: DOOR, shadow: false }));
    }

    // its one pole, through the roof's point: a gilt ball and a pennon at the head
    pole(fixed, V(tx, base - 0.2, tz), V(tx, peak + 0.62, tz), 0.05, 0.03, tone(WOOD, 0.95), 6);
    fixed.add(mesh(cyl(0.07, 0.11, 0.1, 8), tone(LEATHER, 1.1), { x: tx, y: peak + 0.02, z: tz })); // the leather cap where the cloth gathers
    fixed.add(mesh(ball(0.055, 7, 5), GILT, { x: tx, y: peak + 0.66, z: tz }));
    pennon(fixed, V(tx, peak + 0.3, tz).addScaledVector(V(0.48, 0, -0.877), 0.03), V(0.48, 0, -0.877), 0.66, 0.25, RED);

    // pegs round the wall's foot, and short guys from the eave wherever there is room for them
    for (let i = 0; i < GORES; i++) {
      const p = footAt(i, R + 0.13);
      const a = a0 + (i / GORES) * TAU;
      fixed.add(mesh(box(0.035, 0.2, 0.035), tone(WOOD_PALE, 0.9), { x: p.x, y: p.y + 0.1, z: p.z, rx: Math.cos(a) * 0.35, rz: -Math.sin(a) * 0.35, shadow: false }));
      const peg = at(i, R + 0.68, 0);
      if (i < 2 || peg.x > E - 0.3 || peg.z > S - 0.3) continue; // not across the door, nor through the fence
      peg.y = H(peg.x, peg.z);
      timber(fixed, at(i, Rr - 0.01, eave - 0.01), peg.clone().setY(peg.y + 0.06), 0.016, 0.016, tone(ROPE, 0.95), false);
      fixed.add(mesh(box(0.04, 0.24, 0.04), tone(WOOD_PALE, 0.85), { x: peg.x, y: peg.y + 0.07, z: peg.z, rx: Math.cos(a) * 0.4, rz: -Math.sin(a) * 0.4, shadow: false }));
    }

    // what shows through the door: his arming chest against the far wall
    const cxh = tx - out.x * 0.62;
    const czh = tz - out.z * 0.62;
    const chest = stand(cxh, czh, Math.PI / 4, { y: low(cxh, czh, 0.3) });
    chest.add(mesh(box(0.66, 0.3, 0.36), tone(WOOD_DARK, 1.2), { y: 0.15 }));
    chest.add(mesh(box(0.69, 0.07, 0.39), tone(WOOD, 0.95), { y: 0.335 }));
    for (const s of [-1, 1]) chest.add(mesh(box(0.045, 0.39, 0.4), tone(IRON, 1.3), { x: s * 0.2, y: 0.19 }));
    solid(tx, tz, R + 0.05);
  }
  const doorSpot = { x: tx + out.x * (R + 0.95), z: tz + out.z * (R + 0.95) };
  const tent = { x: tx, z: tz, r: R, door: { ...doorSpot, facing: Math.atan2(-out.x, -out.z) } };

  // ---------- the cresset: an iron fire basket on a pole, a pace from the pavilion's door ----------
  const brazier = (() => {
    const px = tx + out.x * (R + 0.75) + aside.x * 0.85;
    const pz = tz + out.z * (R + 0.75) + aside.z * 0.85;
    const base = H(px, pz);
    const head = V(px + 0.02, base + 1.36, pz - 0.015);
    pole(fixed, V(px, base - 0.3, pz), head, 0.042, 0.032, tone(WOOD_DARK, 1.05), 6);
    const iron = tone(IRON, 1.15);
    fixed.add(mesh(cyl(0.045, 0.045, 0.07, 6), iron, { x: head.x, y: head.y - 0.02, z: head.z }));
    const cup = head.y + 0.04;
    const rim = cup + 0.25;
    fixed.add(mesh(cyl(0.09, 0.05, 0.06, 8), iron, { x: head.x, y: cup, z: head.z }));
    fixed.add(mesh(hoop(0.168, 0.014), iron, { x: head.x, y: rim, z: head.z, rx: Math.PI / 2 }));
    fixed.add(mesh(hoop(0.134, 0.011), iron, { x: head.x, y: cup + 0.13, z: head.z, rx: Math.PI / 2 }));
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * TAU;
      pole(fixed, V(head.x + Math.cos(a) * 0.075, cup + 0.02, head.z + Math.sin(a) * 0.075), V(head.x + Math.cos(a) * 0.168, rim, head.z + Math.sin(a) * 0.168), 0.009, 0.009, iron, 4, false);
    }
    // cold by day: the charred ends of last night's wood
    for (const [dx, dz, ry, rz] of [[0.02, 0, 0.3, 0.5], [-0.03, 0.02, 1.9, -0.6], [0.0, -0.03, 4.0, 0.4]]) {
      fixed.add(mesh(box(0.2, 0.045, 0.045), tone(CHAR, 0.9 + rng() * 0.4), { x: head.x + dx, y: cup + 0.11, z: head.z + dz, ry, rz, shadow: false }));
    }
    // after dark: embers, two tongues of flame and a halo — unlit and additive, hidden until the game shows them
    const glow = new THREE.Group();
    glow.name = 'cresset-glow';
    glow.position.set(head.x, cup + 0.1, head.z);
    const lit = (geo, color) => new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, fog: false }));
    const embers = lit(cyl(0.125, 0.075, 0.1, 8), 0xd9601f);
    const outer = lit(cone(0.09, 0.32, 6), 0xff7d26);
    outer.position.y = 0.2;
    const inner = lit(cone(0.048, 0.2, 5), 0xffd66e);
    inner.position.y = 0.16;
    const halo = glowSprite(0xff8a3a, 1.7, 0.42);
    halo.position.y = 0.2;
    glow.add(embers, outer, inner, halo);
    glow.userData = { embers, flames: [outer, inner], halo };
    glow.visible = false;
    group.add(glow);
    solid(px, pz, 0.16);
    return { x: head.x, y: cup + 0.12, z: head.z, glow };
  })();

  // an arming stand on the door's other hand: his helm on its head, his shield on its arm
  {
    const ax = tx + out.x * (R + 0.3) - aside.x * 0.8;
    const az = tz + out.z * (R + 0.3) - aside.z * 0.8;
    const g = stand(ax, az, DOOR + 0.25);
    g.add(mesh(cyl(0.028, 0.038, 1.6, 6), tone(WOOD, 0.9), { y: 0.5 }));
    g.add(mesh(box(0.64, 0.05, 0.05), tone(WOOD, 1.0), { y: 1.06 }));
    // a flat-topped helm: a gilt band across the sights, and a gilt bar down from it over the breaths (the bar
    // stops at the band — it ran on above it until 2026-12-07, and the two made a cross on the helm's face)
    g.add(mesh(cyl(0.1, 0.113, 0.25, 8), STEEL, { y: 1.44, ry: Math.PI / 8 }));
    g.add(mesh(cyl(0.086, 0.1, 0.025, 8), tone(STEEL, 1.08), { y: 1.577, ry: Math.PI / 8 }));
    g.add(mesh(box(0.024, 0.144, 0.014), GILT, { y: 1.402, z: 0.102, shadow: false }));
    g.add(mesh(box(0.19, 0.022, 0.014), GILT, { y: 1.485, z: 0.1, shadow: false }));
    for (const s of [-1, 1]) g.add(mesh(box(0.062, 0.012, 0.016), INK, { x: s * 0.05, y: 1.487, z: 0.101, shadow: false })); // the sights
    for (const s of [-1, 1]) for (const dy of [0, 0.03]) g.add(mesh(box(0.012, 0.012, 0.012), INK, { x: s * 0.04, y: 1.39 + dy, z: 0.105, shadow: false })); // the breaths
    // his shield: white, a red chevron
    const sh = new THREE.Group();
    sh.position.set(0.19, 0.74, 0.07);
    sh.rotation.set(-0.05, 0, 0.06);
    sh.add(mesh(heater(0.44, 0.56), WHITE));
    chevron(sh, 0.36, RED, { y: 0.12, z: 0.02 });
    g.add(sh);
    g.add(mesh(box(0.03, 0.2, 0.014), LEATHER, { x: 0.19, y: 1.0, z: 0.05, rx: -0.1 }));
    g.add(mesh(box(0.035, 0.34, 0.02), tone(LEATHER, 0.85), { x: -0.2, y: 0.9, z: 0.035 })); // a belt hung over the other arm
    g.add(mesh(box(0.05, 0.05, 0.012), GILT, { x: -0.2, y: 0.74, z: 0.045, shadow: false }));
    solid(ax, az, 0.3);
  }

  // ---------- the workbench, along the south fence west of the pavilion ----------
  const bench = (() => {
    const cx = E - 5.4;
    const cz = S - 0.72;
    const manZ = cz - 0.66; // a man stands on its north side, facing south
    const T = H(cx, manZ) + 0.74; // the top, level, at his working height
    const L = 1.9;
    const Wd = 0.66;
    const thick = 0.07;
    for (const k of [-1, 0, 1]) {
      fixed.add(mesh(box(L + (rng() - 0.5) * 0.08, thick, Wd / 3 - 0.012), tone(WOOD_PALE, 0.82 + rng() * 0.2), { x: cx + (rng() - 0.5) * 0.04, y: T - thick / 2, z: cz + (k * Wd) / 3 }));
    }
    // two trestles: a bar under the boards on four splayed legs, each down to its own ground
    for (const s of [-1, 1]) {
      const bx = cx + s * (L / 2 - 0.34);
      fixed.add(mesh(box(0.09, 0.08, Wd + 0.06), WOOD_DARK, { x: bx, y: T - thick - 0.04, z: cz }));
      for (const t of [-1, 1]) {
        for (const u of [-1, 1]) {
          const fx = bx + u * 0.17;
          const fz = cz + t * (Wd / 2 + 0.1);
          pole(fixed, V(fx, H(fx, fz) - 0.06, fz), V(bx + u * 0.03, T - thick - 0.05, cz + t * (Wd / 2 - 0.07)), 0.036, 0.03, tone(WOOD_DARK, 0.95 + rng() * 0.25), 5);
        }
      }
    }
    timber(fixed, V(cx - L / 2 + 0.34, T - 0.42, cz), V(cx + L / 2 - 0.34, T - 0.42, cz), 0.05, 0.04, tone(WOOD, 0.9)); // a stretcher between them

    // what lies on it (x east along the bench, z south across it; the man stands at z -0.66)
    const top = new THREE.Group();
    top.position.set(cx, T, cz);
    fixed.add(top);
    // a crossbow half built: the tiller, its nut seated, and the bow waiting beside it
    top.add(mesh(box(0.62, 0.045, 0.05), tone(WOOD, 1.1), { x: 0.0, y: 0.024, z: -0.18 }));
    top.add(mesh(box(0.2, 0.03, 0.04), tone(WOOD, 1.0), { x: -0.34, y: 0.02, z: -0.18 }));
    top.add(mesh(cyl(0.02, 0.02, 0.054, 6), 0xd8cfb8, { x: 0.08, y: 0.045, z: -0.18, rx: Math.PI / 2, shadow: false })); // the nut, of horn
    top.add(mesh(box(0.05, 0.012, 0.055), tone(IRON, 1.4), { x: 0.24, y: 0.05, z: -0.18, shadow: false }));
    for (const s of [-1, 1]) pole(top, V(0.02, 0.022, 0.1), V(0.02 + s * 0.34, 0.022, 0.0), 0.02, 0.011, 0x8f7444, 5);
    top.add(mesh(box(0.07, 0.03, 0.045), LEATHER, { x: 0.02, y: 0.03, z: 0.1, shadow: false })); // its grip, bound
    top.add(mesh(hoop(0.04, 0.008), tone(IRON, 1.4), { x: 0.36, y: 0.01, z: 0.14, rx: Math.PI / 2, shadow: false })); // the stirrup, not yet on
    // a mallet
    top.add(mesh(cyl(0.046, 0.046, 0.13, 6), tone(WOOD_PALE, 1.0), { x: 0.52, y: 0.046, z: -0.13, rx: Math.PI / 2 }));
    top.add(mesh(cyl(0.014, 0.016, 0.27, 5), tone(WOOD, 0.9), { x: 0.52, y: 0.05, z: 0.03, rx: Math.PI / 2 }));
    // quarrels, fletched and headed
    for (let k = 0; k < 4; k++) {
      const qg = new THREE.Group();
      qg.position.set(-0.5 + k * 0.05, 0.013, 0.02 + (k % 2) * 0.03);
      qg.rotation.y = (rng() - 0.5) * 0.3;
      qg.add(mesh(cyl(0.011, 0.011, 0.3, 4), tone(ASH, 0.95 + rng() * 0.15), { rx: Math.PI / 2, shadow: false }));
      qg.add(mesh(cone(0.017, 0.055, 4), tone(IRON, 1.5), { z: 0.175, rx: Math.PI / 2, shadow: false }));
      qg.add(mesh(box(0.004, 0.036, 0.08), 0xcfc4a6, { z: -0.1, shadow: false }));
      qg.add(mesh(box(0.036, 0.004, 0.08), 0xcfc4a6, { z: -0.1, shadow: false }));
      top.add(qg);
    }
    // a coil of rope
    top.add(mesh(hoop(0.105, 0.024, 9), ROPE, { x: -0.76, y: 0.024, z: -0.04, rx: Math.PI / 2 }));
    top.add(mesh(hoop(0.095, 0.022, 9), tone(ROPE, 0.9), { x: -0.755, y: 0.066, z: -0.035, rx: Math.PI / 2, rz: 0.7 }));
    top.add(mesh(box(0.2, 0.022, 0.022), tone(ROPE, 0.95), { x: -0.7, y: 0.012, z: 0.13, ry: 0.5, shadow: false }));
    // a small stake anvil, its spike driven into the board
    const iron = tone(IRON, 1.35);
    top.add(mesh(box(0.075, 0.016, 0.075), tone(IRON, 1.1), { x: 0.78, y: 0.008, z: 0.02 }));
    top.add(mesh(box(0.038, 0.1, 0.038), iron, { x: 0.78, y: 0.06, z: 0.02 }));
    top.add(mesh(box(0.15, 0.045, 0.06), iron, { x: 0.775, y: 0.13, z: 0.02 }));
    top.add(mesh(cone(0.024, 0.09, 5), iron, { x: 0.89, y: 0.132, z: 0.02, rz: -Math.PI / 2 }));
    // shavings, on the board and under it
    for (let i = 0; i < 5; i++) top.add(mesh(box(0.05, 0.012, 0.02), tone(WOOD_PALE, 1.2), { x: -0.2 + rng() * 0.5, y: 0.007, z: -0.3 + rng() * 0.12, ry: rng() * TAU, shadow: false }));
    for (let i = 0; i < 8; i++) {
      const sx = cx - 0.6 + rng() * 1.2;
      const sz = manZ - 0.15 + rng() * 0.5;
      fixed.add(mesh(box(0.05 + rng() * 0.04, 0.022, 0.025), tone(WOOD_PALE, 1.1 + rng() * 0.15), { x: sx, y: H(sx, sz) + 0.006, z: sz, ry: rng() * TAU, rx: (rng() - 0.5) * 0.4, shadow: false }));
    }
    // staves for more bolts, leaned on the fence behind it
    for (let i = 0; i < 3; i++) {
      const sx = cx + 0.55 + i * 0.07;
      pole(fixed, P(sx, cz + 0.42, -0.02), V(sx + 0.03 * i, H(sx, S) + 0.86, S - 0.03), 0.014, 0.012, tone(ASH, 0.9 + rng() * 0.2), 4, false);
    }
    for (const dx of [-0.7, -0.235, 0.235, 0.7]) solid(cx + dx, cz, 0.3);
    return { x: cx, z: manZ, facing: 0 };
  })();

  // ---------- a bench to sit on, by the east fence, and what is left on it ----------
  const seat = (() => {
    const cx = E - 0.55;
    const cz = yz - 1.5;
    const top = H(cx - 0.1, cz) + 0.37;
    fixed.add(mesh(box(0.3, 0.06, 1.32), tone(WOOD, 1.0), { x: cx, y: top - 0.03, z: cz, ry: 0.02 }));
    for (const s of [-1, 1]) {
      for (const t of [-1, 1]) {
        const fx = cx + s * 0.16;
        const fz = cz + t * 0.56;
        pole(fixed, V(fx, H(fx, fz) - 0.06, fz), V(cx + s * 0.09, top - 0.04, cz + t * 0.5), 0.03, 0.027, tone(WOOD_DARK, 1.0 + rng() * 0.2), 5);
      }
    }
    // a cloak thrown down on one end of it, and a leather flask
    const WOAD = 0x4d6076;
    fixed.add(mesh(box(0.33, 0.04, 0.36), WOAD, { x: cx, y: top + 0.018, z: cz + 0.44, ry: 0.12 }));
    fixed.add(mesh(box(0.035, 0.24, 0.33), tone(WOAD, 0.88), { x: cx - 0.165, y: top - 0.09, z: cz + 0.45, ry: 0.12, rz: -0.08 }));
    fixed.add(mesh(box(0.2, 0.05, 0.16), tone(WOAD, 1.1), { x: cx + 0.02, y: top + 0.05, z: cz + 0.4, ry: 0.5 }));
    fixed.add(mesh(cyl(0.05, 0.05, 0.13, 6), LEATHER, { x: cx - 0.02, y: top + 0.05, z: cz - 0.38, rz: Math.PI / 2, ry: 0.4 }));
    fixed.add(mesh(cyl(0.016, 0.02, 0.05, 5), tone(LEATHER, 0.8), { x: cx - 0.02, y: top + 0.11, z: cz - 0.38, shadow: false }));
    for (const t of [-1, 1]) solid(cx, cz + t * 0.34, 0.27);

    // a water bucket by its north end, a dipper hooked on the rim
    const bx = cx - 0.12;
    const bz = cz - 1.05;
    const b = stand(bx, bz, rng() * TAU, { y: low(bx, bz, 0.15) });
    b.add(mesh(cyl(0.155, 0.128, 0.27, 8), tone(WOOD, 0.95), { y: 0.135 }));
    for (const y of [0.07, 0.21]) b.add(mesh(cyl(0.158 - (0.27 - y) * 0.1 + 0.027, 0.156 - (0.27 - y) * 0.1 + 0.025, 0.025, 8), tone(IRON, 1.2), { y, shadow: false }));
    b.add(mesh(cyl(0.135, 0.135, 0.012, 8), 0x4a5d68, { y: 0.268, shadow: false })); // the water
    b.add(mesh(box(0.02, 0.2, 0.02), WOOD_PALE, { x: 0.13, y: 0.33, rz: -0.35 }));
    b.add(mesh(cyl(0.035, 0.03, 0.04, 6), WOOD_PALE, { x: 0.09, y: 0.25, shadow: false }));
    solid(bx, bz, 0.2);

    // a spare shield leaned against the fence
    const sx = E - 0.2;
    const sz = yz - 4.4;
    const sh = stand(sx, sz, -Math.PI / 2 + 0.15);
    const board = new THREE.Group();
    board.position.set(0, 0.31, 0);
    board.rotation.x = -0.33; // its head back against the rail
    board.add(mesh(heater(0.42, 0.54), tone(RED, 0.82)));
    board.add(mesh(box(0.4, 0.07, 0.008), tone(WHITE, 0.9), { y: 0.1, z: 0.019, shadow: false }));
    sh.add(board);
    solid(sx - 0.1, sz, 0.2);
    return { x: cx - 0.36, z: cz, facing: -Math.PI / 2, height: 0.37 };
  })();

  bakeDeep(fixed, { smallBelow: 0.3 });

  // where the knight stands: before the pells, between the middle one and the next, looking to the open side
  const post = { x: pellX - 1.5, z: yz + 1.5, facing: 0 };
  post.facing = Math.atan2(W - post.x, yz - post.z);

  return { group, colliders, pells, butt, bench, post, tent, brazier, seat };
}

// ---------- Sir Warin ----------

// What he wears under the surcoat: a hauberk of mail (man.js's tunic and hose, in steel), his own cropped
// grey hair and a short grey beard.
const KNIGHT_LOOK = {
  tunic: 0x8b9198,
  hose: 0x7c838a,
  shoe: 0x4a4440,
  belt: 0x5a3a24,
  skin: 0xc49470,
  beard: 0xb9b6ae,
  brow: 0x8f8c85,
  hair: 0xa5a29a,
  head: 'bare',
  chin: 'short',
  cape: false,
  pads: false,
  palm: false,
  apron: null,
  sleeves: 'long',
};
const KNIGHT_SIZE = 1.1; // a little taller than the villagers

// The village man's rig (src/folk/man.js) dressed as an old knight: a white surcoat to the knee with a red
// chevron on the breast, over mail; his coif pushed back in a roll round his neck; a sword at his left hip
// and gilt spurs at his heels. Everything is hung on the rig's own joints and folded into the one skin, so
// man.js's animator moves him as it moves any villager: anim.update(dt, { gaze, speak, … }), anim.nod().
//   → { group, rig, anim, height }   group: origin at his feet; rotation.y = a faces (sin a, cos a)
export function buildKnight({ seed = 5 } = {}) {
  const rig = buildMan({ ...KNIGHT_LOOK, overcoat: true });
  // the thatcher's things (his leggett, a handful of straw, the spar rod and hook, a yealm): hidden, they were never
  // drawn, but every one was walked each frame with the rest of him — as foeMesh.js's fighters, he goes without them
  for (const k of ['leggett', 'handful', 'rod', 'hook', 'shouldered']) rig[k].removeFromParent();
  const { body, chest, head, legs } = rig;
  const flat = (m, k) => ((m.scale.z = k), m);
  const SURCOAT = 0xe6dfcd;
  const MAIL = 0x7f858c;

  // the surcoat: over his chest and shoulders (sleeveless: the mail shows at his arms)…
  chest.add(flat(mesh(cyl(0.179, 0.16, 0.33, 10), SURCOAT, { y: 0.162 }), 0.76));
  chest.add(flat(mesh(cyl(0.108, 0.208, 0.095, 10), tone(SURCOAT, 0.97), { y: 0.357 }), 0.8));
  // …and hung from his belt to the knee, the hem grey with the yard's dust, slit before for the saddle
  body.add(flat(mesh(cyl(0.172, 0.245, 0.4, 10), SURCOAT, { y: -0.105 }), 0.8));
  body.add(flat(mesh(cyl(0.246, 0.25, 0.03, 10), tone(SURCOAT, 0.84), { y: -0.3 }), 0.8));
  body.add(mesh(box(0.014, 0.17, 0.012), tone(SURCOAT, 0.55), { y: -0.225, z: 0.185, rx: -0.145, shadow: false }));
  // his device, a red chevron on the breast: two bars laid on the two faces of the cloth there
  const breast = (x, y) => {
    const r = 0.16 + (0.019 * (y + 0.003)) / 0.33;
    return 0.76 * r - 0.2466 * Math.abs(x);
  };
  for (const s of [-1, 1]) {
    const pts = [];
    for (const [x, y] of [[0.003, 0.29], [0.003, 0.236], [0.1, 0.176], [0.1, 0.122]]) {
      pts.push([s * x, y, breast(x, y) + 0.001], [s * x, y, breast(x, y) + 0.012]);
    }
    chest.add(mesh(hull(pts), 0xa63a2c, { shadow: false }));
  }
  // his mail coif pushed back: a roll of it round his neck, the rest lying between his shoulders
  chest.add(mesh(hoop(0.09, 0.037, 9), MAIL, { y: 0.44, z: -0.012, rx: Math.PI / 2 + 0.2 }));
  const hood = mesh(ball(0.095, 7, 5), tone(MAIL, 0.9), { y: 0.395, z: -0.13 });
  hood.scale.set(1.15, 0.85, 0.6);
  chest.add(hood);

  // his sword belt, over the surcoat; the long end of it hanging from the buckle
  body.add(flat(mesh(cyl(0.186, 0.19, 0.05, 10), 0x4f3220, { y: 0.085 }), 0.8));
  body.add(mesh(box(0.05, 0.055, 0.012), GILT, { x: -0.03, y: 0.085, z: 0.152, shadow: false }));
  body.add(mesh(box(0.035, 0.17, 0.012), 0x4f3220, { x: 0.03, y: -0.005, z: 0.162, rx: -0.145, rz: 0.1, shadow: false }));
  // his sword in its scabbard at his left hip, the hilt forward, the point back
  const sword = new THREE.Group();
  sword.position.set(0.214, 0.072, 0.0);
  sword.rotation.set(0.42, 0, 0);
  sword.add(mesh(box(0.024, 0.56, 0.052), 0x3d2a1e, { y: -0.28 }));
  sword.add(mesh(box(0.03, 0.07, 0.056), tone(GILT, 0.9), { y: -0.54 })); // the chape
  sword.add(mesh(box(0.032, 0.05, 0.06), GILT, { y: -0.02 })); // the locket
  sword.add(mesh(box(0.026, 0.026, 0.2), STEEL, { y: 0.024 })); // the cross
  sword.add(mesh(cyl(0.016, 0.018, 0.105, 6), 0x4a3526, { y: 0.09 })); // the grip
  sword.add(mesh(cyl(0.036, 0.036, 0.022, 8), STEEL, { y: 0.166, rz: Math.PI / 2 })); // a wheel pommel
  body.add(sword);
  rig.sword = sword;

  // gilt prick spurs
  for (const leg of legs) {
    const f = leg.foot;
    f.add(mesh(box(0.104, 0.016, 0.022), GILT, { y: -0.012, z: -0.062, shadow: false }));
    for (const s of [-1, 1]) f.add(mesh(box(0.012, 0.016, 0.1), GILT, { x: s * 0.049, y: -0.012, z: -0.015, shadow: false }));
    f.add(mesh(cone(0.014, 0.075, 5), GILT, { y: -0.006, z: -0.105, rx: -Math.PI / 2 - 0.15, shadow: false }));
    f.add(mesh(box(0.1, 0.012, 0.026), 0x4f3220, { y: 0.012, z: 0.04, shadow: false }));
  }
  // an old cut through one brow
  head.add(mesh(box(0.01, 0.07, 0.012), tone(KNIGHT_LOOK.skin, 0.74), { x: 0.07, y: 0.2, z: 0.132, rz: -0.3, shadow: false }));

  // fold the new pieces as man.js folded his own, and into his one cloth
  bake(rig.group);
  rig.group.traverse((o) => {
    if (o.isMesh && o.material.vertexColors && o.material !== rig.cloth) o.material = rig.cloth;
  });
  rig.group.scale.setScalar(KNIGHT_SIZE);
  const anim = createManAnimator(rig, { seed });
  rig.group.updateMatrixWorld(true);
  rig.skin = skinFigure(rig.group, rig.cloth); // one draw call, as a householder is
  anim.reset();
  head.updateWorldMatrix(true, false);
  const height = head.getWorldPosition(new THREE.Vector3()).y + 0.315 * KNIGHT_SIZE; // to the crown of his head, standing
  return { group: rig.group, rig, anim, height };
}
