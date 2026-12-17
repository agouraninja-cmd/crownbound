// THE PLAN OF MARTIA — the city's map as pure data, loadable in plain node (no scene, no DOM, no three).
// Owner: CITY · PLAN (built to docs/martia/briefs/city-shapes.md, which PLAN, FACES and ASSEMBLE agree on). It is NOT
// in the first load (RULINGS R43, group LOAD): it comes with the lazy city (src/martia/entry.js re-exports PLAN), and
// with the lazy city parts of the Map and of How to Play. Everything below is worked out once, as the module loads
// (about 13 ms). A first-load file that prints a site's name keeps its own copy, held to SITES by its bench (the Map's
// realm note: map-martia.node.mjs; How to Play's Roads paragraph: rules-city.node.mjs).
//
// Everything here is in MAP numbers: x east, z south (north is -z), about the Foregate's yard; realm.js's
// toWorld / toMap carry them into the world, turned by TURN. A rect is { x0, x1, z0, z1 } with x0 < x1 and
// z0 < z1 (z0 is its NORTH side). `face` is the side a lot's or terrace's doors are on, as the outward direction
// of that front: 'n' (-z), 's' (+z), 'e' (+x), 'w' (-x). Nothing else in the game reads the design's table: it
// reads SITES, and SITES carries the numbers the plan SETTLED on (each named place within 6 of the table).
//
//   CITY, NORTH_ROAD   martiaLand.js's own (frozen; re-exported as they are)
//   GATES       { south, north }: martiaLand's x / z / width kept, mx / mz / face added (plan.js's OWN object)
//   WALL        { thick, height, runs: [{ x0, x1, z0, z1, side }], towers: [{ mx, mz, r }] } — plan.js's OWN object:
//               martiaLand's two numbers read from it; runs are for DRAWING (they cover exactly wallRectsMap()'s six
//               collider rects, cut tower to tower); towers at the corners (r 3), flanking both gates (r 2.5) and
//               between (r 2.5: every 44.7 along the north and south walls, 57.2 down the west and east). A tower
//               stands across the wall's line and reaches 1.3 (a corner 1.8) inside its inner face.
//   SITES       the named places by id (the sixteen keys are never renamed — RULINGS R19). Three kinds:
//                 LOT   smithy, bar, r1…r4, racecourse, garden: a rect empty of lots, terraces, streets and lanes,
//                       with `face` and `door: { mx, mz }` on its street, and `apron` (the street before the door
//                       that no stall, lamp or sign stands in)
//                 OPEN  gateSquare, strip, clockSquare, artificersSquare, gearStreet, northAvenue: the rect IS that
//                       street or square; the three squares and northAvenue carry `keep: [rect…]` — the free ground
//                       no crowd lane touches, clear of both gates' 7-wide passages, holding no lamp and no sign
//                 GATE  southGate, northGate: the opening's rect in the wall
//               Every site also has `kind` ('lot' | 'open' | 'gate'), `district` and a plain `name`.
//   STREETS     [{ id, x0, x1, z0, z1, kind: 'strip'|'avenue'|'street'|'lane', ride, busy, district }]
//   SQUARES     [{ id, x0, x1, z0, z1, district, busy, ride }]
//   BLOCKS      [{ id, x0, x1, z0, z1, kind: 'houses'|'site'|'garden'|'course', district, seed, site? }]
//               blocks, streets and squares tile the ground inside the wall exactly
//   TERRACES    [{ id, block, x0, x1, z0, z1, face, eave, top, lots, arcade, district }]  one collider + one sight box
//   LOTS        [{ id, terrace, block, x0, x1, z0, z1, face, w, d, storeys, kind, seed, bareLeft, bareRight, district, sign? }]
//   LANES       [{ id, ax, az, bx, bz, half, busy, district, links: { a: [id…], b: [id…] } }]  one connected graph
//   DISTRICTS   [{ id, name, x0, x1, z0, z1, blocks: [id…] }]  the quarters (each block in exactly one)
//   LAMPS       [{ mx, mz }]
//   SIGNS       [{ id, mx, mz, face, text, pictogram? }]
//   STALLS      [{ id, mx, mz, face, kind: 'food'|'goods'|'artificer', w, d }]  w along its curb, d across
//   PLAN        all of the above in one object: what world.martia.plan is, and what a site's builder is handed
//   buildPlan() → a fresh PLAN, worked out again from nothing (the proof builds it twice and hashes both)
//   stallRect(stall) → its footprint { x0, x1, z0, z1 } on the map
//
// HOW IT IS MADE. The streets, squares and blocks are set by hand (below), so that they tile the ground inside the
// wall. Each housing block is cut by its OWN seeded stream (makeRng(block.seed), the seed a hash of its rect, so
// changing one block re-rolls no other): rows of lots wherever a side of it faces a street or square (the
// higher-ranked street's rows take the corners: the Strip, then the squares, the ride streets, the lanes, the
// ring), 9–12 deep, back to back or with a yard between; lots 6–9 wide, 2 or 3 storeys (about 55% / 45%); shops
// on the Strip, its back streets and round Gate and Clock Squares, workshops about the Artificers' Square, houses
// elsewhere. A lot's looks get their own seed (lot.seed). Lanes are walk lines down both sides of every street and
// round the squares' edges, carried across junctions to the far line of the street they meet (or to a square's
// ring), cut short of every keep, split where they cross and linked end to end. Stalls, signs and lamps are placed
// last, clear of the lanes' bands, the keeps and the doors; a lamp about every 16 along a street, turn about.
import { CITY, GATES as LAND_GATES, WALL as LAND_WALL, NORTH_ROAD, wallRectsMap } from '../martiaLand.js';
import { makeRng } from '../meshUtils.js';

export { CITY, NORTH_ROAD };

const r3 = (v) => Math.round(v * 1000) / 1000; // every published number is kept to a thousandth
const T2 = LAND_WALL.thick / 2;
const IN = { x0: r3(CITY.x0 + T2), x1: r3(CITY.x1 - T2), z0: r3(CITY.z0 + T2), z1: r3(CITY.z1 - T2) }; // the wall's inner faces: x ±138.8, z −308.8 … −25.2

const RING_O = 2.7; // a square's ring lane runs 2.7 in from its edge
const RING_HALF = 1.2;

// ---------------------------------------------------------------------------------------------------------------
// SITES — the named places, at the numbers the plan settled on (DESIGN §1's table, each edge within 6 of it)

const rect = (id, x0, x1, z0, z1, more = {}) => ({ id, x0, x1, z0, z1, ...more });
const gateRect = (id, g, more) => rect(id, g.x - g.width / 2, g.x + g.width / 2, g.z - LAND_WALL.thick / 2, g.z + LAND_WALL.thick / 2, { x: g.x, z: g.z, opening: g.width, ...more });
// the street before a LOT site's door: 6 along the front, 4 out into the street
function apron(face, mx, mz) {
  if (face === 'n') return { x0: mx - 3, x1: mx + 3, z0: mz - 4, z1: mz };
  if (face === 's') return { x0: mx - 3, x1: mx + 3, z0: mz, z1: mz + 4 };
  if (face === 'e') return { x0: mx, x1: mx + 4, z0: mz - 3, z1: mz + 3 };
  return { x0: mx - 4, x1: mx, z0: mz - 3, z1: mz + 3 };
}
const lotSite = (face, mx, mz, more) => ({ kind: 'lot', face, door: { mx, mz }, apron: apron(face, mx, mz), ...more });

