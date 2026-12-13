// The Scriptorium (the Hall of English) built in plain node: a dev tool, not the game.
//   node scripts/bench/enghall-node.mjs            build the hall on a stand-in pad (the land at 3.0), report
//                                                 what it holds, and walk it: from outside the door to every
//                                                 desk and every professor, on both floors; then build the
//                                                 Library under the Falls and walk from both its doors to
//                                                 every shelf (the English bay's ten among them)
//   node scripts/bench/enghall-node.mjs twenty     the same, with the catalogue's CLASSES made all twenty
//                                                 (cs101 … cs303 and eng101 … eng303), as it will be once
//                                                 the English classes are written in: the library must build
//                                                 and name every shelf from either
// The few canvas-drawn textures want a DOM; a stub that swallows every call is enough
// (CLAUDE.md, "The whole world builds in plain node").
const swallow = new Proxy(function () {}, { get: (t, k) => (k === Symbol.toPrimitive ? () => 0 : swallow), apply: () => swallow, construct: () => swallow });
const canvas = { width: 64, height: 64, getContext: () => swallow, style: {}, addEventListener() {} };
globalThis.document = { createElement: () => ({ ...canvas }), createElementNS: () => ({ ...canvas }) };
globalThis.window = globalThis;
globalThis.self = globalThis;
if (!globalThis.performance) globalThis.performance = { now: () => Date.now() };

// the stand-in for the catalogue with all twenty classes, put in before anything reads it
const TWENTY = process.argv.includes('twenty');
if (TWENTY) {
  const { CLASSES } = await import('../../src/school/catalogue.js');
  const eng = [
    ['eng101', 'Writing Clearly', 'basic', 'marsh'], ['eng102', 'The Essay', 'basic', 'abara'], ['eng103', 'Reading Closely', 'basic', 'marsh'],
    ['eng104', 'Grammar That Matters', 'basic', 'abara'], ['eng201', 'Research & Argument', 'intermediate', 'vale'], ['eng202', 'Writing for Work', 'intermediate', 'vale'],
    ['eng203', 'Creative Writing', 'intermediate', 'vale'], ['eng301', 'Rhetoric & Persuasion', 'advanced', 'thorne'], ['eng302', 'Great Works', 'advanced', 'thorne'],
    ['eng303', 'Capstone: Your Portfolio', 'advanced', 'thorne'],
  ];
  for (const [id, title, level, room] of eng) CLASSES.push({ id, lessons: 5, code: `ENG ${id.slice(3)}`, title, level, room, needs: [], blurb: '', learn: [], world: '' });
  console.log(`CLASSES made twenty: ${CLASSES.map((c) => c.id).join(' ')}`);
}

const { buildEnglishHall, SCRIPTORIUM: S } = await import('../../src/scene/campus/enghall.js');
const { buildHall } = await import('../../src/scene/campus/cshall.js');
const { buildLibrary, LIBRARY } = await import('../../src/scene/campus/library.js');
const { LIBRARY_ANNEX } = await import('../../src/scene/campus/terrain.js');
const { createFloors, reaches } = await import('../../src/scene/floors.js');

const problems = [];
const say = (ok, what) => {
  if (!ok) problems.push(what);
};
const count = (group) => {
  let tris = 0;
  let meshes = 0;
  group.traverse((o) => {
    if (o.isMesh && o.geometry) {
      meshes++;
      const g = o.geometry;
      tris += g.index ? g.index.count / 3 : g.attributes.position.count / 3;
    }
  });
  return `meshes ${meshes}, triangles ${Math.round(tris)}`;
};

