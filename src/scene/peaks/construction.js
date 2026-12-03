import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { mesh, hull, tone } from '../meshUtils.js';
import { daylight } from '../daylight.js';
import * as CAT from '../../school/catalogue.js';
import { createPeak, hallsOf } from './kit.js';
import * as PR from './props.js';
import {
  box, cyl, ball, cone, HALF, add, lit, bar, C, LABS, streetHouse, keystoneArch, risingTower, treadwheelCrane,
  waterTower, derrick, testGantry, yardFrame, wheelbarrow, mixer, levelTripod, stake, rangePole, stringLine,
} from './construction-parts.js';

// KEYSTONE — the Real Estate & Construction Campus: a summit being built on purpose. Pale quarried stone,
// brick, slate-blue roofs, raw lumber, and safety orange wherever work is going on.
//
//                                   the quarry ledge (y 8.5): the cut face, the derrick, the water tower
//                                              ── the quarry steps ──
//   the surveyors' field (4.5)   [ the Builders' Yard ]  (4.5)  the rising tower + the treadwheel crane (4.5)
//   theodolite, rods, stakes      the working yard: a frame going up, the testing gantry, lumber
//                                         ─────── the yard steps ───────
//   the Model Street (1.5)      ▌the square (y 0)                       ▐  the east terrace (1.5)
//   five houses, foundation    [Land  the green: the Point of Beginning     the Model City court, sunk to −1:
//   to staged-for-sale;         Office] its compass rose; maples          a city to walk through, zoned in colour
//   the lane ◄ west bridge                                                 [ the Sawtooth Studios ]  east bridge ►
//   (to Goldmark); the park          the Keystone Arch over the dock steps    the rain garden, the fountain
//                                    ─── the dock steps ───
//                               the dock pad (y −3): the counselor, the blimp's stage (south)
//
// THE IDEA: everything here is a stage of building something. Walk up from the blimp through the Keystone
// Arch (an arch is the oldest lesson in building) onto the square, where the survey of the land begins at the
// Point of Beginning. West, the Model Street shows a house in each stage — a foundation, a frame, dried in,
// finished, and staged for sale — ending at the brick Land Office, where the house is sold. North, up the yard
// steps, the Builders' Yard: its shed opens on a working yard (a frame going up, beams being tested) between
// the surveyors' field and the tower still rising in its scaffold, a treadwheel crane lifting its stone from
// the quarry above. East, the Sawtooth Studios, where buildings and cities are drawn, look over a sunken court
// laid out as a model city at a scale you walk through. The skyline: the arch's keystone, the tower and its
// crane, the water tower on the quarry ledge, the saw-teeth of glass.
//
// SIGHT LINES: from the dock the arch frames the green and the yard steps; from the square the tower and the
// water tower stand over the yard; from the east terrace the court is seen from above, the Sawtooth behind it.
// The west bridge leaves the Model Street's lane for Goldmark; the east bridge the garden, for Ironhold.
//
// Every lab room is furnished for its kind in construction-parts.js (LABS): the closing table and the wall of
// listings; the model apartment and its cutaway closet; a corner of a house framed on a slab; the strong floor
// and its testing machine; the drafting tables and the pin-up wall; the wall section and the mechanical bay;
// the model city table and the glowing map table. Moving things: the crane (it slews, its wheel turns, the
// stone goes up and comes down), the Sawtooth's glass lit at night.

const cap = (s) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : s);
const hallName = (id) => cap(CAT.HALLS?.[id]?.name ?? id);
const peakName = (id) => CAT.CAMPUSES?.[id]?.name ?? id;
const toward = (x, z, tx, tz) => Math.atan2(tx - x, tz - z);

// the halls' own looks
const STYLE = {
  landoffice: {
    shell: true, arcade: 'column', windows: 'square', large: true, people: false,
    palette: { wall: 0x9a4a36, wallLight: 0xe8dcc0, wallDark: 0x763526, deep: 0x3a2a24 },
  },
  builders: {
    roof: 'gable', arcade: 'post', windows: 'square', large: true, people: false,
    palette: { wall: 0x9a7650, wallLight: 0xc0a070, wallDark: 0x6e5236, roof: 0x5d6670, roofDark: 0x474e57, deep: 0x3a3028 },
  },
  sawtooth: {
    roof: 'sawtooth', arcade: 'arch', windows: 'square', large: ['hoekstra'], people: false,
    palette: { wall: 0xa85a40, wallLight: 0xe2dccd, wallDark: 0x8a4632, roof: 0x5a6470, roofDark: 0x454d58, glass: 0xbfe0e6 },
  },
};
const PLACING = {
  landoffice: { x: -17, z: 1, face: 'e' },
  builders: { x: 0, z: -46, face: 's' },
  sawtooth: { x: 66, z: -4, face: 'w' },
};

