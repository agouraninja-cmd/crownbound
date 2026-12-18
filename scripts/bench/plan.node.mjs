// THE PLAN OF MARTIA, proved in plain node (a dev tool, not the game):
//   node scripts/bench/plan.node.mjs                 the proof: one `all good: …` line, or one line a fault and exit 1
//   node scripts/bench/plan.node.mjs --svg out.svg   … and a drawing of the plan (north up, a scale bar)
// Owner: CITY · PLAN (docs/martia/briefs/city-plan.md). It reads src/scene/martia/plan.js and nothing it builds needs a scene.
//
// What it proves, as the brief lists it:
//   · every shape per docs/martia/briefs/city-shapes.md (keys, types, ranges); ids unique; the sixteen SITES keys and every field
//     the wiring's stub gave them, its fixed values kept, each named place within 6 of DESIGN §1's table;
//     GATES and WALL plan.js's own objects with martiaLand's numbers kept; everything inside the wall's inner faces
//     (the wall's runs and towers and the two GATE sites excepted);
//   · blocks, streets and squares tile the ground inside the wall exactly; no lot, terrace or LOT site overlaps a
//     street, a square, another terrace or another LOT site; no terrace within 1.5 of a LOT site, a gate's opening
//     or the wall's inner face; every OPEN site's rect is its street's or square's; every lot's whole front on a
//     street or square; every LOT site's door on one; lanes ≥ 8, ride streets ≥ 10; no housing block over 64;
//     lots 6–9 × 9–12, storeys 2 | 3; eave / top / bareLeft / bareRight / arcade by city-shapes.md's rules;
//   · counts: LOTS 380–450; 2-storey 45–65%; shops on the Strip's streets ≥ 40 (and those on the Strip itself,
//     reported); terraces ≤ 330; stalls by kind (≥ 22 down the Strip, ≥ 14 food toward the middle, ≥ 6 goods at
//     the ends; 8 artificer round the Artificers' Square), each clear of every lane's band and of the carriageway's
//     middle 6;
//   · a flood on a 0.5 grid over the streets and squares from the South Gate (keeps, stalls, towers, lamps and
//     signs solid): it reaches the North Gate, every LOT site's door and every stall; a rider's flood (ride streets —
//     the Strip's carriageway only — and the squares marked ride, the horse 1.4 clear each side) reaches the
//     racecourse's gate and both gates; every ride street ≥ 10, so a 7.2-wide way is left for her centre and a turn
//     of radius 6 fits every corner of it;
//   · lanes: axis-true, inside the streets and squares, each band ≥ 0.6 clear of every terrace, LOT site, wall rect and
//     tower, touching no keep; links are exactly the lanes that share an end; ONE connected piece; total length and
//     the Strip's share reported;
//   · keeps on the three squares and on northAvenue, each inside its site's rect, clear of both gates' passages,
//     holding no lamp, sign or stall; ground for the South Gate's two guards at Gate Square's south edge and the
//     North Gate's post (about 2 × 3 either side of the gate's line) at North Avenue's north end;
//   · lamps clear of doors, lane bands, keeps, stalls and towers; signs (both gates, the
//     Artificers' Square, the racecourse, the bar) clear of keeps and lanes;
//   · words: every SIGNS text, SITES name and DISTRICTS name passes checkLine (scripts/bench/martia-words.mjs);
//   · determinism: buildPlan() twice and the module's PLAN hash the same.
import { createHash } from 'node:crypto';
import { writeFileSync } from 'node:fs';

const tStart = performance.now();
const P = await import('../../src/scene/martia/plan.js');
const tLoaded = performance.now();
const LAND = await import('../../src/scene/martiaLand.js');
const { checkLine } = await import('./martia-words.mjs');

const faults = [];
let checks = 0;
const want = (ok, what) => {
  checks++;
  if (!ok) faults.push(what);
  return ok;
};
const num = (v) => typeof v === 'number' && Number.isFinite(v);
const isRect = (r) => r && num(r.x0) && num(r.x1) && num(r.z0) && num(r.z1) && r.x0 < r.x1 && r.z0 < r.z1;
const area = (r) => (r.x1 - r.x0) * (r.z1 - r.z0);
const EPS = 1e-6;
const overlaps = (a, b) => a.x0 < b.x1 - EPS && b.x0 < a.x1 - EPS && a.z0 < b.z1 - EPS && b.z0 < a.z1 - EPS;
const within = (r, o, m = EPS) => r.x0 >= o.x0 - m && r.x1 <= o.x1 + m && r.z0 >= o.z0 - m && r.z1 <= o.z1 + m;
const inRect = (r, x, z) => x > r.x0 && x < r.x1 && z > r.z0 && z < r.z1;
const rectGap = (a, b) => Math.hypot(Math.max(a.x0 - b.x1, 0, b.x0 - a.x1), Math.max(a.z0 - b.z1, 0, b.z0 - a.z1));
const distToRect = (r, x, z) => Math.hypot(Math.max(r.x0 - x, 0, x - r.x1), Math.max(r.z0 - z, 0, z - r.z1));
const sameRect = (a, b) => ['x0', 'x1', 'z0', 'z1'].every((k) => Math.abs(a[k] - b[k]) < EPS);
const FACES = ['n', 's', 'e', 'w'];
const name = (r) => r.id ?? JSON.stringify(r);

const { CITY, GATES, WALL, NORTH_ROAD, SITES, STREETS, SQUARES, BLOCKS, TERRACES, LOTS, LANES, DISTRICTS, LAMPS, SIGNS, STALLS, PLAN } = P;

// ---------------------------------------------------------------------------------------------------------------
// the shapes

const LISTS = { STREETS, SQUARES, BLOCKS, TERRACES, LOTS, LANES, DISTRICTS, LAMPS, SIGNS, STALLS };
for (const [k, v] of Object.entries(LISTS)) want(Array.isArray(v) && (v.length > 0), `${k} is not a filled list`);
for (const k of ['CITY', 'GATES', 'WALL', 'NORTH_ROAD', 'SITES', ...Object.keys(LISTS)]) want(PLAN[k] === P[k], `PLAN.${k} is not the exported ${k}`);
want(Object.keys(PLAN).sort().join() === ['CITY', 'GATES', 'WALL', 'NORTH_ROAD', 'SITES', ...Object.keys(LISTS)].sort().join(), `PLAN's keys are ${Object.keys(PLAN).join(', ')}`);
want(CITY === LAND.CITY && NORTH_ROAD === LAND.NORTH_ROAD, 'CITY / NORTH_ROAD are not martiaLand.js’s own');
want(typeof P.buildPlan === 'function', 'no buildPlan()');

// GATES and WALL: plan.js's own, martiaLand's numbers kept
for (const [k, face] of [['south', 's'], ['north', 'n']]) {
  const g = GATES[k], l = LAND.GATES[k];
  want(g && g !== l && g.x === l.x && g.z === l.z && g.width === l.width && g.mx === l.x && g.mz === l.z && g.face === face, `GATES.${k} is not martiaLand's with mx / mz / face '${face}'`);
}
want(WALL !== LAND.WALL && WALL.thick === LAND.WALL.thick && WALL.height === LAND.WALL.height, 'WALL is not plan.js’s own with martiaLand’s thick and height');
want(Array.isArray(WALL.runs) && WALL.runs.every((r) => isRect(r) && FACES.includes(r.side)), 'WALL.runs are not rects with a side');
want(Array.isArray(WALL.towers) && WALL.towers.every((t) => num(t.mx) && num(t.mz) && num(t.r) && t.r > 0), 'WALL.towers are not { mx, mz, r }');

const QUARTER_IDS = ['gate', 'strip', 'clock', 'knights', 'artificers', 'course', 'north', 'west', 'east'];
want(DISTRICTS.map((d) => d.id).sort().join() === [...QUARTER_IDS].sort().join(), `DISTRICTS are ${DISTRICTS.map((d) => d.id).join(', ')}`);
const isQuarter = (q) => QUARTER_IDS.includes(q);

