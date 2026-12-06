import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { mesh, hull, tone, soup, tintFaces, setSway } from '../meshUtils.js';
import * as CAT from '../../school/catalogue.js';
import { hallLines } from '../campus/signs.js';
import { createPeak, hallsOf } from './kit.js';
import * as PR from './props.js';
import { mootCourt, chambers, readingRoom, deedRoom, justiceFigure, add, GILT, BRONZE, NAVY, PURPLE, SILVER, IRON } from './law-parts.js';

// GAVELROCK — the Law Campus. A rock of gray granite with a temple of justice on its top: the whole peak is one
// long climb from the blimp to the court, the way a real courthouse makes you climb its steps, and everything
// along the way is the law standing in the open.
//
// THE DESIGN
//   Pads (x east, z south, y up):
//     the dock pad            y −2.5   [−16, 16] × [44, 58]        the blimp's stage juts south from (0, 58)
//     the plaza               y 0      [−24, 24] × [2, 36]         marble checkers; Lady Justice in the middle
//     the mall                y 0      [−12, 12] × [−16, 2]        the reflecting basin; the Wall of Rights
//     the west lawn           y 1.5    [−50, −12] × [−16, 30]      the rose garden, the debating ring, the bridge west
//     the east walk           y 1.5    [12, 46] × [−16, 30]        the parterre and its fountain, the cypress allée,
//                                                                  the bridge east
//     the acropolis           y 5      [−50, 46] × [−46, −16]      the two halls, the Moot Oak, the stele
//     the north lawn          y 5      [−50, 46] × [−66, −46]      oaks, benches, the north look-out
//   Stairs: the dock steps (z 36–44), the GRAND STAIR up the mall's head (x ±9, z −26…−16, 5 high — the "broad
//   steps" of the courthouse, met straight on), the west and east steps down off the acropolis' lips (x −46…−38
//   and 26…34), and a flight each side of the plaza up to the lawns (z 13–21).
//
//   One axis runs north from the dock: up the dock steps, across the plaza past Justice on her plinth, along the
//   mall between its hedges and the basin, up the grand stair, through the six columns and into the courthouse.
//   From the dock you see it all in a line: the statue, the water, the stair, the columns, the gilt Justice on the
//   roof's peak and the bell tower behind her.
//
//   Halls:
//     the Gavelrock Courthouse   (0, −31) facing south, at the head of the grand stair: gray granite, a portico of
//                                six columns under a pediment with the seal in it, bronze doors, a gilt Justice on
//                                the apex and a small bell tower over the courtroom (rung on the hour). The Moot
//                                Court downstairs, the Judge's Chambers up the stair at its east end.
//     the Chancery               (−28, −30) facing south, beside it to the west: warm brick, an arcade of arches
//                                along the front, a green-shaded lamp and a pile of books in every window, ivy up
//                                its east end to the eaves. The Reading Room downstairs, the Deed Room upstairs.
//   Signature pieces: Lady Justice (marble, blindfolded, her gilt scales rocking slowly); the reflecting basin;
//   the Wall of Rights (ten bronze tablets, the Bill of Rights, five on each wall of the mall); the Moot Oak (an
//   old oak with twelve stone seats in a ring — a jury's number — where disputes were settled in the open before
//   there were courthouses); the black stele of Hammurabi before the Chancery; the debating ring on the west lawn.
//   Bridges: west to Manytongues and east to Goldmark, both at z 10 off the lawns. The counselor waits on the
//   dock pad. Sight lines: from the dock up the axis to the court; from the north lawn over the halls' backs to
//   the fells; from each lawn's edge out to the neighbour peak.

const HALF = Math.PI / 2;
const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
const cyl = (rt, rb, h, seg = 8) => new THREE.CylinderGeometry(rt, rb, h, seg);
const ball = (r, w = 8, h = 6) => new THREE.SphereGeometry(r, w, h);

// the rock and the metals
const GRANITE = 0xa9abb0;
const GRANITE_LIGHT = 0xd6d5d0;
const GRANITE_DARK = 0x7e8086;
const MARBLE = 0xeeece6;
const LEAD = 0x6b6e74;
const BRICK = 0xa65a40;
const BASALT = 0x2a2a2e;
const WATER = 0x6f97a8;
const IVY = [0x3d6b34, 0x4a7a3a, 0x2f5a2c, 0x56853f];

const cap = (s) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : s);
const hallName = (id) => cap(CAT.HALLS?.[id]?.name ?? id);
const peakName = (id) => CAT.CAMPUSES?.[id]?.name ?? id;
const linesOf = (id) => {
  try {
    return hallLines(id);
  } catch {
    return [];
  }
};

