// The campus built in plain node (no browser): a dev tool, not the game.
//   node scripts/bench/campus-node.mjs          build it, report what it holds, and walk it
// The few canvas-drawn textures want a DOM; a stub that swallows every call is enough
// (CLAUDE.md, "The whole world builds in plain node").
const swallow = new Proxy(function () {}, { get: (t, k) => (k === Symbol.toPrimitive ? () => 0 : swallow), apply: () => swallow, construct: () => swallow });
const canvas = { width: 64, height: 64, getContext: () => swallow, style: {}, addEventListener() {} };
globalThis.document = { createElement: () => ({ ...canvas }), createElementNS: () => ({ ...canvas }) };
globalThis.window = globalThis;
globalThis.self = globalThis;
// prefs.js reads localStorage at load (since The Classic Lighting): a Map stands in for it (as libui.node.mjs's)
const lsStore = new Map();
globalThis.localStorage = { getItem: (k) => (lsStore.has(k) ? lsStore.get(k) : null), setItem: (k, v) => lsStore.set(k, String(v)), removeItem: (k) => lsStore.delete(k), clear: () => lsStore.clear() };
if (!globalThis.performance) globalThis.performance = { now: () => Date.now() };

const { buildCampus } = await import('../../src/scene/campus/campus.js');
const { reaches } = await import('../../src/scene/floors.js');
const { LIBRARY_BOX, ARCHIVE, POND, campusLand } = await import('../../src/scene/campus/terrain.js');

const { CONFIG } = await import('../../src/state/config.js');
const t0 = Date.now();
const { buildTheater: theater } = await import('../../src/scene/campus/theater.js');
const campus = buildCampus({ clock: () => new Date(2026, 5, 1, 13), theater });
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