for (const s of STREETS) want(typeof s.id === 'string' && isRect(s) && ['strip', 'avenue', 'street', 'lane'].includes(s.kind) && typeof s.ride === 'boolean' && [1, 2, 4].includes(s.busy) && isQuarter(s.district), `street ${name(s)} is not of its shape`);
for (const q of SQUARES) want(typeof q.id === 'string' && isRect(q) && isQuarter(q.district) && [1, 2, 4].includes(q.busy) && typeof q.ride === 'boolean', `square ${name(q)} is not of its shape`);
want(['gateSquare', 'clockSquare', 'artificersSquare'].every((id) => SQUARES.some((q) => q.id === id)) && SQUARES.length === 3, 'SQUARES are not the three squares');
want(SQUARES.find((q) => q.id === 'gateSquare')?.ride && SQUARES.find((q) => q.id === 'clockSquare')?.ride, 'Gate Square and Clock Square are not ride: true');
const siteKeys = Object.keys(SITES);
for (const b of BLOCKS) {
  want(typeof b.id === 'string' && isRect(b) && ['houses', 'site', 'garden', 'course'].includes(b.kind) && isQuarter(b.district) && Number.isInteger(b.seed) && b.seed >= 0 && b.seed < 2 ** 32, `block ${name(b)} is not of its shape`);
  want((b.kind === 'houses') === (b.site === undefined) && (b.site === undefined || siteKeys.includes(b.site)), `block ${b.id}: its site and its kind disagree`);
}
const SIGN_KINDS = ['loaf', 'tankard', 'boot', 'anvil', 'cog', 'needle', 'fish', 'pot', 'key', 'book'];
for (const t of TERRACES) want(typeof t.id === 'string' && typeof t.block === 'string' && isRect(t) && FACES.includes(t.face) && num(t.eave) && num(t.top) && Array.isArray(t.lots) && t.lots.length > 0 && typeof t.arcade === 'boolean' && isQuarter(t.district), `terrace ${name(t)} is not of its shape`);
for (const l of LOTS) {
  want(typeof l.id === 'string' && typeof l.terrace === 'string' && typeof l.block === 'string' && isRect(l) && FACES.includes(l.face) && num(l.w) && num(l.d) && [2, 3].includes(l.storeys)
    && ['house', 'shop', 'workshop'].includes(l.kind) && Number.isInteger(l.seed) && l.seed >= 0 && l.seed < 2 ** 32 && typeof l.bareLeft === 'boolean' && typeof l.bareRight === 'boolean'
    && isQuarter(l.district) && (l.sign === undefined || SIGN_KINDS.includes(l.sign)), `lot ${name(l)} is not of its shape`);
}
for (const n of LANES) want(typeof n.id === 'string' && [n.ax, n.az, n.bx, n.bz].every(num) && num(n.half) && n.half > 0 && [1, 2, 4].includes(n.busy) && isQuarter(n.district) && Array.isArray(n.links?.a) && Array.isArray(n.links?.b), `lane ${name(n)} is not of its shape`);
for (const d of DISTRICTS) want(typeof d.name === 'string' && isRect(d) && Array.isArray(d.blocks), `district ${name(d)} is not of its shape`);
for (const m of LAMPS) want(num(m.mx) && num(m.mz), `lamp ${JSON.stringify(m)} is not { mx, mz }`);
for (const s of SIGNS) want(typeof s.id === 'string' && num(s.mx) && num(s.mz) && FACES.includes(s.face) && typeof s.text === 'string' && (s.pictogram === undefined || SIGN_KINDS.includes(s.pictogram)), `sign ${name(s)} is not of its shape`);
for (const s of STALLS) want(typeof s.id === 'string' && num(s.mx) && num(s.mz) && FACES.includes(s.face) && ['food', 'goods', 'artificer'].includes(s.kind) && num(s.w) && num(s.d), `stall ${name(s)} is not of its shape`);

// ids unique, in each list and across them
{
  const all = [...STREETS, ...SQUARES, ...BLOCKS, ...TERRACES, ...LOTS, ...LANES, ...SIGNS, ...STALLS].map((r) => r.id);
  want(new Set(all).size === all.length, `ids are not unique (${all.length - new Set(all).size} repeated)`);
  for (const [k, v] of Object.entries(LISTS)) if (v[0]?.id !== undefined) want(new Set(v.map((r) => r.id)).size === v.length, `${k}' ids are not unique`);
}

// SITES: the sixteen keys, the stub's fields and fixed values, the three kinds, within 6 of the table
const TABLE = { // DESIGN §1's numbers, as the wiring's stub held them
  gateSquare: [-16, 16, -48, -28], strip: [-11, 11, -152, -48], smithy: [11, 29, -100, -82], clockSquare: [-26, 26, -206, -152],
  northAvenue: [-5, 5, -306, -206], artificersSquare: [-104, -46, -204, -152], gearStreet: [-46, -26, -184, -174], bar: [40, 66, -234, -208],
  racecourse: [58, 134, -172, -36], r1: [-29, -11, -76, -58], r2: [11, 27, -128, -112], r3: [-26, -11, -152, -138], r4: [40, 56, -112, -96], garden: [-134, -92, -304, -256],
};
const TABLE_IN = { // the rects inside a site's, as the stub held them
  'bar.room': [40, 66, -220, -208], 'bar.vault': [42, 64, -233, -221], 'racecourse.stand': [58, 70, -124, -84],
};
const STUB_FIELDS = {
  southGate: ['x', 'z', 'opening', 'what'], gateSquare: ['what'], strip: ['carriageway', 'walk', 'what'], smithy: ['side', 'what'], clockSquare: ['what'],
  northAvenue: ['what'], northGate: ['x', 'z', 'opening', 'road', 'what'], artificersSquare: ['what'], gearStreet: ['what'], bar: ['name', 'room', 'vault'],
  racecourse: ['stand', 'oval'], r1: ['name', 'manner', 'what'], r2: ['name', 'manner', 'what'], r3: ['name', 'manner', 'what'], r4: ['name', 'manner', 'what'], garden: ['what'],
};
const LOT_SITES = ['smithy', 'bar', 'r1', 'r2', 'r3', 'r4', 'racecourse', 'garden'];
const OPEN_SITES = ['gateSquare', 'strip', 'clockSquare', 'artificersSquare', 'gearStreet', 'northAvenue'];
const GATE_SITES = ['southGate', 'northGate'];
want(siteKeys.length === 16 && [...LOT_SITES, ...OPEN_SITES, ...GATE_SITES].every((k) => k in SITES), `SITES' keys are ${siteKeys.join(', ')}`);
const moves = [];
for (const [k, s] of Object.entries(SITES)) {
  want(s.id === k && isRect(s) && isQuarter(s.district) && typeof s.name === 'string', `site ${k} is not { id, x0, x1, z0, z1, district, name }`);
  for (const f of STUB_FIELDS[k] ?? []) want(s[f] !== undefined, `site ${k} lost the stub's field ${f}`);
  if (TABLE[k]) {
    const [x0, x1, z0, z1] = TABLE[k];
    const d = { x0: s.x0 - x0, x1: s.x1 - x1, z0: s.z0 - z0, z1: s.z1 - z1 };
    want(Object.values(d).every((v) => Math.abs(v) <= 6 + EPS), `site ${k} is more than 6 from the table: ${JSON.stringify(d)}`);
    const moved = Object.entries(d).filter(([, v]) => Math.abs(v) > EPS).map(([e, v]) => `${e} ${v > 0 ? '+' : ''}${Math.round(v * 100) / 100}`);
    if (moved.length) moves.push(`${k} ${moved.join(' ')}`);
  }
}
for (const [path, [x0, x1, z0, z1]] of Object.entries(TABLE_IN)) {
  const [k, f] = path.split('.');
  const r = SITES[k][f];
  want(isRect(r) && within(r, SITES[k]), `${path} is not a rect inside its site`);
  const d = { x0: r.x0 - x0, x1: r.x1 - x1, z0: r.z0 - z0, z1: r.z1 - z1 };
  want(Object.values(d).every((v) => Math.abs(v) <= 6 + EPS), `${path} is more than 6 from the table: ${JSON.stringify(d)}`);
  const moved = Object.entries(d).filter(([, v]) => Math.abs(v) > EPS).map(([e, v]) => `${e} ${v > 0 ? '+' : ''}${Math.round(v * 100) / 100}`);
  if (moved.length) moves.push(`${path} ${moved.join(' ')}`);
}
{
  const o = SITES.racecourse.oval;
  want(o.trackWidth === 10 && o.straight === 60 && o.bendR === 27 && o.lap === 290 && Math.abs(o.x - 102) <= 6 && Math.abs(o.z + 104) <= 6, 'the oval changed shape or moved more than 6');
  const out = { x0: o.x - o.bendR - o.trackWidth / 2, x1: o.x + o.bendR + o.trackWidth / 2, z0: o.z - o.straight / 2 - o.bendR - o.trackWidth / 2, z1: o.z + o.straight / 2 + o.bendR + o.trackWidth / 2 };
  want(within(out, SITES.racecourse) && !overlaps(out, SITES.racecourse.stand), 'the oval (64 × 124 outside) is not inside the racecourse, clear of the stand');
  if (Math.abs(o.x - 102) > EPS) moves.push(`racecourse.oval x ${Math.round((o.x - 102) * 100) / 100}`);
}
want(SITES.strip.carriageway === 12 && SITES.strip.walk === 5 && SITES.strip.x1 - SITES.strip.x0 === 22, 'the Strip is not 12 + 5 + 5 = 22 wide');
want(SITES.smithy.side === 'east' && SITES.bar.name === 'The Dented Helm' && SITES.r1.name === 'The Merry Ladle' && SITES.r2.name === 'Quick Plate' && SITES.r3.name === 'The Juggling Goose' && SITES.r4.name === 'The Starting Post', 'a stub value (a name, the smithy’s side) changed');
want(['r1', 'r3'].every((k) => SITES[k].manner === 'lively') && ['r2', 'r4'].every((k) => SITES[k].manner === 'brisk'), 'a restaurant’s manner changed');
want(SITES.northGate.road.x === NORTH_ROAD.x && SITES.northGate.road.z === NORTH_ROAD.z, 'northGate.road is not NORTH_ROAD');
for (const k of LOT_SITES) {
  const s = SITES[k];
  want(s.kind === 'lot' && FACES.includes(s.face) && num(s.door?.mx) && num(s.door?.mz) && isRect(s.apron), `LOT site ${k} has no face, door and apron`);
}
for (const k of OPEN_SITES) want(SITES[k].kind === 'open' && SITES[k].face === undefined && SITES[k].door === undefined, `OPEN site ${k} has a face or a door`);
for (const k of GATE_SITES) {
  const s = SITES[k], g = LAND.GATES[k === 'southGate' ? 'south' : 'north'];
  want(s.kind === 'gate' && sameRect(s, { x0: g.x - g.width / 2, x1: g.x + g.width / 2, z0: g.z - LAND.WALL.thick / 2, z1: g.z + LAND.WALL.thick / 2 }) && s.x === g.x && s.z === g.z && s.opening === g.width, `GATE site ${k} is not the opening's rect`);
}

