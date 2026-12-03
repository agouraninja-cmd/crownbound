import * as THREE from 'three';
import { mesh, hull, tone } from '../meshUtils.js';
import { daylight } from '../daylight.js';
import * as CAT from '../../school/catalogue.js';
import { createPeak, glowing, halo, hallsOf } from './kit.js';
import * as PR from './props.js';
import {
  LABS, box, cyl, ball, hoop, cone, HALF, add, lit, bar, ibeam, truss, gauge, weights,
  IRON, GIRDER, STEEL, BRIGHT, ORANGE, YELLOW, RED, BRICK, BRICK_DARK, CONCRETE, COPPER, BRASS, TIMBER,
  GLOW_AMBER, GLOW_RED, GLOW_BLUE, GLOW_FIRE, GLOW_WHITE,
} from './engineering-parts.js';

// IRONHOLD — the Engineering Campus. Dark iron-grey rock, riveted girders, brick and its chimneys: a works-town
// on a mountain top, where everything an engineer studies stands in the open, full size, and most of it moves.
//
//                       the Turbine Knoll y 9.5: the wind turbine, the mirror field and its sun tower, the north look-out
//                                        ── the knoll steps ──
//   north terrace y 4.5: the rocket on its test stand · [the Forge Hall] · the Fellows' lawn · [the Proving Works] · the engine bay
//            the Forge's yard: the loaded truss bridge under the travelling crane    the assembly line, its belt running
//                                        ── the north steps ──
//   west terrace y 1.5             the Proving Yard y 0 (the plaza)                    east terrace y 3
//   the mine yard: the adit,       the Foucault pendulum in its iron tripod            the process columns under glass,
//   its ore cart and tipple        the towing basin (water he may swim in) and         [the Crucible Hall], the brick stack,
//   the headframe · [Survey Hall]  its carriage running · the bookcase                 the reactor pool under its copper dome
//   the derrick and pump jack      ── the iron gate · the dock steps ──                ← the avenue → bridge to Coppercrown
//   bridge to Keystone · the wind tunnel                                               [the Beacon Hall] + its lantern, the drill tower
//                       the dry dock y −6.5: a hull on its keel blocks   ·   the dock pad y −3: the counselor, the blimp (south)
//
// SIGHT LINES. Off the blimp he faces north up the dock steps through the iron gate: the pendulum's tripod and the
// basin before him, the Forge and the Works on the terrace above, the travelling crane over the truss, and over
// everything the turbine turning on its knoll. To his left the hull in its dry dock and the rocket on its stand
// against the sky; to his right the Crucible's stack smoking and the Beacon's drill tower. The look-outs: north
// from the knoll (the fells), west by the Keystone bridge, east on the avenue toward Coppercrown, south from the
// dock over the cloud.
//
// x runs east, z south (north is −z). Every hall the catalogue gives Ironhold is placed and styled to its `look`;
// every room is furnished for its lab (engineering-parts.js LABS). Things that move (P.live + P.animate): the
// pendulum, the towing carriage, the travelling crane, the assembly belt, the turbine's rotor, the ore cart, the
// headframe's sheaves, the pump jack, the wind tunnel's fan, the stack's smoke, the Beacon's lamp, the Servo
// Shop's arm.

const cap = (s) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : s);
const hallName = (id) => cap(CAT.HALLS?.[id]?.name ?? id);
const peakName = (id) => CAT.CAMPUSES?.[id]?.name ?? id;

// the people out of doors, dressed for the works: a safety-orange hood for a hard hat, a leather apron
const HARD_HAT = { hood: ORANGE, head: 'hood', apron: 0x5a4030 };
const OVERALL = { tunic: 0x3a5a7a, hood: YELLOW, head: 'hood', hose: 0x2a3a4a };

