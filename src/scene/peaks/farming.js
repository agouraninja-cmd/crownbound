import * as THREE from 'three';
import { mesh, hull, tone } from '../meshUtils.js';
import * as CAT from '../../school/catalogue.js';
import { createPeak, hallsOf } from './kit.js';
import * as PR from './props.js';
import {
  box, cyl, ball, cone, hoop, lump, HALF, C, GLOW, add, lit, bar, beast, toft, benchTop, steelTable, bale, jar, seedTray,
  pottedPlant, churn, pail, hurdle, tyre, gambrelRoof, windmill, waterwheel, silo, grainBin, weatherMast, boxHive, bees,
  tractor, plough, dairy, glassRange, coldFrame, plotTag, channel, halo,
} from './farming-parts.js';

// GREENMANTLE — the Farming & Agriculture Campus. A summit worked like a farm: terraces of trial plots and
// orchard stepping down to the dock, paddocks with their beasts, a red gambrel barn with its silo, a glasshouse,
// a stone windmill turning on its knoll and a waterwheel fed from the mill pond. Gold, green and barn red.
//
//                 north look-out ─ the stack yard: ricks, the hay wagon ─ (the knoll y 4.5: the WINDMILL,
//   [ the weather mast ]  [ THE GREAT BARN (gambrel, hayloft door south) ] [ silo ]      the mill pond, the flume,
//                     the barnyard y 3: calf hutches, trough, the hay cart           the east look-out ►)
//                          ─────────── the north steps ───────────                 knoll steps ┘
//   west terrace y 1.5               the plaza y 0                              east terrace y 1.5
//   glass ranges, cold frames  │ herb beds · the bookcase │ the two ploughs      the waterwheel ▸ tail race
//  ◄ bridge  [ THE GLASSHOUSE ]─ west steps ── the Sheaf ── east steps ─[ THE MILL & MACHINE SHED ]   bridge ►
//   the demonstration beds     │ the great oak & its ring  │ the farmers' market   grain bins, the machinery yard
//   compost bays                     ─── the plaza steps ───
//   T2 y −1.5: the orchard and the apiary ── mid walk ── the paddocks: cattle, sheep, pigs, hens · the dairy
//                                ─── the field steps ───
//   T1 y −3: the trial plots (wheat, maize, sunflowers / beans, cabbages, pumpkins, herbs), the feeder channel
//                                ─── the dock steps ───
//   the dock pad y −4.5: Counselor Eli, the blimp's stage (south); decorative field terraces step down either side
//
// The halls face the plaza from three sides: the Great Barn south down the north steps (the first thing seen from
// the dock, its gable and hayloft door square on the axis), the Glasshouse east, the Mill & Machine Shed west.
// Sight lines: dock → plaza → barn gable on one axis; the windmill on its knoll over the east terrace; the silo and
// the mast on the skyline either side of the barn. West bridge (z −4) to Laurelcrest, east (z 8) to the Commons.
// x runs east, z south (north is −z). Every lab room is furnished for its lab (livestock, soil, greenhouse,
// workshop, kitchen; the Hayloft and the Counting Loft with a subject's touch) in the ROOM FRAME (hallkit.js).
// Moving things: the windmill's sails, the waterwheel, the anemometer and vane, the bees (P.live + P.animate).

const TAU = Math.PI * 2;
const SUIT = 0xf2f1ea;
const BEEKEEPER = { tunic: SUIT, hood: SUIT, head: 'hood', cape: false, apron: null, hose: 0xe8e8e2, belt: 0xd8d8d0, coif: SUIT, gown: SUIT, smock: SUIT, linen: SUIT, headdress: 'veil', tie: 0xd8d8d0 };
const cap = (s) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : s);
const hallName = (id) => cap(CAT.HALLS?.[id]?.name ?? id);
const peakName = (id) => CAT.CAMPUSES?.[id]?.name ?? id;
const face = (fx, fz, tx, tz) => Math.atan2(tx - fx, tz - fz);

// fold a group's child Groups into it (each mesh keeps where it stands), so P.live makes one draw call of it
function flatten(group) {
  group.updateMatrixWorld(true);
  const kids = group.children.filter((c) => c.isGroup);
  for (const k of kids) {
    flatten(k);
    for (const m of [...k.children]) group.attach(m);
    group.remove(k);
  }
  return group;
}
// a beast turned to face +z (the village's face +x), for R.add / P.g placing
function beastZ(kind, rng, opts) {
  const g = new THREE.Group();
  const b = beast(kind, rng, opts);
  b.rotation.y = -HALF;
  g.add(b);
  return g;
}

