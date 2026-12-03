import './school.css';
import { esc, rich } from './rich.js';
import { notes, addNote, editNote, removeNote, askedQuestions, lessonsDone, heroName, school } from '../state/state.js';
import { HALLS, ROOMS, UNIVERSITY, MAJORS, GEN_ED, classById, classesOfHall, roomsOfHall, hallFor, isGenEd, majorById, codeRange } from './catalogue.js';
import { lessonById, lessonsOf, lessonIds, lessonCount, loadAll, classOfLesson } from './lessons/index.js';
import { voiceSupported, holdToTalk } from './voice.js';
import { SCHOOL } from './session.js';
import { paperStack } from './library.js';
import { finishedClass, classProgress } from './progress.js'; // (finished = every lesson heard AND its final test passed)

// The notebook: what he has written in his own words, lesson by lesson; the
// words he has met (a glossary from every lesson heard); the questions he
// asked and what he was told; and the homework. It is his to carry out of the
// game — "Download my notes" writes the whole of it as a Markdown file he can
// open anywhere, and "Copy" puts it on the clipboard.
//
//   writeNote({ prompt, example, lesson, title, voice }) → Promise<text | null>
//       the professor has asked for a note: a sheet with her prompt and a
//       ruled page; saved to the notebook on "Save" (null: skipped)
//   openNotebook({ tab }) → Promise                    the whole notebook, until it is closed
//       tab: 'notes' | 'words' | 'asked' | 'homework' | 'papers' (the papers printed at the library)
//   openCatalogue({ hall }) → Promise                  the course catalogue, a hall at a time (below)
//   notebookOpen()
//   notebookMarkdown() → text      the whole notebook as Markdown — AT ONCE, from the lessons loaded
//   loadNotebook() → Promise       every class the notebook reads from, fetched
//
// A class's lessons are fetched when they are wanted (lessonLoader.js), and the
// notebook reads from every class he has heard a lesson of: it opens at once
// with what is loaded, sends for the rest, and draws its page again when they
// are in (till then a lesson not yet loaded is named by its number: "CS 101 ·
// Lesson 2"). Copy and Download wait for them. The course catalogue counts
// from the manifest and fetches nothing.
//
// While a sheet is open the speech box keeps its keys to itself (body.talk-held).

let open = null; // the sheet showing: { root, close }

export const notebookOpen = () => open !== null;

function mount(html, { narrow = false } = {}) {
  const root = document.createElement('div');
  root.className = 'sc-overlay';
  root.innerHTML = `<div class="sc-card sc-sheet${narrow ? ' narrow' : ''}" role="dialog" aria-modal="true">${html}</div>`;
  // what is typed here is his, and goes nowhere else in the game
  root.addEventListener('keydown', (e) => e.stopPropagation());
  root.addEventListener('keyup', (e) => e.stopPropagation());
  document.body.appendChild(root);
  document.body.classList.add('talk-held');
  SCHOOL.sheet = true;
  return root;
}

function unmount(root) {
  root.remove();
  if (!document.querySelector('.sc-overlay')) {
    SCHOOL.sheet = false;
    if (!document.getElementById('sc-ask')) document.body.classList.remove('talk-held'); // (the question box still open keeps the talk's keys held)
  }
}

// a mic that writes into a textarea (hold to talk), if this browser can hear
function wireMic(root, textarea) {
  const btn = root.querySelector('[data-mic]');
  const heard = root.querySelector('[data-heard]');
  if (!btn) return () => {};
  if (!voiceSupported()) {
    btn.remove();
    return () => {};
  }
  return holdToTalk(btn, {
    onInterim: (t) => (heard.textContent = t),
    onError: (w) => (heard.textContent = w),
    onFinal: (t) => {
      heard.textContent = '';
      if (!t) return;
      const v = textarea.value;
      textarea.value = v + (v && !/\s$/.test(v) ? ' ' : '') + t;
      textarea.focus();
    },
  });
}

