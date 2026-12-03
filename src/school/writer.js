// The writing desk: the English slate. When an English lesson reaches a
// writing exercise (a `code` step of kind 'write') it opens FULL SCREEN — a
// sheet of good paper on the professor's desk, in the game's parchment and
// ink. He writes; the counts (words, sentences, paragraphs) and the checks
// tick as he goes, never a red mark for a sentence still being written. One
// hint at a time, a model answer once he has had a go, and "Ask the
// professor": a reading of what he wrote — what works, the one thing to
// improve — shown beside his page. Built for a writer with ADHD: one clear
// thing to do, short labels, his draft kept as he types, and nothing that
// traps him — Back to class always works, and keeps the draft.
//
//   openWriter(exercise, opts) → Promise<{ passed, code, hintsUsed, modelSeen }>
//     exercise: a writing EXERCISE (src/school/lessons/index.js, kind 'write')
//     opts: {
//       heading: 'ENG 101 · Lesson 2 — One Idea at a Time',   the bar across the top
//       saved: string|null,        his draft to restore instead of the starter
//       teacher: 'Professor Marsh', who reads it, and whose words `after` is
//       onSave(text),              debounced ~600 ms as he types (and on close)
//       onReview: async (text) → string | { text, cents } | { text: null, said } | null
//                                  the professor's reading of his draft; null = no AI just now
//       onAsk: async (question, text) → string|null      optional: a question about it
//       onNotebook(),              optional: a Notebook button opens his notebook
//       onPass(),                  optional: the first time every check passes
//     }
//     Resolves when he leaves: `code` is his text (the classroom keeps it as
//     it keeps the slate's code), `passed` whether every check passes on it.
//   closeWriter()   close it from outside (resolves the same way)
//   writerOpen()    is one open
//
// Keys: while the desk is open no key reaches the game or the speech box —
// they are stopped at the desk's root, and a capture listener on window
// takes any that land on the page body. Esc in the page steps out of it;
// Esc again (or Back to class) leaves, keeping the draft. The root carries
// [data-slate-root], which the classroom's own keys (Q, N, B, V) defer to.

import './school.css';
import './writer.css';
import { judgeWriting } from './writecheck.js';
import { SCHOOL } from './session.js';
import { voiceSupported, holdToTalk } from './voice.js';

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const inline = (text) =>
  esc(text)
    .replace(/`([^`\n]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*\n]+)\*\*/g, '<strong>$1</strong>');
// paragraphs on blank lines; a single newline is a line break
const prose = (text) =>
  String(text ?? '')
    .trim()
    .split(/\n\s*\n/)
    .filter(Boolean)
    .map((p) => `<p>${inline(p).replace(/\n/g, '<br>')}</p>`)
    .join('');

const svg = (body) => `<svg viewBox="0 0 20 20" aria-hidden="true" focusable="false">${body}</svg>`;
const ICON = {
  quill: svg('<path d="M16.8 2.6c-4.6.6-8.4 3.6-10.3 8.2l-1.4 3.6 1 1 3.4-1.5c4.4-1.9 7.2-6 7.3-11.3z" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><path d="M4.4 15.6 2.8 17.4M8.2 10.9l5.4-5.6" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>'),
  hint: svg('<path d="M10 2.5c-3 0-5.2 2.3-5.2 5.1 0 2 1.1 3.2 2 4.1.6.6.9 1.2.9 2v.8h4.6v-.8c0-.8.3-1.4.9-2 .9-.9 2-2.1 2-4.1 0-2.8-2.2-5.1-5.2-5.1z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M8 17.3h4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>'),
  ask: svg('<path d="M4 4.5h12a1.5 1.5 0 0 1 1.5 1.5v6.6a1.5 1.5 0 0 1-1.5 1.5H9.2L5.6 17v-2.9H4a1.5 1.5 0 0 1-1.5-1.5V6A1.5 1.5 0 0 1 4 4.5z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><circle cx="7" cy="9.3" r="1" fill="currentColor"/><circle cx="10" cy="9.3" r="1" fill="currentColor"/><circle cx="13" cy="9.3" r="1" fill="currentColor"/>'),
  book: svg('<path d="M10 5.4C8.4 4.2 6 3.8 3 4v11c3-.2 5.4.2 7 1.4 1.6-1.2 4-1.6 7-1.4V4c-3-.2-5.4.2-7 1.4z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M10 5.4v11" stroke="currentColor" stroke-width="1.5"/>'),
  notebook: svg('<rect x="4.5" y="2.8" width="11" height="14.4" rx="1.4" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M7.5 2.8v14.4M10 7h3.2M10 10h3.2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>'),
  reset: svg('<path d="M4.6 8.2A5.8 5.8 0 1 1 4.8 12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path d="M3.6 4.2v4.4H8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>'),
  back: svg('<path d="M11.5 4.5 6 10l5.5 5.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>'),
  done: svg('<path d="m4.5 10.5 3.6 3.6 7.4-8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'),
  tick: svg('<path d="m5 10.4 3.2 3.2L15 6.6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>'),
  mic: svg('<rect x="7.2" y="2.6" width="5.6" height="9.4" rx="2.8" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M4.6 9.6a5.4 5.4 0 0 0 10.8 0M10 15v2.6" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>'),
};

