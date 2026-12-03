import * as THREE from 'three';
import { mesh, tone } from '../meshUtils.js';
import * as CAT from '../../school/catalogue.js';
import { createPeak, glowing, halo, hallsOf } from './kit.js';
import * as PR from './props.js';
import { furnishRoom, mannequin, add, WHITE, CHROME, IRON, LEAF } from './health-parts.js';

// HEARTSEASE — the Health Campus. White stone, green copper roofs, calm gardens; its emblem a green leaf
// (never a red cross). A teaching hospital on a mountain top, with the gardens a hospital wants about it.
//
//                    the Garden of Rest (lawn, y 3): the labyrinth, benches under the trees, the north look-out
//  the Hall of Anatomy        [ ═══════════ the Teaching Infirmary (faces south) ═══════════ ]     the therapy
//  on its high terrace (y 6)    the glass gallery over the theatre · the cupola and its vane         garden (y 5):
//  the garden of thanks      the ambulance porch over the north steps · Nightingale's lamp          the practice
//  ◄── steps down to y 3                       ─── the north steps ───                              path, the pool
//                                                                                                      ── steps ──►
//  west terrace (y 1.5)              the Fountain Court (y 0): the Leaf Fountain,      east terrace (y 1.5)
//  the Apothecary Hall (faces east)  four lawns of cherry and birch, the bookcase      the Commonweal Hall (faces
//  the willow and its pond           under its awning                                   west) and its clock tower
//  the physic garden: sixteen beds   ◄─ steps ─                         ─ steps ─►      the pump square: the pump
//  bridge ◄ to Coppercrown                                                              bridge ► to Laurelcrest
//                                          ─── the dock steps ───
//                               the dock pad (y −3): the counselor, the blimp's stage (south)
//
// Sight lines: off the blimp he looks north up the dock steps straight at the Leaf Fountain, and over it the
// infirmary's long white front, its green roofs, the cupola and its vane; the clock tower stands up on his
// right, the anatomy hall high on his left. The look-outs: north over the fells from the Garden of Rest, west
// to Coppercrown past the willow, east to Laurelcrest from the therapy garden, south over the cloud from the
// dock, and down over the physic garden from the anatomy terrace.
//
// Every hall the catalogue gives Heartsease is placed; every room is furnished in health-parts.js (the ward's
// beds and mannequins, the theatre's table and lamp, the rehab gym's bars, the dental chairs, the pre-med
// microscopes, the compounding bench, the devices lab's treadmill, the outbreak map, the water bench, the
// records' rolling shelves). What moves: the fountain's jets, the clock's hands (the real hour), the leaf
// vane on the cupola.

const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
const cyl = (rt, rb, h, seg = 8) => new THREE.CylinderGeometry(rt, rb, h, seg);
const ball = (r, w = 8, h = 6) => new THREE.SphereGeometry(r, w, h);
const HALF = Math.PI / 2;

// the peak's own colours
const STONE = 0xf1eee4; // the white stone (palette.wall)
const STONE_LIGHT = 0xfbfaf4;
const STONE_DARK = 0xd3cfc0;
const COPPER_GREEN = 0x5fa58a; // the green copper of the roofs
const COPPER_GREEN_DARK = 0x3f8068;
const BRONZE = 0x8a6a3a;
const BRONZE_LEAF = 0x4f8a5a;
const WATER = 0x6fc8d0;
const GLOW_WARM = 0xffe0a0;
const BLOOMS = {
  lavender: 0x9a7ad0, chamomile: 0xf6f2e0, calendula: 0xf09a2a, poppy: 0xd83a2a, foxglove: 0xc86ab0,
  echinacea: 0xd870a0, feverfew: 0xfaf8f0, wort: 0xf2d040, valerian: 0xf0c8d8, borage: 0x5a7ae0,
};

const cap = (s) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : s);
const hallName = (id) => cap(CAT.HALLS?.[id]?.name ?? id);
const peakName = (id) => CAT.CAMPUSES?.[id]?.name ?? id;

