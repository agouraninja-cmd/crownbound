import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { mesh, hull, tone } from '../meshUtils.js';
import * as CAT from '../../school/catalogue.js';
import { createPeak, glowing, halo, hallsOf } from './kit.js';
import * as PR from './props.js';
import {
  LABS, TOUCHES, box, cyl, ball, hoop, HALF, add, lit,
  GOLD, GILT, BRASS, OAK, OAK_DARK, OAK_PALE, IRON, STEEL, NAVY, PAPER,
  GLOW_GREEN, GLOW_RED, GLOW_AMBER, GLOW_WARM,
} from './business-parts.js';

// GOLDMARK — the Business Campus. Golden stone, navy slates, gilt; guild banners, and busy. The summit is a
// small market town of money, set on six levels:
//
//                        the north garden y 2.4 (lawn): the reflecting canal, the globe, the north look-out
//               [ the Goldmark Exchange: the gilded dome, the great clock, the price board on its roof ]
//                              ───────── the Exchange steps (the plaza's north side) ─────────
//   the bank terrace y 1.2                 THE EXCHANGE SQUARE y 0                    the wharf y −0.8
//   [ the Counting House ] ◄ its front    the bull ··· the ticker column ··· the bear   [ the Guild Hall ] its front ►
//   the vault tower + its open door        the Buttonwood tree · the fountain             the flags of many lands
//   the orange court · west look-out       the bookcase under its awning                  the Boardroom Tower (north)
//   ◄ bridge to Gavelrock (z −6)                                                          the crane and the crates (south)
//   the market street y −1 (south-west)       ── the dock steps ──                        bridge to Keystone (z 22) ►
//   [ the Launch Yard ] its stalls, the pitch stage      the dock pad y −3: the counselor, the job wall, the blimp
//
// He steps off the blimp facing north: up the dock steps the Exchange Square opens, the ticker column turning
// before the gilded dome and its clock, the bull and the bear squared off at the foot of the Exchange steps;
// the Boardroom Tower and the crane stand up to the right, the vault tower's dome to the left. Each hall
// faces the square or its own yard: the Exchange south down the steps; the Counting House east across the
// bank terrace (its vault tower behind it, the vault door open toward the west bridge); the Guild Hall west
// over the wharf (its crane at the south end, the Boardroom Tower at the north); the Launch Yard east over its
// market street, stalls in two rows and the pitch stage at the far end. Look-outs: north (the garden), west
// (the orange court, toward Gavelrock), east (behind the Guild Hall, toward Keystone), south (the dock) and
// south-west (the market).
//
// x runs east, z south (north is −z). Every hall the catalogue gives the campus is placed; every lab room is
// furnished for its kind in business-parts.js (counting, trading, dataroom, boardroom, warehouse, workshop,
// studio; and a touch of their subject in the Curve Room and the Talent Room). Moving things: the great clock
// (its hands keep the player's own time), the ticker drum and the gold coin over it, the crane's slew and
// hoist, the vault door's wheel, the flags in the wind.

const NAVY_ROOF = 0x2a3d70;
const BRONZE = 0x8a6a3a;
const BRONZE_DARK = 0x5e452a;
const PLASTER = 0xead7a6;
const cap = (s) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : s);
const hallName = (id) => cap(CAT.HALLS?.[id]?.name ?? id);
const peakName = (id) => CAT.CAMPUSES?.[id]?.name ?? id;
const peakPlain = (id) => CAT.CAMPUSES?.[id]?.plain ?? '';