export function writeNote({ prompt, example = '', lesson = null, title = 'Your notebook', voice = true, button = 'Save to my notebook', keep = true } = {}) {
  return new Promise((resolve) => {
    const root = mount(
      `<h2>${esc(title)}</h2>
       <p class="sc-sub">In your own words — writing it is how it sticks.</p>
       <div class="sc-body">
         <p class="sc-prompt">${rich(prompt)}</p>
         ${example ? `<p class="sc-example">For example: ${esc(example)}</p>` : ''}
         <textarea data-text placeholder="Write here…" aria-label="Your note"></textarea>
         <div class="sc-heard" data-heard></div>
       </div>
       <div class="sc-foot">
         ${voice ? '<button class="sc-btn sc-mic" data-mic title="Hold to talk, let go to stop">Hold to talk</button>' : ''}
         <span class="sc-left">Ctrl + Enter saves</span>
         <button class="sc-btn quiet" data-skip>Skip for now</button>
         <button class="sc-btn primary" data-save>${esc(button)}</button>
       </div>`,
      { narrow: true }
    );
    const ta = root.querySelector('[data-text]');
    const detach = wireMic(root, ta);
    const under = open; // the sheet this one is laid over (the notebook, for an edit): it is open again after
    const done = (text) => {
      detach();
      unmount(root);
      open = under;
      if (under) SCHOOL.sheet = true;
      resolve(text);
    };
    const saveIt = () => {
      const t = ta.value.trim();
      if (!t) {
        ta.focus();
        ta.placeholder = 'Write a line first — or skip it for now.';
        return;
      }
      if (keep) addNote({ lesson, prompt, text: t });
      done(t);
    };
    root.querySelector('[data-save]').addEventListener('click', saveIt);
    root.querySelector('[data-skip]').addEventListener('click', () => done(null));
    ta.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) saveIt();
      if (e.key === 'Escape') done(null);
    });
    open = { root, close: () => done(null) };
    setTimeout(() => ta.focus(), 60);
  });
}

// ---------- the whole notebook ----------

const lessonName = (id) => {
  if (!id) return 'Loose notes';
  const cid = classOfLesson(id);
  const c = classById(cid);
  const l = lessonById(id);
  if (l) return `${c?.code ?? ''} · ${l.title}`;
  // its class's lessons are not loaded (yet): by its number — a lesson nobody knows is a loose note, as ever
  const n = Number(String(id).slice(cid.length + 1));
  return c && n >= 1 && n <= lessonCount(cid) ? `${c.code} · Lesson ${n}` : 'Loose notes';
};

// the classes the notebook reads from: of every lesson he has heard, written in or asked about
const classesRead = () => [...new Set([...lessonsDone(), ...notes().map((n) => n.lesson), ...askedQuestions().map((q) => q.lesson)].filter(Boolean).map(classOfLesson))];
// are any of them still to fetch?
const lessonsOwed = () => classesRead().some((id) => lessonCount(id) && !lessonsOf(id).length);
// all of them fetched: after it the notebook is whole (its words, its homework, every lesson's name)
export const loadNotebook = () => loadAll(classesRead());

function notesHtml() {
  const all = notes();
  if (!all.length) return '<p class="sc-empty">Nothing written yet. When a professor asks you to write something down, it lands here — and you can write your own notes below any time.</p>';
  const groups = new Map();
  for (const n of all) {
    const k = n.lesson ?? '';
    if (!groups.has(k)) groups.set(k, []);
    groups.get(k).push(n);
  }
  return [...groups.entries()]
    .map(([lesson, list]) => `<div class="sc-lesson-notes"><h4>${esc(lessonName(lesson))}</h4>${list
      .map((n) => `<div class="sc-note" data-note="${esc(n.id)}">${n.prompt ? `<span class="sc-note-prompt">${esc(n.prompt)}</span>` : ''}<span class="sc-note-text">${esc(n.text)}</span><span class="sc-note-tools"><button data-edit="${esc(n.id)}">Edit</button><button data-del="${esc(n.id)}">Remove</button></span></div>`)
      .join('')}</div>`)
    .join('');
}

// every word from every lesson he has heard, once each (the first meaning met)
function glossary() {
  const seen = new Map();
  for (const id of lessonsDone()) {
    const l = lessonById(id);
    for (const w of l?.words ?? []) {
      const k = w.term.toLowerCase();
      if (!seen.has(k)) seen.set(k, w);
    }
  }
  return [...seen.values()].sort((a, b) => a.term.localeCompare(b.term));
}

