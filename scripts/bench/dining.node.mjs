// THE FOUR RESTAURANTS, PROVED IN PLAIN NODE (a dev tool, not the game). Owner: DINING (the dining builder).
//   node scripts/bench/dining.node.mjs [--verbose]     one `all good: …` line at the end, or the faults and exit 1
// It builds the whole world as main.js does, loads the REAL city (world.martia.load()), stands the REAL player up
// with src/ascent/ascent.js as main.js does, makes the glue (src/martia/martia.js initMartia) with a game whose
// save functions are state.js's OWN (spendCoins, addCoins, commitMartia, hasMet, meet, getState), and proves the
// site `restaurants` (src/scene/martia/sites/restaurants.js) and the district `dining` (src/martia/dining.js):
//   · THE DATA: every string through checkLine (a line ≤ 118, a reply, a dish or a label ≤ 60), the prices in
//     DESIGN's ranges, ≥ 30 distinct jokes a lively house, three words at most to a brisk line, the joke of the day
//     fixed for a date and never the same in the two lively houses; the sacred rule's grep over the five files;
//   · THE SITE on its own kit: the four rooms' audits clean once furnished, ≤ 110 colliders, 6–10 tables a room,
//     every chair a `sit` spot of the district with its seat, the marks and places the district reads, all on its
//     ground; furnish()/setNight()/update() write nothing;
//   · THE REAL CITY: every collider and spot of the site in it (after furnishAll and a minute of stepping), every
//     table and counter stops a walking man, every spot's point and seat's stand point clear, the rooms where the
//     marks say; ON FOOT from outside the South Gate every chair is reached; ON HORSEBACK from each door none;
//   · THE WAITER'S WAYS: for every chair of every house a serve point beside it and a way from the post (and to
//     the hatch and back in a lively house), every point of every way clear of the room's colliders and chairs;
//   · PEOPLE: none made far off; made one an update near; never more than 5 shown, only in the ONE house he is in
//     or within 12 of the door of, the waiter first; the diners at every hour leave ≥ 2 chairs, their chairs `off`,
//     re-dealt only while nobody sees the house;
//   · THE MEAL in each house, the farthest chair: within 60 s (lively) / 12 s (brisk) from E to the parting line
//     with every line said at once, and still right with every line read slowly; the coins leave exactly as the
//     dish is set down, the HP rises exactly at "You eat." and never past full (a plate, a feast, hale); the save
//     moves in coins and the district's own section ONLY; "Just looking" and a greyed card cost nothing; a purse
//     short at the set-down costs nothing; "the usual" from the third visit; the sleepy card; the greeting and the
//     toast with a name and a deed, with neither, with a deed of 200 letters;
//   · CUT SHORT: standing up at every moment before the dish is down costs nothing; after it the meal is his; a
//     fall or a reload hands the price back (and `open` after a reload); every abort leaves no meal, him free and
//     the waiter going home; a talk the game will not open yet is asked again;
//   · vet() refusing junk, the test world's row `dine` (also `dining`), nothing hailed, dispose.
// The save's clock is held at 2026-12-07 13:00 (as the other benches hold it); the city's clock is the game's,
// set by hand. Runs in about fifteen seconds.
import './ascent-dom.mjs';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const RealDate = Date;
const HELD = new RealDate(2026, 11, 7, 13, 0, 0).getTime();
globalThis.Date = class extends RealDate {
  constructor(...a) {
    if (a.length) super(...a);
    else super(HELD);
  }
  static now() {
    return HELD;
  }
};
const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '../..');
const T0 = performance.now();
const VERBOSE = process.argv.includes('--verbose');

const faults = [];
let checks = 0;
const want = (ok, what) => {
  checks++;
  if (!ok) faults.push(what);
  return !!ok;
};
const say = (...a) => console.log(...a);
const note = (...a) => VERBOSE && console.log('  ', ...a);
const js = (v) => JSON.stringify(v);
const flush = () => new Promise((r) => setImmediate(r));

const THREE = await import('three');
const { buildWorld } = await import('../../src/scene/world.js');
const { terrainHeight } = await import('../../src/scene/terrain.js');
const { LAYOUT } = await import('../../src/scene/layout.js');
const { REALM_BOUND, toWorld, toMap } = await import('../../src/scene/realm.js');
const LAND = await import('../../src/scene/martiaLand.js');
const { PLAN } = await import('../../src/scene/martia/plan.js');
const { createKit } = await import('../../src/scene/martia/citykit.js');
const { raiseRestaurants } = await import('../../src/scene/martia/sites/restaurants.js');
const { solidAt } = await import('../../src/combat/bump.js');
const { reaches } = await import('../../src/scene/floors.js');
const { checkLine, stringsIn } = await import('./martia-words.mjs');
const S = await import('../../src/state/state.js');
const { todayStr } = await import('../../src/state/dates.js');
const { createPlayer } = await import('../../src/player/player.js');
const { createRats } = await import('../../src/combat/rats.js');
const { createDummy } = await import('../../src/combat/dummy.js');
const { initAscent } = await import('../../src/ascent/ascent.js');
const DINING = await import('../../src/martia/dining.js');
const { DATA } = await import('../../src/martia/data/dining.js');
const { DISTRICT_TABLE, initMartia } = await import('../../src/martia/martia.js');
const HOURS = await import('../../src/martia/data/hours.js');
const PEOPLE = await import('./martia-people.mjs');

const { NUMBERS, ORDER, LABELS, COMMON, HOUSES, COMMAND } = DATA;
const inR = (r, x, z, pad = 0) => x >= r.x0 - pad && x <= r.x1 + pad && z >= r.z0 - pad && z <= r.z1 + pad;
const mapOf = (p) => {
  const m = toMap(p.x, p.z);
  return { mx: m.x, mz: m.z };
};
const LIVELY = ORDER.filter((h) => HOUSES[h].manner === 'lively');
const BRISK = ORDER.filter((h) => HOUSES[h].manner === 'brisk');
const words = (s) => s.split(/\s+/).filter(Boolean).length;