export function buildPeak({ clock = () => new Date() } = {}) {
  const P = createPeak({ id: 'law', clock, bridge: 'marble' });
  const pal = P.palette;
  const rng = P.rng;

  // ==================================================================================
  // THE LAND
  // ==================================================================================
  P.pad('plaza', [-24, 24, 2, 36], 0, { ground: 'checker', rail: 'balustrade', face: 'rock' });
  P.pad('mall', [-12, 12, -16, 2], 0, { ground: 'paving', rail: 'balustrade', face: 'wall' });
  // the acropolis: the court and the halls; its lips run down to the mall and the lawns either side of the stairs
  P.pad('court', [-50, 46, -46, -26], 5, { ground: 'paving', rail: 'parapet', face: 'wall' });
  P.pad('north', [-50, 46, -66, -46], 5, { ground: 'lawn', rail: 'parapet', face: 'rock' });
  P.pad('lip-w', [-50, -46, -26, -16], 5, { ground: 'paving', rail: 'parapet', face: 'wall' });
  P.pad('lip-cw', [-38, -9, -26, -16], 5, { ground: 'paving', rail: 'parapet', face: 'wall' });
  P.pad('lip-ce', [9, 26, -26, -16], 5, { ground: 'paving', rail: 'parapet', face: 'wall' });
  P.pad('lip-e', [34, 46, -26, -16], 5, { ground: 'paving', rail: 'parapet', face: 'wall' });
  P.stair('grand', [-9, 9, -26, -16], 'z', 5, 0);
  P.stair('west-steps', [-46, -38, -26, -16], 'z', 5, 1.5);
  P.stair('east-steps', [26, 34, -26, -16], 'z', 5, 1.5);
  // the west lawn and the rose garden; a flight down to the plaza
  P.pad('west', [-50, -28, -16, 30], 1.5, { ground: 'lawn', rail: 'hedge', face: 'rock' });
  P.pad('roses', [-28, -12, -16, 2], 1.5, { ground: 'gravel', rail: 'hedge', face: 'wall' });
  P.pad('west-lip-n', [-28, -24, 2, 13], 1.5, { ground: 'lawn', rail: 'hedge', face: 'wall' });
  P.pad('west-lip-s', [-28, -24, 21, 30], 1.5, { ground: 'lawn', rail: 'hedge', face: 'wall' });
  P.stair('west-lawn-steps', [-28, -24, 13, 21], 'x', 1.5, 0);
  // the east walk and the parterre; a flight up from the plaza
  P.pad('east', [28, 46, -16, 30], 1.5, { ground: 'lawn', rail: 'hedge', face: 'rock' });
  P.pad('parterre', [12, 28, -16, 2], 1.5, { ground: 'gravel', rail: 'hedge', face: 'wall' });
  P.pad('east-lip-n', [24, 28, 2, 13], 1.5, { ground: 'lawn', rail: 'hedge', face: 'wall' });
  P.pad('east-lip-s', [24, 28, 21, 30], 1.5, { ground: 'lawn', rail: 'hedge', face: 'wall' });
  P.stair('east-lawn-steps', [24, 28, 13, 21], 'x', 0, 1.5);
  // the dock pad below the plaza
  P.pad('dock-pad', [-16, 16, 44, 58], -2.5, { ground: 'paving', rail: 'balustrade', face: 'rock' });
  P.pad('dock-lip-w', [-16, -5, 36, 44], -2.5, { ground: 'paving', rail: 'balustrade', face: 'rock' });
  P.pad('dock-lip-e', [5, 16, 36, 44], -2.5, { ground: 'paving', rail: 'balustrade', face: 'rock' });
  P.stair('dock-steps', [-5, 5, 36, 44], 'z', 0, -2.5);

  // ==================================================================================
  // THE HALLS
  // ==================================================================================
  const granite = { wall: GRANITE, wallLight: GRANITE_LIGHT, wallDark: GRANITE_DARK, deep: 0x5e6066, wood: 0x5a3c26, woodDark: 0x3a2618 };
  const brick = { wall: BRICK, wallLight: 0xd8cfbd, wallDark: 0x7e4030, deep: 0x4e2a20, roof: 0x4e4a5e, roofDark: 0x3a3646, wood: 0x5a3c26, woodDark: 0x3a2618 };
  const STYLE = {
    courthouse: { shell: true, arcade: 'none', windows: 'arch', stair: 'right', large: true, people: false, sign: false, palette: granite },
    chancery: { roof: 'gable', arcade: 'arch', windows: 'arch', stair: 'left', large: true, people: false, palette: brick },
  };
  const PLACING = {
    courthouse: { x: 0, z: -31, face: 's' },
    chancery: { x: -28, z: -30, face: 's' },
  };
  const ROOMS = { zamudio: mootCourt, benally: chambers, szeto: readingRoom, vanterpool: deedRoom };
  const H = {};
  for (const id of hallsOf('law')) {
    if (!PLACING[id]) throw new Error(`Gavelrock: the catalogue gives it a hall "${id}" that law.js has no plot for`);
    H[id] = P.hall(id, PLACING[id], STYLE[id] ?? {});
    for (const R of Object.values(H[id].rooms)) (ROOMS[R.id] ?? plainLawRoom)(R, rng);
  }

  if (H.courthouse) courthouseFront(P, H.courthouse, clock);
  if (H.chancery) chanceryDress(P, H.chancery, rng);

  // ==================================================================================
  // THE PLAZA: Lady Justice, flowers, benches, lamps
  // ==================================================================================
  ladyJustice(P, 0, 20);
  P.exhibit({ x: 0, z: 23.4, label: 'Lady Justice', title: 'Lady Justice', text: 'She comes from Justitia, the Roman goddess of justice — the word itself comes from her name. Her blindfold means the law should not care who you are, her scales weigh each side’s evidence, and her sword means a ruling can be enforced. Watch the scales: they never quite settle.' });
  for (const [x, z] of [[-5.5, 15], [5.5, 15], [-5.5, 25], [5.5, 25]]) P.put(PR.flowerBed({ w: 2.6, d: 1.2, blooms: [0xf4f1ea, 0x8a5ab8, 0xc9c9d2] }), { x, z, ry: x < 0 ? HALF : -HALF });
  for (const [x, ry] of [[-8.2, HALF], [8.2, -HALF]]) P.put(PR.bench({ len: 2.0, back: true, stone: true, color: GRANITE_LIGHT }), { x, z: 20, ry });
  for (const [x, z] of [[-20, 6], [20, 6], [-20, 32], [20, 32], [-8, 33], [8, 33], [-13, 4], [13, 4]]) P.put(PR.lampPost({ h: 3.4, color: IRON }), { x, z });
  for (const [x, z] of [[-18, 26], [18, 26], [-18, 10], [18, 10]]) {
    P.put(PR.planter({ w: 1.6, d: 1.6, h: 0.5, plant: 'shrub', color: GRANITE_DARK }), { x, z });
    P.put(PR.tree({ kind: 'cypress', rng, h: 6.5 }), { x, z, y: 0.5, solid: false });
  }
  P.person({ id: 'law:visitor', role: 'visitor', x: 2.6, z: 24.6, facing: Math.atan2(-2.6, -4.6), woman: true, name: 'Hester', title: 'a visitor', lines: ['My grandson studies here. He says the blindfold is the whole point: the law isn’t supposed to see who’s rich.', 'I sat on a jury once. Twelve strangers, and we had to agree. It was the hardest week of my life, and I’m glad I did it.'] });
  P.person({ id: 'law:plaza-student', role: 'student', x: -12.5, z: 22, facing: 2.2 });
  P.person({ id: 'law:plaza-student2', role: 'student', x: -11.4, z: 22.8, facing: -1.0, woman: true });

  // ==================================================================================
  // THE MALL: the reflecting basin, its hedges, the Wall of Rights
  // ==================================================================================
  reflectingBasin(P, [-4.5, 4.5, -13.5, -2.5]);
  for (const x of [-6.3, 6.3]) for (const z of [-11, -5]) P.put(PR.hedge({ len: 4.6, h: 0.9, w: 0.7, color: 0x3a6232 }), { x, z, ry: HALF });
  for (const [x, z] of [[-7.6, -14.4], [7.6, -14.4], [-7.6, -0.6], [7.6, -0.6]]) P.put(PR.lampPost({ h: 3.4, color: IRON }), { x, z });
  wallOfRights(P, -12, 1);
  wallOfRights(P, 12, -1);
  P.exhibit({ x: -10.4, z: -8, label: 'the Wall of Rights', title: 'The Wall of Rights: I to V', text: 'The Bill of Rights is the first ten amendments to the United States Constitution. The first five protect speech, religion, the press and the right to gather and petition; the right to keep arms; your home from soldiers; you from unreasonable searches; and your right to stay silent instead of testifying against yourself.' });
  P.exhibit({ x: 10.4, z: -8, label: 'the Wall of Rights', title: 'The Wall of Rights: VI to X', text: 'The Sixth Amendment promises a speedy, public trial by jury and a lawyer to defend you; the Seventh, a jury in many civil cases; the Eighth forbids excessive bail and cruel and unusual punishment. The Ninth says rights not listed still belong to the people, and the Tenth leaves other powers to the states or the people.' });
  P.person({ id: 'law:mall-reader', role: 'student', x: 9.6, z: -3.4, facing: -HALF + 0.3, woman: true, name: 'June', title: 'a first-year student', lines: ['I read one tablet a day on my way up. Today’s is the Fourth: no unreasonable searches. It sounds simple. It is not.', 'Our professor says every word on this wall has been argued over in court, many times.'] });

  // the grand stair: urns on its cheeks, lamps at its head
  for (const x of [-10.5, 10.5]) {
    P.put(PR.pedestal({ w: 0.8, h: 1.2, top: 'urn', color: GRANITE_LIGHT }), { x, z: -17.2 });
    P.put(PR.lampPost({ h: 3.6, arms: 2, color: IRON }), { x, z: -25 });
  }

  // ==================================================================================
  // THE ACROPOLIS: the Moot Oak, the stele, the bookcase, lamps
  // ==================================================================================
  mootOak(P, 31, -37);
  P.exhibit({ x: 31, z: -30.6, y: 5, label: 'the Moot Oak', title: 'The Moot Oak', text: 'Long before courthouses, disputes were often settled at a moot — an open-air meeting, sometimes under a great tree or on a hill. The word lives on in “moot court,” where students argue made-up cases. Twelve stone seats ring the oak, one for each juror on a traditional jury.' });
  P.person({ id: 'law:oak-a', role: 'student', x: 31 + 5.2 * Math.cos(2.4), z: -37 + 5.2 * Math.sin(2.4), y: 5, facing: Math.atan2(-Math.cos(2.4), -Math.sin(2.4)), seat: 0.38, name: 'Pilar', title: 'a student', lines: ['We meet under the oak to practice arguments. If you can win a point out here in the wind, you can win it anywhere.', 'Rule one of a good argument: answer the question the judge actually asked.'] });
  P.person({ id: 'law:oak-b', role: 'student', x: 31 + 5.2 * Math.cos(1.85), z: -37 + 5.2 * Math.sin(1.85), y: 5, facing: Math.atan2(-Math.cos(1.85), -Math.sin(1.85)), seat: 0.38, woman: false });

  stele(P, -24, -21);
  P.exhibit({ x: -24, z: -19.2, y: 5, label: 'the black stele', title: 'The Code of Hammurabi', text: 'A copy of one of the oldest written law codes, carved on a black stone pillar over seven feet tall in ancient Babylon. Its nearly three hundred laws covered wages, trade, theft and family, and its punishments included “an eye for an eye.” The idea that lasted: the law written down where everyone could see it.' });
  for (const [x, z] of [[-36, -18.5], [-12, -18.8], [-36, -28], [-14, -21.5]]) P.put(PR.tree({ kind: 'cypress', rng, h: 7 }), { x, z, y: 5 });
  for (const [x, ry] of [[-28.5, 0], [-19.5, 0]]) P.put(PR.bench({ len: 1.8, back: true, stone: true, color: GRANITE_LIGHT }), { x, z: -17.6, ry: Math.PI + ry });
  for (const [x, z] of [[-31, -21.5], [-17, -21.5]]) P.put(PR.flowerBed({ w: 3, d: 1.2, blooms: [0xf4f1ea, 0x8a5ab8] }), { x, z });

  // the bookcase against the Chancery's east end, under an awning
  P.bookcase({ x: -20.55, z: -39.4, ry: HALF });
  P.put(PR.awning({ w: 3.2, d: 1.6, h: 2.6, colors: [PURPLE, SILVER] }), { x: -20.85, z: -39.4, ry: HALF, solid: false });
  P.person({ id: 'law:bookcase', role: 'student', x: -18.7, z: -37.8, facing: -2.0, woman: true, chore: 'reach' });

  for (const [x, z] of [[-14, -28], [19, -27.5], [22, -44], [-44, -28], [40, -28], [40, -44]]) P.put(PR.lampPost({ h: 3.4, color: IRON }), { x, z });
  P.person({ id: 'law:attorney', role: 'visitor', x: 3.2, z: -27.6, facing: 0.4, woman: true, look: { gown: 0x2a2a35, smock: 0xe8e4da, hood: 0x2a2a35, apron: false }, name: 'Della', title: 'an attorney, visiting', lines: ['I practice here in the real courts and judge the moot trials on Fridays. The students are better than I was.', 'Best advice I ever got: know the record cold. Judges trust the lawyer who knows what is actually in the file.'] });

  // ==================================================================================
  // THE NORTH LAWN
  // ==================================================================================
  for (const [x, z] of [[-42, -56], [-28, -60], [-14, -54], [12, -58], [26, -54], [40, -60], [-2, -61]]) P.put(PR.tree({ kind: 'oak', rng, h: 6.5 }), { x, z, y: 5 });
  P.put(PR.fountain({ r: 1.6, tiers: 2, color: GRANITE_LIGHT }), { x: 0, z: -53, y: 5 });
  for (const [x, z] of [[-6, -62.6], [6, -62.6], [-34, -62.6], [32, -62.6]]) P.put(PR.bench({ len: 1.8, back: true, stone: true, color: GRANITE_LIGHT }), { x, z, ry: Math.PI });
  P.person({ id: 'law:north-reader', role: 'student', x: 6, z: -62.6, y: 5, facing: Math.PI, seat: 0.3, name: 'Wen', title: 'a student', lines: ['I come up here to read before my contracts exam. The view makes the fine print feel smaller.', 'Contracts, in one line: an offer, an acceptance, and something of value traded. The rest is the exceptions.'] });

  // ==================================================================================
  // THE WEST LAWN: the rose garden, the debating ring, oaks
  // ==================================================================================
  for (let k = 0; k < 3; k++) {
    for (const x of [-23.5, -16.5]) P.put(PR.flowerBed({ w: 3.2, d: 1.4, blooms: k % 2 ? [0xf4f1ea, 0xe8d8e0] : [0x8a5ab8, 0xb03a4a] }), { x, z: -12 + k * 5, ry: HALF });
  }
  for (const [x, z] of [[-20, -14.8], [-20, 0.2]]) P.put(PR.bench({ len: 1.8, back: true, color: pal.wood }), { x, z, ry: z < 0 ? 0 : Math.PI });
  P.put(PR.sundial({ h: 1.0 }), { x: -20, z: -7, y: 1.5 });
  P.person({ id: 'law:gardener', role: 'worker', x: -26.0, z: -4, y: 1.5, facing: HALF, chore: 'tend', woman: false });

  debateRing(P, -38, 19);
  for (const [x, z] of [[-46, -12], [-33, -12.5], [-46.5, 1], [-44, 27], [-31, 27.5], [-34, 3]]) P.put(PR.tree({ kind: 'oak', rng, h: 6 + rng() * 1.5 }), { x, z, y: 1.5 });
  for (const [x, z] of [[-40, -4], [-31, 12]]) P.put(PR.lampPost({ h: 3.4, color: IRON }), { x, z });

  // ==================================================================================
  // THE EAST WALK: the parterre and its fountain, the cypress allée
  // ==================================================================================
  P.put(PR.fountain({ r: 1.8, tiers: 2, color: GRANITE_LIGHT }), { x: 20, z: -7, y: 1.5 });
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      P.put(PR.hedge({ len: 3.2, h: 0.7, w: 0.55, color: 0x3a6232 }), { x: 20 + sx * 3.7, z: -7 + sz * 3.4 });
      P.put(PR.hedge({ len: 2.4, h: 0.7, w: 0.55, color: 0x3a6232 }), { x: 20 + sx * 5.6, z: -7 + sz * 2.0, ry: HALF });
    }
  }
  for (const [x, z] of [[13.6, -13.4], [26.4, -13.4], [13.6, -0.6], [26.4, -0.6]]) P.put(PR.planter({ w: 0.9, d: 0.9, h: 0.6, round: true, plant: 'flowers', color: GRANITE_LIGHT }), { x, z });
  allee(P, rng);
  P.person({ id: 'law:allee-gardener', role: 'worker', x: 37.0, z: -6, y: 1.5, facing: 0.3, chore: 'sweep' });
  P.person({ id: 'law:allee-reader', role: 'student', x: 40.2, z: 18, y: 1.5, facing: -HALF, seat: 0.3, woman: true, name: 'Ottilie', title: 'a student', lines: ['Torts are the wrongs you can be sued for: a careless driver, a dog that bites, a lie that ruins someone’s name.', 'The test for carelessness is what a reasonable person would have done. Nobody has ever met this reasonable person.'] });

  // ==================================================================================
  // THE DOCK, THE BRIDGES, THE COUNSELOR, THE SIGNS, THE LOOK-OUTS
  // ==================================================================================
  P.dock({ x: 0, z: 58, face: 's' });
  P.bridge('west', { z: 10 });
  P.bridge('east', { z: 10 });
  P.advisor({ x: 7, z: 50, facing: -0.55 });
  for (const [x, z] of [[-14.5, 45.5], [14.5, 45.5], [-14.5, 56], [14.5, 56], [-6.5, 37.5], [6.5, 37.5]]) P.put(PR.lampPost({ h: 3.2, color: IRON }), { x, z });
  for (const x of [-11, 11]) P.put(PR.flagPole({ h: 7, w: 1.8, pattern: 'band', colors: [PURPLE, SILVER] }), { x, z: 50 });

  const W = P.neighbors[0];
  const E = P.neighbors[1];
  P.sign({ x: -8.5, z: 47.5, ry: 0, title: 'Gavelrock', lines: ['Up the steps: the plaza and Justice', `North: ${hallName('courthouse')}`, `   and ${hallName('chancery')}`, `West: ${peakName(W)} · East: ${peakName(E)}`] });
  P.sign({ x: 14.5, z: 4.2, ry: 0, title: 'Up the mall', lines: ['The Wall of Rights', 'The grand stair to the courthouse', 'Left: the rose garden', 'Right: the parterre'] });
  P.sign({ x: -11.2, z: -24.6, y: 5, ry: 0, title: 'The court', lines: [`North: ${hallName('courthouse')}`, `West: ${hallName('chancery')}`, 'East: the Moot Oak', 'Behind the halls: the north lawn'] });
  P.sign({ x: 13.4, z: -28.4, y: 5, ry: 0, title: hallName('courthouse'), lines: linesOf('courthouse') });
  P.sign({ x: -21.3, z: 11, y: 0, ry: HALF, title: 'West', lines: ['The debating ring', 'The rose garden', `The bridge to ${peakName(W)}`] });
  P.sign({ x: 21.3, z: 11, y: 0, ry: -HALF, title: 'East', lines: ['The cypress walk', 'The parterre and its fountain', `The bridge to ${peakName(E)}`] });

  P.view({ id: 'north', label: 'look out over the fells', x: -10, z: -63.6, y: 5, at: [-10, -30, -400], line: 'North, the Grimfells run on into haze, peak after peak. Up here even the court feels small.' });
  P.view({ id: 'east', label: 'look out to the east', x: 43.6, z: 24, y: 1.5, at: [400, -30, 60], line: 'East lies Goldmark, its gold stone and navy roofs: the business peak, where contracts get signed.' });
  P.view({ id: 'west', label: 'look out to the west', x: -47.6, z: 24, y: 1.5, at: [-400, -30, 60], line: 'West lies Manytongues, its flags snapping in a dozen colors: the languages peak.' });
  P.view({ id: 'south', label: 'look out over the cloud', x: -13.6, z: 55.6, y: -2.5, at: [-80, -40, 400], line: 'Below, the sea of cloud and the blimps coming and going, and somewhere under it all, the Commons.' });

  // the places a man may be set down in (the test world's "at", the benches)
  P.place('plaza', 0, 0, 30, Math.PI);
  P.place('justice', 0, 0, 24, Math.PI);
  P.place('mall', 0, 0, 0.5, Math.PI);
  P.place('basin', 6.5, 0, -8, -HALF);
  P.place('rights', -10.2, 0, -5, -HALF);
  P.place('grand-stair', 0, 5, -27, Math.PI);
  P.place('portico', 0, 5, -30.2, Math.PI);
  P.place('moot-oak', 31, 5, -30.2, Math.PI);
  P.place('stele', -24, 5, -19, Math.PI);
  P.place('chancery-front', -28, 5, -27.4, Math.PI);
  P.place('north', 0, 5, -49, Math.PI);
  P.place('rose-garden', -20, 1.5, -4, -HALF);
  P.place('debate', -38, 1.5, 14.5, Math.PI);
  P.place('west', -40, 1.5, 6, -HALF);
  P.place('parterre', 20, 1.5, -3.6, Math.PI);
  P.place('allee', 37, 1.5, 4, Math.PI);

  return P.finish();
}

