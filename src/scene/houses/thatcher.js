import { WASH, TIMBER, THATCHES, hull } from '../cottage.js';
import { span } from '../toft.js';
import { mesh, tone, makeRng } from '../meshUtils.js';
import { box, cyl, WOOD, WOOD_DARK, WOOD_PALE, ROPE } from '../kit.js';
import { LAYOUT } from '../layout.js';

// The thatcher’s cottage: a small plain house, and the neatest in the village
// — no moss on its thatch, the straw stacked tidily, the leeks in a straight
// row. What sets it apart is that he has at last got to his own roof: the
// front slope is being new-laid, gold straw from the track end and the old
// grey-gold beyond it, with the yealms waiting at the wall foot and the hazel
// he pins them down with.
//
// The man himself lives in src/folk/thatcher.js, and the roof goes on as the
// days go by: `c.today.laid` is how many courses of it are down (world.js
// reads it from the save — `thatchLaid()`, state.js). Left out (the house
// bench), it is as the house was first built and looked at: twelve. Each day
// one more goes on, strake by strake, and the ladders stand where he is at
// work; when the last is laid they are put by against the gable.

const NEW = THATCHES.new; // this harvest's straw: [eave, middle, ridge] course
const BOND = 0x8f7236; // the twist of straw a yealm is bound with
const HAZEL = 0xd8c8a0; // hazel split this week, white inside
const HAZEL_BARK = 0x7a6040;

// He lays a strake at a time — a lane of roof an arm's reach wide, from the
// eave up — and then shifts the ladder. Strake 0 is at the track-end verge
// (+u), and the work goes on toward the far gable (-u).
const STRAKE = 0.65;
const PROUD = 0.11; // how far a new course's butt stands off the old straw
const PLOT = LAYOUT.houses.find((h) => h.id === 'thatcher');
const VERGE = PLOT.length / 2 + 0.34; // a finger past the old verge, so the gable shows the new coat's edge
const STRAKES = Math.ceil((2 * VERGE) / STRAKE - 1e-6); // the last one is a narrow one, cut at the far verge
export const THATCH_COURSES = STRAKES * 3; // the whole front slope (CONFIG.folk.thatcher.roof.courses says the same)
export const THATCH_FIRST = 12; // as the house was first built: three strakes done to the ridge, and a stair of two more

// The order the courses go on: first the twelve the house was first seen with
// (every course within four of the verge's eave — the edge of the work
// climbing away like a stair), then each strake finished in turn, eave first.
const ORDER = (() => {
  const all = [];
  for (let k = 0; k < STRAKES; k++) for (let i = 0; i < 3; i++) all.push([k, i]);
  return [...all.filter(([k, i]) => k + i <= 4), ...all.filter(([k, i]) => k + i > 4)];
})();
const strakeAt = (k) => {
  const u1 = VERGE - k * STRAKE;
  return { u0: Math.max(u1 - STRAKE, -VERGE), u1, mid: (Math.max(u1 - STRAKE, -VERGE) + u1) / 2 };
};

// Where the work stands with `laid` courses down: how many each strake has,
// the course he is at (null once the roof is done), and the strake his ladder
// lies on — on the old straw past the edge of the work (as the house was first
// built: the stair's foot), or, for the last strake, on the new straw beside it.
export function roofPlan(laid = THATCH_FIRST) {
  const n = Math.max(0, Math.min(THATCH_COURSES, Math.round(laid)));
  const counts = new Array(STRAKES).fill(0);
  for (const [k] of ORDER.slice(0, n)) counts[k]++;
  if (n >= THATCH_COURSES) return { counts, done: true, work: null, ladder: null };
  const [w, i] = ORDER[n];
  const begun = counts.filter((c) => c > 0).length;
  const L = w === STRAKES - 1 ? w - 1 : Math.min(Math.max(w + 1, begun), STRAKES - 1);
  const ladderU = Math.max(-VERGE + 0.3, Math.min(VERGE - 0.3, strakeAt(L).mid));
  const workU = ladderU + Math.max(-0.34, Math.min(0.34, strakeAt(w).mid - ladderU)); // (as far aside as he can lay a handful, standing on it)
  return { counts, done: false, work: { strake: w, course: i, u: workU }, ladder: { strake: L, u: ladderU } };
}

