import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { mesh, hull, bake, bakeDeep, makeRng, tone, fbm2, smoothstep } from '../meshUtils.js';
import { softDotTexture } from '../sprites.js';
import {
  balustrade, banner, flowerPot, course, wall,
  SAND, SAND_LIGHT, SAND_DARK, SAND_DEEP, PAVING, PAVING_DARK, OAK, OAK_DARK, BRASS, CLOTH_TEAL, CLOTH_GOLD, stoneTone,
} from './stone.js';
import { drape } from './vines.js';
import { createScholar } from './scholars.js';
import { CLASSES } from '../../school/catalogue.js';
import { englishClasses } from './enghall.js';
import { LIBRARY_ANNEX, ARCHIVE } from './terrain.js';
import { buildArchive } from './archive.js';
import { createReaders } from './readers.js';
import { createSwing, leafSweep } from '../swing.js';
import { createWhiteboardFace, whiteboardFrame } from './whiteboard3d.js';
import { TUTORS } from '../../school/tutors.js';

// The Library under the Falls: Highstrand's library, carved into the mountain
// behind the waterfall. A great reading hall hewn out of the rock, dressed in
// the university's sandstone — arcades along three sides with a gallery over
// them, a grand stair up to it, a vault ribbed in stone with a light-well open
// to the sky at its crown — and books on every wall, floor to ceiling.
//
// Two ways in, both through the south wall: the water gate, from the grotto
// behind the falls (the falls' own light plays in through it, and on the
// floor), and the dry door, at the end of the tunnel from the cliff door.
// Everything outside — the crag, the falls, the grotto, the tunnel — is
// campus.js's; this file builds only what is inside the box.
//
// Inside (x west→east, z north→south; the floor at y 0.6, the gallery at 4.6):
//   the nave       the middle of the hall, from the water gate north to the grand
//                  stair; two long reading tables either side, a globe and a lectern
//                  at the stair's foot, the light-well over the aisle, a window seat
//                  by the water gate looking out at the falls
//   the arcades    west, north and east, holding up the gallery. Behind each arch of
//                  the west and north arcades is a class's own shelf, named on a plaque
//                  over its arch (since Highstrand Commons, a hall's: Math & Physics … Communication); behind the east arcade, the
//                  computers and the printers
//   the gallery    round three sides: study carrels along the west wall, Further
//                  Reading at the head of the stair, the Software Engineering bay along the
//                  north wall west of it (once Software Engineering's, now the Atheneum's and the Great Theater's; a brass cog
//                  on its crown), the English bay in the north-east corner and down the
//                  east side (a shelf for each of ENG 101 … ENG 303, a quill on its crown);
//                  each bay's name on the architrave over it; books everywhere else
//   the counter    the librarian's, by the dry door, with the card catalogue beside it
//
//   buildLibrary({ floors, rng, scene }) → {
//     group        everything, baked where it stands still (add it to the scene)
//     colliders    walls, arcades, shelves, furniture — each with the heights it stands between (floors.js)
//     boxes        what the camera may not see through (boxSight)
//     rooms        the camera's rooms: [{ id, minX, maxX, minY, maxY, minZ, maxZ, ceilY, dist, holds? }] — the box
//                  holds the eye; `holds`, where there is one, is where he must stand for it to be his room
//                  (else the box itself: holdsAt)
//     spots        what E is offered here (see the end of this file)
//     seats        { carrels: [seat], computers: [seat] } — seat: { x, z, y, facing } for player.sitAtDesk
//     printers     [{ index, x, y, z, facing, feed({ title }, onLanded), waiting(), take(), queued(), busy() }]
//     librarian    the figure: { x, y, z, facing, update(dt, { gaze, speak }), turnTo, turnBack, nod, group }
//     vines        ivy strands for buildVines() (vines.js) — the campus folds them into its one vine mesh
//     lights       the PointLights within, already in the group
//     update(dt, playerPos)   the printers, the screens, the falls' light, the light-well, the librarian, the
//                  Quiet Rooms' doors and tutors
//     studyRooms, tutors, tutorsRoom, passage, doors, places   the Quiet Rooms (below, and the end of this file)
//   }
// Since the Quiet Rooms (2026-12-13) it may be handed the campus's own live `colliders` and `boxes`: their doors'
// swings (swing.js) keep their shut boxes in the first and their sight boxes in the second, so these must be the
// lists the player and the camera read (the library's own are copied into the campus's). Not handed them, the
// swings use the library's own. `sound(name, vol)` (optional) plays the doors' creak and shut.
// `floors` (floors.js) is given the library's floors, its stair, its gallery and the
// steps up at the two doors: the whole floor inside is the library's own (y 0.6), so
// the land under the box should lie at or below the doors' sills (0.05) — land above a
// floor wins (floors.js), and would flatten the steps. `rng` and `scene` may be passed
// and are not needed: the library keeps a stream of chance of its own, so it is the same
// whatever the campus built before it, and the librarian is put in `group`.
//
// While the player is more than 30 from the box, update() hides everything inside it
// (the crag round it hides it anyway) and turns its lamps down to nothing — they stay in
// the scene, so the number of lights never changes and no shader is rebuilt. The
// printers go on printing all the same. Where there is daylight outside it reads the
// scene's haze (the sky sets it by the hour): the light-well's patch of sky and the
// falls' light are bright by day and dim by night.
//
// The light-well's shaft rises to y 10.7 at (−20, −54.07), r 1.1, and the vault's rock to
// about 10.3: the crag over the box must cover them. From outside, the library's rock is
// single-sided (its faces look in), so the crag must close round the box but for its doors.

export const LIBRARY = {
  x0: -34, x1: -6, z0: -66, z1: -48, // the box carved out of the mountain
  t: 0.8, // the rock left standing round the hall, to the box's edge
  floor: 0.6, // the hall's floor
  deck: 4.3, // the underside of the gallery
  gallery: 4.6, // the gallery's floor
  spring: 8.0, // where the vault springs from the gallery's columns
  crown: 10.0, // the vault's crown
  west: -30.4, // the arcades' lines: the gallery's inner edges
  east: -9.6,
  north: -62.4,
  arcadeT: 0.5,
  water: { x0: -22, x1: -18, top: 4.4, sill: 0.05 }, // the water gate, from the grotto behind the falls
  dry: { x0: -12, x1: -10, top: 3.2, sill: 0.05 }, // the dry door, from the tunnel
  stair: { x0: -21.4, x1: -18.6, z0: -62.15, z1: -56.4 }, // up to the north gallery (its high end at z0)
  well: { x: -20, z: -54.07, r: 1.1, top: 10.7 }, // the light-well in the vault
};

const L = LIBRARY;
const IX0 = L.x0 + L.t; // the rock's faces, inside
const IX1 = L.x1 - L.t;
const IZ0 = L.z0 + L.t;
const IZ1 = L.z1 - L.t;
const AT = L.arcadeT / 2;
const DW = L.west + AT; // the gallery decks reach to the arcades' inner faces
const DE = L.east - AT;
const DN = L.north + AT;
const STEPS_IN = 1.4; // how far into the hall the steps up from each door reach (past the rock's face)

// ---------- the Quiet Rooms: the closed-off wing east of the hall (The Tutors and the Quiet Rooms) ----------
// Carved into the rock east of the hall (terrain.js LIBRARY_ANNEX, its box, and its carve), reached by one
// oak door through the hall's east rock on the ground floor, in its north-east corner under the gallery
// (between the paper store and the northmost computer). Inside, on the hall's own floor (y 0.6):
//   the passage        z −63.1 … −61.3, east from the door the length of the wing
//   the study rooms    north of it, two private rooms (I to the west, II to the east), each behind its own
//                      door: a whiteboard 3.2 × 1.6 on the north wall, a table and a chair facing it, a case
//                      of books, a lamp
//   the tutors' room   south of it, through an open archway: three tables in a row, a tutor at each
//                      (school/tutors.js TUTORS, table 0 the westmost), a chair before each for the student
// Its rock closes round it (it is single-sided, like the hall's, and it is what keeps the sun out).
const A = LIBRARY_ANNEX;
const AX0 = A.x0; // −6.0: its west wall is the hall's own east rock (x −6.8 … −6.0)
const AX1 = A.x1 - A.t; // 5.2
const AZ0 = A.z0 + A.t; // −68.2
const AZ1 = A.z1 - A.t; // −56.8
const QD = { ...A.door, r: (A.door.z1 - A.door.z0) / 2 }; // the door through the hall's east rock: z0 … z1, its spring and top
const QD_HOLE = { a0: QD.z0, a1: QD.z1, r: QD.r, spring: QD.spring }; // …as a hole in a face along z
const QJ = 0.35; // its dressed jambs, each side of it (narrow: the northmost computer's desk ends at z −61.1)
const QPROUD = 0.15; // how far they stand proud of the hall's rock face
const QIN = AX0 + 0.06; // and of the wing's west face, in the passage: the door's leaf hangs at this face
const PART = 0.4; // the partitions' thickness (sandstone)
const PASS = { z0: -63.1, z1: -61.3 }; // the passage
const STUDY_Z1 = PASS.z0 - PART; // −63.5: the study rooms' south face (the passage's north partition)
const TUTOR_Z0 = PASS.z1 + PART; // −60.9: the tutors' room's north face
const MIDWALL = { x0: -0.6, x1: -0.2 }; // the partition between the two study rooms
// the two study rooms, west and east, and the door each has off the passage (off its board's axis, by the
// wall between them, so its leaf folds back against that wall); `hinge` the jamb its leaf hangs from
const STUDIES = [
  { id: 'study:0', name: 'Study Room I', x0: AX0, x1: MIDWALL.x0, door: { x0: -1.9, x1: -0.8, hinge: -0.8 } },
  { id: 'study:1', name: 'Study Room II', x0: MIDWALL.x1, x1: AX1, door: { x0: 0.0, x1: 1.1, hinge: 0.0 } },
];
const ROOM_DOOR_TOP = 2.65; // the study rooms' round-headed doors
const TUTORS_ARCH = { x0: -1.9, x1: 1.1, top: 3.4 }; // the open archway into the tutors' room
const TUTOR_X = [-3.9, -0.4, 3.1]; // the tutors' tables, from the west (TUTORS[i].table)
const TUTOR_TABLE_Z = -58.6; // their middles
const TUTOR_AT_Z = -57.75; // where each tutor stands, behind the table, facing north (toward the archway)
const BOARD = { w: 3.2, h: 1.6, bottom: 0.85 }; // the whiteboards: the face's size, and its foot above the floor
const BOARD_BACK = AZ0 + 0.06; // the board's back, on its oak backboard on the north rock
const SEAT_FROM_BOARD = 2.3; // the study chair, this far from the board
// the wing's ceiling: rock a little rough, about 3.4 over the floor
const H_A = (x, z) => A.ceil + (fbm2(x * 0.5 + 41.3, z * 0.5 - 17.9) - 0.45) * 0.3;

const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);

// ---------- the arcades' bays ----------
// The west and east arcades run from the north arcade's line to the south wall:
// four arches each, a pier between. The north arcade has three arches either
// side of the stair's head, which stands on solid stone.
const PIER = 0.6;
function bays(from, to, n) {
  const w = (to - from - PIER * (n + 1)) / n;
  return Array.from({ length: n }, (_, i) => {
    const a0 = from + PIER + i * (w + PIER);
    return { a0, a1: a0 + w, mid: a0 + w / 2, w };
  });
}
const SIDE = bays(L.north - AT, IZ1, 4); // along z, north → south
const PIERS_Z = [L.north, ...SIDE.slice(0, 3).map((b) => b.a1 + PIER / 2), IZ1 - PIER / 2]; // the piers' middles (−62.4 … −49.1)
const RIBS_Z = PIERS_Z.slice(1, 4); // the vault's ribs, from pier to pier across the nave
const STAIR_SOLID = { x0: -21.9, x1: -18.1 }; // the north arcade under the stair's head
const NORTH_W = (() => {
  const from = L.west - AT + PIER;
  const w = (STAIR_SOLID.x0 - from - PIER * 2) / 3;
  return [0, 1, 2].map((i) => ({ a0: from + i * (w + PIER), a1: from + i * (w + PIER) + w, mid: from + i * (w + PIER) + w / 2, w }));
})();
const NORTH_E = NORTH_W.map((b) => ({ a0: STAIR_SOLID.x0 + STAIR_SOLID.x1 - b.a1, a1: STAIR_SOLID.x0 + STAIR_SOLID.x1 - b.a0, mid: STAIR_SOLID.x0 + STAIR_SOLID.x1 - b.mid, w: b.w })).reverse();
const PIERS_X = [L.west, ...NORTH_W.slice(0, 2).map((b) => b.a1 + PIER / 2), STAIR_SOLID.x0 + 0.25, STAIR_SOLID.x1 - 0.25, ...NORTH_E.slice(0, 2).map((b) => b.a1 + PIER / 2), L.east];
const ARCH_TOP = 3.6; // the arches' crowns

// The catalogue holds every hall's classes; the shelves behind the arches are the Hall of
// Computer Science's ten, in the catalogue's order. The Scriptorium's ten (enghall.js) have
// their shelves up on the gallery (the English bay, below).
// Since Highstrand Commons (the Gen Ed & Liberal Arts campus) the shelves are a hall's, not a class's:
// each is { kind: 'shelf', shelf: 'hall:<hall id>' } and opens that hall's books (school/library.js).
// The ten behind the arches are the Commons' sciences and social sciences; the gallery bay that was
// Software Engineering's is the humanities' and the arts'; the English bay is still the Scriptorium's.
const SHELF_HALL = {
  math: ['Mathematics & Physics', 'The Hall of Mathematics & Physics'],
  grad: ['The Graduate College', 'The Round Room, in the Belvedere'],
  alembic: ['Natural Sciences', 'The Alembic · chemistry, biology, the earth'],
  agora: ['Social Sciences', 'The Agora · mind, justice, politics, society'],
  herald: ['Communication', 'The Herald House · speaking, news, media'],
  atheneum: ['History & Philosophy', 'The Atheneum · history, ideas, religions'],
  theater: ['The Arts', 'The Great Theater · art, music, the stage'],
  en: ['English', 'The Scriptorium'],
};
const levelOf = (k) => ['basic', 'intermediate', 'advanced'][k % 3];
const hallShelves = (halls) => {
  const seen = {};
  return halls.map((hall) => {
    const k = (seen[hall] = (seen[hall] ?? -1) + 1);
    const [code, title] = SHELF_HALL[hall];
    return { id: `${hall}:${k}`, hall, shelf: `hall:${hall}`, code, title, level: levelOf(k) };
  });
};
const CS_CLASSES = hallShelves(['math', 'math', 'grad', 'alembic', 'alembic', 'alembic', 'agora', 'agora', 'herald', 'herald']);
const ENG_CLASSES = englishClasses();
// Software Engineering's six (2026-12-03), taught in the Hall of Computer Science: their
// shelves are on the north gallery, west of Further Reading (the SE bay, below)
const SE_CLASSES = hallShelves(['atheneum', 'atheneum', 'atheneum', 'theater', 'theater', 'theater']);
// which class's shelf stands behind which arch: the basic classes along the west
// wall (south to north), the intermediate north-west and the advanced north-east;
// Further Reading upstairs, at the head of the stair
const BAY_OF = (() => {
  const ids = CS_CLASSES.map((c) => c.id);
  const out = {};
  const west = [...SIDE].reverse(); // south → north
  for (let i = 0; i < 4 && i < ids.length; i++) out[ids[i]] = { wall: 'west', mid: west[i].mid, w: west[i].w };
  for (let i = 0; i < 3 && 4 + i < ids.length; i++) out[ids[4 + i]] = { wall: 'north', mid: NORTH_W[i].mid, w: NORTH_W[i].w };
  for (let i = 0; i < 3 && 7 + i < ids.length; i++) out[ids[7 + i]] = { wall: 'north', mid: NORTH_E[i].mid, w: NORTH_E[i].w };
  out.further = { wall: 'gallery', mid: (L.stair.x0 + L.stair.x1) / 2, w: 2.6 };
  return out;
})();
// The English bay on the gallery: the basic four along the north wall east of Further
// Reading (west → east), the other six down the east wall (north → south); the corner
// between, behind the deep chair, and the east wall's south end are books for anyone.
const ENG_NORTH = { x0: -18.55, x1: -10.6 }; // along the north gallery
const ENG_EAST = { z0: -63.4, z1: -50.6 }; // along the east gallery
// The Software Engineering bay on the gallery: six shelves along the north wall, from
// behind the deep chair in the north-west corner to Further Reading at the stair's head.
const SE_NORTH = { x0: -31.55, x1: -21.45 };
// The plaque atlas's cells (plaqueAtlas): the CS shelves 0–9, Further Reading 10, the two wide
// signs 12 and 13, the English shelves 14–23, the English bay's sign 24, the Software
// Engineering shelves 25–30 and their bay's sign 31.
const ENG_CELL = 14;
const ENG_SIGN = 24;
const SE_CELL = 25;
const SE_SIGN = 31;
// …and since the Quiet Rooms: the sign over their door (32, wide), the study rooms' plates (33, 34), the
// tutors' room's (35) and each tutor's name over their table (36–38, TUTORS[i].table)
const QUIET_SIGN = 32;
const STUDY_PLATE = 33;
const TUTORS_PLATE = 35;
const TUTOR_PLATE = 36;
// (each the whole of their field, as school/tutors.js has it — a plate that left a field out would send a man to the wrong table)
const TUTOR_PLATE_LINE = { ines: 'Math, science, engineering, tech, health, farming', theo: 'Writing, languages, history, communication, the arts', hana: 'Psychology, society, law, business, building, sports' };

// ---------- the rock: the vault and its ceilings ----------

const roughC = (x, z) => (fbm2(x * 0.42 + 13.1, z * 0.42 - 5.3) - 0.45) * 0.55;
const vault = (x) => {
  const u = (x - (L.west + L.east) / 2) / ((L.east - L.west) / 2);
  return L.spring + (L.crown - L.spring) * Math.sqrt(Math.max(0, 1 - u * u));
};
// the nave's vault, and the ceilings over the galleries (a little higher the further from the nave)
const H_NAVE = (x, z) => vault(x) + roughC(x, z);
function H_GAL(x, z) {
  const dx = Math.max(L.west - x, x - L.east, 0);
  const dz = Math.max(L.north - z, 0);
  return L.spring + roughC(x, z) + 0.3 * smoothstep(Math.hypot(dx, dz), 0, 1.6);
}
const inNave = (x, z) => x >= L.west && x <= L.east && z >= L.north;
const H_AT = (x, z) => (inNave(x, z) ? H_NAVE(x, z) : H_GAL(x, z));

const ROCK = [0x9c8b74, 0x8f7e69, 0xa79579, 0x86776a, 0xb09a7c];
const ROCK_TAN = 0xc4a97f; // the paler strata of the sandstone in it

// the samples along x and z that every rock surface shares, so wall meets ceiling vertex for vertex
const evenly = (a, b, step) => {
  const n = Math.max(1, Math.round((b - a) / step));
  return Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n);
};
const NAVE_X = Array.from({ length: 61 }, (_, i) => (L.west + L.east) / 2 - ((L.east - L.west) / 2) * Math.cos((Math.PI * i) / 60)); // thicker toward the springing
const SAMPLES_X = [...evenly(IX0, L.west, 0.42).slice(0, -1), ...NAVE_X, ...evenly(L.east, IX1, 0.42).slice(1)];
const SAMPLES_Z = evenly(IZ0, IZ1, 0.42);
const NAVE_Z = SAMPLES_Z.filter((z) => z > L.north + 1e-6);
const NORTH_Z = [...SAMPLES_Z.filter((z) => z < L.north - 1e-6), L.north];

// ---------- triangle soups: the rock, the books, the glow ----------

const _e1 = new THREE.Vector3();
const _e2 = new THREE.Vector3();
const _n = new THREE.Vector3();
const _v = new THREE.Vector3();
function makeSoup() {
  const pos = [];
  const col = [];
  const uv = [];
  const s = {
    pos,
    col,
    // a triangle; `face`, if given, is the way it must face (its winding is turned to suit)
    tri(a, b, c, color, face) {
      if (face) {
        _e1.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
        _e2.set(c[0] - a[0], c[1] - a[1], c[2] - a[2]);
        _n.crossVectors(_e1, _e2);
        if (_n.x * face[0] + _n.y * face[1] + _n.z * face[2] < 0) [b, c] = [c, b];
      }
      pos.push(a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2]);
      for (let k = 0; k < 3; k++) col.push(color.r, color.g, color.b);
    },
    quad(a, b, c, d, color, face) {
      s.tri(a, b, c, color, face);
      s.tri(a, c, d, color, face);
    },
    // any geometry, placed by a matrix, in one colour
    geo(geometry, color, m4) {
      const g = geometry.index ? geometry.toNonIndexed() : geometry;
      const p = g.attributes.position;
      const c = color.isColor ? color : new THREE.Color(color);
      for (let i = 0; i < p.count; i++) {
        _v.fromBufferAttribute(p, i);
        if (m4) _v.applyMatrix4(m4);
        pos.push(_v.x, _v.y, _v.z);
        col.push(c.r, c.g, c.b);
      }
    },
    get triangles() {
      return pos.length / 9;
    },
    build(material, { cast = false, receive = true, normals = true } = {}) {
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
      geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
      if (uv.length) geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
      if (normals) geo.computeVertexNormals(); // unshared triangles: true face normals
      geo.computeBoundingSphere();
      const m = new THREE.Mesh(geo, material);
      m.castShadow = cast;
      m.receiveShadow = receive;
      return m;
    },
  };
  return s;
}
const M4 = (x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = sx, sz = sx) =>
  new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz, 'YXZ')), new THREE.Vector3(sx, sy, sz));

const _c = new THREE.Color();
const shade = (hex, k) => _c.setHex(hex).multiplyScalar(k).clone();

// A rough face of the rock: a grid across a plane, each point pushed back into
// the rock by a noise and tinted face by face, its edges left true so it meets
// the next face and the ceiling exactly.
//   axis 'x': it runs along x at z = at · 'z': along z at x = at
//   n      the way it faces (into the hall), ±1 along the other axis
//   as     the samples along it · bottom(a), top(a): its foot and its head
//   holes  doorways cut through it: [{ a0, a1, spring, r }] (round-headed); the
//          grid's points inside one are moved out onto its edge
//   burn   true: a quad left out for a hole still draws the two numbers its two triangles would have
//          (rockTint draws one each), so a doorway cut in a face that was built without one leaves every
//          draw of the stream after it as it was (the Quiet Rooms' door, cut in the hall's east rock)
function rockFace(rock, { axis, at, n, as, bottom, top, holes = [], rows = 0.42, seed = 0, rng, burn = false }) {
  const E = 0.08; // the hole's edge stands this far out from the opening (under its dressed frame)
  const maxH = Math.max(...as.map((a) => top(a) - bottom(a)));
  const nv = Math.max(2, Math.round(maxH / rows));
  const pts = [];
  const where = (a, y) => {
    for (const h of holes) {
      const mid = (h.a0 + h.a1) / 2;
      if (y <= h.spring) {
        if (a > h.a0 - E && a < h.a1 + E) return { h, side: a < mid ? 'L' : 'R', snap: [a < mid ? h.a0 - E : h.a1 + E, y] };
      } else {
        const d = Math.hypot(a - mid, y - h.spring);
        if (d < h.r + E) {
          const k = (h.r + E) / Math.max(d, 1e-4);
          return { h, side: 'A', snap: [mid + (a - mid) * k, h.spring + (y - h.spring) * k] };
        }
      }
    }
    return null;
  };
  const holeDist = (a, y) => {
    let best = Infinity;
    for (const h of holes) {
      const mid = (h.a0 + h.a1) / 2;
      const d = y <= h.spring ? Math.max(h.a0 - E - a, a - h.a1 - E, 0) : Math.max(0, Math.hypot(a - mid, y - h.spring) - h.r - E);
      best = Math.min(best, d);
    }
    return best;
  };
  for (let i = 0; i < as.length; i++) {
    const row = [];
    for (let j = 0; j <= nv; j++) {
      const a = as[i];
      const y = bottom(a) + ((top(a) - bottom(a)) * j) / nv;
      const inside = where(a, y);
      let [pa, py] = inside ? inside.snap : [a, y];
      // pushed back into the rock: none at the edges (they meet the next face) or near a doorway
      const edge = Math.min(i, as.length - 1 - i, j, nv - j);
      let d = (fbm2(pa * 0.55 + seed * 7.3, py * 0.62 - seed * 3.1) - 0.38) * 0.5;
      d = Math.max(d, -0.05) * smoothstep(edge, 0, 2) * smoothstep(holeDist(pa, py), 0, 0.7);
      const off = at - n * d;
      row.push({ p: axis === 'x' ? [pa, py, off] : [off, py, pa], inside, a: pa, y: py, d });
    }
    pts.push(row);
  }
  const face = axis === 'x' ? [0, 0, n] : [n, 0, 0];
  for (let i = 0; i < as.length - 1; i++) {
    for (let j = 0; j < nv; j++) {
      const q = [pts[i][j], pts[i + 1][j], pts[i + 1][j + 1], pts[i][j + 1]];
      const ins = q.filter((v) => v.inside);
      const sides = new Set(ins.map((v) => v.side));
      if (ins.length === 4 || (sides.has('L') && sides.has('R'))) {
        if (burn) {
          rng();
          rng();
        }
        continue;
      }
      for (const [x0, x1, x2] of [[0, 1, 2], [0, 2, 3]]) {
        const ay = (q[x0].y + q[x1].y + q[x2].y) / 3;
        const aa = (q[x0].a + q[x1].a + q[x2].a) / 3;
        const dd = (q[x0].d + q[x1].d + q[x2].d) / 3;
        rock.tri(q[x0].p, q[x1].p, q[x2].p, rockTint(aa + seed * 11, ay, dd, rng), face);
      }
    }
  }
}