export function buildPeak({ clock = () => new Date() } = {}) {
  const P = createPeak({ id: 'construction', clock, bridge: 'stone' });
  const pal = P.palette;
  const rng = P.rng;
  const cloth = pal.cloth;

  // ==================================================================================
  // THE LAND
  // ==================================================================================
  // the square (y 0): paving about a green cut in four by paved walks
  for (const [id, r] of [['sq-n', [-32, 32, -20, -10]], ['sq-s', [-32, 32, 10, 22]], ['sq-w', [-32, -14, -10, 10]], ['sq-e', [14, 32, -10, 10]]]) {
    P.pad(id, r, 0, { ground: 'paving', rail: 'balustrade', face: 'wall' });
  }
  for (const [id, r] of [['green-nw', [-14, -1.5, -10, -1.5]], ['green-ne', [1.5, 14, -10, -1.5]], ['green-sw', [-14, -1.5, 1.5, 10]], ['green-se', [1.5, 14, 1.5, 10]]]) {
    P.pad(id, r, 0, { ground: 'lawn', rail: 'balustrade', face: 'wall' });
  }
  for (const [id, r] of [['walk-ew', [-14, 14, -1.5, 1.5]], ['walk-n', [-1.5, 1.5, -10, -1.5]], ['walk-s', [-1.5, 1.5, 1.5, 10]]]) {
    P.pad(id, r, 0, { ground: 'checker', rail: 'balustrade', face: 'wall' });
  }
  // the dock pad, below the square to the south
  P.pad('dock-pad', [-16, 16, 30, 44], -3, { ground: 'paving', rail: 'balustrade', face: 'rock' });
  P.pad('dock-lip-w', [-16, -5, 22, 30], -3, { ground: 'paving', rail: 'balustrade', face: 'rock' });
  P.pad('dock-lip-e', [5, 16, 22, 30], -3, { ground: 'paving', rail: 'balustrade', face: 'rock' });
  P.stair('dock-steps', [-5, 5, 22, 30], 'z', 0, -3);
  // the west terrace (1.5): the Model Street — five lots, the lane, the park
  P.pad('wt-lip-n', [-36, -32, -20, 10], 1.5, { ground: 'cobble', rail: 'parapet', face: 'wall' });
  P.pad('wt-lip-s', [-36, -32, 18, 30], 1.5, { ground: 'cobble', rail: 'parapet', face: 'wall' });
  P.stair('west-steps', [-36, -32, 10, 18], 'x', 1.5, 0);
  P.pad('wt-back', [-86, -36, -20, -12], 1.5, { ground: 'lawn', rail: 'parapet', face: 'wall' });
  P.pad('wt-strip', [-86, -81, -12, 10], 1.5, { ground: 'lawn', rail: 'parapet', face: 'wall' });
  const LOTS = [-76.5, -67.5, -58.5, -49.5, -40.5];
  LOTS.forEach((x, i) => P.pad(`lot-${i + 1}`, [x - 4.5, x + 4.5, -12, 10], 1.5, { ground: i === 4 ? 'lawn' : 'dirt', rail: 'parapet', face: 'wall' }));
  P.pad('lane', [-86, -36, 10, 18], 1.5, { ground: 'cobble', rail: 'parapet', face: 'wall' });
  P.pad('park', [-86, -36, 18, 30], 1.5, { ground: 'lawn', rail: 'parapet', face: 'wall' });
  // the north terrace (4.5): the yard steps between its two lips; the surveyors' field, the yard, the site
  P.pad('nt-lip-w', [-62, -6, -30, -20], 4.5, { ground: 'paving', rail: 'parapet', face: 'wall' });
  P.pad('nt-lip-e', [6, 62, -30, -20], 4.5, { ground: 'paving', rail: 'parapet', face: 'wall' });
  P.stair('yard-steps', [-6, 6, -30, -20], 'z', 4.5, 0);
  P.pad('nt-yard', [-30, 30, -46, -30], 4.5, { ground: 'dirt', rail: 'parapet', face: 'wall' });
  P.pad('nt-hall', [-30, 30, -64, -46], 4.5, { ground: 'paving', rail: 'parapet', face: 'wall' });
  P.pad('nt-field', [-62, -30, -64, -30], 4.5, { ground: 'lawn', rail: 'parapet', face: 'wall' });
  P.pad('nt-site', [30, 62, -64, -30], 4.5, { ground: 'dirt', rail: 'parapet', face: 'wall' });
  // the quarry ledge (8.5): its stair from the site; the cut face of the rock behind
  P.pad('q-west', [20, 34, -86, -71], 8.5, { ground: 'rock', rail: 'parapet', face: 'rock' });
  P.pad('q-east', [34, 62, -86, -71], 8.5, { ground: 'rock', rail: 'parapet', face: 'rock', open: ['n'] });
  P.pad('q-lip-w', [20, 44, -71, -64], 8.5, { ground: 'rock', rail: 'parapet', face: 'rock' });
  P.pad('q-lip-e', [50, 62, -71, -64], 8.5, { ground: 'rock', rail: 'parapet', face: 'rock' });
  P.stair('quarry-steps', [44, 50, -71, -64], 'z', 8.5, 4.5);
  // the east terrace (1.5): the Sawtooth Studios over the sunken Model City court (−1), the garden south
  P.pad('et-lip-n', [32, 36, -20, -4], 1.5, { ground: 'paving', rail: 'balustrade', face: 'wall' });
  P.pad('et-lip-s', [32, 36, 4, 30], 1.5, { ground: 'paving', rail: 'balustrade', face: 'wall' });
  P.stair('east-steps', [32, 36, -4, 4], 'x', 0, 1.5);
  P.pad('et-w', [36, 42, -20, 30], 1.5, { ground: 'paving', rail: 'balustrade', face: 'wall' });
  P.pad('et-n', [42, 58, -20, -14], 1.5, { ground: 'paving', rail: 'balustrade', face: 'wall' });
  P.pad('court', [42, 58, -14, 6], -1, { ground: 'paving', color: 0x8d8a82, rail: 'balustrade', face: 'wall' });
  P.pad('et-cw', [42, 47, 6, 30], 1.5, { ground: 'paving', rail: 'balustrade', face: 'wall' });
  P.pad('et-ce', [53, 58, 6, 30], 1.5, { ground: 'paving', rail: 'balustrade', face: 'wall' });
  P.stair('court-steps', [47, 53, 6, 10], 'z', -1, 1.5);
  P.pad('et-cs', [47, 53, 10, 30], 1.5, { ground: 'lawn', rail: 'balustrade', face: 'wall' });
  P.pad('et-e', [58, 86, -20, 30], 1.5, { ground: 'paving', rail: 'balustrade', face: 'wall' });

  // ==================================================================================
  // THE HALLS (every one the catalogue gives Keystone), and their labs
  // ==================================================================================
  const H = {};
  for (const id of hallsOf('construction')) {
    if (!PLACING[id]) throw new Error(`Keystone: the catalogue gives it a hall "${id}" that construction.js has no plot for`);
    H[id] = P.hall(id, PLACING[id], STYLE[id] ?? {});
  }
  for (const [id, hall] of Object.entries(H)) {
    const hp = { ...pal, ...(STYLE[id]?.palette ?? {}) };
    for (const R of Object.values(hall.rooms)) {
      const build = LABS[R.lab];
      if (!build) throw new Error(`Keystone: no lab is written for "${R.lab}" (room ${R.id})`);
      build(R, rng, hp);
    }
  }
  if (H.landoffice) landOfficeFront(P, H.landoffice, STYLE.landoffice.palette, rng);
  if (H.builders) buildersShed(P, H.builders, STYLE.builders.palette);
  if (H.sawtooth) sawtoothGlow(P, H.sawtooth);

  // ==================================================================================
  // THE SQUARE: the Point of Beginning on the green, the Keystone Arch, lamps, benches, trees
  // ==================================================================================
  pointOfBeginning(P, pal);
  P.exhibit({ x: 0, z: 2.6, label: 'the point of beginning', title: 'The Point of Beginning', text: 'Every survey starts from one fixed mark. The great survey of American public land began in 1785 on the bank of the Ohio River, where Thomas Hutchins set his first point; the grid of townships ran west from it.' });

  const arch = keystoneArch(pal, cloth, rng);
  arch.group.position.set(0, 0, 20);
  P.g.add(arch.group);
  for (const p of arch.piers) P.block([p.x - p.hw, p.x + p.hw, 20 - p.hd, 20 + p.hd], { y0: -0.3, y1: arch.height, sight: true });
  P.exhibit({ x: -8.6, z: 17.2, label: 'the Keystone Arch', title: 'The Keystone Arch', text: 'An arch stands by squeezing its stones together; no mortar has to hold it. The keystone at the crown goes in last. Until then a wooden frame called centering carries the half-arches, and once the key is set the frame comes away.' });

  // the green's maples and benches; lamps round the square; planters at the walks' ends
  for (const [x, z] of [[-10, -6.5], [10, -6.5], [-10, 6.5], [10, 6.5]]) P.put(PR.tree({ kind: 'maple', rng, h: 5.6 }), { x, z });
  for (const [x, z, ry] of [[-6, 3.2, Math.PI], [6, 3.2, Math.PI], [-6, -3.2, 0], [6, -3.2, 0]]) P.put(PR.bench({ len: 1.8, back: true, color: pal.wood }), { x, z, ry });
  for (const [x, z] of [[-14.6, -10.6], [14.6, -10.6], [-14.6, 10.6], [14.6, 10.6], [-28, -16], [28, -16], [-28, 17], [28, 17], [-8, 18.6], [8, 18.6]]) {
    P.put(PR.lampPost({ h: 3.3, color: C.iron }), { x, z });
  }
  for (const [x, z] of [[-4, 9.2], [4, 9.2], [-4, -9.2], [4, -9.2]]) P.put(PR.planter({ w: 1.6, d: 0.8, h: 0.5, plant: 'flowers', bloom: 0xe8a33a, color: pal.wallDark, rng }), { x, z });
  for (const [x, z] of [[-24, 14], [24, 14]]) P.put(PR.flowerBed({ w: 4, d: 1.4, blooms: [0xe07a3a, 0xf2c94a, 0xf4efe2], color: pal.wallDark }), { x, z });
  P.put(PR.flagPole({ h: 8, w: 2, pattern: 'band', colors: cloth, color: pal.wallLight }), { x: 18, z: -16 });
  // the bookcase under its awning, its back to the north wall
  P.bookcase({ x: 24, z: -19.2, ry: 0 });
  P.put(PR.awning({ w: 3.2, d: 1.8, h: 2.7, color: cloth.accent, colors: cloth }), { x: 24, z: -18.8, ry: 0, solid: false });
  // the listings board by the Land Office, a handcart of brick by the east steps
  P.put(PR.noticeBoard({ w: 2.4, h: 1.3, notes: 10, color: pal.wood }), { x: -15, z: 12.6, ry: HALF });
  P.put(PR.handcart({ load: 'crates', colors: cloth }), { x: 29.6, z: 6.4, ry: -0.4 });
  // people of the square: a student sketching the arch, someone walking across
  P.put(PR.bench({ len: 1.6, back: false, color: pal.wood }), { x: 3.4, z: 15.2, ry: Math.PI });
  P.person({ id: 'construction:sketcher', role: 'student', x: 3.4, z: 15.0, facing: Math.PI, seat: 0.45, chore: 'whittle', woman: true, name: 'Juniper', title: 'an architecture student', lines: ['I draw the arch every morning. Thirteen stones, and the one in the middle is doing the least work and getting all the credit.', 'Try it: count the stones in the ring. It is always an odd number, so there is a keystone at the top.'] });
  P.person({ id: 'construction:walker', role: 'visitor', x: -9, z: 12.4, facing: 1.2 });

  // ==================================================================================
  // THE MODEL STREET (the west terrace): a house at each stage, the lane, the park
  // ==================================================================================
  modelStreet(P, LOTS, rng, pal, cloth);

  // ==================================================================================
  // THE NORTH: the yard, the surveyors' field, the rising tower and its crane, the quarry
  // ==================================================================================
  workingYard(P, rng, pal, cloth);
  surveyorsField(P, rng, pal);
  towerAndCrane(P, rng, pal, cloth);
  quarry(P, rng, pal, cloth);

  // ==================================================================================
  // THE EAST: the Model City court, the garden, the fountain
  // ==================================================================================
  modelCity(P, rng, pal);
  eastGarden(P, rng, pal, cloth);

  // ==================================================================================
  // THE DOCK, THE BRIDGES, THE COUNSELOR, THE SIGNS, THE LOOK-OUTS
  // ==================================================================================
  P.dock({ x: 0, z: 44, face: 's' });
  P.bridge('west', { z: 14, style: 'stone' });
  P.bridge('east', { z: 22, style: 'iron' });
  P.advisor({ x: 6, z: 38.5, facing: toward(6, 38.5, 0, 46) });
  for (const [x, z] of [[-13, 41.5], [13, 41.5], [-13, 32.5], [13, 32.5]]) P.put(PR.lampPost({ h: 3.1, color: C.iron }), { x, z });
  for (const [x, z] of [[-10, 26], [10, 26]]) P.put(PR.planter({ w: 1.2, d: 1.2, h: 0.55, round: true, plant: 'shrub', color: pal.wallDark, rng }), { x, z });

  const W = P.neighbors[0];
  const E = P.neighbors[1];
  P.sign({ x: -9.8, z: 36.2, ry: 0, title: 'Keystone', lines: ['Up the steps: the square', `West: ${hallName('landoffice')}, the Model Street`, `North: ${hallName('builders')}`, `East: ${hallName('sawtooth')}`, `Bridges to ${peakName(W)} and ${peakName(E)}`] });
  P.sign({ x: 9.8, z: -18.4, ry: 0, title: 'Up the yard steps', lines: [hallName('builders'), 'The surveyors’ field (west)', 'The tower, the crane, the quarry (east)'] });
  P.sign({ x: -29.6, z: 19.2, ry: HALF, title: 'West', lines: ['The Model Street: a house in five stages', 'The park', `The bridge to ${peakName(W)}`] });
  P.sign({ x: 29.6, z: 6.6 - 1.2, ry: -HALF, title: 'East', lines: [hallName('sawtooth'), 'The Model City court', `The bridge to ${peakName(E)}`] });
  P.sign({ x: -8.2, z: -31.8, ry: 0, title: 'The yard', lines: [`North: ${hallName('builders')}`, 'West: the surveyors’ field', 'East: the tower and the quarry steps'] });

  P.view({ id: 'north', label: 'look out from the quarry', x: 26, z: -84.4, y: 8.5, at: [-60, -10, -400], line: 'North, the Grimfells go on into haze, ridge behind ridge — all of it still to be surveyed.' });
  P.view({ id: 'west', label: 'look out to the west', x: -84.4, z: 26.5, y: 1.5, at: [-400, -30, 60], line: `West, over the bridge, ${peakName(W)}: where the money for every building is raised.` });
  P.view({ id: 'east', label: 'look out to the east', x: 84.4, z: 28, y: 1.5, at: [400, -30, 80], line: `East lies ${peakName(E)}, all girders and smoke — the engineers who make the parts we build with.` });
  P.view({ id: 'south', label: 'look out over the cloud', x: -14.4, z: 42.4, y: -3, at: [-80, -40, 400], line: 'Below, the sea of cloud. From up here every town looks like a plan laid out on a table.' });
  P.view({ id: 'city', label: 'look down on the Model City', x: 50, z: -15.4, y: 1.5, at: [50, -1, -2], pitch: -0.5, line: 'The model city from above: yellow homes, red shops, purple works, green parks, and the river through it.' });

  // the places a man may be set down in (the test world's "at", the benches)
  P.place('square', 0, 0, 13, Math.PI);
  P.place('arch', 0, 0, 16.6, Math.PI);
  P.place('green', 0, 0, 5, Math.PI);
  P.place('land-office', -14.6, 0, 1, -HALF);
  P.place('street', -58.5, 1.5, 14, Math.PI);
  P.place('foundation', -76.5, 1.5, 8.6, Math.PI);
  P.place('frame', -67.5, 1.5, 8.6, Math.PI);
  P.place('frame-inside', -67.5, 1.5, 3.2, Math.PI);
  P.place('staged-house', -40.5, 1.5, 9.0, Math.PI);
  P.place('park', -60, 1.5, 24, 0);
  P.place('yard', 0, 4.5, -34, Math.PI);
  P.place('house-frame', -20, 4.5, -32, Math.PI);
  P.place('gantry', 20, 4.5, -33.6, Math.PI);
  P.place('field', -46, 4.5, -40, Math.PI);
  P.place('theodolite', -44.6, 4.5, -45.6, Math.PI);
  P.place('tower', 46, 4.5, -41, Math.PI);
  P.place('crane', 31.6, 4.5, -46, HALF);
  P.place('quarry', 40, 8.5, -76, Math.PI);
  P.place('water-tower', 51, 8.5, -74.4, toward(51, -74.4, 55, -78.6));
  P.place('model-city', 50, -1, 4.2, Math.PI);
  P.place('court-edge', 44.5, 1.5, -16, Math.PI * 0.75);
  P.place('sawtooth', 62, 1.5, -4, HALF);
  P.place('rain-garden', 50, 1.5, 12.6, Math.PI);
  P.place('fountain', 64, 1.5, 17.6, Math.PI);

  return P.finish();
}