export function buildPeak({ clock = () => new Date() } = {}) {
  const P = createPeak({ id: 'farming', clock, bridge: 'timber' });
  const pal = P.palette;
  const rng = P.rng;

  // ==================================================================================
  // THE LAND: the dock below, the fields and paddocks stepping up to the plaza, three terraces about it
  // ==================================================================================
  P.pad('dock-pad', [-16, 16, 50, 62], -4.5, { ground: 'cobble', rail: 'wall', face: 'rock' });
  P.pad('dock-lip-w', [-16, -3, 46, 50], -4.5, { ground: 'cobble', rail: 'wall', face: 'rock' });
  P.pad('dock-lip-e', [3, 16, 46, 50], -4.5, { ground: 'cobble', rail: 'wall', face: 'rock' });
  P.stair('dock-steps', [-3, 3, 46, 50], 'z', -3, -4.5);
  // T1: the trial plots
  P.pad('fields-w', [-46, -4, 34, 46], -3, { ground: 'field', rail: 'fence', face: 'wall' });
  P.pad('fields-path', [-4, 4, 34, 46], -3, { ground: 'gravel', rail: 'fence', face: 'wall' });
  P.pad('fields-e', [4, 46, 34, 46], -3, { ground: 'field', rail: 'fence', face: 'wall' });
  P.stair('field-steps', [-3, 3, 30, 34], 'z', -1.5, -3);
  // T2: the orchard, the paddocks
  P.pad('orchard', [-66, -5, 16, 30], -1.5, { ground: 'lawn', rail: 'hedge', face: 'wall' });
  P.pad('mid-walk', [-5, 5, 16, 30], -1.5, { ground: 'gravel', rail: 'fence', face: 'wall' });
  P.pad('paddocks', [5, 66, 16, 30], -1.5, { ground: 'lawn', rail: 'fence', face: 'wall' });
  P.pad('t2-lip-w', [-46, -3, 30, 34], -1.5, { ground: 'lawn', rail: 'hedge', face: 'wall' });
  P.pad('t2-lip-e', [3, 46, 30, 34], -1.5, { ground: 'gravel', rail: 'fence', face: 'wall' });
  P.stair('plaza-steps', [-5, 5, 12, 16], 'z', 0, -1.5);
  // the plaza: a cross of cobbles, four quarters about it
  P.pad('plaza-n', [-5, 5, -22, -9], 0, { ground: 'cobble', rail: 'balustrade', face: 'wall' });
  P.pad('plaza-x', [-32, 32, -9, 1], 0, { ground: 'cobble', rail: 'balustrade', face: 'wall' });
  P.pad('plaza-s', [-5, 5, 1, 12], 0, { ground: 'cobble', rail: 'balustrade', face: 'wall' });
  P.pad('green-nw', [-32, -5, -22, -9], 0, { ground: 'lawn', rail: 'hedge', face: 'wall' });
  P.pad('green-ne', [5, 32, -22, -9], 0, { ground: 'lawn', rail: 'hedge', face: 'wall' });
  P.pad('green-sw', [-32, -5, 1, 12], 0, { ground: 'lawn', rail: 'hedge', face: 'wall' });
  P.pad('market', [5, 32, 1, 12], 0, { ground: 'cobble', rail: 'balustrade', face: 'wall' });
  P.pad('plaza-lip-w', [-32, -5, 12, 16], 0, { ground: 'lawn', rail: 'hedge', face: 'wall' });
  P.pad('plaza-lip-e', [5, 32, 12, 16], 0, { ground: 'cobble', rail: 'balustrade', face: 'wall' });
  // the west terrace (the Glasshouse and its gardens) and the east (the Mill & Machine Shed and its yard)
  P.pad('west', [-86, -36, -30, 16], 1.5, { ground: 'lawn', rail: 'hedge', face: 'wall' });
  P.pad('west-lip-n', [-36, -32, -22, -8], 1.5, { ground: 'lawn', rail: 'hedge', face: 'wall' });
  P.pad('west-lip-s', [-36, -32, 0, 16], 1.5, { ground: 'lawn', rail: 'hedge', face: 'wall' });
  P.stair('west-steps', [-36, -32, -8, 0], 'x', 1.5, 0);
  P.pad('east', [36, 86, -30, 16], 1.5, { ground: 'cobble', rail: 'fence', face: 'wall' });
  P.pad('east-lip-n', [32, 36, -22, -8], 1.5, { ground: 'cobble', rail: 'fence', face: 'wall' });
  P.pad('east-lip-s', [32, 36, 0, 16], 1.5, { ground: 'cobble', rail: 'fence', face: 'wall' });
  P.stair('east-steps', [32, 36, -8, 0], 'x', 0, 1.5);
  // the barnyard to the north, and the knoll where the windmill stands
  P.pad('north', [-36, 36, -62, -28], 3, { ground: 'dirt', rail: 'fence', face: 'wall' });
  P.pad('north-lip-w', [-36, -5, -28, -22], 3, { ground: 'dirt', rail: 'fence', face: 'wall' });
  P.pad('north-lip-e', [5, 36, -28, -22], 3, { ground: 'dirt', rail: 'fence', face: 'wall' });
  P.stair('north-steps', [-5, 5, -28, -22], 'z', 3, 0);
  P.pad('knoll', [40, 86, -62, -30], 4.5, { ground: 'lawn', rail: 'fence', face: 'rock' });
  P.pad('knoll-lip-n', [36, 40, -62, -50], 4.5, { ground: 'lawn', rail: 'fence', face: 'rock' });
  P.pad('knoll-lip-s', [36, 40, -44, -30], 4.5, { ground: 'lawn', rail: 'fence', face: 'rock' });
  P.stair('knoll-steps', [36, 40, -50, -44], 'x', 3, 4.5);
  // field terraces stepping down the south slope (seen, not walked: a kerb and the drop)
  const LOW = [
    ['sw1', [-46, -16, 46, 56], -5.6, 'wheat', 1], ['sw2', [-40, -16, 56, 64], -7, 'wheat', 0], ['sw0', [-62, -46, 30, 50], -4.6, 'wheat', 2],
    ['se0', [46, 62, 30, 50], -4.6, 'wheat', 2], ['se1', [16, 46, 46, 56], -5.6, 'wheat', 1], ['se2', [16, 40, 56, 64], -7, 'wheat', 0],
    ['w-low', [-80, -66, 16, 34], -3.2, 'vine', 2], ['e-low', [66, 80, 16, 34], -3.2, 'wheat', 2],
  ];
  for (const [id, r, y] of LOW) P.pad(id, r, y, { ground: 'field', rail: 'kerb', face: 'wall' });

  // ==================================================================================
  // THE HALLS (every one the catalogue gives Greenmantle)
  // ==================================================================================
  const PLACING = {
    barn: { x: 0, z: -32, face: 's' },
    glass: { x: -42, z: -4, face: 'e' },
    mill: { x: 42, z: -18, face: 'w' },
  };
  const STYLE = {
    barn: { shell: true, arcade: 'post', windows: 'square', stair: 'left', large: true, palette: { wall: C.barn, wallLight: C.trim, wallDark: C.barnDark, roof: C.shingle, roofDark: C.shingleDark, deep: 0x4a2018 } },
    glass: { roof: 'glass', arcade: 'column', windows: 'arch', large: true, palette: { wall: 0xd8ccb0, wallLight: 0xf0e8d4, wallDark: 0xa8987a } },
    mill: { roof: 'gable', arcade: 'post', windows: 'square', large: ['eidsvaag'], palette: { wall: 0xcfc2a0, wallLight: 0xeae2cc, wallDark: 0xa8997a, roof: 0xb8774a, roofDark: 0x8a5634 } },
  };
  const H = {};
  for (const id of hallsOf('farming')) {
    if (!PLACING[id]) throw new Error(`Greenmantle: the catalogue gives it a hall "${id}" that farming.js has no plot for`);
    H[id] = P.hall(id, PLACING[id], STYLE[id] ?? {});
  }
  if (H.barn) gambrelRoof(H.barn, rng);
  if (H.mill) machineShedRoof(H.mill);
  if (H.glass) glasshouseDress(H.glass, rng);

  for (const hall of Object.values(H)) {
    for (const R of Object.values(hall.rooms)) {
      const build = LABS[R.id] ?? LABS[R.lab];
      if (build) build(R, rng);
    }
  }

  // ==================================================================================
  // THE PLAZA: the Sheaf, the great oak, the herb beds and the bookcase, the two ploughs, the market
  // ==================================================================================
  sheaf(P, 0, -4);
  P.exhibit({ x: 0, z: -0.9, label: 'the Sheaf', title: 'The Sheaf', text: 'Wheat, rice and maize are all grasses, and together they give people about half of all the food energy they eat. A wheat field is mostly sunlight, water and air: the grain builds itself from carbon dioxide.' });
  for (const [x, z] of [[-3.4, -4], [3.4, -4]]) P.put(PR.flowerBed({ w: 1.6, d: 3.2, blooms: [0xf2c94a, 0xe08a3a, 0xf4efe2] }), { x, z, solid: false });

  // the great oak and its ring of benches (south-west green)
  P.put(PR.tree({ kind: 'oak', rng, h: 10 }), { x: -18, z: 6 });
  for (let k = 0; k < 8; k++) {
    const a = (k / 8) * TAU + 0.2;
    if (k === 2) continue; // the gap toward the plaza
    P.put(PR.bench({ len: 1.5, back: true, color: C.oak }), { x: -18 + Math.sin(a) * 3.4, z: 6 + Math.cos(a) * 3.4, ry: a });
  }
  P.exhibit({ x: -18, z: 10.8, label: 'the great oak', title: 'The Great Oak', text: 'An oak this size drinks over a hundred gallons of water on a summer day and can drop thousands of acorns in a good year. Farmers once fattened their pigs on acorns in the woods each autumn.' });
  for (const [x, z] of [[-28, 3], [-8, 3]]) P.put(PR.tree({ kind: 'cherry', rng, h: 3.8 }), { x, z });

  // the herb garden (north-west green) and the bookcase under its awning
  for (let i = 0; i < 2; i++) {
    const z = -18.4 + i * 4.4;
    P.put(PR.cropRow({ len: 7, kind: 'herb', rng }), { x: -14, z, solid: false });
    P.put(PR.cropRow({ len: 7, kind: i % 2 ? 'cabbage' : 'herb', rng }), { x: -24.5, z, solid: false });
  }
  P.bookcase({ x: -31.2, z: -15, ry: HALF });
  P.put(PR.awning({ w: 3.2, d: 1.8, h: 2.6, color: 0xd9b23a }), { x: -30.8, z: -15, ry: HALF, solid: false });
  P.put(PR.bench({ len: 1.8, back: true, color: C.oak }), { x: -27.4, z: -12.2, ry: -HALF - 0.3 });

  // the two ploughs (north-east green): the old wooden ard and the steel moldboard, side by side
  const ard = new THREE.Group();
  bar(ard, [0, 0.1, -1.4], [0, 1.0, 1.6], 0.14, C.oakDark);
  bar(ard, [0, 0.12, -0.6], [0, 0.05, -1.6], 0.12, C.oak);
  bar(ard, [0, 0.05, -1.6], [0, 0.0, -2.0], 0.08, C.iron);
  bar(ard, [0, 0.12, -1.0], [0, 1.1, -1.5], 0.08, C.oak);
  add(ard, box(0.5, 0.06, 0.06), C.oak, { y: 1.12, z: -1.52 });
  ard.position.set(14, 0.35, -15);
  P.g.add(ard);
  const steel = plough(rng);
  steel.position.set(20, 0.35, -15);
  P.g.add(steel);
  for (const x of [14, 20]) {
    add(P.g, box(2.4, 0.35, 4.6), C.stone, { x, y: 0.175, z: -15 });
    P.block([x - 1.2, x + 1.2, -17.3, -12.7], { y1: 0.35 + 1.2 });
  }
  P.exhibit({ x: 17, z: -11.4, label: 'the two ploughs', title: 'The Ard and the Moldboard', text: 'The old ard only scratches a groove; the moldboard plough cuts a slice of soil and turns it over, burying weeds and old stalks. Today many farms plough less or not at all — no-till keeps the soil covered and its life undisturbed.' });
  for (const [x, z] of [[9, -20], [26, -20], [9, -11], [28, -11]]) P.put(PR.tree({ kind: 'cherry', rng, h: 4 }), { x, z });
  P.put(PR.bench({ len: 1.8, back: true, color: C.oak }), { x: 17, z: -20.6, ry: 0 });
  for (const [x, z, ry] of [[24, -14.2, 0.4], [25, -13.6, 2.2], [11, -16.8, -1]]) {
    const hen = beast(ry > 1 ? 'cock' : 'hen', rng);
    hen.position.set(x, 0, z);
    hen.rotation.y = ry;
    P.g.add(hen);
  }

  // the farmers' market (south-east): three stalls, their crates and sacks, the sellers
  for (const [i, x] of [12, 18.5, 25].entries()) {
    P.put(PR.marketStall({ w: 3.0, d: 1.4, wares: 'produce', color: [0xd9b23a, 0x4f8a3a, 0xb8432e][i] }), { x, z: 7.6, ry: Math.PI });
    P.put(PR.crate({ w: 0.6, h: 0.45, d: 0.6, open: true, full: [C.tomato, 0x8ab87a, 0xe0a020][i] }), { x: x - 1.9, z: 6.6, ry: 0.2 });
    P.put(PR.sack({ n: 2 }), { x: x + 1.9, z: 6.8, solid: false });
  }
  P.person({ id: 'farming:seller', role: 'worker', x: 18.5, z: 9.2, facing: Math.PI, woman: true, chore: 'setdown', name: 'Odile', title: 'a market grower', lines: ['Sold straight from the farm, I keep most of the price. Through a supermarket a grower may see about fifteen cents of each food dollar.', 'Tomatoes picked ripe this morning. Taste one — that is the whole sales pitch.'] });
  P.put(PR.cart({ w: 1.8, d: 1.0, load: 'hay' }), { x: 29.6, z: 9.5, ry: 0.3 });
  P.put(PR.noticeBoard({ w: 1.8, h: 1.1 }), { x: 30.6, z: 3, ry: -HALF });

  // the pump and its trough at the market's corner; the rill that runs from it to the edge and spills below
  P.put(PR.trough({ len: 1.8, w: 0.6 }), { x: 6.4, z: 2.6, ry: HALF });
  const pump = new THREE.Group();
  add(pump, box(0.4, 1.3, 0.4), 0x3e5a48, { y: 0.65 });
  add(pump, cyl(0.06, 0.06, 0.6, 6), 0x3e5a48, { y: 1.05, z: 0.32, rx: HALF - 0.4 });
  bar(pump, [0, 1.35, 0], [0, 1.6, -0.7], 0.06, 0x3e5a48);
  pump.position.set(6.4, 0, 1.3);
  P.g.add(pump);
  P.solid(6.4, 1.3, 0.3);
  const rill = new THREE.Group();
  channel(rill, { len: 12, w: 0.7, h: 0.14 });
  rill.position.set(5.8, 0, 9.7);
  P.g.add(rill);
  add(P.g, box(0.4, 0.08, 1.3), C.water, { x: 5.8, y: -0.75, z: 16.3, rx: 1.2, shadow: false });
  const basin = new THREE.Group();
  add(basin, box(2.2, 0.45, 1.6), C.stoneDark, { y: 0.22 });
  add(basin, box(1.9, 0.04, 1.3), C.water, { y: 0.4, shadow: false });
  basin.position.set(6.4, -1.5, 17.0);
  P.g.add(basin);
  P.block([5.3, 7.5, 16.2, 17.8], { y1: -1.5 + 1.2 });

  // lamps and benches about the cross
  for (const [x, z] of [[-6, -20], [6, -20], [-6, 10], [6, 11.5], [-30, -4], [30, -4]]) P.put(PR.lampPost({ h: 3.2, color: C.oakDark }), { x, z });
  for (const [x, z, ry] of [[-9, 0.2, Math.PI], [9, 0.2, Math.PI], [-9, -8.2, 0], [9, -8.2, 0]]) P.put(PR.bench({ len: 1.8, back: true, color: C.oak }), { x, z, ry });

  // ==================================================================================
  // T2: THE ORCHARD AND THE APIARY (west) · THE PADDOCKS AND THE DAIRY (east)
  // ==================================================================================
  for (const z of [19.5, 24, 28.2]) {
    for (let x = -48; x <= -12; x += 7.2) P.put(PR.tree({ kind: 'apple', rng, h: 3.6 + rng() * 0.6 }), { x: x + (z > 23 ? 3 : 0), z });
  }
  P.put(PR.ladder({ h: 3.0 }), { x: -31, z: 24.9, ry: 0.3, solid: false });
  P.put(PR.crate({ w: 0.6, h: 0.45, d: 0.6, open: true, full: 0xc8362a }), { x: -32.4, z: 25.8 });
  P.person({ id: 'farming:picker', role: 'worker', x: -30.2, z: 25.4, facing: Math.PI + 0.3, woman: true, chore: 'reach' });
  // the apiary at the orchard's west end: box hives in a row, old straw skeps on their bench, the bees about them
  for (let k = 0; k < 6; k++) {
    const h = boxHive(rng, { color: C.hive[k % 4], supers: 1 + (k % 3) });
    h.position.set(-62.8 + (k % 2) * 3.2, -1.5, 18.6 + Math.floor(k / 2) * 3.6);
    h.rotation.y = HALF;
    P.g.add(h);
    P.solid(h.position.x, h.position.z, 0.45, { y1: -1.5 + 1.5 });
  }
  P.put(PR.skep({ n: 3 }), { x: -56.2, z: 28.6, ry: Math.PI });
  const swarm = new THREE.Group();
  for (const [x, z] of [[-62.2, 18.6], [-59, 22.2], [-62.2, 25.8]]) {
    const b = bees(rng, { n: 12, r: 1.2, h: 1.6 });
    b.position.set(x + 0.8, 0, z);
    swarm.add(b);
  }
  P.live(swarm, { x: 0, y: -1.5, z: 0 });
  P.animate((dt, t) => {
    swarm.children.forEach((b, i) => {
      b.rotation.y = t * (0.9 + i * 0.3) * (i % 2 ? -1 : 1);
      b.position.y = Math.sin(t * 2 + i) * 0.12;
    });
  });
  P.person({ id: 'farming:beekeeper', role: 'worker', x: -58.4, z: 20.4, facing: -HALF, look: BEEKEEPER, chore: 'tend', name: 'Silas', title: 'the beekeeper', lines: ['Most apple varieties cannot set fruit on their own pollen. The bees carry it from one tree to the next.', 'A strong hive in summer holds twenty to sixty thousand bees. Only one of them is the queen.'] });
  P.exhibit({ x: -56.6, z: 22.2, y: -1.5, label: 'the apiary', title: 'The Apiary', text: 'Bees and other pollinators are needed for about a third of the food we eat, from apples to almonds. A worker bee makes about a twelfth of a teaspoon of honey in her whole life.' });

  // the mid walk: a bench and a sign at the fork
  P.put(PR.bench({ len: 1.8, back: true, color: C.oak }), { x: -4, z: 22.5, ry: HALF });
  for (const [x, z] of [[4.4, 17], [-4.4, 29]]) P.put(PR.lampPost({ h: 3.0, color: C.oakDark }), { x, z });

  // the paddocks: a white rail fence along the walk, pens behind it, the beasts in them
  paddocks(P, rng);
  const dy = dairy(rng, { w: 7, d: 7, h: 3.2 });
  dy.position.set(61.5, -1.5, 24.6);
  dy.rotation.y = Math.PI;
  P.g.add(dy);
  P.block([57.8, 65.2, 20.9, 28.3], { y1: -1.5 + 4, sight: true });
  for (const [x, z] of [[59.6, 19.8], [60.2, 19.4]]) churn(P.g, { x, y: -1.5, z });
  pail(P.g, { x: 63, y: -1.5, z: 19.8 });
  P.person({ id: 'farming:dairymaid', role: 'worker', x: 62.8, z: 18.6, facing: Math.PI, woman: true, chore: 'pail', name: 'Greta', title: 'the dairy hand', lines: ['Pasteurizing means heating milk to about 161 degrees for fifteen seconds, then cooling it fast. It kills the germs, not the flavor.', 'A good dairy cow gives over six gallons of milk a day.'] });
  P.exhibit({ x: 61.5, z: 18.2, y: -1.5, label: 'the dairy', title: 'The Dairy', text: 'Milk is kept cool from the moment it leaves the cow. Cream rises because fat is lighter than water; churn it long enough and the fat clumps into butter.' });

  // ==================================================================================
  // T1: THE TRIAL PLOTS
  // ==================================================================================
  trialPlots(P, rng);
  const crow = PR.scarecrow({ h: 2.1 });
  P.put(crow, { x: -22, z: 40.6 });
  P.person({ id: 'farming:researcher', role: 'assistant', x: 6.2, z: 39.6, facing: HALF, woman: true, chore: 'tally', name: 'Imani', title: 'a crop researcher', lines: ['Same seed, four plots, four treatments. Then we weigh every harvest and let the numbers argue.', 'Beans and peas host bacteria on their roots that fix nitrogen from the air. Next year’s wheat goes where they grew.'] });
  P.exhibit({ x: -4.6, z: 40, y: -3, label: 'the trial plots', title: 'The Trial Plots', text: 'Each crop grows here in rotation: grain, then a legume, then roots, then back to grain. Changing crops each year starves the pests and diseases of one crop, and the legumes leave nitrogen in the soil for the next.' });

  // the low terraces: a crop each, a rick or two
  for (const [id, r, y, kind, rows] of LOW) {
    const [x0, x1, z0, z1] = r;
    const step = (z1 - z0) / (rows + 1);
    for (let k = 0; k < rows; k++) {
      const z = z0 + step * (k + 1);
      P.put(PR.cropRow({ len: x1 - x0 - 3, kind, rng }), { x: (x0 + x1) / 2, y, z, solid: false });
    }
    if (id === 'sw1' || id === 'se1') P.put(PR.haystack({ r: 1.3, h: 2.6 }), { x: id === 'sw1' ? -20 : 42, y, z: 54.2, solid: false });
  }

  // ==================================================================================
  // THE WEST TERRACE: the glass ranges, cold frames, the demonstration beds, the compost bays
  // ==================================================================================
  for (const z of [-22.6]) {
    const gr = glassRange(rng, { len: 18, w: 4.6 });
    gr.position.set(-72, 1.5, z);
    P.g.add(gr);
    P.block([-81, -63, z - 2.45, z + 2.45], { y1: 1.5 + 3.6 });
  }
  for (const [x, z] of [[-79, -13.6], [-75.6, -13.6], [-72.2, -13.6], [-66, -13.6]]) {
    const cf = coldFrame(rng, { len: 2.6, d: 1.1 });
    cf.position.set(x, 1.5, z);
    P.g.add(cf);
    P.block([x - 1.35, x + 1.35, z - 0.6, z + 0.6], { y1: 1.5 + 0.8 });
  }
  // the demonstration beds: raised beds of what a kitchen garden grows
  const BEDS = ['cabbage', 'beans', 'herb', 'pumpkin', 'sunflower', 'cabbage'];
  BEDS.forEach((kind, i) => {
    const x = -78 + (i % 3) * 7.2;
    const z = 4.6 + Math.floor(i / 3) * 5.6;
    add(P.g, box(5.4, 0.4, 2.2), C.oak, { x, y: 1.5 + 0.2, z });
    add(P.g, box(5.2, 0.05, 2.0), C.soil, { x, y: 1.5 + 0.41, z, shadow: false });
    for (const dz of [-0.5, 0.5]) P.put(PR.cropRow({ len: 4.8, kind, rng, ridge: false }), { x, y: 1.5 + 0.4, z: z + dz, solid: false });
    P.block([x - 2.7, x + 2.7, z - 1.1, z + 1.1], { y1: 1.5 + 1.0 });
    plotTag(P.g, { x: x - 2.4, z: z + 1.25 });
    P.g.children[P.g.children.length - 1].position.y += 1.5;
    P.g.children[P.g.children.length - 2].position.y += 1.5;
  });
  P.person({ id: 'farming:gardener', role: 'worker', x: -70.8, z: 7.4, facing: Math.PI, chore: 'reach', name: 'Tomas', title: 'the garden steward', lines: ['Raised beds warm up sooner in spring and drain after rain. Fill them with compost and the soil never gets walked on.', 'Plant tall crops on the north side of a bed so they do not shade the short ones.'] });
  // the compost bays: three slatted bins, last year's heap, this year's, and the one still being built
  compostBays(P, -58, 12.6);
  P.exhibit({ x: -58, z: 10.2, y: 1.5, label: 'the compost bays', title: 'The Compost Bays', text: 'A well-built heap heats to between 130 and 160 degrees in the middle — hot enough to kill most weed seeds. Turned and moved bay to bay, kitchen scraps and straw become dark, crumbly soil in a few months.' });
  P.exhibit({ x: -72, z: -16.4, y: 1.5, label: 'the glass ranges', title: 'The Glass Ranges', text: 'Glass lets sunlight in and holds the warmth, so seedlings start weeks before the last frost. The roof vents are opened on hot days: a glasshouse can cook its plants as easily as warm them.' });
  P.put(PR.tree({ kind: 'olive', rng, h: 4 }), { x: -82, z: 13 });
  P.put(PR.tree({ kind: 'birch', rng, h: 6 }), { x: -62, z: 14.4 });
  for (const [x, z] of [[-48, 6], [-48, -14.8]]) P.put(PR.lampPost({ h: 3.2, color: C.oakDark }), { x, z });
  P.put(PR.handcart({ load: 'sacks' }), { x: -64.4, z: -10.2, ry: 0.6 });

  // ==================================================================================
  // THE EAST TERRACE: the grain bins, the machinery yard, the waterwheel and its race
  // ==================================================================================
  for (const x of [64, 72]) {
    const b = grainBin(rng, { r: 2.6, h: 6 });
    b.position.set(x, 1.5, -10);
    b.rotation.y = Math.PI;
    P.g.add(b);
    P.solid(x, -10, 2.95, { y1: 1.5 + 8 });
  }
  // the auger leaning up to their tops
  bar(P.g, [68, 1.9, -4.6], [66.2, 9.6, -9.6], 0.3, C.galv);
  add(P.g, box(0.8, 0.8, 1.0), 0x5a5a5e, { x: 68, y: 2.0, z: -4.4 });
  P.solid(68, -4.4, 0.6);
  P.exhibit({ x: 68, z: -2.8, y: 1.5, label: 'the grain bins', title: 'The Grain Bins', text: 'Grain is dried to about fifteen percent moisture before it is stored, or molds and insects spoil it. Fans in the floor push air up through the bin to keep it cool and dry.' });
  // the machinery yard
  const tr = tractor(rng);
  tr.position.set(66, 1.5, 9);
  tr.rotation.y = -HALF - 0.3;
  P.g.add(tr);
  P.solid(66, 9, 1.6, { y1: 1.5 + 2.6 });
  const pl = plough(rng);
  pl.position.set(71.5, 1.5, 10.4);
  pl.rotation.y = 0.2;
  P.g.add(pl);
  P.solid(71.5, 10.4, 1.2, { y1: 1.5 + 1.0 });
  seedDrill(P, 59, 12);
  P.person({ id: 'farming:mechanic', role: 'worker', x: 63.6, z: 10.6, facing: face(63.6, 10.6, 66, 9), chore: 'tinker', name: 'Dev', title: 'the yard mechanic', lines: ['The PTO shaft turns at a standard speed — 540 or 1,000 rpm — so any make of tractor can run any make of tool.', 'Grease every fitting before the season, not after the breakdown.'] });
  P.exhibit({ x: 66, z: 12.4, y: 1.5, label: 'the tractor', title: 'The Tractor', text: 'A tractor is a power plant on wheels: it pulls a plough through its drawbar, lifts tools on its three-point hitch, and drives them through its power take-off shaft. The big back wheels give it grip in soft ground.' });
  for (const [x, z] of [[46, 13.6], [80, -4]]) P.put(PR.lampPost({ h: 3.2, color: C.oakDark }), { x, z });
  P.put(PR.barrel({ r: 0.35, h: 0.9, color: 0x5a6a4a }), { x: 76, z: 13.4 });
  P.put(PR.barrel({ r: 0.35, h: 0.9, color: 0x5a6a4a }), { x: 76.9, z: 13.0 });
  P.put(PR.timberStack({}), { x: 80, z: 7.6, ry: HALF });

  // the waterwheel, fed by a flume from the mill pond on the knoll, and its tail race
  waterworks(P, rng);

  // ==================================================================================
  // THE NORTH TERRACE: the barnyard, the silo, the stack yard, the weather mast
  // ==================================================================================
  const sl = silo(rng, { r: 3, h: 15 });
  sl.position.set(15.5, 3, -40);
  sl.rotation.y = Math.PI * 0.85;
  P.g.add(sl);
  P.solid(15.5, -40, 3.3, { y1: 3 + 18 });
  P.exhibit({ x: 15.5, z: -35.6, y: 3, label: 'the silo', title: 'The Silo', text: 'Green corn and grass are chopped and packed in airtight; bacteria turn their sugars to lactic acid, and the pickled crop — silage — keeps for a year. It feeds the herd all winter.' });
  // the barnyard: hay cart, trough, calf hutches by the barn's east side, a dog and the barn cat
  P.put(PR.cart({ w: 2.0, d: 1.1, load: 'hay' }), { x: -10.5, z: -27.4, ry: HALF + 0.2 });
  P.put(PR.trough({ len: 2.4, w: 0.7 }), { x: 10, z: -30.4 });
  for (let k = 0; k < 3; k++) {
    const hut = calfHutch();
    hut.position.set(24 + k * 2.4, 3, -31.4);
    P.g.add(hut);
    P.block([24 + k * 2.4 - 0.55, 24 + k * 2.4 + 0.55, -32.6, -30.4], { y1: 3 + 1.4 });
  }
  const calf = beastZ('cow', rng, { s: 0.55, colour: 0xa0603a });
  calf.position.set(25.2, 3, -29.4);
  calf.rotation.y = 0.4;
  P.g.add(calf);
  for (const [kind, x, z, ry, lying] of [['dog', 7.6, -29, 2.6, true], ['cat', -7.4, -31.4, 0.3, true], ['hen', 3.6, -26.6, 1.2], ['hen', 4.6, -25.4, -0.4], ['goose', -3.4, -30.6, 0.9]]) {
    const b = beast(kind, rng, { lying });
    b.position.set(x, 3, z);
    b.rotation.y = ry;
    P.g.add(b);
  }
  P.person({ id: 'farming:herder', role: 'worker', x: 22.6, z: -29.6, facing: HALF, chore: 'pail', name: 'Abe', title: 'the calf man', lines: ['A calf needs its mother’s first milk — the colostrum — in its first hours. That is where its immunity comes from.', 'Each calf gets its own hutch at first. Fresh air keeps them healthier than a warm, crowded barn.'] });
  // the stack yard behind the barn
  for (const [x, z, r, h] of [[-6, -52, 1.8, 3.4], [-1, -55, 1.6, 3.2], [24, -50, 1.8, 3.6], [28, -56, 1.5, 3]]) P.put(PR.haystack({ r, h }), { x, y: 3, z });
  for (let k = 0; k < 6; k++) bale(P.g, { x: 8 + (k % 3) * 1.0, y: 3 + Math.floor(k / 3) * 0.42, z: -52.5, ry: 0.05 * k });
  P.block([7.4, 10.6, -53, -52], { y1: 3 + 1.2 });
  P.put(PR.cart({ w: 2.2, d: 1.2, load: 'hay' }), { x: 14, z: -55, ry: 0.4 });
  for (const [x, z] of [[-30, -58], [-20, -59], [32, -42], [32, -58]]) P.put(PR.tree({ kind: 'maple', rng, h: 6 }), { x, z });
  // the weather mast in its fenced plot, a student reading it
  const mast = weatherMast(rng, { h: 11 });
  P.live(mast.group, { x: -27, y: 3, z: -44 });
  P.solid(-27, -44, 0.8, { y1: 3 + 12 });
  P.block([-25.4, -24.4, -43.2, -42.2], { y1: 3 + 2.2 }); // the screen
  P.solid(-28.6, -42.6, 0.25);
  P.animate((dt, t) => {
    mast.cups.rotation.y -= dt * 7;
    mast.vane.rotation.y = 0.6 + Math.sin(t * 0.37) * 0.35 + Math.sin(t * 1.3) * 0.08;
  });
  for (const [x0, x1, z0, z1] of [[-31.6, -22.4, -48.6, -48.4], [-31.6, -22.4, -39.6, -39.4], [-31.8, -31.6, -48.6, -39.4]]) {
    const f = PR.fence({ len: Math.max(x1 - x0, z1 - z0), kind: 'rail', color: 0xf0ead8 });
    P.put(f, { x: (x0 + x1) / 2, y: 3, z: (z0 + z1) / 2, ry: x1 - x0 > 1 ? 0 : HALF, solid: false });
    P.block([x0, x1, z0, z1], { y1: 3 + 1.75 });
  }
  P.person({ id: 'farming:weather', role: 'student', x: -24.6, z: -41.2, facing: face(-24.6, -41.2, -25, -42.6), woman: true, chore: 'tally', name: 'Pia', title: 'a weather student', lines: ['We add up growing degree days — how much warmth the crop has had. They tell you when it will flower better than the calendar does.', 'The cups measure wind speed. The vane only says where it is coming from.'] });
  P.exhibit({ x: -21.6, z: -44, y: 3, label: 'the weather mast', title: 'The Weather Mast', text: 'A farm lives by its weather. The white louvred box keeps the thermometers in shade and moving air; the copper can is a rain gauge; the spinning cups count the wind.' });
  for (const [x, z] of [[-14, -27], [14, -27], [-14, -58], [14, -58]]) P.put(PR.lampPost({ h: 3.2, color: C.oakDark }), { x, z });

  // ==================================================================================
  // THE KNOLL: the windmill, the mill pond, a grove and benches, the east look-out
  // ==================================================================================
  const wm = windmill(rng, { h: 13 });
  const sails = wm.sails;
  wm.group.remove(sails);
  wm.group.position.set(54, 4.5, -44);
  P.g.add(wm.group);
  P.solid(54, -44, 3.75, { y1: 4.5 + 16 });
  flatten(sails);
  const hub = new THREE.Group();
  hub.add(sails);
  sails.position.set(0, 0, 0);
  hub.position.set(54, 4.5 + 0.9 + 13 + 1.45, -44 + 2.5 + 1.75);
  P.live(hub);
  P.animate((dt) => {
    sails.rotation.z -= dt * 0.55;
  });
  P.exhibit({ x: 54, z: -38.4, y: 4.5, label: 'the windmill', title: 'The Windmill', text: 'In a tower mill only the cap turns: the little fantail at the back swings it until the sails face the wind. The miller spreads more cloth on the sails in a light breeze and furls it in a strong one.' });
  P.person({ id: 'farming:miller', role: 'worker', x: 50.6, z: -39.2, facing: face(50.6, -39.2, 54, -44), chore: 'oversee', name: 'Hal', title: 'the miller', lines: ['Wind is free, but it never keeps hours. In a calm you wait; in a gale you stop her before she runs away with herself.', 'The millstones grind grain between them. Their grooves carry the flour out to the edge.'] });
  for (const [x, z] of [[46, -56], [60, -58], [68, -54], [80, -58], [46, -33], [82, -34]]) P.put(PR.tree({ kind: 'pine', rng, h: 7 }), { x, z });
  for (const [x, z, ry] of [[63, -33, Math.PI], [77, -50, -HALF]]) P.put(PR.bench({ len: 1.8, back: true, color: C.oak }), { x, z, ry });
  for (const [x, z] of [[42, -34], [84, -40]]) P.put(PR.lampPost({ h: 3.2, color: C.oakDark }), { x, z });
  for (let k = 0; k < 3; k++) {
    const s = beast(k === 2 ? 'lamb' : 'sheep', rng, { lying: k === 1 });
    s.position.set(64 + (k % 3) * 2.2, 4.5, -56 + Math.floor(k / 3) * 1.8);
    s.rotation.y = rng() * TAU;
    P.g.add(s);
  }

  // ==================================================================================
  // THE DOCK, THE BRIDGES, THE COUNSELOR, THE SIGNS, THE LOOK-OUTS, THE PLACES
  // ==================================================================================
  P.dock({ x: 0, z: 62, face: 's' });
  P.bridge('west', { z: -4 });
  P.bridge('east', { z: 8 });
  P.advisor({ x: 7.5, z: 56.5, facing: face(7.5, 56.5, 0, 50) });
  for (const [x, z] of [[-14, 51.6], [14, 51.6]]) P.put(PR.lampPost({ h: 3.1, color: C.oakDark }), { x, z });
  for (const [x, z] of [[-12, 56], [12, 54.6]]) P.put(PR.barrel({ r: 0.32, h: 0.85 }), { x, z });
  P.put(PR.sack({ n: 3 }), { x: -10.8, z: 57.4, solid: false });
  P.put(PR.bunting({ len: 6, h: 3, posts: true, colors: [0xd9b23a, 0x4f8a3a] }), { x: 0, y: -3, z: 44.6, solid: false });

  const W = P.neighbors[0];
  const E = P.neighbors[1];
  P.sign({ x: -9, z: 53, ry: 0, title: 'Greenmantle', lines: [`North, up the steps: ${hallName('barn')}`, `West: ${hallName('glass')}`, `East: ${hallName('mill')}`, 'The fields, the orchard, the paddocks'] });
  P.sign({ x: -6.2, z: 37.4, y: -3, ry: HALF, title: 'The Trial Plots', lines: ['West: grain, maize, sunflowers', 'East: beans, cabbages, pumpkins', 'Up the steps: orchard and paddocks'] });
  P.sign({ x: -6.4, z: 18.6, y: -1.5, ry: HALF, title: 'The Lower Farm', lines: ['West: the orchard and the apiary', 'East: the paddocks and the dairy', 'Up the steps: the plaza'] });
  P.sign({ x: 8.6, z: -2.4, ry: Math.PI, title: 'The Plaza', lines: [`North: ${hallName('barn')}`, `West: ${hallName('glass')}, ${peakName(W)}`, `East: ${hallName('mill')}, ${peakName(E)}`, 'South: the market and the fields'] });
  P.sign({ x: 8.4, z: -25, y: 3, ry: Math.PI, title: 'The Barnyard', lines: [hallName('barn'), 'The silo and the stack yard', 'East up the knoll: the windmill'] });

  P.view({ id: 'north', label: 'look out over the fells', x: 0, z: -59.8, y: 3, at: [0, -40, -400], line: 'North the Grimfells run on into haze, and down in the valleys the farms lie in their patchwork of fields.' });
  P.view({ id: 'east', label: 'look out from the knoll', x: 83.6, z: -46, y: 4.5, at: [400, -30, -60], line: `East across the gulf of cloud stands ${peakName(E)}, the heart of the university, where every road between the peaks begins.` });
  P.view({ id: 'west', label: 'look out to the west', x: -83.6, z: -10, y: 1.5, at: [-400, -40, -80], line: `West, the bridge runs out to ${peakName(W)}: its playing fields green on the next summit.` });
  P.view({ id: 'south', label: 'look out over the terraces', x: -43.6, z: 44, y: -3, at: [-120, -60, 300], line: 'The field terraces step down the slope like a staircase for giants — the oldest trick there is for farming a mountain.' });

  P.place('plaza', 0, 0, 2.6, Math.PI);
  P.place('sheaf', 0, 0, -0.6, Math.PI);
  P.place('oak', -18, 0, 10.6, Math.PI);
  P.place('market', 18.5, 0, 4.6, 0);
  P.place('herb-garden', -19.6, 0, -11, Math.PI);
  P.place('ploughs', 17, 0, -11, Math.PI);
  P.place('crossing', 0, 0, -4 + 3.4, Math.PI);
  P.place('trial-plots', 0, -3, 40, -HALF);
  P.place('fields', -40, -3, 35.4, Math.PI);
  P.place('orchard', -30, -1.5, 21.6, -HALF);
  P.place('apiary', -55.4, -1.5, 22, -HALF);
  P.place('paddocks', 30, -1.5, 17.6, 0);
  P.place('dairy', 61.5, -1.5, 17.6, 0);
  P.place('barnyard', 0, 3, -27, Math.PI);
  P.place('silo', 15.5, 3, -35, Math.PI);
  P.place('stack-yard', 4, 3, -50, Math.PI);
  P.place('weather', -21, 3, -44, -HALF);
  P.place('knoll', 50, 4.5, -36, Math.PI);
  P.place('windmill', 47.5, 4.5, -32.6, face(47.5, -32.6, 54, -44));
  P.place('mill-pond', 62, 4.5, -40, HALF);
  P.place('waterwheel', 70, 1.5, -24, HALF);
  P.place('grain-bins', 68, 1.5, -2.2, Math.PI);
  P.place('machinery', 62, 1.5, 6, HALF);
  P.place('glass-garden', -70, 1.5, -11, -HALF);
  P.place('glass-ranges', -72, 1.5, -15.4, Math.PI);
  P.place('beds', -70.8, 1.5, 2, Math.PI);
  P.place('compost', -58, 1.5, 9.6, Math.PI);
  P.place('west', -60, 1.5, -4, -HALF);
  P.place('east', 60, 1.5, 0, HALF);

  return P.finish();
}

