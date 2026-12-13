// Photograph the library bench from its views:
//   node scripts/bench/library.mjs [view …] [hour=21] [cut=1] [doors=open|shut] [base=1]   (all of them when none are named)
// Needs the dev server on BENCH_PORT (default 5195): npx vite --port 5195 --strictPort
// Pictures: scripts/bench/library-<view>.png
import puppeteer from 'puppeteer-core';
const ALL = ['gate', 'inside', 'dry', 'hall', 'west', 'bay', 'north', 'carrel', 'gallery', 'computers', 'printer', 'stair', 'librarian', 'well', 'nook', 'plan', 'sebay', 'sealong', 'quiet', 'study', 'board', 'tutors', 'passage', 'wing'];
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
  await page.goto(`http://localhost:${port}/scripts/bench/library.html?view=${view}${extra.map((e) => '&' + e).join('')}`, { waitUntil: 'load', timeout: 60000 });
  try {
    await page.waitForFunction(() => window.__bench, { timeout: 120000 });
  } catch (e) {
    errors.push('no __bench: ' + e.message);
  }
  await new Promise((r) => setTimeout(r, 300));
  const report = await page.evaluate(() => window.__bench);
  const tag = extra.length ? '-' + extra.map((e) => e.replace('=', '')).join('-') : '';
  await page.screenshot({ path: `scripts/bench/library-${view}${tag}.png` });
  console.log(JSON.stringify({ ...report, errors }));
  if (errors.length) bad++;
  await page.close();
}
await browser.close();
process.exitCode = bad ? 1 : 0;
