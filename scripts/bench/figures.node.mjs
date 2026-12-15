// MARTIA — THE ONE FIGURE BUDGET (RULINGS R22, R38), counted in plain node over the WHOLE city (a dev tool, not the game).
//   node scripts/bench/figures.node.mjs [--verbose]
// Owner: PEOPLE (the finish step's wave one, 2026-12-15).
//
// R22: at most 15 full figures in any view, shared by the districts, each with a ceiling of its own (the Strip 6, the
// smithy 2, the dining houses 5, the club 5 in the bar room or 6 in the vault, the square 10, the race 10: R37, R38).
// The six district benches each prove their own ceiling alone; this one builds the REAL world and city as main.js
// does, begins the glue with ALL SIX districts (martia.js DISTRICT_TABLE) and a stood-in game (never quiet: the
// contests, the riders' laps and the show bout all run), and stands him at every view of the weight table:
//   · city.mjs's fourteen city views (scripts/bench/martia.js CITY_VIEWS, copied there and here) and
//   · the join's seven district views (d-smithy, d-barroom, d-vault with the show bout on, d-r1 and d-r3 seated at a
//     table, d-stage with a contest on the stage, d-oval with the riders out and running),
// each by day (13:00) and at night (22:00), every district made BUSY as the join's weight table made it (a contest
// begun on the stage at each view, the riders' lap of the hour, the show bout in the vault). At every third frame
// of each view's stepping it counts, FROM THE VIEW'S EYE (the game's camera, 60° at 16:9, set as the weight table
// set it: the orbit 6 behind his head at a pitch of 0.38 looking where the view looks; the district views' own
// pitch and distance; the raised eye of city-over-wall), the full figures in sight: a drawn townsfolk figure (a
// visible `townfolk:` group whose every parent is visible; a rider and his horse one figure) any of whose skinned
// meshes three.js's own frustum test passes (the culling the renderer does), each told to the district whose site's
// ground it stands nearest. The crowd's walkers are one mesh of their own, PEOPLE's crowd budget (R22): not counted.
// It fails on a frame with more than 15 in sight, on a district over its own ceiling (its state().shown, in sight or
// not), and on a district's own count disagreeing with the figures drawn.
//
// AUDIENCES (R38): at d-oval with the riders out, at least 4 watchers are seated in the stand (on the stand's
// seats: `places.watchers`, each a seat of the kit's sit pose, none in a wall or another); at d-stage through the
// contest at least 4 watchers sit on the square's benches. The table of counts is printed (one row a view).
import './ascent-dom.mjs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const RealDate = Date;
const VERBOSE = process.argv.includes('--verbose');
const T0 = performance.now();
const faults = [];
let checks = 0;
const want = (ok, what) => {
  checks++;
  if (!ok) faults.push(what);
  return !!ok;
};
const say = (...a) => console.log(...a);
void path;
void fileURLToPath;

const THREE = await import('three');
const { buildWorld } = await import('../../src/scene/world.js');
const { toWorld, toMap, ROAD } = await import('../../src/scene/realm.js');
const S = await import('../../src/state/state.js');
const { DISTRICT_TABLE, initMartia } = await import('../../src/martia/martia.js');
const RACE_DATA = await import('../../src/martia/data/race.js');
const { DATA: CONTEST_DATA } = await import('../../src/martia/data/contest.js');
const { DATA: STALLS_DATA } = await import('../../src/martia/data/stalls.js');
const { DATA: SMITH_DATA } = await import('../../src/martia/data/smith.js');
const DINING_DATA = await import('../../src/martia/data/dining.js');
const CLUB_DATA = await import('../../src/martia/data/club.js');

