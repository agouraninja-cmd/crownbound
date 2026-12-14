// Photograph and check the Library under the Falls' sheets (scripts/bench/libui.html):
//   node scripts/bench/libui.mjs              every scene, wide (1280×800) and narrow (900×700)
//   node scripts/bench/libui.mjs papers wb-js just the scenes named
// Served by the dev server on the bench's own port:  npx vite --port 5197 --strictPort
// Pictures go to scripts/bench/libui-<scene>-<width>.png (git-ignored). The tutors' scenes (tutor-*) are
// scripts/bench/libui.tutor.js and libui.tutor.checks.mjs. Each
// scene's checks are printed ok/FAIL; any console error fails it too.
// The keys-* scenes drive each sheet with real key presses. Exits 1 on any
// failure. (SMOKE_BROWSER picks the browser; BENCH_PORT the port.) The words
// and the save are checked without a browser by libui.node.mjs.
import { existsSync } from 'node:fs';
import puppeteer from 'puppeteer-core';
import { TUTOR_CHECKS, TUTOR_DRIVES, TUTOR_BEFORE } from './libui.tutor.checks.mjs';

const executablePath = process.env.SMOKE_BROWSER || '/opt/pw-browsers/chromium';
if (!existsSync(executablePath)) {
  console.error(`No browser at ${executablePath} (set SMOKE_BROWSER)`);
  process.exit(2);
}
const port = process.env.BENCH_PORT || 5197;
const base = `http://localhost:${port}/scripts/bench/libui.html`;

