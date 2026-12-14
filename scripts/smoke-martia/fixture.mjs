// MARTIA'S SMOKE SCENARIO `fixture` — the worked example of a scenario file (the lead's ruling R7). The runner,
// scripts/smoke-martia.mjs, loads every *.mjs of this folder; its head comment is the HOW-TO (the shape of a
// file, every helper of `t`, the rules). This file is the LEAD's; a district writes only its own beside it.
//
//   node scripts/smoke-martia.mjs fixture      (after a build: see the runner's head for this machine's recipe)
//
// WHAT IT CHECKS: ?smoke=1&martia=fixture builds the bench's FIXTURE (src/scene/martia/fixture.js) at boot through
// the city's own lazy chunk, with main.js's hooks live. It awaits __game.martia.ready; checks the handle's and
// the glue's shape (the six districts under their ids, the city quiet, its colliders in the world's list, its
// four kinds of spot, its map in the scene); walks him through the fixture's doorway into its room and NOT through
// the wall beside it (his place set, the walk stepped by hand inside one evaluate); presses E at a spot and sees
// its district answer and no panel open; finds E his own again outside the walls; and — the runner's part —
// asserts no page error and no console error. It leaves scripts/bench/smoke-martia-fixture.png under the folder
// it was run from.
//
// A scenario file imports NOTHING from the runner: all it needs is the `t` it is handed.

