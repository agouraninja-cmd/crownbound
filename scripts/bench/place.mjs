// Photograph a master's place on its bench (scripts/bench/place.html):
//   node scripts/bench/place.mjs <place id> [views…] [hour=…] [port=…] [-- key=value …]
//     place id   yard · house · hall · workshop · grove (src/scene/masters/<id>.js), or test (the bench's own room)
//     views      path · front · sunlit (the front at the hour the sun falls most squarely on it) · door ·
//                open (the door, its ways opened) · inside · upstairs · post · bench · above · plan (from
//                straight above, marked) · night (the front at 22) · night-inside — or bearing,elev,dist,height
//                (round the place's middle). None given: every view but upstairs (ask for it where there are
//                two storeys). The yard and the grove have no room: ask for their views by name (path front
//                sunlit post bench above plan night), or the inside ones will fail for want of one.
//     hour=…     the sky's hour for every view taken (default each view's own: 13, the night ones 22), or sun
//     port=…     the dev server's port (or BENCH_PORT; default 5241)
//     -- k=v …   more of the bench's query on every view (open=1, marks=1, t=5, at=x,z — place.js says what)
// The bench is served by the dev server on a port of its own:  npx vite --port <port> --strictPort
// Pictures go to scripts/bench/place-<id>-<view>.png (not kept by git). Prints each view's report (the
// PLACE as built, its draw calls and triangles, the room light, the sounds asked for) and exits non-zero
// on any page error. Uses SMOKE_BROWSER, or /opt/pw-browsers/chromium; one browser at a time.
import puppeteer from 'puppeteer-core';

const ALL = [
  ['path', 'view=path'],
  ['front', 'view=front'],
  ['sunlit', 'view=front&hour=sun'],
  ['door', 'view=door'],
  ['open', 'view=door&open=1'],
  ['inside', 'view=inside'],
  ['upstairs', 'view=upstairs'],
  ['post', 'view=post'],
  ['bench', 'view=bench'],
  ['above', 'view=above'],
  ['plan', 'view=plan&marks=1'],
  ['night', 'view=front&hour=22'],
  ['night-inside', 'view=inside&hour=22'],
];
const CUSTOM = /^-?[\d.]+,-?[\d.]+,[\d.]+,-?[\d.]+$/;

const argv = process.argv.slice(2);
const cut = argv.indexOf('--');
const head = cut < 0 ? argv : argv.slice(0, cut);
const tail = cut < 0 ? [] : argv.slice(cut + 1);
const [id, ...rest] = head;
if (!id) {
  console.error('which place? node scripts/bench/place.mjs <yard|house|hall|workshop|grove|test> [views…] [hour=…] [port=…]');
  process.exit(2);
}
const opts = Object.fromEntries(rest.filter((a) => /^[a-z]+=/.test(a)).map((a) => a.split(/=(.*)/s).slice(0, 2)));
const names = rest.filter((a) => !/^[a-z]+=/.test(a));
const port = opts.port || process.env.BENCH_PORT || 5241;
// what is asked here goes FIRST in the query, so that it wins over a view's own (the first of a key is the one read)
const asked = [opts.hour !== undefined ? `hour=${opts.hour}` : '', ...tail].filter(Boolean).map((e) => `${e}&`).join('');
const wanted = names.length
  ? names.map((n) => (CUSTOM.test(n) ? [n.replaceAll(',', '_'), `view=${n}`] : ALL.find(([name]) => name === n) ?? [n, `view=${n}`]))
  : ALL.filter(([n]) => n !== 'upstairs');

const browser = await puppeteer.launch({
  executablePath: process.env.SMOKE_BROWSER || '/opt/pw-browsers/chromium',
  headless: true,
  args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--window-size=1600,1000'],
  defaultViewport: { width: 1600, height: 1000 },
});
let failed = false;
try {
  for (const [name, query] of wanted) {
    const page = await browser.newPage();
    const pageErrors = [];
    page.on('console', (m) => m.type() === 'error' && pageErrors.push(m.text()));
    page.on('pageerror', (e) => pageErrors.push(String(e.stack || e.message)));
    const out = `scripts/bench/place-${id}-${name}.png`;
    try {
      await page.goto(`http://localhost:${port}/scripts/bench/place.html?id=${id}&${asked}${query}`, { waitUntil: 'load', timeout: 60000 });
      await page.waitForFunction(() => window.__bench, { timeout: 180000 });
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
