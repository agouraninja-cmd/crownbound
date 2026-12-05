// Photograph the props bench's sheets (scripts/bench/props.js):
//   node scripts/bench/props.mjs [sheet …] [hour=21] [view=front] [college=law] [out=<folder>]
// Needs the dev server on BENCH_PORT (default 5202): npx vite --port 5202 --strictPort
// Sheets: furniture lamps green crops civic works people seated blimp blimpside blimpair
//         bridge:stone bridge:iron bridge:timber bridge:rope bridge:marble gate:<style> (all when none are named).
// Prints each sheet's report: its items' triangles, which are over budget (a prop 600, a tree 400, the blimp 6,000,
// a bridge 5,000), the draw calls — and errors. PNGs: <out>/props-<sheet>.png (default scripts/bench/).
import puppeteer from 'puppeteer-core';
import { mkdirSync } from 'node:fs';

const STYLES = ['stone', 'iron', 'timber', 'rope', 'marble'];
const ALL = ['furniture', 'lamps', 'green', 'crops', 'civic', 'works', 'people', 'seated', 'blimp', 'blimpside', 'blimpair', ...STYLES.map((s) => `bridge:${s}`), ...STYLES.map((s) => `gate:${s}`)];
const args = process.argv.slice(2);
const named = args.filter((a) => !a.includes('='));
const sheets = named.length ? named : ALL;
const extra = args.filter((a) => a.includes('=') && !a.startsWith('out='));
const out = (args.find((a) => a.startsWith('out=')) ?? 'out=scripts/bench').slice(4);
mkdirSync(out, { recursive: true });
const port = process.env.BENCH_PORT || 5202;
const browser = await puppeteer.launch({
  executablePath: process.env.SMOKE_BROWSER || '/opt/pw-browsers/chromium',
  headless: true,
  args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--no-sandbox', '--window-size=1600,1000'],
  defaultViewport: { width: 1600, height: 1000, deviceScaleFactor: 1 },
});
let bad = 0;
for (const sheet of sheets) {
  const page = await browser.newPage();
  const errors = [];
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  page.on('pageerror', (e) => errors.push(String(e.stack || e.message)));
  await page.goto(`http://localhost:${port}/scripts/bench/props.html?sheet=${encodeURIComponent(sheet)}${extra.map((e) => '&' + e).join('')}`, { waitUntil: 'load', timeout: 60000 });
  try {
    await page.waitForFunction(() => window.__bench, { timeout: 180000 });
  } catch (e) {
    errors.push('no __bench: ' + e.message);
  }
  const report = await page.evaluate(() => window.__bench);
  const tag = extra.length ? '-' + extra.map((e) => e.replace('=', '')).join('-') : '';
  await page.screenshot({ path: `${out}/props-${sheet.replace(':', '-')}${tag}.png` });
  const items = report?.items ?? [];
  console.log(`== ${sheet}: ${items.length} items, ${report?.calls} calls, ${report?.triangles} triangles drawn`);
  console.log(items.map((i) => `  ${i.tag.padEnd(36)} ${i.tris ?? ''}${i.over ? '  OVER BUDGET' : ''}`).join('\n'));
  if (report?.errors?.length || errors.length) console.log('  ERRORS', [...(report?.errors ?? []), ...errors].join(' | '));
  if (report?.errors?.length || errors.length) bad++;
  await page.close();
}
await browser.close();
process.exitCode = bad ? 1 : 0;
