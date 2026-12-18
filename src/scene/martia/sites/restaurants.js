import * as THREE from 'three';
import { raiseRoom, COUNTER_H, ROOM_STYLES } from '../roomkit.js';
import { mesh } from '../../meshUtils.js';
import { LABELS, ORDER } from '../../../martia/data/dining.js';

// A SITE OF MARTIA — sites/restaurants.js: THE FOUR RESTAURANTS. Owner: DINING (with src/martia/dining.js and its
// data src/martia/data/dining.js). LAZY: reached only through the Martia chunk (city.js SITE_TABLE, id
// 'restaurants', ground plan.SITES.r1 … r4).
//
// The contract (DISTRICT-COMMON, RULINGS R19):
//   buildRestaurants(kit, plan) → { furnish(), update(dt, playerPos), setNight(k) } and nothing else.
//   · `kit` is this site's own kit (citykit.js createKit); EVERY write is made here, before buildRestaurants
//     returns (the city copies the kit's stores once, as its handle is made). Every number is a MAP number (x east,
//     z south), read from plan.SITES.r1 … r4 (each lot's rect, its face and its door), never typed from a document.
//   · furnish() makes meshes only (each room's finish(), one a frame through kit.soon); update() shows a room's
//     furnishing while he is near it (room.near); setNight(k) sets each room's glow. NO people, nothing that moves:
//     the waiters, the diners and the dishes are the district's (dining.js), made at the places below.
//
// WHAT STANDS HERE — one dining room on each lot, filling it (the neighbors' houses stand 1.5 off, across a slot
// open to the streets at both ends), its street door where the plan puts it, a sign board with a picture by the
// door (no lettering) and a name board flat over the door in the house's own colors (its shutters are its own
// color too: review finding 5-12), eight or ten tables, a counter standing free 1.9 off a windowless side wall
// (the back wall for the Goose) with the kitchen hatch in that wall behind it, and a hearth or a stove. Laid out
// in each lot's own frame:
// u along the street front, w in from it (local facing 0 looks in, π/2 along +u).
//   r1 THE MERRY LADLE (lively, a roast house): red cloths on planked floors, a roasting fire on the back wall with
//      a joint on the spit, two long tables with benches down the middle, copper pans and ladles on a rail, casks.
//   r2 QUICK PLATE (brisk, soup and bread): white walls, gray flags, bare tables in two plain rows, shelves of jars
//      and a stack of bowls, an iron stove; the waiter's post is mid-room.
//   r3 THE JUGGLING GOOSE (lively, a pie counter): pale green walls, cream cloths on round tables, the pie counter
//      across the back with pies on it, a stove, a board with a white goose juggling three balls. Two storeys over
//      it: it stands on Clock Square.
//   r4 THE STARTING POST (brisk, noodle bowls, by the racecourse): blue wainscot, blue cloths, horseshoes on a board
//      (open end up) and riders' silks on pegs, bowls on the counter, a stove.
//
// WHAT THE DISTRICT READS (city.sites.restaurants, WORLD), for each house h of ORDER (r1 … r4):
//   marks   `${h}Door` (1.0 outside the street door, facing in), `${h}In` (1.0 inside it, facing out)
//   places  `${h}Post` (where the waiter waits: behind the counter in a lively house, mid-room in a brisk one),
//           `${h}Hatch` (before the kitchen hatch, facing it), `${h}Inner` (the room's floor inside its walls: a
//           turned rect), `${h}Door` (the doorway's middle, facing out)
//   spots   (district 'dining', kind 'sit', label LABELS.sit) `${h}-seat-<n>`: EVERY chair, at its stand point,
//           with its seat (R24) and data { house: h }
//   rooms   `dining-${h}` (peace)
//
// raiseRestaurants(kit, plan) → { built, rooms: { r1 … r4 }, layout } is the same build with its insides handed
// back, for the district's bench (the rooms' audit(), the tables).
// raiseRestaurantsSteps / buildRestaurantsSteps are the same two as generators that yield (a word: what was just
// made) between the pieces of the build, so the city can draw a frame between them (city.js SITE_TABLE `steps`,
// RULINGS R48: no slice of the city's build over 8 ms). Every write is the same, in the same order: only the
// pauses differ. The city calls buildRestaurantsSteps; the synchronous two run the generator to its end.

