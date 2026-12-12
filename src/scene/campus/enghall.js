import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { mesh, hull, bake, bakeDeep, makeRng, tone, soup, tintFaces, setSway, roughen, makeBatch } from '../meshUtils.js';
import { withWind } from '../wind.js';
import {
  wall, windowDressing, course, stairs, balustrade, desk, bookcase, flowerPot,
  SAND, SAND_LIGHT, SAND_DARK, SAND_DEEP, PAVING, PAVING_DARK, TERRACOTTA, COPPER, COPPER_DARK, OPENING, OAK, OAK_DARK, BRASS, CLOTH_TEAL, CLOTH_GOLD, stoneTone,
} from './stone.js';
import { drape } from './vines.js';
import { createBoard } from '../../school/board.js';
import { createSign } from './signs.js';
import { ROOMS, CLASSES } from '../../school/catalogue.js';

// The Scriptorium: Highstrand University's Hall of English, on its own terrace
// west of the Great Lawn, its front to the lawn (east). A writing house more
// than a castle: tall arched windows for the light a scribe wants, steep
// verdigris-copper roofs over three gables, a rose window of coloured glass
// over the door, a slender bell tower at its back corner — and at its heart a
// cloister garden open to the sky, where a great banyan grows up through the
// middle of the building and lets its roots down among the ferns.
//
// Inside, the door opens into a low vestibule under the landing; beyond it the
// hall rises the full two storeys, lit from the garden through an arcade. The
// two classrooms downstairs open off the vestibule, left and right; a stair
// climbs the north side of the hall to the landing over the door, where the two
// classrooms upstairs open off it the same way. A sign by the door and another
// at the foot of the stair say which class is where, and each room's name is
// over its door.
//
//   x west → east (the door), z south → north; ground outside 3.0, the floors 3.3 and 7.3
//   the Quill Room   (marsh)   downstairs, south · Professor Elena Marsh · ENG 101, 103
//   the Hearth Room  (abara)   downstairs, north · Professor Desmond Abara · ENG 102, 104 — a fire in its hearth
//   the Rose Room    (vale)    upstairs, south   · Professor Iris Vale · ENG 201–203 — roses on trellises
//   the Bell Room    (thorne)  upstairs, north   · Professor Julian Thorne · ENG 301–303 — the bell ropes hang in its tower bay
//
// Each classroom is the Hall of Computer Science's shape (cshall.js): three rows
// of two desks facing a slate board on the east wall (stone.js desk(): a student
// looks along +x), the professor beside the board, a lectern, a lamp — and its
// own scriptorium touches at the back of the room.
//
//   buildEnglishHall({ floors }) → {
//     group        the stone and the furniture, baked; the boards, the glow, the garden's tree (add it to the scene)
//     colliders    walls and furniture, each with the heights it stands between (floors.js)
//     boxes        what the camera may not see through (boxSight)
//     rooms        the camera's rooms: [{ id, minX, maxX, minZ, maxZ, minY, maxY, ceilY, dist }]
//     spots        what E is offered here: a desk each seat ('desk:<room>:<i>', as cshall.js's)
//     classrooms   { [room id]: { id, name, floor, y, z0, z1, mid, board, seats, teacher, light } } — as cshall.js's
//     vines        ivy strands for buildVines() (vines.js): the campus folds them into its one vine mesh
//     lights       the four classrooms' lamps (PointLights), already in the group
//     places       a few named spots to stand (the test world's `at`)
//     update(dt, playerPos?)   the boards' chalk, the hearth's flicker; given where the player is, the
//                  furnishing within (desks, books, chairs) is not drawn while he is more than 30 off
//   }
// `floors` (floors.js) is given the hall's floors, its stair, its landing and the
// step up at the door. The land under the footprint should stand at 3.0 (the floor
// is 3.3). The hall keeps a stream of chance of its own: it looks the same however
// the campus was built before it (an `rng` passed in is not used).
//
// Everything stands inside the footprint (SCRIPTORIUM) but the step at the door,
// the eaves, sills and courses a hand's breadth proud of the walls, and the ivy.

export const SCRIPTORIUM = { x0: -48, x1: -26, z0: -14, z1: 12, ground: 3.0, floor0: 3.3, floor1: 7.3, door: { x: -26, z0: -2.5, z1: 0.5 } };

const S = SCRIPTORIUM;
const T = 0.6; // the outer walls
const PART = 0.4; // the partitions between the wings and the middle
const FOOT = S.ground - 0.3; // the walls' feet, a little under the land
const CEIL0 = S.floor0 + 3.7; // 7.0: the ground floor's ceiling (the upstairs floor's underside)
const CEIL1 = S.floor1 + 3.7; // 11.0
const EAVES = CEIL1 + 0.4; // 11.4: the walls' top, where the roofs sit
const IX0 = S.x0 + T; // the outer walls' inside faces
const IX1 = S.x1 - T;
const IZ0 = S.z0 + T;
const IZ1 = S.z1 - T;
const SOUTH = -5.2; // the partitions' middles: the wings either side of the hall and the garden
const NORTH = 3.2;
const HZ0 = SOUTH + PART / 2; // -5.0: the middle's south face
const HZ1 = NORTH - PART / 2; // 3.0
const ARCADE = -38.4; // the arcade between the hall and the cloister garden
const ARC_T = 0.5;
const HX0 = ARCADE + ARC_T / 2; // -38.15: the hall's west face
const GX1 = ARCADE - ARC_T / 2; // -38.65: the garden's east face
const LANDING = -29.6; // the landing's edge over the vestibule: the stair's head
const STAIR = { x0: -36.6, x1: LANDING, z0: 0.8, z1: HZ1 }; // up the north side of the hall, rising east
const DOOR_TOP = S.floor0 + 3.4; // 6.7: the great door's crown
const ROSE = { y: S.floor1 + 2.0, r: 1.35 }; // the rose window, over the door
const ROOM_DOOR = { a0: -29.3, a1: -27.3 }; // each classroom's door: off the vestibule downstairs, the landing upstairs
const TOWER = { x0: S.x0, x1: -44, z0: 8, z1: S.z1, t: 0.5, top: 20.4, bell: 16.1 }; // the bell tower, at the back (north-west) corner
const ROWS = [-31.0, -33.6, -36.2]; // the desks' rows, front (nearest the board) to back
const SIDE_WIN = [-44.6, -40.2, -35.8, -31.4]; // the tall windows along the long walls
const GARTH_WIN = [-46.0, -40.6]; // the rooms' windows onto the garden
const FURNISH_SEEN = 30; // past this from the footprint, the furnishing within is not drawn (update)
const PITCH = 0.785; // the wings' roofs (45°); the middle's is steeper
const PITCH_MID = 0.91;

const ROOM_AT = {
  marsh: { floor: 0, side: 'south', name: 'the Quill Room', teacher: 'Professor Elena Marsh' },
  abara: { floor: 0, side: 'north', name: 'the Hearth Room', teacher: 'Professor Desmond Abara' },
  vale: { floor: 1, side: 'south', name: 'the Rose Room', teacher: 'Professor Iris Vale' },
  thorne: { floor: 1, side: 'north', name: 'the Bell Room', teacher: 'Professor Julian Thorne' },
};

// The ten English classes, as the catalogue has them (school/catalogue.js) —
// with these as the fallback for any it does not have yet.
const ENGLISH = [
  { id: 'eng101', code: 'ENG 101', title: 'Writing Clearly', level: 'basic', room: 'marsh' },
  { id: 'eng102', code: 'ENG 102', title: 'The Essay', level: 'basic', room: 'abara' },
  { id: 'eng103', code: 'ENG 103', title: 'Reading Closely', level: 'basic', room: 'marsh' },
  { id: 'eng104', code: 'ENG 104', title: 'Grammar That Matters', level: 'basic', room: 'abara' },
  { id: 'eng201', code: 'ENG 201', title: 'Research & Argument', level: 'intermediate', room: 'vale' },
  { id: 'eng202', code: 'ENG 202', title: 'Writing for Work', level: 'intermediate', room: 'vale' },
  { id: 'eng203', code: 'ENG 203', title: 'Creative Writing', level: 'intermediate', room: 'vale' },
  { id: 'eng301', code: 'ENG 301', title: 'Rhetoric & Persuasion', level: 'advanced', room: 'thorne' },
  { id: 'eng302', code: 'ENG 302', title: 'Great Works', level: 'advanced', room: 'thorne' },
  { id: 'eng303', code: 'ENG 303', title: 'Capstone: Your Portfolio', level: 'advanced', room: 'thorne' },
];
export function englishClasses() {
  return ENGLISH.map((c) => ({ ...c, ...(CLASSES.find((k) => k.id === c.id) ?? {}) }));
}
const roomName = (id) => ROOMS[id]?.name ?? ROOM_AT[id].name;
const teacherName = (id) => ROOMS[id]?.teacher?.name ?? ROOM_AT[id].teacher;
// a room's classes as a sign says them: "ENG 101, 103" — or "ENG 201–203" when they run on
function codesOf(id) {
  const nums = englishClasses().filter((c) => c.room === id).map((c) => Number(String(c.code).replace(/\D/g, ''))).sort((a, b) => a - b);
  if (!nums.length) return 'ENG';
  const run = nums.length > 2 && nums.every((n, i) => !i || n === nums[i - 1] + 1);
  return run ? `ENG ${nums[0]}–${nums[nums.length - 1]}` : `ENG ${nums.join(', ')}`;
}

const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
const PLASTER = 0xe8dcc0;
const PAPER = 0xf1ead8;
const INK = 0x24222e;
const BRONZE = 0x9a6a32;
const GRASS = 0x6c9846;
const SOIL = 0x5c412b;
const WINE = 0x7a2f3a;
const ROSE_PINK = 0xd9668a;
const M4 = (x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), new THREE.Vector3(1, 1, 1));

