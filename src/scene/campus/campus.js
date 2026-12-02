import * as THREE from 'three';
import { createSky } from '../sky.js';
import { windTime } from '../wind.js';
import { mesh, bakeDeep, makeRng, makeBatch, soup, tintFaces, fbm2, smoothstep, tone, roughen } from '../meshUtils.js';
import { createFloors, boxSight } from '../floors.js';
import { buildHall, HALL } from './cshall.js';
import { buildVines, drape } from './vines.js';
import { createScholar } from './scholars.js';
import { createBoard } from '../../school/board.js';
import {
  wall, battlements, roundTower, course, banner, lantern, flowerPot,
  SAND, SAND_LIGHT, SAND_DARK, PAVING, PAVING_DARK, TERRACOTTA, COPPER, OAK, OAK_DARK, WATER, CLOTH_TEAL, CLOTH_GOLD, BRASS, stoneTone,
} from './stone.js';

// Highstrand University, on the summit of the Grimfells: a place of its own,
// with its own scene and its own sky, which the player travels to (main.js
// moves him between places). A wide, level summit ringed by a low parapet —
// beyond it the fells fall away to the lake far below and the sea on the
// horizon. In through the gatehouse at the south, where the counselor waits;
// up an avenue of cypresses to the Great Lawn and its fountain; the Hall of
// Computer Science on the lawn's east side (cshall.js), with the Library Keep
// behind it over an ivy-hung bridge. The other halls are still being built:
// their plots stand in scaffolding with a sign each, round the lawn.
//
// The look the owner asked for (2026-12-02): castle architecture in a tan,
// beachy sandstone, green vines hanging from bridges, relaxing — a good place
// to study — and spread out, a building for each major.
//
//   buildCampus({ clock, horse }) → {
//     scene, sky, spawn, bound, groundAt, colliders, spots, rooms(x, y, z), sight,
//     hall, classrooms, teachers, counselor, update(dt, playerPos, camera)
//   }
//   horse: optional — () => { group, update(dt) } (horse.js), stood tethered inside the gate

export const CAMPUS = {
  rim: 60.5, // the parapet round the summit
  bound: 59.2, // how far from the middle he may walk
  gate: { z: 58.6, half: 1.8 },
  spawn: { x: 0, z: 52.2, facing: Math.PI }, // inside the gate, facing up the avenue (north, −z)
  counselor: { x: 2.3, z: 48.6 },
  lawn: { r: 15.5, ring: 19 },
};

// the land: the level summit, its rim, and the fells falling away below it
export function campusLand(x, z) {
  const r = Math.hypot(x, z);
  if (r < 58) return 0;
  if (r < 64) return -smoothstep(r, 58, 64) * 0.6;
  // the drop: steep below the rim, then the long flanks of the fell
  const n = fbm2(x * 0.02, z * 0.02) - 0.5;
  const cliff = Math.min(1, (r - 64) / 26);
  const flank = Math.max(0, r - 90);
  return -0.6 - cliff * 38 - flank * 0.42 + n * (6 + flank * 0.05);
}

// where the paving is (the rest of the summit is lawn or garden)
function paved(x, z) {
  const r = Math.hypot(x, z);
  if (r > CAMPUS.lawn.r && r < CAMPUS.lawn.ring) return true; // the ring round the lawn
  if (Math.abs(x) < 2.6 && z > CAMPUS.lawn.ring - 1 && z < 60) return true; // the avenue
  if (Math.abs(x) < 9.5 && z > 45.5) return true; // the plaza inside the gate
  if (x > 17 && x < 47.5 && z > -19.5 && z < 17.5) return true; // round the Hall of Computer Science
  if (x > 22 && x < 50 && z > 15 && z < 26) return true; // the path under the bridge
  if (x > 32 && x < 48 && z > 24 && z < 40) return true; // round the Library Keep
  if (x > 46 && x < 57 && z > -22 && z < 24) return true; // the east terrace, over the sea
  if (x < -17 && x > -24 && Math.abs(z + 1) < 2.2) return true; // to the Hall of Commerce
  if (x < -23 && x > -47 && z > -17 && z < 15) return true; // its plot
  if (Math.abs(x) < 2.2 && z < -17 && z > -29) return true; // north to General Studies
  if (Math.abs(x) < 12 && z < -28 && z > -49) return true; // its plot
  if (Math.hypot(x + 33, z + 33) < 8) return true; // the Observatory's ring
  if (Math.hypot(x + 33, z - 31) < 7.5) return true; // the Greenhouse's
  return false;
}

const LAWN = 0x86ad55;
const MEADOW = 0x9cab5c;
const ROCK = 0x8c7f6c;
const HEATHER = 0x7d7a52;