function glossaryHtml() {
  const words = glossary();
  if (!words.length) return '<p class="sc-empty">The words you learn in class collect here as you finish lessons.</p>';
  return `<dl class="sc-gloss">${words.map((w) => `<dt>${rich(w.term).replace(/^<p>|<\/p>$/g, '')}</dt><dd>${esc(w.means)}</dd>`).join('')}</dl>`;
}

function askedHtml() {
  const qs = askedQuestions();
  if (!qs.length) return '<p class="sc-empty">Questions you ask your professors — and their answers — are kept here. Ask often: hold V in class.</p>';
  return [...qs]
    .reverse()
    .map((q) => `<div class="sc-note"><span class="sc-note-prompt">${esc(lessonName(q.lesson))}</span><span class="sc-note-text"><b>${esc(q.q)}</b></span>${rich(q.a)}</div>`)
    .join('');
}

function homeworkHtml() {
  const done = lessonsDone();
  if (!done.length) return '<p class="sc-empty">Each lesson ends with homework you do on your own computer. It collects here.</p>';
  return done
    .map((id) => lessonById(id))
    .filter(Boolean)
    .map((l) => `<div class="sc-hw"><b>${esc(lessonName(l.id))} — ${esc(l.homework.deed)}</b>${rich(l.homework.how)}${l.homework.link ? `<p><a href="${esc(l.homework.link)}" target="_blank" rel="noopener">${esc(l.homework.link)}</a></p>` : ''}</div>`)
    .join('');
}

// the whole notebook as Markdown, to take anywhere (from the lessons loaded: loadNotebook() first makes it whole)
export function notebookMarkdown() {
  const out = [`# ${heroName() ? `${heroName()}'s` : 'My'} notebook — Highstrand University`, ''];
  const all = notes();
  const by = new Map();
  for (const n of all) {
    const k = n.lesson ?? '';
    if (!by.has(k)) by.set(k, []);
    by.get(k).push(n);
  }
  out.push('## Notes', '');
  if (!all.length) out.push('_None yet._', '');
  for (const [lesson, list] of by) {
    out.push(`### ${lessonName(lesson)}`, '');
    for (const n of list) {
      if (n.prompt) out.push(`> ${n.prompt.replace(/\n/g, ' ')}`, '');
      out.push(n.text, '');
    }
  }
  const words = glossary();
  if (words.length) {
    out.push('## Words', '');
    for (const w of words) out.push(`- **${w.term}** — ${w.means}`);
    out.push('');
  }
  const qs = askedQuestions();
  if (qs.length) {
    out.push('## Questions I asked', '');
    for (const q of qs) out.push(`**Q (${lessonName(q.lesson)}):** ${q.q}`, '', q.a, '');
  }
  const done = lessonsDone().map(lessonById).filter(Boolean);
  if (done.length) {
    out.push('## Homework', '');
    for (const l of done) out.push(`### ${lessonName(l.id)} — ${l.homework.deed}`, '', l.homework.how, ...(l.homework.link ? ['', l.homework.link] : []), '');
  }
  return out.join('\n');
}

export function openNotebook({ tab = 'notes' } = {}) {
  if (open) open.close();
  return new Promise((resolve) => {
    const root = mount(`
      <h2>Your notebook</h2>
      <p class="sc-sub">Highstrand University — ${lessonsDone().length} lesson${lessonsDone().length === 1 ? '' : 's'} heard, ${notes().length} note${notes().length === 1 ? '' : 's'} written</p>
      <div class="sc-tabs" role="tablist">
        <button data-tab="notes">Notes</button><button data-tab="words">Words</button><button data-tab="asked">Questions</button><button data-tab="homework">Homework</button><button data-tab="papers">Papers</button>
      </div>
      <div class="sc-body" data-body></div>
      <div class="sc-write hidden" data-write>
        <textarea data-text placeholder="A note of your own…" aria-label="A new note" style="min-height:90px"></textarea>
      </div>
      <div class="sc-foot">
        <span class="sc-left" data-said></span>
        <button class="sc-btn" data-copy>Copy all</button>
        <button class="sc-btn" data-download>Download my notes (.md)</button>
        <button class="sc-btn" data-new>Write a note</button>
        <button class="sc-btn primary" data-close>Close</button>
      </div>`);
    const body = root.querySelector('[data-body]');
    const write = root.querySelector('[data-write]');
    const ta = root.querySelector('[data-text]');
    const said = root.querySelector('[data-said]');
    let current = tab;
    const show = (t) => {
      current = t;
      root.querySelectorAll('[data-tab]').forEach((b) => b.classList.toggle('on', b.dataset.tab === t));
      if (t === 'papers') {
        // the papers he printed at the library (library.js draws them, and keeps its own clicks:
        // a fresh element each time, so they are never bound twice)
        const host = document.createElement('div');
        body.replaceChildren(host);
        paperStack(host, { compact: true, onSay: (w) => (said.textContent = w) });
        return;
      }
      body.innerHTML = t === 'words' ? glossaryHtml() : t === 'asked' ? askedHtml() : t === 'homework' ? homeworkHtml() : notesHtml();
    };
    show(tab);
    // lessons still to fetch: the page is drawn again when they are in (his papers have no need of them)
    if (lessonsOwed()) {
      loadNotebook().then(() => {
        if (open?.root === root && current !== 'papers') show(current);
      });
    }
    const close = () => {
      unmount(root);
      open = null;
      resolve();
    };
    root.addEventListener('click', async (e) => {
      const t = e.target.closest('[data-tab]');
      if (t) return show(t.dataset.tab);
      if (e.target.closest('[data-close]')) return close();
      const del = e.target.closest('[data-del]');
      if (del) {
        if (confirm('Remove this note?')) removeNote(del.dataset.del);
        return show(current);
      }
      const ed = e.target.closest('[data-edit]');
      if (ed) {
        const n = notes().find((x) => x.id === ed.dataset.edit);
        const text = await writeNote({ prompt: n?.prompt || 'Your note', lesson: n?.lesson, title: 'Edit a note', keep: false, button: 'Save' });
        if (text !== null) editNote(ed.dataset.edit, text);
        // the editor was its own sheet: this one is still here underneath
        document.body.classList.add('talk-held');
        return show(current);
      }
      if (e.target.closest('[data-new]')) {
        if (write.classList.contains('hidden')) {
          write.classList.remove('hidden');
          ta.focus();
          e.target.textContent = 'Save the note';
        } else {
          if (ta.value.trim()) addNote({ lesson: null, text: ta.value });
          ta.value = '';
          write.classList.add('hidden');
          e.target.textContent = 'Write a note';
          show('notes');
        }
        return;
      }
      if (e.target.closest('[data-copy]')) {
        await loadNotebook();
        try {
          await navigator.clipboard.writeText(notebookMarkdown());
          said.textContent = 'Copied — paste it anywhere.';
        } catch {
          said.textContent = 'This browser would not copy. Use Download instead.';
        }
        return;
      }
      if (e.target.closest('[data-download]')) {
        await loadNotebook();
        const blob = new Blob([notebookMarkdown()], { type: 'text/markdown' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'highstrand-notebook.md';
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(a.href), 1000);
        said.textContent = 'Saved as highstrand-notebook.md';
      }
    });
    root.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !e.target.closest('textarea')) close();
    });
    open = { root, close };
  });
}