// ---------------------------------------------------------------------------------------------------------------
// the ground: inside the wall, tiled, nothing overlapping what it must not

const T2 = LAND.WALL.thick / 2;
const IN = { x0: CITY.x0 + T2, x1: CITY.x1 - T2, z0: CITY.z0 + T2, z1: CITY.z1 - T2 };
const WALK = [...STREETS, ...SQUARES];
const walkAt = (x, z) => WALK.find((w) => inRect(w, x, z)) ?? null;
const onWalk = (x, z) => walkAt(x, z) ?? WALK.find((w) => x >= w.x0 - EPS && x <= w.x1 + EPS && z >= w.z0 - EPS && z <= w.z1 + EPS) ?? null; // on the seam of two counts
const lotSiteRects = LOT_SITES.map((k) => SITES[k]);
const keepsOf = (k) => SITES[k].keep ?? [];
const KEEPS = [...keepsOf('gateSquare'), ...keepsOf('clockSquare'), ...keepsOf('artificersSquare'), ...keepsOf('northAvenue')];

for (const r of [...WALK, ...BLOCKS, ...TERRACES, ...LOTS, ...lotSiteRects, ...OPEN_SITES.map((k) => SITES[k]), ...KEEPS]) want(within(r, IN), `${name(r)} is not inside the wall`);
for (const p of [...LANES.flatMap((l) => [[l.ax, l.az], [l.bx, l.bz]]), ...LAMPS.map((m) => [m.mx, m.mz]), ...SIGNS.map((s) => [s.mx, s.mz]), ...STALLS.map((s) => [s.mx, s.mz])]) {
  want(p[0] > IN.x0 && p[0] < IN.x1 && p[1] > IN.z0 && p[1] < IN.z1, `a point (${p}) is not inside the wall`);
}
{
  const tiles = [...BLOCKS, ...WALK];
  let bad = 0;
  for (let i = 0; i < tiles.length; i++) for (let j = i + 1; j < tiles.length; j++) if (overlaps(tiles[i], tiles[j])) { bad++; if (bad < 4) want(false, `${tiles[i].id} overlaps ${tiles[j].id}`); }
  const sum = tiles.reduce((t, r) => t + area(r), 0);
  want(bad === 0 && Math.abs(sum - area(IN)) < 1e-3, `blocks, streets and squares do not tile the ground inside the wall (${sum.toFixed(3)} of ${area(IN).toFixed(3)})`);
  for (const k of LOT_SITES) want(BLOCKS.some((b) => b.site === k && sameRect(b, SITES[k])), `LOT site ${k} is not its own block`);
}
for (const r of [...LOTS, ...TERRACES, ...lotSiteRects]) for (const w of WALK) if (overlaps(r, w)) want(false, `${name(r)} overlaps ${w.id}`);
for (let i = 0; i < TERRACES.length; i++) for (let j = i + 1; j < TERRACES.length; j++) if (overlaps(TERRACES[i], TERRACES[j])) want(false, `terraces ${TERRACES[i].id} and ${TERRACES[j].id} overlap`);
for (let i = 0; i < lotSiteRects.length; i++) for (let j = i + 1; j < lotSiteRects.length; j++) if (overlaps(lotSiteRects[i], lotSiteRects[j])) want(false, `sites ${lotSiteRects[i].id} and ${lotSiteRects[j].id} overlap`);
const gateRects = GATE_SITES.map((k) => SITES[k]);
for (const t of TERRACES) {
  for (const s of lotSiteRects) if (rectGap(t, s) < 1.5 - EPS) want(false, `terrace ${t.id} is within 1.5 of ${s.id}`);
  for (const g of gateRects) want(rectGap(t, g) >= 1.5 - EPS, `terrace ${t.id} is within 1.5 of ${g.id}`);
  want(t.x0 >= IN.x0 + 1.5 - EPS && t.x1 <= IN.x1 - 1.5 + EPS && t.z0 >= IN.z0 + 1.5 - EPS && t.z1 <= IN.z1 - 1.5 + EPS, `terrace ${t.id} is within 1.5 of the wall`);
  for (const k of KEEPS) if (overlaps(t, k)) want(false, `terrace ${t.id} overlaps a keep`);
}
for (const k of OPEN_SITES) {
  const w = WALK.find((x) => x.id === k);
  want(w && sameRect(w, SITES[k]), `OPEN site ${k}'s rect is not its street's or square's`);
}
// a lot's whole front, and a LOT site's door, on a street or square
const frontSamples = (r, face) => {
  const out = [];
  const horiz = face === 'n' || face === 's';
  const lo = horiz ? r.x0 : r.z0, hi = horiz ? r.x1 : r.z1;
  const at = face === 'n' ? r.z0 - 0.05 : face === 's' ? r.z1 + 0.05 : face === 'w' ? r.x0 - 0.05 : r.x1 + 0.05;
  for (let t = lo + 0.1; t < hi - 0.05; t += 0.25) out.push(horiz ? [t, at] : [at, t]);
  out.push(horiz ? [hi - 0.1, at] : [at, hi - 0.1]);
  return out;
};
for (const l of LOTS) want(frontSamples(l, l.face).every(([x, z]) => walkAt(x, z)), `lot ${l.id}'s front is not all on a street or square`);
const outward = { n: [0, -1], s: [0, 1], e: [1, 0], w: [-1, 0] };
for (const k of LOT_SITES) {
  const s = SITES[k], d = s.door;
  const onEdge = s.face === 'n' ? Math.abs(d.mz - s.z0) < EPS : s.face === 's' ? Math.abs(d.mz - s.z1) < EPS : s.face === 'w' ? Math.abs(d.mx - s.x0) < EPS : Math.abs(d.mx - s.x1) < EPS;
  const along = s.face === 'n' || s.face === 's' ? d.mx > s.x0 && d.mx < s.x1 : d.mz > s.z0 && d.mz < s.z1;
  const [ox, oz] = outward[s.face];
  want(onEdge && along && walkAt(d.mx + ox * 0.05, d.mz + oz * 0.05), `${k}'s door is not on its ${s.face} edge, on a street or square`);
  want(within(s.apron, { x0: s.x0 - 4.01, x1: s.x1 + 4.01, z0: s.z0 - 4.01, z1: s.z1 + 4.01 }) && !overlaps(s.apron, s), `${k}'s apron is not the street before its door`);
}
// widths
for (const s of STREETS) {
  const w = Math.min(s.x1 - s.x0, s.z1 - s.z0);
  want(w >= 8 - EPS, `street ${s.id} is ${w} wide (a lane is at least 8)`);
  if (s.ride) want(w >= 10 - EPS, `ride street ${s.id} is ${w} wide (at least 10)`);
  want((s.kind === 'lane') === (w < 10) || s.kind === 'strip' || s.kind === 'avenue', `street ${s.id} is a ${s.kind} ${w} wide`);
}
for (const b of BLOCKS) if (b.kind === 'houses') want(Math.max(b.x1 - b.x0, b.z1 - b.z0) <= 64 + EPS, `housing block ${b.id} is over 64 across`);