export function buildPeak({ clock = () => new Date() } = {}) {
  const P = createPeak({ id: 'business', clock, bridge: 'stone' });
  const pal = P.palette;
  const rng = P.rng;

  // ==================================================================================
  // THE LAND: the square, the Exchange terrace and garden north, the bank terrace west, the market street
  // south-west, the wharf east, the dock pad south; each joined to the square by a stair in a notch
  // ==================================================================================
  P.pad('square', [-30, 30, -18, 22], 0, { ground: 'paving', rail: 'balustrade', face: 'rock' });
  P.pad('exchange', [-36, 36, -50, -26], 2.4, { ground: 'paving', rail: 'parapet', face: 'wall' });
  P.pad('exchange-lip-w', [-36, -10, -26, -18], 2.4, { ground: 'paving', rail: 'balustrade', face: 'wall' });
  P.pad('exchange-lip-e', [10, 36, -26, -18], 2.4, { ground: 'paving', rail: 'balustrade', face: 'wall' });
  P.stair('exchange-steps', [-10, 10, -26, -18], 'z', 2.4, 0);
  P.pad('garden', [-36, 36, -74, -50], 2.4, { ground: 'lawn', rail: 'parapet', face: 'rock' });

  P.pad('bank', [-86, -38, -40, 0], 1.2, { ground: 'paving', rail: 'parapet', face: 'wall' });
  P.pad('bank-lip-n', [-38, -30, -18, -10], 1.2, { ground: 'paving', rail: 'parapet', face: 'wall' });
  P.pad('bank-lip-s', [-38, -30, -2, 0], 1.2, { ground: 'paving', rail: 'parapet', face: 'wall' });
  P.stair('bank-steps', [-38, -30, -10, -2], 'x', 1.2, 0);
  P.stair('bank-down', [-60, -54, 0, 8], 'z', 1.2, -1.0);

  P.pad('market', [-86, -44, 8, 40], -1.0, { ground: 'cobble', rail: 'fence', face: 'rock' });
  P.pad('market-e-n', [-44, -38, 8, 22], -1.0, { ground: 'cobble', rail: 'fence', face: 'rock' });
  P.pad('market-e-s', [-44, -38, 32, 40], -1.0, { ground: 'cobble', rail: 'fence', face: 'rock' });
  P.pad('stage', [-44, -38, 22, 32], -0.65, { ground: 'timber', rail: 'fence', face: 'timber' });
  P.pad('market-lip', [-38, -30, 8, 12], -1.0, { ground: 'cobble', rail: 'fence', face: 'rock' });
  P.stair('market-steps', [-38, -30, 12, 20], 'x', -1.0, 0);

  P.pad('wharf', [38, 84, -36, 28], -0.8, { ground: 'cobble', rail: 'wall', face: 'wall' });
  P.pad('wharf-lip-n', [30, 38, -18, -2], -0.8, { ground: 'cobble', rail: 'wall', face: 'wall' });
  P.pad('wharf-lip-s', [30, 38, 6, 22], -0.8, { ground: 'cobble', rail: 'wall', face: 'wall' });
  P.stair('wharf-steps', [30, 38, -2, 6], 'x', 0, -0.8);

  P.pad('dock-pad', [-20, 20, 30, 46], -3, { ground: 'paving', rail: 'balustrade', face: 'rock' });
  P.pad('dock-lip-w', [-20, -6, 22, 30], -3, { ground: 'paving', rail: 'balustrade', face: 'rock' });
  P.pad('dock-lip-e', [6, 20, 22, 30], -3, { ground: 'paving', rail: 'balustrade', face: 'rock' });
  P.stair('dock-steps', [-6, 6, 22, 30], 'z', 0, -3);

  // ==================================================================================
  // THE HALLS (every one the catalogue gives Goldmark), each in the manner its catalogue entry asks
  // ==================================================================================
  const STYLE = {
    // a columned hall under a gilded dome
    exchange: { large: ['asamoah'], roof: 'dome', arcade: 'column', windows: 'arch', palette: { roof: GILT, roofDark: NAVY_ROOF } },
    // a squat sandstone house: one storey, a hipped roof of navy slates, round arches
    countinghouse: { large: true, roof: 'hip', arcade: 'arch', windows: 'square', palette: { wall: 0xdcb870, wallLight: 0xecd294, wallDark: 0xb89450 } },
    // a timbered hall of oak and gold leaf with a long upper gallery
    guildhall: { large: ['mwangangi'], stair: 'left', roof: 'gable', arcade: 'post', windows: 'square', palette: { wall: PLASTER, wallLight: 0xf3e4bc, wallDark: 0x9a7a4a, roof: 0x5a3a22, roofDark: 0x3e2816 } },
    // a workshop under a saw-tooth studio loft, its posts hung with striped awnings
    launchyard: { large: ['zubiaurre'], roof: 'sawtooth', arcade: 'post', windows: 'square', palette: { roof: 0x3f5f8a, roofDark: 0x2a3d70 } },
  };
  const PLACING = {
    exchange: { x: -6.5, z: -31, face: 's' },
    countinghouse: { x: -52, z: -16, face: 'e' },
    guildhall: { x: 54, z: 2, face: 'w' },
    launchyard: { x: -70, z: 28, face: 'e' },
  };
  const H = {};
  for (const id of hallsOf('business')) {
    if (!PLACING[id]) throw new Error(`Goldmark: the catalogue gives it a hall "${id}" that business.js has no plot for`);
    H[id] = P.hall(id, PLACING[id], STYLE[id] ?? {});
  }
  for (const hall of Object.values(H)) {
    for (const R of Object.values(hall.rooms)) {
      const build = LABS[R.lab] ?? TOUCHES[R.id];
      if (build) build(R, rng, P);
    }
  }
  if (H.exchange) exchangeDress(P, H.exchange, clock);
  if (H.countinghouse) countingDress(P, H.countinghouse, rng);
  if (H.guildhall) guildDress(P, H.guildhall, rng);
  if (H.launchyard) launchDress(P, H.launchyard);

  // ==================================================================================
  // THE EXCHANGE SQUARE: the ticker column, the bull and the bear, the Buttonwood tree, the fountain
  // ==================================================================================
  tickerColumn(P, 0, -4);
  bullAndBear(P, -15, 15, -12);
  P.exhibit({ x: -15, z: -9.4, label: 'the bull and the bear', title: 'The Bull and the Bear', text: 'A bull market is one where prices climb; a bear market is one where they fall twenty percent or more from a high. One story says the names come from how each animal fights: a bull thrusts its horns up, a bear swipes its paws down. In 1989 the sculptor Arturo Di Modica left a bronze bull near the New York Stock Exchange overnight, uninvited, as a gift; it still stands a few blocks away.' });
  P.exhibit({ x: 0, z: -27.6, y: 2.4, label: 'the great clock', title: 'The Great Clock', text: 'Markets keep strict hours. The New York Stock Exchange opens at 9:30 in the morning and closes at 4:00 in the afternoon, Eastern time, and a bell rings at each. Prices that move overnight wait for the bell, which is why the first minutes of a trading day are often the busiest.' });

  // the Buttonwood tree, a ring of benches round it
  const bx = -19;
  const bz = 9;
  P.put(PR.tree({ kind: 'maple', rng, h: 9.5 }), { x: bx, z: bz, solid: false });
  P.solid(bx, bz, 0.7);
  for (let k = 0; k < 6; k++) {
    const a = (k / 6) * Math.PI * 2 + 0.3;
    P.put(PR.bench({ len: 1.3, color: pal.wood, rng }), { x: bx + Math.sin(a) * 1.9, z: bz + Math.cos(a) * 1.9, ry: a });
  }
  P.exhibit({ x: bx + 1.2, z: bz + 3.4, label: 'the Buttonwood tree', title: 'The Buttonwood Tree', text: 'On May 17, 1792, twenty-four stockbrokers met under a buttonwood tree on Wall Street in New York and signed a short agreement to trade only with one another and to charge a set fee. That paper is counted as the start of the New York Stock Exchange. A buttonwood is an American sycamore, the tree you see here.' });

  P.put(PR.fountain({ r: 3.2, tiers: 2, color: pal.wallLight, rng }), { x: 0, z: 11 });
  P.exhibit({ x: 0, z: 15.6, label: 'the fountain', title: 'The Wishing Fountain', text: 'Visitors throw well over a million euros a year into the Trevi Fountain in Rome. The city sweeps up the coins and gives them to a charity that uses them to feed people in need. Here, students toss a coin before an exam.' });
  for (const [x, z, ry] of [[-5.4, 11, -HALF], [5.4, 11, HALF], [0, 16.6, 0]]) P.put(PR.bench({ len: 1.8, back: true, color: pal.wood, rng }), { x, z, ry });

  // the bookcase under its awning, against the Exchange terrace's wall
  P.bookcase({ x: -22, z: -17.35, ry: 0 });
  P.put(PR.awning({ w: 3.2, d: 1.6, h: 2.6, colors: { primary: NAVY }, posts: true }), { x: -22, z: -17.7, solid: true });

  // trees, lamps, banners, flowers
  for (const [x, z] of [[19, 9], [-25, -12], [25, -12], [-25, 18], [25, 18]]) {
    P.put(PR.planter({ w: 2.0, d: 2.0, h: 0.5, plant: 'shrub', color: pal.wallDark, rng }), { x, z });
    P.put(PR.tree({ kind: 'maple', rng, h: 6.5 }), { x, z, y: 0.5, solid: false });
  }
  for (const [x, z] of [[-10, -15.5], [10, -15.5], [-25, 2], [25, 2], [-9, 20], [9, 20]]) P.put(PR.lampPost({ h: 3.4, arms: 2, color: IRON, rng }), { x, z });
  const guild = [[NAVY, GOLD], [0x7a2e2a, GOLD], [0x2f5a3c, 0xe8dcc0], [GOLD, NAVY], [0x4a2d6b, GOLD], [0x2a5a8a, 0xf0e6d2]];
  const devices = ['disc', 'chevron', 'stripe'];
  [[-28.4, -16.4], [28.4, -16.4], [-28.4, 20.4], [28.4, 20.4], [-13, -17.2], [13, -17.2]].forEach(([x, z], k) => {
    P.put(PR.bannerPole({ h: 5.2, w: 0.9, drop: 2.4, device: devices[k % 3], colors: { primary: guild[k][0], accent: guild[k][1] }, color: IRON }), { x, z, ry: z < 0 ? 0 : Math.PI });
  });
  for (const [x, z] of [[-9, 4], [9, 4]]) P.put(PR.flowerBed({ w: 4.2, d: 1.4, blooms: [0xe0b23a, 0x6a5ac8, 0xf2e8c8], rng }), { x, z });

  P.person({ id: 'business:runner', role: 'worker', x: -4, z: -16.2, facing: Math.PI - 0.3, woman: false, chore: 'tally', name: 'Ignatius', title: 'a runner from the Exchange', lines: ['I carry orders from the floor to the clerks. Twenty years ago this job was all paper. Now it is mostly slates and still all hurry.', 'The ticker never lies, but it is always a few seconds old. Old news is cheap news.'] });
  P.person({ id: 'business:coin', role: 'student', x: 3.9, z: 14.6, facing: Math.atan2(-3.9, -3.6), woman: true, chore: 'setdown', name: 'Pell', title: 'a student', lines: ['A coin in the fountain before every exam. It has not failed me yet. Also I study.', 'My accounting professor says that coin is an expense, not an investment.'] });

  // ==================================================================================
  // THE NORTH GARDEN: the reflecting canal, the globe of trade, clipped hedges, orange trees in tubs
  // ==================================================================================
  reflectingCanal(P, 0, -59.5, 24, 4.2, 2.4);
  P.put(PR.statue({ kind: 'globe', color: GILT, base: pal.wallLight }), { x: 0, z: -66.5 });
  for (const z of [-53, -70.5]) for (const s of [-1, 1]) P.put(PR.hedge({ len: 10, h: 1.0, rng }), { x: s * 9, z });
  for (const s of [-1, 1]) {
    P.put(PR.hedge({ len: 8, h: 1.0, rng }), { x: s * 16.5, z: -61.5, ry: HALF });
    for (const z of [-56, -66]) P.put(PR.planter({ w: 4, d: 1.6, h: 0.45, plant: 'flowers', color: pal.wallDark, rng }), { x: s * 23, z });
    for (const z of [-54.5, -61.5, -69]) {
      P.put(PR.planter({ w: 1.3, d: 1.3, h: 0.6, plant: 'shrub', color: pal.wallDark, rng }), { x: s * 31, z });
      P.put(PR.tree({ kind: 'orange', rng, h: 3.4 }), { x: s * 31, z, y: 3.0, solid: false });
    }
    for (const z of [-55, -64]) P.put(PR.bench({ len: 1.8, back: true, color: pal.wood, rng }), { x: s * 7, z, ry: s < 0 ? HALF : -HALF });
    P.put(PR.lampPost({ h: 3.3, color: IRON, rng }), { x: s * 13.5, z: -52 });
  }

  // ==================================================================================
  // THE BANK TERRACE: the vault tower and its open door, the orange court
  // ==================================================================================
  vaultTower(P, -73.2, -16, 1.2);
  P.exhibit({ x: -72.4, z: -8.6, label: 'the vault door', title: 'The Vault Door', text: 'A bank vault door can weigh twenty tons or more, yet it is hung so finely on its hinge that one person can swing it. Since the 1870s many have carried a time lock: clockwork inside the door that keeps it shut until a set hour, so not even the bank manager can open it at night.' });
  P.person({ id: 'business:banker', role: 'worker', x: -69.6, z: -9.6, facing: -2.3, woman: false, chore: 'oversee', name: 'Mr. Okonjo', title: 'the vault keeper', lines: ['Most of a bank’s money is not in here at all. It is loans: your deposit is lent to someone building a house.', 'That is why banks keep only a fraction in cash, and why a run on the bank is so frightening.'] });
  for (const x of [-76, -68, -60, -52, -44]) {
    for (const z of [-36, -28]) {
      if (x === -60 && z === -28) continue;
      P.put(PR.planter({ w: 1.4, d: 1.4, h: 0.6, plant: 'shrub', color: pal.wallDark, rng }), { x, z });
      P.put(PR.tree({ kind: 'orange', rng, h: 3.6 }), { x, z, y: 1.8, solid: false });
    }
  }
  P.put(PR.sundial({ h: 1.0, rng }), { x: -60, z: -29 });
  for (const [x, z, ry] of [[-64, -32, HALF], [-56, -32, -HALF]]) P.put(PR.bench({ len: 1.8, back: true, color: pal.wood, rng }), { x, z, ry });
  for (const [x, z] of [[-42, -24], [-79, -2.5]]) P.put(PR.lampPost({ h: 3.3, color: IRON, rng }), { x, z });

  // ==================================================================================
  // THE MARKET STREET: the Launch Yard's stalls in two rows, the pitch stage at its end
  // ==================================================================================
  const stallColors = [0xc8402a, NAVY, GOLD, 0x2f7a4a, 0xa83a6a];
  const wares = ['produce', 'cloth', 'books', 'cloth', 'produce'];
  const north = [-65.5, -61, -52, -47.5];
  const south = [-65.5, -61, -56.5, -52, -47.5];
  north.forEach((x, k) => P.put(PR.marketStall({ w: 2.4, wares: wares[k], colors: { primary: stallColors[k % 5] }, rng }), { x, z: 14.6, ry: 0 }));
  south.forEach((x, k) => P.put(PR.marketStall({ w: 2.4, wares: wares[(k + 2) % 5], colors: { primary: stallColors[(k + 2) % 5] }, rng }), { x, z: 35.4, ry: Math.PI }));
  for (const x of [-64, -56, -48]) P.put(PR.bunting({ len: 19, h: 3.4, posts: true, colors: { primary: GOLD, accent: NAVY }, rng }), { x, z: 25, ry: HALF, solid: false });
  // the pitch stage: a backdrop, a lectern, benches for the audience
  pitchStage(P, -41, 27, -0.65);
  for (const z of [24.2, 26.6, 29.0]) P.put(PR.bench({ len: 2.0, back: true, color: OAK, rng }), { x: -48.5, z, ry: HALF });
  P.exhibit({ x: -42.6, z: 23.4, y: -0.65, label: 'the pitch stage', title: 'The Garage', text: 'In 1939 Bill Hewlett and Dave Packard started their company in a one-car garage in Palo Alto, California, with $538. Their first product was an audio oscillator, and one early customer was Walt Disney’s studio. The garage is now a landmark, called the birthplace of Silicon Valley.' });
  P.person({ id: 'business:pitcher', role: 'performer', x: -40.6, z: 27.6, y: -0.65, facing: -HALF, woman: true, chore: 'oversee', name: 'Marisol', title: 'a student pitching', lines: ['My pitch: students waste forty minutes a day hunting for a quiet place to study. I rent out empty classrooms by the hour. Twelve people have paid so far.', 'The mentor said to lead with the twelve. Real customers beat big numbers on a slide.'] });
  P.person({ id: 'business:mentor', role: 'professor', x: -45.6, z: 21.8, facing: 0.9, woman: true, chore: 'oversee', name: 'Ms. Varga', title: 'a mentor from the Launch Yard', lines: ['I ask every founder the same thing: what will you learn this week, and what will it cost? Small, cheap tests beat big plans.', 'Profit is an opinion; cash is a fact. Watch the cash.'] });
  P.person({ id: 'business:stall-1', role: 'student', x: -61, z: 13.2, facing: 0, woman: true, chore: 'tally', name: 'Wren', title: 'a student selling preserves', lines: ['Jam at four dollars a jar. Three jars for ten moves twice as many. My margin is smaller and my profit is bigger.', 'I keep every receipt in a shoebox and enter them on Sundays. The shoebox is very full.'] });
  P.person({ id: 'business:stall-2', role: 'student', x: -52, z: 36.8, facing: Math.PI, woman: false, chore: 'setdown', name: 'Dario', title: 'a student selling used books', lines: ['I buy textbooks at the end of term and sell them at the start. Timing is the whole business.', 'Last term I had too many economics books. Supply and demand, it turns out, applies to me.'] });
  for (const [x, z] of [[-68, 10], [-45, 38]]) P.put(PR.lampPost({ h: 3.2, color: IRON, rng }), { x, z });

  // ==================================================================================
  // THE WHARF: the flags of many lands, the crane and its crates, the containers, the Boardroom Tower
  // ==================================================================================
  const lands = [[0x2a5a8a, 0xf0e6d2, 'cross'], [0xc8402a, GOLD, 'disc'], [0x2f7a4a, 0xf0e6d2, 'pales'], [GOLD, 0x1a1a1a, 'stripes'], [0xf0e6d2, 0xc8402a, 'quarters'], [NAVY, GOLD, 'band']];
  lands.forEach(([a, b, pattern], k) => P.put(PR.flagPole({ h: 7, w: 1.6, pattern, colors: { primary: a, accent: b }, color: IRON, stone: pal.wallDark }), { x: 50.4, z: -15 + k * 4.6, ry: -HALF }));
  P.exhibit({ x: 48.6, z: -1.2, label: 'the flags of many lands', title: 'The Flags of Many Lands', text: 'About eighty percent of the world’s trade by volume travels by sea. The ship carrying your phone, your shoes or your coffee most likely flew the flag of a country it never visits: owners often register ships wherever the fees and rules suit them, a practice called a flag of convenience.' });

  crane(P, 62, 21);
  P.exhibit({ x: 58.6, z: 17.6, label: 'the crane', title: 'The Loading Crane', text: 'Before shipping containers, cargo went aboard piece by piece — sacks, barrels and crates — and a ship could spend as long in port as at sea. Today a big port crane lifts a sealed container about every two minutes, straight from a truck to the ship.' });
  wharfGoods(P, rng);
  boardroomTower(P, 62.5, -29.5, -0.8);
  P.exhibit({ x: 62.5, z: -24.4, label: 'the Boardroom Tower', title: 'The Boardroom Tower', text: 'The Dutch East India Company, founded in 1602, was among the first companies to sell shares to the public, so anyone could own a piece of it. It was run by a board of seventeen directors, the Heeren XVII. Boards still work the same way: the owners elect directors to watch over the people who run the firm.' });
  P.person({ id: 'business:crane-hand', role: 'worker', x: 60.2, z: 18.2, facing: Math.atan2(1.8, 2.8), woman: false, chore: 'oversee', name: 'Brannock', title: 'the crane hand', lines: ['Lift slow, swing slow, set down slower. A dropped crate is the most expensive thing on the wharf.', 'Every crate here has a number. The number goes on the manifest before it goes on the ship.'] });
  P.person({ id: 'business:tally-clerk', role: 'worker', x: 53.2, z: 21.2, facing: HALF, chore: 'tally', woman: true, name: 'Fenna', title: 'the tally clerk', lines: ['Count in, count out. If the two numbers differ, something walked off or was never there.', 'Inventory is money sitting still. The less of it you need, the better your business runs.'] });
  for (const [x, z] of [[42, -20], [42, 18], [74, 26]]) P.put(PR.lampPost({ h: 3.4, color: IRON, rng }), { x, z });

  // ==================================================================================
  // THE DOCK, THE BRIDGES, THE COUNSELOR, THE JOB WALL, THE SIGNS, THE LOOK-OUTS
  // ==================================================================================
  P.dock({ x: 0, z: 46, face: 's' });
  P.bridge('west', { z: -6 });
  P.bridge('east', { z: 22 });
  P.advisor({ x: -7.5, z: 38.6, facing: 0.6 });
  jobWall(P, 12.5, 22.75, rng);
  P.exhibit({ x: 12.5, z: 24.8, y: -3, label: 'the job wall', title: 'The Job Wall', text: 'In a 2018 eye-tracking study by the job site Ladders, recruiters spent about seven seconds on a first look at each résumé. Put your strongest, plainest line at the top, and send a different version to each job.' });
  P.person({ id: 'business:job-hunter', role: 'student', x: 10.6, z: 25.2, y: -3, facing: Math.PI + 0.25, woman: false, chore: 'tally', name: 'Hamid', title: 'a student reading the job wall', lines: ['Internship at the Exchange, unpaid. Bookkeeper at the bakery, paid. I am applying to both and telling no one.', 'My advisor says to apply even if I meet only most of the list. Most of the list is what they expect.'] });
  for (const [x, z] of [[-17, 32], [17, 32]]) P.put(PR.lampPost({ h: 3.1, color: IRON, rng }), { x, z });
  for (const [x, z] of [[-7.2, 31], [7.2, 31]]) P.put(PR.bannerPole({ h: 5, w: 0.9, drop: 2.2, device: 'disc', colors: { primary: NAVY, accent: GOLD }, color: IRON }), { x, z, ry: Math.PI });

  const W = P.neighbors[0];
  const E = P.neighbors[1];
  P.sign({ x: -11.4, z: 33.2, ry: 0, title: 'Goldmark', lines: [`North: ${hallName('exchange')}`, `West: ${hallName('countinghouse')}`, `      and ${hallName('launchyard')}`, `East: ${hallName('guildhall')}`] });
  P.sign({ x: 13.6, z: -16.4, ry: 0, title: 'Up the steps', lines: [hallName('exchange'), 'The garden and the north look-out'] });
  P.sign({ x: -27.6, z: 5, ry: HALF, title: 'West', lines: [`Up: ${hallName('countinghouse')}`, `    the vault, the bridge to ${peakName(W)}`, `Down: ${hallName('launchyard')}`, '    and the market street'] });
  P.sign({ x: 27.6, z: 9.6, ry: -HALF, title: 'East, down to the wharf', lines: [hallName('guildhall'), 'The crane and the Boardroom Tower', `The bridge to ${peakName(E)}`] });
  P.sign({ x: -41.4, z: -13.6, ry: HALF, title: 'The bank terrace', lines: [hallName('countinghouse'), 'The vault tower', `West: the bridge to ${peakName(W)}`, `South, down: ${hallName('launchyard')}`] });
  P.sign({ x: -42.4, z: 9.6, ry: HALF, title: 'The market street', lines: [hallName('launchyard'), 'The student stalls', 'The pitch stage'] });
  P.sign({ x: 41.4, z: -6, ry: -HALF, title: 'The wharf', lines: [hallName('guildhall'), 'North: the Boardroom Tower', 'South: the crane', `East: the bridge to ${peakName(E)}`] });

  P.view({ id: 'north', label: 'look out over the fells', x: 0, z: -71.6, y: 2.4, at: [0, -30, -400], line: 'North, the Grimfells run on into snow and haze. Every pass between them was once somebody’s trade route.' });
  P.view({ id: 'west', label: 'look out to the west', x: -83.6, z: -36, y: 1.2, at: [-400, -50, -40], line: `West across the gulf stands ${peakName(W)}, gray granite and white marble: ${peakPlain(W) || 'the next peak'}.` });
  P.view({ id: 'east', label: 'look out to the east', x: 81.6, z: -2, y: -0.8, at: [400, -40, 40], line: `East, past the wharf, ${peakName(E)} rises in its scaffolding: ${peakPlain(E) || 'the next peak'}.` });
  P.view({ id: 'south', label: 'look out over the cloud', x: -17.6, z: 43.4, y: -3, at: [-60, -40, 400], line: 'Below lies the sea of cloud. The blimps come and go from it like ships into a harbor.' });
  P.view({ id: 'market', label: 'look out from the market', x: -83.6, z: 37.6, y: -1, at: [-400, -60, 260], line: 'From the end of the market street the whole ring of peaks curves away into the sun.' });

  // the places a man may be set down in (the test world's "at", the benches)
  P.place('square', 0, 0, 6, Math.PI);
  P.place('ticker', 0, 0, -0.4, Math.PI);
  P.place('fountain', 0, 0, 15.6, Math.PI);
  P.place('buttonwood', bx + 1.2, 0, bz + 3.6, Math.PI);
  P.place('bull', -15, 0, -9.4, Math.PI);
  P.place('exchange-steps', 0, 2.4, -27.4, Math.PI);
  P.place('garden', 0, 2.4, -55, Math.PI);
  P.place('bank', -44, 1.2, -6, -HALF);
  P.place('vault-door', -72.4, 1.2, -8.6, Math.PI);
  P.place('orange-court', -60, 1.2, -32, Math.PI);
  P.place('market', -42, -1, 16, -HALF);
  P.place('stage', -46.6, -1, 27, HALF);
  P.place('wharf', 44, -0.8, 2, HALF);
  P.place('crane', 50.5, -0.8, 21.5, HALF);
  P.place('flags', 48.6, -0.8, -1.2, HALF);
  P.place('boardroom-tower', 62.5, -0.8, -24.2, Math.PI);
  P.place('job-wall', 12.5, -3, 24.8, Math.PI);

  return P.finish();
}