// The front slope, measured off the kit's own roof: `run` from ridge to eave,
// at(u, down, up) a point `down` the rafters' line and `up` square off it, and
// thatch(down) how far up the old straw's surface lies there (each course of it
// stands a little prouder than the one below).
function frontSlope(c) {
  const sin = Math.sin(c.pitch);
  const cos = Math.cos(c.pitch);
  return {
    run: (c.peak - c.eave) / sin,
    apex: c.onRoof(1, 0, 0).y, // where the two slopes' straw meets
    at: (u, down, up) => [u, c.peak - sin * down + cos * up, cos * down + sin * up],
    thatch: (down) => (c.onRoof(1, 0, down).y - (c.peak - sin * down)) * cos,
  };
}

// the three courses of a strake, eave first — top: where it tucks under · butt: where it ends · on: a spot on the
// old course it covers · face: how deep the butt is cut. They lie over the kit's own three, each reaching a little
// lower so its butt hides the old course's edge.
const coursesOf = (run) => [
  { top: run * 0.565, butt: run + 0.1, on: run * 0.8, face: 0.26 },
  { top: run * 0.25, butt: run * 0.6, on: run * 0.5, face: 0.3 },
  { top: -0.13, butt: run * 0.285, on: run * 0.2, face: 0.3 },
];

// The new coat, strake by strake. Every course in it is a wedge: feathered
// out to nothing where it tucks under the course above, a hand thick at its
// butt, and the eave course cut off square below the old ragged fringe.
function layNewThatch(c, rng, { run, at, thatch }, counts) {
  const courses = coursesOf(run);
  const last = counts.reduce((m, n, k) => (n ? k : m), -1); // the strake laid last is the brightest
  counts.forEach((n, k) => {
    const { u0, u1 } = strakeAt(k);
    courses.slice(0, n).forEach(({ top, butt, on, face }, i) => {
      const skin = thatch(on);
      const end = butt + (rng() - 0.5) * 0.05; // no two butts are cut quite level
      const pts = [];
      for (const u of [u0, u1]) {
        const lip = at(u, end, skin + PROUD);
        // its feathered top and the underside sunk in the old straw below that, its lip, the foot of its cut face
        pts.push(at(u, top, skin), at(u, top, skin - 0.2), lip, [u, lip[1] - face, lip[2]]);
      }
      c.add(hull(pts), tone(NEW[i], 0.99 + (k / Math.max(1, last)) * 0.08 + rng() * 0.03));
    });
    if (n === 0 || n === courses.length) return;
    // the top course so far is held by a hazel sway until the next one covers it
    const { top, butt, on } = courses[n - 1];
    const [, y, z] = at(0, top + (butt - top) * 0.4, thatch(on) + PROUD * 0.4 + 0.02);
    c.add(box(u1 - u0 - 0.12, 0.03, 0.035), HAZEL_BARK, { x: (u0 + u1) / 2, y, z });
  });
}

// how far the straw a ladder lies on stands at u: the old coat, or new straw a course prouder
const strakeOf = (u) => Math.max(0, Math.min(STRAKES - 1, Math.floor((VERGE - u) / STRAKE)));
const lift = (counts, u) => (counts[strakeOf(u)] ? PROUD : 0);

// The ladder on the roof: a pole split down its length, rungs let into the
// halves, narrower at the head, its rungs at (i + ½)/8 of its length. It lies
// on the straw with its foot at the eave, hung on a rope thrown over the ridge
// and pegged down behind the house. Returns its line: foot and head (the rails'
// middle), for the man who climbs it.
const ROOF_RUNGS = 8;
function layRoofLadder(c, rng, { run, apex, at, thatch }, u, raise) {
  const up = thatch(run * 0.2) + 0.04 + raise; // it bears on the ridge course's edge and on the eave
  const foot = run - 0.02;
  const head = 0.22;
  const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
  const rails = [-1, 1].map((side) => [at(u + side * 0.23, foot, up), at(u + side * 0.17, head, up)]);
  for (const [a, b] of rails) span(c.g, a, b, 0.055, 0.055, tone(WOOD_PALE, 1.26 + rng() * 0.1)); // ash, and kept under cover: paler than the house's oak
  const rung = (t) => [mix(...rails[0], t), mix(...rails[1], t)];
  for (let i = 0; i < ROOF_RUNGS; i++) span(c.g, ...rung((i + 0.5) / ROOF_RUNGS), 0.04, 0.04, tone(WOOD_PALE, 1.12));

  const tie = mix(...rung(15 / 16), 0.5); // the top rung's middle
  const over = [u, apex + 0.17 + raise, 0]; // the ridge roll's back
  const [, ey, ez] = at(u, run + 0.19, thatch(run * 0.8) - 0.015);
  const eave = [u, ey, -ez]; // the lip of the back eave
  const pegV = -2.2;
  const peg = [u, c.ground(u, pegV) + 0.28, pegV - 0.09];
  for (const [p, q] of [[tie, over], [over, eave], [eave, peg]]) span(c.g, p, q, 0.03, 0.03, ROPE);
  c.at(u, pegV).add(mesh(cyl(0.03, 0.045, 0.62, 5), WOOD_DARK, { y: 0.06, z: -0.03, rx: -0.3 })); // driven in leaning from the pull
  return { foot: at(u, foot, up), head: at(u, head, up), rungs: Array.from({ length: ROOF_RUNGS }, (_, i) => (i + 0.5) / ROOF_RUNGS) };
}