// ======================================================================================
// THE HALLS' OWN TOUCHES (drawn in each hall's own frame: front toward +z, the row along x)
// ======================================================================================

// The Land Office: a flat roof behind a false front with a cornice; listings papered in the shop windows; the
// hanging sign of a key and a deed; flower boxes on the model apartment's windows and the gallery rail.
function landOfficeFront(P, H, hp, rng) {
  const g = H.group;
  const r = H.plan.roofRect;
  const cream = hp.wallLight;
  // the roof: a flat slab and its cornice all round
  add(g, box(r.x1 - r.x0, 0.3, r.z1 - r.z0), 0x4a4440, { x: (r.x0 + r.x1) / 2, y: r.y + 0.15, z: (r.z0 + r.z1) / 2 });
  for (const [x, z, w, d] of [[(r.x0 + r.x1) / 2, r.z0, r.x1 - r.x0 + 0.3, 0.3], [r.x0, (r.z0 + r.z1) / 2, 0.3, r.z1 - r.z0], [r.x1, (r.z0 + r.z1) / 2, 0.3, r.z1 - r.z0]]) {
    add(g, box(w, 0.5, d), cream, { x, y: r.y + 0.35, z });
  }
  // the false front: the brick parapet stands up over the street, a cornice and a pediment at its middle
  const fz = r.z1 - 0.2;
  add(g, box(r.x1 - r.x0 + 0.3, 1.8, 0.4), hp.wall, { x: (r.x0 + r.x1) / 2, y: r.y + 0.9, z: fz });
  add(g, box(r.x1 - r.x0 + 0.6, 0.28, 0.7), cream, { x: (r.x0 + r.x1) / 2, y: r.y + 1.9, z: fz + 0.1 });
  for (let k = 0; k < 14; k++) add(g, box(0.18, 0.22, 0.3), cream, { x: r.x0 + 0.5 + k * ((r.x1 - r.x0 - 1) / 13), y: r.y + 1.65, z: fz + 0.3, shadow: false }); // the dentils
  add(g, hull([[-2.4, r.y + 2.04, fz - 0.2], [2.4, r.y + 2.04, fz - 0.2], [0, r.y + 3.0, fz - 0.2], [-2.4, r.y + 2.04, fz + 0.25], [2.4, r.y + 2.04, fz + 0.25], [0, r.y + 3.0, fz + 0.25]]), hp.wall);
  add(g, box(1.8, 0.5, 0.06), cream, { y: r.y + 1.0, z: fz + 0.22, shadow: false }); // a panel for the year it was built (left blank)
  P.block([...rectOf(H, r.x0, r.x1, r.z0, r.z1)], { y0: H.y + r.y, y1: H.y + r.y + 3.1, sight: true });
  // the shop windows, glazed and papered with listings (the ground floor's front: windows at a0 + 4.6 and 7.9)
  const room = H.plan.rooms.find((x) => x.floor === 0);
  const upper = H.plan.rooms.find((x) => x.floor === 1);
  const zf = H.plan.zFront;
  for (const lx of [room.a0 + 4.6, room.a0 + 7.9]) {
    add(g, box(1.3, 1.85, 0.03), 0xb8d4dc, { x: lx, y: 0.3 + 1.0 + 0.925, z: zf + 0.06, shadow: false });
    for (let rr = 0; rr < 2; rr++) for (let c = 0; c < 3; c++) {
      const s = new THREE.Group();
      add(s, box(0.3, 0.38, 0.006), C.paper, { shadow: false });
      add(s, box(0.16, 0.09, 0.004), tone(0xc8d8e0, 0.9 + rng() * 0.15), { y: 0.05, z: 0.005, shadow: false });
      add(s, hull([[-0.1, 0.095, 0.006], [0.1, 0.095, 0.006], [0, 0.15, 0.006], [-0.1, 0.095, 0.008], [0.1, 0.095, 0.008], [0, 0.15, 0.008]]), C.ink);
      for (let k = 0; k < 2; k++) add(s, box(0.2, 0.012, 0.004), C.ink, { y: -0.08 - k * 0.05, z: 0.005, shadow: false });
      if (rng() < 0.25) add(s, box(0.24, 0.04, 0.004), C.red, { y: 0.12, z: 0.008, rz: 0.4, shadow: false });
      s.position.set(lx - 0.38 + c * 0.38, 0.3 + 1.6 + rr * 0.48, zf + 0.09);
      g.add(s);
    }
  }
  // the hanging sign: an iron arm out over the steps, a board with a key and a deed on both faces, by the door
  const doorX = room.a0 + 1.9;
  const sx = doorX + 1.3;
  const sign = new THREE.Group();
  add(sign, box(0.06, 0.06, 1.5), C.iron, { y: 3.25, z: 0.55 });
  bar(sign, [0, 2.75, -0.15], [0, 3.22, 0.5], 0.04, C.iron, { seg: 4 });
  for (const z of [0.25, 1.15]) add(sign, cyl(0.012, 0.012, 0.35, 4), C.iron, { y: 3.05, z });
  add(sign, box(0.08, 0.72, 1.12), 0x2c3e4e, { y: 2.55, z: 0.7 });
  add(sign, box(0.1, 0.8, 1.2), C.brass, { y: 2.55, z: 0.7, shadow: false });
  add(sign, box(0.09, 0.72, 1.12), 0x2c3e4e, { y: 2.55, z: 0.7 });
  for (const s of [-1, 1]) {
    const x = s * 0.05;
    add(sign, box(0.02, 0.46, 0.34), 0xeadcb4, { x, y: 2.58, z: 0.45, shadow: false }); // the deed
    add(sign, box(0.02, 0.06, 0.1), C.red, { x: x * 1.1, y: 2.42, z: 0.52, shadow: false });
    add(sign, new THREE.TorusGeometry(0.09, 0.025, 4, 10), C.brass, { x: x * 1.2, y: 2.62, z: 0.85, ry: HALF, shadow: false }); // the key's bow
    add(sign, box(0.02, 0.05, 0.36), C.brass, { x: x * 1.2, y: 2.62, z: 1.1, shadow: false });
    add(sign, box(0.02, 0.12, 0.04), C.brass, { x: x * 1.2, y: 2.55, z: 1.24, shadow: false });
  }
  sign.position.set(sx, 0.3, -0.9);
  g.add(sign);
  // flower boxes: under the apartment's two front windows, and along the gallery's rail
  const F1 = 4.3;
  for (const lx of [upper.a0 + 4.6, upper.a0 + 7.9]) flowerBox(g, lx, F1 + 0.92, zf + 0.42, rng);
  for (const lx of [-5.4, -1.8, 1.8, 5.4]) flowerBox(g, lx, F1 + 0.8, H.plan.gz1 + 0.06, rng);
  // a striped awning over each shop window
  for (const lx of [room.a0 + 4.6, room.a0 + 7.9]) {
    for (let k = 0; k < 5; k++) add(g, box(0.29, 0.03, 0.9), k % 2 ? 0xf2efe6 : 0x2f6a4a, { x: lx - 0.58 + k * 0.29, y: 3.45, z: zf + 0.6, rx: 0.35, shadow: false });
  }
}
function flowerBox(g, x, y, z, rng) {
  add(g, box(1.2, 0.22, 0.3), 0x6a4a2a, { x, y, z });
  for (let k = 0; k < 7; k++) {
    add(g, ball(0.08, 5, 3), 0x4f8a3c, { x: x - 0.5 + k * 0.17, y: y + 0.16, z, shadow: false });
    add(g, ball(0.045, 4, 3), [0xe0679a, 0xf2c94a, 0xf4efe2, 0xe8503a][Math.floor(rng() * 4)], { x: x - 0.5 + k * 0.17, y: y + 0.24, z: z + 0.06, shadow: false });
  }
}
// a rect of a hall's own frame, in the world: [x0, x1, z0, z1]
function rectOf(H, x0, x1, z0, z1) {
  const r = H.frame.rect(x0, x1, z0, z1);
  return [r.minX, r.maxX, r.minZ, r.maxZ];
}

// The Builders' Yard: iron ties across its timber, a hoist beam out of the gable with its pulley and a load
function buildersShed(P, H, hp) {
  const g = H.group;
  const r = H.plan.roofRect;
  for (const z of [r.z0 + 0.5, r.z1 - 0.5]) add(g, box(r.x1 - r.x0 - 1, 0.18, 0.12), C.iron, { x: (r.x0 + r.x1) / 2, y: r.y - 0.25, z: z + (z > -7 ? 0.2 : -0.2), shadow: false });
  // the hoist beam out of the east gable, its block and a bundle of steel hanging
  const gx = r.x1 - 0.3;
  const zm = (r.z0 + r.z1) / 2;
  const peak = r.y + ((r.z1 - r.z0) / 2) * 0.62;
  add(g, box(2.6, 0.3, 0.3), hp.wallDark, { x: gx + 1.0, y: peak - 0.9, z: zm });
  add(g, cyl(0.16, 0.16, 0.12, 8), C.iron, { x: gx + 2.1, y: peak - 1.15, z: zm, rx: HALF });
  add(g, cyl(0.015, 0.015, 2.6, 4), 0xb8a57a, { x: gx + 2.1, y: peak - 2.5, z: zm, shadow: false });
  for (let k = 0; k < 4; k++) add(g, box(0.1, 0.12, 1.6), C.steel, { x: gx + 2.0 + (k % 2) * 0.12, y: peak - 3.9 + Math.floor(k / 2) * 0.14, z: zm });
  // big doors' worth of a painted name band across the front beam: the college's orange
  add(g, box(r.x1 - r.x0 - 2, 0.12, 0.06), C.safety, { x: (r.x0 + r.x1) / 2, y: 3.62, z: -0.72, shadow: false });
}