export function buildPeak({ clock = () => new Date() } = {}) {
  const P = createPeak({ id: 'engineering', clock, bridge: 'iron' });
  const pal = P.palette;
  const rng = P.rng;

  // ==================================================================================
  // THE LAND: the Proving Yard, a terrace on three sides, the knoll above, the dock and the dry dock below
  // ==================================================================================
  P.pad('plaza', [-30, 30, -16, 24], 0, { ground: 'paving', rail: 'iron', face: 'rock' });
  P.pad('basin', [-12, 12, 6, 13], 0, { ground: 'water', depth: 1.6, steps: 'e' });
  // the north terrace: the Forge and the Works, the Fellows' lawn between them; its lips run down to the plaza
  P.pad('north-w', [-66, -22, -56, -28], 4.5, { ground: 'paving', rail: 'parapet', face: 'wall' });
  P.pad('north-mid', [-22, 10, -56, -28], 4.5, { ground: 'lawn', rail: 'parapet', face: 'wall' });
  P.pad('north-e', [10, 66, -56, -28], 4.5, { ground: 'paving', rail: 'parapet', face: 'wall' });
  P.pad('north-lip-w', [-66, -6, -28, -16], 4.5, { ground: 'gravel', rail: 'iron', face: 'wall' });
  P.pad('north-lip-e', [6, 66, -28, -16], 4.5, { ground: 'paving', rail: 'iron', face: 'wall' });
  P.stair('north-steps', [-6, 6, -28, -16], 'z', 4.5, 0);
  // the knoll above it all
  P.pad('knoll', [-16, 16, -80, -66], 9.5, { ground: 'lawn', rail: 'parapet', face: 'rock' });
  P.stair('knoll-steps', [-3, 3, -66, -56], 'z', 9.5, 4.5);
  // the west terrace: the mine yard, the Survey Hall's lawn, the testing ground by the bridge
  P.pad('west-yard', [-80, -34, -16, -2], 1.5, { ground: 'gravel', rail: 'parapet', face: 'rock' });
  P.pad('west-mid', [-80, -34, -2, 22], 1.5, { ground: 'lawn', rail: 'parapet', face: 'wall' });
  P.pad('west-south', [-80, -34, 22, 36], 1.5, { ground: 'gravel', rail: 'parapet', face: 'wall' });
  P.pad('west-lip-n', [-34, -30, -16, 0], 1.5, { ground: 'gravel', rail: 'parapet', face: 'wall' });
  P.pad('west-lip-s', [-34, -30, 8, 24], 1.5, { ground: 'lawn', rail: 'parapet', face: 'wall' });
  P.stair('west-steps', [-34, -30, 0, 8], 'x', 1.5, 0);
  // the east terrace: the halls on paving, the plant yard behind them on gravel
  P.pad('east-front', [37, 60, -16, 40], 3, { ground: 'paving', rail: 'parapet', face: 'wall' });
  P.pad('east-back', [60, 80, -16, 40], 3, { ground: 'gravel', rail: 'parapet', face: 'wall' });
  P.pad('east-lip-n', [30, 37, -16, 0], 3, { ground: 'paving', rail: 'parapet', face: 'wall' });
  P.pad('east-lip-s', [30, 37, 8, 24], 3, { ground: 'paving', rail: 'parapet', face: 'wall' });
  P.stair('east-steps', [30, 37, 0, 8], 'x', 0, 3);
  // the dock pad below the plaza, and the dry dock cut lower still beside it
  P.pad('dock-main', [-10, 24, 30, 46], -3, { ground: 'paving', rail: 'iron', face: 'rock' });
  P.pad('dock-lip-w', [-10, -5, 24, 30], -3, { ground: 'paving', rail: 'iron', face: 'rock' });
  P.pad('dock-lip-e', [5, 24, 24, 30], -3, { ground: 'paving', rail: 'iron', face: 'rock' });
  P.stair('dock-steps', [-5, 5, 24, 30], 'z', 0, -3);
  P.pad('drydock', [-34, -18, 26, 46], -6.5, { ground: 'paving', rail: 'iron', face: 'wall', color: CONCRETE });
  P.pad('drydock-n', [-18, -10, 26, 38], -6.5, { ground: 'paving', rail: 'iron', face: 'wall', color: CONCRETE });
  P.stair('drydock-steps', [-18, -10, 38, 44], 'x', -6.5, -3);

  // ==================================================================================
  // THE HALLS (every one the catalogue gives Ironhold), each in the dress its `look` describes
  // ==================================================================================
  const STYLE = {
    // a long brick hall, iron-framed windows, a crane rail under its roof (the crane outside runs on its own)
    forge: { roof: 'gable', arcade: 'post', windows: 'square', palette: { wall: BRICK, wallLight: 0xb86a50, wallDark: 0x7a3d2e, roof: 0x4a4f57, roofDark: 0x383c43 } },
    // a long brick works with iron-framed skylights
    works: { roof: 'sawtooth', arcade: 'post', windows: 'square', palette: { wall: 0xa85a40, wallLight: 0xc47a5e, wallDark: 0x7e4232, roof: 0x5c626b, roofDark: 0x44484f } },
    // dark brick, flat-roofed, its stack, pilot plant and reactor dome built beside it
    crucible: { roof: 'flat', arcade: 'arch', windows: 'arch', palette: { wall: BRICK_DARK, wallLight: 0x8a4a38, wallDark: 0x4e281e, roof: 0x3a3d42, roofDark: 0x2c2f33 } },
    // sandstone and iron
    survey: { roof: 'hip', arcade: 'arch', windows: 'arch', palette: { wall: 0xc8a878, wallLight: 0xdcc096, wallDark: 0xa48658, roof: 0x4a4f57, roofDark: 0x383c43 } },
    // a square brick hall, a lantern on its flat roof
    beacon: { roof: 'flat', arcade: 'column', windows: 'round', palette: { wall: 0x8e4634, wallLight: 0xaa6048, wallDark: 0x6a3426 } },
  };
  const PLACING = {
    forge: { x: -34, z: -34, face: 's' },
    works: { x: 20, z: -34, face: 's' },
    survey: { x: -52, z: 10, face: 'e' },
    crucible: { x: 44, z: -4, face: 'w' },
    beacon: { x: 44, z: 22, face: 'w' },
  };
  const H = {};
  for (const id of hallsOf('engineering')) {
    if (!PLACING[id]) throw new Error(`Ironhold: the catalogue gives it a hall "${id}" that engineering.js has no plot for`);
    H[id] = P.hall(id, PLACING[id], STYLE[id] ?? {});
  }
  // every room furnished for its lab
  for (const hall of Object.values(H)) {
    for (const R of Object.values(hall.rooms)) LABS[R.lab]?.(R, rng, P);
  }

  // ==================================================================================
  // THE PROVING YARD: the pendulum, the towing basin, the iron gate, the bookcase
  // ==================================================================================
  pendulum(P, 0, -6);
  P.exhibit({ x: 3.6, z: -1.6, label: 'the Foucault pendulum', title: 'The Foucault Pendulum', text: 'A heavy ball on a long wire, swinging freely. Over the hours its swing seems to turn around the dial, but it is the ground that turns under it, carried around by the spinning Earth. It was the first proof of the Earth’s spin that you could watch with your own eyes.' });
  towingBasin(P);
  P.exhibit({ x: 13.2, z: 9.5, label: 'the towing basin', title: 'The Towing Basin', text: 'A long, straight basin where a carriage drags a model hull through the water at a set speed. The drag on a model a few paces long tells a shipbuilder how the full-size ship will behave, as long as the speed is scaled to the size of the waves it makes. The paddle at the far end makes waves to order.' });
  ironGate(P, 0, 22.4);

  P.bookcase({ x: 16, z: -15.4, ry: 0 });
  P.put(PR.awning({ w: 3.2, d: 1.8, h: 2.6, color: ORANGE }), { x: 16, z: -15.0, ry: 0, solid: false });
  for (const [x, z] of [[-26, -12], [26, -12], [-26, 20], [26, 20], [-14, 20], [14, 20], [-14, -12], [8, -12]]) {
    P.put(PR.lampPost({ h: 3.4, color: IRON }), { x, z });
  }
  for (const [x, z, ry] of [[-6, 16.2, Math.PI], [6, 16.2, Math.PI], [-18, 2, HALF], [18, 2, -HALF], [-6, 2.8, 0], [6, 2.8, 0]]) P.put(PR.bench({ len: 1.8, back: true, color: pal.wood }), { x, z, ry });
  for (const [x, z, kind] of [[-24, -6, 'maple'], [24, -6, 'maple'], [-24, 12, 'birch'], [24, 12, 'birch'], [-20, -13, 'birch'], [-8, 20.5, 'maple'], [8, 20.5, 'maple']]) {
    P.put(PR.planter({ w: 2.0, d: 2.0, h: 0.5, plant: 'shrub', color: GIRDER }), { x, z });
    P.put(PR.tree({ kind, rng, h: kind === 'birch' ? 6.5 : 5.2, color: kind === 'maple' ? 0xc8662a : undefined }), { x, z, y: 0.5, solid: false });
  }
  for (const [x, z] of [[-17, -8], [17, -8]]) P.put(PR.flowerBed({ w: 4, d: 1.4, blooms: [0xe07a1f, 0xf2c94a, 0xd8d0c0] }), { x, z });

  P.person({ id: 'engineering:pendulum', role: 'student', x: -3.8, z: -1.8, facing: Math.atan2(3.8, -4.2), woman: true, name: 'Ottilie', title: 'a student', lines: ['I mark where it swings when I come to class, and again when I leave. It has turned by lunch.', 'The pendulum does not turn. We do. That still gets me.'] });
  P.person({ id: 'engineering:basin', role: 'worker', x: 13.6, z: 5.0, facing: -2.4, chore: 'tally', look: OVERALL, name: 'Saoirse', title: 'the basin technician', lines: ['That model is a twenty-fifth the size of the real ship. Scale the speed right and the waves come out right too.', 'We drag it, measure the pull, and do it again a little faster. Most of the job is patience.'] });
  P.person({ id: 'engineering:reader', role: 'student', x: 14.3, z: -12.6, facing: Math.PI - 0.3, chore: 'reach' });
  P.person({ id: 'engineering:visitor', role: 'visitor', x: -9, z: 18.4, facing: Math.PI + 0.4, woman: true });

  // ==================================================================================
  // THE NORTH TERRACE: the Forge's yard (the truss under its crane), the rocket, the line, the engine bay
  // ==================================================================================
  trussYard(P, -35, -22.5);
  P.exhibit({ x: -35, z: -17.6, y: 4.5, label: 'the loaded truss bridge', title: 'The Truss Under Load', text: 'A Pratt truss: its upright posts are pushed and its slanting bars are pulled, and the top and bottom chords carry the rest. A triangle cannot change shape unless one of its bars changes length, which is why a frame of thin bars can carry a heavy load. The blocks hung from its middle are a load test, and the dials read how far it sags.' });
  rocketStand(P, -56, -42, 4.5);
  P.exhibit({ x: -49.8, z: -36.6, y: 4.5, label: 'the rocket on its test stand', title: 'The Test Stand', text: 'A rocket is fired here held down, not let go: the stand measures its push while the engine runs. The trench under it turns the flame sideways, and the water tower beside it can flood the pad to soak up the heat and the noise. A rocket carries its own oxygen, which is why it works where there is no air.' });
  P.person({ id: 'engineering:rocket', role: 'worker', x: -51, z: -38, facing: -2.3, chore: 'tally', look: HARD_HAT, name: 'Valentina', title: 'the test engineer', lines: ['Every firing is a list of a hundred checks. We read every one out loud.', 'If the numbers look strange, we stop. A strange number is the rocket trying to tell you something.'] });

  assemblyLine(P, 24, -22.5, 4.5);
  P.exhibit({ x: 24, z: -18, y: 4.5, label: 'the assembly line', title: 'The Assembly Line', text: 'A moving line brings the work to the worker, and each station does one step over and over. Industrial engineers time every station, because the slowest one, the bottleneck, sets the pace of the whole line. Speeding up any other station gains nothing at all.' });
  P.person({ id: 'engineering:line-1', role: 'worker', x: 19, z: -25.2, facing: 0, chore: 'tinker', look: HARD_HAT, name: 'Benedikt', title: 'the line lead', lines: ['Station three is our bottleneck this week. Fix that and the whole line speeds up.', 'Every box that comes off the end gets measured. That is how you catch a drift before it is a defect.'] });
  P.person({ id: 'engineering:line-2', role: 'worker', x: 29, z: -20.0, facing: Math.PI, chore: 'tinker', look: OVERALL, woman: true });

  engineBay(P, 53, -38, 4.5);
  P.person({ id: 'engineering:mechanic', role: 'worker', x: 50.2, z: -43.5, facing: HALF, chore: 'tinker', look: OVERALL, name: 'Imani', title: 'the shop mechanic', lines: ['She came in pulling to the left. Bent tie rod — the alignment tells you the story.', 'Torque every bolt to spec. Too loose rattles off; too tight stretches the bolt.'] });

  // the Fellows' lawn between the halls
  for (const [x, z, kind] of [[-17, -50, 'maple'], [-12, -36, 'birch'], [5, -50, 'birch'], [6, -37, 'maple'], [-18, -42, 'pine'], [-9, -53, 'pine']]) P.put(PR.tree({ kind, rng, color: kind === 'maple' ? 0xc8662a : undefined }), { x, z, solid: false });
  P.put(PR.statue({ kind: 'gear', colors: pal.cloth }), { x: -4, z: -42 });
  P.exhibit({ x: -4, z: -39.8, y: 4.5, label: 'the gear statue', title: 'The Engineer’s Gear', text: 'Ironhold’s emblem: a gear, because almost every machine there is still turns on one. Two meshing gears trade speed for force: a small gear driving a big one turns it slower but harder. The ratio of their teeth is the ratio of the trade.' });
  for (const [x, z, ry] of [[-8, -46, HALF], [0, -46, -HALF], [-14, -30.6, 0], [2, -30.6, 0]]) P.put(PR.bench({ len: 1.8, back: true, color: pal.wood }), { x, z, ry });
  for (const [x, z] of [[-20, -30], [8, -30], [-20, -54], [8, -54], [-40, -30], [42, -30], [-62, -30], [62, -30]]) P.put(PR.lampPost({ h: 3.4, color: IRON }), { x, z });

  // ==================================================================================
  // THE KNOLL: the wind turbine, the mirror field and its sun tower
  // ==================================================================================
  turbine(P, 9, -74, 9.5);
  P.exhibit({ x: 6.2, z: -70.4, y: 9.5, label: 'the wind turbine', title: 'The Wind Turbine', text: 'Three long blades turn slowly while a gearbox in the head spins the generator fast. The power in the wind grows with the cube of its speed: twice the wind brings eight times the power. No turbine can catch more than about 59 percent of the wind’s energy, a limit worked out by the physicist Albert Betz.' });
  sunTower(P, -11, -75, 9.5);
  P.exhibit({ x: -5, z: -68.6, y: 9.5, label: 'the mirror field', title: 'The Sun Tower', text: 'Each mirror turns through the day to keep sunlight on the receiver at the top of the tower. The gathered heat can pass a thousand degrees Fahrenheit and melts salt, and the hot salt stores the heat so the plant can make power after dark.' });
  P.person({ id: 'engineering:knoll', role: 'student', x: 1.6, z: -69.5, facing: Math.PI + 0.6, name: 'Hamish', title: 'a student', lines: ['Up here you can hear the blades — a slow whoosh, every couple of seconds.', 'I come up to watch the mirrors track the sun. They move too slowly to see, until you look away and back.'] });

  // ==================================================================================
  // THE WEST TERRACE: the mine yard, the headframe, the derrick and pump jack, the wind tunnel
  // ==================================================================================
  mineYard(P, -62, 1.5);
  P.exhibit({ x: -58.5, z: -12.4, y: 1.5, label: 'the mine adit', title: 'The Adit', text: 'An adit is a level tunnel driven into a hillside, so ore can be wheeled out and water can drain away on its own. The timber sets, two posts and a cap, hold up the rock. The floor rises a little going in, so loaded carts roll out downhill.' });
  headframe(P, -46.5, -0.5, 1.5);
  P.exhibit({ x: -46.5, z: 3.0, y: 1.5, label: 'the headframe', title: 'The Headframe', text: 'A headframe stands over a mine’s vertical shaft. The cable runs from the winding engine up over the two big wheels, called sheaves, and straight down the shaft to the cage that carries miners and ore. The deepest mines go down more than two miles.' });
  P.person({ id: 'engineering:miner', role: 'worker', x: -57.4, z: -9.6, facing: -2.6, chore: 'lean', look: HARD_HAT, name: 'Cormac', title: 'the mine instructor', lines: ['First rule underground: look up. Second rule: look up again.', 'Every set of timbers is numbered. If one starts to creak, we know which and we know when.'] });
  derrick(P, -41, 17, 1.5);
  P.exhibit({ x: -44.6, z: 14.2, y: 1.5, label: 'the derrick and pump jack', title: 'The Derrick', text: 'The derrick holds up the drill string: lengths of pipe screwed together, turning a bit at the bottom of the well. Once oil is found, a pump jack like the one beside it nods up and down for years, lifting oil a stroke at a time. Most of a reservoir’s oil sits in the tiny pores of rock, not in an underground lake.' });
  P.put(windsock(), { x: -37, z: 20.5 });
  windTunnel(P, -53, 31.5, 1.5);
  P.exhibit({ x: -53, z: 28.6, y: 1.5, label: 'the wind tunnel', title: 'The Wind Tunnel', text: 'The fan at the far end pulls air through; the model stays still and the air moves past it, which gives the same forces as flying. The narrow glass test section is where the air moves fastest, and smoke lines show how it flows over the wing. The Wright brothers built a small tunnel of their own to test wing shapes before they flew.' });
  P.person({ id: 'engineering:tunnel', role: 'student', x: -50.2, z: 28.4, facing: Math.PI - 0.5, name: 'Yusuf', title: 'a student', lines: ['Tilt the wing too far and the smoke lines tear away from the top. That is a stall.', 'The fan is louder than you would think. We wear ear covers on test days.'] });
  for (const [x, z] of [[-74, 4], [-76, 14], [-71, 20], [-77, -4], [-68, 34], [-40, 34]]) P.put(PR.tree({ kind: 'pine', rng, h: 7 + rng() * 2 }), { x, z, solid: false });
  for (const [x, z] of [[-36, 6], [-36, 24], [-48, 24], [-70, 24], [-36, -8]]) P.put(PR.lampPost({ h: 3.3, color: IRON }), { x, z });

  // ==================================================================================
  // THE EAST TERRACE: the pilot plant, the stack, the reactor pool, the Beacon's lantern and drill tower
  // ==================================================================================
  pilotPlant(P, 51, -12.4, 3);
  P.exhibit({ x: 51, z: -9.2, y: 3, label: 'the process columns', title: 'The Pilot Plant', text: 'A distillation column is heated at the bottom and cooled at the top. Liquids that boil at lower temperatures rise higher, so each tray up the column draws off a different product. A refinery splits crude oil into gasoline, jet fuel and diesel this way.' });
  P.person({ id: 'engineering:plant', role: 'worker', x: 46.4, z: -10.0, facing: -2.6, chore: 'tally', look: HARD_HAT, woman: true, name: 'Noor', title: 'the plant operator', lines: ['Top tray, light ends. Bottom, the heavy stuff. Read the temperatures and you can read the column.', 'Every valve here has a tag. You never turn one you cannot name.'] });
  stack(P, 64, 4, 3);
  reactorPool(P, 69, -7, 3);
  P.exhibit({ x: 69, z: -0.6, y: 3, label: 'the reactor pool', title: 'The Reactor Pool', text: 'A model of a pool-type research reactor: the core sits deep under water, which cools it and shields everyone from its radiation. The blue glow is Cherenkov light, given off when particles move through water faster than light itself travels through water. Nothing here is real fuel.' });
  if (H.beacon) beaconLantern(P, H.beacon);
  drillTower(P, 67, 27, 3);
  P.exhibit({ x: 67, z: 31.6, y: 3, label: 'the drill tower', title: 'The Drill Tower', text: 'Firefighters train here: they raise ladders against it, haul hose up its floors and practice rescues from its windows. Towers like this were first built to dry hoses, hung full length inside, because a wet hose left rolled up rots.' });
  P.person({ id: 'engineering:firefighter', role: 'worker', x: 62.6, z: 30.2, facing: HALF + 0.4, chore: 'oversee', look: { tunic: 0x3a3a3a, hood: RED, head: 'hood', apron: null }, name: 'Rafferty', title: 'the fire captain', lines: ['Smoke kills more people in a fire than flames do. Stay low, where the air is.', 'Every building you walk into, find the two ways out. Make it a habit.'] });
  prismBench(P, 40.6, 37.4, 3);
  P.exhibit({ x: 40.6, z: 35.2, y: 3, label: 'the prism', title: 'The Prism', text: 'White light through a prism comes out as a fan of colors, because glass bends each color by a slightly different amount: violet most, red least. Isaac Newton used a second prism to show that the colors were in the white light all along, not made by the glass.' });
  for (const [x, z] of [[40, -14], [40, 12.4], [40, 15.6], [40, 38], [62, 12], [74, 18], [74, 10]]) P.put(PR.lampPost({ h: 3.3, color: IRON }), { x, z });
  for (const [x, z] of [[76, -14], [77, 36], [62, 37], [75, 24]]) P.put(PR.tree({ kind: 'birch', rng, h: 6 }), { x, z, solid: false });

  // ==================================================================================
  // THE DOCK AND THE DRY DOCK
  // ==================================================================================
  dryDock(P, -25.5, 36);
  P.exhibit({ x: -12.4, z: 33.6, y: -3, label: 'the dry dock', title: 'The Dry Dock', text: 'A ship is floated in, the gate is shut, the water is pumped out, and the hull settles onto the keel blocks. The slanting timbers are shores that hold it upright. Ships come out of the water every few years to have their hulls cleaned, painted and inspected.' });
  P.person({ id: 'engineering:shipwright', role: 'worker', x: -21.6, z: 30.6, facing: -2.0, chore: 'hammer', look: HARD_HAT, name: 'Teodor', title: 'the shipwright', lines: ['A hull is one long curve that has to be the same on both sides. Measure from the keel, always.', 'She goes back in the water when the paint has cured. Never before.'] });

  P.dock({ x: 4, z: 46, face: 's' });
  P.bridge('west', { z: 28 });
  P.bridge('east', { z: 14 });
  P.advisor({ x: 11, z: 38.5, facing: -Math.PI * 0.75 });
  for (const [x, z] of [[-8, 44], [22, 44], [-8, 31.5], [22, 31.5]]) P.put(PR.lampPost({ h: 3.1, color: IRON }), { x, z });
  P.put(PR.noticeBoard({ w: 2.0, roof: true, color: pal.wood }), { x: 18.5, z: 30.6, ry: 0 });

  // ==================================================================================
  // SIGNS AND LOOK-OUTS
  // ==================================================================================
  const W = P.neighbors[0];
  const E = P.neighbors[1];
  P.sign({ x: -6.8, z: 33.2, ry: 0, title: 'Ironhold', lines: [`North: ${hallName('forge')}, ${hallName('works')}`, `West: ${hallName('survey')}`, `East: ${hallName('crucible')}, ${hallName('beacon')}`, 'West, down the steps: the dry dock'] });
  P.sign({ x: 9.4, z: -14.8, ry: 0, title: 'Up the steps', lines: [hallName('forge'), hallName('works'), 'The knoll: turbine and sun tower'] });
  P.sign({ x: -26.4, z: -1.0, ry: HALF, title: 'West', lines: [hallName('survey'), 'The mine yard and the wind tunnel', `The bridge to ${peakName(W)}`] });
  P.sign({ x: 26.4, z: -1.0, ry: -HALF, title: 'East', lines: [hallName('crucible'), hallName('beacon'), `The bridge to ${peakName(E)}`] });
  P.sign({ x: 41.0, z: 9.8, ry: HALF, title: 'This way', lines: [`North: ${hallName('crucible')}`, `South: ${hallName('beacon')}`, `East: the bridge to ${peakName(E)}`] });
  P.sign({ x: -37.0, z: 9.2, ry: -HALF, title: 'This way', lines: [`West: ${hallName('survey')}`, 'North: the mine yard', `South: the bridge to ${peakName(W)}`] });

  P.view({ id: 'north', label: 'look out over the fells', x: 0, z: -78.6, y: 9.5, at: [0, -30, -400], line: 'The Grimfells march away north, and over your head the turbine’s blades sweep the wind, slow and steady.' });
  P.view({ id: 'west', label: 'look out to the west', x: -78.6, z: 10, y: 1.5, at: [-400, -40, 60], line: 'West lies Keystone, a summit being built on purpose — its cranes stand against the sky.' });
  P.view({ id: 'east', label: 'look out to the east', x: 78.6, z: 30, y: 3, at: [400, -40, 120], line: 'East is Coppercrown, red rock and copper domes. On a still evening you can see its spark tower flicker.' });
  P.view({ id: 'south', label: 'look out over the cloud', x: 22.6, z: 42, y: -3, at: [80, -40, 400], line: 'Below, the sea of cloud; the blimps come and go from it, and somewhere under it is the Commons.' });

  // the places a man may be set down in (the test world's "at", the benches)
  P.place('plaza', 0, 0, 16, Math.PI);
  P.place('pendulum', 3.8, 0, -1.4, Math.PI);
  P.place('basin', 14, 0, 9.5, -HALF);
  P.place('gate', 0, 0, 20.5, Math.PI);
  P.place('north', 0, 4.5, -31, Math.PI);
  P.place('truss', -35, 4.5, -17.2, Math.PI);
  P.place('rocket', -49.4, 4.5, -36, -2.4);
  P.place('line', 24, 4.5, -17.4, Math.PI);
  P.place('engine-bay', 53, 4.5, -36, Math.PI);
  P.place('lawn', -4, 4.5, -38.6, Math.PI);
  P.place('knoll', 0, 9.5, -68, Math.PI);
  P.place('turbine', 6, 9.5, -70, -2.4);
  P.place('mirrors', -5, 9.5, -68, -2.6);
  P.place('mine', -58, 1.5, -11.6, Math.PI);
  P.place('headframe', -46.5, 1.5, 3.6, Math.PI);
  P.place('derrick', -44.6, 1.5, 13.6, HALF);
  P.place('wind-tunnel', -53, 1.5, 28, Math.PI);
  P.place('west', -44, 1.5, 4, -HALF);
  P.place('east', 40, 3, 4, HALF);
  P.place('columns', 51, 3, -8.6, Math.PI);
  P.place('reactor', 69, 3, -0.2, Math.PI);
  P.place('stack', 64, 3, 9.6, Math.PI);
  P.place('drill-tower', 67, 3, 32.2, Math.PI);
  P.place('prism', 40.6, 3, 34.8, Math.PI);
  P.place('drydock', -14, -6.5, 36, -HALF);
  P.place('quay', -8.2, -3, 34, -HALF);

  return P.finish();
}

