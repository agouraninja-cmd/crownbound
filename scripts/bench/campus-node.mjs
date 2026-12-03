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
// deep enough where a man who jumps from the top of the falls comes down (the lip x -23..-16, a few paces out)
for (const x of [-21.6, -20.4, -19.5, -18.4, -17.4]) {
  for (const z of [-43.2, -42, -40.5]) {
    const bed = G(x, z, -0.4);
    say(-0.4 - bed >= 4.5, `the pond under the falls at (${x}, ${z}) is only ${(-0.4 - bed).toFixed(2)} deep (wanted 4.5)`);
  }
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
const pt = (x, z, y) => (y === undefined ? { x, z } : { x, z, y });
console.log('walks:');
const up = walk('spawn → landing → lawn', P.gate, [pt(0, 45), pt(0, 38), pt(0, 35), pt(0, 30), pt(0, 18)]);
say(Math.abs(up.y) < 0.05, `the grand stair did not bring him to the lawn (y ${up.y})`);
const door = walk('lawn → CS hall door', P.lawn, [pt(8, 4), pt(15, -1), pt(19, -1), pt(23, -1), pt(25, -1)]);
say(Math.abs(door.y - 0.3) < 0.05, `not in at the hall's door (y ${door.y})`);
const scr = walk('lawn → the Scriptorium door', P.lawn, [pt(-8, 4), pt(-15, -1), pt(-22, -1), pt(-24, -1)]);
say(Math.abs(scr.y - 3.0) < 0.05 && scr.x < -23.5, `not before the Scriptorium's door (${JSON.stringify(scr)})`);
// the trail: from the hall's forecourt round its north side to the trailhead, then every point of it to the glade
const head = walk('hall → the trailhead', P.hall, [pt(20.5, -18.9), pt(32, -18.6), pt(32, -20.4)]);
say(Math.abs(head.y) < 0.1, `not at the trailhead (${JSON.stringify(head)})`);
const hike = walk('trailhead → along the trail → the glade', head, campus.trail);
say(Math.abs(hike.y) < 0.1 && hike.x < -5.5, `the trail did not bring him into the glade (${JSON.stringify(hike)})`);
const beach = walk('the glade → the beach', hike, [pt(-9, -25), pt(-11.6, -24.6)]);
say(Math.abs(beach.y) < 0.2, `not on the beach (y ${beach.y})`);
console.log(`  the trail is ${campus.stats.trailLength.toFixed(0)} paces from the trailhead to the glade`);
say(campus.stats.trailLength >= 145, `the trail is only ${campus.stats.trailLength.toFixed(0)} paces long`);
const fork = campus.trail.find((p, i) => i > 3 && Math.abs(p.x - 4.8) < 1.2 && Math.abs(p.z + 45.4) < 1.2) ?? campus.trailBranch[0];
const topOf = walk('the fork → the stair → the top of the falls', { ...campus.trailBranch[0], y: 7.6 }, campus.trailBranch.slice(1));
say(Math.abs(topOf.y - 13.8) < 0.15 && topOf.z > -45, `not at the lip of the falls (${JSON.stringify(topOf)})`);
void fork;
const wade = walk('across the stream at the top of the falls', { x: -26, z: -45.5, y: 13.8 }, [pt(-20, -46), pt(-12, -45.5)]);
say(Math.abs(wade.y - 13.8) < 0.15, `not across the top of the falls (${JSON.stringify(wade)})`);
const lip = walk('out to the very lip', P['falls-top'], [pt(-19.5, -43.5)]);
say(Math.abs(lip.y - 13.9) < 0.15, `not out on the lip rock (${JSON.stringify(lip)})`);
const dry = walk('beach → the dry door → library', P.beach, [pt(-8.6, -28), pt(-8.6, -40), pt(-11, -42.8), pt(-11, -45), pt(-11, -47.5), pt(-11, -50.5)]);
say(Math.abs(dry.y - 0.6) < 0.05 && dry.z < -50, `not through the tunnel into the library (${JSON.stringify(dry)})`);
const ledge = walk('beach → shelf → ledge → grotto → library', P.beach, [pt(-14, -22.4), pt(-27, -22.4), pt(-32, -22.4), pt(-32, -24), pt(-32, -30), pt(-31.8, -40), pt(-31, -43.2), pt(-26, -43.3), pt(-24.5, -43.6), pt(-23.4, -45.2), pt(-23.4, -47.3), pt(-20, -47.4), pt(-20, -50.5)]);
say(Math.abs(ledge.y - 0.6) < 0.05 && ledge.z < -50, `not through the grotto's water gate into the library (${JSON.stringify(ledge)})`);
const ledge2 = walk('the ledge (place) → grotto', P.ledge, [pt(-24.5, -43.6), pt(-23.4, -45.2), pt(-23.4, -47.3), pt(-20, -47.3)]);
say(Math.abs(ledge2.y - 0.05) < 0.2 && ledge2.z < -46.5, `not on the grotto's ledge (${JSON.stringify(ledge2)})`);
const stream = walk('beach → the west footbridge → the west fall', P.beach, [pt(-14, -22.4), pt(-27, -22.4), pt(-33, -21.4), pt(-49.5, -20.8), pt(-49.5, -29.2), pt(-55, -31), pt(-49.5, -29.2), pt(-49.5, -20.8), pt(-57.6, -20.6)]);
say(Math.abs(stream.y) < 0.05, `not at the west fall (${JSON.stringify(stream)})`);
const studies = walk('landing → studies → commerce', P.landing, [pt(-6, 35), pt(-19, 35), pt(-21, 38.5), pt(-38.6, 38.5), pt(-38.6, 31), pt(-45.6, 31)]);
say(Math.abs(studies.y + 3) < 0.05 && studies.x < -45.2, `not at Commerce (${JSON.stringify(studies)})`);
const gh = walk('landing → greenhouse → belvedere', P.landing, [pt(6, 35), pt(12, 35), pt(16, 32.6), pt(26, 32.6), pt(26.4, 37), pt(32.5, 37), pt(33.6, 37)]);
say(Math.abs(gh.y) < 0.05 && gh.x > 32, `not up the Belvedere's stair from the Greenhouse (${JSON.stringify(gh)})`);
const obs = walk('hall → observatory', P.hall, [pt(20.5, -18.9), pt(39, -18.6), pt(39, -21), pt(39, -33.5), pt(39, -35)]);
say(Math.abs(obs.y - 8) < 0.05, `not up on the Observatory's knob (${JSON.stringify(obs)})`);
const bv = walk('path under the bridge → round the Belvedere', pt(30, 20.5), [pt(46.8, 21), pt(46.8, 39.4), pt(36.8, 39.9), pt(33.2, 38.6), pt(33, 37)]);
say(Math.abs(bv.y) < 0.05, `not round the Belvedere (${JSON.stringify(bv)})`);
const roof = walk('belvedere reading room → roof', { x: 39, z: 30, y: 4.3 }, [pt(36.3, 28.0), pt(36.3, 36.2), pt(38.4, 36.0), pt(42.6, 33.2)]);
say(Math.abs(roof.y - 10.0) < 0.05, `not up on the Belvedere's roof (${JSON.stringify(roof)})`);
walk('hall → east platform', pt(46, 0), [pt(52, -6), pt(57.6, -3)]);
const under = walk('the path under the bridge', pt(30, 20.5), [pt(46, 20.5)]);
say(Math.abs(under.y) < 0.05, `the path under the bridge is not at ground level (${under.y})`);
const sw = walk('the Scriptorium → its west terrace', P.scriptorium, [pt(-24, 13.6), pt(-50, 13.6), pt(-57, 12)]);
say(Math.abs(sw.y - 3) < 0.05 && sw.x < -56, `not out on the Scriptorium's west terrace (${JSON.stringify(sw)})`);
for (const v of campus.spots.filter((s) => s.kind === 'view')) {
  const y = G(v.x, v.z, v.y + 0.3);
  say(Math.abs(y - v.y) < 0.05, `view ${v.id}: ground ${y}`);
}
say(campus.spots.filter((s) => s.kind === 'view').length >= 6, 'fewer than six look-outs');

// ---------- the cliffs: no way up them ----------
// from below every edge, walk straight at it: he must not end up on top
console.log('cliffs:');
const tries = [
  ['up the crag face from the ledge', pt(-28, -43.2), pt(-28, -50)],
  ['up the crag from the beach', pt(-8, -42.6), pt(-8, -50)],
  ['from the lawn north into the glade', pt(-8, -15), pt(-12, -30)],
  ['from the lawn west into the jungle', pt(-15.4, 8), pt(-20, 8)],
  ['from the lawn north-east to the trail', pt(10, -15.4), pt(10, -26)],
  ['off the Scriptorium into the stream', pt(-40, -17), pt(-40, -26)],
  ['off the Scriptorium down to the lawn', pt(-23, 8), pt(-15, 8)],
  ['off the hall terrace into the jungle', pt(26, -19), pt(26, -26)],
  ['off the trail on its downhill side', pt(15, -24.7), pt(15, -21)],
  ['off the trail on its uphill side', pt(15, -30.2), pt(15, -33)],
  ['off the trail at a bend', pt(25.5, -32.8), pt(29.5, -32.8)],
  ['from the glade up the hill', pt(-7, -35), pt(2, -35)],
  ['from the glade up the west ridge', pt(-32, -36), pt(-40, -36)],
  ['from the stream meadow north', pt(-50, -30), pt(-50, -40)],
  ['off the top of the falls east of the lip', pt(-12, -45, 13.8), pt(-12, -40)],
  ['off the top of the falls west of the lip', pt(-25.5, -45, 13.8), pt(-25.5, -40)],
  ['north from the top of the falls', pt(-20, -46.5, 13.8), pt(-20, -53)],
  ['north from the top of the falls, over the tunnel', pt(-11, -46, 13.8), pt(-11, -53)],
  ['off the fork', pt(5, -45, 7.6), pt(9, -42)],
  ['off the stair up the crag', pt(-3, -46, 10.5), pt(-3, -40)],
  ['off the avenue', pt(3, 20), pt(9, 20)],
  ['off the landing', pt(-6, 36), pt(-6, 41)],
  ['off the platform', pt(58, 0), pt(70, 0)],
  ['off the gate terrace down the road', pt(0, 60), pt(0, 75)],
  ['off the west edge', pt(-57, -20.5), pt(-70, -20.5)],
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
