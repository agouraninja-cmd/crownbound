import * as THREE from 'three';
import { person, walker } from '../scene/martia/townfolk.js';
import { PALETTE } from '../scene/martia/faces.js';
import { DATA } from './data/contest.js';
import { SLOTS, PURPOSES, dayKey, contestAt, nextContest, program, boardLines, timeWords, purposeOf, seedOf } from './contestClock.js';

// THE CONTESTS — what happens in the Artificers' Square: the district `contest` of the site `square`. Owner: SQUARE
// (the square builder). LAZY: reached only through the Martia chunk (martia.js DISTRICT_TABLE row
// { id: 'contest', site: 'square', create: createContest, commands: COMMANDS }).
//
//   createContest(ctx) → { id: 'contest', update(dt), interact(spot) → handled, step(dt), state(), abort(reason),
//                          vet(section), busy(), dispose(),
//                          start(slot) → bool, startPurpose(word) → slot | −1, next() → { day, slot, purpose,
//                          start, tomorrow }, travel(word) → { x, z, facing, name, look } | null, figures() }
//   COMMANDS            the test world's ONE row: `contest` — contest go | next | start <slot | weapon | cyberware | robot>
//
// It reads its site ONLY through ctx.city.sites.square (WORLD): places.stage, .judges, .slates, .board, .stalls,
// .inventors, .watchSeats, marks.stage / .board, its spots (never written: a seat a watcher sits in answers E with
// DATA.benchTaken while he is there) and
// rects (its ground). Without that site (a bench's fixture city) it is a district that does nothing and answers no spot.
//
// THE CONTESTS (src/martia/contestClock.js, pure: every 15 minutes from 10:00 to 22:45, 173 s each). The head judge
// opens with the purpose in the owner's words; three artificers show their inventions in turn (the purpose's three,
// each ending WORKS or MISFIRES by a seed of the date and the slot); each of the three judges scores aloud with a
// remark of his own; the totals; the winner; the benches clap. TOLD IN CAPTIONS (ctx.caption, never the speech box:
// he can leave at any time), heard while he is on the square's ground or within DATA.hear of the stage.
//   BY THE CLOCK, never under ctx.quiet: a contest begins when the district's clock comes to its slot, and one he
//   arrives in the middle of is joined where it stands. The district's clock is ctx.clock() while that moves, and runs
//   on by dt from it while it stands pinned (`martia hour`, setClock, `contest next`): so a pinned clock still brings
//   the next contest round, and a contest begun by it plays whole.
//   BY HAND: start(slot) — the test world's `contest start` and the smoke's hook — runs that slot's contest of today
//   from its first beat, under quiet as well, whole; it cuts a contest already running. It is stepped by dt alone.
//   A contest is not his: he may come and go (abort('left') and 'stood' change nothing of it). Only a reload or a
//   travel ('reload', 'travel') cuts one begun by hand.
// WHAT MOVES (RULINGS R21), built here in ctx.city.live (WORLD) at the site's places, taken out in dispose(): ONE mesh
//   'martia-contest-live' — the inventions and their props on the stage (springs, torsion, clockwork and steam: never
//   a gun), and the chalked scores on the three slates; and the notice board's words 'martia-contest-board' (a canvas,
//   only where there is a document), redrawn when they change.
// PEOPLE (RULINGS R22), made lazily (one a frame, nearest first) with townfolk under ctx.city.live: the three judges
//   (seated at their bench, writing), the eight inventors (at their stalls, tinkering), the nine makers who show
//   (walkers on the stage, each on a lift of its own at the stage's height) and DATA.figures.watchers townsfolk who sit
//   on the benches and clap while a contest runs. Never more than DATA.figures.max (10, R38) shown: while a contest runs
//   the judges and its three makers first, then the watchers (what is left of the ten); between contests the nearest of
//   the judges and the inventors. A hidden inventor's stall still answers E: he is shown at once (the farthest shown
//   one hidden for him).
// BETWEEN CONTESTS (E): a pitch can be bought on the spot or after hearing its flaw. Inventions go to the
//   chest beside the cot, except the wind-up songbird which lives on a shelf. The pocket compass and spyglass
//   are prototypes. The judges' bench tells the next contest and says entries for
//   outsiders open "when the guild has its new rules written". The notice board is read; the watch spot tells what is
//   on; the benches seat him (ctx.sitDown(spot.seat)).
// STATE: one date per purchased id, including the original { songbird: 'YYYY-MM-DD' }. Nothing here
//   touches XP, streak or stamina. Time: dt only (no setTimeout, no Date.now, no Math.random); no ctx.later.

const SITE = 'square';
const ID = 'contest';
const goods = new Set(['songbird', ...Object.values(DATA.stalls).flatMap(row => row.pitches.map(p => p.id))]);
const TAU = Math.PI * 2;
const SCRATCH = new THREE.Color();
const rgb = (hex) => (SCRATCH.setHex(hex), [SCRATCH.r, SCRATCH.g, SCRATCH.b]);
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const ph = (t, a, b) => clamp((t - a) / (b - a), 0, 1);
const ease = (k) => k * k * (3 - 2 * k);
const fill = (text, map) => String(text).replace(/\{([a-z0-9]+)\}/gi, (m, k) => (k in map ? String(map[k]) : m));

// the colors of what moves (stone is never set here: RULINGS R36)
const COL = {
  brass: rgb(PALETTE.brass),
  copper: rgb(PALETTE.copper),
  iron: rgb(PALETTE.iron),
  steel: rgb(PALETTE.steel),
  timber: rgb(PALETTE.timber),
  timberDark: rgb(PALETTE.timberDark),
  verdigris: rgb(PALETTE.verdigris),
  canvas: rgb(PALETTE.canvas),
  straw: rgb(0xc9a65a),
  strawDark: rgb(0xa88a40),
  red: rgb(0xb7302b),
  blue: rgb(0x2d66a8),
  target: rgb(0xe7dcb9),
  chalk: rgb(0xeeece2),
  steam: rgb(0xe9ecee),
  walnut: rgb(0x7a5a3a),
  rope: rgb(0xc8a86a),
  pad: rgb(0x8a4a2a),
  pebble: rgb(0x8f9194),
  glass: rgb(0x9fc4d0),
  coals: rgb(0xd8642a),
};

// where things stand on the stage, in its own frame (u toward the benches, v across, y above its boards)
const MAKER = { u: 0.6, v: -3.5 };
const THING = { u: 0.6, v: -2.3 };
const TARGET = { u: 0.6, v: 5.2 };
// (the waiting makers stand ≥ 1.2 across from MAKER: at v −4.0 the third stood straight behind the one showing,
// and the benches saw only two makers)
const WAIT = [{ u: -1.9, v: -6.3 }, { u: -1.9, v: -5.5 }, { u: -1.9, v: -4.7 }];
const CRATE = { u: 0.6, v: -1.1 };
const DUMMY = { u: 0.6, v: -0.6 };

// ------------------------------------------------------------------------------------------------ the one writer
// a growable list of triangles in the WORLD, rewritten in place each frame it is needed (positions and colors)
function makeWriter(maxVerts, name, material) {
  const pos = new Float32Array(maxVerts * 3);
  const col = new Float32Array(maxVerts * 3);
  const nor = new Float32Array(maxVerts * 3);
  for (let i = 1; i < nor.length; i += 3) nor[i] = 1;
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3).setUsage(THREE.DynamicDrawUsage));
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3).setUsage(THREE.DynamicDrawUsage));
  geo.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  geo.setDrawRange(0, 0);
  const mesh = new THREE.Mesh(geo, material);
  mesh.name = name;
  mesh.visible = false; // (drawn only while it holds something: done())
  mesh.castShadow = false;
  mesh.receiveShadow = false;
  mesh.matrixAutoUpdate = false;
  mesh.frustumCulled = false; // (its bounds change every frame: it is drawn while he is near, and empty otherwise)
  let n = 0;
  let shownN = 0;
  let over = false;
  const w = {
    mesh,
    get count() {
      return n;
    },
    get over() {
      return over;
    },
    begin() {
      n = 0;
      over = false;
    },
    v(p, c) {
      if (n >= maxVerts) {
        over = true;
        return;
      }
      pos[n * 3] = p[0];
      pos[n * 3 + 1] = p[1];
      pos[n * 3 + 2] = p[2];
      col[n * 3] = c[0];
      col[n * 3 + 1] = c[1];
      col[n * 3 + 2] = c[2];
      n++;
    },
    tri(a, b, c, color) {
      w.v(a, color);
      w.v(b, color);
      w.v(c, color);
    },
    quad(a, b, c, d, color) {
      w.tri(a, b, c, color);
      w.tri(a, c, d, color);
    },
    // a box of a frame Q(a, h, c): all six faces
    box(Q, a0, a1, h0, h1, c0, c1, color) {
      w.quad(Q(a0, h1, c0), Q(a1, h1, c0), Q(a1, h1, c1), Q(a0, h1, c1), color);
      w.quad(Q(a0, h0, c0), Q(a0, h0, c1), Q(a1, h0, c1), Q(a1, h0, c0), color);
      w.quad(Q(a0, h0, c0), Q(a0, h0, c1), Q(a0, h1, c1), Q(a0, h1, c0), color);
      w.quad(Q(a1, h0, c0), Q(a1, h1, c0), Q(a1, h1, c1), Q(a1, h0, c1), color);
      w.quad(Q(a0, h0, c0), Q(a0, h1, c0), Q(a1, h1, c0), Q(a1, h0, c0), color);
      w.quad(Q(a0, h0, c1), Q(a1, h0, c1), Q(a1, h1, c1), Q(a0, h1, c1), color);
    },
    // a square rod between two WORLD points
    seg(a, b, r, color) {
      const dx = b[0] - a[0];
      const dy = b[1] - a[1];
      const dz = b[2] - a[2];
      const len = Math.hypot(dx, dy, dz) || 1;
      let sx = -dz;
      let sz = dx;
      const sl = Math.hypot(sx, sz);
      if (sl < 1e-6) {
        sx = 1;
        sz = 0;
      } else {
        sx /= sl;
        sz /= sl;
      }
      const ux = (dy * sz) / len;
      const uy = (dz * sx - dx * sz) / len;
      const uz = (-dy * sx) / len;
      const off = (p, i, j) => [p[0] + (sx * i + ux * j) * r, p[1] + uy * j * r, p[2] + (sz * i + uz * j) * r];
      const ring = [[1, 1], [-1, 1], [-1, -1], [1, -1]];
      for (let q = 0; q < 4; q++) {
        const [i0, j0] = ring[q];
        const [i1, j1] = ring[(q + 1) % 4];
        w.quad(off(a, i0, j0), off(a, i1, j1), off(b, i1, j1), off(b, i0, j0), color);
      }
    },
    // an upright cylinder in a frame (with its top)
    cyl(Q, a, c, r, h0, h1, k, color) {
      const at = (i, h) => Q(a + r * Math.cos((i / k) * TAU), h, c + r * Math.sin((i / k) * TAU));
      for (let i = 0; i < k; i++) {
        w.quad(at(i, h0), at(i + 1, h0), at(i + 1, h1), at(i, h1), color);
        w.tri(Q(a, h1, c), at(i, h1), at(i + 1, h1), color);
      }
    },
    // a round flat thing upright in a frame's (c, h) plane at depth a
    disc(Q, a, h, c, r, k, color, turn = 0) {
      for (let i = 0; i < k; i++) {
        const t0 = turn + (i / k) * TAU;
        const t1 = turn + ((i + 1) / k) * TAU;
        w.tri(Q(a, h, c), Q(a, h + r * Math.cos(t0), c + r * Math.sin(t0)), Q(a, h + r * Math.cos(t1), c + r * Math.sin(t1)), color);
      }
    },
    // a round thing lying in a frame's (a, c) plane at height h (a wheel seen from above, a lid)
    flat(Q, a, h, c, r, k, color) {
      for (let i = 0; i < k; i++) {
        const t0 = (i / k) * TAU;
        const t1 = ((i + 1) / k) * TAU;
        w.tri(Q(a, h, c), Q(a + r * Math.cos(t0), h, c + r * Math.sin(t0)), Q(a + r * Math.cos(t1), h, c + r * Math.sin(t1)), color);
      }
    },
    // a small round thing: two cones of six
    ball(Q, a, h, c, r, color) {
      const at = (i) => Q(a + r * Math.cos((i / 6) * TAU), h, c + r * Math.sin((i / 6) * TAU));
      for (let i = 0; i < 6; i++) {
        w.tri(at(i), at(i + 1), Q(a, h + r, c), color);
        w.tri(at(i), at(i + 1), Q(a, h - r, c), color);
      }
    },
    // a coiled spring, upright in a frame, as a zigzag of rods
    spring(Q, a, c, h0, h1, r, turns, color) {
      const n = Math.max(4, Math.round(turns * 6));
      let prev = Q(a + r, h0, c);
      for (let i = 1; i <= n; i++) {
        const t = (i / 6) * TAU;
        const next = Q(a + r * Math.cos(t), h0 + ((h1 - h0) * i) / n, c + r * Math.sin(t));
        w.seg(prev, next, 0.012, color);
        prev = next;
      }
    },
    done() {
      mesh.visible = n > 0; // RULINGS R37 (a): an empty writer is not drawn (three.js counts a call of nothing)
      if (n === 0 && shownN === 0) return; // (nothing then, nothing now: no upload)
      shownN = n;
      geo.setDrawRange(0, n);
      for (const a of [geo.attributes.position, geo.attributes.color]) {
        a.clearUpdateRanges();
        a.addUpdateRange(0, Math.max(3, n * 3));
        a.needsUpdate = true;
      }
    },
  };
  return w;
}