// The short ladder that gets him up to the eave: stood in the yard under the
// roof ladder's foot and leaned against the thatch. Returns its line, as above.
function standEaveLadder(c, rng, top) {
  const lean = 0.27; // from upright, toward the wall
  const v = top[2] + top[1] * Math.tan(lean);
  const foot = [top[0], c.ground(top[0], v) + 0.02, v];
  const len = Math.hypot(top[1] - foot[1], top[2] - foot[2]);
  const n = Math.max(3, Math.round(len / 0.32));
  for (const s of [-1, 1]) span(c.g, [foot[0] + s * 0.2, foot[1] - 0.04, foot[2]], [top[0] + s * 0.2, top[1] + 0.12, top[2] - 0.03], 0.05, 0.05, tone(WOOD_PALE, 0.95 + rng() * 0.1));
  const at = (t) => foot.map((f, i) => f + (top[i] - f) * t);
  for (let i = 1; i < n; i++) {
    const p = at(i / n);
    span(c.g, [p[0] - 0.2, p[1], p[2]], [p[0] + 0.2, p[1], p[2]], 0.04, 0.04, WOOD);
  }
  return { foot, head: top, rungs: Array.from({ length: n - 1 }, (_, i) => (i + 1) / n) };
}

// A yealm: a double armful of wetted straw drawn straight and bound with a
// twist of its own — what the thatcher lays, as a mason lays stone. At (x, y,
// z) in g: lying, that is its middle and ry turns it on the ground; with a
// `lean` it stands, that is its butt, and it leans so far toward -z.
function yealm(g, rng, { x = 0, y = 0, z = 0, ry = 0, lean = null, len = 0.95 }) {
  const lying = lean === null;
  const turn = lying ? { ry, rz: Math.PI / 2 } : { rx: -lean };
  const axis = lying ? [-Math.cos(ry), 0, Math.sin(ry)] : [0, Math.cos(lean), -Math.sin(lean)];
  const from = lying ? len / 2 : 0; // how far from its butt (x, y, z) is
  const bond = len * (lying ? 0.5 : 0.58); // a standing one is bound nearer its head
  // a piece of it, `s` along from the butt
  const put = (geo, colour, s) => g.add(mesh(geo, colour, { x: x + axis[0] * (s - from), y: y + axis[1] * (s - from), z: z + axis[2] * (s - from), ...turn }));
  const straw = tone(NEW[1], 0.9 + rng() * 0.16);
  // pinched at the bond, splayed at both ends
  put(cyl(0.085, 0.155, bond, 6), straw, bond / 2);
  put(cyl(0.14, 0.085, len - bond, 6), straw, (bond + len) / 2);
  put(cyl(0.098, 0.098, 0.07, 6), BOND, bond);
}

// A burden of yealms carried up and hung on two spars, to hand beside the
// ladder a little above the course he is at, `mid` down the slope. Returns
// where it hangs (its middle).
function hangBurden(c, rng, { at, thatch }, u, mid, raise) {
  const rest = thatch(mid) + raise;
  for (const [down, shift] of [[mid - 0.14, -0.03], [mid + 0.14, 0.04]]) {
    const [x, y, z] = at(u + shift, down, rest + 0.13);
    yealm(c.g, rng, { x, y, z, len: 0.7 });
  }
  // the two spars, driven into the straw below it
  for (const side of [-1, 1]) {
    const [x, y, z] = at(u + side * 0.2, mid + 0.31, rest + 0.08);
    c.add(box(0.03, 0.3, 0.03), HAZEL, { x, y, z, rx: c.pitch });
  }
  return at(u, mid, rest + 0.13);
}