export function buildEnglishHall({ floors } = {}) {
  const rng = makeRng(4417);
  const g = new THREE.Group();
  g.name = 'scriptorium';
  const f = new THREE.Group(); // the furnishing within: it takes the sun's shadow but throws none (baked apart)
  f.name = 'scriptorium-furnishing';
  const glowG = new THREE.Group(); // what shines of itself: lamp-glass, flames, the rose window's glass (unlit, one mesh)
  const colliders = [];
  const boxes = [];
  const vines = [];
  const lights = [];
  const spots = [];
  const solid = (minX, maxX, minZ, maxZ, y0, y1) => colliders.push({ minX, maxX, minZ, maxZ, y0, y1 });
  const ring = (x, z, r, y0, y1) => colliders.push({ x, z, r, y0, y1 });
  const F0 = S.floor0;
  const F1 = S.floor1;
  // a Group placed and turned, for pieces built in their own frame (+z its front; facing as player.facing reads it)
  const placed = (x, y, z, facing = 0, parent = g) => {
    const p = new THREE.Group();
    p.position.set(x, y, z);
    p.rotation.y = facing;
    parent.add(p);
    return p;
  };
  // a wall's pieces are its colliders too: each stands only as high as it is (floors.js reaches())
  const raise = (opts, solidToo = true) => {
    const laid = wall(g, { rng, y0: FOOT, t: T, ...opts });
    boxes.push(...laid);
    if (solidToo) for (const b of laid) colliders.push({ minX: b.minX, maxX: b.maxX, minZ: b.minZ, maxZ: b.maxZ, y0: b.minY, y1: b.maxY });
    return laid;
  };
  const win = (a, w, b0, b1, arch = true) => ({ a0: a - w / 2, a1: a + w / 2, b0, b1, arch });
  const W0 = { b0: F0 + 1.0, b1: F0 + 3.2 }; // the windows' sill and crown, downstairs…
  const W1 = { b0: F1 + 0.9, b1: F1 + 3.3 }; // …and upstairs

  // ---------- the floors ----------
  floors.slab({ minX: S.x0, maxX: S.x1, minZ: S.z0, maxZ: S.z1, y: F0 });
  floors.slab({ minX: S.x0, maxX: S.x1, minZ: S.z0, maxZ: HZ0, y: F1 }); // the south wing upstairs
  floors.slab({ minX: S.x0, maxX: S.x1, minZ: HZ1, maxZ: S.z1, y: F1 }); // the north wing upstairs
  floors.slab({ minX: LANDING, maxX: S.x1, minZ: HZ0, maxZ: HZ1, y: F1 }); // the landing, over the vestibule
  floors.ramp({ minX: STAIR.x0, maxX: STAIR.x1, minZ: STAIR.z0, maxZ: STAIR.z1, axis: 'x', y0: F0, y1: F1, steps: 16 });
  floors.ramp({ minX: S.x1, maxX: S.x1 + 1.3, minZ: S.door.z0 - 0.4, maxZ: S.door.z1 + 0.4, axis: 'x', y0: F0, y1: S.ground, steps: 2 }); // the step up at the door

  // ---------- the ground floor: sandstone flags, light and dark on the diagonal ----------
  {
    const TILE = 1.3;
    const flags = (x0, x1, z0, z1) => {
      for (let x = x0; x < x1 - 0.01; x += TILE) {
        for (let z = z0; z < z1 - 0.01; z += TILE) {
          const w = Math.min(TILE, x1 - x);
          const d = Math.min(TILE, z1 - z);
          const dark = (Math.round((x - S.x0) / TILE) + Math.round((z - S.z0) / TILE)) % 2 === 0;
          g.add(mesh(box(w - 0.03, 0.3, d - 0.03), stoneTone(rng, dark ? PAVING_DARK : PAVING, 0.025), { x: x + w / 2, y: F0 - 0.15, z: z + d / 2 }));
        }
      }
    };
    flags(IX0, IX1, IZ0, SOUTH); // the south wing
    flags(IX0, IX1, NORTH, IZ1); // the north wing
    flags(GX1, IX1, SOUTH, NORTH); // the hall, under the arcade too
    // the door's threshold, a step's worth of stone across the doorway
    g.add(mesh(box(T + 0.1, 0.32, S.door.z1 - S.door.z0), SAND_LIGHT, { x: S.x1 - T / 2, y: F0 - 0.16, z: (S.door.z0 + S.door.z1) / 2 }));
    // an inlay in the hall's floor: an open book on a rose of stone, the hall's sign
    const cx = -32.8;
    const cz = -1.0;
    g.add(mesh(new THREE.CylinderGeometry(1.5, 1.5, 0.02, 20), SAND_LIGHT, { x: cx, y: F0 + 0.01, z: cz, shadow: false }));
    g.add(mesh(new THREE.CylinderGeometry(1.2, 1.2, 0.025, 20), WINE, { x: cx, y: F0 + 0.015, z: cz, shadow: false }));
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      g.add(mesh(box(0.14, 0.03, 0.3), CLOTH_GOLD, { x: cx + Math.sin(a) * 1.35, y: F0 + 0.02, z: cz + Math.cos(a) * 1.35, ry: a, shadow: false }));
    }
    for (const s of [-1, 1]) g.add(mesh(box(0.75, 0.03, 0.95), PAPER, { x: cx + s * 0.39, y: F0 + 0.03, z: cz, rz: s * -0.04, shadow: false })); // the pages
    g.add(mesh(box(0.06, 0.035, 0.98), CLOTH_GOLD, { x: cx, y: F0 + 0.035, z: cz, shadow: false })); // the spine
    g.add(mesh(box(0.05, 0.04, 1.25), INK, { x: cx + 0.35, y: F0 + 0.04, z: cz + 0.1, ry: 0.6, shadow: false })); // a quill laid across
  }

  // ---------- upstairs: oak boards on a stone slab (the ceiling below), beams under it ----------
  const upstairs = (minX, maxX, minZ, maxZ) => {
    g.add(mesh(box(maxX - minX, 0.26, maxZ - minZ), PLASTER, { x: (minX + maxX) / 2, y: CEIL0 + 0.13, z: (minZ + maxZ) / 2 }));
    const n = Math.max(1, Math.round((maxX - minX) / 0.42));
    for (let i = 0; i < n; i++) {
      const x0 = minX + ((maxX - minX) * i) / n;
      g.add(mesh(box((maxX - minX) / n - 0.02, 0.04, maxZ - minZ), stoneTone(rng, i % 3 ? OAK : tone(OAK, 1.08), 0.04), { x: x0 + (maxX - minX) / n / 2, y: F1 - 0.02, z: (minZ + maxZ) / 2 }));
    }
    for (let z = minZ + 1.3; z < maxZ - 0.4; z += 2.4) g.add(mesh(box(maxX - minX, 0.3, 0.28), OAK_DARK, { x: (minX + maxX) / 2, y: CEIL0 - 0.15, z }));
    boxes.push({ minX, maxX, minY: CEIL0 - 0.1, maxY: F1, minZ, maxZ });
  };
  upstairs(IX0, IX1, IZ0, SOUTH - PART / 2);
  upstairs(IX0, IX1, NORTH + PART / 2, IZ1);
  upstairs(LANDING, IX1, HZ0, HZ1);
  // the ceilings under the roofs, with their beams: over the wings and over the hall
  for (const [x0, x1, z0, z1] of [[S.x0, S.x1, S.z0, SOUTH + 0.2], [S.x0, S.x1, NORTH - 0.2, S.z1], [GX1, S.x1, SOUTH, NORTH]]) {
    g.add(mesh(box(x1 - x0, 0.4, z1 - z0), PLASTER, { x: (x0 + x1) / 2, y: CEIL1 + 0.2, z: (z0 + z1) / 2 }));
    boxes.push({ minX: x0, maxX: x1, minY: CEIL1, maxY: EAVES, minZ: z0, maxZ: z1 });
    for (let x = x0 + 1.5; x < x1 - 0.8; x += 2.6) g.add(mesh(box(0.26, 0.3, z1 - z0 - 1.2), OAK_DARK, { x, y: CEIL1 - 0.15, z: (z0 + z1) / 2 }));
  }

  // ---------- the outer walls ----------
  // the front (east): the great door, the rose window over it, a lancet either side of each board
  const LANCETS = [-12.6, -6.3, 4.3, 10.6];
  raise({
    axis: 'z', at: S.x1 - T / 2, from: S.z0, to: S.z1, y1: EAVES,
    openings: [
      { a0: S.door.z0, a1: S.door.z1, b0: FOOT, b1: DOOR_TOP, arch: true },
      { a0: S.door.z0, a1: S.door.z1, b0: ROSE.y - 1.45, b1: ROSE.y + 1.45 },
      ...LANCETS.flatMap((a) => [win(a, 0.7, W0.b0, W0.b1), win(a, 0.7, W1.b0, W1.b1)]),
    ],
  });
  // the south wall: four tall windows a floor
  raise({ axis: 'x', at: S.z0 + T / 2, from: S.x0, to: S.x1, y1: EAVES, openings: SIDE_WIN.flatMap((a) => [win(a, 1.3, W0.b0, W0.b1), win(a, 1.3, W1.b0, W1.b1)]) });
  // the north wall: three (the tower stands where the fourth would be)
  raise({ axis: 'x', at: S.z1 - T / 2, from: TOWER.x1, to: S.x1, y1: EAVES, openings: SIDE_WIN.slice(1).flatMap((a) => [win(a, 1.3, W0.b0, W0.b1), win(a, 1.3, W1.b0, W1.b1)]) });
  // the back (west): a window at the end of each south room, and the garden's own, looking out over the jungle
  raise({
    axis: 'z', at: S.x0 + T / 2, from: S.z0, to: TOWER.z0, y1: EAVES,
    openings: [win(-9.4, 1.3, W0.b0, W0.b1), win(-9.4, 1.3, W1.b0, W1.b1), win(-1.0, 1.4, F0 + 1.3, F0 + 3.4), win(-1.0, 1.4, F1 + 0.8, F1 + 3.2)],
  });
  for (const a of SIDE_WIN) {
    for (const at of [W0, W1]) {
      windowDressing(g, { axis: 'x', at: S.z0 + T / 2, a0: a - 0.65, a1: a + 0.65, b0: at.b0, side: -1 });
      if (a !== SIDE_WIN[0]) windowDressing(g, { axis: 'x', at: S.z1 - T / 2, a0: a - 0.65, a1: a + 0.65, b0: at.b0, side: 1 });
    }
  }
  for (const a of LANCETS) for (const at of [W0, W1]) windowDressing(g, { axis: 'z', at: S.x1 - T / 2, a0: a - 0.35, a1: a + 0.35, b0: at.b0, side: 1 });
  for (const at of [W0, W1]) windowDressing(g, { axis: 'z', at: S.x0 + T / 2, a0: -10.05, a1: -8.75, b0: at.b0, side: -1 });
  // the courses: a plinth, a string course between the floors, a cornice under the eaves
  for (const [axis, at, from, to] of [['x', S.z0, S.x0, S.x1], ['x', S.z1, S.x0, S.x1], ['z', S.x0, S.z0, S.z1], ['z', S.x1, S.z0, S.z1]]) {
    course(g, { axis, at, from: from - 0.1, to: to + 0.1, y: S.ground + 0.15, h: 0.3, t: T + 0.22, color: SAND_DARK });
    course(g, { axis, at, from: from - 0.05, to: to + 0.05, y: CEIL0 + 0.15, h: 0.22, t: T + 0.16 });
    course(g, { axis, at, from: from - 0.08, to: to + 0.08, y: EAVES - 0.12, h: 0.24, t: T + 0.26 });
  }
  // corbels under the cornice along the long walls
  for (const [z, s] of [[S.z0, -1], [S.z1, 1]]) {
    for (let x = S.x0 + 0.8; x < S.x1 - 0.5; x += 1.1) {
      if (s > 0 && x < TOWER.x1 + 0.3) continue;
      g.add(mesh(box(0.22, 0.26, 0.22), SAND_LIGHT, { x, y: EAVES - 0.38, z: z + s * 0.38 }));
    }
  }

  // ---------- the rose window, over the door ----------
  roseWindow(g, glowG, { x: S.x1 - T / 2, t: T, zc: (S.door.z0 + S.door.z1) / 2, yc: ROSE.y, r: ROSE.r, z0: S.door.z0, z1: S.door.z1, y0: ROSE.y - 1.45, y1: ROSE.y + 1.45, rng });

  // ---------- the partitions between the wings and the middle ----------
  for (const at of [SOUTH, NORTH]) {
    const garth = GARTH_WIN.map((a) => [win(a, 1.2, W0.b0, W0.b1), win(a, 1.2, W1.b0, W1.b1)]);
    // downstairs: its windows onto the garden, its door off the vestibule
    raise({ axis: 'x', at, from: IX0, to: IX1, y1: F1, t: PART, openings: [...garth.map((p) => p[0]), { ...ROOM_DOOR, b0: FOOT, b1: F0 + 2.6, arch: true }] });
    // upstairs: its windows onto the garden, one looking down into the hall, its door off the landing
    raise({ axis: 'x', at, from: IX0, to: IX1, y0: F1, y1: EAVES, t: PART, openings: [...garth.map((p) => p[1]), win(-32.2, 1.2, F1 + 1.1, F1 + 3.0), { ...ROOM_DOOR, b0: F1, b1: F1 + 2.6, arch: true }] });
    for (const a of GARTH_WIN) for (const w of [W0, W1]) windowDressing(g, { axis: 'x', at, a0: a - 0.6, a1: a + 0.6, b0: w.b0, t: PART, side: at === SOUTH ? 1 : -1 });
    // the garden side: a string course and a cornice, as outside
    course(g, { axis: 'x', at, from: IX0, to: GX1, y: CEIL0 + 0.15, h: 0.22, t: PART + 0.16 });
    course(g, { axis: 'x', at, from: IX0, to: GX1, y: EAVES - 0.12, h: 0.24, t: PART + 0.26 });
  }

  // ---------- the arcade between the hall and the cloister garden ----------
  const ARCHES = [[-4.5, -2.5], [-2.0, 0.0], [0.5, 2.5]];
  raise({
    axis: 'z', at: ARCADE, from: HZ0, to: HZ1, y1: EAVES, t: ARC_T,
    openings: ARCHES.flatMap(([a0, a1]) => [{ a0, a1, b0: FOOT, b1: F0 + 3.2, arch: true }, { a0, a1, b0: F1 + 1.0, b1: F1 + 3.2, arch: true }]),
  });
  {
    // the arcade's piers: a base and an impost each, the arches springing from them
    const piers = [[HZ0, -4.5], [-2.5, -2.0], [0.0, 0.5], [2.5, HZ1]];
    for (const [z0, z1] of piers) {
      g.add(mesh(box(ARC_T + 0.16, 0.3, z1 - z0 + 0.12), SAND_DARK, { x: ARCADE, y: F0 + 0.15, z: (z0 + z1) / 2 }));
      g.add(mesh(box(ARC_T + 0.18, 0.18, z1 - z0 + 0.16), SAND_LIGHT, { x: ARCADE, y: F0 + 2.2, z: (z0 + z1) / 2 }));
    }
    course(g, { axis: 'z', at: ARCADE, from: HZ0, to: HZ1, y: CEIL0 + 0.15, h: 0.22, t: ARC_T + 0.16 });
    course(g, { axis: 'z', at: ARCADE, from: HZ0, to: HZ1, y: EAVES - 0.12, h: 0.24, t: ARC_T + 0.26 });
  }

  // ---------- the bell tower ----------
  {
    const TW = TOWER;
    const mx = (TW.x0 + TW.x1) / 2; // -46
    const mz = (TW.z0 + TW.z1) / 2; // 10
    const SLIT = 0.36;
    const BELFRY = { b0: TW.bell, b1: TW.bell + 2.9 };
    const split = 15.4; // its walls are built in two heights: below with slits and the bays' arches, above with the belfry
    // the outer faces (west, north): slits all the way up, the belfry at the top
    raise({ axis: 'z', at: TW.x0 + T / 2, from: TW.z0, to: TW.z1, y1: split, openings: [win(mz, SLIT, F0 + 1.3, F0 + 2.7, false), win(mz, SLIT, F1 + 1.3, F1 + 2.7, false), win(mz, SLIT, 13.0, 14.4, false)] });
    raise({ axis: 'z', at: TW.x0 + T / 2, from: TW.z0, to: TW.z1, y0: split, y1: TW.top, openings: [win(mz, 1.5, BELFRY.b0, BELFRY.b1)] });
    raise({ axis: 'x', at: TW.z1 - T / 2, from: TW.x0, to: TW.x1, y1: split, openings: [win(mx, SLIT, F0 + 1.3, F0 + 2.7, false), win(mx, SLIT, F1 + 1.3, F1 + 2.7, false), win(mx, SLIT, 13.0, 14.4, false)] });
    raise({ axis: 'x', at: TW.z1 - T / 2, from: TW.x0, to: TW.x1, y0: split, y1: TW.top, openings: [win(mx, 1.5, BELFRY.b0, BELFRY.b1)] });
    // the inner faces (east, south): within the rooms, a tall arch on each floor makes the tower's foot a bay of the room
    const bayZ = (TW.z0 + TW.t + IZ1) / 2;
    const bayX = (IX0 + TW.x1 - TW.t) / 2;
    raise({ axis: 'z', at: TW.x1 - TW.t / 2, from: TW.z0, to: TW.z1, y1: EAVES, t: TW.t, openings: [win(bayZ, 2.2, FOOT, F0 + 3.0), win(bayZ, 2.2, F1, F1 + 3.0)] });
    raise({ axis: 'z', at: TW.x1 - TW.t / 2, from: TW.z0, to: TW.z1, y0: EAVES, y1: TW.top, t: TW.t, openings: [win(mz, 1.5, BELFRY.b0, BELFRY.b1)] });
    raise({ axis: 'x', at: TW.z0 + TW.t / 2, from: TW.x0, to: TW.x1, y1: EAVES, t: TW.t, openings: [win(bayX, 2.2, FOOT, F0 + 3.0), win(bayX, 2.2, F1, F1 + 3.0)] });
    raise({ axis: 'x', at: TW.z0 + TW.t / 2, from: TW.x0, to: TW.x1, y0: EAVES, y1: TW.top, t: TW.t, openings: [win(mx, 1.5, BELFRY.b0, BELFRY.b1)] });
    // the belfry's floor, its sills, and a cornice at the top
    g.add(mesh(box(TW.x1 - TW.x0 - 0.9, 0.3, TW.z1 - TW.z0 - 0.9), OAK_DARK, { x: mx, y: TW.bell - 0.15, z: mz }));
    for (const [axis, at, from, to] of [['x', TW.z0, TW.x0, TW.x1], ['x', TW.z1, TW.x0, TW.x1], ['z', TW.x0, TW.z0, TW.z1], ['z', TW.x1, TW.z0, TW.z1]]) {
      course(g, { axis, at, from: from - 0.1, to: to + 0.1, y: TW.bell - 0.1, h: 0.24, t: 0.86 });
      course(g, { axis, at, from: from - 0.18, to: to + 0.18, y: TW.top + 0.05, h: 0.3, t: 0.98, color: SAND_LIGHT });
      course(g, { axis, at, from: from - 0.1, to: to + 0.1, y: TW.top - 0.25, h: 0.2, t: 0.84, color: SAND_DARK });
    }
    for (const [x, z] of [[TW.x0, TW.z0], [TW.x1, TW.z0], [TW.x0, TW.z1], [TW.x1, TW.z1]]) {
      // a little copper-capped pinnacle at each corner of the top
      g.add(mesh(box(0.5, 0.9, 0.5), stoneTone(rng, SAND, 0.03), { x: x + (x < mx ? 0.2 : -0.2), y: TW.top + 0.65, z: z + (z < mz ? 0.2 : -0.2) }));
      g.add(mesh(new THREE.ConeGeometry(0.4, 1.1, 4), COPPER, { x: x + (x < mx ? 0.2 : -0.2), y: TW.top + 1.65, z: z + (z < mz ? 0.2 : -0.2), ry: Math.PI / 4 }));
    }
    // the spire: a tall copper pyramid, its eaves' lip, a gilded quill for a weathervane
    const h = 6.4;
    g.add(mesh(new THREE.ConeGeometry(2.5, h, 4), COPPER, { x: mx, y: TW.top + 0.2 + h / 2, z: mz, ry: Math.PI / 4 }));
    g.add(mesh(new THREE.ConeGeometry(2.62, 0.35, 4), COPPER_DARK, { x: mx, y: TW.top + 0.35, z: mz, ry: Math.PI / 4 }));
    const top = TW.top + 0.2 + h;
    g.add(mesh(new THREE.SphereGeometry(0.18, 8, 5), BRASS, { x: mx, y: top + 0.05, z: mz }));
    g.add(mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.3, 5), BRASS, { x: mx, y: top + 0.7, z: mz }));
    const vane = placed(mx, top + 1.05, mz, 0.6);
    vane.add(mesh(box(0.035, 0.035, 1.3), CLOTH_GOLD, { z: 0.1, rx: 0.12 }));
    vane.add(mesh(box(0.02, 0.22, 0.95), CLOTH_GOLD, { y: 0.11, z: 0.32, rx: 0.12 }));
    // the bell, hung from a beam across the belfry
    g.add(mesh(box(TW.x1 - TW.x0 - 0.8, 0.26, 0.3), OAK_DARK, { x: mx, y: BELFRY.b1 - 0.3, z: mz }));
    const bell = new THREE.LatheGeometry(
      [[0.001, 1.0], [0.22, 0.98], [0.3, 0.9], [0.33, 0.7], [0.37, 0.45], [0.47, 0.2], [0.62, 0.04], [0.66, 0.0], [0.58, 0.0], [0.42, 0.15], [0.32, 0.45], [0.27, 0.75], [0.18, 0.9], [0.001, 0.92]].map(([r, y]) => new THREE.Vector2(r, y)),
      12
    );
    const b = mesh(bell, BRONZE, { x: mx, y: BELFRY.b1 - 1.55, z: mz });
    b.scale.setScalar(1.15);
    g.add(b);
    g.add(mesh(new THREE.SphereGeometry(0.12, 6, 4), tone(BRONZE, 0.7), { x: mx, y: BELFRY.b1 - 1.45, z: mz }));
    for (const s of [-1, 1]) g.add(mesh(box(0.12, 0.5, 0.12), OAK_DARK, { x: mx + s * 0.4, y: BELFRY.b1 - 0.5, z: mz }));
    boxes.push({ minX: TW.x0, maxX: TW.x1, minY: EAVES, maxY: TW.top + 2, minZ: TW.z0, maxZ: TW.z1 });
    // the tower's own floor inside, under the bell ropes' hole: the ropes come down into the Bell Room's bay
  }

  // ---------- the roofs: steep copper over the wings and the hall, parapet gables of stone ----------
  const ridges = {};
  ridges.south = roof(g, boxes, { x0: IX0, x1: IX1, za: S.z0, zb: HZ0, pitch: PITCH, over: 0.3, rng });
  ridges.north = roof(g, boxes, { x0: IX0, x1: IX1, za: HZ1, zb: S.z1, pitch: PITCH, over: 0.3, rng });
  ridges.mid = roof(g, boxes, { x0: HX0, x1: IX1, za: SOUTH, zb: NORTH, pitch: PITCH_MID, over: 0, rng });
  gable(g, { x0: IX1, x1: S.x1, za: S.z0, zb: HZ0, ridge: ridges.south, pitch: PITCH, rng });
  gable(g, { x0: IX1, x1: S.x1, za: HZ1, zb: S.z1, ridge: ridges.north, pitch: PITCH, rng });
  gable(g, { x0: IX1, x1: S.x1, za: SOUTH, zb: NORTH, ridge: ridges.mid, pitch: PITCH_MID, rng });
  gable(g, { x0: S.x0, x1: IX0, za: S.z0, zb: HZ0, ridge: ridges.south, pitch: PITCH, rng });
  gable(g, { x0: S.x0, x1: IX0, za: HZ1, zb: S.z1, ridge: ridges.north, pitch: PITCH, rng });
  gable(g, { x0: GX1, x1: HX0, za: SOUTH, zb: NORTH, ridge: ridges.mid, pitch: PITCH_MID, rng });
  // the pinnacles where the gables meet the front's corners and one another
  for (const z of [S.z0 + 0.3, SOUTH, NORTH, S.z1 - 0.3]) {
    const x = S.x1 - 0.3;
    g.add(mesh(box(0.6, 2.2, 0.6), stoneTone(rng, SAND, 0.03), { x, y: EAVES + 1.1, z }));
    g.add(mesh(box(0.72, 0.16, 0.72), SAND_LIGHT, { x, y: EAVES + 2.25, z }));
    g.add(mesh(new THREE.ConeGeometry(0.46, 1.5, 4), COPPER, { x, y: EAVES + 3.05, z, ry: Math.PI / 4 }));
    g.add(mesh(new THREE.SphereGeometry(0.1, 6, 4), BRASS, { x, y: EAVES + 3.85, z }));
  }
  // buttresses up the front under the pinnacles: a deep foot with a weathered set-off, a slimmer
  // shaft above it to the eaves (a hand's breadth proud of the footprint: they hang off the wall)
  for (const z of [S.z0 + 0.35, SOUTH, NORTH, S.z1 - 0.35]) {
    const st = stoneTone(rng, SAND, 0.03);
    g.add(mesh(box(0.36, CEIL0 - 0.3 - FOOT, 0.74), st, { x: S.x1 + 0.17, y: (FOOT + CEIL0 - 0.3) / 2, z }));
    g.add(mesh(hull([[S.x1, CEIL0 - 0.3, z - 0.37], [S.x1, CEIL0 - 0.3, z + 0.37], [S.x1 + 0.36, CEIL0 - 0.3, z - 0.37], [S.x1 + 0.36, CEIL0 - 0.3, z + 0.37], [S.x1, CEIL0 + 0.15, z - 0.37], [S.x1, CEIL0 + 0.15, z + 0.37], [S.x1 + 0.22, CEIL0 + 0.15, z - 0.37], [S.x1 + 0.22, CEIL0 + 0.15, z + 0.37]]), SAND_LIGHT));
    g.add(mesh(box(0.22, EAVES - CEIL0 - 0.15, 0.6), st, { x: S.x1 + 0.11, y: (CEIL0 + 0.15 + EAVES) / 2, z }));
    g.add(mesh(box(0.3, 0.2, 0.68), SAND_LIGHT, { x: S.x1 + 0.13, y: S.ground + 0.25, z }));
  }
  // pilasters between the windows along the long walls
  for (const [zf, s] of [[S.z0, -1], [S.z1, 1]]) {
    for (const x of [-46.8, -42.4, -38.0, -33.6, -29.2]) {
      if (s > 0 && x < TOWER.x1) continue;
      g.add(mesh(box(0.5, EAVES - 0.4 - FOOT, 0.14), stoneTone(rng, SAND, 0.03), { x, y: (FOOT + EAVES - 0.4) / 2, z: zf + s * 0.07 }));
    }
  }
  // quoins at the back corners and up the tower's corners: dressed stones, long and short in turn
  const quoins = (cx, cz, sx, sz, y0, y1) => {
    let k = 0;
    for (let y = y0; y < y1 - 0.2; y += 0.55, k++) {
      const h = Math.min(0.5, y1 - y - 0.05);
      const lx = k % 2 ? 0.8 : 0.42; // along the face that looks out along x
      const lz = k % 2 ? 0.42 : 0.8;
      g.add(mesh(box(0.06, h, lx), SAND_LIGHT, { x: cx + sx * 0.03, y: y + h / 2, z: cz - sz * lx / 2 }));
      g.add(mesh(box(lz, h, 0.06), SAND_LIGHT, { x: cx - sx * lz / 2, y: y + h / 2, z: cz + sz * 0.03 }));
    }
  };
  quoins(S.x0, S.z0, -1, -1, S.ground + 0.35, EAVES - 0.3);
  quoins(S.x0, S.z1, -1, 1, S.ground + 0.35, TOWER.top - 0.3);
  quoins(TOWER.x1, S.z1, 1, 1, EAVES + 0.15, TOWER.top - 0.3);
  quoins(S.x0, TOWER.z0, -1, -1, EAVES + 0.15, TOWER.top - 0.3);
  quoins(TOWER.x1, TOWER.z0, 1, -1, 15.3, TOWER.top - 0.3);
  // a round window high in each wing's gable, front and back, with a cross of tracery
  for (const [x, s] of [[S.x1, 1], [S.x0, -1]]) {
    for (const z of [(S.z0 + HZ0) / 2, (HZ1 + S.z1) / 2]) {
      if (s < 0 && z > 0) continue; // the tower stands before the north wing's back gable
      const y = EAVES + 1.75;
      g.add(mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.04, 14), OPENING, { x: x + s * 0.01, y, z, rz: Math.PI / 2, shadow: false }));
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        g.add(mesh(box(0.08, 0.28, 0.16), SAND_LIGHT, { x: x + s * 0.03, y: y + Math.sin(a) * 0.58, z: z + Math.cos(a) * 0.58, rx: -a }));
      }
      g.add(mesh(box(0.06, 1.0, 0.09), SAND_LIGHT, { x: x + s * 0.03, y, z }));
      g.add(mesh(box(0.06, 0.09, 1.0), SAND_LIGHT, { x: x + s * 0.03, y, z }));
    }
  }
  // in the middle gable, over the rose window: a round boss with the hall's open book
  {
    const x = S.x1 + 0.02;
    const y = EAVES + 2.0;
    const z = (S.door.z0 + S.door.z1) / 2;
    g.add(mesh(new THREE.CylinderGeometry(0.85, 0.85, 0.12, 16), SAND_LIGHT, { x, y, z, rz: Math.PI / 2 }));
    g.add(mesh(new THREE.CylinderGeometry(0.68, 0.68, 0.14, 16), WINE, { x: x + 0.01, y, z, rz: Math.PI / 2 }));
    for (const s of [-1, 1]) g.add(mesh(box(0.06, 0.42, 0.46), PAPER, { x: x + 0.08, y: y - 0.02, z: z + s * 0.24, rx: s * 0.12 }));
    g.add(mesh(box(0.07, 0.46, 0.05), CLOTH_GOLD, { x: x + 0.09, y: y - 0.02, z }));
  }
  // the hearth's chimney, up the west gable of the north wing
  {
    const z = 5.6;
    g.add(mesh(box(1.0, 16.0 - EAVES + 0.6, 1.3), stoneTone(rng, SAND, 0.03), { x: S.x0 + 0.5, y: (EAVES - 0.6 + 16.0) / 2, z }));
    g.add(mesh(box(1.2, 0.2, 1.5), SAND_LIGHT, { x: S.x0 + 0.5, y: 16.1, z }));
    for (const dz of [-0.3, 0.3]) g.add(mesh(new THREE.CylinderGeometry(0.16, 0.18, 0.5, 6), TERRACOTTA, { x: S.x0 + 0.5, y: 16.45, z: z + dz }));
    boxes.push({ minX: S.x0, maxX: S.x0 + 1, minY: EAVES, maxY: 16.4, minZ: z - 0.65, maxZ: z + 0.65 });
  }

  // ---------- the front: the door, its leaves standing open, its lamps, the step, the hall's name ----------
  {
    const zc = (S.door.z0 + S.door.z1) / 2;
    const w = S.door.z1 - S.door.z0;
    // the step up, outside the door
    for (const [x0, x1, top] of [[S.x1 + 0.6, S.x1 + 1.3, S.ground + 0.15], [S.x1, S.x1 + 0.6, F0]]) {
      g.add(mesh(box(x1 - x0, top - FOOT, w + 0.8), stoneTone(rng, SAND_LIGHT, 0.03), { x: (x0 + x1) / 2, y: (top + FOOT) / 2, z: zc }));
    }
    // two engaged columns either side of the door, with capitals, and a hood-mould over the arch
    for (const z of [S.door.z0 - 0.32, S.door.z1 + 0.32]) {
      g.add(mesh(new THREE.CylinderGeometry(0.17, 0.2, DOOR_TOP - 2.0 - F0 + 0.4, 8), SAND_LIGHT, { x: S.x1 + 0.08, y: F0 + (DOOR_TOP - 2.0 - F0 + 0.4) / 2 - 0.2, z }));
      g.add(mesh(box(0.4, 0.22, 0.46), SAND_LIGHT, { x: S.x1 + 0.08, y: DOOR_TOP - 1.7, z }));
      g.add(mesh(box(0.46, 0.2, 0.5), SAND_DARK, { x: S.x1 + 0.08, y: F0 - 0.05, z }));
    }
    for (let i = 0; i <= 10; i++) {
      const a = Math.PI * (i / 10);
      const r = w / 2 + 0.32;
      g.add(mesh(box(0.14, 0.16, 0.32), SAND_LIGHT, { x: S.x1 + 0.06, y: DOOR_TOP - w / 2 + Math.sin(a) * r, z: zc - Math.cos(a) * r, rx: a - Math.PI / 2 }));
    }
    // the leaves, swung right back inside and lying against the front wall either side of the door
    for (const [hinge, s] of [[S.door.z0, 1], [S.door.z1, -1]]) {
      const turn = s > 0 ? -Math.PI + 0.08 : -0.08; // the leaf's own +z (its width) runs from the hinge along the wall, away from the door
      const L = placed(IX1 - 0.08, F0, hinge, turn);
      const lw = w / 2 - 0.02;
      for (let i = 0; i < 4; i++) L.add(mesh(box(0.1, DOOR_TOP - F0 - 0.85, lw / 4 - 0.02), tone(OAK, 1 + (i % 2) * 0.06), { x: 0, y: (DOOR_TOP - F0 - 0.85) / 2, z: (lw / 4) * (i + 0.5) }));
      for (const y of [0.7, 2.0]) L.add(mesh(box(0.12, 0.1, lw), OAK_DARK, { y, z: lw / 2 }));
      L.add(mesh(new THREE.SphereGeometry(0.07, 5, 4), BRASS, { x: 0.08, y: 1.2, z: lw * 0.82 }));
      // a leaf stands against nothing: keep a man out of it
      for (const k of [0.3, 0.75]) ring(IX1 - 0.1 + Math.sin(turn) * lw * k, hinge + Math.cos(turn) * lw * k, 0.15, F0 - 0.2, F0 + 2.5);
    }
    // lanterns on iron brackets either side of the door
    for (const z of [S.door.z0 - 0.95, S.door.z1 + 0.95]) {
      g.add(mesh(box(0.5, 0.05, 0.05), 0x3a332c, { x: S.x1 + 0.25, y: F0 + 2.75, z }));
      lamp(g, glowG, { x: S.x1 + 0.45, y: F0 + 2.45, z, chain: 0.12 });
    }
  }

  // ---------- the stair, the landing and its rail ----------
  {
    const St = STAIR;
    const n = 16;
    stairs(g, { x0: St.x0, x1: St.x1, y0: F0, y1: F1, z0: St.z0, z1: St.z1, steps: n, rng });
    // a runner up the middle, in the hall's wine
    for (let i = 0; i < n; i++) {
      const run = (St.x1 - St.x0) / n;
      const top = F0 + ((F1 - F0) * (i + 1)) / n;
      g.add(mesh(box(run + 0.012, 0.02, 1.25), i % 2 ? WINE : tone(WINE, 0.92), { x: St.x0 + run * (i + 0.5), y: top + 0.01, z: (St.z0 + St.z1) / 2, shadow: false }));
    }
    // its open side: a wall of stone from the floor up to the line of the steps, coped, and a
    // balustrade along it — a rail rising with the stair on balusters set evenly
    const z = St.z0 - 0.15;
    const lineY = (x) => F0 + ((F1 - F0) * (x - St.x0)) / (St.x1 - St.x0);
    const sideWall = [];
    for (const zz of [z - 0.15, z + 0.15]) sideWall.push([St.x0 - 0.1, FOOT, zz], [St.x1, FOOT, zz], [St.x0 - 0.1, F0 + 0.12, zz], [St.x1, F1 + 0.12, zz]);
    g.add(mesh(hull(sideWall), stoneTone(rng, SAND, 0.02)));
    const run = Math.hypot(St.x1 - St.x0 + 0.1, F1 - F0);
    const slope = Math.atan2(F1 - F0, St.x1 - St.x0);
    g.add(mesh(box(run, 0.1, 0.38), SAND_LIGHT, { x: (St.x0 + St.x1) / 2 - 0.05, y: (F0 + F1) / 2 + 0.17, z, rz: slope })); // the coping
    g.add(mesh(box(run, 0.12, 0.3), SAND_LIGHT, { x: (St.x0 + St.x1) / 2 - 0.05, y: (F0 + F1) / 2 + 1.06, z, rz: slope })); // the rail
    for (let bx = St.x0 + 0.45; bx < St.x1 - 0.1; bx += 0.36) g.add(mesh(new THREE.CylinderGeometry(0.055, 0.08, 0.82, 5), SAND_LIGHT, { x: bx, y: lineY(bx) + 0.63, z }));
    solid(St.x0, St.x1, z - 0.2, z + 0.15, FOOT, F1 + 1.1);
    boxes.push({ minX: St.x0 + 1.2, maxX: St.x1, minY: FOOT, maxY: F0 + 2.4, minZ: z - 0.15, maxZ: z + 0.15 });
    // the newel post at its foot
    g.add(mesh(box(0.44, 1.35, 0.44), SAND_LIGHT, { x: St.x0 + 0.12, y: F0 + 0.67, z }));
    g.add(mesh(new THREE.SphereGeometry(0.2, 7, 5), BRASS, { x: St.x0 + 0.12, y: F0 + 1.5, z }));
    // the wall under its head, facing the door: nobody walks in under the stair
    g.add(mesh(box(0.4, CEIL0 - F0, St.z1 - z + 0.15), stoneTone(rng, SAND, 0.02), { x: St.x1 - 0.2, y: (F0 + CEIL0) / 2, z: (z - 0.15 + St.z1) / 2 }));
    solid(St.x1 - 0.4, St.x1, z - 0.15, St.z1, FOOT, CEIL0 - 0.1);
    boxes.push({ minX: St.x1 - 0.4, maxX: St.x1, minY: FOOT, maxY: CEIL0, minZ: z - 0.15, maxZ: St.z1 });
    // the landing's edge: a beam under it, a column bearing it, a balustrade along it
    g.add(mesh(box(0.4, 0.32, HZ1 - HZ0), SAND_LIGHT, { x: LANDING + 0.2, y: CEIL0 + 0.14, z: (HZ0 + HZ1) / 2 }));
    const cz = -3.5;
    g.add(mesh(new THREE.CylinderGeometry(0.26, 0.3, CEIL0 - F0, 8), SAND_LIGHT, { x: LANDING + 0.2, y: (F0 + CEIL0) / 2, z: cz }));
    g.add(mesh(box(0.7, 0.26, 0.7), SAND_LIGHT, { x: LANDING + 0.2, y: CEIL0 - 0.13, z: cz }));
    g.add(mesh(box(0.66, 0.22, 0.66), SAND_DARK, { x: LANDING + 0.2, y: F0 + 0.11, z: cz }));
    ring(LANDING + 0.2, cz, 0.33, FOOT, CEIL0);
    balustrade(g, { axis: 'z', at: LANDING + 0.1, from: HZ0, to: St.z0 - 0.3, y: F1, rng });
    solid(LANDING - 0.06, LANDING + 0.26, HZ0, St.z0 - 0.3, F1 - 0.1, F1 + 1.1);
    boxes.push({ minX: LANDING - 0.06, maxX: LANDING + 0.26, minY: F1, maxY: F1 + 1.05, minZ: HZ0, maxZ: St.z0 - 0.3 });
    // the window seat under the rose window, cushioned in the hall's wine
    const sx = IX1 - 0.3;
    g.add(mesh(box(0.6, 0.42, 2.6), SAND_LIGHT, { x: sx, y: F1 + 0.21, z: (S.door.z0 + S.door.z1) / 2 }));
    g.add(mesh(box(0.52, 0.1, 2.5), WINE, { x: sx - 0.02, y: F1 + 0.47, z: (S.door.z0 + S.door.z1) / 2 }));
    for (const dz of [-0.8, 0.0, 0.8]) g.add(mesh(box(0.14, 0.34, 0.6), dz ? CLOTH_GOLD : tone(WINE, 1.2), { x: IX1 - 0.12, y: F1 + 0.66, z: (S.door.z0 + S.door.z1) / 2 + dz, rz: 0.15 }));
    solid(IX1 - 0.62, IX1, S.door.z0 + 0.15, S.door.z1 - 0.15, F1 - 0.1, F1 + 0.6);
    lamp(g, glowG, { x: -28.1, y: CEIL1 - 1.2, z: -1.0, chain: 0.95 });
  }

  // ---------- the hall ----------
  {
    // the writing table along its south wall: paper, ink and quills for anyone, and candles
    const x0 = -37.0;
    const x1 = -31.4;
    const tz = HZ0 + 0.55;
    writingTable(f, glowG, { x: (x0 + x1) / 2, y: F0, z: tz, len: x1 - x0, depth: 0.9, along: 'x', rng });
    for (let i = 0; i < 4; i++) chair(f, x0 + 0.8 + i * 1.35, F0, tz + 0.85, Math.PI, rng);
    solid(x0 - 0.05, x1 + 0.05, HZ0, tz + 1.15, F0 - 0.2, F0 + 1.0);
    // the great lectern on the door's axis, with the hall's book open on it
    greatLectern(f, glowG, { x: -35.9, y: F0, z: -1.0, facing: Math.PI / 2 });
    ring(-35.9, -1.0, 0.5, F0 - 0.2, F0 + 1.6);
    // banners hung from the walls up in the hall's height, two a side
    for (const x of [-36.6, -34.4]) {
      hallBanner(f, { x, z: HZ0 + 0.04, y: CEIL1 - 0.4, face: 1 });
      hallBanner(f, { x, z: HZ1 - 0.04, y: CEIL1 - 0.4, face: -1 });
    }
    // two great lanterns hung on chains
    lamp(f, glowG, { x: -33.8, y: CEIL1 - 2.0, z: -1.0, chain: 1.7, big: true });
    lamp(f, glowG, { x: -36.8, y: CEIL1 - 2.2, z: -2.4, chain: 1.9, big: true });
    // ferns in great pots, either side of the way in from the vestibule
    for (const [x, z] of [[-30.4, -4.4], [-37.4, -4.4]]) {
      bigFernPot(f, { x, y: F0, z, rng });
      ring(x, z, 0.42, F0 - 0.2, F0 + 1.4);
    }
  }

  // ---------- the classrooms ----------
  const classrooms = {};
  const RUGS = { marsh: [0x2e4a6a, CLOTH_GOLD], abara: [0x8a3f22, CLOTH_GOLD], vale: [0xb05a72, 0xf0e2cf], thorne: [WINE, CLOTH_GOLD] };
  for (const [id, at] of Object.entries(ROOM_AT)) {
    const y = at.floor ? F1 : F0;
    const ceil = at.floor ? CEIL1 : CEIL0;
    const south = at.side === 'south';
    const z0 = south ? IZ0 : NORTH + PART / 2;
    const z1 = south ? SOUTH - PART / 2 : IZ1;
    const mid = (z0 + z1) / 2;
    const out = south ? -1 : 1; // toward the outer wall
    const inner = south ? z1 : z0; // the partition's face
    const innerFace = south ? 'nz' : 'pz';
    // the board on the front (east) wall, facing the class
    const board = createBoard({ width: 3.8, height: 2.0 });
    board.group.position.set(IX1 - 0.06, y + 2.15, mid);
    board.group.rotation.y = -Math.PI / 2;
    // the desks: three rows of two, facing the board
    const seats = [];
    for (const x of ROWS) {
      for (const dz of [-1.8, 1.8]) {
        const s = desk(f, { x, z: mid + dz, y, rng });
        seats.push(s);
        solid(x - 0.33, x + 0.33, mid + dz - 0.6, mid + dz + 0.6, y - 0.2, y + 0.9);
      }
    }
    // the professor's place, beside the board on the side away from the door, and a lectern beyond
    const teacher = { x: IX1 - 1.35, z: mid + out * 2.5, y, facing: -Math.PI / 2 - out * 0.25 };
    ring(teacher.x, teacher.z, 0.35, y - 0.2, y + 1.6);
    const lx = IX1 - 0.95;
    const lz = mid + out * 3.25;
    f.add(mesh(box(0.5, 1.0, 0.55), OAK, { x: lx, y: y + 0.5, z: lz }));
    f.add(mesh(box(0.62, 0.06, 0.66), OAK_DARK, { x: lx - 0.04, y: y + 1.04, z: lz, rz: 0.22 }));
    f.add(mesh(box(0.42, 0.04, 0.5), PAPER, { x: lx - 0.06, y: y + 1.08, z: lz, rz: 0.22 }));
    inkAndQuill(f, { x: lx + 0.12, y: y + 1.12, z: lz + out * -0.2 });
    solid(lx - 0.3, lx + 0.3, lz - 0.3, lz + 0.3, y - 0.2, y + 1.2);
    // a lamp over each row, a rug under the desks, books along the inner wall by the desks
    for (const x of ROWS) lamp(f, glowG, { x, y: y + 2.95, z: mid, chain: ceil - y - 3.2 });
    const [rugA, rugB] = RUGS[id];
    f.add(mesh(box(7.6, 0.02, 5.8), rugB, { x: -33.6, y: y + 0.01, z: mid, shadow: false }));
    f.add(mesh(box(7.2, 0.025, 5.4), rugA, { x: -33.6, y: y + 0.015, z: mid, shadow: false }));
    for (const x of [-37.1, -34.6]) {
      bookcase(f, { x, z: inner + (south ? -0.03 : 0.03), y, w: 2.3, h: 2.6, face: innerFace, rng });
      solid(x - 1.2, x + 1.2, Math.min(inner, inner + out * 0.5), Math.max(inner, inner + out * 0.5), y - 0.2, y + 2.7);
    }
    // between the garden windows, a tall case; under them, low ones
    bookcase(f, { x: -43.3, z: inner + (south ? -0.03 : 0.03), y, w: 2.4, h: 2.8, face: innerFace, rng });
    solid(-44.55, -42.05, Math.min(inner, inner + out * 0.5), Math.max(inner, inner + out * 0.5), y - 0.2, y + 2.9);
    for (const a of GARTH_WIN) {
      bookcase(f, { x: a, z: inner + (south ? -0.03 : 0.03), y, w: 1.3, h: 0.85, face: innerFace, rng });
      solid(a - 0.7, a + 0.7, Math.min(inner, inner + out * 0.5), Math.max(inner, inner + out * 0.5), y - 0.2, y + 0.95);
    }
    // potted plants in the corners by the board: the jungle comes in at the windows
    bigFernPot(f, { x: IX1 - 0.55, y, z: inner + out * 0.6, rng, small: true });
    ring(IX1 - 0.55, inner + out * 0.6, 0.38, y - 0.2, y + 1.2);
    // the room's own lamp: two lamps' worth, warm
    const light = new THREE.PointLight(0xffdcae, 14, 20, 1.0);
    light.position.set(-34, y + 2.9, mid);
    lights.push(light);
    seats.forEach((s, i) => spots.push({ id: `desk:${id}:${i}`, kind: 'desk', room: id, seat: i, label: 'sit at a desk', x: s.x, z: s.z, y, radius: 0.75 }));
    // for the class runtime (school/classroom.js, main.js): the room's box — walking out of it pauses a
    // lesson — and its one station, the open floor before the board, where a lab is done (nothing drawn)
    const roomBox = { minX: IX0, maxX: IX1, minZ: z0, maxZ: z1, minY: y - 0.1, maxY: ceil };
    const stations = [{ index: 0, x: IX1 - 2.4, z: mid, y, radius: 1.3, facing: Math.PI / 2, teacherAt: { ...teacher } }];
    classrooms[id] = { id, name: roomName(id), floor: at.floor, y, z0, z1, mid, board, seats, teacher, light, box: roomBox, stations };
    // ---- each room's own ----
    const back = { y, z0, z1, mid, out, inner, south };
    if (id === 'marsh') quillRoom(back);
    if (id === 'abara') hearthRoom(back);
    if (id === 'vale') roseRoom(back);
    if (id === 'thorne') bellRoom(back);
  }

  // The Quill Room: scribes' standing desks in the back windows, a great writing table, paper by the ream
  function quillRoom({ y, mid }) {
    for (const x of [SIDE_WIN[0], SIDE_WIN[1]]) {
      scribeDesk(f, glowG, { x, y, z: IZ0 + 0.85, facing: Math.PI, rng });
      solid(x - 0.45, x + 0.45, IZ0, IZ0 + 1.45, y - 0.2, y + 1.4);
    }
    // the west wall: books either side of its window
    for (const z of [-11.85, -6.95]) {
      bookcase(f, { x: IX0 + 0.03, z, y, w: 2.6, h: 2.7, face: 'px', rng });
      solid(IX0, IX0 + 0.5, z - 1.35, z + 1.35, y - 0.2, y + 2.8);
    }
    writingTable(f, glowG, { x: -42.2, y, z: mid, len: 3.0, depth: 1.3, along: 'x', rng, manuscript: true });
    for (const [dx, s] of [[-0.9, 1], [0.6, 1], [-0.6, -1], [0.9, -1]]) chair(f, -42.2 + dx, y, mid + s * 0.95, s > 0 ? Math.PI : 0, rng);
    solid(-43.8, -40.6, mid - 1.3, mid + 1.3, y - 0.2, y + 1.0);
    // a cabinet of paper against the south wall, between the scribes' windows
    paperCabinet(f, { x: -42.4, y, z: IZ0 + 0.3, facing: 0, rng });
    solid(-43.15, -41.65, IZ0, IZ0 + 1.0, y - 0.2, y + 2.0);
  }

  // The Hearth Room: a fire in the west wall, deep chairs before it, wood stacked in the tower's bay
  function hearthRoom({ y }) {
    const hz = 5.6;
    hearth(f, glowG, { x: IX0, y, z: hz, rng });
    solid(IX0, IX0 + 0.72, hz - 1.05, hz + 1.05, y - 0.2, CEIL0);
    solid(IX0, IX0 + 1.15, hz - 0.65, hz + 0.65, y - 0.2, y + 1.0); // the fire itself
    f.add(mesh(new THREE.CylinderGeometry(1.9, 1.9, 0.02, 18), 0x8a3f22, { x: -45.0, y: y + 0.01, z: hz, shadow: false }));
    f.add(mesh(new THREE.CylinderGeometry(1.7, 1.7, 0.025, 18), CLOTH_GOLD, { x: -45.0, y: y + 0.015, z: hz, shadow: false }));
    for (const [z, turn] of [[hz - 1.35, -Math.PI / 2 + 0.6], [hz + 1.35, -Math.PI / 2 - 0.6]]) {
      armchair(f, -44.2, y, z, turn, rng, 0x8a3f22);
      ring(-44.2, z, 0.55, y - 0.2, y + 1.2);
    }
    // a low table before the fire with a pot of tea and a book left open
    f.add(mesh(box(0.7, 0.06, 0.9), OAK, { x: -45.2, y: y + 0.42, z: hz }));
    for (const [dx, dz] of [[-0.28, -0.38], [0.28, -0.38], [-0.28, 0.38], [0.28, 0.38]]) f.add(mesh(box(0.06, 0.4, 0.06), OAK_DARK, { x: -45.2 + dx, y: y + 0.2, z: hz + dz }));
    openBook(f, -45.15, y + 0.45, hz + 0.15, -Math.PI / 2, 0x6a2a2a);
    f.add(mesh(new THREE.SphereGeometry(0.09, 8, 5), 0xe9e1cf, { x: -45.3, y: y + 0.54, z: hz - 0.25 }));
    ring(-45.2, hz, 0.55, y - 0.2, y + 0.6);
    // the tower's bay: logs stacked against its walls, a reading chair under the slit window
    for (let i = 0; i < 4; i++) {
      for (let k = 0; k < 7 - i; k++) {
        f.add(mesh(new THREE.CylinderGeometry(0.11, 0.12, 1.1, 6), stoneTone(rng, 0x7a5a3a, 0.12), { x: IX0 + 0.55, y: y + 0.12 + i * 0.2, z: TOWER.z0 + TOWER.t + 0.4 + k * 0.23 + i * 0.11, rz: Math.PI / 2, ry: Math.PI / 2 }));
      }
    }
    solid(IX0, IX0 + 1.15, TOWER.z0 + TOWER.t, TOWER.z0 + TOWER.t + 2.0, y - 0.2, y + 1.0);
    armchair(f, -45.4, y, IZ1 - 0.9, Math.PI - 0.5, rng, CLOTH_TEAL);
    ring(-45.4, IZ1 - 0.9, 0.55, y - 0.2, y + 1.2);
    floorLamp(f, glowG, { x: -44.9, y, z: IZ1 - 0.35 });
    // a long table at the back, with benches, for writing together
    writingTable(f, glowG, { x: -40.6, y, z: 8.2, len: 2.6, depth: 1.0, along: 'x', rng });
    for (const s of [-1, 1]) f.add(mesh(box(2.4, 0.08, 0.36), OAK, { x: -40.6, y: y + 0.42, z: 8.2 + s * 0.85 }));
    solid(-42.0, -39.2, 7.1, 9.3, y - 0.2, y + 1.0);
    // books on the north wall's back stretch, beside the tower's bay
    bookcase(f, { x: -42.6, z: IZ1 - 0.03, y, w: 2.4, h: 2.7, face: 'nz', rng });
    solid(-43.85, -41.35, IZ1 - 0.5, IZ1, y - 0.2, y + 2.8);
  }

  // The Rose Room: roses trained up trellises, a window seat at the back, a round table set for tea
  function roseRoom({ y, mid }) {
    // the west window's seat, roses either side of it
    f.add(mesh(box(0.6, 0.42, 2.0), SAND_LIGHT, { x: IX0 + 0.3, y: y + 0.21, z: mid }));
    f.add(mesh(box(0.54, 0.1, 1.9), ROSE_PINK, { x: IX0 + 0.32, y: y + 0.47, z: mid }));
    for (const dz of [-0.55, 0.55]) f.add(mesh(box(0.14, 0.36, 0.55), dz < 0 ? 0xf0e2cf : CLOTH_GOLD, { x: IX0 + 0.12, y: y + 0.68, z: mid + dz, rz: -0.15 }));
    solid(IX0, IX0 + 0.62, mid - 1.0, mid + 1.0, y - 0.2, y + 0.6);
    for (const z of [mid - 2.3, mid + 2.3]) {
      roseTrellis(f, { x: IX0 + 0.05, y, z, face: 'px', rng });
      ring(IX0 + 0.45, z, 0.45, y - 0.2, y + 1.2);
    }
    // more roses in the back windows of the south wall
    for (const x of [SIDE_WIN[0], SIDE_WIN[1]]) {
      roseTrellis(f, { x, y, z: IZ0 + 0.05, face: 'pz', rng });
      ring(x, IZ0 + 0.45, 0.45, y - 0.2, y + 1.2);
    }
    // a round table for tea, and three chairs
    const tx = -42.2;
    f.add(mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.06, 14), OAK, { x: tx, y: y + 0.58, z: mid }));
    f.add(mesh(new THREE.CylinderGeometry(0.08, 0.16, 0.56, 8), OAK_DARK, { x: tx, y: y + 0.28, z: mid }));
    f.add(mesh(new THREE.CylinderGeometry(0.3, 0.32, 0.03, 10), OAK_DARK, { x: tx, y: y + 0.015, z: mid }));
    f.add(mesh(new THREE.SphereGeometry(0.1, 8, 5), 0xf2ece0, { x: tx - 0.15, y: y + 0.69, z: mid + 0.12 })); // the teapot
    f.add(mesh(box(0.05, 0.05, 0.1), 0xf2ece0, { x: tx - 0.04, y: y + 0.71, z: mid + 0.12 }));
    for (const [dx, dz] of [[0.2, -0.25], [-0.25, -0.2]]) f.add(mesh(new THREE.CylinderGeometry(0.045, 0.035, 0.07, 7), 0xf2ece0, { x: tx + dx, y: y + 0.645, z: mid + dz }));
    f.add(mesh(new THREE.CylinderGeometry(0.06, 0.05, 0.2, 7), 0xd8e4ea, { x: tx + 0.2, y: y + 0.71, z: mid + 0.2 })); // a vase of roses
    for (let i = 0; i < 5; i++) f.add(mesh(new THREE.IcosahedronGeometry(0.05, 0), i % 2 ? ROSE_PINK : 0xc04a6a, { x: tx + 0.2 + (rng() - 0.5) * 0.12, y: y + 0.86 + rng() * 0.06, z: mid + 0.2 + (rng() - 0.5) * 0.12 }));
    openBook(f, tx + 0.15, y + 0.61, mid - 0.18, 0.4, 0x2f5a3a);
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2 + 0.5;
      chair(f, tx + Math.sin(a) * 1.0, y, mid + Math.cos(a) * 1.0, a + Math.PI, rng, ROSE_PINK);
    }
    ring(tx, mid, 1.3, y - 0.2, y + 1.0);
    // a vase of roses on the professor's lectern side, and a trellis by the board
    roseTrellis(f, { x: IX1 - 0.05, y, z: mid - 2.9, face: 'nx', rng, small: true });
  }

  // The Bell Room: the bell ropes hang down into its tower bay; a speaker's lectern on a dais; a globe; the great books
  function bellRoom({ y }) {
    const bx = (IX0 + TOWER.x1 - TOWER.t) / 2;
    const bz = (TOWER.z0 + TOWER.t + IZ1) / 2;
    // the hole the ropes come down through, and the ropes: each with its striped sally, its tail coiled on the floor
    f.add(mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.05, 12), OPENING, { x: bx, y: CEIL1 - 0.02, z: bz, shadow: false }));
    f.add(mesh(new THREE.TorusGeometry(0.6, 0.06, 4, 14), BRASS, { x: bx, y: CEIL1 - 0.04, z: bz, rx: Math.PI / 2 }));
    for (const [dx, dz] of [[-0.25, -0.15], [0.22, -0.2], [0.0, 0.25]]) {
      const x = bx + dx;
      const z = bz + dz;
      f.add(mesh(new THREE.CylinderGeometry(0.025, 0.025, CEIL1 - y - 1.0, 5), 0xc8b088, { x, y: (CEIL1 + y + 1.0) / 2, z }));
      for (let k = 0; k < 6; k++) f.add(mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.12, 7), [0xa8323a, 0xf0e8d8, 0x2f5a8a][k % 3], { x, y: y + 1.55 + k * 0.12, z }));
      f.add(mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.5, 5), 0xc8b088, { x, y: y + 1.0, z }));
      f.add(mesh(new THREE.TorusGeometry(0.16, 0.03, 4, 10), 0xc8b088, { x: x + 0.05, y: y + 0.04, z: z + 0.05, rx: Math.PI / 2 }));
    }
    ring(bx, bz, 0.5, y - 0.2, y + 3);
    // the chimney breast from the hearth below, with a map of the kingdom hung on it
    f.add(mesh(box(0.7, CEIL1 - y, 2.1), stoneTone(rng, SAND, 0.03), { x: IX0 + 0.35, y: (y + CEIL1) / 2, z: 5.6 }));
    solid(IX0, IX0 + 0.72, 4.55, 6.65, y - 0.2, CEIL1);
    kingdomMap(f, { x: IX0 + 0.72, y: y + 1.9, z: 5.6 });
    // the speaker's lectern on its dais, turned to the room: for speeches, practised aloud
    const dx = -42.4;
    const dz = 7.6;
    f.add(mesh(new THREE.CylinderGeometry(1.0, 1.05, 0.16, 12), SAND_LIGHT, { x: dx, y: y + 0.08, z: dz }));
    f.add(mesh(new THREE.CylinderGeometry(0.86, 0.86, 0.02, 12), WINE, { x: dx, y: y + 0.17, z: dz }));
    const L = placed(dx + 0.45, y + 0.16, dz, Math.PI / 2, f);
    L.add(mesh(box(0.56, 1.0, 0.36), OAK, { y: 0.5 }));
    L.add(mesh(box(0.66, 0.06, 0.5), OAK_DARK, { y: 1.03, z: 0.02, rx: -0.25 }));
    L.add(mesh(box(0.5, 0.03, 0.38), PAPER, { y: 1.07, z: 0.02, rx: -0.25 }));
    L.add(mesh(box(0.5, 0.36, 0.02), WINE, { y: 0.62, z: 0.19 }));
    L.add(mesh(box(0.2, 0.2, 0.025), CLOTH_GOLD, { y: 0.64, z: 0.2 }));
    ring(dx, dz, 1.1, y - 0.2, y + 1.3);
    // the globe
    globe(f, { x: -45.6, y, z: 3.95 + 0.3, rng });
    ring(-45.6, 4.25, 0.5, y - 0.2, y + 1.6);
    // the great books: a long table of old leather volumes, open and stacked
    const tx = -40.0;
    const tz = 9.7;
    writingTable(f, glowG, { x: tx, y, z: tz, len: 2.4, depth: 1.0, along: 'x', rng, tomes: true });
    solid(tx - 1.3, tx + 1.3, tz - 0.6, tz + 0.6, y - 0.2, y + 1.0);
    bookcase(f, { x: -42.9, z: IZ1 - 0.03, y, w: 1.8, h: 2.7, face: 'nz', rng });
    solid(-43.85, -41.95, IZ1 - 0.5, IZ1, y - 0.2, y + 2.8);
  }

  // ---------- the cloister garden, open to the sky, with its banyan ----------
  const leaves = makeBatch({ sway: true });
  {
    const gx0 = IX0;
    const gx1 = GX1;
    const gz0 = HZ0;
    const gz1 = HZ1;
    const W = 1.05; // the walk round the garden's edge
    // the lawn, and round it the flagged walk
    g.add(mesh(box(gx1 - gx0 - 2 * W, 0.3, gz1 - gz0 - 2 * W), GRASS, { x: (gx0 + gx1) / 2, y: F0 - 0.14, z: (gz0 + gz1) / 2 }));
    const flagRun = (x0, x1, z0, z1) => {
      const along = x1 - x0 > z1 - z0;
      const len = along ? x1 - x0 : z1 - z0;
      const n = Math.max(1, Math.round(len / 0.9));
      for (let i = 0; i < n; i++) {
        const a0 = (along ? x0 : z0) + (len * i) / n;
        const a1 = a0 + len / n;
        const c = stoneTone(rng, rng() < 0.3 ? PAVING_DARK : PAVING, 0.05);
        if (along) g.add(mesh(box(a1 - a0 - 0.04, 0.3, z1 - z0 - 0.04), c, { x: (a0 + a1) / 2, y: F0 - 0.15, z: (z0 + z1) / 2 }));
        else g.add(mesh(box(x1 - x0 - 0.04, 0.3, a1 - a0 - 0.04), c, { x: (x0 + x1) / 2, y: F0 - 0.15, z: (a0 + a1) / 2 }));
      }
    };
    flagRun(gx0, gx1, gz0, gz0 + W);
    flagRun(gx0, gx1, gz1 - W, gz1);
    flagRun(gx0, gx0 + W, gz0 + W, gz1 - W);
    flagRun(gx1 - W, gx1, gz0 + W, gz1 - W);
    // a path from the middle arch to the tree
    flagRun(-41.4, gx1 - W, -1.5, -0.5);
    // moss and little ferns along the walls' feet, where the flags meet the stone
    const cx = -43.0;
    const cz = -1.0;
    // the tree's round bed, raised in a ring of stone
    const BED = 1.55;
    g.add(mesh(new THREE.CylinderGeometry(BED, BED + 0.05, 0.45, 18), stoneTone(rng, SAND_DARK, 0.03), { x: cx, y: F0 + 0.225, z: cz }));
    g.add(mesh(new THREE.CylinderGeometry(BED + 0.08, BED + 0.08, 0.1, 18), SAND_LIGHT, { x: cx, y: F0 + 0.47, z: cz }));
    g.add(mesh(new THREE.CylinderGeometry(BED - 0.12, BED - 0.12, 0.06, 18), SOIL, { x: cx, y: F0 + 0.5, z: cz }));
    ring(cx, cz, BED + 0.1, F0 - 0.2, F0 + 6);
    banyan(leaves, rng, cx, F0 + 0.5, cz);
    for (let i = 0; i < 7; i++) {
      const a = (i / 7) * Math.PI * 2 + 0.3;
      fern(leaves, rng, cx + Math.sin(a) * 1.05, F0 + 0.5, cz + Math.cos(a) * 1.05, 0.5 + rng() * 0.2);
    }
    // a bench either side of the tree, facing it
    for (const s of [-1, 1]) {
      const z = cz + s * 2.75;
      const B = placed(cx, F0, z, s < 0 ? 0 : Math.PI);
      B.add(mesh(box(2.0, 0.1, 0.5), SAND_LIGHT, { y: 0.42 }));
      for (const dx of [-0.75, 0.75]) B.add(mesh(box(0.28, 0.38, 0.42), SAND_DARK, { x: dx, y: 0.19 }));
      solid(cx - 1.05, cx + 1.05, z - 0.3, z + 0.3, F0 - 0.2, F0 + 0.6);
    }
    // great leafy plants in the lawn's four corners: elephant ears, bananas, ferns
    for (const [x, z, kind] of [[gx0 + W + 0.75, gz0 + W + 0.75, 'banana'], [gx0 + W + 0.75, gz1 - W - 0.75, 'ear'], [gx1 - W - 0.75, gz0 + W + 0.75, 'ear'], [gx1 - W - 0.75, gz1 - W - 0.75, 'banana']]) {
      g.add(mesh(new THREE.CylinderGeometry(0.62, 0.66, 0.3, 10), stoneTone(rng, SAND_DARK, 0.03), { x, y: F0 + 0.15, z }));
      g.add(mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.04, 10), SOIL, { x, y: F0 + 0.31, z }));
      if (kind === 'banana') banana(leaves, rng, x, F0 + 0.3, z);
      else elephantEar(leaves, rng, x, F0 + 0.3, z);
      fern(leaves, rng, x + 0.3, F0 + 0.3, z - 0.25, 0.4);
      ring(x, z, 0.7, F0 - 0.2, F0 + 1.5);
    }
    // ferns along the walk's foot, against the walls
    for (let i = 0; i < 9; i++) {
      const k = (i + 0.5) / 9;
      fern(leaves, rng, gx0 + 0.3, F0, gz0 + 0.4 + k * (gz1 - gz0 - 0.8), 0.35 + rng() * 0.2);
    }
    for (let i = 0; i < 6; i++) {
      const k = (i + 0.5) / 6;
      fern(leaves, rng, gx0 + 0.6 + k * (gx1 - gx0 - 2.0), F0, gz0 + 0.28, 0.32 + rng() * 0.15);
      fern(leaves, rng, gx0 + 0.6 + k * (gx1 - gx0 - 2.0), F0, gz1 - 0.28, 0.32 + rng() * 0.15);
    }
    // a stone basin on the walk, water trickling into it from a spout in the west wall
    const wx = gx0 + 0.45;
    g.add(mesh(new THREE.CylinderGeometry(0.42, 0.34, 0.6, 10), SAND_LIGHT, { x: wx, y: F0 + 0.3, z: cz }));
    g.add(mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.04, 10), 0x4fa8b0, { x: wx, y: F0 + 0.58, z: cz, shadow: false }));
    g.add(mesh(box(0.14, 0.1, 0.12), BRASS, { x: gx0 + 0.07, y: F0 + 1.3, z: cz }));
    g.add(mesh(box(0.04, 0.68, 0.04), 0x9fd6e0, { x: gx0 + 0.16, y: F0 + 0.94, z: cz, shadow: false }));
    ring(wx, cz, 0.45, F0 - 0.2, F0 + 1.0);
  }

  // ---------- the signs: where each class is ----------
  // by the door, on the wall under the stair's head (it faces the door)
  const doorSign = createSign({ width: 2.3, height: 1.25, frame: 0x8a6a3a });
  doorSign.group.position.set(LANDING + 0.03, F0 + 1.95, (STAIR.z0 - 0.3 + STAIR.z1) / 2);
  doorSign.group.rotation.y = Math.PI / 2;
  doorSign.write({ title: 'This floor · General Education', lines: [`→ ${roomName('marsh')}: ${codesOf('marsh')}`, `← ${roomName('abara')}: ${codesOf('abara')}`, 'Upstairs: take the stairs at the back'] }, { atOnce: true });
  // at the foot of the stair, on the wall beside its first step (clear of its balustrade)
  const stairSign = createSign({ width: 1.42, height: 1.05, frame: 0x8a6a3a });
  stairSign.group.position.set((HX0 + STAIR.x0) / 2 - 0.05, F0 + 1.75, HZ1 - 0.03);
  stairSign.group.rotation.y = Math.PI;
  stairSign.write({ title: 'Upstairs', lines: [`${roomName('thorne')}: ${codesOf('thorne')} — right at the top`, `${roomName('vale')}: ${codesOf('vale')} — across the landing`] }, { atOnce: true });
  const signs = [doorSign, stairSign];

  // ---------- plaques: the hall's name over the door, each room's over its door, the garden's ----------
  const atlas = plaqueAtlas([
    ['The Scriptorium', 'Hall of English · General Education'],
    ...['marsh', 'abara', 'vale', 'thorne'].map((id) => [roomName(id).replace(/^the /, 'The '), `${codesOf(id)} · ${teacherName(id)}`]),
    ['The Cloister Garden', 'Sit a while. Read something.'],
    ['Paper, Ink & Quills', 'Help yourself — and write something'],
  ]);
  let plaqueMesh;
  {
    const plaques = [
      { cell: 0, m: M4(S.x1 + 0.03, CEIL0 + 0.48, (S.door.z0 + S.door.z1) / 2, 0, Math.PI / 2), w: 3.0, h: 0.42 },
      { cell: 1, m: M4((ROOM_DOOR.a0 + ROOM_DOOR.a1) / 2, F0 + 3.15, HZ0 + 0.03, 0, 0), w: 1.9, h: 0.38 },
      { cell: 2, m: M4((ROOM_DOOR.a0 + ROOM_DOOR.a1) / 2, F0 + 3.15, HZ1 - 0.03, 0, Math.PI), w: 1.9, h: 0.38 },
      { cell: 3, m: M4((ROOM_DOOR.a0 + ROOM_DOOR.a1) / 2, F1 + 3.15, HZ0 + 0.03, 0, 0), w: 1.9, h: 0.38 },
      { cell: 4, m: M4((ROOM_DOOR.a0 + ROOM_DOOR.a1) / 2, F1 + 3.15, HZ1 - 0.03, 0, Math.PI), w: 1.9, h: 0.38 },
      { cell: 5, m: M4(HX0 + 0.03, F0 + 3.62, -1.0, 0, Math.PI / 2), w: 1.9, h: 0.36 },
      { cell: 6, m: M4(-34.2, F0 + 2.15, HZ0 + 0.03, 0, 0), w: 2.0, h: 0.38 },
    ];
    const geos = [];
    for (const p of plaques) {
      const pg = new THREE.PlaneGeometry(p.w, p.h);
      const c = atlas.cell(p.cell);
      const uv = pg.attributes.uv;
      for (let i = 0; i < uv.count; i++) uv.setXY(i, c.u0 + uv.getX(i) * (c.u1 - c.u0), c.v0 + uv.getY(i) * (c.v1 - c.v0));
      pg.applyMatrix4(p.m);
      geos.push(pg);
      const fr = new THREE.Group();
      fr.applyMatrix4(p.m);
      fr.add(mesh(box(p.w + 0.08, p.h + 0.08, 0.03), BRASS, { z: -0.016 }));
      g.add(fr);
    }
    plaqueMesh = new THREE.Mesh(mergeGeometries(geos, false), new THREE.MeshBasicMaterial({ map: atlas.texture, toneMapped: false }));
    plaqueMesh.name = 'scriptorium-plaques';
  }

  // ---------- the ivy: over the jungle side of everything ----------
  {
    const strands = (from, to, y, outN, o = {}) => vines.push(...drape(from, to, y, outN, { rng, ...o }));
    // from the eaves of the long walls, in patches
    strands([S.x0 + 1, S.z0 - 0.42], [S.x1 - 1.5, S.z0 - 0.42], EAVES - 0.25, [0, -1], { every: 0.45, len: [1.4, 5.8], gaps: 0.5 });
    strands([TOWER.x1 + 1, S.z1 + 0.42], [S.x1 - 1.5, S.z1 + 0.42], EAVES - 0.25, [0, 1], { every: 0.45, len: [1.4, 5.8], gaps: 0.5 });
    strands([S.x0 - 0.42, S.z0 + 1], [S.x0 - 0.42, TOWER.z0 - 0.5], EAVES - 0.25, [-1, 0], { every: 0.45, len: [1.4, 6.5], gaps: 0.4 });
    // the front: down the corners, and a curtain either side of the door from the string course
    strands([S.x1 + 0.42, S.z0 + 0.4], [S.x1 + 0.42, S.z0 + 2.6], EAVES - 0.25, [1, 0], { every: 0.35, len: [2, 7.5], gaps: 0.2 });
    strands([S.x1 + 0.42, S.z1 - 2.6], [S.x1 + 0.42, S.z1 - 0.4], EAVES - 0.25, [1, 0], { every: 0.35, len: [2, 7.5], gaps: 0.2 });
    strands([S.x1 + 0.4, S.door.z0 - 1.6], [S.x1 + 0.4, S.door.z0 - 0.5], CEIL0 + 0.1, [1, 0], { every: 0.25, len: [0.8, 2.6], gaps: 0.15 });
    strands([S.x1 + 0.4, S.door.z1 + 0.5], [S.x1 + 0.4, S.door.z1 + 1.6], CEIL0 + 0.1, [1, 0], { every: 0.25, len: [0.8, 2.6], gaps: 0.15 });
    // the tower: from the belfry's sill
    strands([TOWER.x0 - 0.45, TOWER.z0 + 0.4], [TOWER.x0 - 0.45, TOWER.z1 - 0.4], TOWER.bell - 0.2, [-1, 0], { every: 0.4, len: [2, 7], gaps: 0.35 });
    strands([TOWER.x0 + 0.4, TOWER.z1 + 0.45], [TOWER.x1 - 0.4, TOWER.z1 + 0.45], TOWER.bell - 0.2, [0, 1], { every: 0.4, len: [2, 7], gaps: 0.35 });
    // the garden: every wall of it, thick
    strands([IX0 + 0.5, HZ0 + 0.4], [GX1 - 0.5, HZ0 + 0.4], EAVES - 0.25, [0, 1], { every: 0.4, len: [1.5, 6.5], gaps: 0.3 });
    strands([IX0 + 0.5, HZ1 - 0.4], [GX1 - 0.5, HZ1 - 0.4], EAVES - 0.25, [0, -1], { every: 0.4, len: [1.5, 6.5], gaps: 0.3 });
    strands([IX0 + 0.4, HZ0 + 0.5], [IX0 + 0.4, HZ1 - 0.5], EAVES - 0.25, [1, 0], { every: 0.4, len: [2, 7.4], gaps: 0.25 });
    strands([GX1 - 0.4, HZ0 + 0.5], [GX1 - 0.4, HZ1 - 0.5], EAVES - 0.25, [-1, 0], { every: 0.4, len: [1.2, 3.4], gaps: 0.35 });
    // and in through the arcade, over its arches on the hall's side
    strands([HX0 + 0.3, -4.4], [HX0 + 0.3, -2.7], F0 + 3.55, [1, 0], { every: 0.4, len: [0.5, 1.4], gaps: 0.3 });
    strands([HX0 + 0.3, 0.7], [HX0 + 0.3, 2.4], F0 + 3.55, [1, 0], { every: 0.4, len: [0.5, 1.4], gaps: 0.3 });
  }

  // ---------- folded down ----------
  for (const l of lights) g.add(l);
  bakeDeep(g, { smallBelow: 0.25 });
  bakeDeep(f);
  f.traverse((o) => o.isMesh && (o.castShadow = false));
  g.add(f);
  bake(glowG);
  const glowMat = new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false, side: THREE.DoubleSide });
  glowG.traverse((o) => {
    if (o.isMesh) {
      o.material = glowMat;
      o.castShadow = false;
      o.receiveShadow = false;
    }
  });
  glowG.name = 'scriptorium-glow';
  g.add(glowG);
  const leafMesh = leaves.build(withWind(new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true }), 0.12), { cast: true, receive: true });
  leafMesh.name = 'scriptorium-garden';
  g.add(leafMesh);
  g.add(plaqueMesh);
  for (const c of Object.values(classrooms)) g.add(c.board.group);
  for (const s of signs) g.add(s.group);

  // ---------- the camera's rooms ----------
  const rooms = [
    ...Object.values(classrooms).map((c) => ({ id: `en-${c.id}`, minX: IX0, maxX: IX1, minZ: c.z0, maxZ: c.z1, minY: c.floor ? CEIL0 : 0, maxY: c.floor ? CEIL1 : CEIL0, ceilY: (c.floor ? CEIL1 : CEIL0) - 0.25, dist: 3.4 })),
    { id: 'en-vestibule', minX: LANDING, maxX: IX1, minZ: HZ0, maxZ: HZ1, minY: 0, maxY: CEIL0, ceilY: CEIL0 - 0.3, dist: 3.0 },
    { id: 'en-landing', minX: HX0, maxX: IX1, minZ: HZ0, maxZ: HZ1, minY: CEIL0, maxY: CEIL1, ceilY: CEIL1 - 0.3, dist: 3.4 },
    { id: 'en-hall', minX: HX0, maxX: LANDING, minZ: HZ0, maxZ: HZ1, minY: 0, maxY: CEIL0, ceilY: CEIL1 - 0.3, dist: 4.2 },
  ];

  // ---------- where to stand ----------
  const P = (x, y, z, facing) => ({ x, y, z, facing });
  const places = {
    scriptorium: P(S.x1 + 2.2, S.ground, -1.0, -Math.PI / 2),
    'en-hall': P(-32.6, F0, -2.8, -Math.PI / 2),
    'en-garden': P(-39.6, F0, -1.0, -Math.PI / 2),
    'en-stair': P(STAIR.x0 - 0.9, F0, (STAIR.z0 + STAIR.z1) / 2, Math.PI / 2),
    'en-landing': P(-28.2, F1, -1.0, -Math.PI / 2),
    quill: P(-30.0, F0, -7.0, -Math.PI / 2),
    hearth: P(-30.0, F0, 5.0, -Math.PI / 2),
    rose: P(-30.0, F1, -7.0, -Math.PI / 2),
    bell: P(-30.0, F1, 5.0, -Math.PI / 2),
  };

  let t = 0;
  return {
    group: g,
    colliders,
    boxes,
    rooms,
    spots,
    classrooms,
    vines,
    lights,
    signs,
    places,
    update(dt, playerPos = null) {
      t += dt;
      for (const c of Object.values(classrooms)) c.board.update(dt);
      // far off, the furnishing within cannot be seen through the windows: it is not drawn
      if (playerPos) {
        const away = Math.hypot(Math.max(S.x0 - playerPos.x, playerPos.x - S.x1, 0), Math.max(S.z0 - playerPos.z, playerPos.z - S.z1, 0));
        f.visible = away < FURNISH_SEEN;
      }
      // the fire's flicker, and the lamps' with it
      glowMat.color.setScalar(0.93 + 0.04 * Math.sin(t * 6.1) + 0.03 * Math.sin(t * 13.7 + 1.1));
      classrooms.abara.light.intensity = 14 * (0.95 + 0.04 * Math.sin(t * 5.3) + 0.03 * Math.sin(t * 11.3 + 2));
    },
  };
}

