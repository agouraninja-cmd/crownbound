// THE SMITHY, PROVED IN PLAIN NODE (a dev tool, not the game). Owner: SMITHY.
//   node scripts/bench/smith.node.mjs        one `all good: …` line at the end, or the faults and exit 1
// It builds the whole world as main.js does, loads the REAL city (world.martia.load()), stands up the REAL
// Ascension (src/ascent/ascent.js initAscent, as spar.node.mjs does, with a real player and two COUNTING wear hooks)
// and makes the glue (src/martia/martia.js initMartia) with a fake game whose save functions are state.js's OWN, and
// proves the site `smithy`, the district `smith` and its panel (src/ui/smith.js smithHtml):
//   · THE DATA: every string of data/smith.js through checkLine (the replies ≤ 60); Hugh's new line in
//     src/folk/dealerTalk.js is DATA.hugh with the city's name filled from CONFIG.realm.city, and passes checkLine
//     (the old one is gone); every barding on show on the form is a metal bardingModel draws;
//   · THE SITE, built alone: the room kit's audit() is clean; ≤ 110 colliders, every one inside plan.SITES.smithy;
//     the spots forge (panel), grindstone (buy) and fingerprint (door); the forge a room with peace,
//     the yard a ZONE (no ceiling) with peace: false; the places and marks smith.js reads; furnish() writes nothing;
//     the anvil's face where the townsfolk smith's hammer lands (0.57 high, 0.6 before his feet);
//   · IN THE REAL CITY: the city holds the site's colliders and spots; roomAt tells the forge's peace and the yard's
//     war; the anvil, the grindstone, the horse-form, the post, the walls stop a walking man and every spot, stand
//     and mark is clear; ON FOOT (stalls.node.mjs's flood from outside the South Gate) all spots and the post's
//     ground are reached; ON HORSEBACK (martia-node.mjs's body and R10's colliders, heights stripped) she reaches
//     neither the forge nor the yard;
//   · THE PEOPLE: two at most, ever (R22); none shown beyond 60; the smith hidden abed (20–8) and the apprentice
//     minding the same panel; the hammer's blow throws sparks and is heard within 16;
//   · THE TALKS, every one walked to every end (each line through checkLine, each reply ≤ 60): a first meeting each
//     (met once), the Athleticism line kind when it is low, "Show me your work." opens the panel 'smith' and
//     nothing else, the yard's line; a talk changes nothing in the save but the meeting;
//   · THE PANEL: every row of GEAR's table bought by a man who may and has the coins — the coins move by the price,
//     the gear and (for a blade) its form and the hand and one history line, and NOTHING else (field by field: no
//     XP, streak, stamina); refused, with the reason, to a man short of coins or of rank, and changing nothing;
//     nothing above rare has a Buy row; barding without a horse: no rows, the line to Hugh, and the refusal; a piece
//     owned is marked his, with Wear (no second sale — his old soft-steel blade of a form he owns counts, by
//     Buy and by re-forge: the checker's, R32); his old blade is one blade, used once (economy-1, R43): kept as a
//     row when another is bought, never put by, never back to re-forge twice; "an aluminum sword" (economy-4); the
//     Buy tab says gear "matters" (owner-12); wear, put by and re-forge; a won piece in Your gear, never
//     re-forged; the panel's text for a save with no gear, on every tab, through checkLine;
//   · SHARPEN AND MEND change exactly sharp / cond and the coins; THE GRINDSTONE takes the coins and hones ONLY as
//     its 3 seconds end, and cut short at any moment before (walking off, abort for every reason) changes nothing;
//     refused at E with the reason (no blade, keen, coins); his old blade honed (its row written);
//   · THE TEST POST has no bar across it (the review's rules-1: none of its pieces is a bar; a round shield on its
//     face), and is among the Ascension's targets: a plain swing and an art strike it, a number is shown (the
//     Ascension's own), no wear is counted, the save is untouched; it rocks and settles; after dispose() it is gone;
//   · THE TEST WORLD'S ROW `smith`: go, give, dull, dent, won change only what GEAR's functions change, each with
//     ONE commit 'gear'; a piece that does not exist, nothing worn, a word unknown: `fail`;
//   · the call-out: one a visit, by day, within 14; none under quiet (where the smith still talks and the stone
//     still turns); abort from every state leaves no act running; vet rejects junk; the sacred rule's grep.
// The clock of the save is held at 2026-12-07 13:00 (as martia-node.mjs holds it); the city's clock is the fake
// game's, set by hand.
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

const faults = [];
let checks = 0;
const want = (ok, what) => {
  checks++;
  if (!ok) faults.push(what);
  return !!ok;
};
const say = (...a) => console.log(...a);
const js = (v) => JSON.stringify(v);
const near = (a, b, eps = 1e-9) => Math.abs(a - b) <= eps;

const THREE = await import('three');
const { buildWorld } = await import('../../src/scene/world.js');
const { terrainHeight } = await import('../../src/scene/terrain.js');
const { LAYOUT } = await import('../../src/scene/layout.js');
const { REALM_BOUND, toWorld, toMap } = await import('../../src/scene/realm.js');
const LAND = await import('../../src/scene/martiaLand.js');
const { PLAN } = await import('../../src/scene/martia/plan.js');
const { createKit } = await import('../../src/scene/martia/citykit.js');
const { raiseSmithy } = await import('../../src/scene/martia/sites/smithy.js');
const { bardingModel } = await import('../../src/scene/horse.js');
const { solidAt } = await import('../../src/combat/bump.js');
const { reaches } = await import('../../src/scene/floors.js');
const { checkLine, stringsIn } = await import('./martia-words.mjs');
const S = await import('../../src/state/state.js');
const { CONFIG } = await import('../../src/state/config.js');
const GEAR = await import('../../src/state/gear.js');
const PATHS = await import('../../src/state/paths.js');
const { createPlayer } = await import('../../src/player/player.js');
const { createRats } = await import('../../src/combat/rats.js');
const { createDummy } = await import('../../src/combat/dummy.js');
const { initAscent } = await import('../../src/ascent/ascent.js');
const { DATA, fill } = await import('../../src/martia/data/smith.js');
const SMITH = await import('../../src/martia/smith.js');
const { smithHtml, TABS } = await import('../../src/ui/smith.js');
const { DISTRICT_TABLE, initMartia } = await import('../../src/martia/martia.js');
const HOURS = await import('../../src/martia/data/hours.js');
const PEOPLE = await import('./martia-people.mjs');

const SITE = PLAN.SITES.smithy;
const W = DATA.words;
const P = DATA.panel;
const inR = (r, x, z, pad = 0) => x >= r.x0 - pad && x <= r.x1 + pad && z >= r.z0 - pad && z <= r.z1 + pad;
const map = (p) => {
  const m = toMap(p.x, p.z);
  return { mx: m.x, mz: m.z };
};
// the text a player reads in a piece of the panel's markup (each run of text between tags, entities undone)
const textsOf = (html) =>
  html
    .split(/<[^>]*>/)
    .map((t) => t.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/\s+/g, ' ').trim())
    .filter(Boolean);
// every path at which two saves differ (field by field)
function diffPaths(a, b, at = '', out = []) {
  if (Object.is(a, b)) return out;
  if (!a || !b || typeof a !== 'object' || typeof b !== 'object' || Array.isArray(a) !== Array.isArray(b)) {
    out.push(at || '(the save)');
    return out;
  }
  for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) diffPaths(a[k], b[k], at ? `${at}.${k}` : k, out);
  return out;
}
const onlyIn = (paths, allowed) => paths.filter((p) => !allowed.some((a) => p === a || p.startsWith(`${a}.`)));

