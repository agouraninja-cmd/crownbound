// Photograph and check the writing desk (scripts/bench/writer.html):
//   node scripts/bench/writer.mjs              every scene, wide (1280×800) and narrow (900×700)
//   node scripts/bench/writer.mjs half keys    just the scenes named
// Served by the dev server on the bench's own port:  npx vite --port 5197 --strictPort
// Pictures go to scripts/bench/writer-<scene>-<width>.png (git-ignored). Each
// scene's checks are printed ok/FAIL; any console error fails it too. The
// keys scene drives the desk with real key presses (wide only). The samples
// themselves are judged without a browser: node scripts/bench/writer-samples.mjs.
// Exits 1 on any failure. (SMOKE_BROWSER picks the browser; BENCH_PORT the port.)
import { existsSync } from 'node:fs';
import puppeteer from 'puppeteer-core';

const executablePath = process.env.SMOKE_BROWSER || '/opt/pw-browsers/chromium';
if (!existsSync(executablePath)) {
  console.error(`No browser at ${executablePath} (set SMOKE_BROWSER)`);
  process.exit(2);
}
const port = process.env.BENCH_PORT || 5197;
const base = `http://localhost:${port}/scripts/bench/writer.html`;
const SIZES = [
  [1280, 800],
  [900, 700],
];

// scene → checks(report)
const SCENES = {
  fresh: (r) => [
    ['opened through the slate’s door: the writing desk, not the slate', r.opened?.rootSlate && !r.slateRoot],
    ['a fresh page: 0 of 6, nothing ticked', r.now.score === '0 of 6' && r.now.passed === 0 && r.now.checks === 6],
    ['the first open check says why, and only the first', r.now.why.length === 1],
    ['the counts read 0, with the aims', /0 words aim 60–120/.test(r.now.counts) && /0 sentences aim 4–8/.test(r.now.counts) && /0 paragraphs aim 1/.test(r.now.counts)],
    ['no model answer before a try', !r.now.modelButton],
    ['the speech box’s keys are held', r.now.sheet],
  ],
  start: (r) => [
    ['the flawed email: some checks already met, not all', r.now.passed > 0 && r.now.passed < r.now.checks],
    ['the first open check quotes what is still there', /^\d+ words — aim for 35 or fewer$|^Still there: “/.test(r.now.why[0] ?? '')],
  ],
  half: (r) => [
    ['half written: 3 of 6', r.now.score === '3 of 6'],
    ['the counts follow the text', /29 words/.test(r.now.counts) && /3 sentences/.test(r.now.counts) && /1 paragraph/.test(r.now.counts)],
    ['the model answer is offered after a try', r.now.modelButton],
  ],
  hint: (r) => [['one hint shown, of three', /Hint 1 of 3/.test(r.hintText ?? '') && r.hints === 1]],
  model: (r) => [
    ['it asks first', /there’s no shame in looking/.test(r.confirm ?? '')],
    ['the model answer beside the page', r.now.pane === 'model' && r.modelText?.startsWith('A small business should answer')],
  ],
  reading: (r) => [
    ['the professor read the draft (onReview had his text)', r.reviewed?.startsWith('A small business') && /What works/.test(r.thread ?? '')],
    ['its cost is shown', /0\.83¢/.test(r.thread ?? '')],
    ['a question asked about it, with his text', r.asked?.question === 'Is one example enough?' && r.asked.text.startsWith('A small business') && /one example is enough/.test(r.thread ?? '')],
    ['the reading is beside the page', r.now.pane === 'read'],
  ],
  noai: (r) => [['no AI: the gentle line, nothing lost', /can’t read drafts just now/.test(r.thread ?? '')]],
  passed: (r) => [
    ['every check passes: the banner, and Back to class becomes Done', r.now.banner && r.now.leave === 'Done' && r.now.score === '6 of 6'],
    ['onPass told once', r.passes === 1],
  ],
  done: (r) => [
    ['Done resolves passed:true with his text', r.closed?.passed === true && r.closed.code === r.solution],
    ['the desk is gone and the keys are let go', !r.now.rootSlate && !r.now.sheet],
  ],
  keys: null,
  'catalogue-en': (r) => [
    ['grouped by hall: a tab each', r.tabs?.join('|') === 'Computer Science|English'],
    ['opened on the Scriptorium', r.on === 'en' && /The Scriptorium — the Hall of English/.test(r.hallTitle ?? '')],
    ['its rooms and professors', /Downstairs: the Quill Room \(Professor Marsh\), the Hearth Room \(Professor Abara\)/.test(r.rooms ?? '') && /Upstairs: the Rose Room \(Professor Vale\), the Bell Room \(Professor Thorne\)/.test(r.rooms ?? '')],
    ['its ten classes, ENG 101 to ENG 303', r.classes?.length === 10 && r.classes[0] === 'ENG 101' && r.classes[9] === 'ENG 303'],
  ],
  'catalogue-cs': (r) => [
    ['opened on the Hall of Computer Science', r.on === 'cs' && /The Hall of Computer Science/.test(r.hallTitle ?? '')],
    ['its ten classes', r.classes?.length === 10 && r.classes[0] === 'CS 101'],
  ],
};

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
// Real key presses: typing updates the counts and ticks, nothing reaches the
// game, Esc steps out of the page, Esc again asks before leaving, the answer
// "Keep writing" keeps him there, and leaving resolves with his draft.
async function keys(page) {
  const kb = page.keyboard;
  const out = [];
  const st = () => page.evaluate(() => ({
    score: document.querySelector('[data-ref="score"]').textContent,
    counts: document.querySelector('[data-ref="counts"]').textContent.replace(/\s+/g, ' ').trim(),
    focus: document.activeElement?.className ?? '',
    veil: !document.querySelector('[data-ref="veil"]').hidden,
  }));
  await page.evaluate(() => (window.__gameKeys = []));
  await page.focus('.wr-text');
  await kb.type('Customers decide fast. For example, a renter signs the lease that week because we wrote back.');
  await sleep(300);
  let s = await st();
  out.push(['typing counts as he goes (16 words, 2 sentences)', /16 words/.test(s.counts) && /2 sentences/.test(s.counts)]);
  out.push(['…and ticks what it meets', /^[1-9] of 6$/.test(s.score)]);
  await kb.press('KeyW');
  await kb.press('KeyE');
  await kb.press('KeyQ');
  out.push(['W, E and Q are letters on the page, not the game’s', (await page.$eval('.wr-text', (t) => t.value)).endsWith('back.weq')]);
  await kb.press('Escape');
  await sleep(100);
  s = await st();
  out.push(['Esc steps out of the page, keeps the desk', s.focus === 'wr-root' && !s.veil]);
  await kb.press('KeyB');
  await kb.press('Escape');
  await sleep(100);
  s = await st();
  out.push(['Esc again asks before going back to class', s.veil]);
  await kb.press('Escape');
  await sleep(100);
  s = await st();
  out.push(['Esc on the question keeps him writing', !s.veil && (await page.evaluate(() => !!document.querySelector('.wr-root')))]);
  await page.click('[data-act="leave"]');
  await sleep(80);
  await page.click('[data-dlg="yes"]');
  await sleep(300);
  const closed = await page.evaluate(() => window.__bench.closed);
  out.push(['leaving resolves passed:false with his draft', closed?.passed === false && /back\.weq$/.test(closed.code)]);
  const leaked = await page.evaluate(() => window.__gameKeys.filter((k) => k.startsWith('keydown')));
  out.push([`no key reached the game${leaked.length ? ` (${leaked.slice(0, 6).join(', ')})` : ''}`, leaked.length === 0]);
  out.push(['the speech box has its keys back', await page.evaluate(() => !document.body.classList.contains('talk-held') && !document.querySelector('[data-slate-root]'))]);
  return out;
}