// ---------- the roofs ----------

// A pitched roof along x over walls whose outer faces stand at za and zb (z): two
// slabs of copper meeting at the ridge, standing seams down them, a ridge cap with
// its cresting. Returns the ridge's height (the underside, at the ridge).
function roof(g, boxes, { x0, x1, za, zb, pitch, over = 0.3, rng }) {
  const zr = (za + zb) / 2;
  const half = (zb - za) / 2;
  const k = Math.tan(pitch);
  const ridge = EAVES + half * k;
  const th = 0.22;
  const ye = EAVES - over * k;
  for (const s of [-1, 1]) {
    const ze = s < 0 ? za - over : zb + over;
    const pts = [];
    for (const x of [x0, x1]) pts.push([x, ye, ze], [x, ridge, zr], [x, ye + th, ze], [x, ridge + th, zr]);
    g.add(mesh(hull(pts), stoneTone(rng, COPPER, 0.03)));
    // the standing seams, from the eave up to the ridge
    const dy = ridge - ye;
    const dz = zr - ze;
    const len = Math.hypot(dy, dz);
    const rx = Math.atan2(-dy, dz);
    for (let x = x0 + 0.35; x < x1 - 0.1; x += 0.7) g.add(mesh(box(0.05, 0.06, len), COPPER_DARK, { x, y: (ye + ridge) / 2 + th + 0.02, z: (ze + zr) / 2, rx, shadow: false }));
    // the eave's lip
    g.add(mesh(box(x1 - x0, 0.12, 0.14), COPPER_DARK, { x: (x0 + x1) / 2, y: ye + th / 2, z: ze }));
  }
  g.add(mesh(box(x1 - x0 + 0.04, 0.18, 0.4), COPPER_DARK, { x: (x0 + x1) / 2, y: ridge + th + 0.05, z: zr }));
  for (let x = x0 + 0.9; x < x1 - 0.5; x += 1.6) g.add(mesh(new THREE.SphereGeometry(0.09, 6, 4), BRASS, { x, y: ridge + th + 0.2, z: zr }));
  // the camera's guard: the roof as three steps of box
  for (let i = 0; i < 3; i++) {
    const f0 = i / 3;
    const f1 = (i + 1) / 3;
    const inset = half * f0;
    boxes.push({ minX: x0, maxX: x1, minY: EAVES + half * k * f0, maxY: EAVES + half * k * f1, minZ: za + inset, maxZ: zb - inset });
  }
  return ridge;
}

