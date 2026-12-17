// The Map of the Kingdom (M). Two sheets side by side:
//  - the realm, drawn once as a cartographer would — coast, fells, woods, the
//    mere, rivers, roads, towns — with the home village ringed in wax;
//  - a plan of the village itself, drawn from the game's own layout every time
//    the map is opened, so it can never disagree with the ground: the path,
//    the lanes, every building and every neighbour's house, the real trees,
//    the miller's strip as it stands today,
//    the bounds of the walkable world, the five masters' places in the wood
//    about it, and the player as a red arrow;
//    or, by its fifth button, the plan of the CITY of Martia within its walls
//    (2026-12-15, the MAP builder of the Martia build): src/ui/mapCity.js, drawn
//    from the city's own plan (src/scene/martia/plan.js), every named place to
//    hover or tap, its note read from the districts' own data — a module fetched
//    the first time the city's view is shown, so none of it loads with the game.
//    Opened within the walls (or on the short way out of the North Gate), the Map
//    opens on the city; out at the Foregate or on the road, on the East Road.
// The realm is a picture only — the walkable world is the village and the masters' places in the wood about it,
// the road and the city.
// Names live in CONFIG.realm and the city plan's SITES (three of them copied below: CITY_PLACES); everything else
// here is fixed art.
// Proofs: scripts/bench/map-martia.node.mjs (node) and the smoke scenario map-city (scripts/smoke-martia/map.mjs).
import { CONFIG } from '../state/config.js';
import { hourWords } from '../state/dates.js';
import { LAYOUT, NORTH, pathX, fieldToWorld, FIELD } from '../scene/layout.js';
import { makeRng } from '../scene/meshUtils.js';
import { HOUSES } from '../scene/houses/index.js';
import { ROAD, MARTIA, legacyWalkGap, cityClears, cityGap, northGap, toWorld, masterGap, regionAt } from '../scene/realm.js';
import { CITY } from '../scene/martiaLand.js'; // (the walls' rect: the land's own; plan.js re-exports it)
import { peaksSvg, peakNote, peakFull } from './peaksmap.js';
import { CAMPUSES } from '../school/catalogue.js';

export const INK = '#2b2014';
const FADED = '#5a4a33';
const WAX = '#8a2418';
const PAPER = '#ead9b0';
export const WOOD = '#6f7a3e';
const WATER = '#3f6470';

export const f1 = (n) => Math.round(n * 10) / 10; // keep the markup short
export const the = (name) => name.replace(/^The /, 'the '); // a place's name (plan.SITES) inside a sentence
// The three places the realm's note names, by the names the city's plan gives them (plan.js SITES.strip / .smithy /
// .racecourse `.name`), COPIED: plan.js is the lazy city's, not the first load's (RULINGS R43, group LOAD).
// scripts/bench/map-martia.node.mjs holds the note to the plan's own names, so a renamed site fails it.
const CITY_PLACES = ['The Strip', 'The Smithy', 'The Racecourse'];

// ---------- drawing helpers ---------- (exported: the city's plan, src/ui/mapCity.js, draws with them too)