// ================================================================ THE DATA
{
  let read = 0;
  for (const s of stringsIn(DATA)) {
    read++;
    const f = checkLine(s);
    want(f.length === 0, `data/smith.js: “${s}”: ${f.join('; ')}`);
  }
  for (const r of [W.showWork, W.testBlade, W.notNow]) want(checkLine(r, { max: 60 }).length === 0, `the reply “${r}” is over 60 letters or faulted`);
  want(DATA.figures.max === 2, `the smith's figure ceiling is ${DATA.figures.max}, not 2 (R22)`);
  // (the owner's word, the review's owner-12: gear MATTERS in the work, it does not "tell")
  want(/\bmatters\b/.test(P.where) && /\bmatters\b/.test(P.blades) && !/\btells?\b/.test(`${P.where} ${P.blades}`), `the Buy tab's lines: “${P.where}” · “${P.blades}”`);
  want(DATA.grind.seconds === 3, `the grindstone's act is ${DATA.grind.seconds} s, not 3`);
  want(DATA.hours.abedFrom === 20 && DATA.hours.abedTo === 8, 'the smith is not abed 20–8');
  want(DATA.ath.every((r, i) => i === 0 || r.below > DATA.ath[i - 1].below) && DATA.ath.at(-1).below === Infinity, 'the Athleticism rows are not in order, or the last is not for every level');
  for (const mat of DATA.form.shows) {
    const b = bardingModel(mat, { cloth: DATA.form.cloth });
    want(!!b && GEAR.priceOf('barding', mat) != null, `the barding on show “${mat}” is no metal sold, or bardingModel draws none`);
    b?.traverse((o) => o.isMesh && o.geometry.dispose());
  }
  // Hugh's line (R24): the one line of src/folk/dealerTalk.js, the city named from the config
  const src = readFileSync(path.join(ROOT, 'src/folk/dealerTalk.js'), 'utf8');
  const lines = src.split('\n').filter((l) => l.includes('Want her dressed up for show?'));
  want(lines.length === 1, `dealerTalk.js says Hugh's barding line ${lines.length} times, not once`);
  const tpl = /`([^`]*)`/.exec(lines[0] ?? '')?.[1] ?? '';
  want(tpl.includes('${CONFIG.realm.city}'), 'Hugh’s line does not name the city from CONFIG.realm.city');
  const hugh = tpl.replace('${CONFIG.realm.city}', CONFIG.realm.city);
  want(hugh === DATA.hugh, `Hugh says “${hugh}”, the data has “${DATA.hugh}”`);
  want(checkLine(hugh).length === 0, `Hugh’s line: ${checkLine(hugh)}`);
  want(!src.includes('Up the west shore of the lake, then the switchbacks. She knows it now.'), 'Hugh’s old second line is still in dealerTalk.js');
  say(`data: ${read} strings through checkLine; Hugh: “${hugh}”`);
}

// ================================================================ THE SITE, BUILT ALONE
const kit = createKit({ root: new THREE.Group(), live: new THREE.Group(), siteId: 'smithy' });
const { built, room, layout } = raiseSmithy(kit, PLAN);
const store = kit.store;
{
  want(js(room.audit()) === '[]', `the forge's audit: ${js(room.audit())}`);
  want(store.colliders.length <= 110, `the site has ${store.colliders.length} colliders (110 at most)`);
  let out = 0;
  for (const c of store.colliders) {
    const pts = c.r !== undefined ? [[c.x, c.z, c.r]] : [[-1, -1], [-1, 1], [1, -1], [1, 1]].map(([a, b]) => [c.x + a * c.halfX * c.cos + b * c.halfZ * c.sin, c.z - a * c.halfX * c.sin + b * c.halfZ * c.cos, 0]);
    for (const [x, z, r] of pts) {
      const m = toMap(x, z);
      if (!inR({ x0: SITE.x0 + r, x1: SITE.x1 - r, z0: SITE.z0 + r, z1: SITE.z1 - r }, m.x, m.z, 1e-6)) out++;
    }
  }
  want(out === 0, `${out} collider corners stand outside plan.SITES.smithy`);
  const sp = Object.fromEntries(store.spots.map((s) => [s.id, s]));
  want(js(Object.keys(sp).sort()) === js(['forge', 'grindstone', 'smith-seal']), `the site's spots are ${Object.keys(sp)}`);
  want(sp['smith-seal']?.kind === 'door' && sp['smith-seal'].label === DATA.labels.seal, 'the fingerprint plate is missing');
  want(sp.forge?.kind === 'panel' && sp.grindstone?.kind === 'buy', 'the forge is no panel spot, or the grindstone no buy spot');
  want(store.spots.every((s) => s.district === 'smith'), 'a spot does not name the district smith');
  want(sp.forge?.label === DATA.labels.forge && sp.grindstone?.label === DATA.labels.grindstone, 'a spot’s label is not the data’s');
  const rooms = Object.fromEntries(store.rooms.map((r) => [r.id, r]));
  want(rooms['smithy-forge'] && Number.isFinite(rooms['smithy-forge'].ceilY) && rooms['smithy-forge'].peace !== false, 'the forge is not a room with a ceiling and peace');
  want(rooms['smithy-yard'] && !Number.isFinite(rooms['smithy-yard'].ceilY) && rooms['smithy-yard'].peace === false, 'the yard is not a zone (no ceiling) with peace: false');
  for (const m of ['forge', 'street', 'yard', 'grindstone']) want(store.marks[m] && Number.isFinite(store.marks[m].facing), `the mark ${m} is missing`);
  for (const p of ['smith', 'apprentice', 'mind', 'anvil', 'post', 'form', 'stone', 'yard']) want(!!store.places[p], `the place ${p} is missing`);
  const P_ = store.places;
  want(near(P_.anvil.y, 0.574, 0.03), `the anvil's face stands ${P_.anvil.y}: the smith's hammer lands at 0.57`);
  want(near(Math.hypot(P_.smith.x - P_.anvil.x, P_.smith.z - P_.anvil.z), 0.6, 1e-6), 'the smith does not stand 0.6 from the anvil');
  const fwd = { x: Math.sin(P_.smith.facing), z: Math.cos(P_.smith.facing) };
  want(near(P_.smith.x + fwd.x * 0.6, P_.anvil.x, 1e-6) && near(P_.smith.z + fwd.z * 0.6, P_.anvil.z, 1e-6), 'the smith does not face the anvil');
  const post = map(P_.post);
  want(inR(layout.yard, post.mx, post.mz, -1.5) && P_.post.r > 0 && P_.post.top > 1, 'the test post does not stand in the yard, 1.5 clear of its edge');
  const counts = () => js([store.colliders.length, store.spots.length, store.rooms.length, store.sightBoxes.length, Object.keys(store.marks).length, Object.keys(store.places).length, store.doorways.length]);
  const before = counts();
  built.furnish();
  built.furnish();
  built.setNight(1);
  built.setNight(0);
  built.update(1 / 30, { x: P_.anvil.x, y: 0, z: P_.anvil.z });
  want(counts() === before, 'furnish() / setNight() / update() wrote to the kit');
  let tris = 0;
  let draws = 0;
  kit.group.traverse((o) => {
    if (o.isMesh) {
      draws++;
      tris += o.geometry.attributes.position.count / 3;
    }
  });
  say(`site: ${store.colliders.length} colliders, ${store.spots.length} spots, ${store.rooms.length} rooms; forge ${js(room.stats())}; ${draws} meshes, ${tris} triangles`);
}

// ================================================================ THE WORLD AND THE REAL CITY
S.loadState();
const scene = new THREE.Scene();
const nowWorld = new Date();
const world = buildWorld(scene, () => nowWorld, () => nowWorld, { village: 'in', flaxwife: 'in', clerkwife: 'in', farmer: 'in' });
const city = await world.martia.load();
const site = city.sites.smithy;
want(!!site, 'the real city has no site smithy');
const spot = (id) => site.spots.find((s) => s.id === id);
const places = site.places;
{
  const key = (c) => (c.r !== undefined ? `c${c.x.toFixed(4)},${c.z.toFixed(4)},${c.r}` : `r${c.x.toFixed(4)},${c.z.toFixed(4)},${c.halfX.toFixed(4)},${c.halfZ.toFixed(4)}`);
  const all = new Set(city.colliders.map(key));
  want(store.colliders.every((c) => all.has(key(c))), 'the city does not hold every collider the site wrote');
  want(site.spots.length === 3 && site.spots.every((s) => city.spots.includes(s)), 'the city does not offer the site’s three spots');
  const at = (mx, mz) => {
    const w = toWorld(mx, mz);
    return city.roomAt(w.x, 1, w.z);
  };
  const f = at(SITE.x0 + 4, SITE.z0 + 9);
  want(f?.id === 'smithy-forge' && f.peace !== false, `inside the forge roomAt tells ${js(f?.id)} peace ${f?.peace}`);
  const pm = map(places.post);
  const y = at(pm.mx - 1.5, pm.mz);
  want(y?.id === 'smithy-yard' && y.peace === false, `in the yard roomAt tells ${js(y?.id)} peace ${y?.peace}`);
  const st = at(SITE.x0 - 3, (SITE.z0 + SITE.z1) / 2);
  want(!st || !String(st.id).startsWith('smithy'), 'on the Strip before the forge roomAt tells the smithy');
}

// the colliders a man meets, bucketed (martia-node.mjs's own way); and a horse's (R10: reaches(c, 0, 2.6), heights stripped)
const CELL = 4;
function bucketsOf(list) {
  const buckets = new Map();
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
      (buckets.get(k) ?? buckets.set(k, []).get(k)).push(c);
    }
  }
  return buckets;
}
const manB = bucketsOf(world.colliders.filter((c) => reaches(c, 0)));
const horseB = bucketsOf(world.colliders.filter((c) => reaches(c, 0, 2.6)).map(({ y0, y1, ...rest }) => rest));
const solidIn = (B, mx, mz, pad) => {
  const w = toWorld(mx, mz);
  return solidAt(B.get(`${Math.floor(w.x / CELL)},${Math.floor(w.z / CELL)}`) ?? [], w.x, w.z, pad);
};
const solidM = (mx, mz, pad) => solidIn(manB, mx, mz, pad);
{
  for (const [what, m] of [['the anvil', layout.anvil], ['the grindstone', layout.stone], ['the horse-form', layout.form], ['the test post', layout.post], ...layout.walls.map((w, i) => [`yard wall ${i}`, { mx: (w.x0 + w.x1) / 2, mz: (w.z0 + w.z1) / 2 }])]) {
    want(solidM(m.mx, m.mz, 0.35), `a walking man passes through ${what}`);
  }
  for (const sp of site.spots) want(!solidM(map(sp).mx, map(sp).mz, 0.35), `the spot ${sp.id}'s own point is inside something solid`);
  for (const [name, m] of Object.entries(site.marks)) want(!solidM(map(m).mx, map(m).mz, 0.35), `the mark ${name} is inside something solid`);
  for (const k of ['smith', 'apprentice', 'mind']) want(!solidM(map(places[k]).mx, map(places[k]).mz, 0.2), `the ${k}'s place is inside something solid`);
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
  for (const sp of site.spots) want(reachedAt(map(sp).mx, map(sp).mz, Math.min(0.6, sp.radius)), `on foot from the South Gate the flood does not reach the spot ${sp.id}`);
  const pm = map(places.post);
  want(reachedAt(pm.mx - 1.0, pm.mz, 0.4), 'on foot the flood does not reach the ground before the test post');
  want(reachedAt(map(site.marks.yard).mx, map(site.marks.yard).mz, 0.4), 'on foot the flood does not reach the yard');
  say('on foot: all three spots, the yard and the post’s ground reached from outside the South Gate');
}

