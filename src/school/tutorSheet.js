import './school.css';
import './tutor.css';
import { esc, rich } from './rich.js';
import { highlightCode } from './computer.js';
import { SCHOOL } from './session.js';
import { classById } from './catalogue.js';
import { classProgress, drawTest, passMarkFor } from './progress.js';
import { lessonsOf, lessonById, loadLessons, examOf, lessonIds, classOfLesson, firstUnitLength, unitOf, UNITS } from './lessons/index.js';
import { TUTORS, tutorById, tutorOfClass } from './tutors.js';
import { hisClasses, sendTo } from './tutorTalk.js';
import { voiceSupported, listen } from './voice.js';
import { askTutor, explainAgain, hintFor, prepPlan, NO_TUTOR, tutorReady, profOf, partsOf, planFrom, stepsOf } from '../ai/tutor.js';
import { aiReady } from '../ai/line.js';
import { CONFIG } from '../state/config.js';
import {
  school, lessonsDone, testOf, practiceOf, homeworkOf, homeworkAll, homeworkWaiting, keepQuestion, studyProgress, dailyDeeds, deedsOn,
} from '../state/state.js';
import { todayStr } from '../state/dates.js';

// A tutor's sheet (The Tutors and the Quiet Rooms, 2026-12-13): opened by
// main.js once the talk (tutorTalk.js) has said what to work on. Three tabs, a
// class and a lesson chosen at the top, and the tutor's own question panel at
// the side — EMBEDDED in the sheet (the classroom's #sc-ask would hide under it).
//
//   openTutor({ tutorId, mode = 'lesson' | 'test' | 'homework', classId, lessonId }) → Promise<void>
//       resolves when the sheet is shut (Esc, or Close)
//
//   Lesson    the lesson gone over: its goals, its boards (with what was said at
//             each), its worked problems (answers behind a fold), its words and
//             recap — "Say that another way" on every part (the AI, or the
//             lesson's own words); and "Quiz me": five of the lesson's own
//             quick questions, each with its why (never the final test's)
//   Test      his record for the class (lessons heard, the real test's best, the
//             practice tests' best), "Take a practice test" (homeworkSheet.js
//             openPractice — never recorded as the test), then what to go over
//   Homework  the in-game practice sets waiting for this class (homeworkSheet.js
//             openHomework, the tutor's hints at hand) and the lessons' real-life
//             homework, a step at a time — first the deeds on his journal today
//   Ask       a question about the lesson in hand: typed, or said holding V (in
//             the empty box, or anywhere in the sheet but a text box; a V tapped
//             and let go at once in the empty box is the letter v). Every answer
//             goes into his notebook's Questions tab (keepQuestion).
//
// Fully useful with the AI away: every answer, explanation, hint and plan
// that cannot be had comes from the lesson's own words, and the sheet says so.
// Nothing of it pays anything (no XP, coins, stamina, streak or history line),
// and nothing of it is recorded as the class's test.
//
// Hooks: [data-tutor] root (its data-tutor-id), [data-tutor-tab="lesson|test|homework"],
// [data-tutor-class], [data-tutor-lesson], [data-tutor-pane], [data-part="<id>"],
// [data-again="<part>"] / [data-again-out="<part>"], [data-act="quiz|quiz-next|quiz-again|
// practice|plan|close"], [data-quiz-pick], [data-tutor-plan], [data-tutor-record],
// [data-tutor-hw="<lesson>"], [data-hw-step="<lesson>"], [data-hw-help="<lesson>"],
// [data-tutor-journal], [data-tutor-q], [data-tutor-send], [data-tutor-log] (.sc-q / .sc-a,
// .sc-cost), [data-tutor-heard], [data-tutor-mic], [data-tutor-away], [data-tutor-said],
// and the sheet's data-handed="practice:<class>" | "homework:<lesson>" (what was last handed on).

const TAP_MS = 260; // V let go sooner than this, in the empty box: a letter typed, not a question said
const QUIZ = 5;
const sheetGate = () => import('./homeworkSheet.js'); // the homework builder's sheets, fetched when first wanted

const typing = (t) => !!t && (t.tagName === 'TEXTAREA' || (t.tagName === 'INPUT' && !/^(button|submit|checkbox|radio)$/i.test(t.type)) || t.isContentEditable);
const inline = (text) =>
  esc(text)
    .replace(/`([^`\n]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*\n]+)\*\*/g, '<b>$1</b>');
