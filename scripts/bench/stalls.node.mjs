// THE STRIP, PROVED IN PLAIN NODE (a dev tool, not the game). Owner: STRIP (the strip builder).
//   node scripts/bench/stalls.node.mjs        one `all good: …` line at the end, or the faults and exit 1
// It builds the whole world as main.js does, loads the REAL city (world.martia.load()), makes the glue
// (src/martia/martia.js initMartia) with a fake game whose save functions are state.js's OWN (as main.js hands
// them: spendCoins, addCoins, commitMartia, hasMet, meet, getState) and proves the site `strip` and the district
// `stalls`:
//   · THE SITE: built inside its ground (gateSquare, strip, clockSquare, northAvenue); every solid thing a Strip
//     stall's own pitch (plan.STALLS, exactly its footprint; clear of the carriageway's middle 6) or inside a keep
//     rect; no collider on a crowd LANE's band; ≤ 110 colliders; the stalls' counters and the benches stop a walking
//     man; every seat's stand point is clear; every kit write made in buildStrip (after furnishAll() and a minute of
//     stepping every spot of city.sites.strip is one of city.spots, and the city's colliders hold the site's own);
//   · ON FOOT (martia-node.mjs's own flood: a circle r 0.35 on a 0.35 grid from outside the South Gate) every spot
//     of the strip is reached; there are no rooms here, so no horse is tried in one;
//   · THE TALKS, every one walked to every end (each line through checkLine, each reply ≤ 60 letters; no line here
//     carries his name or a deed): a bite costs its price and mends DATA.heal HP, never past full, and changes
//     NOTHING else in the save (field by field); hale, it is eaten for pleasure; a bite he cannot pay for is greyed;
//     the LOAF costs CONFIG's price, lays one loaf in, is refused at CONFIG.chest.larderCap, and changes nothing
//     else; goods are looked at and nothing is sold; the guards' lines by day and by night, the newcomer's rule
//     once; the city map's lists; city-board opens the panel 'board' (the village's own) and nothing else;
//   · BY THE CLOCK, over every hour of a week: at least 5 food stalls and the baker open; all 24 from 8 to 22;
//     one night's open stalls the same all night; the shut ones' spots off; the jack strikes ONCE on each change of
//     the hour (168 in the week), heard as the clock's own one-blow tone (audio.js sfx.strike, never a sword's
//     clash: R37), never at the first look and never under quiet; the hands at four pinned times on
//     all four dials, and at a fifth seen from Gate Square (beyond the gears' reach: written once a minute);
//   · CALL-OUTS: over ten minutes on the Strip ctx.hail is asked at most once in 30 s, by a shown holder of an
//     open stall with one of his own calls; under quiet, never; ≥ 40 distinct calls;
//   · PEOPLE: the four guards stand on the ground (inside the keeps) and are shown when he is by their gate;
//     walking him from outside the South Gate up the Strip, round Clock Square's keep and out along the avenue,
//     never more than the ceiling (6: R22's 8 lowered by R37 (e)) of the strip's figures shown at any step; a hidden holder shown at once for E;
//   · abort from every state (seated, mid-strike, mid-walk) leaves him free, nothing striking, the glue's keys
//     free; a bench he sits on is not offered to E again until he is up; vet rejects junk; the test world's row
//     `strip` (handed a DOOR-shaped game.martia, as main.js hands it; `strip go` from a bench stands him up first
//     and he stays where it set him); dispose takes everything out;
//   · every string of data/stalls.js through checkLine; the sacred rule's grep over the five files.
// The clock of the save is held at 2026-12-07 13:00 (as martia-node.mjs holds it); the city's clock is the fake
// game's, set by hand. Runs in about half a minute.
import './ascent-dom.mjs';
import { readFileSync, readdirSync } from 'node:fs';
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

const faults = [];
let checks = 0;
const want = (ok, what) => {
  checks++;
  if (!ok) faults.push(what);
  return !!ok;
};
const say = (...a) => console.log(...a);
const js = (v) => JSON.stringify(v);

const THREE = await import('three');
const { buildWorld } = await import('../../src/scene/world.js');
const { toWorld, toMap } = await import('../../src/scene/realm.js');
const LAND = await import('../../src/scene/martiaLand.js');
const { PLAN, stallRect } = await import('../../src/scene/martia/plan.js');
const { createKit } = await import('../../src/scene/martia/citykit.js');
const { buildStrip } = await import('../../src/scene/martia/sites/strip.js');
const { solidAt } = await import('../../src/combat/bump.js');
const { reaches } = await import('../../src/scene/floors.js');
const { checkLine, stringsIn, lettersOf } = await import('./martia-words.mjs');
const S = await import('../../src/state/state.js');
const { CONFIG } = await import('../../src/state/config.js');
const { DATA } = await import('../../src/martia/data/stalls.js');
const STALLS = await import('../../src/martia/stalls.js');
const { DISTRICT_TABLE, initMartia } = await import('../../src/martia/martia.js');
const HOURS = await import('../../src/martia/data/hours.js');
const PEOPLE = await import('./martia-people.mjs');

const { SITES, LANES } = PLAN;
const GROUND = ['gateSquare', 'strip', 'clockSquare', 'northAvenue'];
const KEEPS = [...SITES.gateSquare.keep, ...SITES.clockSquare.keep, ...SITES.northAvenue.keep];
const STRIP_STALLS = PLAN.STALLS.filter((s) => s.kind === 'food' || s.kind === 'goods');
const inR = (r, x, z, pad = 0) => x >= r.x0 - pad && x <= r.x1 + pad && z >= r.z0 - pad && z <= r.z1 + pad;
const map = (p) => {
  const m = toMap(p.x, p.z);
  return { mx: m.x, mz: m.z };
};

// ================================================================ THE DATA
{
  want(Object.keys(DATA.stalls).length === 24 && STRIP_STALLS.every((s) => DATA.stalls[s.id]), `data/stalls.js has a row for ${Object.keys(DATA.stalls).length} stalls, not every Strip pitch`);
  const food = STRIP_STALLS.filter((s) => s.kind === 'food');
  const goods = STRIP_STALLS.filter((s) => s.kind === 'goods');
  want(food.length >= 14 && goods.length >= 6, `the Strip has ${food.length} food and ${goods.length} goods stalls (≥ 14 and ≥ 6)`);
  for (const s of food) {
    const r = DATA.stalls[s.id];
    want(r.bite && Number.isInteger(r.bite.price) && r.bite.price >= 3 && r.bite.price <= 8 && r.greet && r.eat && r.hale && r.calls?.length >= 2, `the food stall ${s.id} lacks a bite of 3–8 coins, its lines or its calls`);
  }
  for (const s of goods) {
    // (RULINGS R43, owner-2: a goods stall sells nothing, so nothing on it names a price — its look, bye or calls)
    const r = DATA.stalls[s.id];
    const priced = [r.look, r.bye, ...(r.calls ?? [])].filter((l) => /\bcoins?\b/i.test(l ?? ''));
    want(!r.bite && r.look && r.bye && priced.length === 0, `the goods stall ${s.id} sells something, or names a price: ${js(priced)}`);
  }
  const wares = new Set(food.map((s) => DATA.stalls[s.id].ware));
  want(wares.size === food.length, 'two food stalls sell the same food');
  want(DATA.stalls[DATA.baker] && food.some((s) => s.id === DATA.baker), `the baker ${DATA.baker} is no food stall of the plan`);
  const loaf = CONFIG.shop.items.find((i) => i.id === 'loaf');
  want(DATA.loaf.price === loaf.price && DATA.loaf.cap === CONFIG.chest.larderCap, `the loaf is ${js(DATA.loaf)}, the config says price ${loaf.price}, cap ${CONFIG.chest.larderCap}`);
  want(DATA.heal === 4, `a bite mends ${DATA.heal}, not 4`);
  want(DATA.figures.max === 6, `the strip's figure ceiling is ${DATA.figures.max}, not 6 (RULINGS R22, lowered by R37 (e))`);
  const calls = Object.values(DATA.stalls).flatMap((r) => r.calls);
  want(new Set(calls).size >= 40, `only ${new Set(calls).size} distinct calls (≥ 40)`);
  let read = 0;
  for (const s of stringsIn(DATA)) {
    const f = checkLine(s);
    read++;
    want(f.length === 0, `data/stalls.js: “${s}”: ${f.join('; ')}`);
  }
  say(`data: ${food.length} food stalls, ${goods.length} goods stalls, ${new Set(calls).size} distinct calls, ${read} strings through checkLine`);
}

