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
// The in-game homework (src/school/homeworkSheet.js, The Tutors and the Quiet Rooms):
//   ?scene=hw-set                   a lesson's practice set answered through, right and wrong: its end
//   ?scene=hw-solve                 …a problem: a wrong answer, a hint, a tutor's hint, the worked solution after two misses
//   ?scene=hw-tutor-away            …the tutor's AI away: written help, its own hints and then the answer (shown: missed)
//   ?scene=hw-practice              a practice test handed in (school.tests untouched, school.practice written)
//   ?scene=hw-review-ask            …its misses, a tutor asked about two at once: each answer in its own box
//   ?scene=hw-desk                  a study room's desk: what to work on (a set started over it, and back)
//   ?scene=hw-notebook              the notebook's Homework tab: in the game, in real life
//   ?scene=hw-listen                …a listening (what is said, "Hear it") answered
//   ?scene=hw-reading               …a lab's reading, with the lab's steps before it
//   ?scene=hw-word                  …a word: its term, how it is said, four meanings
//   ?scene=study-homework           a carrel with homework waiting: its offer, the set, and back to the carrel
//   ?scene=keys-hw                  a set done by the keys alone (driven by libui.mjs)
// When it is done, window.__bench holds what happened (libui.mjs reads it).
//
// A class's lessons are fetched only when wanted (src/school/lessonLoader.js).
// The two classes this bench's save has heard are fetched before any scene
// opens, so that the scenes' short waits time the sheets and not the fetching.
import '../../src/ui/ui.css';
import { loadState, getState, save, addPaper, keepDraft, papers, drafts, notes, setHeroName, assignHomework, homeworkOf, recordHomework, finishLesson } from '../../src/state/state.js';
import { openHomework, openPractice, openDesk } from '../../src/school/homeworkSheet.js';
import { homeworkSet } from '../../src/school/homework.js';
import { lessonsOf, examOf } from '../../src/school/lessons/index.js';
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

// a set opened and played through to its first question of a kind (the ones before it answered right), that one answered
async function showItem(classId, heardIds, lessonId, want) {
  await loadAll([classId]);
  for (const id of heardIds) finishLesson(id);
  const set = homeworkSet(lessonId, { lessons: lessonsOf(classId), heard: Object.keys(getState().school.done), exam: examOf(classId), tries: 0 });
  const at = set.items.findIndex(want);
  report.at = at;
  openHomework({ lessonId });
  await tick(150);
  $('[data-act="begin"]').click();
  await tick(40);
  for (let i = 0; i < at; i++) {
    const it = set.items[i];
    if (it.kind === 'pick') $(`[data-pick="${it.right}"]`).click();
    else {
      $('[data-answer]').value = it.kind === 'solve' ? String(it.solve.answer) : it.solution;
      $('[data-act="check"]').click();
    }
    $('[data-act="next"]').click();
    await tick(30);
  }
  const it = set.items[at];
  // a listening, where the browser can speak: "Hear it" — with no voice of its language here, its words are shown instead
  const hear = $('[data-act="hear"]');
  if (hear) {
    report.hear = { hidden: !!$('.hw-aloud')?.hidden, voice: (speechSynthesis.getVoices() ?? []).some((v) => String(v.lang).toLowerCase().startsWith(String(it.lang ?? '').slice(0, 2).toLowerCase())) };
    hear.click();
    report.hear.after = !$('.hw-aloud')?.hidden;
  }
  report.item = { id: $('[data-hw-item]')?.dataset.hwItem, want: it?.id, context: !!$('.hw-context'), term: $('.hw-term')?.textContent ?? null, say: $('.hw-say')?.textContent ?? null, aloud: $('.hw-aloud')?.textContent ?? null, replies: $$('.lib-reply').length };
  $(`[data-pick="${it.right}"]`)?.click();
  report.item.right = !!$('.lib-reply.right') && !$('[data-said]').hidden;
}