function makeSites() {
  return {
    southGate: gateRect('southGate', LAND_GATES.south, { what: 'the east road comes in; two guards', kind: 'gate', name: 'The South Gate' }),
    gateSquare: rect('gateSquare', -16, 16, -48, IN.z1, {
      what: 'a trough, the city map board, a deed board (spot id `city-board`: the journal, on its Deeds page)', kind: 'open', name: 'Gate Square',
      // the trough and the boards, and the South Gate's two guards at its south edge, one either side of the gate's
      // line: two rects either side of the rider's 7-wide passage, clear of the gate's towers
      keep: [{ x0: -11.8, x1: -3.6, z0: -41, z1: -27 }, { x0: 3.6, x1: 11.8, z0: -41, z1: -27 }],
    }),
    strip: rect('strip', -11, 11, -152, -48, { carriageway: 12, walk: 5, what: 'the busiest street: stalls down both curbs, the crowd, the smithy, two restaurants', kind: 'open', name: 'The Strip' }),
    smithy: rect('smithy', 11, 29, -100, -82, lotSite('w', 11, -91, { side: 'east', what: 'open forge to the street; a small yard behind with the test post', name: 'The Smithy' })),
    clockSquare: rect('clockSquare', -29, 29, -206, -152, {
      what: 'the clock tower and a fountain', kind: 'open', name: 'Clock Square',
      keep: [{ x0: -17, x1: 17, z0: -196, z1: -162 }], // a ride of 10 or more all round it, the ring lane outside that
    }),
    northAvenue: rect('northAvenue', -8, 8, IN.z0, -206, {
      what: 'to the North Gate', kind: 'open', name: 'North Avenue',
      // the North Gate's two guards and their post (RULINGS R24, R26): 2 × 3 either side of the gate's line, inside
      // the wall, clear of the gate's towers; the avenue's lanes stop short of them
      keep: [{ x0: -5.6, x1: -3.6, z0: -307.35, z1: -304.35 }, { x0: 3.6, x1: 5.6, z0: -307.35, z1: -304.35 }],
    }),
    northGate: gateRect('northGate', LAND_GATES.north, { road: { ...NORTH_ROAD }, what: 'the road north to Highstrand; the signpost and the north-road spot just beyond', kind: 'gate', name: 'The North Gate' }),
    artificersSquare: rect('artificersSquare', -107, -49, -206, -152, {
      what: 'a stage and the judges’ bench at its north side, benches, stalls round the edge, workshops about it', kind: 'open', name: 'The Artificers’ Square',
      keep: [{ x0: -99.4, x1: -56.6, z0: -198.4, z1: -159.6 }], // inside the ring lane and the stalls round the edge
    }),
    gearStreet: rect('gearStreet', -49, -29, -184, -174, { what: 'joins Clock Square to the Artificers’ Square', kind: 'open', name: 'Gear Street' }),
    bar: rect('bar', 39, 65, -232, -206, lotSite('s', 52, -206, {
      name: 'The Dented Helm',
      room: { x0: 39, x1: 65, z0: -218, z1: -206 }, // the bar room, its door on the street off Clock Square's east side
      vault: { x0: 41, x1: 63, z0: -231, z1: -219 }, // the club: walled off behind it, no street door
    })),
    racecourse: rect('racecourse', 54.8, 130.8, -172, -36, lotSite('w', 54.8, -123, {
      name: 'The Racecourse',
      stand: { x0: 54.8, x1: 66.8, z0: -118, z1: -78 }, // the grandstand: 12 deep, 40 long, centred on z -98, south of the gate
      oval: { x: 98.8, z: -104, trackWidth: 10, straight: 60, bendR: 27, lap: 290 }, // the centre-line: two straights of 60 and two half-rounds of r 27 (64 × 124 outside)
    })),
    r1: rect('r1', -29, -11, -76, -58, lotSite('e', -11, -67, { name: 'The Merry Ladle', manner: 'lively', what: 'west side of the Strip' })),
    r2: rect('r2', 11, 29, -128, -112, lotSite('w', 11, -120, { name: 'Quick Plate', manner: 'brisk', what: 'east side of the Strip' })),
    r3: rect('r3', -29, -11, -152, -138, lotSite('n', -20, -152, { name: 'The Juggling Goose', manner: 'lively', what: 'on Clock Square’s south-west corner' })),
    r4: rect('r4', 39, 54.8, -118, -102, lotSite('n', 46.9, -118, { name: 'The Starting Post', manner: 'brisk', what: 'by the racecourse’s gate' })),
    garden: rect('garden', -130.8, -92, -300.8, -256, lotSite('s', -111.4, -256, { what: 'trees, benches', name: 'The Garden' })),
  };
}

// ---------------------------------------------------------------------------------------------------------------
// STREETS and SQUARES, set by hand. Opts: ride (a horse may be ridden in it: 10 wide or more), ring (the street round
// the inside of the wall), wallSide (which of its sides is the wall: that side's lane keeps 2 off the wall, clear of
// the towers), stop (a line end that is NOT carried into the street it meets: the ring's wall-side lane ends short of
// North Avenue, where the North Gate's post stands).

const STREET_LIST = [
  // the ring inside the wall (North Avenue cuts the north side in two; Gate Square the south side)
  ['ringNW', IN.x0, -8, IN.z0, -300.8, { ring: true, wallSide: 'n', stop: { b: 1 } }],
  ['ringNE', 8, IN.x1, IN.z0, -300.8, { ring: true, wallSide: 'n', stop: { a: 1 } }],
  ['ringW', IN.x0, -130.8, -300.8, -36, { ring: true, wallSide: 'w' }],
  ['ringE', 130.8, IN.x1, -300.8, -36, { ring: true, wallSide: 'e' }],
  ['ringSW', IN.x0, -16, -36, IN.z1, { ring: true, wallSide: 's', ride: true }],
  ['ringSE', 16, IN.x1, -36, IN.z1, { ring: true, wallSide: 's', ride: true }],
  // the great ways
  ['northAvenue', -8, 8, IN.z0, -206, { kind: 'avenue', ride: true, busy: 2 }],
  ['strip', -11, 11, -152, -48, { kind: 'strip', ride: true, busy: 4 }],
  ['gearStreet', -49, -29, -184, -174, { ride: true }],
  // the west
  ['northRow', -130.8, -8, -214, -206],
  ['gardenStreet', -130.8, -8, -256, -248],
  ['westLane1N', -92, -84, -300.8, -256],
  ['westLane1S', -92, -84, -248, -214],
  ['westLane2N', -54, -46, -300.8, -256],
  ['westLane2S', -54, -46, -248, -214],
  ['northLaneW1', -84, -54, -282.4, -274.4],
  ['northLaneW2', -46, -8, -282.4, -274.4],
  ['gearWest', -130.8, -107, -184, -174],
  ['westStreetN', -39, -29, -174, -98, { ride: true }],
  ['westStreetS', -39, -29, -90, -36, { ride: true }],
  ['crossStreet', -130.8, -11, -98, -90],
  ['artSouthN', -87.4, -79.4, -152, -98],
  ['artSouthS', -87.4, -79.4, -90, -36],
  ['swLane1W', -130.8, -87.4, -129, -121],
  ['swLane1E', -79.4, -39, -129, -121],
  ['swLane2W', -130.8, -87.4, -67, -59],
  ['swLane2E', -79.4, -39, -67, -59],
  // the east: the street off Clock Square's east side (barStreet), down eastStreet, along gateStreet to the racecourse's gate
  ['barStreet', 29, 130.8, -206, -196, { ride: true }],
  ['eastStreetN1', 29, 39, -300.8, -256, { ride: true }],
  ['eastStreetN2', 29, 39, -248, -206, { ride: true }],
  ['northStreetE', 8, 130.8, -256, -248],
  ['eastStreet', 29, 39, -196, -36, { ride: true }],
  ['northLaneE1', 39, 79.4, -282.4, -274.4],
  ['northLaneE2', 87.4, 130.8, -282.4, -274.4],
  ['eastLaneN', 79.4, 87.4, -300.8, -256],
  ['eastLaneM', 79.4, 87.4, -248, -206],
  ['eastLaneS', 79.4, 87.4, -196, -172],
  ['gateStreet', 39, 54.8, -128, -118, { ride: true }],
  ['smithLaneW', 11, 29, -82, -74],
  ['smithLaneE', 39, 54.8, -82, -74],
];
const SQUARE_LIST = [
  ['gateSquare', -16, 16, -48, IN.z1, { ride: true, noSouthRing: true }],
  ['clockSquare', -29, 29, -206, -152, { ride: true }],
  ['artificersSquare', -107, -49, -206, -152, { ride: false }],
];

