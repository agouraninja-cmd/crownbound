// The peaks built in plain node (no browser) and PROVED: a dev tool, not the game.
//   node scripts/bench/peaks-node.mjs               the fixture peak and every peak whose file is written
//   node scripts/bench/peaks-node.mjs tech fixture  only those
//   … --quiet                                       only the summary and the faults
//
// For each peak it checks:
//   · every catalogue room of the campus is built, and none that is not (the fixture: its own rooms)
//   · every seat, professor, station, exhibit, person, hall door, the blimp, both sky gates, the advisor and
//     every named place can be reached ON FOOT from where the blimp sets him down — walking the game's own
//     collision (a man of radius 0.35, floors.js groundAt from where he stands, colliders with heights)
//   · from every place so reached, walking (and leaping) eight ways never leaves the walkable ground nor drops
//     more than a step — but down a stair or into a pool
//   · triangles, meshes, PointLights within the budget (spec/PEAKS.md); the draw calls of a view, estimated
//     from the frustum at every named place
//   · arrivals for the dock and both bridges; nothing NaN
// Exit code 1 on any fault.
//
// The few canvas-drawn textures want a DOM; a stub that swallows every call is enough (CLAUDE.md).
const swallow = new Proxy(function () {}, { get: (t, k) => (k === Symbol.toPrimitive ? () => 0 : swallow), apply: () => swallow, construct: () => swallow });
const canvas = { width: 64, height: 64, getContext: () => swallow, style: {}, addEventListener() {} };
globalThis.document = { createElement: () => ({ ...canvas }), createElementNS: () => ({ ...canvas }) };
globalThis.window = globalThis;
globalThis.self = globalThis;
if (!globalThis.performance) globalThis.performance = { now: () => Date.now() };

const THREE = await import('three');
const { reaches } = await import('../../src/scene/floors.js');
const { createPeak } = await import('../../src/scene/peaks/kit.js');
const { PEAK_IDS, PEAKS } = await import('../../src/scene/peaks/index.js');
const CAT = await import('../../src/school/catalogue.js');
const { existsSync } = await import('node:fs');

const args = process.argv.slice(2);
const quiet = args.includes('--quiet');
const asked = args.filter((a) => !a.startsWith('--'));
const written = PEAK_IDS.filter((id) => existsSync(new URL(`../../src/scene/peaks/${id}.js`, import.meta.url)));
const which = asked.length ? asked : ['fixture', ...written];

const BUDGET = { triangles: 250000, drawCalls: 120, pointLights: 3 };
const RADIUS = 0.35; // a man's girth (player.js)
const STEP = 0.45; // the most he steps up or down without a leap or a fall (floors.js, player.js ledges)
const LEAP = 0.83; // a leap's height (config jumpSpeed² / 2·gravity)
const GRID = 0.5; // the walk's grid
const clock = () => new Date(2026, 5, 1, 13);

let failed = false;
for (const id of which) {
  const ok = await prove(id);
  if (!ok) failed = true;
}
console.log(failed ? '\nPEAKS: FAULTS FOUND' : '\nPEAKS OK');
process.exit(failed ? 1 : 0);

// ======================================================================================