export function buildPeak({ clock = () => new Date() } = {}) {
  const P = createPeak({ id: 'health', clock, bridge: 'marble' });
  const pal = P.palette;
  const rng = P.rng;
  const stand = (group, x, z, { y = null, ry = 0 } = {}) => {
    group.position.set(x, y ?? P.groundAt(x, z), z);
    group.rotation.y = ry;
    P.g.add(group);
    return group;
  };

  // ==================================================================================
  // THE LAND (the ground patches are declared first: of two pads at one height, the first owns the ground)
  // ==================================================================================
  // the Fountain Court: four lawns about a paved cross, the fountain at its heart
  for (const [x0, x1] of [[-36, -12], [12, 36]]) {
    P.pad(`court-lawn-n${x0}`, [x0, x1, -2, 5], 0, { ground: 'lawn' });
    P.pad(`court-lawn-s${x0}`, [x0, x1, 11, 18], 0, { ground: 'lawn' });
  }
  P.pad('court', [-40, 40, -6, 22], 0, { ground: 'paving', cell: [2.2, 2.2], rail: 'balustrade', face: 'wall' });
  // the north terrace: the infirmary on it, lawns of birch either side of the steps, the Garden of Rest behind
  P.pad('north', [-44, 44, -42, -14], 3, { ground: 'paving', cell: [2.6, 2.6], rail: 'wall', face: 'wall' });
  P.pad('north-lip-w', [-44, -6, -14, -6], 3, { ground: 'lawn', rail: 'wall', face: 'wall' });
  P.pad('north-lip-e', [6, 44, -14, -6], 3, { ground: 'lawn', rail: 'wall', face: 'wall' });
  P.stair('north-steps', [-6, 6, -14, -6], 'z', 3, 0);
  P.pad('rest-path', [-3, 3, -66, -42], 3, { ground: 'gravel' });
  P.pad('rest', [-44, 44, -66, -42], 3, { ground: 'lawn', rail: 'wall', face: 'rock' });
  // the west terrace: the Apothecary Hall, the willow, the physic garden and its cross of paths
  P.pad('physic-path-ns', [-71, -65, -2, 28], 1.5, { ground: 'paving' });
  P.pad('physic-path-ew', [-90, -48, 11, 17], 1.5, { ground: 'paving' });
  P.pad('physic', [-86, -48, -2, 28], 1.5, { ground: 'gravel', cell: [2.0, 2.0] });
  P.pad('west', [-90, -44, -30, 30], 1.5, { ground: 'paving', cell: [2.6, 2.6], rail: 'wall', face: 'wall' });
  P.pad('west-lip-n', [-44, -40, -6, 4], 1.5, { ground: 'paving', rail: 'wall', face: 'wall' });
  P.pad('west-lip-s', [-44, -40, 12, 22], 1.5, { ground: 'paving', rail: 'wall', face: 'wall' });
  P.stair('west-steps', [-44, -40, 4, 12], 'x', 1.5, 0);
  // the east terrace: the Commonweal Hall, its clock tower, the pump square
  P.pad('pump-square', [56, 84, 8, 28], 1.5, { ground: 'cobble', cell: [1.5, 1.5] });
  P.pad('east', [44, 90, -30, 30], 1.5, { ground: 'paving', cell: [2.6, 2.6], rail: 'wall', face: 'wall' });
  P.pad('east-lip-n', [40, 44, -6, 4], 1.5, { ground: 'paving', rail: 'wall', face: 'wall' });
  P.pad('east-lip-s', [40, 44, 12, 22], 1.5, { ground: 'paving', rail: 'wall', face: 'wall' });
  P.stair('east-steps', [40, 44, 4, 12], 'x', 0, 1.5);
  // the anatomy terrace, high in the north-west, and its stair down to the north terrace
  P.pad('anatomy-lawn', [-90, -54, -72, -61], 6, { ground: 'lawn' });
  P.pad('anatomy', [-90, -54, -72, -34], 6, { ground: 'paving', cell: [2.4, 2.4], rail: 'wall', face: 'rock' });
  P.stair('anatomy-steps', [-54, -44, -42, -36], 'x', 6, 3);
  // the therapy garden, high in the north-east: the practice path round a lawn, the pool in its middle
  P.pad('practice-cobble', [58, 86, -41, -37], 5, { ground: 'cobble' });
  P.pad('practice-gravel', [82, 86, -68, -41], 5, { ground: 'gravel' });
  P.pad('practice-deck', [58, 86, -72, -68], 5, { ground: 'timber' });
  P.pad('practice-sand', [58, 62, -68, -41], 5, { ground: 'sand' });
  P.pad('pool', [67, 79, -61, -49], 5, { ground: 'water', depth: 1.3, steps: 'w' });
  P.pad('therapy', [54, 90, -72, -34], 5, { ground: 'lawn', rail: 'wall', face: 'rock' });
  P.stair('therapy-steps', [44, 54, -42, -36], 'x', 3, 5);
  // the dock pad, below the court to the south
  P.pad('dock-pad', [-20, 20, 30, 42], -3, { ground: 'paving', rail: 'balustrade', face: 'rock' });
  P.pad('dock-lip-w', [-20, -5, 22, 30], -3, { ground: 'paving', rail: 'balustrade', face: 'rock' });
  P.pad('dock-lip-e', [5, 20, 22, 30], -3, { ground: 'paving', rail: 'balustrade', face: 'rock' });
  P.stair('dock-steps', [-5, 5, 22, 30], 'z', 0, -3);

  // ==================================================================================
  // THE HALLS (every one the catalogue gives Heartsease)
  // ==================================================================================
  const STYLE = {
    infirmary: { roof: 'hip', arcade: 'arch', windows: 'arch', large: ['tiwari', 'kowalczuk', 'ostrander', 'nakagawa'], people: false, palette: { roof: COPPER_GREEN, roofDark: COPPER_GREEN_DARK } },
    anatomy: { roof: 'hip', arcade: 'column', windows: 'arch', people: false },
    apothecary: { roof: 'dome', arcade: 'column', windows: 'arch', people: false, palette: { roof: COPPER_GREEN, roofDark: COPPER_GREEN_DARK } },
    commonweal: { roof: 'gable', arcade: 'arch', windows: 'square', people: false },
  };
  const PLACING = {
    infirmary: { x: 0, z: -20, face: 's' },
    anatomy: { x: -72, z: -46, face: 's' },
    apothecary: { x: -52, z: -16, face: 'e' },
    commonweal: { x: 52, z: -14, face: 'w' },
  };
  const H = {};
  for (const id of hallsOf('health')) {
    if (!PLACING[id]) throw new Error(`Heartsease: the catalogue gives it a hall "${id}" that health.js has no plot for`);
    H[id] = P.hall(id, PLACING[id], STYLE[id] ?? {});
  }
  for (const hall of Object.values(H)) for (const R of Object.values(hall.rooms)) furnishRoom(R, rng);

  // ==================================================================================
  // THE FOUNTAIN COURT
  // ==================================================================================
  leafFountain(P, 0, 8);
  P.exhibit({ x: 0, z: 13.6, label: 'the Leaf Fountain', title: 'The Leaf Fountain', text: 'Heartsease takes its emblem from the green leaf, for the plants that medicine began with. The pain reliever aspirin grew out of a compound in willow bark, the heart drug digoxin comes from the foxglove, and the cancer drug paclitaxel was first found in the bark of the Pacific yew.' });

  // the four lawns: cherries and birches, flower beds along the paving
  for (const sx of [-1, 1]) {
    for (const [z, kind] of [[1.5, 'cherry'], [14.5, 'birch']]) {
      for (const x of [18, 30]) P.put(PR.tree({ kind, rng, h: kind === 'birch' ? 7 : 5 }), { x: sx * x, z: z + (x === 18 ? 0.6 : -0.4), solid: false });
    }
    P.put(PR.flowerBed({ w: 18, d: 1.1, n: 16, blooms: [BLOOMS.lavender, BLOOMS.chamomile, 0xf2c94a] }), { x: sx * 24, z: 4.2 });
    P.put(PR.flowerBed({ w: 18, d: 1.1, n: 16, blooms: [BLOOMS.lavender, BLOOMS.valerian, BLOOMS.borage] }), { x: sx * 24, z: 11.8 });
  }
  // lamps about the fountain and along the cross; benches facing the water
  for (const [x, z] of [[-7, 1], [7, 1], [-7, 15], [7, 15], [-20, 8], [20, 8]]) {
    P.put(PR.lampPost({ h: 3.3, color: IRON }), { x, z });
  }
  const benchAt = (x, z, ry, y = null) => P.put(PR.bench({ len: 1.8, back: true, color: pal.wood }), { x, z, ry, y });
  for (const [x, z, ry] of [[-6.5, 8, HALF], [6.5, 8, -HALF], [-3.5, 2.2, 0.35], [3.5, 2.2, -0.35]]) benchAt(x, z, ry);
  // the bookcase against the north terrace's wall, under a green awning
  P.bookcase({ x: -16, z: -5.5, ry: 0 });
  P.put(PR.awning({ w: 3.2, d: 1.6, h: 2.6, colors: { primary: LEAF, accent: STONE_LIGHT } }), { x: -16, z: -5.9, ry: 0, solid: false });
  for (const x of [-22, -10, 10, 22]) P.put(PR.planter({ w: 1.6, d: 0.7, plant: 'flowers', bloom: BLOOMS.lavender, color: STONE_DARK }), { x, z: -5.4 });
  // people at the fountain
  P.person({ id: 'health:fountain-student', role: 'student', x: 3.2, z: 13.2, facing: Math.atan2(-3.2, -5.2), woman: true, name: 'Imani', title: 'a nursing student', lines: ['I come and sit by the water before clinicals. Ten quiet minutes and my hands stop shaking.', 'Professor Tiwari says the best nurses notice small things. I practice on the fountain.'] });

  // ==================================================================================
  // THE NORTH TERRACE: the ambulance porch, the cupola, the theatre's glass gallery, Nightingale's lamp
  // ==================================================================================
  ambulancePorch(P, H.infirmary);
  P.exhibit({ x: -5.2, z: -15.6, y: 3, label: 'the ambulance', title: 'The Ambulance', text: 'The first carts built to carry the wounded were the "flying ambulances" of Dominique-Jean Larrey, an army surgeon: light, sprung carts that drove out onto the battlefield while the fighting went on. Before them, the wounded often lay where they fell until the battle was over.' });
  P.person({ id: 'health:orderly', role: 'worker', x: 9.5, z: -16.6, facing: -2.4, woman: false, chore: 'oversee', look: { tunic: COPPER_GREEN, hose: 0x4a6a5a, cape: false, apron: null }, name: 'Bram', title: 'the orderly', lines: ['When the bell rings I have this cart rolling before it stops. Seconds matter at the door.', 'Lift with your legs, and never lift a patient alone. Ask for a second pair of hands.'] });
  infirmaryCrown(P, H.infirmary);
  // birches and cypresses on the lawns either side of the steps; flower beds along the balustrade
  for (const sx of [-1, 1]) {
    for (const x of [11, 19, 27, 35, 41]) P.put(PR.tree({ kind: x === 27 ? 'birch' : 'cypress', rng, h: x === 27 ? 6.5 : 7.5 }), { x: sx * x, z: -10, solid: false });
  }
  // Nightingale's lamp on its pedestal, west of the porch
  lampOfNightingale(P, -24, -17.2);
  P.exhibit({ x: -24, z: -15.4, y: 3, label: 'the lamp', title: 'The Lamp', text: 'Florence Nightingale is remembered as "the lady with the lamp," walking the wards of an army hospital at night. She was also a gifted statistician: her rose diagrams showed that far more soldiers were dying of preventable disease than of their wounds, and they helped win reforms in hospital sanitation.' });
  for (const [x, z] of [[-40, -24], [40, -24], [-30, -40], [30, -40]]) P.put(PR.lampPost({ h: 3.3, color: IRON }), { x, z });

  // ==================================================================================
  // THE GARDEN OF REST, behind the infirmary
  // ==================================================================================
  labyrinth(P, -18, -54, 3);
  // an avenue of cypresses up the gravel path to the north look-out
  for (const z of [-46.5, -53, -59.5]) for (const sx of [-1, 1]) P.put(PR.tree({ kind: 'cypress', rng, h: 6.5 }), { x: sx * 4.6, z });
  P.place('labyrinth', -18, 3, -46.4, Math.PI);
  for (const [x, z, kind] of [[-38, -46, 'maple'], [-36, -62, 'cherry'], [-8, -62, 'maple'], [38, -50, 'cherry'], [34, -62, 'olive']]) {
    P.put(PR.tree({ kind, rng, h: kind === 'maple' ? 6.5 : 5.2 }), { x, z, solid: false });
  }
  for (const [x, z, ry] of [[-28, -54, HALF], [-8, -54, -HALF], [14, -52, Math.PI], [22, -52, Math.PI], [-18, -63.2, Math.PI]]) benchAt(x, z, ry);
  P.put(PR.flowerBed({ w: 10, d: 1.2, n: 26, blooms: [BLOOMS.lavender, BLOOMS.echinacea, BLOOMS.chamomile] }), { x: 18, z: -48 });
  // the pergola over a bench, a vine climbing each post
  pergola(P, 30, -56, 3);
  P.person({ id: 'health:rest-patient', role: 'patient', x: 14.4, z: -52, seat: 0.3, facing: 0, woman: true, name: 'Mrs. Okonkwo', title: 'a patient', lines: ['They let me out here every afternoon. The doctor says the garden is part of the treatment.', 'After my operation I could only look at the trees. Now I walk the labyrinth twice a day.'] });
  P.exhibit({ x: 18, z: -50.2, y: 3, label: 'the view of trees', title: 'A View of Trees', text: 'In a well-known study, Roger Ulrich compared surgery patients whose hospital windows looked out on trees with patients whose windows faced a brick wall. Those with the view of trees went home sooner, on average, and needed fewer doses of strong pain medicine. Hospitals have been planting gardens ever since.' });
  for (const [x, z] of [[-30, -46], [8.5, -56], [30, -46]]) P.put(PR.lampPost({ h: 3.0, color: IRON }), { x, z });

  // ==================================================================================
  // THE ANATOMY TERRACE: the caduceus over the door, the garden of thanks behind
  // ==================================================================================
  caduceus(P, H.anatomy);
  P.exhibit({ x: -66.5, z: -42.4, y: 6, label: 'the caduceus', title: 'The Caduceus', text: 'The bronze sign over the door is a caduceus: two snakes and a pair of wings on a staff, the wand of the messenger god Hermes. Medicine\'s own older symbol is the rod of Asclepius, the god of healing, with a single snake on a plain staff. The two got mixed up long ago, and the caduceus spread on medical badges once an army medical service adopted it.' });
  gardenOfThanks(P, -72, -67);
  P.exhibit({ x: -72, z: -64.4, y: 6, label: 'the stone of thanks', title: 'The Stone of Thanks', text: 'Many medical students learn anatomy from people who chose to give their bodies to science when they died. Schools hold a ceremony of thanks every year, where the students read letters and poems to the donors and their families. Students often call the donor their first patient.' });
  for (const [x, z] of [[-86, -38], [-58, -38], [-86, -50], [-58, -50]]) P.put(PR.tree({ kind: 'cypress', rng, h: 7 }), { x, z, solid: false });
  for (const [x, z] of [[-80, -40], [-64, -40]]) P.put(PR.lampPost({ h: 3.0, color: IRON }), { x, z });

  // ==================================================================================
  // THE WEST TERRACE: the physic garden, the willow and its pond, the beehives
  // ==================================================================================
  physicGarden(P);
  P.exhibit({ x: -73.5, z: 8.2, y: 1.5, label: 'the foxglove bed', title: 'Foxglove', text: 'Foxglove is beautiful and poisonous. A country doctor, William Withering, spent ten years keeping careful notes on treating patients with swollen, failing hearts with foxglove leaf, and published them. Its compound digoxin is still prescribed for some heart conditions today.' });
  P.exhibit({ x: -68, z: 19.6, y: 1.5, label: 'the physic garden', title: 'The Physic Garden', text: 'A physic garden grows medicinal plants so that students can learn to know them on sight. One of the oldest, the Chelsea Physic Garden, was founded by a city\'s guild of apothecaries to train their apprentices, and it still grows its beds of healing herbs today.' });
  willowPond(P, -78, -14);
  P.exhibit({ x: -73.2, z: -10.2, y: 1.5, label: 'the white willow', title: 'The White Willow', text: 'People chewed willow bark for pain and fever for thousands of years. Its active compound, salicin, led chemists to salicylic acid, and then to a gentler form of it that stomachs could bear. That gentler form went on sale under the name aspirin.' });
  // the beehives in the garden's south-west corner
  P.put(PR.skep({ n: 3 }), { x: -82, z: 25.5, ry: HALF });
  P.exhibit({ x: -79.2, z: 25.5, y: 1.5, label: 'the beehives', title: 'The Beehives', text: 'Honey has dressed wounds since the ancient world. Hospitals today still use sterilized, medical-grade honey on some burns and slow-healing wounds: its sugar and mild acid help hold back bacteria while the wound heals.' });
  P.person({ id: 'health:gardener', role: 'worker', x: -61.2, z: 5.2, facing: Math.PI, woman: false, chore: 'tend', name: 'Old Tobin', title: 'the physic gardener', lines: ['Every bed has its label. Never pick what you cannot name. Half of these will heal you and half will stop your heart.', 'The willow drinks from the pond. I let it. It earns its keep.'] });
  for (const [x, z] of [[-50, -2], [-74, 14 - 4.2], [-62, 14 + 4.2]]) P.put(PR.lampPost({ h: 3.0, color: IRON }), { x, z });
  for (const [x, z, ry] of [[-60, 16.2, Math.PI], [-76, 11.8, 0]]) benchAt(x, z, ry);
  // the apothecary's forecourt: a bench of drying racks under an awning, planters of herbs either side of its door
  P.put(PR.awning({ w: 3.0, d: 1.4, h: 2.3, colors: { primary: LEAF, accent: STONE_LIGHT } }), { x: -50.2, z: -26.5, ry: -HALF, solid: false });
  dryingRack(P, -49.6, -26.5);
  for (const z of [-22.5, -9.5]) P.put(PR.planter({ w: 1.2, d: 0.7, plant: 'herbs', color: STONE_DARK }), { x: -46.6, z, ry: HALF });

  // ==================================================================================
  // THE EAST TERRACE: the clock tower, the pump square
  // ==================================================================================
  clockTower(P, 58, -27, 1.5, clock);
  pumpSquare(P);
  P.exhibit({ x: 68, z: 21.2, y: 1.5, label: 'the pump', title: 'The Pump Without a Handle', text: 'This pump stands with its handle taken off, as one did on Broad Street in a great city during an outbreak of cholera. John Snow had shown the officials that the deaths clustered around that pump, and they removed its handle. His work helped prove that cholera spreads through dirty water, not bad air.' });
  P.put(PR.noticeBoard({ w: 2.2, h: 1.3, notes: 9, roof: true, colors: { primary: LEAF, accent: STONE_LIGHT } }), { x: 47.2, z: 16, ry: HALF });
  P.exhibit({ x: 48.6, z: 16, y: 1.5, label: 'the bills of mortality', title: 'The Bills of Mortality', text: 'John Graunt, a shopkeeper, once studied his city\'s weekly Bills of Mortality, the printed lists of who had died and of what. He found steady patterns in them, such as more boys born than girls, and his book is counted as the beginning of vital statistics.' });
  P.person({ id: 'health:sampler', role: 'worker', x: 70.5, z: 18.6, facing: -2.2, woman: true, chore: 'pail', name: 'Hester', title: 'the water inspector', lines: ['I take a sample from every public tap in the district each month. Most months, nothing. That is the point.', 'Clean water has saved more lives than any medicine. It just never gets the credit.'] });
  for (const [x, z] of [[48, -2], [62, 10], [80, 26]]) P.put(PR.lampPost({ h: 3.2, color: IRON }), { x, z });
  for (const [x, z] of [[70, -6], [78, -20], [76, 2]]) P.put(PR.tree({ kind: 'maple', rng, h: 6 }), { x, z });
  for (const [x, z, ry] of [[72, -8, Math.PI], [80, -18, -HALF]]) benchAt(x, z, ry);

  // ==================================================================================
  // THE THERAPY GARDEN: the practice path, the practice steps, the pool
  // ==================================================================================
  practiceSteps(P, 72, -44.2, 5);
  P.exhibit({ x: 60, z: -39, y: 5, label: 'the practice path', title: 'The Practice Path', text: 'Before a patient goes home, therapists walk them over the ground home will hand them: cobbles, gravel, sand, boards, a curb and a few steps. Gardens built for this kind of practice are common at rehabilitation hospitals, because a hallway floor is the easiest surface a patient will ever walk on.' });
  P.exhibit({ x: 73, z: -46.6, y: 5, label: 'the therapy pool', title: 'The Therapy Pool', text: 'Water holds you up. Standing in water up to the chest, a person carries only about a third of their weight on their legs, and warm water eases stiff joints. Patients can walk, bend and build strength in a pool weeks before they can on dry land.' });
  P.person({ id: 'health:walker', role: 'patient', x: 66, z: -39.2, facing: HALF, woman: false, chore: 'lean', name: 'Mr. Ferris', title: 'a patient', lines: ['New hip. Six weeks. The cobbles are the worst; every stone has an opinion.', 'Tomorrow they want me on the sand. I said I am not a camel. They said do it anyway.'] });
  for (const [x, z] of [[64, -64], [78, -64], [86, -50]]) P.put(PR.tree({ kind: 'birch', rng, h: 6 }), { x, z, solid: false });
  pergola(P, 64, -54, 5);
  for (const [x, z] of [[56, -44], [80, -66]]) P.put(PR.lampPost({ h: 3.0, color: IRON }), { x, z });
  for (const [x, z] of [[73, -62.6]]) benchAt(x, z, 0);

  // ==================================================================================
  // THE DOCK, THE BRIDGES, THE COUNSELOR, THE SIGNS, THE LOOK-OUTS
  // ==================================================================================
  P.dock({ x: 0, z: 42, face: 's' });
  P.bridge('west', { z: 14 });
  P.bridge('east', { z: 14 });
  P.advisor({ x: 9, z: 35.2, facing: -0.7 });
  for (const [x, z] of [[-17, 32], [17, 32]]) P.put(PR.lampPost({ h: 3.1, color: IRON }), { x, z });
  for (const x of [-12, 12]) P.put(PR.flagPole({ h: 7, w: 1.6, pattern: 'disc', colors: { primary: LEAF, accent: STONE_LIGHT } }), { x, z: 38.5 });

  const W = P.neighbors[0];
  const E = P.neighbors[1];
  P.sign({ x: -10.5, z: 33.5, ry: 0, title: 'Heartsease', lines: ['North, up the steps: the Fountain Court', `and beyond it, ${hallName('infirmary')}`, `West: ${hallName('apothecary')}`, `East: ${hallName('commonweal')}`] });
  P.sign({ x: 10.5, z: -1.2, ry: 0, title: 'From the fountain', lines: [`North: ${hallName('infirmary')}`, `North-west, high: ${hallName('anatomy')}`, `West: ${hallName('apothecary')}`, `East: ${hallName('commonweal')}`] });
  P.sign({ x: -17.4, z: -15.4, y: 3, ry: 0, title: 'West, up the steps', lines: [hallName('anatomy'), 'The garden of thanks'] });
  P.sign({ x: 39.5, z: -32, y: 3, ry: -HALF, title: 'East, up the steps', lines: ['The therapy garden', 'The practice path and the pool', 'The east look-out'] });
  P.sign({ x: -48, z: 2.2, y: 1.5, ry: HALF, title: 'West', lines: [hallName('apothecary'), 'The physic garden, the willow', `The bridge to ${peakName(W)}`] });
  P.sign({ x: 48, z: 2.2, y: 1.5, ry: -HALF, title: 'East', lines: [hallName('commonweal'), 'The clock tower, the pump square', `The bridge to ${peakName(E)}`] });

  P.view({ id: 'north', label: 'look out over the fells', x: 6, z: -64.4, y: 3, at: [30, -20, -400], line: 'North the Grimfells go on into haze, ridge behind ridge, white with snow on the highest of them.' });
  P.view({ id: 'west', label: 'look out to the west', x: -88.2, z: -24, y: 1.5, at: [-400, -30, -60], line: 'West is Coppercrown, red rock and copper domes; on a still evening you can see its spark tower flicker.' });
  P.view({ id: 'east', label: 'look out to the east', x: 88.2, z: -55, y: 5, at: [400, -40, 40], line: 'East is Laurelcrest, the sports peak, its meadows bright with flags. On a clear day you can hear the crowd.' });
  P.view({ id: 'south', label: 'look out over the cloud', x: -17.2, z: 36, y: -3, at: [-60, -40, 400], line: 'Below lies the sea of cloud, the blimps coming and going through it like slow fish.' });
  P.view({ id: 'garden', label: 'look down on the physic garden', x: -62, z: -35.6, y: 6, at: [-68, 1.5, 12], pitch: -0.3, line: 'From up here the physic garden is a quilt: sixteen beds, each a different green, the willow bowing over its pond.' });

  // the places a man may be set down in (the test world's "at", the benches)
  P.place('plaza', 0, 0, 17, Math.PI);
  P.place('fountain', 0, 0, 14.4, Math.PI);
  P.place('court-west', -30, 0, 8, -HALF);
  P.place('court-east', 30, 0, 8, HALF);
  P.place('porch', 0, 3, -15, Math.PI);
  P.place('infirmary-front', 20, 3, -18, Math.PI);
  P.place('lamp', -24, 3, -15.2, Math.PI);
  P.place('rest-garden', 0, 3, -48, Math.PI);
  P.place('anatomy-terrace', -66, 6, -40, Math.PI);
  P.place('thanks', -72, 6, -64.2, Math.PI);
  P.place('physic-garden', -61.5, 1.5, 14, -HALF);
  P.place('foxglove', -73.5, 1.5, 9.4, Math.PI);
  P.place('willow', -73.2, 1.5, -9.4, Math.PI);
  P.place('apothecary-front', -47, 1.5, -16, -HALF);
  P.place('commonweal-front', 47, 1.5, -10, HALF);
  P.place('clock-tower', 54.2, 1.5, -27, HALF);
  P.place('pump', 68, 1.5, 22, Math.PI);
  P.place('therapy-garden', 60, 5, -39, HALF);
  P.place('pool-side', 73, 5, -47, Math.PI);

  return P.finish();
}