const PI = Math.PI;
const D = 'dining';
const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));

export function buildRestaurants(kit, plan) {
  return raiseRestaurants(kit, plan).built;
}
export function* buildRestaurantsSteps(kit, plan) {
  return (yield* raiseRestaurantsSteps(kit, plan)).built;
}
export function raiseRestaurants(kit, plan) {
  return drain(raiseRestaurantsSteps(kit, plan));
}
// a generator run to its end at once: what it returns
function drain(steps) {
  for (;;) {
    const { value, done } = steps.next();
    if (done) return value;
  }
}

// ---------------------------------------------------------------------------------------- each lot's own frame
// u along the street front (0 at the lot's middle), w in from the front's outer face; facing φ = 0 looks in
function frameOf(R, face) {
  const xc = (R.x0 + R.x1) / 2;
  const zc = (R.z0 + R.z1) / 2;
  const ns = face === 'n' || face === 's';
  const W = ns ? R.x1 - R.x0 : R.z1 - R.z0; // along the front
  const Dp = ns ? R.z1 - R.z0 : R.x1 - R.x0; // into the room
  const m = (u, w) => {
    if (face === 'e') return { mx: R.x1 - w, mz: zc + u };
    if (face === 'w') return { mx: R.x0 + w, mz: zc - u };
    if (face === 'n') return { mx: xc + u, mz: R.z0 + w };
    return { mx: xc - u, mz: R.z1 - w };
  };
  const inF = { e: -PI / 2, w: PI / 2, n: 0, s: PI }[face];
  const f = (phi) => wrap(inF + phi);
  // the walls by their place in the frame: the front, the back, the left (−u) and the right (+u)
  const wall = {
    front: face,
    back: { e: 'w', w: 'e', n: 's', s: 'n' }[face],
    left: { e: 'n', w: 's', n: 'w', s: 'e' }[face],
    right: { e: 's', w: 'n', n: 'e', s: 'w' }[face],
  };
  // a point's MAP coordinate along a wall of that side (x along n and s, z along e and w)
  const along = (side, u, w) => {
    const p = m(u, w);
    return side === 'n' || side === 's' ? p.mx : p.mz;
  };
  // the u of a MAP point on the front (the plan's door)
  const uOf = (mx, mz) => (face === 'e' ? mz - zc : face === 'w' ? zc - mz : face === 'n' ? mx - xc : xc - mx);
  const at = (u, w, phi = 0) => ({ ...m(u, w), facingMap: f(phi) });
  return { W, D: Dp, m, f, at, wall, along, uOf };
}