// ================================================================ THE SITE, BUILT ON ITS OWN (its kit's stores)
const kit = createKit({ root: new THREE.Group(), live: new THREE.Group(), siteId: 'strip' });
const built = buildStrip(kit, PLAN);
const store = kit.store;
{
  want(store.colliders.length <= 110, `the site has ${store.colliders.length} colliders (110 at most)`);
  // each collider in MAP numbers: a rect (the site writes them unturned on the map) or a circle
  const TURNED = (c) => {
    const m = toMap(c.x, c.z);
    if (c.r !== undefined) return { kind: 'circle', mx: m.x, mz: m.z, r: c.r, x0: m.x - c.r, x1: m.x + c.r, z0: m.z - c.r, z1: m.z + c.r };
    return { kind: 'rect', mx: m.x, mz: m.z, x0: m.x - c.halfX, x1: m.x + c.halfX, z0: m.z - c.halfZ, z1: m.z + c.halfZ };
  };
  const cs = store.colliders.map(TURNED);
  const near = (a, b) => Math.abs(a - b) < 1e-6;
  let atPitch = 0;
  for (const c of cs) {
    const pitch = STRIP_STALLS.map(stallRect).find((r) => near(r.x0, c.x0) && near(r.x1, c.x1) && near(r.z0, c.z0) && near(r.z1, c.z1));
    if (pitch) {
      atPitch++;
      want(c.x0 >= 3 - 1e-6 || c.x1 <= -3 + 1e-6, `a stall stands in the carriageway's middle 6 (x ${c.x0}…${c.x1})`);
      continue;
    }
    want(KEEPS.some((k) => c.x0 >= k.x0 - 1e-6 && c.x1 <= k.x1 + 1e-6 && c.z0 >= k.z0 - 1e-6 && c.z1 <= k.z1 + 1e-6), `a solid thing of the site at map (${c.mx.toFixed(2)}, ${c.mz.toFixed(2)}) is neither a stall pitch nor inside a keep rect`);
  }
  want(atPitch === STRIP_STALLS.length, `${atPitch} stall colliders lie exactly on the ${STRIP_STALLS.length} Strip pitches`);
  // no collider on a crowd lane's band (sampled every 0.2 along each lane, distance to the shape > its half)
  const distTo = (c, x, z) => (c.kind === 'circle' ? Math.hypot(x - c.mx, z - c.mz) - c.r : Math.hypot(Math.max(0, c.x0 - x, x - c.x1), Math.max(0, c.z0 - z, z - c.z1)));
  let onLane = [];
  for (const l of LANES) {
    const len = Math.hypot(l.bx - l.ax, l.bz - l.az);
    const n = Math.max(1, Math.ceil(len / 0.2));
    for (const c of cs) {
      if (Math.min(c.x1, c.x0) > Math.max(l.ax, l.bx) + l.half + 1 || Math.max(c.x0, c.x1) < Math.min(l.ax, l.bx) - l.half - 1) continue;
      if (c.z0 > Math.max(l.az, l.bz) + l.half + 1 || c.z1 < Math.min(l.az, l.bz) - l.half - 1) continue;
      for (let i = 0; i <= n; i++) {
        const x = l.ax + ((l.bx - l.ax) * i) / n;
        const z = l.az + ((l.bz - l.az) * i) / n;
        if (distTo(c, x, z) < l.half) {
          onLane.push(`${l.id} at (${x.toFixed(1)}, ${z.toFixed(1)})`);
          break;
        }
      }
    }
  }
  want(onLane.length === 0, `colliders of the site lie on crowd lanes: ${onLane.slice(0, 4).join('; ')}`);
  // everything the site wrote lies on its ground
  const ground = GROUND.map((id) => SITES[id]);
  const off = [...cs.map((c) => [c.mx, c.mz]), ...store.spots.map((s) => [map(s).mx, map(s).mz]), ...Object.values(store.marks).map((m) => [map(m).mx, map(m).mz])].filter(([x, z]) => !ground.some((g) => inR(g, x, z)));
  want(off.length === 0, `the site writes outside its ground: ${off.slice(0, 3).map((p) => `(${p.map((v) => v.toFixed(1))})`).join(' ')}`);
  // the spots: every one names 'stalls', a kind of the kit's, one id each; the ids R1 asks for
  const ids = store.spots.map((s) => s.id);
  want(store.spots.every((s) => s.district === 'stalls'), 'a spot of the site does not name the district stalls');
  want(['city-map', 'city-board', 'city-map-clock'].every((id) => ids.includes(id)) && !ids.includes('board'), `the boards' spots are ${ids.filter((i) => i.includes('board') || i.includes('map'))} (city-board and city-map; never board)`);
  want(STRIP_STALLS.every((s) => store.spots.find((p) => p.id === s.id)?.kind === (s.kind === 'food' ? 'buy' : 'talk')), 'a stall has no spot of its kind (food: buy, goods: talk)');
  want(['south-w', 'south-e', 'north-w', 'north-e'].every((g) => ids.includes(`guard-${g}`)), 'a guard has no spot');
  for (const s of store.spots) want(checkLine(s.label).length === 0, `the spot ${s.id}'s label “${s.label}”: ${checkLine(s.label)}`);
  // the places stalls.js builds at
  const P = store.places;
  want(Array.isArray(P.stalls) && P.stalls.length === 24 && P.stalls.every((s) => Number.isFinite(s.x) && Number.isFinite(s.facing) && s.awning?.length === 2), 'places.stalls is not 24 WORLD stalls with their awning colors');
  want(new Set(P.stalls.map(s => s.awning.join('/'))).size === 24, 'two traders share the same awning dyes');
  want(Array.isArray(P.holders) && P.holders.length === 24, 'places.holders is not 24');
  want(Array.isArray(P.guards) && P.guards.length === 4, 'places.guards is not 4');
  want(P.clock && P.clock.dial && P.clock.gears?.length >= 3 && P.clock.jack && P.clock.gong, 'places.clock lacks its dial, gears, jack or gong');
  // the guards on the ground: inside the keeps (the South Gate's in Gate Square's, the North Gate's in North Avenue's)
  for (const g of P.guards) {
    const m = map(g);
    const keeps = g.gate === 'south' ? SITES.gateSquare.keep : SITES.northAvenue.keep;
    want(keeps.some((k) => inR(k, m.mx, m.mz, -0.3)), `the guard ${g.id} stands at map (${m.mx.toFixed(2)}, ${m.mz.toFixed(2)}), not 0.3 inside a keep of his gate`);
  }
  // the holders stand behind their counters, inside the pitch
  for (const h of P.holders) {
    const s = STRIP_STALLS.find((x) => x.id === h.id);
    const m = map(h);
    want(s && inR(stallRect(s), m.mx, m.mz), `the holder of ${h.id} stands outside his stall`);
  }
  // furnish() makes meshes only: no store grows
  const counts = () => js([store.colliders.length, store.spots.length, store.rooms.length, store.sightBoxes.length, Object.keys(store.marks).length, Object.keys(store.places).length, store.doorways.length]);
  const before = counts();
  built.furnish();
  built.setNight(1);
  built.setNight(0);
  want(counts() === before, 'furnish() / setNight() wrote to the kit');
  let tris = 0;
  let draws = 0;
  kit.group.traverse((o) => {
    if (o.isMesh) {
      draws++;
      tris += (o.geometry.index?.count ?? o.geometry.attributes.position.count) / 3;
    }
  });
  const painted = kit.group.getObjectByName('martia-strip-traders');
  want(draws === 4 && painted?.geometry.index.count === P.stalls.length * 6, 'one shared name atlas should add one draw and one quad per stall');
  say(`site: ${store.colliders.length} colliders (${atPitch} stall pitches, ${store.colliders.length - atPitch} in keeps), ${store.spots.length} spots, ${store.sightBoxes.length} sight box; ${draws} meshes, ${tris} triangles`);
}

