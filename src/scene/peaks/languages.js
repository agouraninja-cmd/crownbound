import * as THREE from 'three';
import { mesh, hull, tone } from '../meshUtils.js';
import * as CAT from '../../school/catalogue.js';
import { createPeak, glowing, halo, hallsOf } from './kit.js';
import * as PR from './props.js';
import { box, cyl, ball, fruitGeo, add, lit, K, tableOn, chairAt, potAt, azulejo, furnishRoom } from './languages-parts.js';

// MANYTONGUES — the Language Campus. A walk round the world on one mountain top: eleven houses, each built the
// way its language's own country builds, set in a ring round a plaza with a great globe turning at its middle.
// Go round it clockwise from the west and the streets change under your feet: whitewash and orange trees, a
// café terrace under plane trees, black-and-white wave pavement and palms; half-timbering and a linden, a log
// house under onion domes, a moon gate and a lotus pond; a hanok on its stone platform among sauce jars, a torii
// and a raked garden under a five-storey pagoda, a stepped pool hung with marigolds. On the plaza itself, either
// side of the avenue up from the blimp, an ochre villa with its fountain and a white court with its long pool.
//
//                     the north lawn y 4.5: birches behind the log house, the north look-out
//     north terrace y 4.5:   [the German House]      [the Birchwood Pavilion]      [the Moon Gate Pavilion]
//     the linden and its round bench (lawn lip)  ── the north steps ──  the moon gate · the pond · zigzag bridge
//   west terrace y 1.5               the plaza y 0 (paving, two lawns)                east terrace y 1.5
//   [the French House] café terrace  the Word Line ·  THE GLOBE in its pool  · the     [Morning Calm] on its stone
//   [the Spanish House] patio,       ring of eleven house banners · the Rosetta Stone   platform y 2.4, its jars
//     its arched gate, orange trees  the recitation circle · the bookcase               the torii → [Sakura Pavilion]
//   [the Portuguese House] wave      [the Italian House]  the avenue  [the Jasmine Court]  behind it the raked garden
//     pavement, palms, a hammock      its fountain        fingerpost   its long pool       and the five-storey pagoda
//   bridge to the Commons (west)     ── the dock steps ──                                [Marigold Pavilion] stepwell
//   the olive grove, the west look-out  the dock y −3: the counselor, the blimp (south),  bridge to the Law campus (east)
//                                       the Italian House's bell tower rising beside the steps
//
// THE SHAPE. Five level pads and their lips: the plaza at 0 (76 × 52), the west and east terraces at 1.5 (each 42
// across, reached by a stair in the middle of the plaza's side), the north terrace at 4.5 (a broad stair up from the
// plaza's north edge, its two lips the linden's lawn and the Chinese courtyard), the Korean platform at 2.4 on the
// east terrace, and the dock at −3 below the plaza's south edge. Every hall faces in, onto the plaza or the terrace
// it stands on: the west three face east, the east three west, the north three south, and the Italian and Arabic
// houses face each other across the avenue.
//
// SIGHT LINES. Off the blimp he faces north up the dock steps: the bell tower rises on his left, the avenue runs
// between the villa's loggia and the white court's arches to the globe turning in its pool, the eleven banners round
// it, and over everything the Birchwood's onion domes on the north terrace. From the globe each terrace stair opens
// on a house straight ahead (the Spanish patio's arched gate to the west, the torii and the Sakura Pavilion to the
// east). The look-outs: north from the birch lawn over the fells, east from the raked garden at sunrise, west from
// the olive grove, south from the dock over the cloud. The pagoda, the bell tower, the domes and the pagoda roofs
// are the skyline seen from the neighbouring peaks.
//
// x runs east, z south (north is −z). Every hall the catalogue gives Manytongues is placed and dressed to its `look`
// (the French mansard, the German gable, the Russian roof are built here on shell halls); every room is furnished
// by languages-parts.js furnishRoom (its streets brought indoors, its people at their stations). What moves: the
// globe (P.live + P.animate), the bell in the tower, the banners (the kit's wind).

const cap = (s) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : s);
const hallName = (id) => cap(CAT.HALLS?.[id]?.name ?? id);
const peakName = (id) => CAT.CAMPUSES?.[id]?.name ?? id;
const HALF = Math.PI / 2;
const FACE = { s: 0, e: HALF, n: Math.PI, w: -HALF };

// colours
const WHITE = 0xf4f1ea;
const PLASTER = 0xf0ebe0;
const TERRA = 0xb8543a;
const TERRA_DARK = 0x8e3e2a;
const OCHRE = 0xd8a24c;
const SLATE = 0x5a6068;
const TIMBER = 0x4a3020;
const LOG = 0x8a5a34;
const RED = 0xc0322c;
const CRIMSON = 0xa8323e;
const GOLD = 0xd8a838;
const JADE = 0x3f7a5a;
const STONE = 0xc8c0b0;
const STONE_DARK = 0x8f887c;
const GRANITE = 0x3a3a40;
const SANDSTONE = 0xb85a3c;
const MARBLE = 0xf0ece2;
const BLUE = 0x2f5fa8;
const YELLOW = 0xe8b83a;
const LEAF = 0x4f8a3c;
const MARIGOLD = 0xf08a24;
const IRON = 0x2a2a2e;

// each house's two colours: its banner on the plaza and its arm of the fingerpost
const HOUSE_COLORS = {
  spanish: [RED, YELLOW], french: [BLUE, WHITE], italian: [0x3f8a4a, RED], portuguese: [BLUE, YELLOW],
  german: [TIMBER, RED], russian: [BLUE, GOLD], chinese: [RED, GOLD], korean: [WHITE, BLUE],
  japanese: [WHITE, RED], hindi: [MARIGOLD, 0x3f8a4a], arabic: [0x2f7a6a, WHITE],
};