// ======================================================================================
// THE SIGNATURE PIECES
// ======================================================================================

// A lattice leg of riveted angle iron from a to b: four corner bars and the zigzag lacing on two faces.
function latticeLeg(g, a, b, w, color = GIRDER, lacing = 6) {
  const dx = b[0] - a[0];
  const dz = b[2] - a[2];
  const flat = Math.hypot(dx, dz);
  // the two sides square to the leg (for an upright leg: x and z)
  const s1 = flat > 0.01 ? [-dz / flat, 0, dx / flat] : [1, 0, 0];
  const s2 = flat > 0.01 ? [0, 1, 0] : [0, 0, 1];
  const off = (p, k1, k2) => [p[0] + s1[0] * k1 + s2[0] * k2, p[1] + s1[1] * k1 + s2[1] * k2, p[2] + s1[2] * k1 + s2[2] * k2];
  const h = w / 2;
  for (const [k1, k2] of [[-h, -h], [h, -h], [-h, h], [h, h]]) bar(g, off(a, k1, k2), off(b, k1, k2), 0.07, color);
  for (let i = 0; i < lacing; i++) {
    const t0 = i / lacing;
    const t1 = (i + 1) / lacing;
    const p0 = [a[0] + (b[0] - a[0]) * t0, a[1] + (b[1] - a[1]) * t0, a[2] + (b[2] - a[2]) * t0];
    const p1 = [a[0] + (b[0] - a[0]) * t1, a[1] + (b[1] - a[1]) * t1, a[2] + (b[2] - a[2]) * t1];
    const sgn = i % 2 ? 1 : -1;
    bar(g, off(p0, -h * sgn, -h), off(p1, h * sgn, -h), 0.04, color, false);
    bar(g, off(p0, -h * sgn, h), off(p1, h * sgn, h), 0.04, color, false);
  }
}

// --- the Foucault pendulum: three lattice legs meeting high over a brass dial; the bob swings, its plane turning ---
function pendulum(P, x, z) {
  const Y = P.groundAt(x, z);
  const top = 9.2;
  const g = new THREE.Group();
  const feet = [];
  for (let k = 0; k < 3; k++) {
    const a = (k / 3) * Math.PI * 2 + Math.PI;
    feet.push([Math.sin(a) * 4.2, 0, Math.cos(a) * 4.2]);
  }
  for (const f of feet) {
    latticeLeg(g, f, [f[0] * 0.08, top, f[2] * 0.08], 0.36, GIRDER, 9);
    add(g, box(0.9, 0.3, 0.9), CONCRETE, { x: f[0], y: 0.15, z: f[2] });
  }
  add(g, cyl(0.55, 0.55, 0.5, 6), IRON, { y: top + 0.1 });
  add(g, cyl(0.25, 0.4, 0.5, 6), ORANGE, { y: top + 0.55 });
  // the dial: a stone drum, a brass ring of pegs, a compass rose
  add(g, cyl(2.6, 2.7, 0.24, 24), pal(P).wallDark ?? CONCRETE, { y: 0.12 });
  add(g, cyl(2.45, 2.45, 0.03, 24), 0xd8d0b8, { y: 0.255 });
  for (let k = 0; k < 24; k++) {
    const a = (k / 24) * Math.PI * 2;
    add(g, cyl(0.035, 0.035, 0.16, 5), BRASS, { x: Math.cos(a) * 2.3, y: 0.34, z: Math.sin(a) * 2.3, shadow: false });
  }
  for (let k = 0; k < 4; k++) add(g, box(4.4, 0.012, 0.04), k % 2 ? 0x8a7a5a : 0xa8322a, { y: 0.275, ry: (k * Math.PI) / 4, shadow: false });
  add(g, hoop(2.75, 0.04, 28, 4), IRON, { y: 0.95, rx: HALF });
  for (let k = 0; k < 8; k++) {
    const a = (k / 8) * Math.PI * 2;
    add(g, box(0.05, 0.8, 0.05), IRON, { x: Math.cos(a) * 2.75, y: 0.55, z: Math.sin(a) * 2.75 });
  }
  g.position.set(x, Y, z);
  P.g.add(g);
  P.solid(x, z, 2.85, { y1: Y + 1.75 });
  for (const f of feet) P.solid(x + f[0], z + f[2], 0.6, { y1: Y + 3 });

  // the swing: a pivot at the top turned slowly about y (the Earth's turn, hastened) and swung about x
  const pivot = new THREE.Group();
  const arm = new THREE.Group();
  add(arm, cyl(0.012, 0.012, top - 0.9, 3), STEEL, { y: -(top - 0.9) / 2, shadow: false });
  add(arm, ball(0.32, 12, 8), BRASS, { y: -(top - 0.55) });
  add(arm, cone(0.05, 0.16, 6), BRASS, { y: -(top - 0.27), rx: Math.PI });
  pivot.add(arm);
  P.live(pivot, { x, y: Y + top - 0.2, z });
  P.animate((dt, t) => {
    pivot.rotation.y = t * 0.01;
    arm.rotation.x = 0.21 * Math.sin(t * (2 * Math.PI) / 6.0);
  });
}
const pal = (P) => P.palette;