function buildGround(rng) {
  // a polar grid: fine on the summit, coarse down the flanks
  const rings = [0];
  for (let r = 1.3; r <= 64; r += 1.3) rings.push(r);
  for (let r = 66; r < 760; r *= 1.11) rings.push(r);
  const SEG = 128;
  const pos = [];
  const at = (r, i) => {
    const a = (i / SEG) * Math.PI * 2;
    const x = Math.sin(a) * r;
    const z = Math.cos(a) * r;
    return [x, campusLand(x, z), z];
  };
  for (let k = 0; k < rings.length - 1; k++) {
    for (let i = 0; i < SEG; i++) {
      const a = at(rings[k], i);
      const b = at(rings[k], i + 1);
      const c = at(rings[k + 1], i);
      const d = at(rings[k + 1], i + 1);
      if (k > 0) pos.push(...a, ...c, ...b);
      pos.push(...b, ...c, ...d);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  tintFaces(geo, (x, y, z, ny, c) => {
    const r = Math.hypot(x, z);
    if (r < 59.5) {
      if (paved(x, z)) {
        c.setHex(PAVING);
        c.multiplyScalar(0.94 + (fbm2(x * 0.7, z * 0.7) - 0.5) * 0.12);
      } else {
        const lawn = Math.hypot(x, z) < CAMPUS.lawn.r || Math.abs(x) < 16 ? 1 : 0;
        c.setHex(lawn ? LAWN : MEADOW);
        c.multiplyScalar(0.9 + fbm2(x * 0.25, z * 0.25) * 0.2);
      }
      return;
    }
    // the fell: grass on the gentler faces, rock where it is steep, heather between
    const steep = 1 - ny;
    c.setHex(steep > 0.45 ? ROCK : steep > 0.18 ? HEATHER : MEADOW);
    c.multiplyScalar(0.82 + fbm2(x * 0.03, z * 0.03) * 0.3 + Math.min(0.1, -y * 0.0004));
  });
  geo.computeVertexNormals();
  const m = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true }));
  m.receiveShadow = true;
  return m;
}

// the far view: the other fells round about, the lake below, the sea to the east
function buildView(rng) {
  const g = new THREE.Group();
  const batch = makeBatch();
  const PEAKS = [
    [-300, -360, 150, 0.9], [-80, -470, 190, 1.1], [180, -420, 160, 0.8], [-430, -120, 170, 1.0], [-460, 220, 150, 0.8],
    [-220, 420, 130, 0.7], [380, -260, 120, 0.7], [-160, -280, 120, 0.85], [-340, 40, 110, 0.75], [260, -520, 200, 1.2],
  ];
  for (const [x, z, r, k] of PEAKS) {
    const h = r * k * 1.05;
    const geo = soup(new THREE.ConeGeometry(r, h, 9, 3));
    roughen(geo, r * 0.08, Math.round(x));
    tintFaces(geo, (cx, cy, cz, ny, c) => {
      c.setHex(ny > 0.7 ? MEADOW : ny > 0.45 ? HEATHER : ROCK);
      c.multiplyScalar(0.85 + rng() * 0.15);
    });
    batch.add(geo, { x, y: -210 + h / 2, z, ry: rng() * 3 });
  }
  const peaks = batch.build(new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true }), { cast: false, receive: false });
  g.add(peaks);
  // Lake Laney, far down to the south-east
  const lake = new THREE.Mesh(new THREE.CircleGeometry(1, 40), new THREE.MeshLambertMaterial({ color: 0x4aa3b5 }));
  lake.scale.set(220, 120, 1);
  lake.rotation.x = -Math.PI / 2;
  lake.position.set(240, -196, 330);
  g.add(lake);
  // the sea, to the east, to the edge of sight
  const sea = new THREE.Mesh(new THREE.PlaneGeometry(6000, 6000), new THREE.MeshLambertMaterial({ color: 0x5fb3c2 }));
  sea.rotation.x = -Math.PI / 2;
  sea.position.set(3400, -205, 0);
  g.add(sea);
  // and a floor of lowland everywhere else, so nothing ends
  const low = new THREE.Mesh(new THREE.CircleGeometry(3000, 24), new THREE.MeshLambertMaterial({ color: 0x7f9450 }));
  low.rotation.x = -Math.PI / 2;
  low.position.y = -212;
  g.add(low);
  return g;
}

// ---------- trees and gardens ----------