// ---------------------------------------------------------------- ON HORSEBACK: never into the forge, never into the yard
{
  // martia-node.mjs's body: three circles of 0.31 along her length (± 0.493), eight headings; a flood within a box
  // round the site, begun from every free state of the box 1.5 or more outside the site's ground
  const H = { step: 0.5, x0: SITE.x0 - 8, z0: SITE.z0 - 8 };
  H.nx = Math.ceil((SITE.x1 - SITE.x0 + 16) / H.step);
  H.nz = Math.ceil((SITE.z1 - SITE.z0 + 16) / H.step);
  const HEADS = 8;
  const at = (i, j) => [H.x0 + (i + 0.5) * H.step, H.z0 + (j + 0.5) * H.step];
  const memo = new Int8Array(H.nx * H.nz * HEADS).fill(-1);
  const freeH = (i, j, h) => {
    const k = (j * H.nx + i) * HEADS + h;
    if (memo[k] < 0) {
      const [x, z] = at(i, j);
      const a = (h * Math.PI) / HEADS;
      const dx = Math.cos(a) * 0.493;
      const dz = Math.sin(a) * 0.493;
      memo[k] = solidIn(horseB, x, z, 0.31) || solidIn(horseB, x + dx, z + dz, 0.31) || solidIn(horseB, x - dx, z - dz, 0.31) ? 0 : 1;
    }
    return memo[k] === 1;
  };
  const reached = new Uint8Array(H.nx * H.nz * HEADS);
  const cellHit = new Uint8Array(H.nx * H.nz);
  const queue = [];
  for (let i = 0; i < H.nx; i++)
    for (let j = 0; j < H.nz; j++) {
      const [x, z] = at(i, j);
      if (inR(SITE, x, z, 1.5)) continue;
      for (let h = 0; h < HEADS; h++) if (freeH(i, j, h)) (reached[(j * H.nx + i) * HEADS + h] = 1), queue.push((j * H.nx + i) * HEADS + h);
    }
  let seeds = queue.length;
  for (let q = 0; q < queue.length; q++) {
    const s = queue[q];
    const h = s % HEADS;
    const c = (s - h) / HEADS;
    const i = c % H.nx;
    const j = (c - i) / H.nx;
    cellHit[c] = 1;
    const next = [[i, j, (h + 1) % HEADS], [i, j, (h + HEADS - 1) % HEADS]];
    for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]) next.push([i + di, j + dj, h]);
    for (const [a, b, hh] of next) {
      if (a < 0 || b < 0 || a >= H.nx || b >= H.nz) continue;
      const kk = (b * H.nx + a) * HEADS + hh;
      if (reached[kk] || !freeH(a, b, hh)) continue;
      reached[kk] = 1;
      queue.push(kk);
    }
  }
  const hitIn = (r, inset) => {
    let n = 0;
    for (let i = 0; i < H.nx; i++)
      for (let j = 0; j < H.nz; j++) {
        const [x, z] = at(i, j);
        if (cellHit[j * H.nx + i] && inR(r, x, z, -inset)) n++;
      }
    return n;
  };
  const inForge = hitIn(layout.forge, 0.8);
  const inYard = hitIn(layout.yard, 0.8);
  want(seeds > 100, `the horse's flood began from only ${seeds} states round the smithy`);
  want(inForge === 0, `on horseback she reaches ${inForge} cells inside the forge`);
  want(inYard === 0, `on horseback she reaches ${inYard} cells inside the yard`);
  say(`on horseback: ${queue.length} states reached round the smithy from ${seeds}; none inside the forge or the yard`);
}

// ================================================================ THE ASCENSION, THE GLUE, A FAKE GAME AND THE REAL SAVE
const BASE = structuredClone(S.getState());
// the save set afresh: the base save with `patch` laid over it (the live object kept: state.js holds it)
function setSave(patch = {}) {
  const s = S.getState();
  for (const k of Object.keys(s)) delete s[k];
  Object.assign(s, structuredClone(BASE), structuredClone(patch));
  return s;
}
const snap = () => structuredClone(S.getState());

const player = createPlayer(scene, LAYOUT.playerSpawn);
player.bound = REALM_BOUND;
player.trySpend = () => true;
player.tire = () => {};
player.setEnabled(true);
const worn = { landed: [], taken: 0 };
const wear = { blowLanded: (t) => worn.landed.push(t), blowTaken: () => (worn.taken += 1) };
const seen = { toasts: [], captions: [], opened: [], added: [], said: [], sfx: [], hails: [], talkTo: [], numbers: 0, commits: [] };
let camYaw = 0;
const ascent = initAscent({
  scene,
  camera: null,
  player,
  world,
  rats: createRats(scene),
  dummy: createDummy(world.dummy),
  orbitCam: { getYaw: () => camYaw, shake() {}, setView() {}, glideTo() {}, zoomTo() {} },
  terrainHeight,
  toast: () => {},
  caption: () => {},
  callOut() {},
  sfx: new Proxy({}, { get: () => () => {} }),
  showDamage: () => (seen.numbers += 1),
  runTalk: async () => true,
  talkTo: async () => null,
  focusOn() {},
  isPanelOpen: () => false,
  place: () => 'village',
  hour: () => 13,
  introductions: false,
  wear,
});

