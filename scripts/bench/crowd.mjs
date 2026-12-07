// Photograph and time the crowd (a dev tool, not the game): the bench page scripts/bench/crowd.html (crowd.js),
// one picture a view. Owner: PEOPLE (the crowd builder).
//   node scripts/bench/crowd.mjs [view…] [--out <folder>] [--hand] [--seed <n>]
//     views: eye above close night cpu (default: all of them); eye and cpu also time the frame
//     writes <folder>/crowd-<view>.png (default folder: scripts/bench, under the folder it is run from)
//     --hand: the hand-made Strip-shaped graph even when plan.js has its LANES
// The street (its lanes, terraces and where he stands, in MAP numbers) comes from crowdScene() of
// scripts/bench/crowd.node.mjs (worked out in a child node), handed to the page as window.__crowdScene.
// It starts its own vite dev server (BENCH_PORT, default 5361) from the folder it is run from, so run it from a
// snapshot of your own, inside the one-at-a-time lock:  S/bin/heavy node scripts/bench/crowd.mjs --out <folder>
// The browser: SMOKE_BROWSER, else /opt/pw-browsers/chromium (SwiftShader). Prints one JSON line a view (the page's
// window.__bench: the crowd's stats, the JS cost of update, the frame times) and a last line `crowd bench: …`;
// exits 1 on any page error. Ends by process.exit (vite's first scan never settles a close).
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import puppeteer from 'puppeteer-core';
import { createServer } from 'vite';

const ALL = ['eye', 'above', 'close', 'night', 'cpu'];
const args = process.argv.slice(2);
const valueOf = (flag) => (args.includes(flag) ? args[args.indexOf(flag) + 1] : null);
const out = valueOf('--out') ?? 'scripts/bench';
const seed = Number(valueOf('--seed') ?? 7);
const skip = new Set(['--out', '--seed'].map((f) => (args.includes(f) ? args.indexOf(f) + 1 : -1)));
const views = args.filter((a, i) => !a.startsWith('--') && !skip.has(i));
const port = Number(process.env.BENCH_PORT || 5361);
const executablePath = process.env.SMOKE_BROWSER || ['/opt/pw-browsers/chromium'].find(existsSync);
if (!executablePath) {
  console.error('no browser for the bench (set SMOKE_BROWSER)');
  process.exit(2);
}
mkdirSync(out, { recursive: true });

// the street, worked out in a node of its own (crowd.node.mjs loads the game's modules under a DOM stand-in, which
// must not leak into this process's vite and browser)
const handed = JSON.parse(
  execFileSync(
    process.execPath,
    [
      '--input-type=module',
      '-e',
      `const { crowdScene } = await import(${JSON.stringify(new URL('./crowd.node.mjs', import.meta.url).href)});
       const sc = await crowdScene({ hand: ${args.includes('--hand')} });
       process.stdout.write(JSON.stringify({ source: sc.source, lanes: sc.lanesMap, blocks: sc.blocks, strip: sc.strip, lineX: sc.lineX, stands: sc.stands }));`,
    ],
    { encoding: 'utf8', maxBuffer: 64 << 20 },
  ),
);

let code = 0;
let browser = null;
const reports = [];
try {
  const server = await createServer({ root: process.cwd(), logLevel: 'error', server: { port, strictPort: true, hmr: false } });
  await server.listen();
  browser = await puppeteer.launch({
    executablePath,
    headless: true,
    args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--no-sandbox', '--window-size=1600,1000'],
    defaultViewport: { width: 1600, height: 1000 },
  });
  for (const view of views.length ? views : ALL) {
    const page = await browser.newPage();
    const pageErrors = [];
    page.on('console', (m) => m.type() === 'error' && pageErrors.push(m.text()));
    page.on('pageerror', (e) => pageErrors.push(String(e.stack || e.message)));
    await page.evaluateOnNewDocument((d) => {
      window.__crowdScene = d;
    }, handed);
    try {
      await page.goto(`http://localhost:${port}/scripts/bench/crowd.html?view=${view}&seed=${seed}`, { waitUntil: 'load', timeout: 120000 });
      await page.waitForFunction(() => window.__bench, { timeout: 300000, polling: 500 });
      await new Promise((r) => setTimeout(r, 300));
      const report = await page.evaluate(() => window.__bench);
      const shot = join(out, `crowd-${view}.png`);
      await page.screenshot({ path: shot });
      if (report.errors.length || pageErrors.length) code = 1;
      if (view !== 'cpu' && report.stats.mode !== 'skin') {
        code = 1;
        pageErrors.push(`the crowd fell back to ${report.stats.mode} (the bone texture failed?)`);
      }
      reports.push(report);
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
const eye = reports.find((r) => r.view === 'eye');
const cpu = reports.find((r) => r.view === 'cpu');
if (eye?.timing) {
  const t = eye.timing;
  const verdict = t.skinCost > 3 ? 'OVER 3 ms: the fallback (CROWD_MODE cpu) is called for' : 'within 3 ms: the skin stays';
  console.log(
    `crowd bench: ${eye.source} lanes; at his eye ${t.eyeNone} ms a frame without the crowd, ${t.eyeCrowd} with (+${t.crowdAtEye}); ` +
      `above ${t.aboveNone} → ${t.aboveCrowd} (+${t.crowdAbove}); the skinning alone ${t.skinCost} ms (${verdict}); ` +
      `update ${eye.updateMs} ms a step in the page; ${eye.stats.shown} shown, ${eye.stats.triangles} triangles, ${eye.calls} draw calls` +
      (cpu?.timing ? `; the fallback: +${cpu.timing.crowdAtEye} ms at the eye, ${cpu.stats.shown} shown, update ${cpu.updateMs} ms` : ''),
  );
}
process.exit(code);