// ================================================================ THE DATA
{
  let read = 0;
  for (const s of stringsIn(DATA)) {
    read++;
    const f = checkLine(s);
    want(f.length === 0, `data/dining.js: “${s}”: ${f.join('; ')}`);
  }
  const short = [...Object.values(LABELS), ...ORDER.flatMap((h) => [...HOUSES[h].menu.map((it) => it.text), ...Object.values(HOUSES[h].replies), HOUSES[h].name])];
  for (const r of short) want(checkLine(r, { max: 60 }).length === 0, `the reply, dish or label “${r}” is over 60 letters or breaks the words rule`);
  for (const h of ORDER) {
    const H = HOUSES[h];
    want(H.menu.length >= 2 && new Set(H.menu.map((it) => it.key)).size === H.menu.length, `${h}: the menu's keys are not distinct`);
    for (const it of H.menu) {
      const [lo, hi] = NUMBERS.priceRange[it.heal] ?? [NaN, NaN];
      want(Number.isInteger(it.price) && it.price >= lo && it.price <= hi, `${h}: ${it.key} costs ${it.price} (a ${it.heal}: ${lo}–${hi})`);
      want(typeof H.dish?.[it.key] === 'string', `${h}: the dish ${it.key} has no look`);
    }
    want(H.menu.some((it) => it.heal === 'plate') && H.menu.some((it) => it.heal === 'feast'), `${h}: no plate or no feast on the card`);
    want(H.lines.parting?.length >= 1 && H.lines.menu && H.lines.usual && H.lines.looking && H.lines.short, `${h}: a line the meal says is missing`);
    if (H.manner === 'lively') {
      const J = H.jokes ?? [];
      want(J.length >= 30 && new Set(J).size === J.length, `${h}: ${J.length} jokes, ${new Set(J).size} distinct (≥ 30, none twice)`);
      for (const it of H.menu) want(typeof H.recommend?.[it.key] === 'string', `${h}: no recommendation for ${it.key}`);
      want(H.sleepyCard?.length >= 1 && H.sleepyCard.length < H.menu.length && H.sleepyCard.every((k) => H.menu.some((it) => it.key === k)), `${h}: the sleepy card is ${js(H.sleepyCard)}`);
      for (const k of ['greet', 'back', 'usual', 'toast']) want(H.lines[k].includes('{name}') && !H.lines[`${k}Nameless`].includes('{name}'), `${h}: the line ${k} has no {name}, or its nameless twin has a fill`);
      want(H.lines.toast.includes('{deed}') && H.lines.toastNameless.includes('{deed}') && !H.lines.toastNone.includes('{'), `${h}: the toast's deed`);
      want(H.lines.gusto?.length >= 2, `${h}: the gusto lines`);
    } else {
      const lines = [H.lines.menu, H.lines.usual, H.lines.serve, H.lines.looking, H.lines.short, ...H.lines.parting];
      const long = lines.filter((l) => words(l) > 3);
      want(long.length === 0, `${h}: brisk lines of more than three words: ${js(long)}`);
      want(!H.jokes && !H.lines.greet && !H.lines.toast, `${h}: a brisk house chats (jokes, a greeting or a toast)`);
    }
  }
  // the joke of the day: fixed for a date, never the same in the two lively houses, and ≥ 25 different ones a house over a year
  const days = [];
  for (let d = 0; d < 365; d++) days.push(todayStr(new RealDate(2026, 0, 1 + d)));
  const seenJ = Object.fromEntries(LIVELY.map((h) => [h, new Set()]));
  let same = 0;
  for (const date of days) {
    for (const h of LIVELY) {
      const j = DINING.jokeOf(h, date);
      want(j === DINING.jokeOf(h, date) && HOUSES[h].jokes.includes(j), `the joke of ${h} on ${date} is not fixed`);
      seenJ[h].add(j);
    }
    if (DINING.jokeOf(LIVELY[0], date) === DINING.jokeOf(LIVELY[1], date)) same++;
  }
  want(same === 0, `on ${same} days the two lively houses tell the same joke`);
  for (const h of LIVELY) want(seenJ[h].size >= 25, `${h} tells only ${seenJ[h].size} different jokes over a year`);
  for (const h of BRISK) want(DINING.jokeOf(h, days[0]) === null, `${h} (brisk) tells a joke`);
  // the hours
  for (let hr = 0; hr < 24; hr++) {
    for (const h of LIVELY) want(DINING.isOpen(h, hr) === (hr >= 11 && hr < 23), `${h} at ${hr}:00 is ${DINING.isOpen(h, hr) ? 'open' : 'sleepy'}`);
    for (const h of BRISK) want(DINING.isOpen(h, hr) && DINING.cardOf(h, hr).length === HOUSES[h].menu.length, `${h} at ${hr}:00 is not open with its whole card`);
  }
  // the sacred rule over the five files: no XP, streak or stamina moved, nothing of the kind sold; no timer of its own
  const files = ['src/scene/martia/sites/restaurants.js', 'src/martia/dining.js', 'src/martia/data/dining.js', 'scripts/bench/dining.node.mjs', 'scripts/smoke-martia/dining.mjs'];
  for (const f of files) {
    let src = '';
    try {
      src = readFileSync(path.join(ROOT, f), 'utf8');
    } catch {
      want(false, `${f} is missing`);
      continue;
    }
    const code = src.replace(/^\s*\/\/.*$/gm, '');
    if (f.startsWith('src/')) {
      want(!/\b(addXp|shareXp|drainStamina|spendStamina|completeDaily|postDaily|streak|grantWon|purseWin)\b/.test(code), `${f} touches XP, stamina, a streak, gear or the purse`);
      want(!/Math\.random|Date\.now|setTimeout|setInterval|new Date\(/.test(code), `${f} draws Math.random, reads Date.now or new Date(), or sets a timer of its own`);
      want(!/from '\.\.\/state\/state\.js'|martiaState\.js|ui\.css/.test(code), `${f} imports the save or the shared styles`);
      want(!/ctx\.hail|ctx\.later|ctx\.quiet/.test(code), `${f} hails, sets a timer or reads quiet`);
    }
  }
  say(`data: ${read} strings and ${short.length} replies, dishes and labels through checkLine; jokes ${LIVELY.map((h) => `${h} ${HOUSES[h].jokes.length}`).join(', ')}; the joke of the day fixed and never the same in both`);
}

// ================================================================ THE SITE, BUILT ON ITS OWN (its kit's stores)
const kit = createKit({ root: new THREE.Group(), live: new THREE.Group(), siteId: 'restaurants' });
const raised = raiseRestaurants(kit, PLAN);
const store = kit.store;
{
  const counts = () => js([store.colliders.length, store.spots.length, store.rooms.length, store.sightBoxes.length, Object.keys(store.marks).length, Object.keys(store.places).length, store.doorways.length]);
  const before = counts();
  raised.built.furnish();
  raised.built.setNight(1);
  raised.built.setNight(0);
  const r1 = PLAN.SITES.r1;
  raised.built.update(1 / 30, toWorld((r1.x0 + r1.x1) / 2, (r1.z0 + r1.z1) / 2));
  want(counts() === before, 'furnish() / setNight() / update() wrote to the kit');
  const audits = Object.fromEntries(ORDER.map((h) => [h, raised.rooms[h].audit()]));
  want(ORDER.every((h) => audits[h].length === 0), `the rooms' audits: ${js(audits)}`);
  want(store.colliders.length <= 110, `the site has ${store.colliders.length} colliders (110 at most)`);
  const ids = store.spots.map((s) => s.id);
  want(new Set(ids).size === ids.length, 'two spots of the site share an id');
  want(store.spots.every((s) => s.district === 'dining' && s.kind === 'sit' && s.label === LABELS.sit && s.seat?.stand && HOUSES[s.data?.house]), 'a spot of the site is not a chair of the district dining (kind sit, its label, its seat, its house)');
  for (const h of ORDER) {
    const n = raised.layout[h].tables.length;
    want(n >= 6 && n <= 10, `${h} has ${n} tables (6–10)`);
    want(store.spots.filter((s) => s.data.house === h).length === raised.rooms[h].seats.length && raised.rooms[h].seats.length >= 24, `${h}: ${raised.rooms[h].seats.length} chairs, not each a spot`);
    for (const m of [`${h}Door`, `${h}In`]) want(!!store.marks[m], `the site lacks the mark ${m}`);
    for (const p of [`${h}Post`, `${h}Hatch`, `${h}Inner`, `${h}Door`]) want(!!store.places[p], `the site lacks the place ${p}`);
    const lot = PLAN.SITES[h];
    const off = store.spots.filter((s) => s.data.house === h).map(mapOf).filter((m) => !inR(lot, m.mx, m.mz));
    want(off.length === 0, `${h} has chairs off its lot: ${off.slice(0, 3).map((m) => `(${m.mx.toFixed(1)}, ${m.mz.toFixed(1)})`)}`);
    const door = mapOf(store.marks[`${h}Door`]);
    want(inR(lot, door.mx, door.mz, 1.6) && !inR(lot, door.mx, door.mz), `${h}: the door mark (${door.mx.toFixed(1)}, ${door.mz.toFixed(1)}) is not just outside the lot`);
  }
  want(js(store.rooms.map((r) => r.id).sort()) === js(ORDER.map((h) => `dining-${h}`).sort()), `the site's rooms are ${store.rooms.map((r) => r.id)}`);
  let tris = 0;
  kit.group.traverse((o) => {
    if (o.isMesh) tris += o.geometry.attributes.position.count / 3;
  });
  const st = ORDER.map((h) => raised.rooms[h].stats?.() ?? {});
  note('room stats', js(st));
  say(`site: ${store.colliders.length} colliders, ${store.spots.length} chairs, ${Object.keys(store.marks).length} marks, ${Object.keys(store.places).length} places, ${store.rooms.length} rooms; audits clean; ${tris} triangles drawn`);
}

// ================================================================ THE WORLD AND THE REAL CITY
S.loadState();
const scene = new THREE.Scene();
const nowWorld = new Date();
const world = buildWorld(scene, () => nowWorld, () => nowWorld, { village: 'in', flaxwife: 'in', clerkwife: 'in', farmer: 'in' });
const city = await world.martia.load();
const site = city.sites.restaurants;
want(!!site, 'the real city has no site restaurants');
const PL = site.places;
const MK = site.marks;
const spotOf = (id) => site.spots.find((s) => s.id === id);
const spotsOf = (h) => site.spots.filter((s) => s.data?.house === h);
{
  // everything the site wrote is the city's — after every site is furnished and a minute of stepping
  city.furnishAll();
  for (let i = 0; i < 1200; i++) city.update(0.05, toWorld(0, -100), null);
  const key = (c) => (c.r !== undefined ? `c${c.x.toFixed(4)},${c.z.toFixed(4)},${c.r}` : `r${c.x.toFixed(4)},${c.z.toFixed(4)},${c.halfX.toFixed(4)},${c.halfZ.toFixed(4)}`);
  const all = new Set(city.colliders.map(key));
  want(store.colliders.every((c) => all.has(key(c))), 'the city does not hold every collider the site wrote');
  want(site.spots.length === store.spots.length, `the city's site has ${site.spots.length} spots (the site wrote ${store.spots.length})`);
  want(site.spots.every((s) => city.spots.includes(s)), 'a spot of sites.restaurants is not one of city.spots');
  const roomOf = (p) => city.roomAt(p.x, terrainHeight(p.x, p.z) + 0.1, p.z);
  for (const h of ORDER) {
    want(roomOf(MK[`${h}In`])?.id === `dining-${h}`, `the mark ${h}In is in ${roomOf(MK[`${h}In`])?.id ?? 'no room'}`);
    want(roomOf(MK[`${h}Door`]) === null, `the mark ${h}Door is inside a room`);
    want(roomOf(PL[`${h}Post`])?.id === `dining-${h}` && roomOf(PL[`${h}Hatch`])?.id === `dining-${h}`, `${h}: the post or the hatch is not in the room`);
    want(roomOf(MK[`${h}In`])?.peace !== false, `${h}: the room is not at peace`);
  }
}

// the colliders a man meets, and a horse with him up (R10), bucketed (martia-node.mjs's own way)
const RIDE_BODY = 2.6;
const bucketsOf = (list) => {
  const CELL = 4;
  const b = new Map();
  for (const c of list) {
    let x0, x1, z0, z1;
    if (c.r !== undefined) [x0, x1, z0, z1] = [c.x - c.r, c.x + c.r, c.z - c.r, c.z + c.r];
    else if (c.cos !== undefined) {
      const ex = Math.abs(c.cos) * c.halfX + Math.abs(c.sin) * c.halfZ;
      const ez = Math.abs(c.sin) * c.halfX + Math.abs(c.cos) * c.halfZ;
      [x0, x1, z0, z1] = [c.x - ex, c.x + ex, c.z - ez, c.z + ez];
    } else [x0, x1, z0, z1] = [c.minX, c.maxX, c.minZ, c.maxZ];
    if (x1 - x0 > 400 || z1 - z0 > 400) continue;
    for (let i = Math.floor((x0 - 1) / CELL); i <= Math.floor((x1 + 1) / CELL); i++) for (let j = Math.floor((z0 - 1) / CELL); j <= Math.floor((z1 + 1) / CELL); j++) {
      const k = `${i},${j}`;
      (b.get(k) ?? b.set(k, []).get(k)).push(c);
    }
  }
  return (x, z) => b.get(`${Math.floor(x / CELL)},${Math.floor(z / CELL)}`) ?? [];
};
const manAt = bucketsOf(world.colliders.filter((c) => reaches(c, 0)));
const horseAt = bucketsOf(world.colliders.filter((c) => reaches(c, 0, RIDE_BODY)).map(({ y0, y1, ...rest }) => rest));
const solidW = (x, z, pad) => solidAt(manAt(x, z), x, z, pad);
const solidM = (mx, mz, pad) => {
  const w = toWorld(mx, mz);
  return solidW(w.x, w.z, pad);
};
const horseM = (mx, mz, pad) => {
  const w = toWorld(mx, mz);
  return solidAt(horseAt(w.x, w.z), w.x, w.z, pad);
};

// the counters and the tables stop a walking man; every spot's point and every seat's stand point is clear
{
  for (const h of ORDER) {
    const L = raised.layout[h];
    const middle = (t) => ({ mx: t.seats.reduce((a, s) => a + s.mx, 0) / t.seats.length, mz: t.seats.reduce((a, s) => a + s.mz, 0) / t.seats.length });
    L.tables.forEach((t, i) => want(solidM(middle(t).mx, middle(t).mz, 0.35), `a walking man passes through ${h}'s table ${i}`));
    const f = L.counter.front;
    want(solidM(f.mx + Math.sin(f.facingMap) * 0.75, f.mz + Math.cos(f.facingMap) * 0.75, 0.35), `a walking man passes through ${h}'s counter`);
  }
  for (const sp of site.spots) {
    want(!solidW(sp.x, sp.z, 0.3), `the chair ${sp.id}: its spot's point is inside something solid`);
    want(!solidW(sp.seat.stand.x, sp.seat.stand.z, 0.3), `the chair ${sp.id}: its stand point is not clear`);
  }
}

// ---------------------------------------------------------------- the floods: on foot and on horseback
{
  const { CITY, GATES } = LAND;
  const APRON = 6;
  const step = 0.35;
  const x0 = CITY.x0 - APRON - 2;
  const z0 = CITY.z0 - APRON - 2;
  const nx = Math.ceil((CITY.x1 - CITY.x0 + 2 * APRON + 4) / step);
  const nz = Math.ceil((CITY.z1 - CITY.z0 + 2 * APRON + 4) / step);
  const at = (i, j) => [x0 + (i + 0.5) * step, z0 + (j + 0.5) * step];
  const cell = (x, z) => [Math.floor((x - x0) / step), Math.floor((z - z0) / step)];
  const aprons = [
    { x0: GATES.south.x - APRON, x1: GATES.south.x + APRON, z0: CITY.z1, z1: CITY.z1 + APRON },
    { x0: GATES.north.x - APRON, x1: GATES.north.x + APRON, z0: CITY.z0 - APRON, z1: CITY.z0 },
  ];
  const inside = (x, z) => (x > CITY.x0 && x < CITY.x1 && z > CITY.z0 && z < CITY.z1) || aprons.some((a) => inR(a, x, z));
  function flood(from, solid, keep = () => true) {
    const N = nx * nz;
    const free = new Int8Array(N).fill(-1);
    const isFree = (i, j) => {
      const k = j * nx + i;
      if (free[k] < 0) {
        const [x, z] = at(i, j);
        free[k] = solid(x, z) ? 0 : 1;
      }
      return free[k] === 1;
    };
    const reached = new Uint8Array(N);
    const queue = new Int32Array(N);
    let head = 0;
    let tail = 0;
    const [si, sj] = cell(from.mx, from.mz);
    if (isFree(si, sj)) {
      reached[sj * nx + si] = 1;
      queue[tail++] = sj * nx + si;
    }
    while (head < tail) {
      const k = queue[head++];
      const i = k % nx;
      const j = (k - i) / nx;
      for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const a = i + di;
        const b = j + dj;
        if (a < 0 || b < 0 || a >= nx || b >= nz) continue;
        const kk = b * nx + a;
        if (reached[kk] || !isFree(a, b)) continue;
        const [ax, az] = at(a, b);
        if (!inside(ax, az) || !keep(ax, az)) continue;
        reached[kk] = 1;
        queue[tail++] = kk;
      }
    }
    const hits = (mx, mz, r = 0.6) => {
      const [ci, cj] = cell(mx, mz);
      const n = Math.ceil(r / step);
      for (let i = ci - n; i <= ci + n; i++) for (let j = cj - n; j <= cj + n; j++) if (i >= 0 && j >= 0 && i < nx && j < nz && reached[j * nx + i]) return true;
      return false;
    };
    return { hits, count: tail };
  }
  const spotHit = (f, sp) => {
    const m = mapOf(sp);
    return f.hits(m.mx, m.mz, Math.min(0.6, sp.radius));
  };
  const gate = flood({ mx: GATES.south.x, mz: CITY.z1 + 3 }, (x, z) => solidM(x, z, 0.35));
  const missed = site.spots.filter((s) => !spotHit(gate, s));
  want(missed.length === 0, `on foot from the South Gate the flood does not reach the chairs ${missed.slice(0, 8).map((s) => s.id)} (${missed.length})`);
  let ridden = [];
  let cells = 0;
  for (const h of ORDER) {
    const lot = PLAN.SITES[h];
    const box = { x0: lot.x0 - 6, x1: lot.x1 + 6, z0: lot.z0 - 6, z1: lot.z1 + 6 };
    const horse = flood(mapOf(MK[`${h}Door`]), (x, z) => horseM(x, z, 0.31), (x, z) => inR(box, x, z));
    cells += horse.count;
    want(horse.count > 50, `${h}: on horseback the flood from the door holds only ${horse.count} cells (the street is not ridden)`);
    ridden = ridden.concat(spotsOf(h).filter((s) => spotHit(horse, s)).map((s) => s.id));
  }
  want(ridden.length === 0, `on horseback from the doors she reaches the chairs ${ridden.slice(0, 8)}`);
  say(`on foot: all ${site.spots.length} chairs reached from the South Gate (${gate.count} cells); on horseback from the four doors (${cells} cells) none`);
}

