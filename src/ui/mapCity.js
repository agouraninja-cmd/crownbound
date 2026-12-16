// The Map's plan of the CITY of Martia within its walls — the fifth view of the Map's side sheet (src/ui/map.js),
// and the notes of its named places (2026-12-15, the MAP builder of the Martia build). A module of its own so that
// none of it is in the first load (RULINGS R38): map.js imports it (loadCityPlan) the first time the city's view is
// shown, and draws the panel again once it is here.
//   drawCity(info) → the plan's <svg> (info: map.js's renderMap info: x, z, facing — where he is, and his way)
//   cityNotes()    → { 'city-<site>': note } for every named place of plan.SITES
// Drawn ONLY from the city's own plan (src/scene/martia/plan.js) and the land's (martiaLand.js), so it can never
// disagree with the ground; every note's names and hours are READ from the districts' data (src/martia/data/*.js).
// Pure: strings only, no DOM. Proofs: scripts/bench/map-martia.node.mjs and the smoke scenario map-city.
import { CONFIG } from '../state/config.js';
import { hourWords } from '../state/dates.js';
import { makeRng } from '../scene/meshUtils.js';
import { ROAD, MARTIA, toMap } from '../scene/realm.js';
import { CITY, GATES, WALL, NORTH_ROAD, SITES, BLOCKS, TERRACES, STALLS, stallRect } from '../scene/martia/plan.js';
import { STABLE, PADDOCK } from '../scene/martiaLand.js';
import { DATA as STALLS_DATA } from '../martia/data/stalls.js';
import { DATA as SMITH_DATA } from '../martia/data/smith.js';
import * as DINING from '../martia/data/dining.js';
import { DATA as CONTEST_DATA } from '../martia/data/contest.js';
import { NUMBERS as RACE } from '../martia/data/race.js';
import { PLAN, INK, WOOD, f1, the, smooth, tree, youMark, CITY_FRAME, STONE, FOREGATE_ROOFS } from './map.js';

// Martia within its walls, north up, in its MAP numbers (x east, z south: realm.js toMap), drawn every time from
// the city's own plan: the curtain wall, its towers and two gates, the streets and squares as paved ways, the houses'
// roofs as one fill, and each named place of plan.SITES picked out under its own name; south of the South Gate the
// top of the Foregate's yard and the east road coming in, north of the North Gate the road to Highstrand.
const CF = CITY_FRAME;
const CK = PLAN / CF.w;
const CITY_H = CF.h * CK; // the picture is a little taller than wide, to take the Foregate's yard in under the South Gate
const CP = (mx, mz) => [(mx - CF.x0) * CK, (mz - CF.z0) * CK];
const cpt = (mx, mz) => CP(mx, mz).map(f1).join(',');
// a rect of the map ({ x0, x1, z0, z1 }) and a round, as paths
const crect = (r) => `M${cpt(r.x0, r.z0)}h${f1((r.x1 - r.x0) * CK)}v${f1((r.z1 - r.z0) * CK)}h${f1((r.x0 - r.x1) * CK)}Z`;
const cround = (mx, mz, r) => `M${cpt(mx - r, mz)}a${f1(r * CK)},${f1(r * CK)} 0 1,0 ${f1(2 * r * CK)},0a${f1(r * CK)},${f1(r * CK)} 0 1,0 ${f1(-2 * r * CK)},0Z`;
const PAVING = '#dbd8cf';
const SLATE = '#afa691'; // the houses' roofs, a weathered tile (the named places' are the village's gold)
const AWNING = '#b7302b';
// where each place's name is set: [site, at, nudge x, nudge y, size], nudged in the picture's units — `at`: on it (c), turned to
// read up it (v: a street that runs north), past its east side (e), before its west side (w), over it (n), under
// it (s); size 1 for the Strip's larger hand (the rest the village plan's small one)
const CITY_LABELS = [
  ['northGate', 'e', 4, -9], ['northAvenue', 'v'], ['garden', 'c', 0, 4], ['bar', 'n', 0, -4],
  // (the Artificers' Square's name set lower than Clock Square's, so the two never read as one line of words)
  ['clockSquare', 'n', 0, 15], ['artificersSquare', 'n', 0, 26], ['gearStreet', 's', 0, 12],
  ['r3', 'w', -2, 4], ['r2', 'e', 2, 2], ['r4', 'e', 2, 8], ['smithy', 'e', 2, 6], ['strip', 'v', 0, 0, 1],
  ['r1', 'w', -2, 4], ['racecourse', 'c', 0, -42], ['gateSquare', 'c', 0, 4], ['southGate', 'w', -3, 16],
];