// A parapet gable at a roof's end: a triangle of wall standing a little proud of the
// copper, coped with dressed stone, a kneeler at each foot and a finial at the apex.
function gable(g, { x0, x1, za, zb, ridge, pitch, rng }) {
  const zr = (za + zb) / 2;
  const up = 0.28;
  const pts = [];
  for (const x of [x0, x1]) pts.push([x, EAVES - 0.01, za], [x, EAVES - 0.01, zb], [x, ridge + up, zr]);
  g.add(mesh(hull(pts), stoneTone(rng, SAND, 0.03)));
  const k = Math.tan(pitch);
  const half = (zb - za) / 2;
  const len = Math.hypot(half, half * k) + 0.2;
  const xm = (x0 + x1) / 2;
  for (const s of [-1, 1]) {
    const zf = s < 0 ? za : zb;
    g.add(mesh(box(x1 - x0 + 0.16, 0.18, len), SAND_LIGHT, { x: xm, y: (EAVES + ridge) / 2 + up + 0.06, z: (zf + zr) / 2, rx: s < 0 ? -pitch : pitch }));
    g.add(mesh(box(x1 - x0 + 0.2, 0.42, 0.55), SAND_LIGHT, { x: xm, y: EAVES + 0.2, z: zf - s * 0.2 })); // the kneeler
  }
  g.add(mesh(box(x1 - x0 + 0.12, 0.5, 0.42), SAND_LIGHT, { x: xm, y: ridge + up + 0.32, z: zr }));
  g.add(mesh(new THREE.ConeGeometry(0.22, 0.7, 4), COPPER, { x: xm, y: ridge + up + 0.9, z: zr, ry: Math.PI / 4 }));
}

