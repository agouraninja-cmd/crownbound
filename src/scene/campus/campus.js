import * as THREE from 'three';
import { createSky } from '../sky.js';
import { NORTH } from '../layout.js';
import { windTime, withWind } from '../wind.js';
import { mesh, bakeDeep, makeRng, makeBatch } from '../meshUtils.js';
import { createFloors, boxSight } from '../floors.js';
import { CONFIG } from '../../state/config.js';
import { buildHall, HALL, HALL_ID as MATH, SEMINAR_ID } from './cshall.js';
import { buildCommons, THEATER_ORIGIN } from './commons.js';
import { buildEnglishHall } from './enghall.js';
import { buildVines, drape } from './vines.js';
import { createScholar } from './scholars.js';
import { buildLibrary } from './library.js';
import { campusLand, waterAt, buildGround, STAIRS, BOUND, STREAM, WATER_Y, FALLS_TOP, FORK, TRAIL, LIBRARY_ANNEX } from './terrain.js';
import { deriveEdges, edgeColliders, buildEdges, buildStair, buildFootbridge, buildPlatform, viewFinder } from './walls.js';
import { buildCrag, faceOpenings } from './crag.js';
import { buildWater } from './water.js';
import { buildView } from './view.js';
import { buildJungle, plantOn } from './jungle.js';
import { buildTrail } from './trail.js';
import { signpost, createSign, hallLines, roomsOf, HALLS, GEN_ED_LINE } from './signs.js';
import * as CAT from '../../school/catalogue.js';
import {
  wall, battlements, roundTower, banner, lantern, flowerPot,
  SAND, SAND_LIGHT, SAND_DARK, OAK, OAK_DARK, WATER, CLOTH_GOLD, stoneTone,
} from './stone.js';

// Highstrand University, on the summit of the Grimfells: a place of its own,
// with its own scene and its own sky, which the player travels to (main.js
// moves him between places).
//
// The campus is built into the mountain top and mixed with its jungle (the
// owner, 2026-12-02: "the buildings and stuff should be close together but not
// all attached … built in and mixed with the nature … a jungly vibe with
// trees"). Every hall stands on a pad of its own, close to the next but not
// joined to it, with jungle between (terrain.js has the plan, jungle.js the
// trees): the road comes up from the south to the gate on its terrace (y -6);
// the grand stair climbs from it in two flights to the avenue and the Great
// Lawn with its fountain (y 0), with signs at its foot and on its landing,
// where walks at y -3 go off west to General Studies and Commerce and east to
// the Greenhouse (all three still being built). East of the lawn the Hall of
// Computer Science stands on its sandstone terrace (cshall.js), carried out
// over the drop on its east side on arched piers, and from its upstairs an
// ivy-hung bridge crosses to the Belvedere, a lookout tower on a bastion of
// its own. West of the lawn, up a flight of steps, the Scriptorium — the Hall
// of English (enghall.js) — stands on a platform at y 3. North of the Hall a
// viaduct climbs over a gorge to the Observatory's knob of rock. And from
// behind the Hall the Waterfall Trail goes up into the jungle (trail.js): five
// switchbacks up a hill to a fork under the crag, where a stair cut in the
// rock climbs to the top of the falls — stand at the lip and jump — and the
// trail comes down into the secluded glade where the falls drop twenty paces
// into the pond. The library is in the crag behind the falls, reached through
// the falls, under them, or by the door cut in the rock to their right. The
// pond spills west into a stream that crosses its meadow under two footbridges
// and goes over the mountain's edge. At eight places a bench and a brass
// view-finder look out over Aldermere.
//
//   buildCampus({ clock, horse }) → {
//     scene, sky, spawn, bound, groundAt, floors, colliders, spots, rooms(x, y, z), sight,
//     hall, classrooms (both halls' rooms, by room id), teachers (likewise), counselor, campusMap,
//     halls: { cs: { door }, en: { door } }, trail: [{ x, z }], trailBranch, setHorse,
//     update(dt, playerPos, camera), waterAt(x, z), splash(x, y, z, size), ripple(x, y, z, size),
//     inFalls(x, y, z), places, library
//   }
//   horse: optional — () => { group, update(dt) } (horse.js), stood tethered inside the gate
//   sound: optional — (name, vol) => …, the game's sounds by name (main.js: sfx[name]?.(vol)): the library's
//          doors (the Quiet Rooms') creak open and shut by it

const GATE_Y = -6;
export const CAMPUS = {
  gate: { z: 61, half: 1.8, y: GATE_Y },
  spawn: { x: 0, y: GATE_Y, z: 52.2, facing: Math.PI }, // inside the gate, facing the grand stair (north, −z)
  counselor: { x: 2.3, y: GATE_Y, z: 48.6 },
  lawn: { r: 11.5, ring: 14 },
  bound: BOUND,
};

export { campusLand, waterAt };

// The Great Theater is built by its own module (theater.js) when it is there: found at build time by
// Vite's glob (an empty glob when the file is absent); in plain node the caller hands it in (buildCampus({ theater })).
let THEATER = null;
try {
  THEATER = Object.values(import.meta.glob('./theater.js', { eager: true }))[0]?.buildTheater ?? null;
} catch {
  THEATER = null; // (plain node: import.meta.glob is Vite's)
}

// ---------- small furniture ----------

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