// a rock face's colour: warm grey, banded with paler sandstone, darker in its hollows and low down
function rockTint(a, y, d, rng) {
  const k = fbm2(a * 0.31, y * 0.9 + 4.2);
  const base = ROCK[Math.min(ROCK.length - 1, Math.floor(k * ROCK.length * 1.2))];
  _c.setHex(base);
  const strata = Math.sin(y * 2.6 + fbm2(a * 0.2, y * 0.2) * 5);
  if (strata > 0.55) _c.lerp(new THREE.Color(ROCK_TAN), 0.45);
  _c.multiplyScalar((0.9 + rng() * 0.16) * (1 - Math.max(0, d) * 0.5) * (y < 1.2 ? 0.88 : 1));
  return _c.clone();
}

// a ceiling of the rock over a grid of samples, facing down
function rockCeiling(rock, { xs, zs, H, hole = null, rng }) {
  const pts = xs.map((x) =>
    zs.map((z) => {
      let px = x;
      let pz = z;
      let inside = false;
      if (hole) {
        const d = Math.hypot(x - hole.x, z - hole.z);
        if (d < hole.r) {
          inside = true;
          const k = hole.r / Math.max(d, 1e-4);
          px = hole.x + (x - hole.x) * k;
          pz = hole.z + (z - hole.z) * k;
        }
      }
      return { p: [px, H(px, pz), pz], inside };
    })
  );
  for (let i = 0; i < xs.length - 1; i++) {
    for (let j = 0; j < zs.length - 1; j++) {
      const q = [pts[i][j], pts[i + 1][j], pts[i + 1][j + 1], pts[i][j + 1]];
      if (q.every((v) => v.inside)) continue;
      for (const [a, b, c] of [[0, 1, 2], [0, 2, 3]]) {
        const cy = (q[a].p[1] + q[b].p[1] + q[c].p[1]) / 3;
        const cx = (q[a].p[0] + q[b].p[0] + q[c].p[0]) / 3;
        const t = rockTint(cx * 1.3, cy * 2 + q[a].p[2] * 0.3, 0.1, rng).multiplyScalar(0.86);
        rock.tri(q[a].p, q[b].p, q[c].p, t, [0, -1, 0]);
      }
    }
  }
}

// ---------- books ----------

const BOOK_COLOURS = [0x7a2e2a, 0x2f4a6a, 0x3d6b3a, 0x9a7a3a, 0x5a3a6a, 0xa8553a, 0x2f7f7a, 0xd7c9a0, 0x6b4a2e, 0x2c3a30, 0x5e2430, 0xb89466, 0x4a5a7a, 0x8a3b2e, 0x3a5a52];
const PAGES = 0xebe1c8;
const GILT = new THREE.Color(0xd8b04a);
const _bm = new THREE.Matrix4();
const _bp = new THREE.Vector3();

// One book standing: w thick (along x), h tall, d deep, its spine facing +z,
// its back corner at the origin of `m4`. Spine, top and both sides — the back
// and the bottom are never seen.
function bookAt(soup, m4, w, h, d, colour, { gilt = 0, all = false } = {}) {
  const P = (x, y, z) => {
    _bp.set(x, y, z).applyMatrix4(m4);
    return [_bp.x, _bp.y, _bp.z];
  };
  const x0 = -w / 2;
  const x1 = w / 2;
  const c = new THREE.Color(colour);
  const side = c.clone().multiplyScalar(0.74);
  const top = new THREE.Color(PAGES).multiplyScalar(0.86 + (colour % 7) * 0.02);
  soup.quad(P(x0, 0, d), P(x1, 0, d), P(x1, h, d), P(x0, h, d), c); // the spine
  soup.quad(P(x0, h, d), P(x1, h, d), P(x1, h, 0), P(x0, h, 0), top); // the top: the pages' edge
  soup.quad(P(x0, 0, 0), P(x0, 0, d), P(x0, h, d), P(x0, h, 0), side);
  soup.quad(P(x1, 0, d), P(x1, 0, 0), P(x1, h, 0), P(x1, h, d), side);
  if (all) {
    soup.quad(P(x1, 0, 0), P(x0, 0, 0), P(x0, h, 0), P(x1, h, 0), side);
    soup.quad(P(x0, 0, 0), P(x1, 0, 0), P(x1, 0, d), P(x0, 0, d), side);
  }
  // gilt bands on the spine: a title's place
  for (let g = 0; g < gilt; g++) {
    const y = h * (0.78 - g * 0.12);
    soup.quad(P(x0 + w * 0.12, y, d + 0.003), P(x1 - w * 0.12, y, d + 0.003), P(x1 - w * 0.12, y + h * 0.05, d + 0.003), P(x0 + w * 0.12, y + h * 0.05, d + 0.003), GILT);
  }
}

// A run of shelf filled with books: from a0 to a1 along the shelf's own x, at
// height y, set back `back` from its front edge. Sets of matching volumes,
// odd ones, now and then a stack lying down, a gap, a book leaning.
function fillShelf(soup, caseM, { a0, a1, y, room, depth, rng }) {
  let a = a0;
  while (a < a1 - 0.06) {
    const r = rng();
    if (r < 0.035) {
      a += 0.05 + rng() * 0.12; // a gap
      continue;
    }
    if (r < 0.085 && a1 - a > 0.34) {
      // a few lying flat, one on another
      const n = 2 + Math.floor(rng() * 3);
      const bw = 0.2 + rng() * 0.08;
      let yy = 0;
      for (let k = 0; k < n; k++) {
        const t = 0.035 + rng() * 0.03;
        _bm.copy(caseM).multiply(M4(a + bw / 2, y + yy, depth - 0.02, 0, (rng() - 0.5) * 0.15, Math.PI / 2));
        // lying: the book's height runs along the shelf, its thickness up
        bookAt(soup, _bm.multiply(M4(t / 2, 0, -0.22)), t, bw, 0.22, BOOK_COLOURS[Math.floor(rng() * BOOK_COLOURS.length)], { all: true });
        yy += t;
      }
      a += bw + 0.02;
      continue;
    }
    // a set of matching volumes, or a single
    const set = rng() < 0.3 ? 3 + Math.floor(rng() * 6) : 1;
    const colour = tone(BOOK_COLOURS[Math.floor(rng() * BOOK_COLOURS.length)], 0.85 + rng() * 0.3);
    const h = Math.min(room - 0.03, 0.2 + rng() * 0.16);
    const w = 0.035 + rng() * 0.045;
    const d = Math.min(depth - 0.05, 0.18 + rng() * 0.08);
    const gilt = rng() < 0.45 ? 1 + Math.floor(rng() * 2) : 0;
    for (let k = 0; k < set && a < a1 - w; k++) {
      const lean = rng() < 0.04 && k === set - 1 ? 0.12 + rng() * 0.2 : 0;
      const hh = set > 1 ? h : Math.min(room - 0.03, 0.2 + rng() * 0.16);
      _bm.copy(caseM).multiply(M4(a + w / 2, y, depth - d - 0.01 - rng() * 0.02, 0, 0, -lean));
      bookAt(soup, _bm, w, hh, d, set > 1 ? colour : tone(BOOK_COLOURS[Math.floor(rng() * BOOK_COLOURS.length)], 0.85 + rng() * 0.3), { gilt });
      a += w + 0.004 + (lean ? 0.1 : 0);
    }
  }
}

// is (x, y, z) where room r is his? (its `holds`, if it has one, else its own box)
export function holdsAt(r, x, y, z) {
  const h = r.holds ?? r;
  return x > h.minX && x < h.maxX && z > h.minZ && z < h.maxZ && y >= h.minY && y < h.maxY;
}

// ---------- the library ----------

