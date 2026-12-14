// Photograph Martia's Foregate on its bench (scripts/bench/martia.html), every view:
//   node scripts/bench/martia.mjs                       all the views, to scripts/bench/martia-<view>.png
//   node scripts/bench/martia.mjs paddock dealer        just these
//   node scripts/bench/martia.mjs horse -- saddled=1     extra query after `--` goes on every view
//   node scripts/bench/martia.mjs city                  the city's thirteen weight views (and dusk and night):
//                                                        the table of calls, triangles and ms at the end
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
// THE CITY (CITY-assemble): the thirteen named views of the weight measure (the Strip's north end both ways), each
// BEFORE the sites are furnished (the bench's default) and before any crowd (smoke=1: the glue's quiet rule); then
// dusk and night, which are pictures, not the measure
const CITY = [
  'city-south-gate',
  'city-gate-square',
  'city-strip-south',
  'city-strip-middle',
  'city-strip-north-n',
  'city-strip-north-s',
  'city-clock-square',
  'city-artificers',
  'city-gear-street',
  'city-north-avenue',
  'city-bar-street',
  'city-racecourse-gate',
  'city-over-wall',
  'city-road-180',
].map((v) => [v, `view=${v}&smoke=1`, true]);
CITY.push(
  ['city-dusk', 'view=city-strip-middle&hour=19.3&smoke=1'],
  ['city-dusk-square', 'view=city-clock-square&hour=19.3&smoke=1'],
  ['city-night', 'view=city-strip-middle&hour=22&smoke=1'],
  ['city-night-skyline', 'view=city-over-wall&hour=22&smoke=1'], // the roofs and lit windows over the wall (from the road 180 off, trees hide it)
);
ALL.push(...CITY);
const BUDGET = { calls: 120, triangles: 250000, frameMs: 400 }; // DESIGN §8, a view, with the shadow pass

const argv = process.argv.slice(2);
const cut = argv.indexOf('--');
const names = cut < 0 ? argv : argv.slice(0, cut);
const extra = cut < 0 ? '' : argv.slice(cut + 1).map((e) => '&' + e).join('');
const wanted = names.length ? ALL.filter(([n]) => names.includes(n) || (names.includes('city') && n.startsWith('city-'))) : ALL;
const port = process.env.BENCH_PORT || 5182;

const browser = await puppeteer.launch({
  executablePath: process.env.SMOKE_BROWSER || '/opt/pw-browsers/chromium',
  headless: true,
  args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--window-size=1600,1000'],
  defaultViewport: { width: 1600, height: 1000 },
});
let failed = false;
const weights = [];
try {
  for (const [name, query = `view=${name}`, weighed = false] of wanted) {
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
      if (weighed) weights.push({ name, ...report });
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
if (weights.length) {
  // the weight table: the whole view (the shadow pass in), the city's own share, the frame
  const over = (w) => [!(w.calls >= 0) && 'no measure', w.calls > BUDGET.calls && 'calls', w.triangles > BUDGET.triangles && 'triangles', w.frameMs > BUDGET.frameMs && 'ms'].filter(Boolean);
  console.log(`\nTHE CITY'S WEIGHT (budget a view: ≤ ${BUDGET.calls} calls, ≤ ${BUDGET.triangles / 1000}k triangles, ≤ ${BUDGET.frameMs} ms; sites furnished: none; crowd: none)`);
  console.log('(calls, tris, ms: the whole view with the shadow pass; bare: its ms with the city out of the draw; city: its own groups alone)');
  console.log('view'.padEnd(22) + 'calls'.padStart(6) + 'tris'.padStart(9) + 'ms'.padStart(6) + 'bare'.padStart(6) + '  city calls'.padStart(12) + 'city tris'.padStart(10) + '  blocks whole/dressed  home');
  for (const w of weights) {
    const o = over(w);
    console.log(
      w.name.padEnd(22) + String(w.calls).padStart(6) + String(w.triangles).padStart(9) + String(w.frameMs).padStart(6) + String(w.frameMsWithoutCity).padStart(6) + String(w.cityCalls).padStart(12) + String(w.cityTriangles).padStart(10) +
        `  ${w.city?.blocks?.full}/${w.city?.blocks?.dressed}`.padEnd(23) + (w.homeHidden ? 'hidden' : 'shown') + (o.length ? `  OVER: ${o.join(', ')}` : ''),
    );
  }
  if (weights.some((w) => over(w).length)) console.log('SOME VIEWS ARE OVER THE BUDGET');
  else console.log(`all ${weights.length} views within the budget`);
}
if (failed) process.exitCode = 1;