// Spars: hazel rods split and pointed, thrown down along x as they are made.
// Twisted double, each is the staple that pins a yealm to the roof.
function sparHeap(g, rng, n = 14) {
  for (let i = 0; i < n; i++) {
    const across = rng() < 0.2; // a few lie over the rest
    g.add(mesh(box(0.36 + rng() * 0.12, 0.024, 0.032), tone(rng() < 0.72 ? HAZEL : HAZEL_BARK, 0.9 + rng() * 0.18), {
      x: (rng() - 0.5) * 0.22, y: 0.02 + (i / n) * 0.16, z: (rng() - 0.5) * 0.16, ry: (across ? 1.1 : 0) + (rng() - 0.5) * 0.5, rz: (rng() - 0.5) * 0.2,
    }));
  }
}

// The straw bed: loose straw heaped along x under the eave, wetted from the
// tub and drawn out by the handful to make yealms.
function strawBed(g, rng) {
  const ring = (y, rx, rz, n) => Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2 + rng() * 0.5;
    const r = 0.82 + rng() * 0.3;
    return [Math.cos(a) * rx * r, y, Math.sin(a) * rz * r];
  });
  g.add(mesh(hull([...ring(-0.25, 0.7, 0.3, 7), ...ring(0.12, 0.56, 0.24, 6), ...ring(0.3, 0.26, 0.1, 4)]), tone(NEW[1], 0.95)));
  for (let i = 0; i < 6; i++) {
    const a = rng() * Math.PI * 2;
    g.add(mesh(box(0.36, 0.025, 0.05), tone(NEW[2], 0.9 + rng() * 0.14), { x: Math.cos(a) * 0.6, y: 0.03 + rng() * 0.2, z: Math.sin(a) * 0.22, ry: rng() * Math.PI, rz: (rng() - 0.5) * 0.5, shadow: false }));
  }
}

// The house was first built with the roof's pieces drawn from its own stream
// of chance, before the yard's. They are drawn from it still, as then, and
// thrown away — so everything after them in the yard is what it always was —
// and today's roof is built from a stream of its own.
function drawAsFirstBuilt(c, roof) {
  const LAID = [3, 3, 3, 2, 1];
  const courses = coursesOf(roof.run);
  LAID.forEach((n) => courses.slice(0, n).forEach(() => (c.rng(), c.rng()))); // each course: its butt's cut and its tone
  c.rng(), c.rng(); // the roof ladder's two rails
  c.rng(), c.rng(); // the burden's two yealms
}

