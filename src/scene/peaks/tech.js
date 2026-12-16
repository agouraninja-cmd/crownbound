import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { mesh, hull, tone } from '../meshUtils.js';
import { daylight } from '../daylight.js';
import * as CAT from '../../school/catalogue.js';
import { createPeak, glowing, halo, hallsOf } from './kit.js';
import * as PR from './props.js';

// COPPERCROWN — the Tech Campus (the reference peak: every other peak is built the way this one is; see
// spec/KIT-GUIDE.md). Red-brown rock, copper and brass, verdigris roofs, glass.
//
//                      north garden (lawn, the look-out over the far fells)          y 4.5
//        [ Hall of Computer Science ]                        [ the Lattice + its crystal spire ]
//                      ─────────── the north steps ───────────
//   west terrace y 1.5          the plaza y 0: the brass orrery            east terrace y 1.5
//   the robotics yard ◄ bridge  the bookcase under its awning   bridge ► the Coilworks + spark tower
//   the Foundry + its chimney                                            the Slate Vault in its rock
//   the engine on its stand          ─── the dock steps ───
//                               the dock pad y −3: the counselor, the blimp's stage (south)
//
// x runs east, z south (north is −z). Every hall the catalogue gives the campus is placed; every lab room
// is furnished for its kind (servers, network, data, ai, circuits, logic, cleanroom, workshop) in the
// ROOM FRAME (u from the board wall, v from the front wall — hallkit.js). Moving things: the orrery, the
// robot arm, the coil tower's sparks and the engine's flywheel (P.live / props' parts + P.animate).

const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
const cyl = (rt, rb, h, seg = 8) => new THREE.CylinderGeometry(rt, rb, h, seg);
const ball = (r, w = 8, h = 6) => new THREE.SphereGeometry(r, w, h);
const gem = (r) => new THREE.OctahedronGeometry(r, 0);
const hoop = (r, tube, seg = 16, sides = 4) => new THREE.TorusGeometry(r, tube, sides, seg);
const HALF = Math.PI / 2;

// the peak's metals and lights
const COPPER = 0xb8693a;
const COPPER_DARK = 0x8a4a28;
const BRASS = 0xc9a14a;
const IRON = 0x3a3a3f;
const STEEL = 0x7a7f84;
const SLATE = 0x26302e;
const BRICK = 0xa0533a;
const GLOW_SLATE = 0x7fe0d0; // a slate's lit face
const GLOW_GREEN = 0x8cf08a;
const GLOW_AMBER = 0xffc05a;
const GLOW_RED = 0xff7a5a;
const GLOW_BLUE = 0x8ac8ff;
const GLOW_VIOLET = 0xc89aff;
const CRYSTAL = 0xa8f0ff;
const SUIT = 0xf2f1ea;

const add = (g, geo, color, o = {}) => {
  g.add(mesh(geo, color, o));
  return g;
};
const lit = (g, geo, color, o = {}) => {
  g.add(glowing(geo, color, o));
  return g;
};
const cap = (s) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : s);
const hallName = (id) => cap(CAT.HALLS?.[id]?.name ?? id);
const peakName = (id) => CAT.CAMPUSES?.[id]?.name ?? id;

export function buildPeak({ clock = () => new Date() } = {}) {
  const P = createPeak({ id: 'tech', clock, bridge: 'iron' });
  const pal = P.palette;
  const rng = P.rng;

  // ==================================================================================
  // THE LAND: the plaza, three terraces about it, the dock pad below; stairs in notches
  // ==================================================================================
  P.pad('plaza', [-36, 36, -24, 22], 0, { ground: 'paving', rail: 'balustrade', face: 'rock' });
  // the north terrace: halls in front, the garden behind; its lips run down to the plaza either side of the steps
  P.pad('north', [-62, 62, -52, -34], 4.5, { ground: 'paving', rail: 'parapet', face: 'wall' });
  P.pad('north-garden', [-62, 62, -70, -52], 4.5, { ground: 'lawn', rail: 'parapet', face: 'rock' });
  P.pad('north-lip-w', [-62, -7, -34, -24], 4.5, { ground: 'paving', rail: 'parapet', face: 'wall' });
  P.pad('north-lip-e', [7, 62, -34, -24], 4.5, { ground: 'paving', rail: 'parapet', face: 'wall' });
  P.stair('north-steps', [-7, 7, -34, -24], 'z', 4.5, 0);
  // the west terrace: the works (the Foundry, the robotics yard)
  P.pad('west', [-86, -40, -24, 32], 1.5, { ground: 'cobble', rail: 'parapet', face: 'wall' });
  P.pad('west-lip-n', [-40, -36, -24, -6], 1.5, { ground: 'cobble', rail: 'parapet', face: 'wall' });
  P.pad('west-lip-s', [-40, -36, 6, 32], 1.5, { ground: 'cobble', rail: 'parapet', face: 'wall' });
  P.stair('west-steps', [-40, -36, -6, 6], 'x', 1.5, 0);
  // the east terrace: the Coilworks and the Slate Vault
  P.pad('east', [40, 86, -24, 32], 1.5, { ground: 'paving', rail: 'parapet', face: 'wall' });
  P.pad('east-lip-n', [36, 40, -24, -6], 1.5, { ground: 'paving', rail: 'parapet', face: 'wall' });
  P.pad('east-lip-s', [36, 40, 6, 32], 1.5, { ground: 'paving', rail: 'parapet', face: 'wall' });
  P.stair('east-steps', [36, 40, -6, 6], 'x', 0, 1.5);
  // the dock pad, below the plaza to the south
  P.pad('dock-pad', [-20, 20, 30, 44], -3, { ground: 'paving', rail: 'balustrade', face: 'rock' });
  P.pad('dock-lip-w', [-20, -5, 22, 30], -3, { ground: 'paving', rail: 'balustrade', face: 'rock' });
  P.pad('dock-lip-e', [5, 20, 22, 30], -3, { ground: 'paving', rail: 'balustrade', face: 'rock' });
  P.stair('dock-steps', [-5, 5, 22, 30], 'z', 0, -3);

  // ==================================================================================
  // THE HALLS (every one the catalogue gives Coppercrown)
  // ==================================================================================
  const STYLE = {
    cs: { roof: 'dome', arcade: 'arch', windows: 'arch' },
    lattice: { roof: 'dome', arcade: 'column', windows: 'round', palette: { roof: 0x9fd8d4, roofDark: 0x6fb0aa } },
    coil: { roof: 'sawtooth', arcade: 'post', windows: 'square', palette: { wall: BRICK, wallLight: 0xc0704e, wallDark: 0x82402c } },
    vault: { roof: 'flat', arcade: 'none', windows: 'square', palette: { wall: 0xa8704e, wallLight: 0xc08a66, wallDark: 0x7e4e34 } },
    foundry: { roof: 'gable', arcade: 'post', windows: 'square', palette: { wall: 0x8e4a34, wallLight: 0xb0644a, wallDark: 0x6a3624, roof: 0x5a5a60, roofDark: 0x404046 } },
  };
  const PLACING = {
    cs: { x: -34, z: -36, face: 's' },
    lattice: { x: 22, z: -36, face: 's' },
    foundry: { x: -46, z: 14, face: 'e' },
    coil: { x: 46, z: -18, face: 'w' },
    vault: { x: 46, z: 20, face: 'w' },
  };
  const H = {};
  for (const id of hallsOf('tech')) {
    if (!PLACING[id]) throw new Error(`Coppercrown: the catalogue gives it a hall "${id}" that tech.js has no plot for`);
    H[id] = P.hall(id, PLACING[id], STYLE[id] ?? {});
  }

  // every lab room furnished for its kind; the CS rooms' desks light their slates
  for (const hall of Object.values(H)) {
    for (const R of Object.values(hall.rooms)) {
      const build = LABS[R.lab] ?? (R.hall === 'cs' ? slateRoom : null);
      if (build) build(R, rng);
    }
  }

  // ==================================================================================
  // THE PLAZA: the brass orrery, the bookcase, lamps, benches, trees
  // ==================================================================================
  orrery(P, 0, -4);
  P.exhibit({ x: 0, z: 0.4, label: 'the brass orrery', title: 'The Brass Orrery', text: 'A clockwork model of the sky: the gears under it work out where each world stands, turning at its own true pace. It is the oldest kind of computing machine there is — a calculator made of brass.' });

  P.bookcase({ x: -34.6, z: -12, ry: HALF });
  P.put(PR.awning({ w: 3.2, d: 1.8, h: 2.6, color: COPPER }), { x: -34.2, z: -12, ry: HALF, solid: false });

  for (const [x, z] of [[-30, -20], [30, -20], [-30, 18], [30, 18], [-12, 18], [12, 18], [-12, -20], [12, -20]]) {
    P.put(PR.lampPost({ h: 3.3, color: COPPER_DARK }), { x, z });
  }
  for (const [x, z, ry] of [[-8, 8, 0], [8, 8, 0], [-16, -4, HALF], [16, -4, -HALF]]) P.put(PR.bench({ len: 1.8, back: true, color: pal.wood }), { x, z, ry });
  for (const [x, z] of [[-26, -14], [26, -14], [-26, 12], [26, 12]]) {
    P.put(PR.planter({ w: 2.0, d: 2.0, h: 0.5, plant: 'shrub', color: pal.wallDark }), { x, z });
    P.put(PR.tree({ kind: 'cypress', rng, h: 5.5 }), { x, z, y: 0.5, solid: false });
  }
  for (const [x, z] of [[-20, 2], [20, 2]]) P.put(PR.flowerBed({ w: 4, d: 1.4, blooms: [0xe08a3a, 0xf2c94a, 0x4fa391] }), { x, z });

  // a student or two at the orrery, someone at the bookcase
  P.person({ id: 'tech:orrery-student', role: 'student', x: 3.6, z: 2.0, facing: Math.atan2(-3.6, -6), name: 'Rhea', title: 'a student', lines: ['I come and watch it turn between classes.', 'It never needs a reset. My code always does.'] });
  P.person({ id: 'tech:reader', role: 'student', x: -31.6, z: -9.8, facing: -HALF + 0.4, woman: true, chore: 'reach' });
  P.person({ id: 'tech:visitor', role: 'visitor', x: 10, z: 13, facing: Math.PI + 0.5 });

  // ==================================================================================
  // THE WEST TERRACE: the robotics yard, the Foundry's chimney, the engine on its stand
  // ==================================================================================
  roboticsYard(P, -72, -11);
  P.exhibit({ x: -66, z: -3.2, label: 'the robot arm', title: 'The Brass Arm', text: 'A jointed arm that picks up a block, swings it round and sets it down — over and over, the same to a hair. Each joint has a motor and a sensor that reports its angle, and a small computer runs the loop: read, decide, move.' });
  P.person({ id: 'tech:robotics', role: 'worker', x: -63.5, z: -6.5, facing: -2.2, woman: true, chore: 'tinker', name: 'Nell', title: 'the robotics tech', lines: ['It does one job perfectly. Getting it to do two is the hard part.', 'Most of robotics is the sensor lying to you.'] });

  // the Foundry's brick chimney behind it
  chimney(P, -63, 20, 1.5);
  // the engine on its stand, by the Foundry's tall doors
  engine(P, -43.6, 27.4);
  P.exhibit({ x: -43.6, z: 25, y: 1.5, label: 'the engine on its stand', title: 'The Engine', text: 'A working engine from the machine shop, its flywheel turning: a piston pushed by pressure turns a crank, and the crank turns the wheel. Every part on it was turned on the lathe inside.' });

  // ==================================================================================
  // THE EAST TERRACE: the spark tower, the vault's rock and cables
  // ==================================================================================
  sparkTower(P, 70, -14, 1.5);
  P.exhibit({ x: 70, z: -9.6, y: 1.5, label: 'the spark tower', title: 'The Spark Tower', text: 'A tall coil that steps a small voltage up to a huge one, until the air itself breaks down and carries a spark. The arcs are harmless at this distance: violet light, a crackle, and the smell of a thunderstorm.' });
  vaultRock(P, H.vault);

  // ==================================================================================
  // THE NORTH: the Lattice's crystal spire, the garden
  // ==================================================================================
  if (H.lattice) crystalSpire(P, H.lattice);
  for (const [x, z] of [[-50, -62], [-30, -64], [-10, -60], [14, -62], [34, -64], [52, -60]]) P.put(PR.tree({ kind: 'olive', rng }), { x, z, solid: false });
  for (const [x, z] of [[-40, -58], [40, -58]]) P.put(PR.bench({ len: 1.8, back: true, color: pal.wood }), { x, z, ry: Math.PI });
  for (const [x, z] of [[-55, -30], [55, -30], [-10, -30], [10, -30]]) P.put(PR.lampPost({ h: 3.3, color: COPPER_DARK }), { x, z });

  // ==================================================================================
  // THE DOCK, THE BRIDGES, THE COUNSELOR, THE SIGNS, THE LOOK-OUTS
  // ==================================================================================
  P.dock({ x: 0, z: 44, face: 's' });
  P.bridge('west', { z: 0 });
  P.bridge('east', { z: 4 });
  P.advisor({ x: 9.5, z: 37, facing: -Math.PI * 0.8 });
  for (const [x, z] of [[-17, 41], [17, 41], [-17, 33], [17, 33]]) P.put(PR.lampPost({ h: 3.1, color: COPPER_DARK }), { x, z });

  const W = P.neighbors[0];
  const E = P.neighbors[1];
  P.sign({ x: -10.5, z: 33.5, ry: 0, title: 'Coppercrown', lines: [`North: ${hallName('cs')}`, `      and ${hallName('lattice')}`, `West: ${hallName('foundry')}`, `East: ${hallName('coil')}, ${hallName('vault')}`] });
  P.sign({ x: 9.6, z: -20.5, ry: 0, title: 'Up the steps', lines: [hallName('cs'), hallName('lattice'), 'The garden and the north look-out'] });
  P.sign({ x: -30.6, z: 9.2, ry: HALF, title: 'West', lines: [hallName('foundry'), 'The robotics yard', `The bridge to ${peakName(W)}`] });
  P.sign({ x: 30.6, z: 9.2, ry: -HALF, title: 'East', lines: [hallName('coil'), hallName('vault'), `The bridge to ${peakName(E)}`] });

  P.view({ id: 'north', label: 'look out over the fells', x: 0, z: -67.6, y: 4.5, at: [0, -30, -400], line: 'The Grimfells run north into haze, peak after peak, every one of them older than writing.' });
  P.view({ id: 'east', label: 'look out to the east', x: 83.6, z: -20, y: 1.5, at: [400, -40, -120], line: 'East, the ring of peaks curves away — the next is Heartsease, white stone and green roofs.' });
  P.view({ id: 'west', label: 'look out to the west', x: -83.6, z: 28, y: 1.5, at: [-400, -60, 160], line: 'West lies Ironhold, all girders and chimney smoke, its bridge running out of the cloud.' });
  P.view({ id: 'south', label: 'look out over the cloud', x: -17.6, z: 42, y: -3, at: [-60, -40, 400], line: 'Below, the sea of cloud; somewhere under it, the Commons, and the blimps coming and going.' });

  // the places a man may be set down in (the test world's "at", the benches)
  P.place('plaza', 0, 0, 8, Math.PI);
  P.place('orrery', 0, 0, 1.6, Math.PI);
  P.place('north', 0, 4.5, -38, Math.PI);
  P.place('garden', 0, 4.5, -60, Math.PI);
  P.place('west', -50, 1.5, 0, -HALF);
  P.place('robotics', -64, 1.5, -2.6, -2.4);
  P.place('engine', -43.6, 1.5, 24.6, Math.PI);
  P.place('east', 50, 1.5, 6, HALF);
  P.place('spark-tower', 70, 1.5, -9, Math.PI);
  P.place('vault-door', 43.5, 1.5, 20, HALF);

  return P.finish();
}