// terraces and lots, by city-shapes.md's rules
const lotById = new Map(LOTS.map((l) => [l.id, l]));
const terraceById = new Map(TERRACES.map((t) => [t.id, t]));
const blockById = new Map(BLOCKS.map((b) => [b.id, b]));
const eaveOf = (s) => 3.4 + 3.0 * (s - 1);
for (const t of TERRACES) {
  const lots = t.lots.map((id) => lotById.get(id));
  want(lots.every((l) => l && l.terrace === t.id && l.block === t.block && l.face === t.face && l.district === t.district), `terrace ${t.id}'s lots are not its own`);
  if (!lots.every(Boolean)) continue;
  const b = blockById.get(t.block);
  want(b && b.kind === 'houses' && within(t, b) && t.district === b.district, `terrace ${t.id} is not inside its housing block`);
  want(Math.abs(t.eave - eaveOf(Math.min(...lots.map((l) => l.storeys)))) < 1e-6 && Math.abs(t.top - eaveOf(Math.max(...lots.map((l) => l.storeys))) - 4.6) < 1e-6, `terrace ${t.id}'s eave / top are not the sums`);
  const horiz = t.face === 'n' || t.face === 's';
  const sorted = [...lots].sort((p, q) => (horiz ? p.x0 - q.x0 : p.z0 - q.z0));
  want(sorted.every((l, i) => i === 0 || Math.abs((horiz ? l.x0 : l.z0) - (horiz ? sorted[i - 1].x1 : sorted[i - 1].z1)) < 1e-6), `terrace ${t.id}'s lots are not one unbroken row`);
  want(Math.abs(Math.min(...lots.map((l) => l.x0)) - t.x0) < EPS && Math.abs(Math.max(...lots.map((l) => l.x1)) - t.x1) < EPS && Math.abs(Math.min(...lots.map((l) => l.z0)) - t.z0) < EPS && Math.abs(Math.max(...lots.map((l) => l.z1)) - t.z1) < EPS, `terrace ${t.id} is not its lots' rect`);
  const [ox, oz] = outward[t.face];
  const front = horiz ? [(t.x0 + t.x1) / 2, t.face === 'n' ? t.z0 : t.z1] : [t.face === 'w' ? t.x0 : t.x1, (t.z0 + t.z1) / 2];
  want(t.arcade === (walkAt(front[0] + ox * 0.05, front[1] + oz * 0.05)?.id === 'strip'), `terrace ${t.id}: arcade is not "its front is on the Strip"`);
  sorted.forEach((l, i) => {
    const low = sorted[i - 1], high = sorted[i + 1];
    const bareLow = !low || low.storeys < l.storeys, bareHigh = !high || high.storeys < l.storeys;
    // a man in the street facing the front: facing 'n' (he looks south) or 'e' (he looks west), his right is the low side
    const [right, left] = l.face === 'n' || l.face === 'e' ? [bareLow, bareHigh] : [bareHigh, bareLow];
    want(l.bareRight === right && l.bareLeft === left, `lot ${l.id}'s bareLeft / bareRight are wrong`);
  });
}
for (const l of LOTS) {
  const horiz = l.face === 'n' || l.face === 's';
  const w = horiz ? l.x1 - l.x0 : l.z1 - l.z0, d = horiz ? l.z1 - l.z0 : l.x1 - l.x0;
  want(Math.abs(w - l.w) < 1e-3 && Math.abs(d - l.d) < 1e-3, `lot ${l.id}'s w / d are not its rect`);
  want(w >= 6 - 1e-3 && w <= 9 + 1e-3 && d >= 9 - 1e-3 && d <= 12 + 1e-3, `lot ${l.id} is ${w.toFixed(2)} × ${d.toFixed(2)} (6–9 wide, 9–12 deep)`);
  want(terraceById.get(l.terrace)?.lots.includes(l.id), `lot ${l.id} is not in its terrace's list`);
  want((l.kind === 'house') === (l.sign === undefined), `lot ${l.id}: a ${l.kind} ${l.sign ? 'with' : 'without'} a sign`);
}
for (const d of DISTRICTS) for (const id of d.blocks) want(blockById.get(id)?.district === d.id, `district ${d.id} lists ${id}, which is not its`);
want(BLOCKS.every((b) => DISTRICTS.filter((d) => d.blocks.includes(b.id)).length === 1), 'a block is not in exactly one district');
for (const d of DISTRICTS) for (const id of d.blocks) want(within(blockById.get(id), d), `district ${d.id}'s rect does not hold its block ${id}`);
for (const k of siteKeys) if (blockById.size && BLOCKS.find((b) => b.site === k)) want(BLOCKS.find((b) => b.site === k).district === SITES[k].district, `site ${k}'s district is not its block's`);

// ---------------------------------------------------------------------------------------------------------------
// counts

const frontOn = (l) => {
  const [ox, oz] = outward[l.face];
  const horiz = l.face === 'n' || l.face === 's';
  const x = horiz ? (l.x0 + l.x1) / 2 : l.face === 'w' ? l.x0 : l.x1;
  const z = horiz ? (l.face === 'n' ? l.z0 : l.z1) : (l.z0 + l.z1) / 2;
  return walkAt(x + ox * 0.05, z + oz * 0.05)?.id;
};
const twos = LOTS.filter((l) => l.storeys === 2).length;
const shops = LOTS.filter((l) => l.kind === 'shop');
const STRIP_STREETS = new Set(['strip', 'westStreetN', 'westStreetS', 'eastStreet', 'crossStreet', 'smithLaneW', 'smithLaneE', 'gateStreet', 'gateSquare']);
const stripShops = shops.filter((l) => STRIP_STREETS.has(frontOn(l))).length;
const onStrip = shops.filter((l) => frontOn(l) === 'strip').length;
want(LOTS.length >= 380 && LOTS.length <= 450, `${LOTS.length} lots (380–450)`);
want(twos / LOTS.length >= 0.45 && twos / LOTS.length <= 0.65, `${(100 * twos / LOTS.length).toFixed(1)}% of lots 2-storey (45–65%)`);
want(stripShops >= 40, `${stripShops} shops on the Strip's streets (at least 40)`);
want(LOTS.filter((l) => frontOn(l) === 'strip').every((l) => l.kind === 'shop'), 'a lot on the Strip is not a shop');
want(LOTS.filter((l) => frontOn(l) === 'artificersSquare').every((l) => l.kind === 'workshop') && LOTS.some((l) => l.kind === 'workshop'), 'the lots about the Artificers’ Square are not workshops');
want(TERRACES.length <= 330, `${TERRACES.length} terraces (at most 330)`);

// stalls
const stallRect = (s) => (s.face === 'e' || s.face === 'w' ? { x0: s.mx - s.d / 2, x1: s.mx + s.d / 2, z0: s.mz - s.w / 2, z1: s.mz + s.w / 2 } : { x0: s.mx - s.w / 2, x1: s.mx + s.w / 2, z0: s.mz - s.d / 2, z1: s.mz + s.d / 2 });
want(P.stallRect && STALLS.every((s) => sameRect(P.stallRect(s), stallRect(s))), 'plan.js stallRect is not the footprint');
const stripStalls = STALLS.filter((s) => s.kind !== 'artificer');
const food = stripStalls.filter((s) => s.kind === 'food');
const goods = stripStalls.filter((s) => s.kind === 'goods');
const art = STALLS.filter((s) => s.kind === 'artificer');
const S = SITES.strip, mid = (S.z0 + S.z1) / 2;
want(stripStalls.length >= 22 && stripStalls.every((s) => within(stallRect(s), S)), `${stripStalls.length} stalls down the Strip (at least 22, all on it)`);
want(food.length >= 14 && goods.length >= 6, `${food.length} food and ${goods.length} goods stalls (at least 14 and 6)`);
want(food.length && goods.length && Math.max(...food.map((s) => Math.abs(s.mz - mid))) <= Math.min(...goods.map((s) => Math.abs(s.mz - mid))) + EPS, 'the food stalls are not toward the middle and the goods at the ends');
want(art.length >= 8 && art.every((s) => within(stallRect(s), SITES.artificersSquare)), `${art.length} artificer stalls round the Artificers' Square (8)`);
for (const s of stripStalls) {
  const r = stallRect(s);
  want(r.x0 >= 3 - EPS || r.x1 <= -3 + EPS, `stall ${s.id} stands in the carriageway's middle 6`);
  want(r.x0 >= -6 - EPS && r.x1 <= 6 + EPS, `stall ${s.id} is not on the carriageway (at its curb)`);
  want(s.face === (s.mx < 0 ? 'e' : 'w'), `stall ${s.id} does not face the middle`);
}
for (let i = 0; i < STALLS.length; i++) for (let j = i + 1; j < STALLS.length; j++) if (overlaps(stallRect(STALLS[i]), stallRect(STALLS[j]))) want(false, `stalls ${STALLS[i].id} and ${STALLS[j].id} overlap`);

