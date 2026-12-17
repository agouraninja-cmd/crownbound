// THE ROOM KIT'S PROOF — plain node, no browser: `node scripts/bench/rooms.node.mjs` → "all good".
// Owner: PEOPLE (rooms). It raises rooms with src/scene/martia/roomkit.js through a real city kit and makes the
// city's handle the way the city does (citykit.js makeHandle: AFTER the rooms are raised and furnished, BEFORE
// any finish()), then proves on that handle:
//   1  a man (circle r 0.35, bump.js solidAt — the player's own test — and the real player walking) gets in
//      through every doorway of rooms with a door on each side (n, s, e, w) in three sizes, a room of four
//      doors and the three showcase rooms (a dining room, a forge open to the street, a vault), reaches every
//      seat's stand point, cannot leave but by a door, and is stopped by every table and counter
//   2  finish() twice leaves the kit's stores exactly as they were, and builds furn once
//   3  a rider (three circles r 0.31 — and the horse's own 0.288/0.304 — a body 2.6 high) cannot get in by any
//      door. THE RULE: a collider with heights stops a body when feetY + body > y0 + 0.05 && feetY < y1 - 0.3.
//      The BASE's floors.js reaches(c, feetY) knows only a man's 1.45, so her circles are tested against the
//      colliders that rule keeps for 2.6, handed over WITHOUT their heights. (The integration must run this
//      again on CORE-body's reaches(c, feetY, body).)
//   4  roomAt answers the room inside, null outside and above its ceilY; a sight ray from inside is stopped
//      by a wall and passes a doorway
//   5  every stand point is clear of every collider by ≥ 0.4; every seat's top is SEAT_H over the floor (a ray
//      down onto the built furn), every table's top TABLE_H, the floor he sees 0.05
//   6  near(): a closed room's furn hidden at 20 from its rect, shown at 10 and inside; an open-sided room's
//      hidden at 50, shown at 35; nothing before finish()
//   7  setGlow(1) before finish() is on the material after it; a vault's glow does not move with k
//   8  the budgets (shell ≤ 1,200 triangles in one mesh; furn ≤ 4,000 for the dining room of ten tables, ≤ 2
//      objects; ≤ 40 colliders a room) and every room's own audit(); two builds of the same rooms identical
import './ascent-dom.mjs';

const t0 = performance.now();
const THREE = await import('three');
const { makeRoots, createKit, makeHandle } = await import('../../src/scene/martia/citykit.js');
const { PLAN } = await import('../../src/scene/martia/plan.js');
const { toWorld } = await import('../../src/scene/realm.js');
const { solidAt, pushOut } = await import('../../src/combat/bump.js');
const { reaches } = await import('../../src/scene/floors.js');
const { HORSE } = await import('../../src/scene/horse.js');
const PROPS = await import('../../src/scene/peaks/props.js');
const RK = await import('../../src/scene/martia/roomkit.js');
const { raiseRoom, SEAT_H, TABLE_H, BUDGET, GLOW, VAULT_GLOW } = RK;

let faults = 0;
const fault = (msg) => {
  faults++;
  console.log('  FAULT:', msg);
};
const check = (ok, msg) => {
  if (!ok) fault(msg);
  return ok;
};
const MAN_R = 0.35;
const BODY_MAN = 1.45;
const BODY_RIDER = 2.6;
// THE RULE (R10, CORE-body's): a collider with heights stops a body when its feet and its top span it
const stops = (c, feetY, body) => c.y0 === undefined || (feetY + body > c.y0 + 0.05 && feetY < c.y1 - 0.3);
const flat = (c) => {
  const { y0: _a, y1: _b, ...rest } = c;
  return rest;
};

// ----------------------------------------------------------------------------------------------------
// THE SET: built twice (to prove it is the same both times); the handle is made before any finish()
// ----------------------------------------------------------------------------------------------------
const SIZES = [
  ['small', 6, 5],
  ['mid', 12, 9],
  ['big', 20, 13],
];
function furnishGrid(room, mixed, out = { tables: [], counters: [] }) {
  // tables on a grid inside the walls, 3.0 apart, kept 1.6 from them (a small room: one table, away from the
  // door). A site sets its solid things (counter, hearth, casks, racks) down BEFORE its tables, so that each
  // seat's stand point is chosen clear of them; room.audit() says if one is not.
  const { x0, x1, z0, z1 } = room.inner;
  const nx = Math.max(1, Math.floor((x1 - x0 - 1.4) / 3.0));
  const nz = Math.max(1, Math.floor((z1 - z0 - 1.4) / 3.0));
  let k = 0;
  for (let i = 0; i < nx; i++) {
    for (let j = 0; j < nz; j++) {
      const mx = x0 + ((x1 - x0) * (i + 0.5)) / nx;
      const mz = z0 + ((z1 - z0) * (j + 0.5)) / nz;
      if (room.tooNear?.(mx, mz)) continue;
      const kind = mixed ? k % 3 : 0;
      const t = kind === 1 ? room.table({ mx, mz, seats: 3, round: true, facingMap: 0.4 }) : kind === 2 && nx > 2 ? room.table({ mx, mz, seats: 2, facingMap: Math.PI / 2 }) : room.table({ mx, mz, seats: 4, facingMap: 0 });
      out.tables.push({ mx, mz, ...t });
      k++;
    }
  }
  if (!out.tables.length) {
    const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
    const tries = [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]].map(([a, b]) => [cx + a * Math.max(0, (x1 - x0) / 2 - 1.3), cz + b * Math.max(0, (z1 - z0) / 2 - 1.3)]);
    const [mx, mz] = tries.sort((p, q) => (room.tooNear?.(q[0], q[1]) ? -1 : 0) - (room.tooNear?.(p[0], p[1]) ? -1 : 0) || Math.hypot(q[0] - room.doors[0].inside.mx, q[1] - room.doors[0].inside.mz) - Math.hypot(p[0] - room.doors[0].inside.mx, p[1] - room.doors[0].inside.mz))[0];
    out.tables.push({ mx, mz, ...room.table({ mx, mz, seats: 2, facingMap: Math.PI / 2 }) });
  }
  return out;
}