export function buildPeak({ clock = () => new Date() } = {}) {
  const P = createPeak({ id: 'languages', clock, bridge: 'stone' });
  const rng = P.rng;
  if (globalThis.__TRI) {
    const T = globalThis.__TRI;
    const cnt = (o) => { let n = 0; o.traverse((m) => { if (m.isMesh && m.geometry) n += (m.geometry.index ? m.geometry.index.count : m.geometry.attributes.position.count) / 3; }); return n; };
    const gadd = P.g.add.bind(P.g);
    P.g.add = (o) => { T[T.cur] = (T[T.cur] || 0) + cnt(o); const st = new Error().stack.split('\n').slice(2, 5).map((l) => (l.match(/:(\d+):\d+\)?$/) || [])[1]).join('/'); const key = 'g:' + (o.name || o.userData?.kind || st); T[key] = (T[key] || 0) + cnt(o); return gadd(o); };
    const put = P.put.bind(P);
    P.put = (prop, o) => { const n = cnt(prop); T['put:' + (prop.name || prop.userData?.kind || '?')] = (T['put:' + (prop.name || prop.userData?.kind || '?')] || 0) + n; T[T.cur] = (T[T.cur] || 0) + n; return put(prop, o); };
  }
  const Y = (x, z) => P.groundAt(x, z);
  // a static group of my own, stood in the world (the chunk bakes it)
  const stand = (g, x, z, ry = 0, y = null) => {
    g.position.set(x, y ?? Y(x, z), z);
    g.rotation.y = ry;
    P.g.add(g);
    return g;
  };

  // ==================================================================================
  // THE LAND
  // ==================================================================================
  const BIG = [6, 6];
  // the plaza: paving down the middle, a lawn either side to the north, the two courts to the south
  P.pad('plaza', [-13, 13, -30, 22], 0, { ground: 'paving', rail: 'wall', face: 'wall', cell: BIG });
  P.pad('green-w', [-38, -13, -30, 0], 0, { ground: 'lawn', rail: 'wall', face: 'wall', cell: BIG });
  P.pad('green-e', [13, 38, -30, 0], 0, { ground: 'lawn', rail: 'wall', face: 'wall', cell: BIG });
  P.pad('court-w', [-38, -13, 0, 22], 0, { ground: 'cobble', rail: 'wall', face: 'wall', cell: BIG, color: 0xc8a878 });
  P.pad('court-e', [13, 38, 0, 22], 0, { ground: 'checker', rail: 'wall', face: 'wall', cell: BIG });
  P.pad('pool-e', [5, 10, 3, 17], 0, { ground: 'water', depth: 0.6 });
  // the north terrace, its back lawn, and its two lips either side of the north steps
  P.pad('north', [-38, 38, -62, -42], 4.5, { ground: 'paving', rail: 'wall', face: 'wall', cell: BIG });
  P.pad('north-back', [-38, 38, -72, -62], 4.5, { ground: 'lawn', rail: 'wall', face: 'rock', cell: BIG });
  P.pad('north-lip-w', [-38, -7, -42, -30], 4.5, { ground: 'lawn', rail: 'wall', face: 'wall', cell: BIG });
  P.pad('north-lip-e', [7, 38, -42, -30], 4.5, { ground: 'paving', rail: 'wall', face: 'wall', color: 0xb8b0a0, cell: BIG });
  P.pad('lotus', [14, 24, -41, -35], 4.5, { ground: 'water', depth: 0.7 });
  P.stair('north-steps', [-7, 7, -42, -30], 'z', 4.5, 0);
  // the west terrace: cobbles before the houses, a lawn behind them
  P.pad('west', [-68.5, -42, -52, 38], 1.5, { ground: 'cobble', rail: 'wall', face: 'wall', cell: BIG, color: 0xc8b898 });
  P.pad('west-back', [-84, -68.5, -52, 38], 1.5, { ground: 'lawn', rail: 'wall', face: 'rock', cell: BIG });
  P.pad('west-lip-n', [-42, -38, -52, -6], 1.5, { ground: 'cobble', rail: 'wall', face: 'wall', color: 0xc8b898, cell: BIG });
  P.pad('west-lip-s', [-42, -38, 6, 22], 1.5, { ground: 'cobble', rail: 'wall', face: 'wall', color: 0xc8b898, cell: BIG });
  P.stair('west-steps', [-42, -38, -6, 6], 'x', 1.5, 0);
  // the east terrace, cut round the Korean house's stone platform and its stair
  P.pad('east-n', [42, 84, -52, -43], 1.5, { ground: 'paving', rail: 'wall', face: 'wall', cell: BIG });
  P.pad('east-kw', [42, 47, -43, -21], 1.5, { ground: 'paving', rail: 'wall', face: 'wall', cell: BIG });
  P.pad('east-ks1', [47, 50, -43, -35], 1.5, { ground: 'paving', rail: 'wall', face: 'wall', cell: BIG });
  P.pad('east-ks2', [47, 50, -29, -21], 1.5, { ground: 'paving', rail: 'wall', face: 'wall', cell: BIG });
  P.pad('east-ke', [70, 84, -43, -21], 1.5, { ground: 'lawn', rail: 'wall', face: 'rock', cell: BIG });
  P.pad('platform', [50, 70, -43, -21], 2.4, { ground: 'paving', rail: 'wall', face: 'wall', color: 0xa8a090, cell: BIG });
  P.stair('platform-steps', [47, 50, -35, -29], 'x', 1.5, 2.4);
  P.pad('east', [42, 68.5, -21, 38], 1.5, { ground: 'paving', rail: 'wall', face: 'wall', cell: BIG });
  P.pad('zen', [68.5, 84, -21, 4], 1.5, { ground: 'gravel', rail: 'wall', face: 'rock', color: 0xd8d2c4, cell: BIG });
  P.pad('east-se', [68.5, 84, 4, 38], 1.5, { ground: 'lawn', rail: 'wall', face: 'rock', cell: BIG });
  P.pad('stepwell', [44, 50, 15, 29], 1.5, { ground: 'water', depth: 1.2, steps: 'w' });
  P.pad('east-lip-n', [38, 42, -52, -6], 1.5, { ground: 'paving', rail: 'wall', face: 'wall', cell: BIG });
  P.pad('east-lip-s', [38, 42, 6, 22], 1.5, { ground: 'paving', rail: 'wall', face: 'wall', cell: BIG });
  P.stair('east-steps', [38, 42, -6, 6], 'x', 0, 1.5);
  // the dock below the plaza's south edge
  P.pad('dock-pad', [-20, 20, 30, 44], -3, { ground: 'paving', rail: 'wall', face: 'rock', cell: BIG });
  P.pad('dock-lip-w', [-20, -5, 22, 30], -3, { ground: 'paving', rail: 'wall', face: 'rock', cell: BIG });
  P.pad('dock-lip-e', [5, 20, 22, 30], -3, { ground: 'paving', rail: 'wall', face: 'rock', cell: BIG });
  P.stair('dock-steps', [-5, 5, 22, 30], 'z', 0, -3);
  // the zigzag bridge over the lotus pond: three decks at the courtyard's height, a turn at each joint
  P.deck('zig-1', [16.5, 18.5, -42, -39.4], 4.5);
  P.deck('zig-2', [16.5, 21.5, -39.4, -37.6], 4.5);
  P.deck('zig-3', [19.5, 21.5, -37.6, -34], 4.5);

  // ==================================================================================
  // THE HALLS — each dressed to its look; the people of its rooms are stood by furnishRoom
  // ==================================================================================
  const STYLE = {
    // whitewash under red clay tiles; the patio, its gate and its orange trees stand before it
    spanish: { roof: 'hip', arcade: 'none', windows: 'square', palette: { wall: WHITE, wallLight: 0xfffcf4, wallDark: 0xd8d0c0, roof: TERRA, roofDark: TERRA_DARK, deep: BLUE } },
    // pale limestone; the slate mansard is built below (mansard)
    french: { shell: true, arcade: 'none', windows: 'square', palette: { wall: 0xe6dcc4, wallLight: 0xf0e8d6, wallDark: 0xc8bca0, roof: SLATE, roofDark: 0x40454c } },
    // an ochre villa, a loggia on slim columns, a low terracotta roof
    italian: { roof: 'hip', arcade: 'column', windows: 'square', palette: { wall: OCHRE, wallLight: 0xe8bc6c, wallDark: 0xb0803a, roof: 0xc0603c, roofDark: 0x94462c } },
    // white trimmed in yellow, a deep veranda on posts
    portuguese: { roof: 'hip', arcade: 'post', windows: 'square', palette: { wall: WHITE, wallLight: 0xfffcf4, wallDark: YELLOW, roof: TERRA, roofDark: TERRA_DARK, wood: YELLOW } },
    // white plaster; the timbers, the steep gable and the turret are built below (germanRoof)
    german: { shell: true, arcade: 'none', windows: 'square', palette: { wall: PLASTER, wallLight: 0xfaf6ee, wallDark: TIMBER, roof: 0xa8402e, roofDark: 0x7a2e20 } },
    // dark timber under a gray tile roof of deep eaves, a veranda of posts
    japanese: { roof: 'pagoda', arcade: 'post', windows: 'square', palette: { wall: 0x5a4030, wallLight: 0xe8e0cc, wallDark: 0x3a281c, roof: 0x5a5e64, roofDark: 0x3e4248, wood: 0x3a281c } },
    // red columns, green tiles, upturned eaves
    chinese: { roof: 'pagoda', arcade: 'column', windows: 'round', palette: { wall: 0xb8322e, wallLight: 0xe8d8b0, wallDark: 0x8a2420, roof: JADE, roofDark: 0x2c5a40, wood: RED } },
    // a hanok: wooden posts, white paper walls, a heavy gray roof whose corners are turned up below (koreanCorners)
    korean: { roof: 'hip', arcade: 'post', windows: 'square', palette: { wall: 0xf0ebe0, wallLight: 0xfaf6ee, wallDark: 0x7a5534, roof: 0x5a5e64, roofDark: 0x3e4248, wood: 0x7a5534 } },
    // red sandstone trimmed with white marble, scalloped arches, a white dome; its kiosks are built below
    hindi: { roof: 'dome', arcade: 'arch', windows: 'square', palette: { wall: SANDSTONE, wallLight: MARBLE, wallDark: 0x8e4030, roof: MARBLE, roofDark: 0xd8d2c4 } },
    // white walls, horseshoe arches, a flat roof; the calligraphy and the lattices below
    arabic: { roof: 'flat', arcade: 'arch', windows: 'square', palette: { wall: WHITE, wallLight: 0xfffcf6, wallDark: 0xd8cfbc, roof: 0xd8cfbc, roofDark: 0xc0b6a0, deep: 0x2f6a7a } },
    // a log house on a porch of turned posts; its steep roof and onion domes are built below (russianRoof)
    russian: { shell: true, arcade: 'post', windows: 'square', palette: { wall: LOG, wallLight: 0xa8744a, wallDark: 0x5e3c22, roof: 0x6a5a48, roofDark: 0x4a3e30, wood: 0xe8e0cc } },
  };
  const PLACING = {
    french: { x: -54, z: -32, face: 'e' },
    spanish: { x: -54, z: -6, face: 'e' },
    portuguese: { x: -54, z: 22, face: 'e' },
    german: { x: -26, z: -47, face: 's' },
    russian: { x: 0, z: -47, face: 's' },
    chinese: { x: 26, z: -47, face: 's' },
    korean: { x: 54, z: -32, face: 'w' },
    japanese: { x: 54, z: -6, face: 'w' },
    hindi: { x: 54, z: 22, face: 'w' },
    italian: { x: -13, z: 10, face: 'e' },
    arabic: { x: 13, z: 10, face: 'w' },
  };
  const H = {};
  for (const id of hallsOf('languages')) {
    if (!PLACING[id]) throw new Error(`Manytongues: the catalogue gives it a hall "${id}" that languages.js has no plot for`);
    H[id] = P.hall(id, PLACING[id], { ...(STYLE[id] ?? {}), people: false });
  }
  for (const hall of Object.values(H)) {
    for (const R of Object.values(hall.rooms)) furnishRoom(R, rng);
  }
  // the dress each look asks for, in the hall's own frame (baked with its walls)
  const dress = {
    spanish: (h) => spanishFront(h.group, h.plan),
    french: (h) => frenchFront(h.group, h.plan),
    italian: (h) => shutters(h.group, -4, 0x3f6a3a),
    portuguese: (h) => portugueseFront(h.group),
    german: (h) => germanFront(h.group, h.plan),
    russian: (h) => russianFront(h.group, h.plan),
    korean: (h) => koreanFront(h.group, h.plan),
    hindi: (h) => hindiFront(h.group, h.plan),
    arabic: (h) => arabicFront(h.group, rng),
    chinese: (h) => chineseFront(h.group),
    japanese: (h) => japaneseFront(h.group),
  };
  for (const [id, hall] of Object.entries(H)) dress[id]?.(hall);

  // the place before each hall's door, facing in
  for (const [id, hall] of Object.entries(H)) {
    const at = hall.frame.pt(0, 1.4);
    P.place(id, at.x, hall.y, at.z, FACE[PLACING[id].face] + Math.PI);
  }

  // ==================================================================================
  // THE PLAZA: the globe in its pool, the ring of banners, the Word Line, the Rosetta Stone
  // ==================================================================================
  const globe = globeOf(P, 0, -12);
  P.animate((dt) => {
    globe.spin.rotation.y += dt * 0.12;
  });
  P.exhibit({ x: 0, z: -6.6, label: 'the globe of tongues', title: 'The Globe of Tongues', text: 'About 7,000 languages are spoken in the world today. Just 23 of them are the first language of more than half the people on Earth, and about 40 percent of all of them are endangered, many with fewer than a thousand speakers left. When the last speaker of a language dies, a whole way of naming the world goes with them.' });
  // the eleven banners round it, one for every house
  const ids = Object.keys(PLACING);
  ids.forEach((id, k) => {
    const a = (k / ids.length) * Math.PI * 2 + 0.29;
    const [c1, c2] = HOUSE_COLORS[id];
    P.put(PR.flagPole({ h: 6.2, w: 1.3, pattern: k % 2 ? 'band' : 'pennant', colors: [c1, c2, c1], color: 0xd8d0c0, stone: STONE }), { x: Math.sin(a) * 7.6, z: -12 + Math.cos(a) * 7.6, ry: a + HALF });
  });
  // a mosaic ring in the paving round the pool
  stand(mosaicRing(5.0, 6.2, 22), 0, -12);
  for (const [x, z, ry] of [[-9.6, -12, HALF], [9.6, -12, -HALF], [-4.2, -21.8, 0.4], [4.2, -21.8, -0.4]]) P.put(PR.bench({ len: 1.8, back: true, stone: true }), { x, z, ry });

  // the Word Line under the great oak of the west lawn: words of the world's languages hung on tags
  P.put(PR.tree({ kind: 'oak', rng, h: 8.5 }), { x: -26, z: -18, solid: true });
  stand(wordLine(rng), -24, -11.5, 0.15);
  P.block([-27.6, -20.4, -11.75, -11.25], { y1: 2.4 });
  P.exhibit({ x: -24, z: -9.8, label: 'the Word Line', title: 'Borrowed Words', text: 'Every language borrows. English took "algebra" from Arabic, "tycoon" from Japanese, "pajamas" from Hindi and Urdu, "kindergarten" from German, "cookie" from Dutch and "ketchup" from a southern Chinese language. Each tag on this line is a word one language lent another.' });
  for (const [x, z, ry] of [[-30.5, -14, HALF], [-21, -21.5, 0.6], [-31, -22, -0.7]]) P.put(PR.bench({ len: 1.6, back: true, color: K.wood }), { x, z, ry });
  for (const [x, z] of [[-34, -27.5], [-17, -27.5], [-34, -4]]) P.put(PR.flowerBed({ w: 3, d: 1.2, n: 9, blooms: [0xe0679a, 0xf2c94a, 0xf4efe2, MARIGOLD] }), { x, z });

  // the Rosetta Stone and the recitation circle on the east lawn
  stand(rosetta(), 24, -8.5, Math.PI);
  P.solid(24, -8.5, 1.0, { y1: 2.4 });
  P.exhibit({ x: 24, z: -6.4, label: 'the Rosetta Stone', title: 'The Rosetta Stone', text: 'A copy of a slab of dark granodiorite carved with one royal decree in three scripts: hieroglyphs, the everyday Demotic script, and ancient Greek. Scholars could read the Greek, so the stone became the key that unlocked hieroglyphs, which no one had been able to read for more than a thousand years. The original stands in the British Museum in London.' });
  const circle = recitationCircle();
  stand(circle.g, 26, -21, 0);
  for (const [sx, sz] of circle.solids) P.solid(26 + sx, -21 + sz, 0.42, { y1: 0.5 });
  P.solid(26, -24.2, 0.45, { y1: 1.4 });
  P.exhibit({ x: 26, z: -19.6, label: 'the recitation circle', title: 'The Recitation Circle', text: 'Students stand at the lectern and say a poem aloud in the language they are learning, while the others listen from the steps. Saying words out loud, not just reading them, is one of the surest ways to remember them: learners recall more of what they have spoken than of what they have only read.' });
  for (const [x, z] of [[34, -27.5], [34, -3.5]]) P.put(PR.flowerBed({ w: 3, d: 1.2, n: 9, blooms: [0xb86ad0, 0xf4efe2, 0xe0679a] }), { x, z });
  P.put(PR.tree({ kind: 'maple', rng, h: 6.2 }), { x: 16.5, z: -16 });

  // the bookcase under an awning against the north terrace's wall
  P.bookcase({ x: 19, z: -29.3, ry: 0 });
  P.put(PR.awning({ w: 3.2, d: 1.6, h: 2.6, colors: { primary: CRIMSON, accent: WHITE } }), { x: 19, z: -29.95, ry: 0, solid: false });

  // the avenue from the dock: the fingerpost at its foot, cypresses in planters, lamps
  stand(fingerpost(H, PLACING), 0, 17.2);
  P.solid(0, 17.2, 0.35, { y1: 3.6 });
  P.exhibit({ x: 1.5, z: 15.6, label: 'the fingerpost', title: 'Eleven Ways to Say Hello', text: 'Hola, bonjour, ciao, olá, hallo, privet, nǐ hǎo, annyeong, konnichiwa, namaste, marhaba: each arm points to the house where that hello is taught. A greeting is usually the first thing anyone learns in a new language, and often the last thing they forget.' });
  for (const [x, z] of [[-4.6, 20.4], [4.6, 20.4], [-4.6, -1.2], [4.6, -1.2]]) {
    P.put(PR.planter({ w: 1.0, d: 1.0, h: 0.5, plant: null, color: STONE }), { x, z });
    P.put(PR.tree({ kind: 'cypress', rng, h: 5.5 }), { x, z, y: 0.5, solid: false });
  }
  for (const [x, z] of [[-4.6, 9], [4.6, -20], [-4.6, -20], [-36, -3], [36, -3]]) lamp(P, x, z);

  // the Italian House's piazza: its fountain
  P.put(PR.fountain({ r: 1.7, tiers: 1, color: 0xd8c8a8 }), { x: -8.6, z: 12.6 });
  P.exhibit({ x: -8.6, z: 15.2, label: 'the piazza fountain', title: 'Coins in the Fountain', text: 'In Rome people toss a coin over their shoulder into the Trevi Fountain, which is said to bring them back to the city one day. About 3,000 euros are thrown in every single day; the city collects them and gives them to charity. Every Italian town has its piazza, and nearly every piazza has its fountain.' });
  for (const [x, z] of [[-11, 21]]) P.put(PR.tree({ kind: 'cypress', rng, h: 6.5 }), { x, z });
  for (const [x, z] of [[-32, 4], [-32, 16], [-35.5, 10]]) P.put(PR.tree({ kind: 'cypress', rng, h: 6 + rng() * 1.5 }), { x, z });

  // the Jasmine Court's long still pool, myrtle hedges along it, a jet at each end
  stand(poolKerb(5, 10, 3, 17), 0, 0, 0, 0);
  for (const z of [4.6, 11.4]) P.put(PR.hedge({ len: 5.6, h: 0.9, w: 0.55, color: 0x3a6a34 }), { x: 4.25, z, ry: HALF });
  for (const z of [6.6, 13.4]) P.put(PR.hedge({ len: 5.6, h: 0.9, w: 0.55, color: 0x3a6a34 }), { x: 10.75, z, ry: HALF });
  for (const z of [3.9, 16.1]) stand(jet(), 7.5, z, 0, -0.2);
  P.exhibit({ x: 2.6, z: 10, label: 'the long pool', title: 'Still Water', text: 'A long, still pool in a walled court, edged with myrtle, is copied from the Court of the Myrtles in the Alhambra, the palace in Granada. The water lies so flat that the arches stand twice, once in stone and once upside down in the pool. In dry country, water you could look at was a sign of wealth and calm.' });
  P.put(PR.tree({ kind: 'orange', rng, h: 4.2 }), { x: 30, z: 20 });
  P.put(PR.tree({ kind: 'palm', rng, h: 7 }), { x: 33, z: 3 });

  // ==================================================================================
  // THE DOCK: the bell tower beside the steps, the counselor, the blimp
  // ==================================================================================
  const bell = campanile(P, -14.5, 25.2);
  P.animate((dt, t) => {
    bell.swing.rotation.x = Math.sin(t * 1.4) * 0.32;
  });
  P.exhibit({ x: -10.4, z: 25.2, label: 'the bell tower', title: 'The Campanile', text: 'Italian towns grew up around a bell tower, the campanile, that often stood apart from its church. Its bells told the town the hour, called people to the square and rang out news before there was a clock in every house. The most famous, in Pisa, began to lean while it was still being built, because the ground under it was soft.' });
  P.dock({ x: 0, z: 44, face: 's' });
  P.bridge('west', { z: 8 });
  P.bridge('east', { z: 8 });
  P.advisor({ x: 9.5, z: 36, facing: -Math.PI * 0.8 });
  for (const [x, z] of [[-8, 42.4], [8, 42.4]]) lamp(P, x, z);
  for (const [x, z] of [[12, 24.5], [17.5, 24.5]]) P.put(PR.planter({ w: 1.6, d: 0.9, plant: 'flowers', bloom: MARIGOLD, color: STONE }), { x, z });

  // ==================================================================================
  // THE WEST TERRACE: the café terrace, the Spanish patio, the wave pavement
  // ==================================================================================
  // the French House: round café tables under a striped awning, plane trees along the terrace
  for (const z of [-37, -27]) P.put(PR.awning({ w: 5.6, d: 2.6, h: 2.5, colors: { primary: 0x2f4f8a, accent: WHITE } }), { x: -53.4, z, ry: HALF, solid: false });
  for (const z of [-39.6, -34.4, -29.6, -24.4]) P.solid(-50.85, z, 0.1);
  for (const [x, z] of [[-51.6, -37.2], [-51.6, -27.2], [-48.4, -32.2]]) {
    stand(cafeSet(rng), x, z, rng() * 1.5);
    P.solid(x, z, 0.85, { y1: 2.6 });
  }
  for (const z of [-44, -20]) P.put(PR.tree({ kind: 'maple', rng, h: 7.5, color: 0x6a8f3e }), { x: -44.6, z });
  P.exhibit({ x: -46.4, z: -28, label: 'the café terrace', title: 'The Café Terrace', text: 'A café terrace faces the street, so the chairs face outward: watching people go by is half the point. The oldest café in Paris, Le Procope, has been serving coffee for more than three hundred years. Order "un café" and you get a small, strong black coffee, not a big cup with milk.' });
  P.person({ id: 'languages:waiter', role: 'worker', x: -49.8, z: -35.2, facing: HALF + 0.4, chore: 'wipe', look: { tunic: 0x1e1e22, apron: WHITE }, name: 'Gaston', title: 'the waiter', lines: ['Monsieur would like a table on the terrace? Of course. Everyone would.', 'Say "s’il vous plaît" and the coffee comes faster. That part is not in your book.'] });

  // the Spanish patio: low white walls, an arched gate toward the plaza, orange trees round a fountain
  const patio = spanishPatio();
  stand(patio, -50.2, -6);
  P.block([-53.6, -46.8, -14.8, -14.2], { y1: 1.5 + 1.2 });
  P.block([-53.6, -46.8, 2.2, 2.8], { y1: 1.5 + 1.2 });
  P.block([-47.1, -46.5, -14.8, -7.6], { y1: 1.5 + 1.2 });
  P.block([-47.1, -46.5, -4.4, 2.8], { y1: 1.5 + 1.2 });
  P.put(PR.archway({ w: 2.6, h: 3.0, d: 0.6, style: 'round', color: WHITE }), { x: -46.8, z: -6, ry: HALF });
  P.put(PR.fountain({ r: 1.4, tiers: 1, color: WHITE }), { x: -50.4, z: -6 });
  for (const [x, z] of [[-52.2, -12.6], [-48.6, -12.6], [-52.2, 0.6], [-48.6, 0.6]]) {
    P.put(PR.planter({ w: 0.9, d: 0.9, h: 0.4, plant: null, round: true, color: TERRA }), { x, z });
    P.put(PR.tree({ kind: 'orange', rng, h: 3.6 }), { x, z, y: 1.9, solid: false });
  }
  P.exhibit({ x: -48.4, z: -9.6, label: 'the orange trees', title: 'Bitter Oranges', text: 'Seville’s streets are lined with thousands of orange trees, but their fruit is bitter, far too sour to eat fresh. Most of the crop is shipped away and boiled into marmalade. In spring the blossom, called azahar, scents the whole city.' });

  // the Portuguese House: the wave pavement, palms, a hammock slung between two of them
  stand(calcada(-53.4, -43.2, 13, 31), 0, 0, 0, 1.5);
  for (const [x, z] of [[-45.2, 13.6], [-45.2, 30.4]]) P.put(PR.tree({ kind: 'palm', rng, h: 7 + rng() }), { x, z });
  stand(hammock(4.2, CRIMSON), -50.5, 36.0, 0);
  for (const x of [-52.6, -48.4]) P.solid(x, 36.0, 0.12);
  P.exhibit({ x: -46.4, z: 22, label: 'the wave pavement', title: 'Calçada', text: 'This black-and-white pavement is calçada. Paviors set every small cube of limestone and basalt by hand, tapping each one into a bed of sand. The wave pattern copies one laid in Lisbon’s Rossio square, which was copied again along the beach at Copacabana in Rio de Janeiro.' });

  // the olive grove behind the houses, and the west look-out
  for (const [x, z] of [[-74, -46], [-79, -38], [-75, -21], [-74, 20], [-79, 30], [-60, 35]]) P.put(PR.tree({ kind: 'olive', rng, h: 4.5 + rng() * 1.2 }), { x, z });
  for (const [x, z] of [[-44.6, -16.6], [-44.6, 4.6]]) lamp(P, x, z);

  // ==================================================================================
  // THE NORTH TERRACE: the linden, the birches, the moon gate and the lotus pond
  // ==================================================================================
  P.put(PR.tree({ kind: 'maple', rng, h: 9, color: 0x7aa04a }), { x: -24, z: -36 });
  stand(roundBench(1.6, 0.42), -24, -36);
  P.solid(-24, -36, 2.0, { y1: 4.5 + 0.6 });
  P.exhibit({ x: -24, z: -32.6, label: 'the linden', title: 'The Linden', text: 'The linden, or lime tree, stood at the heart of many German villages: people met, danced and even held court under it. Berlin’s grand avenue, Unter den Linden, is named for the lindens along it. Its flowers make a sweet, calming tea.' });
  for (const [x, z] of [[-34, -32.5], [-14, -32.5]]) P.put(PR.flowerBed({ w: 3.2, d: 1.2, n: 9, blooms: [0xd8323a, 0xf4efe2] }), { x, z });
  for (const [x, z] of [[-6, -66], [-1, -69.5], [4.5, -65.8], [10, -68.6]]) P.put(PR.tree({ kind: 'birch', rng, h: 7 + rng() * 2 }), { x, z });
  P.exhibit({ x: 0, z: -64.2, label: 'the birches', title: 'Letters on Birch Bark', text: 'Birch bark is tough and waterproof, and people once wrote on it. More than a thousand birch-bark letters dug up in Novgorod, some over 900 years old, show ordinary people writing to each other in Old Russian: shopping lists, love notes, a boy’s school exercises.' });
  for (const [x, z] of [[-31, -67], [29, -67]]) P.put(PR.tree({ kind: 'pine', rng, h: 6.5 + rng() * 2 }), { x, z });
  for (const [x, z] of [[-10.5, -43.4], [10.5, -43.4]]) lamp(P, x, z);

  // the Chinese courtyard: a white wall with its moon gate on the west, lanterns, the lotus pond and its bridge
  const gate = moonGateWall(16.5, 1.4);
  stand(gate, 9, -38.75, HALF);
  P.block([8.8, 9.2, -47, -39.6], { y1: 4.5 + 2.8, sight: true });
  P.block([8.8, 9.2, -37.9, -30.5], { y1: 4.5 + 2.8, sight: true });
  stand(zigzag(), 0, 0, 0, 4.5);
  for (const [x, z] of [[12, -44.5], [36.5, -44.5], [12, -31.6], [36.5, -31.6]]) {
    stand(lanternPost(), x, z);
    P.solid(x, z, 0.2, { y1: 4.5 + 2.4 });
  }
  for (const [x, flip] of [[22.2, 1], [29.8, -1]]) {
    stand(stoneLion(flip), x, -45.2, 0);
    P.solid(x, -45.2, 0.55, { y1: 4.5 + 1.6 });
  }
  P.put(PR.tree({ kind: 'willow', rng, h: 6 }), { x: 31, z: -36 });
  P.exhibit({ x: 9.9, z: -41.6, label: 'the moon gate', title: 'The Moon Gate', text: 'A moon gate is a round opening in a garden wall. Stepping through the full circle was said to bring good fortune, and from outside it frames the garden like a painting. The zigzag bridge over the pond is old garden wisdom too: it slows you down, and turns you to see the water from new sides.' });
  P.exhibit({ x: 26, z: -43.4, label: 'the stone lions', title: 'The Guardian Lions', text: 'Stone lions guard the door in a pair. The male rests a paw on a ball, the world; the female rests hers on a cub. Run your hand over the ball in the male lion’s mouth on a carved one: it turns, but it was carved from the same single stone.' });

  // ==================================================================================
  // THE EAST TERRACE: the sauce jars and the pine, the torii, the raked garden and the pagoda, the stepwell
  // ==================================================================================
  for (const [x0, z0] of [[50.8, -42.4], [50.8, -24.4]]) {
    stand(jarYard(rng), x0, z0, 0, 2.4);
    P.block([x0 - 0.5, x0 + 2.6, z0 - 0.3, z0 + 2.4], { y1: 2.4 + 1.2 });
  }
  stand(twistedPine(), 45, -39);
  P.solid(45, -39, 0.5, { y1: 1.5 + 4 });
  P.exhibit({ x: 49, z: -37.5, y: 1.5, label: 'the sauce jars', title: 'Onggi', text: 'Onggi are brown clay jars, glazed and fired, where families keep kimchi, soy sauce and red pepper paste to ferment. Their clay is full of tiny pores that let air through but hold the liquid in, so the jars are said to breathe. A sunny yard of them, a jangdokdae, still stands outside many homes.' });
  stand(torii(), 46.5, -6, HALF);
  for (const z of [-7.85, -4.15]) P.solid(46.5, z, 0.3, { y1: 1.5 + 4 });
  P.exhibit({ x: 45, z: -9, label: 'the torii', title: 'The Torii', text: 'A torii marks the way into a sacred place: walking under it, you leave the everyday world behind. The Fushimi Inari shrine in Kyoto has about ten thousand of them, standing so close together up its mountain paths that they make tunnels of orange.' });
  for (const [x, z] of [[47, -15.5], [47, 4.5], [44, -18.5]]) P.put(PR.tree({ kind: 'cherry', rng, h: 5 }), { x, z });
  stand(stoneLantern(), 49.6, -9.6);
  P.solid(49.6, -9.6, 0.45, { y1: 1.5 + 2 });
  // the raked garden behind the Sakura Pavilion, and the five-storey pagoda at its head
  const zen = zenGarden(rng);
  stand(zen.g, 0, 0, 0, 1.5);
  for (const r of zen.rocks) P.solid(r[0], r[1], r[2], { y1: 1.5 + 1.2 });
  stand(pagoda(), 79, -17.4);
  P.block([77.1, 80.9, -19.3, -15.5], { y1: 1.5 + 12, sight: true });
  P.exhibit({ x: 75.4, z: -14.4, label: 'the pagoda', title: 'The Swaying Pagoda', text: 'Tall wooden pagodas have stood through earthquakes for more than a thousand years. A heavy central post, the shinbashira, hangs almost free inside, and each storey sways against the next like a snake, which soaks up the shaking. The builders of the Tokyo Skytree borrowed the idea.' });
  P.exhibit({ x: 76, z: -4, label: 'the raked garden', title: 'The Dry Garden', text: 'In a dry garden the raked gravel stands for water and the rocks for islands. Monks rake the lines fresh each morning as a quiet practice. The most famous, at Ryōan-ji in Kyoto, sets fifteen stones so that from any one spot on its veranda you can never see all fifteen at once.' });
  P.person({ id: 'languages:raker', role: 'worker', x: 73.6, z: -8.4, facing: HALF, chore: 'sweep', name: 'Kenji', title: 'the gardener', lines: ['The rake leaves the lines. The lines leave the mind quiet.', 'In Japanese you can leave out "I" almost always. Here, I leave out talking.'] });
  // the stepwell before the Marigold Pavilion: stone steps down into it, garlands strung over it
  stand(stepwellDress(44, 50, 15, 29), 0, 0, 0, 1.5);
  for (const [x, z] of [[43.6, 14.6], [50.4, 14.6], [43.6, 29.4], [50.4, 29.4]]) P.solid(x, z, 0.2, { y1: 1.5 + 3 });
  P.exhibit({ x: 51.6, z: 19, label: 'the stepwell', title: 'The Stepwell', text: 'A stepwell is a pool reached by flights of steps going down to water that rises and falls with the seasons. In dry country it kept water close all year, and its shaded steps were a cool place to meet. The deepest, Chand Baori in Rajasthan, has about 3,500 steps on thirteen levels.' });
  P.exhibit({ x: 51.6, z: 26, label: 'the marigold garlands', title: 'Marigolds', text: 'Strings of orange and yellow marigolds are hung for weddings, festivals and welcomes. Hindi is written in the Devanagari script, where most letters hang from a line drawn along the top of the whole word, like these garlands from their string.' });
  P.person({ id: 'languages:garlands', role: 'worker', x: 51.8, z: 30.8, facing: -2.6, chore: 'plait', seat: 0.42, woman: true, name: 'Priya', title: 'the garland maker', lines: ['Orange, yellow, orange, yellow. One string for every door by evening.', 'In Hindi, "namaste" works for hello and for goodbye. Very efficient.'] });
  stand(stoolOf(0.42), 51.8, 30.8);
  P.solid(51.8, 30.8, 0.32, { y1: 1.5 + 1.2 });
  for (const [x, z] of [[77, 12], [76, 30]]) P.put(PR.tree({ kind: 'palm', rng, h: 6.5 + rng() * 1.5 }), { x, z });
  for (const [x, z] of [[44.6, -16.6], [44.6, 4.6]]) lamp(P, x, z);

  // ==================================================================================
  // SIGNS, LOOK-OUTS AND PLACES
  // ==================================================================================
  const W = P.neighbors[0];
  const E = P.neighbors[1];
  P.sign({ x: -7.4, z: 33.4, ry: 0, title: 'Manytongues', lines: ['Up the steps: the plaza and its globe', `Beside it: ${hallName('italian')}`, `and ${hallName('arabic')}`, 'West, north and east: the terraces', 'Eight more houses, one for each tongue'] });
  P.sign({ x: -6.6, z: -3.2, ry: 0, title: 'The plaza', lines: [`West: ${hallName('spanish')} and two more`, 'North: three houses up the steps', `East: ${hallName('japanese')} and two more`, 'South: the avenue and the dock'] });
  P.sign({ x: -43.6, z: -9.4, ry: HALF, title: 'The west terrace', lines: [`North: ${hallName('french')}`, `Ahead: ${hallName('spanish')}`, `South: ${hallName('portuguese')}`, `South-west: the bridge to ${peakName(W)}`] });
  P.sign({ x: 43.6, z: -9.4, ry: -HALF, title: 'The east terrace', lines: [`North: ${hallName('korean')}`, `Ahead: ${hallName('japanese')}`, `South: ${hallName('hindi')}`, `South-east: the bridge to ${peakName(E)}`] });
  P.sign({ x: -9.4, z: -43.4, ry: 0, title: 'The north terrace', lines: [`West: ${hallName('german')}`, `Ahead: ${hallName('russian')}`, `East: ${hallName('chinese')}`, 'East, through the moon gate: the pond'] });

  P.view({ id: 'north', label: 'look out over the fells', x: 0, z: -70.6, y: 4.5, at: [0, -30, -400], line: 'The Grimfells run away north under their snow. Behind you the birches stand white against the log house.' });
  P.view({ id: 'east', label: 'look out toward the sunrise', x: 82.6, z: -9, y: 1.5, at: [400, -40, -40], line: 'The sun comes up over the cloud this way. The gardener says the raked lines are for watching it rise.' });
  P.view({ id: 'west', label: 'look out over the olive grove', x: -82.6, z: -30, y: 1.5, at: [-400, -40, -60], line: 'Past the olives and the bridge lies the Commons, the oldest peak, where every student begins.' });
  P.view({ id: 'south', label: 'look out over the cloud', x: 17.6, z: 42.6, y: -3, at: [80, -40, 400], line: 'Below, the sea of cloud. Somewhere under it people are speaking every one of the languages taught up here.' });

  P.place('plaza', 0, 0, 6, Math.PI);
  P.place('globe', 0, 0, -5.4, Math.PI);
  P.place('banners', 6.2, 0, -2.6, Math.PI);
  P.place('word-line', -24, 0, -9.4, Math.PI);
  P.place('rosetta', 24, 0, -5.8, Math.PI);
  P.place('recitation', 26, 0, -19.0, Math.PI);
  P.place('bookcase', 19, 0, -27.2, Math.PI);
  P.place('fingerpost', 2.2, 0, 18.6, Math.PI);
  P.place('piazza', -6, 0, 15.6, -2.4);
  P.place('long-pool', 2.6, 0, 1.4, 2.6);
  P.place('campanile', -9.8, -3, 27, -HALF);
  P.place('quay', 0, -3, 36, Math.PI);
  P.place('cafe', -46.4, 1.5, -30, -HALF);
  P.place('patio', -45, 1.5, -6, -HALF);
  P.place('calcada', -45.6, 1.5, 20, -HALF);
  P.place('olives', -76, 1.5, -2, -HALF);
  P.place('linden', -24, 4.5, -31.6, Math.PI);
  P.place('birches', 0, 4.5, -63.2, Math.PI);
  P.place('moon-gate', 8, 4.5, -38.75, HALF);
  P.place('lotus', 19, 4.5, -32.8, Math.PI);
  P.place('zigzag', 17.5, 4.5, -40.6, Math.PI);
  P.place('jars', 48.4, 1.5, -32, HALF);
  P.place('torii', 44.4, 1.5, -6, HALF);
  P.place('zen', 74.6, 1.5, -2.6, Math.PI);
  P.place('pagoda', 79, 1.5, -13.8, Math.PI);
  P.place('stepwell', 51.6, 1.5, 22, -HALF);

  return P.finish();
}

