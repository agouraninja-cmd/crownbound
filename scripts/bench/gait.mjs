// Photograph the horse's gaits on their bench (scripts/bench/gait.html) as one contact sheet:
//   node scripts/bench/gait.mjs                            → scripts/bench/gait-sheet.png
//   node scripts/bench/gait.mjs out.png rows=trot:4.5 view=front cols=8
// The bench is served by the dev server on a port of its own:  npx vite --port 5196 --strictPort
// (BENCH_PORT to use another). Exits non-zero on any page error. The browser is found as the smoke suite finds
// it (SMOKE_BROWSER overrides).
import fs from 'node:fs';
import puppeteer from 'puppeteer-core';

const argv = process.argv.slice(2);
const out = argv.find((a) => a.endsWith('.png')) || 'scripts/bench/gait-sheet.png';
const query = argv.filter((a) => a.includes('=')).join('&');
const port = process.env.BENCH_PORT || 5196;

const browser = await puppeteer.launch({
  executablePath: process.env.SMOKE_BROWSER || '/opt/pw-browsers/chromium',
  headless: true,
  args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
});
let failed = false;
try {
  const page = await browser.newPage();
  const errors = [];
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  page.on('pageerror', (e) => errors.push(String(e.stack || e.message)));
  await page.goto(`http://localhost:${port}/scripts/bench/gait.html?${query}`, { waitUntil: 'load', timeout: 60000 });
  await page.waitForFunction(() => window.__bench, { timeout: 300000 });
  const report = await page.evaluate(() => window.__bench);
  const png = await page.evaluate(() => window.__sheet);
  fs.writeFileSync(out, Buffer.from(png.split(',')[1], 'base64'));
  errors.push(...report.errors);
  if (errors.length) failed = true;
  console.log(JSON.stringify({ sheet: out, ...report, errors }));
} catch (e) {
  failed = true;
  console.error(`the bench did not answer on port ${port} (is the dev server up?): ${e.message}`);
} finally {
  await browser.close();
}
if (failed) process.exitCode = 1;
