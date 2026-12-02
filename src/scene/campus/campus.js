import * as THREE from 'three';
import { createSky } from '../sky.js';
import { NORTH } from '../layout.js';
import { windTime } from '../wind.js';
import { mesh, bakeDeep, makeRng, makeBatch, tone } from '../meshUtils.js';
import { createFloors, boxSight } from '../floors.js';
import { CONFIG } from '../../state/config.js';
import { buildHall, HALL } from './cshall.js';
import { buildVines, drape } from './vines.js';
import { createScholar } from './scholars.js';
import { createBoard } from '../../school/board.js';
import { buildLibrary } from './library.js';
import { campusLand, waterAt, buildGround, STAIRS, BOUND, STREAM, WATER_Y } from './terrain.js';
import { deriveEdges, edgeColliders, buildEdges, buildStair, buildFootbridge, buildPlatform, viewFinder } from './walls.js';
import { buildCrag, faceOpenings } from './crag.js';
import { buildWater } from './water.js';
import { buildView } from './view.js';
import {
  wall, battlements, roundTower, banner, lantern, flowerPot,
  SAND, SAND_LIGHT, SAND_DARK, OAK, OAK_DARK, WATER, CLOTH_GOLD, stoneTone,
} from './stone.js';

// Highstrand University, on the summit of the Grimfells: a place of its own,
// with its own scene and its own sky, which the player travels to (main.js
// moves him between places).
//
// The campus is built INTO the mountain top (terrain.js has the plan): the
// road comes up from the south to the gate on a terrace of its own (y -6);
// a grand stair climbs from it to the avenue of cypresses and the Great Lawn
// with its fountain on the main level (y 0); the Hall of Computer Science
// stands east of the lawn on its terrace (cshall.js), its far side carried out
// over the drop on arched piers, and from its upstairs an ivy-hung bridge
// crosses to the Belvedere, a lookout tower on its own bastion. Behind it all
// to the north-west the crag rises sheer, and out of a cleft in it the falls
// drop twenty paces into a pond where students swim — off the diving rock to
// its west if they dare; the library is in the crag behind the falls, reached
// through the falls, under them, or by the door cut in the rock to their
// right. The pond spills west into a stream that crosses its terrace under two
// footbridges and goes over the mountain's edge. The halls still to come stand
// in scaffolding on terraces of their own: Commerce up a flight from the lawn,
// General Studies and the Greenhouse either side of the grand stair, the
// Observatory on a knob of rock reached by a stair on arches over the gorge.
// And at eight places on the rim a bench and a brass view-finder look out over
// Aldermere.
//
// The look the owner asked for (2026-12-02): castle architecture in a tan,
// beachy sandstone, green vines hanging from bridges, relaxing — a good place
// to study — spread out, a building for each major; built into the mountain,
// platforms holding buildings up, bridges and steps between them, places to
// admire the view; a waterfall with a pond to swim and dive in, its water
// running on to a river, and the library behind the falls.
//
//   buildCampus({ clock, horse }) → {
//     scene, sky, spawn, bound, groundAt, floors, colliders, spots, rooms(x, y, z), sight,
//     hall, classrooms, teachers, counselor, campusMap, setHorse, update(dt, playerPos, camera),
//     waterAt(x, z), splash(x, y, z, size), ripple(x, y, z, size), inFalls(x, y, z), places, library
//   }
//   horse: optional — () => { group, update(dt) } (horse.js), stood tethered inside the gate

const GATE_Y = -6;
export const CAMPUS = {
  gate: { z: 61, half: 1.8, y: GATE_Y },
  spawn: { x: 0, y: GATE_Y, z: 52.2, facing: Math.PI }, // inside the gate, facing the grand stair (north, −z)
  counselor: { x: 2.3, y: GATE_Y, z: 48.6 },
  lawn: { r: 15.5, ring: 19 },
  bound: BOUND,
};

export { campusLand, waterAt };

// ---------- trees and gardens ----------

function cypress(g, x, z, rng, y = 0, h = 5 + rng() * 2) {
  g.add(mesh(new THREE.CylinderGeometry(0.12, 0.16, 0.8, 5), OAK_DARK, { x, y: y + 0.4, z }));
  g.add(mesh(new THREE.ConeGeometry(0.75, h, 7), stoneTone(rng, 0x35603a, 0.08), { x, y: y + 0.6 + h / 2, z }));
  g.add(mesh(new THREE.ConeGeometry(0.55, h * 0.5, 7), stoneTone(rng, 0x3f6e40, 0.08), { x, y: y + 0.6 + h * 0.62, z, ry: 0.5 }));
}

function olive(g, x, z, rng, y = 0) {
  const h = 1.6 + rng() * 0.6;
  g.add(mesh(new THREE.CylinderGeometry(0.16, 0.26, h, 6), 0x6d5a45, { x, y: y + h / 2, z, rz: (rng() - 0.5) * 0.25 }));
  for (let i = 0; i < 5; i++) {
    const a = rng() * Math.PI * 2;
    const d = rng() * 0.9;
    g.add(mesh(new THREE.IcosahedronGeometry(0.8 + rng() * 0.5, 0), stoneTone(rng, 0x8aa06a, 0.08), { x: x + Math.sin(a) * d, y: y + h + 0.4 + rng() * 0.7, z: z + Math.cos(a) * d }));
  }
}