// the blocks between them: [x0, x1, z0, z1, site?] (a site's block is its site's rect)
const BLOCK_LIST = [
  // north-west
  [-130.8, -92, -300.8, -256, 'garden'], [-84, -54, -300.8, -282.4], [-84, -54, -274.4, -256], [-46, -8, -300.8, -282.4], [-46, -8, -274.4, -256],
  [-130.8, -92, -248, -214], [-84, -54, -248, -214], [-46, -8, -248, -214],
  // about the Artificers' Square
  [-130.8, -107, -206, -184], [-130.8, -107, -174, -152], [-49, -29, -206, -184], [-49, -39, -174, -152],
  // the south-west
  [-130.8, -87.4, -152, -129], [-79.4, -39, -152, -129], [-130.8, -87.4, -121, -98], [-79.4, -39, -121, -98],
  [-130.8, -87.4, -90, -67], [-79.4, -39, -90, -67], [-130.8, -87.4, -59, -36], [-79.4, -39, -59, -36],
  // west of the Strip
  [-29, -11, -152, -138, 'r3'], [-29, -11, -138, -98], [-29, -11, -90, -76], [-29, -11, -76, -58, 'r1'], [-29, -11, -58, -48], [-29, -16, -48, -36],
  // east of the Strip
  [11, 29, -152, -128], [11, 29, -128, -112, 'r2'], [11, 29, -112, -100], [11, 29, -100, -82, 'smithy'], [11, 29, -74, -48], [16, 29, -48, -36],
  // the north-east
  [8, 29, -300.8, -256], [39, 79.4, -300.8, -282.4], [39, 79.4, -274.4, -256], [87.4, 130.8, -300.8, -282.4], [87.4, 130.8, -274.4, -256],
  [8, 29, -248, -206], [39, 65, -248, -232], [39, 65, -232, -206, 'bar'], [65, 79.4, -248, -206], [87.4, 130.8, -248, -206],
  [39, 79.4, -196, -172], [87.4, 130.8, -196, -172],
  // by the racecourse
  [39, 54.8, -172, -128], [39, 54.8, -118, -102, 'r4'], [39, 54.8, -102, -82], [39, 54.8, -74, -36],
  [54.8, 130.8, -172, -36, 'racecourse'],
];

// ---------------------------------------------------------------------------------------------------------------
// the quarters: each block, street and square is in the one its middle falls in

const QUARTERS = [
  ['gate', 'The Gate Quarter'], ['strip', 'The Strip Quarter'], ['clock', 'The Clock Quarter'], ['knights', 'The Knights’ Quarter'],
  ['artificers', 'The Artificers’ Quarter'], ['course', 'The Racecourse Quarter'], ['north', 'The North Quarter'], ['west', 'The West Quarter'], ['east', 'The East Quarter'],
];
function quarterOf(cx, cz) {
  if (cx > 31) return cz < -172 ? (cx < 83.4 ? 'knights' : 'east') : 'course';
  if (cz < -210) return 'north';
  if (cx >= -31) return cz < -138 ? 'clock' : cz < -58 ? 'strip' : 'gate';
  return cz < -152 ? 'artificers' : 'west';
}
const quarterOfRect = (r) => quarterOf((r.x0 + r.x1) / 2, (r.z0 + r.z1) / 2);

// ---------------------------------------------------------------------------------------------------------------
// small helpers

// FNV-1a over a string: a stable 32-bit seed (a block's from its rect, a lot's from its block's and its place)
function hash32(s) {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}
const inside = (r, x, z) => x > r.x0 && x < r.x1 && z > r.z0 && z < r.z1;
const overlaps = (a, b) => a.x0 < b.x1 && b.x0 < a.x1 && a.z0 < b.z1 && b.z0 < a.z1;
const grow = (r, m) => ({ x0: r.x0 - m, x1: r.x1 + m, z0: r.z0 - m, z1: r.z1 + m });
const isVertical = (r) => r.z1 - r.z0 > r.x1 - r.x0; // a street runs north–south

// how far a point is from a rect (0 inside)
function distToRect(r, x, z) {
  const dx = Math.max(r.x0 - x, 0, x - r.x1);
  const dz = Math.max(r.z0 - z, 0, z - r.z1);
  return Math.hypot(dx, dz);
}
// how far apart two rects are (0 if they touch or overlap)
function rectGap(a, b) {
  const dx = Math.max(a.x0 - b.x1, 0, b.x0 - a.x1);
  const dz = Math.max(a.z0 - b.z1, 0, b.z0 - a.z1);
  return Math.hypot(dx, dz);
}

// ---------------------------------------------------------------------------------------------------------------
// the walk lines of a street or square, before they are carried across junctions

const PRIO_RING = 1;
function prioOf(w) {
  if (w.ring) return PRIO_RING;
  if (w.id === 'strip') return 5;
  if (w.square) return 4;
  return w.ride ? 3 : 2;
}

// each line: { axis: 'z' (runs north–south, x = c) | 'x' (runs east–west, z = c), c, s0, s1, half, host, square?, stop? }
function streetLines(s) {
  const v = isVertical(s);
  const lo = v ? s.x0 : s.z0;
  const hi = v ? s.x1 : s.z1;
  const width = hi - lo;
  const along0 = v ? s.z0 : s.x0;
  const along1 = v ? s.z1 : s.x1;
  let cs;
  if (s.id === 'strip') cs = [[-8.5, 1.4], [-1.7, 1.2], [1.7, 1.2], [8.5, 1.4]]; // the arcaded walks and the carriageway's two
  else if (s.id === 'northAvenue') cs = [[-5.2, 1.0], [5.2, 1.0]];
  else {
    const o = width >= 10 ? 2.7 : 2.5;
    const h = width >= 10 ? 1.1 : 0.9;
    let a = [lo + o, h];
    let b = [hi - o, h];
    // the wall's side: 2 clear of the wall's face, where its towers stand 1.3 into the street
    const ow = width >= 10 ? 3.1 : 2.8;
    const hw = width >= 10 ? 1.1 : 0.8;
    if (s.wallSide === 'n' || s.wallSide === 'w') a = [lo + ow, hw];
    if (s.wallSide === 's' || s.wallSide === 'e') b = [hi - ow, hw];
    cs = [a, b];
    cs.wallIndex = s.wallSide === 'n' || s.wallSide === 'w' ? 0 : s.wallSide ? 1 : -1;
  }
  return cs.map(([c, half], i) => ({
    axis: v ? 'z' : 'x', c: r3(c), s0: along0, s1: along1, half, host: s,
    stop: s.stop && i === cs.wallIndex ? s.stop : null, // only the wall-side line stops short
  }));
}