// ======================================================================================
// small pieces of my own
// ======================================================================================

const UP = new THREE.Vector3(0, 1, 0);
// a round rod from a to b
function rod(g, a, b, r, color, seg = 5, rTop = r) {
  const A = new THREE.Vector3(...a);
  const d = new THREE.Vector3(...b).sub(A);
  const len = d.length();
  const m = mesh(new THREE.CylinderGeometry(rTop, r, len, seg), color);
  m.position.copy(A).addScaledVector(d, 0.5);
  m.quaternion.setFromUnitVectors(UP, d.normalize());
  g.add(m);
  return m;
}
// a flat ribbon on the ground along [x, z] points (pavement waves, raked lines)
function ribbon(pts, w, y, color) {
  const pos = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const [x0, z0] = pts[i];
    const [x1, z1] = pts[i + 1];
    const L = Math.hypot(x1 - x0, z1 - z0) || 1;
    const nx = (-(z1 - z0) / L) * (w / 2);
    const nz = ((x1 - x0) / L) * (w / 2);
    const a = [x0 + nx, y, z0 + nz];
    const b = [x0 - nx, y, z0 - nz];
    const c = [x1 + nx, y, z1 + nz];
    const d = [x1 - nx, y, z1 - nz];
    pos.push(...a, ...c, ...b, ...b, ...c, ...d);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.computeVertexNormals();
  return mesh(geo, color, { shadow: false });
}
// four corners of a rect pulled in by k, at height y
const corners = (r, k, y) => [[r.x0 + k, y, r.z0 + k], [r.x1 - k, y, r.z0 + k], [r.x0 + k, y, r.z1 - k], [r.x1 - k, y, r.z1 - k]];

