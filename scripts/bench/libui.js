// The library bench (a dev tool, not part of the game): the Library under the
// Falls' sheets (src/school/library.js, workbench.js) opened over a stand-in
// room on a save of the bench's own (this page's origin: never the game's).
//   libui.html?scene=shelf          a class's shelf: the book's contents
//   ?scene=chapter                  a page of a chapter with a board's code, a check answered
//   ?scene=chapter-try              a page with a "Try it" box
//   ?scene=summary                  a chapter's last page
//   ?scene=further                  the further-reading shelf
//   ?scene=study-word               a study sitting: a word card, turned over
//   ?scene=study-check              a study sitting mid-way: a check card, a wrong pick shown
//   ?scene=study-end                a sitting's end: the tally and the one suggestion
//   ?scene=study-none               a carrel before any lesson is heard
//   ?scene=wb-js                    a library computer: a program run, its console
//   ?scene=wb-web                   …switched to a web page, its preview
//   ?scene=wb-print                 …the print chooser
//   ?scene=wb-page                  …a page being written to print
//   ?scene=wb-chapter               …a chapter's summary chosen to print
//   ?scene=wb-sent                  …a draft sent to the printer
//   ?scene=papers                   his papers, a code paper open
//   ?scene=papers-page              …a page he wrote
//   ?scene=papers-chapter           …a chapter's summary
//   ?scene=notebook                 the notebook's Papers tab
// When it is done, window.__bench holds what happened (libui.mjs reads it).
//
// A class's lessons are fetched only when wanted (src/school/lessonLoader.js).
// The two classes this bench's save has heard are fetched before any scene
// opens, so that the scenes' short waits time the sheets and not the fetching.
import '../../src/ui/ui.css';
import { loadState, getState, save, addPaper, keepDraft, papers, drafts, notes, setHeroName } from '../../src/state/state.js';
import { openShelf, openStudy, openPapers } from '../../src/school/library.js';
import { openWorkbench } from '../../src/school/workbench.js';
import { openNotebook } from '../../src/school/notebook.js';
import { compileBook, chapterOf, chapterName, chapterMarkdown } from '../../src/school/books.js';
import { loadAll } from '../../src/school/lessons/index.js';
import { paperFromDraft, paperFromPage, paperFromChapter, paperFromNotes } from '../../src/school/papers.js';

const q = new URLSearchParams(location.search);
const scene = q.get('scene') || 'shelf';
const report = { scene, ready: false };
const tick = (ms = 0) => new Promise((r) => setTimeout(r, ms));
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => [...document.querySelectorAll(sel)];
// the game listens on window: while a sheet is open none of these may arrive
window.__gameKeys = [];
for (const type of ['keydown', 'keyup']) window.addEventListener(type, (e) => window.__gameKeys.push(`${type} ${e.key}`));

await loadAll(['cs101', 'cs102']);