// ---------- walking: a breadth-first search over a grid, a man of radius 0.35 ----------
// From a cell at height y a step to its neighbour finds the ground there from y
// (floors.js); a rise of more than a step, or a fall, is no way. A cell is open
// when no collider his body reaches (floors.js reaches) is within his girth.
const RADIUS = 0.35;
const STEP = 0.45;
const CELL = 0.12;
function walker({ colliders, groundAt, x0, x1, z0, z1 }) {
  const NX = Math.round((x1 - x0) / CELL);
  const NZ = Math.round((z1 - z0) / CELL);
  const cx = (i) => x0 + i * CELL;
  const cz = (k) => z0 + k * CELL;
  const blocked = (x, z, y) => {
    for (const c of colliders) {
      if (!reaches(c, y)) continue;
      if (c.r !== undefined) {
        if (Math.hypot(x - c.x, z - c.z) < c.r + RADIUS - 1e-6) return true;
      } else if (x > c.minX - RADIUS + 1e-6 && x < c.maxX + RADIUS - 1e-6 && z > c.minZ - RADIUS + 1e-6 && z < c.maxZ + RADIUS - 1e-6) return true;
    }
    return false;
  };
  const key = (i, k, y) => `${i},${k},${Math.round(y * 20)}`;
  return function search(fx, fz, fy) {
    const seen = new Set();
    const i0 = Math.round((fx - x0) / CELL);
    const k0 = Math.round((fz - z0) / CELL);
    const y0 = groundAt(cx(i0), cz(k0), fy + 0.3);
    if (blocked(cx(i0), cz(k0), y0)) throw new Error(`the start (${fx}, ${fz}) is inside a collider`);
    const cells = [[i0, k0, y0]];
    seen.add(key(i0, k0, y0));
    let worstRise = 0;
    for (let q = 0; q < cells.length; q++) {
      const [i, k, y] = cells[q];
      for (const [di, dk] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]) {
        const ni = i + di;
        const nk = k + dk;
        if (ni < 0 || nk < 0 || ni > NX || nk > NZ) continue;
        const x = cx(ni);
        const z = cz(nk);
        const ny = groundAt(x, z, y);
        if (ny - y > STEP || y - ny > STEP) continue;
        const kk = key(ni, nk, ny);
        if (seen.has(kk)) continue;
        if (blocked(x, z, ny)) continue;
        if (ny - y > worstRise) worstRise = ny - y;
        seen.add(kk);
        cells.push([ni, nk, ny]);
      }
    }
    const nearest = (x, z, y) => {
      let best = Infinity;
      for (const [i, k, cy] of cells) {
        if (Math.abs(cy - y) > 0.05) continue;
        const d = Math.hypot(cx(i) - x, cz(k) - z);
        if (d < best) best = d;
      }
      return best;
    };
    return { cells: cells.map(([i, k, y]) => [cx(i), cz(k), y]), worstRise, nearest };
  };
}

// ======================= the Scriptorium =======================
const t0 = Date.now();
const LAND = S.ground;
const floors = createFloors(() => LAND);
const hall = buildEnglishHall({ floors });
console.log(`the Scriptorium built in ${Date.now() - t0} ms: ${hall.colliders.length} colliders, ${hall.boxes.length} boxes, ${hall.spots.length} spots, ${hall.rooms.length} rooms, ${hall.lights.length} lights, ${hall.vines.length} vine strands; ${count(hall.group)}`);