// a lamp: an iron post, a lantern head that glows after dark (no light of its own)
function lamp(P, x, z) {
  const g = new THREE.Group();
  add(g, box(0.36, 0.22, 0.36), STONE_DARK, { y: 0.11 });
  add(g, cyl(0.05, 0.07, 3.0, 6), IRON, { y: 1.6 });
  add(g, box(0.34, 0.06, 0.34), IRON, { y: 3.12 });
  g.add(glowing(box(0.24, 0.34, 0.24), 0xffd48a, { y: 3.32 }));
  add(g, cyl(0.02, 0.24, 0.2, 4), IRON, { y: 3.6, ry: Math.PI / 4 });
  g.add(halo(0xffc070, 1.4, { y: 3.32, opacity: 0.35 }));
  g.position.set(x, P.groundAt(x, z), z);
  P.g.add(g);
  P.solid(x, z, 0.2);
}

// ---------- the halls' dress (each in its hall's own frame: front toward +z, the front wall's face at −G) ----------

// green or blue shutters either side of the four front windows
function shutters(g, zWall, color, y0 = 1.3, y1 = 3.15) {
  for (const x of [-4.4, 4.6]) {
    for (const s of [-1, 1]) add(g, box(0.5, y1 - y0, 0.06), color, { x: x + s * 0.98, y: (y0 + y1) / 2, z: zWall + 0.06 });
  }
}
// whitewash, iron window grilles with geraniums, a tile panel by each door
function spanishFront(g, plan) {
  const zf = -0.6;
  for (const x of [-4.4, 4.6]) {
    for (let i = 0; i < 6; i++) add(g, box(0.04, 1.95, 0.04), IRON, { x: x - 0.6 + i * 0.24, y: 2.25, z: zf + 0.22 });
    add(g, box(1.42, 0.05, 0.05), IRON, { x, y: 3.2, z: zf + 0.22 });
    add(g, box(1.42, 0.06, 0.3), IRON, { x, y: 1.26, z: zf + 0.12 });
    for (let i = 0; i < 3; i++) potAt(g, x - 0.45 + i * 0.45, zf + 0.16, { y: 1.29, r: 0.1, pot: TERRA, bloom: K.geranium });
  }
  for (const x of [-8.6, 0.6]) azulejo(g, { x, y: 1.5, z: zf + 0.02, cols: 3, rows: 5, s: 0.22, blue: BLUE });
  add(g, box(18.6, 0.18, 0.08), YELLOW, { y: 3.65, z: zf + 0.04 });
  add(g, box(18.6, 0.1, 0.08), BLUE, { y: 3.5, z: zf + 0.04 });
}
// the slate mansard with its dormers, tall windows with iron balconies
function frenchFront(g, plan) {
  const r = plan.roofRect;
  const y = r.y;
  const roof = 0x5a6068;
  const ins = 1.1;
  const h1 = 2.3;
  // the steep lower slopes, then a low cap
  g.add(mesh(hull([...corners(r, -0.15, y), ...corners(r, ins, y + h1)]), roof));
  g.add(mesh(hull([...corners(r, ins, y + h1), [r.x0 + ins + 3, y + h1 + 0.8, (r.z0 + r.z1) / 2], [r.x1 - ins - 3, y + h1 + 0.8, (r.z0 + r.z1) / 2]]), 0x4a5058));
  add(g, box(r.x1 - r.x0 + 0.5, 0.22, r.z1 - r.z0 + 0.5), 0xd8ccb0, { x: (r.x0 + r.x1) / 2, y: y + 0.05, z: (r.z0 + r.z1) / 2 });
  // dormers on the front and back slopes
  for (const x of [-7, -2.3, 2.3, 7]) {
    for (const [z, dir] of [[r.z1 - 0.55, 1], [r.z0 + 0.55, -1]]) {
      add(g, box(1.0, 1.1, 0.9), 0xe6dcc4, { x, y: y + 1.2, z });
      add(g, box(0.56, 0.72, 0.04), 0x2a3440, { x, y: y + 1.18, z: z + dir * 0.46, shadow: false });
      g.add(mesh(hull([[x - 0.62, y + 1.72, z - 0.5], [x + 0.62, y + 1.72, z - 0.5], [x - 0.62, y + 1.72, z + 0.5], [x + 0.62, y + 1.72, z + 0.5], [x, y + 2.25, z - 0.5], [x, y + 2.25, z + 0.5]]), roof));
    }
  }
  // two chimneys on the cap
  for (const x of [-5.5, 5.5]) add(g, box(0.7, 1.4, 0.5), 0xc8bca0, { x, y: y + h1 + 0.9, z: (r.z0 + r.z1) / 2 });
  // iron balconies at the tall windows, flower boxes on them
  const zf = -0.6;
  for (const x of [-4.4, 4.6]) {
    add(g, box(1.6, 0.06, 0.42), 0x6a6a6a, { x, y: 1.2, z: zf + 0.2 });
    for (let i = 0; i < 8; i++) add(g, box(0.03, 0.62, 0.03), IRON, { x: x - 0.75 + i * 0.214, y: 1.52, z: zf + 0.4 });
    add(g, box(1.6, 0.05, 0.05), IRON, { x, y: 1.84, z: zf + 0.4 });
    for (const s of [-1, 1]) add(g, box(0.42, 2.2, 0.05), 0x3a5a7a, { x: x + s * 0.98, y: 2.3, z: zf + 0.05 });
  }
  add(g, box(18.8, 0.2, 0.14), 0xf0e8d6, { y: 3.82, z: zf + 0.06 });
}
// half-timbering, window boxes, a steep red gable and a bell turret on its ridge
function germanFront(g, plan) {
  const r = plan.roofRect;
  const y = r.y;
  const zf = -0.6;
  const T = TIMBER;
  // the front's frame: sill, rail and head beams, posts between the openings, braces in the blank panels
  for (const by of [0.32, 1.16, 3.35, 3.92]) {
    // the low beams stop at the doors (1.3 wide, 2.55 high)
    const spans = by > 2.7 ? [[-9.3, 9.3]] : [[-9.3, -7.82], [-6.38, 1.18], [2.62, 9.3]];
    for (const [a, b] of spans) add(g, box(b - a, 0.16, 0.08), T, { x: (a + b) / 2, y: by, z: zf + 0.04 });
  }
  for (const x of [-9.15, -6.0, -2.6, 0, 3.2, 6.6, 9.15]) add(g, box(0.18, 3.7, 0.08), T, { x, y: 2.05, z: zf + 0.045 });
  for (const [xa, xb] of [[-2.6, 0], [6.6, 9.15], [-6.0, -5.15]]) {
    const a = [xa + 0.1, 1.24, zf + 0.05];
    const b = [xb - 0.1, 3.28, zf + 0.05];
    rod(g, a, b, 0.07, T, 4);
  }
  // the gable: two steep slopes, the end walls under them timbered
  const pitch = 1.08;
  const zm = (r.z0 + r.z1) / 2;
  const half = (r.z1 - r.z0) / 2 + 0.45;
  const h = half * pitch;
  const slope = (zEave, sgn) => g.add(mesh(hull([[r.x0 - 0.4, y, zEave], [r.x1 + 0.4, y, zEave], [r.x0 - 0.4, y + h, zm], [r.x1 + 0.4, y + h, zm], [r.x0 - 0.4, y - 0.2, zEave + sgn * 0.0 - sgn * 0.22], [r.x1 + 0.4, y - 0.2, zEave - sgn * 0.22]]), 0xa8402e));
  slope(r.z1 + 0.45, 1);
  slope(r.z0 - 0.45, -1);
  for (const x of [r.x0 + 0.3, r.x1 - 0.3]) {
    g.add(mesh(hull([[x - 0.1, y, r.z0], [x - 0.1, y, r.z1], [x - 0.1, y + h - 0.4, zm], [x + 0.1, y, r.z0], [x + 0.1, y, r.z1], [x + 0.1, y + h - 0.4, zm]]), PLASTER));
    const s = x < 0 ? -1 : 1;
    for (const [a, b] of [[[x + s * 0.12, y + 0.1, r.z0 + 0.6], [x + s * 0.12, y + h - 0.7, zm]], [[x + s * 0.12, y + 0.1, r.z1 - 0.6], [x + s * 0.12, y + h - 0.7, zm]], [[x + s * 0.12, y + 0.1, zm], [x + s * 0.12, y + h - 0.6, zm]], [[x + s * 0.12, y + 2.2, r.z0 + 2.6], [x + s * 0.12, y + 2.2, r.z1 - 2.6]]]) rod(g, a, b, 0.08, T, 4);
  }
  add(g, box(r.x1 - r.x0 + 0.9, 0.18, 0.3), 0x7a2e20, { x: (r.x0 + r.x1) / 2, y: y + h + 0.04, z: zm });
  // window boxes of geraniums
  for (const x of [-4.4, 4.6]) {
    add(g, box(1.4, 0.24, 0.3), 0x5a3a22, { x, y: 1.16, z: zf + 0.2 });
    for (let i = 0; i < 5; i++) add(g, fruitGeo(0.11), i % 2 ? 0xd8323a : LEAF, { x: x - 0.56 + i * 0.28, y: 1.36, z: zf + 0.22 });
  }
  // the bell turret on the ridge
  const tx = 5.6;
  add(g, box(1.1, 1.6, 1.1), PLASTER, { x: tx, y: y + h + 0.6, z: zm });
  for (const s of [-1, 1]) add(g, box(0.14, 1.6, 1.12), T, { x: tx + s * 0.5, y: y + h + 0.6, z: zm });
  add(g, box(0.5, 0.6, 1.14), 0x2a2420, { x: tx, y: y + h + 0.9, z: zm, shadow: false });
  add(g, new THREE.ConeGeometry(0.95, 2.0, 4), 0xa8402e, { x: tx, y: y + h + 2.4, z: zm, ry: Math.PI / 4 });
  add(g, cyl(0.03, 0.03, 0.7, 4), GOLD, { x: tx, y: y + h + 3.7, z: zm });
}
// carved painted window frames, the log courses, a steep shingled roof crowned with onion domes
function russianFront(g, plan) {
  const r = plan.roofRect;
  const y = r.y;
  const zf = -4;
  // the log courses on the front wall, round the openings
  for (let k = 0; k < 9; k++) {
    const ly = 0.42 + k * 0.42;
    let spans = [[-9.25, 9.25]];
    const cut = (a, b) => { spans = spans.flatMap(([s0, s1]) => (b <= s0 || a >= s1 ? [[s0, s1]] : [[s0, a], [b, s1]].filter(([p, q]) => q - p > 0.2))); };
    if (ly < 2.75) for (const x of [-7.1, 1.9]) cut(x - 0.75, x + 0.75);
    if (ly > 1.15 && ly < 3.35) for (const x of [-4.4, 4.6]) cut(x - 1.05, x + 1.05);
    for (const [a, b] of spans) add(g, box(b - a, 0.07, 0.06), 0x5e3c22, { x: (a + b) / 2, y: ly, z: zf + 0.04, shadow: false });
  }
  // the log ends crossing at the front corners
  for (const x of [-9.4, 9.4]) for (let k = 0; k < 9; k++) add(g, box(0.5, 0.36, 0.36), 0x9a6a40, { x, y: 0.25 + k * 0.42, z: zf - 0.1 });
  // the window frames: blue and white, a peaked crown over each
  for (const x of [-4.4, 4.6]) {
    for (const s of [-1, 1]) add(g, box(0.2, 2.2, 0.1), BLUE, { x: x + s * 0.84, y: 2.22, z: zf + 0.08 });
    add(g, box(1.9, 0.22, 0.12), WHITE, { x, y: 1.1, z: zf + 0.08 });
    g.add(mesh(hull([[x - 1.05, 3.3, zf + 0.04], [x + 1.05, 3.3, zf + 0.04], [x, 3.95, zf + 0.04], [x - 1.05, 3.3, zf + 0.16], [x + 1.05, 3.3, zf + 0.16], [x, 3.95, zf + 0.16]]), 0xc8322e));
    add(g, box(1.6, 0.12, 0.13), WHITE, { x, y: 3.3, z: zf + 0.1 });
  }
  // the roof: two steep slopes over the whole house and its porch, gables of logs
  const zm = (r.z0 + r.z1) / 2;
  const half = (r.z1 - r.z0) / 2 + 0.5;
  const h = half * 0.92;
  for (const [ze, s] of [[r.z1 + 0.5, 1], [r.z0 - 0.5, -1]]) g.add(mesh(hull([[r.x0 - 0.4, y, ze], [r.x1 + 0.4, y, ze], [r.x0 - 0.4, y + h, zm], [r.x1 + 0.4, y + h, zm], [r.x0 - 0.4, y - 0.22, ze - s * 0.25], [r.x1 + 0.4, y - 0.22, ze - s * 0.25]]), 0x6a5a48));
  for (const x of [r.x0 + 0.25, r.x1 - 0.25]) {
    g.add(mesh(hull([[x - 0.1, y, r.z0], [x - 0.1, y, r.z1], [x - 0.1, y + h - 0.4, zm], [x + 0.1, y, r.z0], [x + 0.1, y, r.z1], [x + 0.1, y + h - 0.4, zm]]), LOG));
    const s = x < 0 ? -1 : 1;
    add(g, box(0.06, 0.9, 0.6), 0xe8e0cc, { x: x + s * 0.13, y: y + h * 0.5, z: zm, shadow: false });
  }
  add(g, box(r.x1 - r.x0 + 0.9, 0.22, 0.34), 0x4a3e30, { x: (r.x0 + r.x1) / 2, y: y + h + 0.04, z: zm });
  // carved bargeboards along the front eave
  add(g, box(r.x1 - r.x0 + 0.8, 0.22, 0.06), WHITE, { x: 0, y: y - 0.08, z: r.z1 + 0.52, shadow: false });
  // the onion domes along the ridge: gold in the middle, blue and green either side
  const PROFILE = [[0.02, 0], [0.62, 0.04], [0.98, 0.42], [1.0, 0.82], [0.82, 1.28], [0.48, 1.7], [0.2, 2.06], [0.06, 2.45], [0.0, 2.8]];
  for (const [x, R, color] of [[0, 0.95, GOLD], [-5.6, 0.62, 0x3a6ab0], [5.6, 0.62, 0x3f8a5a]]) {
    const yb = y + h - 0.1;
    add(g, cyl(R * 0.6, R * 0.66, R * 1.6, 8), x === 0 ? WHITE : 0xe8e0cc, { x, y: yb + R * 0.8, z: zm });
    g.add(mesh(new THREE.LatheGeometry(PROFILE.map(([a, b]) => new THREE.Vector2(a * R, b * R)), 8), color, { x, y: yb + R * 1.6, z: zm }));
    add(g, box(0.05, R * 1.1, 0.05), GOLD, { x, y: yb + R * 4.4 + R * 0.55, z: zm });
    add(g, box(R * 0.55, 0.05, 0.05), GOLD, { x, y: yb + R * 4.4 + R * 0.75, z: zm });
  }
}
// the hanok: its roof's corners turned up, white paper doors framed in wood
function koreanFront(g, plan) {
  const r = plan.roofRect;
  const y = r.y;
  for (const [x, dx] of [[r.x0, -1], [r.x1, 1]]) {
    for (const [z, dz] of [[r.z0, -1], [r.z1, 1]]) {
      g.add(mesh(hull([[x, y, z], [x - dx * 2.2, y, z], [x, y, z - dz * 2.2], [x + dx * 0.9, y + 1.0, z + dz * 0.9], [x - dx * 2.2, y + 0.35, z - dz * 0.4], [x - dx * 0.4, y + 0.35, z - dz * 2.2]]), 0x4a4e54));
    }
  }
  // the ridge with raised ends
  for (const s of [-1, 1]) add(g, box(0.5, 0.6, 0.5), 0x3e4248, { x: s * 3.1, y: y + 4.75, z: (r.z0 + r.z1) / 2 });
  // the paper doors and their lattice on the front wall
  const zf = -4;
  for (const x of [-4.4, 4.6]) {
    add(g, box(1.8, 2.2, 0.05), 0xf6f2e6, { x, y: 2.2, z: zf + 0.06, shadow: false });
    for (let i = 0; i < 4; i++) add(g, box(0.035, 2.2, 0.06), 0x7a5534, { x: x - 0.9 + i * 0.6, y: 2.2, z: zf + 0.08, shadow: false });
    for (let j = 0; j < 5; j++) add(g, box(1.8, 0.035, 0.06), 0x7a5534, { x, y: 1.1 + j * 0.55, z: zf + 0.08, shadow: false });
  }
}
// small domed kiosks on the roof's corners, marigold swags along the arcade, white marble trim
function hindiFront(g, plan) {
  const r = plan.roofRect;
  const y = r.y + 0.3;
  for (const x of [r.x0 + 1.2, r.x1 - 1.2]) {
    for (const z of [r.z0 + 1.2, r.z1 - 1.2]) {
      for (const [dx, dz] of [[-0.5, -0.5], [0.5, -0.5], [-0.5, 0.5], [0.5, 0.5]]) add(g, box(0.12, 1.2, 0.12), MARBLE, { x: x + dx, y: y + 0.6 + 0.3, z: z + dz });
      add(g, box(1.4, 0.14, 1.4), SANDSTONE, { x, y: y + 1.55, z });
      add(g, new THREE.SphereGeometry(0.6, 8, 3, 0, Math.PI * 2, 0, Math.PI / 2), MARBLE, { x, y: y + 1.62, z });
      add(g, new THREE.ConeGeometry(0.08, 0.45, 5), GOLD, { x, y: y + 2.4, z });
    }
  }
  // marigolds swagged across the arcade's front
  for (let s = 0; s < 6; s++) {
    const xa = -9 + s * 3;
    for (let i = 0; i <= 5; i++) {
      const t = i / 5;
      add(g, fruitGeo(0.085), i % 2 ? MARIGOLD : YELLOW, { x: xa + t * 3, y: 3.35 - Math.sin(t * Math.PI) * 0.55, z: 0.12, shadow: false });
    }
  }
  add(g, box(18.8, 0.16, 0.12), MARBLE, { y: 3.95, z: 0.08 });
}
// a band of flowing script over the arches, carved lattice windows on the side walls, jasmine
function arabicFront(g, rng) {
  add(g, box(17.6, 0.62, 0.08), 0x2f6a7a, { y: 3.62, z: 0.1 });
  let x = -8.4;
  while (x < 8.4) {
    const w = 0.08 + rng() * 0.22;
    const tall = rng() < 0.3;
    add(g, box(w, tall ? 0.44 : 0.08, 0.03), GOLD, { x, y: tall ? 3.62 : 3.46 + rng() * 0.1, z: 0.16, shadow: false });
    if (rng() < 0.25) add(g, box(0.05, 0.05, 0.03), GOLD, { x: x + 0.05, y: 3.82, z: 0.16, shadow: false });
    x += w + 0.06 + rng() * 0.18;
  }
  for (const s of [-1, 1]) {
    for (const z of [-7, -11.5]) {
      const xs = s * 9.3;
      add(g, box(0.1, 1.9, 1.5), 0x6a4a2a, { x: xs, y: 2.2, z });
      for (let i = 0; i < 3; i++) add(g, box(0.12, 1.9, 0.04), 0x8a6238, { x: xs + s * 0.02, y: 2.2, z: z - 0.4 + i * 0.4, shadow: false });
      for (let j = 0; j < 4; j++) add(g, box(0.12, 0.04, 1.5), 0x8a6238, { x: xs + s * 0.02, y: 1.5 + j * 0.46, z, shadow: false });
    }
  }
  // jasmine climbing the two end piers: dark leaves starred with white
  for (const xs of [-9.1, 9.1]) {
    for (let i = 0; i < 7; i++) {
      add(g, fruitGeo(0.32), 0x3a6a30, { x: xs + (rng() - 0.5) * 0.3, y: 0.5 + i * 0.5, z: 0.15 });
      add(g, fruitGeo(0.06), WHITE, { x: xs + (rng() - 0.5) * 0.5, y: 0.6 + i * 0.5, z: 0.42, shadow: false });
    }
  }
}
// red lanterns hung along the arcade, gold beam ends
function chineseFront(g) {
  for (const x of [-7.5, -2.5, 2.5, 7.5]) {
    add(g, box(0.02, 0.5, 0.02), IRON, { x, y: 3.6, z: -0.4, shadow: false });
    g.add(glowing(new THREE.SphereGeometry(0.3, 7, 5), 0xd83a2a, { x, y: 3.15, z: -0.4 }));
    add(g, cyl(0.12, 0.12, 0.08, 6), GOLD, { x, y: 3.47, z: -0.4 });
    add(g, cyl(0.04, 0.08, 0.28, 5), GOLD, { x, y: 2.75, z: -0.4 });
  }
  add(g, box(18.8, 0.22, 0.14), GOLD, { y: 3.92, z: 0.1 });
}
// paper screens on the veranda, a rope and paper streamers over the middle
function japaneseFront(g) {
  const zf = -4;
  for (const x of [-4.4, 4.6]) {
    add(g, box(1.7, 2.3, 0.05), 0xf2ece0, { x, y: 1.6, z: zf + 0.06, shadow: false });
    for (let i = 0; i < 5; i++) add(g, box(0.03, 2.3, 0.06), 0x3a281c, { x: x - 0.85 + i * 0.425, y: 1.6, z: zf + 0.08, shadow: false });
    for (let j = 0; j < 4; j++) add(g, box(1.7, 0.03, 0.06), 0x3a281c, { x, y: 0.55 + j * 0.7, z: zf + 0.08, shadow: false });
  }
  add(g, box(18.6, 0.12, 0.12), 0xd8c89a, { y: 3.7, z: 0.05 });
}
// the white tiles and yellow trim of the Portuguese house, a hammock in the veranda's end bay
function portugueseFront(g) {
  const zf = -4;
  for (const [x, w] of [[-1.9, 1.2], [7.3, 1.6], [-8.5, 0.4]]) tilePanel(g, x, 1.9, zf + 0.03, w, 1.8);
  for (const x of [-9.2, 9.2]) add(g, box(0.34, 3.8, 0.06), YELLOW, { x, y: 1.9, z: zf + 0.04 });
  add(g, box(18.6, 0.22, 0.08), YELLOW, { y: 3.8, z: zf + 0.04 });
  for (const x of [-4.4, 4.6]) for (const s of [-1, 1]) add(g, box(0.14, 2.0, 0.06), YELLOW, { x: x + s * 0.8, y: 2.2, z: zf + 0.05 });
}