// --- the towing basin: rails along both sides, the carriage running end to end with a model hull under it,
//     the wave paddle at its west end, two model hulls moored ---
function towingBasin(P) {
  const Y = 0;
  const g = new THREE.Group();
  for (const z of [5.6, 13.4]) {
    add(g, box(24.4, 0.3, 0.5), CONCRETE, { y: 0.15, z });
    add(g, box(24.4, 0.08, 0.12), BRIGHT, { y: 0.34, z });
    P.block([-12.2, 12.2, z - 0.25, z + 0.25], { y0: Y - 0.3, y1: Y + 0.55 });
  }
  // the wave-maker at the west end: a hinged paddle in its housing
  add(g, box(1.4, 1.6, 7.6), 0x5a6068, { x: -12.8, y: 0.8, z: 9.5 });
  add(g, box(0.5, 0.9, 6.6), 0x3a5a7a, { x: -12.0, y: 0.25, z: 9.5 });
  for (let k = 0; k < 3; k++) add(g, cyl(0.12, 0.12, 0.4, 8), ORANGE, { x: -12.9, y: 1.7, z: 7.2 + k * 2.3 });
  P.block([-13.6, -12.0, 5.6, 13.4], { y0: Y - 0.3, y1: Y + 1.9 });
  // two model hulls moored at the east end, by the steps
  for (const [hx, hz, c] of [[9.6, 7.4, 0xd8c8a0], [9.0, 11.8, 0xb84a3a]]) {
    add(g, new THREE.SphereGeometry(0.4, 10, 3, 0, Math.PI * 2, 0, HALF).scale(3.0, 0.7, 0.8), c, { x: hx, y: -0.05, z: hz, rx: Math.PI });
    add(g, box(1.6, 0.08, 0.5), 0x8a6a48, { x: hx, y: -0.04, z: hz });
  }
  g.position.y = Y;
  P.g.add(g);

  // the carriage: a bridge of girders on four wheels, a measuring frame, a model hull held in the water under it
  const car = new THREE.Group();
  for (const z of [5.6, 13.4]) {
    add(car, box(1.2, 0.5, 0.4), 0x3a5a7a, { y: 0.65, z });
    for (const x of [-0.4, 0.4]) add(car, cyl(0.16, 0.16, 0.1, 10), IRON, { x, y: 0.5, z, rx: HALF });
  }
  ibeam(car, 8.2, { y: 1.15, h: 0.36, w: 0.2, color: ORANGE, ry: HALF });
  add(car, box(1.0, 0.6, 1.6), 0x5a6068, { y: 1.5, z: 9.5 });
  add(car, box(0.6, 0.4, 0.04), 0x22262a, { y: 1.6, z: 8.68 });
  car.add(glowing(box(0.5, 0.3, 0.01), tone(GLOW_AMBER, 0.6), { y: 1.6, z: 8.66 }));
  add(car, box(0.08, 1.3, 0.08), STEEL, { y: 0.55, z: 9.5 });
  add(car, new THREE.SphereGeometry(0.35, 10, 3, 0, Math.PI * 2, 0, HALF).scale(3.2, 0.7, 0.8), 0xe8e4d8, { y: -0.08, z: 9.5, rx: Math.PI });
  P.live(car, { x: 0, y: Y, z: 0 });
  P.animate((dt, t) => {
    // out along the basin at a steady pace, a pause, and back
    const c = (t % 40) / 40;
    const s = c < 0.4 ? c / 0.4 : c < 0.5 ? 1 : c < 0.9 ? 1 - (c - 0.5) / 0.4 : 0;
    car.position.x = -9 + 17.5 * (0.5 - 0.5 * Math.cos(s * Math.PI));
  });
}

// --- the iron gate at the head of the dock steps: two lattice towers, a girder over, the gear of Ironhold on it ---
function ironGate(P, x, z) {
  const Y = P.groundAt(x, z);
  const g = new THREE.Group();
  for (const s of [-1, 1]) {
    latticeLeg(g, [s * 6.6, 0, 0], [s * 6.6, 6.2, 0], 0.7, GIRDER, 8);
    add(g, box(1.2, 0.4, 1.2), CONCRETE, { x: s * 6.6, y: 0.2 });
    add(g, box(1.0, 0.25, 1.0), IRON, { x: s * 6.6, y: 6.3 });
  }
  ibeam(g, 14.4, { y: 6.6, h: 0.8, w: 0.5, color: GIRDER });
  ibeam(g, 14.4, { y: 5.6, h: 0.4, w: 0.3, color: GIRDER });
  for (let k = 0; k < 10; k++) bar(g, [-6.0 + k * 1.33, 5.8, 0], [-6.0 + (k + 1) * 1.33, 6.2, 0], 0.08, GIRDER, false);
  // the gear on the lintel
  const gear = PR.gearWheel({ r: 1.1, teeth: 14, color: ORANGE, live: false, spokes: 5 });
  gear.position.set(0, 7.6, 0.1);
  g.add(gear);
  for (let k = -6; k <= 6; k++) add(g, ball(0.05, 4, 3), IRON, { x: k * 1.1, y: 6.62, z: 0.27, shadow: false });
  g.position.set(x, Y, z);
  P.g.add(g);
  for (const s of [-1, 1]) P.block([x + s * 6.6 - 0.6, x + s * 6.6 + 0.6, z - 0.6, z + 0.6], { y0: Y - 0.3, y1: Y + 6.4, sight: true });
}

// --- the Forge's yard: a steel truss bridge on stone piers under test, and the travelling crane over it ---
function trussYard(P, x, z) {
  const Y = P.groundAt(x, z);
  const g = new THREE.Group();
  const span = 15;
  for (const s of [-1, 1]) {
    add(g, box(1.8, 1.6, 3.6), CONCRETE, { x: s * (span / 2 + 0.4), y: 0.8 });
    add(g, box(2.0, 0.2, 3.8), tone(CONCRETE, 0.85), { x: s * (span / 2 + 0.4), y: 1.7 });
  }
  const t = new THREE.Group();
  truss(t, { len: span, h: 2.4, w: 2.6, n: 8, t: 0.16, color: GIRDER, deck: 0x5a5048 });
  t.position.y = 1.8;
  g.add(t);
  // the load: three stacks of test blocks hung from the middle of the span, dial gauges on stands under it
  for (const dz of [-0.6, 0.6]) {
    add(g, cyl(0.02, 0.02, 0.6, 4), STEEL, { x: 0, y: 1.5, z: dz, shadow: false });
    for (let k = 0; k < 3; k++) add(g, box(0.8, 0.3, 0.5), k % 2 ? 0x3a3d42 : 0x5a5f66, { x: 0, y: 1.05 - k * 0.32, z: dz });
  }
  for (const dx of [-3.75, 0.9, 3.75]) {
    add(g, cyl(0.03, 0.03, 1.4, 5), IRON, { x: dx, y: 0.7, z: 1.5 });
    gauge(g, { x: dx, y: 1.45, z: 1.5, r: 0.12 });
  }
  // stripes on the piers, a yellow chain fence round the test
  for (const s of [-1, 1]) for (let k = 0; k < 4; k++) add(g, box(0.1, 0.3, 3.62), k % 2 ? YELLOW : IRON, { x: s * (span / 2 + 0.4) - s * 0.86, y: 0.3 + k * 0.32, z: 0, shadow: false });
  g.position.set(x, Y, z);
  P.g.add(g);
  P.block([x - span / 2 - 1.4, x + span / 2 + 1.4, z - 2.0, z + 2.0], { y0: Y - 0.3, y1: Y + 1.9 });
  P.put(PR.chainPosts({ len: span - 2, h: 0.8 }), { x, z: z + 2.6, solid: false });

  // the travelling crane: a runway of girders on six columns, its bridge and trolley moving over the truss
  const R0 = z - 4.6;
  const R1 = z + 4.6;
  const crane = new THREE.Group();
  const L = span + 8;
  for (const rz of [R0, R1]) {
    for (const cx of [-L / 2, 0, L / 2]) {
      latticeLeg(crane, [cx, 0, rz - z], [cx, 6.0, rz - z], 0.5, GIRDER, 6);
      add(crane, box(0.9, 0.3, 0.9), CONCRETE, { x: cx, y: 0.15, z: rz - z });
    }
    ibeam(crane, L + 0.6, { y: 6.3, z: rz - z, h: 0.6, w: 0.36, color: GIRDER });
    add(crane, box(L + 0.6, 0.08, 0.1), BRIGHT, { y: 6.64, z: rz - z });
  }
  crane.position.set(x, Y, z);
  P.g.add(crane);
  for (const rz of [R0, R1]) for (const cx of [-L / 2, 0, L / 2]) P.solid(x + cx, rz, 0.55, { y1: Y + 6.2 });
  const bridge = new THREE.Group();
  ibeam(bridge, R1 - R0 + 0.6, { y: 6.95, h: 0.6, w: 0.4, color: YELLOW, ry: HALF });
  for (const rz of [R0 - z, R1 - z]) add(bridge, box(1.2, 0.5, 0.6), YELLOW, { y: 6.85, z: rz });
  const trolley = new THREE.Group();
  add(trolley, box(1.0, 0.5, 1.0), 0x3a3d42, { y: 7.45 });
  add(trolley, cyl(0.2, 0.2, 0.8, 8), IRON, { y: 7.45, rz: HALF });
  add(trolley, cyl(0.015, 0.015, 2.4, 3), STEEL, { y: 6.0, shadow: false });
  add(trolley, box(0.3, 0.3, 0.2), ORANGE, { y: 4.7 });
  add(trolley, hoop(0.12, 0.03, 10, 4), IRON, { y: 4.45 });
  bridge.add(trolley);
  P.live(bridge, { x, y: Y, z });
  P.animate((dt, t) => {
    const c = (t % 36) / 36;
    bridge.position.x = x + Math.sin(c * Math.PI * 2) * (L / 2 - 1.5);
    trolley.position.z = Math.sin(c * Math.PI * 4 + 1) * 2.6;
  });
}

// --- the rocket on its test stand: a concrete pad over a flame trench, a lattice tower with its arms, the rocket,
//     the water tower, a red light blinking at the top ---
function rocketStand(P, x, z, y) {
  const g = new THREE.Group();
  add(g, box(9, 0.6, 8), CONCRETE, { y: 0.3 });
  add(g, box(3.6, 0.62, 2.6), 0x2a2a2e, { x: 0, y: 0.31, z: 1.0 }); // the trench's mouth
  for (let k = 0; k < 6; k++) add(g, box(0.4, 0.64, 2.6), k % 2 ? YELLOW : IRON, { x: -1.6 + k * 0.64, y: 0.32, z: 2.4, shadow: false });
  // the tower
  latticeLeg(g, [-2.6, 0.6, -1.2], [-2.6, 13, -1.2], 1.4, ORANGE, 12);
  for (let k = 0; k < 3; k++) {
    const ay = 4 + k * 3.6;
    add(g, box(1.9, 0.18, 0.3), ORANGE, { x: -1.4, y: ay, z: -1.2 });
    add(g, cyl(0.06, 0.06, 1.2, 5), IRON, { x: -0.8, y: ay - 0.3, z: -1.2, rz: HALF, shadow: false });
  }
  add(g, box(1.8, 0.2, 1.8), ORANGE, { x: -2.6, y: 13.1, z: -1.2 });
  g.add(glowing(ball(0.14, 6, 4), GLOW_RED, { x: -2.6, y: 13.5, z: -1.2 }));
  g.add(halo(GLOW_RED, 1.2, { x: -2.6, y: 13.5, z: -1.2, opacity: 0.5 }));
  // the rocket: white, banded in orange, four fins, its engine bell over the trench
  const R = 0.75;
  add(g, cyl(0.5, 0.75, 0.9, 12), 0x3a3d42, { y: 1.35, z: -1.2 + 2.2 - 2.2 });
  const rx = 0.0;
  const rz = -1.2;
  add(g, cyl(R, R, 9, 14), 0xeeeeea, { x: rx, y: 6.3, z: rz });
  for (const by of [3.2, 6.8, 9.6]) add(g, cyl(R + 0.02, R + 0.02, 0.4, 14), ORANGE, { x: rx, y: by, z: rz, shadow: false });
  add(g, cone(R, 2.6, 14), 0xeeeeea, { x: rx, y: 12.1, z: rz });
  add(g, cyl(0.5, 0.75, 0.9, 12), 0x3a3d42, { x: rx, y: 1.35, z: rz });
  for (let k = 0; k < 4; k++) {
    const a = (k / 4) * Math.PI * 2 + Math.PI / 4;
    add(g, box(0.08, 1.6, 0.9), 0x3a3d42, { x: rx + Math.cos(a) * (R + 0.4), y: 2.6, z: rz + Math.sin(a) * (R + 0.4), ry: -a });
  }
  // the hold-down clamps and the thrust frame
  for (const s of [-1, 1]) add(g, box(0.3, 1.2, 0.3), IRON, { x: rx + s * 1.2, y: 1.2, z: rz + 0.9 });
  // the water tower on its legs, its pipe down to the pad
  add(g, cyl(1.1, 1.1, 1.8, 12), 0x8a9096, { x: 3.2, y: 5.4, z: -2.2 });
  add(g, cone(1.15, 0.6, 12), 0x8a9096, { x: 3.2, y: 6.6, z: -2.2 });
  for (const [sx, sz] of [[-0.7, -0.7], [0.7, -0.7], [-0.7, 0.7], [0.7, 0.7]]) bar(g, [3.2 + sx * 1.1, 0.6, -2.2 + sz * 1.1], [3.2 + sx * 0.8, 4.5, -2.2 + sz * 0.8], 0.14, GIRDER);
  add(g, cyl(0.14, 0.14, 4.0, 6), 0x5a6068, { x: 2.0, y: 2.6, z: -1.0 });
  // the bunker's window and the tanks of propellant on their skid
  for (const [tx, c] of [[2.4, 0xd8d8d0], [3.6, 0x8ab0d8]]) {
    add(g, cyl(0.55, 0.55, 2.0, 10), c, { x: tx, y: 1.2, z: 2.6, rz: HALF });
  }
  g.position.set(x, y, z);
  P.g.add(g);
  P.block([x - 4.5, x + 4.5, z - 4.0, z + 4.0], { y0: y - 0.3, y1: y + 1.9 });
  P.block([x - 3.4, x + 0.9, z - 2.4, z + 0.0], { y0: y - 0.3, y1: y + 13, sight: true });
}