let picks = []; // the replies he will choose, in turn (else the first that is not off)
let clockNow = new RealDate(2026, 5, 3, 13, 0, 0);
let ath = 2.5;
const runTalk = async (script) => {
  const box = {
    say: async (who, text, o = {}) => {
      const replies = o.replies ?? null;
      seen.said.push({ who, text, replies: replies ? replies.map((r) => (typeof r === 'string' ? { text: r } : r)) : null });
      if (!replies) return undefined;
      return picks.length ? picks.shift() : 0;
    },
    pause: async () => {},
    wait: async (who, p) => p,
    left: () => false,
  };
  await script(box);
  return true;
};
const sfx = new Proxy({}, { get: (t, name) => (...a) => seen.sfx.push([name, ...a]) });
function makeGame(quiet) {
  return {
    scene,
    world,
    player,
    camera: new THREE.PerspectiveCamera(60, 1.6, 0.1, 900),
    orbitCam: { getView: () => ({ yaw: camYaw, pitch: 0.2, dist: 4 }), setView() {}, snap() {} },
    quiet,
    toast: (t, style) => seen.toasts.push({ t, style }),
    caption: (t, s) => seen.captions.push([t, s]),
    runTalk,
    talkTo: async (npc, script) => (seen.talkTo.push(npc), script()),
    talking: () => false,
    sfx,
    foes: ascent.foes,
    arts: ascent.arts,
    ascent,
    hour: () => clockNow.getHours() + clockNow.getMinutes() / 60,
    clock: () => clockNow,
    facts: () => ({ name: '', doneToday: [], stats: { ath, int: 1, wis: 1, inf: 1 } }),
    openPanel: (id) => seen.opened.push(id),
    addCommands: (rows) => seen.added.push(...rows),
    state: {
      spendCoins: S.spendCoins,
      addCoins: S.addCoins,
      commit: (reason) => (seen.commits.push(reason), S.commitMartia(reason)),
      hasMet: S.hasMet,
      meet: S.meet,
      getState: S.getState,
    },
  };
}
const ROW = DISTRICT_TABLE.find((r) => r.id === 'smith');
want(ROW && ROW.site === 'smithy' && ROW.create === SMITH.createSmith && ROW.commands === SMITH.COMMANDS, 'martia.js DISTRICT_TABLE has not the row { smith, smithy, createSmith, COMMANDS }');
const glue = initMartia(makeGame(false), { table: [ROW] });
const d = glue.districts.smith;
want(!!d, 'the glue did not make the district smith');
want(seen.added.length === 1 && seen.added[0].name === 'smith' && !seen.added[0].also && seen.added[0].group === 'Martia' && seen.added[0].usage && seen.added[0].about, `the test world was handed ${seen.added.map((r) => r.name)} (one row: smith)`);
const ctx = glue.ctx;
const put = (mx, mz) => {
  const w = toWorld(mx, mz);
  player.respawn(w.x, w.z);
  player.setEnabled(true);
};
const putW = (p) => {
  player.respawn(p.x, p.z);
  player.setEnabled(true);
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
const fm = map(site.marks.forge);

// ---------------------------------------------------------------- furnishAll and a minute of stepping; the people
{
  put(fm.mx, fm.mz);
  city.furnishAll();
  let most = 0;
  let sparked = 0;
  stepFor(60, 1 / 10, () => {
    most = Math.max(most, d.state().shown);
    sparked = Math.max(sparked, d.state().sparks);
  });
  want(site.spots.every((s) => city.spots.includes(s)), 'after furnishAll and a minute of stepping a spot of the smithy is not one of city.spots');
  want(city.live.children.some((o) => o.name === 'smith-live'), 'the district’s moving things are not in ctx.city.live');
  const st = d.state();
  want(st.made === 2 && most === 2 && st.shown === 2, `by day at the forge ${st.shown} of the smithy’s people are shown (made ${st.made}, most ${most}): want 2`);
  want(st.rings >= 40 && sparked > 0, `in a minute the smith struck ${st.rings} blows (want ≥ 40) and threw ${sparked} sparks at most`);
  want(seen.sfx.some(([n, v]) => n === 'clash' && v > 0), 'the hammer was not heard by the anvil');
  want(st.barding && DATA.form.shows.includes(st.barding) && st.target, `the form wears ${st.barding}; the post a target: ${st.target}`);
  want(d.vet({}) === true && [null, [], 'x', 5, { open: 1 }, { coins: 3 }].every((v) => d.vet(v) === false), 'vet: {} is not accepted, or junk is');
  want(d.interact({ id: 'none', kind: 'talk', district: 'smith' }) === false && d.interact(null) === false && d.interact({ ...spot('forge') }) === false, 'interact answers true for a spot that is none of its own');
  // far off: nobody shown; the moving things hidden
  put(fm.mx - 80, fm.mz);
  stepFor(1, 1 / 10);
  want(d.state().shown === 0 && !d.state().thingsShown, `80 away ${d.state().shown} of the smithy’s people are shown, its things shown: ${d.state().thingsShown}`);
  // abed (20–8): the smith hidden, the apprentice minds the forge; the spot says whom he talks to
  put(fm.mx, fm.mz);
  clockNow = new RealDate(2026, 5, 3, 22, 30, 0);
  stepFor(2, 1 / 10);
  const fs = d.figures();
  want(d.state().night && d.state().shown === 1 && !fs.smith.shown && fs.apprentice.shown, `at night ${d.state().shown} shown (smith ${fs.smith.shown}, apprentice ${fs.apprentice.shown})`);
  want(spot('forge').label === DATA.labels.forgeNight, `at night the forge's spot says “${spot('forge').label}”`);
  clockNow = new RealDate(2026, 5, 3, 7, 59, 0);
  stepFor(0.5, 1 / 10);
  want(d.state().night, 'at 7:59 the smith is up');
  clockNow = new RealDate(2026, 5, 3, 8, 0, 0);
  stepFor(0.5, 1 / 10);
  want(!d.state().night && d.state().shown === 2 && spot('forge').label === DATA.labels.forge, 'at 8:00 the smith is not back at the anvil');
  // the barding on the form changes by the day
  const shows = new Set();
  for (let day = 1; day <= 7; day++) {
    clockNow = new RealDate(2026, 5, day, 13, 0, 0);
    stepFor(0.1, 1 / 10);
    shows.add(d.state().barding);
  }
  want(shows.size === DATA.form.shows.length, `over a week the form wore ${shows.size} bardings (want ${DATA.form.shows.length})`);
  clockNow = new RealDate(2026, 5, 3, 13, 0, 0);
  // walking him from far off to the forge and round its yard: never more than two shown
  let worst = 0;
  for (let t = 0; t <= 1; t += 0.02) {
    put(fm.mx - 90 + 90 * t, fm.mz);
    stepFor(0.1, 1 / 10);
    worst = Math.max(worst, d.state().shown);
  }
  want(worst <= DATA.figures.max, `walking in, ${worst} of the smithy’s people were shown at once`);
}

// ---------------------------------------------------------------- the call-out: one a visit, by day
{
  const asked = () => d.state().hailAsks;
  put(fm.mx - 90, fm.mz);
  stepFor(1, 1 / 10); // (a visit over: the next may be hailed)
  const h0 = d.state().hails;
  put(fm.mx - 30, fm.mz);
  stepFor(2, 1 / 10);
  want(d.state().hails === h0, 'the smith called out to a man 30 away');
  put(fm.mx, fm.mz);
  stepFor(20, 1 / 10);
  const h1 = d.state().hails;
  want(h1 === h0 + 1, `standing by the forge for 20 s the smith called out ${h1 - h0} times (want 1)`);
  stepFor(30, 1 / 10);
  want(d.state().hails === h1, 'the smith called out twice in one visit');
  clockNow = new RealDate(2026, 5, 3, 23, 0, 0);
  put(fm.mx - 90, fm.mz);
  stepFor(1, 1 / 10);
  put(fm.mx, fm.mz);
  const a0 = asked();
  stepFor(10, 1 / 10);
  want(asked() === a0, 'the smith called out abed');
  clockNow = new RealDate(2026, 5, 3, 13, 0, 0);
  stepFor(0.5, 1 / 10);
}

// ---------------------------------------------------------------- the talks
const lines = [];
async function talk(choose) {
  seen.said.length = 0;
  seen.opened.length = 0;
  picks = [...choose];
  const before = snap();
  want(d.interact(spot('forge')) === true, 'E at the forge was not taken');
  await settle();
  for (const l of seen.said) {
    lines.push(l.text);
    want(checkLine(l.text).length === 0, `“${l.text}”: ${checkLine(l.text)}`);
    for (const r of l.replies ?? []) want(checkLine(r.text, { max: 60 }).length === 0, `the reply “${r.text}”: ${checkLine(r.text, { max: 60 })}`);
  }
  return { said: seen.said.map((l) => l.text), opened: [...seen.opened], changed: diffPaths(before, snap()) };
}
{
  setSave({ coins: 40 });
  put(fm.mx, fm.mz);
  d.abort('left');
  stepFor(0.5, 1 / 10);
  ath = 2.5;
  // the smith, first: the meeting, the Athleticism line (kind: it is low), the panel
  let r = await talk([0]);
  want(r.said[0] === W.smithFirst && r.said[1] === DATA.ath[0].line, `the first talk said ${js(r.said)}`);
  want(js(r.opened) === js(['smith']), `"Show me your work." opened ${js(r.opened)}`);
  want(S.hasMet('martia:smith-smith') && js(onlyIn(r.changed, ['met', 'lastPlayedAt'])) === '[]', `the first talk changed ${js(r.changed)}`);
  want(seen.talkTo.at(-1) === d.figures().smith, 'the smith was not the one turned to talk');
  // again in the same visit: the shorter greeting; the yard's line
  r = await talk([1]);
  want(js(r.said) === js([W.smithBack, W.yard]) && r.opened.length === 0 && r.changed.length === 0, `the second talk said ${js(r.said)}, opened ${js(r.opened)}, changed ${js(r.changed)}`);
  r = await talk([2]);
  want(js(r.said) === js([W.smithBack]) && r.opened.length === 0 && r.changed.length === 0, `"Not now." said ${js(r.said)}, changed ${js(r.changed)}`);
  // the Athleticism lines by level (a new visit each)
  for (const [lvl, i] of [[3.99, 0], [4, 1], [8.5, 1], [9, 2], [40, 2]]) {
    ath = lvl;
    d.abort('left');
    r = await talk([2]);
    want(r.said[0] === DATA.ath[i].line, `at Athleticism ${lvl} the smith said “${r.said[0]}”`);
  }
  // abed: the apprentice, the same panel
  clockNow = new RealDate(2026, 5, 3, 21, 0, 0);
  stepFor(0.5, 1 / 10);
  r = await talk([0]);
  want(js(r.said) === js([W.pipFirst]) && js(r.opened) === js(['smith']) && S.hasMet('martia:smith-apprentice'), `Kip's first talk said ${js(r.said)}, opened ${js(r.opened)}`);
  want(seen.talkTo.at(-1) === d.figures().apprentice, 'the apprentice was not the one turned to talk');
  r = await talk([1]);
  want(js(r.said) === js([W.pipBack]) && r.opened.length === 0 && r.changed.length === 0, `Kip's second talk said ${js(r.said)}, changed ${js(r.changed)}`);
  clockNow = new RealDate(2026, 5, 3, 13, 0, 0);
  stepFor(0.5, 1 / 10);
  say(`talks: ${lines.length} lines said, every one through checkLine`);
}
// the hour (RULINGS R38): a whole day of the clock, the forge's talk had fresh at every hour (met forgotten), and no
// line said out of its hours (data/hours.js); every line of the data that speaks of a time of day gated or excused
{
  const unplaced = PEOPLE.hourFaults(DATA, 'smith');
  want(unplaced.length === 0, `the smithy's lines that know the hour: ${unplaced.slice(0, 3).join(' · ')}`);
  const out = [];
  const firsts = new Set();
  for (const h of PEOPLE.DAY) {
    clockNow = new RealDate(2026, 5, 3, h, 20, 0);
    stepFor(0.5, 1 / 10);
    const s = S.getState();
    if (s.met) for (const k of ['martia:smith-smith', 'martia:smith-apprentice']) delete s.met[k];
    d.abort('left');
    const abed = h >= DATA.hours.abedFrom || h < DATA.hours.abedTo;
    const r = await talk([abed ? 1 : 2]);
    for (const t of PEOPLE.outOfHours(r.said, h)) out.push(`${h}:20: “${t}”`);
    if (abed) {
      firsts.add(r.said[0]);
      want(r.said[0] === HOURS.lineFor([W.pipFirst, ...W.pipFirstAlt], h) && HOURS.fitsHour(r.said[0], h), `${h}:20, Kip's first line is “${r.said[0]}”`);
    } else want(r.said[0] === W.smithFirst, `${h}:20, the smith's first line is “${r.said[0]}”`);
  }
  want(out.length === 0, `a line said out of its hours: ${out.slice(0, 4).join(' · ')}`);
  want(firsts.size === 3, `Kip's first line took ${firsts.size} forms over the night (want 3: evening, the small hours, the morning)`);
  clockNow = new RealDate(2026, 5, 3, 13, 0, 0);
  stepFor(0.5, 1 / 10);
  say(`the hour: the forge's first talk had at every hour of a day, none out of its hours; Kip's first line in ${firsts.size} forms by the hour`);
}

// The shield cabinet needs a real hand on the brass. The apprentice, a
// player who knows no mind art and a cast cut short must all leave it locked.
{
  const plate = spot('smith-seal');
  const speech = PATHS.artById('mindspeech'), dominion = PATHS.artById('dominate');
  const stage = () => d.state().seal;
  const door = scene.getObjectByName('smith-passage');
  putW(plate);
  stepFor(0.1);
  want(glue.nearest()?.spot === plate, 'the brass seal is not in reach');
  glue.interact(glue.nearest());
  want(!glue.holdsKeys() && !door.visible && stage() === 'locked', 'a stranger got through the shields');
  putW(site.marks.forge);
  want(!d.castAtSeal(speech), 'the untrained player used Mind Speech');
  const learned = { mindspeech: '2026-06-03' };
  S.getState().training = { learned };
  clockNow = new RealDate(2026, 5, 3, 21);
  stepFor(0.2);
  await talk([1]);
  want(!d.castAtSeal(speech) && !seen.said.at(-1).replies.some(r => r.text.includes(speech.name)), 'the apprentice took the smith’s place at the lock');
  clockNow = new RealDate(2026, 5, 3, 13);
  stepFor(0.2);
  want(!glue.castAtSeal(dominion) && glue.castAtSeal(speech), 'the learned spell check failed');
  stepFor(2);
  want(!door.visible && stage() === 'compelled' && !d.figures().smith.arrived, 'the door opened before Garrick touched it');
  glue.abortAll('travel');
  want(stage() === 'locked' && !spot('forge').off && d.figures().smith.arrived, 'leaving the city left the smith at the seal');
  for (const id of ['mindspeech', 'dominate']) {
    S.getState().training.learned = { [id]: '2026-06-03' };
    putW(site.marks.forge);
    stepFor(0.2);
    await talk([2]);
    want(seen.said.at(-1).replies[2].text.includes(PATHS.artById(id).name), 'the reply misnames the learned art');
    want(stage() === 'compelled' && player.art.anim === PATHS.artById(id).cast.anim, 'casting the suggestion did not move the player');
    putW(plate);
    glue.interact(glue.nearest());
    want(!glue.holdsKeys(), 'E worked before the print');
    const smith = d.figures().smith;
    stepFor(4);
    want(stage() === 'opening' && door.visible && smith.arrived, 'the sliding display never moved after contact');
    const hand = smith.rig.arms[0].fore.localToWorld(new THREE.Vector3(0, -0.25, 0));
    want(hand.distanceTo(places.touch) < 0.105, 'Garrick’s hand did not reach the fingerprint');
    stepFor(5);
    want(stage() === 'open' && plate.label === DATA.labels.enter && !spot('forge').off, 'the entrance is not offered');
    putW(site.marks.forge);
    d.interact(plate);
    want(!glue.holdsKeys(), 'the doorway can be taken remotely from the anvil');
    putW(plate);
    glue.interact(glue.nearest());
    want(glue.holdsKeys() && !glue.nearest(), 'a second E could use the same print');
    stepFor(0.75);
    await settle();
    stepFor(0.4); // the city holds the screen dark a little longer while the room changes
    want(glue.room?.id === 'dragic' && player.mesh.group.parent === glue.room.scene, 'E did not reach the Dragic hideout');
    want(stage() === 'locked' && !door.visible && !d.busy(), 'the smith left the door open');
    if (glue.room) {
      const exit = glue.room.targets.find(t => t.id === 'exit');
      ctx.moveTo(exit);
      glue.interact(glue.nearest());
      stepFor(0.75);
      await settle();
      stepFor(0.4);
      want(!glue.room && glue.nearest()?.spot === plate && player.mesh.group.parent === scene, 'leaving the hideout did not return to the seal');
      glue.interact(glue.nearest());
      want(!glue.holdsKeys(), 'the old print opened the door twice');
    }
  }
  putW(site.marks.forge);
  say('the fingerprint lock: both mind arts accepted, only after real contact, one entry each');
}

// ---------------------------------------------------------------- the panel: Buy
const KING = { rank: 'King', horse: { name: 'Bess', boughtOn: '2026-01-01' } };
{
  let bought = 0;
  const table = GEAR.SLOTS.flatMap((slot) => GEAR.MATERIALS.filter((m) => GEAR.priceOf(slot, m.id) != null).map((m) => ({ slot, mat: m.id, price: GEAR.priceOf(slot, m.id), grade: m.grade })));
  want(table.length === 6 + 6 + 7 + 7, `GEAR sells ${table.length} pieces (want 26)`);
  // the view lists exactly these, for a man who may (a King with a horse)
  setSave({ ...KING, coins: 99999 });
  let v = d.view();
  const rows = v.buy.flatMap((s) => s.rows);
  want(js(rows.map((r) => `${r.slot}:${r.mat}`).sort()) === js(table.map((t) => `${t.slot}:${t.mat}`).sort()), 'the Buy rows are not GEAR’s table of what is sold');
  want(rows.every((r) => r.grade === 'basic' || r.grade === 'rare'), 'a Buy row is above rare');
  want(rows.every((r) => r.price === GEAR.priceOf(r.slot, r.mat) && r.ok), 'a Buy row’s price is not GEAR’s, or a King with coins and a horse may not buy it');
  for (const t of table) {
    // a man who may, with exactly the coins
    const s = setSave({ ...KING, coins: t.price });
    const before = snap();
    const r = d.buy(t.slot, t.mat);
    const after = snap();
    want(r.ok && r.style === 'gold' && r.text === fill(DATA.told.bought, { what: SMITH.pieceName(t.slot, t.mat), price: t.price }), `buying ${t.slot} ${t.mat}: ${js(r)}`);
    want(after.coins === 0 && after.gear.items.length === 1 && after.gear.items[0].mat === t.mat && after.gear.worn[t.slot] === after.gear.items[0].id, `buying ${t.slot} ${t.mat} left coins ${after.coins} and gear ${js(after.gear)}`);
    want(after.history.length === before.history.length + 1 && after.history.at(-1).type === 'purchase', `buying ${t.slot} ${t.mat} wrote ${after.history.length - before.history.length} history lines`);
    const allowed = ['coins', 'gear', `history.${before.history.length}`, 'lastPlayedAt', 'shop.owned', 'chest.wielded', 'chest.hungUp'];
    want(js(onlyIn(diffPaths(before, after), allowed)) === '[]', `buying ${t.slot} ${t.mat} also changed ${js(onlyIn(diffPaths(before, after), allowed))}`);
    if (t.slot === 'sword' || t.slot === 'mace') want(after.shop.owned.includes(t.slot) && after.chest.wielded === t.slot, `a ${t.slot} bought is not owned and in hand`);
    else want(js(after.shop) === js(before.shop) && js(after.chest) === js(before.chest), `${t.slot} bought touched the shop or the chest`);
    // a second time: owned, marked his, never sold twice
    s.coins = t.price;
    const again = d.buy(t.slot, t.mat);
    want(!again.ok && again.text === DATA.told.why.owned && S.getState().coins === t.price, `buying ${t.slot} ${t.mat} twice: ${js(again)}`);
    const row = d.view().buy.find((x) => x.slot === t.slot).rows.find((x) => x.mat === t.mat);
    want(row.yours && row.yours.worn && !row.ok, `the Buy row of ${t.slot} ${t.mat} is not marked his once bought`);
    // one coin short: greyed, with the reason, and nothing changes
    setSave({ ...KING, coins: t.price - 1 });
    const short = d.view().buy.find((x) => x.slot === t.slot).rows.find((x) => x.mat === t.mat);
    want(!short.ok && short.why === 'coins' && short.reason === fill(DATA.told.why.coins, { price: t.price, have: t.price - 1 }), `one coin short of ${t.slot} ${t.mat}: ${js(short)}`);
    const b2 = snap();
    const no = d.buy(t.slot, t.mat);
    want(!no.ok && no.text === short.reason && diffPaths(b2, snap()).length === 0, `one coin short, buying ${t.slot} ${t.mat} answered ${js(no)} and changed the save`);
    bought++;
  }
  // the rank: a sword is a Knight's, a mace a Lord's
  for (const [slot, rank, need] of [['sword', 'Squire', 'Knight'], ['mace', 'Knight', 'Lord']]) {
    setSave({ rank, coins: 99999 });
    const row = d.view().buy.find((x) => x.slot === slot).rows[0];
    want(!row.ok && row.why === 'rank' && row.reason === fill(DATA.told.why.rank, { need }), `a ${rank} at the ${slot}s: ${js(row)}`);
    const b = snap();
    const r = d.buy(slot, row.mat);
    want(!r.ok && r.text === row.reason && diffPaths(b, snap()).length === 0, `a ${rank} buying a ${slot}: ${js(r)}`);
  }
  // barding without a horse: no rows, the line to Hugh, and the refusal
  setSave({ rank: 'King', coins: 99999 });
  v = d.view();
  const bard = v.buy.find((x) => x.slot === 'barding');
  want(bard.rows.length === 0 && bard.note === P.noHorse && /Hugh/.test(P.noHorse), `with no horse the barding section is ${js(bard)}`);
  const b = snap();
  const r = d.buy('barding', 'bronze');
  want(!r.ok && r.text === DATA.told.why.horse && /Hugh/.test(r.text) && diffPaths(b, snap()).length === 0, `barding with no horse: ${js(r)}`);
  // HIS OLD BLADE (the checker's, R32; the review's economy-1, RULINGS R43): a form he owns with no row of its slot is
  // his old soft-steel blade, so a soft-steel blade of it is never sold to him again (2,500 coins for what the
  // grindstone does for 15), nor re-forged into. Another bought over it KEEPS it as a row of his (soft steel, dull,
  // Wear), never a blade that comes back: a blade is never put by, so no soft steel reappears to re-forge or hone.
  for (const [slot, rank] of [['sword', 'Knight'], ['mace', 'Lord']]) {
    setSave({ rank, coins: 99999, shop: { owned: [slot] }, chest: { wielded: slot, loaves: 0 } });
    let row = d.view().buy.find((x) => x.slot === slot).rows.find((x) => x.mat === 'soft-steel');
    want(!row.ok && row.yours?.id === slot && row.yours.worn, `his old ${slot}: its soft-steel Buy row is ${js(row)} (want his, worn, not for sale)`);
    let b = snap();
    let r = d.buy(slot, 'soft-steel');
    want(!r.ok && r.text === DATA.told.why.owned && diffPaths(b, snap()).length === 0, `buying a soft-steel ${slot} over his old one: ${js(r)}`);
    want(!(d.view().gear.find((g) => g.slot === slot && g.virtual)?.reforge ?? []).some((o) => o.mat === 'soft-steel'), `his old ${slot} offers a re-forge into soft steel`);
    // another metal bought: the soft steel is KEPT, a row of his (Wear), and is never re-forged into
    want(d.buy(slot, 'bronze').ok, `a bronze ${slot} was not bought over his old one`);
    const kept = S.getState().gear.items.find((x) => x.mat === 'soft-steel');
    row = d.view().buy.find((x) => x.slot === slot).rows.find((x) => x.mat === 'soft-steel');
    want(kept && kept.sharp === 0 && !row.ok && row.yours?.id === kept.id && !row.yours.worn && smithHtml(d.view(), 'buy').includes(`data-wear="${kept.id}"`), `with bronze worn his old ${slot} row is ${js(row)} (kept: ${js(kept)})`);
    want(!d.view().gear.some((g) => g.slot === slot && g.virtual), `with bronze bought his old ${slot} is still a virtual row`);
    const bronze = S.getState().gear.items.find((x) => x.mat === 'bronze');
    want(!d.view().gear.find((g) => g.id === bronze.id).reforge.some((o) => o.mat === 'soft-steel'), `the bronze ${slot} offers a re-forge into soft steel`);
    b = snap();
    r = d.reforge(bronze.id, 'soft-steel');
    want(!r.ok && r.text === DATA.told.why.owned && diffPaths(b, snap()).length === 0, `re-forging the bronze ${slot} into soft steel: ${js(r)}`);
    // a blade is never put by: no Put by on it, the refusal in plain words, the save untouched
    want(!d.view().gear.find((g) => g.id === bronze.id).canPutBy && !smithHtml(d.view(), 'gear').includes(`data-putby="${slot}"`), `the worn bronze ${slot} offers Put by`);
    b = snap();
    r = d.putBy(slot);
    want(!r.ok && r.text === DATA.told.why.blade && diffPaths(b, snap()).length === 0 && !d.view().gear.some((g) => g.virtual), `putting the bronze ${slot} by: ${js(r)}`);
    // wearing his old blade again: the kept row
    r = kept ? d.wear(kept.id) : { ok: false, text: 'no soft steel kept' };
    const after = snap();
    want(r.ok && r.text === fill(DATA.told.worn, { what: SMITH.pieceName(slot, 'soft-steel') }) && after.gear.worn[slot] === kept?.id && js(onlyIn(diffPaths(b, after), ['gear.worn', 'lastPlayedAt'])) === '[]', `wearing his old ${slot} again: ${js(r)}, worn ${js(after.gear.worn)}`);
    // two rows of his: never re-forged one into the other's metal
    want(d.buy(slot, 'copper').ok, `a copper ${slot} was not bought`);
    const copper = S.getState().gear.items.find((x) => x.mat === 'copper');
    want(!d.view().gear.find((g) => g.id === copper.id).reforge.some((o) => o.mat === 'bronze'), `the copper ${slot} offers a re-forge into bronze, which he owns`);
    b = snap();
    r = d.reforge(copper.id, 'bronze');
    want(!r.ok && r.text === DATA.told.why.owned && diffPaths(b, snap()).length === 0, `re-forging copper into bronze he owns: ${js(r)}`);
    // ONE old blade, ONE re-forge: re-forged, there is no soft steel left to re-forge or buy around
    setSave({ rank, coins: 99999, shop: { owned: [slot] }, chest: { wielded: slot, loaves: 0 } });
    const f1 = d.reforge(slot, 'bronze');
    d.putBy(slot);
    b = snap();
    const f2 = d.reforge(slot, 'titanium');
    const ss = d.view().buy.find((x) => x.slot === slot).rows.find((x) => x.mat === 'soft-steel');
    want(f1.ok && !f2.ok && diffPaths(b, snap()).length === 0 && !d.view().gear.some((g) => g.virtual) && !ss.yours && S.getState().gear.items.length === 1, `two re-forges from his one old ${slot}: ${js(f1.ok)}, then ${js(f2)}; soft steel's Buy row ${js(ss.yours)}`);
    // bought with no form, then put by: refused; no soft steel of the form appears
    setSave({ rank, coins: 99999 });
    want(d.buy(slot, 'aluminum').ok, `an aluminum ${slot} was not bought`);
    r = d.putBy(slot);
    want(!r.ok && !d.view().gear.some((g) => g.virtual) && !d.view().buy.find((x) => x.slot === slot).rows.find((x) => x.mat === 'soft-steel').yours, `an aluminum ${slot} bought and put by: ${js(r)}; a soft-steel ${slot} of his appears`);
  }
  // A, AN (the review's economy-4): "an" before a vowel, in the name and in what the panel says
  want(SMITH.pieceName('sword', 'aluminum') === 'an aluminum sword' && SMITH.pieceName('mace', 'aluminum') === 'an aluminum mace' && SMITH.pieceName('sword', 'bronze') === 'a bronze sword' && SMITH.pieceName('armor', 'aluminum') === 'aluminum armor', `pieceName: ${SMITH.pieceName('sword', 'aluminum')} · ${SMITH.pieceName('mace', 'aluminum')} · ${SMITH.pieceName('sword', 'bronze')}`);
  setSave({ ...KING, coins: 99999 });
  const an = d.buy('sword', 'aluminum');
  want(an.ok && an.text.startsWith('Bought an aluminum sword.') && !/\ba [aeiou]/i.test(an.text), `buying an aluminum sword says “${an.text}”`);
  // the high grades: listed, never sold
  want(js(v.won.grades.map((g) => g.grade)) === js(['scarce', 'coveted', 'legacy']), `the Won list is ${js(v.won.grades.map((g) => g.grade))}`);
  for (const m of GEAR.MATERIALS.filter((x) => GEAR.gradeIndex(x.grade) > GEAR.gradeIndex('rare'))) {
    want(v.won.grades.find((g) => g.grade === m.grade).metals.includes(m.name), `${m.name} is not on the Won list`);
    for (const slot of GEAR.SLOTS) {
      const nb = d.buy(slot, m.id);
      want(!nb.ok, `${m.name} ${slot} was sold`);
    }
  }
  say(`buy: all ${bought} pieces of GEAR's table bought by a King with exactly the coins (and nothing else changed), refused one coin short, never twice; the rank and the horse refused`);
}

// ---------------------------------------------------------------- the panel: Your gear (wear, put by, re-forge, won)
{
  // a save with no gear: the panel's text on every tab
  setSave({ coins: 12 });
  let v = d.view();
  want(v.gear.length === 0 && v.gearNone === P.gearNone && v.won.mine.length === 0 && v.won.none === P.wonNone, 'a save with no gear does not say so');
  for (const tab of TABS) {
    const html = smithHtml(v, tab);
    for (const t of textsOf(html)) {
      if (/^\d+c$/.test(t)) continue; // (a price button)
      want(checkLine(t).length === 0, `the panel's ${tab} tab, no gear: “${t}”: ${checkLine(t)}`);
    }
    if (tab === 'gear') want(html.includes(P.gearNone) && html.includes('data-smith-none="gear"'), 'Your gear for a save with no gear does not say so');
    if (tab === 'sharpen') want(html.includes(P.sharpenNoBlade) && html.includes(fill(P.sharpenWhat, { price: GEAR.SHARPEN_PRICE })), 'Sharpen for a save with no blade does not say so, or names no price');
    if (tab === 'mend') want(html.includes(P.mendNone) && !html.includes('data-service="mend"'), 'Mend for a save with no armor offers mending');
    if (tab === 'buy') want(html.includes(P.where) && html.includes(P.blades) && html.includes(P.noHorse), 'Buy lacks where gear tells, the blades’ line or the line to Hugh');
  }
  // wear and put by: two suits of armor
  setSave({ coins: 2000 });
  want(d.buy('armor', 'copper').ok && d.buy('armor', 'aluminum').ok, 'two suits of armor were not bought');
  let s = S.getState();
  const cop = s.gear.items.find((r) => r.mat === 'copper');
  const alu = s.gear.items.find((r) => r.mat === 'aluminum');
  want(s.gear.worn.armor === alu.id, 'the last armor bought is not worn');
  let b = snap();
  let r = d.wear(cop.id);
  want(r.ok && S.getState().gear.worn.armor === cop.id && js(onlyIn(diffPaths(b, snap()), ['gear.worn', 'lastPlayedAt'])) === '[]', `wearing the copper: ${js(r)}`);
  v = d.view();
  want(v.gear.find((g) => g.id === alu.id).canWear && v.gear.find((g) => g.id === cop.id).canPutBy, 'Your gear does not offer Wear on the one put by and Put by on the one worn');
  b = snap();
  r = d.putBy('armor');
  want(r.ok && !S.getState().gear.worn.armor && js(onlyIn(diffPaths(b, snap()), ['gear.worn', 'lastPlayedAt'])) === '[]', `putting the armor by: ${js(r)}`);
  r = d.putBy('armor');
  want(!r.ok && r.text === DATA.told.why.none, `putting by nothing: ${js(r)}`);
  // re-forge: the price per §5, the piece made new
  setSave({ ...KING, coins: 99999 });
  want(d.buy('sword', 'soft-steel').ok, 'a soft steel sword was not bought');
  s = S.getState();
  const sw = s.gear.items[0];
  sw.sharp = 0.3;
  v = d.view();
  const card = v.gear.find((g) => g.id === sw.id);
  const into = card.reforge.find((o) => o.mat === 'bronze');
  want(into && into.price === GEAR.reforgePrice('sword', 'soft-steel', 'bronze') && card.reforge.every((o) => o.mat !== 'soft-steel'), `the re-forge offer: ${js(card.reforge)}`);
  b = snap();
  r = d.reforge(sw.id, 'bronze');
  const after = snap();
  want(r.ok && after.coins === b.coins - into.price && after.gear.items[0].mat === 'bronze' && after.gear.items[0].sharp === 1, `re-forging in bronze: ${js(r)}, ${js(after.gear)}`);
  want(js(onlyIn(diffPaths(b, after), ['coins', 'gear', `history.${b.history.length}`, 'lastPlayedAt'])) === '[]', `re-forging changed ${js(diffPaths(b, after))}`);
  r = d.reforge(sw.id, 'bronze');
  want(!r.ok && r.text === fill(DATA.told.why.same, { mat: 'bronze' }), `re-forging into the same metal: ${js(r)}`);
  // a won piece: in Your gear and on the Won tab, never re-forged
  setSave({ ...KING, coins: 99999, arc: { bandits: { done: true } } });
  const won = GEAR.grantWon(S.getState(), 'bandits');
  v = d.view();
  const wc = v.gear.find((g) => g.id === won.id);
  want(wc && wc.won === 'bandits' && wc.reforge.length === 0 && wc.neverReforged === P.neverReforged, `the won blade in Your gear: ${js(wc)}`);
  want(v.won.mine.some((g) => g.id === won.id) && !v.won.none, 'the won blade is not among his won pieces');
  b = snap();
  r = d.reforge(won.id, 'bronze');
  want(!r.ok && r.text === DATA.told.why.won && diffPaths(b, snap()).length === 0, `re-forging a won piece: ${js(r)}`);
  const html = smithHtml(v, 'gear');
  want(html.includes(`data-gear-row="${won.id}"`) && html.includes(P.neverReforged) && !html.includes(`data-reforge="${won.id}"`), 'the panel offers a re-forge of the won piece');
  for (const tab of TABS) for (const t of textsOf(smithHtml(v, tab))) if (!/^\d+c$/.test(t) && !/: \d+c$/.test(t)) want(checkLine(t).length === 0, `the panel's ${tab} tab: “${t}”: ${checkLine(t)}`);
  say('your gear: wear, put by, re-forge (price per §5), a won piece never re-forged; the panel for a save with no gear');
}

// ---------------------------------------------------------------- mend; sharpen at the grindstone (the 3-second act)
const gs = map(spot('grindstone'));
async function grindFor(seconds, cut = null) {
  put(gs.mx, gs.mz);
  stepFor(0.2, 1 / 10);
  const before = snap();
  seen.toasts.length = 0;
  want(d.interact(spot('grindstone')) === true && !!d.state().grinding, 'E at the grindstone began no act');
  let mid = { sparks: 0, spin: 0 };
  stepFor(seconds, 1 / 30, () => {
    mid.sparks = Math.max(mid.sparks, d.state().sparks);
    mid.spin = Math.max(mid.spin, d.state().spin);
  });
  if (cut) cut();
  stepFor(0.1, 1 / 30);
  return { before, after: snap(), mid };
}
{
  // mend: 1 coin a hundredth, a whole price; cond and coins only
  setSave({ coins: 99999 });
  want(d.buy('armor', 'bronze').ok, 'bronze armor was not bought');
  S.getState().coins = 100;
  GEAR.setWear(S.getState(), 'armor', { cond: 0.5 });
  let v = d.view();
  want(v.mend.ok && v.mend.price === 50 && v.mend.button === fill(P.mendButton, { price: 50 }), `the mend offer: ${js(v.mend)}`);
  let b = snap();
  let r = d.mend();
  let a = snap();
  want(r.ok && a.coins === 50 && a.gear.items[0].cond === 1 && js(onlyIn(diffPaths(b, a), ['coins', 'gear.items.0.cond', 'lastPlayedAt'])) === '[]', `mending: ${js(r)}, changed ${js(diffPaths(b, a))}`);
  r = d.mend();
  want(!r.ok && r.text === DATA.told.why.whole, `mending whole armor: ${js(r)}`);
  GEAR.setWear(S.getState(), 'armor', { cond: 0.555 });
  S.getState().coins = 44;
  v = d.view();
  want(!v.mend.ok && v.mend.price === 45 && v.mend.reason === fill(DATA.told.why.coins, { price: 45, have: 44 }), `mending 0.555 with 44 coins: ${js(v.mend)}`);
  b = snap();
  want(!d.mend().ok && diffPaths(b, snap()).length === 0, 'mending without the coins changed the save');

  // sharpen: refused at E with the reason
  setSave({ coins: 100 });
  put(gs.mx, gs.mz);
  stepFor(0.2, 1 / 10);
  seen.toasts.length = 0;
  d.interact(spot('grindstone'));
  want(!d.state().grinding && seen.toasts.at(-1)?.t === W.grindNone, `no blade in hand: ${js(seen.toasts.at(-1))}`);
  setSave({ ...KING, coins: 99999 });
  want(d.buy('sword', 'bronze').ok, 'a bronze sword was not bought');
  S.getState().coins = 100;
  d.interact(spot('grindstone'));
  want(!d.state().grinding && seen.toasts.at(-1)?.t === fill(W.grindKeen, { form: SMITH.ownName('sword', 'bronze') }), `a keen blade: ${js(seen.toasts.at(-1))}`);
  GEAR.setWear(S.getState(), 'sword', { sharp: 0.2 });
  S.getState().coins = 14;
  d.interact(spot('grindstone'));
  want(!d.state().grinding && seen.toasts.at(-1)?.t === fill(W.grindCoins, { price: 15, have: 14 }), `14 coins: ${js(seen.toasts.at(-1))}`);
  // the act: nothing until its end, then the coins and the edge in one call
  S.getState().coins = 100;
  let g = await grindFor(2.9);
  want(g.after.coins === 100 && g.after.gear.items[0].sharp === 0.2 && !!d.state().grinding, `2.9 s into the act: coins ${g.after.coins}, sharp ${g.after.gear.items[0].sharp}`);
  want(g.mid.sparks > 0 && g.mid.spin > 0, 'the stone did not turn, or threw no sparks');
  stepFor(0.2, 1 / 30);
  a = snap();
  want(a.coins === 85 && a.gear.items[0].sharp === 1 && !d.state().grinding, `as the act ended: coins ${a.coins}, sharp ${a.gear.items[0].sharp}`);
  want(js(onlyIn(diffPaths(g.before, a), ['coins', 'gear.items.0.sharp', 'lastPlayedAt'])) === '[]', `the grindstone changed ${js(diffPaths(g.before, a))}`);
  want(seen.toasts.some((x) => x.t === fill(W.grindDone, { form: SMITH.ownName('sword', 'bronze'), price: 15 })), 'no word that the edge was honed');
  want(seen.toasts.some((x) => x.t === 'Your bronze sword is keen again. 15 coins paid.'), `the honed line does not read plainly: ${js(seen.toasts.at(-1))}`);
  want(seen.sfx.some(([n]) => n === 'reap') && seen.sfx.some(([n, k]) => n === 'art' && k === 'clink'), 'the stone made no sound');
  // cut short at any moment: walking off, or any abort — nothing taken, nothing to give back
  let cuts = 0;
  let toldOff = 0;
  for (const t of [0.05, 0.5, 1.5, 2.5, 2.95]) {
    for (const how of ['walk', 'fell', 'spent', 'travel', 'lock', 'left', 'reload', 'stood']) {
      GEAR.setWear(S.getState(), 'sword', { sharp: 0.2 });
      S.getState().coins = 100;
      g = await grindFor(t, () => {
        if (how === 'walk') put(gs.mx + 2, gs.mz);
        else d.abort(how);
      });
      if (how === 'walk') toldOff += seen.toasts.filter((x) => x.t === W.grindOff).length;
      stepFor(3.5, 1 / 10);
      const end = snap();
      want(!d.state().grinding && end.coins === 100 && end.gear.items[0].sharp === 0.2 && onlyIn(diffPaths(g.before, end), ['lastPlayedAt']).length === 0, `cut short (${how}) at ${t} s: coins ${end.coins}, sharp ${end.gear.items[0].sharp}`);
      cuts++;
    }
  }
  want(toldOff === 5, `walking off the stone was told ${toldOff} times in 5`);
  // his old sword (owned, no row): honed, its row written
  setSave({ ...KING, coins: 15, shop: { owned: ['sword'] }, chest: { wielded: 'sword', loaves: 0 } });
  g = await grindFor(3.2);
  a = snap();
  want(a.coins === 0 && a.gear?.items?.length === 1 && a.gear.items[0].mat === 'soft-steel' && a.gear.items[0].sharp === 1, `his old sword honed: ${js(a.gear)}, coins ${a.coins}`);
  // the panel's Sharpen tab names the blade in hand and the price
  GEAR.setWear(S.getState(), 'sword', { sharp: 0.4 });
  S.getState().coins = 40;
  const sv = d.view().sharpen;
  want(sv.price === 15 && sv.held === fill(P.sharpenHeld, { what: SMITH.pieceName('sword', 'soft-steel'), sharp: '40%' }) && sv.ok, `the Sharpen tab: ${js(sv)}`);
  say(`mend and sharpen: exactly cond / sharp and the coins; the grindstone pays only at 3 s; ${cuts} cuts at 5 moments by 8 ways changed nothing`);
}

// ---------------------------------------------------------------- the test post: struck, numbered, unpaid, unworn
{
  // NEVER A BAR ACROSS IT (the review's rules-1, RULINGS R43: a bar across a standing post is a cross, from the yard
  // and in its shadow). Its pieces, before they are baked: none is a bar (a piece reaching 0.4 or more across while
  // under 0.15 tall — the old crossbar was 0.72 by 0.07); the round shield on its face is there. Built, nothing of it
  // reaches more than 0.4 from the post's axis.
  {
    const box = new THREE.Box3();
    const pieces = [];
    const model = SMITH.postModel?.(places.post.top, 0); // (its face square to the post's own x and z)
    model?.updateMatrixWorld(true);
    model?.traverse((o) => {
      if (!o.isMesh) return;
      box.setFromObject(o);
      pieces.push({ across: Math.max(box.max.x - box.min.x, box.max.z - box.min.z), tall: box.max.y - box.min.y });
    });
    const bars = pieces.filter((p) => p.across >= 0.4 && p.tall < 0.15);
    const round = pieces.filter((p) => p.across > 0.5 && p.tall > 0.5);
    want(pieces.length > 5 && bars.length === 0 && round.length >= 2, `the test post's pieces: ${pieces.length}, bars ${js(bars)}, the shield's discs ${round.length}`);
    const pv = scene.getObjectByName('smith-test-post');
    let wide = 0;
    const v = new THREE.Vector3();
    pv?.updateMatrixWorld(true);
    pv?.traverse((o) => {
      if (!o.isMesh) return;
      const pos = o.geometry.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        v.fromBufferAttribute(pos, i).applyMatrix4(o.matrixWorld);
        wide = Math.max(wide, Math.hypot(v.x - places.post.x, v.z - places.post.z));
      }
    });
    want(pv && wide > 0.28 && wide <= 0.4, `the test post in the city reaches ${wide.toFixed(3)} from its axis (want the shield's, ≤ 0.4)`);
  }
  setSave({ coins: 7 });
  const pm = map(places.post);
  put(pm.mx - 1.0, pm.mz);
  stepFor(0.3, 1 / 10);
  want(player.peaceful === false, 'in the yard he is still held to the peace');
  const look = () => {
    const yaw = Math.atan2(places.post.x - player.pos.x, places.post.z - player.pos.z);
    player.faceYaw(yaw);
    camYaw = yaw - Math.PI;
  };
  look();
  const before = snap();
  const n0 = seen.numbers;
  const s0 = d.state().struck;
  const w0 = worn.landed.length;
  ascent.swing();
  want(d.state().struck === s0 + 1 && near(d.state().lastDamage, player.attackDamage, 1e-9), `the plain swing struck the post ${d.state().struck - s0} times for ${d.state().lastDamage}`);
  want(seen.numbers === n0 + 1, `a blow on the post showed ${seen.numbers - n0} numbers (want 1: the Ascension's)`);
  stepFor(0.15, 1 / 30);
  want(d.state().postTilt > 0.01, 'the post did not rock');
  // an art strikes it too (a swordsman's Whirlwind)
  S.getState().training = { mentor: 'warin', since: 'x', title: 'sword', learned: { whirl: 'x' }, keys: [null, null, null, null, null, null] }; // (state.js `training`: v5's `path` is gone)
  look();
  const s1 = d.state().struck;
  want(ascent.arts.cast(PATHS.artById('whirl')), 'Whirlwind was not cast at the post');
  for (let i = 0; i < 30; i++) {
    player.update(1 / 30, camYaw, world.colliders);
    ascent.update(1 / 30);
    glue.update(1 / 30);
  }
  want(d.state().struck > s1, 'an art did not strike the post');
  delete S.getState().training;
  want(worn.landed.length === w0, `a blow on the post wore the blade ${worn.landed.length - w0} times`);
  const after = snap();
  want(onlyIn(diffPaths(before, after), ['lastPlayedAt', 'training']).length === 0, `striking the post changed the save: ${js(diffPaths(before, after))}`);
  stepFor(4, 1 / 30);
  want(d.state().postTilt < 1e-3, 'the post did not settle');
  // in the forge the peace holds
  put(fm.mx, fm.mz);
  stepFor(0.3, 1 / 10);
  want(player.peaceful === true, 'in the forge he is not held to the peace');
  say(`the post: struck by a swing and an art, ${seen.numbers - n0} numbers shown (the Ascension's), no wear, the save untouched`);
}

