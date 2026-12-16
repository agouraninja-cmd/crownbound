import * as THREE from 'three';
import { mesh, hull, roughen, soup, tintFaces, makeRng } from '../meshUtils.js';
import { GROTTO, TUNNEL, FALLS, FALLS_TOP, LIBRARY_BOX, SUMMIT_STAIR } from './terrain.js';
import { rockFace } from './walls.js';
import { plantOn } from './jungle.js';
import { drape } from './vines.js';
import { wall, doorLeaf, lantern, stoneTone, SAND, SAND_LIGHT, SAND_DARK, OAK, OAK_DARK, BRASS, PAVING, PAVING_DARK } from './stone.js';
import { createSign } from './signs.js';

// What is cut into the crag and hung on it: the lip the falls pour over; the
// grotto behind the falls, its ledge, its pool and the steps up out of the
// water, and the library's water gate in its back wall; the dry door to the
// right of the falls, carved in the face, and the tunnel behind it to the
// library's second door; and the top of the falls, where a man who has hiked up the
// trail may stand at the lip, in the stream where it pours over, and jump.
//
//   faceOpenings(run, a, y)   true where the crag's face is left open (the grotto's mouth, the door)
//   buildCrag({ g, rock, floors, colliders, boxes, rng, signs, garden, vineStrands }) → { lights, rooms, spots }

const ROCK = 0xbca27c;
const ROCK_DARK = 0x8f7d66;

// the grotto's mouth: a rough arch the width of the falls; the door: a dressed arch
export function faceOpenings(run, a, y) {
  if (run.axis !== 'x' || run.at !== FALLS.face) return false;
  if (a > GROTTO.x0 && a < GROTTO.x1) {
    const k = (a - (GROTTO.x0 + GROTTO.x1) / 2) / ((GROTTO.x1 - GROTTO.x0) / 2 + 0.3);
    return y < Math.min(GROTTO.ceil - 0.1, 3.3 + 1.3 * Math.sqrt(Math.max(0, 1 - k * k)));
  }
  if (a > TUNNEL.x0 && a < TUNNEL.x1) return y < TUNNEL.ceil + 0.2;
  return false;
}

const rockBox = (w, h, d, seed) => {
  const geo = soup(new THREE.BoxGeometry(w, h, d, 2, 2, 2));
  roughen(geo, Math.min(w, h, d) * 0.12, seed);
  return geo;
};

// Mist gardens cling to the face in staggered bands. The low ledges
// stop on either side of the doors and stay above the swimmers' heads.
// Fold into the wind-blown foliage and vines already drawn for the campus.
function mistGardens(garden, strands) {
  const rng = makeRng(730);
  for (const [x0, x1, height, length] of [
    [-45.8, -41.3, 6.5, 5.2], [-43.7, -37.8, 11, 5], [-38.1, -34.3, 4.1, 3.4],
    [-36.7, -33, 14.3, 4.4], [-34.4, -28, 9.1, 6.4], [-29.5, -25.6, 5.2, 3.4],
    [-29, -23.5, 12.5, 5.5], [-25.7, -23.6, 7.8, 3.2],
    [-15.5, -13.4, 6.4, 4.3], [-15.7, -11.3, 12.4, 5.6],
    [-12.4, -8.3, 7.1, 1.7], [-9.8, -6.5, 10.3, 4.3],
  ]) {
    const n = Math.ceil(x1 - x0);
    for (let i = 0; i <= n; i++) {
      const x = x0 + (x1 - x0) * i / n;
      const y = height + 0.33 * Math.sin(x * 0.96);
      const z = FALLS.face + 0.51 + 0.25 * rng();
      plantOn(garden, 'rock', x, y - 0.41, z - 0.4, { rng, size: 0.9 + 0.28 * rng() });
      plantOn(garden, i % 3 ? 'shrub' : 'ear', x, y, z, {
        rng, size: 1.25, bloom: i % 2 ? 0xf87086 : null,
      });
      if (i % 2) plantOn(garden, 'fern', x, y, z + 0.24, { rng, size: 1.5 });
      strands.push(...drape([x - 0.35, z + 0.34], [x + 0.35, z + 0.34], y, [0, 1], {
        rng, every: 0.4, len: [0.96, length], gaps: 0.26,
      }));
    }
  }
  for (let i = 0; i < 10; i++) {
    const z = -41.4 + i * 1.08;
    plantOn(garden, i % 3 ? 'shrub' : 'bamboo', -48.83, 0, z, { rng, bloom: 0xffaca3, size: 1.45 });
    plantOn(garden, 'fern', -48.5, 0, z + 0.25, { rng, size: 1.2 });
  }
}