async function fixture(t) {
  const { g, want, until, wait, page } = t;
  await t.load('martia=fixture');
  want(await until(() => !!window.__game?.martia), 'the game never published __game.martia');
  const alive = await g(() => Promise.race([window.__game.martia.ready.then(() => true), new Promise((r) => setTimeout(() => r(false), 60000))]));
  if (!want(alive, '__game.martia.ready never settled (the fixture, or the glue, was not built)')) return;

  // the handle's and the glue's shape
  const shape = await g(() => {
    const m = window.__game.martia;
    const city = m.city;
    const world = window.__game.colliders;
    const HANDLE = { root: 'object', plan: 'object', holds: 'function', gap: 'function', colliders: 'object', sight: 'function', roomAt: 'function', sites: 'object', marks: 'object', spots: 'object', furnishAll: 'function', setNight: 'function', update: 'function', stats: 'function' };
    const GLUE = ['nearest', 'interact', 'update', 'frame', 'busy', 'holdsKeys', 'abortAll', 'setClock'];
    const DISTRICTS = ['smith', 'dining', 'club', 'contest', 'race', 'stalls'];
    const tail = world.slice(world.length - city.colliders.length);
    return {
      handle: Object.entries(HANDLE).filter(([k, type]) => typeof city?.[k] !== type).map(([k]) => k),
      glue: GLUE.filter((k) => typeof m[k] !== 'function'),
      id: m.id,
      districts: DISTRICTS.filter((id) => !m.districts?.[id] || m[id] !== m.districts[id]),
      fixture: city.stats().fixture === true,
      quiet: m.ctx.quiet,
      // (a door opened since the load would stand after them: the city's are looked for as one run)
      appended: city.colliders.length > 0 && (tail.every((c, i) => c === city.colliders[i]) || city.colliders.every((c) => world.includes(c))),
      spots: city.spots.map((s) => s.kind).sort().join(),
      inScene: !!window.__game.scene.getObjectByName('martia-map'),
    };
  });
  want(shape.handle.length === 0, `the handle lacks ${shape.handle}`);
  want(shape.glue.length === 0 && shape.id === 'martia', `the glue lacks ${shape.glue}`);
  want(shape.districts.length === 0, `the glue has not the districts ${shape.districts} under their ids`);
  want(shape.fixture, 'what was built is not the fixture');
  want(shape.quiet === true, 'the city is not quiet under ?smoke=');
  want(shape.appended, 'the fixture’s colliders are not in the world’s list');
  want(shape.spots === 'door,panel,sit,talk', `the fixture’s spots are of the kinds ${shape.spots}`);
  want(shape.inScene, 'the fixture is not in the scene');

  // through the doorway on foot, stepped by hand; and not through the wall beside it
  const walk = await g(() => {
    const G = window.__game;
    const city = G.martia.city;
    const door = city.marks['fixture.door']; // before the doorway, looking through it
    const room = city.rooms.find((r) => r.id === 'fixture-room');
    const fwd = { x: Math.sin(door.facing), z: Math.cos(door.facing) };
    const side = { x: Math.cos(door.facing), z: -Math.sin(door.facing) };
    const p = G.player;
    const go = (from, to) => {
      p.respawn(from.x, from.z);
      let arrived = false;
      p.walkRoute([to], () => (arrived = true));
      let through = null; // the first room he is told to be in
      for (let i = 0; i < 600 && !arrived; i++) {
        p.update(1 / 60, 0, G.colliders);
        through ??= city.roomAt(p.pos.x, p.pos.y, p.pos.z)?.id ?? null;
      }
      p.route = null;
      return { arrived, through, at: city.roomAt(p.pos.x, p.pos.y, p.pos.z)?.id ?? null, moved: Math.hypot(p.pos.x - from.x, p.pos.z - from.z) };
    };
    // a point of the room on the doorway's own line, 2.9 on from the door mark (map (5.5, −28)), clear of the ring
    // zone inside it (the integration, 2026-12-14, as the contract bench was mended: the room's middle, map (7, −28),
    // lies exactly on that zone's edge z −28, and LAND's flat ground tipped the float — the check is unchanged)
    const inside = { x: door.x + fwd.x * 2.9, z: door.z + fwd.z * 2.9 };
    const byDoor = go(door, inside);
    // 1.6 along the wall from the doorway's middle (it is 1.4 wide), then straight at the room
    const aside = { x: door.x + side.x * 1.6, z: door.z + side.z * 1.6 };
    const atWall = go(aside, { x: aside.x + fwd.x * 3, z: aside.z + fwd.z * 3 });
    return { byDoor, atWall, lintel: city.doorways[0]?.lintel && { y0: city.doorways[0].lintel.y0, y1: city.doorways[0].lintel.y1 } };
  });
  want(walk.byDoor.arrived && walk.byDoor.at === 'fixture-room', `he did not walk through the fixture’s doorway into its room: ${JSON.stringify(walk.byDoor)}`);
  want(!walk.atWall.arrived && walk.atWall.at === null && walk.atWall.through === null, `he walked through the wall beside the doorway: ${JSON.stringify(walk.atWall)}`);
  want(walk.lintel?.y0 === 2.2 && walk.lintel?.y1 === 6, `the doorway’s lintel is ${JSON.stringify(walk.lintel)}`);

  // E at a spot: offered by its own words, answered by its district — and nothing else opens
  await g(() => {
    const G = window.__game;
    const spot = G.martia.city.spots.find((s) => s.kind === 'talk');
    const d = G.martia.districts[spot.district];
    window.__martiaE = [];
    d.interact = (s) => (window.__martiaE.push(s.id), true);
    G.player.respawn(spot.x + 0.3, spot.z);
    G.player.setEnabled(true);
  });
  const offered = await t.prompt();
  const label = await g(() => window.__game.martia.city.spots.find((s) => s.kind === 'talk').label);
  want(offered.includes(label), `the prompt at the spot says “${offered}”, not “${label}”`);
  await page.keyboard.press('KeyE');
  want(await until(() => window.__martiaE.length === 1, null, 5000), 'E at the spot did not reach its district');
  await wait(300);
  const afterE = await g(() => ({ answered: window.__martiaE.join(), panel: window.__game.openPanelId(), talk: document.body.classList.contains('talking') }));
  want(afterE.answered === 'keeper' && afterE.panel === null, `E at the spot: answered ${afterE.answered}, the panel ${afterE.panel} open`);

  // outside the walls nothing of Martia answers: E is the world's again
  const outside = await g(() => {
    const G = window.__game;
    const spawn = G.realm.FOREGATE.spawn;
    G.player.respawn(spawn.x, spawn.z);
    return { nearest: G.martia.nearest(), holds: G.martia.city.holds(spawn.x, spawn.z), busy: G.martia.busy(), keys: G.martia.holdsKeys() };
  });
  want(outside.nearest === null && outside.holds === false && outside.busy === false && outside.keys === false, `outside the walls Martia still answers: ${JSON.stringify(outside)}`);
  await wait(400);
  await page.screenshot({ path: 'scripts/bench/smoke-martia-fixture.png' });
}

export const scenarios = { fixture };
