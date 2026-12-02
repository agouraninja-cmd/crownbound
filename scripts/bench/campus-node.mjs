// The campus built in plain node (no browser): a dev tool, not the game.
//   node scripts/bench/campus-node.mjs          build it, report what it holds, and walk it
// The few canvas-drawn textures want a DOM; a stub that swallows every call is enough
// (CLAUDE.md, "The whole world builds in plain node").
const swallow = new Proxy(function () {}, { get: (t, k) => (k === Symbol.toPrimitive ? () => 0 : swallow), apply: () => swallow, construct: () => swallow });
const canvas = { width: 64, height: 64, getContext: () => swallow, style: {}, addEventListener() {} };
globalThis.document = { createElement: () => ({ ...canvas }), createElementNS: () => ({ ...canvas }) };
globalThis.window = globalThis;
globalThis.self = globalThis;
if (!globalThis.performance) globalThis.performance = { now: () => Date.now() };

const { buildCampus } = await import('../../src/scene/campus/campus.js');
const { reaches } = await import('../../src/scene/floors.js');
const { LIBRARY_BOX } = await import('../../src/scene/campus/terrain.js');

const t0 = Date.now();
const campus = buildCampus({ clock: () => new Date(2026, 5, 1, 13) });
console.log(`built in ${Date.now() - t0} ms: ${campus.colliders.length} colliders, ${campus.spots.length} spots, ${Object.keys(campus.places).length} places`);
let tris = 0;
let meshes = 0;
campus.scene.traverse((o) => {
  if (o.isMesh && o.geometry) {
    meshes++;
    const g = o.geometry;
    tris += g.index ? g.index.count / 3 : g.attributes.position.count / 3;
  }
});
console.log(`meshes ${meshes}, triangles ${Math.round(tris)}`);
const RADIUS = 0.35; // a man's girth (player.js)
const problems = [];
const say = (ok, what) => {
  if (!ok) problems.push(what);
};

// ---------- the ground at every place ----------
const G = campus.groundAt;
for (const [id, p] of Object.entries(campus.places)) {
  const y = G(p.x, p.z, p.y + 0.3);
  const w = campus.waterAt(p.x, p.z);
  const at = p.water ? w : y;
  console.log(`  ${id.padEnd(18)} (${p.x}, ${p.z}) wants ${p.y}  ground ${y.toFixed(2)}${w !== null ? `  water ${w}` : ''}`);
  say(Math.abs(at - p.y) < 0.12, `place ${id}: ground ${y.toFixed(2)} (water ${w}) but its y is ${p.y}`);
}
for (const s of campus.spots) {
  const y = G(s.x, s.z, (s.y ?? 0) + 0.3);
  say(Math.abs(y - (s.y ?? 0)) < 0.5 || s.kind === 'teacher', `spot ${s.id}: ground ${y.toFixed(2)}, y ${s.y}`);
  say(Math.hypot(s.x - campus.bound.x, s.z - campus.bound.z) < campus.bound.r, `spot ${s.id} outside the bound`);
}
// every spot can be stood at: some place within its reach is clear of every collider
for (const s of campus.spots) {
  let ok = false;
  for (let k = 0; k < 24 && !ok; k++) {
    const a = (k / 24) * Math.PI * 2;
    for (const d of [0, 0.4, 0.8, 1.2]) {
      if (d > s.radius * 0.9) break;
      const p = { x: s.x + Math.sin(a) * d, z: s.z + Math.cos(a) * d, y: s.y ?? 0 };
      const q = { ...p };
      for (let i = 0; i < 3; i++) push(q, campus.colliders);
      if (Math.hypot(q.x - p.x, q.z - p.z) < 1e-6) {
        ok = true;
        break;
      }
    }
  }
  say(ok, `spot ${s.id} cannot be stood at`);
}
// the library's box: the land inside it is its floor
for (let x = LIBRARY_BOX.x0 + 0.5; x < LIBRARY_BOX.x1; x += 3) {
  for (let z = LIBRARY_BOX.z0 + 0.5; z < LIBRARY_BOX.z1; z += 3) say(campus.floors && (() => { const save = campus.floors.surfaces.slice(); campus.floors.surfaces.length = 0; const y = G(x, z, 0.6); campus.floors.surfaces.push(...save); return y <= 0.05 + 1e-6; })(), `library box land at ${x},${z} is above 0.05`);
}
// the water
for (const [x, z, want] of [[-20, -32, -0.4], [-27, -37, -0.4], [-20, -45, -0.4], [-40, -25.5, -0.4], [-45, -25.6, -0.8], [0, 0, null], [-20, -47.2, null], [-11, -46, null]]) {
  say(campus.waterAt(x, z) === want, `waterAt(${x}, ${z}) = ${campus.waterAt(x, z)}, wanted ${want}`);
}
for (const [x, z, deep] of [[-27, -37, 3.5], [-28.6, -32, 3.5], [-20, -42, 4]]) {
  const bed = G(x, z, -0.4);
  say(-0.4 - bed >= deep, `the pond at (${x}, ${z}) is only ${(-0.4 - bed).toFixed(2)} deep (wanted ${deep})`);
}

