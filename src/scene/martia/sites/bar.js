import * as THREE from 'three';
import { raiseRoom } from '../roomkit.js';
import { createSoup, joinSoups, writeBanner, writeYardWall, PALETTE } from '../faces.js';
import { LABELS, KNIGHTS } from '../../../martia/data/club.js';

// A SITE OF MARTIA — sites/bar.js: THE DENTED HELM. Owner: CLUB (with src/martia/club.js and its data).
// LAZY: reached only through the Martia chunk (city.js SITE_TABLE, id 'bar', ground plan.SITES.bar).
//
// The contract (DISTRICT-COMMON, RULINGS R19):
//   buildBar(kit, plan) → { furnish(), update(dt, playerPos), setNight(k) } and nothing else.
//   · `kit` is this site's own kit (citykit.js createKit); every write is made HERE, before buildBar returns: the
//     city copies the kit's stores once, as its handle is made. Every number is a MAP number (x east, z south),
//     read from plan.SITES.bar (its rect, its `room`, its `vault`, its door), never typed from a document.
//   · furnish() makes meshes only (each room's finish()); update() shows a room's furnishing while he is near
//     (room.near); setNight(k) sets each room's glow. NO people (the district makes them at the places below).
//
// WHAT STANDS HERE
//   THE BAR ROOM ('bar-room', plan.SITES.bar.room): the street door on the south face (plan's door) under a sign
//     board — a steel helm with a DENT in it, drawn as geometry — two banners on the front between the upper
//     windows (a chevron and a beast: never a cross), a long counter at the east end (the barkeep behind it), casks
//     and a rack of wine behind him, a hearth on the west wall, five tables (one long with benches), and at the
//     back (north wall) the STAIR-HEAD DOOR, shut and drawn: E there is the club's door (a fade, then a move).
//   THE CLUB ('club-vault', plan.SITES.bar.vault): a windowless barrel vault at y 0, walled off behind the bar room
//     with NO door at all — he is brought in and out by the district (ctx.fade + ctx.moveTo to the marks `down`
//     and `up`). A stair on its west wall climbs to a shut door (for looks); casks and wine racks against the
//     walls, a rack of blades and one of plate; lanterns; four tables (two long, with benches; two square).
//     THE DUELING FLOOR in its east half: a ring RING_R in radius marked in chalk on the flags, and over it the
//     zone 'club-ring' (kit.room with no ceilY, peace: false) — the one place in the club where the peace does
//     not hold.
//   THE YARD WALLS: the bar's lot is wider than the vault; three walls (west, north, east) close the strip round
//     the vault so no alley opens off the street into a dead end.
//
// WHAT THE DISTRICT READS (city.sites.bar, WORLD):
//   marks   street, barIn, bar (at the counter, facing it), stairHead (before the stair-head door, facing it),
//           up (where he stands as he comes up), down (the foot of the vault's stair, facing into the vault),
//           ringHim, ringFoe (the two start bars, facing each other), ringMid
//   places  barkeep (behind the counter), doorman, patronStand, patronSeats [2], drinkerSeats [3] (the night's
//           drinkers: two face to face at the long table, one at the far square table — chairs that keep their
//           'sit' spots, which the district switches off while a drinker sits there), knightSeats [2] (the two
//           knights who sit), knightPosts [3] (Corwin by the ring, Talbot and Ewart at the casks), show [2] (the
//           knights' show bout: 1.8 apart in the ring, facing each other), ring (the zone's rect)
//   spots   (district 'club') barkeep (buy), stairhead (door), patron0…2 (talk), bar-seat-* (sit), stairfoot
//           (door), challenge (duel, at Corwin), knight-edric / -piers / -roland / -osric (talk), table0…3 (talk),
//           club-seat-* (sit)
//   rooms   'bar-room', 'club-vault' (both peace), 'club-ring' (a zone inside the vault: peace false)
//
// raiseBar(kit, plan) → { built, rooms: { bar, vault }, layout } is the same build with its insides handed back,
// for the club's bench (the rooms' audit()).
// raiseBarSteps / buildBarSteps are the same two as generators that yield (a word: what was just made) between the
// pieces of the build, so the city can draw a frame between them (city.js SITE_TABLE `steps`, RULINGS R48: no
// slice of the city's build over 8 ms). Every write is the same, in the same order: only the pauses differ. The
// city calls buildBarSteps; the synchronous two run the generator to its end.