// ======================================================================================
// THE LABS — each furnished in its room frame (u from the board wall 0..W, v from the
// front wall 0..D; the lab third is u > 6.6; stations 1 and 2 stand at the far wall)
// ======================================================================================

// a station's plain table taken away; the apparatus stood in its place, against the far wall, facing the room
function atStation(R, i, group, { h = 1.4, hu = 0.42, hv = 0.77 } = {}) {
  const st = R.station(i).clear();
  R.add(group, st.table.u, st.table.v, 0, 'board');
  R.solid(st.table.u, st.table.v, { hu, hv }, h);
  return st;
}
// something on the demonstration table (station 0: its top 0.9 up)
function onDemo(R, group) {
  const st = R.station(0);
  R.add(group, st.table.u, st.table.v, st.table.top ?? 0.9, 'board');
}
// something against the back wall (v ≈ 9.3), facing the room
function atBack(R, u, group, { h = 2.2, hu = 0.5, hv = 0.38, v = 9.3 } = {}) {
  R.add(group, u, v, 0, 'front');
  R.solid(u, v, { hu, hv }, h);
}
// the one who keeps a station (its keeper, turned to it)
function keeper(R, i, opts, second = false) {
  const st = R.station(i);
  const k = second ? st.keepers[1] : st.keeper;
  return R.person(opts.role ?? 'assistant', k.u, k.v, { u: st.table.u, v: st.table.v }, opts);
}
// a bench top, 0.8 deep × 1.5 long, at h, with legs: the base most apparatus stands on
function benchTop(g, { h = 0.86, w = 1.5, d = 0.8, color = 0x5a4430, top = 0x6e5440 } = {}) {
  add(g, box(w, 0.08, d), top, { y: h });
  add(g, box(w - 0.06, h - 0.08, d - 0.1), color, { y: (h - 0.08) / 2, z: -0.02 });
  return h + 0.04;
}

// --- a slate-rack: a tall cabinet of slates, their lights in rows ---
function slateRack(rng, { w = 0.9, h = 2.1, d = 0.7, cage = false } = {}) {
  const g = new THREE.Group();
  add(g, box(w, h, d), 0x2a2e32, { y: h / 2 });
  add(g, box(w + 0.04, 0.06, d + 0.04), 0x1c1f22, { y: h + 0.03 });
  const rows = 14;
  for (let r = 0; r < rows; r++) {
    const y = 0.18 + (r * (h - 0.3)) / rows;
    add(g, box(w - 0.1, 0.1, 0.02), 0x3a4046, { y, z: d / 2 + 0.005, shadow: false });
    // two or three lights a slate: green mostly, an amber, now and then a red
    const n = 2 + Math.floor(rng() * 2);
    for (let k = 0; k < n; k++) {
      const c = rng() < 0.12 ? GLOW_RED : rng() < 0.3 ? GLOW_AMBER : rng() < 0.5 ? GLOW_BLUE : GLOW_GREEN;
      lit(g, box(0.035, 0.03, 0.01), c, { x: w / 2 - 0.12 - k * 0.07, y, z: d / 2 + 0.02 });
    }
  }
  if (cage) {
    // the cage door: a frame of bars before the slates
    for (const x of [-w / 2 + 0.02, w / 2 - 0.02]) add(g, box(0.03, h - 0.1, 0.03), BRASS, { x, y: h / 2, z: d / 2 + 0.06, shadow: false });
    for (let k = 1; k < 6; k++) add(g, box(0.015, h - 0.15, 0.015), BRASS, { x: -w / 2 + (k * w) / 6, y: h / 2, z: d / 2 + 0.06, shadow: false });
    for (const y of [0.08, h / 2, h - 0.08]) add(g, box(w, 0.03, 0.03), BRASS, { y, z: d / 2 + 0.06, shadow: false });
  }
  return g;
}

