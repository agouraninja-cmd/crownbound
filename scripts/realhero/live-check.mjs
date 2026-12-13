// Load the deployed game with the realistic hero and say whether the body came on, and any page errors.
//   node scripts/realhero/live-check.mjs [url]
import { existsSync } from 'node:fs';
import puppeteer from 'puppeteer-core';
const url = process.argv[2] || 'https://agouraninja-cmd.github.io/crownbound/';
const B = ['C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe', 'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe'];
const browser = await puppeteer.launch({ executablePath: process.env.SMOKE_BROWSER || B.find(existsSync), headless: true, args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--no-sandbox'], defaultViewport: { width: 900, height: 900 } });
const page = await browser.newPage();
const errors = [];
page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
page.on('pageerror', (e) => errors.push(String(e.message)));
await page.evaluateOnNewDocument(() => localStorage.setItem('crownbound_ai', 'off'));
await page.goto(url + '?smoke=1&intro=0&hero=real', { waitUntil: 'load', timeout: 120000 });
await page.waitForFunction(() => window.__game?.player?.mesh?.real, { timeout: 120000 }).catch(() => {});
const real = await page.evaluate(() => window.__game?.player?.mesh?.real?.meshes.map((m) => m.name));
await page.screenshot({ path: process.argv[3] || 'scripts/realhero/shots/live.png' });
console.log(JSON.stringify({ real, errors: errors.slice(0, 5) }));
await browser.close();