// ======================================================================================
// THE HALLS' OWN DRESS — each in its hall's frame (H.group: x along the front, z out of the front, the hall's
// floor at y 0), baked with its walls
// ======================================================================================

// The Exchange: a clock gable over the front of the domed block (its hands keep the real hour), the brass price
// board glowing on the trading floor's roof, gilt balls on the parapet's corners
function exchangeDress(P, X, clock) {
  const pal = P.palette;
  const plan = X.plan;
  const up = plan.upper ?? [-plan.L / 2, plan.L / 2];
  const cx = (up[0] + up[1]) / 2;
  const top = plan.top + 0.3; // the roof slab's top over the domed block
  const g = new THREE.Group();
  // the clock gable: a tablet of dressed stone on the front parapet, a pediment over it
  const cy = top + 1.7;
  add(g, box(3.6, 3.2, 0.6), pal.wallLight, { x: cx, y: top + 1.6, z: -0.5 });
  add(g, box(3.9, 0.22, 0.75), pal.wallDark, { x: cx, y: top + 0.11, z: -0.5 });
  add(g, box(3.9, 0.2, 0.75), pal.wallDark, { x: cx, y: top + 3.25, z: -0.5 });
  add(g, hull([[cx - 1.95, top + 3.35, -0.12], [cx + 1.95, top + 3.35, -0.12], [cx, top + 4.4, -0.12], [cx - 1.95, top + 3.35, -0.85], [cx + 1.95, top + 3.35, -0.85], [cx, top + 4.4, -0.85]]), NAVY_ROOF);
  add(g, ball(0.22, 8, 6), GILT, { x: cx, y: top + 4.6, z: -0.48 });
  add(g, cyl(1.18, 1.18, 0.08, 24), PAPER, { x: cx, y: cy, z: -0.17, rx: HALF });
  add(g, hoop(1.2, 0.08, 28, 6), GILT, { x: cx, y: cy, z: -0.14 });
  for (let k = 0; k < 12; k++) {
    const a = (k / 12) * Math.PI * 2;
    add(g, box(k % 3 ? 0.06 : 0.1, k % 3 ? 0.16 : 0.26, 0.02), 0x1a1a22, { x: cx + Math.sin(a) * 0.98, y: cy + Math.cos(a) * 0.98, z: -0.12, rz: -a, shadow: false });
  }
  // the price board on the trading floor's roof, toward the square
  const wing = plan.sx > 0 ? [-plan.L / 2, up[0]] : [up[1], plan.L / 2];
  const wx = (wing[0] + wing[1]) / 2;
  const ww = Math.min(9.5, wing[1] - wing[0] - 1.6);
  if (ww > 3) {
    const by = 4.3;
    for (const s of [-1, 1]) add(g, box(0.2, 2.9, 0.2), BRASS, { x: wx + s * (ww / 2 - 0.3), y: by + 1.45, z: -2.0 });
    add(g, box(ww, 2.3, 0.16), 0x16181c, { x: wx, y: by + 1.65, z: -1.86 });
    add(g, box(ww + 0.2, 0.14, 0.24), BRASS, { x: wx, y: by + 2.86, z: -1.84 });
    add(g, box(ww + 0.2, 0.14, 0.24), BRASS, { x: wx, y: by + 0.44, z: -1.84 });
    const rng = P.rng;
    const cols = Math.floor(ww / 1.5);
    for (let c = 0; c < cols; c++) {
      for (let r = 0; r < 4; r++) {
        const x = wx - ww / 2 + 0.75 + c * ((ww - 0.6) / cols);
        const y = by + 2.5 - r * 0.46;
        lit(g, box(0.5, 0.16, 0.02), GLOW_AMBER, { x: x - 0.2, y, z: -1.77 });
        lit(g, box(0.42, 0.16, 0.02), rng() < 0.6 ? GLOW_GREEN : GLOW_RED, { x: x + 0.36, y, z: -1.77 });
      }
    }
    g.add(halo(GLOW_AMBER, Math.min(ww, 7), { x: wx, y: by + 1.65, z: -1.3, opacity: 0.16 }));
  }
  // gilt balls on the domed block's parapet corners
  const rr = plan.roofRect;
  for (const x of [rr.x0 + 0.3, rr.x1 - 0.3]) for (const z of [rr.z0 + 0.3, rr.z1 - 0.3]) add(g, ball(0.3, 8, 6), GILT, { x, y: top + 1.2, z });
  X.group.add(g);

  // the hands: a live group in the world, before the dial
  const at = X.frame.pt(cx, -0.04);
  const hands = new THREE.Group();
  const hour = new THREE.Group();
  const minute = new THREE.Group();
  add(hour, box(0.12, 0.62, 0.04), 0x1a1a22, { y: 0.27 });
  add(minute, box(0.08, 0.95, 0.04), 0x1a1a22, { y: 0.42, z: 0.03 });
  add(hands, ball(0.09, 8, 6), GILT, {});
  hands.add(hour, minute);
  P.live(hands, { x: at.x, y: X.y + cy, z: at.z, ry: X.frame.facing(0) });
  let last = -1;
  P.animate(() => {
    const d = clock();
    const m = d.getMinutes() + d.getSeconds() / 60;
    if (Math.abs(m - last) < 0.05) return;
    last = m;
    const h = (d.getHours() % 12) + m / 60;
    minute.rotation.z = -(m / 60) * Math.PI * 2;
    hour.rotation.z = -(h / 12) * Math.PI * 2;
  });
}