// --- a slate on a stand, lit: a screen (w × h) its foot at y ---
function screenOn(g, { w = 0.6, h = 0.4, x = 0, y = 0, z = 0, tilt = 0.12, color = GLOW_SLATE, lines = 0, rng = null } = {}) {
  add(g, box(0.06, y > 0.05 ? 0.12 : 0.02, 0.12), IRON, { x, y: y + 0.06, z: z - 0.04 });
  add(g, box(w + 0.05, h + 0.05, 0.04), 0x22262a, { x, y: y + 0.12 + h / 2, z: z - 0.01, rx: -tilt });
  lit(g, box(w, h, 0.01), tone(color, 0.55), { x, y: y + 0.12 + h / 2, z: z + 0.015, rx: -tilt });
  for (let k = 0; k < lines; k++) {
    const len = w * (0.3 + (rng ? rng() : 0.5) * 0.55);
    lit(g, box(len, 0.018, 0.01), color, { x: x - w / 2 + 0.05 + len / 2, y: y + 0.12 + h - 0.06 - (k * (h - 0.1)) / lines, z: z + 0.025, rx: -tilt });
  }
}

// --- the CS hall's classrooms: every desk's slate lit, and a slate on the demonstration table ---
function slateRoom(R, rng) {
  for (const u of [2.6, 4.0, 5.4]) {
    for (const v of [3.6, 6.4]) {
      const g = new THREE.Group();
      lit(g, box(0.34, 0.012, 0.5), tone(GLOW_SLATE, 0.6 + rng() * 0.15), { rz: 0.18 });
      R.add(g, u + 0.02, v, 0.645, 'front');
    }
  }
  const d = new THREE.Group();
  screenOn(d, { w: 0.7, h: 0.45, lines: 5, rng });
  onDemo(R, d);
}

// --- the Rack Room: servers and IT ---
function servers(R, rng) {
  // an opened slate on the demonstration table, its parts laid out by it
  const demo = new THREE.Group();
  add(demo, box(0.5, 0.06, 0.36), 0x2a2e32, { z: -0.25 });
  lit(demo, box(0.42, 0.01, 0.28), tone(GLOW_GREEN, 0.5), { y: 0.035, z: -0.25 });
  for (let k = 0; k < 5; k++) add(demo, box(0.08 + rng() * 0.08, 0.03, 0.06 + rng() * 0.06), [0x3a6a3a, IRON, BRASS, 0x2a4a6a, STEEL][k], { x: -0.3 + k * 0.15, y: 0.02, z: 0.25 });
  onDemo(R, demo);
  // the racks along the back wall: the warm aisle behind them, the cold before
  for (const u of [2.5, 3.55, 4.6, 5.65]) atBack(R, u, slateRack(rng), { hu: 0.48 });
  // station 1: the slate-racks — a caged rack, open to be worked on
  atStation(R, 1, (() => {
    const g = slateRack(rng, { w: 1.3, cage: true });
    return g;
  })(), { h: 2.2, hu: 0.4, hv: 0.7 });
  // station 2: the help desk — a counter, a bell, the tickets on their spike, the queue's slate
  const desk = new THREE.Group();
  const top = benchTop(desk, { h: 1.02, color: 0x6a4a30 });
  add(desk, cyl(0.06, 0.07, 0.05, 8), BRASS, { x: -0.5, y: top + 0.025 });
  add(desk, ball(0.05), BRASS, { x: -0.5, y: top + 0.07 });
  add(desk, cyl(0.006, 0.006, 0.22, 4), IRON, { x: 0.45, y: top + 0.11, z: 0.1 });
  for (let k = 0; k < 4; k++) add(desk, box(0.12, 0.004, 0.08), 0xf0e6cc, { x: 0.45, y: top + 0.03 + k * 0.03, z: 0.1, ry: rng(), shadow: false });
  screenOn(desk, { w: 0.5, h: 0.32, x: 0, y: top, z: -0.15, lines: 4, rng, color: GLOW_BLUE });
  atStation(R, 2, desk, { h: 1.1 });
  keeper(R, 2, { name: 'Moss', title: 'the help-desk technician', woman: false, chore: 'tally', lines: ['Have you tried turning it off and on again? I mean it — it clears the slate’s memory.', 'Every ticket gets written down. That is how we find the pattern.'] });
  keeper(R, 1, { chore: 'tinker', woman: true });
}

// --- the Watch Room: networks and security ---
function network(R, rng) {
  // a router on the demonstration table, its two antennae up
  const demo = new THREE.Group();
  add(demo, box(0.4, 0.07, 0.26), 0x2a2e32, { y: 0.035 });
  for (const x of [-0.15, 0.15]) add(demo, cyl(0.012, 0.012, 0.3, 5), IRON, { x, y: 0.2, z: -0.1, rz: x * 0.8 });
  for (let k = 0; k < 4; k++) lit(demo, box(0.025, 0.02, 0.01), GLOW_GREEN, { x: -0.12 + k * 0.08, y: 0.04, z: 0.135 });
  onDemo(R, demo);
  // station 1: the network bench — switches stacked, their link lights, patch cables looped between
  const bench = new THREE.Group();
  const top = benchTop(bench);
  for (let s = 0; s < 3; s++) {
    const y = top + 0.05 + s * 0.11;
    add(bench, box(1.1, 0.09, 0.4), 0x30353a, { y, z: -0.1 });
    for (let p = 0; p < 12; p++) {
      add(bench, box(0.05, 0.035, 0.01), 0x111416, { x: -0.46 + p * 0.084, y, z: 0.105, shadow: false });
      if (rng() < 0.7) lit(bench, box(0.014, 0.014, 0.01), rng() < 0.85 ? GLOW_GREEN : GLOW_AMBER, { x: -0.44 + p * 0.084, y: y + 0.03, z: 0.11 });
    }
  }
  const cable = [0x3a7ad0, 0xe0c040, 0xd04a3a, 0x3aa05a];
  for (let k = 0; k < 7; k++) add(bench, box(0.02, 0.24, 0.02), cable[k % 4], { x: -0.42 + k * 0.13, y: top + 0.05, z: 0.15, rx: 0.9, shadow: false });
  atStation(R, 1, bench, { h: 1.3 });
  // station 2: the watch wall — six screens of live traffic over a console
  const wall = new THREE.Group();
  const ctop = benchTop(wall, { h: 0.78, d: 0.6 });
  for (let r = 0; r < 2; r++) {
    for (let c = 0; c < 3; c++) {
      const x = -0.48 + c * 0.48;
      const y = 1.35 + r * 0.55;
      add(wall, box(0.46, 0.5, 0.05), 0x1e2226, { x, y, z: -0.3 });
      const alert = r === 1 && c === 2;
      lit(wall, box(0.4, 0.43, 0.01), tone(alert ? GLOW_RED : GLOW_BLUE, 0.4), { x, y, z: -0.27 });
      // a trace across each: traffic over time
      for (let k = 0; k < 5; k++) {
        const hgt = 0.04 + rng() * 0.22;
        lit(wall, box(0.05, hgt, 0.01), alert ? GLOW_RED : GLOW_GREEN, { x: x - 0.14 + k * 0.07, y: y - 0.18 + hgt / 2, z: -0.26 });
      }
    }
  }
  add(wall, box(0.12, 1.2, 0.08), IRON, { y: 1.55, z: -0.36 });
  add(wall, box(0.9, 0.04, 0.3), 0x22262a, { y: ctop + 0.02, z: 0.05 }); // the keyboard
  atStation(R, 2, wall, { h: 2.4, hv: 0.77 });
  // the locked evidence cabinet; a rack beside it
  atBack(R, 5.8, (() => {
    const c = PR.cabinet({ w: 1.0, h: 1.8, color: 0x4a4e52 });
    add(c, box(0.1, 0.14, 0.05), BRASS, { y: 1.0, z: 0.28 });
    return c;
  })(), { hu: 0.52, hv: 0.26 });
  for (const u of [2.6, 3.65]) atBack(R, u, slateRack(rng), { hu: 0.48 });
  keeper(R, 2, { name: 'Ines', title: 'the analyst on shift', woman: true, chore: 'tally', lines: ['That red screen? Someone has been trying passwords all night. Wrong ones.', 'Security is mostly patience, and logs.'] });
}

