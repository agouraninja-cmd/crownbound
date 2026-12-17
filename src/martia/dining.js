import * as THREE from 'three';
import { person, walker } from '../scene/martia/townfolk.js';
import { makeRng, mesh, bake } from '../scene/meshUtils.js';
import { solidAt } from '../combat/bump.js';
import { todayStr } from '../state/dates.js';
import { DATA, NUMBERS, ORDER, COMMON, HOUSES, COMMAND } from './data/dining.js';
import { lineFor, callFor } from './data/hours.js';

// A DISTRICT OF MARTIA — src/martia/dining.js: THE FOUR RESTAURANTS, one waiter's machine and four rows of data.
// Owner: DINING (with its site src/scene/martia/sites/restaurants.js and its data src/martia/data/dining.js). LAZY:
// the one Martia chunk (the glue's DISTRICT_TABLE, id 'dining', site 'restaurants').
//
// THE CONTRACT (DISTRICT-COMMON; the master design §3):
//   createDining(ctx) → { id: 'dining', update(dt), interact(spot) → handled, step(dt), state(), abort(reason),
//                         vet(section), busy(), dispose(), command(args, fail) }
//   · It reads its site ONLY through ctx.city.sites.restaurants (WORLD): the places `${h}Post`, `${h}Hatch`,
//     `${h}Inner` (a turned rect) and `${h}Door`, the spots `${h}-seat-<n>` (every chair, kind 'sit', data.house).
//   · update(dt) makes, steps, shows and hides its people and calls step(dt); step(dt) is the meal's clockwork
//     alone (phases counted down by dt: no ctx.later, no timer of any kind). Chance is makeRng on a seed of the date
//     and a name of this file's own; the hour is ctx.clock()'s (the one a test can pin).
//   · command(args, fail) is ONE MORE method than the contract names: the test world's row (COMMANDS, the word
//     `dine`, also `dining`) reaches the district through it (game.martia.districts.dining.command).
//   · busy() is always false: nothing here may hold off a deed's sheet (a meal it cuts short is handled below).
//   · A city with no `restaurants` site (the contract bench's FIXTURE city, ?martia=fixture): the district is made
//     all the same, makes nobody, offers nothing and throws nothing (`dine at` answers COMMAND.fail.city).
//
// THE MEAL (the same machine in all four houses; only the manner differs — HOUSES[h].manner)
//   E at a free chair sits him (ctx.sitDown(spot.seat), the spot's own seat). The house's waiter WALKS to a serve
//   point beside the chair (a way found on the room's floor: makeFloor, below), and the FIRST TALK is the order:
//     lively (r1, r3): a greeting (by name, or without one; "back" from his second visit), the sleepy cook's line
//       outside the kitchen's hours (11–23) with a shorter card, the house's joke of the day, "The usual?" from his
//       third visit, the day's recommendation, the menu as priced replies and "Just looking, thanks", a gusto line.
//     brisk (r2, r4): "The usual?" or the menu, three words a line, and nothing else.
//   A priced reply he cannot pay is greyed by the glue's runTalk (R19). "Just looking" costs nothing and ends it.
//   Then the dish: lively — the waiter skips to the kitchen hatch, takes the dish, carries it back, a spin with it
//   and it is SET DOWN; brisk — the bowl comes off the tray NUMBERS.setDown seconds after the order. THE COINS ARE
//   TAKEN AS THE DISH IS SET DOWN (ctx.state.spendCoins(price).ok; the section's `open` keeps them until he has
//   eaten); short of coins → the short line, the dish taken away, nothing charged. A lively waiter bows. The
//   SECOND TALK: a toast to today's done deed (lively: the deed as a quotation, cut at a word with "..."; a kind
//   line when there is none) or the brisk serve line; "You eat." — THE HP IS GIVEN AS THAT LINE IS SAID (a plate
//   +NUMBERS.plate, a feast to full, never past full); hale already, a line for eating for pleasure; a parting line.
//   The visit is counted and the dish kept as his usual when he has eaten. A meal mends HP and NOTHING else.
// CUT SHORT (abort(reason), a talk left, his standing up): before the dish is down — no charge, the dish taken
//   away, the waiter back to his post; after it (paid, not yet eaten) — the meal is his (the HP given, the toast
//   COMMON.quick), except 'reload' and 'fell': the price back with addCoins. After a reload the price comes back
//   from the section's `open` (abort('reload'), which the glue calls once as the city loads).
// THE PEOPLE (RULINGS R22): a waiter for each house (townfolk walker, pace 1.5 lively / 1.3 brisk; the brisk one
//   bears a tray high) and a few seated diners (townfolk 'diner'), dealt by a seed of the date, the hour and the
//   house (dealDiners) and re-dealt only while nobody sees the house; a diner's chair is `off`. Made one an update
//   within NUMBERS.make of a house, stepped within NUMBERS.near; SHOWN only in the ONE house he is in or within
//   NUMBERS.doorShow of the door of, the waiter first and then the nearest diners, NUMBERS.figures (5) at most.
//   Every sit spot is off while he sits (the glue offers only the seated district's spots).
//
// THE SECTION (state.martia.dining; every field optional): { h: { r1: { n, usual }, … }, open: { coins, date } }
//   n: meals eaten in that house; usual: the key of the dish he ate last there; open: the price of a dish set down
//   and not yet eaten. vet() refuses anything else.
//
// The sacred rule holds here as everywhere: nothing in this file pays or sells XP, streak or stamina.

const ID = 'dining';
const TAU = Math.PI * 2;
const YMD = /^\d{4}-\d{2}-\d{2}$/;
const plain = (o) => !!o && typeof o === 'object' && !Array.isArray(o);
const SEEN = 16; // a room's furnishing is hidden beyond this of its rect (R26): its diners are re-dealt only past it
const MAX_PRICE = Math.max(...Object.values(HOUSES).flatMap((H) => H.menu.map((it) => it.price)));
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

// ------------------------------------------------------------------------------------------------ pure helpers
// a 32-bit hash of a string (FNV-1a): the seeds of the date and a name
export function hashOf(text) {
  let h = 0x811c9dc5;
  const s = String(text);
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}
const fill = (text, vals) => String(text).replace(/\{([a-z]+)\}/gi, (m, k) => (vals[k] !== undefined ? String(vals[k]) : m));
const pickOf = (list, n) => list[((n % list.length) + list.length) % list.length];