// ================================================================ THE GLUE: THE REAL PLAYER, ASCENT, THE REAL SAVE FUNCTIONS
const st = S.getState();
const player = createPlayer(scene, LAYOUT.playerSpawn);
player.bound = REALM_BOUND;
player.trySpend = () => true;
player.tire = () => {};
player.setEnabled(true);
const wear = { blowLanded: () => {}, blowTaken: () => {} };
const seen = { toasts: [], captions: [], said: [], commits: [], coin: 0, talkTo: 0, added: [], released: 0, errors: [] };
let camYaw = 0;
const ascent = initAscent({
  scene,
  camera: null,
  player,
  world,
  rats: createRats(scene),
  dummy: createDummy(world.dummy),
  orbitCam: { getYaw: () => camYaw, shake() {}, setView() {}, glideTo() {}, zoomTo() {}, snap() {} },
  terrainHeight,
  toast: (text) => seen.toasts.push(text),
  caption: (text) => seen.captions.push(text),
  callOut() {},
  sfx: new Proxy({}, { get: () => () => {} }),
  showDamage() {},
  runTalk: async () => true,
  talkTo: async () => null,
  focusOn() {},
  isPanelOpen: () => false,
  place: () => 'village',
  hour: () => 13,
  introductions: false,
  wear,
});
const { foes, arts } = ascent;

// the game's own time, counted by run()
let gameT = 0;
// THE TALKS: a scripted box — the replies he will choose, in turn (else the first that is not off); every line
// and reply through checkLine as it is said; each line kept with the coins and the HP at that moment. `slow` > 0:
// each line waits that many seconds of the world's stepping before it is answered (he reads slowly).
let picks = [];
let offPicked = 0;
let slow = 0;
let pend = [];
const box = {
  say: (who, text, o = {}) => {
    const replies = o.replies ?? null;
    const f = checkLine(text);
    want(f.length === 0, `the talk said “${text}”: ${f.join('; ')}`);
    want((typeof who === 'string' && who.length > 0) || (o.narrate && who === ''), `a line was said by no one: “${text}”`);
    const rs = replies ? replies.map((r) => (typeof r === 'string' ? { text: r } : r)) : null;
    for (const r of rs ?? []) want(checkLine(r.text, { max: 60 }).length === 0, `a reply “${r.text}”: ${checkLine(r.text, { max: 60 })}`);
    seen.said.push({ who, text, replies: rs, narrate: !!o.narrate, deliberate: o.deliberate === true, coins: S.getState().coins, hp: player.hp, t: gameT, phase: dining?.state().meal?.phase ?? null });
    let i;
    if (rs) {
      i = picks.length ? picks.shift() : rs.findIndex((r) => !r.off);
      if (rs[i]?.off) {
        offPicked += 1;
        i = rs.length - 1;
      }
    }
    if (!slow) return Promise.resolve(i);
    return new Promise((res, rej) => pend.push({ left: Math.max(1, Math.round(slow / DT)), res: () => res(i), rej }));
  },
  pause: async () => {},
  wait: async (who, p) => p,
  left: () => false,
};
// the frames a slow reader takes, counted down; and a talk left (as Esc, or a deed's sheet over it: leaveTalk)
function tickSays() {
  for (const p of pend.slice()) {
    if (--p.left <= 0) {
      pend.splice(pend.indexOf(p), 1);
      p.res();
    }
  }
}
function leaveTalk() {
  const list = pend;
  pend = [];
  for (const p of list) p.rej(new Error('left'));
}
let talkOpen = false;
const runTalk = async (script) => {
  talkOpen = true;
  try {
    await script(box);
    return true;
  } catch {
    return false;
  } finally {
    talkOpen = false;
  }
};
// main.js's talkTo, as it is: null while a talk is still being staged or closed a moment ago (its 280 ms gate,
// counted here in the world's time); `refuse` more nulls asked of it on purpose
let visitingTill = -1;
let refuse = 0;
const talkTo = async (npc, script) => {
  if (talkOpen || gameT < visitingTill || refuse > 0) {
    if (refuse > 0) refuse -= 1;
    return null;
  }
  seen.talkTo += 1;
  npc.turnTo?.(player.pos.x, player.pos.z);
  try {
    return await script();
  } finally {
    npc.turnBack?.();
    npc.nod?.();
    visitingTill = gameT + 0.28;
  }
};
let clockNow = new RealDate(2026, 5, 3, 13, 0, 0);
let facts = { name: '', doneToday: [] };
const game = {
  scene,
  world,
  player,
  camera: new THREE.PerspectiveCamera(60, 1.6, 0.1, 900),
  orbitCam: { getYaw: () => camYaw, snap() {} },
  quiet: false,
  toast: (t) => seen.toasts.push(t),
  caption: (t) => seen.captions.push(t),
  runTalk,
  talkTo,
  talking: () => talkOpen,
  sfx: { coin: () => (seen.coin += 1) },
  foes,
  arts,
  ascent,
  hour: () => clockNow.getHours(),
  clock: () => clockNow,
  today: () => todayStr(clockNow), // (the city's day: the real date in play, R43; this stood-in game walks its own)
  facts: () => facts,
  openPanel: () => false,
  addCommands: (rows) => seen.added.push(...rows),
  state: {
    spendCoins: S.spendCoins,
    addCoins: S.addCoins,
    commit: (reason) => (seen.commits.push(reason), S.commitMartia(reason)),
    hasMet: S.hasMet,
    meet: S.meet,
    getState: S.getState,
  },
  release() {
    seen.released += 1;
    player.setEnabled(true);
  },
  dim: () => {},
};
const realError = console.error;
console.error = (...a) => {
  seen.errors.push(a.map(String).join(' '));
  if (VERBOSE) realError(...a);
};
const ROW = DISTRICT_TABLE.find((r) => r.id === 'dining');
want(ROW && ROW.site === 'restaurants' && ROW.create === DINING.createDining && ROW.commands === DINING.COMMANDS, 'martia.js DISTRICT_TABLE has not the row { dining, restaurants, createDining, COMMANDS }');
const liveBefore = city.live.children.length;
let glue = initMartia(game, { table: [ROW] });
let dining = glue.districts.dining;
want(!!dining && dining.id === 'dining', 'the glue did not make the district dining');
want(['update', 'interact', 'step', 'state', 'abort', 'vet', 'busy', 'dispose', 'command'].every((k) => typeof dining[k] === 'function'), 'the district lacks a method of the contract');
want(seen.added.length === 1 && seen.added[0].name === 'dine' && js(seen.added[0].also) === js(['dining']) && seen.added[0].group === 'Martia' && seen.added[0].usage && seen.added[0].about, `the test world was handed ${seen.added.map((r) => r.name)} (one row: dine, also dining)`);
let ctx = glue.ctx;
const today = () => todayStr(clockNow);
const sec = () => S.getState().martia?.dining ?? {};

