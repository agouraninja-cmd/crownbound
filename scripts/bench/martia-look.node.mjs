// LOOK'S BENCH (RULINGS R38 and the FINISH brief's LOOK items 2 and 3, 2026-12-15), plain node, the real world and
// the real city as main.js builds them. It proves:
//   · GEAR STREET: a man (a circle r 0.35, against the colliders floors.js `reaches(c, 0)` lets meet him, as
//     martia-node.mjs's walk) goes down Gear Street's middle line clear from end to end and on into the Artificers'
//     Square — the square's name board stood on that line until LOOK moved it to the street's side;
//   · THE NAME BOARD ('sign-artificers'): drawn where city.js SIGN_AT puts it, against Gear Street's south wall,
//     clear of the middle line by 1.5 or more, with a collider over it;
//   · GEAR STREET'S WALLS: the square site's pieces (sites/square.js gearStreetLayout) stand against the walls, each
//     within Gear Street's length, the solid ones no deeper than 0.9 from their wall and each under a city collider,
//     and none reaching the middle 2.4 of the street;
//   · THE NORTH GATE'S TRACK: laid beyond the gate's paving (map z < the North Gate site's z0), on the drawn ground
//     (each vertex 0.02…0.05 over terrain.js surfaceHeight), where the walk beyond the gate's ground (realm NORTH_WAY)
//     agrees with terrainHeight within 0.03; no forest tree, scattered tree or rock of the world's within 2 of it;
//     and city.js never names terrain's dirtAmount or flora's keepClear;
//   · THE SPINE (review finding 5-4, R43): no slit of sky between two rows back to back, or a row's end and another's
//     back, seen from the street at 1.5, 4.5 or 7.5 up (rays across every housing block's street sides); and no face
//     of a lot meets a bare side wall inside its face (a joint the two fight over for depth: a line on the end wall);
//   · THE LAMPS AND THE EYE (review finding 5-11, R43): the follow camera, its guard worked as camera.js works it
//     against the city's sight, never rests within 0.3 of a street lamp (his back to it, every way round, every pitch);
//     and a line straight up over a lamp (Flight's sky) runs clear: the lamps are the eye's alone;
//   · THE ROOMS SEEN FROM OUTSIDE (review finding 5-8, R43): no room's material and no site's folded insides is drawn
//     with a polygonOffset factor (a level face inside was pulled through the wall: a line across the fronts);
//   · CLOCK SQUARE AT NOON (review finding 5-6, R43): every bare gable end facing the square shows glass at each of
//     its window places (rays from 3 out) in the city's own panes (no draw of its own: glass in the strip's dials
//     mesh stretched its bounds over the square, one more draw in six of the fourteen weighed views), the dials' mesh
//     keeps the tower's bounds, and two stalls or more stand still, roofed, on the keep's east and west edges; and at
//     the city-weight view strip-north-s (the square behind the eye) the strip site's meshes in the camera's frustum
//     hold no more triangles than before the review (R37: the still stalls in its built mesh put the city's own share
//     there over 85,000);
//   · THE STAGE'S BACK (review finding 5-7, R43): a frame stands on the contest stage's backdrop seen from behind
//     (in each quarter of its width a tenth of the rays at it meet timber 0.04 proud of the board; a third the board);
//   · THE STAND AT NIGHT (review finding 5-10, R43): the racecourse stand's tier seats give off a night tint (their own
//     color × the stand's glow, a vertex mark its shell's material reads), nothing by day, and no light is added;
//   · THE RESTAURANTS' OWN FRONTS (review finding 5-12, R43): each dining room has a name board flat over its door
//     (≥ 1 m² facing the street, 3 colors or more) and its own shutter color; no two boards, no two shutters alike;
//   · THE CITY BY NIGHT (review finding merge-1, R43): the city's lamps light its streets as painted light
//     (lamplight.js): every street and square triangle of the paving shows above city-night's black under the lamps
//     alone, every lamp's foot holds a lamp's light, none falls inside a house, a room's lot or beyond the wall; every
//     Lambert mesh of the city's (the gates' leaves too) reads the light map and none of the world's does; by day
//     nothing (the lamp code not even compiled: its define off); at night a warm tint and main's window glows (one
//     Points draw) at every lantern; no light is added;
//   · THE BARDING (horse.js setBarding): 50 changes of metal and form (plate, mail, none) on one horse, and 50 of the
//     smith's daily form (bardingModel, removed and disposed as smith.js does) leave the geometries a renderer would
//     hold (each one drawn counted as WebGLGeometries counts it, until its 'dispose' event) where they began;
//   · THE SKY AND THE HAZE (the merge's weight, R43 WEIGHT): in three's own render lists the sky's dome and heavens
//     come after every opaque draw (each of which writes depth, unblended), depth-tested at the far plane; the haze's
//     tint (grade.js) is worked out only where fogFactor > 0.
// Run: node scripts/bench/martia-look.node.mjs   (exit 0 when all good)
import './ascent-dom.mjs';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const T0 = performance.now();
const faults = [];
let checks = 0;
const want = (ok, what) => {
  checks++;
  if (!ok) faults.push(what);
  return !!ok;
};
const say = (...a) => console.log(...a);

const THREE = await import('three');
const { buildWorld } = await import('../../src/scene/world.js');
const { toWorld, toMap } = await import('../../src/scene/realm.js');
const LAND = await import('../../src/scene/martiaLand.js');
const { PLAN } = await import('../../src/scene/martia/plan.js');
const CITY = await import('../../src/scene/martia/city.js');
const { gearStreetLayout } = await import('../../src/scene/martia/sites/square.js');
const { surfaceHeight, terrainHeight } = await import('../../src/scene/terrain.js');
const { solidAt } = await import('../../src/combat/bump.js');
const { reaches } = await import('../../src/scene/floors.js');
const { buildHorse, bardingModel } = await import('../../src/scene/horse.js');
const S = await import('../../src/state/state.js');

// ---------- the world, as main.js builds it, and the real city loaded in it ----------
S.loadState();
const now = new Date(2026, 5, 3, 13, 0, 30);
const scene = new THREE.Scene();
const world = buildWorld(scene, () => now, () => now, { village: 'in', flaxwife: 'in', clerkwife: 'in', farmer: 'in' });
const city = await world.martia.load();
const st = city.stats();
const { SITES, SIGNS } = PLAN;
const G = SITES.gearStreet;
const man = world.colliders.filter((c) => reaches(c, 0));
const solidMan = (mx, mz, pad) => {
  const w = toWorld(mx, mz);
  return solidAt(man, w.x, w.z, pad);
};
// which collider stops him (for the fault's words)
const blocker = (mx, mz, pad) => {
  const w = toWorld(mx, mz);
  const c = man.find((k) => solidAt([k], w.x, w.z, pad));
  if (!c) return 'none';
  const at = c.r !== undefined ? toMap(c.x, c.z) : c.cos !== undefined ? toMap(c.x, c.z) : toMap((c.minX + c.maxX) / 2, (c.minZ + c.maxZ) / 2);
  return `a collider about map (${at.x.toFixed(1)}, ${at.z.toFixed(1)})`;
};

// ---------- Gear Street's middle line, end to end and on into the square ----------
want(!!G, 'plan.js has no Gear Street site');
const midZ = (G.z0 + G.z1) / 2;
const from = G.x1 + 4;
const to = G.x0 - 6;
let stopAt = null;
for (let x = from; x >= to; x -= 0.05) {
  if (solidMan(x, midZ, 0.35)) {
    stopAt = x;
    break;
  }
}
want(stopAt === null, `walking Gear Street's middle line (map z ${midZ}) west from x ${from}, he is stopped at x ${stopAt?.toFixed(2)} by ${stopAt === null ? '' : blocker(stopAt, midZ, 0.35)}`);
say(`Gear Street (map x ${G.x0}…${G.x1}, z ${G.z0}…${G.z1}): its middle line walked from x ${from} to ${to}${stopAt === null ? ' clear' : `: STOPPED at x ${stopAt.toFixed(2)}`}`);

// ---------- the name board ----------
const SIGN_AT = CITY.SIGN_AT ?? {};
const board = { ...SIGNS.find((s) => s.id === 'sign-artificers'), ...(SIGN_AT['sign-artificers'] ?? {}) };
want(!!SIGN_AT['sign-artificers'], 'city.js does not place the Artificers’ Square name board (SIGN_AT)');
const facesNS = board.face === 'n' || board.face === 's';
const half = facesNS ? { x: 1.0, z: 0.12 } : { x: 0.12, z: 1.0 };
want(board.mx - half.x >= G.x0 && board.mx + half.x <= G.x1, `the name board (map x ${board.mx}) lies outside Gear Street's length`);
want(Math.abs(board.mz - G.z1) <= 1.0 || Math.abs(board.mz - G.z0) <= 1.0, `the name board (map z ${board.mz}) is not against a wall of Gear Street`);
const boardGap = Math.abs(board.mz - midZ) - half.z;
want(boardGap >= 1.5, `the name board is ${boardGap.toFixed(2)} from Gear Street's middle line (1.5 at least)`);
want(solidMan(board.mx, board.mz, 0), 'no collider stands over the name board');
say(`the name board: map (${board.mx}, ${board.mz}) facing ${board.face}, ${boardGap.toFixed(2)} off the middle line, under a collider`);

