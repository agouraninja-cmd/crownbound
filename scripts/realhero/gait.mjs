// The hero's gait, photographed frame by frame in the real game (a build): he is stepped by hand at sixty steps
// a second (no frame rate decides anything), running or walking down the open meadow, and at steady pace a
// frame is drawn from his side at even moments of one stride — a contact sheet of the cycle.
//   node scripts/realhero/gait.mjs <distDir> <outPrefix> [hero=real|classic] [gait=run|sprint|walk] [n=10] [port=5244]
// Writes <outPrefix>-<gait>.png (the strip) and prints his speed, his steps a second and his foot's top height.
import fs from 'node:fs';
import { existsSync } from 'node:fs';
import { spawn } from 'node:child_process';
import puppeteer from 'puppeteer-core';

const [, , dist, prefix, ...rest] = process.argv;
const opt = Object.fromEntries(rest.map((a) => a.split('=')));
const hero = opt.hero || 'real';
const gaits = (opt.gait || 'run,sprint').split(',');
const n = +(opt.n || 10);
const port = +(opt.port || 5244);
const BROWSERS = ['C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe', 'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe', 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'];
const server = spawn(process.execPath, ['node_modules/vite/bin/vite.js', 'preview', '--outDir', dist, '--port', String(port), '--strictPort'], { stdio: 'ignore' });
await new Promise((r) => setTimeout(r, 2500));
const browser = await puppeteer.launch({
  executablePath: process.env.SMOKE_BROWSER || BROWSERS.find(existsSync), headless: true,
  args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--no-sandbox'], defaultViewport: { width: 380, height: 600 },
});
const page = await browser.newPage();
const errors = [];
page.on('pageerror', (e) => errors.push(String(e.stack || e.message)));
await page.evaluateOnNewDocument(() => localStorage.setItem('crownbound_ai', 'off'));
try {
  await page.goto(`http://localhost:${port}/?smoke=1&intro=0&hour=13&village=in&flaxwife=in&clerkwife=in&farmer=in&weaver=in&chandler=in&lock=0&hero=${hero}${opt.outfit ? '&outfit=' + opt.outfit : ''}`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => window.__game?.player, { timeout: 90000 });
  if (hero === 'real') await page.waitForFunction(() => window.__game.player.mesh?.real, { timeout: 60000 }).catch(() => {});
  await new Promise((r) => setTimeout(r, 1500));
  for (const gait of gaits) {
    const out = await page.evaluate(async (gait, n) => {
      const g = window.__game, p = g.player, DT = 1 / 60;
      const key = (code, down) => window.dispatchEvent(new KeyboardEvent(down ? 'keydown' : 'keyup', { code }));
      const keys = gait === 'walk' ? ['KeyW', 'KeyC'] : gait === 'sprint' ? ['KeyW', 'ShiftLeft'] : ['KeyW'];
      p.respawn(-2, -9);
      p.update(DT, 0, []);
      for (const k of keys) key(k, true);
      const step = () => p.update(DT, 0, []); // yaw 0: he heads toward -z, nothing in his way
      for (let i = 0; i < 90; i++) step(); // up to pace
      // his steps a second, from the animator's own footfalls
      let falls = 0;
      const was = p.onFootstep;
      p.onFootstep = () => falls++;
      let top = 0;
      const t0 = 60;
      for (let i = 0; i < t0; i++) {
        step();
        const f = p.mesh.legs[0].foot.getWorldPosition(new (p.mesh.group.position.constructor)());
        top = Math.max(top, f.y - p.pos.y);
      }
      p.onFootstep = was;
      const rate = falls / (t0 * DT);
      const speed = Math.hypot(p.vel.x, p.vel.y);
      const cycle = 2 / rate; // seconds a stride (both feet)
      const frames = [];
      const cam = g.camera;
      // the meadow's grass and flowers hidden while he is drawn: they stand in front of his legs from the side
      const hidden = [];
      g.scene.traverse((o) => { if (o.isMesh && o.visible && /grass|meadow|flower|undergrowth|flora/.test(o.name + (o.parent?.name || ''))) { o.visible = false; hidden.push(o); } });
      for (let k = 0; k < n; k++) {
        for (let i = 0; i < Math.max(1, Math.round(cycle / n / DT)); i++) step();
        p.mesh.group.updateMatrixWorld(true);
        cam.position.set(p.pos.x + 3.1, p.pos.y + 1.05, p.pos.z);
        cam.lookAt(p.pos.x, p.pos.y + 0.78, p.pos.z);
        cam.updateMatrixWorld();
        g.renderer.render(g.scene, cam);
        frames.push(g.renderer.domElement.toDataURL('image/png'));
      }
      for (const o of hidden) o.visible = true;
      for (const k of keys) key(k, false);
      for (let i = 0; i < 60; i++) step();
      return { frames, rate: +rate.toFixed(2), speed: +speed.toFixed(2), footTop: +top.toFixed(3) };
    }, gait, n);
    const files = out.frames.map((d, k) => { const f = `${prefix}-${gait}-${k}.png`; fs.writeFileSync(f, Buffer.from(d.split(',')[1], 'base64')); return f; });
    console.log(gait, JSON.stringify({ speed: out.speed, stepsPerSecond: out.rate, footTop: out.footTop, frames: files.length }));
  }
  if (errors.length) console.log('ERRORS', errors.slice(0, 5));
} finally {
  await browser.close();
  server.kill();
}