// a WORLD frame at a place: (u along its facing, y, v along (cos f, −sin f)) → [x, y, z] (the site's own frame)
function frameAt(x, z, f) {
  const sf = Math.sin(f);
  const cf = Math.cos(f);
  return (u, y, v) => [x + sf * u + cf * v, y, z + cf * u - sf * v];
}
// a frame turned th about the upright from a point (u0, y0, v0) of frame P: a along (cos th, sin th) of (u, v)
function turned(P, u0, y0, v0, th) {
  const c = Math.cos(th);
  const s = Math.sin(th);
  return (a, h, k) => P(u0 + a * c - k * s, y0 + h, v0 + a * s + k * c);
}
// a frame Q tipped by phi about its k axis at (a0, h0): phi > 0 lays what is upright toward +a
function tipped(Q, a0, h0, phi) {
  const c = Math.cos(phi);
  const s = Math.sin(phi);
  return (a, h, k) => Q(a0 + a * c + h * s, h0 - a * s + h * c, k);
}
// the distance from a WORLD point to a turned rect of the world (0 inside)
function gapTo(r, x, z) {
  const dx = x - r.x;
  const dz = z - r.z;
  const a = Math.abs(dx * r.cos - dz * r.sin) - r.halfX;
  const b = Math.abs(dx * r.sin + dz * r.cos) - r.halfZ;
  return Math.hypot(Math.max(0, a), Math.max(0, b));
}
// the seven strokes of a chalked figure, in a unit cell (x right 0…1, y up 0…1): a b c d e f g
const STROKES = { a: [0, 1, 1, 1], b: [1, 1, 1, 0.5], c: [1, 0.5, 1, 0], d: [0, 0, 1, 0], e: [0, 0.5, 0, 0], f: [0, 1, 0, 0.5], g: [0, 0.5, 1, 0.5] };
const DIGITS = ['abcdef', 'bc', 'abged', 'abgcd', 'fgbc', 'afgcd', 'afgedc', 'abc', 'abcdefg', 'abcfgd'];

