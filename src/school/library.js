import './school.css';
import { esc, rich } from './rich.js';
import { highlightCode } from './computer.js';
import { SCHOOL } from './session.js';
import { CLASSES, classById, CAMPUSES, HALLS, ROOMS, hallsOfCampus, classesOfCampus, planOf } from './catalogue.js';
import { classProgress } from './progress.js';
import { placeOf } from './counselorTalk.js';
import { lessonById, lessonsOf, lessonCount, loadLessons } from './lessons/index.js';
import { loadBook, chapterOf, chapterName, currentClass, nextChapter, FURTHER } from './books.js';
import { loadStudyCards, drawSession, grade, tally, suggestion, deckSummary, byPlan } from './study.js';
import { paperFile, KIND_NAME } from './papers.js';
import {
  lessonsDone, school, notes, addNote, papers, removePaper, renamePaper,
  studyProgress, keepCard, studySessionDone, studySessions, homeworkWaiting,
} from '../state/state.js';
import { openHomework } from './homeworkSheet.js'; // (the carrel offers the practice sets waiting)
import { numberWord } from './homework.js';
import { todayStr } from '../state/dates.js';

// The Library under the Falls: what its places DO. main.js stands the
// building and calls these when he presses E at a place in it; each opens a
// sheet in the school's parchment, takes the keys while it is open (Esc
// closes it), and answers when it is closed.
//
//   openShelf(shelfId, { lesson }) → Promise
//       a class's shelf ('cs101' … 'cs303'): its book, made from its lessons
//       (books.js) — a contents page, a chapter a lesson, a page a board,
//       turned with ← →; chapters he has heard are marked. `lesson` opens
//       straight at that lesson's chapter. 'further': the shelf of real books
//       and courses, free online, each opening in a new tab.
//   openStudy() → Promise
//       a carrel: a few quick cards from the lessons he has heard (study.js),
//       spaced so what he missed comes back sooner; a tally and one thing to
//       do next at the end. With homework waiting (the practice sets a lesson
//       heard leaves: homeworkSheet.js) it offers it too, and comes back after.
//   openPapers({ id }) → Promise
//       his papers: read, download (a real file), rename, throw away
//   paperStack(el, { compact }) → { refresh }
//       the papers drawn into an element of someone else's (the notebook's Papers tab)
//
// (The computers are workbench.js; the librarian is librarianTalk.js.)
//
// A class's lessons are fetched when they are wanted (lessonLoader.js): a
// shelf waits for its book's, a carrel for the lessons he has heard, before
// its sheet is laid out — main.js keeps the keys from the game meanwhile.

// ---------- a sheet ----------

let sheets = 0; // how many of the library's sheets are open (the study can hand over to a book)

export function mountSheet(html, { cls = '', label = '' } = {}) {
  const root = document.createElement('div');
  root.className = 'sc-overlay lib-overlay';
  root.innerHTML = `<div class="sc-card sc-sheet lib-sheet ${cls}" role="dialog" aria-modal="true" aria-label="${esc(label)}" tabindex="-1">${html}</div>`;
  // what is pressed here is the sheet's, and goes nowhere else in the game
  root.addEventListener('keydown', (e) => e.stopPropagation());
  root.addEventListener('keyup', (e) => e.stopPropagation());
  for (const ev of ['wheel', 'pointerdown', 'mousedown', 'mouseup', 'click', 'contextmenu']) root.addEventListener(ev, (e) => e.stopPropagation());
  document.body.appendChild(root);
  document.body.classList.add('talk-held');
  SCHOOL.sheet = true;
  sheets++;
  try {
    document.exitPointerLock?.();
  } catch {}
  return root;
}

export function unmountSheet(root, cleanup) {
  cleanup?.();
  root.remove();
  sheets = Math.max(0, sheets - 1);
  if (!document.querySelector('.sc-overlay')) {
    SCHOOL.sheet = false;
    if (!document.getElementById('sc-ask')) document.body.classList.remove('talk-held');
  }
}

// Keys for a sheet: its own handler hears them while focus is inside it, and
// a key that lands on the bare page (focus fell to the body) is its too.
export function holdKeys(root, onKey) {
  root.addEventListener('keydown', onKey);
  const strays = (e) => {
    if (root.contains(e.target)) return;
    const t = e.target;
    if (t === document.body || t === document.documentElement || t === document || t === window) {
      e.stopPropagation();
      if (e.type === 'keydown') onKey(e);
    }
  };
  window.addEventListener('keydown', strays, true);
  window.addEventListener('keyup', strays, true);
  return () => {
    window.removeEventListener('keydown', strays, true);
    window.removeEventListener('keyup', strays, true);
  };
}

const typing = (t) => !!t && (t.tagName === 'TEXTAREA' || (t.tagName === 'INPUT' && !/^(button|submit|checkbox|radio)$/i.test(t.type)) || t.isContentEditable);
const calm = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

// words with `code` and **bold** in them (a line of prose, a board's line)
const inline = (text) =>
  esc(text)
    .replace(/`([^`\n]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*\n]+)\*\*/g, '<b>$1</b>');

const codeBlock = (code, lang = 'js') => `<pre class="lib-code"><code>${highlightCode(String(code ?? '').replace(/\n+$/, ''), lang)}</code></pre>`;

