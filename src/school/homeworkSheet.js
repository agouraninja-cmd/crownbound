import './school.css';
import './homework.css';
import { esc, rich } from './rich.js';
import { mountSheet, unmountSheet, holdKeys, openShelf, openStudy } from './library.js';
import { openNotebook } from './notebook.js';
import { homeworkSet, judgeItem, practicePool, drawPractice, weakLessons, numberWord, HOMEWORK_ITEMS, PRACTICE_QUESTIONS, PRACTICE_MIN } from './homework.js';
import { classById } from './catalogue.js';
import { loadLessons, loadAll, lessonsOf, lessonById, lessonCount, examOf, classOfLesson } from './lessons/index.js';
import { grade } from './study.js';
import { passMarkFor } from './progress.js';
import { chapterOf } from './books.js';
import { tutorOfClass } from './tutors.js';
import { canSpeak, speak, hush } from './voice.js';
import { homeworkOf, homeworkWaiting, recordHomework, lessonsDone, keepCard, studyProgress, practiceOf, recordPractice, testOf } from '../state/state.js';
import { todayStr } from '../state/dates.js';

// The in-game homework's sheets (The Tutors and the Quiet Rooms, 2026-12-13): a set of practice
// questions on a lesson heard (homework.js deals it), a practice test on a class, and a desk's
// chooser — each a sheet in the library's parchment (library.js mountSheet: the keys are its while it
// is open, and none reaches the game), each answering when it is closed. Nothing here pays anything.
//
//   openHomework({ lessonId, helper }) → Promise<{ done: true, right, of, first, missed, weak } | null>
//       the lesson's set, one question at a time (pips above; 1–4 pick, Enter checks a typed answer
//       or goes on, Esc leaves — a set left half done keeps no score). After each, the why; a problem's
//       hints one at a time and its worked solution after two wrong tries (a translation's answer the
//       same). At the end: how many right, recordHomework, the misses of the carrel's own cards (a check,
//       a word) back into its deck, and one thing to do next. null: left before the end.
//   openPractice({ classId, helper }) → Promise<{ right, of, passed, pass, weak, missed } | null>
//       a practice test, CONFIG.school.practice.questions of the class's heard lessons' questions
//       (never the final test's: homework.js), one try each and nothing told till it is handed in —
//       then the score, the real test's share to pass, the questions missed with their whys, and the
//       lessons to go over. recordPractice — NEVER the real test's record. null: left before the end.
//       (missed: the ids of the questions missed; weak: homework.js weakLessons, the lessons most missed —
//       for a tutor to make a plan from)
//   openDesk({ where }) → Promise<void>      where: 'carrel' | 'study' (a study room's table) | 'home' (student housing)
//       a chooser: the homework waiting · practice any lesson heard · study cards (openStudy) · the notebook
//   helper = { name, hint(item, given) → Promise<{ text } | { text: null, written }>, explain?(item) → Promise<…> }
//       a tutor's: given, each question offers "Ask <name> for a hint" (and a practice test's misses
//       "Ask <name> about it"); without one, the question's own hints and why alone.
//       hint's `given` is a COUNT: the hints he has had on this question (its own shown + the tutor's
//       asked). The item carries `typed`, his words in the box (a problem, a translation), or, in a
//       practice test's review, `chose`, the reply he chose. Written help (`written`, no `text`) never
//       shows the answer or counts a question missed: only "Show me how" does (see ask(), below).
//
// Hooks (the benches'): [data-hw] (the homework sheet), [data-practice], [data-desk] — and in each
// [data-hw-item] (the question in hand, its id; data-kind pick | solve | translate), [data-pick],
// [data-answer], [data-said], [data-hw-score], [data-act="begin|next|check|hint|show|ask|hear|close|read|again|explain"],
// [data-desk-act="homework|practice|study|notebook"], [data-desk-lesson].

const inline = (text) =>
  esc(text)
    .replace(/`([^`\n]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*\n]+)\*\*/g, '<b>$1</b>');
const prose = (text) => rich(text).replace(/^<p>|<\/p>$/g, '');
const typing = (t) => !!t && (t.tagName === 'TEXTAREA' || (t.tagName === 'INPUT' && !/^(button|submit|checkbox|radio)$/i.test(t.type)) || t.tagName === 'SELECT' || t.isContentEditable);

// "CS 101 · Variables" (a lesson not loaded: by its number)
export function lessonName(id) {
  const cid = classOfLesson(id);
  const c = classById(cid);
  const l = lessonById(id);
  if (l) return `${c?.code ?? ''} · ${l.title}`;
  const n = Number(String(id).slice(cid.length + 1));
  return c && n >= 1 ? `${c.code} · Lesson ${n}` : String(id);
}

const day = (ymd) => {
  const [y, m, d] = String(ymd ?? '').split('-').map(Number);
  const t = new Date(y, (m || 1) - 1, d || 1);
  return Number.isNaN(t.getTime()) ? '' : t.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
};

const cap = (w) => String(w).charAt(0).toUpperCase() + String(w).slice(1);

const CHEERS = ['That is how it sticks.', 'A few minutes of this beats an hour of rereading.', 'Good work. Coming back to it is the whole trick.'];

// ---------- a question on the page ----------

