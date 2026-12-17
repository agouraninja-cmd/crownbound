// The Map's plan of Martia (src/ui/map.js, its fifth view "the city"), proved in plain node: no browser, no DOM
// beyond the ten-line stub and a small stand-in for the map's panel body that keeps the listeners map.js sets, so a
// place can be "hovered" and its note read off the caption, as a player reads it.
//   node scripts/bench/map-martia.node.mjs        → a line a check, and "map-martia: all good (N checks)"; exit 1 on a fault
// What it holds the city view to (the finish brief, Builder MAP):
//   · it draws, and the first open picks it within the walls and on the short way out of the North Gate (the East
//     Road out at the Foregate, the village's plans at home, the city's plan not kept once he has left; a plan he
//     picks himself is kept);
//   · every named place of plan.SITES is drawn exactly once (one m-site group) and named exactly once, under the
//     name the plan (and the dining data) gives it; every district's place is among them;
//   · no name lies on another by more than a few units at panel size (IM Fell English's own widths, measured in
//     Chromium, 2026-12-15), no two run on along one line as if one name, and every name lies within the picture;
//   · on the East Road's view, "to Highstrand ↑" stands at the frame's top edge beside the North Gate's line, clear
//     of the city's name (RULINGS R43, review 5-3 / owner-11), and every name of that view, the village's too, lies
//     within its frame;
//   · the place note sits under the realm's sheet, and every plan beside it is held to the height left (owner-10:
//     the note, and the roads' Walk and Ride, in sight at 1280×720 — measured in the browser by smoke-martia map);
//   · "you" stands where he is and points his way;
//   · every note is read from the districts' data (names, hours, fees), is one or two short sentences, ≤ 118
//     letters, and passes the words rule (scripts/bench/martia-words.mjs); so do the names, the title and the realm
//     map's note on the city;
//   · the city's plan (src/ui/mapCity.js, which reads the districts' data) is reached only by import(), from
//     map.js, the first time the city's view is shown (never statically: R38, the first load); until it has come
//     the side shows the plan's empty frame, and the panel is drawn again once it is here.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const W = fileURLToPath(new URL('../../src', import.meta.url));
const store = new Map();
globalThis.localStorage = { getItem: (k) => store.get(k) ?? null, setItem: (k, v) => store.set(k, String(v)), removeItem: (k) => store.delete(k) };
const anything = () => new Proxy(function () {}, { get: (t, k) => (k === Symbol.toPrimitive ? () => '' : anything()), apply: () => anything(), set: () => true });
globalThis.document = anything();
globalThis.window = globalThis;
globalThis.location = { search: '', href: 'http://localhost/', pathname: '/' };
globalThis.addEventListener = () => {};

const { CONFIG } = await import(`${W}/state/config.js`);
const { toWorld, toMap, cityGap, northGap } = await import(`${W}/scene/realm.js`);
const { SITES, CITY } = await import(`${W}/scene/martia/plan.js`);
const { hourWords } = await import(`${W}/state/dates.js`);
const { checkLine, lettersOf } = await import(new URL('./martia-words.mjs', import.meta.url).href);
const stalls = (await import(`${W}/martia/data/stalls.js`)).DATA;
const smith = (await import(`${W}/martia/data/smith.js`)).DATA;
const dining = await import(`${W}/martia/data/dining.js`);
const contest = (await import(`${W}/martia/data/contest.js`)).DATA;
const race = (await import(`${W}/martia/data/race.js`)).NUMBERS;

let failed = 0;
let checks = 0;
const ok = (what, pass, why = '') => {
  checks++;
  if (!pass) failed++;
  console.log(`${pass ? 'ok  ' : 'FAIL'} ${what}${pass || !why ? '' : ` — ${why}`}`);
};

// a fresh map.js (its own first-open state) each time: the same file, under another query
let instance = 0;
const freshMap = () => import(`${W}/ui/map.js?bench=${++instance}`);