// ======================================================================================
// THE HALLS' OWN TOUCHES
// ======================================================================================

// the machine shed: the Mill's long low wing raised into a high shed — a gable of grey iron sheeting over the flat
// roof, ridge along the row, its end wall north (big sliding doors painted on it), a ventilator on the ridge
function machineShedRoof(H) {
  const g = H.group;
  const up = H.plan.upper; // [2, 11] in the hall's frame; the wing runs from the hall's left end to it
  const xl = -H.plan.L / 2 - 0.25;
  const xr = up[0] - 0.25;
  const z0 = H.plan.zBack - 0.25 - 0.4;
  const z1 = H.plan.gz1 + 0.4;
  const y0 = 4.35;
  const ridge = 7.7;
  const zm = (z0 + z1) / 2;
  const iron = 0x8e9496;
  for (const s of [-1, 1]) {
    const za = s < 0 ? z0 : z1;
    const L = Math.hypot(zm - za, ridge - y0);
    const m = mesh(box(xr - xl + 0.3, 0.16, L + 0.2), s < 0 ? tone(iron, 0.9) : iron, { x: (xl + xr) / 2, y: (y0 + ridge) / 2, z: (za + zm) / 2 });
    m.rotation.x = s < 0 ? -Math.atan2(ridge - y0, zm - za) : Math.atan2(ridge - y0, za - zm);
    g.add(m);
    // the corrugations: ribs down the slope
    for (let x = xl + 0.4; x < xr; x += 0.8) {
      const r = mesh(box(0.06, 0.06, L), tone(iron, 0.78), { x, y: (y0 + ridge) / 2 + 0.1, z: (za + zm) / 2, shadow: false });
      r.rotation.x = m.rotation.x;
      g.add(r);
    }
  }
  // the gable at the hall's end, boarded, and the big doors under it
  g.add(mesh(hull([[xl - 0.05, y0 - 0.4, z0 + 0.3], [xl - 0.05, y0 - 0.4, z1 - 0.3], [xl - 0.05, ridge - 0.2, zm], [xl + 0.25, y0 - 0.4, z0 + 0.3], [xl + 0.25, y0 - 0.4, z1 - 0.3], [xl + 0.25, ridge - 0.2, zm]]), 0x7a6a50));
  for (const s of [-1, 1]) {
    add(g, box(0.1, 3.6, 2.6), 0x7a3a2a, { x: xl - 0.18, y: 2.1, z: zm + s * 1.4 });
    add(g, box(0.12, 3.7, 0.12), C.trim, { x: xl - 0.24, y: 2.1, z: zm + s * 2.66, shadow: false });
    add(g, box(0.12, 0.12, 2.6), C.trim, { x: xl - 0.24, y: 0.35, z: zm + s * 1.4, shadow: false });
    const brace = mesh(box(0.1, 0.1, 3.9), C.trim, { x: xl - 0.24, y: 2.1, z: zm + s * 1.4, shadow: false });
    brace.rotation.x = s * 0.78;
    g.add(brace);
  }
  add(g, box(0.2, 0.2, 6.4), C.iron, { x: xl - 0.25, y: 4.0, z: zm }); // the door track
  // the ridge vent
  add(g, box(xr - xl - 2, 0.5, 0.9), tone(iron, 0.85), { x: (xl + xr) / 2, y: ridge + 0.25, z: zm });
  add(g, box(xr - xl - 1.6, 0.1, 1.3), tone(iron, 0.7), { x: (xl + xr) / 2, y: ridge + 0.55, z: zm });
}