// ================================================================================================= the inventions
// Each draws itself on the stage frame P (y above the boards) at tt seconds into its demonstration, WORKS or not.
// The beats (DATA.timing.demo): 0 intro, 5 wind, 12 act, 18 outcome, 25 react; its block is 44 s.
const DRAW = {
  bolt(w, P, tt, works) {
    const misfire = !works && tt >= 18;
    const spin = misfire ? Math.PI * ease(ph(tt, 18, 18.35)) : 0;
    const Q = turned(P, THING.u, 0, THING.v, Math.PI / 2 + spin); // a toward the target, k back toward the backdrop
    // the tripod and the stock
    w.seg(Q(0, 0, -0.32), Q(0.05, 0.86, 0), 0.025, COL.timberDark);
    w.seg(Q(-0.3, 0, 0.2), Q(0.05, 0.86, 0), 0.025, COL.timberDark);
    w.seg(Q(0.3, 0, 0.2), Q(0.05, 0.86, 0), 0.025, COL.timberDark);
    w.box(Q, -0.45, 0.5, 0.86, 0.96, -0.06, 0.06, COL.timber);
    w.spring(Q, 0.3, -0.12, 0.96, 1.12, 0.05, 2, COL.steel);
    w.spring(Q, 0.3, 0.12, 0.96, 1.12, 0.05, 2, COL.steel);
    // the spring arm: wound back, loosed at the outcome
    let ang = -1.1 * ease(ph(tt, 5, 11));
    if (tt >= 18) ang = -1.1 + 1.6 * ph(tt, 18, 18.12);
    const A = tipped(Q, 0.45, 0.96, ang);
    w.box(A, -0.04, 0.04, 0, 0.72, -0.05, 0.05, COL.brass);
    w.box(A, -0.07, 0.07, 0.66, 0.74, -0.16, 0.16, COL.brass);
    // its own little banner on a pole behind the stock: laid flat on the boards when the bolt pins it
    const fall = misfire ? ease(ph(tt, 18.3, 18.7)) * (Math.PI / 2) : 0;
    const B = tipped(turned(P, THING.u, 0, THING.v, Math.PI / 2), -0.75, 0, -fall);
    w.seg(B(0, 0, 0), B(0, 1.5, 0), 0.02, COL.timberDark);
    w.quad(B(0, 1.48, 0), B(0, 1.48, 0.42), B(0, 1.2, 0.42), B(0, 1.2, 0), COL.red);
    w.quad(B(0, 1.2, 0), B(0, 1.2, 0.42), B(0, 1.08, 0.21), B(0, 1.08, 0.21), COL.red);
    // the straw target at the far end, facing the thrower
    const T = turned(P, TARGET.u, 0, TARGET.v, -Math.PI / 2);
    const wob = works && tt >= 18.6 ? Math.sin((tt - 18.6) * 18) * 0.08 * Math.max(0, 1 - (tt - 18.6) / 1.5) : 0;
    const TT = tipped(T, 0, 0, wob);
    w.seg(TT(0.1, 0, -0.3), TT(0.1, 1.1, 0), 0.03, COL.timberDark);
    w.seg(TT(0.1, 0, 0.3), TT(0.1, 1.1, 0), 0.03, COL.timberDark);
    w.disc(TT, 0.05, 1.15, 0, 0.5, 12, COL.straw);
    w.disc(TT, 0.06, 1.15, 0, 0.33, 12, COL.red);
    w.disc(TT, 0.07, 1.15, 0, 0.18, 10, COL.target);
    w.disc(TT, 0.08, 1.15, 0, 0.07, 8, COL.red);
    // the bolt: in its groove, in flight, then stuck
    const from = Q(0.25, 1.02, 0);
    if (tt < 18) {
      w.seg(Q(-0.15, 1.02, 0), Q(0.45, 1.02, 0), 0.018, COL.iron);
    } else if (works) {
      const k = ph(tt, 18.05, 18.6);
      const end = TT(0.06, 1.15, 0);
      const at = (q) => [from[0] + (end[0] - from[0]) * q, from[1] + (end[1] - from[1]) * q + 0.4 * q * (1 - q) * 4 * 0.25, from[2] + (end[2] - from[2]) * q];
      const head = at(k);
      const tail = at(Math.max(0, k - 0.09));
      if (k < 1) w.seg(tail, head, 0.018, COL.iron);
      else w.seg(TT(0.06, 1.15, 0), TT(0.62, 1.17, 0), 0.018, COL.iron);
    } else {
      const k = ph(tt, 18.35, 18.55);
      const end = B(0, 1.3, 0.2);
      if (k < 1) {
        const head = [from[0] + (end[0] - from[0]) * k, from[1] + (end[1] - from[1]) * k, from[2] + (end[2] - from[2]) * k];
        w.seg(from, head, 0.018, COL.iron);
      } else {
        w.seg(B(0, 1.3, 0.2), B(0.35, 1.45, 0.2), 0.018, COL.iron);
      }
    }
  },

  lobber(w, P, tt, works) {
    const Q = turned(P, THING.u, 0, THING.v, Math.PI / 2);
    w.box(Q, -0.55, 0.55, 0, 0.18, -0.32, 0.32, COL.timber);
    for (const k of [-0.28, 0.28]) w.box(Q, 0.05, 0.15, 0.18, 0.72, k - 0.04, k + 0.04, COL.timberDark);
    w.box(Q, 0.4, 0.5, 0.18, 0.95, -0.3, 0.3, COL.timberDark); // the crossbar the arm slams into
    w.seg(Q(0.1, 0.55, -0.3), Q(0.1, 0.55, 0.3), 0.09, COL.rope); // the twisted skein
    // the key, turned as it winds
    const turn = ph(tt, 5, 11) * TAU * 3;
    w.seg(Q(0.1, 0.55, 0.32), Q(0.1 + 0.22 * Math.cos(turn), 0.55 + 0.22 * Math.sin(turn), 0.34), 0.025, COL.iron);
    // the arm: lying back, snapping up against the crossbar at the outcome
    let ang = -1.25;
    if (tt >= 18) ang = -1.25 + 1.55 * ph(tt, 18, 18.14);
    const A = tipped(Q, 0.1, 0.55, ang);
    w.box(A, -0.04, 0.04, 0, 0.85, -0.04, 0.04, COL.timber);
    w.box(A, -0.1, 0.1, 0.82, 0.9, -0.1, 0.1, COL.iron); // the cup
    // the barrel at the far end
    const T = turned(P, TARGET.u, 0, TARGET.v, -Math.PI / 2);
    w.cyl(T, 0, 0, 0.36, 0, 0.92, 10, COL.timber);
    for (const h of [0.15, 0.75]) w.cyl(T, 0, 0, 0.375, h, h + 0.06, 10, COL.iron);
    // the pebble
    const cup = A(0, 0.95, 0);
    if (tt < 18) w.ball((a, h, k) => [cup[0] + a, cup[1] + h, cup[2] + k], 0, 0, 0, 0.08, COL.pebble);
    else if (works) {
      const k = ph(tt, 18.1, 19.5);
      const end = T(0, 0.95, 0);
      if (k < 1) {
        const at = [cup[0] + (end[0] - cup[0]) * k, cup[1] + (end[1] - cup[1]) * k + 3.2 * 4 * k * (1 - k), cup[2] + (end[2] - cup[2]) * k];
        w.ball((a, h, c) => [at[0] + a, at[1] + h, at[2] + c], 0, 0, 0, 0.08, COL.pebble);
      }
    } else {
      // straight up, and down on the maker's hat; then off it onto the boards
      const head = P(MAKER.u, 1.82, MAKER.v);
      let at;
      if (tt < 19.9) {
        const k = ph(tt, 18.1, 19.9);
        at = [cup[0] + (head[0] - cup[0]) * k, cup[1] + (head[1] - cup[1]) * k + 4.2 * 4 * k * (1 - k), cup[2] + (head[2] - cup[2]) * k];
      } else {
        const k = ph(tt, 19.9, 20.5);
        const floor = P(MAKER.u + 0.5, 0.08, MAKER.v - 0.3);
        at = [head[0] + (floor[0] - head[0]) * k, head[1] + (floor[1] - head[1]) * k + 0.4 * 4 * k * (1 - k), head[2] + (floor[2] - head[2]) * k];
      }
      w.ball((a, h, c) => [at[0] + a, at[1] + h, at[2] + c], 0, 0, 0, 0.08, COL.pebble);
    }
  },

  harpoon(w, P, tt, works) {
    const Q = turned(P, THING.u, 0, THING.v, Math.PI / 2);
    for (const [a, k] of [[-0.3, -0.2], [-0.3, 0.2], [0.3, -0.2], [0.3, 0.2]]) w.seg(Q(a, 0, k), Q(a * 0.8, 0.55, k * 0.8), 0.03, COL.iron);
    // the boiler, lying along the way it throws, a chimney and a gauge
    for (let i = 0; i < 8; i++) {
      const t0 = (i / 8) * TAU;
      const t1 = ((i + 1) / 8) * TAU;
      const r = 0.24;
      w.quad(Q(-0.45, 0.78 + r * Math.cos(t0), r * Math.sin(t0)), Q(0.4, 0.78 + r * Math.cos(t0), r * Math.sin(t0)), Q(0.4, 0.78 + r * Math.cos(t1), r * Math.sin(t1)), Q(-0.45, 0.78 + r * Math.cos(t1), r * Math.sin(t1)), i % 2 ? COL.copper : COL.brass);
    }
    w.disc(Q, -0.46, 0.78, 0, 0.24, 8, COL.copper);
    w.cyl(Q, -0.25, 0, 0.06, 1.0, 1.42, 6, COL.iron);
    w.disc((a, h, k) => Q(k, h, a), 0.25, 0.82, -0.1, 0.09, 8, COL.canvas);
    // the tube
    w.seg(Q(0.35, 0.82, 0), Q(1.0, 0.82, 0), 0.05, COL.brass);
    // steam: a puff or two as it is stoked, a burst at the outcome
    const puffs = tt >= 5 && tt < 18 ? 2 : !works && tt >= 18 && tt < 21 ? 5 : works && tt >= 18 && tt < 19 ? 3 : 0;
    for (let i = 0; i < puffs; i++) {
      const k = (tt * 0.9 + i / puffs) % 1;
      const s = 0.06 + (puffs > 2 ? 0.22 : 0.12) * k;
      const h = 1.45 + 1.1 * k;
      w.box(Q, -0.25 - s, -0.25 + s, h - s, h + s, -s, s, COL.steam);
    }
    // the post at the far end
    const T = turned(P, TARGET.u, 0, TARGET.v, -Math.PI / 2);
    w.box(T, -0.14, 0.14, 0, 1.7, -0.14, 0.14, COL.timber);
    w.box(T, -0.3, 0.3, 0, 0.12, -0.3, 0.3, COL.timberDark);
    // the harpoon and its rope
    const mouth = Q(1.0, 0.82, 0);
    let tip;
    let tail;
    if (tt < 18) {
      tip = Q(1.15, 0.82, 0);
      tail = Q(0.45, 0.82, 0);
    } else if (works) {
      const k = ph(tt, 18.05, 18.4);
      const end = T(0.14, 0.95, 0);
      const back = T(0.95, 0.9, 0);
      const s0 = Q(1.15, 0.82, 0);
      const s1 = Q(0.45, 0.82, 0);
      tip = [s0[0] + (end[0] - s0[0]) * k, s0[1] + (end[1] - s0[1]) * k, s0[2] + (end[2] - s0[2]) * k];
      tail = [s1[0] + (back[0] - s1[0]) * k, s1[1] + (back[1] - s1[1]) * k, s1[2] + (back[2] - s1[2]) * k];
    } else {
      const slide = ph(tt, 18.6, 19.3);
      const drop = ph(tt, 19.3, 19.7);
      const R = tipped(Q, 1.0 + 0.5 * slide, 0.82, 0);
      tip = R(0.15 + 0.1 * drop, -0.78 * drop, 0);
      tail = R(-0.55 + 0.1 * drop, -0.78 * drop, 0.05 * drop);
    }
    w.seg(tail, tip, 0.02, COL.timberDark);
    // its head: a small iron point
    w.seg(tip, [tip[0] + (tip[0] - tail[0]) * 0.18, tip[1] + (tip[1] - tail[1]) * 0.18, tip[2] + (tip[2] - tail[2]) * 0.18], 0.045, COL.iron);
    // the rope from the tube's mouth to the harpoon's tail (taut when it flew; slack on the boards when it flopped)
    if (tt >= 18) {
      if (works) w.seg(mouth, tail, 0.012, COL.rope);
      else {
        const mid = [(mouth[0] + tail[0]) / 2, Math.min(mouth[1], tail[1]) - 0.1, (mouth[2] + tail[2]) / 2];
        w.seg(mouth, mid, 0.012, COL.rope);
        w.seg(mid, tail, 0.012, COL.rope);
      }
    }
  },

  grip(w, P, tt, works) {
    // the walnut on its block
    const N = turned(P, THING.u, 0, THING.v, Math.PI / 2);
    w.box(N, -0.16, 0.16, 0, 0.5, -0.16, 0.16, COL.timber);
    const split = works ? ph(tt, 18.35, 18.9) : 0;
    if (split === 0) w.ball(N, 0, 0.57, 0, 0.07, COL.walnut);
    else for (const s of [-1, 1]) w.ball(N, 0.02 * s, 0.57 - 0.5 * split * split, s * (0.08 + 0.25 * split), 0.055, COL.walnut);
    // the brass arm, strapped over the maker's own: from his elbow to his hand, before him
    const shake = !works && tt >= 18 ? Math.sin((tt - 18) * 14) * 0.09 : 0;
    const M = turned(P, MAKER.u, shake, MAKER.v, Math.PI / 2);
    const reach = tt >= 12 ? 0.25 * ease(ph(tt, 12, 14)) : 0;
    w.box(M, 0.2, 0.75 + reach, 0.95, 1.07, -0.3, -0.18, COL.brass);
    w.box(M, 0.25, 0.4, 0.92, 1.1, -0.33, -0.15, COL.copper); // the strap
    // the key at the elbow, turned as it is wound
    const kt = ph(tt, 5, 11) * TAU * 4;
    w.seg(M(0.2, 1.01, -0.33), M(0.2 + 0.12 * Math.cos(kt), 1.01 + 0.12 * Math.sin(kt), -0.36), 0.02, COL.iron);
    // three fingers: open, closing at the outcome (and opening again only if it works)
    let close = tt >= 18 ? ph(tt, 18, 18.3) : 0;
    if (works && tt >= 19.5) close = 1 - ph(tt, 19.5, 20);
    for (const k of [-0.32, -0.24, -0.16]) {
      const F = tipped(M, 0.75 + reach, 1.0, 0.9 - 0.9 * close);
      w.box(F, -0.025, 0.025, -0.02, 0.22, k - 0.025, k + 0.025, COL.brass);
    }
  },

  lens(w, P, tt, works, look) {
    // the brass tube at his eye, toward the notice board (look: its direction on the stage, as an angle of (u, v))
    const th = tt >= 12 ? look : 0;
    const E = turned(P, MAKER.u, 0, MAKER.v, th);
    let len = 0.12 + 0.55 * ease(ph(tt, 5, 10));
    if (!works && tt >= 18) len += 0.6 * ph(tt, 18, 18.25);
    w.box(E, 0.08, 0.16, 1.46, 1.6, -0.09, 0.09, COL.brass); // the eyepiece's strap and cup
    w.seg(E(0.12, 1.53, 0), E(0.12 + len * 0.4, 1.53, 0), 0.055, COL.brass);
    w.seg(E(0.12 + len * 0.4, 1.53, 0), E(0.12 + len * 0.75, 1.53, 0), 0.045, COL.copper);
    w.seg(E(0.12 + len * 0.75, 1.53, 0), E(0.12 + len, 1.53, 0), 0.037, COL.brass);
    // the lens: at the tube's end, or popped off and rolling away across the boards
    if (works || tt < 18.25) w.disc(E, 0.13 + len, 1.53, 0, 0.05, 8, COL.glass);
    else {
      const fly = ph(tt, 18.25, 18.7);
      const roll = ph(tt, 18.7, 23);
      const a = 0.13 + len + 0.5 * fly + 3.4 * (1 - (1 - roll) * (1 - roll));
      const h = fly < 1 ? 1.53 - 1.47 * fly * fly + 0.2 * fly * (1 - fly) : 0.06;
      w.disc(E, a, h, 0, 0.06, 8, COL.glass, a * 12);
      w.disc(E, a + 0.012, h, 0, 0.045, 8, COL.brass, a * 12);
    }
  },

  boots(w, P, tt, works, look, maker) {
    // the tall crate to land on
    const C = turned(P, CRATE.u, 0, CRATE.v, Math.PI / 2);
    w.box(C, -0.45, 0.45, 0, 1.0, -0.45, 0.45, COL.timber);
    for (const h of [0.02, 0.98]) w.box(C, -0.47, 0.47, h - 0.03, h + 0.03, -0.47, 0.47, COL.timberDark);
    // the springs at his heels, from their soles up to his feet (maker: { x, z, y, base, facing } in the WORLD:
    // y his feet, base the springs' soles — on what he stands on, or hanging under him in the air)
    if (!maker) return;
    const F = frameAt(maker.x, maker.z, maker.facing);
    for (const k of [-0.11, 0.11]) {
      w.spring(F, -0.05, k, maker.base, maker.y, 0.06, 3, COL.steel);
      w.box(F, -0.16, 0.12, maker.base - 0.03, maker.base, k - 0.06, k + 0.06, COL.brass);
    }
  },

  walker(w, P, tt, works) {
    // the straw man at the far end (a post, a stuffed body, arms of straw hanging at its sides: never a crossbar)
    const T = turned(P, TARGET.u, 0, TARGET.v, -Math.PI / 2);
    w.box(T, -0.05, 0.05, 0, 1.0, -0.05, 0.05, COL.timberDark);
    w.box(T, -0.16, 0.16, 0.75, 1.35, -0.24, 0.24, COL.straw);
    for (const k of [-0.3, 0.3]) w.box(T, -0.06, 0.06, 0.8, 1.25, k - 0.05, k + 0.05, COL.strawDark);
    const off = works ? ph(tt, 18.4, 19.5) : 0;
    if (off === 0) w.ball(T, 0, 1.5, 0, 0.15, COL.straw);
    else {
      // knocked clean off: up, over the stage's end, and down onto the square
      const end = P(TARGET.u + 0.2, -1.0 + 0.15, 8.4);
      const start = T(0, 1.5, 0);
      const at = [start[0] + (end[0] - start[0]) * off, start[1] + (end[1] - start[1]) * off + 1.6 * 4 * off * (1 - off), start[2] + (end[2] - start[2]) * off];
      w.ball((a, h, c) => [at[0] + a, at[1] + h, at[2] + c], 0, 0, 0, 0.15, COL.straw);
    }
    // Sir Clank: where he stands, which way, and how he goes
    let u = THING.u;
    let v = THING.v;
    let th = Math.PI / 2;
    let fallPhi = 0;
    let drop = 0;
    let stepping = false;
    if (works) {
      if (tt >= 12) {
        const k = ph(tt, 12, 17.8);
        v = THING.v + (TARGET.v - 0.85 - THING.v) * k;
        stepping = k > 0 && k < 1;
      }
    } else if (tt >= 12) {
      th = 0; // toward the benches
      const k = ph(tt, 12.3, 17.9);
      u = THING.u + (2.75 - THING.u) * k;
      stepping = k > 0 && k < 1;
      if (tt >= 18) {
        const f = ph(tt, 18, 18.55);
        u = 2.75 + 0.75 * f;
        fallPhi = (Math.PI / 2) * f;
        drop = (P(0, 0, 0)[1] - 0.2) * f * f; // (flat on his face on the square: the stage's height, less his chest)
      }
    }
    const base = turned(P, u, -drop, v, th);
    const R = tipped(base, 0, 0, fallPhi);
    const swing = stepping ? Math.sin(tt * 7) * 0.45 : 0;
    for (const [k, s] of [[-0.12, 1], [0.12, -1]]) {
      const L = tipped(R, 0, 0.56, swing * s);
      w.box(L, -0.07, 0.07, -0.56, 0, k - 0.06, k + 0.06, COL.brass);
    }
    w.box(R, -0.18, 0.18, 0.55, 1.08, -0.26, 0.26, COL.brass);
    w.box(R, 0.18, 0.2, 0.75, 0.9, -0.08, 0.08, COL.copper); // the dial on his chest
    w.box(R, -0.14, 0.14, 1.1, 1.36, -0.14, 0.14, COL.brass);
    w.box(R, 0.14, 0.16, 1.2, 1.25, -0.09, 0.09, COL.coals); // his eyes
    // his arms: swinging as he walks; the right one up and forward for the blow
    const punch = works ? ease(ph(tt, 17.9, 18.4)) * 2.2 : 0;
    for (const [k, s] of [[-0.31, -1], [0.31, 1]]) {
      const raise = k > 0 ? punch : 0;
      const L = tipped(R, 0, 1.02, -swing * s + raise);
      w.box(L, -0.05, 0.05, -0.48, 0, k - 0.05, k + 0.05, COL.brass);
      w.box(L, -0.08, 0.08, -0.6, -0.48, k - 0.08, k + 0.08, COL.copper);
    }
    // the great key in his back, turning as Mags winds it and while he goes
    const kt = tt * 5;
    w.seg(R(-0.18, 0.85, 0), R(-0.32, 0.85, 0), 0.02, COL.iron);
    w.seg(R(-0.32, 0.85 + 0.12 * Math.cos(kt), 0.12 * Math.sin(kt)), R(-0.32, 0.85 - 0.12 * Math.cos(kt), -0.12 * Math.sin(kt)), 0.025, COL.iron);
  },

  ram(w, P, tt, works) {
    // the straw man at the far end: rammed flat (laid back) when it works
    const T = turned(P, TARGET.u, 0, TARGET.v, -Math.PI / 2);
    const flat = works ? ease(ph(tt, 18.6, 19.0)) * (Math.PI / 2) : 0;
    const S = tipped(T, 0, 0, -flat);
    w.box(S, -0.05, 0.05, 0, 1.0, -0.05, 0.05, COL.timberDark);
    w.box(S, -0.16, 0.16, 0.75, 1.35, -0.24, 0.24, COL.straw);
    for (const k of [-0.3, 0.3]) w.box(S, -0.06, 0.06, 0.8, 1.25, k - 0.05, k + 0.05, COL.strawDark);
    w.ball(S, 0, 1.5, 0, 0.15, COL.straw);
    if (works && tt >= 18.6) {
      // straw everywhere
      const k = ph(tt, 18.6, 19.6);
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * TAU;
        const r = 0.3 + 1.2 * k;
        const h = 0.9 + 1.0 * 4 * k * (1 - k) - 0.85 * k;
        w.box(T, r * Math.cos(a) - 0.06, r * Math.cos(a) + 0.06, h, h + 0.03, r * Math.sin(a) - 0.02, r * Math.sin(a) + 0.02, COL.straw);
      }
    }
    // the ram: where it is and which way it faces
    let v = THING.v;
    let u = THING.u;
    let th = Math.PI / 2;
    if (works && tt >= 18) v = THING.v + (TARGET.v - 1.05 - THING.v) * ease(ph(tt, 18, 18.7));
    if (!works && tt >= 18) {
      const s = tt - 18;
      th = Math.PI / 2 + 0.9 * s * s * 0.5 + 0.3 * s;
      u = THING.u + 0.5 * Math.cos(th) * Math.min(1, s);
      v = THING.v + 0.5 * Math.sin(th) * Math.min(1, s);
    }
    const R = turned(P, u, 0, v, th);
    w.box(R, -0.55, 0.45, 0.22, 0.72, -0.3, 0.3, COL.copper);
    w.seg(R(-0.5, 0.95, 0), R(0.35, 0.95, 0), 0.2, COL.brass); // the boiler
    w.cyl(R, -0.35, 0, 0.07, 1.1, 1.55, 6, COL.iron); // the chimney
    w.box(R, 0.45, 0.78, 0.3, 0.7, -0.24, 0.24, COL.iron); // the ram's head
    for (const k of [-0.2, 0.2]) w.seg(R(0.7, 0.66, k), R(0.86, 0.9, k * 1.5), 0.03, COL.steel); // its horns
    // four wheels, their spokes turning with the ground covered (or spinning in place)
    const roll = works ? v * 4 : tt * (tt >= 18 ? 14 : tt >= 12 ? 3 : 0);
    for (const a of [-0.35, 0.3]) {
      for (const k of [-0.34, 0.34]) {
        const Wf = (aa, h, kk) => R(a + kk, h, k + aa * 0.01);
        w.disc(Wf, 0, 0.2, 0, 0.2, 8, COL.timberDark, roll);
        w.seg(R(a + 0.17 * Math.sin(roll), 0.2 + 0.17 * Math.cos(roll), k * 1.04), R(a - 0.17 * Math.sin(roll), 0.2 - 0.17 * Math.cos(roll), k * 1.04), 0.02, COL.brass);
      }
    }
    // steam from the chimney, thick as it charges or spins
    const puffs = tt >= 5 ? (tt >= 18 ? 4 : 2) : 0;
    for (let i = 0; i < puffs; i++) {
      const k = (tt * 1.1 + i / puffs) % 1;
      const s = 0.06 + 0.14 * k;
      const h = 1.6 + 1.0 * k;
      w.box(R, -0.35 - s - 0.4 * k, -0.35 + s - 0.4 * k, h - s, h + s, -s, s, COL.steam);
    }
  },

  boxer(w, P, tt, works) {
    // the padded dummy: wobbling as it is hit, toppled when it works
    const D = turned(P, DUMMY.u, 0, DUMMY.v, -Math.PI / 2);
    let tilt = 0;
    if (works && tt >= 18) tilt = tt < 20 ? Math.sin((tt - 18) * 9) * 0.12 * (tt - 18) : -(Math.PI / 2) * ease(ph(tt, 20, 20.6));
    const DD = tipped(D, 0, 0, tilt);
    w.flat(D, 0, 0.04, 0, 0.32, 8, COL.timberDark);
    w.cyl(DD, 0, 0, 0.21, 0.04, 1.3, 8, COL.pad);
    // Tinny Tock: squat, his fists on springs
    const sitDown = !works ? ease(ph(tt, 21, 22)) * 0.28 : 0;
    const bob = tt >= 5 && !(sitDown > 0) ? Math.abs(Math.sin(tt * 5)) * 0.05 : 0;
    const R = turned(P, THING.u, bob - sitDown, THING.v, Math.PI / 2);
    w.box(R, -0.1, 0.1, 0, 0.35, -0.2, -0.06, COL.brass);
    w.box(R, -0.1, 0.1, 0, 0.35, 0.06, 0.2, COL.brass);
    w.box(R, -0.22, 0.22, 0.35, 0.95, -0.3, 0.3, COL.brass);
    w.box(R, -0.13, 0.13, 0.97, 1.2, -0.13, 0.13, COL.brass);
    w.box(R, 0.13, 0.15, 1.05, 1.1, -0.08, 0.08, COL.coals);
    // jabs: brisk when it works; slower and slower, then none, when it misfires
    const jab = (side) => {
      if (tt < 12) return 0.05;
      let rate = 1.4;
      let t = tt - 12;
      if (tt >= 18) {
        if (works) {
          rate = 2.6;
          t = tt - 18;
          if (tt >= 20.4) return 0.05;
        } else {
          const s = tt - 18;
          if (s > 3) return 0.05;
          rate = 1.4 * (1 - s / 3.2);
        }
      }
      const p = (t * rate + (side > 0 ? 0.5 : 0)) % 1;
      return 0.05 + 0.5 * Math.max(0, Math.sin(p * TAU));
    };
    for (const k of [-0.24, 0.24]) {
      const e = jab(k);
      w.spring((a, h, c) => R(h, a, c), 0.85, k, 0.15, 0.25 + e, 0.05, 2.5, COL.steel); // (laid along a: the spring's own frame turned)
      w.box(R, 0.25 + e, 0.47 + e, 0.72, 0.95, k - 0.11, k + 0.11, COL.red);
    }
    // the key, and a snore of steam from his head when he has sat down
    w.seg(R(-0.22, 0.7, 0), R(-0.38, 0.7, 0), 0.02, COL.iron);
    if (!works && tt >= 22) {
      const k = ((tt - 22) / 2.5) % 1;
      const s = 0.05 + 0.15 * k;
      w.box(R, -s, s, 1.25 + 0.8 * k - s, 1.25 + 0.8 * k + s, -s, s, COL.steam);
    }
  },
};