// --- the Chart Room: data science ---
function chartBoard(rng, { w = 1.6, h = 1.1, kind = 'bars' } = {}) {
  const g = new THREE.Group();
  for (const s of [-1, 1]) add(g, box(0.06, 1.0 + h, 0.06), 0x5a3d26, { x: s * (w / 2 - 0.05), y: (1.0 + h) / 2 });
  add(g, box(w, h, 0.04), 0xeee4c8, { y: 0.95 + h / 2, z: 0.04 });
  add(g, box(w - 0.2, 0.02, 0.01), 0x3d2c18, { y: 1.05, z: 0.07, shadow: false });
  add(g, box(0.02, h - 0.2, 0.01), 0x3d2c18, { x: -w / 2 + 0.1, y: 0.95 + h / 2, z: 0.07, shadow: false });
  if (kind === 'bars') {
    for (let k = 0; k < 6; k++) {
      const bh = 0.15 + rng() * (h - 0.35);
      add(g, box(0.14, bh, 0.01), [0x4fa391, COPPER, 0x3a6ab0][k % 3], { x: -w / 2 + 0.25 + k * 0.22, y: 1.06 + bh / 2, z: 0.07, shadow: false });
    }
  } else {
    // a line rising with its noise
    let px = -w / 2 + 0.15;
    let py = 1.15;
    for (let k = 0; k < 8; k++) {
      const nx = px + (w - 0.3) / 8;
      const ny = 1.15 + ((k + 1) / 8) * (h - 0.35) + (rng() - 0.5) * 0.12;
      const len = Math.hypot(nx - px, ny - py);
      add(g, box(len, 0.025, 0.01), 0xa8322a, { x: (px + nx) / 2, y: (py + ny) / 2, z: 0.07, rz: Math.atan2(ny - py, nx - px), shadow: false });
      px = nx;
      py = ny;
    }
  }
  return g;
}
function data(R, rng) {
  const demo = new THREE.Group();
  for (let k = 0; k < 4; k++) add(demo, box(0.3, 0.05, 0.4), [0x7a2e2a, 0x2f5a7a, 0x3d6b3a, 0x8a6a2a][k], { y: 0.025 + k * 0.05, ry: (rng() - 0.5) * 0.3 });
  onDemo(R, demo);
  // station 1: the notebook slate — a tall slate on a stand where code runs a line at a time
  const nb = new THREE.Group();
  benchTop(nb, { h: 0.8, d: 0.6 });
  add(nb, box(0.08, 1.0, 0.08), IRON, { y: 1.3, z: -0.25 });
  add(nb, box(1.3, 0.9, 0.05), 0x1e2226, { y: 1.7, z: -0.2 });
  lit(nb, box(1.2, 0.8, 0.01), tone(GLOW_SLATE, 0.32), { y: 1.7, z: -0.17 });
  for (let k = 0; k < 9; k++) {
    const len = 0.2 + rng() * 0.75;
    const out = k % 3 === 2;
    lit(nb, box(len, 0.022, 0.01), out ? GLOW_AMBER : GLOW_SLATE, { x: -0.55 + len / 2 + (out ? 0.06 : 0), y: 2.06 - k * 0.083, z: -0.16 });
  }
  atStation(R, 1, nb, { h: 2.2 });
  // station 2: the chart wall — a great board, a scatter of brass pins and the line through them
  const wall = new THREE.Group();
  add(wall, box(1.5, 1.6, 0.06), 0xeee4c8, { y: 1.6, z: -0.32 });
  add(wall, box(1.6, 1.7, 0.04), 0x5a3d26, { y: 1.6, z: -0.36 });
  for (let k = 0; k < 34; k++) {
    const t = rng();
    const x = -0.6 + t * 1.2;
    const y = 1.0 + t * 1.1 + (rng() - 0.5) * 0.35;
    add(wall, ball(0.022, 5, 3), BRASS, { x, y, z: -0.27, shadow: false });
  }
  add(wall, box(1.5, 0.02, 0.01), 0xa8322a, { y: 1.57, z: -0.27, rz: Math.atan2(1.1, 1.2), shadow: false });
  benchTop(wall, { h: 0.7, d: 0.5, w: 1.2 });
  atStation(R, 2, wall, { h: 2.4, hu: 0.42 });
  // the charts on their stands along the back wall
  atBack(R, 3.2, chartBoard(rng, { kind: 'bars' }), { hu: 0.85, hv: 0.2 });
  atBack(R, 5.4, chartBoard(rng, { kind: 'line' }), { hu: 0.85, hv: 0.2 });
  keeper(R, 2, { name: 'Pia', title: 'the analyst', woman: true, chore: 'reach', lines: ['Each pin is one week of rainfall against one week of barley. See how they lean together?', 'A chart is an argument. Always ask what was left off it.'] });
  keeper(R, 1, { role: 'student', chore: 'tally', woman: false });
}

// --- the Thinking Engine: AI ---
function lattice(rng, { tiers = 3, w = 1.3, d = 0.7, h = 2.6 } = {}) {
  const g = new THREE.Group();
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) add(g, box(0.06, h, 0.06), BRASS, { x: sx * w / 2, y: h / 2, z: sz * d / 2 });
  for (let t = 0; t < tiers; t++) {
    const y = 0.5 + (t * (h - 0.8)) / (tiers - 1);
    add(g, box(w, 0.04, d), COPPER_DARK, { y: y - 0.12 });
    const n = 4 + t; // more crystals as it goes up: wider layers
    for (let k = 0; k < n; k++) {
      for (const z of [-d / 4, d / 4]) {
        const x = -w / 2 + 0.12 + (k * (w - 0.24)) / (n - 1);
        const bright = rng() < 0.65;
        lit(g, gem(0.07 + rng() * 0.03), bright ? CRYSTAL : tone(CRYSTAL, 0.5), { x, y, z, ry: rng() * 3 });
      }
    }
    // the links from layer to layer
    if (t > 0) for (let k = 0; k < 5; k++) add(g, box(0.012, (h - 0.8) / (tiers - 1), 0.012), BRASS, { x: -w / 2 + 0.15 + k * ((w - 0.3) / 4), y: y - (h - 0.8) / (tiers - 1) / 2, z: 0, rz: (rng() - 0.5) * 0.6, shadow: false });
  }
  g.add(halo(CRYSTAL, 2.6, { y: h * 0.55, opacity: 0.32 }));
  return g;
}
function ai(R, rng) {
  const demo = new THREE.Group();
  add(demo, cyl(0.12, 0.15, 0.1, 8), BRASS, { y: 0.05 });
  lit(demo, gem(0.12), CRYSTAL, { y: 0.24 });
  onDemo(R, demo);
  // station 1: the training bench — the model's dials, and its two curves falling as it learns
  const bench = new THREE.Group();
  const top = benchTop(bench);
  for (let k = 0; k < 5; k++) {
    add(bench, cyl(0.05, 0.05, 0.04, 10), BRASS, { x: -0.5 + k * 0.25, y: top + 0.02, z: 0.22 });
    add(bench, box(0.01, 0.02, 0.05), IRON, { x: -0.5 + k * 0.25, y: top + 0.05, z: 0.22, ry: rng() * 3, shadow: false });
  }
  add(bench, box(1.2, 0.75, 0.05), 0x1e2226, { y: top + 0.55, z: -0.22 });
  lit(bench, box(1.12, 0.67, 0.01), tone(GLOW_SLATE, 0.22), { y: top + 0.55, z: -0.19 });
  for (const [color, floor] of [[GLOW_BLUE, 0.12], [GLOW_AMBER, 0.2]]) {
    let px = -0.5;
    let py = 0.3;
    for (let k = 1; k <= 10; k++) {
      const nx = -0.5 + k * 0.1;
      const ny = floor + (0.3 - floor) * Math.exp(-k / 3) * 2.2 - 0.18 * (1 - Math.exp(-k / 3)) + (rng() - 0.5) * 0.02;
      const len = Math.hypot(nx - px, ny - py);
      lit(bench, box(len, 0.016, 0.01), color, { x: (px + nx) / 2, y: top + 0.55 + (py + ny) / 2 - 0.1, z: -0.18, rz: Math.atan2(ny - py, nx - px) });
      px = nx;
      py = ny;
    }
  }
  atStation(R, 1, bench, { h: 1.6 });
  // station 2: the crystal lattice itself
  atStation(R, 2, lattice(rng), { h: 2.8, hu: 0.42, hv: 0.72 });
  // a second, smaller lattice by the back wall, and a cabinet of the engine's records
  atBack(R, 4.2, lattice(rng, { tiers: 2, w: 0.9, d: 0.5, h: 1.8 }), { hu: 0.5, hv: 0.3 });
  atBack(R, 6.0, PR.cabinet({ w: 1.0, h: 1.7, color: 0x5a4030 }), { hu: 0.52, hv: 0.26 });
  keeper(R, 1, { name: 'Arjun', title: 'the engineer', woman: false, chore: 'oversee', lines: ['Blue is how wrong it is on what it studied. Amber, on what it has never seen. Watch amber.', 'If amber turns back up while blue keeps falling, it is memorizing, not learning.'] });
}