// --- the assembly line: a belt on rollers between two housings, its boxes moving, two arms and a press at it ---
function assemblyLine(P, x, z, y) {
  const len = 20;
  const g = new THREE.Group();
  for (let k = 0; k <= 10; k++) add(g, box(0.08, 0.8, 1.1), IRON, { x: -len / 2 + k * 2, y: 0.4 });
  add(g, box(len, 0.1, 1.0), 0x2a2e32, { y: 0.86 });
  for (const dz of [-0.55, 0.55]) add(g, box(len, 0.16, 0.06), YELLOW, { y: 0.92, z: dz });
  for (let k = 0; k < 40; k++) add(g, cyl(0.04, 0.04, 1.0, 5), BRIGHT, { x: -len / 2 + 0.25 + k * 0.5, y: 0.8, rx: HALF, shadow: false });
  // the housings at either end (the boxes come out of one and into the other)
  for (const s of [-1, 1]) {
    add(g, box(2.0, 2.2, 1.8), 0x5a6a72, { x: s * (len / 2 + 1), y: 1.1 });
    add(g, box(0.06, 0.9, 1.2), 0x1a1c1e, { x: s * (len / 2) , y: 1.2 });
    add(g, box(2.1, 0.12, 1.9), ORANGE, { x: s * (len / 2 + 1), y: 2.26 });
  }
  // the press at station one, two robot arms at two and three, a gauge arch (the measuring) at four
  add(g, box(1.4, 0.3, 1.6), 0x3a5a7a, { x: -5.5, y: 2.6 });
  for (const dz of [-0.7, 0.7]) add(g, box(0.25, 2.6, 0.25), 0x3a5a7a, { x: -5.5, y: 1.3, z: dz });
  add(g, box(0.8, 0.4, 0.8), BRIGHT, { x: -5.5, y: 2.1 });
  for (const ax of [-1.5, 2.0]) {
    add(g, cyl(0.3, 0.35, 0.4, 10), ORANGE, { x: ax, y: 0.2, z: -1.5 });
    bar(g, [ax, 0.4, -1.5], [ax + 0.2, 1.6, -1.2], 0.16, ORANGE);
    bar(g, [ax + 0.2, 1.6, -1.2], [ax + 0.1, 1.3, -0.3], 0.12, ORANGE);
    add(g, ball(0.12, 8, 6), IRON, { x: ax + 0.2, y: 1.6, z: -1.2 });
  }
  for (const dz of [-0.7, 0.7]) add(g, box(0.12, 1.6, 0.12), YELLOW, { x: 6.0, y: 0.8, z: dz });
  add(g, box(0.12, 0.12, 1.5), YELLOW, { x: 6.0, y: 1.6 });
  g.add(glowing(box(0.6, 0.02, 0.02), GLOW_RED, { x: 6.0, y: 1.5, z: 0 }));
  g.add(glowing(box(0.12, 0.08, 0.02), 0x8cf08a, { x: 6.0, y: 1.75, z: 0.72 }));
  g.position.set(x, y, z);
  P.g.add(g);
  P.block([x - len / 2 - 2.0, x + len / 2 + 2.0, z - 0.9, z + 0.9], { y0: y - 0.3, y1: y + 2.3 });
  for (const ax of [-1.5, 2.0]) P.solid(x + ax, z - 1.5, 0.45, { y1: y + 1.8 });

  // the boxes riding the belt: one group, slid a box's spacing and back to where it began (no box seems to jump)
  const belt = new THREE.Group();
  const gap = 2.5;
  const colors = [0xc0583a, 0x3a7ad0, 0xe0c040, 0x5aa05a];
  for (let k = 0; k < 8; k++) {
    add(belt, box(0.55, 0.45, 0.6), 0x9a7448, { x: -len / 2 + 0.6 + k * gap, y: 1.14 });
    add(belt, box(0.56, 0.08, 0.2), colors[k % 4], { x: -len / 2 + 0.6 + k * gap, y: 1.38 });
  }
  P.live(belt, { x, y, z });
  P.animate((dt, t) => {
    belt.position.x = x + ((t * 0.6) % gap);
  });
}

// --- the engine bay: an open-fronted brick garage, a car on a two-post lift, the tool chest, the tyres ---
function engineBay(P, x, z, y) {
  const g = new THREE.Group();
  const w = 12;
  const d = 10;
  add(g, box(w, 4.2, 0.4), BRICK, { y: 2.1, z: -d });
  for (const s of [-1, 1]) add(g, box(0.4, 4.2, d), BRICK, { x: s * (w / 2), y: 2.1, z: -d / 2 });
  add(g, box(w + 0.8, 0.3, d + 0.8), 0x4a4f57, { y: 4.35, z: -d / 2 });
  for (let k = 0; k < 5; k++) add(g, box(w + 0.8, 0.12, 0.3), 0x5c626b, { y: 4.55, z: -d + 0.6 + k * 2.2, shadow: false });
  ibeam(g, w, { y: 4.0, z: -0.2, h: 0.4, w: 0.24, color: GIRDER });
  add(g, box(w - 0.4, 0.02, d - 0.4), 0x5a5a5e, { y: 0.02, z: -d / 2, shadow: false });
  // the lift: two posts, its arms under the car
  for (const s of [-1, 1]) add(g, box(0.35, 3.4, 0.35), 0x3a7ad0, { x: -1.6 + s * 1.6, y: 1.7, z: -5 });
  // the car: a rounded body on four wheels, raised on the lift
  const car = new THREE.Group();
  add(car, box(1.7, 0.6, 4.0), 0x2a5a8a, { y: 0.55 });
  add(car, box(1.5, 0.55, 2.0), 0x2a5a8a, { y: 1.1, z: -0.2 });
  add(car, box(1.4, 0.45, 1.9), 0xbfe0dc, { y: 1.12, z: -0.2, shadow: false });
  for (const [sx, sz] of [[-0.85, -1.3], [0.85, -1.3], [-0.85, 1.3], [0.85, 1.3]]) add(car, cyl(0.36, 0.36, 0.26, 12), 0x1a1a1c, { x: sx, y: 0.3, z: sz, rz: HALF });
  for (const s of [-1, 1]) add(car, box(0.3, 0.12, 0.06), GLOW_AMBER, { x: s * 0.55, y: 0.65, z: 2.01, shadow: false });
  car.position.set(-1.6, 1.5, -5);
  g.add(car);
  // the tool chest, the tyres, an engine on a crane hoist, the bench
  add(g, box(1.4, 1.1, 0.6), RED, { x: 4.4, y: 0.55, z: -9.3 });
  for (let k = 0; k < 5; k++) add(g, box(1.3, 0.02, 0.02), BRIGHT, { x: 4.4, y: 0.2 + k * 0.2, z: -8.99, shadow: false });
  for (let k = 0; k < 4; k++) add(g, cyl(0.38, 0.38, 0.24, 12), 0x1a1a1c, { x: -5.1, y: 0.12 + k * 0.25, z: -9.0 });
  add(g, box(0.1, 2.6, 0.1), RED, { x: 3.6, y: 1.3, z: -4.0 });
  bar(g, [3.6, 2.6, -4.0], [3.6, 2.3, -2.4], 0.1, RED);
  add(g, box(0.8, 0.6, 0.6), 0x6a6e74, { x: 3.6, y: 1.2, z: -2.4 });
  add(g, box(1.4, 0.1, 0.6), RED, { x: 3.6, y: 0.06, z: -4.0 });
  g.position.set(x, y, z);
  P.g.add(g);
  P.block([x - w / 2 - 0.3, x + w / 2 + 0.3, z - d - 0.3, z - d + 0.3], { y0: y - 0.3, y1: y + 4.4, sight: true });
  for (const s of [-1, 1]) P.block([x + s * (w / 2) - 0.3, x + s * (w / 2) + 0.3, z - d, z], { y0: y - 0.3, y1: y + 4.4, sight: true });
  P.block([x - 3.4, x + 0.2, z - 7.2, z - 2.8], { y0: y - 0.3, y1: y + 2.4 });
  P.block([x + 3.6, x + 5.2, z - 9.7, z - 8.9], { y0: y - 0.3, y1: y + 1.2 });
  P.solid(x - 5.1, z - 9.0, 0.5, { y1: y + 1.1 });
  P.block([x + 3.2, x + 4.0, z - 4.4, z - 2.0], { y0: y - 0.3, y1: y + 2.7 });
}

// --- the wind turbine: a tapered tower, its nacelle, three blades that turn ---
function turbine(P, x, z, y) {
  const g = new THREE.Group();
  const H = 17;
  add(g, cyl(1.6, 1.8, 0.5, 12), CONCRETE, { y: 0.25 });
  add(g, cyl(0.45, 0.85, H, 12), 0xe8e8e4, { y: H / 2 + 0.5 });
  add(g, box(0.5, 0.9, 0.08), 0x9a9890, { y: 1.4, z: 0.8 });
  const head = new THREE.Group();
  add(head, box(1.3, 1.2, 3.0), 0xe8e8e4, { y: 0, z: -0.5 });
  add(head, box(1.32, 0.12, 3.02), ORANGE, { y: 0.4, z: -0.5, shadow: false });
  head.position.set(0, H + 1.0, 0);
  g.add(head);
  g.position.set(x, y, z);
  g.rotation.y = 0.35;
  P.g.add(g);
  P.solid(x, z, 1.7, { y0: y - 0.3, y1: y + 3 });
  const rotor = new THREE.Group();
  add(rotor, cone(0.55, 1.1, 10), 0xe8e8e4, { rx: HALF, z: 0.55 });
  for (let k = 0; k < 3; k++) {
    const blade = new THREE.Group();
    add(blade, box(0.7, 7.6, 0.12), 0xf2f2ee, { y: 4.1 });
    add(blade, box(0.36, 0.8, 0.14), 0xa8322a, { y: 7.6, shadow: false });
    blade.rotation.z = (k / 3) * Math.PI * 2;
    rotor.add(blade);
  }
  const hub = new THREE.Vector3(0, H + 1.0, 1.2).applyAxisAngle(new THREE.Vector3(0, 1, 0), 0.35);
  P.live(rotor, { x: x + hub.x, y: y + hub.y, z: z + hub.z, ry: 0.35 });
  P.animate((dt) => (rotor.rotation.z -= dt * 0.9));
}

// --- the sun tower and its field of mirrors, each turned to the receiver ---
function sunTower(P, x, z, y) {
  const g = new THREE.Group();
  const H = 9;
  latticeLeg(g, [0, 0, 0], [0, H, 0], 1.2, GIRDER, 8);
  add(g, box(1.6, 0.4, 1.6), CONCRETE, { y: 0.2 });
  add(g, box(1.6, 1.4, 1.6), 0x3a3d42, { y: H + 0.7 });
  g.add(glowing(box(1.64, 0.9, 1.64), 0xffe8a0, { y: H + 0.7 }));
  g.add(halo(0xfff0c0, 4.0, { y: H + 0.7, opacity: 0.55 }));
  g.position.set(x, y, z);
  P.g.add(g);
  P.solid(x, z, 1.1, { y0: y - 0.3, y1: y + 3 });
  // the mirrors: in two arcs south-east of the tower, each tilted to throw the sun at the receiver
  const field = new THREE.Group();
  const spots = [];
  for (let row = 0; row < 2; row++) {
    for (let k = 0; k < 4; k++) {
      const a = -0.2 + k * 0.42;
      const r = 5.2 + row * 3.1;
      const mx = Math.sin(a) * r + 0.8;
      const mz = Math.cos(a) * r;
      if (x + mx > 3 || z + mz > -67.5) continue;
      spots.push([mx, mz]);
      add(field, cyl(0.07, 0.07, 1.2, 5), IRON, { x: mx, y: 0.6, z: mz });
      const m = new THREE.Group();
      add(m, box(1.5, 1.1, 0.06), 0x3a3d42, {});
      add(m, box(1.42, 1.02, 0.02), 0xc8e0ea, { z: 0.04, shadow: false });
      const toward = Math.atan2(-mx, -mz);
      m.rotation.set(-0.7, toward + Math.PI, 0, 'YXZ');
      m.position.set(mx, 1.4, mz);
      field.add(m);
    }
  }
  field.position.set(x, y, z);
  P.g.add(field);
  for (const [mx, mz] of spots) P.solid(x + mx, z + mz, 0.75, { y0: y - 0.3, y1: y + 2.0 });
}

