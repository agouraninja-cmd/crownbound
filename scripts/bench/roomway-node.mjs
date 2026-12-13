// The counselor's mark, followed on foot in plain node (no browser): a dev tool, not the game.
//   node scripts/bench/roomway-node.mjs                 the Commons and every peak
//   node scripts/bench/roomway-node.mjs commons tech    only those
//   … --quiet                                           only the faults and the summary
//
// For every classroom of every peak it builds the place as the game does and then:
//   · builds the walking map about its hall (src/school/roomway.js routeTo) and times it
//   · stands a man at its hall's front door (place.halls[hall].door — where the mark led before) and lets
//     him FOLLOW THE MARK (route.from) as a player would who walks straight at it: a pace a tenth at a time,
//     put out of every collider he feels (player.js's rule, colliders with heights), on the ground a man
//     finds from where he stands (floors.js groundAt). When he walks into something he sidesteps along it,
//     as a player steers round a desk. He must be IN the room (inRoom) within a long walk; else it is a
//     fault, with where he stuck.
// Exit code 1 on any fault.
//
// The few canvas-drawn textures want a DOM; a stub that swallows every call is enough (CLAUDE.md).
const swallow = new Proxy(function () {}, { get: (t, k) => (k === Symbol.toPrimitive ? () => 0 : swallow), apply: () => swallow, construct: () => swallow });
const canvas = { width: 64, height: 64, getContext: () => swallow, style: {}, addEventListener() {} };
globalThis.document = { createElement: () => ({ ...canvas }), createElementNS: () => ({ ...canvas }) };
globalThis.window = globalThis;
globalThis.self = globalThis;
// prefs.js reads localStorage at load (since The Classic Lighting): a Map stands in for it (as libui.node.mjs's)
const lsStore = new Map();
globalThis.localStorage = { getItem: (k) => (lsStore.has(k) ? lsStore.get(k) : null), setItem: (k, v) => lsStore.set(k, String(v)), removeItem: (k) => lsStore.delete(k), clear: () => lsStore.clear() };
if (!globalThis.performance) globalThis.performance = { now: () => Date.now() };

const { reaches } = await import('../../src/scene/floors.js');
const { routeTo, inRoom } = await import('../../src/school/roomway.js');
const { PEAK_IDS, PEAKS } = await import('../../src/scene/peaks/index.js');
const CAT = await import('../../src/school/catalogue.js');

const args = process.argv.slice(2);
const quiet = args.includes('--quiet');
const asked = args.filter((a) => !a.startsWith('--'));
const which = asked.length ? asked : ['commons', ...PEAK_IDS.filter((id) => id !== 'commons')];
const clock = () => new Date(2026, 5, 1, 13);
const RADIUS = 0.35; // a man's girth (player.js)
const PACE = 0.1;
const LONGEST = 4000; // paces of a tenth: 400 units' walk

let failed = false;
let rooms = 0;
for (const id of which) {
  let place;
  const t0 = Date.now();
  try {
    if (id === 'commons') {
      const { buildCampus } = await import('../../src/scene/campus/campus.js');
      const theater = await import('../../src/scene/campus/theater.js').then((m) => m.buildTheater ?? null, () => null);
      place = buildCampus({ clock, theater });
    } else {
      const mod = await PEAKS[id]();
      place = mod.buildPeak({ clock });
    }
  } catch (err) {
    console.log(`${id}: could not build — ${err.stack ?? err}`);
    failed = true;
    continue;
  }
  const faults = [];
  const lines = [];
  for (const [roomId, room] of Object.entries(place.classrooms ?? {})) {
    rooms++;
    const hall = room.hall ?? CAT.ROOMS[roomId]?.hall;
    const door = place.halls?.[hall]?.door;
    if (!door) {
      faults.push(`${roomId}: its hall "${hall}" has no door`);
      continue;
    }
    const t1 = Date.now();
    const route = routeTo(room, place, door);
    const ms = Date.now() - t1;
    const r = follow(place, room, door, route);
    const note = `${roomId.padEnd(14)} ${String(room.name).padEnd(26)} floor ${room.floor ?? 0}  map ${route.nodes} nodes in ${ms} ms  ${r.ok ? `in after ${(r.paces * PACE).toFixed(0)} units` : `STUCK ${r.why} at (${r.at.x.toFixed(1)}, ${r.at.y.toFixed(1)}, ${r.at.z.toFixed(1)})`}`;
    lines.push(note);
    if (!r.ok) faults.push(`${roomId} (${room.name}, ${hall}): ${r.why} at (${r.at.x.toFixed(1)}, ${r.at.y.toFixed(1)}, ${r.at.z.toFixed(1)}), heading for ${r.stop?.why} (${r.stop?.at.x.toFixed(1)}, ${r.stop?.at.y.toFixed(1)}, ${r.stop?.at.z.toFixed(1)})`);
  }
  console.log(`\n==== ${id} (built in ${Date.now() - t0} ms, ${Object.keys(place.classrooms ?? {}).length} rooms) ====`);
  if (!quiet) for (const l of lines) console.log(`  ${l}`);
  for (const f of faults) console.log(`  FAULT ${f}`);
  if (faults.length) failed = true;
  place.dispose?.();
}
console.log(failed ? `\nROOMWAY: FAULTS FOUND (${rooms} rooms)` : `\nROOMWAY OK (${rooms} rooms)`);
process.exit(failed ? 1 : 0);