// The Sawtooth Studios: its north glass lit from within after dark (its own material, brightened by the night)
function sawtoothGlow(P, H) {
  const r = H.plan.roofRect;
  const n = Math.max(2, Math.round((r.x1 - r.x0) / 4.6));
  const w = (r.x1 - r.x0) / n;
  const h = 2.3;
  const y = r.y + 0.2;
  const geos = [];
  for (let i = 0; i < n; i++) {
    const a = r.x0 + w * i;
    const pane = new THREE.BoxGeometry(0.02, h - 0.75, r.z1 - r.z0 - 1.4);
    pane.translate(a - 0.07, y + h / 2 + 0.05, (r.z0 + r.z1) / 2);
    geos.push(pane);
  }
  const material = new THREE.MeshLambertMaterial({ color: 0xbfe0e6, emissive: 0xffd58a, emissiveIntensity: 0, flatShading: true });
  material.userData.own = true;
  const glass = new THREE.Mesh(mergeGeometries(geos, false), material);
  glass.name = 'sawtooth-glow';
  H.group.add(glass);
  P.animate(() => {
    const night = daylight.night ?? 0;
    material.emissiveIntensity = night * 0.95;
    material.color.setHex(night > 0.5 ? 0xffe0a0 : 0xbfe0e6);
  });
}

// ======================================================================================
// THE SQUARE'S PIECES
// ======================================================================================

// The Point of Beginning: a compass rose of stone let into the walks' crossing, a granite post with a brass disk
function pointOfBeginning(P, pal) {
  const g = new THREE.Group();
  add(g, cyl(2.4, 2.4, 0.04, 24), pal.wallLight, { y: 0.02, shadow: false });
  add(g, cyl(2.15, 2.15, 0.05, 24), pal.pavingDark, { y: 0.025, shadow: false });
  for (let k = 0; k < 8; k++) {
    const a = (k / 8) * Math.PI * 2;
    const long = k % 2 === 0 ? 2.0 : 1.3;
    const color = k === 4 ? C.safety : k % 2 ? pal.wallLight : 0x44566b;
    add(g, hull([[0, 0.05, 0], [Math.sin(a) * long, 0.05, Math.cos(a) * long], [Math.sin(a + 0.32) * 0.45, 0.05, Math.cos(a + 0.32) * 0.45], [0, 0.07, 0], [Math.sin(a) * long, 0.07, Math.cos(a) * long], [Math.sin(a + 0.32) * 0.45, 0.07, Math.cos(a + 0.32) * 0.45]]), color);
    add(g, hull([[0, 0.05, 0], [Math.sin(a) * long, 0.05, Math.cos(a) * long], [Math.sin(a - 0.32) * 0.45, 0.05, Math.cos(a - 0.32) * 0.45], [0, 0.07, 0], [Math.sin(a) * long, 0.07, Math.cos(a) * long], [Math.sin(a - 0.32) * 0.45, 0.07, Math.cos(a - 0.32) * 0.45]]), tone(color, 0.8));
  }
  add(g, box(0.55, 0.75, 0.55), 0x8a8a86, { y: 0.375 }); // the granite post
  add(g, box(0.62, 0.06, 0.62), 0x9a9a96, { y: 0.76 });
  add(g, cyl(0.17, 0.17, 0.03, 14), C.brass, { y: 0.8 }); // the brass disk
  add(g, box(0.02, 0.012, 0.22), 0x6a5020, { y: 0.818, shadow: false });
  add(g, box(0.22, 0.012, 0.02), 0x6a5020, { y: 0.818, shadow: false });
  P.g.add(g);
  P.solid(0, 0, 0.45, { y0: -0.3, y1: 0.9 });
}

// ======================================================================================
// THE MODEL STREET
// ======================================================================================

const STAGE_TEXT = [
  { label: 'the foundation', title: 'Stage 1: The Foundation', text: 'A footing spreads a building’s weight over the soil. In cold places it must go below the frost line, the depth the ground freezes in winter, or freezing water can heave it. That depth runs from a few inches in the South to four feet or more up north.' },
  { label: 'the frame', title: 'Stage 2: The Frame', text: 'This is platform framing: each floor is built as a deck, and the walls for that story are framed flat on it and tilted up. Nearly every wood house in North America has gone up this way since the middle of the 1900s.' },
  { label: 'the dried-in house', title: 'Stage 3: Dried In', text: 'Builders call a house dried in once the roof is felted and the walls are wrapped, so rain can no longer reach the frame. Wiring, pipes and ducts go in now, and an inspector checks them before drywall covers them.' },
  { label: 'the finished house', title: 'Stage 4: Finished', text: 'Before anyone may live in a new house, the building department gives it a final inspection and, in most places, issues a certificate of occupancy. A lender will rarely close a loan on a new home without one.' },
  { label: 'the staged house', title: 'Stage 5: Staged for Sale', text: 'Staging furnishes and dresses a home so buyers can picture living there. In a survey by the National Association of Realtors, most buyers’ agents said staging made it easier for their clients to imagine the home as their own.' },
];

