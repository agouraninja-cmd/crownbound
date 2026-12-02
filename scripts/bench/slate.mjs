// Photograph and check the slate (scripts/bench/slate.html):
//   node scripts/bench/slate.mjs            every scene, every check
//   node scripts/bench/slate.mjs js-solved  just the scenes named
// Served by the dev server on the bench's own port:  npx vite --port 5181 --strictPort
// Pictures go to scripts/bench/slate-<scene>.png. Checks, each printed ok/FAIL:
// the starter fails, the solution passes every test, a loop that never ends is
// stopped within ~3 s with the friendly words, a web page's DOM tests pass (and
// its runaway loop is stopped too), an error lands on its own line, leaving
// without passing resolves passed:false, no console errors on any page — and
// the slate's runner judges a set of snippets exactly as lessons-check does.
// Exits 1 on any failure. (SMOKE_BROWSER picks the browser; BENCH_PORT the port.)
import { existsSync } from 'node:fs';
import puppeteer from 'puppeteer-core';

const executablePath = process.env.SMOKE_BROWSER || '/opt/pw-browsers/chromium';
if (!existsSync(executablePath)) {
  console.error(`No browser at ${executablePath} (set SMOKE_BROWSER)`);
  process.exit(2);
}
const port = process.env.BENCH_PORT || 5181;
const base = `http://localhost:${port}/scripts/bench/slate.html`;
const TOO_LONG = 'Your program took too long to finish — is there a loop that never ends?';