function buildSet() {
  const scene = new THREE.Scene();
  const { root, live } = makeRoots(scene);
  const kit = createKit({ root, live, siteId: 'rooms' });
  const rooms = [];
  const add = (room, extra = {}) => {
    rooms.push({ room, tables: [], counters: [], ...extra });
    return rooms[rooms.length - 1];
  };
  // a door on each side, three sizes
  let col = 0;
  for (const side of ['n', 's', 'e', 'w']) {
    for (const [name, w, d] of SIZES) {
      const x0 = col * 40;
      const z0 = 400;
      col++;
      const room = raiseRoom(kit, { id: `${side}-${name}`, x0, x1: x0 + w, z0, z1: z0 + d, doors: [{ side }], windows: side === 'n' ? [] : [{ side: 'n', at: x0 + w / 2 }], storeysAbove: name === 'big' ? 2 : 1 });
      const doorIn = room.doors[0].inside;
      room.tooNear = (mx, mz) => Math.hypot(mx - doorIn.mx, mz - doorIn.mz) < 2.0;
      const e = add(room);
      if (name !== 'small') {
        // the counter first, against a wall square to the door's
        const cside = side === 'n' || side === 's' ? 'w' : 'n';
        const span = cside === 'w' ? [room.inner.z0, room.inner.z1] : [room.inner.x0, room.inner.x1];
        e.counters.push(room.counter({ side: cside, at: (span[0] + span[1]) / 2, len: 1.6, depth: 0.5 }));
      }
      furnishGrid(room, name !== 'small', e);
    }
  }
  // a room of four doors
  {
    const room = raiseRoom(kit, { id: 'four', x0: 0, x1: 14, z0: 460, z1: 470, doors: [{ side: 'n' }, { side: 's' }, { side: 'e' }, { side: 'w' }] });
    room.tooNear = (mx, mz) => room.doors.some((d) => Math.hypot(mx - d.inside.mx, mz - d.inside.mz) < 2.2);
    add(room, furnishGrid(room, true));
  }
  // the dining room: ten tables, a counter, a hearth, a hatch, lanterns, a sign
  let dining;
  {
    const room = raiseRoom(kit, { id: 'dining', x0: 60, x1: 78, z0: 460, z1: 472, style: 'dining', doors: [{ side: 's', at: 69 }], windows: [{ side: 's', at: 64 }, { side: 's', at: 74 }, { side: 'n', at: 65 }, { side: 'n', at: 73 }] });
    const e = add(room);
    e.counters.push(room.counter({ side: 'e', at: 465.5, len: 2.6 }));
    e.hearth = room.hearth({ side: 'w', at: 466 });
    for (let i = 0; i < 5; i++) {
      for (let j = 0; j < 2; j++) {
        const mx = 62.8 + i * 2.85;
        const mz = 463.6 + j * 3.4;
        if (i === 2 && j === 1) continue;
        e.tables.push({ mx, mz, ...room.table({ mx, mz, seats: 4, cloth: true }) });
      }
    }
    e.tables.push({ mx: 68.5, mz: 469.6, ...room.table({ mx: 68.5, mz: 469.6, seats: 2, facingMap: Math.PI / 2, round: true }) });
    room.hatch({ side: 'n', at: 69 });
    for (const [mx, mz] of [[64, 465.3], [70, 465.3], [75, 465.3]]) room.lantern({ mx, mz });
    room.sign({ side: 's', at: 66.5, pictogram: 'plate' });
    dining = e;
  }
  // the forge, open to the street on its west, with an anvil, a quench trough and racks
  let forge;
  {
    const room = raiseRoom(kit, { id: 'forge', x0: 100, x1: 112, z0: 460, z1: 470, open: 'w', storeysAbove: 1 });
    const e = add(room);
    e.hearth = room.hearth({ side: 'e', at: 465, kind: 'forge' });
    e.solids = [room.put(PROPS.anvil({ seed: 7 }), { mx: 106.6, mz: 465, facingMap: Math.PI / 2, solid: true }), room.put(PROPS.trough({ seed: 3 }), { mx: 108.4, mz: 462.2, solid: true })];
    room.rack({ side: 'n', at: 104, with: 'blades', w: 1.6 });
    room.rack({ side: 's', at: 104.5, with: 'plate', w: 1.4 });
    room.rack({ side: 's', at: 108.5, with: 'tools', w: 1.4 });
    e.benches = [room.bench({ mx: 103.2, mz: 467.5, len: 1.6, facingMap: Math.PI / 2 })];
    room.lantern({ side: 'n', at: 107 });
    room.sign({ side: 'n', at: 101.5, pictogram: 'anvil' });
    forge = e;
  }
  // the vault: windowless, a barrel; casks lying in tiers, wine racks, lanterns, three tables with benches, a
  // stair up to a shut door; one door here (the bench walks in by it; the club's has none)
  let vault;
  {
    const room = raiseRoom(kit, { id: 'vault', x0: 140, x1: 162, z0: 458, z1: 470, vault: true, doors: [{ side: 'w', width: 1.4 }], storeysAbove: 0, roof: 'flat' });
    const e = add(room);
    room.cask({ side: 'n', at: 148, n: 5, lying: true, tiers: 2 });
    room.cask({ side: 'n', at: 155, n: 4, lying: true });
    room.cask({ mx: 158.6, mz: 467.4, n: 2 });
    room.rack({ side: 's', at: 146, with: 'wine', w: 1.8 });
    room.rack({ side: 's', at: 150, with: 'wine', w: 1.8 });
    e.stair = room.stair({ side: 'e', at: 461.2, width: 1.1 });
    for (const mx of [145.5, 151, 156.5]) e.tables.push({ mx, mz: 464.1, ...room.table({ mx, mz: 464.1, seats: 6, benches: true }) });
    for (const mx of [146, 151, 156]) room.lantern({ mx, mz: 464 });
    vault = e;
  }
  // R19: what a room wrote is in the kit's stores now, before the handle and before any finish()
  const handle = makeHandle({ root, live, plan: PLAN, kits: [kit], sites: [{ id: 'rooms', kit, rects: rooms.map((r) => r.room.rect), built: { furnish: () => rooms.forEach((r) => r.room.finish()) } }] });
  return { scene, root, kit, handle, rooms, dining, forge, vault };
}

const A = buildSet();
const { kit, handle, rooms } = A;
const W = (p) => toWorld(p.mx, p.mz);
console.log(`rooms: ${rooms.length} raised, ${handle.colliders.length} colliders, ${handle.rooms.length} camera rooms, ${handle.doorways.length} doorways`);