// ---------- a save of the bench's own ----------
localStorage.clear();
loadState();
const s = getState();
if (!/^study-none$/.test(scene)) {
  setHeroName('Wat');
  s.school = {
    enrolled: '2026-11-30',
    major: 'cs',
    track: 'major',
    done: { 'cs101-1': '2026-11-30', 'cs101-2': '2026-12-01', 'cs101-3': '2026-12-01', 'cs102-1': '2026-12-02' },
    notes: [
      { id: 'n1', lesson: 'cs101-1', at: '2026-11-30T19:00:00.000Z', prompt: 'In your own words: what is a program?', text: 'A list of instructions the computer runs top to bottom. It does exactly what I say.' },
      { id: 'n2', lesson: 'cs101-2', at: '2026-12-01T19:00:00.000Z', text: 'let can change, const cannot. Use const unless I need to change it.' },
    ],
  };
  save();
  const draftJs = keepDraft({
    name: 'Rent math',
    lang: 'js',
    code: "// What does an empty unit cost in a year?\nconst rent = 1450;\nconst months = 12;\n\nconst lost = rent * months;\nconsole.log('One empty unit costs $' + lost + ' a year.');\n\nfor (let unit = 1; unit <= 3; unit++) {\n  console.log('Unit ' + unit + ': $' + rent);\n}\n",
  });
  keepDraft({ name: 'My first page', lang: 'web', code: '<!doctype html>\n<html>\n<head>\n  <style>\n    body { font-family: Georgia, serif; background: #fbf6e9; padding: 16px 24px; }\n    h1 { color: #2f7f7a; }\n    .price { font-weight: bold; color: #8a2418; }\n  </style>\n</head>\n<body>\n  <h1>Elm Street Warehouse</h1>\n  <p>12,000 square feet, two loading docks.</p>\n  <p class="price">$1,200,000</p>\n  <ul>\n    <li>Built 1998</li>\n    <li>New roof 2021</li>\n  </ul>\n</body>\n</html>\n' });
  getState().library.open = draftJs.id;
  save();
  const { book, chapter } = chapterOf('cs101-2');
  addPaper(paperFromChapter({ title: chapterName(book, chapter), body: chapterMarkdown(book, chapter) }, 'Wat'));
  addPaper(paperFromNotes(notes(), (id) => (id === 'cs101-1' ? 'CS 101 · Talking to a Computer' : id === 'cs101-2' ? 'CS 101 · Variables' : 'Loose notes'), 'Wat'));
  addPaper(paperFromPage({ title: 'A letter home', body: 'Dear Mum,\n\nI made it up the mountain. The library here sits right under a waterfall — you can hear it from every desk.\n\nI wrote my first real program today. It works out what an empty unit costs a landlord in a year. Small, but it runs!\n\nMore soon,' }, 'Wat'));
  addPaper(paperFromDraft(draftJs, 'Wat'));
}
report.papers = papers().length;
report.drafts = drafts().length;

// a seeded chance, so a sitting draws the same cards every time
let seed = 11;
const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const key = (k, el = $('.lib-sheet')) => el.dispatchEvent(new KeyboardEvent('keydown', { key: k, bubbles: true, cancelable: true }));

// ---------- the scenes ----------

async function chapterAt(find) {
  const book = compileBook('cs101');
  const ch = book.chapters[1];
  const k = ch.pages.findIndex(find);
  openShelf('cs101', { lesson: ch.id });
  await tick(80);
  for (let i = 0; i < k; i++) key('ArrowRight');
  await tick(400);
  report.page = { want: k, sub: $('[data-sub]').textContent, title: $('[data-title]').textContent };
  return ch.pages[k];
}