// ---------- Gear Street's walls ----------
const pieces = gearStreetLayout(PLAN);
const kinds = {};
for (const p of pieces) {
  kinds[p.kind] = (kinds[p.kind] ?? 0) + 1;
  want(p.mx >= G.x0 && p.mx <= G.x1, `a Gear Street ${p.kind} at map x ${p.mx} is outside the street`);
  if (!p.solid) continue;
  const deep = p.wall === 'n' ? p.solid.z1 - G.z0 : G.z1 - p.solid.z0;
  want(deep <= 0.9 + 1e-9, `a Gear Street ${p.kind} at map x ${p.mx} stands ${deep.toFixed(2)} out from its wall (0.9 at most)`);
  want(p.solid.z1 < midZ - 1.2 || p.solid.z0 > midZ + 1.2, `a Gear Street ${p.kind} at map x ${p.mx} reaches the street's middle 2.4`);
  want(solidMan((p.solid.x0 + p.solid.x1) / 2, (p.solid.z0 + p.solid.z1) / 2, 0), `no collider over the Gear Street ${p.kind} at map x ${p.mx}`);
}
want(pieces.filter((p) => p.wall === 'n').length >= 3 && pieces.filter((p) => p.wall === 's').length >= 1, `Gear Street's walls hold ${JSON.stringify(kinds)} (both walls dressed wanted)`);
want(st.collidersByKind?.gearStreet === pieces.filter((p) => p.solid).length, `the city counts ${st.collidersByKind?.gearStreet} Gear Street colliders for ${pieces.filter((p) => p.solid).length} solid pieces`);
say(`Gear Street's walls: ${pieces.length} pieces ${JSON.stringify(kinds)}, ${pieces.filter((p) => p.solid).length} solid, each under a collider, none in the middle 2.4`);

// ---------- the North Gate's track ----------
const gate = LAND.GATES.north;
const NG = SITES.northGate;
const band = CITY.trackBand ? CITY.trackBand(gate) : [];
want(band.length >= 30, `the track has ${band.length} sections (city.js trackBand)`);
want(band.every((s) => s.z <= NG.z0 + 1e-6), 'a section of the track lies within the North Gate site’s own paving (it starts where that paving ends)');
want((st.triangles?.track ?? 0) >= band.length * 8, `the track wrote ${st.triangles?.track} triangles into the paving`);
// its vertices in the whole-city paving mesh, beyond the gate's paving and within the band
const pave = city.group?.getObjectByName?.('martia-whole-paving') ?? scene.getObjectByName('martia-whole-paving');
want(!!pave, 'no whole-city paving mesh');
let onTrack = 0;
let worstLift = { lo: Infinity, hi: -Infinity };
const facing = { up: 0, down: 0 };
if (pave) {
  pave.updateWorldMatrix(true, false);
  const pos = pave.geometry.attributes.position;
  const v = new THREE.Vector3();
  const tri = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()];
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i).applyMatrix4(pave.matrixWorld);
    tri[i % 3].copy(v);
    // (the whole paving is unindexed: each three vertices a face; a face wholly beyond the gate's paving is the track's)
    if (i % 3 === 2 && tri.every((p) => toMap(p.x, p.z).z < NG.z0 - 0.05)) {
      const n = new THREE.Vector3().subVectors(tri[1], tri[0]).cross(new THREE.Vector3().subVectors(tri[2], tri[0]));
      facing[n.y > 0 ? 'up' : 'down']++;
    }
    const m = toMap(v.x, v.z);
    if (m.z >= NG.z0 - 0.05) continue;
    onTrack++;
    const lift = v.y - surfaceHeight(v.x, v.z);
    worstLift.lo = Math.min(worstLift.lo, lift);
    worstLift.hi = Math.max(worstLift.hi, lift);
  }
}
want(!pave?.geometry.index, 'the whole paving is indexed (the bench reads it as faces of three)');
want(facing.up > 0 && facing.down === 0, `the track's faces: ${facing.up} face up, ${facing.down} face down (a face wound down is not drawn from above)`);
want(onTrack > 0 && worstLift.lo >= 0.02 && worstLift.hi <= 0.05, `the track's ${onTrack} vertices lie ${worstLift.lo.toFixed(3)}…${worstLift.hi.toFixed(3)} over the drawn ground (0.02…0.05 wanted)`);
// where he walks on it (the realm's way beyond the gate, NORTH_WAY's reach) the drawn ground is his ground
let walkGap = 0;
for (const s of band) {
  if (s.z < gate.z - 16) continue;
  for (const u of [-1, -0.5, 0, 0.5, 1]) {
    const w = toWorld(s.x + u * (s.half - 0.7), s.z);
    walkGap = Math.max(walkGap, Math.abs(surfaceHeight(w.x, w.z) - terrainHeight(w.x, w.z)));
  }
}
want(walkGap <= 0.03, `within 16 of the gate the drawn ground and his ground part by ${walkGap.toFixed(3)} on the track (0.03 at most)`);
// nothing of the world grows on it
const marks = world.mapMarks ?? {};
let grown = 0;
for (const k of ['forest', 'trees', 'rocks']) {
  for (const t of marks[k] ?? []) {
    const m = toMap(t.x, t.z);
    if (band.some((s) => Math.hypot(m.x - s.x, m.z - s.z) < s.half + 2)) {
      grown++;
      if (grown < 5) faults.push(`a ${k} mark stands on the track at map (${m.x.toFixed(1)}, ${m.z.toFixed(1)})`);
    }
  }
}
want(grown === 0, `${grown} trees or rocks stand within 2 of the track`);
const src = readFileSync(path.join(HERE, '../../src/scene/martia/city.js'), 'utf8').replace(/\/\/.*$/gm, '');
want(!/dirtAmount|keepClear/.test(src), 'city.js names dirtAmount or keepClear (the meadow would re-roll)');
say(`the North Gate's track: ${band.length} sections from map z ${band[0]?.z.toFixed(1)} to ${band.at(-1)?.z.toFixed(1)}, ${st.triangles?.track} triangles in the paving (${facing.up} faces wholly beyond the gate's paving, every one facing up), ${onTrack} vertices ${worstLift.lo.toFixed(3)}…${worstLift.hi.toFixed(3)} over the drawn ground; the walk's ground within ${walkGap.toFixed(3)}; nothing grows on it`);