// near() and the stores BEFORE finish
// (the group is left out before JSON sees it: its toJSON would run first and walk the whole scene)
const storeText = (k) => {
  const { group: _g, ...rest } = k.store;
  return JSON.stringify(rest, (_key, v) => (v === Infinity ? 'inf' : v));
};
const storeJSON = () => storeText(kit);
const before = storeJSON();
for (const { room } of rooms) {
  const c = room.record;
  check(room.near({ x: c.x, z: c.z }) === false && room.furn.visible === false && room.furn.children.length === 0, `${room.id}: shows its furn before finish()`);
}
A.dining.room.setGlow(1);
A.vault.room.setGlow(0);

// ----------------------------------------------------------------------------------------------------
// 1 · THE MAN: in by every door, to every stand point, out only by a door, stopped by tables and counters
// ----------------------------------------------------------------------------------------------------
const CELL = 0.1;
function gridFor(room, colliders, r, margin = 3) {
  const { x0, x1, z0, z1 } = room.rect;
  const gx0 = x0 - margin, gz0 = z0 - margin;
  const nx = Math.ceil((x1 - x0 + 2 * margin) / CELL);
  const nz = Math.ceil((z1 - z0 + 2 * margin) / CELL);
  // only the colliders near this room (the rest of the set is far away)
  const near = colliders.filter((c) => {
    const p = toWorld((x0 + x1) / 2, (z0 + z1) / 2);
    return Math.hypot(c.x - p.x, c.z - p.z) < Math.hypot(x1 - x0, z1 - z0) / 2 + margin + 6;
  });
  const free = new Uint8Array(nx * nz);
  for (let i = 0; i < nx; i++) {
    for (let j = 0; j < nz; j++) {
      const w = toWorld(gx0 + (i + 0.5) * CELL, gz0 + (j + 0.5) * CELL);
      free[i * nz + j] = solidAt(near, w.x, w.z, r) ? 0 : 1;
    }
  }
  const cellOf = (mx, mz) => [Math.floor((mx - gx0) / CELL), Math.floor((mz - gz0) / CELL)];
  const at = (i, j) => [gx0 + (i + 0.5) * CELL, gz0 + (j + 0.5) * CELL];
  const flood = (mx, mz) => {
    const [si, sj] = cellOf(mx, mz);
    const seen = new Int32Array(nx * nz).fill(-1);
    if (!free[si * nz + sj]) return { seen, ok: false };
    const q = [si * nz + sj];
    seen[si * nz + sj] = si * nz + sj;
    for (let h = 0; h < q.length; h++) {
      const c = q[h];
      const i = Math.floor(c / nz);
      const j = c % nz;
      for (let di = -1; di <= 1; di++) {
        for (let dj = -1; dj <= 1; dj++) {
          const a = i + di, b = j + dj;
          if (a < 0 || b < 0 || a >= nx || b >= nz) continue;
          const n = a * nz + b;
          if (seen[n] >= 0 || !free[n]) continue;
          seen[n] = c;
          q.push(n);
        }
      }
    }
    return { seen, ok: true };
  };
  const reached = (fl, mx, mz) => {
    const [i, j] = cellOf(mx, mz);
    return i >= 0 && j >= 0 && i < nx && j < nz && fl.seen[i * nz + j] >= 0;
  };
  const pathTo = (fl, mx, mz) => {
    const [i, j] = cellOf(mx, mz);
    let c = i * nz + j;
    const out = [];
    while (fl.seen[c] !== c) {
      out.push(at(Math.floor(c / nz), c % nz));
      c = fl.seen[c];
    }
    out.push(at(Math.floor(c / nz), c % nz));
    return out.reverse();
  };
  const cells = function* (fl) {
    for (let c = 0; c < fl.seen.length; c++) if (fl.seen[c] >= 0) yield at(Math.floor(c / nz), c % nz);
  };
  return { near, flood, reached, pathTo, cells, free };
}
const plugOf = (d) => flat(d.doorway.lintel); // a doorway's gap, stopped for good
const inRect = (r, mx, mz, pad = 0) => mx > r.x0 + pad && mx < r.x1 - pad && mz > r.z0 + pad && mz < r.z1 - pad;
const allSeats = (e) => e.room.seats;

// the real player, walking string-pulled paths
const scene = new THREE.Scene();
const { createPlayer } = await import('../../src/player/player.js');
const man = createPlayer(scene, { x: 0, z: 0 });
man.groundAt = () => 0;
man.trySpend = () => true;
man.tire = () => {};
man.setEnabled(true);
function walk(colliders, near, path, toMx, toMz) {
  // keep the farthest corner of the path he can walk straight to, then on from there
  const clear = (a, b) => {
    const n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.05);
    for (let k = 0; k <= n; k++) {
      const w = toWorld(a[0] + ((b[0] - a[0]) * k) / n, a[1] + ((b[1] - a[1]) * k) / n);
      if (solidAt(near, w.x, w.z, MAN_R + 0.06)) return false;
    }
    return true;
  };
  const pts = [path[0]];
  let i = 0;
  while (i < path.length - 1) {
    let j = path.length - 1;
    while (j > i + 1 && !clear(path[i], path[j])) j--;
    pts.push(path[j]);
    i = j;
  }
  pts.push([toMx, toMz]);
  const start = toWorld(pts[0][0], pts[0][1]);
  man.bound = { x: start.x, z: start.z, r: 1e4 };
  man.respawn(start.x, start.z);
  let arrived = false;
  man.walkRoute(pts.slice(1).map(([a, b]) => toWorld(a, b)), () => (arrived = true));
  let k = 0;
  for (; k < 2400 && !arrived; k++) man.update(1 / 60, 0, colliders);
  man.route = null;
  frames += k;
  walked += Math.hypot(man.pos.x - start.x, man.pos.z - start.z);
  const end = toWorld(toMx, toMz);
  return { arrived, off: Math.hypot(man.pos.x - end.x, man.pos.z - end.z) };
}