// The Counting House: the frieze of abacus beads along its front over the door, gold shutters at its windows
function countingDress(P, C, rng) {
  const plan = C.plan;
  const g = new THREE.Group();
  const L = plan.L;
  // the frieze: an oak band at the eaves, five brass rods of beads counted out along it
  const fy = 4.05;
  const fz = -0.42;
  add(g, box(L + 0.6, 0.86, 0.12), OAK_DARK, { y: fy + 0.43, z: fz - 0.08 });
  add(g, box(L + 0.8, 0.1, 0.22), GILT, { y: fy + 0.9, z: fz - 0.04 });
  add(g, box(L + 0.8, 0.08, 0.2), GILT, { y: fy - 0.02, z: fz - 0.04 });
  const bead = box(0.09, 0.11, 0.11);
  const beadColors = [0xb83a2a, 0xe8dcc0, NAVY, GOLD, 0x2f5a3c];
  for (let r = 0; r < 5; r++) {
    const y = fy + 0.12 + r * 0.155;
    add(g, box(L + 0.4, 0.014, 0.014), BRASS, { y, z: fz + 0.02, shadow: false });
    for (let b = 0; b < 4; b++) {
      // groups of ten beads, some counted to the left
      const x0 = -L / 2 + 0.6 + b * (L / 4);
      const n = Math.floor(rng() * 10);
      for (let k = 0; k < 10; k++) {
        const x = k < n ? x0 + k * 0.11 : x0 + L / 4 - 1.6 + k * 0.11;
        add(g, bead, beadColors[r], { x, y, z: fz + 0.02, rz: HALF, shadow: false });
      }
    }
  }
  // gold shutters: folded open against the wall either side of every window, back and front
  const shutter = (x, z, y, out) => {
    add(g, box(0.62, 1.9, 0.05), GILT, { x, y, z: z + out * 0.04 });
    for (let k = 0; k < 5; k++) add(g, box(0.5, 0.03, 0.02), tone(GILT, 0.8), { x, y: y - 0.7 + k * 0.35, z: z + out * 0.07, shadow: false });
  };
  for (const r of plan.rooms) {
    const n = r.w > 10 ? 5 : 3;
    for (let k = 0; k < n; k++) {
      const lx = r.a0 + (r.w * (k + 0.5)) / n;
      for (const s of [-1, 1]) shutter(lx + s * 0.98, plan.zBack - 0.25, 0.3 + 1.0 + 0.93, -1);
    }
    for (const lx of r.w > 10 ? [r.a0 + 4.6, r.a0 + 7.9] : [r.a0 + 4.6]) for (const s of [-1, 1]) shutter(lx + s * 0.98, plan.zFront + 0.25, 0.3 + 1.0 + 0.93, 1);
  }
  C.group.add(g);
}