function squareLines(q) {
  const x0 = r3(q.x0 + RING_O), x1 = r3(q.x1 - RING_O), z0 = r3(q.z0 + RING_O), z1 = r3(q.z1 - RING_O);
  const out = [
    { axis: 'x', c: z0, s0: x0, s1: x1, half: RING_HALF, host: q, square: true }, // north side
    { axis: 'z', c: x0, s0: z0, s1: z1, half: RING_HALF, host: q, square: true }, // west side
    { axis: 'z', c: x1, s0: z0, s1: z1, half: RING_HALF, host: q, square: true }, // east side
  ];
  if (q.noSouthRing) {
    // Gate Square: no ring lane along the wall (the gate's passage and its guards); the sides run down to the wall
    const end = r3(q.z1 - (RING_HALF + 0.65));
    out[1].s1 = end;
    out[2].s1 = end;
  } else out.push({ axis: 'x', c: z1, s0: x0, s1: x1, half: RING_HALF, host: q, square: true });
  return out;
}

// ---------------------------------------------------------------------------------------------------------------
// THE BUILD

export function buildPlan() {
  const SITES = makeSites();

  // streets and squares
  const STREETS = STREET_LIST.map(([id, x0, x1, z0, z1, o = {}]) => {
    const w = Math.min(x1 - x0, z1 - z0);
    const kind = o.kind ?? (w >= 10 ? 'street' : 'lane');
    return { id, x0, x1, z0, z1, kind, ride: !!o.ride, busy: o.busy ?? 1, district: quarterOf((x0 + x1) / 2, (z0 + z1) / 2) };
  });
  const SQUARES = SQUARE_LIST.map(([id, x0, x1, z0, z1, o]) => ({ id, x0, x1, z0, z1, district: quarterOf((x0 + x1) / 2, (z0 + z1) / 2), busy: 2, ride: !!o.ride }));
  // what the plan's own work reads of them (kept off the published objects)
  const info = new Map();
  STREET_LIST.forEach(([, , , , , o = {}], i) => info.set(STREETS[i], { ...STREETS[i], ring: !!o.ring, wallSide: o.wallSide, stop: o.stop, square: false }));
  SQUARE_LIST.forEach(([, , , , , o], i) => info.set(SQUARES[i], { ...SQUARES[i], square: true, noSouthRing: !!o.noSouthRing }));
  const walk = [...STREETS, ...SQUARES];
  const walkAt = (x, z, except) => walk.find((w) => w !== except && inside(w, x, z)) ?? null;

  // blocks
  const lotSites = Object.values(SITES).filter((s) => s.kind === 'lot');
  const BLOCKS = BLOCK_LIST.map(([x0, x1, z0, z1, site], i) => {
    const kind = site === 'racecourse' ? 'course' : site === 'garden' ? 'garden' : site ? 'site' : 'houses';
    const b = { id: `b${String(i).padStart(2, '0')}`, x0, x1, z0, z1, kind, district: quarterOf((x0 + x1) / 2, (z0 + z1) / 2), seed: hash32(`martia-block:${x0}:${x1}:${z0}:${z1}`) };
    if (site) b.site = site;
    return b;
  });
  for (const s of Object.values(SITES)) s.district = quarterOfRect(s);

  // the cut: terraces and lots
  const TERRACES = [];
  const LOTS = [];
  for (const b of BLOCKS) if (b.kind === 'houses') cutBlock(b, { walk, walkAt, info, lotSites, TERRACES, LOTS });

  // the lanes
  const keeps = Object.values(SITES).flatMap((s) => s.keep ?? []);
  const LANES = makeLanes(walk, info, walkAt, keeps);

  // the wall and its gates
  const GATES = {
    south: { ...LAND_GATES.south, mx: LAND_GATES.south.x, mz: LAND_GATES.south.z, face: 's' },
    north: { ...LAND_GATES.north, mx: LAND_GATES.north.x, mz: LAND_GATES.north.z, face: 'n' },
  };
  const WALL = makeWall();

  // the street furniture
  const STALLS = makeStalls(SITES);
  const SIGNS = makeSigns();
  const LAMPS = makeLamps({ walk, info, walkAt, LANES, keeps, STALLS, SIGNS, LOTS, lotSites, WALL });

  // the quarters
  const DISTRICTS = QUARTERS.map(([id, name]) => {
    const mine = BLOCKS.filter((b) => b.district === id);
    const box = mine.length ? {
      x0: Math.min(...mine.map((b) => b.x0)), x1: Math.max(...mine.map((b) => b.x1)),
      z0: Math.min(...mine.map((b) => b.z0)), z1: Math.max(...mine.map((b) => b.z1)),
    } : { x0: 0, x1: 0, z0: 0, z1: 0 };
    return { id, name, ...box, blocks: mine.map((b) => b.id) };
  });

  return { CITY, GATES, WALL, NORTH_ROAD, SITES, STREETS, SQUARES, BLOCKS, TERRACES, LOTS, LANES, DISTRICTS, LAMPS, SIGNS, STALLS };
}

// ---------------------------------------------------------------------------------------------------------------
// THE CUT of one housing block, by its own stream

const SHOP_SIGNS = ['loaf', 'tankard', 'boot', 'needle', 'fish', 'pot', 'key', 'book'];
const WORK_SIGNS = ['cog', 'anvil', 'key'];
const SHOP_STREETS = new Set(['strip', 'gateSquare', 'clockSquare', 'westStreetN', 'westStreetS', 'eastStreet', 'smithLaneW', 'smithLaneE', 'gateStreet']);
const WORK_STREETS = new Set(['artificersSquare', 'gearStreet', 'gearWest', 'artSouthN']);

// what a lot is, by the street or square its front is on (and where on it)
function lotKind(w, cx) {
  if (!w) return 'house';
  if (SHOP_STREETS.has(w.id)) return 'shop';
  if (w.id === 'crossStreet') return cx > -79.4 ? 'shop' : 'house'; // the Strip's end of it
  if (w.id === 'barStreet') return cx < 80 ? 'shop' : 'house';
  if (WORK_STREETS.has(w.id)) return 'workshop';
  if (w.id === 'northRow') return cx > -107 && cx < -49 ? 'workshop' : 'house'; // across from the Artificers' Square
  return 'house';
}

const eaveOf = (storeys) => 3.4 + 3.0 * (storeys - 1);

// the streets and squares along one side of a rect: [{ w, a, z }] in order (the stretches of the side each one lies along)
function sideSpans(r, side, walk) {
  const horiz = side === 'n' || side === 's';
  const line = side === 'n' ? r.z0 : side === 's' ? r.z1 : side === 'w' ? r.x0 : r.x1;
  const lo = horiz ? r.x0 : r.z0;
  const hi = horiz ? r.x1 : r.z1;
  const spans = [];
  for (const w of walk) {
    const edge = side === 'n' ? w.z1 : side === 's' ? w.z0 : side === 'w' ? w.x1 : w.x0;
    if (Math.abs(edge - line) > 1e-6) continue;
    const a = Math.max(lo, horiz ? w.x0 : w.z0);
    const z = Math.min(hi, horiz ? w.x1 : w.z1);
    if (z > a) spans.push({ w, a, z });
  }
  return spans.sort((p, q) => p.a - q.a);
}
// those stretches run together: [[a, z]…]
function coverOf(spans) {
  const out = [];
  for (const s of spans) {
    const last = out[out.length - 1];
    if (last && s.a <= last[1] + 1e-6) last[1] = Math.max(last[1], s.z);
    else out.push([s.a, s.z]);
  }
  return out;
}
// the parts of [a, z] inside the cover / outside the cuts
const clipTo = (a, z, cover) => cover.map(([p, q]) => [Math.max(a, p), Math.min(z, q)]).filter(([p, q]) => q - p > 1e-9);