// ---------- walking ----------
// a man of radius 0.35 put out of every collider his body reaches, stepping 0.08
// at a time toward each point; his feet set on the ground found from where he stood.
// A rise of more than a step without a jump is a fault; so is not getting there.
function push(p, colliders) {
  for (const c of colliders) {
    if (!reaches(c, p.y)) continue;
    if (c.r !== undefined) {
      const dx = p.x - c.x;
      const dz = p.z - c.z;
      const m = c.r + RADIUS;
      const d2 = dx * dx + dz * dz;
      if (d2 < m * m && d2 > 1e-9) {
        const d = Math.sqrt(d2);
        p.x = c.x + (dx / d) * m;
        p.z = c.z + (dz / d) * m;
      }
    } else if (c.minX !== undefined) {
      const x0 = c.minX - RADIUS;
      const x1 = c.maxX + RADIUS;
      const z0 = c.minZ - RADIUS;
      const z1 = c.maxZ + RADIUS;
      if (p.x > x0 && p.x < x1 && p.z > z0 && p.z < z1) {
        const l = Math.min(p.x - x0, x1 - p.x, p.z - z0, z1 - p.z);
        if (l === p.x - x0) p.x = x0;
        else if (l === x1 - p.x) p.x = x1;
        else if (l === p.z - z0) p.z = z0;
        else p.z = z1;
      }
    }
  }
  const B = campus.bound;
  const r = Math.hypot(p.x - B.x, p.z - B.z);
  if (r > B.r) {
    p.x = B.x + ((p.x - B.x) * B.r) / r;
    p.z = B.z + ((p.z - B.z) * B.r) / r;
  }
}
function walk(name, from, pts, { jumps = false } = {}) {
  const p = { x: from.x, z: from.z, y: G(from.x, from.z, (from.y ?? 0) + 0.3) };
  let worstRise = 0;
  let falls = 0;
  for (const q of pts) {
    let guard = 0;
    while (Math.hypot(q.x - p.x, q.z - p.z) > 0.12 && guard++ < 4000) {
      const d = Math.hypot(q.x - p.x, q.z - p.z);
      const s = Math.min(0.08, d);
      const ox = p.x;
      const oz = p.z;
      p.x += ((q.x - p.x) / d) * s;
      p.z += ((q.z - p.z) / d) * s;
      push(p, campus.colliders);
      const y = G(p.x, p.z, p.y);
      if (y - p.y > worstRise) worstRise = y - p.y;
      if (p.y - y > 0.45) falls++;
      p.y = y;
      if (Math.hypot(p.x - ox, p.z - oz) < 1e-4) break; // stuck
    }
    if (Math.hypot(q.x - p.x, q.z - p.z) > 0.3) {
      problems.push(`walk ${name}: stuck at (${p.x.toFixed(2)}, ${p.z.toFixed(2)}, y ${p.y.toFixed(2)}) on the way to (${q.x}, ${q.z})`);
      return p;
    }
  }
  console.log(`  walk ${name.padEnd(28)} ends (${p.x.toFixed(1)}, ${p.y.toFixed(2)}, ${p.z.toFixed(1)})  worst rise ${worstRise.toFixed(2)}${falls ? `  drops ${falls}` : ''}`);
  if (worstRise > 0.46 && !jumps) problems.push(`walk ${name}: a rise of ${worstRise.toFixed(2)} without a jump`);
  return p;
}
const P = campus.places;
const pt = (x, z) => ({ x, z });
console.log('walks:');
const up = walk('spawn → lawn', P.gate, [pt(0, 45), pt(0, 30), pt(0, 18)]);
say(Math.abs(up.y) < 0.05, `the grand stair did not bring him to the lawn (y ${up.y})`);
const door = walk('lawn → hall door', P.lawn, [pt(10, 8), pt(19, -1), pt(23, -1), pt(25, -1)]);
say(Math.abs(door.y - 0.3) < 0.05, `not in at the hall's door (y ${door.y})`);
const beach = walk('lawn → the beach', P.lawn, [pt(-6, 0), pt(-8, -16), pt(-10, -22), pt(-11.8, -24.4)]);
say(Math.abs(beach.y) < 0.2, `not on the beach (y ${beach.y})`);
const dry = walk('beach → the dry door → library', P.beach, [pt(-7.5, -30), pt(-8, -40), pt(-11, -42.8), pt(-11, -45), pt(-11, -47.5), pt(-11, -50.5)]);
say(Math.abs(dry.y - 0.6) < 0.05 && dry.z < -50, `not through the tunnel into the library (${JSON.stringify(dry)})`);
const ledge = walk('lawn → shelf → ledge → grotto', P.lawn, [pt(-6, 0), pt(-16, -16), pt(-27, -20), pt(-32, -21.5), pt(-32, -24), pt(-32, -30), pt(-31.8, -40), pt(-31, -43.2), pt(-26, -43.3), pt(-23.5, -43.4), pt(-23.4, -47.3), pt(-20, -47.4), pt(-20, -50.5)]);
say(Math.abs(ledge.y - 0.6) < 0.05 && ledge.z < -50, `not through the grotto's water gate into the library (${JSON.stringify(ledge)})`);
const dive = walk('shelf → cut steps → diving rock', pt(-32, -30), [pt(-33.6, -30), pt(-41.6, -30), pt(-44, -30), pt(-44, -31.6), pt(-44, -38.4), pt(-40, -38.4), pt(-34, -37), pt(-27.6, -37)]);
say(Math.abs(dive.y - 7.5) < 0.05 && dive.x > -28, `not out on the high lip (${JSON.stringify(dive)})`);
const low = walk('cut steps → low lip', pt(-32, -30), [pt(-33.6, -30), pt(-41.6, -30), pt(-44, -30), pt(-42.3, -31.6), pt(-41.5, -32.4), pt(-34, -32.2), pt(-29, -32)]);
say(Math.abs(low.y - 3.5) < 0.05 && low.x > -29.5, `not out on the low lip (${JSON.stringify(low)})`);
walk('over the east footbridge to the shelf', pt(-27, -20), [pt(-32, -21.8), pt(-32, -29.6), pt(-31.8, -40)]);
const stream = walk('lawn → the west footbridge → the west fall', P.lawn, [pt(-6, 0), pt(-16, -16), pt(-27, -20), pt(-49.5, -20.2), pt(-49.5, -29.2), pt(-55, -33), pt(-49.5, -29.2), pt(-49.5, -20.2), pt(-57.6, -19.6)]);
say(Math.abs(stream.y) < 0.05, `not at the west fall (${JSON.stringify(stream)})`);
const com = walk('lawn → commerce', P.lawn, [pt(-18, 0), pt(-21, 0), pt(-28, 0), pt(-40, 12)]);
say(Math.abs(com.y - 3) < 0.05, `not up on the Commerce terrace (${JSON.stringify(com)})`);
walk('commerce → stream terrace', pt(-56, 0), [pt(-56, -11), pt(-56, -18), pt(-50, -20)]);
const obs = walk('lawn → observatory', P.lawn, [pt(10, -10), pt(10, -19), pt(10, -35), pt(19.6, -46.4)]);
say(Math.abs(obs.y - 8) < 0.05, `not up on the Observatory's knob (${JSON.stringify(obs)})`);
const st = walk('lawn → studies → gate', P.lawn, [pt(-14, 12), pt(-14, 20), pt(-12, 30), pt(-12, 37.5), pt(-12, 44), pt(0, 50)]);
say(Math.abs(st.y + 6) < 0.05, `not down at the gate by General Studies (${JSON.stringify(st)})`);
const gh = walk('lawn → garden → greenhouse → gate', P.lawn, [pt(4, 12), pt(16, 20), pt(16, 26.5), pt(16, 33), pt(12.5, 33.2), pt(12, 37.6), pt(12, 44), pt(0, 50)]);
say(Math.abs(gh.y + 6) < 0.05, `not down at the gate by the Greenhouse (${JSON.stringify(gh)})`);
const bv = walk('path → belvedere → greenhouse', pt(30, 20.5), [pt(47.2, 21), pt(47.2, 38), pt(33, 37), pt(26, 37)]);
say(Math.abs(bv.y + 3) < 0.05, `not down the Belvedere's stair (${JSON.stringify(bv)})`);
const roof = walk('belvedere reading room → roof', { x: 39, z: 30, y: 4.3 }, [pt(36.3, 28.0), pt(36.3, 36.2), pt(38.4, 36.0), pt(42.6, 33.2)]);
say(Math.abs(roof.y - 10.0) < 0.05, `not up on the Belvedere's roof (${JSON.stringify(roof)})`);
walk('hall → east platform', pt(46, 0), [pt(52, -6), pt(57.6, -3)]);
const under = walk('the path under the bridge', pt(30, 20.5), [pt(46, 20.5)]);
say(Math.abs(under.y) < 0.05, `the path under the bridge is not at ground level (${under.y})`);
for (const v of campus.spots.filter((s) => s.kind === 'view')) {
  const y = G(v.x, v.z, v.y + 0.3);
  say(Math.abs(y - v.y) < 0.05, `view ${v.id}: ground ${y}`);
}