// The Guild Hall: oak framing on its upper storey (posts, rails and braces between the windows), great loading
// doors on its blank ground-floor bay, gilt finials on the gables, a gilded ridge
function guildDress(P, G, rng) {
  const plan = G.plan;
  const L = plan.L;
  const g = new THREE.Group();
  const y0 = 4.3;
  const y1 = plan.top;
  const frameFace = (axis, at, out, from, to, windows) => {
    // posts at each window's jambs and the ends; braces crossing the wide panels; rails at the sill and the head
    const posts = new Set([from, to]);
    for (const w of windows) {
      posts.add(w - 0.8);
      posts.add(w + 0.8);
    }
    const list = [...posts].filter((p) => p >= from - 1e-6 && p <= to + 1e-6).sort((a, b) => a - b);
    const put = (a, y, len, h, rz = 0) => {
      if (axis === 'x') add(g, box(len, h, 0.1), OAK_DARK, { x: a, y, z: at + out * 0.06, rz, shadow: false });
      else add(g, box(0.1, h, len), OAK_DARK, { x: at + out * 0.06, y, z: a, rx: rz, shadow: false });
    };
    for (const a of list) put(a, (y0 + y1) / 2, 0.18, y1 - y0, 0);
    put((from + to) / 2, y0 + 0.9, to - from, 0.16);
    put((from + to) / 2, y1 - 0.45, to - from, 0.16);
    put((from + to) / 2, y1 - 0.08, to - from, 0.18);
    for (let i = 0; i < list.length - 1; i++) {
      const a0 = list[i];
      const a1 = list[i + 1];
      const span = a1 - a0;
      if (span < 1.3) continue;
      if (windows.some((w) => w > a0 && w < a1)) continue;
      const h = y1 - 0.45 - (y0 + 0.9);
      const ang = Math.atan2(h, span);
      const len = Math.hypot(span, h);
      put((a0 + a1) / 2, (y0 + 0.9 + y1 - 0.45) / 2, len, 0.12, axis === 'x' ? ang : -ang);
      put((a0 + a1) / 2, (y0 + 0.9 + y1 - 0.45) / 2, len, 0.12, axis === 'x' ? -ang : ang);
    }
  };
  const winsOf = (floor) => {
    const list = [];
    for (const r of plan.rooms.filter((q) => q.floor === floor)) {
      const n = r.w > 10 ? 5 : 3;
      for (let k = 0; k < n; k++) list.push(r.a0 + (r.w * (k + 0.5)) / n);
    }
    return list;
  };
  const frontWins = [];
  for (const r of plan.rooms.filter((q) => q.floor === 1)) for (const lx of r.w > 10 ? [r.a0 + 4.6, r.a0 + 7.9] : [r.a0 + 4.6]) frontWins.push(lx);
  const up = plan.upper ?? [-L / 2, L / 2];
  frameFace('x', plan.zBack - 0.25, -1, up[0] - 0.25, up[1] + 0.25, winsOf(1));
  frameFace('x', plan.zFront + 0.25, 1, up[0] - 0.25, up[1] + 0.25, [...frontWins, ...plan.rooms.filter((q) => q.floor === 1).map((r) => r.a0 + 1.9)]);
  // the end away from the stair has no windows upstairs: framed whole
  const farEnd = plan.sx > 0 ? up[0] - 0.25 : up[1] + 0.25;
  frameFace('z', farEnd, plan.sx > 0 ? -1 : 1, plan.zBack - 0.25, plan.zFront + 0.25, []);
  // the loading doors in the blank bay of the ground floor
  const rooms0 = plan.rooms.filter((q) => q.floor === 0);
  const a0 = Math.min(...rooms0.map((r) => r.a0));
  const a1 = Math.max(...rooms0.map((r) => r.a1));
  const blank = plan.sx > 0 ? [-L / 2, a0] : [a1, L / 2];
  if (blank[1] - blank[0] > 4) {
    const dx = (blank[0] + blank[1]) / 2;
    const zf = plan.zFront + 0.27;
    add(g, box(3.4, 3.3, 0.12), OAK_DARK, { x: dx, y: 0.3 + 1.65, z: zf });
    for (const s of [-1, 1]) {
      add(g, box(1.55, 3.1, 0.08), OAK, { x: dx + s * 0.8, y: 0.3 + 1.55, z: zf + 0.08 });
      add(g, box(1.4, 0.12, 0.05), OAK_DARK, { x: dx + s * 0.8, y: 0.3 + 1.55, z: zf + 0.13, rz: s * 1.1, shadow: false });
      for (const yy of [0.8, 2.4]) add(g, box(1.5, 0.12, 0.05), IRON, { x: dx + s * 0.8, y: 0.3 + yy, z: zf + 0.13, shadow: false });
    }
    add(g, box(3.6, 0.3, 0.3), GILT, { x: dx, y: 3.75, z: zf + 0.1 });
    // and further along the blank bay, a painted board of the Guild's crafts
    const px = dx + (blank[1] - dx > 3.5 ? 3.4 : -3.4);
    add(g, box(1.8, 1.2, 0.06), NAVY, { x: px, y: 2.2, z: zf + 0.04 });
    add(g, box(1.9, 1.3, 0.04), GILT, { x: px, y: 2.2, z: zf + 0.01 });
    add(g, cyl(0.32, 0.32, 0.04, 12), GILT, { x: px, y: 2.2, z: zf + 0.08, rx: HALF });
  }
  // gilt finials at the gable peaks and the gilded ridge
  const rr = plan.roofRect;
  const zm = (rr.z0 + rr.z1) / 2;
  const ridge = rr.y + ((rr.z1 - rr.z0) / 2) * 0.62;
  for (const x of [rr.x0 + 0.5, rr.x1 - 0.5]) {
    add(g, cyl(0.06, 0.1, 1.2, 6), GILT, { x, y: ridge + 0.6, z: zm });
    add(g, ball(0.22, 8, 6), GILT, { x, y: ridge + 1.3, z: zm });
  }
  add(g, box(rr.x1 - rr.x0 - 0.6, 0.12, 0.38), GILT, { y: ridge + 0.22, z: zm });
  G.group.add(g);
}

// The Launch Yard: striped awnings hung along its posts, each a different college colour, and an A-board
function launchDress(P, Y) {
  const plan = Y.plan;
  const xl = -plan.L / 2 - 0.25;
  const xr = plan.L / 2 + 0.25;
  const n = Math.max(1, Math.round((xr - xl - 0.8) / 3.6));
  const colors = [0xc8402a, NAVY, GOLD, 0x2f7a4a, 0xa83a6a];
  for (let k = 0; k < n; k++) {
    const a = xl + 0.4 + ((xr - xl - 0.8) * (k + 0.5)) / n;
    const aw = PR.awning({ w: (xr - xl - 0.8) / n - 0.1, d: 1.5, h: 2.75, rise: 0.4, posts: false, colors: { primary: colors[k % colors.length] } });
    aw.position.set(a, 0, -0.85);
    Y.group.add(aw);
  }
}

// ======================================================================================
// OUT OF DOORS — the moving things and the landmarks
// ======================================================================================

