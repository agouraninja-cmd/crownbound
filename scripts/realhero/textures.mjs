// The hero's textures, from MakeHuman's CC0 system assets, made web-sized
// (resized and re-encoded in a headless browser's canvas: no image tools needed).
//   node scripts/realhero/textures.mjs [MH_DIR]
import fs from 'node:fs';
import { existsSync } from 'node:fs';
import puppeteer from 'puppeteer-core';

const MH = (process.argv[2] || 'C:/Users/agour/mhdata').replace(/\\/g, '/');
const S = MH + '/sys/';
const OUT = 'public/hero/';
const JOBS = [
  // [source, out, size, type, quality]
  ['skins/young_caucasian_male/young_lightskinned_male_diffuse.png', 'skin.jpg', 2048, 'image/jpeg', 0.88],
  ['eyes/materials/brownlight_eye.png', 'eye.png', 512, 'image/png'],
  ['eyebrows/eyebrow001/eyebrow001.png', 'brow.png', 256, 'image/png'],
  ['eyelashes/eyelashes01/eyelashes01.png', 'lash.png', 256, 'image/png'],
  ['hair/short02/short02_diffuse.png', 'hair.png', 1024, 'image/png'],
  ['hair/short02/short02_normal.png', 'hairn.jpg', 1024, 'image/jpeg', 0.9],
];
const BROWSERS = [
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
];
const browser = await puppeteer.launch({ executablePath: process.env.SMOKE_BROWSER || BROWSERS.find(existsSync), headless: true, args: ['--no-sandbox'] });
const page = await browser.newPage();
await page.setContent('<canvas id=c></canvas>');
for (const [src, out, size, type, q] of JOBS) {
  const b64 = fs.readFileSync(S + src).toString('base64');
  const url = await page.evaluate(async (b64, size, type, q) => {
    const img = new Image();
    img.src = 'data:image/png;base64,' + b64;
    await img.decode();
    const c = document.getElementById('c');
    c.width = c.height = size;
    const g = c.getContext('2d');
    g.clearRect(0, 0, size, size);
    if (type === 'image/jpeg') { g.fillStyle = '#fff'; g.fillRect(0, 0, size, size); } // a JPEG has no alpha: what was clear reads as white, not black
    g.imageSmoothingQuality = 'high';
    g.drawImage(img, 0, 0, size, size);
    return c.toDataURL(type, q);
  }, b64, size, type, q);
  const buf = Buffer.from(url.split(',')[1], 'base64');
  fs.writeFileSync(OUT + out, buf);
  console.log(out, (buf.length / 1024).toFixed(0), 'KB');
}
await browser.close();