// Catmull-Rom through the points, as cubic Béziers: a hand's smooth line
export function smooth(pts, closed = false) {
  const n = pts.length;
  const p = (i) => (closed ? pts[(i + n) % n] : pts[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${f1(pts[0][0])},${f1(pts[0][1])}`;
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const [p0, p1, p2, p3] = [p(i - 1), p(i), p(i + 1), p(i + 2)];
    d += `C${f1(p1[0] + (p2[0] - p0[0]) / 6)},${f1(p1[1] + (p2[1] - p0[1]) / 6)} ${f1(p2[0] - (p3[0] - p1[0]) / 6)},${f1(p2[1] - (p3[1] - p1[1]) / 6)} ${f1(p2[0])},${f1(p2[1])}`;
  }
  return closed ? d + 'Z' : d;
}

// midpoint displacement: a ruler line made to wander like a real shore
function wander(pts, rng, amp = 1, depth = 2) {
  let out = pts;
  for (let k = 0; k < depth; k++) {
    const next = [];
    for (let i = 0; i < out.length - 1; i++) {
      const [a, b] = [out[i], out[i + 1]];
      const dx = b[0] - a[0];
      const dy = b[1] - a[1];
      const off = (rng() - 0.5) * 0.45 * amp;
      next.push(a, [(a[0] + b[0]) / 2 - dy * off, (a[1] + b[1]) / 2 + dx * off]);
    }
    next.push(out[out.length - 1]);
    out = next;
  }
  return out;
}

// a closed, lumpy ellipse
function blobPts(cx, cy, rx, ry, rng, n = 14, jag = 0.18) {
  const pts = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const k = 1 - jag + rng() * jag * 2;
    pts.push([cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k]);
  }
  return pts;
}

const inEllipse = (x, y, cx, cy, rx, ry) => ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 < 1;

export function tree(x, y, s, pointed) {
  if (pointed) {
    return `<path d="M${f1(x)},${f1(y)}v${f1(-s * 0.5)}M${f1(x - s * 0.9)},${f1(y - s * 0.5)}L${f1(x)},${f1(y - s * 2.6)}L${f1(x + s * 0.9)},${f1(y - s * 0.5)}Z" class="m-tree"/>`;
  }
  return `<path d="M${f1(x)},${f1(y)}v${f1(-s * 0.9)}"class="m-trunk"/><circle cx="${f1(x)}" cy="${f1(y - s * 1.75)}" r="${f1(s * 1.05)}" class="m-tree"/>`;
}

function mountain(x, y, w, h) {
  const peak = x - w * 0.12;
  let shade = '';
  for (let i = 1; i <= 3; i++) {
    const t = i / 4;
    shade += `M${f1(peak + (x + w - peak) * t * 0.9)},${f1(y - h + h * t * 0.9)}l${f1(-w * 0.12)},${f1(h * (0.5 - t * 0.35))}`;
  }
  return `<path d="M${f1(x - w)},${f1(y)}L${f1(peak)},${f1(y - h)}L${f1(x + w)},${f1(y)}" class="m-peak"/><path d="${shade}" class="m-hatch"/>`;
}

const hill = (x, y, w) =>
  `<path d="M${f1(x - w)},${f1(y)}Q${f1(x)},${f1(y - w * 1.15)} ${f1(x + w)},${f1(y)}" class="m-hill"/>`;

const tuft = (x, y) =>
  `<path d="M${f1(x - 3)},${f1(y)}l1.4,-4.5M${f1(x)},${f1(y)}v-6M${f1(x + 3)},${f1(y)}l-1.4,-4.5" class="m-hatch"/>`;

function house(x, y, s) {
  return `<path d="M${f1(x - s / 2)},${f1(y)}v${f1(-s * 0.6)}l${f1(s / 2)},${f1(-s * 0.5)}l${f1(s / 2)},${f1(s * 0.5)}v${f1(s * 0.6)}Z" class="m-bldg"/>`;
}

function hall(x, y, s) {
  // a long hall under its roof, and beside it a square tower with a flat, notched top: a town's own hall
  return (
    `<path d="M${f1(x - s)},${f1(y)}v${f1(-s * 0.5)}h${f1(s * 1.2)}v${f1(s * 0.5)}Z" class="m-bldg"/>` +
    `<path d="M${f1(x - s)},${f1(y - s * 0.5)}l${f1(s * 0.16)},${f1(-s * 0.32)}h${f1(s * 0.88)}l${f1(s * 0.16)},${f1(s * 0.32)}Z" class="m-bldg"/>` +
    `<path d="M${f1(x + s * 0.2)},${f1(y)}v${f1(-s * 1.3)}h${f1(s * 0.2)}v${f1(s * 0.14)}h${f1(s * 0.2)}v${f1(-s * 0.14)}h${f1(s * 0.2)}v${f1(s * 1.3)}Z" class="m-bldg"/>`
  );
}

const GLYPHS = {
  village: (x, y) => house(x - 4, y, 7) + house(x + 4, y + 1.5, 6),
  town: (x, y) => house(x - 9, y + 1, 7) + hall(x, y, 6) + house(x + 10, y + 1.5, 7),
  // a great hall standing alone in its own country, a pennant on its tower
  hall: (x, y) =>
    hall(x, y, 8) +
    `<path d="M${f1(x + 4)},${f1(y - 9.3)}v-8.1" class="m-line"/><path d="M${f1(x + 4)},${f1(y - 17.4)}l5.5,1.6l-5.5,1.6Z" class="m-bldg"/>`,
  // a walled city with no keep: tall roofs and a square clock tower over its curtain wall, a tower at each end, the gate
  walled: (x, y) => {
    let s = house(x - 9, y - 8, 7) + house(x + 9, y - 8, 7); // (drawn first: the wall stands before their feet)
    s += `<path d="M${x - 3.2},${y - 9}v-16h6.4v16Z" class="m-bldg"/><path d="M${x - 4.2},${y - 25}v-1.6h8.4v1.6Z" class="m-bldg"/>`;
    s += `<circle cx="${x}" cy="${y - 20.2}" r="2.1" class="m-line"/><path d="M${x},${y - 20.2}v-1.5M${x},${y - 20.2}h1.1" class="m-line"/>`; // its clock
    s += `<path d="M${x - 17},${y}v-9h34v9Z" class="m-bldg"/>`;
    for (const tx of [-17, 17]) s += `<path d="M${x + tx - 3.5},${y}v-14h2v2h1.5v-2h2v2h1.5v-2h2v14Z" class="m-bldg"/>`;
    s += `<path d="M${x - 2.4},${y}v-4.2q2.4,-3 4.8,0v4.2Z" class="m-bldg"/>`; // the gate
    return s;
  },
  city: (x, y) => {
    // a walled city: curtain wall, four towers, the keep with the royal pennant
    let s = `<path d="M${x - 20},${y}v-10h40v10Z" class="m-bldg"/>`;
    for (const tx of [-20, -7, 7, 20]) {
      s += `<path d="M${x + tx - 3.5},${y}v-15h2v2h1.5v-2h2v2h1.5v-2h2v15Z" class="m-bldg"/>`;
    }
    s += `<path d="M${x - 6},${y - 10}v-14h3v3h2v-3h2v3h2v-3h3v14Z" class="m-bldg"/>`;
    s += `<path d="M${x},${y - 24}v-10" class="m-line"/><path d="M${x},${y - 34}l9,2.5l-9,2.5Z" fill="${WAX}"/>`;
    return s;
  },
};
GLYPHS.port = GLYPHS.town;
// Highstrand: a hall with a dome and two capped towers on a crag of the fells
GLYPHS.university = (x, y) => {
  let s = `<path d="M${x - 14},${y}v-9h28v9Z" class="m-bldg"/>`;
  s += `<path d="M${x - 5},${y - 9}q5,-9 10,0Z" class="m-bldg"/>`; // the dome
  for (const tx of [-14, 14]) s += `<path d="M${x + tx - 3},${y}v-15h6v15Z" class="m-bldg"/><path d="M${x + tx - 3.6},${y - 15}l3.6,-7l3.6,7Z" class="m-bldg"/>`;
  s += `<path d="M${x},${y - 18}v-6" class="m-line"/><path d="M${x},${y - 24}l7,2l-7,2Z" fill="#2f7f7a"/>`;
  return s;
};

// ---------- the realm ----------

// Places on the realm sheet, in its 1000 × 700 frame. `home` marks the village
// the game is played in. Notes are what hovering a place reads aloud.
function realmPlaces() {
  const R = CONFIG.realm;
  return [
    { id: 'home', name: R.village, kind: 'village', x: 330, y: 442, lx: 0, ly: 22, home: true,
      note: `${R.village} — your village, in a clearing of the Brackenwood: twenty-five thatched houses around a green, a granary, a field of wheat.` },
    { id: 'kingsholt', name: 'Kingsholt', kind: 'city', x: 662, y: 292, lx: 0, ly: 20, big: true,
      note: 'Kingsholt — the royal capital, behind walls and towers. Somewhere inside it, a crown waits for whoever earns it.' },
    { id: 'martia', name: R.city, kind: 'walled', x: 470, y: 402, lx: 0, ly: 19,
      note: `${R.city} — the walled city at the east road’s end, for knights and artificers: ${CITY_PLACES.map(the).join(', ')}.` },
    { id: 'highstrand', name: 'Highstrand', kind: 'university', x: 452, y: 116, lx: 0, ly: 18,
      note: `Highstrand University — sandstone halls on the summit of the Grimfells. The road north from ${R.city} runs up the west shore of the lake and climbs to its gate. A horse is the fastest way.` },
    { id: 'saltmouth', name: 'Saltmouth', kind: 'port', x: 818, y: 455, lx: -6, ly: 19,
      note: 'Saltmouth — a port at the mouth of the Wend: salt fish, wool bales, ships bound for far shores.' },
    { id: 'edricsford', name: 'Edricsford', kind: 'town', x: 582, y: 598, lx: 0, ly: 19,
      note: 'Edricsford — a stone-built town where the south road crosses the Brack. Its great bridge has been a hundred years in the building and still isn’t finished.' },
    { id: 'wendham', name: 'Wendham', kind: 'village', x: 748, y: 398, lx: -2, ly: 18,
      note: 'Wendham — a village on the Wend, where a watermill grinds the valley’s grain.' },
    { id: 'coldbrook', name: 'Coldbrook', kind: 'village', x: 410, y: 545, lx: 0, ly: 18,
      note: 'Coldbrook — a hamlet of shepherds, where the Brack runs cold off the moor.' },
    { id: 'whitwold', name: 'Whitwold Hall', kind: 'hall', x: 228, y: 330, lx: 0, ly: 18,
      note: 'Whitwold Hall — a hall of scribes on the wold (the open hills): they keep sheep for parchment and copy books by hand.' },
    { id: 'fellgate', name: 'Fellgate', kind: 'village', x: 420, y: 172, lx: 0, ly: 18,
      note: 'Fellgate — the last village before the fells, the bare high hills: miners, charcoal-burners, tough people.' },
  ];
}

const REGION_NOTES = {
  fells: 'The Grimfells — bare, high hills where wolves are said to roam in hard winters.',
  mere: '{L} — the great lake at the heart of {K}, fed by the Wend as it comes down from the hills.',
  brackenwood: 'The Brackenwood — oak, pine and birch over a sea of bracken ferns. The village lies in its clearing.',
  moor: 'Blackmoor — heather and bog. Travelers stay on the road.',
  chase: 'The King’s Chase — the royal hunting forest. Its deer are the King’s, and poachers pay dearly.',
  marches: 'The Marches — the kingdom’s ragged western border. Beyond it lie unmapped lands.',
  sea: 'The Whale’s Road — the gray sea, as the old songs call it.',
  wilds: 'The Northern Wilds — no road goes there that anyone wants to take.',
  holm: 'Gull Holm — a rocky island of seabirds and nothing else.',
};

// the east coast, north to south; the sea lies east of it and fills the south-east corner
const COAST = [
  [818, -5], [800, 50], [826, 105], [808, 160], [842, 205], [872, 250], [858, 300], [884, 350],
  [874, 405], [846, 452], [866, 500], [842, 548], [800, 585], [752, 612], [706, 646], [676, 705],
];

function coastX(y) {
  for (let i = 0; i < COAST.length - 1; i++) {
    const [a, b] = [COAST[i], COAST[i + 1]];
    if (y >= a[1] && y <= b[1]) return a[0] + ((b[0] - a[0]) * (y - a[1])) / (b[1] - a[1]);
  }
  return COAST[COAST.length - 1][0];
}

// forests: [cx, cy, rx, ry, region id or null]
const WOODS = [
  [322, 432, 118, 70, 'brackenwood'],
  [742, 228, 62, 44, 'chase'],
  [488, 300, 34, 22, null],
  [622, 478, 40, 26, null],
  [258, 214, 34, 26, null],
  [520, 520, 28, 18, null],
];
const MERE = [540, 215, 58, 27];

// The roads a journey follows (src/ui/journey.js): Brackenley east to Martia,
// and from Martia north up the west shore of the lake and into the Grimfells
// to Highstrand's gate.
export const ROAD_EAST = [[330, 442], [400, 428], [470, 402]];
export const ROAD_NORTH = [[470, 402], [463, 346], [468, 290], [474, 240], [470, 196], [460, 156], [452, 128]];
export const PLACE_AT = { village: [330, 442], martia: [470, 402], campus: [452, 116] };

const ROADS = [
  [[330, 442], [400, 428], [470, 402]],
  [[470, 402], [560, 352], [662, 292]],
  [[662, 292], [712, 352], [748, 398], [818, 455]],
  [[470, 402], [528, 500], [582, 598]],
  [[330, 442], [372, 500], [410, 545], [500, 585], [582, 598]],
  [[582, 598], [700, 555], [818, 455]],
  [[662, 292], [640, 210], [600, 172], [500, 168], [420, 172]],
  [[330, 442], [262, 456], [160, 470], [66, 484]],
  [[262, 456], [240, 400], [228, 330]],
  [[228, 330], [300, 252], [360, 200], [420, 172]],
  ROAD_NORTH,
];

const RIVERS = [
  // the Wend: off the fells, through the lake, past Kingsholt to the sea
  { pts: [[500, 108], [512, 150], [530, 190]], w: 1.6 },
  { pts: [[594, 222], [636, 258], [672, 300], [705, 345], [740, 388], [790, 430], [846, 452]], w: 2.4 },
  // the Brack: out of the Brackenwood, past Coldbrook and Edricsford to the south shore
  { pts: [[300, 400], [352, 470], [400, 532], [470, 575], [560, 612], [640, 632], [700, 650]], w: 1.8 },
];

let realmCache = null;

function drawRealm() {
  const R = CONFIG.realm;
  const rng = makeRng(1250);
  const out = [];

  // the sea: everything east of the coast
  const shore = wander(COAST, rng, 0.55, 3);
  const seaPts = [...shore, [1005, 705], [1005, -5]];
  const shoreD = smooth(shore);
  out.push(`<defs>
    <clipPath id="m-sea-clip"><path d="${smooth(seaPts, true)}"/></clipPath>
    <pattern id="m-unknown" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
      <path d="M0,0v8" stroke="${FADED}" stroke-width="0.7" opacity="0.5"/></pattern>
    <path id="m-fells-arc" d="M300,151 Q480,143 660,149"/>
    <path id="m-sea-arc" d="M770,628 Q870,600 985,604"/>
  </defs>`);
  out.push(`<rect width="1000" height="700" fill="#fff8dc" opacity="0.22"/>`); // the sheet, a shade paler than the panel
  out.push(`<path d="${smooth(seaPts, true)}" fill="${WATER}" opacity="0.13" data-place="sea"/>`);
  // engraved shore lines, fading out to sea
  out.push(`<g clip-path="url(#m-sea-clip)" fill="none" stroke="${WATER}">`);
  [5, 10, 16, 24].forEach((k, i) =>
    out.push(`<path d="${shoreD}" transform="translate(${k * 0.8},${k * 0.6})" stroke-width="0.8" opacity="${0.55 - i * 0.12}"/>`)
  );
  out.push('</g>');
  out.push(`<path d="${shoreD}" fill="none" stroke="${INK}" stroke-width="1.6"/>`);
  // ripples
  let rp = '';
  for (let i = 0; i < 40; i++) {
    const y = 20 + rng() * 670;
    const x = coastX(y) + 34 + rng() * (1000 - coastX(y) - 40);
    if (x > 990 || (x > 880 && y < 170) || (x > 898 && y > 520 && y < 575)) continue; // not over the compass or the holm
    rp += `M${f1(x)},${f1(y)}q3,-3 6,0t6,0`;
  }
  out.push(`<path d="${rp}" fill="none" stroke="${WATER}" stroke-width="0.9" opacity="0.55"/>`);
  // Gull Holm
  const holm = smooth(blobPts(952, 545, 15, 9, rng, 9, 0.3), true);
  out.push(`<path d="${holm}" fill="${PAPER}" stroke="${INK}" stroke-width="1.2" data-place="holm"/>`);

  // the Marches: a ragged frontier to the west, lands uncharted beyond it
  const march = wander([[74, 112], [62, 260], [80, 420], [64, 560], [76, 705]], rng, 0.8, 3);
  out.push(`<path d="${smooth([...march, [-5, 705], [-5, 112]], true)}" fill="url(#m-unknown)" data-place="marches"/>`);
  out.push(`<path d="${smooth(march)}" fill="none" stroke="${FADED}" stroke-width="1.4" stroke-dasharray="7 4 2 4"/>`);

  // the great lake, with its own engraved rings
  const mereD = smooth(blobPts(...MERE, rng, 16, 0.14), true);
  out.push(`<path d="${mereD}" fill="${WATER}" fill-opacity="0.16" stroke="${INK}" stroke-width="1.3" data-place="mere"/>`);
  for (const k of [0.8, 0.6]) {
    out.push(`<path d="${mereD}" fill="none" stroke="${WATER}" stroke-width="0.7" opacity="0.5" transform="translate(${f1(MERE[0] * (1 - k))},${f1(MERE[1] * (1 - k))}) scale(${k})"/>`);
  }

  // rivers
  for (const r of RIVERS) {
    out.push(`<path d="${smooth(wander(r.pts, rng, 0.5, 2))}" fill="none" stroke="${WATER}" stroke-width="${r.w}" stroke-linecap="round"/>`);
  }

  // high ground and low, sorted north to south so nearer glyphs overlap farther ones
  const relief = [];
  for (let i = 0; i < 58; i++) {
    const t = rng();
    const x = 300 + t * 370 + (rng() - 0.5) * 20;
    const y = 112 - Math.sin(t * Math.PI) * 26 + (rng() - 0.5) * 50;
    const w = 9 + rng() * 9;
    relief.push({ y, s: mountain(x, y, w, w * (1.1 + rng() * 0.5)) });
  }
  // the wold round Whitwold Hall, and the low hills that ring the home vale
  for (let i = 0; i < 16; i++) relief.push(((x, y) => ({ y, s: hill(x, y, 8 + rng() * 5) }))(160 + rng() * 150, 270 + rng() * 90));
  for (let i = 0; i < 14; i++) {
    const a = rng() * Math.PI * 2;
    const x = 330 + Math.cos(a) * (138 + rng() * 26);
    const y = 442 + Math.sin(a) * (86 + rng() * 18);
    if (Math.abs(y - 442) < 30 && x > 400) continue; // the road east stays open
    relief.push({ y, s: hill(x, y, 6 + rng() * 4) });
  }
  relief.sort((a, b) => a.y - b.y);
  out.push(`<g>${relief.map((r) => r.s).join('')}</g>`);

  // Blackmoor: tufts of heather
  for (let i = 0; i < 46; i++) {
    const x = 120 + rng() * 210;
    const y = 545 + rng() * 120;
    if (inEllipse(x, y, 225, 605, 115, 62)) out.push(tuft(x, y));
  }

  // the woods: trees on a jittered grid, the home clearing kept open
  const trees = [];
  for (const [cx, cy, rx, ry] of WOODS) {
    for (let gy = cy - ry; gy < cy + ry; gy += 9) {
      for (let gx = cx - rx; gx < cx + rx; gx += 9.5) {
        const x = gx + (rng() - 0.5) * 6;
        const y = gy + (rng() - 0.5) * 6;
        const edge = 0.82 + rng() * 0.3;
        if (!inEllipse(x, y, cx, cy, rx * edge, ry * edge)) continue;
        if (inEllipse(x, y, 330, 452, 52, 31)) continue; // the clearing, room for the name
        trees.push({ x, y, s: 3 + rng() * 1.4, pointed: rng() < 0.38 });
      }
    }
  }
  trees.sort((a, b) => a.y - b.y);
  out.push(`<g>${trees.map((t) => tree(t.x, t.y, t.s, t.pointed)).join('')}</g>`);

  // roads, over a pale verge so they read through the woods
  const roadD = ROADS.map((r) => smooth(wander(r, rng, 0.35, 2))).join('');
  out.push(`<path d="${roadD}" fill="none" stroke="${PAPER}" stroke-width="4.5" opacity="0.85"/>`);
  out.push(`<path d="${roadD}" fill="none" stroke="#7a4f2a" stroke-width="1.5" stroke-dasharray="5 3.5"/>`);

  // settlements
  for (const p of realmPlaces()) {
    let g = `<g class="m-place" data-place="${p.id}">`;
    g += `<circle cx="${p.x}" cy="${p.y - 6}" r="22" fill="transparent"/>`; // a generous hover target
    if (p.home) {
      g += `<circle cx="${p.x}" cy="${p.y - 4}" r="17" fill="none" stroke="${WAX}" stroke-width="2.2" class="m-home-ring"/>`;
      g += `<circle cx="${p.x}" cy="${p.y - 4}" r="21.5" fill="none" stroke="${WAX}" stroke-width="0.8"/>`;
    }
    g += GLYPHS[p.kind](p.x, p.y);
    g += `<text x="${p.x + p.lx}" y="${p.y + p.ly}" class="m-name${p.big ? ' m-big' : ''}${p.home ? ' m-home' : ''}">${p.name}</text>`;
    out.push(g + '</g>');
  }

  // region names
  const region = (id, x, y, text, cls = 'm-region', extra = '') =>
    `<text x="${x}" y="${y}" class="${cls}" data-place="${id}" ${extra}>${text}</text>`;
  out.push(`<text class="m-region m-fells" data-place="fells"><textPath href="#m-fells-arc" startOffset="50%">The Grimfells</textPath></text>`);
  out.push(region('mere', 540, 219, CONFIG.realm.lake, 'm-region m-water'));
  out.push(region('brackenwood', 292, 520, 'the Brackenwood'));
  out.push(region('moor', 226, 610, 'Blackmoor'));
  out.push(region('chase', 744, 176, 'the King’s Chase'));
  out.push(region('marches', 38, 420, 'The Marches', 'm-region', 'transform="rotate(-90 38 420)"'));
  out.push(region('wilds', 480, 34, 'The Northern Wilds', 'm-region m-faint'));
  out.push(`<text class="m-region m-water m-sea" data-place="sea"><textPath href="#m-sea-arc" startOffset="50%">The Whale’s Road</textPath></text>`);
  out.push(region('holm', 952, 572, 'Gull Holm', 'm-name m-small'));

  // a ship standing out from Saltmouth (two red bands across her sail), and something that is not a ship
  out.push(`<g transform="translate(932 338)" class="m-sketch">
    <path d="M-15,0Q0,9 15,0L11,-4H-11Z" class="m-bldg"/><path d="M0,-4V-30" class="m-line"/>
    <path d="M-9,-27H9L8,-9H-8Z" class="m-bldg"/><path d="M-7.9,-21.5h15.8M-7.6,-14.5h15.2" stroke="${WAX}" stroke-width="1.6"/></g>`);
  out.push(`<g transform="translate(880 668)" class="m-sketch">
    <path d="M-34,0q6,-12 12,0M-14,0q6,-14 12,0M6,0q6,-12 12,0" class="m-line" fill="none"/>
    <path d="M18,0q8,-16 18,-12q4,2 -2,5q-6,1 -8,7" class="m-line" fill="none"/>
    <path d="M-40,2q-6,-8 -12,-2" class="m-line" fill="none"/></g>`);

  // compass rose
  out.push(compassRose(934, 104, 44));

  // cartouche
  out.push(`<g class="m-cartouche">
    <rect x="18" y="16" width="262" height="86" rx="3" fill="${PAPER}" stroke="${INK}" stroke-width="1.6"/>
    <rect x="23" y="21" width="252" height="76" rx="2" fill="none" stroke="${INK}" stroke-width="0.7"/>
    <text x="149" y="46" class="m-cart-small">The Kingdom of</text>
    <text x="149" y="83" class="m-cart-big">${R.kingdom}</text></g>`);

  // a scale of leagues
  let bar = `<g transform="translate(424 662)"><rect x="-8" y="-16" width="138" height="34" fill="${PAPER}" opacity="0.8"/>`;
  for (let i = 0; i < 5; i++) bar += `<rect x="${i * 24}" y="0" width="24" height="5" fill="${i % 2 ? PAPER : INK}" stroke="${INK}" stroke-width="0.8"/>`;
  bar += `<text x="60" y="-4" class="m-name m-small">a scale of leagues</text><text x="0" y="16" class="m-name m-small">0</text><text x="120" y="16" class="m-name m-small">10</text></g>`;
  out.push(bar);

  // the sheet's border
  out.push(`<rect x="3" y="3" width="994" height="694" fill="none" stroke="${INK}" stroke-width="2"/>
    <rect x="8" y="8" width="984" height="684" fill="none" stroke="${INK}" stroke-width="0.7"/>`);

  return `<svg viewBox="0 0 1000 700" class="m-realm" role="img" aria-label="Map of the Kingdom of ${R.kingdom}">${out.join('')}</svg>`;
}

function compassRose(cx, cy, r) {
  let s = `<g transform="translate(${cx} ${cy})" class="m-compass">`;
  s += `<circle r="${r * 0.72}" fill="none" stroke="${INK}" stroke-width="0.8"/><circle r="${r * 0.62}" fill="none" stroke="${INK}" stroke-width="0.5"/>`;
  for (let i = 0; i < 8; i++) {
    const long = i % 2 === 0;
    const len = long ? r : r * 0.55;
    const w = long ? r * 0.16 : r * 0.12;
    const a = (i * Math.PI) / 4;
    const tip = [Math.sin(a) * len, -Math.cos(a) * len];
    const L = [Math.sin(a - Math.PI / 2) * w, -Math.cos(a - Math.PI / 2) * w];
    const Rr = [-L[0], -L[1]];
    s += `<path d="M0,0L${f1(L[0])},${f1(L[1])}L${f1(tip[0])},${f1(tip[1])}Z" fill="${INK}"/>`;
    s += `<path d="M0,0L${f1(Rr[0])},${f1(Rr[1])}L${f1(tip[0])},${f1(tip[1])}Z" fill="${PAPER}" stroke="${INK}" stroke-width="0.7"/>`;
  }
  s += `<text y="${-r - 6}" class="m-compass-n">N</text></g>`;
  return s;
}

// ---------- the village plan ----------

// The plan is drawn north-up: the world is turned by NORTH (layout.js), which
// puts the miller's strip at a bearing of ~25°, north-east as the rules say.
const SIN_N = Math.sin(NORTH);
const COS_N = Math.cos(NORTH);

export const PLAN = 400; // the plan's frame, in its own units
const VIEWS = {
  green: { cx: 1, cz: 3, r: 16, title: 'The Green' }, // the village's heart
  village: { cx: 0, cz: 3, r: 50, title: 'The Village' }, // every roof, the lanes and the strip
  bounds: { cx: 0, cz: 0, r: 150, title: 'The Bounds' }, // the whole clearing, and the wood about it with the five masters' places
  road: { cx: 70, cz: 152, r: 182, title: 'The East Road' }, // out along the road to Martia (the one world since 2026-12-03)
  city: { title: CONFIG.realm.city }, // the city within its walls: its own plan, drawCity (below), not drawPlan
};
const WORLD_RADIUS = 78; // the village's clearing (realm.js VILLAGE_R): beyond it only the east road goes on

const MS = CONFIG.masters;
const honored = (m) => `${m.honor} ${m.name}`; // "Sir Warin"

let planView = null; // chosen per session; first open picks by where the player stands
let planViewChosen = false; // ...until he picks one himself, it follows him out along the road

function siteNotes() {
  // each neighbour's house reads its own line (src/scene/houses/<id>.js)
  const houses = Object.fromEntries(LAYOUT.houses.map((h) => [`house-${h.id}`, HOUSES[h.id].note]));
  return {
    ...houses,
    hovel: 'Your hovel — cot, hearth, chest and weapon rack. The smallest roof in the village, and your own.',
    campfire: 'The campfire — it burns as long as your streak does.',
    tome: 'The Tome — your deeds, your virtues and the pattern of your days.',
    exchequer: 'The Exchequer — where the clerk keeps the Treasury: your real-life money and savings.',
    granary: 'The granary — the miller’s store, and the rats that plague it.',
    shed: `The miller’s shed — he sleeps there from ${hourWords(CONFIG.miller.abed)} to ${hourWords(CONFIG.miller.up)}, with the door shut.`,
    dummy: 'The training dummy — straw to practice a swing on. It pays nothing.',
    // the five masters' places in the wood (Master Gervase's only ever a clearing: what is there is his secret)
    yard: `The training yard — ${honored(MS.warin)}’s, in the wood south of the village. He takes squires.`,
    'stone-house': `${honored(MS.idonea)}’s stone house — two stories of dark stone in the wood west of the village.`,
    hall: `${honored(MS.basilia)}’s hall and its walled court, in the wood south-west of the village.`,
    glade: 'A clearing in the wood south-east of the village. A gruff old man works there.',
    grove: `${honored(MS.oswin)}’s grove — his hut, a spring and a fire in the wood north-west of the village, where he takes squires.`,
    field: `The wheat field — ${CONFIG.folk.farmer.name} the farmer’s: ${CONFIG.farm.rows} ridges, one job a day. He teaches his hand, and pays in coin.`,
    bounds: `The edge of the clearing, and the thick of the wood beyond. The east road goes on through it to ${CONFIG.realm.city}; walk off the north edge for the long road to Highstrand.`,
    you: 'You — and the way you are facing.',
    road: `The east road — out of the clearing, through the Brackenwood and over open country to ${CONFIG.realm.city}. Walk it, or ride it.`,
    martia: `${CONFIG.realm.city} — the city at the road’s end. The horse dealer’s yard is in its Foregate, outside the south gate; the road north to Highstrand leaves by its North Gate.`,
    foregate: `The Foregate — outside the South Gate: the horse dealer’s yard, and the east road home to ${CONFIG.realm.village}.`,
    roadWest: 'The road west, over Blackmoor toward the Marches.',
  };
}

// the colours a ridge wears on the plan, by its look in the field
const RIDGE = {
  stubble: '#b59a5c', furrow: '#6b4a2a', sown: '#5a3e22', weedy: '#7d8a3c',
  tended: '#6f8f3a', ripe: '#d1a63a', stook: '#c99a3a',
};

function drawPlan(view, info) {
  const V = VIEWS[view];
  const k = PLAN / 2 / V.r;
  // world (x, z) → plan, north up
  const P = (x, z) => {
    const dx = x - V.cx;
    const dz = z - V.cz;
    return [PLAN / 2 + k * (-SIN_N * dx + COS_N * dz), PLAN / 2 + k * (-COS_N * dx - SIN_N * dz)];
  };
  const pt = (x, z) => P(x, z).map(f1).join(',');
  const poly = (corners) => `M${corners.map(([x, z]) => pt(x, z)).join('L')}Z`;
  // a rectangle turned like a three.js group (rotation.y = rotY)
  const rect = (x, z, hx, hz, rotY = 0) => {
    const c = Math.cos(rotY);
    const s = Math.sin(rotY);
    return poly([[-hx, -hz], [hx, -hz], [hx, hz], [-hx, hz]].map(([u, v]) => [x + u * c + v * s, z - u * s + v * c]));
  };
  const L = LAYOUT;
  const close = view === 'green';
  const out = [];

  out.push(`<defs><clipPath id="m-plan-clip"><rect width="${PLAN}" height="${PLAN}"/></clipPath>
    <path id="m-bounds-arc" d="M${f1(PLAN / 2 - (WORLD_RADIUS + 4) * k)},${PLAN / 2}A${f1((WORLD_RADIUS + 4) * k)},${f1((WORLD_RADIUS + 4) * k)} 0 0,1 ${f1(PLAN / 2 + (WORLD_RADIUS + 4) * k)},${PLAN / 2}"/></defs>`);
  out.push(`<g clip-path="url(#m-plan-clip)">`);

  // out along the east road: the wood either side of the way, the city's Foregate at its end
  if (view === 'road') {
    out.push(`<rect width="${PLAN}" height="${PLAN}" fill="${WOOD}" opacity="0.12" data-place="bounds"/>`);
    const rng = makeRng(2026);
    const wood = [];
    // (drawn as it was before the city, by the old walkable land; a tree the city clears, or one on a master's
    // ground, is drawn and counted, then left out, so the stream of chance ends where it always did: CLAUDE.md,
    // never re-roll a stream)
    let drawn = 0;
    for (let i = 0; i < 900 && drawn < 330; i++) {
      const x = VIEWS.road.cx + (rng() * 2 - 1) * VIEWS.road.r * 1.4;
      const z = VIEWS.road.cz + (rng() * 2 - 1) * VIEWS.road.r * 1.4;
      if (legacyWalkGap(x, z) < 6) continue; // (the walkable way is open ground)
      const [px, py] = P(x, z);
      if (px < -8 || py < -8 || px > PLAN + 8 || py > PLAN + 8) continue;
      const t = { px, py, s: 2.2 + rng() * 1.1, pointed: rng() < 0.55 };
      drawn += 1;
      if (!cityClears(x, z) && masterGap(x, z) > 3) wood.push(t); // (the city's ground and a master's are open: left out after the draws, so no other mark moves)
    }
    wood.sort((a, b) => a.py - b.py);
    out.push(`<g opacity="0.7">${wood.map((t) => tree(t.px, t.py, t.s, t.pointed)).join('')}</g>`);
  }

  // the wood beyond the bounds
  if (view === 'bounds') {
    const R = WORLD_RADIUS * k;
    out.push(`<path d="M0,0H${PLAN}V${PLAN}H0ZM${PLAN / 2 - R},${PLAN / 2}a${R},${R} 0 1,0 ${2 * R},0a${R},${R} 0 1,0 ${-2 * R},0Z" fill-rule="evenodd" fill="${WOOD}" opacity="0.16" data-place="bounds"/>`);
    // (out to the sheet's corners since the masters' places were drawn on it, 2026-12-07)
    const rng = makeRng(78);
    const wood = [];
    for (let i = 0; i < 600; i++) {
      const a = rng() * Math.PI * 2;
      const d = WORLD_RADIUS + 3 + rng() * 136;
      const x = Math.cos(a) * d;
      const z = Math.sin(a) * d;
      if (Math.abs(x - pathX(z)) < 7) continue; // the road's corridor
      const [px, py] = P(x, z);
      if (px < -8 || py < -8 || px > PLAN + 8 || py > PLAN + 8) continue;
      const t = { px, py, s: 2.2 + rng() * 1.2, pointed: rng() < 0.55 };
      if (masterGap(x, z) > 3) wood.push(t); // a master's ground is open
    }
    wood.sort((a, b) => a.py - b.py);
    out.push(`<g opacity="0.75">${wood.map((t) => tree(t.px, t.py, t.s, t.pointed)).join('')}</g>`);
  }

  // worn earth: the yards and the green round the fire
  for (const d of L.dirtPatches) {
    const [x, y] = P(d.x, d.z);
    out.push(`<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(d.r * k)}" fill="#8a6a3e" opacity="0.13"/>`);
  }

  // the road, and the cart track to the strip
  const road = [];
  for (let z = -130; z <= 130; z += 2) road.push(P(pathX(z), z));
  out.push(`<path d="${smooth(road)}" fill="none" stroke="#8a6a3e" stroke-width="${f1(Math.max(2.6 * k, 4))}" stroke-linecap="round" opacity="0.5" data-place="road"/>`);
  out.push(`<path d="${smooth(road)}" fill="none" stroke="#6b4a2a" stroke-width="0.8" stroke-dasharray="5 4" opacity="0.7"/>`);
  // ...and on out of the clearing as the east road, to Martia
  const east = ROAD.points.filter((p, i) => p[1] > 118 && i % 3 === 0).map(([x, z]) => P(x, z));
  out.push(`<path d="${smooth(east)}" fill="none" stroke="#8a6a3e" stroke-width="${f1(Math.max(2.6 * k, 4))}" stroke-linecap="round" opacity="0.5" data-place="road"/>`);
  out.push(`<path d="${smooth(east)}" fill="none" stroke="#6b4a2a" stroke-width="0.8" stroke-dasharray="5 4" opacity="0.7"/>`);
  const gate = fieldToWorld(0, -(FIELD.halfWidth + FIELD.margin));
  out.push(`<path d="M${pt(gate.x, gate.z)}L${pt(L.fieldTrackEnd.x, L.fieldTrackEnd.z)}" stroke="#8a6a3e" stroke-width="${f1(Math.max(1.6 * k, 2.5))}" opacity="0.4" stroke-linecap="round"/>`);
  // the lanes worn between the houses
  const lanes = L.lanes.map((lane) => `M${lane.map(([x, z]) => pt(x, z)).join('L')}`).join('');
  out.push(`<path d="${lanes}" fill="none" stroke="#8a6a3e" stroke-width="${f1(Math.max(1.1 * k, 1.6))}" opacity="0.32" stroke-linecap="round" stroke-linejoin="round"/>`);

  // the miller's strip, each ridge in the colour of what stands on it today
  const fu = FIELD.halfLength;
  const fv = FIELD.halfWidth;
  const fm = fu + FIELD.margin;
  const fw = fv + FIELD.margin;
  const F = (u, v) => fieldToWorld(u, v);
  let field = `<g class="m-site" data-place="field">`;
  field += `<path d="${poly([F(-fu, -fv), F(fu, -fv), F(fu, fv), F(-fu, fv)].map((p) => [p.x, p.z]))}" fill="#7a5a34" opacity="0.35"/>`;
  (info.looks ?? []).forEach((look, row) => {
    const v = FIELD.rowV(row);
    const a = F(-fu, v);
    const b = F(fu, v);
    field += `<path d="M${pt(a.x, a.z)}L${pt(b.x, b.z)}" stroke="${RIDGE[look] ?? RIDGE.stubble}" stroke-width="${f1(Math.max(0.55 * k, 1.4))}" stroke-linecap="butt"/>`;
  });
  // the fence, open at the gate in the middle of the village-ward side
  const g = FIELD.gateHalf;
  const fence = [F(g, -fw), F(fm, -fw), F(fm, fw), F(-fm, fw), F(-fm, -fw), F(-g, -fw)];
  field += `<path d="M${fence.map((p) => pt(p.x, p.z)).join('L')}" fill="none" stroke="${INK}" stroke-width="${close ? 1.4 : 1}" stroke-dasharray="${close ? '' : '3 1.5'}"/>`;
  out.push(field + '</g>');

  // the real trees and boulders of the village wood
  const pieces = [];
  for (const t of info.trees ?? []) {
    const [px, py] = P(t.x, t.z);
    if (px < -20 || py < -20 || px > PLAN + 20 || py > PLAN + 20) continue;
    pieces.push({ py, s: tree(px, py + Math.max(1.2 * t.s * k, 2.5), Math.max(0.9 * t.s * k, 2.2), t.kind === 'pine') });
  }
  for (const r of info.rocks ?? []) {
    const [px, py] = P(r.x, r.z);
    pieces.push({ py, s: `<ellipse cx="${f1(px)}" cy="${f1(py)}" rx="${f1(Math.max(r.s * k, 1.5))}" ry="${f1(Math.max(r.s * k * 0.7, 1.1))}" fill="#9a958a" stroke="${INK}" stroke-width="0.6"/>` });
  }
  pieces.sort((a, b) => a.py - b.py);
  out.push(`<g>${pieces.map((p) => p.s).join('')}</g>`);

  // the buildings and the things one goes to
  const site = (id, body) => `<g class="m-site" data-place="${id}">${body}</g>`;
  const dot = (x, z, r, fill) => {
    const [px, py] = P(x, z);
    return `<circle cx="${f1(px)}" cy="${f1(py)}" r="${f1(r)}" fill="${fill}" stroke="${INK}" stroke-width="0.8"/>`;
  };
  const marks = [
    site('hovel', `<path d="${rect(L.hovel.x, L.hovel.z, 1.7, 1.45, L.hovel.rotY)}" class="m-roof"/>`),
    site('granary', `<path d="${rect(L.granary.x, L.granary.z, 1.7, 1.3, L.granary.rotY)}" class="m-roof"/>`),
    site('shed', `<path d="${rect(L.millerShed.x, L.millerShed.z, L.millerShed.halfX, L.millerShed.halfZ, L.millerShed.rotY)}" class="m-roof"/>`),
    site('exchequer', `<path d="${rect(L.exchequer.x, L.exchequer.z, 0.95, 1.3, L.exchequer.rotY)}" class="m-roof"/>`),
    site('tome', dot(L.tome.x, L.tome.z, Math.max(0.5 * k, 2.2), '#7a5a34')),
    site('campfire', dot(L.campfire.x, L.campfire.z, Math.max(0.6 * k, 2.4), '#d9822b')),
    site('dummy', (() => {
      const [px, py] = P(L.dummy.x, L.dummy.z);
      const s = Math.max(0.6 * k, 3);
      return `<path d="M${f1(px - s)},${f1(py - s)}l${f1(2 * s)},${f1(2 * s)}M${f1(px + s)},${f1(py - s)}l${f1(-2 * s)},${f1(2 * s)}" stroke="${INK}" stroke-width="1.6"/>`;
    })()),
  ];
  // The masters' places in the wood (four, 2026-12-07; Elder Oswin's the fifth, 2026-12-14): each one's open ground and its path in from the
  // clearing's rim, and what is built there as its roof. Master Gervase's is a clearing and no more.
  const MP = L.masters;
  const ground = (m) => m.pieces.filter((q) => !q.under).map((q) => `<path d="${rect(q.x, q.z, q.hx, q.hz, q.yaw)}" fill="#e3cf9c" stroke="${FADED}" stroke-width="0.6" stroke-dasharray="2 1.5"/>`).join('');
  const way = (m, faint = false) => `<path d="M${m.path.map(([x, z]) => pt(x, z)).join('L')}" fill="none" stroke="#8a6a3e" stroke-width="${f1(Math.max(0.7 * m.half * k, 1.4))}" opacity="${faint ? 0.28 : 0.42}" stroke-linecap="round" stroke-linejoin="round"${faint ? ' stroke-dasharray="2 2.5"' : ''}/>`;
  // a turned point: (u, v) in a rect's own frame, onto the map
  const turned = (x, z, rotY, u, v) => [x + u * Math.cos(rotY) + v * Math.sin(rotY), z - u * Math.sin(rotY) + v * Math.cos(rotY)];
  // Sir Warin's: the glade, and in it his training yard — its rails (open on its own −x side, down the glade toward the
  // path), the pells as three dots
  marks.push(
    site('yard', (() => {
      const Y = MP.warin.yard;
      const c = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([u, v]) => P(...turned(Y.x, Y.z, Y.turn, u * Y.halfX, v * Y.halfZ)));
      const line = c.map(([x, y]) => `${f1(x)},${f1(y)}`).join('L');
      const pells = [-3, 0, 3].map((dv) => dot(...turned(Y.x, Y.z, Y.turn, Y.halfX - 2.2, dv), Math.max(0.22 * k, 1.1), '#7a5a34')).join('');
      return `${way(MP.warin)}${ground(MP.warin)}<path d="M${line}Z" fill="#c9b07a" fill-opacity="0.55" stroke="none"/><path d="M${line}" fill="none" stroke="${INK}" stroke-width="${close ? 1.3 : 0.9}"/>${pells}`;
    })())
  );
  // Dame Idonea's: her clearing, her stone house roofed in dark slates
  {
    const H = MP.idonea.house;
    marks.push(site('stone-house', `${way(MP.idonea)}${ground(MP.idonea)}<path d="${poly([[H.minX, H.minZ], [H.maxX, H.minZ], [H.maxX, H.maxZ], [H.minX, H.maxZ]])}" class="m-roof" style="fill:#8f8a7e"/>`));
  }
  // Lady Basilia's: her ground, the walls of her court (the gate a gap in the wall toward the path) and her hall's roof
  {
    const C = MP.basilia.court;
    const W = C.wall / 2; // the wall's middle line
    const gx = (C.minX + C.maxX) / 2;
    const walls = [[gx + 1.2, C.maxZ + W], [C.maxX + W, C.maxZ + W], [C.maxX + W, C.minZ - W], [C.minX - W, C.minZ - W], [C.minX - W, C.maxZ + W], [gx - 1.2, C.maxZ + W]];
    const Hl = MP.basilia.hall;
    marks.push(site('hall', `${way(MP.basilia)}${ground(MP.basilia)}<path d="${poly([[C.minX, C.minZ], [C.maxX, C.minZ], [C.maxX, C.maxZ], [C.minX, C.maxZ]])}" fill="#d8c79c" stroke="none"/><path d="M${walls.map(([x, z]) => pt(x, z)).join('L')}" fill="none" stroke="${INK}" stroke-width="${f1(Math.max(C.wall * k, 1))}"/><path d="${poly([[Hl.minX, Hl.minZ], [Hl.maxX, Hl.minZ], [Hl.maxX, Hl.maxZ], [Hl.minX, Hl.maxZ]])}" class="m-roof"/>`));
  }
  // Master Gervase's: a clearing, and a narrow way to it
  marks.push(site('glade', `${way(MP.gervase, true)}${ground({ pieces: [MP.gervase.glade] })}`));
  // Elder Oswin's: his grove — the round roof of his hut, and his spring
  {
    const G = MP.oswin.grove;
    const hut = turned(G.x, G.z, G.turn, MP.oswin.hut.u, MP.oswin.hut.v);
    const spring = turned(G.x, G.z, G.turn, MP.oswin.spring.u, MP.oswin.spring.v);
    const [hx, hy] = P(...hut);
    marks.push(site('grove', `${way(MP.oswin)}${ground(MP.oswin)}<circle cx="${f1(hx)}" cy="${f1(hy)}" r="${f1(Math.max(MP.oswin.hut.r * k, 2))}" class="m-roof"/>${dot(...spring, Math.max(MP.oswin.spring.r * k, 1.4), '#6fa3b3')}`));
  }
  // the neighbours' houses, each turned as it stands
  for (const h of L.houses) marks.push(site(`house-${h.id}`, `<path d="${rect(h.x, h.z, h.length / 2, h.width / 2, h.rotY)}" class="m-roof"/>`));
  out.push(marks.join(''));

  // names
  const label = (id, x, z, text, dx, dy, cls = 'm-name m-small') => {
    const [px, py] = P(x, z);
    return `<text x="${f1(px + dx)}" y="${f1(py + dy)}" class="${cls}" data-place="${id}">${text}</text>`;
  };
  const fc = F(0, 0);
  if (close) {
    out.push(
      label('hovel', L.hovel.x, L.hovel.z, 'Your hovel', 0, 34) +
      label('campfire', L.campfire.x, L.campfire.z, 'Campfire', 0, 20) +
      label('tome', L.tome.x, L.tome.z, 'The Tome', 0, 20) +
      label('exchequer', L.exchequer.x, L.exchequer.z, 'Exchequer', -40, 4) +
      label('granary', L.granary.x, L.granary.z, 'Granary', 44, 30) +
      label('dummy', L.dummy.x, L.dummy.z, 'Dummy', 0, 22)
    );
  } else if (view === 'road') {
    // Brackenley's clearing, and the city at the road's end: today its Foregate, with the yard and the road north
    const home = P(0, 2);
    out.push(`<circle cx="${f1(home[0])}" cy="${f1(home[1])}" r="${f1(WORLD_RADIUS * k)}" fill="none" stroke="${WAX}" stroke-width="1" stroke-dasharray="5 4" data-place="bounds"/>`);
    // its name over the clearing's top edge: below it, the name fell past the frame's foot (RULINGS R43, the checker)
    out.push(`<text x="${f1(home[0])}" y="${f1(home[1] - WORLD_RADIUS * k - 8)}" class="m-name m-home" data-place="home">${CONFIG.realm.village}</text>`);
    const town = P(MARTIA.x, MARTIA.z);
    const roofs = FOREGATE_ROOFS.map(([mx, mz]) => toWorld(mx, mz));
    // the city's walls beyond the Foregate (martiaLand.js CITY), in its light gray stone; its own plan is the fifth view
    const walls = [[CITY.x0, CITY.z0], [CITY.x1, CITY.z0], [CITY.x1, CITY.z1], [CITY.x0, CITY.z1]].map(([mx, mz]) => { const w = toWorld(mx, mz); return [w.x, w.z]; });
    out.push(`<path d="${poly(walls)}" fill="${STONE}" stroke="${INK}" stroke-width="1.2" data-place="martia"/>`);
    out.push(`<g class="m-site" data-place="martia">${roofs.map((r) => { const [px, py] = P(r.x, r.z); return `<rect x="${f1(px - 3)}" y="${f1(py - 2.2)}" width="6" height="4.4" class="m-roof"/>`; }).join('')}
      <circle cx="${f1(town[0])}" cy="${f1(town[1])}" r="${f1(MARTIA.r * k + 4)}" fill="none" stroke="${WAX}" stroke-width="1.6"/></g>`);
    // the way north: up the Strip to the North Gate, which lies beyond the frame's top edge
    const north = toWorld(-3, -60);
    const [nx, ny] = P(north.x, north.z);
    out.push(`<path d="M${f1(town[0])},${f1(town[1])}L${f1(nx)},${f1(ny)}" stroke="#8a6a3e" stroke-width="2.4" stroke-dasharray="4 3" opacity="0.55"/>`);
    // the city's name on its stone, left of that way and of the Foregate's ring; the way's own name at the top edge,
    // its arrow beside the line where it leaves for the North Gate — the two well apart (RULINGS R43, review 5-3)
    const stone = walls.map(([x, z]) => P(x, z));
    const stoneLeft = Math.max(Math.min(...stone.map(([x]) => x)), 0);
    const stoneFoot = Math.max(...stone.map(([, y]) => y));
    const ringLeft = town[0] - MARTIA.r * k - 4;
    out.push(`<text x="${f1((stoneLeft + ringLeft) / 2)}" y="${f1(stoneFoot - 8)}" class="m-name" data-place="martia">${CONFIG.realm.city}</text>`);
    out.push(`<text x="${f1(nx - 4)}" y="${f1(Math.max(ny, 0) + 10)}" class="m-name m-small m-faint" style="text-anchor:end" data-place="martia">to Highstrand ↑</text>`);
    const mid = ROAD.at(ROAD.length * 0.45);
    const [mx, my] = P(mid.x, mid.z);
    out.push(`<text x="${f1(mx + 14)}" y="${f1(my)}" class="m-name m-small" data-place="road">the east road</text>`);
  } else {
    const wide = view === 'bounds';
    if (wide) {
      const home = P(1, 3);
      // the village's name, set below its roofs
      out.push(`<text x="${f1(home[0])}" y="${f1(home[1] + 60)}" class="m-name m-home" data-place="home">${CONFIG.realm.village}</text>`);
      out.push(`<text class="m-name m-small m-faint" data-place="bounds"><textPath href="#m-bounds-arc" startOffset="50%">the edge of the clearing</textPath></text>`);
      out.push(`<circle cx="${PLAN / 2}" cy="${PLAN / 2}" r="${f1(WORLD_RADIUS * k)}" fill="none" stroke="${WAX}" stroke-width="1" stroke-dasharray="6 4" data-place="bounds"/>`);
      // the masters' places, each named beside it (Master Gervase's clearing goes unnamed)
      const faint = 'm-name m-small m-faint';
      out.push(
        label('yard', MP.warin.x, MP.warin.z, `${honored(MS.warin)}’s yard`, 75, 6, faint) +
        label('stone-house', MP.idonea.x, MP.idonea.z, `${honored(MS.idonea)}’s house`, 4, 34, faint) +
        label('hall', MP.basilia.x, MP.basilia.z, `${honored(MS.basilia)}’s hall`, 0, 40, faint) +
        label('grove', MP.oswin.x, MP.oswin.z, `${honored(MS.oswin)}’s grove`, 0, 30, faint)
      );
    } else {
      // the village: only the places one looks for are named — every roof tells its own tale under the pointer
      out.push(label('hovel', L.hovel.x, L.hovel.z, 'Your hovel', 0, 16) + label('granary', L.granary.x, L.granary.z, 'Granary', 22, 14));
    }
    out.push(label('field', fc.x, fc.z, 'the wheat field', 0, 4 + fw * k + 10));
    // where the road leaves: east toward Martia, west toward the Marches
    const far = wide ? 92 : 46;
    const east = P(pathX(far), far);
    const west = P(pathX(-far), -far);
    out.push(`<text x="${f1(Math.min(east[0], PLAN - 50))}" y="${f1(east[1] + (wide ? -8 : 18))}" class="m-name m-small" data-place="road">to ${CONFIG.realm.city} →</text>`);
    out.push(`<text x="${f1(Math.max(west[0], 52))}" y="${f1(west[1] + 18)}" class="m-name m-small" data-place="roadWest">← to the Marches</text>`);
  }

  // you: a red arrow pointing the way you face. Facing f looks along world (sin f, cos f); turned onto the plan:
  const fx = Math.sin(info.facing);
  const fz = Math.cos(info.facing);
  const ang = Math.atan2(-COS_N * fx - SIN_N * fz, -SIN_N * fx + COS_N * fz);
  out.push(youMark(...P(info.x, info.z), (ang * 180) / Math.PI));

  out.push('</g>');
  // a small north arrow, and the frame
  out.push(`<g transform="translate(${PLAN - 22} 30)"><path d="M0,-14L5,4L0,0L-5,4Z" fill="${INK}"/><text y="-18" class="m-compass-n m-small">N</text></g>`);
  out.push(`<rect x="1" y="1" width="${PLAN - 2}" height="${PLAN - 2}" fill="none" stroke="${INK}" stroke-width="1.5"/>`);

  return `<svg viewBox="0 0 ${PLAN} ${PLAN}" class="m-plan" role="img" aria-label="Plan of ${CONFIG.realm.village}">${out.join('')}</svg>`;
}

