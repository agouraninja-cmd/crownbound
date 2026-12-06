// Photograph the training yard on its bench (scripts/bench/yard.html):
//   node scripts/bench/yard.mjs                       every view, to scripts/bench/yard-<view>.png
//   node scripts/bench/yard.mjs pells knight          just these
//   node scripts/bench/yard.mjs west above -- marks=1  extra query after `--` goes on the page: marks=1 draws
//                                                     every collider and names each spot (→ yard-<view>-marks.png);
//                                                     hour=21 keeps that hour, the cresset lit (→ yard-<view>-h21.png)
// The bench is served by the dev server on a port of its own:  npx vite --port 5203 --strictPort
// Prints the yard's triangles, meshes and colliders, its named spots, and each view's draw calls; exits
// non-zero on any page error.
import puppeteer from 'puppeteer-core';

const ALL = ['west', 'nw', 'ne', 'se', 'sw', 'above', 'pells', 'pavilion', 'knight'];
const argv = process.argv.slice(2);
const cut = argv.indexOf('--');
const names = cut < 0 ? argv : argv.slice(0, cut);
const extras = cut < 0 ? [] : argv.slice(cut + 1);
const extra = extras.map((e) => '&' + e).join('');
const suffix = extras.map((e) => (e === 'marks=1' ? '-marks' : e.startsWith('hour=') ? `-h${e.slice(5)}` : '')).join('');
const wanted = names.length ? names : ALL;
const port = process.env.BENCH_PORT || 5203;

const browser = await puppeteer.launch({
  executablePath: process.env.SMOKE_BROWSER || '/opt/pw-browsers/chromium',
  headless: true,
  args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--window-size=1600,1000'],
  defaultViewport: { width: 1600, height: 1000 },
});
let failed = false;
try {
  const page = await browser.newPage();
  const pageErrors = [];
  page.on('console', (m) => m.type() === 'error' && pageErrors.push(m.text()));
  page.on('pageerror', (e) => pageErrors.push(String(e.stack || e.message)));
  try {
    await page.goto(`http://localhost:${port}/scripts/bench/yard.html?view=${wanted[0]}${extra}`, { waitUntil: 'load', timeout: 60000 });
    await page.waitForFunction(() => window.__bench, { timeout: 120000 });
    const first = await page.evaluate(() => window.__bench);
    const { views, calls, view, errors, ...yard } = first;
    console.log(JSON.stringify(yard));
    for (const name of wanted) {
      if (!views.includes(name)) {
        failed = true;
        console.error(`${name}: no such view (there are: ${views.join(', ')})`);
        continue;
      }
      const report = await page.evaluate((n) => window.__show(n), name);
      await new Promise((r) => setTimeout(r, 150));
      const out = `scripts/bench/yard-${name}${suffix}.png`;
      await page.screenshot({ path: out });
      console.log(JSON.stringify({ shot: out, calls: report.calls }));
    }
    const errors2 = [...pageErrors, ...(await page.evaluate(() => window.__bench.errors))];
    if (errors2.length) {
      failed = true;
      console.error('page errors:\n' + errors2.join('\n'));
    }
  } catch (e) {
    failed = true;
    console.error(`the bench did not answer on port ${port} (is the dev server up?): ${e.message}`);
    if (pageErrors.length) console.error(pageErrors.join('\n'));
  } finally {
    await page.close();
  }
} finally {
  await browser.close();
}
if (failed) process.exitCode = 1;
