// Photograph the campus bench from its views:
//   node scripts/bench/campus.mjs [view …]     (all of them when none are named)
// Needs the dev server on BENCH_PORT (default 5183): npx vite --port 5183 --strictPort
import puppeteer from 'puppeteer-core';
const ALL = ['gate', 'counselor', 'avenue', 'lawn', 'hall', 'bridge', 'bridgetop', 'keep', 'atrium', 'stair', 'lantern', 'ivy', 'reading', 'terrace', 'sites', 'air'];
const views = process.argv.slice(2).filter((a) => !a.includes('=')).length ? process.argv.slice(2).filter((a) => !a.includes('=')) : ALL;
const extra = process.argv.slice(2).filter((a) => a.includes('='));
const port = process.env.BENCH_PORT || 5183;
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
  await page.goto(`http://localhost:${port}/scripts/bench/campus.html?view=${view}${extra.map((e) => '&' + e).join('')}`, { waitUntil: 'load', timeout: 60000 });
  try {
    await page.waitForFunction(() => window.__bench, { timeout: 120000 });
  } catch (e) {
    errors.push('no __bench: ' + e.message);
  }
  await new Promise((r) => setTimeout(r, 300));
  const report = await page.evaluate(() => window.__bench);
  await page.screenshot({ path: `scripts/bench/campus-${view}.png` });
  console.log(JSON.stringify({ ...report, errors }));
  if (errors.length) bad++;
  await page.close();
}
await browser.close();
process.exitCode = bad ? 1 : 0;