// ---------- the classrooms' shape, against the Hall of Computer Science's ----------
{
  const cs = buildHall({ floors: createFloors(() => 0) });
  const want = Object.values(cs.classrooms)[0];
  const ids = ['marsh', 'abara', 'vale', 'thorne'];
  say(JSON.stringify(Object.keys(hall.classrooms).sort()) === JSON.stringify([...ids].sort()), `classroom ids ${Object.keys(hall.classrooms)}`);
  for (const id of ids) {
    const c = hall.classrooms[id];
    if (!c) continue;
    // (the Commons, 2026-12-03: cshall's rooms carry their lamp, hall and people; the Scriptorium's keep their own
    // light, and campus.js names their hall — so those four are left out of the comparison)
    const own = (o) => Object.keys(o).filter((k) => !['lamp', 'hall', 'people', 'light'].includes(k)).sort();
    say(JSON.stringify(own(c)) === JSON.stringify(own(want)), `classroom ${id} keys ${Object.keys(c)} — cshall's ${Object.keys(want)}`);
    for (const k of own(want)) say(typeof c[k] === typeof want[k], `classroom ${id}.${k} is ${typeof c[k]}, cshall's ${typeof want[k]}`);
    say(c.seats.length === 6, `${id}: ${c.seats.length} seats`);
    say(c.id === id && typeof c.name === 'string' && c.name.length > 3, `${id}: name ${c.name}`);
    say(c.y === (c.floor ? S.floor1 : S.floor0), `${id}: y ${c.y} on floor ${c.floor}`);
    say(c.z0 < c.mid && c.mid < c.z1, `${id}: z0 ${c.z0} mid ${c.mid} z1 ${c.z1}`);
    say(c.board && c.board.group && typeof c.board.write === 'function', `${id}: no board`);
    say(c.light && c.light.isPointLight, `${id}: no light`);
    for (const k of ['x', 'y', 'z', 'facing']) say(typeof c.teacher[k] === 'number', `${id}: teacher.${k}`);
    for (const s of c.seats) for (const k of ['x', 'y', 'z', 'facing']) say(typeof s[k] === 'number', `${id}: seat.${k}`);
    // the board is before the class: a seated student looks along +x to it (main.js turns the eye that way)
    say(c.board.group.position.x > Math.max(...c.seats.map((s) => s.x)), `${id}: the board is not in front of the desks`);
    say(c.seats.every((s) => Math.abs(s.facing - Math.PI / 2) < 1e-9), `${id}: a seat not facing +x`);
    say(Math.abs(c.board.group.position.z - c.mid) < 0.01, `${id}: the board is not at the room's middle`);
  }
  console.log(`classrooms: ${ids.map((id) => `${id} "${hall.classrooms[id]?.name}" floor ${hall.classrooms[id]?.floor} z ${hall.classrooms[id]?.z0.toFixed(1)}..${hall.classrooms[id]?.z1.toFixed(1)}`).join(' · ')}`);
}

// ---------- spots ----------
say(hall.spots.filter((s) => s.kind === 'desk').length === 24, `${hall.spots.length} desk spots`);
for (const s of hall.spots) {
  say(/^desk:(marsh|abara|vale|thorne):[0-5]$/.test(s.id), `odd spot id ${s.id}`);
  say(s.label === 'sit at a desk' && s.radius === 0.75 && typeof s.seat === 'number' && s.room, `spot ${s.id} shape`);
  const seat = hall.classrooms[s.room].seats[s.seat];
  say(Math.abs(seat.x - s.x) < 1e-9 && Math.abs(seat.z - s.z) < 1e-9, `spot ${s.id} not at its seat`);
}
say(new Set(hall.spots.map((s) => s.id)).size === hall.spots.length, 'two spots share an id');
// the footprint: nothing solid outside it but the step and what hangs off the walls
for (const c of hall.colliders) {
  const [minX, maxX, minZ, maxZ] = c.r !== undefined ? [c.x - c.r, c.x + c.r, c.z - c.r, c.z + c.r] : [c.minX, c.maxX, c.minZ, c.maxZ];
  say(minX >= S.x0 - 0.01 && maxX <= S.x1 + 0.01 && minZ >= S.z0 - 0.01 && maxZ <= S.z1 + 0.01, `a collider outside the footprint: ${JSON.stringify(c)}`);
}

// ---------- the ground under everything that stands ----------
const G = floors.groundAt;
const at = (x, z, y) => G(x, z, y + 0.3);
for (const c of Object.values(hall.classrooms)) {
  for (const [i, s] of c.seats.entries()) say(Math.abs(at(s.x, s.z, s.y) - c.y) < 0.01, `${c.id} seat ${i}: ground ${at(s.x, s.z, s.y)} — the floor is ${c.y}`);
  const t = c.teacher;
  say(Math.abs(at(t.x, t.z, t.y) - c.y) < 0.01, `${c.id} teacher: ground ${at(t.x, t.z, t.y)}`);
}
say(Math.abs(G(S.x1 - 0.3, -1, S.floor0) - S.floor0) < 0.01, `the doorway's floor is ${G(S.x1 - 0.3, -1, S.floor0)}`);
say(Math.abs(G(S.x1 + 2.2, -1, LAND) - LAND) < 0.01, 'the ground before the door');
for (const [id, p] of Object.entries(hall.places)) say(Math.abs(at(p.x, p.z, p.y) - p.y) < 0.01, `place ${id}: ground ${at(p.x, p.z, p.y)}, its y ${p.y}`);