// the map panel's body, standing in for the DOM: what map.js writes into it, and the elements it asks for, each
// keeping the listeners map.js gives it (a hover is its 'mouseenter', a tap its 'click')
function panelBody() {
  const body = { innerHTML: '', caption: { textContent: '', isConnected: true }, found: {} };
  body.querySelector = (sel) => (sel === '#map-caption' ? body.caption : null);
  body.querySelectorAll = (sel) => {
    const attr = sel.match(/^\[data-([a-z]+)\]$/)?.[1];
    if (!attr) return [];
    const els = [...body.innerHTML.matchAll(new RegExp(`data-${attr}="([^"]*)"`, 'g'))].map(([, v]) => {
      const el = { dataset: { [attr]: v }, on: {} };
      el.closest = () => el;
      el.addEventListener = (type, fn) => (el.on[type] ??= []).push(fn);
      el.fire = (type) => (el.on[type] ?? []).forEach((fn) => fn());
      return el;
    });
    body.found[attr] = els;
    return els;
  };
  // the note a place shows when hovered (the first element of that place)
  body.hover = (id) => {
    const el = (body.found.place ?? []).find((e) => e.dataset.place === id);
    if (!el) return null;
    el.fire('mouseenter');
    return body.caption.textContent;
  };
  body.pick = (view) => (body.found.view ?? []).find((e) => e.dataset.view === view)?.fire('click');
  body.view = () => body.innerHTML.match(/data-view="(\w+)" class="on"/)?.[1];
  body.svg = () => body.innerHTML.match(/<svg viewBox="[^"]*" class="m-plan m-city"[\s\S]*?<\/svg>/)?.[0] ?? null;
  return body;
}
const tick = () => new Promise((r) => setTimeout(r, 0));

// where he stands, on the city's map: in the world, facing the map's north
const SM = SITES.smithy;
const smithyMid = { x: (SM.x0 + SM.x1) / 2, z: (SM.z0 + SM.z1) / 2 };
const standAt = (mx, mz, at, heading = 'north') => {
  const w = toWorld(mx, mz);
  const [dx, dz] = heading === 'north' ? [0, -10] : [10, 0];
  const a = toWorld(mx + dx, mz + dz);
  return { x: w.x, z: w.z, facing: Math.atan2(a.x - w.x, a.z - w.z), trees: [], rocks: [], market: false, looks: [], travel: { at, destinations: [], note: '' } };
};

// ---------- the first open ----------
{
  const M = await freshMap();
  const b = panelBody();
  const inside = standAt(smithyMid.x, smithyMid.z, 'martia');
  ok('the smithy stands within the walls (cityGap < 0)', cityGap(inside.x, inside.z) < 0);
  M.renderMap(b, inside);
  ok('first open within the walls: the city view is chosen', b.view() === 'city', `got ${b.view()}`);
  ok('…until its plan has come, its empty frame (the same size), titled with the city’s name', !b.svg() && /<svg viewBox="0 0 400 421\.8" class="m-plan"/.test(b.innerHTML) && b.innerHTML.includes(`<h2>${CONFIG.realm.city}</h2>`));
  await M.loadCityPlan();
  await tick();
  ok('…and once it is here, the panel drawn again with the plan', !!b.svg() && b.view() === 'city');
  ok('…its button reads the city’s name', b.innerHTML.includes(`data-view="city" class="on">${CONFIG.realm.city}</button>`));
  const home = { ...standAt(0, 0, 'village'), x: 1, z: 3 };
  M.renderMap(b, home);
  ok('back home on the green: the green’s plan (the city’s is not kept)', b.view() === 'green', `got ${b.view()}`);
  M.renderMap(b, inside);
  ok('in the city again: the city view', b.view() === 'city', `got ${b.view()}`);
  b.pick('bounds');
  ok('a plan he picks himself is drawn', b.view() === 'bounds', `got ${b.view()}`);
  M.renderMap(b, inside);
  ok('…and kept, even within the walls', b.view() === 'bounds', `got ${b.view()}`);
}
{
  const M = await freshMap();
  const b = panelBody();
  const yard = standAt(-2, -5, 'martia');
  ok('the Foregate’s yard is outside the walls', cityGap(yard.x, yard.z) > 0);
  M.renderMap(b, yard);
  ok('first open at the Foregate: the East Road', b.view() === 'road', `got ${b.view()}`);
  ok('…which draws the city’s walls in its stone', /fill="#cfd1d2"[^>]*data-place="martia"/.test(b.innerHTML));
}
{
  // just out of the North Gate, on its short way to the road north (the checker, 2026-12-15): the East Road's plan
  // would hold him pinned at its top edge, far from where he is; the city's plan has him by the gate
  const M = await freshMap();
  const b = panelBody();
  const out = standAt(0, CITY.z0 - 6, 'martia');
  ok('the North Gate’s way is outside the walls and on the north way', cityGap(out.x, out.z) > 0 && northGap(out.x, out.z) < 0);
  M.renderMap(b, out);
  ok('first open on the North Gate’s way: the city view', b.view() === 'city', `got ${b.view()}`);
  await M.loadCityPlan();
  await tick();
  const you = b.svg()?.match(/class="(m-you[^"]*)" data-place="you"/)?.[1];
  ok('…with "you" on the plan, not held at its edge', you === 'm-you', you);
}
{
  const M = await freshMap();
  const b = panelBody();
  M.renderMap(b, { ...standAt(0, 0, 'village'), x: 1, z: 3 });
  ok('first open on the green (the village plans unchanged): the green', b.view() === 'green', `got ${b.view()}`);
}