// what stops a man at the ground: the player's own rule (player.js resolveCollisions skips what floors.js
// reaches() says is over his head); the BASE's solidAt does not ask, so it is handed only these
const MAN = handle.colliders.filter((c) => reaches(c, 0));
let walks = 0;
let floods = 0;
let frames = 0;
let walked = 0;
for (const e of rooms) {
  const { room } = e;
  const allPlugs = room.doors.map(plugOf);
  // out only by a door: every doorway plugged, the flood from inside never leaves the rect
  {
    const g = gridFor(room, [...MAN, ...allPlugs], MAN_R);
    const fl = g.flood(room.doors[0].inside.mx, room.doors[0].inside.mz);
    floods++;
    check(fl.ok, `${room.id}: the point inside its door is not free`);
    let leaked = 0;
    for (const [mx, mz] of g.cells(fl)) if (!inRect(room.rect, mx, mz)) leaked++;
    check(leaked === 0, `${room.id}: with its doors shut he gets out (${leaked} cells)`);
  }
  // in by each door, the others plugged: inside, and to every stand point
  for (const [n, d] of room.doors.entries()) {
    const plugs = allPlugs.filter((_, k) => k !== n);
    const cols = [...MAN, ...plugs];
    const g = gridFor(room, cols, MAN_R);
    const fl = g.flood(d.outside.mx, d.outside.mz);
    floods++;
    check(fl.ok && g.reached(fl, d.inside.mx, d.inside.mz), `${room.id}: no way in by its ${d.side} door`);
    for (const [k, s] of allSeats(e).entries()) {
      if (!check(g.reached(fl, s.stand.mx, s.stand.mz), `${room.id}: seat ${k}'s stand not reached by the ${d.side} door`)) continue;
      // the real player walks it (by every door of the four-door room, by the first door elsewhere)
      if (n === 0 || room.id === 'four') {
        const w = walk(cols, g.near, g.pathTo(fl, s.stand.mx, s.stand.mz), s.stand.mx, s.stand.mz);
        walks++;
        check(w.arrived && w.off < 0.3, `${room.id}: the player walking in by the ${d.side} door did not reach seat ${k}'s stand (off ${w.off.toFixed(2)})`);
      }
    }
  }
  // every table and counter stops him: the handle holds its collider, and he walks at its middle in vain
  const things = [...e.tables.map((t) => ({ c: t.collider, mid: { mx: t.mx, mz: t.mz }, from: t.seats[0]?.stand, what: 'table' })), ...e.counters.map((c) => ({ c: c.collider, mid: null, from: c.front, what: 'counter' }))];
  for (const t of things) {
    if (!check(handle.colliders.includes(t.c), `${room.id}: a ${t.what}'s collider is not in the handle`)) continue;
    if (!t.from) continue;
    const start = W(t.from);
    man.bound = { x: start.x, z: start.z, r: 1e4 };
    man.respawn(start.x, start.z);
    man.walkRoute([{ x: t.c.x, z: t.c.z }], () => {});
    for (let k = 0; k < 240; k++) man.update(1 / 60, 0, MAN);
    man.route = null;
    check(!solidAt([t.c], man.pos.x, man.pos.z, MAN_R - 0.02), `${room.id}: he walked into a ${t.what}`);
  }
}
console.log(`1 man: ${floods} floods, ${walks} walks by the real player (${frames} steps of 1/60 s, ${walked.toFixed(0)} m as the crow flies) — ${((performance.now() - t0) / 1000).toFixed(1)} s`);

// …and the proof has teeth: a table written AFTER the handle is made is not in it, and he walks into it
{
  const sc = new THREE.Scene();
  const R2 = makeRoots(sc);
  const k2 = createKit({ ...R2, siteId: 'late' });
  const late = raiseRoom(k2, { id: 'late', x0: 0, x1: 8, z0: 600, z1: 606, doors: [{ side: 's' }] });
  const h2 = makeHandle({ root: R2.root, live: R2.live, plan: PLAN, kits: [k2], sites: [] });
  const t = late.table({ mx: 4, mz: 602.6, seats: 1 });
  check(!h2.colliders.includes(t.collider), 'a collider written after the handle is in it (the test below would prove nothing)');
  const start = W(t.seats[0].stand);
  man.bound = { x: start.x, z: start.z, r: 1e4 };
  man.respawn(start.x, start.z);
  man.walkRoute([{ x: t.collider.x, z: t.collider.z }], () => {});
  for (let i = 0; i < 240; i++) man.update(1 / 60, 0, h2.colliders.filter((c) => reaches(c, 0)));
  man.route = null;
  check(solidAt([t.collider], man.pos.x, man.pos.z, MAN_R - 0.02), 'he did not walk into a table written too late (the stop test has no teeth)');
}

