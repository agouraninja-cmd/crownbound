import * as THREE from 'three';
import { mesh, tone } from '../meshUtils.js';
import * as CAT from '../../school/catalogue.js';
import { createPeak, glowing, halo, hallsOf } from './kit.js';
import * as PR from './props.js';
import { beam } from './props.js';
import { LABS, ROOMS, C, GLOW, box, cyl, ball, hoop, HALF, add, lit, seven, racquet } from './sports-parts.js';

// LAURELCREST — the Sports Campus. White stone, royal blue and gold; a summit built round a stadium.
//
//            north meadow (lawn) · the north look-out                                  y 1.5
//      the climbing tower    [ the Clubhouse + its press box ]   the Victory Flame   [ the Training Hall ]  bridge ► Greenmantle
//                     ── north stands ──                                         the taping porch
//   [ the        ]  the practice    │                                 │  east     ┌──────────────────┐
//   [ Fieldhouse ]  field (lawn)    │  THE STADIUM BOWL  y −4.5       │  stands   │ the tennis courts │ y −1.5
//   [ faces east ]                  │  the track, the pitch, goals    │  scoreboard└─────── steps ────┘
//   bridge ◄ Heartsease  west stands │  four floodlight masts          │  the east walk y 0
//   the pool · the diving platform  ── south stands, the field steps ──
//   (y 1.5 · its platform 4.5)        THE PLAZA y 0: the runner on his dais, the Hall of Champions,
//                                    the Laurel Crown, the flag avenue, lawns of birch and pine
//                                    ─── the dock steps ───  the dock pad y −3 (the counselor; the blimp, south)
//
// THE LAND (x east, z south): the plaza at 0 is the summit's front room; north of it the stadium is SUNK into the
// mountain, its field at −4.5, ringed by stands that climb to whatever pad stands behind each side (the plaza,
// the west terrace and the north terrace at 1.5, the east walk at 0) — so a man on any of them looks down into
// the bowl. The field steps cut through the south stands. West (y 1.5): the Fieldhouse facing EAST over its
// practice field ("tall doors that open onto the practice field"), the climbing tower north of it, the pool and
// its diving platform (4.5, a stair up its back; its pool side open to leap) south of it. North (1.5): the
// Clubhouse facing SOUTH across the field — its gallery glassed in as the press box — and the Victory Flame on
// its column. North-east (1.5): the Training Hall facing south, its balcony over the tennis courts (−1.5),
// reached down a stair from the east walk. The dock pad (−3) below the plaza to the south.
// SIGHT LINES: from the dock steps, straight up the flag avenue to the runner's statue, the bowl and the
// Clubhouse beyond it; the floodlight masts and the flame's column are the skyline, seen from every pad.
// Bridges: west from the west terrace (z −12) toward Heartsease, east from the north-east terrace (z −86)
// toward Greenmantle. Look-outs: the stadium from the plaza's rail, the dive platform, the north meadow, the
// north-east corner and the dock.
//
// Every room of the catalogue's three halls is furnished (sports-parts.js): the Performance Lab's running frame and
// force plates, the Strength Room's racks and sled, the Gym Floor's court and climbing wall, the Treatment Room's
// tables and taping bench, the Press Box's desk and stats board — and the two ordinary rooms for their subject.

const cap = (s) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : s);
const hallName = (id) => cap(CAT.HALLS?.[id]?.name ?? id);
const peakName = (id) => CAT.CAMPUSES?.[id]?.name ?? id;

const FIELD_Y = -4.5;
const TRACK = { cx: 0, cz: -40, half: 17, r0: 13, lanes: 6, lane: 0.73 }; // the oval: straights' half-length, inner radius
const GOLD = 0xd8b040;
const BRONZE = 0x9a6a34;
const STONE = 0xe8e2d4;

