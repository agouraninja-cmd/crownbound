// The peaks let go and built again (a dev tool, not the game): walks the test world's
// "go" round more peaks than are kept, and checks that at most CONFIG.travel.keepPeaks
// stay built, that the Commons is always one of them once built, that a peak let go is
// emptied (its scene cleared) and comes back whole, that his body is always in the scene
// he is in, that the renderer's count of geometries and textures settles rather than
// climbing lap after lap — and that a save naming a peak that is no more, or a place the
// game does not know, begins him where it should.
//   npx vite build --outDir <dir> --emptyOutDir
//   SMOKE_BROWSER=/opt/pw-browsers/chromium BENCH_OUT=<dir> BENCH_PORT=5243 node scripts/bench/peaks-cycle.mjs
import { spawn } from 'node:child_process';
import puppeteer from 'puppeteer-core';

const PORT = Number(process.env.BENCH_PORT) || 5243;
const OUT = process.env.BENCH_OUT ? ['--outDir', process.env.BENCH_OUT] : [];
const server = spawn('npx', ['vite', 'preview', '--port', String(PORT), '--strictPort', ...OUT], { shell: true, stdio: 'ignore', detached: true });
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

try {
  for (let i = 0; i < 80; i++) {
    try {
      if ((await fetch(`http://localhost:${PORT}/`)).ok) break;
    } catch {}
    await wait(400);
  }
  const browser = await puppeteer.launch({ executablePath: process.env.SMOKE_BROWSER, headless: true, args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--no-sandbox', '--window-size=1000,640'], defaultViewport: { width: 1000, height: 640 } });
  const page = await browser.newPage();
  const errors = [];
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  page.on('pageerror', (e) => errors.push(e.message));
  await page.evaluateOnNewDocument(() => {
    window.__toasts = [];
    new MutationObserver((ms) => {
      for (const m of ms) if (m.target.id === 'toasts') for (const n of m.addedNodes) window.__toasts.push(n.textContent);
    }).observe(document, { subtree: true, childList: true });
    localStorage.setItem('crownbound_ai', 'off');
  });
  const URL = `http://localhost:${PORT}/?smoke=1&hour=13&intro=0&flaxwife=in&clerkwife=in&thatcher=in&village=in`;
  await page.goto(URL, { waitUntil: 'load' });
  await page.waitForFunction(() => window.__game?.places, { timeout: 120000 });
  const g = (fn, arg) => page.evaluate(fn, arg);
  const go = async (id) => {
    const t = Date.now();
    await g((id) => window.__game.places.enter(id).catch((e) => console.error('[bench] enter', id, e?.message)), id);
    await page.waitForFunction((id) => (id === 'village' ? window.__game.places.place() === 'village' : window.__game.places.peak() === id) && !window.__game.places.travelling(), { timeout: 300000, polling: 500 }, id);
    await wait(1200); // (a few frames there)
    const s = await g(() => {
      const P = window.__game.places;
      const a = P.away();
      const R = window.__game.renderer;
      return {
        built: P.builtPeaks(),
        bodyHere: window.__game.player.mesh.group.parent === (a ? a.scene : window.__game.scene),
        geometries: R.info.memory.geometries,
        textures: R.info.memory.textures,
        programs: R.info.programs?.length ?? null,
      };
    });
    console.log(`${id.padEnd(12)} ${String(Math.round((Date.now() - t) / 1000)).padStart(4)} s  built [${s.built.join(', ')}]  geometries ${s.geometries}  textures ${s.textures}  programs ${s.programs}`);
    want(s.bodyHere, `${id}: his body is in the scene he is in`);
    want(s.built.length <= 3, `${id}: at most three peaks built (${s.built.length})`);
    return s;
  };

  // lap one: the Commons first, then four more — the Commons is kept, the rest turn over
  const kept = {};
  for (const id of ['commons', 'tech', 'languages', 'law']) kept[id] = await go(id);
  const techScene = await g(() => window.__game.places.built.tech?.scene ?? null);
  want(kept.law.built.includes('commons') && !kept.law.built.includes('tech'), `the Commons kept, Coppercrown let go (${kept.law.built})`);
  const techGone = await g(() => !window.__game.places.built.tech);
  want(techGone && techScene === null, 'Coppercrown let go of: no longer in `built`');
  // laps: round the same four peaks again, twice; the renderer's counts must settle
  const laps = [];
  for (let lap = 0; lap < 2; lap++) {
    let last = null;
    for (const id of ['tech', 'languages', 'law', 'commons']) last = await go(id);
    laps.push(last);
  }
  console.log('laps (on the Commons):', JSON.stringify(laps.map((l) => ({ g: l.geometries, t: l.textures }))));
  want(laps[1].geometries <= laps[0].geometries * 1.05 + 50, `geometries settle lap to lap (${laps[0].geometries} → ${laps[1].geometries})`);
  want(laps[1].textures <= laps[0].textures + 4, `textures settle lap to lap (${laps[0].textures} → ${laps[1].textures})`);

  // home from the Commons: the village as it was, nothing of the mountain left in hand
  const home = await go('village');
  const village = await g(() => ({ away: window.__game.places.away(), peak: window.__game.places.peak(), region: window.__game.places.region(), travel: window.__game.getState().travel ?? null, peaceful: window.__game.player.peaceful }));
  want(village.away === null && village.peak === null && village.region === 'village' && village.travel === null && !village.peaceful, `home in the village, nothing of the peaks held (${JSON.stringify(village)})`);
  void home;

  // a save naming a peak that is no more: he begins on the Commons, with a word
  await g(() => {
    const s = JSON.parse(localStorage.getItem('crownbound_save'));
    s.travel = { at: 'campus', peak: 'nowhere' };
    localStorage.setItem('crownbound_save', JSON.stringify(s));
  });
  const before = errors.length;
  await page.reload({ waitUntil: 'load' });
  await page.waitForFunction(() => window.__game?.places?.peak() === 'commons' && !window.__game.places.travelling(), { timeout: 300000, polling: 500 });
  await wait(2500);
  const fell = await g(() => ({ toasts: window.__toasts.join(' | '), travel: window.__game.getState().travel }));
  console.log('a peak that is no more:', JSON.stringify(fell));
  want(/can’t be reached just now/.test(fell.toasts) && fell.travel?.at === 'campus' && !fell.travel.peak, 'a save naming an unknown peak begins him on the Commons, with a word');
  errors.splice(before, errors.length - before, ...errors.slice(before).filter((e) => !/could not rebuild|no peak "nowhere"/.test(e)));

  // a save naming a place the game does not know: he begins at home, as he always did
  await g(() => {
    const s = JSON.parse(localStorage.getItem('crownbound_save'));
    s.travel = { at: 'elsewhere' };
    localStorage.setItem('crownbound_save', JSON.stringify(s));
  });
  await page.reload({ waitUntil: 'load' });
  await page.waitForFunction(() => window.__game?.places && !window.__game.places.travelling(), { timeout: 120000, polling: 500 });
  await wait(2500);
  const unknown = await g(() => ({ place: window.__game.places.place(), travel: window.__game.getState().travel ?? null, built: window.__game.places.builtPeaks() }));
  want(unknown.place === 'village' && unknown.travel === null && unknown.built.length === 0, `an unknown place begins him at home (${JSON.stringify(unknown)})`);

  want(errors.length === 0, `no console errors (${errors.slice(0, 5).join(' / ')})`);
  await browser.close();
} catch (e) {
  problems.push(`harness: ${e.message}`);
  console.error(e);
} finally {
  kill();
}
console.log(problems.length ? `PEAKS CYCLE: ${problems.length} problem(s)` : 'PEAKS CYCLE OK');
process.exit(problems.length ? 1 : 0);