// ----------------------------------------------------------------------------------------------------
// 3 · THE RIDER: kept colliders, heights stripped; no door lets her in
// ----------------------------------------------------------------------------------------------------
{
  // what a rider meets: CORE-body's reaches(c, 0, 2.6) itself (the integration put it in place of the bench's own rule,
  // RULINGS R10), handed WITHOUT heights: bump.js's pushOut reads heights for a body on the ground
  const kept = handle.colliders.filter((c) => reaches(c, 0, BODY_RIDER)).map(flat);
  const manKeeps = handle.colliders.filter((c) => reaches(c, 0)).length;
  check(kept.length > manKeeps, 'the rule keeps no more for a rider than for a man (the lintels)');
  // teeth: under a man's rule (floors.js reaches, 1.45) her circle WOULD get in by the first door
  {
    const e = rooms[0];
    const g = gridFor(e.room, handle.colliders.filter((c) => reaches(c, 0)), 0.31);
    const d = e.room.doors[0];
    check(g.reached(g.flood(d.outside.mx, d.outside.mz), d.inside.mx, d.inside.mz), "under a man's 1.45 her circle does not get in either (the rider test has no teeth)");
  }
  for (const l of handle.doorways.map((d) => d.lintel)) {
    check(l.y0 === 2.2 && l.y1 === 6, 'a doorway lintel is not { y0: 2.2, y1: 6 }');
    check(!reaches(l, 0) && !stops(l, 0, BODY_MAN), "a lintel reaches a man's 1.45");
    check(stops(l, 0, BODY_RIDER), "a lintel does not reach a rider's 2.6");
  }
  const radii = [...new Set([0.31, ...HORSE.collide.map((c) => c.r)])];
  for (const e of rooms) {
    const { room } = e;
    for (const r of radii) {
      const g = gridFor(room, kept, r);
      for (const d of room.doors) {
        const fl = g.flood(d.outside.mx, d.outside.mz);
        let inside = 0;
        for (const [mx, mz] of g.cells(fl)) if (inRect(room.inner, mx, mz)) inside++;
        check(fl.ok && inside === 0, `${room.id}: a circle r ${r} gets in by the ${d.side} door (${inside} cells)`);
      }
    }
    // her three circles, driven at each door's middle from outside: she is pushed back out
    for (const d of room.doors) {
      const head = d.outside.facingMap;
      const sx = Math.sin(head), sz = Math.cos(head);
      let mx = d.outside.mx - sx * 1.0, mz = d.outside.mz - sz * 1.0;
      let deepest = -Infinity;
      for (let k = 0; k < 200; k++) {
        mx += sx * 0.05;
        mz += sz * 0.05;
        for (const off of [-0.493, 0, 0.493]) {
          const cm = { mx: mx + sx * off, mz: mz + sz * off };
          const w = toWorld(cm.mx, cm.mz);
          const p = { x: w.x, z: w.z };
          pushOut(kept, p, 0.31);
          // carry the push back to the body (in MAP numbers, through the inverse turn)
          const back = toWorld(cm.mx, cm.mz);
          const dxw = p.x - back.x, dzw = p.z - back.z;
          const e1 = toWorld(cm.mx + 1, cm.mz);
          const e2 = toWorld(cm.mx, cm.mz + 1);
          const ax = e1.x - back.x, az = e1.z - back.z, bx = e2.x - back.x, bz = e2.z - back.z;
          mx += dxw * ax + dzw * az;
          mz += dxw * bx + dzw * bz;
        }
        const nose = { mx: mx + sx * 0.493, mz: mz + sz * 0.493 };
        if (inRect(room.inner, nose.mx, nose.mz, -0.0)) deepest = Math.max(deepest, 1);
      }
      check(deepest < 0, `${room.id}: the rider, driven at the ${d.side} door, got in`);
    }
  }
  // once CORE-body's reaches(c, feetY, body) is in (R10), it must say what the rule above says, collider by collider
  const bodyAware = reaches({ y0: 2.2, y1: 6 }, 0, BODY_RIDER) === true;
  if (bodyAware) {
    for (const c of handle.colliders) {
      check(reaches(c, 0, BODY_RIDER) === stops(c, 0, BODY_RIDER) && reaches(c, 0) === stops(c, 0, BODY_MAN), "floors.js reaches(c, feetY, body) does not agree with the rule this bench states");
    }
  }
  console.log(`3 rider: ${kept.length} colliders kept for a body of ${BODY_RIDER} (a man's ${manKeeps}); radii ${radii.join(', ')}; ${bodyAware ? "floors.js reaches(c, feetY, body) agrees with the rule" : "floors.js reaches knows only a man's 1.45 here: the rule is this bench's own (rerun once CORE-body's is in)"}`);
}

// ----------------------------------------------------------------------------------------------------
// 4 · roomAt and sight
// ----------------------------------------------------------------------------------------------------
for (const { room } of rooms) {
  const r = room.rect;
  const mid = toWorld((r.x0 + r.x1) / 2, (r.z0 + r.z1) / 2);
  const ceil = room.record.ceilY;
  check(handle.roomAt(mid.x, 0, mid.z)?.id === room.id, `${room.id}: roomAt inside is not the room`);
  check(handle.roomAt(mid.x, ceil - 0.1, mid.z)?.id === room.id, `${room.id}: roomAt under its ceiling is not the room`);
  check(handle.roomAt(mid.x, ceil + 0.05, mid.z) === null, `${room.id}: roomAt above its ceilY is not null`);
  const out = toWorld(r.x1 + 1.5, (r.z0 + r.z1) / 2);
  check(handle.roomAt(out.x, 0, out.z) === null, `${room.id}: roomAt outside is not null`);
  // a sight ray from the middle: through each door (passes), and at a wall where no opening is (stopped)
  for (const d of room.doors) {
    const from = toWorld((room.inner.x0 + room.inner.x1) / 2, (room.inner.z0 + room.inner.z1) / 2);
    const to = W(d.outside);
    const len = Math.hypot(to.x - from.x, to.z - from.z);
    const clear = handle.sight(from.x, 1.5, from.z, (to.x - from.x) / len, 0, (to.z - from.z) / len, len);
    check(Math.abs(clear - len) < 1e-6, `${room.id}: a sight line out by the ${d.side} door is stopped at ${clear.toFixed(2)} of ${len.toFixed(2)}`);
  }
  const walled = ['n', 's', 'e', 'w'].find((s) => !room.doors.some((d) => d.side === s) && room.open !== s);
  if (walled) {
    const inner = room.inner;
    const mx = (inner.x0 + inner.x1) / 2 + 0.37, mz = (inner.z0 + inner.z1) / 2 + 0.23;
    const tgt = { n: [mx, r.z0 - 2], s: [mx, r.z1 + 2], e: [r.x1 + 2, mz], w: [r.x0 - 2, mz] }[walled];
    const from = toWorld(mx, mz);
    const to = toWorld(tgt[0], tgt[1]);
    const len = Math.hypot(to.x - from.x, to.z - from.z);
    const clear = handle.sight(from.x, 1.5, from.z, (to.x - from.x) / len, 0, (to.z - from.z) / len, len);
    // (a window does not see through: its wall's sight box is whole)
    check(clear < len - 1.5, `${room.id}: a sight line at its ${walled} wall is not stopped (${clear.toFixed(2)} of ${len.toFixed(2)})`);
  }
}

// ----------------------------------------------------------------------------------------------------
// 2 · finish() twice: the stores as they were, furn built once
// ----------------------------------------------------------------------------------------------------
const furnBefore = new Map();
for (const { room } of rooms) {
  room.finish();
  furnBefore.set(room.id, [...room.furn.children]);
  room.finish();
}
check(storeJSON() === before, 'finish() changed the kit stores');
for (const { room } of rooms) {
  const was = furnBefore.get(room.id);
  check(was.length >= 1 && was.length <= 2 && room.furn.children.length === was.length && was.every((c, i) => room.furn.children[i] === c), `${room.id}: furn was built more than once (or is not 1-2 objects)`);
}
console.log(`2 finish: the stores unchanged after two finish() on ${rooms.length} rooms`);

