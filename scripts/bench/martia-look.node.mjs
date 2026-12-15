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
//   · THE BARDING (horse.js setBarding): 50 changes of metal and form (plate, mail, none) on one horse, and 50 of the
//     smith's daily form (bardingModel, removed and disposed as smith.js does) leave the geometries a renderer would
//     hold (each one drawn counted as WebGLGeometries counts it, until its 'dispose' event) where they began.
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
const world = buildWorld(scene, 'clock', () => now, () => now, { village: 'in', flaxwife: 'in', clerkwife: 'in', thatcher: 'in' });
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

// ---------- the verdict ----------
const secs = ((performance.now() - T0) / 1000).toFixed(1);
if (faults.length) {
  say(`${faults.length} FAULTS of ${checks} checks (${secs} s):`);
  for (const f of faults.slice(0, 40)) say(`  x ${f}`);
  process.exit(1);
}
say(`all good: ${checks} checks in ${secs} s`);
process.exit(0);