// ---------- the rose window ----------
// A round window of coloured glass in a square hole of the wall (x the wall's middle,
// t its thickness): the stone round the circle laid back in, a ring of dressed stone
// on both faces, tracery of spokes and rings, and the glass (it shines of itself).
function roseWindow(g, glowG, { x, t, zc, yc, r, z0, z1, y0, y1, rng }) {
  const n = 18;
  for (let i = 0; i < n; i++) {
    const a0 = z0 + ((z1 - z0) * i) / n;
    const a1 = z0 + ((z1 - z0) * (i + 1)) / n;
    const dz = (a0 + a1) / 2 - zc;
    const c = stoneTone(rng, SAND, 0.03);
    if (Math.abs(dz) >= r) {
      g.add(mesh(box(t * 0.98, y1 - y0, a1 - a0), c, { x, y: (y0 + y1) / 2, z: (a0 + a1) / 2 }));
      continue;
    }
    const h = Math.sqrt(r * r - dz * dz);
    if (yc - h - y0 > 0.02) g.add(mesh(box(t * 0.98, yc - h - y0, a1 - a0), c, { x, y: (y0 + yc - h) / 2, z: (a0 + a1) / 2 }));
    if (y1 - yc - h > 0.02) g.add(mesh(box(t * 0.98, y1 - yc - h, a1 - a0), c, { x, y: (yc + h + y1) / 2, z: (a0 + a1) / 2 }));
  }
  // the dressed ring, both faces
  for (const side of [-1, 1]) {
    const fx = x + side * (t / 2 + 0.03);
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      g.add(mesh(box(0.08, 0.37, 0.22), SAND_LIGHT, { x: fx, y: yc + Math.sin(a) * (r + 0.12), z: zc + Math.cos(a) * (r + 0.12), rx: -a }));
    }
  }
  // the tracery: an outer rim, a hub, eight spokes, an inner ring and eight little roundels
  const TR = SAND_LIGHT;
  g.add(mesh(new THREE.TorusGeometry(r - 0.03, 0.07, 4, 32), TR, { x, y: yc, z: zc, ry: Math.PI / 2 }));
  g.add(mesh(new THREE.TorusGeometry(0.72, 0.05, 4, 24), TR, { x, y: yc, z: zc, ry: Math.PI / 2 }));
  g.add(mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.2, 12), TR, { x, y: yc, z: zc, rz: Math.PI / 2 }));
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const len = r - 0.24;
    g.add(mesh(box(0.14, 0.07, len), TR, { x, y: yc + Math.sin(a) * (0.2 + len / 2), z: zc + Math.cos(a) * (0.2 + len / 2), rx: -a }));
    const b = a + Math.PI / 8;
    g.add(mesh(new THREE.TorusGeometry(0.2, 0.035, 4, 12), TR, { x, y: yc + Math.sin(b) * 1.02, z: zc + Math.cos(b) * 1.02, ry: Math.PI / 2 }));
  }
  // the glass: ruby and sapphire in the outer ring, gold roundels, a heart of amber round an emerald
  const glass = soup(new THREE.CircleGeometry(r - 0.02, 64));
  tintFaces(glass, (cx, cy, cz, ny, c) => {
    const d = Math.hypot(cx, cy);
    const a = Math.atan2(cy, cx);
    const seg = Math.floor(((a + Math.PI * 2) % (Math.PI * 2)) / (Math.PI / 4));
    const inRoundel = (() => {
      const b = (seg + 0.5) * (Math.PI / 4);
      return Math.hypot(cx - Math.cos(b) * 1.02, cy - Math.sin(b) * 1.02) < 0.2;
    })();
    if (d < 0.2) c.setHex(0x3a8a5a);
    else if (d < 0.72) c.setHex(seg % 2 ? 0xd8a23a : 0xe6c25a);
    else if (inRoundel) c.setHex(0xf0d27a);
    else c.setHex(seg % 2 ? 0x9a2a3e : 0x2c5aa0);
  });
  glass.rotateY(Math.PI / 2);
  glass.translate(x, yc, zc);
  const gm = new THREE.Mesh(glass, new THREE.MeshBasicMaterial({ vertexColors: true }));
  gm.castShadow = false;
  glowG.add(gm);
}