// a steady shuffle of a check's replies on the page (in class the right one is often first)
function steadyOrder(n, seedText) {
  let h = 2166136261;
  for (const ch of String(seedText)) h = Math.imul(h ^ ch.codePointAt(0), 16777619) >>> 0;
  const order = [...Array(n).keys()];
  for (let i = n - 1; i > 0; i--) {
    h = Math.imul(h ^ (h >>> 13), 1274126177) >>> 0;
    const j = h % (i + 1);
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}

const LEVEL_NAME = { basic: 'Basic', intermediate: 'Intermediate', advanced: 'Advanced' };

// ---------- a class's shelf: its book ----------

export async function openShelf(shelfId, { lesson = null } = {}) {
  if (shelfId === 'further') return openFurther();
  if (String(shelfId).startsWith('campus:')) return openCampusShelf(String(shelfId).slice(7));
  if (String(shelfId).startsWith('hall:')) return openCampusShelf(HALLS[String(shelfId).slice(5)]?.campus, String(shelfId).slice(5));
  const book = await loadBook(shelfId);
  if (!book) return undefined;
  return new Promise((resolve) => {
    const root = mountSheet(
      `<header class="lib-head">
         <div class="lib-kicker" data-kicker></div>
         <h2 data-title></h2>
         <p class="sc-sub" data-sub></p>
         <div class="lib-pagebar" data-bar hidden><i data-fill></i></div>
       </header>
       <div class="sc-body lib-page" data-page></div>
       <div class="sc-foot">
         <span class="sc-left" data-said aria-live="polite"></span>
         <button class="sc-btn" data-act="prev">‹ Back</button>
         <button class="sc-btn" data-act="contents">Contents</button>
         <button class="sc-btn" data-act="copy" title="Put this chapter's summary in your notebook">Copy to my notebook</button>
         <button class="sc-btn primary" data-act="next"></button>
         <button class="sc-btn quiet" data-act="close">Close</button>
       </div>`,
      { cls: 'lib-book', label: `${book.code} — ${book.title}` }
    );
    const $ = (sel) => root.querySelector(sel);
    const page = $('[data-page]');
    const said = $('[data-said]');
    const btn = (a) => root.querySelector(`[data-act="${a}"]`);
    let at = null; // null: the contents; else { ch, pg }
    let saidTimer = 0;
    const tell = (words) => {
      said.textContent = words;
      clearTimeout(saidTimer);
      saidTimer = setTimeout(() => (said.textContent = ''), 5000);
    };

    const heard = () => new Set(lessonsDone());
    const upNext = () => {
      const i = nextChapter(book.id, lessonsDone());
      return i ?? 0;
    };

    function contents() {
      at = null;
      const h = heard();
      const next = nextChapter(book.id, [...h]);
      const n = book.chapters.filter((c) => h.has(c.id)).length;
      $('[data-kicker]').textContent = `${book.code} · ${LEVEL_NAME[book.level] ?? ''}`;
      $('[data-title]').textContent = book.title;
      $('[data-sub]').textContent = `by ${book.author} · ${book.chapters.length} chapters · ${n ? `${n} heard in class` : 'none heard in class yet'}`;
      $('[data-bar]').hidden = true;
      page.innerHTML = `
        <p class="lib-blurb">${esc(book.blurb)}</p>
        <p class="lib-world">${esc(book.world)}</p>
        <h3 class="lib-toc-head">Contents</h3>
        <ol class="lib-toc">${book.chapters
          .map((c, i) => {
            const was = h.has(c.id);
            const tag = was ? '<span class="lib-tag heard">✓ heard</span>' : i === next ? '<span class="lib-tag next">up next</span>' : '';
            return `<li><button class="lib-ch${was ? ' heard' : ''}" data-ch="${i}"><span class="lib-ch-n">${c.n}</span><span class="lib-ch-t">${esc(c.title)}</span><span class="lib-ch-m">${c.minutes ? `${c.minutes} min` : ''}</span>${tag}</button></li>`;
          })
          .join('')}</ol>
        ${
          book.chapters.length
            ? '<p class="lib-hint">Read in any order — reading ahead of class is a fine idea. <span class="sc-kbd">←</span> <span class="sc-kbd">→</span> turn the pages.</p>'
            : // a class whose lessons are not on the shelf yet — or whose file would not come just now
              `<p class="lib-hint">${lessonCount(book.id) ? 'This book could not be fetched just now. Close it and try again in a moment.' : 'This book’s chapters are still being written. Come back to it soon.'}</p>`
        }`;
      btn('prev').hidden = true;
      btn('contents').hidden = true;
      btn('copy').hidden = true;
      btn('next').hidden = !book.chapters.length;
      btn('next').textContent = `${h.size && next !== null ? `Read chapter ${next + 1}` : 'Start reading'} ›`;
      page.scrollTop = 0;
    }

    function show(ch, pg, dir = 0) {
      const c = book.chapters[ch];
      if (!c) return contents();
      pg = Math.max(0, Math.min(pg, c.pages.length - 1));
      at = { ch, pg };
      const was = heard().has(c.id);
      $('[data-kicker]').textContent = `${book.code} · ${book.title}`;
      $('[data-title]').textContent = `Chapter ${c.n} — ${c.title}`;
      $('[data-sub]').textContent = `Page ${pg + 1} of ${c.pages.length}${was ? ' · ✓ heard in class' : ''}`;
      $('[data-bar]').hidden = false;
      $('[data-fill]').style.width = `${(100 * (pg + 1)) / c.pages.length}%`;
      page.innerHTML = renderPage(book, c, c.pages[pg], was);
      page.scrollTop = 0;
      if (dir && !calm()) {
        page.classList.remove('turn-next', 'turn-prev');
        void page.offsetWidth;
        page.classList.add(dir > 0 ? 'turn-next' : 'turn-prev');
      }
      btn('prev').hidden = false;
      btn('prev').disabled = ch === 0 && pg === 0;
      btn('contents').hidden = false;
      btn('copy').hidden = false;
      const last = pg === c.pages.length - 1;
      btn('next').textContent = !last ? 'Next page ›' : ch < book.chapters.length - 1 ? `Chapter ${c.n + 1} ›` : 'Back to contents';
    }

    const turn = (dir) => {
      if (!at) {
        if (dir > 0) show(upNext(), 0, 1);
        return;
      }
      const c = book.chapters[at.ch];
      if (dir > 0) {
        if (at.pg < c.pages.length - 1) show(at.ch, at.pg + 1, 1);
        else if (at.ch < book.chapters.length - 1) show(at.ch + 1, 0, 1);
        else contents();
      } else if (at.pg > 0) show(at.ch, at.pg - 1, -1);
      else if (at.ch > 0) show(at.ch - 1, book.chapters[at.ch - 1].pages.length - 1, -1);
    };

    function copy() {
      if (!at) return;
      const c = book.chapters[at.ch];
      const prompt = `From the library: ${chapterName(book, c)}`;
      if (notes().some((n) => n.lesson === c.id && n.prompt === prompt)) return tell('Already in your notebook.');
      addNote({ lesson: c.id, prompt, text: c.recap.map((r) => `• ${r}`).join('\n') });
      tell('Copied to your notebook — what to remember from this chapter.');
    }

    let cleanup = null;
    const close = () => {
      clearTimeout(saidTimer);
      unmountSheet(root, cleanup);
      resolve();
    };

    root.addEventListener('click', (e) => {
      const a = e.target.closest('[data-act]');
      if (a && !a.disabled) {
        const act = a.dataset.act;
        if (act === 'close') return close();
        if (act === 'contents') return contents();
        if (act === 'prev') return turn(-1);
        if (act === 'next') return turn(1);
        if (act === 'copy') return copy();
      }
      const ch = e.target.closest('[data-ch]');
      if (ch) return show(Number(ch.dataset.ch), 0, 1);
      if (onBoxClick(e, book, at ? book.chapters[at.ch] : null)) return;
    });
    cleanup = holdKeys(root, (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (typing(e.target)) {
        if (e.key === 'Escape') {
          e.preventDefault();
          e.target.blur();
          root.querySelector('.lib-sheet').focus();
        }
        return;
      }
      if (e.key === 'Escape') {
        e.preventDefault();
        close();
      } else if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault();
        turn(1);
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        turn(-1);
      } else if (e.key === 'Home') {
        e.preventDefault();
        contents();
      }
    });

    const start = lesson ? book.chapters.findIndex((c) => c.id === lesson) : -1;
    if (start >= 0) show(start, 0);
    else contents();
    setTimeout(() => (book.chapters.length ? btn('next') : btn('close')).focus({ preventScroll: true }), 40);
  });
}

// ---------- a college's bookcase: its classes' books, hall by hall ----------