export function buildLibrary({ floors, colliders: liveColliders = null, boxes: liveBoxes = null, sound = null } = {}) {
  const rng = makeRng(1838);
  // Everything new since the Quiet Rooms draws from a stream of its own: the old one is the whole hall's
  // look, every book's colour and every stone's shade, and must draw exactly what it always drew.
  const rngA = makeRng(1839);
  const group = new THREE.Group();
  group.name = 'library';
  // everything seen, in one Group the library hides while the player is far off (update); the lamps stay
  // in `group`, lit or not, so the scene's count of lights never changes (no shader is rebuilt)
  const inside = new THREE.Group();
  inside.name = 'library-inside';
  group.add(inside);
  const shell = new THREE.Group(); // stone: the arcades, the gallery, the stair, the vault's ribs (baked)
  const furnish = new THREE.Group(); // shelves and furniture (baked; casts no shadow — the rock keeps the sun out)
  inside.add(shell, furnish);
  const rock = makeSoup();
  const books = makeSoup();
  const glow = makeSoup(); // lamp-glass and flame: unlit, one mesh
  const colliders = [];
  const boxes = [];
  const spots = [];
  const vines = [];
  const lights = [];
  const solid = (minX, maxX, minZ, maxZ, y0 = 0, y1 = 12) => colliders.push({ minX, maxX, minZ, maxZ, y0, y1 });
  const F = L.floor;
  const G = L.gallery;

  // a Group placed and turned in the furnishing, for pieces built in their own frame
  // (facing: the way the frame's +z looks, as player.facing reads it)
  const placed = (parent, x, y, z, facing = 0) => {
    const g = new THREE.Group();
    g.position.set(x, y, z);
    g.rotation.y = facing;
    parent.add(g);
    g.updateMatrix();
    return g;
  };
  const frameM = (x, y, z, facing = 0) => M4(x, y, z, 0, facing, 0);

  // ---------- the floors ----------
  floors.slab({ minX: IX0, maxX: IX1, minZ: IZ0, maxZ: IZ1 - STEPS_IN + 0.8, y: F });
  {
    // the strip along the south wall, where the doors' steps come up into the hall
    const doors = [L.water, L.dry].sort((p, q) => p.x0 - q.x0);
    let x = IX0;
    for (const d of doors) {
      floors.slab({ minX: x, maxX: d.x0, minZ: IZ1 - STEPS_IN + 0.8, maxZ: IZ1, y: F });
      x = d.x1;
    }
    floors.slab({ minX: x, maxX: IX1, minZ: IZ1 - STEPS_IN + 0.8, maxZ: IZ1, y: F });
    for (const d of doors) floors.ramp({ minX: d.x0, maxX: d.x1, minZ: IZ1 - STEPS_IN + 0.8, maxZ: L.z1, axis: 'z', y0: F, y1: d.sill });
  }
  floors.slab({ minX: IX0, maxX: DW, minZ: IZ0, maxZ: IZ1, y: G }); // the west gallery
  floors.slab({ minX: DE, maxX: IX1, minZ: IZ0, maxZ: IZ1, y: G }); // the east gallery
  floors.slab({ minX: DW, maxX: DE, minZ: IZ0, maxZ: DN, y: G }); // the north gallery
  floors.ramp({ minX: L.stair.x0, maxX: L.stair.x1, minZ: L.stair.z0, maxZ: L.stair.z1, axis: 'z', y0: G, y1: F, steps: 16 }); // the grand stair

  // the hall's floor: sandstone flags in courses, each a shade of its own — and along
  // the south wall a last course, broken where the steps come up from the doors
  {
    const FW = 1.2; // a flag's length (along x)
    const FD = 0.8; // …and its depth
    const edge = IZ1 - STEPS_IN + 0.8;
    const flag = (x0, x1, z0, z1) => shell.add(mesh(box(x1 - x0 - 0.03, 0.3, z1 - z0 - 0.03), stoneTone(rng, rng() < 0.18 ? PAVING_DARK : PAVING, 0.045), { x: (x0 + x1) / 2, y: F - 0.15, z: (z0 + z1) / 2 }));
    const course = (z0, z1, k, gaps = []) => {
      const off = k % 2 ? FW / 2 : 0;
      for (let x = IX0 - off; x < IX1 - 0.01; x += FW) {
        let a = Math.max(IX0, x);
        const b = Math.min(IX1, x + FW);
        for (const [g0, g1] of gaps) {
          if (a < g1 && b > g0) {
            if (g0 - a > 0.05) flag(a, g0, z0, z1);
            a = g1;
          }
        }
        if (b - a > 0.05) flag(a, b, z0, z1);
      }
    };
    let k = 0;
    for (let z = IZ0; z < edge - 0.01; z += FD) course(z, Math.min(z + FD, edge), k++);
    course(edge, IZ1, k, [[L.water.x0, L.water.x1], [L.dry.x0, L.dry.x1]]);
    // the steps up from the two doors, through the rock and into the hall
    for (const d of [L.water, L.dry]) {
      const n = 3;
      const z0 = L.z1;
      const z1 = IZ1 - STEPS_IN + 0.8;
      for (let i = 0; i < n; i++) {
        const top = d.sill + ((F - d.sill) * (i + 1)) / n;
        const za = z0 + ((z1 - z0) * i) / n;
        const zb = z0 + ((z1 - z0) * (i + 1)) / n;
        shell.add(mesh(box(d.x1 - d.x0, top + 0.3, Math.abs(zb - za) + 0.01), stoneTone(rng, SAND_LIGHT, 0.03), { x: (d.x0 + d.x1) / 2, y: (top - 0.3) / 2, z: (za + zb) / 2 }));
      }
    }
  }

  // ---------- the rock ----------
  const southTop = (x) => H_AT(x, IZ1);
  rockFace(rock, { axis: 'z', at: IX0, n: 1, as: SAMPLES_Z, bottom: () => F - 0.15, top: (z) => H_GAL(IX0, z), seed: 1, rng });
  // (the east face has the Quiet Rooms' door cut in it: `burn` keeps the stream as it was without one)
  rockFace(rock, { axis: 'z', at: IX1, n: -1, as: SAMPLES_Z, bottom: () => F - 0.15, top: (z) => H_GAL(IX1, z), holes: [QD_HOLE], burn: true, seed: 2, rng });
  const AD = ARCHIVE.door;
  const archiveDoor = { a0: AD.x0, a1: AD.x1, r: (AD.x1 - AD.x0) / 2, spring: AD.spring };
  rockFace(rock, { axis: 'x', at: IZ0, n: 1, as: SAMPLES_X, bottom: () => F - 0.15, top: (x) => H_GAL(x, IZ0), seed: 3, rng, holes: [archiveDoor], burn: true });
  const DOORS = [L.water, L.dry].map((d) => ({ a0: d.x0, a1: d.x1, r: (d.x1 - d.x0) / 2, spring: d.top - (d.x1 - d.x0) / 2 }));
  rockFace(rock, { axis: 'x', at: IZ1, n: -1, as: SAMPLES_X, bottom: () => F - 0.15, top: southTop, holes: DOORS, seed: 4, rng });
  // the ceilings: over the west, east and north galleries, and the nave's vault with the light-well in it
  rockCeiling(rock, { xs: SAMPLES_X.filter((x) => x <= L.west + 1e-6), zs: SAMPLES_Z, H: H_GAL, rng });
  rockCeiling(rock, { xs: SAMPLES_X.filter((x) => x >= L.east - 1e-6), zs: SAMPLES_Z, H: H_GAL, rng });
  rockCeiling(rock, { xs: NAVE_X, zs: NORTH_Z, H: H_GAL, rng });
  rockCeiling(rock, { xs: NAVE_X, zs: [L.north, ...NAVE_Z], H: H_NAVE, hole: L.well, rng });
  // the face over the north gallery where the vault stands higher than its ceiling
  rockFace(rock, { axis: 'x', at: L.north, n: 1, as: NAVE_X, bottom: (x) => H_GAL(x, L.north), top: (x) => H_NAVE(x, L.north), rows: 0.4, seed: 5, rng });
  // the light-well's shaft, up through the rock to the sky
  {
    const W = L.well;
    const seg = 18;
    const rows = 4;
    for (let i = 0; i < seg; i++) {
      for (let j = 0; j < rows; j++) {
        const ring = (k, jj) => {
          const a = (k / seg) * Math.PI * 2;
          const x = W.x + Math.sin(a) * W.r;
          const z = W.z + Math.cos(a) * W.r;
          const y0 = H_NAVE(x, z);
          const y = y0 + ((W.top + 0.05 - y0) * jj) / rows;
          const push = jj > 0 && jj < rows ? (fbm2(a * 2 + 3, y * 1.4) - 0.4) * 0.3 : 0;
          return [x + Math.sin(a) * push, y, z + Math.cos(a) * push];
        };
        const p = [ring(i, j), ring(i + 1, j), ring(i + 1, j + 1), ring(i, j + 1)];
        const mid = [(p[0][0] + p[2][0]) / 2 - W.x, 0, (p[0][2] + p[2][2]) / 2 - W.z];
        const t = rockTint(i * 0.7, p[0][1] * 2, 0.15, rng).multiplyScalar(0.78 + j * 0.05);
        rock.quad(p[0], p[1], p[2], p[3], t, [-mid[0], 0, -mid[2]]);
      }
    }
  }
  // the Quiet Rooms' rock: their four walls (the west one the far face of the hall's east rock, the door cut
  // through it) and their ceiling, sharing samples so that wall meets ceiling vertex for vertex — in the
  // same soup as the hall's, which throws the sun's shadow (it is what keeps the sun out), from their own stream
  {
    const xs = evenly(AX0, AX1, 0.42);
    const zs = evenly(AZ0, AZ1, 0.42);
    const foot = () => F - 0.15;
    rockFace(rock, { axis: 'x', at: AZ0, n: 1, as: xs, bottom: foot, top: (x) => H_A(x, AZ0), seed: 21, rng: rngA });
    rockFace(rock, { axis: 'x', at: AZ1, n: -1, as: xs, bottom: foot, top: (x) => H_A(x, AZ1), seed: 22, rng: rngA });
    rockFace(rock, { axis: 'z', at: AX1, n: -1, as: zs, bottom: foot, top: (z) => H_A(AX1, z), seed: 23, rng: rngA });
    rockFace(rock, { axis: 'z', at: AX0, n: 1, as: zs, bottom: foot, top: (z) => H_A(AX0, z), holes: [QD_HOLE], seed: 24, rng: rngA });
    rockCeiling(rock, { xs, zs, H: H_A, rng: rngA });
  }
  const rockMesh = rock.build(new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true }), { cast: true, receive: true });
  rockMesh.name = 'library-rock';
  inside.add(rockMesh);
  // the rock as walls: to the box's edges, the doors left open
  solid(L.x0, IX0, L.z0, L.z1, -2, 14);
  // the east rock, either side of the Quiet Rooms' door, and over it
  solid(IX1, L.x1, L.z0, QD.z0, -2, 14);
  solid(IX1, L.x1, QD.z1, L.z1, -2, 14);
  solid(IX1, L.x1, QD.z0, QD.z1, QD.top, 14);
  for (const [x0, x1, y0] of [[L.x0, AD.x0, -2], [AD.x1, L.x1, -2], [AD.x0, AD.x1, archiveDoor.spring + archiveDoor.r]]) {
    solid(x0, x1, L.z0, IZ0, y0, 14);
    boxes.push({ minX: x0, maxX: x1, minY: y0, maxY: 14, minZ: L.z0, maxZ: IZ0 });
  }
  roundHead(shell, { at: AD.z, a0: AD.x0, a1: AD.x1, top: archiveDoor.spring + archiveDoor.r, t: 0.37, J: 0.2, rng: rngA });
  {
    let x = L.x0;
    for (const d of [L.water, L.dry]) {
      solid(x, d.x0, IZ1, L.z1, -2, 14);
      boxes.push({ minX: x, maxX: d.x0, minY: -1, maxY: 14, minZ: IZ1, maxZ: L.z1 });
      boxes.push({ minX: d.x0, maxX: d.x1, minY: d.top + 0.6, maxY: 14, minZ: IZ1, maxZ: L.z1 });
      x = d.x1;
    }
    solid(x, L.x1, IZ1, L.z1, -2, 14);
    boxes.push({ minX: x, maxX: L.x1, minY: -1, maxY: 14, minZ: IZ1, maxZ: L.z1 });
  }
  boxes.push({ minX: L.x0, maxX: IX0, minY: -1, maxY: 14, minZ: L.z0, maxZ: L.z1 });
  boxes.push({ minX: IX1, maxX: L.x1, minY: -1, maxY: 14, minZ: L.z0, maxZ: QD.z0 });
  boxes.push({ minX: IX1, maxX: L.x1, minY: -1, maxY: 14, minZ: QD.z1, maxZ: L.z1 });
  boxes.push({ minX: IX1, maxX: L.x1, minY: QD.top + 0.6, maxY: 14, minZ: QD.z0, maxZ: QD.z1 }); // (over the door: the south doors' rule)

  // ---------- the doorways: dressed sandstone arches in the rock ----------
  for (const d of DOORS) {
    const depth = L.t + 0.25; // through the rock, and standing a little proud of it inside
    const zc = L.z1 - depth / 2;
    const J = 0.55;
    const mid = (d.a0 + d.a1) / 2;
    const foot = L.dry.x0 === d.a0 ? L.dry.sill : L.water.sill;
    for (const [x0, x1] of [[d.a0 - J, d.a0], [d.a1, d.a1 + J]]) {
      shell.add(mesh(box(x1 - x0, d.spring - foot + 0.3, depth), stoneTone(rng, SAND_LIGHT, 0.03), { x: (x0 + x1) / 2, y: (d.spring + foot - 0.3) / 2, z: zc }));
      shell.add(mesh(box(x1 - x0 + 0.12, 0.2, depth + 0.1), SAND_DARK, { x: (x0 + x1) / 2, y: d.spring, z: zc })); // the impost
      solid(x0, x1, L.z1 - depth, L.z1, -1, d.spring + 0.2);
    }
    // the voussoirs, through the rock: their inner edges make the arch's soffit
    const n = d.r > 1.5 ? 13 : 9;
    for (let i = 0; i < n; i++) {
      const a0 = (Math.PI * i) / n;
      const a1 = (Math.PI * (i + 1)) / n;
      const pts = [];
      for (const a of [a0, a1]) {
        for (const rr of [d.r, d.r + J]) {
          const x = mid - Math.cos(a) * rr;
          const y = d.spring + Math.sin(a) * rr;
          pts.push([x, y, L.z1 + 0.01], [x, y, L.z1 - depth]);
        }
      }
      const key = i === (n - 1) / 2;
      if (key) {
        const am = (a0 + a1) / 2;
        for (const z of [L.z1 + 0.01, L.z1 - depth - 0.08]) pts.push([mid - Math.cos(am) * (d.r + J + 0.12) - 0.12, d.spring + Math.sin(am) * (d.r + J + 0.12), z], [mid - Math.cos(am) * (d.r + J + 0.12) + 0.12, d.spring + Math.sin(am) * (d.r + J + 0.12), z]);
      }
      shell.add(mesh(hull(pts), key ? SAND_LIGHT : stoneTone(rng, i % 2 ? SAND_LIGHT : SAND, 0.03)));
    }
  }

  // ---------- the arcades, and the gallery they hold up ----------
  const raise = (opts) => arcade(shell, boxes, colliders, { rng, t: L.arcadeT, y0: F - 0.3, y1: L.deck, top: ARCH_TOP, ...opts });
  raise({ axis: 'z', at: L.west, from: L.north - AT, to: IZ1, bays: SIDE });
  raise({ axis: 'z', at: L.east, from: L.north - AT, to: IZ1, bays: SIDE });
  raise({ axis: 'x', at: L.north, from: DW, to: DE, bays: [...NORTH_W, ...NORTH_E] });
  // the imposts the arches spring from, and a plinth along the piers' feet
  for (const [axis, at, list, from, to] of [['z', L.west, SIDE, L.north - AT, IZ1], ['z', L.east, SIDE, L.north - AT, IZ1], ['x', L.north, [...NORTH_W, ...NORTH_E], DW, DE]]) {
    let a = from;
    for (const b of [...list].sort((p, q) => p.a0 - q.a0)) {
      const spring = ARCH_TOP - b.w / 2;
      const len = b.a0 - a;
      if (len > 0.05) {
        const midA = (a + b.a0) / 2;
        shell.add(axis === 'z' ? mesh(box(L.arcadeT + 0.16, 0.18, len + 0.1), SAND_LIGHT, { x: at, y: spring, z: midA }) : mesh(box(len + 0.1, 0.18, L.arcadeT + 0.16), SAND_LIGHT, { x: midA, y: spring, z: at }));
        shell.add(axis === 'z' ? mesh(box(L.arcadeT + 0.14, 0.22, len + 0.08), SAND_DARK, { x: at, y: F + 0.11, z: midA }) : mesh(box(len + 0.08, 0.22, L.arcadeT + 0.14), SAND_DARK, { x: midA, y: F + 0.11, z: at }));
      }
      a = b.a1;
    }
    if (to - a > 0.05) {
      const spring = ARCH_TOP - list[0].w / 2;
      const midA = (a + to) / 2;
      shell.add(axis === 'z' ? mesh(box(L.arcadeT + 0.16, 0.18, to - a + 0.1), SAND_LIGHT, { x: at, y: spring, z: midA }) : mesh(box(to - a + 0.1, 0.18, L.arcadeT + 0.16), SAND_LIGHT, { x: midA, y: spring, z: at }));
      shell.add(axis === 'z' ? mesh(box(L.arcadeT + 0.14, 0.22, to - a + 0.08), SAND_DARK, { x: at, y: F + 0.11, z: midA }) : mesh(box(to - a + 0.08, 0.22, L.arcadeT + 0.14), SAND_DARK, { x: midA, y: F + 0.11, z: at }));
    }
    // the band at the gallery's edge
    course(shell, { axis, at, from: axis === 'z' ? from : DW - 0.12, to: axis === 'z' ? to : DE + 0.12, y: L.deck + 0.14, h: 0.4, t: L.arcadeT + 0.24, color: SAND_LIGHT });
  }
  // the gallery's decks: a slab, oak boards along it, beams across under it
  const deck = (minX, maxX, minZ, maxZ, long) => {
    shell.add(mesh(box(maxX - minX, 0.26, maxZ - minZ), SAND_DEEP, { x: (minX + maxX) / 2, y: L.deck + 0.13, z: (minZ + maxZ) / 2 }));
    const across = long === 'z' ? maxX - minX : maxZ - minZ;
    const run = long === 'z' ? maxZ - minZ : maxX - minX;
    const n = Math.max(1, Math.round(across / 0.36));
    for (let i = 0; i < n; i++) {
      const o = (across * (i + 0.5)) / n;
      const c = stoneTone(rng, i % 3 ? OAK : tone(OAK, 1.1), 0.05);
      shell.add(long === 'z'
        ? mesh(box(across / n - 0.02, 0.04, run), c, { x: minX + o, y: G - 0.02, z: (minZ + maxZ) / 2 })
        : mesh(box(run, 0.04, across / n - 0.02), c, { x: (minX + maxX) / 2, y: G - 0.02, z: minZ + o }));
    }
    for (let o = 0.8; o < run - 0.3; o += 1.65) {
      shell.add(long === 'z'
        ? mesh(box(across, 0.26, 0.24), OAK_DARK, { x: (minX + maxX) / 2, y: L.deck - 0.12, z: minZ + o })
        : mesh(box(0.24, 0.26, across), OAK_DARK, { x: minX + o, y: L.deck - 0.12, z: (minZ + maxZ) / 2 }));
    }
    boxes.push({ minX, maxX, minY: L.deck - 0.25, maxY: G, minZ, maxZ });
  };
  deck(IX0, DW, IZ0, IZ1, 'z');
  deck(DE, IX1, IZ0, IZ1, 'z');
  deck(DW, DE, IZ0, DN, 'x');

  // the columns on the gallery's edge, from the gallery up to the vault, and the architrave they carry
  const columnAt = (x, z) => {
    shell.add(mesh(box(0.56, 0.2, 0.56), SAND_DARK, { x, y: G + 0.1, z }));
    shell.add(mesh(new THREE.CylinderGeometry(0.2, 0.24, L.spring - G - 0.55, 8), stoneTone(rng, SAND_LIGHT, 0.03), { x, y: G + 0.2 + (L.spring - G - 0.55) / 2, z }));
    shell.add(mesh(new THREE.CylinderGeometry(0.34, 0.22, 0.3, 8), SAND_LIGHT, { x, y: L.spring - 0.45, z }));
    shell.add(mesh(box(0.6, 0.14, 0.6), SAND_LIGHT, { x, y: L.spring - 0.24, z }));
    colliders.push({ x, z, r: 0.3, y0: G - 0.1, y1: L.spring });
  };
  for (const z of PIERS_Z) {
    columnAt(L.west, z);
    columnAt(L.east, z);
  }
  for (const x of PIERS_X.slice(1, -1)) columnAt(x, L.north);
  for (const [axis, at, from, to] of [['z', L.west, IZ1, L.north - 0.3], ['z', L.east, IZ1, L.north - 0.3], ['x', L.north, L.west - 0.3, L.east + 0.3]]) {
    const len = Math.abs(to - from);
    const mid = (from + to) / 2;
    shell.add(axis === 'z' ? mesh(box(0.5, 0.6, len), SAND_LIGHT, { x: at, y: L.spring, z: mid }) : mesh(box(len, 0.6, 0.5), SAND_LIGHT, { x: mid, y: L.spring, z: at }));
    shell.add(axis === 'z' ? mesh(box(0.62, 0.12, len), SAND_DARK, { x: at, y: L.spring - 0.3, z: mid }) : mesh(box(len, 0.12, 0.62), SAND_DARK, { x: mid, y: L.spring - 0.3, z: at }));
  }
  // the balustrades along the gallery's edge, between the columns
  const rail = (axis, at, from, to) => {
    if (to - from < 0.2) return;
    balustrade(furnish, { axis, at, from, to, y: G, rng });
    colliders.push(axis === 'z' ? { minX: at - 0.18, maxX: at + 0.18, minZ: from, maxZ: to, y0: G - 0.1, y1: G + 1.2 } : { minX: from, maxX: to, minZ: at - 0.18, maxZ: at + 0.18, y0: G - 0.1, y1: G + 1.2 });
    boxes.push(axis === 'z' ? { minX: at - 0.16, maxX: at + 0.16, minY: G, maxY: G + 1.05, minZ: from, maxZ: to } : { minX: from, maxX: to, minY: G, maxY: G + 1.05, minZ: at - 0.16, maxZ: at + 0.16 });
  };
  {
    const zs = [...PIERS_Z].sort((p, q) => p - q);
    for (let i = 0; i < zs.length - 1; i++) {
      rail('z', L.west + 0.08, zs[i] + 0.26, zs[i + 1] - 0.26);
      rail('z', L.east - 0.08, zs[i] + 0.26, zs[i + 1] - 0.26);
    }
    rail('z', L.west + 0.08, zs[zs.length - 1] + 0.26, IZ1);
    rail('z', L.east - 0.08, zs[zs.length - 1] + 0.26, IZ1);
    const xs = [...PIERS_X].sort((p, q) => p - q);
    for (let i = 0; i < xs.length - 1; i++) {
      const from = xs[i] + 0.26;
      const to = xs[i + 1] - 0.26;
      if (from < L.stair.x1 && to > L.stair.x0) continue; // the stair comes up here
      rail('x', L.north + 0.08, from, to);
    }
  }

  // ---------- the grand stair ----------
  {
    const S = L.stair;
    const n = 16;
    const run = (S.z1 - S.z0) / n;
    for (let i = 0; i < n; i++) {
      const top = F + ((G - F) * (i + 1)) / n;
      const za = S.z1 - run * i;
      shell.add(mesh(box(S.x1 - S.x0, top - F + 0.32, run + 0.01), stoneTone(rng, SAND_LIGHT, 0.03), { x: (S.x0 + S.x1) / 2, y: (top + F - 0.32) / 2, z: za - run / 2 }));
      // a teal runner up the middle
      shell.add(mesh(box(1.3, 0.02, run + 0.012), i % 2 ? CLOTH_TEAL : tone(CLOTH_TEAL, 0.94), { x: (S.x0 + S.x1) / 2, y: top + 0.01, z: za - run / 2, shadow: false }));
    }
    // its sides: a wall of stone sloping up with the flight, balusters and a rail along its top
    const topAt = (z) => F + ((G - F) * (S.z1 - z)) / (S.z1 - S.z0); // the treads' line
    for (const x of [S.x0 - 0.16, S.x1 + 0.16]) {
      const za = S.z1 + 0.1;
      const zb = S.z0;
      const w = [];
      for (const z of [za, zb]) for (const dx of [-0.16, 0.16]) w.push([x + dx, F - 0.3, z], [x + dx, topAt(Math.min(z, S.z1)) + 0.22, z]);
      shell.add(mesh(hull(w), stoneTone(rng, SAND, 0.02)));
      const cap = [];
      for (const z of [za, zb]) for (const dx of [-0.19, 0.19]) for (const dy of [0.82, 0.95]) cap.push([x + dx, topAt(Math.min(z, S.z1)) + dy, z]);
      shell.add(mesh(hull(cap), SAND_LIGHT));
      const band = [];
      for (const z of [za, zb]) for (const dx of [-0.18, 0.18]) for (const dy of [0.17, 0.27]) band.push([x + dx, topAt(Math.min(z, S.z1)) + dy, z]);
      shell.add(mesh(hull(band), SAND_LIGHT));
      for (let bz = S.z1 - 0.15; bz > S.z0 + 0.1; bz -= 0.34) {
        shell.add(mesh(new THREE.CylinderGeometry(0.055, 0.08, 0.56, 5), SAND_LIGHT, { x, y: topAt(bz) + 0.55, z: bz }));
      }
      solid(x - 0.2, x + 0.2, S.z0, S.z1, -1, G + 1.15);
      boxes.push({ minX: x - 0.16, maxX: x + 0.16, minY: F, maxY: G, minZ: S.z0, maxZ: S.z1 - 1.0 });
    }
    // the newels at its foot, with a brass ball each
    for (const x of [S.x0 - 0.16, S.x1 + 0.16]) {
      shell.add(mesh(box(0.46, 1.35, 0.46), SAND_LIGHT, { x, y: F + 0.67, z: S.z1 + 0.1 }));
      shell.add(mesh(box(0.54, 0.12, 0.54), SAND_DARK, { x, y: F + 1.36, z: S.z1 + 0.1 }));
      shell.add(mesh(new THREE.SphereGeometry(0.2, 8, 5), BRASS, { x, y: F + 1.55, z: S.z1 + 0.1 }));
      colliders.push({ x, z: S.z1 + 0.1, r: 0.32, y0: -1, y1: F + 1.6 });
    }
  }

  // ---------- the vault: ribs of dressed stone across the nave, round the tympanum, along the south wall ----------
  const ribArc = (z, zw = 0.42, depth = 0.34, faceZ = null) => {
    const cx = (L.west + L.east) / 2;
    const a = (L.east - L.west) / 2;
    const b = L.crown - L.spring;
    const n = 22;
    for (let i = 0; i < n; i++) {
      const pts = [];
      for (const t of [Math.PI - (Math.PI * i) / n, Math.PI - (Math.PI * (i + 1)) / n]) {
        const x = cx + a * Math.cos(t);
        const y = L.spring + b * Math.sin(t);
        const nx = -b * Math.cos(t);
        const ny = -a * Math.sin(t);
        const nl = Math.hypot(nx, ny) || 1;
        const [ix, iy] = [x + (nx / nl) * depth, y + (ny / nl) * depth];
        const [ox, oy] = [x - (nx / nl) * 0.25, y - (ny / nl) * 0.25];
        for (const zz of faceZ ? [faceZ, z] : [z - zw / 2, z + zw / 2]) pts.push([ix, iy, zz], [ox, oy, zz]);
      }
      shell.add(mesh(hull(pts), i % 2 ? SAND_LIGHT : stoneTone(rng, SAND_LIGHT, 0.04)));
    }
  };
  for (const z of RIBS_Z) ribArc(z);
  ribArc(IZ1 - 0.3, 0, 0.3, IZ1 + 0.02); // along the south wall, over the water gate
  ribArc(L.north + 0.3, 0, 0.3, L.north - 0.02); // round the tympanum over the north gallery
  // the light-well's rim: a ring of dressed stones in the vault
  {
    const W = L.well;
    const n = 16;
    for (let i = 0; i < n; i++) {
      const a0 = (i / n) * Math.PI * 2;
      const a1 = ((i + 1) / n) * Math.PI * 2;
      const pts = [];
      for (const a of [a0, a1]) {
        for (const r of [W.r - 0.06, W.r + 0.38]) {
          const x = W.x + Math.sin(a) * r;
          const z = W.z + Math.cos(a) * r;
          const y = H_NAVE(W.x + Math.sin(a) * W.r, W.z + Math.cos(a) * W.r);
          pts.push([x, y - 0.3, z], [x, y + 0.25, z]);
        }
      }
      shell.add(mesh(hull(pts), stoneTone(rng, SAND_LIGHT, 0.03)));
    }
  }

  // ---------- the great astrolabe on the tympanum, over the head of the stair ----------
  const astro = new THREE.Group(); // its rete turns, slowly
  {
    const cx = (L.stair.x0 + L.stair.x1) / 2;
    const cy = 9.0;
    const cz = L.north + 0.08;
    const R = 0.86;
    const A = placed(shell, cx, cy, cz, 0);
    A.add(mesh(new THREE.CylinderGeometry(R + 0.1, R + 0.1, 0.08, 24), BRASS, { rx: Math.PI / 2, z: 0.02 }));
    A.add(mesh(new THREE.CylinderGeometry(R - 0.04, R - 0.04, 0.1, 24), 0x1e3a3c, { rx: Math.PI / 2, z: 0.04 }));
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      const long = i % 6 === 0;
      A.add(mesh(box(long ? 0.05 : 0.03, long ? 0.16 : 0.09, 0.03), CLOTH_GOLD, { x: Math.sin(a) * (R - 0.12), y: Math.cos(a) * (R - 0.12), z: 0.1, rz: -a }));
    }
    A.add(mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.06, 12), CLOTH_GOLD, { rx: Math.PI / 2, z: 0.1 })); // the sun at its heart
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      A.add(mesh(box(0.07, 0.3, 0.03), CLOTH_GOLD, { x: Math.sin(a) * 0.32, y: Math.cos(a) * 0.32, z: 0.1, rz: -a }));
    }
    // the rete: a ring and a star of pointers, its own Group so it can turn
    astro.position.set(cx, cy, cz + 0.16);
    astro.add(mesh(new THREE.TorusGeometry(R * 0.66, 0.028, 4, 28), BRASS));
    astro.add(mesh(new THREE.TorusGeometry(R * 0.42, 0.02, 4, 24), BRASS, { x: R * 0.16 }));
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + 0.3;
      astro.add(mesh(box(0.025, R * 0.72, 0.025), BRASS, { x: Math.sin(a) * R * 0.36, y: Math.cos(a) * R * 0.36, rz: -a }));
      astro.add(mesh(new THREE.ConeGeometry(0.04, 0.12, 4), CLOTH_GOLD, { x: Math.sin(a) * R * 0.76, y: Math.cos(a) * R * 0.76, rz: -a }));
    }
    bake(astro);
    // banners either side, on the tympanum
    banner(shell, { x: cx - 3.0, z: L.north + 0.02, y: 9.45, face: 'pz', h: 1.25, w: 0.72 });
    banner(shell, { x: cx + 3.0, z: L.north + 0.02, y: 9.45, face: 'pz', h: 1.25, w: 0.72 });
  }

  // ---------- bookcases ----------
  // A bookcase against a wall, in its own frame: its back at z 0, facing +z,
  // w wide, from y0 up h. Returns its frame's matrix (for whatever else is set on it).
  const SHELF_GAP = 0.44;
  // (`soup`: the books' mesh they go into — the Quiet Rooms' have one of their own, so the hall's is drawn as it was)
  function bookcase(x, y0, z, facing, { w, h, depth = 0.46, crown = true, rngB = rng, soup = books } = {}) {
    const m = frameM(x, y0, z, facing);
    const C = placed(furnish, x, y0, z, facing);
    const wood = stoneTone(rngB, OAK, 0.05);
    C.add(mesh(box(w, h, 0.05), OAK_DARK, { y: h / 2, z: 0.03 })); // the back
    for (const s of [-1, 1]) C.add(mesh(box(0.08, h, depth), wood, { x: (s * (w - 0.08)) / 2, y: h / 2, z: depth / 2 }));
    C.add(mesh(box(w, 0.14, depth + 0.03), tone(wood, 0.8), { y: 0.07, z: depth / 2 })); // the plinth
    if (crown) {
      C.add(mesh(box(w + 0.12, 0.1, depth + 0.1), wood, { y: h + 0.05, z: depth / 2 + 0.02 }));
      C.add(mesh(box(w + 0.04, 0.16, depth + 0.04), tone(wood, 0.85), { y: h - 0.08, z: depth / 2 }));
    }
    const top = h - (crown ? 0.18 : 0.05);
    const n = Math.max(1, Math.floor((top - 0.14) / SHELF_GAP));
    const gap = (top - 0.14) / n;
    for (let i = 0; i < n; i++) {
      const sy = 0.14 + gap * i;
      if (i > 0) C.add(mesh(box(w - 0.12, 0.035, depth - 0.02), wood, { y: sy, z: depth / 2 }));
      fillShelf(soup, m, { a0: -w / 2 + 0.09, a1: w / 2 - 0.09, y: sy + 0.018, room: gap - 0.04, depth, rng: rngB });
    }
    return m;
  }
  // a rolling ladder against a bookcase (in the case's frame, at `a` along it), with its brass rail
  function ladder(x, y0, z, facing, { a = 0, h, w }) {
    const C = placed(furnish, x, y0, z, facing);
    C.add(mesh(box(w, 0.035, 0.035), BRASS, { y: h - 0.25, z: 0.5 }));
    const lean = 0.22;
    const len = h - 0.2;
    const foot = 0.5 + len * Math.sin(lean);
    for (const s of [-0.24, 0.24]) C.add(mesh(box(0.05, len, 0.06), OAK, { x: a + s, y: (len * Math.cos(lean)) / 2, z: (foot + 0.5) / 2, rx: -lean }));
    const rungs = Math.floor(len / 0.32);
    for (let i = 1; i <= rungs; i++) {
      const k = i / (rungs + 1);
      C.add(mesh(box(0.48, 0.035, 0.04), tone(OAK, 0.9), { x: a, y: len * k * Math.cos(lean), z: foot - (foot - 0.5) * k }));
    }
  }

  // ---------- the class shelves, behind the arches ----------
  const levelColour = { basic: CLOTH_TEAL, intermediate: CLOTH_GOLD, advanced: 0x7a2f3a };
  const shelfPlaques = []; // { cell, x, y, z, facing, w, h } — drawn from the plaque atlas
  const caseH = L.deck - F - 0.18;
  CS_CLASSES.forEach((c, i) => {
    const b = BAY_OF[c.id];
    if (!b) return; // a class with no arch of its own has no shelf here
    const w = Math.min(2.3, b.w - 0.25);
    let x;
    let z;
    let facing;
    let spot;
    let arch;
    if (b.wall === 'west') {
      x = IX0 + 0.1;
      z = b.mid;
      facing = Math.PI / 2;
      spot = { x: IX0 + 1.55, z: b.mid };
      arch = { x: L.west + AT + 0.025, z: b.mid, facing: Math.PI / 2 };
    } else {
      x = b.mid;
      z = IZ0 + 0.1;
      facing = 0;
      spot = { x: b.mid, z: IZ0 + 1.55 };
      arch = { x: b.mid, z: L.north + AT + 0.025, facing: 0 };
    }
    const m = bookcase(x, F, z, facing, { w, h: caseH });
    if (i === 1 || i === 5 || i === 8) ladder(x, F, z, facing, { a: w * 0.22, h: caseH, w });
    // the class's colour, a cloth hung at the top of its case, and its plaque on the crown
    const C = placed(furnish, x, F, z, facing);
    C.add(mesh(box(w * 0.86, 0.05, 0.03), levelColour[c.level], { y: caseH - 0.3, z: 0.5 }));
    shelfPlaques.push({ cell: i, m: m.clone().multiply(M4(0, caseH - 0.15, 0.55)), w: 1.0, h: 0.25 });
    // …and on the arcade, over the arch
    shelfPlaques.push({ cell: i, m: frameM(arch.x, ARCH_TOP + 0.37, arch.z, arch.facing), w: 1.2, h: 0.3 });
    // the shelf stands before the rock: the case is solid
    if (b.wall === 'west') {
      solid(IX0, IX0 + 0.62, b.mid - w / 2 - 0.05, b.mid + w / 2 + 0.05, -1, L.deck);
      boxes.push({ minX: IX0, maxX: IX0 + 0.55, minY: F, maxY: L.deck, minZ: b.mid - w / 2, maxZ: b.mid + w / 2 });
    } else {
      solid(b.mid - w / 2 - 0.05, b.mid + w / 2 + 0.05, IZ0, IZ0 + 0.62, -1, L.deck);
      boxes.push({ minX: b.mid - w / 2, maxX: b.mid + w / 2, minY: F, maxY: L.deck, minZ: IZ0, maxZ: IZ0 + 0.55 });
    }
    spots.push({ id: `shelf:${c.id}`, kind: 'shelf', shelf: c.shelf, hall: c.hall, label: `browse the shelves — ${c.code}`, x: spot.x, y: F, z: spot.z, radius: 1.3 });
  });
  // the rest of the ground floor's walls under the gallery: a case behind the stair,
  // and wall lamps on the rock between the bays
  bookcase(-20, F, IZ0 + 0.1, 0, { w: 3.6, h: caseH });
  solid(-21.9, -18.1, IZ0, IZ0 + 0.62, -1, L.deck);
  const sconce = (x, y, z, facing) => {
    const S = placed(furnish, x, y, z, facing);
    S.add(mesh(box(0.1, 0.3, 0.06), BRASS, { z: 0.03 }));
    S.add(mesh(box(0.04, 0.04, 0.3), BRASS, { y: -0.05, z: 0.17 }));
    S.add(mesh(new THREE.CylinderGeometry(0.1, 0.07, 0.06, 6), BRASS, { y: -0.08, z: 0.32 }));
    glow.geo(new THREE.CylinderGeometry(0.075, 0.09, 0.2, 6), 0xffd48a, frameM(x, y, z, facing).multiply(M4(0, 0.06, 0.32)));
    glow.geo(new THREE.ConeGeometry(0.03, 0.08, 5), 0xfff2c0, frameM(x, y, z, facing).multiply(M4(0, 0.13, 0.32)));
  };
  for (const z of RIBS_Z) sconce(IX0 + 0.08, F + 2.55, z, Math.PI / 2);
  for (const x of [PIERS_X[1], PIERS_X[2], PIERS_X[5], PIERS_X[6]]) sconce(x, F + 2.55, IZ0 + 0.08, 0);

  // ---------- the window seat by the water gate, looking out at the falls ----------
  {
    const cx = -25.4;
    const cz = -50.35;
    const R = 1.45;
    const toGate = Math.atan2(-20 - cx, IZ1 + 0.4 - cz); // the way out to the falls
    const n = 9;
    const spread = Math.PI * 1.22;
    furnish.add(mesh(new THREE.CylinderGeometry(R + 0.5, R + 0.5, 0.12, 20), SAND_DARK, { x: cx, y: F + 0.06, z: cz })); // a low dais
    for (let i = 0; i < n; i++) {
      const a = toGate + Math.PI - spread / 2 + (spread * (i + 0.5)) / n;
      const x = cx + Math.sin(a) * R;
      const z = cz + Math.cos(a) * R;
      const seg = (2 * R * Math.sin(spread / n / 2)) * 1.08;
      const S = placed(furnish, x, F + 0.12, z, a + Math.PI);
      S.add(mesh(box(seg, 0.24, 0.5), SAND_LIGHT, { y: 0.12, z: -0.05 })); // facing in: the seat's front to +z
      S.add(mesh(box(seg, 0.08, 0.46), i % 2 ? CLOTH_TEAL : tone(CLOTH_TEAL, 0.9), { y: 0.28, z: -0.04 }));
      S.add(mesh(box(seg, 0.7, 0.16), SAND, { y: 0.35, z: -0.33 }));
      S.add(mesh(box(seg * 0.8, 0.36, 0.1), i % 3 === 1 ? CLOTH_GOLD : tone(CLOTH_TEAL, 1.12), { y: 0.5, z: -0.2, rx: -0.2 })); // cushions against the back
    }
    // a little round table at its heart: a pot of tea and a book left open
    furnish.add(mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.05, 12), OAK, { x: cx, y: F + 0.54, z: cz }));
    furnish.add(mesh(new THREE.CylinderGeometry(0.06, 0.12, 0.42, 8), OAK_DARK, { x: cx, y: F + 0.33, z: cz }));
    furnish.add(mesh(new THREE.SphereGeometry(0.09, 8, 5), 0xe9e1cf, { x: cx + 0.12, y: F + 0.64, z: cz - 0.08 }));
    furnish.add(mesh(box(0.04, 0.04, 0.09), 0xe9e1cf, { x: cx + 0.2, y: F + 0.65, z: cz - 0.08 }));
    openBook(furnish, cx - 0.1, F + 0.57, cz + 0.08, toGate, 0x2f4a6a);
    colliders.push({ x: cx, z: cz, r: R + 0.32, y0: -1, y1: F + 1.2 });
    floorLamp(furnish, glow, cx - Math.sin(toGate) * (R + 0.45), F, cz - Math.cos(toGate) * (R + 0.45) - 0.2, colliders);
    // ferns either side of the steps up from the water gate
    for (const x of [L.water.x0 - 0.95, L.water.x1 + 0.95]) {
      flowerPot(furnish, { x, y: F, z: IZ1 - 0.75, r: 0.36, bloom: 0x5f9a45, rng });
      colliders.push({ x, z: IZ1 - 0.75, r: 0.4, y0: -1, y1: F + 1.2 });
    }
  }

  const readers = createReaders();
  // ---------- the reading tables ----------
  for (const tx of [-25.6, -14.4]) {
    const z0 = -60.5;
    const z1 = -54.5;
    const T = placed(furnish, tx, F, (z0 + z1) / 2, 0);
    const len = z1 - z0;
    T.add(mesh(box(1.25, 0.08, len), OAK, { y: 0.6 }));
    T.add(mesh(box(1.1, 0.1, len - 0.3), OAK_DARK, { y: 0.52 }));
    for (const dz of [-len / 2 + 0.3, 0, len / 2 - 0.3]) {
      T.add(mesh(box(0.9, 0.48, 0.12), tone(OAK, 0.85), { y: 0.26, z: dz }));
      T.add(mesh(box(1.0, 0.08, 0.3), OAK_DARK, { y: 0.04, z: dz }));
    }
    furnish.add(mesh(box(2.6, 0.02, len + 1.2), CLOTH_GOLD, { x: tx, y: F + 0.01, z: (z0 + z1) / 2, shadow: false }));
    furnish.add(mesh(box(2.4, 0.025, len + 1.0), 0x7a2f3a, { x: tx, y: F + 0.015, z: (z0 + z1) / 2, shadow: false }));
    for (let k = 0; k < 4; k++) {
      const z = z0 + (len * (k + 0.5)) / 4;
      for (const s of [-1, 1]) {
        const x = tx + s * 0.88;
        const cz = z + (rng() - 0.5) * 0.15;
        const facing = -s * Math.PI / 2;
        chair(furnish, x, F, cz, facing, rng);
        if (k === 1 && s === -1 || k === 3 && s === 1) {
          readers.sit(inside, x, F, cz, facing);
          openBook(furnish, x - s * 0.5, F + 0.64, cz, facing, BOOK_COLOURS[k]);
        } else if (s === 1 && k === 0 || s === -1 && k === 2) {
          bookPile(books, x - s * 0.5, F + 0.64, cz, rng);
        }
      }
    }
    for (const dz of [-2.0, 0, 2.0]) tableLamp(furnish, glow, tx, F + 0.64, (z0 + z1) / 2 + dz);
    colliders.push({ minX: tx - 1.0, maxX: tx + 1.0, minZ: z0 - 0.05, maxZ: z1 + 0.05, y0: -1, y1: F + 0.9 });
  }
  // the central aisle's runner, from the water gate to the stair
  furnish.add(mesh(box(2.0, 0.02, 6.6), CLOTH_GOLD, { x: -20, y: F + 0.01, z: -52.95, shadow: false }));
  furnish.add(mesh(box(1.8, 0.025, 6.4), CLOTH_TEAL, { x: -20, y: F + 0.015, z: -52.95, shadow: false }));
  // the globe and the lectern at the stair's foot
  {
    const gx = -23.05;
    const gz = -56.2;
    furnish.add(mesh(new THREE.CylinderGeometry(0.28, 0.36, 0.1, 10), OAK_DARK, { x: gx, y: F + 0.05, z: gz }));
    furnish.add(mesh(new THREE.CylinderGeometry(0.05, 0.08, 0.7, 6), OAK, { x: gx, y: F + 0.45, z: gz }));
    const globe = placed(furnish, gx, F + 1.15, gz, 0.5);
    globe.add(mesh(new THREE.TorusGeometry(0.47, 0.025, 4, 24), BRASS, { rz: 0.41 }));
    const ball = new THREE.IcosahedronGeometry(0.42, 2);
    const geo = ball.index ? ball.toNonIndexed() : ball;
    // seas and lands on it, face by face
    const land = new THREE.Group();
    const p = geo.attributes.position;
    for (let i = 0; i < p.count; i += 3) {
      const cx = (p.getX(i) + p.getX(i + 1) + p.getX(i + 2)) / 3;
      const cy = (p.getY(i) + p.getY(i + 1) + p.getY(i + 2)) / 3;
      const cz = (p.getZ(i) + p.getZ(i + 1) + p.getZ(i + 2)) / 3;
      const isLand = fbm2(cx * 4 + 9, cz * 4 + cy * 3) > 0.52;
      const tri = new THREE.BufferGeometry();
      tri.setAttribute('position', new THREE.Float32BufferAttribute([p.getX(i), p.getY(i), p.getZ(i), p.getX(i + 1), p.getY(i + 1), p.getZ(i + 1), p.getX(i + 2), p.getY(i + 2), p.getZ(i + 2)], 3));
      land.add(mesh(tri, isLand ? (cy > 0.3 ? 0xe8e2cf : 0xb89a5a) : 0x3f7f8a, { rz: 0.41 }));
    }
    globe.add(land);
    colliders.push({ x: gx, z: gz, r: 0.55, y0: -1, y1: F + 1.7 });
    // the lectern, with the great register of the library open on it
    const lx = -16.95;
    const lz = -56.2;
    const Lc = placed(furnish, lx, F, lz, Math.PI);
    Lc.add(mesh(box(0.5, 0.12, 0.5), OAK_DARK, { y: 0.06 }));
    Lc.add(mesh(new THREE.CylinderGeometry(0.08, 0.1, 0.95, 6), OAK, { y: 0.55 }));
    Lc.add(mesh(box(0.7, 0.06, 0.55), OAK, { y: 1.06, rx: -0.3 }));
    Lc.add(mesh(box(0.66, 0.05, 0.5), 0x5e2430, { y: 1.1, z: 0.0, rx: -0.3 }));
    for (const s of [-1, 1]) Lc.add(mesh(box(0.3, 0.04, 0.45), 0xf1ead8, { x: s * 0.16, y: 1.14 + 0.0, z: 0.0, rx: -0.3, rz: s * -0.06 }));
    Lc.add(mesh(box(0.012, 0.005, 0.5), 0xa8553a, { x: 0.02, y: 1.165, z: 0.0, rx: -0.3 })); // a ribbon to keep the place
    colliders.push({ x: lx, z: lz, r: 0.4, y0: -1, y1: F + 1.3 });
  }

  // ---------- the counter, the card catalogue and the librarian ----------
  const desk = { x0: -16.0, x1: -12.8, z0: -51.0, z1: -50.3, top: F + 0.68 };
  {
    const D = desk;
    const cx = (D.x0 + D.x1) / 2;
    const cz = (D.z0 + D.z1) / 2;
    const C = placed(furnish, cx, F, cz, 0);
    const w = D.x1 - D.x0;
    const d = D.z1 - D.z0;
    C.add(mesh(box(w, 0.6, d - 0.1), OAK, { y: 0.32, z: 0.0 }));
    C.add(mesh(box(w + 0.1, 0.07, d + 0.06), OAK_DARK, { y: 0.66 }));
    for (let i = 0; i < 5; i++) C.add(mesh(box(w / 5 - 0.12, 0.42, 0.02), tone(OAK, 0.9), { x: -w / 2 + (w / 5) * (i + 0.5), y: 0.33, z: -d / 2 + 0.03 })); // panels on its front
    C.add(mesh(box(w + 0.04, 0.04, 0.04), BRASS, { y: 0.62, z: -d / 2 + 0.02 }));
    // on it: a lamp, a bell, a pile of books come back, a ledger open, a stamp
    tableLamp(furnish, glow, D.x1 - 0.35, D.top, cz + 0.05);
    bookPile(books, D.x0 + 0.4, D.top, cz, rng);
    bookPile(books, D.x0 + 0.85, D.top, cz + 0.08, rng);
    openBook(furnish, cx + 0.1, D.top, cz - 0.05, Math.PI, 0x6b4a2e);
    furnish.add(mesh(new THREE.SphereGeometry(0.07, 8, 4, 0, Math.PI * 2, 0, Math.PI / 2), BRASS, { x: cx - 0.55, y: D.top + 0.005, z: cz - 0.15 }));
    furnish.add(mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.04, 5), BRASS, { x: cx - 0.55, y: D.top + 0.08, z: cz - 0.15 }));
    solid(D.x0 - 0.05, D.x1 + 0.05, D.z0 - 0.05, D.z1 + 0.05, -1, D.top + 0.2);
    // behind it, against the wall: shelves of books waiting to go back
    bookcase(cx, F, IZ1 - 0.12, Math.PI, { w: 2.6, h: 1.9 });
    solid(cx - 1.35, cx + 1.35, IZ1 - 0.62, IZ1, -1, F + 2.0);
    // the card catalogue: a cabinet of little drawers, the whole university in it
    const kx = -17.05;
    const kz = -50.65;
    const K = placed(furnish, kx, F, kz, 0); // its drawers on its −z face, toward the hall
    K.add(mesh(box(1.0, 1.05, 0.5), OAK, { y: 0.53 }));
    K.add(mesh(box(1.08, 0.06, 0.56), OAK_DARK, { y: 1.08 }));
    for (let r = 0; r < 5; r++) {
      for (let c = 0; c < 4; c++) {
        const y = 0.2 + r * 0.19;
        const x = -0.36 + c * 0.24;
        K.add(mesh(box(0.21, 0.16, 0.02), tone(OAK, 1.08 + ((r + c) % 2) * 0.05), { x, y, z: -0.26 }));
        K.add(mesh(box(0.06, 0.02, 0.02), BRASS, { x, y: y + 0.03, z: -0.28 }));
        K.add(mesh(box(0.08, 0.04, 0.005), 0xf1ead8, { x, y: y - 0.03, z: -0.275, shadow: false }));
      }
    }
    K.add(mesh(box(0.34, 0.08, 0.24), 0xe9dfc6, { x: 0.2, y: 1.15, z: 0.05 })); // cards out on top
    solid(kx - 0.55, kx + 0.55, kz - 0.3, kz + 0.3, -1, F + 1.2);
    spots.push({ id: 'catalogue', kind: 'catalogue', label: 'the course catalogue', x: kx, y: F, z: kz - 0.95, radius: 1.3 });
    // …and its drawers of cards: every book of the Commons, by its hall (school/library.js 'campus:<id>')
    spots.push({ id: 'shelf:campus', kind: 'shelf', shelf: 'campus:commons', label: 'the card catalogue — every book of the Commons', x: kx + 1.05, y: F, z: kz - 0.7, radius: 0.9 });
  }
  // the librarian: an old scholar in wine and gold, spectacles on his nose and the keys at his belt
  const libAt = { x: (desk.x0 + desk.x1) / 2 - 0.2, z: desk.z1 + 0.4, facing: Math.PI - 0.12 };
  const librarian = createScholar({ scene: inside, kind: 'librarian', x: libAt.x, y: F, z: libAt.z, facing: libAt.facing, seed: 41 });
  colliders.push({ x: libAt.x, z: libAt.z, r: 0.3, y0: -1, y1: F + 1.6 });
  spots.push({ id: 'librarian', kind: 'person', label: 'talk with the librarian', x: libAt.x, y: F, z: desk.z0 - 0.75, radius: 2.0 });

  // ---------- the computers and the printers, under the east gallery ----------
  const computers = [];
  const printers = [];
  const screens = []; // { m4 } the glass of each screen
  const COMPUTER_Z = [-50.4, -54.0, -56.9, -60.5];
  const PRINTER_Z = [-52.2, -58.7];
  const liveGroup = new THREE.Group(); // what moves: the printers' works, the paper
  inside.add(liveGroup);
  COMPUTER_Z.forEach((z, i) => {
    const facing = Math.PI / 2; // he faces the wall, the screen before him
    const cx = IX1 - 0.42;
    const seat = computerDesk(furnish, glow, screens, cx, F, z, facing, rng);
    computers.push(seat);
    solid(cx - 0.34, IX1, z - 0.6, z + 0.6, -1, F + 1.25);
    const printer = PRINTER_Z.reduce((best, pz, k) => (Math.abs(pz - z) < Math.abs(PRINTER_Z[best] - z) ? k : best), 0);
    spots.push({ id: `computer:${i}`, kind: 'computer', seat: i, printer, label: 'use the computer', x: seat.x, y: F, z: seat.z, radius: 0.75 });
  });
  PRINTER_Z.forEach((z, i) => {
    const x = IX1 - 0.36;
    const facing = -Math.PI / 2; // its tray toward the aisle
    const p = buildPrinter(furnish, liveGroup, { x, y: F, z, facing, index: i, rng });
    printers.push(p);
    solid(x - 0.66, IX1, z - 0.55, z + 0.55, -1, F + 1.4);
    spots.push({ id: `printer:${i}`, kind: 'printer', index: i, label: 'the printer', x: p.x, y: F, z: p.z, radius: 1.2 });
  });
  // the north-east corner: the paper store — a cupboard of reams, and crates
  {
    const x = -8.3;
    const z = -64.4;
    const P = placed(furnish, x, F, z, 0);
    P.add(mesh(box(1.6, 2.2, 0.6), OAK, { y: 1.1, z: 0.0 }));
    P.add(mesh(box(1.5, 2.0, 0.04), OAK_DARK, { y: 1.1, z: 0.31 }));
    for (let r = 0; r < 4; r++) {
      P.add(mesh(box(1.4, 0.03, 0.5), tone(OAK, 0.9), { y: 0.3 + r * 0.48, z: 0.02 }));
      for (let c = 0; c < 3; c++) P.add(mesh(box(0.36, 0.14 + (c % 2) * 0.06, 0.46), 0xf3eee2, { x: -0.45 + c * 0.45, y: 0.4 + r * 0.48, z: 0.02 }));
    }
    // its doors stand open
    P.add(mesh(box(0.04, 2.0, 0.78), OAK, { x: -0.8, y: 1.1, z: 0.7 }));
    P.add(mesh(box(0.04, 2.0, 0.78), OAK, { x: 0.8, y: 1.1, z: 0.7 }));
    solid(x - 0.95, x + 0.95, IZ0, z + 1.1, -1, F + 2.3);
    for (const [dx, dz, s] of [[-1.6, 0.2, 0.6], [-1.5, 0.95, 0.45]]) {
      furnish.add(mesh(box(s, s * 0.7, s), stoneTone(rng, 0xa98a5e, 0.06), { x: x + dx, y: F + s * 0.35, z: z + dz, ry: rng() * 0.4 }));
    }
    colliders.push({ x: x - 1.55, z: z + 0.6, r: 0.6, y0: -1, y1: F + 0.8 });
  }
  // the east aisle's sign, over the middle arch: what is through there
  const signs = [{ cell: 12, m: frameM(L.east - AT - 0.025, ARCH_TOP + 0.37, PIERS_Z[2], -Math.PI / 2), w: 2.4, h: 0.3 }];
  // the library's name, on the south wall over the counter
  signs.push({ cell: 13, m: frameM((desk.x0 + desk.x1) / 2, 3.35, IZ1 - 0.1, Math.PI), w: 2.4, h: 0.3 });
  {
    const S = placed(furnish, (desk.x0 + desk.x1) / 2, 3.35, IZ1 - 0.03, Math.PI);
    S.add(mesh(box(2.56, 0.44, 0.05), OAK_DARK));
    S.add(mesh(box(2.64, 0.06, 0.08), BRASS, { y: 0.24 }));
  }

  // ---------- the gallery ----------
  const GH = H_GAL(IX0 + 0.5, -56) - G - 0.25; // the cases on the gallery reach nearly to the rock
  const caseHG = Math.min(3.15, GH);
  // the west gallery: four study carrels against the rock, books between them
  const carrels = [];
  const CARREL_Z = [...SIDE].reverse().map((b) => b.mid); // over the shelves of the basic classes
  CARREL_Z.forEach((z, i) => {
    const seat = carrel(furnish, books, glow, IX0 + 0.43, G, z, -Math.PI / 2, rng);
    carrels.push(seat);
    solid(IX0, IX0 + 0.76, z - 0.72, z + 0.72, G - 0.1, G + 1.6);
    spots.push({ id: `carrel:${i}`, kind: 'carrel', seat: i, label: 'sit and study', x: seat.x, y: G, z: seat.z, radius: 0.75 });
  });
  {
    // cases between the carrels, and at the ends
    const zs = [IZ1, ...CARREL_Z.flatMap((z) => [z + 0.78, z - 0.78]), IZ0];
    for (let i = 0; i < zs.length; i += 2) {
      const a = zs[i];
      const b = zs[i + 1];
      const w = Math.abs(a - b) - 0.1;
      if (w < 0.5) continue;
      bookcase(IX0 + 0.08, G, (a + b) / 2, Math.PI / 2, { w, h: caseHG });
      solid(IX0, IX0 + 0.6, Math.min(a, b), Math.max(a, b), G - 0.1, G + caseHG);
    }
    boxes.push({ minX: IX0, maxX: IX0 + 0.5, minY: G, maxY: G + caseHG, minZ: IZ0, maxZ: IZ1 });
  }
  // the north gallery: books along it, the Software Engineering bay, Further Reading at the head of the stair
  {
    const fx = BAY_OF.further.mid;
    const fw = BAY_OF.further.w;
    const segs = [[IX0 + 0.5, SE_NORTH.x0], [ENG_NORTH.x1, IX1 - 0.5]];
    for (const [a, b] of segs) {
      const n = Math.max(1, Math.round((b - a) / 2.6));
      for (let i = 0; i < n; i++) {
        const x0 = a + ((b - a) * i) / n;
        const x1 = a + ((b - a) * (i + 1)) / n;
        bookcase((x0 + x1) / 2, G, IZ0 + 0.08, 0, { w: x1 - x0 - 0.06, h: caseHG });
      }
    }
    const m = bookcase(fx, G, IZ0 + 0.08, 0, { w: fw, h: caseHG + 0.1 });
    ladder(fx, G, IZ0 + 0.08, 0, { a: -fw * 0.25, h: caseHG, w: fw });
    const C = placed(furnish, fx, G, IZ0 + 0.08, 0);
    C.add(mesh(box(fw * 0.88, 0.05, 0.03), 0x5a3a6a, { y: caseHG - 0.22, z: 0.5 }));
    shelfPlaques.push({ cell: 10, m: m.clone().multiply(M4(0, caseHG + 0.1 - 0.16, 0.55)), w: 1.2, h: 0.3 });
    solid(IX0, IX1, IZ0, IZ0 + 0.6, G - 0.1, G + caseHG);
    boxes.push({ minX: IX0, maxX: IX1, minY: G, maxY: G + caseHG, minZ: IZ0, maxZ: IZ0 + 0.5 });
    spots.push({ id: 'shelf:further', kind: 'shelf', shelf: 'further', label: 'browse the shelf — Further reading', x: fx, y: G, z: IZ0 + 1.35, radius: 1.3 });
    // deep chairs in the gallery's two back corners, looking out over the hall
    for (const [x, f] of [[IX0 + 1.0, Math.PI * 0.75], [IX1 - 1.0, -Math.PI * 0.75]]) {
      armchair(furnish, x, G, IZ0 + 1.05, f + Math.PI, rng);
      colliders.push({ x, z: IZ0 + 1.05, r: 0.5, y0: G - 0.1, y1: G + 1.2 });
    }
  }
  // the Software Engineering bay: a shelf for each of its classes, its level's cloth, its
  // plaque, and a brass cog standing on its crown (the engineer's sign)
  {
    const w = (SE_NORTH.x1 - SE_NORTH.x0) / 6;
    SE_CLASSES.forEach((c, k) => {
      const x = SE_NORTH.x0 + w * (k + 0.5);
      const m = bookcase(x, G, IZ0 + 0.08, 0, { w: w - 0.06, h: caseHG });
      const C = placed(furnish, x, G, IZ0 + 0.08, 0);
      C.add(mesh(box((w - 0.06) * 0.86, 0.05, 0.03), levelColour[c.level] ?? CLOTH_TEAL, { y: caseHG - 0.3, z: 0.5 }));
      C.add(mesh(box(0.3, 0.1, 0.2), OAK_DARK, { y: caseHG + 0.13, z: 0.28 }));
      C.add(mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.05, 10), BRASS, { y: caseHG + 0.37, z: 0.28, rx: Math.PI / 2 }));
      C.add(mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.07, 6), OAK_DARK, { y: caseHG + 0.37, z: 0.28, rx: Math.PI / 2 }));
      for (let t = 0; t < 8; t++) {
        const a = (t / 8) * Math.PI * 2;
        C.add(mesh(box(0.07, 0.07, 0.05), BRASS, { x: Math.sin(a) * 0.2, y: caseHG + 0.37 + Math.cos(a) * 0.2, z: 0.28, rz: -a }));
      }
      if (k === 3) ladder(x, G, IZ0 + 0.08, 0, { a: -w * 0.3, h: caseHG, w });
      shelfPlaques.push({ cell: SE_CELL + k, m: m.clone().multiply(M4(0, caseHG - 0.12, 0.55)), w: 1.0, h: 0.25 });
      spots.push({ id: `shelf:${c.id}`, kind: 'shelf', shelf: c.shelf, hall: c.hall, label: `browse the shelves — ${c.code}`, x, y: G, z: IZ0 + 1.35, radius: 1.2 });
    });
    // the bay's name on the architrave over it, facing the hall (clear of the great lantern at x −25.6)
    signs.push({ cell: SE_SIGN, m: frameM(-28.4, L.spring, L.north + 0.27, 0), w: 2.4, h: 0.32 });
  }
  // the English bay: a shelf for each of the Scriptorium's classes, its level's cloth, its
  // plaque, and a gilded quill standing on its crown (the Scriptorium's own sign)
  {
    const englishShelf = (c, k, x, z, facing, w) => {
      const m = bookcase(x, G, z, facing, { w, h: caseHG });
      const C = placed(furnish, x, G, z, facing);
      C.add(mesh(box(w * 0.86, 0.05, 0.03), levelColour[c.level] ?? CLOTH_TEAL, { y: caseHG - 0.3, z: 0.5 }));
      C.add(mesh(box(0.34, 0.14, 0.22), 0x6a2a32, { y: caseHG + 0.17, z: 0.28 }));
      C.add(mesh(box(0.05, 0.46, 0.035), CLOTH_GOLD, { x: 0.04, y: caseHG + 0.45, z: 0.28, rz: -0.32 }));
      C.add(mesh(box(0.13, 0.3, 0.025), tone(CLOTH_GOLD, 1.08), { x: 0.09, y: caseHG + 0.53, z: 0.28, rz: -0.32 }));
      shelfPlaques.push({ cell: ENG_CELL + k, m: m.clone().multiply(M4(0, caseHG - 0.12, 0.55)), w: 1.0, h: 0.25 });
      return m;
    };
    ENG_CLASSES.forEach((c, k) => {
      let spot;
      if (k < 4) {
        const w = (ENG_NORTH.x1 - ENG_NORTH.x0) / 4;
        const x = ENG_NORTH.x0 + w * (k + 0.5);
        englishShelf(c, k, x, IZ0 + 0.08, 0, w - 0.06);
        spot = { x, z: IZ0 + 1.35 };
      } else {
        const w = (ENG_EAST.z1 - ENG_EAST.z0) / 6;
        const z = ENG_EAST.z0 + w * (k - 4 + 0.5);
        englishShelf(c, k, IX1 - 0.08, z, -Math.PI / 2, w - 0.06);
        if (k === 8) ladder(IX1 - 0.08, G, z, -Math.PI / 2, { a: -w * 0.3, h: caseHG, w });
        spot = { x: IX1 - 1.35, z };
      }
      spots.push({ id: `shelf:en:${k}`, kind: 'shelf', shelf: 'hall:en', hall: 'en', label: `browse the shelves — English (${c.code})`, x: spot.x, y: G, z: spot.z, radius: 1.3 });
    });
    // the bay's name on the architrave over it, facing the hall
    signs.push({ cell: ENG_SIGN, m: frameM(ENG_NORTH.x1 - 1.4, L.spring, L.north + 0.27, 0), w: 2.4, h: 0.32 }); // (clear of the great lantern hung before it)
  }
  // the east gallery: books along the rock at either end of the English bay, a reading chair
  {
    for (const [z0, z1] of [[IZ1, ENG_EAST.z1], [ENG_EAST.z0, IZ0 + 0.5]]) {
      bookcase(IX1 - 0.08, G, (z0 + z1) / 2, -Math.PI / 2, { w: Math.abs(z1 - z0) - 0.06, h: caseHG });
    }
    solid(IX1 - 0.6, IX1, IZ0, IZ1, G - 0.1, G + caseHG);
    boxes.push({ minX: IX1 - 0.5, maxX: IX1, minY: G, maxY: G + caseHG, minZ: IZ0, maxZ: IZ1 });
    armchair(furnish, -8.4, G, -49.75, Math.PI + 0.7, rng); // at the gallery's south end, out of the way
    colliders.push({ x: -8.4, z: -49.75, r: 0.5, y0: G - 0.1, y1: G + 1.2 });
    floorLamp(furnish, glow, -7.65, G, -50.75, colliders);
  }
  // lanterns on the gallery's columns, toward the nave
  for (const z of RIBS_Z) {
    for (const [x, f] of [[L.west + 0.26, Math.PI / 2], [L.east - 0.26, -Math.PI / 2]]) sconce(x, G + 1.95, z, f);
  }
  // the great lanterns hung from the ribs over the nave
  for (const z of RIBS_Z) {
    for (const x of [-25.6, -14.4]) {
      const top = vault(x) - 0.35;
      const low = 6.4;
      furnish.add(mesh(box(0.03, top - low - 0.3, 0.03), 0x4a4038, { x, y: (top + low + 0.3) / 2, z }));
      hangingLantern(furnish, glow, x, low, z);
    }
  }

  // ---------- the light-well: the sky at the top of its shaft, its light coming down ----------
  const W = L.well;
  const skyDisc = new THREE.Mesh(new THREE.CircleGeometry(W.r + 0.12, 20), new THREE.MeshBasicMaterial({ color: 0xe7f4fb, toneMapped: false, fog: false }));
  skyDisc.rotation.x = Math.PI / 2;
  skyDisc.position.set(W.x, W.top, W.z);
  skyDisc.name = 'light-well';
  inside.add(skyDisc);
  const beamTex = gradientTexture([[0, 'rgba(255,255,255,0.0)'], [0.55, 'rgba(255,255,255,0.35)'], [1, 'rgba(255,255,255,1)']]);
  const beam = new THREE.Mesh(
    new THREE.CylinderGeometry(W.r * 0.95, W.r * 1.9, W.top - F - 0.3, 20, 1, true),
    new THREE.MeshBasicMaterial({ map: beamTex, color: 0xfff1d6, transparent: true, opacity: 0.085, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, toneMapped: false, fog: false })
  );
  beam.position.set(W.x, (W.top + F + 0.3) / 2 - 0.15, W.z);
  beam.name = 'light-well-beam';
  inside.add(beam);
  const pool = new THREE.Mesh(
    new THREE.PlaneGeometry(4.6, 4.6),
    new THREE.MeshBasicMaterial({ map: softDotTexture(), color: 0xfff0cf, transparent: true, opacity: 0.22, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, fog: false })
  );
  pool.rotation.x = -Math.PI / 2;
  pool.position.set(W.x, F + 0.04, W.z);
  inside.add(pool);
  // motes drifting in its light
  const MOTES = 70;
  const motePos = new Float32Array(MOTES * 3);
  const moteSeed = [];
  for (let i = 0; i < MOTES; i++) {
    moteSeed.push({ a: rng() * Math.PI * 2, r: Math.sqrt(rng()), y: rng(), s: 0.03 + rng() * 0.05, w: 0.2 + rng() * 0.5 });
  }
  const motes = new THREE.Points(
    new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(motePos, 3)),
    new THREE.PointsMaterial({ map: softDotTexture(), color: 0xffe9b8, size: 0.07, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, fog: false })
  );
  motes.frustumCulled = false;
  inside.add(motes);
  // ivy hanging from the well's rim into the hall, and from the gallery's edge here and there
  for (let i = 0; i < 8; i++) {
    const a0 = (i / 8) * Math.PI * 2;
    const a1 = ((i + 1) / 8) * Math.PI * 2;
    const at = (a, r) => [W.x + Math.sin(a) * r, W.z + Math.cos(a) * r];
    const midA = (a0 + a1) / 2;
    const rimY = H_NAVE(...at(midA, W.r)) - 0.28;
    vines.push(...drape(at(a0, W.r + 0.25), at(a1, W.r + 0.25), rimY, [-Math.sin(midA), -Math.cos(midA)], { every: 0.3, len: [0.8, 3.6], rng, gaps: 0.3 }));
  }
  for (const [from, to, out] of [[[L.west + 0.3, IZ1 - 0.3], [L.west + 0.3, L.north + 0.4], [1, 0]], [[L.east - 0.3, IZ1 - 0.3], [L.east - 0.3, L.north + 0.4], [-1, 0]], [[L.west + 0.4, L.north + 0.3], [L.east - 0.4, L.north + 0.3], [0, 1]]]) {
    vines.push(...drape(from, to, G + 0.98, out, { every: 0.45, len: [0.5, 1.35], rng, gaps: 0.72 }));
  }

  // ---------- the falls' light, through the water gate ----------
  const gate = L.water;
  const gateMid = (gate.x0 + gate.x1) / 2;
  const fallTex = streakTexture(rng);
  fallTex.wrapS = fallTex.wrapT = THREE.RepeatWrapping;
  const curtain = new THREE.Mesh(
    new THREE.PlaneGeometry(gate.x1 - gate.x0, gate.top - gate.sill),
    new THREE.MeshBasicMaterial({ map: fallTex, color: 0xcdeeff, transparent: true, opacity: 0.1, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, fog: false, side: THREE.DoubleSide })
  );
  curtain.position.set(gateMid, (gate.top + gate.sill) / 2, L.z1 - 0.05);
  curtain.name = 'falls-light';
  inside.add(curtain);
  const causticTex = causticTexture(rng);
  causticTex.wrapS = causticTex.wrapT = THREE.RepeatWrapping;
  causticTex.repeat.set(2.2, 1.6);
  const fan = fanTexture();
  const caustics = new THREE.Mesh(
    new THREE.PlaneGeometry(6.6, 5.4),
    new THREE.MeshBasicMaterial({ map: causticTex, alphaMap: fan, color: 0x8fcfff, transparent: true, opacity: 0.3, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, fog: false })
  );
  caustics.rotation.x = -Math.PI / 2;
  caustics.position.set(gateMid, F + 0.03, IZ1 - STEPS_IN + 0.8 - 2.7);
  caustics.name = 'falls-caustics';
  inside.add(caustics);
  // ivy over the water gate's arch, inside
  vines.push(...drape([gate.x0 - 0.9, IZ1 - 0.3], [gate.x1 + 0.9, IZ1 - 0.3], gate.top + 0.75, [0, -1], { every: 0.3, len: [0.6, 1.9], rng, gaps: 0.2 }));

  // ---------- the lamps within ----------
  // two warm lamps' worth over the nave — one toward the stair and the north bays, one toward the
  // counter, the gate and the computers — and the falls' pale light at the water gate
  const hallLight = new THREE.PointLight(0xffdcae, 15, 28, 1.0);
  hallLight.position.set(-21.5, 6.4, -59.6);
  const eastLight = new THREE.PointLight(0xffd8a0, 11, 22, 1.0);
  eastLight.position.set(-14.5, 4.2, -52.4);
  const fallsLight = new THREE.PointLight(0xbfe6ff, 6, 10, 1.3);
  fallsLight.position.set(gateMid, 2.3, IZ1 - 1.2);
  lights.push(hallLight, eastLight, fallsLight);
  for (const l of lights) group.add(l);

  // ---------- the Quiet Rooms: the passage, the two study rooms, the tutors' room ----------
  // (all from rngA; their books in a mesh of their own; their doors swing — the campus's first — on the
  // campus's own live lists when it hands them over, so that a door's box comes and goes where the
  // player and the camera look for it)
  const booksA = makeSoup();
  // what stands within the Quiet Rooms and is drawn apart from the hall's baked meshes (the tutors, the boards,
  // the rooms' doors, their books): shown only while he is in the wing or its door stands open (update) — from
  // the hall, the door shut, none of it can be seen, and it would cost the hall a dozen draw calls
  const annex = new THREE.Group();
  annex.name = 'library-quiet-rooms';
  inside.add(annex);
  const liveC = liveColliders ?? colliders;
  const liveB = liveBoxes ?? boxes;
  const doorSounds = {
    start: (dir, vol) => dir === 'open' && sound?.('creak', vol),
    end: (dir, vol) => dir === 'close' && sound?.('shut', vol),
  };
  const annexRooms = []; // the camera's rooms here: before the hall's (the first that holds him wins)
  const doors = []; // { id, swing }
  const studyRooms = [];
  const tutors = [];
  const studySeats = [];
  const annexPlaces = {};
  let tutorsRoom = null;
  let passage = null;
  // where update last saw him (the game hands it the player's own position, the same object every frame, so this is
  // where he stands now): a door's spot is offered only from the camera rooms either side of it, never through a
  // partition from the room beside it (main.js skips a spot that is `off`)
  let seenAt = null;
  const boardFaceZ = BOARD_BACK + 0.034; // (whiteboard3d.js: the face stands so far off its back)
  const PZ = (PASS.z0 + PASS.z1) / 2; // the passage's middle line (the door's middle too)
  {
    // ---- the floor: sandstone flags, as the hall's; a threshold through the rock ----
    floors.slab({ minX: IX1, maxX: AX1, minZ: AZ0, maxZ: AZ1, y: F });
    const FW = 1.2;
    const FD = 0.8;
    let k = 0;
    for (let z = AZ0; z < AZ1 - 0.01; z += FD, k++) {
      const z1 = Math.min(z + FD, AZ1);
      for (let x = AX0 - (k % 2 ? FW / 2 : 0); x < AX1 - 0.01; x += FW) {
        const a = Math.max(AX0, x);
        const b = Math.min(AX1, x + FW);
        if (b - a < 0.05) continue;
        shell.add(mesh(box(b - a - 0.03, 0.3, z1 - z - 0.03), stoneTone(rngA, rngA() < 0.18 ? PAVING_DARK : PAVING, 0.045), { x: (a + b) / 2, y: F - 0.15, z: (z + z1) / 2 }));
      }
    }
    shell.add(mesh(box(QIN - (IX1 - QPROUD), 0.3, QD.z1 - QD.z0 + 0.02), stoneTone(rngA, SAND_LIGHT, 0.03), { x: (QIN + IX1 - QPROUD) / 2, y: F - 0.138, z: PZ }));

    // ---- the door through the hall's east rock: dressed jambs and an arch of voussoirs, as the hall's own doors ----
    for (const [z0, z1] of [[QD.z0 - QJ, QD.z0], [QD.z1, QD.z1 + QJ]]) {
      const x0 = IX1 - QPROUD;
      shell.add(mesh(box(QIN - x0, QD.spring - F + 0.3, z1 - z0), stoneTone(rngA, SAND_LIGHT, 0.03), { x: (x0 + QIN) / 2, y: (QD.spring + F - 0.3) / 2, z: (z0 + z1) / 2 }));
      shell.add(mesh(box(QIN - x0 + 0.1, 0.2, z1 - z0 + 0.1), SAND_DARK, { x: (x0 + QIN) / 2, y: QD.spring, z: (z0 + z1) / 2 })); // the impost
      solid(x0, QIN, z0, z1, -1, QD.spring + 0.2);
      boxes.push({ minX: x0, maxX: QIN, minY: F - 0.2, maxY: QD.spring, minZ: z0, maxZ: z1 });
    }
    {
      const n = 9;
      const mid = PZ;
      const R = QD.r;
      for (let i = 0; i < n; i++) {
        const a0 = (Math.PI * i) / n;
        const a1 = (Math.PI * (i + 1)) / n;
        const pts = [];
        for (const a of [a0, a1]) {
          for (const rr of [R, R + QJ]) {
            const z = mid - Math.cos(a) * rr;
            const y = QD.spring + Math.sin(a) * rr;
            pts.push([QIN, y, z], [IX1 - QPROUD, y, z]);
          }
        }
        const key = i === (n - 1) / 2;
        if (key) {
          const am = (a0 + a1) / 2;
          for (const x of [QIN + 0.02, IX1 - QPROUD - 0.06]) pts.push([x, QD.spring + Math.sin(am) * (R + QJ + 0.1), mid - 0.1], [x, QD.spring + Math.sin(am) * (R + QJ + 0.1), mid + 0.1]);
        }
        shell.add(mesh(hull(pts), key ? SAND_LIGHT : stoneTone(rngA, i % 2 ? SAND_LIGHT : SAND, 0.03)));
      }
    }
    // over it, on the hall's side, its name (the plaque atlas), and an oak board behind it
    signs.push({ cell: QUIET_SIGN, m: frameM(IX1 - 0.075, 3.72, PZ, -Math.PI / 2), w: 1.92, h: 0.24 });

    // ---- the rock as walls: the wing's four (the west one doubles the hall's east rock, the door left open) ----
    const rockBox = (minX, maxX, minZ, maxZ, y0 = -2) => {
      solid(minX, maxX, minZ, maxZ, y0, 14);
      boxes.push({ minX, maxX, minY: Math.max(-1, y0), maxY: 14, minZ, maxZ });
    };
    rockBox(IX1, A.x1, A.z0, AZ0); // north
    rockBox(IX1, A.x1, AZ1, A.z1); // south
    rockBox(AX1, A.x1, A.z0, A.z1); // east
    rockBox(IX1, AX0, A.z0, QD.z0); // west, north of the door
    rockBox(IX1, AX0, QD.z1, A.z1); // …and south of it

    // ---- the partitions: sandstone, up into the rock of the ceiling ----
    const top = A.ceil + 0.45;
    const partition = (o) => {
      for (const b of wall(shell, { y0: F - 0.3, y1: top, t: PART, rng: rngA, ...o })) {
        boxes.push(b);
        colliders.push({ minX: b.minX, maxX: b.maxX, minZ: b.minZ, maxZ: b.maxZ, y0: b.minY, y1: b.maxY });
      }
    };
    // (plain openings as high as their round heads, which are dressed by hand: roundHead)
    const northAt = (STUDY_Z1 + PASS.z0) / 2;
    const southAt = (PASS.z1 + TUTOR_Z0) / 2;
    partition({ axis: 'x', at: northAt, from: AX0 - 0.1, to: AX1 + 0.1, openings: STUDIES.map((st) => ({ a0: st.door.x0, a1: st.door.x1, b0: F - 0.3, b1: ROOM_DOOR_TOP })) });
    for (const st of STUDIES) roundHead(shell, { at: northAt, a0: st.door.x0, a1: st.door.x1, top: ROOM_DOOR_TOP, t: PART, J: 0.2, rng: rngA });
    for (const st of STUDIES) boxes.push(...spandrelBoxes({ at: northAt, a0: st.door.x0, a1: st.door.x1, top: ROOM_DOOR_TOP, t: PART }));
    partition({ axis: 'z', at: (MIDWALL.x0 + MIDWALL.x1) / 2, from: AZ0 - 0.1, to: northAt });
    partition({ axis: 'x', at: southAt, from: AX0 - 0.1, to: AX1 + 0.1, openings: [{ a0: TUTORS_ARCH.x0, a1: TUTORS_ARCH.x1, b0: F - 0.3, b1: TUTORS_ARCH.top }] });
    roundHead(shell, { at: southAt, a0: TUTORS_ARCH.x0, a1: TUTORS_ARCH.x1, top: TUTORS_ARCH.top, t: PART, J: 0.3, rng: rngA });
    boxes.push(...spandrelBoxes({ at: southAt, a0: TUTORS_ARCH.x0, a1: TUTORS_ARCH.x1, top: TUTORS_ARCH.top, t: PART }));

    // ---- the doors: an oak leaf on a pivot of its own each, a swing (src/scene/swing.js), and E's spot ----
    // Shut at every load. Each spot is offered from both sides (it has no room: `sides`, the camera rooms either
    // side of it, and from no other — its reach would carry it through a partition), and reaches past the leaf's
    // sweep, so that a man backing out of it may still shut the door behind him. Open, the leaf stands a hand off
    // the wall it folds back along: `strip`, the floor from that wall to the leaf's far face, is solid always (a
    // man walking by the wall would have gone through the open leaf; shut, the strip is only a hand of floor
    // against the wall).
    const hang = ({ id, pivot: P, rot0, open, side, width, spring, doorTop, doorway, hinge, from, to, spot, sides, strip }) => {
      const pivot = swingingLeaf({ x: P.x, y: F, z: P.z, rot0, w: width, spring: spring - F, side, rng: rngA });
      pivot.name = id;
      (id === 'quiet-door' ? inside : annex).add(pivot); // (the wing's own door is seen from the hall)
      const swing = createSwing({
        part: pivot,
        move: (k) => (pivot.rotation.y = rot0 + k * open),
        seconds: 1.2,
        shutBox: { ...doorway, y0: F - 1, y1: doorTop },
        passAt: 0.5,
        sweep: leafSweep({ doorway, hinge, width, from, to }),
        floorY: F,
        sightBox: { minX: doorway.minX, maxX: doorway.maxX, minY: F - 0.2, maxY: doorTop, minZ: doorway.minZ, maxZ: doorway.maxZ },
        colliders: liveC,
        boxes: liveB,
        sounds: doorSounds,
      });
      doors.push({ id, swing });
      solid(strip.minX, strip.maxX, strip.minZ, strip.maxZ, -1, doorTop);
      // (…and to the eye: open, the leaf stands in it; shut, it is a hand of floor by a wall he never stands on)
      boxes.push({ minX: strip.minX, maxX: strip.maxX, minY: F, maxY: doorTop, minZ: strip.minZ, maxZ: strip.maxZ });
      spots.push({
        id,
        kind: 'door',
        get label() {
          return swing.isOpen() ? 'shut the door' : 'open the door';
        },
        get off() {
          const room = seenAt ? roomOf(seenAt) : null;
          return room !== null && !sides.includes(room);
        },
        x: spot.x,
        y: F,
        z: spot.z,
        radius: 2.0,
        raise: 2.4,
        refused: 'Step clear of the door first.',
        act: (man) => swing.toggle(man), // → true, or 'in-the-way' (nothing is ever shut on a man)
      });
      return swing;
    };
    // the way in, from the hall: it swings into the passage (never over the hall's aisle), folding back along its north side
    const QW = QD.z1 - QD.z0 + 0.05; // (a hair wider than the opening: its free edge stands behind the rock's)
    hang({
      id: 'quiet-door',
      pivot: { x: QIN, z: QD.z0 },
      rot0: 0,
      open: Math.PI / 2,
      side: -1,
      width: QW,
      spring: QD.spring,
      doorTop: QD.top,
      doorway: { minX: IX1, maxX: QIN, minZ: QD.z0, maxZ: QD.z1 },
      hinge: { x: QIN, z: QD.z0 },
      from: 0,
      to: Math.PI / 2,
      spot: { x: AX0, z: PZ },
      sides: ['library', 'quiet'],
      strip: { minX: QIN, maxX: QIN + QW + 0.02, minZ: PASS.z0, maxZ: QD.z0 + 0.075 }, // (open, the leaf lies along z QD.z0 … +0.07)
    });
    // a study room's: it swings into the room, folding back along the wall between the two
    const roomDoor = (st, i) => {
      const d = st.door;
      const w = d.x1 - d.x0 - 0.01;
      const west = d.hinge === d.x1; // hung from its east jamb: its free edge to the west
      // (open, the leaf lies along x hinge … ∓0.07, from the doorway into the room; the wall between the rooms beyond it)
      const strip = west ? { minX: d.hinge - 0.075, maxX: MIDWALL.x0, minZ: STUDY_Z1 - w - 0.02, maxZ: STUDY_Z1 } : { minX: MIDWALL.x1, maxX: d.hinge + 0.075, minZ: STUDY_Z1 - w - 0.02, maxZ: STUDY_Z1 };
      const swing = hang({
        id: `study-door:${i}`,
        pivot: { x: d.hinge, z: STUDY_Z1 },
        rot0: west ? -Math.PI / 2 : Math.PI / 2,
        open: west ? -Math.PI / 2 : Math.PI / 2,
        side: west ? 1 : -1,
        width: w,
        spring: ROOM_DOOR_TOP - (d.x1 - d.x0) / 2,
        doorTop: ROOM_DOOR_TOP,
        doorway: { minX: d.x0, maxX: d.x1, minZ: STUDY_Z1, maxZ: PASS.z0 },
        hinge: { x: d.hinge, z: STUDY_Z1 },
        from: west ? -Math.PI / 2 : Math.PI / 2,
        to: west ? -Math.PI : Math.PI,
        spot: { x: (d.x0 + d.x1) / 2, z: (STUDY_Z1 + PASS.z0) / 2 },
        sides: ['quiet', st.id],
        strip,
      });
      return { swing, strip };
    };

    // ---- the passage ----
    // (its box, for the campus's one room light, takes in the partitions either side of it, so that he is always in
    // one room or the next as he goes through a doorway or the archway: never a moment in none, the light dipping)
    passage = { id: 'quiet', name: 'The Quiet Rooms', box: { minX: AX0, maxX: AX1, minY: F - 0.6, maxY: F + 3.4, minZ: STUDY_Z1, maxZ: PASS.z1 }, lamp: { x: (AX0 + AX1) / 2 - 1.2, y: F + 2.75, z: PZ }, y: F };
    annexRooms.push({ id: 'quiet', minX: IX1, maxX: AX1, minZ: (STUDY_Z1 + PASS.z0) / 2, maxZ: (PASS.z1 + TUTOR_Z0) / 2, minY: -1, maxY: 4.6, ceilY: 3.5, dist: 2.0, rise: true }); // rise: the eye over his head (camera.js)
    furnish.add(mesh(box(AX1 - AX0 - 0.5, 0.02, 1.08), CLOTH_GOLD, { x: (AX0 + AX1) / 2 + 0.1, y: F + 0.01, z: PZ, shadow: false }));
    furnish.add(mesh(box(AX1 - AX0 - 0.7, 0.025, 0.9), CLOTH_TEAL, { x: (AX0 + AX1) / 2 + 0.1, y: F + 0.015, z: PZ, shadow: false }));
    // at its east end, a case of books; along it, lamps on the walls
    bookcase(AX1 - 0.08, F, PZ, -Math.PI / 2, { w: 1.5, h: 2.4, rngB: rngA, soup: booksA });
    // (each of the wing's cases is solid to the eye too, as the hall's are: the follow camera would back into it)
    solid(AX1 - 0.6, AX1, PZ - 0.8, PZ + 0.8, -1, F + 2.5);
    boxes.push({ minX: AX1 - 0.6, maxX: AX1, minY: F, maxY: F + 2.4, minZ: PZ - 0.8, maxZ: PZ + 0.8 });
    for (const x of [-4.2, 3.3]) sconce(x, F + 2.15, PASS.z0 + 0.06, 0);
    for (const x of [-4.4, 2.6]) sconce(x, F + 2.15, PASS.z1 - 0.06, Math.PI);
    // what is through each doorway, on the passage's walls
    STUDIES.forEach((st, i) => signs.push({ cell: STUDY_PLATE + i, m: frameM((st.door.x0 + st.door.x1) / 2, ROOM_DOOR_TOP + 0.42, PASS.z0 + 0.04, 0), w: 1.0, h: 0.25 }));
    signs.push({ cell: TUTORS_PLATE, m: frameM(TUTORS_ARCH.x0 - 1.0, F + 1.95, PASS.z1 - 0.04, Math.PI), w: 1.0, h: 0.25 });

    // ---- the study rooms ----
    STUDIES.forEach((st, i) => {
      const cx = (st.x0 + st.x1) / 2;
      const cz = (AZ0 + STUDY_Z1) / 2;
      const outer = i === 0 ? st.x0 : st.x1; // the wall away from the other room
      const inward = i === 0 ? 1 : -1; // from that wall into the room
      const { swing: door, strip } = roomDoor(st, i);
      // the whiteboard on its north wall, on an oak backboard on the rock: its face a canvas (whiteboard3d.js)
      const yC = F + BOARD.bottom + BOARD.h / 2;
      furnish.add(mesh(box(BOARD.w + 0.36, BOARD.h + 0.36, 0.12), OAK_DARK, { x: cx, y: yC, z: BOARD_BACK - 0.06 }));
      furnish.add(mesh(box(BOARD.w + 0.44, 0.08, 0.16), OAK, { x: cx, y: yC + BOARD.h / 2 + 0.2, z: BOARD_BACK - 0.04 })); // a moulding over it
      placed(furnish, cx, yC, BOARD_BACK, 0).add(whiteboardFrame(BOARD.w, BOARD.h));
      const face = createWhiteboardFace({ width: BOARD.w, height: BOARD.h, frame: false });
      face.group.position.set(cx, yC, BOARD_BACK);
      face.group.name = `whiteboard:${i}`;
      annex.add(face.group);
      solid(cx - BOARD.w / 2 - 0.25, cx + BOARD.w / 2 + 0.25, AZ0, BOARD_BACK + 0.14, -1, F + 3.0); // (the marker tray stands out 0.11)
      // the table and its chair, facing the board
      const seatZ = boardFaceZ + SEAT_FROM_BOARD;
      const tz = seatZ - 0.29 - 0.4;
      const T = placed(furnish, cx, F, tz, 0);
      const wood = stoneTone(rngA, OAK, 0.05);
      T.add(mesh(box(1.5, 0.06, 0.8), wood, { y: 0.555 }));
      T.add(mesh(box(1.52, 0.02, 0.82), BRASS, { y: 0.522 }));
      T.add(mesh(box(1.36, 0.12, 0.66), tone(wood, 0.82), { y: 0.47 }));
      for (const [dx, dz] of [[-0.68, -0.33], [0.68, -0.33], [-0.68, 0.33], [0.68, 0.33]]) T.add(mesh(box(0.06, 0.52, 0.06), tone(wood, 0.78), { x: dx, y: 0.26, z: dz }));
      colliders.push({ minX: cx - 0.78, maxX: cx + 0.78, minZ: tz - 0.42, maxZ: tz + 0.42, y0: -1, y1: F + 0.8 });
      chair(furnish, cx, F, seatZ, Math.PI, rngA);
      const seat = { x: cx, z: seatZ, y: F, facing: Math.PI };
      studySeats.push(seat);
      // on it: a lamp, a notebook and a pen, a book left open, a few in a pile
      tableLamp(furnish, glow, cx + 0.56 * inward, F + 0.585, tz - 0.2);
      openBook(furnish, cx - 0.32 * inward, F + 0.585, tz + 0.05, Math.PI, BOOK_COLOURS[(i * 5 + 2) % BOOK_COLOURS.length]);
      furnish.add(mesh(box(0.2, 0.012, 0.27), 0xf3eee2, { x: cx + 0.18 * inward, y: F + 0.592, z: tz + 0.12, ry: 0.12 * inward }));
      furnish.add(mesh(box(0.012, 0.012, 0.15), 0x1f5fbf, { x: cx + 0.33 * inward, y: F + 0.6, z: tz + 0.1, ry: 0.4 }));
      bookPile(booksA, cx - 0.6 * inward, F + 0.585, tz - 0.22, rngA);
      // a rug under them
      furnish.add(mesh(box(2.5, 0.02, 2.3), CLOTH_GOLD, { x: cx, y: F + 0.01, z: (tz + seatZ) / 2 - 0.1, shadow: false }));
      furnish.add(mesh(box(2.3, 0.025, 2.1), i ? 0x7a2f3a : CLOTH_TEAL, { x: cx, y: F + 0.015, z: (tz + seatZ) / 2 - 0.1, shadow: false }));
      // a case of books on the outer wall, a fern in the corner by the board, lamps either side of it
      const caseZ = -65.55;
      bookcase(outer + 0.08 * inward, F, caseZ, inward > 0 ? Math.PI / 2 : -Math.PI / 2, { w: 1.8, h: 2.2, rngB: rngA, soup: booksA });
      solid(Math.min(outer, outer + 0.6 * inward), Math.max(outer, outer + 0.6 * inward), caseZ - 0.95, caseZ + 0.95, -1, F + 2.3);
      boxes.push({ minX: Math.min(outer, outer + 0.6 * inward), maxX: Math.max(outer, outer + 0.6 * inward), minY: F, maxY: F + 2.2, minZ: caseZ - 0.95, maxZ: caseZ + 0.95 });
      const fern = { x: outer + 0.5 * inward, z: AZ0 + 0.5 };
      flowerPot(furnish, { x: fern.x, y: F, z: fern.z, r: 0.3, bloom: 0x4f8a3c, rng: rngA });
      colliders.push({ x: fern.x, z: fern.z, r: 0.34, y0: -1, y1: F + 1.2 });
      for (const s of [-1, 1]) sconce(cx + s * 2.05, F + 2.2, AZ0 + 0.06, 0);
      // the rooms, the lamp, the spots
      const box3 = { minX: st.x0, maxX: st.x1, minY: F - 0.6, maxY: F + 3.4, minZ: AZ0, maxZ: STUDY_Z1 };
      // While he stands by the door (`holds`: the floor beside the open leaf, the whole width of the room), the room's
      // box for the eye ends at the leaf's face: turned to the board in the doorway, the eye backed out through it
      // and slid along the wall into the gap behind the leaf, and the leaf was all he saw. Only there: narrowed
      // everywhere, the eye of a man with his back to the wall between the rooms lands before him. Its full depth
      // all the same, so that walking out through the door the eye stays behind him. (The same room by its id.)
      const leafFace = i === 0 ? { maxX: strip.minX } : { minX: strip.maxX };
      const byDoor = { minX: st.x0, maxX: st.x1, minZ: strip.minZ, maxZ: (STUDY_Z1 + PASS.z0) / 2, minY: -1, maxY: 4.6 };
      annexRooms.push({ id: st.id, holds: byDoor, minX: st.x0, maxX: st.x1, ...leafFace, minZ: AZ0, maxZ: byDoor.maxZ, minY: -1, maxY: 4.6, ceilY: 3.5, dist: 2.3 });
      annexRooms.push({ id: st.id, minX: st.x0, maxX: st.x1, minZ: AZ0, maxZ: (STUDY_Z1 + PASS.z0) / 2, minY: -1, maxY: 4.6, ceilY: 3.5, dist: 2.3 });
      if (i === 0) annexRooms[annexRooms.length - 1].maxX = (MIDWALL.x0 + MIDWALL.x1) / 2;
      else annexRooms[annexRooms.length - 1].minX = (MIDWALL.x0 + MIDWALL.x1) / 2;
      const board = {
        group: face.group,
        face: face.face,
        canvas: face.canvas,
        texture: face.texture,
        refresh: face.refresh,
        width: BOARD.w,
        height: BOARD.h,
        x: cx,
        y: yC,
        z: boardFaceZ,
        facing: 0,
      };
      studyRooms.push({ id: st.id, name: st.name, box: box3, y: F, lamp: { x: cx, y: F + 2.7, z: cz + 0.4 }, door, seat, board });
      // (before the board, between it and the table, a little toward the room's door: offered from before its middle,
      // and from its end by the door — never from the chair, which has a spot of its own)
      const wbX = cx + 0.8 * inward;
      // (its E tag hung low, at his waist: the game's usual 2 m would sit on the board's writing)
      spots.push({ id: `whiteboard:${i}`, kind: 'whiteboard', board: i, room: st.id, label: 'write on the whiteboard', x: wbX, y: F, z: boardFaceZ + 0.6, radius: 1.2, raise: 0.75 });
      spots.push({ id: `study-seat:${i}`, kind: 'study-seat', seat: i, room: st.id, label: 'sit at the table', x: seat.x, y: F, z: seat.z, radius: 0.9 });
      annexPlaces[`study-${i + 1}`] = { x: cx + 1.1 * inward, y: F, z: seatZ + 1.05, facing: Math.PI };
    });

    // ---- the tutors' room ----
    {
      const box3 = { minX: AX0, maxX: AX1, minY: F - 0.6, maxY: F + 3.4, minZ: PASS.z1, maxZ: AZ1 }; // (from the passage's: its archway's depth too)
      tutorsRoom = { id: 'tutors', name: 'The Tutors’ Room', box: box3, y: F, lamp: { x: (AX0 + AX1) / 2, y: F + 2.75, z: (TUTOR_Z0 + AZ1) / 2 } };
      annexRooms.push({ id: 'tutors', minX: AX0, maxX: AX1, minZ: (PASS.z1 + TUTOR_Z0) / 2, maxZ: AZ1, minY: -1, maxY: 4.6, ceilY: 3.5, dist: 2.4, rise: true });
      // cases of books on its two end walls, lamps on the south wall between the tutors, a long rug
      for (const [x, f] of [[AX0 + 0.08, Math.PI / 2], [AX1 - 0.08, -Math.PI / 2]]) {
        bookcase(x, F, -58.85, f, { w: 2.6, h: 2.4, rngB: rngA, soup: booksA });
        const x0 = f > 0 ? AX0 : AX1 - 0.6;
        solid(x0, x0 + 0.6, -58.85 - 1.35, -58.85 + 1.35, -1, F + 2.5);
        boxes.push({ minX: x0, maxX: x0 + 0.6, minY: F, maxY: F + 2.4, minZ: -58.85 - 1.35, maxZ: -58.85 + 1.35 });
      }
      for (const x of [(TUTOR_X[0] + TUTOR_X[1]) / 2, (TUTOR_X[1] + TUTOR_X[2]) / 2]) sconce(x, F + 2.2, AZ1 - 0.06, Math.PI);
      furnish.add(mesh(box(AX1 - AX0 - 1.6, 0.02, 2.7), CLOTH_GOLD, { x: (AX0 + AX1) / 2, y: F + 0.01, z: TUTOR_TABLE_Z - 0.35, shadow: false }));
      furnish.add(mesh(box(AX1 - AX0 - 1.8, 0.025, 2.5), 0x2f4a6a, { x: (AX0 + AX1) / 2, y: F + 0.015, z: TUTOR_TABLE_Z - 0.35, shadow: false }));
      TUTORS.forEach((who) => {
        const tx = TUTOR_X[who.table];
        const T = placed(furnish, tx, F, TUTOR_TABLE_Z, 0);
        const wood = stoneTone(rngA, OAK, 0.05);
        T.add(mesh(box(1.5, 0.06, 0.8), wood, { y: 0.555 }));
        T.add(mesh(box(1.36, 0.12, 0.66), tone(wood, 0.82), { y: 0.47 }));
        for (const [dx, dz] of [[-0.68, -0.33], [0.68, -0.33], [-0.68, 0.33], [0.68, 0.33]]) T.add(mesh(box(0.06, 0.52, 0.06), tone(wood, 0.78), { x: dx, y: 0.26, z: dz }));
        colliders.push({ minX: tx - 0.78, maxX: tx + 0.78, minZ: TUTOR_TABLE_Z - 0.42, maxZ: TUTOR_TABLE_Z + 0.42, y0: -1, y1: F + 0.8 });
        // on it: a lamp, papers, a book open toward the student, a pile of the tutor's own
        tableLamp(furnish, glow, tx + 0.58, F + 0.585, TUTOR_TABLE_Z + 0.22);
        openBook(furnish, tx - 0.15, F + 0.585, TUTOR_TABLE_Z - 0.1, 0, BOOK_COLOURS[(who.table * 4 + 1) % BOOK_COLOURS.length]);
        furnish.add(mesh(box(0.22, 0.014, 0.3), 0xf3eee2, { x: tx + 0.25, y: F + 0.592, z: TUTOR_TABLE_Z - 0.05, ry: -0.15 }));
        bookPile(booksA, tx - 0.55, F + 0.585, TUTOR_TABLE_Z + 0.2, rngA);
        // the student's chair before it, facing the tutor
        chair(furnish, tx, F, TUTOR_TABLE_Z - 0.82, 0, rngA);
        // the tutor, standing behind it (scholars.js LOOKS[id]), and their name on the wall behind
        const scholar = createScholar({ scene: annex, kind: who.id, x: tx, y: F, z: TUTOR_AT_Z, facing: Math.PI, seed: 61 + who.table });
        colliders.push({ x: tx, z: TUTOR_AT_Z, r: 0.3, y0: -1, y1: F + 1.6 });
        tutors.push({ id: who.id, name: who.name, scholar, x: tx, y: F, z: TUTOR_AT_Z, facing: Math.PI, table: { x: tx, z: TUTOR_TABLE_Z } });
        signs.push({ cell: TUTOR_PLATE + who.table, m: frameM(tx, F + 2.0, AZ1 - 0.08, Math.PI), w: 1.0, h: 0.25 });
        spots.push({ id: `tutor:${who.id}`, kind: 'tutor', tutor: who.id, room: 'tutors', label: 'talk with a tutor', x: tx, y: F, z: TUTOR_TABLE_Z - 1.15, radius: 1.4 });
      });
    }
    annexPlaces.library = { x: -20, y: F, z: -52, facing: Math.PI };
    annexPlaces.quiet = { x: -3.2, y: F, z: PZ, facing: Math.PI / 2 };
    annexPlaces.tutors = { x: (TUTORS_ARCH.x0 + TUTORS_ARCH.x1) / 2, y: F, z: TUTOR_Z0 + 0.55, facing: 0 };
  }
  const booksAMesh = booksA.build(new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true }), { cast: false, receive: true });
  booksAMesh.name = 'library-quiet-books';
  annex.add(booksAMesh);

  // ---------- plaques: one canvas for every name in the library ----------
  const extra = [];
  const archive = buildArchive({
    group: inside, floors, boxes, colliders, spots, carrels, places: annexPlaces,
    readers, chair, armchair, openBook,
    sign(title, sub, x, y, z, w, facing = 0) {
      const cell = 39 + extra.length;
      extra.push([title, sub]);
      signs.push({ cell, m: frameM(x, y, z, facing), w, h: w / 4 });
    },
  });
  const atlas = plaqueAtlas(extra);
  {
    const geos = [];
    for (const p of [...shelfPlaques, ...signs]) {
      const g = new THREE.PlaneGeometry(p.w, p.h);
      const cell = atlas.cell(p.cell);
      const uv = g.attributes.uv;
      for (let i = 0; i < uv.count; i++) uv.setXY(i, cell.u0 + uv.getX(i) * (cell.u1 - cell.u0), cell.v0 + uv.getY(i) * (cell.v1 - cell.v0));
      g.applyMatrix4(p.m);
      geos.push(g);
      // a frame behind it
      const fr = new THREE.Group();
      fr.applyMatrix4(p.m);
      fr.add(mesh(box(p.w + 0.08, p.h + 0.08, 0.03), BRASS, { z: -0.016 }));
      furnish.add(fr);
    }
    const plaques = new THREE.Mesh(mergeGeometries(geos, false), new THREE.MeshBasicMaterial({ map: atlas.texture, toneMapped: false }));
    plaques.name = 'library-plaques';
    inside.add(plaques);
  }

  // ---------- the screens: one canvas, a page for each ----------
  const screenSheet = screenCanvas(screens.length);
  {
    const geos = screens.map((s, i) => {
      const g = new THREE.PlaneGeometry(s.w, s.h);
      const cell = screenSheet.cell(i);
      const uv = g.attributes.uv;
      for (let k = 0; k < uv.count; k++) uv.setXY(k, cell.u0 + uv.getX(k) * (cell.u1 - cell.u0), cell.v0 + uv.getY(k) * (cell.v1 - cell.v0));
      g.applyMatrix4(s.m);
      return g;
    });
    const screenMesh = new THREE.Mesh(mergeGeometries(geos, false), new THREE.MeshBasicMaterial({ map: screenSheet.texture, toneMapped: false }));
    screenMesh.name = 'library-screens';
    inside.add(screenMesh);
    screenSheet.mesh = screenMesh;
  }

  // ---------- fold it all down ----------
  bakeDeep(shell, { smallBelow: 0.2 });
  bakeDeep(furnish, { smallBelow: 0.25 });
  // inside the rock nothing needs to throw the sun's shadow: only the rock itself keeps it out
  for (const g of [shell, furnish]) g.traverse((o) => o.isMesh && (o.castShadow = false));
  const bookMesh = books.build(new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true }), { cast: false, receive: true });
  bookMesh.name = 'library-books';
  inside.add(bookMesh);
  const glowMat = new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false });
  const glowMesh = glow.build(glowMat, { cast: false, receive: false, normals: false });
  glowMesh.name = 'library-lamps';
  inside.add(glowMesh);
  inside.add(astro);

  // ---------- the camera's room ----------
  // (the Quiet Rooms' first: the first room that holds him is his — they meet at their partitions' middles and the
  // hall's east face, so there is no gap between two where he would be in none)
  const rooms = [...annexRooms, ...archive.rooms, { id: 'library', minX: IX0, maxX: IX1, minZ: IZ0, maxZ: IZ1, minY: -1, maxY: 12, ceilY: 7.6, dist: 4.5 }];
  // (the campus's roomAt over these, with holdsAt: none of them overlaps any other room of the campus's)
  const roomOf = (p) => {
    const y = p.y ?? F;
    return rooms.find((r) => holdsAt(r, p.x, y, p.z))?.id ?? null;
  };

  // ---------- what moves ----------
  let t = 0;
  let screenT = 0;
  let driven = 99; // seconds since the campus last drove the librarian itself
  const ownUpdate = librarian.update;
  librarian.update = (dt, opts) => {
    driven = 0;
    ownUpdate(dt, opts);
  };
  // the tutors likewise: the campus (main.js) may step them itself, with who they talk to; else update() does
  const tutorOwn = tutors.map((T) => {
    const own = T.scholar.update;
    const t = { own, driven: 99 };
    T.scholar.update = (dt, opts) => {
      t.driven = 0;
      own(dt, opts);
    };
    return t;
  });
  const head = new THREE.Vector3();
  const haze = new THREE.Color();
  let day = 1; // how much daylight there is outside, 0..1
  const LAMPS = lights.map((l) => l.intensity);
  const hallPosition = hallLight.position.clone();
  const SEEN_WITHIN = 30; // past this from the box, nothing inside it can be seen (the crag is round it)
  function update(dt, playerPos = null) {
    t += dt;
    for (const p of printers) p.update(dt); // a page goes on printing whoever is looking
    for (const d of doors) d.swing.update(dt, playerPos ?? undefined); // (seen or not: a door's box is the world's)
    if (playerPos) seenAt = playerPos;
    if (playerPos) {
      const away = Math.hypot(Math.max(L.x0 - playerPos.x, playerPos.x - L.x1, 0), Math.max(L.z0 - playerPos.z, playerPos.z - L.z1, 0));
      const inArchive = playerPos.z <= ARCHIVE.door.z && playerPos.z >= ARCHIVE.z0 - 1 &&
        playerPos.x >= ARCHIVE.x0 - 1 && playerPos.x <= ARCHIVE.x1 + 1 && playerPos.y < ARCHIVE.ceil;
      const seen = inArchive || away < SEEN_WITHIN;
      // Reuse one of the hall lamps for a warm pool under the reader's
      // nearest pendant. No additional light in the campus shader.
      if (inArchive && playerPos.z < -68) {
        hallLight.position.set(playerPos.x + 1, playerPos.y + 3.19, playerPos.z - 1);
      } else hallLight.position.copy(hallPosition);
      if (seen !== inside.visible) {
        inside.visible = seen;
        lights.forEach((l, i) => (l.intensity = seen ? LAMPS[i] : 0));
      }
      if (!seen) return;
      // the Quiet Rooms' things: while he is in the wing (or at its door), or its door is not shut
      const quietDoor = doors.find((d) => d.id === 'quiet-door');
      // (in the wing is past the hall's east face: with its door shut nothing of it can be seen from the hall, however near
      // — the computers and a printer stand by that door)
      const inWing = playerPos.x > IX1 && playerPos.x < A.x1 && playerPos.z > A.z0 && playerPos.z < A.z1;
      const wing = !quietDoor || inWing || quietDoor.swing.state !== 'shut';
      if (wing !== annex.visible) annex.visible = wing;
    }
    readers.update(dt, playerPos);
    archive.update(dt, playerPos);
    // the screens: their pages scroll on, now and then; the glass shimmers
    screenT += dt;
    const near = !playerPos || Math.hypot(playerPos.x + 20, playerPos.z + 57) < 45;
    if (near && screenT > 0.4) {
      screenT = 0;
      screenSheet.draw(t);
    }
    screenSheet.mesh.material.color.setScalar(0.93 + 0.05 * Math.sin(t * 1.7) + 0.02 * Math.sin(t * 13.1));
    // the daylight outside, read from the scene's haze (the sky sets it by the hour): the light-well's
    // patch of sky and the falls' light are bright by day, dim and blue by night
    let root = group;
    while (root.parent) root = root.parent;
    if (root.fog) {
      haze.copy(root.fog.color);
      day = Math.min(1, (0.3 * haze.r + 0.59 * haze.g + 0.11 * haze.b) / 0.62);
      skyDisc.material.color.copy(haze).multiplyScalar(1.25 + 0.2 * day);
    }
    beam.material.opacity = 0.085 * day;
    pool.material.opacity = 0.22 * day;
    motes.material.opacity = 0.25 + 0.55 * day;
    curtain.material.opacity = 0.1 * (0.3 + 0.7 * day);
    // the falls' light: streaks falling, the floor's ripples moving, the light trembling
    fallTex.offset.y = (t * 0.55) % 1;
    causticTex.offset.set((t * 0.045) % 1, (t * 0.07) % 1);
    caustics.material.opacity = (0.27 + 0.05 * Math.sin(t * 2.3) + 0.03 * Math.sin(t * 5.9)) * (0.25 + 0.75 * day);
    fallsLight.intensity = LAMPS[2] * (0.3 + 0.7 * day) * (0.86 + 0.1 * Math.sin(t * 3.1) + 0.06 * Math.sin(t * 7.7 + 1.3));
    // the lamps' flames, all at once
    glowMat.color.setScalar(0.94 + 0.04 * Math.sin(t * 6.3) + 0.03 * Math.sin(t * 11.9 + 2));
    // the motes, turning slowly in the light-well's beam
    for (let i = 0; i < MOTES; i++) {
      const s = moteSeed[i];
      const y = F + 0.4 + ((s.y + t * s.s * 0.12) % 1) * (W.top - F - 1.6);
      const k = (y - F) / (W.top - F);
      const r = s.r * W.r * (1.8 - 0.85 * k);
      const a = s.a + t * s.w * 0.1;
      motePos[i * 3] = W.x + Math.sin(a) * r;
      motePos[i * 3 + 1] = y;
      motePos[i * 3 + 2] = W.z + Math.cos(a) * r;
    }
    motes.geometry.attributes.position.needsUpdate = true;
    astro.rotation.z = -t * 0.035;
    // the librarian breathes and looks up at whoever comes near — unless the campus drives him itself
    driven += dt;
    if (driven > 0.25) {
      let gaze = null;
      if (playerPos && Math.hypot(playerPos.x - libAt.x, playerPos.z - libAt.z) < 6) gaze = head.set(playerPos.x, (playerPos.y ?? F) + 1.3, playerPos.z);
      ownUpdate(dt, { gaze });
    }
    tutors.forEach((T, i) => {
      const o = tutorOwn[i];
      o.driven += dt;
      if (o.driven <= 0.25) return;
      let gaze = null;
      // (only from within their own room: through the partition they see nobody)
      if (playerPos && playerPos.z > TUTOR_Z0 - 0.4 && Math.hypot(playerPos.x - T.x, playerPos.z - T.z) < 6) gaze = head.set(playerPos.x, (playerPos.y ?? F) + 1.3, playerPos.z);
      o.own(dt, { gaze });
    });
  }
  update(0, null);

  // The spots, each { id, kind, label, x, y, z, radius } (y: the floor it is on):
  //   shelf:<class id>   kind 'shelf', shelf: the class's id — its shelf behind its arch (cs101 … cs303),
  //                      or up on the gallery's English bay (eng101 … eng303) or its Software
  //                      Engineering bay (se201 … se303)
  //   shelf:further      kind 'shelf', shelf: 'further' — Further Reading, on the gallery at the stair's head
  //   archive-<college>  kind 'shelf', shelf: 'campus:<college>' — on the archive's rear wall
  //   coffee             kind 'coffee' — Pia's counter just beyond the north-west arch
  //   carrel:<i>         kind 'carrel', seat: i — seats.carrels[i], west gallery and archive
  //   computer:<i>       kind 'computer', seat: i, printer: the nearest printer's index — seats.computers[i]
  //   printer:<i>        kind 'printer', index: i — printers[i], where a man stands at its tray
  //   librarian          kind 'person' — before his counter
  //   catalogue          kind 'catalogue' — the card catalogue beside the counter
  // and in the Quiet Rooms (a spot with a `room` is for a man in that camera room alone — main.js asks):
  //   quiet-door         kind 'door' — the oak door from the hall; label 'open the door' | 'shut the door', act(man)
  //                      toggles it → true | 'in-the-way' (then say `refused`). No room: offered from both sides — and
  //                      `off` while he stands in any other room, as update last saw where he stands (its reach
  //                      would carry it through a partition: Study Room I's corner by its bookcase is 1.7 from it)
  //   study-door:<i>     kind 'door' — a study room's, likewise
  //   whiteboard:<i>     kind 'whiteboard', board: i, room 'study:<i>' — before studyRooms[i].board
  //   study-seat:<i>     kind 'study-seat', seat: i, room 'study:<i>' — seats.studies[i], at the table facing the board
  //   tutor:<id>         kind 'tutor', tutor: id, room 'tutors' — before that tutor's table (school/tutors.js)
  return {
    group,
    coffee: async () => (await import('./coffee.js')).orderCoffee(),
    colliders,
    boxes,
    rooms,
    spots,
    seats: { carrels, computers, studies: studySeats },
    printers,
    librarian,
    vines,
    lights,
    update,
    // the Quiet Rooms (The Tutors and the Quiet Rooms, 2026-12-13)
    studyRooms, // [{ id, name, box, y, lamp, door: swing, seat, board: { group, face, canvas, texture, refresh(), width, height, x, y, z, facing } }]
    tutors, // [{ id, name, scholar, x, y, z, facing, table: { x, z } }]
    tutorsRoom, // { id: 'tutors', name, box, y, lamp } — for the campus's one room light
    passage, // { id: 'quiet', name, box, y, lamp } — likewise
    doors, // [{ id: 'quiet-door' | 'study-door:<i>', swing }] — every load finds them shut
    places: annexPlaces, // { library, quiet, 'study-1', 'study-2', tutors }: { x, y, z, facing }
  };
}