const PI = Math.PI;
const EAST = PI / 2; // a facing on the map: looking east (+x); forward is (sin f, cos f)
const WEST = -PI / 2;
const NORTH = PI;
const SOUTH = 0;
export const RING_R = 4.8; // the dueling floor's chalk ring (about ten across)
const RING_LINE = 0.14; // the chalk line's width
const RING_Y = 0.075; // over the floor he sees (0.05), in the room's own material (its polygonOffset 0, −2: units only, RULINGS R43 5-8)
const START = 2.4; // the start bars, either side of the ring's middle
const SHOW_HALF = 0.9; // the show bout's two knights, either side of the middle
const YARD_H = 3.1; // the yard walls' height
const faceTo = (fx, fz, tx, tz) => Math.atan2(tx - fx, tz - fz); // the map facing from one point toward another

export function buildBar(kit, plan) {
  return raiseBar(kit, plan).built;
}
export function* buildBarSteps(kit, plan) {
  return (yield* raiseBarSteps(kit, plan)).built;
}
export function raiseBar(kit, plan) {
  return drain(raiseBarSteps(kit, plan));
}
// a generator run to its end at once: what it returns
function drain(steps) {
  for (;;) {
    const { value, done } = steps.next();
    if (done) return value;
  }
}

export function* raiseBarSteps(kit, plan) {
  const site = plan.SITES.bar;
  const R = site.room; // the bar room's outer footprint
  const V = site.vault; // the club's
  const midZ = (R.z0 + R.z1) / 2; // the bar room's middle, north to south
  const vMidZ = (V.z0 + V.z1) / 2;
  const doorX = site.door.mx; // the street door's middle (on the room's south face)

  // ======================================================================================== THE BAR ROOM
  const bar = raiseRoom(kit, {
    id: 'bar-room',
    x0: R.x0,
    x1: R.x1,
    z0: R.z0,
    z1: R.z1,
    style: 'tavern',
    storeysAbove: 1,
    doors: [{ side: 's', at: doorX, width: 1.6 }],
    // the street's windows clear of the door and of the city's standing sign east of it; two on the west street
    windows: [
      { side: 's', at: R.x0 + 5.2 },
      { side: 's', at: R.x0 + 8.8 },
      { side: 's', at: R.x1 - 5.6 },
      { side: 's', at: R.x1 - 2.6 },
      { side: 'w', at: R.z0 + 2.8 },
      { side: 'w', at: R.z1 - 2.8 },
    ],
  });
  yield 'bar room';
  // solid things first (their stands are chosen clear of what stands already)
  const counter = bar.counter({ mx: R.x1 - 4.0, mz: midZ, len: 6, facingMap: WEST }); // its front faces the room
  yield 'counter';
  bar.hearth({ side: 'w', at: midZ, kind: 'fire' });
  yield 'hearth';
  bar.cask({ side: 'e', at: midZ - 2.6, n: 3, lying: true, tiers: 2 });
  bar.cask({ side: 'e', at: midZ + 2.6, n: 3, lying: true, tiers: 2 });
  yield 'casks';
  bar.rack({ side: 'e', at: midZ, with: 'wine', w: 1.4 });
  const stairHeadDoor = bar.door({ side: 'n', at: doorX - 1.6 }); // the stair-head door: shut, drawn (E is the district's)
  yield 'rack and door';
  // the tables: the lane from the street door to the stair-head door stays clear
  const T1 = bar.table({ mx: R.x0 + 4.8, mz: R.z1 - 3.2, seats: 4 });
  yield 'table';
  const T2 = bar.table({ mx: R.x0 + 4.8, mz: R.z0 + 3.1, seats: 4 });
  yield 'table';
  const T3 = bar.table({ mx: R.x0 + 8.6, mz: midZ, seats: 6, benches: true, facingMap: EAST }); // long, along z
  yield 'table';
  const T4 = bar.table({ mx: R.x0 + 16.6, mz: R.z1 - 3.2, seats: 4 });
  yield 'table';
  const T5 = bar.table({ mx: R.x0 + 16.6, mz: R.z0 + 3.2, seats: 4 });
  yield 'table';
  bar.lantern({ mx: R.x0 + 8.6, mz: midZ, hung: true });
  bar.lantern({ mx: R.x0 + 16.6, mz: midZ, hung: true });
  bar.lantern({ side: 'n', at: R.x0 + 4.8 });
  bar.lantern({ side: 'e', at: midZ - 4.6 });
  yield 'lanterns';
  // the patrons' two chairs: T1's east chair and T4's west chair (no 'sit' spot of his there)
  const patronSeats = [T1.seats[2], T4.seats[3]];
  // the night's drinkers (RULINGS R43, review 5-9): the long table's middle seat on each bench, face to face, and
  // T5's second chair (their 'sit' spots stay; the district switches them off while a drinker sits there)
  const drinkerSeats = [T3.seats[1], T3.seats[4], T5.seats[1]];

  // ======================================================================================== THE CLUB'S VAULT
  const vault = raiseRoom(kit, { id: 'club-vault', x0: V.x0, x1: V.x1, z0: V.z0, z1: V.z1, vault: true, doors: [], storeysAbove: 1 });
  yield 'vault';
  const stair = vault.stair({ side: 'w', at: vMidZ, steps: 10 }); // climbs west to a shut door: drawn, never walked
  yield 'stair';
  const ring = { mx: V.x1 - 5.8, mz: vMidZ, r: RING_R };
  // against the walls, between the vault's rib feet and clear of the ring's chalk
  vault.cask({ side: 'n', at: ring.mx - 3.89, n: 3, lying: true, tiers: 2 });
  vault.cask({ side: 'n', at: ring.mx + 3.99, n: 2, lying: true });
  vault.cask({ side: 's', at: ring.mx - 3.89, n: 3, lying: true });
  yield 'casks';
  vault.rack({ side: 'n', at: ring.mx - 6.51, with: 'wine', w: 1.8 });
  vault.rack({ side: 's', at: ring.mx - 6.51, with: 'wine', w: 1.8 });
  yield 'racks';
  vault.rack({ side: 'e', at: vMidZ - 3.4, with: 'blades', w: 1.4 });
  vault.rack({ side: 'e', at: vMidZ + 3.4, with: 'plate', w: 1.4 });
  yield 'racks';
  // the tables: two long with benches either side of the lane from the stair to the ring, two square by the stair
  const tx = V.x0 + 7.6;
  const V1 = vault.table({ mx: tx, mz: vMidZ - 2.9, seats: 6, benches: true });
  yield 'table';
  const V2 = vault.table({ mx: tx, mz: vMidZ + 2.9, seats: 6, benches: true });
  yield 'table';
  const V3 = vault.table({ mx: V.x0 + 2.8, mz: vMidZ + 3.3, seats: 4, things: false });
  const V4 = vault.table({ mx: V.x0 + 2.8, mz: vMidZ - 3.3, seats: 4, things: false });
  yield 'tables';
  vault.lantern({ mx: tx, mz: vMidZ, hung: true });
  vault.lantern({ mx: ring.mx, mz: ring.mz, hung: true });
  vault.lantern({ side: 'n', at: tx - 0.54 });
  vault.lantern({ side: 's', at: tx - 0.54 });
  vault.lantern({ side: 'e', at: vMidZ });
  yield 'lanterns';
  // the two knights who sit: V1's middle chairs, on its two benches (seats[1] south, seats[4] north)
  const knightSeats = [V1.seats[1], V1.seats[4]];
  // the dueling floor: chalk on the flags, folded into the vault's furnishing
  vault.put(ringMarks(), { mx: ring.mx, mz: ring.mz });
  // the zone over it: the one ground of the club where the peace does not hold
  const ringRect = { x0: ring.mx - RING_R, x1: ring.mx + RING_R, z0: ring.mz - RING_R, z1: ring.mz + RING_R };
  kit.room({ id: 'club-ring', ...ringRect, peace: false });
  yield 'ring';

  // ======================================================================================== THE YARD WALLS
  const site0 = { x0: site.x0, x1: site.x1, z0: site.z0 };
  const yards = [
    { x0: site0.x0, x1: site0.x0 + 0.5, z0: site0.z0, z1: R.z0 }, // west, along the street
    { x0: site0.x0 + 0.5, x1: site0.x1 - 0.5, z0: site0.z0, z1: site0.z0 + 0.5 }, // north
    { x0: site0.x1 - 0.5, x1: site0.x1, z0: site0.z0, z1: R.z0 }, // east
  ];
  const front = { head: createSoup(), tail: createSoup() };
  yards.forEach((w, i) => {
    kit.rect((w.x0 + w.x1) / 2, (w.z0 + w.z1) / 2, (w.x1 - w.x0) / 2, (w.z1 - w.z0) / 2);
    kit.sightBox({ ...w, top: YARD_H });
    writeYardWall(front, w, { height: YARD_H, seed: 0xba7 + i });
  });
  yield 'yard walls';

  // ======================================================================================== THE FRONT
  // two banners between the upper windows either side of the door (the room kit's spacing: n = ⌊(L − 1) / 3.3⌋)
  const L = R.x1 - R.x0;
  const bay = L / Math.max(1, Math.floor((L - 1) / 3.3));
  const upper = Array.from({ length: Math.round(L / bay) }, (_, i) => R.x0 + bay * (i + 0.5));
  const mids = upper.slice(1).map((u, i) => (u + upper[i]) / 2).sort((a, b) => Math.abs(a - doorX) - Math.abs(b - doorX));
  const [b1, b2] = mids.slice(0, 2).sort((a, b) => a - b);
  writeBanner(front, { mx: b1, mz: R.z1, y: 6.1, face: 's', w: 1.0, h: 2.2, device: 'chevron', field: PALETTE.fields[0], charge: PALETTE.charges[0] });
  writeBanner(front, { mx: b2, mz: R.z1, y: 6.1, face: 's', w: 1.0, h: 2.2, device: 'beast', field: PALETTE.fields[1], charge: PALETTE.charges[1] });
  yield 'banners';
  // the sign board over the street door: a steel helm with a dent in it
  writeHelmBoard(front.tail, doorX, R.z1);
  yield 'helm board';
  const frontMesh = new THREE.Mesh(joinSoups([front.head, front.tail]), new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true }));
  frontMesh.name = 'bar-front';
  frontMesh.castShadow = true;
  frontMesh.receiveShadow = true;
  kit.add(frontMesh);
  yield 'front';

  // ======================================================================================== MARKS
  const street = bar.doors[0];
  kit.mark('street', street.outside.mx, street.outside.mz, { facingMap: street.outside.facingMap });
  kit.mark('barIn', street.mx, street.mz - 1.6, { facingMap: NORTH });
  kit.mark('bar', counter.front.mx, counter.front.mz, { facingMap: counter.front.facingMap });
  kit.mark('stairHead', stairHeadDoor.mx, stairHeadDoor.mz, { facingMap: stairHeadDoor.facingMap });
  kit.mark('up', stairHeadDoor.mx, stairHeadDoor.mz + 0.9, { facingMap: SOUTH });
  kit.mark('down', stair.foot.mx, stair.foot.mz, { facingMap: stair.foot.facingMap });
  kit.mark('ringHim', ring.mx - START, ring.mz, { facingMap: EAST });
  kit.mark('ringFoe', ring.mx + START, ring.mz, { facingMap: WEST });
  kit.mark('ringMid', ring.mx, ring.mz, { facingMap: EAST });

  // ======================================================================================== PLACES
  const seatOf = (s) => ({ mx: s.mx, mz: s.mz, facingMap: s.facingMap });
  const doorman = { mx: stairHeadDoor.mx + 1.2, mz: stairHeadDoor.mz - 0.1, facingMap: SOUTH };
  const patronStand = { mx: counter.front.mx, mz: counter.front.mz - 2.3, facingMap: EAST };
  const corwin = { mx: ring.mx - 5.3, mz: ring.mz + 1.6 };
  const roland = { mx: ring.mx - 3.9, mz: ring.mz + 3.8 };
  const osric = { mx: ring.mx - 3.9, mz: ring.mz - 3.8 };
  const posts = [corwin, roland, osric].map((p) => ({ ...p, facingMap: faceTo(p.mx, p.mz, ring.mx, ring.mz) }));
  kit.place('barkeep', counter.behind);
  kit.place('doorman', doorman);
  kit.place('patronStand', patronStand);
  kit.place('patronSeats', patronSeats.map(seatOf));
  kit.place('drinkerSeats', drinkerSeats.map(seatOf));
  kit.place('knightSeats', knightSeats.map(seatOf));
  kit.place('knightPosts', posts);
  kit.place('show', [
    { mx: ring.mx - SHOW_HALF, mz: ring.mz, facingMap: EAST },
    { mx: ring.mx + SHOW_HALF, mz: ring.mz, facingMap: WEST },
  ]);
  kit.place('ring', ringRect);

  // ======================================================================================== SPOTS (district 'club')
  const D = 'club';
  kit.spot({ id: 'barkeep', kind: 'buy', district: D, mx: counter.front.mx, mz: counter.front.mz + 0.6, radius: 1.5, label: LABELS.barkeep });
  kit.spot({ id: 'stairhead', kind: 'door', district: D, mx: stairHeadDoor.mx, mz: stairHeadDoor.mz + 0.2, radius: 1.2, label: LABELS.stairDown });
  // the patrons: the two at tables (at their chairs' stand points) and the one at the counter
  patronSeats.forEach((s, i) => kit.spot({ id: `patron${i}`, kind: 'talk', district: D, mx: s.stand.mx, mz: s.stand.mz, radius: 1.0, label: LABELS.patron }));
  kit.spot({ id: 'patron2', kind: 'talk', district: D, mx: patronStand.mx - 0.6, mz: patronStand.mz, radius: 1.0, label: LABELS.patron });
  const sitSpots = (room, prefix, label, keep) => {
    let n = 0;
    for (const s of room.seats) {
      if (keep.includes(s)) continue;
      kit.spot({ id: `${prefix}-${n++}`, kind: 'sit', district: D, mx: s.stand.mx, mz: s.stand.mz, radius: 0.7, label, seat: seatOf(s) });
    }
  };
  sitSpots(bar, 'bar-seat', LABELS.sitBar, patronSeats);
  kit.spot({ id: 'stairfoot', kind: 'door', district: D, mx: stair.foot.mx, mz: stair.foot.mz, radius: 1.2, label: LABELS.stairUp });
  kit.spot({ id: 'challenge', kind: 'duel', district: D, mx: corwin.mx, mz: corwin.mz, radius: 1.5, label: LABELS.challenge });
  const knight = (key) => KNIGHTS.find((k) => k.key === key);
  knightSeats.forEach((s, i) => {
    const k = knight(i === 0 ? 'edric' : 'piers');
    kit.spot({ id: `knight-${k.key}`, kind: 'talk', district: D, mx: s.stand.mx, mz: s.stand.mz, radius: 1.0, label: k.label });
  });
  kit.spot({ id: 'knight-roland', kind: 'talk', district: D, mx: roland.mx, mz: roland.mz, radius: 1.2, label: knight('roland').label });
  kit.spot({ id: 'knight-osric', kind: 'talk', district: D, mx: osric.mx, mz: osric.mz, radius: 1.2, label: knight('osric').label });
  [V1, V2, V3, V4].forEach((t, i) => {
    const c = tableMiddle(t);
    kit.spot({ id: `table${i}`, kind: 'talk', district: D, mx: c.mx, mz: c.mz, radius: i < 2 ? 2.2 : 1.9, label: LABELS.table });
  });
  sitSpots(vault, 'club-seat', LABELS.sitClub, knightSeats);

  const built = {
    furnish() {
      bar.finish();
      vault.finish();
    },
    update(dt, playerPos) {
      bar.near(playerPos);
      vault.near(playerPos);
    },
    setNight(k) {
      bar.setGlow(k);
      vault.setGlow(k);
    },
  };
  const layout = { ring, ringRect, tables: { bar: [T1, T2, T3, T4, T5], vault: [V1, V2, V3, V4] }, counter, stair, stairHeadDoor, yards };
  return { built, rooms: { bar, vault }, layout };
}