// ---------- THE SPINE (review finding 5-4, RULINGS R43): no slit of sky between back-to-back rows ----------
// Along each street side of every housing block, at each terrace edge that falls inside it (± 0.20 in steps of 0.01),
// a level ray goes inward from 1.5 outside the block's edge at 1.5, 4.5 and 7.5 over the ground against the block's
// own fabric (its head: walls, roofs, gables). A ray that runs more than 3 past the edge is OPEN. A run of open rays
// with fabric on both sides within the ± 0.20 is a SLIT (a crack between two walls); a run that reaches the window's
// edge is a yard or a street, and is let be. Before 5-4: 109, 90 and 34 slits at the three heights.
{
  const rc = new THREE.Raycaster();
  rc.far = 40;
  const o = new THREE.Vector3();
  const dir = new THREE.Vector3();
  const slits = [];
  let rays = 0;
  for (const b of PLAN.BLOCKS.filter((x) => x.kind === 'houses')) {
    const fabric = scene.getObjectByName(`martia-fabric-${b.id}`);
    if (!want(!!fabric, `no fabric mesh for block ${b.id}`)) continue;
    fabric.updateWorldMatrix(true, false);
    const T = PLAN.TERRACES.filter((t) => t.block === b.id);
    const xs = [...new Set(T.flatMap((t) => [t.x0, t.x1]))].filter((x) => x > b.x0 + 0.3 && x < b.x1 - 0.3);
    const zs = [...new Set(T.flatMap((t) => [t.z0, t.z1]))].filter((z) => z > b.z0 + 0.3 && z < b.z1 - 0.3);
    const sides = [
      { side: 'n', cand: xs, at: (c) => [c, b.z0 - 1.5], d: [0, 1] },
      { side: 's', cand: xs, at: (c) => [c, b.z1 + 1.5], d: [0, -1] },
      { side: 'w', cand: zs, at: (c) => [b.x0 - 1.5, c], d: [1, 0] },
      { side: 'e', cand: zs, at: (c) => [b.x1 + 1.5, c], d: [-1, 0] },
    ];
    for (const Y of [1.5, 4.5, 7.5]) {
      for (const s of sides) {
        for (const c of s.cand) {
          let run = null;
          for (let k = -20; k <= 20; k++) {
            const [mx, mz] = s.at(c + k * 0.01);
            const p = toWorld(mx, mz);
            const q = toWorld(mx + s.d[0], mz + s.d[1]);
            o.set(p.x, terrainHeight(p.x, p.z) + Y, p.z);
            dir.set(q.x - p.x, 0, q.z - p.z).normalize();
            rc.set(o, dir);
            rays++;
            const hit = rc.intersectObject(fabric, false)[0];
            const open = (hit ? hit.distance : 99) - 1.5 > 3;
            if (open && !run) run = { k0: k, k1: k };
            else if (open) run.k1 = k;
            else if (run) {
              if (run.k0 > -20) slits.push(`${b.id} ${s.side} side at ${(c + run.k0 * 0.01).toFixed(2)}…${(c + run.k1 * 0.01).toFixed(2)}, ${Y} up`);
              run = null;
            }
          }
        }
      }
    }
  }
  const uniq = [...new Set(slits)];
  want(uniq.length === 0, `${uniq.length} slits of sky between back-to-back rows (a crack the rays pass): ${uniq.slice(0, 6).join('; ')}`);
  // ... and the end wall that closes it is whole: on every bare side of every lot, no other face of the lot meets
  // the side wall's face INSIDE it (an edge of another face lying on the wall's plane within the wall, as the back
  // wall's did when the side wall first ran on past it: the two fought for depth along the joint, a flickering
  // line on the end wall). The side wall is the lot's faces on that plane no higher than its eave and behind its
  // front's line; another face's edge lying on the plane must keep to the wall's rim.
  const F = await import('../../src/scene/martia/faces.js');
  const AX = { s: [1, 0, 0, 1], n: [-1, 0, 0, -1], e: [0, -1, 1, 0], w: [0, 1, -1, 0] };
  const OR = { s: (r) => [r.x0, r.z1], n: (r) => [r.x1, r.z0], e: (r) => [r.x1, r.z1], w: (r) => [r.x0, r.z0] };
  const tees = [];
  let sidesSeen = 0;
  const arcadeOf = new Map(PLAN.TERRACES.map((t) => [t.id, !!t.arcade]));
  for (const lot of PLAN.LOTS) {
    if (!lot.bareLeft && !lot.bareRight) continue;
    const out = { head: F.createSoup(), tail: F.createSoup(), panes: F.createSoup() };
    F.writeLot(out, lot, { arcade: arcadeOf.get(lot.terrace) ?? false });
    const [ux, uz, wx, wz] = AX[lot.face];
    const [ox, oz] = OR[lot.face](lot);
    const W = lot.face === 'n' || lot.face === 's' ? lot.x1 - lot.x0 : lot.z1 - lot.z0;
    const E = F.eaveOf(lot.storeys === 3 ? 3 : 2);
    const tris = [];
    for (const s of [out.head, out.tail, out.panes]) {
      const p = s.positions;
      for (let i = 0; i < p.length; i += 9) {
        tris.push([0, 1, 2].map((j) => {
          const x = p[i + 3 * j] - ox, y = p[i + 3 * j + 1], z = p[i + 3 * j + 2] - oz;
          return { u: x * ux + z * uz, y, w: x * wx + z * wz };
        }));
      }
    }
    for (const [side, u0] of [['left', 0], ['right', W]]) {
      if (!(side === 'left' ? lot.bareLeft : lot.bareRight)) continue;
      sidesSeen++;
      const on = (v) => Math.abs(v.u - u0) < 1e-4;
      // the side wall: the faces wholly on its plane, no higher than its eave and behind the front's line (not the
      // ends of the trims that turn the front corner, nor a jetty's cheek)
      const wall = tris.filter((t) => t.every(on) && t.every((v) => v.y <= E + 1e-4 && v.w <= 1e-4));
      if (!want(wall.length > 0, `${lot.id}: its bare ${side} side has no wall`)) continue;
      // a point (w, y) of the plane strictly inside one of the wall's triangles (1 mm clear of its edges)
      const inside = (w, y) =>
        wall.some(([A, B, C]) => {
          const d = (B.w - A.w) * (C.y - A.y) - (C.w - A.w) * (B.y - A.y);
          if (Math.abs(d) < 1e-9) return false;
          const l1 = ((B.w - w) * (C.y - y) - (C.w - w) * (B.y - y)) / d;
          const l2 = ((C.w - w) * (A.y - y) - (A.w - w) * (C.y - y)) / d;
          const l3 = 1 - l1 - l2;
          const e = 1e-3 / Math.max(1, Math.hypot(B.w - A.w, B.y - A.y), Math.hypot(C.w - A.w, C.y - A.y));
          return l1 > e && l2 > e && l3 > e;
        });
      for (const t of tris) {
        if (t.every(on)) continue; // a face of the wall's own plane (the wall, a gable over it)
        for (const [a, b] of [[t[0], t[1]], [t[1], t[2]], [t[2], t[0]]]) {
          if (!on(a) || !on(b)) continue;
          if ([0, 0.25, 0.5, 0.75, 1].some((f) => inside(a.w + (b.w - a.w) * f, a.y + (b.y - a.y) * f))) {
            tees.push(`${lot.id} ${side} side: an edge from (w ${a.w.toFixed(2)}, y ${a.y.toFixed(2)}) to (w ${b.w.toFixed(2)}, y ${b.y.toFixed(2)}) inside its wall`);
            break;
          }
        }
      }
    }
  }
  want(tees.length === 0, `${tees.length} faces meet a bare side wall inside its face (they fight it for depth: a line on the end wall): ${tees.slice(0, 4).join('; ')}`);
  say(`the spine: ${rays} rays across the housing blocks' street sides at 1.5, 4.5 and 7.5 up; ${uniq.length} slits; ${sidesSeen} bare side walls, ${tees.length} faces meeting one inside it`);
}

// ---------- THE LAMPS AND THE EYE (review finding 5-11, RULINGS R43): a street lamp never fills the screen ----------
// Him 4.6, 5.4 or 5.9 from each street lamp (where a man may stand), the orbit camera behind him on the lamp's side
// (16 ways round, its pitch −0.05 … 0.6, its distance 6): the camera's own guard as camera.js works it (the line
// from his head, 1.4 over his feet, against the city's sight; the eye stops 0.3 short, or 0.06 within 0.9) puts the
// eye where it rests. It must stand 0.3 or more clear of the lamp itself (faces.js writeLamp: the foot ± 0.2 to 0.45,
// the post ± 0.06 to 3.1, the lantern's cap ± 0.23 to 3.79). Before 5-11 it stood in the lantern or against the post.
{
  const D = 6;
  const clearOf = (cx, cy, cz, lx, ly, lz) => {
    const r = Math.hypot(cx - lx, cz - lz);
    const h = cy - ly;
    const part = (rad, y0, y1) => Math.hypot(Math.max(0, r - rad), h < y0 ? y0 - h : h > y1 ? h - y1 : 0);
    return Math.min(part(0.2, 0, 0.45), part(0.06, 0, 3.1), part(0.23, 3.1, 3.79));
  };
  let views = 0;
  let worst = { gap: Infinity };
  const near = [];
  for (const l of PLAN.LAMPS) {
    const L = toWorld(l.mx, l.mz);
    const ly = terrainHeight(L.x, L.z);
    for (let k = 0; k < 16; k++) {
      const a = (k / 16) * Math.PI * 2;
      for (const back of [4.6, 5.4, 5.9]) {
        const hm = { x: l.mx - Math.sin(a) * back, z: l.mz - Math.cos(a) * back };
        if (solidMan(hm.x, hm.z, 0.35)) continue;
        const H = toWorld(hm.x, hm.z);
        const yaw = Math.atan2(L.x - H.x, L.z - H.z);
        const hy = terrainHeight(H.x, H.z) + 1.4;
        for (const pitch of [-0.05, 0.05, 0.15, 0.3, 0.45, 0.6]) {
          const cp = Math.cos(pitch);
          const ox = Math.sin(yaw) * cp;
          const oy = Math.sin(pitch);
          const oz = Math.cos(yaw) * cp;
          const free = city.sight(H.x, hy, H.z, ox, oy, oz, D);
          const d = free >= D ? D : Math.max(free - 0.3, Math.min(0.9, free - 0.06), 0.05);
          const gap = clearOf(H.x + ox * d, hy + oy * d, H.z + oz * d, L.x, ly, L.z);
          views++;
          if (gap < worst.gap) worst = { gap, lamp: [l.mx, l.mz], k, back, pitch };
          if (gap < 0.3) near.push(`lamp (${l.mx.toFixed(1)}, ${l.mz.toFixed(1)}) way ${k} back ${back} pitch ${pitch}: ${gap.toFixed(2)}`);
        }
      }
    }
  }
  want(near.length === 0, `${near.length} of ${views} views put the camera within 0.3 of a street lamp: ${near.slice(0, 5).join('; ')}`);
  want(views > 20000, `only ${views} lamp views were tried`);
  say(`the lamps and the eye: ${views} views about the ${PLAN.LAMPS.length} street lamps, the camera never nearer one than ${worst.gap.toFixed(2)} (lamp ${worst.lamp?.join(', ')}, pitch ${worst.pitch}); ${near.length} within 0.3`);
  // and they are the eye's alone: Flight's sky (ascent.js citySky asks the handle's sight a line straight up from his
  // shoulders, the fly piece's height 5 and 0.8 more: arts.js underRoof) is open over every lamp. As sight boxes of
  // the kit they were a roof: a man flying over a lane's lamp (no collider keeps him off it) was put down.
  const UP = 5 + 0.8;
  const roofed = PLAN.LAMPS.filter((l) => {
    const L = toWorld(l.mx, l.mz);
    return city.sight(L.x, terrainHeight(L.x, L.z) + 1.2, L.z, 0, 1, 0, UP) < UP - 1e-6;
  });
  want(roofed.length === 0, `Flight's sky is shut over ${roofed.length} of ${PLAN.LAMPS.length} street lamps (a lantern is no roof): ${roofed.slice(0, 4).map((l) => `(${l.mx}, ${l.mz})`).join(' ')}`);
  say(`the lamps and the sky: open over ${PLAN.LAMPS.length - roofed.length} of ${PLAN.LAMPS.length} street lamps, a line straight up ${UP}`);
}