function modelStreet(P, LOTS, rng, pal, cloth) {
  const Y = 1.5;
  const Z = 2.5; // the middle of each house's body
  const sidings = [0x8fb0c0, 0xd8c8a0];
  LOTS.forEach((X, i) => {
    const stage = i + 1;
    const house = streetHouse(stage, { rng, siding: sidings[i % 2], door: stage === 5 ? 0x2f5a4a : 0xa83a2a });
    house.group.position.set(X, Y, Z);
    P.g.add(house.group);
    for (const s of house.solids) P.block([X + s[0], X + s[1], Z + s[2], Z + s[3]], { y0: Y - 0.3, y1: Y + s[4], sight: stage >= 3 });
    // the stage's plaque on a post in the front yard
    plaque(P, X + 3.0, 8.4, Y, stage);
    P.exhibit({ x: X + 3.0, z: 9.3, y: Y, ...STAGE_TEXT[i] });
    // the lot's front line: a kerb of stone, a gap for the walk
    for (const s of [-1, 1]) add(P.g, box(3.4, 0.12, 0.2), pal.wallLight, { x: X + s * 2.75, y: Y + 0.06, z: 9.9 });
    add(P.g, box(1.4, 0.03, 2.6), tone(pal.paving, 0.95), { x: X, y: Y + 0.015, z: 8.7, shadow: false }); // the front walk
  });
  // --- 1, the foundation: the safety fence, gravel, stacked forms, a worker checking the rebar
  {
    const X = LOTS[0];
    for (const [x, z, ry, len] of [[X - 2.6, 7.2, 0, 3.4], [X + 2.6, 7.2, 0, 3.4]]) P.put(PR.fence({ len, kind: 'rail', color: C.safety }), { x, z, y: Y, ry });
    P.put(PR.fence({ len: 8, kind: 'rail', color: C.safety }), { x: X - 4.2, z: 0.5, y: Y, ry: HALF });
    add(P.g, hull([[X + 2.0, Y, -4], [X + 4.2, Y, -4], [X + 2.2, Y, -1.6], [X + 4.0, Y, -1.8], [X + 3.1, Y + 1.1, -2.9]]), 0x9a9488); // gravel
    P.solid(X + 3.1, -2.9, 1.3, { y0: Y - 0.3, y1: Y + 1.2 });
    P.put(PR.timberStack({ len: 3, n: 4, rows: 2, color: C.lumber }), { x: X - 1.5, z: -4.2, y: Y });
    P.person({ id: 'construction:formsetter', role: 'worker', x: X + 1.0, z: 6.4, y: Y, facing: Math.PI, chore: 'lean', name: 'Luis', title: 'the concrete foreman', lines: ['Rebar sits up off the dirt on little chairs, so the concrete wraps it on every side. Steel touching the ground rusts.', 'The inspector checks the forms and the steel before we pour. Once the concrete is in, nobody gets a second look.'] });
  }
  // --- 2, the frame: sawhorses, a stack of studs, a carpenter at work inside
  {
    const X = LOTS[1];
    P.put(PR.sawhorse({ w: 1.2, work: true, color: C.lumberDark }), { x: X - 3.4, z: 7.6, y: Y, ry: 0.2 });
    P.put(PR.sawhorse({ w: 1.2, color: C.lumberDark }), { x: X - 3.4, z: 8.8, y: Y, ry: 0.2 });
    P.put(PR.timberStack({ len: 3, n: 5, rows: 3, color: C.lumber }), { x: X + 1.5, z: -4.4, y: Y });
    P.put(PR.ladder({ h: 3.2, color: C.lumber }), { x: X + 3.3, z: 2.5, y: Y, ry: -HALF, solid: false });
    P.person({ id: 'construction:framer', role: 'worker', x: X + 1.5, z: 1.0, y: Y + 0.08, facing: toward(X + 1.5, 1.0, X + 3.2, 1.0), chore: 'hammer', woman: true });
  }
  // --- 3, dried in: a dumpster, a stack of shingles, a ladder up to the roof
  {
    const X = LOTS[2];
    const d = new THREE.Group();
    add(d, hull([[-1.6, 0, -0.8], [1.6, 0, -0.8], [-1.6, 0, 0.8], [1.6, 0, 0.8], [-1.8, 1.3, -1.0], [1.8, 1.3, -1.0], [-1.8, 1.3, 1.0], [1.8, 1.3, 1.0]]), 0x3a6a8a);
    add(d, box(3.0, 0.3, 1.6), C.lumberDark, { y: 1.2 });
    add(d, box(1.5, 0.2, 0.3), C.drywall, { x: 0.5, y: 1.38, z: 0.3, ry: 0.3 });
    d.position.set(X + 1.4, Y, -6.5);
    P.g.add(d);
    P.block([X - 0.4, X + 3.2, -7.5, -5.5], { y0: Y - 0.3, y1: Y + 1.5 });
    for (let k = 0; k < 4; k++) add(P.g, box(1.0, 0.18, 0.4), C.shingle, { x: X - 2.4, y: Y + 0.09 + k * 0.18, z: -4.6 + (k % 2) * 0.05 });
    P.solid(X - 2.4, -4.6, 0.6, { y0: Y - 0.3, y1: Y + 1 });
    P.put(PR.ladder({ h: 3.4, color: C.steel }), { x: X - 3.3, z: 6.0, y: Y, ry: Math.PI, solid: false });
  }
  // --- 4, finished: bare earth and straw, a downspout, the inspector with her clipboard
  {
    const X = LOTS[3];
    for (let k = 0; k < 10; k++) add(P.g, box(0.8 + rng() * 0.6, 0.02, 0.5 + rng() * 0.4), 0xd8c070, { x: X - 4 + rng() * 8, y: Y + 0.01, z: 6.6 + rng() * 2.6, ry: rng() * 3, shadow: false });
    P.person({ id: 'construction:inspector', role: 'worker', x: X - 2.2, z: 8.2, y: Y, facing: toward(X - 2.2, 8.2, X, 5.6), chore: 'tally', woman: true, name: 'Odette', title: 'the building inspector', lines: ['I check this house against the code, not against anyone’s taste. Railings, smoke alarms, stair heights, the wiring.', 'Pass the final and I sign the certificate of occupancy. Then, and only then, a family can move in.'] });
  }
  // --- 5, staged for sale: the picket fence, beds, a cherry tree, porch chairs, the sign, the open house
  {
    const X = LOTS[4];
    for (const s of [-1, 1]) P.put(PR.fence({ len: 3.4, kind: 'rail', color: C.white, h: 0.9 }), { x: X + s * 2.75, z: 9.5, y: Y });
    for (const s of [-1, 1]) P.put(PR.flowerBed({ w: 2.4, d: 0.8, blooms: [0xe0679a, 0xf4efe2, 0xb86ad0, 0xf2c94a], color: pal.wallDark }), { x: X + s * 2.0, z: 6.9, y: Y });
    P.put(PR.tree({ kind: 'cherry', rng, h: 4.6 }), { x: X - 3.2, z: -3.5, y: Y });
    P.put(PR.tree({ kind: 'apple', rng, h: 4.0 }), { x: X + 2.6, z: -7.5, y: Y });
    P.put(PR.hedge({ len: 8, h: 1.0 }), { x: X, z: -11.2, y: Y });
    for (const x of [X - 2.2, X - 1.4]) {
      const ch = PR.chair({ color: C.white, rng });
      ch.position.set(x, Y + 0.35, 6.1);
      ch.rotation.y = 0.2;
      P.g.add(ch);
    }
    const sale = new THREE.Group();
    add(sale, box(0.08, 1.7, 0.08), C.white, { y: 0.85 });
    add(sale, box(0.9, 0.06, 0.06), C.white, { x: 0.45, y: 1.6 });
    add(sale, box(0.8, 0.55, 0.04), 0x2f5a4a, { x: 0.5, y: 1.2 });
    add(sale, box(0.6, 0.12, 0.05), C.white, { x: 0.5, y: 1.32, shadow: false });
    add(sale, box(0.5, 0.06, 0.05), C.white, { x: 0.5, y: 1.12, shadow: false });
    add(sale, box(0.8, 0.14, 0.04), C.red, { x: 0.5, y: 0.82, shadow: false }); // the rider: OPEN HOUSE
    sale.position.set(X + 3.2, Y, 9.0);
    P.g.add(sale);
    P.solid(X + 3.2, 9.0, 0.15, { y0: Y - 0.3, y1: Y + 1.8 });
    // the open-house sign out on the lane, balloons tied to it
    const a = new THREE.Group();
    for (const s of [-1, 1]) add(a, box(0.6, 0.8, 0.03), C.white, { y: 0.4, z: s * 0.12, rx: s * 0.15 });
    add(a, box(0.5, 0.12, 0.01), C.red, { y: 0.55, z: 0.14, rx: 0.15, shadow: false });
    add(a, box(0.5, 0.12, 0.01), C.red, { y: 0.55, z: -0.14, rx: -0.15, shadow: false });
    for (const [dx, c] of [[-0.2, 0xe8503a], [0.1, 0xf2c94a], [0.3, 0x3a6ab0]]) {
      add(a, cyl(0.004, 0.004, 1.0, 3), C.white, { x: dx * 0.5, y: 1.1, shadow: false });
      add(a, ball(0.14, 6, 5), c, { x: dx, y: 1.7 + dx * 0.3, shadow: false });
    }
    a.position.set(X + 0.0, Y, 11.4);
    a.rotation.y = 0.15;
    P.g.add(a);
    P.solid(X, 11.4, 0.4, { y0: Y - 0.3, y1: Y + 1.0 });
    P.person({ id: 'construction:agent', role: 'worker', x: X - 0.9, z: 7.9, y: Y, facing: toward(X - 0.9, 7.9, X + 1.6, 10.2), woman: true, chore: null, name: 'Paulette', title: 'the listing agent', lines: ['Come in, have a look around. The sign-in sheet is on the counter, and the disclosures are right beside it.', 'Price it right in the first two weeks. A house that sits gets stale, and buyers start asking what is wrong with it.', 'The seller has to tell you what they know is wrong with it. In most states that is a written form, and I have it here.'] });
    P.person({ id: 'construction:buyer-1', role: 'visitor', x: X + 1.6, z: 10.4, y: Y, facing: toward(X + 1.6, 10.4, X, 4), woman: true });
    P.person({ id: 'construction:buyer-2', role: 'visitor', x: X + 2.4, z: 10.8, y: Y, facing: toward(X + 2.4, 10.8, X, 4) });
  }
  // --- the lane: lamps, street trees and a handcart of lumber; the park: benches, trees, the plat board
  for (const x of [-80, -71, -62, -53, -44]) P.put(PR.lampPost({ h: 3.2, color: C.iron }), { x, z: 17.2, y: Y });
  P.put(PR.handcart({ load: 'crates', colors: cloth }), { x: -64, z: 12.4, y: Y, ry: 1.2 });
  for (const [x, z, kind] of [[-78, 22, 'maple'], [-68, 27, 'oak'], [-56, 21.5, 'maple'], [-46, 27, 'oak'], [-40, 21, 'birch'], [-82, 28.6, 'birch']]) P.put(PR.tree({ kind, rng }), { x, z, y: Y });
  for (const [x, z, ry] of [[-72, 21, Math.PI], [-62, 21, Math.PI], [-50, 25, 0]]) P.put(PR.bench({ len: 1.8, back: true, color: pal.wood }), { x, z, y: Y, ry });
  P.put(PR.flowerBed({ w: 4, d: 1.2, blooms: [0xe07a3a, 0xf2c94a, 0xb86ad0] }), { x: -60, z: 27.6, y: Y });
  // the plat: the street's own lots drawn on a board in the park
  const plat = new THREE.Group();
  for (const x of [-1.1, 1.1]) add(plat, box(0.12, 2.0, 0.12), pal.woodDark, { x, y: 1.0 });
  add(plat, box(2.4, 1.3, 0.08), pal.woodDark, { y: 1.45 });
  add(plat, box(2.24, 1.14, 0.02), 0xeae4d0, { y: 1.45, z: 0.05, shadow: false });
  for (let k = 0; k < 5; k++) {
    add(plat, box(0.38, 0.5, 0.008), k === 3 ? 0xd8c070 : 0xd0dcc8, { x: -0.86 + k * 0.43, y: 1.6, z: 0.065, shadow: false });
    add(plat, box(0.38, 0.012, 0.01), C.ink, { x: -0.86 + k * 0.43, y: 1.35, z: 0.066, shadow: false });
  }
  add(plat, box(2.1, 0.16, 0.008), 0x8a8a86, { y: 1.18, z: 0.065, shadow: false }); // the lane
  add(plat, box(0.6, 0.06, 0.01), C.ink, { y: 1.92, z: 0.065, shadow: false });
  plat.position.set(-66, Y, 19.2);
  P.g.add(plat);
  P.block([-67.3, -64.7, 19.05, 19.35], { y0: Y - 0.3, y1: Y + 2.2 });
  P.exhibit({ x: -66, z: 20.6, y: Y, label: 'the plat', title: 'The Plat', text: 'A plat is a map that divides a tract of land into lots, streets and easements. Once the city approves and records it, a lot can be sold by its number, such as Lot 4, Block 2, instead of a long description of its bounds.' });
  // the back strip: a row of maples, a builder's shed
  for (const x of [-82, -70, -58, -46]) P.put(PR.tree({ kind: 'maple', rng, h: 5.2 }), { x, z: -16, y: Y });
}

// a stage's plaque: a numbered disk on a short post
function plaque(P, x, z, y, n) {
  const g = new THREE.Group();
  add(g, box(0.12, 1.0, 0.12), C.oakDark, { y: 0.5 });
  add(g, box(0.6, 0.45, 0.06), 0x2c3e4e, { y: 1.15, z: 0.04 });
  add(g, cyl(0.15, 0.15, 0.02, 12), C.safety, { x: -0.14, y: 1.15, z: 0.08, rx: HALF, shadow: false });
  for (let k = 0; k < n; k++) add(g, box(0.02, 0.1, 0.01), C.white, { x: -0.18 + k * 0.025, y: 1.15, z: 0.095, shadow: false }); // its tally of stages
  for (let k = 0; k < 2; k++) add(g, box(0.22, 0.025, 0.01), C.white, { x: 0.12, y: 1.2 - k * 0.08, z: 0.075, shadow: false });
  g.position.set(x, y, z);
  P.g.add(g);
  P.solid(x, z, 0.15, { y0: y - 0.3, y1: y + 1.4 });
}

// ======================================================================================
// THE NORTH TERRACE
// ======================================================================================