const SCENES = {
  async shelf() {
    openShelf('cs101');
    await tick(150);
    report.toc = $$('.lib-ch').length;
    report.lessons = lessonsOf('cs101').length; // (the count the class has now: 18 since The Four Units)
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
    report.lessons102 = lessonsOf('cs102').length;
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
  // ---- the in-game homework ----
  async 'hw-set'() {
    // CS 101's second lesson: its set answered through — the first pick right, the second wrong, the rest right
    report.closed = false;
    const set = homeworkSet('cs101-2', { lessons: lessonsOf('cs101'), heard: Object.keys(getState().school.done), exam: examOf('cs101'), tries: 0 });
    report.kinds = set.items.map((it) => it.source);
    openHomework({ lessonId: 'cs101-2' }).then((r) => ((report.closed = true), (report.result = r)));
    await tick(150);
    report.intro = $('.lib-lead')?.textContent ?? '';
    report.hasRoot = !!$('[data-hw="cs101-2"]');
    const paid = () => ({ coins: getState().coins, history: getState().history.length, xp: JSON.stringify(getState().stats), streak: JSON.stringify(getState().streak) });
    const before = paid();
    $('[data-act="begin"]').click();
    await tick(60);
    report.noAsk = !$('[data-act="ask"]'); // (no tutor: no "Ask … for a hint")
    report.steps = [];
    for (let i = 0; i < set.items.length; i++) {
      const it = set.items[i];
      const el = $('[data-hw-item]');
      const step = { id: el?.dataset.hwItem, want: it.id, kind: el?.dataset.kind };
      if (it.kind === 'pick') {
        const k = i === 1 ? (it.right + 1) % it.replies.length : it.right;
        $(`[data-pick="${k}"]`).click();
        step.right = $(`[data-pick="${it.right}"]`).classList.contains('right');
        step.wrong = i === 1 ? $(`[data-pick="${k}"]`).classList.contains('wrong') : !$('.lib-reply.wrong');
        step.why = !$('[data-said]').hidden && $('[data-said]').textContent.length > 10;
      }
      step.pip = $$('.lib-pips i')[i]?.className;
      report.steps.push(step);
      $('[data-act="next"]').click();
      await tick(40);
    }
    report.score = $('[data-hw-score]')?.textContent ?? '';
    report.next = $('.lib-next')?.textContent.replace(/\s+/g, ' ').trim() ?? '';
    report.missed = $$('.lib-missed li').length;
    report.saved = homeworkOf('cs101-2');
    report.deck = Object.keys(getState().library?.study?.cards ?? {});
    report.missedId = set.items[1].id;
    report.paidNothing = JSON.stringify(paid()) === JSON.stringify(before);
  },
  async 'hw-solve'() {
    // MATH 101's second lesson, with a tutor's helper: through to its problem; a wrong answer, a hint,
    // the tutor's hint, a second wrong answer — and the worked solution shown
    await loadAll(['math101']);
    for (const id of ['math101-1', 'math101-2']) finishLesson(id);
    const set = homeworkSet('math101-2', { lessons: lessonsOf('math101'), heard: Object.keys(getState().school.done), exam: examOf('math101'), tries: 0 });
    const at = set.items.findIndex((it) => it.kind === 'solve');
    report.at = at;
    const helper = { name: 'Ines', hint: async (item, given) => ((report.asked = { id: item.id, given, typed: item.typed }), { text: 'Start with what the problem gives you, and write the units beside each number.' }) };
    openHomework({ lessonId: 'math101-2', helper }).then((r) => ((report.closed = true), (report.result = r)));
    await tick(150);
    $('[data-act="begin"]').click();
    await tick(40);
    for (let i = 0; i < at; i++) {
      $(`[data-pick="${set.items[i].right}"]`).click();
      $('[data-act="next"]').click();
      await tick(30);
    }
    const it = set.items[at];
    report.kind = $('[data-hw-item]')?.dataset.kind;
    report.askBtn = $('[data-act="ask"]')?.textContent ?? '';
    const box = $('[data-answer]');
    box.value = '0.0001';
    $('[data-act="check"]').click();
    report.first = { said: $('[data-said]').textContent, wrong: $('[data-said]').classList.contains('wrong'), how: !$('[data-how]').hidden, next: $('[data-act="next"]').disabled };
    $('[data-act="hint"]').click();
    report.hints = $$('[data-hints] li').length;
    $('[data-act="ask"]').click();
    await tick(80);
    report.help = $('[data-help]').textContent;
    box.value = '0.0002';
    $('[data-act="check"]').click();
    report.second = { said: $('[data-said]').textContent, how: !$('[data-how]').hidden, next: !$('[data-act="next"]').disabled, pip: $$('.lib-pips i')[at]?.className };
    // and the right answer typed after: told so, still counted missed
    box.value = String(it.solve.answer);
    $('[data-act="check"]').click();
    report.after = { said: $('[data-said]').textContent, right: $('[data-said]').classList.contains('right') };
    $('[data-how]')?.scrollIntoView({ block: 'center' });
    await tick(150);
  },
  async 'hw-tutor-away'() {
    // the tutor's AI away: written help climbs the problem's own hints, then its worked solution — which,
    // handed over, shows the problem and counts it missed (a typed "2" is no count of hints had)
    await loadAll(['math101']);
    for (const id of ['math101-1', 'math101-2']) finishLesson(id);
    const set = homeworkSet('math101-2', { lessons: lessonsOf('math101'), heard: Object.keys(getState().school.done), exam: examOf('math101'), tries: 0 });
    const at = set.items.findIndex((it) => it.kind === 'solve');
    const it = set.items[at];
    report.at = at;
    report.hints = it.hints.length;
    report.asks = [];
    // as the tutors' hintFor answers with no server: its ladder's rung `given` (own hints, then the solution)
    const rungs = [...it.hints, `Here’s the whole way through: ${it.solution}`];
    const helper = { name: 'Ines', hint: async (item, given) => (report.asks.push({ given, typed: item.typed }), { text: null, why: 'away', written: rungs[Math.min(given, rungs.length - 1)] }) };
    openHomework({ lessonId: 'math101-2', helper }).then((r) => ((report.closed = true), (report.result = r)));
    await tick(150);
    $('[data-act="begin"]').click();
    await tick(40);
    for (let i = 0; i < at; i++) {
      $(`[data-pick="${set.items[i].right}"]`).click();
      $('[data-act="next"]').click();
      await tick(30);
    }
    $('[data-answer]').value = '2';
    $('[data-act="ask"]').click();
    await tick(60);
    report.first = { how: !$('[data-how]').hidden, settled: !$('[data-act="next"]').disabled, help: $('[data-help]').textContent };
    $('[data-act="hint"]').click();
    $('[data-act="ask"]').click();
    await tick(60);
    report.second = { how: !$('[data-how]').hidden, settled: !$('[data-act="next"]').disabled, help: $('[data-help]').textContent, pip: $$('.lib-pips i')[at]?.className };
    $('[data-answer]').value = String(it.solve.answer);
    $('[data-act="check"]').click();
    $('[data-act="next"]').click();
    await tick(30);
    for (let i = at + 1; i < set.items.length; i++) {
      const x = set.items[i];
      if (x.kind === 'pick') $(`[data-pick="${x.right}"]`).click();
      else {
        $('[data-answer]').value = x.kind === 'solve' ? String(x.solve.answer) : x.solution;
        $('[data-act="check"]').click();
      }
      $('[data-act="next"]').click();
      await tick(30);
    }
    report.score = $('[data-hw-score]')?.textContent ?? '';
    report.saved = homeworkOf('math101-2');
    report.solveId = it.id;
  },
  async 'hw-practice'() {
    // every lesson of CS 101 heard: a practice test of twelve, handed in, some wrong
    for (const l of lessonsOf('cs101')) finishLesson(l.id);
    const before = JSON.stringify(getState().school.tests ?? null);
    const paidBefore = JSON.stringify({ coins: getState().coins, history: getState().history.length, stats: getState().stats });
    report.closed = false;
    openPractice({ classId: 'cs101', rand }).then((r) => ((report.closed = true), (report.result = r)));
    await tick(150);
    report.hasRoot = !!$('[data-practice="cs101"]');
    report.intro = $('.lib-lead')?.textContent ?? '';
    $('[data-act="begin"]').click();
    await tick(40);
    report.told = [];
    let n = 0;
    while ($('[data-hw-item]') && n < 30) {
      const count = $$('.lib-reply[data-pick]').length;
      $(`[data-pick="${n % 3 === 0 ? 0 : count - 1}"]`).click();
      // nothing told before it is handed in
      report.told.push(!!$('.lib-reply.right, .lib-reply.wrong') || !$('[data-said]').hidden);
      $('[data-act="next"]').click();
      await tick(30);
      n++;
    }
    report.asked = n;
    report.score = $('[data-hw-score]')?.textContent ?? '';
    report.weak = $$('.hw-weak [data-act="read"]').length;
    report.review = $$('.hw-review li').length;
    report.testsSame = JSON.stringify(getState().school.tests ?? null) === before;
    report.practice = getState().school.practice?.cs101 ?? null;
    report.paidNothing = JSON.stringify({ coins: getState().coins, history: getState().history.length, stats: getState().stats }) === paidBefore;
  },
  async 'hw-review-ask'() {
    // a practice test handed in with misses, and a tutor asked about two of them at once: each answer lands in its own box
    for (const l of lessonsOf('cs101')) finishLesson(l.id);
    const helper = { name: 'Ines', explain: (item) => new Promise((ok) => setTimeout(() => ok({ text: `About ${item.id}.` }), 120)) };
    openPractice({ classId: 'cs101', rand, helper });
    await tick(150);
    $('[data-act="begin"]').click();
    await tick(40);
    let n = 0;
    while ($('[data-hw-item]') && n < 30) {
      const count = $$('.lib-reply[data-pick]').length;
      $(`[data-pick="${n % 3 === 0 ? 0 : count - 1}"]`).click();
      $('[data-act="next"]').click();
      await tick(30);
      n++;
    }
    const asks = $$('[data-act="explain"]');
    report.asks = asks.length;
    asks[0]?.click();
    asks[1]?.click();
    await tick(500);
    report.boxes = $$('.hw-review [data-help]').filter((b) => !b.hidden).map((b) => b.textContent.replace(/[ \n\t]+/g, ' ').trim());
  },
  async 'hw-desk'() {
    assignHomework('cs101-1');
    assignHomework('cs102-1');
    report.closed = false;
    openDesk({ where: 'study' }).then(() => (report.closed = true));
    await tick(200);
    report.where = $('[data-desk]')?.dataset.desk;
    report.waiting = $$('[data-desk-act="homework"]').length;
    report.options = $$('[data-desk-lesson] option').length;
    report.acts = $$('[data-desk-act]').map((b) => b.dataset.deskAct);
    // a set started over it: the desk out of sight; Esc out of the set brings it back
    $('[data-desk-act="homework"]').click();
    await tick(250);
    report.over = { hw: !!$('[data-hw]'), deskHidden: $('[data-desk]')?.closest('.sc-overlay').hidden };
    // begun, one question answered, and left: a set half done keeps no score
    $('[data-act="begin"]').click();
    await tick(40);
    $('[data-pick="0"]')?.click();
    key('Escape', $('[data-hw]'));
    await tick(150);
    report.back = { hw: !!$('[data-hw]'), deskShown: !$('[data-desk]')?.closest('.sc-overlay').hidden };
    report.halfDone = homeworkOf('cs101-1');
  },
  async 'hw-notebook'() {
    assignHomework('cs101-1');
    assignHomework('cs101-3');
    recordHomework('cs101-2', { right: 4, of: 5, missed: [] });
    openNotebook({ tab: 'homework' });
    await tick(250);
    report.tabOn = $('[data-tab="homework"]').classList.contains('on');
    report.game = !!$('[data-hw-game]');
    report.life = !!$('[data-hw-life]');
    report.waiting = $$('[data-hw-waiting]').length;
    report.done = $$('[data-hw-done]').map((el) => el.textContent.replace(/\s+/g, ' ').trim());
    report.starts = $$('[data-hw-start]').length;
    report.picker = $$('[data-hw-choose] option').length;
    report.deeds = $$('[data-hw-life] .sc-hw').length;
    report.order = $('[data-hw-game]').compareDocumentPosition($('[data-hw-life]')) & Node.DOCUMENT_POSITION_FOLLOWING ? 'game first' : 'life first';
    // a set from the notebook, and back to its tab
    $('[data-hw-start="cs101-1"]').click();
    await tick(250);
    report.over = { hw: !!$('[data-hw="cs101-1"]'), nbHidden: $('[data-hw-game]')?.closest('.sc-overlay').hidden };
    key('Escape', $('[data-hw]'));
    await tick(150);
    report.back = { hw: !!$('[data-hw]'), nbShown: !$('[data-hw-game]')?.closest('.sc-overlay').hidden, tabOn: $('[data-tab="homework"]').classList.contains('on') };
  },
  async 'study-homework'() {
    assignHomework('cs101-1');
    assignHomework('cs101-2');
    openStudy({ rand, today: '2026-12-02' });
    await tick(150);
    report.offer = $('[data-act="homework"]')?.textContent ?? '';
    report.hint = $$('.lib-hint').map((p) => p.textContent).join(' | ');
    $('[data-act="homework"]').click();
    await tick(300);
    report.opened = $('[data-hw]')?.dataset.hw ?? null; // (the oldest waiting)
    report.carrelGone = !$('[data-kicker]') || $('[data-kicker]').textContent.startsWith('Homework');
    key('Escape', $('[data-hw]'));
    await tick(300);
    report.backAtCarrel = $('[data-title]')?.textContent ?? '';
  },
  async 'hw-listen'() {
    await showItem('span101', ['span101-1', 'span101-2'], 'span101-2', (it) => it.source === 'listen');
  },
  async 'hw-reading'() {
    await showItem('math101', ['math101-1', 'math101-2', 'math101-3', 'math101-4'], 'math101-4', (it) => it.source === 'reading');
  },
  async 'hw-word'() {
    await showItem('span101', ['span101-1', 'span101-2', 'span101-3'], 'span101-3', (it) => it.source === 'word');
  },
  async 'keys-hw'() {
    // a Spanish lesson (a translation, a listening) — its answers handed to libui.mjs, which plays it by the keys
    await loadAll(['span101']);
    for (const id of ['span101-1', 'span101-2', 'span101-3']) finishLesson(id);
    const set = homeworkSet('span101-3', { lessons: lessonsOf('span101'), heard: Object.keys(getState().school.done), exam: examOf('span101'), tries: 0 });
    report.plan = set.items.map((it) => (it.kind === 'pick' ? { pick: it.right } : { type: it.solution }));
    report.closed = false;
    openHomework({ lessonId: 'span101-3' }).then((r) => ((report.closed = true), (report.result = r)));
    await tick(200);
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
