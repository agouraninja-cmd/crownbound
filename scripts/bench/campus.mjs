// Photograph the campus bench from its views:
//   node scripts/bench/campus.mjs [view …]     (all of them when none are named)
// Needs the dev server on BENCH_PORT (default 5183): npx vite --port 5183 --strictPort
//   extra words: hour=21 (the sky's hour), t=4 (seconds of water running); views also view:east … (the look-outs)
import puppeteer from 'puppeteer-core';
const ALL = ['air', 'airtop', 'airsouth', 'airwest', 'airnorth', 'gate', 'grandstair', 'landing', 'signgate', 'signlanding', 'signcs', 'signen', 'signfork', 'signhall', 'avenue', 'lawn', 'lawnwest', 'scriptorium', 'scriptoriumair', 'hall', 'hallnorth', 'trailhead', 'trail1', 'trail2', 'trail3', 'trail4', 'trailmid', 'fork', 'descent', 'glade', 'falls', 'fallstop', 'fallslip', 'pond', 'ledge', 'grotto', 'door', 'stream', 'westfall', 'west', 'agora', 'herald', 'alembic', 'glasshouse', 'greenhouse', 'atheneum', 'dock', 'bridgewest', 'bridgeeast', 'theater', 'seminar', 'observatory', 'knob', 'belvedere', 'roof', 'platform', 'view:east', 'view:belvedere', 'view:falls', 'view:gate', 'view:west', 'view:observatory', 'view:commerce', 'view:greenhouse'];
const views = process.argv.slice(2).filter((a) => !a.includes('=')).length ? process.argv.slice(2).filter((a) => !a.includes('=')) : ALL;
const extra = process.argv.slice(2).filter((a) => a.includes('='));
const port = process.env.BENCH_PORT || 5183;
const out = process.env.BENCH_OUT || 'scripts/bench';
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
  const tag = extra.find((e) => e.startsWith('hour=')) ? `-h${extra.find((e) => e.startsWith('hour=')).slice(5)}` : '';
  await page.screenshot({ path: `${out}/campus-${view.replace(':', '-')}${tag}.png` });
  console.log(JSON.stringify({ ...report, errors }));
  if (errors.length) bad++;
  await page.close();
}
await browser.close();
process.exitCode = bad ? 1 : 0;
