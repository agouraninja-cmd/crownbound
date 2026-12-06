// Photograph a peak from its views (the peaks bench, peaks.html):
//   node scripts/bench/peaks.mjs <peak> [view …]      peak: tech, … or fixture; the views of peaks.js
//   node scripts/bench/peaks.mjs tech list             what views this peak offers
//   extra words: hour=21 · t=4 · man=0 · out=<folder> (where the pictures go; default scripts/bench/)
// Needs the dev server on BENCH_PORT (default 5201): npx vite --port 5201 --strictPort
// Each picture is <out>/peaks-<peak>-<view>.png. In a cloud container the browser is /opt/pw-browsers/chromium
// (SMOKE_BROWSER overrides); it renders in software, a few frames a second: ask for few views at a time.
import puppeteer from 'puppeteer-core';
import { mkdirSync } from 'node:fs';

const words = process.argv.slice(2);
const peak = words.find((w) => !w.includes('=')) ?? 'tech';
const extra = words.filter((w) => w.includes('=') && !w.startsWith('out='));
const out = (words.find((w) => w.startsWith('out=')) ?? 'out=scripts/bench').slice(4);
let views = words.filter((w) => !w.includes('=')).slice(1);
const port = process.env.BENCH_PORT || 5201;
mkdirSync(out, { recursive: true });
const browser = await puppeteer.launch({
  executablePath: process.env.SMOKE_BROWSER || '/opt/pw-browsers/chromium',
  headless: true,
  args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--no-sandbox', '--window-size=1600,1000'],
  defaultViewport: { width: 1600, height: 1000, deviceScaleFactor: 1 },
});
const list = views[0] === 'list';
if (!views.length || list) views = ['air'];
let bad = 0;
for (const view of views) {
  const page = await browser.newPage();
  const errors = [];
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  page.on('pageerror', (e) => errors.push(String(e.stack || e.message)));
  await page.goto(`http://localhost:${port}/scripts/bench/peaks.html?peak=${peak}&view=${encodeURIComponent(view)}${extra.map((e) => '&' + e).join('')}`, { waitUntil: 'load', timeout: 60000 });
  try {
    await page.waitForFunction(() => window.__bench, { timeout: 180000 });
  } catch (e) {
    errors.push('no __bench: ' + e.message);
  }
  await new Promise((r) => setTimeout(r, 300));
  const report = await page.evaluate(() => window.__bench);
  if (list) {
    console.log((report?.views ?? []).join('\n'));
    await page.close();
    break;
  }
  const tag = extra.find((e) => e.startsWith('hour=')) ? `-h${extra.find((e) => e.startsWith('hour=')).slice(5)}` : '';
  const file = `${out}/peaks-${peak}-${view.replace(/[:,]/g, '-')}${tag}.png`;
  await page.screenshot({ path: file });
  const { views: _v, ...rest } = report ?? {};
  console.log(JSON.stringify({ ...rest, file, errors }));
  if (errors.length || report?.error) bad++;
  await page.close();
}
await browser.close();
process.exitCode = bad ? 1 : 0;