// ---------- the arcades ----------

// An arcade along one axis: square piers, and between them round arches whose
// spandrels are filled solid up to its head — each arch a ring of dressed
// voussoirs a little proud of both faces, its keystone standing out.
//   axis 'x' | 'z', at: where it stands across · from, to: its ends · y0, y1: foot and head
//   t: thickness · top: the arches' crowns · bays: [{ a0, a1 }] the openings
// Its piers and heads go into `boxes` (the camera's guard) and `colliders`.
function arcade(g, boxes, colliders, { axis, at, from, to, y0, y1, t, top, bays, rng }) {
  const P = (a, y, s) => (axis === 'z' ? [at + s, y, a] : [a, y, at + s]);
  const half = t / 2;
  const span = (a0, a1, b0, b1) => (axis === 'z' ? { minX: at - half, maxX: at + half, minY: b0, maxY: b1, minZ: a0, maxZ: a1 } : { minX: a0, maxX: a1, minY: b0, maxY: b1, minZ: at - half, maxZ: at + half });
  const sorted = [...bays].sort((p, q) => p.a0 - q.a0);
  const pier = (a0, a1) => {
    if (a1 - a0 < 1e-3) return;
    const b = span(a0, a1, y0, y1);
    g.add(mesh(box(b.maxX - b.minX, y1 - y0, b.maxZ - b.minZ), stoneTone(rng, SAND, 0.025), { x: (b.minX + b.maxX) / 2, y: (y0 + y1) / 2, z: (b.minZ + b.maxZ) / 2 }));
    boxes.push(b);
    colliders.push({ minX: b.minX, maxX: b.maxX, minZ: b.minZ, maxZ: b.maxZ, y0, y1 });
  };
  let a = from;
  for (const b of sorted) {
    pier(a, b.a0);
    a = b.a1;
  }
  pier(a, to);
  for (const b of sorted) {
    const r = (b.a1 - b.a0) / 2;
    const c = (b.a0 + b.a1) / 2;
    const spring = top - r;
    const onArc = (th, rr) => [c + Math.cos(th) * rr, spring + Math.sin(th) * rr];
    // the spandrels: from the arch's curve straight up to the head, in slices
    const n = 16;
    for (let i = 0; i < n; i++) {
      const pts = [];
      for (const th of [Math.PI - (Math.PI * i) / n, Math.PI - (Math.PI * (i + 1)) / n]) {
        const [u, y] = onArc(th, r);
        for (const s of [-half, half]) pts.push(P(u, y, s), P(u, y1, s));
      }
      g.add(mesh(hull(pts), stoneTone(rng, SAND, 0.02)));
    }
    // the ring of voussoirs
    const m = 11;
    for (let i = 0; i < m; i++) {
      const key = i === (m - 1) / 2;
      const pts = [];
      for (const th of [Math.PI - (Math.PI * i) / m, Math.PI - (Math.PI * (i + 1)) / m]) {
        for (const rr of [r - 0.02, r + (key ? 0.4 : 0.3)]) {
          const [u, y] = onArc(th, rr);
          for (const s of [-half - (key ? 0.07 : 0.04), half + (key ? 0.07 : 0.04)]) pts.push(P(u, y, s));
        }
      }
      g.add(mesh(hull(pts), key ? SAND_LIGHT : stoneTone(rng, i % 2 ? SAND_LIGHT : tone(SAND_LIGHT, 0.95), 0.02)));
    }
    // the head over the opening stops the camera's eye (not a man: it is above him)
    const h = span(b.a0, b.a1, top - 0.1, y1);
    boxes.push(h);
    colliders.push({ minX: h.minX, maxX: h.maxX, minZ: h.minZ, maxZ: h.maxZ, y0: spring, y1 });
  }
}