// a panel of blue-and-white tiles seen from a few paces: white ground, a blue border and a blue lattice
function tilePanel(g, x, y, z, w, h) {
  add(g, box(w, h, 0.02), 0xf4f2ec, { x, y, z, shadow: false });
  for (const s of [-1, 1]) {
    add(g, box(w, 0.06, 0.03), BLUE, { x, y: y + s * (h / 2 - 0.03), z, shadow: false });
    add(g, box(0.06, h, 0.03), BLUE, { x: x + s * (w / 2 - 0.03), y, z, shadow: false });
  }
  const n = Math.max(1, Math.round(w / 0.4));
  for (let i = 1; i < n; i++) add(g, box(0.025, h - 0.1, 0.03), 0x5a80c0, { x: x - w / 2 + (i * w) / n, y, z, shadow: false });
  for (let j = 1; j < Math.round(h / 0.4); j++) add(g, box(w - 0.1, 0.025, 0.03), 0x5a80c0, { x, y: y - h / 2 + j * 0.4, z, shadow: false });
}

// ---------- the plaza's pieces ----------

// the globe: a stone drum in a round pool, and on it the earth turning slowly about its tilted axis
function globeOf(P, x, z) {
  P.put(PR.fountain({ r: 4.2, tiers: 0, color: STONE }), { x, z });
  const base = new THREE.Group();
  add(base, cyl(1.1, 1.4, 1.2, 10), STONE, { y: 0.6 });
  add(base, cyl(0.9, 1.1, 0.3, 10), STONE_DARK, { y: 1.35 });
  add(base, cyl(0.12, 0.12, 1.2, 6), GOLD, { y: 1.9 });
  // the brass meridian ring, standing still
  add(base, new THREE.TorusGeometry(2.75, 0.07, 4, 28), GOLD, { y: 4.6, rz: 0.41 });
  add(base, cyl(0.05, 0.05, 6.0, 5), GOLD, { y: 4.6, rz: 0.41 });
  base.position.set(x, P.groundAt(x, z), z);
  P.g.add(base);
  P.solid(x, z, 1.5, { y1: 7.5 });
  const root = new THREE.Group();
  const tilt = new THREE.Group();
  tilt.rotation.z = 0.41;
  root.add(tilt);
  const spin = new THREE.Group();
  tilt.add(spin);
  add(spin, new THREE.SphereGeometry(2.5, 16, 10), 0x2f6aa0, {});
  // the lands: low swellings of green and sand on the sea
  const lands = [[0.3, 0.6, 1.3, 0x6a9a4a], [2.4, 0.2, 1.5, 0x8aa050], [2.9, -0.4, 0.9, 0xc8a868], [4.1, 0.5, 1.6, 0x6a9a4a], [4.6, -0.3, 0.8, 0x8aa050], [5.6, -0.6, 0.9, 0xc8a868], [1.0, -0.5, 0.9, 0x6a9a4a], [3.6, 0.95, 0.9, 0xe8ece8]];
  for (const [lon, lat, s, color] of lands) {
    const d = [Math.cos(lat) * Math.sin(lon), Math.sin(lat), Math.cos(lat) * Math.cos(lon)];
    const m = mesh(new THREE.SphereGeometry(s, 6, 4), color);
    m.position.set(d[0] * 2.25, d[1] * 2.25, d[2] * 2.25);
    m.quaternion.setFromUnitVectors(UP, new THREE.Vector3(...d));
    m.scale.set(1, 0.32, 0.8);
    spin.add(m);
  }
  root.position.set(x, P.groundAt(x, z) + 4.6, z);
  P.live(root);
  return { spin };
}
// coloured stones set in a ring in the paving
function mosaicRing(r0, r1, n) {
  const g = new THREE.Group();
  const colors = [0x2f5fa8, 0xc0322c, 0xe8b83a, 0x3f7a5a, 0xf4f1ea];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const rm = (r0 + r1) / 2;
    add(g, box((rm * Math.PI * 2) / n - 0.12, 0.02, r1 - r0), colors[i % colors.length], { x: Math.sin(a) * rm, y: 0.01, z: Math.cos(a) * rm, ry: a, shadow: false });
  }
  return g;
}
// the Word Line: two posts and three strings hung with coloured word tags
function wordLine(rng) {
  const g = new THREE.Group();
  for (const x of [-3.4, 3.4]) add(g, box(0.16, 2.4, 0.16), K.woodDark, { x, y: 1.2 });
  const tags = [0xf4f1ea, 0xf2c230, 0xe0679a, 0x7ab0e0, 0x9ad08a, 0xf0a060];
  for (const sy of [2.25, 1.75, 1.25]) {
    add(g, box(6.8, 0.015, 0.015), 0xe8e0cc, { y: sy, shadow: false });
    for (let x = -3.1; x <= 3.1; x += 0.36 + rng() * 0.12) {
      add(g, box(0.2, 0.28, 0.015), tags[Math.floor(rng() * tags.length)], { x, y: sy - 0.18, ry: (rng() - 0.5) * 0.5, shadow: false });
    }
  }
  return g;
}
// the Rosetta Stone on a plinth: three bands of script, its broken top
function rosetta() {
  const g = new THREE.Group();
  add(g, box(1.6, 0.6, 0.9), STONE, { y: 0.3 });
  g.add(mesh(hull([[-0.6, 0.6, -0.2], [0.6, 0.6, -0.2], [-0.6, 0.6, 0.2], [0.6, 0.6, 0.2], [-0.6, 1.9, -0.2], [-0.6, 1.9, 0.2], [0.25, 2.25, -0.2], [0.25, 2.25, 0.2], [0.6, 2.05, -0.2], [0.6, 2.05, 0.2]]), GRANITE));
  // the three scripts, carved lighter: pictures, then a running hand, then letters
  for (const [y0, rows, w] of [[1.75, 3, 0.08], [1.3, 4, 0.05], [0.8, 5, 0.035]]) {
    for (let j = 0; j < rows; j++) add(g, box(1.06, w, 0.01), 0x8a8a90, { y: y0 - j * 0.1, z: 0.205, shadow: false });
  }
  return g;
}
// the recitation circle: three curved steps of stone round a lectern
function recitationCircle() {
  const g = new THREE.Group();
  const solids = [];
  for (let k = 0; k < 3; k++) {
    const R = 3.4 + k * 0.9;
    const n = 7;
    for (let i = 0; i < n; i++) {
      const a = -1.1 + (i / (n - 1)) * 2.2;
      add(g, box(((R * 2.2) / (n - 1)) * 1.04, 0.4 + k * 0.05, 0.7), STONE, { x: Math.sin(a) * R, y: 0.2, z: Math.cos(a) * R, ry: a });
    }
    // its colliders, a ring of posts along the arc close enough that no one slips between
    const m = Math.ceil((R * 2.2) / 0.7);
    for (let i = 0; i <= m; i++) {
      const a = -1.1 + (i / m) * 2.2;
      solids.push([Math.sin(a) * R, Math.cos(a) * R]);
    }
  }
  // a lectern at its middle, looking out over the steps
  add(g, box(0.5, 1.1, 0.4), K.woodDark, { y: 0.55, z: -3.2 });
  add(g, box(0.7, 0.06, 0.5), K.wood, { y: 1.15, z: -3.2, rx: -0.3 });
  // the steps' colliders (local boxes, low: he may climb on and sit)
  return { g, solids };
}
// the fingerpost: an arm for each house, in its colours, pointing at its door
function fingerpost(H, PLACING) {
  const g = new THREE.Group();
  add(g, box(0.5, 0.3, 0.5), STONE_DARK, { y: 0.15 });
  add(g, cyl(0.1, 0.13, 3.6, 6), K.woodDark, { y: 1.95 });
  add(g, ball(0.16), GOLD, { y: 3.85 });
  Object.keys(PLACING).forEach((id, k) => {
    const d = H[id].door;
    const a = Math.atan2(d.x - 0, d.z - 17.2) - HALF;
    const [c1, c2] = HOUSE_COLORS[id];
    const arm = new THREE.Group();
    add(arm, box(1.0, 0.16, 0.05), c1, { x: 0.6 });
    add(arm, box(0.7, 0.05, 0.06), c2, { x: 0.55 });
    arm.add(mesh(hull([[1.1, -0.08, -0.025], [1.1, 0.08, -0.025], [1.1, -0.08, 0.025], [1.1, 0.08, 0.025], [1.3, 0, -0.025], [1.3, 0, 0.025]]), c1));
    arm.position.y = 1.7 + k * 0.17;
    arm.rotation.y = a;
    g.add(arm);
  });
  return g;
}
// a kerb of white marble round the long pool
function poolKerb(x0, x1, z0, z1) {
  const g = new THREE.Group();
  add(g, box(x1 - x0 + 0.6, 0.14, 0.3), MARBLE, { x: (x0 + x1) / 2, y: 0.07, z: z0 - 0.15 });
  add(g, box(x1 - x0 + 0.6, 0.14, 0.3), MARBLE, { x: (x0 + x1) / 2, y: 0.07, z: z1 + 0.15 });
  for (const x of [x0 - 0.15, x1 + 0.15]) add(g, box(0.3, 0.14, z1 - z0), MARBLE, { x, y: 0.07, z: (z0 + z1) / 2 });
  return g;
}
// a little jet at the end of the pool
function jet() {
  const g = new THREE.Group();
  add(g, cyl(0.35, 0.45, 0.22, 8), MARBLE, { y: 0.11 });
  g.add(glowing(new THREE.ConeGeometry(0.08, 0.9, 5), 0xd8ecf4, { y: 0.65 }));
  return g;
}