// --- the mine yard: the adit's timber portal in the north wall, rails out to a tipple, the ore cart rolling ---
function mineYard(P, ax, y) {
  const wallZ = -16;
  const g = new THREE.Group();
  // the portal: rock heaped about a black mouth, three timber sets going in
  const rand = P.rng;
  for (let k = 0; k < 5; k++) {
    const cx = -4.6 + k * 2.3;
    const pts = [];
    for (let p = 0; p < 9; p++) pts.push([cx + (rand() - 0.5) * 3.2, rand() * 3.6, -0.2 - rand() * 1.6]);
    pts.push([cx - 1.6, 0, 0.3], [cx + 1.6, 0, 0.3], [cx - 1.6, 0, -1.8], [cx + 1.6, 0, -1.8]);
    if (Math.abs(cx) < 2) continue;
    g.add(mesh(hull(pts), tone(0x5c5f66, 0.85 + rand() * 0.25)));
  }
  add(g, box(3.2, 3.0, 0.4), 0x5c5f66, { y: 3.7, z: -0.6 });
  add(g, box(2.2, 2.6, 0.1), 0x0e0e10, { y: 1.3, z: -0.75, shadow: false });
  for (let k = 0; k < 3; k++) {
    const dz = 0.3 - k * 0.5;
    for (const s of [-1, 1]) add(g, box(0.26, 2.7, 0.26), TIMBER, { x: s * 1.15, y: 1.35, z: dz });
    add(g, box(2.7, 0.3, 0.3), TIMBER, { y: 2.8, z: dz });
  }
  add(g, box(1.6, 0.4, 0.06), 0xd8d0b8, { y: 3.3, z: 0.46 });
  // the rails, out to the tipple
  const railLen = 9.5;
  for (const s of [-1, 1]) add(g, box(0.06, 0.08, railLen), BRIGHT, { x: s * 0.45, y: 0.1, z: railLen / 2 - 0.4 });
  for (let k = 0; k < 14; k++) add(g, box(1.3, 0.08, 0.18), TIMBER, { y: 0.04, z: k * 0.68 - 0.2, shadow: false });
  // the tipple: a timber chute over an ore bin
  const tz = railLen + 0.4;
  for (const [sx, sz] of [[-1.2, -0.8], [1.2, -0.8], [-1.2, 1.0], [1.2, 1.0]]) add(g, box(0.25, 2.6, 0.25), TIMBER, { x: sx, y: 1.3, z: tz + sz });
  add(g, box(2.8, 1.4, 2.2), 0x7a5a3a, { y: 2.3, z: tz + 0.1 });
  for (let k = 0; k < 6; k++) add(g, new THREE.DodecahedronGeometry(0.3, 0), 0x6a5a4a, { x: -0.8 + (k % 3) * 0.8, y: 3.0, z: tz + (k < 3 ? -0.3 : 0.4) });
  // the spoil heap and a lamp at the mouth
  g.add(mesh(hull([[-12, 0, 2], [-8, 0, 2], [-12, 0, 8], [-7, 0, 7], [-10, 2.6, 4.5], [-9, 2.0, 6]]), 0x6a6258));
  g.add(glowing(box(0.2, 0.3, 0.2), GLOW_AMBER, { x: 1.5, y: 2.4, z: 0.6 }));
  g.position.set(ax, y, wallZ + 0.6);
  P.g.add(g);
  P.block([ax - 6, ax + 6, wallZ, wallZ + 1.0], { y0: y - 0.3, y1: y + 4, sight: true });
  P.block([ax - 0.75, ax + 0.75, wallZ + 0.4, wallZ + 0.6 + railLen - 1.0], { y0: y - 0.3, y1: y + 0.6 });
  P.block([ax - 1.5, ax + 1.5, wallZ + 0.6 + tz - 1.0, wallZ + 0.6 + tz + 1.3], { y0: y - 0.3, y1: y + 3.0 });
  P.block([ax - 12.2, ax - 6.8, wallZ + 2.4, wallZ + 8.4], { y0: y - 0.3, y1: y + 2.6 });

  // the ore cart: out of the mouth to the tipple and back
  const cart = new THREE.Group();
  add(cart, new THREE.CylinderGeometry(0.75, 0.55, 0.8, 4, 1).rotateY(Math.PI / 4).scale(0.85, 1, 1.25), 0x5a5048, { y: 0.75 });
  for (const [sx, sz] of [[-0.45, -0.4], [0.45, -0.4], [-0.45, 0.4], [0.45, 0.4]]) add(cart, cyl(0.16, 0.16, 0.08, 8), IRON, { x: sx, y: 0.2, z: sz, rz: HALF });
  for (let k = 0; k < 4; k++) add(cart, new THREE.DodecahedronGeometry(0.2, 0), 0x7a6a58, { x: -0.2 + (k % 2) * 0.4, y: 1.12, z: -0.25 + Math.floor(k / 2) * 0.5 });
  P.live(cart, { x: ax, y, z: wallZ + 1 });
  P.animate((dt, t) => {
    const c = (t % 24) / 24;
    const s = c < 0.4 ? c / 0.4 : c < 0.5 ? 1 : c < 0.9 ? 1 - (c - 0.5) / 0.4 : 0;
    cart.position.z = wallZ + 1.2 + (0.5 - 0.5 * Math.cos(s * Math.PI)) * (railLen - 2.4);
  });
}

// --- the headframe: a steel A-frame over the shaft collar, two sheave wheels at its head that turn ---
function headframe(P, x, z, y) {
  const g = new THREE.Group();
  const H = 9;
  add(g, box(3.4, 0.5, 3.4), CONCRETE, { y: 0.25 });
  add(g, box(2.4, 0.52, 2.4), 0x1a1a1c, { y: 0.27, shadow: false });
  for (const sx of [-1, 1]) {
    bar(g, [sx * 1.6, 0.5, -1.4], [sx * 0.8, H, 0], 0.22, GIRDER);
    bar(g, [sx * 1.6, 0.5, 1.4], [sx * 0.8, H, 0], 0.22, GIRDER);
    bar(g, [sx * 0.8, H, 0], [sx * 1.0, 0.5, -5.0], 0.2, GIRDER); // the back legs, raked toward the winding house
  }
  for (const yy of [3, 6]) add(g, box(2.8 - yy * 0.18, 0.14, 0.14), GIRDER, { y: yy, z: 0 });
  add(g, box(2.4, 0.3, 1.6), GIRDER, { y: H + 0.15 });
  // the cage, hung in the shaft's mouth
  add(g, box(1.2, 1.8, 1.0), 0x5a6068, { y: 1.7 });
  add(g, box(1.0, 1.4, 0.02), 0x3a3d42, { y: 1.7, z: 0.5, shadow: false });
  // the winding house behind, its cables running up to the wheels
  add(g, box(3.6, 3.2, 3.0), BRICK, { y: 1.6, z: -6.8 });
  add(g, box(3.9, 0.3, 3.3), 0x4a4f57, { y: 3.35, z: -6.8 });
  g.position.set(x, y, z);
  P.g.add(g);
  P.block([x - 1.9, x + 1.9, z - 1.8, z + 1.8], { y0: y - 0.3, y1: y + 3.5 });
  P.block([x - 1.9, x + 1.9, z - 8.4, z - 5.2], { y0: y - 0.3, y1: y + 3.5, sight: true });
  for (const sx of [-1, 1]) P.solid(x + sx * 1.0, z - 4.6, 0.3, { y1: y + 2.5 });
  const wheels = [];
  for (const sx of [-0.55, 0.55]) {
    const w = PR.gearWheel({ r: 1.0, teeth: 0, spokes: 6, color: 0x5a6068, live: true });
    P.put(w, { x: x + sx, z, y: y + H + 0.3, ry: HALF, solid: false });
    const wh = w.userData.parts?.wheel;
    if (wh) wheels.push(wh);
  }
  const cable = new THREE.Group();
  for (const sx of [-0.55, 0.55]) {
    bar(cable, [sx, H + 1.3, 0], [sx, 3.5, -5.6], 0.04, STEEL, false);
    bar(cable, [sx, H + 0.3, 1.0], [sx, 2.6, 1.0 - 0.6], 0.04, STEEL, false);
  }
  cable.position.set(x, y, z);
  P.g.add(cable);
  P.animate((dt, t) => {
    const turn = Math.sin(t * 0.25) > 0 ? 1 : -1;
    for (const w of wheels) w.rotation.z += dt * 0.8 * turn;
  });
}

// --- the derrick: a tall lattice tower over its drill floor, a rack of pipe; the pump jack nodding beside it ---
function derrick(P, x, z, y) {
  const g = new THREE.Group();
  const H = 15;
  add(g, box(4.4, 1.4, 4.4), 0x5a5048, { y: 0.7 });
  add(g, box(4.6, 0.12, 4.6), TIMBER, { y: 1.46 });
  for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) bar(g, [sx * 2.0, 1.5, sz * 2.0], [sx * 0.45, H, sz * 0.45], 0.16, RED);
  for (let k = 1; k < 7; k++) {
    const yy = 1.5 + k * ((H - 1.5) / 7);
    const r = 2.0 - (k / 7) * 1.55;
    for (const s of [-1, 1]) {
      add(g, box(r * 2, 0.08, 0.08), RED, { y: yy, z: s * r, shadow: false });
      add(g, box(0.08, 0.08, r * 2), RED, { y: yy, x: s * r, shadow: false });
    }
    const r0 = 2.0 - ((k - 1) / 7) * 1.55;
    const y0 = 1.5 + (k - 1) * ((H - 1.5) / 7);
    bar(g, [-r0, y0, r0], [r, yy, r], 0.05, RED, false);
    bar(g, [r0, y0, -r0], [r, yy, -r], 0.05, RED, false);
  }
  add(g, box(1.3, 0.6, 1.3), GIRDER, { y: H + 0.3 });
  add(g, cyl(0.02, 0.02, 8, 3), STEEL, { y: H - 4 + 0.3, shadow: false });
  add(g, box(0.5, 0.9, 0.5), YELLOW, { y: 9.5 });
  add(g, cyl(0.1, 0.1, 8.5, 6), BRIGHT, { y: 5.4 });
  // the pipe rack beside it
  for (let k = 0; k < 7; k++) add(g, cyl(0.12, 0.12, 5.0, 6), k % 2 ? 0x6a6e74 : 0x8a9096, { x: 3.4 + (k % 4) * 0.26, y: 0.45 + Math.floor(k / 4) * 0.24, z: -0.4, rx: HALF });
  for (const dz of [-2, 1.4]) add(g, box(1.2, 0.35, 0.2), TIMBER, { x: 3.8, y: 0.17, z: dz });
  g.position.set(x, y, z);
  P.g.add(g);
  P.block([x - 2.4, x + 2.4, z - 2.4, z + 2.4], { y0: y - 0.3, y1: y + 2.0, sight: true });
  P.block([x + 3.1, x + 4.5, z - 3.0, z + 2.2], { y0: y - 0.3, y1: y + 1.0 });

  // the pump jack: its samson post, the walking beam nodding, the horse's head, the crank and its weights
  const px = x - 4.5;
  const pz = z + 2.5;
  const base = new THREE.Group();
  add(base, box(1.2, 0.3, 4.6), CONCRETE, { y: 0.15 });
  for (const s of [-1, 1]) bar(base, [s * 0.4, 0.3, 0.6], [s * 0.15, 2.6, 0], 0.16, GIRDER);
  bar(base, [0, 0.3, -1.0], [0, 2.6, 0], 0.16, GIRDER);
  add(base, box(0.7, 0.7, 0.9), 0x3a3d42, { y: 0.65, z: -1.6 });
  add(base, cyl(0.06, 0.06, 1.2, 5), BRIGHT, { y: 0.6, z: 2.0 });
  base.position.set(px, y, pz);
  P.g.add(base);
  P.block([px - 0.7, px + 0.7, pz - 2.4, pz + 2.4], { y0: y - 0.3, y1: y + 3.4 });
  const beam = new THREE.Group();
  add(beam, box(0.26, 0.36, 3.6), ORANGE, {});
  add(beam, box(0.3, 1.0, 0.5), ORANGE, { z: 1.9, y: -0.2 });
  add(beam, cyl(0.02, 0.02, 1.8, 3), STEEL, { z: 2.1, y: -1.4, shadow: false });
  P.live(beam, { x: px, y: y + 2.7, z: pz });
  const crank = new THREE.Group();
  for (const s of [-1, 1]) add(crank, box(0.12, 1.2, 0.5), 0x3a3d42, { x: s * 0.42, y: -0.4 });
  P.live(crank, { x: px, y: y + 1.0, z: pz - 1.6 });
  P.animate((dt, t) => {
    const a = t * 1.1;
    crank.rotation.x = a;
    beam.rotation.x = 0.22 * Math.sin(a);
  });
}