// ---------- THE ROOMS SEEN FROM OUTSIDE (review finding 5-8, RULINGS R43): no line of an inside across a front ----------
// A polygonOffset FACTOR pulls a face nearer by its own depth slope; a level face inside a room (a rail's top, a sill,
// a door's head) seen edge-on from the street has a slope so steep that it came through the 0.5 of stone before it:
// a 1-px line across every restaurant's front. So no room's material, and no site's folded insides, has a factor
// (roomkit.js ROOM_OFFSET); the smithy's yard floor still folds into its insides (no draw more).
{
  const RK = await import('../../src/scene/martia/roomkit.js');
  want(RK.ROOM_OFFSET?.factor === 0, `roomkit's room material has a polygonOffset factor of ${RK.ROOM_OFFSET?.factor} (0 wanted)`);
  city.furnishAll(); // (every site furnished: each room's furnishing stands, in its room's own material)
  const insides = [];
  const roomMats = new Set();
  scene.traverse((o) => {
    if (o.isMesh && /-insides$/.test(o.name)) insides.push(o);
    if (o.isMesh) for (const m of [].concat(o.material)) if (/^room-/.test(m.name ?? '') && m.name !== 'room-shell') roomMats.add(m);
  });
  want(roomMats.size >= 7, `only ${roomMats.size} rooms' own materials were found, furnished (the forge, four dining rooms, the bar and the vault wanted)`);
  want(insides.length >= 3, `only ${insides.length} sites' folded insides were found (smithy, restaurants and bar wanted)`);
  for (const o of [...insides, ...[...roomMats].map((m) => ({ name: m.name, material: m }))]) {
    const m = o.material;
    want(!m.polygonOffset || m.polygonOffsetFactor === 0, `${o.name}: drawn with a polygonOffset factor ${m.polygonOffsetFactor} (an inside face is pulled through the wall before it)`);
  }
  const yard = scene.getObjectByName('smithy-yard-floor');
  want(!yard || !yard.parent || !yard.visible, 'the smithy\'s yard floor stands as a draw of its own (it folds into the smithy\'s insides)');
  say(`the rooms seen from outside: ${insides.length} sites' insides and ${roomMats.size} rooms' own materials (every site furnished), none with a polygonOffset factor; the smithy's yard floor folded with its insides`);
}

// ---------- Clock Square at noon (review finding 5-6, RULINGS R43) ----------
// Its north half was bare paving under blank gable ends. (a) Every bare side wall of a house whose line, carried out
// 12, reaches the square shows glass at each window place of its storeys (faces.js writeSideWindows: one window on the
// ground storey at the wall's middle, two an upper storey at 0.3 and 0.7 of it): a ray at each, from 3 out, meets a
// pane of the city's own panes ('martia-panes…', MeshBasic) before the wall — so the glass is lit at night with the
// rest and costs no draw. The strip's dials mesh keeps the tower's bounds (radius under 3: the dials alone; glass
// in it stretched them over the square and the city-weight views drew it where they had not). (b) Two stalls or
// more stand still on the keep's west and east edges (solid things within 3 of the edge, a roof over them at 2.3 or
// higher).
{
  // a lot's bare side (faces.js rectFrame's frame, worked here on its own: u along the front from its left end, w out
  // of it): its line's middle, the way it faces, its length (the lot's depth)
  const AX = { s: [1, 0, 0, 1], n: [-1, 0, 0, -1], e: [0, -1, 1, 0], w: [0, 1, -1, 0] };
  const OR = { s: (r) => [r.x0, r.z1], n: (r) => [r.x1, r.z0], e: (r) => [r.x1, r.z1], w: (r) => [r.x0, r.z0] };
  const lotSide = (lot, side) => {
    const [ux, uz, wx, wz] = AX[lot.face];
    const [ox, oz] = OR[lot.face](lot);
    const ns = lot.face === 'n' || lot.face === 's';
    const W = ns ? lot.x1 - lot.x0 : lot.z1 - lot.z0;
    const D = ns ? lot.z1 - lot.z0 : lot.x1 - lot.x0;
    const u = side === 'left' ? 0 : W;
    const sg = side === 'left' ? -1 : 1;
    return { mx: ox + ux * u - wx * (D / 2), mz: oz + uz * u - wz * (D / 2), nx: ux * sg, nz: uz * sg, len: D };
  };
  const Q = SITES.clockSquare;
  const K = Q.keep[0];
  const inQ = (x, z) => x > Q.x0 && x < Q.x1 && z > Q.z0 && z < Q.z1;
  const rc = new THREE.Raycaster();
  rc.far = 3.5;
  const o = new THREE.Vector3();
  const dir = new THREE.Vector3();
  const meshes = [];
  scene.updateMatrixWorld(true); // (the sites' meshes were made by furnishAll above)
  scene.traverse((m) => m.isMesh && meshes.push(m)); // (meshes only: a sprite needs a camera to be hit)
  const hitAt = (mx, mz, y, nx, nz) => {
    const p = toWorld(mx + nx * 3, mz + nz * 3);
    const q = toWorld(mx, mz);
    o.set(p.x, y, p.z);
    dir.set(q.x - p.x, 0, q.z - p.z).normalize();
    rc.set(o, dir);
    rc.far = 3.5;
    return rc.intersectObjects(meshes, false)[0] ?? null;
  };
  let sides = 0;
  let places = 0;
  const bare = [];
  for (const lot of PLAN.LOTS) {
    for (const side of ['left', 'right']) {
      if (!(side === 'left' ? lot.bareLeft : lot.bareRight)) continue;
      const g = lotSide(lot, side);
      let reach = false;
      for (let k = 0.5; k <= 12 && !reach; k += 0.5) reach = inQ(g.mx + g.nx * k, g.mz + g.nz * k);
      if (!reach) continue;
      sides++;
      const [tx, tz] = [-g.nz, g.nx]; // along the wall
      const S3 = lot.storeys === 3;
      const at = [[0, 1.375]]; // (a quarter up the ground window, 0.3 along: between its uprights, under its bar)
      for (let st = 1; st < (S3 ? 3 : 2); st++) for (const f of [-0.2, 0.2]) at.push([f * g.len, 3.4 + 3.0 * (st - 1) + 0.85 + 0.35]);
      for (const [a, y] of at) {
        places++;
        const h = hitAt(g.mx + tx * (a + 0.3), g.mz + tz * (a + 0.3), y, g.nx, g.nz);
        if (!(h && h.distance < 2.99 && h.object.material?.isMeshBasicMaterial && h.object.name.startsWith('martia-panes'))) bare.push(`${lot.id} ${side} at ${a.toFixed(1)} along, ${y.toFixed(2)} up (${h ? `${h.object.name} at ${h.distance.toFixed(3)}` : 'nothing'})`);
      }
    }
  }
  want(sides >= 4, `only ${sides} bare side walls were found facing Clock Square (6 wanted: b37's two, b26's two, b07's and b42's)`);
  want(bare.length === 0, `${bare.length} of ${places} window places on the gable ends facing Clock Square show no glass of the city's panes: ${bare.slice(0, 5).join('; ')}`);
  const dials = meshes.find((m) => m.name === 'martia-strip-dials');
  if (dials && !dials.geometry.boundingSphere) dials.geometry.computeBoundingSphere();
  const dialsR = dials?.geometry.boundingSphere.radius ?? Infinity;
  want(dialsR < 3, `the strip's dials mesh spans a radius of ${dialsR.toFixed(1)} (the tower's dials alone are under 3: more puts a draw in views that cannot see the clock)`);
  // (b) the still stalls
  const stalls = [];
  const down = new THREE.Vector3(0, -1, 0);
  for (const c of man) {
    const m = c.r !== undefined || c.cos !== undefined ? toMap(c.x, c.z) : toMap((c.minX + c.maxX) / 2, (c.minZ + c.maxZ) / 2);
    if (!(m.x > K.x0 && m.x < K.x1 && m.z > K.z0 && m.z < K.z1)) continue;
    if (!(m.x - K.x0 < 3 || K.x1 - m.x < 3)) continue;
    const w = toWorld(m.x, m.z);
    rc.set(o.set(w.x, 12, w.z), down);
    rc.far = 12;
    const roof = rc.intersectObjects(meshes, false)[0];
    if (roof && roof.point.y >= 2.3) stalls.push(`(${m.x.toFixed(1)}, ${m.z.toFixed(1)}) roofed at ${roof.point.y.toFixed(2)}`);
  }
  want(stalls.length >= 2, `${stalls.length} stalls stand on Clock Square's keep edges (2 wanted): ${stalls.join('; ') || 'none'}`);
  // (c) R37: what the square gained is not drawn where it is behind the eye. At the city-weight view
  // city-strip-north-s (smoke-martia/city.mjs: him at (0, −150) looking at (0, −90) 3 up, the eye 5.6 behind him and
  // 3.6 up, fov 60 at 1280×720; the square close behind the eye) the strip site's meshes whose bounds meet the
  // camera's frustum hold no more triangles than its one built mesh did before the review (15,568): with the still
  // stalls in that mesh the city's own share there was 85,914 (≤ 85,000 wanted).
  const hw = toWorld(0, -150);
  const lw = toWorld(0, -90);
  const look = new THREE.Vector3(lw.x, terrainHeight(lw.x, lw.z) + 3, lw.z);
  const len = Math.hypot(look.x - hw.x, look.z - hw.z);
  const [ex, ez] = [hw.x - ((look.x - hw.x) / len) * 5.6, hw.z - ((look.z - hw.z) / len) * 5.6];
  const cam = new THREE.PerspectiveCamera(60, 1280 / 720, 0.1, 1000);
  cam.position.set(ex, Math.max(terrainHeight(ex, ez), terrainHeight(hw.x, hw.z)) + 3.6, ez);
  cam.lookAt(look);
  cam.updateMatrixWorld();
  const fr = new THREE.Frustum().setFromProjectionMatrix(new THREE.Matrix4().multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse));
  const drawn = [];
  let stripTris = 0;
  for (const m of meshes) {
    if (!m.name.startsWith('martia-strip-')) continue;
    if (!m.geometry.boundingSphere) m.geometry.computeBoundingSphere();
    if (!fr.intersectsSphere(new THREE.Sphere().copy(m.geometry.boundingSphere).applyMatrix4(m.matrixWorld))) continue;
    const t = (m.geometry.index ? m.geometry.index.count : m.geometry.attributes.position.count) / 3;
    stripTris += t;
    drawn.push(`${m.name} ${t}`);
  }
  want(stripTris <= 15568, `at the city-weight view strip-north-s the strip site draws ${stripTris} triangles (${drawn.join(', ')}; ≤ 15568, as before the review: Clock Square is behind the eye there — RULINGS R37)`);
  say(`Clock Square at noon: ${sides} gable ends face it, glass of the city's panes at all ${places - bare.length} of ${places} window places (the dials' mesh radius ${dialsR.toFixed(1)}); ${stalls.length} still stalls on the keep's edges ${stalls.join(', ')}; at strip-north-s the strip site draws ${stripTris} triangles (${drawn.join(', ')})`);
}

