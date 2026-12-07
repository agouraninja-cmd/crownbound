// Photograph Martia's townsfolk (a dev tool, not the game): the bench page scripts/bench/folk-martia.html, one
// picture a view. Owner: PEOPLE (folk).
//   node scripts/bench/folk-martia.mjs [view…] [--out <folder>]
//     views: lineup lineup34 variety chores gestures seated walk riders diners (default: all of them)
//     writes <folder>/folk-martia-<view>.png (default folder: scripts/bench, under the folder it is run from)
// It starts its own vite dev server (BENCH_PORT, default 5347) from the folder it is run from, so run it from a
// snapshot of your own, inside the one-at-a-time lock:  S/bin/heavy node scripts/bench/folk-martia.mjs
// The browser: SMOKE_BROWSER, else /opt/pw-browsers/chromium. Ends by process.exit (vite's first scan never settles
// a close).
import { existsSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import puppeteer from 'puppeteer-core';
import { createServer } from 'vite';

const ALL = ['lineup', 'lineup34', 'variety', 'chores', 'gestures', 'seated', 'walk', 'riders', 'diners'];
const args = process.argv.slice(2);
const outAt = args.indexOf('--out');
const out = outAt >= 0 ? args[outAt + 1] : 'scripts/bench';
const views = args.filter((a, i) => !a.startsWith('--') && (outAt < 0 || i !== outAt + 1));
const port = Number(process.env.BENCH_PORT || 5347);
const executablePath = process.env.SMOKE_BROWSER || ['/opt/pw-browsers/chromium'].find(existsSync);
if (!executablePath) {
  console.error('no browser for the bench (set SMOKE_BROWSER)');
  process.exit(2);
}
mkdirSync(out, { recursive: true });

let code = 0;
let server = null;
let browser = null;
try {
  server = await createServer({ root: process.cwd(), logLevel: 'error', server: { port, strictPort: true, hmr: false } });
  await server.listen();
  browser = await puppeteer.launch({
    executablePath,
    headless: true,
    args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--no-sandbox', '--window-size=1600,1200'],
    defaultViewport: { width: 1600, height: 1200 },
  });
  for (const view of views.length ? views : ALL) {
    const page = await browser.newPage();
    const pageErrors = [];
    page.on('console', (m) => m.type() === 'error' && pageErrors.push(m.text()));
    page.on('pageerror', (e) => pageErrors.push(String(e.stack || e.message)));
    try {
      await page.goto(`http://localhost:${port}/scripts/bench/folk-martia.html?view=${view}`, { waitUntil: 'load', timeout: 120000 });
      await page.waitForFunction(() => window.__bench, { timeout: 240000, polling: 500 });
      await new Promise((r) => setTimeout(r, 300));
      const report = await page.evaluate(() => window.__bench);
      const shot = join(out, `folk-martia-${view}.png`);
      await page.screenshot({ path: shot });
      const bad = report.errors.length || pageErrors.length;
      if (bad) code = 1;
      console.log(JSON.stringify({ ...report, pageErrors, shot }));
    } catch (e) {
      code = 1;
      console.error(`${view}: ${e.message}${pageErrors.length ? `\n  ${pageErrors.join('\n  ')}` : ''}`);
    }
    await page.close();
  }
} catch (e) {
  code = 1;
  console.error(e.stack || e.message);
} finally {
  await browser?.close().catch(() => {});
}
process.exit(code);