// ================================================================================================= the district
export function createContest(ctx) {
  const site = ctx.city?.sites?.[SITE] ?? null;
  const places = site?.places ?? {};
  const spots = new Map((site?.spots ?? []).map((s) => [s.id, s]));
  const rects = site?.rects ?? [];
  const live = ctx.city?.live ?? null;
  const stage = places.stage ?? null;
  const judgeSeats = Array.isArray(places.judges) ? places.judges : [];
  const slates = Array.isArray(places.slates) ? places.slates : [];
  const boardAt = places.board ?? null;
  const inventorAt = new Map((Array.isArray(places.inventors) ? places.inventors : []).filter((s) => DATA.stalls[s.id]).map((s) => [s.id, s]));
  const watchSeats = (Array.isArray(places.watchSeats) ? places.watchSeats : []).filter((s) => spots.get(s.id)?.seat);
  const SP = stage ? frameAt(stage.x, stage.z, stage.facing) : null;
  const P = SP ? (u, y, v) => SP(u, stage.top + y, v) : null; // the stage's frame, y above its boards
  const world = (u, v) => {
    const [x, , z] = SP(u, 0, v);
    return { x, z };
  };
  // the way along +v and along +u, as a WORLD facing (rotation.y)
  const facingV = stage ? stage.facing + Math.PI / 2 : 0;
  const facingU = stage ? stage.facing : 0;
  // the notice board, as an angle of the stage's (u, v) from the maker's place (the Far-Seer looks there)
  let lookBoard = Math.PI / 4;
  if (stage && boardAt) {
    const dx = boardAt.x - stage.x;
    const dz = boardAt.z - stage.z;
    const sf = Math.sin(stage.facing);
    const cf = Math.cos(stage.facing);
    const bu = dx * sf + dz * cf;
    const bv = dx * cf - dz * sf;
    lookBoard = Math.atan2(bv - MAKER.v, bu - MAKER.u);
  }

  // ---------------------------------------------------------------- the clock: ctx.clock(), run on by dt while it stands
  let own = null; // ms
  let lastClock = null;
  function readClock() {
    const d = ctx.clock?.();
    const t = d && typeof d.getTime === 'function' ? d.getTime() : NaN;
    return Number.isFinite(t) ? t : null;
  }
  function tickTime(dt) {
    const c = readClock();
    if (c === null) {
      if (own !== null) own += dt * 1000;
      return;
    }
    if (lastClock === null || c !== lastClock) own = c;
    else own += dt * 1000;
    lastClock = c;
  }
  const now = () => new Date(own ?? readClock() ?? 0);

  // ---------------------------------------------------------------- where he is
  function him() {
    const p = ctx.player?.pos;
    return p && Number.isFinite(p.x) && Number.isFinite(p.z) ? p : null;
  }
  const groundGap = (x, z) => (rects.length ? Math.min(...rects.map((r) => gapTo(r, x, z))) : Infinity);
  function hearing() {
    const p = him();
    if (!p || !stage) return 0;
    const d = Math.hypot(p.x - stage.x, p.z - stage.z);
    if (groundGap(p.x, p.z) <= 0.01 || d <= DATA.hear) return clamp(1 - d / (DATA.hear * 1.6), 0.25, 1);
    return 0;
  }

  // ---------------------------------------------------------------- people (made lazily, shown within the budget)
  const people = new Map(); // id → { id, kind, at, p, ... }
  DATA.judges.forEach((j, i) => {
    const seat = judgeSeats[i];
    if (seat) people.set(`judge-${j.id}`, { id: `judge-${j.id}`, kind: 'judge', judge: j, seat, at: { x: seat.x + Math.sin(seat.facing) * 0.3, z: seat.z + Math.cos(seat.facing) * 0.3, facing: seat.facing }, p: null });
  });
  for (const [id, at] of inventorAt) people.set(id, { id, kind: 'inventor', at, p: null, row: DATA.stalls[id] });
  if (stage) {
    for (const [id, inv] of Object.entries(DATA.inventions)) people.set(`maker-${id}`, { id: `maker-${id}`, kind: 'maker', inv: id, row: inv, at: null, p: null, lift: null, pose: 'wait', slot: 0 });
  }
  for (let i = 0; i < DATA.figures.watchers; i++) people.set(`watcher-${i}`, { id: `watcher-${i}`, kind: 'watcher', at: null, seat: null, spot: null, p: null, n: i });
  let made = 0;
  function make(e) {
    if (e.p || !live) return e.p;
    const seed = seedOf(`contest:${e.id}`);
    if (e.kind === 'judge') {
      e.p = person('judge', { parent: live, at: e.at, seat: { x: e.seat.x, z: e.seat.z, facing: e.seat.facing }, look: { woman: !!e.judge.woman }, chore: 'write', phase: (seed % 100) / 100, seed });
    } else if (e.kind === 'inventor') {
      e.p = person('artificer', { parent: live, at: { x: e.at.x, z: e.at.z, facing: e.at.facing }, look: { woman: !!e.row.woman, brass: e.row.brass ?? null }, chore: 'tinker', phase: (seed % 100) / 100, seed });
    } else if (e.kind === 'maker') {
      e.lift = new THREE.Group();
      e.lift.name = `martia-contest-lift-${e.inv}`;
      e.lift.position.y = stage.top;
      live.add(e.lift);
      const at = e.at ?? { ...world(WAIT[0].u, WAIT[0].v), facing: facingU };
      e.p = walker('artificer', { parent: e.lift, at, look: { woman: !!e.row.maker.woman, brass: e.row.maker.brass ?? null }, seed, pace: 1.3 });
    } else {
      const seat = e.seat ?? watchSeats[e.n] ?? null;
      if (!seat) return null;
      e.p = person('diner', { parent: live, at: { x: seat.x + Math.sin(seat.facing) * 0.3, z: seat.z + Math.cos(seat.facing) * 0.3, facing: seat.facing }, seat: { x: seat.x, z: seat.z, facing: seat.facing }, look: { woman: e.n % 2 === 1 }, seed });
      e.seatNow = seat;
    }
    e.p.show(false);
    made++;
    return e.p;
  }
  let pinned = null; // the one he is talking to: kept shown
  let chosen = new Set();
  let rankClock = Infinity;

  // ---------------------------------------------------------------- the contest running (null: none)
  let run = null; // { prog, t, how, key, beat, startMs, makers: [entry], speaking: entry | null }
  const done = new Set(); // keys of clock contests run, or cut (so one is never begun twice)
  let runs = 0;
  let wholes = 0;
  let cuts = 0;
  let last = null; // the last contest finished: { key, how, whole, winner, totals, fired, length }
  const captions = []; // (for the bench and the smoke: the lines captioned, the latest 200)
  const keyOf = (day, slot) => `${day}:${slot}`;

  function begin(day, slot, since, how) {
    if (!stage) return false;
    if (run) finish('cut');
    const prog = program(day, slot);
    run = { prog, t: since, how, key: keyOf(day, slot), startMs: now().getTime() - since * 1000, beat: -1, fired: 0, makers: prog.entrants.map((en) => people.get(`maker-${en.id}`)), speaking: null, watchers: [] };
    runs++;
    // the makers wait at the back of the stage, in the order they show
    run.makers.forEach((e, i) => {
      e.slot = i;
      e.pose = 'wait';
      e.at = { ...world(WAIT[i].u, WAIT[i].v), facing: facingU };
      if (e.p) {
        e.lift.position.y = stage.top;
        e.p.place(e.at);
      }
    });
    takeSeats();
    // beats more than a second old when it was joined: passed over, but the one in force is shown if there is time
    // left of it (the rest, the bell of a contest begun on time among them, are fired by step as they come)
    const beats = prog.beats;
    while (run.beat + 1 < beats.length && beats[run.beat + 1].t + 1 < since) run.beat++;
    if (run.beat >= 0) {
      const b = beats[run.beat];
      const left = b.hold - (since - b.t);
      if (left > 2) say(b, left);
    }
    poseMakers(true);
    rankClock = Infinity;
    return true;
  }
  function finish(how) {
    if (!run) return;
    const whole = how === 'whole';
    if (whole) wholes++;
    else cuts++;
    last = { key: run.key, how: run.how, whole, winner: run.prog.winner, totals: run.prog.totals.slice(), fired: run.fired, length: run.prog.length, purpose: run.prog.purpose };
    done.add(run.key);
    const at = contestAt(now());
    if (at) done.add(keyOf(at.day, at.slot)); // (a hand run's end never drops him into the clock's contest half-way)
    if (done.size > 400) done.delete(done.values().next().value);
    for (const e of run.makers) {
      e.pose = 'wait';
      e.p?.say?.(false);
      if (e.p) {
        e.p.show(false);
        e.lift.position.y = stage.top;
      }
    }
    run.speaking?.p?.say?.(false);
    leaveSeats();
    run = null;
    rankClock = Infinity;
    writeLive();
  }
  // the watchers' seats: the first free ones (never his). The seats' spots are the city's (one list, read by every
  // glue): they are never switched off here — a seat taken answers E with DATA.benchTaken while its watcher sits.
  const taken = new Set(); // seat spot ids a watcher sits in
  function takeSeats() {
    leaveSeats();
    const his = ctx.seated?.() ?? null;
    const free = watchSeats.filter((s) => {
      const sp = spots.get(s.id);
      return sp && sp.seat !== his;
    });
    let n = 0;
    for (const e of people.values()) {
      if (e.kind !== 'watcher') continue;
      const seat = free[n++] ?? null;
      e.seat = seat;
      if (!seat) continue;
      taken.add(seat.id);
      run.watchers.push(e);
      if (e.p && e.seatNow !== seat) {
        e.p.dispose();
        e.p = null;
        made--;
      }
    }
  }
  function leaveSeats() {
    taken.clear();
    for (const e of people.values()) if (e.kind === 'watcher') e.p?.show(false);
  }

  // ---------------------------------------------------------------- the beats
  function say(b, seconds) {
    if (hearing() > 0) {
      ctx.caption?.(b.line, Math.max(1.5, seconds));
      captions.push(b.line);
      if (captions.length > 200) captions.shift();
    }
  }
  const judgeOf = (id) => people.get(`judge-${id}`)?.p ?? null;
  const makerOf = (i) => run?.makers[i]?.p ?? null;
  function sound(name, ...args) {
    const v = hearing();
    if (v > 0) ctx.sfx?.[name]?.(...(args.length ? args : [v]));
  }
  function fire(b, late) {
    run.fired++;
    // who speaks: his mouth keeps time until the next beat
    run.speaking?.p?.say?.(false);
    run.speaking = null;
    const speaker = b.by ? people.get(`judge-${b.by}`) ?? people.get(`maker-${b.by}`) : null;
    if (speaker?.p) {
      speaker.p.say(true);
      run.speaking = speaker;
    }
    if (late < b.hold - 1) say(b, b.hold - late);
    if (late > 1) return; // (a beat passed over while nobody watched: no gesture, no sound)
    const v = hearing();
    const inv = b.i !== null ? DATA.inventions[run.prog.entrants[b.i]?.id] : null;
    const works = b.i !== null ? run.prog.entrants[b.i].works : true;
    switch (b.cue) {
      case 'bell':
        if (v) ctx.sfx?.stageBell?.(v);
        judgeOf('quill')?.wave();
        break;
      case 'purpose':
        if (v) ctx.sfx?.stageTune?.('circus', 0.5 * v);
        judgeOf('quill')?.point();
        break;
      case 'act':
        sound(b.i !== null && run.prog.entrants[b.i].id === 'harpoon' ? 'creak' : 'tap');
        break;
      case 'outcome':
        if (inv) sound(works ? inv.sound.works : inv.sound.misfire);
        if (works) for (const e of run.watchers) e.p?.clap();
        if (!works && run.prog.entrants[b.i].id === 'grip') judgeOf('quill')?.wave();
        break;
      case 'react':
        if (works) makerOf(b.i)?.bow();
        break;
      case 'score': {
        const j = people.get(`judge-${b.by}`)?.p;
        if (works) j?.nod();
        else j?.point();
        if (v) ctx.sfx?.clink?.(0.3 * v);
        break;
      }
      case 'winner':
        if (v) {
          ctx.sfx?.applause?.(v);
          ctx.sfx?.fanfare?.();
        }
        for (const e of run.watchers) e.p?.cheer();
        for (const j of DATA.judges) judgeOf(j.id)?.clap();
        run.makers.forEach((e, i) => (i === b.i ? e.p?.cheer() : e.p?.clap()));
        break;
      case 'thanks':
        makerOf(b.i)?.bow();
        break;
      case 'next':
        judgeOf('quill')?.wave();
        break;
      default:
        break;
    }
  }

  // ---------------------------------------------------------------- the makers on the stage
  const T = DATA.timing;
  function blockAt(t) {
    if (!run) return -1;
    const i = Math.floor((t - T.firstBlock) / T.block);
    return i >= 0 && i < run.prog.entrants.length ? i : -1;
  }
  // set each maker where he belongs at this point of the contest: walking there live, set there at once if joined
  function poseMakers(snap = false) {
    if (!run) return;
    const t = run.t;
    run.makers.forEach((e, i) => {
      const t0 = T.firstBlock + i * T.block;
      const want = t >= t0 && t < t0 + T.block ? 'demo' : 'wait';
      const spot = want === 'demo' ? MAKER : WAIT[i];
      const to = { ...world(spot.u, spot.v), facing: facingU };
      e.at = to;
      if (!e.p) {
        e.pose = want;
        return;
      }
      if (want !== e.pose || snap) {
        e.pose = want;
        e.look = null;
        e.lift.position.y = stage.top;
        if (snap) e.p.place(to);
        else e.p.goTo(to, { then: () => e.p?.face?.(to.x + Math.sin(facingU), to.z + Math.cos(facingU)) });
      }
      // which way he looks while he shows: at his invention from the wind to the end, else at the benches
      if (want === 'demo' && e.p.arrived) {
        const tt = t - t0;
        const id = run.prog.entrants[i].id;
        const look = tt < T.demo.wind || tt >= T.demo.react ? 'out' : id === 'lens' && tt >= T.demo.act ? 'board' : 'thing';
        if (look !== e.look) {
          e.look = look;
          if (look === 'out') e.p.face(to.x + Math.sin(facingU) * 3, to.z + Math.cos(facingU) * 3);
          else if (look === 'board') e.p.face(boardAt.x, boardAt.z);
          else {
            const tg = world(TARGET.u, TARGET.v);
            e.p.face(tg.x, tg.z);
          }
        }
      }
    });
    jump();
  }
  // the Spring-Heel Boots: the maker himself is lifted (his lift's height) and set along his leap
  let bootsAt = null; // { x, z, y, base, facing } (WORLD), for the springs
  function jump() {
    bootsAt = null;
    if (!run) return;
    const i = run.prog.entrants.findIndex((en) => en.id === 'boots');
    if (i < 0) return;
    const e = run.makers[i];
    const tt = run.t - (T.firstBlock + i * T.block);
    if (tt < 0 || tt >= T.block || !e.p) return;
    const works = run.prog.entrants[i].works;
    let y = 0.12; // his feet, above the boards: he stands on his springs
    let base = 0; // the springs' soles, above the boards
    let u = MAKER.u;
    let v = MAKER.v;
    if (tt >= T.demo.wind && tt < T.demo.outcome) y = 0.12 + 0.05 * Math.abs(Math.sin(tt * 6));
    if (tt >= T.demo.outcome) {
      if (works) {
        if (tt < 41) {
          // the leap onto the crate, and the bow up there
          const k = ph(tt, 18, 18.9);
          u = MAKER.u + (CRATE.u - MAKER.u) * k;
          v = MAKER.v + (CRATE.v - MAKER.v) * k;
          y = k < 1 ? 0.12 + (1.0 - 0.12) * k + 1.4 * 4 * k * (1 - k) : 1.12;
          base = k < 1 ? y - 0.12 : 1.0;
        } else {
          // and down again before he goes back to his place
          const k = ph(tt, 41, 41.6);
          u = CRATE.u + (MAKER.u - CRATE.u) * k;
          v = CRATE.v + (MAKER.v - CRATE.v) * k;
          y = 1.12 + (0.12 - 1.12) * k + 0.5 * 4 * k * (1 - k);
          base = k < 1 ? y - 0.12 : 0;
        }
      } else if (tt < T.block - 1) y = 0.12 + 0.9 * Math.abs(Math.sin(Math.PI * (tt - 18) * 1.3)); // and he cannot stop
    }
    const at = world(u, v);
    if (tt >= T.demo.outcome) e.p.place({ x: at.x, z: at.z, facing: facingV });
    e.lift.position.y = stage.top + y;
    bootsAt = { x: e.p.x, z: e.p.z, y: stage.top + y, base: stage.top + base, facing: facingV };
  }

  // ---------------------------------------------------------------- what moves: the stage's pieces and the slates
  let mesh = null; // the one writer
  let material = null;
  function buildMeshes() {
    if (mesh || !live || !stage) return;
    material = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true, side: THREE.DoubleSide });
    mesh = makeWriter(4000, 'martia-contest-live', material);
    live.add(mesh.mesh);
  }
  function writeLive() {
    if (!mesh) return;
    mesh.begin();
    const p = him();
    const near = p && Math.hypot(p.x - stage.x, p.z - stage.z) < DATA.drawWithin;
    if (run && near) {
      const i = blockAt(run.t);
      if (i >= 0) {
        const en = run.prog.entrants[i];
        const tt = run.t - (T.firstBlock + i * T.block);
        DRAW[en.id](mesh, P, tt, en.works, lookBoard, en.id === 'boots' ? bootsAt : null);
        writeSlates(i, tt);
      }
    }
    mesh.done();
  }
  // the scores chalked on the slates: each judge's for this demonstration, from the moment he gives it
  function writeSlates(i, tt) {
    T.demo.judges.forEach((at, k) => {
      if (tt < at || !slates[k]) return;
      const s = slates[k];
      const n = run.prog.scores[i][k];
      const Q = frameAt(s.x, s.z, s.facing); // its face looks along +u; +v is to the reader's right
      const ys = (s.y1 - s.y0) * 0.7;
      const yc = (s.y0 + s.y1) / 2;
      const digits = String(n).split('').map(Number);
      const wd = ys * 0.5;
      const gap = ys * 0.18;
      const total = digits.length * wd + (digits.length - 1) * gap;
      digits.forEach((d, j) => {
        const x0 = -total / 2 + j * (wd + gap);
        for (const st of DIGITS[d]) {
          const [ax, ay, bx, by] = STROKES[st];
          const A = Q(0.006, yc - ys / 2 + ay * ys, x0 + ax * wd);
          const B = Q(0.006, yc - ys / 2 + by * ys, x0 + bx * wd);
          // a stroke: a thin quad in the slate's plane, square to its way
          const horiz = ay === by;
          const r = 0.022;
          const dv = horiz ? 0 : r;
          const dy = horiz ? r : 0;
          mesh.quad([A[0] + Math.cos(s.facing) * dv, A[1] - dy, A[2] - Math.sin(s.facing) * dv], [A[0] - Math.cos(s.facing) * dv, A[1] + dy, A[2] + Math.sin(s.facing) * dv], [B[0] - Math.cos(s.facing) * dv, B[1] + dy, B[2] + Math.sin(s.facing) * dv], [B[0] + Math.cos(s.facing) * dv, B[1] - dy, B[2] - Math.sin(s.facing) * dv], COL.chalk);
        }
      });
    });
  }

  // the notice board's words: a canvas on one small plane (only where there is a document), redrawn as they change
  let board = null; // { mesh, canvas, ctx2d, map, text }
  let boardClock = Infinity;
  let boardText = '';
  function buildBoard() {
    if (board || !live || !boardAt || typeof document === 'undefined') return;
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = Math.round((512 * boardAt.h) / boardAt.w);
    const c2 = canvas.getContext?.('2d');
    if (!c2) return;
    const map = new THREE.CanvasTexture(canvas);
    map.colorSpace = THREE.SRGBColorSpace;
    map.anisotropy = 4;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(boardAt.w * 0.96, boardAt.h * 0.92), new THREE.MeshLambertMaterial({ map }));
    m.position.set(boardAt.x + Math.sin(boardAt.facing) * 0.006, boardAt.y, boardAt.z + Math.cos(boardAt.facing) * 0.006);
    m.rotation.y = boardAt.facing;
    m.name = 'martia-contest-board';
    m.receiveShadow = true;
    live.add(m);
    board = { mesh: m, canvas, c2, map };
    document.fonts?.ready?.then?.(() => {
      if (board) drawBoard(boardText.split('|'));
    });
  }
  function drawBoard(lines) {
    const { canvas, c2, map } = board;
    const W = canvas.width;
    const H = canvas.height;
    c2.fillStyle = '#e4dcc6';
    c2.fillRect(0, 0, W, H);
    c2.fillStyle = '#2b2118';
    c2.textAlign = 'center';
    c2.textBaseline = 'middle';
    const font = (px) => `${px}px 'IM Fell English', Georgia, serif`;
    const step = H / (lines.length + 0.6);
    lines.forEach((l, i) => {
      const start = i === 0 ? 46 : 32;
      c2.font = font(start);
      const wide = c2.measureText(l).width || 0;
      let size = start;
      while (size > 16 && (wide * size) / start > W * 0.92) size -= 2;
      c2.font = font(size);
      c2.fillText(l, W / 2, step * (i + 0.8));
    });
    map.needsUpdate = true;
  }

  // ---------------------------------------------------------------- the clockwork (step: no timer of the glue's)
  function step(dt) {
    if (!(dt >= 0) || !Number.isFinite(dt) || !stage) return;
    tickTime(dt);
    if (run && run.how === 'clock') {
      // the clock's contest keeps the clock's time: to its end, it plays out; a jump off it (the clock set elsewhere,
      // or back) cuts it
      const t = (now().getTime() - run.startMs) / 1000;
      if (ctx.quiet || !(t >= run.t - 1) || t > run.prog.length + 5) finish('cut');
      else run.t = Math.min(t, run.prog.length);
    } else if (run) run.t += dt;
    if (!run && !ctx.quiet) {
      const at = contestAt(now());
      if (at && !done.has(keyOf(at.day, at.slot))) begin(at.day, at.slot, at.since, 'clock');
    }
    if (!run) return;
    const beats = run.prog.beats;
    while (run && run.beat + 1 < beats.length && beats[run.beat + 1].t <= run.t) {
      run.beat++;
      fire(beats[run.beat], run.t - beats[run.beat].t);
    }
    if (run.t >= run.prog.length) finish('whole');
  }

  // ---------------------------------------------------------------- who is shown
  function choose(p) {
    const want = new Set();
    if (!p || groundGap(p.x, p.z) > DATA.figures.within) return want;
    const max = DATA.figures.max;
    const add = (id) => {
      if (want.size < max && people.has(id)) want.add(id);
    };
    if (pinned) add(pinned);
    if (run) {
      for (const j of DATA.judges) add(`judge-${j.id}`);
      for (const e of run.makers) add(e.id);
      for (const e of run.watchers) add(e.id);
    }
    // the rest (between contests, all of them): the nearest judges and inventors
    const rest = [];
    for (const e of people.values()) {
      if (want.has(e.id) || (e.kind !== 'inventor' && e.kind !== 'judge')) continue;
      rest.push([Math.hypot(e.at.x - p.x, e.at.z - p.z), e.id]);
    }
    rest.sort((a, b) => a[0] - b[0]);
    for (const [, id] of rest) add(id);
    return want;
  }
  function applyShown() {
    // hide first, then show: never more than the ceiling at any instant
    for (const e of people.values()) if (e.p && e.p.shown && !chosen.has(e.id)) e.p.show(false);
    for (const id of chosen) {
      const e = people.get(id);
      if (e?.p && !e.p.shown) e.p.show(true);
    }
  }
  function shownCount() {
    let n = 0;
    for (const e of people.values()) if (e.p?.shown) n++;
    return n;
  }
  // he pressed E by one who is hidden (or not yet made): shown at once, the farthest other one hidden for him
  function bring(id) {
    const e = people.get(id);
    if (!e) return null;
    make(e);
    pinned = id;
    if (!chosen.has(id)) {
      const p = him();
      const others = [...chosen].filter((x) => x !== id);
      if (others.length >= DATA.figures.max) {
        const where = (x) => {
          const en = people.get(x);
          const at = en.p ? { x: en.p.x, z: en.p.z } : en.at ?? { x: 0, z: 0 };
          return Math.hypot(at.x - (p?.x ?? 0), at.z - (p?.z ?? 0));
        };
        others.sort((a, b) => where(b) - where(a));
        chosen.delete(others[0]);
      }
      chosen.add(id);
      applyShown();
    }
    return e.p;
  }

  // ---------------------------------------------------------------- update: the clockwork, the people, the stage
  let tickClock = 0;
  function update(dt) {
    if (!(dt >= 0) || !Number.isFinite(dt) || !site || !stage) return;
    if (!mesh) buildMeshes();
    if (!board) buildBoard();
    step(dt);
    const p = him();
    rankClock += dt;
    if (rankClock >= DATA.figures.rerank) {
      rankClock = 0;
      chosen = choose(p);
      const missing = [...chosen].filter((id) => !people.get(id).p);
      if (missing.length) {
        const d = (id) => {
          const e = people.get(id);
          const at = e.at ?? e.seat ?? { x: stage.x, z: stage.z };
          return Math.hypot(at.x - p.x, at.z - p.z);
        };
        // the contest's own people first, then the nearest
        missing.sort((a, b) => (people.get(a).kind === 'maker' ? -1 : 0) - (people.get(b).kind === 'maker' ? -1 : 0) || d(a) - d(b));
        make(people.get(missing[0]));
        rankClock = DATA.figures.rerank; // (and the next one on the next frame)
      }
      applyShown();
    }
    poseMakers();
    const at = p ? { x: p.x, z: p.z } : null;
    for (const e of people.values()) {
      if (!e.p) continue;
      if (e.kind === 'maker') e.p.update(dt, at); // (a hidden walker still goes on along its way)
      else if (e.p.shown) e.p.update(dt, at);
      // a tinkerer's tap, heard only close by
      if (e.kind === 'inventor' && e.p.shown && e.p.hit === 'tick' && p) {
        const d = Math.hypot(e.at.x - p.x, e.at.z - p.z);
        if (d < 5) ctx.sfx?.tap?.(0.25 * (1 - d / 5));
      }
    }
    writeLive();
    tickClock += dt;
    if (board && tickClock >= 1) {
      tickClock = 0;
      const text = boardLines(now()).join('|');
      if (text !== boardText) {
        boardText = text;
        drawBoard(text.split('|'));
      }
    } else if (!board) tickClock = 0;
  }

  // ---------------------------------------------------------------- the talks
  let talking = false;
  const asked = new Map(); // stall id → how many times he has asked there (which of its pitches comes next)
  const voice = (name, fig) => (who, on) => {
    if (who === name) fig?.say?.(on);
  };
  async function talkWith(fig, name, script) {
    talking = true;
    try {
      const go = () => ctx.runTalk(script, { onVoice: voice(name, fig) });
      return ctx.talkTo ? await ctx.talkTo(fig, go) : await go();
    } finally {
      talking = false;
      if (pinned) {
        pinned = null;
        rankClock = Infinity;
      }
    }
  }
  const R = DATA.replies;
  function nextWords() {
    const n = nextContest(now());
    return { time: n.tomorrow ? `${timeWords(n.slot)} tomorrow` : timeWords(n.slot), title: DATA.purposes[n.purpose].title };
  }
  function pitchOf(id) {
    const row = DATA.stalls[id];
    const n = asked.get(id) ?? 0;
    asked.set(id, n + 1);
    return row.pitches[(seedOf(`contest-pitch:${dayKey(now())}:${id}`) + n) % row.pitches.length];
  }
  const owned = (id) => !!ctx.state.getState()?.martia?.[ID]?.[id];
  function buy(id, price) {
    // Recheck after the dialogue: a player might have spent coins while reading the offer.
    if (owned(id)) return 'owned';
    if (!ctx.state.spendCoins(price)?.ok) return 'short';
    ctx.state.martiaSave(ID)[id] = dayKey(now());
    ctx.state.commit('martia');
    return 'sold';
  }
  async function pitch(t, id) {
    const { name, pitches } = DATA.stalls[id];
    const sale = DATA.sale;
    let p = pitchOf(id);
    for (;;) {
      const other = pitches.find(item => item !== p);
      const offer = owned(p.id) ? fill(sale.tryAgain, p) : { text: fill(sale.buy, p), price: p.price };
      const replies = [R.catch, offer];
      if (other) replies.push(fill(sale.other, other));
      replies.push(R.notNow);
      const choice = await t.say(name, p.pitch, { replies, deliberate: true });
      if (choice === 2 && other) {
        p = other;
        continue;
      }
      if (choice === 0) {
        const after = await t.say(name, p.flaw, { replies: [R.pass, offer], deliberate: true });
        if (after !== 1) return t.say(name, p.bye);
      } else if (choice !== 1) return t.say(name, DATA.notNowBye);

      const result = buy(p.id, p.price);
      if (result === 'short') return t.say(name, sale.short);
      if (result === 'owned') {
        ctx.sfx?.[p.sound]?.(0.5);
        return t.say(name, p.result, { narrate: true });
      }
      ctx.sfx?.coin?.();
      ctx.toast?.(fill(sale.toast, p));
      return t.say(name, sale.sold);
    }
  }
  function stallTalk(id) {
    const row = DATA.stalls[id];
    const fig = bring(id);
    return talkWith(fig, row.name, (t) => pitch(t, id));
  }
  function curioTalk(id) {
    const row = DATA.stalls[id];
    const C = DATA.curio;
    const fig = bring(id);
    return talkWith(fig, row.name, async (t) => {
      const has = owned('songbird');
      const replies = [];
      const what = [];
      if (!has) {
        replies.push({ text: C.buy, price: C.price });
        what.push('buy');
      }
      replies.push(C.compassAsk, C.spyglassAsk, C.newAsk, R.notNow);
      what.push('compass', 'spyglass', 'new', 'no');
      // (deliberate while the songbird is for sale: a priced reply is never lit by default — RULINGS R43, review 4-2)
      const a = await t.say(row.name, has ? C.greetOwned : C.greet, { replies, deliberate: !has });
      switch (what[a]) {
        case 'buy': {
          const r = buy('songbird', C.price);
          if (r === 'sold') {
            await t.say(row.name, C.sold);
            ctx.toast?.(C.soldToast);
            ctx.sfx?.stageTune?.('lark', 0.5);
          } else if (r === 'short') await t.say(row.name, C.short);
          else await t.say(row.name, C.greetOwned);
          break;
        }
        case 'compass':
          await t.say(row.name, C.compass);
          break;
        case 'spyglass':
          await t.say(row.name, C.spyglass);
          break;
        case 'new':
          await pitch(t, id);
          break;
        default:
          await t.say(row.name, C.bye);
      }
    });
  }
  function judgesTalk() {
    const J = DATA.judgesTalk;
    const head = DATA.judges[0];
    const fig = bring(`judge-${head.id}`);
    const meetId = `martia:${ID}-${head.id}`;
    return talkWith(fig, head.name, async (t) => {
      const first = !ctx.state.hasMet?.(meetId);
      const a = await t.say(head.name, fill(first ? J.first : J.greet, nextWords()), { replies: [R.enter, R.who, R.notNow] });
      if (first) {
        ctx.state.meet?.(meetId);
        ctx.state.commit('martia');
      }
      if (a === 0) {
        await t.say(head.name, J.enterNo);
        await t.say(head.name, J.enterMore);
      } else if (a === 1) await t.say(head.name, J.who);
    });
  }
  function boardTalk(spot) {
    const lines = boardLines(now());
    const B = DATA.board;
    // (the talk's "npc" is the board's own face, so he turns to it and the camera frames him reading it)
    return talkWith(boardAt ? { x: boardAt.x, z: boardAt.z } : { x: spot.x, z: spot.z }, null, async (t) => {
      for (let i = 0; i < lines.length; i++) {
        const lastLine = i === lines.length - 1;
        const pick = await t.say(B.who, lines[i], { replies: lastLine ? [R.done] : [R.readOn, R.done] });
        if (pick === 1) break;
      }
    });
  }

  function interact(spot) {
    if (!site || !stage || !spot || spot.district !== ID || spots.get(spot.id) !== spot) return false;
    if (spot.off) return false;
    if (talking) return true; // (one talk at a time: the press is his, nothing else begins)
    const id = spot.id;
    const fail = (e) => console.error('Martia contest: a talk failed.', e);
    if (DATA.stalls[id]) {
      (DATA.stalls[id].curio ? curioTalk(id) : stallTalk(id)).catch(fail);
      return true;
    }
    if (id === 'judges') {
      if (run) ctx.toast?.(DATA.judgesTalk.busy);
      else judgesTalk().catch(fail);
      return true;
    }
    if (id === 'contest-board') {
      boardTalk(spot).catch(fail);
      return true;
    }
    if (id === 'contest-watch') {
      ctx.toast?.(run ? fill(DATA.watch.on, { title: run.prog.title }) : fill(DATA.watch.next, nextWords()));
      return true;
    }
    if (spot.kind === 'sit' && spot.seat) {
      if (ctx.seated?.() === spot.seat) return true; // (he is on it already: never "someone is sitting there")
      if (taken.has(spot.id) || !ctx.sitDown(spot.seat)) ctx.toast?.(DATA.benchTaken);
      return true;
    }
    return false;
  }

  // ---------------------------------------------------------------- cut short; the save; the test world's verbs
  function abort(reason) {
    // nothing of his is held here (the songbird is whole the moment he picks it): no coins to give back, no timer
    const seat = ctx.seated?.();
    if (reason !== 'stood' && seat && [...spots.values()].some((s) => s.seat === seat)) ctx.standUp?.();
    for (const e of people.values()) if (e.kind !== 'maker') e.p?.turnBack?.();
    pinned = null;
    rankClock = Infinity;
    // a contest begun by hand is the test world's: a reload or a travel cuts it (one by the clock is the city's)
    if (run && run.how === 'hand' && (reason === 'reload' || reason === 'travel')) finish('cut');
  }
  function vet(section) {
    if (!section || typeof section !== 'object' || Array.isArray(section)) return false;
    for (const [k, v] of Object.entries(section)) {
      if (!goods.has(k)) return false;
      if (typeof v !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(v)) return false;
    }
    return true;
  }
  function dispose() {
    if (run) finish('cut');
    for (const e of people.values()) {
      e.p?.dispose?.();
      e.p = null;
      e.lift?.removeFromParent();
      e.lift = null;
    }
    if (mesh) {
      mesh.mesh.removeFromParent();
      mesh.mesh.geometry.dispose();
      material.dispose();
      mesh = null;
    }
    if (board) {
      board.mesh.removeFromParent();
      board.mesh.geometry.dispose();
      board.mesh.material.dispose();
      board.map.dispose();
      board = null;
    }
  }
  function start(slot) {
    if (!stage || !Number.isInteger(slot) || slot < 0 || slot >= SLOTS) return false;
    return begin(dayKey(now()), slot, 0, 'hand');
  }
  function startPurpose(word) {
    if (!PURPOSES.includes(word)) return -1;
    const day = dayKey(now());
    for (let s = 0; s < SLOTS; s++) if (purposeOf(day, s) === word) return start(s) ? s : -1;
    return -1;
  }
  // where `contest go <word>` sets him: stage (the aisle before it) | board
  function travel(word) {
    const w = String(word ?? 'stage').toLowerCase();
    const m = site?.marks?.[w];
    if (!m) return null;
    return { x: m.x, z: m.z, facing: m.facing, name: w === 'board' ? 'the contest board' : 'the stage', look: w === 'board' ? { x: boardAt.x, z: boardAt.z } : { x: stage.x, z: stage.z } };
  }

  return {
    id: ID,
    update,
    interact,
    step,
    state: () => ({
      running: !!run,
      how: run?.how ?? null,
      key: run?.key ?? null,
      slot: run?.prog.slot ?? null,
      purpose: run?.prog.purpose ?? null,
      t: run ? run.t : null,
      beat: run ? run.beat : null,
      fired: run ? run.fired : null,
      length: run?.prog.length ?? null,
      entrants: run ? run.prog.entrants.map((e) => `${e.id}:${e.works ? 'works' : 'misfires'}`) : null,
      winner: run ? run.prog.entrants[run.prog.winner].id : null,
      clock: own,
      shown: shownCount(),
      made,
      runs,
      wholes,
      cuts,
      last,
      captions: captions.slice(),
      talking,
      songbird: owned('songbird'),
      inventions: [...goods].filter(id => id !== 'songbird' && owned(id)),
      drawn: mesh ? mesh.count : 0,
      drawnOver: mesh ? mesh.over : false,
      board: boardText,
      seatsTaken: [...taken],
      spotsOff: [...spots.values()].filter((s) => s.off).map((s) => s.id),
    }),
    abort,
    vet,
    busy: () => false,
    dispose,
    start,
    startPurpose,
    next: () => nextContest(now()),
    travel,
    // (for the bench and the smoke: the people as they stand — id, kind, shown, made, where)
    figures: () => [...people.values()].map((e) => ({ id: e.id, kind: e.kind, made: !!e.p, shown: !!e.p?.shown, x: e.p ? e.p.x : e.at?.x ?? null, z: e.p ? e.p.z : e.at?.z ?? null, seated: !!e.p?.seated })),
  };
}