// scene → checks(report)
const SCENES = {
  shelf: (r) => [
    ['the contents list every chapter', r.toc === r.lessons && r.toc > 0],
    ['the three heard are marked', r.heardTags === 3],
    ['the next unheard is marked up next', r.upNext === 'Repeating Work: Loops and Lists'],
  ],
  chapter: (r) => [
    ['a page with the board’s code', r.boardCode && /^Page \d+ of \d+/.test(r.page.sub)],
    ['a wrong pick says so, the right one is marked', r.wrongShown && r.rightShown],
    ['Copy to my notebook adds the recap, once', r.copied && r.copiedOnce && /Already in your notebook/.test(r.said)],
  ],
  'chapter-try': (r) => [['a Try it box', r.tryBox]],
  summary: (r) => [
    ['the summary: recap, words, homework link in a new tab', r.summary.recap >= 3 && r.summary.words >= 3 && r.summary.link === '_blank'],
    ['the last page turns to the next chapter', /^Chapter 3/.test(r.next)],
  ],
  further: (r) => [
    ['every link opens in a new tab, https, noopener', r.links >= 15 && r.allNewTab],
    ['his class first', /^CS 102/.test(r.firstGroup ?? '') || /^CS 101/.test(r.firstGroup ?? '')],
  ],
  'study-word': (r) => [
    ['the deck summary shows', /new/.test(r.intro ?? '')],
    ['a word card turned over', r.flipped === true],
  ],
  'study-check': (r) => [
    ['a check card mid-way', r.onCheck && /^Card \d+ of \d+/.test(r.kicker ?? '')],
    ['a wrong pick explained', r.wrongFirst],
    ['the sitting is 8–12 cards', r.pips >= 8 && r.pips <= 12],
  ],
  'study-end': (r) => [
    ['the tally', /right the first time/.test(r.score ?? '')],
    ['one suggestion', /^Next:/.test(r.suggestion ?? '')],
    ['progress kept for every card, the sitting counted', r.progress >= 8 && r.sessions === 1],
  ],
  'study-none': (r) => [['nothing heard: said kindly', r.none === 'Nothing to study yet']],
  'wb-js': (r) => [
    ['the program ran: its lines in the console', r.console?.[0] === 'One empty unit costs $17400 a year.' && r.console.length === 4],
    ['the drafts are listed', r.list?.length === 2],
  ],
  'wb-web': (r) => [
    ['switched to the web page', /kind-web/.test(r.kind ?? '')],
    ['its frame runs scripts only (never same-origin)', r.frameSandbox === 'allow-scripts'],
  ],
  'wb-print': (r) => [['four things to print', r.choices?.join('|') === 'This draft|A page|My notes|A chapter’s summary']],
  'wb-page': () => [],
  'wb-chapter': (r) => [
    ['every class with lessons offered, on the class he heard last', r.classes >= 26 && r.selectedClass === 'cs102'],
    ['its chapters offered by title, on the lesson he heard last', r.options === r.lessons102 && r.options > 0 && r.selected === 'cs102-1' && r.titled === true],
  ],
  'wb-sent': (r) => [
    ['the paper sent to onPrint', r.printed?.kind === 'code' && r.printed.title === 'Rent math' && r.printed.author === 'Wat' && r.printed.where === 'Highstrand Library'],
    ['“collect it from the tray”', /collect it from the tray/.test(r.sentLine ?? '')],
    ['not his until taken from the tray', r.paperKeptByPrint === 4],
  ],
  papers: (r) => [
    ['the stack lists all four, newest open', r.items === 4 && r.open === 'Rent math'],
  ],
  'papers-page': (r) => [['a page he wrote', r.open === 'A letter home']],
  'papers-chapter': (r) => [['a chapter’s summary', /^CS 101 · Chapter 2/.test(r.open ?? '')]],
  notebook: (r) => [['the notebook’s Papers tab', r.tabOn && r.items === 4]],
  'hw-set': (r) => [
    ['the set opens on its lesson (no tutor: no “Ask … for a hint”)', r.hasRoot && r.noAsk && /^Five practice questions on this lesson/.test(r.intro)],
    ['each question in its turn, right and wrong told, the why after', r.steps.length === 5 && r.steps.every((st, i) => st.id === st.want && (st.kind !== 'pick' || (st.right && st.wrong && st.why)) && st.pip === (i === 1 ? 'miss' : 'ok'))],
    ['the end: 4 of 5, what was missed, one thing to do next', /^4 of 5 right/.test(r.score) && r.missed === 1 && /^Next:/.test(r.next)],
    ['the save keeps how it went', r.saved?.done && r.saved.best === 4 && r.saved.of === 5 && r.saved.tries === 1 && r.saved.missed?.[0] === r.missedId],
    ['a check or word missed goes back into the carrel’s deck', !/^[cw]:/.test(r.missedId) || r.deck.includes(r.missedId)],
    ['nothing paid (no XP, coins, streak or history line)', r.paidNothing === true],
  ],
  'hw-solve': (r) => [
    ['a problem, with a tutor’s hint offered', r.at >= 0 && r.kind === 'solve' && /^Ask Ines for a hint$/.test(r.askBtn)],
    ['a wrong answer: told, not shown, not settled', r.first.wrong && /Not quite/.test(r.first.said) && !r.first.how && r.first.next],
    ['a hint at a time; the tutor’s hint', r.hints === 1 && /Ines:.*units beside each number/.test(r.help) && r.asked?.id?.startsWith('s:math101-2:') && r.asked.given === 1 && r.asked.typed === '0.0001'],
    ['two wrong: the worked solution, and it counts as missed', r.second.how && r.second.next && r.second.pip === 'miss'],
    ['the right answer after: told so', r.after.right && /You have it now/.test(r.after.said)],
  ],
  'hw-tutor-away': (r) => [
    ['the tutor asked by a count of hints had, his words with the item', r.at >= 0 && r.asks[0]?.given === 0 && r.asks[0]?.typed === '2' && r.asks[1]?.given === 2],
    ['her notes’ first rung is the set’s own first hint, listed once with them, and she says she can’t look anything up', !r.first.how && !r.first.settled && r.hints === 2 && r.first.listed.length === 1 && /can’t look anything up/.test(r.first.help) && /next hint, just above/.test(r.first.help)],
    ['the Hint button after it lists the second hint, nothing twice', r.afterHint.length === 2 && new Set(r.afterHint).size === 2],
    ['past its own hints: a pointer to “Show me how”, not the worked answer (no number in it), and nothing counted missed', !r.second.how && !r.second.settled && r.second.pip !== 'miss' && /every hint I have/.test(r.second.help) && /Show me how/.test(r.second.help) && !/\d/.test(r.second.help) && r.second.listed.length === 2],
    ['answered right after: the set scores it right', /^5 of 5 right/.test(r.score) && r.saved?.best === 5 && !r.saved.missed?.includes(r.solveId)],
  ],
  'hw-enter': (r) => [
    ['two wrong: shown, and the foot says Enter goes on', r.at >= 0 && r.shown.how && /^Enter for the next question/.test(r.shown.foot) && r.shown.kicker === `Question ${r.at + 1} of 5`],
    ['a new answer typed after it is checked, not passed over', r.newOne.kicker === r.shown.kicker && /^Still not it/.test(r.newOne.said)],
    ['Enter on the answer already checked goes on, the problem missed', r.after.kicker === `Question ${r.at + 2} of 5` && r.after.pip === 'miss'],
  ],
  'hw-practice': (r) => [
    ['a practice test of twelve, nine to pass', r.hasRoot && /^Twelve questions from the whole class — nine right to pass/.test(r.intro) && r.asked === 12],
    ['nothing told until it is handed in', r.told.every((t) => !t)],
    ['handed in: the score, the lessons to go over, the misses reviewed', /of 12 right/.test(r.score) && r.review >= 1 && r.weak >= 1],
    ['THE REAL TEST’S RECORD UNTOUCHED; the practice kept', r.testsSame && r.practice?.tries === 1 && r.practice.of === 12],
    ['nothing paid', r.paidNothing === true],
  ],
  'hw-review-away': (r) => [['a miss gone over with the AI away: she says so, and gives the lesson’s lines, not the why printed above', /can’t look anything up/.test(r.box ?? '') && /what the lesson says around it/.test(r.box ?? '') && !!r.why && !r.box.includes(r.why)]],
  'hw-review-ask': (r) => [['a tutor asked about two misses at once: both answered, each in its own box', r.asks >= 2 && r.boxes.length === 2 && r.boxes.every((b) => /^Ines: About c:cs101-/.test(b))]],
  'hw-desk': (r) => [
    ['a study room’s desk: homework waiting, practice a lesson, study cards, the notebook', r.where === 'study' && r.waiting === 2 && r.options === 4 && ['homework', 'practice', 'study', 'notebook'].every((a) => r.acts.includes(a))],
    ['…its line says nothing of the door (it is not told whether he shut it)', /^Your own quiet room/.test(r.sub ?? '') && !/door/.test(r.sub ?? '')],
    ['a set over it: the desk out of sight, and back after', r.over.hw && r.over.deskHidden && !r.back.hw && r.back.deskShown],
    ['a set left half done keeps no score (still waiting)', !!r.halfDone && !r.halfDone.done && r.halfDone.tries === 0],
  ],
  'hw-notebook': (r) => [
    ['the Homework tab: in the game first, then in real life', r.tabOn && r.game && r.life && r.order === 'game first'],
    ['the sets waiting, the sets done with their best, any lesson heard to practice', r.waiting === 2 && r.done.length === 1 && /best 4 of 5/.test(r.done[0]) && r.starts === 3 && r.picker === 4 && r.deeds === 4],
    ['a set from the notebook, and back to its tab', r.over.hw && r.over.nbHidden && !r.back.hw && r.back.nbShown && r.back.tabOn],
  ],
  'study-homework': (r) => [
    ['a carrel with homework waiting offers it', r.offer === 'Homework (2 waiting)' && /Two sets of practice questions are waiting too/.test(r.hint)],
    ['…the oldest set, and back to the carrel after', r.opened === 'cs101-1' && r.carrelGone && r.backAtCarrel === 'Quick study'],
  ],
  'hw-listen': (r) => [
    ['a listening: what is said shown, answered right', r.at >= 0 && r.item.id === r.item.want && /“/.test(r.item.aloud ?? '') && r.item.right],
    ['“Hear it” with no voice of its language here: its words shown instead', !r.hear || r.hear.voice || (r.hear.hidden && r.hear.after)],
  ],
  'hw-reading': (r) => [['a lab’s reading, its lab beside it', r.at >= 0 && r.item.id === r.item.want && r.item.context && r.item.right]],
  'hw-word': (r) => [['a word: its term, how it is said, four meanings', r.at >= 0 && r.item.id === r.item.want && !!r.item.term && !!r.item.say && r.item.replies === 4 && r.item.right]],
  'hw-strict': (r) => [['a strict translation (pinyin with its tone): the box says the accents count', r.at >= 0 && r.item.id === r.item.want && /accents count/.test(r.item.said ?? '') && !/accents don’t count/.test(r.item.said ?? '')]],
  'hw-translate': (r) => [['a lenient translation: the box says capitals and accents don’t count', r.at >= 0 && r.item.id === r.item.want && /Capitals and accents don’t count/.test(r.item.said ?? '')]],
  'keys-hw': () => [],
  'wbd-draw': (r) => [
    ['the board’s own canvas is on the editor’s stage, the root marked as a full-screen school screen', r.inEditor && r.whiteFirst],
    ['three strokes in three colors and three sizes, drawn on the canvas', r.dark?.every((n) => n >= 20)],
    ['kept through onSave: three strokes, each its color and width', r.kept?.join('|') === 'ink #1f5fbf 10|ink #c0392b 16|ink #2e7d32 28' && r.saved >= 1],
    ['no pointer or mouse event reached the game', r.pointerLeak === 0],
    ['SCHOOL.sheet and talk-held set while it is open, and taken back on focus after a sheet over it let go', r.heldOpen && r.heldAgain],
    ['Download makes a .png of the board, from inside the editor', r.download?.name === 'highstrand-study-room-i.png' && r.download.blob && r.download.inRoot],
  ],
  'wbd-text': (r) => [
    ['the Words tool opens a box where he clicks, with the keys in it', r.boxOpen],
    ['a second line makes the box taller', r.boxGrew],
    ['…its lines as tall as the board draws them, none clipped (the words do not jump as they are set)', r.lineBox],
    ['a click away sets the words on the board, both lines, at their size', r.boxGone && r.texts?.[0] === 'Plan the week\nStudy on Monday @88' && r.dark > 2000],
    ['clicking words already there opens them again to change', r.reopened === 'Plan the week\nStudy on Monday'],
    ['the board reads back in order', r.transcript2 === 'Plan the week\nStudy on Monday\nAsk Ines about MATH 201'],
  ],
  'wbd-undo': (r) => [
    ['two strokes kept', r.two >= 1 && r.strokes?.[0] === 2],
    ['Undo takes the last away (from the board and the save), Redo puts it back', r.strokes?.[1] === 1 && r.afterUndoDark === 0 && r.strokes?.[2] === 2],
    ['Clear asks first, and wipes the board', /^Clear the whole board/.test(r.asked ?? '') && r.strokes?.[3] === 0 && r.clearDark === 0],
    ['…and Undo brings it all back', r.strokes?.[4] === 2 && r.backDark > 0],
  ],
  'wbd-lesson': (r) => [
    ['the classes heard offered, the latest first; its lessons heard, by title', r.classes?.join() === 'cs102,cs101' && r.lessons?.length === 3 && r.lessons.every((t) => / — /.test(t))],
    ['a board with something on it is wiped first (and says so)', r.warned && r.oldGone],
    ['the lesson written up: its class and number, title, recap', /^CS 101 · Lesson 2\nVariables: Giving Values Names\n• A variable is a name/.test(r.recapBoard ?? '') && /is on the board/.test(r.said ?? '')],
    ['…every word within the board, none under 64 px', r.inside && r.recapSizes?.every((s) => s >= 64)],
    ['its words, the other way, each with what it means', /\n• variable — /.test(r.wordsBoard ?? '') && /Variables: Giving Values Names/.test(r.wordsBoard ?? '')],
    ['Undo goes back to the recap', r.backToRecap],
  ],
  'wbd-keys': () => [],
  'wbd-erase': (r) => [
    ['the eraser rubs out the ink it crosses, and leaves the board’s own white (opaque, as a clean board)', r.groundDiff?.every((d) => d <= 2) && r.leftHalf >= 15],
    ['words it is drawn across go, and say so; Undo brings them back', r.wordBefore > 500 && r.wordAfter === 0 && /^Erased “Rub me out”/.test(r.said ?? '') && r.wordBack === r.wordBefore],
    ['what is kept, painted afresh as at a load, is what the editor showed — pixel for pixel', r.keptKinds === 'ink,erase' && r.paintedDiffer === 0],
  ],
  'wbd-odd': (r) => [
    ['opened again on the same canvas while the last fades: one board, and the canvas back where it first came from', r.twiceOneRoot && r.twiceBack && r.twiceLetGo],
    ['a canvas with no 2D drawing to give: it opens on one of its own, draws, and lets go', !r.glMade || (r.glOpened && r.glDraws && r.glClosed)],
    ['a save with a stroke far off the board opens at once, the far stroke not read', r.farOpened && r.farMs < 400],
    ['a lesson’s write-up cancelled while it is fetched writes nothing', r.lateClass === 'eng101' && r.lateNothing],
    ['a download the browser refuses is said, nothing thrown', /could not be made/.test(r.refusedSaid ?? '')],
  ],
  'wbd-stray': () => [],
  'wbd-full': (r) => [
    ['a board within a few letters of the save’s cap, kept', r.startKept && Number(r.startKB) > 63.5],
    ['a stroke past the cap: the board says it is full; the save keeps what it had; the stroke still shown', /board is full/.test(r.fullSaid ?? '') && r.keptStill && r.shownAnyway],
    ['Leave asks first, and Stay keeps him at the board', r.leaveAsked === 'The board is full' && r.stayed],
    ['Undo makes room again, and says so', /room on the board again/.test(r.roomSaid ?? '')],
    ['left anyway: the board shows what was kept, and the canvas is given back (out of the editor, as it was lent)', r.leftFull && r.reverted && r.canvasBack],
    ['…another school screen still open keeps SCHOOL.sheet and talk-held set', r.othersKept],
  ],
  'keys-book': () => [],
  'keys-study': () => [],
  'keys-wb': () => [],
  'keys-papers': () => [],
};