// ======================================================================================
// THE SIGNATURE PIECES
// ======================================================================================

// A leaf's outline as an extruded shape: pointed, broad at a third of its length (len along +y from its stalk)
function leafGeo(len, wid, depth) {
  const s = new THREE.Shape();
  s.moveTo(0, 0);
  s.bezierCurveTo(wid * 0.55, len * 0.1, wid * 0.62, len * 0.55, 0, len);
  s.bezierCurveTo(-wid * 0.62, len * 0.55, -wid * 0.55, len * 0.1, 0, 0);
  const g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: false, curveSegments: 5 });
  g.translate(0, 0, -depth / 2);
  return g;
}
// a leaf with its midrib and veins, standing on its stalk (len tall), its face toward +z
function leaf(g, { len = 3, wid = 1.6, color = BRONZE_LEAF, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, depth = 0.14 } = {}) {
  const L = new THREE.Group();
  L.position.set(x, y, z);
  L.rotation.set(rx, ry, rz);
  L.add(mesh(leafGeo(len, wid, depth), color));
  L.add(mesh(box(0.06, len * 0.92, depth + 0.04), tone(color, 1.25), { y: len * 0.46 }));
  for (const t of len > 2 ? [0.22, 0.42, 0.62, 0.8] : []) {
    for (const s of [-1, 1]) {
      const reach = wid * 0.42 * (1 - Math.abs(t - 0.4) * 0.9);
      L.add(mesh(box(reach, 0.035, depth + 0.03), tone(color, 1.18), { x: (s * reach) / 2.2, y: len * t + reach * 0.22, rz: s * 0.5, shadow: false }));
    }
  }
  g.add(L);
  return L;
}