// ---------------------------------------------------------------------------------------------------------------
// lanes

const band = (l) => ({ x0: Math.min(l.ax, l.bx) - l.half, x1: Math.max(l.ax, l.bx) + l.half, z0: Math.min(l.az, l.bz) - l.half, z1: Math.max(l.az, l.bz) + l.half });
const wallRects = LAND.wallRectsMap().map((r) => ({ x0: r.x - r.halfX, x1: r.x + r.halfX, z0: r.z - r.halfZ, z1: r.z + r.halfZ }));
const len = (l) => Math.hypot(l.bx - l.ax, l.bz - l.az);
let laneLen = 0, stripLen = 0;
for (const l of LANES) {
  want((Math.abs(l.ax - l.bx) < EPS || Math.abs(l.az - l.bz) < EPS) && len(l) > EPS, `lane ${l.id} is not a straight north–south or east–west line`);
  for (let t = 0; t <= 1.0001; t += Math.min(1, 0.5 / Math.max(len(l), 0.5))) if (!onWalk(l.ax + (l.bx - l.ax) * t, l.az + (l.bz - l.az) * t)) { want(false, `lane ${l.id} leaves the streets and squares`); break; }
  const b = band(l);
  for (const t of TERRACES) if (rectGap(b, t) < 0.6 - EPS) want(false, `lane ${l.id}'s band is within 0.6 of terrace ${t.id}`);
  for (const s of lotSiteRects) if (rectGap(b, s) < 0.6 - EPS) want(false, `lane ${l.id}'s band is within 0.6 of site ${s.id}`);
  for (const w of wallRects) if (rectGap(b, w) < 0.6 - EPS) want(false, `lane ${l.id}'s band is within 0.6 of the wall`);
  for (const t of WALL.towers) if (distToRect(b, t.mx, t.mz) < t.r + 0.6 - EPS) want(false, `lane ${l.id}'s band is within 0.6 of a tower at ${t.mx}, ${t.mz}`);
  for (const k of KEEPS) if (rectGap(b, k) <= EPS) want(false, `lane ${l.id}'s band touches a keep`);
  laneLen += len(l);
  if (l.busy === 4) stripLen += len(l);
}
want(LANES.every((l) => l.busy === onWalk((l.ax + l.bx) / 2, (l.az + l.bz) / 2)?.busy), 'a lane’s busy is not its street’s or square’s');
want(LANES.some((l) => l.busy === 4) && LANES.some((l) => l.busy === 2) && LANES.some((l) => l.busy === 1), 'the lanes are not busy 4, 2 and 1');
{
  const key = (x, z) => `${Math.round(x * 1000)},${Math.round(z * 1000)}`;
  const at = new Map();
  for (const l of LANES) for (const [e, x, z] of [['a', l.ax, l.az], ['b', l.bx, l.bz]]) { const k = key(x, z); if (!at.has(k)) at.set(k, []); at.get(k).push([l.id, e]); }
  const byId = new Map(LANES.map((l) => [l.id, l]));
  let linkFaults = 0;
  for (const l of LANES) for (const [e, x, z] of [['a', l.ax, l.az], ['b', l.bx, l.bz]]) {
    const expect = at.get(key(x, z)).filter(([id]) => id !== l.id).map(([id]) => id).sort().join();
    if ([...l.links[e]].sort().join() !== expect || l.links[e].some((id) => !byId.has(id))) linkFaults++;
  }
  want(linkFaults === 0, `${linkFaults} lane ends whose links are not exactly the lanes that share that end`);
  // one connected piece
  const seen = new Set([LANES[0]?.id]);
  const stack = [LANES[0]];
  while (stack.length) { const l = stack.pop(); for (const id of [...l.links.a, ...l.links.b]) if (!seen.has(id)) { seen.add(id); stack.push(byId.get(id)); } }
  want(seen.size === LANES.length, `the lane graph is not one piece (${seen.size} of ${LANES.length} reached from the first)`);
  // nothing crosses the racecourse or enters a LOT site (the bands' clearance proves it; and no lane passes over one)
  for (const l of LANES) for (const s of lotSiteRects) if (overlaps(band(l), s)) want(false, `lane ${l.id} enters ${s.id}`);
}
const bands = LANES.map(band);
for (const s of STALLS) {
  const r = stallRect(s);
  want(bands.every((b) => rectGap(b, r) >= 0.3 - EPS), `stall ${s.id} is within 0.3 of a lane's band`);
  want(KEEPS.every((k) => !overlaps(k, r)), `stall ${s.id} stands in a keep`);
  want(lotSiteRects.every((x) => !overlaps(x.apron, r)), `stall ${s.id} stands before a door`);
  want(walkAt(s.mx, s.mz) && [[r.x0 + 0.01, r.z0 + 0.01], [r.x1 - 0.01, r.z1 - 0.01], [r.x0 + 0.01, r.z1 - 0.01], [r.x1 - 0.01, r.z0 + 0.01]].every(([x, z]) => walkAt(x, z)), `stall ${s.id} is not on a street or square`);
}

// ---------------------------------------------------------------------------------------------------------------
// keeps

const SG = LAND.GATES.south, NG = LAND.GATES.north;
const passages = [
  { x0: SG.x - SG.width / 2, x1: SG.x + SG.width / 2, z0: SITES.gateSquare.z0, z1: SG.z + T2 },
  { x0: NG.x - NG.width / 2, x1: NG.x + NG.width / 2, z0: NG.z - T2, z1: SITES.northAvenue.z1 },
];
for (const k of ['gateSquare', 'clockSquare', 'artificersSquare', 'northAvenue']) {
  const ks = SITES[k].keep;
  want(Array.isArray(ks) && ks.length > 0 && ks.every(isRect), `${k} has no keep`);
  for (const r of ks ?? []) {
    want(within(r, SITES[k]), `a keep of ${k} is not inside its rect`);
    for (const p of passages) want(!overlaps(r, p), `a keep of ${k} lies in a gate's passage`);
    for (const m of LAMPS) if (distToRect(r, m.mx, m.mz) < 0.3) want(false, `a lamp (${m.mx}, ${m.mz}) stands in a keep of ${k}`);
    for (const s of SIGNS) if (distToRect(r, s.mx, s.mz) < 0.3) want(false, `sign ${s.id} stands in a keep of ${k}`);
  }
}
for (const k of ['strip', 'gearStreet']) want(SITES[k].keep === undefined, `${k} has a keep (only the squares and the avenue)`);
{
  const gs = SITES.gateSquare.keep ?? [];
  const guard = (r) => r.x1 - r.x0 >= 1.5 && r.z1 - r.z0 >= 1.5 && r.z1 >= SITES.gateSquare.z1 - 2.5;
  want(gs.some((r) => r.x1 <= SG.x - SG.width / 2 && guard(r)) && gs.some((r) => r.x0 >= SG.x + SG.width / 2 && guard(r)), 'Gate Square’s keep has no ground for a guard either side of the South Gate’s line at its south edge');
  const na = SITES.northAvenue.keep ?? [];
  const post = (r) => Math.min(r.x1 - r.x0, r.z1 - r.z0) >= 2 - EPS && Math.max(r.x1 - r.x0, r.z1 - r.z0) >= 3 - EPS && r.z0 >= IN.z0 && r.z0 <= IN.z0 + 3;
  want(na.some((r) => r.x1 <= NG.x - NG.width / 2 && post(r)) && na.some((r) => r.x0 >= NG.x + NG.width / 2 && post(r)), 'North Avenue’s keep is not about 2 × 3 either side of the gate’s line at its north end');
  for (const r of [...gs, ...na]) for (const t of WALL.towers) want(distToRect(r, t.mx, t.mz) >= t.r - EPS, 'a gate keep runs into a tower');
  const big = (k, w, d) => (SITES[k].keep ?? []).some((r) => r.x1 - r.x0 >= w && r.z1 - r.z0 >= d);
  want(big('clockSquare', 24, 24) && big('artificersSquare', 30, 30), 'the squares’ keeps are too small for the clock tower and fountain, or the stage and its benches');
}