function cutBlock(b, { walk, walkAt, info, lotSites, TERRACES, LOTS }) {
  const rng = makeRng(b.seed);
  // which sides face a street or square (all along, or along a stretch at least a lot wide), and what it ranks
  // (the longest street or square on that side): a row stands only where its front is on one
  const fronts = {};
  for (const side of ['n', 's', 'w', 'e']) {
    const spans = sideSpans(b, side, walk);
    const cover = coverOf(spans).filter(([a, z]) => z - a >= 6);
    if (!cover.length) continue;
    const w = spans.reduce((best, s) => (s.z - s.a > best.z - best.a ? s : best)).w;
    fronts[side] = { prio: prioOf(info.get(w)), cover };
  }
  // the four rows' depths are drawn first, always in the same order, whatever the cut then uses
  const depth = {};
  for (const side of ['n', 's', 'w', 'e']) depth[side] = Math.round((9 + 3 * rng()) * 10) / 10;

  const pair = (T, p, q) => {
    const fp = fronts[p], fq = fronts[q];
    if (fp && fq) {
      if (depth[p] + depth[q] <= T) return [depth[p], depth[q]];
      if (T / 2 >= 9) return [T / 2, T / 2];
      if (T < 9) return [0, 0];
      return fp.prio >= fq.prio ? [Math.min(depth[p], T), 0] : [0, Math.min(depth[q], T)];
    }
    if (fp && T >= 9) return [Math.min(depth[p], T), 0];
    if (fq && T >= 9) return [0, Math.min(depth[q], T)];
    return [0, 0];
  };
  const W = b.x1 - b.x0;
  const H = b.z1 - b.z0;
  // a row along a side, `d` deep, from a to z along it
  const rowOf = (side, d, a, z) => (side === 'n' ? { side, x0: a, x1: z, z0: b.z0, z1: r3(b.z0 + d) }
    : side === 's' ? { side, x0: a, x1: z, z0: r3(b.z1 - d), z1: b.z1 }
      : side === 'w' ? { side, x0: b.x0, x1: r3(b.x0 + d), z0: a, z1: z }
        : { side, x0: r3(b.x1 - d), x1: b.x1, z0: a, z1: z });
  const along = (r, side) => (side === 'n' || side === 's' ? [r.x0, r.x1] : [r.z0, r.z1]);
  const layout = (major) => {
    // the major pair's rows run the whole side (where it faces a street); the minor pair's between them
    const [p1, p2, m1, m2] = major === 'ns' ? ['n', 's', 'w', 'e'] : ['w', 'e', 'n', 's'];
    const [T, Tm] = major === 'ns' ? [H, W] : [W, H];
    const [lo, hi] = major === 'ns' ? [b.x0, b.x1] : [b.z0, b.z1]; // along the major sides
    const [mlo, mhi] = major === 'ns' ? [b.z0, b.z1] : [b.x0, b.x1]; // along the minor sides
    const rows = [];
    const [d1, d2] = pair(T, p1, p2);
    for (const [side, d] of [[p1, d1], [p2, d2]]) if (d) for (const [a, z] of clipTo(lo, hi, fronts[side].cover)) rows.push(rowOf(side, d, r3(a), r3(z)));
    const [e1, e2] = pair(Tm, m1, m2);
    for (const [side, e] of [[m1, e1], [m2, e2]]) {
      if (!e) continue;
      // across the minor row: its depth from its own side; it stops short of a major row only where one stands over it
      const [c0, c1] = side === m1 ? [lo, lo + e] : [hi - e, hi];
      const over = (ps) => rows.some((r) => r.side === ps && along(r, ps)[0] < c1 - 1e-9 && along(r, ps)[1] > c0 + 1e-9);
      const a = over(p1) ? r3(mlo + d1) : mlo;
      const z = over(p2) ? r3(mhi - d2) : mhi;
      if (z - a > 0) for (const [p, q] of clipTo(a, z, fronts[side].cover)) rows.push(rowOf(side, e, r3(p), r3(q)));
    }
    // no terrace within 1.5 of a LOT site: cut each row short of them
    const pieces = [];
    for (const row of rows) {
      const horiz = row.side === 'n' || row.side === 's';
      let spans = [along(row, row.side)];
      for (const s of lotSites) {
        const g = grow(s, 1.5);
        if (!overlaps(g, row)) continue;
        const [c0, c1] = horiz ? [g.x0, g.x1] : [g.z0, g.z1];
        spans = spans.flatMap(([a, z]) => [[a, Math.min(z, c0)], [Math.max(a, c1), z]].filter(([p, q]) => q - p > 1e-9));
      }
      for (const [a, z] of spans) {
        if (z - a < 6) continue;
        pieces.push(horiz ? { ...row, x0: r3(a), x1: r3(z) } : { ...row, z0: r3(a), z1: r3(z) });
      }
    }
    const score = pieces.reduce((t, p) => t + ((p.side === 'n' || p.side === 's') ? p.x1 - p.x0 : p.z1 - p.z0) * fronts[p.side].prio, 0);
    return { pieces, score };
  };
  const A = layout('ns');
  const B = layout('ew');
  const chosen = B.score > A.score ? B : A;
  const order = { n: 0, s: 1, w: 2, e: 3 };
  chosen.pieces.sort((p, q) => order[p.side] - order[q.side] || p.x0 - q.x0 || p.z0 - q.z0);

  chosen.pieces.forEach((row, k) => {
    const horiz = row.side === 'n' || row.side === 's';
    const lo = horiz ? row.x0 : row.z0;
    const hi = horiz ? row.x1 : row.z1;
    const L = hi - lo;
    // the street or square at the row's front, in its middle
    const fm = (lo + hi) / 2;
    const street = row.side === 'n' ? walkAt(fm, row.z0 - 0.05) : row.side === 's' ? walkAt(fm, row.z1 + 0.05) : row.side === 'w' ? walkAt(row.x0 - 0.05, fm) : walkAt(row.x1 + 0.05, fm);
    const onStrip = street.id === 'strip';
    // lots 6–9 wide: narrower where shops crowd (the Strip, the squares)
    const target = onStrip ? 6.2 : SHOP_STREETS.has(street.id) ? 6.2 : 6.4;
    const nMin = Math.ceil(L / 9 - 1e-9);
    const nMax = Math.floor(L / 6 + 1e-9);
    let edges;
    if (nMin > nMax) edges = [lo, lo + 9]; // 9 … 12 long: one lot of 9, the rest left as a gap at the row's far end
    else {
      const n = Math.min(nMax, Math.max(nMin, Math.round(L / target)));
      const widths = new Array(n).fill(L / n);
      for (let i = 0; i < n - 1; i++) {
        let d = (rng() * 2 - 1) * 1.0; // pass a little width from one lot to the next, keeping both 6 … 9
        d = Math.max(d, 6 - widths[i], widths[i + 1] - 9);
        d = Math.min(d, 9 - widths[i], widths[i + 1] - 6);
        widths[i] += d;
        widths[i + 1] -= d;
      }
      edges = [lo];
      for (let i = 0; i < n; i++) edges.push(i === n - 1 ? hi : r3(edges[i] + widths[i]));
    }
    const depthOf = horiz ? row.z1 - row.z0 : row.x1 - row.x0;
    const tid = `${b.id}${row.side}${k}`;
    const lots = [];
    for (let i = 0; i < edges.length - 1; i++) {
      const a = r3(edges[i]), z = r3(edges[i + 1]);
      const storeys = rng() < 0.45 ? 3 : 2;
      const r = horiz ? { x0: a, x1: z, z0: row.z0, z1: row.z1 } : { x0: row.x0, x1: row.x1, z0: a, z1: z };
      const cx = (r.x0 + r.x1) / 2, cz = (r.z0 + r.z1) / 2;
      const fx = row.side === 'w' ? r.x0 - 0.05 : row.side === 'e' ? r.x1 + 0.05 : cx;
      const fz = row.side === 'n' ? r.z0 - 0.05 : row.side === 's' ? r.z1 + 0.05 : cz;
      const kind = lotKind(walkAt(fx, fz), cx);
      const seed = hash32(`${b.seed}:${k}:${i}`);
      const lot = { id: `${tid}.${i}`, terrace: tid, block: b.id, ...r, face: row.side, w: r3(z - a), d: r3(depthOf), storeys, kind, seed, bareLeft: false, bareRight: false, district: b.district };
      if (kind !== 'house') {
        const list = kind === 'shop' ? SHOP_SIGNS : WORK_SIGNS;
        lot.sign = list[Math.floor(makeRng(seed ^ 0x51a7e)() * list.length)];
      }
      lots.push(lot);
    }
    // a side wall shows at the terrace's ends and wherever the neighbor on that side is lower
    lots.forEach((lot, i) => {
      const low = lots[i - 1], high = lots[i + 1];
      const bareLow = !low || low.storeys < lot.storeys;
      const bareHigh = !high || high.storeys < lot.storeys;
      // LEFT and RIGHT as a man in the street, facing the lot's front, sees them
      if (lot.face === 'n' || lot.face === 'e') { lot.bareRight = bareLow; lot.bareLeft = bareHigh; } else { lot.bareRight = bareHigh; lot.bareLeft = bareLow; }
    });
    const minS = Math.min(...lots.map((l) => l.storeys));
    const maxS = Math.max(...lots.map((l) => l.storeys));
    const t = {
      id: tid, block: b.id,
      x0: Math.min(...lots.map((l) => l.x0)), x1: Math.max(...lots.map((l) => l.x1)),
      z0: Math.min(...lots.map((l) => l.z0)), z1: Math.max(...lots.map((l) => l.z1)),
      face: row.side, eave: r3(eaveOf(minS)), top: r3(eaveOf(maxS) + 4.6), lots: lots.map((l) => l.id), arcade: onStrip, district: b.district,
    };
    TERRACES.push(t);
    LOTS.push(...lots);
  });
}