// ---------------------------------------------------------------------------------------- the four houses
// Every number here is in the lot's frame (u, w). The lot's rect, face and door are the plan's.
const LAYOUT = {
  r1: {
    style: { plaster: 0xead8b8, wainscot: 0x6e4a2e, cloth: 0x9c3a30, beam: 0x553822 },
    emissive: [0.32, 0.19, 0.09],
    storeys: 1,
    windows: { front: [-6.5, -3.3, 3.3, 6.5], back: [-6.6, -3.6, 3.6, 6.6] },
    sign: 'ladle',
    house: { shutter: 0x8e3a2e, field: 0x9c3a30, frame: 0x3a2a20 }, // its own colors outside (5-12): the ladle's red
    counter: { wall: 'left', w: 9.0, len: 3.6 },
    post: 'behind',
    hearth: { wall: 'back', u: 0, kind: 'fire', spit: true },
    cloth: true,
    tables: [
      { u: -3.2, w: 4.2 },
      { u: 4.8, w: 4.2 },
      { u: -3.2, w: 8.4 },
      { u: 0.8, w: 8.4, seats: 6, benches: true },
      { u: 4.8, w: 8.4 },
      { u: -3.2, w: 12.6 },
      { u: 0.8, w: 12.6, seats: 6, benches: true },
      { u: 4.8, w: 12.6 },
    ],
    lanterns: [{ u: 0.8, w: 8.4 }, { u: 0.8, w: 12.6 }],
    wallLanterns: [{ wall: 'right', w: 6.4 }],
  },
  r2: {
    roof: 'flat',
    style: 'dining',
    styleOver: { plaster: 0xf0ece2, wainscot: 0x8a8a84, floorA: 0x9e988e, floorB: 0x8c867c, ceiling: 0xe6e2da, cloth: 0xe8e0d0 },
    emissive: [0.27, 0.22, 0.14],
    storeys: 1,
    windows: { front: [-5.5, -3.0, 3.0, 5.5], back: [-4.2, 4.2] },
    sign: 'bowl',
    house: { shutter: 0xc0912e, field: 0x33302c, frame: 0x6b5a3a }, // mustard shutters, a dark board
    counter: { wall: 'right', w: 9.0, len: 3.6 },
    post: { u: 1.7, w: 9.2 },
    hearth: { wall: 'back', u: 0, kind: 'stove' },
    cloth: false,
    bare: true, // (brisk: nothing laid on the tables but the bowl he is brought)
    tables: [
      { u: -5.0, w: 3.8 },
      { u: -1.4, w: 3.8 },
      { u: -5.0, w: 7.6 },
      { u: -1.4, w: 7.6 },
      { u: -5.0, w: 11.4 },
      { u: -1.4, w: 11.4 },
      { u: -5.0, w: 15.2 },
      { u: -1.4, w: 15.2 },
      { u: 4.6, w: 3.8 },
      { u: 4.6, w: 14.6 },
    ],
    lanterns: [{ u: -3.2, w: 5.7 }, { u: -3.2, w: 13.3 }],
    wallLanterns: [{ wall: 'left', w: 9.5 }, { wall: 'right', w: 14.5 }],
  },
  r3: {
    style: 'dining',
    styleOver: { plaster: 0xdfe8cf, wainscot: 0x3f5e3a, cloth: 0xf0e6c8, accent: 0xd9a63a, floorA: 0xb89a78, floorB: 0xa3876a },
    emissive: [0.31, 0.21, 0.1],
    storeys: 2,
    windows: { front: [-5.6, 5.6], left: [4.0, 10.2], right: [4.0, 10.2] },
    sign: 'goose',
    house: { shutter: 0x4f7a48, field: 0x3f5e3a, frame: 0x2c2a26 }, // the goose's green
    counter: { wall: 'back', u: 0, len: 3.6 },
    post: 'behind',
    hearth: { wall: 'back', u: -6.2, kind: 'stove' },
    cloth: true,
    round: true,
    tables: [
      { u: -6.2, w: 3.9 },
      { u: -2.4, w: 3.9 },
      { u: 2.4, w: 3.9 },
      { u: 6.2, w: 3.9 },
      { u: -6.2, w: 7.7 },
      { u: -2.4, w: 7.7 },
      { u: 2.4, w: 7.7 },
      { u: 6.2, w: 7.7 },
    ],
    lanterns: [{ u: -4.3, w: 5.8 }, { u: 4.3, w: 5.8 }],
    wallLanterns: [{ wall: 'right', w: 7.1 }],
  },
  r4: {
    style: { plaster: 0xe9dcbc, wainscot: 0x2f4a6e, cloth: 0x2f4f8f, floorA: 0x9a7450, floorB: 0x86643f },
    emissive: [0.29, 0.21, 0.12],
    storeys: 1,
    windows: { front: [-5.3, -3.0, 3.1, 5.4], left: [3.4, 7.6, 12.0] },
    sign: 'horseshoe',
    house: { shutter: 0x3d5f8c, field: 0x2f4a6e, frame: 0x2c2a26 }, // the racecourse's blue
    counter: { wall: 'right', w: 8.0, len: 3.6 },
    post: { u: 1.5, w: 8.2 },
    hearth: { wall: 'back', u: 4.6, kind: 'stove' },
    cloth: true,
    bare: true,
    tables: [
      { u: -4.6, w: 3.6 },
      { u: -1.2, w: 3.6 },
      { u: -4.6, w: 7.0 },
      { u: -1.2, w: 7.0 },
      { u: -4.6, w: 10.4 },
      { u: -1.2, w: 10.4 },
      { u: -4.6, w: 13.6 },
      { u: -1.2, w: 13.6 },
      { u: 4.4, w: 3.6 },
      { u: 3.4, w: 12.6 },
    ],
    lanterns: [{ u: -2.9, w: 5.3 }, { u: -2.9, w: 12.0 }],
    wallLanterns: [{ wall: 'right', w: 13.0 }, { wall: 'back', u: 0.5 }],
  },
};
// the grandstand stands against r4's east side (plan.SITES.racecourse.stand): the room keeps off it by this much
const KEEP_OFF = 0.1;