function palm(g, x, z, rng, y = 0, planter = true) {
  const y0 = y + (planter ? 0.75 : 0);
  if (planter) {
    g.add(mesh(new THREE.CylinderGeometry(0.85, 0.75, 0.75, 8), SAND_LIGHT, { x, y: y + 0.375, z }));
    g.add(mesh(new THREE.CylinderGeometry(0.72, 0.72, 0.05, 8), 0x6b4a2e, { x, y: y + 0.76, z }));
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

function bench(g, colliders, x, z, ry, y = 0) {
  const b = new THREE.Group();
  b.position.set(x, y, z);
  b.rotation.y = ry;
  b.add(mesh(new THREE.BoxGeometry(2.0, 0.1, 0.55), SAND_LIGHT, { y: 0.42 }));
  b.add(mesh(new THREE.BoxGeometry(2.0, 0.5, 0.1), SAND_LIGHT, { y: 0.72, z: -0.26 }));
  for (const dx of [-0.8, 0.8]) b.add(mesh(new THREE.BoxGeometry(0.3, 0.4, 0.45), SAND_DARK, { x: dx, y: 0.2 }));
  g.add(b);
  colliders.push({ x, z, r: 0.75, y0: y - 0.5, y1: y + 1 });
}

// a lamp on a post
function lampPost(g, x, z, y = 0) {
  g.add(mesh(new THREE.CylinderGeometry(0.06, 0.08, 2.0, 5), 0x4a4038, { x, y: y + 1.0, z }));
  lantern(g, { x, y: y + 2.1, z, chain: 0 });
}

// A plot where a hall is still to rise: a course of foundations, scaffolding, stacked stone, a treadwheel crane
function buildingSite(g, colliders, { x0, x1, z0, z1, rng, crane = true, y = 0 }) {
  const CRS = 0.7;
  const solid = (c) => colliders.push({ ...c, y0: y - 0.5, y1: y + 6 });
  for (const [axis, at, from, to] of [['x', z0, x0, x1], ['x', z1, x0, x1], ['z', x0, z0, z1], ['z', x1, z0, z1]]) {
    const laid = wall(g, { axis, at, from, to, y0: y, y1: y + CRS + rng() * 0.5, t: 0.7, rng });
    for (const b of laid) solid({ minX: b.minX, maxX: b.maxX, minZ: b.minZ, maxZ: b.maxZ });
  }
  wall(g, { axis: 'x', at: z0, from: x0, to: x0 + 6, y0: y, y1: y + 3.2, t: 0.7, rng });
  roundTower(g, { x: x0, z: z0, r: 2, y0: y, y1: y + 4.5, cap: 'flat', rng, slits: 1 });
  solid({ x: x0, z: z0, r: 2.1 });
  const POLE = 0x9a7a52;
  for (let x = x0 + 1; x <= x0 + 6.5; x += 1.8) {
    for (const dz of [-1.0, -2.1]) g.add(mesh(new THREE.CylinderGeometry(0.05, 0.06, 5.5, 4), POLE, { x, y: y + 2.75, z: z0 + dz }));
  }
  for (const yy of [1.6, 3.2, 4.8]) {
    for (const dz of [-1.0, -2.1]) g.add(mesh(new THREE.BoxGeometry(6.0, 0.06, 0.06), POLE, { x: x0 + 3.7, y: y + yy, z: z0 + dz }));
    g.add(mesh(new THREE.BoxGeometry(6.0, 0.05, 1.1), 0xb99a66, { x: x0 + 3.7, y: y + yy + 0.05, z: z0 - 1.55 }));
  }
  solid({ minX: x0 + 0.8, maxX: x0 + 6.8, minZ: z0 - 2.3, maxZ: z0 - 0.8 });
  for (let i = 0; i < 3; i++) {
    const bx = x0 + 3 + i * 2.6;
    const bz = (z0 + z1) / 2 + 2;
    for (let k = 0; k < 4; k++) g.add(mesh(new THREE.BoxGeometry(0.9, 0.5, 0.6), stoneTone(rng, SAND, 0.05), { x: bx + (k % 2) * 0.95 - 0.45, y: y + 0.25 + Math.floor(k / 2) * 0.5, z: bz }));
    solid({ x: bx, z: bz, r: 1.1 });
  }
  if (crane) {
    const cx = (x0 + x1) / 2 + 1;
    const cz = (z0 + z1) / 2 - 2;
    const cr = new THREE.Group();
    cr.position.set(cx, y, cz);
    cr.rotation.y = rng() * Math.PI;
    for (const dz of [-0.7, 0.7]) {
      cr.add(mesh(new THREE.TorusGeometry(1.6, 0.09, 4, 14), OAK, { y: 1.8, z: dz }));
      cr.add(mesh(new THREE.BoxGeometry(0.2, 3.4, 0.2), OAK_DARK, { y: 1.7, z: dz * 1.25, rz: 0.25 }));
      cr.add(mesh(new THREE.BoxGeometry(0.2, 3.4, 0.2), OAK_DARK, { y: 1.7, z: dz * 1.25, rz: -0.25 }));
    }
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      cr.add(mesh(new THREE.BoxGeometry(0.06, 0.06, 1.4), OAK, { x: Math.sin(a) * 1.6, y: 1.8 + Math.cos(a) * 1.6 }));
    }
    cr.add(mesh(new THREE.BoxGeometry(0.22, 0.22, 4.8), OAK_DARK, { x: 0.4, y: 3.9 }));
    cr.add(mesh(new THREE.BoxGeometry(5.2, 0.24, 0.24), OAK_DARK, { x: 2.0, y: 4.6, rz: 0.35 }));
    cr.add(mesh(new THREE.CylinderGeometry(0.02, 0.02, 2.6, 3), 0xb8a57a, { x: 4.3, y: 4.1 }));
    cr.add(mesh(new THREE.BoxGeometry(0.7, 0.45, 0.5), SAND, { x: 4.3, y: 2.6 }));
    g.add(cr);
    solid({ x: cx, z: cz, r: 2.1 });
  }
}

// a ring of foundations, where a round hall will stand (the Observatory, the Greenhouse)
function ringSite(g, colliders, { cx, cz, r, y, rng }) {
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    g.add(mesh(new THREE.BoxGeometry(2.2 * (r / 5.5), 0.6 + (i % 4) * 0.25, 0.6), stoneTone(rng, SAND, 0.04), { x: cx + Math.sin(a) * r, y: y + 0.3, z: cz + Math.cos(a) * r, ry: a + Math.PI / 2 }));
  }
  colliders.push({ x: cx, z: cz, r: r + 0.5, y0: y - 0.5, y1: y + 3 });
}