// ---------- the stage's back (review finding 5-7, RULINGS R43) ----------
// Seen from the north lane, the contest stage's backdrop was one plain board. Now a frame stands on it: of a grid of
// level rays at its back (across its width, from the floor to its head), in EACH quarter of its width a tenth or
// more meet timber standing 0.04 or more proud of the board's back face (a post or a brace in every bay), and over
// the whole a third or more meet the board between (bays, not a second board).
{
  const st = city.sites?.square?.places?.stage;
  if (want(st && Number.isFinite(st.x), 'the square site places no stage')) {
    const [fu, fz] = [Math.sin(st.facing), Math.cos(st.facing)]; // its u (toward its front), in the world
    const [vx, vz] = [Math.cos(st.facing), -Math.sin(st.facing)]; // its v (along it)
    const rc = new THREE.Raycaster();
    const meshes = [];
    scene.updateMatrixWorld(true);
    scene.traverse((m) => m.isMesh && meshes.push(m));
    const o = new THREE.Vector3();
    const d = new THREE.Vector3(fu, 0, fz);
    let proud = 0;
    let flat = 0;
    let rays = 0;
    const q = [0, 1, 2, 3].map(() => ({ rays: 0, proud: 0 }));
    for (let v = -st.halfV + 0.3; v <= st.halfV - 0.3; v += 0.137) {
      const band = q[Math.min(3, Math.floor(((v + st.halfV) / (2 * st.halfV)) * 4))];
      for (let y = st.top + 0.3; y <= 4.3; y += 0.29) {
        // from 2 behind the board's back face (u = −halfU), level, toward the stage's front
        o.set(st.x + fu * (-st.halfU - 2) + vx * v, y, st.z + fz * (-st.halfU - 2) + vz * v);
        rc.set(o, d);
        rc.far = 2.5;
        const h = rc.intersectObjects(meshes, false)[0];
        if (!h) continue;
        rays++;
        band.rays++;
        if (h.distance <= 2 - 0.04) {
          proud++;
          band.proud++;
        } else if (h.distance <= 2 + 0.02) flat++;
      }
    }
    const bare = q.map((b, i) => (b.proud >= b.rays / 10 ? null : `quarter ${i + 1}: ${b.proud} of ${b.rays}`)).filter(Boolean);
    want(rays > 200 && bare.length === 0 && flat >= rays / 3, `the stage's back is not framed: of ${rays} rays at it, ${proud} meet timber 0.04 proud of the board (a tenth of each quarter of its width wanted${bare.length ? `; ${bare.join(', ')}` : ''}) and ${flat} the board itself (a third wanted)`);
    say(`the stage's back: ${rays} rays at it, ${proud} on its frame (0.04 or more proud; ${q.map((b) => b.proud).join(', ')} a quarter of its width), ${flat} on the board between`);
  }
}

// ---------- the stand at night (review finding 5-10, RULINGS R43) ----------
// Under its roof the racecourse stand's tiers were a black band after dark. Its shell now gives off a night tint where
// it is marked warm (a vertex attribute the shell's material reads; no light): at night every tier's seat under the
// roof gives off its own color × the stand's glow (linear luminance 0.012 or more), by day nothing does, nothing
// outside the stand's roof is marked, and no light is added to the scene.
{
  const lum = (r, g, b) => 0.2126 * r + 0.7152 * g + 0.0722 * b;
  const shell = scene.getObjectByName('racecourse-shell');
  const RS = SITES.racecourse.stand; // (MAP: the shell's own numbers)
  const { TIERS } = await import('../../src/scene/martia/sites/racecourse.js');
  const topTier = 0.46 + TIERS.rise * (TIERS.n - 1); // (the front tier's top is the seat height, R26)
  const missed = [];
  if (want(shell, 'no racecourse-shell mesh')) {
    const geo = shell.geometry;
    const warm = geo.attributes.warm;
    const mat = shell.material;
    const lights = () => {
      let n = 0;
      scene.traverse((o) => o.isLight && n++);
      return n;
    };
    const lightsDay = lights();
    const glowAt = (k) => {
      city.setNight(k);
      return mat.userData?.uWarm?.value?.clone?.() ?? null;
    };
    const day = glowAt(0);
    const night = glowAt(1);
    const lightsNight = lights();
    city.setNight(0);
    let seats = 0;
    let lit = 0;
    let stray = 0;
    let dayLit = 0;
    const pos = geo.attributes.position.array;
    const col = geo.attributes.color.array;
    // what a vertex gives off under a glow g: its own color × g × its warm mark (linear luminance)
    const emit = (v, g) => (g && warm ? lum(col[v * 3] * g.r, col[v * 3 + 1] * g.g, col[v * 3 + 2] * g.b) * warm.array[v] : 0);
    for (let v = 0; v < geo.attributes.position.count; v++) {
      const [x, z] = [pos[v * 3], pos[v * 3 + 2]];
      const w = warm ? warm.array[v] : 0;
      const under = x >= RS.x0 - 0.5 && x <= RS.x1 + 3 && z >= RS.z0 - 0.5 && z <= RS.z1 + 0.5;
      if (w > 0 && !under) stray++;
      if (emit(v, day) > 0) dayLit++;
    }
    // a tier's seat: a level face whose middle is inside the stand's rect (off the back wall and the lot wall's
    // copings), between the front tier's top and the top tier's
    for (let f = 0; f < geo.attributes.position.count; f += 3) {
      const ys = [0, 1, 2].map((i) => pos[(f + i) * 3 + 1]);
      const cx = (pos[f * 3] + pos[f * 3 + 3] + pos[f * 3 + 6]) / 3;
      const cz = (pos[f * 3 + 2] + pos[f * 3 + 5] + pos[f * 3 + 8]) / 3;
      const level = Math.max(...ys) - Math.min(...ys) < 1e-4;
      if (!(level && ys[0] >= 0.45 && ys[0] <= topTier + 0.01 && cx >= RS.x0 + 0.6 && cx <= RS.x1 && cz > RS.z0 && cz < RS.z1)) continue;
      for (let i = 0; i < 3; i++) {
        seats++;
        if (emit(f + i, night) >= 0.012) lit++;
        else if (missed.length < 3) missed.push(`(${cx.toFixed(1)}, ${ys[0].toFixed(2)}, ${cz.toFixed(1)})`);
      }
    }
    const patched = { vertexShader: THREE.ShaderLib.lambert.vertexShader, fragmentShader: THREE.ShaderLib.lambert.fragmentShader, uniforms: {} };
    mat.onBeforeCompile?.(patched, null);
    const wired = /attribute float warm/.test(patched.vertexShader) && /uWarm/.test(patched.fragmentShader) && /totalEmissiveRadiance/.test(patched.fragmentShader.split('#include <emissivemap_fragment>')[1] ?? '') && patched.uniforms.uWarm === mat.userData?.uWarm;
    want(warm && wired, `the racecourse shell has no night tint wired (a warm mark ${warm ? 'is' : 'is not'} on its faces; its material ${wired ? 'reads' : 'does not read'} it)`);
    want(seats >= TIERS.n * 6 && lit === seats, `${seats - lit} of ${seats} vertices of the stand's tier seats give off nothing at night (a black band): ${missed.join(', ')}`);
    want(dayLit === 0, `${dayLit} vertices of the racecourse shell give off light by day`);
    want(stray === 0, `${stray} vertices outside the stand's roof are marked warm`);
    want(lightsNight === lightsDay, `the night added ${lightsNight - lightsDay} lights to the scene`);
    say(`the stand at night: ${lit} of ${seats} vertices of its tier seats give off their own color × (${night ? [night.r, night.g, night.b].map((c) => c.toFixed(2)).join(', ') : 'none'}) at night, none by day; ${stray} marked outside its roof; ${lightsDay} lights by day and by night`);
  }
}