// ---------- the west terrace's pieces ----------

function cafeSet(rng) {
  const g = new THREE.Group();
  const top = tableOn(g, { w: 0.7, h: 0.74, round: true, top: 0xe8e0d0, legs: IRON });
  for (const a of [0, Math.PI]) chairAt(g, Math.sin(a) * 0.62, Math.cos(a) * 0.62, a + Math.PI, 0x3a3a3a);
  add(g, cyl(0.035, 0.03, 0.08, 6), WHITE, { x: 0.12, y: (top ?? 0.74) + 0.04 });
  return g;
}
// the patio's low white walls, a tiled bench along the back
function spanishPatio() {
  const g = new THREE.Group();
  const hgt = 1.15;
  for (const z of [-8.5, 8.5]) add(g, box(6.8, hgt, 0.5), WHITE, { x: -0.0, y: hgt / 2, z });
  for (const [z0, z1] of [[-8.8, -1.6], [1.6, 8.8]]) add(g, box(0.5, hgt, z1 - z0), WHITE, { x: 3.4, y: hgt / 2, z: (z0 + z1) / 2 });
  for (const [z, s] of [[-8.5, 1], [8.5, -1]]) {
    add(g, box(6.8, 0.08, 0.56), TERRA, { y: hgt + 0.04, z });
    add(g, box(6.4, 0.26, 0.04), BLUE, { y: hgt * 0.55, z: z + s * 0.27, shadow: false });
  }
  for (const z of [-5.2, 5.2]) add(g, box(0.56, 0.08, 7.0), TERRA, { x: 3.4, y: hgt + 0.04, z: z * 0.97 });
  // the patio's own tiles
  for (let i = 0; i < 8; i++) for (let j = 0; j < 4; j++) if ((i + j) % 2 === 0) add(g, box(0.8, 0.012, 0.8), 0xd8a070, { x: -2.6 + j * 1.6, y: 0.006, z: -6.4 + i * 1.6, shadow: false });
  return g;
}
// the calçada: white stone laid between the houses' front and the terrace edge, waves of black in it
function calcada(x0, x1, z0, z1) {
  const g = new THREE.Group();
  add(g, box(x1 - x0, 0.02, z1 - z0), 0xece8de, { x: (x0 + x1) / 2, y: 0.01, z: (z0 + z1) / 2, shadow: false });
  for (let k = 0; k < 7; k++) {
    const xc = x0 + 0.8 + k * ((x1 - x0 - 1.6) / 6);
    const pts = [];
    for (let i = 0; i <= 24; i++) {
      const z = z0 + 0.3 + (i / 24) * (z1 - z0 - 0.6);
      pts.push([xc + Math.sin((z - z0) * 0.9) * 0.55, z]);
    }
    g.add(ribbon(pts, 0.42, 0.025, 0x2a2a2e));
  }
  return g;
}
// a hammock slung between two posts (or two palms), its cloth sagging
function hammock(span, color) {
  const g = new THREE.Group();
  for (const s of [-1, 1]) add(g, cyl(0.09, 0.12, 2.0, 6), K.woodDark, { x: (s * span) / 2, y: 1.0 });
  const n = 6;
  for (let i = 0; i < n; i++) {
    const t0 = i / n;
    const t1 = (i + 1) / n;
    const ya = 1.5 - Math.sin(t0 * Math.PI) * 0.7;
    const yb = 1.5 - Math.sin(t1 * Math.PI) * 0.7;
    const xa = -span / 2 + 0.2 + t0 * (span - 0.4);
    const xb = -span / 2 + 0.2 + t1 * (span - 0.4);
    const m = mesh(box(Math.hypot(xb - xa, yb - ya) + 0.02, 0.04, 0.9), i % 2 ? color : 0xf2c230);
    m.position.set((xa + xb) / 2, (ya + yb) / 2, 0);
    m.rotation.z = Math.atan2(yb - ya, xb - xa);
    g.add(m);
  }
  return g;
}