// ---------- the drawing, its names and its notes ----------
const M = await freshMap();
const b = panelBody();
const me = standAt(smithyMid.x, smithyMid.z, 'martia');
M.renderMap(b, me);
const frame = b.innerHTML;
M.renderMap(b, me); // a second drawing before the plan has come: only the latest is drawn again
await M.loadCityPlan();
await tick();
const svg = b.svg();
ok('a drawing made before the plan came is drawn again with it (the latest one)', !frame.includes('m-city') && !!svg);
const viewBox = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/).slice(1).map(Number);
const [VW, VH] = viewBox;
ok(`the city's plan is ${VW} wide, ${VH} tall`, VW === 400 && VH >= 400 && VH <= 440);
ok('its markup closes every group and name', (svg.match(/<g[ >]/g) ?? []).length === (svg.match(/<\/g>/g) ?? []).length && (svg.match(/<text /g) ?? []).length === (svg.match(/<\/text>/g) ?? []).length);

// a place tapped (its 'click') reads its note, as a hover does; leaving it, the caption is the map's own again
(b.found.place ?? []).find((e) => e.dataset.place === 'city-smithy')?.fire('click');
ok('a tap on the smithy reads its note', b.caption.textContent.startsWith(`${SITES.smithy.name} — `), b.caption.textContent);

const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
for (const [id, s] of Object.entries(SITES)) {
  const groups = svg.match(new RegExp(`class="m-site" data-place="city-${id}"`, 'g'))?.length ?? 0;
  const names = [...svg.matchAll(new RegExp(`<text [^>]*data-place="city-${id}"[^>]*>([^<]*)</text>`, 'g'))].filter((m) => m[1] === s.name).length;
  ok(`${s.name} (${id}): drawn once, named once`, groups === 1 && names === 1, `groups ${groups}, names ${names}`);
}
const named = [...svg.matchAll(/<text [^>]*>([^<]*)<\/text>/g)].map((m) => m[1]);
for (const n of Object.values(SITES).map((s) => s.name)) ok(`"${n}" written exactly once on the plan`, named.filter((x) => x === n).length === 1);

// every district's place, by the district's own data
const districts = {
  stalls: ['strip', 'gateSquare', 'clockSquare'],
  smith: ['smithy'],
  dining: dining.ORDER,
  club: ['bar'],
  contest: ['artificersSquare', 'gearStreet'],
  race: ['racecourse'],
};
for (const [d, ids] of Object.entries(districts)) for (const id of ids) ok(`${d}: ${id} is a place of the plan and of the city's map`, !!SITES[id] && svg.includes(`data-place="city-${id}"`));
for (const id of dining.ORDER) ok(`${id}: the dining data's name is the plan's ("${dining.HOUSES[id].name}")`, dining.HOUSES[id].name === SITES[id].name && dining.HOUSES[id].manner === SITES[id].manner);