// the Glasshouse's dress: iron ribs up its walls, vines climbing between them, seed beds in cold frames before it
function glasshouseDress(H, rng) {
  const g = H.group;
  const p = H.plan;
  const zb = p.zBack - 0.25;
  // the ribs on the back wall and the ends, painted green iron, to the eaves
  for (let x = -p.L / 2; x <= p.L / 2 + 0.01; x += 2.6) add(g, box(0.16, p.top - 0.2, 0.16), C.frame, { x, y: (p.top - 0.2) / 2 + 0.1, z: zb - 0.12, shadow: false });
  for (const x of [-p.L / 2 - 0.37, p.L / 2 + 0.37]) for (let z = zb + 1.4; z < p.zFront; z += 2.5) add(g, box(0.16, p.top - 0.2, 0.16), C.frame, { x, y: (p.top - 0.2) / 2 + 0.1, z, shadow: false });
  // vines climbing the back wall between the ribs
  for (let x = -p.L / 2 + 1.3; x < p.L / 2; x += 2.6) {
    const h = 3 + rng() * 3.5;
    for (let k = 0; k < 5; k++) add(g, lump(0.42 + rng() * 0.2), tone(C.leaf, 0.8 + rng() * 0.35), { x: x + (rng() - 0.5) * 0.9, y: 0.6 + (k * h) / 5, z: zb - 0.32, shadow: false });
    add(g, box(0.06, h, 0.06), C.oakDark, { x, y: h / 2 + 0.3, z: zb - 0.2, shadow: false });
  }
  // vines along the gallery's edge, hanging down over the arcade
  for (let x = -p.L / 2 + 0.4; x < p.L / 2; x += 1.1) {
    const n = 1 + Math.floor(rng() * 3);
    for (let k = 0; k < n; k++) add(g, lump(0.3 + rng() * 0.12), tone(C.leaf, 0.75 + rng() * 0.35), { x: x + (rng() - 0.5) * 0.4, y: 4.2 - k * 0.45, z: p.gz1 + 0.12, shadow: false });
  }
}

// ======================================================================================
// THE PLAZA'S SHEAF — a great gilt sheaf of wheat on a round stone plinth, sickles crossed at its foot
// ======================================================================================
function sheaf(P, x, z) {
  const g = new THREE.Group();
  add(g, cyl(2.2, 2.4, 0.4, 12), C.stoneDark, { y: 0.2 });
  add(g, cyl(1.4, 1.6, 1.3, 10), C.stone, { y: 1.05 });
  add(g, cyl(1.55, 1.55, 0.14, 10), C.stoneDark, { y: 1.75 });
  const gold = 0xd8b040;
  // the stalks, bound at the waist and spreading to the ears
  for (let k = 0; k < 26; k++) {
    const a = (k / 26) * TAU;
    const r = 0.18 + (k % 3) * 0.12;
    const top = [Math.cos(a) * (r + 0.55), 5.0 + (k % 4) * 0.2, Math.sin(a) * (r + 0.55)];
    const mid = [Math.cos(a) * 0.16, 3.3, Math.sin(a) * 0.16];
    const foot = [Math.cos(a) * (r + 0.35), 1.82, Math.sin(a) * (r + 0.35)];
    bar(g, foot, mid, 0.07, tone(gold, 0.85), false);
    bar(g, mid, top, 0.07, gold, false);
    add(g, cone(0.11, 0.6, 4), tone(gold, 1.1), { x: top[0] * 1.06, y: top[1] + 0.25, z: top[2] * 1.06, rx: Math.sin(a) * 0.35, rz: -Math.cos(a) * 0.35, shadow: false });
  }
  add(g, cyl(0.42, 0.42, 0.3, 10), 0xb8862a, { y: 3.3 }); // the band
  g.position.set(x, 0, z);
  P.g.add(g);
  P.solid(x, z, 2.3, { y1: 2.2 });
}

// ======================================================================================
// THE PADDOCKS — the cattle, the sheep fold, the pigs, the hens, all behind a white rail fence
// ======================================================================================
function paddocks(P, rng) {
  const Y = -1.5;
  const WHITE = 0xf0ead8;
  const fenceRun = (x0, z0, x1, z1) => {
    const len = Math.hypot(x1 - x0, z1 - z0);
    P.put(PR.fence({ len, kind: 'rail', color: WHITE }), { x: (x0 + x1) / 2, y: Y, z: (z0 + z1) / 2, ry: Math.abs(x1 - x0) > Math.abs(z1 - z0) ? 0 : HALF, solid: false });
    P.block([Math.min(x0, x1) - 0.08, Math.max(x0, x1) + 0.08, Math.min(z0, z1) - 0.08, Math.max(z0, z1) + 0.08], { y1: Y + 1.75 });
  };
  // the front along the walk, the backs, the dividers
  fenceRun(6, 19.5, 56, 19.5);
  fenceRun(6, 29.6, 56, 29.6);
  fenceRun(6, 19.5, 6, 29.6);
  for (const x of [24.5, 37.5, 47.5]) fenceRun(x, 19.5, x, 29.6);
  fenceRun(56, 19.5, 56, 29.6);
  // the cattle: two cows and a calf, a hay rack, a trough
  for (const [x, z, ry, s, lying] of [[12, 23, 0.4, 1, false], [17.5, 26.5, 2.8, 1, true], [14.6, 26, 1.6, 0.55, false]]) {
    const b = beast('cow', rng, { s, lying, colour: s < 1 ? 0xa0603a : undefined });
    b.position.set(x, Y, z);
    b.rotation.y = ry;
    P.g.add(b);
  }
  const rack = new THREE.Group();
  for (const s of [-1, 1]) add(rack, box(0.1, 1.3, 0.1), C.oakDark, { x: s * 1.1, y: 0.65 });
  for (let k = 0; k < 8; k++) add(rack, box(0.05, 0.9, 0.05), C.oak, { x: -1 + k * 0.28, y: 0.9, z: 0, rx: 0.3 });
  add(rack, box(2.0, 0.5, 0.5), C.hay, { y: 1.05, z: -0.2 });
  rack.position.set(20.5, Y, 28.6);
  P.g.add(rack);
  P.put(PR.trough({ len: 2.0, w: 0.6, wood: true }), { x: 9.5, y: Y, z: 28.4, solid: false });
  // the sheep fold: hurdles, ewes and lambs, and the shepherd
  for (let k = 0; k < 6; k++) {
    const kind = k > 3 ? 'lamb' : 'sheep';
    const b = beast(kind, rng, { lying: k === 2 });
    b.position.set(27.5 + (k % 3) * 2.6, Y, 22.5 + Math.floor(k / 3) * 3.4);
    b.rotation.y = rng() * TAU;
    P.g.add(b);
  }
  for (let k = 0; k < 3; k++) hurdle(P.g, { x: 28 + k * 1.7, z: 28.8, len: 1.6, color: 0x8a6f4c });
  P.g.children.slice(-3).forEach((c) => (c.position.y += Y));
  P.person({ id: 'farming:shepherd', role: 'worker', x: 31.5, z: 18.3, facing: 0, chore: 'lean', name: 'Brin', title: 'the shepherd', lines: ['Sheep are shorn once a year, in spring. A good fleece is eight pounds of wool or more.', 'Never let a sheep lie on its back for long. It cannot always get up again by itself.'] });
  // the pigs: a sty, a wallow, a sow and her piglets
  const sty = new THREE.Group();
  add(sty, box(3.2, 1.4, 2.4), C.stone, { y: 0.7 });
  sty.add(mesh(hull([[-1.8, 1.4, -1.4], [1.8, 1.4, -1.4], [-1.8, 1.4, 1.5], [1.8, 1.4, 1.5], [-1.8, 2.2, -1.4], [1.8, 2.2, -1.4]]), C.shingle));
  add(sty, box(0.9, 0.9, 0.1), 0x2a2018, { y: 0.45, z: 1.21 });
  sty.position.set(42.5, Y, 27.4);
  P.g.add(sty);
  add(P.g, box(3.4, 0.04, 2.4), 0x4a3828, { x: 42.4, y: Y + 0.03, z: 22.6, shadow: false });
  for (const [x, z, ry, s, lying] of [[42.2, 22.8, 0.4, 1, true], [40.4, 24.2, 2, 0.5, false], [44.2, 24.4, -1, 0.5, false], [41.2, 21.4, 1.2, 0.5, false]]) {
    const b = beast('pig', rng, { lying });
    b.scale.multiplyScalar(s);
    b.position.set(x, Y, z);
    b.rotation.y = ry;
    P.g.add(b);
  }
  P.exhibit({ x: 42.5, z: 18.2, y: Y, label: 'the pigs', title: 'The Pigs', text: 'Pigs wallow in mud because they can barely sweat: the drying mud cools them and keeps off the sun. They are among the cleverest of farm animals and can learn to work a latch.' });
  // the hens: a coop, a run, the hens out scratching
  const coop = toft('coop', rng, {});
  coop.position.set(51.6, Y, 27.2);
  coop.rotation.y = Math.PI;
  P.g.add(coop);
  for (let k = 0; k < 7; k++) {
    const b = beast(k === 0 ? 'cock' : 'hen', rng);
    b.position.set(49 + rng() * 5.6, Y, 20.6 + rng() * 4.4);
    b.rotation.y = rng() * TAU;
    P.g.add(b);
  }
  P.exhibit({ x: 51.8, z: 18.2, y: Y, label: 'the hen run', title: 'The Hen Run', text: 'A hen takes about twenty-six hours to make an egg, and the shell alone takes nearly twenty. She needs plenty of calcium in her feed to build it.' });
  P.exhibit({ x: 15, z: 18.2, y: Y, label: 'the cattle', title: 'The Cattle', text: 'A cow has one stomach with four compartments. The biggest, the rumen, is a vat of microbes that break down grass, which no animal could digest alone; she brings it back up to chew again as her cud.' });
}

