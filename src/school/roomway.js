// The way to a classroom: where the counselor's mark leads once he is at the
// hall she named (the owner, 2026-12-12: "the counsiler still doesnt show you
// where a certain class is" — her mark led to the hall's front door and went out
// there, and the room itself was his to find). Near the hall the mark follows a
// real way on foot to the room — through the door, up or down whatever stairs,
// along the gallery, in at the room's own door. Pure — no THREE, no DOM: it
// walks a place's colliders and floors by player.js's own rules, and loads in
// plain node (scripts/bench/roomway-node.mjs follows it to every classroom).
//
//   routeTo(room, place, hallDoor)   → route                 a walking map of the ground about the hall (its door,
//                                   and all its rooms, and a margin), every half pace a node, each knowing how
//                                   many steps it is from inside the room. Built once a room (kept on a WeakMap):
//                                   a fraction of a second — the first time the mark is asked near that hall.
//   route.from(pos)               → { at: { x, y, z }, paces } | null   a few paces on along the way from where he
//                                   stands, and how far the whole way still is; null when he is off the map (far
//                                   from the hall, or somewhere it never reached)
//   inRoom(room, pos)             is he in the room's box, on its floor
//
// A room is a classroom as the places give it: { box: { minX, maxX, minZ, maxZ, minY, maxY }, y, hall } (y its
// floor). A place gives { colliders, groundAt, classrooms } (and waterAt: deep water is no way).

import { reaches } from '../scene/floors.js';

const GRID = 0.5; // the map's step
const RADIUS = 0.35; // a man's girth (player.js)
const DROP = 0.45; // the most he steps down without a fall (player.js ledges) — and up, without a leap (floors.js STEP)
const MARGINS = [10, 20, 32, 46]; // the map runs this far past the hall's door and rooms — the first that reaches the door
const AHEAD = 14; // the mark hangs up to this many steps on along the way (seven paces), as far as he can walk straight
const SAME_FLOOR = 1.2; // within this of the room's floor he is on its floor

// ---------- colliders, as player.js feels them ----------

const indexes = new WeakMap();
function indexOf(colliders) {
  let ix = indexes.get(colliders);
  if (ix && ix.n === colliders.length) return ix;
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
  ix = { n: colliders.length, near: (x, z) => buckets.get(`${Math.floor(x / CELL)},${Math.floor(z / CELL)}`) ?? [] };
  indexes.set(colliders, ix);
  return ix;
}