// the names do not lie on one another: their boxes, by IM Fell English's widths (em), measured in Chromium
const ADVANCE = { a: 0.43, b: 0.53, c: 0.43, d: 0.53, e: 0.46, f: 0.36, g: 0.54, h: 0.53, i: 0.27, j: 0.24, k: 0.54, l: 0.27, m: 0.77, n: 0.53, o: 0.54, p: 0.54, q: 0.5, r: 0.37, s: 0.35, t: 0.34, u: 0.52, v: 0.44, w: 0.66, x: 0.49, y: 0.49, z: 0.46, A: 0.68, B: 0.66, C: 0.71, D: 0.8, E: 0.69, F: 0.63, G: 0.79, H: 0.86, I: 0.43, J: 0.41, K: 0.72, L: 0.71, M: 0.94, N: 0.87, O: 0.83, P: 0.58, Q: 0.82, R: 0.76, S: 0.51, T: 0.73, U: 0.85, V: 0.65, W: 0.95, X: 0.81, Y: 0.68, Z: 0.7, ' ': 0.22, '’': 0.28, '↑': 0.5 };
const nameBoxes = (picture) => [...picture.matchAll(/<text ([^>]*)>([^<]*)<\/text>/g)].map(([, attrs, text]) => {
  const a = (k) => attrs.match(new RegExp(`${k}="([^"]*)"`))?.[1];
  const size = /m-compass-n/.test(a('class')) ? 16 : /m-small/.test(a('class')) ? 12 : /m-home/.test(a('class')) ? 19 : 15;
  // (the village's name, .m-home, is set in small capitals a unit apart: about an eighth wider than its letters)
  const w = [...text].reduce((t, ch) => t + (ADVANCE[ch] ?? 0.6), 0) * size * (/m-home/.test(a('class')) ? 1.125 : 1) + (/m-home/.test(a('class')) ? text.length : 0);
  const anchor = attrs.match(/text-anchor:(\w+)/)?.[1] ?? 'middle';
  let x = Number(a('x') ?? 0);
  let y = Number(a('y') ?? 0);
  const g = attrs.match(/rotate\(-90 ([\d.-]+) ([\d.-]+)\)/);
  const along = anchor === 'start' ? [0, w] : anchor === 'end' ? [-w, 0] : [-w / 2, w / 2];
  const across = [-0.72 * size, 0.22 * size]; // ascent above the line, descent below
  if (!g) return { text, x0: x + along[0], x1: x + along[1], y0: y + across[0], y1: y + across[1] };
  // turned to read up the page about (cx, cy): the line runs up from it, the letters' height lies along x
  const [cx, cy] = [Number(g[1]), Number(g[2])];
  return { text, x0: cx + (y - cy) + across[0], x1: cx + (y - cy) + across[1], y0: cy - (x - cx) - along[1], y1: cy - (x - cx) - along[0] };
}).filter((t) => t.text !== 'N');
const boxes = nameBoxes(svg);
const FEW = 3; // units of the 400-wide picture: at a 330-pixel panel, about 2.5 pixels
let worst = 0;
for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) {
  const [p, q] = [boxes[i], boxes[j]];
  const over = Math.min(Math.min(p.x1, q.x1) - Math.max(p.x0, q.x0), Math.min(p.y1, q.y1) - Math.max(p.y0, q.y0));
  worst = Math.max(worst, over);
  if (over > FEW) ok(`"${p.text}" and "${q.text}" lie apart`, false, `they overlap by ${over.toFixed(1)}`);
}
ok(`no name lies on another by more than ${FEW} units (${boxes.length} names; the closest pair ${worst.toFixed(1)})`, worst <= FEW);
// nor do two names run on along one line as if they were one ("The Artificers’ Square Clock Square"): two upright
// names whose lines lie within 4 units of each other keep a gap of at least 12 units (the checker, 2026-12-15)
const flat = boxes.filter((t) => t.y1 - t.y0 < 14);
let runOn = null;
for (let i = 0; i < flat.length; i++) for (let j = i + 1; j < flat.length; j++) {
  const [p, q] = [flat[i], flat[j]];
  const gap = Math.max(p.x0, q.x0) - Math.min(p.x1, q.x1);
  if (Math.abs(p.y1 - q.y1) < 4 && gap < 12) runOn ??= `"${p.text}" and "${q.text}" (a gap of ${gap.toFixed(1)})`;
}
ok('no two names run on along one line', !runOn, runOn);
for (const t of boxes) if (t.x0 < 0 || t.x1 > VW || t.y0 < 0 || t.y1 > VH) ok(`"${t.text}" lies within the picture`, false, `${t.x0.toFixed(0)}…${t.x1.toFixed(0)}, ${t.y0.toFixed(0)}…${t.y1.toFixed(0)}`);
ok('every name lies within the picture', boxes.every((t) => t.x0 >= 0 && t.x1 <= VW && t.y0 >= 0 && t.y1 <= VH));