// ---------- the course catalogue (the board in a hall's entrance) ----------
//
//   openCatalogue({ hall }) → Promise    the catalogue, one hall at a time: a tab
//       each (the Hall of Computer Science, the Scriptorium — the Hall of
//       English), each hall's rooms and professors, then its classes — by
//       subject where a hall teaches more than one (Computer Science and
//       Software Engineering), then by level; general education's are tagged.
//       A last tab, Degrees, lists general education and every open degree
//       with the classes it is made of and how far he has got (2026-12-03).
//       hall: 'cs' | 'en' | 'degrees' — the tab it opens on (the hall whose
//       board he is reading); by default the hall of his own studies (hallFor).

const LEVEL = { basic: 'Basic — downstairs', intermediate: 'Intermediate — upstairs', advanced: 'Advanced — upstairs' };

// "Downstairs: the Quill Room (Professor Marsh), the Hearth Room (Professor Abara) · Upstairs: …"
function hallRooms(h) {
  const floors = [0, 1].map((f) => roomsOfHall(h).filter((r) => ROOMS[r].floor === f));
  return floors
    .map((rooms, f) => (rooms.length ? `<span class="sc-floor"><b>${f ? 'Upstairs' : 'Downstairs'}:</b> ${rooms.map((r) => `${esc(ROOMS[r].name)} <i>(${esc(ROOMS[r].teacher.short)})</i>`).join(', ')}</span>` : ''))
    .filter(Boolean)
    .join('');
}