function workingYard(P, rng, pal, cloth) {
  const Y = 4.5;
  // the house frame going up
  const f = yardFrame();
  f.group.position.set(-20, Y, -38.5);
  P.g.add(f.group);
  P.block([-20 - f.w / 2, -20 + f.w / 2, -38.5 - f.d / 2, -38.5 + f.d / 2 + 1.7], { y0: Y - 0.3, y1: Y + 3.2 });
  P.person({ id: 'construction:foreman', role: 'worker', x: -15.2, z: -34.2, y: Y, facing: toward(-15.2, -34.2, -20, -36), chore: 'oversee', name: 'Gus', title: 'the framing foreman', lines: ['Walls get framed flat on the deck, then six of us tip them up. Brace it the moment it stands: wind does not wait.', 'Crown up: every stud has a slight bow, and we turn them all the same way so the wall comes out straight.'] });
  P.person({ id: 'construction:carpenter', role: 'worker', x: -24.6, z: -34.6, y: Y, facing: toward(-24.6, -34.6, -22, -36.4), chore: 'hammer' });
  P.exhibit({ x: -14.4, z: -36.8, y: Y, label: 'the lumber stack', title: 'The Lumber Stack', text: 'Lumber is stacked with thin strips called stickers between the layers, so air can move through and the wood dries evenly. Wood shrinks as it dries, mostly across the grain and hardly at all along it.' });
  P.put(PR.timberStack({ len: 4, n: 5, rows: 3, color: C.lumber }), { x: -12.4, z: -38.4, y: Y, ry: HALF });
  for (let k = 0; k < 3; k++) add(P.g, box(0.04, 0.02, 3.6), C.lumberDark, { x: -12.4 - 0.4 + k * 0.4, y: Y + 0.28 + k * 0.0, z: -38.4, shadow: false });
  P.put(PR.brickStack({ w: 1.2, d: 0.9, h: 0.8 }), { x: -26.4, z: -43.6, y: Y });
  P.put(PR.brickStack({ w: 1.2, d: 0.9, h: 0.6 }), { x: -24.8, z: -43.8, y: Y });
  P.put(PR.sawhorse({ w: 1.2, work: true, color: C.lumberDark }), { x: -9.2, z: -33.4, y: Y, ry: 0.3 });
  const mx = mixer();
  mx.position.set(-8.6, Y, -42.6);
  mx.rotation.y = 0.5;
  P.g.add(mx);
  P.solid(-8.6, -42.6, 0.7, { y0: Y - 0.3, y1: Y + 1.6 });
  const wb = wheelbarrow();
  wb.position.set(-10.2, Y, -41.2);
  wb.rotation.y = 2.2;
  P.g.add(wb);
  P.solid(-10.2, -41.2, 0.5, { y0: Y - 0.3, y1: Y + 0.9 });
  // the testing gantry, an I-beam under load
  const tg = testGantry(cloth);
  tg.group.position.set(20, Y, -38.5);
  P.g.add(tg.group);
  for (const x of tg.legs) P.block([20 + x - 0.45, 20 + x + 0.45, -39.1, -37.9], { y0: Y - 0.3, y1: Y + 5.4 });
  P.block([17.6, 22.4, -38.8, -38.2], { y0: Y - 0.3, y1: Y + 1.5 });
  P.exhibit({ x: 20, z: -35.6, y: Y, label: 'the testing gantry', title: 'The I-Beam', text: 'An I-beam puts most of its steel in the top and bottom flanges, where bending pushes and pulls hardest, and little in the web between them. That shape is very stiff for its weight, which is why steel beams look like this.' });
  P.person({ id: 'construction:tester', role: 'worker', x: 24.2, z: -36.2, y: Y, facing: toward(24.2, -36.2, 20.4, -38.2), chore: 'tally', woman: true, name: 'Priya', title: 'the structures student', lines: ['We load the beam a little at a time and read the dial. Sag goes up in a straight line, until suddenly it does not.', 'Codes design a floor beam to bend no more than its span over 360. You would feel more than that underfoot.'] });
  // survey stakes, flagged in orange, with their string lines across the yard
  const g = new THREE.Group();
  const corners = [[-28, -32], [-12, -32], [-12, -44], [-28, -44]];
  for (const [x, z] of corners) stake(g, x, z, Y, 0.6);
  for (let k = 0; k < 4; k++) {
    const [ax, az] = corners[k];
    const [bx, bz] = corners[(k + 1) % 4];
    stringLine(g, [ax, Y + 0.45, az], [bx, Y + 0.45, bz]);
  }
  for (const [x, z] of [[10, -32], [27, -32], [27, -44], [10, -44], [8, -40]]) stake(g, x, z, Y, 0.6, rng() * 3);
  P.g.add(g);
  // a site trailer for the yard's plans, with a bench outside
  const tr = new THREE.Group();
  add(tr, box(5.2, 2.5, 2.4), 0xe8e4d8, { y: 1.65 });
  add(tr, box(5.4, 0.12, 2.6), 0x8a8e92, { y: 2.96 });
  add(tr, box(5.2, 0.4, 2.3), C.iron, { y: 0.2 });
  add(tr, box(0.9, 2.0, 0.06), 0x3a6a8a, { x: 1.4, y: 1.4, z: 1.22 });
  for (const x of [-1.4, -0.2]) add(tr, box(0.9, 0.7, 0.06), C.glass, { x, y: 2.0, z: 1.22, shadow: false });
  add(tr, box(1.6, 0.3, 0.9), C.lumberDark, { x: 1.4, y: 0.25, z: 1.7 });
  tr.position.set(24.5, Y, -44.6);
  P.g.add(tr);
  P.block([21.8, 27.2, -46, -43.2], { y0: Y - 0.3, y1: Y + 3.1, sight: true });
  for (const [x, z] of [[-6, -31.5], [6, -31.5], [-6, -44], [6, -44]]) P.put(PR.lampPost({ h: 3.4, color: C.iron }), { x, z, y: Y });
  P.put(PR.bannerPole({ h: 5, device: 'chevron', colors: cloth }), { x: -13.6, z: -45.2, y: Y });
  P.put(PR.bannerPole({ h: 5, device: 'chevron', colors: cloth }), { x: 13.6, z: -45.2, y: Y });
}

function surveyorsField(P, rng, pal) {
  const Y = 4.5;
  // the theodolite on its tripod, the surveyor at it, sighting across to a range pole
  P.put(PR.instrumentStand({ kind: 'theodolite', color: C.yellow }), { x: -44.6, z: -47, y: Y, ry: toward(-44.6, -47, -55, -36) });
  P.person({ id: 'construction:surveyor', role: 'worker', x: -43.7, z: -47.8, y: Y, facing: toward(-43.7, -47.8, -55, -36), chore: 'tally', name: 'Wendell', title: 'the land surveyor', lines: ['A boundary is where the deed says it is, not where the fence is. Half my work is telling neighbors the difference.', 'I close every traverse back on the point I started from. If the angles do not add up, nobody builds on my numbers.'] });
  P.exhibit({ x: -44.6, z: -44.6, y: Y, label: 'the theodolite', title: 'The Theodolite', text: 'A theodolite measures angles, level and up-and-down, with a telescope that turns on two marked circles. From one measured baseline and enough angles, surveyors work out every other distance by triangulation; whole countries were mapped that way.' });
  const g = new THREE.Group();
  rangePole(g, -55, -36, Y, 2.0);
  rangePole(g, -36, -58, Y, 2.0);
  rangePole(g, -58, -58, Y, 2.0);
  // a level and its rod, a student holding the rod
  const lv = levelTripod();
  lv.position.set(-38, Y, -38);
  lv.rotation.y = toward(-38, -38, -52, -40);
  g.add(lv);
  const rod = new THREE.Group();
  for (let k = 0; k < 10; k++) add(rod, box(0.09, 0.3, 0.03), k % 2 ? C.white : C.red, { y: 0.15 + k * 0.3 });
  rod.position.set(-52, Y, -40.2);
  rod.rotation.y = toward(-52, -40.2, -38, -38);
  g.add(rod);
  // a staked lot with its string lines, and the surveyor's chain laid out along one side
  const lot = [[-58, -44], [-48, -44], [-48, -54], [-58, -54]];
  for (const [x, z] of lot) stake(g, x, z, Y, 0.6);
  for (let k = 0; k < 4; k++) stringLine(g, [lot[k][0], Y + 0.45, lot[k][1]], [lot[(k + 1) % 4][0], Y + 0.45, lot[(k + 1) % 4][1]]);
  for (let k = 0; k < 40; k++) add(g, box(0.25, 0.02, 0.03), C.iron, { x: -57.8 + k * 0.25, y: Y + 0.02, z: -54.4, ry: (k % 2) * 0.2, shadow: false });
  // the benchmark: a brass disk set in a concrete post
  add(g, cyl(0.25, 0.3, 0.25, 10), C.concrete, { x: -40, y: Y + 0.12, z: -56 });
  add(g, cyl(0.09, 0.09, 0.02, 12), C.brass, { x: -40, y: Y + 0.255, z: -56 });
  P.g.add(g);
  P.solid(-38, -38, 0.5, { y0: Y - 0.3, y1: Y + 1.6 });
  P.solid(-52, -40.2, 0.2, { y0: Y - 0.3, y1: Y + 3.0 });
  for (const [x, z] of [[-55, -36], [-36, -58], [-58, -58]]) P.solid(x, z, 0.12, { y0: Y - 0.3, y1: Y + 2 });
  P.solid(-40, -56, 0.35, { y0: Y - 0.3, y1: Y + 0.5 });
  P.exhibit({ x: -40, z: -54.4, y: Y, label: 'the benchmark', title: 'The Benchmark', text: 'A benchmark is a brass disk set in rock or concrete whose height above sea level is known exactly. Surveyors start from one to measure every other height, and the United States has hundreds of thousands of them.' });
  P.person({ id: 'construction:rodman', role: 'student', x: -52.6, z: -40.6, y: Y, facing: toward(-52.6, -40.6, -38, -38), chore: null, woman: true });
  P.person({ id: 'construction:levelman', role: 'student', x: -37.2, z: -38.6, y: Y, facing: toward(-37.2, -38.6, -52, -40), chore: 'tally' });
  // the field table under its awning, oaks round the field's edge
  P.put(PR.awning({ w: 2.8, d: 1.8, h: 2.3, color: 0xd8cfae }), { x: -56.5, z: -33.4, y: Y, ry: Math.PI, solid: false });
  P.put(PR.table({ w: 1.6, d: 0.8, color: pal.wood }), { x: -56.5, z: -33.6, y: Y });
  P.put(PR.instrumentStand({ kind: 'level', color: C.yellow }), { x: -54.2, z: -33.0, y: Y });
  for (const [x, z] of [[-60, -61], [-50, -62], [-34, -62], [-60, -40], [-33, -35]]) P.put(PR.tree({ kind: 'oak', rng, h: 6 }), { x, z, y: Y });
}