// ---------- the walk, from outside the door ----------
{
  const t1 = Date.now();
  const walk = walker({ colliders: hall.colliders, groundAt: G, x0: S.x0 - 2.5, x1: S.x1 + 3.5, z0: S.z0 - 2.5, z1: S.z1 + 2.5 })(-24.0, -1.0, LAND);
  console.log(`walked ${walk.cells.length} cells from the door in ${Date.now() - t1} ms; the worst rise of a step ${walk.worstRise.toFixed(3)}`);
  for (const s of hall.spots) {
    const d = walk.nearest(s.x, s.z, s.y);
    say(d <= s.radius * 0.9, `${s.id}: he comes no nearer than ${d.toFixed(2)} (its reach ${s.radius})`);
  }
  for (const c of Object.values(hall.classrooms)) {
    // campus.js offers the professor at (x − 0.6, z), within 1.8
    const t = c.teacher;
    const d = walk.nearest(t.x - 0.6, t.z, t.y);
    say(d <= 1.6, `${c.id}'s professor: he comes no nearer than ${d.toFixed(2)}`);
    console.log(`  ${c.id.padEnd(7)} ${c.name.padEnd(16)} floor ${c.floor}  desks ${c.seats.map((s) => walk.nearest(s.x, s.z, s.y).toFixed(2)).join(' ')}  professor ${d.toFixed(2)}`);
  }
  for (const [id, p] of Object.entries(hall.places)) say(walk.nearest(p.x, p.z, p.y) < 0.2, `place ${id} cannot be walked to`);
  const up = walk.cells.filter(([, , y]) => Math.abs(y - S.floor1) < 0.05);
  say(up.length > 1000, `only ${up.length} cells upstairs were reached`);
  // nothing reached that should not be: above the upstairs floor, under the stair, between the land and the floor
  for (const [x, z, y] of walk.cells) {
    if (y > S.floor1 + 0.05) problems.push(`he stood at (${x.toFixed(2)}, ${y.toFixed(2)}, ${z.toFixed(2)}): above the upstairs floor`);
    if (x > S.x0 && x < S.x1 && z > S.z0 && z < S.z1 && y < S.floor0 - 0.05 && y > LAND + 0.01) problems.push(`he stood between the land and the floor at (${x.toFixed(2)}, ${z.toFixed(2)})`);
    if (x > -36.3 && x < -29.6 && z > 0.8 && z < 3.0 && Math.abs(y - S.floor0) < 0.05) problems.push(`he stood under the stair at (${x.toFixed(2)}, ${z.toFixed(2)})`);
  }
  const inside = walk.cells.filter(([x, z]) => x > S.x0 && x < S.x1 && z > S.z0 && z < S.z1).length;
  console.log(`cells inside ${inside}, upstairs ${up.length}`);
}