async function prove(id) {
  console.log(`\n==== ${id} ====`);
  const faults = [];
  const fault = (what) => faults.push(what);
  let place;
  let wantRooms;
  const t0 = Date.now();
  try {
    if (id === 'fixture') {
      ({ place, rooms: wantRooms } = buildFixture());
    } else {
      const mod = await PEAKS[id]();
      place = mod.buildPeak({ clock });
      wantRooms = CAT.roomsOfCampus(id);
    }
  } catch (err) {
    console.log(`  could not build: ${err.stack ?? err}`);
    return false;
  }
  console.log(`built in ${Date.now() - t0} ms`);

  // ---------- the rooms ----------
  const built = Object.keys(place.classrooms).sort();
  const want = [...wantRooms].sort();
  for (const r of want) if (!built.includes(r)) fault(`catalogue room "${r}" is not built`);
  for (const r of built) if (!want.includes(r)) fault(`room "${r}" is built but is not in the catalogue for ${id}`);
  for (const [rid, c] of Object.entries(place.classrooms)) {
    if (c.seats?.length !== 6) fault(`room ${rid}: ${c.seats?.length} seats (6 wanted)`);
    const names = id === 'fixture' ? null : CAT.stationsOf(rid);
    if (names && c.stations.length !== names.length) fault(`room ${rid}: ${c.stations.length} stations, the catalogue has ${names.length}`);
    if (!place.teachers[rid]) fault(`room ${rid} has no professor`);
    if (!c.box || !(c.box.maxX > c.box.minX)) fault(`room ${rid} has no box`);
  }

  // ---------- the budget ----------
  let triangles = 0;
  let meshes = 0;
  let pointLights = 0;
  let nan = 0;
  place.scene.updateMatrixWorld(true);
  place.scene.traverse((o) => {
    if (o.isPointLight) pointLights++;
    if (!(o.isMesh || o.isPoints) || !o.geometry) return;
    meshes++;
    const pos = o.geometry.attributes.position;
    if (o.isMesh) triangles += (o.geometry.index ? o.geometry.index.count : pos.count) / 3;
    for (let i = 0; i < pos.array.length; i++) if (!Number.isFinite(pos.array[i])) {
      nan++;
      break;
    }
  });
  if (nan) fault(`${nan} meshes have NaN in their positions`);
  for (const c of place.colliders) for (const k of ['x', 'z', 'r', 'minX', 'maxX', 'minZ', 'maxZ', 'y0', 'y1', 'halfX', 'halfZ']) if (k in c && !Number.isFinite(c[k])) {
    fault(`a collider has ${k} = ${c[k]}`);
    break;
  }
  for (const s of place.spots) if (![s.x, s.z, s.y ?? 0, s.radius].every(Number.isFinite)) fault(`spot ${s.id} has no place (${s.x}, ${s.y}, ${s.z}, r ${s.radius})`);
  console.log(`scene: ${Math.round(triangles)} triangles, ${meshes} meshes, ${pointLights} PointLights, ${place.colliders.length} colliders, ${place.spots.length} spots, ${place.people?.length ?? 0} people, ${built.length} rooms`);
  if (triangles > BUDGET.triangles) fault(`${Math.round(triangles)} triangles: over the budget of ${BUDGET.triangles}`);
  if (pointLights > BUDGET.pointLights) fault(`${pointLights} PointLights: over the budget of ${BUDGET.pointLights}`);

  // ---------- the arrivals ----------
  const ring = CAT.RING;
  const k = ring.indexOf(id);
  const nb = id === 'fixture' ? place.bridges.map((b) => b.to) : [ring[(k + ring.length - 1) % ring.length], ring[(k + 1) % ring.length]];
  for (const key of ['dock', ...nb.map((n) => `bridge:${n}`)]) {
    const a = place.arrivals[key];
    if (!a) fault(`no arrival "${key}"`);
    else if (![a.x, a.y, a.z, a.facing].every(Number.isFinite)) fault(`arrival ${key} is not a place: ${JSON.stringify(a)}`);
  }
  if (place.bridges.length !== 2) fault(`${place.bridges.length} bridges (2 wanted)`);

  // ---------- the walk ----------
  const W = makeWalker(place);
  const start = place.arrivals.dock;
  if (!start) {
    report(id, faults);
    return false;
  }
  const t1 = Date.now();
  const reach = W.flood(start);
  console.log(`walked: ${reach.nodes.size} places stood on in ${Date.now() - t1} ms (${reach.steps} steps tried)`);
  for (const f of reach.faults.slice(0, 40)) fault(f);
  if (reach.faults.length > 40) fault(`… and ${reach.faults.length - 40} more walking faults`);

  const targets = [];
  for (const s of place.spots) targets.push({ what: `spot ${s.id}`, x: s.x, y: s.y ?? 0, z: s.z, r: Math.max(0.6, s.radius - 0.2) });
  for (const [rid, c] of Object.entries(place.classrooms)) {
    c.seats.forEach((s, i) => targets.push({ what: `seat ${rid}:${i}`, x: s.x, y: s.y, z: s.z, r: 1.0 }));
    targets.push({ what: `professor ${rid}`, x: c.teacher.x, y: c.teacher.y, z: c.teacher.z, r: 1.8 });
    c.stations.forEach((s, i) => {
      targets.push({ what: `station ${rid}:${i} (${s.label})`, x: s.x, y: s.y, z: s.z, r: 0.5 });
      if (s.teacherAt) targets.push({ what: `station ${rid}:${i}'s place for the professor`, x: s.teacherAt.x, y: s.teacherAt.y, z: s.teacherAt.z, r: 0.5 });
    });
  }
  for (const [hid, h] of Object.entries(place.halls)) targets.push({ what: `hall ${hid}'s door`, x: h.door.x, y: h.door.y, z: h.door.z, r: 1.2 });
  for (const b of place.bridges) targets.push({ what: `the sky gate to ${b.to}`, x: b.gate.x, y: b.gate.y, z: b.gate.z, r: b.radius });
  for (const [key, a] of Object.entries(place.arrivals)) targets.push({ what: `arrival ${key}`, x: a.x, y: a.y, z: a.z, r: 0.6 });
  for (const [name, p] of Object.entries(place.places)) targets.push({ what: `place ${name}`, x: p.x, y: p.y, z: p.z, r: 0.8, water: p.water });
  let missed = 0;
  for (const t of targets) {
    if (!reach.near(t.x, t.y, t.z, t.r, t.water ? 6 : 0.7)) {
      missed++;
      fault(`cannot be reached on foot from the dock: ${t.what} at (${t.x.toFixed(2)}, ${t.y.toFixed(2)}, ${t.z.toFixed(2)})`);
    }
  }
  console.log(`targets: ${targets.length - missed} of ${targets.length} reached`);

  // ---------- the draw calls of a view ----------
  let worst = { calls: 0, at: '' };
  const cam = new THREE.PerspectiveCamera(55, 16 / 9, 0.1, 1000);
  for (const [name, p] of Object.entries(place.places)) {
    const pos = new THREE.Vector3(p.x, p.y, p.z);
    place.update(0.05, pos, cam);
    for (let a = 0; a < 4; a++) {
      const yaw = (p.facing ?? 0) + (a * Math.PI) / 2;
      // the eye as the orbit camera puts it: behind him and above
      cam.position.set(p.x - Math.sin(yaw) * 5.5, p.y + 3.0, p.z - Math.cos(yaw) * 5.5);
      cam.lookAt(p.x + Math.sin(yaw) * 4, p.y + 1.2, p.z + Math.cos(yaw) * 4);
      cam.updateMatrixWorld(true);
      const calls = drawCalls(place.scene, cam);
      if (calls > worst.calls) worst = { calls, at: `${name}, looking ${['ahead', 'right', 'back', 'left'][a]}` };
    }
  }
  console.log(`draw calls: at most ${worst.calls} in a view (${worst.at}) — budget ${BUDGET.drawCalls}`);
  if (worst.calls > BUDGET.drawCalls) fault(`${worst.calls} draw calls in a view (${worst.at}): over the budget of ${BUDGET.drawCalls}`);

  if (!quiet) {
    console.log('places:', Object.keys(place.places).join(', '));
    console.log('halls:', Object.entries(place.halls).map(([h, v]) => `${h} (${v.name})`).join(', '));
  }
  place.dispose();
  return report(id, faults);
}