export function* raiseRestaurantsSteps(kit, plan) {
  const rooms = {};
  const nameBoards = [];
  const layout = {};
  for (const h of ORDER) {
    const site = plan.SITES[h];
    const L = LAYOUT[h];
    const lot = { x0: site.x0, x1: site.x1, z0: site.z0, z1: site.z1 };
    // r4: off the grandstand by a hair, where the racecourse's lot meets it
    const stand = plan.SITES.racecourse?.stand;
    if (stand && lot.x1 > stand.x0 - KEEP_OFF && lot.x1 <= stand.x0 + 1e-6 && lot.z0 < stand.z1 && lot.z1 > stand.z0) lot.x1 = stand.x0 - KEEP_OFF;
    const F = frameOf(lot, site.face);
    const doorU = F.uOf(site.door.mx, site.door.mz);
    const doorAt = F.along(F.wall.front, doorU, 0);
    const windows = [];
    for (const [where, list] of Object.entries(L.windows ?? {})) {
      const side = F.wall[where];
      const ns = where === 'front' || where === 'back';
      for (const v of list) windows.push({ side, at: ns ? F.along(side, v, 0) : F.along(side, where === 'left' ? -F.W / 2 : F.W / 2, v) });
    }
    // (a named style with changes: the room kit lays a style object over its default, the tavern's, so a dining
    // room's changes are laid over the dining style here and handed in whole)
    const styleSpec = typeof L.style === 'string' ? { ...ROOM_STYLES[L.style], ...(L.styleOver ?? {}) } : L.style;
    const room = raiseRoom(kit, {
      id: `dining-${h}`,
      ...lot,
      style: styleSpec,
      roof: L.roof,
      storeysAbove: L.storeys,
      doors: [{ side: F.wall.front, at: doorAt, width: 1.6 }],
      windows,
      emissive: L.emissive,
      paint: { shutter: L.house.shutter },
    });
    rooms[h] = room;
    yield `${h} room`;
    // the sign board on its bracket by the door (a picture, no lettering)
    room.sign({ side: F.wall.front, at: F.along(F.wall.front, doorU + (doorU > 0 ? -1.7 : 1.7), 0), pictogram: L.sign });
    yield `${h} sign`;
    // and its name board flat over the door, in the house's own colors, so each reads as its own house from the
    // street. Lettering fills the framed face beside the hanging trade mark.
    const half = 1.18, inset = half - 0.07;
    const { y0, y1 } = room.nameBoard({ side: F.wall.front, at: doorAt, width: half * 2, pictogram: L.sign, field: L.house.field, frame: L.house.frame });
    const point = (x, y) => {
      const { mx, mz } = F.m(doorU - x, -0.09);
      return [mx, y, mz];
    };
    nameBoards.push({ text: site.name, color: L.house.field, caps: site.manner === 'brisk',
      corners: [point(-inset, y0 + 0.07), point(inset, y0 + 0.07), point(inset, y1 - 0.07), point(-inset, y1 - 0.07)] });
    yield `${h} name board`;

    // ---- the solid things first (a chair's stand point is chosen clear of what stands already)
    const C = L.counter;
    let counter;
    let hatch;
    if (C.wall === 'back') {
      const w = F.D - 2.4;
      counter = room.counter({ ...F.m(C.u, w), len: C.len, facingMap: F.f(PI) });
      hatch = room.hatch({ side: F.wall.back, at: F.along(F.wall.back, C.u, F.D) });
    } else {
      const sgn = C.wall === 'left' ? -1 : 1;
      const u = sgn * (F.W / 2 - 2.4);
      counter = room.counter({ ...F.m(u, C.w), len: C.len, facingMap: F.f(sgn < 0 ? PI / 2 : -PI / 2) });
      hatch = room.hatch({ side: F.wall[C.wall], at: F.along(F.wall[C.wall], sgn * F.W / 2, C.w) });
    }
    yield `${h} counter`;
    const Hh = L.hearth;
    const hearth = room.hearth({ side: F.wall[Hh.wall], at: F.along(F.wall[Hh.wall], Hh.u, F.D), kind: Hh.kind });
    yield `${h} hearth`;
    dress(h, room, F, { counter, hearth });
    yield `${h} dressing`;

    // ---- the tables
    const tables = [];
    for (const t of L.tables) {
      tables.push(room.table({ ...F.m(t.u, t.w), seats: t.seats ?? 4, facingMap: F.f(t.phi ?? 0), benches: !!t.benches, round: !!L.round && !t.benches, cloth: L.cloth, things: !L.bare }));
      yield `${h} table`;
    }
    for (const p of L.lanterns ?? []) room.lantern({ ...F.m(p.u, p.w), hung: true });
    for (const p of L.wallLanterns ?? []) {
      const side = F.wall[p.wall];
      const at = p.wall === 'back' || p.wall === 'front' ? F.along(side, p.u, F.D) : F.along(side, p.wall === 'left' ? -F.W / 2 : F.W / 2, p.w);
      room.lantern({ side, at });
    }
    yield `${h} lanterns`;

    // ---- marks and places
    const door = room.doors[0];
    kit.mark(`${h}Door`, door.outside.mx, door.outside.mz, { facingMap: door.outside.facingMap });
    kit.mark(`${h}In`, door.inside.mx, door.inside.mz, { facingMap: door.inside.facingMap });
    const post = L.post === 'behind' ? { ...counter.behind } : F.at(L.post.u, L.post.w, PI); // (behind the counter he looks over it)
    kit.place(`${h}Post`, post);
    kit.place(`${h}Hatch`, hatch);
    kit.place(`${h}Inner`, room.inner);
    kit.place(`${h}Door`, { mx: door.mx, mz: door.mz, facingMap: door.inside.facingMap });

    // ---- EVERY chair is a 'sit' spot, at its stand point, with its seat (R24)
    room.seats.forEach((s, n) => {
      kit.spot({ id: `${h}-seat-${n}`, kind: 'sit', district: D, mx: s.stand.mx, mz: s.stand.mz, radius: 0.7, label: LABELS.sit, seat: { mx: s.mx, mz: s.mz, facingMap: s.facingMap }, data: { house: h } });
    });
    layout[h] = { lot, frame: F, counter, hatch, hearth, tables, post, door };
  }

  const list = ORDER.map((h) => rooms[h]);
  const built = {
    nameBoards,
    furnish() {
      for (const r of list) r.finish();
    },
    update(dt, playerPos) {
      for (const r of list) r.near(playerPos);
    },
    setNight(k) {
      for (const r of list) r.setGlow(k);
    },
  };
  return { built, rooms, layout };
}

