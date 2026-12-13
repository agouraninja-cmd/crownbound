import * as THREE from 'three';
import { mesh, hull, bakeDeep, makeRng, tone } from '../meshUtils.js';
import {
  wall, windowDressing, course, battlements, roundTower, stairs, balustrade, doorLeaf, desk, bookcase, banner, lantern, flowerPot,
  SAND, SAND_LIGHT, SAND_DARK, SAND_DEEP, PAVING, PAVING_DARK, TERRACOTTA, COPPER, OAK, OAK_DARK, BRASS, CLOTH_TEAL, CLOTH_GOLD, stoneTone,
} from './stone.js';
import { drape } from './vines.js';
import { createBoard } from '../../school/board.js';
import { createSign } from './signs.js';
import { ROOMS, roomsOfHall } from '../../school/catalogue.js';

// The Hall of Computer Science: the first hall of Highstrand University to
// open. Two storeys of sandstone round a double-height entrance hall, a
// round tower at each corner, battlements and a copper dome; four
// classrooms, two on each floor, each with its professor, its slate board and
// six desks; a grand stair up to a gallery; and from the north room upstairs
// a bridge hung with ivy, over the path, to the Belvedere: a lookout tower with
// a small reading room and a stair up to its roof.
//
// It stands square to the campus's grid, its front to the west (−x) on the
// Great Lawn. Everything is in campus coordinates (campus.js).
//
//   buildHall({ floors, rng }) → {
//     group        the stone and the furniture, baked
//     colliders    walls and furniture, each with the height it stands to (floors.js)
//     boxes        what the camera may not see through (boxSight)
//     rooms        the camera's rooms: [{ id, minX, maxX, minZ, maxZ, minY, maxY, ceilY, dist }]
//     classrooms   { [room id]: { id, floor, y, z0, z1, board, seats: [{ x, z, y, facing }], teacher: { x, z, y, facing }, lamp, box, stations, hall, people } }
//                  — the four of the Hall of Mathematics & Physics (catalogue hall 'math') and the Round Room
//                  in the Belvedere (the Graduate College's seminar, hall 'grad': its chairs are the desks)
//     spots        what E is offered here: the catalogue, the reading desk, the desks (one per seat)
//     vines        ivy strands for buildVines()
//     lights       the one lamp within that is a light (the entrance hall's great lantern), already in the group
//     update(dt)   the boards' chalk
//   }
// floors (floors.js) is given the hall's floors, its stair and the bridge.

export const HALL = {
  x0: 24, x1: 44, z0: -16, z1: 14, t: 0.6,
  floor0: 0.3, ceil0: 4.0, floor1: 4.3, ceil1: 8.0, roof: 8.4,
  south: -6, north: 4, part: 0.4, // the partition walls between the wings and the entrance hall
  gallery: 38, // the upstairs gallery's edge, over the entrance hall
  stair: { x0: 30.5, x1: 38, z0: -2.8, z1: 0.8 },
  door: { z0: -2.3, z1: 0.3, top: 3.7 }, // the great door, in the front wall
  roomDoor0: { x0: 26.3, x1: 28.3 }, // the classrooms' doors off the entrance hall, downstairs…
  roomDoor1: { x0: 39.6, x1: 41.6 }, // …and off the gallery, upstairs
  keep: { x0: 35, x1: 45, z0: 27, z1: 37 }, // the Belvedere (its old id, the keep, is kept)
  bridge: { x0: 38.7, x1: 41.3 },
};

// the Belvedere's stair up inside its west wall, the hole in its roof over the stair's head, the roof
// (the roof sits 0.4 under the walls' top, and the battlements are low: a parapet to look out over)
export const BELVEDERE = { stair: { x0: 35.6, x1: 37.1, z0: 28.4, z1: 35.6 }, hole: { z0: 33.0 }, roof: 10.0 };

// Since Highstrand Commons the hall is the Hall of Mathematics & Physics (catalogue hall 'math'):
// its four rooms keep their names, and each is the catalogue room of that name (ROOM_OF_NAME).
const ROOM_SHAPE = {
  'the Lantern Room': { floor: 0, z0: HALL.z0 + HALL.t, z1: HALL.south - HALL.part / 2, south: true },
  'the Tide Room': { floor: 0, z0: HALL.north + HALL.part / 2, z1: HALL.z1 - HALL.t, south: false },
  'the Ivy Room': { floor: 1, z0: HALL.z0 + HALL.t, z1: HALL.south - HALL.part / 2, south: true },
  'the Tower Room': { floor: 1, z0: HALL.north + HALL.part / 2, z1: HALL.z1 - HALL.t, south: false },
};
export const HALL_ID = 'math';
const ROOM_AT = (() => {
  const out = {};
  for (const id of roomsOfHall(HALL_ID)) {
    const r = ROOMS[id];
    const shape = ROOM_SHAPE[r.name];
    if (shape) out[id] = { ...shape, name: r.name, stations: r.stations?.length ? r.stations : ['the demonstration table'], exhibits: r.exhibits ?? [], people: r.people ?? [] };
  }
  return out;
})();
// the Belvedere's reading room, made over as the Graduate College's seminar room
export const SEMINAR_ID = roomsOfHall('grad')[0] ?? 'eszterhazy';

const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
const PLASTER = 0xe8dcc0; // the ceilings: lime plaster between the beams