// a wind sock on its mast (Survey Hall's flying weather)
function windsock() {
  const g = new THREE.Group();
  add(g, cyl(0.06, 0.09, 6, 6), 0xd8d8d0, { y: 3 });
  add(g, hoop(0.3, 0.03, 10, 4), IRON, { y: 5.8, x: 0.3, ry: HALF });
  for (let k = 0; k < 4; k++) add(g, cyl(0.3 - k * 0.05, 0.25 - k * 0.05, 0.5, 8), k % 2 ? 0xf2f2ee : ORANGE, { x: 0.55 + k * 0.48, y: 5.8 - k * 0.12, rz: HALF - 0.12 });
  g.userData = { prop: 'windsock', solid: { r: 0.25 }, h: 6 };
  return g;
}

// --- the wind tunnel: bellmouth, glass test section with a wing and its smoke, diffuser, the fan turning ---
function windTunnel(P, x, z, y) {
  const g = new THREE.Group();
  const cy = 2.0;
  add(g, box(14.4, 0.4, 2.6), CONCRETE, { y: 0.2 });
  for (const dx of [-5.5, -1.5, 2.5, 5.5]) add(g, box(0.4, cy - 0.4, 0.4), GIRDER, { x: dx, y: 0.2 + (cy - 0.6) / 2 });
  add(g, cyl(1.6, 0.9, 3.2, 12, true), 0x8a9096, { x: -5.6, y: cy, rz: HALF });
  add(g, cyl(1.62, 1.62, 0.2, 12, true), ORANGE, { x: -7.2, y: cy, rz: HALF, shadow: false });
  add(g, box(3.0, 1.6, 1.6), 0xbfe0dc, { x: -2.5, y: cy, shadow: false }); // the glass section
  for (const s of [-1, 1]) for (const t of [-1, 1]) add(g, box(3.0, 0.1, 0.1), GIRDER, { x: -2.5, y: cy + s * 0.8, z: t * 0.8 });
  add(g, new THREE.SphereGeometry(0.4, 10, 4).scale(2.0, 0.22, 1.6), 0xd8d0b8, { x: -2.5, y: cy, rz: 0.1 });
  for (let k = 0; k < 6; k++) {
    const yy = cy - 0.5 + k * 0.2;
    const up = yy > cy ? 0.12 : -0.05;
    g.add(glowing(box(1.3, 0.025, 0.025), GLOW_WHITE, { x: -3.5, y: yy, z: 0 }));
    g.add(glowing(box(1.4, 0.025, 0.025), GLOW_WHITE, { x: -1.7, y: yy + up * 0.6, z: 0, rz: up * 0.35 }));
  }
  add(g, cyl(1.0, 1.4, 6.0, 12, true), 0x8a9096, { x: 2.0, y: cy, rz: HALF });
  add(g, cyl(1.45, 1.45, 1.4, 12), 0x5a6068, { x: 5.6, y: cy, rz: HALF });
  add(g, box(1.6, 1.0, 1.2), 0x3a5a7a, { x: 5.6, y: 0.9 }); // the motor
  // the control hut's window and dials
  add(g, box(1.6, 1.6, 1.0), 0x5a6068, { x: -2.5, y: 0.9, z: -2.0 });
  g.add(glowing(box(1.0, 0.5, 0.02), tone(GLOW_AMBER, 0.6), { x: -2.5, y: 1.2, z: -1.48 }));
  g.position.set(x, y, z);
  P.g.add(g);
  P.block([x - 7.4, x + 6.5, z - 1.6, z + 1.6], { y0: y - 0.3, y1: y + cy + 1.6, sight: true });
  P.block([x - 3.4, x - 1.6, z - 2.6, z - 1.4], { y0: y - 0.3, y1: y + 1.8 });
  const fan = PR.gearWheel({ r: 1.3, teeth: 0, spokes: 8, color: 0x3a3d42, live: true });
  P.put(fan, { x: x + 6.32, z, y: y + cy - 1.3, ry: HALF, solid: false });
  const wheel = fan.userData.parts?.wheel;
  if (wheel) P.animate((dt) => (wheel.rotation.z -= dt * 5));
}

// --- the pilot plant along the Crucible's north side: three columns with their trays, pipes, a glass roof over ---
function pilotPlant(P, x, z, y) {
  const g = new THREE.Group();
  const len = 13;
  // the glass roof on its iron frame, the columns rising through it
  for (const dx of [-len / 2, -len / 6, len / 6, len / 2]) for (const dz of [-2.8, 2.4]) add(g, box(0.2, 5.2, 0.2), GIRDER, { x: dx, y: 2.6, z: dz });
  for (const dz of [-2.8, 2.4]) add(g, box(len + 0.2, 0.2, 0.2), GIRDER, { y: 5.2, z: dz });
  add(g, box(len + 0.4, 0.06, 5.6), 0xbfe0dc, { y: 5.45, z: -0.2, rx: -0.08, shadow: false });
  for (let k = 0; k <= 6; k++) add(g, box(0.06, 0.1, 5.6), GIRDER, { x: -len / 2 + (k * len) / 6, y: 5.5, z: -0.2, rx: -0.08, shadow: false });
  const columns = [[-4.2, 0.65, 9.5], [0.2, 0.85, 11.5], [4.2, 0.55, 8]];
  for (const [cx, r, h] of columns) {
    add(g, cyl(r, r, h, 12), 0xa8aeb4, { x: cx, y: h / 2, z: -0.6 });
    add(g, ball(r, 12, 4), 0xa8aeb4, { x: cx, y: h, z: -0.6 });
    for (let k = 1; k < 5; k++) add(g, cyl(r + 0.05, r + 0.05, 0.1, 12), 0x6a6e74, { x: cx, y: (k * h) / 5, z: -0.6, shadow: false });
    // a ladder and a cage up its side
    add(g, box(0.4, h - 1, 0.04), YELLOW, { x: cx, y: (h - 1) / 2 + 0.5, z: -0.6 + r + 0.1, shadow: false });
  }
  // the pipes between them and to the hall
  for (const [x0, x1, yy] of [[-4.2, 0.2, 7.5], [0.2, 4.2, 6.5], [-4.2, 4.2, 2.4]]) add(g, cyl(0.12, 0.12, x1 - x0, 6), COPPER, { x: (x0 + x1) / 2, y: yy, z: -0.1, rz: HALF });
  for (const cx of [-4.2, 0.2, 4.2]) add(g, cyl(0.1, 0.1, 2.0, 6), COPPER, { x: cx, y: 1.2, z: 0.6 });
  add(g, box(1.6, 1.2, 1.0), 0x3a5a7a, { x: -1.9, y: 0.6, z: 1.4 }); // the reboiler's pump
  g.add(glowing(box(0.5, 0.3, 0.02), tone(0x8cf08a, 0.6), { x: -1.9, y: 0.9, z: 1.91 }));
  for (const [tx, h] of [[2.3, 2.2], [5.6, 1.8]]) add(g, cyl(0.6, 0.6, h, 10), COPPER, { x: tx, y: h / 2, z: 1.4 });
  g.position.set(x, y, z);
  P.g.add(g);
  for (const [cx, r] of columns) P.solid(x + cx, z - 0.6, r + 0.25, { y0: y - 0.3, y1: y + 5 });
  for (const dx of [-len / 2, -len / 6, len / 6, len / 2]) for (const dz of [-2.8, 2.4]) P.solid(x + dx, z + dz, 0.2, { y0: y - 0.3, y1: y + 5 });
  P.block([x - 2.7, x - 1.1, z + 0.9, z + 1.9], { y0: y - 0.3, y1: y + 1.3 });
  for (const [tx] of [[2.3], [5.6]]) P.solid(x + tx, z + 1.4, 0.65, { y0: y - 0.3, y1: y + 2.3 });
  P.block([x - 4.4, x + 4.4, z - 0.9, z + 0.8], { y0: y - 0.3, y1: y + 2.7 });
}

// --- the Crucible's brick stack, banded, its smoke drifting off on the wind ---
function stack(P, x, z, y) {
  const g = new THREE.Group();
  const H = 19;
  add(g, box(3.2, 1.6, 3.2), CONCRETE, { y: 0.8 });
  add(g, cyl(1.1, 1.5, H, 10), BRICK, { y: H / 2 + 1.6 });
  for (const h of [5, 9, 13, 17]) add(g, cyl(1.5 - (h / H) * 0.4 + 0.08, 1.5 - (h / H) * 0.4 + 0.08, 0.3, 10), tone(BRICK, 0.75), { y: h + 1.6, shadow: false });
  add(g, cyl(1.3, 1.15, 0.8, 10), 0x2c2a2a, { y: H + 1.9 });
  add(g, box(0.1, H - 2, 0.1), BRIGHT, { x: 1.2, y: (H - 2) / 2 + 2, z: 0.6, shadow: false }); // the lightning conductor
  g.position.set(x, y, z);
  P.g.add(g);
  P.block([x - 1.6, x + 1.6, z - 1.6, z + 1.6], { y0: y - 0.3, y1: y + H, sight: true });
  // the smoke: four puffs rising and swelling, each started again at the stack's mouth
  const smoke = new THREE.Group();
  const puffs = [];
  for (let k = 0; k < 4; k++) {
    const p = new THREE.Group();
    add(p, new THREE.IcosahedronGeometry(1, 0), 0xb8b4ae, { shadow: false });
    smoke.add(p);
    puffs.push(p);
  }
  P.live(smoke, { x, y: y + H + 2.2, z });
  P.animate((dt, t) => {
    for (let k = 0; k < puffs.length; k++) {
      const c = ((t * 0.08 + k / puffs.length) % 1);
      const p = puffs[k];
      p.position.set(c * 7, c * 6, -c * 3);
      p.scale.setScalar(0.8 + c * 2.4);
      p.rotation.y = c * 2 + k;
      p.visible = c > 0.03 && c < 0.97;
    }
  });
}

// --- the reactor pool under its copper dome: a round pool glowing blue, the core's rods down in it, a rail round ---
function reactorPool(P, x, z, y) {
  const g = new THREE.Group();
  const r = 4.2;
  add(g, cyl(r + 0.6, r + 0.8, 0.9, 16), CONCRETE, { y: 0.45 });
  add(g, cyl(2.2, 2.2, 0.06, 16), 0x2a4a6a, { y: 0.88 });
  g.add(glowing(cyl(2.1, 2.1, 0.02, 16), 0x4ab0ff, { y: 0.92 }));
  g.add(glowing(cyl(0.7, 0.7, 0.03, 10), 0x9ae0ff, { y: 0.94 }));
  for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) if (Math.abs(i) + Math.abs(j) < 4) add(g, box(0.12, 0.04, 0.12), 0x8a9096, { x: i * 0.22, y: 0.95, z: j * 0.22, shadow: false });
  g.add(halo(0x5ab8ff, 6, { y: 1.6, opacity: 0.5 }));
  // the bridge over the pool with its hoist
  ibeam(g, 5.0, { y: 1.3, h: 0.24, w: 0.4, color: YELLOW });
  add(g, box(0.5, 0.4, 0.5), 0x3a3d42, { y: 1.6 });
  // the dome on eight copper-clad columns
  for (let k = 0; k < 8; k++) {
    const a = (k / 8) * Math.PI * 2;
    add(g, cyl(0.22, 0.26, 4.6, 8), COPPER, { x: Math.cos(a) * r, y: 0.9 + 2.3, z: Math.sin(a) * r });
  }
  add(g, cyl(r + 0.3, r + 0.3, 0.5, 16), 0x8a4a28, { y: 5.75 });
  add(g, new THREE.SphereGeometry(r + 0.2, 16, 6, 0, Math.PI * 2, 0, HALF), 0x6fae98, { y: 6.0 });
  add(g, cyl(0.25, 0.4, 0.8, 8), 0x6fae98, { y: 10.5 });
  // the rail round the pool's lip
  add(g, hoop(2.6, 0.04, 24, 4), YELLOW, { y: 1.9, rx: HALF });
  for (let k = 0; k < 10; k++) {
    const a = (k / 10) * Math.PI * 2;
    add(g, box(0.05, 1.0, 0.05), YELLOW, { x: Math.cos(a) * 2.6, y: 1.4, z: Math.sin(a) * 2.6 });
  }
  // the steps up onto its rim (the rim is a step and a leap: drawn, not walked)
  add(g, box(2.2, 0.45, 1.0), CONCRETE, { y: 0.22, z: r + 1.1 });
  g.position.set(x, y, z);
  P.g.add(g);
  P.solid(x, z, r + 0.8, { y0: y - 0.3, y1: y + 1.75 });
  for (let k = 0; k < 8; k++) {
    const a = (k / 8) * Math.PI * 2;
    P.solid(x + Math.cos(a) * r, z + Math.sin(a) * r, 0.3, { y0: y - 0.3, y1: y + 5.6 });
  }
  P.put(PR.statue({ kind: 'globe', colors: P.palette.cloth }), { x: x + 6.6, z: z + 5.2 });
}