// ---------- the Quiet Rooms' doors ----------

// The round head of an opening in a wall along x (a partition of the Quiet Rooms, laid with a plain opening as
// high as `top`): the stone between the arch's curve and the opening's top, in slices (as the arcades'
// spandrels), and a ring of dressed voussoirs through the wall, standing a little proud of both its faces, its
// keystone standing out. Scenery only: the wall's own lintel, from `top` up, is its collider and its box.
function roundHead(g, { at, a0, a1, top, t, J = 0.25, proud = 0.04, rng }) {
  const r = (a1 - a0) / 2;
  const c = (a0 + a1) / 2;
  const spring = top - r;
  const at2 = (th, rr) => [c + Math.cos(th) * rr, spring + Math.sin(th) * rr];
  const n = 14;
  for (let i = 0; i < n; i++) {
    const pts = [];
    for (const th of [Math.PI - (Math.PI * i) / n, Math.PI - (Math.PI * (i + 1)) / n]) {
      const [u, y] = at2(th, r);
      for (const s of [-t / 2, t / 2]) pts.push([u, y, at + s], [u, top, at + s]);
    }
    g.add(mesh(hull(pts), stoneTone(rng, SAND, 0.02)));
  }
  const m = r > 1 ? 11 : 9;
  for (let i = 0; i < m; i++) {
    const key = i === (m - 1) / 2;
    const pts = [];
    for (const th of [Math.PI - (Math.PI * i) / m, Math.PI - (Math.PI * (i + 1)) / m]) {
      for (const rr of [r - 0.01, r + J + (key ? 0.08 : 0)]) {
        const [u, y] = at2(th, rr);
        const d = t / 2 + proud + (key ? 0.03 : 0);
        pts.push([u, Math.min(y, top + (key ? 0.08 : 0)), at - d], [u, Math.min(y, top + (key ? 0.08 : 0)), at + d]);
      }
    }
    g.add(mesh(hull(pts), key ? SAND_LIGHT : stoneTone(rng, i % 2 ? SAND_LIGHT : tone(SAND_LIGHT, 0.95), 0.02)));
  }
  // the imposts the arch springs from, on both faces of each jamb
  for (const u of [a0 - 0.09, a1 + 0.09]) g.add(mesh(box(0.2, 0.12, t + proud * 2 + 0.04), SAND_DARK, { x: u, y: spring - 0.06, z: at }));
}