// ---------------------------------------------------------------------------------------------------------------
// THE LANES

function makeLanes(walk, info, walkAt, keeps) {
  const linesOf = new Map();
  const lines = [];
  for (const w of walk) {
    const inf = info.get(w);
    const ls = inf.square ? squareLines(inf) : streetLines(inf);
    for (const l of ls) l.hostObj = w;
    linesOf.set(w, ls);
    lines.push(...ls);
  }
  // carry each end across what it meets: into a square to its ring; across a street to its far line; short of a
  // dead end by the band's half and 0.65 (clear of what stands beyond)
  const reach = (L, end) => {
    const R = L.hostObj;
    const v = L.axis === 'z';
    const edge = end === 'a' ? (v ? R.z0 : R.x0) : (v ? R.z1 : R.x1);
    const dir = end === 'a' ? -1 : 1;
    const own = end === 'a' ? L.s0 : L.s1;
    const px = v ? L.c : edge + dir * 0.01;
    const pz = v ? edge + dir * 0.01 : L.c;
    const W = walkAt(px, pz, R);
    if (!W) return L.square ? own : r3(edge - dir * (L.half + 0.65));
    if (L.stop?.[end] != null) return r3(edge - dir * L.stop[end]);
    const wi = info.get(W);
    if (wi.square) return r3(dir < 0 ? (v ? W.z1 : W.x1) - RING_O : (v ? W.z0 : W.x0) + RING_O);
    if (isVertical(W) === v) return L.square ? own : edge; // running on into a street that runs the same way: they touch
    const cs = linesOf.get(W).map((l) => l.c);
    return dir < 0 ? Math.min(...cs) : Math.max(...cs);
  };
  let segs = lines.map((L) => ({ axis: L.axis, c: L.c, s0: reach(L, 'a'), s1: reach(L, 'b'), half: L.half }));

  // never into a keep: cut each line short of every keep rect it would touch (by its half and 0.05)
  segs = segs.flatMap((s) => {
    let spans = [[s.s0, s.s1]];
    for (const k of keeps) {
      const [kc0, kc1, ka0, ka1] = s.axis === 'z' ? [k.x0, k.x1, k.z0, k.z1] : [k.z0, k.z1, k.x0, k.x1];
      if (!(s.c - s.half < kc1 && s.c + s.half > kc0)) continue;
      const cut0 = r3(ka0 - s.half - 0.05), cut1 = r3(ka1 + s.half + 0.05);
      spans = spans.flatMap(([a, z]) => [[a, Math.min(z, cut0)], [Math.max(a, cut1), z]].filter(([p, q]) => q - p > 0.5));
    }
    return spans.map(([a, z]) => ({ ...s, s0: a, s1: z }));
  });

  // one line where two run on the same line and meet or overlap
  const byLine = new Map();
  for (const s of segs) {
    const key = `${s.axis}:${s.c}`;
    if (!byLine.has(key)) byLine.set(key, []);
    byLine.get(key).push(s);
  }
  const merged = [];
  for (const group of byLine.values()) {
    group.sort((p, q) => p.s0 - q.s0 || p.s1 - q.s1);
    let cur = null;
    for (const s of group) {
      if (cur && (s.s0 < cur.s1 - 1e-6 || (Math.abs(s.s0 - cur.s1) < 1e-6 && s.half === cur.half))) {
        cur.s1 = Math.max(cur.s1, s.s1);
        cur.half = Math.max(cur.half, s.half);
      } else {
        if (cur) merged.push(cur);
        cur = { ...s };
      }
    }
    if (cur) merged.push(cur);
  }

  // split where lines cross or meet
  const pieces = [];
  for (const s of merged) {
    const cuts = new Set([s.s0, s.s1]);
    for (const o of merged) {
      if (o === s) continue;
      if (o.axis === s.axis) {
        if (o.c === s.c) { if (o.s0 > s.s0 && o.s0 < s.s1) cuts.add(o.s0); if (o.s1 > s.s0 && o.s1 < s.s1) cuts.add(o.s1); }
        continue;
      }
      if (o.c >= s.s0 - 1e-6 && o.c <= s.s1 + 1e-6 && s.c >= o.s0 - 1e-6 && s.c <= o.s1 + 1e-6) cuts.add(Math.min(s.s1, Math.max(s.s0, o.c)));
    }
    const at = [...cuts].sort((p, q) => p - q);
    for (let i = 0; i < at.length - 1; i++) if (at[i + 1] - at[i] > 1e-6) pieces.push({ axis: s.axis, c: s.c, s0: at[i], s1: at[i + 1], half: s.half });
  }

  // prune the short dead stubs left where a line ran past its last crossing
  const keyOf = (x, z) => `${Math.round(x * 1000)},${Math.round(z * 1000)}`;
  const ends = (p) => (p.axis === 'z' ? [[p.c, p.s0], [p.c, p.s1]] : [[p.s0, p.c], [p.s1, p.c]]);
  let live = pieces;
  for (;;) {
    const deg = new Map();
    for (const p of live) for (const [x, z] of ends(p)) deg.set(keyOf(x, z), (deg.get(keyOf(x, z)) ?? 0) + 1);
    const next = live.filter((p) => !(p.s1 - p.s0 < 4 && ends(p).some(([x, z]) => deg.get(keyOf(x, z)) === 1)));
    if (next.length === live.length) break;
    live = next;
  }

  // publish: sorted, named, busy and quarter by where its middle lies, linked end to end
  live.sort((p, q) => (p.axis < q.axis ? -1 : p.axis > q.axis ? 1 : 0) || p.c - q.c || p.s0 - q.s0);
  const lanes = live.map((p, i) => {
    const [[ax, az], [bx, bz]] = ends(p);
    const mx = (ax + bx) / 2, mz = (az + bz) / 2;
    const host = walkAt(mx, mz) ?? walk.find((w) => mx >= w.x0 && mx <= w.x1 && mz >= w.z0 && mz <= w.z1);
    return { id: `ln${i}`, ax: r3(ax), az: r3(az), bx: r3(bx), bz: r3(bz), half: p.half, busy: host?.busy ?? 1, district: host?.district ?? quarterOf(mx, mz), links: { a: [], b: [] } };
  });
  const at = new Map();
  for (const l of lanes) for (const [end, x, z] of [['a', l.ax, l.az], ['b', l.bx, l.bz]]) {
    const k = keyOf(x, z);
    if (!at.has(k)) at.set(k, []);
    at.get(k).push([l, end]);
  }
  for (const list of at.values()) for (const [l, end] of list) l.links[end] = list.filter(([o]) => o !== l).map(([o]) => o.id);
  return lanes;
}