const codeBlock = (code, lang = 'js') => `<pre class="lib-code"><code>${highlightCode(String(code ?? '').replace(/\n+$/, ''), lang)}</code></pre>`;
const centsWords = (c) => (c < 0.1 ? 'under a tenth of a cent' : `${c.toFixed(2)}¢`);
const lessonN = (id) => Number(String(id ?? '').split('-').pop()) || 0;
const dayWords = (iso) => {
  try {
    return new Date(`${iso}T12:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  } catch {
    return iso;
  }
};
const norm = (s) => String(s ?? '').toLowerCase().replace(/\s+/g, ' ').trim();

// ---------- the sheet (the library's conventions: library.js mountSheet / holdKeys) ----------

function mountSheet(html, { cls = '', label = '' } = {}) {
  const root = document.createElement('div');
  root.className = 'sc-overlay lib-overlay tut-overlay';
  root.innerHTML = `<div class="sc-card sc-sheet lib-sheet tut-sheet ${cls}" role="dialog" aria-modal="true" aria-label="${esc(label)}" tabindex="-1">${html}</div>`;
  root.addEventListener('keydown', (e) => e.stopPropagation());
  root.addEventListener('keyup', (e) => e.stopPropagation());
  for (const ev of ['wheel', 'pointerdown', 'pointerup', 'mousedown', 'mouseup', 'click', 'dblclick', 'contextmenu']) root.addEventListener(ev, (e) => e.stopPropagation());
  document.body.appendChild(root);
  document.body.classList.add('talk-held');
  SCHOOL.sheet = true;
  try {
    document.exitPointerLock?.();
  } catch {}
  return root;
}

function unmountSheet(root, cleanup) {
  cleanup?.();
  root.remove();
  if (!document.querySelector('.sc-overlay, .slate-root, [data-slate-root]')) {
    SCHOOL.sheet = false;
    if (!document.getElementById('sc-ask')) document.body.classList.remove('talk-held');
  }
}

// the topmost of the school's screens is the one whose keys these are (a homework sheet laid over this one takes them)
const topmost = (root) => {
  const all = document.querySelectorAll('.sc-overlay, .slate-root, [data-slate-root]');
  return all[all.length - 1] === root;
};

// keydown and keyup for the sheet: its own while focus is inside it, and a key that lands on the bare page
function holdKeys(root, onKey) {
  const mine = (e) => topmost(root) && onKey(e);
  root.addEventListener('keydown', mine);
  root.addEventListener('keyup', mine);
  const strays = (e) => {
    if (root.contains(e.target)) return;
    const t = e.target;
    if (t === document.body || t === document.documentElement || t === document || t === window) {
      if (!topmost(root)) return;
      e.stopPropagation();
      onKey(e);
    }
  };
  window.addEventListener('keydown', strays, true);
  window.addEventListener('keyup', strays, true);
  return () => {
    window.removeEventListener('keydown', strays, true);
    window.removeEventListener('keyup', strays, true);
  };
}

// ---------- what a class and a lesson give ----------

// his classes for this tutor (those he has heard first, then his plan), with the one asked for
function classesFor(T, classId) {
  const { heard, plan } = hisClasses();
  const list = [...heard, ...plan].filter((id) => tutorOfClass(id)?.id === T.id);
  if (classId && classById(classId) && !list.includes(classId)) list.unshift(classId);
  return list;
}

// the first 26 classes have no EXAM: their test is drawn from their checks (lessonLoader.js examFromChecks)
const hasOwnExam = (classId) => firstUnitLength(classId) === 4;

// five quick questions from the lesson's own checks (then its lab readings, its listenings, its words) —
// never one the final test asks
export function quizPool(lesson, classId) {
  if (!lesson) return [];
  const exam = new Set(hasOwnExam(classId) ? examOf(classId).map((q) => norm(q.ask)) : []);
  const items = [];
  const push = (q) => q.replies?.length >= 2 && Number.isInteger(q.right) && !exam.has(norm(q.ask)) && !items.some((x) => norm(x.ask) === norm(q.ask)) && items.push(q);
  for (const s of lesson.steps ?? []) if (s.check) push({ ask: s.check.ask, replies: [...s.check.replies], right: s.check.right, why: s.check.why });
  if (items.length < QUIZ) for (const s of lesson.steps ?? []) for (const st of s.lab?.steps ?? []) if (st.ask) push({ ask: st.ask, replies: [...st.replies], right: st.right, why: st.why ?? '' });
  if (items.length < QUIZ) for (const s of lesson.steps ?? []) if (s.listen) push({ ask: `“${s.listen.text}” — ${s.listen.ask}`, replies: [...s.listen.replies], right: s.listen.right, why: s.listen.why ?? '' });
  if (items.length < QUIZ) {
    // a word: its meaning among the others' (this lesson's words, then the class's)
    const own = lesson.words ?? [];
    const more = lessonsOf(classId).flatMap((l) => l.words ?? []);
    for (const w of own) {
      if (items.length >= QUIZ) break;
      const others = [...own, ...more].filter((x) => norm(x.means) !== norm(w.means) && norm(x.term) !== norm(w.term));
      const wrong = [...new Map(others.map((x) => [norm(x.means), x.means])).values()].slice(0, 3);
      if (wrong.length < 2) continue;
      push({ ask: `What does “${w.term}” mean?`, replies: [w.means, ...wrong], right: 0, why: `${w.term}: ${w.means}` });
    }
  }
  return items;
}

// his record for a class, as tutor.js planFrom / prepPlan want it
function recordOf(classId, last = null) {
  const book = school();
  const cards = studyProgress();
  const lessons = lessonsOf(classId).map((l) => {
    const misses = Object.entries(cards)
      .filter(([id]) => id.startsWith(`c:${l.id}:`))
      .reduce((n, [, c]) => n + (c?.miss ?? 0), 0);
    const hw = homeworkOf(l.id);
    return {
      id: l.id,
      n: lessonN(l.id),
      title: l.title,
      recap: l.recap,
      heard: !!book?.done?.[l.id],
      checks: book?.checks?.[l.id] ?? null,
      homework: hw?.of ? { best: hw.best, of: hw.of } : null,
      misses,
    };
  });
  const t = testOf(classId);
  const p = practiceOf(classId);
  return {
    lessons,
    test: t ? { passed: !!t.passed, best: t.best ?? 0, of: t.of ?? CONFIG.school.test.questions, tries: t.tries ?? 0 } : null,
    practice: p ? { best: p.best, of: p.of, tries: p.tries } : null,
    last,
    pass: passMarkFor(CONFIG.school.practice?.questions ?? CONFIG.school.test.questions),
  };
}

// a homework or practice item's lesson: its `from` (a lesson id), its id ('c:<lesson>:<hash>'), or none
function lessonOfItem(item) {
  for (const k of [item?.from, item?.lessonId, item?.lesson]) if (typeof k === 'string' && lessonById(k)) return lessonById(k);
  const m = String(item?.id ?? '').match(/^[a-z]:([a-z0-9]+-\d+):/);
  return m ? lessonById(m[1]) : null;
}

// a homework or practice item as a part to say another way
function partOfItem(item) {
  if (item?.kind === 'solve' || item?.solve) {
    const v = item.solve ?? item;
    return { kind: 'solve', title: v.title ?? item.ask ?? 'The problem', prompt: v.prompt ?? item.ask ?? '', answer: v.answer, unit: v.unit, hints: v.hints ?? item.hints ?? [], solution: v.solution ?? item.solution ?? '' };
  }
  if (item?.replies?.length) return { kind: 'pick', ask: item.ask, replies: item.replies, right: item.right, why: item.why };
  return { ...item, kind: item?.kind ?? 'item' };
}

// the real-life homework of a lesson, matched against a deed's words on his journal
const sameDeed = (a, b) => norm(a).replace(/[.!]+$/, '') === norm(b).replace(/[.!]+$/, '');
function journalHomework(classId) {
  const today = todayStr();
  const tomorrow = (() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return todayStr(d);
  })();
  const out = [];
  const heard = lessonsOf(classId).filter((l) => lessonsDone().includes(l.id) && l.homework?.deed);
  for (const [day, deeds] of [
    [today, dailyDeeds()],
    [tomorrow, deedsOn(tomorrow)],
  ]) {
    for (const d of deeds ?? []) {
      const l = heard.find((x) => sameDeed(x.homework.deed, d.text));
      if (l && !out.some((o) => o.lesson.id === l.id)) out.push({ lesson: l, deed: d, day: day === today ? 'today' : 'tomorrow' });
    }
  }
  return out;
}

// ---------- the sheet ----------

let open = null; // the tutor's sheet in hand: { close }
export const tutorSheetOpen = () => open !== null;

export async function openTutor({ tutorId, mode = 'lesson', classId = null, lessonId = null } = {}) {
  if (open) return;
  const T = tutorById(tutorId) ?? TUTORS[0];
  const classes = classesFor(T, classId);
  let cid = classId && classById(classId) ? classId : classes[0] ?? null;
  if (cid) await loadLessons(cid);
  const st = {
    tab: ['lesson', 'test', 'homework'].includes(mode) ? mode : 'lesson',
    cid,
    lid: lessonId && classOfLesson(lessonId) === cid && lessonById(lessonId) ? lessonId : null,
    quiz: null, // { items, at, right, picked }
    steps: {}, // the real-life homework's steps shown: { lessonId: n }
    helped: {}, // its hints given: { lessonId: n }
    last: null, // the practice test just handed in
    plan: null, // the plan said: { html }
    asked: [], // this sitting's questions: [{ lesson, q, a, ai }]
    busy: false,
    closed: false,
  };
  const lessonsHere = () => lessonsOf(st.cid);
  if (!st.lid && st.cid) {
    const done = new Set(lessonsDone());
    const ids = lessonIds(st.cid);
    st.lid = [...ids].reverse().find((id) => done.has(id)) ?? ids[0] ?? null;
  }
  const cls = () => classById(st.cid);
  const prof = () => profOf(cls());
  const lesson = () => lessonById(st.lid);

  return new Promise((resolve) => {
    const root = mountSheet(
      `<header class="lib-head tut-head">
         <div class="lib-kicker">A tutor · ${esc(T.name)}</div>
         <h2 data-tutor-title></h2>
         <p class="sc-sub" data-tutor-sub></p>
         <div class="tut-pick">
           <label>Class <select data-tutor-class aria-label="Class"></select></label>
           <label data-lesson-pick>Lesson <select data-tutor-lesson aria-label="Lesson"></select></label>
         </div>
         <div class="sc-tabs tut-tabs" role="tablist">
           <button data-tutor-tab="lesson" role="tab">Go over a lesson</button>
           <button data-tutor-tab="test" role="tab">Get ready for the test</button>
           <button data-tutor-tab="homework" role="tab">Homework</button>
         </div>
       </header>
       <div class="tut-main">
         <div class="sc-body tut-pane" data-tutor-pane></div>
         <aside class="tut-ask" data-tutor-askpanel aria-label="Ask ${esc(T.short)}">
           <h3>Ask ${esc(T.short)}</h3>
           <p class="tut-ask-hint">Anything about the lesson — no question is too small. ${voiceSupported() ? 'Hold <b>V</b> (or the button) and speak, or type.' : 'Type it below.'}</p>
           <p class="tut-away" data-tutor-away hidden></p>
           <div class="tut-log" data-tutor-log aria-live="polite"></div>
           <div class="sc-heard" data-tutor-heard></div>
           <div class="tut-ask-row">
             <input type="text" data-tutor-q maxlength="600" placeholder="Type your question…" aria-label="Your question" />
             <button class="sc-btn primary" data-tutor-send>Ask</button>
           </div>
           ${voiceSupported() ? '<div class="tut-ask-foot"><button class="sc-btn sc-mic" data-tutor-mic>Hold to talk <kbd>V</kbd></button></div>' : ''}
         </aside>
       </div>
       <div class="sc-foot"><span class="sc-left" data-tutor-said></span><button class="sc-btn primary" data-act="close">Close <kbd>Esc</kbd></button></div>`,
      { cls: 'tut-book', label: `${T.name}, a tutor` }
    );
    root.dataset.tutor = '';
    root.dataset.tutorId = T.id;
    const sheet = root.querySelector('.tut-sheet');
    const $ = (sel) => root.querySelector(sel);
    const pane = $('[data-tutor-pane]');
    const logEl = $('[data-tutor-log]');
    const input = $('[data-tutor-q]');
    const heardEl = $('[data-tutor-heard]');
    let saidTimer = 0;
    const tell = (text) => {
      const el = $('[data-tutor-said]');
      el.textContent = text;
      clearTimeout(saidTimer);
      saidTimer = setTimeout(() => (el.textContent = ''), 6000);
    };

    // ---------- the head ----------
    function head() {
      const c = cls();
      $('[data-tutor-title]').textContent = c ? `${c.code} · ${c.title}` : `${T.short}’s table`;
      const p = c ? classProgress(school(), c.id) : null;
      $('[data-tutor-sub]').textContent = c ? `${prof()?.name ?? 'Its professor'}’s class · ${p.word}` : `${T.short} tutors ${T.field}.`;
      const sel = $('[data-tutor-class]');
      sel.innerHTML = classes.map((id) => `<option value="${esc(id)}"${id === st.cid ? ' selected' : ''}>${esc(`${classById(id).code} · ${classById(id).title}`)}</option>`).join('');
      sel.disabled = classes.length < 2;
      const ls = $('[data-tutor-lesson]');
      const done = new Set(lessonsDone());
      ls.innerHTML = lessonsHere()
        .map((l) => `<option value="${esc(l.id)}"${l.id === st.lid ? ' selected' : ''}>${done.has(l.id) ? '✓ ' : ''}${lessonN(l.id)}. ${esc(l.title)}</option>`)
        .join('');
      $('[data-lesson-pick]').hidden = st.tab !== 'lesson' || !lessonsHere().length;
      for (const b of root.querySelectorAll('[data-tutor-tab]')) {
        const on = b.dataset.tutorTab === st.tab;
        b.classList.toggle('on', on);
        b.setAttribute('aria-selected', on ? 'true' : 'false');
      }
      const away = $('[data-tutor-away]');
      const ready = tutorReady();
      away.hidden = ready;
      away.textContent = ready
        ? ''
        : !aiReady()
          ? `${T.short} can’t look anything up just now, so the answers come from the lesson’s own words.`
          : `That’s all the looked-up answers for today on this device — ${T.short} answers from the lesson’s own words.`;
    }

    // ---------- the panes ----------
    function draw() {
      head();
      if (!cls()) {
        const { heard } = hisClasses();
        const elsewhere = heard.filter((id) => tutorOfClass(id)?.id !== T.id).slice(0, 3);
        pane.innerHTML = `<div class="sc-empty"><p>None of your classes are ${esc(T.short)}’s yet — ${esc(T.short)} tutors ${esc(T.field)}.</p>${elsewhere.map((id) => `<p>${esc(sendTo(id))}</p>`).join('')}</div>`;
        return;
      }
      if (st.tab === 'lesson') pane.innerHTML = lessonPane();
      else if (st.tab === 'test') pane.innerHTML = testPane();
      else pane.innerHTML = homeworkPane();
    }

    function partHtml(p) {
      const again = `<div class="tut-part-foot"><button class="sc-btn quiet" data-again="${esc(p.id)}">Say that another way</button></div><div class="tut-again" data-again-out="${esc(p.id)}" hidden></div>`;
      if (p.kind === 'goals' || p.kind === 'recap') {
        return `<div class="lib-box tut-part" data-part="${esc(p.id)}"><div class="lib-box-head">${p.kind === 'goals' ? 'By the end of it you can' : 'What to remember'}</div><ul class="lib-recap">${p.lines.map((x) => `<li>${inline(x)}</li>`).join('')}</ul>${again}</div>`;
      }
      if (p.kind === 'board') {
        return `<div class="tut-part tut-boardpart" data-part="${esc(p.id)}">
          <div class="lib-board"><h3>${inline(p.title)}</h3>${p.lines.length ? `<ul>${p.lines.map((l) => `<li>${inline(l)}</li>`).join('')}</ul>` : ''}${p.code ? codeBlock(p.code, /^\s*</.test(p.code) ? 'web' : 'js') : ''}</div>
          ${p.said.map((t) => `<p class="lib-prose">${inline(t)}</p>`).join('')}${again}</div>`;
      }
      if (p.kind === 'solve') {
        const answer = `${typeof p.answer === 'number' ? p.answer.toLocaleString('en-US', { maximumFractionDigits: 6 }) : p.answer ?? ''}${p.unit ? ` ${p.unit}` : ''}`;
        return `<div class="lib-box lib-solve tut-part" data-part="${esc(p.id)}"><div class="lib-box-head">A worked problem</div><h4>${esc(p.title)}</h4><div class="lib-prompt">${rich(p.prompt)}</div>
          ${(p.hints ?? []).map((h, i) => `<details><summary>Hint ${i + 1}</summary><p>${inline(h)}</p></details>`).join('')}
          <details><summary>Show the answer</summary><p><b>${esc(answer)}</b></p>${p.solution ? `<p>${inline(p.solution)}</p>` : ''}</details>${again}</div>`;
      }
      if (p.kind === 'explain') {
        return `<div class="lib-box lib-think tut-part" data-part="${esc(p.id)}"><div class="lib-box-head">Explain it</div><p class="lib-ask">${inline(p.ask)}</p><details><summary>A good answer</summary><p>${inline(p.model)}</p></details>${again}</div>`;
      }
      if (p.kind === 'lab') {
        const steps = (p.steps ?? []).map((s) => (s.ask ? `<li><b>${inline(s.do)}</b> ${inline(s.ask)} <details><summary>The reading</summary><p>${inline(s.replies?.[s.right] ?? '')}${s.why ? ` — ${inline(s.why)}` : ''}</p></details></li>` : `<li><b>${inline(s.do)}</b> ${inline(s.see ?? '')}</li>`)).join('');
        return `<div class="lib-box lib-lab tut-part" data-part="${esc(p.id)}"><div class="lib-box-head">The lab</div><h4>${esc(p.title)}</h4>${p.intro ? `<p class="lib-prose">${inline(p.intro)}</p>` : ''}<ol class="lib-lab-steps">${steps}</ol>${p.after ? `<p class="lib-prose">${inline(p.after)}</p>` : ''}${again}</div>`;
      }
      if (p.kind === 'words') {
        return `<div class="lib-box tut-part" data-part="${esc(p.id)}"><div class="lib-box-head">The words</div><dl class="sc-gloss lib-words">${p.words.map((w) => `<dt>${inline(w.term)}${w.say ? ` <i class="lib-say">${esc(w.say)}</i>` : ''}</dt><dd>${esc(w.means)}</dd>`).join('')}</dl>${again}</div>`;
      }
      return '';
    }

    function lessonPane() {
      const l = lesson();
      if (!l) return `<p class="sc-empty">This class’s lessons aren’t on the shelf yet.</p>`;
      const n = lessonN(l.id);
      const heardOn = school()?.done?.[l.id];
      const unit = UNITS[unitOf(st.cid, n)];
      return `<p class="lib-meta">Lesson ${n} of ${lessonIds(st.cid).length}${unit ? ` · ${esc(unit)}` : ''} · ${heardOn ? `✓ heard in class (${esc(dayWords(heardOn))})` : 'not heard in class yet — going over it ahead is fine'}</p>
        <h3 class="tut-lesson-title">${esc(l.title)}</h3>
        ${partsOf(l).map(partHtml).join('')}
        <div class="lib-box tut-quiz" data-tutor-quiz>${quizHtml()}</div>`;
    }

    function quizHtml() {
      const q = st.quiz;
      if (!q) {
        const n = Math.min(QUIZ, quizPool(lesson(), st.cid).length);
        return `<div class="lib-box-head">Quiz me</div><p>${n ? `${n} quick questions from this lesson, one at a time, with why after each. Just practice: nothing is kept.` : 'This lesson has no quick questions to quiz you on.'}</p>${n ? '<button class="sc-btn primary" data-act="quiz">Quiz me</button>' : ''}`;
      }
      if (q.at >= q.items.length) {
        return `<div class="lib-box-head">Quiz me</div><p class="lib-score" data-quiz-score>${q.right} of ${q.items.length} right.</p><p>${q.right === q.items.length ? 'Every one. You know this lesson.' : q.right >= q.items.length - 1 ? 'Nearly all — look once more at the one you missed.' : 'Go over the boards above once more, then quiz yourself again.'}</p><button class="sc-btn primary" data-act="quiz-again">Quiz me again</button>`;
      }
      const it = q.items[q.at];
      const picked = q.picked;
      return `<div class="lib-box-head">Quiz me · question ${q.at + 1} of ${q.items.length}</div>
        <div class="lib-pips">${q.items.map((_, i) => `<i class="${i < q.at ? (q.marks[i] ? 'ok' : 'miss') : i === q.at ? 'on' : ''}"></i>`).join('')}</div>
        <p class="lib-ask">${inline(it.ask)}</p>
        <div class="lib-replies">${it.replies
          .map((r, i) => {
            const cl = picked === null ? '' : i === it.right ? ' right' : i === picked ? ' wrong' : '';
            return `<button class="lib-reply${cl}" data-quiz-pick="${i}"${picked !== null ? ' disabled' : ''}><span class="lib-reply-n">${i + 1}</span>${inline(r)}</button>`;
          })
          .join('')}</div>
        ${picked !== null ? `<p class="lib-why"><b>${picked === it.right ? 'Right.' : 'Not quite.'}</b> ${inline(it.why || '')}</p><button class="sc-btn primary" data-act="quiz-next">${q.at + 1 < q.items.length ? 'Next' : 'See how I did'} <kbd>Enter</kbd></button>` : ''}`;
    }
    const redrawQuiz = () => {
      const box = $('[data-tutor-quiz]');
      if (box) box.innerHTML = quizHtml();
    };
    function startQuiz() {
      const t = drawTest(quizPool(lesson(), st.cid), { questions: QUIZ });
      st.quiz = { items: t.items, at: 0, right: 0, picked: null, marks: [] };
      redrawQuiz();
      $('[data-tutor-quiz]')?.scrollIntoView({ block: 'nearest' });
    }
    function pickQuiz(i) {
      const q = st.quiz;
      if (!q || q.at >= q.items.length || q.picked !== null || !(i >= 0 && i < q.items[q.at].replies.length)) return;
      q.picked = i;
      const ok = i === q.items[q.at].right;
      q.marks[q.at] = ok;
      if (ok) q.right++;
      redrawQuiz();
      $('[data-act="quiz-next"]')?.focus({ preventScroll: true });
    }
    function nextQuiz() {
      const q = st.quiz;
      if (!q || q.picked === null) return;
      q.at++;
      q.picked = null;
      redrawQuiz();
    }

    function testPane() {
      const c = cls();
      const p = classProgress(school(), c.id);
      const t = testOf(c.id);
      const pr = practiceOf(c.id);
      const rec = recordOf(c.id, st.last);
      const weak = new Set(planFrom(rec, c).lessons);
      const anyHeard = rec.lessons.some((l) => l.heard);
      const q = CONFIG.school.practice?.questions ?? CONFIG.school.test.questions;
      return `<h3 class="tut-lesson-title">Getting ready for the ${esc(c.code)} final test</h3>
        <dl class="tut-record" data-tutor-record>
          <dt>Lessons heard</dt><dd data-rec-heard>${p.heard} of ${p.lessons}</dd>
          <dt>The final test</dt><dd data-rec-test>${t?.tries ? `${t.passed ? 'passed ✓ — ' : ''}best ${t.best ?? 0} of ${t.of ?? q}, ${t.tries} ${t.tries === 1 ? 'try' : 'tries'}` : 'not taken yet'} <span class="tut-small">(taken seated, in ${esc(prof()?.short ?? 'the professor')}’s room)</span></dd>
          <dt>Practice tests here</dt><dd data-rec-practice>${pr?.tries ? `best ${pr.best} of ${pr.of}, ${pr.tries} ${pr.tries === 1 ? 'try' : 'tries'}` : 'none yet'}</dd>
        </dl>
        ${st.last ? `<p class="tut-result" data-tutor-practice-result>That practice test: <b>${st.last.right} of ${st.last.of}</b> — ${st.last.passed ? 'a passing mark.' : `${passMarkFor(st.last.of)} would pass. Not yet.`}</p>` : ''}
        <p class="sc-note">A practice test is ${q} questions drawn from the lessons you’ve heard — never from the final test — and it never counts as the real one.</p>
        <div class="tut-row"><button class="sc-btn primary" data-act="practice"${anyHeard ? '' : ' disabled'}>Take a practice test</button><button class="sc-btn" data-act="plan">What should I go over?</button></div>
        ${anyHeard ? '' : '<p class="tut-small">Hear a lesson of this class first: the practice test is drawn from the lessons you’ve heard.</p>'}
        <div class="tut-plan" data-tutor-plan>${st.plan ?? ''}</div>
        <h4 class="tut-h4">Lesson by lesson</h4>
        <table class="tut-lessons"><tbody>${rec.lessons
          .map(
            (l) => `<tr class="${l.heard ? 'heard' : ''}${weak.has(l.id) ? ' weak' : ''}"><td class="n">${l.n}</td><td>${esc(l.title)}${weak.has(l.id) ? ' <span class="lib-tag next">go over</span>' : ''}</td><td class="s">${l.heard ? '✓ heard' : '—'}</td><td class="s">${l.checks?.tries ? `checks ${l.checks.right}/${l.checks.tries}` : ''}</td><td class="s">${l.homework ? `homework ${l.homework.best}/${l.homework.of}` : ''}</td></tr>`
          )
          .join('')}</tbody></table>`;
    }

    function homeworkPane() {
      const c = cls();
      const all = homeworkAll();
      const waiting = homeworkWaiting().filter((id) => classOfLesson(id) === c.id && lessonById(id));
      const done = Object.entries(all)
        .filter(([id, h]) => classOfLesson(id) === c.id && h.done && lessonById(id))
        .sort((a, b) => lessonN(a[0]) - lessonN(b[0]));
      const journal = journalHomework(c.id);
      const heard = lessonsHere().filter((l) => lessonsDone().includes(l.id) && l.homework);
      const row = (id, label, button) => `<li class="tut-hw-row"><span><b>Lesson ${lessonN(id)}</b> · ${esc(lessonById(id).title)} <span class="tut-small">${label}</span></span><button class="sc-btn${button === 'Start' ? ' primary' : ''}" data-tutor-hw="${esc(id)}">${button}</button></li>`;
      const items = CONFIG.school.homework?.items ?? 5;
      const realOf = (l, onJournal = null) => {
        const shown = st.steps[l.id] ?? 0;
        const helped = st.helped[l.id];
        return `<div class="sc-hw tut-real" data-real="${esc(l.id)}">
          <b>${esc(l.homework.deed)}</b>
          <p class="tut-small">Lesson ${lessonN(l.id)} · ${esc(l.title)}${onJournal ? ` · on your journal ${onJournal}` : ''}</p>
          <ol class="tut-steps" data-hw-steps="${esc(l.id)}">${stepsShown(l, shown)}</ol>
          <div class="tut-row">${shown < stepCount(l) ? `<button class="sc-btn" data-hw-step="${esc(l.id)}">${shown ? 'Next step' : 'Take me through it, a step at a time'}</button>` : ''}<button class="sc-btn quiet" data-hw-help="${esc(l.id)}">I’m stuck — help me</button></div>
          ${helped ? `<div class="tut-again" data-hw-helped="${esc(l.id)}">${helped}</div>` : ''}
          ${l.homework.link && shown >= stepCount(l) ? `<p><a href="${esc(l.homework.link)}" target="_blank" rel="noopener noreferrer">${esc(l.homework.link)}</a></p>` : ''}
        </div>`;
      };
      return `<h3 class="tut-lesson-title">Homework for ${esc(c.code)}</h3>
        <h4 class="tut-h4">In the game</h4>
        ${waiting.length ? `<ul class="tut-hw-list">${waiting.map((id) => row(id, `· ${items} practice questions, waiting`, 'Start')).join('')}</ul>` : `<p class="tut-small">No practice sets waiting for ${esc(c.code)}. Each lesson you hear in class leaves ${items} practice questions in your notebook.</p>`}
        ${done.length ? `<ul class="tut-hw-list done">${done.map(([id, h]) => row(id, `· done, best ${h.best} of ${h.of}`, 'Again')).join('')}</ul>` : ''}
        <p class="tut-small">${esc(T.short)} can give you a hint on any question — ask in the set.</p>
        <h4 class="tut-h4">In real life</h4>
        ${journal.length ? `<div data-tutor-journal><p class="tut-small">On your journal:</p>${journal.map((j) => realOf(j.lesson, j.day)).join('')}</div>` : ''}
        ${heard.filter((l) => !journal.some((j) => j.lesson.id === l.id)).reverse().map((l) => realOf(l)).join('') || (journal.length ? '' : `<p class="tut-small">Each lesson you hear has a piece of real-life homework. Hear one, and we’ll go through it here.</p>`)}`;
    }

    // a real-life homework's steps, as many as he has asked for
    const stepsCache = new Map();
    const stepsOfLesson = (l) => {
      if (!stepsCache.has(l.id)) stepsCache.set(l.id, hintStepsOf(l));
      return stepsCache.get(l.id);
    };
    const stepCount = (l) => stepsOfLesson(l).length;
    const stepsShown = (l, n) => stepsOfLesson(l).slice(0, n).map((s) => `<li>${inline(s)}</li>`).join('');

    // ---------- the AI's answers, and the written ones ----------
    const thinking = (el) => {
      el.hidden = false;
      el.classList.add('thinking');
      el.innerHTML = `${esc(T.short)} thinks for a moment…`;
    };
    const answered = (el, r) => {
      el.classList.remove('thinking');
      el.innerHTML = r.text ? `${rich(r.text)}${r.cents ? `<span class="sc-cost">${centsWords(r.cents)}</span>` : ''}` : `<p class="tut-notes">${esc(NO_TUTOR[r.why] ?? NO_TUTOR.error)}</p>${rich(r.written || '')}`;
    };

    async function again(partId) {
      const l = lesson();
      const part = partsOf(l).find((p) => p.id === partId);
      const out = root.querySelector(`[data-again-out="${CSS.escape(partId)}"]`);
      const btn = root.querySelector(`[data-again="${CSS.escape(partId)}"]`);
      if (!part || !out || out.classList.contains('thinking')) return;
      if (btn) btn.disabled = true;
      thinking(out);
      const r = await explainAgain({ tutor: T, prof: prof(), cls: cls(), lesson: l, part });
      if (st.closed) return;
      answered(out, r);
      if (btn) btn.disabled = false;
      const a = r.text ?? r.written;
      if (a) keepQuestion({ lesson: l.id, q: `Say that another way: ${part.title}`, a });
    }

    async function plan() {
      const c = cls();
      const box = $('[data-tutor-plan]');
      if (!box || box.classList.contains('thinking')) return;
      thinking(box);
      const record = recordOf(c.id, st.last);
      const r = await prepPlan({ tutor: T, prof: prof(), cls: c, record, lessons: lessonsHere() });
      if (st.closed) return;
      answered(box, r);
      st.plan = box.innerHTML;
      const a = r.text ?? r.written;
      if (a) keepQuestion({ lesson: null, q: `What should I go over before the ${c.code} final test?`, a });
    }

    async function hwHelp(lessonId) {
      const l = lessonById(lessonId);
      if (!l?.homework) return;
      const given = st.steps[lessonId] ?? 0;
      st.helped[lessonId] = `<p class="tut-notes">${esc(T.short)} thinks for a moment…</p>`;
      draw();
      const r = await hintFor({ tutor: T, prof: prof(), cls: cls(), lesson: l, task: { kind: 'homework', deed: l.homework.deed, how: l.homework.how, link: l.homework.link }, given });
      if (st.closed) return;
      st.helped[lessonId] = r.text ? `${rich(r.text)}${r.cents ? `<span class="sc-cost">${centsWords(r.cents)}</span>` : ''}` : `<p class="tut-notes">${esc(NO_TUTOR[r.why] ?? NO_TUTOR.error)}</p>${rich(r.written || '')}`;
      if (!r.text) st.steps[lessonId] = Math.min(stepCount(l), given + 1); // (the written help is the next step: shown in the list too)
      if (st.tab === 'homework') draw();
      if (r.text) keepQuestion({ lesson: lessonId, q: `Help me with the homework: ${l.homework.deed}`, a: r.text });
    }

    // the helper handed to the homework builder's sheets: the tutor's hints and explanations
    const helper = {
      name: T.short,
      hint: async (item, given = 0) => {
        const l = lessonOfItem(item) ?? lesson();
        const r = await hintFor({ tutor: T, prof: prof(), cls: cls(), lesson: l, task: item, given });
        return r.text ? { text: r.text, cents: r.cents } : { text: null, why: r.why, written: r.written, said: NO_TUTOR[r.why] ?? NO_TUTOR.error };
      },
      explain: async (item) => {
        const l = lessonOfItem(item) ?? lesson();
        const r = await explainAgain({ tutor: T, prof: prof(), cls: cls(), lesson: l, part: partOfItem(item) });
        return r.text ? { text: r.text, cents: r.cents } : { text: null, why: r.why, written: r.written, said: NO_TUTOR[r.why] ?? NO_TUTOR.error };
      },
    };

    async function practice() {
      const c = cls();
      if (!c || st.busy) return;
      st.busy = true;
      root.dataset.handed = `practice:${c.id}`;
      let res = null;
      try {
        const { openPractice } = await sheetGate();
        res = await openPractice({ classId: c.id, helper });
      } catch (e) {
        console.warn('[tutor] the practice test would not open:', e);
      }
      st.busy = false;
      if (st.closed) return;
      if (res && res.of) {
        st.last = { right: res.right, of: res.of, passed: !!res.passed };
        tell(`Practice test: ${res.right} of ${res.of}.`);
      } else tell('The practice test was left before the end. Nothing was kept of it.');
      st.plan = null;
      draw();
      if (res && res.of) plan();
      setTimeout(() => sheet.focus({ preventScroll: true }), 40);
    }

    async function homework(lessonId) {
      if (st.busy || !lessonById(lessonId)) return;
      st.busy = true;
      root.dataset.handed = `homework:${lessonId}`;
      let res = null;
      try {
        const { openHomework } = await sheetGate();
        res = await openHomework({ lessonId, helper });
      } catch (e) {
        console.warn('[tutor] the homework set would not open:', e);
      }
      st.busy = false;
      if (st.closed) return;
      if (res && res.of) tell(`Lesson ${lessonN(lessonId)}’s practice set: ${res.right} of ${res.of}.`);
      else tell('The set was left before the end. It waits for you in your notebook.');
      draw();
      setTimeout(() => sheet.focus({ preventScroll: true }), 40);
    }

    // ---------- the question panel ----------
    function addPair(q) {
      const qEl = document.createElement('p');
      qEl.className = 'sc-q';
      qEl.textContent = q;
      const aEl = document.createElement('div');
      aEl.className = 'sc-a';
      logEl.append(qEl, aEl);
      return aEl;
    }
    async function send(text) {
      const q = String(text ?? input.value).trim();
      if (!q || st.asking) return;
      st.asking = true;
      input.value = '';
      const aEl = addPair(q);
      aEl.classList.add('thinking');
      aEl.innerHTML = `<span class="sc-who">${esc(T.short)}</span>${esc(T.short)} thinks for a moment…`;
      logEl.scrollTop = logEl.scrollHeight;
      const l = lesson();
      const book = school();
      const mine = l
        ? { heard: book?.done?.[l.id] ?? null, checks: book?.checks?.[l.id] ?? null, homework: homeworkOf(l.id), test: testOf(st.cid) }
        : null;
      const history = st.asked.filter((h) => h.ai && h.lesson === l?.id).map((h) => ({ q: h.q, a: h.a }));
      let r;
      try {
        r = await askTutor({ tutor: T, prof: prof(), cls: cls(), lesson: l, question: q, history, mine });
      } catch (e) {
        console.warn('[tutor]', e);
        r = { text: null, why: 'error', written: '' };
      }
      st.asking = false;
      if (st.closed) return; // (an answer that came after he left is neither shown nor kept)
      aEl.classList.remove('thinking');
      const a = r.text ?? r.written ?? '';
      aEl.innerHTML = `<span class="sc-who">${esc(T.short)}</span>${r.text ? `${rich(r.text)}${r.cents ? `<span class="sc-cost">${centsWords(r.cents)}</span>` : ''}` : `<p class="tut-notes">${esc(NO_TUTOR[r.why] ?? NO_TUTOR.error)}</p>${a ? rich(a) : ''}`}`;
      logEl.scrollTop = logEl.scrollHeight;
      if (a && r.why !== 'blank') {
        st.asked.push({ lesson: l?.id ?? null, q, a, ai: !!r.text });
        keepQuestion({ lesson: l?.id ?? null, q, a });
      }
      head();
      input.focus({ preventScroll: true });
    }

    // holding to talk (the askbox's rules)
    let live = null;
    let byV = false;
    let vDown = 0;
    let quiet = false;
    function listenStart() {
      if (live || !voiceSupported()) return;
      $('[data-tutor-mic]')?.classList.add('listening');
      heardEl.textContent = 'Listening…';
      let me = null;
      me = live = listen({
        onInterim: (t) => {
          if (live === me) heardEl.textContent = t || 'Listening…';
        },
        onError: (w) => (heardEl.textContent = w),
        onFinal: (t) => {
          $('[data-tutor-mic]')?.classList.remove('listening');
          live = null;
          if (quiet) {
            quiet = false;
            heardEl.textContent = '';
            return;
          }
          if (t) {
            heardEl.textContent = '';
            send(t);
          } else if (heardEl.textContent === 'Listening…') heardEl.textContent = 'I didn’t catch that — hold V and try again, or type it.';
          if (!st.closed && document.activeElement !== input) input.focus({ preventScroll: true });
        },
      });
    }
    function listenStop() {
      byV = false;
      live?.stop();
    }
    function listenCancel() {
      byV = false;
      if (live) {
        quiet = true;
        live.stop();
      }
    }
    const mic = $('[data-tutor-mic]');
    if (mic) {
      mic.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        listenStart();
      });
      mic.addEventListener('pointerup', listenStop);
      mic.addEventListener('pointerleave', listenStop);
    }

    // ---------- clicks ----------
    root.addEventListener('click', (e) => {
      const tab = e.target.closest('[data-tutor-tab]');
      if (tab) {
        st.tab = tab.dataset.tutorTab;
        draw();
        return;
      }
      const ag = e.target.closest('[data-again]');
      if (ag) return void again(ag.dataset.again);
      const qp = e.target.closest('[data-quiz-pick]');
      if (qp) return void pickQuiz(Number(qp.dataset.quizPick));
      const hw = e.target.closest('[data-tutor-hw]');
      if (hw) return void homework(hw.dataset.tutorHw);
      const step = e.target.closest('[data-hw-step]');
      if (step) {
        const l = lessonById(step.dataset.hwStep);
        st.steps[l.id] = Math.min(stepCount(l), (st.steps[l.id] ?? 0) + 1);
        draw();
        root.querySelector(`[data-real="${CSS.escape(l.id)}"]`)?.scrollIntoView({ block: 'nearest' });
        return;
      }
      const help = e.target.closest('[data-hw-help]');
      if (help) return void hwHelp(help.dataset.hwHelp);
      const act = e.target.closest('[data-act]')?.dataset.act;
      if (act === 'close') close();
      else if (act === 'quiz' || act === 'quiz-again') startQuiz();
      else if (act === 'quiz-next') nextQuiz();
      else if (act === 'practice') practice();
      else if (act === 'plan') plan();
      if (e.target.closest('[data-tutor-send]')) send();
    });
    $('[data-tutor-class]').addEventListener('change', async (e) => {
      const id = e.target.value;
      if (!classById(id)) return;
      await loadLessons(id);
      if (st.closed) return;
      st.cid = id;
      const done = new Set(lessonsDone());
      st.lid = [...lessonIds(id)].reverse().find((x) => done.has(x)) ?? lessonIds(id)[0] ?? null;
      st.quiz = null;
      st.plan = null;
      st.last = null;
      draw();
    });
    $('[data-tutor-lesson]').addEventListener('change', (e) => {
      if (!lessonById(e.target.value)) return;
      st.lid = e.target.value;
      st.quiz = null;
      draw();
      pane.scrollTop = 0;
    });

    // ---------- keys ----------
    const onKey = (e) => {
      if (e.type === 'keyup') {
        if (e.code !== 'KeyV' || !byV) return;
        if (vDown && performance.now() - vDown < TAP_MS && e.target === input) {
          listenCancel();
          input.value += 'v';
        } else listenStop();
        vDown = 0;
        return;
      }
      if (e.code === 'KeyV' && byV) {
        e.preventDefault(); // (V held: its repeats are not written into the box)
        return;
      }
      const inBox = e.target === input;
      const empty = inBox && !input.value && !e.shiftKey;
      if (e.code === 'KeyV' && !e.repeat && !e.ctrlKey && !e.metaKey && !e.altKey && voiceSupported() && (!typing(e.target) || empty)) {
        e.preventDefault();
        byV = true;
        vDown = inBox ? performance.now() : 0;
        listenStart();
        return;
      }
      if (e.key === 'Escape') {
        e.preventDefault();
        if (typing(e.target) || e.target?.tagName === 'SELECT') {
          e.target.blur();
          sheet.focus({ preventScroll: true });
        } else close();
        return;
      }
      if (inBox && e.key === 'Enter') {
        e.preventDefault();
        send();
        return;
      }
      if (typing(e.target) || e.target?.tagName === 'SELECT') return;
      const q = st.quiz;
      if (st.tab === 'lesson' && q && q.at < q.items.length) {
        if (/^[1-9]$/.test(e.key) && q.picked === null) {
          e.preventDefault();
          pickQuiz(Number(e.key) - 1);
        } else if ((e.key === 'Enter' || e.key === ' ') && q.picked !== null) {
          e.preventDefault();
          nextQuiz();
        }
      }
    };
    const cleanup = holdKeys(root, onKey);

    function close() {
      if (st.closed) return;
      st.closed = true;
      listenStop();
      clearTimeout(saidTimer);
      unmountSheet(root, cleanup);
      open = null;
      resolve();
    }
    open = { close };

    draw();
    setTimeout(() => {
      if (!st.closed) sheet.focus({ preventScroll: true });
    }, 60);
  });
}

// a lesson's real-life homework as steps (tutor.js stepsOf), with its answers to check by last
function hintStepsOf(l) {
  const { steps, answers } = stepsOf(l.homework?.how ?? '');
  return answers ? [...steps, `To check yourself — ${answers}`] : steps;
}