export function buildPeak({ clock = () => new Date() } = {}) {
  const P = createPeak({ id: 'sports', clock, bridge: 'stone' });
  const pal = P.palette;
  const rng = P.rng;

  // ==================================================================================
  // THE LAND
  // ==================================================================================
  // (pads at one height that overlap: the first declared draws its ground there — the lawns before the paving)
  P.pad('plaza-lawn-w', [-40, -12, 13, 23], 0, { ground: 'lawn', rail: 'balustrade', face: 'rock' });
  P.pad('plaza-lawn-e', [12, 40, 13, 23], 0, { ground: 'lawn', rail: 'balustrade', face: 'rock' });
  P.pad('plaza', [-42, 42, -12, 24], 0, { ground: 'paving', rail: 'balustrade', face: 'rock' });
  // the bowl: the field, sunk 4.5 below the plaza
  P.pad('field', [-36, 36, -60, -20], FIELD_Y, { ground: 'lawn', color: 0x4f9e3c, rail: 'iron', face: 'wall' });
  P.stair('field-steps', [-3, 3, -20, -12], 'z', FIELD_Y, 0);
  // the dock pad below the plaza
  P.pad('dock-pad', [-20, 20, 32, 44], -3, { ground: 'paving', rail: 'balustrade', face: 'rock' });
  P.pad('dock-lip-w', [-20, -5, 24, 32], -3, { ground: 'paving', rail: 'balustrade', face: 'rock' });
  P.pad('dock-lip-e', [5, 20, 24, 32], -3, { ground: 'paving', rail: 'balustrade', face: 'rock' });
  P.stair('dock-steps', [-5, 5, 24, 32], 'z', 0, -3);
  // the west terrace: the practice field, the Fieldhouse, the climbing tower; the pool to the south
  P.pad('practice', [-78, -50, -64, -30], 1.5, { ground: 'lawn', color: 0x5aa844, rail: 'parapet', face: 'wall' });
  P.pad('west-gravel', [-98, -46, -90, -66], 1.5, { ground: 'gravel', rail: 'parapet', face: 'wall' });
  P.pad('west', [-98, -46, -90, -4], 1.5, { ground: 'paving', rail: 'parapet', face: 'wall' });
  P.pad('pooldeck', [-90, -46, -4, 24], 1.5, { ground: 'checker', rail: 'parapet', face: 'wall' });
  P.pad('pool-nw', [-98, -90, -4, 2], 1.5, { ground: 'checker', rail: 'parapet', face: 'wall' });
  P.pad('pool-sw', [-98, -90, 20, 24], 1.5, { ground: 'checker', rail: 'parapet', face: 'wall' });
  P.pad('pool', [-90, -64, 2, 16], 1.5, { ground: 'water', depth: 3.2, steps: 'e' });
  P.pad('dive', [-98, -90, 2, 14], 4.5, { ground: 'paving', rail: 'iron', face: 'wall', leap: ['e'] });
  P.stair('dive-steps', [-96, -92, 14, 20], 'z', 4.5, 1.5);
  P.pad('west-lip-n', [-46, -42, -12, 2], 1.5, { ground: 'paving', rail: 'parapet', face: 'wall' });
  P.pad('west-lip-s', [-46, -42, 10, 24], 1.5, { ground: 'checker', rail: 'parapet', face: 'wall' });
  P.stair('west-steps', [-46, -42, 2, 10], 'x', 1.5, 0);
  // the north terrace: the Clubhouse, the flame; the meadow behind
  P.pad('north-meadow', [-46, 56, -96, -86], 1.5, { ground: 'lawn', rail: 'hedge', face: 'rock' });
  P.pad('north', [-46, 56, -96, -68], 1.5, { ground: 'paving', rail: 'parapet', face: 'wall' });
  P.pad('east-n', [56, 96, -96, -64], 1.5, { ground: 'paving', rail: 'parapet', face: 'wall' });
  // the east walk, down to the tennis courts
  P.pad('east-walk', [42, 56, -62, 24], 0, { ground: 'cobble', rail: 'balustrade', face: 'rock' });
  P.stair('ne-steps', [46, 56, -68, -62], 'z', 1.5, 0);
  P.pad('tennis', [60, 96, -64, -20], -1.5, { ground: 'court', color: 0x3f7f5a, rail: 'iron', face: 'wall' });
  P.stair('tennis-steps', [56, 60, -30, -24], 'x', 0, -1.5);

  // ==================================================================================
  // THE HALLS (every one the catalogue gives Laurelcrest)
  // ==================================================================================
  const STYLE = {
    // the Fieldhouse: timber and glass, its own barrel roof (shell), facing its practice field
    fieldhouse: {
      shell: true, arcade: 'post', windows: 'square', large: ['tuilagi', 'landreneau'], people: false,
      palette: { wall: 0xc49466, wallLight: 0xe0bb8a, wallDark: 0x8a6038, deep: 0x6a4a2e },
    },
    // the Training Hall: low sandstone, a hip roof
    trainers: {
      roof: 'hip', arcade: 'arch', windows: 'arch', large: true, people: false,
      palette: { wall: 0xd8b98a, wallLight: 0xead2a8, wallDark: 0xb09068, deep: 0x8a7050, roof: 0x8a4a3a, roofDark: 0x6a3428 },
    },
    // the Clubhouse: white and royal blue, flat-roofed, its gallery the press box
    clubhouse: { roof: 'flat', arcade: 'column', windows: 'square', large: true, people: false },
  };
  const PLACING = {
    fieldhouse: { x: -80, z: -46, face: 'e' },
    clubhouse: { x: -5, z: -70, face: 's' },
    trainers: { x: 68, z: -68, face: 's' },
  };
  const H = {};
  for (const id of hallsOf('sports')) {
    if (!PLACING[id]) throw new Error(`Laurelcrest: the catalogue gives it a hall "${id}" that sports.js has no plot for`);
    H[id] = P.hall(id, PLACING[id], STYLE[id] ?? {});
  }
  for (const hall of Object.values(H)) {
    for (const R of Object.values(hall.rooms)) {
      const build = LABS[R.lab] ?? ROOMS[R.id] ?? null;
      if (build) build(R, rng, hall === H.fieldhouse ? { ...pal, ...STYLE.fieldhouse.palette } : hall === H.trainers ? { ...pal, ...STYLE.trainers.palette } : pal);
      else plainRoom(R);
    }
  }
  if (H.fieldhouse) barrelRoof(P, H.fieldhouse);
  if (H.clubhouse) pressBox(P, H.clubhouse);
  if (H.trainers) firstAidBanner(H.trainers);

  // ==================================================================================
  // THE STADIUM: the stands, the track and the pitch, the floodlights, the runners
  // ==================================================================================
  stands(P, [-36, -3, -20, -12], 's', FIELD_Y, 0, 7);
  stands(P, [3, 36, -20, -12], 's', FIELD_Y, 0, 7);
  stands(P, [-36, 36, -68, -60], 'n', FIELD_Y, 1.5, 8);
  stands(P, [-46, -36, -60, -20], 'w', FIELD_Y, 1.5, 9);
  stands(P, [36, 42, -60, -20], 'e', FIELD_Y, 0, 6);
  for (const [x, z, x0, x1, z0, z1, top] of [[-41, -64, -46, -36, -68, -60, 1.5], [39, -64, 36, 42, -68, -60, 1.5], [-41, -16, -46, -36, -20, -12, 0.5], [39, -16, 36, 42, -20, -12, 0]]) {
    cornerBlock(P, [x0, x1, z0, z1], top);
    floodlight(P, x, z, top);
  }
  // the NE gap beside the stair to the north terrace
  cornerBlock(P, [42, 46, -68, -62], 1.0);
  track(P);
  for (const [x, ry] of [[-23.6, HALF], [23.6, -HALF]]) P.put(PR.goal({ w: 5.4, h: 2.1, d: 1.6, color: C.white }), { x, z: TRACK.cz, ry });
  runners(P);
  P.person({ id: 'sports:coach', role: 'athlete', x: 5.6, z: -21.6, facing: Math.PI - 0.4, woman: true, chore: 'tally', name: 'Coach Imani', title: 'the track coach', lines: ['Even pace wins more races than a fast start. Watch them on the back straight.', 'Lane eight starts way ahead, but it is the same four hundred meters. Trust the stagger.'] });
  P.exhibit({ x: -6, z: -21.8, y: FIELD_Y, label: 'the running track', title: 'The Running Track', text: 'One lap of the inside lane of a standard track is 400 meters. Each lane farther out is longer around the bends, so in a one-lap race the runners start staggered: lane eight starts about 53 meters ahead of lane one.' });
  scoreboard(P, 51, -40);

  // ==================================================================================
  // THE PLAZA: the runner on his dais, the Hall of Champions, the Laurel Crown, the flag avenue
  // ==================================================================================
  const statue = PR.statue({ kind: 'athlete', color: BRONZE, base: STONE });
  P.put(statue, { x: 0, z: 4 });
  dais(P, 0, 4);
  P.exhibit({ x: 0, z: 7.2, label: 'the runner', title: 'The Runner', text: 'The fastest sprinters touch about 27 miles an hour near the middle of a 100-meter race. Nobody speeds up at the end: the winner is usually the one who slows down least.' });
  champions(P, -29, -4);
  laurel(P, 28, 2);
  P.exhibit({ x: 28, z: 5.6, label: 'the Laurel Crown', title: 'The Laurel Crown', text: 'At the ancient Olympic Games the only prize was a wreath of wild olive. At the Pythian Games at Delphi, held for the god Apollo, the winners were crowned with laurel, and the laurel wreath has stood for victory ever since.' });
  // the flag avenue from the dock steps to the statue
  const FLAGS = [[C.blue, C.yellow, 'band'], [C.red, C.white, 'pennant'], [C.green, C.white, 'stripes'], [C.yellow, C.blue, 'disc'], [C.teal, C.white, 'cross'], [C.orange, C.white, 'quarters']];
  for (let k = 0; k < 6; k++) {
    for (const s of [-1, 1]) {
      const [primary, accent, pattern] = FLAGS[(k + (s > 0 ? 3 : 0)) % FLAGS.length];
      P.put(PR.flagPole({ h: 6.5, w: 1.4, pattern, colors: { primary, accent }, color: pal.metal, stone: STONE }), { x: s * 6, z: 10.5 + k * 2.4 });
    }
  }
  // the promenade along the rail over the bowl: benches facing the field, lamps
  for (const x of [-30, -20, -12, 12, 20, 30]) P.put(PR.bench({ len: 2.0, back: true, color: pal.wood }), { x, z: -9.6, ry: Math.PI });
  for (const [x, z] of [[-38, -9], [-16, -9], [16, -9], [38, -9], [-38, 9], [38, 9], [-10, 22.4], [10, 22.4]]) P.put(PR.lampPost({ h: 3.4, color: 0x2a3a5a }), { x, z });
  // the lawns: birches and pines, flower beds of gentian and edelweiss colours, benches under the trees
  const BLOOMS = [0x3a5ad8, 0xf2efe6, 0xf0c030, 0xe07aa8];
  for (const [x, z, kind] of [[-36, 15, 'birch'], [-30, 20.5, 'pine'], [-22, 15, 'birch'], [-16, 20.5, 'pine'], [36, 15, 'birch'], [30, 20.5, 'pine'], [22, 15, 'birch'], [16, 20.5, 'pine'], [-38.5, 21.5, 'birch'], [38.5, 21.5, 'birch']]) P.put(PR.tree({ kind, rng, h: kind === 'pine' ? 6.5 : 5.2 }), { x, z, solid: false });
  for (const [x, z] of [[-26, 18], [26, 18]]) P.put(PR.flowerBed({ w: 4.4, d: 1.6, blooms: BLOOMS }), { x, z });
  for (const [x, z] of [[-14, 6.5], [14, 6.5], [-14, -1.5], [14, -1.5]]) P.put(PR.flowerBed({ w: 3.2, d: 1.2, blooms: BLOOMS }), { x, z });
  for (const [x, z, ry] of [[-33, 17.6, 0], [33, 17.6, 0], [-19, 17.6, 0], [19, 17.6, 0]]) P.put(PR.bench({ len: 1.8, back: true, color: pal.wood }), { x, z, ry: ry + Math.PI });
  P.put(PR.bunting({ len: 10, h: 3.2, colors: { primary: C.blue, accent: C.yellow } }), { x: 0, z: -11.2, solid: false });
  // people on the plaza
  P.person({ id: 'sports:plaza-student', role: 'student', x: 3.2, z: 7.6, facing: Math.PI + 0.4, woman: true, name: 'Tess', title: 'a student', lines: ['I run the stadium stairs before class. Up the stands, down the stands, ten times.', 'The best part of this campus? Nobody looks at you funny for stretching in the plaza.'] });

  // ==================================================================================
  // THE WEST TERRACE: the practice field, the climbing tower, the pool and the diving platform
  // ==================================================================================
  practiceField(P);
  climbingTower(P, -62, -80);
  pool(P);
  P.exhibit({ x: -76, z: 17.6, y: 1.5, label: 'the pool', title: 'The Pool', text: 'An Olympic pool is 50 meters long; most school pools are 25, called short course. The ropes between the lanes are strings of spinning discs: they turn when a wave hits them and soak it up, so the next lane stays calm.' });
  P.exhibit({ x: -94, z: 7.4, y: 4.5, label: 'the diving platform', title: 'The Diving Platform', text: 'Springboards stand 1 or 3 meters above the water; platforms go up to 10. From the 10-meter tower a diver hits the water at about 30 miles an hour, which is why the entry is made with flat hands and a straight body.' });
  // the west terrace's trees, benches and lamps
  for (const [x, z] of [[-48.5, -86], [-56, -88], [-72, -88], [-90, -88], [-48.5, -68], [-96, -70], [-96, -24]]) P.put(PR.tree({ kind: 'pine', rng, h: 7 }), { x, z, solid: false });
  for (const [x, z] of [[-50, -26], [-50, 20], [-92, -26]]) P.put(PR.lampPost({ h: 3.3, color: 0x2a3a5a }), { x, z, y: 1.5 });
  for (const [x, z, ry] of [[-52, -47, -HALF], [-52, -40, -HALF]]) P.put(PR.bench({ len: 1.8, back: true, color: pal.wood }), { x, z, y: 1.5, ry });

  // ==================================================================================
  // THE NORTH TERRACE: the Victory Flame, the meadow; the Training Hall's porch; the tennis courts
  // ==================================================================================
  victoryFlame(P, 30, -82);
  P.exhibit({ x: 30, z: -77.6, y: 1.5, label: 'the Victory Flame', title: 'The Victory Flame', text: 'The Olympic flame is lit at Olympia, in Greece, with nothing but sunlight focused by a curved mirror. Runners carry it by relay, torch to torch, all the way to the host city, where it lights the cauldron for the length of the Games.' });
  for (const [x, z] of [[-40, -91], [-26, -93], [-12, -91], [14, -93], [26, -90], [44, -93], [52, -88]]) P.put(PR.tree({ kind: rng() < 0.5 ? 'birch' : 'pine', rng, h: 6 }), { x, z, solid: false });
  for (const [x, z] of [[-30, -88.5], [40, -88.5]]) P.put(PR.flowerBed({ w: 4.2, d: 1.4, blooms: BLOOMS }), { x, z });
  for (const [x, z] of [[-6, -88.8], [6, -88.8]]) P.put(PR.bench({ len: 1.8, back: true, color: pal.wood }), { x, z, y: 1.5, ry: Math.PI });
  for (const [x, z] of [[-30, -71], [20, -71], [58, -66]]) P.put(PR.lampPost({ h: 3.3, color: 0x2a3a5a }), { x, z, y: 1.5 });
  tapingPorch(P, 58.5, -71);
  tennis(P);
  P.exhibit({ x: 63, z: -27, y: -1.5, label: 'the tennis courts', title: 'The Tennis Court', text: 'A tennis court is 78 feet long. It is 27 feet wide for singles and 36 for doubles, the extra strips on each side called the alleys. The net is 3 feet high in the middle and 3 and a half at the posts.' });
  for (const [x, z] of [[49, -50], [49, -16], [53, 20]]) P.put(PR.lampPost({ h: 3.3, color: 0x2a3a5a }), { x, z });
  for (const [x, z] of [[54, -8], [54, 12]]) P.put(PR.tree({ kind: 'birch', rng, h: 5 }), { x, z, solid: false });
  P.put(PR.bench({ len: 1.8, back: true, color: pal.wood }), { x: 54.6, z: 2, ry: -HALF });

  // ==================================================================================
  // THE DOCK, THE BRIDGES, THE COUNSELOR, THE SIGNS, THE LOOK-OUTS
  // ==================================================================================
  P.dock({ x: 0, z: 44, face: 's' });
  P.bridge('west', { z: -12 });
  P.bridge('east', { z: -86 });
  P.advisor({ x: 9, z: 36.5, facing: -Math.PI * 0.78 });
  for (const [x, z] of [[-17, 41], [17, 41], [-17, 27], [17, 27]]) P.put(PR.lampPost({ h: 3.1, color: 0x2a3a5a }), { x, z });
  for (const [x, z] of [[-12, 27.5], [12, 27.5]]) P.put(PR.planter({ w: 2.4, d: 1.0, h: 0.5, plant: 'flowers', bloom: 0x3a5ad8, color: STONE }), { x, z });

  const W = P.neighbors[0];
  const E = P.neighbors[1];
  P.sign({ x: -9.6, z: 33.2, ry: 0, title: 'Laurelcrest', lines: ['Up the steps: the plaza and the stadium', `North: ${hallName('clubhouse')}`, `West: ${hallName('fieldhouse')} and the pool`, `North-east: ${hallName('trainers')}`] });
  P.sign({ x: -38, z: 4.5, ry: HALF, title: 'West', lines: [hallName('fieldhouse'), 'The pool and the diving platform', 'The climbing tower', `The bridge to ${peakName(W)}`] });
  P.sign({ x: 45, z: -4, ry: -HALF, title: 'East walk', lines: ['The tennis courts', `${hallName('trainers')}, up the north steps`, `The bridge to ${peakName(E)}`] });
  P.sign({ x: 6.4, z: -9.6, ry: Math.PI, title: 'The stadium', lines: ['Down the steps to the track and field', `${hallName('clubhouse')} across the bowl`, 'Round by the east walk or the west terrace'] });
  P.sign({ x: 51, z: -59.6, ry: Math.PI, title: 'Up the steps', lines: [hallName('trainers'), hallName('clubhouse'), 'The Victory Flame', `The bridge to ${peakName(E)}`] });
  P.sign({ x: 53, z: -32, ry: -HALF, title: 'Down the steps', lines: ['The tennis courts', 'Rackets and balls at the coach’s cart'] });
  P.sign({ x: -48.5, z: -60, y: 1.5, ry: HALF, title: 'West terrace', lines: [`${hallName('fieldhouse')}, across the field`, 'The climbing tower, north', 'The pool, south'] });

  P.view({ id: 'stadium', label: 'look over the stadium', x: -9, z: -10.4, y: 0, at: [0, -6, -40], pitch: -0.12, line: 'The whole bowl at once: the red oval of the track, the pitch inside it, and the Clubhouse watching from across the field.' });
  P.view({ id: 'north', label: 'look out over the fells', x: 0, z: -94.4, y: 1.5, at: [0, -30, -400], line: 'North, the Grimfells roll away in snow and shadow; the wind up here smells of pine and cold stone.' });
  P.view({ id: 'west', label: 'look out from the diving platform', x: -95.6, z: 10.5, y: 4.5, at: [-400, -40, 30], line: 'West across the cloud lies Heartsease, white walls and green roofs, its bridge reaching toward you.' });
  P.view({ id: 'east', label: 'look out to the east', x: 93.6, z: -72, y: 1.5, at: [400, -40, -40], line: 'East, the fields and orchards of Greenmantle spread over their own summit, quilted green and gold.' });
  P.view({ id: 'south', label: 'look out over the cloud', x: -17.4, z: 42, y: -3, at: [-60, -40, 400], line: 'Below, the sea of cloud; the blimps rise out of it like slow whales, bringing students up from the Commons.' });

  // the places a man may be set down in (the test world's "at", the benches)
  P.place('plaza', 0, 0, 12, Math.PI);
  P.place('statue', 0, 0, 8.2, Math.PI);
  P.place('stadium', 0, FIELD_Y, -38, Math.PI);
  P.place('track', -8, FIELD_Y, -24.6, HALF);
  P.place('champions', -27, 0.25, 2.4, Math.PI);
  P.place('laurel', 28, 0, 6.6, Math.PI);
  P.place('scoreboard', 46, 0, -40, HALF);
  P.place('practice', -64, 1.5, -46, -HALF);
  P.place('climbing', -62, 1.5, -74, Math.PI);
  P.place('pool', -76, 1.5, 18.6, Math.PI);
  P.place('dive', -94, 4.5, 8, HALF);
  P.place('flame', 30, 1.5, -76.6, Math.PI);
  P.place('meadow', 0, 1.5, -90, Math.PI);
  P.place('tennis', 78, -1.5, -31.5, Math.PI);
  P.place('porch', 58.6, 1.5, -67.4, Math.PI);
  P.place('east-walk', 49, 0, -20, 0);

  return P.finish();
}