export const isLively = (h) => HOUSES[h]?.manner === 'lively';
// is the kitchen worked at this hour? (a brisk house always; a lively one NUMBERS.hours.open ≤ hour < .close)
export function isOpen(h, hour) {
  if (!isLively(h)) return true;
  return hour >= NUMBERS.hours.open && hour < NUMBERS.hours.close;
}
// the dishes offered at this hour (a sleepy cook's shorter card outside the kitchen's hours)
export function cardOf(h, hour) {
  const H = HOUSES[h];
  if (isOpen(h, hour) || !H.sleepyCard?.length) return H.menu.slice();
  return H.menu.filter((it) => H.sleepyCard.includes(it.key));
}
// the joke of the day: fixed for a date and a house (null in a brisk house: no chat); given the hour, a joke that
// knows the hour is told only in its hours (data/hours.js), else the next one round the list
export function jokeOf(h, date, hour = null) {
  const J = HOUSES[h]?.jokes;
  if (!J?.length) return null;
  const n = hashOf(`dining-joke:${date}:${h}`);
  return hour === null ? pickOf(J, n) : callFor(J, n, hour); // (callFor: the same pick, or the next that fits)
}
// the day's recommendation, out of the card it is given → a menu item (or null)
export function recommendOf(h, date, card) {
  return card?.length ? pickOf(card, hashOf(`dining-recommend:${date}:${h}`)) : null;
}
export function gustoOf(h, date, n) {
  const G = HOUSES[h]?.lines?.gusto;
  return G?.length ? pickOf(G, hashOf(`dining-gusto:${date}:${h}:${n}`)) : null;
}
export function partingOf(h, date, n) {
  return pickOf(HOUSES[h].lines.parting, hashOf(`dining-parting:${date}:${h}:${n}`));
}
// the lively greeting: "back" once he has eaten there; with his name, or without one (null in a brisk house)
export function greetingOf(h, name, visits) {
  const L = HOUSES[h]?.lines;
  if (!L?.greet) return null;
  if (visits > 0) return name ? fill(L.back, { name }) : L.backNameless;
  return name ? fill(L.greet, { name }) : L.greetNameless;
}
export function usualLineOf(h, name) {
  const L = HOUSES[h].lines;
  if (!L.usualNameless) return L.usual;
  return name ? fill(L.usual, { name }) : L.usualNameless;
}
// the toast: today's done deed as a quotation, cut at a word (and closed with COMMON.cut) so the line keeps to
// `max`; a kind line when there is none (null in a brisk house: no toast) — given the hour, the one of the kind
// line's twins that fits it (data/hours.js)
export function toastLine(h, name, deed, max = 118, hour = null) {
  const L = HOUSES[h]?.lines;
  if (!L?.toast) return null;
  const none = hour === null ? L.toastNone : lineFor([L.toastNone, ...(L.toastNoneAlt ?? [])], hour);
  const text = String(deed ?? '').replace(/\s+/g, ' ').trim();
  if (!text) return none;
  const pattern = name ? L.toast : L.toastNameless;
  const line = (d) => fill(pattern, { name, deed: d });
  if (line(text).length <= max) return line(text);
  const words = text.split(' ');
  for (let n = words.length - 1; n >= 1; n--) {
    const cut = `${words.slice(0, n).join(' ').replace(/[\s,;:.!?…-]+$/, '')}${COMMON.cut}`;
    if (line(cut).length <= max) return line(cut);
  }
  // (one word too long for the line: as much of it as fits)
  const room = max - line('').length - COMMON.cut.length;
  if (room > 0) return line(`${text.slice(0, room)}${COMMON.cut}`);
  return name ? toastLine(h, '', deed, max, hour) : none;
}
// the house's diners for a date and an hour: [{ chair, woman, seed }] — a count from NUMBERS.diners (the sleepy
// count outside a lively kitchen's hours), never more than leaves 2 chairs free, never a chair of `keep`
export function dealDiners(h, date, hour, chairs, keep = []) {
  const H = HOUSES[h];
  const range = H.manner === 'brisk' ? NUMBERS.diners.brisk : isOpen(h, hour) ? NUMBERS.diners.open : NUMBERS.diners.sleepy;
  const rng = makeRng(hashOf(`dining-diners:${date}:${hour}:${h}`));
  const want = range[0] + Math.floor(rng() * (range[1] - range[0] + 1));
  const pool = [];
  for (let i = 0; i < chairs; i++) if (!keep.includes(i)) pool.push(i);
  const count = Math.max(0, Math.min(want, pool.length - 2, chairs - keep.length - 2));
  const out = [];
  for (let k = 0; k < count; k++) {
    const chair = pool.splice(Math.floor(rng() * pool.length), 1)[0];
    out.push({ chair, woman: rng() < 0.5, seed: hashOf(`dining-diner:${date}:${hour}:${h}:${chair}`) });
  }
  return out.sort((a, b) => a.chair - b.chair);
}