const BUDGET = 15; // RULINGS R22
const SITE_OF = { strip: 'stalls', smithy: 'smith', restaurants: 'dining', bar: 'club', square: 'contest', racecourse: 'race' };
const CEILING = {
  stalls: STALLS_DATA.figures.max,
  smith: SMITH_DATA.figures?.max ?? 2,
  dining: DINING_DATA.NUMBERS.figures,
  club: Math.max(CLUB_DATA.NUMBERS.figures.bar, CLUB_DATA.NUMBERS.figures.vault),
  contest: CONTEST_DATA.figures.max,
  race: RACE_DATA.NUMBERS.figures,
};
want(CEILING.contest === 10 && CEILING.race === 10, `the square's and the race's ceilings are ${CEILING.contest} and ${CEILING.race} (R38: 10 each)`);

// ---------------------------------------------------------------- the world and the real city, as main.js builds them
S.loadState();
const scene = new THREE.Scene();
let clockNow = new RealDate(2026, 5, 3, 13, 0, 30);
const world = buildWorld(scene, 'clock', () => clockNow, () => clockNow, { village: 'in', flaxwife: 'in', clerkwife: 'in', thatcher: 'in' });
const city = await world.martia.load();
want(['smithy', 'restaurants', 'bar', 'square', 'racecourse', 'strip'].every((id) => id in city.sites), `the real city's sites are ${Object.keys(city.sites)}`);
city.furnishAll?.();

// ---------------------------------------------------------------- the glue, all six districts, a stood-in game
const save = S.getState();
save.coins = 500;
const player = {
  pos: { x: 0, y: 0, z: 0 },
  riding: null,
  hp: 10,
  maxHp: 10,
  onHpChange: () => {},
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
  respawn(x, z) {
    this.pos.x = x;
    this.pos.z = z;
  },
  groundAt: () => 0,
  setEnabled() {},
  faceToward() {},
};
const runTalk = async (script) => {
  const box = { say: async (who, text, o = {}) => (o.replies ? o.replies.length - 1 : undefined), pause: async () => {}, wait: async (who, p) => p, left: () => false };
  await script(box);
  return true;
};
const game = {
  scene,
  world,
  player,
  camera: new THREE.PerspectiveCamera(60, 1.6, 0.1, 900),
  orbitCam: {},
  quiet: false,
  toast: () => {},
  caption: () => {},
  runTalk,
  talkTo: async (npc, script) => script(),
  talking: () => false,
  sfx: new Proxy({}, { get: () => () => {} }),
  foes: {},
  arts: {},
  ascent: {},
  hour: () => clockNow.getHours(),
  clock: () => clockNow,
  facts: () => ({ name: '', doneToday: [] }),
  openPanel: () => false,
  addCommands: () => {},
  state: { spendCoins: S.spendCoins, addCoins: S.addCoins, commit: S.commitMartia, hasMet: S.hasMet, meet: S.meet, getState: S.getState },
};
const glue = initMartia(game, { table: DISTRICT_TABLE });
const D = glue.districts;
want(DISTRICT_TABLE.every((r) => !!D[r.id]), `the glue made the districts ${Object.keys(D)} (all six wanted)`);
const ctx = glue.ctx;

