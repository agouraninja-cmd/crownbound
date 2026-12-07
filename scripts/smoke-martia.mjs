// MARTIA'S SMOKE RUNNER — the city's scenarios in a real (headless) browser, one at a time, in the manner
// of scripts/smoke-ascent.mjs but a runner of its own (scripts/smoke.mjs is not Martia's to edit):
//   npx vite build && node scripts/smoke-martia.mjs fixture
//   node scripts/smoke-martia.mjs --list          the scenarios' names
// A name it does not know is REFUSED: the names are listed and it exits 2, before any browser is opened.
// With no name it runs them all, in order. It serves the build with `vite preview` as smoke.mjs does, and
// reads the same settings: SMOKE_BROWSER (the browser's path), SMOKE_PORT (default 5198 — not smoke.mjs's
// 5199), SMOKE_WAIT (networkidle2 | load), SMOKE_OUT (the build's folder, if not dist).
//
// The scenarios:
//   fixture   ?smoke=1&martia=fixture — the bench's FIXTURE (src/scene/martia/fixture.js) built at boot through
//             the city's own lazy chunk, with main.js's hooks live: it awaits __game.martia.ready, checks the
//             handle's and the glue's shape, walks him through the fixture's doorway (his place set, the
//             walk stepped by hand) and finds the wall beside it solid, presses E at a spot and sees its
//             district answer, finds E his own again outside the walls, and asserts no page error.
// TO ADD ONE: write `async function <name>(t)` below and name it in SCENARIOS. t = { page, load(query),
// g(fn, arg) (page.evaluate), want(ok, what), until(test, arg, ms), wait(ms), prompt(), toasts(), captions() }.
// Every scenario awaits __game.martia.ready, steps by hand inside ONE evaluate wherever a number is
// checked, pins the clock (martia.setClock) where the hour matters, and reads toasts from window.__seen.
// Quiet is the default under ?smoke= (no crowd, no call-outs, no event by the clock): add &martia=live for
// the one scenario that wants the city live.
import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

// (the sky held at one in the afternoon, the village's folk indoors, no opening: smoke.mjs's own DAY)
const DAY = '&hour=13&flaxwife=in&clerkwife=in&thatcher=in&village=in&intro=0';

// ---------- the scenarios ----------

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
    const inside = { x: room.x, z: room.z };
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

const SCENARIOS = { fixture };
export const MARTIA_SCENARIOS = Object.keys(SCENARIOS);

// ---------- the runner ----------