function cypress(g, x, z, rng, h = 5 + rng() * 2) {
  g.add(mesh(new THREE.CylinderGeometry(0.12, 0.16, 0.8, 5), OAK_DARK, { x, y: 0.4, z }));
  g.add(mesh(new THREE.ConeGeometry(0.75, h, 7), stoneTone(rng, 0x35603a, 0.08), { x, y: 0.6 + h / 2, z }));
  g.add(mesh(new THREE.ConeGeometry(0.55, h * 0.5, 7), stoneTone(rng, 0x3f6e40, 0.08), { x, y: 0.6 + h * 0.62, z, ry: 0.5 }));
}

function olive(g, x, z, rng) {
  const h = 1.6 + rng() * 0.6;
  g.add(mesh(new THREE.CylinderGeometry(0.16, 0.26, h, 6), 0x6d5a45, { x, y: h / 2, z, rz: (rng() - 0.5) * 0.25 }));
  for (let i = 0; i < 5; i++) {
    const a = rng() * Math.PI * 2;
    const d = rng() * 0.9;
    g.add(mesh(new THREE.IcosahedronGeometry(0.8 + rng() * 0.5, 0), stoneTone(rng, 0x8aa06a, 0.08), { x: x + Math.sin(a) * d, y: h + 0.4 + rng() * 0.7, z: z + Math.cos(a) * d }));
  }
}

function palm(g, x, z, rng, planter = true) {
  const y0 = planter ? 0.75 : 0;
  if (planter) {
    g.add(mesh(new THREE.CylinderGeometry(0.85, 0.75, 0.75, 8), SAND_LIGHT, { x, y: 0.375, z }));
    g.add(mesh(new THREE.CylinderGeometry(0.72, 0.72, 0.05, 8), 0x6b4a2e, { x, y: 0.76, z }));
  }
  const h = 3.6 + rng() * 1.2;
  const lean = (rng() - 0.5) * 0.3;
  const segs = 6;
  for (let i = 0; i < segs; i++) g.add(mesh(new THREE.CylinderGeometry(0.15, 0.19, h / segs + 0.04, 6), tone(0x8b7355, 0.9 + (i % 2) * 0.12), { x: x + lean * i * 0.2, y: y0 + (h / segs) * (i + 0.5), z }));
  const tx = x + lean * segs * 0.2;
  const ty = y0 + h;
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * Math.PI * 2 + rng();
    const frond = new THREE.Group();
    frond.position.set(tx, ty, z);
    frond.rotation.set(0, a, 0);
    frond.add(mesh(new THREE.BoxGeometry(0.42, 0.04, 1.9), stoneTone(rng, 0x5a8f3e, 0.08), { z: 0.95, y: -0.25, rx: 0.45 }));
    g.add(frond);
  }
}

function bench(g, colliders, x, z, ry) {
  const b = new THREE.Group();
  b.position.set(x, 0, z);
  b.rotation.y = ry;
  b.add(mesh(new THREE.BoxGeometry(2.0, 0.1, 0.55), SAND_LIGHT, { y: 0.42 }));
  for (const dx of [-0.8, 0.8]) b.add(mesh(new THREE.BoxGeometry(0.3, 0.4, 0.45), SAND_DARK, { x: dx, y: 0.2 }));
  g.add(b);
  colliders.push({ x, z, r: 0.75 });
}