function contextHtml(item) {
  if (item.source === 'reading' && item.context) {
    return `<div class="hw-context"><span class="hw-context-head">In the lab · ${inline(item.context.title)}</span>${item.context.lines.map((l) => `<p>${inline(l)}</p>`).join('')}</div>`;
  }
  if (item.source === 'listen') {
    // (where the browser can speak: heard first, the words behind a button — it is a listening; where it
    // cannot, read: the question still stands)
    const voice = canSpeak();
    return `<div class="hw-context hw-hear"><span class="hw-context-head">${voice ? 'Listen' : 'You hear'}</span><p class="hw-aloud"${item.lang ? ` lang="${esc(item.lang)}"` : ''}${voice ? ' hidden' : ''}>“${inline(item.text)}”</p>${voice ? '<span class="hw-btns"><button class="sc-btn" data-act="hear">Hear it</button><button class="sc-btn quiet" data-act="words">Show the words</button></span>' : ''}</div>`;
  }
  return '';
}

function pickHtml(item) {
  const head =
    item.source === 'word'
      ? `<div class="hw-term">${inline(item.term)}</div>${item.say ? `<p class="hw-say">${esc(item.say)}</p>` : ''}<p class="lib-ask">What does it mean?</p>`
      : `${contextHtml(item)}<p class="lib-ask big">${inline(item.ask)}</p>`;
  return `<div class="lib-card check hw-item" data-hw-item="${esc(item.id)}" data-kind="pick">${head}
    <div class="lib-replies">${item.replies.map((r, k) => `<button class="lib-reply" data-pick="${k}"><span class="lib-reply-n">${k + 1}</span>${inline(r)}</button>`).join('')}</div>
    <p class="lib-why" data-said hidden></p>
    <div class="hw-help" data-help hidden></div></div>`;
}

// what a translation's box says of how it is judged: a strict one (lenient: false — a pinyin's tones, a word
// whose accent is its meaning) keeps its accents (answercheck.js plainSentence), and the box must not say otherwise
const typedLine = (item) =>
  item.translate?.lenient === false ? 'Write it as you would on paper. The accents count, but capitals don’t.' : 'Write it as you would on paper. Capitals and accents don’t count.';

function typedHtml(item) {
  const solve = item.kind === 'solve';
  return `<div class="lib-card hw-item hw-typed" data-hw-item="${esc(item.id)}" data-kind="${item.kind}">
    <div class="hw-kind">${solve ? 'A problem' : 'Translate'}</div>
    ${solve ? `<h3 class="hw-title">${inline(item.title)}</h3>` : ''}
    <div class="hw-prompt">${rich(item.ask)}</div>
    <div class="hw-row">
      <input type="text" data-answer autocomplete="off" spellcheck="false" aria-label="${solve ? 'Your answer' : 'Your translation'}" placeholder="${solve ? 'Your answer' : 'Your translation'}"${item.lang ? ` lang="${esc(item.lang)}"` : ''} />
      ${item.unit ? `<span class="hw-unit">${esc(item.unit)}</span>` : ''}
      <button class="sc-btn primary" data-act="check">Check</button>
    </div>
    <p class="hw-said" data-said aria-live="polite">${solve ? 'Work it out on paper first, then type your answer.' : typedLine(item)}</p>
    <ol class="hw-hints" data-hints></ol>
    <div class="hw-how" data-how hidden><b>${solve ? 'How it’s done:' : 'As it is written:'}</b> ${solve ? prose(item.solution) : `“${inline(item.solution)}”`}</div>
    <div class="hw-help" data-help hidden></div>
  </div>`;
}

// a listening's words, shown on asking
function showWords(root) {
  const p = root.querySelector('.hw-aloud');
  if (p) p.hidden = false;
  root.querySelector('[data-act="words"]')?.setAttribute('disabled', '');
}

const questionHtml = (item) => (item.kind === 'pick' ? pickHtml(item) : typedHtml(item));

// a pip a question: done (right or missed — or, in a practice test, only answered), the one in hand
function pipsHtml(total, results, at, { tell = true } = {}) {
  let h = '';
  for (let k = 0; k < total; k++) {
    const r = results[k];
    h += `<i class="${r ? (tell ? (r.ok ? 'ok' : 'miss') : 'done') : k === at ? 'on' : ''}"></i>`;
  }
  return h;
}

// ---------- the homework: a lesson's set ----------