// the East Road's view, opened at the Foregate (RULINGS R43, review 5-3 / owner-11): "to Highstrand ↑" stands at the
// frame's top edge just beside the line of the North Gate (which lies beyond the frame, at the middle of the walls'
// north side: plan.SITES.northGate), where the way north leaves the picture, and clear of the city's name
{
  const M3 = await freshMap();
  const b3 = panelBody();
  M3.renderMap(b3, standAt(-2, -5, 'martia'));
  const road = b3.innerHTML.match(/<svg viewBox="0 0 400 400" class="m-plan"[\s\S]*?<\/svg>/)?.[0] ?? '';
  const roadBoxes = nameBoxes(road);
  const hs = roadBoxes.find((t) => t.text === 'to Highstrand ↑');
  const city = roadBoxes.find((t) => t.text === CONFIG.realm.city);
  const corners = road.match(/<path d="M([\d.-]+),([\d.-]+)L([\d.-]+),([\d.-]+)L[^"]*Z" fill="#cfd1d2"/)?.slice(1).map(Number);
  const gate = corners && SITES.northGate.x === (CITY.x0 + CITY.x1) / 2 && SITES.northGate.z === CITY.z0 ? { x: (corners[0] + corners[2]) / 2, y: (corners[1] + corners[3]) / 2 } : null;
  ok('the East Road view names the way north and the city', b3.view() === 'road' && !!hs && !!city && !!gate);
  if (hs && city && gate) {
    const apart = Math.max(hs.x0 - city.x1, city.x0 - hs.x1, hs.y0 - city.y1, city.y0 - hs.y1);
    ok(`…"to Highstrand ↑" lies clear of "${CONFIG.realm.city}" (apart by ${apart.toFixed(1)} units)`, apart >= 4, `they overlap by ${(-apart).toFixed(1)}`);
    ok('…at the frame’s top edge, the North Gate beyond it', hs.y0 >= 0 && hs.y1 <= 20 && gate.y < 0, `the name ${hs.y0.toFixed(1)}…${hs.y1.toFixed(1)}, the gate at y ${gate.y.toFixed(1)}`);
    ok('…its arrow just beside the North Gate’s line (within 12 units)', gate.x - hs.x1 >= 0 && gate.x - hs.x1 <= 12, `the name ends at x ${hs.x1.toFixed(1)}, the gate’s line at x ${gate.x.toFixed(1)}`);
    let worstRoad = 0;
    for (let i = 0; i < roadBoxes.length; i++) for (let j = i + 1; j < roadBoxes.length; j++) {
      const [p, q] = [roadBoxes[i], roadBoxes[j]];
      worstRoad = Math.max(worstRoad, Math.min(Math.min(p.x1, q.x1) - Math.max(p.x0, q.x0), Math.min(p.y1, q.y1) - Math.max(p.y0, q.y0)));
    }
    ok(`…and no name of the view lies on another by more than ${FEW} units (the closest pair ${worstRoad.toFixed(1)})`, worstRoad <= FEW);
  }
  // …and every name of it lies within its frame, the village's too (it was set under the clearing, past the frame's
  // foot: the checker of RULINGS R43)
  const village = roadBoxes.find((t) => t.text === CONFIG.realm.village);
  const outside = roadBoxes.filter((t) => t.x0 < 0 || t.x1 > 400 || t.y0 < 0 || t.y1 > 400);
  ok(`…every name of the view, ${CONFIG.realm.village}’s too, lies within its frame`, !!village && outside.length === 0, outside.map((t) => `"${t.text}" ${t.x0.toFixed(0)}…${t.x1.toFixed(0)}, ${t.y0.toFixed(0)}…${t.y1.toFixed(0)}`).join('; ') || 'no village name');
}