export function drawCity(info) {
  const out = [];
  const site = (id, body) => `<g class="m-site" data-place="city-${id}">${body}</g>`;
  out.push(`<defs><clipPath id="m-city-clip"><rect width="${PLAN}" height="${f1(CITY_H)}"/></clipPath></defs><g clip-path="url(#m-city-clip)">`);
  out.push(`<rect width="${PLAN}" height="${f1(CITY_H)}" fill="${WOOD}" opacity="0.12"/>`); // the open country round the walls
  // the east road up through the Foregate to the South Gate's sill, and beyond the North Gate the road north
  const road = ROAD.points.map(([x, z]) => toMap(x, z)).filter((m) => m.z > CITY.z1 - 4 && m.z < CF.z0 + CF.h + 20).map((m) => CP(m.x, m.z));
  const north = [CP(GATES.north.x, GATES.north.z), CP(NORTH_ROAD.x, NORTH_ROAD.z), CP(NORTH_ROAD.x, CF.z0 - 4)];
  for (const [pts, id] of [[road, 'road'], [north, 'city-northGate']]) {
    if (pts.length < 2) continue;
    const d = smooth(pts);
    out.push(`<path d="${d}" fill="none" stroke="#8a6a3e" stroke-width="${f1(3 * CK)}" stroke-linecap="round" opacity="0.5" data-place="${id}"/><path d="${d}" fill="none" stroke="#6b4a2a" stroke-width="0.8" stroke-dasharray="5 4" opacity="0.7"/>`);
  }
  // the Foregate: the horse dealer's paddock and stable about the yard, and the first roofs of its street
  const P0 = PADDOCK;
  const stable = { x0: STABLE.x - STABLE.depth / 2, x1: STABLE.x + STABLE.depth / 2, z0: STABLE.z - STABLE.length / 2, z1: STABLE.z + STABLE.length / 2 };
  out.push(`<g class="m-site" data-place="foregate"><path d="${crect(P0)}" fill="${WOOD}" fill-opacity="0.3" stroke="#6b4a2a" stroke-width="0.8" stroke-dasharray="3 2"/><path d="${crect(stable)}" class="m-roof"/>${FOREGATE_ROOFS.slice(1).map(([mx, mz]) => `<path d="${crect({ x0: mx - 2.5, x1: mx + 2.5, z0: mz - 1.8, z1: mz + 1.8 })}" class="m-roof"/>`).join('')}</g>`);

  // the ground within the walls, paved; the houses' yards, and their roofs as one fill each
  out.push(`<path d="${crect(CITY)}" fill="${PAVING}"/>`);
  out.push(`<path d="${BLOCKS.filter((b) => b.kind === 'houses').map(crect).join('')}" fill="#c7c0ad"/>`);
  out.push(`<path d="${TERRACES.map(crect).join('')}" fill="${SLATE}" stroke="${INK}" stroke-width="0.5"/>`);
  // the stalls: the Strip's awnings, the artificers' round their square
  for (const [kinds, fill] of [[['food', 'goods'], AWNING], [['artificer'], '#c9a14a']]) {
    out.push(`<path d="${STALLS.filter((s) => kinds.includes(s.kind)).map((s) => crect(stallRect(s))).join('')}" fill="${fill}" opacity="0.85"/>`);
  }

  // the named places: what stands there, or the street or square itself, to hover or tap
  for (const [id, s] of Object.entries(SITES)) {
    let body;
    if (id === 'garden') {
      // a few trees in it, on a grid of its own (their own stream of chance)
      const rng = makeRng(0x6a7d);
      let trees = '';
      for (let mz = s.z0 + 7; mz < s.z1 - 3; mz += 8) for (let mx = s.x0 + 5; mx < s.x1 - 3; mx += 8) {
        const [px, py] = CP(mx + (rng() - 0.5) * 4, mz + (rng() - 0.5) * 4);
        trees += tree(px, py, 2.2 + rng() * 0.8, rng() < 0.4);
      }
      body = `<path d="${crect(s)}" fill="${WOOD}" fill-opacity="0.35" stroke="${INK}" stroke-width="0.6"/>${trees}`;
    } else if (id === 'racecourse') {
      // the infield's turf, the oval's track (two straights and two half rounds on its centre-line) and the stand
      const o = s.oval;
      const h = o.straight / 2;
      const r = f1(o.bendR * CK);
      const track = `M${cpt(o.x + o.bendR, o.z - h)}L${cpt(o.x + o.bendR, o.z + h)}A${r},${r} 0 0,1 ${cpt(o.x - o.bendR, o.z + h)}L${cpt(o.x - o.bendR, o.z - h)}A${r},${r} 0 0,1 ${cpt(o.x + o.bendR, o.z - h)}Z`;
      body = `<path d="${crect(s)}" fill="${WOOD}" fill-opacity="0.28" stroke="${INK}" stroke-width="0.6"/><path d="${track}" fill="none" stroke="#b08a5a" stroke-width="${f1(o.trackWidth * CK)}" opacity="0.8"/><path d="${crect(s.stand)}" class="m-roof"/>`;
    } else if (s.kind === 'lot') body = `<path d="${crect(s)}" class="m-roof"/>`; // the smithy, the Dented Helm, the four restaurants
    else if (s.kind === 'gate') {
      const [gx, gy] = CP(s.x, s.z);
      body = `<path d="${crect(s)}" fill="${PAVING}"/><circle cx="${f1(gx)}" cy="${f1(gy)}" r="9" fill="transparent"/>`;
    } else {
      body = `<path d="${crect(s)}" fill="transparent"/>`; // a street or square: the paving itself
      if (id === 'clockSquare') {
        // its clock tower, a square of stone with a dial, and the fountain south of it, where the Strip's site
        // stands them (src/scene/martia/sites/strip.js: the tower at the keep's middle x, 10 in from its north
        // edge, 2.6 each side of its middle; the fountain 15 south of it, r 3.4 — copied here, that file being
        // three.js's: keep the two in step)
        const K = s.keep[0];
        const [mx, mz] = [(K.x0 + K.x1) / 2, K.z0 + 10];
        const [tx, ty] = CP(mx, mz);
        const [fx, fy] = CP(mx, mz + 15);
        body += `<path d="${crect({ x0: mx - 2.6, x1: mx + 2.6, z0: mz - 2.6, z1: mz + 2.6 })}" fill="${STONE}" stroke="${INK}" stroke-width="0.9"/><circle cx="${f1(tx)}" cy="${f1(ty)}" r="1.8" class="m-line"/><circle cx="${f1(fx)}" cy="${f1(fy)}" r="${f1(3.4 * CK)}" fill="#a9c1c4" stroke="${INK}" stroke-width="0.7"/>`;
      }
    }
    out.push(site(id, body));
  }

  // the curtain wall and its towers, in the city's light gray stone
  out.push(`<path d="${WALL.runs.map(crect).join('')}" fill="${STONE}" stroke="${INK}" stroke-width="1"/>`);
  out.push(`<path d="${WALL.towers.map((t) => cround(t.mx, t.mz, t.r)).join('')}" fill="${STONE}" stroke="${INK}" stroke-width="1"/>`);

  // the names
  for (const [id, at, dx = 0, dy = 0, big] of CITY_LABELS) {
    const s = SITES[id];
    const [x0, y0] = CP(s.x0, s.z0);
    const [x1, y1] = CP(s.x1, s.z1);
    const [cx, cy] = [(x0 + x1) / 2, (y0 + y1) / 2];
    const [x, y, anchor] = at === 'e' ? [x1, cy, 'start'] : at === 'w' ? [x0, cy, 'end'] : at === 'n' ? [cx, y0, 'middle'] : at === 's' ? [cx, y1, 'middle'] : [cx, cy, 'middle'];
    const turn = at === 'v' ? ` transform="rotate(-90 ${f1(x + dx)} ${f1(y + dy)})"` : '';
    out.push(`<text x="${f1(x + dx)}" y="${f1(y + dy + (at === 'v' ? (big ? 5 : 4) : 0))}" class="m-name${big ? '' : ' m-small'}" style="text-anchor:${anchor}" data-place="city-${id}"${turn}>${s.name}</text>`);
  }
  const [fx, fy] = CP(-30, 4);
  out.push(`<text x="${f1(fx)}" y="${f1(fy)}" class="m-name m-small" style="text-anchor:end" data-place="foregate">the Foregate</text>`);
  const [hx] = CP(NORTH_ROAD.x, 0);
  out.push(`<text x="${f1(hx - 8)}" y="14" class="m-name m-small m-faint" style="text-anchor:end" data-place="city-northGate">to Highstrand ↑</text>`);

  // you, facing your way: the world's facing f looks along (sin f, cos f); turned onto the city's map
  const m = toMap(info.x, info.z);
  const [yx, yy] = CP(m.x, m.z);
  const t = MARTIA.turn;
  const [wx, wz] = [Math.sin(info.facing), Math.cos(info.facing)];
  out.push(youMark(yx, yy, (Math.atan2(wx * Math.sin(t) + wz * Math.cos(t), wx * Math.cos(t) - wz * Math.sin(t)) * 180) / Math.PI, CITY_H));

  out.push('</g>');
  out.push(`<g transform="translate(${PLAN - 22} 30)"><path d="M0,-14L5,4L0,0L-5,4Z" fill="${INK}"/><text y="-18" class="m-compass-n m-small">N</text></g>`);
  out.push(`<rect x="1" y="1" width="${PLAN - 2}" height="${f1(CITY_H - 2)}" fill="none" stroke="${INK}" stroke-width="1.5"/>`);
  return `<svg viewBox="0 0 ${PLAN} ${f1(CITY_H)}" class="m-plan m-city" role="img" aria-label="Plan of ${CONFIG.realm.city}">${out.join('')}</svg>`;
}