// ======================================================================================
// A room the catalogue may add one day that law-parts.js does not know: a touch of the law in it
// ======================================================================================
function plainLawRoom(R, rng) {
  const g = new THREE.Group();
  add(g, box(0.36, 0.05, 0.28), 0x22304c, { y: 0.025 });
  add(g, cyl(0.07, 0.075, 0.03, 12), 0x45301e, { x: 0.3, y: 0.015, z: 0.2 });
  const st = R.station(0);
  R.add(g, st.table.u, st.table.v, st.table.top ?? 0.9, 'board');
}

// ======================================================================================
// THE COURTHOUSE'S TEMPLE FRONT: six columns, the pediment and its seal, the gilt Justice on the apex, the
// roof (the hall is raised as a shell), the bell tower over the courtroom, bronze doors, flags
// ======================================================================================
function courthouseFront(P, H, clock) {
  const Y = H.y;
  const b = H.bounds; // x −6.75…16.95 (the stair at the east end), z −43.9…−31
  const x0 = -7.8;
  const x1 = 7.8; // the roof's eaves either side of the rooms (they run x ±6.75)
  const zf = -28.5; // the pediment's face, over the columns
  const zb = b.minZ - 0.7;
  const eave = Y + 8.75; // the cornice's top all round
  const ridge = eave + 2.9;
  const g = new THREE.Group();

  // the colonnade: six plain columns on square bases, their capitals, and the entablature they carry
  const cols = [-6.5, -3.9, -1.3, 1.3, 3.9, 6.5];
  const cz = -29.4;
  add(g, box(15.4, 0.05, 2.4), GRANITE_LIGHT, { y: Y + 0.025, z: cz, shadow: false }); // its floor, flush
  for (const x of cols) {
    add(g, box(1.0, 0.3, 1.0), GRANITE_DARK, { x, y: Y + 0.15, z: cz });
    add(g, cyl(0.46, 0.5, 0.18, 14), GRANITE_LIGHT, { x, y: Y + 0.39, z: cz });
    add(g, cyl(0.38, 0.44, 6.7, 14), MARBLE, { x, y: Y + 3.83, z: cz });
    add(g, cyl(0.54, 0.4, 0.22, 14), GRANITE_LIGHT, { x, y: Y + 7.29, z: cz });
    add(g, box(1.06, 0.2, 1.06), GRANITE_LIGHT, { x, y: Y + 7.5, z: cz });
    P.solid(x, cz, 0.5, { y0: Y - 0.3, y1: Y + 8 });
  }
  add(g, box(15.4, 0.6, 1.3), GRANITE_LIGHT, { y: Y + 7.9, z: cz }); // the architrave
  add(g, box(15.4, 0.5, 1.2), GRANITE, { y: Y + 8.45, z: cz - 0.02 }); // the frieze
  for (let k = 0; k < 13; k++) add(g, box(0.28, 0.42, 0.06), GRANITE_LIGHT, { x: -6.6 + k * 1.1, y: Y + 8.45, z: cz + 0.6, shadow: false }); // its triglyphs
  // the band that carries the roof all round, over the hall's walls (they end at the eaves, 8 up)
  add(g, box(x1 - x0, 0.75, 0.6), GRANITE_LIGHT, { y: eave - 0.375, z: zb + 0.3 });
  for (const x of [x0 + 0.3, x1 - 0.3]) add(g, box(0.6, 0.75, cz - zb), GRANITE_LIGHT, { x, y: eave - 0.375, z: (zb + cz) / 2 });
  add(g, box(x1 - x0 + 0.4, 0.2, zf - zb + 0.4), GRANITE_DARK, { y: eave + 0.1, z: (zf + zb) / 2 }); // the cornice
  // the roof: lead, its ridge running back from the pediment
  add(g, hull([[x0, eave + 0.2, zf], [x1, eave + 0.2, zf], [x0, eave + 0.2, zb], [x1, eave + 0.2, zb], [0, ridge, zf], [0, ridge, zb]]), LEAD);
  // the pediment: its face, its raking cornices, the seal of the court in the tympanum
  add(g, hull([[x0 + 0.5, eave + 0.2, zf + 0.05], [x1 - 0.5, eave + 0.2, zf + 0.05], [0, ridge - 0.35, zf + 0.05], [x0 + 0.5, eave + 0.2, zf + 0.25], [x1 - 0.5, eave + 0.2, zf + 0.25], [0, ridge - 0.35, zf + 0.25]]), GRANITE_LIGHT);
  const rake = Math.hypot(x1, ridge - eave);
  const slope = Math.atan2(ridge - eave, x1);
  for (const s of [-1, 1]) add(g, box(rake + 0.4, 0.28, 0.5), GRANITE_DARK, { x: (s * x1) / 2, y: (eave + ridge) / 2 + 0.25, z: zf + 0.2, rz: -s * slope });
  const sealY = eave + 1.15;
  add(g, cyl(0.95, 0.95, 0.12, 20), GILT, { y: sealY, z: zf + 0.3, rx: HALF, shadow: false });
  add(g, cyl(0.78, 0.78, 0.12, 20), NAVY, { y: sealY, z: zf + 0.34, rx: HALF, shadow: false });
  add(g, box(0.08, 0.95, 0.04), GILT, { y: sealY - 0.05, z: zf + 0.42, shadow: false });
  add(g, box(1.0, 0.06, 0.04), GILT, { y: sealY + 0.35, z: zf + 0.42, shadow: false });
  for (const sx of [-0.44, 0.44]) {
    add(g, box(0.3, 0.05, 0.04), GILT, { x: sx, y: sealY + 0.02, z: zf + 0.42, shadow: false });
    add(g, box(0.02, 0.32, 0.03), GILT, { x: sx, y: sealY + 0.18, z: zf + 0.42, shadow: false });
  }
  // Justice on the apex, gilt
  add(g, box(1.0, 0.35, 0.8), GRANITE_LIGHT, { y: ridge + 0.1, z: zf + 0.1 });
  justiceFigure(g, { s: 1.25, color: GILT, y: ridge + 0.27, z: zf + 0.1 });
  // urns on the corners of the pediment
  for (const x of [x0 + 0.5, x1 - 0.5]) {
    add(g, box(0.7, 0.3, 0.7), GRANITE_LIGHT, { x, y: eave + 0.35, z: zf + 0.1 });
    add(g, hull([[0, 0, 0.25], [0.22, 0, 0], [0, 0, -0.25], [-0.22, 0, 0], [0, 0.6, 0.3], [0.3, 0.6, 0], [0, 0.6, -0.3], [-0.3, 0.6, 0], [0, 0.85, 0]].map(([a, bb, c]) => [x + a, eave + 0.5 + bb, zf + 0.1 + c])), GILT);
  }

  // the bell tower, astride the ridge over the courtroom
  const tz = -38.5;
  const ty = ridge - 1.0;
  add(g, box(2.6, 3.0, 2.6), GRANITE_LIGHT, { y: ty + 1.5, z: tz });
  add(g, box(2.9, 0.25, 2.9), GRANITE_DARK, { y: ty + 3.1, z: tz });
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) add(g, box(0.4, 2.4, 0.4), GRANITE_LIGHT, { x: sx * 1.05, y: ty + 4.4, z: tz + sz * 1.05 });
  for (const s of [-1.05, 1.05]) {
    add(g, box(2.6, 0.4, 0.4), GRANITE_LIGHT, { y: ty + 5.4, z: tz + s }); // the belfry's lintels
    add(g, box(0.4, 0.4, 2.6), GRANITE_LIGHT, { x: s, y: ty + 5.4, z: tz });
  }
  add(g, box(3.0, 0.3, 3.0), GRANITE_DARK, { y: ty + 5.75, z: tz });
  add(g, new THREE.ConeGeometry(2.0, 2.4, 4), LEAD, { y: ty + 7.1, z: tz, ry: Math.PI / 4 });
  add(g, cyl(0.04, 0.04, 0.8, 5), GILT, { y: ty + 8.6, z: tz });
  add(g, ball(0.16, 8, 6), GILT, { y: ty + 9.0, z: tz });
  // the cornice of the tower's clock face on its front: a round dial, gilt hands (it tells the real time)
  add(g, cyl(0.62, 0.62, 0.06, 18), MARBLE, { y: ty + 1.7, z: tz + 1.32, rx: HALF, shadow: false });
  add(g, cyl(0.7, 0.7, 0.04, 18), GILT, { y: ty + 1.7, z: tz + 1.31, rx: HALF, shadow: false });
  P.g.add(g);

  // the clock's hands and the bell move: one small live group each
  const hands = new THREE.Group();
  const hour = new THREE.Group();
  add(hour, box(0.06, 0.34, 0.02), IRON, { y: 0.15 });
  const minute = new THREE.Group();
  add(minute, box(0.04, 0.5, 0.02), IRON, { y: 0.23 });
  hands.add(hour, minute);
  P.live(hands, { x: 0, y: ty + 1.7, z: tz + 1.37 });
  const bell = new THREE.Group();
  const bellBody = new THREE.Group();
  add(bellBody, cyl(0.32, 0.62, 0.85, 12), BRONZE, { y: -0.6 });
  add(bellBody, ball(0.32, 10, 5), BRONZE, { y: -0.2 });
  add(bellBody, box(0.5, 0.1, 0.1), IRON, { y: 0.1 });
  bell.add(bellBody);
  P.live(bell, { x: 0, y: ty + 5.1, z: tz });
  let swing = 0;
  P.animate((dt, t) => {
    const d = clock();
    const m = d.getMinutes() + d.getSeconds() / 60;
    minute.rotation.z = -(m / 60) * Math.PI * 2;
    hour.rotation.z = -(((d.getHours() % 12) + m / 60) / 12) * Math.PI * 2;
    // the bell is rung for the first half minute of every hour
    const ringing = d.getMinutes() === 0 && d.getSeconds() < 30;
    swing += ((ringing ? 1 : 0) - swing) * Math.min(1, dt * 0.8);
    bellBody.rotation.x = Math.sin(t * 2.6) * 0.5 * swing;
  });

  // the bronze doors, folded back against the front wall either side of each doorway
  for (const R of Object.values(H.rooms)) {
    const lo = R.at(10.45, 0);
    const hi = R.at(11.75, 0);
    const zw = Math.max(lo.z, hi.z) + 0.28; // just before the wall's face
    for (const [xa, dir] of [[Math.min(lo.x, hi.x), -1], [Math.max(lo.x, hi.x), 1]]) {
      const leaf = new THREE.Group();
      add(leaf, box(0.66, 2.7, 0.07), BRONZE, { x: dir * 0.36, y: 1.35 });
      for (let r = 0; r < 4; r++) for (const c of [-0.15, 0.15]) add(leaf, box(0.2, 0.5, 0.03), tone(BRONZE, 1.15), { x: dir * 0.36 + c, y: 0.45 + r * 0.6, z: 0.045, shadow: false });
      add(leaf, ball(0.05, 6, 4), GILT, { x: dir * 0.62, y: 1.2, z: 0.07 });
      leaf.position.set(xa, R.y, zw);
      P.g.add(leaf);
    }
  }

  // the flags before the portico, lamps
  for (const x of [-8.9, 8.9]) P.put(PR.flagPole({ h: 9, w: 2.4, pattern: 'band', colors: [PURPLE, SILVER] }), { x, z: -27.8, y: Y });
  // the camera keeps out of the roof and the tower
  P.boxes.push({ minX: x0, maxX: x1, minZ: zb, maxZ: zf + 0.3, minY: eave - 0.8, maxY: ridge });
  P.boxes.push({ minX: -1.5, maxX: 1.5, minZ: tz - 1.5, maxZ: tz + 1.5, minY: ty, maxY: ty + 8 });
  // the bell exhibit, at the portico's foot
  P.exhibit({ x: -4.6, z: -28.2, y: Y, label: 'the courthouse bell', title: 'The Courthouse Bell', text: 'Before clocks and phones, many towns rang a courthouse bell to call jurors, witnesses and the public when court was about to sit. This one rings for the first half minute of every hour, and the clock under it keeps the real time.' });
}