// The ticker column: a fluted column on an eight-sided plinth; round its head a drum of prices that turns
// (green for up, red for down, amber for the names), and over it a gold coin turning slowly on its edge.
function tickerColumn(P, x, z) {
  const Y = P.groundAt(x, z);
  const pal = P.palette;
  const g = new THREE.Group();
  add(g, cyl(1.6, 1.75, 0.5, 8), pal.wallDark, { y: 0.25 });
  add(g, cyl(1.35, 1.45, 0.6, 8), pal.wallLight, { y: 0.8 });
  add(g, cyl(0.5, 0.58, 5.2, 12), pal.wallLight, { y: 3.7 });
  for (let k = 0; k < 12; k++) {
    const a = (k / 12) * Math.PI * 2;
    add(g, box(0.06, 4.9, 0.06), pal.wall, { x: Math.sin(a) * 0.52, y: 3.7, z: Math.cos(a) * 0.52, shadow: false });
  }
  add(g, cyl(1.05, 1.05, 0.25, 16), BRASS, { y: 6.15 });
  add(g, cyl(1.05, 1.05, 0.25, 16), BRASS, { y: 7.35 });
  add(g, cyl(0.98, 0.98, 1.0, 16), 0x16181c, { y: 6.75 });
  add(g, cyl(0.7, 0.9, 0.4, 12), pal.wallLight, { y: 7.7 });
  g.position.set(x, Y, z);
  P.g.add(g);
  P.solid(x, z, 1.8, { y1: Y + 2.2 });

  // the drum: tiles of light in three colours, each colour one merged mesh
  const drum = new THREE.Group();
  const rand = P.rng;
  const parts = { [GLOW_AMBER]: [], [GLOW_GREEN]: [], [GLOW_RED]: [] };
  const N = 18;
  for (let k = 0; k < N; k++) {
    const a = (k / N) * Math.PI * 2;
    for (let r = 0; r < 2; r++) {
      const up = rand() < 0.6;
      const pieces = [[GLOW_AMBER, 0.2, 0.0], [up ? GLOW_GREEN : GLOW_RED, 0.12, 0.12]];
      for (const [color, w, off] of pieces) {
        const geo = box(w, 0.16, 0.02);
        const m = new THREE.Mesh(geo);
        const aa = a + off;
        m.position.set(Math.sin(aa) * 1.0, 6.95 - r * 0.38, Math.cos(aa) * 1.0);
        m.rotation.y = aa;
        m.updateMatrix();
        parts[color].push(geo.clone().applyMatrix4(m.matrix).toNonIndexed());
      }
    }
  }
  for (const [color, list] of Object.entries(parts)) if (list.length) drum.add(glowing(mergeGeometries(list), Number(color)));
  P.live(drum, { x, y: Y, z });
  // the coin
  const coin = new THREE.Group();
  add(coin, cyl(0.75, 0.75, 0.14, 20), GOLD, { rx: HALF });
  add(coin, hoop(0.68, 0.04, 20, 4), tone(GOLD, 0.8), { z: 0.08 });
  add(coin, hoop(0.68, 0.04, 20, 4), tone(GOLD, 0.8), { z: -0.08 });
  add(coin, box(0.18, 0.7, 0.18), tone(GOLD, 0.85), {});
  P.live(coin, { x, y: Y + 8.85, z });
  P.animate((dt) => {
    drum.rotation.y += dt * 0.12;
    coin.rotation.y -= dt * 0.45;
  });
}

// The bull and the bear, in bronze on their plinths, squared off across the foot of the Exchange steps
function bullAndBear(P, xBull, xBear, z) {
  const Y = P.groundAt(xBull, z);
  const pal = P.palette;
  const plinth = (g) => {
    add(g, box(3.6, 0.7, 1.8), pal.wallDark, { y: 0.35 });
    add(g, box(3.4, 0.12, 1.6), pal.wallLight, { y: 0.76 });
  };
  // the bull: head down, horns forward, tail up — built along +x (it faces +x)
  const bull = new THREE.Group();
  plinth(bull);
  const b = 0.82;
  bull.add(mesh(hull([[-1.3, b + 0.75, -0.42], [-1.3, b + 0.75, 0.42], [-1.4, b + 1.25, 0], [-0.2, b + 0.7, -0.5], [-0.2, b + 0.7, 0.5], [0.4, b + 1.6, 0], [0.6, b + 0.75, -0.48], [0.6, b + 0.75, 0.48], [0.8, b + 1.45, -0.3], [0.8, b + 1.45, 0.3], [-0.9, b + 1.3, -0.3], [-0.9, b + 1.3, 0.3]]), BRONZE));
  bull.add(mesh(hull([[0.8, b + 1.35, -0.26], [0.8, b + 1.35, 0.26], [0.8, b + 0.85, -0.24], [0.8, b + 0.85, 0.24], [1.45, b + 0.85, -0.2], [1.45, b + 0.85, 0.2], [1.55, b + 0.55, 0], [1.25, b + 1.1, 0]]), BRONZE_DARK));
  for (const s of [-1, 1]) {
    bull.add(mesh(new THREE.ConeGeometry(0.07, 0.6, 5), 0xc8b07a, { x: 1.35, y: b + 1.28, z: s * 0.36, rx: s * 1.0, rz: -0.6 }));
    bull.add(mesh(box(0.14, 0.75, 0.16), BRONZE_DARK, { x: 0.45, y: b + 0.38, z: s * 0.32, rz: -0.35 }));
    bull.add(mesh(box(0.14, 0.75, 0.16), BRONZE_DARK, { x: -1.0, y: b + 0.38, z: s * 0.3, rz: 0.3 }));
  }
  bull.add(mesh(box(0.06, 0.7, 0.06), BRONZE_DARK, { x: -1.55, y: b + 1.45, rz: 0.8 }));
  bull.position.set(xBull, Y, z);
  bull.rotation.y = 0;
  P.g.add(bull);
  // the bear: low and heavy, a paw raised to swipe (it faces −x)
  const bear = new THREE.Group();
  plinth(bear);
  bear.add(mesh(hull([[-0.9, b + 0.5, -0.5], [-0.9, b + 0.5, 0.5], [0.9, b + 0.5, -0.5], [0.9, b + 0.5, 0.5], [-0.7, b + 1.3, -0.35], [-0.7, b + 1.3, 0.35], [0.7, b + 1.35, -0.4], [0.7, b + 1.35, 0.4], [0.1, b + 1.55, 0], [1.05, b + 0.95, 0]]), BRONZE));
  bear.add(mesh(hull([[-0.75, b + 1.3, -0.3], [-0.75, b + 1.3, 0.3], [-0.8, b + 0.85, -0.3], [-0.8, b + 0.85, 0.3], [-1.45, b + 0.95, -0.2], [-1.45, b + 0.95, 0.2], [-1.6, b + 0.85, 0], [-1.25, b + 1.25, 0]]), BRONZE_DARK));
  for (const s of [-1, 1]) {
    bear.add(mesh(ball(0.1, 6, 4), BRONZE_DARK, { x: -1.15, y: b + 1.32, z: s * 0.2 }));
    bear.add(mesh(box(0.24, 0.55, 0.26), BRONZE_DARK, { x: 0.6, y: b + 0.28, z: s * 0.3 }));
  }
  bear.add(mesh(box(0.24, 0.55, 0.26), BRONZE_DARK, { x: -0.6, y: b + 0.28, z: 0.3 }));
  bear.add(mesh(box(0.22, 0.6, 0.24), BRONZE_DARK, { x: -0.95, y: b + 0.85, z: -0.35, rz: 1.0 }));
  bear.position.set(xBear, Y, z);
  bear.rotation.y = Math.PI;
  P.g.add(bear);
  for (const xx of [xBull, xBear]) P.block([xx - 1.85, xx + 1.85, z - 0.95, z + 0.95], { y0: Y - 0.3, y1: Y + 2.4 });
}

// A long reflecting canal in a stone kerb (its water is not walked: the kerb's collider stands a man high)
function reflectingCanal(P, x, z, len, w, y) {
  const pal = P.palette;
  const g = new THREE.Group();
  add(g, box(len, 0.12, w), 0x3f7f9a, { y: 0.12, shadow: false });
  add(g, box(len - 0.3, 0.02, w - 0.3), 0x6fb8c8, { y: 0.19, shadow: false });
  for (const s of [-1, 1]) {
    add(g, box(len + 0.6, 0.4, 0.3), pal.wallLight, { y: 0.2, z: s * (w / 2 + 0.15) });
    add(g, box(0.3, 0.4, w), pal.wallLight, { x: s * (len / 2 + 0.15), y: 0.2 });
  }
  for (const s of [-1, 1]) {
    add(g, cyl(0.25, 0.3, 0.5, 8), pal.wallDark, { x: s * (len / 2 + 0.15), y: 0.45 });
    add(g, ball(0.3, 8, 6), GILT, { x: s * (len / 2 + 0.15), y: 0.95 });
  }
  g.position.set(x, y, z);
  P.g.add(g);
  P.block([x - len / 2 - 0.3, x + len / 2 + 0.3, z - w / 2 - 0.3, z + w / 2 + 0.3], { y0: y - 0.3, y1: y + 1.75 });
}