// ======================================================================================
// THE HALLS' OWN TOUCHES
// ======================================================================================

// a room with no lab and no furnishing of its own: a ball, a whistle, a pennant (none at present)
function plainRoom(R) {
  const g = new THREE.Group();
  add(g, ball(0.11, 8, 6), C.orange, { x: -0.15, y: 0.11 });
  add(g, box(0.2, 0.01, 0.28), C.paper, { x: 0.15, y: 0.005 });
  R.add(g, 1.45, 1.55, 0.9, 'board');
}

// the Fieldhouse's barrel roof: a long half-vault of royal blue over the rooms and the arcade, a glass crown
// along its top, ribs, timber gable ends, pennants along the front eave
function barrelRoof(P, H) {
  const r = H.plan.roofRect;
  const g = H.group;
  const len = r.x1 - r.x0;
  const rad = (r.z1 - r.z0) / 2;
  const zm = (r.z0 + r.z1) / 2;
  const rise = 0.5; // the vault's height against its half-width
  const pal = H.palette ?? P.palette;
  const vault = (rr, a0, a1, color, seg) => {
    const geo = new THREE.CylinderGeometry(rr, rr, len, seg, 1, true, a0, a1 - a0);
    geo.rotateZ(HALF);
    geo.scale(1, rise, 1);
    // a cylinder's faces look outward; drawn from both sides by a second copy turned inside out
    g.add(mesh(geo, color, { x: (r.x0 + r.x1) / 2, y: r.y, z: zm }));
  };
  vault(rad, 0, Math.PI * 0.42, 0x2456b8, 9);
  vault(rad, Math.PI * 0.58, Math.PI, 0x2456b8, 9);
  vault(rad + 0.02, Math.PI * 0.42, Math.PI * 0.58, 0xbfe0ec, 3); // the glass crown
  // the inside face of the vault (seen from under the arcade): a second, inward-facing skin, timber
  {
    const geo = new THREE.CylinderGeometry(rad - 0.08, rad - 0.08, len, 12, 1, true, 0, Math.PI);
    geo.rotateZ(HALF);
    geo.scale(1, rise, 1);
    const idx = geo.index.array;
    for (let i = 0; i < idx.length; i += 3) [idx[i + 1], idx[i + 2]] = [idx[i + 2], idx[i + 1]];
    geo.computeVertexNormals();
    g.add(mesh(geo, 0xb88a5a, { x: (r.x0 + r.x1) / 2, y: r.y - 0.02, z: zm, shadow: false }));
  }
  // the ribs, and the gable ends: timber with a fan of glazing
  const n = Math.max(3, Math.round(len / 4.5));
  for (let k = 0; k <= n; k++) {
    const x = r.x0 + (len * k) / n;
    const rib = new THREE.TorusGeometry(rad + 0.06, 0.14, 4, 14, Math.PI);
    rib.rotateY(HALF);
    rib.scale(1, rise, 1);
    g.add(mesh(rib, 0xe8e2d4, { x, y: r.y, z: zm, shadow: false }));
  }
  for (const [x, s] of [[r.x0, -1], [r.x1, 1]]) {
    const end = new THREE.CircleGeometry(rad, 14, 0, Math.PI);
    end.rotateY(s > 0 ? HALF : -HALF);
    end.scale(1, rise, 1);
    g.add(mesh(end, 0xc49466, { x: x - s * 0.02, y: r.y, z: zm }));
    const inner = new THREE.CircleGeometry(rad, 14, 0, Math.PI); // its inside face, seen from the rooms
    inner.rotateY(s > 0 ? -HALF : HALF);
    inner.scale(1, rise, 1);
    g.add(mesh(inner, 0xb88a5a, { x: x - s * 0.05, y: r.y, z: zm, shadow: false }));
    for (let k = 0; k < 5; k++) {
      const a = (Math.PI * (k + 0.5)) / 5;
      g.add(mesh(box(0.06, rad * rise * 0.7, 0.5), 0xa6cfe0, { x: x + s * 0.03, y: r.y + Math.sin(a) * rad * rise * 0.45, z: zm + Math.cos(a) * rad * 0.55, rx: -(a - HALF) * 0.6, shadow: false }));
    }
  }
  // the pennants along the front eave
  const cols = [C.blue, C.yellow, C.red, C.white, C.green];
  const m = Math.floor(len / 1.4);
  for (let k = 0; k < m; k++) {
    const x = r.x0 + 0.7 + k * 1.4;
    g.add(mesh(new THREE.ConeGeometry(0.28, 0.9, 3).rotateX(Math.PI).scale(1, 1, 0.08), cols[k % cols.length], { x, y: r.y - 0.45, z: r.z1 + 0.08, shadow: false }));
  }
  g.add(mesh(box(len, 0.05, 0.05), C.ink, { x: (r.x0 + r.x1) / 2, y: r.y + 0.02, z: r.z1 + 0.08, shadow: false }));
  // the camera's eye is kept out of the vault
  const w = H.frame.rect(r.x0, r.x1, r.z0, r.z1);
  P.boxes.push({ ...w, minY: H.y + r.y, maxY: H.y + r.y + rad * rise });
}