// a sign on two posts, its board written with the hall that will stand there
function sign(g, signs, colliders, { x, z, ry, title, lines, y = 0 }) {
  const board = createBoard({ width: 2.4, height: 1.25, frame: 0x8a6a3a });
  board.group.position.set(x, y + 1.55, z);
  board.group.rotation.y = ry;
  board.write({ title, lines }, { atOnce: true });
  signs.push(board);
  for (const dx of [-1.1, 1.1]) {
    const px = x + Math.cos(ry) * dx;
    const pz = z - Math.sin(ry) * dx;
    g.add(mesh(new THREE.BoxGeometry(0.14, 2.3, 0.14), OAK_DARK, { x: px - Math.sin(ry) * 0.08, y: y + 1.15, z: pz - Math.cos(ry) * 0.08 }));
  }
  colliders.push({ x, z, r: 0.5, y0: y - 0.5, y1: y + 2.5 });
  return board;
}

// ---------- the views ----------
// Eight places on the rim to stop and look out over Aldermere: a bench, a brass
// view-finder, and a spot the game offers (kind 'view'): `at` is where far off
// the eye should turn to (the thing itself, often far below), `pitch` how far
// below level a look-out camera does best to look (radians, the true angle to
// `at` being steeper where it is far down), `line` what is in sight there.
function viewpoints() {
  const R = CONFIG.realm;
  return [
    { id: 'east', label: 'look out over the sea', x: 58.4, y: 0, z: -6, bench: [56.2, -6.6], finder: [59.0, -4.4], at: [900, -205, -60], pitch: 0.1, line: 'The Whale’s Road, the gray sea, running out to the edge of the sky.' },
    { id: 'belvedere', label: 'look out from the Belvedere', x: 42.8, y: 10.0, z: 31.4, bench: [40.4, 35.6], finder: [43.9, 30.4], at: [250, -205, 250], pitch: 0.24, line: `${R.lake} far below to the south-east, and on its far shore the walls of Kingsholt.` },
    { id: 'dive', label: 'look out from the diving rock', x: -38.5, y: 7.5, z: -35.4, bench: [-41.5, -36.4], finder: [-36.4, -34.6], at: [180, -205, 240], pitch: 0.2, line: `The pond and the falls below you, Highstrand beyond them, and ${R.lake} shining past it all.` },
    { id: 'gate', label: 'look down the road', x: 11.6, y: GATE_Y, z: 61.6, bench: [12.4, 58.2], finder: [13.9, 62.2], at: [30, -205, 420], pitch: 0.26, line: 'The road winding down the fells and away south along the lake toward Hollin Cross.' },
    { id: 'west', label: 'look down the river', x: -58.2, y: 0, z: -20.2, bench: [-57.6, -16.6], finder: [-59.0, -21.6], at: [-190, -205, 120], pitch: 0.3, line: `The stream leaps off the edge and comes down the mountain as a river, winding south to ${R.lake}.` },
    { id: 'observatory', label: 'look out to the north-east', x: 20.4, y: 8, z: -46.4, bench: [17.0, -46.8], finder: [21.2, -47.2], at: [330, -120, -520], pitch: 0.06, line: 'The Grimfells running away to the north-east, bare and high, toward the Northern Wilds.' },
    { id: 'commerce', label: 'look out to the south-west', x: -58.4, y: 3, z: 12.4, bench: [-54.6, 12.7], finder: [-59.0, 13.2], at: [-205, -205, 480], pitch: 0.18, line: `Far to the south-west, the dark edge of the Brackenwood. ${R.village} is somewhere inside it.` },
    { id: 'greenhouse', label: `look out over ${R.lake}`, x: 25.6, y: -3, z: 42.4, bench: [21.4, 42.6], finder: [27.2, 42.6], at: [150, -205, 240], pitch: 0.3, line: `${R.lake} below, and the road running down its western shore.` },
  ];
}

// ---------- the campus ----------