// A plot where a hall is still to rise: a course of foundations, scaffolding, stacked stone, a treadwheel crane
function buildingSite(g, colliders, { x0, x1, z0, z1, rng, crane = true }) {
  const CRS = 0.7;
  for (const [axis, at, from, to] of [['x', z0, x0, x1], ['x', z1, x0, x1], ['z', x0, z0, z1], ['z', x1, z0, z1]]) {
    const laid = wall(g, { axis, at, from, to, y0: 0, y1: CRS + rng() * 0.5, t: 0.7, rng });
    for (const b of laid) colliders.push({ minX: b.minX, maxX: b.maxX, minZ: b.minZ, maxZ: b.maxZ });
  }
  // a corner already rising: a stub of tower and a few courses of wall
  wall(g, { axis: 'x', at: z0, from: x0, to: x0 + 6, y0: 0, y1: 3.2, t: 0.7, rng });
  roundTower(g, { x: x0, z: z0, r: 2, y0: 0, y1: 4.5, cap: 'flat', rng, slits: 1 });
  colliders.push({ x: x0, z: z0, r: 2.1 });
  // scaffolding along it: poles, ledgers and planks
  const POLE = 0x9a7a52;
  for (let x = x0 + 1; x <= x0 + 6.5; x += 1.8) {
    for (const dz of [-1.0, -2.1]) g.add(mesh(new THREE.CylinderGeometry(0.05, 0.06, 5.5, 4), POLE, { x, y: 2.75, z: z0 + dz }));
  }
  for (const y of [1.6, 3.2, 4.8]) {
    for (const dz of [-1.0, -2.1]) g.add(mesh(new THREE.BoxGeometry(6.0, 0.06, 0.06), POLE, { x: x0 + 3.7, y, z: z0 + dz }));
    g.add(mesh(new THREE.BoxGeometry(6.0, 0.05, 1.1), 0xb99a66, { x: x0 + 3.7, y: y + 0.05, z: z0 - 1.55 }));
  }
  colliders.push({ minX: x0 + 0.8, maxX: x0 + 6.8, minZ: z0 - 2.3, maxZ: z0 - 0.8 });
  // stone blocks waiting, stacked on pallets
  for (let i = 0; i < 3; i++) {
    const bx = x0 + 3 + i * 2.6;
    const bz = (z0 + z1) / 2 + 2;
    for (let k = 0; k < 4; k++) g.add(mesh(new THREE.BoxGeometry(0.9, 0.5, 0.6), stoneTone(rng, SAND, 0.05), { x: bx + (k % 2) * 0.95 - 0.45, y: 0.25 + Math.floor(k / 2) * 0.5, z: bz }));
    colliders.push({ x: bx, z: bz, r: 1.1 });
  }
  if (crane) {
    // a treadwheel crane: the great wheel a man walks in, a jib, a rope and a block hanging
    const cx = (x0 + x1) / 2 + 1;
    const cz = (z0 + z1) / 2 - 2;
    const crane = new THREE.Group();
    crane.position.set(cx, 0, cz);
    crane.rotation.y = rng() * Math.PI;
    for (const dz of [-0.7, 0.7]) {
      crane.add(mesh(new THREE.TorusGeometry(1.6, 0.09, 4, 14), OAK, { y: 1.8, z: dz }));
      crane.add(mesh(new THREE.BoxGeometry(0.2, 3.4, 0.2), OAK_DARK, { y: 1.7, z: dz * 1.25, rz: 0.25 }));
      crane.add(mesh(new THREE.BoxGeometry(0.2, 3.4, 0.2), OAK_DARK, { y: 1.7, z: dz * 1.25, rz: -0.25 }));
    }
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      crane.add(mesh(new THREE.BoxGeometry(0.06, 0.06, 1.4), OAK, { x: Math.sin(a) * 1.6, y: 1.8 + Math.cos(a) * 1.6 }));
    }
    crane.add(mesh(new THREE.BoxGeometry(0.22, 0.22, 4.8), OAK_DARK, { x: 0.4, y: 3.9, z: 0, rx: 0, ry: 0, rz: 0 }));
    crane.add(mesh(new THREE.BoxGeometry(5.2, 0.24, 0.24), OAK_DARK, { x: 2.0, y: 4.6, rz: 0.35 }));
    crane.add(mesh(new THREE.CylinderGeometry(0.02, 0.02, 2.6, 3), 0xb8a57a, { x: 4.3, y: 4.1 }));
    crane.add(mesh(new THREE.BoxGeometry(0.7, 0.45, 0.5), SAND, { x: 4.3, y: 2.6 }));
    g.add(crane);
    colliders.push({ x: cx, z: cz, r: 2.1 });
  }
}

// a sign on two posts, its board written with the hall that will stand there
function sign(g, signs, colliders, { x, z, ry, title, lines }) {
  const board = createBoard({ width: 2.4, height: 1.25, frame: 0x8a6a3a });
  board.group.position.set(x, 1.55, z);
  board.group.rotation.y = ry;
  board.write({ title, lines }, { atOnce: true });
  signs.push(board);
  const post = (dx) => {
    const px = x + Math.cos(ry) * dx;
    const pz = z - Math.sin(ry) * dx;
    g.add(mesh(new THREE.BoxGeometry(0.14, 2.3, 0.14), OAK_DARK, { x: px - Math.sin(ry) * 0.08, y: 1.15, z: pz - Math.cos(ry) * 0.08 }));
  };
  post(-1.1);
  post(1.1);
  colliders.push({ x, z, r: 0.5 });
  return board;
}

// ---------- the campus ----------