// the Clubhouse's gallery glassed in as the press box: panes from the rail to the eaves, their mullions; the
// team banners hung from the rail over the arcade
function pressBox(P, H) {
  const p = H.plan;
  if (!p.upper) return;
  const g = H.group;
  const T = 0.5;
  const ux0 = p.upper[0] - T / 2 + 0.25;
  const ux1 = p.upper[1] + T / 2 - 0.25;
  const edge = p.gz1 - 0.17 - 0.12;
  const F1 = 4.3;
  const C1 = p.top;
  const glass = new THREE.Mesh(new THREE.BoxGeometry(ux1 - ux0, C1 - F1 - 1.55, 0.04), new THREE.MeshLambertMaterial({ color: 0xa6d8f0, transparent: true, opacity: 0.38 }));
  glass.material.userData.own = true;
  glass.position.set((ux0 + ux1) / 2, F1 + 1.15 + (C1 - F1 - 1.55) / 2, edge);
  g.add(glass);
  g.add(mesh(box(ux1 - ux0, 0.1, 0.12), 0x1b428e, { x: (ux0 + ux1) / 2, y: F1 + 1.12, z: edge }));
  for (let x = ux0; x <= ux1 + 0.01; x += (ux1 - ux0) / 8) g.add(mesh(box(0.08, C1 - F1 - 1.5, 0.1), 0x1b428e, { x, y: F1 + 1.12 + (C1 - F1 - 1.5) / 2, z: edge, shadow: false }));
  // PRESS over the glass: a blue board with gold letters' strokes
  g.add(mesh(box(3.2, 0.5, 0.08), 0x1b428e, { x: (ux0 + ux1) / 2, y: C1 - 0.1, z: edge + 0.12 }));
  for (let k = 0; k < 5; k++) g.add(mesh(box(0.34, 0.3, 0.02), C.yellow, { x: (ux0 + ux1) / 2 - 1.1 + k * 0.55, y: C1 - 0.1, z: edge + 0.17, shadow: false }));
  // the team banners, hung from the gallery's rail
  const banners = [[C.blue, C.yellow], [C.red, C.white], [C.green, C.yellow], [C.orange, C.blue], [C.teal, C.white], [0x7a3ab8, C.yellow]];
  const n = banners.length;
  for (let k = 0; k < n; k++) {
    const x = ux0 + ((ux1 - ux0) * (k + 0.5)) / n;
    const [a, b] = banners[k];
    g.add(mesh(box(0.9, 1.9, 0.04), a, { x, y: F1 + 0.05, z: p.gz1 + 0.05, shadow: false }));
    g.add(mesh(new THREE.ConeGeometry(0.45, 0.5, 3).rotateX(Math.PI).scale(1, 1, 0.08), a, { x, y: F1 - 1.13, z: p.gz1 + 0.05, shadow: false }));
    g.add(mesh(new THREE.CircleGeometry(0.28, 10), b, { x, y: F1 + 0.25, z: p.gz1 + 0.08, shadow: false }));
  }
}

// the Training Hall's banner over its door: green, with a white cross — the first-aid sign of a training room
// (green on purpose: a white cross on red is a country's flag, a red one on white is the Red Cross's own mark)
function firstAidBanner(H) {
  const p = H.plan;
  const g = H.group;
  const z = p.gz1 + 0.1;
  g.add(mesh(box(1.3, 2.2, 0.05), 0x2f8f5b, { x: 0, y: 4.3 + 1.25, z, shadow: false }));
  g.add(mesh(box(0.7, 0.22, 0.02), C.white, { x: 0, y: 4.3 + 1.35, z: z + 0.035, shadow: false }));
  g.add(mesh(box(0.22, 0.7, 0.02), C.white, { x: 0, y: 4.3 + 1.35, z: z + 0.035, shadow: false }));
  g.add(mesh(box(1.5, 0.08, 0.08), C.woodDark, { x: 0, y: 4.3 + 2.38, z }));
}

// ======================================================================================
// THE STADIUM
// ======================================================================================

// tiered seats filling the gap between the field and a pad behind: `high` the side that is up ('n','s','e','w')
function stands(P, [x0, x1, z0, z1], high, yLow, yHigh, rows) {
  const g = new THREE.Group();
  const alongX = high === 'n' || high === 's';
  const depth = alongX ? z1 - z0 : x1 - x0;
  const span = alongX ? x1 - x0 : z1 - z0;
  const step = depth / rows;
  const rise = (yHigh - yLow - 0.15) / rows;
  const sections = Math.max(1, Math.round(span / 6));
  const COL = [C.blue, C.white, C.blue, C.yellow];
  for (let k = 0; k < rows; k++) {
    const top = yLow + 0.2 + rise * (k + 1) - 0.05;
    const bottom = -12;
    // k = 0 is nearest the field
    const d0 = k * step;
    const d1 = (k + 1) * step;
    // the row's band across the depth, in the world
    let bx0;
    let bx1;
    let bz0;
    let bz1;
    if (high === 's') [bz0, bz1, bx0, bx1] = [z0 + d0, z0 + d1, x0, x1];
    else if (high === 'n') [bz0, bz1, bx0, bx1] = [z1 - d1, z1 - d0, x0, x1];
    else if (high === 'e') [bx0, bx1, bz0, bz1] = [x0 + d0, x0 + d1, z0, z1];
    else [bx0, bx1, bz0, bz1] = [x1 - d1, x1 - d0, z0, z1];
    add(g, box(bx1 - bx0, top - bottom, bz1 - bz0), k % 2 ? 0xcfc8b8 : 0xd8d2c2, { x: (bx0 + bx1) / 2, y: (top + bottom) / 2, z: (bz0 + bz1) / 2 });
    // the seats: a coloured bench at the back of the row's tread, by sections
    for (let s = 0; s < sections; s++) {
      const a0 = (span * s) / sections + 0.3;
      const a1 = (span * (s + 1)) / sections - 0.3;
      const col = COL[(s + (k > rows * 0.6 ? 1 : 0)) % COL.length];
      const sd = Math.min(0.45, step * 0.45);
      if (alongX) {
        const z = high === 's' ? bz1 - sd / 2 - 0.05 : bz0 + sd / 2 + 0.05;
        add(g, box(a1 - a0, 0.32, sd), col, { x: x0 + (a0 + a1) / 2, y: top + 0.16, z, shadow: false });
      } else {
        const x = high === 'e' ? bx1 - sd / 2 - 0.05 : bx0 + sd / 2 + 0.05;
        add(g, box(sd, 0.32, a1 - a0), col, { x, y: top + 0.16, z: z0 + (a0 + a1) / 2, shadow: false });
      }
    }
  }
  // the low wall at the field's edge and a gold band along it
  P.g.add(g);
}

// a block of stone filling a corner of the bowl, up to its top
function cornerBlock(P, [x0, x1, z0, z1], top) {
  P.g.add(mesh(box(x1 - x0, top + 12, z1 - z0), 0xc8c0ae, { x: (x0 + x1) / 2, y: (top - 12) / 2, z: (z0 + z1) / 2 }));
}

// a floodlight mast: a tapering lattice tower ~22 high, its bank of lamps turned to the field's middle
function floodlight(P, x, z, y) {
  const g = new THREE.Group();
  const H = 22;
  const b = 1.1;
  const t = 0.4;
  const corners = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
  for (const [sx, sz] of corners) beam(g, [sx * b, 0, sz * b], [sx * t, H, sz * t], 0.14, 0x9aa0a8);
  const levels = 7;
  for (let k = 0; k < levels; k++) {
    const y0 = (H * k) / levels;
    const y1 = (H * (k + 1)) / levels;
    const w0 = b + ((t - b) * k) / levels;
    const w1 = b + ((t - b) * (k + 1)) / levels;
    for (let c = 0; c < 4; c++) {
      const [ax, az] = corners[c];
      const [bx, bz] = corners[(c + 1) % 4];
      beam(g, [ax * w0, y0, az * w0], [bx * w1, y1, bz * w1], 0.06, 0x9aa0a8, { shadow: false });
    }
  }
  // the lamp bank: a frame of 3 × 4 lamps, faced to the field
  const bank = new THREE.Group();
  bank.position.y = H + 1.2;
  add(bank, box(3.6, 2.6, 0.3), 0x3a3f46, {});
  for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) lit(bank, box(0.7, 0.62, 0.05), GLOW.white, { x: -1.32 + c * 0.88, y: -0.85 + r * 0.85, z: 0.17 });
  add(bank, box(0.3, 1.4, 0.3), 0x3a3f46, { y: -1.8, z: -0.2 });
  const aim = Math.atan2(TRACK.cx - x, TRACK.cz - z);
  bank.rotation.set(0.35, aim, 0, 'YXZ');
  g.add(bank);
  g.add(halo(0xfff2d0, 5, { x: Math.sin(aim) * 0.6, y: H + 1.2, z: Math.cos(aim) * 0.6, opacity: 0.55 }));
  g.position.set(x, y, z);
  P.g.add(g);
  P.block([x - 1.3, x + 1.3, z - 1.3, z + 1.3], { y0: y - 0.3, y1: y + H, sight: true });
}