// a cypress, dark and upright: the formal trees by the halls
function cypress(g, x, z, rng, y = 0, h = 5 + rng() * 2) {
  g.add(mesh(new THREE.CylinderGeometry(0.12, 0.16, 0.8, 5), OAK_DARK, { x, y: y + 0.4, z }));
  g.add(mesh(new THREE.ConeGeometry(0.75, h, 7), stoneTone(rng, 0x35603a, 0.08), { x, y: y + 0.6 + h / 2, z }));
  g.add(mesh(new THREE.ConeGeometry(0.55, h * 0.5, 7), stoneTone(rng, 0x3f6e40, 0.08), { x, y: y + 0.6 + h * 0.62, z, ry: 0.5 }));
}

// a raised bed of flowers in a sandstone kerb (the flowers are jungle.js plants)
function flowerBed(g, garden, colliders, { x, z, w, d, y = 0, rng }) {
  g.add(mesh(new THREE.BoxGeometry(w, 0.4, d), stoneTone(rng, SAND_DARK, 0.03), { x, y: y + 0.2, z }));
  g.add(mesh(new THREE.BoxGeometry(w - 0.2, 0.06, d - 0.2), 0x5a4430, { x, y: y + 0.41, z, shadow: false }));
  const n = Math.max(2, Math.round((w * d) / 1.4));
  for (let i = 0; i < n; i++) {
    const px = x + (rng() - 0.5) * (w - 0.6);
    const pz = z + (rng() - 0.5) * (d - 0.6);
    const k = rng();
    plantOn(garden, k < 0.55 ? 'shrub' : k < 0.8 ? 'fern' : 'ear', px, y + 0.42, pz, { rng, bloom: k < 0.55 ? [0xd9363e, 0xd9468c, 0xf4efe2, 0xf2c94a][Math.floor(rng() * 4)] : null, size: 0.7, s: 0.8 });
  }
  colliders.push({ minX: x - w / 2, maxX: x + w / 2, minZ: z - d / 2, maxZ: z + d / 2, y0: y - 0.5, y1: y + 1.2 });
}

// ---------- the views ----------
// Eight places to stop and look out over Aldermere: a bench, a brass view-finder,
// and a spot the game offers (kind 'view'): `at` is where far off the eye should
// turn to (the thing itself, often far below), `pitch` how far below level a
// look-out camera does best to look (radians, the true angle to `at` being steeper
// where it is far down), `line` what is in sight there.
function viewpoints() {
  const R = CONFIG.realm;
  return [
    { id: 'east', label: 'look out over the sea', x: 58.4, y: 0, z: -6, bench: [56.2, -6.6], finder: [59.0, -4.4], at: [900, -205, -60], pitch: 0.1, line: 'The Whale’s Road, the gray sea, running out to the edge of the sky.' },
    { id: 'belvedere', label: 'look out from the Belvedere', x: 42.8, y: 10.0, z: 31.4, bench: [40.4, 35.6], finder: [43.9, 30.4], at: [250, -205, 250], pitch: 0.24, line: `${R.lake} far below to the south-east, and on its far shore the walls of Kingsholt.` },
    { id: 'falls', label: 'look out from the top of the falls', x: -25.4, y: FALLS_TOP.y, z: -45.0, bench: [-26.0, -47.1], finder: [-24.3, -44.6], at: [180, -205, 240], pitch: 0.3, line: `The pond far below you, the roofs of Highstrand in the trees, and ${R.lake} shining past it all.` },
    { id: 'gate', label: 'look down the road', x: 11.6, y: GATE_Y, z: 61.6, bench: [12.4, 58.2], finder: [13.9, 62.2], at: [30, -205, 420], pitch: 0.26, line: 'The road winding down the fells and away south along the lake toward Hollin Cross.' },
    { id: 'west', label: 'look down the river', x: -58.2, y: 0, z: -20.4, bench: [-55.4, -19.1], finder: [-59.5, -20.6], at: [-190, -205, 120], pitch: 0.3, line: `The stream leaps off the edge and comes down the mountain as a river, winding south to ${R.lake}.` },
    { id: 'observatory', label: 'look out to the east', x: 57.2, y: 8, z: -33.9, bench: [54.0, -33.8], finder: [59.4, -34.0], at: [520, -150, -160], pitch: 0.08, line: 'The Grimfells running away east from the Atheneum’s knob, bare and high, and the gray sea past them.' },
    { id: 'commerce', label: 'look out to the south-west', x: -58.4, y: 3, z: 13.4, bench: [-55.2, 14.6], finder: [-59.2, 14.4], at: [-420, -205, 420], pitch: 0.18, line: `Far to the south-west, the dark edge of the Brackenwood. ${R.village} is somewhere inside it.` },
    { id: 'greenhouse', label: `look out over ${R.lake}`, x: 45.6, y: -3, z: 51.4, bench: [46.4, 54.4], finder: [47.2, 50.6], at: [150, -205, 240], pitch: 0.3, line: `${R.lake} below, and the road running down its western shore.` },
  ];
}

// ---------- the campus ----------