// the panel's layout, for a 1280×720 screen (RULINGS R43, review owner-10; the browser's measure is
// scripts/smoke-martia/map.mjs): the note sits under the realm's sheet in its own column, not under both columns
// below the fold, and every plan beside it — the village's, the road's, the city's — is held to the height left
{
  const M4 = await freshMap();
  const b4 = panelBody();
  const layout = (html) => ({
    noteUnderRealm: /<div class="map-realm"><svg[\s\S]*?<\/svg>\s*<div class="map-caption" id="map-caption">[^<]*<\/div><\/div>\s*<div class="map-side">/.test(html),
    capped: /<svg viewBox="[^"]*" class="m-plan[^"]*"[^>]*style="max-height:calc\(86vh - \d+px\)">/.test(html),
  });
  M4.renderMap(b4, { ...standAt(0, 0, 'village'), x: 1, z: 3 });
  const green = layout(b4.innerHTML);
  M4.renderMap(b4, standAt(-2, -5, 'martia'));
  const road = layout(b4.innerHTML);
  M4.renderMap(b4, me);
  await M4.loadCityPlan();
  await tick();
  const city = layout(b4.innerHTML);
  ok('the place note sits under the realm’s sheet, in its column (the green, the road, the city)', green.noteUnderRealm && road.noteUnderRealm && city.noteUnderRealm, JSON.stringify({ green, road, city }));
  ok('…and the plan beside it is held to the height left beside the realm', green.capped && road.capped && city.capped && /m-city/.test(b4.innerHTML), JSON.stringify({ green, road, city }));
}