// the track's red oval, its white lane lines, the start line; the pitch's lines inside it
function track(P) {
  const g = new THREE.Group();
  const { cx, cz, half, r0, lanes, lane } = TRACK;
  const r1 = r0 + lanes * lane;
  const y = FIELD_Y + 0.025;
  const red = 0xb5553a;
  for (const [x, a0] of [[cx + half, -HALF], [cx - half, HALF]]) {
    const geo = new THREE.RingGeometry(r0, r1, 24, 1, a0, Math.PI).rotateX(-HALF);
    add(g, geo, red, { x, y, z: cz, shadow: false });
    for (let k = 0; k <= lanes; k++) {
      const rr = r0 + k * lane;
      const line = new THREE.RingGeometry(rr - 0.03, rr + 0.03, 24, 1, a0, Math.PI).rotateX(-HALF);
      add(g, line, C.white, { x, y: y + 0.004, z: cz, shadow: false });
    }
  }
  for (const s of [-1, 1]) {
    add(g, box(half * 2, 0.02, r1 - r0), red, { x: cx, y: y - 0.005, z: cz + s * (r0 + r1) / 2, shadow: false });
    for (let k = 0; k <= lanes; k++) add(g, box(half * 2, 0.022, 0.06), C.white, { x: cx, y: y + 0.002, z: cz + s * (r0 + k * lane), shadow: false });
  }
  // the finish line across the home straight (the south one), and the lane numbers' white marks
  add(g, box(0.12, 0.024, r1 - r0), C.white, { x: cx + half - 1, y: y + 0.004, z: cz + (r0 + r1) / 2, shadow: false });
  for (let k = 0; k < lanes; k++) add(g, box(0.3, 0.024, 0.3), C.white, { x: cx + half - 2, y: y + 0.004, z: cz + r0 + (k + 0.5) * lane, shadow: false });
  // the pitch inside: its touchlines, halfway line, centre circle, boxes
  const px = 23.5;
  const pz = 9;
  const line = (w, d, x, z) => add(g, box(w, 0.022, d), C.white, { x, y: FIELD_Y + 0.02, z, shadow: false });
  line(px * 2, 0.1, cx, cz - pz);
  line(px * 2, 0.1, cx, cz + pz);
  line(0.1, pz * 2, cx - px, cz);
  line(0.1, pz * 2, cx + px, cz);
  line(0.1, pz * 2, cx, cz);
  add(g, new THREE.RingGeometry(2.9, 3.0, 28).rotateX(-HALF), C.white, { x: cx, y: FIELD_Y + 0.021, z: cz, shadow: false });
  for (const s of [-1, 1]) {
    line(0.1, 8, cx + s * (px - 4), cz);
    line(4, 0.1, cx + s * (px - 2), cz - 4);
    line(4, 0.1, cx + s * (px - 2), cz + 4);
  }
  P.g.add(g);
}

// two runners and a third, lapping the track at their own paces (the man animator walks them as they move)
function runners(P) {
  const { cx, cz, half } = TRACK;
  const lapOf = (r) => 4 * half + 2 * Math.PI * r;
  const posOn = (r, s) => {
    const L = lapOf(r);
    let d = ((s % L) + L) % L;
    const straight = 2 * half;
    const bend = Math.PI * r;
    if (d < straight) return { x: cx - half + d, z: cz + r }; // the home straight, eastward
    d -= straight;
    if (d < bend) {
      const a = d / r;
      return { x: cx + half + r * Math.sin(a), z: cz + r * Math.cos(a) };
    }
    d -= bend;
    if (d < straight) return { x: cx + half - d, z: cz - r };
    d -= straight;
    const a = d / r;
    return { x: cx - half - r * Math.sin(a), z: cz - r * Math.cos(a) };
  };
  const list = [
    { id: 'sports:runner-a', r: TRACK.r0 + 0.37, v: 3.1, s: 4, woman: false },
    { id: 'sports:runner-b', r: TRACK.r0 + 0.37 + TRACK.lane, v: 2.8, s: 30, woman: false },
    { id: 'sports:runner-c', r: TRACK.r0 + 0.37 + TRACK.lane * 3, v: 2.4, s: 70, woman: false },
  ].map((o) => {
    const p = posOn(o.r, o.s);
    const q = posOn(o.r, o.s + 0.3);
    const face = P.person({ id: o.id, role: 'athlete', x: p.x, y: FIELD_Y, z: p.z, facing: Math.atan2(q.x - p.x, q.z - p.z), woman: o.woman, solid: false });
    const entry = P.people.find((e) => e.face === face);
    return { ...o, face, entry };
  });
  P.animate((dt) => {
    for (const o of list) {
      o.s += o.v * Math.min(dt, 0.25);
      const p = posOn(o.r, o.s);
      // the heading along the curve, from where he is going next
      const q = posOn(o.r, o.s + 0.3);
      const grp = o.face.group;
      grp.position.x = p.x;
      grp.position.z = p.z;
      grp.rotation.y = Math.atan2(q.x - p.x, q.z - p.z);
      if (o.entry) {
        o.entry.x = p.x;
        o.entry.z = p.z;
      }
    }
  });
}

// the scoreboard on its legs above the east walk, facing the field: HOME 3 · AWAY 1, the clock
function scoreboard(P, x, z) {
  const g = new THREE.Group();
  for (const dz of [-4.5, 4.5]) add(g, box(0.5, 7, 0.5), 0x4a505a, { y: 3.5, z: dz });
  add(g, box(0.7, 4.2, 11.2), 0x1e2632, { y: 8.6 });
  add(g, box(0.8, 0.3, 11.4), C.blue, { y: 10.8 });
  add(g, box(0.8, 0.3, 11.4), C.blue, { y: 6.4 });
  const face = new THREE.Group();
  face.rotation.y = -HALF; // its face to the west
  face.position.set(-0.36, 0, 0);
  // the two teams' names as blocks, their scores, the clock between
  lit(face, box(2.6, 0.45, 0.02), GLOW.amber, { x: -3.2, y: 9.9 });
  lit(face, box(2.6, 0.45, 0.02), GLOW.amber, { x: 3.2, y: 9.9 });
  seven(face, '3', { x: -3.2, y: 8.5, h: 1.6, color: GLOW.white });
  seven(face, '1', { x: 3.2, y: 8.5, h: 1.6, color: GLOW.white });
  for (const [k, d] of ['7', '2', ':', '4', '0'].entries()) seven(face, d, { x: -1.1 + k * 0.55, y: 8.3, h: 0.7, color: GLOW.amber });
  lit(face, box(1.2, 0.3, 0.02), GLOW.red, { y: 9.9 });
  g.add(face);
  g.position.set(x, 0, z);
  P.g.add(g);
  P.block([x - 0.4, x + 0.4, z - 4.8, z - 4.2], { y0: -0.3, y1: 7 });
  P.block([x - 0.4, x + 0.4, z + 4.2, z + 4.8], { y0: -0.3, y1: 7 });
  P.boxes.push({ minX: x - 0.4, maxX: x + 0.4, minZ: z - 5.6, maxZ: z + 5.6, minY: 6.4, maxY: 10.8 });
}

// ======================================================================================
// THE PLAZA
// ======================================================================================

// the statue's round dais: two stone rings and a laurel of gold about the upper one
function dais(P, x, z) {
  const g = new THREE.Group();
  add(g, cyl(2.6, 2.7, 0.18, 20), STONE, { y: 0.09 });
  add(g, cyl(2.0, 2.1, 0.16, 20), tone(STONE, 0.95), { y: 0.26 });
  add(g, hoop(2.05, 0.06, 28, 4), GOLD, { y: 0.34, rx: HALF });
  P.put(g, { x, z, solid: false });
}