// ---------- the cliffs: no way up them ----------
// from below every edge, walk straight at it: he must not end up on top
console.log('cliffs:');
const tries = [
  ['up the crag face from the ledge', pt(-28, -43.2), pt(-28, -50)],
  ['up the crag from the east bank', pt(-6, -42.6), pt(-6, -50)],
  ['up the diving rock from the shelf', pt(-31.6, -38), pt(-40, -38)],
  ['up the diving rock from the stream terrace', pt(-50, -36), pt(-40, -36)],
  ['up to commerce from the lawn', pt(-20, 8), pt(-30, 8)],
  ['up to the knob from the gully', pt(-3, -36), pt(10, -38)],
  ['onto the avenue from studies', pt(-10, 24), pt(0, 24)],
  ['up from the gate to studies', pt(-8, 46), pt(-8, 38)],
  ['off the pond terrace into the gully', pt(-4, -30), pt(6, -30)],
  ['off the lawn into the gorge', pt(0, -18), pt(0, -30)],
  ['off the platform', pt(58, 0), pt(70, 0)],
  ['off the gate terrace down the road', pt(0, 60), pt(0, 75)],
  ['off the west edge', pt(-56, -18), pt(-70, -18)],
  ['out over the stream\'s weir', pt(-55, -24.8), pt(-70, -24.8)],
  ['up the grand stair\'s side', pt(9, 40, -3), pt(3, 40)],
];
for (const [name, from, to] of tries) {
  const p = walk(name, { ...from, y: from.y ?? 0 }, [to]);
  void p;
}
// those are expected to stop him: they report 'stuck' — keep only the ones that got through
const through = problems.filter((s) => s.startsWith('walk ') && tries.some(([n]) => s.startsWith(`walk ${n}:`)) && !s.includes('stuck'));
const kept = problems.filter((s) => !(s.startsWith('walk ') && tries.some(([n]) => s.startsWith(`walk ${n}:`))));
for (const [name, from, to] of tries) {
  const stuck = problems.some((s) => s.startsWith(`walk ${name}: stuck`));
  if (!stuck) kept.push(`cliff: "${name}" let him through to (${to.x}, ${to.z})`);
}
void through;