// The bookcase in the archive or a college (spot shelf 'campus:<id>'): every class taught
// at that college, by hall and room, a book each. A book is fetched only when it
// is taken down (loadBook); closed, the bookcase is shown again where he was.
// A shelf in the Commons' library is one hall's (spot shelf 'hall:<id>'): the same
// sheet, with only that hall's books on it.
async function openCampusShelf(campus, hall = null) {
  if (!CAMPUSES[campus]) return undefined;
  let last = null;
  for (;;) {
    const pick = await campusShelfSheet(campus, last, hall);
    if (!pick) return undefined;
    last = pick;
    await openShelf(pick);
  }
}

export function campusShelfHtml(campus, book = school(), hall = null) {
  const plan = new Set(planOf(book ?? {}));
  const halls = hallsOfCampus(campus).filter((h) => !hall || h === hall);
  const all = classesOfCampus(campus);
  return halls
    .map((h) => {
      const list = all.filter((c) => ROOMS[c.room]?.hall === h);
      if (!list.length) return '';
      const items = list
        .map((c) => {
          const p = classProgress(book, c.id);
          const n = p.lessons;
          const tag = p.finished
            ? '<span class="lib-tag heard">✓ finished</span>'
            : p.heardAll
              ? '<span class="lib-tag next">all heard · final test next</span>'
              : p.heard
              ? `<span class="lib-tag next">${p.heard} of ${n} heard</span>`
              : plan.has(c.id)
                ? '<span class="lib-tag next">in your studies</span>'
                : '';
          const size = n ? `${n} chapter${n === 1 ? '' : 's'}` : 'still being written';
          return `<li><button class="lib-ch${p.finished ? ' heard' : ''}" data-book="${esc(c.id)}"><span class="lib-ch-n">${esc(c.code)}</span><span class="lib-ch-t">${esc(c.title)}</span><span class="lib-ch-m">${size}</span>${tag}</button></li>`;
        })
        .join('');
      return `<section class="lib-case"><h3 class="lib-toc-head">${esc(String(HALLS[h]?.name ?? h).replace(/^./, (x) => x.toUpperCase()))}</h3><ol class="lib-toc">${items}</ol></section>`;
    })
    .join('');
}

function campusShelfSheet(campus, last, hall = null) {
  const C = CAMPUSES[campus];
  const H = hall ? HALLS[hall] : null;
  const count = classesOfCampus(campus).filter((c) => !hall || ROOMS[c.room]?.hall === hall).length;
  const hallName = H ? String(H.name ?? hall).replace(/^the /, 'The ') : '';
  return new Promise((resolve) => {
    const root = mountSheet(
      `<header class="lib-head">
         <div class="lib-kicker">${H ? `The shelves of ${esc(H.name ?? hall)}` : `The bookcase of ${esc(C.name)}`}</div>
         <h2>${esc(H ? (H.subject ?? hallName) : (C.college ?? C.plain ?? C.name))}</h2>
         <p class="sc-sub">${count} book${count === 1 ? '' : 's'}, one a class taught ${H ? 'in that hall' : 'here'}, made from the class’s own lessons. Take one down to read it.</p>
       </header>
       <div class="sc-body lib-page">${campusShelfHtml(campus, school(), hall) || '<p class="lib-hint">No classes are taught here yet.</p>'}</div>
       <div class="sc-foot"><span class="sc-left">${H ? 'The other halls have shelves of their own in this library.' : 'The Lantern Archive has bookcases for all ten colleges.'}</span><button class="sc-btn primary" data-act="close">Close</button></div>`,
      { cls: 'lib-further', label: H ? `The shelves of ${H.name ?? hall}` : `The bookcase of ${C.name}` }
    );
    let cleanup = null;
    const done = (pick) => {
      unmountSheet(root, cleanup);
      resolve(pick);
    };
    root.addEventListener('click', (e) => {
      const b = e.target.closest('[data-book]');
      if (b) return done(b.dataset.book);
      if (e.target.closest('[data-act="close"]')) return done(null);
    });
    cleanup = holdKeys(root, (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        done(null);
      }
    });
    setTimeout(() => {
      const at = (last && root.querySelector(`[data-book="${CSS.escape(last)}"]`)) || root.querySelector('[data-book]') || root.querySelector('.lib-sheet');
      at.focus({ preventScroll: false });
    }, 40);
  });
}

// one page of a chapter
function renderPage(book, c, p, wasHeard) {
  if (p.kind === 'summary') return summaryPage(book, c);
  const head =
    p.kind === 'open'
      ? `<p class="lib-meta">${c.minutes ? `About ${c.minutes} minutes` : ''}${wasHeard ? ' · ✓ You heard this in class' : ' · Not heard in class yet — reading ahead is fine'}</p>
         <div class="lib-goals"><b>By the end of this chapter you can</b><ul>${c.goals.map((g) => `<li>${inline(g)}</li>`).join('')}</ul></div>`
      : '';
  return `${head}
    ${boardHtml(p.board, p.kind === 'open')}
    ${p.text.map((t) => `<p class="lib-prose">${inline(t)}</p>`).join('')}
    ${p.extras.map((x, i) => extraHtml(x, `${c.id}:${i}:${p.board.title}`, c.id)).join('')}`;
}

function boardHtml(b, open) {
  return `<div class="lib-board${open ? ' open' : ''}">
    <h3>${open ? 'In this chapter' : inline(b.title)}</h3>
    ${b.lines.length ? `<ul>${b.lines.map((l) => `<li>${inline(l)}</li>`).join('')}</ul>` : ''}
    ${b.code ? codeBlock(b.code, /^\s*</.test(b.code) ? 'web' : 'js') : ''}
  </div>`;
}