// --- the Spark Room: circuits ---
function scope(g, x, z, y, rng) {
  add(g, box(0.36, 0.26, 0.3), 0x5a5a4a, { x, y: y + 0.13, z });
  lit(g, box(0.2, 0.15, 0.01), tone(GLOW_GREEN, 0.35), { x: x - 0.05, y: y + 0.15, z: z + 0.155 });
  let px = x - 0.14;
  let py = y + 0.15;
  for (let k = 1; k <= 8; k++) {
    const nx = x - 0.14 + k * 0.022;
    const ny = y + 0.15 + Math.sin(k * 1.4 + rng()) * 0.04;
    const len = Math.hypot(nx - px, ny - py);
    lit(g, box(len, 0.008, 0.006), GLOW_GREEN, { x: (px + nx) / 2, y: (py + ny) / 2, z: z + 0.162, rz: Math.atan2(ny - py, nx - px) });
    px = nx;
    py = ny;
  }
  for (let k = 0; k < 3; k++) add(g, cyl(0.02, 0.02, 0.02, 6), 0xd8d0b8, { x: x + 0.12, y: y + 0.08 + k * 0.06, z: z + 0.16, rx: HALF, shadow: false });
}
function breadboard(g, x, z, y, rng) {
  add(g, box(0.34, 0.03, 0.12), 0xeee8dc, { x, y: y + 0.015, z });
  for (let k = 0; k < 6; k++) add(g, box(0.02, 0.025, 0.02), [0xd04a3a, 0x3a7ad0, 0xe0c040, 0x2a2a2a][k % 4], { x: x - 0.14 + rng() * 0.28, y: y + 0.04, z: z - 0.04 + rng() * 0.08, shadow: false });
  add(g, box(0.18, 0.006, 0.01), 0xd04a3a, { x, y: y + 0.04, z: z + 0.04, ry: rng(), shadow: false });
}
function circuits(R, rng) {
  const demo = new THREE.Group();
  breadboard(demo, 0, 0, 0, rng);
  add(demo, box(0.08, 0.12, 0.05), 0x2a4a6a, { x: 0.28, y: 0.06 });
  lit(demo, ball(0.03, 6, 4), GLOW_AMBER, { x: -0.26, y: 0.06 });
  onDemo(R, demo);
  // station 1: the circuit bench — breadboards, a brass meter, a scope, a power supply, the iron
  const bench = new THREE.Group();
  const top = benchTop(bench);
  breadboard(bench, -0.45, 0.15, top, rng);
  breadboard(bench, 0.0, 0.18, top, rng);
  scope(bench, 0.42, -0.15, top, rng);
  add(bench, box(0.26, 0.2, 0.22), BRASS, { x: -0.4, y: top + 0.1, z: -0.2 }); // the meter
  add(bench, box(0.18, 0.12, 0.01), 0xf2ead2, { x: -0.4, y: top + 0.13, z: -0.085, shadow: false });
  add(bench, box(0.01, 0.08, 0.004), 0x111111, { x: -0.4, y: top + 0.13, z: -0.078, rz: 0.4, shadow: false });
  add(bench, box(0.3, 0.16, 0.22), 0x3a3a3a, { x: 0.0, y: top + 0.08, z: -0.22 }); // the supply
  lit(bench, box(0.1, 0.04, 0.01), GLOW_RED, { x: -0.05, y: top + 0.11, z: -0.105 });
  atStation(R, 1, bench, { h: 1.3 });
  // station 2: the spark tower's foot rising through the room — a copper column banded in brass, railed off
  const tower = new THREE.Group();
  add(tower, cyl(0.45, 0.55, 0.4, 10), BRICK, { y: 0.2 });
  add(tower, cyl(0.3, 0.3, 3.4, 12), COPPER, { y: 2.1 });
  for (let k = 0; k < 10; k++) add(tower, hoop(0.32, 0.025, 14, 4), BRASS, { y: 0.6 + k * 0.32, rx: HALF, shadow: false });
  for (let k = 0; k < 6; k++) {
    const a = (k / 6) * Math.PI * 2;
    add(tower, box(0.05, 0.95, 0.05), BRASS, { x: Math.cos(a) * 0.68, y: 0.48, z: Math.sin(a) * 0.68 });
  }
  add(tower, hoop(0.68, 0.03, 18, 4), BRASS, { y: 0.95, rx: HALF });
  atStation(R, 2, tower, { h: 3.6, hu: 0.72, hv: 0.72 });
  atBack(R, 4.2, PR.shelf({ w: 1.6, h: 1.9, with: 'boxes' }), { hu: 0.82, hv: 0.2 });
  keeper(R, 1, { name: 'Ruth', title: 'the lab assistant', woman: true, chore: 'tinker', lines: ['Solder the joint, not the wire. Heat the pad, then feed it.', 'If the scope shows a flat line, check your ground before you check anything else.'] });
  keeper(R, 2, { chore: 'oversee', woman: false });
}

// --- the Logic Loft: digital logic ---
function trainer(g, x, z, y, rng) {
  add(g, box(0.5, 0.06, 0.3), 0x2a4a3a, { x, y: y + 0.03, z });
  for (let k = 0; k < 8; k++) {
    add(g, box(0.025, 0.03, 0.04), 0xd8d0b8, { x: x - 0.2 + k * 0.057, y: y + 0.07, z: z + 0.09, rx: rng() < 0.5 ? 0.4 : -0.4, shadow: false });
    if (rng() < 0.55) lit(g, ball(0.015, 5, 3), GLOW_RED, { x: x - 0.2 + k * 0.057, y: y + 0.07, z: z - 0.06 });
    else add(g, ball(0.015, 5, 3), 0x5a2a20, { x: x - 0.2 + k * 0.057, y: y + 0.07, z: z - 0.06, shadow: false });
  }
}
function logic(R, rng) {
  const demo = new THREE.Group();
  trainer(demo, 0, 0, 0, rng);
  onDemo(R, demo);
  // station 1: the logic bench — trainers, an FPGA board, a microcontroller kit
  const bench = new THREE.Group();
  const top = benchTop(bench);
  trainer(bench, -0.4, 0.12, top, rng);
  trainer(bench, 0.2, 0.12, top, rng);
  add(bench, box(0.3, 0.025, 0.22), 0x2a6a3a, { x: 0.45, y: top + 0.012, z: -0.2 });
  add(bench, box(0.09, 0.02, 0.09), 0x1a1a1a, { x: 0.45, y: top + 0.035, z: -0.2 });
  lit(bench, box(0.02, 0.01, 0.02), GLOW_GREEN, { x: 0.55, y: top + 0.03, z: -0.27 });
  screenOn(bench, { w: 0.5, h: 0.32, x: -0.3, y: top, z: -0.22, lines: 5, rng });
  atStation(R, 1, bench, { h: 1.3 });
  // station 2: the glass processor — registers in rows of lamps behind a pane of glass
  const cpu = new THREE.Group();
  add(cpu, box(1.4, 2.0, 0.08), 0x3a4440, { y: 1.3, z: -0.32 });
  add(cpu, box(1.3, 1.9, 0.02), 0xbfe0dc, { y: 1.3, z: -0.25, shadow: false });
  for (let r = 0; r < 8; r++) {
    add(cpu, box(1.2, 0.012, 0.01), BRASS, { y: 0.48 + r * 0.22 - 0.09, z: -0.235, shadow: false });
    for (let b = 0; b < 8; b++) {
      const on = rng() < 0.5;
      const x = -0.5 + b * 0.143;
      const y = 0.48 + r * 0.22;
      if (on) lit(cpu, box(0.06, 0.06, 0.01), r === 3 ? GLOW_AMBER : GLOW_GREEN, { x, y, z: -0.23 });
      else add(cpu, box(0.06, 0.06, 0.01), 0x2a3a30, { x, y, z: -0.23, shadow: false });
    }
  }
  benchTop(cpu, { h: 0.5, d: 0.5, w: 1.2 });
  atStation(R, 2, cpu, { h: 2.3 });
  // the small robot cart on the floor in the corner, and its debugger
  const cart = new THREE.Group();
  add(cart, box(0.4, 0.14, 0.3), BRASS, { y: 0.12 });
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) add(cart, cyl(0.06, 0.06, 0.03, 8), IRON, { x: sx * 0.16, y: 0.06, z: sz * 0.16, rx: HALF });
  add(cart, box(0.12, 0.08, 0.06), IRON, { y: 0.23, z: 0.1 });
  lit(cart, box(0.03, 0.02, 0.01), GLOW_RED, { x: -0.03, y: 0.24, z: 0.135 });
  R.add(cart, 7.7, 9.0, 0, 'board');
  R.solid(7.7, 9.0, 0.3, 0.4);
  R.person('student', 6.95, 8.4, { u: 7.7, v: 9.0 }, { woman: true, chore: 'tend', name: 'Tam', title: 'a student', lines: ['It turns left when I tell it right. I have swapped two wires. Probably.', 'Debugging is just being wrong in smaller and smaller ways.'] });
  keeper(R, 1, { chore: 'tinker', woman: false });
}

