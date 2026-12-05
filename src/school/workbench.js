import './computer.css';
import { makeEditor, SLATE_ICON as ICON, SLATE_CORNER as CORNER } from './computer.js';
import { runJs, runWeb, stopWeb } from './runner.js';
import { SCHOOL } from './session.js';
import { CLASSES, classById } from './catalogue.js';
import { lessonById, lessonIds, lessonCount, loadLessons, loadAll, classOfLesson } from './lessons/index.js';
import { loadBook, chapterMarkdown, chapterName } from './books.js';
import { paperFromDraft, paperFromPage, paperFromNotes, paperFromChapter } from './papers.js';
import { drafts, keepDraft, removeDraft, openDraftId, setOpenDraft, draftsFull, notes, heroName, addPaper, lessonsDone } from '../state/state.js';

// A computer in the Library under the Falls: the slate (computer.js) in a FREE
// mode — no exercise, no tests. A scratch editor where he writes JavaScript
// and runs it (the console beside it), or builds a web page (its preview
// beside it, redrawn as he types). He keeps several drafts, named, in the
// save, so they are there after a reload. And he can PRINT: this draft's
// code, a page he writes (a letter, a plan, a note to a friend), his notes,
// or a chapter's summary — the paper goes to the printer, and he collects it
// from the tray (main.js makes the printer feed it, and adds it to his papers
// when he takes it).
//
//   openWorkbench({ printerName, onPrint }) → Promise<{ printed }>
//       printerName  what the printer is called in the line he is told ('the printer')
//       onPrint(paper)  a PAPER (papers.js) sent to the printer; without it the
//                       paper goes straight into his papers (addPaper)
//     Resolves when he leaves the computer; `printed`: how many papers he sent.
//   workbenchOpen()
//
// The sandbox is the slate's, exactly: JavaScript runs in a Web Worker that
// is killed at its timeout; a web page runs in a frame with
// sandbox="allow-scripts" and nothing more — never allow-same-origin, for the
// game's save and the AI key live in this page's localStorage.
//
// Keys: none reach the game while it is open (stopped at its root, and those
// that land on the bare page are caught on their way). Ctrl+Enter runs,
// Ctrl+S saves, Ctrl+P prints. Esc closes a dialog; in the editor, Esc steps
// out of it (Tab then moves on); Esc anywhere else leaves the computer — his
// drafts are saved as he types, so nothing is lost by leaving.

const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const MAC = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
const MOD = MAC ? '⌘' : 'Ctrl';

export const STARTERS = {
  js: [
    '// Your own program. Write anything, then press Run (Ctrl+Enter).',
    '// Whatever you console.log shows up on the right.',
    '',
    "const place = 'the Library under the Falls';",
    "console.log('Hello from ' + place + '!');",
    '',
  ].join('\n'),
  web: [
    '<!doctype html>',
    '<html>',
    '<head>',
    '  <style>',
    '    body { font-family: Georgia, serif; padding: 16px 24px; background: #fbf6e9; }',
    '    h1 { color: #2f7f7a; }',
    '  </style>',
    '</head>',
    '<body>',
    '  <h1>My page</h1>',
    '  <p>Write anything here. It shows on the right as you type.</p>',
    '</body>',
    '</html>',
    '',
  ].join('\n'),
};

const KIND_WORD = { js: 'JavaScript', web: 'Web page' };
// a lesson's name over its notes (the notes' classes are fetched before they are printed; a
// lesson whose class would not come is named by its number, one nobody knows is a loose note)
const lessonName = (id) => {
  if (!id) return 'Loose notes';
  const cid = classOfLesson(id);
  const c = classById(cid);
  const l = lessonById(id);
  if (l) return `${c?.code ?? ''} · ${l.title}`;
  const n = Number(String(id).slice(cid.length + 1));
  return c && n >= 1 && n <= lessonCount(cid) ? `${c.code} · Lesson ${n}` : 'Loose notes';
};

let current = null;
export const workbenchOpen = () => !!current;

// what he was writing in "A page", kept while the game is open (not saved: it is a page in hand)
let pageInHand = { title: '', body: '' };

export function openWorkbench({ printerName = 'the printer', onPrint = null } = {}) {
  current?.close();
  return new Promise((resolve) => {
    current = buildWorkbench({ printerName, onPrint }, (result) => {
      current = null;
      resolve(result);
    });
  });
}