export async function openHomework({ lessonId, helper = null, today = todayStr() } = {}) {
  if (!lessonId) return null;
  const classId = classOfLesson(lessonId);
  await loadLessons(classId);
  const lessons = lessonsOf(classId);
  if (!lessons.some((l) => l.id === lessonId)) return null;
  const c = classById(classId);
  const deal = () => homeworkSet(lessonId, { lessons, heard: lessonsDone(), exam: examOf(classId), tries: homeworkOf(lessonId)?.tries ?? 0 });
  if (!deal()?.items.length) return null;
  const canHelp = typeof helper?.hint === 'function';
  const lesson = lessonById(lessonId);

  return new Promise((resolve) => {
    const root = mountSheet(
      `<header class="lib-head">
         <div class="lib-kicker" data-kicker>Homework · ${esc(c?.code ?? '')}</div>
         <h2 data-title>${esc(lesson?.title ?? '')}</h2>
         <div class="lib-pips" data-pips hidden></div>
       </header>
       <div class="sc-body lib-study hw-body" data-body></div>
       <div class="sc-foot" data-foot></div>`,
      { cls: 'narrow lib-studying hw-sheet', label: 'Homework' }
    );
    const card = root.querySelector('.lib-sheet');
    card.dataset.hw = lessonId;
    const $ = (sel) => root.querySelector(sel);
    const body = $('[data-body]');
    const foot = $('[data-foot]');
    const kicker = $('[data-kicker]');
    const title = $('[data-title]');
    const pips = $('[data-pips]');

    let s = null; // the set in hand: { items, i, results, item, settled, tries, hints, shown }
    let last = null; // the last set finished: what is answered
    let cleanup = null;
    let after = null; // a chapter to read, once this sheet has closed
    let asking = 0; // the helper's answer in hand (a later one wins)
    const close = () => {
      hush();
      unmountSheet(root, cleanup);
      // (a sheet handed over to — a chapter to re-read — that fails still hands the keys back: the promise always resolves)
      if (after) Promise.resolve().then(after).catch((e) => console.warn('[homework] what came after would not open:', e)).then(() => resolve(last));
      else resolve(last);
    };
    const focus = (sel) => setTimeout(() => (root.querySelector(sel) ?? card).focus({ preventScroll: true }), 30);

    function intro() {
      const set = deal();
      const prior = homeworkOf(lessonId);
      const kinds = set.items.reduce((m, it) => ((m[it.source] = (m[it.source] ?? 0) + 1), m), {});
      const parts = [];
      const own = set.items.filter((it) => it.from === lessonId && it.source !== 'word' && it.kind === 'pick').length;
      if (own) parts.push(`${numberWord(own)} from this lesson`);
      if (kinds.solve) parts.push(kinds.solve === 1 ? 'a problem to work out' : `${numberWord(kinds.solve)} problems`);
      if (kinds.translate) parts.push(kinds.translate === 1 ? 'a sentence to translate' : `${numberWord(kinds.translate)} sentences to translate`);
      if (kinds.word) parts.push(kinds.word === 1 ? 'a word' : `${numberWord(kinds.word)} words`);
      const before = set.items.filter((it) => it.from !== lessonId).length;
      if (before) parts.push(before === 1 ? 'one from an earlier lesson' : `${numberWord(before)} from earlier lessons`);
      const list = parts.length > 2 ? `${parts.slice(0, -1).join(', ')}, and ${parts.at(-1)}` : parts.join(' and ');
      pips.hidden = true;
      kicker.textContent = `Homework · ${c?.code ?? ''}`;
      title.textContent = lesson?.title ?? '';
      body.innerHTML = `<p class="lib-lead">${esc(cap(numberWord(set.items.length)))} practice questions on this lesson${list ? `: ${esc(list)}` : ''}.</p>
        <p>It’s practice, not a test — nothing is paid and nothing is taken. Answering is what makes a lesson stick.</p>
        ${prior?.done ? `<p class="lib-hint">Done ${prior.tries > 1 ? `${prior.tries} times` : 'before'} · best ${prior.best} of ${prior.of}. These are new questions, or old ones in a new order.</p>` : prior ? `<p class="lib-hint">Given ${esc(day(prior.set))}.</p>` : ''}
        ${canHelp ? `<p class="lib-hint">${esc(helper.name)} is here if you get stuck.</p>` : ''}`;
      foot.innerHTML = `<span class="sc-left">Enter to begin · Esc to leave</span><button class="sc-btn quiet" data-act="close">Not now</button><button class="sc-btn primary" data-act="begin">Begin</button>`;
      s = null;
      focus('[data-act="begin"]');
    }

    function begin() {
      const set = deal();
      s = { items: set.items, i: 0, results: [] };
      show();
    }

    function drawPips() {
      pips.hidden = false;
      pips.innerHTML = pipsHtml(s.items.length, s.results, s.settled ? -1 : s.i);
    }

    function show() {
      const item = s.items[s.i];
      Object.assign(s, { item, settled: false, tries: 0, hints: 0, asked: 0, shown: false, lastTyped: null });
      asking++;
      hush();
      kicker.textContent = `Question ${s.i + 1} of ${s.items.length}${item.from !== lessonId ? ' · from an earlier lesson' : ''}`;
      title.textContent = item.source === 'word' ? 'A word' : item.kind === 'solve' ? 'Work it out' : item.kind === 'translate' ? 'Translate' : 'A question';
      drawPips();
      body.innerHTML = `<p class="lib-from">${esc(lessonName(item.from))}</p>${questionHtml(item)}`;
      const typed = item.kind !== 'pick';
      foot.innerHTML = `<span class="sc-left">${typed ? 'Enter checks your answer' : `Press 1–${item.replies.length} to answer`}</span>
        ${canHelp ? `<button class="sc-btn" data-act="ask">Ask ${esc(helper.name)} for a hint</button>` : ''}
        ${typed ? `<button class="sc-btn" data-act="hint"${item.hints?.length ? '' : ' disabled'}>Hint</button><button class="sc-btn" data-act="show">${item.kind === 'solve' ? 'Show me how' : 'Show the answer'}</button>` : ''}
        <button class="sc-btn quiet" data-act="close">Leave</button>
        <button class="sc-btn primary" data-act="next" disabled>${s.i + 1 < s.items.length ? 'Next' : 'Finish'}</button>`;
      focus(typed ? '[data-answer]' : '.lib-sheet'); // (not a reply: an Enter pressed at once must not answer)
    }

    // a question is settled once: right, or missed (a wrong pick; a typed one shown, or wrong twice)
    function settle(ok) {
      if (s.settled) return;
      s.settled = true;
      s.results.push({ item: s.item, ok, tries: s.tries, hints: s.hints, shown: s.shown });
      drawPips();
      const n = foot.querySelector('[data-act="next"]');
      n.disabled = false;
      foot.querySelector('.sc-left').textContent = s.i + 1 < s.items.length ? 'Enter for the next question' : 'Enter to finish';
    }

    function pick(k) {
      if (!s || s.settled || s.item.kind !== 'pick') return;
      const btn = body.querySelector(`[data-pick="${k}"]`);
      if (!btn || btn.disabled) return;
      const j = judgeItem(s.item, k);
      body.querySelectorAll('.lib-reply').forEach((b) => (b.disabled = true));
      btn.classList.add(j.ok ? 'right' : 'wrong');
      body.querySelector(`[data-pick="${s.item.right}"]`)?.classList.add('right');
      const said = body.querySelector('[data-said]');
      said.hidden = false;
      said.innerHTML = `<b>${j.ok ? 'Right!' : 'Not quite.'}</b> ${inline(s.item.why)}`;
      showWords(root); // (a listening: its words, now it is answered)
      s.tries = 1;
      settle(j.ok);
      focus('[data-act="next"]');
    }

    function check() {
      if (!s || s.item.kind === 'pick') return;
      const input = body.querySelector('[data-answer]');
      const said = body.querySelector('[data-said]');
      const j = judgeItem(s.item, input.value);
      // (shown, and nothing new typed: Enter goes on, as the foot says — the answer already checked is still in
      // the box after two wrong tries, so Enter on it again is "next", not the same wrong answer checked again)
      const typed = input.value.trim();
      if (s.settled && (j.empty || typed === s.lastTyped)) return next();
      if (j.empty) {
        said.textContent = j.said;
        said.className = 'hw-said';
        input.focus();
        return;
      }
      s.lastTyped = typed;
      s.tries++;
      if (j.ok) {
        said.textContent = s.shown ? `${j.said} You have it now — next time, without the help.` : j.said;
        said.className = 'hw-said right';
        input.disabled = true;
        settle(!s.shown);
        if (s.shown) {
          // (it was missed when the answer was shown; right now, and that's the point of practice)
          foot.querySelector('.sc-left').textContent = 'Enter for the next question';
        }
        focus('[data-act="next"]');
        return;
      }
      said.className = 'hw-said wrong';
      if (s.tries === 1 && !s.shown) said.textContent = s.item.kind === 'solve' ? 'Not quite. Check your work — or take a hint.' : 'Not quite. Look at it again — or take a hint.';
      else {
        if (!s.shown) showHow();
        said.textContent = s.item.kind === 'solve' ? 'Still not it. Here is how it’s done — read it through, then try once more or go on.' : 'Still not it. Here is how it is written — try it once more, or go on.';
      }
      input.select();
    }

    function hint() {
      if (!s || s.item.kind === 'pick') return;
      const list = s.item.hints ?? [];
      if (s.hints >= list.length) return;
      const li = document.createElement('li');
      li.innerHTML = prose(list[s.hints]);
      body.querySelector('[data-hints]').appendChild(li);
      s.hints++;
      if (s.hints >= list.length) foot.querySelector('[data-act="hint"]')?.setAttribute('disabled', '');
      body.querySelector('[data-answer]')?.focus();
    }

    function showHow() {
      if (!s || s.item.kind === 'pick' || s.shown) return;
      s.shown = true;
      body.querySelector('[data-how]').hidden = false;
      foot.querySelector('[data-act="show"]')?.setAttribute('disabled', '');
      settle(false);
    }

    // a tutor's hint (helper.hint): a word in his ear, never the answer and never the answer's place in the
    // score. `given` is how many hints he has had on this question — its own shown and the tutor's asked (the
    // tutors' hintFor reads it as that count). With the AI away her written help climbs the question's own
    // hints and then only points to "Show me how", so it never shows the answer or counts it missed: only that
    // button does. Her notes' next rung is then the set's own next hint, so it is listed with the others, as
    // the Hint button lists it (never shown twice). His words in the box go with the item (`typed`).
    async function ask() {
      if (!s || !canHelp) return;
      const box = body.querySelector('[data-help]');
      const item = s.item;
      const at = s.i;
      const given = s.hints + s.asked;
      const typed = item.kind === 'pick' ? null : body.querySelector('[data-answer]')?.value ?? '';
      const mine = ++asking;
      box.hidden = false;
      box.innerHTML = `<b>${esc(helper.name)}</b> <span class="hw-thinking">is thinking…</span>`;
      let r = null;
      try {
        r = await helper.hint(typed === null ? item : { ...item, typed }, given);
      } catch {
        r = null;
      }
      if (mine !== asking || !root.isConnected || !s || s.i !== at) return;
      // (no answer from the AI: her word that she can't look anything up, then her notes)
      const away = r && !r.text && r.said ? `${esc(r.said)} ` : '';
      if (!r?.text && item.kind !== 'pick' && s.hints < (item.hints?.length ?? 0)) {
        hint();
        box.innerHTML = `<b>${esc(helper.name)}:</b> ${away}It’s the next hint, just above.`;
        return;
      }
      if (r) s.asked++;
      const text = r?.text ?? r?.written ?? 'Read the question again slowly, and ask yourself what the lesson said about it.';
      box.innerHTML = `<b>${esc(helper.name)}:</b> ${away}${prose(text)}`;
    }

    function hear() {
      // (no voice of its language on this device: speak says so, and the words are shown instead)
      if (s?.item?.source === 'listen' && !speak(s.item.text, { lang: s.item.lang, woman: true })) showWords(root);
    }

    function next() {
      if (!s?.settled) return;
      s.i++;
      if (s.i >= s.items.length) return end();
      show();
    }

    function end() {
      hush();
      const results = s.results;
      const right = results.filter((r) => r.ok).length;
      const of = results.length;
      const missed = results.filter((r) => !r.ok);
      const rec = recordHomework(lessonId, { right, of, missed: missed.map((r) => r.item.id) });
      // what he missed of the carrel's own cards (a quick check, a word) comes back there soonest
      for (const r of missed) if (/^[cw]:/.test(r.item.id)) keepCard(r.item.id, grade(studyProgress()[r.item.id], false, today));
      last = { done: true, right, of, first: !!rec?.first, missed: missed.map((r) => r.item.id), weak: weakLessons(results.map((r) => ({ ok: r.ok, lesson: r.item.from }))) };
      pips.innerHTML = pipsHtml(of, results, -1);
      kicker.textContent = `Homework · ${c?.code ?? ''}`;
      title.textContent = right === of ? 'A clean sweep!' : right * 5 >= of * 4 ? 'Well done' : 'Finished';
      let tip = '';
      if (missed.length) {
        const weakest = weakLessons(results.map((r) => ({ ok: r.ok, lesson: r.item.from })))[0];
        const found = weakest ? chapterOf(weakest) : null;
        const tutor = helper ? null : tutorOfClass(classId);
        tip = `<div class="lib-next"><b>Next:</b> ${
          found ? `re-read <i>Chapter ${found.chapter.n}, “${esc(found.chapter.title)}”</i> of the ${esc(found.book.code)} book — ${missed.length > 1 ? 'most of what you missed is there' : 'what you missed is there'}.` : 'go back over the lesson in its book, on the library’s shelves.'
        }${helper ? ` Then ask ${esc(helper.name)} to go over it with you.` : tutor ? ` Or ask ${esc(tutor.name)}, the tutor for ${esc(c?.code ?? 'this class')}, in the Quiet Rooms off the library.` : ''}
          ${found ? `<div class="lib-write-row"><button class="sc-btn" data-act="read" data-lesson="${esc(weakest)}">Read it now</button></div>` : ''}</div>`;
      } else {
        tip = `<div class="lib-next"><b>Next:</b> you know this lesson. Come back to it in a few days — and when you’ve heard more of ${esc(c?.code ?? 'the class')}, a tutor in the Quiet Rooms can give you a practice test.</div>`;
      }
      const missedList = missed.length
        ? `<p class="lib-small">To look at again:</p><ul class="lib-missed">${missed
            .map((r) => `<li>${r.item.source === 'word' ? `<b>${inline(r.item.term)}</b> — ${esc(r.item.replies[r.item.right])}` : r.item.kind === 'pick' ? `${inline(r.item.ask)} <i>— ${inline(r.item.replies[r.item.right])}</i>` : `${inline(r.item.kind === 'solve' ? r.item.title : r.item.ask)} <i>— ${inline(String(r.item.kind === 'solve' ? `${r.item.solve.answer}${r.item.unit ? ` ${r.item.unit}` : ''}` : r.item.solution))}</i>`}</li>`)
            .join('')}</ul>`
        : '';
      body.innerHTML = `<p class="lib-score" data-hw-score><b>${right} of ${of}</b> right.</p>
        <p>${esc(CHEERS[(right + of + lessonId.length) % CHEERS.length])}${missed.some((r) => /^[cw]:/.test(r.item.id)) ? ' What you missed will come back sooner at a study carrel, too.' : ''}</p>
        ${rec?.of ? `<p class="lib-hint">Your best on this lesson: ${rec.best} of ${rec.of}.</p>` : ''}
        ${missedList}
        ${tip}`;
      foot.innerHTML = `<span class="sc-left">It counts for nothing but what you learn.</span><button class="sc-btn" data-act="again">Again, new questions</button><button class="sc-btn primary" data-act="close">Close</button>`;
      s = null;
      focus('[data-act="close"]');
    }

    root.addEventListener('click', (e) => {
      const p = e.target.closest('[data-pick]');
      if (p) return pick(Number(p.dataset.pick));
      const a = e.target.closest('[data-act]');
      if (!a || a.disabled) return;
      const act = a.dataset.act;
      if (act === 'close') close();
      else if (act === 'begin' || act === 'again') begin();
      else if (act === 'next') next();
      else if (act === 'check') check();
      else if (act === 'hint') hint();
      else if (act === 'show') showHow();
      else if (act === 'ask') ask();
      else if (act === 'hear') hear();
      else if (act === 'words') showWords(root);
      else if (act === 'read') {
        const id = a.dataset.lesson;
        after = () => openShelf(classOfLesson(id), { lesson: id });
        close();
      }
    });
    cleanup = holdKeys(root, (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
      const inBox = typing(e.target) && root.contains(e.target);
      if (e.key === 'Escape') {
        e.preventDefault();
        if (inBox) return e.target.blur(), card.focus({ preventScroll: true }); // (out of the box first: Esc again leaves)
        return close();
      }
      if (inBox) {
        if (e.key === 'Enter') {
          e.preventDefault(); // (not the button the focus moves to: the same Enter would press it)
          check();
        }
        return;
      }
      const onButton = e.target instanceof HTMLButtonElement && root.contains(e.target);
      if (!s) {
        if ((e.key === 'Enter' || e.key === ' ') && !onButton) {
          e.preventDefault();
          (root.querySelector('[data-act="begin"]') ?? root.querySelector('.sc-foot [data-act="close"]'))?.click();
        }
        return;
      }
      if (e.key === 'Enter' || e.key === ' ') {
        if (onButton) return;
        e.preventDefault();
        if (s.settled) next();
        else if (s.item.kind !== 'pick') body.querySelector('[data-answer]')?.focus();
      } else if (/^[1-9]$/.test(e.key) && s.item.kind === 'pick') {
        const k = Number(e.key);
        if (k <= s.item.replies.length) pick(k - 1);
      }
    });
    intro();
  });
}