// player.js resolveCollisions, for a point and a height of feet: put him out of what he feels
function push(ix, p, feet) {
  for (const c of ix.near(p.x, p.z)) {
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

// ---------- the walking map ----------

export function inRoom(room, pos) {
  const b = room.box;
  const y = room.y ?? b.minY ?? 0;
  return pos.x > b.minX && pos.x < b.maxX && pos.z > b.minZ && pos.z < b.maxZ && Math.abs(pos.y - y) < SAME_FLOOR;
}

const routes = new WeakMap();

export function routeTo(room, place, hallDoor = null) {
  if (routes.has(room)) return routes.get(room);
  const ix = indexOf(place.colliders);
  const ground = place.groundAt;
  const deep = (x, z, y) => {
    const w = place.waterAt?.(x, z);
    return w !== null && w !== undefined && w > y + 0.25;
  };
  // the map's bounds: the hall's door and every room of the hall, and a margin — grown until the map
  // reaches the hall's door (a stair outside the hall, a bridge from the next one over)
  const boxes = Object.values(place.classrooms ?? {}).filter((r) => r.box && (r === room || (room.hall && r.hall === room.hall))).map((r) => r.box);
  const around = {
    minX: Math.min(...boxes.map((b) => b.minX), hallDoor?.x ?? Infinity),
    maxX: Math.max(...boxes.map((b) => b.maxX), hallDoor?.x ?? -Infinity),
    minZ: Math.min(...boxes.map((b) => b.minZ), hallDoor?.z ?? Infinity),
    maxZ: Math.max(...boxes.map((b) => b.maxZ), hallDoor?.z ?? -Infinity),
  };
  const cellOf = (v) => Math.round(v / GRID);
  const keyOf = (x, z, y) => `${cellOf(x)},${cellOf(z)},${Math.round(y * 4)}`;

  // a walk in a straight line, as he would walk it: in tenths of a pace, put out of what he feels, on the
  // ground he finds from where he stands — where it ends, or null (a fall, deep water)
  function walk(from, tx, tz) {
    const p = { x: from.x, y: from.y, z: from.z };
    const n = Math.max(1, Math.ceil(Math.hypot(tx - p.x, tz - p.z) / 0.1));
    const sx = (tx - p.x) / n;
    const sz = (tz - p.z) / n;
    for (let i = 0; i < n; i++) {
      p.x += sx;
      p.z += sz;
      push(ix, p, p.y);
      push(ix, p, p.y);
      const y = ground(p.x, p.z, p.y);
      if (y < p.y - DROP || deep(p.x, p.z, y)) return null;
      p.y = y;
    }
    return p;
  }
  const reached = (p, tx, tz, ty = null) => p && Math.hypot(p.x - tx, p.z - tz) < 0.15 && (ty === null || Math.abs(p.y - ty) < 0.3);

  function build(margin) {
    const minX = around.minX - margin;
    const maxX = around.maxX + margin;
    const minZ = around.minZ - margin;
    const maxZ = around.maxZ + margin;
    const nodes = new Map(); // "i,k,level" → { x, z, y, d }
    const byCell = new Map(); // "i,k" → [node]
    const queue = [];
    const add = (x, z, y, d) => {
      const key = keyOf(x, z, y);
      if (nodes.has(key)) return;
      const n = { x: cellOf(x) * GRID, z: cellOf(z) * GRID, y, d };
      nodes.set(key, n);
      const ck = `${cellOf(x)},${cellOf(z)}`;
      if (!byCell.has(ck)) byCell.set(ck, []);
      byCell.get(ck).push(n);
      queue.push(n);
    };
    // the room itself is step nought: every free cell within its box, on its floor
    const y0 = room.y ?? room.box.minY ?? 0;
    const b = room.box;
    for (let x = Math.ceil((b.minX + 0.4) / GRID) * GRID; x <= b.maxX - 0.4; x += GRID) {
      for (let z = Math.ceil((b.minZ + 0.4) / GRID) * GRID; z <= b.maxZ - 0.4; z += GRID) {
        const y = ground(x, z, y0 + 0.4);
        if (Math.abs(y - y0) > 0.5) continue;
        const p = { x, y, z };
        push(ix, p, y);
        if (Math.hypot(p.x - x, p.z - z) < 0.05) add(x, z, y, 0);
      }
    }
    // and outward from it, a step at a time, over all the ground a man can walk about the hall
    for (let q = 0; q < queue.length; q++) {
      const n = queue[q];
      for (let a = 0; a < 8; a++) {
        const dx = Math.round(Math.cos((a * Math.PI) / 4));
        const dz = Math.round(Math.sin((a * Math.PI) / 4));
        const tx = n.x + dx * GRID;
        const tz = n.z + dz * GRID;
        if (tx < minX || tx > maxX || tz < minZ || tz > maxZ) continue;
        if (nodes.has(keyOf(tx, tz, n.y))) continue; // (found already, as near the room or nearer: it is a breadth-first walk)
        const r = walk(n, tx, tz);
        if (reached(r, tx, tz)) add(tx, tz, r.y, n.d + 1);
      }
    }
    return { nodes, byCell, bounds: { minX, maxX, minZ, maxZ } };
  }

  // the node he stands on: the nearest within a step, on his floor
  function nodeAt(map, pos) {
    const cx = cellOf(pos.x);
    const cz = cellOf(pos.z);
    let best = null;
    let bestD = Infinity;
    for (let i = cx - 1; i <= cx + 1; i++) {
      for (let k = cz - 1; k <= cz + 1; k++) {
        for (const n of map.byCell.get(`${i},${k}`) ?? []) {
          if (Math.abs(n.y - pos.y) > 0.6) continue;
          const d = Math.hypot(n.x - pos.x, n.z - pos.z);
          if (d >= GRID * 1.6) continue;
          // the nearest; of two as near, the one nearer the room
          if (d < bestD - 1e-6 || (Math.abs(d - bestD) <= 1e-6 && n.d < best.d)) {
            bestD = d;
            best = n;
          }
        }
      }
    }
    return best;
  }

  let map = null;
  for (const margin of MARGINS) {
    map = build(margin);
    if (!hallDoor) break;
    // (at the door's own height, or on the ground under it: a door's point can hang a little over a terrace's edge)
    const at = { x: hallDoor.x, z: hallDoor.z, y: hallDoor.y ?? 0 };
    if (nodeAt(map, at) || nodeAt(map, { ...at, y: ground(at.x, at.z, at.y + 0.4) })) break;
  }

  // the next node on the way in from n: the neighbour nearest the room
  function onward(n) {
    let best = null;
    let bestL = 0;
    for (let i = -1; i <= 1; i++) {
      for (let k = -1; k <= 1; k++) {
        if (!i && !k) continue;
        for (const m of map.byCell.get(`${cellOf(n.x) + i},${cellOf(n.z) + k}`) ?? []) {
          if (Math.abs(m.y - n.y) > DROP + 0.05 || m.d >= n.d) continue;
          const l = Math.abs(i) + Math.abs(k); // (straight on before a corner, when they tie)
          if (!best || m.d < best.d || (m.d === best.d && l < bestL)) [best, bestL] = [m, l];
        }
      }
    }
    return best;
  }

  const route = {
    nodes: map.nodes.size,
    bounds: map.bounds,
    // the mark: the furthest of the next few steps of the way that he can walk to straight from where he
    // stands (so it never hangs behind a stair's cheek or a corner he would walk into)
    from(pos) {
      const n0 = nodeAt(map, pos);
      if (!n0) return null;
      const chain = [n0];
      for (let i = 0; i < AHEAD && chain[chain.length - 1].d > 0; i++) {
        const m = onward(chain[chain.length - 1]);
        if (!m) break;
        chain.push(m);
      }
      let n = chain[Math.min(1, chain.length - 1)];
      for (let i = chain.length - 1; i >= 1; i--) {
        const c = chain[i];
        if (reached(walk(pos, c.x, c.z), c.x, c.z, c.y)) {
          n = c;
          break;
        }
      }
      return { at: { x: n.x, y: n.y, z: n.z }, paces: Math.max(1, Math.round(n0.d * GRID * 1.15)) };
    },
  };
  routes.set(room, route);
  return route;
}