export function buildCampus({ clock, horse = null, theater = null, sound = null } = {}) {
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
  const g = new THREE.Group(); // the stone and furniture outside the halls, baked
  const rock = makeBatch(); // the crag's own rock and the jungle's banks, one mesh
  const garden = makeBatch({ sway: true }); // what is planted on the pads (jungle.js plants)
  const vineStrands = [];
  const lights = [];
  const sign = (o) => signpost(g, signs, colliders, o);
  const plant = (kind, x, y, z, opts = {}) => {
    const l = plantOn(garden, kind, x, y, z, { rng, ...opts });
    vineStrands.push(...l);
  };
  // a palm planted on a pad: its trunk is solid
  const padPalm = (x, z, y = 0, tall = 1) => {
    plant('palm', x, y, z, { tall });
    colliders.push({ x, z, r: 0.3, y0: y - 0.5, y1: y + 3 });
  };

  // ---------- the Hall of Computer Science and the Belvedere ----------
  const hall = buildHall({ floors, rng });
  scene.add(hall.group);
  colliders.push(...hall.colliders);
  boxes.push(...hall.boxes);
  spots.push(...hall.spots);
  vineStrands.push(...hall.vines);

  // ---------- the Scriptorium: the Hall of English ----------
  const english = buildEnglishHall({ floors, rng });
  scene.add(english.group);
  colliders.push(...english.colliders);
  boxes.push(...english.boxes);
  spots.push(...english.spots);
  vineStrands.push(...(english.vines ?? []));

  // ---------- the library, in the crag behind the falls ----------
  // (handed the campus's own live lists: the Quiet Rooms' doors keep their boxes in them as they open and shut)
  const library = buildLibrary({ floors, rng, scene, colliders, boxes, sound });
  for (const l of library.lights ?? []) if (!l.parent) library.group.add(l);
  scene.add(library.group);
  colliders.push(...library.colliders);
  boxes.push(...library.boxes);
  spots.push(...library.spots);
  if (library.vines) vineStrands.push(...library.vines);

  // ---------- Highstrand Commons: the new halls, the Great Theater, the sky dock, the bridges ----------
  // (commons.js, with its own stream of chance; the halls are raised with the peak kit)
  const commonsRooms = [];
  const commons = buildCommons({ scene, floors, colliders, boxes, spots, signs, rooms: commonsRooms, g, vines: vineStrands, plant: (kind, x, y, z, opts) => vineStrands.push(...plantOn(garden, kind, x, y, z, opts)), theater: theater ?? THEATER, clock });
  commons.bake();

  // ---------- the edges of every pad, the jungle's banks, the crag's faces, the stairs ----------
  edgeColliders(deriveEdges(false), colliders, boxes);
  const { hedges } = buildEdges(deriveEdges(true), { g, rock, openings: faceOpenings, rng });
  for (const st of STAIRS) buildStair(g, rock, st, { floors, colliders, boxes, rng });
  // the rock the camera may not pass into: the crag (round the top of the falls, which is open). A line from the eye
  // is let off a box it starts inside, so the library's hall and its Quiet Rooms (the east annex) stand in ONE box
  // (and in no other): a line from the wing back out through its open door into the hall is let off it, as one from
  // the hall is, and no seam between two boxes crosses a room of the wing to stop the eye mid-room (each keeps its
  // own rock's boxes, library.js). Over the wing's ceiling a box of its own, which a line from the hall is not let
  // off: an eye pitched down from the hall through the open door would else come to rest in the rock over the
  // passage and see through its single-sided ceiling (it starts under the rough ceiling's lowest, 3.91; the wing's
  // rooms keep the eye under 3.5)
  const QA = LIBRARY_ANNEX;
  boxes.push(
    { minX: -68, maxX: -46, minY: -8, maxY: 40, minZ: -100, maxZ: -42.3 },
    { minX: -46, maxX: QA.x1, minY: -8, maxY: 40, minZ: QA.z0, maxZ: -48.3 }, // (the hall's and the wing's)
    { minX: -46, maxX: 14, minY: -8, maxY: 40, minZ: -100, maxZ: QA.z0 },
    { minX: QA.x1, maxX: 14, minY: -8, maxY: 40, minZ: QA.z0, maxZ: -49.3 },
    { minX: QA.x0, maxX: QA.x1, minY: QA.ceil - 0.2, maxY: 40, minZ: QA.z0, maxZ: QA.z1 }, // (over the wing's ceiling)
    { minX: -46, maxX: FALLS_TOP.x0 - 0.3, minY: -8, maxY: 40, minZ: -48.3, maxZ: -44.3 },
    { minX: FALLS_TOP.x0 - 0.3, maxX: FALLS_TOP.x1 + 0.3, minY: 4.9, maxY: FALLS_TOP.y - 0.3, minZ: -48.3, maxZ: -44.3 },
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
    x0: 48, x1: 60, z0: -20, z1: 18, floors, colliders, boxes, rng,
    rails: [
      { axis: 'z', at: 60, a0: -20, a1: -2.75, side: 1 }, // (the east bridge leaves between these two: commons.js)
      { axis: 'z', at: 60, a0: 0.75, a1: 18, side: 1 },
      { axis: 'x', at: -20, a0: 48, a1: 60, side: -1 },
      { axis: 'x', at: 18, a0: 48, a1: 60, side: 1 },
    ],
  });
  {
    for (const z of [-17, -11, 0, 7, 14]) padPalm(57.4, z, 0, 1.1);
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
    vineStrands.push(...drape([60.3, -19], [60.3, -3.2], 0.9, [1, 0], { every: 0.6, len: [1.5, 5], rng, gaps: 0.45 }));
    vineStrands.push(...drape([60.3, 1.2], [60.3, 17], 0.9, [1, 0], { every: 0.6, len: [1.5, 5], rng, gaps: 0.45 }));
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
    const name = createSign({ width: 3.4, height: 0.7, frame: 0xc9a14a });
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
  const campusMap = createSign({ width: 2.8, height: 1.9, frame: 0x8a6a3a, twoSided: true });
  {
    campusMap.group.position.set(-6.2, Y + 1.85, 49.5);
    campusMap.group.rotation.y = Math.PI / 2 + 0.5;
    campusMap.write({ title: 'Highstrand Commons', lines: ['Great Theater — west of this plaza', 'Agora, Herald House — west terrace', 'Math & Physics — east of the Lawn', 'Scriptorium — west of the Lawn', 'Alembic, sky dock — east terrace', 'Atheneum — up the viaduct', 'Library — behind the falls'] }, { atOnce: true });
    signs.push(campusMap);
    for (const dz of [-1.2, 1.2]) g.add(mesh(new THREE.BoxGeometry(0.16, 2.8, 0.16), OAK_DARK, { x: -6.2, y: Y + 1.4, z: 49.5 + dz }));
    colliders.push({ x: -6.2, z: 49.5, r: 0.9, y0: Y - 1, y1: Y + 3 });
    spots.push({ id: 'campus-map', label: 'the campus map', x: -5.2, z: 49.8, y: Y, radius: 1.8 });
    for (const x of [-6.4, -3.6]) g.add(mesh(new THREE.BoxGeometry(0.16, 1.1, 0.16), OAK_DARK, { x, y: Y + 0.55, z: 55.4 }));
    g.add(mesh(new THREE.BoxGeometry(3.0, 0.12, 0.12), OAK, { x: -5, y: Y + 1.0, z: 55.4 }));
    g.add(mesh(new THREE.BoxGeometry(1.1, 0.4, 0.5), SAND_DARK, { x: -5.0, y: Y + 0.2, z: 56.3 }));
    g.add(mesh(new THREE.BoxGeometry(0.95, 0.05, 0.38), WATER, { x: -5.0, y: Y + 0.38, z: 56.3, shadow: false }));
    colliders.push({ minX: -6.6, maxX: -3.4, minZ: 55.2, maxZ: 56.7, y0: Y - 1, y1: Y + 2 });
    for (const [x, z] of [[-8.5, 47], [8.5, 47], [-11.5, 56.5], [11.5, 53.5], [-12.6, 45.4], [12.8, 45.6]]) padPalm(x, z, Y, 1.1);
    for (const [x, z] of [[-6.9, 44.2], [6.9, 44.2], [-13.6, 50.6], [13.6, 49.4]]) {
      flowerPot(g, { x, y: Y, z, r: 0.5, rng, bloom: rng() < 0.5 ? 0xe0679a : 0xf4efe2 });
      colliders.push({ x, z, r: 0.55, y0: Y - 0.5, y1: Y + 2 });
    }
    lampPost(g, -7.2, 52.8, Y);
    lampPost(g, 7.2, 52.8, Y);
  }
  const tether = { x: -5.0, y: Y, z: 54.2, facing: Math.PI / 2 };
  spots.push({ id: 'horse', label: 'your horse', x: tether.x, z: tether.z + 0.3, y: Y, radius: 1.9 });

  // ---------- the grand stair, its landing, and the avenue up to the lawn ----------
  sign({
    x: 6.6, y: Y, z: 44.6, ry: 0, width: 2.6, title: 'Up the stairs',
    lines: ['The Great Lawn: Math & Physics', 'English · General Education', 'The Graduate College (Belvedere)', 'The Waterfall Trail and the Library'],
  });
  sign({
    x: 6.0, y: -3, z: 34.0, ry: 0, width: 2.5, title: 'The Landing',
    lines: ['Up: the Lawn, Math, the Scriptorium', 'West: the Agora · the Herald House', 'East: the Alembic · the sky dock', 'Down: the gate · the Great Theater'],
  });
  {
    for (const [x, z] of [[-7.2, 36.2], [7.2, 36.2]]) {
      flowerPot(g, { x, y: -3, z, r: 0.5, rng, bloom: 0xe0679a });
      colliders.push({ x, z, r: 0.55, y0: -3.5, y1: -1 });
    }
    lampPost(g, -7.4, 33.6, -3);
    // the avenue: palms either side, lamps between
    for (const z of [25.4, 19.6, 14.4]) {
      padPalm(-3.2, z, 0, 0.9);
      padPalm(3.2, z - 2.6, 0, 0.9);
    }
    lampPost(g, 3.3, 24.0);
    lampPost(g, -3.3, 17.0);
  }

  // ---------- the Great Lawn: the fountain, palms and flowering trees, benches ----------
  {
    const B = 3.6;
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
    // flowering trees round the green, and palms at its corners
    for (const a of [0.5, 1.55, 2.6, 3.65, 4.7, 5.75]) {
      const x = Math.sin(a) * 8.6;
      const z = Math.cos(a) * 8.6;
      plant('shrub', x, 0, z, { bloom: [0xd9468c, 0xf4efe2, 0xd9363e][Math.floor(a) % 3], size: 1.5, s: 1.2 });
      colliders.push({ x, z, r: 0.8, y0: -0.5, y1: 2 });
    }
    for (const [x, z] of [[-14.2, -14.2], [14.2, -14.2], [-14.2, 11.4], [14.2, 11.4]]) padPalm(x, z, 0, 1.2);
    for (const a of [0.0, 1.05, 2.1, 4.2, 5.25]) bench(g, colliders, Math.sin(a) * 5.6, Math.cos(a) * 5.6, a);
    for (let i = 0; i < 20; i++) {
      const a = (i / 20) * Math.PI * 2;
      if (Math.abs(Math.sin(a)) < 0.15 || Math.abs(Math.cos(a)) < 0.15) continue;
      const r = CAMPUS.lawn.r - 0.7;
      g.add(mesh(new THREE.IcosahedronGeometry(0.4, 0), i % 3 ? 0x8a6fb0 : 0xe0679a, { x: Math.sin(a) * r, y: 0.28, z: Math.cos(a) * r, shadow: false }));
    }
    for (const [x, z] of [[8.8, -12.6], [-8.8, 12.4], [12.6, 6.6], [-12.6, -6.6]]) lampPost(g, x, z);
    // the signs: which hall is which way
    sign({ x: 12.8, y: 0, z: 2.6, ry: -Math.PI / 2, width: 2.9, title: `${HALLS.math.name} →`, lines: hallLines(MATH) });
    sign({ x: -12.8, y: 0, z: 2.6, ry: Math.PI / 2, width: 2.7, title: `← ${HALLS.en.name}`, lines: [`${HALLS.en.sub} — up the steps`, `${GEN_ED_LINE}, downstairs`, ...hallLines('en')] });
    sign({ x: -6.6, y: 0, z: 11.4, ry: 0, width: 2.6, title: 'The Great Lawn', lines: ['East: Mathematics & Physics', 'West: the Scriptorium · Gen Ed', 'Behind the Math hall: the trail', 'South: the landing, the gate'] });
  }

  // ---------- the Scriptorium's forecourt and its west terrace ----------
  {
    for (const [x, z] of [[-23.0, -5.4], [-23.0, 3.4]]) {
      flowerPot(g, { x, y: 3, z, r: 0.5, rng, bloom: 0xf4efe2 });
      colliders.push({ x, z, r: 0.55, y0: 2.5, y1: 5 });
    }
    lampPost(g, -22.8, -7.6, 3);
    lampPost(g, -22.8, 5.6, 3);
    for (const [x, z] of [[-22.9, -17.1], [-22.9, 15.1], [-51.1, -17.1], [-51.1, 15.1]]) padPalm(x, z, 3, 1.1);
    for (const [x, z] of [[-37, -17.3], [-37, 15.3]]) flowerBed(g, garden, colliders, { x, z, w: 6, d: 0.8, y: 3, rng });
    cypress(g, -54.6, 4.4, rng, 3);
    colliders.push({ x: -54.6, z: 4.4, r: 0.7, y0: 2.5, y1: 9 });
  }

  // ---------- the new terraces of the Commons (their halls: commons.js, below) ----------
  {
    for (const [x, z] of [[-24, 19.4], [-10.2, 25.8], [-59.2, 46.8]]) padPalm(x, z, -3);
    for (const [x, z] of [[15.4, 41.8], [15.8, 30.0]]) padPalm(x, z, -3);
    sign({ x: 42.8, y: 0, z: -19.0, ry: -Math.PI / 2, width: 2.1, title: 'The Atheneum', lines: ['Up the viaduct', 'History · Philosophy · Religion'] });
  }

  // ---------- round the Hall ----------
  for (const [x, z] of [[20.5, 16.2], [46.6, 16.4]]) {
    flowerPot(g, { x, y: 0, z, r: 0.5, rng, bloom: rng() < 0.5 ? 0xe0679a : 0xf4efe2 });
    colliders.push({ x, z, r: 0.55, y0: -0.5, y1: 2 });
  }
  for (const z of [-5.4, 3.4]) padPalm(20.6, z, 0, 1.15);
  sign({ x: 20.0, y: 0, z: -10.6, ry: -Math.PI / 2, width: 2.3, title: 'The Waterfall Trail', lines: ['Round the north side of the Hall', 'To the pond and the Library'] });
  sign({ x: 29.2, y: 0, z: 24.6, ry: -Math.PI / 2, width: 2.6, title: 'The Belvedere', lines: ['The Graduate College: the Round Room', 'Over the bridge from the Math hall,', 'or up the steps from the sky dock'] });
  // round the Belvedere's foot
  for (const [x, z] of [[33.0, 39.6], [33.4, 27.6]]) {
    flowerPot(g, { x, y: 0, z, r: 0.5, rng, bloom: rng() < 0.5 ? 0xe0679a : 0xf4efe2 });
    colliders.push({ x, z, r: 0.55, y0: -0.5, y1: 2 });
  }
  // inside the Hall, at the foot of its grand stair: what is upstairs
  sign({ x: 29.8, y: HALL.floor0, z: -4.4, ry: -Math.PI / 2, width: 2.1, title: 'Upstairs', lines: [...hallLines(MATH, { only: 1 }), 'Ground floor: ' + roomsOf(MATH).filter((r) => !r.floor).map((r) => r.name.replace(/^the /, '')).join(' and ')] });
  // the Observatory's stair on its arches: ivy from its rails
  for (const x of [36.6, 41.4]) vineStrands.push(...drape([x, -32], [x, -21], 4.2, [x < 39 ? -1 : 1, 0], { every: 0.5, len: [1.5, 5.5], rng, gaps: 0.3 }));

  // ---------- the Waterfall Trail ----------
  const trail = buildTrail({ colliders, rng });
  scene.add(trail.mesh);
  const paces = Math.round(trail.length / 10) * 10;
  sign({ x: 29.4, y: 0, z: -19.55, ry: 0, width: 2.6, title: 'The Waterfall Trail', lines: ['To the pond, the falls and the Library', `About ${paces} paces through the jungle`, 'Uphill at first. Stay on the path.'] });
  sign({ x: FORK.x0 + 0.9, y: FORK.y, z: -47.25, ry: Math.PI / 2, width: 1.5, title: 'The Fork', lines: ['Up the steps: the top of the falls', 'Down: the pond and the Library'] });
  {
    // the trailhead: a pair of carved posts, a lantern on each
    for (const x of [30.7, 33.3]) {
      g.add(mesh(new THREE.BoxGeometry(0.3, 1.9, 0.3), OAK_DARK, { x, y: 0.95, z: -20.25 }));
      lantern(g, { x, y: 2.1, z: -20.25, chain: 0 });
      colliders.push({ x, z: -20.25, r: 0.25, y0: -0.5, y1: 2.5 });
    }
  }

  // ---------- the glade: the beach, benches looking at the falls ----------
  {
    for (const [x, z, t] of [[-7.2, -23.2, 1.2], [-8.0, -35.0, 1.0], [-25.2, -21.8, 1.1], [-31.6, -33.6, 1.3]]) padPalm(x, z, 0, t);
    for (const [x, z] of [[-14.8, -43.0], [-26.6, -43.0], [-31.8, -38.8]]) {
      plant('treefern', x, 0, z, { s: 1.1 });
      colliders.push({ x, z, r: 0.25, y0: -0.5, y1: 3 });
    }
    for (const [x, z, ry] of [[-18.4, -21.7, 0], [-24.2, -21.9, -0.3], [-7.0, -34.6, -2.1]]) bench(g, colliders, x, z, ry);
    // stepping stones of the beach, a towel's worth of flat rocks to sun on
    for (const [x, z, r] of [[-9.4, -27.6, 0.9], [-12.4, -22.0, 0.7], [-27.6, -22.4, 0.8]]) {
      g.add(mesh(new THREE.CylinderGeometry(r, r * 1.1, 0.22, 7), stoneTone(rng, 0xb8a585, 0.06), { x, y: 0.06, z, ry: rng() * 3 }));
    }
    lampPost(g, -8.0, -42.4);
    lampPost(g, -21.4, -21.6);
    // the meadow along the stream
    for (const [x, z] of [[-52.4, -19.6], [-38.4, -19.6], [-44.0, -30.6]]) {
      plant('shrub', x, 0, z, { bloom: rng() < 0.5 ? 0xf4efe2 : 0xd9468c, size: 1.2 });
      colliders.push({ x, z, r: 0.7, y0: -0.5, y1: 2 });
    }
    for (const [x, z] of [[-56.6, -30.6], [-35.4, -30.8]]) padPalm(x, z, 0, 1.2);
    lampPost(g, -45.2, -20.4);
  }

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

  // ---------- the jungle ----------
  const jungle = buildJungle({ hedges, views: viewpoints(), rng: makeRng(4242) });
  for (const m of jungle.meshes) scene.add(m);
  colliders.push(...jungle.colliders); // the hedge under the Scriptorium's north wall
  vineStrands.push(...jungle.strands);

  // ---------- baked ----------
  for (const l of lights) g.add(l);
  bakeDeep(g, { smallBelow: 0.3 });
  scene.add(g);
  const rockMesh = rock.build(new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true }), { cast: true, receive: true });
  rockMesh.name = 'crag-rock';
  scene.add(rockMesh);
  if (garden.count) {
    const gm = garden.build(withWind(new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true, side: THREE.DoubleSide }), 0.09), { cast: true, receive: true });
    gm.name = 'gardens';
    scene.add(gm);
  }
  for (const s of signs) scene.add(s.group);
  const vines = buildVines(vineStrands, { seed: 11 });
  scene.add(vines);

  // ---------- the people ----------
  const C = CAMPUS.counselor;
  const counselor = createScholar({ scene, kind: 'counselor', x: C.x, y: C.y, z: C.z, facing: Math.atan2(CAMPUS.spawn.x - C.x, CAMPUS.spawn.z - C.z), seed: 3 });
  colliders.push({ x: C.x, z: C.z, r: 0.38, y0: C.y - 0.5, y1: C.y + 2 });
  spots.push({ id: 'counselor', kind: 'person', label: 'the counselor', x: C.x, z: C.z, y: C.y, radius: 2.2 });
  // the professors, each at the front of their own classroom: the Scriptorium's four as they always were
  // (scholars.js), everyone else's raised as the peak kit raises them (peaks/people.js, the Commons' colours)
  for (const c of Object.values(english.classrooms)) c.hall ??= 'en';
  const classrooms = { ...hall.classrooms, ...english.classrooms, ...commons.classrooms };
  const teachers = { ...commons.teachers };
  Object.values(english.classrooms).forEach((c, i) => {
    const t = c.teacher;
    teachers[c.id] = createScholar({ scene, kind: c.id, x: t.x, y: t.y, z: t.z, facing: t.facing, seed: 14 + i });
  });
  for (const c of Object.values(hall.classrooms)) {
    const t = c.teacher;
    teachers[c.id] = commons.person({ id: c.id, role: 'professor', woman: CAT.ROOMS?.[c.id]?.teacher?.woman ?? null, x: t.x, y: t.y, z: t.z, facing: t.facing, hall: c.hall, room: c.id, notice: 11, staff: true });
    // the room's own people (the catalogue's), each at the station it names
    (c.people ?? []).forEach((who, n) => {
      const st = c.stations[Math.min(who.at ?? 0, c.stations.length - 1)];
      const k = st.keeper ?? st;
      const face = commons.person({ id: `${who.role ?? 'assistant'}:${c.id}:${n}`, role: who.role ?? 'assistant', woman: who.woman ?? null, chore: who.chore ?? (st.index ? 'tend' : 'setdown'), x: k.x, y: c.y, z: k.z, facing: k.facing ?? Math.atan2(st.x - k.x, st.z - k.z), hall: c.hall, room: c.id });
      colliders.push({ x: k.x, z: k.z, r: 0.3, y0: c.y - 0.2, y1: c.y + 1.7 });
      if (who.lines?.length) spots.push({ id: `person:${c.id}:${n}`, kind: 'person', room: c.id, label: who.title ?? who.name ?? 'someone', name: who.name ?? null, title: who.title ?? null, lines: [...who.lines], x: k.x, y: c.y, z: k.z, radius: 1.6, person: face });
    });
  }
  for (const c of [...Object.values(hall.classrooms), ...Object.values(english.classrooms)]) {
    const t = c.teacher;
    spots.push({ id: `teacher:${c.id}`, kind: 'teacher', room: c.id, label: c.seminar ? 'the dean' : 'the professor', x: t.x - (c.seminar ? 0.4 : 0.6), z: t.z + (c.seminar ? 0.4 : 0), y: t.y, radius: 1.8 });
  }

  // the one room light, moved to the classroom he is in (as the peak kit does): the classrooms' own lamps are not lights
  for (const c of Object.values(english.classrooms)) c.light?.parent?.remove(c.light);
  const roomLight = new THREE.PointLight(0xffdcae, 0, 20, 1.0);
  roomLight.name = 'room-light';
  scene.add(roomLight);
  // (and the library's Quiet Rooms — the passage, the two study rooms, the tutors' room — which are not classrooms)
  const classroomList = [...Object.values(classrooms), ...(library.studyRooms ?? []), library.tutorsRoom, library.passage].filter((c) => c?.box);
  const lampOf = (c) => c.lamp ?? { x: (c.box.minX + c.box.maxX) / 2, y: c.box.minY + 3.0, z: (c.box.minZ + c.box.maxZ) / 2 };
  const classroomAt = (p) => classroomList.find((c) => p.x > c.box.minX && p.x < c.box.maxX && p.z > c.box.minZ && p.z < c.box.maxZ && p.y + 1 > c.box.minY && p.y + 1 < c.box.maxY) ?? null;
  let litRoom = null;
  // between two rooms of the library's Quiet Rooms (a door or an archway apart, a few paces) the lamp glides to the
  // room he has gone into, as he goes: set there at once, the light on the floor about him would jump
  const wingRooms = new Set([...(library.studyRooms ?? []), library.tutorsRoom, library.passage].filter(Boolean));
  const lampTo = new THREE.Vector3();
  let gliding = false;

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
  const mid = trail.line[Math.floor(trail.line.length / 2)];
  const places = {
    gate: P(0, Y, 52.2, Math.PI),
    counselor: P(0.6, Y, 49.8, Math.PI),
    landing: P(0, -3, 35, Math.PI),
    lawn: P(0, 0, 9, Math.PI),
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
    scriptorium: P(-24, 3, -1, -Math.PI / 2),
    trailhead: P(32, 0, -21, Math.PI),
    'trail-mid': P(mid.x, campusLand(mid.x, mid.z), mid.z, Math.PI / 2),
    fork: P(4.4, FORK.y, -45.4, -Math.PI / 2),
    'falls-top': P(-19.5, FALLS_TOP.y, -44.6, 0),
    pond: P(-13.5, 0, -22.2, Math.PI),
    beach: P(-11.6, 0, -24.6, -Math.PI * 0.75),
    falls: P(-20, WATER_Y, -39.4, Math.PI, { water: true }),
    ledge: P(-27.5, 0, -43.3, Math.PI / 2),
    grotto: P(-20, 0.05, -47.2, 0),
    door: P(-11, 0, -42.6, Math.PI),
    tunnel: P(-11, 0.05, -45.5, Math.PI),
    stream: P(-44, 0, -22.4, Math.PI),
    'west-fall': P(-57.6, 0, -20.6, -Math.PI / 2),
    // the Commons' terraces and halls (and, from commons.js: dock, blimp, gate:west, gate:east, glasshouse, hall:<id>)
    west: P(-10.4, -3, 33, -Math.PI / 2),
    agora: P(-32.25, -3, 38.2, Math.PI),
    herald: P(-46.2, -3, 26, -Math.PI / 2),
    'herald-stair': P(-53, -3, 46.6, 0),
    greenhouse: P(15.4, -3, 35, Math.PI / 2),
    alembic: P(15.6, -3, 38.5, Math.PI / 2),
    'south-terrace': P(30, -3, 59, 0),
    observatory: P(39, 8, -33.8, Math.PI),
    atheneum: P(50.5, 8, -33.8, Math.PI),
    'observatory-stair': P(39, 0, -19, Math.PI),
    seminar: P(40.5, HALL.floor1, 29.4, 0),
  };
  // the library's (library, and the Quiet Rooms': quiet, study-1, study-2, tutors) — a name the campus has keeps its own
  for (const [k, p] of Object.entries(library.places ?? {})) places[k] ??= p;
  // the Commons' own (dock, blimp, gate:west, gate:east, glasshouse, hall:<id>, and the Great Theater's): a name the
  // campus already has keeps the campus's meaning, and the theater's is kept beside it as theater-<name> (its
  // inner `landing` is the theater's landing, not the grand stair's)
  for (const [k, p] of Object.entries(commons.places)) places[k in places ? `theater-${k}` : k] = p;
  places.theater ??= P(-12, GATE_Y, 52, -Math.PI / 2); // before the theater's doors (the theater names its own when it is built)

  // ---------- what the game asks of a place ----------
  const sight = boxSight(boxes);
  const rooms = [...hall.rooms, ...(english.rooms ?? []), ...(library.rooms ?? []), ...crag.rooms, ...commonsRooms];
  const roomAt = (x, y, z) => rooms.find((r) => x > r.minX && x < r.maxX && z > r.minZ && z < r.maxZ && y >= r.minY && y < r.maxY) ?? null;

  let t = 0;
  function update(dt, playerPos, camera) {
    t += dt;
    windTime.value += dt;
    sky.update(dt, playerPos, camera);
    hall.update(dt);
    english.update(dt, playerPos); // (its furnishing is left undrawn while he is far off)
    library.update(dt, playerPos);
    water.update(dt, playerPos);
    commons.update(dt, playerPos);
    if (steed?.group.visible) steed.update(dt);
    // the light of the classroom he is in
    const c = classroomAt(playerPos);
    if (c && c !== litRoom) {
      const l = lampOf(c);
      lampTo.set(l.x, l.y, l.z);
      gliding = wingRooms.has(c) && wingRooms.has(litRoom) && roomLight.intensity > 0.5;
      if (!gliding) roomLight.position.copy(lampTo);
    }
    if (gliding) {
      roomLight.position.lerp(lampTo, 1 - Math.exp(-dt * 4));
      if (roomLight.position.distanceTo(lampTo) < 0.01) gliding = false;
    }
    if (c) litRoom = c;
    roomLight.intensity += ((c ? 14 : 0) - roomLight.intensity) * Math.min(1, dt * 6);
    // a sign's board is drawn only from near enough to read it
    // (a sign's painted words only near — a canvas each; a signpost's board is baked with the scenery and stays)
    for (const s of signs) s.group.visible = Math.hypot(s.group.position.x - playerPos.x, s.group.position.z - playerPos.z) < 40;
  }

  // the walkable land: the summit's round, and the decks out over the drop (the dock, the bridges)
  const bound = campusBound([...commons.rects, { minX: 30, maxX: 61, minZ: -51, maxZ: -33 }]); // (the knob's east end is past the round)

  return {
    id: 'campus',
    scene,
    sky,
    peak: 'commons',
    name: CAT.CAMPUSES?.commons?.name ?? 'Highstrand Commons',
    spawn: CAMPUS.spawn,
    arrivals: { gate: { ...CAMPUS.spawn }, ...commons.arrivals },
    bound,
    groundAt: floors.groundAt,
    floors,
    colliders,
    spots,
    rooms: roomAt,
    sight,
    hall,
    english,
    classrooms,
    teachers,
    counselor,
    campusMap,
    halls: {
      [MATH]: { door: { x: 20.5, y: 0, z: -1 }, name: CAT.HALLS?.[MATH]?.name ?? HALLS.math.name },
      en: { door: { x: -24, y: 3, z: -1 }, name: HALLS.en.name },
      grad: { door: { x: 32, y: 0, z: 32 }, name: CAT.HALLS?.grad?.name ?? HALLS.grad.name },
      ...commons.halls,
    },
    people: commons.allPeople.filter((e) => !e.staff).map((e) => e.face),
    dock: commons.dock,
    bridges: commons.bridges.map(({ to, gate, radius }) => ({ to, gate, radius })),
    theater: commons.theater,
    dispose() {
      commons.dispose();
      roomLight.dispose?.();
    },
    trail: trail.line,
    trailBranch: trail.branch,
    setHorse,
    update,
    waterAt,
    splash: water.splash,
    ripple: water.ripple,
    inFalls: water.inFalls,
    places,
    library,
    stats: { groundTriangles: ground.triangles, trailLength: trail.length, jungle: jungle.stats, trailPoints: TRAIL.up.length + TRAIL.down.length },
  };
}