// ---------- a practice test ----------

export async function openPractice({ classId, helper = null, rand = Math.random } = {}) {
  const c = classById(classId);
  if (!c) return null;
  await loadLessons(classId);
  const lessons = lessonsOf(classId);
  const heard = lessonsDone().filter((id) => classOfLesson(id) === classId);
  const pool = practicePool(classId, { lessons, heard, exam: examOf(classId) });
  const canExplain = typeof helper?.explain === 'function' || typeof helper?.hint === 'function';

  return new Promise((resolve) => {
    const root = mountSheet(
      `<header class="lib-head">
         <div class="lib-kicker" data-kicker>A practice test · ${esc(c.code)}</div>
         <h2 data-title>${esc(c.title)}</h2>
         <div class="lib-pips" data-pips hidden></div>
       </header>
       <div class="sc-body lib-study hw-body" data-body></div>
       <div class="sc-foot" data-foot></div>`,
      { cls: 'narrow lib-studying hw-sheet hw-practice', label: 'A practice test' }
    );
    const card = root.querySelector('.lib-sheet');
    card.dataset.practice = classId;
    const $ = (sel) => root.querySelector(sel);
    const body = $('[data-body]');
    const foot = $('[data-foot]');
    const kicker = $('[data-kicker]');
    const title = $('[data-title]');
    const pips = $('[data-pips]');
    let t = null; // the test in hand: { items, of, pass, i, chosen: [] }
    let last = null;
    let cleanup = null;
    let after = null;
    let asking = 0;
    const close = () => {
      hush();
      unmountSheet(root, cleanup);
      // (a sheet handed over to — a chapter to re-read — that fails still hands the keys back: the promise always resolves)
      if (after) Promise.resolve().then(after).catch((e) => console.warn('[homework] what came after would not open:', e)).then(() => resolve(last));
      else resolve(last);
    };
    const focus = (sel) => setTimeout(() => (root.querySelector(sel) ?? card).focus({ preventScroll: true }), 30);
    const questions = () => Math.min(PRACTICE_QUESTIONS(), pool.length);

    function recordLines() {
      const p = practiceOf(classId);
      const real = testOf(classId);
      const out = [];
      if (p) out.push(`Your best practice: ${p.best} of ${p.of}${p.tries > 1 ? ` (${p.tries} tries)` : ''}.`);
      out.push(real?.passed ? 'The real test: passed.' : real?.tries ? `The real test: best ${real.best} of ${real.of} so far.` : 'The real test: not taken yet.');
      return out;
    }

    function intro() {
      t = null;
      pips.hidden = true;
      kicker.textContent = `A practice test · ${c.code}`;
      title.textContent = c.title;
      if (pool.length < PRACTICE_MIN) {
        body.innerHTML = `<p class="lib-lead">${heard.length ? `You’ve heard ${numberWord(heard.length)} lesson${heard.length === 1 ? '' : 's'} of ${esc(c.code)} — not enough yet for a practice test.` : `You haven’t heard a lesson of ${esc(c.code)} yet.`}</p>
          <p>A practice test asks about the lessons you’ve heard. Hear a few more in class, then come back.</p>`;
        foot.innerHTML = `<button class="sc-btn primary" data-act="close">Close</button>`;
        return focus('[data-act="close"]');
      }
      const n = questions();
      const all = lessonCount(classId);
      body.innerHTML = `<p class="lib-lead">${esc(cap(numberWord(n)))} questions from the ${heard.length === all ? 'whole class' : `${numberWord(heard.length)} lesson${heard.length === 1 ? '' : 's'} you’ve heard`} — ${numberWord(passMarkFor(n))} right to pass, as in the real test.</p>
        <p>One try at each, and nothing is told until you hand it in. It counts for nothing: your record stays as it is, and the real test is still taken in class, at a desk of its room.</p>
        <p class="lib-hint">${recordLines().map(esc).join(' ')}</p>`;
      foot.innerHTML = `<span class="sc-left">Enter to begin · Esc to leave</span><button class="sc-btn quiet" data-act="close">Not now</button><button class="sc-btn primary" data-act="begin">Begin</button>`;
      focus('[data-act="begin"]');
    }

    function begin() {
      const d = drawPractice(pool, { questions: questions(), rng: rand });
      t = { items: d.items, of: d.of, pass: d.pass, i: 0, chosen: [] };
      show();
    }

    function show() {
      const item = { ...t.items[t.i], kind: 'pick' };
      hush();
      kicker.textContent = `Question ${t.i + 1} of ${t.of}`;
      title.textContent = 'A practice test';
      pips.hidden = false;
      pips.innerHTML = pipsHtml(t.of, t.chosen.map(() => ({ ok: true })), t.i, { tell: false });
      body.innerHTML = `<p class="lib-from">${esc(lessonName(item.lesson))}</p>${pickHtml(item)}`;
      foot.innerHTML = `<span class="sc-left">Press 1–${item.replies.length} to choose · Enter to go on</span><button class="sc-btn quiet" data-act="close">Leave</button><button class="sc-btn primary" data-act="next" disabled>${t.i + 1 < t.of ? 'Next' : 'Hand it in'}</button>`;
      focus('.lib-sheet');
    }

    function choose(k) {
      if (!t || t.i >= t.of) return;
      const btn = body.querySelector(`[data-pick="${k}"]`);
      if (!btn) return;
      body.querySelectorAll('.lib-reply').forEach((b) => b.classList.toggle('chosen', b === btn));
      t.pick = k;
      foot.querySelector('[data-act="next"]').disabled = false;
    }

    function next() {
      if (!t || t.pick === undefined) return;
      t.chosen.push(t.pick);
      t.pick = undefined;
      t.i++;
      if (t.i >= t.of) return end();
      show();
    }

    function end() {
      hush();
      const results = t.items.map((it, k) => ({ item: it, ok: t.chosen[k] === it.right, chose: t.chosen[k], lesson: it.lesson }));
      const right = results.filter((r) => r.ok).length;
      const rec = recordPractice(classId, { right, of: t.of });
      const passed = right >= t.pass;
      const weak = weakLessons(results);
      last = { right, of: t.of, passed, pass: t.pass, weak, missed: results.filter((r) => !r.ok).map((r) => r.item.id) };
      pips.innerHTML = pipsHtml(t.of, results, -1);
      kicker.textContent = `A practice test · ${c.code}`;
      title.textContent = right === t.of ? 'Every one right!' : passed ? 'You would have passed' : 'Not yet';
      const missed = results.filter((r) => !r.ok);
      const goOver = weak.length
        ? `<div class="lib-next"><b>Go over these first:</b><div class="hw-weak">${weak
            .slice(0, 4)
            .map((id) => `<button class="sc-btn" data-act="read" data-lesson="${esc(id)}">${esc(lessonName(id))} <span class="hw-n">${missed.filter((r) => r.lesson === id).length} missed</span></button>`)
            .join('')}</div>${helper ? `<p class="lib-small">Or ask ${esc(helper.name)} to go over them with you.</p>` : ''}</div>`
        : `<div class="lib-next"><b>Next:</b> you know what you’ve heard. When you’ve heard every lesson, the real test is waiting in class.</div>`;
      const review = missed.length
        ? `<p class="lib-small">The ones you missed:</p><ol class="hw-review">${missed
            .map((r) => {
              const k = results.indexOf(r);
              return `<li data-review="${k}"><p class="hw-q">${inline(r.item.ask)}</p>
                <p><span class="hw-no">${inline(r.item.replies[r.chose])}</span> → <b>${inline(r.item.replies[r.item.right])}</b></p>
                <p class="hw-whyline">${inline(r.item.why)}</p>
                <p class="lib-small">${esc(lessonName(r.lesson))}</p>
                ${canExplain ? `<button class="sc-btn" data-act="explain" data-k="${k}">Ask ${esc(helper.name)} about it</button><div class="hw-help" data-help="${k}" hidden></div>` : ''}</li>`;
            })
            .join('')}</ol>`
        : '';
      body.innerHTML = `<p class="lib-score" data-hw-score><b>${right} of ${t.of}</b> right — ${passed ? `that would pass (${t.pass} to pass).` : `${t.pass} would pass.`}</p>
        <p class="lib-hint">Your best practice: ${rec?.best ?? right} of ${rec?.of ?? t.of}${(rec?.tries ?? 1) > 1 ? ` (${rec.tries} tries)` : ''}. Nothing else changed: your record for the real test is as it was.</p>
        ${goOver}
        ${review}`;
      foot.innerHTML = `<span class="sc-left">${passed ? 'You’re ready for the real one when the lessons are heard.' : 'Go over the lessons, then try another.'}</span><button class="sc-btn" data-act="again">Another practice test</button><button class="sc-btn primary" data-act="close">Close</button>`;
      t = { done: true, results };
      focus('[data-act="close"]');
    }

    async function explain(k) {
      const r = t?.results?.[k];
      if (!r || !canExplain) return;
      const box = body.querySelector(`[data-help="${k}"]`);
      // (each question's box its own: a second question asked about meanwhile leaves the first's answer to come;
      // only the same box asked again drops the older answer)
      const mine = String(++asking);
      box.dataset.ask = mine;
      box.hidden = false;
      box.innerHTML = `<b>${esc(helper.name)}</b> <span class="hw-thinking">is thinking…</span>`;
      let out = null;
      const item = { ...r.item, kind: 'pick', from: r.lesson };
      try {
        out = await (typeof helper.explain === 'function' ? helper.explain(item) : helper.hint({ ...item, chose: r.item.replies[r.chose] }, 0)); // (given: no hints had — a count, as in a set)
      } catch {
        out = null;
      }
      if (box.dataset.ask !== mine || !box.isConnected) return;
      // (no answer from the AI: her word that she can't look anything up, then her notes)
      const away = !out?.text && out?.said ? `${esc(out.said)} ` : '';
      box.innerHTML = `<b>${esc(helper.name)}:</b> ${away}${prose(out?.text ?? out?.written ?? r.item.why)}`;
    }

    root.addEventListener('click', (e) => {
      const p = e.target.closest('[data-pick]');
      if (p) return choose(Number(p.dataset.pick));
      const a = e.target.closest('[data-act]');
      if (!a || a.disabled) return;
      const act = a.dataset.act;
      if (act === 'close') close();
      else if (act === 'begin' || act === 'again') begin();
      else if (act === 'next') next();
      else if (act === 'hear') {
        const it = t?.items?.[t.i];
        if (it?.text && !speak(it.text, { lang: it.lang, woman: true })) showWords(root); // (no voice for it here: read it)
      } else if (act === 'words') showWords(root);
      else if (act === 'explain') explain(Number(a.dataset.k));
      else if (act === 'read') {
        const id = a.dataset.lesson;
        after = () => openShelf(classOfLesson(id), { lesson: id });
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
      if (!t || t.done) {
        if ((e.key === 'Enter' || e.key === ' ') && !onButton) {
          e.preventDefault();
          (root.querySelector('[data-act="begin"]') ?? root.querySelector('.sc-foot [data-act="close"]'))?.click();
        }
        return;
      }
      if (e.key === 'Enter' || e.key === ' ') {
        const reply = onButton && e.target.matches('.lib-reply') ? Number(e.target.dataset.pick) : null;
        if (onButton && reply === null) return; // (a button of the foot: as a button does)
        e.preventDefault();
        if (reply !== null && reply !== t.pick) choose(reply); // (a reply focused: chosen — and Enter again goes on)
        else next();
      } else if (/^[1-9]$/.test(e.key)) {
        const k = Number(e.key);
        if (k <= (t.items[t.i]?.replies.length ?? 0)) choose(k - 1);
      }
    });
    intro();
  });
}

// ---------- a desk: what to work on ----------

// the lessons heard, newest first, by class: for "practice any lesson you've heard"
export function heardLessonsHtml(attr = 'data-desk-lesson') {
  const done = [...lessonsDone()].reverse();
  if (!done.length) return '';
  const byClass = new Map();
  for (const id of done) {
    const cid = classOfLesson(id);
    if (!byClass.has(cid)) byClass.set(cid, []);
    byClass.get(cid).push(id);
  }
  return `<select ${attr} aria-label="A lesson you’ve heard">${[...byClass]
    .map(([cid, ids]) => `<optgroup label="${esc(classById(cid)?.code ?? cid)}">${ids.map((id) => `<option value="${esc(id)}">${esc(lessonName(id))}</option>`).join('')}</optgroup>`)
    .join('')}</select>`;
}

export async function openDesk({ where = 'carrel' } = {}) {
  const done = lessonsDone();
  await loadAll([...done, ...homeworkWaiting()].map(classOfLesson)); // (the lessons' names: heard, and the sets waiting)
  return new Promise((resolve) => {
    const root = mountSheet(
      `<header class="lib-head">
         <div class="lib-kicker">${where === 'home' ? 'Your room' : where === 'study' ? 'A study room' : 'A study carrel'}</div>
         <h2>What shall we work on?</h2>
         <p class="sc-sub">${where === 'home' ? 'Study at home overlooking the gardens.' : where === 'study' ? 'Your own quiet room, and the board on the wall yours to write on.' : 'A quiet desk in the library.'}</p>
       </header>
       <div class="sc-body hw-desk" data-body></div>
       <div class="sc-foot"><span class="sc-left">Esc to leave</span><button class="sc-btn primary" data-act="close">Close</button></div>`,
      { cls: 'narrow hw-sheet', label: 'What to work on' }
    );
    const card = root.querySelector('.lib-sheet');
    card.dataset.desk = where;
    const body = root.querySelector('[data-body]');
    let cleanup = null;
    let busy = false;
    const close = () => {
      if (busy) return;
      unmountSheet(root, cleanup);
      resolve();
    };

    function draw() {
      const waiting = homeworkWaiting();
      const heard = lessonsDone();
      body.innerHTML = `<section class="hw-desk-sec" data-desk-homework>
          <h3>Homework${waiting.length ? ` <span class="hw-count">${waiting.length} waiting</span>` : ''}</h3>
          ${
            waiting.length
              ? `<ul class="hw-list">${waiting
                  .slice(0, 6)
                  .map((id) => `<li><span class="hw-list-name">${esc(lessonName(id))}<i>given ${esc(day(homeworkOf(id)?.set))}</i></span><button class="sc-btn primary" data-desk-act="homework" data-lesson="${esc(id)}">Start</button></li>`)
                  .join('')}</ul>${waiting.length > 6 ? `<p class="lib-small">…and ${waiting.length - 6} more in your notebook.</p>` : ''}`
              : `<p class="sc-empty">No homework waiting. Every lesson you hear to the end leaves ${numberWord(HOMEWORK_ITEMS())} practice questions on it.</p>`
          }
        </section>
        <section class="hw-desk-sec">
          <h3>Practice a lesson</h3>
          ${heard.length ? `<div class="hw-pick-row">${heardLessonsHtml()}<button class="sc-btn" data-desk-act="practice">Practice it</button></div>` : '<p class="sc-empty">Hear a lesson to the end first, and you can practice it here.</p>'}
        </section>
        <section class="hw-desk-sec">
          <h3>Study cards</h3>
          <div class="hw-pick-row"><span>A few quick cards from what you’ve heard — what you missed comes back sooner.</span><button class="sc-btn" data-desk-act="study">Quick study</button></div>
        </section>
        <section class="hw-desk-sec">
          <h3>Your notebook</h3>
          <div class="hw-pick-row"><span>Your notes, the words you’ve learned, your questions and your homework.</span><button class="sc-btn" data-desk-act="notebook">Open it</button></div>
        </section>`;
    }

    // another sheet laid over this one: this one out of sight (and deaf) until it is closed
    async function handOver(open) {
      busy = true;
      root.hidden = true;
      try {
        await open();
      } finally {
        busy = false;
        root.hidden = false;
        draw();
        setTimeout(() => (root.querySelector('[data-desk-act]') ?? card).focus({ preventScroll: true }), 30);
      }
    }

    root.addEventListener('click', (e) => {
      if (busy) return;
      if (e.target.closest('[data-act="close"]')) return close();
      const a = e.target.closest('[data-desk-act]');
      if (!a) return;
      const act = a.dataset.deskAct;
      if (act === 'homework') handOver(() => openHomework({ lessonId: a.dataset.lesson }));
      else if (act === 'practice') {
        const id = body.querySelector('[data-desk-lesson]')?.value;
        if (id) handOver(() => openHomework({ lessonId: id }));
      } else if (act === 'study') handOver(() => openStudy());
      else if (act === 'notebook') handOver(() => openNotebook({ tab: 'homework' }));
    });
    cleanup = holdKeys(root, (e) => {
      if (busy || e.repeat) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        if (typing(e.target) && root.contains(e.target)) return card.focus({ preventScroll: true });
        close();
      }
    });
    draw();
    setTimeout(() => (root.querySelector('[data-desk-act]') ?? card).focus({ preventScroll: true }), 40);
  });
}