// ----------------------------------------------------------------------------------------------------
// 5 · stands clear, seats at SEAT_H, tables at TABLE_H, the floor at 0.05
// ----------------------------------------------------------------------------------------------------
A.root.updateMatrixWorld(true);
const ray = new THREE.Raycaster();
const down = new THREE.Vector3(0, -1, 0);
const topAt = (room, mx, mz, from) => {
  const w = toWorld(mx, mz);
  ray.set(new THREE.Vector3(w.x, from, w.z), down);
  ray.far = from + 1;
  const hit = ray.intersectObject(room.furn, true).find((h) => h.object.isMesh);
  return hit ? from - hit.distance : null;
};
let seatsSeen = 0;
for (const e of rooms) {
  const { room } = e;
  check(room.floorY === 0, `${room.id}: floorY is not 0`);
  for (const [k, s] of room.seats.entries()) {
    const st = W(s.stand);
    check(!solidAt(handle.colliders, st.x, st.z, 0.4), `${room.id}: seat ${k}'s stand is not clear of a collider by 0.4`);
    check(!('y' in s) && !('h' in s) && !('height' in s), `${room.id}: a seat carries a height`);
    const y = topAt(room, s.mx, s.mz, 0.7);
    check(y !== null && Math.abs(y - SEAT_H) < 0.002, `${room.id}: seat ${k}'s top is at ${y?.toFixed(3)}, not SEAT_H ${SEAT_H}`);
    seatsSeen++;
  }
  for (const t of e.tables) {
    const y = topAt(room, t.mx + 0.2, t.mz - 0.13, 1.2);
    check(y !== null && Math.abs(y - TABLE_H) < 0.015, `${room.id}: a table's top is at ${y?.toFixed(3)}, not TABLE_H ${TABLE_H}`);
  }
  const fy = topAt(room, room.doors[0].inside.mx, room.doors[0].inside.mz, 0.7);
  check(fy !== null && Math.abs(fy - 0.05) < 0.002, `${room.id}: the floor he sees is at ${fy?.toFixed(3)}, not 0.05`);
  const m = room.furn.children[0].material;
  check(m.polygonOffset && m.polygonOffsetFactor === 0 && m.polygonOffsetUnits === -2, `${room.id}: the room material has no polygonOffset(0, -2) (units only, no factor: review finding 5-8)`);
  // nothing the room wrote stands off the ground but a lintel
  for (const c of kit.store.colliders) check(c.y0 === undefined || (c.y0 === 2.2 && c.y1 === 6), 'a collider stands off the ground and is not a lintel');
}
console.log(`5 seats: ${seatsSeen} seats at SEAT_H, their stands clear by 0.4`);

// ----------------------------------------------------------------------------------------------------
// 6 · near()
// ----------------------------------------------------------------------------------------------------
const gapPoint = (r, g) => {
  // a WORLD point g out from the record's rect, along its own +x
  const u = r.halfX + g;
  return { x: r.x + u * r.cos, z: r.z - u * r.sin };
};
for (const { room } of rooms) {
  const r = room.record;
  if (room.open) {
    check(room.near(gapPoint(r, 50)) === false && !room.furn.visible, `${room.id}: shown at 50`);
    check(room.near(gapPoint(r, 35)) === true && room.furn.visible, `${room.id}: hidden at 35`);
    check(room.near(gapPoint(r, 44)) === true, `${room.id}: hidden at 44 (between, it holds)`);
    check(room.near(gapPoint(r, 50)) === false, `${room.id}: shown at 50 again`);
  } else {
    check(room.near(gapPoint(r, 20)) === false && !room.furn.visible, `${room.id}: shown at 20`);
    check(room.near(gapPoint(r, 10)) === true && room.furn.visible, `${room.id}: hidden at 10`);
    check(room.near(gapPoint(r, 14)) === true, `${room.id}: hidden at 14 (between, it holds)`);
    check(room.near(gapPoint(r, 20)) === false, `${room.id}: shown at 20 again`);
    check(room.near({ x: r.x, z: r.z }) === true, `${room.id}: hidden inside`);
  }
}

// ----------------------------------------------------------------------------------------------------
// 7 · glow
// ----------------------------------------------------------------------------------------------------
{
  const near3 = (c, v) => Math.abs(c.r - v[0]) < 1e-6 && Math.abs(c.g - v[1]) < 1e-6 && Math.abs(c.b - v[2]) < 1e-6;
  const d = A.dining.room;
  check(d.furn.children[0].material === d.material && near3(d.material.emissive, GLOW), 'setGlow(1) before finish() is not on the material after it');
  d.setGlow(0.5);
  check(near3(d.material.emissive, GLOW.map((v) => v * 0.5)), 'setGlow(0.5) is not half the glow');
  d.setGlow(0);
  check(near3(d.material.emissive, [0, 0, 0]), 'setGlow(0) is not dark');
  const v = A.vault.room;
  check(near3(v.material.emissive, VAULT_GLOW), "a vault's glow moved with k = 0");
  v.setGlow(1);
  check(near3(v.material.emissive, VAULT_GLOW), "a vault's glow moved with k = 1");
}

// ----------------------------------------------------------------------------------------------------
// 8 · budgets, audits, and a second build the same
// ----------------------------------------------------------------------------------------------------
const lines = [];
for (const { room } of rooms) {
  const st = room.stats();
  check(room.shell.isMesh && room.shell.castShadow && st.shellTris <= BUDGET.shellTris, `${room.id}: shell ${st.shellTris} triangles or not one shadow-casting mesh`);
  check(st.furnObjects <= 2 && !room.furn.children.some((c) => c.castShadow), `${room.id}: furn is ${st.furnObjects} objects or casts`);
  check(st.colliders <= BUDGET.colliders, `${room.id}: ${st.colliders} colliders`);
  for (const f of room.audit()) fault(`${room.id} audit: ${f}`);
  lines.push(`${room.id} ${st.shellTris}/${st.furnTris} tris, ${st.colliders} colliders, ${st.seats} seats, ${st.halos} halos`);
}
check(A.dining.room.stats().furnTris <= BUDGET.furnTris && A.dining.tables.length === 10, `the dining room of ten tables: ${A.dining.room.stats().furnTris} triangles`);
console.log('8 budgets:\n   ' + lines.join('\n   '));

{
  const B = buildSet();
  for (const { room } of B.rooms) room.finish();
  const fnv = (arr) => {
    let h = 0x811c9dc5;
    const u = new Uint32Array(arr.buffer, arr.byteOffset, arr.byteLength >> 2);
    for (let i = 0; i < u.length; i++) h = Math.imul(h ^ u[i], 0x01000193);
    return h >>> 0;
  };
  const sign = (set) =>
    set.rooms.map(({ room }) => [room.shell, room.shellInside, ...room.furn.children].map((m) => Object.values(m.geometry.attributes).map((a) => fnv(a.array)).join('.')).join('|')).join('/');
  check(sign(A) === sign(B), 'two builds of the same rooms differ in their geometry');
  check(storeText(A.kit) === storeText(B.kit), 'two builds of the same rooms differ in what they wrote');
}