// ======================================================================================
// THE CHANCERY'S DRESS: ivy up its east end to the eaves and in strands up its back between the windows
// ======================================================================================
function chanceryDress(P, C, rng) {
  const b = C.bounds; // x −44.95…−21.25 (the stair at the west end), z −44.5…−30
  const Y = C.y;
  const top = Y + 8.2;
  // the east end wall: the whole of it, but round the bookcase
  ivy(P, rng, { x0: b.maxX, z0: -44.4, x1: b.maxX, z1: -41.0, y0: Y, y1: top, nx: 1, nz: 0, density: 8 });
  ivy(P, rng, { x0: b.maxX, z0: -37.7, x1: b.maxX, z1: -34.4, y0: Y, y1: top, nx: 1, nz: 0, density: 8 });
  ivy(P, rng, { x0: b.maxX, z0: -41.0, x1: b.maxX, z1: -37.7, y0: Y + 2.9, y1: top, nx: 1, nz: 0, density: 7 });
  // strands up the back (north) wall between the windows, and a skirt along its foot
  const back = b.minZ;
  for (const x of [-21.9, -24.1, -26.7, -29.3, -31.9, -34.2]) ivy(P, rng, { x0: x - 0.35, z0: back, x1: x + 0.35, z1: back, y0: Y, y1: top - rng() * 2, nx: 0, nz: -1, density: 9 });
  ivy(P, rng, { x0: -34.6, z0: back, x1: -21.4, z1: back, y0: Y, y1: Y + 0.9, nx: 0, nz: -1, density: 7 });
}

