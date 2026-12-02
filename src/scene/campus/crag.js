import * as THREE from 'three';
import { mesh, hull, roughen, soup, tintFaces } from '../meshUtils.js';
import { GROTTO, TUNNEL, FALLS, LIBRARY_BOX } from './terrain.js';
import { rockFace } from './walls.js';
import { wall, doorLeaf, lantern, stoneTone, SAND, SAND_LIGHT, SAND_DARK, PAVING, PAVING_DARK } from './stone.js';
import { createBoard } from '../../school/board.js';

// What is cut into the crag and hung on it: the lip the falls pour over; the
// grotto behind the falls, its ledge, its pool and the steps up out of the
// water, and the library's water gate in its back wall; the dry door to the
// right of the falls, carved in the face, and the tunnel behind it to the
// library's second door; and the diving rock's two lips over the deep water.
//
//   faceOpenings(run, a, y)   true where the crag's face is left open (the grotto's mouth, the door)
//   buildCrag({ g, rock, floors, colliders, boxes, rng, signs }) → { lights, rooms, spots }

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

export function buildCrag({ g, rock, floors, colliders, boxes, rng, signs }) {
  const lights = [];
  const spots = [];
  const G = GROTTO;
  const T = TUNNEL;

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
    g.add(mesh(new THREE.BoxGeometry(T.x1 - T.x0 + 1.8, 0.2, 0.7), SAND_LIGHT, { x: (T.x0 + T.x1) / 2, y: 4.05, z: face + 0.2 }));
    colliders.push({ minX: T.x0 - 0.7, maxX: T.x0, minZ: face - 0.1, maxZ: face + 0.45, y0: -1, y1: 4 }, { minX: T.x1, maxX: T.x1 + 0.7, minZ: face - 0.1, maxZ: face + 0.45, y0: -1, y1: 4 });
    // its name over it
    const name = createBoard({ width: 2.6, height: 0.62, frame: 0xc9a14a });
    name.group.position.set((T.x0 + T.x1) / 2, 4.6, face + 0.5);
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

  // ---------- the diving rock's lips ----------
  // the high one at 7.5 and the low one at 3.5, out from the rock over the deep water;
  // the shelf along the pond's west side runs on under them both
  const lipRock = (pts, seed) => {
    const geo = soup(hull(pts));
    tintFaces(geo, (x, y, z, ny, c) => c.setHex(ny > 0.9 ? 0xc9b28c : ROCK).multiplyScalar(0.9 + ny * 0.12 + Math.abs((x * 7 + z * 3) % 1) * 0.06));
    rock.add(geo);
  };
  floors.slab({ minX: -33, maxX: -27, minZ: -39, maxZ: -35, y: 7.5 });
  lipRock([[-33, 7.5, -39.3], [-33, 7.5, -34.7], [-29, 7.5, -38.9], [-29, 7.5, -35.1], [-27.3, 7.45, -38.2], [-27.3, 7.45, -35.8], [-33, 2.3, -38.6], [-33, 2.3, -35.4], [-30.5, 5.0, -38.2], [-30.5, 5.0, -35.8], [-27.8, 6.8, -37.6], [-27.8, 6.8, -36.4]], 1);
  g.add(mesh(new THREE.BoxGeometry(1.9, 0.16, 2.6), stoneTone(rng, 0xd9c49c, 0.03), { x: -27.75, y: 7.46, z: -37 }));
  floors.slab({ minX: -33, maxX: -28.4, minZ: -33, maxZ: -31, y: 3.5 });
  lipRock([[-33, 3.5, -33.2], [-33, 3.5, -30.8], [-28.6, 3.5, -32.9], [-28.6, 3.5, -31.1], [-33, 1.75, -32.9], [-33, 1.75, -31.1], [-29.1, 2.75, -32.5], [-29.1, 2.75, -31.5]], 2);
  g.add(mesh(new THREE.BoxGeometry(1.3, 0.14, 1.7), stoneTone(rng, 0xd9c49c, 0.03), { x: -29.0, y: 3.45, z: -32 }));

  const rooms = [
    { id: 'grotto', minX: G.x0, maxX: G.x1, minZ: G.z0, maxZ: G.z1, minY: -3, maxY: G.ceil, ceilY: G.ceil - 0.35, dist: 2.6 },
    { id: 'tunnel', minX: T.x0, maxX: T.x1, minZ: T.z0, maxZ: T.z1 + 0.2, minY: -1, maxY: T.ceil, ceilY: T.ceil - 0.3, dist: 1.6 },
  ];
  return { lights, rooms, spots };
}