// ================================================================ THE WORLD AND THE REAL CITY
S.loadState();
const scene = new THREE.Scene();
const nowWorld = new Date();
const world = buildWorld(scene, () => nowWorld, () => nowWorld, { village: 'in', flaxwife: 'in', clerkwife: 'in', farmer: 'in' });
const city = await world.martia.load();
const site = city.sites.strip;
want(!!site, 'the real city has no site strip');
{
  // the city's colliders hold the site's own (the same numbers)
  const key = (c) => (c.r !== undefined ? `c${c.x.toFixed(4)},${c.z.toFixed(4)},${c.r}` : `r${c.x.toFixed(4)},${c.z.toFixed(4)},${c.halfX.toFixed(4)},${c.halfZ.toFixed(4)}`);
  const all = new Set(city.colliders.map(key));
  want(store.colliders.every((c) => all.has(key(c))), 'the city does not hold every collider the site wrote');
  want(site.spots.length === store.spots.length, `the city's site has ${site.spots.length} spots, the site wrote ${store.spots.length}`);
}

// the colliders a man meets, bucketed (martia-node.mjs's own way)
const man = world.colliders.filter((c) => reaches(c, 0));
const CELL = 4;
const buckets = new Map();
for (const c of man) {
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
    (buckets.get(k) ?? buckets.set(k, []).get(k)).push(c);
  }
}
const nearC = (x, z) => buckets.get(`${Math.floor(x / CELL)},${Math.floor(z / CELL)}`) ?? [];
const solidW = (x, z, pad) => solidAt(nearC(x, z), x, z, pad);
const solidM = (mx, mz, pad) => {
  const w = toWorld(mx, mz);
  return solidW(w.x, w.z, pad);
};

// counters, benches and boards stop a walking man; every seat's stand point and every spot's point is clear
{
  for (const s of STRIP_STALLS) want(solidM(s.mx, s.mz, 0.35), `a walking man passes through the stall ${s.id}`);
  for (const sp of site.spots) {
    want(!solidW(sp.x, sp.z, 0.35), `the spot ${sp.id}'s own point is inside something solid`);
    if (sp.seat) want(solidW(sp.seat.x, sp.seat.z, 0.1) && !solidW(sp.seat.stand.x, sp.seat.stand.z, 0.35), `the bench ${sp.id}: its seat is not solid, or its stand point is not clear`);
  }
}

// ---------------------------------------------------------------- ON FOOT: the flood from outside the South Gate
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
  const N = nx * nz;
  const free = new Int8Array(N).fill(-1);
  const isFree = (i, j) => {
    const k = j * nx + i;
    if (free[k] < 0) {
      const [x, z] = at(i, j);
      free[k] = solidM(x, z, 0.35) ? 0 : 1;
    }
    return free[k] === 1;
  };
  const reached = new Uint8Array(N);
  const queue = new Int32Array(N);
  let head = 0;
  let tail = 0;
  const [si, sj] = cell(GATES.south.x, CITY.z1 + 3);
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
      if (!inside(ax, az)) continue;
      reached[kk] = 1;
      queue[tail++] = kk;
    }
  }
  const reachedAt = (x, z, r = 0.6) => {
    const [ci, cj] = cell(x, z);
    const n = Math.ceil(r / step);
    for (let i = ci - n; i <= ci + n; i++) for (let j = cj - n; j <= cj + n; j++) if (i >= 0 && j >= 0 && i < nx && j < nz && reached[j * nx + i]) return true;
    return false;
  };
  const missed = site.spots.filter((sp) => {
    const m = map(sp);
    return !reachedAt(m.mx, m.mz, Math.min(0.6, sp.radius));
  });
  want(missed.length === 0, `on foot from the South Gate the flood does not reach the spots ${missed.map((s) => s.id).join(', ')}`);
  say(`on foot: every one of the ${site.spots.length} spots reached from outside the South Gate`);
}

// ================================================================ THE GLUE, WITH A FAKE GAME AND THE REAL SAVE FUNCTIONS
const save = S.getState();
const seen = { toasts: [], opened: [], added: [], said: [], clash: [], strike: [], hails: [], talkTo: [] };
const hpSeen = [];
const player = {
  pos: { x: 0, y: 0, z: 0 },
  riding: null,
  hp: 10,
  maxHp: 10,
  onHpChange: (h) => hpSeen.push(h),
  peaceful: true,
  paceCap: null,
  mode: 'walk',
  facing: 0,
  sitAtDesk() {
    this.mode = 'desk';
    return true;
  },
  leaveDesk() {
    this.mode = 'walk';
  },
  groundAt: () => 0,
  setEnabled() {},
  faceToward() {},
};
let picks = []; // the replies he will choose, in turn (else the first that is not off)
const pricedTalks = []; // every talk with a priced reply, and whether it was deliberate (RULINGS R43, review 4-2)
let clockNow = new RealDate(2026, 5, 3, 13, 0, 0);
const runTalk = async (script) => {
  const box = {
    say: async (who, text, o = {}) => {
      const replies = o.replies ?? null;
      seen.said.push({ who, text, replies: replies ? replies.map((r) => (typeof r === 'string' ? { text: r } : r)) : null, narrate: !!o.narrate });
      if (replies?.some((r) => r && typeof r === 'object' && Number.isFinite(r.price))) pricedTalks.push({ text, deliberate: o.deliberate === true }); // (R43 4-2)
      if (!replies) return undefined;
      let i = picks.length ? picks.shift() : replies.findIndex((r) => !(r && typeof r === 'object' && r.off));
      if (replies[i] && typeof replies[i] === 'object' && replies[i].off) {
        faults.push(`the fake picked a reply that is off: “${replies[i].text}”`);
        i = replies.length - 1;
      }
      return i;
    },
    pause: async () => {},
    wait: async (who, p) => p,
    left: () => false,
  };
  await script(box);
  return true;
};
function makeGame(quiet) {
  return {
    scene,
    world,
    player,
    camera: new THREE.PerspectiveCamera(60, 1.6, 0.1, 900),
    orbitCam: {},
    quiet,
    toast: (t) => seen.toasts.push(t),
    caption: () => {},
    runTalk,
    talkTo: async (npc, script) => (seen.talkTo.push(npc), script()),
    talking: () => false,
    sfx: { clash: (v) => seen.clash.push(v), strike: (v) => seen.strike.push(v) },
    foes: {},
    arts: {},
    ascent: {},
    hour: () => clockNow.getHours(),
    clock: () => clockNow,
    facts: () => ({ name: '', doneToday: [] }),
    openPanel: (id) => seen.opened.push(id),
    addCommands: (rows) => seen.added.push(...rows),
    state: { spendCoins: S.spendCoins, addCoins: S.addCoins, commit: S.commitMartia, hasMet: S.hasMet, meet: S.meet, getState: S.getState },
  };
}
const ROW = DISTRICT_TABLE.find((r) => r.id === 'stalls');
want(ROW && ROW.site === 'strip' && ROW.create === STALLS.createStalls && ROW.commands === STALLS.COMMANDS, 'martia.js DISTRICT_TABLE has not the row { stalls, strip, createStalls, COMMANDS }');
const glue = initMartia(makeGame(false), { table: [ROW] });
const d = glue.districts.stalls;
want(!!d, 'the glue did not make the district stalls');
want(seen.added.length === 1 && seen.added[0].name === 'strip' && js(seen.added[0].also) === js(['stalls']) && seen.added[0].group === 'Martia' && seen.added[0].usage && seen.added[0].about, `the test world was handed ${seen.added.map((r) => r.name)} (one row: strip, also stalls)`);
const ctx = glue.ctx;
const W = (mx, mz) => toWorld(mx, mz);
const setAt = (mx, mz) => {
  const w = W(mx, mz);
  player.pos.x = w.x;
  player.pos.z = w.z;
};
const stepFor = (seconds, dt = 1 / 30, each = null) => {
  const n = Math.round(seconds / dt);
  for (let i = 0; i < n; i++) {
    glue.update(dt);
    each?.(i);
  }
};
const settle = async () => {
  for (let i = 0; i < 30; i++) await new Promise((r) => setImmediate(r));
};
const spot = (id) => site.spots.find((s) => s.id === id);