// The camera's boxes for a round head's spandrels: the stone between the arch's curve and the opening's square top
// (the wall's own boxes stop at that top), in steps that stand wholly in the stone — each from the curve's highest
// point over its width up to the top — so that the eye is stopped there, and does not pass into the stone's corners.
function spandrelBoxes({ at, a0, a1, top, t }) {
  const r = (a1 - a0) / 2;
  const steps = Math.max(4, Math.ceil(r * 6)); // (a step a hand wide or less: the stone left over the curve beneath each is a sliver)
  const c = (a0 + a1) / 2;
  const spring = top - r;
  const out = [];
  for (let i = 0; i < steps; i++) {
    const w0 = (r * i) / steps; // from the jamb, inward
    const w1 = (r * (i + 1)) / steps;
    const y = spring + Math.sqrt(Math.max(0, r * r - (r - w1) * (r - w1))); // the curve's height at the step's inner edge
    if (top - y < 0.02) break;
    for (const [u0, u1] of [[a0 + w0, a0 + w1], [a1 - w1, a1 - w0]]) out.push({ minX: u0, maxX: u1, minY: y, maxY: top, minZ: at - t / 2, maxZ: at + t / 2 });
  }
  return out;
}

// A round-headed oak door that swings (the Quiet Rooms'): a pivot at its hinge, standing at (x, y, z) and
// turned to rot0, with the leaf along the pivot's own +z from the hinge (0 … w) — as tall as `spring` and then
// round over the top — its thickness to the pivot's −x (side −1) or +x (side +1). Boards edged by dark seams,
// iron straps and a ring on both faces. The leaf is baked onto the pivot, which is the swing's part: nothing
// else may bake it (the caller adds the pivot outside every bakeDeep root).
function swingingLeaf({ x, y, z, rot0 = 0, w, spring, side = -1, rng }) {
  const pivot = new THREE.Group();
  pivot.position.set(x, y, z);
  pivot.rotation.y = rot0;
  const T = 0.07;
  const r = w / 2;
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  shape.lineTo(w, 0);
  shape.lineTo(w, spring);
  shape.absarc(r, spring, r, 0, Math.PI, false);
  shape.lineTo(0, 0);
  const geo = new THREE.ExtrudeGeometry(shape, { depth: T, bevelEnabled: false, curveSegments: 10 });
  geo.rotateY(-Math.PI / 2); // the shape's x → the pivot's +z (along the leaf); its depth → the pivot's −x
  if (side > 0) geo.translate(T, 0, 0);
  const leaf = new THREE.Group();
  const wood = stoneTone(rng, 0x6a4a30, 0.05);
  leaf.add(mesh(geo, wood, { shadow: false }));
  const faces = side > 0 ? [T + 0.003, -0.003] : [0.003, -T - 0.003];
  const heightAt = (a) => spring + Math.sqrt(Math.max(0, r * r - (a - r) * (a - r)));
  for (const fx of faces) {
    // the seams between its boards
    for (let k = 1; k < 5; k++) {
      const a = (w * k) / 5;
      const h = heightAt(a) - 0.05;
      leaf.add(mesh(box(0.004, h, 0.014), tone(wood, 0.62), { x: fx, y: h / 2 + 0.02, z: a, shadow: false }));
    }
    // iron straps, and a ring near the free edge
    for (const sy of [0.42, spring * 0.62, spring - 0.12]) leaf.add(mesh(box(0.012, 0.06, w - 0.12), 0x3a3836, { x: fx, y: sy, z: w / 2, shadow: false }));
    leaf.add(mesh(new THREE.TorusGeometry(0.055, 0.011, 4, 10), 0x4a4644, { x: fx + Math.sign(fx) * 0.01, y: 1.0, z: w - 0.17, ry: Math.PI / 2, shadow: false }));
  }
  bake(leaf);
  pivot.add(leaf);
  return pivot;
}

