// The writing desk's bench (a dev tool, not part of the game): the writing
// desk (src/school/writer.js) opened THROUGH THE SLATE'S DOOR (computer.js
// openSlate, as the classroom opens it) on the samples of writer-samples.mjs,
// over the game's own stylesheet, on a save of the bench's own (this page's
// origin: never the game's) — and the course catalogue, a hall at a time.
//   writer.html?scene=fresh        an empty page: the paragraph to write
//   ?scene=start                   a flawed email to fix, as it opens
//   ?scene=half                    the paragraph half written: some checks ticked
//   ?scene=hint                    …a hint shown
//   ?scene=model                   …the model answer shown
//   ?scene=reading                 …the professor's reading (stubbed) and a question asked
//   ?scene=noai                    …asked with no AI to hand: the gentle line
//   ?scene=passed                  every check passes: the banner, Done
//   ?scene=done                    Done pressed: the promise's result
//   ?scene=keys                    left open for real key presses (writer.mjs drives it)
//   ?scene=catalogue-en            the course catalogue on the Scriptorium
//   ?scene=catalogue-cs            …on the Hall of Computer Science
// When it is done, window.__bench holds what happened (writer.mjs reads it).
import '../../src/ui/ui.css';
import { loadState, getState, save, setHeroName } from '../../src/state/state.js';
import { openSlate } from '../../src/school/computer.js';
import { openCatalogue } from '../../src/school/notebook.js';
import { SAMPLES } from './writer-samples.mjs';

const q = new URLSearchParams(location.search);
const scene = q.get('scene') || 'fresh';
const report = { scene, ready: false };
const tick = (ms = 0) => new Promise((r) => setTimeout(r, ms));
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => [...document.querySelectorAll(sel)];
// the game listens on window: while the desk is open none of these may arrive
window.__gameKeys = [];
for (const type of ['keydown', 'keyup']) window.addEventListener(type, (e) => window.__gameKeys.push(`${type} ${e.key}`));

// ---------- a save of the bench's own ----------
localStorage.clear();
loadState();
setHeroName('Wat');
getState().school = {
  enrolled: '2026-12-01',
  major: 'english',
  track: 'major',
  done: { 'cs101-1': '2026-11-30', 'cs101-2': '2026-12-01' },
};
save();

const HALF = 'A small business should answer every email within a day. Customers decide quickly because a fast reply shows someone is paying attention. A slow answer can cost the sale.';
const READING =
  'What works: your first sentence makes the point plainly, and “because a fast reply shows someone is paying attention” is a real reason, not a repeat.\n\nThe one thing to add: an example. Show me one customer — “For example, a renter who hears back in an hour signs that week.”';

const opts = (extra = {}) => ({
  heading: 'ENG 101 · Lesson 3 — A Paragraph with a Point',
  saved: null,
  teacher: 'Professor Marsh',
  onSave: () => (report.saves = (report.saves ?? 0) + 1),
  onReview: async (text) => {
    report.reviewed = text;
    await tick(250);
    return scene === 'noai' ? null : { text: READING, cents: 0.83 };
  },
  onAsk: async (question, text) => {
    report.asked = { question, text };
    await tick(200);
    return 'Yes — one example is enough. Pick the one your reader will picture fastest.';
  },
  onNotebook: () => (report.notebook = true),
  onPass: () => (report.passes = (report.passes ?? 0) + 1),
  ...extra,
});

const click = (sel) => $(sel)?.click();
const state = () => ({
  score: $('[data-ref="score"]')?.textContent ?? null,
  passed: $$('.wr-check.pass').length,
  checks: $$('.wr-check').length,
  why: $$('.wr-check-why').map((e) => e.textContent).filter(Boolean),
  counts: $('[data-ref="counts"]')?.textContent.replace(/\s+/g, ' ').trim() ?? null,
  banner: !$('[data-ref="passed"]')?.hidden,
  leave: $('[data-act="leave"]')?.textContent.trim() ?? null,
  modelButton: !!$('[data-act="model"]') && !$('[data-act="model"]').hidden,
  pane: $$('[data-pane]').find((p) => !p.hidden)?.dataset.pane ?? null,
  rootSlate: !!document.querySelector('[data-slate-root]'),
  sheet: document.body.classList.contains('talk-held'),
});

async function run() {
  if (scene.startsWith('catalogue')) {
    openCatalogue({ hall: scene === 'catalogue-cs' ? 'cs' : 'en' });
    await tick(120);
    report.tabs = $$('.sc-tabs [data-hall]').map((b) => b.textContent);
    report.on = $('.sc-tabs .on')?.dataset.hall ?? null;
    report.hallTitle = $('.sc-hall-head h3')?.textContent ?? null;
    report.rooms = $('.sc-hall-rooms')?.textContent ?? null;
    report.classes = $$('.sc-class .sc-code-tag').map((e) => e.textContent);
    return;
  }
  const ex = scene === 'start' || scene === 'passed' || scene === 'done' ? SAMPLES.tighten : SAMPLES.paragraph;
  const saved = scene === 'passed' || scene === 'done' ? SAMPLES.tighten.solution : ['half', 'hint', 'model', 'reading', 'noai'].includes(scene) ? HALF : null;
  const closed = openSlate(ex, opts({ saved }));
  closed.then((r) => (report.closed = r));
  // the desk is loaded on first use (a dynamic import): wait for it
  for (let i = 0; i < 100 && !$('.wr-root'); i++) await tick(30);
  await tick(200);
  report.opened = state();
  if (scene === 'hint') {
    click('[data-act="hint"]');
    await tick(300);
  }
  if (scene === 'model') {
    click('[data-act="model"]');
    await tick(100);
    report.confirm = $('#wr-dlg-text')?.textContent ?? null;
    click('[data-dlg="yes"]');
    await tick(300);
  }
  if (scene === 'reading' || scene === 'noai') {
    click('[data-act="read"]');
    await tick(scene === 'noai' ? 400 : 450);
    if (scene === 'reading') {
      const input = $('[data-ref="askInput"]');
      input.value = 'Is one example enough?';
      $('[data-ref="askForm"]').requestSubmit();
      await tick(400);
    }
    report.thread = $('[data-ref="thread"]')?.textContent.replace(/\s+/g, ' ').trim() ?? null;
  }
  if (scene === 'done') {
    click('[data-act="done"]');
    await tick(300);
  }
  report.now = state();
}

run()
  .catch((e) => (report.error = String(e?.stack ?? e)))
  .finally(() => {
    report.ready = true;
    window.__bench = report;
  });