// The keys scenes, driven with real key presses (wide only): each sheet works
// from the keyboard alone, Esc closes it, and no key reaches the game.
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const text = (page, sel) => page.$eval(sel, (el) => el.textContent).catch(() => null);
// key presses that reached the game: the keyup of the Esc that closed a sheet
// lands after it is gone, and is no press (the game acts on keydown)
const leaked = (page) => page.evaluate(() => window.__gameKeys.filter((k) => k.startsWith('keydown')).length);
const DRIVES = {
  async shelf(page) {
    const names = await page.evaluate(() => window.__uiNames());
    const want = ['openShelf', 'openStudy', 'openWorkbench', 'openPapers', 'librarianTalk', 'talkWithLibrarian', 'paperStack', 'holdClass', 'openNotebook', 'openHomework', 'openPractice', 'openDesk', 'homeworkSet', 'judgeItem', 'practicePool', 'drawPractice', 'weakLessons', 'openWhiteboard', 'paintBoard'];
    return [[`school/ui.js loads and exports the library (${names.length} names)`, want.every((n) => names.includes(n))]];
  },
  async 'keys-book'(page) {
    const kb = page.keyboard;
    const out = [];
    await page.evaluate(() => (window.__gameKeys = []));
    await kb.press('ArrowRight');
    await sleep(120);
    out.push(['→ opens the chapter up next', /^Chapter 4 —/.test((await text(page, '[data-title]')) ?? '')]);
    await kb.press('ArrowRight');
    await sleep(120);
    out.push(['→ turns the page', /^Page 2 of/.test((await text(page, '[data-sub]')) ?? '')]);
    await kb.press('ArrowLeft');
    await sleep(120);
    out.push(['← turns it back', /^Page 1 of/.test((await text(page, '[data-sub]')) ?? '')]);
    await kb.press('Home');
    await sleep(120);
    out.push(['Home: the contents', (await text(page, '[data-title]')) === 'Intro to Programming']);
    await kb.press('KeyW');
    await kb.press('Escape');
    await sleep(120);
    out.push(['Esc closes the book', await page.evaluate(() => window.__bench.closed && !document.querySelector('.lib-overlay'))]);
    out.push(['no key reached the game', (await leaked(page)) === 0]);
    return out;
  },
  async 'keys-study'(page) {
    const kb = page.keyboard;
    const out = [];
    await page.evaluate(() => (window.__gameKeys = []));
    await kb.press('Enter');
    await sleep(100);
    out.push(['Enter begins', /^Card 1 of 10/.test((await text(page, '[data-kicker]')) ?? '')]);
    let words = 0;
    let checked = false;
    for (let i = 0; i < 14 && !checked; i++) {
      if (await page.$('.lib-card.word')) {
        await kb.press('Space');
        await sleep(60);
        if (!words) out.push(['Space turns a word over', await page.$eval('.lib-means', (e) => !e.hidden)]);
        await kb.press('Digit2');
        await sleep(60);
        words++;
      } else if (await page.$('.lib-card.check')) {
        // number keys answer: try each until the right one, then Space moves on
        const n = await page.$$eval('.lib-reply[data-pick]', (b) => b.length);
        for (let k = 1; k <= n && !(await page.$('.lib-reply.right')); k++) {
          await kb.press(`Digit${k}`);
          await sleep(60);
        }
        out.push(['number keys answer a question', !!(await page.$('.lib-reply.right'))]);
        await kb.press('Space');
        await sleep(80);
        checked = true;
      }
    }
    out.push(['words, then a question, by the keys alone', words > 0 && checked]);
    await kb.press('Escape');
    await sleep(120);
    const s = await page.evaluate(() => window.__state());
    out.push(['Esc leaves midway, and what was done is kept', (await page.evaluate(() => window.__bench.closed)) && s.study === words + 1]);
    out.push(['no key reached the game', (await leaked(page)) === 0]);
    return out;
  },
  async 'keys-wb'(page) {
    const kb = page.keyboard;
    const out = [];
    const chord = async (mod, key) => {
      await kb.down(mod);
      await kb.press(key);
      await kb.up(mod);
    };
    await page.evaluate(() => (window.__gameKeys = []));
    out.push(['the editor has the keys', await page.evaluate(() => document.activeElement?.classList.contains('sl-ta'))]);
    await kb.type('console.log(6 * 7);');
    await chord('Control', 'Enter');
    await sleep(1200);
    out.push(['Ctrl+Enter runs it', (await page.$$eval('.wb-root .sl-line', (ls) => ls.map((l) => l.textContent))).includes('42')]);
    await chord('Control', 'KeyS');
    await sleep(100);
    out.push(['Ctrl+S keeps it in the save', await page.evaluate(() => JSON.parse(localStorage.getItem('crownbound_save')).library.drafts.some((d) => d.code.includes('6 * 7')))]);
    await chord('Control', 'KeyP');
    await sleep(150);
    out.push(['Ctrl+P: what to print', (await page.$$('.wb-choice')).length === 4]);
    await kb.press('Digit2');
    await sleep(150);
    out.push(['2: a page to write', await page.evaluate(() => document.activeElement?.dataset.ref === 'pageTitle')]);
    await kb.type('Notes for Tom');
    await kb.press('Tab');
    await kb.type('Bring the ladder.');
    await kb.press('Escape');
    await sleep(100);
    out.push(['Esc goes back to the choices', (await page.$$('.wb-choice')).length === 4]);
    await kb.press('Digit2');
    await sleep(150);
    out.push(['…and the page waits as he left it', await page.evaluate(() => document.querySelector('[data-ref="pageBody"]').value === 'Bring the ladder.')]);
    await page.click('[data-dlg="print"]');
    await sleep(150);
    out.push(['printed: the page goes to onPrint', await page.evaluate(() => window.__bench.printed?.kind === 'page' && window.__bench.printed.title === 'Notes for Tom')]);
    await kb.press('Escape');
    await sleep(100);
    out.push(['Esc shuts the word of it', await page.evaluate(() => document.querySelector('.wb-root .sl-veil').hidden)]);
    await page.focus('.wb-root .sl-ta');
    await kb.press('KeyW');
    await kb.press('Escape');
    await sleep(80);
    out.push(['Esc in the editor steps out of it, not away', await page.evaluate(() => !!document.querySelector('.wb-root') && !window.__bench.closed)]);
    await kb.press('KeyW');
    await kb.press('Escape');
    await sleep(250);
    out.push(['Esc again leaves the computer', await page.evaluate(() => window.__bench.closed && window.__bench.result?.printed === 1)]);
    out.push(['no key reached the game', (await leaked(page)) === 0]);
    return out;
  },
  async 'keys-hw'(page) {
    const kb = page.keyboard;
    const out = [];
    const plan = await page.evaluate(() => window.__bench.plan);
    await page.evaluate(() => (window.__gameKeys = []));
    await kb.press('Enter');
    await sleep(120);
    out.push(['Enter begins', /^Question 1 of 5/.test((await text(page, '[data-kicker]')) ?? '')]);
    let typedOk = false;
    for (const [i, step] of plan.entries()) {
      if ('pick' in step) {
        await kb.press(`Digit${step.pick + 1}`);
        await sleep(80);
      } else {
        out.push(['a typed answer has the keys', await page.evaluate(() => document.activeElement?.matches('[data-answer]'))]);
        await kb.type(step.type);
        await kb.press('Enter');
        await sleep(100);
        typedOk = await page.evaluate(() => document.querySelector('[data-said]')?.classList.contains('right'));
      }
      out.push([`question ${i + 1} answered right by the keys`, await page.evaluate((k) => document.querySelectorAll('.lib-pips i')[k]?.className === 'ok', i)]);
      await kb.press('Enter');
      await sleep(100);
    }
    out.push(['the translation typed and judged right', typedOk || !plan.some((p) => 'type' in p)]);
    out.push(['the end: 5 of 5', /^5 of 5 right/.test((await text(page, '[data-hw-score]')) ?? '')]);
    await kb.press('KeyW');
    await kb.press('Escape');
    await sleep(150);
    out.push(['Esc closes, and it is kept', await page.evaluate(() => window.__bench.closed && window.__bench.result?.right === 5 && !document.querySelector('[data-hw]'))]);
    out.push(['no key reached the game', (await leaked(page)) === 0]);
    return out;
  },
  async 'wbd-keys'(page) {
    const kb = page.keyboard;
    const out = [];
    const chord = async (mods, key) => {
      for (const m of mods) await kb.down(m);
      await kb.press(key);
      for (const m of [...mods].reverse()) await kb.up(m);
    };
    const pressed = () => page.$eval('[data-tool][aria-pressed="true"]', (b) => b.dataset.tool).catch(() => null);
    const kept = () => page.evaluate(() => {
      const items = JSON.parse(localStorage.getItem('crownbound_save'))?.library?.boards?.['study:0']?.items ?? [];
      return { strokes: items.filter((i) => i.t !== 'text').reduce((n, i) => n + i.p.split('.').length, 0), texts: items.filter((i) => i.t === 'text').map((i) => i.text) };
    });
    await page.evaluate(() => ((window.__gameKeys = []), (window.__gamePointer = [])));
    out.push(['the editor has the focus', await page.evaluate(() => document.activeElement?.classList.contains('wbd-root'))]);
    await kb.press('KeyE');
    out.push(['E: the eraser', (await pressed()) === 'eraser']);
    await kb.press('KeyT');
    out.push(['T: words', (await pressed()) === 'text']);
    await kb.press('KeyP');
    out.push(['P: the marker', (await pressed()) === 'pen']);
    // a real mouse draws
    const r = await page.$eval('canvas.wbd-canvas', (c) => {
      const b = c.getBoundingClientRect();
      return { x: b.left, y: b.top, w: b.width, h: b.height };
    });
    const at = (u, v) => [r.x + u * r.w, r.y + v * r.h];
    await page.mouse.move(...at(0.1, 0.3));
    await page.mouse.down();
    for (let i = 1; i <= 24; i++) await page.mouse.move(...at(0.1 + i * 0.02, 0.3 + Math.sin(i / 2) * 0.04));
    await page.mouse.up();
    await sleep(700);
    out.push(['a real mouse draws a stroke, and it is kept', (await kept()).strokes === 1]);
    await chord(['Control'], 'KeyZ');
    await sleep(700);
    out.push(['Ctrl+Z undoes it', (await kept()).strokes === 0]);
    await chord(['Control', 'Shift'], 'KeyZ');
    await sleep(700);
    out.push(['Ctrl+Shift+Z redoes it', (await kept()).strokes === 1]);
    await chord(['Control'], 'KeyZ');
    await chord(['Control'], 'KeyY');
    await sleep(700);
    out.push(['Ctrl+Y redoes too', (await kept()).strokes === 1]);
    // words typed with the keys: Enter for a new line, Esc sets them
    await kb.press('KeyT');
    await page.mouse.click(...at(0.15, 0.62));
    await sleep(120);
    out.push(['a click with Words opens a box with the keys in it', await page.evaluate(() => document.activeElement?.classList.contains('wbd-type'))]);
    await kb.type('Exam Friday: prep the text');
    await kb.press('Enter');
    await kb.type('read ch. 4, eh?');
    await kb.press('Escape');
    await sleep(700);
    out.push(['typed, Enter a new line (P, E and T only letters there), Esc sets them', JSON.stringify((await kept()).texts) === JSON.stringify(['Exam Friday: prep the text\nread ch. 4, eh?'])]);
    out.push(['…and gives the keys back to the board', await page.evaluate(() => document.activeElement?.classList.contains('wbd-root'))]);
    let inside = true;
    for (let i = 0; i < 24; i++) {
      await kb.press('Tab');
      inside = inside && (await page.evaluate(() => !!document.activeElement?.closest('.wbd-root')));
    }
    out.push(['Tab goes round inside the board', inside]);
    await page.evaluate(() => document.activeElement?.blur());
    await kb.press('KeyW');
    await kb.press('Delete');
    await sleep(120);
    out.push(['a key that falls to the page is caught by the board, and Delete asks to clear it', /^Clear the whole board/.test((await text(page, '.wbd-dialog h2')) ?? '')]);
    await kb.press('Escape');
    await sleep(100);
    out.push(['Esc answers the dialog, and the board stays', await page.evaluate(() => !!document.querySelector('.wbd-root') && document.querySelector('.wbd-veil').hidden)]);
    await page.mouse.move(...at(0.5, 0.5));
    await page.mouse.wheel({ deltaY: 120 });
    await kb.press('Escape');
    await sleep(300);
    out.push(['Esc leaves, what he wrote changed and kept', await page.evaluate(() => window.__bench.closed && window.__bench.result?.changed === true && !document.querySelector('.wbd-root'))]);
    out.push(['SCHOOL.sheet and talk-held let go of once it is gone', await page.evaluate(() => !document.body.classList.contains('talk-held'))]);
    out.push(['no key reached the game', (await leaked(page)) === 0]);
    out.push(['no pointer, mouse or wheel event reached the game', await page.evaluate(() => window.__gamePointer.length === 0)]);
    return out;
  },
  async 'wbd-stray'(page) {
    // let go over the toolbar (the board hears no pointerup), then passing back over the board, no button down
    const out = [];
    const r = await page.$eval('canvas.wbd-canvas', (c) => {
      const b = c.getBoundingClientRect();
      return { x: b.left, y: b.top, w: b.width, h: b.height };
    });
    const at = (u, v) => [r.x + u * r.w, r.y + v * r.h];
    await page.mouse.move(...at(0.1, 0.2));
    await page.mouse.down();
    for (let i = 1; i <= 10; i++) await page.mouse.move(...at(0.1 + i * 0.02, 0.2));
    const bar = await page.$eval('.wbd-bar', (b) => {
      const x = b.getBoundingClientRect();
      return [x.left + 30, x.top + 10];
    });
    await page.mouse.move(...bar, { steps: 4 });
    await page.mouse.up();
    await page.mouse.move(...at(0.2, 0.7), { steps: 4 });
    for (let i = 1; i <= 10; i++) await page.mouse.move(...at(0.2 + i * 0.03, 0.7));
    await sleep(800);
    const got = await page.evaluate(() => {
      const c = document.querySelector('canvas.wbd-canvas');
      const d = c.getContext('2d').getImageData(400, 680, 700, 80).data;
      let n = 0;
      for (let i = 0; i < d.length; i += 4) if (d[i] + d[i + 1] + d[i + 2] < 600) n++;
      const items = JSON.parse(localStorage.getItem('crownbound_save'))?.library?.boards?.['study:0']?.items ?? [];
      return { passing: n, strokes: items.filter((i) => i.t !== 'text').reduce((k, i) => k + i.p.split('.').length, 0) };
    });
    out.push(['a mouse let go off the board ends the stroke there: passing back over it draws nothing', got.passing === 0 && got.strokes === 1]);
    out.push(['no pointer event reached the game', await page.evaluate(() => window.__gamePointer.length === 0)]);
    return out;
  },
  async 'keys-papers'(page) {
    const kb = page.keyboard;
    const out = [];
    await page.evaluate(() => (window.__gameKeys = []));
    out.push(['Download has the focus', await page.evaluate(() => document.activeElement?.dataset.paperAct === 'download')]);
    await kb.press('Tab');
    await kb.press('Enter');
    await sleep(100);
    out.push(['Rename opens a box', await page.evaluate(() => document.activeElement?.matches('[data-paper-rename]'))]);
    await kb.type('Rent math, final');
    await kb.press('Enter');
    await sleep(100);
    out.push(['Enter renames it', (await page.evaluate(() => window.__state().papers)).includes('Rent math, final')]);
    await kb.press('Escape');
    await sleep(120);
    out.push(['Esc closes', await page.evaluate(() => window.__bench.closed)]);
    out.push(['no key reached the game', (await leaked(page)) === 0]);
    return out;
  },
};