// The vault tower behind the Counting House: a squat round keep of rusticated golden stone, battlemented,
// a gilt dome on its top; on its south face the great round door, swung open, its wheel turning now and then
function vaultTower(P, x, z, y) {
  const pal = P.palette;
  const R = 4.3;
  const Ht = 8.6;
  const g = new THREE.Group();
  add(g, cyl(R + 0.25, R + 0.4, 0.8, 18), pal.wallDark, { y: 0.4 });
  add(g, cyl(R, R, Ht, 18), pal.wall, { y: Ht / 2 });
  for (const h of [2.2, 4.4, 6.6]) add(g, cyl(R + 0.08, R + 0.08, 0.22, 18), pal.wallLight, { y: h });
  add(g, cyl(R + 0.35, R + 0.35, 0.4, 18), pal.wallLight, { y: Ht + 0.2 });
  for (let k = 0; k < 12; k++) {
    const a = (k / 12) * Math.PI * 2;
    add(g, box(1.1, 0.9, 0.5), pal.wallLight, { x: Math.sin(a) * (R + 0.1), y: Ht + 0.85, z: Math.cos(a) * (R + 0.1), ry: a });
  }
  for (let k = 0; k < 6; k++) {
    const a = (k / 6) * Math.PI * 2 + 0.5;
    add(g, box(0.18, 1.1, 0.1), pal.deep, { x: Math.sin(a) * (R + 0.02), y: 5.5, z: Math.cos(a) * (R + 0.02), ry: a, shadow: false });
  }
  add(g, cyl(2.4, 2.6, 0.6, 16), pal.wallLight, { y: Ht + 0.6 });
  add(g, new THREE.SphereGeometry(2.3, 16, 6, 0, Math.PI * 2, 0, HALF), GILT, { y: Ht + 0.9 });
  add(g, cyl(0.12, 0.2, 1.0, 6), GILT, { y: Ht + 3.6 });
  add(g, ball(0.3, 8, 6), GILT, { y: Ht + 4.2 });
  // the doorway on the south face: a steel frame, the dark within, gold glimpsed
  const dz = R - 0.05;
  add(g, box(3.6, 3.6, 0.5), pal.wallLight, { y: 1.85, z: dz - 0.1 });
  add(g, cyl(1.42, 1.42, 0.12, 22), 0x101216, { y: 1.75, z: dz + 0.12, rx: HALF });
  add(g, hoop(1.45, 0.14, 26, 6), STEEL, { y: 1.75, z: dz + 0.18 });
  for (const yy of [1.1, 1.75, 2.4]) add(g, box(2.2, 0.04, 0.06), STEEL, { y: yy, z: dz + 0.2, shadow: false });
  for (let k = 0; k < 7; k++) add(g, box(0.26, 0.09, 0.08), GOLD, { x: -0.6 + (k % 4) * 0.36 + (k > 3 ? 0.18 : 0), y: 1.16 + (k > 3 ? 0.09 : 0), z: dz + 0.2, shadow: false });
  g.position.set(x, y, z);
  P.g.add(g);
  P.solid(x, z, R + 0.45, { y0: y - 0.3, y1: y + Ht + 1.5 });
  P.block([x - 3.0, x + 3.0, z - 3.0, z + 3.0], { y0: y - 0.3, y1: y + Ht + 1.5, sight: true });
  P.block([x - 1.8, x + 1.8, z + R - 0.4, z + R + 0.25], { y0: y - 0.3, y1: y + 3.7 });

  // the leaf: hinged on the doorway's west side and swung out past square
  const hx = x - 1.55;
  const hz = z + R + 0.3;
  const leaf = new THREE.Group();
  add(leaf, cyl(1.38, 1.38, 0.55, 22), STEEL, { x: 1.45, rx: HALF });
  add(leaf, hoop(1.38, 0.07, 26, 4), tone(STEEL, 1.15), { x: 1.45, z: 0.3 });
  for (let k = 0; k < 12; k++) {
    const a = (k / 12) * Math.PI * 2;
    add(leaf, cyl(0.06, 0.06, 0.4, 6), 0xd8d8d0, { x: 1.45 + Math.cos(a) * 1.38, y: Math.sin(a) * 1.38, rz: a + HALF, shadow: false });
  }
  add(leaf, box(0.95, 0.4, 0.14), BRASS, { x: 1.45, y: -0.5, z: -0.32 });
  add(leaf, box(0.3, 3.0, 0.3), tone(STEEL, 0.75), { y: 0 });
  const wheel = new THREE.Group();
  wheel.position.set(1.45, 0, 0.4);
  add(wheel, hoop(0.45, 0.05, 16, 4), BRASS, {});
  for (let k = 0; k < 3; k++) add(wheel, box(0.9, 0.06, 0.06), BRASS, { rz: (k * Math.PI) / 3 });
  add(wheel, cyl(0.1, 0.1, 0.12, 8), BRASS, { rx: HALF });
  leaf.add(wheel);
  P.live(leaf, { x: hx, y: y + 1.75, z: hz, ry: -1.95 });
  // (the leaf's own footprint: from the hinge out along its turned length)
  const ax = Math.cos(-1.95);
  const az = -Math.sin(-1.95);
  for (const t of [0.6, 1.45, 2.3]) P.solid(hx + ax * t, hz + az * t, 0.45, { y0: y - 0.3, y1: y + 3.4 });
  let spin = 0;
  P.animate((dt, t) => {
    const c = t % 12;
    if (c < 2.5) spin += dt * 1.4;
    wheel.rotation.z = spin;
  });
}

// The pitch stage of the market street: a backdrop of navy and gold on posts, a lectern, two lanterns
function pitchStage(P, x, z, y) {
  const g = new THREE.Group();
  for (const s of [-1, 1]) add(g, box(0.18, 3.6, 0.18), OAK_DARK, { x: 2.2, y: 1.8, z: s * 3.6 });
  add(g, box(0.12, 2.4, 7.0), NAVY, { x: 2.3, y: 2.0 });
  add(g, box(0.14, 0.3, 7.2), GILT, { x: 2.28, y: 3.3 });
  add(g, cyl(0.7, 0.7, 0.06, 16), GILT, { x: 2.22, y: 2.1, rz: HALF });
  add(g, box(0.06, 0.9, 0.15), NAVY, { x: 2.18, y: 2.1 });
  add(g, box(0.2, 0.06, 7.2), OAK, { x: 2.3, y: 3.62 });
  g.position.set(x, y, z);
  P.g.add(g);
  P.block([x + 2.05, x + 2.45, z - 3.8, z + 3.8], { y0: y - 0.3, y1: y + 2.4 });
  P.put(PR.podium({ w: 0.9, color: NAVY }), { x: x + 0.4, z: z - 1.4, y, ry: -HALF });
  for (const s of [-1, 1]) P.put(PR.lantern({ h: 1.6 }), { x: x + 1.6, z: z + s * 3.0, y, solid: false });
}

// The crane at the wharf's south end: a timber mast on a stone foot, a jib on its turntable, the counterweight,
// the rope and a crate on the hook — the jib slews between the cart and the crate stack, lowering at each end
function crane(P, x, z) {
  const Y = P.groundAt(x, z);
  const base = new THREE.Group();
  add(base, box(2.4, 0.7, 2.4), P.palette.wallDark, { y: 0.35 });
  add(base, box(0.6, 9.0, 0.6), OAK, { y: 5.0 });
  for (const s of [-1, 1]) {
    add(base, box(0.18, 3.8, 0.18), OAK_DARK, { x: s * 0.9, y: 2.2, rz: s * 0.3 });
    add(base, box(0.18, 3.8, 0.18), OAK_DARK, { z: s * 0.9, y: 2.2, rx: -s * 0.3 });
  }
  for (const h of [3, 6]) add(base, box(0.7, 0.12, 0.7), IRON, { y: h });
  add(base, cyl(0.7, 0.7, 0.3, 12), IRON, { y: 9.55 });
  base.position.set(x, Y, z);
  P.g.add(base);
  P.solid(x, z, 1.35, { y1: Y + 10 });

  // the slewing top: jib, ties, counterweight, rope, hook and crate
  const slew = new THREE.Group();
  const J = 7.2;
  add(slew, cyl(0.6, 0.6, 0.4, 12), OAK_DARK, { y: 0.2 });
  add(slew, box(0.5, 2.6, 0.5), OAK, { y: 1.5 });
  add(slew, box(J, 0.32, 0.32), OAK, { x: J / 2, y: 0.9, rz: 0.12 });
  add(slew, box(J, 0.16, 0.16), OAK_DARK, { x: J / 2, y: 2.0, rz: -0.18 });
  for (let k = 1; k < 6; k++) add(slew, box(0.1, 1.2 - k * 0.15, 0.1), OAK_DARK, { x: (k * J) / 6, y: 1.45 + k * 0.02 - k * 0.06, rz: 0.4 });
  add(slew, box(2.6, 0.28, 0.28), OAK, { x: -1.3, y: 0.9 });
  add(slew, box(1.2, 1.0, 1.0), 0x6a6a68, { x: -2.3, y: 0.6 });
  add(slew, cyl(0.25, 0.25, 0.4, 10), GILT, { x: J - 0.1, y: 1.38, rx: HALF });
  const hoist = new THREE.Group();
  hoist.position.set(J - 0.1, 1.38, 0);
  const rope = new THREE.Group();
  add(rope, box(0.04, 1, 0.04), 0xb8a57a, { y: -0.5 });
  hoist.add(rope);
  const load = new THREE.Group();
  add(load, box(0.1, 0.3, 0.1), IRON, { y: -0.15 });
  for (const s of [-1, 1]) add(load, box(0.02, 0.6, 0.02), 0xb8a57a, { x: s * 0.35, y: -0.55, rz: s * 0.5 });
  add(load, box(1.1, 0.8, 0.9), 0xb08a52, { y: -1.25 });
  add(load, box(1.12, 0.06, 0.92), 0x8a6a3a, { y: -0.9 });
  add(load, box(1.12, 0.06, 0.92), 0x8a6a3a, { y: -1.6 });
  hoist.add(load);
  slew.add(hoist);
  P.live(slew, { x, y: Y + 9.7, z });
  // swing from over the cart (west) round by the south to over the crate stack (north-east), lowering at each end
  const A = Math.PI; // west
  const B = Math.PI / 4; // toward +x +z
  P.animate((dt, t) => {
    const c = (t % 30) / 30;
    const s = 0.5 - 0.5 * Math.cos(c * Math.PI * 2); // 0 at the cart, 1 at the stack
    const phi = A + (B - A) * s;
    slew.rotation.y = -phi;
    const low = Math.pow(Math.abs(Math.cos(c * Math.PI * 2)), 6); // down at either end
    const drop = 2.4 + low * 3.6;
    rope.scale.y = drop;
    load.position.y = -drop;
  });
}