// ---------- the north terrace's pieces ----------

// a round bench about a tree's trunk
function roundBench(r, h) {
  const g = new THREE.Group();
  const n = 10;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    add(g, box(((r * Math.PI * 2) / n) * 1.05, 0.07, 0.42), K.wood, { x: Math.sin(a) * r, y: h, z: Math.cos(a) * r, ry: a });
    if (i % 2 === 0) add(g, box(0.08, h, 0.08), K.woodDark, { x: Math.sin(a) * r, y: h / 2, z: Math.cos(a) * r });
  }
  return g;
}
// the courtyard's west wall: white plaster under green tiles, the round moon gate in its middle
function moonGateWall(len, R) {
  const g = new THREE.Group();
  const hgt = 2.9;
  const t = 0.36;
  const cy = R + 0.12;
  const side = (len - 2 * R) / 2;
  for (const s of [-1, 1]) add(g, box(side, hgt, t), PLASTER, { x: s * (R + side / 2), y: hgt / 2 });
  const n = 8;
  for (let i = 0; i < n; i++) {
    const y0 = cy - R + (i / n) * 2 * R;
    const y1 = cy - R + ((i + 1) / n) * 2 * R;
    const dy = (y0 + y1) / 2 - cy;
    const c = Math.sqrt(Math.max(0, R * R - dy * dy));
    for (const s of [-1, 1]) add(g, box(R - c + 0.02, y1 - y0, t), PLASTER, { x: s * (c + (R - c) / 2), y: (y0 + y1) / 2 });
  }
  add(g, box(2 * R, hgt - (cy + R), t), PLASTER, { y: cy + R + (hgt - cy - R) / 2 });
  add(g, box(2 * R, 0.12, t), PLASTER, { y: 0.06 });
  add(g, new THREE.TorusGeometry(R, 0.1, 4, 20), 0x8a8a80, { y: cy });
  // the green tiled coping
  g.add(mesh(hull([[-len / 2 - 0.2, hgt, -0.45], [len / 2 + 0.2, hgt, -0.45], [-len / 2 - 0.2, hgt, 0.45], [len / 2 + 0.2, hgt, 0.45], [-len / 2 - 0.2, hgt + 0.45, 0], [len / 2 + 0.2, hgt + 0.45, 0]]), JADE));
  return g;
}
// the zigzag bridge's planks and red rails (its walk is the three decks)
function zigzag() {
  const g = new THREE.Group();
  const decks = [[16.5, 18.5, -42, -39.4], [16.5, 21.5, -39.4, -37.6], [19.5, 21.5, -37.6, -34]];
  for (const [x0, x1, z0, z1] of decks) add(g, box(x1 - x0, 0.14, z1 - z0), 0x8a6238, { x: (x0 + x1) / 2, y: -0.07, z: (z0 + z1) / 2 });
  // rails along the open sides
  const rail = (a, b) => {
    rod(g, [a[0], 0.55, a[1]], [b[0], 0.55, b[1]], 0.035, RED, 4);
    for (const p of [a, b]) add(g, box(0.1, 0.6, 0.1), RED, { x: p[0], y: 0.3, z: p[1] });
  };
  rail([16.55, -41], [16.55, -37.65]);
  rail([16.55, -37.65], [19.55, -37.65]);
  rail([19.55, -37.65], [19.55, -35]);
  rail([18.45, -41], [18.45, -39.35]);
  rail([18.45, -39.35], [21.45, -39.35]);
  rail([21.45, -39.35], [21.45, -35]);
  // lotus pads on the water
  for (const [x, z] of [[15.2, -36], [22.8, -40.2], [15.4, -40], [23, -36.4], [18, -35.6]]) {
    add(g, cyl(0.38, 0.38, 0.02, 7), 0x4f8a3c, { x, y: -0.2, z, shadow: false });
    add(g, ball(0.1), 0xf0a0b8, { x: x + 0.1, y: -0.12, z, shadow: false });
  }
  return g;
}
// a red post with a lantern hung from its arm
function lanternPost() {
  const g = new THREE.Group();
  add(g, box(0.22, 2.4, 0.22), RED, { y: 1.2 });
  add(g, box(0.9, 0.1, 0.1), RED, { x: 0.35, y: 2.35 });
  g.add(glowing(new THREE.SphereGeometry(0.26, 7, 5), 0xd83a2a, { x: 0.65, y: 1.95 }));
  add(g, cyl(0.1, 0.1, 0.07, 6), GOLD, { x: 0.65, y: 2.22 });
  return g;
}
// a guardian lion: plinth, seated body, maned head, a paw on a ball or a cub
function stoneLion(flip) {
  const g = new THREE.Group();
  const s = 0x9a968c;
  add(g, box(1.0, 0.5, 1.0), STONE_DARK, { y: 0.25 });
  g.add(mesh(hull([[-0.32, 0.5, -0.35], [0.32, 0.5, -0.35], [-0.32, 0.5, 0.25], [0.32, 0.5, 0.25], [-0.25, 1.15, -0.25], [0.25, 1.15, -0.25], [-0.22, 1.0, 0.1], [0.22, 1.0, 0.1]]), s));
  add(g, fruitGeo(0.36), tone(s, 0.9), { y: 1.35, z: 0.05 });
  add(g, box(0.3, 0.24, 0.2), s, { y: 1.3, z: 0.34 });
  add(g, ball(flip > 0 ? 0.16 : 0.13), tone(s, 1.1), { x: flip * 0.26, y: 0.66, z: 0.3 });
  return g;
}

// ---------- the east terrace's pieces ----------