// a red arrow at plan (x, y), turned `deg` (0 points east), held to the frame's edge if off it (the plans' "you");
// h the picture's height (the city's is taller than wide)
export function youMark(x, y, deg, h = PLAN) {
  const off = x < 10 || y < 10 || x > PLAN - 10 || y > h - 10;
  x = Math.min(Math.max(x, 10), PLAN - 10);
  y = Math.min(Math.max(y, 10), h - 10);
  return `<g class="m-you${off ? ' m-off' : ''}" data-place="you" data-px="${f1(x)}" data-py="${f1(y)}" transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(deg)})">
    <circle r="9" fill="${WAX}" opacity="0.18"/><path d="M8,0L-5,-5.5L-2,0L-5,5.5Z" fill="${WAX}" stroke="${PAPER}" stroke-width="1"/></g>`;
}

// ---------- the city's own plan: src/ui/mapCity.js, fetched when it is first shown ----------

// The city's plan (its drawing and its notes, which read the districts' data) is a module of its own, imported
// the first time the city's view is shown: none of it is in the first load (RULINGS R38). Until it has come, the
// side shows the plan's empty frame, of the same size, and the panel is drawn again once it is here.
// The city's frame on its own map (realm.js toMap: x east, z south): the walls (x ±140, z −310…−24) and room round
// them, and the Foregate's yard under the South Gate (a little taller than wide).
export const CITY_FRAME = { x0: -165, z0: -332, w: 330, h: 348 };
export const STONE = '#cfd1d2'; // the city's light gray stone: its wall and towers (on the East Road too)
// the Foregate's roofs about its yard and street, on the city's map (drawn on the East Road and the city's plan)
export const FOREGATE_ROOFS = [[-12.6, -4.4], [-16, 16], [-15, 26], [-10, 36], [8, 18], [9, 30], [12, 42], [-4, 48], [6, 54]];
let cityPlan = null; // the module, once here
let cityAsk = null;
export function loadCityPlan() {
  cityAsk ??= import('./mapCity.js').then(
    (m) => (cityPlan = m),
    (e) => {
      cityAsk = null; // asked again at the next drawing
      console.warn('The Map: the city’s plan could not be fetched.', e);
    }
  );
  return cityAsk;
}
const cityFrame = () => `<svg viewBox="0 0 ${PLAN} ${f1((PLAN * CITY_FRAME.h) / CITY_FRAME.w)}" class="m-plan" role="img" aria-label="${CONFIG.realm.city}"><rect x="1" y="1" width="${PLAN - 2}" height="${f1((PLAN * CITY_FRAME.h) / CITY_FRAME.w - 2)}" fill="${STONE}" fill-opacity="0.3" stroke="${INK}" stroke-width="1.5"/></svg>`;