// The Leaf Fountain: a round basin of white stone, a fluted pedestal, and on it the college's great bronze leaf,
// tipped back a little; eight jets arc in from the rim (a live group whose rise and fall P.animate keeps).
function leafFountain(P, x, z) {
  const Y = P.groundAt(x, z);
  const g = new THREE.Group();
  const R = 4.2;
  add(g, cyl(R + 0.4, R + 0.5, 0.16, 20), STONE_DARK, { y: 0.08 });
  add(g, new THREE.CylinderGeometry(R, R, 0.62, 24, 1, true), STONE, { y: 0.47 });
  add(g, new THREE.CylinderGeometry(R - 0.32, R - 0.32, 0.62, 24, 1, true), STONE_DARK, { y: 0.47 });
  add(g, new THREE.RingGeometry(R - 0.34, R + 0.02, 24, 1).rotateX(-HALF), STONE_LIGHT, { y: 0.79 });
  add(g, new THREE.CircleGeometry(R - 0.3, 24).rotateX(-HALF), WATER, { y: 0.62, shadow: false });
  // the pedestal, fluted, and its bowl
  add(g, cyl(0.85, 1.05, 0.5, 12), STONE_DARK, { y: 0.85 });
  add(g, cyl(0.55, 0.7, 1.8, 12), STONE, { y: 1.95 });
  for (let k = 0; k < 12; k++) add(g, box(0.08, 1.7, 0.08), STONE_LIGHT, { x: Math.cos((k / 12) * Math.PI * 2) * 0.62, y: 1.95, z: Math.sin((k / 12) * Math.PI * 2) * 0.62, shadow: false });
  add(g, cyl(1.5, 0.6, 0.45, 16), STONE, { y: 3.05 });
  add(g, new THREE.CircleGeometry(1.4, 16).rotateX(-HALF), WATER, { y: 3.24, shadow: false });
  // the leaf: tall and tipped back, with a smaller leaf either side of its stalk
  add(g, cyl(0.12, 0.18, 0.9, 8), BRONZE, { y: 3.6 });
  leaf(g, { len: 4.2, wid: 2.4, y: 3.95, rx: -0.18 });
  leaf(g, { len: 1.8, wid: 1.0, y: 3.6, x: -0.35, rz: 0.9, ry: 0.4, color: tone(BRONZE_LEAF, 0.92) });
  leaf(g, { len: 1.8, wid: 1.0, y: 3.6, x: 0.35, rz: -0.9, ry: -0.4, color: tone(BRONZE_LEAF, 0.92) });
  // water falling from the bowl's lip in eight thin streams
  for (let k = 0; k < 8; k++) {
    const a = (k / 8) * Math.PI * 2 + Math.PI / 8;
    add(g, box(0.1, 2.3, 0.05), tone(WATER, 1.2), { x: Math.cos(a) * 1.5, y: 1.95, z: Math.sin(a) * 1.5, ry: -a + HALF, shadow: false });
  }
  g.position.set(x, Y, z);
  P.g.add(g);
  P.solid(x, z, R + 0.45, { y1: Y + 1.75 });
  // the jets: eight arcs from the rim toward the pedestal, a Group that breathes up and down
  const jets = new THREE.Group();
  const arcs = new THREE.Group();
  const arcAt = (t) => [(R - 0.4) * (1 - t * 0.62), 0.75 + Math.sin(t * Math.PI) * 1.4];
  for (let k = 0; k < 8; k++) {
    // each jet drawn in its own turned frame (local +x out to the rim), then folded into the one group
    const turn = new THREE.Matrix4().makeRotationY(-(k / 8) * Math.PI * 2);
    for (let s = 0; s < 5; s++) {
      const [r0, h0] = arcAt(s / 5);
      const [r1, h1] = arcAt((s + 1) / 5);
      const len = Math.hypot(r1 - r0, h1 - h0);
      const seg = mesh(box(len + 0.03, 0.045 - s * 0.005, 0.045 - s * 0.005), 0xd4f1f2, { x: (r0 + r1) / 2, y: (h0 + h1) / 2, rz: Math.atan2(h1 - h0, r1 - r0), shadow: false });
      seg.updateMatrix();
      seg.geometry.applyMatrix4(new THREE.Matrix4().multiplyMatrices(turn, seg.matrix));
      seg.position.set(0, 0, 0);
      seg.rotation.set(0, 0, 0);
      arcs.add(seg);
    }
  }
  jets.add(arcs);
  P.live(jets, { x, y: Y, z });
  P.animate((dt, t) => {
    const k = 1 + Math.sin(t * 1.3) * 0.08;
    arcs.scale.set(1, k, 1);
  });
}