const W = (mx, mz) => toWorld(mx, mz);
const shownOf = {
  stalls: () => D.stalls.state().shown,
  smith: () => D.smith.state().shown,
  dining: () => D.dining.state().shown,
  club: () => Object.values(D.club.state().shown ?? {}).reduce((a, b) => a + b, 0),
  contest: () => D.contest.state().shown,
  race: () => D.race.state().shown,
};
const NAMES = Object.keys(shownOf);
// every townsfolk figure drawn in the city: a visible `townfolk:` group (the outermost: a rider's horse holds his
// jockey) whose every parent is visible → [group]
function drawnFigures() {
  const out = [];
  const walk = (o) => {
    if (!o.visible) return;
    if (o.name?.startsWith('townfolk:')) {
      out.push(o);
      return;
    }
    for (const c of o.children) walk(c);
  };
  walk(city.live);
  return out;
}
// the game's camera at a view's eye
const camera = new THREE.PerspectiveCamera(60, 16 / 9, 0.1, 1000);
const frustum = new THREE.Frustum();
const projScreen = new THREE.Matrix4();
function eyeAt(eye, look) {
  camera.position.set(eye.x, eye.y, eye.z);
  camera.lookAt(look.x, look.y, look.z);
  camera.updateMatrixWorld(true);
  projScreen.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
  frustum.setFromProjectionMatrix(projScreen);
}
// the orbit as camera.js sets it: from his feet, the eye d along (sin yaw cos p, sin p, cos yaw cos p) from his
// head (1.4 up), looking at his head (1.25 up); yaw: from what is looked at, round behind him
function orbit(lookX, lookZ, pitch, d) {
  const p = player.pos;
  const yaw = Math.atan2(lookX - p.x, lookZ - p.z) + Math.PI;
  const eye = { x: p.x + Math.sin(yaw) * Math.cos(pitch) * d, y: 1.4 + Math.sin(pitch) * d, z: p.z + Math.cos(yaw) * Math.cos(pitch) * d };
  eyeAt(eye, { x: p.x, y: 1.25, z: p.z });
}
// a figure in sight: any skinned mesh of it passes the frustum (three's own test, as the renderer culls)
function inSight(g) {
  let seen = false;
  g.traverse((o) => {
    if (seen || !o.isMesh || !o.visible) return;
    if (o.frustumCulled === false || frustum.intersectsObject(o)) seen = true;
  });
  return seen;
}
// the district a figure belongs to: the site whose ground (its rects) it stands nearest
const gapToRect = (r, x, z) => {
  const dx = x - r.x;
  const dz = z - r.z;
  const u = Math.abs(dx * r.cos - dz * r.sin) - r.halfX;
  const w = Math.abs(dx * r.sin + dz * r.cos) - r.halfZ;
  return Math.hypot(Math.max(0, u), Math.max(0, w));
};
const v3 = new THREE.Vector3();
function districtOf(g) {
  g.getWorldPosition(v3);
  let best = null;
  let bestGap = Infinity;
  for (const [id, site] of Object.entries(city.sites)) {
    for (const r of site.rects?.length ? site.rects : [site.rect]) {
      const gap = gapToRect(r, v3.x, v3.z);
      if (gap < bestGap) [best, bestGap] = [SITE_OF[id], gap];
    }
  }
  return best;
}
const step = (dt) => glue.update(dt);

