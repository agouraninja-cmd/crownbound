// Photograph the foes on their bench (scripts/bench/foes.html), a sheet to each kind:
//   node scripts/bench/foes.mjs                       every kind, to scripts/bench/foes-<kind>.png
//   node scripts/bench/foes.mjs wolf boar             just these
//   node scripts/bench/foes.mjs wolf -- view=side seq=attack tag=bite
//                                                     extra query after `--` goes on every sheet; tag=<word>
//                                                     names the picture foes-<kind>-<word>.png
// The bench is served by the dev server on a port of its own:  npx vite --port 5202 --strictPort
// (BENCH_PORT to use another; the browser is found as the smoke suite finds it, SMOKE_BROWSER overrides).
// Prints each kind's report — its radius, height and reach, its triangles and meshes, how far its feet slide
// at a walk and at a run — and exits non-zero on a page error or a NaN in any joint.
import puppeteer from 'puppeteer-core';

const KINDS = ['wolf', 'alpha', 'boar', 'bandit', 'chief', 'militia'];

const argv = process.argv.slice(2);
const cut = argv.indexOf('--');
const names = cut < 0 ? argv : argv.slice(0, cut);
const extras = cut < 0 ? [] : argv.slice(cut + 1);
const tagged = extras.find((e) => e.startsWith('tag='))?.slice(4);
const extra = extras.filter((e) => !e.startsWith('tag=')).map((e) => '&' + e).join('');
const wanted = names.length ? names : KINDS;
const port = process.env.BENCH_PORT || 5202;

const browser = await puppeteer.launch({
  executablePath: process.env.SMOKE_BROWSER || '/opt/pw-browsers/chromium',
  headless: true,
  args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--window-size=1600,1200'],
  defaultViewport: { width: 1600, height: 1200 },
});
let failed = false;
try {
  for (const kind of wanted) {
    const page = await browser.newPage();
    const pageErrors = [];
    page.on('console', (m) => m.type() === 'error' && pageErrors.push(m.text()));
    page.on('pageerror', (e) => pageErrors.push(String(e.stack || e.message)));
    const out = `scripts/bench/foes-${kind}${tagged ? '-' + tagged : ''}.png`;
    try {
      await page.goto(`http://localhost:${port}/scripts/bench/foes.html?kind=${kind}${extra}`, { waitUntil: 'load', timeout: 60000 });
      await page.waitForFunction(() => window.__bench, { timeout: 180000 });
      await new Promise((r) => setTimeout(r, 300));
      const report = await page.evaluate(() => window.__bench);
      await page.screenshot({ path: out });
      const errors = [...pageErrors, ...report.errors];
      if (errors.length || report.nan) failed = true;
      const { cells, ...rest } = report;
      const full = extras.includes('full=1');
      console.log(JSON.stringify({ shot: out, ...rest, ...(full ? { cells } : { box: cells[0] && { min: cells[0].min, max: cells[0].max }, tipAtBlow: cells.find((c) => c.name === 'attack 0.5')?.max[2] }), errors }));
    } catch (e) {
      failed = true;
      console.error(`${kind}: the bench did not answer on port ${port} (is the dev server up?): ${e.message}`);
    } finally {
      await page.close();
    }
  }
} finally {
  await browser.close();
}
if (failed) process.exitCode = 1;