// The goods of the wharf: crates in stacks, pallets, barrels, sacks, a cart, and the shipping containers
function wharfGoods(P, rng) {
  const crates = (x, z, n, ry = 0) => {
    for (let k = 0; k < n; k++) {
      const lx = (k % 3) * 0.72 - 0.72;
      const ly = Math.floor(k / 3) * 0.6;
      const c = PR.crate({ w: 0.68, h: 0.58, d: 0.68, rng, color: rng() < 0.5 ? 0xb8935a : 0xa07a46 });
      const cx = x + Math.cos(ry) * lx;
      const cz = z - Math.sin(ry) * lx;
      P.put(c, { x: cx, z: cz, y: P.groundAt(x, z) + ly, ry: ry + (rng() - 0.5) * 0.15, solid: false });
    }
    P.block([x - 1.2, x + 1.2, z - 0.5, z + 0.5], {});
  };
  crates(69.5, 25.5, 6);
  crates(71, 17.5, 5);
  crates(42.5, -14.5, 6);
  crates(42.5, -11.8, 3);
  for (const [x, z] of [[45.5, 23.5], [46.3, 24.2], [45.2, 24.6], [44.6, -22]]) P.put(PR.barrel({ r: 0.32, h: 0.85, rng }), { x, z });
  P.put(PR.sack({ n: 4, rng }), { x: 47.8, z: 24.4 });
  P.put(PR.sack({ n: 3, rng }), { x: 66.6, z: 12.8 });
  P.put(PR.cart({ w: 1.7, d: 1.0, load: 'crates', rng }), { x: 55.2, z: 23.2, ry: 0.2 });
  P.put(PR.handcart({ load: 'sacks', rng }), { x: 45, z: 12.5, ry: -0.6 });
  // the shipping containers in the back lane, stacked two high
  const box20 = (cx, cz, y, color) => {
    const g = new THREE.Group();
    const w = 2.44;
    const h = 2.59;
    const l = 6.06;
    add(g, box(w, h, l), color, { y: h / 2 });
    for (let k = 0; k < 9; k++) for (const s of [-1, 1]) add(g, box(0.06, h - 0.2, 0.16), tone(color, 0.85), { x: s * (w / 2 + 0.02), y: h / 2, z: -l / 2 + 0.3 + (k * (l - 0.6)) / 8, shadow: false });
    add(g, box(w + 0.06, 0.12, l + 0.06), tone(color, 0.7), { y: h - 0.06 });
    add(g, box(w + 0.06, 0.12, l + 0.06), tone(color, 0.7), { y: 0.06 });
    for (const s of [-1, 1]) add(g, box(0.05, h - 0.3, 0.06), STEEL, { x: s * 0.4, y: h / 2, z: l / 2 + 0.03, shadow: false });
    g.position.set(cx, y, cz);
    P.g.add(g);
  };
  const Y = P.groundAt(77.5, -20);
  box20(77.5, -22, Y, 0x2a5a8a);
  box20(77.5, -15.5, Y, 0xa8452a);
  box20(77.5, -22, Y + 2.62, GOLD);
  box20(77.5, -15.5, Y + 2.62, 0x2f6a4a);
  P.block([76.2, 78.8, -25.1, -12.4], { y0: Y - 0.3, y1: Y + 5.3, sight: true });
  // pallets stacked by the hall's south end
  const pal = new THREE.Group();
  for (let k = 0; k < 5; k++) {
    for (const dz of [-0.45, 0, 0.45]) add(pal, box(1.1, 0.1, 0.12), OAK_PALE, { y: 0.05 + k * 0.14, z: dz });
    for (let j = 0; j < 5; j++) add(pal, box(0.16, 0.03, 1.1), tone(OAK_PALE, 1.05), { x: -0.45 + j * 0.225, y: 0.115 + k * 0.14 });
  }
  pal.position.set(48.5, P.groundAt(48.5, 16), 16);
  P.g.add(pal);
  P.block([47.9, 49.1, 15.4, 16.6], {});
  // a beam scale for weighing sacks, by the hall's steps
  const scale = new THREE.Group();
  add(scale, box(0.2, 2.2, 0.2), OAK_DARK, { y: 1.1 });
  add(scale, box(2.0, 0.1, 0.1), BRASS, { y: 2.1, rz: 0.06 });
  for (const s of [-1, 1]) {
    add(scale, box(0.02, 0.8, 0.02), 0xb8a57a, { x: s * 0.9, y: 1.7 + s * 0.06 });
    add(scale, cyl(0.35, 0.3, 0.08, 10), BRASS, { x: s * 0.9, y: 1.3 + s * 0.06 });
  }
  add(scale, box(0.4, 0.3, 0.4), 0xc8b088, { x: -0.9, y: 1.5 - 0.06 });
  add(scale, box(0.8, 0.1, 0.6), P.palette.wallDark, { y: 0.05 });
  scale.position.set(44, P.groundAt(44, -5), -5);
  P.g.add(scale);
  P.solid(44, -5, 0.5, {});
}

// The Boardroom Tower at the wharf's north end: a tall golden tower, navy courses, its windows lit warm, a
// balcony round its top floor and a gilt pyramid roof with a vane — the peak's tallest thing
function boardroomTower(P, x, z, y) {
  const pal = P.palette;
  const S = 7;
  const Ht = 19;
  const g = new THREE.Group();
  add(g, box(S + 0.6, 1.0, S + 0.6), pal.wallDark, { y: 0.5 });
  add(g, box(S, Ht, S), pal.wall, { y: Ht / 2 });
  for (const h of [4.2, 8.4, 12.6, 16.8]) add(g, box(S + 0.2, 0.28, S + 0.2), NAVY_ROOF, { y: h });
  // windows: three a face a floor, lit
  for (let f = 0; f < 4; f++) {
    for (let side = 0; side < 4; side++) {
      const a = (side * Math.PI) / 2;
      for (const off of [-2, 0, 2]) {
        const fx = Math.sin(a) * (S / 2 + 0.03) + Math.cos(a) * off;
        const fz = Math.cos(a) * (S / 2 + 0.03) - Math.sin(a) * off;
        const fy = 1.9 + f * 4.2 + 0.4;
        if (f === 0 && side === 0 && off === 0) continue; // the door's place
        add(g, box(0.9, 2.2, 0.1), pal.wallLight, { x: fx, y: fy, z: fz, ry: a });
        g.add(glowing(box(0.66, 1.9, 0.02), f === 3 ? GLOW_WARM : tone(GLOW_WARM, 0.82), { x: fx + Math.sin(a) * 0.05, y: fy, z: fz + Math.cos(a) * 0.05, ry: a }));
      }
    }
  }
  // the door on its south face
  add(g, box(1.8, 3.0, 0.2), pal.wallLight, { y: 1.5, z: S / 2 + 0.05 });
  add(g, box(1.3, 2.6, 0.1), OAK_DARK, { y: 1.3, z: S / 2 + 0.12 });
  add(g, box(1.6, 0.6, 0.12), NAVY, { y: 3.4, z: S / 2 + 0.1 });
  add(g, box(1.3, 0.12, 0.13), GILT, { y: 3.4, z: S / 2 + 0.15 });
  // the balcony round the top
  add(g, box(S + 1.6, 0.25, S + 1.6), pal.wallLight, { y: Ht + 0.1 });
  for (let side = 0; side < 4; side++) {
    const a = (side * Math.PI) / 2;
    add(g, box(S + 1.6, 0.8, 0.12), pal.wallLight, { x: Math.sin(a) * (S / 2 + 0.74), y: Ht + 0.6, z: Math.cos(a) * (S / 2 + 0.74), ry: a });
  }
  add(g, box(S - 1, 2.4, S - 1), pal.wall, { y: Ht + 1.4 });
  for (let side = 0; side < 4; side++) {
    const a = (side * Math.PI) / 2;
    g.add(glowing(box(3.4, 1.4, 0.02), GLOW_WARM, { x: Math.sin(a) * ((S - 1) / 2 + 0.02), y: Ht + 1.4, z: Math.cos(a) * ((S - 1) / 2 + 0.02), ry: a }));
  }
  add(g, new THREE.ConeGeometry(5.0, 5.2, 4), GILT, { y: Ht + 2.6 + 2.6, ry: Math.PI / 4 });
  add(g, cyl(0.06, 0.06, 2.4, 5), IRON, { y: Ht + 8.8 });
  add(g, box(1.2, 0.08, 0.08), GILT, { y: Ht + 9.4, ry: 0.6 });
  add(g, ball(0.22, 8, 6), GILT, { y: Ht + 10.0 });
  g.position.set(x, y, z);
  P.g.add(g);
  P.block([x - S / 2 - 0.3, x + S / 2 + 0.3, z - S / 2 - 0.3, z + S / 2 + 0.3], { y0: y - 0.3, y1: y + Ht + 6, sight: true });
  // the Guild's banner hung down its south face
  P.put(PR.bannerPole({ h: 4.6, w: 1.0, drop: 2.8, device: 'chevron', colors: { primary: NAVY, accent: GOLD }, color: IRON }), { x: x - 2.4, z: z + S / 2 + 0.7 });
}

// The job wall by the dock: three roofed notice boards, every one pinned thick with postings
function jobWall(P, x, z, rng) {
  for (const k of [-1, 0, 1]) {
    const b = PR.noticeBoard({ w: 2.5, h: 1.3, notes: 12, roof: true, color: OAK, rng });
    P.put(b, { x: x + k * 2.9, z });
  }
  const g = new THREE.Group();
  add(g, box(8.6, 0.5, 0.12), NAVY, { y: 2.95 });
  add(g, box(8.8, 0.08, 0.14), GILT, { y: 3.22 });
  for (let k = 0; k < 9; k++) add(g, box(0.5, 0.18, 0.02), GILT, { x: -3.6 + k * 0.9, y: 2.95, z: 0.07, shadow: false });
  g.position.set(x, P.groundAt(x, z), z - 0.12);
  P.g.add(g);
}