// ---------- furniture and the scriptorium's things ----------

// a lantern on a chain (or a bracket): brass cage, its glass glowing (into the glow)
function lamp(g, glowG, { x, y, z, chain = 0.6, big = false }) {
  const s = big ? 1.6 : 1;
  if (chain > 0) g.add(mesh(box(0.03, chain, 0.03), 0x4a4038, { x, y: y + 0.2 * s + chain / 2, z }));
  g.add(mesh(new THREE.CylinderGeometry(0.06 * s, 0.16 * s, 0.08 * s, 6), BRASS, { x, y: y + 0.18 * s, z }));
  g.add(mesh(new THREE.CylinderGeometry(0.15 * s, 0.11 * s, 0.06 * s, 6), BRASS, { x, y: y - 0.17 * s, z }));
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    g.add(mesh(box(0.02, 0.3 * s, 0.02), BRASS, { x: x + Math.sin(a) * 0.135 * s, y, z: z + Math.cos(a) * 0.135 * s }));
  }
  glowG.add(mesh(new THREE.CylinderGeometry(0.125 * s, 0.125 * s, 0.3 * s, 6), 0xffd48a, { x, y, z, shadow: false }));
}

// a candle on a saucer, its flame in the glow
function candle(g, glowG, x, y, z, h = 0.16) {
  g.add(mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.015, 8), BRASS, { x, y: y + 0.008, z }));
  g.add(mesh(new THREE.CylinderGeometry(0.025, 0.027, h, 6), 0xf3ead2, { x, y: y + h / 2 + 0.015, z }));
  glowG.add(mesh(new THREE.ConeGeometry(0.018, 0.05, 5), 0xffe08a, { x, y: y + h + 0.045, z, shadow: false }));
}

// an inkwell and a quill standing in it
function inkAndQuill(g, { x, y, z }) {
  g.add(mesh(new THREE.CylinderGeometry(0.04, 0.05, 0.07, 6), INK, { x, y: y + 0.035, z }));
  g.add(mesh(box(0.012, 0.3, 0.012), 0xe8e0cc, { x: x + 0.03, y: y + 0.17, z, rz: -0.25 }));
  g.add(mesh(box(0.008, 0.2, 0.05), 0xf6f1e4, { x: x + 0.05, y: y + 0.24, z, rz: -0.25 }));
}

// a book lying open
function openBook(g, x, y, z, facing, colour) {
  const B = new THREE.Group();
  B.position.set(x, y, z);
  B.rotation.y = facing;
  g.add(B);
  B.add(mesh(box(0.42, 0.012, 0.29), colour, { y: 0.006 }));
  for (const s of [-1, 1]) B.add(mesh(box(0.19, 0.03, 0.27), 0xf3ecda, { x: s * 0.1, y: 0.025, rz: s * -0.07 }));
  for (const [dx, dz] of [[-0.1, -0.06], [-0.1, -0.02], [0.1, -0.04], [0.1, 0.0]]) B.add(mesh(box(0.15, 0.004, 0.012), 0x5a5048, { x: dx, y: 0.043, z: dz, shadow: false }));
}

// a chair (its seat at these short folk's height), facing `facing`
function chair(g, x, y, z, facing, rng, cushion = CLOTH_TEAL) {
  const C = new THREE.Group();
  C.position.set(x, y, z);
  C.rotation.y = facing;
  g.add(C);
  const wood = stoneTone(rng, OAK, 0.06);
  C.add(mesh(box(0.42, 0.06, 0.44), wood, { y: 0.27 }));
  for (const [dx, dz] of [[-0.17, -0.18], [0.17, -0.18], [-0.17, 0.18], [0.17, 0.18]]) C.add(mesh(box(0.05, 0.27, 0.05), tone(wood, 0.8), { x: dx, y: 0.135, z: dz }));
  C.add(mesh(box(0.42, 0.55, 0.05), tone(wood, 0.92), { y: 0.56, z: -0.2 }));
  C.add(mesh(box(0.3, 0.05, 0.3), cushion, { y: 0.31, z: 0.01 }));
}