const SCENES = {
  async shelf() {
    openShelf('cs101');
    await tick(150);
    report.toc = $$('.lib-ch').length;
    report.heardTags = $$('.lib-tag.heard').length;
    report.upNext = $('.lib-tag.next')?.closest('.lib-ch')?.querySelector('.lib-ch-t')?.textContent ?? null;
  },
  async chapter() {
    await chapterAt((p) => p.kind === 'section' && p.board.code && p.extras.some((x) => x.kind === 'check'));
    report.boardCode = !!$('.lib-board .lib-code');
    const wrong = $('.lib-reply[data-reply="wrong"]');
    wrong?.click();
    report.wrongShown = wrong?.classList.contains('wrong') && !$('.lib-why').hidden;
    $('.lib-reply[data-reply="right"]')?.click();
    report.rightShown = !!$('.lib-reply.right');
    $('.lib-check')?.scrollIntoView({ block: 'center' });
    // the copy into the notebook
    $('[data-act="copy"]').click();
    report.copied = notes().some((n) => n.lesson === 'cs101-2' && /From the library/.test(n.prompt ?? ''));
    $('[data-act="copy"]').click();
    report.copiedOnce = notes().filter((n) => n.lesson === 'cs101-2' && /From the library/.test(n.prompt ?? '')).length === 1;
    report.said = $('[data-said]').textContent;
  },
  async 'chapter-try'() {
    await chapterAt((p) => p.extras.some((x) => x.kind === 'try'));
    $('.lib-try details')?.setAttribute('open', '');
    $('.lib-try')?.scrollIntoView({ block: 'start' });
    report.tryBox = !!$('.lib-try');
  },
  async summary() {
    await chapterAt((p) => p.kind === 'summary');
    report.summary = { recap: $$('.lib-recap li').length, words: $$('.lib-words dt').length, link: $('.sc-hw a')?.getAttribute('target') };
    report.next = $('[data-act="next"]').textContent;
  },
  async further() {
    openShelf('further');
    await tick(150);
    const links = $$('.lib-fur');
    report.links = links.length;
    report.allNewTab = links.every((a) => a.target === '_blank' && /noopener/.test(a.rel) && a.href.startsWith('https://'));
    report.firstGroup = $('.lib-fur-group h3')?.textContent;
  },
  async 'study-word'() {
    openStudy({ rand, today: '2026-12-02' });
    await tick(100);
    report.intro = $('.lib-deck')?.textContent.replace(/\s+/g, ' ').trim();
    $('[data-act="begin"]').click();
    for (let i = 0; i < 12 && $('.lib-card.check'); i++) {
      $('.lib-reply[data-pick]') && $$('.lib-reply[data-pick]').forEach((b) => b.click());
      $('[data-act="next"]')?.click();
    }
    key(' ');
    await tick(300);
    report.flipped = !$('.lib-means').hidden;
    report.kicker = $('[data-kicker]').textContent;
  },
  async 'study-check'() {
    openStudy({ rand, today: '2026-12-02' });
    await tick(100);
    $('[data-act="begin"]').click();
    // through the words (one in three not known) to the first question
    for (let i = 0; i < 30 && !$('.lib-card.check'); i++) {
      key(' ');
      key(i % 3 === 0 ? '1' : '2');
    }
    const card = $('.lib-card.check');
    report.onCheck = !!card;
    // a wrong pick: the why, and the right one still to pick
    const replies = $$('.lib-reply[data-pick]');
    for (const b of replies) {
      b.click();
      if (b.classList.contains('wrong')) break;
      if (b.classList.contains('right')) break;
    }
    report.wrongFirst = !!$('.lib-reply.wrong');
    report.kicker = $('[data-kicker]').textContent;
    report.pips = $$('.lib-pips i').length;
    await tick(200);
  },
  async 'study-end'() {
    openStudy({ rand, today: '2026-12-02' });
    await tick(100);
    $('[data-act="begin"]').click();
    for (let i = 0; i < 40 && !$('.lib-score'); i++) {
      if ($('.lib-card.word')) {
        key(' ');
        key(i % 4 === 1 ? '1' : '2');
      } else if ($('.lib-card.check')) {
        // first pick as it falls (sometimes wrong), then the rest until right
        $$('.lib-reply[data-pick]').forEach((b) => !b.disabled && !$('.lib-reply.right') && b.click());
        $('[data-act="next"]')?.click();
      }
    }
    report.score = $('.lib-score')?.textContent;
    report.suggestion = $('.lib-next')?.textContent.replace(/\s+/g, ' ').trim();
    report.progress = Object.keys(getState().library?.study?.cards ?? {}).length;
    report.sessions = getState().library?.study?.sessions;
  },
  async 'study-none'() {
    openStudy({ rand });
    await tick(150);
    report.none = $('[data-title]').textContent;
  },
  async 'wb-js'() {
    openWorkbench({ printerName: 'the printer', onPrint: (p) => (report.printed = p) });
    await tick(200);
    $('.wb-root [data-act="run"]').click();
    await tick(1200);
    report.console = $$('.wb-root .sl-line').map((l) => l.textContent);
    report.list = $$('.wb-root .wb-name').map((n) => n.textContent);
  },
  async 'wb-web'() {
    openWorkbench({ printerName: 'the printer', onPrint: (p) => (report.printed = p) });
    await tick(200);
    $('.wb-root [data-kind="web"]').click();
    await tick(1500);
    report.kind = $('.wb-root').className;
    report.frameSandbox = $('.wb-root iframe')?.getAttribute('sandbox');
  },
  async 'wb-print'() {
    openWorkbench({ printerName: 'the printer', onPrint: (p) => (report.printed = p) });
    await tick(200);
    $('.wb-root [data-act="print"]').click();
    await tick(250);
    report.choices = $$('.wb-choice').map((b) => b.querySelector('.wb-choice-t').textContent);
  },
  async 'wb-page'() {
    openWorkbench({ printerName: 'the printer', onPrint: (p) => (report.printed = p) });
    await tick(200);
    $('.wb-root [data-act="print"]').click();
    await tick(100);
    $('[data-print="page"]').click();
    await tick(100);
    $('[data-ref="pageTitle"]').value = 'My plan for the week';
    $('[data-ref="pageBody"]').value = 'Monday: CS 101, lesson 4 (loops).\nTuesday: read chapter 4 in the library.\nWednesday: study at a carrel — ten cards.\nThursday: the homework, on my own laptop.\nFriday: show Mabel what I made.';
    $('[data-ref="pageBody"]').dispatchEvent(new Event('input'));
    await tick(250);
  },
  async 'wb-chapter'() {
    openWorkbench({ printerName: 'the printer', onPrint: (p) => (report.printed = p) });
    await tick(200);
    $('.wb-root [data-act="print"]').click();
    await tick(100);
    $('[data-print="chapter"]').click();
    await tick(250);
    // (the class, then its chapter: two lists since the lessons are fetched a class at a time)
    report.classes = $$('.wb-root [data-ref="chapterClass"] option').length;
    report.selectedClass = $('.wb-root [data-ref="chapterClass"]').value;
    report.options = $$('.wb-root [data-ref="chapter"] option').length;
    report.selected = $('.wb-root [data-ref="chapter"]').value;
    report.titled = $$('.wb-root [data-ref="chapter"] option').every((o) => / — /.test(o.textContent));
  },
  async 'wb-sent'() {
    openWorkbench({ printerName: 'the printer', onPrint: (p) => (report.printed = p) });
    await tick(200);
    $('.wb-root [data-act="print"]').click();
    await tick(100);
    $('[data-print="code"]').click();
    await tick(800);
    report.sentLine = $('.wb-sent h2')?.textContent;
    report.paperKeptByPrint = papers().length; // the paper is not his until he takes it from the tray
  },
  async papers() {
    openPapers();
    await tick(200);
    report.items = $$('.lib-paper-item').length;
    report.open = $('.lib-print-head h3')?.textContent;
  },
  async 'papers-page'() {
    openPapers({ id: papers().find((p) => p.kind === 'page').id });
    await tick(200);
    report.open = $('.lib-print-head h3')?.textContent;
  },
  async 'papers-chapter'() {
    openPapers({ id: papers().find((p) => p.kind === 'chapter').id });
    await tick(200);
    report.open = $('.lib-print-head h3')?.textContent;
  },
  async notebook() {
    openNotebook({ tab: 'papers' });
    await tick(250);
    report.items = $$('.lib-paper-item').length;
    report.tabOn = $('[data-tab="papers"]').classList.contains('on');
  },
  // the keys scenes: opened here, driven with real key presses by libui.mjs
  async 'keys-book'() {
    report.closed = false;
    openShelf('cs101').then(() => (report.closed = true));
    await tick(150);
  },
  async 'keys-study'() {
    report.closed = false;
    openStudy({ rand, today: '2026-12-02' }).then(() => (report.closed = true));
    await tick(150);
  },
  async 'keys-wb'() {
    report.closed = false;
    openWorkbench({ printerName: 'the printer', onPrint: (p) => (report.printed = p) }).then((r) => ((report.closed = true), (report.result = r)));
    await tick(250);
  },
  async 'keys-papers'() {
    report.closed = false;
    openPapers().then(() => (report.closed = true));
    await tick(200);
  },
};
// the tutors' scenes (tutor-*), in a module of their own
Object.assign(SCENES, (await import('./libui.tutor.js')).tutorScenes({ report, tick, $, $$ }));
// what main.js loads (school/ui.js): its names, for the bench to check they are all there
window.__uiNames = async () => Object.keys(await import('../../src/school/ui.js')).sort();
window.__state = () => ({ papers: papers().map((p) => p.title), drafts: drafts().map((d) => `${d.lang}:${d.name}`), study: Object.keys(getState().library?.study?.cards ?? {}).length });

async function go() {
  await (SCENES[scene] ?? SCENES.shelf)();
  // a key pressed now must not reach the game
  window.__gameKeys = [];
  const t = document.activeElement && document.activeElement !== document.body ? document.activeElement : document.body;
  if (!/^(wb-page)$/.test(scene)) t.dispatchEvent(new KeyboardEvent('keydown', { key: 'w', code: 'KeyW', bubbles: true }));
  report.leaked = window.__gameKeys.length;
  report.ready = true;
  window.__bench = report;
}
go().catch((e) => {
  report.error = String(e?.stack || e);
  report.ready = true;
  window.__bench = report;
});