function extraHtml(x, key, lesson) {
  if (x.kind === 'check') {
    const order = steadyOrder(x.replies.length, key);
    return `<div class="lib-box lib-check" data-box="check">
      <div class="lib-box-head">Check yourself</div>
      <p class="lib-ask">${inline(x.ask)}</p>
      <div class="lib-replies">${order.map((i, k) => `<button class="lib-reply" data-reply="${i === x.right ? 'right' : 'wrong'}"><span class="lib-reply-n">${String.fromCharCode(65 + k)}</span>${inline(x.replies[i])}</button>`).join('')}</div>
      <p class="lib-why" hidden data-why="${esc(x.why)}"></p>
    </div>`;
  }
  if (x.kind === 'try') {
    const web = x.lang === 'web';
    const write = x.lang === 'write'; // an English writing exercise: prose, not code
    return `<div class="lib-box lib-try">
      <div class="lib-box-head">Try it · ${write ? 'writing' : web ? 'a web page' : 'JavaScript'}</div>
      <h4>${esc(x.title)}</h4>
      <div class="lib-prompt">${rich(x.prompt)}</div>
      ${x.starter.trim() ? `<p class="lib-small">Start from this:</p>${codeBlock(x.starter, x.lang)}` : ''}
      ${x.solution ? `<details><summary>${write ? 'Show a model answer' : 'Show a solution'}</summary>${codeBlock(x.solution, x.lang)}<p class="lib-small">There is more than one right answer.</p></details>` : ''}
      <p class="lib-tip">${write ? 'Try it at your writing desk in class — or on paper, or in any document.' : web ? 'Try it at a library computer — or save it as a .html file and open it in your browser.' : 'Try it at a library computer — or in your own browser’s console (Ctrl+Shift+J).'}</p>
    </div>`;
  }
  if (x.kind === 'think' || x.kind === 'explain') {
    const ask = x.kind === 'think' ? x.prompt : x.ask;
    const model = x.kind === 'think' ? x.example : x.model;
    return `<div class="lib-box lib-think" data-box="write" data-lesson="${esc(lesson)}" data-prompt="${esc(ask)}">
      <div class="lib-box-head">${x.kind === 'think' ? 'Think about it' : 'Explain it'}</div>
      <p class="lib-ask">${inline(ask)}</p>
      <div class="lib-write" hidden><textarea aria-label="Your answer" placeholder="In your own words…"></textarea><div class="lib-write-row"><button class="sc-btn quiet" data-write="cancel">Not now</button><button class="sc-btn primary" data-write="save">Save to my notebook</button></div></div>
      <div class="lib-write-row"><button class="sc-btn" data-write="open">Write my answer</button>${model ? `<details><summary>${x.kind === 'think' ? 'One way to put it' : 'A good answer'}</summary><p>${inline(model)}</p></details>` : ''}</div>
    </div>`;
  }
  // a lab, written up: what was done and what was seen; a reading or a prediction is a quick question
  if (x.kind === 'lab') {
    const did = (d) => `${inline(d)}${/[.!?:…]$/.test(String(d).trim()) ? '' : '.'}`; // (a step may end in its own ? or .)
    const steps = x.steps
      .map((st, i) =>
        st.ask
          ? `<li><b>${did(st.do)}</b> ${checkHtml({ ask: st.ask, replies: st.replies, right: st.right, why: st.why }, `${key}:lab:${i}`, { bare: true })}</li>`
          : `<li><b>${did(st.do)}</b> ${inline(st.see)}</li>`
      )
      .join('');
    return `<div class="lib-box lib-lab">
      <div class="lib-box-head">In the lab</div>
      <h4>${esc(x.title)}</h4>
      ${x.intro ? `<p class="lib-prose">${inline(x.intro)}</p>` : ''}
      <ol class="lib-lab-steps">${steps}</ol>
      ${x.after ? `<p class="lib-prose">${inline(x.after)}</p>` : ''}
      ${x.record ? thinkHtml({ kind: 'think', prompt: x.record, example: '' }, lesson) : ''}
      <p class="lib-tip">Done at the station in class.</p>
    </div>`;
  }
  // a problem: worked on paper; its hints and its answer behind folds
  if (x.kind === 'solve') {
    const answer = `${typeof x.answer === 'number' ? x.answer.toLocaleString('en-US', { maximumFractionDigits: 6 }) : x.answer ?? ''}${x.unit ? ` ${x.unit}` : ''}`;
    return `<div class="lib-box lib-solve">
      <div class="lib-box-head">Work it out</div>
      <h4>${esc(x.title)}</h4>
      <div class="lib-prompt">${rich(x.prompt)}</div>
      ${x.hints.map((hint, i) => `<details><summary>Hint ${i + 1}</summary><p>${inline(hint)}</p></details>`).join('')}
      <details><summary>Show the answer</summary><p><b>${esc(answer)}</b></p>${x.solution ? `<p>${inline(x.solution)}</p>` : ''}</details>
      <p class="lib-tip">Paper and a calculator are all it takes.</p>
    </div>`;
  }
  // a language class's phrases: what it says, how it sounds, what it means
  if (x.kind === 'phrases') {
    return `<div class="lib-box lib-phrases">
      <div class="lib-box-head">Say it</div>
      <dl class="sc-gloss lib-words">${x.items.map((it) => `<dt>${esc(it.text)}${it.say ? ` <i class="lib-say">${esc(it.say)}</i>` : ''}</dt><dd>${esc(it.means)}</dd>`).join('')}</dl>
      <p class="lib-tip">Read each one out loud — twice.</p>
    </div>`;
  }
  if (x.kind === 'translate') {
    return `<div class="lib-box lib-translate">
      <div class="lib-box-head">Translate</div>
      <p class="lib-ask">${inline(x.ask)}</p>
      ${x.hint ? `<details><summary>A hint</summary><p>${esc(x.hint)}</p></details>` : ''}
      ${x.answer ? `<details><summary>Show the answer</summary><p><b>${esc(x.answer)}</b></p></details>` : ''}
    </div>`;
  }
  // heard in class; in the book it is read
  if (x.kind === 'listen') return checkHtml({ ask: x.ask, replies: x.replies, right: x.right, why: x.why }, key, { head: 'Listen', said: x.text });
  return '';
}

// a quick question with its replies in a steady shuffle (a check; a lab's reading; a listening)
function checkHtml(x, key, { head = 'Check yourself', said = '', bare = false } = {}) {
  const order = steadyOrder(x.replies.length, key);
  return `<div class="${bare ? '' : 'lib-box '}lib-check" data-box="check">
      ${bare ? '' : `<div class="lib-box-head">${esc(head)}</div>`}
      ${said ? `<p class="lib-said">“${esc(said)}”</p>` : ''}
      <p class="lib-ask">${inline(x.ask)}</p>
      <div class="lib-replies">${order.map((i, k) => `<button class="lib-reply" data-reply="${i === x.right ? 'right' : 'wrong'}"><span class="lib-reply-n">${String.fromCharCode(65 + k)}</span>${inline(x.replies[i])}</button>`).join('')}</div>
      <p class="lib-why" hidden data-why="${esc(x.why)}"></p>
    </div>`;
}

// a box to write his own answer in, kept in his notebook (a note, an explain, a lab's record)
function thinkHtml(x, lesson) {
  return extraHtml(x, '', lesson);
}

// a click inside a page's box: a reply picked, an answer written
function onBoxClick(e) {
  const reply = e.target.closest('.lib-reply');
  if (reply) {
    const box = reply.closest('.lib-check');
    const why = box.querySelector('.lib-why');
    const right = reply.dataset.reply === 'right';
    reply.classList.add(right ? 'right' : 'wrong');
    reply.disabled = !right;
    if (right) box.querySelectorAll('.lib-reply').forEach((b) => (b.disabled = true));
    why.hidden = false;
    why.innerHTML = `<b>${right ? 'Right.' : 'Not quite — try another.'}</b> ${right ? inline(why.dataset.why) : ''}`;
    return true;
  }
  const w = e.target.closest('[data-write]');
  if (w) {
    const box = w.closest('.lib-think');
    const area = box.querySelector('.lib-write');
    const ta = area.querySelector('textarea');
    const opener = box.querySelector('[data-write="open"]');
    if (w.dataset.write === 'open') {
      area.hidden = false;
      opener.hidden = true;
      ta.focus();
    } else if (w.dataset.write === 'cancel') {
      area.hidden = true;
      opener.hidden = false;
    } else if (w.dataset.write === 'save') {
      const t = ta.value.trim();
      if (!t) {
        ta.placeholder = 'Write a line first — or choose Not now.';
        ta.focus();
        return true;
      }
      addNote({ lesson: box.dataset.lesson || null, prompt: box.dataset.prompt, text: t });
      area.outerHTML = `<p class="lib-saved">Saved to your notebook.</p>`;
      opener.remove();
    }
    return true;
  }
  return false;
}