// ======================================================================================
// THE TRIAL PLOTS — eight plots of seven rows either side of the gravel path, each a crop, tagged
// ======================================================================================
function trialPlots(P, rng) {
  const Y = -3;
  const W = ['wheat', 'maize', 'sunflower', 'wheat'];
  const E = ['beans', 'cabbage', 'pumpkin', 'herb'];
  const XS = [[-44, -36], [-34.8, -26.8], [-25.6, -17.6], [-16.4, -8.4]];
  for (const side of [-1, 1]) {
    XS.forEach(([a, b], i) => {
      const x0 = side < 0 ? a : -b;
      const x1 = side < 0 ? b : -a;
      const kind = (side < 0 ? W : E)[i];
      const rows = 4;
      for (let k = 0; k < rows; k++) {
        P.put(PR.cropRow({ len: x1 - x0, kind, rng }), { x: (x0 + x1) / 2, y: Y, z: 36.8 + (k * 7.8) / (rows - 1), solid: false });
      }
      plotTag(P.g, { x: x0 + 0.4, z: 35.6 });
      const t = P.g.children.slice(-2);
      t.forEach((c) => (c.position.y += Y));
    });
  }
  // the feeder channel along the top of the plots
  for (const side of [-1, 1]) {
    const ch = new THREE.Group();
    channel(ch, { len: 39, w: 0.7, h: 0.14, axis: 'x' });
    ch.position.set(side * 24.5, Y, 34.6);
    P.g.add(ch);
  }
}

// a slatted bay of three compost bins
function compostBays(P, x, z) {
  const g = new THREE.Group();
  for (let k = 0; k < 4; k++) add(g, box(0.12, 1.1, 1.8), C.oak, { x: -2.85 + k * 1.9, y: 0.55 });
  add(g, box(5.8, 1.1, 0.12), C.oakDark, { y: 0.55, z: -0.9 });
  for (let k = 0; k < 3; k++) {
    const heap = mesh(lump(0.85, 1), [0x3a2818, 0x5a4026, 0x6e6a3a][k], { x: -1.9 + k * 1.9, y: 0.35, z: -0.05 });
    heap.scale.set(1, 0.55, 0.95);
    g.add(heap);
  }
  add(g, box(0.05, 1.3, 0.05), C.oakPale, { x: 0.7, y: 0.65, z: 0.6, rz: 0.3 }); // the fork
  g.position.set(x, 1.5, z);
  P.g.add(g);
  P.block([x - 3, x + 3, z - 1, z + 1], { y1: 1.5 + 1.3 });
}

// a seed drill in the yard: a long hopper over its row of coulters
function seedDrill(P, x, z) {
  const g = new THREE.Group();
  add(g, box(3.2, 0.7, 0.9), 0xb8432e, { y: 1.3 });
  add(g, box(3.3, 0.08, 1.0), 0x8a2f22, { y: 1.68 });
  for (let k = 0; k < 9; k++) bar(g, [-1.5 + k * 0.38, 0.95, 0], [-1.5 + k * 0.38, 0.1, 0.3], 0.04, C.iron, false);
  for (const s of [-1, 1]) tyre(g, { x: s * 1.75, y: 0.5, z: 0, r: 0.5, w: 0.16, ry: HALF });
  bar(g, [0, 0.9, 0.5], [0, 0.6, 1.8], 0.1, 0x8a2f22);
  g.position.set(x, 1.5, z);
  g.rotation.y = 0.15;
  P.g.add(g);
  P.block([x - 1.9, x + 1.9, z - 0.7, z + 1.9], { y1: 1.5 + 1.8 });
}

// a calf hutch: a white box with a rounded roof, its door, a bucket on the front
function calfHutch() {
  const g = new THREE.Group();
  add(g, box(1.1, 1.0, 2.0), 0xf2f0e8, { y: 0.5 });
  const roof = mesh(new THREE.CylinderGeometry(0.58, 0.58, 2.04, 10, 1, false, 0, Math.PI), 0xf2f0e8, { y: 1.0, rx: HALF });
  roof.rotation.set(HALF, 0, HALF);
  g.add(roof);
  add(g, box(0.6, 0.8, 0.04), 0x2a2622, { y: 0.55, z: 1.01 });
  add(g, cyl(0.12, 0.1, 0.22, 8), 0x3e7ac0, { x: 0.38, y: 0.9, z: 1.08 });
  return g;
}

// the mill pond on the knoll, the flume on its trestles down to the waterwheel, the wheel and its tail race
function waterworks(P, rng) {
  const KY = 4.5;
  // the pond: a stone kerb, the water, reeds, a rail round it
  const px0 = 64, px1 = 80, pz0 = -48, pz1 = -36;
  add(P.g, box(px1 - px0, 0.45, pz1 - pz0), C.stoneDark, { x: (px0 + px1) / 2, y: KY + 0.22, z: (pz0 + pz1) / 2 });
  add(P.g, box(px1 - px0 - 0.8, 0.05, pz1 - pz0 - 0.8), C.waterDeep, { x: (px0 + px1) / 2, y: KY + 0.42, z: (pz0 + pz1) / 2, shadow: false });
  for (let k = 0; k < 18; k++) {
    const ax = px0 + 0.8 + rng() * (px1 - px0 - 1.6);
    const az = rng() < 0.5 ? pz0 + 0.7 + rng() * 0.6 : pz1 - 0.7 - rng() * 0.6;
    add(P.g, cone(0.12, 0.9 + rng() * 0.5, 4), tone(0x6a8a3a, 0.85 + rng() * 0.3), { x: ax, y: KY + 0.8, z: az, shadow: false });
  }
  for (const [x0, z0, x1, z1] of [[px0, pz0, px1, pz0], [px0, pz1, px1, pz1], [px0, pz0, px0, pz1], [px1, pz0, px1, pz1]]) {
    const len = Math.hypot(x1 - x0, z1 - z0);
    P.put(PR.fence({ len, kind: 'rail' }), { x: (x0 + x1) / 2, y: KY + 0.45, z: (z0 + z1) / 2, ry: Math.abs(x1 - x0) > 1 ? 0 : HALF, solid: false });
  }
  P.block([px0 - 0.15, px1 + 0.15, pz0 - 0.15, pz1 + 0.15], { y1: KY + 1.9 });
  P.exhibit({ x: 66, z: -34.4, y: KY, label: 'the mill pond', title: 'The Mill Pond', text: 'The pond stores up water so the wheel can run steadily even when the stream is low. Opening the sluice at its outlet lets water down the flume to the wheel below.' });
  // the flume: a timber trough on trestles from the pond's south side out over the terrace's edge to the wheel
  const WX = 74;
  const fy = 6.55;
  const fz0 = -36;
  const fz1 = -28.2;
  const flume = new THREE.Group();
  add(flume, box(0.9, 0.1, fz1 - fz0), C.oak, { y: 0 });
  for (const s of [-1, 1]) add(flume, box(0.08, 0.4, fz1 - fz0), C.oakDark, { x: s * 0.45, y: 0.2 });
  add(flume, box(0.7, 0.05, fz1 - fz0), C.water, { y: 0.22, shadow: false });
  flume.position.set(WX, fy, (fz0 + fz1) / 2);
  P.g.add(flume);
  for (const z of [-35, -32.6, -30.6]) {
    const footY = z < -30 ? KY : 1.5;
    for (const s of [-1, 1]) add(P.g, box(0.14, fy - footY, 0.14), C.oakDark, { x: WX + s * 0.5, y: (fy + footY) / 2, z });
    add(P.g, box(1.2, 0.12, 0.14), C.oakDark, { x: WX, y: fy - 0.1, z });
    P.solid(WX, z, 0.7, { y0: footY - 0.3, y1: footY + 2.2 });
  }
  // the water pouring off the flume's end onto the wheel's top
  add(P.g, box(0.6, 0.9, 0.12), C.water, { x: WX, y: fy - 0.4, z: fz1 + 0.05, shadow: false });
  // the wheel in its pit, the pit's stone walls, the tail race running south to a cistern
  const r = 2.2;
  const wheel = waterwheel(rng, { r, w: 1.4 });
  const ax = new THREE.Group();
  ax.add(wheel);
  ax.position.set(WX, 1.5 + r + 0.15, -27.6);
  P.live(ax);
  P.animate((dt) => {
    wheel.rotation.x += dt * 0.9;
  });
  add(P.g, box(0.4, 1.1, 5.4), C.stoneDark, { x: WX - 1.25, y: 1.5 + 0.55, z: -27.4 });
  add(P.g, box(0.4, 1.1, 5.4), C.stoneDark, { x: WX + 1.25, y: 1.5 + 0.55, z: -27.4 });
  add(P.g, box(0.3, 1.5, 0.3), C.oakDark, { x: WX + 1.25, y: 1.5 + 1.1 + 0.75, z: -27.6 }); // the bearing's post
  add(P.g, box(2.1, 0.06, 5.0), C.waterDeep, { x: WX, y: 1.5 + 0.08, z: -27.4, shadow: false });
  add(P.g, box(0.5, 0.4, 0.6), C.iron, { x: WX + 1.25, y: 1.5 + 2.35 + 0.2, z: -27.6 }); // the bearing
  add(P.g, box(0.3, 2.3, 0.3), C.oakDark, { x: WX - 1.25, y: 1.5 + 1.1 + 0.6, z: -27.6 });
  P.block([WX - 1.45, WX + 1.45, -30, -24.7], { y1: 1.5 + 1.8 });
  const race = new THREE.Group();
  channel(race, { len: 7.4, w: 1.0, h: 0.2 });
  race.position.set(WX, 1.5, -21);
  P.g.add(race);
  add(P.g, box(2.8, 0.5, 2.0), C.stoneDark, { x: WX, y: 1.5 + 0.25, z: -16.4 });
  add(P.g, box(2.4, 0.04, 1.6), C.water, { x: WX, y: 1.5 + 0.48, z: -16.4, shadow: false });
  P.block([WX - 1.4, WX + 1.4, -17.4, -15.4], { y1: 1.5 + 1.2 });
  // a line shaft from the wheel's axle into a little pump house beside it
  add(P.g, cyl(0.1, 0.1, 3.2, 8), C.iron, { x: WX + 3, y: 1.5 + r + 0.15, z: -27.6, rz: HALF });
  const ph = new THREE.Group();
  add(ph, box(3.2, 2.6, 3.2), C.stone, { y: 1.3 });
  ph.add(mesh(hull([[-1.9, 2.6, -1.9], [1.9, 2.6, -1.9], [-1.9, 2.6, 1.9], [1.9, 2.6, 1.9], [0, 3.8, -1.9], [0, 3.8, 1.9]]), 0x7fb59a));
  add(ph, box(0.9, 1.8, 0.1), C.oakDark, { y: 0.9, z: 1.62 });
  ph.position.set(WX + 5.6, 1.5, -27.2);
  P.g.add(ph);
  P.block([WX + 3.9, WX + 7.3, -28.9, -25.5], { y1: 1.5 + 3, sight: true });
  P.exhibit({ x: 70.4, z: -24.6, y: 1.5, label: 'the waterwheel', title: 'The Overshot Wheel', text: 'Water poured on top fills the buckets on one side, and their weight turns the wheel. An overshot wheel can use well over half of the falling water’s energy — far more than a wheel pushed along by a stream at its foot.' });
}

// ======================================================================================
// THE LABS — each furnished in its room frame (u from the board wall 0..W, v from the
// front wall 0..D; the lab third is u > 6.6; stations 1 and 2 stand at the far wall)
// ======================================================================================

function atStation(R, i, group, { h = 1.4, hu = 0.42, hv = 0.77 } = {}) {
  const st = R.station(i).clear();
  R.add(group, st.table.u, st.table.v, 0, 'board');
  R.solid(st.table.u, st.table.v, { hu, hv }, h);
  return st;
}
function onDemo(R, group) {
  const st = R.station(0);
  R.add(group, st.table.u, st.table.v, st.table.top ?? 0.9, 'board');
}
// an exhibit's plain case taken away and this piece stood in its place, facing the room
function asExhibit(R, i, group, { h = 1.6, hu = 0.5, hv = 0.38 } = {}) {
  const e = R.exhibit(i).clear();
  R.add(group, e.u, e.v, 0, 'front');
  R.solid(e.u, e.v, { hu, hv }, h);
  return e;
}
// a plain workbench-height table under a thing (its group's own +z faces the room)
function tableUnder(g, { w = 1.5, d = 0.8, h = 0.86 } = {}) {
  return benchTop(g, { h, w: d, d: w, color: 0x5a4430, top: 0x6e5440 });
}