// the tutors' scenes (tutor-*), in a module of their own
Object.assign(SCENES, TUTOR_CHECKS);
Object.assign(DRIVES, TUTOR_DRIVES);

const want = process.argv.slice(2);
const names = want.length ? want : Object.keys(SCENES);
const SIZES = [
  [1280, 800],
  [900, 700],
];
const browser = await puppeteer.launch({ executablePath, headless: true, args: ['--no-sandbox', '--disable-gpu', '--font-render-hinting=none'] });
let failures = 0;
const quiet = (t) => /^\[vite\]/.test(t) || /fonts\.(googleapis|gstatic)\.com/.test(t) || /Failed to load resource/.test(t);
try {
  for (const name of names) {
    if (!SCENES[name]) {
      console.log(`?? no scene ${name}`);
      failures++;
      continue;
    }
    for (const [w, h] of SIZES) {
      const page = await browser.newPage();
      const errors = [];
      page.on('console', (m) => m.type() === 'error' && !quiet(m.text()) && errors.push(m.text()));
      page.on('pageerror', (e) => errors.push(String(e)));
      await page.setViewport({ width: w, height: h });
      if (TUTOR_BEFORE[name]) await page.evaluateOnNewDocument(TUTOR_BEFORE[name]);
      await page.goto(`${base}?scene=${name}`, { waitUntil: 'load', timeout: 40000 });
      await page.waitForFunction(() => window.__bench?.ready, { timeout: 20000 });
      await new Promise((r) => setTimeout(r, 350));
      const r = await page.evaluate(() => window.__bench);
      const shot = `scripts/bench/libui-${name}-${w}.png`;
      await page.screenshot({ path: shot });
      if (w === SIZES[0][0]) {
        // (the notebook is the classroom's own sheet: it keeps no keys that fall to the bare page,
        // and main.js takes the keys from the player while it is open — not this bench's to judge)
        const checks = [...SCENES[name](r), ['no error', !r.error && !errors.length], ...(name === 'notebook' ? [] : [['no key reached the game', r.leaked === 0]])];
        for (const [label, pass] of checks) {
          if (!pass) failures++;
          console.log(`${pass ? 'ok  ' : 'FAIL'} ${name}: ${label}`);
        }
        if (r.error || errors.length) console.log('     ', r.error ?? '', errors.join(' | '));
        if (checks.some(([, p]) => !p)) console.log('      report:', JSON.stringify(r).slice(0, 600));
        if (DRIVES[name]) {
          for (const [label, pass] of await DRIVES[name](page)) {
            if (!pass) failures++;
            console.log(`${pass ? 'ok  ' : 'FAIL'} ${name}: ${label}`);
          }
          if (errors.length) {
            failures++;
            console.log(`FAIL ${name}: ${errors.join(' | ')}`);
          }
        }
      } else if (r.error || errors.length) {
        failures++;
        console.log(`FAIL ${name} at ${w}: ${r.error ?? errors.join(' | ')}`);
      }
      console.log(`     → ${shot}`);
      await page.close();
    }
  }
} finally {
  await browser.close();
}
console.log(failures ? `\n${failures} failed` : '\nall good');
process.exit(failures ? 1 : 0);