// ---------------------------------------------------------------------------------------- what sets each apart
// (each piece a Group of meshUtils mesh() pieces, folded into the room's one furnishing mesh by room.put)
const COPPER = 0xb8703a;
const IRON = 0x3a3a3c;
const WOOD = 0x6a4a30;
const CRUST = 0xd29a52;
const CRUST_TOP = 0xb87a3a;
const CROCK = 0xd8ccb0;
const WHITE = 0xf2efe6;
const BRASS = 0xc8a040;

function dress(h, room, F, { counter, hearth }) {
  const against = (where, v, depth = 0) => {
    const side = F.wall[where];
    const at = where === 'back' || where === 'front' ? F.along(side, v, F.D) : F.along(side, where === 'left' ? -F.W / 2 : F.W / 2, v);
    return room.against(side, at, depth);
  };
  const onCounter = (prop) => room.put(prop, { mx: counter.behind.mx + (counter.front.mx - counter.behind.mx) * 0.4, mz: counter.behind.mz + (counter.front.mz - counter.behind.mz) * 0.4, facingMap: counter.front.facingMap + PI, y: COUNTER_H });
  if (h === 'r1') {
    // the joint on its spit in the fire; copper pans and ladles on a rail; ale casks; a carving board
    room.put(spit(), { mx: hearth.fire.mx, mz: hearth.fire.mz, facingMap: hearth.front.facingMap });
    room.put(panRail(2.8), { ...against('right', 9.4) });
    room.put(dryingRack(), against('back', 0, 0.49));
    room.cask({ side: F.wall.right, at: F.along(F.wall.right, F.W / 2, 14.2), n: 2, lying: true });
    onCounter(platters());
  } else if (h === 'r2') {
    // plain: shelves of jars and crocks, a stack of bowls and a bread basket on the counter
    room.rack({ side: F.wall.left, at: F.along(F.wall.left, -F.W / 2, 9.4), with: 'jars', w: 1.4 });
    room.put(breadShelf(), against('back', -2.1));
    onCounter(bowls(0xc9b89a, 'bread'));
  } else if (h === 'r3') {
    // pies on the counter; the goose juggling on her board; a shelf of jars
    onCounter(pies());
    room.put(gooseBoard(), { ...against('left', 7.1), y: 0 });
  } else {
    // horseshoes, open end up, on a board; riders' silks on pegs; bowls on the counter
    room.put(horseshoes(), { ...against('left', 5.5), y: 0 });
    room.put(silks(), { ...against('back', -3.2), y: 0 });
    onCounter(bowls(0x8a3a2a, 'noodles'));
  }
}