// ---------- the panel ----------

// peak: the peak of Highstrand he is on (the peaks' sheet is shown), else null (home's plan, as it always was)
function defaultCaption(peak = null) {
  if (peak) return 'Hover over a place, or a peak of Highstrand, to read about it. The road down the mountain leaves from the Commons; the bridges and the blimp join the peaks.';
  return `Hover over a place, or tap it, to read about it. The east road runs to ${CONFIG.realm.city} — walk it or ride it; the roads below take you up to Highstrand University.`;
}

// the tallest a plan beside the realm may be: the panel's height (86vh, ui.css .panel) less the panel's title, the
// plan's own title and buttons, and the roads under it (RULINGS R43, review owner-10)
const PLAN_MAX = 'calc(86vh - 289px)';

// "you are here", over whichever place he is in
function hereMark(at) {
  const [x, y] = PLACE_AT[at] ?? PLACE_AT.village;
  const ly = at === 'village' ? 37 : at === 'martia' ? 34 : -34; // (at Highstrand above the castle: the fells' name runs under it)
  const ring = at === 'village' ? '' : `<circle cx="${x}" cy="${y - 4}" r="17" fill="none" stroke="${WAX}" stroke-width="2.2" class="m-home-ring"/>`;
  return `${ring}<text x="${x}" y="${y + ly}" class="m-here">you are here</text></svg>`;
}