function buildWorkbench({ printerName, onPrint }, done) {
  const st = { printed: 0, running: false, closed: false, runs: 0 };
  const prevFocus = document.activeElement;
  const cleanups = [];

  // the draft in hand: the last one worked on, else the newest, else a new program
  let draft = drafts().find((d) => d.id === openDraftId()) ?? drafts()[drafts().length - 1] ?? null;
  if (!draft) draft = keepDraft({ name: 'Program 1', lang: 'js', code: STARTERS.js });
  setOpenDraft(draft.id);

  const root = document.createElement('div');
  root.className = `slate-root wb-root kind-${draft.lang}`;
  root.setAttribute('role', 'dialog');
  root.setAttribute('aria-modal', 'true');
  root.setAttribute('aria-labelledby', 'wb-heading');
  root.tabIndex = -1;
  const btn = (act, icon, text, cls = '', title = '') =>
    `<button type="button" class="sl-btn ${cls}" data-act="${act}" aria-label="${esc(title || text)}" title="${esc(title || text)}">${icon}<span class="sl-lbl">${text}</span></button>`;
  root.innerHTML = `
    <div class="slate-frame wb-frame">
      <span class="sl-corner tl">${CORNER}</span><span class="sl-corner tr">${CORNER}</span><span class="sl-corner bl">${CORNER}</span><span class="sl-corner br">${CORNER}</span>
      <header class="slate-bar">
        <div class="slate-title">
          <span class="sl-sigil" aria-hidden="true">${ICON.star}</span>
          <h1 id="wb-heading" class="slate-heading">A library computer</h1>
        </div>
        <div class="slate-tools" role="toolbar" aria-label="Computer tools">
          <button type="button" class="sl-btn sl-run" data-act="run" aria-label="Run (${MOD}+Enter)" title="Run (${MOD}+Enter)">${ICON.run}<span class="sl-lbl">Run</span><kbd class="sl-kbd">${MOD} ↵</kbd></button>
          <div class="wb-kinds" role="group" aria-label="What to write">
            <button type="button" class="wb-kind" data-kind="js" aria-pressed="false">JavaScript</button><button type="button" class="wb-kind" data-kind="web" aria-pressed="false">Web page</button>
          </div>
          <span class="sl-sep" aria-hidden="true"></span>
          ${btn('print', PRINT_ICON, 'Print', 'wb-print', `Print (${MOD}+P)`)}
        </div>
        ${btn('leave', ICON.back, 'Leave the computer', 'sl-leave')}
      </header>
      <div class="slate-body wb-body">
        <section class="sl-brief wb-drafts" aria-label="Your drafts">
          <div class="sl-kicker">Your drafts</div>
          <ul class="wb-list" data-ref="list"></ul>
          <div class="wb-new">
            <button type="button" class="sl-btn sl-small" data-act="new-js">+ New program</button>
            <button type="button" class="sl-btn sl-small" data-act="new-web">+ New page</button>
          </div>
          <p class="wb-note" data-ref="full" hidden>Twenty drafts is the most — throw one away to make room.</p>
          <p class="wb-note">Everything you type is saved as you go. Print it to take it with you.</p>
        </section>
        <section class="sl-work" aria-label="Your code" data-ref="work">
          <div class="sl-status">
            <span data-ref="pos">Ln 1, Col 1</span>
            <span class="sl-dot" aria-hidden="true">·</span>
            <span data-ref="kindName"></span>
            <span class="sl-status-note" data-ref="statusNote" aria-live="polite"></span>
            <span class="sl-saved" data-ref="saved"></span>
          </div>
        </section>
        <section class="sl-out" data-ref="out"></section>
      </div>
    </div>
    <div class="sl-veil" hidden data-ref="veil">
      <div class="sl-dialog wb-dialog" role="dialog" aria-modal="true" aria-labelledby="wb-dlg-title" data-ref="dialog"></div>
    </div>
    <div class="sl-sr" aria-live="polite" data-ref="live"></div>`;

  const $ = (ref) => root.querySelector(`[data-ref="${ref}"]`);
  const act = (name) => root.querySelector(`[data-act="${name}"]`);
  const veil = $('veil');
  const dialog = $('dialog');
  const live = $('live');

  // ----- keeping his work -----

  let editor = null;
  let saveTimer = 0;
  let pending = false;
  const flush = () => {
    clearTimeout(saveTimer);
    if (!pending || !editor) return;
    pending = false;
    keepDraft({ id: draft.id, code: editor.value });
    draft.code = editor.value;
    $('saved').textContent = 'Saved';
    $('saved').className = 'sl-saved ok';
  };
  let noteTimer = 0;
  const statusNote = (words) => {
    $('statusNote').textContent = words;
    clearTimeout(noteTimer);
    noteTimer = setTimeout(() => ($('statusNote').textContent = ''), 6000);
  };

  // ----- the output: a console, or a page and its console -----

  let consoleEl = null;
  let frame = null;
  let previewTimer = 0;
  let previewGen = 0;

  function buildOut(kind) {
    const out = $('out');
    if (frame) stopWeb(frame);
    out.setAttribute('aria-label', kind === 'web' ? 'Your page and its console' : 'The console');
    out.innerHTML =
      kind === 'web'
        ? `<div class="sl-pane-head"><span>Your page</span><span class="sl-meta" data-ref="meta"></span></div>
           <div class="sl-preview"><iframe title="Your page" sandbox="allow-scripts" data-ref="frame"></iframe></div>
           <div class="sl-pane-head sl-sub"><span>Console</span></div>
           <div class="sl-console sl-console-sm" role="log" data-ref="console"></div>`
        : `<div class="sl-pane-head"><span>Console</span><span class="sl-meta" data-ref="meta"></span></div>
           <div class="sl-console" role="log" data-ref="console"></div>`;
    consoleEl = $('console');
    frame = $('frame');
    emptyConsole(kind);
  }
  const emptyConsole = (kind = draft.lang) => {
    consoleEl.innerHTML =
      kind === 'web'
        ? '<p class="sl-empty">Anything your page prints with <code>console.log</code> shows here.</p>'
        : `<p class="sl-empty">Press <strong>Run</strong> (or <kbd>${MOD}</kbd>+<kbd>Enter</kbd>). Whatever your code prints with <code>console.log</code> shows up here.</p>`;
  };
  const addLine = (entry) => {
    consoleEl.querySelector('.sl-empty')?.remove();
    if (entry.kind === 'error' && entry.line !== undefined) return addError(entry.text, entry.friendly, entry.line, entry.name || 'Error');
    const d = document.createElement('div');
    d.className = `sl-line ${entry.kind || 'log'}`;
    d.textContent = entry.text === '' ? ' ' : entry.text;
    consoleEl.append(d);
    consoleEl.scrollTop = consoleEl.scrollHeight;
  };
  function addError(message, friendly, line, name = '') {
    consoleEl.querySelector('.sl-empty')?.remove();
    const card = document.createElement('div');
    card.className = 'sl-errcard';
    card.innerHTML = `
      <div class="sl-err-head">${line ? `<button type="button" class="sl-goto" data-line="${line}" aria-label="Go to line ${line}">Line ${line}</button>` : ''}<span>${esc(name && !/^(Timeout|LoopError)$/.test(name) ? name : 'Stopped')}</span></div>
      ${friendly ? `<div class="sl-err-words">${esc(friendly).replace(/`([^`\n]+)`/g, '<code>$1</code>')}</div>` : ''}
      ${friendly !== message ? `<div class="sl-err-raw">${esc(message)}</div>` : ''}`;
    card.querySelector('.sl-goto')?.addEventListener('click', () => editor.gotoLine(line));
    consoleEl.append(card);
    consoleEl.scrollTop = consoleEl.scrollHeight;
  }

  async function preview() {
    if (draft.lang !== 'web' || st.closed || st.running || !frame) return;
    const gen = ++previewGen;
    consoleEl.innerHTML = '';
    await runWeb(editor.value, [], { frame, onLog: addLine });
    if (gen === previewGen && !st.running && !consoleEl.children.length) emptyConsole('web');
  }

  async function run() {
    if (st.running || st.closed) return;
    st.running = true;
    st.runs++;
    act('run').classList.add('busy');
    root.classList.add('running');
    pending = true;
    flush();
    clearTimeout(previewTimer);
    previewGen++;
    consoleEl.innerHTML = '';
    const code = editor.value;
    const kind = draft.lang;
    let r;
    try {
      r = kind === 'web' ? await runWeb(code, [], { frame, onLog: addLine }) : await runJs(code, []);
    } catch (e) {
      r = { error: String(e?.message ?? e), friendly: null, errorLine: null, entries: [] };
    }
    st.running = false;
    act('run').classList.remove('busy');
    root.classList.remove('running');
    if (st.closed || kind !== draft.lang) return;
    if (kind === 'js') {
      for (const e of r.entries ?? []) addLine(e);
      if (r.more) addLine({ kind: 'info', text: `…and ${r.more} more line${r.more === 1 ? '' : 's'}` });
    }
    if (r.error && (kind === 'js' || r.timedOut)) addError(r.error, r.friendly, r.errorLine, r.errorName);
    editor.markError(r.errorLine ?? null, r.errorLine ? String(r.friendly || r.error).split(/ — |\. /)[0].replace(/`/g, '').slice(0, 70) : '');
    if (!consoleEl.children.length) consoleEl.innerHTML = `<p class="sl-empty">${kind === 'web' ? 'Your page printed nothing.' : 'Your code ran and printed nothing. (Use <code>console.log</code> to print.)'}</p>`;
    const meta = $('meta');
    if (meta) meta.textContent = `Run ${st.runs}${r.timedOut ? ' · stopped' : r.ms !== undefined ? ` · ${Math.max(1, Math.round(r.ms))} ms` : ''}`;
    live.textContent = r.error ? `Your code stopped with an error${r.errorLine ? ` on line ${r.errorLine}` : ''}.` : 'Ran.';
  }

  // ----- the drafts -----

  function drawList() {
    const list = drafts();
    $('list').innerHTML = list
      .map((d) =>
        d.id === renamingId
          ? `<li class="wb-item on"><input type="text" class="wb-rename" data-ref="rename" value="${esc(d.name)}" maxlength="40" aria-label="The draft's name" /></li>`
          : `<li class="wb-item${d.id === draft.id ? ' on' : ''}"><button type="button" class="wb-open" data-open="${esc(d.id)}" aria-pressed="${d.id === draft.id}"><span class="wb-tag ${d.lang}">${d.lang === 'web' ? 'Page' : 'JS'}</span><span class="wb-name">${esc(d.name)}</span></button>${
              d.id === draft.id ? `<span class="wb-item-tools"><button type="button" class="wb-mini" data-act="rename" title="Rename this draft">Rename</button><button type="button" class="wb-mini" data-act="toss" title="Throw this draft away">Throw away</button></span>` : ''
            }</li>`
      )
      .join('');
    const full = draftsFull();
    act('new-js').disabled = act('new-web').disabled = full;
    $('full').hidden = !full;
    root.querySelectorAll('[data-kind]').forEach((b) => {
      const on = b.dataset.kind === draft.lang;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', String(on));
    });
    const inp = $('rename');
    if (inp) {
      inp.focus();
      inp.select();
    }
  }
  let renamingId = null;

  // open a draft: the editor and the output made afresh for its kind
  function openDraft(d, { focus = true } = {}) {
    if (editor) {
      pending = pending || editor.value !== draft.code;
      flush();
      editor.destroy();
      editor.el.remove();
    }
    draft = d;
    setOpenDraft(d.id);
    root.classList.toggle('kind-js', d.lang === 'js');
    root.classList.toggle('kind-web', d.lang === 'web');
    $('kindName').textContent = KIND_WORD[d.lang];
    $('saved').textContent = '';
    editor = makeEditor({
      kind: d.lang,
      value: d.code ?? '',
      label: d.lang === 'web' ? 'Your page’s HTML' : 'Your JavaScript',
      onInput: () => {
        pending = true;
        $('saved').textContent = 'Saving…';
        $('saved').className = 'sl-saved';
        clearTimeout(saveTimer);
        saveTimer = setTimeout(flush, 600);
        if (draft.lang === 'web') {
          clearTimeout(previewTimer);
          if (!/<script/i.test(editor.value)) previewTimer = setTimeout(preview, 700);
        }
      },
      onRun: () => run(),
      onSaveNow: () => {
        pending = true;
        flush();
        statusNote('Saved.');
      },
      onCaret: (line, col) => ($('pos').textContent = `Ln ${line}, Col ${col}`),
    });
    $('work').prepend(editor.el);
    buildOut(d.lang);
    drawList();
    if (focus) editor.focus(true);
    if (d.lang === 'web') preview();
  }

  const nameFor = (lang) => {
    const base = lang === 'web' ? 'Page' : 'Program';
    const taken = new Set(drafts().map((d) => d.name));
    let n = drafts().filter((d) => d.lang === lang).length + 1;
    while (taken.has(`${base} ${n}`)) n++;
    return `${base} ${n}`;
  };

  function newDraft(lang) {
    const d = keepDraft({ name: nameFor(lang), lang, code: STARTERS[lang] });
    if (!d) return statusNote('Twenty drafts is the most — throw one away first.');
    openDraft(d);
    statusNote(`A new ${lang === 'web' ? 'page' : 'program'}: “${d.name}”.`);
  }

  // the switch at the top: the newest draft of that kind, or a new one
  function switchKind(lang) {
    if (lang === draft.lang) return;
    const mine = drafts().filter((d) => d.lang === lang);
    if (mine.length) openDraft(mine[mine.length - 1]);
    else newDraft(lang);
  }

  function saveRename() {
    const inp = $('rename');
    if (!inp) return;
    const name = inp.value.trim();
    if (name) {
      const d = keepDraft({ id: renamingId, name });
      if (d && d.id === draft.id) draft.name = d.name;
    }
    renamingId = null;
    drawList();
    root.querySelector(`[data-open="${CSS.escape(draft.id)}"]`)?.focus();
  }

  async function toss() {
    const yes = await confirmBox({ title: 'Throw this draft away?', text: `“${draft.name}” will be gone for good. (Print it first if you want to keep a copy.)`, yes: 'Throw it away', no: 'Keep it', danger: true });
    if (!yes) return;
    const gone = draft;
    removeDraft(gone.id);
    editor.destroy();
    editor.el.remove();
    editor = null;
    pending = false;
    const left = drafts();
    const nextUp = left.find((d) => d.lang === gone.lang) ?? left[left.length - 1] ?? keepDraft({ name: nameFor(gone.lang), lang: gone.lang, code: STARTERS[gone.lang] });
    openDraft(nextUp);
    statusNote(`“${gone.name}” thrown away.`);
  }

  // ----- a dialog of its own (Esc answers "no", or goes back) -----

  let dialogBack = null; // what Esc does while a dialog is open
  const openDialog = (html, back) => {
    dialog.onclick = dialog.onkeydown = null;
    dialog.innerHTML = html;
    veil.hidden = false;
    dialogBack = back;
    setTimeout(() => (dialog.querySelector('[data-first]') ?? dialog.querySelector('button')).focus({ preventScroll: true }), 20);
  };
  const shutDialog = () => {
    veil.hidden = true;
    dialog.onclick = dialog.onkeydown = null;
    dialog.innerHTML = '';
    dialogBack = null;
    editor?.focus();
  };

  function confirmBox({ title, text, yes, no, danger = false }) {
    return new Promise((res) => {
      const answer = (v) => {
        shutDialog();
        res(v);
      };
      openDialog(
        `<h2 id="wb-dlg-title">${esc(title)}</h2><p>${esc(text)}</p>
         <div class="sl-dlg-acts"><button type="button" class="sl-btn sl-quiet" data-dlg="no" ${danger ? 'data-first' : ''}>${esc(no)}</button><button type="button" class="sl-btn ${danger ? 'sl-danger' : 'sl-primary'}" data-dlg="yes" ${danger ? '' : 'data-first'}>${esc(yes)}</button></div>`,
        () => answer(false)
      );
      dialog.onclick = (e) => {
        const b = e.target.closest('[data-dlg]');
        if (b) answer(b.dataset.dlg === 'yes');
      };
    });
  }

  // ----- printing -----

  const PRINT_CHOICES = () => {
    const n = notes().length;
    const heard = lessonsDone().length;
    return [
      { id: 'code', title: 'This draft', about: `“${draft.name}” — its ${draft.lang === 'web' ? 'page' : 'code'}, as it is now` },
      { id: 'page', title: 'A page', about: 'Write a letter, a plan, or a note to a friend' },
      { id: 'notes', title: 'My notes', about: n ? `Everything in your notebook — ${n} note${n === 1 ? '' : 's'}` : 'Nothing in your notebook yet', off: !n },
      { id: 'chapter', title: 'A chapter’s summary', about: heard ? 'What to remember from a lesson, its words and its homework' : 'What to remember from any lesson in the library' },
    ];
  };

  function printMenu() {
    flush();
    openDialog(
      `<h2 id="wb-dlg-title">Print</h2>
       <p>What would you like to print? You’ll collect it from ${esc(printerName)}’s tray.</p>
       <div class="wb-choices">${PRINT_CHOICES()
         .map((c, i) => `<button type="button" class="wb-choice" data-print="${c.id}" ${c.off ? 'disabled' : ''} ${i === 0 ? 'data-first' : ''}><span class="wb-choice-n">${i + 1}</span><span class="wb-choice-t">${esc(c.title)}</span><span class="wb-choice-a">${esc(c.about)}</span></button>`)
         .join('')}</div>
       <div class="sl-dlg-acts"><button type="button" class="sl-btn sl-quiet" data-dlg="cancel">Cancel</button></div>`,
      shutDialog
    );
    dialog.onclick = (e) => {
      const c = e.target.closest('[data-print]');
      if (c && !c.disabled) return choose(c.dataset.print);
      if (e.target.closest('[data-dlg="cancel"]')) shutDialog();
    };
    dialog.onkeydown = (e) => {
      if (/^[1-4]$/.test(e.key) && !e.target.closest('input, textarea, select')) {
        const c = dialog.querySelectorAll('[data-print]')[Number(e.key) - 1];
        if (c && !c.disabled) {
          e.preventDefault();
          choose(c.dataset.print);
        }
      }
    };
  }

  function choose(kind) {
    dialog.onkeydown = null;
    const author = heroName() || null;
    if (kind === 'code') return send(paperFromDraft({ ...draft, code: editor.value }, author));
    if (kind === 'notes') {
      // the notes are printed under their lessons' names: those lessons' classes are fetched first
      dialog.onclick = null;
      return loadAll(notes().map((n) => n.lesson).filter(Boolean).map(classOfLesson)).then(() => send(paperFromNotes(notes(), lessonName, author)));
    }
    if (kind === 'page') return writePage();
    if (kind === 'chapter') return pickChapter();
  }

  function writePage() {
    openDialog(
      `<h2 id="wb-dlg-title">A page</h2>
       <p>Anything you like: a letter, a plan for the week, a note to a friend.</p>
       <label class="wb-field"><span>Title</span><input type="text" data-ref="pageTitle" maxlength="80" placeholder="e.g. A letter home" value="${esc(pageInHand.title)}" data-first /></label>
       <label class="wb-field"><span>The page</span><textarea data-ref="pageBody" rows="9" placeholder="Write here…">${esc(pageInHand.body)}</textarea></label>
       <p class="wb-hint" data-ref="pageHint">${esc(heroName() ? `Signed “${heroName()}”.` : 'It will print without a name — tell a neighbor yours.')}</p>
       <div class="sl-dlg-acts"><button type="button" class="sl-btn sl-quiet" data-dlg="back">Back</button><button type="button" class="sl-btn sl-primary" data-dlg="print">Print it</button></div>`,
      printMenu
    );
    const t = $('pageTitle');
    const b = $('pageBody');
    const keep = () => (pageInHand = { title: t.value, body: b.value });
    t.addEventListener('input', keep);
    b.addEventListener('input', keep);
    dialog.onclick = (e) => {
      if (e.target.closest('[data-dlg="back"]')) return printMenu();
      if (!e.target.closest('[data-dlg="print"]')) return;
      const paper = paperFromPage({ title: t.value, body: b.value }, heroName() || null);
      if (!paper || !b.value.trim()) {
        $('pageHint').textContent = 'Write something on the page first.';
        b.focus();
        return;
      }
      pageInHand = { title: '', body: '' };
      send(paper);
    };
  }

  // A chapter's summary: the class, then its chapter. A class's chapters are
  // numbered at once (the manifest knows how many it has); their titles are
  // written in when that class's lessons have been fetched. It opens on the
  // lesson he heard last.
  function pickChapter() {
    const heard = new Set(lessonsDone());
    const lastHeard = [...heard].pop() ?? null;
    const shelf = CLASSES.filter((c) => lessonCount(c.id));
    const mine = (lastHeard && shelf.find((c) => c.id === classOfLesson(lastHeard))) || shelf[0];
    openDialog(
      `<h2 id="wb-dlg-title">A chapter’s summary</h2>
       <p>What to remember from a lesson, its words, and its homework — on one sheet to keep. (✓ heard in class)</p>
       <label class="wb-field"><span>Which class</span><select data-ref="chapterClass" data-first>${shelf.map((c) => `<option value="${esc(c.id)}"${c === mine ? ' selected' : ''}>${esc(`${c.code} · ${c.title}`)}</option>`).join('')}</select></label>
       <label class="wb-field"><span>Which chapter</span><select data-ref="chapter"></select></label>
       <p class="wb-hint" data-ref="chapterHint"></p>
       <div class="sl-dlg-acts"><button type="button" class="sl-btn sl-quiet" data-dlg="back">Back</button><button type="button" class="sl-btn sl-primary" data-dlg="print">Print it</button></div>`,
      printMenu
    );
    const classSel = $('chapterClass');
    const chapterSel = $('chapter');
    const list = (pick = chapterSel.value) => {
      chapterSel.innerHTML = lessonIds(classSel.value)
        .map((id, i) => `<option value="${esc(id)}"${id === pick ? ' selected' : ''}>Chapter ${i + 1}${lessonById(id) ? ` — ${esc(lessonById(id).title)}` : ''}${heard.has(id) ? ' ✓' : ''}</option>`)
        .join('');
    };
    const showClass = (pick) => {
      const cid = classSel.value;
      list(pick);
      loadLessons(cid).then(() => {
        if (chapterSel.isConnected && classSel.value === cid) list();
      });
    };
    classSel.addEventListener('change', () => showClass(null));
    showClass(lastHeard);
    dialog.onclick = async (e) => {
      if (e.target.closest('[data-dlg="back"]')) return printMenu();
      if (!e.target.closest('[data-dlg="print"]')) return;
      const id = chapterSel.value;
      const book = await loadBook(classOfLesson(id));
      const chapter = book?.chapters.find((c) => c.id === id);
      if (!chapterSel.isConnected) return; // (he went back, or left, while it was fetched)
      if (!chapter) {
        $('chapterHint').textContent = 'That chapter could not be fetched just now. Try again in a moment.';
        return;
      }
      send(paperFromChapter({ title: chapterName(book, chapter), body: chapterMarkdown(book, chapter) }, heroName() || null));
    };
  }

  function send(paper) {
    if (!paper) return printMenu();
    st.printed++;
    let line;
    if (onPrint) {
      try {
        onPrint(paper);
      } catch (e) {
        console.warn('workbench: onPrint failed', e);
      }
      line = `Sent to ${printerName} — collect it from the tray.`;
    } else {
      addPaper(paper);
      line = 'Printed — it’s with your papers.';
    }
    live.textContent = line;
    openDialog(
      `<div class="wb-sent"><span class="wb-sent-sheet" aria-hidden="true"></span><div><h2 id="wb-dlg-title">${esc(line)}</h2><p>“${esc(paper.title)}”</p></div></div>
       <div class="sl-dlg-acts"><button type="button" class="sl-btn sl-quiet" data-dlg="leave">Leave the computer</button><button type="button" class="sl-btn sl-primary" data-dlg="stay" data-first>Keep working</button></div>`,
      shutDialog
    );
    dialog.onclick = (e) => {
      if (e.target.closest('[data-dlg="stay"]')) shutDialog();
      else if (e.target.closest('[data-dlg="leave"]')) close();
    };
  }

  // ----- the buttons -----

  root.addEventListener('click', (e) => {
    const k = e.target.closest('[data-kind]');
    if (k) return switchKind(k.dataset.kind);
    const o = e.target.closest('[data-open]');
    if (o) {
      const d = drafts().find((x) => x.id === o.dataset.open);
      if (d && d.id !== draft.id) openDraft(d);
      return;
    }
    const b = e.target.closest('[data-act]');
    if (!b || b.disabled) return;
    const a = b.dataset.act;
    if (a === 'run') run();
    else if (a === 'print') printMenu();
    else if (a === 'leave') close();
    else if (a === 'new-js') newDraft('js');
    else if (a === 'new-web') newDraft('web');
    else if (a === 'rename') {
      renamingId = draft.id;
      drawList();
    } else if (a === 'toss') toss();
  });
  veil.addEventListener('click', (e) => {
    if (e.target === veil) dialogBack?.();
  });

  // ----- keys: none reach the game -----

  const focusables = (within) => [...within.querySelectorAll('button, input, textarea, select, iframe, [tabindex]:not([tabindex="-1"])')].filter((el) => !el.disabled && el.offsetParent !== null);
  function key(e) {
    if (e.type === 'keyup') return;
    const mod = e.ctrlKey || e.metaKey;
    const inRename = e.target?.dataset?.ref === 'rename';
    if (inRename) {
      if (e.key === 'Enter') {
        e.preventDefault();
        saveRename();
      } else if (e.key === 'Escape') {
        e.preventDefault();
        renamingId = null;
        drawList();
      }
      return;
    }
    if (e.key === 'Escape') {
      e.preventDefault();
      if (dialogBack) return dialogBack();
      if (editor && e.target === editor.ta) {
        root.focus({ preventScroll: true });
        statusNote('Esc again to leave the computer — your work is saved.');
        return;
      }
      return close();
    }
    if (mod && (e.key === 'p' || e.key === 'P')) {
      e.preventDefault();
      if (!dialogBack) printMenu();
      return;
    }
    if (!dialogBack && mod && e.key === 'Enter') {
      e.preventDefault();
      run();
      return;
    }
    if (e.key === 'Tab') {
      // round and round inside the computer (or its dialog), never out to the game
      const within = dialogBack ? veil : root;
      const f = focusables(within);
      const i = f.indexOf(document.activeElement);
      if (dialogBack && i < 0) {
        e.preventDefault();
        f[0]?.focus();
      } else if (e.shiftKey ? i <= 0 : i === f.length - 1) {
        e.preventDefault();
        f[e.shiftKey ? f.length - 1 : 0]?.focus();
      }
    }
  }
  const onRootKey = (e) => {
    if (!(e.defaultPrevented && e.key !== 'Escape')) key(e);
    e.stopPropagation();
  };
  root.addEventListener('keydown', onRootKey);
  root.addEventListener('keyup', onRootKey);
  root.addEventListener('keypress', (e) => e.stopPropagation());
  root.addEventListener('focusout', (e) => {
    if (e.target?.dataset?.ref === 'rename' && renamingId && !root.contains(e.relatedTarget)) saveRename();
  });
  for (const ev of ['wheel', 'pointerdown', 'pointerup', 'pointermove', 'mousedown', 'mouseup', 'mousemove', 'click', 'dblclick', 'contextmenu']) root.addEventListener(ev, (e) => e.stopPropagation());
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

  // ----- open and close -----

  function close() {
    if (st.closed) return;
    if (renamingId) saveRename();
    pending = pending || (editor && editor.value !== draft.code);
    flush();
    st.closed = true;
    clearTimeout(previewTimer);
    clearTimeout(noteTimer);
    if (frame) stopWeb(frame);
    for (const c of cleanups) {
      try {
        c();
      } catch {}
    }
    editor?.destroy();
    root.classList.add('closing');
    const gone = () => {
      root.remove();
      if (!document.querySelector('.sc-overlay, .slate-root')) SCHOOL.sheet = false;
    };
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) gone();
    else setTimeout(gone, 140);
    if (prevFocus && document.contains(prevFocus) && prevFocus !== document.body) prevFocus.focus?.({ preventScroll: true });
    done({ printed: st.printed });
  }

  try {
    document.exitPointerLock?.();
  } catch {}
  document.body.append(root);
  SCHOOL.sheet = true;
  openDraft(draft);

  return { close, root };
}

const PRINT_ICON = `<svg viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M5.5 7.5V3h9v4.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><rect x="2.5" y="7.5" width="15" height="7" rx="1.4" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M5.5 12h9v5h-9z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><circle cx="14.6" cy="10" r=".9" fill="currentColor"/></svg>`;