// Culinary herbs hang upside down from the roasting fire's mantel.
function dryingRack() {
  const g = new THREE.Group();
  g.add(mesh(new THREE.BoxGeometry(1.5, 0.04, 0.08), WOOD, { y: 2.3, z: 0.06 }));
  for (let i = 0; i < 5; i++) {
    const x = (i - 2) * 0.29;
    const c = [0x6e803d, 0x984829, 0x3e6338, 0x836629, 0x4b6731][i];
    g.add(mesh(new THREE.CylinderGeometry(0.01, 0.02, 0.16, 4, 1, true), 0xbe975a, { x, y: 2.23, z: 0.11 }));
    for (const d of [-1, 1]) g.add(mesh(new THREE.ConeGeometry(0.07, 0.29 + (i%2)*0.1, 5, 1, true), c,
      { x: x+d*0.04, y: 2.05, z: 0.11, rz: d*0.28 }));
  }
  return g;
}

// Loaves cooling next to Quick Plate's soup stove.
function breadShelf() {
  const g = new THREE.Group();
  g.add(mesh(new THREE.BoxGeometry(1.74, 0.08, 0.35), WOOD, { y: 1.6, z: 0.18 }));
  for (const x of [-0.68, 0.68]) g.add(mesh(new THREE.BoxGeometry(0.06, 0.33, 0.06), IRON, { x, y: 1.45, z: 0.12, rx: 0.73 }));
  for (const x of [-0.56, 0, 0.56]) {
    const bread = mesh(new THREE.SphereGeometry(0.14, 6, 2, 0, PI*2, 0, PI/2), CRUST, { x, y: 1.64, z: 0.17 });
    bread.scale.x = 1.7;
    g.add(bread);
  }
  return g;
}

// a spit across the fire: two iron uprights, the rod, the joint on it (local x along the hearth)
function spit() {
  const g = new THREE.Group();
  for (const s of [-1, 1]) g.add(mesh(new THREE.BoxGeometry(0.04, 0.62, 0.04), IRON, { x: s * 0.6, y: 0.31 }));
  g.add(mesh(new THREE.CylinderGeometry(0.018, 0.018, 1.32, 5), IRON, { y: 0.6, rz: PI / 2 }));
  const joint = mesh(new THREE.SphereGeometry(0.2, 6, 4), 0x7a3e1c, { y: 0.6 });
  joint.scale.set(1.5, 0.85, 0.9);
  g.add(joint);
  g.add(mesh(new THREE.BoxGeometry(0.1, 0.05, 0.05), IRON, { x: 0.68, y: 0.6 }));
  return g;
}