// ---------- the restaurants' own fronts (review finding 5-12, RULINGS R43) ----------
// Four dining rooms in one stone, one shutter color and one hanging sign read as one house four times. Each now has
// a name board flat on its front over the door (its own field color, its picture on it) and its own shutter color:
// read from the rooms' shells as drawn (the site folds them into one stone mesh), on the face of each street wall.
{
  const shells = [];
  scene.traverse((o) => {
    if (!o.isMesh || [].concat(o.material)[0]?.name !== 'room-shell') return;
    const g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry;
    shells.push({ pos: g.attributes.position.array, col: g.attributes.color.array }); // (MAP numbers: the city's group moves them)
  });
  want(shells.length >= 1, 'no room shells (material room-shell) were found in the scene');
  const fronts = {};
  for (const h of ['r1', 'r2', 'r3', 'r4']) {
    const site = SITES[h];
    const face = site.face;
    const ax = face === 'e' || face === 'w' ? 0 : 2; // the out axis
    const sgn = face === 'e' || face === 's' ? 1 : -1;
    const wall = { e: site.x1, w: site.x0, s: site.z1, n: site.z0 }[face];
    const door = ax === 0 ? site.door.mz : site.door.mx; // the door's middle along the wall
    const board = { area: 0, colors: new Map(), face: new Map() }; // face: what stands 0.065 or more proud (the field)
    const shutters = new Map();
    for (const { pos, col } of shells) for (let i = 0; i < pos.length; i += 9) {
      const v = [0, 1, 2].map((k) => [pos[i + 3 * k], pos[i + 3 * k + 1], pos[i + 3 * k + 2]]);
      const e1 = v[1].map((c, k) => c - v[0][k]);
      const e2 = v[2].map((c, k) => c - v[0][k]);
      const n = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]];
      const len = Math.hypot(...n);
      if (len < 1e-9 || (n[ax] * sgn) / len < 0.9) continue; // facing out of the street wall only
      const area = len / 2;
      const proud = v.map((p) => (p[ax] - wall) * sgn);
      const along = v.map((p) => p[2 - ax] - door);
      const ys = v.map((p) => p[1]);
      const hex = [0, 1, 2].map((k) => col[i + k].toFixed(3)).join(',');
      const inBox = (lo, hi, list) => list.every((x) => x >= lo && x <= hi);
      if (!inBox(-0.05, 0.12, proud) || !inBox(-12, 12, along)) continue; // (this house's own street front)
      if (inBox(-1.2, 1.2, along) && inBox(2.45, 3.32, ys) && inBox(0.03, 0.1, proud)) {
        board.area += area;
        board.colors.set(hex, (board.colors.get(hex) ?? 0) + area);
        if (proud.every((d) => d >= 0.065)) board.face.set(hex, (board.face.get(hex) ?? 0) + area);
      }
      if (inBox(0.9, 2.2, ys) && inBox(0.025, 0.033, proud)) shutters.set(hex, (shutters.get(hex) ?? 0) + area);
    }
    const top = (m) => [...m.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] ?? null;
    fronts[h] = { board: board.area, colors: board.colors.size, field: top(board.face), shutter: top(shutters) };
    want(board.area >= 1.0 && board.colors.size >= 3, `${h} (${site.name}): no name board flat over its door (${board.area.toFixed(2)} m² facing the street there, ${board.colors.size} colors; 1.0 and 3 wanted)`);
    want(fronts[h].shutter, `${h}: no shutters on its street front`);
  }
  const hs = Object.keys(fronts);
  for (let i = 0; i < hs.length; i++) {
    for (let j = i + 1; j < hs.length; j++) {
      const [a, b] = [fronts[hs[i]], fronts[hs[j]]];
      want(a.shutter !== b.shutter, `${hs[i]} and ${hs[j]} wear the same shutters (${a.shutter}): each restaurant its own`);
      want(!a.field || a.field !== b.field, `${hs[i]} and ${hs[j]} have name boards of one color (${a.field})`);
    }
  }
  say(`the restaurants' own fronts: ${hs.map((h) => `${h} a board of ${fronts[h].board.toFixed(2)} m² in ${fronts[h].colors} colors`).join(', ')}; four shutter colors and four boards, each its own`);
}

// ---------- the barding ----------
// a renderer's geometry memory as WebGLGeometries keeps it: a geometry is counted the first time it is drawn and let
// go on its 'dispose' event
const held = new Set();
const draw = (root) => {
  root.traverse((o) => {
    if (!o.isMesh || held.has(o.geometry)) return;
    const g = o.geometry;
    held.add(g);
    const gone = () => {
      held.delete(g);
      g.removeEventListener('dispose', gone);
    };
    g.addEventListener('dispose', gone);
  });
};
const horse = buildHorse({ saddled: true, seed: 7 });
draw(horse.group);
const start = held.size;
const metals = ['aluminum', 'chain', 'bronze', null, 'titanium', 'copper', 'chain', 'tempered-steel', null, 'soft-steel'];
let most = start;
for (let i = 0; i < 50; i++) {
  horse.setBarding(metals[i % metals.length]);
  draw(horse.group);
  most = Math.max(most, held.size);
}
horse.setBarding(null);
draw(horse.group);
want(most <= start + 1, `the horse's geometries a renderer holds rose from ${start} to ${most} over 50 changes of barding (one dressed form at a time wanted)`);
want(held.size <= start + 1, `after 50 changes and the barding taken off, a renderer holds ${held.size} of her geometries (${start} at first)`);
// the smith's form, a new one a day: removed and disposed as smith.js does
const shop = new THREE.Group();
let form = null;
const shopStart = held.size;
let shopMost = shopStart;
for (let i = 0; i < 50; i++) {
  if (form) {
    shop.remove(form);
    form.traverse((o) => o.isMesh && o.geometry.dispose());
  }
  form = bardingModel(metals[i % metals.length] ?? 'bronze');
  shop.add(form);
  draw(shop);
  shopMost = Math.max(shopMost, held.size);
}
want(shopMost <= shopStart + 1, `the smith's form: a renderer held ${shopMost - shopStart} of its geometries at most over 50 days (1 wanted)`);
say(`the barding: a renderer holds ${start} of the horse's geometries at first, ${most} at most over 50 changes, ${held.size - (form ? 1 : 0)} after; the smith's form ${shopMost - shopStart} at most over 50 days`);