// the Hall of Champions: an open pavilion on a low floor — columns, a back wall of trophies, the great cup in the
// middle, the campus bookcase against its back wall (its front, the south, open to the plaza)
function champions(P, x, z) {
  const W = 14;
  const D = 8;
  const x0 = x - W / 2;
  const x1 = x + W / 2;
  const z0 = z;
  const z1 = z + D;
  const Y = 0.25;
  P.deck('champions', [x0, x1, z0, z1], Y);
  const g = new THREE.Group();
  add(g, box(W, Y + 0.6, D), STONE, { x, y: Y - 0.3, z: (z0 + z1) / 2 });
  add(g, box(W + 0.2, 0.08, D + 0.2), 0xd0c8b4, { x, y: Y + 0.02, z: (z0 + z1) / 2 });
  // the back wall, with a blue band and a gold one
  add(g, box(W, 4.2, 0.5), 0xf2eee4, { x, y: Y + 2.1, z: z0 + 0.25 });
  add(g, box(W, 0.5, 0.52), C.blue, { x, y: Y + 3.2, z: z0 + 0.26 });
  add(g, box(W, 0.12, 0.54), GOLD, { x, y: Y + 2.92, z: z0 + 0.26 });
  // the side walls, half the depth
  for (const sx of [x0 + 0.25, x1 - 0.25]) add(g, box(0.5, 4.2, D * 0.5), 0xf2eee4, { x: sx, y: Y + 2.1, z: z0 + D * 0.25 });
  // the columns along the front and the beam they carry
  for (let k = 0; k < 4; k++) {
    const cxk = x0 + 0.5 + ((W - 1) * k) / 3;
    add(g, cyl(0.26, 0.3, 4.0, 10), 0xf2eee4, { x: cxk, y: Y + 2.0, z: z1 - 0.4 });
    add(g, box(0.7, 0.2, 0.7), 0xe0d8c6, { x: cxk, y: Y + 0.1, z: z1 - 0.4 });
    add(g, box(0.7, 0.2, 0.7), 0xe0d8c6, { x: cxk, y: Y + 3.95, z: z1 - 0.4 });
  }
  add(g, box(W + 0.4, 0.5, 0.8), 0xf2eee4, { x, y: Y + 4.3, z: z1 - 0.4 });
  // the roof: a low hip of royal blue
  g.add(mesh(new THREE.ConeGeometry(1, 1, 4, 1).rotateY(Math.PI / 4).scale((W + 1.2) / Math.SQRT2, 1.6, (D + 1.2) / Math.SQRT2), 0x2456b8, { x, y: Y + 4.55 + 0.8, z: (z0 + z1) / 2 }));
  add(g, box(W + 0.6, 0.3, D + 0.6), 0x1b428e, { x, y: Y + 4.55, z: (z0 + z1) / 2 });
  // the trophy shelves along the back wall, each with its cups
  const cup = (cg, cx, cy, cz, s, color) => {
    const pts = [[0, 0], [0.14, 0], [0.06, 0.06], [0.05, 0.22], [0.08, 0.26], [0.2, 0.38], [0.22, 0.56], [0, 0.56]].map(([a, b]) => new THREE.Vector2(a * s, b * s));
    add(cg, new THREE.LatheGeometry(pts, 10), color, { x: cx, y: cy, z: cz });
    for (const sx of [-1, 1]) add(cg, hoop(0.1 * s, 0.02 * s, 8, 3), color, { x: cx + sx * 0.24 * s, y: cy + 0.44 * s, z: cz, ry: HALF, shadow: false });
  };
  for (const [sx, sw] of [[x0 + 2.4, 3.4], [x1 - 2.4, 3.4]]) {
    for (const yy of [1.1, 1.9]) {
      add(g, box(sw, 0.08, 0.5), 0x8a633c, { x: sx, y: Y + yy, z: z0 + 0.75 });
      for (let k = 0; k < 4; k++) cup(g, sx - sw / 2 + 0.45 + k * 0.82, Y + yy + 0.04, z0 + 0.72, 0.7 + ((k + yy * 10) % 3) * 0.15, [GOLD, 0xc8ccd2, 0xb07a3a][(k + Math.round(yy)) % 3]);
    }
  }
  // the great cup on its plinth, in the middle
  add(g, box(0.9, 1.0, 0.9), 0x2456b8, { x, y: Y + 0.5, z: z0 + 4.2 });
  add(g, box(1.0, 0.08, 1.0), GOLD, { x, y: Y + 1.02, z: z0 + 4.2 });
  cup(g, x, Y + 1.06, z0 + 4.2, 2.1, GOLD);
  // banners on the side walls
  for (const sx of [x0 + 0.52, x1 - 0.52]) add(g, box(0.04, 1.8, 1.0), C.blue, { x: sx, y: Y + 2.4, z: z0 + 2.4 });
  P.g.add(g);
  // the walls and the plinth: solid; the columns
  P.block([x0, x1, z0, z0 + 0.55], { y0: Y - 0.3, y1: Y + 4.2, sight: true });
  for (const sx of [x0, x1 - 0.5]) P.block([sx, sx + 0.5, z0, z0 + D * 0.5], { y0: Y - 0.3, y1: Y + 4.2, sight: true });
  P.block([x - 0.55, x + 0.55, z0 + 3.65, z0 + 4.75], { y0: Y - 0.3, y1: Y + 2.2 });
  for (const [sx] of [[x0 + 2.4], [x1 - 2.4]]) P.block([sx - 1.75, sx + 1.75, z0 + 0.5, z0 + 1.0], { y0: Y - 0.3, y1: Y + 2.3 });
  for (let k = 0; k < 4; k++) P.solid(x0 + 0.5 + ((W - 1) * k) / 3, z1 - 0.4, 0.36, { y0: Y - 0.3, y1: Y + 4.2 });
  P.boxes.push({ minX: x0 - 0.6, maxX: x1 + 0.6, minZ: z0 - 0.3, maxZ: z1 + 0.3, minY: Y + 4.4, maxY: Y + 6.2 });
  // the bookcase: the campus's class books, its back to the shelf-wall between the trophy shelves
  P.bookcase({ x, z: z0 + 0.85, y: Y, ry: 0, w: 2.0 });
  P.exhibit({ x: x + 1.8, z: z0 + 5.6, y: Y, label: 'the great cup', title: 'The Great Cup', text: 'Some of the oldest trophies in sport are still in use. On the Stanley Cup, the names of the winning hockey players are engraved on its bands, and when the bands are full the oldest one is retired to a hall of fame and a new one put on.' });
  P.person({ id: 'sports:curator', role: 'visitor', x: x - 2.8, y: Y, z: z0 + 5.4, facing: Math.PI * 0.9, woman: true, name: 'Ruth', title: 'the keeper of the trophies', lines: ['Every cup here was won by a student of Laurelcrest. Polishing them is my favorite chore.', 'The class books are on the shelf behind the great cup. Read one before your next match.'] });
}

// the Laurel Crown: a great gilded wreath on a stone drum, a ring of flowers about it
function laurel(P, x, z) {
  const g = new THREE.Group();
  add(g, cyl(1.6, 1.8, 1.2, 16), STONE, { y: 0.6 });
  add(g, cyl(1.7, 1.7, 0.12, 16), 0xd0c8b4, { y: 1.22 });
  add(g, cyl(1.1, 1.3, 0.6, 12), STONE, { y: 1.58 });
  // the wreath: two branches of leaves round a ring, standing upright, facing south
  const w = new THREE.Group();
  w.position.y = 3.6;
  add(w, hoop(1.4, 0.07, 24, 4), 0xb08a28, {});
  for (let k = 0; k < 30; k++) {
    const a = -Math.PI * 0.92 + (k / 29) * Math.PI * 1.84 + Math.PI / 2;
    if (Math.abs(Math.cos(a - HALF)) < 0.05) continue;
    for (const side of [-1, 1]) {
      const leaf = new THREE.OctahedronGeometry(0.22, 0).scale(0.45, 1, 0.3);
      add(w, leaf, k % 2 ? GOLD : 0xc89a30, { x: Math.cos(a) * (1.4 + side * 0.16), y: Math.sin(a) * (1.4 + side * 0.16), z: side * 0.05, rz: a + side * 0.5, shadow: k % 3 === 0 });
    }
  }
  add(w, box(0.5, 0.36, 0.12), C.blue, { y: -1.42 }); // the ribbon's knot
  for (const s of [-1, 1]) add(w, box(0.22, 0.9, 0.04), C.blue, { x: s * 0.24, y: -1.85, rz: s * 0.25 });
  add(g, box(0.18, 1.6, 0.18), 0xb08a28, { y: 2.2 });
  g.add(w);
  P.put(g, { x, z, solid: false });
  P.solid(x, z, 1.85, { y1: 3 });
  for (let k = 0; k < 4; k++) {
    const a = (k / 4) * Math.PI * 2 + Math.PI / 4;
    P.put(PR.flowerBed({ w: 2.2, d: 0.9, blooms: [0x3a5ad8, 0xf2efe6, 0xf0c030] }), { x: x + Math.sin(a) * 3.6, z: z + Math.cos(a) * 3.6, ry: a });
  }
}

// ======================================================================================
// THE WEST TERRACE
// ======================================================================================

// the practice field before the Fieldhouse: its lines, small goals, cones, an agility ladder, hurdles, a drill
function practiceField(P) {
  const Y = 1.5;
  const g = new THREE.Group();
  const line = (w, d, x, z) => add(g, box(w, 0.022, d), C.white, { x, y: Y + 0.02, z, shadow: false });
  const [x0, x1, z0, z1] = [-76, -52, -62, -32];
  line(x1 - x0, 0.1, (x0 + x1) / 2, z0);
  line(x1 - x0, 0.1, (x0 + x1) / 2, z1);
  line(0.1, z1 - z0, x0, (z0 + z1) / 2);
  line(0.1, z1 - z0, x1, (z0 + z1) / 2);
  line(x1 - x0, 0.1, (x0 + x1) / 2, (z0 + z1) / 2);
  add(g, new THREE.RingGeometry(2.5, 2.6, 24).rotateX(-HALF), C.white, { x: (x0 + x1) / 2, y: Y + 0.021, z: (z0 + z1) / 2, shadow: false });
  // the agility ladder and the cones along the east side
  for (let k = 0; k < 9; k++) add(g, box(0.9, 0.025, 0.04), C.yellow, { x: -55, y: Y + 0.02, z: -56 + k * 0.5, shadow: false });
  for (const dx of [-0.45, 0.45]) add(g, box(0.04, 0.025, 4.0), C.yellow, { x: -55 + dx, y: Y + 0.02, z: -54, shadow: false });
  for (let k = 0; k < 6; k++) add(g, new THREE.ConeGeometry(0.14, 0.32, 6), C.orange, { x: -58 + (k % 2) * 1.2, y: Y + 0.16, z: -46 + k * 1.6 });
  // the mini hurdles
  for (let k = 0; k < 5; k++) {
    for (const dx of [-0.4, 0.4]) add(g, box(0.04, 0.32, 0.04), C.white, { x: -70 + dx, y: Y + 0.16, z: -40 + k * 1.3 });
    add(g, box(0.84, 0.05, 0.05), C.red, { x: -70, y: Y + 0.32, z: -40 + k * 1.3 });
  }
  // a bag of balls
  for (let k = 0; k < 5; k++) add(g, ball(0.11, 8, 6), k % 2 ? C.white : 0x2a2a2a, { x: -66.4 + (k % 3) * 0.24, y: Y + 0.11, z: -34 + Math.floor(k / 3) * 0.24 });
  P.g.add(g);
  for (const [z, ry] of [[-61.4, 0], [-32.6, Math.PI]]) P.put(PR.goal({ w: 3.0, h: 1.6, d: 1.0, color: C.white }), { x: -64, z, y: Y, ry });
  P.person({ id: 'sports:practice-a', role: 'athlete', x: -61, z: -50, y: Y, facing: -2.4, woman: true, chore: 'reach' });
  P.person({ id: 'sports:practice-coach', role: 'athlete', x: -56.8, z: -44, y: Y, facing: -HALF, woman: false, chore: 'tally', name: 'Coach Alvarez', title: 'the soccer coach', lines: ['Small-sided games: fewer players, more touches on the ball. That is how skill grows.', 'Through the ladder, quick feet, eyes up. Then we play.'] });
}