// the roads row: where he can go from here, on foot or (with a horse) riding
function roadsHtml(travel) {
  if (!travel) return '';
  // on a peak of Highstrand other than the Commons: no road down from here (the bridges and the blimp are the ways)
  if (!travel.destinations.length) return travel.note ? `<div class="map-roads"><h3>The roads</h3><p class="map-road-hint">${travel.note}</p></div>` : '';
  const rows = travel.destinations
    .map((d) => `<div class="map-road"><span class="map-road-to">${d.name}</span>
      <button data-go="${d.id}" data-how="walk">Walk · ${d.walk}s</button>
      <button data-go="${d.id}" data-how="ride"${travel.horse ? '' : ` disabled title="Buy a horse from the dealer outside ${CONFIG.realm.city}’s south gate"`}>Ride · ${d.ride}s</button></div>`)
    .join('');
  const name = travel.horseName ? String(travel.horseName).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`) : '';
  const hint = travel.horse ? `Your horse${name ? `, ${name},` : ''} is the fastest way.` : `A horse is the fastest way — the dealer outside ${CONFIG.realm.city}’s south gate sells them.`;
  return `<div class="map-roads"><h3>The roads</h3>${rows}<p class="map-road-hint">${hint}</p>${travel.note ? `<p class="map-road-hint">${travel.note}</p>` : ''}</div>`;
}

// every place's note on the plan and the realm, by its id (exported for the benches, which read them in plain node)
export function notesById() {
  const notes = { ...siteNotes() };
  for (const p of realmPlaces()) notes[p.id] = p.note;
  for (const [id, n] of Object.entries(REGION_NOTES)) notes[id] = n.replace('{K}', CONFIG.realm.kingdom).replace('{L}', CONFIG.realm.lake);
  return notes;
}

// info: { x, z, facing, trees, rocks, looks, travel: { at, peak, horse, horseName, destinations, note, go } } — from main.js
let painted = 0; // the drawings of the panel, counted: a plan fetched late redraws only the latest
export function renderMap(body, info) {
  if (!realmCache) realmCache = drawRealm();
  const at = info.travel?.at ?? 'village';
  if (!planViewChosen) {
    // until he picks one himself: at Martia the city's own plan while he stands within its walls or on the short
    // way out of its North Gate (the East Road's plan has him far off its top there), the East Road out at its
    // Foregate; elsewhere the closest plan that holds him, picked at the first open and kept (but the city's plan
    // is not kept once he has left the city)
    const within = (v) => Math.hypot(info.x - v.cx, info.z - v.cz) < v.r * 0.9;
    if (at === 'martia') planView = cityGap(info.x, info.z) < 0 || northGap(info.x, info.z) < 0 ? 'city' : 'road';
    // (at a master's place or on the way there, the plan that holds them all)
    else if (!planView || planView === 'city') planView = within(VIEWS.green) ? 'green' : within(VIEWS.village) ? 'village' : within(VIEWS.bounds) || regionAt(info.x, info.z) === 'wood' ? 'bounds' : 'road';
  }

  // (at the university there is no plan of home to show: where he is, and the roads, instead)
  // at the university: the Peaks of Highstrand beside the realm (src/ui/peaksmap.js), the peak he is on marked
  const peak = at === 'campus' ? info.travel?.peak ?? 'commons' : null;
  const uniSide = () => `<h2>Highstrand University</h2>
          ${peaksSvg(peak, { id: 'pk-map' })}
          <p class="map-away">You are on ${peakFull(peak)}. ${CAMPUSES[peak]?.about ?? ''}</p>`;
  const paint = () => {
    const mine = ++painted;
    const city = planView === 'city';
    const notes = { ...notesById(), ...(cityPlan?.cityNotes() ?? {}) };
    // The whole panel in sight on a 1280×720 screen (RULINGS R43, review owner-10): the note under the realm's
    // sheet, in its own column, where a hover on either sheet reads it; the five plan buttons in two rows; and the
    // plan no taller than the height left beside them, so the roads' Walk and Ride stand whole above the panel's foot
    // (a tall screen leaves the plan as it was)
    const planSvg = (city ? cityPlan?.drawCity(info) ?? cityFrame() : drawPlan(planView, info)).replace(/^(\s*<svg\b[^>]*)>/, `$1 style="max-height:${PLAN_MAX}">`);
    const side = at !== 'campus'
      ? `<h2>${planView === 'road' || city ? VIEWS[planView].title : CONFIG.realm.village}</h2>
          <div class="map-views" style="flex-wrap:wrap;gap:4px">${Object.entries(VIEWS)
            .map(([id, v]) => `<button style="padding:2px 7px" data-view="${id}" class="${id === planView ? 'on' : ''}">${v.title}</button>`)
            .join('')}</div>
          ${planSvg}`
      : uniSide();
    body.innerHTML = `
      <div class="map-wrap${peak ? ' uni' : ''}">
        <div class="map-realm">${realmCache.replace('</svg>', hereMark(at))}
          <div class="map-caption" id="map-caption">${defaultCaption(peak)}</div></div>
        <div class="map-side">
          ${side}
          ${roadsHtml(info.travel)}
        </div>
      </div>`;
    body.querySelectorAll('[data-go]').forEach((b) =>
      b.addEventListener('click', () => info.travel.go(b.dataset.go, b.dataset.how))
    );
    const caption = body.querySelector('#map-caption');
    // a place's note, on hover, or on a tap (a phone has no hover)
    body.querySelectorAll('[data-place]').forEach((el) => {
      const id = el.closest('[data-place]').dataset.place;
      const say = () => notes[id] && (caption.textContent = notes[id]);
      el.addEventListener('mouseenter', say);
      el.addEventListener('click', say);
      el.addEventListener('mouseleave', () => (caption.textContent = defaultCaption(peak)));
    });
    // the city's plan, fetched the first time it is shown: the panel drawn again once it is here (if this is still
    // the latest drawing of it, and the city's view still the one asked for)
    if (city && !cityPlan) loadCityPlan().then(() => cityPlan && mine === painted && planView === 'city' && paint());
    // a peak on the sheet: what is taught there, on hover or focus
    body.querySelectorAll('[data-peak]').forEach((el) => {
      const say = () => (caption.textContent = peakNote(el.dataset.peak));
      el.addEventListener('mouseenter', say);
      el.addEventListener('focus', say);
      el.addEventListener('mouseleave', () => (caption.textContent = defaultCaption(peak)));
    });
    body.querySelectorAll('[data-view]').forEach((b) =>
      b.addEventListener('click', () => {
        planView = b.dataset.view;
        planViewChosen = true;
        paint();
      })
    );
  };
  paint();
}

// the realm sheet itself, for the journey card (src/ui/journey.js)
export function realmSvg() {
  if (!realmCache) realmCache = drawRealm();
  return realmCache;
}