export default {
  id: 'thatcher',
  name: 'The thatcher’s cottage',
  note: 'The thatcher’s cottage — he is finally redoing his own roof, and new gold straw goes up over the old gray, one strip at a time.',
  build(c) {
    c.shell({ eave: 1.55, pitch: 52, walls: 'daub', wash: WASH.daub, frame: 'box', timber: TIMBER.grey, roof: 'gable', thatch: 'straw' });
    c.door(...c.plot.door, { open: 0.5, live: true }); // his own (src/folk/thatcher.js): `open` is the old flat door's board count
    c.window('front', 1.3, { shutter: 'propped' });
    c.window('right', 0.45); // the gable looks on the field track
    c.smoke('hole', 0.4, { lit: true, side: -1 });

    const roof = frontSlope(c);
    drawAsFirstBuilt(c, roof);
    const plan = roofPlan(c.today?.laid ?? THATCH_FIRST);
    const rng = makeRng(c.plot.seed + 7 * (c.today?.laid ?? THATCH_FIRST));
    layNewThatch(c, rng, roof, plan.counts);
    if (!plan.done) {
      // the ladders where he is at work, and the burden of yealms beside them
      const u = plan.ladder.u;
      const raise = lift(plan.counts, u);
      const high = layRoofLadder(c, rng, roof, u, raise);
      const low = standEaveLadder(c, rng, [u, high.foot[1] - 0.06, high.foot[2] + 0.02]);
      c.block(u - 0.26, c.hz, u + 0.26, low.foot[2] + 0.12); // the eave ladder stands in the way
      // the burden hangs on the far side of the ladder from his work, a little above it, in reach of his free hand
      const course = coursesOf(roof.run)[plan.work.course];
      const side = Math.sign(u - plan.work.u) || 1;
      let bu = u + side * 0.42;
      if (Math.abs(bu) > VERGE - 0.2) bu = u - side * 0.72; // (no room past the ladder at the far gable: beyond his work instead)
      const mid = Math.max(0.85, Math.min(roof.run - 0.55, course.on - 0.35));
      const burden = hangBurden(c, rng, roof, bu, mid, lift(plan.counts, bu));
      // the places his body uses (src/folk/thatcher.js)
      const work = roof.at(plan.work.u, course.on + 0.05, roof.thatch(course.on) + PROUD * (plan.counts[plan.work.strake] > plan.work.course ? 1 : 0.6));
      c.mark('lowFoot', low.foot[0], low.foot[2], { y: low.foot[1], rungs: low.rungs });
      c.mark('lowHead', low.head[0], low.head[2], { y: low.head[1] });
      c.mark('roofFoot', high.foot[0], high.foot[2], { y: high.foot[1], rungs: high.rungs });
      c.mark('roofHead', high.head[0], high.head[2], { y: high.head[1] });
      c.mark('work', work[0], work[2], { y: work[1] });
      c.mark('burden', burden[0], burden[2], { y: burden[1] });
    }

    // ----- before the door: what goes up the ladder -----
    // The lane to the door comes along the front from the track end, so that
    // side keeps to the wall; the yealms are stacked at the far corner, out of
    // the eave ladder's way, along the gable's line.
    const stack = c.at(-2.6, 1.92, Math.PI / 2);
    for (const [z, y, ry] of [[-0.15, 0.12, 0.02], [0.15, 0.12, -0.03], [0.01, 0.35, 0.05]]) yealm(stack, c.rng, { y, z, ry });
    c.block(-2.84, c.hz - 0.06, -2.36, 2.4);
    c.mark('stack', -2.6, 2.3, { y: c.ground(-2.6, 1.92) + 0.45, face: Math.PI }); // where he takes up a yealm from it, facing the house
    c.beast(-2.6, 1.7, { kind: 'cat', lift: 0.45, ry: 0.4 + Math.PI / 2 }); // asleep on the warm straw
    // the rake he combs the new coat down with, the spars and the stool he points them on, and two yealms stood out of the way
    c.tool(0.5, c.hz + 0.37, { kind: 'rake', lean: 0.22 });
    sparHeap(c.at(0.98, c.hz + 0.38), c.rng);
    c.stool(1.4, c.hz + 0.42, { ry: 0.6 });
    c.mark('stool', 1.4, c.hz + 0.42, { y: c.ground(1.4, c.hz + 0.42) + 0.385 }); // its top, where he sits facing out
    for (const [u, lean] of [[1.74, 0.17], [2.02, 0.2]]) {
      yealm(c.at(u, c.hz + 0.32), c.rng, { lean });
      c.solid(u, c.hz + 0.3, 0.2);
    }
    // what has dropped from today's work, not yet swept up
    for (const [u, v, ry] of [[-0.72, 2.04, 2.6], [-0.28, 2.2, 0.17], [0.1, 1.95, 1.39], [0.44, 2.14, 0.52], [-1.02, 2.18, 1.92]]) {
      c.at(u, v, ry).add(mesh(box(0.2 + c.rng() * 0.16, 0.02, 0.035), tone(NEW[2], 0.92 + c.rng() * 0.12), { y: 0.012, shadow: false }));
    }
    // his short ladder, put by against the gable — while the roof is going on it stands at the eave instead (above)
    const shortLadder = c.ladder(c.hx + 0.27, -0.55, { len: 2.1, lean: 0.105, ry: Math.PI / 2 });
    if (!plan.done) shortLadder.removeFromParent();

    // ----- behind: where the spars are made and the straw is wetted -----
    const gads = c.at(-1.85, -c.hz - 0.42, Math.PI); // hazel rods from the coppice, leaned up to wait their turn at the block
    for (let i = 0; i < 6; i++) {
      const len = 1.3 + c.rng() * 0.25;
      gads.add(mesh(box(0.035, len, 0.035), tone(HAZEL_BARK, 0.85 + c.rng() * 0.3), { x: (i - 2.5) * 0.06, y: (len / 2) * 0.97, z: -len * 0.125 + (i % 2) * 0.04, rx: -0.25, rz: (c.rng() - 0.5) * 0.12 }));
    }
    c.chopBlock(-0.55, -2.0, { ry: 0.5 }); // where he splits them
    c.tub(0.45, -2.02, { r: 0.34 });
    c.bucket(-0.02, -1.88);
    strawBed(c.at(1.45, -1.97), c.rng);
    c.block(0.8, -2.28, 2.1, -c.hz);
    // the dung heap, kept small, and the leeks it goes on, along the end wall
    c.midden(-2.55, -2.0, { r: 0.36 });
    c.bed(-2.95, -1.5, -2.42, 0.1, { crop: 'leeks' });
    // the roof done, its ladder is put by against the other gable (last of all: it draws on the house's chance)
    if (plan.done) c.ladder(-c.hx - 0.27, 0.35, { len: 2.6, lean: 0.12, ry: -Math.PI / 2 });
  },
};