// ---------------------------------------------------------------- the test world's row `smith`
{
  const row = seen.added[0];
  const moved = [];
  const game = { martia: { districts: { smith: d }, ctx }, moveTo: (x, z) => moved.push([x, z]), face: () => {} };
  const run = (...args) => {
    let failed = null;
    let out = null;
    try {
      out = row.run(args, game, {
        fail: (m) => {
          failed = m;
          throw new Error('fail');
        },
      });
    } catch (e) {
      if (!failed) throw e;
    }
    return { out, failed };
  };
  let r = run('go');
  want(!r.failed && moved.length === 1 && near(moved[0][0], site.marks.forge.x) && near(moved[0][1], site.marks.forge.z), `smith go: ${js(r)} moved ${js(moved)}`);
  // (the district join, R37) the row as the TEST WORLD hands it: game.martia is main.js's DOOR (src/martia/door.js:
  // `glue`, `districts`, no ctx of its own) — `smith go` from a seat stands him up through the glue's own standUp
  {
    const door = { glue, get districts() { return glue.districts; } };
    const viaDoor = { martia: door, moveTo: (x, z) => moved.push([x, z]), face: () => {} };
    if (player.riding) player.dismount({ atOnce: true });
    const seat = { x: site.marks.forge.x + 1, z: site.marks.forge.z, facing: 0, stand: { x: site.marks.forge.x + 1.6, z: site.marks.forge.z } };
    want(ctx.sitDown(seat) === true && ctx.seated() === seat, 'he could not sit before smith go through the door');
    let said = null;
    try {
      said = row.run(['go'], viaDoor, { fail: (m) => { throw new Error(m); } });
    } catch (e) {
      said = `FAILED ${e.message}`;
    }
    want(/^He stands at the forge/.test(said) && ctx.seated() === null, `smith go through the door, seated: ${said} (seated ${!!ctx.seated()})`);
    if (player.mode === 'desk') player.leaveDesk();
  }
  const cases = [
    ['give', ['give', 'sword', 'tungsten-steel'], {}, ['gear', 'shop.owned', 'chest.wielded', 'chest.hungUp']],
    ['give', ['give', 'armor', 'adamant'], {}, ['gear']],
    ['give', ['give', 'barding', 'bronze'], {}, ['gear']],
    ['dull', ['dull'], { gear: { items: [{ id: 'g1', slot: 'sword', mat: 'bronze', sharp: 1 }], worn: { sword: 'g1' } }, shop: { owned: ['sword'] }, chest: { wielded: 'sword', loaves: 0 } }, ['gear.items.0.sharp']],
    ['dent', ['dent'], { gear: { items: [{ id: 'g1', slot: 'armor', mat: 'bronze', cond: 1 }], worn: { armor: 'g1' } } }, ['gear.items.0.cond']],
    ['won', ['won'], {}, ['gear', 'shop.owned', 'history']],
  ];
  for (const [name, args, patch, allowed] of cases) {
    setSave({ coins: 3, ...patch });
    const before = snap();
    seen.commits.length = 0;
    r = run(...args);
    const after = snap();
    want(!r.failed && js(seen.commits) === js(['gear']), `smith ${args.join(' ')}: ${js(r)}, commits ${js(seen.commits)}`);
    want(js(onlyIn(diffPaths(before, after), [...allowed, 'lastPlayedAt'])) === '[]', `smith ${args.join(' ')} changed ${js(onlyIn(diffPaths(before, after), allowed))}`);
    want(after.coins === 3, `smith ${name} moved the coins`);
    if (name === 'dull') want(after.gear.items[0].sharp === 0, 'smith dull did not dull the blade');
    if (name === 'dent') want(after.gear.items[0].cond === 0.5, 'smith dent did not dent the armor');
    if (name === 'won') want(after.gear.items.length === 3 && after.history.length === before.history.length + 3 && after.chest.wielded === before.chest.wielded, `smith won: ${js(after.gear)}`);
  }
  for (const args of [['give', 'sword', 'chain'], ['give', 'hat', 'bronze'], ['dull'], ['dent'], ['frob'], []]) {
    setSave({ coins: 3 });
    const before = snap();
    seen.commits.length = 0;
    r = run(...args);
    want(!!r.failed && seen.commits.length === 0 && diffPaths(before, snap()).length === 0, `smith ${args.join(' ')} did not fail cleanly: ${js(r)}`);
  }
  say('the row smith: go, give, dull, dent, won (one commit "gear" each, nothing else changed); bad words fail');
}

