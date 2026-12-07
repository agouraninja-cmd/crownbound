// Photograph the room kit's three rooms (scripts/bench/rooms.html + rooms.js). Owner: PEOPLE (rooms).
//   node scripts/bench/rooms.mjs                       every room × every shot, PNGs to scripts/bench/
//   node scripts/bench/rooms.mjs --out <dir>           …to another folder
//   node scripts/bench/rooms.mjs dining:inside vault   just these (a room, or room:shot)
//   node scripts/bench/rooms.mjs forge:outside --cam 90,4,470,104,2.5,462   a camera of one's own (MAP numbers)
// It starts its OWN vite dev server (port 5291, or BENCH_PORT) and ONE headless chromium, and stops both.
// Prints each shot's report (draw calls, triangles, the room's shell and furn triangles, its audit) and exits
// non-zero on any page error or audit fault. Under SwiftShader a shot takes a few seconds.
import puppeteer from 'puppeteer-core';
import { createServer } from 'vite';
import { mkdirSync } from 'node:fs';
import path from 'node:path';

const ROOMS = ['dining', 'forge', 'vault'];
const SHOTS = [
  ['outside', 13],
  ['door', 13],
  ['inside', 13],
  ['back', 13],
  ['inside-night', 22, 'inside'],
  ['outside-night', 22, 'outside'],
];
const argv = process.argv.slice(2);
const oi = argv.indexOf('--out');
const outDir = oi >= 0 ? argv[oi + 1] : 'scripts/bench';
const ci = argv.indexOf('--cam');
const cam = ci >= 0 ? `&cam=${argv[ci + 1]}` : '';
const picks = argv.filter((a, i) => a !== '--out' && a !== '--cam' && (oi < 0 || i !== oi + 1) && (ci < 0 || i !== ci + 1));
const wanted = [];
for (const room of ROOMS) {
  for (const [name, hour, shot = name] of SHOTS) {
    if (picks.length && !picks.some((p) => p === room || p === `${room}:${name}`)) continue;
    wanted.push({ room, name, hour, shot });
  }
}
mkdirSync(outDir, { recursive: true });
const port = Number(process.env.BENCH_PORT || 5291);

let code = 0;
let server = null;
let browser = null;
try {
  server = await createServer({ root: process.cwd(), logLevel: 'error', server: { port, strictPort: true, host: '127.0.0.1' } });
  await server.listen();
  browser = await puppeteer.launch({
    executablePath: process.env.SMOKE_BROWSER || '/opt/pw-browsers/chromium',
    headless: true,
    args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--window-size=1280,800'],
    defaultViewport: { width: 1280, height: 800 },
  });
  for (const w of wanted) {
    const page = await browser.newPage();
    const pageErrors = [];
    page.on('console', (m) => m.type() === 'error' && pageErrors.push(m.text()));
    page.on('pageerror', (e) => pageErrors.push(String(e.stack || e.message)));
    const out = path.join(outDir, `rooms-${w.room}-${w.name}.png`);
    try {
      await page.goto(`http://127.0.0.1:${port}/scripts/bench/rooms.html?room=${w.room}&shot=${w.shot}&hour=${w.hour}${cam}`, { waitUntil: 'load', timeout: 90000 });
      await page.waitForFunction(() => window.__bench, { timeout: 180000 });
      const report = await page.evaluate(() => window.__bench);
      await page.screenshot({ path: out });
      const errors = [...pageErrors, ...report.errors, ...(report.audit ?? []).map((a) => `audit: ${a}`)];
      if (errors.length) code = 1;
      console.log(JSON.stringify({ file: out, ...report, errors }));
    } catch (e) {
      code = 1;
      console.error(`${w.room}:${w.name}: ${e.message}`);
    } finally {
      await page.close();
    }
  }
} catch (e) {
  code = 1;
  console.error(e);
} finally {
  // (never wait on vite's close alone: it does not settle while its first scan runs — COMMON's photo-bench rule)
  const within = (p, ms) => Promise.race([p.catch(() => {}), new Promise((r) => setTimeout(r, ms))]);
  if (browser) await within(browser.close(), 10000);
  if (server) await within(server.close(), 3000);
}
process.exit(code);
