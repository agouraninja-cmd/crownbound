// Photograph the woman of the flax garth on the folk bench (scripts/bench/folk.html):
//   node scripts/bench/folk.mjs <pose> [out.png] [query…]
//   e.g. node scripts/bench/folk.mjs sit out.png t=1.2 gaze=1 "views=25,8,3,0.75;-70,6,3,0.75"
// Served by the dev server on the bench's own port:  npx vite --port 5180 --strictPort
// (the browser is found as the smoke suite finds it; SMOKE_BROWSER overrides).
import { existsSync } from 'node:fs';
import puppeteer from 'puppeteer-core';

const BROWSERS = [
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
];
const executablePath = process.env.SMOKE_BROWSER || BROWSERS.find(existsSync);
if (!executablePath) {
  console.error('No Edge/Chrome found for the bench (set SMOKE_BROWSER)');
  process.exit(2);
}
const [, , pose = 'sit', out = `scripts/bench/folk-${pose}.png`, ...extra] = process.argv;
const port = process.env.BENCH_PORT || 5180;

const browser = await puppeteer.launch({
  executablePath,
  headless: true,
  args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--no-sandbox', '--window-size=1600,1200'],
  defaultViewport: { width: 1600, height: 1200 },
});
const page = await browser.newPage();
const pageErrors = [];
page.on('console', (m) => m.type() === 'error' && pageErrors.push(m.text()));
page.on('pageerror', (e) => pageErrors.push(String(e.stack || e.message)));
try {
  await page.goto(`http://localhost:${port}/scripts/bench/folk.html?pose=${pose}${extra.map((e) => '&' + e).join('')}`, { waitUntil: 'load', timeout: 40000 });
  await page.waitForFunction(() => window.__bench, { timeout: 60000 });
  await new Promise((r) => setTimeout(r, 300));
  const report = await page.evaluate(() => window.__bench);
  await page.screenshot({ path: out });
  console.log(JSON.stringify({ ...report, pageErrors, shot: out }));
} catch (e) {
  console.error(`the bench did not answer on port ${port} (is the dev server up?): ${e.message}`);
  process.exitCode = 1;
} finally {
  await browser.close();
}