function summaryPage(book, c) {
  const hw = c.homework;
  return `<h3 class="lib-sum-head">What to remember</h3>
    <ul class="lib-recap">${c.recap.map((r) => `<li>${inline(r)}</li>`).join('')}</ul>
    ${c.words.length ? `<h3 class="lib-sum-head">Words</h3><dl class="sc-gloss lib-words">${c.words.map((w) => `<dt>${inline(w.term)}${w.say ? ` <i class="lib-say">${esc(w.say)}</i>` : ''}</dt><dd>${esc(w.means)}</dd>`).join('')}</dl>` : ''}
    ${hw ? `<h3 class="lib-sum-head">Homework — ${book.campus === 'tech' ? 'for your own computer' : 'for your own life'}</h3><div class="sc-hw"><b>${esc(hw.deed)}</b>${rich(hw.how)}${hw.link ? `<p><a href="${esc(hw.link)}" target="_blank" rel="noopener noreferrer">${esc(hw.link)}</a></p>` : ''}</div>` : ''}
    <p class="lib-hint">Keep it: <b>Copy to my notebook</b> puts these takeaways in your notebook, to download and take anywhere.</p>`;
}

// ---------- the further-reading shelf ----------

// the class he is on, or should take next: by his major, minor and doctorate
const classNow = (book = school()) =>
  currentClass({ done: lessonsDone(), resume: book?.resume ?? null, track: book?.track ?? null, major: book?.major ?? null, minor: book?.minor ?? null, phd: book?.phd ?? null });

function openFurther() {
  return new Promise((resolve) => {
    const book = school();
    const now = classNow(book);
    const order = [...CLASSES].sort((a, b) => (a.id === now ? -1 : b.id === now ? 1 : 0));
    const groups = order
      .map((c) => {
        const list = FURTHER.filter((f) => f.goes === c.id);
        if (!list.length) return '';
        return `<section class="lib-fur-group"><h3>${esc(c.code)} · ${esc(c.title)}${c.id === now ? ' <span class="lib-tag next">your class now</span>' : ''}</h3>
          ${list
            .map(
              (f) => `<a class="lib-fur" href="${esc(f.url)}" target="_blank" rel="noopener noreferrer">
              <span class="lib-fur-top"><span class="lib-fur-title">${esc(f.title)}</span><span class="lib-fur-kind">${esc(f.kind)}</span></span>
              <span class="lib-fur-by">${esc(f.author)}</span>
              <span class="lib-fur-why">${esc(f.why)}</span>
              <span class="lib-fur-url">${esc(new URL(f.url).hostname.replace(/^www\./, ''))} ↗</span>
            </a>`
            )
            .join('')}</section>`;
      })
      .join('');
    const root = mountSheet(
      `<header class="lib-head">
         <div class="lib-kicker">The further-reading shelf</div>
         <h2>Beyond Highstrand</h2>
         <p class="sc-sub">Real books and courses, all free online — to keep learning in the real world. Each opens in a new tab.</p>
       </header>
       <div class="sc-body">${groups}</div>
       <div class="sc-foot"><span class="sc-left">${FURTHER.length} books and courses</span><button class="sc-btn primary" data-act="close">Close</button></div>`,
      { cls: 'lib-further', label: 'Further reading' }
    );
    let cleanup = null;
    const close = () => {
      unmountSheet(root, cleanup);
      resolve();
    };
    root.querySelector('[data-act="close"]').addEventListener('click', close);
    cleanup = holdKeys(root, (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        close();
      }
    });
    setTimeout(() => root.querySelector('.lib-sheet').focus({ preventScroll: true }), 40);
  });
}

// ---------- a study carrel ----------

const lessonLabel = (id) => {
  const l = lessonById(id);
  const c = classById(String(id).split('-')[0]);
  return l && c ? `${c.code} · ${l.title}` : '';
};

const CHEERS = ['That is real progress.', 'Every card you study now is one you won’t forget later.', 'Short and often is how memory works. Nicely done.'];