export { HALL };

// The edge of the walkable land: the summit's round (BOUND), and beyond it only the decks out over the drop.
// player.js asks clamp(p): null while he is within, else the nearest point within and the outward normal.
function campusBound(rects) {
  const R = BOUND;
  const inRect = (r, p) => p.x >= r.minX && p.x <= r.maxX && p.z >= r.minZ && p.z <= r.maxZ;
  return {
    ...R,
    rects: rects.map((r) => ({ ...r })),
    clamp(p) {
      const dx = p.x - R.x;
      const dz = p.z - R.z;
      const d = Math.hypot(dx, dz);
      if (d <= R.r || rects.some((r) => inRect(r, p))) return null;
      // the nearest point of the round, or of a deck
      let best = { x: R.x + (dx / d) * R.r, z: R.z + (dz / d) * R.r, nx: dx / d, nz: dz / d };
      let bestD = d - R.r;
      for (const r of rects) {
        const x = Math.min(r.maxX, Math.max(r.minX, p.x));
        const z = Math.min(r.maxZ, Math.max(r.minZ, p.z));
        const e = Math.hypot(p.x - x, p.z - z);
        if (e < bestD) {
          bestD = e;
          best = { x, z, nx: (p.x - x) / (e || 1), nz: (p.z - z) / (e || 1) };
        }
      }
      return best;
    },
  };
}