const only = process.argv.slice(2);
const browser = await puppeteer.launch({ executablePath, headless: true, args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
let failures = 0;
const check = (scene, name, ok) => {
  if (!ok) failures++;
  console.log(`${ok ? '  ok  ' : '  FAIL'}  ${scene}: ${name}`);
};
const quiet = (t) => /^\[vite\]/.test(t) || /fonts\.(googleapis|gstatic)\.com/.test(t);
try {
  for (const [scene, checks] of Object.entries(SCENES)) {
    if (only.length && !only.includes(scene)) continue;
    for (const [w, h] of scene === 'keys' || scene === 'done' ? [SIZES[0]] : SIZES) {
      const page = await browser.newPage();
      await page.setViewport({ width: w, height: h });
      const errors = [];
      page.on('console', (m) => m.type() === 'error' && !quiet(m.text()) && errors.push(m.text()));
      page.on('pageerror', (e) => errors.push(String(e.stack || e.message)));
      page.on('requestfailed', (rq) => !quiet(rq.url()) && errors.push(`request failed: ${rq.url()}`));
      await page.goto(`${base}?scene=${scene}`, { waitUntil: 'load', timeout: 40000 });
      await page.waitForFunction(() => window.__bench?.ready, { timeout: 30000 });
      await page.evaluate(() => document.fonts.ready);
      await sleep(250);
      const shot = `scripts/bench/writer-${scene}-${w}.png`;
      console.log(`${scene}  (${w}×${h})  → ${shot}`);
      if (scene !== 'keys' && scene !== 'done') await page.screenshot({ path: shot });
      const report = await page.evaluate(() => ({
        ...window.__bench,
        hints: document.querySelectorAll('.wr-hint').length,
        hintText: document.querySelector('.wr-hint')?.textContent ?? null,
        modelText: document.querySelector('.wr-model')?.textContent.trim() ?? null,
        slateRoot: !!document.querySelector('.slate-root'),
      }));
      report.solution = (await import('./writer-samples.mjs')).SAMPLES.tighten.solution;
      if (report.error) check(scene, `the bench ran (${report.error})`, false);
      const results = scene === 'keys' ? await keys(page) : checks ? checks(report) : [];
      if (w === SIZES[0][0]) for (const [name, ok] of results) check(scene, name, !!ok);
      if (scene === 'keys') await page.screenshot({ path: shot });
      check(scene, 'no console errors', errors.length === 0);
      if (errors.length) console.log('        ' + errors.join('\n        '));
      // nothing spills off the side at either size
      const spill = await page.evaluate(() => [...document.querySelectorAll('.wr-root *, .sc-overlay *')].filter((e) => e.getBoundingClientRect().right > window.innerWidth + 1 && e.offsetParent !== null).map((e) => e.className || e.tagName).slice(0, 4));
      check(scene, `nothing runs off the right edge at ${w}${spill.length ? ` (${spill.join(', ')})` : ''}`, spill.length === 0);
      await page.close();
    }
  }
} catch (e) {
  console.error(`the bench did not answer on port ${port} (is the dev server up?): ${e.message}`);
  failures++;
} finally {
  await browser.close();
}
console.log(failures ? `\n${failures} check(s) failed` : '\nall checks pass');
process.exitCode = failures ? 1 : 0;
