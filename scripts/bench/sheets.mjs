// Drive scripts/bench/sheets.html (the course catalogue, the Degrees and the library's
// books at the scale of the ten peaks) in a headless browser and check what it reports:
//   node scripts/bench/sheets.mjs [scene…]       wide (1280×800) and phone-sized (375×667)
// Served by the dev server on the bench's own port:  npx vite --port 5251 --strictPort
// Pictures: scripts/bench/sheets-<scene>-<width>.png. Exits 1 on any failure.
import { existsSync } from 'node:fs';
import puppeteer from 'puppeteer-core';

const executablePath = process.env.SMOKE_BROWSER || '/opt/pw-browsers/chromium';
if (!existsSync(executablePath)) {
  console.error(`No browser at ${executablePath} (set SMOKE_BROWSER)`);
  process.exit(2);
}
const port = process.env.BENCH_PORT || 5251;
const base = `http://localhost:${port}/scripts/bench/sheets.html`;
const SCENES = {
  catalogue: (r) => [
    ['opens on the hall of his next class', !!r.firstTab],
    [`every hall drawn (${r.hallSwitches} switches), the worst under 250 ms (${r.worstSwitchMs?.toFixed(0)})`, r.hallSwitches >= 40 && r.worstSwitchMs < 250],
    [`every peak's Degrees, the worst under 250 ms (${r.worstDegreesMs?.toFixed(0)})`, r.worstDegreesMs < 250],
    ['the Degrees open on his major’s peak, his studies first', r.degreesPeak === 'Goldmark' && r.mine],
    ['a tab pressed keeps the focus (on the tab now chosen)', r.focusAfterTab && r.focusAfterTab !== 'BODY'],
    ['← → still move between the halls after it', r.afterArrow && r.focusAfterArrow !== 'BODY'],
    ['Esc still closes it', r.closedByEsc],
    [`no lesson file fetched (${r.lessonFilesFetched})`, r.lessonFilesFetched === 0],
    ['no sideways scroll', !r.overflowX],
    [`the list keeps room to read (${r.bodyHeight?.toFixed(0)}px)`, r.bodyHeight >= 200],
  ],
  search: (r) => [
    ['the Degrees open on his major’s peak', r.degreesPeak === 'Goldmark'],
    ['"nurse" finds nursing', r.nurse >= 1],
    ['"Spánish" finds Spanish (accents do not matter)', r.espanol >= 1],
    ['"ACCT 101" finds the degrees that hold it', r.code >= 2],
    ['"PhD" finds the doctorate', r.phd >= 1],
    ['what he types is shown escaped', r.escaped],
    ['blank words count as no search', /degrees on/.test(r.blankCount)],
    ['Esc in the box clears it first', r.clearedByEsc],
  ],
  'book-lang': (r) => [
    ['the book has its chapters', r.chapters >= 4],
    [`its phrases, translations and listening are on the pages (${r.kinds})`, ['lib-phrases', 'lib-translate', 'lib-check'].every((k) => r.kinds?.includes(k))],
    [`one lesson file fetched (${r.lessonFilesFetched})`, r.lessonFilesFetched <= 1],
    ['no sideways scroll', !r.overflowX],
  ],
  'book-lab': (r) => [
    ['the book has its chapters', r.chapters >= 4],
    [`its labs and problems are on the pages (${r.kinds})`, ['lib-lab', 'lib-solve'].every((k) => r.kinds?.includes(k))],
    [`one lesson file fetched (${r.lessonFilesFetched})`, r.lessonFilesFetched <= 1],
    ['no sideways scroll', !r.overflowX],
  ],
  bookcase: (r) => [
    [`${r.peak}'s bookcase: a book a class (${r.books} of ${r.classes})`, r.books === r.classes && r.classes >= 50],
    [`opens in under 400 ms (${r.openMs?.toFixed(0)})`, r.openMs < 400],
    ['the focus is on a book', r.focusOnBook],
    [`no lesson file fetched (${r.lessonFilesFetched})`, r.lessonFilesFetched === 0],
    ['no sideways scroll', !r.overflowX],
  ],
};
const names = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(SCENES);
const browser = await puppeteer.launch({ executablePath, headless: true, args: ['--no-sandbox', '--disable-gpu'] });
let failures = 0;
const quiet = (t) => /^\[vite\]/.test(t) || /fonts\.(googleapis|gstatic)\.com/.test(t) || /Failed to load resource/.test(t);
try {
  for (const name of names) {
    for (const [w, h] of [[1280, 800], [375, 667]]) {
      const page = await browser.newPage();
      const errors = [];
      page.on('console', (m) => m.type() === 'error' && !quiet(m.text()) && errors.push(m.text()));
      page.on('pageerror', (e) => errors.push(String(e)));
      await page.setViewport({ width: w, height: h });
      await page.goto(`${base}?scene=${name}`, { waitUntil: 'load', timeout: 60000 });
      await page.waitForFunction(() => window.__bench?.ready, { timeout: 60000 });
      const r = await page.evaluate(() => window.__bench);
      await page.screenshot({ path: `scripts/bench/sheets-${name}-${w}.png` });
      for (const [label, pass] of [...SCENES[name](r), ['no error', !r.error && !errors.length]]) {
        if (!pass) failures++;
        console.log(`${pass ? 'ok  ' : 'FAIL'} ${name} @${w}: ${label}`);
      }
      if (r.error || errors.length) console.log('     ', r.error ?? '', errors.join(' | '));
      await page.close();
    }
  }
} finally {
  await browser.close();
}
console.log(failures ? `\n${failures} failed` : '\nall good');
process.exit(failures ? 1 : 0);