// a rail of copper pans and two ladles, hung on a wall (local +z into the room, x along the wall)
function panRail(len) {
  const g = new THREE.Group();
  const y = 2.05;
  g.add(mesh(new THREE.BoxGeometry(len, 0.05, 0.05), IRON, { y, z: 0.08 }));
  for (const s of [-1, 1]) g.add(mesh(new THREE.BoxGeometry(0.04, 0.04, 0.1), IRON, { x: s * (len / 2 - 0.05), y, z: 0.04 }));
  const pans = [-1.05, -0.5, 0.15, 0.85];
  pans.forEach((x, i) => {
    const r = [0.2, 0.16, 0.22, 0.14][i];
    g.add(mesh(new THREE.BoxGeometry(0.035, 0.26, 0.02), IRON, { x, y: y - 0.15, z: 0.1 }));
    g.add(mesh(new THREE.CylinderGeometry(r, r * 0.86, 0.05, 8), COPPER, { x, y: y - 0.3 - r, z: 0.1, rx: PI / 2 }));
  });
  for (const x of [-0.78, 0.5]) {
    g.add(mesh(new THREE.BoxGeometry(0.03, 0.5, 0.02), 0x8a8c90, { x, y: y - 0.27, z: 0.13 }));
    g.add(mesh(new THREE.SphereGeometry(0.07, 6, 4, 0, 2 * PI, PI / 2, PI / 2), 0x8a8c90, { x, y: y - 0.52, z: 0.13, rx: PI }));
  }
  return g;
}

// platters on the counter (r1): a carving board with a roast and a stack of plates
function platters() {
  const g = new THREE.Group();
  g.add(mesh(new THREE.BoxGeometry(0.5, 0.04, 0.32), WOOD, { x: -0.6, y: 0.02 }));
  const roast = mesh(new THREE.SphereGeometry(0.13, 6, 4), 0x8a4a22, { x: -0.6, y: 0.1 });
  roast.scale.set(1.4, 0.8, 1);
  g.add(roast);
  for (let i = 0; i < 3; i++) g.add(mesh(new THREE.CylinderGeometry(0.13, 0.11, 0.02, 7), CROCK, { x: 0.55, y: 0.01 + i * 0.022 }));
  return g;
}

// pies on the counter (r3)
function pies() {
  const g = new THREE.Group();
  [-1.1, -0.4, 0.35, 1.05].forEach((x, i) => {
    g.add(mesh(new THREE.CylinderGeometry(0.16, 0.14, 0.07, 8), CRUST, { x, y: 0.035, z: (i % 2) * 0.06 - 0.03 }));
    const z = (i % 2) * 0.06 - 0.03;
    g.add(mesh(new THREE.CylinderGeometry(0.13, 0.15, 0.025, 8), [0x9a3826, CRUST_TOP, 0x66344d, CRUST_TOP][i], { x, y: 0.08, z }));
    // Lattice pastry over fruit, steam vents in the meat pies.
    if (i % 2 === 0) {
      for (const d of [-0.07, 0, 0.07]) {
        const length = d ? 0.22 : 0.26;
        g.add(mesh(new THREE.BoxGeometry(length, 0.008, 0.021), CRUST, { x, y: 0.096, z: z+d }));
        g.add(mesh(new THREE.BoxGeometry(0.021, 0.008, length), CRUST, { x: x+d, y: 0.101, z }));
      }
    } else {
      for (const d of [-0.05, 0, 0.05]) g.add(mesh(new THREE.BoxGeometry(0.012, 0.005, 0.09), WOOD, { x: x+d, y: 0.094, z, ry: 0.38 }));
    }
  });
  return g;
}

// a stack of bowls and a basket of bread (r2), or bowls with a red rim (r4)
function bowls(rim, what) {
  const g = new THREE.Group();
  for (let i = 0; i < 4; i++) g.add(mesh(new THREE.CylinderGeometry(0.12, 0.07, 0.07, 7), i % 2 ? CROCK : rim, { x: -0.7, y: 0.035 + i * 0.05 }));
  for (let i = 0; i < 3; i++) g.add(mesh(new THREE.CylinderGeometry(0.12, 0.07, 0.07, 7), i % 2 ? CROCK : rim, { x: -0.35, y: 0.035 + i * 0.05 }));
  if (what === 'bread') {
    g.add(mesh(new THREE.BoxGeometry(0.46, 0.12, 0.3), 0x9a7040, { x: 0.6, y: 0.06 }));
    for (const [x, z] of [[0.48, -0.05], [0.66, 0.06], [0.75, -0.06]]) {
      const loaf = mesh(new THREE.SphereGeometry(0.09, 6, 4), 0xc89050, { x, y: 0.15, z });
      loaf.scale.set(1.3, 0.7, 0.9);
      g.add(loaf);
    }
  } else {
    for (const x of [0.4, 0.75]) {
      g.add(mesh(new THREE.CylinderGeometry(0.13, 0.08, 0.08, 7), rim, { x, y: 0.04 }));
      g.add(mesh(new THREE.CylinderGeometry(0.115, 0.115, 0.01, 7), 0xe8d090, { x, y: 0.075 }));
    }
  }
  return g;
}