// ---------------------------------------------------------------------------------------------------------------
// THE WALL: drawing runs over wallRectsMap()'s six rects, cut at the towers; towers at the corners, by the gates and between

function makeWall() {
  const towers = [];
  const xs = [-95.333, -50.667, 50.667, 95.333]; // between each corner and its gate's tower, about every 45
  const zs = [-81.2, -138.4, -195.6, -252.8]; // down the west and east walls, every 57.2
  for (const z of [CITY.z1, CITY.z0]) {
    towers.push({ mx: CITY.x0, mz: z, r: 3 }, { mx: CITY.x1, mz: z, r: 3 }); // the corners
    towers.push({ mx: -6, mz: z, r: 2.5 }, { mx: 6, mz: z, r: 2.5 }); // flanking the gate: 3.5 + 2.5 off its line
    for (const x of xs) towers.push({ mx: x, mz: z, r: 2.5 });
  }
  for (const x of [CITY.x0, CITY.x1]) for (const z of zs) towers.push({ mx: x, mz: z, r: 2.5 });
  const runs = [];
  const sides = ['s', 's', 'n', 'n', 'w', 'e'];
  wallRectsMap().forEach((rc, i) => {
    const r = { x0: r3(rc.x - rc.halfX), x1: r3(rc.x + rc.halfX), z0: r3(rc.z - rc.halfZ), z1: r3(rc.z + rc.halfZ) };
    const v = sides[i] === 'w' || sides[i] === 'e';
    const lo = v ? r.z0 : r.x0, hi = v ? r.z1 : r.x1;
    const cuts = towers.filter((t) => (v ? Math.abs(t.mx - (r.x0 + r.x1) / 2) < 0.01 : Math.abs(t.mz - (r.z0 + r.z1) / 2) < 0.01))
      .map((t) => (v ? t.mz : t.mx)).filter((p) => p > lo + 3 && p < hi - 3).sort((p, q) => p - q);
    const at = [lo, ...cuts, hi];
    for (let k = 0; k < at.length - 1; k++) runs.push(v ? { x0: r.x0, x1: r.x1, z0: at[k], z1: at[k + 1], side: sides[i] } : { x0: at[k], x1: at[k + 1], z0: r.z0, z1: r.z1, side: sides[i] });
  });
  return { thick: LAND_WALL.thick, height: LAND_WALL.height, runs, towers };
}

// ---------------------------------------------------------------------------------------------------------------
// STALLS: curb pitches down the Strip (in the carriageway's outer 3, clear of its middle 6 and of the walkers' bands),
// and eight round the Artificers' Square (between its ring lane and its keep), each facing the people who pass it

const STALL_W = 3.0; // along its curb
const STALL_D = 2.4; // across

function makeStalls(SITES) {
  const out = [];
  const strip = SITES.strip;
  // where none may stand on the Strip: across a lane that crosses it, or in front of a site's door
  const crossings = [[-96.4, -91.6], [-80.4, -75.6]]; // crossStreet's and the smith's lane's walkers cross here
  const blockedZ = (x, z) => {
    const z0 = z - STALL_W / 2, z1 = z + STALL_W / 2;
    if (crossings.some(([a, b]) => z1 > a - 0.3 && z0 < b + 0.3)) return true;
    if (x > 0 && z1 > SITES.smithy.z0 && z0 < SITES.smithy.z1) return true; // the open forge looks out on the street
    for (const id of ['r1', 'r2']) {
      const d = SITES[id].door;
      if (Math.sign(d.mx) === Math.sign(x) && Math.abs(d.mz - z) < 4) return true;
    }
    return false;
  };
  const pitches = [];
  for (const x of [-4.45, 4.45]) {
    for (let z = strip.z0 + 2; z <= strip.z1 - 6; z += 6) {
      if (x > 0 && z === strip.z0 + 2) continue; // the Strip's north sign stands here
      if (!blockedZ(x, z)) pitches.push({ x, z });
    }
  }
  // the eight farthest from the middle sell goods (four at each end); the rest food
  const midZ = (strip.z0 + strip.z1) / 2;
  const south = pitches.filter((p) => p.z > midZ).sort((p, q) => q.z - p.z).slice(0, 4);
  const north = pitches.filter((p) => p.z <= midZ).sort((p, q) => p.z - q.z).slice(0, 4);
  const goods = new Set([...south, ...north]);
  pitches.sort((p, q) => p.z - q.z || p.x - q.x).forEach((p, i) => {
    out.push({ id: `stall${i}`, mx: p.x, mz: p.z, face: p.x < 0 ? 'e' : 'w', kind: goods.has(p) ? 'goods' : 'food', w: STALL_W, d: STALL_D });
  });
  // the Artificers' Square: three on its south side, and in pairs down its west and east sides (its north is the stage's)
  const q = SITES.artificersSquare;
  const inset = 5.6; // the stall's middle: its front 4.4 from the edge (the ring lane's band ends at 3.9), its back 6.8 (the keep starts at 7.6)
  const art = [
    { mx: q.x0 + 6, mz: q.z1 - inset, face: 's' }, { mx: q.x0 + 32, mz: q.z1 - inset, face: 's' }, { mx: q.x0 + 42, mz: q.z1 - inset, face: 's' }, { mx: q.x1 - 7, mz: q.z1 - inset, face: 's' },
    { mx: q.x0 + inset, mz: -164, face: 'w' }, { mx: q.x0 + inset, mz: -194, face: 'w' },
    { mx: q.x1 - inset, mz: -164, face: 'e' }, { mx: q.x1 - inset, mz: -194, face: 'e' },
  ];
  art.forEach((s, i) => out.push({ id: `art${i}`, ...s, kind: 'artificer', w: STALL_W, d: STALL_D }));
  return out;
}