// ------------------------------------------------------------------------------------------------ the waiter's floor
// THE WAITER'S WAY over a room's floor (pure; the bench proves it): a grid of NUMBERS.grid cells over the room's
// inner rect (a WORLD turned rect { x, z, halfX, halfZ, cos, sin }); a cell is free when its middle is NUMBERS.waiterR
// clear of every collider that reaches a body on the ground (bump.js solidAt), inside the walls by as much, and
// seatR + waiterR clear of every chair (chairs have no collider, and a diner may sit in any). A way is found cell to
// cell (8 ways, no corner cut), then pulled straight wherever the straight line stays clear (sampled every half cell
// with the same exact test): the walker walks straight lines between the points it is handed.
//   makeFloor({ inner, colliders, seats }) → { clear(x, z), route(from, to) → [{ x, z }…] | null (from left out, to
//     last), servePoint(seat, from) → { x, z } | null (beside the chair, reachable from `from`), cells, free }
export function makeFloor({ inner, colliders, seats = [], grid = NUMBERS.grid, r = NUMBERS.waiterR, seatGap = NUMBERS.seatR + NUMBERS.waiterR }) {
  const { x: cx, z: cz, halfX, halfZ, cos, sin } = inner;
  const reach = Math.hypot(halfX, halfZ) + 1;
  const near = colliders.filter((c) => {
    if (c.r !== undefined) return Math.hypot(c.x - cx, c.z - cz) < reach + c.r;
    if (c.cos !== undefined) return Math.hypot(c.x - cx, c.z - cz) < reach + Math.hypot(c.halfX, c.halfZ);
    const mx = (c.minX + c.maxX) / 2;
    const mz = (c.minZ + c.maxZ) / 2;
    return Math.hypot(mx - cx, mz - cz) < reach + Math.hypot((c.maxX - c.minX) / 2, (c.maxZ - c.minZ) / 2);
  });
  const chairs = seats.map((s) => ({ x: s.x, z: s.z }));
  const nu = Math.max(1, Math.floor((2 * halfX) / grid));
  const nw = Math.max(1, Math.floor((2 * halfZ) / grid));
  const du = (2 * halfX) / nu;
  const dw = (2 * halfZ) / nw;
  const toWorld = (a, b) => ({ x: cx + a * cos + b * sin, z: cz - a * sin + b * cos });
  const toLocal = (x, z) => {
    const dx = x - cx;
    const dz = z - cz;
    return { a: dx * cos - dz * sin, b: dx * sin + dz * cos };
  };
  function clear(x, z) {
    const { a, b } = toLocal(x, z);
    if (Math.abs(a) > halfX - r || Math.abs(b) > halfZ - r) return false;
    if (solidAt(near, x, z, r, 0)) return false;
    for (const c of chairs) if ((x - c.x) ** 2 + (z - c.z) ** 2 < seatGap * seatGap) return false;
    return true;
  }
  const mid = (i, j) => toWorld(-halfX + (i + 0.5) * du, -halfZ + (j + 0.5) * dw);
  const free = new Uint8Array(nu * nw);
  for (let j = 0; j < nw; j++) {
    for (let i = 0; i < nu; i++) {
      const p = mid(i, j);
      free[j * nu + i] = clear(p.x, p.z) ? 1 : 0;
    }
  }
  const isFree = (i, j) => i >= 0 && j >= 0 && i < nu && j < nw && free[j * nu + i] === 1;
  // the straight line clear? (sampled every half cell, both ends asked)
  function sight(p, q) {
    const n = Math.max(1, Math.ceil(Math.hypot(q.x - p.x, q.z - p.z) / (grid / 2)));
    for (let k = 0; k <= n; k++) {
      const t = k / n;
      if (!clear(p.x + (q.x - p.x) * t, p.z + (q.z - p.z) * t)) return false;
    }
    return true;
  }
  // the free cell nearest a point (within ~1.6 of it) → index, or -1
  function cellNear(p) {
    const { a, b } = toLocal(p.x, p.z);
    const i0 = Math.floor((a + halfX) / du);
    const j0 = Math.floor((b + halfZ) / dw);
    let best = -1;
    let bd = Infinity;
    for (let ring = 0; ring <= 8 && best < 0; ring++) {
      for (let j = j0 - ring; j <= j0 + ring; j++) {
        for (let i = i0 - ring; i <= i0 + ring; i++) {
          if (Math.max(Math.abs(i - i0), Math.abs(j - j0)) !== ring || !isFree(i, j)) continue;
          const m = mid(i, j);
          const d = Math.hypot(m.x - p.x, m.z - p.z);
          if (d < bd) {
            bd = d;
            best = j * nu + i;
          }
        }
      }
    }
    return best;
  }
  const STEPS = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]];
  // cell to cell, breadth first → the list of cell indices from a to b, or null
  function cells(a, b) {
    if (a < 0 || b < 0) return null;
    const from = new Int32Array(nu * nw).fill(-1);
    from[a] = a;
    const queue = [a];
    for (let q = 0; q < queue.length; q++) {
      const c = queue[q];
      if (c === b) break;
      const i = c % nu;
      const j = (c - i) / nu;
      for (const [di, dj] of STEPS) {
        const ni = i + di;
        const nj = j + dj;
        if (!isFree(ni, nj)) continue;
        if (di && dj && !(isFree(i + di, j) && isFree(i, j + dj))) continue; // (no corner cut)
        const n = nj * nu + ni;
        if (from[n] !== -1) continue;
        from[n] = c;
        queue.push(n);
      }
    }
    if (from[b] === -1) return null;
    const path = [b];
    while (path[path.length - 1] !== a) path.push(from[path[path.length - 1]]);
    return path.reverse();
  }
  function route(fromP, toP) {
    const a = cellNear(fromP);
    const b = cellNear(toP);
    const list = cells(a, b);
    if (!list) return null;
    const pts = [{ x: fromP.x, z: fromP.z }, ...list.map((c) => mid(c % nu, Math.floor(c / nu))), { x: toP.x, z: toP.z }];
    // pulled straight: from each point on to the farthest one the straight line reaches clear (a post or a hatch
    // that stands nearer a counter than the waiter's whole clearance is not clear itself: its leg onto the floor's
    // grid, or off it, is kept as it is)
    const out = [];
    let k = 0;
    while (k < pts.length - 1) {
      let next = k + 1;
      for (let m = pts.length - 1; m > k + 1; m--) {
        if (sight(pts[k], pts[m])) {
          next = m;
          break;
        }
      }
      out.push(pts[next]);
      k = next;
    }
    // (a point the walker already stands on is left out)
    return out.filter((p, i) => i === out.length - 1 || Math.hypot(p.x - fromP.x, p.z - fromP.z) > 1e-3);
  }
  // beside the chair: to his side first, then behind him; the first point that is clear, on the floor reachable
  // from `from`, and in plain sight of its own cell
  const ANGLES = [Math.PI / 2, -Math.PI / 2, (2 * Math.PI) / 3, (-2 * Math.PI) / 3, (5 * Math.PI) / 6, (-5 * Math.PI) / 6, Math.PI, Math.PI / 3, -Math.PI / 3];
  const RADII = [0.8, 0.95, 1.1, 1.25];
  function servePoint(seat, fromP) {
    const start = cellNear(fromP);
    for (const R of RADII) {
      for (const th of ANGLES) {
        const f = (seat.facing ?? 0) + th;
        const p = { x: seat.x + Math.sin(f) * R, z: seat.z + Math.cos(f) * R };
        if (!clear(p.x, p.z)) continue;
        const c = cellNear(p);
        if (c < 0) continue;
        const m = mid(c % nu, Math.floor(c / nu));
        if (!sight(p, m)) continue;
        if (start >= 0 && !cells(start, c)) continue;
        return p;
      }
    }
    return null;
  }
  return { clear, route, servePoint, sight, cells: nu * nw, free: free.reduce((s, v) => s + v, 0), colliders: near.length };
}