// the goose's board (r3): a white goose with an orange bill, juggling three balls (local +z into the room)
function gooseBoard() {
  const g = new THREE.Group();
  const y = 1.9;
  g.add(mesh(new THREE.BoxGeometry(1.0, 0.8, 0.05), 0x3f5e3a, { y, z: 0.03 }));
  g.add(mesh(new THREE.BoxGeometry(1.08, 0.06, 0.07), BRASS, { y: y + 0.42, z: 0.03 }));
  g.add(mesh(new THREE.BoxGeometry(1.08, 0.06, 0.07), BRASS, { y: y - 0.42, z: 0.03 }));
  const body = mesh(new THREE.SphereGeometry(0.17, 8, 5), WHITE, { x: -0.08, y: y - 0.16, z: 0.08 });
  body.scale.set(1.4, 0.8, 0.4);
  g.add(body);
  g.add(mesh(new THREE.BoxGeometry(0.06, 0.26, 0.05), WHITE, { x: 0.12, y: y + 0.02, z: 0.08, rz: -0.25 }));
  g.add(mesh(new THREE.SphereGeometry(0.06, 6, 4), WHITE, { x: 0.16, y: y + 0.16, z: 0.08 }));
  g.add(mesh(new THREE.BoxGeometry(0.1, 0.035, 0.04), 0xe08a2a, { x: 0.24, y: y + 0.15, z: 0.08 }));
  g.add(mesh(new THREE.BoxGeometry(0.04, 0.12, 0.03), 0xe08a2a, { x: -0.1, y: y - 0.32, z: 0.08 }));
  [[-0.3, 0.22, 0xc8402a], [-0.05, 0.3, 0xe8c040], [0.32, 0.24, 0x3a6ac8]].forEach(([x, dy, c]) => g.add(mesh(new THREE.SphereGeometry(0.045, 6, 4), c, { x, y: y + dy, z: 0.09 })));
  return g;
}

// a board of five horseshoes, open end up (r4)
function horseshoes() {
  const g = new THREE.Group();
  const y = 1.95;
  g.add(mesh(new THREE.BoxGeometry(1.3, 0.34, 0.04), WOOD, { y, z: 0.03 }));
  for (let i = 0; i < 5; i++) {
    const shoe = mesh(new THREE.TorusGeometry(0.085, 0.02, 3, 7, PI * 1.6), IRON, { x: (i - 2) * 0.24, y, z: 0.07, rz: -PI / 2 - PI * 0.3 });
    g.add(shoe);
  }
  return g;
}

// riders' silks on pegs (r4): three shirts in a stable's colors, each with a sash
function silks() {
  const g = new THREE.Group();
  [[-0.7, 0xc8302a, 0xf0e0a0], [0, 0x2a5ab8, 0xf2efe6], [0.7, 0x2e8a4a, 0xe8c040]].forEach(([x, shirt, sash]) => {
    g.add(mesh(new THREE.BoxGeometry(0.05, 0.05, 0.12), WOOD, { x, y: 2.05, z: 0.06 }));
    g.add(mesh(new THREE.BoxGeometry(0.44, 0.52, 0.03), shirt, { x, y: 1.74, z: 0.06 }));
    g.add(mesh(new THREE.BoxGeometry(0.7, 0.12, 0.03), shirt, { x, y: 1.93, z: 0.06 }));
    g.add(mesh(new THREE.BoxGeometry(0.08, 0.62, 0.035), sash, { x, y: 1.74, z: 0.065, rz: 0.7 }));
    // A colored rosette pinned to each winning rider's silk.
    g.add(mesh(new THREE.CircleGeometry(0.075, 10), sash, { x: x+0.12, y: 1.88, z: 0.09 }));
    g.add(mesh(new THREE.CircleGeometry(0.044, 8), BRASS, { x: x+0.12, y: 1.88, z: 0.097 }));
  });
  return g;
}