export function buildCampus({ clock, horse = null } = {}) {
  const rng = makeRng(1250);
  const scene = new THREE.Scene();
  // the campus is laid out with north along −z (the crag and its falls to the north, the lake to
  // the south-east): its sky is turned to agree, so the sun stands in the south over the lawn
  // and lights the falls' face, as the view's lines and the Map have it
  const sky = createSky(scene, clock, { turn: NORTH + Math.PI / 2 });
  // the air is clearer up here: the far fells and the sea stay in sight
  scene.fog.near = 90;
  scene.fog.far = 1150;

  const ground = buildGround();
  scene.add(ground.near, ground.far);
  scene.add(buildView());

  const floors = createFloors(campusLand);
  const colliders = [];
  const boxes = [];
  const spots = [];
  const signs = [];
  const g = new THREE.Group(); // the stone and gardens outside the halls, baked
  const rock = makeBatch(); // the crag's own rock, one mesh
  const vineStrands = [];
  const lights = [];

  // ---------- the Hall of Computer Science and the Belvedere ----------
  const hall = buildHall({ floors, rng });
  scene.add(hall.group);
  colliders.push(...hall.colliders);
  boxes.push(...hall.boxes);
  spots.push(...hall.spots);
  vineStrands.push(...hall.vines);

  // ---------- the library, in the crag behind the falls ----------
  const library = buildLibrary({ floors, rng, scene });
  for (const l of library.lights ?? []) if (!l.parent) library.group.add(l);
  scene.add(library.group);
  colliders.push(...library.colliders);
  boxes.push(...library.boxes);
  spots.push(...library.spots);
  if (library.vines) vineStrands.push(...library.vines);

  // ---------- the edges of every terrace, the crag's faces, the stairs ----------
  edgeColliders(deriveEdges(false), colliders, boxes);
  buildEdges(deriveEdges(true), { g, rock, openings: faceOpenings, rng });
  for (const st of STAIRS) buildStair(g, rock, st, { floors, colliders, boxes, rng });
  // the rock the camera may not pass into: the crag, the diving rock
  boxes.push(
    { minX: -68, maxX: -46, minY: -8, maxY: 40, minZ: -100, maxZ: -42.3 },
    { minX: -46, maxX: 4, minY: -8, maxY: 40, minZ: -100, maxZ: -44.3 },
    { minX: 2, maxX: 14, minY: -8, maxY: 40, minZ: -100, maxZ: -48.3 },
    { minX: -46, maxX: -33.1, minY: -4, maxY: 7.5, minZ: -44, maxZ: -34 },
    { minX: -46, maxX: -33.1, minY: -4, maxY: 3.5, minZ: -34, maxZ: -31 },
  );
  const crag = buildCrag({ g, rock, floors, colliders, boxes, rng, signs });
  lights.push(...crag.lights);

  // the footbridges over the stream
  buildFootbridge(g, { x0: -33, x1: -31, z0: -29.4, z1: -23.0, crown: -26.2, floors, colliders, rng });
  buildFootbridge(g, { x0: -50.5, x1: -48.5, z0: -28.0, z1: -21.6, crown: -24.8, floors, colliders, rng });
  // where the stream goes over the edge: a weir of stone and an iron grille across it
  {
    const zs = STREAM.pts[STREAM.pts.length - 1][1];
    const x = STREAM.edge + 0.3;
    g.add(mesh(new THREE.BoxGeometry(0.6, 0.5, STREAM.half * 2 + 0.8), stoneTone(rng, SAND_DARK, 0.03), { x, y: -1.05, z: zs }));
    for (let i = 0; i <= 8; i++) g.add(mesh(new THREE.BoxGeometry(0.06, 1.5, 0.06), 0x3c3934, { x, y: -0.25, z: zs - STREAM.half - 0.2 + ((STREAM.half * 2 + 0.4) * i) / 8 }));
    g.add(mesh(new THREE.BoxGeometry(0.1, 0.1, STREAM.half * 2 + 0.6), 0x3c3934, { x, y: 0.5, z: zs }));
    for (const s of [-1, 1]) g.add(mesh(new THREE.BoxGeometry(0.7, 1.6, 0.7), SAND_LIGHT, { x, y: 0.2, z: zs + s * (STREAM.half + 0.5) }));
    colliders.push({ minX: x - 0.3, maxX: x + 0.3, minZ: zs - STREAM.half - 0.8, maxZ: zs + STREAM.half + 0.8, y0: -3, y1: 1.5 });
  }

  // ---------- the east platform: the hall's terrace carried out over the drop ----------
  buildPlatform(g, {
    x0: 48, x1: 60, z0: -22, z1: 18, floors, colliders, boxes, rng,
    rails: [
      { axis: 'z', at: 60, a0: -22, a1: 18, side: 1 },
      { axis: 'x', at: -22, a0: 48, a1: 60, side: -1 },
      { axis: 'x', at: 18, a0: 50, a1: 60, side: 1 },
    ],
  });
  {
    for (const z of [-18, -11, 0, 7, 14]) {
      palm(g, 57.4, z, rng);
      colliders.push({ x: 57.4, z, r: 0.9, y0: -0.5, y1: 4 });
    }
    // the pergola, the vines grown over it, a bench under it
    const px = 52;
    const pz = 2;
    for (const [dx, dz] of [[-1.6, -2.5], [1.6, -2.5], [-1.6, 2.5], [1.6, 2.5]]) {
      g.add(mesh(new THREE.BoxGeometry(0.4, 2.8, 0.4), SAND_LIGHT, { x: px + dx, y: 1.4, z: pz + dz }));
      colliders.push({ x: px + dx, z: pz + dz, r: 0.3, y0: -0.5, y1: 3 });
    }
    for (const dx of [-1.6, 1.6]) g.add(mesh(new THREE.BoxGeometry(0.22, 0.26, 5.6), OAK, { x: px + dx, y: 2.9, z: pz }));
    for (let i = 0; i < 7; i++) g.add(mesh(new THREE.BoxGeometry(4.0, 0.14, 0.16), OAK_DARK, { x: px, y: 3.08, z: pz - 2.6 + i * 0.87 }));
    vineStrands.push(...drape([px - 1.75, pz - 2.6], [px - 1.75, pz + 2.6], 3.0, [-1, 0], { every: 0.3, len: [0.6, 2.4], rng, gaps: 0.1 }));
    vineStrands.push(...drape([px + 1.75, pz - 2.6], [px + 1.75, pz + 2.6], 3.0, [1, 0], { every: 0.3, len: [0.6, 2.4], rng, gaps: 0.1 }));
    vineStrands.push(...drape([px - 1.6, pz - 2.7], [px + 1.6, pz - 2.7], 3.0, [0, -1], { every: 0.3, len: [0.5, 1.8], rng, gaps: 0.1 }));
    vineStrands.push(...drape([px - 1.6, pz + 2.7], [px + 1.6, pz + 2.7], 3.0, [0, 1], { every: 0.3, len: [0.5, 1.8], rng, gaps: 0.1 }));
    bench(g, colliders, px + 0.8, pz, Math.PI / 2);
    // and ivy down the platform's outer parapet, over the drop
    vineStrands.push(...drape([60.3, -21], [60.3, 17], 0.9, [1, 0], { every: 0.6, len: [1.5, 5], rng, gaps: 0.45 }));
  }

  // ---------- the gate: the gatehouse on its terrace at the head of the road ----------
  const Y = GATE_Y;
  {
    const G = CAMPUS.gate;
    for (const s of [-1, 1]) {
      colliders.push({ ...roundTower(g, { x: s * 4.3, z: G.z, r: 2.6, y0: Y - 9, y1: Y + 8.2, cap: 'cone', rng, slits: 3 }), y0: Y - 1, y1: Y + 9 });
      boxes.push({ minX: s * 4.3 - 2.5, maxX: s * 4.3 + 2.5, minY: Y - 9, maxY: Y + 12, minZ: G.z - 2.5, maxZ: G.z + 2.5 });
    }
    const laid = wall(g, { axis: 'x', at: G.z, from: -3.6, to: 3.6, y0: Y, y1: Y + 6.4, t: 1.6, openings: [{ a0: -G.half, a1: G.half, b0: Y, b1: Y + 4.2, arch: true }], rng });
    boxes.push(...laid);
    for (const b of laid) colliders.push({ minX: b.minX, maxX: b.maxX, minZ: b.minZ, maxZ: b.maxZ, y0: b.minY, y1: b.maxY });
    battlements(g, { axis: 'x', at: G.z, from: -2.4, to: 2.4, y: Y + 6.4, t: 1.4, rng });
    for (let i = -3; i <= 3; i++) g.add(mesh(new THREE.BoxGeometry(0.08, 0.9, 0.08), 0x4a4440, { x: i * 0.5, y: Y + 3.85, z: G.z }));
    g.add(mesh(new THREE.BoxGeometry(3.4, 0.08, 0.08), 0x4a4440, { x: 0, y: Y + 3.6, z: G.z }));
    banner(g, { x: -2.6, z: G.z - 0.82, y: Y + 6.0, face: 'nz', h: 2.4 });
    banner(g, { x: 2.6, z: G.z - 0.82, y: Y + 6.0, face: 'nz', h: 2.4 });
    const name = createBoard({ width: 3.4, height: 0.7, frame: 0xc9a14a });
    name.group.position.set(0, Y + 5.1, G.z - 0.84);
    name.group.rotation.y = Math.PI;
    name.write({ title: 'Highstrand University' }, { atOnce: true });
    signs.push(name);
    lantern(g, { x: -2.1, y: Y + 3.2, z: G.z - 0.95, chain: 0 });
    lantern(g, { x: 2.1, y: Y + 3.2, z: G.z - 0.95, chain: 0 });
    vineStrands.push(...drape([-6.5, G.z - 2.4], [-2.4, G.z - 0.85], Y + 6.3, [0, -1], { every: 0.45, len: [1.4, 4.4], rng, gaps: 0.25 }));
    vineStrands.push(...drape([2.4, G.z - 0.85], [6.5, G.z - 2.4], Y + 6.3, [0, -1], { every: 0.45, len: [1.4, 4.4], rng, gaps: 0.25 }));
    // the road beyond the arch, going down: a paved apron, and the bar across it
    for (let i = 0; i < 6; i++) {
      const z = G.z + 1.2 + i * 1.3;
      g.add(mesh(new THREE.BoxGeometry(4.2, 0.6, 1.32), stoneTone(rng, 0xcdb68e, 0.04), { x: 0, y: Y - 0.32 - i * 0.42, z }));
      for (const s of [-1, 1]) g.add(mesh(new THREE.BoxGeometry(0.4, 0.9, 1.32), stoneTone(rng, SAND, 0.03), { x: s * 2.3, y: Y + 0.1 - i * 0.42, z }));
    }
    for (const s of [-1, 1]) g.add(mesh(new THREE.BoxGeometry(0.3, 1.2, 0.3), OAK_DARK, { x: s * 1.95, y: Y + 0.6, z: G.z + 1.9 }));
    g.add(mesh(new THREE.BoxGeometry(4.0, 0.14, 0.14), 0xb43a2e, { x: 0, y: Y + 1.05, z: G.z + 1.9 }));
    for (let i = 0; i < 4; i++) g.add(mesh(new THREE.BoxGeometry(0.5, 0.15, 0.15), 0xf2eee4, { x: -1.5 + i, y: Y + 1.05, z: G.z + 1.9 }));
    colliders.push({ minX: -2.2, maxX: 2.2, minZ: G.z + 1.7, maxZ: G.z + 2.1, y0: Y - 2, y1: Y + 2 });
  }

  // ---------- the plaza inside the gate: the campus map, a hitching rail, the counselor's place ----------
  const campusMap = createBoard({ width: 2.8, height: 1.7, frame: 0x8a6a3a });
  {
    campusMap.group.position.set(-6.2, Y + 1.75, 49.5);
    campusMap.group.rotation.y = Math.PI / 2 + 0.5;
    campusMap.write({ title: 'Highstrand', lines: ['Computer Science — east of the Lawn', 'The Library — behind the falls', 'The Belvedere — over the ivy bridge'] }, { atOnce: true });
    signs.push(campusMap);
    for (const dz of [-1.2, 1.2]) g.add(mesh(new THREE.BoxGeometry(0.16, 2.6, 0.16), OAK_DARK, { x: -6.2, y: Y + 1.3, z: 49.5 + dz }));
    colliders.push({ x: -6.2, z: 49.5, r: 0.9, y0: Y - 1, y1: Y + 3 });
    spots.push({ id: 'campus-map', label: 'the campus map', x: -5.2, z: 49.8, y: Y, radius: 1.8 });
    for (const x of [-6.4, -3.6]) g.add(mesh(new THREE.BoxGeometry(0.16, 1.1, 0.16), OAK_DARK, { x, y: Y + 0.55, z: 55.4 }));
    g.add(mesh(new THREE.BoxGeometry(3.0, 0.12, 0.12), OAK, { x: -5, y: Y + 1.0, z: 55.4 }));
    g.add(mesh(new THREE.BoxGeometry(1.1, 0.4, 0.5), SAND_DARK, { x: -5.0, y: Y + 0.2, z: 56.3 }));
    g.add(mesh(new THREE.BoxGeometry(0.95, 0.05, 0.38), WATER, { x: -5.0, y: Y + 0.38, z: 56.3, shadow: false }));
    colliders.push({ minX: -6.6, maxX: -3.4, minZ: 55.2, maxZ: 56.7, y0: Y - 1, y1: Y + 2 });
    for (const [x, z] of [[-8.5, 47], [8.5, 47], [-11.5, 56.5], [11.5, 53.5]]) {
      palm(g, x, z, rng, Y);
      colliders.push({ x, z, r: 0.9, y0: Y - 0.5, y1: Y + 4 });
    }
    for (const [x, z] of [[-6.9, 44.2], [6.9, 44.2], [-13.6, 44.6], [13.6, 47.4]]) {
      flowerPot(g, { x, y: Y, z, r: 0.5, rng, bloom: rng() < 0.5 ? 0xe0679a : 0xf4efe2 });
      colliders.push({ x, z, r: 0.55, y0: Y - 0.5, y1: Y + 2 });
    }
    lampPost(g, -7.2, 52.8, Y);
    lampPost(g, 7.2, 52.8, Y);
  }
  const tether = { x: -5.0, y: Y, z: 54.2, facing: Math.PI / 2 };
  spots.push({ id: 'horse', label: 'your horse', x: tether.x, z: tether.z + 0.3, y: Y, radius: 1.9 });

  // ---------- the grand stair and the avenue up to the lawn ----------
  {
    for (const [x, z, y] of [[-5.3, 30.4, 0], [5.3, 30.4, 0]]) {
      flowerPot(g, { x, y, z, r: 0.55, rng, bloom: 0xe0679a });
      colliders.push({ x, z, r: 0.6, y0: y - 0.5, y1: y + 2 });
    }
    for (const z of [28.4, 23.4]) {
      for (const s of [-1, 1]) {
        cypress(g, s * 4.2, z, rng);
        colliders.push({ x: s * 4.2, z, r: 0.7, y0: -0.5, y1: 6 });
      }
      lampPost(g, 2.9, z - 2.5);
    }
    // vines down the grand stair's side walls, over the terraces either side
    vineStrands.push(...drape([-6.5, 31.5], [-6.5, 42.5], 0.6, [-1, 0], { every: 0.5, len: [1.2, 3.6], rng, gaps: 0.4 }));
    vineStrands.push(...drape([6.5, 31.5], [6.5, 42.5], 0.6, [1, 0], { every: 0.5, len: [1.2, 3.6], rng, gaps: 0.4 }));
  }

  // ---------- the Great Lawn: the fountain, olive trees, benches ----------
  {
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
    colliders.push({ x: 0, z: 0, r: B + 0.35, y0: -1, y1: 3 });
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + 0.5;
      olive(g, Math.sin(a) * 11, Math.cos(a) * 11, rng);
      colliders.push({ x: Math.sin(a) * 11, z: Math.cos(a) * 11, r: 0.4, y0: -1, y1: 3 });
    }
    for (const a of [0.9, 2.2, 4.1, 5.4]) bench(g, colliders, Math.sin(a) * 7.2, Math.cos(a) * 7.2, a);
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      if (Math.abs(Math.sin(a)) < 0.12 || Math.abs(Math.cos(a)) < 0.12) continue;
      const r = CAMPUS.lawn.r - 0.8;
      g.add(mesh(new THREE.IcosahedronGeometry(0.45, 0), i % 3 ? 0x8a6fb0 : 0xe0679a, { x: Math.sin(a) * r, y: 0.3, z: Math.cos(a) * r, shadow: false }));
    }
    // the corners of the lawn's terrace
    for (const [x, z] of [[-19.5, -17.5], [17.6, 11.6], [-19.5, 11.6]]) {
      cypress(g, x, z, rng);
      colliders.push({ x, z, r: 0.7, y0: -0.5, y1: 6 });
    }
    for (const [x, z] of [[8.5, -16.2], [-8.5, 16.2], [16.4, -8.4]]) lampPost(g, x, z);
  }

  // ---------- the pond's banks: the beach, benches looking at the falls ----------
  {
    for (const [x, z] of [[-6.2, -24.5], [-14.4, -18.6], [-4.4, -36]]) {
      palm(g, x, z, rng, 0, false);
      colliders.push({ x, z, r: 0.35, y0: -0.5, y1: 4 });
    }
    for (const [x, z] of [[-4.6, -42.4], [-36.6, -18.6], [-26.8, -14.6]]) {
      olive(g, x, z, rng);
      colliders.push({ x, z, r: 0.4, y0: -0.5, y1: 3 });
    }
    for (const [x, z, ry] of [[-18.4, -19.4, 0], [-25.4, -19.8, -0.3], [-5.4, -30.6, -Math.PI / 2 + 0.35]]) bench(g, colliders, x, z, ry);
    for (const [x, z] of [[-8.4, -42.8], [-30.2, -20.4], [-8.2, -19]]) lampPost(g, x, z);
    // stepping stones of the beach, a towel's worth of flat rocks to sun on
    for (const [x, z, r] of [[-9.4, -27.6, 0.9], [-12.4, -21.8, 0.7], [-27.6, -22.2, 0.8]]) {
      g.add(mesh(new THREE.CylinderGeometry(r, r * 1.1, 0.22, 7), stoneTone(rng, 0xb8a585, 0.06), { x, y: 0.06, z, ry: rng() * 3 }));
    }
    // ivy hanging from the diving rock's kerb, over the shelf
    vineStrands.push(...drape([-32.7, -43.6], [-32.7, -39.4], 7.5, [1, 0], { every: 0.4, len: [1.5, 5.0], rng, gaps: 0.3 }));
    vineStrands.push(...drape([-32.7, -34.6], [-32.7, -33.4], 7.5, [1, 0], { every: 0.4, len: [1.5, 4.0], rng, gaps: 0.3 }));
  }

  // ---------- the stream's terrace ----------
  {
    for (const [x, z] of [[-52.4, -15.6], [-38.4, -15.4], [-49.6, -36.6], [-56.4, -40.6], [-44.4, -19.4]]) {
      olive(g, x, z, rng);
      colliders.push({ x, z, r: 0.4, y0: -0.5, y1: 3 });
    }
    for (const [x, z] of [[-53.4, -31.4], [-36.2, -21.2]]) {
      cypress(g, x, z, rng);
      colliders.push({ x, z, r: 0.7, y0: -0.5, y1: 6 });
    }
    for (let i = 0; i < 26; i++) {
      const x = -58 + rng() * 26;
      const z = -40 + rng() * 26;
      if (Math.abs(z + 25.4) < 3.4 || Math.abs(z + 20) < 1.6) continue;
      g.add(mesh(new THREE.IcosahedronGeometry(0.22 + rng() * 0.15, 0), [0xe0679a, 0xf4efe2, 0x8a6fb0, 0xe8c547][i % 4], { x, y: 0.15, z, shadow: false }));
    }
    lampPost(g, -45.2, -20.6);
  }

  // ---------- the halls still to come ----------
  buildingSite(g, colliders, { x0: -50, x1: -30, z0: -7, z1: 9, rng, y: 3 });
  sign(g, signs, colliders, { x: -28.6, z: 5.2, ry: Math.PI / 2, y: 3, title: 'Hall of Commerce', lines: ['Business · Economics', 'Being built — opening soon'] });
  buildingSite(g, colliders, { x0: -40, x1: -20, z0: 22, z1: 37, rng, y: -3, crane: false });
  sign(g, signs, colliders, { x: -18.0, z: 21.6, ry: Math.PI, y: -3, title: 'General Studies', lines: ['Mathematics · English · History', 'Being built — opening soon'] });
  ringSite(g, colliders, { cx: 12, cz: -41.5, r: 5, y: 8, rng });
  sign(g, signs, colliders, { x: 15.4, z: -35.2, ry: 0, y: 8, title: 'The Observatory', lines: ['Mathematics · Physics', 'Being built'] });
  ringSite(g, colliders, { cx: 21.5, cz: 36.8, r: 3.9, y: -3, rng });
  sign(g, signs, colliders, { x: 17.4, z: 31.2, ry: Math.PI + 0.4, y: -3, title: 'The Greenhouse', lines: ['Biology · Psychology', 'Being built'] });
  {
    // their terraces' gardens
    for (const [x, z] of [[-56.6, -9.4], [-24.6, -9.6], [-24.6, 11.6]]) {
      cypress(g, x, z, rng, 3);
      colliders.push({ x, z, r: 0.7, y0: 2.5, y1: 9 });
    }
    for (const [x, z] of [[-42.4, 40.6], [-8.6, 40.6], [-42.4, 16.4]]) {
      olive(g, x, z, rng, -3);
      colliders.push({ x, z, r: 0.4, y0: -3.5, y1: 0 });
    }
    for (const [x, z] of [[8.4, 29.6], [30.2, 41.4], [8.4, 40.6]]) {
      palm(g, x, z, rng, -3);
      colliders.push({ x, z, r: 0.9, y0: -3.5, y1: 1 });
    }
    // the greenhouse terrace's beds: box hedges round bright flowers
    for (const [x, z] of [[8.8, 34.4], [28.6, 30.6]]) {
      g.add(mesh(new THREE.BoxGeometry(3.2, 0.5, 1.6), stoneTone(rng, 0x4f7a3a, 0.06), { x, y: -2.75, z }));
      for (let i = 0; i < 6; i++) g.add(mesh(new THREE.IcosahedronGeometry(0.3, 0), [0xe0679a, 0xe8c547, 0xf4efe2][i % 3], { x: x - 1.2 + i * 0.48, y: -2.35, z: z + (i % 2 ? 0.3 : -0.3), shadow: false }));
      colliders.push({ minX: x - 1.6, maxX: x + 1.6, minZ: z - 0.8, maxZ: z + 0.8, y0: -3.5, y1: -1.5 });
    }
    for (const [x, z] of [[4, -36.2], [20.6, -36.2]]) {
      cypress(g, x, z, rng, 8);
      colliders.push({ x, z, r: 0.7, y0: 7.5, y1: 14 });
    }
  }

  // ---------- the south garden, between the avenue and the path under the bridge ----------
  {
    for (const [x, z] of [[9.6, 24.4], [26.4, 24.6], [9.4, 16.6]]) {
      olive(g, x, z, rng);
      colliders.push({ x, z, r: 0.4, y0: -0.5, y1: 3 });
    }
    for (let i = 0; i < 3; i++) {
      const x = 12.5 + i * 5.5;
      g.add(mesh(new THREE.BoxGeometry(3.4, 0.45, 1.4), stoneTone(rng, 0x4f7a3a, 0.06), { x, y: 0.22, z: 17.2 }));
      for (let k = 0; k < 6; k++) g.add(mesh(new THREE.IcosahedronGeometry(0.28, 0), [0xe0679a, 0xf4efe2, 0xd95a8c][k % 3], { x: x - 1.3 + k * 0.52, y: 0.6, z: 17.2 + (k % 2 ? 0.25 : -0.25), shadow: false }));
      colliders.push({ minX: x - 1.7, maxX: x + 1.7, minZ: 16.5, maxZ: 17.9, y0: -0.5, y1: 1.2 });
    }
    bench(g, colliders, 21.4, 25.8, 0);
  }

  // ---------- round the hall ----------
  for (const [x, z] of [[20.5, -18.2], [20.5, 16.2], [46.6, -18.6], [46.6, 16.4]]) {
    flowerPot(g, { x, y: 0, z, r: 0.5, rng, bloom: rng() < 0.5 ? 0xe0679a : 0xf4efe2 });
    colliders.push({ x, z, r: 0.55, y0: -0.5, y1: 2 });
  }
  for (const z of [-4.6, 2.6]) {
    palm(g, 20.6, z, rng);
    colliders.push({ x: 20.6, z, r: 0.9, y0: -0.5, y1: 4 });
  }
  // round the Belvedere's foot
  for (const [x, z] of [[33.4, 39.4], [33.4, 27.6]]) {
    flowerPot(g, { x, y: 0, z, r: 0.5, rng, bloom: rng() < 0.5 ? 0xe0679a : 0xf4efe2 });
    colliders.push({ x, z, r: 0.55, y0: -0.5, y1: 2 });
  }
  // ivy down the Belvedere's bastion and the hall terrace's north wall, over the drops
  vineStrands.push(...drape([48.4, 27.5], [48.4, 40.5], 0.9, [1, 0], { every: 0.5, len: [1.5, 5.0], rng, gaps: 0.35 }));
  vineStrands.push(...drape([18, -22.4], [47, -22.4], 0.9, [0, -1], { every: 0.5, len: [1.5, 5.0], rng, gaps: 0.45 }));
  vineStrands.push(...drape([-1.6, -43], [-1.6, -21], 0.9, [1, 0], { every: 0.6, len: [1.2, 4.0], rng, gaps: 0.5 }));
  // the Observatory's stair on its arches: ivy from its rails
  for (const x of [7.6, 12.4]) vineStrands.push(...drape([x, -33], [x, -21], 4.2, [x < 10 ? -1 : 1, 0], { every: 0.5, len: [1.5, 5.5], rng, gaps: 0.3 }));

  // ---------- the views ----------
  for (const v of viewpoints()) {
    bench(g, colliders, v.bench[0], v.bench[1], Math.atan2(v.at[0] - v.bench[0], v.at[2] - v.bench[1]), v.y);
    viewFinder(g, { x: v.finder[0], y: v.y, z: v.finder[1], tx: v.at[0], tz: v.at[2], rng });
    colliders.push({ x: v.finder[0], z: v.finder[1], r: 0.35, y0: v.y - 0.5, y1: v.y + 1.6 });
    spots.push({ id: `view:${v.id}`, kind: 'view', label: v.label, x: v.x, y: v.y, z: v.z, radius: 1.6, view: { at: v.at, pitch: v.pitch, line: v.line } });
  }

  // ---------- the water ----------
  const water = buildWater();
  scene.add(water.group);

  // ---------- baked ----------
  for (const l of lights) g.add(l);
  bakeDeep(g, { smallBelow: 0.3 });
  scene.add(g);
  const rockMesh = rock.build(new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true }), { cast: true, receive: true });
  rockMesh.name = 'crag-rock';
  scene.add(rockMesh);
  for (const s of signs) scene.add(s.group);
  const vines = buildVines(vineStrands, { seed: 11 });
  scene.add(vines);

  // ---------- the people ----------
  const C = CAMPUS.counselor;
  const counselor = createScholar({ scene, kind: 'counselor', x: C.x, y: C.y, z: C.z, facing: Math.atan2(CAMPUS.spawn.x - C.x, CAMPUS.spawn.z - C.z), seed: 3 });
  colliders.push({ x: C.x, z: C.z, r: 0.38, y0: C.y - 0.5, y1: C.y + 2 });
  spots.push({ id: 'counselor', kind: 'person', label: 'the counselor', x: C.x, z: C.z, y: C.y, radius: 2.2 });
  const teachers = {};
  Object.values(hall.classrooms).forEach((c, i) => {
    const t = c.teacher;
    teachers[c.id] = createScholar({ scene, kind: c.id, x: t.x, y: t.y, z: t.z, facing: t.facing, seed: 10 + i });
    spots.push({ id: `teacher:${c.id}`, kind: 'teacher', room: c.id, label: 'the professor', x: t.x - 0.6, z: t.z, y: t.y, radius: 1.8 });
  });

  // his horse, tethered at the rail while he is here (horse.js) — shown only once he owns one (setHorse)
  let steed = null;
  const steedColliders = [{ x: tether.x, z: tether.z, r: 0.6, y0: Y - 1, y1: Y + 2.5 }, { x: tether.x + 0.75, z: tether.z, r: 0.45, y0: Y - 1, y1: Y + 2.5 }, { x: tether.x - 0.75, z: tether.z, r: 0.45, y0: Y - 1, y1: Y + 2.5 }];
  if (horse) {
    steed = horse();
    steed.group.position.set(tether.x, tether.y, tether.z);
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
  spots.push({ id: 'gate', label: 'the road down the mountain', x: 0, z: CAMPUS.gate.z - 1.0, y: Y, radius: 1.9 });

  // ---------- where things are, for the test world's "at" and the tests ----------
  const P = (x, y, z, facing = 0, extra = {}) => ({ x, y, z, facing, ...extra });
  const places = {
    gate: P(0, Y, 52.2, Math.PI),
    counselor: P(0.6, Y, 49.8, Math.PI),
    lawn: P(0, 0, 16, Math.PI),
    hall: P(20.5, 0, -1, Math.PI / 2),
    stair: P(29.6, HALL.floor0, -1, Math.PI / 2),
    lantern: P(31, HALL.floor0, -8.4, Math.PI / 2),
    tide: P(31, HALL.floor0, 6.4, Math.PI / 2),
    ivy: P(31, HALL.floor1, -8.4, Math.PI / 2),
    tower: P(31, HALL.floor1, 6.4, Math.PI / 2),
    gallery: P(40.6, HALL.floor1, -1, -Math.PI / 2),
    bridge: P(40, HALL.floor1, 20, 0),
    keep: P(39, HALL.floor1, 30, 0),
    belvedere: P(39, HALL.floor1, 30, 0),
    'belvedere-roof': P(41, 10.0, 31, Math.PI * 0.75),
    terrace: P(54, 0, -6, Math.PI / 2),
    platform: P(54, 0, -6, Math.PI / 2),
    pond: P(-14.5, 0, -20.6, Math.PI),
    beach: P(-11.6, 0, -24.6, -Math.PI * 0.75),
    falls: P(-20, WATER_Y, -39.4, Math.PI, { water: true }),
    ledge: P(-27.5, 0, -43.3, Math.PI / 2),
    grotto: P(-20, 0.05, -47.2, 0),
    door: P(-11, 0, -42.6, Math.PI),
    tunnel: P(-11, 0.05, -45.5, Math.PI),
    dive: P(-27.8, 7.5, -37, Math.PI / 2),
    'dive-low': P(-29.2, 3.5, -32, Math.PI / 2),
    'dive-top': P(-38, 7.5, -38, Math.PI / 2),
    stream: P(-44, 0, -22.4, Math.PI),
    'west-fall': P(-57.6, 0, -19.6, -Math.PI / 2),
    commerce: P(-29, 3, 0, -Math.PI / 2),
    studies: P(-14, -3, 22, Math.PI),
    greenhouse: P(16, -3, 34, 0),
    observatory: P(10, 8, -36, Math.PI),
    'observatory-stair': P(10, 0, -19, Math.PI),
  };

  // ---------- what the game asks of a place ----------
  const sight = boxSight(boxes);
  const rooms = [...hall.rooms, ...(library.rooms ?? []), ...crag.rooms];
  const roomAt = (x, y, z) => rooms.find((r) => x > r.minX && x < r.maxX && z > r.minZ && z < r.maxZ && y >= r.minY && y < r.maxY) ?? null;

  let t = 0;
  function update(dt, playerPos, camera) {
    t += dt;
    windTime.value += dt;
    sky.update(dt, playerPos, camera);
    hall.update(dt);
    library.update(dt, playerPos);
    water.update(dt, playerPos);
    if (steed?.group.visible) steed.update(dt);
  }

  return {
    id: 'campus',
    scene,
    sky,
    spawn: CAMPUS.spawn,
    bound: { ...BOUND },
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
    waterAt,
    splash: water.splash,
    ripple: water.ripple,
    inFalls: water.inFalls,
    places,
    library,
    stats: { groundTriangles: ground.triangles },
  };
}

export { HALL };