// ------------------------------------------------------------------------------------------------ the dishes
// (small baked meshes, made as a dish is taken from the hatch or off the tray; WORLD, under ctx.city.live)
const DISH = { plate: 0xe8e2d0, roast: 0x8a4a22, crisp: 0xa65f2a, roots: 0xd2ab5e, apple: 0xb8432c, crust: 0xcf9444, crustTop: 0xe0ad5c, bowl: 0x7a5232, soup: 0xb8743a, broth: 0xdcc07e, bread: 0xb07a3c, noodles: 0xeed48c, green: 0x6d9a3e, wood: 0x8b6239 };
function makeDish(look) {
  const g = new THREE.Group();
  g.name = `dining-dish-${look}`;
  const add = (geo, color, o = {}) => g.add(mesh(geo, color, { ...o, shadow: false }));
  const plate = (rr) => add(new THREE.CylinderGeometry(rr, rr * 0.8, 0.02, 10), DISH.plate, { y: 0.01 });
  const bowl = (rr, soup) => {
    add(new THREE.CylinderGeometry(rr, rr * 0.62, rr * 0.62, 10, 1, true), DISH.bowl, { y: rr * 0.31 });
    add(new THREE.CylinderGeometry(rr * 0.62, rr * 0.62, 0.012, 10), DISH.bowl, { y: 0.006 });
    add(new THREE.CylinderGeometry(rr * 0.94, rr * 0.94, 0.01, 10), soup, { y: rr * 0.5 });
  };
  const bread = (x, z, s = 1) => add(new THREE.DodecahedronGeometry(0.045 * s, 0), DISH.bread, { x, y: 0.035 * s, z });
  const pie = (x, z, rr) => {
    add(new THREE.CylinderGeometry(rr, rr * 0.86, 0.05, 9), DISH.crust, { x, y: 0.045, z });
    add(new THREE.CylinderGeometry(rr * 0.8, rr, 0.016, 9), DISH.crustTop, { x, y: 0.078, z });
  };
  switch (look) {
    case 'feast':
      plate(0.24);
      add(new THREE.DodecahedronGeometry(0.09, 0), DISH.roast, { y: 0.08, z: 0.02 });
      add(new THREE.DodecahedronGeometry(0.05, 0), DISH.crisp, { x: 0.12, y: 0.05, z: -0.06 });
      add(new THREE.DodecahedronGeometry(0.05, 0), DISH.crisp, { x: -0.12, y: 0.05, z: -0.06 });
      for (const [x, z] of [[0.15, 0.1], [-0.14, 0.11], [0.02, -0.15]]) add(new THREE.IcosahedronGeometry(0.035, 0), DISH.roots, { x, y: 0.04, z }); // (roast turnips)
      add(new THREE.IcosahedronGeometry(0.035, 0), DISH.apple, { x: -0.05, y: 0.04, z: 0.16 });
      break;
    case 'roast':
      plate(0.16);
      add(new THREE.DodecahedronGeometry(0.065, 0), DISH.roast, { y: 0.06 });
      add(new THREE.IcosahedronGeometry(0.03, 0), DISH.roots, { x: 0.09, y: 0.035, z: 0.05 }); // (roast turnips)
      add(new THREE.IcosahedronGeometry(0.03, 0), DISH.roots, { x: -0.08, y: 0.035, z: 0.06 });
      break;
    case 'pie':
      plate(0.16);
      pie(0, 0, 0.11);
      break;
    case 'pies':
      plate(0.25);
      pie(-0.1, -0.05, 0.085);
      pie(0.1, -0.05, 0.085);
      pie(0, 0.11, 0.085);
      break;
    case 'bigbowl':
      bowl(0.15, DISH.soup);
      bread(0.2, 0.02, 1.2);
      bread(0.17, -0.12, 1);
      break;
    case 'noodles':
      bowl(0.12, DISH.noodles);
      add(new THREE.IcosahedronGeometry(0.02, 0), DISH.green, { x: 0.03, y: 0.065, z: 0.02 });
      add(new THREE.BoxGeometry(0.02, 0.01, 0.16), DISH.wood, { x: 0.16, y: 0.01, rz: 0 });
      break;
    case 'bowl':
    default:
      bowl(0.12, DISH.broth);
      bread(0.17, 0.02);
      break;
  }
  bake(g);
  return g;
}
function dropDish(dish) {
  if (!dish) return;
  dish.removeFromParent();
  dish.traverse((o) => {
    if (o.isMesh) o.geometry?.dispose();
  });
}

// ------------------------------------------------------------------------------------------------ the test world's row
export const COMMANDS = [
  {
    name: 'dine',
    also: ['dining'],
    group: 'Martia',
    usage: COMMAND.usage,
    about: COMMAND.about,
    run(args, game, { fail }) {
      const d = game?.martia?.districts?.dining;
      if (!d || typeof d.command !== 'function') fail(COMMAND.fail.city);
      return d.command(args ?? [], fail);
    },
  },
];