function report(id, faults) {
  if (!faults.length) {
    console.log(`${id}: OK`);
    return true;
  }
  console.log(`${id}: ${faults.length} FAULT(S)`);
  for (const f of faults) console.log(`  ✗ ${f}`);
  return false;
}

// the meshes the renderer would draw from this eye: visible all the way up, in the frustum
function drawCalls(scene, cam) {
  const frustum = new THREE.Frustum().setFromProjectionMatrix(new THREE.Matrix4().multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse));
  let n = 0;
  const visit = (o) => {
    if (!o.visible) return;
    if ((o.isMesh || o.isPoints || o.isSprite) && o.geometry) {
      if (o.frustumCulled === false) n++;
      else {
        if (!o.geometry.boundingSphere) o.geometry.computeBoundingSphere();
        const s = o.geometry.boundingSphere.clone().applyMatrix4(o.matrixWorld);
        if (frustum.intersectsSphere(s)) n++;
      }
    }
    for (const c of o.children) visit(c);
  };
  visit(scene);
  return n;
}

// ======================================================================================
// the walker: the game's own collision, a flood over a grid from where he is set down
// ======================================================================================

function makeWalker(place) {
  const G = place.groundAt;
  const water = place.waterAt ?? (() => null);
  const floors = place.floors;
  // colliders in buckets, each list kept in the order the game pushes them (player.js: one after another)
  const CELL = 4;
  const buckets = new Map();
  place.colliders.forEach((c, i) => {
    let x0, x1, z0, z1;
    if (c.r !== undefined && c.halfX === undefined) [x0, x1, z0, z1] = [c.x - c.r, c.x + c.r, c.z - c.r, c.z + c.r];
    else if (c.cos !== undefined) {
      const e = c.halfX + c.halfZ;
      [x0, x1, z0, z1] = [c.x - e, c.x + e, c.z - e, c.z + e];
    } else[x0, x1, z0, z1] = [c.minX, c.maxX, c.minZ, c.maxZ];
    const m = RADIUS + 0.1;
    for (let a = Math.floor((x0 - m) / CELL); a <= Math.floor((x1 + m) / CELL); a++) {
      for (let b = Math.floor((z0 - m) / CELL); b <= Math.floor((z1 + m) / CELL); b++) {
        const key = `${a},${b}`;
        if (!buckets.has(key)) buckets.set(key, []);
        buckets.get(key).push(i);
      }
    }
  });
  const none = [];
  const near = (x, z) => buckets.get(`${Math.floor(x / CELL)},${Math.floor(z / CELL)}`) ?? none;

  // player.js resolveCollisions, for a point and a height of feet
  function push(p, feet) {
    for (const i of near(p.x, p.z)) {
      const c = place.colliders[i];
      if (!reaches(c, feet)) continue;
      if (c.r !== undefined && c.cos === undefined) {
        const dx = p.x - c.x;
        const dz = p.z - c.z;
        const m = c.r + RADIUS;
        const d2 = dx * dx + dz * dz;
        if (d2 < m * m && d2 > 1e-9) {
          const d = Math.sqrt(d2);
          p.x = c.x + (dx / d) * m;
          p.z = c.z + (dz / d) * m;
        }
      } else if (c.cos !== undefined) {
        const dx = p.x - c.x;
        const dz = p.z - c.z;
        const u = dx * c.cos - dz * c.sin;
        const w = dx * c.sin + dz * c.cos;
        const hu = c.halfX + RADIUS;
        const hw = c.halfZ + RADIUS;
        if (u > -hu && u < hu && w > -hw && w < hw) {
          let nu = 0;
          let nw = 0;
          if (hu - Math.abs(u) < hw - Math.abs(w)) nu = u < 0 ? -1 : 1;
          else nw = w < 0 ? -1 : 1;
          const pu = nu ? nu * hu : u;
          const pw = nw ? nw * hw : w;
          p.x = c.x + pu * c.cos + pw * c.sin;
          p.z = c.z - pu * c.sin + pw * c.cos;
        }
      } else {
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
  }

  // is (x, z) at height y ground a man may stand on: a pad, a stair, a deck, or a floor of a hall
  function walkable(x, z, y) {
    if (water(x, z) !== null) return true;
    for (const s of floors.surfaces) {
      if (x < s.minX || x > s.maxX || z < s.minZ || z > s.maxZ) continue;
      if (Math.abs(s.at(x, z) - y) < 0.06) return true;
    }
    return place.walkable(x, z);
  }

  // the ground a man finds from where he stands (in a pool, from its surface: he swims and climbs out onto a ledge)
  function ground(x, z, y) {
    const w = water(x, z);
    return G(x, z, w !== null ? Math.max(y, w + 0.5) : y);
  }

  // one move toward (tx, tz): → { x, y, z, fault }
  function move(from, tx, tz, { leap = false } = {}) {
    const p = { x: from.x, y: from.y, z: from.z };
    const d = Math.hypot(tx - p.x, tz - p.z);
    const n = Math.max(1, Math.ceil(d / 0.1));
    const sx = (tx - p.x) / n;
    const sz = (tz - p.z) / n;
    for (let i = 0; i < n; i++) {
      p.x += sx;
      p.z += sz;
      const feet = leap && i < n - 1 ? p.y + LEAP : p.y;
      push(p, feet);
      push(p, feet);
      const y = ground(p.x, p.z, leap ? p.y + LEAP : p.y);
      if (y < p.y - STEP && water(p.x, p.z) === null) {
        // a fall: down a stair is only ever a step; this is a ledge he went off
        return { ...p, y, fault: `${leap ? 'a leap' : 'a step'} from (${from.x.toFixed(2)}, ${from.y.toFixed(2)}, ${from.z.toFixed(2)}) falls ${(p.y - y).toFixed(2)} at (${p.x.toFixed(2)}, ${p.z.toFixed(2)})` };
      }
      p.y = y;
      if (!walkable(p.x, p.z, p.y)) return { ...p, fault: `${leap ? 'a leap' : 'a step'} from (${from.x.toFixed(2)}, ${from.y.toFixed(2)}, ${from.z.toFixed(2)}) leaves the walkable ground at (${p.x.toFixed(2)}, ${p.y.toFixed(2)}, ${p.z.toFixed(2)})` };
    }
    return p;
  }

  function flood(start) {
    const nodes = new Map(); // key → { x, y, z }
    const byCell = new Map(); // "ix,iz" → [node]
    const faults = [];
    const seenFault = new Set();
    let steps = 0;
    const keyOf = (x, z, y) => `${Math.round(x / GRID)},${Math.round(z / GRID)},${Math.round(y * 4)}`;
    const add = (p) => {
      const key = keyOf(p.x, p.z, p.y);
      if (nodes.has(key)) return false;
      const node = { x: Math.round(p.x / GRID) * GRID, z: Math.round(p.z / GRID) * GRID, y: p.y };
      nodes.set(key, node);
      const cell = `${Math.round(p.x / GRID)},${Math.round(p.z / GRID)}`;
      if (!byCell.has(cell)) byCell.set(cell, []);
      byCell.get(cell).push(node);
      queue.push(node);
      return true;
    };
    const queue = [];
    const s0 = { x: start.x, z: start.z, y: ground(start.x, start.z, (start.y ?? 0) + 0.3) };
    // from where he is set down, onto the grid
    const first = move(s0, Math.round(s0.x / GRID) * GRID, Math.round(s0.z / GRID) * GRID);
    if (first.fault) faults.push(`set down at the dock: ${first.fault}`);
    add(first);
    const note = (f, p) => {
      const key = `${Math.round(p.x)},${Math.round(p.z)}`;
      if (seenFault.has(key)) return;
      seenFault.add(key);
      faults.push(f);
    };
    while (queue.length) {
      const n = queue.pop();
      for (let a = 0; a < 8; a++) {
        const dx = Math.round(Math.cos((a * Math.PI) / 4));
        const dz = Math.round(Math.sin((a * Math.PI) / 4));
        const tx = n.x + dx * GRID;
        const tz = n.z + dz * GRID;
        steps++;
        const r = move(n, tx, tz);
        if (r.fault) {
          note(r.fault, r);
          continue;
        }
        if (Math.hypot(r.x - tx, r.z - tz) < 0.12) add({ x: tx, z: tz, y: r.y });
        // a leap two grid steps that way: over nothing that should hold him
        const l = move(n, n.x + dx * GRID * 3, n.z + dz * GRID * 3, { leap: true });
        if (l.fault) note(l.fault, l);
      }
    }
    return {
      nodes,
      faults,
      steps,
      near(x, y, z, r, tol = 0.7) {
        const R = Math.ceil(r / GRID) + 1;
        const cx = Math.round(x / GRID);
        const cz = Math.round(z / GRID);
        for (let a = cx - R; a <= cx + R; a++) {
          for (let b = cz - R; b <= cz + R; b++) {
            for (const node of byCell.get(`${a},${b}`) ?? []) {
              if (Math.hypot(node.x - x, node.z - z) <= r && Math.abs(node.y - y) < tol) return true;
            }
          }
        }
        return false;
      },
    };
  }

  return { flood, move, ground, walkable };
}

// ======================================================================================
// THE FIXTURE: a peak defined here, to prove the kit beyond what any one campus uses —
// a hall of one room; one of four rooms on a floor; one of eight rooms on two floors with
// labs, exhibits, people and a large room; every roof style; every arcade; every face.
// ======================================================================================

function buildFixture() {
  const teacher = (name, woman) => ({ name: `Professor ${name}`, short: `Professor ${name}`, woman });
  const room = (id, floor = 0, extra = {}) => ({ id, name: `the ${id[0].toUpperCase()}${id.slice(1)} Room`, floor, stations: ['the demonstration table'], teacher: teacher(id, id.length % 2 === 0), ...extra });
  const lab = (id, floor, lab, extra = {}) => room(id, floor, {
    lab,
    labNote: `a ${lab} lab`,
    stations: ['the demonstration table', `the ${lab} bench`, `the ${lab} wall`],
    exhibits: [
      { name: `the ${lab} case`, text: 'Something shown in a case.' },
      { name: `the ${lab} board`, text: 'Something written up on a board.' },
      { name: `the ${lab} model`, text: 'Something on a plinth.' },
    ],
    people: [
      { name: 'Ada', title: 'the lab assistant', woman: true, at: 1, lines: ['I keep the bench.', 'Ask me anything.'] },
      { name: 'Bo', title: 'the technician', woman: false, at: 2, lines: ['I watch the wall.'] },
    ],
    ...extra,
  });
  const HALLS = [
    { hall: { id: 'fx-one', name: 'the One-Room Hall', subject: 'One Subject', rooms: [room('fxsolo')] }, style: { roof: 'gable', arcade: 'post', windows: 'square' } },
    { hall: { id: 'fx-row', name: 'the Row', subject: 'Four Subjects', rooms: ['fxa', 'fxb', 'fxc', 'fxd'].map((r) => room(r)) }, style: { roof: 'hip', arcade: 'column', windows: 'round' } },
    {
      hall: {
        id: 'fx-big', name: 'the Great Hall', subject: 'Every Lab',
        rooms: [lab('fxchem', 0, 'chem'), lab('fxshop', 0, 'workshop'), room('fxplain'), lab('fxwide', 0, 'data', { large: true }),
          lab('fxup1', 1, 'circuits'), room('fxup2', 1), lab('fxup3', 1, 'servers'), room('fxup4', 1)],
      },
      style: { roof: 'flat', arcade: 'arch', windows: 'arch' },
    },
    { hall: { id: 'fx-dome', name: 'the Domed Hall', rooms: [room('fxdome'), room('fxdome2', 1)] }, style: { roof: 'dome', arcade: 'none', stair: 'left' } },
    { hall: { id: 'fx-pagoda', name: 'the Pagoda', rooms: [room('fxpagoda')] }, style: { roof: 'pagoda', arcade: 'post' } },
    { hall: { id: 'fx-onion', name: 'the Onion Hall', rooms: [room('fxonion'), room('fxonion2')] }, style: { roof: 'onion', arcade: 'arch', windows: 'round' } },
    { hall: { id: 'fx-saw', name: 'the Workshop', rooms: [lab('fxsaw', 0, 'workshop'), room('fxsaw2')] }, style: { roof: 'sawtooth', arcade: 'none' } },
    { hall: { id: 'fx-glass', name: 'the Glasshouse', rooms: [lab('fxglass', 0, 'bio')] }, style: { roof: 'glass', arcade: 'column' } },
    { hall: { id: 'fx-thatch', name: 'the Thatched Hall', rooms: [room('fxthatch')] }, style: { roof: 'thatch', arcade: 'post', windows: 'square' } },
    { hall: { id: 'fx-shell', name: 'the Shell', rooms: [room('fxshell')] }, style: { shell: true, arcade: 'none' } },
  ];
  const P = createPeak({ id: 'fixture', clock, neighbors: ['law', 'sports'], palette: undefined });
  // the summit: a great court, a raised dais up a stair, a south terrace down a stair with a pool, the dock below it
  P.pad('court', [-90, 90, -70, 34], 0, { ground: 'paving' });
  P.pad('dais', [-90, -55, -100, -70], 2.4, { ground: 'lawn', rail: 'balustrade' });
  P.stair('dais-up', [-68, -62, -76, -70], 'z', 2.4, 0);
  P.pad('terrace', [-40, 40, 34, 52], -3, { ground: 'gravel', rail: 'fence', face: 'rock' });
  P.stair('terrace-down', [-4, 4, 30, 34], 'z', 0, -3);
  P.pad('pool', [16, 30, 38, 48], -3, { ground: 'water', depth: 2.2, steps: 'w' });
  // halls: a row facing south along the north, a row facing north along the south, one facing east, one west
  const placed = [];
  const row = (list, z, face) => {
    let x = -84;
    for (const h of list) {
      const s = P.hallSize(h.hall, h.style);
      const at = x + s.left;
      placed.push(P.hallFrom(h.hall, { x: at, z, face }, h.style));
      x = at + s.right + 4;
    }
  };
  row(HALLS.slice(0, 3), -48, 's');
  row(HALLS.slice(3, 8), 6, 'n');
  // two more turned: the thatch facing east, the shell facing west
  placed.push(P.hallFrom(HALLS[8].hall, { x: 62, z: -12, face: 'e' }, HALLS[8].style));
  placed.push(P.hallFrom(HALLS[9].hall, { x: 76, z: -12, face: 'w' }, HALLS[9].style));
  // the shell gets a plain roof of the peak's own, as a builder would
  // the dock, the bridges, the advisor, the signs
  P.dock({ x: -12, z: 52, face: 's' });
  P.bridge('west', { z: -20 });
  P.bridge('east', { z: -40 });
  P.advisor({ x: -6, z: 46, facing: Math.PI });
  P.sign({ x: 6, z: 31.5, title: 'The Fixture', lines: ['Every hall of the kit'] });
  P.view({ id: 'south', label: 'look out south', x: 30, z: 51, at: [30, -20, 200] });
  P.exhibit({ x: 0, z: -10, label: 'the orrery', text: 'A thing outdoors to read.' });
  P.place('court', 0, 0, -10, Math.PI);
  P.place('dais', -72, 2.4, -85, 0);
  P.place('pool', 24, -3.22, 44, 0, { water: true });
  const place = P.finish();
  const rooms = HALLS.flatMap((h) => h.hall.rooms.map((r) => r.id));
  return { place, rooms };
}