// ----------------------------------------------------------------------------------------------------
// 9 · added by the independent check: what the set above does not reach
// ----------------------------------------------------------------------------------------------------
{
  const freshKit = (siteId = 'chk') => createKit({ ...makeRoots(new THREE.Scene()), siteId });
  const counts = (k) => JSON.stringify([k.store.colliders.length, k.store.rooms.length, k.store.sightBoxes.length, k.store.doorways.length]);
  // bad input throws, and BEFORE the first write: the kit's stores stay as they were
  const spec = { id: 'bad', x0: 0, x1: 10, z0: 0, z1: 8, doors: [{ side: 's' }] };
  const bad = [
    ['an emissive that is no color', { emissive: 'red' }],
    ['a chimney with no number', { chimneys: [{ mx: 'a', mz: 1 }] }],
    ['a door at the corner', { doors: [{ side: 's', at: 0.4 }] }],
    ['a door 0.8 wide', { doors: [{ side: 's', width: 0.8 }] }],
    ['two doors that meet', { doors: [{ side: 's', at: 5 }, { side: 's', at: 6 }] }],
    ['a window over the door', { windows: [{ side: 's', at: 5 }] }],
    ['a vault with a window', { vault: true, windows: [{ side: 'n' }] }],
    ['an unknown side', { doors: [{ side: 'q' }] }],
    ['a vault too low for its door', { vault: true, height: 3.0 }],
  ];
  for (const [what, extra] of bad) {
    const k = freshKit();
    const was = counts(k);
    let threw = false;
    try {
      raiseRoom(k, { ...spec, ...extra });
    } catch {
      threw = true;
    }
    check(threw && counts(k) === was, `${what}: ${threw ? 'wrote into the kit before it threw' : 'did not throw'}`);
  }
  {
    const k = freshKit();
    const room = raiseRoom(k, spec);
    const shop = raiseRoom(k, { id: 'shop', x0: 20, x1: 30, z0: 0, z1: 8, open: 'w' }); // (a hearth or stair against its open side)
    const was = counts(k);
    for (const f of [() => room.table({ mx: 5, mz: 4, seats: 13 }), () => room.put(new THREE.Group(), { mx: 2, mz: 2, solid: true }), () => room.cask({ mx: 2, mz: 2, n: 9 }), () => room.stair({ side: 'n', width: 20 }), () => shop.hearth({ side: 'w' }), () => shop.stair({ side: 'w' })]) {
      let threw = false;
      try {
        f();
      } catch {
        threw = true;
      }
      check(threw && counts(k) === was, 'a piece given bad input did not throw, or wrote before it threw');
    }
  }
  // the shell's INSIDE wears the room's one material (it glows with setGlow; the brief: "a room's shell-inside and
  // furnishing wear ONE Lambert material"), casts nothing, and the outside's material never glows
  for (const { room } of rooms) {
    const si = room.shellInside;
    check(si && si.isMesh && si.parent === room.shell && si.material === room.material && !si.castShadow, `${room.id}: the shell's inside is not a child of the shell in the room's material`);
    check(room.shell.material !== room.material && room.shell.material.emissive.getHex() === 0, `${room.id}: the shell's outside glows`);
    check(si.geometry.attributes.position.count > 0, `${room.id}: the shell's inside is empty`);
  }
  A.dining.room.setGlow(1);
  check(A.dining.room.shellInside.material.emissive.r > 0, "setGlow(1) does not reach the shell's inside");
  A.dining.room.setGlow(0);
  // a stool, a free bench, a round table of eight and a long table of twelve on benches: seats at SEAT_H, stands clear
  {
    const k = freshKit();
    const room = raiseRoom(k, { id: 'seats', x0: 0, x1: 14, z0: 0, z1: 12, doors: [{ side: 's' }] });
    const got = [room.stool({ mx: 3, mz: 3, facingMap: 1 }), room.bench({ mx: 10, mz: 3, len: 2.4, facingMap: Math.PI }), room.table({ mx: 6, mz: 7.5, seats: 8, round: true }), room.table({ mx: 10.5, mz: 8, seats: 12, benches: true, facingMap: 0.5 })];
    room.finish();
    k.root.updateMatrixWorld(true);
    const all = got.flatMap((g) => g.seats);
    check(all.length === 1 + 4 + 8 + 12, `the seats handed back are ${all.length}, not 25`);
    for (const s of all) {
      const y = topAt(room, s.mx, s.mz, 0.7);
      check(y !== null && Math.abs(y - SEAT_H) < 0.002, `a stool's, bench's or long table's seat top is ${y?.toFixed(3)}, not SEAT_H`);
      const st = W(s.stand);
      check(!solidAt(k.store.colliders, st.x, st.z, 0.4), 'a stand is not clear by 0.4');
    }
    for (const f of room.audit()) fault(`seats audit: ${f}`);
  }
  // a doorless vault (the club: he comes and goes by a fade) holds him: from its stair's foot he reaches no way out
  {
    const k = freshKit();
    const v = raiseRoom(k, { id: 'club', x0: 0, x1: 20, z0: 0, z1: 12, vault: true, doors: [] });
    const st = v.stair({ side: 'e' });
    check(k.store.doorways.length === 0 && v.inside(st.foot.mx, st.foot.mz), "the doorless vault has a doorway, or its stair's foot is not inside");
    const g = gridFor(v, k.store.colliders, MAN_R);
    const fl = g.flood(st.foot.mx, st.foot.mz);
    let leaked = 0;
    let cells = 0;
    for (const [mx, mz] of g.cells(fl)) {
      cells++;
      if (!inRect(v.rect, mx, mz)) leaked++;
    }
    check(fl.ok && cells > 1000 && leaked === 0, `the doorless vault: ${cells} cells reached, ${leaked} outside it`);
  }
  // DESIGN §1 (nothing in a street over 14): a chimney on the tallest room stays under it; a room taller still is named
  {
    const k = freshKit();
    const r3 = raiseRoom(k, { id: 'tall', x0: 0, x1: 20, z0: 0, z1: 14, storeysAbove: 2, doors: [{ side: 's' }], chimneys: [{ mx: 4, mz: 7 }] });
    check(r3.shell.geometry.boundingBox.max.y <= 14 + 1e-6 && r3.audit().length === 0, `a three-storey room with a chimney stands ${r3.shell.geometry.boundingBox.max.y.toFixed(2)} high`);
    const r4 = raiseRoom(k, { id: 'taller', x0: 40, x1: 60, z0: 0, z1: 14, height: 5, storeysAbove: 2, doors: [{ side: 's' }] });
    check(r4.audit().some((f) => f.includes('DESIGN §1')), 'a room over 14 high is not named by its audit');
  }
  console.log('9 check: bad input writes nothing; the shell inside wears the room material; stools, benches, long tables; a doorless vault; the 14 ceiling');
}