async function main(argv) {
  if (argv.includes('--list')) {
    console.log(MARTIA_SCENARIOS.join('\n'));
    return 0;
  }
  const asked = argv.filter((a) => !a.startsWith('--'));
  const unknown = asked.filter((name) => !MARTIA_SCENARIOS.includes(name));
  if (unknown.length) {
    console.error(`No such scenario: ${unknown.join(', ')}. Martia’s scenarios are: ${MARTIA_SCENARIOS.join(', ')}.`);
    return 2;
  }
  const names = asked.length ? asked : MARTIA_SCENARIOS;

  const BROWSERS = [
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  ];
  const executablePath = process.env.SMOKE_BROWSER || BROWSERS.find(existsSync);
  if (!executablePath) {
    console.error('No Edge/Chrome found for the smoke test (set SMOKE_BROWSER)');
    return 2;
  }
  const { default: puppeteer } = await import('puppeteer-core');
  const PORT = Number(process.env.SMOKE_PORT) || 5198;
  const WAIT = process.env.SMOKE_WAIT || 'networkidle2';
  const WINDOWS = process.platform === 'win32';
  const OUT = process.env.SMOKE_OUT ? ['--outDir', process.env.SMOKE_OUT] : [];
  const server = spawn('npx', ['vite', 'preview', '--port', String(PORT), '--strictPort', ...OUT], { shell: true, stdio: 'ignore', detached: !WINDOWS });
  const killServer = () => {
    if (WINDOWS) return spawn('taskkill', ['/PID', String(server.pid), '/T', '/F'], { stdio: 'ignore' });
    try {
      process.kill(-server.pid, 'SIGTERM');
    } catch {
      // already gone
    }
  };
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const errors = [];
  let browser = null;
  try {
    let up = false;
    for (let i = 0; i < 60 && !up; i++) {
      try {
        up = (await fetch(`http://localhost:${PORT}/`)).ok;
      } catch {
        // not yet
      }
      if (!up) await wait(350);
    }
    if (!up) throw new Error('vite preview never came up');
    browser = await puppeteer.launch({
      executablePath,
      headless: true,
      args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--no-sandbox', '--window-size=1280,800'],
      defaultViewport: { width: 1280, height: 800 },
    });
    for (const name of names) {
      // a page of its own, on a blank save, for each scenario
      const context = await browser.createBrowserContext();
      const page = await context.newPage();
      const before = errors.length;
      page.on('console', (msg) => {
        if (msg.type() === 'error') errors.push(`${name}: console: ${msg.text()}`);
      });
      page.on('pageerror', (err) => errors.push(`${name}: pageerror: ${err.message}`));
      // what came and went on the screen, kept from the page's first instant (smoke.mjs's window.__seen)
      await page.evaluateOnNewDocument(() => {
        const seen = (window.__seen = { toasts: [], captions: [] });
        new MutationObserver((ms) => {
          for (const m of ms) {
            const el = m.target;
            if (el.id === 'toasts') for (const n of m.addedNodes) seen.toasts.push(n.textContent);
            else if (el.id === 'caption' && el.textContent) seen.captions.push(el.textContent);
          }
        }).observe(document, { subtree: true, childList: true });
        localStorage.setItem('crownbound_ai', 'off'); // (no page of the suite reaches the AI)
      });
      const g = (fn, arg) => page.evaluate(fn, arg);
      const t = {
        page,
        g,
        wait,
        want(ok, what) {
          if (!ok) errors.push(`${name}: ${what}`);
          return !!ok;
        },
        async until(test, arg, ms = 30000) {
          const t0 = Date.now();
          while (Date.now() - t0 < ms) {
            if (await g(test, arg)) return true;
            await wait(200);
          }
          return false;
        },
        // ?smoke=1 and the day's own flags, then whatever the scenario adds ('martia=fixture', 'martia=live&test=1' …)
        load: (query = '') => page.goto(`http://localhost:${PORT}/?smoke=1${query ? `&${query}` : ''}${DAY}`, { waitUntil: WAIT, timeout: 120000 }),
        // what the E-prompt says once it says anything (two frames drawn first: a hidden prompt keeps its last words)
        async prompt() {
          await g(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
          for (let i = 0; i < 20; i++) {
            const said = await g(() => {
              const el = document.getElementById('interact-prompt');
              return el.classList.contains('hidden') ? '' : el.textContent;
            });
            if (said) return said;
            await wait(200);
          }
          return '';
        },
        toasts: () => g(() => (window.__seen?.toasts ?? []).join(' | ')),
        captions: () => g(() => (window.__seen?.captions ?? []).join(' | ')),
      };
      try {
        await SCENARIOS[name](t);
      } catch (e) {
        errors.push(`${name}: the scenario itself failed: ${e.message}`);
      }
      console.log(`${errors.length === before ? 'ok  ' : 'FAIL'}  ${name}`);
      await context.close();
    }
  } catch (e) {
    errors.push(`the runner: ${e.message}`);
  } finally {
    await browser?.close().catch(() => {});
    killServer();
  }
  if (errors.length) {
    console.error(`SMOKE FAIL (Martia): ${errors.length} problem${errors.length === 1 ? '' : 's'}\n  · ${errors.join('\n  · ')}`);
    return 1;
  }
  console.log(`SMOKE OK (Martia: ${names.join(', ')})`); // (smoke.mjs's own two words: one thing to look for in every run)
  return 0;
}

// run only when this file is the one asked for (another runner may import MARTIA_SCENARIOS)
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) process.exit(await main(process.argv.slice(2)));