// ---------- furniture, each in its own frame (+z its front) ----------

// a chair at a table: its seat at the right height for these short folk (desk.js's), facing `facing`
function chair(parent, x, y, z, facing, rng) {
  const C = new THREE.Group();
  C.position.set(x, y, z);
  C.rotation.y = facing;
  parent.add(C);
  const wood = stoneTone(rng, OAK, 0.06);
  C.add(mesh(box(0.42, 0.06, 0.44), wood, { y: 0.27 }));
  for (const [dx, dz] of [[-0.17, -0.18], [0.17, -0.18], [-0.17, 0.18], [0.17, 0.18]]) C.add(mesh(box(0.05, 0.27, 0.05), tone(wood, 0.8), { x: dx, y: 0.135, z: dz }));
  C.add(mesh(box(0.42, 0.55, 0.05), tone(wood, 0.92), { y: 0.56, z: -0.2 }));
  C.add(mesh(box(0.3, 0.05, 0.3), CLOTH_TEAL, { y: 0.31, z: 0.01 }));
}

// a deep reading chair, upholstered in the university's teal
function armchair(parent, x, y, z, facing, rng) {
  const C = new THREE.Group();
  C.position.set(x, y, z);
  C.rotation.y = facing;
  parent.add(C);
  const cloth = stoneTone(rng, CLOTH_TEAL, 0.05);
  C.add(mesh(box(0.8, 0.26, 0.7), cloth, { y: 0.22 }));
  C.add(mesh(box(0.66, 0.1, 0.56), tone(cloth, 1.12), { y: 0.38, z: 0.04 }));
  C.add(mesh(box(0.8, 0.72, 0.16), cloth, { y: 0.55, z: -0.3, rx: -0.12 }));
  for (const s of [-1, 1]) C.add(mesh(box(0.13, 0.42, 0.7), tone(cloth, 0.92), { x: s * 0.38, y: 0.4 }));
  for (const [dx, dz] of [[-0.34, -0.28], [0.34, -0.28], [-0.34, 0.28], [0.34, 0.28]]) C.add(mesh(box(0.06, 0.1, 0.06), OAK_DARK, { x: dx, y: 0.05, z: dz }));
  C.add(mesh(box(0.34, 0.22, 0.12), CLOTH_GOLD, { y: 0.6, z: -0.18, rx: -0.2 })); // a cushion
}

// a book lying open (built of boards, baked with the furniture)
function openBook(parent, x, y, z, facing, colour) {
  const B = new THREE.Group();
  B.position.set(x, y, z);
  B.rotation.y = facing;
  parent.add(B);
  B.add(mesh(box(0.42, 0.012, 0.29), colour, { y: 0.006 }));
  for (const s of [-1, 1]) B.add(mesh(box(0.19, 0.03, 0.27), 0xf3ecda, { x: s * 0.1, y: 0.025, rz: s * -0.07 }));
  B.add(mesh(box(0.15, 0.004, 0.012), 0x5a5048, { x: -0.1, y: 0.043, z: -0.06, shadow: false }));
  B.add(mesh(box(0.15, 0.004, 0.012), 0x5a5048, { x: -0.1, y: 0.043, z: -0.02, shadow: false }));
  B.add(mesh(box(0.15, 0.004, 0.012), 0x5a5048, { x: 0.1, y: 0.043, z: -0.04, shadow: false }));
}

// a pile of books lying on a table (into the books' mesh)
function bookPile(soup, x, y, z, rng) {
  let yy = 0;
  const n = 2 + Math.floor(rng() * 4);
  for (let k = 0; k < n; k++) {
    const t = 0.04 + rng() * 0.035;
    const w = 0.22 + rng() * 0.1;
    const d = 0.16 + rng() * 0.06;
    const m = M4(x, y + yy, z, 0, rng() * Math.PI, Math.PI / 2).multiply(M4(-t / 2, 0, -d / 2));
    bookAt(soup, m, t, w, d, BOOK_COLOURS[Math.floor(rng() * BOOK_COLOURS.length)], { all: true });
    yy += t;
  }
}

// a reading lamp: a brass stem, its glass glowing
function tableLamp(parent, glow, x, y, z) {
  parent.add(mesh(new THREE.CylinderGeometry(0.07, 0.09, 0.03, 8), BRASS, { x, y: y + 0.015, z }));
  parent.add(mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.2, 5), BRASS, { x, y: y + 0.12, z }));
  parent.add(mesh(new THREE.CylinderGeometry(0.035, 0.08, 0.04, 8), BRASS, { x, y: y + 0.22, z }));
  glow.geo(new THREE.SphereGeometry(0.075, 8, 5), 0xffd99a, M4(x, y + 0.29, z));
  glow.geo(new THREE.ConeGeometry(0.02, 0.05, 5), 0xfff4cc, M4(x, y + 0.3, z));
}

// a standing lamp beside a chair
function floorLamp(parent, glow, x, y, z, colliders) {
  colliders?.push({ x, z, r: 0.2, y0: y - 0.1, y1: y + 1.8 });
  parent.add(mesh(new THREE.CylinderGeometry(0.16, 0.2, 0.05, 8), BRASS, { x, y: y + 0.025, z }));
  parent.add(mesh(new THREE.CylinderGeometry(0.02, 0.025, 1.4, 5), BRASS, { x, y: y + 0.72, z }));
  parent.add(mesh(new THREE.CylinderGeometry(0.06, 0.12, 0.05, 8), BRASS, { x, y: y + 1.45, z }));
  glow.geo(new THREE.CylinderGeometry(0.1, 0.12, 0.22, 7), 0xffd48a, M4(x, y + 1.58, z));
  parent.add(mesh(new THREE.ConeGeometry(0.15, 0.1, 7), BRASS, { x, y: y + 1.73, z }));
}

// a great lantern hung on its chain
function hangingLantern(parent, glow, x, y, z) {
  parent.add(mesh(new THREE.ConeGeometry(0.26, 0.24, 6), BRASS, { x, y: y + 0.42, z }));
  parent.add(mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.05, 6), BRASS, { x, y: y + 0.28, z }));
  parent.add(mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.05, 6), BRASS, { x, y: y - 0.22, z }));
  parent.add(mesh(new THREE.ConeGeometry(0.06, 0.14, 6), BRASS, { x, y: y - 0.32, z, rx: Math.PI }));
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    parent.add(mesh(box(0.025, 0.5, 0.025), BRASS, { x: x + Math.sin(a) * 0.2, y: y + 0.03, z: z + Math.cos(a) * 0.2 }));
  }
  glow.geo(new THREE.CylinderGeometry(0.18, 0.18, 0.44, 6), 0xffcf7a, M4(x, y + 0.03, z));
}

// A computer of Highstrand: an oak writing desk with brass fittings, a screen in a
// brass frame standing at its back, an ivory keyboard, a crystal orb for a mouse,
// and a chair. The desk faces `facing` (he sits looking that way). Returns the seat.
function computerDesk(parent, glow, screens, x, y, z, facing, rng) {
  const D = new THREE.Group();
  D.position.set(x, y, z);
  D.rotation.y = facing;
  parent.add(D);
  D.updateMatrix();
  const wood = stoneTone(rng, OAK, 0.05);
  D.add(mesh(box(1.15, 0.07, 0.62), wood, { y: 0.55 }));
  D.add(mesh(box(1.19, 0.03, 0.03), BRASS, { y: 0.55, z: -0.31 })); // a brass edge toward him
  for (const s of [-1, 1]) {
    D.add(mesh(box(0.06, 0.52, 0.56), tone(wood, 0.85), { x: s * 0.52, y: 0.27 }));
    D.add(mesh(box(0.08, 0.04, 0.6), BRASS, { x: s * 0.52, y: 0.03 }));
  }
  D.add(mesh(box(1.0, 0.4, 0.04), tone(wood, 0.8), { y: 0.32, z: 0.28 }));
  D.add(mesh(box(0.3, 0.12, 0.5), tone(wood, 0.92), { x: 0.36, y: 0.44 })); // a drawer
  D.add(mesh(box(0.06, 0.02, 0.02), BRASS, { x: 0.36, y: 0.44, z: -0.26 }));
  // the screen: a brass frame on a stand, its glass glowing (the glass itself is drawn with the other screens)
  const sy = 0.94;
  const sz = 0.17;
  D.add(mesh(box(0.66, 0.5, 0.05), BRASS, { y: sy, z: sz + 0.03, rx: 0.08 }));
  D.add(mesh(box(0.58, 0.42, 0.02), 0x10201e, { y: sy, z: sz, rx: 0.08 }));
  D.add(mesh(box(0.08, 0.3, 0.06), BRASS, { y: 0.72, z: sz + 0.08 }));
  D.add(mesh(new THREE.CylinderGeometry(0.12, 0.15, 0.03, 8), BRASS, { y: 0.6, z: sz + 0.06 }));
  D.add(mesh(new THREE.SphereGeometry(0.05, 6, 4), CLOTH_GOLD, { y: sy + 0.29, z: sz + 0.03 })); // a crest: the university's sun
  for (const s of [-1, 1]) D.add(mesh(new THREE.TorusGeometry(0.05, 0.012, 4, 10), BRASS, { x: s * 0.33, y: sy + 0.2, z: sz + 0.03 })); // scrolled corners
  screens.push({ m: new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, facing, 0)), new THREE.Vector3(1, 1, 1)).multiply(M4(0, sy, sz - 0.013, -0.08, Math.PI, 0)), w: 0.52, h: 0.37 });
  // the keyboard: an oak board of ivory keys
  D.add(mesh(box(0.54, 0.03, 0.18), OAK_DARK, { y: 0.6, z: -0.12 }));
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 11 - r; c++) {
      D.add(mesh(box(0.034, 0.014, 0.036), 0xeee4cc, { x: -0.215 + r * 0.02 + c * 0.043, y: 0.62, z: -0.17 + r * 0.045, shadow: false }));
    }
  }
  D.add(mesh(box(0.22, 0.014, 0.036), 0xeee4cc, { y: 0.62, z: -0.05, shadow: false })); // the space bar
  // the orb that does a mouse's work: a crystal on a brass cup
  D.add(mesh(new THREE.CylinderGeometry(0.035, 0.045, 0.025, 8), BRASS, { x: 0.38, y: 0.6, z: -0.1 }));
  glow.geo(new THREE.IcosahedronGeometry(0.04, 1), 0x7fe0d4, D.matrix.clone().multiply(M4(0.38, 0.645, -0.1)));
  // a few sheets and a quill
  D.add(mesh(box(0.2, 0.01, 0.27), 0xf3eee2, { x: -0.42, y: 0.595, z: -0.08, ry: 0.15 }));
  D.add(mesh(box(0.01, 0.01, 0.22), 0xf2efe6, { x: -0.38, y: 0.62, z: -0.02, rx: 0.4, ry: 0.3 }));
  // the chair
  const cz = -0.62;
  D.add(mesh(box(0.44, 0.06, 0.46), tone(wood, 0.92), { y: 0.26, z: cz }));
  for (const [dx, dz] of [[-0.17, -0.19], [0.17, -0.19], [-0.17, 0.19], [0.17, 0.19]]) D.add(mesh(box(0.05, 0.26, 0.05), tone(wood, 0.8), { x: dx, y: 0.13, z: cz + dz }));
  D.add(mesh(box(0.42, 0.5, 0.05), tone(wood, 0.92), { y: 0.52, z: cz - 0.2 }));
  D.add(mesh(box(0.32, 0.05, 0.32), CLOTH_TEAL, { y: 0.3, z: cz + 0.01 }));
  return { x: x + Math.sin(facing) * -0.6, z: z + Math.cos(facing) * -0.6, y, facing };
}

