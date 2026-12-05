// The sheets at scale (a dev tool, not part of the game): the course catalogue
// and the Degrees across all ten peaks, and the library's books and a peak's
// bookcase, opened over a stand-in scene on a save of the bench's own.
//   sheets.html?scene=catalogue     every peak and every hall, then the Degrees of every peak, timed;
//                                   keyboard: a tab pressed with Enter keeps the focus, ← → and Esc still work
//   ?scene=search                   the Degrees' search: words, accents, a class code, the PhD, a player's markup
//   ?scene=book-lang                a language class's book: its phrases, translations and listening on the page
//   ?scene=book-lab                 a lab class's book: a lab written up, a problem with its answer folded
//   ?scene=bookcase                 a peak's bookcase (the most classes of any peak)
// window.__bench holds what happened (sheets.mjs reads it). Lesson files fetched are
// counted from the page's own resource timing (sheets.mjs checks none came unasked).
import '../../src/ui/ui.css';
import { loadState, getState, setHeroName } from '../../src/state/state.js';
import { openCatalogue } from '../../src/school/notebook.js';
import { openShelf } from '../../src/school/library.js';
import { CAMPUSES, RING, HALLS, classesOfCampus } from '../../src/school/catalogue.js';

const q = new URLSearchParams(location.search);
const scene = q.get('scene') || 'catalogue';
const report = { scene, ready: false };
const tick = (ms = 0) => new Promise((r) => setTimeout(r, ms));
const frame = () => new Promise((r) => requestAnimationFrame(() => r()));
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => [...document.querySelectorAll(sel)];
const key = (k, target = document.activeElement) => target.dispatchEvent(new KeyboardEvent('keydown', { key: k, bubbles: true }));
const lessonFiles = () => performance.getEntriesByType('resource').filter((e) => /\/src\/school\/lessons\/(?!index|manifest)[a-z]+\d+\.js/.test(e.name)).length;

localStorage.clear();
loadState();
const s = getState();
setHeroName('<b>Wat</b>');
s.school = {
  enrolled: '2026-11-30', major: 'accounting', minor: 'spanish', phd: { field: 'chemistry', begun: '2026-12-01' }, track: 'major',
  done: { 'acct101-1': '2026-12-01', 'acct101-2': '2026-12-01', 'acct101-3': '2026-12-01', 'acct101-4': '2026-12-01', 'span101-1': '2026-12-02' },
  tests: { acct101: { passed: '2026-12-02', best: 7, tries: 1 } }, notes: [], asked: [],
};

try {
  const before = lessonFiles();
  if (scene === 'catalogue') {
    let t = performance.now();
    const shut = openCatalogue();
    await frame();
    report.openMs = performance.now() - t;
    report.firstTab = $('.sc-tabs .on')?.textContent;
    const times = [];
    for (const c of RING) {
      t = performance.now();
      $(`[data-peak="${c}"]`).click();
      await frame();
      times.push(performance.now() - t);
      for (const tab of $$('[data-hall]').slice(1)) {
        t = performance.now();
        tab.click();
        await frame();
        times.push(performance.now() - t);
      }
    }
    report.hallSwitches = times.length;
    report.worstSwitchMs = Math.max(...times);
    const dt = [];
    $('[data-peak="degrees"]').click();
    report.degreesPeak = $('[data-degrees].on')?.textContent;
    for (const c of RING) {
      t = performance.now();
      $(`[data-degrees="${c}"]`).click();
      await frame();
      dt.push(performance.now() - t);
    }
    report.worstDegreesMs = Math.max(...dt);
    report.mine = $('.sc-degree.mine') ? true : false;
    // keyboard: a hall's tab pressed with Enter (a click on the focused button) keeps the focus in the sheet
    $('[data-peak="engineering"]').click();
    const second = $$('[data-hall]')[1];
    second.focus();
    second.click();
    report.focusAfterTab = document.activeElement?.dataset?.hall ?? document.activeElement?.tagName;
    key('ArrowRight');
    report.afterArrow = $('.sc-tabs .on')?.dataset.hall;
    report.focusAfterArrow = document.activeElement?.dataset?.hall ?? document.activeElement?.tagName;
    report.lessonFilesFetched = lessonFiles() - before;
    report.overflowX = document.documentElement.scrollWidth > innerWidth;
    const bodyEl = $('.sc-sheet .sc-body');
    report.bodyHeight = bodyEl.getBoundingClientRect().height;
    key('Escape');
    await shut;
    report.closedByEsc = !$('.sc-overlay');
  } else if (scene === 'search') {
    const shut = openCatalogue({ hall: 'degrees' });
    await frame();
    report.degreesPeak = $('[data-degrees].on')?.textContent;
    const input = $('[data-search]');
    const find = async (words) => {
      input.value = words;
      input.dispatchEvent(new Event('input'));
      await frame();
      return { n: $$('.sc-degree').length, text: $('.sc-body').textContent.slice(0, 120), html: $('.sc-body').innerHTML };
    };
    report.nurse = (await find('nurse')).n;
    report.espanol = (await find('Spánish')).n;
    report.code = (await find('ACCT 101')).n;
    report.phd = (await find('PhD')).n;
    const bad = await find('<img src=x onerror="window.__xss=1">');
    report.escaped = !bad.html.includes('<img') && !window.__xss;
    report.count = $('[data-count]').textContent;
    await find('   ');
    report.blankCount = $('[data-count]').textContent;
    key('Escape', input);
    report.clearedByEsc = input.value === '' && !!$('.sc-overlay');
    key('Escape', $('[data-close]'));
    await shut;
  } else if (scene === 'book-lang' || scene === 'book-lab') {
    const id = scene === 'book-lang' ? 'span101' : 'chem101';
    const shut = openShelf(id);
    for (let i = 0; i < 100 && !$('.lib-toc'); i++) await tick(50);
    report.chapters = $$('.lib-toc li').length;
    $('[data-ch="0"]').click();
    const kinds = new Set();
    // every page of every chapter: the boxes on it
    for (let i = 0; i < 80; i++) {
      $$('.lib-box').forEach((b) => kinds.add([...b.classList].find((c) => c !== 'lib-box')));
      const next = $('[data-act="next"]');
      if (/contents/i.test(next.textContent)) break;
      next.click();
    }
    report.kinds = [...kinds].sort();
    // a lab's or a listening's question answers as a check does
    report.lessonFilesFetched = lessonFiles() - before;
    report.overflowX = document.documentElement.scrollWidth > innerWidth;
    key('Escape', $('.lib-sheet'));
    await shut;
  } else if (scene === 'bookcase') {
    let most = RING[0];
    for (const c of RING) if (classesOfCampus(c).length > classesOfCampus(most).length) most = c;
    report.peak = most;
    report.classes = classesOfCampus(most).length;
    const t = performance.now();
    const shut = openShelf(`campus:${most}`);
    for (let i = 0; i < 100 && !$('.lib-case'); i++) await tick(20);
    report.openMs = performance.now() - t;
    report.books = $$('[data-book]').length;
    await tick(120); // (the sheet hands the focus to a book a moment after it opens)
    report.focusOnBook = !!document.activeElement?.dataset?.book;
    report.lessonFilesFetched = lessonFiles() - before;
    report.overflowX = document.documentElement.scrollWidth > innerWidth;
    key('Escape', $('.lib-sheet'));
    await shut;
  }
} catch (e) {
  report.error = String(e?.stack ?? e);
}
report.ready = true;
window.__bench = report;