// The ambulance porch: a green copper canopy on white columns over the top of the north steps and the drive
// before the infirmary's door, an ambulance cart drawn up under it, a stretcher and a wheelchair waiting.
function ambulancePorch(P, I) {
  const Y = 3;
  const z0 = I ? I.bounds.maxZ - 0.9 : -20.9; // against the arcade's piers
  const z1 = -14.7;
  const x0 = -14.2;
  const x1 = 10.2;
  const top = Y + 3.75;
  const g = new THREE.Group();
  add(g, box(x1 - x0, 0.22, z1 - z0), COPPER_GREEN, { x: (x0 + x1) / 2, y: top + 0.11, z: (z0 + z1) / 2 });
  add(g, box(x1 - x0 + 0.2, 0.5, 0.18), STONE, { x: (x0 + x1) / 2, y: top - 0.05, z: z1 + 0.05 });
  for (const x of [x0, x1]) add(g, box(0.18, 0.5, z1 - z0), STONE, { x, y: top - 0.05, z: (z0 + z1) / 2 });
  add(g, box(x1 - x0, 0.06, z1 - z0 - 0.3), STONE_LIGHT, { x: (x0 + x1) / 2, y: top - 0.32, z: (z0 + z1) / 2, shadow: false }); // its ceiling
  // the leaf standing as a crest on the canopy's front edge, over the steps (clear of the hall's name board)
  leaf(g, { len: 1.3, wid: 0.75, color: LEAF, x: 0, y: top + 0.2, z: z1 - 0.12, depth: 0.08 });
  // the columns
  for (const x of [x0 + 0.4, -7.2, 7.2, x1 - 0.4]) {
    add(g, cyl(0.42, 0.46, 0.3, 10), STONE_DARK, { x, y: Y + 0.15, z: z1 - 0.45 });
    add(g, cyl(0.24, 0.28, 3.25, 10), STONE, { x, y: Y + 1.9, z: z1 - 0.45 });
    add(g, box(0.62, 0.22, 0.62), STONE_DARK, { x, y: top - 0.35, z: z1 - 0.45 });
    P.solid(x, z1 - 0.45, 0.34, { y0: Y - 0.3, y1: Y + 3.8 });
  }
  // lamps under the canopy
  for (const x of [-4, 4]) {
    add(g, box(0.04, 0.4, 0.04), IRON, { x, y: top - 0.55, z: (z0 + z1) / 2 });
    g.add(glowing(box(0.24, 0.3, 0.24), GLOW_WARM, { x, y: top - 0.88, z: (z0 + z1) / 2 }));
  }
  g.add(halo(GLOW_WARM, 2.2, { x: -4, y: top - 0.9, z: (z0 + z1) / 2, opacity: 0.35 }));
  g.add(halo(GLOW_WARM, 2.2, { x: 4, y: top - 0.9, z: (z0 + z1) / 2, opacity: 0.35 }));
  P.g.add(g);
  // the ambulance cart, drawn up nose out, west of the steps
  const cart = ambulanceCart();
  cart.position.set(-10.5, Y, -17.9);
  P.g.add(cart);
  P.block([-11.4, -9.6, -19.2, -15.6], { y0: Y - 0.3, y1: Y + 2.4 });
  // a stretcher and a wheelchair on the east side, by the door
  const str = stretcher();
  str.position.set(8.4, Y, -18.6);
  P.g.add(str);
  P.block([8.0, 8.8, -19.6, -17.6], { y0: Y - 0.3, y1: Y + 1.2 });
  const wc = wheelchair();
  wc.position.set(5.2, Y, -19.2);
  wc.rotation.y = 0.4;
  P.g.add(wc);
  P.solid(5.2, -19.2, 0.45, { y0: Y - 0.3, y1: Y + 1.1 });
}
function ambulanceCart() {
  const g = new THREE.Group();
  // the body: a white box with a rounded green roof, the leaf on its side, a door at the back
  add(g, box(1.4, 1.2, 2.4), WHITE, { y: 1.25 });
  const roof = mesh(new THREE.CylinderGeometry(0.75, 0.75, 2.5, 10, 1, false, 0, Math.PI), COPPER_GREEN, { y: 1.85, rz: 0, rx: HALF });
  roof.rotation.set(HALF, 0, HALF);
  roof.scale.set(1, 1, 0.45);
  g.add(roof);
  for (const s of [-1, 1]) {
    leaf(g, { len: 0.55, wid: 0.34, color: LEAF, x: s * 0.72, y: 1.05, z: 0, ry: s * HALF, depth: 0.04 });
    add(g, box(0.02, 0.18, 2.1), COPPER_GREEN, { x: s * 0.71, y: 0.72, shadow: false });
  }
  add(g, box(1.2, 0.9, 0.04), tone(WHITE, 0.94), { y: 1.2, z: 1.21 });
  add(g, box(0.06, 0.06, 0.04), BRONZE, { x: 0.4, y: 1.2, z: 1.24 });
  // the frame, the springs, four spoked wheels, the shafts resting on the ground before it
  add(g, box(1.2, 0.12, 2.6), 0x5a4430, { y: 0.62 });
  for (const sx of [-1, 1]) {
    for (const sz of [-0.85, 0.85]) {
      const w = new THREE.Group();
      w.position.set(sx * 0.82, 0.48, sz);
      add(w, new THREE.TorusGeometry(0.44, 0.04, 3, 10), 0x3a2a1c, { ry: HALF });
      add(w, cyl(0.07, 0.07, 0.14, 6), 0x3a2a1c, { rz: HALF });
      for (let k = 0; k < 4; k++) add(w, box(0.03, 0.84, 0.03), 0x6a4a30, { rx: (k / 4) * Math.PI });
      g.add(w);
    }
  }
  for (const s of [-1, 1]) add(g, box(0.07, 0.07, 1.5), 0x6a4a30, { x: s * 0.5, y: 0.38, z: 1.85, rx: 0.3 });
  // the lamp at its corner
  add(g, box(0.16, 0.22, 0.16), IRON, { x: 0.62, y: 1.95, z: -1.1 });
  return g;
}
function stretcher() {
  const g = new THREE.Group();
  add(g, box(0.62, 0.08, 1.95), 0xcfe3e8, { y: 0.82 });
  add(g, box(0.3, 0.08, 0.36), WHITE, { y: 0.9, z: -0.78 });
  add(g, box(0.58, 0.06, 1.0), 0x9fd0b8, { y: 0.87, z: 0.3 });
  for (const s of [-1, 1]) add(g, box(0.03, 0.03, 1.95), CHROME, { x: s * 0.33, y: 0.9 });
  for (const sx of [-1, 1]) for (const sz of [-0.8, 0.8]) {
    add(g, cyl(0.02, 0.02, 0.72, 5), CHROME, { x: sx * 0.26, y: 0.43, z: sz });
    add(g, cyl(0.06, 0.06, 0.04, 8), IRON, { x: sx * 0.26, y: 0.06, z: sz, rz: HALF });
  }
  return g;
}
function wheelchair() {
  const g = new THREE.Group();
  add(g, box(0.48, 0.05, 0.46), 0x2f5a4a, { y: 0.48 });
  add(g, box(0.48, 0.5, 0.04), 0x2f5a4a, { y: 0.78, z: -0.24, rx: -0.1 });
  for (const s of [-1, 1]) {
    add(g, new THREE.TorusGeometry(0.3, 0.025, 4, 14), IRON, { x: s * 0.3, y: 0.32, z: -0.05, ry: HALF });
    add(g, cyl(0.06, 0.06, 0.03, 8), IRON, { x: s * 0.2, y: 0.06, z: 0.3, rz: HALF });
    add(g, box(0.03, 0.3, 0.03), CHROME, { x: s * 0.24, y: 0.65, z: 0.05 });
    add(g, box(0.03, 0.03, 0.42), CHROME, { x: s * 0.26, y: 0.7, z: 0 });
    add(g, box(0.03, 0.03, 0.14), CHROME, { x: s * 0.22, y: 1.02, z: -0.32 });
  }
  add(g, box(0.4, 0.03, 0.14), CHROME, { y: 0.12, z: 0.36 });
  return g;
}