// a deep reading chair
function armchair(g, x, y, z, facing, rng, cloth = CLOTH_TEAL) {
  const C = new THREE.Group();
  C.position.set(x, y, z);
  C.rotation.y = facing;
  g.add(C);
  const c = stoneTone(rng, cloth, 0.05);
  C.add(mesh(box(0.8, 0.26, 0.7), c, { y: 0.22 }));
  C.add(mesh(box(0.66, 0.1, 0.56), tone(c, 1.12), { y: 0.38, z: 0.04 }));
  C.add(mesh(box(0.8, 0.72, 0.16), c, { y: 0.55, z: -0.3, rx: -0.12 }));
  for (const s of [-1, 1]) C.add(mesh(box(0.13, 0.42, 0.7), tone(c, 0.92), { x: s * 0.38, y: 0.4 }));
  for (const [dx, dz] of [[-0.34, -0.28], [0.34, -0.28], [-0.34, 0.28], [0.34, 0.28]]) C.add(mesh(box(0.06, 0.1, 0.06), OAK_DARK, { x: dx, y: 0.05, z: dz }));
  C.add(mesh(box(0.34, 0.22, 0.12), CLOTH_GOLD, { y: 0.6, z: -0.18, rx: -0.2 }));
}

// a standing lamp
function floorLamp(g, glowG, { x, y, z }) {
  g.add(mesh(new THREE.CylinderGeometry(0.16, 0.2, 0.05, 8), BRASS, { x, y: y + 0.025, z }));
  g.add(mesh(new THREE.CylinderGeometry(0.02, 0.025, 1.4, 5), BRASS, { x, y: y + 0.72, z }));
  g.add(mesh(new THREE.CylinderGeometry(0.06, 0.12, 0.05, 8), BRASS, { x, y: y + 1.45, z }));
  glowG.add(mesh(new THREE.CylinderGeometry(0.1, 0.12, 0.22, 7), 0xffd48a, { x, y: y + 1.58, z, shadow: false }));
  g.add(mesh(new THREE.ConeGeometry(0.15, 0.1, 7), BRASS, { x, y: y + 1.73, z }));
}

// A table for writing at: its top along `along`, and on it paper stacked and
// loose, ink and quills, books, a candle or two — or, with `manuscript`, a great
// book being copied out, or with `tomes`, old leather volumes.
function writingTable(g, glowG, { x, y, z, len, depth, along = 'x', rng, manuscript = false, tomes = false }) {
  const L = along === 'x' ? len : depth;
  const D = along === 'x' ? depth : len;
  g.add(mesh(box(L, 0.08, D), stoneTone(rng, OAK, 0.05), { x, y: y + 0.6, z }));
  g.add(mesh(box(L - 0.16, 0.1, D - 0.16), OAK_DARK, { x, y: y + 0.52, z }));
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) g.add(mesh(box(0.09, 0.56, 0.09), OAK_DARK, { x: x + sx * (L / 2 - 0.12), y: y + 0.28, z: z + sz * (D / 2 - 0.12) }));
  const top = y + 0.64;
  const n = Math.max(2, Math.round(len / 0.7));
  for (let i = 0; i < n; i++) {
    const k = (i + 0.5) / n - 0.5;
    const px = along === 'x' ? x + k * (L - 0.4) : x + (rng() - 0.5) * (D * 0.4);
    const pz = along === 'x' ? z + (rng() - 0.5) * (D * 0.4) : z + k * (L - 0.4);
    const r = rng();
    if (tomes) {
      if (r < 0.45) openBook(g, px, top, pz, rng() * 0.6 - 0.3 + (along === 'x' ? 0 : Math.PI / 2), [0x6a2a2a, 0x2a4a3a, 0x4a2a5a][i % 3]);
      else {
        let h = 0;
        for (let k2 = 0; k2 < 2 + Math.floor(rng() * 3); k2++) {
          const th = 0.07 + rng() * 0.05;
          g.add(mesh(box(0.34, th, 0.26), stoneTone(rng, [0x6a2a2a, 0x2a4a3a, 0x4a2a5a, 0x7a5a2a][Math.floor(rng() * 4)], 0.08), { x: px, y: top + h + th / 2, z: pz, ry: rng() * 0.5 }));
          h += th;
        }
      }
    } else if (r < 0.35) {
      // a stack of paper
      let h = 0;
      for (let k2 = 0; k2 < 3; k2++) {
        const th = 0.03 + rng() * 0.03;
        g.add(mesh(box(0.3, th, 0.4), tone(PAPER, 0.96 + rng() * 0.06), { x: px, y: top + h + th / 2, z: pz, ry: (rng() - 0.5) * 0.2 }));
        h += th;
      }
    } else if (r < 0.6) {
      g.add(mesh(box(0.3, 0.006, 0.4), PAPER, { x: px, y: top + 0.004, z: pz, ry: (rng() - 0.5) * 0.6 })); // a sheet written on
      for (let l = 0; l < 4; l++) g.add(mesh(box(0.2, 0.003, 0.01), 0x4a4038, { x: px, y: top + 0.009, z: pz - 0.12 + l * 0.07, ry: 0, shadow: false }));
      inkAndQuill(g, { x: px + 0.2, y: top, z: pz + 0.12 });
    } else if (r < 0.8) openBook(g, px, top, pz, (rng() - 0.5) * 0.6, [0x2f4a6a, 0x6a2a2a, 0x3d6b3a][i % 3]);
    else candle(g, glowG, px, top, pz, 0.12 + rng() * 0.08);
  }
  if (manuscript) {
    // a great book open on a slanted stand, being copied out
    g.add(mesh(box(0.7, 0.05, 0.5), OAK_DARK, { x, y: top + 0.12, z, rz: 0.3 }));
    g.add(mesh(box(0.62, 0.03, 0.44), 0xf6efd9, { x, y: top + 0.155, z, rz: 0.3 }));
    g.add(mesh(box(0.1, 0.004, 0.08), 0x9a2a3a, { x: x - 0.1, y: top + 0.21, z: z - 0.1, rz: 0.3, shadow: false })); // an illuminated capital
    g.add(mesh(box(0.1, 0.004, 0.08), 0x2c5aa0, { x: x - 0.1, y: top + 0.21, z: z + 0.12, rz: 0.3, shadow: false }));
    candle(g, glowG, x + 0.2, top, z + D / 2 - 0.2, 0.2);
  }
}

// A scribe's standing desk: a tall slanted top on a post, a stool before it, a page half written
function scribeDesk(g, glowG, { x, y, z, facing, rng }) {
  const D = new THREE.Group();
  D.position.set(x, y, z);
  D.rotation.y = facing;
  g.add(D);
  const wood = stoneTone(rng, OAK, 0.05);
  D.add(mesh(box(0.5, 0.06, 0.4), OAK_DARK, { y: 0.03 }));
  D.add(mesh(box(0.12, 0.95, 0.12), wood, { y: 0.5 }));
  D.add(mesh(box(0.7, 0.05, 0.5), wood, { y: 1.02, rx: -0.45 }));
  D.add(mesh(box(0.72, 0.06, 0.06), OAK_DARK, { y: 0.92, z: 0.22 }));
  D.add(mesh(box(0.5, 0.01, 0.36), 0xf6efd9, { y: 1.05, z: 0.0, rx: -0.45 }));
  for (let l = 0; l < 5; l++) D.add(mesh(box(0.34, 0.004, 0.012), 0x4a4038, { y: 1.07 - l * 0.03, z: -0.12 + l * 0.065, rx: -0.45, shadow: false }));
  D.add(mesh(new THREE.CylinderGeometry(0.035, 0.045, 0.06, 6), INK, { x: 0.3, y: 1.0, z: -0.15 }));
  D.add(mesh(box(0.01, 0.26, 0.01), 0xe8e0cc, { x: 0.33, y: 1.14, z: -0.15, rz: -0.3 }));
  // the stool, behind it
  D.add(mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.05, 8), wood, { y: 0.62, z: 0.6 }));
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2;
    D.add(mesh(box(0.04, 0.6, 0.04), OAK_DARK, { x: Math.sin(a) * 0.13, y: 0.3, z: 0.6 + Math.cos(a) * 0.13 }));
  }
  void glowG;
}

// the hall's great lectern: a carved stand, and on it the hall's book open, a candle each side
function greatLectern(g, glowG, { x, y, z, facing }) {
  const L = new THREE.Group();
  L.position.set(x, y, z);
  L.rotation.y = facing;
  g.add(L);
  L.add(mesh(new THREE.CylinderGeometry(0.42, 0.5, 0.16, 8), SAND_DARK, { y: 0.08 }));
  L.add(mesh(new THREE.CylinderGeometry(0.1, 0.16, 1.0, 8), OAK, { y: 0.66 }));
  L.add(mesh(box(0.9, 0.08, 0.7), OAK_DARK, { y: 1.2, rx: -0.3 }));
  L.add(mesh(box(0.86, 0.05, 0.6), 0x5e2430, { y: 1.25, rx: -0.3 }));
  for (const s of [-1, 1]) L.add(mesh(box(0.4, 0.06, 0.56), 0xf4ecd6, { x: s * 0.21, y: 1.3, rx: -0.3, rz: s * -0.05 }));
  L.add(mesh(box(0.014, 0.006, 0.62), 0xa8553a, { x: 0.02, y: 1.335, z: 0.0, rx: -0.3 })); // its ribbon
  for (const s of [-1, 1]) {
    L.add(mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.9, 5), BRASS, { x: s * 0.55, y: 0.6, z: -0.1 }));
    L.add(mesh(new THREE.CylinderGeometry(0.07, 0.05, 0.04, 7), BRASS, { x: s * 0.55, y: 1.06, z: -0.1 }));
    L.add(mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.22, 6), 0xf3ead2, { x: s * 0.55, y: 1.19, z: -0.1 }));
  }
  L.updateMatrixWorld(true);
  for (const s of [-1, 1]) {
    const p = new THREE.Vector3(s * 0.55, 1.33, -0.1).applyMatrix4(L.matrixWorld);
    glowG.add(mesh(new THREE.ConeGeometry(0.022, 0.06, 5), 0xffe08a, { x: p.x, y: p.y, z: p.z, shadow: false }));
  }
}

// a banner of the hall's wine, a gold quill on it, hung from a rod against a wall facing ±z
function hallBanner(g, { x, z, y, face, h = 2.6, w = 0.95 }) {
  const pz = z + face * 0.05;
  g.add(mesh(box(w, h, 0.03), WINE, { x, y: y - h / 2, z: pz }));
  g.add(mesh(box(w + 0.2, 0.06, 0.06), BRASS, { x, y: y + 0.02, z: pz }));
  for (const s of [-1, 1]) g.add(mesh(hull([[0, 0, 0], [0, -0.45, 0], [0, 0, 0.001], [(s * w) / 4, 0, 0], [(s * w) / 4, 0, 0.001]]), WINE, { x: x + (s * w) / 4, y: y - h, z: pz }));
  g.add(mesh(box(w * 0.86, 0.06, 0.035), CLOTH_GOLD, { x, y: y - 0.2, z: pz + face * 0.01 }));
  // the quill: a long feather slanting across, its nib at the foot
  g.add(mesh(box(0.05, h * 0.5, 0.035), CLOTH_GOLD, { x, y: y - h * 0.52, z: pz + face * 0.012, rz: 0.4 }));
  g.add(mesh(box(0.2, h * 0.32, 0.035), tone(CLOTH_GOLD, 1.08), { x: x + 0.1, y: y - h * 0.42, z: pz + face * 0.014, rz: 0.4 }));
}

// a cabinet of paper: reams on its shelves, its doors standing open
function paperCabinet(g, { x, y, z, facing = 0, rng }) {
  const P = new THREE.Group();
  P.position.set(x, y, z);
  P.rotation.y = facing;
  g.add(P);
  P.add(mesh(box(1.4, 1.9, 0.6), OAK, { y: 0.95 }));
  P.add(mesh(box(1.3, 1.7, 0.04), OAK_DARK, { y: 0.95, z: 0.3 }));
  for (let r = 0; r < 4; r++) {
    P.add(mesh(box(1.2, 0.03, 0.5), tone(OAK, 0.9), { y: 0.25 + r * 0.42, z: 0.02 }));
    for (let c = 0; c < 3; c++) P.add(mesh(box(0.32, 0.12 + rng() * 0.08, 0.44), tone(PAPER, 0.95 + rng() * 0.06), { x: -0.4 + c * 0.4, y: 0.34 + r * 0.42, z: 0.02 }));
  }
  P.add(mesh(box(0.04, 1.7, 0.68), OAK, { x: -0.7, y: 0.95, z: 0.62 }));
  P.add(mesh(box(0.04, 1.7, 0.68), OAK, { x: 0.7, y: 0.95, z: 0.62 }));
}

// the Hearth Room's fireplace, in the west wall: a breast of stone, a mantel, the fire
function hearth(g, glowG, { x, y, z, rng }) {
  const D = 0.72; // the breast's depth out of the wall at x
  const fx = x + D; // its face
  const O = 0.62; // half the opening's width
  const OH = 1.15; // the opening's height
  const st = stoneTone(rng, SAND, 0.03);
  // the breast, built round its opening: a jamb either side, the stone over it to the ceiling, a sooty back
  for (const s of [-1, 1]) g.add(mesh(box(D, CEIL0 - y, 1.05 - O), st, { x: x + D / 2, y: (y + CEIL0) / 2, z: z + s * (O + (1.05 - O) / 2) }));
  g.add(mesh(box(D, CEIL0 - y - OH, 2 * O), st, { x: x + D / 2, y: (y + OH + CEIL0) / 2, z }));
  g.add(mesh(box(0.1, OH, 2 * O), 0x2a1e16, { x: x + 0.1, y: y + OH / 2, z }));
  for (const s of [-1, 1]) g.add(mesh(box(D - 0.1, OH, 0.04), 0x3a2a1e, { x: x + D / 2 + 0.05, y: y + OH / 2, z: z + s * (O - 0.02) })); // the cheeks, sooted
  g.add(mesh(box(D - 0.1, 0.04, 2 * O), 0x3a2a1e, { x: x + D / 2 + 0.05, y: y + OH - 0.02, z }));
  // a dressed surround, the mantel, a hearthstone before it
  for (const s of [-1, 1]) g.add(mesh(box(0.12, OH + 0.1, 0.2), SAND_LIGHT, { x: fx + 0.04, y: y + (OH + 0.1) / 2, z: z + s * (O + 0.1) }));
  g.add(mesh(box(0.16, 0.2, 2 * O + 0.45), SAND_LIGHT, { x: fx + 0.05, y: y + OH + 0.1, z }));
  g.add(mesh(box(0.5, 0.08, 2.3), OAK_DARK, { x: fx + 0.15, y: y + 1.42, z })); // the mantel
  g.add(mesh(box(1.2, 0.06, 2.0), SAND_DARK, { x: fx - 0.05, y: y + 0.03, z }));
  // on the mantel: candles, books
  candle(g, glowG, fx + 0.17, y + 1.46, z - 0.8, 0.18);
  candle(g, glowG, fx + 0.17, y + 1.46, z + 0.8, 0.18);
  for (let i = 0; i < 4; i++) g.add(mesh(box(0.2, 0.26 + (i % 2) * 0.05, 0.06), [0x6a2a2a, 0x2f4a6a, 0x3d6b3a, 0x8a6a2a][i], { x: fx + 0.17, y: y + 1.6, z: z - 0.15 + i * 0.07 }));
  // the fire, in the opening: iron dogs, logs across them, embers, flames
  const cx = x + 0.42;
  for (const s of [-1, 1]) g.add(mesh(box(0.5, 0.16, 0.05), 0x2a2a2a, { x: cx, y: y + 0.1, z: z + s * 0.35 }));
  for (const [dz, ry] of [[-0.12, 0.3], [0.14, -0.25]]) g.add(mesh(new THREE.CylinderGeometry(0.09, 0.1, 0.9, 6), 0x4a3424, { x: cx, y: y + 0.24, z: z + dz, rx: Math.PI / 2, rz: ry }));
  glowG.add(mesh(box(0.5, 0.08, 0.95), 0xff7a2a, { x: cx, y: y + 0.06, z, shadow: false }));
  for (let i = 0; i < 6; i++) {
    const dz = -0.4 + i * 0.16;
    const h = 0.3 + rng() * 0.28;
    glowG.add(mesh(new THREE.ConeGeometry(0.085, h, 5), i % 2 ? 0xffb03a : 0xffd66a, { x: cx + (rng() - 0.5) * 0.12, y: y + 0.28 + h / 2, z: z + dz, shadow: false }));
  }
}

// a globe on a stand: the sea, and lands laid on it
function globe(g, { x, y, z, rng }) {
  g.add(mesh(new THREE.CylinderGeometry(0.28, 0.36, 0.1, 10), OAK_DARK, { x, y: y + 0.05, z }));
  g.add(mesh(new THREE.CylinderGeometry(0.05, 0.08, 0.7, 6), OAK, { x, y: y + 0.45, z }));
  g.add(mesh(new THREE.TorusGeometry(0.47, 0.025, 4, 24), BRASS, { x, y: y + 1.15, z, rz: 0.41 }));
  g.add(mesh(new THREE.IcosahedronGeometry(0.42, 2), 0x3f7f8a, { x, y: y + 1.15, z }));
  for (let i = 0; i < 6; i++) {
    const a = rng() * Math.PI * 2;
    const b = (rng() - 0.5) * 2.2;
    const n = new THREE.Vector3(Math.cos(b) * Math.sin(a), Math.sin(b), Math.cos(b) * Math.cos(a));
    const land = mesh(new THREE.IcosahedronGeometry(1, 0), i === 0 ? 0xe8e2cf : stoneTone(rng, 0xb89a5a, 0.1), { x: x + n.x * 0.405, y: y + 1.15 + n.y * 0.405, z: z + n.z * 0.405 });
    land.scale.set(0.12 + rng() * 0.08, 0.12 + rng() * 0.06, 0.12 + rng() * 0.08);
    land.lookAt(x + n.x, y + 1.15 + n.y, z + n.z);
    land.scale.z = 0.03;
    g.add(land);
  }
}

