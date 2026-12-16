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
//   ?scene=wbd-draw                 a study room's whiteboard: strokes in three colors and three sizes, saved
//   ?scene=wbd-text                 …words typed on it, a second line, set by a click away
//   ?scene=wbd-undo                 …undo, redo, clear, and the clear undone
//   ?scene=wbd-lesson               …a lesson written up on it (its recap, then its words)
//   ?scene=wbd-keys                 …opened for libui.mjs to drive with real keys and a real mouse
//   ?scene=wbd-full                 …a board at the save's cap: what does not fit is refused, and said
//   ?scene=wbd-erase                …the eraser: ink rubbed out to the board's own white, words it crosses gone
//   ?scene=wbd-odd                  …opened twice at once, a canvas with no 2D drawing, a save it did not write,
//                                    a write-up cancelled while its lesson is fetched, a download refused
//   ?scene=wbd-stray                …opened for libui.mjs: a real mouse let go off the board (no capture)
// When it is done, window.__bench holds what happened (libui.mjs reads it).
//
// A class's lessons are fetched only when wanted (src/school/lessonLoader.js).
// The two classes this bench's save has heard are fetched before any scene
// opens, so that the scenes' short waits time the sheets and not the fetching.
import '../../src/ui/ui.css';
import { loadState, getState, save, addPaper, keepDraft, papers, drafts, notes, setHeroName, assignHomework, homeworkOf, recordHomework, finishLesson, keepBoard, boardOf } from '../../src/state/state.js';
import { openHomework, openPractice, openDesk } from '../../src/school/homeworkSheet.js';
import { homeworkSet } from '../../src/school/homework.js';
import { tutorHelper } from '../../src/ai/tutor.js';
import { tutorById } from '../../src/school/tutors.js';
import { classById } from '../../src/school/catalogue.js';
import { lessonsOf, examOf } from '../../src/school/lessons/index.js';
import { openWhiteboard, paintBoard } from '../../src/school/whiteboard.js';
import { SCHOOL } from '../../src/school/session.js';
import { BOARD, BOARD_MAX, INKS, LINE, blankBoard, addStroke, compact, modelSize, transcript, textBox, fontAt, pack, unpack } from '../../src/school/boardmodel.js';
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
// …nor these: the game's mouse-look and its click to swing listen on window too
window.__gamePointer = [];
for (const type of ['pointerdown', 'pointermove', 'pointerup', 'mousedown', 'mousemove', 'mouseup', 'click', 'wheel', 'contextmenu']) window.addEventListener(type, () => window.__gamePointer.push(type));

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
  report.item = { id: $('[data-hw-item]')?.dataset.hwItem, want: it?.id, said: $('[data-said]')?.textContent ?? null, context: !!$('.hw-context'), term: $('.hw-term')?.textContent ?? null, say: $('.hw-say')?.textContent ?? null, aloud: $('.hw-aloud')?.textContent ?? null, replies: $$('.lib-reply').length };
  $(`[data-pick="${it.right}"]`)?.click();
  report.item.right = !!$('.lib-reply.right') && !$('[data-said]').hidden;
}

// ---------- the whiteboard ----------

// a board's canvas, as the room's 3D board hands it over: 2048 × 1024, painted clean
function boardCanvas() {
  const c = document.createElement('canvas');
  c.width = BOARD.w;
  c.height = BOARD.h;
  paintBoard(c, null);
  return c;
}
// a stroke drawn with synthetic pointer events, in board units
function stroke(canvas, pts, pointerId = 7) {
  const r = canvas.getBoundingClientRect();
  const at = ([x, y]) => ({ clientX: r.left + (x * r.width) / BOARD.w, clientY: r.top + (y * r.height) / BOARD.h });
  const ev = (type, p, buttons) => canvas.dispatchEvent(new PointerEvent(type, { ...at(p), pointerId, pointerType: 'mouse', isPrimary: true, button: 0, buttons, bubbles: true, cancelable: true }));
  ev('pointerdown', pts[0], 1);
  for (const p of pts.slice(1)) ev('pointermove', p, 1);
  ev('pointerup', pts[pts.length - 1], 0);
}
const wave = (x0, y0, len = 900, n = 40) => Array.from({ length: n }, (_, i) => [x0 + (i * len) / (n - 1), y0 + Math.sin(i / 3) * 40]);
// is the board dark (written on) at these points of it?
const inkAt = (canvas, pts) =>
  pts.filter(([x, y]) => {
    const d = canvas.getContext('2d').getImageData(Math.round(x), Math.round(y), 1, 1).data;
    return d[0] + d[1] + d[2] < 600;
  }).length;
