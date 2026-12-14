// Photograph the hero in the real game (a build), close up, from named views.
//   node scripts/realhero/shot.mjs <distDir> <outPrefix> [hero=real|classic] [views=front,side,back,face,quarter] [hour=13] [port=5243] [pose=stand|walk|run|swing|sit]
import { existsSync } from 'node:fs';
import { spawn } from 'node:child_process';
import puppeteer from 'puppeteer-core';

const [, , dist, prefix, ...rest] = process.argv;
const opt = Object.fromEntries(rest.map((a) => a.split('=')));
const hero = opt.hero || 'real';
const views = (opt.views || 'front,quarter,side,back,face').split(',');
const port = +(opt.port || 5243);
const BROWSERS = ['C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe', 'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe', 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'];
const viteBin = existsSync('node_modules/vite/bin/vite.js') ? 'node_modules/vite/bin/vite.js' : new URL('../../../../node_modules/vite/bin/vite.js', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const server = spawn(process.execPath, [viteBin, 'preview', '--outDir', dist, '--port', String(port), '--strictPort'], { stdio: 'ignore' });
await new Promise((r) => setTimeout(r, 2500));
const browser = await puppeteer.launch({
  executablePath: process.env.SMOKE_BROWSER || BROWSERS.find(existsSync), headless: true,
  args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--no-sandbox'], defaultViewport: { width: +(opt.w || 900), height: +(opt.h || 1100), deviceScaleFactor: +(opt.dpr || 1) },
});
const page = await browser.newPage();
const errors = [];
page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
page.on('pageerror', (e) => errors.push(String(e.stack || e.message)));
await page.evaluateOnNewDocument((slow) => {
  localStorage.setItem('crownbound_ai', 'off');
  if (slow) {
    const real = performance.now.bind(performance);
    const t0 = real();
    performance.now = () => t0 + (real() - t0) * slow;
  }
}, opt.slow ? +opt.slow : 0);
try {
  await page.goto(`http://localhost:${port}/?smoke=1&intro=0&hour=${opt.hour || 13}&village=in&flaxwife=in&clerkwife=in&farmer=in&weaver=in&chandler=in&lock=0&hero=${hero}${opt.outfit ? "&outfit=" + opt.outfit : ""}`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => window.__game?.player, { timeout: 90000 });
  if (hero === 'real') await page.waitForFunction(() => window.__game.player.mesh?.real || window.__heroReady, { timeout: 60000 }).catch(() => {});
  await new Promise((r) => setTimeout(r, 1500));
  // stand him in the open on the green, facing south-east
  await page.evaluate((pose, face) => {
    const g = window.__game, p = g.player;
    p.teleport?.(0.5, -1.5) ?? p.pos.set(0.5, p.pos.y, -1.5);
    if (face != null) p.faceYaw ? p.faceYaw(face) : (p.facing = face);
    window.__pose = pose;
  }, opt.pose || 'stand', opt.face != null ? +opt.face : null);
  await new Promise((r) => setTimeout(r, 800));
  const info = await page.evaluate(() => {
    const p = window.__game.player;
    const r = p.mesh?.real;
    return { real: !!r, parts: r ? r.meshes.map((m) => m.name + ':' + m.geometry.index.count / 3) : null, facing: p.facing, pos: [p.pos.x, p.pos.y, p.pos.z] };
  });
  console.log(JSON.stringify(info));
  if (opt.cost) {
    const cost = await page.evaluate(async () => {
      const g = window.__game; g.orbitCam.setView(g.player.facing + Math.PI, 0.3, 4.6); g.orbitCam.snap?.();
      await new Promise((r) => setTimeout(r, 1500));
      const r = g.renderer; const o = r.info.autoReset; r.info.autoReset = false; r.info.reset();
      await new Promise((res) => requestAnimationFrame(() => requestAnimationFrame(res)));
      const out = { calls: r.info.render.calls, triangles: r.info.render.triangles, programs: r.info.programs?.length };
      r.info.autoReset = o;
      // frame time over 30 frames (software rendering: only a comparison)
      const t0 = performance.now(); let n = 0;
      await new Promise((res) => { const f = () => (++n < 30 ? requestAnimationFrame(f) : res()); requestAnimationFrame(f); });
      out.msPerFrame = +((performance.now() - t0) / 30).toFixed(1);
      return out;
    });
    console.log('COST', JSON.stringify(cost));
  }
  if (opt.hide) await page.evaluate((names) => { for (const m of window.__game.player.mesh.real.meshes) if (names.includes(m.name.replace('real-', ''))) m.visible = false; }, opt.hide.split(','));
  const VIEW = { front: [0, 0.05, 2.1], quarter: [0.75, 0.12, 2.1], side: [Math.PI / 2, 0.05, 2.1], back: [Math.PI, 0.1, 2.3], face: [0.35, 0.02, 1.2], far: [0.6, 0.2, 5], hand: [1.3, -0.1, 0.9] };
  for (const v of views) {
    const [dy, pitch, dist] = VIEW[v];
    await page.evaluate((dy, pitch, dist, face) => {
      const g = window.__game, p = g.player;
      // the camera sits behind the yaw: yaw = facing + π looks at his back; facing looks at his front
      g.orbitCam.setView(p.facing + dy, pitch, dist);
      if (face) g.orbitCam.setGaze?.(face);
      g.orbitCam.snap?.();
    }, dy, pitch, dist, v === 'face' ? 1.45 : v === 'hand' ? 0.85 : null);
    await new Promise((r) => setTimeout(r, 1200));
    const clip = opt.crop && v === 'face' ? (([x, y, w, h]) => ({ x, y, width: w, height: h }))(opt.crop.split(',').map(Number)) : undefined;
    await page.screenshot({ path: `${prefix}-${v}.png`, clip });
  }
  // actions: a burst of shots from the side while he does something
  const act = opt.act;
  if (act) {
    const burst = async (tag, n, gap) => {
      for (let k = 0; k < n; k++) {
        await page.evaluate(() => { const g = window.__game, p = g.player; if (!window.__burstYaw) window.__burstYaw = g.orbitCam.getView().yaw; g.orbitCam.setView(window.__burstYaw, 0.08, 2.8); g.orbitCam.snap?.(); });
        await new Promise((r) => setTimeout(r, gap));
        await page.screenshot({ path: `${prefix}-${tag}${k}.png` });
      }
    };
    if (act === 'walk' || act === 'run') {
      await page.keyboard.down('KeyD');
      if (act === 'run') await page.keyboard.down('ShiftLeft');
      await new Promise((r) => setTimeout(r, 1500));
      await burst(act, 4, 250);
      await page.keyboard.up('KeyD'); await page.keyboard.up('ShiftLeft');
    } else if (act === 'swing') {
      for (let k = 0; k < 3; k++) {
        await page.evaluate(() => { const p = window.__game.player; p.attack(); window.__mode = p.mode; });
        await burst('swing' + k + '-', 2, 120);
      }
    } else if (act === 'sit') {
      await page.evaluate(() => { const p = window.__game.player; p.teleport(-4.6 + 1.6, 6.2); });
      await new Promise((r) => setTimeout(r, 4500));
      await burst('sit', 1, 300);
    } else if (act === 'sleep') {
      await page.evaluate(() => { const g = window.__game; const w = g.wakeSpot; g.player.teleport(w.x, w.z); });
      await new Promise((r) => setTimeout(r, 600));
      await page.evaluate(() => window.__game.sleepAtCot());
      await new Promise((r) => setTimeout(r, 2200));
      await page.evaluate(() => { window.__close = null; });
      await page.screenshot({ path: `${prefix}-sleep.png` });
    } else if (act === 'jump') {
      await page.keyboard.press('Space');
      await burst('jump', 4, 150);
    }
  }
  if (opt.panel) {
    await page.evaluate(() => window.__game.openPanel('settings'));
    await new Promise((r) => setTimeout(r, 800));
    if (opt.panel === 'character') {
      await page.evaluate(() => document.querySelector('#settings-panel [data-tab="character"]')?.click());
      await new Promise((r) => setTimeout(r, 4000));
    } else {
      await page.evaluate(() => document.querySelector('[data-hero-look]')?.scrollIntoView());
      await new Promise((r) => setTimeout(r, 500));
    }
    await page.screenshot({ path: `${prefix}-panel-${opt.panel}.png` });
  }
  // close-ups: the camera put by hand just before each render (at a point on him, from a bearing about him)
  if (opt.close) {
    await page.evaluate(() => {
      const g = window.__game, r = g.renderer, orig = r.render.bind(r);
      r.render = (scene, cam) => {
        const c = window.__close;
        if (c && cam === g.camera) {
          const p = g.player, f = p.facing + c.bearing;
          const at = { x: p.pos.x, y: p.pos.y + c.y, z: p.pos.z };
          cam.position.set(at.x + Math.sin(f) * c.dist, at.y + c.up, at.z + Math.cos(f) * c.dist);
          cam.lookAt(at.x, at.y, at.z);
          cam.updateMatrixWorld();
        }
        return orig(scene, cam);
      };
    });
    const CLOSE = { head: [0, 1.48, 0.55, 0.02], head34: [0.7, 1.48, 0.55, 0.03], headside: [1.5, 1.48, 0.55, 0.02], hand1: [1.2, 0.8, 0.45, 0.05], hand0: [-1.2, 0.8, 0.45, 0.05], feet: [0.5, 0.15, 0.9, 0.25], feetside: [1.9, 0.1, 0.8, 0.1], feetback: [3.1, 0.1, 0.8, 0.15], torso: [0.3, 1.0, 1.25, 0.1], torsoback: [3.1, 1.0, 1.25, 0.15], torsoside: [1.57, 1.0, 1.25, 0.1], skirt: [0.5, 0.6, 1.1, 0.05] };
    for (const name of opt.close.split(',')) {
      const [bearing, y, dist, up] = CLOSE[name];
      await page.evaluate((c) => { window.__close = c; }, { bearing, y: hero === 'classic' ? y * 0.84 : y, dist: hero === 'classic' ? dist * 1.5 : dist, up });
      await new Promise((r) => setTimeout(r, 900));
      await page.screenshot({ path: `${prefix}-c-${name}.png` });
    }
    await page.evaluate(() => { window.__close = null; });
  }
  if (errors.length) console.log('ERRORS', errors.slice(0, 5));
} finally {
  await browser.close();
  server.kill();
}