// --- the Clean Room: semiconductors ---
function wafer(g, x, y, z, r = 0.1, tilt = 0) {
  lit(g, cyl(r, r, 0.006, 16), GLOW_AMBER, { x, y, z, rx: tilt });
  for (let k = -2; k <= 2; k++) lit(g, box(r * 1.6, 0.002, 0.003), 0xfff0c0, { x, y: y + 0.005, z: z + k * r * 0.33, rx: tilt });
}
function cleanroom(R, rng) {
  // the glass wall between the class and the clean bay (u > 6.75), open by the door as the airlock
  const W = R.W;
  const D = R.D;
  const v0 = 2.4;
  const v1 = D - 0.25;
  const glassMat = new THREE.MeshBasicMaterial({ color: 0xffd8a0, transparent: true, opacity: 0.18, depthWrite: false });
  glassMat.userData.own = true;
  const pane = new THREE.Mesh(box(0.04, 2.7, v1 - v0), glassMat);
  pane.position.y = 1.35;
  const wall = new THREE.Group();
  wall.add(pane);
  for (const v of [0, (v1 - v0) / 3, (2 * (v1 - v0)) / 3, v1 - v0]) add(wall, box(0.08, 2.8, 0.08), 0xd8d8d0, { y: 1.4, z: v - (v1 - v0) / 2 });
  add(wall, box(0.1, 0.1, v1 - v0), 0xd8d8d0, { y: 2.75 });
  add(wall, box(0.1, 0.12, v1 - v0), 0xd8d8d0, { y: 0.06 });
  R.add(wall, 6.6, (v0 + v1) / 2, 0, 'front');
  R.solid(6.6, (v0 + v1) / 2, { hu: 0.05, hv: (v1 - v0) / 2 }, 2.8);
  // the bay's amber light: its floor pale, its ceiling strips glowing
  const bay = new THREE.Group();
  add(bay, box(W - 0.25 - 6.65, 0.012, D - 0.25 - v0), 0xf0e8d8, { y: 0.006, shadow: false });
  for (const dv of [-1.8, 0, 1.8]) lit(bay, box(1.4, 0.04, 0.3), GLOW_AMBER, { y: 3.3, z: dv });
  bay.add(halo(GLOW_AMBER, 3.2, { y: 2.6, opacity: 0.22 }));
  R.add(bay, (6.65 + W - 0.25) / 2, (v0 + D - 0.25) / 2, 0, 'front');
  // the gowning bench at the airlock, the white suits on their pegs
  const gown = new THREE.Group();
  add(gown, box(1.1, 0.42, 0.36), 0xd8d8d0, { y: 0.21 });
  for (let k = 0; k < 3; k++) add(gown, box(0.24, 0.8, 0.06), SUIT, { x: -0.36 + k * 0.36, y: 1.5, z: -0.12 });
  add(gown, box(1.2, 0.05, 0.05), IRON, { y: 1.95, z: -0.14 });
  R.add(gown, 8.1, D - 0.6, 0, 'front');
  R.solid(8.1, D - 0.6, { hu: 0.6, hv: 0.25 }, 1.2);
  // the demonstration table: a carrier of glowing wafers
  const demo = new THREE.Group();
  add(demo, box(0.3, 0.2, 0.26), 0xd8d8d0, { y: 0.1 });
  for (let k = 0; k < 5; k++) wafer(demo, 0, 0.06 + k * 0.03, 0, 0.1);
  wafer(demo, 0.32, 0.01, 0.1, 0.1);
  onDemo(R, demo);
  // station 1: the lithography bay — a spin coater, the mask aligner, the furnace tube
  const litho = new THREE.Group();
  const top = benchTop(litho, { color: 0xc8c8c0, top: 0xe0e0d8 });
  add(litho, cyl(0.14, 0.14, 0.16, 12), 0xd8d8d0, { x: -0.5, y: top + 0.08 });
  wafer(litho, -0.5, top + 0.17, 0, 0.09);
  add(litho, box(0.36, 0.3, 0.36), 0xe8e8e0, { x: 0.0, y: top + 0.15, z: -0.08 });
  add(litho, cyl(0.04, 0.04, 0.4, 8), 0x404448, { x: 0.0, y: top + 0.48, z: -0.08 });
  add(litho, cyl(0.07, 0.05, 0.08, 8), 0x404448, { x: 0.0, y: top + 0.32, z: 0.06 });
  add(litho, cyl(0.12, 0.12, 0.62, 12), 0xd8d8d0, { x: 0.45, y: top + 0.14, z: -0.1, rz: HALF });
  lit(litho, cyl(0.07, 0.07, 0.64, 10), 0xff9a4a, { x: 0.45, y: top + 0.14, z: -0.1, rz: HALF });
  atStation(R, 1, litho, { h: 1.4 });
  // station 2: the probe station — a wafer under the microscope, the needles on their arms
  const probe = new THREE.Group();
  const ptop = benchTop(probe, { color: 0xc8c8c0, top: 0xe0e0d8 });
  add(probe, cyl(0.2, 0.22, 0.06, 14), 0x505458, { y: ptop + 0.03 });
  wafer(probe, 0, ptop + 0.065, 0, 0.17);
  add(probe, box(0.08, 0.5, 0.08), 0x404448, { y: ptop + 0.3, z: -0.3 });
  add(probe, cyl(0.05, 0.04, 0.26, 8), 0x404448, { y: ptop + 0.35, z: -0.1, rx: 0.3 });
  for (const s of [-1, 1]) {
    add(probe, box(0.08, 0.06, 0.08), STEEL, { x: s * 0.32, y: ptop + 0.08, z: 0.05 });
    add(probe, box(0.26, 0.012, 0.012), STEEL, { x: s * 0.17, y: ptop + 0.1, z: 0.04, rz: s * 0.25, shadow: false });
  }
  screenOn(probe, { w: 0.42, h: 0.28, x: 0.45, y: ptop, z: -0.2, color: GLOW_AMBER, lines: 3, rng });
  atStation(R, 2, probe, { h: 1.4 });
  // two workers in white suits
  const white = { tunic: SUIT, hood: SUIT, head: 'hood', cape: false, apron: null, hose: 0xe8e8e2, belt: 0xd8d8d0, coif: SUIT, gown: SUIT, smock: SUIT, linen: SUIT, headdress: 'veil', tie: 0xd8d8d0 };
  keeper(R, 1, { role: 'worker', name: 'Sol', title: 'a clean-room worker', woman: false, chore: 'tend', look: white, wear: ['spectacles'], lines: ['One speck of dust on a wafer and the chip is scrap. Hence the suit.', 'We draw the circuit with light, a layer at a time — thirty layers, some of them.'] });
  keeper(R, 2, { role: 'worker', woman: true, chore: 'tend', look: white, wear: ['spectacles'] });
}

// --- the Machine Shop: mechanical ---
function gearAt(g, x, y, z, r, teeth, color, rx = 0) {
  add(g, cyl(r, r, 0.04, Math.max(10, teeth)), color, { x, y, z, rx });
  for (let k = 0; k < teeth; k++) {
    const a = (k / teeth) * Math.PI * 2;
    add(g, box(0.035, 0.04, r * 0.3), color, { x: x + Math.cos(a) * r * 1.05, y: y + (rx ? Math.sin(a) * r * 1.05 : 0), z: z + (rx ? 0 : Math.sin(a) * r * 1.05), ry: rx ? 0 : -a + HALF, rz: rx ? a : 0, rx, shadow: false });
  }
}
function workshop(R, rng) {
  const demo = new THREE.Group();
  gearAt(demo, -0.15, 0.02, 0, 0.14, 12, BRASS);
  gearAt(demo, 0.13, 0.02, 0.03, 0.09, 8, COPPER);
  onDemo(R, demo);
  // station 1: the lathe — its bed, the headstock and chuck, the tailstock, a steel bar between
  const lathe = new THREE.Group();
  add(lathe, box(0.5, 0.75, 1.4), 0x4a5a5a, { y: 0.375 });
  add(lathe, box(0.36, 0.1, 1.45), 0x6a7a7a, { y: 0.8 });
  add(lathe, box(0.42, 0.42, 0.34), 0x4a5a5a, { y: 1.06, z: -0.52 });
  add(lathe, cyl(0.11, 0.11, 0.08, 10), STEEL, { y: 1.06, z: -0.31, rx: HALF });
  add(lathe, cyl(0.035, 0.035, 0.6, 8), 0xb8bcc0, { y: 1.06, z: 0.02, rx: HALF });
  add(lathe, box(0.26, 0.24, 0.2), 0x4a5a5a, { y: 0.97, z: 0.5 });
  add(lathe, box(0.22, 0.12, 0.16), 0x5a6a6a, { y: 0.92, z: 0.02 });
  add(lathe, cyl(0.06, 0.06, 0.05, 8), IRON, { x: 0.22, y: 0.7, z: 0.3, rz: HALF });
  atStation(R, 1, lathe, { h: 1.4 });
  // station 2: the test bench — a frame that pulls a steel bar until it snaps
  const tb = new THREE.Group();
  add(tb, box(0.7, 0.3, 1.2), 0x3a4a5a, { y: 0.15 });
  for (const s of [-1, 1]) add(tb, cyl(0.05, 0.05, 2.0, 8), STEEL, { y: 1.3, z: s * 0.45 });
  add(tb, box(0.3, 0.16, 1.1), 0x3a4a5a, { y: 2.3 });
  add(tb, box(0.24, 0.12, 1.0), 0x4a5a6a, { y: 1.55 });
  add(tb, cyl(0.025, 0.025, 0.95, 8), 0xb8bcc0, { y: 0.95 });
  add(tb, cyl(0.014, 0.014, 0.06, 8), 0xb8bcc0, { y: 1.04 }); // the neck where it will part
  screenOn(tb, { w: 0.34, h: 0.22, x: 0, y: 0.3, z: 0.42, color: GLOW_GREEN, lines: 3, rng });
  atStation(R, 2, tb, { h: 2.4 });
  // along the back wall: the mill, the drill press, the 3D printer
  const mill = new THREE.Group();
  add(mill, box(0.5, 0.8, 0.5), 0x4a5a5a, { y: 0.4 });
  add(mill, box(0.7, 0.08, 0.36), 0x6a7a7a, { y: 0.86, z: 0.05 });
  add(mill, box(0.24, 1.5, 0.24), 0x4a5a5a, { y: 1.15, z: -0.15 });
  add(mill, box(0.3, 0.3, 0.4), 0x4a5a5a, { y: 1.75, z: 0.0 });
  add(mill, cyl(0.03, 0.03, 0.22, 6), STEEL, { y: 1.5, z: 0.1 });
  atBack(R, 2.6, mill, { hu: 0.4, hv: 0.3 });
  const drill = new THREE.Group();
  add(drill, cyl(0.25, 0.3, 0.08, 10), IRON, { y: 0.04 });
  add(drill, cyl(0.04, 0.04, 1.7, 8), STEEL, { y: 0.9, z: -0.1 });
  add(drill, box(0.3, 0.04, 0.3), 0x6a7a7a, { y: 0.8, z: 0.05 });
  add(drill, box(0.22, 0.3, 0.42), 0x4a5a5a, { y: 1.6, z: 0.02 });
  add(drill, cyl(0.015, 0.015, 0.2, 6), STEEL, { y: 1.35, z: 0.12 });
  atBack(R, 3.9, drill, { hu: 0.3, hv: 0.3 });
  const printer = new THREE.Group();
  add(printer, box(0.7, 0.75, 0.5), 0x5a4030, { y: 0.375 });
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) add(printer, box(0.03, 0.6, 0.03), IRON, { x: sx * 0.3, y: 1.05, z: sz * 0.2 });
  add(printer, box(0.66, 0.03, 0.46), IRON, { y: 1.35 });
  add(printer, box(0.08, 0.1, 0.08), 0x2a2e32, { y: 1.25, x: 0.05 });
  lit(printer, box(0.02, 0.03, 0.02), GLOW_RED, { y: 1.18, x: 0.05 });
  gearAt(printer, 0.05, 0.8, 0, 0.12, 10, 0x3a7ad0);
  atBack(R, 5.2, printer, { hu: 0.38, hv: 0.28 });
  keeper(R, 1, { name: 'Haldor', title: 'the machinist', woman: false, chore: 'tinker', wear: ['spectacles'], lines: ['Measure twice, cut once — and wear the glasses. The chips come off hot.', 'Every machine in here was made by another machine. The first ones by hand.'] });
}

