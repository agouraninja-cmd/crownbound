// Photograph the faces bench (scripts/bench/faces.html — a piece of Martia written by src/scene/martia/faces.js),
// every view. A dev tool, not the game. Owner: CITY · FACES (2026-12-07).
//   node scripts/bench/faces.mjs                  every view, to $FACES_OUT (default scripts/bench/) as faces-<view>.png
//   node scripts/bench/faces.mjs street night     just these
// It starts its OWN vite dev server on a port of its own (FACES_PORT, default 5287, strict), drives one headless
// Chromium (SMOKE_BROWSER, default /opt/pw-browsers/chromium) under SwiftShader, prints each view's report
// (triangles by part, draw calls, the night) and exits non-zero on any page error. It closes the browser and
// exits the process at the end (it does not wait for the server to close).
import path from 'node:path';
import puppeteer from 'puppeteer-core';
import { createServer } from 'vite';

const ALL = [
  ['street', 'view=street&hour=13'],
  ['street-dusk', 'view=street&hour=20.2'],
  ['street-night', 'view=street&hour=23'],
  ['arcade', 'view=arcade&hour=13'],
  ['square', 'view=square&hour=11'],
  ['square-night', 'view=square&hour=23'],
  ['gate-out', 'view=gate-out&hour=15'],
  ['gate-in', 'view=gate-in&hour=10'],
  ['roofs', 'view=roofs&hour=16'],
  ['side', 'view=side&hour=12'],
  ['house', 'view=house&hour=15'],
  ['shops', 'view=shops&hour=12'],
  ['back', 'view=back&hour=14'],
  ['top', 'view=top&hour=12'],
];
const names = process.argv.slice(2);
const wanted = names.length ? ALL.filter(([n]) => names.includes(n)) : ALL;
const port = Number(process.env.FACES_PORT || 5287);
const outDir = process.env.FACES_OUT || 'scripts/bench';

let code = 0;
let browser;
try {
  const server = await createServer({ root: process.cwd(), logLevel: 'error', server: { port, strictPort: true } });
  await server.listen();
  browser = await puppeteer.launch({
    executablePath: process.env.SMOKE_BROWSER || '/opt/pw-browsers/chromium',
    headless: true,
    args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--window-size=1600,1000'],
    defaultViewport: { width: 1600, height: 1000 },
  });
  for (const [name, query] of wanted) {
    const page = await browser.newPage();
    const pageErrors = [];
    page.on('console', (m) => m.type() === 'error' && pageErrors.push(m.text()));
    page.on('pageerror', (e) => pageErrors.push(String(e.stack || e.message)));
    const out = path.join(outDir, `faces-${name}.png`);
    try {
      await page.goto(`http://localhost:${port}/scripts/bench/faces.html?${query}`, { waitUntil: 'load', timeout: 120000 });
      await page.waitForFunction(() => window.__bench, { timeout: 240000 });
      const report = await page.evaluate(() => window.__bench);
      await page.screenshot({ path: out });
      const errors = [...pageErrors, ...report.errors];
      if (errors.length) code = 1;
      console.log(JSON.stringify({ shot: out, ...report, errors }));
    } catch (e) {
      code = 1;
      console.error(`${name}: ${e.message}`);
    } finally {
      await page.close();
    }
  }
} catch (e) {
  code = 1;
  console.error(String(e.stack || e));
} finally {
  if (browser) await browser.close().catch(() => {});
  process.exit(code);
}
