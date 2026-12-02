// The slate bench (a dev tool, not part of the game): the slate (src/school/
// computer.js) open on a sample exercise of its own, over the game's own
// stylesheet so its bare button/input rules are in play.
//   slate.html                 a JavaScript exercise, as he first sees it
//   ?kind=web                  a web-page exercise instead
//   &auto=fail                 run the starter (it must fail)
//   &auto=solve                run the starter, then type the solution and run it
//   &auto=loop                 run a loop that never ends (it must be stopped)
//   &auto=typo                 run code with a misspelt name (the error on its line)
//   &auto=panels               every hint, a question asked, the solution shown
//   &auto=leave                Back to class without passing
//   &ask=none                  the professor can't hear questions (onAsk → null)
// (the keys scene in slate.mjs types into the plain bench with real key presses)
// When it is done, window.__bench holds what happened (scripts/bench/slate.mjs reads it).
import '../../src/ui/ui.css';
import { openSlate } from '../../src/school/computer.js';

const q = new URLSearchParams(location.search);
const kind = q.get('kind') === 'web' ? 'web' : 'js';
const auto = q.get('auto') || '';

const SAMPLE_JS = {
  title: 'A Name Tag',
  kind: 'js',
  prompt:
    'The new student needs a name tag.\n\nMake a variable `name` that holds the text `Ada`, and a variable `age` that holds the number `19`.\n\nThen print `Hello, Ada!` with `console.log` — build it from `name`, so you never type Ada twice.\n\nLast, make `nextYear`: one more than `age`.',
  starter: "// A name tag for the new student\nlet name = '';\n\n// your code below\n",
  tests: [
    { name: '`name` holds `Ada`', run: 'name', expect: 'Ada' },
    { name: '`age` holds the number 19', run: 'age', expect: 19 },
    { name: 'It prints `Hello, Ada!`', logs: ['Hello, Ada!'] },
    { name: 'The greeting is built from `name`', uses: 'console\\.log\\([^)]*name' },
    { name: '`nextYear` is one more than `age`', run: 'nextYear', expect: 20 },
  ],
  hints: [
    'Text goes in quotes: `let name = \'Ada\';` — and a number goes without them.',
    'Join text with `+`: `\'Hello, \' + name + \'!\'` makes one string.',
    'Put the joined string inside `console.log( … )`, then `let nextYear = age + 1;`',
  ],
  solution: "// A name tag for the new student\nlet name = 'Ada';\nlet age = 19;\n\nconsole.log('Hello, ' + name + '!');\n\nlet nextYear = age + 1;\n",
  after: 'That is a real program: two values kept, one sum worked out, one line printed. Every app you use does exactly this — just more of it.',
};

const SAMPLE_WEB = {
  title: 'A Sign for the Stall',
  kind: 'web',
  prompt:
    "Make the sign for the chapman's stall.\n\nGive the page an `<h1>` that reads `The Chapman`, coloured `rgb(139, 37, 0)` in the `<style>`, on a parchment page: `background-color` `rgb(243, 230, 196)`.\n\nAdd a paragraph with the class `wares`, in italics.\n\nLast, a script: a moment after the page loads, add an `<li>` that reads `Ribbons` to the list.",
  starter: '<!doctype html>\n<html>\n<head>\n  <style>\n    body { font-family: Georgia, serif; }\n  </style>\n</head>\n<body>\n  <!-- your sign goes here -->\n</body>\n</html>\n',
  tests: [
    { name: 'There is an `<h1>`', query: 'h1' },
    { name: 'It reads `The Chapman`', query: 'h1', text: 'The Chapman' },
    { name: 'The heading is red-brown', query: 'h1', style: { color: 'rgb(139, 37, 0)' } },
    { name: 'The page is parchment', query: 'body', style: { 'background-color': 'rgb(243, 230, 196)' } },
    { name: 'A `.wares` paragraph in italics', query: 'p.wares', style: { fontStyle: 'italic' } },
    { name: 'The script adds `Ribbons`', query: 'li', text: 'Ribbons' },
    { name: 'The look is in a `<style>` block', uses: '<style>' },
  ],
  hints: ['An `<h1>` goes inside `<body>`: `<h1>The Chapman</h1>`.', 'In the style: `h1 { color: rgb(139, 37, 0); }` and the same for `body`.', 'In a `<script>` at the end: `setTimeout(() => { … }, 300)` with `document.createElement(\'li\')` inside.'],
  solution:
    "<!doctype html>\n<html>\n<head>\n  <style>\n    body { font-family: Georgia, serif; background-color: rgb(243, 230, 196); padding: 12px 24px; }\n    h1 { color: rgb(139, 37, 0); }\n    .wares { font-style: italic; }\n  </style>\n</head>\n<body>\n  <h1>The Chapman</h1>\n  <p class=\"wares\">Needles, thread, salt &amp; spice.</p>\n  <ul>\n    <li>Needles</li>\n  </ul>\n  <script>\n    console.log('The sign is up.');\n    setTimeout(() => {\n      const li = document.createElement('li');\n      li.textContent = 'Ribbons';\n      document.querySelector('ul').append(li);\n    }, 600);\n  </script>\n</body>\n</html>\n",
  after: 'A real web page — structure, style and a little script. Every site on the web is built from these three.',
};