// furnishAll and a minute of stepping: every spot of the site is still one of the city's (and solid things still are)
{
  setAt(0, -100);
  city.furnishAll();
  stepFor(60, 1 / 10);
  want(site.spots.every((s) => city.spots.includes(s)), 'after furnishAll and a minute of stepping a spot of the strip is not one of city.spots');
  const mine = new Set(['martia-stalls-awnings', 'martia-stalls-lanterns', 'martia-stalls-clock']);
  const inLive = city.live.children.filter((o) => mine.has(o.name)).map((o) => o.name);
  want(inLive.length === 3, `the district's moving meshes in ctx.city.live are ${inLive}`);
  want(js(d.vet({})) === 'true' && [null, [], 'x', 5, { open: 1 }, { coins: 3 }].every((v) => d.vet(v) === false), 'vet: {} is not accepted, or junk is');
  want(d.interact({ id: 'none', kind: 'talk', district: 'stalls' }) === false && d.interact(null) === false, 'interact answers true for a spot that is none of its own');
}

// ================================================================ THE TALKS AND THE MONEY
const lines = [];
const sayLog = () => {
  const out = seen.said.splice(0);
  lines.push(...out);
  return out;
};
const snapshot = () => JSON.parse(JSON.stringify(save));
// the save, field by field, but the fields named
function sameBut(before, after, allowed, what) {
  const diffs = [];
  const walk = (a, b, p) => {
    if (allowed.includes(p)) return;
    if (a && b && typeof a === 'object' && typeof b === 'object') {
      for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) walk(a[k], b[k], p ? `${p}.${k}` : k);
    } else if (js(a) !== js(b)) diffs.push(p);
  };
  walk(before, after, '');
  want(diffs.length === 0, `${what}: the save changed beyond ${allowed.join(', ')}: ${diffs.slice(0, 6).join(', ')}`);
}
async function press(id, choose = []) {
  picks = [...choose];
  const sp = spot(id);
  const handled = glue.interact({ spot: sp });
  await settle();
  return { handled, said: sayLog() };
}
{
  setAt(0, -100);
  stepFor(1);
  // every food stall: the bite bought hurt, bought hale, refused short of coins, put off
  for (const s of STRIP_STALLS.filter((x) => x.kind === 'food')) {
    const row = DATA.stalls[s.id];
    save.coins = 100;
    player.hp = 5;
    let b = snapshot();
    let r = await press(s.id, [0]);
    want(r.handled === true, `E at ${s.id} was not handled`);
    want(save.coins === 100 - row.bite.price && player.hp === 5 + DATA.heal && hpSeen.at(-1) === player.hp, `${s.id}: a bite at 5 HP leaves ${save.coins} coins and ${player.hp} HP (want ${100 - row.bite.price}, ${5 + DATA.heal})`);
    sameBut(b, snapshot(), ['coins'], `${s.id}: a bite`);
    want(r.said.some((l) => l.text === row.eat && l.narrate) && r.said[0].text === row.greet, `${s.id}: the greeting and the eating line were not said`);
    // near full: never past it
    player.hp = 8.5;
    await press(s.id, [0]);
    want(player.hp === 10, `${s.id}: a bite at 8.5 of 10 HP leaves ${player.hp}`);
    // hale: eaten for pleasure, still paid
    const c0 = save.coins;
    r = await press(s.id, [0]);
    want(player.hp === 10 && save.coins === c0 - row.bite.price && r.said.some((l) => l.text === row.hale), `${s.id}: hale, the bite was not paid and eaten for pleasure`);
    // short of coins: the bite is greyed; he says "Not now." and nothing changes
    save.coins = row.bite.price - 1;
    player.hp = 5;
    b = snapshot();
    r = await press(s.id, [s.id === DATA.baker ? 2 : 1]);
    want(r.said[0].replies[0].off === true && player.hp === 5, `${s.id}: short of coins, the bite was not greyed or he ate`);
    sameBut(b, snapshot(), [], `${s.id}: put off`);
    // every talk has a free reply (RULINGS R31)
    want(r.said[0].replies.some((x) => !x.price), `${s.id}: the talk has no free reply`);
  }
  // the loaf: its price, one more in the larder, nothing else; refused at the cap; greyed short of coins
  {
    const row = DATA.stalls[DATA.baker];
    save.coins = 100;
    save.chest.loaves = 2;
    let b = snapshot();
    let r = await press(DATA.baker, [1]);
    want(save.coins === 100 - DATA.loaf.price && save.chest.loaves === 3, `the loaf: ${save.coins} coins and ${save.chest.loaves} loaves (want ${100 - DATA.loaf.price}, 3)`);
    sameBut(b, snapshot(), ['coins', 'chest.loaves'], 'the loaf');
    want(r.said.some((l) => l.text.includes('3 of 6') || l.text.includes(`3 of ${DATA.loaf.cap}`)), `the loaf's line does not say 3 of ${DATA.loaf.cap}: ${r.said.map((l) => l.text).join(' / ')}`);
    save.chest.loaves = DATA.loaf.cap;
    b = snapshot();
    r = await press(DATA.baker, [1]);
    want(save.coins === b.coins && save.chest.loaves === DATA.loaf.cap && r.said.some((l) => l.text === row.larderFull), 'at the larder’s cap the loaf was sold, or not refused with a line');
    sameBut(b, snapshot(), [], 'the loaf refused');
    save.coins = DATA.loaf.price - 1;
    save.chest.loaves = 0;
    r = await press(DATA.baker, [2]);
    want(r.said[0].replies[1].off === true && r.said[0].replies[1].price === DATA.loaf.price && save.chest.loaves === 0, 'short of coins, the loaf is not greyed');
    save.chest.loaves = 0;
  }
  // goods: a look, a price named, "Not today." — nothing at all changes
  for (const s of STRIP_STALLS.filter((x) => x.kind === 'goods')) {
    const row = DATA.stalls[s.id];
    save.coins = 50;
    const b = snapshot();
    const r = await press(s.id);
    want(r.said[0].text === row.look && r.said[0].replies.length === 1 && r.said[0].replies[0].text === DATA.words.notToday && r.said[1]?.text === row.bye, `${s.id}: the goods talk is not look / "Not today." / bye`);
    sameBut(b, snapshot(), [], `${s.id}: goods`);
  }
  // the guards: the rule to a newcomer once, then by day and by night
  {
    delete save.met?.['martia:stalls-guard'];
    clockNow = new RealDate(2026, 5, 3, 13, 0);
    glue.update(0.01);
    let r = await press('guard-south-w');
    want(r.said[0]?.text === DATA.words.rule && S.hasMet('martia:stalls-guard'), `the South Gate's guard did not tell a newcomer the rule: ${r.said[0]?.text}`);
    want(DATA.words.rule.includes(`${CONFIG.realm.city}’s streets`) && DATA.words.rule.includes('The Dented Helm keeps a ring for that.'), 'the rule is not the brief’s words');
    for (const id of ['south-w', 'south-e', 'north-w', 'north-e']) {
      const g = DATA.guards[id];
      clockNow = new RealDate(2026, 5, 3, 13, 0);
      glue.update(0.01);
      r = await press(`guard-${id}`);
      want(r.said[0]?.text === g.day, `${id}: by day he says “${r.said[0]?.text}”`);
      clockNow = new RealDate(2026, 5, 3, 23, 30);
      glue.update(0.01);
      r = await press(`guard-${id}`);
      want(r.said[0]?.text === g.night, `${id}: by night he says “${r.said[0]?.text}”`);
    }
    clockNow = new RealDate(2026, 5, 3, 13, 0);
    glue.update(0.01);
  }
  // the city map boards: every line, read on to the end; and put down after the first
  for (const id of ['city-map', 'city-map-clock']) {
    let r = await press(id, DATA.boards[id].lines.map(() => 0));
    want(r.said.length === DATA.boards[id].lines.length && r.said.every((l) => !/[{}]/.test(l.text)), `${id}: ${r.said.length} lines said of ${DATA.boards[id].lines.length}, or a name was not filled`);
    r = await press(id, [1]);
    want(r.said.length === 1, `${id}: “That will do.” did not end the list`);
  }
  // the deed board: the journal, on its Deeds page (panels.js PAGE_OF; R41), and nothing else
  {
    seen.opened.length = 0;
    const r = await press('city-board');
    want(r.handled === true && js(seen.opened) === js(['board']), `city-board opened ${js(seen.opened)}`);
  }
  // every line said: the words rule; every reply ≤ 60 letters
  for (const l of lines) {
    const f = checkLine(l.text);
    want(f.length === 0, `a line said: “${l.text}”: ${f.join('; ')}`);
    for (const r of l.replies ?? []) want(checkLine(r.text, { max: 60 }).length === 0, `a reply “${r.text}”: ${checkLine(r.text, { max: 60 })}`);
  }
  // no line of the strip carries his name or a deed (none is built on facts()): said so, and checked
  want(!lines.some((l) => /\{name\}|\{deed\}/.test(l.text)), 'a line carries an unfilled name or deed');
  say(`talks: ${lines.length} lines walked (16 food stalls bought hurt, near full, hale and short; the loaf bought, capped, short; 8 goods; 4 guards by day and night and the rule; 2 map boards; the deed board)`);
}

