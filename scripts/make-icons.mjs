// The phone board's icon, drawn in code as everything in Crownbound is, and
// photographed to the PNG files a phone's Home Screen wants (an iPhone takes no
// SVG there): public/app/icon-180.png (apple-touch-icon), icon-192.png and
// icon-512.png (the web manifest), and — when the iOS project is there — the
// 1024px AppIcon and the launch screen's picture in ios/ (opaque PNGs: the App
// Store takes no icon with an alpha channel). Run it again only if the drawing
// below is changed:
//   node scripts/make-icons.mjs        (the browser is found as the smoke suite finds it)
import { existsSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer-core';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const BROWSERS = [
  process.env.SMOKE_BROWSER,
  '/opt/pw-browsers/chromium',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
];
const executablePath = BROWSERS.find((p) => p && existsSync(p));
if (!executablePath) {
  console.error('No Chrome or Edge found (set SMOKE_BROWSER to one).');
  process.exit(2);
}

// A gold crown on a square of the game's dark ink, a parchment rule about it:
// full-bleed (the phone rounds the corners itself), the crown well inside the
// middle so a round mask cuts nothing off.
const icon = (px) => `<!doctype html><html><body style="margin:0;background:#2b2014">
<svg xmlns="http://www.w3.org/2000/svg" width="${px}" height="${px}" viewBox="0 0 512 512">
  <defs>
    <radialGradient id="glow" cx="50%" cy="46%" r="60%">
      <stop offset="0" stop-color="#4a3622"/><stop offset="1" stop-color="#1f160d"/>
    </radialGradient>
    <linearGradient id="gold" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#f0d06a"/><stop offset="0.55" stop-color="#c9a227"/><stop offset="1" stop-color="#9a7716"/>
    </linearGradient>
  </defs>
  <rect width="512" height="512" fill="url(#glow)"/>
  <rect x="34" y="34" width="444" height="444" rx="6" fill="none" stroke="#b89a63" stroke-width="5" opacity="0.55"/>
  <rect x="48" y="48" width="416" height="416" rx="3" fill="none" stroke="#b89a63" stroke-width="2" opacity="0.4"/>
  <g transform="translate(0 6)">
    <path d="M128 330 L108 190 L184 244 L256 132 L328 244 L404 190 L384 330 Z" fill="url(#gold)" stroke="#2b2014" stroke-width="7" stroke-linejoin="round"/>
    <rect x="124" y="330" width="264" height="38" rx="8" fill="url(#gold)" stroke="#2b2014" stroke-width="7"/>
    <circle cx="108" cy="186" r="15" fill="#f0d06a" stroke="#2b2014" stroke-width="6"/>
    <circle cx="256" cy="128" r="17" fill="#f0d06a" stroke="#2b2014" stroke-width="6"/>
    <circle cx="404" cy="186" r="15" fill="#f0d06a" stroke="#2b2014" stroke-width="6"/>
    <circle cx="256" cy="349" r="11" fill="#8a2418" stroke="#2b2014" stroke-width="4"/>
    <circle cx="190" cy="349" r="8" fill="#2f5597" stroke="#2b2014" stroke-width="4"/>
    <circle cx="322" cy="349" r="8" fill="#6b3a8c" stroke="#2b2014" stroke-width="4"/>
  </g>
</svg></body></html>`;

// The launch screen (shown for the moment the app takes to open): the crown
// alone, small, on the same dark ink — the storyboard fills the screen with the
// picture's middle, so the crown is kept well inside it.
const splash = (px) => `<!doctype html><html><body style="margin:0;background:#2b2014">
<svg xmlns="http://www.w3.org/2000/svg" width="${px}" height="${px}" viewBox="0 0 2732 2732">
  <rect width="2732" height="2732" fill="#2b2014"/>
  <g transform="translate(1366 1366) scale(0.9) translate(-256 -250)">
    <path d="M128 330 L108 190 L184 244 L256 132 L328 244 L404 190 L384 330 Z" fill="#c9a227"/>
    <rect x="124" y="330" width="264" height="38" rx="8" fill="#c9a227"/>
    <circle cx="108" cy="186" r="15" fill="#c9a227"/>
    <circle cx="256" cy="128" r="17" fill="#c9a227"/>
    <circle cx="404" cy="186" r="15" fill="#c9a227"/>
  </g>
</svg></body></html>`;

const OUT = [
  ['public/app/icon-180.png', 180, icon],
  ['public/app/icon-192.png', 192, icon],
  ['public/app/icon-512.png', 512, icon],
];
const assets = 'ios/App/App/Assets.xcassets';
if (existsSync(path.join(root, assets))) {
  OUT.push([`${assets}/AppIcon.appiconset/AppIcon-512@2x.png`, 1024, icon]);
  for (const name of ['splash-2732x2732.png', 'splash-2732x2732-1.png', 'splash-2732x2732-2.png']) OUT.push([`${assets}/Splash.imageset/${name}`, 2732, splash]);
}

const browser = await puppeteer.launch({ executablePath, headless: true, args: ['--no-sandbox'] });
const page = await browser.newPage();
for (const [file, px, draw] of OUT) {
  await page.setViewport({ width: px, height: px, deviceScaleFactor: 1 });
  await page.setContent(draw(px));
  mkdirSync(path.dirname(path.join(root, file)), { recursive: true });
  await page.screenshot({ path: path.join(root, file), omitBackground: false });
  console.log(`${file}  ${px}×${px}`);
}
await browser.close();