// the middle of a table, from its seats (the room kit hands back where they are, not where the table is)
function tableMiddle(t) {
  const n = t.seats.length;
  return { mx: t.seats.reduce((a, s) => a + s.mx, 0) / n, mz: t.seats.reduce((a, s) => a + s.mz, 0) / n };
}

// The chalk of the dueling floor, round (0, 0) on the map: the ring and the two start bars across the line the
// two men face along (x). Up-facing faces (winding: +z, then +x), one mesh whose colors fold into the vault's.
function ringMarks() {
  const s = createSoup();
  const y = RING_Y;
  const N = 44;
  const ri = RING_R - RING_LINE / 2;
  const ro = RING_R + RING_LINE / 2;
  const P = (r, a) => [Math.cos(a) * r, y, Math.sin(a) * r];
  for (let i = 0; i < N; i++) {
    const a0 = (i / N) * 2 * PI;
    const a1 = ((i + 1) / N) * 2 * PI;
    s.quad(P(ri, a0), P(ri, a1), P(ro, a1), P(ro, a0), PALETTE.trim, 0.9);
  }
  for (const sx of [-1, 1]) {
    const x0 = sx * START - 0.06;
    const x1 = sx * START + 0.06;
    s.quad([x0, y, -0.45], [x0, y, 0.45], [x1, y, 0.45], [x1, y, -0.45], PALETTE.trim, 0.9);
  }
  const mesh = new THREE.Mesh(joinSoups([s]), new THREE.MeshLambertMaterial({ vertexColors: true }));
  mesh.name = 'club-ring-chalk';
  return mesh;
}

