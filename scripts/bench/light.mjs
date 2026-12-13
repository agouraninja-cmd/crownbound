// The lighting bench: the real game photographed from named views at named
// hours, so a change to the light, the shadows, the fog or the grade can be
// judged by eye, before against after.
//
//   npx vite build --outDir <dir>
//   node scripts/bench/light.mjs <dir> <out-prefix> [view…] [scale=1] [port=5207]
//
// Each view is a place he stands, a way the eye looks and an hour of the
// pinned sky; the picture goes to <out-prefix>-<view>.png. No view named:
// all of them. scale=2 takes the pictures at twice the pixels (for a person
// to look at; 1 is enough to judge a change). The browser is SMOKE_BROWSER,
// else the cloud container's chromium. It loads the game on a blank save
// with the opening skipped and every villager within, as the smoke suite does.
import { spawn } from 'node:child_process';
import puppeteer from 'puppeteer-core';

const [dir, prefix, ...rest] = process.argv.slice(2);
if (!dir || !prefix) {
  console.error('usage: node scripts/bench/light.mjs <built dir> <out-prefix> [view…] [scale=1] [port=5207]');
  process.exit(2);
}
const opts = Object.fromEntries(rest.filter((a) => a.includes('=')).map((a) => a.split('=')));
const asked = rest.filter((a) => !a.includes('='));
const PORT = Number(opts.port) || 5207;
const SCALE = Number(opts.scale) || 1;

// at: where he stands [x, z] (or master: a master's id — he stands on that place's ceremony mark);
// peak: a peak of Highstrand to be set down on first (at its gate or dock: the eye as it falls);
// view: [yaw, pitch, dist] of the eye about him
export const VIEWS = {
  'green-noon': { hour: 13, at: [-5, 4], view: [-2.6, 0.25, 7] },
  'green-wide': { hour: 13, at: [-2, 6], view: [-2.2, 0.42, 14] },
  'lane-noon': { hour: 11, at: [-14, -9], view: [0.9, 0.22, 9] },
  'golden': { hour: 17.25, at: [-5, 4], view: [-2.6, 0.25, 7] },
  'golden-wide': { hour: 17.25, at: [-2, 6], view: [0.6, 0.3, 14] },
  'sunset': { hour: 18.05, at: [-2, 6], view: [0.6, 0.22, 12] },
  'night': { hour: 22, at: [-2, 6], view: [-2.2, 0.42, 14] },
  'night-lane': { hour: 21.5, at: [-14, -9], view: [0.9, 0.22, 9] },
  'hovel': { hour: 13, at: [-9.4, 2.4], view: [-0.6, 0.35, 3] },
  'idonea': { hour: 15, master: 'idonea', view: [0, 0.2, 9] },
  'idonea-night': { hour: 22, master: 'idonea', view: [0, 0.2, 9] },
  'commons': { hour: 13, peak: 'commons', view: [0, 0.25, 9] },
  'coppercrown': { hour: 16.5, peak: 'tech', view: [0, 0.3, 11] },
};

const names = asked.length ? asked : Object.keys(VIEWS);
const server = spawn('npx', ['vite', 'preview', '--port', String(PORT), '--strictPort', '--outDir', dir], {
  stdio: 'ignore',
  detached: true,
});
const stop = () => {
  try {
    process.kill(-server.pid, 'SIGTERM');
  } catch {}
};
process.on('exit', stop);

for (let i = 0; i < 80; i++) {
  try {
    if ((await fetch(`http://localhost:${PORT}/`)).ok) break;
  } catch {}
  await new Promise((r) => setTimeout(r, 300));
}

const browser = await puppeteer.launch({
  executablePath: process.env.SMOKE_BROWSER || '/opt/pw-browsers/chromium',
  headless: true,
  args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--no-sandbox', '--window-size=1280,800'],
  defaultViewport: { width: 1280, height: 800, deviceScaleFactor: SCALE },
});
const errors = [];
try {
  for (const name of names) {
    const v = VIEWS[name];
    if (!v) throw new Error(`no view "${name}" (views: ${Object.keys(VIEWS).join(', ')})`);
    const page = await browser.newPage();
    page.on('pageerror', (e) => errors.push(`${name}: ${e.message}`));
    page.on('console', (m) => m.type() === 'error' && errors.push(`${name}: ${m.text()}`));
    await page.evaluateOnNewDocument(() => localStorage.setItem('crownbound_ai', 'off'));
    await page.goto(`http://localhost:${PORT}/?smoke=1&intro=0&hour=${v.hour}&flaxwife=in&clerkwife=in&farmer=in&village=in&lock=0`, { waitUntil: 'load' });
    await page.waitForFunction(() => window.__game?.player, { timeout: 120000 });
    await new Promise((r) => setTimeout(r, 2500));
    if (v.peak) {
      await page.evaluate((id) => window.__game.places.enter(id), v.peak);
      await page.waitForFunction((id) => window.__game.places.peak() === (id === 'commons' ? 'commons' : id), { timeout: 120000 }, v.peak);
      await new Promise((r) => setTimeout(r, 3000));
      await page.evaluate(([pitch, dist]) => {
        const g = window.__game;
        g.orbitCam.setView(g.player.facing + Math.PI, pitch, dist);
      }, v.view.slice(1));
    } else {
      await page.evaluate(([at, master, yaw, pitch, dist]) => {
        const g = window.__game;
        if (master) {
          const m = g.layout.LAYOUT.masters[master].ceremony;
          g.player.teleport(m.x, m.z);
          yaw += m.facing; // (the eye's yaw as given, turned with the mark)
        } else g.player.teleport(at[0], at[1]);
        g.player.faceYaw(yaw + Math.PI);
        g.orbitCam.setView(yaw, pitch, dist);
      }, [v.at ?? null, v.master ?? null, ...v.view]);
    }
    // a few frames for the eye and the shadow box to settle (~3 a second in software)
    await new Promise((r) => setTimeout(r, 4000));
    const info = await page.evaluate(() => ({ calls: window.__game.renderer.info.render.calls, triangles: window.__game.renderer.info.render.triangles }));
    await page.screenshot({ path: `${prefix}-${name}.png` });
    console.log(`${name}: ${info.calls} calls, ${info.triangles} triangles → ${prefix}-${name}.png`);
    await page.close();
  }
} finally {
  await browser.close();
  stop();
}
if (errors.length) {
  console.error('ERRORS:\n' + errors.join('\n'));
  process.exit(1);
}