const ex = kind === 'web' ? SAMPLE_WEB : SAMPLE_JS;
const report = { kind, auto, runs: [] };
// the game listens on window, as here: while the slate is open none may arrive
window.__gameKeys = [];
for (const type of ['keydown', 'keyup']) window.addEventListener(type, (e) => window.__gameKeys.push(`${type} ${e.code}`));
const waiting = [];
const nextRun = () => new Promise((r) => waiting.push(r));
const sum = (r) => ({ passedAll: r.passedAll, pass: r.results.map((x) => x.pass), error: r.error ?? null, friendly: r.friendly ?? null, errorLine: r.errorLine ?? null, timedOut: !!r.timedOut, logs: r.logs, ms: Math.round(r.ms ?? 0) });

const closed = openSlate(ex, {
  heading: kind === 'web' ? 'CS 102 · Lesson 3 — Your First Page' : 'CS 101 · Lesson 2 — Variables',
  saved: null,
  teacher: 'Professor Wren',
  onSave: (code) => (report.saved = (report.saved ?? 0) + 1),
  onAsk:
    q.get('ask') === 'none'
      ? async () => null
      : async (question, code) => {
          report.asked = { question, codeLines: code.split('\n').length };
          await new Promise((r) => setTimeout(r, 250));
          return "Close! A `const` can never change, so use `let` for anything you'll update later:\n\n```js\nlet age = 19;\nage = age + 1;\n```\n\nThen print it with `console.log(age)` and see what you get.";
        },
  onNotebook: () => (report.notebook = true),
  onRun: (r) => {
    report.runs.push(sum(r));
    waiting.shift()?.(r);
  },
});
closed.then((r) => (report.closed = r));

const $ = (sel) => document.querySelector(sel);
const click = (act) => $(`.slate-root [data-act="${act}"]`).click();
const tick = (ms = 0) => new Promise((r) => setTimeout(r, ms));
// type it as a paste would: through the editor, so it is undoable and seen
function setCode(code) {
  const ta = $('.slate-root .sl-ta');
  ta.focus();
  ta.select();
  document.execCommand('insertText', false, code);
}
async function runNow() {
  const p = nextRun();
  click('run');
  return p;
}

async function go() {
  await tick(kind === 'web' ? 500 : 100);
  if (auto === 'fail') {
    report.starter = sum(await runNow());
  } else if (auto === 'solve') {
    report.starter = sum(await runNow());
    setCode(ex.solution);
    report.solution = sum(await runNow());
    report.bannerShown = !$('.slate-solved').hidden;
    await tick(1300); // let the gold settle for the picture
  } else if (auto === 'loop') {
    setCode(kind === 'web' ? '<p>Counting…</p>\n<script>\n  let i = 0;\n  while (i < 10) {\n    console.log(i);\n  }\n</script>\n' : "let i = 0;\nconsole.log('counting…');\nwhile (true) {\n  i++;\n}\n");
    const t0 = performance.now();
    report.loop = sum(await runNow());
    report.loop.wall = Math.round(performance.now() - t0);
    report.loop.shown = $('.slate-root .sl-console').textContent;
  } else if (auto === 'typo') {
    setCode("let name = 'Ada';\nlet age = 19;\n\nconsole.log('Hello, ' + nmae + '!');\n");
    report.typo = sum(await runNow());
    report.typo.gutterErr = $('.slate-root .sl-gutter-in .err')?.textContent ?? null;
    report.typo.lens = $('.slate-root .sl-lens')?.textContent ?? null;
  } else if (auto === 'panels') {
    for (let i = 0; i < ex.hints.length; i++) click('hint');
    report.hints = document.querySelectorAll('.slate-root .sl-hint').length;
    report.solutionButton = !$('.slate-root [data-act="solution"]').hidden;
    click('ask');
    const input = $('.slate-root .sl-ask-input');
    input.value = 'Why does my const not change?';
    $('.slate-root .sl-ask-form').requestSubmit();
    await tick(450);
    report.answer = $('.slate-root .sl-a-body')?.innerHTML ?? '';
    click('solution');
    await tick(50);
    report.confirm = $('.slate-root .sl-dialog p')?.textContent;
    $('.slate-root [data-dlg="yes"]').click();
    await tick(250);
    report.solutionPanel = !$('.slate-root .sl-solution').hidden;
  } else if (auto === 'leave') {
    setCode(ex.starter + "let age = 19;\n");
    click('leave');
    await tick(50);
    report.dialog = $('.slate-root .sl-dialog p')?.textContent;
    report.shotBeforeLeave = true;
    if (q.get('stay') !== '1') {
      $('.slate-root [data-dlg="yes"]').click();
      await closed;
      await tick(200);
      report.rootGone = !$('.slate-root');
    }
  }
  window.__bench = report;
}
go().catch((e) => {
  report.error = String(e?.stack || e);
  window.__bench = report;
});