const UNITS = ['words', 'sentences', 'paragraphs'];
const UNIT_WORD = { words: ['word', 'words'], sentences: ['sentence', 'sentences'], paragraphs: ['paragraph', 'paragraphs'] };
const calm = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
const isTextField = (t) => !!t && (t.tagName === 'TEXTAREA' || (t.tagName === 'INPUT' && !/^(button|submit|checkbox|radio|range)$/i.test(t.type)) || t.isContentEditable);

// The checks as the desk shows them: writecheck.js's judgment, except that a
// blank page meets nothing — a "No very" is not ticked before a word is
// written, and an empty page is never "every check passes".
function shown(text, tests) {
  const j = judgeWriting(text, tests);
  if (String(text ?? '').trim()) return j;
  return { ...j, results: j.results.map((r) => ({ ...r, pass: false, why: r.why || 'Nothing written yet.' })) };
}
const passes = (text, tests) => tests.length > 0 && shown(text, tests).results.every((r) => r.pass);

// what a test asks of a count, for the chip under the page ("80–120", "3+", "≤ 1")
function targetOf(tests, unit) {
  const t = tests.find((x) => Array.isArray(x[unit]));
  if (!t) return null;
  const [min = null, max = null] = t[unit];
  return { min, max, label: min !== null && max !== null ? (min === max ? `${min}` : `${min}–${max}`) : min !== null ? `${min}+` : `≤ ${max}` };
}

let current = null;

export const writerOpen = () => !!current;
export function closeWriter() {
  current?.close();
}

export function openWriter(exercise, opts = {}) {
  current?.close();
  return new Promise((resolve) => {
    current = buildWriter(exercise ?? {}, opts, (result) => {
      current = null;
      resolve(result);
    });
  });
}