// a class's subject, by its code: 'CS 201' → 'CS'
const deptOf = (c) => String(c.code).replace(/\s*\d+$/, '');
const DEPT = { CS: 'Computer Science', SE: 'Software Engineering', ENG: 'English' };

function classHtml(c, done) {
  const list = lessonIds(c.id);
  const heard = list.filter((id) => done.has(id)).length;
  const needs = c.needs.map((n) => classById(n)?.code).filter(Boolean);
  return `<div class="sc-class">
      <span class="sc-code-tag">${esc(c.code)}</span>
      <span class="sc-title">${esc(c.title)}${isGenEd(c.id) ? ` <span class="sc-gened" title="${esc(GEN_ED.about)}">${esc(GEN_ED.short)}</span>` : ''}</span>
      <span class="sc-where">${esc(roomName(c.room))}</span>
      <p class="sc-blurb">${esc(c.blurb)}</p>
      <span class="sc-meta">${list.length ? `${list.length} lessons · ${esc(classProgress(school(), c.id).word)} <span class="sc-progress"><i style="width:${(100 * heard) / list.length}%"></i></span>` : 'Its lessons are still being written'}${needs.length ? ` · take ${esc(needs.length > 2 ? `${needs.slice(0, -1).join(', ')} and ${needs[needs.length - 1]}` : needs.join(' and '))} first` : ''} · ${esc(c.world)}</span>
    </div>`;
}

function hallHtml(h, done) {
  const H = HALLS[h];
  let html = `<div class="sc-hall-head"><h3>${esc(cap(H.name))}${H.also ? ` <span class="sc-hall-also">— ${esc(H.also)}</span>` : ''}</h3>
    <p class="sc-hall-where">${esc(cap(H.where))}${H.mark ? `, ${esc(H.mark)}` : ''}.</p>
    <p class="sc-hall-rooms">${hallRooms(h)}</p></div>`;
  const classes = classesOfHall(h);
  const depts = [...new Set(classes.map(deptOf))];
  for (const d of depts) {
    if (depts.length > 1) html += `<h4 class="sc-dept">${esc(DEPT[d] ?? d)}</h4>`;
    let level = null;
    for (const c of classes.filter((k) => deptOf(k) === d)) {
      if (c.level !== level) {
        level = c.level;
        html += `<p class="sc-level">${esc(LEVEL[level])}${level === 'basic' && classes.filter((k) => deptOf(k) === d && k.level === 'basic').every((k) => isGenEd(k.id)) ? ` · ${esc(GEN_ED.name)}` : ''}</p>`;
      }
      html += classHtml(c, done);
    }
  }
  return html;
}

// a degree's (or general education's) classes, each with how far he has got
function programRow(ids, done) {
  return ids
    .map((id) => {
      const c = classById(id);
      if (!c) return ''; // (a degree may name a class the catalogue does not hold yet)
      const list = lessonIds(id);
      const heard = list.filter((l) => done.has(l)).length;
      const state = finishedClass(school(), id) ? 'done' : heard ? 'begun' : '';
      return `<span class="sc-chip ${state}" title="${esc(c.title)} — ${list.length ? esc(classProgress(school(), id).word) : 'its lessons are still being written'}">${esc(c.code)}${state === 'done' ? ' ✓' : ''}</span>`;
    })
    .join('');
}
const finishedOf = (ids) => ids.filter((id) => finishedClass(school(), id)).length;