// the footprint of a stall on the map
export function stallRect(s) {
  const along = s.w / 2, across = s.d / 2;
  return s.face === 'e' || s.face === 'w'
    ? { x0: s.mx - across, x1: s.mx + across, z0: s.mz - along, z1: s.mz + along }
    : { x0: s.mx - along, x1: s.mx + along, z0: s.mz - across, z1: s.mz + across };
}

// ---------------------------------------------------------------------------------------------------------------
// SIGNS: the few boards that must be read (the words are ASSEMBLE's to draw; every one passes the words rule)

function makeSigns() {
  return [
    { id: 'sign-south-gate', mx: -7, mz: -42.55, face: 's', text: 'South Gate. The Strip lies straight ahead.' },
    { id: 'sign-north-gate', mx: -6.8, mz: -305.8, face: 's', text: 'North Gate. The road north to Highstrand.' },
    { id: 'sign-strip-south', mx: -4.6, mz: -50, face: 's', text: 'The Strip' },
    { id: 'sign-strip-north', mx: 4.6, mz: -150, face: 'n', text: 'The Strip' },
    { id: 'sign-artificers', mx: -49.8, mz: -179, face: 'e', text: 'The Artificers’ Square', pictogram: 'cog' }, // (stands where city.js SIGN_AT moves it: on Gear Street's south wall, off the walk's middle line)
    { id: 'sign-racecourse', mx: 53.9, mz: -118.7, face: 'w', text: 'The Racecourse' },
    { id: 'sign-bar', mx: 55.5, mz: -205.2, face: 's', text: 'The Dented Helm', pictogram: 'tankard' },
  ];
}

// ---------------------------------------------------------------------------------------------------------------
// LAMPS: about every 16 along every street (turn about, the two sides each every 32) and round the squares' edges,
// at a party wall, 0.7 out from what stands there (1.3 from a shop's awning and board), clear of every lane's band,
// keep, stall, sign, door and tower

function makeLamps({ walk, info, walkAt, LANES, keeps, STALLS, SIGNS, LOTS, lotSites, WALL }) {
  const lamps = [];
  const bands = LANES.map((l) => ({ x0: Math.min(l.ax, l.bx) - l.half, x1: Math.max(l.ax, l.bx) + l.half, z0: Math.min(l.az, l.bz) - l.half, z1: Math.max(l.az, l.bz) + l.half }));
  const stallRects = STALLS.map(stallRect);
  const passage = (x, z) => Math.abs(x) < 3.5 + 0.4 && (z > -48 || z < -206); // the riders' way through either gate
  let near = bands; // the bands about the street or square in hand (set as each is worked)
  const ok = (x, z) => {
    if (!walkAt(x, z)) return false;
    if (near.some((b) => distToRect(b, x, z) < 0.25)) return false;
    if (keeps.some((k) => distToRect(k, x, z) < 0.3)) return false;
    if (stallRects.some((s) => distToRect(s, x, z) < 0.6)) return false;
    if (SIGNS.some((s) => Math.hypot(s.mx - x, s.mz - z) < 1.5)) return false;
    if (lotSites.some((s) => Math.hypot(s.door.mx - x, s.door.mz - z) < 2.5 || distToRect(s.apron, x, z) < 0.2)) return false;
    if (WALL.towers.some((t) => Math.hypot(t.mx - x, t.mz - z) < t.r + 0.6)) return false;
    if (passage(x, z)) return false;
    if (lamps.some((l) => Math.hypot(l.mx - x, l.mz - z) < 6)) return false;
    return true;
  };
  // the lots whose fronts stand on a given edge line, for the party walls and the shops' awnings
  const frontsOn = (axis, c) => LOTS.filter((l) => (axis === 'x' ? (l.face === 'n' && Math.abs(l.z0 - c) < 1e-6) || (l.face === 's' && Math.abs(l.z1 - c) < 1e-6)
    : (l.face === 'w' && Math.abs(l.x0 - c) < 1e-6) || (l.face === 'e' && Math.abs(l.x1 - c) < 1e-6)));

  // the Strip: at the curb, in the gaps between the stalls, every 18 or so, turn about
  // (the stalls stand every 6 from z -150, so their gaps fall at -147 + 6k: the west curb's lamps every 18 from -147,
  // the east curb's every 18 from -138 + 3)
  for (let z = -147; z <= -51; z += 18) if (ok(-5.0, z)) lamps.push({ mx: -5.0, mz: z });
  for (let z = -135; z <= -51; z += 18) if (ok(5.0, z)) lamps.push({ mx: 5.0, mz: z });
  for (const w of walk) {
    if (w.id === 'strip') continue;
    const inf = info.get(w);
    const v = isVertical(w);
    const box = grow(w, 2);
    near = bands.filter((b) => overlaps(b, box));
    // the edges a lamp may stand on: a street's two long sides, a square's four
    const edges = inf.square
      ? [['x', w.z0, 1], ['x', w.z1, -1], ['z', w.x0, 1], ['z', w.x1, -1]]
      : v ? [['z', w.x0, 1], ['z', w.x1, -1]] : [['x', w.z0, 1], ['x', w.z1, -1]];
    edges.forEach(([axis, c, inward], ei) => {
      // axis 'x': the edge runs east–west at z = c; 'z': north–south at x = c
      const lo = axis === 'x' ? w.x0 : w.z0;
      const hi = axis === 'x' ? w.x1 : w.z1;
      const fronts = frontsOn(axis, c);
      const walls = [...new Set(fronts.flatMap((l) => (axis === 'x' ? [l.x0, l.x1] : [l.z0, l.z1])))].sort((p, q) => p - q);
      const step = inf.square ? 16 : 32;
      for (let t0 = lo + 4 + (inf.square ? 0 : (ei % 2) * 16); t0 <= hi - 4; t0 += step) {
        // the nominal place, or the nearest within 6 of it that will do (a street's mouth, a door, a crossing lane in the way)
        for (const dt of [0, 2, -2, 4, -4, 6, -6]) {
          const t = t0 + dt;
          if (t < lo + 1 || t > hi - 1) continue;
          // to the nearest party wall within 2
          const near = walls.reduce((best, x) => (Math.abs(x - t) < Math.abs(best - t) ? x : best), Infinity);
          const p = Math.abs(near - t) <= 2 ? near : t;
          // what stands at this edge here: nothing walkable just beyond it (a front, a site, a yard wall, the wall)
          const bx = axis === 'x' ? p : c - inward * 0.3;
          const bz = axis === 'x' ? c - inward * 0.3 : p;
          if (walkAt(bx, bz)) continue;
          const shop = fronts.some((l) => l.kind === 'shop' && (axis === 'x' ? l.x0 - 1 <= p && l.x1 + 1 >= p : l.z0 - 1 <= p && l.z1 + 1 >= p));
          const off = shop ? 1.3 : 0.7;
          const x = r3(axis === 'x' ? p : c + inward * off);
          const z = r3(axis === 'x' ? c + inward * off : p);
          if (ok(x, z)) { lamps.push({ mx: x, mz: z }); break; }
        }
      }
    });
  }
  return lamps;
}

// ---------------------------------------------------------------------------------------------------------------

export const PLAN = buildPlan();
export const { GATES, WALL, SITES, STREETS, SQUARES, BLOCKS, TERRACES, LOTS, LANES, DISTRICTS, LAMPS, SIGNS, STALLS } = PLAN;
