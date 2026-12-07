// Photograph Martia's Foregate on its bench (scripts/bench/martia.html), every view:
//   node scripts/bench/martia.mjs                       all the views, to scripts/bench/martia-<view>.png
//   node scripts/bench/martia.mjs paddock dealer        just these
//   node scripts/bench/martia.mjs horse -- saddled=1     extra query after `--` goes on every view
// The bench is served by the dev server on a port of its own:  npx vite --port 5182 --strictPort
// Prints each view's report (draw calls, triangles, colliders, spots outside the bound) and
// exits non-zero on any page error. A view of the place takes a few seconds under SwiftShader.
import puppeteer from 'puppeteer-core';

const ALL = [
  ['overview'],
  ['spawn'],
  ['stable'],
  ['paddock'],
  ['dealer'],
  ['signpost'],
  ['town'],
  ['evening', 'view=town&hour=17.5'],
  ['night', 'view=town&hour=22'],
  ['plan', 'view=top&marks=1'],
  ['horse', 'view=horse'],
  ['horse-saddled', 'view=horse&saddled=1&seed=5&coat=9a5428&mane=b87a3a'],
  ['horse-rest', 'view=horse&halter=1&seed=8&coat=b8b2a6&mane=7a756c&pose=rest'],
  ['horse-graze', 'view=horse&graze=1&seed=11&coat=4a3426&mane=1c1410&pose=graze'],
];

const argv = process.argv.slice(2);
const cut = argv.indexOf('--');
const names = cut < 0 ? argv : argv.slice(0, cut);
const extra = cut < 0 ? '' : argv.slice(cut + 1).map((e) => '&' + e).join('');
const wanted = names.length ? ALL.filter(([n]) => names.includes(n)) : ALL;
const port = process.env.BENCH_PORT || 5182;

const browser = await puppeteer.launch({
  executablePath: process.env.SMOKE_BROWSER || '/opt/pw-browsers/chromium',
  headless: true,
  args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--window-size=1600,1000'],
  defaultViewport: { width: 1600, height: 1000 },
});
let failed = false;
try {
  for (const [name, query = `view=${name}`] of wanted) {
    const page = await browser.newPage();
    const pageErrors = [];
    page.on('console', (m) => m.type() === 'error' && pageErrors.push(m.text()));
    page.on('pageerror', (e) => pageErrors.push(String(e.stack || e.message)));
    const out = `scripts/bench/martia-${name}.png`;
    try {
      await page.goto(`http://localhost:${port}/scripts/bench/martia.html?${query}${extra}`, { waitUntil: 'load', timeout: 60000 });
      await page.waitForFunction(() => window.__bench, { timeout: 120000 });
      await new Promise((r) => setTimeout(r, 300));
      const report = await page.evaluate(() => window.__bench);
      await page.screenshot({ path: out });
      const errors = [...pageErrors, ...report.errors];
      if (errors.length) failed = true;
      console.log(JSON.stringify({ shot: out, ...report, errors }));
    } catch (e) {
      failed = true;
      console.error(`${name}: the bench did not answer on port ${port} (is the dev server up?): ${e.message}`);
    } finally {
      await page.close();
    }
  }
} finally {
  await browser.close();
}
if (failed) process.exitCode = 1;