// The infirmary's crown: a white drum and green dome on its main roof, a lantern and a leaf-shaped vane that
// turns with the wind; and over the operating theatre's low roof, the viewing gallery's glass house.
function infirmaryCrown(P, I) {
  if (!I) return;
  const r = I.plan?.roofRect;
  if (!r) return;
  const c = I.frame.pt((r.x0 + r.x1) / 2, (r.z0 + r.z1) / 2);
  const top = I.y + r.y + (I.roofHeight ?? 2);
  const g = new THREE.Group();
  add(g, box(4.4, 1.0, 4.4), STONE_DARK, { y: -0.2 });
  add(g, cyl(1.9, 2.0, 2.4, 8), STONE, { y: 1.4 });
  for (let k = 0; k < 8; k++) {
    const a = (k / 8) * Math.PI * 2 + Math.PI / 8;
    add(g, box(0.5, 1.3, 0.08), 0x3a5a5a, { x: Math.cos(a) * 1.86, y: 1.5, z: Math.sin(a) * 1.86, ry: -a + HALF, shadow: false });
  }
  add(g, cyl(2.15, 2.15, 0.2, 8), STONE_DARK, { y: 2.7 });
  add(g, new THREE.SphereGeometry(2.0, 10, 5, 0, Math.PI * 2, 0, HALF), COPPER_GREEN, { y: 2.8 });
  add(g, cyl(0.42, 0.5, 1.0, 8), STONE, { y: 5.2 });
  g.add(glowing(cyl(0.3, 0.3, 0.55, 8), GLOW_WARM, { y: 5.2 }));
  add(g, new THREE.ConeGeometry(0.62, 0.8, 8), COPPER_GREEN, { y: 6.1 });
  add(g, cyl(0.04, 0.04, 1.4, 5), BRONZE, { y: 7.1 });
  g.position.set(c.x, top - 0.6, c.z);
  P.g.add(g);
  // the vane: a bronze leaf on a spindle, turning slowly
  const vane = new THREE.Group();
  const spin = new THREE.Group();
  leaf(spin, { len: 1.2, wid: 0.6, color: BRONZE_LEAF, x: 0, y: 0, z: 0, rz: -HALF, depth: 0.05 });
  vane.add(spin);
  P.live(vane, { x: c.x, y: top - 0.6 + 7.6, z: c.z });
  P.animate((dt, t) => {
    spin.rotation.y = Math.sin(t * 0.07) * 1.6 + Math.sin(t * 0.31) * 0.15;
  });
  // the viewing gallery over the operating theatre: glass on white posts, a green roof
  const or = I.rooms?.kowalczuk;
  if (or) {
    const a = or.at(0.6, 0.6);
    const b = or.at(or.W - 0.6, or.D - 0.6);
    const x0 = Math.min(a.x, b.x);
    const x1 = Math.max(a.x, b.x);
    const z0 = Math.min(a.z, b.z);
    const z1 = Math.max(a.z, b.z);
    const y0 = or.y + 4.25;
    const gg = new THREE.Group();
    const w = x1 - x0;
    const d = z1 - z0;
    add(gg, box(w + 0.3, 0.3, d + 0.3), STONE_DARK, { y: 0.15 });
    const glass = new THREE.MeshLambertMaterial({ color: 0xa9dcd6, transparent: true, opacity: 0.5, depthWrite: false });
    glass.userData.own = true;
    for (const [px, pz, pw, pd] of [[0, d / 2, w, 0.05], [0, -d / 2, w, 0.05], [w / 2, 0, 0.05, d], [-w / 2, 0, 0.05, d]]) {
      const pane = new THREE.Mesh(box(pw, 2.0, pd), glass);
      pane.position.set(px, 1.3, pz);
      gg.add(pane);
    }
    for (let k = 0; k <= 6; k++) for (const s of [-1, 1]) add(gg, box(0.12, 2.1, 0.12), STONE, { x: -w / 2 + (k * w) / 6, y: 1.35, z: (s * d) / 2 });
    for (const s of [-1, 1]) add(gg, box(0.12, 2.1, 0.12), STONE, { x: (s * w) / 2, y: 1.35, z: 0 });
    add(gg, box(w + 0.5, 0.2, d + 0.5), STONE_DARK, { y: 2.4 });
    const h = 1.3;
    gg.add(mesh(new THREE.ConeGeometry(Math.hypot(w, d) / 2 + 0.3, h, 4, 1).rotateY(Math.PI / 4).scale(w / Math.hypot(w, d) * 1.414, 1, d / Math.hypot(w, d) * 1.414), COPPER_GREEN, { y: 2.5 + h / 2 }));
    gg.position.set((x0 + x1) / 2, y0, (z0 + z1) / 2);
    P.g.add(gg);
  }
}

// Nightingale's lamp: a slender pedestal of white stone and on it a bronze oil lamp, lit
function lampOfNightingale(P, x, z) {
  const Y = P.groundAt(x, z);
  const g = new THREE.Group();
  add(g, box(1.3, 0.25, 1.3), STONE_DARK, { y: 0.12 });
  add(g, box(0.8, 1.4, 0.8), STONE, { y: 0.95 });
  add(g, box(1.0, 0.16, 1.0), STONE_DARK, { y: 1.72 });
  add(g, cyl(0.24, 0.3, 0.12, 10), BRONZE, { y: 1.86 });
  add(g, cyl(0.2, 0.2, 0.65, 10), tone(BRONZE, 1.15), { y: 2.24 });
  g.add(glowing(cyl(0.16, 0.16, 0.5, 10), GLOW_WARM, { y: 2.24 }));
  add(g, new THREE.ConeGeometry(0.26, 0.3, 10), BRONZE, { y: 2.7 });
  add(g, new THREE.TorusGeometry(0.12, 0.02, 4, 10), BRONZE, { y: 2.95 });
  g.add(halo(GLOW_WARM, 2.0, { y: 2.3, opacity: 0.5 }));
  g.position.set(x, Y, z);
  P.g.add(g);
  P.solid(x, z, 0.75, { y1: Y + 2.0 });
}

// A labyrinth laid in pale stone on the lawn: seven rings, each broken where the path turns in
function labyrinth(P, x, z, Y) {
  const g = new THREE.Group();
  for (let k = 1; k <= 7; k++) {
    const r = k * 0.95;
    const gap = 0.55 / r + 0.18;
    const at = (k % 2 ? 0 : Math.PI) + HALF;
    const arc = Math.PI * 2 - gap;
    g.add(mesh(new THREE.RingGeometry(r - 0.16, r + 0.16, 28, 1, at + gap / 2, arc).rotateX(-HALF), STONE_LIGHT, { y: 0.02, shadow: false }));
  }
  add(g, cyl(0.6, 0.6, 0.06, 12), STONE_DARK, { y: 0.03 });
  leaf(g, { len: 0.8, wid: 0.5, color: LEAF, y: 0.06, rx: -HALF, depth: 0.04 });
  g.position.set(x, Y, z);
  P.g.add(g);
}

// A pergola of white posts and green beams over a bench, a climbing vine at each post
function pergola(P, x, z, Y) {
  const g = new THREE.Group();
  const w = 4.2;
  const d = 2.4;
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) add(g, box(0.18, 2.6, 0.18), STONE, { x: (sx * w) / 2, y: 1.3, z: (sz * d) / 2 });
  for (const sz of [-1, 1]) add(g, box(w + 0.6, 0.16, 0.14), COPPER_GREEN_DARK, { y: 2.65, z: (sz * d) / 2 });
  for (let k = 0; k < 8; k++) add(g, box(0.1, 0.1, d + 0.5), COPPER_GREEN, { x: -w / 2 + (k * w) / 7, y: 2.78 });
  g.position.set(x, Y, z);
  P.g.add(g);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) P.solid(x + (sx * w) / 2, z + (sz * d) / 2, 0.16, { y0: Y - 0.3, y1: Y + 2.7 });
  for (const sx of [-1, 1]) P.put(PR.vinePot({ h: 2.4, bloom: BLOOMS.valerian }), { x: x + sx * (w / 2 - 0.4), z: z - d / 2 + 0.2 });
  P.put(PR.bench({ len: 1.8, back: true, color: P.palette.wood }), { x, z: z + 0.3, ry: 0 });
}

// The caduceus over the anatomy hall's door: a bronze staff, two snakes winding up it, a pair of wings at its top
function caduceus(P, A) {
  if (!A) return;
  // it stands as a crest on the front edge of the roof, over the door, a little bigger than life
  const r = A.plan.roofRect;
  const at = A.frame.pt(0, r.z1 - 0.15);
  const S = 1.5;
  const g = new THREE.Group();
  add(g, box(0.5, 0.3, 0.4), STONE_DARK, { y: 0.15 / S });
  add(g, cyl(0.05, 0.05, 2.0, 6), BRONZE, { y: 1.1 });
  add(g, ball(0.1, 8, 6), tone(BRONZE, 1.2), { y: 2.15 });
  // the two snakes, each a chain of short rods winding up the staff the other way round
  for (const s of [-1, 1]) {
    let last = null;
    for (let k = 0; k <= 14; k++) {
      const t = k / 14;
      const a = t * Math.PI * 4 + (s > 0 ? 0 : Math.PI);
      const p = new THREE.Vector3(Math.cos(a) * 0.17, 0.25 + t * 1.6, Math.sin(a) * 0.09);
      if (last) rod(g, last, p, 0.05 - t * 0.015, BRONZE_LEAF);
      last = p;
    }
    add(g, ball(0.07, 5, 3), BRONZE_LEAF, { x: last.x, y: last.y + 0.03, z: last.z + 0.04 }); // the head
    g.add(mesh(leafGeo(0.8, 0.38, 0.03), tone(BRONZE, 1.1), { x: s * 0.06, y: 1.95, rz: -s * 1.15 }));
  }
  g.scale.setScalar(S);
  g.position.set(at.x, A.y + r.y, at.z);
  g.rotation.y = A.frame.facing(0);
  P.g.add(g);
}
// a thin rod from a to b (Vector3s in g's frame)
function rod(g, a, b, r, color) {
  const d = new THREE.Vector3().subVectors(b, a);
  const m = mesh(new THREE.CylinderGeometry(r, r, d.length() + r, 5, 1, true), color, { shadow: false });
  m.position.copy(a).addScaledVector(d, 0.5);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
  g.add(m);
}

