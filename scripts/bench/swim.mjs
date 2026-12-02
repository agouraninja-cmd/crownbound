// Photograph the player's body in the water on the swim bench (scripts/bench/swim.html):
//   node scripts/bench/swim.mjs                         every pose, to scripts/bench/swim-<name>.png
//   node scripts/bench/swim.mjs tread dive              just these
//   node scripts/bench/swim.mjs breast -- water=0        extra query after `--` goes on every pose
// The bench is served by the dev server on a port of its own:  npx vite --port 5191 --strictPort
// Prints each pose's report (his mode, tilt, head over the surface, lowest over the bottom, the
// weapon's place, any NaN) and exits non-zero on a page error or a NaN.
import puppeteer from 'puppeteer-core';

const ALL = [
  ['tread'],
  ['breast-out', 'pose=breast&ph=0.22'],
  ['breast-breath', 'pose=breast&ph=0.42'],
  ['breast-kick', 'pose=breast&ph=0.56'],
  ['breast-glide', 'pose=breast&ph=0.8'],
  ['crawl', 'pose=crawl&ph=0.15'],
  ['crawl-over', 'pose=crawl&ph=0.4'],
  ['under'],
  ['wade', 'pose=wade&views=90,22,4.2,0.2;30,22,4.2,0.2;-90,22,4.2,0.2;180,30,4.4,0.2'],
  ['dive', 'pose=dive&y=3.5'],
  ['dive-low', 'pose=dive&y=0.6'],
  ['entry'],
  ['hoist', 'pose=hoist&k=0.35'],
  ['hoist-knee', 'pose=hoist&k=0.75'],
  ['slung'],
  ['slung-staff', 'pose=slung&tier=2'],
  ['slungwalk', 'pose=slungwalk&tier=1'],
];

const argv = process.argv.slice(2);
const cut = argv.indexOf('--');
const names = cut < 0 ? argv : argv.slice(0, cut);
const extra = cut < 0 ? '' : argv.slice(cut + 1).map((e) => '&' + e).join('');
const wanted = names.length ? ALL.filter(([n]) => names.includes(n)) : ALL;
const port = process.env.BENCH_PORT || 5191;

const browser = await puppeteer.launch({
  executablePath: process.env.SMOKE_BROWSER || '/opt/pw-browsers/chromium',
  headless: true,
  args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--window-size=1600,1000'],
  defaultViewport: { width: 1600, height: 1000 },
});
let failed = false;
try {
  for (const [name, query = `pose=${name}`] of wanted) {
    const page = await browser.newPage();
    const pageErrors = [];
    page.on('console', (m) => m.type() === 'error' && pageErrors.push(m.text()));
    page.on('pageerror', (e) => pageErrors.push(String(e.stack || e.message)));
    const out = `scripts/bench/swim-${name}.png`;
    try {
      await page.goto(`http://localhost:${port}/scripts/bench/swim.html?${query}${extra}`, { waitUntil: 'load', timeout: 60000 });
      await page.waitForFunction(() => window.__bench, { timeout: 120000 });
      await new Promise((r) => setTimeout(r, 300));
      const report = await page.evaluate(() => window.__bench);
      await page.screenshot({ path: out });
      const errors = [...pageErrors, ...report.errors];
      if (errors.length || report.nan) failed = true;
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