function towerAndCrane(P, rng, pal, cloth) {
  const Y = 4.5;
  const TX = 48;
  const TZ = -50;
  const t = risingTower(pal, rng);
  t.group.position.set(TX, Y, TZ);
  P.g.add(t.group);
  P.block([TX - 4.2, TX + 4.2, TZ - 4.2, TZ + 4.2], { y0: Y - 0.3, y1: Y + t.height, sight: true });
  // the scaffold on the west face, its deck where the crane sets its stone, the mason waiting on it
  const deckY = Y + 5.75;
  const sc = new THREE.Group();
  for (const x of [41.4, 43.7]) for (const z of [TZ - 2.2, TZ, TZ + 2.2]) add(sc, box(0.08, deckY - Y + 1.2, 0.08), C.steel, { x, y: (deckY - Y + 1.2) / 2, z });
  for (const y of [1.5, 3.2, deckY - Y]) {
    for (const x of [41.4, 43.7]) add(sc, box(0.06, 0.06, 4.5), C.steel, { x, y, z: TZ });
    for (const z of [TZ - 2.2, TZ, TZ + 2.2]) add(sc, box(2.4, 0.06, 0.06), C.steel, { x: 42.55, y, z });
  }
  add(sc, box(2.4, 0.08, 4.5), C.lumber, { x: 42.55, y: deckY - Y - 0.04, z: TZ });
  add(sc, box(0.05, 0.05, 4.5), C.safety, { x: 41.4, y: deckY - Y + 1.0, z: TZ, shadow: false });
  for (let k = 0; k < 3; k++) bar(sc, [41.4, 0.1 + k * 1.6, TZ - 2.2], [41.4, 1.6 + k * 1.6, TZ + 2.2], 0.04, C.steel, { seg: 4, shadow: false });
  sc.position.y = Y;
  P.g.add(sc);
  P.block([41.2, 44, TZ - 2.4, TZ + 2.4], { y0: Y - 0.3, y1: deckY + 1.3 });
  P.person({ id: 'construction:mason', role: 'worker', x: 42.0, z: TZ - 1.4, y: deckY, facing: toward(42, TZ - 1.4, 43.0, TZ), chore: 'reach', solid: false });
  for (let k = 0; k < 3; k++) add(P.g, box(1.0, 0.6, 0.7), tone(C.stone, 0.95 + k * 0.03), { x: 42.4, y: deckY + 0.3, z: TZ + 0.9 + k * 0.0 + (k - 1) * 0.0, ry: 0 }); // the stones landed so far
  P.exhibit({ x: 46, z: -43.4, y: Y, label: 'the rising tower', title: 'The Topping-Out', text: 'When the last beam goes on at the top of a building, the builders hold a topping-out: they hoist a small evergreen tree to the highest point, a custom hundreds of years old. The fir on this tower is waiting for its day.' });

  // the treadwheel crane: it lifts a stone off the pile, swings it to the scaffold and sets it down
  const CX = 35.8;
  const CZ = -50;
  const cr = treadwheelCrane(rng);
  cr.base.position.set(CX, Y, CZ);
  P.g.add(cr.base);
  P.block([CX - 2.1, CX + 2.1, CZ - 2.1, CZ + 2.1], { y0: Y - 0.3, y1: Y + 2.6 });
  const hook = new THREE.Group();
  add(hook, new THREE.TorusGeometry(0.12, 0.03, 4, 8, Math.PI * 1.5), C.iron, { rz: 0.8 });
  add(hook, box(0.12, 0.25, 0.12), C.iron, { y: 0.2 });
  hook.position.set(0, 0, cr.tip.z);
  cr.slew.add(hook);
  const live = new THREE.Group();
  live.add(cr.slew);
  P.live(live, { x: CX, y: Y, z: CZ, ry: 0 });
  // the pile it lifts from (in the jib's reach when it looks south)
  for (let k = 0; k < 5; k++) add(P.g, box(1.0, 0.6, 0.7), tone(C.stone, 0.92 + rng() * 0.1), { x: CX - 1.6 + (k % 3) * 1.1, y: Y + 0.3 + Math.floor(k / 3) * 0.6, z: CZ + cr.tip.z + 1.6 - (k % 2) * 0.1, ry: (rng() - 0.5) * 0.2 });
  P.block([CX - 2.2, CX + 1.8, CZ + cr.tip.z + 1.1, CZ + cr.tip.z + 2.1], { y0: Y - 0.3, y1: Y + 1.3 });
  const lowY = -2.4 + 0.0; // the stone resting on the ground under the jib's head (the slew's own frame)
  const deckLocal = deckY - Y - 2.4;
  const highY = cr.tip.y - 2.6;
  const cycle = 22;
  const ease = (a) => a * a * (3 - 2 * a);
  const lerp = (a, b, k) => a + (b - a) * ease(Math.min(1, Math.max(0, k)));
  let last = null;
  const set = (slew, hookY, loaded) => {
    cr.slew.rotation.y = slew;
    cr.load.visible = loaded;
    cr.load.position.y = hookY - 0.85;
    hook.position.y = hookY;
    cr.rope.position.y = hookY + 0.2;
    cr.rope.scale.y = Math.max(0.05, cr.tip.y - hookY - 0.2);
    if (last !== null) cr.wheel.rotation.x += (hookY - last) * 0.9;
    last = hookY;
  };
  // the stone lies on the ground before the pile, the hook coming down to it
  const S = Math.PI / 2;
  P.animate((dt, time) => {
    const t = time % cycle;
    if (t < 3) set(0, lerp(lowY + 0.85, highY, t / 3), true); // lift
    else if (t < 7) set(lerp(0, S, (t - 3) / 4), highY, true); // swing to the tower
    else if (t < 10) set(S, lerp(highY, deckLocal + 0.85, (t - 7) / 3), true); // set it down on the scaffold
    else if (t < 11) set(S, deckLocal + 0.85, t < 10.5); // unhook
    else if (t < 13) set(S, lerp(deckLocal + 0.85, highY, (t - 11) / 2), false);
    else if (t < 17) set(lerp(S, 0, (t - 13) / 4), highY, false); // swing back
    else if (t < 20) set(0, lerp(highY, lowY + 0.85, (t - 17) / 3), false); // down to the next stone
    else set(0, lowY + 0.85, t > 21); // hook it on
  });
  P.exhibit({ x: 31.4, z: -46.4, y: Y, label: 'the treadwheel crane', title: 'The Treadwheel Crane', text: 'Roman builders lifted stone with cranes like this: workers walked inside the wheel while ropes and pulleys multiplied their pull. The same machine raised the great cathedrals of Europe, and a few old treadwheels still survive in church towers.' });
  P.person({ id: 'construction:rigger', role: 'worker', x: 32.0, z: -44.2, y: Y, facing: toward(32, -44.2, CX, CZ + cr.tip.z), chore: 'oversee', name: 'Hal', title: 'the rigger', lines: ['Nobody stands under the load. Not for a second, not even when it is nearly down.', 'The stone is gripped by a lewis: a dovetailed iron wedge fixed into a hole cut in its top. Pull up and it locks tighter.'] });
  // a site office and the safety board by the tower
  const board = new THREE.Group();
  for (const x of [-0.9, 0.9]) add(board, box(0.1, 2.0, 0.1), C.oakDark, { x, y: 1.0 });
  add(board, box(2.1, 1.0, 0.06), C.white, { y: 1.5 });
  add(board, box(1.9, 0.18, 0.02), C.safety, { y: 1.85, z: 0.04, shadow: false });
  for (let k = 0; k < 4; k++) add(board, cyl(0.1, 0.1, 0.02, 8), [0x3a6ab0, C.yellow, C.red, 0x3a8a4a][k], { x: -0.6 + k * 0.4, y: 1.4, z: 0.04, rx: HALF, shadow: false });
  board.position.set(56, Y, -40.2);
  P.g.add(board);
  P.block([54.9, 57.1, -40.35, -40.05], { y0: Y - 0.3, y1: Y + 2.1 });
  for (const [x, z] of [[33, -33], [60, -33], [60, -60]]) P.put(PR.lampPost({ h: 3.4, color: C.iron }), { x, z, y: Y });
  P.put(PR.brickStack({ w: 1.2, d: 0.9, h: 0.8 }), { x: 55.4, z: -45, y: Y });
  P.put(PR.timberStack({ len: 4, n: 4, rows: 3, color: C.lumber }), { x: 56.6, z: -57, y: Y, ry: HALF });
}

function quarry(P, rng, pal, cloth) {
  const Y = 8.5;
  // the cut face of the rock behind the ledge: stepped benches, drill lines down them
  const g = new THREE.Group();
  for (let k = 0; k < 4; k++) {
    const z0 = -86 - k * 2.2;
    const y1 = Y + 3 + k * 3.2;
    add(g, hull([[34 + k * 0.6, Y - 1, z0], [62, Y - 1, z0], [34 + k * 0.6, y1, z0], [62, y1, z0], [34 + k * 0.6, Y - 1, z0 - 2.4], [62, Y - 1, z0 - 2.4], [34 + k * 0.6, y1 + 0.5, z0 - 2.4], [62, y1 + 0.5, z0 - 2.4]]), tone(pal.rock, 0.95 + k * 0.03));
    for (let x = 36 + k; x < 61; x += 1.1) add(g, box(0.05, 2.6, 0.04), pal.rockDark, { x, y: y1 - 1.4, z: z0 + 0.02, shadow: false });
  }
  P.g.add(g);
  P.block([34, 62, -96, -86], { y0: Y - 1, y1: Y + 14, sight: true });
  // cut blocks stacked on the ledge, plugs and feathers in a block half split
  for (let k = 0; k < 7; k++) add(P.g, box(1.4, 0.8, 0.9), tone(C.stone, 0.9 + rng() * 0.12), { x: 37 + (k % 4) * 1.5, y: Y + 0.4 + Math.floor(k / 4) * 0.8, z: -80 + (k % 2) * 0.1, ry: (rng() - 0.5) * 0.1 });
  P.block([36.2, 42.6, -80.6, -79.4], { y0: Y - 0.3, y1: Y + 1.7 });
  const big = new THREE.Group();
  add(big, box(2.6, 1.3, 1.5), C.stone, { y: 0.65 });
  for (let k = 0; k < 6; k++) {
    add(big, box(0.04, 0.2, 0.08), C.iron, { x: -1.0 + k * 0.4, y: 1.38, z: -0.05 });
    add(big, box(0.06, 0.25, 0.04), C.steel, { x: -1.0 + k * 0.4, y: 1.42, z: 0.0 });
  }
  add(big, box(2.4, 1.2, 0.02), tone(C.stone, 0.75), { y: 0.62, z: 0.0, shadow: false }); // the crack opening
  big.position.set(47, Y, -77.2);
  P.g.add(big);
  P.block([45.6, 48.4, -78.0, -76.4], { y0: Y - 0.3, y1: Y + 1.6 });
  P.exhibit({ x: 47, z: -75.2, y: Y, label: 'the plugs and feathers', title: 'Plugs and Feathers', text: 'To split stone, quarrymen drill a line of holes, slip two iron feathers into each, and drive a wedge called a plug between them. Tapped in turn down the line, the wedges split the block cleanly along the holes.' });
  P.person({ id: 'construction:quarryman', role: 'worker', x: 48.4, z: -75.8, y: Y, facing: toward(48.4, -75.8, 47, -77.2), chore: 'hammer', name: 'Bram', title: 'the quarryman', lines: ['Listen to the stone. A clean ring means it is sound; a dull note means a crack you cannot see.', 'Every block is marked with the bed it lay in. Set it in the wall the way it lay in the ground and it will outlast us all.'] });
  const d = derrick();
  d.position.set(28, Y, -80);
  d.rotation.y = 0.9;
  P.g.add(d);
  P.solid(28, -80, 0.7, { y0: Y - 0.3, y1: Y + 9 });
  // the water tower over it all
  const wt = waterTower(pal, cloth);
  wt.group.position.set(55, Y, -78.6);
  P.g.add(wt.group);
  for (const l of wt.legs) P.solid(55 + l.x, -78.6 + l.z, 0.6, { y0: Y - 0.3, y1: Y + 12 });
  P.solid(55, -78.6, 0.6, { y0: Y - 0.3, y1: Y + 12 });
  P.exhibit({ x: 49.6, z: -73.4, y: Y, label: 'the water tower', title: 'The Water Tower', text: 'A water tower stores water high up so that gravity supplies the pressure: every 2.31 feet of height adds one pound per square inch at the tap. Pumps fill it at night, when few people use water, and it carries the town through the morning rush.' });
  for (const [x, z] of [[22, -74], [32, -73]]) P.put(PR.lampPost({ h: 3.2, color: C.iron }), { x, z, y: Y });
}