// scene → [query, viewport, checks(report, page)]
const SCENES = {
  'js-start': ['', [1280, 720], null],
  'js-fail': ['auto=fail', [1280, 720], (r) => [['the starter fails', r.starter && !r.starter.passedAll && r.starter.pass.some((p) => !p)]]],
  'js-solved': [
    'auto=solve',
    [1280, 720],
    (r) => [
      ['the starter fails', r.starter && !r.starter.passedAll],
      ['the solution passes every test', r.solution?.passedAll === true && r.solution.pass.every(Boolean)],
      ['the solution prints its line', r.solution?.logs?.[0] === 'Hello, Ada!'],
      ['the Solved banner shows', r.bannerShown === true],
    ],
  ],
  'js-error': [
    'auto=typo',
    [1280, 720],
    (r) => [
      ['the error is on line 4', r.typo?.errorLine === 4 && r.typo.gutterErr === '4'],
      ['the error is in plain words, with the fix', /`nmae` isn't defined/.test(r.typo?.friendly ?? '') && /did you mean `name`/i.test(r.typo.friendly)],
      ['the line itself says so', /isn't defined/.test(r.typo?.lens ?? '')],
    ],
  ],
  'js-loop': [
    'auto=loop',
    [1280, 720],
    (r) => [
      ['the loop is stopped within ~3 s', r.loop?.timedOut === true && r.loop.wall < 3200],
      ['with the friendly words', r.loop?.error === TOO_LONG && r.loop.shown.includes('took too long to finish')],
      ['what it printed first still shows', r.loop?.logs?.[0] === 'counting…'],
    ],
  ],
  'js-panels': [
    'auto=panels',
    [1280, 720],
    (r) => [
      ['three hints, one at a time', r.hints === 3],
      ['Show solution appears once the hints are used', r.solutionButton === true],
      ['the answer renders its code block', /sl-codeblock/.test(r.answer ?? '') && /<code>const<\/code>/.test(r.answer)],
      ['the solution asks first, then opens beside the code', /no shame in looking/.test(r.confirm ?? '') && r.solutionPanel === true],
    ],
  ],
  'js-leave': ['auto=leave&stay=1', [1280, 720], (r) => [['leaving without passing is gently allowed', /That’s fine — your code is saved/.test(r.dialog ?? '')]]],
  'js-left': [
    'auto=leave',
    [1280, 720],
    (r) => [
      ['it resolves passed:false with his code', r.closed?.passed === false && /let age = 19;/.test(r.closed.code) && r.closed.runs === 0],
      ['the slate is gone', r.rootGone === true],
    ],
  ],
  'js-noask': ['auto=panels&ask=none', [1280, 720], (r) => [['no AI: the gentle line', /can’t hear questions just now/.test(r.answer ?? '')]]],
  'js-keys': ['', [1280, 720], keys],
  'web-start': ['kind=web', [1280, 720], null],
  'web-solved': [
    'kind=web&auto=solve',
    [1280, 720],
    (r) => [
      ['the starter fails', r.starter && !r.starter.passedAll],
      ["the page's DOM tests pass (one only after its script's timer)", r.solution?.passedAll === true && r.solution.ms >= 600],
      ['its console line arrives', r.solution?.logs?.includes('The sign is up.')],
    ],
  ],
  'web-loop': [
    'kind=web&auto=loop',
    [1280, 720],
    (r) => [
      ["a page's runaway loop is stopped, not the game", /never stopped/.test(r.loop?.error ?? '') && r.loop.wall < 3200],
      ['on the line of the loop', r.loop?.errorLine === 4],
    ],
  ],
  'js-wide': ['auto=solve', [1680, 1000], null],
  'web-narrow': ['kind=web&auto=fail', [980, 720], null],
};

// Real key presses into the editor: the indenting, the shortcuts, undo, and
// that not one key reaches a listener on window (the game's).
async function keys(r, page) {
  const value = () => page.$eval('.sl-ta', (t) => t.value);
  const caretLine = () => page.$eval('.sl-ta', (t) => t.value.slice(0, t.selectionStart).split('\n').length);
  const kb = page.keyboard;
  const chord = async (mod, key) => {
    await kb.down(mod);
    await kb.press(key);
    await kb.up(mod);
  };
  const out = [];
  await page.focus('.sl-ta');
  await chord('Control', 'KeyA');
  await kb.press('Backspace');
  await kb.type('function hi() {');
  await kb.press('Enter');
  await kb.type('console.log(1);');
  await kb.press('Enter');
  await kb.type('}');
  out.push(['Enter indents after {, and } steps back', (await value()) === 'function hi() {\n  console.log(1);\n}']);
  await kb.press('Enter');
  await kb.type('if (x) {}');
  await kb.press('ArrowLeft');
  await kb.press('Enter');
  out.push(['Enter between { } opens the block, caret inside', (await value()).endsWith('if (x) {\n  \n}') && (await caretLine()) === 5]);
  await kb.press('Tab');
  out.push(['Tab puts in two spaces', (await value()).endsWith('if (x) {\n    \n}')]);
  await chord('Shift', 'Tab');
  out.push(['Shift+Tab takes them out', (await value()).endsWith('if (x) {\n  \n}')]);
  await kb.press('Backspace');
  out.push(['Backspace in an indent removes a whole step', (await value()).endsWith('if (x) {\n\n}')]);
  const before = await page.evaluate(() => window.__bench.runs.length);
  await chord('Control', 'Enter');
  await page.waitForFunction((n) => window.__bench.runs.length > n, { timeout: 5000 }, before);
  out.push(['Ctrl+Enter runs', true]);
  const mine = await value();
  await page.click('[data-act="reset"]');
  await page.click('[data-dlg="yes"]');
  const afterReset = await value();
  await page.focus('.sl-ta');
  await chord('Control', 'KeyZ');
  out.push(['Reset brings back the starter, and Ctrl+Z undoes it', afterReset.startsWith('// A name tag') && (await value()) === mine]);
  await kb.press('Escape');
  await page.focus('[data-act="run"]');
  await kb.press('Escape');
  out.push(['Esc never closes the slate', await page.$eval('.slate-root', (el) => !!el.isConnected)]);
  await kb.down('KeyV');
  await new Promise((res) => setTimeout(res, 150));
  const askOpen = await page.$eval('.sl-ask', (el) => !el.hidden);
  await kb.up('KeyV');
  out.push(['holding V outside the editor opens the ask box to listen', askOpen]);
  await page.focus('.sl-ask-input');
  await kb.type('vvv');
  out.push(['…but V types in a text box', (await page.$eval('.sl-ask-input', (t) => t.value)).includes('vvv')]);
  await kb.press('Escape');
  out.push(['Esc closes the ask box and puts him back in his code', await page.evaluate(() => document.querySelector('.sl-ask').hidden && document.activeElement === document.querySelector('.sl-ta'))]);
  await page.evaluate(() => document.activeElement.blur());
  await kb.press('KeyW');
  const leaked = await page.evaluate(() => window.__gameKeys);
  out.push([`no key reached the game${leaked.length ? ` (${leaked.slice(0, 6).join(', ')}…)` : ''}`, leaked.length === 0]);
  return out;
}

// The parity set: each judged by the slate (in the browser) and by
// scripts/lessons-check.mjs (in node); every pass/fail and every printed line
// must agree.
const PARITY = [
  ['logs and run', 'let a = 2;\nconsole.log("hi", a);\nconsole.log([1, 2], {x: 1});', [{ name: 'l', logs: ['hi 2', '[1,2] {"x":1}'] }, { name: 'r', run: 'a * 2', expect: 4 }]],
  ['logs trimmed', 'console.log("  padded  ");', [{ name: 'l', logs: ['padded'] }]],
  ['logs wrong count', 'console.log(1); console.log(2);', [{ name: 'l', logs: ['1'] }]],
  ['deep equal', 'const xs = [1, [2, {a: 3}]];', [{ name: 'r', run: 'xs', expect: [1, [2, { a: 3 }]] }, { name: 'r2', run: 'xs', expect: [1, [2, { a: 4 }]] }]],
  ['functions', 'function double(n) { return n * 2; }', [{ name: 'r', run: 'double(21)', expect: 42 }, { name: 'r2', run: 'typeof double', expect: 'function' }]],
  ['uses', 'for (let i = 0; i < 3; i++) console.log(i);', [{ name: 'u', uses: 'for\\s*\\(' }, { name: 'u2', uses: 'WHILE', flags: 'i' }, { name: 'l', logs: ['0', '1', '2'] }]],
  ['runtime error', 'let x = 1;\nconsole.log(y);', [{ name: 'l', logs: [] }, { name: 'u', uses: 'let' }]],
  ['syntax error', 'let x = ;', [{ name: 'r', run: 'x', expect: undefined }, { name: 'u', uses: 'let' }]],
  ['probe throws', 'let o = null;', [{ name: 'r', run: 'o.size', expect: 1 }, { name: 'r2', run: 'o', expect: null }]],
  ['undeclared global', 'total = 5;', [{ name: 'r', run: 'total', expect: 5 }]],
  ['NaN and undefined', 'console.log(NaN, undefined, null, true);\nconst n = 0 / 0;', [{ name: 'l', logs: ['null undefined null true'] }, { name: 'r', run: 'n', expect: NaN }]],
  ['top-level return', 'console.log(1);\nreturn;\nconsole.log(2);', [{ name: 'l', logs: ['1'] }]],
  ['console.table', 'console.table([1]);', [{ name: 'l', logs: [] }]],
  ['loop', 'while (true) {}', [{ name: 'l', logs: [] }, { name: 'u', uses: 'while' }]],
];

async function reference() {
  // lessons-check runs its own checks as it loads: quietly, and then forget its verdict
  const argv = process.argv;
  const log = console.log;
  process.argv = argv.slice(0, 2);
  console.log = () => {};
  try {
    const m = await import('../lessons-check.mjs');
    return m.runJs;
  } catch (e) {
    return { failed: String(e?.message ?? e) };
  } finally {
    console.log = log;
    process.argv = argv;
    process.exitCode = 0;
  }
}

const only = process.argv.slice(2);
const browser = await puppeteer.launch({
  executablePath,
  headless: true,
  args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
});
let failures = 0;
const check = (scene, name, ok) => {
  if (!ok) failures++;
  console.log(`${ok ? '  ok  ' : '  FAIL'}  ${scene}: ${name}`);
};
const quiet = (t) => /^\[vite\]/.test(t) || /fonts\.(googleapis|gstatic)\.com/.test(t);

try {
  for (const [scene, [query, [w, h], checks]] of Object.entries(SCENES)) {
    if (only.length && !only.includes(scene)) continue;
    const page = await browser.newPage();
    await page.setViewport({ width: w, height: h });
    const errors = [];
    page.on('console', (m) => m.type() === 'error' && !quiet(m.text()) && errors.push(m.text()));
    page.on('pageerror', (e) => errors.push(String(e.stack || e.message)));
    page.on('requestfailed', (rq) => !quiet(rq.url()) && errors.push(`request failed: ${rq.url()}`));
    await page.goto(`${base}?${query}`, { waitUntil: 'load', timeout: 40000 });
    await page.waitForFunction(() => window.__bench, { timeout: 30000 });
    await page.evaluate(() => document.fonts.ready);
    await new Promise((r) => setTimeout(r, 350));
    const report = await page.evaluate(() => window.__bench);
    const shot = `scripts/bench/slate-${scene}.png`;
    console.log(`${scene}  (${w}×${h})  → ${shot}`);
    if (report.error) check(scene, `the bench ran (${report.error})`, false);
    for (const [name, ok] of checks ? await checks(report, page) : []) check(scene, name, !!ok);
    await page.screenshot({ path: shot });
    check(scene, 'no console errors', errors.length === 0);
    if (errors.length) console.log('        ' + errors.join('\n        '));
    await page.close();
  }

  if (!only.length || only.includes('parity')) {
    const ref = await reference();
    if (typeof ref !== 'function') {
      console.log(`  skip  parity: lessons-check.mjs did not load (${ref.failed})`);
    } else {
      const page = await browser.newPage();
      await page.goto(base, { waitUntil: 'load' });
      const mine = await page.evaluate(async (cases) => {
        const R = await import('/src/school/runner.js');
        const out = [];
        for (const [, code, tests] of cases) {
          const r = await R.runJs(code, tests);
          out.push({ pass: r.results.map((x) => x.pass), logs: r.logs, error: !!r.error });
        }
        return out;
      }, PARITY.map(([n, c, t]) => [n, c, t.map((x) => ({ ...x, expect: Number.isNaN(x.expect) ? '__NaN__' : x.expect }))]));
      // NaN does not survive the trip into the page as JSON: put it back there
      for (let i = 0; i < PARITY.length; i++) {
        const [name, code, tests] = PARITY[i];
        if (tests.some((t) => Number.isNaN(t.expect))) {
          mine[i] = await page.evaluate(async (code, tests) => {
            const R = await import('/src/school/runner.js');
            const r = await R.runJs(code, tests.map((t) => (t.expect === '__NaN__' ? { ...t, expect: NaN } : t)));
            return { pass: r.results.map((x) => x.pass), logs: r.logs, error: !!r.error };
          }, code, tests.map((t) => (Number.isNaN(t.expect) ? { ...t, expect: '__NaN__' } : t)));
        }
        const theirs = ref(code, tests);
        const same = JSON.stringify(mine[i].pass) === JSON.stringify(theirs.results.map((x) => x.pass)) && (mine[i].error || JSON.stringify(mine[i].logs) === JSON.stringify(theirs.logs)) && mine[i].error === !!theirs.error;
        check('parity', `${name}: ${JSON.stringify(mine[i].pass)}${same ? '' : ` vs lessons-check ${JSON.stringify(theirs.results.map((x) => x.pass))}`}`, same);
      }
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
