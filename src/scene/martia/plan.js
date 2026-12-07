// THE PLAN OF MARTIA — pure data on the city's map, loadable in plain node (no scene, no DOM).
// Owner: CITY (the plan → kit → city builder). Laid by the wiring commit (2026-12-07) with every export name
// the other builders read, the named SITES filled in from the master design's table, and the lists that the
// plan's own work will cut (streets, blocks, lots, terraces, lanes, the points) still EMPTY.
//
// Everything here is in MAP numbers: x east, z south (north is -z), about the Foregate's yard; realm.js's
// toWorld / toMap carry them into the world, turned by TURN. A rect is { x0, x1, z0, z1 } with x0 < x1 and
// z0 < z1 (z0 is its NORTH side). Nothing else in the game reads the design's table: it reads SITES.
//
//   CITY, GATES, WALL, NORTH_ROAD   the ground inside the walls, the two gates, the wall (martiaLand.js — frozen)
//   SITES       the named places, by id: each { id, x0, x1, z0, z1 } and what the table says of it
//   STREETS     [{ id, x0, x1, z0, z1, width, ride }]   rects he walks (ride: she may be ridden in it)      — empty
//   SQUARES     [{ id, x0, x1, z0, z1 }]                 the open squares                                    — empty
//   BLOCKS      [{ id, x0, x1, z0, z1, kind }]           the rects between the streets                       — empty
//   TERRACES    [{ id, block, x0, x1, z0, z1, faces }]   a row of houses: ONE collider and one sight box     — empty
//   LOTS        [{ id, terrace, x0, x1, z0, z1, storeys, seed }]  a house's own ground                       — empty
//   LANES       [{ id, ax, az, bx, bz, busy }]           the crowd's ways (busy: the Strip 4, squares 2, streets 1) — empty
//   DISTRICTS   [{ id, x0, x1, z0, z1 }]                 the quarters, for paving and looks                  — empty
//   LAMPS, SIGNS, STALLS   [{ x, z, … }]                 points of the street furniture                      — empty
//   PLAN        all of the above in one object: what world.martia.plan is, and what a site's builder is handed
//
// The plan may shift a lot by a few units so that streets meet squarely, but keeps every named place within
// 6 of the numbers below, and PUBLISHES what it settles on here.
import { CITY, GATES, WALL, NORTH_ROAD } from '../martiaLand.js';

export { CITY, GATES, WALL, NORTH_ROAD };

const rect = (id, x0, x1, z0, z1, more = {}) => ({ id, x0, x1, z0, z1, ...more });
const gateRect = (id, g, more) => rect(id, g.x - g.width / 2, g.x + g.width / 2, g.z - WALL.thick / 2, g.z + WALL.thick / 2, { x: g.x, z: g.z, opening: g.width, ...more });

export const SITES = {
  southGate: gateRect('southGate', GATES.south, { what: 'the east road comes in; two guards' }),
  gateSquare: rect('gateSquare', -16, 16, -48, -28, { what: 'a trough, the city map board, a second Quest Board (spot id `city-board`)' }),
  strip: rect('strip', -11, 11, -152, -48, { carriageway: 12, walk: 5, what: 'the busiest street: stalls down both curbs, the crowd, the smithy, two restaurants' }),
  smithy: rect('smithy', 11, 29, -100, -82, { side: 'east', what: 'open forge to the street; a small yard behind with the test post' }),
  clockSquare: rect('clockSquare', -26, 26, -206, -152, { what: 'the clock tower and a fountain' }),
  northAvenue: rect('northAvenue', -5, 5, -306, -206, { what: 'to the North Gate' }),
  northGate: gateRect('northGate', GATES.north, { road: { ...NORTH_ROAD }, what: 'the road north to Highstrand; the signpost and the north-road spot just beyond' }),
  artificersSquare: rect('artificersSquare', -104, -46, -204, -152, { what: 'a stage and the judges’ bench at its north side, benches, stalls round the edge, workshops about it' }),
  gearStreet: rect('gearStreet', -46, -26, -184, -174, { what: 'joins Clock Square to the Artificers’ Square' }),
  bar: rect('bar', 40, 66, -234, -208, {
    name: 'The Dented Helm',
    room: { x0: 40, x1: 66, z0: -220, z1: -208 }, // the bar room, its door on the street off Clock Square's east side
    vault: { x0: 42, x1: 64, z0: -233, z1: -221 }, // the club: walled off behind it, no street door
  }),
  racecourse: rect('racecourse', 58, 134, -172, -36, {
    stand: { x0: 58, x1: 70, z0: -124, z1: -84 }, // the grandstand: 12 deep, 40 long, centred on z -104
    oval: { x: 102, z: -104, trackWidth: 10, straight: 60, bendR: 27, lap: 290 }, // the centre-line: two straights of 60 and two half-rounds of r 27 (64 × 124 outside)
  }),
  r1: rect('r1', -29, -11, -76, -58, { name: 'The Merry Ladle', manner: 'lively', what: 'west side of the Strip' }),
  r2: rect('r2', 11, 27, -128, -112, { name: 'Quick Plate', manner: 'brisk', what: 'east side of the Strip' }),
  r3: rect('r3', -26, -11, -152, -138, { name: 'The Juggling Goose', manner: 'lively', what: 'on Clock Square’s south-west corner' }),
  r4: rect('r4', 40, 56, -112, -96, { name: 'The Starting Post', manner: 'brisk', what: 'by the racecourse’s gate' }),
  garden: rect('garden', -134, -92, -304, -256, { what: 'trees, benches' }),
};

export const STREETS = [];
export const SQUARES = [];
export const BLOCKS = [];
export const TERRACES = [];
export const LOTS = [];
export const LANES = [];
export const DISTRICTS = [];
export const LAMPS = [];
export const SIGNS = [];
export const STALLS = [];

export const PLAN = { CITY, GATES, WALL, NORTH_ROAD, SITES, STREETS, SQUARES, BLOCKS, TERRACES, LOTS, LANES, DISTRICTS, LAMPS, SIGNS, STALLS };
