// Photograph the arts on their bench (scripts/bench/arts.html), a sheet to each path — a row an art,
// its cast in six moments:
//   node scripts/bench/arts.mjs                       every path, to scripts/bench/arts-<path>.png
//   node scripts/bench/arts.mjs wizard                just this one
//   node scripts/bench/arts.mjs sword -- arts=lunge,whirl w=640 h=480 tag=close
//                                                     extra query after `--` goes on every sheet; tag=<word>
//                                                     names the picture arts-<path>-<word>.png
// The bench is served by the dev server on a port of its own:  npx vite --port 5204 --strictPort
// (BENCH_PORT to use another; the browser is found as the smoke suite finds it, SMOKE_BROWSER overrides).
// Prints each art's report — whether the cast was taken, what it struck and for how much, the mode it left
// him in — and exits non-zero on a page error, a refused cast or a NaN in any joint.
import puppeteer from 'puppeteer-core';

const PATHS = ['sword', 'wizard', 'artificer', 'sorcerer'];
const argv = process.argv.slice(2);
const cut = argv.indexOf('--');
const names = cut < 0 ? argv : argv.slice(0, cut);
const extras = cut < 0 ? [] : argv.slice(cut + 1);
const tagged = extras.find((e) => e.startsWith('tag='))?.slice(4);
const extra = extras.filter((e) => !e.startsWith('tag=')).map((e) => '&' + e).join('');
const wanted = names.length ? names : PATHS;
const port = process.env.BENCH_PORT || 5204;

const browser = await puppeteer.launch({
  executablePath: process.env.SMOKE_BROWSER || '/opt/pw-browsers/chromium',
  headless: true,
  args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--window-size=1600,1200'],
  defaultViewport: { width: 1600, height: 1200 },
});
let failed = false;
try {
  for (const path of wanted) {
    const page = await browser.newPage();
    const pageErrors = [];
    page.on('console', (m) => m.type() === 'error' && pageErrors.push(m.text()));
    page.on('pageerror', (e) => pageErrors.push(String(e.stack || e.message)));
    const out = `scripts/bench/arts-${path}${tagged ? '-' + tagged : ''}.png`;
    try {
      await page.goto(`http://localhost:${port}/scripts/bench/arts.html?path=${path}${extra}`, { waitUntil: 'load', timeout: 60000 });
      await page.waitForFunction(() => window.__bench, { timeout: 600000 });
      const report = await page.evaluate(() => window.__bench);
      if (report.size) {
        await page.setViewport({ width: report.size.w, height: report.size.h });
        await new Promise((r) => setTimeout(r, 200));
        await page.screenshot({ path: out });
      }
      const refused = report.arts.filter((a) => !a.cast || a.mode !== 'normal');
      const errors = [...pageErrors, ...report.errors.filter((e) => !e.startsWith('no outfit'))];
      if (errors.length || report.nan || refused.length) failed = true;
      console.log(JSON.stringify({ shot: out, ...report, errors: [...pageErrors, ...report.errors] }));
    } catch (e) {
      failed = true;
      console.error(`${path}: the bench did not answer on port ${port} (is the dev server up?): ${e.message}`);
    } finally {
      await page.close();
    }
  }
} finally {
  await browser.close();
}
if (failed) process.exitCode = 1;