// The garden of thanks behind the anatomy hall: a low stone carved with a leaf, cypresses, a hedge, a bench
function gardenOfThanks(P, x, z) {
  const Y = P.groundAt(x, z);
  const g = new THREE.Group();
  add(g, box(2.4, 0.2, 1.0), STONE_DARK, { y: 0.1 });
  add(g, box(2.0, 0.85, 0.5), STONE, { y: 0.62 });
  leaf(g, { len: 0.6, wid: 0.36, color: LEAF, y: 0.4, z: 0.27, depth: 0.03 });
  for (let k = 0; k < 4; k++) add(g, box(0.9 - (k % 2) * 0.2, 0.03, 0.01), 0x7a7468, { x: 0.45, y: 0.88 - k * 0.1, z: 0.256, shadow: false });
  g.position.set(x, Y, z);
  P.g.add(g);
  P.block([x - 1.2, x + 1.2, z - 0.5, z + 0.5], { y0: Y - 0.3, y1: Y + 1.7 });
  for (const sx of [-1, 1]) P.put(PR.flowerBed({ w: 2.0, d: 0.8, n: 14, blooms: [0xf6f2e0, 0xf0c8d8] }), { x: x + sx * 2.6, z: z + 0.1 });
  for (const sx of [-1, 1]) P.put(PR.tree({ kind: 'cypress', rng: P.rng, h: 6.5 }), { x: x + sx * 5, z: z - 1.5, solid: false });
  P.put(PR.hedge({ len: 10, h: 1.1, clipped: true }), { x, z: z - 3.2 });
  P.put(PR.bench({ len: 1.8, stone: true, color: STONE_DARK }), { x: x - 6.5, z: z + 3.2, ry: HALF });
  P.put(PR.bench({ len: 1.8, stone: true, color: STONE_DARK }), { x: x + 6.5, z: z + 3.2, ry: -HALF });
}

// The physic garden: sixteen raised beds in four quarters about a cross of paths, each bed one herb with its
// label on a stake; the foxglove's tall spikes; the sundial where the paths cross.
function physicGarden(P) {
  const Y = 1.5;
  const herbs = [
    ['lavender', 0x7a9a78], ['chamomile', 0x6a9a4a], ['calendula', 0x5a8a3a], ['poppy', 0x6a8a5a],
    ['foxglove', 0x4f7a3c], ['echinacea', 0x5a8a4a], ['feverfew', 0x6a9a5a], ['wort', 0x5a8a3a],
    ['valerian', 0x4f7a3c], ['borage', 0x5a7a5a], ['lavender', 0x7a9a78], ['calendula', 0x5a8a3a],
    ['chamomile', 0x6a9a4a], ['echinacea', 0x5a8a4a], ['poppy', 0x6a8a5a], ['wort', 0x5a8a3a],
  ];
  const beds = [];
  for (const cx of [-80.5, -75.5, -60.5, -55.5]) for (const cz of [3, 8, 20, 25]) beds.push([cx, cz]);
  const g = new THREE.Group();
  beds.forEach(([cx, cz], i) => {
    const [kind, leafColor] = herbs[i % herbs.length];
    const w = 4.0;
    const d = 1.8;
    // the raised bed: a kerb of white stone round dark earth
    add(g, box(w, 0.42, d), STONE_DARK, { x: cx, y: 0.21, z: cz });
    add(g, box(w - 0.2, 0.04, d - 0.2), 0x4a3626, { x: cx, y: 0.43, z: cz, shadow: false });
    // its label on a stake at its corner
    add(g, box(0.03, 0.5, 0.03), 0x8a6a44, { x: cx - w / 2 + 0.3, y: 0.6, z: cz + d / 2 + 0.05 });
    add(g, box(0.28, 0.16, 0.02), 0xf8f6ee, { x: cx - w / 2 + 0.3, y: 0.85, z: cz + d / 2 + 0.07, rx: -0.3 });
    add(g, box(0.18, 0.02, 0.005), 0x3a3a3a, { x: cx - w / 2 + 0.3, y: 0.86, z: cz + d / 2 + 0.085, rx: -0.3, shadow: false });
    P.block([cx - w / 2, cx + w / 2, cz - d / 2, cz + d / 2], { y0: Y - 0.3, y1: Y + 1.7 });
    if (kind === 'foxglove') {
      // the foxglove's spikes of hanging bells
      for (let k = 0; k < 9; k++) {
        const fx = cx - 1.5 + (k % 5) * 0.75 + (Math.floor(k / 5) ? 0.35 : 0);
        const fz = cz - 0.4 + Math.floor(k / 5) * 0.8;
        const hgt = 0.9 + ((k * 37) % 10) * 0.05;
        add(g, cyl(0.015, 0.02, hgt, 4), 0x4f7a3c, { x: fx, y: 0.45 + hgt / 2, z: fz });
        add(g, new THREE.ConeGeometry(0.14, 0.25, 5), 0x4f7a3c, { x: fx, y: 0.55, z: fz });
        for (let b = 0; b < 6; b++) add(g, new THREE.ConeGeometry(0.05, 0.1, 5), b % 2 ? BLOOMS.foxglove : tone(BLOOMS.foxglove, 1.12), { x: fx + (b % 2 ? 0.05 : -0.05), y: 0.45 + hgt * (0.45 + b * 0.09), z: fz, rx: Math.PI, shadow: false });
      }
    } else {
      P.put(PR.flowerBed({ w: w - 0.3, d: d - 0.3, n: 10, edge: false, leaf: leafColor, blooms: [BLOOMS[kind], tone(BLOOMS[kind], 1.1)] }), { x: cx, z: cz, y: Y + 0.42 });
    }
  });
  g.position.set(0, Y, 0);
  P.g.add(g);
  // the sundial where the paths cross; box hedges along the cross
  P.put(PR.sundial({ h: 1.0 }), { x: -68, z: 14 });
  for (const [x, z, ry] of [[-79, 10.4, 0], [-79, 17.6, 0], [-57, 10.4, 0], [-57, 17.6, 0]]) P.put(PR.hedge({ len: 8, h: 0.7, w: 0.5, clipped: true }), { x, z, ry });
}

// The willow by its pond: a round pool edged in stone, lily pads, a white willow bowing over it
function willowPond(P, x, z) {
  const Y = P.groundAt(x, z);
  const g = new THREE.Group();
  const R = 3.2;
  add(g, new THREE.RingGeometry(R - 0.1, R + 0.4, 18, 1).rotateX(-HALF), STONE_DARK, { y: 0.12 });
  add(g, new THREE.CylinderGeometry(R + 0.4, R + 0.4, 0.12, 18, 1, true), STONE_DARK, { y: 0.06 });
  add(g, new THREE.CircleGeometry(R, 18).rotateX(-HALF), WATER, { y: 0.06, shadow: false });
  for (let k = 0; k < 7; k++) {
    const a = k * 2.1;
    const d = 0.6 + (k % 3) * 0.8;
    add(g, new THREE.CircleGeometry(0.28, 7, 0.4, Math.PI * 1.8).rotateX(-HALF), 0x4f8a3c, { x: Math.cos(a) * d, y: 0.075, z: Math.sin(a) * d, shadow: false });
    if (k % 3 === 0) add(g, ball(0.07, 5, 3), 0xf8e8f0, { x: Math.cos(a) * d, y: 0.11, z: Math.sin(a) * d, shadow: false });
  }
  g.position.set(x, Y, z);
  P.g.add(g);
  P.solid(x, z, R + 0.4, { y1: Y + 1.75 });
  P.put(PR.tree({ kind: 'willow', rng: P.rng, h: 8 }), { x: x - 4.2, z: z - 3.2 });
}