const LABS = { servers, network, data, ai, circuits, logic, cleanroom, workshop };

// ======================================================================================
// OUT OF DOORS — the moving things and the landmarks
// ======================================================================================

// The brass orrery: a drum of stone, a ring of brass rails, and above it the sun and five worlds on arms that
// turn each at its own pace (P.live: the arms are Groups of their own, turned by P.animate).
function orrery(P, x, z) {
  const Y = P.groundAt(x, z);
  const base = new THREE.Group();
  add(base, cyl(2.6, 2.8, 0.5, 16), P.palette.wallDark, { y: 0.25 });
  add(base, cyl(2.3, 2.3, 0.08, 16), P.palette.wallLight, { y: 0.54 });
  add(base, cyl(0.22, 0.3, 1.6, 10), BRASS, { y: 1.3 });
  for (let k = 0; k < 12; k++) {
    const a = (k / 12) * Math.PI * 2;
    add(base, box(0.06, 0.9, 0.06), BRASS, { x: Math.cos(a) * 2.95, y: 0.45, z: Math.sin(a) * 2.95 });
  }
  add(base, hoop(2.95, 0.04, 28, 4), BRASS, { y: 0.9, rx: HALF });
  base.position.set(x, Y, z);
  P.g.add(base);
  P.solid(x, z, 3.1, { y1: Y + 2.2 });

  const sky = new THREE.Group();
  sky.add(glowing(ball(0.42, 12, 8), 0xffd070, { y: 2.3 }));
  sky.add(halo(0xffd070, 2.4, { y: 2.3, opacity: 0.45 }));
  add(sky, hoop(2.5, 0.03, 32, 4), BRASS, { y: 2.3, rx: HALF + 0.35 }); // the ecliptic, tilted
  add(sky, hoop(2.5, 0.03, 32, 4), BRASS, { y: 2.3, rx: 0.2 });
  const worlds = [
    { r: 0.8, size: 0.09, color: 0x9a8a7a, speed: 1.2 },
    { r: 1.2, size: 0.13, color: 0xe0c070, speed: 0.8 },
    { r: 1.65, size: 0.15, color: 0x4a86c8, speed: 0.55, moon: true },
    { r: 2.05, size: 0.11, color: 0xc0583a, speed: 0.38 },
    { r: 2.45, size: 0.24, color: 0xd8b080, speed: 0.2, ring: true },
  ];
  const arms = [];
  for (const w of worlds) {
    const arm = new THREE.Group();
    arm.position.y = 2.3;
    add(arm, box(w.r, 0.03, 0.03), BRASS, { x: w.r / 2 });
    add(arm, cyl(0.015, 0.015, 0.3, 4), BRASS, { x: w.r, y: 0.15 });
    add(arm, ball(w.size, 10, 7), w.color, { x: w.r, y: 0.3 });
    if (w.moon) add(arm, ball(0.04, 6, 4), 0xd8d8d0, { x: w.r + 0.22, y: 0.32 });
    if (w.ring) add(arm, hoop(w.size * 1.7, 0.02, 18, 3), 0xe8d0a0, { x: w.r, y: 0.3, rx: HALF + 0.4 });
    arm.rotation.y = w.speed * 7;
    sky.add(arm);
    arms.push([arm, w.speed]);
  }
  P.live(sky, { x, y: Y, z });
  P.animate((dt) => {
    for (const [arm, speed] of arms) arm.rotation.y += dt * speed * 0.25;
  });
}

// The robotics yard: a low railing round a square of iron plates, a table of blocks, and the brass arm on its
// turret — a jointed arm of four Groups (turret → shoulder → elbow → wrist) swung by P.animate.
function roboticsYard(P, x, z) {
  const Y = P.groundAt(x, z);
  const S = 7; // half the yard
  const yard = new THREE.Group();
  add(yard, box(S * 2, 0.04, S * 2), 0x5a5a60, { y: 0.02, shadow: false });
  for (let i = -S + 1; i < S; i += 2) {
    add(yard, box(S * 2, 0.045, 0.04), 0x46464c, { y: 0.03, z: i, shadow: false });
    add(yard, box(0.04, 0.045, S * 2), 0x46464c, { y: 0.03, x: i, shadow: false });
  }
  // the railing, open on the side toward the terrace's middle (+x) for a gate
  const rail = (x0, z0, x1, z1) => {
    const len = Math.hypot(x1 - x0, z1 - z0);
    const a = Math.atan2(z1 - z0, x1 - x0);
    add(yard, box(len, 0.05, 0.05), COPPER_DARK, { x: (x0 + x1) / 2, y: 0.95, z: (z0 + z1) / 2, ry: -a });
    add(yard, box(len, 0.04, 0.04), COPPER_DARK, { x: (x0 + x1) / 2, y: 0.5, z: (z0 + z1) / 2, ry: -a });
    for (let k = 0; k <= Math.round(len / 1.5); k++) {
      const t = k / Math.round(len / 1.5);
      add(yard, box(0.07, 1.0, 0.07), IRON, { x: x0 + (x1 - x0) * t, y: 0.5, z: z0 + (z1 - z0) * t });
    }
    P.block([Math.min(x0, x1) + x - 0.1, Math.max(x0, x1) + x + 0.1, Math.min(z0, z1) + z - 0.1, Math.max(z0, z1) + z + 0.1], { y0: Y - 0.3, y1: Y + 1.75 });
  };
  rail(-S, -S, S, -S);
  rail(-S, S, S, S);
  rail(-S, -S, -S, S);
  rail(S, -S, S, -1.6);
  rail(S, 1.6, S, S);
  // the table of blocks the arm works between
  for (const [tx, tz] of [[-2.6, 0], [2.6, 0]]) {
    add(yard, box(1.2, 0.8, 1.0), 0x5a4430, { x: tx, y: 0.4, z: tz });
    for (let k = 0; k < 3; k++) add(yard, box(0.22, 0.22, 0.22), [0xc0583a, 0x3a7ad0, 0xe0c040][k], { x: tx - 0.3 + k * 0.3, y: 0.91, z: tz + (k % 2 ? 0.2 : -0.2) });
    P.block([x + tx - 0.65, x + tx + 0.65, z + tz - 0.55, z + tz + 0.55], { y0: Y - 0.3, y1: Y + 1.1 });
  }
  add(yard, cyl(0.7, 0.85, 0.5, 12), IRON, { y: 0.25 });
  yard.position.set(x, Y, z);
  P.g.add(yard);
  P.solid(x, z, 1.1, { y1: Y + 2.8 });

  // the arm
  const turret = new THREE.Group();
  add(turret, cyl(0.5, 0.55, 0.4, 12), BRASS, { y: 0.2 });
  const shoulder = new THREE.Group();
  shoulder.position.y = 0.55;
  add(shoulder, ball(0.22, 10, 7), COPPER, {});
  add(shoulder, box(0.16, 1.4, 0.16), BRASS, { y: 0.7 });
  const elbow = new THREE.Group();
  elbow.position.y = 1.4;
  add(elbow, ball(0.16, 10, 7), COPPER, {});
  add(elbow, box(0.12, 1.1, 0.12), BRASS, { y: 0.55 });
  const wrist = new THREE.Group();
  wrist.position.y = 1.1;
  add(wrist, ball(0.11, 8, 6), COPPER, {});
  for (const s of [-1, 1]) add(wrist, box(0.04, 0.22, 0.08), IRON, { x: s * 0.07, y: 0.14 });
  wrist.add(glowing(box(0.05, 0.03, 0.03), GLOW_GREEN, { y: 0.02, z: 0.1 }));
  elbow.add(wrist);
  shoulder.add(elbow);
  turret.add(shoulder);
  P.live(turret, { x, y: Y + 0.5, z });
  // the loop: reach down to the left table, lift, swing round, set down on the right, and back
  P.animate((dt, t) => {
    const c = (t % 9) / 9; // a cycle every nine seconds
    const swing = Math.sin(c * Math.PI * 2);
    turret.rotation.y = HALF * swing;
    const reach = 0.5 + 0.5 * Math.cos(c * Math.PI * 4); // down twice a cycle, at either table
    shoulder.rotation.z = 0.25 + 0.55 * reach;
    elbow.rotation.z = 0.9 + 0.8 * reach;
    wrist.rotation.z = 0.4 - 0.3 * reach;
  });
}

// The Foundry's chimney: a brick stack on a stone foot, banded, smoke-blackened at its crown.
function chimney(P, x, z, y) {
  const g = new THREE.Group();
  add(g, box(2.6, 1.2, 2.6), P.palette.wallDark, { y: 0.6 });
  add(g, box(1.9, 14, 1.9), BRICK, { y: 7.6 });
  for (const h of [4, 8, 12]) add(g, box(2.05, 0.25, 2.05), tone(BRICK, 0.8), { y: h });
  add(g, box(2.2, 0.6, 2.2), 0x3a3030, { y: 14.7 });
  g.position.set(x, y, z);
  P.g.add(g);
  P.block([x - 1.3, x + 1.3, z - 1.3, z + 1.3], { y0: y - 0.3, y1: y + 15, sight: true });
}