// you: in the smithy's own roof on the plan, pointing up the page (the map's north) — then east
const you = svg.match(/class="m-you[^"]*" data-place="you" data-px="([\d.-]+)" data-py="([\d.-]+)" transform="translate\([^)]*\) rotate\(([\d.-]+)\)"/);
const roof = svg.match(/data-place="city-smithy"><path d="M([\d.-]+),([\d.-]+)h([\d.-]+)v([\d.-]+)/);
ok('"you" is on the city’s plan', !!you);
if (you && roof) {
  const [px, py, deg] = you.slice(1).map(Number);
  const [rx, ry, rw, rh] = roof.slice(1).map(Number);
  ok('…within the smithy’s roof, where he stands', px >= rx && px <= rx + rw && py >= ry && py <= ry + rh, `you ${px},${py}; roof ${rx},${ry} ${rw}×${rh}`);
  ok('…pointing north (up the page) when he faces north', Math.abs(deg + 90) < 1, `rotate ${deg}`);
}
{
  const M2 = await freshMap();
  const b2 = panelBody();
  M2.renderMap(b2, standAt(smithyMid.x, smithyMid.z, 'martia', 'east'));
  await M2.loadCityPlan();
  await tick();
  const deg = Number(b2.svg()?.match(/data-place="you"[^>]*rotate\(([\d.-]+)\)/)?.[1]);
  ok('…and east (right) when he faces east', Math.abs(deg) < 1, `rotate ${deg}`);
}

// the notes: read from the data, short, plain
const notes = Object.fromEntries(Object.keys(SITES).map((id) => [`city-${id}`, b.hover(`city-${id}`)]));
notes.foregate = b.hover('foregate');
notes.martia = b.hover('martia');
const has = (id, ...bits) => ok(`${id}'s note reads ${bits.map((x) => `"${x}"`).join(', ')} from the data`, bits.every((x) => notes[id]?.includes(x)), notes[id]);
const H = hourWords;
has('city-strip', H(stalls.hours.open), H(stalls.hours.close), `${(stalls.baker ? 1 : 0) + stalls.hours.nightFood + stalls.hours.nightGoods} stay open all night`);
has('city-smithy', smith.names.smith, smith.names.apprentice, H(smith.hours.abedTo), H(smith.hours.abedFrom));
has('city-artificersSquare', `every ${contest.schedule.every} minutes`, H(contest.schedule.first / 60), H(contest.schedule.last / 60));
has('city-racecourse', `${race.fee} coins`);
for (const id of dining.ORDER) {
  const h = dining.HOUSES[id];
  has(`city-${id}`, h.name, ...(h.manner === 'lively' ? ['lively', H(dining.NUMBERS.hours.open), H(dining.NUMBERS.hours.close)] : ['quick', 'any hour']));
}
has('city-gateSquare', 'map board', 'deed board', 'Deeds page');
has('city-strip', 'busiest street in the realm');
has('city-clockSquare', 'clock tower', 'fountain');
has('city-northGate', 'Highstrand');
has('city-bar', 'knights of rank', 'club');
has('martia', CONFIG.realm.city, 'knights', 'artificers', SITES.strip.name.replace(/^The /, 'the '), SITES.smithy.name.replace(/^The /, 'the '), SITES.racecourse.name.replace(/^The /, 'the '));
const sentences = (t) => (t.match(/[.!?](\s|$)/g) ?? []).length;
for (const [id, t] of Object.entries(notes)) {
  const faults = t ? checkLine(t) : ['no note'];
  ok(`${id}: ${lettersOf(t)} letters, ${sentences(t)} sentence(s), plain`, faults.length === 0 && sentences(t) <= 2 && sentences(t) >= 1, faults.join('; ') || `${sentences(t)} sentences`);
}
for (const n of [...new Set(named)]) ok(`the name "${n}" passes the words rule`, checkLine(n).length === 0, checkLine(n).join('; '));
ok(`the view's title "${CONFIG.realm.city}" passes the words rule`, checkLine(CONFIG.realm.city).length === 0);

// ---------- the first load: the city's plan, and the data it reads, only by import() ----------
const src = readFileSync(`${W}/ui/map.js`, 'utf8');
const citySrc = readFileSync(`${W}/ui/mapCity.js`, 'utf8');
const statics = (text) => [...text.matchAll(/^import [^;]*? from '([^']+)'/gm)].map((m) => m[1]);
ok('map.js imports nothing of the lazy city statically (no src/martia/, no mapCity.js)', statics(src).every((p) => !/^\.\.\/martia\/|mapCity/.test(p)), statics(src).join(', '));
ok('map.js reaches the city’s plan by import() alone', /import\('\.\/mapCity\.js'\)/.test(src));
ok('the city’s plan reads every district’s data it names', ['stalls', 'smith', 'dining', 'contest', 'race'].every((d) => statics(citySrc).includes(`../martia/data/${d}.js`)));
const { readdirSync } = await import('node:fs');
const walk = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(`${dir}/${e.name}`) : /\.js$/.test(e.name) ? [`${dir}/${e.name}`] : []));
const holders = walk(W).filter((f) => !f.endsWith('/ui/map.js') && /mapCity\.js/.test(readFileSync(f, 'utf8')));
ok('no other file of the game names the city’s plan', holders.length === 0, holders.join(', '));
ok('neither names the lazy chunk’s words', !/martia-map|martia-live|fixture-room|fixture-ring/.test(src + citySrc));
ok('the city frame holds the walls whole', CITY.x0 >= -165 && CITY.x1 <= 165);
ok('toMap and toWorld agree (the plan is drawn in the map’s own numbers)', (() => { const w = toWorld(12, -100); const m = toMap(w.x, w.z); return Math.abs(m.x - 12) < 1e-6 && Math.abs(m.z + 100) < 1e-6; })());

console.log(failed ? `map-martia: ${failed} FAULT(S) of ${checks} checks` : `map-martia: all good (${checks} checks)`);
process.exit(failed ? 1 : 0);
