// Photograph the Scriptorium bench from its views:
//   node scripts/bench/enghall.mjs [view …] [hour=19.5]   (all of them when none are named)
// Needs the dev server on BENCH_PORT (default 5195): npx vite --port 5195 --strictPort
// Pictures: scripts/bench/enghall-<view>.png
import puppeteer from 'puppeteer-core';
const ALL = ['front', 'frontwide', 'door', 'air', 'airback', 'south', 'north', 'hall', 'hallup', 'garden', 'tree', 'canopy', 'stair', 'vestibule', 'landing', 'quill', 'quillback', 'hearth', 'hearthfront', 'tower', 'rose', 'roseback', 'bell', 'bellback', 'seat', 'prof-marsh', 'prof-abara', 'prof-vale', 'prof-thorne', 'belfry'];
const args = process.argv.slice(2);
const named = args.filter((a) => !a.includes('='));
const views = named.length ? named : ALL;
const extra = args.filter((a) => a.includes('='));
const port = process.env.BENCH_PORT || 5195;
const browser = await puppeteer.launch({
  executablePath: process.env.SMOKE_BROWSER || '/opt/pw-browsers/chromium',
  headless: true,
  args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--no-sandbox', '--window-size=1600,1000'],
  defaultViewport: { width: 1600, height: 1000 },
});
let bad = 0;
for (const view of views) {
  const page = await browser.newPage();
  const errors = [];
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  page.on('pageerror', (e) => errors.push(String(e.stack || e.message)));
  await page.goto(`http://localhost:${port}/scripts/bench/enghall.html?view=${view}${extra.map((e) => '&' + e).join('')}`, { waitUntil: 'load', timeout: 60000 });
  try {
    await page.waitForFunction(() => window.__bench, { timeout: 120000 });
  } catch (e) {
    errors.push('no __bench: ' + e.message);
  }
  await new Promise((r) => setTimeout(r, 300));
  const report = await page.evaluate(() => window.__bench);
  const tag = extra.length ? '-' + extra.map((e) => e.replace('=', '')).join('-') : '';
  await page.screenshot({ path: `scripts/bench/enghall-${view}${tag}.png` });
  console.log(JSON.stringify({ ...report, errors }));
  if (errors.length) bad++;
  await page.close();
}
await browser.close();
process.exitCode = bad ? 1 : 0;