// a frame as main.js steps one: his body, ascent, the glue; the promises between let run (a talk said at once
// takes a frame or two, as in the game); regen held off so that the HP moves only by a meal
const DT = 1 / 30;
let onFrame = null;
async function run(seconds, each = null) {
  const n = Math.round(seconds / DT);
  for (let i = 0; i < n; i++) {
    player.lastHurtAt = player.time;
    player.update(DT, camYaw, world.colliders);
    ascent.update(DT);
    glue.update(DT);
    gameT += DT;
    tickSays();
    onFrame?.();
    if (each?.(i) === false) break;
    await flush();
  }
  await flush();
}
const look = (x, z) => {
  const yaw = Math.atan2(x - player.pos.x, z - player.pos.z);
  player.faceYaw(yaw);
  camYaw = yaw - Math.PI;
};
const put = (p) => {
  player.respawn(p.x, p.z);
  player.setEnabled(true);
  if (Number.isFinite(p.facing)) look(p.x + Math.sin(p.facing), p.z + Math.cos(p.facing));
};
// E at a spot: he is stood on its point, the glue's nearest() must offer it, and E hands it on
async function press(id) {
  const sp = spotOf(id);
  put({ x: sp.x, z: sp.z });
  await run(0.1);
  const a = glue.nearest();
  want(a && a.id === id, `standing at the chair ${id}, E would do ${a?.id ?? 'nothing'}`);
  if (!a || a.id !== id) return false;
  const done = glue.interact(a);
  await flush();
  return done;
}
const copy = () => JSON.parse(JSON.stringify(S.getState()));
function diff(a, b, at = '', out = []) {
  if (a === b) return out;
  if (a === undefined && b && typeof b === 'object') a = Array.isArray(b) ? [] : {};
  if (b === undefined && a && typeof a === 'object') b = Array.isArray(a) ? [] : {};
  if (typeof a !== 'object' || typeof b !== 'object' || a === null || b === null || Array.isArray(a) !== Array.isArray(b)) {
    out.push(at || '(root)');
    return out;
  }
  for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) diff(a[k], b[k], at ? `${at}.${k}` : k, out);
  return out;
}
const only = (changed, allowed) => changed.filter((p) => !allowed.some((a) => (a instanceof RegExp ? a.test(p) : p === a || p.startsWith(`${a}.`))));
const reset = () => {
  const s = S.getState();
  if (s.martia) delete s.martia.dining;
  S.commitMartia('martia');
};
const playerHp = (n) => {
  player.hp = n;
  player.onHpChange(player.hp, player.maxHp);
};
const free = () => !ctx.seated() && player.mode === 'normal' && !dining.state().meal;
const dishesOnTables = () => city.live.children.filter((c) => c.name?.startsWith('dining-dish')).length;
const shownIn = () => dining.state().shownBy;
const waiterOf = (h) => dining.figures(h)?.waiter ?? null;
st.coins = 500;
st.stamina.current = 100;
reset();

// ================================================================ THE WAITER'S WAYS
const routeStats = {};
{
  let legs = 0;
  let worstClear = Infinity;
  let worstChair = Infinity;
  const chairsOf = (h) => spotsOf(h).map((s) => s.seat);
  for (const h of ORDER) {
    const floor = dining.floorOf(h);
    want(floor && floor.free > 200, `${h}: the waiter's floor has ${floor?.free} free cells of ${floor?.cells}`);
    const post = PL[`${h}Post`];
    const hatch = PL[`${h}Hatch`];
    const lively = HOUSES[h].manner === 'lively';
    const pace = NUMBERS.pace[HOUSES[h].manner];
    let far = { secs: 0, id: null };
    const seats = chairsOf(h);
    const legOk = (a, b, label) => {
      const n = Math.max(1, Math.ceil(Math.hypot(b.x - a.x, b.z - a.z) / 0.05));
      for (let k = 0; k <= n; k++) {
        const x = a.x + ((b.x - a.x) * k) / n;
        const z = a.z + ((b.z - a.z) * k) / n;
        let c = 0.25;
        if (solidW(x, z, c)) return want(false, `${label}: the waiter's way passes within 0.25 of a collider at (${x.toFixed(2)}, ${z.toFixed(2)})`);
        for (const s of seats) {
          const d = Math.hypot(x - s.x, z - s.z);
          worstChair = Math.min(worstChair, d);
          if (d < 0.45) return want(false, `${label}: the waiter's way passes within ${d.toFixed(2)} of a chair at (${x.toFixed(2)}, ${z.toFixed(2)})`);
        }
        for (c = 0.25; c < 1 && !solidW(x, z, c + 0.05); c += 0.05);
        worstClear = Math.min(worstClear, c);
      }
      return true;
    };
    const wayLen = (from, way) => way.reduce((acc, p, i) => acc + Math.hypot(p.x - (i ? way[i - 1].x : from.x), p.z - (i ? way[i - 1].z : from.z)), 0);
    const checkWay = (from, to, label) => {
      const way = floor.route(from, to);
      if (!want(way && way.length >= 1, `${label}: no way`)) return 0;
      const last = way[way.length - 1];
      want(Math.hypot(last.x - to.x, last.z - to.z) < 1e-6, `${label}: the way does not end where it should`);
      let p = from;
      for (const q of way) {
        legOk(p, q, label);
        legs++;
        p = q;
      }
      return wayLen(from, way);
    };
    for (const sp of spotsOf(h)) {
      const serve = dining.serveOf(sp.id);
      if (!want(serve && floor.clear(serve.x, serve.z), `${sp.id}: no clear serve point beside the chair`)) continue;
      const d = Math.hypot(serve.x - sp.seat.x, serve.z - sp.seat.z);
      want(d >= 0.75 && d <= 1.3, `${sp.id}: the serve point is ${d.toFixed(2)} from the chair`);
      let len = checkWay(post, serve, `${sp.id} from the post`);
      if (lively) {
        len += checkWay(serve, hatch, `${sp.id} to the hatch`);
        len += checkWay(hatch, serve, `${sp.id} from the hatch`);
      }
      checkWay(serve, post, `${sp.id} back to the post`);
      const secs = len / pace;
      if (secs > far.secs) far = { secs, id: sp.id, len };
    }
    routeStats[h] = far;
  }
  say(`the waiter's ways: ${legs} legs of every chair's ways sampled every 0.05 — clear of colliders by ${worstClear.toFixed(2)} at the least and of chairs by ${worstChair.toFixed(2)}; the longest walk a meal ${ORDER.map((h) => `${h} ${routeStats[h].secs.toFixed(1)} s (${routeStats[h].id})`).join(', ')}`);
}