// The engine on its stand: a cylinder, a crank and a flywheel that turns (props.js gearWheel's part).
function engine(P, x, z) {
  const Y = P.groundAt(x, z);
  const g = new THREE.Group();
  add(g, box(2.6, 0.5, 1.2), P.palette.wallDark, { y: 0.25 });
  add(g, box(2.2, 0.2, 0.9), IRON, { y: 0.6 });
  add(g, cyl(0.3, 0.3, 1.0, 12), COPPER, { x: -0.5, y: 1.0, rz: HALF });
  add(g, cyl(0.34, 0.34, 0.1, 12), BRASS, { x: -1.0, y: 1.0, rz: HALF });
  add(g, box(0.9, 0.08, 0.08), STEEL, { x: 0.3, y: 1.0 });
  add(g, box(0.3, 0.7, 0.3), IRON, { x: 0.7, y: 0.95, z: 0.3 });
  g.position.set(x, Y, z);
  g.rotation.y = Math.PI;
  P.g.add(g);
  P.block([x - 1.4, x + 1.4, z - 0.75, z + 0.75], { y0: Y - 0.3, y1: Y + 1.9 });
  const fly = PR.gearWheel({ r: 0.75, teeth: 18, spokes: 6, color: IRON, live: true });
  P.put(fly, { x: x - 0.7, z: z - 0.62, y: Y + 0.25, ry: 0, solid: false });
  const wheel = fly.userData.parts?.wheel;
  if (wheel) P.animate((dt) => (wheel.rotation.z -= dt * 1.6));
}

// The spark tower: a brick foot, a copper coil banded in brass, a crown of copper — and the arcs it throws,
// four violet bolts flickering on and off (a few UNLIT meshes in a P.live group: they move).
function sparkTower(P, x, z, y) {
  const g = new THREE.Group();
  add(g, box(3.2, 2.0, 3.2), BRICK, { y: 1.0 });
  add(g, box(3.5, 0.2, 3.5), tone(BRICK, 0.8), { y: 2.05 });
  add(g, cyl(0.85, 0.95, 7.0, 14), COPPER, { y: 5.6 });
  for (let k = 0; k < 20; k++) add(g, hoop(0.92, 0.05, 18, 4), k % 2 ? BRASS : COPPER_DARK, { y: 2.4 + k * 0.33, rx: HALF, shadow: false });
  add(g, hoop(1.7, 0.45, 20, 8), COPPER, { y: 9.6, rx: HALF });
  add(g, cyl(0.18, 0.18, 0.8, 8), BRASS, { y: 9.4 });
  // glass insulators on the foot's corners, and a ring of lightning rods
  for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
    add(g, cyl(0.05, 0.05, 2.0, 5), IRON, { x: sx * 1.45, y: 3.1, z: sz * 1.45 });
    add(g, cone08(), 0x8fd3d0, { x: sx * 1.45, y: 2.25, z: sz * 1.45 });
  }
  g.position.set(x, y, z);
  P.g.add(g);
  P.block([x - 1.7, x + 1.7, z - 1.7, z + 1.7], { y0: y - 0.3, y1: y + 10.5, sight: true });

  const sparks = new THREE.Group();
  const bolts = [];
  const rand = P.rng;
  for (let b = 0; b < 4; b++) {
    const a = (b / 4) * Math.PI * 2 + 0.4;
    const pieces = [];
    let px = Math.cos(a) * 2.0;
    let py = 9.6;
    let pz = Math.sin(a) * 2.0;
    for (let k = 0; k < 6; k++) {
      const nx = px + Math.cos(a) * (0.5 + rand() * 0.4) + (rand() - 0.5) * 0.4;
      const ny = py + (rand() - 0.6) * 0.6;
      const nz = pz + Math.sin(a) * (0.5 + rand() * 0.4) + (rand() - 0.5) * 0.4;
      const len = Math.hypot(nx - px, ny - py, nz - pz);
      const seg = box(0.06, 0.06, len);
      const m = new THREE.Mesh(seg);
      m.position.set((px + nx) / 2, (py + ny) / 2, (pz + nz) / 2);
      m.lookAt(nx, ny, nz);
      m.updateMatrix();
      pieces.push(seg.clone().applyMatrix4(m.matrix));
      px = nx;
      py = ny;
      pz = nz;
    }
    const bolt = glowing(mergeGeometries(pieces.map((p) => p.toNonIndexed())), GLOW_VIOLET);
    sparks.add(bolt);
    bolts.push(bolt);
  }
  const glow = halo(GLOW_VIOLET, 6, { y: 9.6, opacity: 0.35 });
  sparks.add(glow);
  P.live(sparks, { x, y, z });
  let next = 0;
  P.animate((dt, t) => {
    // more and brighter at dusk and after; a flicker every tenth of a second
    if (t < next) return;
    next = t + 0.08 + rand() * 0.1;
    const dusk = 0.35 + 0.65 * (daylight.night ?? 0);
    for (const b of bolts) b.visible = rand() < 0.3 * dusk + 0.05;
    glow.material.opacity = 0.15 + 0.3 * dusk * (bolts.some((b) => b.visible) ? 1 : 0.3);
  });
}
const cone08 = () => new THREE.ConeGeometry(0.16, 0.35, 6);

// The Slate Vault's rock: the hall cut into the peak — rock heaped over its back and sides, a round copper
// roundel on its front wall, and the cables running out of it along the cliff like vines.
function vaultRock(P, V) {
  if (!V) return;
  const b = V.bounds;
  const y = V.y;
  const g = new THREE.Group();
  const rand = P.rng;
  // the rock: a heap of hulls along the hall's back (its east side) and over its roof's back half
  for (let k = 0; k < 7; k++) {
    const cz = b.minZ - 1 + ((b.maxZ - b.minZ + 2) * (k + 0.5)) / 7;
    const cx = b.maxX + 2.5 + rand() * 1.5;
    const pts = [];
    for (let p = 0; p < 10; p++) pts.push([cx + (rand() - 0.5) * 7, y + rand() * (5.5 + rand() * 2.5), cz + (rand() - 0.5) * 5]);
    pts.push([cx - 3.5, y - 0.3, cz - 2.5], [cx + 3.5, y - 0.3, cz + 2.5], [cx - 3.5, y - 0.3, cz + 2.5], [cx + 3.5, y - 0.3, cz - 2.5]);
    g.add(mesh(hull(pts), tone(P.palette.rock, 0.9 + rand() * 0.2)));
  }
  P.g.add(g);
  P.block([b.maxX, Math.min(b.maxX + 7.5, 85.5), b.minZ - 1.5, b.maxZ + 1.5], { y0: y - 0.3, y1: y + 8, sight: true });
  // the round copper door: a strongbox's, a pace thick, swung open on its great hinge before the hall's south
  // end (the hall faces west: its front is x = b.minX) — the door a vault of slates deserves
  const door = new THREE.Group();
  add(door, cyl(1.5, 1.5, 0.3, 20), COPPER, { rx: HALF });
  add(door, hoop(1.5, 0.09, 24, 6), COPPER_DARK, {});
  for (let k = 0; k < 12; k++) {
    const a = (k / 12) * Math.PI * 2;
    add(door, ball(0.07, 5, 3), BRASS, { x: Math.cos(a) * 1.3, y: Math.sin(a) * 1.3, z: 0.16 });
  }
  add(door, hoop(0.45, 0.05, 14, 4), BRASS, { z: 0.2 });
  for (let k = 0; k < 3; k++) add(door, box(0.06, 0.9, 0.06), BRASS, { z: 0.22, rz: (k * Math.PI) / 3 });
  add(door, box(0.3, 3.2, 0.5), IRON, { x: -1.6, y: 0 }); // the hinge post
  const dx = b.minX - 1.6;
  const dz = b.maxZ - 2.2;
  door.position.set(dx, y + 1.65, dz);
  door.rotation.y = -HALF + 0.75; // its face toward the plaza, swung open
  P.g.add(door);
  // (its width runs along (sin 0.75, cos 0.75) on the map, as the turn above lays it)
  for (let k = -1; k <= 1; k++) P.solid(dx + Math.sin(0.75) * k * 1.1, dz + Math.cos(0.75) * k * 1.1, 0.45, { y0: y - 0.3, y1: y + 3.3 });
  // the cables out along the cliff
  for (const [dz, h] of [[0.7, 0.5], [1.2, 1.0]]) {
    const run = PR.pipeRun({ len: 10, r: 0.08, h, valve: false, drop: false, color: 0x2a2e32, stand: IRON });
    P.put(run, { x: (b.minX + b.maxX) / 2 + 1.5, z: b.maxZ + dz, y });
  }
}

// The Lattice's crystal spire: a cluster of glowing crystals over its dome, seen from every walk on the peak.
function crystalSpire(P, L) {
  const r = L.plan?.roofRect;
  if (!r) return;
  const c = L.frame.pt((r.x0 + r.x1) / 2, (r.z0 + r.z1) / 2);
  const top = L.y + r.y + (L.roofHeight ?? 2);
  const g = new THREE.Group();
  add(g, cyl(0.4, 0.6, 0.6, 8), BRASS, { y: 0.3 });
  g.add(glowing(gem(0.6), CRYSTAL, { y: 1.3 }));
  g.add(glowing(new THREE.OctahedronGeometry(0.35, 0).scale(1, 2.2, 1), CRYSTAL, { y: 2.3 }));
  for (let k = 0; k < 5; k++) {
    const a = (k / 5) * Math.PI * 2;
    g.add(glowing(new THREE.OctahedronGeometry(0.2, 0).scale(1, 2, 1), tone(CRYSTAL, 0.8), { x: Math.cos(a) * 0.55, y: 1.0, z: Math.sin(a) * 0.55, rz: Math.cos(a) * 0.4, rx: Math.sin(a) * 0.4 }));
  }
  g.add(halo(CRYSTAL, 5, { y: 1.6, opacity: 0.4 }));
  g.position.set(c.x, top - 0.2, c.z);
  P.g.add(g);
}

// Shared with the halls on the mountain's east terrace.
export function furnishComputing(room, rng) {
  (LABS[room.lab] ?? slateRoom)(room, rng);
}