// the Degrees tab: general education, then every open degree
function degreesHtml(done) {
  const mine = majorById(school()?.major);
  let html = `<div class="sc-hall-head"><h3>Degrees</h3>
    <p class="sc-hall-where">Each degree is the classes listed under it. Every student also takes general education, whatever the major.${mine?.open ? ` Your major: <b>${esc(mine.name)}</b>.` : ''}</p></div>`;
  const ge = GEN_ED.classes;
  html += `<div class="sc-degree">
    <h4 class="sc-dept">${esc(GEN_ED.name)} <span class="sc-gened">${esc(GEN_ED.short)}</span></h4>
    <p class="sc-blurb">${esc(GEN_ED.about)} Taught ${esc(GEN_ED.where)}; they count toward every degree.</p>
    <p class="sc-chips">${programRow(ge, done)}</p>
    <span class="sc-meta">${finishedOf(ge, done)} of ${ge.length} finished</span></div>`;
  for (const m of MAJORS.filter((k) => k.open && k.degree?.length)) {
    const shared = MAJORS.filter((o) => o !== m && o.open && o.degree?.length).map((o) => ({ o, ids: m.degree.filter((id) => o.degree.includes(id)) })).filter((x) => x.ids.length);
    html += `<div class="sc-degree${mine === m ? ' mine' : ''}">
      <h4 class="sc-dept">${esc(m.name)}${mine === m ? ' <span class="sc-mine">your major</span>' : ''}</h4>
      <p class="sc-blurb">${esc(m.about)} Taught in ${esc(m.hall)}.${shared.map((x) => ` Shares ${esc(codeRange(x.ids))} with ${esc(x.o.name)}.`).join('')}</p>
      <p class="sc-chips">${programRow(m.degree, done)}</p>
      <span class="sc-meta">${finishedOf(m.degree, done)} of ${m.degree.length} finished · plus general education</span></div>`;
  }
  const soon = MAJORS.filter((k) => !k.open);
  if (soon.length) html += `<p class="sc-level">Being built</p><p class="sc-blurb sc-soon">${soon.map((k) => `${esc(k.name)} <i>(${esc(k.hall)})</i>`).join(' · ')}</p>`;
  return html;
}

const cap = (s) => String(s).charAt(0).toUpperCase() + String(s).slice(1);

export function openCatalogue({ hall = null } = {}) {
  if (open) open.close();
  const done = new Set(lessonsDone());
  const halls = [...Object.keys(HALLS).filter((h) => classesOfHall(h).length), 'degrees'];
  let current = halls.includes(hall) ? hall : halls.includes(hallFor(school())) ? hallFor(school()) : halls[0];
  const tabName = (h) => (h === 'degrees' ? 'Degrees' : HALLS[h].tab ?? HALLS[h].subject ?? cap(HALLS[h].short));
  const tabTitle = (h) => (h === 'degrees' ? 'General education and every open degree' : cap(HALLS[h].name));
  return new Promise((resolve) => {
    const root = mount(`
      <h2>Course Catalogue</h2>
      <p class="sc-sub">${esc(UNIVERSITY.name)} — sit at any desk in a classroom to begin. Classes build on each other, but you may sit in on any of them.</p>
      <div class="sc-tabs" role="tablist">${halls.map((h) => `<button data-hall="${h}" role="tab" title="${esc(tabTitle(h))}">${esc(tabName(h))}</button>`).join('')}</div>
      <div class="sc-body" data-body></div>
      <div class="sc-foot"><button class="sc-btn primary" data-close>Close</button></div>`);
    const body = root.querySelector('[data-body]');
    const show = (h) => {
      current = h;
      root.querySelectorAll('[data-hall]').forEach((b) => {
        b.classList.toggle('on', b.dataset.hall === h);
        b.setAttribute('aria-selected', String(b.dataset.hall === h));
      });
      body.innerHTML = h === 'degrees' ? degreesHtml(done) : hallHtml(h, done);
      body.scrollTop = 0;
    };
    show(current);
    const close = () => {
      unmount(root);
      open = null;
      resolve();
    };
    root.addEventListener('click', (e) => {
      const t = e.target.closest('[data-hall]');
      if (t) show(t.dataset.hall);
    });
    root.querySelector('[data-close]').addEventListener('click', close);
    root.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') close();
      // ← → between the halls
      else if ((e.key === 'ArrowRight' || e.key === 'ArrowLeft') && halls.length > 1) {
        const i = halls.indexOf(current);
        show(halls[(i + (e.key === 'ArrowRight' ? 1 : halls.length - 1)) % halls.length]);
      }
    });
    open = { root, close };
    root.querySelector('[data-close]').focus();
  });
}

// where each class is taught: "the Quill Room, downstairs · Professor Marsh"
// (classroom.js may set its own way of saying it, as it always has)
let roomName = (id) => {
  const r = ROOMS[id];
  return r ? `${r.name}, ${r.floor ? 'upstairs' : 'downstairs'} · ${r.teacher.short}` : '';
};
export function setRoomNames(fn) {
  roomName = fn;
}