// ======================================================================================
// THE EAST TERRACE
// ======================================================================================

// The Model City court: a grid of blocks in the land-use colours, a river painted down one street, parks and a
// civic dome; at the scale of a floor, to walk through
function modelCity(P, rng, pal) {
  const Y = -1;
  const g = new THREE.Group();
  // the river down the middle street, its bridges at the crossings
  add(g, box(1.6, 0.03, 20), C.water, { x: 50, y: Y + 0.015, z: -4, shadow: false });
  for (const z of [-10, -6, -2, 2]) add(g, box(1.8, 0.04, 1.6), pal.wallLight, { x: 50, y: Y + 0.03, z, shadow: false });
  const ZONES = ['res', 'com', 'ind', 'park', 'civic'];
  const plan = [
    ['res', 'res', 'com', 'ind'],
    ['res', 'com', 'com', 'ind'],
    ['park', 'com', 'civic', 'res'],
    ['res', 'res', 'com', 'res'],
    ['park', 'park', 'park', 'park'],
  ];
  plan.forEach((row, j) => row.forEach((zone, i) => {
    const x = 44 + 4 * i;
    const z = -12 + 4 * j;
    add(g, box(2.4, 0.05, 2.4), C[zone], { x, y: Y + 0.025, z, shadow: false });
    if (zone === 'park') {
      add(g, box(2.2, 0.06, 2.2), tone(C.park, 0.9), { x, y: Y + 0.03, z, shadow: false });
      for (let k = 0; k < 3; k++) add(g, ball(0.32, 6, 4), 0x3f7a3a, { x: x - 0.7 + k * 0.7, y: Y + 0.5, z: z + (k % 2 ? 0.5 : -0.4) });
      return;
    }
    const tall = zone === 'com' ? 1.0 + rng() * 1.2 : zone === 'ind' ? 0.8 : zone === 'civic' ? 0.9 : 0.5 + rng() * 0.3;
    if (zone === 'res') {
      for (const [dx, dz] of [[-0.55, -0.55], [0.55, -0.55], [-0.55, 0.55], [0.55, 0.55]]) {
        add(g, box(0.8, tall, 0.8), tone(0xf0e2b0, 0.95 + rng() * 0.1), { x: x + dx, y: Y + tall / 2, z: z + dz });
        add(g, hull([[x + dx - 0.45, Y + tall, z + dz - 0.45], [x + dx + 0.45, Y + tall, z + dz - 0.45], [x + dx - 0.45, Y + tall, z + dz + 0.45], [x + dx + 0.45, Y + tall, z + dz + 0.45], [x + dx, Y + tall + 0.35, z + dz - 0.45], [x + dx, Y + tall + 0.35, z + dz + 0.45]]), C.res);
      }
    } else if (zone === 'com') {
      add(g, box(2.0, tall, 2.0), tone(0xe8b0a0, 0.95 + rng() * 0.1), { x, y: Y + tall / 2, z });
      add(g, box(2.1, 0.1, 2.1), C.com, { x, y: Y + tall + 0.05, z });
      for (let k = 0; k < 3; k++) add(g, box(2.02, 0.05, 2.02), tone(C.glass, 0.8), { x, y: Y + 0.3 + k * (tall / 3), z, shadow: false });
    } else if (zone === 'ind') {
      add(g, box(2.1, tall, 1.6), tone(0xc8b8e0, 0.95), { x, y: Y + tall / 2, z });
      for (let k = 0; k < 3; k++) add(g, hull([[x - 1.05 + k * 0.7, Y + tall, z - 0.8], [x - 1.05 + k * 0.7, Y + tall, z + 0.8], [x - 1.05 + k * 0.7, Y + tall + 0.35, z - 0.8], [x - 1.05 + k * 0.7, Y + tall + 0.35, z + 0.8], [x - 0.35 + k * 0.7, Y + tall, z - 0.8], [x - 0.35 + k * 0.7, Y + tall, z + 0.8]]), C.ind);
      add(g, cyl(0.15, 0.18, 1.6, 6), 0x8a7a9a, { x: x + 0.7, y: Y + 0.8, z: z + 0.6 });
    } else {
      add(g, box(2.0, tall, 2.0), tone(0xd0dcf0, 1.0), { x, y: Y + tall / 2, z });
      add(g, new THREE.SphereGeometry(0.75, 10, 5, 0, Math.PI * 2, 0, HALF), C.civic, { x, y: Y + tall, z });
      for (let k = 0; k < 4; k++) add(g, cyl(0.08, 0.08, tall, 6), C.white, { x: x - 0.75 + k * 0.5, y: Y + tall / 2, z: z + 1.08 });
    }
    P.block([x - 1.2, x + 1.2, z - 1.2, z + 1.2], { y0: Y - 0.3, y1: Y + 1.75 });
  }));
  // the court's lamps at its corners, the street names on little posts
  P.g.add(g);
  for (const [x, z] of [[42.8, -13.2], [57.2, -13.2], [42.8, 5.2], [57.2, 5.2]]) P.put(PR.lampPost({ h: 2.6, color: C.iron }), { x, z, y: Y });
  P.exhibit({ x: 44.6, z: 8.2, y: 1.5, label: 'the Model City', title: 'The Model City', text: 'This court is a city at the scale of a floor, colored the way planners color land-use maps: yellow for homes, red for shops and offices, purple for industry, green for parks and blue for public buildings. Walk it, and see how far each home is from a shop.' });
  P.person({ id: 'construction:planner', role: 'worker', x: 46.0, z: -1.9, y: Y, facing: toward(46, -1.9, 52, -4), chore: 'oversee', woman: false, name: 'Teodor', title: 'the planning student', lines: ['Stand on any yellow block and count the streets to the nearest red one. More than ten minutes on foot and people drive.', 'We move one block at a time and watch what changes. A city is never finished; it is only ever revised.'] });
  P.person({ id: 'construction:city-kid', role: 'student', x: 54.0, z: 0.9, y: Y, facing: toward(54, 0.9, 52, -2), chore: 'setdown', woman: true });
}

function eastGarden(P, rng, pal, cloth) {
  const Y = 1.5;
  // the rain garden: a planted dip of dark soil, reeds and stones, a sheet of rainwater in its low end
  const g = new THREE.Group();
  add(g, cyl(2.8, 2.8, 0.04, 16), 0x4a3a2a, { x: 50, y: Y + 0.02, z: 17, shadow: false });
  add(g, cyl(1.4, 1.4, 0.05, 14), 0x6aaad0, { x: 50.6, y: Y + 0.03, z: 17.6, shadow: false });
  for (let k = 0; k < 18; k++) {
    const a = (k / 18) * Math.PI * 2;
    const r = 1.8 + rng() * 0.8;
    add(g, cone(0.12, 0.8 + rng() * 0.6, 4), [0x5f8a4a, 0x7aa05a, 0x8a9a4a][k % 3], { x: 50 + Math.cos(a) * r, y: Y + 0.45, z: 17 + Math.sin(a) * r, shadow: false });
    if (k % 3 === 0) add(g, ball(0.12, 5, 3), [0xb86ad0, 0xf2c94a, 0xe0679a][k % 3], { x: 50 + Math.cos(a) * r, y: Y + 1.0, z: 17 + Math.sin(a) * r, shadow: false });
  }
  for (let k = 0; k < 6; k++) add(g, new THREE.DodecahedronGeometry(0.25 + rng() * 0.15, 0), 0x9a968c, { x: 48 + rng() * 4, y: Y + 0.12, z: 15 + rng() * 4 });
  P.g.add(g);
  P.solid(50, 17, 2.7, { y0: Y - 0.3, y1: Y + 1.4 });
  P.exhibit({ x: 50, z: 12.6, y: Y, label: 'the rain garden', title: 'The Rain Garden', text: 'A rain garden is a shallow planted dip that catches the water running off roofs and paving and lets it soak into the ground instead of rushing to the storm drains. Its plants are chosen to stand both soaked roots and dry spells.' });
  for (const [x, z] of [[44.5, 13], [44.5, 22], [55.6, 13], [55.6, 22], [44.4, 28], [55.6, 28]]) P.put(PR.tree({ kind: 'birch', rng, h: 5 }), { x, z, y: Y });
  for (const [x, z, ry] of [[50, 22.4, Math.PI], [50, 27.4, Math.PI]]) P.put(PR.bench({ len: 1.8, back: true, color: pal.wood }), { x, z, y: Y, ry });
  // the fountain south of the Sawtooth, and the walk to the east bridge
  P.put(PR.fountain({ r: 1.8, tiers: 1, color: pal.wallLight }), { x: 66, z: 21 });
  P.exhibit({ x: 66, z: 17.6, y: Y, label: 'the sawtooth roof', title: 'The Sawtooth Roof', text: 'A sawtooth roof turns its glass to the north, away from the direct sun: the light that comes in is soft and even all day, with no glare or hard shadows. Factories used it first, and drafting rooms and studios soon followed.' });
  for (const [x, z] of [[60, 14], [72, 14], [60, 28], [72, 28], [80, 16], [40, 26], [40, -18]]) P.put(PR.lampPost({ h: 3.3, color: C.iron }), { x, z, y: Y });
  for (const [x, z] of [[76, 26], [62, 27]]) P.put(PR.tree({ kind: 'maple', rng, h: 5.4 }), { x, z, y: Y });
  P.put(PR.flowerBed({ w: 5, d: 1.2, blooms: [0xe07a3a, 0xf2c94a, 0xf4efe2] }), { x: 72, z: 18.6, y: Y });
  P.put(PR.bench({ len: 1.8, back: true, color: pal.wood }), { x: 72, z: 25, y: Y, ry: Math.PI });
  P.person({ id: 'construction:studio-student', role: 'student', x: 61.0, z: 18.6, y: Y, facing: toward(61, 18.6, 66, 21), woman: true, chore: null, name: 'Maeve', title: 'a drafting student', lines: ['I come out here to look at the light on the glass. The north light never changes much, which is the whole point.', 'Critique is at four. I have redrawn my stair three times since lunch.'] });
}