// Ivy on a wall: leaves (flattened tetrahedra) scattered over a strip of wall from (x0, z0) to (x1, z1), y0 to
// y1, thickest at the foot, standing a hand off the face toward (nx, nz). One swaying soup, in the wind batch.
function ivy(P, rng, { x0, z0, x1, z1, y0, y1, nx, nz, density = 7 }) {
  const len = Math.max(0.5, Math.hypot(x1 - x0, z1 - z0));
  const n = Math.round(len * (y1 - y0) * density * 0.6);
  const cx = (x0 + x1) / 2;
  const cz = (z0 + z1) / 2;
  const yaw = Math.atan2(nx, nz);
  const leaves = [];
  for (let i = 0; i < n; i++) {
    const t = rng();
    const h = (y1 - y0) * Math.pow(rng(), 1.4);
    const off = 0.05 + rng() * 0.16;
    let leaf = new THREE.TetrahedronGeometry(0.14 + rng() * 0.07, 0);
    leaf.scale(1, 1, 0.4);
    leaf.rotateZ(rng() * Math.PI * 2);
    leaf.rotateY(yaw);
    leaf.translate(x0 + (x1 - x0) * t + nx * off - cx, y0 + h, z0 + (z1 - z0) * t + nz * off - cz);
    leaves.push(soup(leaf));
  }
  if (!leaves.length) return;
  const geo = mergeGeometries(leaves, false);
  tintFaces(geo, (x, y, z, ny, c) => c.setHex(IVY[Math.floor(Math.abs(Math.sin(x * 12.9 + y * 7.3 + z * 3.1)) * IVY.length) % IVY.length]));
  setSway(geo, (x, y) => 0.06 + 0.04 * Math.min(1, (y - y0) / 4));
  P.batch.add(geo, { x: cx, y: 0, z: cz });
}