// The sign board over the street door, flat on the south face at z = faceZ, centred on x = cx: a timber board in a
// darker frame, on it a steel helm — its dome with a DENT knocked into the crown (the notch in its outline and a
// dark crease), a brass rim, a cheek guard with an eye slit and a nose guard. Winding: a south face runs +x, then up.
function writeHelmBoard(S, cx, faceZ) {
  const w = 1.7;
  const y0 = 2.56;
  const y1 = 3.26;
  const back = faceZ + 0.02;
  const z = faceZ + 0.12; // the board's face
  const q = (xa, xb, ya, yb, zz, hex, k = 1) => S.quad([xa, ya, zz], [xb, ya, zz], [xb, yb, zz], [xa, yb, zz], hex, k);
  const xa = cx - w / 2;
  const xb = cx + w / 2;
  // the board: its face, its top, its underside, its two ends
  q(xa, xb, y0, y1, z, PALETTE.timber, 1);
  S.quad([xa, y1, z], [xb, y1, z], [xb, y1, back], [xa, y1, back], PALETTE.timber, 1.1);
  S.quad([xa, y0, back], [xb, y0, back], [xb, y0, z], [xa, y0, z], PALETTE.timber, 0.7);
  S.quad([xa, y0, back], [xa, y0, z], [xa, y1, z], [xa, y1, back], PALETTE.timber, 0.85);
  S.quad([xb, y0, z], [xb, y0, back], [xb, y1, back], [xb, y1, z], PALETTE.timber, 0.85);
  // its frame
  const f = 0.06;
  const zf = z + 0.012;
  q(xa, xb, y1 - f, y1, zf, PALETTE.timberDark, 1);
  q(xa, xb, y0, y0 + f, zf, PALETTE.timberDark, 1);
  q(xa, xa + f, y0 + f, y1 - f, zf, PALETTE.timberDark, 1);
  q(xb - f, xb, y0 + f, y1 - f, zf, PALETTE.timberDark, 1);
  // the helm
  const zh = z + 0.02;
  const cy = 2.86; // the dome's foot
  const r = 0.27;
  const N = 12;
  const dentAt = 4; // the vertex knocked in: a little right of the crown
  const pts = [];
  for (let i = 0; i <= N; i++) {
    const a = (i / N) * PI;
    const rr = i === dentAt ? r * 0.62 : i === dentAt - 1 || i === dentAt + 1 ? r * 0.93 : r;
    pts.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]);
  }
  for (let i = 0; i < N; i++) S.tri([cx, cy, zh], [pts[i][0], pts[i][1], zh], [pts[i + 1][0], pts[i + 1][1], zh], PALETTE.steel, 1);
  // the crease of the dent, darker, from the notch down toward the dome's middle
  const [dx, dy] = pts[dentAt];
  const zc = zh + 0.006;
  S.tri([dx, dy, zc], [dx - 0.05, dy - 0.1, zc], [dx - 0.015, dy - 0.11, zc], PALETTE.iron, 1);
  S.tri([dx, dy, zc], [dx + 0.035, dy - 0.02, zc], [dx - 0.015, dy - 0.11, zc], PALETTE.iron, 0.8);
  // the brim (brass) and the cheek guard with its eye slit and nose guard
  q(cx - r - 0.02, cx + r + 0.02, cy - 0.025, cy + 0.025, zc, PALETTE.brass, 1);
  q(cx - r + 0.03, cx + r - 0.03, cy - 0.24, cy - 0.025, zh, PALETTE.steel, 0.86);
  q(cx - r + 0.07, cx + r - 0.07, cy - 0.1, cy - 0.07, zc, PALETTE.iron, 1);
  q(cx - 0.022, cx + 0.022, cy - 0.2, cy - 0.025, zc + 0.004, PALETTE.steel, 1.1);
  // two iron hooks it hangs from, up under the string course
  for (const sx of [-1, 1]) q(cx + sx * 0.6 - 0.02, cx + sx * 0.6 + 0.02, y1, y1 + 0.14, back + 0.03, PALETTE.iron, 1);
}