// the climbing tower: a tall wall of holds on a frame, a top rope, mats; a climber halfway up and her belayer
function climbingTower(P, x, z) {
  const Y = 1.5;
  const g = new THREE.Group();
  const Wd = 8;
  const Ht = 11;
  add(g, box(Wd, Ht, 1.2), 0x9aa0a8, { y: Ht / 2, z: -0.8 });
  add(g, box(Wd - 0.4, Ht - 0.4, 0.1), 0xd8cfbe, { y: Ht / 2, z: -0.15 });
  // an overhang near the top
  g.add(mesh(new THREE.BoxGeometry(Wd - 0.4, 2.4, 0.1).translate(0, 1.2, 0), 0xcabfaa, { y: Ht - 3.6, z: -0.12, rx: -0.35 }));
  const rngLocal = P.rng;
  const routes = [C.red, C.blue, C.yellow, C.green, 0x9a4ac8, C.orange];
  for (let k = 0; k < 90; k++) {
    const x0 = -Wd / 2 + 0.6 + ((k % 6) * (Wd - 1.2)) / 6 + rngLocal() * 0.9;
    const y0 = 0.4 + rngLocal() * (Ht - 4.2);
    add(g, new THREE.OctahedronGeometry(0.1 + rngLocal() * 0.08, 0), routes[k % 6], { x: x0, y: y0, z: -0.06, shadow: false });
  }
  // the top beam and the ropes down from it
  add(g, box(Wd + 0.4, 0.4, 2.0), 0x4a505a, { y: Ht + 0.2, z: 0 });
  for (const dx of [-2.4, 0, 2.4]) beam(g, [dx, Ht, 0.7], [dx + 0.1, 0.9, 1.4], 0.04, [C.red, C.blue, C.yellow][Math.round(dx / 2.4) + 1], { shadow: false });
  // the mats
  add(g, box(Wd, 0.3, 2.6), C.vinyl, { y: 0.15, z: 1.3 });
  // its flag
  add(g, cyl(0.04, 0.05, 3, 6), C.steel, { x: Wd / 2 - 0.2, y: Ht + 1.6 });
  add(g, box(1.2, 0.7, 0.03), C.yellow, { x: Wd / 2 + 0.4, y: Ht + 2.7 });
  g.position.set(x, Y, z);
  P.g.add(g);
  P.block([x - Wd / 2 - 0.1, x + Wd / 2 + 0.1, z - 1.5, z - 0.05], { y0: Y - 0.3, y1: Y + Ht, sight: true });
  P.block([x - Wd / 2, x + Wd / 2, z - 0.05, z + 2.6], { y0: Y - 0.3, y1: Y + 0.6 + 0.9 }); // the mats: kept off (a climber falls there)
  P.person({ id: 'sports:climber', role: 'athlete', x: x - 0.4, y: Y + 5.4, z: z + 0.15, facing: Math.PI, woman: false, chore: 'reach', solid: false });
  P.person({ id: 'sports:belayer', role: 'athlete', x: x + 1.8, y: Y, z: z + 3.5, facing: Math.PI + 0.35, woman: false, chore: 'lean', name: 'Theo', title: 'the belayer', lines: ['I hold the rope, she does the climbing. If she slips, the rope catches her, not the mat.', 'Routes are graded by number. Five-six is a friendly start; five-fifteen is the hardest ever climbed.'] });
  P.exhibit({ x: x - 2.6, z: z + 3.6, y: Y, label: 'the climbing tower', title: 'The Climbing Tower', text: 'The holds are bolted on and moved often, so the routes change. In the system most American gyms use, a 5.6 is a friendly first climb and 5.15 is the hardest grade anyone has climbed.' });
}

// the pool's dressing: lane ropes, the starting blocks, the lifeguard's chair, a few rows of bleachers
function pool(P) {
  const Y = 1.5;
  const surface = Y - 0.22 + 0.02;
  const g = new THREE.Group();
  for (let k = 1; k <= 6; k++) {
    const z = 2 + k * 2;
    if (z >= 16) break;
    for (let s = 0; s < 13; s++) add(g, box(2.0, 0.12, 0.12), s === 0 || s === 12 ? C.red : (s + k) % 2 ? C.blue : C.white, { x: -89 + s * 2, y: surface, z, shadow: false });
  }
  // the starting blocks at the east end (the shallow end shelves up there: the lanes' finish)
  for (let k = 0; k < 7; k++) {
    const z = 3 + k * 2;
    add(g, box(0.6, 0.7, 0.55), C.white, { x: -63.1, y: Y + 0.35, z });
    add(g, box(0.62, 0.06, 0.6), C.blue, { x: -63.1, y: Y + 0.72, z, rz: -0.18 });
    add(g, box(0.3, 0.18, 0.02), C.ink, { x: -62.79, y: Y + 0.45, z, ry: HALF, shadow: false });
  }
  // the backstroke flags across the pool, near each end
  for (const x of [-85, -69]) {
    for (const z of [1.6, 16.4]) add(g, cyl(0.04, 0.05, 2.0, 6), C.steel, { x, y: Y + 1.0, z });
    for (let k = 0; k < 10; k++) add(g, new THREE.ConeGeometry(0.16, 0.36, 3).rotateX(Math.PI).scale(1, 1, 0.1), k % 2 ? C.red : C.white, { x, y: Y + 1.78, z: 2.4 + k * 1.4, ry: HALF, shadow: false });
    add(g, box(0.02, 0.02, 14.8), C.ink, { x, y: Y + 1.95, z: 9, shadow: false });
  }
  // the bleachers: three steps along the south side
  for (let r = 0; r < 3; r++) add(g, box(12, 0.45 * (r + 1), 1.0), r % 2 ? C.blue : 0xd8d2c2, { x: -82, y: Y + 0.225 * (r + 1), z: 19.5 + r });
  P.g.add(g);
  P.block([-88, -76, 19, 22], { y0: Y - 0.3, y1: Y + 1.35 });
  for (let k = 0; k < 7; k++) P.block([-63.4, -62.8, 3 + k * 2 - 0.28, 3 + k * 2 + 0.28], { y0: Y - 0.3, y1: Y + 0.8 });
  for (const x of [-85, -69]) for (const z of [1.6, 16.4]) P.solid(x, z, 0.12, { y0: Y - 0.3, y1: Y + 2.0 });
  // the lifeguard's tall chair, and the lifeguard on it
  const ch = new THREE.Group();
  for (const [dx, dz] of [[-0.45, -0.4], [0.45, -0.4], [-0.45, 0.4], [0.45, 0.4]]) beam(ch, [dx, 0, dz], [dx * 0.6, 1.8, dz * 0.6], 0.08, C.white);
  add(ch, box(0.7, 0.1, 0.6), C.white, { y: 1.8 });
  add(ch, box(0.7, 0.6, 0.08), C.white, { y: 2.1, z: 0.28 });
  for (let k = 0; k < 4; k++) add(ch, box(0.7, 0.05, 0.06), C.white, { y: 0.4 + k * 0.4, z: -0.42 + k * 0.05 });
  add(ch, box(0.16, 0.8, 0.02), C.red, { x: 0.5, y: 1.0, z: 0.4 }); // the rescue tube
  ch.position.set(-72, Y, 17.6);
  ch.rotation.y = Math.PI;
  P.g.add(ch);
  P.solid(-72, 17.6, 0.55, { y0: Y - 0.3, y1: Y + 2.4 });
  P.person({ id: 'sports:lifeguard', role: 'athlete', x: -72, y: Y + 1.85, z: 17.4, facing: Math.PI, woman: true, seat: 0.45, solid: false });
  P.person({ id: 'sports:swim-coach', role: 'athlete', x: -66, y: Y, z: 17.6, facing: Math.PI - 0.5, woman: false, chore: 'tally', name: 'Coach Ferris', title: 'the swim coach', lines: ['Swim long and smooth. Fighting the water just makes waves for you to climb over.', 'The platform? Jump feet first the first time. Straight body, arms in.'] });
  // a parasol and a pair of chairs on the deck
  P.put(PR.parasol({ r: 1.3, colors: { primary: C.blue, accent: C.white } }), { x: -54, z: 18, y: Y });
  P.put(PR.parasol({ r: 1.3, colors: { primary: C.yellow, accent: C.white } }), { x: -54, z: 4, y: Y });
}

// ======================================================================================
// THE NORTH AND THE EAST
// ======================================================================================

// the Victory Flame: a fluted column, a bronze bowl, a fire that never goes out (two glowing tongues that flicker)
function victoryFlame(P, x, z) {
  const Y = 1.5;
  const g = new THREE.Group();
  add(g, box(4.4, 0.4, 4.4), STONE, { y: 0.2 });
  add(g, box(3.4, 0.4, 3.4), tone(STONE, 0.95), { y: 0.6 });
  add(g, cyl(0.75, 0.9, 11, 12), 0xf2eee4, { y: 0.8 + 5.5 });
  for (let k = 0; k < 12; k++) {
    const a = (k / 12) * Math.PI * 2;
    add(g, box(0.1, 10.4, 0.1), 0xd8d0be, { x: Math.sin(a) * 0.8, y: 0.8 + 5.5, z: Math.cos(a) * 0.8, shadow: false });
  }
  add(g, cyl(1.0, 0.9, 0.3, 12), GOLD, { y: 11.9 });
  const bowl = [[0, 0], [0.4, 0.05], [1.2, 0.5], [1.6, 1.2], [1.7, 1.3], [1.5, 1.3], [1.1, 0.8], [0, 0.6]].map(([a, b]) => new THREE.Vector2(a, b));
  add(g, new THREE.LatheGeometry(bowl, 14), BRONZE, { y: 12.05 });
  g.position.set(x, Y, z);
  P.g.add(g);
  P.block([x - 2.2, x + 2.2, z - 2.2, z + 2.2], { y0: Y - 0.3, y1: Y + 14, sight: true });
  // the flame, lit and moving
  const fire = new THREE.Group();
  const tongues = [];
  for (const [r, h, col, dy] of [[1.1, 2.6, 0xff7a2a, 0], [0.7, 3.4, 0xffc04a, 0.1], [0.35, 2.6, 0xfff0b0, 0.2]]) {
    const t = new THREE.Group();
    t.add(glowing(new THREE.ConeGeometry(r, h, 7), col, { y: h / 2 + dy }));
    fire.add(t);
    tongues.push(t);
  }
  fire.add(halo(0xffb050, 6, { y: 1.6, opacity: 0.75 }));
  P.live(fire, { x, y: Y + 13.2, z });
  P.animate((dt, t) => {
    tongues.forEach((tg, k) => {
      const f = 1 + 0.16 * Math.sin(t * (7 + k * 2.3) + k) + 0.08 * Math.sin(t * 13.1 + k * 3);
      tg.scale.set(1 + 0.08 * Math.sin(t * 5 + k), f, 1 + 0.08 * Math.cos(t * 4.4 + k));
      tg.rotation.y = t * (0.6 + k * 0.4);
    });
  });
}