// ======================================================================================
// LADY JUSTICE: a marble figure on a tall granite plinth, her gilt scales rocking
// ======================================================================================
function ladyJustice(P, x, z) {
  const Y = P.groundAt(x, z);
  const g = new THREE.Group();
  add(g, box(4.0, 0.35, 4.0), GRANITE_DARK, { y: 0.175 });
  add(g, box(3.3, 0.35, 3.3), GRANITE, { y: 0.525 });
  add(g, box(2.3, 2.6, 2.3), GRANITE_LIGHT, { y: 2.0 });
  add(g, box(2.7, 0.3, 2.7), GRANITE, { y: 3.45 });
  add(g, box(1.4, 0.7, 0.06), BRONZE, { y: 2.2, z: 1.17 }); // the plaque
  for (let k = 0; k < 4; k++) add(g, box(1.0 - (k % 2) * 0.3, 0.05, 0.02), tone(BRONZE, 0.7), { y: 2.42 - k * 0.14, z: 1.2, shadow: false });
  const S = 2.3;
  const top = 3.6;
  justiceFigure(g, { s: S, color: MARBLE, y: top, scales: false });
  g.position.set(x, Y, z);
  g.rotation.y = 0; // she faces south, down the axis to the dock
  P.g.add(g);
  P.block([x - 2.05, x + 2.05, z - 2.05, z + 2.05], { y0: Y - 0.3, y1: Y + 4, sight: true });

  // the scales in her raised right hand (+x in her frame, she facing +z): a beam that rocks, two pans that hang
  const hand = { x: x + 0.39 * S, y: Y + top + 1.97 * S, z: z + 0.05 * S };
  const scales = new THREE.Group();
  const beamG = new THREE.Group();
  add(beamG, box(1.5, 0.06, 0.06), GILT);
  add(beamG, ball(0.08, 6, 4), GILT);
  const pans = [];
  for (const sx of [-0.72, 0.72]) {
    const pan = new THREE.Group();
    for (let k = 0; k < 3; k++) {
      const a = (k / 3) * Math.PI * 2;
      add(pan, box(0.015, 0.62, 0.015), GILT, { x: Math.cos(a) * 0.12, y: -0.3, z: Math.sin(a) * 0.12, rx: Math.sin(a) * 0.2, rz: -Math.cos(a) * 0.2, shadow: false });
    }
    add(pan, cyl(0.3, 0.16, 0.08, 12), GILT, { y: -0.64 });
    pan.position.x = sx;
    beamG.add(pan);
    pans.push(pan);
  }
  add(scales, box(0.05, 0.3, 0.05), GILT, { y: 0.12 }); // the hanger from her hand
  beamG.position.y = -0.05;
  scales.add(beamG);
  P.live(scales, { x: hand.x, y: hand.y, z: hand.z });
  P.animate((dt, t) => {
    const a = Math.sin(t * 0.45) * 0.09 + Math.sin(t * 1.3) * 0.02;
    beamG.rotation.z = a;
    for (const pan of pans) pan.rotation.z = -a;
  });
}