// 10 (the district join, R37) a ground window's glazing bars stand AT the wall's faces, each set facing its own side:
// set back in the 0.5 reveal a steep look hid one upright behind a jamb and left a lone cross (R35; seen from inside
// the bar room by the club's checker). Outside, the bars are proud of the face and of the open shutters; inside, of
// the lining; two uprights and one bar on each side of every window; nothing beside a window in its height stands
// prouder than its outer bars by more than 0.02 (a lip that could hide an upright only at a grazing look)
{
  const k = createKit({ ...makeRoots(new THREE.Scene()), siteId: 'bars' });
  const X0 = 0, X1 = 14, Z0 = 0, Z1 = 10, T = RK.WALL_T;
  const room = raiseRoom(k, { id: 'bars', x0: X0, x1: X1, z0: Z0, z1: Z1, doors: [{ side: 's', at: 3 }], windows: [{ side: 'n', at: 4 }, { side: 'n', at: 10 }, { side: 's', at: 8 }, { side: 'e', at: 5 }, { side: 'w', at: 5 }] });
  const timber = new THREE.Color().setHex(RK.ROOM_STONE.timber);
  const pos = room.shell.geometry.attributes.position;
  const col = room.shell.geometry.attributes.color;
  const OUT = { n: [0, 0, -1], s: [0, 0, 1], e: [1, 0, 0], w: [-1, 0, 0] };
  const dOf = (side, x, z) => (side === 'n' ? z - Z0 : side === 's' ? Z1 - z : side === 'e' ? X1 - x : x - X0);
  const uOf = (side, x, z) => (side === 'n' || side === 's' ? x : z);
  const v = [0, 1, 2].map(() => new THREE.Vector3());
  const e1 = new THREE.Vector3();
  const e2 = new THREE.Vector3();
  const WIN = { w: 1.2, y0: 0.95, y1: 2.15 };
  let windows = 0;
  for (const wdw of [{ side: 'n', at: 4 }, { side: 'n', at: 10 }, { side: 's', at: 8 }, { side: 'e', at: 5 }, { side: 'w', at: 5 }]) {
    const { side, at } = wdw;
    const u0 = at - WIN.w / 2, u1 = at + WIN.w / 2;
    const bars = { out: [], in: [] };
    let proud = -Infinity; // the most a neighbour beside the window (not its bars) stands out from the face
    for (let t = 0; t < pos.count; t += 3) {
      for (let i = 0; i < 3; i++) v[i].fromBufferAttribute(pos, t + i);
      const us = v.map((p) => uOf(side, p.x, p.z));
      const ys = v.map((p) => p.y);
      const ds = v.map((p) => dOf(side, p.x, p.z));
      const n = e1.subVectors(v[1], v[0]).cross(e2.subVectors(v[2], v[0])).normalize();
      const o = OUT[side];
      const facing = n.x * o[0] + n.z * o[2];
      const isTimber = Math.abs(col.getX(t) - timber.r) < 1e-6 && Math.abs(col.getY(t) - timber.g) < 1e-6 && Math.abs(col.getZ(t) - timber.b) < 1e-6;
      const inOpening = us.every((u) => u >= u0 - 1e-6 && u <= u1 + 1e-6) && ys.every((y) => y >= WIN.y0 - 1e-6 && y <= WIN.y1 + 1e-6);
      const nearFace = ds.every((d) => d > -0.3 && d < T + 0.3) && ds.every((d) => Math.abs(d - ds[0]) < 1e-6); // (this side's wall, not the one across)
      if (isTimber && inOpening && nearFace && Math.abs(facing) > 0.99) (facing > 0 ? bars.out : bars.in).push(ds[0]);
      else if (facing > 0.99 && ds.every((d) => d <= 0 && d > -0.3) && ys.some((y) => y > WIN.y0 + 0.01 && y < WIN.y1 - 0.01) && us.some((u) => u > u0 - 1.0 && u < u1 + 1.0)) proud = Math.max(proud, -Math.min(...ds));
    }
    windows++;
    // 2 uprights + 1 bar = 3 quads = 6 triangles a side
    check(bars.out.length === 6 && bars.in.length === 6, `window ${side}@${at}: ${bars.out.length / 2} bar pieces outside, ${bars.in.length / 2} inside (3 each: two uprights and one across)`);
    const outD = Math.max(...bars.out);
    const inD = Math.min(...bars.in);
    check(outD <= -0.03 - 1e-9, `window ${side}@${at}: its outer bars stand ${outD.toFixed(3)} from the outer face — set back in the reveal (or behind the open shutters)`);
    check(inD >= T + 0.02 + 1e-9, `window ${side}@${at}: its inner bars stand at ${inD.toFixed(3)}, behind the lining at ${(T + 0.02).toFixed(2)} — set back in the reveal`);
    check(proud <= -outD + 0.02, `window ${side}@${at}: something beside it stands ${proud.toFixed(3)} out from the face, prouder than its bars (${(-outD).toFixed(3)}) by more than 0.02`);
  }
  check(windows === 5 && room.audit().length === 0, `the windowed room: ${windows} windows, audit ${room.audit()}`);
  console.log(`10 check: ${windows} ground windows, each with two uprights and one bar AT both faces (out proud of the shutters, in proud of the lining) — no reveal to hide an upright (R35, R37)`);
}

console.log(`(${((performance.now() - t0) / 1000).toFixed(1)} s)`);
if (faults) {
  console.log(`${faults} FAULT(S)`);
  process.exit(1);
}
console.log('all good');
process.exit(0);