// ================================================================ PEOPLE: made near, shown in ONE house, ≤ 5
{
  put(LAYOUT.playerSpawn);
  await run(0.5);
  want(js(Object.values(dining.state().made)) === js([0, 0, 0, 0]), `far from the restaurants ${js(dining.state().made)} people were made`);
  let worst = 0;
  let stray = [];
  const watch = () => {
    const s = dining.state();
    worst = Math.max(worst, s.shown);
    const others = ORDER.filter((h) => h !== s.active && s.shownBy[h] > 0);
    if (others.length) stray.push(`${others} while at ${s.active}`);
  };
  for (const h of ORDER) {
    put(MK[`${h}Door`]);
    await run(1, watch);
    const s = dining.state();
    want(s.active === h, `at the door of ${h} the house he is at is ${s.active}`);
    want(s.made[h] === 1 + s.diners[h].length, `at the door of ${h}: ${s.made[h]} made of ${1 + s.diners[h].length}`);
    want(s.shownBy[h] >= 1 && waiterOf(h)?.shown, `at the door of ${h} its waiter is not shown`);
    // inside: at the door within, at the post, at every chair
    for (const p of [MK[`${h}In`], PL[`${h}Post`], ...spotsOf(h).filter((_, i) => i % 3 === 0)]) {
      put(p);
      await run(0.2, watch);
    }
    // the diners' chairs are off, the others on (he stands)
    const held = new Set(dining.state().diners[h]);
    want(held.size >= 1 && spotsOf(h).every((sp, i) => sp.off === held.has(i)), `${h}: the diners' chairs ${js([...held])} are not exactly the chairs that are off`);
    want(spotsOf(h).length - held.size >= 2, `${h}: fewer than 2 chairs free`);
  }
  want(worst <= NUMBERS.figures, `${worst} figures shown at once (5 at most)`);
  want(stray.length === 0, `figures shown in a house he is not at: ${stray.slice(0, 3)}`);
  // between the houses, away from every door: nobody shown
  put(toWorld(0, -95));
  await run(0.5);
  const away = dining.state();
  want(away.active === null && away.shown === 0, `away from every door ${away.shown} shown (at ${away.active})`);
  put(LAYOUT.playerSpawn);
  await run(0.3);
  want(dining.state().shown === 0, 'far off, figures still shown');
  // the deal at every hour of a week: ≥ 2 chairs free, the counts in their ranges
  let deals = 0;
  for (let d = 0; d < 7; d++) {
    const date = todayStr(new RealDate(2026, 5, 1 + d));
    for (let hr = 0; hr < 24; hr++) {
      for (const h of ORDER) {
        const n = spotsOf(h).length;
        const list = DINING.dealDiners(h, date, hr, n);
        const range = HOUSES[h].manner === 'brisk' ? NUMBERS.diners.brisk : DINING.isOpen(h, hr) ? NUMBERS.diners.open : NUMBERS.diners.sleepy;
        want(list.length >= range[0] && list.length <= range[1] && new Set(list.map((x) => x.chair)).size === list.length && n - list.length >= 2, `${h} ${date} ${hr}:00 deals ${js(list.map((x) => x.chair))}`);
        want(js(list) === js(DINING.dealDiners(h, date, hr, n)), `${h} ${date} ${hr}:00: the deal is not fixed`);
        const kept = DINING.dealDiners(h, date, hr, n, [0, 1, 2]);
        want(kept.every((x) => x.chair > 2), `${h}: a diner dealt into a chair kept from the deal`);
        deals++;
      }
    }
    // a tiny room: never fewer than 2 chairs free
    for (const h of ORDER) want(DINING.dealDiners(h, date, 12, 4).length <= 2 && DINING.dealDiners(h, date, 12, 2).length === 0, `${h}: a room of 4 or 2 chairs is filled past 2 free`);
  }
  // re-dealt only while nobody sees the house: the hour changes while he is in r1 — the same diners; away — new
  const h = 'r1';
  put(MK[`${h}In`]);
  await run(0.3);
  const was = js(dining.state().diners[h]);
  let k = 0;
  for (let hr = 14; hr < 22 && js(DINING.dealDiners(h, today(), hr, spotsOf(h).length).map((x) => x.chair)) === was; hr++) k = hr;
  clockNow = new RealDate(2026, 5, 3, 17, 0, 0);
  const next = js(DINING.dealDiners(h, today(), 17, spotsOf(h).length).map((x) => x.chair));
  await run(0.3);
  want(js(dining.state().diners[h]) === was, `the diners of ${h} changed before his eyes as the hour turned`);
  put(toWorld(0, -95));
  await run(0.3);
  want(js(dining.state().diners[h]) === next, `away from ${h} its diners were not dealt for the new hour (${js(dining.state().diners[h])}, not ${next})`);
  clockNow = new RealDate(2026, 5, 3, 13, 0, 0);
  put(MK[`${h}Door`]);
  await run(0.3);
  say(`people: none made far off, one an update near; at most ${worst} shown, never in a house he is not at; ${deals} deals (a week of hours) each leave ≥ 2 chairs; the diners' chairs off; dealt again only unseen`);
}

// ================================================================ THE MEAL
// a whole meal at a chair: E, then the world stepped until the meal is over (or `stop(state)` cuts it) → what
// was seen. Every frame: no coin leaves before the dish is down, the dish is on the table as the coins go, ≤ 5
// figures and none in another house, the waiter's point clear.
async function meal(id, { pick = [], stop = null, cap = 120, hp = null, coins = 200 } = {}) {
  const h = spotOf(id).data.house;
  picks = [...pick];
  // (his purse filled to `coins` first: the bench eats a great many meals)
  S.getState().coins = coins;
  const coins0 = S.getState().coins;
  const said0 = seen.said.length;
  const out = { h, id, coins0, hp0: null, paidAt: null, dishAtPay: null, wrong: [], frames: 0, cut: null };
  const ok = await press(id);
  // (press() stands him at the chair with respawn(), which heals him: his HP is set after it)
  if (hp !== null) playerHp(hp);
  out.hp0 = player.hp;
  if (!want(ok && ctx.seated() === spotOf(id).seat, `E at ${id} did not seat him`)) return out;
  const t0 = gameT;
  let wasPaid = false;
  let worstShown = 0;
  await run(cap, () => {
    out.frames++;
    const s = dining.state();
    const m = s.meal;
    const coins = S.getState().coins;
    worstShown = Math.max(worstShown, s.shown);
    if (ORDER.some((x) => x !== h && s.shownBy[x] > 0)) out.wrong.push('figures in another house');
    const w = waiterOf(h);
    if (w && solidW(w.x, w.z, 0.2)) out.wrong.push(`the waiter stands in something solid at (${w.x.toFixed(2)}, ${w.z.toFixed(2)}) in the phase ${m?.phase}`);
    if (m && !m.paid && coins !== coins0) out.wrong.push(`coins moved to ${coins} before the dish was down (phase ${m.phase})`);
    if (m && m.paid && !wasPaid) {
      wasPaid = true;
      out.paidAt = gameT - t0;
      out.dishAtPay = dishesOnTables();
      if (coins !== coins0 - m.price) out.wrong.push(`at the set-down ${coins0 - coins} coins left (the price is ${m.price})`);
    }
    if (stop && m && stop(s, gameT - t0)) {
      out.cut = { phase: m.phase, paid: m.paid, eaten: m.eaten, t: gameT - t0 };
      return false;
    }
    if (!m) return false;
  });
  out.secs = gameT - t0;
  out.said = seen.said.slice(said0);
  out.last = dining.state().last;
  out.coins = S.getState().coins;
  out.hp = player.hp;
  out.worstShown = worstShown;
  return out;
}
// up off the chair as a movement key gets him up (player.js: out of the desk pose; the glue tells the district)
async function standUp() {
  player.leaveDesk?.();
  await run(0.2);
}
const youEatAt = (said) => said.findIndex((x) => x.text === COMMON.youEat);

// ---------------------------------------------------------------- a whole meal in each house, the farthest chair
{
  const lines = [];
  for (const h of ORDER) {
    const id = routeStats[h].id;
    for (const pace of [0, 2.5]) {
      reset();
      slow = pace;
      facts = { name: 'Wat', doneToday: ['Ran three miles before breakfast'] };
      const before = copy();
      const plate = HOUSES[h].menu.findIndex((it) => it.heal === 'plate');
      const r = await meal(id, { hp: player.maxHp - 12, pick: [plate], cap: 150 });
      slow = 0;
      await standUp();
      const tag = `${h} at ${id}${pace ? ' (read slowly)' : ''}`;
      const item = HOUSES[h].menu[plate];
      want(r.wrong.length === 0, `${tag}: ${r.wrong.slice(0, 3).join('; ')}`);
      want(r.last?.how === 'eaten' && r.last.key === item.key && r.last.paid && r.last.eaten, `${tag}: the meal ended ${js(r.last)}`);
      if (!pace) want(r.last?.parted !== null && r.last.parted <= NUMBERS.limit[HOUSES[h].manner], `${tag}: the parting line came ${r.last?.parted?.toFixed(1)} s after E (${NUMBERS.limit[HOUSES[h].manner]} at most)`);
      want(r.coins === r.coins0 - item.price, `${tag}: ${r.coins0 - r.coins} coins left (the price is ${item.price})`);
      want(r.dishAtPay === 1, `${tag}: as the coins went ${r.dishAtPay} dishes were on the tables (1)`);
      const k = youEatAt(r.said);
      want(k > 0, `${tag}: “You eat.” was never said`);
      want(r.said.slice(0, k).every((x) => Math.abs(x.hp - r.hp0) < 1e-9), `${tag}: the HP moved before “You eat.”`);
      want(Math.abs(r.said[k].hp - Math.min(player.maxHp, r.hp0 + NUMBERS.plate)) < 1e-9 && Math.abs(r.hp - r.said[k].hp) < 1e-9, `${tag}: at “You eat.” the HP is ${r.said[k]?.hp} (it was ${r.hp0}; a plate mends ${NUMBERS.plate})`);
      want(r.said.slice(0, k).filter((x) => x.coins === r.coins0).length >= 1 && r.said.slice(k).every((x) => x.coins === r.coins0 - item.price), `${tag}: the coins in the talks are wrong`);
      want(r.said.every((x) => x.who === HOUSES[h].waiter.name || x.narrate), `${tag}: a line said by ${r.said.find((x) => x.who !== HOUSES[h].waiter.name && !x.narrate)?.who}`);
      const changed = only(diff(before, copy()), ['coins', 'martia.dining']);
      want(changed.length === 0, `${tag}: the meal changed ${changed} in the save`);
      want(sec().h?.[h]?.n === 1 && sec().h[h].usual === item.key && !sec().open, `${tag}: the section after the meal is ${js(sec())}`);
      const texts = r.said.map((x) => x.text);
      if (HOUSES[h].manner === 'lively') {
        want(texts[0] === DINING.greetingOf(h, 'Wat', 0) && texts.includes(DINING.jokeOf(h, today())) && texts.includes(DINING.toastLine(h, 'Wat', facts.doneToday[0])), `${tag}: no greeting by name, joke of the day or toast: ${js(texts)}`);
        want(r.said.some((x) => x.replies?.some((rr) => rr.price === item.price && rr.text === item.text)) && r.said.some((x) => x.replies?.some((rr) => rr.text === HOUSES[h].replies.looking && !rr.price)), `${tag}: the menu's replies are not priced, or there is no free reply`);
      } else {
        want(js(texts.slice(0, 2)) === js([HOUSES[h].lines.menu, HOUSES[h].lines.serve]), `${tag}: the brisk talk is ${js(texts)}`);
      }
      want(texts[texts.length - 1] === DINING.partingOf(h, today(), 1) && texts.length === k + 2, `${tag}: the parting line is not last: ${js(texts.slice(k))}`);
      want(free(), `${tag}: after the meal and up, he is not free`);
      lines.push(`${h} ${r.last?.parted?.toFixed(1)} s${pace ? ' slow' : ''}`);
    }
  }
  say(`a whole meal at the farthest chair of each house, E to the parting line: ${lines.join(', ')} (lively ≤ 60, brisk ≤ 12 said at once); the coins at the set-down, the HP at “You eat.”, only coins and the section in the save`);
}