// ================================================================ BY THE CLOCK: a week
{
  const stalls = site.places.stalls;
  let worst = Infinity;
  for (let day = 0; day < 7; day++) {
    for (let h = 0; h < 24; h++) {
      const date = new RealDate(2026, 5, 1 + day, h, 30);
      const open = STALLS.openStalls(date, stalls);
      const food = [...open].filter((id) => DATA.stalls[id] && stalls.find((s) => s.id === id).kind === 'food' && id !== DATA.baker).length;
      worst = Math.min(worst, food);
      want(open.has(DATA.baker) && food >= 5, `${date.toDateString()} ${h}:30: the baker ${open.has(DATA.baker) ? 'open' : 'SHUT'}, ${food} other food stalls open`);
      if (h >= DATA.hours.open && h < DATA.hours.close) want(open.size === 24, `${h}:30: only ${open.size} stalls open in the day`);
      else want(open.size === 8, `${h}:30: ${open.size} stalls open at night (one in three: 8)`);
    }
  }
  // through the district: the shut stalls' spots off, lanterns lit
  clockNow = new RealDate(2026, 5, 3, 2, 10);
  glue.update(0.01);
  const st = d.state();
  const offIds = site.spots.filter((s) => s.off).map((s) => s.id).sort();
  want(js(offIds) === js([...st.shut].sort()) && st.shut.length === 16 && st.lantern === 16, `at 2:10 the shut stalls are ${st.shut.length}, spots off ${offIds.length}, lanterns ${st.lantern}`);
  want(glue.nearest === glue.nearest && site.spots.filter((s) => s.off).every((s) => DATA.stalls[s.id]), 'a spot that is no stall was switched off');
  // the awnings come down over the next seconds (the flap mesh moves), and go up again at 8
  stepFor(3);
  clockNow = new RealDate(2026, 5, 3, 8, 0);
  stepFor(3);
  want(d.state().shut.length === 0 && site.spots.every((s) => !s.off) && d.state().lantern === 0, 'at 8:00 not every stall stands open again');
  // one night's open stalls are the same from close to open, across midnight (drawn once a night: CHECK)
  for (let day = 0; day < 7; day++) {
    const sets = new Set();
    for (let k = 0; k < 24 - (DATA.hours.close - DATA.hours.open); k++) {
      const h = (DATA.hours.close + k) % 24;
      const date = new RealDate(2026, 5, 1 + day + (h < DATA.hours.open ? 1 : 0), h, 30);
      sets.add([...STALLS.openStalls(date, stalls)].sort().join(','));
    }
    want(sets.size === 1, `the night after June ${1 + day}: ${sets.size} different sets of open stalls (one a night)`);
  }
  say(`the clock: every hour of a week, at least ${worst} food stalls and the baker open; 24 from 8 to 22, 8 at night, the same 8 all night`);
}

