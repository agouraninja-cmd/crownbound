// Legacy college locations now share one Highstrand scene. Check arrivals,
// save recovery, body attachment and renderer allocations on repeated visits.
//   npx vite build --outDir <dir> --emptyOutDir
//   SMOKE_BROWSER=/opt/pw-browsers/chromium BENCH_OUT=<dir> BENCH_PORT=5243 node scripts/bench/peaks-cycle.mjs
import { RING } from '../../src/school/catalogue/university.js';
import { spawn } from 'node:child_process';
import puppeteer from 'puppeteer-core';

const PORT = Number(process.env.BENCH_PORT) || 5243;
const OUT = process.env.BENCH_OUT ? ['--outDir', process.env.BENCH_OUT] : [];
const server = spawn('npx', ['vite', 'preview', '--port', String(PORT), '--strictPort', ...OUT], { stdio: 'ignore', detached: true });
const kill = () => {
  try {
    process.kill(-server.pid, 'SIGTERM');
  } catch {}
};
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const problems = [];
const want = (ok, what) => {
  if (!ok) problems.push(what);
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${what}`);
};

let browser;
try {
  for (let i = 0; i < 80; i++) {
    try {
      if ((await fetch(`http://localhost:${PORT}/`)).ok) break;
    } catch {}
    await wait(400);
  }
  browser = await puppeteer.launch({ executablePath: process.env.SMOKE_BROWSER, headless: true, args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--no-sandbox', '--window-size=640,360'], defaultViewport: { width: 640, height: 360 } });
  const page = await browser.newPage();
  // Building a full campus on software WebGL can exceed the default 30 s.
  page.setDefaultNavigationTimeout(300000);
  const errors = [];
  const error = message => { errors.push(message); console.error(message); };
  // Use the local fallback font in an offline build. No external resources
  // are needed to exercise travel and all game assets still load normally.
  await page.setRequestInterception(true);
  page.on('request', req => req.url().startsWith('https://fonts.googleapis.com/')
    ? req.respond({ status: 200, contentType: 'text/css', body: '' })
    : req.continue());
  page.on('console', m => m.type() === 'error' && error(m.text()));
  page.on('pageerror', e => error(e.message));
  await page.evaluateOnNewDocument(() => localStorage.setItem('crownbound_ai', 'off'));
  const ready = () => page.waitForFunction(() => window.__game?.places && !window.__game.places.travelling(),
    { timeout: 300000, polling: 500 });
  const restore = async travel => {
    console.log('Loading save', travel);
    await page.evaluate(travel => {
      const save = { ...window.__game.getState(), travel };
      localStorage.setItem('crownbound_save', JSON.stringify(save));
    }, travel);
    await page.reload({ waitUntil: 'load' });
    await ready();
  };
  const snapshot = () => page.evaluate(async () => {
    // Let the renderer upload what is visible from this college.
    await new Promise(resolve => requestAnimationFrame(resolve));
    const { places, player, renderer, scene, getState } = window.__game;
    const mountain = places.away();
    const college = places.peak();
    const landing = mountain?.arrivals[college === 'commons' ? 'gate' : college];
    return {
      place: places.place(), region: places.region(), college, travel: getState().travel ?? null,
      built: places.builtPeaks(), scene: mountain?.scene.uuid,
      body: player.mesh.group.parent === (mountain?.scene ?? scene),
      peaceful: player.peaceful,
      atLanding: !!landing && player.pos.distanceTo(landing) < 0.3,
      geometries: renderer.info.memory.geometries, textures: renderer.info.memory.textures,
    };
  });
  const checkCollege = (s, id) => {
    const saved = s.travel?.at === 'campus' && (s.travel.peak ?? 'commons') === id;
    want(s.place === 'campus' && s.college === id && s.atLanding && saved && s.peaceful,
      `${id}: arrived at the correct landing, peaceful, location saved`);
    want(s.body && s.built.length === 1 && s.built[0] === 'commons',
      `${id}: one mountain with the player in its scene`);
  };

  await page.goto(`http://localhost:${PORT}/?smoke=1&hour=13&intro=0&flaxwife=in&clerkwife=in&farmer=in&village=in`);
  await ready();
  // Load an old save at a non-Commons college, then visit every legacy id
  // using the game's own arrival path. Compare actual scene identity as
  // well as the cache keys, so a hidden rebuild fails this check.
  await restore({ at: 'campus', peak: 'tech' });
  const first = await snapshot();
  checkCollege(first, 'tech');
  const go = async id => {
    await page.evaluate(id => window.__game.places.enter(id), id);
    return snapshot();
  };
  const laps = [];
  for (let lap = 0; lap < 2; lap++) {
    let last;
    for (const id of RING) {
      last = await go(id);
      checkCollege(last, id);
      want(last.scene === first.scene, `${id}: original campus scene retained`);
    }
    laps.push(last);
  }
  const [a, b] = laps;
  want(b.geometries <= a.geometries * 1.05 + 50, `geometry count settles (${a.geometries} → ${b.geometries})`);
  want(b.textures <= a.textures + 4, `texture count settles (${a.textures} → ${b.textures})`);

  const home = await go('village');
  want(home.body && !home.scene && !home.college && home.region === 'village' && !home.travel && !home.peaceful,
    'the player returns to the village scene with campus travel cleared');
  const again = await go('commons');
  checkCollege(again, 'commons');
  want(again.scene === first.scene, 'returning to university reuses the mountain');

  await restore({ at: 'campus', peak: 'nowhere' });
  const fallback = await snapshot();
  checkCollege(fallback, 'commons');
  want(!fallback.travel?.peak, 'unknown college resolves to the gate and clears the stale id');

  await restore({ at: 'elsewhere' });
  const unknown = await snapshot();
  want(unknown.body && unknown.place === 'village' && !unknown.travel && !unknown.built.length,
    'unknown place starts at home without loading the campus');

  want(errors.length === 0, `no console errors (${errors.slice(0, 5).join(' / ')})`);
} catch (e) {
  problems.push(`harness: ${e.message}`);
  console.error(e);
} finally {
  await browser?.close();
  kill();
}
console.log(problems.length ? `PEAKS CYCLE: ${problems.length} problem(s)` : 'PEAKS CYCLE OK');
process.exit(problems.length ? 1 : 0);