// ------------------------------------------------------------------------------------------------ the district
export function createDining(ctx) {
  const S = () => ctx.city.sites.restaurants;
  // a city with no `restaurants` site (the contract bench's FIXTURE city under ?martia=fixture, or a site city.js had
  // to leave out): the district is made all the same, makes nobody, offers nothing and answers every call quietly,
  // so the glue never logs it as broken (a console error fails every smoke scenario, the fixture's too)
  const here = () => !!ctx.city?.sites?.restaurants;
  const P = (name) => S().places[name];
  // the city's DAY: the real date (the glue's clock.today(), RULINGS R43 — never the world clock's, which ?hour= moves)
  const today = () => ctx.clock.today?.() ?? todayStr(ctx.clock());
  const hourNow = () => ctx.clock().getHours();
  const read = () => {
    const m = ctx.state.getState()?.martia?.dining;
    return plain(m) ? m : {};
  };
  const sec = () => ctx.state.martiaSave(ID);
  const visitsOf = (h) => {
    const n = read().h?.[h]?.n;
    return Number.isInteger(n) ? n : 0;
  };
  const usualOf = (h) => read().h?.[h]?.usual ?? null;
  const log = (what, e) => console.error(`Martia: the restaurants — ${what}.`, e);
  // the gap from a WORLD point to a turned rect (0 inside)
  const gapTo = (r, p) => {
    if (!r) return Infinity;
    const dx = p.x - r.x;
    const dz = p.z - r.z;
    const u = Math.abs(dx * r.cos - dz * r.sin) - r.halfX;
    const w = Math.abs(dx * r.sin + dz * r.cos) - r.halfZ;
    return Math.hypot(Math.max(0, u), Math.max(0, w));
  };
  const nameNow = () => String(ctx.facts?.()?.name ?? '').trim();

  // ---------------------------------------------------------------------------------------- the houses
  const houses = {};
  for (const h of ORDER) {
    const spots = here() ? S().spots.filter((s) => s.data?.house === h) : [];
    houses[h] = { h, H: HOUSES[h], spots, waiter: null, failed: false, homeward: false, diners: [], dealt: null, floor: null, routes: new Map(), serve: new Map() };
  }
  const list = ORDER.map((h) => houses[h]);
  const innerOf = (house) => P(`${house.h}Inner`);
  const postOf = (house) => P(`${house.h}Post`);
  const paceOf = (house) => NUMBERS.pace[house.H.manner];

  // the house he is in, or whose door he is within NUMBERS.doorShow of (nearest), or null
  function activeHouse(him) {
    if (meal) return meal.h;
    const id = ctx.city.roomAt?.(him.x, him.y ?? 0, him.z)?.id;
    if (typeof id === 'string' && id.startsWith('dining-') && houses[id.slice(7)]) return id.slice(7);
    let best = null;
    let bd = NUMBERS.doorShow;
    for (const house of list) {
      const d = P(`${house.h}Door`);
      if (!d) continue;
      const dist = Math.hypot(him.x - d.x, him.z - d.z);
      if (dist <= bd) {
        best = house.h;
        bd = dist;
      }
    }
    return best;
  }

  // ---------------------------------------------------------------------------------------- the people
  function makeWaiter(house) {
    const W = house.H.waiter;
    try {
      const p = walker('waiter', { parent: ctx.city.live, at: postOf(house), pace: paceOf(house), look: { woman: W.woman }, seed: W.seed });
      p.show(false);
      if (house.H.manner === 'brisk') p.carry('tray', { high: true });
      else p.chore('wipe');
      return p;
    } catch (e) {
      log(`${W.name} could not be made`, e);
      house.failed = true;
      return null;
    }
  }
  function makeDiner(house, d) {
    const s = house.spots[d.chair]?.seat;
    if (!s) return null;
    const seat = { x: s.x, z: s.z, facing: s.facing };
    try {
      const p = person('diner', { parent: ctx.city.live, at: seat, seat, look: { woman: d.woman }, seed: d.seed });
      p.show(false);
      return p;
    } catch (e) {
      log('a diner could not be made', e);
      d.failed = true;
      return null;
    }
  }
  const ensureWaiter = (house) => {
    if (!house.waiter && !house.failed) house.waiter = makeWaiter(house);
    return house.waiter;
  };
  // the chair he sits on in this house (its index), or -1
  const seatedChair = (house) => {
    const seat = ctx.seated?.();
    return seat ? house.spots.findIndex((s) => s.seat === seat) : -1;
  };
  // the diners dealt for the date and the hour: at first, and again only while nobody sees the house (he is not at
  // it, and he is beyond SEEN of its room)
  function deal(house, him, active, date, hour, force = false) {
    const key = `${date}:${hour}`;
    if (house.dealt === key) return false;
    if (!force && house.dealt !== null && (active === house.h || gapTo(innerOf(house), him) <= SEEN)) return false;
    for (const d of house.diners) d.p?.dispose();
    const mine = seatedChair(house);
    house.diners = dealDiners(house.h, date, hour, house.spots.length, mine >= 0 ? [mine] : []).map((d) => {
      const rng = makeRng(hashOf(`dining-gesture:${date}:${hour}:${house.h}:${d.chair}`));
      const [a, b] = NUMBERS.gesture;
      return { ...d, p: null, failed: false, rng, next: a + rng() * (b - a) };
    });
    house.dealt = key;
    return true;
  }
  // one figure made an update: the house he is at first (its waiter, then its diners nearest him), then the others
  // within NUMBERS.make of him
  function makeOne(him, active) {
    const near = list.filter((house) => house.h === active || gapTo(innerOf(house), him) <= NUMBERS.make);
    near.sort((a, b) => (a.h === active ? -1 : b.h === active ? 1 : gapTo(innerOf(a), him) - gapTo(innerOf(b), him)));
    for (const house of near) {
      if (!house.waiter && !house.failed) {
        ensureWaiter(house);
        return true;
      }
      const left = house.diners.filter((d) => !d.p && !d.failed);
      if (!left.length) continue;
      const dist = (d) => {
        const s = house.spots[d.chair]?.seat;
        return s ? Math.hypot(s.x - him.x, s.z - him.z) : Infinity;
      };
      left.sort((a, b) => dist(a) - dist(b));
      left[0].p = makeDiner(house, left[0]);
      return true;
    }
    return false;
  }
  // shown: only in the ONE house he is at, its waiter first and then its nearest diners, NUMBERS.figures at most
  const shownBy = Object.fromEntries(ORDER.map((h) => [h, 0]));
  function arrange(him, active, far) {
    for (const house of list) {
      const figs = [];
      if (house.waiter) figs.push(house.waiter);
      const diners = house.diners.filter((d) => d.p).map((d) => d.p);
      diners.sort((a, b) => Math.hypot(a.x - him.x, a.z - him.z) - Math.hypot(b.x - him.x, b.z - him.z));
      figs.push(...diners);
      const cap = !far && house.h === active ? NUMBERS.figures : 0;
      let n = 0;
      for (const p of figs) {
        const on = n < cap;
        if (on) n++;
        if (p.shown !== on) p.show(on);
      }
      shownBy[house.h] = n;
    }
  }
  function stepPeople(dt, him) {
    for (const house of list) {
      const w = house.waiter;
      if (gapTo(innerOf(house), him) > NUMBERS.near) {
        // (nobody sees him: a waiter on his way is put back at his post at once)
        if (w && (!w.arrived || house.homeward)) settle(house, true);
        continue;
      }
      if (w) w.update(dt, him);
      for (const d of house.diners) {
        if (!d.p) continue;
        d.p.update(dt, him);
        if (!d.p.shown) continue;
        d.next -= dt;
        if (d.next <= 0) {
          if (d.rng() < 0.6) d.p.eat();
          else d.p.drink();
          const [a, b] = NUMBERS.gesture;
          d.next = a + d.rng() * (b - a);
        }
      }
    }
  }
  // the waiter back at his post: walked there (now = false), or set there at once
  function sendHome(house, now) {
    const w = house.waiter;
    if (!w) return;
    const post = postOf(house);
    if (now) return settle(house, true);
    const way = routeOf(house, { x: w.x, z: w.z }, post);
    if (way.length) {
      w.goTo(way, { pace: paceOf(house) });
      house.homeward = true;
    } else settle(house, false);
  }
  function settle(house, place) {
    const w = house.waiter;
    if (!w) return;
    const post = postOf(house);
    if (place) w.place(post);
    else w.face(post.x + Math.sin(post.facing), post.z + Math.cos(post.facing));
    house.homeward = false;
    if (house.H.manner === 'lively') w.chore('wipe');
  }

  // ---------------------------------------------------------------------------------------- the waiter's ways
  function floorOf(house) {
    if (!house.floor) {
      house.floor = makeFloor({ inner: innerOf(house), colliders: ctx.city.colliders ?? [], seats: house.spots.map((s) => s.seat) });
    }
    return house.floor;
  }
  const keyOf = (p) => `${p.x.toFixed(2)},${p.z.toFixed(2)}`;
  // → the points to walk (where he stands left out); a straight line to `to` if the floor finds no way
  function routeOf(house, from, to) {
    const key = `${keyOf(from)}>${keyOf(to)}`;
    let way = house.routes.get(key);
    if (!way) {
      way = floorOf(house).route(from, to);
      if (!way) {
        log(`no way for the waiter from ${keyOf(from)} to ${keyOf(to)} in ${house.h}`);
        way = [{ x: to.x, z: to.z }];
      }
      if (house.routes.size > 400) house.routes.clear();
      house.routes.set(key, way);
    }
    return way.map((p) => ({ ...p }));
  }
  function serveOf(house, spot) {
    let p = house.serve.get(spot.id);
    if (!p) {
      const s = spot.seat;
      p = floorOf(house).servePoint(s, postOf(house)) ?? { x: s.x + Math.sin(s.facing + Math.PI / 2) * 0.8, z: s.z + Math.cos(s.facing + Math.PI / 2) * 0.8 };
      house.serve.set(spot.id, p);
    }
    return p;
  }

  // ---------------------------------------------------------------------------------------- the meal
  // meal = { h, house, spot, seat, serve, phase, t, since, wait, tries, asking, item, dish, paid, eaten, hale,
  //          parted, spinFrom }   phase: come → order → (lively: fetch → take → bring → spin) | (brisk: set) →
  //          [set down: paid] → (lively: bow) → serve → done; or short (his purse) → done
  let meal = null;
  let lastMeal = null;
  let farNow = true;
  let activeNow = null;

  function begin(spot) {
    const house = houses[spot.data.house];
    const w = ensureWaiter(house);
    meal = {
      h: house.h,
      house,
      spot,
      seat: spot.seat,
      serve: serveOf(house, spot),
      phase: 'come',
      t: 0,
      since: 0,
      wait: 0,
      tries: 0,
      asking: false,
      item: null,
      dish: null,
      paid: false,
      eaten: false,
      hale: false,
      parted: null,
      spinFrom: 0,
    };
    house.homeward = false;
    if (w) {
      w.chore(null);
      const way = routeOf(house, { x: w.x, z: w.z }, meal.serve);
      if (way.length) w.goTo(way, { pace: paceOf(house) });
    }
  }
  const faceSeat = (m) => m.house.waiter?.face(m.seat.x, m.seat.z);

  // a talk with the waiter (the glue's talkTo when he is shown, else the talk alone) → a promise of true (said to
  // its end), false (left) or null (the game would not open one yet: a talk closed a moment ago)
  function openTalk(m, script) {
    const w = m.house.waiter;
    const who = m.house.H.waiter.name;
    const run = () => ctx.runTalk(script, { onVoice: (name, on) => name === who && w?.say?.(on) });
    try {
      if (w && w.shown && typeof ctx.talkTo === 'function') return Promise.resolve(ctx.talkTo(w, run));
      return Promise.resolve(run());
    } catch (e) {
      return Promise.reject(e);
    }
  }
  // the talk of this phase opened (again after NUMBERS.retry while the game will not open one), and `then(ok)` once
  // it is over (ok: said to its end); a talk never opened after NUMBERS.retries asks → then(false)
  function talkStep(m, dt, make, then) {
    if (m.asking) return;
    if (m.wait > 0) {
      m.wait -= dt;
      return;
    }
    m.asking = true;
    openTalk(m, make(m)).then(
      (r) => {
        if (meal !== m) return; // (cut short meanwhile)
        m.asking = false;
        if (r === null) {
          if (++m.tries > NUMBERS.retries) then(false);
          else m.wait = NUMBERS.retry;
          return;
        }
        m.tries = 0;
        then(r !== false);
      },
      (e) => {
        log('a talk failed', e);
        if (meal !== m) return;
        m.asking = false;
        then(false);
      }
    );
  }

  // the first talk: the order → m.item (or none: he was just looking, or left the talk)
  function orderTalk(m) {
    return async (t) => {
      const { h, house } = m;
      const H = house.H;
      const L = H.lines;
      const W = H.waiter.name;
      const R = H.replies;
      const lively = H.manner === 'lively';
      const date = today();
      const hour = hourNow();
      const name = nameNow();
      const visits = visitsOf(h);
      const card = cardOf(h, hour);
      const priced = (it) => ({ text: it.text, price: it.price });
      const usualKey = visits >= NUMBERS.usualFrom ? usualOf(h) : null;
      const usual = usualKey ? card.find((it) => it.key === usualKey) ?? null : null;
      m.item = null;
      if (lively) {
        await t.say(W, greetingOf(h, name, visits));
        if (!isOpen(h, hour)) await t.say(W, L.sleepy);
        const joke = jokeOf(h, date, hour);
        if (joke) await t.say(W, joke);
      }
      if (usual) {
        // (deliberate: no priced reply is lit by default, so a quick E orders nothing — RULINGS R43, review 4-2)
        const i = await t.say(W, usualLineOf(h, name), { replies: [priced(usual), R.other, R.looking], deliberate: true });
        if (i === 0) {
          m.item = usual;
          if (lively) await t.say(W, gustoOf(h, date, visits));
          return;
        }
        if (i !== 1) {
          await t.say(W, L.looking);
          return;
        }
      }
      if (lively) {
        const rec = recommendOf(h, date, card);
        if (rec && H.recommend?.[rec.key]) await t.say(W, H.recommend[rec.key]);
      }
      const i = await t.say(W, L.menu, { replies: [...card.map(priced), R.looking], deliberate: true });
      if (Number.isInteger(i) && i >= 0 && i < card.length) {
        m.item = card[i];
        if (lively) await t.say(W, gustoOf(h, date, visits));
        return;
      }
      await t.say(W, L.looking);
    };
  }
  // the second talk: the toast (lively) or the serve line (brisk), "You eat." (the HP given as it is said), the
  // hale line, the parting
  function serveTalk(m) {
    return async (t) => {
      const H = m.house.H;
      const W = H.waiter.name;
      if (H.manner === 'lively') {
        const f = ctx.facts?.() ?? {};
        const deed = Array.isArray(f.doneToday) ? f.doneToday[0] : null;
        await t.say(W, toastLine(m.h, nameNow(), deed, 118, hourNow()));
      } else await t.say(W, H.lines.serve);
      eat(m);
      await t.say('', COMMON.youEat, { narrate: true });
      if (m.hale) await t.say('', COMMON.hale, { narrate: true });
      m.parted = m.since;
      await t.say(W, partingOf(m.h, today(), visitsOf(m.h)));
    };
  }
  const shortTalk = (m) => async (t) => {
    await t.say(m.house.H.waiter.name, m.house.H.lines.short);
  };

  // the HP, as "You eat." is said (once a meal): a plate +NUMBERS.plate, a feast to full, never past full; the
  // visit counted, the dish kept as his usual, the price no longer `open`
  function eat(m) {
    if (m.eaten || !m.item) return;
    m.eaten = true;
    const p = ctx.player;
    m.hale = p.hp >= p.maxHp - 0.01;
    const n = m.item.heal === 'feast' ? p.maxHp : NUMBERS.plate;
    p.hp = Math.min(p.maxHp, p.hp + n);
    p.onHpChange(p.hp, p.maxHp);
    const s = sec();
    delete s.open;
    if (!plain(s.h)) s.h = {};
    const was = plain(s.h[m.h]) ? s.h[m.h] : {};
    s.h[m.h] = { n: Math.min(NUMBERS.maxVisits, (Number.isInteger(was.n) ? was.n : 0) + 1), usual: m.item.key };
    ctx.state.commit('martia');
  }
  // the dish on the table before his seat (NUMBERS.dishAhead along its facing, on the table's top)
  function placeDish(dish, seat) {
    const f = seat.facing ?? 0;
    dish.position.set(seat.x + Math.sin(f) * NUMBERS.dishAhead, NUMBERS.tableH, seat.z + Math.cos(f) * NUMBERS.dishAhead);
    dish.rotation.set(0, f, 0);
    ctx.city.live.add(dish);
    dish.updateMatrixWorld(true);
  }
  const lookOf = (m) => m.house.H.dish?.[m.item.key] ?? 'bowl';
  // THE DISH SET DOWN — and the coins taken as it is
  function setDown(m) {
    const w = m.house.waiter;
    let dish = m.dish;
    if (m.house.H.manner === 'lively' && w) {
      const got = w.carry(null);
      if (got?.isObject3D) dish = got;
    }
    if (!dish) dish = makeDish(lookOf(m));
    placeDish(dish, m.seat);
    m.dish = dish;
    const r = ctx.state.spendCoins(m.item.price);
    if (!r?.ok) {
      m.phase = 'short';
      m.wait = 0;
      return;
    }
    m.paid = true;
    sec().open = { coins: m.item.price, date: today() };
    ctx.state.commit('martia');
    ctx.sfx?.coin?.();
    if (m.house.H.manner === 'lively') {
      w?.bow();
      m.phase = 'bow';
      m.t = NUMBERS.bow;
    } else {
      m.phase = 'serve';
      m.wait = 0;
    }
  }
  function afterOrder(m, ok) {
    if (!ok || !m.item) return finish(m, ok ? 'looking' : 'left');
    const w = m.house.waiter;
    if (m.house.H.manner === 'lively') {
      m.phase = 'fetch';
      const hatch = P(`${m.h}Hatch`);
      const way = w ? routeOf(m.house, { x: w.x, z: w.z }, hatch) : [];
      if (way.length) w.goTo(way, { pace: paceOf(m.house) });
    } else {
      m.phase = 'set';
      m.t = NUMBERS.setDown;
    }
  }
  function afterServe(m, ok) {
    if (!m.eaten) {
      eat(m);
      ctx.toast?.(COMMON.quick);
    }
    finish(m, ok ? 'eaten' : 'quick');
  }
  // the meal over: the dish taken away, the waiter walks back to his post
  function finish(m, how) {
    lastMeal = record(m, how);
    clearDish(m);
    meal = null;
    sendHome(m.house, false);
  }
  const record = (m, how) => ({ h: m.h, how, key: m.item?.key ?? null, price: m.paid ? m.item.price : 0, paid: m.paid, eaten: m.eaten, seconds: +m.since.toFixed(3), parted: m.parted === null ? null : +m.parted.toFixed(3), seat: m.spot.id });
  function clearDish(m) {
    const w = m.house.waiter;
    if (m.house.H.manner === 'lively' && w && m.dish && m.dish.parent && m.dish.parent !== ctx.city.live) w.carry(null);
    dropDish(m.dish);
    m.dish = null;
  }
  // CUT SHORT: before the dish is down, nothing charged; after it, the meal is his — but a reload or a fall hands
  // the price back. ('dispose' moves no coin: the save's `open` pays it back at the next load.)
  function cutShort(reason) {
    const m = meal;
    if (!m) return;
    meal = null;
    if (m.paid && !m.eaten && reason !== 'dispose') {
      if (reason === 'reload' || reason === 'fell') {
        ctx.state.addCoins(m.item.price);
        delete sec().open;
        ctx.state.commit('martia');
      } else {
        eat(m);
        ctx.toast?.(COMMON.quick);
      }
    }
    lastMeal = record(m, `cut:${reason}`);
    clearDish(m);
    const w = m.house.waiter;
    if (w && reason === 'stood' && w.shown) sendHome(m.house, false);
    else sendHome(m.house, true);
    if (reason !== 'stood' && ctx.seated?.() === m.seat) ctx.standUp?.();
  }
  // a price a reload cut short, handed back from the section, and he is told so (RULINGS R43, review 4-3)
  function reload() {
    const s = read();
    if (!plain(s.open)) return false;
    const n = Number(s.open.coins) || 0;
    if (n > 0) ctx.state.addCoins(n);
    delete sec().open;
    ctx.state.commit('martia');
    if (n > 0) ctx.toast?.(fill(COMMON.reload, { coins: n }));
    return true;
  }

  function stepMeal(dt) {
    const m = meal;
    if (!m) return;
    m.since += dt;
    if (ctx.seated?.() !== m.seat) return cutShort('stood'); // (up by some other road than a key: moveTo, a panel)
    const w = m.house.waiter;
    if (!w) return finish(m, 'nobody');
    switch (m.phase) {
      case 'come':
        if (w.arrived) {
          faceSeat(m);
          m.phase = 'order';
          m.wait = 0;
        }
        break;
      case 'order':
        talkStep(m, dt, orderTalk, (ok) => afterOrder(m, ok));
        break;
      case 'fetch':
        if (w.arrived) {
          const hatch = P(`${m.h}Hatch`);
          w.face(hatch.x + Math.sin(hatch.facing), hatch.z + Math.cos(hatch.facing));
          m.phase = 'take';
          m.t = NUMBERS.takeDish;
        }
        break;
      case 'take':
        m.t -= dt;
        if (m.t <= 0) {
          m.dish = makeDish(lookOf(m));
          w.carry(m.dish, { high: true });
          m.phase = 'bring';
          const way = routeOf(m.house, { x: w.x, z: w.z }, m.serve);
          if (way.length) w.goTo(way, { pace: paceOf(m.house) });
        }
        break;
      case 'bring':
        if (w.arrived) {
          faceSeat(m);
          m.phase = 'spin';
          m.t = NUMBERS.spin;
          m.spinFrom = Math.atan2(m.seat.x - w.x, m.seat.z - w.z);
        }
        break;
      case 'spin':
        m.t -= dt;
        if (m.t <= 0) {
          w.group.rotation.y = m.spinFrom;
          setDown(m);
        }
        break;
      case 'set':
        m.t -= dt;
        if (m.t <= 0) setDown(m);
        break;
      case 'bow':
        m.t -= dt;
        if (m.t <= 0) {
          m.phase = 'serve';
          m.wait = 0;
        }
        break;
      case 'serve':
        talkStep(m, dt, serveTalk, (ok) => afterServe(m, ok));
        break;
      case 'short':
        talkStep(m, dt, shortTalk, () => finish(m, 'short'));
        break;
      default:
        break;
    }
  }
  // the flourish: a whole turn with the dish (after the figure's own update, which turns it back toward its want)
  function spinNow() {
    const m = meal;
    if (!m || m.phase !== 'spin' || !m.house.waiter) return;
    const k = clamp(1 - m.t / NUMBERS.spin, 0, 1);
    m.house.waiter.group.rotation.y = m.spinFrom + TAU * k;
  }

  // ---------------------------------------------------------------------------------------- the spots
  function refreshSpots() {
    const sitting = !!ctx.seated?.();
    for (const house of list) {
      const held = new Set(house.diners.map((d) => d.chair));
      house.spots.forEach((s, i) => {
        s.off = sitting || held.has(i);
      });
    }
  }

  // ---------------------------------------------------------------------------------------- the test world
  function command(args, fail) {
    const [word, arg] = args;
    const no = (line) => {
      if (typeof fail === 'function') fail(line);
      throw new Error(line);
    };
    // any meal cut short as if he stood up, and him up off a chair of ours (so he is never left sitting, every
    // chair off, with no meal)
    const clear = () => {
      cutShort('stood');
      const seat = ctx.seated?.();
      if (seat && list.some((house) => house.spots.some((s) => s.seat === seat))) ctx.standUp?.();
    };
    switch (String(word ?? '').toLowerCase()) {
      case 'at': {
        const n = Number(arg);
        if (!Number.isInteger(n) || n < 1 || n > ORDER.length) no(COMMAND.fail.house);
        if (!here()) no(COMMAND.fail.city);
        const house = houses[ORDER[n - 1]];
        clear();
        deal(house, ctx.player.pos, activeHouse(ctx.player.pos), today(), hourNow(), house.dealt === null);
        const held = new Set(house.diners.map((d) => d.chair));
        const i = house.spots.findIndex((s, k) => !held.has(k));
        if (i < 0) no(COMMAND.fail.full);
        const s = house.spots[i];
        ctx.moveTo({ x: s.x, z: s.z, facing: Math.atan2(s.seat.x - s.x, s.seat.z - s.z) });
        refreshSpots();
        return fill(COMMAND.done.at, { house: house.H.name });
      }
      case 'reset': {
        clear();
        const s = sec();
        for (const k of Object.keys(s)) delete s[k];
        ctx.state.commit('martia');
        return COMMAND.done.reset;
      }
      default:
        return no(COMMAND.fail.word);
    }
  }

  // ---------------------------------------------------------------------------------------- the district
  const district = {
    id: ID,
    update(dt) {
      if (!(dt >= 0) || !here()) return;
      const him = ctx.player.pos;
      const far = gapTo(S().rect, him) > NUMBERS.near;
      farNow = far;
      const active = far ? null : activeHouse(him);
      activeNow = active;
      if (!far) {
        const now = ctx.clock();
        const [date, hour] = [today(), now.getHours()];
        for (const house of list) if (gapTo(innerOf(house), him) <= NUMBERS.near) deal(house, him, active, date, hour);
        makeOne(him, active);
      }
      district.step(dt);
      arrange(him, meal ? meal.h : active, far);
      stepPeople(dt, him);
      spinNow();
      refreshSpots();
    },
    step(dt) {
      if (!(dt >= 0)) return;
      stepMeal(dt);
      for (const house of list) if (house.homeward && house.waiter?.arrived) settle(house, false);
    },
    interact(s) {
      if (!s || s.district !== ID || s.kind !== 'sit') return false;
      const house = houses[s.data?.house];
      if (!house || !s.seat) return false;
      if (meal) return true; // (he is at a meal already: nothing more)
      if (!ctx.sitDown(s.seat)) return false;
      begin(s);
      refreshSpots();
      return true;
    },
    state() {
      const s = read();
      const m = meal;
      return {
        far: farNow,
        active: activeNow,
        meal: m ? { h: m.h, phase: m.phase, item: m.item?.key ?? null, price: m.item?.price ?? 0, paid: m.paid, eaten: m.eaten, since: +m.since.toFixed(3), seat: m.spot.id, tries: m.tries, talking: m.asking, dish: !!m.dish } : null,
        last: lastMeal ? { ...lastMeal } : null,
        shown: Object.values(shownBy).reduce((a, b) => a + b, 0),
        shownBy: { ...shownBy },
        made: Object.fromEntries(list.map((x) => [x.h, (x.waiter ? 1 : 0) + x.diners.filter((d) => d.p).length])),
        diners: Object.fromEntries(list.map((x) => [x.h, x.diners.map((d) => d.chair)])),
        homeward: list.filter((x) => x.homeward).map((x) => x.h),
        seated: !!ctx.seated?.(),
        talking: !!m?.asking,
        timers: 0,
        visits: Object.fromEntries(ORDER.map((h) => [h, visitsOf(h)])),
        usual: Object.fromEntries(ORDER.map((h) => [h, usualOf(h)])),
        open: plain(s.open) ? { ...s.open } : null,
      };
    },
    abort(reason) {
      if (reason === 'reload') reload();
      cutShort(reason);
      refreshSpots();
    },
    vet(s) {
      if (!plain(s)) return false;
      for (const [k, v] of Object.entries(s)) {
        if (k === 'h') {
          if (!plain(v)) return false;
          for (const [h, row] of Object.entries(v)) {
            if (!HOUSES[h] || !plain(row)) return false;
            for (const [rk, rv] of Object.entries(row)) {
              if (rk === 'n') {
                if (!(Number.isInteger(rv) && rv >= 0 && rv <= NUMBERS.maxVisits)) return false;
              } else if (rk === 'usual') {
                if (!HOUSES[h].menu.some((it) => it.key === rv)) return false;
              } else return false;
            }
          }
        } else if (k === 'open') {
          if (!plain(v) || Object.keys(v).some((x) => x !== 'coins' && x !== 'date')) return false;
          if (!(Number.isInteger(v.coins) && v.coins >= 1 && v.coins <= MAX_PRICE)) return false;
          if (!(typeof v.date === 'string' && YMD.test(v.date))) return false;
        } else return false;
      }
      return true;
    },
    busy() {
      return false;
    },
    dispose() {
      cutShort('dispose');
      for (const house of list) {
        try {
          house.waiter?.dispose();
        } catch (e) {
          log(`${house.H.waiter.name} could not be taken away`, e);
        }
        house.waiter = null;
        for (const d of house.diners) {
          try {
            d.p?.dispose();
          } catch (e) {
            log('a diner could not be taken away', e);
          }
          d.p = null;
        }
      }
    },
    command,
    // (for the bench: the house's floor and its serve points, read-only use)
    floorOf: (h) => (here() && houses[h] ? floorOf(houses[h]) : null),
    serveOf: (spotId) => {
      const spot = here() ? S().spots.find((s) => s.id === spotId) : null;
      return spot && houses[spot.data?.house] ? serveOf(houses[spot.data.house], spot) : null;
    },
    routeOf: (h, from, to) => (here() && houses[h] ? routeOf(houses[h], from, to) : null),
    figures: (h) => (houses[h] ? { waiter: houses[h].waiter, diners: houses[h].diners.map((d) => d.p).filter(Boolean) } : null),
  };
  return district;
}

export { DATA };