// --- the Beacon Hall's lantern: a glass room on its roof, a lamp in it, the beam sweeping round at dusk ---
function beaconLantern(P, B) {
  const r = B.plan?.roofRect;
  if (!r) return;
  const c = B.frame.pt((r.x0 + r.x1) / 2, (r.z0 + r.z1) / 2);
  const top = B.y + r.y + (B.roofHeight ?? 0.6);
  const g = new THREE.Group();
  add(g, box(3.0, 0.5, 3.0), 0x6a3426, { y: 0.25 });
  for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) add(g, box(0.16, 2.2, 0.16), IRON, { x: sx * 1.25, y: 1.6, z: sz * 1.25 });
  add(g, box(2.5, 2.0, 2.5), 0xd8eef0, { y: 1.5, shadow: false });
  add(g, cyl(1.9, 1.9, 0.3, 8), IRON, { y: 2.85 });
  add(g, cone(1.6, 1.4, 8), 0x6fae98, { y: 3.7 });
  add(g, cyl(0.06, 0.06, 1.2, 4), IRON, { y: 4.9 });
  g.add(glowing(ball(0.45, 10, 8), 0xfff0c0, { y: 1.5 }));
  g.add(halo(0xfff0c0, 4.5, { y: 1.5, opacity: 0.55 }));
  g.position.set(c.x, top, c.z);
  P.g.add(g);
  // the beam: two long pale cones back to back, turning; seen at dusk and after
  const mat = new THREE.MeshBasicMaterial({ color: 0xfff2c8, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });
  mat.userData.own = true;
  const beam = new THREE.Group();
  for (const s of [-1, 1]) {
    const m = new THREE.Mesh(new THREE.ConeGeometry(2.6, 34, 10, 1, true).translate(0, -17, 0).rotateZ(s * HALF), mat);
    beam.add(m);
  }
  P.live(beam, { x: c.x, y: top + 1.5, z: c.z });
  P.animate((dt) => {
    beam.rotation.y += dt * 0.5;
    const night = daylight.night ?? 0;
    mat.opacity = 0.12 * Math.max(0, night - 0.15);
    beam.visible = mat.opacity > 0.005;
  });
}

// --- the drill tower: a brick tower of five floors, open windows, a hose hung inside, red doors, a ladder ---
function drillTower(P, x, z, y) {
  const g = new THREE.Group();
  const w = 4.4;
  const H = 15;
  add(g, box(w, H, w), BRICK, { y: H / 2 });
  for (let f = 0; f < 5; f++) {
    const yy = 1.6 + f * 2.8;
    for (const [sx, sz, ry] of [[0, w / 2, 0], [w / 2, 0, HALF], [-w / 2, 0, HALF]]) {
      add(g, box(1.1, 1.5, 0.12), 0x1a1a1c, { x: sx * 1.005, y: yy + 0.6, z: sz * 1.005, ry, shadow: false });
      add(g, box(1.3, 0.12, 0.3), CONCRETE, { x: sx, y: yy - 0.15, z: sz, ry, shadow: false });
    }
  }
  add(g, box(w + 0.4, 0.5, w + 0.4), tone(BRICK, 0.75), { y: H + 0.25 });
  add(g, box(1.6, 2.4, 0.12), RED, { x: 0, y: 1.2, z: -w / 2 - 0.02 });
  add(g, box(0.5, 6.0, 0.06), 0xd8d0a0, { x: 1.2, y: 9.4, z: w / 2 + 0.03, shadow: false }); // the hose hanging out to dry
  // a ladder raised against it, and a hydrant at its foot
  bar(g, [-1.4, 0, w / 2 + 2.8], [-1.4, 9.6, w / 2 + 0.2], 0.08, 0xc8c8c0);
  bar(g, [-0.8, 0, w / 2 + 2.8], [-0.8, 9.6, w / 2 + 0.2], 0.08, 0xc8c8c0);
  for (let k = 1; k < 24; k++) {
    const t = k / 24;
    add(g, box(0.6, 0.05, 0.05), 0xc8c8c0, { x: -1.1, y: t * 9.6, z: w / 2 + 2.8 - t * 2.6, shadow: false });
  }
  add(g, cyl(0.2, 0.24, 0.8, 8), RED, { x: 2.8, y: 0.4, z: w / 2 + 1.2 });
  add(g, ball(0.2, 8, 4), RED, { x: 2.8, y: 0.8, z: w / 2 + 1.2 });
  g.position.set(x, y, z);
  P.g.add(g);
  P.block([x - w / 2, x + w / 2, z - w / 2, z + w / 2], { y0: y - 0.3, y1: y + H, sight: true });
  P.block([x - 1.7, x - 0.5, z + w / 2, z + w / 2 + 3.0], { y0: y - 0.3, y1: y + 2.0 });
  P.solid(x + 2.8, z + w / 2 + 1.2, 0.35, { y1: y + 1.0 });
}

// --- the prism bench: a stone table, a slit, a great glass prism, a white screen and the colours fanned on it ---
function prismBench(P, x, z, y) {
  const g = new THREE.Group();
  add(g, box(3.0, 0.9, 1.0), CONCRETE, { y: 0.45 });
  add(g, box(3.1, 0.08, 1.1), tone(CONCRETE, 1.1), { y: 0.94 });
  add(g, box(0.06, 0.5, 0.6), IRON, { x: -1.3, y: 1.23 });
  g.add(glowing(box(0.9, 0.02, 0.02), GLOW_WHITE, { x: -0.8, y: 1.2 }));
  const prism = new THREE.CylinderGeometry(0.28, 0.28, 0.5, 3);
  add(g, prism, 0xd8eef0, { y: 1.23, rz: 0 });
  const spectrum = [0x8a3aff, 0x3a6aff, 0x3ad0ff, 0x5aff6a, 0xffe03a, 0xff8a3a, 0xff3a3a];
  for (let k = 0; k < 7; k++) {
    const a = -0.22 + k * 0.07;
    g.add(glowing(box(1.1, 0.012, 0.012), spectrum[k], { x: 0.65, y: 1.2 + Math.sin(a) * 0.4, z: 0, rz: a }));
    g.add(glowing(box(0.02, 0.07, 0.12), spectrum[k], { x: 1.27, y: 1.08 + k * 0.07 }));
  }
  add(g, box(0.06, 0.8, 0.8), 0xf2f0e8, { x: 1.32, y: 1.3 });
  g.position.set(x, y, z);
  g.rotation.y = Math.PI;
  P.g.add(g);
  P.block([x - 1.6, x + 1.6, z - 0.6, z + 0.6], { y0: y - 0.3, y1: y + 1.7 });
}

// --- the dry dock: a hull on keel blocks, held by shores, a scaffold at her side, the dock gate at the south end ---
function dryDock(P, x, z) {
  const Y = P.groundAt(x, z);
  const g = new THREE.Group();
  const L = 15;
  // the keel blocks
  for (let k = 0; k < 7; k++) add(g, box(1.0, 0.9, 0.8), TIMBER, { y: 0.45, z: -L / 2 + 1.5 + k * 2.0 });
  // the hull: a long half-shell, red below the waterline, black above, her deck and a deckhouse
  const hullGeo = new THREE.SphereGeometry(1, 16, 6, 0, Math.PI * 2, HALF, HALF).scale(2.9, 3.0, L / 2);
  add(g, hullGeo, 0xa8322a, { y: 3.9 });
  add(g, new THREE.CylinderGeometry(2.92, 2.92, L * 0.92, 16, 1, true, -HALF, Math.PI).rotateX(HALF).scale(1, 0.35, 1), 0x2a2a2e, { y: 3.9 });
  add(g, box(5.6, 0.2, L * 0.86), 0x8a6a48, { y: 4.85 });
  add(g, box(2.6, 1.6, 3.6), 0xe8e4d8, { y: 5.75, z: 2.0 });
  add(g, box(2.8, 0.2, 3.8), 0x4a4f57, { y: 6.6, z: 2.0 });
  add(g, cyl(0.35, 0.4, 1.8, 8), ORANGE, { y: 7.4, z: 1.4 });
  add(g, cyl(0.08, 0.08, 5, 5), TIMBER, { y: 7.2, z: -3.6 });
  // the propeller and rudder at her stern
  add(g, box(0.2, 1.6, 1.2), 0x3a3d42, { y: 2.0, z: L / 2 + 0.3 });
  for (let k = 0; k < 3; k++) add(g, box(0.12, 0.9, 0.35), BRASS, { y: 1.7, z: L / 2 - 0.4, x: 0, rz: (k / 3) * Math.PI * 2 });
  // the shores: timbers raked from the dock floor to her sides
  for (let k = 0; k < 5; k++) {
    const sz = -L / 2 + 2.5 + k * 2.5;
    for (const s of [-1, 1]) bar(g, [s * 5.4, 0, sz], [s * 2.6, 3.0, sz], 0.2, TIMBER);
  }
  // the dock's stepped side walls (altars) along the west, the gate at the south end, a capstan on the quay
  for (let k = 0; k < 4; k++) add(g, box(0.6, 0.6, 20), tone(CONCRETE, 0.9 + k * 0.04), { x: -8.2 + k * 0.6, y: 0.3 + k * 0.6, z: 0 });
  add(g, box(16, 7.0, 1.2), 0x4a4f57, { x: 0, y: 3.5, z: 10.4 });
  for (let k = 0; k < 4; k++) add(g, box(16.2, 0.2, 1.3), YELLOW, { y: 1 + k * 1.6, z: 10.4, shadow: false });
  // a scaffold at her port side
  const sc = PR.scaffold({ w: 4, h: 4, d: 1.2, lift: 2 });
  sc.position.set(-4.4, 0, -2.5);
  sc.rotation.y = HALF;
  g.add(sc);
  g.position.set(x, Y, z);
  P.g.add(g);
  P.block([x - 3.0, x + 3.0, z - L / 2 - 0.2, z + L / 2 + 0.8], { y0: Y - 0.3, y1: Y + 6.5, sight: true });
  for (let k = 0; k < 5; k++) for (const s of [-1, 1]) P.solid(x + s * 4.7, z - L / 2 + 2.5 + k * 2.5, 0.35, { y0: Y - 0.3, y1: Y + 2.0 });
  P.block([x - 8.5, x - 6.0, z - 10, z + 10], { y0: Y - 0.3, y1: Y + 2.7 });
  P.block([x - 5.2, x - 3.6, z - 4.6, z - 0.4], { y0: Y - 0.3, y1: Y + 4.4 });
  P.block([x - 8.5, x + 8.0, z + 9.6, z + 11.2], { y0: Y - 0.3, y1: Y + 7.0, sight: true });
  // on the quay above: bollards and a capstan
  for (const qz of [28, 33, 38]) P.put(PR.bollard({ kind: 'iron', h: 0.7 }), { x: -11, z: qz });
  P.put(PR.anvil({ hammer: true }), { x: -8.4, z: 41.5, ry: HALF });
}