// a framed map of the kingdom on a wall facing +x: the lake, the mountains, the sea, a red seal for Highstrand
function kingdomMap(g, { x, y, z }) {
  g.add(mesh(box(0.06, 1.3, 1.7), OAK_DARK, { x: x + 0.03, y, z }));
  g.add(mesh(box(0.04, 1.14, 1.54), 0xe8dcb8, { x: x + 0.06, y, z }));
  const dab = (w, h, dy, dz, c) => g.add(mesh(box(0.02, h, w), c, { x: x + 0.085, y: y + dy, z: z + dz, shadow: false }));
  dab(0.5, 0.3, -0.05, -0.05, 0x5a9aa8); // Lake Laney
  dab(1.4, 0.16, -0.46, 0.0, 0x4a7fa0); // the sea
  dab(0.4, 0.22, 0.3, -0.35, 0x8a7a6a); // the Grimfells
  dab(0.36, 0.2, 0.28, 0.3, 0x5a8a4a); // the Brackenwood
  dab(0.3, 0.16, -0.2, 0.45, 0x6a9a50);
  dab(0.07, 0.07, 0.36, -0.36, 0xa8323a); // Highstrand
}

// A trellis of roses against a wall (face as stone.js bookcase()): a planter, the lattice, leaves and blooms
function roseTrellis(g, { x, y, z, face, rng, small = false }) {
  const along = face === 'px' || face === 'nx' ? 'z' : 'x';
  const out = { px: [1, 0], nx: [-1, 0], pz: [0, 1], nz: [0, -1] }[face];
  const h = small ? 1.7 : 2.6;
  const w = small ? 0.7 : 1.1;
  const at = (a, yy, o) => ({ x: along === 'z' ? x + out[0] * o : x + a, y: yy, z: along === 'z' ? z + a : z + out[1] * o });
  // the planter
  g.add(mesh(along === 'z' ? box(0.5, 0.45, w) : box(w, 0.45, 0.5), stoneTone(rng, TERRACOTTA, 0.05), at(0, y + 0.225, 0.3)));
  // the lattice: three uprights, crossed by rails
  for (const a of [-w / 2 + 0.05, 0, w / 2 - 0.05]) g.add(mesh(along === 'z' ? box(0.04, h, 0.04) : box(0.04, h, 0.04), OAK, at(a, y + 0.45 + h / 2, 0.06)));
  for (let i = 1; i <= 5; i++) g.add(mesh(along === 'z' ? box(0.03, 0.03, w) : box(w, 0.03, 0.03), OAK, at(0, y + 0.45 + (h * i) / 6, 0.07)));
  // the rose: clumps of leaves up the lattice, pink and red blooms among them
  for (let i = 0; i < (small ? 7 : 12); i++) {
    const a = (rng() - 0.5) * w * 0.95;
    const yy = y + 0.6 + rng() * h;
    g.add(mesh(new THREE.IcosahedronGeometry(0.13 + rng() * 0.08, 0), stoneTone(rng, 0x3f7a35, 0.12), at(a, yy, 0.16)));
    if (rng() < 0.75) g.add(mesh(new THREE.IcosahedronGeometry(0.06 + rng() * 0.03, 0), rng() < 0.6 ? ROSE_PINK : 0xb83a5a, at(a + (rng() - 0.5) * 0.1, yy + 0.08, 0.26)));
  }
}

// a great pot with a fern in it (all solid: the garden's own sway; these are indoors)
function bigFernPot(g, { x, y, z, rng, small = false }) {
  const r = small ? 0.3 : 0.38;
  g.add(mesh(new THREE.CylinderGeometry(r, r * 0.75, r * 1.5, 9), stoneTone(rng, TERRACOTTA, 0.05), { x, y: y + r * 0.75, z }));
  g.add(mesh(new THREE.CylinderGeometry(r * 1.06, r * 1.06, 0.06, 9), tone(TERRACOTTA, 0.85), { x, y: y + r * 1.5, z }));
  const n = small ? 7 : 10;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + rng() * 0.4;
    const len = (small ? 0.55 : 0.8) * (0.8 + rng() * 0.4);
    const frond = new THREE.Group();
    frond.position.set(x, y + r * 1.5, z);
    frond.rotation.y = a;
    const leaf = mesh(new THREE.OctahedronGeometry(1, 0), stoneTone(rng, 0x4f8a3c, 0.12), { z: len * 0.45, y: len * 0.16, rx: -0.45 - rng() * 0.25 });
    leaf.scale.set(0.12, 0.03, len * 0.5);
    frond.add(leaf);
    g.add(frond);
  }
}

// ---------- the garden's green things: into the one swaying batch ----------

// a rod between two points, as a soup (its sway set once placed)
function rod(a, b, r0, r1, seg = 6) {
  const d = new THREE.Vector3().subVectors(b, a);
  const len = d.length();
  const geo = soup(new THREE.CylinderGeometry(r1, r0, len, seg, 1));
  geo.translate(0, len / 2, 0);
  geo.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()));
  geo.translate(a.x, a.y, a.z);
  return geo;
}

// The banyan: a fluted trunk on buttress roots, limbs reaching out over the
// garden, a broad crown above the roofs, and roots let down from its limbs.
function banyan(batch, rng, x, y0, z) {
  const V = (px, py, pz) => new THREE.Vector3(px, py, pz);
  const H = 16;
  const sway = (vx, vy) => Math.pow(Math.min(1, Math.max(0, (vy - y0) / H)), 2.0) * 0.7;
  const BARK = new THREE.Color(0x8a7a62);
  const BARK_DARK = new THREE.Color(0x66584a);
  const put = (geo, colour) => {
    tintFaces(geo, (cx, cy, cz, ny, c) => c.copy(colour).multiplyScalar(0.82 + ny * 0.1 + ((Math.sin(cx * 41 + cy * 17) + 1) / 2) * 0.16));
    batch.add(geo);
    setSway(geo, sway);
  };
  // the bole and the strands that flute it
  const bole = soup(new THREE.CylinderGeometry(0.46, 0.66, 7.6, 9, 4));
  roughen(bole, 0.05, 3);
  bole.translate(x, y0 + 3.8, z);
  put(bole, BARK);
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * Math.PI * 2 + rng() * 0.3;
    const r = 0.55 + rng() * 0.12;
    const twist = 0.6 + rng() * 0.4;
    put(rod(V(x + Math.sin(a) * r, y0 - 0.05, z + Math.cos(a) * r), V(x + Math.sin(a + twist) * 0.32, y0 + 6.6 + rng(), z + Math.cos(a + twist) * 0.32), 0.18 + rng() * 0.06, 0.08, 5), i % 2 ? BARK_DARK : BARK);
    // a buttress root, running out over the bed's soil
    const ra = a + 0.45;
    put(soup(hull([
      [x + Math.sin(ra) * 0.45, y0 + 1.3, z + Math.cos(ra) * 0.45],
      [x + Math.sin(ra) * 1.4, y0 - 0.02, z + Math.cos(ra) * 1.4],
      [x + Math.sin(ra) * 0.45, y0 - 0.02, z + Math.cos(ra) * 0.45],
      [x + Math.sin(ra + 0.12) * 0.5, y0, z + Math.cos(ra + 0.12) * 0.5],
      [x + Math.sin(ra - 0.12) * 0.5, y0, z + Math.cos(ra - 0.12) * 0.5],
    ])), BARK_DARK);
  }
  // the limbs, and the crown
  const SHADE = new THREE.Color(0x2c5424);
  const LIGHT = new THREE.Color(0x78ae4a);
  const blob = (px, py, pz, r, seed) => {
    const geo = soup(new THREE.IcosahedronGeometry(r, 1));
    roughen(geo, r * 0.16, seed);
    geo.scale(1, 0.72, 1);
    geo.translate(px, py, pz);
    tintFaces(geo, (cx, cy, cz, ny, c) => c.copy(SHADE).lerp(LIGHT, Math.min(1, Math.max(0, ny * 0.55 + 0.4 + (Math.sin(cx * 13 + cz * 7) * 0.5 + 0.5) * 0.25))));
    batch.add(geo);
    setSway(geo, sway);
  };
  const LIMBS = 8;
  for (let i = 0; i < LIMBS; i++) {
    const a = (i / LIMBS) * Math.PI * 2 + rng() * 0.5;
    const from = V(x + Math.sin(a) * 0.2, y0 + 5.2 + rng() * 1.6, z + Math.cos(a) * 0.2);
    const reach = 3.0 + rng() * 1.4;
    const to = V(x + Math.sin(a) * reach, y0 + 8.6 + rng() * 1.8, z + Math.cos(a) * reach);
    put(rod(from, to, 0.28, 0.14, 6), BARK);
    // a fork, up and out
    for (const da of [-0.5, 0.45]) {
      const tip = V(to.x + Math.sin(a + da) * 1.7, to.y + 1.9 + rng() * 0.9, to.z + Math.cos(a + da) * 1.7);
      put(rod(to, tip, 0.13, 0.05, 5), BARK);
      blob(tip.x, tip.y + 0.5, tip.z, 1.6 + rng() * 0.6, i * 7 + (da > 0 ? 1 : 2));
    }
    blob(to.x, to.y + 0.9, to.z, 1.7 + rng() * 0.5, i * 7 + 3);
    // roots let down from the limb: some to the ground, some only partway
    for (let k = 0; k < 2; k++) {
      const f = 0.45 + k * 0.35 + rng() * 0.1;
      const p = from.clone().lerp(to, f);
      const drop = rng() < 0.4 ? p.y - (y0 + 0.02) : 1.5 + rng() * 3;
      put(rod(V(p.x, p.y - drop, p.z), V(p.x, p.y, p.z), 0.035, 0.022, 4), BARK_DARK);
    }
  }
  // the crown's heart, over the trunk
  blob(x, y0 + 12.4, z, 2.8, 51);
  blob(x + 1.5, y0 + 13.6, z - 1.0, 2.1, 52);
  blob(x - 1.3, y0 + 13.3, z + 1.3, 2.2, 53);
  blob(x - 0.4, y0 + 14.8, z - 0.2, 1.8, 54);
}

// a fern: a rosette of arching fronds
function fern(batch, rng, x, y, z, size = 0.5) {
  const n = 7 + Math.floor(rng() * 4);
  const sway = (vx, vy) => Math.min(1, Math.max(0, (vy - y) / (size * 0.8))) * 0.5;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + rng() * 0.5;
    const len = size * (0.8 + rng() * 0.5);
    const geo = soup(new THREE.OctahedronGeometry(1, 0));
    geo.scale(0.14 * size * 2, 0.02, len * 0.5);
    geo.translate(0, 0, len * 0.5);
    geo.rotateX(-0.55 - rng() * 0.3);
    geo.rotateY(a);
    geo.translate(x, y + 0.05, z);
    const c0 = new THREE.Color(0x3f7a30).multiplyScalar(0.85 + rng() * 0.3);
    tintFaces(geo, (cx, cy, cz, ny, c) => c.copy(c0).multiplyScalar(0.85 + ny * 0.2));
    batch.add(geo);
    setSway(geo, sway);
  }
}

// an elephant ear: broad leaves on long stalks
function elephantEar(batch, rng, x, y, z) {
  const sway = (vx, vy) => Math.min(1, Math.max(0, (vy - y) / 1.6)) * 0.6;
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + rng() * 0.6;
    const h = 0.9 + rng() * 0.6;
    const lean = 0.25 + rng() * 0.2;
    const tip = new THREE.Vector3(x + Math.sin(a) * lean, y + h, z + Math.cos(a) * lean);
    const stalk = rod(new THREE.Vector3(x, y, z), tip, 0.03, 0.02, 4);
    tintFaces(stalk, (cx, cy, cz, ny, c) => c.setHex(0x5a8a3a));
    batch.add(stalk);
    setSway(stalk, sway);
    const leaf = soup(new THREE.OctahedronGeometry(1, 0));
    leaf.scale(0.38, 0.025, 0.5);
    leaf.translate(0, 0, 0.42);
    leaf.rotateX(0.5 + rng() * 0.3);
    leaf.rotateY(a);
    leaf.translate(tip.x, tip.y, tip.z);
    const c0 = new THREE.Color(rng() < 0.5 ? 0x2f6a2a : 0x3f7f34);
    tintFaces(leaf, (cx, cy, cz, ny, c) => c.copy(c0).multiplyScalar(0.8 + Math.abs(ny) * 0.35));
    batch.add(leaf);
    setSway(leaf, sway);
  }
}

// a banana: a stem, and long leaves drooping from its top
function banana(batch, rng, x, y, z) {
  const H = 2.3 + rng() * 0.5;
  const sway = (vx, vy) => Math.min(1, Math.max(0, (vy - y) / H)) * 0.75;
  const stem = rod(new THREE.Vector3(x, y, z), new THREE.Vector3(x + 0.05, y + H, z), 0.13, 0.08, 6);
  tintFaces(stem, (cx, cy, cz, ny, c) => c.setHex(0x7a8a4a).multiplyScalar(0.85 + ny * 0.15));
  batch.add(stem);
  setSway(stem, sway);
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * Math.PI * 2 + rng() * 0.5;
    const len = 1.2 + rng() * 0.5;
    const leaf = soup(new THREE.OctahedronGeometry(1, 0));
    leaf.scale(0.22, 0.02, len * 0.5);
    leaf.translate(0, 0, len * 0.5);
    leaf.rotateX(-0.15 + rng() * 0.6);
    leaf.rotateY(a);
    leaf.translate(x + 0.05, y + H - 0.1 - rng() * 0.3, z);
    const c0 = new THREE.Color(0x4f9a3a).multiplyScalar(0.8 + rng() * 0.3);
    tintFaces(leaf, (cx, cy, cz, ny, c) => c.copy(c0).multiplyScalar(0.8 + Math.abs(ny) * 0.3));
    batch.add(leaf);
    setSway(leaf, sway);
  }
}

// ---------- the plaques: one canvas ----------
// Every plaque of the hall on one canvas, a row each for the wide ones and two
// cells a row after: [title, line] for each, in order. One texture, one draw call.
function plaqueAtlas(words) {
  const PX = 1024;
  const ROW = 128;
  const cells = [{ x: 0, y: 0, w: PX, h: ROW }];
  for (let i = 1; i < words.length; i++) cells.push({ x: ((i - 1) % 2) * 512, y: ROW * (1 + Math.floor((i - 1) / 2)), w: 512, h: ROW });
  const H = ROW * (1 + Math.ceil((words.length - 1) / 2));
  const c = document.createElement('canvas');
  c.width = PX;
  c.height = H;
  const ctx = c.getContext('2d');
  const texture = new THREE.CanvasTexture(c);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  const fit = (text, font, size, max) => {
    let s = size;
    ctx.font = font(s);
    while (s > 14 && (ctx.measureText(text)?.width ?? 0) > max) {
      s -= 2;
      ctx.font = font(s);
    }
    return s;
  };
  function draw() {
    cells.forEach((cell, i) => {
      const [title, line] = words[i] ?? ['', ''];
      ctx.fillStyle = '#2a1d1f';
      ctx.fillRect(cell.x, cell.y, cell.w, cell.h);
      ctx.strokeStyle = 'rgba(230,192,106,0.75)';
      ctx.lineWidth = 3;
      ctx.strokeRect(cell.x + 8, cell.y + 8, cell.w - 16, cell.h - 16);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'alphabetic';
      ctx.fillStyle = '#e6c06a';
      const wide = cell.w > 600;
      const ts = fit(title, (s) => `bold ${s}px 'IM Fell English', Georgia, serif`, wide ? 58 : 50, cell.w - 50);
      ctx.font = `bold ${ts}px 'IM Fell English', Georgia, serif`;
      ctx.fillText(title, cell.x + cell.w / 2, cell.y + 62);
      ctx.fillStyle = '#f1ede2';
      const ls = fit(line, (s) => `${s}px Georgia, 'Times New Roman', serif`, wide ? 34 : 30, cell.w - 50);
      ctx.font = `${ls}px Georgia, 'Times New Roman', serif`;
      ctx.fillText(line, cell.x + cell.w / 2, cell.y + 104);
    });
    texture.needsUpdate = true;
  }
  draw();
  document.fonts?.ready?.then(draw);
  return {
    texture,
    cell(i) {
      const k = cells[i];
      return { u0: k.x / PX, u1: (k.x + k.w) / PX, v0: 1 - (k.y + k.h) / H, v1: 1 - k.y / H };
    },
  };
}