// ---------------------------------------------------------------- the views (the weight table's: city.mjs and the join's)
const CITY_VIEWS = {
  'city-south-gate': { him: [0, -19], look: [0, -70, 3] },
  'city-gate-square': { him: [4, -34], look: [-10, -44, 3] },
  'city-strip-south': { him: [0, -52], look: [0, -110, 3] },
  'city-strip-middle': { him: [-3, -100], look: [0, -150, 3] },
  'city-strip-north-n': { him: [0, -146], look: [0, -200, 4] },
  'city-strip-north-s': { him: [0, -150], look: [0, -90, 3] },
  'city-clock-square': { him: [-24, -157], look: [0, -179, 4] },
  'city-artificers': { him: [-60, -162], look: [-80, -185, 3] },
  'city-gear-street': { him: [-31, -179], look: [-70, -179, 3] },
  'city-north-avenue': { him: [0, -214], look: [0, -300, 4] },
  'city-bar-street': { him: [40, -200], look: [60, -205, 2] },
  'city-racecourse-gate': { him: [44, -123], look: [56, -123, 2.5] },
  'city-over-wall': { him: [60, 10], eye: [75, 20, 24], look: [0, -170, 0] },
  'city-road-180': { him: 'road-180', look: [0, -167, 6] },
};
const DISTRICT_VIEWS = ['d-smithy', 'd-barroom', 'd-vault', 'd-r1', 'd-r3', 'd-stage', 'd-oval'];
const sites = city.sites;
function place(name) {
  // → { n frames, until (a condition to step to), after (frames more) }; him stood there (or sat, or moved)
  let n = 240;
  let until = null;
  let after = 0;
  if (ctx.seated()) ctx.standUp?.();
  const v = CITY_VIEWS[name];
  let eye = null;
  if (v) {
    let h = v.him;
    if (h === 'road-180') {
      const R = world.realm ?? null;
      void R;
      // (the road beyond the walls where the city is 180 off, as city.mjs finds it)
      for (let d = ROAD.length; d > 0; d -= 0.5) {
        const p = ROAD.at(d);
        if (world.martia.gap(p.x, p.z) >= 180) {
          const m = toMap(p.x, p.z);
          h = [m.x, m.z];
          break;
        }
      }
    }
    const w = W(h[0], h[1]);
    player.respawn(w.x, w.z);
    const l = W(v.look[0], v.look[1]);
    if (v.eye) {
      const e = W(v.eye[0], v.eye[1]);
      eye = () => eyeAt({ x: e.x, y: v.eye[2], z: e.z }, { x: l.x, y: v.look[2], z: l.z });
    } else eye = () => orbit(l.x, l.z, 0.38, 6);
  } else if (name === 'd-smithy') {
    const m = sites.smithy.marks.street;
    const a = sites.smithy.places.anvil;
    const k = Math.hypot(m.x - a.x, m.z - a.z);
    player.respawn(m.x + ((m.x - a.x) / k) * 3, m.z + ((m.z - a.z) / k) * 3);
    eye = () => orbit(a.x, a.z, 0.18, 6);
  } else if (name === 'd-barroom') {
    const w = W(52, -207.6);
    player.respawn(w.x, w.z);
    const l = W(50.4, -217);
    eye = () => orbit(l.x, l.z, 0.32, 3.2);
  } else if (name === 'd-vault') {
    ctx.moveTo(sites.bar.marks.down);
    const w = W(49.5, -223.5);
    player.respawn(w.x, w.z);
    const l = W(57.2, -225);
    eye = () => orbit(l.x, l.z, 0.28, 3.0);
    n = 1200;
    until = () => D.club.state().show?.state === 'on';
    after = 60;
  } else if (name === 'd-r1' || name === 'd-r3') {
    D.dining.command(['at', name.slice(3)], (m) => {
      throw new Error(m);
    });
    const l = sites.restaurants.places[`${name.slice(2)}Inner`];
    eye = () => orbit(l.x, l.z, 0.35, 4.5);
  } else if (name === 'd-stage') {
    const s = sites.square.places.stage;
    player.respawn(s.x + Math.sin(s.facing) * (s.halfU + 4.5), s.z + Math.cos(s.facing) * (s.halfU + 4.5));
    eye = () => orbit(s.x, s.z, 0.14, 6.5);
    n = 900;
    until = () => (D.contest.state().t ?? 0) > 30;
  } else if (name === 'd-oval') {
    const w = W(65.6, -98);
    player.respawn(w.x, w.z);
    const l = W(105, -104);
    eye = () => orbit(l.x, l.z, 0.75, 14);
    n = 1800;
    until = () => D.race.state().show?.phase === 'run';
    after = 150;
  }
  return { n, until, after, eye };
}