// ---------- THE CITY BY NIGHT (review finding merge-1, RULINGS R43) ----------
// Main's Lighting Pass darkened full night (sky.js: the fill 0.78 → 0.08), and the city's streets, in their houses'
// shadow, went black at 22:00 (city-night: the Strip 89.5% black). The city's own lamps light it now as painted light
// (src/scene/martia/lamplight.js): a light map of the city that every Lambert material of the city's reads after dark,
// and main's window glows (halos.js) before its lanterns and lit panes. Proved here, in plain node:
//   · the map is painted; every street lamp's foot holds a lamp's light; every street and square triangle of the
//     paving, under the lamps ALONE (no moon, no fill: the worst night), is drawn above city-night's black (display
//     luminance ≥ 0.03, through three's Neutral tone mapping and the sRGB encode, as the screen shows it);
//   · no light inside a house (every terrace), a dining room's or the bar's lot, or beyond the wall;
//   · every Lambert mesh of the city's (furnished, at night; and gate.js's open gate leaves) reads the map — the shader
//     wired as written — and no material of the rest of the world does (the village's night is main's, untouched);
//   · by day nothing: the tint 0, the glows hidden and the lamp code compiled out (its define off on every lamp-lit
//     material, every line of it under the define: a day frame costs what it did); at night the define on, the tint
//     warm and the glows shown, one Points draw ('martia-halos') with a glow at every lantern; no light is added.
{
  const L = city.lamplight;
  // (without a lamplight — the old city — the light is none, and the street and material checks below say so)
  const has = want(L && L.painted && L.map?.w > 0, 'the city has no painted lamplight (city.lamplight: lamplight.js createLamplight + paintLamplight)');
  const C = has ? L.config : { TINT: [0, 0, 0], GAIN: 1, LAMP: { gain: 1 } };
  const lightAt = has ? L.at : () => 0;
  {
    // three's NeutralToneMapping (exposure 1), then the sRGB encode and the byte: what the screen shows
    const neutral = (c) => {
      const x = Math.min(...c);
      const off = x < 0.08 ? x - 6.25 * x * x : 0.04;
      c = c.map((v) => v - off);
      const peak = Math.max(...c);
      if (peak < 0.76) return c;
      const np = 1 - (0.24 * 0.24) / (peak - 0.52);
      c = c.map((v) => (v * np) / peak);
      const g = 1 - 1 / (0.15 * (peak - np) + 1);
      return c.map((v) => v * (1 - g) + np * g);
    };
    const encode = (v) => Math.round(Math.min(1, Math.max(0, v <= 0.0031308 ? 12.92 * v : 1.055 * Math.pow(v, 1 / 2.4) - 0.055)) * 255) / 255;
    const shown = (rgb) => {
      const [r, g, b] = neutral(rgb).map(encode);
      return 0.2126 * r + 0.7152 * g + 0.0722 * b;
    };
    // what a fragment of albedo (r, g, b) gives off at a map point at full night: its color × TINT × the light read
    const lampOn = ([r, g, b], mx, mz) => {
      const a = lightAt(mx, mz);
      return [r * C.TINT[0] * a, g * C.TINT[1] * a, b * C.TINT[2] * a];
    };
    // the street lamps' feet
    const feet = PLAN.LAMPS.map((l) => ({ l, m: lightAt(l.mx, l.mz) / C.GAIN }));
    const dimFeet = feet.filter((f) => f.m < 0.9 * C.LAMP.gain);
    want(PLAN.LAMPS.length > 100 && dimFeet.length === 0, `${dimFeet.length} of ${PLAN.LAMPS.length} street lamps hold less than a lamp's light at their foot: ${dimFeet.slice(0, 3).map((f) => `(${f.l.mx.toFixed(1)}, ${f.l.mz.toFixed(1)}) ${f.m.toFixed(2)}`).join(', ')}`);
    // the paving of every street and square, triangle by triangle (its own color, the lamps alone)
    const pave = scene.getObjectByName('martia-whole-paving');
    let tris = 0;
    let lit = 0;
    let worst = { shown: 1 };
    if (want(pave, 'no martia-whole-paving mesh')) {
      const pos = pave.geometry.attributes.position.array;
      const col = pave.geometry.attributes.color.array;
      const rects = [...PLAN.STREETS, ...PLAN.SQUARES];
      for (let v = 0; v + 2 < pave.geometry.attributes.position.count; v += 3) {
        const mid = [0, 0, 0, 0, 0, 0];
        for (let i = 0; i < 3; i++) for (let k = 0; k < 3; k++) [mid[k], mid[3 + k]] = [mid[k] + pos[(v + i) * 3 + k] / 3, mid[3 + k] + col[(v + i) * 3 + k] / 3];
        const [mx, mz] = [mid[0] + pave.position.x, mid[2] + pave.position.z];
        if (!rects.some((r) => mx > r.x0 && mx < r.x1 && mz > r.z0 && mz < r.z1)) continue;
        tris++;
        const d = shown(lampOn(mid.slice(3), mx, mz));
        if (d >= 0.03) lit++;
        if (d < worst.shown) worst = { shown: d, mx, mz };
      }
    }
    want(tris > 5000 && lit === tris, `${tris - lit} of ${tris} street and square triangles of the paving are drawn black at night under the lamps alone (display luminance < 0.03); the darkest ${worst.shown.toFixed(3)} at (${worst.mx?.toFixed(1)}, ${worst.mz?.toFixed(1)})`);
    // no light in a house, a room's lot, or beyond the wall (but the gates' passages)
    const dark = [];
    const darkAt = (mx, mz, what) => lightAt(mx, mz) > 0 && dark.length < 6 && dark.push(`${what} (${mx.toFixed(1)}, ${mz.toFixed(1)})`);
    for (const t of PLAN.TERRACES) for (let k = 0; k < 9; k++) darkAt(t.x0 + ((t.x1 - t.x0) * ((k % 3) + 0.5)) / 3, t.z0 + ((t.z1 - t.z0) * (Math.floor(k / 3) + 0.5)) / 3, `terrace ${t.id}`);
    for (const key of ['r1', 'r2', 'r3', 'r4', 'bar']) {
      const r = SITES[key];
      for (let k = 0; k < 9; k++) darkAt(r.x0 + ((r.x1 - r.x0) * ((k % 3) + 0.5)) / 3, r.z0 + ((r.z1 - r.z0) * (Math.floor(k / 3) + 0.5)) / 3, key);
    }
    const W = LAND.CITY;
    for (let f = 0.05; f < 1; f += 0.05) {
      const x = W.x0 + (W.x1 - W.x0) * f;
      const z = W.z0 + (W.z1 - W.z0) * f;
      if (Math.abs(x) > 6) darkAt(x, W.z1 + 3, 'beyond the south wall'), darkAt(x, W.z0 - 3, 'beyond the north wall');
      darkAt(W.x0 - 3, z, 'beyond the west wall');
      darkAt(W.x1 + 3, z, 'beyond the east wall');
    }
    want(dark.length === 0, `lamplight where none should be: ${dark.join(', ')}`);
    // the materials: every Lambert mesh of the city's reads the map (furnished, at night); nothing of the world's does
    city.furnishAll();
    const lights = () => {
      let n = 0;
      scene.traverse((o) => o.isLight && n++);
      return n;
    };
    const root = scene.getObjectByName('martia-map');
    const live = scene.getObjectByName('martia-live');
    // (gate.js's 'martia-gates': the two gates' leaves, open in the gate squares — the city's, outside its root)
    const gates = scene.getObjectByName('martia-gates');
    want(!!gates, 'no martia-gates group (gate.js: the gates\' leaves)');
    const ours = [root, live, gates].filter(Boolean);
    // the lamp code in a program: by day it is compiled out (lamplight.js LAMP_DEFINE off on every lamp-lit material)
    const LL = has ? await import('../../src/scene/martia/lamplight.js') : null; // (the old city has none)
    const compiled = () => {
      const mats = new Set();
      for (const g of ours) g.traverse((o) => o.isMesh && o.material?.userData?.lampLit && mats.add(o.material));
      return { on: [...mats].filter((m) => LL?.lampCompiled(m)).length, of: mats.size };
    };
    city.setNight(0);
    const tint = () => (has ? L.uniforms.uLampTint.value.clone() : new THREE.Color(0, 0, 0));
    const tintDay = tint();
    const halos = scene.getObjectByName('martia-halos');
    const halosDay = halos?.visible;
    const lightsDay = lights();
    const codeDay = compiled();
    city.setNight(1);
    const tintNight = tint();
    const halosNight = halos?.visible;
    const lightsNight = lights();
    const codeNight = compiled();
    const unlit = [];
    for (const g of ours) {
      g.traverse((o) => {
        if (!o.isMesh || o.isSkinnedMesh || o.isInstancedMesh || o.isBatchedMesh || !o.material?.isMeshLambertMaterial) return;
        if (!o.material.userData.lampLit && !o.material.userData.shared) unlit.push(o.name || o.parent?.name || o.parent?.parent?.name || '?');
      });
    }
    let worldLit = 0;
    let worldMeshes = 0;
    scene.traverse((o) => {
      let p = o;
      while (p && !ours.includes(p)) p = p.parent;
      if (p || !o.material || Array.isArray(o.material)) return;
      worldMeshes++;
      if (o.material.userData?.lampLit) worldLit++;
    });
    want(unlit.length === 0, `${unlit.length} Lambert meshes of the city's do not read the lamp map: ${unlit.slice(0, 5).join(', ')}`);
    want(worldMeshes > 100 && worldLit === 0, `${worldLit} of ${worldMeshes} meshes of the world outside the city read the lamp map (main's night is main's)`);
    // the shader, as three would compile it: it reads the map and adds to what the fragment gives off
    for (const name of ['martia-whole-paving', 'martia-whole-far']) {
      const m = scene.getObjectByName(name)?.material;
      const patched = { vertexShader: THREE.ShaderLib.lambert.vertexShader, fragmentShader: THREE.ShaderLib.lambert.fragmentShader, uniforms: {} };
      m?.onBeforeCompile?.(patched, null);
      const after = patched.fragmentShader.split('#include <emissivemap_fragment>')[1] ?? '';
      want(/uLampMap/.test(after) && /totalEmissiveRadiance \+=/.test(after) && has && patched.uniforms.uLampMap === L.uniforms.uLampMap && /vLampAt/.test(patched.vertexShader), `${name}'s material is not wired to the lamp map`);
      // (and all of it under the define, in both shaders: by day not a line of it is compiled)
      const fenced = (src) => src.split(/#ifdef MARTIA_LAMPLIGHT[\s\S]*?#endif/).every((part) => !/uLamp|vLampAt/.test(part));
      want(has && fenced(patched.vertexShader) && fenced(patched.fragmentShader), `${name}'s lamp code is not all under its define (it would cost a day frame)`);
    }
    // by day the lamp code is in no program of the city's; by night in every one
    want(has && codeDay.of > 10 && codeDay.on === 0 && codeNight.on === codeNight.of, `the lamp code is compiled by day or missing by night: by day ${codeDay.on} of ${codeDay.of} materials, by night ${codeNight.on} of ${codeNight.of}`);
    // day and night
    const glows = has ? L.glows : [];
    const lampGlows = glows.filter((g) => g.kind === 'lamp').length;
    want(tintDay.r === 0 && tintDay.g === 0 && tintDay.b === 0 && halosDay !== true, `by day the lamplight shows (tint ${tintDay.toArray().map((c) => c.toFixed(3)).join(', ')}, glows ${halosDay ? 'shown' : 'hidden'})`);
    want(tintNight.r > 0.1 && tintNight.r > tintNight.g && tintNight.g > tintNight.b && halosNight === true, `at night the lamplight is not warm or the glows are not shown (tint ${tintNight.toArray().map((c) => c.toFixed(3)).join(', ')}, glows ${halosNight ? 'shown' : 'hidden'})`);
    want(halos?.isPoints && halos.parent === root && lampGlows >= PLAN.LAMPS.length && halos.geometry.attributes.position.count === glows.length, `the glows are not one Points under the city with a glow at every lantern (${lampGlows} lantern glows for ${PLAN.LAMPS.length} street lamps)`);
    want(lightsNight === lightsDay, `the night added ${lightsNight - lightsDay} lights to the scene`);
    city.setNight(0);
    say(`the city by night: ${lit} of ${tris} street triangles above black under the lamps alone (the darkest ${worst.shown.toFixed(3)}); every lamp's foot ${Math.min(...feet.map((f) => f.m)).toFixed(2)} or more; ${dark.length} lit cells where none should be; ${unlit.length} city Lambert meshes unlit, ${worldLit} of the world's lit; tint by night ${tintNight.toArray().map((c) => c.toFixed(3)).join(', ')}; ${glows.length} glows (${lampGlows} lanterns) in one draw; ${lightsDay} lights by day and by night; the lamp code compiled into ${codeDay.on} of ${codeDay.of} lamp-lit materials by day, ${codeNight.on} by night`);
  }
}

// ---------- THE SKY WHERE NOTHING ELSE STANDS, THE HAZE WHERE IT REACHES (RULINGS R43, WEIGHT) ----------
// The merge's weight on the city's frame was main's grade (grade.js), worked in every fragment: the sky's dome was
// painted first under the whole screen, graded there, then covered by the land; and the haze's tint (graded again)
// was worked out where no haze reaches. Both are now spared, the pictures byte for byte the same (proved in the
// browser), but for a handful of pixels where the land meets the far plane, 1000 off (sky.js). Here, as three would
// draw the real scene: the dome and the heavens (sun, moon, stars) are in three's late, transparent list, the dome
// first of it and the heavens next, every truly transparent thing after them and every opaque thing before; each is
// depth-tested and writes no depth (the dome unblended, the heavens adding); their vertex shaders, as three compiles
// them, set them last of all at the far plane; and the fog's chunk works the tint out only where fogFactor > 0,
// nothing of it outside that branch.
{
  const { WebGLRenderList } = await import('three/src/renderers/webgl/WebGLRenderLists.js');
  const dome = [];
  const heavens = [];
  scene.traverse((o) => {
    if (o.renderOrder === -10 && o.isMesh) dome.push(o);
    else if (o.renderOrder === -9 && (o.isSprite || o.isPoints)) heavens.push(o);
  });
  want(dome.length === 1 && heavens.length === 5, `the sky has ${dome.length} domes and ${heavens.length} heavens (1 and 5 wanted: the sun's halo and disc, the moon's, the stars)`);
  // three's own lists, filled as its projectObject fills them (a Group's renderOrder is its children's groupOrder)
  const list = new WebGLRenderList();
  list.init();
  let opaqueN = 0;
  const walk = (o, groupOrder) => {
    if (o.isGroup) groupOrder = o.renderOrder;
    if ((o.isMesh || o.isLine || o.isPoints || o.isSprite) && o.material && o.geometry) {
      for (const m of [].concat(o.material)) {
        list.push(o, o.geometry, m, groupOrder, 0, null);
        if (!m.transparent) opaqueN++;
      }
    }
    for (const c of o.children) walk(c, groupOrder);
  };
  walk(scene, 0);
  list.sort();
  const late = list.transparent.map((it) => it.object);
  const skyItems = [...dome, ...heavens];
  const firstLate = late.slice(0, 6);
  want(
    dome.length === 1 && late[0] === dome[0] && heavens.every((h) => firstLate.includes(h)) && !list.opaque.some((it) => skyItems.includes(it.object)),
    `the sky is not painted after every opaque thing (the late list starts ${firstLate.map((o) => o.name || o.type).join(', ')}; ${list.opaque.filter((it) => skyItems.includes(it.object)).length} of the sky's in the opaque list)`
  );
  for (const o of skyItems) {
    const m = o.material;
    want(m.depthTest === true && m.depthWrite === false, `${o.name || o.type} of the sky: depthTest ${m.depthTest}, depthWrite ${m.depthWrite} (on, off wanted)`);
    want(o === dome[0] ? m.blending === THREE.NoBlending : m.blending === THREE.AdditiveBlending, `${o.name || o.type} of the sky blends ${m.blending}`);
    // the vertex shader as three compiles it (its chunks laid in): the far plane set after the last write of gl_Position
    const lib = o.isSprite ? THREE.ShaderLib.sprite : o.isPoints ? THREE.ShaderLib.points : THREE.ShaderLib.basic;
    const sh = { vertexShader: lib.vertexShader, fragmentShader: lib.fragmentShader, uniforms: {} };
    m.onBeforeCompile?.(sh, null);
    const lay = (src, n = 0) => (n > 4 ? src : lay(src.replace(/#include <(\w+)>/g, (_, k) => THREE.ShaderChunk[k] ?? ''), n + 1));
    const vs = lay(sh.vertexShader);
    const far = vs.lastIndexOf('gl_Position.z = gl_Position.w;');
    want(far > 0 && far > vs.lastIndexOf('gl_Position =') && vs.indexOf('gl_Position', far + 30) === -1, `${o.name || o.type} of the sky is not set at the far plane in its vertex shader`);
    want(m.customProgramCacheKey() !== m.constructor.prototype.customProgramCacheKey.call(new m.constructor()), `${o.name || o.type} of the sky would share a program with a plain ${m.type}`);
  }
  // what is drawn before the sky hides it, as the sky drawn first was hidden: every opaque draw tests and writes
  // depth, writes colour and is not blended (one that wrote no depth would be painted over by the late dome; one
  // that added or wrote no colour would show the cleared screen where it showed the sky)
  const unsure = list.opaque.filter((it) => {
    const m = it.material;
    return !(m.depthTest && m.depthWrite && m.colorWrite !== false && (m.blending === THREE.NormalBlending || m.blending === THREE.NoBlending));
  });
  want(
    unsure.length === 0,
    `${unsure.length} opaque draws would not hide the late sky as they hid the early one (${unsure.slice(0, 4).map((it) => `${it.object.name || it.object.type}: depthTest ${it.material.depthTest}, depthWrite ${it.material.depthWrite}, colorWrite ${it.material.colorWrite}, blending ${it.material.blending}`).join('; ')})`
  );
  const ff = THREE.ShaderChunk.fog_fragment;
  const open = ff.indexOf('if ( fogFactor > 0.0 ) {');
  const inside = open < 0 ? '' : ff.slice(open, ff.lastIndexOf('}') + 1);
  const outside = open < 0 ? ff : ff.replace(inside, '');
  want(
    open >= 0 && /gradeDisplay\( fogTint \)/.test(inside) && /gl_FragColor\.rgb = mix\( gl_FragColor\.rgb, fogTint, fogFactor \);/.test(inside) && !/fogTint|gradeDisplay|gl_FragColor/.test(outside),
    `the haze's tint is worked out where no haze reaches (three's fog chunk: ${ff.replace(/\s+/g, ' ').slice(0, 160)}…)`
  );
  say(`the sky: the dome first of three's late list and the 5 heavens after it, ${opaqueN} opaque draws before them (${opaqueN - unsure.length} of them writing depth, unblended); all at the far plane, depth-tested; the haze's tint only where fogFactor > 0`);
}

// ---------- the verdict ----------
const secs = ((performance.now() - T0) / 1000).toFixed(1);
if (faults.length) {
  say(`${faults.length} FAULTS of ${checks} checks (${secs} s):`);
  for (const f of faults.slice(0, 40)) say(`  x ${f}`);
  process.exit(1);
}
say(`all good: ${checks} checks in ${secs} s`);
process.exit(0);
