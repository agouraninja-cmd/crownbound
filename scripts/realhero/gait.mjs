// The hero's gait, photographed frame by frame in the real game (a build): he is stepped by hand at sixty steps
// a second (no frame rate decides anything), running or walking down the open meadow, and at steady pace a
// frame is drawn from his side at even moments of one stride — a contact sheet of the cycle.
//   node scripts/realhero/gait.mjs <distDir> <outPrefix> [hero=real|classic] [gait=walk|run|sprint|crouch] [n=10] [port=5244]
// Writes <outPrefix>-<gait>-<frame>.png and prints his speed, his steps a second and his foot's top height.
import fs from 'node:fs';
import { existsSync } from 'node:fs';
import { spawn } from 'node:child_process';
import puppeteer from 'puppeteer-core';

const [, , dist, prefix, ...rest] = process.argv;
const opt = Object.fromEntries(rest.map((a) => a.split('=')));
const hero = opt.hero || 'real';
const gaits = (opt.gait || (hero === 'real' ? 'walk,run,sprint' : 'run,sprint')).split(',');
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
await page.evaluateOnNewDocument(() => {
  sessionStorage.setItem('crownbound:action', 'guest');
  localStorage.setItem('crownbound_ai', 'off');
});
try {
  await page.goto(`http://localhost:${port}/?smoke=1&intro=0&hour=13&village=in&flaxwife=in&clerkwife=in&farmer=in&weaver=in&chandler=in&lock=0&hero=${hero}${opt.outfit ? '&outfit=' + opt.outfit : ''}`, { waitUntil: 'load', timeout: 90000 });
  await page.waitForFunction(() => window.__game?.player, { timeout: 90000 });
  if (hero === 'real') await page.waitForFunction(() => window.__game.player.mesh?.real, { timeout: 60000 });
  await new Promise((r) => setTimeout(r, 1500));
  for (const gait of gaits) {
    const out = await page.evaluate(async (gait, n) => {
      const g = window.__game, p = g.player, DT = 1 / 60;
      const key = (code, down) => window.dispatchEvent(new KeyboardEvent(down ? 'keydown' : 'keyup', { code }));
      const keys = gait === 'crouch' ? ['KeyW', 'KeyC'] : gait === 'sprint' ? ['KeyW', 'ShiftLeft'] : ['KeyW'];
      p.respawn(-2, -9);
      p.update(DT, 0, []);
      if (p.jogging !== undefined && p.jogging !== (gait === 'run')) {
        key('KeyR', true);
        key('KeyR', false);
      }
      for (const k of keys) key(k, true);
      const step = () => p.update(DT, 0, []); // yaw 0: he heads toward -z, nothing in his way
      for (let i = 0; i < 90; i++) step(); // up to pace
      // his steps a second, from the animator's own footfalls
      const falls = [];
      const was = p.onFootstep;
      p.onFootstep = () => falls.push(p.time);
      let top = 0;
      const walk = p.mesh.real && gait === 'walk';
      let left = 0, right = 0, straight = Infinity, bent = 0;
      const chest = [], elbow = [];
      let lastKnee, kneeStep = 0;
      const point = new (p.mesh.group.position.constructor)();
      const checkElbows = () => {
        for (const { upper, fore } of p.mesh.arms) {
          // Measure outward from each shoulder in chest space, independent of his turn.
          point.copy(fore.position).applyQuaternion(upper.quaternion);
          if (Math.sign(upper.position.x) * point.x < .03) throw Error('Walking elbow too close to the tunic');
        }
      };
      const clearance = (leg, z) => {
        leg.foot.localToWorld(point.set(0, -0.07, z));
        return point.y - p.groundAt(point.x, point.z, p.pos.y + 0.25);
      };
      const t0 = 100;
      for (let i = 0; i < t0; i++) {
        step();
        top = Math.max(top, p.mesh.legs[0].foot.getWorldPosition(point).y - p.pos.y);
        // A walk always has a heel or toe down, even as the other leg swings.
        if (walk && p.mesh.legs.every(leg => Math.min(clearance(leg, -0.012), clearance(leg, 0.227)) > 0.02)) {
          throw Error('Both boots left the ground during the walk');
        }
        if (walk) {
          checkElbows();
          const shift = p.mesh.roller.position.x, knee = p.mesh.legs[0].shin.rotation.x;
          chest.push(p.mesh.chest.rotation.x);
          elbow.push(p.mesh.arms[0].fore.rotation.x);
          if (lastKnee !== undefined) kneeStep = Math.max(kneeStep, Math.abs(knee - lastKnee));
          lastKnee = knee;
          left = Math.min(left, shift);
          right = Math.max(right, shift);
          straight = Math.min(straight, knee);
          bent = Math.max(bent, knee);
        }
      }
      p.onFootstep = was;
      if (falls.length < 2) throw Error('Missing footfalls for ' + gait);
      const rate = (falls.length - 1) / (falls.at(-1) - falls[0]);
      const speed = Math.hypot(p.vel.x, p.vel.y);
      if (walk && (p.crouching || speed > 1.8 || rate > 2.3)) throw Error('Expected an upright walk');
      if (walk && (left > -.025 || right < .025)) throw Error(`Missing weight transfer (${left}, ${right})`);
      if (walk && (straight > .35 || bent < .8)) throw Error(`Unexpected walking knee range (${straight}, ${bent})`);
      const range = a => Math.max(...a) - Math.min(...a);
      if (walk && (range(chest) < .025 || range(elbow) < .18)) throw Error('Rigid walking torso or elbow');
      if (walk && kneeStep > .14) throw Error(`Walking knee snapped by ${kneeStep} radians in one frame`);
      if (p.mesh.real && gait === 'run' && speed < 3) throw Error('R did not switch to jogging');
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
      if (walk) {
        // The stick and the empty hand use different arm poses.
        const unarmed = p.unarmed;
        p.setUnarmed(!unarmed);
        for (let i = 0; i < Math.ceil(cycle / DT); i++) {
          step();
          checkElbows();
        }
        p.setUnarmed(unarmed);
      }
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