export async function openStudy({ today = todayStr(), rand = Math.random } = {}) {
  // the deck is dealt from the lessons he has heard: their classes are fetched first
  // (and for a newcomer CS 101's, to tell him how long his first lesson is)
  const done = lessonsDone();
  // the deck in the order of his studies: his major's, minor's and doctorate's lessons first
  const cards = byPlan(await loadStudyCards(done), planOf(school() ?? {}));
  const first = done.length ? null : classNow() ?? 'eng101';
  if (first) await loadLessons(first);
  return new Promise((resolve) => {
    const root = mountSheet(
      `<header class="lib-head">
         <div class="lib-kicker" data-kicker>A study carrel</div>
         <h2 data-title>Study</h2>
         <div class="lib-pips" data-pips hidden></div>
       </header>
       <div class="sc-body lib-study" data-body></div>
       <div class="sc-foot" data-foot></div>`,
      { cls: 'narrow lib-studying', label: 'Study' }
    );
    const $ = (sel) => root.querySelector(sel);
    const body = $('[data-body]');
    const foot = $('[data-foot]');
    const kicker = $('[data-kicker]');
    const title = $('[data-title]');
    const pips = $('[data-pips]');

    let s = null; // the sitting: { queue, i, total, results: Map(id → { card, ok }) in the order answered, again: Set, card, phase }
    let cleanup = null;
    let after = null; // what to open once this sheet has closed (a chapter to re-read)
    const close = () => {
      unmountSheet(root, cleanup);
      if (after) after().then(resolve);
      else resolve();
    };
    const focusFirst = (sel) => setTimeout(() => (root.querySelector(sel) ?? root.querySelector('.lib-sheet')).focus({ preventScroll: true }), 30);

    function nothingYet() {
      kicker.textContent = 'A study carrel';
      if (done.length) {
        // lessons heard, and not a card from them: their files would not come just now (the console says why)
        title.textContent = 'Nothing to study just now';
        body.innerHTML = `<p class="lib-lead">The lessons you’ve heard could not be fetched just now, so there are no cards to deal.</p>
          <p>Close this and sit down again in a moment.</p>`;
        foot.innerHTML = `<button class="sc-btn primary" data-act="close">Close</button>`;
        focusFirst('[data-act="close"]');
        return;
      }
      title.textContent = 'Nothing to study yet';
      const c = classById(first);
      const prof = ROOMS[c?.room]?.teacher?.short;
      body.innerHTML = `<p class="lib-lead">Studying here works on what you’ve heard in class — and you haven’t heard a lesson yet.</p>
        <p>Your first class is <b>${esc(c?.code ?? '')} · ${esc(c?.title ?? '')}</b>, taught ${esc(placeOf(first, 'commons'))}. Sit at any desk there: ${esc(prof ? `${prof}’s` : 'the')} first lesson takes about ${lessonsOf(first)[0]?.minutes ?? 15} minutes.</p>
        <p>Come back after, and this carrel will quiz you on it — a few quick cards, so it sticks.</p>
        <p class="lib-hint">Or read ahead: every class has a shelf here, and its book is the class itself.</p>`;
      foot.innerHTML = `<button class="sc-btn primary" data-act="close">Close</button>`;
      focusFirst('[data-act="close"]');
    }

    function intro() {
      const sum = deckSummary(cards, studyProgress(), today);
      const homework = homeworkWaiting();
      const n = studySessions();
      kicker.textContent = 'A study carrel';
      title.textContent = 'Quick study';
      const waiting = sum.due + sum.fresh;
      body.innerHTML = `<p class="lib-lead">${waiting ? `A few quick cards from what you’ve heard in class — about three minutes.` : `You’re all caught up — nothing is due today.`}</p>
        <div class="lib-deck">
          <span><b>${sum.due}</b> due today</span>
          <span><b>${sum.fresh}</b> new</span>
          <span><b>${sum.learned}</b> learned well</span>
        </div>
        <p>${waiting ? 'Words: say the meaning to yourself, then check. Questions: pick an answer. Missed cards come back sooner — that’s how they stick.' : 'Cards come back when they’re due, a little further apart each time you know them. You can still look ahead.'}</p>
        ${n ? `<p class="lib-hint">You’ve studied here ${n} time${n === 1 ? '' : 's'}.</p>` : ''}
        ${homework.length ? `<p class="lib-hint">${homework.length === 1 ? 'A set of practice questions is' : `${numberWord(homework.length).replace(/^./, (c) => c.toUpperCase())} sets of practice questions are`} waiting too: your homework from class.</p>` : ''}`;
      foot.innerHTML = `<span class="sc-left">Enter to begin · Esc to leave</span><button class="sc-btn quiet" data-act="close">Not now</button>${homework.length ? `<button class="sc-btn" data-act="homework">Homework (${homework.length} waiting)</button>` : ''}<button class="sc-btn primary" data-act="begin">${waiting ? 'Begin' : 'Look ahead anyway'}</button>`;
      focusFirst('[data-act="begin"]');
    }

    function begin() {
      const draw = drawSession(cards, studyProgress(), today, { rand, ahead: true });
      if (!draw.cards.length) return intro();
      s = { queue: draw.cards, i: 0, total: draw.cards.length, results: new Map(), again: new Set(), phase: 'ask', ahead: draw.ahead };
      showCard();
    }

    // a pip a card: how each first answer went, in the order given, and the one in hand
    function drawPips() {
      pips.hidden = false;
      const answered = [...s.results.values()];
      const inHand = s.card && !s.results.has(s.card.id) ? answered.length : -1;
      let h = '';
      for (let k = 0; k < s.total; k++) {
        const r = answered[k];
        h += `<i class="${r ? (r.ok ? 'ok' : 'miss') : k === inHand ? 'on' : ''}"></i>`;
      }
      pips.innerHTML = h;
    }

    function showCard() {
      const card = s.queue[s.i];
      s.card = card;
      s.phase = 'ask';
      const repeat = s.results.has(card.id);
      const n = Math.min(s.results.size + (repeat ? 0 : 1), s.total);
      kicker.textContent = repeat ? 'One more look' : `Card ${n} of ${s.total}${s.ahead ? ' · looking ahead' : ''}`;
      title.textContent = card.kind === 'word' ? 'What does it mean?' : 'Quick question';
      drawPips();
      if (card.kind === 'word') {
        body.innerHTML = `<p class="lib-from">${esc(lessonLabel(card.lesson))}</p>
          <div class="lib-card word"><div class="lib-term">${inline(card.term)}</div><div class="lib-means" hidden>${esc(card.means)}</div></div>
          <p class="lib-hint" data-tip>Say it to yourself first. Then check.</p>`;
        foot.innerHTML = `<span class="sc-left">Space shows the answer</span><button class="sc-btn quiet" data-act="close">Leave</button><button class="sc-btn primary" data-act="flip">Show the answer</button>`;
        focusFirst('[data-act="flip"]');
      } else {
        body.innerHTML = `<p class="lib-from">${esc(lessonLabel(card.lesson))}</p>
          <div class="lib-card check"><p class="lib-ask big">${inline(card.ask)}</p>
          <div class="lib-replies">${card.replies.map((r, k) => `<button class="lib-reply" data-pick="${k}"><span class="lib-reply-n">${k + 1}</span>${inline(r)}</button>`).join('')}</div>
          <p class="lib-why" hidden></p></div>`;
        foot.innerHTML = `<span class="sc-left">Press 1–${card.replies.length} to answer</span><button class="sc-btn quiet" data-act="close">Leave</button><button class="sc-btn primary" data-act="next" disabled>Next</button>`;
        focusFirst('.lib-reply');
      }
    }

    // the first answer to a card is its grade, kept at once (leaving midway keeps what was done)
    function answer(card, ok) {
      if (s.results.has(card.id)) return;
      s.results.set(card.id, { card, ok });
      keepCard(card.id, grade(studyProgress()[card.id], ok, today));
      if (!ok && !s.again.has(card.id)) {
        // once more before the sitting ends, a few cards on
        s.again.add(card.id);
        s.queue.splice(Math.min(s.queue.length, s.i + 4), 0, card);
      }
    }

    function flip() {
      if (s?.phase !== 'ask' || s.card.kind !== 'word') return;
      s.phase = 'shown';
      body.querySelector('.lib-means').hidden = false;
      body.querySelector('.lib-card').classList.add('flipped');
      body.querySelector('[data-tip]').textContent = 'Did you know it?';
      const repeat = s.results.has(s.card.id);
      foot.innerHTML = `<span class="sc-left">1 not yet · 2 knew it</span><button class="sc-btn" data-act="miss"><span class="sc-kbd">1</span> Not yet</button><button class="sc-btn primary" data-act="knew"><span class="sc-kbd">2</span> ${repeat ? 'Got it now' : 'I knew it'}</button>`;
      focusFirst('[data-act="knew"]');
    }

    function judgeWord(ok) {
      if (s?.phase !== 'shown') return;
      answer(s.card, ok);
      next();
    }

    function pick(k) {
      if (s?.phase !== 'ask' || s.card.kind !== 'check') return;
      const card = s.card;
      const btn = body.querySelector(`[data-pick="${k}"]`);
      if (!btn || btn.disabled) return;
      const ok = k === card.right;
      const why = body.querySelector('.lib-why');
      why.hidden = false;
      if (!ok) {
        answer(card, false);
        drawPips();
        btn.classList.add('wrong');
        btn.disabled = true;
        why.innerHTML = `<b>Not quite.</b> ${inline(card.why)} <span class="lib-small">Now pick the right one.</span>`;
        return;
      }
      answer(card, true); // (kept only if this was the first try)
      drawPips();
      btn.classList.add('right');
      body.querySelectorAll('.lib-reply').forEach((b) => (b.disabled = true));
      const first = s.results.get(card.id).ok;
      why.innerHTML = `<b>${first ? 'Right!' : 'That’s it.'}</b> ${inline(card.why)}`;
      s.phase = 'shown';
      const n = root.querySelector('[data-act="next"]');
      n.disabled = false;
      foot.querySelector('.sc-left').textContent = 'Space for the next card';
      focusFirst('[data-act="next"]');
    }

    function next() {
      s.i++;
      if (s.i >= s.queue.length) return end();
      showCard();
    }

    function end() {
      studySessionDone();
      const results = [...s.results.values()];
      const t = tally(results);
      const tip = suggestion(results);
      pips.hidden = true;
      kicker.textContent = 'A study carrel';
      title.textContent = t.right === t.total ? 'A clean sweep!' : t.right * 10 >= t.total * 7 ? 'Well done' : 'Finished';
      let next = '';
      if (tip.kind === 'read') {
        const found = chapterOf(tip.lesson);
        if (found) {
          const { book, chapter } = found;
          next = `<div class="lib-next"><b>Next:</b> re-read <i>Chapter ${chapter.n}, “${esc(chapter.title)}”</i> of the ${esc(book.code)} book — ${tip.misses > 1 ? 'most of what you missed is there' : 'what you missed is there'}. Then ask ${esc(book.author.replace(/^Professor \w+ /, 'Professor '))} about it in class.
            <div class="lib-write-row"><button class="sc-btn" data-act="read" data-lesson="${esc(tip.lesson)}">Read it now</button></div></div>`;
        }
      } else {
        next = `<div class="lib-next"><b>Next:</b> you know these. In your next class, ask your professor the question you’re most curious about — hold <span class="sc-kbd">V</span> and say it.</div>`;
      }
      const missedList = t.missed.length
        ? `<p class="lib-small">To look at again:</p><ul class="lib-missed">${t.missed.map((c) => `<li>${c.kind === 'word' ? `<b>${inline(c.term)}</b> — ${esc(c.means)}` : inline(c.ask)}</li>`).join('')}</ul>`
        : '';
      body.innerHTML = `<p class="lib-score"><b>${t.right} of ${t.total}</b> right the first time.</p>
        <p>${esc(CHEERS[Math.floor(rand() * CHEERS.length)])}${t.missed.length ? ' The ones you missed will come back sooner.' : ''}</p>
        ${missedList}
        ${next}`;
      const more = deckSummary(cards, studyProgress(), today);
      foot.innerHTML = `${more.due + more.fresh ? `<span class="sc-left">Short and often beats long and rare.</span><button class="sc-btn" data-act="again">Another round</button>` : '<span class="sc-left">All caught up for today.</span>'}<button class="sc-btn primary" data-act="close">Close</button>`;
      s = null;
      focusFirst('[data-act="close"]');
    }

    root.addEventListener('click', (e) => {
      const p = e.target.closest('[data-pick]');
      if (p) return pick(Number(p.dataset.pick));
      const a = e.target.closest('[data-act]');
      if (!a || a.disabled) return;
      const act = a.dataset.act;
      if (act === 'close') close();
      else if (act === 'begin' || act === 'again') begin();
      else if (act === 'flip') flip();
      else if (act === 'knew') judgeWord(true);
      else if (act === 'miss') judgeWord(false);
      else if (act === 'next') next();
      else if (act === 'read') {
        const lesson = a.dataset.lesson;
        after = () => openShelf(lesson.split('-')[0], { lesson });
        close();
      } else if (act === 'homework') {
        // the oldest set waiting (homeworkSheet.js), and back to the carrel after it
        const lesson = homeworkWaiting()[0];
        if (!lesson) return;
        after = () => openHomework({ lessonId: lesson }).catch((e) => console.warn('[study] the homework would not open:', e)).then(() => openStudy({ today, rand }));
        close();
      }
    });
    cleanup = holdKeys(root, (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        return close();
      }
      const onButton = e.target instanceof HTMLButtonElement && root.contains(e.target);
      if (!s) {
        // the first screen and the last: Enter / Space press the focused button, as a button does
        if ((e.key === 'Enter' || e.key === ' ') && !onButton) {
          e.preventDefault();
          root.querySelector('[data-act="begin"], [data-act="close"]')?.click();
        }
        return;
      }
      const card = s.card;
      if (e.key === ' ' || e.key === 'Enter') {
        if (onButton) return; // the button itself
        e.preventDefault();
        if (card.kind === 'word') s.phase === 'ask' ? flip() : judgeWord(true);
        else if (s.phase === 'shown') next();
      } else if (/^[1-9]$/.test(e.key)) {
        const k = Number(e.key);
        if (card.kind === 'word' && s.phase === 'shown' && k <= 2) judgeWord(k === 2);
        else if (card.kind === 'check' && k <= card.replies.length) pick(k - 1);
      }
    });

    if (!cards.length) nothingYet();
    else intro();
  });
}