// Index the same shapes that the player collides with, in the same order.
// Rebuild when the library doors change position.
const CELL = 4;
function collisionGrid() {
  const grid = new Map();
  for (const c of campus.colliders) {
    const radius = c.cos === undefined ? c.r : Math.hypot(c.halfX, c.halfZ);
    const [x0, x1, z0, z1] = radius !== undefined ? [c.x - radius, c.x + radius, c.z - radius, c.z + radius] : [c.minX, c.maxX, c.minZ, c.maxZ];
    if (x0 === undefined) continue;
    for (let i = Math.floor((x0 - 1) / CELL); i <= Math.floor((x1 + 1) / CELL); i++) {
      for (let j = Math.floor((z0 - 1) / CELL); j <= Math.floor((z1 + 1) / CELL); j++) {
        const k = `${i},${j}`;
        if (!grid.has(k)) grid.set(k, []);
        grid.get(k).push(c);
      }
    }
  }
  return (x, z) => grid.get(`${Math.floor(x / CELL)},${Math.floor(z / CELL)}`) ?? [];
}
let nearAt = collisionGrid();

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
  say(!campus.bound.clamp(s), `spot ${s.id} outside the bound`);
}
// every spot can be stood at: some place within its reach is clear of every collider
for (const s of campus.spots) {
  let ok = false;
  for (let k = 0; k < 24 && !ok; k++) {
    const a = (k / 24) * Math.PI * 2;
    for (let d = 0; d < s.radius; d += 0.1) {
      const p = { x: s.x + Math.sin(a) * d, z: s.z + Math.cos(a) * d, y: s.y ?? 0 };
      const q = { ...p };
      for (let i = 0; i < 3; i++) push(q, nearAt(q.x, q.z));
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
  for (let z = LIBRARY_BOX.z0 + 0.5; z < LIBRARY_BOX.z1; z += 3) say(campusLand(x, z) <= 0.05 + 1e-6, `library box land at ${x},${z} is above 0.05`);
}
// Measure the polygon used by drawing and swimming, including the western inlet.
const area = Math.abs(POND.reduce((sum, [x, z], i) => {
  const [nx, nz] = POND[(i + 1) % POND.length];
  return sum + x * nz - z * nx;
}, 0)) / 2;
say(Math.abs(area / 369.505 - 1.5) < 0.005, `lake area is ${area}, expected 150% of 369.505`);
for (const [x, z, want] of [[-20, -32, -0.4], [-43, -36, -0.4], [-32, -38, -0.4], [-27, -37, -0.4], [-20, -45, -0.4], [-40, -25.5, -0.4], [-45, -25.6, -0.8], [0, 0, null], [-20, -47.2, null], [-11, -46, null]]) {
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
    } else if (c.cos !== undefined) {
      // The summit rails are turned rectangles, as in player.resolveCollisions.
      const dx = p.x - c.x, dz = p.z - c.z;
      let u = dx * c.cos - dz * c.sin, w = dx * c.sin + dz * c.cos;
      const hu = c.halfX + RADIUS, hw = c.halfZ + RADIUS;
      if (Math.abs(u) >= hu || Math.abs(w) >= hw) continue;
      if (hu - Math.abs(u) < hw - Math.abs(w)) u = u < 0 ? -hu : hu;
      else w = w < 0 ? -hw : hw;
      p.x = c.x + u * c.cos + w * c.sin;
      p.z = c.z - u * c.sin + w * c.cos;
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
  const e = campus.bound.clamp(p);
  if (e) {
    p.x = e.x;
    p.z = e.z;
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
      push(p, nearAt(p.x, p.z));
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

// ---------- the Quiet Rooms: the library's closed-off wing (The Tutors and the Quiet Rooms) ----------
// Its land carved to the sill, inside the bound, its camera rooms holding what they should, every spot with a
// room in that room; its three doors shut at the load — the hall's and the study rooms' — keeping a man out of
// what is behind them, and open, letting him in (the walks below, and the flood from the gate at the end, are
// made with them open).
{
  const { LIBRARY_ANNEX: AN } = await import('../../src/scene/campus/terrain.js');
  const lib = campus.library;
  for (let x = AN.x0 + 0.5; x < AN.x1; x += 1.5) {
    for (let z = AN.z0 + 0.5; z < AN.z1; z += 1.5) {
      const y = campusLand(x, z);
      say(y <= 0.05 + 1e-6, `the Quiet Rooms' land at ${x},${z} is ${y.toFixed(2)}, above 0.05`);
      say(Math.abs(G(x, z, 0.9) - 0.6) < 1e-6 || x < AN.x0 + 0.8 || x > AN.x1 - 0.8 || z < AN.z0 + 0.8 || z > AN.z1 - 0.8, `the Quiet Rooms' floor at ${x},${z} is ${G(x, z, 0.9).toFixed(2)}, not 0.6`);
    }
  }
  for (const [x, z] of [[AN.x0, AN.z0], [AN.x1, AN.z0], [AN.x0, AN.z1], [AN.x1, AN.z1]]) say(!campus.bound.clamp({ x, z }), `the Quiet Rooms' corner (${x}, ${z}) is outside the bound`);
  say(lib.doors?.length === 3 && ['quiet-door', 'study-door:0', 'study-door:1'].every((id) => lib.doors.some((d) => d.id === id)), `the library's doors: ${JSON.stringify(lib.doors?.map((d) => d.id))}`);
  say(lib.studyRooms?.length === 2 && lib.tutors?.length === 3 && lib.seats?.studies?.length === 2, 'the library hands back two study rooms, three tutors and two study seats');
  for (const d of lib.doors ?? []) say(d.swing.state === 'shut' && d.swing.solid() && campus.colliders.includes(d.swing.shutBox), `door ${d.id} is not shut, solid and in the campus's colliders at the load`);
  // the camera's rooms: each room's own at its middle, and the hall's still the hall's
  const roomHere = (x, z) => campus.rooms(x, 0.6, z)?.id ?? null;
  for (const [id, x, z] of [['library', -20, -57], ['library', -7.2, -62.2], ['quiet', -6.4, -62.2], ['quiet', 2, -62.2], ['study:0', -3.3, -66], ['study:1', 2.5, -66], ['tutors', -0.4, -58.6], ['tutors', 4.5, -58]]) say(roomHere(x, z) === id, `the camera's room at (${x}, ${z}) is ${roomHere(x, z)}, not ${id}`);
  // (a room's spots carry their room, or E would offer them through the partition: main.js asks it)
  for (const s of campus.spots.filter((s) => /^(whiteboard|study-seat|tutor):/.test(s.id))) say(s.room && roomHere(s.x, s.z) === s.room, `spot ${s.id} stands in ${roomHere(s.x, s.z)}, not its room ${s.room}`);
  for (const r of lib.studyRooms ?? []) {
    say(r.board?.canvas?.width === 2048 && r.board?.canvas?.height === 1024 && typeof r.board?.refresh === 'function' && r.board?.texture, `${r.id}'s board wants a 2048 × 1024 canvas, a texture and refresh()`);
    say(roomHere(r.seat.x, r.seat.z) === r.id && Math.abs(G(r.seat.x, r.seat.z, 0.9) - 0.6) < 1e-6, `${r.id}'s seat is not on its floor in its room`);
  }
  for (const T of lib.tutors ?? []) say(roomHere(T.x, T.z) === 'tutors', `tutor ${T.id} stands outside the tutors' room`);
  // shut, the doors keep him out: through the hall's door, and through a study room's from the passage
  const blocked = (name, from, path) => {
    const before = problems.length;
    walk(name, from, path);
    const stuck = problems.slice(before).some((s) => s.includes('stuck'));
    problems.length = before;
    say(stuck, `with the doors shut, "${name}" got through`);
  };
  console.log('the Quiet Rooms, their doors shut (each walk should stop):');
  blocked('the hall → the shut door → the passage', pt(-8.5, -62.2, 0.6), [pt(-6.4, -62.2), pt(-4.5, -62.2)]);
  blocked('the passage → the shut door of Study Room I', pt(-1.35, -62.2, 0.6), [pt(-1.35, -64.4)]);
  blocked('the passage → the shut door of Study Room II', pt(0.55, -62.2, 0.6), [pt(0.55, -64.4)]);
  blocked('Study Room I → its shut door → the passage', pt(-1.35, -64.4, 0.6), [pt(-1.35, -62.2)]);
  // the test world's `at` names them (the campus's places; each on the floor of the room it names)
  for (const [k, room] of [['library', 'library'], ['quiet', 'quiet'], ['study-1', 'study:0'], ['study-2', 'study:1'], ['tutors', 'tutors']]) {
    const p = campus.places[k];
    say(p && Math.abs(p.y - 0.6) < 1e-6 && roomHere(p.x, p.z) === room, `the campus has no place "${k}" in ${room} (${JSON.stringify(p)})`);
  }
  // the one room light lights the study rooms, the tutors' room and the passage, at each one's own lamp
  {
    const THREE = await import('three');
    const cam = new THREE.PerspectiveCamera(60, 1.6, 0.1, 1000);
    const light = campus.scene.getObjectByName('room-light');
    for (const r of [...(lib.studyRooms ?? []), lib.tutorsRoom, lib.passage]) {
      const p = new THREE.Vector3((r.box.minX + r.box.maxX) / 2, 0.6, (r.box.minZ + r.box.maxZ) / 2);
      cam.position.set(p.x, 2, p.z + 1);
      for (let i = 0; i < 4; i++) campus.update(0.5, p, cam);
      say(light && light.intensity > 10 && Math.hypot(light.position.x - r.lamp.x, light.position.z - r.lamp.z) < 0.01, `the room light is not lit at ${r.id}'s lamp (${light?.intensity.toFixed(1)})`);
    }
    const out = new THREE.Vector3(-20, 0.6, -57);
    for (let i = 0; i < 6; i++) campus.update(0.5, out, cam);
  }
  // E at a door, and the library's own step, swing it (the step is what turns it: its box is the world's)
  {
    const d = lib.doors?.[0];
    const spot = d && campus.spots.find((s) => s.id === d.id);
    const far = { x: -20, y: 0.6, z: -57 };
    // the eye's line from the hall through the Quiet Rooms' doorway, along the passage (the campus's guard)
    const look = () => campus.sight(-9, 1.6, -62.2, 1, 0, 0, 8);
    say(look() < 4, `the eye sees through the Quiet Rooms' shut door (${look().toFixed(2)} of 8)`);
    say(spot?.act(far) === true, `E at door ${d?.id} did not take`);
    lib.update(2, far);
    say(d?.swing.isOpen() && !d.swing.solid(), `door ${d?.id} is not open after E and the library's step`);
    say(look() > 7.9, `the eye is still stopped at the Quiet Rooms' open door (${look().toFixed(2)} of 8)`);
    spot?.act(far);
    lib.update(2, far);
    say(d && !d.swing.isOpen() && d.swing.solid(), `door ${d?.id} is not shut again after E and the library's step`);
    say(look() < 4, `the eye sees through the Quiet Rooms' door shut again (${look().toFixed(2)} of 8)`);
    // what stands in the wing is drawn from the hall only while its door is open (and always from within)
    const wing = lib.group.getObjectByName('library-quiet-rooms');
    lib.update(0.1, far);
    say(wing && !wing.visible, `the Quiet Rooms' tutors and boards are drawn from the hall with the door shut`);
    lib.update(0.1, { x: -2, y: 0.6, z: -62.2 });
    say(wing?.visible, `the Quiet Rooms' tutors and boards are not drawn with him in the wing`);
    spot?.act(far);
    lib.update(0.1, far);
    say(wing?.visible, `the Quiet Rooms' tutors and boards are not drawn from the hall through the open door`);
    spot?.act(far);
    lib.update(2, far);
    say(d && d.swing.solid() && !wing?.visible, `door ${d?.id} shut, the Quiet Rooms' things are still drawn from the hall`);
    // within the annex the crag's own boxes stop no eye (a seam of them across a room would)
    for (const [x, z, dx, dz, len, what] of [[-5, -62.2, 1, 0, 9.5, 'the passage, east'], [4.6, -62.2, -1, 0, 9.5, 'the passage, west'], [-5.5, -66, 1, 0, 4.4, 'Study Room I'], [4.6, -66, -1, 0, 4.4, 'Study Room II'], [-5.5, -58.6, 1, 0, 10, 'the tutors\' room'], [-3, -67.5, 0, 1, 4, 'Study Room I, to its door']]) {
      const got = campus.sight(x, 1.6, z, dx, 0, dz, len);
      say(got > len - 0.01, `the eye is stopped in ${what} after ${got.toFixed(2)} of ${len}`);
    }
    // …but a case of books stops it, as the hall's do: a man with his back to one, the eye behind him stops at its
    // face (the follow camera would back into the shelves and fill the screen with them)
    for (const [x, z, dx, what] of [[4.0, -62.2, 1, 'the passage’s case'], [-4.9, -65.55, -1, 'Study Room I’s case'], [4.0, -65.55, 1, 'Study Room II’s case'], [-4.9, -58.85, -1, 'the tutors’ room’s west case'], [4.0, -58.85, 1, 'the tutors’ room’s east case']]) {
      const got = campus.sight(x, 2.2, z, dx, 0.1, 0, 3);
      say(got < 0.75, `the eye is not stopped by ${what}: clear ${got.toFixed(2)} of 3 from ${x}`);
    }
    // a study room's open leaf: the floor it stands on is solid to the eye, and while he stands by the door the room's
    // box for the eye ends at the leaf's face (turned to the board in the doorway, the eye slid into the gap behind
    // the leaf) — only there, and at its full depth (walking out, the eye stays behind him)
    for (const [i, face, side] of [[0, -0.875, 'maxX'], [1, 0.075, 'minX']]) {
      const at = (x, z) => campus.rooms(x, 0.7, z);
      const door = at(i ? 0.75 : -1.35, -63.8);
      const deep = at(i ? 0.3 : -1.0, -66.5);
      const out = at(i ? 0.6 : -1.4, -64.5);
      say(door?.id === `study:${i}` && door[side] === face && door.minZ < -68, `by study door ${i} the eye's box is ${JSON.stringify(door && { id: door.id, [side]: door[side], minZ: door.minZ })}: not ended at the leaf's face (${face}) at its full depth`);
      say(deep?.id === `study:${i}` && deep[side] !== face && out === door, `study room ${i}: the eye's box by the door is not only by the door (deep in the room ${deep?.[side]}, walking out ${out?.[side]})`);
      const x = i ? -0.05 : -0.75;
      say(campus.sight(x, 1.6, -64.9, 0, 0, 1, 1.0) < 0.9, `the floor study door ${i}'s open leaf stands on does not stop the eye`);
    }
  }
  // a door is not shut on a man who stands where it sweeps, and E's spot is offered from both sides of it
  for (const d of lib.doors ?? []) {
    const spot = campus.spots.find((s) => s.id === d.id);
    say(spot && spot.kind === 'door' && typeof spot.act === 'function' && spot.radius >= 1.8 && !spot.room && spot.label === 'open the door', `door ${d.id}'s spot: ${JSON.stringify(spot && { kind: spot.kind, radius: spot.radius, room: spot.room, label: spot.label })}`);
    const b = d.swing.shutBox;
    const inWay = { x: (b.minX + b.maxX) / 2, y: 0.6, z: (b.minZ + b.maxZ) / 2 };
    d.swing.open();
    d.swing.update(2, inWay);
    say(d.swing.isOpen() && !d.swing.solid() && b.minX > 1e5, `door ${d.id} did not open (its box parked)`);
    say(spot.label === 'shut the door', `door ${d.id}'s spot does not offer to shut it once open`);
    say(d.swing.close(inWay) === 'in-the-way' && spot.act(inWay) === 'in-the-way', `door ${d.id} would shut on a man in its doorway`);
  }
  // open, every room is walked into, to its board, its chair, its tutors
  nearAt = collisionGrid();
  console.log('the Quiet Rooms, their doors open:');
  const inside = walk('the dry door → the east aisle → the passage', P.tunnel, [pt(-11, -47.5), pt(-11, -50.5), pt(-11, -57.38), pt(-8.5, -57.38), pt(-8.5, -62.2), pt(-6.4, -62.2), pt(-3.0, -62.2)]);
  say(Math.abs(inside.y - 0.6) < 0.05 && inside.x > -3.3, `not through the Quiet Rooms' door into the passage (${JSON.stringify(inside)})`);
  const room1 = walk('the passage → Study Room I → its board', inside, [pt(-1.35, -62.2), pt(-1.35, -64.4), pt(-2.0, -65.4), pt(-2.0, -67.2)]);
  say(Math.abs(room1.y - 0.6) < 0.05 && room1.z < -67, `not before Study Room I's board (${JSON.stringify(room1)})`);
  const room2 = walk('the passage → Study Room II → its chair', inside, [pt(0.55, -62.2), pt(0.55, -64.4), pt(1.4, -65.2), pt(2.5, -65.4)]);
  say(Math.abs(room2.y - 0.6) < 0.05 && room2.z < -65, `not at Study Room II's table (${JSON.stringify(room2)})`);
  const tut = walk('the passage → the tutors\' room → before each tutor', inside, [pt(-0.4, -62.2), pt(-0.4, -60.0), pt(-3.9, -59.8), pt(-0.4, -59.8), pt(3.1, -59.8)]);
  say(Math.abs(tut.y - 0.6) < 0.05 && tut.x > 3, `not before the third tutor (${JSON.stringify(tut)})`);

  // ---- (the review's) what E offers in and about the wing, the doors open and shut: nearestAway's rule (main.js),
  // with the room filter the glue adds for a spot that has a room. A door is offered only from its own two sides —
  // never through a partition from the room beside it (the hall's door, from Study Room I's corner by its bookcase,
  // is 1.7 off through the stone) ----
  {
    const THREE = await import('three');
    let near = [];
    const nearHere = () => (near = campus.colliders.filter((c) => (c.r !== undefined ? c.x > -11 && c.x < 7 && c.z > -70 && c.z < -55 : c.maxX > -11 && c.minX < 7 && c.maxZ > -70 && c.minZ < -55))); // (a door's box, parked far off while it is open, is left out)
    const standsAt = (x, z) => {
      const q = { x, z, y: 0.6 };
      for (let i = 0; i < 2; i++) push(q, near);
      return Math.hypot(q.x - x, q.z - z) < 1e-6 && Math.abs(G(x, z, 0.9) - 0.6) < 0.01;
    };
    const roomHere = (x, z) => campus.rooms(x, 0.6, z)?.id ?? null;
    const offerAt = (x, z) => {
      lib.update(0, { x, y: 0.6, z }); // (where the library last saw him: a door's spot asks it)
      const room = roomHere(x, z);
      let best = null;
      let bd = Infinity;
      for (const s of campus.spots) {
        if (s.off || (s.y !== undefined && Math.abs(0.6 - s.y) > 1.3) || (s.room !== undefined && s.room !== room)) continue;
        const d = Math.hypot(x - s.x, z - s.z);
        if (d < s.radius && d < bd) [bd, best] = [d, s];
      }
      return best;
    };
    const sides = { 'quiet-door': ['library', 'quiet'], 'study-door:0': ['quiet', 'study:0'], 'study-door:1': ['quiet', 'study:1'] };
    const away = { x: 200, y: 0, z: 200 };
    for (const open of [false, true]) {
      for (const d of lib.doors) {
        if (open) d.swing.open();
        else d.swing.close(away);
        d.swing.update(3, away);
      }
      nearHere();
      const wrong = new Map();
      let seen = 0;
      for (let x = -9.5; x <= 5.2; x += 0.1) {
        for (let z = -68.2; z <= -56.8; z += 0.1) {
          if (!standsAt(x, z)) continue;
          seen++;
          const s = offerAt(x, z);
          if (!s || !sides[s.id] || sides[s.id].includes(roomHere(x, z))) continue;
          const k = `${s.id} from ${roomHere(x, z)}`;
          if (!wrong.has(k)) wrong.set(k, `${k} at (${x.toFixed(2)}, ${z.toFixed(2)})`);
        }
      }
      say(!wrong.size, `the doors ${open ? 'open' : 'shut'}, E offers a door through a wall: ${[...wrong.values()].join('; ')}`);
      console.log(`  E's offers, the doors ${open ? 'open' : 'shut'}: ${seen} places he stands, ${wrong.size ? 'a door offered through a wall' : 'no door offered through a wall'}`);
      // the doors shut, nothing of the wing is drawn for a man at the hall's computers (they stand by its door)
      if (!open) {
        const wing = lib.group.getObjectByName('library-quiet-rooms');
        for (const id of ['computer:3', 'computer:2', 'printer:1']) {
          const s = campus.spots.find((q) => q.id === id);
          lib.update(0.1, { x: s.x, y: 0.6, z: s.z });
          say(wing && !wing.visible, `the Quiet Rooms' tutors and boards are drawn for a man at ${id}, the door shut`);
        }
      }
    }
    // the whiteboard is offered from before its middle, not only from its end by the room's door
    for (const r of lib.studyRooms) {
      const s = offerAt(r.board.x, r.board.z + 0.6);
      say(s?.id === `whiteboard:${r.id.slice(-1)}`, `before the middle of ${r.id}'s whiteboard E offers ${s?.id ?? 'nothing'}`);
    }
    // and its E tag hangs under the board's writing, not over it (main.js hangs a tag PROMPT_RAISE, 2 m, over a
    // spot that names no raise of its own)
    for (const r of lib.studyRooms) {
      const s = campus.spots.find((q) => q.id === `whiteboard:${r.id.slice(-1)}`);
      const tag = s.y + (s.raise ?? 2.0);
      const foot = r.board.y - r.board.height / 2;
      say(tag < foot && tag > s.y + 0.5, `the E tag at ${s.id} hangs at y ${tag.toFixed(2)}: not under the board's foot at ${foot.toFixed(2)}`);
    }
    // an open door's leaf is solid: no man stands in it (it stands a hand off the wall it folds back along)
    nearHere();
    for (const d of lib.doors) {
      d.swing.part.updateMatrixWorld(true);
      const b = new THREE.Box3().setFromObject(d.swing.part, true);
      const alongX = b.max.x - b.min.x > b.max.z - b.min.z;
      const mid = alongX ? (b.min.z + b.max.z) / 2 : (b.min.x + b.max.x) / 2;
      const [a0, a1] = alongX ? [b.min.x, b.max.x] : [b.min.z, b.max.z];
      let inLeaf = null;
      for (let a = a0 + 0.15; a < a1 - 0.15 && !inLeaf; a += 0.1) {
        for (let o = -0.25; o <= 0.25 && !inLeaf; o += 0.025) {
          const [x, z] = alongX ? [a, mid + o] : [mid + o, a];
          if (standsAt(x, z)) inLeaf = `(${x.toFixed(2)}, ${z.toFixed(2)})`;
        }
      }
      say(!inLeaf, `door ${d.id} open: a man stands in its leaf at ${inLeaf}`);
    }
    // the eye does not pass through the stone over a round head (the arches' upper corners, above their curve)
    for (const [what, x, y, z, dz] of [['the tutors\' archway, west corner', -1.78, 3.2, -61.8, 1], ['the tutors\' archway, east corner', 0.98, 3.2, -61.8, 1], ['Study Room I\'s doorway, west corner', -1.82, 2.55, -62.6, -1], ['Study Room II\'s doorway, east corner', 1.02, 2.55, -62.6, -1]]) {
      const got = campus.sight(x, y, z, 0, 0, dz, 1.2);
      say(got < 0.7, `the eye passes the stone of ${what} (clear ${got.toFixed(2)} of 1.2)`);
    }
    // from the hall, the wing's door open, the eye pitched down behind him does not come to rest above the wing's
    // ceiling (in the rock over it, whose single-sided ceiling it would see through)
    {
      const d = lib.doors.find((q) => q.id === 'quiet-door');
      d.swing.open();
      d.swing.update(3, away);
      let worst = null;
      for (let deg = 10; deg <= 70; deg += 5) {
        for (const z of [-62.6, -62.2, -61.8]) {
          const a = (deg * Math.PI) / 180;
          const got = campus.sight(-7.3, 2.2, z, Math.cos(a), Math.sin(a), 0, 4.5);
          const ex = -7.3 + Math.cos(a) * Math.max(0, got - 0.3);
          const ey = 2.2 + Math.sin(a) * Math.max(0, got - 0.3);
          if (ex > AN.x0 && ey > AN.ceil - 0.15 && !worst) worst = `pitched ${deg}° at z ${z}: the eye at (${ex.toFixed(2)}, ${ey.toFixed(2)})`;
        }
      }
      say(!worst, `from the hall through the wing's open door the eye comes to rest in the rock over its ceiling — ${worst}`);
      // and the other way: from the passage, the door open, the eye behind him goes back out through the doorway into the
      // hall (it is not stopped at the wing's side of the doorway, putting it in the back of his head as he comes in)
      for (const [x, z] of [[-5.9, -62.2], [-5.5, -62.2], [-5.0, -62.0], [-4.6, -62.4]]) {
        const got = campus.sight(x, 2.2, z, -1, 0.15, 0, 2.0);
        say(got > 1.9, `from the passage at (${x}, ${z}) the eye is stopped going back out through the open door after ${got.toFixed(2)} of 2.0`);
      }
      // (the door shut, its leaf stops it)
      d.swing.close(away);
      d.swing.update(3, away);
      say(campus.sight(-5.0, 2.2, -62.2, -1, 0.15, 0, 2.0) < 1.2, 'from the passage the eye goes out through the shut door');
      d.swing.open();
      d.swing.update(3, away);
    }
    // the one room light does not falter as he walks from room to room of the wing (no dark moment between two)
    {
      const cam = new THREE.PerspectiveCamera(60, 1.6, 0.1, 1000);
      const light = campus.scene.getObjectByName('room-light');
      const p = new THREE.Vector3(-0.4, 0.6, -62.2);
      for (let i = 0; i < 120; i++) campus.update(1 / 60, p, cam);
      let low = 99;
      let jump = 0;
      const route = [[-0.4, -59.6], [-0.4, -62.2], [-1.35, -62.2], [-1.35, -64.8], [-1.35, -62.2], [-4.0, -62.2]];
      for (const [x, z] of route) {
        while (Math.hypot(x - p.x, z - p.z) > 0.01) {
          const d = Math.hypot(x - p.x, z - p.z);
          const s = Math.min(2.7 / 60, d);
          p.x += ((x - p.x) / d) * s;
          p.z += ((z - p.z) / d) * s;
          const was = light.position.clone();
          campus.update(1 / 60, p, cam);
          low = Math.min(low, light.intensity);
          jump = Math.max(jump, light.position.distanceTo(was));
        }
      }
      say(low > 13 && jump < 0.3, `the room light falters between the wing's rooms (down to ${low.toFixed(1)}, a jump of ${jump.toFixed(2)})`);
      console.log(`  the room light, walked through the wing: never below ${low.toFixed(1)}, never a jump past ${jump.toFixed(2)}`);
      for (let i = 0; i < 6; i++) campus.update(0.5, new THREE.Vector3(-20, 0.6, -57), cam);
    }
    for (const d of lib.doors) {
      d.swing.open();
      d.swing.update(3, away);
    }
  }
}
nearAt = collisionGrid();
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
// A player walking straight ahead from the beach should swim through the
// curtain and emerge upright in the library, without jumping or diving.
{
  const { createPlayer } = await import('../../src/player/player.js');
  const bindings = [];
  const prior = window.addEventListener;
  window.addEventListener = (type, fn) => { if (type === 'keydown') bindings.push(fn); };
  const { Scene } = await import('three');
  const player = createPlayer(new Scene(), P.lake);
  window.addEventListener = prior;
  player.bound = campus.bound;
  player.groundAt = G;
  player.waterAt = campus.waterAt;
  player.peaceful = true;
  player.respawn(-20, -22.1, 0);
  player.faceYaw(Math.PI);
  for (const fn of bindings) fn({ code: 'KeyW' });
  let inLake = false, behind = false;
  for (let i = 0; i < 1200 && player.pos.z > -50; i++) {
    player.update(1 / 60, 0, campus.colliders);
    if (player.swimming && player.pos.z < -35) inLake = true;
    if (player.swimming && player.pos.z < -44) behind = true;
  }
  say(inLake && behind && !player.swimming && player.pos.z <= -50 && Math.abs(player.pos.y - 0.6) < 0.05,
    `swim to the library ended at ${player.pos.toArray()}, in lake ${inLake}, through falls ${behind}`);
  console.log('  beach → swim → behind waterfall → library', player.pos.toArray());
}
// The upper trail also passes over the archive. Keep the player's incoming
// height on every step. Estimate the time at ordinary walking speed using
// the same grade penalty as player.update.
{
  const path = campus.summit.line;
  const start = walk('falls → Crown Trail', P['falls-top'], [pt(-12, -45.8), path[0]]);
  const end = walk('Crown Trail → summit', start, path);
  say(Math.abs(end.y - P.summit.y) < 0.1, `summit climb ended at y ${end.y}`);
  const { climbDrag, descentGain, walkSpeed } = CONFIG.player;
  let seconds = 0;
  for (let i = 1; i < path.length; i++) {
    const a = path[i - 1], b = path[i];
    const run = Math.hypot(a.x - b.x, a.z - b.z);
    if (!run) continue;
    const grade = Math.min(0.6, Math.max(-0.6, (b.y - a.y) / run));
    seconds += run / (walkSpeed * (1 - grade * (grade > 0 ? climbDrag : descentGain)));
  }
  console.log(`  Summit Trail at walking speed: ${seconds.toFixed(1)} seconds`);
  say(Math.abs(seconds - 300) <= 30, `summit climb takes ${seconds} seconds at walking speed`);
}
const dry = walk('beach → the dry door → library', P.beach, [pt(-8.6, -28), pt(-8.6, -40), pt(-11, -42.8), pt(-11, -45), pt(-11, -47.5), pt(-11, -50.5)]);
say(Math.abs(dry.y - 0.6) < 0.05 && dry.z < -50, `not through the tunnel into the library (${JSON.stringify(dry)})`);
const ledge2 = walk('the ledge (place) → grotto', P.ledge, [pt(-24.5, -43.6), pt(-23.4, -45.2), pt(-23.4, -47.3), pt(-20, -47.3)]);
say(Math.abs(ledge2.y - 0.05) < 0.2 && ledge2.z < -46.5, `not on the grotto's ledge (${JSON.stringify(ledge2)})`);
const stream = walk('beach → the west footbridge → the west fall', P.beach, [pt(-14, -22.4), pt(-27, -22.4), pt(-33, -21.4), pt(-49.5, -20.8), pt(-49.5, -29.2), pt(-55, -31), pt(-49.5, -29.2), pt(-49.5, -20.8), pt(-57.6, -20.6)]);
say(Math.abs(stream.y) < 0.05, `not at the west fall (${JSON.stringify(stream)})`);
const agora = walk('landing → the west terrace → the Agora', P.landing, [pt(-7, 35), pt(-9.5, 35), pt(-9.5, 38.2), pt(-20, 38.2), pt(-32.25, 38.2), P['hall:agora']]);
say(Math.abs(agora.y + 3) < 0.05 && Math.hypot(agora.x - P['hall:agora'].x, agora.z - P['hall:agora'].z) < 0.3, `not at the Agora's door (${JSON.stringify(agora)})`);
const herald = walk('the Agora → the Herald House', agora, [pt(-45.2, 38.2), pt(-45.2, 26), P['hall:herald']]);
say(Math.abs(herald.y + 3) < 0.05 && herald.x < -46, `not at the Herald House's door (${JSON.stringify(herald)})`);
walk('the Herald House → its stair\'s foot', herald, [pt(-46.7, 26), pt(-46.7, 46.6), pt(-53, 46.6)]);
const gh = walk('landing → the Alembic → House Row', P.landing, [pt(6, 35), pt(12, 35), pt(15.5, 35), P['hall:alembic'], pt(15.6, 44), pt(16.2, 59.2), pt(33, 59.2), pt(40, 60.6), pt(40, 64), pt(40, 70)]);
say(Math.abs(gh.y + 3) < 0.05 && gh.z > 69, `not on House Row (${JSON.stringify(gh)})`);
const bvst = walk('House Row → the Belvedere\'s stair → the Belvedere', gh, [pt(40, 61), pt(36.2, 58), pt(36.2, 47), pt(36.2, 40), pt(36.2, 38)]);
say(Math.abs(bvst.y) < 0.05, `not up the Belvedere's stair from House Row (${JSON.stringify(bvst)})`);
const glass = walk('House Row → the glasshouse', gh, [pt(40, 61), pt(33, 59.2), pt(26.25, 59.2), P.glasshouse, pt(26.25, 54)]);
say(glass.z < 54.5, `not into the glasshouse (${JSON.stringify(glass)})`);
const ath = walk('the viaduct → the Atheneum', P.observatory, [pt(41, -33.8), P['hall:atheneum']]);
say(Math.abs(ath.y - 8) < 0.05, `not at the Atheneum (${JSON.stringify(ath)})`);
const wb = walk('the Scriptorium → the west bridge → the west garden', P.scriptorium, [pt(-24, 13.6), pt(-50, 13.6), pt(-57, 12), pt(-59, 9), pt(-84, 9)]);
say(Math.abs(wb.y - 3) < 0.05 && wb.x < -83, `not across the west bridge (${JSON.stringify(wb)})`);
const eb = walk('the hall → the east bridge → the east garden', pt(46, 0), [pt(52, -1), pt(59, -1), pt(76, -1)]);
say(Math.abs(eb.y) < 0.05 && eb.x > 75, `not across the east bridge (${JSON.stringify(eb)})`);
const obs = walk('hall → observatory', P.hall, [pt(20.5, -18.9), pt(39, -18.6), pt(39, -21), pt(39, -33.5), pt(39, -35)]);
say(Math.abs(obs.y - 8) < 0.05, `not up on the Observatory's knob (${JSON.stringify(obs)})`);
const bv = walk('path under the bridge → round the Belvedere', pt(30, 20.5), [pt(46.8, 21), pt(46.8, 39.4), pt(36.8, 39.9), pt(33.2, 38.6), pt(33, 37)]);
say(Math.abs(bv.y) < 0.05, `not round the Belvedere (${JSON.stringify(bv)})`);
const roof = walk('belvedere reading room → roof', { x: 39, z: 30, y: 4.3 }, [pt(36.3, 28.0), pt(36.3, 36.2), pt(38.4, 36.0), pt(42.6, 33.2)]);
say(Math.abs(roof.y - 10.0) < 0.05, `not up on the Belvedere's roof (${JSON.stringify(roof)})`);
walk('hall → east platform', pt(46, 0), [pt(52, -6), pt(57.6, -3)]);
const under = walk('the path under the bridge', pt(30, 20.5), [pt(46, 20.5)]);
say(Math.abs(under.y) < 0.05, `the path under the bridge is not at ground level (${under.y})`);
const gallery = walk('stage → lighting gallery', P.stage,
  [pt(-37.2, 57), pt(-37.2, 60.95), pt(-42, 60.95), P['lighting-gallery']]);
say(Math.abs(gallery.y - P['lighting-gallery'].y) < 0.05, 'the gallery stair did not reach the upper level');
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
  ['from the inlet up the west ridge', pt(-47, -36), pt(-52, -36)],
  ['from the stream meadow north', pt(-50, -30), pt(-50, -40)],
  ['off the top of the falls east of the lip', pt(-12, -45, 13.8), pt(-12, -40)],
  ['off the top of the falls west of the lip', pt(-25.5, -45, 13.8), pt(-25.5, -40)],
  ['north from the top of the falls', pt(-20, -46.5, 13.8), pt(-20, -53)],
  ['off the summit stair', pt(-12, -55, 19), pt(-7, -55)],
  ['off the fork', pt(5, -45, 7.6), pt(9, -42)],
  ['off the stair up the crag', pt(-3, -46, 10.5), pt(-3, -40)],
  ['off the avenue', pt(3, 20), pt(9, 20)],
  ['off the landing', pt(-6, 36), pt(-6, 41)],
  ['off the platform', pt(58, 8), pt(70, 8)],
  ['off the platform beside the bridge', pt(58, 2.2), pt(70, 2.2)],
  ['off the west bridge\'s side', pt(-80, 9, 3), pt(-80, 16)],
  ['off the east bridge\'s side', pt(69, -1), pt(69, -8)],
  ['west edge of the west garden', pt(-235, 9, 3), pt(-238, 9)],
  ['east edge of the east garden', pt(237, -1), pt(240, -1)],
  ['south edge of House Row', pt(40, 108, -3), pt(40, 111)],
  ['south edge of the summit deck', pt(-12, -185, 172), pt(-12, -181)],
  ['under the ropes', pt(-117, 32, 3), pt(-117, 36)],
  ['off the west terrace beside the bridge', pt(-58, 13, 3), pt(-66, 13)],
  ['off the House Row bridge', pt(36, 64, -3), pt(28, 64)],
  ['off the south-east terrace', pt(30, 59, -3), pt(30, 66)],
  ['off the knob', pt(55, -33.6, 8), pt(55, -26)],
  ['off the knob\'s east end', pt(60.4, -34, 8), pt(68, -34)],
  ['off the west terrace down to the theater', pt(-30, 38.6, -3), pt(-30, 44)],
  ['off the Herald House\'s foot', pt(-55, 47.4, -3), pt(-55, 54)],
  ['off the west terrace\'s west edge', pt(-60.4, 30, -3), pt(-68, 30)],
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
  const { landInfo, STAIRS, SUMMIT_STAIR } = await import('../../src/scene/campus/terrain.js');
  const t1 = Date.now();
  const bad = new Map();
  let starts = 0;
  const B = campus.bound;
  for (let x = B.x - B.r; x <= B.x + B.r; x += 1.5) {
    for (let z = B.z - B.r; z <= B.z + B.r; z += 1.5) {
      const info = landInfo(x, z);
      if (!info.pad.walk || campus.waterAt(x, z) !== null || info.pad.carve || STAIRS.some((s) => x >= s.x0 && x <= s.x1 && z >= s.z0 && z <= s.z1)) continue; // (a man on a stair stands on its steps, not under them)
      // On the crag the summit stair is above two library floors. Its
      // bare land, in between them, is not a place the player can stand.
      const y0 = info.pad === SUMMIT_STAIR ? G(x, z, Infinity) : info.y;
      const p0 = { x, z, y: y0 };
      push(p0, nearAt(x, z));
      if (Math.hypot(p0.x - x, p0.z - z) > 1e-6) continue; // inside something: not a place to stand
      starts++;
      for (let k = 0; k < 8; k++) {
        const a = (k / 8) * Math.PI * 2;
        const p = { x, z, y: y0 };
        for (let s = 0; s < 32; s++) {
          p.x += Math.sin(a) * 0.08;
          p.z += Math.cos(a) * 0.08;
          push(p, nearAt(p.x, p.z));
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
// ---------- Every classroom and residence in the catalogue, on one mountain ----------
{
  const CAT = await import('../../src/school/catalogue.js');
  const want = Object.keys(CAT.ROOMS);
  const missing = want.filter((r) => !campus.classrooms[r]);
  console.log(`the university's rooms: ${want.length - missing.length} of ${want.length} built`);
  for (const r of missing) kept.push(`room ${r} (${CAT.ROOMS[r].hall}) is in the catalogue but not built`);
  for (const h of Object.keys(CAT.HALLS)) if (!campus.halls[h]) kept.push(`hall ${h} has no door in campus.halls`);
  for (const major of CAT.MAJORS.filter(m => m.open)) {
    const home = campus.housing.home(major.id);
    const door = P['housing:' + major.campus];
    if (!door || door.x !== home.x || door.z !== home.z || door.y !== home.y) kept.push(`wrong residence for ${major.id}`);
  }
  if (campus.housing.capacity < 10000) kept.push(`only ${campus.housing.capacity} students can live on campus`);
  const houses = campus.spots.filter(s => s.kind === 'social' && s.house);
  if (houses.length !== 10) kept.push(`House Row has ${houses.length} houses`);
  if (!campus.spots.some(s => s.kind === 'center')) kept.push('missing the student center register');
  if (!campus.spots.some(s => s.kind === 'coffee')) kept.push('missing the library café');
  for (const y of ARCHIVE.decks) if (!campus.spots.some(s => s.id.startsWith('archive-') && s.kind === 'shelf' && s.y === y)) kept.push(`missing shelves on archive floor ${y}`);
  const stops = campus.consoles.destinations();
  if (stops.length < 2) kept.push('missing teleport consoles');
  for (const stop of stops) {
    const from = campus.consoles.arrivals[stop.id];
    for (const next of stops) {
      const dest = campus.consoles.resolve(stop.id, next.id, from);
      if (dest !== (stop.id === next.id ? null : campus.consoles.arrivals[next.id])) kept.push(`invalid console trip ${stop.id} → ${next.id}`);
    }
    if (campus.consoles.resolve(stop.id, 'no-console-here', from)) kept.push('console allowed a destination without a station');
    if (campus.consoles.resolve(stop.id, 'gate', { ...from, y: from.y + 10 })) kept.push('console allowed a remote source');
  }
  for (const [id, c] of Object.entries(campus.classrooms)) {
    if (!c.box || !c.stations?.length || !c.hall || !c.seats?.length || !c.teacher) kept.push(`classroom ${id}: wants box, stations, hall, seats and teacher`);
    if (!campus.teachers[id]) kept.push(`classroom ${id} has no professor`);
  }
}

// ---------- reachable on foot from the gate: every spot, station, door and house ----------
// A flood over a grid of 0.3 paces from where he is set down at the gate, each step walked as a man
// walks it (pushed out of colliders, no rise of more than a stair's tread), on every storey.
{
  const t2 = Date.now();
  const STEP = Number(process.env.FLOOD_STEP) || 0.3; // fine enough for the aisle between two columns of desks (0.8 wide)
  const seen = new Map(); // "ix,iz,level" → { x, y, z }
  const keyOf = (x, z, y) => `${Math.round(x / STEP)},${Math.round(z / STEP)},${Math.round(y * 1.5)}`;
  const start = campus.arrivals.gate;
  const s0 = { x: start.x, z: start.z, y: G(start.x, start.z, start.y + 0.3) };
  const queue = [s0];
  seen.set(keyOf(s0.x, s0.z, s0.y), s0);
  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]];
  const ropes = new Set(campus.spots.filter(s => s.kind === 'swing'));
  const { Vector3 } = await import('three');
  const rider = { pos: new Vector3(), bodyScale: 1, faceYaw() {} };
  while (queue.length) {
    const a = queue.pop();
    // Only add a crossing after a player has reached the launcher. Travel
    // both ways using the game's arc, never seed a classroom by hand.
    for (const s of ropes) {
      if (Math.abs(a.y - s.y) > 0.4 || Math.hypot(s.x - a.x, s.z - a.z) > s.radius) continue;
      ropes.delete(s);
      const ride = campus.swings[s.hall];
      const dest = campus.spots.find(d => d.kind === 'swing' && d !== s && d.hall === s.hall);
      ride.ride(rider, s.z, 0);
      if (rider.pos.distanceTo(s) > 0.01) kept.push(`rope leaves from the wrong place: ${s.id}`);
      ride.ride(rider, s.z, 1);
      const p = rider.pos.clone();
      push(p, nearAt(p.x, p.z));
      if (!dest || p.distanceTo(dest) > 0.01 || Math.abs(G(p.x, p.z, p.y) - p.y) > 0.01) {
        kept.push(`rope misses landing: ${s.id}`);
        continue;
      }
      queue.push(p);
    }
    for (const [dx, dz] of dirs) {
      const tx = Math.round(a.x / STEP + dx) * STEP;
      const tz = Math.round(a.z / STEP + dz) * STEP;
      // A ramp may run above another floor. Only skip a visited neighbor
      // at this exact level, never one merely in the same height bucket.
      const same = seen.get(keyOf(tx, tz, a.y));
      if (same && Math.abs(same.y - a.y) < 1e-6) continue;
      const p = { x: a.x, z: a.z, y: a.y };
      let ok = true;
      for (let k = 1; k <= 4; k++) {
        p.x += (tx - p.x) / (5 - k);
        p.z += (tz - p.z) / (5 - k);
        push(p, nearAt(p.x, p.z));
        const y = G(p.x, p.z, p.y);
        const water = campus.waterAt(p.x, p.z);
        if (Math.abs(y - p.y) > 0.46 || (water !== null && y < water)) {
          ok = false;
          break;
        }
        p.y = y;
      }
      if (!ok || Math.hypot(p.x - tx, p.z - tz) > 0.12) continue;
      const k = keyOf(p.x, p.z, p.y);
      if (seen.has(k)) continue;
      const b = { x: tx, z: tz, y: p.y };
      seen.set(k, b);
      queue.push(b);
    }
  }
  if (Object.keys(campus.swings).length !== 2 || ropes.size) kept.push(`rope crossings unavailable: ${[...ropes].map(s => s.id)}`);
  const reached = [...seen.values()];
  const byCell = new Map();
  for (const r of reached) {
    const k = `${Math.floor(r.x / CELL)},${Math.floor(r.z / CELL)}`;
    if (!byCell.has(k)) byCell.set(k, []);
    byCell.get(k).push(r);
  }
  const reach = (x, z, y, r) => {
    for (let i = Math.floor((x - r) / CELL); i <= Math.floor((x + r) / CELL); i++) {
      for (let j = Math.floor((z - r) / CELL); j <= Math.floor((z + r) / CELL); j++) {
        for (const q of byCell.get(`${i},${j}`) ?? []) if (Math.hypot(q.x - x, q.z - z) <= r && Math.abs(q.y - y) < 1.2) return true;
      }
    }
    return false;
  };
  let n = 0;
  const lost = [];
  const check = (what, x, z, y, r) => {
    n++;
    if (!reach(x, z, y, r)) lost.push(`${what} at (${x.toFixed(1)}, ${y.toFixed(1)}, ${z.toFixed(1)})`);
  };
  const wet = (x, z, y) => {
    const w = campus.waterAt(x, z);
    return w !== null && w > y;
  };
  for (const s of campus.spots) if (!wet(s.x, s.z, s.y)) check(`spot ${s.id}`, s.x, s.z, s.y ?? 0, s.radius ?? 1);
  for (const [id, c] of Object.entries(campus.classrooms)) for (const st of c.stations ?? []) check(`station ${id}:${st.index}`, st.x, st.z, st.y ?? c.y, 0.9);
  for (const [id, h] of Object.entries(campus.halls)) check(`the door of ${id}`, h.door.x, h.door.z, h.door.y, 1.0);
  for (const [id, a] of Object.entries(campus.arrivals)) check(`the arrival ${id}`, a.x, a.z, a.y, 0.9);
  for (const [id, p] of Object.entries(campus.places)) if (!p.water && !wet(p.x, p.z, p.y)) check(`place ${id}`, p.x, p.z, p.y, 0.9);
  console.log(`reachable from the gate: ${reached.length} cells flooded in ${Date.now() - t2} ms; ${n - lost.length} of ${n} spots, stations, doors, consoles and places reached`);
  for (const l of lost) kept.push(`not reached from the gate: ${l}`);
}

console.log(kept.length ? `PROBLEMS (${kept.length}):\n  ${kept.slice(0, 120).join('\n  ')}` : 'all good');
process.exitCode = kept.length ? 1 : 0;