// ======================================================================================
// THE REFLECTING BASIN: a stone rim a knee high round still water
// ======================================================================================
function reflectingBasin(P, [x0, x1, z0, z1]) {
  const Y = P.groundAt((x0 + x1) / 2, (z0 + z1) / 2);
  const g = new THREE.Group();
  const w = x1 - x0;
  const d = z1 - z0;
  const cx = (x0 + x1) / 2;
  const cz = (z0 + z1) / 2;
  const R = 0.45;
  add(g, box(w, 0.5, R), GRANITE_LIGHT, { x: cx, y: 0.25, z: z0 + R / 2 });
  add(g, box(w, 0.5, R), GRANITE_LIGHT, { x: cx, y: 0.25, z: z1 - R / 2 });
  add(g, box(R, 0.5, d - 2 * R), GRANITE_LIGHT, { x: x0 + R / 2, y: 0.25, z: cz });
  add(g, box(R, 0.5, d - 2 * R), GRANITE_LIGHT, { x: x1 - R / 2, y: 0.25, z: cz });
  add(g, box(w + 0.1, 0.06, R + 0.1), GRANITE, { x: cx, y: 0.53, z: z0 + R / 2, shadow: false });
  add(g, box(w + 0.1, 0.06, R + 0.1), GRANITE, { x: cx, y: 0.53, z: z1 - R / 2, shadow: false });
  add(g, box(R + 0.1, 0.06, d - 2 * R), GRANITE, { x: x0 + R / 2, y: 0.53, z: cz, shadow: false });
  add(g, box(R + 0.1, 0.06, d - 2 * R), GRANITE, { x: x1 - R / 2, y: 0.53, z: cz, shadow: false });
  add(g, box(w - 2 * R, 0.04, d - 2 * R), 0x3e5a66, { x: cx, y: 0.06, z: cz, shadow: false }); // its floor
  add(g, box(w - 2 * R, 0.02, d - 2 * R), WATER, { x: cx, y: 0.36, z: cz, shadow: false }); // the water
  // a low jet at each end, and lilies
  for (const zz of [z0 + 1.2, z1 - 1.2]) {
    add(g, cyl(0.3, 0.36, 0.2, 10), GRANITE, { x: cx, y: 0.42, z: zz });
    add(g, cyl(0.02, 0.06, 0.7, 6), 0xe8f2f4, { x: cx, y: 0.85, z: zz, shadow: false });
  }
  for (let k = 0; k < 7; k++) add(g, cyl(0.22, 0.22, 0.02, 7), 0x4a7a3a, { x: x0 + 1 + ((k * 2.3) % (w - 2)), y: 0.38, z: z0 + 2 + ((k * 3.7) % (d - 4)), shadow: false });
  g.position.y = Y;
  P.g.add(g);
  P.block([x0, x1, z0, z1], { y0: Y - 0.3, y1: Y + 1.75 });
}

// ======================================================================================
// THE WALL OF RIGHTS: five bronze tablets set into the mall's retaining wall at x (facing `dir` along x)
// ======================================================================================
function wallOfRights(P, x, dir) {
  const g = new THREE.Group();
  const fx = x + dir * 0.06; // just off the wall's face
  for (let k = 0; k < 5; k++) {
    const z = -14 + k * 3;
    add(g, box(0.12, 1.25, 1.1), GRANITE_LIGHT, { x: fx, y: 0.75, z });
    add(g, box(0.06, 1.0, 0.86), BRONZE, { x: fx + dir * 0.07, y: 0.77, z });
    add(g, box(0.04, 0.12, 0.3), tone(BRONZE, 1.3), { x: fx + dir * 0.1, y: 1.15, z, shadow: false }); // its numeral
    for (let r = 0; r < 6; r++) add(g, box(0.03, 0.03, 0.66 - (r % 3) * 0.1), tone(BRONZE, 0.65), { x: fx + dir * 0.1, y: 0.98 - r * 0.1, z, shadow: false });
  }
  add(g, box(0.1, 0.25, 13.4), GRANITE, { x: fx, y: 1.5, z: -8 }); // a coping over them
  P.g.add(g);
}