// ======================================================================================

// a man walks from the hall's door after the mark until he is in the room
function follow(place, room, door, route) {
  const near = bucketed(place.colliders);
  // on the ground at the door — or at the door's own height, where its point hangs over a terrace's edge
  const under = place.groundAt(door.x, door.z, (door.y ?? 0) + 0.4);
  const p = { x: door.x, z: door.z, y: route.from({ x: door.x, z: door.z, y: under }) || Math.abs(under - (door.y ?? 0)) < 0.5 ? under : door.y };
  let stuckFor = 0;
  let side = 0; // sidestepping along what he walked into: +1 / −1 of his way, for a while
  let sideLeft = 0;
  let stop = null;
  for (let i = 0; i < LONGEST; i++) {
    if (inRoom(room, p)) return { ok: true, paces: i };
    const w = route.from(p);
    if (!w) return { ok: false, why: 'off the map', at: p, stop };
    stop = { at: w.at, why: 'route' };
    let dx = stop.at.x - p.x;
    let dz = stop.at.z - p.z;
    const d = Math.hypot(dx, dz);
    if (d < 0.05) return { ok: false, why: 'stood at its mark, not in the room', at: p, stop };
    dx /= d;
    dz /= d;
    if (sideLeft > 0) {
      // along the obstacle: his way turned a right angle, a little of it kept
      [dx, dz] = [dx * 0.25 - dz * side, dz * 0.25 + dx * side];
      const l = Math.hypot(dx, dz);
      dx /= l;
      dz /= l;
      sideLeft--;
    }
    const was = { x: p.x, z: p.z };
    const step = Math.min(PACE, d);
    p.x += dx * step;
    p.z += dz * step;
    push(near, p, p.y);
    push(near, p, p.y);
    const y = place.groundAt(p.x, p.z, p.y);
    if (y < p.y - 0.45) return { ok: false, why: `fell ${(p.y - y).toFixed(2)}`, at: p, stop };
    p.y = y;
    const moved = Math.hypot(p.x - was.x, p.z - was.z);
    if (moved < step * 0.3) {
      stuckFor++;
      if (stuckFor > 3 && sideLeft === 0) {
        side = side === 1 ? -1 : 1;
        sideLeft = 25;
        stuckFor = 0;
      }
    } else stuckFor = 0;
  }
  return { ok: false, why: 'never got there', at: p, stop };
}

function bucketed(colliders) {
  const CELL = 4;
  const buckets = new Map();
  colliders.forEach((c) => {
    let x0, x1, z0, z1;
    if (c.cos !== undefined) {
      const e = c.halfX + c.halfZ;
      [x0, x1, z0, z1] = [c.x - e, c.x + e, c.z - e, c.z + e];
    } else if (c.r !== undefined) [x0, x1, z0, z1] = [c.x - c.r, c.x + c.r, c.z - c.r, c.z + c.r];
    else [x0, x1, z0, z1] = [c.minX, c.maxX, c.minZ, c.maxZ];
    const m = RADIUS + 0.1;
    for (let a = Math.floor((x0 - m) / CELL); a <= Math.floor((x1 + m) / CELL); a++) {
      for (let b = Math.floor((z0 - m) / CELL); b <= Math.floor((z1 + m) / CELL); b++) {
        const key = `${a},${b}`;
        if (!buckets.has(key)) buckets.set(key, []);
        buckets.get(key).push(c);
      }
    }
  });
  return (x, z) => buckets.get(`${Math.floor(x / CELL)},${Math.floor(z / CELL)}`) ?? [];
}

// player.js resolveCollisions, for a point and a height of feet
function push(near, p, feet) {
  for (const c of near(p.x, p.z)) {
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
