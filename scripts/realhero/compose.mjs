import fs from 'node:fs';
import { existsSync } from 'node:fs';
import puppeteer from 'puppeteer-core';
const [, , out, title, ...pairs] = process.argv; // pairs: label=path
const B = ['C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe', 'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe'];
const browser = await puppeteer.launch({ executablePath: B.find(existsSync), headless: true, args: ['--no-sandbox'] });
const page = await browser.newPage();
await page.setViewport({ width: 40 + (process.argv.length - 4) * 490, height: 700 });
const cells = pairs.map((p) => { const [l, f] = p.split('='); return `<figure><img src="data:image/png;base64,${fs.readFileSync(f).toString('base64')}"><figcaption>${l}</figcaption></figure>`; }).join('');
await page.setContent(`<body style="margin:0;background:#e9dcbc;font:20px Georgia;color:#2a2018"><h2 style="margin:12px 16px 4px">${title}</h2><div style="display:flex;gap:10px;padding:8px 12px;flex-wrap:wrap">${cells}</div><style>figure{margin:0}img{height:520px;display:block;border:1px solid #8a744f}figcaption{text-align:center;padding:6px}</style></body>`);
const h = await page.evaluate(() => document.body.scrollHeight), w = await page.evaluate(() => document.body.scrollWidth);
await page.setViewport({ width: Math.max(w, 400), height: h });
await page.screenshot({ path: out, fullPage: true });
await browser.close();