// ---------------------------------------------------------------------------------------------------------------
// lamps and signs

const doors = LOT_SITES.map((k) => SITES[k].door);
const towerAt = (x, z, m) => WALL.towers.some((t) => Math.hypot(t.mx - x, t.mz - z) < t.r + m);
const inPassage = (x, z) => passages.some((p) => inRect(p, x, z));
for (const m of LAMPS) {
  const at = `lamp (${m.mx}, ${m.mz})`;
  want(walkAt(m.mx, m.mz), `${at} is not on a street or square`);
  want(bands.every((b) => distToRect(b, m.mx, m.mz) >= 0.25 - EPS), `${at} is within 0.25 of a lane's band`);
  want(doors.every((d) => Math.hypot(d.mx - m.mx, d.mz - m.mz) >= 2.5 - EPS) && lotSiteRects.every((s) => !inRect(s.apron, m.mx, m.mz)), `${at} stands before a door`);
  want(STALLS.every((s) => distToRect(stallRect(s), m.mx, m.mz) >= 0.6 - EPS), `${at} is within 0.6 of a stall`);
  want(!towerAt(m.mx, m.mz, 0.6), `${at} is in a tower`);
  want(!inPassage(m.mx, m.mz), `${at} stands in a gate's passage`);
}
// about every 16 along the streets (and round the squares' edges)
const streetLen = STREETS.reduce((t, s) => t + Math.max(s.x1 - s.x0, s.z1 - s.z0), 0) + SQUARES.reduce((t, q) => t + 2 * (q.x1 - q.x0 + q.z1 - q.z0), 0);
const lampEvery = streetLen / LAMPS.length;
want(lampEvery <= 20, `${LAMPS.length} lamps for ${streetLen.toFixed(0)} of streets and square edges: one every ${lampEvery.toFixed(1)} (about every 16)`);
for (const s of STREETS) {
  const L = Math.max(s.x1 - s.x0, s.z1 - s.z0);
  if (L >= 40) want(LAMPS.filter((m) => inRect(s, m.mx, m.mz)).length >= Math.floor(L / 16) - 1, `street ${s.id} (${L.toFixed(0)} long) has too few lamps`);
}
for (const s of SIGNS) {
  want(walkAt(s.mx, s.mz) && !inPassage(s.mx, s.mz), `sign ${s.id} is not on a street or square, out of the gates' passages`);
  want(bands.every((b) => distToRect(b, s.mx, s.mz) >= 0.5 - EPS), `sign ${s.id} is within 0.5 of a lane's band`);
  want(STALLS.every((t) => distToRect(stallRect(t), s.mx, s.mz) >= 0.6) && !towerAt(s.mx, s.mz, 0.6), `sign ${s.id} is in a stall or a tower`);
  want(lotSiteRects.every((x) => !inRect(x.apron, s.mx, s.mz)) && LAMPS.every((m) => Math.hypot(m.mx - s.mx, m.mz - s.mz) >= 1.2), `sign ${s.id} stands before a door or by a lamp`);
}
{
  const near = (x, z, r) => SIGNS.some((s) => Math.hypot(s.mx - x, s.mz - z) <= r);
  want(near(0, SITES.gateSquare.z1, 25) && near(0, SITES.northAvenue.z0, 12), 'no sign at both gates');
  want(!SIGNS.some((s) => s.id.startsWith('sign-strip-') || /\bthe strip\b/i.test(s.text)), 'the market still has a Strip sign');
  const A = SITES.artificersSquare, RC = SITES.racecourse, B = SITES.bar;
  want(SIGNS.some((s) => distToRect(A, s.mx, s.mz) <= 2), 'no sign at the Artificers’ Square');
  want(near(RC.door.mx, RC.door.mz, 8), 'no sign by the racecourse’s gate');
  want(near(B.door.mx, B.door.mz, 6), 'no sign by the bar’s door');
}

// ---------------------------------------------------------------------------------------------------------------
// the floods, on a 0.5 grid: walking from the South Gate, and riding

const G = 0.5;
const X0 = IN.x0 - 3, Z0 = IN.z0 - 3;
const NX = Math.ceil((IN.x1 - IN.x0 + 6) / G), NZ = Math.ceil((IN.z1 - IN.z0 + 6) / G);
const cx = (i) => X0 + (i + 0.5) * G, cz = (j) => Z0 + (j + 0.5) * G;
const fill = (grid, r, v = 1) => {
  const i0 = Math.max(0, Math.ceil((r.x0 - X0) / G - 0.5)), i1 = Math.min(NX - 1, Math.floor((r.x1 - X0) / G - 0.5));
  const j0 = Math.max(0, Math.ceil((r.z0 - Z0) / G - 0.5)), j1 = Math.min(NZ - 1, Math.floor((r.z1 - Z0) / G - 0.5));
  for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) grid[j * NX + i] = v;
};
const fillDisc = (grid, x, z, r, v = 1) => fill(grid, { x0: x - r, x1: x + r, z0: z - r, z1: z + r }, v) && 0;
const solid = new Uint8Array(NX * NZ);
for (const k of KEEPS) fill(solid, k);
for (const s of STALLS) fill(solid, stallRect(s));
for (const t of WALL.towers) { for (let j = Math.max(0, Math.floor((t.mz - t.r - Z0) / G)); j <= Math.min(NZ - 1, Math.ceil((t.mz + t.r - Z0) / G)); j++) for (let i = Math.max(0, Math.floor((t.mx - t.r - X0) / G)); i <= Math.min(NX - 1, Math.ceil((t.mx + t.r - X0) / G)); i++) if (Math.hypot(cx(i) - t.mx, cz(j) - t.mz) < t.r) solid[j * NX + i] = 1; }
for (const m of LAMPS) fillDisc(solid, m.mx, m.mz, 0.2);
for (const s of SIGNS) fillDisc(solid, s.mx, s.mz, 0.3);
const flood = (open, start) => {
  const seen = new Uint8Array(NX * NZ);
  const si = Math.floor((start[0] - X0) / G), sj = Math.floor((start[1] - Z0) / G);
  if (!open[sj * NX + si]) return seen;
  const q = [sj * NX + si];
  seen[q[0]] = 1;
  while (q.length) {
    const c = q.pop();
    const i = c % NX, j = (c - i) / NX;
    for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const ni = i + di, nj = j + dj;
      if (ni < 0 || nj < 0 || ni >= NX || nj >= NZ) continue;
      const n = nj * NX + ni;
      if (!seen[n] && open[n]) { seen[n] = 1; q.push(n); }
    }
  }
  return seen;
};
const reachedNear = (seen, test) => { for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) if (seen[j * NX + i] && test(cx(i), cz(j))) return true; return false; };
// walking
const walkOpen = new Uint8Array(NX * NZ);
for (const w of [...WALK, ...gateRects]) fill(walkOpen, w);
for (let c = 0; c < walkOpen.length; c++) if (solid[c]) walkOpen[c] = 0;
const walked = flood(walkOpen, [0, LAND.GATES.south.z - 0.3]);
want(reachedNear(walked, (x, z) => inRect(SITES.northGate, x, z)), 'walking from the South Gate does not reach the North Gate');
for (const k of LOT_SITES) want(reachedNear(walked, (x, z) => Math.hypot(x - SITES[k].door.mx, z - SITES[k].door.mz) <= 0.75), `walking from the South Gate does not reach ${k}'s door`);
for (const s of STALLS) want(reachedNear(walked, (x, z) => distToRect(stallRect(s), x, z) <= 0.75), `walking from the South Gate does not reach stall ${s.id}`);
// riding: ride streets (the Strip's carriageway only), the ride squares and the gates; the horse 1.4 clear each side
const rideOpen = new Uint8Array(NX * NZ);
for (const s of STREETS) if (s.ride) fill(rideOpen, s.id === 'strip' ? { ...s, x0: -SITES.strip.carriageway / 2, x1: SITES.strip.carriageway / 2 } : s);
for (const q of SQUARES) if (q.ride) fill(rideOpen, q);
for (const g of gateRects) fill(rideOpen, g);
for (let c = 0; c < rideOpen.length; c++) if (solid[c]) rideOpen[c] = 0;
const HORSE = 1.4;
const offs = [];
for (let dj = -4; dj <= 4; dj++) for (let di = -4; di <= 4; di++) if (Math.hypot(di * G, dj * G) <= HORSE + 1e-9) offs.push([di, dj]);
const horseOk = new Uint8Array(NX * NZ);
for (let j = 4; j < NZ - 4; j++) for (let i = 4; i < NX - 4; i++) {
  if (!rideOpen[j * NX + i]) continue;
  let ok = 1;
  for (const [di, dj] of offs) if (!rideOpen[(j + dj) * NX + i + di]) { ok = 0; break; }
  horseOk[j * NX + i] = ok;
}
const ridden = flood(horseOk, [0, LAND.GATES.south.z - 1.0]);
want(ridden.some(Boolean), 'a horse cannot stand in the South Gate');
want(reachedNear(ridden, (x, z) => inRect(SITES.northGate, x, z)), 'she cannot be ridden from the South Gate to the North Gate');
want(reachedNear(ridden, (x, z) => Math.hypot(x - SITES.racecourse.door.mx, z - SITES.racecourse.door.mz) <= 2.0), 'she cannot be ridden from the South Gate to the racecourse’s gate');
const minRide = Math.min(...STREETS.filter((s) => s.ride).map((s) => Math.min(s.x1 - s.x0, s.z1 - s.z0)));
want(minRide - 2 * HORSE >= 6, `the narrowest ride street (${minRide}) leaves less than a 6 turn for her centre`);