// the Training Hall's taping porch at its west end: an awning, the taping bench, a student taping an ankle
function tapingPorch(P, x, z) {
  const Y = 1.5;
  P.put(PR.awning({ w: 3.6, d: 2.2, h: 2.6, colors: { primary: 0xc0302a, accent: C.white } }), { x, z, y: Y, ry: HALF, solid: false });
  const g = new THREE.Group();
  for (const s of [-1, 1]) add(g, box(0.6, 0.85, 0.06), C.woodDark, { y: 0.42, z: s * 0.85 });
  add(g, box(0.7, 0.12, 1.9), C.vinyl, { y: 0.9 });
  for (let k = 0; k < 5; k++) add(g, cyl(0.045, 0.045, 0.05, 10), C.white, { x: 0.2, y: 0.99, z: -0.6 + k * 0.1, rx: HALF });
  g.position.set(x, Y, z);
  P.g.add(g);
  P.block([x - 0.4, x + 0.4, z - 1.0, z + 1.0], { y0: Y - 0.3, y1: Y + 1.0 });
  P.person({ id: 'sports:taper', role: 'student', x: x + 0.95, y: Y, z: z + 0.6, facing: -HALF - 0.3, woman: true, chore: 'tend', name: 'Ines', title: 'a student trainer', lines: ['Heel lock, figure eight, done. A good ankle tape takes about two minutes.', 'Tape supports a joint for a while. Strong muscles support it for good.'] });
}

// the two tennis courts: their lines and nets, a coach's ball cart, the umpire's chair, a rally going on
function tennis(P) {
  const Y = -1.5;
  const g = new THREE.Group();
  const L = 23.77;
  const DW = 10.97;
  const SW = 8.23;
  const courts = [69, 87];
  const cz = -43;
  for (const cx of courts) {
    add(g, box(DW + 2.4, 0.02, L + 4), 0x2f6aa8, { x: cx, y: Y + 0.012, z: cz, shadow: false });
    const line = (w, d, x, z) => add(g, box(w, 0.022, d), C.white, { x, y: Y + 0.025, z, shadow: false });
    for (const s of [-1, 1]) {
      line(DW, 0.06, cx, cz + s * L / 2); // the baselines
      line(0.06, L, cx + s * DW / 2, cz); // the doubles sidelines
      line(0.06, L, cx + s * SW / 2, cz); // the singles sidelines
      line(SW, 0.06, cx, cz + s * 6.4); // the service lines
    }
    line(0.06, 12.8, cx, cz); // the centre service line
    for (const s of [-1, 1]) line(0.06, 0.2, cx, cz + s * (L / 2 - 0.1));
    const net = PR.net({ len: 12.8, h: 1.0 });
    P.put(net, { x: cx, z: cz, y: Y, solid: false });
    P.block([cx - 6.5, cx + 6.5, cz - 0.08, cz + 0.08], { y0: Y - 0.3, y1: Y + 1.75 });
  }
  P.g.add(g);
  // the umpire's chair between them, at the net
  const u = new THREE.Group();
  for (const [dx, dz] of [[-0.35, -0.35], [0.35, -0.35], [-0.35, 0.35], [0.35, 0.35]]) add(u, box(0.08, 1.8, 0.08), C.wood, { x: dx, y: 0.9, z: dz });
  add(u, box(0.8, 0.08, 0.8), C.wood, { y: 1.8 });
  add(u, box(0.8, 0.7, 0.08), C.wood, { y: 2.2, z: -0.38 });
  add(u, box(0.8, 0.2, 0.5), 0x2a5a3a, { y: 1.95, z: 0.38 });
  for (let k = 0; k < 4; k++) add(u, box(0.5, 0.05, 0.06), C.wood, { y: 0.3 + k * 0.4, z: 0.45 });
  u.position.set(78, Y, cz);
  u.rotation.y = HALF;
  P.g.add(u);
  P.solid(78, cz, 0.6, { y0: Y - 0.3, y1: Y + 2.6 });
  // the ball machine at the far court's end, and the coach's cart of rackets and balls by the steps
  const bm = new THREE.Group();
  add(bm, box(0.6, 0.5, 0.7), 0x2a2d30, { y: 0.35 });
  for (const s of [-1, 1]) add(bm, cyl(0.12, 0.12, 0.06, 10), C.black, { x: s * 0.34, y: 0.12, rz: HALF });
  add(bm, cyl(0.3, 0.35, 0.4, 10), C.ink, { y: 0.8 });
  for (let k = 0; k < 9; k++) add(bm, ball(0.034, 6, 4), C.tennis, { x: -0.12 + (k % 3) * 0.12, y: 1.02, z: -0.12 + Math.floor(k / 3) * 0.12, shadow: false });
  add(bm, cyl(0.06, 0.06, 0.4, 8), C.ink, { y: 0.55, z: 0.45, rx: HALF - 0.4 });
  bm.position.set(87, Y, cz - 10.4);
  P.g.add(bm);
  P.solid(87, cz - 10.4, 0.5, { y0: Y - 0.3, y1: Y + 1.1 });
  const cart = new THREE.Group();
  add(cart, box(1.0, 0.7, 0.6), C.steel, { y: 0.55 });
  for (let k = 0; k < 4; k++) racquet(cart, { x: -0.35 + k * 0.24, y: 0.9, z: -0.1, hue: [C.blue, C.red, C.yellow, C.green][k] });
  for (let k = 0; k < 12; k++) add(cart, ball(0.034, 6, 4), C.tennis, { x: -0.4 + (k % 6) * 0.16, y: 0.92, z: 0.15 + Math.floor(k / 6) * 0.08, shadow: false });
  for (const s of [-1, 1]) add(cart, cyl(0.1, 0.1, 0.05, 8), C.black, { x: s * 0.45, y: 0.1, z: 0.2, rz: HALF });
  cart.position.set(63, Y, -31);
  cart.rotation.y = -0.4;
  P.g.add(cart);
  P.solid(63, -31, 0.6, { y0: Y - 0.3, y1: Y + 1.3 });
  // the players: two rallying on the near court, a coach feeding the machine on the far one
  const pa = { x: courts[0] - 1.2, z: cz - 10.5 };
  const pb = { x: courts[0] + 1.4, z: cz + 10.5 };
  P.person({ id: 'sports:tennis-a', role: 'athlete', x: pa.x, y: Y, z: pa.z, facing: 0.1, woman: true, chore: 'reach', solid: false });
  P.person({ id: 'sports:tennis-b', role: 'athlete', x: pb.x, y: Y, z: pb.z, facing: Math.PI - 0.1, woman: false, chore: 'reach', solid: false });
  P.solid(pa.x, pa.z, 0.3, { y0: Y - 0.3, y1: Y + 1.7 });
  P.solid(pb.x, pb.z, 0.3, { y0: Y - 0.3, y1: Y + 1.7 });
  P.person({ id: 'sports:tennis-coach', role: 'athlete', x: 85.6, y: Y, z: cz - 9.2, facing: 0.2, woman: false, chore: 'basket', name: 'Coach Okafor', title: 'the tennis coach', lines: ['The machine never gets tired, so you have to bring the focus. Split step, turn, swing.', 'Watch the ball onto the strings. Most missed shots are missed with the eyes first.'] });
  // the ball, back and forth over the net in arcs (a P.live ball; its shadow a dark disc on the court)
  const rally = new THREE.Group();
  const b = new THREE.Group();
  b.add(mesh(ball(0.07, 8, 6), C.tennis, { shadow: false }));
  rally.add(b);
  const shadow = new THREE.Group();
  shadow.add(mesh(new THREE.CircleGeometry(0.08, 8).rotateX(-HALF), 0x23406a, { shadow: false }));
  rally.add(shadow);
  P.live(rally, { x: 0, y: Y, z: 0 });
  const from = { x: pa.x + 0.4, y: 1.0, z: pa.z + 0.5 };
  const to = { x: pb.x - 0.4, y: 1.0, z: pb.z - 0.5 };
  P.animate((dt, t) => {
    const T = 1.6; // seconds a shot
    const k = (t % (2 * T)) / T;
    const fwd = k < 1;
    const s = fwd ? k : k - 1;
    const a = fwd ? from : to;
    const c = fwd ? to : from;
    // a bounce at three quarters of the way: two arcs
    const bx = a.x + (c.x - a.x) * s;
    const bz = a.z + (c.z - a.z) * s;
    let by;
    if (s < 0.75) {
      const q = s / 0.75;
      by = a.y * (1 - q) + 2.6 * 4 * q * (1 - q) * 0.5 + 0.05 * q;
    } else {
      const q = (s - 0.75) / 0.25;
      by = 0.05 + (c.y - 0.05) * q + 0.9 * 4 * q * (1 - q) * 0.5;
    }
    b.position.set(bx, by, bz);
    shadow.position.set(bx, 0.03, bz);
  });
}