// The old west-bank path now spans the inlet. Its central span is high
// enough to swim under. The rails follow the ramps instead of blocking boats
// or swimmers all the way down to the bed.
function inletBridge(g, floors, colliders) {
  const x = -32;
  const levels = [[-42, 0.02], [-37.8, 2.15], [-33.6, 2.15], [-29.4, 0.02]];
  for (let i = 1; i < levels.length; i++) {
    const [za, ya] = levels[i - 1];
    const [zb, yb] = levels[i];
    const yAt = (t) => ya + t * (yb - ya);
    const zAt = (t) => za + t * (zb - za);
    const rx = -Math.atan2(yb - ya, zb - za);
    const length = Math.hypot(yb - ya, zb - za);
    floors.ramp({ minX: x - 1, maxX: x + 1, minZ: za, maxZ: zb, axis: 'z', y0: ya, y1: yb });
    for (let j = 0; j < 14; j++) {
      const t = (j + 0.5) / 14;
      g.add(mesh(new THREE.BoxGeometry(2.1, 0.105, length / 14 - 0.012), j % 2 ? OAK : 0x99613d, { x, y: yAt(t) - 0.04, z: zAt(t), rx }));
    }
    for (const side of [x - 0.94, x + 0.94]) {
      for (const h of [-0.14, 0.5, 1]) {
        g.add(mesh(new THREE.BoxGeometry(0.12, h < 0 ? 0.17 : 0.075, length + 0.05), h === 1 ? BRASS : OAK_DARK, { x: side, y: yAt(0.5) + h, z: zAt(0.5), rx }));
      }
      for (let j = 0; j < 4; j++) {
        const t = j / 3;
        if (j !== 0 || i === 1) {
          g.add(mesh(new THREE.BoxGeometry(0.12, 1.26, 0.12), OAK_DARK, { x: side, y: yAt(t) + 0.46, z: zAt(t) }));
          g.add(mesh(new THREE.CylinderGeometry(0.06, 0.11, 0.14, 5), BRASS, { x: side, y: yAt(t) + 1.14, z: zAt(t) }));
        }
        if (j < 3) colliders.push({ minX: side - 0.07, maxX: side + 0.07, minZ: zAt(t), maxZ: zAt(t + 1 / 3), y0: Math.min(yAt(t), yAt(t + 1 / 3)), y1: Math.max(yAt(t), yAt(t + 1 / 3)) + 1.2 });
      }
      if (i === 2) for (const z of [za, zb]) {
        g.add(mesh(new THREE.CylinderGeometry(0.14, 0.24, 5.1, 8), OAK_DARK, { x: side, y: -0.5, z }));
        colliders.push({ x: side, z, r: 0.16, y0: -3.1, y1: 2.2 });
        lantern(g, { x: side, y: 3.56, z, chain: 0 });
      }
    }
  }
}