const rows = [];
const worst = { total: 0, view: null };
let day = 0;
for (const hour of [13, 22]) {
  for (const name of [...Object.keys(CITY_VIEWS), ...DISTRICT_VIEWS]) {
    day++;
    clockNow = new RealDate(2026, 5, 3 + day, hour, 0, 30); // a fresh date: the riders' lap of the hour not yet run
    glue.setClock?.(null);
    const { n, until, after, eye } = place(name);
    D.contest.start(3); // a contest on the stage at every view (cut and begun again), as the weight table's
    const most = Object.fromEntries(NAMES.map((k) => [k, 0]));
    const sight = Object.fromEntries(NAMES.map((k) => [k, 0]));
    let total = 0;
    let shownTotal = 0;
    let drawnMost = 0;
    let disagree = null;
    let audience = { race: 0, contest: 0 };
    const look = () => {
      let sum = 0;
      for (const k of NAMES) {
        const s = shownOf[k]();
        most[k] = Math.max(most[k], s);
        sum += s;
        if (s > CEILING[k] && !faults.some((f) => f.startsWith(`${name} ${hour}:00: ${k}`))) want(false, `${name} ${hour}:00: ${k} shows ${s} (its ceiling ${CEILING[k]})`);
      }
      const drawn = drawnFigures();
      drawnMost = Math.max(drawnMost, drawn.length);
      if (drawn.length !== sum && !disagree) disagree = { sum, drawn: drawn.length, t: clockNow.toTimeString().slice(0, 8) };
      shownTotal = Math.max(shownTotal, sum);
      // from the eye
      eye();
      city.live.updateMatrixWorld(true);
      const now = Object.fromEntries(NAMES.map((k) => [k, 0]));
      let inView = 0;
      for (const g of drawn) {
        if (!inSight(g)) continue;
        inView++;
        const k = districtOf(g);
        if (k) now[k]++;
      }
      for (const k of NAMES) sight[k] = Math.max(sight[k], now[k]);
      total = Math.max(total, inView);
      const rs = D.race.state();
      if (rs.show?.phase === 'run' || rs.show?.phase === 'wait') audience.race = Math.max(audience.race, (rs.watchers ?? []).filter((w) => w.shown && w.seated).length);
      const cs = D.contest.state();
      if (cs.running) audience.contest = Math.max(audience.contest, D.contest.figures().filter((f) => f.kind === 'watcher' && f.shown && f.seated).length);
    };
    let i = 0;
    for (; i < n; i++) {
      step(1 / 30);
      if (i % 3 === 0) look();
      if (until && until()) break;
    }
    for (let k = 0; k < after; k++) {
      step(1 / 30);
      if (k % 3 === 0) look();
    }
    look();
    want(total <= BUDGET, `${name} at ${hour}:00: ${total} full figures in sight at once (≤ ${BUDGET}): ${NAMES.map((k) => `${k} ${sight[k]}`).join(', ')}`);
    want(!disagree, `${name} at ${hour}:00: the districts say ${disagree?.sum} shown, ${disagree?.drawn} townsfolk figures are drawn (at ${disagree?.t})`);
    if (until) want(until(), `${name} at ${hour}:00: the view was never made busy (${n} frames)`);
    if (name === 'd-oval') want(audience.race >= 4, `${name} at ${hour}:00: ${audience.race} watchers seated and shown in the stand while the riders ran (≥ 4)`);
    if (name === 'd-stage') want(audience.contest >= 4, `${name} at ${hour}:00: ${audience.contest} watchers seated and shown on the benches through the contest (≥ 4)`);
    if (total > worst.total) Object.assign(worst, { total, view: `${name} ${hour}:00` });
    rows.push({ name, hour, most, sight, total, shownTotal, drawnMost, audience, frames: i + after });
    if (ctx.seated()) ctx.standUp?.();
    D.dining.abort?.('left');
  }
}