// ---------- everywhere: no climbing a cliff, no stepping off the terraces ----------
// From every walkable spot on a grid, walk a few paces each of eight ways: no single
// step may lift him more than a stair's tread, and he may not end up on the open
// mountainside or the crag (a floor over it — a bridge, the platform — is fine).
{
  const { landInfo, STAIRS } = await import('../../src/scene/campus/terrain.js');
  const t1 = Date.now();
  const bad = new Map();
  let starts = 0;
  const B = campus.bound;
  for (let x = B.x - B.r; x <= B.x + B.r; x += 1.5) {
    for (let z = B.z - B.r; z <= B.z + B.r; z += 1.5) {
      const info = landInfo(x, z);
      if (!info.pad.walk || campus.waterAt(x, z) !== null || info.pad.carve || STAIRS.some((s) => x >= s.x0 && x <= s.x1 && z >= s.z0 && z <= s.z1)) continue; // (a man on a stair stands on its steps, not under them)
      const y0 = info.y;
      const near = campus.colliders.filter((c) => (c.r !== undefined ? Math.hypot(c.x - x, c.z - z) < c.r + 4 : x > c.minX - 4 && x < c.maxX + 4 && z > c.minZ - 4 && z < c.maxZ + 4));
      const p0 = { x, z, y: y0 };
      push(p0, near);
      if (Math.hypot(p0.x - x, p0.z - z) > 1e-6) continue; // inside something: not a place to stand
      starts++;
      for (let k = 0; k < 8; k++) {
        const a = (k / 8) * Math.PI * 2;
        const p = { x, z, y: y0 };
        for (let s = 0; s < 32; s++) {
          p.x += Math.sin(a) * 0.08;
          p.z += Math.cos(a) * 0.08;
          push(p, near);
          const y = G(p.x, p.z, p.y);
          const wet = campus.waterAt(p.x, p.z) !== null;
          if (y - p.y > 0.46 && !wet) bad.set(`rise ${p.x.toFixed(0)},${p.z.toFixed(0)}`, `a rise of ${(y - p.y).toFixed(2)} at (${p.x.toFixed(1)}, ${p.z.toFixed(1)}) to y ${y.toFixed(1)}, walking from (${x}, ${z})`);
          p.y = y;
        }
        const end = landInfo(p.x, p.z);
        const onFloor = G(p.x, p.z, p.y) > end.y + 0.01;
        if (!end.pad.walk && !onFloor) bad.set(`off ${p.x.toFixed(0)},${p.z.toFixed(0)}`, `off the terraces onto the ${end.pad.id} at (${p.x.toFixed(1)}, ${p.z.toFixed(1)}), walking from (${x}, ${z})`);
      }
    }
  }
  console.log(`everywhere: ${starts} places stood on, walked eight ways each, in ${Date.now() - t1} ms: ${bad.size} faults`);
  for (const v of bad.values()) kept.push(v);
}
console.log(kept.length ? `PROBLEMS (${kept.length}):\n  ${kept.slice(0, 60).join('\n  ')}` : 'all good');
process.exitCode = kept.length ? 1 : 0;
