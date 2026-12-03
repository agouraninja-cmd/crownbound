// (scratch probe for the peaks runtime — deleted after use)
import puppeteer from 'puppeteer-core';
import { spawn } from 'node:child_process';
const PORT = 5243;
const OUT = process.env.SMOKE_OUT;
const server = spawn('npx', ['vite', 'preview', '--port', String(PORT), '--strictPort', '--outDir', OUT], { shell: true, stdio: 'ignore', detached: true });
const kill = () => { try { process.kill(-server.pid, 'SIGTERM'); } catch {} };
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
try {
  for (let i = 0; i < 60; i++) { try { if ((await fetch(`http://localhost:${PORT}/`)).ok) break; } catch {} await wait(350); }
  const browser = await puppeteer.launch({ executablePath: process.env.SMOKE_BROWSER, headless: true, args: ['--no-sandbox', '--use-gl=swiftshader', '--enable-unsafe-swiftshader'], protocolTimeout: 600000 });
  const page = await browser.newPage();
  page.on('console', (m) => console.log('page:', m.type(), m.text().slice(0, 300)));
  page.on('pageerror', (e) => console.log('pageerror:', e.message));
  await page.evaluateOnNewDocument(() => localStorage.setItem('crownbound_ai', 'off'));
  await page.goto(`http://localhost:${PORT}/?smoke=probe&hour=13&intro=0&flaxwife=in&clerkwife=in&thatcher=in&village=in`, { waitUntil: 'load' });
  await wait(3000);
  const cdp = await page.target().createCDPSession();
  await cdp.send('Debugger.enable');
  cdp.on('Debugger.paused', (e) => {
    console.log('PAUSED:', e.callFrames.slice(0, 25).map((f) => `${f.functionName}@${f.location.lineNumber}:${f.location.columnNumber}`).join(' < '));
    cdp.send('Debugger.resume').catch(() => {});
  });
  const step = async (label, fn) => {
    const t = Date.now();
    const p = page.evaluate(fn);
    const timer = setInterval(() => cdp.send('Debugger.pause').catch(() => {}), 20000);
    try { console.log(label, JSON.stringify(await p), `${Date.now() - t} ms`); } finally { clearInterval(timer); }
  };
  const settle = async (id) => {
    for (let i = 0; i < 300; i++) {
      const ok = await page.evaluate((id) => window.__game.places.peak() === id && !window.__game.places.travelling(), id);
      if (ok) return true;
      await wait(500);
    }
    return false;
  };
  for (const id of (process.argv[2] ?? 'tech,commons,tech').split(',')) {
    if (id.startsWith('cross:')) {
      const to = id.slice(6);
      await step(`cross ${to}`, new Function(`window.__game.places.crossBridge('${to}'); return 1;`));
      console.log('settled', to, await settle(to));
      await wait(3000);
      continue;
    }
    await step(`enter ${id}`, new Function(`window.__game.places.enter('${id}'); return 1;`));
    console.log('settled', id, await settle(id));
    await wait(3000);
  }
  await browser.close();
} catch (e) { console.log('ERR', e.message); } finally { kill(); }