// ---------------------------------------------------------------- the test world's one row (RULINGS R13)
export const COMMANDS = [
  {
    name: 'contest',
    group: 'Martia',
    usage: DATA.command.usage,
    about: DATA.command.about,
    run([verb, word], game, { fail }) {
      const d = game.martia?.districts?.contest;
      if (!d) fail('The city is not built yet: walk toward its walls, or “martia go gate”, first.');
      // (game.martia is main.js's DOOR — src/martia/door.js — which has no ctx of its own: the glue's is door.glue.ctx;
      // under ?smoke= window.__game.martia is the glue itself, whose ctx is its own)
      const cx = game.martia.glue?.ctx ?? game.martia.ctx ?? null;
      const v = String(verb ?? 'go').toLowerCase();
      if (v === 'go') {
        const to = d.travel(word ?? 'stage');
        if (!to) fail('Where? stage or board.');
        cx?.standUp?.(); // (off a bench first, if he sat on one)
        game.moveTo(to.x, to.z);
        game.face?.(to.look.x, to.look.z);
        return `He stands before ${to.name}.`;
      }
      if (v === 'next') {
        const n = d.next();
        const at = new Date(n.start.getTime() - 5000);
        game.martia.setClock?.(at);
        const quiet = cx?.quiet ? ' (Quiet: nothing begins by the clock. Use “contest start <slot>”.)' : '';
        return `The clock stands at ${at.toLocaleTimeString()}: slot ${n.slot}, ${DATA.purposes[n.purpose].title}, begins in 5 seconds.${quiet}`;
      }
      if (v === 'start') {
        const w = String(word ?? '').toLowerCase();
        if (/^\d+$/.test(w)) {
          const slot = Number(w);
          if (!d.start(slot)) fail(`No slot ${w}: 0 (10 AM) to ${SLOTS - 1} (10:45 PM).`);
          return `Contest ${slot} (${timeWords(slot)}) begins now: ${d.state().purpose}.`;
        }
        if (PURPOSES.includes(w)) {
          const slot = d.startPurpose(w);
          if (slot < 0) fail('It could not be started.');
          return `Contest ${slot} (${timeWords(slot)}) begins now: ${DATA.purposes[w].title}.`;
        }
        fail(`Use: ${DATA.command.usage}`);
      }
      fail(`Use: ${DATA.command.usage}`);
    },
  },
];

export { DATA };