export function buildHall({ floors, rng = makeRng(2026) }) {
  const H = HALL;
  const g = new THREE.Group();
  const colliders = [];
  const boxes = [];
  const vines = [];
  const lights = [];
  const spots = [];
  const inX0 = H.x0 + H.t; // the inside faces of the outer walls
  const inX1 = H.x1 - H.t;
  const inZ0 = H.z0 + H.t;
  const inZ1 = H.z1 - H.t;

  // a wall's pieces are its colliders too: each stands only as high as it is
  // (a lintel over a door stops no one; floors.js reaches())
  const raise = (opts, solid = true) => {
    const laid = wall(g, { rng, ...opts });
    boxes.push(...laid);
    if (solid) for (const b of laid) colliders.push({ minX: b.minX, maxX: b.maxX, minZ: b.minZ, maxZ: b.maxZ, y0: b.minY, y1: b.maxY });
    return laid;
  };
  const solid = (minX, maxX, minZ, maxZ, y0, y1) => colliders.push({ minX, maxX, minZ, maxZ, y0, y1 });

  // ---------- the floors ----------
  floors.slab({ minX: H.x0, maxX: H.x1, minZ: H.z0, maxZ: H.z1, y: H.floor0 });
  floors.slab({ minX: H.x0, maxX: H.x1, minZ: H.z0, maxZ: H.south + H.part / 2, y: H.floor1 }); // the south wing, upstairs
  floors.slab({ minX: H.x0, maxX: H.x1, minZ: H.north - H.part / 2, maxZ: H.z1, y: H.floor1 }); // the north wing, upstairs
  floors.slab({ minX: H.gallery, maxX: H.x1, minZ: H.south, maxZ: H.north, y: H.floor1 }); // the gallery
  floors.ramp({ minX: H.stair.x0, maxX: H.stair.x1, minZ: H.stair.z0, maxZ: H.stair.z1, axis: 'x', y0: H.floor0, y1: H.floor1, steps: 16 });
  floors.ramp({ minX: H.x0 - 2.4, maxX: H.x0, minZ: H.door.z0 - 0.3, maxZ: H.door.z1 + 0.3, axis: 'x', y0: 0, y1: H.floor0, steps: 2 }); // the steps up to the door

  // the ground floor: sandstone flags, light and dark on the diagonal
  {
    const T = 1.45;
    for (let x = H.x0 + 0.3; x < H.x1 - 0.3; x += T) {
      for (let z = H.z0 + 0.3; z < H.z1 - 0.3; z += T) {
        const w = Math.min(T, H.x1 - 0.3 - x);
        const d = Math.min(T, H.z1 - 0.3 - z);
        const dark = (Math.round((x - H.x0) / T) + Math.round((z - H.z0) / T)) % 2 === 0;
        g.add(mesh(box(w - 0.03, 0.3, d - 0.03), stoneTone(rng, dark ? PAVING_DARK : PAVING, 0.025), { x: x + w / 2, y: 0.15, z: z + d / 2 }));
      }
    }
    // a compass of inlaid stone in the entrance hall, under the dome: the university's rose
    const cx = 27.3;
    const cz = -1;
    g.add(mesh(new THREE.CylinderGeometry(1.7, 1.7, 0.02, 16), SAND_LIGHT, { x: cx, y: 0.31, z: cz }));
    g.add(mesh(new THREE.CylinderGeometry(1.25, 1.25, 0.025, 16), CLOTH_TEAL, { x: cx, y: 0.315, z: cz }));
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const long = i % 2 === 0 ? 1.55 : 0.95;
      g.add(mesh(box(0.22, 0.03, long), i % 2 ? SAND_LIGHT : CLOTH_GOLD, { x: cx + Math.sin(a) * long * 0.5, y: 0.325, z: cz + Math.cos(a) * long * 0.5, ry: a }));
    }
  }
  // upstairs: oak boards, laid on a stone slab (the ceiling below)
  const upstairs = (minX, maxX, minZ, maxZ) => {
    g.add(mesh(box(maxX - minX, 0.28, maxZ - minZ), PLASTER, { x: (minX + maxX) / 2, y: H.ceil0 + 0.14, z: (minZ + maxZ) / 2 }));
    const n = Math.max(1, Math.round((maxZ - minZ) / 0.42));
    for (let i = 0; i < n; i++) {
      const z0 = minZ + ((maxZ - minZ) * i) / n;
      g.add(mesh(box(maxX - minX, 0.04, (maxZ - minZ) / n - 0.02), stoneTone(rng, i % 3 ? OAK : tone(OAK, 1.08), 0.04), { x: (minX + maxX) / 2, y: H.floor1 - 0.02, z: z0 + (maxZ - minZ) / n / 2 }));
    }
    // the beams under it, seen from the room below
    for (let x = minX + 1.6; x < maxX - 0.5; x += 2.6) g.add(mesh(box(0.28, 0.3, maxZ - minZ), OAK_DARK, { x, y: H.ceil0 - 0.15, z: (minZ + maxZ) / 2 }));
  };
  upstairs(inX0, inX1, inZ0, H.south - H.part / 2);
  upstairs(inX0, inX1, H.north + H.part / 2, inZ1);
  upstairs(H.gallery, inX1, H.south + H.part / 2, H.north - H.part / 2);
  // the roof: a slab over all, its underside the upstairs ceiling
  g.add(mesh(box(H.x1 - H.x0, 0.4, H.z1 - H.z0), PLASTER, { x: (H.x0 + H.x1) / 2, y: H.ceil1 + 0.2, z: (H.z0 + H.z1) / 2 }));
  for (let x = inX0 + 1.4; x < inX1; x += 2.4) {
    for (const [z0, z1] of [[inZ0, H.south - H.part / 2], [H.north + H.part / 2, inZ1], [H.south + H.part / 2, H.north - H.part / 2]]) {
      g.add(mesh(box(0.26, 0.28, z1 - z0), OAK_DARK, { x, y: H.ceil1 - 0.14, z: (z0 + z1) / 2 }));
    }
  }

  // ---------- the outer walls ----------
  const W0 = { b0: H.floor0 + 1.0, b1: H.floor0 + 3.15 }; // the windows' sill and head, downstairs
  const W1 = { b0: H.floor1 + 1.0, b1: H.floor1 + 3.25 }; // …and upstairs
  const win = (a, w, at) => ({ a0: a - w / 2, a1: a + w / 2, b0: at.b0, b1: at.b1, arch: true });
  const along = [27.5, 31.6, 35.7, 39.8]; // the windows' middles along the side walls
  // south (z = z0): four windows a floor, looking out to the sea
  raise({ axis: 'x', at: H.z0 + H.t / 2, from: H.x0, to: H.x1, y0: 0, y1: H.roof, t: H.t, openings: [...along.map((a) => win(a, 1.35, W0)), ...along.map((a) => win(a, 1.35, W1))] });
  // north (z = z1): the same, but upstairs the bridge's door in place of the last window — and
  // no window under it downstairs (an opening under another must share its column: stone.js wall())
  const BD = { a0: HALL.bridge.x0, a1: HALL.bridge.x1, b0: H.floor1, b1: H.floor1 + 2.8, arch: true };
  raise({ axis: 'x', at: H.z1 - H.t / 2, from: H.x0, to: H.x1, y0: 0, y1: H.roof, t: H.t, openings: [...along.slice(0, 3).map((a) => win(a, 1.35, W0)), ...along.slice(0, 3).map((a) => win(a, 1.35, W1)), BD] });
  // the front (x = x0): the great door, a window each side for each room, and tall windows over the door
  const DOOR = { a0: H.door.z0, a1: H.door.z1, b0: H.floor0, b1: H.door.top, arch: true };
  raise({
    axis: 'z', at: H.x0 + H.t / 2, from: H.z0, to: H.z1, y0: 0, y1: H.roof, t: H.t,
    openings: [DOOR, win(-13.2, 1.35, W0), win(-9.0, 1.35, W0), win(7.0, 1.35, W0), win(11.2, 1.35, W0), win(-13.2, 1.35, W1), win(-9.0, 1.35, W1), win(7.0, 1.35, W1), win(11.2, 1.35, W1),
      { a0: -4.6, a1: -3.4, b0: H.floor1 + 0.6, b1: H.floor1 + 3.3, arch: true }, { a0: 1.4, a1: 2.6, b0: H.floor1 + 0.6, b1: H.floor1 + 3.3, arch: true }, { a0: H.door.z0, a1: H.door.z1, b0: H.floor1 + 0.4, b1: H.floor1 + 3.4, arch: true }],
  });
  // the back (x = x1): the boards hang inside it; one tall window from the gallery, out over the sea
  raise({ axis: 'z', at: H.x1 - H.t / 2, from: H.z0, to: H.z1, y0: 0, y1: H.roof, t: H.t, openings: [{ a0: -1.8, a1: -0.2, b0: H.floor1 + 0.7, b1: H.floor1 + 3.3, arch: true }] });
  for (const a of along) {
    windowDressing(g, { axis: 'x', at: H.z0 + H.t / 2, a0: a - 0.68, a1: a + 0.68, b0: W0.b0, side: -1 });
    windowDressing(g, { axis: 'x', at: H.z0 + H.t / 2, a0: a - 0.68, a1: a + 0.68, b0: W1.b0, side: -1 });
    if (a !== along[3]) windowDressing(g, { axis: 'x', at: H.z1 - H.t / 2, a0: a - 0.68, a1: a + 0.68, b0: W0.b0, side: 1 });
  }
  for (const a of [-13.2, -9.0, 7.0, 11.2]) for (const at of [W0, W1]) windowDressing(g, { axis: 'z', at: H.x0 + H.t / 2, a0: a - 0.68, a1: a + 0.68, b0: at.b0, side: -1 });
  // the courses: a plinth, a string course between the floors, the parapet's battlements
  for (const [axis, at, from, to] of [['x', H.z0, H.x0, H.x1], ['x', H.z1, H.x0, H.x1], ['z', H.x0, H.z0, H.z1], ['z', H.x1, H.z0, H.z1]]) {
    course(g, { axis, at, from: from - 0.1, to: to + 0.1, y: 0.15, h: 0.3, t: H.t + 0.24, color: SAND_DARK });
    course(g, { axis, at, from: from - 0.05, to: to + 0.05, y: H.ceil0 + 0.15, h: 0.24, t: H.t + 0.18 });
    battlements(g, { axis, at, from: from + 1.2, to: to - 1.2, y: H.roof, t: 0.55, rng });
  }
  // the corner towers, capped in copper
  for (const [x, z] of [[H.x0, H.z0], [H.x1, H.z0], [H.x0, H.z1], [H.x1, H.z1]]) {
    const c = roundTower(g, { x, z, r: 2.2, y0: 0, y1: 11.2, cap: 'cone', rng, slits: 4 });
    colliders.push(c);
    boxes.push({ minX: x - 2, maxX: x + 2, minY: 0, maxY: 14, minZ: z - 2, maxZ: z + 2 });
  }
  // the great door's porch: two slim turrets with terracotta caps, and steps
  for (const z of [H.door.z0 - 0.85, H.door.z1 + 0.85]) {
    const c = roundTower(g, { x: H.x0 - 0.35, z, r: 0.62, y0: 0, y1: 5.6, cap: 'cone', capColor: TERRACOTTA, slits: 1, rng, seg: 8 });
    colliders.push(c);
  }
  g.add(mesh(box(1.0, 0.6, H.door.z1 - H.door.z0 + 1.4), SAND_LIGHT, { x: H.x0 - 0.2, y: H.door.top + 0.55, z: (H.door.z0 + H.door.z1) / 2 })); // a lintel band over the arch
  stairs(g, { x0: H.x0 - 2.4, x1: H.x0, y0: 0, y1: H.floor0, z0: H.door.z0 - 0.3, z1: H.door.z1 + 0.3, steps: 2, rng });
  // the leaves stand open, folded back inside
  doorLeaf(g, { axis: 'z', at: H.x0 + H.t, a0: H.door.z0, a1: (H.door.z0 + H.door.z1) / 2, b0: H.floor0, b1: H.door.top, open: -1.45 });
  doorLeaf(g, { axis: 'z', at: H.x0 + H.t, a0: (H.door.z0 + H.door.z1) / 2, a1: H.door.z1, b0: H.floor0, b1: H.door.top, open: 1.45 });
  // a carved name over the door: the board of the hall (gold letters are only marks at this size)
  g.add(mesh(box(0.12, 0.5, 3.4), CLOTH_TEAL, { x: H.x0 - 0.33, y: H.door.top + 1.25, z: (H.door.z0 + H.door.z1) / 2 }));
  for (let i = 0; i < 11; i++) g.add(mesh(box(0.06, 0.18, 0.16), CLOTH_GOLD, { x: H.x0 - 0.4, y: H.door.top + 1.25, z: -2.45 + i * 0.29 }));

  // the dome over the entrance hall: a drum and a copper cap, a lantern on top
  {
    const cx = 31;
    const cz = -1;
    g.add(mesh(new THREE.CylinderGeometry(3.0, 3.1, 1.6, 14), SAND_LIGHT, { x: cx, y: H.roof + 0.8, z: cz }));
    for (let i = 0; i < 14; i += 2) {
      const a = (i / 14) * Math.PI * 2;
      g.add(mesh(box(0.5, 0.9, 0.12), 0x5a6a6a, { x: cx + Math.sin(a) * 3.08, y: H.roof + 0.85, z: cz + Math.cos(a) * 3.08, ry: a }));
    }
    const dome = new THREE.SphereGeometry(3.2, 14, 7, 0, Math.PI * 2, 0, Math.PI / 2);
    g.add(mesh(dome, COPPER, { x: cx, y: H.roof + 1.6, z: cz }));
    g.add(mesh(new THREE.CylinderGeometry(0.5, 0.6, 0.9, 8), SAND_LIGHT, { x: cx, y: H.roof + 5.1, z: cz }));
    g.add(mesh(new THREE.ConeGeometry(0.62, 1.1, 8), COPPER, { x: cx, y: H.roof + 6.1, z: cz }));
    g.add(mesh(new THREE.SphereGeometry(0.16, 6, 4), BRASS, { x: cx, y: H.roof + 6.75, z: cz }));
  }

  // ---------- the partitions between the wings and the entrance hall ----------
  for (const at of [H.south, H.north]) {
    // downstairs: the classroom's door near the front
    raise({ axis: 'x', at, from: inX0, to: inX1, y0: 0, y1: H.ceil0, t: H.part, openings: [{ ...H.roomDoor0, a0: H.roomDoor0.x0, a1: H.roomDoor0.x1, b0: H.floor0, b1: H.floor0 + 2.5, arch: true }] });
    // upstairs: its door off the gallery
    raise({ axis: 'x', at, from: inX0, to: inX1, y0: H.ceil0 + 0.28, y1: H.ceil1, t: H.part, openings: [{ a0: H.roomDoor1.x0, a1: H.roomDoor1.x1, b0: H.floor1, b1: H.floor1 + 2.5, arch: true }] });
  }

  // ---------- the grand stair and the gallery ----------
  const S = H.stair;
  stairs(g, { x0: S.x0, x1: S.x1, y0: H.floor0, y1: H.floor1, z0: S.z0, z1: S.z1, steps: 16, rng });
  // its sides: solid stone to the floor, a balustrade along the top
  for (const [z, s] of [[S.z0 - 0.15, -1], [S.z1 + 0.15, 1]]) {
    const n = 8;
    for (let i = 0; i < n; i++) {
      const x0 = S.x0 + ((S.x1 - S.x0) * i) / n;
      const x1 = S.x0 + ((S.x1 - S.x0) * (i + 1)) / n;
      const top = H.floor0 + ((H.floor1 - H.floor0) * (i + 1)) / n;
      g.add(mesh(box(x1 - x0, top, 0.3), stoneTone(rng, SAND, 0.02), { x: (x0 + x1) / 2, y: top / 2, z }));
      g.add(mesh(box(x1 - x0 + 0.02, 0.12, 0.38), SAND_LIGHT, { x: (x0 + x1) / 2, y: top + 0.86, z }));
      for (let k = 0; k < 3; k++) {
        const bx = x0 + ((x1 - x0) * (k + 0.5)) / 3;
        const by = H.floor0 + ((H.floor1 - H.floor0) * (bx - S.x0)) / (S.x1 - S.x0);
        g.add(mesh(new THREE.CylinderGeometry(0.06, 0.09, 0.8, 5), SAND_LIGHT, { x: bx, y: by + 0.45, z }));
      }
    }
    solid(S.x0, S.x1, Math.min(z, z + s * 0.2) - 0.05, Math.max(z, z + s * 0.2) + 0.05, 0, H.floor1 + 1.1);
    boxes.push({ minX: S.x0 + 1.5, maxX: S.x1, minY: 0, maxY: 2.5, minZ: z - 0.15, maxZ: z + 0.15 });
  }
  // the newel posts at its foot
  for (const z of [S.z0 - 0.15, S.z1 + 0.15]) {
    g.add(mesh(box(0.42, 1.3, 0.42), SAND_LIGHT, { x: S.x0 + 0.1, y: H.floor0 + 0.65, z }));
    g.add(mesh(new THREE.SphereGeometry(0.2, 6, 4), BRASS, { x: S.x0 + 0.1, y: H.floor0 + 1.45, z }));
  }
  // the stair's high end, where it meets the gallery: solid from the floor below
  solid(S.x1 - 0.4, S.x1, S.z0, S.z1, 0, H.ceil0 - 0.1);
  // the gallery's edge, either side of the stair's head
  balustrade(g, { axis: 'z', at: H.gallery, from: H.south + H.part / 2, to: S.z0 - 0.3, y: H.floor1, rng });
  balustrade(g, { axis: 'z', at: H.gallery, from: S.z1 + 0.3, to: H.north - H.part / 2, y: H.floor1, rng });
  solid(H.gallery - 0.16, H.gallery + 0.16, H.south, S.z0 - 0.15, H.floor1 - 0.1, H.floor1 + 1.1);
  solid(H.gallery - 0.16, H.gallery + 0.16, S.z1 + 0.15, H.north, H.floor1 - 0.1, H.floor1 + 1.1);
  // the columns that bear it, and the gallery's own edge-beam
  for (const z of [-4.4, 2.4]) {
    g.add(mesh(new THREE.CylinderGeometry(0.3, 0.34, H.ceil0 - H.floor0, 8), SAND_LIGHT, { x: H.gallery, y: H.floor0 + (H.ceil0 - H.floor0) / 2, z }));
    g.add(mesh(box(0.8, 0.3, 0.8), SAND_LIGHT, { x: H.gallery, y: H.ceil0 - 0.15, z }));
    colliders.push({ x: H.gallery, z, r: 0.36, y0: 0, y1: H.ceil0 });
  }
  g.add(mesh(box(0.4, 0.32, H.north - H.south), SAND_LIGHT, { x: H.gallery, y: H.ceil0 + 0.14, z: (H.south + H.north) / 2 }));

  // ---------- the course catalogue, on the back wall under the gallery ----------
  const catalogue = createSign({ width: 3.2, height: 1.9, frame: 0x8a6a3a });
  catalogue.group.position.set(inX1 - 0.05, H.floor0 + 1.75, -1);
  catalogue.group.rotation.y = -Math.PI / 2;
  catalogue.write({ title: 'Course Catalogue', lines: ['Basic — downstairs', 'Intermediate & Advanced — upstairs', 'Press E to read it'] }, { atOnce: true });
  spots.push({ id: 'catalogue', hall: HALL_ID, label: 'the course catalogue', x: inX1 - 1.2, z: -1, y: H.floor0, radius: 2.0 });
  banner(g, { x: inX1, z: -4.4, y: H.floor0 + 3.5, face: 'nx', h: 2.2 });
  banner(g, { x: inX1, z: 2.4, y: H.floor0 + 3.5, face: 'nx', h: 2.2 });
  // benches and palms in the entrance hall
  for (const z of [-5.0, 3.0]) {
    g.add(mesh(box(2.2, 0.08, 0.5), OAK, { x: 33.5, y: H.floor0 + 0.42, z }));
    for (const dx of [-0.9, 0.9]) g.add(mesh(box(0.1, 0.42, 0.42), OAK_DARK, { x: 33.5 + dx, y: H.floor0 + 0.21, z }));
    solid(32.3, 34.7, z - 0.3, z + 0.3, 0, 1);
  }
  for (const [x, z] of [[25.5, -4.8], [25.5, 2.8], [36.8, -4.9], [36.8, 2.9]]) {
    flowerPot(g, { x, y: H.floor0, z, r: 0.42, bloom: rng() < 0.5 ? 0xe0679a : 0xf4efe2, rng });
    colliders.push({ x, z, r: 0.45, y0: 0, y1: 2 });
  }

  // ---------- the classrooms ----------
  const classrooms = {};
  for (const [id, at] of Object.entries(ROOM_AT)) {
    const y = at.floor ? H.floor1 : H.floor0;
    const mid = (at.z0 + at.z1) / 2;
    // the board on the back wall, facing the class
    const board = createBoard({ width: 4.4, height: 2.1 });
    board.group.position.set(inX1 - 0.06, y + 2.15, mid);
    board.group.rotation.y = -Math.PI / 2;
    // the desks: three rows of two, facing the board
    const seats = [];
    for (const x of [36.6, 33.6, 30.6]) {
      for (const dz of [-2.0, 2.0]) {
        const s = desk(g, { x, z: mid + dz, y, rng });
        seats.push(s);
        solid(x - 0.33, x + 0.33, mid + dz - 0.6, mid + dz + 0.6, y - 0.2, y + 0.9);
      }
    }
    // the professor's place, beside the board, and a lectern
    // she stands just off the board's end, in front of it, turned to the class; her lectern beside her
    const teacher = { x: inX1 - 1.35, z: mid + 2.75, y, facing: -Math.PI / 2 - 0.25 };
    const lx = inX1 - 1.0;
    const lz = mid + 3.75;
    g.add(mesh(box(0.5, 1.0, 0.6), OAK, { x: lx, y: y + 0.5, z: lz }));
    g.add(mesh(box(0.62, 0.06, 0.72), OAK_DARK, { x: lx - 0.04, y: y + 1.04, z: lz, rz: 0.22 }));
    g.add(mesh(box(0.42, 0.04, 0.55), 0xe9dfc4, { x: lx - 0.06, y: y + 1.08, z: lz, rz: 0.22 }));
    solid(lx - 0.3, lx + 0.3, lz - 0.35, lz + 0.35, y - 0.2, y + 1.2);
    colliders.push({ x: teacher.x, z: teacher.z, r: 0.35, y0: y - 0.2, y1: y + 1.6 });
    // bookcases against the partition, banners either side of the board, a lantern over each row
    const inner = at.south ? at.z1 : at.z0; // the partition's face, toward the room
    const face = at.south ? 'nz' : 'pz';
    for (const x of [31.4, 34.0]) {
      bookcase(g, { x, z: inner + (face === 'nz' ? -0.03 : 0.03), y, w: 2.3, h: 2.6, face, rng });
      solid(x - 1.2, x + 1.2, Math.min(inner, inner + (face === 'nz' ? -0.5 : 0.5)), Math.max(inner, inner + (face === 'nz' ? -0.5 : 0.5)), y - 0.2, y + 2.7);
    }
    banner(g, { x: inX1, z: mid - 3.0, y: y + 3.3, face: 'nx', h: 2.0, w: 0.8 });
    for (const x of [30.6, 33.6, 36.6]) lantern(g, { x, y: y + 2.95, z: mid, chain: 0.5 });
    flowerPot(g, { x: inX0 + 0.6, y, z: at.z0 + 0.7, r: 0.38, rng });
    flowerPot(g, { x: inX0 + 0.6, y, z: at.z1 - 0.7, r: 0.38, bloom: 0xf4efe2, rng });
    // a rug under the desks, in the university's teal with a gold border
    g.add(mesh(box(8.6, 0.02, 7.0), CLOTH_GOLD, { x: 33.6, y: y + 0.01, z: mid }));
    g.add(mesh(box(8.2, 0.025, 6.6), CLOTH_TEAL, { x: 33.6, y: y + 0.015, z: mid }));
    // (the room's light is the campus's one room light, moved to the room he is in: campus.js)
    const lamp = { x: 34, y: y + 2.9, z: mid };
    // the desks are E spots; the professor's spot is added by campus.js (he is a person)
    seats.forEach((s, i) => spots.push({ id: `desk:${id}:${i}`, kind: 'desk', room: id, seat: i, label: 'sit at a desk', x: s.x, z: s.z, y, radius: 0.75 }));
    // for the class runtime (school/classroom.js, main.js): the room's box — walking out of it pauses a
    // lesson — and its stations, as the catalogue names them: the open floor before the board, then a table
    // each against the windows' wall (the lab's end of the room), with a place for whoever keeps it
    const roomBox = { minX: inX0, maxX: inX1, minZ: at.z0, maxZ: at.z1, minY: y - 0.1, maxY: (at.floor ? H.ceil1 : H.ceil0) };
    const away = at.south ? -1 : 1; // which way along z is away from the room's door
    const stations = at.stations.map((label, i) => {
      if (i === 0) return { index: 0, label, x: inX1 - 2.6, z: mid, y, radius: 1.3, facing: Math.PI / 2, teacherAt: { ...teacher }, keeper: { x: inX1 - 2.2, z: mid - 1.4, y, facing: Math.PI / 2 } };
      const tz = mid + away * (i === 1 ? 3.0 : 1.1); // in the half of the room away from its door
      const tx = 26.6;
      g.add(mesh(box(0.8, 0.07, 1.5), OAK, { x: tx, y: y + 0.86, z: tz }));
      for (const dz of [-0.65, 0.65]) g.add(mesh(box(0.7, 0.84, 0.07), OAK_DARK, { x: tx, y: y + 0.42, z: tz + dz }));
      // something on it: a brass instrument, a stack of papers, a slate of figures
      g.add(mesh(i === 1 ? new THREE.CylinderGeometry(0.18, 0.22, 0.3, 8) : box(0.5, 0.04, 0.4), i === 1 ? BRASS : 0xf1e9d2, { x: tx, y: y + 0.95 + (i === 1 ? 0.12 : 0), z: tz }));
      solid(tx - 0.42, tx + 0.42, tz - 0.77, tz + 0.77, y - 0.2, y + 1.0);
      return { index: i, label, x: tx + 1.1, z: tz, y, radius: 1.3, facing: -Math.PI / 2, teacherAt: { x: tx + 1.7, z: tz - 1.0, y, facing: -Math.PI / 2 }, keeper: { x: tx, z: tz + away * (i === 1 ? 1.15 : -1.15), y, facing: i === 1 ? (away > 0 ? Math.PI : 0) : away > 0 ? 0 : Math.PI } };
    });
    // what is shown in the room (ROOMS[id].exhibits): a plinth apiece under the windows, and a spot before it
    at.exhibits.slice(0, 3).forEach((ex, i) => {
      const ez = mid - away * (0.6 + i * 1.0); // in the door's half, clear of the stations
      const ex0 = inX0 + 0.45;
      g.add(mesh(box(0.5, 0.95, 0.7), SAND_LIGHT, { x: ex0, y: y + 0.475, z: ez }));
      g.add(mesh(box(0.42, 0.3, 0.3), i % 2 ? BRASS : CLOTH_TEAL, { x: ex0, y: y + 1.1, z: ez }));
      solid(ex0 - 0.3, ex0 + 0.3, ez - 0.36, ez + 0.36, y - 0.2, y + 1.3);
      spots.push({ id: `exhibit:${id}:${i}`, kind: 'exhibit', room: id, label: ex.name, title: ex.name, text: ex.text ?? '', x: ex0 + 1.15, y, z: ez, radius: 0.9 });
    });
    classrooms[id] = { id, name: at.name, floor: at.floor, y, z0: at.z0, z1: at.z1, mid, board, seats, teacher, lamp, box: roomBox, stations, hall: HALL_ID, people: at.people };
  }

  // the entrance hall's own lamps: a great lantern under the dome, and one on the gallery
  {
    const l = new THREE.PointLight(0xffe0b0, 9, 20, 1.2);
    l.position.set(30, 6.4, -1);
    lights.push(l);
    lantern(g, { x: 31, y: 6.2, z: -1, chain: 1.5 });
  }

  // ---------- the bridge to the Belvedere ----------
  const K = H.keep;
  const B = HALL.bridge;
  {
    const z0 = H.z1;
    const z1 = K.z0;
    const len = z1 - z0;
    floors.slab({ minX: B.x0, maxX: B.x1, minZ: z0 - 0.7, maxZ: z1 + 0.7, y: H.floor1 });
    // the deck, and an arch beneath it from the hall's wall to the keep's
    const n = 12;
    const depth = (k) => 0.35 + 2.4 * Math.pow(Math.abs(k - 0.5) * 2, 2.2); // thin at the crown, deep at the springings
    for (let i = 0; i < n; i++) {
      const za = z0 + (len * i) / n;
      const zb = z0 + (len * (i + 1)) / n;
      const da = depth(i / n);
      const db = depth((i + 1) / n);
      const top = H.floor1;
      const piece = hull([
        [B.x0, top, za], [B.x1, top, za], [B.x0, top, zb], [B.x1, top, zb],
        [B.x0, top - da, za], [B.x1, top - da, za], [B.x0, top - db, zb], [B.x1, top - db, zb],
      ]);
      g.add(mesh(piece, stoneTone(rng, SAND, 0.025)));
      boxes.push({ minX: B.x0, maxX: B.x1, minY: top - Math.max(da, db), maxY: top, minZ: za, maxZ: zb });
    }
    // the arch's dressed ring, both faces
    for (const x of [B.x0 - 0.02, B.x1 + 0.02]) {
      for (let i = 0; i <= 14; i++) {
        const k = i / 14;
        const under = 0.35 + 2.4 * Math.pow(Math.abs(k - 0.5) * 2, 2.2);
        g.add(mesh(box(0.06, 0.22, len / 14), SAND_LIGHT, { x, y: H.floor1 - under - 0.05, z: z0 + len * k }));
      }
    }
    g.add(mesh(box(B.x1 - B.x0 - 0.2, 0.04, len), stoneTone(rng, PAVING, 0.02), { x: (B.x0 + B.x1) / 2, y: H.floor1 + 0.01, z: (z0 + z1) / 2 }));
    // the parapets: waist-high, with a coping — and the ivy hanging from them both sides
    for (const [x, out] of [[B.x0 + 0.14, -1], [B.x1 - 0.14, 1]]) {
      g.add(mesh(box(0.28, 0.95, len), stoneTone(rng, SAND, 0.02), { x, y: H.floor1 + 0.47, z: (z0 + z1) / 2 }));
      g.add(mesh(box(0.4, 0.12, len), SAND_LIGHT, { x, y: H.floor1 + 1.0, z: (z0 + z1) / 2 }));
      solid(x - 0.14, x + 0.14, z0, z1, H.floor1 - 0.3, H.floor1 + 1.1);
      boxes.push({ minX: x - 0.14, maxX: x + 0.14, minY: H.floor1, maxY: H.floor1 + 1, minZ: z0, maxZ: z1 });
      vines.push(...drape([x + out * 0.18, z0 + 0.4], [x + out * 0.18, z1 - 0.4], H.floor1 + 1.0, [out, 0], { every: 0.4, len: [1.2, 3.6], rng, gaps: 0.12 }));
      // and a lantern on a post at each end
      lantern(g, { x, y: H.floor1 + 1.55, z: z0 + 0.5, chain: 0 });
      lantern(g, { x, y: H.floor1 + 1.55, z: z1 - 0.5, chain: 0 });
    }
  }

  // ---------- the Belvedere ----------
  // A lookout tower on the hall terrace's southern bastion, over the bridge from
  // the hall's upstairs: a small reading room, and a stair up inside its west
  // wall to the roof, where the battlements look out over the lake and the sea.
  {
    floors.slab({ minX: K.x0, maxX: K.x1, minZ: K.z0, maxZ: K.z1, y: H.floor1 });
    const top = 10.4;
    const R = BELVEDERE;
    const KW = { b0: H.floor1 + 0.9, b1: H.floor1 + 3.4 };
    // south: the bridge's door upstairs; a shut door below to the path
    raise({ axis: 'x', at: K.z0 + 0.3, from: K.x0, to: K.x1, y0: 0, y1: top, t: 0.6, openings: [{ a0: B.x0, a1: B.x1, b0: H.floor1, b1: H.floor1 + 2.8, arch: true }] });
    raise({ axis: 'x', at: K.z1 - 0.3, from: K.x0, to: K.x1, y0: 0, y1: top, t: 0.6, openings: [{ a0: 38.8, a1: 41.2, b0: KW.b0, b1: KW.b1 + 0.6, arch: true }] });
    raise({ axis: 'z', at: K.x0 + 0.3, from: K.z0, to: K.z1, y0: 0, y1: top, t: 0.6, openings: [{ a0: 31.2, a1: 32.8, b0: KW.b0, b1: KW.b1, arch: true }, { a0: 31, a1: 33, b0: 0, b1: 2.6, arch: true }] });
    raise({ axis: 'z', at: K.x1 - 0.3, from: K.z0, to: K.z1, y0: 0, y1: top, t: 0.6, openings: [{ a0: 30.9, a1: 33.1, b0: KW.b0 - 0.4, b1: KW.b1 + 0.6, arch: true }] });
    doorLeaf(g, { axis: 'z', at: K.x0 + 0.05, a0: 31, a1: 33, b0: 0, b1: 2.6, open: 0 });
    // its floors: the reading room's boards
    g.add(mesh(box(K.x1 - K.x0 - 1.2, 0.3, K.z1 - K.z0 - 1.2), SAND_DARK, { x: (K.x0 + K.x1) / 2, y: H.floor1 - 0.15, z: (K.z0 + K.z1) / 2 }));
    for (let i = 0; i < 20; i++) {
      const z = K.z0 + 0.6 + ((K.z1 - K.z0 - 1.2) * (i + 0.5)) / 20;
      g.add(mesh(box(K.x1 - K.x0 - 1.2, 0.04, (K.z1 - K.z0 - 1.2) / 20 - 0.02), stoneTone(rng, OAK, 0.05), { x: (K.x0 + K.x1) / 2, y: H.floor1 - 0.01, z }));
    }
    // the stair up the inside of the west wall, from the reading room to the roof, and its landing
    floors.ramp({ minX: R.stair.x0, maxX: R.stair.x1, minZ: R.stair.z0, maxZ: R.stair.z1, axis: 'z', y0: H.floor1, y1: R.roof, steps: 14 });
    floors.slab({ minX: R.stair.x0, maxX: R.stair.x1, minZ: R.stair.z1, maxZ: K.z1 - 0.6, y: R.roof });
    {
      const n = 14;
      const run = R.stair.z1 - R.stair.z0;
      for (let i = 0; i < n; i++) {
        const z0 = R.stair.z0 + (run * i) / n;
        const t = H.floor1 + ((R.roof - H.floor1) * (i + 1)) / n;
        g.add(mesh(box(R.stair.x1 - R.stair.x0, t - H.floor1 + 0.02, run / n + 0.01), stoneTone(rng, SAND_LIGHT, 0.03), { x: (R.stair.x0 + R.stair.x1) / 2, y: (H.floor1 + t) / 2 - 0.01, z: z0 + run / n / 2 }));
      }
      g.add(mesh(box(R.stair.x1 - R.stair.x0, 0.3, K.z1 - 0.6 - R.stair.z1), SAND_LIGHT, { x: (R.stair.x0 + R.stair.x1) / 2, y: R.roof - 0.15, z: (R.stair.z1 + K.z1 - 0.6) / 2 }));
      // its open side: a wall to the floor with a rail on top (he steps on only at its foot);
      // up on the roof, a balustrade round the hole over its head
      solid(R.stair.x1, R.stair.x1 + 0.16, R.stair.z0 + 0.9, R.hole.z0, H.floor1 - 0.2, R.roof - 0.6);
      solid(R.stair.x1, R.stair.x1 + 0.16, R.hole.z0, R.stair.z1, H.floor1 - 0.2, R.roof + 1.1);
      solid(R.stair.x0, R.stair.x1, R.hole.z0 - 0.16, R.hole.z0, R.roof - 0.4, R.roof + 1.1);
      balustrade(g, { axis: 'z', at: R.stair.x1 + 0.08, from: R.hole.z0, to: R.stair.z1 - 0.1, y: R.roof, rng });
      balustrade(g, { axis: 'x', at: R.hole.z0 - 0.08, from: R.stair.x0 + 0.1, to: R.stair.x1, y: R.roof, rng });
      for (let i = 0; i < 6; i++) {
        const z0 = R.stair.z0 + 0.9 + ((R.hole.z0 - R.stair.z0 - 0.9) * i) / 6;
        const z1 = z0 + (R.hole.z0 - R.stair.z0 - 0.9) / 6;
        const h = H.floor1 + ((R.roof - H.floor1) * (z1 - R.stair.z0)) / (R.stair.z1 - R.stair.z0);
        g.add(mesh(box(0.16, h - H.floor1 + 0.9, z1 - z0), stoneTone(rng, SAND, 0.03), { x: R.stair.x1 + 0.08, y: (H.floor1 + h + 0.9) / 2, z: (z0 + z1) / 2 }));
        g.add(mesh(box(0.26, 0.1, z1 - z0 + 0.02), SAND_LIGHT, { x: R.stair.x1 + 0.08, y: h + 0.95, z: (z0 + z1) / 2 }));
      }
    }
    // the roof: paved, open over the stair's head, the battlements its parapet
    floors.slab({ minX: R.stair.x1, maxX: K.x1 - 0.6, minZ: K.z0 + 0.6, maxZ: K.z1 - 0.6, y: R.roof });
    floors.slab({ minX: K.x0 + 0.6, maxX: R.stair.x1, minZ: K.z0 + 0.6, maxZ: R.hole.z0, y: R.roof });
    const roofAt = (x0, x1, z0, z1) => {
      g.add(mesh(box(x1 - x0, 0.4, z1 - z0), PLASTER, { x: (x0 + x1) / 2, y: R.roof - 0.2, z: (z0 + z1) / 2 }));
      for (let x = x0; x < x1 - 0.05; x += 1.2) {
        for (let z = z0; z < z1 - 0.05; z += 1.2) {
          const w = Math.min(1.2, x1 - x);
          const d = Math.min(1.2, z1 - z);
          g.add(mesh(box(w - 0.03, 0.04, d - 0.03), stoneTone(rng, (Math.round(x / 1.2) + Math.round(z / 1.2)) % 2 ? PAVING : PAVING_DARK, 0.03), { x: x + w / 2, y: R.roof + 0.01, z: z + d / 2, shadow: false }));
        }
      }
    };
    roofAt(R.stair.x1, K.x1 - 0.6, K.z0 + 0.6, K.z1 - 0.6);
    roofAt(K.x0 + 0.6, R.stair.x1, K.z0 + 0.6, R.hole.z0);
    // the roof's own furniture: pots of flowers, a flagpole with the university's colours
    for (const [x, z] of [[43.8, 28.2], [37.8, 28.2]]) flowerPot(g, { x, y: R.roof, z, r: 0.42, rng, bloom: x > 40 ? 0xe0679a : 0xf4efe2 });
    solid(43.3, 44.4, 27.6, 28.7, R.roof - 0.2, R.roof + 1.5);
    solid(37.3, 38.3, 27.6, 28.7, R.roof - 0.2, R.roof + 1.5);
    g.add(mesh(new THREE.CylinderGeometry(0.06, 0.08, 4.2, 6), OAK_DARK, { x: 40.8, y: R.roof + 2.1, z: 28.0 }));
    g.add(mesh(box(1.6, 0.9, 0.04), CLOTH_TEAL, { x: 41.62, y: R.roof + 3.7, z: 28.0, shadow: false }));
    g.add(mesh(box(0.5, 0.5, 0.05), CLOTH_GOLD, { x: 41.62, y: R.roof + 3.75, z: 28.0, shadow: false }));
    solid(40.65, 40.95, 27.85, 28.15, R.roof - 0.2, R.roof + 4);
    for (const [axis, at, from, to] of [['x', K.z0, K.x0, K.x1], ['x', K.z1, K.x0, K.x1], ['z', K.x0, K.z0, K.z1], ['z', K.x1, K.z0, K.z1]]) {
      course(g, { axis, at, from, to, y: 0.15, h: 0.3, t: 0.84, color: SAND_DARK });
      course(g, { axis, at, from, to, y: H.floor1 - 0.2, h: 0.22, t: 0.76 });
      battlements(g, { axis, at, from: from + 1.1, to: to - 1.1, y: top, t: 0.5, h: 0.5, rng });
      vines.push(...drape(axis === 'x' ? [from + 1.2, at + (at === K.z0 ? -0.4 : 0.4)] : [at + (at === K.x0 ? -0.4 : 0.4), from + 1.2], axis === 'x' ? [to - 1.2, at + (at === K.z0 ? -0.4 : 0.4)] : [at + (at === K.x0 ? -0.4 : 0.4), to - 1.2], top, axis === 'x' ? [0, at === K.z0 ? -1 : 1] : [at === K.x0 ? -1 : 1, 0], { every: 0.6, len: [1.0, 4.5], rng, gaps: 0.45 }));
    }
    for (const [x, z] of [[K.x0, K.z0], [K.x1, K.z0], [K.x0, K.z1], [K.x1, K.z1]]) {
      colliders.push(roundTower(g, { x, z, r: 1.25, y0: 0, y1: 12.2, cap: 'cone', rng, slits: 3, seg: 10 }));
      boxes.push({ minX: x - 1.2, maxX: x + 1.2, minY: 0, maxY: 15, minZ: z - 1.2, maxZ: z + 1.2 });
    }
    // the Round Room: the Graduate College's seminar room (it was the reading room) — books on the
    // walls, a round oak table with its chairs (they are the desks), a slate board by the north door,
    // a window seat over the sea
    const y = H.floor1;
    bookcase(g, { x: 43.2, z: K.z1 - 0.65, y, w: 2.0, h: 3.0, face: 'nz', rng });
    bookcase(g, { x: 40.0, z: K.z1 - 0.65, y, w: 1.6, h: 0.9, face: 'nz', rng });
    solid(39.1, K.x1 - 0.5, K.z1 - 1.1, K.z1 - 0.5, y - 0.2, y + 3);
    const T0 = { x: 40.5, z: 32.3, r: 1.05 };
    g.add(mesh(new THREE.CylinderGeometry(T0.r, T0.r, 0.08, 14), OAK, { x: T0.x, y: y + 0.72, z: T0.z }));
    g.add(mesh(new THREE.CylinderGeometry(0.16, 0.3, 0.7, 8), OAK_DARK, { x: T0.x, y: y + 0.35, z: T0.z }));
    g.add(mesh(box(0.45, 0.03, 0.6), 0xf1e9d2, { x: T0.x + 0.2, y: y + 0.775, z: T0.z - 0.1, ry: 0.4 }));
    g.add(mesh(box(0.5, 0.04, 0.66), 0x6b3a26, { x: T0.x + 0.2, y: y + 0.765, z: T0.z - 0.1, ry: 0.4 }));
    lantern(g, { x: T0.x - 0.4, y: y + 0.78, z: T0.z + 0.35, chain: 0 });
    colliders.push({ x: T0.x, z: T0.z, r: T0.r + 0.05, y0: y - 0.2, y1: y + 0.9 });
    // the chairs round it, each turned to the table: the seats a lesson is heard from
    const seats = [];
    for (const a of [0.35, 1.45, 2.55, 3.75, 4.85, 5.95]) {
      const sx = T0.x + Math.sin(a) * 1.65;
      const sz = T0.z + Math.cos(a) * 1.65;
      const facing = Math.atan2(T0.x - sx, T0.z - sz);
      const ch = new THREE.Group();
      ch.position.set(sx, y, sz);
      ch.rotation.y = facing;
      ch.add(mesh(box(0.46, 0.06, 0.44), OAK, { y: 0.45 }));
      ch.add(mesh(box(0.46, 0.55, 0.06), OAK_DARK, { y: 0.75, z: -0.22 }));
      for (const [dx, dz] of [[-0.19, -0.18], [0.19, -0.18], [-0.19, 0.18], [0.19, 0.18]]) ch.add(mesh(box(0.05, 0.45, 0.05), OAK_DARK, { x: dx, y: 0.22, z: dz }));
      g.add(ch);
      seats.push({ x: sx, z: sz, y, facing });
    }
    seats.forEach((st, i) => spots.push({ id: `desk:${SEMINAR_ID}:${i}`, kind: 'desk', room: SEMINAR_ID, seat: i, label: 'sit at the round table', x: st.x, z: st.z, y, radius: 0.7 }));
    // the board on the north wall, east of the bridge's door; the dean beside it
    const board = createBoard({ width: 2.3, height: 1.5 });
    board.group.position.set(43.1, y + 1.95, K.z0 + 0.66);
    const teacher = { x: 44.0, z: 29.2, y, facing: Math.atan2(T0.x - 44.0, T0.z - 29.2) };
    colliders.push({ x: teacher.x, z: teacher.z, r: 0.35, y0: y - 0.2, y1: y + 1.6 });
    // the dissertations: a tall case on the west of the north wall's door
    bookcase(g, { x: 37.9, z: K.z0 + 0.65, y, w: 1.0, h: 2.6, face: 'pz', rng });
    solid(37.35, 38.45, K.z0 + 0.5, K.z0 + 1.1, y - 0.2, y + 2.7);
    // the window seat, cushioned in teal; his notebook is kept there
    g.add(mesh(box(0.7, 0.45, 2.2), SAND_LIGHT, { x: K.x1 - 0.95, y: y + 0.22, z: 32 }));
    g.add(mesh(box(0.6, 0.12, 2.0), CLOTH_TEAL, { x: K.x1 - 0.95, y: y + 0.5, z: 32 }));
    solid(K.x1 - 1.3, K.x1 - 0.5, 30.9, 33.1, y - 0.2, y + 0.6);
    spots.push({ id: 'reading-desk', label: 'your notebook, at the window seat', x: K.x1 - 1.55, z: 33.6, y, radius: 0.8 });
    // the seminar, for the class runtime: its box, its stations as the catalogue names them, its lamp
    const sem = ROOMS[SEMINAR_ID];
    const names = sem?.stations?.length ? sem.stations : ['the demonstration table'];
    const standAt = [
      { x: 42.4, z: 29.6, facing: Math.atan2(43.1 - 42.4, 27.6 - 29.6), keeper: { x: 42.6, z: 30.8 } }, // before the board
      { x: 42.6, z: 31.0, facing: Math.atan2(T0.x - 42.6, T0.z - 31.0), keeper: { x: 38.6, z: 30.2 } }, // at the round table
      { x: 37.9, z: 29.6, facing: Math.PI, keeper: { x: 39.0, z: 29.0 } }, // at the dissertation shelves
    ];
    const stations = names.map((label, i) => {
      const at = standAt[Math.min(i, standAt.length - 1)];
      return { index: i, label, x: at.x, z: at.z, y, radius: 1.1, facing: at.facing, teacherAt: { ...teacher }, keeper: { ...at.keeper, y, facing: Math.atan2(T0.x - at.keeper.x, T0.z - at.keeper.z) } };
    });
    classrooms[SEMINAR_ID] = {
      id: SEMINAR_ID, name: sem?.name ?? 'the Round Room', floor: 1, y, z0: K.z0 + 0.6, z1: K.z1 - 0.6, mid: 32, board, seats, teacher,
      lamp: { x: T0.x, y: y + 2.9, z: T0.z }, stations, hall: 'grad', people: sem?.people ?? [], seminar: true,
      box: { minX: K.x0 + 0.6, maxX: K.x1 - 0.6, minZ: K.z0 + 0.6, maxZ: K.z1 - 0.6, minY: y - 0.1, maxY: BELVEDERE.roof - 0.4 },
    };
    (sem?.exhibits ?? []).slice(0, 2).forEach((ex, i) => {
      const ex0 = { x: i ? 38.2 : 37.9, z: i ? 35.4 : 31.0 };
      spots.push({ id: `exhibit:${SEMINAR_ID}:${i}`, kind: 'exhibit', room: SEMINAR_ID, label: ex.name, title: ex.name, text: ex.text ?? '', x: ex0.x + (i ? 0 : 0.4), y, z: ex0.z - (i ? 0.6 : 0), radius: 0.8 });
    });
  }

  // ivy on the hall too: from the parapets over the front and the sides, in patches
  for (const [from, to, y, out] of [
    [[H.x0 - 0.35, H.z0 + 3], [H.x0 - 0.35, H.door.z0 - 2.2], H.roof, [-1, 0]],
    [[H.x0 - 0.35, H.door.z1 + 2.2], [H.x0 - 0.35, H.z1 - 3], H.roof, [-1, 0]],
    [[H.x0 + 3, H.z0 - 0.35], [H.x1 - 3, H.z0 - 0.35], H.roof, [0, -1]],
    [[H.x0 + 3, H.z1 + 0.35], [B.x0 - 1.2, H.z1 + 0.35], H.roof, [0, 1]],
    [[H.x0 - 0.42, H.z0 + 2], [H.x0 - 0.42, H.z1 - 2], H.ceil0 + 0.3, [-1, 0]],
  ]) {
    vines.push(...drape(from, to, y, out, { every: 0.5, len: [1.2, 5.5], rng, gaps: 0.55 }));
  }

  for (const l of lights) g.add(l);
  bakeDeep(g, { smallBelow: 0.25 });
  for (const c of Object.values(classrooms)) g.add(c.board.group);
  g.add(catalogue.group);

  // the camera's rooms: where the eye pulls in close and is kept within the walls
  const rooms = [
    ...Object.values(classrooms).filter((c) => !c.seminar).map((c) => ({ id: c.id, minX: inX0, maxX: inX1, minZ: c.z0, maxZ: c.z1, minY: c.floor ? H.ceil0 : -1, maxY: c.floor ? H.ceil1 : H.ceil0, ceilY: (c.floor ? H.ceil1 : H.ceil0) - 0.25, dist: 3.4 })),
    { id: 'hall', minX: inX0, maxX: inX1, minZ: H.south + H.part / 2, maxZ: H.north - H.part / 2, minY: -1, maxY: H.ceil1, ceilY: H.ceil1 - 0.3, dist: 4.5 },
    { id: 'keep', minX: K.x0 + 0.6, maxX: K.x1 - 0.6, minZ: K.z0 + 0.6, maxZ: K.z1 - 0.6, minY: H.ceil0, maxY: BELVEDERE.roof - 0.4, ceilY: BELVEDERE.roof - 0.65, dist: 3.2 },
  ];

  return {
    group: g,
    colliders,
    boxes,
    rooms,
    classrooms,
    catalogue,
    spots,
    vines,
    lights,
    update(dt) {
      for (const c of Object.values(classrooms)) c.board.update(dt);
    },
  };
}