// ---------------------------------------------------------------------------------------------------------------
// the wall

{
  for (const [i, w] of wallRects.entries()) {
    const mine = WALL.runs.filter((r) => within(r, w, 1e-3));
    const sum = mine.reduce((t, r) => t + area(r), 0);
    want(Math.abs(sum - area(w)) < 1e-2, `wall rect ${i} is not covered by its runs (${sum.toFixed(2)} of ${area(w).toFixed(2)})`);
    for (let a = 0; a < mine.length; a++) for (let b = a + 1; b < mine.length; b++) want(!overlaps(mine[a], mine[b]), `wall runs overlap in rect ${i}`);
  }
  want(Math.abs(WALL.runs.reduce((t, r) => t + area(r), 0) - wallRects.reduce((t, r) => t + area(r), 0)) < 1e-2 && WALL.runs.every((r) => wallRects.some((w) => within(r, w, 1e-3))), 'the wall runs are not exactly wallRectsMap()’s six rects');
  const corners = [[CITY.x0, CITY.z0], [CITY.x1, CITY.z0], [CITY.x0, CITY.z1], [CITY.x1, CITY.z1]];
  want(corners.every(([x, z]) => WALL.towers.some((t) => Math.hypot(t.mx - x, t.mz - z) < 0.01)), 'a corner of the wall has no tower');
  for (const g of [SG, NG]) for (const s of [-1, 1]) want(WALL.towers.some((t) => Math.abs(t.mz - g.z) < 0.01 && Math.abs(t.mx - (g.x + s * (g.width / 2 + t.r))) < 0.01), `the gate at z ${g.z} is not flanked by a tower on its ${s < 0 ? 'west' : 'east'}`);
  // along each wall line, no gap between towers longer than 70 (about every 56), the gate's opening counted as a tower
  const lines = [[(t) => Math.abs(t.mz - CITY.z1) < 0.01, 'mx'], [(t) => Math.abs(t.mz - CITY.z0) < 0.01, 'mx'], [(t) => Math.abs(t.mx - CITY.x0) < 0.01, 'mz'], [(t) => Math.abs(t.mx - CITY.x1) < 0.01, 'mz']];
  for (const [on, k] of lines) {
    const at = WALL.towers.filter(on).map((t) => t[k]).sort((a, b) => a - b);
    const gaps = at.slice(1).map((v, i) => v - at[i]).filter((d) => d > 12.01); // the two at a gate stand 12 apart
    want(at.length >= 3 && gaps.every((d) => d <= 70), `towers along a wall stand ${gaps.map((d) => d.toFixed(1)).join(', ')} apart (about every 56)`);
  }
}

// ---------------------------------------------------------------------------------------------------------------
// words

for (const s of SIGNS) { const f = checkLine(s.text); want(f.length === 0, `sign ${s.id}: "${s.text}" — ${f.join('; ')}`); }
for (const [k, s] of Object.entries(SITES)) { const f = checkLine(s.name); want(f.length === 0, `site ${k}'s name "${s.name}" — ${f.join('; ')}`); }
for (const d of DISTRICTS) { const f = checkLine(d.name); want(f.length === 0, `district ${d.id}'s name "${d.name}" — ${f.join('; ')}`); }
want([...SIGNS.map((s) => s.text), ...Object.values(SITES).map((s) => s.name), ...DISTRICTS.map((d) => d.name)].every((t) => !/martia/i.test(t)), 'a sign or a name writes the city’s name (it is CONFIG.realm.city)');

// ---------------------------------------------------------------------------------------------------------------
// determinism

const hash = (v) => createHash('sha256').update(JSON.stringify(v)).digest('hex').slice(0, 16);
const tB0 = performance.now();
const h1 = hash(P.buildPlan());
const tB1 = performance.now();
const h2 = hash(P.buildPlan());
want(h1 === h2 && h1 === hash(PLAN), `the plan built twice hashes ${h1} and ${h2} (the module's ${hash(PLAN)})`);

// ---------------------------------------------------------------------------------------------------------------
// the drawing

const svgAt = process.argv.indexOf('--svg');
if (svgAt > 0 && process.argv[svgAt + 1]) writeFileSync(process.argv[svgAt + 1], drawing());