// ======================= the Library under the Falls =======================
{
  const L = LIBRARY;
  const t2 = Date.now();
  const lf = createFloors((x, z) => (z > -44 && z < -36 && x > -27 && x < -13 ? -0.4 : 0.05)); // the bench's land: the pool under the falls
  const lib = buildLibrary({ floors: lf });
  console.log(`\nthe library built in ${Date.now() - t2} ms: ${lib.colliders.length} colliders, ${lib.spots.length} spots; ${count(lib.group)}`);
  // the library's stream of chance (makeRng(1838)) draws what it always drew: every book of the hall is the book it
  // was (its count, places and colours, as weighed sums — the Quiet Rooms' door was cut in the hall's east rock with
  // its skipped draws burned, and the wing draws from a stream of its own). Change this only for a change of the
  // hall's books meant as one.
  {
    const books = lib.group.getObjectByName('library-books');
    const p = books?.geometry.attributes.position.array ?? [];
    const c = books?.geometry.attributes.color?.array ?? [];
    let sp = 0;
    let sc = 0;
    for (let i = 0; i < p.length; i++) sp += p[i] * ((i % 7) + 1);
    for (let i = 0; i < c.length; i++) sc += c[i] * ((i % 5) + 1);
    say(p.length / 3 === 191058 && Math.abs(sp + 58887424.367) < 1 && Math.abs(sc - 473587.9401) < 0.05, `the hall's books are not the books they were (${p.length / 3} vertices, weighed ${sp.toFixed(3)} / ${sc.toFixed(4)}): the library's stream of chance has been re-rolled`);
  }
  const shelves = lib.spots.filter((s) => s.kind === 'shelf');
  // (Highstrand Commons, 2026-12-03: a shelf is a hall's — `hall:<hall id>`, its spot shelf:<hall id>:<k> — the old
  // CS bay holds Mathematics & Physics, the Graduate College, the Alembic, the Agora and the Herald House, the old SE bay
  // the Atheneum and the Theater, the English bay English; and a card catalogue for the whole Commons)
  const want = [
    ...['math', 'math', 'grad', 'alembic', 'alembic', 'alembic', 'agora', 'agora', 'herald', 'herald'].map((h) => `hall:${h}`),
    ...Array(10).fill('hall:en'), 'further', 'campus:commons',
    ...['atheneum', 'atheneum', 'atheneum', 'theater', 'theater', 'theater'].map((h) => `hall:${h}`),
  ];
  say(JSON.stringify(shelves.map((s) => s.shelf).sort()) === JSON.stringify([...want].sort()), `the library's shelves: ${shelves.map((s) => s.shelf).join(' ')}`);
  say(new Set(lib.spots.map((s) => s.id)).size === lib.spots.length, 'two library spots share an id');
  for (const s of shelves) {
    const h = s.shelf.startsWith('hall:') ? s.shelf.slice(5) : null;
    const idOk = h ? new RegExp(`^shelf:${h}:\\d+$`).test(s.id) : s.id === (s.shelf === 'campus:commons' ? 'shelf:campus' : `shelf:${s.shelf}`);
    say(idOk && s.kind === 'shelf' && typeof s.label === 'string' && s.radius > 0, `shelf spot ${s.id} shape`);
    if (h === 'en') say(/^browse the shelves — English \(ENG \d{3}\)$/.test(s.label), `${s.id}'s label: ${s.label}`);
    if (h === 'en' || h === 'atheneum' || h === 'theater') {
      say(s.y === L.gallery && Math.abs(lf.groundAt(s.x, s.z, s.y + 0.3) - L.gallery) < 0.01, `${s.id} does not stand on the gallery`);
    }
  }
  // two shelves' reaches should not overlap so far that the nearer one is a toss-up
  for (const a of shelves) for (const b of shelves) if (a !== b && a.y === b.y && Math.hypot(a.x - b.x, a.z - b.z) < 1.5) problems.push(`${a.id} and ${b.id} stand ${Math.hypot(a.x - b.x, a.z - b.z).toFixed(2)} apart`);
  // (the walks' ground reaches over the Quiet Rooms too, the library's closed-off wing east of the hall)
  const AN = LIBRARY_ANNEX;
  const box = { colliders: lib.colliders, groundAt: lf.groundAt, x0: L.x0 - 1, x1: Math.max(L.x1, AN.x1) + 1, z0: Math.min(L.z0, AN.z0) - 1, z1: L.z1 + 3 };
  // ---- the Quiet Rooms: what is behind each of their doors ----
  // (lib.doors' swings stand on the library's own lists here: the campus is not there to hand it its own)
  const doors = Object.fromEntries((lib.doors ?? []).map((d) => [d.id, d.swing]));
  say(Object.keys(doors).sort().join(' ') === 'quiet-door study-door:0 study-door:1', `the library's doors: ${Object.keys(doors).join(' ')}`);
  const far = { x: 200, y: 0, z: 200 };
  const setDoors = (open) => {
    for (const [id, sw] of Object.entries(doors)) {
      if (open.includes(id)) sw.open();
      else sw.close(far);
      sw.update(2, far);
      say(sw.isOpen() === open.includes(id) && sw.solid() === !open.includes(id), `door ${id} would not ${open.includes(id) ? 'open' : 'shut'}`);
    }
  };
  const annexSpot = (s) => s.x > AN.x0 - 1.5 && s.z > AN.z0 && s.z < AN.z1;
  const behind = { hall: new Set(), passage: new Set(), study: new Set() }; // where each of the wing's spots is offered from
  for (const s of lib.spots.filter(annexSpot)) {
    if (s.id === 'quiet-door') behind.hall.add(s.id);
    else if (/^(whiteboard|study-seat):/.test(s.id)) behind.study.add(s.id);
    else behind.passage.add(s.id);
    say(Math.abs(lf.groundAt(s.x, s.z, s.y + 0.3) - s.y) < 0.01 && s.y === L.floor, `${s.id} does not stand on the wing's floor`);
    if (s.room) say(lib.rooms.find((r) => s.x > r.minX && s.x < r.maxX && s.z > r.minZ && s.z < r.maxZ && s.y >= r.minY && s.y < r.maxY)?.id === s.room, `${s.id} is not in its room ${s.room}`);
  }
  say(behind.study.size === 4 && behind.passage.size === 5, `the wing's spots: ${[...behind.passage, ...behind.study].join(' ')}`);
  for (const [id, p] of Object.entries(lib.places ?? {})) say(Math.abs(lf.groundAt(p.x, p.z, p.y + 0.3) - p.y) < 0.01, `the place ${id} is not on its floor`);
  const reachedFrom = (walk) => (s) => walk.nearest(s.x, s.z, s.y) <= (s.radius ?? 1) * 0.9;
  const cases = [
    ['every door shut', [], ['hall']],
    ['only the hall\'s door open', ['quiet-door'], ['hall', 'passage']],
    ['every door open', ['quiet-door', 'study-door:0', 'study-door:1'], ['hall', 'passage', 'study']],
  ];
  for (const [what, open, sides] of cases) {
    setDoors(open);
    for (const [door, sx] of [['the water gate', (L.water.x0 + L.water.x1) / 2], ['the dry door', (L.dry.x0 + L.dry.x1) / 2]]) {
      const walk = walker(box)(sx, L.z1 + 1.5, 0.05);
      const ok = reachedFrom(walk);
      const lost = lib.spots.filter((s) => !annexSpot(s) || sides.some((k) => behind[k].has(s.id))).filter((s) => !ok(s));
      const leaks = lib.spots.filter((s) => annexSpot(s) && !sides.some((k) => behind[k].has(s.id))).filter(ok);
      say(!lost.length, `${what}: from ${door} he cannot reach ${lost.map((s) => `${s.id} ${walk.nearest(s.x, s.z, s.y).toFixed(2)}`).join(', ')}`);
      say(!leaks.length, `${what}: from ${door} he reaches what is behind a shut door: ${leaks.map((s) => s.id).join(', ')}`);
      if (open.length === 3) {
        const lostPlaces = Object.entries(lib.places ?? {}).filter(([, p]) => walk.nearest(p.x, p.z, p.y) > 0.5);
        say(!lostPlaces.length, `from ${door} he cannot reach the places ${lostPlaces.map(([id]) => id).join(', ')}`);
        const bay = (re) => shelves.filter((s) => re.test(s.shelf)).map((s) => `${s.id.slice(6)} ${walk.nearest(s.x, s.z, s.y).toFixed(2)}`).join(' · ');
        const wing = lib.spots.filter(annexSpot).map((s) => `${s.id} ${walk.nearest(s.x, s.z, s.y).toFixed(2)}`).join(' · ');
        console.log(`  from ${door}: ${walk.cells.length} cells, worst rise ${walk.worstRise.toFixed(3)}; the English bay ${bay(/^hall:en$/)}; the north bay ${bay(/^hall:(atheneum|theater)$/)}`);
        console.log(`    the Quiet Rooms: ${wing}`);
      } else console.log(`  ${what}, from ${door}: ${walk.cells.length} cells; nothing behind a shut door reached`);
    }
  }
  setDoors([]);
}

if (problems.length) {
  console.log(`\n${problems.length} problem(s):`);
  for (const p of problems.slice(0, 80)) console.log('  ✗ ' + p);
  process.exitCode = 1;
} else console.log(`\nall good${TWENTY ? ' (with twenty classes)' : ''}`);