// ---------------------------------------------------------------- quiet: no call-out; the smith still talks, the stone still turns
{
  const qctx = { ...ctx, quiet: true, hail: (...a) => (seen.hails.push(a), true) };
  const q = SMITH.createSmith(qctx);
  put(fm.mx - 90, fm.mz);
  for (let i = 0; i < 10; i++) q.update(0.1);
  put(fm.mx, fm.mz);
  for (let i = 0; i < 200; i++) q.update(0.1);
  want(q.state().hailAsks === 0 && seen.hails.length === 0, 'under quiet the smith called out');
  want(q.state().shown === 2, `under quiet ${q.state().shown} of the smithy’s people are shown`);
  setSave({ ...KING, coins: 99999 });
  want(d.buy('sword', 'copper').ok, 'a copper sword was not bought');
  S.getState().coins = 50;
  GEAR.setWear(S.getState(), 'sword', { sharp: 0 });
  put(gs.mx, gs.mz);
  q.interact(spot('grindstone')); // (the quiet district answers the same spot objects)
  for (let i = 0; i < 40; i++) q.update(0.1);
  want(S.getState().coins === 35 && S.getState().gear.items[0].sharp === 1, `under quiet the grindstone did not hone: coins ${S.getState().coins}`);
  q.dispose();
  want(city.live.children.filter((o) => o.name === 'smith-live').length === 1, 'the quiet district’s dispose() left its things in ctx.city.live');
}