// ================================================================ THE JACK AND THE HANDS
{
  setAt(0, -170); // before the fountain, the tower in sight
  clockNow = new RealDate(2026, 5, 3, 13, 0);
  stepFor(1);
  // a week by ten-minute steps: one blow on each change of the hour (168), each heard (near the tower)
  const s0 = d.state().strikes;
  seen.clash.length = 0;
  seen.strike.length = 0;
  const start = new RealDate(2026, 5, 7, 0, 5).getTime();
  for (let m = 0; m < 7 * 24 * 6; m++) {
    clockNow = new RealDate(start + m * 600000);
    glue.update(0.05);
    stepFor(1.8, 0.1); // (the blow lands within the strike's 1.6 s)
  }
  const s1 = d.state().strikes;
  want(s1 - s0 === 7 * 24, `over a week the jack struck ${s1 - s0} times (168: once each hour)`);
  // (the clock's own struck-bronze tone, audio.js sfx.strike — never sfx.clash, a sword's: RULINGS R37): the game's
  // sfx has it, it makes no sound and throws nothing before the page has sound, and it is ONE blow — no bell, no peal
  {
    const { sfx: SFX } = await import('../../src/ui/audio.js');
    let threw = null;
    try {
      SFX.strike(1);
      SFX.strike(0);
    } catch (e) {
      threw = e;
    }
    want(typeof SFX.strike === 'function' && !threw, `audio.js has no sfx.strike of its own, or it throws before the page has sound (${threw?.message})`);
    const src = readFileSync(path.join(ROOT, 'src/ui/audio.js'), 'utf8');
    const body = src.slice(src.indexOf('  strike: (vol = 1) => {'), src.indexOf('\n  },', src.indexOf('  strike: (vol = 1) => {')));
    want(body.length > 30 && !/bell\(|PEAL|bells|when:/.test(body), `sfx.strike is no single blow (a bell, a peal or a delayed note in it): ${body.slice(0, 120)}`);
  }
  want(seen.strike.length === 7 * 24 && seen.strike.every((v) => v > 0 && v <= 1), `the gong was heard ${seen.strike.length} times`);
  want(seen.clash.length === 0, `the jack's blow sounded as a sword's clash ${seen.clash.length} times (the clock's own tone is sfx.strike: R37)`);
  // on the hour: once, and not again while the hour stands
  clockNow = new RealDate(2026, 5, 3, 20, 59, 58);
  stepFor(2);
  const a = d.state().strikes;
  clockNow = new RealDate(2026, 5, 3, 21, 0, 0);
  glue.update(0.05);
  want(d.state().strikes === a + 1 && d.state().striking === true, 'the jack did not strike at 21:00');
  stepFor(5);
  want(d.state().strikes === a + 1 && d.state().striking === false, 'the jack struck again in the same hour, or kept striking');
  // the hands at four pinned times, on all four dials
  const T = site.places.clock;
  const geo = city.live.children.find((o) => o.name === 'martia-stalls-clock').geometry;
  const P = geo.attributes.position.array;
  const per = 6 + 6 + 30; // a dial's two hands and its hub
  for (const [h, m, far] of [[3, 0], [6, 30], [9, 45], [12, 0], [4, 20, true]]) {
    if (far) setAt(0, -30); // (at Gate Square: 156 from the tower, beyond DATA.clock.gearsWithin — once a minute)
    glue.setClock(new RealDate(2026, 5, 3, h, m, 0));
    glue.update(0.05);
    for (let side = 0; side < 4; side++) {
      const f = T.facing + side * (Math.PI / 2);
      const fw = [Math.sin(f), Math.cos(f)];
      const sd = [Math.cos(f), -Math.sin(f)];
      const cx = T.x + fw[0] * T.dial.out;
      const cz = T.z + fw[1] * T.dial.out;
      const angleOf = (base) => {
        const tx = (P[(base + 2) * 3] + P[(base + 5) * 3]) / 2;
        const ty = (P[(base + 2) * 3 + 1] + P[(base + 5) * 3 + 1]) / 2;
        const tz = (P[(base + 2) * 3 + 2] + P[(base + 5) * 3 + 2]) / 2;
        const v = (tx - cx) * sd[0] + (tz - cz) * sd[1];
        return (Math.atan2(v, ty - T.dial.y) + Math.PI * 2) % (Math.PI * 2);
      };
      const ha = angleOf(side * per);
      const ma = angleOf(side * per + 6);
      const wantH = (((h % 12) + m / 60) / 12) * Math.PI * 2;
      const wantM = (m / 60) * Math.PI * 2;
      const dd = (x, y) => Math.min(Math.abs(x - y), Math.PI * 2 - Math.abs(x - y));
      want(dd(ha, wantH) < 0.01 && dd(ma, wantM) < 0.01, `at ${h}:${String(m).padStart(2, '0')} the dial ${side}'s hands point at ${ha.toFixed(3)}, ${ma.toFixed(3)} (want ${wantH.toFixed(3)}, ${wantM.toFixed(3)})`);
    }
  }
  glue.setClock(null);
  setAt(0, -170);
  clockNow = new RealDate(2026, 5, 3, 13, 0);
  stepFor(2);
  say(`the jack: ${s1 - s0} blows in a week of ten-minute steps, one on the hour; the hands right at 3:00, 6:30, 9:45, 12:00 on four dials, and at 4:20 seen from Gate Square`);
}

// ================================================================ CALL-OUTS
const asks = [];
{
  const real = ctx.hail;
  let t = 0;
  ctx.hail = (who, text, at) => (asks.push({ t, who, text, at }), real(who, text, at));
  setAt(0, -100);
  clockNow = new RealDate(2026, 5, 3, 13, 0);
  stepFor(2);
  asks.length = 0;
  t = 0;
  stepFor(600, 0.1, () => (t += 0.1));
  ctx.hail = real;
  want(asks.length >= 10, `in ten minutes on the Strip ctx.hail was asked ${asks.length} times`);
  let gaps = Infinity;
  for (let i = 1; i < asks.length; i++) gaps = Math.min(gaps, asks[i].t - asks[i - 1].t);
  want(gaps >= DATA.hail.every - 1e-6, `two call-outs were asked ${gaps.toFixed(2)} s apart (30 at least)`);
  for (const a of asks) {
    const row = Object.values(DATA.stalls).find((r) => r.holder.name === a.who);
    want(row && row.calls.includes(a.text), `a call “${a.text}” is not ${a.who}'s own`);
  }
  // in the talk: never
  say(`call-outs: ${asks.length} asked in ten minutes, the closest two ${gaps.toFixed(1)} s apart`);
}

// ================================================================ PEOPLE: the guards by their gates; never more than 8 shown
{
  const fig = () => d.figures();
  setAt(0, -30);
  stepFor(5);
  const south = fig().filter((f) => f.gate === 'south');
  want(south.length === 2 && south.every((f) => f.shown), `by the South Gate its guards are ${js(south.map((f) => [f.id, f.shown]))}`);
  setAt(0, -300);
  stepFor(5);
  const north = fig().filter((f) => f.gate === 'north');
  want(north.length === 2 && north.every((f) => f.shown), `by the North Gate its guards are ${js(north.map((f) => [f.id, f.shown]))}`);
  // the walk: from outside the South Gate, up the Strip, round the tower's keep, up the avenue, out
  const path = [[0, -14], [0, -150], [-20, -160], [-20, -200], [0, -204], [0, -316]];
  let most = 0;
  let steps = 0;
  setAt(...path[0]);
  for (let i = 1; i < path.length; i++) {
    const [ax, az] = path[i - 1];
    const [bx, bz] = path[i];
    const len = Math.hypot(bx - ax, bz - az);
    const n = Math.ceil(len / (4.2 / 30));
    for (let k = 1; k <= n; k++) {
      setAt(ax + ((bx - ax) * k) / n, az + ((bz - az) * k) / n);
      glue.update(1 / 30);
      const shown = fig().filter((f) => f.shown).length;
      most = Math.max(most, shown);
      steps++;
      if (shown > DATA.figures.max) {
        want(false, `walking, ${shown} figures of the strip shown at map (${(ax + ((bx - ax) * k) / n).toFixed(1)}, ${(az + ((bz - az) * k) / n).toFixed(1)})`);
        break;
      }
    }
  }
  want(most === DATA.figures.max, `the most shown on the walk was ${most} (the ceiling, ${DATA.figures.max}, should be reached on the Strip)`);
  // at night too (fewer stalls, the same ceiling)
  clockNow = new RealDate(2026, 5, 3, 23, 0);
  setAt(0, -100);
  stepFor(3);
  want(fig().filter((f) => f.shown).length <= DATA.figures.max && fig().filter((f) => f.shown && f.kind === 'holder').every((f) => d.state().open.includes(f.id)), 'at night a shut stall’s holder is shown, or more than the ceiling');
  clockNow = new RealDate(2026, 5, 3, 13, 0);
  // a hidden holder: E shows him at once, within the ceiling
  setAt(0, -100);
  stepFor(3);
  const far = STRIP_STALLS.filter((s) => s.kind === 'food').sort((a, b) => Math.abs(b.mz + 100) - Math.abs(a.mz + 100))[0];
  const was = fig().find((f) => f.id === far.id);
  save.coins = 50;
  picks = [DATA.stalls[far.id] && far.id === DATA.baker ? 2 : 1];
  glue.interact({ spot: spot(far.id) });
  const now = fig().find((f) => f.id === far.id);
  want(was.shown === false && now.shown === true && fig().filter((f) => f.shown).length <= DATA.figures.max, `E at the far stall ${far.id}: he was ${was.shown ? 'shown' : 'hidden'}, then ${now.shown ? 'shown' : 'hidden'}; ${fig().filter((f) => f.shown).length} shown`);
  await settle();
  sayLog();
  say(`people: ${fig().length} figures (${fig().filter((f) => f.made).length} made so far); ${steps} steps walked, at most ${most} shown; the guards shown by their gates`);
}

// ================================================================ QUIET: no call-out, no blow; the people still answer
{
  const q = initMartia(makeGame(true), { table: [ROW] });
  const dq = q.districts.stalls;
  const realHail = q.ctx.hail;
  const qAsks = [];
  q.ctx.hail = (...a) => (qAsks.push(a), realHail(...a));
  setAt(0, -100);
  const heard = seen.strike.length + seen.clash.length;
  clockNow = new RealDate(2026, 5, 3, 13, 59, 0);
  for (let i = 0; i < 6000; i++) {
    if (i === 3000) clockNow = new RealDate(2026, 5, 3, 14, 0, 1);
    q.update(0.1);
  }
  want(qAsks.length === 0, `under quiet ctx.hail was asked ${qAsks.length} times`);
  want(dq.state().strikes === 0, `under quiet the jack struck ${dq.state().strikes} times`);
  want(seen.strike.length + seen.clash.length === heard, 'under quiet the clock was heard');
  // …and a stallholder still answers E
  save.coins = 50;
  player.hp = 5;
  picks = [0];
  q.interact({ spot: spot('stall11') });
  await settle();
  const said = sayLog();
  want(said[0]?.text === DATA.stalls.stall11.greet && player.hp === 9, 'under quiet the pie man does not answer, or sell');
  dq.dispose();
  want(dq.figures().every((f) => !f.made), 'dispose left figures');
  // (the quiet glue's own meshes went with it: only the first district's three stand in ctx.city.live)
  want(city.live.children.filter((o) => o.name.startsWith('martia-stalls-')).length === 3, 'dispose left meshes in ctx.city.live');
  say('quiet: no call-out and no blow over ten minutes and an hour’s change; the pie man still sells');
}

// ================================================================ CUT SHORT, AND THE TEST WORLD'S ROW
{
  // seated on a bench, then cut short: up, free
  setAt(0, -170);
  stepFor(1);
  const bench = spot('bench-s');
  glue.interact({ spot: bench });
  want(ctx.seated() === bench.seat && player.mode === 'desk', 'E at the bench did not sit him on its own seat');
  // seated (player.js eases him onto the seat's middle), the bench's own spot is not offered again (CHECK)
  player.pos.x = bench.seat.x;
  player.pos.z = bench.seat.z;
  glue.update(0.05);
  want(bench.off === true && glue.nearest() === null, `seated on bench-s, E is still offered “${glue.nearest()?.label}”`);
  d.abort('left');
  glue.update(0.05);
  want(ctx.seated() === null && player.mode === 'walk' && bench.off === false, 'abort() left him seated, or the bench off');
  // a movement key stands him (the glue's) and the district is told 'stood': nothing more to do
  glue.interact({ spot: bench });
  player.mode = 'walk';
  glue.update(0.05);
  want(ctx.seated() === null, 'the glue did not stand him up');
  // mid-blow, then cut short
  clockNow = new RealDate(2026, 5, 3, 14, 59, 59);
  glue.update(0.05);
  clockNow = new RealDate(2026, 5, 3, 15, 0, 0);
  glue.update(0.05);
  want(d.state().striking === true, 'no blow began at 15:00');
  for (const why of ['left', 'stood', 'travel', 'deed', 'reload', 'fell']) d.abort(why);
  want(d.state().striking === false && d.busy() === false && glue.holdsKeys() === false && d.state().talking === false, 'abort left a blow, a talk or the keys held');
  // the row
  const row = STALLS.COMMANDS[0];
  want(STALLS.COMMANDS.length === 1 && row.name === 'strip' && js(row.also) === js(['stalls']) && row.group === 'Martia', 'COMMANDS is not one row: strip, also stalls, Martia');
  const moved = [];
  const fail = (m) => {
    throw new Error(m);
  };
  // (game.martia in the test world is the DOOR, src/martia/door.js: { glue, districts, … } — no ctx of its own)
  const door = { glue, get districts() { return glue.districts; } };
  const fake = { martia: door, moveTo: (x, z) => { moved.push([x, z]); player.mode = 'walk'; player.pos.x = x; player.pos.z = z; }, face: () => {} };
  // `strip go` from a bench: up first, so the glue does not set him back at the bench's stand point (CHECK)
  {
    const bench = spot('bench-w');
    player.pos.x = bench.seat.x;
    player.pos.z = bench.seat.z;
    glue.interact({ spot: bench });
    const sat = ctx.seated() === bench.seat;
    row.run(['go', 'gate'], fake, { fail });
    const at = { x: player.pos.x, z: player.pos.z };
    stepFor(0.3);
    want(sat && ctx.seated() === null && Math.hypot(player.pos.x - at.x, player.pos.z - at.z) < 1e-6, `strip go gate from a bench: seated ${sat}, then ${ctx.seated() ? 'still seated' : 'up'}, moved ${Math.hypot(player.pos.x - at.x, player.pos.z - at.z).toFixed(2)} after`);
  }
  for (const w of ['gate', 'clock', 'north', 'stall7', 'pies', 'baker', 'bryony']) {
    let out = '';
    try {
      out = row.run(['go', w], fake, { fail });
    } catch (e) {
      out = `FAILED ${e.message}`;
    }
    want(/^He stands at /.test(out) && moved.length > 0, `strip go ${w}: ${out}`);
  }
  let refused = false;
  try {
    row.run(['go', 'moon'], fake, { fail });
  } catch {
    refused = true;
  }
  want(refused, 'strip go moon was not refused');
  const list = row.run(['list'], fake, { fail });
  want(/^Open now \(\d+\)/.test(list), `strip list: ${list}`);
  for (const s of [row.usage, row.about]) want(checkLine(s).length === 0, `the row's words “${s}”: ${checkLine(s)}`);
  say('cut short: up off the bench, no blow left, the keys free; the row strip go / strip list');
}

// ================================================================ THE HOUR AND THE NAMES (RULINGS R38): a whole day of the clock
{
  // the data: every line with a time word gated or excused (data/hours.js) — here the whole city's, and hours.js too
  const cityFaults = PEOPLE.cityHourFaults();
  want(cityFaults.length === 0, `the lines that know the hour: ${cityFaults.slice(0, 4).join(' · ')}`);
  // one first name a person across the whole game
  const { people, faults: nameFaults } = PEOPLE.nameFaults(ROOT);
  want(people.length >= 70 && nameFaults.length === 0, `the names (${people.length} people of Martia): ${nameFaults.slice(0, 4).join(' · ')}`);
  // every hour: each open food stall's greeting, each guard's line, and the call-outs heard for two minutes
  const out = [];
  const heard = [];
  let hourIs = 0;
  let talks = 0;
  const real = ctx.hail;
  ctx.hail = (who, text, at) => (heard.push({ h: hourIs, text }), real(who, text, at));
  for (const h of PEOPLE.DAY) {
    hourIs = h;
    clockNow = new RealDate(2026, 5, 3, h, 20);
    setAt(0, -100);
    glue.update(0.01);
    const open = d.state().open;
    for (const s of STRIP_STALLS.filter((x) => x.kind === 'food' && open.includes(x.id))) {
      save.coins = 0;
      const r = await press(s.id, [s.id === DATA.baker ? 2 : 1]);
      talks++;
      for (const t of PEOPLE.outOfHours(r.said.map((l) => l.text), h)) out.push(`${h}:20 at ${s.id}: “${t}”`);
    }
    for (const id of Object.keys(DATA.guards)) {
      const g = DATA.guards[id];
      const r = await press(`guard-${id}`);
      talks++;
      for (const t of PEOPLE.outOfHours(r.said.map((l) => l.text), h)) out.push(`${h}:20, the guard ${id}: “${t}”`);
      const said = r.said[0];
      want(said && (said.text === g.night ? said.replies?.[0]?.text === DATA.words.goodNight : said.text === g.day && said.replies?.[0]?.text === DATA.words.thanks), `${h}:20, the guard ${id}: “${said?.text}” answered “${said?.replies?.[0]?.text}”`);
    }
    stepFor(120, 0.1);
  }
  ctx.hail = real;
  for (const a of heard) if (!HOURS.fitsHour(a.text, a.h)) out.push(`${a.h}:20, called out: “${a.text}”`);
  want(out.length === 0, `a line said out of its hours: ${out.slice(0, 5).join(' · ')}`);
  want(talks > 24 * 8 && heard.length >= 24 * 2, `the day's sweep had ${talks} talks and heard ${heard.length} call-outs`);
  // …and every pick the code can make, at every hour, by every draw: the greeting's twins and the call-outs
  let tried = 0;
  for (const [id, row] of Object.entries(DATA.stalls)) {
    for (const h of PEOPLE.DAY) {
      if (row.greet) {
        tried++;
        want(HOURS.fitsHour(HOURS.lineFor([row.greet, row.greetAlt], h), h), `${id}: at ${h} no greeting of its own fits the hour`);
      }
      for (let i = 0; i < row.calls.length; i++) {
        tried++;
        want(HOURS.fitsHour(HOURS.callFor(row.calls, i, h), h), `${id}: at ${h} the call-out drawn ${i} is out of its hours`);
      }
    }
  }
  // the gated lines were heard in their hours (the sweep is no empty one): Winifred's dawn cakes by day
  const dawn = DATA.stalls.stall6;
  want(HOURS.lineFor([dawn.greet, dawn.greetAlt], 13) === dawn.greet && HOURS.lineFor([dawn.greet, dawn.greetAlt], 2) === dawn.greetAlt, 'the honey cakes’ greeting does not turn with the hour');
  want(HOURS.fitsHour(DATA.guards['south-e'].night, 21) === false && HOURS.fitsHour(DATA.guards['south-e'].night, 23), 'Stig’s night line (“most stalls are shut”) is not kept to the hours the stalls are shut');
  clockNow = new RealDate(2026, 5, 3, 13, 0);
  glue.update(0.01);
  save.coins = 50;
  say(`the hour: ${talks} talks and ${heard.length} call-outs over a whole day (each hour at :20), none out of its hours; ${tried} picks of the code checked at every hour; the city's lines that know the hour all gated or excused (${HOURS.HOURS.size} gated, ${HOURS.TIMELESS.size} excused); ${people.length} people of Martia, no first name shared in the whole game`);
}

// ================================================================ WEIGHT, THE SACRED RULE, DISPOSE
{
  let tris = 0;
  const group = scene.getObjectByName('martia-strip');
  group?.traverse((o) => o.isMesh && (tris += (o.geometry.index?.count ?? o.geometry.attributes.position.count) / 3));
  const live = city.live.children.filter((o) => o.name.startsWith('martia-stalls-'));
  const liveTris = live.reduce((a, o) => a + o.geometry.drawRange.count / 3, 0);
  say(`weight: the site ${tris} triangles in 4 draws; the moving parts ${Math.round(liveTris)} triangles in ${live.length} draws (the lanterns' only while a stall is shut); figures one draw each (and a guard's halberd), ≤ ${DATA.figures.max}`);
  const FILES = ['src/scene/martia/sites/strip.js', 'src/martia/stalls.js', 'src/martia/data/stalls.js'];
  const BAD = [/addXp\s*\(/, /(grant|give|award|add|raise|bump|restore|refill)(Xp|XP|Streak|Stamina)\s*\(/, /\b(xp|streak|stamina)\s*(\+=|\+\+|-=)/i, /\.(xp|streak|stamina)\s*=[^=]/i, /Math\.random\(|Date\.now\(|setTimeout\(|setInterval\(/];
  for (const f of FILES) {
    const text = readFileSync(path.join(ROOT, f), 'utf8');
    for (const re of BAD) want(!re.test(text), `${f} holds ${re}`);
  }
  d.dispose();
  want(city.live.children.filter((o) => o.name.startsWith('martia-stalls-')).length === 0 && d.figures().every((f) => !f.made), 'dispose left meshes or figures');
}

// ================================================================ RULINGS R43: E PRESSED QUICKLY NEVER BUYS (4-2); THE SETTING'S FOODS (rules-9)
{
  const priced = pricedTalks;
  const loose = priced.filter((x) => !x.deliberate);
  want(priced.length > 0 && loose.length === 0, `of ${priced.length} talks with a priced reply ${loose.length} were not deliberate: ${js(loose.slice(0, 2).map((x) => x.text))}`);
  // every word of Martia's data: no food the setting guide leaves out (no potatoes, corn, cocoa, tomatoes, turkey…)
  const NOT_HERE = /\b(potato(es)?|corn|maize|cocoa|chocolate|tomato(es)?|turkeys?|coffee|tea|tobacco|vanilla|chil(i|e|ies)|pumpkins?)\b/i;
  const dir = path.join(ROOT, 'src/martia/data');
  const files = readdirSync(dir).filter((f) => f.endsWith('.js'));
  let words = 0;
  const off = [];
  for (const f of files) {
    const mod = await import(`../../src/martia/data/${f}`);
    for (const s of stringsIn(mod)) {
      words++;
      if (NOT_HERE.test(s)) off.push(`${f}: “${s}”`);
    }
  }
  want(files.length >= 6 && off.length === 0, `the setting's foods: ${off.slice(0, 4).join(' · ')}`);
  say(`R43: all ${priced.length} priced talks deliberate; ${words} strings of ${files.length} data files name no food the setting leaves out`);
}

const ms = ((performance.now() - T0) / 1000).toFixed(1);
if (faults.length) {
  console.log(`\n${faults.length} FAULTS (of ${checks} checks):`);
  for (const f of faults.slice(0, 80)) console.log(`  · ${f}`);
  process.exit(1);
}
console.log(`all good: ${checks} checks of the strip (site, spots, flood, talks, money, the week's clock, the jack and hands, call-outs, figures, quiet, cut short, the row, the hour, the names) in ${ms} s`);
process.exit(0);