// ======================================================================================
// THE MOOT OAK: a great oak in a raised round bed, twelve stone seats in a ring about it
// ======================================================================================
function mootOak(P, x, z) {
  const Y = P.groundAt(x, z);
  const g = new THREE.Group();
  add(g, cyl(2.5, 2.6, 0.5, 16), GRANITE, { y: 0.25 });
  add(g, cyl(2.25, 2.25, 0.06, 16), 0x5a4a3a, { y: 0.5, shadow: false });
  for (let k = 0; k < 12; k++) {
    const a = (k / 12) * Math.PI * 2;
    const sx = x + Math.cos(a) * 5.2;
    const sz = z + Math.sin(a) * 5.2;
    add(g, box(1.0, 0.38, 0.5), GRANITE_LIGHT, { x: Math.cos(a) * 5.2, y: 0.19, z: Math.sin(a) * 5.2, ry: -a + HALF });
    P.solid(sx, sz, 0.42, { y0: Y - 0.3, y1: Y + 0.6 });
  }
  g.position.set(x, Y, z);
  P.g.add(g);
  P.solid(x, z, 2.6, { y0: Y - 0.3, y1: Y + 2 });
  P.put(PR.tree({ kind: 'oak', rng: P.rng, h: 11 }), { x, z, y: Y + 0.5, solid: false });
}

// ======================================================================================
// THE STELE: a black stone pillar, its rounded top carved with a seated king and a standing man
// ======================================================================================
function stele(P, x, z) {
  const Y = P.groundAt(x, z);
  const g = new THREE.Group();
  add(g, box(1.6, 0.4, 1.2), GRANITE, { y: 0.2 });
  const pts = [];
  for (const s of [-1, 1]) {
    for (let k = 0; k <= 6; k++) {
      const a = (k / 6) * Math.PI;
      pts.push([Math.cos(a) * 0.5, 2.2 + Math.sin(a) * 0.35, s * 0.32], [Math.cos(a) * 0.55, 0.4, s * 0.36]);
    }
  }
  add(g, hull(pts), BASALT);
  // the relief at the top: a seated figure and a standing one, a little proud of the face
  add(g, box(0.18, 0.4, 0.05), 0x3a3a40, { x: 0.18, y: 2.05, z: 0.35, shadow: false });
  add(g, box(0.26, 0.12, 0.05), 0x3a3a40, { x: 0.18, y: 1.86, z: 0.35, shadow: false });
  add(g, ball(0.07, 6, 4), 0x3a3a40, { x: 0.18, y: 2.32, z: 0.36, shadow: false });
  add(g, box(0.14, 0.5, 0.05), 0x3a3a40, { x: -0.2, y: 2.0, z: 0.35, shadow: false });
  add(g, ball(0.07, 6, 4), 0x3a3a40, { x: -0.2, y: 2.32, z: 0.36, shadow: false });
  // the columns of writing below it
  for (let r = 0; r < 14; r++) add(g, box(0.86, 0.025, 0.02), 0x46464c, { y: 0.6 + r * 0.09, z: 0.355, shadow: false });
  g.position.set(x, Y, z);
  P.g.add(g);
  P.solid(x, z, 0.85, { y0: Y - 0.3, y1: Y + 2.6 });
}

// ======================================================================================
// THE DEBATING RING on the west lawn: two podiums face each other on a stone disc, an audience on benches
// ======================================================================================
function debateRing(P, x, z) {
  const Y = P.groundAt(x, z);
  const g = new THREE.Group();
  add(g, cyl(4.2, 4.2, 0.04, 24), GRANITE_LIGHT, { y: 0.02, shadow: false });
  add(g, cyl(3.9, 3.9, 0.05, 24), GRANITE, { y: 0.025, shadow: false });
  add(g, cyl(0.7, 0.7, 0.06, 16), PURPLE, { y: 0.035, shadow: false });
  g.position.set(x, Y, z);
  P.g.add(g);
  P.put(PR.podium({ w: 0.9, colors: [PURPLE, SILVER] }), { x: x - 2.2, z, ry: HALF });
  P.put(PR.podium({ w: 0.9, colors: [PURPLE, SILVER] }), { x: x + 2.2, z, ry: -HALF });
  P.person({ id: 'law:debater-a', role: 'student', x: x - 3.0, z, y: Y, facing: HALF, woman: true, name: 'Marguerite', title: 'a debater', lines: ['Resolved: that every courtroom should allow cameras. I argue for. Ask me tomorrow and I might argue against.', 'Debate teaches you to state the other side so well they nod along. Then you answer it.'] });
  P.person({ id: 'law:debater-b', role: 'student', x: x + 3.0, z, y: Y, facing: -HALF, name: 'Ade', title: 'a debater', lines: ['I argue against cameras: witnesses get nervous, and some people would perform for the audience at home.', 'You get two minutes for rebuttal. Use one to answer, one to remind the judges why you are winning.'] });
  for (const dx of [-1.6, 1.6]) P.put(PR.bench({ len: 2.2, back: false, stone: true, color: GRANITE_LIGHT }), { x: x + dx, z: z + 5.4, ry: Math.PI });
  P.person({ id: 'law:debate-judge', role: 'student', x: x - 1.6, z: z + 5.4, y: Y, facing: Math.PI, seat: 0.3, woman: true, chore: 'tally' });
  P.person({ id: 'law:debate-listener', role: 'student', x: x + 1.2, z: z + 5.4, y: Y, facing: Math.PI, seat: 0.3 });
  P.person({ id: 'law:debate-listener2', role: 'visitor', x: x + 2.1, z: z + 5.4, y: Y, facing: Math.PI, seat: 0.3, woman: true });
}

// ======================================================================================
// THE CYPRESS ALLÉE on the east walk: two rows of cypress down a gravel path, benches between, a gap for the bridge
// ======================================================================================
function allee(P, rng) {
  const Y = 1.5;
  const g = new THREE.Group();
  add(g, box(4.0, 0.03, 44), 0xc8bfa8, { x: 37, y: Y + 0.015, z: 7, shadow: false });
  for (const x of [35, 39]) add(g, box(0.12, 0.08, 44), GRANITE, { x, y: Y + 0.04, z: 7, shadow: false });
  P.g.add(g);
  for (let z = -13; z <= 27; z += 4) {
    if (z > 5 && z < 15) continue; // the way to the bridge
    for (const x of [32.6, 41.4]) P.put(PR.tree({ kind: 'cypress', rng, h: 7.5 + rng() }), { x, z, y: Y });
  }
  for (const [z, x, ry] of [[-11, 33.8, HALF], [-3, 40.2, -HALF], [18, 40.2, -HALF], [26, 33.8, HALF]]) P.put(PR.bench({ len: 1.8, back: true, color: 0x4a3528 }), { x, z, ry });
  for (const z of [-15, -1, 17, 29]) for (const x of [34.6, 39.4]) P.put(PR.lampPost({ h: 3.2, color: IRON }), { x, z });
}