// The city's notes: each named place's own line, its names and hours READ from the districts' data
// (src/martia/data/*.js, the lazy city's: imported here, never by the first load). ≤ 118 letters a note, two short
// sentences at most (scripts/bench/map-martia.node.mjs holds every one to the words rule).
export function cityNotes() {
  const N = (id) => SITES[id].name;
  const H = hourWords;
  const d = { stalls: STALLS_DATA, smith: SMITH_DATA, dining: DINING, contest: CONTEST_DATA, race: RACE };
  const st = d.stalls;
  const count = (kind) => STALLS.filter((s) => s.kind === kind).length;
  const sm = d.smith;
  const con = d.contest.schedule;
  const fair = `every ${con.every} minutes, ${H(con.first / 60)} to ${H(con.last / 60)}`;
  const meal = (id) => {
    const h = d.dining.HOUSES[id];
    const kitchen = h.kitchen.replace(/^an? /, h.manner === 'lively' ? 'a lively ' : 'a quick ');
    const how = h.manner === 'lively' ? `a fast, funny waiter, the full menu ${H(d.dining.NUMBERS.hours.open)} to ${H(d.dining.NUMBERS.hours.close)}` : 'your food fast, at any hour';
    return `${N(id)} — ${kitchen}: ${how}. Meals restore health.`;
  };
  return {
    'city-southGate': `${N('southGate')} — the east road comes in here. Its guards keep the city’s one rule: no fighting in the streets.`,
    'city-gateSquare': `${N('gateSquare')} — the city’s map board, a trough, and a deed board: E there opens your journal on its Deeds page.`,
    'city-strip': `${N('strip')} — the busiest street in the realm: ${count('food')} food and ${count('goods')} goods stalls, ${H(st.hours.open)} to ${H(st.hours.close)}; ${(st.baker ? 1 : 0) + st.hours.nightFood + st.hours.nightGoods} stay open all night.`,
    'city-smithy': `${N('smithy')} — ${sm.names.smith} works the forge ${H(sm.hours.abedTo)} to ${H(sm.hours.abedFrom)}, ${sm.names.apprentice} at night. Arms, armor, sharpening, mending, horse armor.`,
    'city-clockSquare': `${N('clockSquare')} — the top of ${the(N('strip'))}: the clock tower, which strikes the hour, and a fountain.`,
    'city-northAvenue': `${N('northAvenue')} — the way from ${N('clockSquare')} up to ${the(N('northGate'))}.`,
    'city-northGate': `${N('northGate')} — the road north leaves here and climbs to Highstrand University. A horse is the fastest way.`,
    'city-artificersSquare': `${N('artificersSquare')} — inventors at their stalls, and a judged contest ${fair}.`,
    'city-gearStreet': `${N('gearStreet')} — from ${N('clockSquare')} to ${the(N('artificersSquare'))}, where a contest begins every ${con.every} minutes.`,
    'city-bar': `${N('bar')} — a bar anyone may drink in. Below it, knights of rank have a club of their own, with a dueling ring.`,
    'city-racecourse': `${N('racecourse')} — bring your horse: a time trial, free at any hour, and a daily stakes race, ${d.race.fee} coins to enter.`,
    'city-garden': `${N('garden')} — trees and benches in the city’s quiet northwest corner.`,
    ...Object.fromEntries(DINING.ORDER.map((id) => [`city-${id}`, meal(id)])),
  };
}