// A study carrel: a desk between oak partitions, a shelf of books over it and a lamp
// under the shelf. Facing `facing` (he sits looking that way, at the wall). Returns the seat.
function carrel(parent, soup, glow, x, y, z, facing, rng) {
  const D = new THREE.Group();
  D.position.set(x, y, z);
  D.rotation.y = facing;
  parent.add(D);
  D.updateMatrix();
  const m = D.matrix.clone();
  const wood = stoneTone(rng, OAK, 0.05);
  D.add(mesh(box(1.2, 0.07, 0.62), wood, { y: 0.55 }));
  D.add(mesh(box(1.1, 0.4, 0.04), tone(wood, 0.82), { y: 0.32, z: 0.28 }));
  for (const s of [-1, 1]) {
    D.add(mesh(box(0.05, 1.45, 0.7), tone(wood, 0.9), { x: s * 0.63, y: 0.72, z: 0.0 })); // the partitions
    D.add(mesh(box(0.08, 0.04, 0.74), BRASS, { x: s * 0.63, y: 1.46 }));
  }
  D.add(mesh(box(1.22, 0.9, 0.04), tone(wood, 0.78), { y: 1.05, z: 0.32 })); // the back
  D.add(mesh(box(1.2, 0.035, 0.3), wood, { y: 1.12, z: 0.17 })); // the shelf
  fillShelf(soup, m.clone().multiply(M4(0, 0, 0.3, 0, Math.PI, 0)), { a0: -0.56, a1: 0.56, y: 1.14, room: 0.32, depth: 0.28, rng });
  // the lamp under the shelf, and on the desk an open book, a notebook and ink
  D.add(mesh(box(0.5, 0.03, 0.05), BRASS, { y: 1.08, z: 0.06 }));
  glow.geo(new THREE.CylinderGeometry(0.035, 0.035, 0.42, 6), 0xffdca0, m.clone().multiply(M4(0, 1.05, 0.06, 0, 0, Math.PI / 2)));
  openBook(D, -0.1, 0.585, -0.06, 0, BOOK_COLOURS[Math.floor(rng() * BOOK_COLOURS.length)]);
  D.add(mesh(box(0.18, 0.015, 0.24), 0xf3eee2, { x: 0.33, y: 0.595, z: -0.05, ry: -0.2 }));
  D.add(mesh(new THREE.CylinderGeometry(0.035, 0.045, 0.06, 6), 0x2a2a3a, { x: 0.45, y: 0.615, z: 0.15 }));
  // the chair
  const cz = -0.62;
  D.add(mesh(box(0.44, 0.06, 0.46), tone(wood, 0.92), { y: 0.26, z: cz }));
  for (const [dx, dz] of [[-0.17, -0.19], [0.17, -0.19], [-0.17, 0.19], [0.17, 0.19]]) D.add(mesh(box(0.05, 0.26, 0.05), tone(wood, 0.8), { x: dx, y: 0.13, z: cz + dz }));
  D.add(mesh(box(0.42, 0.5, 0.05), tone(wood, 0.92), { y: 0.52, z: cz - 0.2 }));
  D.add(mesh(box(0.32, 0.05, 0.32), CLOTH_GOLD, { y: 0.3, z: cz + 0.01 }));
  return { x: x + Math.sin(facing) * -0.6, z: z + Math.cos(facing) * -0.6, y, facing };
}

// ---------- the printers ----------

const PAPER = 0xf4efe2;
const PAPER_MAT = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true });
const LIT = new THREE.MeshBasicMaterial({ color: 0xffb347, toneMapped: false });
const SHEET = { w: 0.3, d: 0.38, t: 0.007 };
let sheetGeo = null;
function sheetGeometry() {
  if (sheetGeo) return sheetGeo;
  const g = new THREE.Group();
  g.add(mesh(box(SHEET.w, SHEET.t, SHEET.d), PAPER));
  g.add(mesh(box(SHEET.w * 0.5, 0.002, 0.03), CLOTH_TEAL, { x: -SHEET.w * 0.18, y: SHEET.t / 2 + 0.001, z: -SHEET.d * 0.36 })); // a heading
  for (let i = 0; i < 6; i++) g.add(mesh(box(SHEET.w * (0.55 + ((i * 37) % 30) / 100), 0.002, 0.012), 0x4a4440, { x: -SHEET.w * 0.05, y: SHEET.t / 2 + 0.001, z: -SHEET.d * 0.22 + i * 0.045 }));
  bake(g);
  sheetGeo = g.children[0].geometry;
  return sheetGeo;
}

// A printer of Highstrand: an oak cabinet with reams in it, and on it a machine of
// brass and oak — a hood, a wheel on its side that turns with the roller in its
// mouth, a lamp that blinks — and a brass tray in front where the sheets come to
// lie. Its frame: `facing` is the way its tray looks (toward whoever stands at it).
function buildPrinter(staticParent, liveParent, { x, y, z, facing, index, rng }) {
  const m = new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, facing, 0)), new THREE.Vector3(1, 1, 1));
  const S = new THREE.Group();
  S.applyMatrix4(m);
  staticParent.add(S);
  const wood = stoneTone(rng, OAK, 0.05);
  // the cabinet: open in front, reams of paper on its shelf
  S.add(mesh(box(1.0, 0.06, 0.62), wood, { y: 0.72 }));
  S.add(mesh(box(1.0, 0.06, 0.62), tone(wood, 0.85), { y: 0.06 }));
  for (const s of [-1, 1]) S.add(mesh(box(0.06, 0.7, 0.62), tone(wood, 0.9), { x: s * 0.47, y: 0.38 }));
  S.add(mesh(box(0.9, 0.66, 0.03), tone(wood, 0.75), { y: 0.38, z: -0.29 }));
  S.add(mesh(box(0.9, 0.03, 0.56), wood, { y: 0.38 }));
  for (const c of [-0.24, 0.2]) S.add(mesh(box(0.36, 0.16, 0.42), PAPER, { x: c, y: 0.17, z: 0.02 }));
  S.add(mesh(box(0.38, 0.1, 0.44), PAPER, { x: -0.2, y: 0.46 }));
  for (const s of [-1, 1]) for (const yy of [0.1, 0.68]) S.add(mesh(box(0.08, 0.06, 0.64), BRASS, { x: s * 0.5, y: yy }));
  // the tray in front, on two brass arms
  S.add(mesh(box(0.38, 0.018, 0.4), BRASS, { y: 0.765, z: 0.42 }));
  S.add(mesh(box(0.38, 0.04, 0.018), BRASS, { y: 0.79, z: 0.62 }));
  for (const s of [-1, 1]) S.add(mesh(box(0.018, 0.04, 0.4), BRASS, { x: s * 0.19, y: 0.785, z: 0.42 }));
  // the blank paper waiting at its back, in a rack
  S.add(mesh(box(0.36, 0.3, 0.035), BRASS, { y: 1.13, z: -0.24, rx: -0.45 }));
  S.add(mesh(box(0.3, 0.26, 0.04), PAPER, { y: 1.18, z: -0.21, rx: -0.45 }));

  // the machine: it shudders as it works
  const machine = new THREE.Group();
  machine.applyMatrix4(m);
  liveParent.add(machine);
  const body = new THREE.Group();
  machine.add(body);
  body.add(mesh(box(0.86, 0.07, 0.5), OAK_DARK, { y: 0.785 }));
  body.add(mesh(box(0.74, 0.2, 0.4), BRASS, { y: 0.92 }));
  body.add(mesh(hull(Array.from({ length: 9 }, (_, i) => {
    const a = (Math.PI * i) / 8;
    return [[-0.37, 1.02 + Math.sin(a) * 0.19, Math.cos(a) * 0.2], [0.37, 1.02 + Math.sin(a) * 0.19, Math.cos(a) * 0.2]];
  }).flat()), tone(BRASS, 0.92)));
  body.add(mesh(box(0.5, 0.04, 0.02), 0x1b1714, { y: 0.865, z: 0.205 })); // the mouth
  body.add(mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.02, 12), 0xf1ead8, { x: 0.18, y: 1.08, z: 0.165, rx: Math.PI / 2 - 0.5 })); // a dial
  body.add(mesh(box(0.004, 0.05, 0.004), 0x2a2420, { x: 0.18, y: 1.09, z: 0.178, rx: -0.5, rz: 0.6 }));
  body.add(mesh(new THREE.SphereGeometry(0.03, 6, 4), 0x4a2a12, { x: -0.2, y: 1.07, z: 0.17 })); // the lamp, dark
  body.add(mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.04, 10), CLOTH_GOLD, { y: 1.23, z: 0.0 })); // its crest
  body.add(mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.1, 6), BRASS, { x: 0.25, y: 1.24, z: -0.06 })); // a little chimney
  bake(body);
  // the roller in its mouth and the wheel on its side: one axle
  const rotor = new THREE.Group();
  rotor.position.set(0, 0.865, 0.15);
  machine.add(rotor);
  rotor.add(mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.52, 8), 0x2a2622, { rz: Math.PI / 2 }));
  rotor.add(mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.9, 5), BRASS, { rz: Math.PI / 2 }));
  rotor.add(mesh(new THREE.TorusGeometry(0.12, 0.014, 4, 14), BRASS, { x: 0.44, ry: Math.PI / 2 }));
  for (let i = 0; i < 4; i++) rotor.add(mesh(box(0.012, 0.24, 0.016), BRASS, { x: 0.44, rx: (i * Math.PI) / 4 }));
  rotor.add(mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.04, 8), OAK_DARK, { x: 0.44, rz: Math.PI / 2 }));
  rotor.add(mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.08, 5), OAK_DARK, { x: 0.47, y: 0.1, rz: Math.PI / 2 })); // the crank's handle
  bake(rotor);
  const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.034, 6, 4), LIT);
  lamp.position.set(-0.2, 1.07, 0.17);
  machine.add(lamp);

  // the paper: the sheet coming out, the top sheet of those in the tray, and the rest of the stack under it
  const geo = sheetGeometry();
  const moving = new THREE.Mesh(geo, PAPER_MAT);
  const top = new THREE.Mesh(geo, PAPER_MAT);
  const stack = new THREE.Mesh(new THREE.BoxGeometry(SHEET.w, 1, SHEET.d), new THREE.MeshLambertMaterial({ color: PAPER, flatShading: true }));
  const paper = new THREE.Group();
  paper.applyMatrix4(m);
  liveParent.add(paper);
  for (const o of [moving, top, stack]) {
    o.visible = false;
    o.receiveShadow = true;
    paper.add(o);
  }
  const TRAY_Y = 0.775;
  const TRAY_Z = 0.42;
  const MAX_SHOWN = 24; // past this the stack grows no taller (it is a tray, not a tower)
  const heightOf = (n) => Math.min(n, MAX_SHOWN) * SHEET.t;
  const queue = [];
  let job = null;
  let jt = 0;
  let rest = 0;
  let count = 0;
  let idle = rng() * 3;
  const WAKE = 0.35;
  const SLIDE = 1.65;
  const lay = () => {
    top.visible = count > 0;
    top.position.set(0, TRAY_Y + heightOf(count) - SHEET.t / 2, TRAY_Z);
    top.rotation.set(0, (count * 0.37) % 0.06 - 0.03, 0);
    stack.visible = count > 1;
    const h = heightOf(count - 1);
    stack.scale.y = Math.max(h, 1e-4);
    stack.position.set(0, TRAY_Y + h / 2, TRAY_Z);
  };
  const front = new THREE.Vector3(0, 0, 0.95).applyMatrix4(m);
  const p = {
    index,
    x: front.x,
    y,
    z: front.z,
    facing,
    group: machine,
    // print a page: the machine wakes, the sheet comes out over ~2 s and lies in the tray
    feed(doc = {}, onLanded = null) {
      queue.push({ doc, onLanded });
    },
    waiting: () => count,
    queued: () => queue.length + (job ? 1 : 0),
    busy: () => !!job,
    take() {
      if (count <= 0) return false;
      count--;
      lay();
      return true;
    },
    update(dt) {
      if (!job && rest <= 0 && queue.length) {
        job = queue.shift();
        jt = 0;
      }
      rest -= dt;
      if (job) {
        jt += dt;
        const s = Math.min(1, Math.max(0, (jt - WAKE) / SLIDE));
        if (jt > 0.15) rotor.rotation.x -= dt * 7;
        // the shudder: small, quick and uneven
        const k = jt < WAKE ? jt / WAKE : 1;
        body.position.set(Math.sin(jt * 61) * 0.004 * k, Math.abs(Math.sin(jt * 47)) * 0.004 * k, Math.sin(jt * 53 + 1) * 0.003 * k);
        body.rotation.z = Math.sin(jt * 37) * 0.006 * k;
        lamp.visible = Math.sin(jt * 34) > -0.2;
        // the sheet: out of the mouth, a little curl, down into the tray
        moving.visible = jt > WAKE;
        const e = s * s * (3 - 2 * s);
        const land = TRAY_Y + heightOf(count) + SHEET.t / 2;
        moving.position.set(0, 0.865 + (land - 0.865) * Math.pow(s, 1.6) + Math.sin(s * Math.PI) * 0.012, -0.03 + (TRAY_Z + 0.03) * e);
        moving.rotation.set(-0.22 * Math.sin(s * Math.PI) * (1 - s), (count * 0.37) % 0.06 - 0.03, 0);
        if (jt >= WAKE + SLIDE) {
          const done = job;
          job = null;
          rest = 0.35;
          moving.visible = false;
          body.position.set(0, 0, 0);
          body.rotation.z = 0;
          count++;
          lay();
          try {
            done.onLanded?.(done.doc);
          } catch (err) {
            console.error(err);
          }
        }
      } else {
        // at rest its lamp beats slowly
        idle += dt;
        lamp.visible = idle % 2.6 < 0.14;
      }
    },
  };
  lay();
  return p;
}

// ---------- canvases ----------

const SLATE_BG = '#25322e';
const CHALK = '#f1ede2';
const GOLD = '#e6c06a';

// a canvas, or nothing worth drawing on (plain node: no document)
function canvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

// Every plaque and sign in the library on one canvas: the CS shelves' names (cells
// 0–9, in the catalogue's order), Further Reading (10), two wide signs (12: the
// computers, 13: the library's name), the English shelves (14–23, ENG 101 … ENG 303),
// the English bay's sign (24, wide), the Software Engineering shelves (25–30, SE 201 …
// SE 303) and their bay's sign (31, wide), and the Quiet Rooms' signs and plates (32–38). One texture, one
// draw call.
function plaqueAtlas(extra) {
  const PX = 1024;
  const ROW = 128;
  const name = (k) => (k ? [k.code, k.title] : ['', '']);
  const words = [
    ...Array.from({ length: 10 }, (_, i) => name(CS_CLASSES[i])),
    ['Further Reading', 'Beyond the classes'],
    ['', ''],
    ['Computers & Printers', 'Write, look things up, print what you need'],
    ['Highstrand Library', 'Quiet, please — the books are thinking'],
    ...Array.from({ length: 10 }, (_, i) => name(ENG_CLASSES[i])),
    ['English', 'The Scriptorium’s shelves · English and Gen Ed'],
    ...Array.from({ length: 6 }, (_, i) => name(SE_CLASSES[i])),
    ['History & the Arts', 'The Atheneum and the Great Theater'],
    ['The Quiet Rooms', 'Study rooms and tutors · quiet, please'],
    ['Study Room I', 'A whiteboard, a table, quiet'],
    ['Study Room II', 'A whiteboard, a table, quiet'],
    ['The Tutors’ Room', 'Help with a class, a test or homework'],
    ...[0, 1, 2].map((k) => {
      const t = TUTORS.find((who) => who.table === k);
      return t ? [t.name, TUTOR_PLATE_LINE[t.id] ?? t.field] : ['', ''];
    }),
    ...extra,
  ];
  // two cells a row, but a wide sign takes a row of its own
  const WIDE = new Set([12, 13, ENG_SIGN, SE_SIGN, QUIET_SIGN]);
  const cells = [];
  let row = 0;
  let col = 0;
  words.forEach((w, i) => {
    if (WIDE.has(i)) {
      if (col) {
        row++;
        col = 0;
      }
      cells.push({ x: 0, y: row * ROW, w: PX, h: ROW });
      row++;
    } else {
      cells.push({ x: col * 512, y: row * ROW, w: 512, h: ROW });
      if (++col === 2) {
        col = 0;
        row++;
      }
    }
  });
  const PH = 2 ** Math.ceil(Math.log2((row + (col ? 1 : 0)) * ROW));
  const c = canvas(PX, PH);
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
      ctx.fillStyle = SLATE_BG;
      ctx.fillRect(cell.x, cell.y, cell.w, cell.h);
      ctx.strokeStyle = 'rgba(230,192,106,0.7)';
      ctx.lineWidth = 3;
      ctx.strokeRect(cell.x + 8, cell.y + 8, cell.w - 16, cell.h - 16);
      if (!title) return;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'alphabetic';
      ctx.fillStyle = GOLD;
      const wide = cell.w > 600;
      const ts = fit(title, (s) => `bold ${s}px 'IM Fell English', Georgia, serif`, wide ? 54 : 50, cell.w - 50);
      ctx.font = `bold ${ts}px 'IM Fell English', Georgia, serif`;
      ctx.fillText(title, cell.x + cell.w / 2, cell.y + 60);
      ctx.fillStyle = CHALK;
      const ls = fit(line, (s) => `${s}px Georgia, 'Times New Roman', serif`, wide ? 32 : 30, cell.w - 50);
      ctx.font = `${ls}px Georgia, 'Times New Roman', serif`;
      ctx.fillText(line, cell.x + cell.w / 2, cell.y + 102);
    });
    texture.needsUpdate = true;
  }
  draw();
  document.fonts?.ready?.then(draw);
  return {
    texture,
    // a cell's place on the texture, as uv
    cell(i) {
      const k = cells[i];
      return { u0: k.x / PX, u1: (k.x + k.w) / PX, v0: 1 - (k.y + k.h) / PH, v1: 1 - k.y / PH };
    },
  };
}

// The screens' pages: one canvas, a page each — a heading, lines of writing and
// code in the slate's colours, a cursor blinking. draw(t) writes them afresh.
function screenCanvas(n) {
  const PX = 512;
  const PH = 256;
  const cols = 2;
  const rows = Math.max(1, Math.ceil(n / cols));
  const c = canvas(PX, PH * rows);
  const ctx = c.getContext('2d');
  const texture = new THREE.CanvasTexture(c);
  texture.colorSpace = THREE.SRGBColorSpace;
  const W = PX / cols;
  const H = Math.round(W * (0.37 / 0.52));
  // each page's lines, made once: [indent, [ [length, colour], … ]]
  const pages = Array.from({ length: n }, (_, i) => {
    const r = makeRng(77 + i * 13);
    return Array.from({ length: 40 }, () => {
      const indent = Math.floor(r() * 4) * 10;
      const words = Array.from({ length: 1 + Math.floor(r() * 5) }, () => [8 + r() * 34, ['#bfe3d8', '#e6c06a', '#f1ede2', '#8fc8e8', '#d99a7a'][Math.floor(r() * 5)]]);
      return [indent, words];
    });
  });
  const titles = ['Notes — Variables', 'Search the stacks', 'cs201 / lists.js', 'Letter to a friend', 'Draft — essay', 'Printing…'];
  function draw(t = 0) {
    for (let i = 0; i < n; i++) {
      const x0 = (i % cols) * W;
      const y0 = Math.floor(i / cols) * PH;
      ctx.fillStyle = '#132824';
      ctx.fillRect(x0, y0, W, PH);
      ctx.fillStyle = '#1d3a35';
      ctx.fillRect(x0, y0, W, 22);
      ctx.fillStyle = '#e6c06a';
      ctx.fillRect(x0 + 8, y0 + 8, 6, 6);
      ctx.fillStyle = '#bfe3d8';
      ctx.font = '13px Georgia, serif';
      ctx.textBaseline = 'middle';
      ctx.textAlign = 'left';
      ctx.fillText(titles[i % titles.length], x0 + 22, y0 + 11);
      const scroll = Math.floor(t * 0.9 + i * 5) % 30;
      const lines = pages[i];
      const shown = Math.floor((H - 34) / 13);
      for (let k = 0; k < shown; k++) {
        const [indent, words] = lines[(scroll + k) % lines.length];
        let x = x0 + 10 + indent;
        const y = y0 + 32 + k * 13;
        for (const [len, colour] of words) {
          if (x + len > x0 + W - 10) break;
          ctx.fillStyle = colour;
          ctx.globalAlpha = 0.85;
          ctx.fillRect(x, y, len, 6);
          x += len + 5;
        }
      }
      ctx.globalAlpha = 1;
      // the cursor
      if (Math.floor(t * 2.2 + i) % 2 === 0) {
        ctx.fillStyle = '#f1ede2';
        ctx.fillRect(x0 + 14, y0 + 32 + shown * 13 - 2, 7, 10);
      }
    }
    texture.needsUpdate = true;
  }
  draw(0);
  return {
    texture,
    draw,
    mesh: null,
    cell(i) {
      const x = (i % cols) * W;
      const y = Math.floor(i / cols) * PH;
      const total = PH * rows;
      return { u0: x / PX, u1: (x + W) / PX, v0: 1 - (y + H) / total, v1: 1 - y / total };
    },
  };
}

// a soft gradient up a strip: [t (0 the bottom … 1 the top), css colour], for the light-well's beam
function gradientTexture(stops) {
  const c = canvas(4, 128);
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 128, 0, 0);
  for (const [k, colour] of stops) g?.addColorStop(k, colour);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 4, 128);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// the reach of the falls' light across the floor: brightest at the south edge (the gate), fading north
function fanTexture() {
  const S = 128;
  const c = canvas(S, S);
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(S / 2, S, 0, S / 2, S, S);
  for (const [k, col] of [[0, '#fff'], [0.35, '#bbb'], [0.75, '#333'], [1, '#000']]) g?.addColorStop(k, col);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, S, S);
  return new THREE.CanvasTexture(c);
}

// the falls seen as light: pale streaks running down, uneven, to be scrolled
function streakTexture(rng) {
  const c = canvas(128, 256);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, 128, 256);
  for (let i = 0; i < 140; i++) {
    const x = rng() * 128;
    const y = rng() * 256;
    const h = 30 + rng() * 120;
    const a = 0.15 + rng() * 0.5;
    ctx.fillStyle = `rgba(255,255,255,${a})`;
    ctx.fillRect(x, y, 1 + rng() * 3, h);
    if (y + h > 256) ctx.fillRect(x, y - 256, 1 + rng() * 3, h);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// water's light on a floor: a net of bright threads, tiling, to be drifted
function causticTexture(rng) {
  const S = 256;
  const c = canvas(S, S);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, S, S);
  ctx.strokeStyle = 'rgba(255,255,255,0.6)';
  ctx.lineCap = 'round';
  // cells of a loose net: each point joined to its neighbours by a wavering line, drawn tiling
  const n = 7;
  const pts = [];
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) pts.push([(i + 0.2 + rng() * 0.6) * (S / n), (j + 0.2 + rng() * 0.6) * (S / n)]);
  const at = (i, j) => {
    const p = pts[(((i % n) + n) % n) * n + (((j % n) + n) % n)];
    return [p[0] + Math.floor(i / n) * S, p[1] + Math.floor(j / n) * S];
  };
  for (let i = -1; i <= n; i++) {
    for (let j = -1; j <= n; j++) {
      for (const [di, dj] of [[1, 0], [0, 1], [1, 1]]) {
        const a = at(i, j);
        const b = at(i + di, j + dj);
        ctx.lineWidth = 1 + rng() * 1.6;
        ctx.beginPath();
        ctx.moveTo(a[0], a[1]);
        ctx.quadraticCurveTo((a[0] + b[0]) / 2 + (rng() - 0.5) * 14, (a[1] + b[1]) / 2 + (rng() - 0.5) * 14, b[0], b[1]);
        ctx.stroke();
      }
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