function buildWriter(ex, opts, done) {
  const tests = Array.isArray(ex.tests) ? ex.tests : [];
  const hints = Array.isArray(ex.hints) ? ex.hints : [];
  const teacher = opts.teacher || 'Your professor';
  const starter = String(ex.starter ?? '');
  const st = { closed: false, hintsUsed: 0, modelSeen: false, passedOnce: false, passing: false, pane: 'task', lastRead: null, reading: false, asking: false };
  const prevFocus = document.activeElement;
  const cleanups = [];
  const targets = Object.fromEntries(UNITS.map((u) => [u, targetOf(tests, u)]));

  const root = document.createElement('div');
  root.className = 'wr-root';
  root.dataset.slateRoot = 'writer';
  root.setAttribute('role', 'dialog');
  root.setAttribute('aria-modal', 'true');
  root.setAttribute('aria-labelledby', 'wr-heading');
  root.tabIndex = -1;
  const btn = (act, icon, text, cls = '', title = '') =>
    `<button type="button" class="wr-btn ${cls}" data-act="${act}" title="${esc(title || text)}">${icon}<span class="wr-lbl">${text}</span></button>`;
  // "ENG 101 · Lesson 2 — One Idea at a Time": the class and lesson small above, the title below
  const heading = String(opts.heading || ex.title || 'Your writing desk');
  const cut = heading.indexOf(' — ');
  const headHtml = cut > 0 ? `<span class="wr-head-kicker">${esc(heading.slice(0, cut))}</span><span class="wr-head-title">${esc(heading.slice(cut + 3))}</span>` : `<span class="wr-head-title">${esc(heading)}</span>`;
  root.innerHTML = `
    <div class="wr-desk">
      <header class="wr-bar">
        <div class="wr-title"><span class="wr-sigil">${ICON.quill}</span><h1 id="wr-heading" title="${esc(heading)}">${headHtml}</h1></div>
        <div class="wr-tools" role="toolbar" aria-label="Writing desk tools">
          <button type="button" class="wr-btn" data-act="hint" title="Show a hint">${ICON.hint}<span class="wr-lbl">Hint</span><span class="wr-pips" aria-hidden="true">${hints.map(() => '<i></i>').join('')}</span></button>
          ${btn('read', ICON.ask, 'Ask the professor', '', `${teacher} reads what you wrote`)}
          ${btn('model', ICON.book, 'Model answer', 'wr-quiet', 'See one good answer')}
          ${opts.onNotebook ? btn('notebook', ICON.notebook, 'Notebook', 'wr-quiet', 'Open your notebook') : ''}
          ${btn('reset', ICON.reset, 'Start over', 'wr-quiet', 'Go back to the starting text')}
        </div>
        ${btn('leave', ICON.back, 'Back to class', 'wr-leave', 'Back to class — your draft is kept')}
      </header>
      <div class="wr-body">
        <aside class="wr-side">
          <section class="wr-pane" data-pane="task" aria-label="The task">
            <div class="wr-kicker">Write</div>
            <h2 class="wr-ex-title">${esc(ex.title || 'Writing')}</h2>
            <div class="wr-prompt">${prose(ex.prompt)}</div>
            <div class="wr-checks-head"><h3>Checks</h3><span class="wr-score" data-ref="score"></span></div>
            <ul class="wr-checks" data-ref="checks">
              ${tests.map((t, i) => `<li class="wr-check" style="--i:${i}"><span class="wr-tick" aria-hidden="true">${ICON.tick}</span><span class="wr-check-text"><span class="wr-check-name">${inline(t.name)}</span><span class="wr-sr" data-state>not yet</span><span class="wr-check-why"></span></span></li>`).join('')}
            </ul>
            <div class="wr-hints" data-ref="hints"></div>
          </section>
          <section class="wr-pane" data-pane="read" aria-label="${esc(teacher)} reads your writing" hidden>
            <button type="button" class="wr-btn wr-small wr-quiet wr-backto" data-act="task">${ICON.back}<span class="wr-lbl">The task</span></button>
            <h2 class="wr-pane-title">${esc(teacher)} reads it</h2>
            <div class="wr-thread" data-ref="thread" aria-live="polite"></div>
            <button type="button" class="wr-btn wr-small" data-act="read-again" hidden>${ICON.ask}<span class="wr-lbl">Read my new version</span></button>
            ${opts.onAsk ? `<form class="wr-askform" data-ref="askForm"><input type="text" data-ref="askInput" maxlength="500" placeholder="Or ask ${esc(teacher)} a question…" aria-label="Your question" autocomplete="off" /><button type="submit" class="wr-btn wr-small">Ask</button></form>` : ''}
          </section>
          <section class="wr-pane" data-pane="model" aria-label="A model answer" hidden>
            <button type="button" class="wr-btn wr-small wr-quiet wr-backto" data-act="task">${ICON.back}<span class="wr-lbl">The task</span></button>
            <h2 class="wr-pane-title">A model answer</h2>
            <p class="wr-note">One good way to do it — not the only one. Yours can be different and still be right. Put it in your own words; don’t copy it.</p>
            <div class="wr-model">${prose(ex.solution)}</div>
          </section>
        </aside>
        <main class="wr-main">
          <div class="wr-passed" data-ref="passed" hidden>
            <span class="wr-passed-mark">${ICON.done}Every check passes</span>
            <span class="wr-passed-say"><span class="wr-passed-who">${esc(teacher)}</span> “${inline(ex.after || 'That’s real writing — clear, and yours.')}”</span>
            <button type="button" class="wr-btn wr-primary" data-act="done">${ICON.done}<span class="wr-lbl">Done — back to class</span></button>
          </div>
          <div class="wr-paper">
            <textarea class="wr-text" data-ref="text" spellcheck="true" lang="en" aria-label="Your writing" placeholder="Start writing here…"></textarea>
          </div>
          <div class="wr-status">
            <span class="wr-counts" data-ref="counts"></span>
            ${voiceSupported() ? `<button type="button" class="wr-btn wr-small wr-quiet wr-mic" data-ref="mic" title="Hold to talk — what you say is written where your cursor is">${ICON.mic}<span class="wr-lbl">Hold to talk</span></button>` : ''}
            <span class="wr-statusnote" data-ref="note" aria-live="polite"></span>
            <span class="wr-saved" data-ref="saved"></span>
          </div>
        </main>
      </div>
    </div>
    <div class="wr-veil" data-ref="veil" hidden>
      <div class="wr-dialog" role="alertdialog" aria-modal="true" aria-labelledby="wr-dlg-title" aria-describedby="wr-dlg-text">
        <h2 id="wr-dlg-title"></h2>
        <p id="wr-dlg-text"></p>
        <div class="wr-dlg-acts"><button type="button" class="wr-btn wr-quiet" data-dlg="no"></button><button type="button" class="wr-btn wr-primary" data-dlg="yes"></button></div>
      </div>
    </div>
    <div class="wr-sr" aria-live="polite" data-ref="live"></div>`;

  const $ = (ref) => root.querySelector(`[data-ref="${ref}"]`);
  const act = (name) => root.querySelector(`[data-act="${name}"]`);
  const ta = $('text');
  const checkEls = [...$('checks').children];
  const passedEl = $('passed');
  const veil = $('veil');
  const live = $('live');
  const thread = $('thread');
  ta.value = typeof opts.saved === 'string' ? opts.saved : starter;
  act('model').hidden = true; // once he has had a go (or used every hint)
  if (!ex.solution) act('model').remove();
  if (!hints.length) act('hint').hidden = true;

  // ----- keeping his draft -----

  let saveTimer = 0;
  let pendingSave = false;
  const savedEl = $('saved');
  const flushSave = () => {
    clearTimeout(saveTimer);
    if (!pendingSave) return;
    pendingSave = false;
    try {
      opts.onSave?.(ta.value);
    } catch (e) {
      console.warn('writer: onSave failed', e);
    }
    savedEl.textContent = 'Saved';
    savedEl.className = 'wr-saved ok';
  };
  let noteTimer = 0;
  const statusNote = (words) => {
    const n = $('note');
    n.textContent = words;
    clearTimeout(noteTimer);
    noteTimer = setTimeout(() => (n.textContent = ''), 6000);
  };

  // ----- the checks and the counts, as he writes -----

  let judged = null;
  function judge() {
    judged = shown(ta.value, tests);
    const { counts, results } = judged;
    let firstOpen = true;
    results.forEach((r, i) => {
      const li = checkEls[i];
      if (!li) return;
      const was = li.classList.contains('pass');
      li.classList.toggle('pass', r.pass);
      li.classList.toggle('newly', r.pass && !was && !li.classList.contains('idle'));
      li.querySelector('[data-state]').textContent = r.pass ? 'done' : 'not yet';
      // one thing at a time: the reason only under the first check still open
      const why = li.querySelector('.wr-check-why');
      why.textContent = !r.pass && firstOpen ? r.why : '';
      if (!r.pass) firstOpen = false;
    });
    checkEls.forEach((li) => li.classList.remove('idle'));
    const n = results.filter((r) => r.pass).length;
    const score = $('score');
    score.textContent = tests.length ? `${n} of ${tests.length}` : '';
    score.className = `wr-score ${tests.length && n === tests.length ? 'all' : n ? 'some' : 'none'}`;
    // the counts under the page, each with its aim when a check asks for one
    $('counts').innerHTML = UNITS.map((u) => {
      const v = counts[u];
      const tg = targets[u];
      const ok = tg ? (tg.min === null || v >= tg.min) && (tg.max === null || v <= tg.max) : null;
      const word = UNIT_WORD[u][v === 1 ? 0 : 1];
      return `<span class="wr-count${ok === true ? ' ok' : ok === false ? ' off' : ''}"><b>${v}</b> ${word}${tg ? ` <em>aim ${tg.label}</em>` : ''}</span>`;
    }).join('');
    const all = tests.length > 0 && n === tests.length;
    if (all !== st.passing) {
      st.passing = all;
      passedEl.hidden = !all;
      root.classList.toggle('passing', all);
      const leave = act('leave');
      leave.innerHTML = all ? `${ICON.done}<span class="wr-lbl">Done</span>` : `${ICON.back}<span class="wr-lbl">Back to class</span>`;
      leave.title = all ? 'Done — back to class' : 'Back to class — your draft is kept';
      leave.classList.toggle('wr-goldline', all);
      if (all) {
        live.textContent = `Every check passes. ${ex.after ?? ''}`;
        if (!st.passedOnce) {
          st.passedOnce = true;
          try {
            opts.onPass?.();
          } catch {}
        }
      }
    }
    // the model answer is offered once he has had a go
    const tried = ta.value.trim() !== starter.trim();
    const model = act('model');
    if (model && model.hidden && (tried || (hints.length > 0 && st.hintsUsed >= hints.length))) {
      model.hidden = false;
      model.classList.add('appear');
    }
    // a reading of an older version: offer to read this one
    const again = act('read-again');
    if (again) again.hidden = !(st.lastRead !== null && st.lastRead !== ta.value.trim() && !st.reading);
    return judged;
  }
  checkEls.forEach((li) => li.classList.add('idle'));

  let judgeTimer = 0;
  ta.addEventListener('input', () => {
    pendingSave = true;
    savedEl.textContent = 'Saving…';
    savedEl.className = 'wr-saved';
    clearTimeout(saveTimer);
    saveTimer = setTimeout(flushSave, 600);
    clearTimeout(judgeTimer);
    judgeTimer = setTimeout(judge, 120);
  });

  // ----- the side: the task, the professor's reading, the model answer -----

  function showPane(name) {
    st.pane = name;
    root.querySelectorAll('[data-pane]').forEach((p) => (p.hidden = p.dataset.pane !== name));
    act('read')?.classList.toggle('on', name === 'read');
    act('model')?.classList.toggle('on', name === 'model');
    root.querySelector('.wr-side').scrollTop = 0;
  }

  // ----- hints -----

  function hint() {
    if (st.hintsUsed >= hints.length) return;
    if (st.pane !== 'task') showPane('task');
    const i = st.hintsUsed++;
    const card = document.createElement('div');
    card.className = 'wr-hint';
    card.innerHTML = `<div class="wr-hint-head">${ICON.hint}Hint ${i + 1} of ${hints.length}</div><div class="wr-hint-text">${prose(hints[i])}</div>`;
    $('hints').append(card);
    card.scrollIntoView({ block: 'nearest', behavior: calm() ? 'auto' : 'smooth' });
    root.querySelectorAll('.wr-pips i')[i]?.classList.add('on');
    const b = act('hint');
    if (st.hintsUsed >= hints.length) {
      b.disabled = true;
      b.title = 'No more hints';
    } else b.title = `Show hint ${st.hintsUsed + 1} of ${hints.length}`;
    live.textContent = `Hint ${i + 1} of ${hints.length}: ${hints[i]}`;
    judge(); // (the model answer may be offered now)
  }

  // ----- the model answer -----

  async function showModel() {
    if (st.pane === 'model') return showPane('task');
    if (!st.modelSeen) {
      const yes = await ask({
        title: 'See a model answer?',
        text: 'It helps most after you’ve had a go — and there’s no shame in looking. It opens beside your page; your writing stays as it is.',
        yes: 'Show me',
        no: 'Not yet',
      });
      if (!yes) return;
      st.modelSeen = true;
    }
    showPane('model');
  }

  // ----- the professor's reading -----

  const centsLine = (c) => (c ? `<span class="wr-cost">${c < 0.1 ? 'under a tenth of a cent' : `${c.toFixed(2)}¢`}</span>` : '');
  function entry(cls, head, html) {
    thread.querySelector('.wr-thread-empty')?.remove();
    const d = document.createElement('div');
    d.className = `wr-entry ${cls}`;
    d.innerHTML = `${head ? `<div class="wr-entry-head">${head}</div>` : ''}<div class="wr-entry-body">${html}</div>`;
    thread.append(d);
    d.scrollIntoView({ block: 'nearest', behavior: calm() ? 'auto' : 'smooth' });
    return d;
  }
  const thinking = (words) => `<span class="wr-dots" aria-label="${esc(words)}"><i></i><i></i><i></i></span> <span class="wr-thinking">${esc(words)}</span>`;
  // whatever came back, as words on the page
  function answerHtml(a, away) {
    if (a == null) return `<p class="wr-quiet-line">${esc(away)}</p>`;
    if (typeof a === 'string') return prose(a);
    if (a.text) return prose(a.text) + centsLine(a.cents);
    return `<p class="wr-quiet-line">${esc(a.said ?? away)}</p>`;
  }

  async function read() {
    showPane('read');
    const text = ta.value.trim();
    if (st.reading) return;
    if (!text) {
      if (!thread.querySelector('.wr-entry')) thread.innerHTML = `<p class="wr-thread-empty">Write a few lines first — then ask, and ${esc(teacher)} will read them.</p>`;
      return;
    }
    if (st.lastRead === text) return; // already read, just as it is
    if (!opts.onReview) {
      entry('wr-a away', esc(teacher), `<p class="wr-quiet-line">${esc(teacher)} can’t read drafts just now. Your writing is kept — ask again later.</p>`);
      return;
    }
    st.reading = true;
    act('read-again').hidden = true;
    const words = judgeWriting(text, []).counts.words;
    const d = entry('wr-a pending', `${esc(teacher)} · your draft, ${words} word${words === 1 ? '' : 's'}`, thinking(`${teacher} is reading…`));
    let a = null;
    let failed = false;
    try {
      a = await opts.onReview(text);
    } catch (e) {
      failed = true;
      console.warn('writer: onReview failed', e);
    }
    st.reading = false;
    if (st.closed) return;
    d.classList.remove('pending');
    d.querySelector('.wr-entry-body').innerHTML = failed ? `<p class="wr-quiet-line">${esc(teacher)} lost the page — ask again in a moment.</p>` : answerHtml(a, `${teacher} can’t read drafts just now. Your writing is kept — ask again later.`);
    if (!failed && a != null && (typeof a === 'string' || a.text)) st.lastRead = text;
    judge();
  }

  async function sendQuestion(q) {
    q = String(q ?? '').trim();
    if (!q || st.asking || !opts.onAsk) return;
    st.asking = true;
    $('askInput').value = '';
    entry('wr-q', 'You', `<p>${esc(q)}</p>`);
    const d = entry('wr-a pending', esc(teacher), thinking(`${teacher} thinks for a moment…`));
    let a = null;
    let failed = false;
    try {
      a = await opts.onAsk(q, ta.value);
    } catch (e) {
      failed = true;
      console.warn('writer: onAsk failed', e);
    }
    st.asking = false;
    if (st.closed) return;
    d.classList.remove('pending');
    d.querySelector('.wr-entry-body').innerHTML = failed ? `<p class="wr-quiet-line">${esc(teacher)} didn’t catch that — ask again in a moment.</p>` : answerHtml(a, `${teacher} can’t hear questions just now — write it in your notebook and ask at the next pause.`);
  }
  $('askForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    sendQuestion($('askInput').value);
  });

  // ----- start over, leave -----

  async function reset() {
    const yes = await ask({
      title: 'Start over?',
      text: 'Your writing will be swapped for the starting text. (Ctrl+Z in the page brings it back.)',
      yes: 'Start over',
      no: 'Keep my writing',
      danger: true,
    });
    if (!yes) return;
    ta.focus();
    ta.select();
    // through the browser's own editing, so Ctrl+Z can undo it
    if (!document.execCommand?.('insertText', false, starter)) ta.value = starter;
    ta.dispatchEvent(new Event('input'));
    ta.setSelectionRange(0, 0);
    statusNote('Back to the start — Ctrl+Z undoes that.');
  }

  async function leave() {
    if (!st.passing) {
      const yes = await ask({
        title: 'Back to class?',
        text: 'That’s fine — your draft is kept. You can finish it the next time you hear this lesson.',
        yes: 'Back to class',
        no: 'Keep writing',
      });
      if (!yes) return;
    }
    close();
  }

  // ----- a small dialog of its own (Esc answers "no") -----

  let dialogAnswer = null;
  function ask({ title, text, yes, no, danger = false }) {
    const dlg = veil.querySelector('.wr-dialog');
    dlg.querySelector('h2').textContent = title;
    dlg.querySelector('p').textContent = text;
    const y = dlg.querySelector('[data-dlg="yes"]');
    const n = dlg.querySelector('[data-dlg="no"]');
    y.textContent = yes;
    n.textContent = no;
    y.classList.toggle('wr-danger', danger);
    veil.hidden = false;
    const back = document.activeElement;
    (danger ? n : y).focus();
    return new Promise((res) => {
      dialogAnswer = (v) => {
        dialogAnswer = null;
        veil.hidden = true;
        if (back && root.contains(back)) back.focus();
        res(v);
      };
    });
  }
  veil.addEventListener('click', (e) => {
    const b = e.target.closest('[data-dlg]');
    if (b) dialogAnswer?.(b.dataset.dlg === 'yes');
    else if (e.target === veil) dialogAnswer?.(false);
  });

  // ----- the buttons -----

  root.addEventListener('click', (e) => {
    const b = e.target.closest('[data-act]');
    if (!b || b.disabled) return;
    const a = b.dataset.act;
    if (a === 'hint') hint();
    else if (a === 'read') st.pane === 'read' ? showPane('task') : read();
    else if (a === 'read-again') read();
    else if (a === 'model') showModel();
    else if (a === 'task') showPane('task');
    else if (a === 'notebook') opts.onNotebook?.();
    else if (a === 'reset') reset();
    else if (a === 'leave') leave();
    else if (a === 'done') close();
  });

  // hold to talk: what he says is written where his cursor is
  const mic = $('mic');
  if (mic) {
    cleanups.push(
      holdToTalk(mic, {
        onInterim: (t) => {
          mic.classList.add('listening');
          statusNote(`Hearing: ${t}`);
        },
        onError: (w) => statusNote(w),
        onFinal: (t) => {
          mic.classList.remove('listening');
          if (!t) return statusNote('I didn’t catch that — try again, or type.');
          ta.focus();
          const before = ta.value.slice(0, ta.selectionStart);
          const words = (before && !/\s$/.test(before) ? ' ' : '') + t;
          if (!document.execCommand?.('insertText', false, words)) {
            const at = ta.selectionStart;
            ta.value = ta.value.slice(0, at) + words + ta.value.slice(ta.selectionEnd);
            ta.dispatchEvent(new Event('input'));
          }
          statusNote('');
        },
      })
    );
  }

  // ----- keys: none reach the game -----

  const focusables = (within) => [...within.querySelectorAll('button, input, textarea, [tabindex]:not([tabindex="-1"])')].filter((el) => !el.disabled && el.offsetParent !== null);
  function key(e) {
    if (e.type === 'keyup') return;
    if (e.key === 'Escape') {
      e.preventDefault();
      if (dialogAnswer) return dialogAnswer(false);
      if (e.target === ta) {
        root.focus({ preventScroll: true });
        statusNote('Esc again to go back to class — your draft is kept.');
        return;
      }
      if (e.target?.dataset?.ref === 'askInput') return ta.focus();
      if (st.pane !== 'task') return showPane('task');
      return leave();
    }
    if (dialogAnswer) {
      if (e.key === 'Tab') {
        const f = focusables(veil);
        const i = f.indexOf(document.activeElement);
        e.preventDefault();
        f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length]?.focus();
      }
      return;
    }
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      if (st.passing) return close();
      const open = (judged ?? judge()).results.filter((r) => !r.pass).length;
      statusNote(`${open} check${open === 1 ? '' : 's'} still to meet — the first open one says why.`);
      return;
    }
    if (e.key === 'Tab') {
      // round and round inside the desk, never out to the game behind
      const f = focusables(root);
      const i = f.indexOf(document.activeElement);
      if (e.shiftKey ? i <= 0 : i === f.length - 1) {
        e.preventDefault();
        f[e.shiftKey ? f.length - 1 : 0]?.focus();
      }
    }
  }
  const onRootKey = (e) => {
    key(e);
    e.stopPropagation();
  };
  root.addEventListener('keydown', onRootKey);
  root.addEventListener('keyup', onRootKey);
  root.addEventListener('keypress', (e) => e.stopPropagation());
  for (const ev of ['wheel', 'pointerdown', 'pointerup', 'pointermove', 'mousedown', 'mouseup', 'mousemove', 'click', 'dblclick', 'contextmenu']) root.addEventListener(ev, (e) => e.stopPropagation());
  // keys that land outside the desk (focus fell to the body) are the desk's too
  const strays = (e) => {
    if (root.contains(e.target)) return;
    const t = e.target;
    if (t === document.body || t === document.documentElement || t === document || t === window) {
      e.stopPropagation();
      key(e);
      if (!e.defaultPrevented) root.focus({ preventScroll: true });
    }
  };
  window.addEventListener('keydown', strays, true);
  window.addEventListener('keyup', strays, true);
  cleanups.push(() => {
    window.removeEventListener('keydown', strays, true);
    window.removeEventListener('keyup', strays, true);
  });
  // a notebook opened over the desk and closed again lets go of these: the desk takes them back
  const hold = () => {
    SCHOOL.sheet = true;
    document.body.classList.add('talk-held');
  };
  root.addEventListener('focusin', hold);

  // ----- open and close -----

  function close() {
    if (st.closed) return;
    st.closed = true;
    pendingSave = pendingSave || ta.value !== (typeof opts.saved === 'string' ? opts.saved : starter);
    flushSave();
    clearTimeout(noteTimer);
    clearTimeout(judgeTimer);
    for (const c of cleanups) {
      try {
        c();
      } catch {}
    }
    const text = ta.value;
    const passed = passes(text, tests);
    root.classList.add('closing');
    const gone = () => {
      root.remove();
      if (!document.querySelector('.sc-overlay, .slate-root, [data-slate-root]')) SCHOOL.sheet = false;
      if (!document.querySelector('.sc-overlay, #sc-ask')) document.body.classList.remove('talk-held');
    };
    if (calm()) gone();
    else setTimeout(gone, 140);
    if (prevFocus && document.contains(prevFocus) && prevFocus !== document.body) prevFocus.focus?.({ preventScroll: true });
    done({ passed, code: text, hintsUsed: st.hintsUsed, modelSeen: st.modelSeen });
  }

  try {
    document.exitPointerLock?.(); // the game's mouse-look lets go of the pointer
  } catch {}
  document.body.append(root);
  hold();
  judge();
  // the caret at the end of what is there, ready to write
  ta.focus({ preventScroll: true });
  ta.setSelectionRange(ta.value.length, ta.value.length);

  return { close, root };
}