// ---------------------------------------------------------------- abort from every state; dispose
{
  for (const why of ['fell', 'spent', 'travel', 'lock', 'left', 'stood', 'reload']) {
    d.abort(why);
    want(!d.state().grinding && !d.state().talking, `after abort('${why}') something is still running`);
  }
  const liveBefore = city.live.children.length;
  d.dispose();
  want(city.live.children.length < liveBefore && !city.live.children.some((o) => o.name === 'smith-live'), 'dispose left the smithy’s things in ctx.city.live');
  const pm = map(places.post);
  put(pm.mx - 1.0, pm.mz);
  glue.update(1 / 30);
  const yaw = Math.atan2(places.post.x - player.pos.x, places.post.z - player.pos.z);
  player.faceYaw(yaw);
  camYaw = yaw - Math.PI;
  const s0 = d.state().struck;
  const n0 = seen.numbers;
  ascent.swing();
  want(d.state().struck === s0 && seen.numbers === n0 && !d.state().target, 'the post was struck after dispose()');
}

// ---------------------------------------------------------------- the sacred rule (the four files)
{
  for (const f of ['src/martia/smith.js', 'src/martia/data/smith.js', 'src/ui/smith.js', 'src/scene/martia/sites/smithy.js']) {
    const code = readFileSync(path.join(ROOT, f), 'utf8')
      .split('\n')
      .filter((l) => !/^\s*\/\//.test(l))
      .map((l) => l.replace(/\/\/.*$/, ''))
      .join('\n');
    want(!/\.xp\b|\bxp\s*[+\-]?=|streak|stamina|addXp|grantXp|setTimeout|setInterval|Date\.now|Math\.random/i.test(code), `${f} names XP, streak, stamina, a timer, Date.now or Math.random in its code`);
  }
}

const ms = performance.now() - T0;
if (faults.length) {
  for (const f of faults) console.log('FAULT:', f);
  console.log(`${faults.length} faults in ${checks} checks (${(ms / 1000).toFixed(1)} s)`);
  process.exit(1);
}
console.log(`all good: ${checks} checks in ${(ms / 1000).toFixed(1)} s`);
process.exit(0);