// how many pixels of a part of the board are dark (written on)
function inkIn(canvas, x0, y0, x1, y1) {
  const d = canvas.getContext('2d').getImageData(x0, y0, x1 - x0, y1 - y0).data;
  let n = 0;
  for (let i = 0; i < d.length; i += 4) if (d[i] + d[i + 1] + d[i + 2] < 600) n++;
  return n;
}
const measure = (() => {
  const m = document.createElement('canvas').getContext('2d');
  return (t, px) => ((m.font = fontAt(px)), m.measureText(String(t)).width);
})();
function openBoard(model = null, id = 'study:0') {
  const canvas = boardCanvas();
  report.saves = 0;
  report.closed = false;
  openWhiteboard({ id, name: id === 'study:0' ? 'Study Room I' : 'Study Room II', canvas, model, heard: Object.keys(getState().school?.done ?? {}), onSave: (m) => (report.saves++, keepBoard(id, m)) }).then((r) => ((report.closed = true), (report.result = r)));
  return canvas;
}
const kept = (id = 'study:0') => boardOf(id)?.items ?? [];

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
    // the tutor's AI away (the real helper, switched off): her notes are the problem's own hints, listed with
    // the set's, and past them only a pointer to "Show me how" — never the answer, never counted missed (a
    // typed "2" is no count of hints had)
    localStorage.setItem('crownbound_ai', 'off');
    await loadAll(['math101']);
    for (const id of ['math101-1', 'math101-2']) finishLesson(id);
    const set = homeworkSet('math101-2', { lessons: lessonsOf('math101'), heard: Object.keys(getState().school.done), exam: examOf('math101'), tries: 0 });
    const at = set.items.findIndex((it) => it.kind === 'solve');
    const it = set.items[at];
    report.at = at;
    report.hints = it.hints.length;
    report.asks = [];
    const real = tutorHelper({ tutor: tutorById('ines'), cls: () => classById('math101') });
    const helper = { name: real.name, hint: (item, given) => (report.asks.push({ given, typed: item.typed }), real.hint(item, given)) };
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
    const listed = () => $$('[data-hints] li').map((li) => li.textContent.trim());
    report.first = { how: !$('[data-how]').hidden, settled: !$('[data-act="next"]').disabled, help: $('[data-help]').textContent, listed: listed() };
    $('[data-act="hint"]').click();
    report.afterHint = listed();
    $('[data-act="ask"]').click();
    await tick(60);
    report.second = { how: !$('[data-how]').hidden, settled: !$('[data-act="next"]').disabled, help: $('[data-help]').textContent, pip: $$('.lib-pips i')[at]?.className, listed: listed() };
    report.ownHints = it.hints.map((h) => h.replace(/[*_`]/g, '').trim());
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
  async 'hw-enter'() {
    // two wrong answers typed and checked with Enter: the problem shown, and the foot says Enter goes on. With
    // the wrong answer still in the box, Enter goes on; a new answer typed is checked first
    await loadAll(['math101']);
    for (const id of ['math101-1', 'math101-2']) finishLesson(id);
    const set = homeworkSet('math101-2', { lessons: lessonsOf('math101'), heard: Object.keys(getState().school.done), exam: examOf('math101'), tries: 0 });
    const at = set.items.findIndex((it) => it.kind === 'solve');
    report.at = at;
    openHomework({ lessonId: 'math101-2' });
    await tick(150);
    $('[data-act="begin"]').click();
    await tick(40);
    for (let i = 0; i < at; i++) {
      $(`[data-pick="${set.items[i].right}"]`).click();
      $('[data-act="next"]').click();
      await tick(30);
    }
    const box = $('[data-answer]');
    const enter = async (v) => {
      if (v !== undefined) box.value = v;
      box.focus();
      key('Enter', box);
      await tick(30);
    };
    await enter('0.0001');
    await enter('0.0002');
    report.shown = { kicker: $('[data-kicker]').textContent, how: !$('[data-how]').hidden, foot: $('.sc-left')?.textContent ?? '' };
    await enter('0.0003'); // a new answer: checked, not passed over
    report.newOne = { kicker: $('[data-kicker]').textContent, said: $('[data-said]').textContent };
    await enter(); // the same answer still in the box: on to the next question
    report.after = { kicker: $('[data-kicker]').textContent, pip: $$('.lib-pips i')[at]?.className };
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
  async 'hw-review-away'() {
    // a practice test's misses gone over with a tutor whose AI is away (the real helper): her word that she
    // can't look anything up, and the lesson's lines around the question — not the why already printed above
    localStorage.setItem('crownbound_ai', 'off');
    for (const l of lessonsOf('cs101')) finishLesson(l.id);
    const helper = tutorHelper({ tutor: tutorById('ines'), cls: () => classById('cs101') });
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
    const first = $('[data-act="explain"]');
    const li = first?.closest('li');
    first?.click();
    await tick(300);
    const box = li?.querySelector('[data-help]');
    report.why = li?.querySelector('.hw-whyline')?.textContent.trim() ?? '';
    report.box = box?.textContent.replace(/[ \n\t]+/g, ' ').trim() ?? '';
  },
  async 'hw-desk'() {
    assignHomework('cs101-1');
    assignHomework('cs102-1');
    report.closed = false;
    openDesk({ where: 'study' }).then(() => (report.closed = true));
    await tick(200);
    report.where = $('[data-desk]')?.dataset.desk;
    report.sub = $('[data-desk]')?.closest('.lib-sheet')?.querySelector('.sc-sub')?.textContent ?? '';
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
  // a translation's box: a strict one (pinyin's tones) says its accents count, a lenient one that they don't
  async 'hw-strict'() {
    await showItem('chin101', ['chin101-1'], 'chin101-1', (it) => it.kind === 'translate' && it.translate?.lenient === false);
  },
  async 'hw-translate'() {
    await showItem('span101', ['span101-1'], 'span101-1', (it) => it.kind === 'translate' && it.translate?.lenient !== false);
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
  async 'wbd-draw'() {
    const canvas = openBoard();
    await tick(150);
    report.inEditor = canvas.parentElement?.classList.contains('wbd-board') && !!$('.wbd-root[data-slate-root="whiteboard"][data-wbd="study:0"]');
    report.whiteFirst = inkAt(canvas, wave(200, 250)) === 0;
    window.__gamePointer = [];
    const lines = [
      ['#1f5fbf', '0', wave(200, 250)],
      ['#c0392b', '1', wave(200, 500)],
      ['#2e7d32', '2', wave(200, 750)],
    ];
    for (const [c, size, pts] of lines) {
      $(`[data-color="${c}"]`).click();
      $(`[data-size="${size}"]`).click();
      stroke(canvas, pts);
    }
    await tick(150);
    report.dark = lines.map(([, , pts]) => inkAt(canvas, pts));
    await tick(650);
    report.kept = kept().map((it) => `${it.t} ${it.c} ${it.w}`);
    report.saved = report.saves;
    report.pointerLeak = window.__gamePointer.length;
    // a notebook opened over the board and shut again lets go of these: the board takes them back on focus
    report.heldOpen = SCHOOL.sheet === true && document.body.classList.contains('talk-held');
    SCHOOL.sheet = false;
    document.body.classList.remove('talk-held');
    $('[data-tool="pen"]').focus();
    report.heldAgain = SCHOOL.sheet === true && document.body.classList.contains('talk-held');
    // a picture of it downloaded
    const clicked = [];
    const real = HTMLAnchorElement.prototype.click;
    HTMLAnchorElement.prototype.click = function () {
      clicked.push({ name: this.download, blob: this.href.startsWith('blob:'), inRoot: !!this.closest('.wbd-root') });
    };
    $('[data-act="download"]').click();
    await tick(600);
    HTMLAnchorElement.prototype.click = real;
    report.download = clicked[0] ?? null;
    report.said = $('[data-wbd-said]').textContent;
  },
  async 'wbd-text'() {
    const canvas = openBoard();
    await tick(150);
    $('[data-tool="text"]').click();
    stroke(canvas, [[260, 260]]);
    await tick(80);
    const ta = $('.wbd-type');
    report.boxOpen = !!ta && document.activeElement === ta;
    ta.value = 'Plan the week';
    ta.dispatchEvent(new Event('input'));
    ta.value += '\nStudy on Monday';
    ta.dispatchEvent(new Event('input'));
    report.boxGrew = parseFloat(ta.style.height) > parseFloat(ta.style.fontSize) * 2;
    // the box's lines stand where the board will draw them (its line height the board's), none clipped
    const tcs = getComputedStyle(ta);
    report.lineBox = Math.abs(parseFloat(tcs.lineHeight) / parseFloat(tcs.fontSize) - LINE) < 0.01 && ta.scrollHeight <= ta.clientHeight + 1;
    // a click away sets it
    stroke(canvas, [[1500, 820]]);
    await tick(700);
    report.boxGone = !$('.wbd-type');
    report.texts = kept().filter((it) => it.t === 'text').map((it) => `${it.text} @${it.s}`);
    report.transcript = transcript({ items: kept() });
    report.dark = inkIn(canvas, 250, 200, 900, 430);
    // a second note, in red, then the first clicked again: its box opens with its words
    $('[data-color="#c0392b"]').click();
    stroke(canvas, [[260, 640]]);
    await tick(60);
    $('.wbd-type').value = 'Ask Ines about MATH 201';
    $('.wbd-type').dispatchEvent(new Event('input'));
    stroke(canvas, [[1500, 900]]);
    await tick(60);
    stroke(canvas, [[300, 290]]);
    await tick(80);
    report.reopened = $('.wbd-type')?.value ?? null;
    $('.wbd-type').blur();
    await tick(650);
    report.transcript2 = transcript({ items: kept() });
  },
  async 'wbd-undo'() {
    const canvas = openBoard();
    await tick(150);
    stroke(canvas, wave(200, 300));
    stroke(canvas, wave(200, 600));
    await tick(650);
    report.two = kept().length;
    const n = () => compact({ items: kept() }).items.reduce((sum, it) => sum + it.p.split('.').length, 0);
    report.strokes = [n()];
    $('[data-act="undo"]').click();
    await tick(650);
    report.strokes.push(n());
    report.afterUndoDark = inkAt(canvas, wave(200, 600));
    $('[data-act="redo"]').click();
    await tick(650);
    report.strokes.push(n());
    $('[data-act="clear"]').click();
    await tick(80);
    report.asked = $('.wbd-dialog h2')?.textContent ?? null;
    $('.wbd-dialog [data-dlg="yes"]').click();
    await tick(650);
    report.strokes.push(kept().length);
    report.clearDark = inkAt(canvas, wave(200, 300)) + inkAt(canvas, wave(200, 600));
    $('[data-act="undo"]').click();
    await tick(650);
    report.strokes.push(n());
    report.backDark = inkAt(canvas, wave(200, 300));
    report.redoOff = $('[data-act="redo"]').disabled === false;
  },
  async 'wbd-lesson'() {
    const canvas = openBoard();
    await tick(150);
    stroke(canvas, wave(200, 900)); // something on the board first: the write-up wipes it (Undo brings it back)
    await tick(50);
    $('[data-act="lesson"]').click();
    await tick(400);
    const cls = $('.wbd-dialog [data-ref="cls"]');
    report.classes = [...cls.options].map((o) => o.value);
    cls.value = 'cs101';
    cls.dispatchEvent(new Event('change'));
    await tick(300);
    const les = $('.wbd-dialog [data-ref="les"]');
    report.lessons = [...les.options].map((o) => o.textContent);
    report.warned = !!$('.wbd-dialog .wbd-note');
    les.value = 'cs101-2';
    $('.wbd-dialog [data-dlg="yes"]').click();
    await tick(900);
    report.recapBoard = transcript({ items: kept() });
    report.recapSizes = [...new Set(kept().map((it) => it.s))];
    report.inside = kept().every((it) => {
      const b = textBox(it, measure);
      return b.x >= 0 && b.y >= 0 && b.x + b.w <= BOARD.w && b.y + b.h <= BOARD.h;
    });
    report.oldGone = !kept().some((it) => it.t !== 'text');
    report.said = $('[data-wbd-said]').textContent;
    // the words, the second way (a picture of this one is taken: the words board)
    const shotRecap = canvas.toDataURL('image/png').length;
    report.recapPicture = shotRecap > 20000;
    $('[data-act="lesson"]').click();
    await tick(300);
    $('.wbd-dialog [data-ref="cls"]').value = 'cs101';
    $('.wbd-dialog [data-ref="cls"]').dispatchEvent(new Event('change'));
    await tick(200);
    $('.wbd-dialog [data-ref="les"]').value = 'cs101-2';
    $('.wbd-dialog [data-ref="part"]').value = 'words';
    $('.wbd-dialog [data-dlg="yes"]').click();
    await tick(900);
    report.wordsBoard = transcript({ items: kept() });
    // and back to the recap for the picture
    $('[data-act="undo"]').click();
    await tick(650);
    report.backToRecap = transcript({ items: kept() }) === report.recapBoard;
  },
  async 'wbd-keys'() {
    openBoard();
    await tick(200);
    window.__gamePointer = [];
  },
  async 'wbd-full'() {
    // a board filled to within a few letters of the save's cap: strokes no tolerance can thin, every one
    // another color from the one before (so nothing joins)
    let seed = 5;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    // (small zigzags, each in a patch of its own: dense in letters, sparse on the board)
    let m = blankBoard();
    for (let i = 0; ; i++) {
      const x0 = Math.floor(rnd() * 1980) + 30, y0 = Math.floor(rnd() * 960) + 30;
      const pts = [];
      for (let j = 0; j < (modelSize(m) < BOARD_MAX - 400 ? 30 : 2); j++) pts.push(x0 + (j % 2 ? 6 : -6) + Math.floor(rnd() * 5), y0 + Math.floor(rnd() * 13) - 6);
      const next = addStroke(m, { t: 'ink', c: INKS[i % 4].c, w: 10 + (i % 3), points: pts });
      if (modelSize(next) > BOARD_MAX) break; // (each another color and width from the last: compacting joins nothing)
      m = next;
    }
    m = compact(m);
    report.startKB = (modelSize(m) / 1024).toFixed(2);
    report.startKept = keepBoard('study:1', m);
    const startItems = kept('study:1').length;
    const canvas = openBoard(m, 'study:1');
    await tick(200);
    $('[data-color="#1b1b1b"]').click();
    $('[data-size="2"]').click();
    const line = wave(300, 512, 1400, 60);
    const before = inkAt(canvas, line); // (the strokes already there cross it here and there)
    stroke(canvas, line);
    await tick(700);
    report.fullSaid = $('[data-wbd-said]').textContent;
    report.keptStill = kept('study:1').length === startItems;
    report.shownAnyway = inkAt(canvas, line) > before + 30;
    // Leave: asked first — and Stay keeps him there
    $('[data-act="leave"]').click();
    await tick(100);
    report.leaveAsked = $('.wbd-dialog h2')?.textContent ?? null;
    $('.wbd-dialog [data-dlg="no"]').click();
    await tick(100);
    report.stayed = !report.closed && !!$('.wbd-root');
    // Undo makes room again
    $('[data-act="undo"]').click();
    await tick(700);
    report.roomSaid = $('[data-wbd-said]').textContent;
    // full again, and he leaves anyway: the board shows what was kept
    stroke(canvas, line);
    await tick(700);
    const other = document.createElement('div');
    other.className = 'sc-overlay'; // (another school screen, still open: the board must not let go of SCHOOL.sheet)
    document.body.append(other);
    $('[data-act="leave"]').click();
    await tick(100);
    $('.wbd-dialog [data-dlg="yes"]').click();
    const t0 = performance.now();
    while (!report.closed && performance.now() - t0 < 4000) await tick(20);
    report.closeMs = Math.round(performance.now() - t0);
    for (let i = 0; i < 100 && document.querySelector('.wbd-root'); i++) await tick(20); // (its fade)
    report.othersKept = SCHOOL.sheet === true && document.body.classList.contains('talk-held');
    other.remove();
    report.leftFull = report.closed && report.result?.full === true;
    report.reverted = inkAt(canvas, line) <= before + 2;
    report.canvasBack = canvas.parentNode === null && !canvas.hasAttribute('class') && !canvas.hasAttribute('style');
    // the board opened again, to be seen as it was kept
    openWhiteboard({ id: 'study:1', name: 'Study Room II', canvas, model: boardOf('study:1'), onSave: (x) => keepBoard('study:1', x) });
    await tick(200);
  },
  async 'wbd-erase'() {
    // (the reviewer's: the eraser was never drawn with in a scene)
    const canvas = openBoard();
    const blank = boardCanvas();
    await tick(150);
    $('[data-color="#1f5fbf"]').click();
    stroke(canvas, wave(200, 300, 1200));
    $('[data-tool="text"]').click();
    stroke(canvas, [[300, 700]]);
    await tick(60);
    const ta = $('.wbd-type');
    ta.value = 'Rub me out';
    ta.dispatchEvent(new Event('input'));
    ta.blur();
    await tick(60);
    const word = () => inkIn(canvas, 280, 640, 760, 760);
    report.wordBefore = word();
    $('[data-tool="eraser"]').click();
    $('[data-size="2"]').click();
    stroke(canvas, wave(900, 300, 600, 30)); // across the line's right half
    stroke(canvas, [[1600, 600], [1700, 660], [1840, 760]]); // over the bare board only
    stroke(canvas, [[280, 700], [400, 700], [520, 700]]); // across the words
    await tick(700);
    report.said = $('[data-wbd-said]').textContent;
    report.wordAfter = word();
    // rubbed-out ink is the board's own white again — opaque, as a clean board is there — and the bare board
    // under the eraser is as it was (the eraser cuts only the ink's layer, never the board)
    const px = (c, x, y) => [...c.getContext('2d').getImageData(x, y, 1, 1).data];
    report.groundDiff = [[1000, 300], [1300, 300], [1700, 650], [1800, 730]].map(([x, y]) => Math.max(...px(canvas, x, y).map((v, i) => Math.abs(v - px(blank, x, y)[i]))));
    report.leftHalf = inkAt(canvas, wave(200, 300, 600, 20));
    report.keptKinds = kept().map((it) => it.t).join();
    // what is kept, painted afresh (as the room's board is at a load), is what the editor shows, pixel for pixel
    const again = document.createElement('canvas');
    again.width = BOARD.w;
    again.height = BOARD.h;
    paintBoard(again, boardOf('study:0'));
    const A = canvas.getContext('2d').getImageData(0, 0, BOARD.w, BOARD.h).data, B = again.getContext('2d').getImageData(0, 0, BOARD.w, BOARD.h).data;
    let differ = 0;
    for (let i = 0; i < A.length; i += 4) if (Math.max(Math.abs(A[i] - B[i]), Math.abs(A[i + 1] - B[i + 1]), Math.abs(A[i + 2] - B[i + 2]), Math.abs(A[i + 3] - B[i + 3])) > 8) differ++;
    report.paintedDiffer = differ;
    $('[data-act="undo"]').click();
    await tick(80);
    report.wordBack = word();
  },
  async 'wbd-odd'() {
    // (the reviewer's) 1. opened twice on one canvas — E pressed again while the first editor still fades out:
    // the canvas goes back to where it FIRST came from, as it was
    const host = document.createElement('div');
    const c = boardCanvas();
    c.className = 'lent';
    c.setAttribute('style', 'width: 10px');
    const mark = document.createElement('i');
    host.append(c, mark);
    document.body.append(host);
    const leave = () => $('.wbd-root:not(.closing) [data-act="leave"]').click();
    const first = openWhiteboard({ id: 'study:0', canvas: c, onSave: () => true });
    await tick(120);
    leave();
    await first;
    const second = openWhiteboard({ id: 'study:0', canvas: c, onSave: () => true });
    await tick(300);
    report.twiceOneRoot = document.querySelectorAll('.wbd-root').length === 1 && c.parentElement?.classList.contains('wbd-board');
    leave();
    await second;
    await tick(300);
    report.twiceBack = c.parentNode === host && c.nextSibling === mark && c.getAttribute('class') === 'lent' && c.getAttribute('style') === 'width: 10px';
    report.twiceLetGo = !document.querySelector('.wbd-root') && SCHOOL.sheet === false && !document.body.classList.contains('talk-held');
    host.remove();
    // 2. a canvas with no 2D drawing to give (a WebGL canvas): it opens all the same, on a canvas of its own
    const g = document.createElement('canvas');
    g.width = BOARD.w;
    g.height = BOARD.h;
    report.glMade = !!g.getContext('webgl');
    let glDone = null;
    openWhiteboard({ id: 'study:0', canvas: g, onSave: () => true }).then((r) => (glDone = r));
    await tick(150);
    const own = $('.wbd-root canvas.wbd-canvas');
    report.glOpened = !!own && own !== g;
    if (own) stroke(own, wave(200, 300));
    await tick(60);
    report.glDraws = !!own && inkAt(own, wave(200, 300)) > 10;
    leave();
    await tick(250);
    report.glClosed = !!glDone && !document.querySelector('.wbd-root') && SCHOOL.sheet === false;
    // 3. a save this build did not write: a stroke a billion units long beside an eraser (it froze the page for
    // seconds and the board would not open) — opened at once, the far stroke not read, the near one drawn
    const far = { v: 1, items: [{ t: 'ink', c: '#1b1b1b', w: 10, p: pack([0, 0, 1e9, 0]) }, { t: 'ink', c: '#1b1b1b', w: 10, p: pack([200, 500, 800, 500]) }, { t: 'erase', w: 80, p: pack([10, 10, 20, 20]) }], at: null };
    const fc = boardCanvas();
    const t0 = performance.now();
    let farThrew = false;
    try {
      openWhiteboard({ id: 'study:1', canvas: fc, model: far, onSave: () => true });
    } catch {
      farThrew = true;
    }
    report.farMs = Math.round(performance.now() - t0);
    await tick(100);
    report.farOpened = !farThrew && !!document.querySelector('.wbd-root') && inkAt(fc, [[400, 500], [600, 500]]) === 2;
    leave();
    await tick(250);
    // 4. "Write up a lesson" cancelled while its lesson is still being fetched: nothing is written
    const wc = boardCanvas();
    let wSaves = 0;
    openWhiteboard({ id: 'study:1', canvas: wc, heard: ['eng101-1', 'eng101-2'], onSave: () => (wSaves++, true) });
    await tick(150);
    $('[data-act="lesson"]').click();
    await tick(500);
    report.lateClass = $('.wbd-dialog [data-ref="cls"]')?.value ?? null;
    $('.wbd-dialog [data-dlg="yes"]').click();
    $('.wbd-root').dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true })); // at once
    await tick(1500);
    report.lateNothing = wSaves === 0 && inkIn(wc, 0, 0, BOARD.w, BOARD.h) === 0 && !!document.querySelector('.wbd-root');
    // 5. a browser that will not make the picture: said, and nothing thrown
    const real = URL.createObjectURL;
    URL.createObjectURL = () => {
      throw new Error('downloads are not allowed here');
    };
    $('[data-act="download"]').click();
    await tick(600);
    URL.createObjectURL = real;
    report.refusedSaid = $('[data-wbd-said]').textContent;
    // (left open: the bench's last key must find a board to keep it from the game)
  },
  async 'wbd-stray'() {
    // (the reviewer's) as if the browser could not capture the pointer: let go off the board, it cannot hear it
    HTMLCanvasElement.prototype.setPointerCapture = function () {};
    openBoard();
    await tick(200);
    window.__gamePointer = [];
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