// ---------- papers ----------

const when = (iso) => {
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? '' : d.toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
};

const kindLine = (p) => (p.kind === 'code' ? (p.lang === 'web' ? 'Code · a web page' : 'Code · JavaScript') : KIND_NAME[p.kind] ?? 'A paper');

// Markdown, simply: headings, lists, quotes, **bold**, `code`, ```blocks``` and links
function mdLite(text) {
  const out = [];
  let list = false;
  const closeList = () => {
    if (list) out.push('</ul>');
    list = false;
  };
  const parts = String(text ?? '').split(/```[a-zA-Z]*\n?([\s\S]*?)```/g);
  parts.forEach((part, i) => {
    if (i % 2 === 1) {
      closeList();
      out.push(`<pre class="lib-print-code">${esc(part.replace(/\n$/, ''))}</pre>`);
      return;
    }
    for (const raw of part.split('\n')) {
      const line = raw.trimEnd();
      const html = esc(line.replace(/^(#{1,4}\s+|[-*]\s+|>\s?)/, ''))
        .replace(/`([^`\n]+)`/g, '<code>$1</code>')
        .replace(/\*\*([^*\n]+)\*\*/g, '<b>$1</b>')
        .replace(/(^|\s)_([^_\n]+)_(?=\s|$|[.,;])/g, '$1<i>$2</i>')
        .replace(/(https:\/\/[^\s<]+)/g, '<a href="$1" target="_blank" rel="noopener noreferrer">$1</a>');
      if (/^#{1,4}\s/.test(line)) {
        closeList();
        const n = Math.min(4, line.match(/^#+/)[0].length + 2);
        out.push(`<h${n}>${html}</h${n}>`);
      } else if (/^[-*]\s/.test(line)) {
        if (!list) out.push('<ul>');
        list = true;
        out.push(`<li>${html}</li>`);
      } else if (/^>/.test(line)) {
        closeList();
        out.push(`<blockquote>${html}</blockquote>`);
      } else if (!line.trim()) {
        closeList();
      } else {
        closeList();
        out.push(`<p>${html}</p>`);
      }
    }
  });
  closeList();
  return out.join('');
}

// one paper, as it reads in the hand
export function paperHtml(p) {
  const by = `${p.author ? `${esc(p.author)} · ` : ''}${esc(p.where ?? '')}${p.printedAt ? ` · ${esc(when(p.printedAt))}` : ''}`;
  let inner;
  if (p.kind === 'code') inner = `<pre class="lib-print-code"><code>${highlightCode(p.body, p.lang === 'web' ? 'web' : 'js')}</code></pre>`;
  else if (p.kind === 'page') inner = `<div class="lib-print-page">${esc(p.body)}</div>${p.author ? `<p class="lib-print-sign">— ${esc(p.author)}</p>` : ''}`;
  else inner = `<div class="lib-print-md">${mdLite(String(p.body).replace(/^# [^\n]*\n+/, ""))}</div>`; // (its own first heading is the title, already at the head)
  return `<div class="lib-printed kind-${esc(p.kind)}">
    <div class="lib-print-head"><span class="lib-print-kind">${esc(kindLine(p))}</span><h3>${esc(p.title)}</h3><span class="lib-print-by">${by}</span></div>
    ${inner}
  </div>`;
}

function download(p) {
  const f = paperFile(p);
  const blob = new Blob([f.text], { type: `${f.type};charset=utf-8` });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = f.name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1500);
  return f.name;
}

// The stack: his papers listed on one side, the one picked read on the other.
// Draws into `el` (owned by the caller) and keeps its own clicks.
export function paperStack(el, { compact = false, selected = null, onSay = null } = {}) {
  let sel = selected;
  let renaming = false;
  let confirming = false;
  const say = (w) => onSay?.(w);

  function draw() {
    const list = [...papers()].reverse(); // newest first
    if (!list.length) {
      el.innerHTML = `<div class="lib-stack empty"><p class="sc-empty">No papers yet. Use a computer in the Library under the Falls: write something, press <b>Print</b>, and take your paper from the printer’s tray.</p></div>`;
      return;
    }
    if (!list.some((p) => p.id === sel)) sel = list[0].id;
    const p = list.find((x) => x.id === sel);
    const f = paperFile(p);
    el.innerHTML = `<div class="lib-stack${compact ? ' compact' : ''}">
      <ul class="lib-stack-list" aria-label="Your papers">${list
        .map(
          (x) => `<li><button class="lib-paper-item${x.id === sel ? ' on' : ''}" data-paper-open="${esc(x.id)}" aria-pressed="${x.id === sel}">
            <span class="lib-paper-icon kind-${esc(x.kind)}" aria-hidden="true"></span>
            <span class="lib-paper-title">${esc(x.title)}</span>
            <span class="lib-paper-meta">${esc(kindLine(x))} · ${esc(when(x.printedAt))}</span></button></li>`
        )
        .join('')}</ul>
      <article class="lib-paper-read" aria-label="${esc(p.title)}">
        <div class="lib-paper-tools">
          ${
            renaming
              ? `<input type="text" class="lib-rename" data-paper-rename value="${esc(p.title)}" maxlength="80" aria-label="A new title" /><button class="sc-btn primary" data-paper-act="rename-save">Save</button><button class="sc-btn quiet" data-paper-act="rename-cancel">Cancel</button>`
              : confirming
                ? `<span class="lib-confirm">Throw this paper away? It can’t be got back.</span><button class="sc-btn" data-paper-act="keep">Keep it</button><button class="sc-btn danger" data-paper-act="toss-yes">Throw it away</button>`
                : `<button class="sc-btn primary" data-paper-act="download" title="Save it on your own computer">Download .${esc(f.name.split(".").pop())}</button><button class="sc-btn" data-paper-act="rename">Rename</button><button class="sc-btn quiet" data-paper-act="toss">Throw away</button>`
          }
        </div>
        ${paperHtml(p)}
      </article>
    </div>`;
    if (renaming) {
      const inp = el.querySelector('[data-paper-rename]');
      inp.focus();
      inp.select();
      inp.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          act('rename-save');
        } else if (e.key === 'Escape') {
          e.preventDefault();
          e.stopPropagation(); // (Esc here is the rename's, not the sheet's)
          act('rename-cancel');
        }
      });
    }
  }

  function act(a) {
    const p = papers().find((x) => x.id === sel);
    if (!p) return draw();
    if (a === 'download') say(`Saved as ${download(p)} — it’s on your computer now.`);
    else if (a === 'rename') renaming = true;
    else if (a === 'rename-cancel') renaming = false;
    else if (a === 'rename-save') {
      const v = el.querySelector('[data-paper-rename]')?.value ?? '';
      if (renamePaper(p.id, v)) {
        renaming = false;
        say('Renamed.');
      } else return el.querySelector('[data-paper-rename]')?.focus();
    } else if (a === 'toss') confirming = true;
    else if (a === 'keep') confirming = false;
    else if (a === 'toss-yes') {
      removePaper(p.id);
      confirming = false;
      sel = null;
      say('Thrown away.');
    }
    draw();
    const focus = el.querySelector('[data-paper-act="keep"], [data-paper-act="download"]');
    if (focus && !renaming) focus.focus({ preventScroll: true });
  }

  el.addEventListener('click', (e) => {
    const o = e.target.closest('[data-paper-open]');
    if (o) {
      sel = o.dataset.paperOpen;
      renaming = confirming = false;
      draw();
      el.querySelector(`[data-paper-open="${CSS.escape(sel)}"]`)?.focus({ preventScroll: true });
      return;
    }
    const b = e.target.closest('[data-paper-act]');
    if (b) act(b.dataset.paperAct);
  });
  draw();
  return { refresh: draw, selected: () => sel };
}

export function openPapers({ id = null } = {}) {
  return new Promise((resolve) => {
    const count = papers().length;
    const root = mountSheet(
      `<header class="lib-head">
         <div class="lib-kicker">Carried with you</div>
         <h2>Your papers</h2>
         <p class="sc-sub">${count ? `${count} paper${count === 1 ? '' : 's'}, printed at the library. Download one to keep it on your own computer.` : 'Printed at the library’s computers.'}</p>
       </header>
       <div class="sc-body" data-stack></div>
       <div class="sc-foot"><span class="sc-left" data-said aria-live="polite"></span><button class="sc-btn primary" data-act="close">Close</button></div>`,
      { cls: 'lib-papers', label: 'Your papers' }
    );
    const said = root.querySelector('[data-said]');
    paperStack(root.querySelector('[data-stack]'), { selected: id, onSay: (w) => (said.textContent = w) });
    let cleanup = null;
    const close = () => {
      unmountSheet(root, cleanup);
      resolve();
    };
    root.querySelector('[data-act="close"]').addEventListener('click', close);
    cleanup = holdKeys(root, (e) => {
      if (e.key === 'Escape' && !typing(e.target)) {
        e.preventDefault();
        close();
      }
    });
    setTimeout(() => (root.querySelector('[data-paper-act="download"]') ?? root.querySelector('[data-act="close"]')).focus({ preventScroll: true }), 40);
  });
}

// how many of the library's sheets are open now (main.js may ask; the bench does)
export const librarySheetOpen = () => sheets > 0;