// The drying rack under the apothecary's awning: bunches of herbs hung head-down from three rails
function dryingRack(P, x, z) {
  const Y = P.groundAt(x, z);
  const g = new THREE.Group();
  for (const s of [-1, 1]) add(g, box(0.08, 1.9, 0.08), 0x8a6a44, { z: s * 1.3, y: 0.95 });
  for (const y of [1.3, 1.75]) {
    add(g, box(0.05, 0.05, 2.7), 0x6a5038, { y });
    for (let k = 0; k < 9; k++) {
      const c = [0x7a9a5a, 0x9a8ab0, 0x8aa070, 0xc8b060][(k + Math.round(y * 10)) % 4];
      add(g, new THREE.ConeGeometry(0.08, 0.3, 4), c, { y: y - 0.2, z: -1.15 + k * 0.29, rx: Math.PI });
    }
  }
  add(g, box(0.5, 0.75, 2.6), 0x8a6a44, { y: 0.375, x: 0.0 });
  for (let k = 0; k < 4; k++) add(g, PR.glassJar ? box(0.1, 0.16, 0.1) : box(0.1, 0.16, 0.1), [0x4fa391, 0xc84a3a, 0xe0c040, 0x3a6ab0][k], { y: 0.83, z: -0.9 + k * 0.6 });
  g.position.set(x, Y, z);
  P.g.add(g);
  P.block([x - 0.3, x + 0.3, z - 1.4, z + 1.4], { y0: Y - 0.3, y1: Y + 2.0 });
}

// The Commonweal's clock tower: a white square tower, a belfry, clock faces west and south whose hands keep
// the real hour (P.live: the hands are Groups of their own), a green pyramid roof and a leaf finial.
function clockTower(P, x, z, Y, clock) {
  const S = 4.4;
  const H = 15;
  const g = new THREE.Group();
  add(g, box(S + 0.6, 0.6, S + 0.6), STONE_DARK, { y: 0.3 });
  add(g, box(S, H, S), STONE, { y: H / 2 });
  for (const h of [4.5, 9.5]) add(g, box(S + 0.24, 0.25, S + 0.24), STONE_DARK, { y: h });
  // a door at its foot, toward the court
  add(g, box(0.08, 2.4, 1.3), pal(P).woodDark, { x: -S / 2 - 0.02, y: 1.2 });
  // the belfry: an arched opening each side, the bell within
  for (let k = 0; k < 4; k++) {
    const a = (k / 4) * Math.PI * 2;
    add(g, box(1.3, 2.0, 0.1), 0x2a3a34, { x: Math.sin(a) * (S / 2 + 0.01), y: H - 1.6, z: Math.cos(a) * (S / 2 + 0.01), ry: a });
  }
  add(g, new THREE.CylinderGeometry(0.4, 0.75, 1.1, 10), BRONZE, { y: H - 1.7 });
  add(g, box(S + 0.5, 0.35, S + 0.5), STONE_DARK, { y: H + 0.15 });
  add(g, new THREE.ConeGeometry(S * 0.78, 4.2, 4).rotateY(Math.PI / 4), COPPER_GREEN, { y: H + 2.4 });
  leaf(g, { len: 1.3, wid: 0.7, color: BRONZE_LEAF, y: H + 4.4, depth: 0.08 });
  // the faces: a white disc ringed in bronze, its twelve marks
  const faces = [[-1, 0], [0, 1]]; // west, south
  const FY = 11.6;
  for (const [fx, fz] of faces) {
    const a = Math.atan2(fx, fz);
    const f = new THREE.Group();
    f.position.set(fx * (S / 2 + 0.02), FY, fz * (S / 2 + 0.02));
    f.rotation.y = a;
    add(f, cyl(1.35, 1.35, 0.1, 18), BRONZE, { rx: HALF });
    add(f, cyl(1.22, 1.22, 0.12, 18), STONE_LIGHT, { rx: HALF });
    for (let k = 0; k < 12; k++) add(f, box(0.06, k % 3 ? 0.14 : 0.26, 0.02), 0x2a2a2a, { x: Math.sin((k / 12) * Math.PI * 2) * 1.0, y: Math.cos((k / 12) * Math.PI * 2) * 1.0, z: 0.07, rz: -(k / 12) * Math.PI * 2, shadow: false });
    g.add(f);
  }
  g.position.set(x, Y, z);
  P.g.add(g);
  P.block([x - S / 2 - 0.3, x + S / 2 + 0.3, z - S / 2 - 0.3, z + S / 2 + 0.3], { y0: Y - 0.3, y1: Y + H + 4, sight: true });
  // the hands
  const live = new THREE.Group();
  const hands = [];
  for (const [fx, fz] of faces) {
    const a = Math.atan2(fx, fz);
    const f = new THREE.Group();
    f.position.set(fx * (S / 2 + 0.12), FY, fz * (S / 2 + 0.12));
    f.rotation.y = a;
    const hour = new THREE.Group();
    add(hour, box(0.11, 0.62, 0.03), 0x1e1e1e, { y: 0.26 });
    const minute = new THREE.Group();
    add(minute, box(0.07, 0.95, 0.03), 0x1e1e1e, { y: 0.42, z: 0.03 });
    f.add(hour, minute);
    live.add(f);
    hands.push([hour, minute]);
  }
  P.live(live, { x, y: Y, z });
  let next = 0;
  P.animate((dt, t) => {
    if (t < next) return;
    next = t + 1;
    const now = clock();
    const m = now.getMinutes() + now.getSeconds() / 60;
    const h = (now.getHours() % 12) + m / 60;
    for (const [hour, minute] of hands) {
      hour.rotation.z = -(h / 12) * Math.PI * 2;
      minute.rotation.z = -(m / 60) * Math.PI * 2;
    }
  });
}
const pal = (P) => P.palette;

// The pump square: cobbles, the old iron pump with its handle taken off, a stone trough, the water cart
function pumpSquare(P) {
  const x = 68;
  const z = 18;
  const Y = P.groundAt(x, z);
  const g = new THREE.Group();
  add(g, box(1.6, 0.25, 1.6), STONE_DARK, { y: 0.12 });
  add(g, box(0.5, 1.9, 0.5), 0x2f3a36, { y: 1.2 });
  add(g, box(0.6, 0.12, 0.6), 0x2f3a36, { y: 2.2 });
  add(g, new THREE.ConeGeometry(0.4, 0.5, 4).rotateY(Math.PI / 4), 0x2f3a36, { y: 2.5 });
  add(g, ball(0.1, 6, 4), 0x2f3a36, { y: 2.8 });
  add(g, cyl(0.06, 0.06, 0.45, 6), 0x2f3a36, { y: 1.3, z: 0.42, rx: HALF + 0.4 }); // the spout
  add(g, cyl(0.07, 0.07, 0.2, 6), 0x2f3a36, { y: 1.7, x: 0.3, rz: HALF }); // the stub where the handle was
  add(g, box(0.02, 0.02, 0.02), 0x8a6a44, { y: 1.7, x: 0.42 });
  add(g, box(1.4, 0.45, 0.6), STONE_DARK, { y: 0.3, z: 0.95 }); // the trough
  add(g, box(1.2, 0.03, 0.4), WATER, { y: 0.5, z: 0.95, shadow: false });
  g.position.set(x, Y, z);
  P.g.add(g);
  P.block([x - 0.8, x + 0.8, z - 0.8, z + 1.3], { y0: Y - 0.3, y1: Y + 1.75 });
  // the handle itself, taken off and laid against the trough
  const hdl = new THREE.Group();
  add(hdl, box(0.08, 0.08, 1.5), 0x2f3a36, {});
  add(hdl, ball(0.08, 5, 3), 0x2f3a36, { z: 0.75 });
  hdl.position.set(x + 1.2, Y + 0.25, z + 1.0);
  hdl.rotation.set(0.15, 0.3, 0);
  P.g.add(hdl);
  // the water cart, its barrel and its shafts down
  P.put(PR.cart({ load: 'barrels', w: 1.6, d: 1.0 }), { x: 76, z: 22, ry: -0.5 });
  for (const [tx, tz] of [[59.5, 25], [83, 27]]) P.put(PR.tree({ kind: 'maple', rng: P.rng, h: 6.5 }), { x: tx, z: tz });
  for (const [bx, bz, ry] of [[62.5, 12, 0], [74, 12, 0]]) P.put(PR.bench({ len: 1.8, back: true, color: P.palette.wood }), { x: bx, z: bz, ry });
  P.put(PR.tree({ kind: 'oak', rng: P.rng, h: 7 }), { x: 80, z: 26.5 });
}

// The practice steps: three steps up to a landing and three down, handrails both sides; a curb and a ramp
function practiceSteps(P, x, z, Y) {
  const g = new THREE.Group();
  const rise = 0.16;
  for (let k = 0; k < 3; k++) {
    add(g, box(0.36, rise * (k + 1), 1.2), 0xd8cca8, { x: -1.6 + k * 0.36, y: (rise * (k + 1)) / 2 });
    add(g, box(0.36, rise * (k + 1), 1.2), 0xd8cca8, { x: 1.6 - k * 0.36, y: (rise * (k + 1)) / 2 });
  }
  add(g, box(1.8, rise * 3, 1.2), 0xe0d4b0, { y: (rise * 3) / 2 });
  for (const s of [-1, 1]) {
    add(g, box(3.6, 0.05, 0.05), CHROME, { y: 1.35, z: s * 0.68 });
    for (const px of [-1.75, -0.9, 0, 0.9, 1.75]) add(g, cyl(0.025, 0.025, 1.35, 5), CHROME, { x: px, y: 0.68, z: s * 0.68 });
  }
  g.position.set(x, Y, z);
  P.g.add(g);
  P.block([x - 1.85, x + 1.85, z - 0.75, z + 0.75], { y0: Y - 0.3, y1: Y + 1.7 });
}