// ---------------------------------------------------------------- the stand's watchers: seats of the kit's sit pose, clear of each other
{
  const P = sites.racecourse.places;
  const seats = P.watchers ?? [];
  want(seats.length >= 4, `the racecourse holds ${seats.length} watchers' seats (≥ 4)`);
  for (let a = 0; a < seats.length; a++) {
    for (let b = a + 1; b < seats.length; b++) want(Math.hypot(seats[a].x - seats[b].x, seats[a].z - seats[b].z) >= 0.9 || Math.abs((seats[a].floor ?? 0) - (seats[b].floor ?? 0)) > 0.3, `two watchers' seats ${a} and ${b} are within 0.9 of each other on one tier`);
    const sp = P.spectator;
    want(Math.hypot(seats[a].x - sp.x, seats[a].z - sp.z) >= 0.9 || (seats[a].floor ?? 0) > 0.3, `the watchers' seat ${a} is on the spectator's`);
  }
  // the stand itself, in the site's own map numbers (its layout): each watcher's hips over its tier's top, its back
  // (0.3 behind the hips) clear of the riser of the tier behind, its feet on the tier below, its shoulders clear of
  // the stand's ends and (on the front tier) of the roof's four posts — a body in no wall and no post
  const { PLAN } = await import('../../src/scene/martia/plan.js');
  const RC = await import('../../src/scene/martia/sites/racecourse.js');
  const { SEAT_H } = await import('../../src/scene/martia/townfolk.js');
  const L = RC.layoutOf(PLAN);
  const xf = L.stand.x1; // the front tier's front (the stand faces east: +x is before it)
  const depth = (xf - (L.lot.x0 + RC.LOT_WALL.t)) / RC.TIERS.n;
  const posts = [L.stand.z0 + 0.4, L.stand.z0 + 10, L.stand.z1 - 10, L.stand.z1 - 0.4];
  L.watchers.forEach((w, i) => {
    const behind = xf - depth * w.tier - w.mx; // how far behind its tier's front edge the seat is
    want(behind >= 0.2 && behind + 0.3 <= depth - 0.05, `the stand's watcher ${i}: its seat ${behind.toFixed(2)} behind its tier's front, the tier ${depth.toFixed(2)} deep (its back would be in the riser behind)`);
    want(Math.abs(w.floor - (w.tier === 0 ? 0 : SEAT_H + RC.TIERS.rise * (w.tier - 1))) < 1e-9, `the stand's watcher ${i}: its feet rest at ${w.floor}, not on the tier below`);
    want(w.mz - 0.35 >= L.stand.z0 + 0.5 && w.mz + 0.35 <= L.stand.z1 - 0.5, `the stand's watcher ${i}: in the stand's end`);
    if (w.tier === 0) want(posts.every((pz) => Math.abs(pz - w.mz) >= 0.9), `the stand's watcher ${i}: within 0.9 of a roof post`);
  });
  // the square's: the benches' seats its four watchers take are seats of the site's (one a watcher), apart
  const ws = sites.square.places.watchSeats.slice(0, CONTEST_DATA.figures.watchers);
  want(ws.length === CONTEST_DATA.figures.watchers && new Set(ws.map((s) => s.id)).size === ws.length, `the square's watchers have ${ws.length} seats of their own`);
  for (let a = 0; a < ws.length; a++) for (let b = a + 1; b < ws.length; b++) want(Math.hypot(ws[a].x - ws[b].x, ws[a].z - ws[b].z) >= 0.6, `two of the square's watchers' seats (${ws[a].id}, ${ws[b].id}) are within 0.6`);
}

// ---------------------------------------------------------------- the table
const pad = (s, n) => String(s).padEnd(n);
const head = `${pad('view', 24)}${pad('hour', 6)}${NAMES.map((k) => pad(k, 9)).join('')}${pad('IN SIGHT', 10)}${pad('shown', 7)}audience`;
const lines = rows.map((r) => `${pad(r.name, 24)}${pad(`${r.hour}:00`, 6)}${NAMES.map((k) => pad(`${r.sight[k]}/${r.most[k]}`, 9)).join('')}${pad(r.total, 10)}${pad(r.shownTotal, 7)}${r.name === 'd-oval' ? `stand ${r.audience.race}` : r.name === 'd-stage' ? `benches ${r.audience.contest}` : ''}`);
say(`the full figures at every view: each district's in sight / shown (its most over the view's stepping); IN SIGHT: the most in the eye's frustum at one frame (R22 ≤ ${BUDGET}); shown: the most shown at one frame anywhere:`);
say([head, ...lines].join('\n'));

const secs = ((performance.now() - T0) / 1000).toFixed(1);
if (faults.length) {
  say(`\n${faults.length} FAULTS (of ${checks} checks, ${secs} s):`);
  for (const f of faults.slice(0, 60)) say(`  ✗ ${f}`);
  process.exit(1);
}
say(`all good: ${checks} checks — ${rows.length} views (14 city, 7 district; by day and at night) with all six districts busy: at most ${worst.total} full figures at once (${worst.view}; ≤ ${BUDGET}), every district within its ceiling, the stand's and the benches' watchers ≥ 4 (the stand's seated clear of its risers, ends and posts; the benches' apart) (${secs} s)`);
process.exit(0);