const LABS = {
  // --- the Calving Stalls (livestock): a calf pen, the ewes, a cow on the milking stand, the feed bench ---
  brannock(R, rng) {
    // the demonstration table: a cow's four stomachs as a model, a jar of rumen fluid, a steel pail
    const demo = new THREE.Group();
    const parts = [[0x8a5a4a, 0.22, -0.2, 0], [0xa06a5a, 0.12, 0.12, 0.2], [0x7a4a40, 0.1, 0.18, -0.15], [0x9a6050, 0.13, 0.3, 0.05]];
    for (const [c, r, z, x] of parts) add(demo, ball(r, 8, 6), c, { x, y: r, z });
    jar(demo, { x: -0.25, y: 0, z: 0.45, r: 0.08, h: 0.22, fill: 0x8a8a3a });
    pail(demo, { x: 0.22, y: 0, z: -0.55 });
    onDemo(R, demo);
    // station 1: the stalls — a calf in a straw-bedded pen
    const pen = new THREE.Group();
    add(pen, box(1.2, 0.04, 1.9), C.straw, { y: 0.02, shadow: false });
    hurdle(pen, { x: -0.6, z: 0, len: 1.9, h: 1.0, ry: HALF, color: 0x8a6f4c });
    const c = beastZ('cow', rng, { s: 0.55, colour: 0xa0603a });
    c.rotation.y = 0.2;
    c.position.set(0.05, 0, 0.1);
    pen.add(c);
    add(pen, cyl(0.13, 0.11, 0.26, 8), 0x3e7ac0, { x: 0.45, y: 0.6, z: -0.8 });
    const st1 = R.station(1).clear();
    R.add(pen, st1.table.u + 0.05, st1.table.v, 0, 'board');
    R.solid(st1.table.u + 0.05, st1.table.v, { hu: 0.6, hv: 0.95 }, 1.2);
    // the ewes' pen at the back: two ewes, one lying
    const ewes = new THREE.Group();
    add(ewes, box(1.6, 0.04, 1.8), C.straw, { y: 0.02, shadow: false });
    hurdle(ewes, { x: 0, z: 0.9, len: 1.6, h: 0.95 });
    hurdle(ewes, { x: -0.8, z: 0, len: 1.8, h: 0.95, ry: HALF });
    for (const [x, z, ly] of [[0.2, -0.3, false], [-0.2, 0.35, true]]) {
      const s = beastZ('sheep', rng, { lying: ly });
      s.position.set(x, 0, z);
      s.rotation.y = ly ? 1.2 : -0.6;
      ewes.add(s);
    }
    R.add(ewes, 9.7, 8.85, 0, 'front');
    R.solid(9.7, 8.85, { hu: 0.85, hv: 0.92 }, 1.1);
    // the milking stand: a raised platform, a cow at the stanchion, the stool and the steel pail
    const ms = new THREE.Group();
    add(ms, box(2.6, 0.25, 1.2), C.oakPale, { y: 0.125 });
    for (const s of [-1, 1]) add(ms, box(0.1, 1.6, 0.1), C.steel, { x: 1.2, y: 0.95, z: s * 0.25 });
    add(ms, box(0.1, 0.1, 0.7), C.steel, { x: 1.2, y: 1.7 });
    add(ms, box(0.5, 0.35, 0.6), C.galv, { x: 1.55, y: 0.45 }); // the feed bowl at the head
    const cow = beast('cow', rng, {});
    cow.position.set(-0.1, 0.25, 0);
    ms.add(cow);
    const ms2 = new THREE.Group();
    ms2.add(ms);
    ms.rotation.y = 0;
    R.add(ms2, 8.6, 4.2, 0, 'back');
    R.solid(8.6, 4.2, { hu: 1.35, hv: 0.65 }, 1.7);
    const stool = new THREE.Group();
    add(stool, cyl(0.16, 0.16, 0.05, 8), C.oak, { y: 0.32 });
    for (let k = 0; k < 3; k++) add(stool, box(0.04, 0.32, 0.04), C.oakDark, { x: Math.cos(k * 2.1) * 0.11, y: 0.16, z: Math.sin(k * 2.1) * 0.11 });
    pail(stool, { x: 0.35, y: 0, z: 0.1 });
    R.add(stool, 8.3, 5.2, 0, 'front');
    R.solid(8.3, 5.2, 0.3, 0.5);
    // station 2: the feed bench — a bale, a sack of grain, a mineral block, a scoop, the hanging scale, a clipboard
    const fb = new THREE.Group();
    const top = tableUnder(fb, { w: 1.5, d: 0.8 });
    bale(fb, { x: 0, y: top, z: -0.4, w: 0.6, h: 0.32, d: 0.45 });
    add(fb, cyl(0.16, 0.2, 0.42, 7), C.canvas, { x: -0.05, y: top + 0.21, z: 0.25 });
    add(fb, box(0.22, 0.18, 0.22), 0xc8483a, { x: 0.15, y: top + 0.09, z: 0.55 }); // the mineral lick
    add(fb, box(0.16, 0.06, 0.1), C.steel, { x: 0.2, y: top + 0.03, z: 0.05 });
    add(fb, box(0.02, 0.5, 0.02), C.iron, { x: -0.3, y: top + 1.15, z: 0 });
    add(fb, cyl(0.1, 0.1, 0.05, 10), C.steel, { x: -0.3, y: top + 0.85, z: 0, rx: HALF });
    add(fb, box(0.3, 0.01, 0.22), C.paper, { x: 0.2, y: top + 0.01, z: -0.15, shadow: false });
    atStation(R, 2, fb, { h: 1.2 });
    // the exhibits: a tray of feeds, a milking claw on its stand, the calf hutch
    const feeds = new THREE.Group();
    const ft = tableUnder(feeds, { w: 1.0, d: 0.6, h: 0.8 });
    for (const [k, c] of [0xc2b05c, 0xd8c070, 0x7a9a3e, 0xd8d0b0].entries()) {
      add(feeds, cyl(0.13, 0.1, 0.08, 8), 0xe8e0d0, { x: -0.35 + k * 0.23, y: ft + 0.04 });
      add(feeds, cyl(0.11, 0.11, 0.03, 8), c, { x: -0.35 + k * 0.23, y: ft + 0.08, shadow: false });
    }
    asExhibit(R, 0, feeds, { h: 1.0 });
    const claw = new THREE.Group();
    add(claw, cyl(0.04, 0.05, 1.1, 6), C.steelDark, { y: 0.55 });
    add(claw, cyl(0.18, 0.2, 0.08, 8), C.steelDark, { y: 0.04 });
    add(claw, ball(0.12, 8, 6), C.steel, { y: 1.15 });
    for (let k = 0; k < 4; k++) add(claw, cyl(0.035, 0.03, 0.2, 6), C.steel, { x: Math.cos(k * 1.57) * 0.14, y: 0.98, z: Math.sin(k * 1.57) * 0.14 });
    add(claw, cyl(0.2, 0.18, 0.4, 10), C.steel, { x: 0.35, y: 0.2 }); // the bucket
    asExhibit(R, 1, claw, { h: 1.3 });
    const hutch = calfHutch();
    hutch.scale.setScalar(0.75);
    asExhibit(R, 2, hutch, { h: 1.2, hu: 0.45, hv: 0.75 });
    // straw on the floor of the lab third, a rack of tools on the front wall
    for (let k = 0; k < 7; k++) {
      const s = new THREE.Group();
      add(s, box(0.6 + rng() * 0.6, 0.02, 0.4 + rng() * 0.4), tone(C.straw, 0.85 + rng() * 0.2), { y: 0.01, ry: rng() * 3, shadow: false });
      R.add(s, 7.2 + rng() * 4.4, 1.4 + rng() * 6.4, 0);
    }
    const tools = PR.rack({ w: 1.4, h: 1.7, with: 'tools' });
    R.put(tools, 8.6, 0.32, { turn: 'back' });
    R.person('student', 7.1, 2.6, { u: 8.6, v: 4.2 }, { woman: true, chore: 'tally' });
  },

  // --- the Hayloft: the farm map, the watershed model, bales, a hay hook ---
  alapai(R, rng) {
    const demo = new THREE.Group();
    // a model farm: fields in strips, a barn, a pond
    add(demo, box(0.7, 0.05, 1.2), C.leafPale, { y: 0.025 });
    for (let k = 0; k < 4; k++) add(demo, box(0.3, 0.02, 0.24), [0xd8b44e, C.leaf, 0x8a6a3a, 0xc8a840][k], { x: -0.15 + (k % 2) * 0.32, y: 0.06, z: -0.4 + Math.floor(k / 2) * 0.3, shadow: false });
    add(demo, box(0.14, 0.12, 0.2), C.barn, { x: 0.18, y: 0.11, z: 0.35 });
    add(demo, box(0.2, 0.01, 0.2), C.water, { x: -0.15, y: 0.06, z: 0.35, shadow: false });
    onDemo(R, demo);
    // station 1: the farm map, laid flat on a table, its pins
    const map = new THREE.Group();
    const mt = tableUnder(map, { w: 1.5, d: 0.85 });
    add(map, box(0.8, 0.01, 1.4), 0xe8dcb8, { y: mt + 0.005, shadow: false });
    for (let k = 0; k < 6; k++) add(map, box(0.3, 0.012, 0.36), [0xc8b060, 0x7aa050, 0xa08050, 0x8ab060, 0xd8c070, 0x6a9a4a][k], { x: -0.18 + (k % 2) * 0.36, y: mt + 0.012, z: -0.45 + Math.floor(k / 2) * 0.42, shadow: false });
    add(map, box(0.04, 0.014, 1.3), C.water, { x: 0.02, y: mt + 0.016, z: 0, ry: 0.15, shadow: false });
    for (let k = 0; k < 5; k++) add(map, ball(0.02, 5, 4), C.tomato, { x: -0.3 + rng() * 0.6, y: mt + 0.05, z: -0.6 + rng() * 1.2, shadow: false });
    atStation(R, 1, map, { h: 1.0 });
    // station 2: the watershed model: green hills in a tray, a blue stream, buffer strips of little trees, two jars
    const ws = new THREE.Group();
    const wt = tableUnder(ws, { w: 1.5, d: 0.85 });
    add(ws, box(0.78, 0.08, 1.4), C.oakDark, { y: wt + 0.04 });
    for (let k = 0; k < 4; k++) {
      const hill = mesh(lump(0.22 + rng() * 0.08, 1), tone(0x7aa050, 0.9 + rng() * 0.2), { x: (k % 2 ? 0.2 : -0.2), y: wt + 0.1, z: -0.45 + k * 0.3 });
      hill.scale.set(1, 0.45, 1.1);
      ws.add(hill);
    }
    add(ws, box(0.07, 0.02, 1.36), C.water, { y: wt + 0.1, shadow: false });
    for (let k = 0; k < 8; k++) add(ws, cone(0.03, 0.09, 4), C.leafDark, { x: (k % 2 ? 0.08 : -0.08), y: wt + 0.15, z: -0.6 + k * 0.17, shadow: false });
    jar(ws, { x: -0.25, y: wt + 0.08, z: 0.62, r: 0.06, h: 0.16, fill: 0x8a6a3a });
    jar(ws, { x: 0.25, y: wt + 0.08, z: 0.62, r: 0.06, h: 0.16, fill: 0x9ac0c8 });
    atStation(R, 2, ws, { h: 1.0 });
    // the exhibits are what the stations show; their cases stay. Bales stacked against the back wall's lab end,
    // two students sitting on bales, the hay hook on its rope
    const stack = new THREE.Group();
    for (let k = 0; k < 7; k++) bale(stack, { x: -0.9 + (k % 3) * 0.92, y: Math.floor(k / 3) * 0.41, z: 0, color: tone(C.hay, 0.92 + rng() * 0.14) });
    R.add(stack, 10.2, 9.25, 0, 'front');
    R.solid(10.2, 9.25, { hu: 1.4, hv: 0.35 }, 1.4);
    for (const [u, v] of [[8.0, 5.6], [9.4, 5.6]]) {
      const seat = new THREE.Group();
      bale(seat, { y: 0, w: 0.9, h: 0.42, d: 0.46 });
      R.add(seat, u, v, 0, 'board');
      R.solid(u, v, { hu: 0.25, hv: 0.45 }, 0.45);
    }
    R.person('student', 8.0, 5.6, { u: 1.25, v: 7.9 }, { seat: 0.42, woman: true });
    const hook = new THREE.Group();
    add(hook, box(0.02, 1.4, 0.02), 0xb8a57a, { y: 2.9 });
    add(hook, hoop(0.1, 0.015, 8, 3), C.iron, { y: 2.15 });
    add(hook, cyl(0.1, 0.1, 0.1, 8), C.iron, { y: 3.65, rz: HALF });
    R.add(hook, 7.4, 2.2, 0);
  },

  // --- the Soil & Seed Room: the soil pit's monolith, the seed trays under grow lights, jars and sieves, the microscope ---
  soil(R, rng) {
    // the jar test on the demonstration table: soil shaken in water, settled in layers
    const demo = new THREE.Group();
    for (let k = 0; k < 3; k++) {
      const x = -0.25 + k * 0.25;
      add(demo, cyl(0.07, 0.07, 0.3, 10), 0xd8ece8, { x, y: 0.15 });
      add(demo, cyl(0.066, 0.066, 0.06, 10), 0xc8a868, { x, y: 0.03 });
      add(demo, cyl(0.066, 0.066, 0.05, 10), 0x8a6a48, { x, y: 0.085 - k * 0.005 });
      add(demo, cyl(0.066, 0.066, 0.04, 10), 0x5a4030, { x, y: 0.13 });
      add(demo, cyl(0.066, 0.066, 0.1, 10), 0xa8a070, { x, y: 0.2 });
    }
    add(demo, box(0.2, 0.04, 0.1), 0x8a5a3a, { x: 0.1, y: 0.02, z: 0.35 }); // a ribbon of clay
    onDemo(R, demo);
    // station 1: the soil pit — a monolith of the profile in its frame, the horizons labelled
    const pit = new THREE.Group();
    const HZ = [[0x2a2018, 0.12], [0x3e2c1c, 0.35], [0xb8a080, 0.2], [0x8a5a34, 0.45], [0x9a8a6a, 0.4], [0x6a6a66, 0.3]];
    let y = 0.1;
    add(pit, box(1.5, 0.1, 0.5), C.oakDark, { y: 0.05 });
    for (const [c, h] of [...HZ].reverse()) {
      add(pit, box(1.2, h, 0.25), c, { y: y + h / 2 });
      add(pit, box(0.1, 0.06, 0.02), C.paper, { x: 0.75, y: y + h / 2, z: 0.14, shadow: false });
      y += h;
    }
    for (let k = 0; k < 9; k++) add(pit, cone(0.05, 0.16, 4), C.leaf, { x: -0.55 + k * 0.14, y: y + 0.08, shadow: false });
    for (let k = 0; k < 6; k++) add(pit, box(0.015, 0.4 + rng() * 0.3, 0.015), 0xd8c8a8, { x: -0.5 + rng(), y: y - 0.3, z: 0.13, shadow: false });
    for (const s of [-1, 1]) add(pit, box(0.08, y + 0.1, 0.3), C.oak, { x: s * 0.64, y: (y + 0.1) / 2 });
    add(pit, box(1.36, 0.08, 0.3), C.oak, { y: y + 0.12 });
    add(pit, box(0.05, 1.0, 0.04), C.oakPale, { x: 0.85, y: 0.5, z: 0.3, rz: 0.2 }); // the spade
    add(pit, box(0.2, 0.28, 0.02), C.steel, { x: 0.95, y: 0.12, z: 0.3, rz: 0.2 });
    atStation(R, 1, pit, { h: 2.2, hu: 0.35, hv: 0.8 });
    // station 2: the seed trays on a rack under pink grow lights
    const rack = new THREE.Group();
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) add(rack, box(0.05, 1.9, 0.05), C.steel, { x: sx * 0.35, y: 0.95, z: sz * 0.7 });
    for (const sh of [0.45, 1.1]) {
      add(rack, box(0.76, 0.04, 1.46), C.steelDark, { y: sh });
      for (let k = 0; k < 3; k++) seedTray(rack, { x: 0, y: sh + 0.02, z: -0.48 + k * 0.48, w: 0.6, d: 0.42, n: 5, m: 3, grown: 0.3 + rng() * 0.6 });
      lit(rack, box(0.06, 0.03, 1.3), GLOW.grow, { x: -0.15, y: sh + 0.55 });
      lit(rack, box(0.06, 0.03, 1.3), GLOW.grow, { x: 0.15, y: sh + 0.55 });
    }
    rack.add(halo(GLOW.grow, 1.6, { y: 1.2, opacity: 0.25 }));
    atStation(R, 2, rack, { h: 2.0 });
    // the microscope bench and the graduate assistant's stool
    const mb = new THREE.Group();
    const mt = benchTop(mb, { h: 0.86, w: 1.4, d: 0.7 });
    const scope = PR.instrumentStand({ kind: 'microscope' });
    scope.position.set(-0.3, mt, 0);
    mb.add(scope);
    for (let k = 0; k < 4; k++) add(mb, box(0.07, 0.005, 0.025), 0xe8f0f0, { x: 0.25 + k * 0.09, y: mt + 0.005, z: 0.1, shadow: false });
    add(mb, cyl(0.06, 0.06, 0.02, 10), 0xe8e8e0, { x: 0.4, y: mt + 0.01, z: -0.15 }); // a petri dish
    R.add(mb, 9.1, 5.6, 0, 'back');
    R.solid(9.1, 5.6, { hu: 0.72, hv: 0.38 }, 1.2);
    // the exhibits: the soil profile (its case kept), the brass sieve stack, the seed trays (case kept)
    const sieves = new THREE.Group();
    const st = tableUnder(sieves, { w: 0.9, d: 0.6, h: 0.78 });
    for (let k = 0; k < 5; k++) {
      add(sieves, cyl(0.2, 0.2, 0.09, 12), 0xc9a14a, { y: st + 0.05 + k * 0.1 });
      add(sieves, cyl(0.19, 0.19, 0.01, 12), 0x6a6a66, { y: st + 0.02 + k * 0.1, shadow: false });
    }
    add(sieves, cyl(0.21, 0.21, 0.04, 12), 0x8a7a3a, { y: st + 0.55 });
    for (let k = 0; k < 3; k++) add(sieves, cyl(0.05, 0.05, 0.05, 6), [0xc8a868, 0x8a6a48, 0x5a4030][k], { x: 0.3, y: st + 0.03, z: -0.15 + k * 0.15 });
    asExhibit(R, 1, sieves, { h: 1.4 });
    // a shelf of soil jars on the back wall's lab end
    const sh = new THREE.Group();
    for (const yy of [0.6, 1.1, 1.6]) {
      add(sh, box(1.4, 0.04, 0.3), C.oak, { y: yy });
      for (let k = 0; k < 7; k++) jar(sh, { x: -0.6 + k * 0.2, y: yy + 0.02, r: 0.06, h: 0.16, fill: [0x3e2c1c, 0x8a5a34, 0xb8a080, 0x5a4030, 0x9a8a6a][(k + Math.round(yy * 3)) % 5], lid: 0x6a6a66 });
    }
    for (const s of [-1, 1]) add(sh, box(0.04, 1.8, 0.3), C.oakDark, { x: s * 0.72, y: 0.9 });
    R.add(sh, 10.5, 9.6, 0, 'front');
    R.solid(10.5, 9.6, { hu: 0.75, hv: 0.2 }, 1.9);
  },

  // --- the Potting Gallery (greenhouse): the grafting bench, the mist bed, racks of seedlings, hanging baskets ---
  greenhouse(R, rng) {
    const demo = new THREE.Group();
    seedTray(demo, { x: 0, y: 0, z: -0.2, w: 0.5, d: 0.35, n: 5, m: 3, grown: 0.7, leaf: C.leafPale });
    add(demo, cyl(0.04, 0.04, 0.1, 8), 0xe8e0c0, { x: -0.2, y: 0.05, z: 0.35 }); // rooting powder
    add(demo, box(0.04, 0.02, 0.2), 0xc8362a, { x: 0.15, y: 0.01, z: 0.35, ry: 0.4 }); // the shears
    onDemo(R, demo);
    // station 1: the grafting bench — knives, tape, scions, rootstocks in sawdust, grafted whips potted
    const gb = new THREE.Group();
    const gt = tableUnder(gb, { w: 1.5, d: 0.8 });
    add(gb, box(0.12, 0.015, 0.03), C.steel, { x: 0.15, y: gt + 0.01, z: -0.3, ry: 0.3 });
    add(gb, box(0.04, 0.02, 0.1), C.oakDark, { x: 0.15, y: gt + 0.01, z: -0.38, ry: 0.3 });
    add(gb, cyl(0.05, 0.05, 0.03, 10), 0x7ac06a, { x: -0.1, y: gt + 0.015, z: -0.45, rx: HALF });
    for (let k = 0; k < 6; k++) add(gb, box(0.012, 0.012, 0.3), 0x6a4a2a, { x: -0.25 + k * 0.05, y: gt + 0.01, z: 0.05, ry: 0.1 });
    add(gb, cyl(0.14, 0.12, 0.25, 8), 0x5a6a7a, { x: 0.2, y: gt + 0.12, z: 0.35 });
    add(gb, cyl(0.13, 0.13, 0.02, 8), 0xd8c08a, { x: 0.2, y: gt + 0.24, z: 0.35, shadow: false });
    for (let k = 0; k < 5; k++) add(gb, box(0.015, 0.4, 0.015), 0x6a4a2a, { x: 0.2 + (rng() - 0.5) * 0.15, y: gt + 0.4, z: 0.35 + (rng() - 0.5) * 0.15 });
    for (let k = 0; k < 3; k++) {
      pottedPlant(gb, { x: -0.25, y: gt, z: 0.25 + k * 0.17, r: 0.06, h: 0.12, leaf: C.leafPale });
      add(gb, box(0.04, 0.03, 0.04), 0x7ac06a, { x: -0.25, y: gt + 0.25, z: 0.25 + k * 0.17, shadow: false });
    }
    atStation(R, 1, gb, { h: 1.2 });
    // station 2: the mist bed — a sand bed of cuttings under a mist line, its nozzles, the mist itself
    const mb = new THREE.Group();
    const mt = tableUnder(mb, { w: 1.5, d: 0.85, h: 0.8 });
    add(mb, box(0.78, 0.1, 1.42), C.oakDark, { y: mt + 0.05 });
    add(mb, box(0.7, 0.03, 1.34), 0xd8c89a, { y: mt + 0.1, shadow: false });
    for (let i = 0; i < 4; i++) for (let k = 0; k < 8; k++) add(mb, cone(0.03, 0.12, 4), tone(C.leaf, 0.9 + rng() * 0.25), { x: -0.27 + i * 0.18, y: mt + 0.17, z: -0.6 + k * 0.17, shadow: false });
    add(mb, box(0.03, 0.03, 1.4), C.galv, { y: mt + 0.75 });
    for (const s of [-1, 1]) add(mb, box(0.03, 0.75, 0.03), C.galv, { y: mt + 0.375, z: s * 0.68 });
    for (let k = 0; k < 4; k++) add(mb, cyl(0.02, 0.01, 0.05, 6), C.steel, { y: mt + 0.71, z: -0.5 + k * 0.33 });
    mb.add(halo(0xf0f8ff, 1.2, { y: mt + 0.45, opacity: 0.3 }));
    atStation(R, 2, mb, { h: 1.6 });
    // racks of tomato and pepper seedlings in the lab third
    for (const [u, v] of [[8.2, 4.2], [8.2, 6.2]]) {
      const rk = new THREE.Group();
      for (let tier = 0; tier < 3; tier++) {
        const yy = 0.35 + tier * 0.45;
        add(rk, box(1.6, 0.04, 0.5 - tier * 0.08), C.oak, { y: yy, z: -tier * 0.1 });
        for (let k = 0; k < 6; k++) pottedPlant(rk, { x: -0.65 + k * 0.26, y: yy + 0.02, z: -tier * 0.1, r: 0.06, h: 0.12, leaf: tier === 2 ? C.leafPale : C.leaf, fruit: tier === 0 && k % 2 ? (u > 0 && v > 5 ? C.pepper : C.tomato) : null });
      }
      for (const s of [-1, 1]) add(rk, box(0.05, 1.3, 0.5), C.oakDark, { x: s * 0.82, y: 0.65 });
      R.add(rk, u, v, 0, 'back');
      R.solid(u, v, { hu: 0.85, hv: 0.3 }, 1.4);
    }
    // hanging baskets over the aisle, vines in pots by the back wall
    for (const [u, v] of [[7.0, 2.0], [9.6, 2.0], [7.0, 7.8], [9.6, 7.8]]) {
      const hb = new THREE.Group();
      add(hb, box(0.01, 0.6, 0.01), 0x6a6a66, { y: 3.1 });
      add(hb, cyl(0.2, 0.12, 0.16, 8), 0x8a6a4a, { y: 2.75 });
      add(hb, lump(0.24), tone(C.leaf, 0.9 + rng() * 0.2), { y: 2.6, shadow: false });
      for (let k = 0; k < 4; k++) add(hb, ball(0.04, 5, 4), [C.tomato, 0xf2c94a, 0xe0679a][k % 3], { x: Math.cos(k * 1.6) * 0.2, y: 2.55, z: Math.sin(k * 1.6) * 0.2, shadow: false });
      R.add(hb, u, v, 0);
    }
    // the exhibits: the grafting bench and the mist bed are the stations; the seedling rack is a third rack
    const sr = new THREE.Group();
    for (let tier = 0; tier < 3; tier++) {
      add(sr, box(0.9, 0.03, 0.4), C.oak, { y: 0.3 + tier * 0.4 });
      for (let k = 0; k < 4; k++) pottedPlant(sr, { x: -0.33 + k * 0.22, y: 0.32 + tier * 0.4, r: 0.05, h: 0.1, leaf: [C.leafPale, C.leaf, C.leafDark][tier], fruit: tier === 0 && k === 1 ? C.tomato : null });
    }
    for (const s of [-1, 1]) add(sr, box(0.04, 1.3, 0.4), C.oakDark, { x: s * 0.46, y: 0.65 });
    asExhibit(R, 2, sr, { h: 1.4 });
  },

  // --- the Machine Shed (workshop): the cutaway diesel, the irrigation model, the three-point hitch, a workbench ---
  workshop(R, rng) {
    const demo = new THREE.Group();
    add(demo, cyl(0.08, 0.08, 0.14, 10), C.steel, { y: 0.07 }); // a piston
    for (let k = 0; k < 3; k++) add(demo, hoop(0.082, 0.008, 12, 3), C.iron, { y: 0.09 + k * 0.02, rx: HALF, shadow: false });
    bar(demo, [0, 0.03, 0.05], [0, 0.03, 0.4], 0.04, C.steelDark);
    add(demo, cyl(0.015, 0.015, 0.18, 6), C.copper, { x: 0.2, y: 0.01, z: -0.2, rz: HALF }); // an injector
    onDemo(R, demo);
    // station 1: the cutaway diesel on its red frame
    const eng = new THREE.Group();
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) add(eng, box(0.08, 0.7, 0.08), 0xb8432e, { x: sx * 0.32, y: 0.35, z: sz * 0.62 });
    add(eng, box(0.76, 0.06, 1.36), 0xb8432e, { y: 0.7 });
    add(eng, box(0.5, 0.5, 1.0), 0x4a5a6a, { y: 1.0 });
    add(eng, box(0.4, 0.25, 0.95), 0x4a5a6a, { y: 1.38 });
    add(eng, box(0.02, 0.6, 0.95), 0xd84a3a, { x: 0.26, y: 1.15, shadow: false }); // the cut face, painted red
    for (let k = 0; k < 4; k++) {
      add(eng, cyl(0.07, 0.07, 0.1, 10), C.steel, { x: 0.27, y: 1.18 + (k % 2) * 0.06, z: -0.33 + k * 0.22, rz: HALF });
      bar(eng, [0.27, 1.12 + (k % 2) * 0.06, -0.33 + k * 0.22], [0.27, 0.85, -0.33 + k * 0.22 + 0.02], 0.03, C.steelDark);
    }
    add(eng, cyl(0.04, 0.04, 1.1, 6), C.steel, { x: 0.27, y: 0.84, rx: HALF }); // the crank
    add(eng, cyl(0.3, 0.3, 0.08, 14), 0x2a2a2a, { y: 0.95, z: -0.62, rx: HALF }); // the flywheel
    add(eng, cyl(0.06, 0.06, 0.6, 6), C.steelDark, { x: -0.2, y: 1.6, z: 0.1, rx: HALF });
    atStation(R, 1, eng, { h: 1.7, hu: 0.45, hv: 0.75 });
    // station 2: the irrigation model — a green field in a tray, drip lines and emitters, the red pump and its tank
    const ir = new THREE.Group();
    const it = tableUnder(ir, { w: 1.5, d: 0.85 });
    add(ir, box(0.76, 0.05, 1.4), 0x6a8a4a, { y: it + 0.025 });
    for (let k = 0; k < 4; k++) {
      add(ir, box(0.02, 0.02, 1.2), 0x2a2a2a, { x: -0.27 + k * 0.18, y: it + 0.07, shadow: false });
      for (let j = 0; j < 6; j++) add(ir, ball(0.015, 5, 4), C.water, { x: -0.27 + k * 0.18, y: it + 0.06, z: -0.5 + j * 0.2, shadow: false });
    }
    add(ir, cyl(0.12, 0.12, 0.3, 10), 0x5a8ab0, { x: 0.2, y: it + 0.2, z: 0.75 });
    add(ir, box(0.16, 0.14, 0.12), 0xc8362a, { x: -0.1, y: it + 0.1, z: 0.72 });
    add(ir, cyl(0.04, 0.04, 0.02, 10), 0xf0f0e8, { x: -0.1, y: it + 0.2, z: 0.72, rx: HALF }); // the gauge
    add(ir, box(0.6, 0.02, 0.02), 0x2a2a2a, { y: it + 0.07, z: 0.66, shadow: false });
    atStation(R, 2, ir, { h: 1.0 });
    // the three-point hitch on its stands in the middle of the lab third
    const hitch = new THREE.Group();
    for (const s of [-1, 1]) {
      add(hitch, box(0.25, 0.7, 0.25), 0x8a8a8e, { x: s * 0.6, y: 0.35 });
      bar(hitch, [s * 0.35, 0.8, 0.6], [s * 0.6, 0.6, -0.5], 0.08, 0xd84a3a);
      add(hitch, ball(0.07, 6, 4), C.steel, { x: s * 0.6, y: 0.6, z: -0.5 });
    }
    bar(hitch, [0, 1.3, 0.6], [0, 1.15, -0.45], 0.07, 0xd84a3a);
    add(hitch, box(1.4, 0.12, 0.12), C.iron, { y: 0.95, z: -0.5 });
    add(hitch, box(0.9, 0.6, 0.12), 0x3f7a3a, { y: 1.0, z: 0.7 });
    for (const s of [-1, 1]) tyre(hitch, { x: s * 0.62, y: 0.58, z: 0.85, r: 0.56, w: 0.3, ry: HALF });
    add(hitch, cyl(0.04, 0.04, 0.3, 8), C.steel, { y: 0.75, z: 0.55, rx: HALF });
    R.add(hitch, 8.8, 5.6, 0, 'board');
    R.solid(8.8, 5.6, { hu: 0.85, hv: 0.9 }, 1.4);
    // the workbench on the front wall, a tyre and an oil drum at the back
    R.put(PR.workbench({ w: 1.8, d: 0.7 }), 8.4, 0.62, { turn: 'back' });
    const back = new THREE.Group();
    tyre(back, { x: -0.4, y: 0.75, z: 0, r: 0.72, w: 0.36 });
    add(back, cyl(0.3, 0.3, 0.9, 10), 0x3f6a8a, { x: 0.6, y: 0.45 });
    R.add(back, 10.3, 9.45, 0, 'front');
    R.solid(10.3, 9.45, { hu: 1.0, hv: 0.3 }, 1.5);
    R.person('student', 8.4, 1.65, 'front', { chore: 'hammer' });
    // the exhibits: the cutaway engine (case kept), the hitch (board kept), the irrigation model: a sprinkler head
    const spr = new THREE.Group();
    add(spr, cyl(0.03, 0.03, 1.2, 6), C.galv, { y: 0.6 });
    add(spr, box(0.4, 0.04, 0.04), C.copper, { y: 1.22, ry: 0.4 });
    add(spr, cyl(0.12, 0.15, 0.08, 8), C.steelDark, { y: 0.04 });
    asExhibit(R, 2, spr, { h: 1.3, hu: 0.3, hv: 0.3 });
  },

  // --- the Test Kitchen: a steel range, the pressure canner and its jars, the pH meter, the tasting table ---
  kitchen(R, rng) {
    const demo = new THREE.Group();
    add(demo, box(0.2, 0.06, 0.14), 0x2a2e32, { x: -0.15, y: 0.03 });
    lit(demo, box(0.12, 0.005, 0.06), GLOW.green, { x: -0.15, y: 0.064 });
    add(demo, cyl(0.06, 0.05, 0.14, 10), 0xd8ece8, { x: 0.15, y: 0.07 });
    add(demo, cyl(0.006, 0.006, 0.25, 4), 0x2a2a2a, { x: 0.15, y: 0.17, rz: 0.2 });
    add(demo, ball(0.05, 6, 5), 0xf2d84a, { x: 0.05, y: 0.05, z: 0.3 }); // a lemon
    for (let k = 0; k < 2; k++) add(demo, cyl(0.004, 0.004, 0.18, 4), C.steel, { x: -0.25 + k * 0.05, y: 0.01, z: 0.3, rz: HALF, shadow: false });
    onDemo(R, demo);
    // station 1: the canning bench — the pressure canner on its burner, a rack of filled jars, the lifter, the funnel
    const cb = new THREE.Group();
    steelTable(cb, { h: 0.9, w: 0.8, d: 1.5 });
    add(cb, box(0.4, 0.06, 0.4), 0x2a2a2a, { y: 0.93, z: -0.35 });
    lit(cb, cyl(0.12, 0.12, 0.01, 10), GLOW.amber, { y: 0.965, z: -0.35 });
    add(cb, cyl(0.2, 0.2, 0.3, 12), C.steel, { y: 1.12, z: -0.35 });
    add(cb, cyl(0.21, 0.21, 0.04, 12), C.steelDark, { y: 1.29, z: -0.35 });
    add(cb, cyl(0.04, 0.04, 0.05, 8), 0x2a2a2a, { y: 1.33, z: -0.35 });
    add(cb, cyl(0.05, 0.05, 0.02, 10), 0xf0f0e8, { x: 0.12, y: 1.33, z: -0.35, rx: HALF });
    for (let k = 0; k < 8; k++) jar(cb, { x: -0.2 + (k % 4) * 0.13, y: 0.92, z: 0.2 + Math.floor(k / 4) * 0.15, r: 0.05, h: 0.14, fill: [C.tomato, 0x7aa050, 0xe8c040, 0x8a3a5a][k % 4] });
    add(cb, cone(0.08, 0.08, 10), C.steel, { x: 0.25, y: 0.96, z: 0.55, rx: Math.PI });
    atStation(R, 1, cb, { h: 1.4 });
    // station 2: the tasting table — score sheets, coded cups, water glasses
    const tt = new THREE.Group();
    const tp = tableUnder(tt, { w: 1.5, d: 0.85, h: 0.76 });
    for (let k = 0; k < 4; k++) {
      add(tt, box(0.2, 0.004, 0.28), C.paper, { x: 0.15, y: tp + 0.004, z: -0.55 + k * 0.36, shadow: false });
      add(tt, cyl(0.035, 0.03, 0.06, 8), 0xf0f0e8, { x: -0.1, y: tp + 0.03, z: -0.55 + k * 0.36 });
      add(tt, cyl(0.03, 0.03, 0.1, 8), 0xd8ece8, { x: -0.22, y: tp + 0.05, z: -0.5 + k * 0.36 });
    }
    atStation(R, 2, tt, { h: 1.0 });
    // the steel range and its hood on the front wall
    const range = new THREE.Group();
    add(range, box(1.9, 0.9, 0.7), C.steel, { y: 0.45 });
    for (const s of [-1, 1]) {
      add(range, box(0.8, 0.5, 0.02), 0x2a2e32, { x: s * 0.46, y: 0.42, z: 0.36 });
      add(range, box(0.6, 0.03, 0.04), C.steelDark, { x: s * 0.46, y: 0.75, z: 0.38 });
    }
    for (let k = 0; k < 4; k++) add(range, cyl(0.12, 0.12, 0.02, 10), 0x2a2a2a, { x: -0.6 + k * 0.4, y: 0.91 });
    add(range, box(2.0, 0.45, 0.8), C.steelDark, { y: 2.45, z: -0.05 });
    add(range, box(0.4, 1.0, 0.4), C.steelDark, { y: 3.15, z: -0.2 });
    add(range, cyl(0.2, 0.2, 0.18, 10), 0x5a5a5e, { x: -0.3, y: 1.0 }); // a stockpot
    R.add(range, 4.2, 0.6, 0, 'back');
    R.solid(4.2, 0.6, { hu: 1.0, hv: 0.38 }, 1.0);
    // the steel fridge in the corner
    const fr = new THREE.Group();
    add(fr, box(0.85, 1.9, 0.7), C.steel, { y: 0.95 });
    add(fr, box(0.03, 0.6, 0.04), C.steelDark, { x: 0.3, y: 1.2, z: 0.37 });
    add(fr, box(0.86, 0.02, 0.02), C.steelDark, { y: 1.3, z: 0.36, shadow: false });
    R.add(fr, 8.2, 9.45, 0, 'front');
    R.solid(8.2, 9.45, { hu: 0.45, hv: 0.38 }, 2.0);
    // the exhibits: the pressure canner (case kept), the acidity meter: a pH meter on a stand, the tasting table (board kept)
    const ph = new THREE.Group();
    const pt = tableUnder(ph, { w: 0.9, d: 0.6, h: 0.8 });
    add(ph, box(0.3, 0.12, 0.2), 0x2a2e32, { y: pt + 0.06 });
    lit(ph, box(0.18, 0.06, 0.01), GLOW.green, { y: pt + 0.08, z: 0.105 });
    for (const [k, c] of [0xf2d84a, 0xe8e0c0, 0x8a3a2a].entries()) add(ph, cyl(0.05, 0.045, 0.12, 8), tone(c, 0.9), { x: -0.3 + k * 0.3, y: pt + 0.06, z: 0.2 });
    asExhibit(R, 1, ph, { h: 1.0 });
  },

  // --- the Counting Loft: the price board's chalk rows, sample sacks of grain, the farm ledger on its lectern ---
  dunmore(R, rng) {
    const demo = new THREE.Group();
    // a hand balance, a sack of grain and a cup of it
    add(demo, box(0.05, 0.3, 0.05), C.copper, { y: 0.15 });
    add(demo, box(0.5, 0.02, 0.02), C.copper, { y: 0.3 });
    for (const s of [-1, 1]) add(demo, cyl(0.08, 0.06, 0.02, 10), C.copper, { x: s * 0.24, y: 0.2 });
    add(demo, cyl(0.12, 0.15, 0.3, 7), C.canvas, { z: 0.4, y: 0.15 });
    add(demo, cyl(0.11, 0.11, 0.02, 7), 0xd8c070, { z: 0.4, y: 0.31, shadow: false });
    onDemo(R, demo);
    // station 1: the price board — a slate on its easel with chalk rows, arrows up and down
    const pb = new THREE.Group();
    add(pb, box(0.08, 1.4, 1.5), C.oakDark, { y: 1.35 });
    add(pb, box(0.02, 1.25, 1.35), C.slate, { x: 0.05, y: 1.35 });
    for (let k = 0; k < 6; k++) {
      add(pb, box(0.005, 0.04, 0.6 + rng() * 0.3), C.chalk, { x: 0.065, y: 1.8 - k * 0.18, z: -0.2, shadow: false });
      add(pb, box(0.005, 0.05, 0.08), k % 3 === 1 ? 0xe06a5a : 0x8ae06a, { x: 0.065, y: 1.8 - k * 0.18, z: 0.45, ry: 0, rx: k % 3 === 1 ? 0.6 : -0.6, shadow: false });
    }
    for (const s of [-1, 1]) add(pb, box(0.06, 1.0, 0.06), C.oakDark, { y: 0.5, z: s * 0.6 });
    const st1 = R.station(1).clear();
    R.add(pb, st1.table.u + 0.4, st1.table.v, 0, 'board');
    R.solid(st1.table.u + 0.4, st1.table.v, { hu: 0.2, hv: 0.78 }, 2.1);
    // the farm ledger on a high desk, sample sacks along the wall
    const ld = new THREE.Group();
    add(ld, box(0.6, 1.1, 0.5), C.oak, { y: 0.55 });
    add(ld, box(0.7, 0.05, 0.6), C.oakDark, { y: 1.12, rx: 0.2 });
    add(ld, box(0.55, 0.04, 0.42), C.paper, { y: 1.16, rx: 0.2, shadow: false });
    add(ld, box(0.02, 0.05, 0.42), 0x8a2f22, { y: 1.17, rx: 0.2, shadow: false });
    R.add(ld, 7.2, 8.4, 0, 'front');
    R.solid(7.2, 8.4, { hu: 0.32, hv: 0.3 }, 1.3);
    const sacks = new THREE.Group();
    for (let k = 0; k < 4; k++) {
      add(sacks, cyl(0.16, 0.19, 0.5, 7), C.canvas, { x: -0.6 + k * 0.4, y: 0.25 });
      add(sacks, cyl(0.15, 0.15, 0.02, 7), [0xd8c070, 0xe8c040, 0x8a6a3a, 0xc8b890][k], { x: -0.6 + k * 0.4, y: 0.51, shadow: false });
      add(sacks, box(0.14, 0.1, 0.01), C.paper, { x: -0.6 + k * 0.4, y: 0.32, z: 0.18, shadow: false });
    }
    R.add(sacks, 4.4, 0.45, 0, 'back');
    R.solid(4.4, 0.45, { hu: 0.85, hv: 0.25 }, 0.6);
  },
};
LABS.livestock = LABS.brannock;

// Shared with the halls on the mountain's west terrace.
export function furnishAgriculture(room, rng) {
  (LABS[room.id] ?? LABS[room.lab])?.(room, rng);
}