export function buildCampus({ clock, horse = null } = {}) {
  const rng = makeRng(1250);
  const scene = new THREE.Scene();
  const sky = createSky(scene, clock);
  // the air is clearer up here: the far fells and the sea stay in sight
  scene.fog.near = 90;
  scene.fog.far = 1150;

  scene.add(buildGround(rng));
  scene.add(buildView(rng));

  const floors = createFloors(campusLand);
  const colliders = [];
  const boxes = [];
  const spots = [];
  const signs = [];
  const g = new THREE.Group(); // the stone and gardens outside the halls, baked
  const vineStrands = [];

  // ---------- the Hall of Computer Science and the Library Keep ----------
  const hall = buildHall({ floors, rng });
  scene.add(hall.group);
  colliders.push(...hall.colliders);
  boxes.push(...hall.boxes);
  spots.push(...hall.spots);
  vineStrands.push(...hall.vines);

  // ---------- the parapet round the summit ----------
  {
    const R = CAMPUS.rim;
    const SEG = 72;
    for (let i = 0; i < SEG; i++) {
      const a0 = (i / SEG) * Math.PI * 2;
      const a1 = ((i + 1) / SEG) * Math.PI * 2;
      const am = (a0 + a1) / 2;
      const x = Math.sin(am) * R;
      const z = Math.cos(am) * R;
      if (z > 50 && Math.abs(x) < 7.2) continue; // the gatehouse stands here
      const len = 2 * R * Math.sin((a1 - a0) / 2) + 0.05;
      g.add(mesh(new THREE.BoxGeometry(len, 1.0, 0.55), stoneTone(rng, SAND, 0.03), { x, y: 0.3, z, ry: am }));
      g.add(mesh(new THREE.BoxGeometry(len + 0.05, 0.12, 0.72), SAND_LIGHT, { x, y: 0.86, z, ry: am }));
      // a merlon every other stone, and now and then a pot of flowers on the coping
      if (i % 2 === 0) g.add(mesh(new THREE.BoxGeometry(0.8, 0.5, 0.5), stoneTone(rng, SAND, 0.04), { x, y: 1.17, z, ry: am }));
      if (i % 9 === 4) flowerPot(g, { x: x * 0.985, y: 0, z: z * 0.985, r: 0.38, rng });
    }
  }

  // ---------- the gatehouse ----------
  {
    const G = CAMPUS.gate;
    for (const s of [-1, 1]) {
      colliders.push(roundTower(g, { x: s * 4.3, z: G.z, r: 2.6, y0: 0, y1: 8.2, cap: 'cone', rng, slits: 3 }));
      boxes.push({ minX: s * 4.3 - 2.5, maxX: s * 4.3 + 2.5, minY: 0, maxY: 12, minZ: G.z - 2.5, maxZ: G.z + 2.5 });
    }
    const laid = wall(g, { axis: 'x', at: G.z, from: -3.6, to: 3.6, y0: 0, y1: 6.4, t: 1.6, openings: [{ a0: -G.half, a1: G.half, b0: 0, b1: 4.2, arch: true }], rng });
    boxes.push(...laid);
    for (const b of laid) colliders.push({ minX: b.minX, maxX: b.maxX, minZ: b.minZ, maxZ: b.maxZ, y0: b.minY, y1: b.maxY });
    battlements(g, { axis: 'x', at: G.z, from: -2.4, to: 2.4, y: 6.4, t: 1.4, rng });
    // the portcullis, raised, its teeth showing under the arch
    for (let i = -3; i <= 3; i++) g.add(mesh(new THREE.BoxGeometry(0.08, 0.9, 0.08), 0x4a4440, { x: i * 0.5, y: 3.85, z: G.z }));
    g.add(mesh(new THREE.BoxGeometry(3.4, 0.08, 0.08), 0x4a4440, { x: 0, y: 3.6, z: G.z }));
    banner(g, { x: -2.6, z: G.z - 0.82, y: 6.0, face: 'nz', h: 2.4 });
    banner(g, { x: 2.6, z: G.z - 0.82, y: 6.0, face: 'nz', h: 2.4 });
    // the university's name over the arch, on a teal board, in gold
    const name = createBoard({ width: 3.4, height: 0.7, frame: 0xc9a14a });
    name.group.position.set(0, 5.1, G.z - 0.84);
    name.group.rotation.y = Math.PI;
    name.write({ title: 'Highstrand University' }, { atOnce: true });
    signs.push(name);
    lantern(g, { x: -2.1, y: 3.2, z: G.z - 0.95, chain: 0 });
    lantern(g, { x: 2.1, y: 3.2, z: G.z - 0.95, chain: 0 });
    vineStrands.push(...drape([-6.5, G.z - 2.4], [-2.4, G.z - 0.85], 6.3, [0, -1], { every: 0.45, len: [1.4, 4.4], rng, gaps: 0.25 }));
    vineStrands.push(...drape([2.4, G.z - 0.85], [6.5, G.z - 2.4], 6.3, [0, -1], { every: 0.45, len: [1.4, 4.4], rng, gaps: 0.25 }));
  }

  // ---------- the plaza inside the gate: the campus map, a hitching rail, the counselor's place ----------
  const campusMap = createBoard({ width: 2.8, height: 1.7, frame: 0x8a6a3a });
  {
    campusMap.group.position.set(-6.2, 1.75, 49.5);
    campusMap.group.rotation.y = Math.PI / 2 + 0.5;
    campusMap.write({ title: 'Highstrand', lines: ['Computer Science — east of the Lawn', 'The Library Keep — over the bridge', 'Commerce · General Studies — building'] }, { atOnce: true });
    signs.push(campusMap);
    for (const dz of [-1.2, 1.2]) g.add(mesh(new THREE.BoxGeometry(0.16, 2.6, 0.16), OAK_DARK, { x: -6.2 - Math.sin(0.5) * dz * 0.0, y: 1.3, z: 49.5 + dz }));
    colliders.push({ x: -6.2, z: 49.5, r: 0.9 });
    spots.push({ id: 'campus-map', label: 'the campus map', x: -5.2, z: 49.8, y: 0, radius: 1.8 });
    // the hitching rail by the gate, for his horse
    for (const x of [-6.4, -3.6]) g.add(mesh(new THREE.BoxGeometry(0.16, 1.1, 0.16), OAK_DARK, { x, y: 0.55, z: 55.4 }));
    g.add(mesh(new THREE.BoxGeometry(3.0, 0.12, 0.12), OAK, { x: -5, y: 1.0, z: 55.4 }));
    g.add(mesh(new THREE.BoxGeometry(1.1, 0.4, 0.5), SAND_DARK, { x: -5.0, y: 0.2, z: 56.3 })); // the water trough
    g.add(mesh(new THREE.BoxGeometry(0.95, 0.05, 0.38), WATER, { x: -5.0, y: 0.38, z: 56.3, shadow: false }));
    colliders.push({ minX: -6.6, maxX: -3.4, minZ: 55.2, maxZ: 56.7 });
    for (const [x, z] of [[-8.5, 47], [8.5, 47]]) palm(g, x, z, rng);
    colliders.push({ x: -8.5, z: 47, r: 0.9 }, { x: 8.5, z: 47, r: 0.9 });
  }
  const tether = { x: -5.0, z: 54.2, facing: Math.PI / 2 };
  spots.push({ id: 'horse', label: 'your horse', x: tether.x, z: tether.z + 0.3, y: 0, radius: 1.9 });

  // ---------- the avenue up to the lawn ----------
  for (let z = 44; z > CAMPUS.lawn.ring + 1; z -= 5.5) {
    for (const s of [-1, 1]) {
      cypress(g, s * 4.2, z, rng);
      colliders.push({ x: s * 4.2, z, r: 0.7 });
    }
    lantern(g, { x: 2.9, y: 2.1, z: z - 2.7, chain: 0 });
    g.add(mesh(new THREE.CylinderGeometry(0.06, 0.08, 2.0, 5), 0x4a4038, { x: 2.9, y: 1.0, z: z - 2.7 }));
  }

  // ---------- the Great Lawn: the fountain, olive trees, benches ----------
  {
    // the basin: eight-sided, sandstone, sea-blue water
    const B = 4.0;
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
      g.add(mesh(new THREE.BoxGeometry(2 * B * Math.tan(Math.PI / 8) + 0.1, 0.6, 0.5), stoneTone(rng, SAND_LIGHT, 0.03), { x: Math.sin(a) * B, y: 0.3, z: Math.cos(a) * B, ry: a }));
    }
    g.add(mesh(new THREE.CylinderGeometry(B, B, 0.05, 8), WATER, { y: 0.42, shadow: false }));
    g.add(mesh(new THREE.CylinderGeometry(0.5, 0.7, 1.6, 8), SAND_LIGHT, { y: 0.8 }));
    g.add(mesh(new THREE.CylinderGeometry(1.5, 0.4, 0.4, 10), SAND_LIGHT, { y: 1.75 }));
    g.add(mesh(new THREE.CylinderGeometry(1.35, 1.35, 0.05, 10), WATER, { y: 1.93, shadow: false }));
    g.add(mesh(new THREE.CylinderGeometry(0.22, 0.3, 1.1, 8), SAND_LIGHT, { y: 2.4 }));
    g.add(mesh(new THREE.CylinderGeometry(0.75, 0.25, 0.25, 8), SAND_LIGHT, { y: 2.95 }));
    g.add(mesh(new THREE.SphereGeometry(0.22, 8, 5), CLOTH_GOLD, { y: 3.3 }));
    colliders.push({ x: 0, z: 0, r: B + 0.35 });
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + 0.5;
      olive(g, Math.sin(a) * 11, Math.cos(a) * 11, rng);
      colliders.push({ x: Math.sin(a) * 11, z: Math.cos(a) * 11, r: 0.4 });
    }
    for (const a of [0.9, 2.2, 4.1, 5.4]) bench(g, colliders, Math.sin(a) * 7.2, Math.cos(a) * 7.2, a);
    // flower borders round the ring
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      if (Math.abs(Math.sin(a)) < 0.12 || Math.abs(Math.cos(a)) < 0.12) continue; // not across the paths
      const r = CAMPUS.lawn.r - 0.8;
      g.add(mesh(new THREE.IcosahedronGeometry(0.45, 0), i % 3 ? 0x8a6fb0 : 0xe0679a, { x: Math.sin(a) * r, y: 0.3, z: Math.cos(a) * r, shadow: false }));
    }
  }

  // ---------- the halls still to come ----------
  buildingSite(g, colliders, { x0: -46, x1: -25, z0: -15, z1: 13, rng });
  sign(g, signs, colliders, { x: -21.2, z: 3.6, ry: Math.PI / 2, title: 'Hall of Commerce', lines: ['Business · Economics', 'Being built — opening soon'] });
  buildingSite(g, colliders, { x0: -11, x1: 11, z0: -48, z1: -31, rng, crane: false });
  sign(g, signs, colliders, { x: 3.6, z: -27.6, ry: 0, title: 'General Studies', lines: ['Mathematics · English · History', 'Being built — opening soon'] });
  {
    // the Observatory's ring of foundations, and the Greenhouse's
    for (const [cx, cz, r, title, lines] of [
      [-33, -33, 5.5, 'The Observatory', ['Mathematics · Physics', 'Being built']],
      [-33, 31, 5, 'The Greenhouse', ['Biology · Psychology', 'Being built']],
    ]) {
      for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        g.add(mesh(new THREE.BoxGeometry(2.2, 0.6 + (i % 4) * 0.25, 0.6), stoneTone(rng, SAND, 0.04), { x: cx + Math.sin(a) * r, y: 0.3, z: cz + Math.cos(a) * r, ry: a + Math.PI / 2 }));
      }
      colliders.push({ x: cx, z: cz, r: r + 0.5 });
      const toMid = Math.atan2(-cx, -cz);
      sign(g, signs, colliders, { x: cx + Math.sin(toMid) * (r + 2.2), z: cz + Math.cos(toMid) * (r + 2.2), ry: toMid, title, lines });
    }
  }

  // ---------- the east terrace: palms, a pergola over a bench, the view of the sea ----------
  {
    for (let z = -18; z <= 20; z += 7.6) {
      palm(g, 55.2, z, rng);
      colliders.push({ x: 55.2, z, r: 0.9 });
    }
    // the pergola: stone pillars, oak beams, and the vines grown over it
    const px = 51;
    const pz = 2;
    for (const [dx, dz] of [[-1.6, -2.5], [1.6, -2.5], [-1.6, 2.5], [1.6, 2.5]]) {
      g.add(mesh(new THREE.BoxGeometry(0.4, 2.8, 0.4), SAND_LIGHT, { x: px + dx, y: 1.4, z: pz + dz }));
      colliders.push({ x: px + dx, z: pz + dz, r: 0.3 });
    }
    for (const dx of [-1.6, 1.6]) g.add(mesh(new THREE.BoxGeometry(0.22, 0.26, 5.6), OAK, { x: px + dx, y: 2.9, z: pz }));
    for (let i = 0; i < 7; i++) g.add(mesh(new THREE.BoxGeometry(4.0, 0.14, 0.16), OAK_DARK, { x: px, y: 3.08, z: pz - 2.6 + i * 0.87 }));
    vineStrands.push(...drape([px - 1.75, pz - 2.6], [px - 1.75, pz + 2.6], 3.0, [-1, 0], { every: 0.3, len: [0.6, 2.4], rng, gaps: 0.1 }));
    vineStrands.push(...drape([px + 1.75, pz - 2.6], [px + 1.75, pz + 2.6], 3.0, [1, 0], { every: 0.3, len: [0.6, 2.4], rng, gaps: 0.1 }));
    vineStrands.push(...drape([px - 1.6, pz - 2.7], [px + 1.6, pz - 2.7], 3.0, [0, -1], { every: 0.3, len: [0.5, 1.8], rng, gaps: 0.1 }));
    vineStrands.push(...drape([px - 1.6, pz + 2.7], [px + 1.6, pz + 2.7], 3.0, [0, 1], { every: 0.3, len: [0.5, 1.8], rng, gaps: 0.1 }));
    bench(g, colliders, px + 0.8, pz, Math.PI / 2);
    // more benches along the rim, facing out to the sea
    for (const z of [-14, 14]) bench(g, colliders, 56.6, z + 3.8, Math.PI / 2);
  }

  // ---------- gardens round about ----------
  for (const [x, z] of [[-14, 26], [-22, 40], [16, 30], [22, 44], [-44, 26], [-48, -8], [14, -30], [-20, -24], [30, -32], [44, -28], [-12, 44], [12, 40]]) {
    if (rng() < 0.5) olive(g, x, z, rng);
    else cypress(g, x, z, rng);
    colliders.push({ x, z, r: 0.6 });
  }
  for (const [x, z] of [[20.5, -18.2], [20.5, 16.2], [46.6, -18.6], [46.6, 16.4]]) {
    flowerPot(g, { x, y: 0, z, r: 0.5, rng, bloom: rng() < 0.5 ? 0xe0679a : 0xf4efe2 });
    colliders.push({ x, z, r: 0.55 });
  }
  // palms either side of the hall's door
  for (const z of [-4.6, 2.6]) {
    palm(g, 20.6, z, rng);
    colliders.push({ x: 20.6, z, r: 0.9 });
  }

  bakeDeep(g, { smallBelow: 0.3 });
  scene.add(g);
  for (const s of signs) scene.add(s.group);
  const vines = buildVines(vineStrands, { seed: 11 });
  scene.add(vines);

  // ---------- the people ----------
  const counselor = createScholar({ scene, kind: 'counselor', x: CAMPUS.counselor.x, y: 0, z: CAMPUS.counselor.z, facing: Math.atan2(CAMPUS.spawn.x - CAMPUS.counselor.x, CAMPUS.spawn.z - CAMPUS.counselor.z), seed: 3 });
  colliders.push({ x: CAMPUS.counselor.x, z: CAMPUS.counselor.z, r: 0.38 });
  spots.push({ id: 'counselor', kind: 'person', label: 'the counselor', x: CAMPUS.counselor.x, z: CAMPUS.counselor.z, y: 0, radius: 2.2 });
  const teachers = {};
  Object.values(hall.classrooms).forEach((c, i) => {
    const t = c.teacher;
    teachers[c.id] = createScholar({ scene, kind: c.id, x: t.x, y: t.y, z: t.z, facing: t.facing, seed: 10 + i });
    spots.push({ id: `teacher:${c.id}`, kind: 'teacher', room: c.id, label: 'the professor', x: t.x - 0.6, z: t.z, y: t.y, radius: 1.8 });
  });

  // his horse, tethered at the rail while he is here (horse.js) — shown only once he owns one (setHorse)
  let steed = null;
  const steedColliders = [{ x: tether.x, z: tether.z, r: 0.6 }, { x: tether.x + 0.75, z: tether.z, r: 0.45 }, { x: tether.x - 0.75, z: tether.z, r: 0.45 }];
  if (horse) {
    steed = horse();
    steed.group.position.set(tether.x, 0, tether.z);
    steed.group.rotation.y = tether.facing;
    steed.group.visible = false;
    scene.add(steed.group);
  }
  function setHorse(owned) {
    if (!steed) return;
    steed.group.visible = owned;
    for (const c of steedColliders) {
      const i = colliders.indexOf(c);
      if (owned && i < 0) colliders.push(c);
      if (!owned && i >= 0) colliders.splice(i, 1);
    }
  }
  // the gate: the road down the mountain
  spots.push({ id: 'gate', label: 'the road down the mountain', x: 0, z: 57.2, y: 0, radius: 1.9 });

  // ---------- what the game asks of a place ----------
  const sight = boxSight(boxes);
  const rooms = hall.rooms;
  const roomAt = (x, y, z) => rooms.find((r) => x > r.minX && x < r.maxX && z > r.minZ && z < r.maxZ && y >= r.minY && y < r.maxY) ?? null;

  let t = 0;
  function update(dt, playerPos, camera) {
    t += dt;
    windTime.value += dt;
    sky.update(dt, playerPos, camera);
    hall.update(dt);
    if (steed?.group.visible) steed.update(dt);
  }

  return {
    id: 'campus',
    scene,
    sky,
    spawn: CAMPUS.spawn,
    bound: { x: 0, z: 0, r: CAMPUS.bound },
    groundAt: floors.groundAt,
    floors,
    colliders,
    spots,
    rooms: roomAt,
    sight,
    hall,
    classrooms: hall.classrooms,
    teachers,
    counselor,
    campusMap,
    setHorse,
    update,
  };
}

export { HALL };