// ---------------------------------------------------------------- the HP: a feast, hale, never past full
{
  reset();
  // a feast from 1 HP: to full exactly
  for (const h of ['r1', 'r2']) {
    const id = spotsOf(h).find((s) => !s.off).id;
    const feast = HOUSES[h].menu.findIndex((it) => it.heal === 'feast');
    const r = await meal(id, { hp: 1, pick: [feast] });
    await standUp();
    want(r.last?.how === 'eaten' && Math.abs(r.hp - player.maxHp) < 1e-9, `${h}: a feast from 1 HP left him at ${r.hp} (full is ${player.maxHp})`);
    want(r.coins0 - r.coins === HOUSES[h].menu[feast].price, `${h}: the feast cost ${r.coins0 - r.coins}`);
    // a plate 3 short of full: full, not past it
    const r2 = await meal(id, { hp: player.maxHp - 3, pick: [0] });
    await standUp();
    want(Math.abs(r2.hp - player.maxHp) < 1e-9, `${h}: a plate 3 short of full left him at ${r2.hp}`);
    want(!r2.said.some((x) => x.text === COMMON.hale), `${h}: the hale line was said to a man 3 short of full`);
    // hale already: he eats for pleasure (a line), the HP stays full, the coins go
    const r3 = await meal(id, { hp: player.maxHp, pick: [0] });
    await standUp();
    const k = youEatAt(r3.said);
    want(r3.last?.how === 'eaten' && r3.said[k + 1]?.text === COMMON.hale && Math.abs(r3.hp - player.maxHp) < 1e-9 && r3.coins0 - r3.coins === HOUSES[h].menu[0].price, `${h}: hale, the meal went ${js(r3.last)} with ${js(r3.said.slice(k).map((x) => x.text))}`);
  }
  say('the HP: a feast from 1 to full, a plate 3 short to full and not past it, hale he still eats (a line) and pays');
}

// ---------------------------------------------------------------- just looking, a greyed card, a purse short at the set-down
{
  reset();
  for (const h of ORDER) {
    const id = spotsOf(h).find((s) => !s.off).id;
    const before = copy();
    const looking = HOUSES[h].menu.length; // (the last reply of the card)
    const r = await meal(id, { pick: [looking], coins: S.getState().coins });
    await standUp();
    want(r.last?.how === 'looking' && !r.last.paid && r.coins === r.coins0 && r.hp === r.hp0, `${h}: just looking went ${js(r.last)}, ${r.coins0 - r.coins} coins`);
    want(r.said[r.said.length - 1]?.text === HOUSES[h].lines.looking, `${h}: just looking ended with “${r.said[r.said.length - 1]?.text}”`);
    want(only(diff(before, copy()), []).length === 0, `${h}: just looking changed ${diff(before, copy())} in the save`);
    // 5 coins: every dish greyed, the free reply is the only one
    const keep = S.getState().coins;
    const off0 = offPicked;
    const r2 = await meal(id, { coins: 5 });
    await standUp();
    const menu = r2.said.find((x) => x.text === HOUSES[h].lines.menu);
    want(menu && menu.replies.filter((x) => x.price).every((x) => x.off) && !menu.replies[menu.replies.length - 1].off, `${h}: with 5 coins the card is ${js(menu?.replies)}`);
    want(r2.last?.how === 'looking' && S.getState().coins === 5 && offPicked === off0, `${h}: with 5 coins the meal went ${js(r2.last)}`);
    S.getState().coins = keep;
    // the purse short at the set-down (spent between the order and the dish): the short line, nothing charged
    const r3 = await meal(id, { pick: [0], stop: (s) => s.meal.item && !s.meal.paid && s.meal.phase !== 'order' });
    S.getState().coins = 3;
    const r4 = await run(60, () => !!dining.state().meal);
    await standUp();
    want(S.getState().coins === 3 && dining.state().last?.how === 'short' && !dining.state().last.paid && dishesOnTables() === 0, `${h}: short at the set-down: ${js(dining.state().last)}, ${S.getState().coins} coins, ${dishesOnTables()} dishes left`);
    want(seen.said[seen.said.length - 1]?.text === HOUSES[h].lines.short, `${h}: short at the set-down said “${seen.said[seen.said.length - 1]?.text}”`);
    S.getState().coins = keep;
    void r3;
    void r4;
  }
  say('just looking costs nothing and changes nothing; a card he cannot pay is greyed but its free reply; short at the set-down: the short line, nothing charged, the dish away');
}

// ---------------------------------------------------------------- the usual, from the third visit; the sleepy card
{
  for (const h of ORDER) {
    reset();
    const id = spotsOf(h).find((s) => !s.off).id;
    const usual = HOUSES[h].manner === 'lively' ? 1 : 1;
    const item = HOUSES[h].menu[usual];
    facts = { name: 'Wat', doneToday: [] };
    for (let v = 0; v < 2; v++) {
      const r = await meal(id, { pick: [usual] });
      await standUp();
      want(!r.said.some((x) => x.text === DINING.usualLineOf(h, 'Wat')), `${h}: “the usual” offered on visit ${v + 1}`);
      if (v === 1 && HOUSES[h].manner === 'lively') want(r.said[0].text === DINING.greetingOf(h, 'Wat', 1), `${h}: the second visit is not greeted as a return: “${r.said[0].text}”`);
    }
    const r = await meal(id, { pick: [0] });
    await standUp();
    const u = r.said.find((x) => x.text === DINING.usualLineOf(h, 'Wat'));
    want(u && u.replies[0].text === item.text && u.replies[0].price === item.price && u.replies.length === 3, `${h}: on the third visit “the usual” is ${js(u)}`);
    want(r.last?.key === item.key && sec().h[h].n === 3, `${h}: the usual brought ${r.last?.key} (visits ${sec().h?.[h]?.n})`);
    // "Something else" → the card
    const r2 = await meal(id, { pick: [1, 0] });
    await standUp();
    want(r2.last?.key === HOUSES[h].menu[0].key && r2.said.some((x) => x.text === HOUSES[h].lines.menu), `${h}: “something else” did not lead to the card: ${js(r2.last)}`);
  }
  // the sleepy card at 3:00 in a lively house; a brisk house the same at any hour
  clockNow = new RealDate(2026, 5, 3, 3, 0, 0);
  for (const h of ORDER) {
    reset();
    const id = spotsOf(h).find((s) => !s.off).id;
    const r = await meal(id, { pick: [0] });
    await standUp();
    const menu = r.said.find((x) => x.text === HOUSES[h].lines.menu);
    const want_ = DINING.cardOf(h, 3).length + 1;
    want(menu?.replies.length === want_, `${h} at 3:00: the card holds ${menu?.replies.length - 1} dishes (${want_ - 1})`);
    if (HOUSES[h].manner === 'lively') want(r.said.some((x) => x.text === HOUSES[h].lines.sleepy) && r.last?.how === 'eaten', `${h} at 3:00: no sleepy line, or no meal: ${js(r.last)}`);
    else want(!r.said.some((x) => /sleep/i.test(x.text)) && r.last?.how === 'eaten', `${h} at 3:00 is sleepy`);
  }
  clockNow = new RealDate(2026, 5, 3, 13, 0, 0);
  say('the usual offered from the third visit (and “something else” leads to the card); the sleepy cook’s shorter card at 3:00 in the lively houses only');
}