function drawing() {
  const k = 3.2, M = 46;
  const W = (CITY.x1 - CITY.x0) * k + 2 * M, H = (CITY.z1 - CITY.z0) * k + 2 * M + 60;
  const X = (x) => (M + (x - CITY.x0) * k).toFixed(1), Z = (z) => (M + (z - CITY.z0) * k).toFixed(1);
  const R = (r, style) => `<rect x="${X(r.x0)}" y="${Z(r.z0)}" width="${((r.x1 - r.x0) * k).toFixed(1)}" height="${((r.z1 - r.z0) * k).toFixed(1)}" ${style}/>`;
  const T = (x, z, text, size = 9, style = '') => `<text x="${X(x)}" y="${Z(z)}" font-size="${size}" text-anchor="middle" dominant-baseline="middle" font-family="Georgia, serif" ${style}>${text.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</text>`;
  const out = [];
  out.push(`<svg xmlns="http://www.w3.org/2000/svg" width="${W.toFixed(0)}" height="${H.toFixed(0)}" viewBox="0 0 ${W.toFixed(0)} ${H.toFixed(0)}">`);
  out.push('<defs><pattern id="hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="6" stroke="#c0392b" stroke-width="1.4"/></pattern></defs>');
  out.push(`<rect width="100%" height="100%" fill="#f6f3ea"/>`);
  for (const b of BLOCKS) out.push(R(b, `fill="${{ houses: '#e7dfc9', site: '#f3d69b', garden: '#b8d6a0', course: '#ddd2a8' }[b.kind]}" stroke="#b9ae92" stroke-width="0.5"`));
  for (const s of STREETS) out.push(R(s, `fill="${s.kind === 'strip' ? '#cfc6b4' : s.ride ? '#d3cdc2' : '#dcd8cf'}" stroke="none"`));
  for (const q of SQUARES) out.push(R(q, 'fill="#e3dccd" stroke="#a89f8a" stroke-width="0.6"'));
  out.push(R({ x0: -6, x1: 6, z0: SITES.strip.z0, z1: SITES.strip.z1 }, 'fill="#bdb3a0"'));
  const o = SITES.racecourse.oval;
  out.push(`<rect x="${X(o.x - o.bendR - 5)}" y="${Z(o.z - o.straight / 2 - o.bendR - 5)}" width="${(64 * k).toFixed(1)}" height="${(124 * k).toFixed(1)}" rx="${(32 * k).toFixed(1)}" fill="none" stroke="#a8925e" stroke-width="${(10 * k).toFixed(1)}" opacity="0.45"/>`);
  out.push(R(SITES.racecourse.stand, 'fill="#c9a86a" stroke="#8a6d3b" stroke-width="0.6"'));
  out.push(R(SITES.bar.vault, 'fill="#e1bf7c" stroke="#8a6d3b" stroke-width="0.4" stroke-dasharray="2 2"'));
  for (const l of LOTS) out.push(R(l, `fill="${l.storeys === 3 ? '#6d83a0' : '#a9bdd2'}" stroke="${l.kind === 'shop' ? '#c0641d' : l.kind === 'workshop' ? '#6b4a2b' : '#58667a'}" stroke-width="${l.kind === 'house' ? 0.5 : 1.1}"`));
  for (const t of TERRACES) {
    out.push(R(t, 'fill="none" stroke="#2d3540" stroke-width="0.9"'));
    if (t.arcade) {
      const x = t.face === 'e' ? t.x1 + 0.5 : t.x0 - 0.5;
      out.push(`<line x1="${X(x)}" y1="${Z(t.z0)}" x2="${X(x)}" y2="${Z(t.z1)}" stroke="#7a5230" stroke-width="2" stroke-dasharray="3 2"/>`);
    }
  }
  for (const k2 of LOT_SITES) {
    const s = SITES[k2];
    out.push(R(s, 'fill="none" stroke="#8a6d3b" stroke-width="1.2"'));
    out.push(`<circle cx="${X(s.door.mx)}" cy="${Z(s.door.mz)}" r="3" fill="#8a3b1f"/>`);
  }
  for (const r of KEEPS) out.push(R(r, 'fill="url(#hatch)" stroke="#c0392b" stroke-width="0.8"'));
  for (const l of LANES) out.push(`<line x1="${X(l.ax)}" y1="${Z(l.az)}" x2="${X(l.bx)}" y2="${Z(l.bz)}" stroke="${l.busy === 4 ? '#1f5fa8' : l.busy === 2 ? '#3b82c4' : '#7fb0dd'}" stroke-width="${(2 * l.half * k).toFixed(1)}" stroke-opacity="0.35" stroke-linecap="butt"/>`);
  for (const l of LANES) out.push(`<line x1="${X(l.ax)}" y1="${Z(l.az)}" x2="${X(l.bx)}" y2="${Z(l.bz)}" stroke="#1f4f8a" stroke-width="0.6"/>`);
  for (const s of STALLS) out.push(R(stallRect(s), `fill="${{ food: '#5a9e4b', goods: '#8a5aa8', artificer: '#b87333' }[s.kind]}" stroke="#333" stroke-width="0.4"`));
  for (const m of LAMPS) out.push(`<circle cx="${X(m.mx)}" cy="${Z(m.mz)}" r="1.9" fill="#f2c94c" stroke="#6b5200" stroke-width="0.6"/>`);
  for (const s of SIGNS) out.push(`<rect x="${(+X(s.mx) - 3).toFixed(1)}" y="${(+Z(s.mz) - 3).toFixed(1)}" width="6" height="6" fill="#c0392b" stroke="#fff" stroke-width="0.8" transform="rotate(45 ${X(s.mx)} ${Z(s.mz)})"/>`);
  for (const r of WALL.runs) out.push(R(r, 'fill="#5d5a55" stroke="none"'));
  for (const t of WALL.towers) out.push(`<circle cx="${X(t.mx)}" cy="${Z(t.mz)}" r="${(t.r * k).toFixed(1)}" fill="#6f6b64" stroke="#2f2d2a" stroke-width="0.8"/>`);
  for (const g of gateRects) out.push(R(g, 'fill="#f6f3ea" stroke="#2f2d2a" stroke-width="0.8" stroke-dasharray="2 1"'));
  // names
  const label = (r, text, size = 10, style = 'fill="#3b2a14"') => out.push(T((r.x0 + r.x1) / 2, (r.z0 + r.z1) / 2, text, size, style));
  for (const k2 of ['gateSquare', 'clockSquare', 'artificersSquare']) label({ ...SITES[k2], z0: SITES[k2].z0, z1: SITES[k2].z0 + 8 }, SITES[k2].name, 10, 'fill="#3b2a14" font-weight="bold"');
  label({ x0: -3, x1: 3, z0: -102, z1: -98 }, 'The Strip', 11, 'fill="#3b2a14" font-weight="bold" transform="rotate(-90 ' + X(0) + ' ' + Z(-100) + ')"');
  label({ x0: -3, x1: 3, z0: -262, z1: -258 }, 'North Avenue', 10, 'fill="#3b2a14" font-weight="bold" transform="rotate(-90 ' + X(0) + ' ' + Z(-260) + ')"');
  label(SITES.gearStreet, 'Gear St', 8);
  for (const k2 of ['smithy', 'r1', 'r2', 'r3', 'r4', 'garden']) label(SITES[k2], SITES[k2].name, 7.5, 'fill="#3b2a14" font-weight="bold"');
  label(SITES.bar.room, SITES.bar.name, 7.5, 'fill="#3b2a14" font-weight="bold"');
  label(SITES.bar.vault, 'the vault', 7, 'fill="#3b2a14" font-style="italic"');
  label({ ...SITES.racecourse, z0: -110, z1: -98 }, 'The Racecourse', 12, 'fill="#3b2a14" font-weight="bold"');
  label(SITES.racecourse.stand, 'stand', 7, 'fill="#3b2a14" transform="rotate(-90 ' + X(60.8) + ' ' + Z(-98) + ')"');
  out.push(T(0, CITY.z1 + 4, 'South Gate', 10, 'fill="#2f2d2a" font-weight="bold"'));
  out.push(T(0, CITY.z0 - 4, 'North Gate', 10, 'fill="#2f2d2a" font-weight="bold"'));
  for (const d of DISTRICTS) out.push(T((d.x0 + d.x1) / 2, d.z1 - 3, d.name, 8, 'fill="#7b6a4a" font-style="italic" opacity="0.8"'));
  // north arrow and scale bar
  const by = H - 34;
  out.push(`<line x1="${M}" y1="${by}" x2="${(M + 20 * k).toFixed(1)}" y2="${by}" stroke="#222" stroke-width="2"/>`);
  for (let i = 0; i <= 20; i += 10) out.push(`<line x1="${(M + i * k).toFixed(1)}" y1="${by - 4}" x2="${(M + i * k).toFixed(1)}" y2="${by + 4}" stroke="#222" stroke-width="1.2"/>`);
  out.push(`<text x="${(M + 10 * k).toFixed(1)}" y="${by + 16}" font-size="10" text-anchor="middle" font-family="Georgia, serif">20 (map units)</text>`);
  out.push(`<g transform="translate(${W - M - 10},${by - 10})"><path d="M0,-16 L7,8 L0,3 L-7,8 Z" fill="#222"/><text x="0" y="22" font-size="11" text-anchor="middle" font-family="Georgia, serif">N</text></g>`);
  const lg = [['#a9bdd2', '2 storeys'], ['#6d83a0', '3 storeys'], ['#5a9e4b', 'food stall'], ['#8a5aa8', 'goods stall'], ['#b87333', 'artificer stall'], ['#f2c94c', 'lamp'], ['#c0392b', 'sign / keep'], ['#3b82c4', 'crowd lane']];
  lg.forEach(([c, t], i) => out.push(`<rect x="${M + 110 + i * 86}" y="${by - 6}" width="10" height="10" fill="${c}" stroke="#333" stroke-width="0.4"/><text x="${M + 124 + i * 86}" y="${by + 3}" font-size="9" font-family="Georgia, serif">${t}</text>`));
  out.push(`<text x="${M}" y="${M / 2 + 4}" font-size="13" font-family="Georgia, serif" font-weight="bold">The plan inside the walls — north up — ${LOTS.length} lots, ${TERRACES.length} terraces, ${LANES.length} lanes, ${LAMPS.length} lamps, ${STALLS.length} stalls</text>`);
  out.push('</svg>');
  return out.join('\n');
}

// ---------------------------------------------------------------------------------------------------------------

const ms = performance.now() - tStart;
want(ms < 10000, `the proof took ${(ms / 1000).toFixed(1)} s (under 10)`);
if (faults.length) {
  for (const f of faults.slice(0, 60)) console.log(`FAULT: ${f}`);
  if (faults.length > 60) console.log(`… and ${faults.length - 60} more`);
  console.log(`${faults.length} faults of ${checks} checks`);
  process.exit(1);
}
console.log(`all good: ${checks} checks; ${LOTS.length} lots (${(100 * twos / LOTS.length).toFixed(0)}% 2-storey; ${shops.length} shops, ${stripShops} on the Strip's streets, ${onStrip} on the Strip itself; ${LOTS.filter((l) => l.kind === 'workshop').length} workshops) in ${TERRACES.length} terraces on ${BLOCKS.filter((b) => b.kind === 'houses').length} housing blocks; ${STREETS.length} streets, 3 squares; ${LANES.length} lanes, ${laneLen.toFixed(0)} long, ${(100 * stripLen / laneLen).toFixed(0)}% on the Strip, one piece; ${STALLS.length} stalls (${food.length} food, ${goods.length} goods, ${art.length} artificer); ${LAMPS.length} lamps (one every ${lampEvery.toFixed(1)} along the streets); ${SIGNS.length} signs; ${WALL.runs.length} wall runs, ${WALL.towers.length} towers; ridden from the South Gate to both gates and the racecourse's gate; plan.js loads in ${(tLoaded - tStart).toFixed(0)} ms (a build ${(tB1 - tB0).toFixed(0)} ms); hash ${h1}; moved from the table: ${moves.join('; ')}; ${(ms / 1000).toFixed(1)} s`);