// a yard of brown clay jars on a low stone ledge
function jarYard(rng) {
  const g = new THREE.Group();
  add(g, box(2.4, 0.16, 2.0), 0x8f887c, { x: 1.0, y: 0.08, z: 1.0 });
  for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) {
    const s = 0.75 + rng() * 0.45;
    const x = 0.2 + i * 0.8;
    const z = 0.45 + j * 1.05;
    add(g, cyl(0.24 * s, 0.17 * s, 0.5 * s, 7), 0x5a3420, { x, y: 0.16 + 0.25 * s, z });
    add(g, cyl(0.15 * s, 0.24 * s, 0.18 * s, 7), 0x4a2a18, { x, y: 0.16 + 0.59 * s, z });
  }
  return g;
}
// a pine twisted by the wind: a leaning trunk, flat clouds of needles
function twistedPine() {
  const g = new THREE.Group();
  const pts = [[0, 0, 0], [0.4, 1.4, 0.2], [-0.2, 2.6, 0.5], [0.6, 3.4, 0.1], [1.4, 3.9, -0.4]];
  for (let i = 0; i < pts.length - 1; i++) rod(g, pts[i], pts[i + 1], 0.24 - i * 0.04, 0x5a3e2a, 5, 0.2 - i * 0.04);
  rod(g, [-0.2, 2.6, 0.5], [-1.4, 3.1, 0.9], 0.1, 0x5a3e2a, 4, 0.06);
  for (const [x, y, z, r] of [[1.5, 4.1, -0.4, 1.1], [-1.5, 3.3, 0.9, 0.85], [0.4, 3.7, 0.4, 0.8], [0.6, 2.9, -0.4, 0.6]]) {
    const m = mesh(new THREE.SphereGeometry(r, 7, 4), 0x2f5a30, { x, y, z });
    m.scale.y = 0.38;
    g.add(m);
  }
  return g;
}
// the torii: two red pillars, the upswept black top beam, the tie beam beneath (its front toward +z)
function torii() {
  const g = new THREE.Group();
  for (const s of [-1, 1]) {
    add(g, cyl(0.2, 0.24, 4.2, 8), 0xd0402a, { x: s * 1.85, y: 2.1 });
    add(g, cyl(0.3, 0.3, 0.3, 8), 0x2a2a2a, { x: s * 1.85, y: 0.15 });
  }
  add(g, box(4.6, 0.26, 0.3), 0xd0402a, { y: 3.4 });
  g.add(mesh(hull([[-2.9, 4.2, -0.25], [2.9, 4.2, -0.25], [-2.9, 4.2, 0.25], [2.9, 4.2, 0.25], [-3.2, 4.65, -0.25], [3.2, 4.65, -0.25], [-3.2, 4.65, 0.25], [3.2, 4.65, 0.25], [0, 4.5, 0]]), 0x2a2a2a));
  add(g, box(5.6, 0.22, 0.34), 0xd0402a, { y: 4.08 });
  add(g, box(0.3, 0.6, 0.12), 0xd0402a, { y: 3.75 });
  return g;
}
// a stone lantern: foot, post, the lamp box (lit), a wide cap
function stoneLantern() {
  const g = new THREE.Group();
  const s = 0xa8a49a;
  add(g, cyl(0.42, 0.48, 0.2, 6), s, { y: 0.1 });
  add(g, cyl(0.13, 0.15, 0.9, 6), s, { y: 0.65 });
  add(g, cyl(0.34, 0.3, 0.14, 6), s, { y: 1.15 });
  g.add(glowing(box(0.32, 0.34, 0.32), 0xffd48a, { y: 1.4 }));
  add(g, new THREE.ConeGeometry(0.6, 0.38, 6), s, { y: 1.76 });
  add(g, ball(0.09), s, { y: 2.0 });
  return g;
}
// the raked garden: a timber kerb, three rocks on moss, raked rings round them and straight lines between
function zenGarden(rng) {
  const g = new THREE.Group();
  const x0 = 70.5;
  const x1 = 82.5;
  const z0 = -13;
  const z1 = 2.5;
  for (const [a, b] of [[[x0, z0], [x1, z0]], [[x0, z1], [x1, z1]]]) add(g, box(b[0] - a[0], 0.12, 0.16), 0x5a4030, { x: (a[0] + b[0]) / 2, y: 0.06, z: a[1] });
  for (const x of [x0, x1]) add(g, box(0.16, 0.12, z1 - z0), 0x5a4030, { x, y: 0.06, z: (z0 + z1) / 2 });
  const rocks = [[74.5, -9.5, 0.8], [79.5, -6, 1.1], [76.5, -0.6, 0.6]];
  for (const [x, z, r] of rocks) {
    add(g, cyl(r * 1.7, r * 1.8, 0.06, 9), 0x5a7a3a, { x, y: 0.03, z, shadow: false });
    const m = mesh(new THREE.DodecahedronGeometry(r, 0), 0x7a766c, { x, y: r * 0.45, z, ry: rng() * 3 });
    m.scale.set(1, 0.9 + rng() * 0.5, 0.8);
    g.add(m);
    for (const k of [2.3, 2.9, 3.5]) {
      const pts = [];
      for (let i = 0; i <= 18; i++) {
        const a = (i / 18) * Math.PI * 2;
        pts.push([x + Math.sin(a) * r * k * 0.62, z + Math.cos(a) * r * k * 0.62]);
      }
      g.add(ribbon(pts, 0.06, 0.02, 0xbab4a6));
    }
  }
  for (let k = 0; k < 9; k++) {
    const z = z0 + 0.8 + k * 1.6;
    g.add(ribbon([[x0 + 0.4, z], [x0 + 2.2, z]], 0.06, 0.02, 0xbab4a6));
    g.add(ribbon([[x1 - 1.4, z + 0.4], [x1 - 0.3, z + 0.4]], 0.06, 0.02, 0xbab4a6));
  }
  return { g, rocks: rocks.map(([x, z, r]) => [x, z, r * 0.9]) };
}
// the five-storey pagoda: each storey smaller than the one below, deep eaves, the bronze spire
function pagoda() {
  const g = new THREE.Group();
  add(g, box(3.8, 0.4, 3.8), 0xa8a49a, { y: 0.2 });
  let y = 0.4;
  for (let k = 0; k < 5; k++) {
    const w = 3.0 - k * 0.38;
    const hgt = k === 0 ? 1.6 : 1.1;
    add(g, box(w, hgt, w), k % 2 ? 0xe8e0cc : 0x8a3a24, { y: y + hgt / 2 });
    const e = w / 2 + 0.95;
    const top = y + hgt;
    g.add(mesh(hull([[-e, top, -e], [e, top, -e], [-e, top, e], [e, top, e], [-w * 0.32, top + 0.62, -w * 0.32], [w * 0.32, top + 0.62, -w * 0.32], [-w * 0.32, top + 0.62, w * 0.32], [w * 0.32, top + 0.62, w * 0.32]]), 0x4a4e54));
    for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) g.add(mesh(hull([[sx * e, top, sz * e], [sx * (e - 0.9), top, sz * e], [sx * e, top, sz * (e - 0.9)], [sx * (e + 0.25), top + 0.42, sz * (e + 0.25)]]), 0x3a3e44));
    y = top + 0.5;
  }
  add(g, cyl(0.08, 0.12, 2.6, 6), 0xa07a3a, { y: y + 1.3 });
  for (let k = 0; k < 6; k++) add(g, cyl(0.24, 0.24, 0.05, 8), 0xa07a3a, { y: y + 0.4 + k * 0.3 });
  return g;
}
// the stepwell's stone: tiers of steps down the three dry sides of the pool, posts and garlands over it
function stepwellDress(x0, x1, z0, z1) {
  const g = new THREE.Group();
  const S = 0xc8885a;
  for (let k = 0; k < 4; k++) {
    const i = 0.4 + k * 0.45;
    const yk = -0.3 - k * 0.24;
    add(g, box(x1 - x0 - 2 * i + 0.4, 0.24, 0.45), S, { x: (x0 + x1) / 2, y: yk, z: z0 + i });
    add(g, box(x1 - x0 - 2 * i + 0.4, 0.24, 0.45), S, { x: (x0 + x1) / 2, y: yk, z: z1 - i });
    add(g, box(0.45, 0.24, z1 - z0 - 2 * i), S, { x: x1 - i, y: yk, z: (z0 + z1) / 2 });
  }
  add(g, box(x1 - x0 + 0.5, 0.12, 0.25), MARBLE, { x: (x0 + x1) / 2, y: 0.06, z: z0 - 0.12 });
  add(g, box(x1 - x0 + 0.5, 0.12, 0.25), MARBLE, { x: (x0 + x1) / 2, y: 0.06, z: z1 + 0.12 });
  add(g, box(0.25, 0.12, z1 - z0), MARBLE, { x: x1 + 0.12, y: 0.06, z: (z0 + z1) / 2 });
  // garland posts at the corners, marigolds strung between them along the long sides
  for (const [x, z] of [[x0 - 0.4, z0 - 0.4], [x1 + 0.4, z0 - 0.4], [x0 - 0.4, z1 + 0.4], [x1 + 0.4, z1 + 0.4]]) {
    add(g, cyl(0.1, 0.13, 3.0, 6), MARBLE, { x, y: 1.5 });
    add(g, ball(0.14), GOLD, { x, y: 3.08 });
  }
  for (const x of [x0 - 0.4, x1 + 0.4]) {
    for (let i = 1; i < 11; i++) {
      const t = i / 11;
      add(g, fruitGeo(0.09), i % 2 ? MARIGOLD : YELLOW, { x, y: 2.8 - Math.sin(t * Math.PI) * 0.9, z: z0 - 0.4 + t * (z1 - z0 + 0.8), shadow: false });
    }
  }
  return g;
}
// a low stool for the garland maker
function stoolOf(h) {
  const g = new THREE.Group();
  add(g, cyl(0.24, 0.22, 0.06, 8), K.wood, { y: h - 0.03 });
  add(g, cyl(0.16, 0.2, h - 0.06, 6), K.woodDark, { y: (h - 0.06) / 2 });
  return g;
}

// ---------- the dock's piece ----------

// the bell tower: an ochre brick shaft, its belfry open on four sides, a pyramid roof; the bell swings (live)
function campanile(P, x, z) {
  const y0 = P.groundAt(x, z);
  const g = new THREE.Group();
  const w = 3.0;
  const shaft = 12.5;
  add(g, box(w + 0.5, 0.8, w + 0.5), STONE, { y: 0.4 });
  add(g, box(w, shaft, w), 0xc8884c, { y: shaft / 2 });
  for (const yb of [4.2, 8.4, shaft]) add(g, box(w + 0.24, 0.24, w + 0.24), 0xe8d8b8, { y: yb });
  // slit windows up the shaft
  for (const yb of [3.0, 6.4, 9.8]) for (const [dx, dz, ry] of [[0, w / 2 + 0.01, 0], [w / 2 + 0.01, 0, HALF], [0, -w / 2 - 0.01, 0], [-w / 2 - 0.01, 0, HALF]]) add(g, box(0.28, 1.0, 0.02), 0x2a2420, { x: dx, y: yb, z: dz, ry, shadow: false });
  // the belfry: four corner piers and a lintel band
  const bh = 2.8;
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) add(g, box(0.7, bh, 0.7), 0xc8884c, { x: sx * (w / 2 - 0.35), y: shaft + bh / 2, z: sz * (w / 2 - 0.35) });
  add(g, box(w + 0.3, 0.5, w + 0.3), 0xe8d8b8, { y: shaft + bh + 0.25 });
  add(g, new THREE.ConeGeometry(w * 0.78, 2.6, 4), 0xa8502e, { y: shaft + bh + 0.5 + 1.3, ry: Math.PI / 4 });
  add(g, cyl(0.04, 0.04, 1.0, 4), IRON, { y: shaft + bh + 3.6 });
  add(g, box(0.5, 0.04, 0.04), IRON, { y: shaft + bh + 3.8 });
  g.position.set(x, y0, z);
  P.g.add(g);
  P.block([x - w / 2 - 0.25, x + w / 2 + 0.25, z - w / 2 - 0.25, z + w / 2 + 0.25], { y1: y0 + shaft + 4, sight: true });
  // the bell, hung from its beam in the belfry
  const root = new THREE.Group();
  add(root, box(w - 0.6, 0.18, 0.2), 0x4a3020, {});
  const swing = new THREE.Group();
  root.add(swing);
  add(swing, new THREE.CylinderGeometry(0.32, 0.62, 0.95, 10, 1, true), 0xb08a3a, { y: -0.6 });
  add(swing, cyl(0.32, 0.32, 0.12, 10), 0xb08a3a, { y: -0.12 });
  add(swing, ball(0.12), 0x6a5a3a, { y: -1.05 });
  root.position.set(x, y0 + shaft + bh - 0.2, z);
  P.live(root);
  return { swing };
}