// ---------------------------------------------------------------- the greeting and the toast: a name, a deed, neither, 200 letters
{
  const deed200 = 'Walked the whole length of the river path from the mill to the old stone bridge and back again, then carried every sack of flour up the hill for the baker and still had time to read';
  want(deed200.length >= 180, `the long deed is only ${deed200.length} letters`);
  const long = `${deed200} two chapters.`.slice(0, 200);
  for (const h of LIVELY) {
    for (const [name, deed] of [['Wat', 'Read a chapter'], ['', 'Read a chapter'], ['Wat', null], ['', null], ['Wat', long], ['', long], ['Bartholomew-Anne', long], ['Wat', 'x'.repeat(300)]]) {
      const line = DINING.toastLine(h, name, deed);
      want(checkLine(line).length === 0 && line.length <= 118, `${h}: the toast for ${js([name, deed?.length])} is ${line.length} letters: “${line}”`);
      if (deed) want(/“.+”/.test(line) && (line.includes(deed) || line.includes(COMMON.cut)), `${h}: the toast does not quote the deed: “${line}”`);
      else want(line === HOUSES[h].lines.toastNone, `${h}: no deed, and the toast is “${line}”`);
      if (name && deed && deed.length < 60) want(line.includes(name), `${h}: the toast leaves out his name: “${line}”`);
      if (!name) want(!/\{|undefined|null/.test(line), `${h}: the nameless toast reads “${line}”`);
    }
    const cut = DINING.toastLine(h, 'Wat', long);
    want(cut.includes(`${COMMON.cut}”`) && !/\s\.\.\./.test(cut), `${h}: the long deed is not cut at a word with three dots: “${cut}”`);
    for (const [name, v] of [['Wat', 0], ['', 0], ['Wat', 3], ['', 3]]) {
      const g = DINING.greetingOf(h, name, v);
      want(checkLine(g).length === 0 && (name ? g.includes(name) : !g.includes('{')), `${h}: the greeting ${js([name, v])} is “${g}”`);
    }
    // in the meal itself, with neither and with the long deed
    for (const f of [{ name: '', doneToday: [] }, { name: 'Wat', doneToday: [long] }]) {
      reset();
      facts = f;
      const r = await meal(spotsOf(h).find((s) => !s.off).id, { pick: [0] });
      await standUp();
      const texts = r.said.map((x) => x.text);
      want(texts[0] === DINING.greetingOf(h, f.name, 0) && texts.includes(DINING.toastLine(h, f.name, f.doneToday[0])), `${h}: with ${js(f).slice(0, 60)} the talk was ${js(texts)}`);
    }
  }
  facts = { name: 'Wat', doneToday: [] };
  say('the toast: a name and a deed, either alone, neither, a 200-letter deed (cut at a word with three dots), a long name, a 300-letter word: each ≤ 118 letters and a quotation; the greeting with and without a name');
}

// ---------------------------------------------------------------- the hour (RULINGS R38): a whole day, no line out of its hours
{
  const unplaced = PEOPLE.hourFaults(DATA, 'dining');
  want(unplaced.length === 0, `the dining houses' lines that know the hour: ${unplaced.slice(0, 3).join(' · ')}`);
  // a meal in each lively house at every hour of a day, nothing done today (the toast's kind line): its every line
  const out = [];
  const toasts = new Set();
  let meals = 0;
  for (const hr of PEOPLE.DAY) {
    clockNow = new RealDate(2026, 5, 3, hr, 20, 0);
    for (const h of LIVELY) {
      reset();
      facts = { name: '', doneToday: [] };
      const r = await meal(spotsOf(h).find((s) => !s.off).id, { pick: [0] });
      await standUp();
      meals++;
      for (const t of PEOPLE.outOfHours(r.said.map((x) => x.text), hr)) out.push(`${h} at ${hr}:20: “${t}”`);
      const none = r.said.map((x) => x.text).find((t) => t === HOUSES[h].lines.toastNone || HOUSES[h].lines.toastNoneAlt?.includes(t));
      want(!!none && none === DINING.toastLine(h, '', null, 118, hr), `${h} at ${hr}:20: the toast with nothing done was “${none}”`);
      toasts.add(none);
    }
  }
  want(out.length === 0, `a line said out of its hours: ${out.slice(0, 4).join(' · ')}`);
  // every pick the code can make: the joke of the day for a year of dates, and the toast's kind line, at every hour
  let tried = 0;
  for (const h of LIVELY) {
    for (let day = 0; day < 366; day++) {
      const date = todayStr(new RealDate(2026, 0, 1 + day, 12, 0, 0));
      for (const hr of PEOPLE.DAY) {
        tried++;
        const j = DINING.jokeOf(h, date, hr);
        want(HOURS.fitsHour(j, hr) && HOUSES[h].jokes.includes(j), `${h} on ${date} at ${hr}: the joke “${j}” is out of its hours`);
        if (HOURS.fitsHour(DINING.jokeOf(h, date), hr)) want(j === DINING.jokeOf(h, date), `${h} on ${date} at ${hr}: the joke of the day was changed, though it fits the hour`);
      }
    }
    for (const hr of PEOPLE.DAY) want(HOURS.fitsHour(DINING.toastLine(h, '', null, 118, hr), hr), `${h} at ${hr}: the toast's kind line is out of its hours`);
  }
  clockNow = new RealDate(2026, 5, 3, 13, 0, 0);
  facts = { name: 'Wat', doneToday: [] };
  say(`the hour: ${meals} meals over a whole day (each hour at :20, both lively houses), no line out of its hours; the toast's kind line in ${toasts.size} forms by the hour; ${tried} jokes of the day picked, each in its hours`);
}

// ---------------------------------------------------------------- CUT SHORT: standing up at every moment
{
  const lines = [];
  for (const h of ['r1', 'r2']) {
    reset();
    const id = routeStats[h].id;
    // how long a whole meal takes here, to the set-down
    const whole = await meal(id, { hp: player.maxHp - 12, pick: [0] });
    await standUp();
    const until = whole.paidAt;
    note(h, 'the whole meal', js(whole.last), js(whole.said.map((x) => [x.text.slice(0, 24), x.coins, x.replies?.map((rr) => !!rr.off)])));
    let tried = 0;
    // stood up at moments through the meal until the dish is down: nothing charged, nothing mended, all clean
    for (let t = 0.05; t < until; t += Math.max(0.5, until / 24)) {
      reset();
      const r = await meal(id, { hp: player.maxHp - 12, pick: [0], stop: (s, tt) => tt >= t && !s.meal.paid });
      if (!r.cut) continue;
      await standUp();
      tried++;
      want(r.coins === r.coins0 && r.hp === r.hp0 && !sec().open && dishesOnTables() === 0, `${h}: up at ${t.toFixed(1)} s (${r.cut.phase}): ${r.coins0 - r.coins} coins, HP ${r.hp0} → ${r.hp}, open ${js(sec().open)}, ${dishesOnTables()} dishes`);
      want(dining.state().last?.how === 'cut:stood' && free(), `${h}: up at ${t.toFixed(1)} s the meal is ${js(dining.state().last)} and he is not free`);
      await run(15);
      const w = waiterOf(h);
      const post = PL[`${h}Post`];
      want(w && Math.hypot(w.x - post.x, w.z - post.z) < 0.05 && dining.state().homeward.length === 0, `${h}: up at ${t.toFixed(1)} s the waiter did not walk back to his post`);
    }
    want(tried >= 8, `${h}: only ${tried} moments tried before the dish was down`);
    // in the talks themselves (read slowly, then left: Esc), before the dish: nothing
    slow = 3;
    reset();
    const r = await meal(id, { pick: [0], stop: (s) => s.meal.phase === 'order' && s.meal.talking && pend.length > 0 });
    leaveTalk();
    slow = 0;
    await run(1);
    want(r.cut && dining.state().last?.how === 'left' && S.getState().coins === r.coins0, `${h}: the order talk left: ${js(dining.state().last)}`);
    await standUp();
    // after the dish is down (paid, not yet eaten): stood up — the meal is his
    slow = 3;
    const r2 = await meal(id, { hp: player.maxHp - 12, pick: [0], stop: (s) => s.meal.paid && !s.meal.eaten });
    slow = 0;
    leaveTalk();
    await standUp();
    const item = HOUSES[h].menu[0];
    want(r2.cut && r2.coins0 - S.getState().coins === item.price && Math.abs(player.hp - Math.min(player.maxHp, r2.hp0 + NUMBERS.plate)) < 1e-9 && !sec().open && seen.toasts.includes(COMMON.quick), `${h}: up after the dish was down: ${r2.coins0 - S.getState().coins} coins, HP ${r2.hp0} → ${player.hp}, open ${js(sec().open)}`);
    want(dining.state().last?.how === 'cut:stood' && dining.state().last.eaten && free(), `${h}: after the dish, up: ${js(dining.state().last)}`);
    // the second talk left (Esc) before "You eat.": the meal is his
    slow = 3;
    const r3 = await meal(id, { hp: player.maxHp - 12, pick: [0], stop: (s) => s.meal.phase === 'serve' && s.meal.talking && pend.length > 0 && !s.meal.eaten });
    leaveTalk();
    slow = 0;
    await run(1);
    want(r3.cut && dining.state().last?.how === 'quick' && r3.coins0 - S.getState().coins === item.price && player.hp > r3.hp0, `${h}: the second talk left: ${js(dining.state().last)}`);
    await standUp();
    // a fall, a deed's sheet, a journey, out of stamina — after the dish (abortAll, as main.js calls it)
    for (const reason of ['fell', 'lock', 'travel', 'spent']) {
      slow = 3;
      const rr = await meal(id, { hp: player.maxHp - 12, pick: [0], stop: (s) => s.meal.paid && !s.meal.eaten });
      slow = 0;
      leaveTalk();
      glue.abortAll(reason);
      await run(0.3);
      const paid = rr.coins0 - S.getState().coins;
      if (reason === 'fell') want(paid === 0 && player.hp === rr.hp0 && !sec().open, `${h}: a fall after the dish: ${paid} coins kept, HP ${rr.hp0} → ${player.hp}`);
      else want(paid === item.price && player.hp > rr.hp0 && !sec().open, `${h}: ${reason} after the dish: ${paid} coins, HP ${rr.hp0} → ${player.hp}`);
      want(free() && glue.state().timers === 0 && dining.state().timers === 0, `${h}: after abortAll('${reason}') he is not free, or a timer is left`);
      // and before it
      const rb = await meal(id, { pick: [0], stop: (s) => s.meal.phase === 'come' || s.meal.phase === 'set' || s.meal.phase === 'fetch' });
      glue.abortAll(reason);
      await run(0.3);
      want(S.getState().coins === rb.coins0 && free() && dishesOnTables() === 0, `${h}: abortAll('${reason}') before the dish: ${rb.coins0 - S.getState().coins} coins, free ${free()}`);
      const w = waiterOf(h);
      const post = PL[`${h}Post`];
      want(Math.hypot(w.x - post.x, w.z - post.z) < 0.05, `${h}: after abortAll('${reason}') the waiter is not at his post`);
    }
    lines.push(`${h}: ${tried} moments before the dish`);
  }
  // a reload with a price open: handed back, `open` gone; abort with nothing in hand is safe
  reset();
  const s = ctx.state.martiaSave('dining');
  s.open = { coins: 12, date: today() };
  S.commitMartia('martia');
  const c0 = S.getState().coins;
  const t0 = seen.toasts.length;
  dining.abort('reload');
  want(S.getState().coins === c0 + 12 && !sec().open, `after a reload with 12 open: ${S.getState().coins - c0} back, open ${js(sec().open)}`);
  // (RULINGS R43, review 4-3: the price handed back is told, once)
  want(js(seen.toasts.slice(t0)) === js([String(COMMON.reload ?? '(no line)').replace('{coins}', '12')]), `after a reload with 12 open the toasts were ${js(seen.toasts.slice(t0))}`);
  dining.abort('reload');
  for (const reason of ['fell', 'spent', 'travel', 'lock', 'left', 'stood', 'reload']) dining.abort(reason);
  want(S.getState().coins === c0 + 12 && free(), 'abort with nothing in hand moved coins or left him held');
  say(`cut short: ${lines.join('; ')} — nothing charged; the order talk left, nothing; after the dish up, a talk left, a sheet, a journey: the meal his; a fall and a reload: the price back`);
}

// ---------------------------------------------------------------- a talk the game will not open yet; the waiter's ways in play
{
  reset();
  const id = routeStats.r3.id;
  refuse = 5;
  const r = await meal(id, { pick: [0] });
  await standUp();
  want(r.last?.how === 'eaten' && refuse === 0, `with the first 5 asks refused the meal went ${js(r.last)}`);
  refuse = 10000;
  const r2 = await meal(id, { pick: [0], cap: 40 });
  refuse = 0;
  await standUp();
  want(r2.last?.how === 'left' && r2.coins === r2.coins0, `a talk never opened: ${js(r2.last)}`);
  say('a talk the game will not open yet is asked again (and given up after NUMBERS.retries, nothing charged)');
}

// ---------------------------------------------------------------- vet, the row, nothing hailed, dispose
{
  const good = [{}, { h: {} }, { h: { r1: { n: 2, usual: 'pork' } } }, { h: { r2: { n: 0 } }, open: { coins: 21, date: '2026-06-03' } }, { open: { coins: 10, date: '2026-01-01' } }];
  for (const g of good) want(dining.vet(g) === true, `vet refuses ${js(g)}`);
  const junk = [null, 5, 'x', [], { x: 1 }, { h: [] }, { h: { r9: { n: 1 } } }, { h: { r1: { n: -1 } } }, { h: { r1: { n: 1.5 } } }, { h: { r1: { n: '2' } } }, { h: { r1: { usual: 'soup' } } }, { h: { r1: { n: 1, x: 1 } } }, { h: { r1: null } },
    { open: {} }, { open: { coins: 0, date: '2026-06-03' } }, { open: { coins: 99, date: '2026-06-03' } }, { open: { coins: 12, date: 'today' } }, { open: { coins: 12, date: '2026-06-03', more: 1 } }, { open: [12] }];
  for (const j of junk) want(dining.vet(j) === false, `vet passes the junk ${js(j)}`);
  // the row: dine at 1–4 sets him at a free chair of that house; the wrong words fail; dine reset forgets him
  const row = seen.added[0];
  const fail = (line) => {
    throw new Error(line);
  };
  for (let n = 1; n <= 4; n++) {
    const h = ORDER[n - 1];
    const done = row.run(['at', String(n)], { martia: glue }, { fail });
    await run(0.3);
    const a = glue.nearest();
    want(done === COMMAND.done.at.replace('{house}', HOUSES[h].name) && a && a.spot.data?.house === h && !a.spot.off, `dine at ${n}: “${done}”, E would do ${a?.id}`);
    want(checkLine(done).length === 0, `the row's answer “${done}”: ${checkLine(done)}`);
  }
  for (const args of [['at', '5'], ['at', 'x'], ['at'], ['soup'], []]) {
    let threw = null;
    try {
      row.run(args, { martia: glue }, { fail });
    } catch (e) {
      threw = e.message;
    }
    want(threw && Object.values(COMMAND.fail).includes(threw), `dine ${args.join(' ')} answered ${threw}`);
  }
  reset();
  const m = ctx.state.martiaSave('dining');
  m.h = { r1: { n: 5, usual: 'pork' } };
  S.commitMartia('martia');
  want(row.run(['reset'], { martia: glue }, { fail }) === COMMAND.done.reset && js(sec()) === '{}', `dine reset left ${js(sec())}`);
  let threw = null;
  try {
    row.run(['at', '1'], {}, { fail });
  } catch (e) {
    threw = e.message;
  }
  want(threw === COMMAND.fail.city, `with no city the row answered ${threw}`);
  want(glue.state().hails === 0, `${glue.state().hails} call-outs were made`);
  want(dining.busy() === false, 'the district is busy');
  want(seen.errors.length === 0, `console.error was called: ${seen.errors.slice(0, 3)}`);
  // dispose: every figure and dish taken out of the city's live group
  dining.dispose();
  want(city.live.children.length === liveBefore, `after dispose the city's live group holds ${city.live.children.length} (it held ${liveBefore})`);
  say('vet passes the sound sections and refuses junk; the row dine (also dining): at 1–4, reset, the wrong words fail; nothing hailed; dispose leaves nothing');
}

// ---------------------------------------------------------------- under quiet (the smoke's default): the waiter is there, the meal runs whole
{
  glue = initMartia({ ...game, quiet: true }, { table: [ROW] });
  dining = glue.districts.dining;
  ctx = glue.ctx;
  want(glue.ctx.quiet === true, 'the second glue is not quiet');
  reset();
  for (const h of ['r1', 'r4']) {
    const id = spotsOf(h).find((s) => !s.off).id;
    const r = await meal(id, { hp: player.maxHp - 12, pick: [0] });
    await standUp();
    want(r.last?.how === 'eaten' && r.coins0 - r.coins === HOUSES[h].menu[0].price && r.worstShown >= 1 && r.worstShown <= NUMBERS.figures, `${h} under quiet: ${js(r.last)}, ${r.worstShown} shown`);
  }
  want(glue.state().hails === 0 && seen.errors.length === 0, `under quiet: ${glue.state().hails} call-outs, errors ${seen.errors.slice(0, 2)}`);
  dining.dispose();
  want(city.live.children.length === liveBefore, `after the quiet district's dispose the city's live group holds ${city.live.children.length} (it held ${liveBefore})`);
  say('under quiet the waiter is there and a meal runs whole (r1, r4); nothing hailed');
}

// ---------------------------------------------------------------- (added by the CHECKER) the row while seated; a page closed
// after the dish; a city with no restaurants site (the contract bench's FIXTURE city)
{
  glue = initMartia(game, { table: [ROW] });
  dining = glue.districts.dining;
  ctx = glue.ctx;
  reset();
  const row = seen.added[seen.added.length - 1];
  const fail = (line) => {
    throw new Error(line);
  };
  // dine reset while seated before the dish: no coin, no meal, and him up (never left sitting with every chair off)
  const id = spotsOf('r1').find((s) => !s.off).id;
  const r = await meal(id, { pick: [0], stop: (s) => s.meal.phase === 'fetch' });
  row.run(['reset'], { martia: glue }, { fail });
  await run(0.3);
  want(r.cut && !ctx.seated() && !dining.state().meal && S.getState().coins === r.coins0 && free(), `dine reset while seated at a meal: seated ${!!ctx.seated()}, meal ${js(dining.state().meal)}, ${r.coins0 - S.getState().coins} coins`);
  // dine at 2 while at a meal in r1: up, nothing charged, at Quick Plate
  const r2 = await meal(id, { pick: [0], stop: (s) => s.meal.phase === 'fetch' });
  row.run(['at', '2'], { martia: glue }, { fail });
  await run(0.3);
  want(r2.cut && !ctx.seated() && !dining.state().meal && S.getState().coins === r2.coins0 && dining.state().active === 'r2', `dine at 2 while at a meal in r1: seated ${!!ctx.seated()}, ${r2.coins0 - S.getState().coins} coins, at ${dining.state().active}`);
  // paid, not yet eaten, and the page closed (the district disposed): the price waits in `open`, and the next load
  // (a new glue: abort('reload')) hands it back
  reset();
  slow = 3;
  const r3 = await meal(spotsOf('r2').find((s) => !s.off).id, { pick: [0], stop: (s) => s.meal.paid && !s.meal.eaten });
  slow = 0;
  leaveTalk();
  const price = HOUSES.r2.menu[0].price;
  dining.dispose();
  want(r3.cut && S.getState().coins === r3.coins0 - price && sec().open?.coins === price && dishesOnTables() === 0 && !ctx.seated(), `the page closed after the dish: ${S.getState().coins} coins (had ${r3.coins0}), open ${js(sec().open)}`);
  glue = initMartia(game, { table: [ROW] });
  dining = glue.districts.dining;
  ctx = glue.ctx;
  want(S.getState().coins === r3.coins0 && !sec().open, `at the next load: ${S.getState().coins} coins (had ${r3.coins0}), open ${js(sec().open)}`);
  dining.dispose();
  // (RULINGS R43, review 4-4) the price open in a section that is bad elsewhere: vetted on its own and handed back,
  // and told; the rest of the section dropped
  st.coins = r3.coins0 - price;
  st.martia.dining = { open: { coins: price, date: today() }, h: 'junk' };
  const t44 = seen.toasts.length;
  glue = initMartia(game, { table: [ROW] });
  dining = glue.districts.dining;
  ctx = glue.ctx;
  want(S.getState().coins === r3.coins0 && js(sec()) === '{}' && seen.toasts.slice(t44).includes(String(COMMON.reload ?? '(no line)').replace('{coins}', String(price))), `a bad section with ${price} open: ${S.getState().coins} coins (had ${r3.coins0}), the section ${js(sec())}, toasts ${js(seen.toasts.slice(t44))}`);
  dining.dispose();
  // a city with no restaurants site: the district is made, quiet, and throws nothing
  const fx = { ...ctx, city: { ...ctx.city, sites: { ...ctx.city.sites } } };
  delete fx.city.sites.restaurants;
  let d = null;
  let err = null;
  try {
    d = DINING.createDining(fx);
    d.update(0.1);
    d.step(0.1);
    d.state();
    for (const reason of ['reload', 'stood', 'fell', 'left']) d.abort(reason);
    d.vet({});
    d.busy();
    d.interact({ district: 'dining', kind: 'sit', data: { house: 'r1' } });
    d.dispose();
  } catch (e) {
    err = e;
  }
  want(d && !err, `in a city with no restaurants site the district threw: ${err?.message}`);
  let threw = null;
  try {
    d.command(['at', '1'], fail);
  } catch (e) {
    threw = e.message;
  }
  want(threw === COMMAND.fail.city, `with no restaurants site dine at 1 answered ${threw}`);
  want(city.live.children.length === liveBefore && seen.errors.length === 0, `after the checker's block: the live group holds ${city.live.children.length} (${liveBefore}), errors ${seen.errors.slice(0, 2)}`);
  say('the row while seated (reset, at 2): him up, nothing charged; a page closed after the dish: the price back at the next load; no restaurants site: made and quiet');
}

// ---------------------------------------------------------------- RULINGS R43, review 4-2: E pressed quickly never orders
{
  const priced = seen.said.filter((x) => x.replies?.some((r) => Number.isFinite(r.price)));
  const loose = priced.filter((x) => !x.deliberate);
  want(priced.length > 0 && loose.length === 0, `of ${priced.length} talks with a priced reply ${loose.length} were not deliberate: ${js(loose.slice(0, 2).map((x) => x.text))}`);
  say(`deliberate: all ${priced.length} talks with a priced reply (the usual, the card) passed deliberate`);
}

const secs = ((performance.now() - T0) / 1000).toFixed(1);
if (faults.length) {
  say(`\n${faults.length} FAULTS (of ${checks} checks, ${secs} s):`);
  for (const f of faults.slice(0, 80)) say(`  ✗ ${f}`);
  process.exit(1);
}
say(`all good: ${checks} checks (${secs} s)`);
process.exit(0);