export function buildCrag({ g, rock, floors, colliders, boxes, rng, signs, garden, vineStrands }) {
  const lights = [];
  const spots = [];
  const G = GROTTO;
  const T = TUNNEL;
  inletBridge(g, floors, colliders);
  if (garden && vineStrands) mistGardens(garden, vineStrands);
  // The south bank rises into thick jungle. Stop the eye just before
  // its overhanging ferns, including on either side of the sandy cove.
  for (const [minX, maxX, minZ, maxZ] of [
    [-33, -22, -21.45, -18], [-22, -10, -17.55, -16.6], [-10, -6, -21.45, -18],
    [-22, -21.65, -21, -17], [-10.35, -10, -21, -17],
  ]) boxes.push({ minX, maxX, minY: -1, maxY: 5, minZ, maxZ });

  // ---------- the lip of the falls ----------
  {
    const lip = rockBox(FALLS.x1 - FALLS.x0 + 0.6, 0.28, 1.1, 3);
    tintFaces(lip, (x, y, z, ny, c) => c.setHex(0xc4ae8a).multiplyScalar(0.9 + ny * 0.15));
    rock.add(lip, { x: (FALLS.x0 + FALLS.x1) / 2, y: FALLS.lip - 0.12, z: FALLS.face + 0.3 });
    // worn boulders either side of the cleft at the top
    for (const [x, s] of [[FALLS.x0 - 1.3, 1.0], [FALLS.x1 + 1.2, 0.9], [FALLS.x0 - 0.5, 0.55], [FALLS.x1 + 0.4, 0.5]]) {
      const b = soup(new THREE.DodecahedronGeometry(s, 0));
      roughen(b, 0.12, Math.round(x * 10));
      tintFaces(b, (cx, cy, cz, ny, c) => c.setHex(ROCK).multiplyScalar(0.8 + ny * 0.25));
      rock.add(b, { x, y: FALLS.lip + s * 0.3, z: FALLS.face - 0.4 });
    }
  }

  // ---------- the library's light-well, up through the floor of the cleft ----------
  {
    const W = LIBRARY_BOX.well;
    const top = FALLS.lip - 0.2;
    const shaft = new THREE.CylinderGeometry(W.r + 0.02, W.r + 0.02, top - W.top + 0.3, 12, 1, true);
    shaft.scale(-1, 1, 1); // seen from inside
    g.add(mesh(shaft, SAND_DARK, { x: W.x, y: (top + W.top) / 2 - 0.1, z: W.z }));
    // a curb of dressed stones round its mouth, standing up out of the stream
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      g.add(mesh(new THREE.BoxGeometry(0.62, 0.62, 0.42), stoneTone(rng, SAND_LIGHT, 0.04), { x: W.x + Math.sin(a) * (W.r + 0.24), y: top + 0.28, z: W.z + Math.cos(a) * (W.r + 0.24), ry: a }));
    }
    g.add(mesh(new THREE.TorusGeometry(W.r + 0.24, 0.1, 4, 16), SAND_LIGHT, { x: W.x, y: top + 0.6, z: W.z, rx: Math.PI / 2 }));
  }

  // ---------- the grotto ----------
  {
    const P = G.pool;
    // its floor: the ledge round the west side and the back, the pool's rocky bed
    g.add(mesh(new THREE.BoxGeometry(P.x0 - G.x0, 2.2, G.z1 - G.z0), stoneTone(rng, ROCK_DARK, 0.05), { x: (G.x0 + P.x0) / 2, y: G.ledge - 1.1, z: (G.z0 + G.z1) / 2 }));
    g.add(mesh(new THREE.BoxGeometry(G.x1 - P.x0, 2.2, P.z0 - G.z0), stoneTone(rng, ROCK_DARK, 0.05), { x: (P.x0 + G.x1) / 2, y: G.ledge - 1.1, z: (G.z0 + P.z0) / 2 }));
    g.add(mesh(new THREE.BoxGeometry(P.x1 - P.x0, 0.6, P.z1 - P.z0 + 0.1), stoneTone(rng, 0x4f5a50, 0.05), { x: (P.x0 + P.x1) / 2, y: P.bed - 0.3, z: (P.z0 + P.z1) / 2 }));
    // a dressed kerb along the ledge's edge over the water
    g.add(mesh(new THREE.BoxGeometry(P.x1 - P.x0, 0.14, 0.3), SAND_DARK, { x: (P.x0 + P.x1) / 2, y: G.ledge + 0.02, z: P.z0 + 0.1 }));
    g.add(mesh(new THREE.BoxGeometry(0.3, 0.14, P.z1 - P.z0), SAND_DARK, { x: P.x0 + 0.1, y: G.ledge + 0.02, z: (P.z0 + P.z1) / 2 }));
    // the steps up out of the water, onto the back ledge
    const S = G.steps;
    floors.ramp({ minX: S.x0, maxX: S.x1, minZ: P.z0, maxZ: P.z0 + 1.6, axis: 'z', y0: G.ledge, y1: P.bed + 0.3 });
    for (let i = 0; i < 4; i++) {
      const z0 = P.z0 + i * 0.4;
      const top = G.ledge - (i + 1) * ((G.ledge - (P.bed + 0.3)) / 4) + 0.3;
      g.add(mesh(new THREE.BoxGeometry(S.x1 - S.x0, top - P.bed, 0.42), stoneTone(rng, SAND_LIGHT, 0.04), { x: (S.x0 + S.x1) / 2, y: (top + P.bed) / 2, z: z0 + 0.2 }));
    }
    // the water's edge: a man may step down into the pool anywhere, but climbs out by the steps
    colliders.push(
      { minX: P.x0, maxX: S.x0, minZ: P.z0 - 0.08, maxZ: P.z0 + 0.06, y0: P.bed - 1, y1: G.ledge },
      { minX: S.x1, maxX: P.x1, minZ: P.z0 - 0.08, maxZ: P.z0 + 0.06, y0: P.bed - 1, y1: G.ledge },
      { minX: P.x0 - 0.06, maxX: P.x0 + 0.08, minZ: P.z0, maxZ: P.z1, y0: P.bed - 1, y1: G.ledge },
    );
    // the walls, of the crag's own rock, up to the roof; the back wall round the library's water gate
    const cave = (axis, at, a0, a1, side, lo, openings) => rockFace(rock, { axis, at, a0, a1, side }, false, openings, () => [lo, G.ceil + 0.4]);
    cave('z', G.x0, G.z0, G.z1, 1, G.ledge - 0.4);
    cave('z', G.x1, G.z0, G.z1, -1, P.bed - 0.4);
    const gate = (run, a, y) => a > -22.2 && a < -17.8 && y < 4.5;
    cave('x', G.z0, G.x0, G.x1, 1, G.ledge - 0.4, gate);
    colliders.push({ minX: G.x0, maxX: -22, minZ: G.z0 - 0.3, maxZ: G.z0 + 0.1, y0: -1, y1: 6 }, { minX: -18, maxX: G.x1, minZ: G.z0 - 0.3, maxZ: G.z0 + 0.1, y0: -1, y1: 6 });
    // the water gate: a dressed arch, two steps up to the library's floor
    wall(g, { axis: 'x', at: G.z0 + 0.12, from: -22.9, to: -17.1, y0: G.ledge, y1: G.ceil, t: 0.3, openings: [{ a0: -22, a1: -18, b0: G.ledge, b1: 4.4, arch: true }], rng });
    // The whole width of the arch is a swim-in landing. Twin lights
    // leading through the curtain mark its edges from out in the lake.
    for (const x of [S.x0 - 0.17, S.x1 + 0.17]) {
      for (const z of [-43.3, -45.8]) {
        g.add(mesh(new THREE.CylinderGeometry(0.09, 0.13, 6, 6), OAK_DARK, { x, y: -2.6, z }));
        g.add(mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.1, 8), BRASS, { x, y: 0.4, z }));
        lantern(g, { x, y: 0.69, z, chain: 0 });
        colliders.push({ x, z, r: 0.13, y0: -6, y1: 1.1 });
      }
    }
    for (const x of [-21.3, -18.7]) g.add(mesh(new THREE.CylinderGeometry(0.026, 0.026, 1.13, 6), BRASS, { x, y: 4.29, z: G.z0 + 0.4 }));
    const gateName = createSign({ width: 3.4, height: 0.55, frame: BRASS });
    gateName.group.position.set(-20, 3.63, G.z0 + 0.4);
    gateName.write({ title: 'Library  •  Lantern Café' }, { atOnce: true });
    signs.push(gateName);
    // the roof, rough underneath, with stone hanging from it
    const roof = rockBox(G.x1 - G.x0 + 0.8, 1.4, G.z1 - G.z0 + 0.3, 9);
    tintFaces(roof, (x, y, z, ny, c) => c.setHex(ROCK_DARK).multiplyScalar(0.8 + ny * 0.2));
    rock.add(roof, { x: (G.x0 + G.x1) / 2, y: G.ceil + 0.6, z: (G.z0 + G.z1) / 2 - 0.25 });
    for (let i = 0; i < 7; i++) {
      const drip = soup(new THREE.ConeGeometry(0.18 + rng() * 0.2, 0.6 + rng() * 0.9, 5));
      tintFaces(drip, (x, y, z, ny, c) => c.setHex(ROCK).multiplyScalar(0.85));
      rock.add(drip, { x: G.x0 + 0.6 + rng() * (G.x1 - G.x0 - 1.2), y: G.ceil - 0.4, z: G.z0 + 0.4 + rng() * 3.2, rx: Math.PI });
    }
    // lamps either side of the gate, and the light they throw on the water
    lantern(g, { x: -23.3, y: 2.3, z: G.z0 + 0.35, chain: 0 });
    lantern(g, { x: -16.7, y: 2.3, z: G.z0 + 0.35, chain: 0 });
    for (const x of [-23.3, -16.7]) g.add(mesh(new THREE.BoxGeometry(0.08, 0.5, 0.35), 0x3c3934, { x, y: 2.05, z: G.z0 + 0.18 }));
    const light = new THREE.PointLight(0xffd2a0, 5, 10, 1.6);
    light.position.set(-20, 2.6, G.z0 + 1.2);
    lights.push(light);
    boxes.push({ minX: G.x0 - 0.5, maxX: G.x1 + 0.5, minY: G.ceil, maxY: G.ceil + 1.4, minZ: G.z0 - 0.5, maxZ: G.z1 + 0.2 });
  }

  // ---------- the dry door and the tunnel ----------
  {
    const face = FALLS.face;
    // the doorway: a dressed sandstone front set into the rock, its arch ringed in pale stone
    wall(g, { axis: 'x', at: face + 0.18, from: T.x0 - 0.7, to: T.x1 + 0.7, y0: -0.2, y1: 4.0, t: 0.5, openings: [{ a0: T.x0, a1: T.x1, b0: T.floor, b1: T.ceil, arch: true }], rng });
    g.add(mesh(new THREE.BoxGeometry(T.x1 - T.x0 + 1.8, 0.2, 1.05), SAND_LIGHT, { x: (T.x0 + T.x1) / 2, y: 4.05, z: face + 0.47 }));
    colliders.push({ minX: T.x0 - 0.7, maxX: T.x0, minZ: face - 0.1, maxZ: face + 0.45, y0: -1, y1: 4 }, { minX: T.x1, maxX: T.x1 + 0.7, minZ: face - 0.1, maxZ: face + 0.45, y0: -1, y1: 4 });
    // its name over it
    const name = createSign({ width: 2.6, height: 0.62, frame: 0xc9a14a });
    name.group.position.set((T.x0 + T.x1) / 2, 4.51, face + 0.76);
    for (const x of [T.x0, T.x1]) g.add(mesh(new THREE.BoxGeometry(0.1, 0.4, 0.11), OAK_DARK, { x, y: 4.25, z: face + 0.69 }));
    name.write({ title: 'The Library' }, { atOnce: true });
    signs.push(name);
    // the doors, folded back inside against the tunnel's walls
    doorLeaf(g, { axis: 'x', at: face - 0.1, a0: T.x0, a1: T.x0 + 0.95, b0: T.floor, b1: T.ceil, open: -Math.PI / 2 + 0.08 });
    doorLeaf(g, { axis: 'x', at: face - 0.1, a0: T.x1 - 0.14, a1: T.x1 + 0.81, b0: T.floor, b1: T.ceil, open: -Math.PI / 2 + 0.08 });
    // the tunnel: a paved floor, dressed walls, a barrel vault, and lamps along it
    const len = T.z1 - T.z0 + 0.2;
    const zm = (T.z0 + T.z1) / 2 + 0.1;
    g.add(mesh(new THREE.BoxGeometry(T.x1 - T.x0, 0.4, len), stoneTone(rng, PAVING_DARK, 0.03), { x: (T.x0 + T.x1) / 2, y: T.floor - 0.2, z: zm }));
    for (let z = T.z0; z < T.z1; z += 0.8) g.add(mesh(new THREE.BoxGeometry(T.x1 - T.x0 - 0.3, 0.03, 0.76), stoneTone(rng, PAVING, 0.04), { x: (T.x0 + T.x1) / 2, y: T.floor + 0.01, z: z + 0.4, shadow: false }));
    const spring = T.ceil - (T.x1 - T.x0) / 2;
    for (const [x, s] of [[T.x0 + 0.06, 1], [T.x1 - 0.06, -1]]) {
      for (let y = T.floor; y < spring - 0.01; y += 0.55) {
        g.add(mesh(new THREE.BoxGeometry(0.14, Math.min(0.55, spring - y) - 0.02, len), stoneTone(rng, SAND, 0.05), { x, y: y + Math.min(0.55, spring - y) / 2, z: zm }));
      }
    }
    const vault = new THREE.CylinderGeometry((T.x1 - T.x0) / 2, (T.x1 - T.x0) / 2, len, 9, 1, true, -Math.PI / 2, Math.PI);
    vault.scale(-1, 1, 1); // seen from inside
    g.add(mesh(vault, SAND_DARK, { x: (T.x0 + T.x1) / 2, y: spring, z: zm, rx: -Math.PI / 2 }));
    for (const [x, z] of [[T.x0 + 0.25, -45.2], [T.x1 - 0.25, -46.9]]) {
      lantern(g, { x, y: 1.9, z, chain: 0 });
      g.add(mesh(new THREE.BoxGeometry(0.3, 0.06, 0.06), 0x3c3934, { x: x + (x < -11 ? -0.12 : 0.12), y: 2.1, z }));
    }
  }

  // ---------- the top of the falls ----------
  // Flat rocks either side of the stream where it pours over, the stream itself a hand deep
  // (wade it, or stand at the lip and jump: there is no rail there), the crag rising behind.
  {
    const T = FALLS_TOP;
    floors.slab({ minX: T.x0, maxX: T.x1, minZ: T.z0, maxZ: T.z1, y: T.y });
    // the lip rock the water pours over: a man may walk out onto it, to the very edge
    floors.slab({ minX: -22.2, maxX: -16.8, minZ: FALLS.face, maxZ: FALLS.face + 0.62, y: T.y + 0.1 });
    // what keeps him on it: over the grotto and the tunnel, and north where the cleft goes on
    // over the library, the ground under him is cut away, and the land makes no edge there —
    // so these stand in for it (the rail itself is drawn with the rest: walls.js)
    const rail = (minX, maxX, minZ, maxZ) => colliders.push({ minX, maxX, minZ, maxZ, y0: T.y - 0.6, y1: T.y + 1.6 });
    rail(T.x0, -22.2, FALLS.face - 0.1, FALLS.face + 0.1); // west of the lip
    rail(-16.8, T.x1, FALLS.face - 0.1, FALLS.face + 0.1); // east of it, over the dry door
    rail(T.x0, SUMMIT_STAIR.x0, T.z0 - 0.12, T.z0 + 0.08);
    rail(SUMMIT_STAIR.x1, T.x1, T.z0 - 0.12, T.z0 + 0.08);
    // slabs of pale rock, worn flat, on either side of the stream
    const flat = (x, z, w, d, ry, seed) => {
      const geo = rockBox(w, 0.34, d, seed);
      tintFaces(geo, (cx, cy, cz, ny, c) => c.setHex(ny > 0.8 ? 0xd2bc94 : ROCK).multiplyScalar(0.88 + ny * 0.12 + Math.abs(Math.sin(cx * 3.1 + cz * 2.3)) * 0.06));
      rock.add(geo, { x, y: T.y + 0.02, z, ry });
    };
    flat(-25.4, -45.2, 2.6, 2.2, 0.2, 31);
    flat(-25.8, -47.2, 1.9, 1.4, -0.3, 32);
    flat(-14.6, -45.0, 2.4, 1.9, -0.15, 33);
    flat(-11.8, -46.6, 2.8, 2.0, 0.35, 34);
    flat(-9.4, -45.1, 1.8, 1.6, 0.1, 35);
    // stepping stones across the stream, for a man who would keep his feet dry
    for (const [x, z] of [[-22.6, -46.6], [-21.0, -46.9], [-19.3, -46.5], [-17.6, -46.8]]) {
      const geo = soup(new THREE.CylinderGeometry(0.42, 0.5, 0.3, 7));
      roughen(geo, 0.05, Math.round(x * 10));
      tintFaces(geo, (cx, cy, cz, ny, c) => c.setHex(ny > 0.8 ? 0xb9a27e : ROCK_DARK).multiplyScalar(0.92 + ny * 0.1));
      rock.add(geo, { x, y: T.y + 0.12, z, ry: x });
    }
    // boulders against the crag behind, moss on their backs
    for (const [x, z, s, seed] of [[-26.3, -47.6, 0.9, 41], [-15.2, -47.6, 0.8, 42], [-9.0, -47.5, 1.0, 43]]) {
      const b = soup(new THREE.DodecahedronGeometry(s, 0));
      roughen(b, 0.14, seed);
      tintFaces(b, (cx, cy, cz, ny, c) => c.setHex(ny > 0.6 ? 0x6f8a45 : ROCK).multiplyScalar(0.82 + ny * 0.2));
      rock.add(b, { x, y: T.y + s * 0.45, z });
      colliders.push({ x, z, r: s * 0.85, y0: T.y - 0.5, y1: T.y + 2 });
    }
  }

  // the library's light-well where it opens in the cleft: a ring of iron round its curb, so
  // no one goes down it
  {
    const W = LIBRARY_BOX.well;
    const top = FALLS.lip - 0.2;
    const R = W.r + 0.78;
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2;
      g.add(mesh(new THREE.BoxGeometry(0.07, 1.0, 0.07), 0x3c3934, { x: W.x + Math.sin(a) * R, y: top + 1.0, z: W.z + Math.cos(a) * R }));
    }
    g.add(mesh(new THREE.TorusGeometry(R, 0.035, 4, 20), 0x3c3934, { x: W.x, y: top + 1.48, z: W.z, rx: Math.PI / 2 }));
    colliders.push({ x: W.x, z: W.z, r: R + 0.1, y0: top - 1, y1: top + 2.5 });
  }

  const rooms = [
    { id: 'grotto', minX: G.x0, maxX: G.x1, minZ: G.z0, maxZ: G.z1, minY: -3, maxY: G.ceil, ceilY: G.ceil - 0.35, dist: 2.6 },
    { id: 'tunnel', minX: T.x0, maxX: T.x1, minZ: T.z0, maxZ: T.z1 + 0.2, minY: -1, maxY: T.ceil, ceilY: T.ceil - 0.3, dist: 1.6 },
  ];
  return { lights, rooms, spots };
}
