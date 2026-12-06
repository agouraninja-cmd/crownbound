// Photograph the Great Theater's bench:
//   node scripts/bench/theater.mjs [view[@show@seconds] …]    e.g. front seat@miller@40 balcony@dance@60 studio music
// Needs the dev server on BENCH_PORT (default 5222): npx vite --port 5222 --strictPort
//   extra words: hour=20; out to BENCH_OUT (default scripts/bench)
import puppeteer from 'puppeteer-core';
const args = process.argv.slice(2);
const ALL = ['front', 'seat@miller@40', 'balcony@dance@60', 'studio', 'music'];
const views = args.filter((a) => !a.includes('=')).length ? args.filter((a) => !a.includes('=')) : ALL;
const extra = args.filter((a) => a.includes('='));
const port = process.env.BENCH_PORT || 5222;
const out = process.env.BENCH_OUT || 'scripts/bench';
const browser = await puppeteer.launch({
  executablePath: process.env.SMOKE_BROWSER || '/opt/pw-browsers/chromium',
  headless: true,
  args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--no-sandbox', '--window-size=1600,1000'],
  defaultViewport: { width: 1600, height: 1000 },
});
let bad = 0;
try {
  for (const spec of views) {
    const [view, show, at] = spec.split('@');
    const page = await browser.newPage();
    const errors = [];
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
    page.on('pageerror', (e) => errors.push(String(e.stack || e.message)));
    const qs = `view=${view}${show ? `&show=${show}&at=${at ?? 40}` : ''}${extra.map((e) => '&' + e).join('')}`;
    await page.goto(`http://localhost:${port}/scripts/bench/theater.html?${qs}`, { waitUntil: 'load', timeout: 60000 });
    try {
      await page.waitForFunction(() => window.__bench, { timeout: 240000 });
    } catch (e) {
      errors.push('no __bench: ' + e.message);
    }
    await new Promise((r) => setTimeout(r, 300));
    const report = await page.evaluate(() => window.__bench);
    const name = `theater-${spec.replaceAll('@', '-')}${extra.map((e) => '-' + e.replace('=', '')).join('')}.png`;
    await page.screenshot({ path: `${out}/${name}` });
    console.log(name, JSON.stringify({ ...report, stats: undefined, errors }));
    if (errors.length) bad++;
    await page.close();
  }
} finally {
  await browser.close();
}
process.exitCode = bad ? 1 : 0;
