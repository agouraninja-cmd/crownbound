import './school.css';
import { wayToHall } from '../scene/campus/plan.js';
import { esc, rich } from './rich.js';
import { notes, addNote, editNote, removeNote, askedQuestions, lessonsDone, heroName, school, homeworkAll, homeworkWaiting } from '../state/state.js';
import {
  HALLS, ROOMS, UNIVERSITY, MAJORS, GEN_ED, CAMPUSES, RING, DOCTORAL, classById, classesOfHall, roomsOfHall, hallFor, hallOfClass, isGenEd,
  majorById, codeRange, degreeOf, minorOf, doctorateOf, careersOf, majorsOfCampus, hallsOfCampus, classesOfCampus, planOf,
} from './catalogue.js';
import { lessonById, lessonsOf, lessonIds, lessonCount, loadAll, classOfLesson } from './lessons/index.js';
import { voiceSupported, holdToTalk } from './voice.js';
import { SCHOOL } from './session.js';
import { paperStack } from './library.js';
import { finishedClass, classProgress } from './progress.js'; // (finished = every lesson heard AND its final test passed)
import { openHomework, heardLessonsHtml } from './homeworkSheet.js';
import { numberWord, HOMEWORK_ITEMS } from './homework.js'; // (the in-game homework: a lesson's practice questions)

// The notebook: what he has written in his own words, lesson by lesson; the
// words he has met (a glossary from every lesson heard); the questions he
// asked and what he was told; and the homework — in the game (the practice
// questions each lesson heard leaves: homeworkSheet.js does them) and in real
// life (each lesson's deed for his journal). It is his to carry out of the
// game — "Download my notes" writes the whole of it as a Markdown file he can
// open anywhere, and "Copy" puts it on the clipboard.
//
//   writeNote({ prompt, example, lesson, title, voice }) → Promise<text | null>
//       the professor has asked for a note: a sheet with her prompt and a
//       ruled page; saved to the notebook on "Save" (null: skipped)
//   openNotebook({ tab }) → Promise                    the whole notebook, until it is closed
//       tab: 'notes' | 'words' | 'asked' | 'homework' | 'papers' (the papers printed at the library)
//   openCatalogue({ hall, campus }) → Promise          the course catalogue: a peak, a hall at a time, and the Degrees (below)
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

// the classes the notebook reads from: of every lesson he has heard, written in, asked about or given practice on
const classesRead = () => [...new Set([...lessonsDone(), ...notes().map((n) => n.lesson), ...askedQuestions().map((q) => q.lesson), ...Object.keys(homeworkAll())].filter(Boolean).map(classOfLesson))];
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

const dayWord = (ymd) => {
  const [y, m, d] = String(ymd ?? '').split('-').map(Number);
  const t = new Date(y, (m || 1) - 1, d || 1);
  return Number.isNaN(t.getTime()) ? '' : t.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
};

// the in-game homework: the sets waiting (oldest first), the sets done (newest first), and any lesson heard to practice
function homeworkGameHtml() {
  const all = homeworkAll();
  const waiting = homeworkWaiting();
  const done = Object.entries(all)
    .filter(([, h]) => h.done)
    .sort((a, b) => String(b[1].last ?? b[1].done).localeCompare(String(a[1].last ?? a[1].done)))
    .map(([id]) => id);
  const heard = lessonsDone().length;
  const rows = [
    ...waiting.map((id) => `<div class="sc-hw-set" data-hw-waiting="${esc(id)}"><span><b>${esc(lessonName(id))}</b><span class="sc-hw-when">Waiting · given ${esc(dayWord(all[id].set))}</span></span><button class="sc-btn primary" data-hw-start="${esc(id)}">Start</button></div>`),
    ...done.map((id) => `<div class="sc-hw-set done" data-hw-done="${esc(id)}"><span><b>${esc(lessonName(id))}</b><span class="sc-hw-when">Done · best ${all[id].best} of ${all[id].of}${all[id].tries > 1 ? ` · ${all[id].tries} times` : ''}</span></span><button class="sc-btn" data-hw-start="${esc(id)}">Again</button></div>`),
  ];
  return `<section class="sc-hw-sec sc-hw-game" data-hw-game>
    <h3>In the game</h3>
    <p class="sc-hw-lead">Every lesson you hear to the end leaves ${numberWord(HOMEWORK_ITEMS())} practice questions on it here. Do them now and then — it’s how a lesson sticks. They pay nothing; you can also do them at a study carrel, a study room’s table, or with a tutor.</p>
    ${rows.length ? rows.join('') : `<p class="sc-empty">${heard ? 'No practice sets yet: the next lesson you hear to the end leaves one.' : 'Nothing yet. Hear a lesson to the end and its practice questions land here.'}</p>`}
    ${heard ? `<div class="hw-pick-row"><span>Practice any lesson you’ve heard:</span>${heardLessonsHtml('data-hw-choose')}<button class="sc-btn" data-hw-practice>Practice it</button></div>` : ''}
  </section>`;
}

// the real-life homework: each heard lesson's deed, for his journal
function homeworkLifeHtml() {
  const done = lessonsDone();
  const list = done.length
    ? done
        .map((id) => lessonById(id))
        .filter(Boolean)
        .map((l) => `<div class="sc-hw"><b>${esc(lessonName(l.id))} — ${esc(l.homework.deed)}</b>${rich(l.homework.how)}${l.homework.link ? `<p><a href="${esc(l.homework.link)}" target="_blank" rel="noopener">${esc(l.homework.link)}</a></p>` : ''}</div>`)
        .join('')
    : '<p class="sc-empty">Each lesson ends with homework to do in real life — on your own computer, or out in the world. It collects here.</p>';
  return `<section class="sc-hw-sec sc-hw-life" data-hw-life>
    <h3>In real life</h3>
    ${done.length ? '<p class="sc-hw-lead">What each lesson asks you to do outside the game. Put it in your journal at the end of the lesson, and mark it done when it is.</p>' : ''}
    ${list}
  </section>`;
}

const homeworkHtml = () => homeworkGameHtml() + homeworkLifeHtml();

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
  const sets = homeworkAll();
  if (done.length || Object.keys(sets).length) {
    out.push('## Homework', '');
    const ids = Object.keys(sets);
    if (ids.length) {
      // in the game: the practice sets, waiting first (oldest first), then those done
      out.push('### In the game', '');
      const order = [...homeworkWaiting(), ...ids.filter((id) => sets[id].done)];
      for (const id of order) {
        const h = sets[id];
        out.push(h.done ? `- ${lessonName(id)} — done, best ${h.best} of ${h.of}${h.tries > 1 ? ` (${h.tries} times)` : ''}` : `- ${lessonName(id)} — waiting since ${h.set}`);
      }
      out.push('');
    }
    if (done.length) {
      out.push('### In real life', '');
      for (const l of done) out.push(`#### ${lessonName(l.id)} — ${l.homework.deed}`, '', l.homework.how, ...(l.homework.link ? ['', l.homework.link] : []), '');
    }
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
    // a practice set done from here: the notebook out of sight while it is open, and its tab drawn again after
    const doHomework = async (lessonId) => {
      if (!lessonId) return;
      root.hidden = true;
      try {
        await openHomework({ lessonId });
      } finally {
        root.hidden = false;
        if (open?.root === root) {
          show('homework');
          document.body.classList.add('talk-held');
          root.querySelector('[data-tab="homework"]')?.focus({ preventScroll: true });
        }
      }
    };
    root.addEventListener('click', async (e) => {
      const t = e.target.closest('[data-tab]');
      if (t) return show(t.dataset.tab);
      const hw = e.target.closest('[data-hw-start]');
      if (hw) return doHomework(hw.dataset.hwStart);
      if (e.target.closest('[data-hw-practice]')) return doHomework(root.querySelector('[data-hw-choose]')?.value);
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
//   openCatalogue({ hall, campus }) → Promise    the whole university's catalogue
//       (RUNTIME §4): the ten peaks in their ring's order, each with its plain
//       name; a peak's halls as tabs, and in each hall its rooms and professors,
//       then its classes — by subject where a hall teaches more than one, then
//       by level — each with its code, title, what it is, what to take first,
//       its room and professor, and how far he has got ("2 of 4 · test not yet
//       taken"; "its lessons are still being written" while its shelf is empty).
//       DEGREES: his own studies first (major, minor, doctorate, general
//       education, each counted), the PhD and the J.D. explained, then every
//       degree a peak at a time — its classes as chips (finished ones filled),
//       its minor, its careers — with a search box across the whole university.
//       Only one peak's classes are ever drawn at once (~590 in all).
//       hall: a hall's id (the board he is reading) | 'degrees'; campus: a peak
//       (CAMPUSES' key) to open on. By default: the hall of his next class.

// a hall of two storeys says which floor a room is on; a hall of one does not
const twoFloors = (h) => roomsOfHall(h).some((r) => ROOMS[r].floor === 1);
const LEVEL_WORD = { basic: 'Basic', intermediate: 'Intermediate', advanced: 'Advanced' };
// (sorted stably: a level's classes keep the catalogue's order)
const LEVEL_ORDER = (c) => ({ basic: 0, intermediate: 1, advanced: 2 })[c.level] ?? 3;
const levelLine = (h, level) => `${LEVEL_WORD[level] ?? cap(level)}${twoFloors(h) ? (level === 'basic' ? ' — downstairs' : ' — upstairs') : ''}`;

// "Downstairs: the Quill Room (Professor Marsh), the Hearth Room (Professor Abara) · Upstairs: …"
function hallRooms(h) {
  const two = twoFloors(h);
  const floors = [0, 1].map((f) => roomsOfHall(h).filter((r) => (ROOMS[r].floor ?? 0) === f));
  return floors
    .map((rooms, f) => (rooms.length ? `<span class="sc-floor">${two ? `<b>${f ? 'Upstairs' : 'Downstairs'}:</b> ` : '<b>Rooms:</b> '}${rooms.map((r) => `${esc(ROOMS[r].name)} <i>(${esc(ROOMS[r].teacher.short)})</i>`).join(', ')}</span>` : ''))
    .filter(Boolean)
    .join('');
}

// a class's subject, by its code: 'CS 201' → 'CS'
const deptOf = (c) => String(c.code).replace(/\s*\d+$/, '');
// (named by hand: a major's name does not say what a code teaches — BUS is in a dozen degrees,
// and the one holding the most BUS classes is Accounting)
const DEPT = {
  CS: 'Computer Science', SE: 'Software Engineering', ENG: 'English', GRAD: 'The Graduate College',
  MATH: 'Mathematics', PHYS: 'Physics', CHEM: 'Chemistry', BIO: 'Biology', ENVS: 'Environmental Science',
  PSY: 'Psychology', CJ: 'Criminal Justice', POLS: 'Political Science', SOC: 'Sociology', COMM: 'Communication',
  JOUR: 'Journalism', HIST: 'History', PHIL: 'Philosophy', REL: 'Religious Studies', ART: 'Visual Arts',
  THEA: 'Theater', MUS: 'Music', SPAN: 'Spanish', FREN: 'French', ITAL: 'Italian', PORT: 'Portuguese',
  GERM: 'German', JPN: 'Japanese', CHIN: 'Chinese', KOR: 'Korean', HIND: 'Hindi', ARAB: 'Arabic', RUSS: 'Russian',
  LAW: 'Law', PARA: 'Paralegal Studies', BUS: 'Business', ACCT: 'Accounting', ECON: 'Economics', FIN: 'Finance',
  MKT: 'Marketing', MGT: 'Management', HR: 'Human Resources', SCM: 'Supply Chain Management', ENT: 'Entrepreneurship',
  BA: 'Business Analytics', IB: 'International Business', QECON: 'Quantitative Economics', RE: 'Real Estate',
  PM: 'Property Management', CM: 'Construction Management', CE: 'Civil Engineering', UP: 'Urban Planning',
  ARCH: 'Architecture', AE: 'Architectural Engineering', ENGR: 'Engineering', AERO: 'Aerospace Engineering',
  OCE: 'Ocean Engineering', ISE: 'Industrial & Systems Engineering', CHE: 'Chemical Engineering',
  MSE: 'Materials Science', ENVE: 'Environmental Engineering', NUC: 'Nuclear Engineering', PETE: 'Petroleum Engineering',
  MINE: 'Mining Engineering', ROB: 'Robotics', MFG: 'Manufacturing', AUTO: 'Automotive Engineering',
  ENRG: 'Energy Engineering', EP: 'Engineering Physics', OPT: 'Optics & Photonics', ACOU: 'Acoustics',
  EMGT: 'Engineering Management', FPE: 'Fire Protection Engineering', IT: 'Information Technology',
  CYB: 'Cybersecurity', DS: 'Data Science', AI: 'Artificial Intelligence', CPE: 'Computer Engineering',
  EE: 'Electrical Engineering', SEMI: 'Semiconductors', ME: 'Mechanical Engineering', HSCI: 'Health Science',
  NUTR: 'Nutrition', ANAT: 'Anatomy & Physiology', NURS: 'Nursing', PT: 'Physical Therapy', ST: 'Surgical Technology',
  DH: 'Dental Hygiene', BIOC: 'Biochemistry', PHAR: 'Pharmacy', BME: 'Biomedical Engineering', EXSC: 'Exercise Science',
  PH: 'Public Health', EH: 'Environmental Health', HCA: 'Healthcare Administration', HIM: 'Health Information',
  KIN: 'Kinesiology', SC: 'Strength & Conditioning', AT: 'Athletic Training', SMED: 'Sports Medicine',
  SM: 'Sport Management', ES: 'Esports', SMB: 'Sports Media', SA: 'Sports Analytics', COACH: 'Coaching',
  SPSY: 'Sport Psychology', PE: 'Physical Education', REC: 'Recreation', AG: 'Agriculture', ANSC: 'Animal Science',
  CROP: 'Crop Science', HORT: 'Horticulture', SUST: 'Sustainable Agriculture', AGEN: 'Agricultural Engineering',
  FOOD: 'Food Science', AGBU: 'Agribusiness', AGSC: 'Agricultural Systems',
};
// a subject's name: as above, else (a code the table has not learned) the major that holds the most of its classes
const deptNames = new Map();
function deptName(d) {
  if (DEPT[d]) return DEPT[d];
  if (!deptNames.has(d)) {
    const pre = `${d.toLowerCase()}`;
    let best = null;
    let most = 0;
    for (const m of MAJORS) {
      const n = (m.degree ?? []).filter((id) => id.replace(/\d+$/, '') === pre).length;
      if (n > most) [best, most] = [m, n];
    }
    deptNames.set(d, best ? best.name.replace(/\s*\([^)]*\)\s*$/, '') : d);
  }
  return deptNames.get(d);
}

// which of his studies a class belongs to: tags beside its title
function studyTags(id, book) {
  const tags = [];
  if (degreeOf(book?.major).includes(id)) tags.push('your major');
  if (minorOf(book?.minor).includes(id)) tags.push('your minor');
  if (book?.phd?.field && doctorateOf(book.phd.field).includes(id) && !degreeOf(book?.major).includes(id)) tags.push('your PhD');
  return tags;
}

// where a class is taught: "the Quill Room, downstairs · Professor Marsh"
const roomLine = (c) => {
  const r = ROOMS[c.room];
  if (!r) return '';
  return `${r.name}${twoFloors(r.hall) ? `, ${r.floor ? 'upstairs' : 'downstairs'}` : ''} · ${r.teacher.short}`;
};

function classHtml(c, book) {
  const list = lessonIds(c.id);
  const p = classProgress(book, c.id);
  const needs = c.needs.map((n) => classById(n)?.code).filter(Boolean);
  const tags = studyTags(c.id, book);
  return `<div class="sc-class${p.finished ? ' finished' : ''}" data-class="${esc(c.id)}">
      <span class="sc-code-tag">${esc(c.code)}</span>
      <span class="sc-title">${esc(c.title)}${isGenEd(c.id) ? ` <span class="sc-gened" title="${esc(GEN_ED.about)}">${esc(GEN_ED.short)}</span>` : ''}${tags.map((t) => ` <span class="sc-mine">${esc(t)}</span>`).join('')}</span>
      <span class="sc-where">${esc(roomLine(c))}</span>
      <p class="sc-blurb">${esc(c.blurb)}</p>
      <span class="sc-meta">${list.length ? `${list.length} lessons · ${esc(p.word)} <span class="sc-progress"><i style="width:${(100 * p.heard) / list.length}%"></i></span>` : 'Its lessons are still being written'}${needs.length ? ` · take ${esc(andList(needs))} first` : ''}${c.world ? ` · ${esc(c.world)}` : ''}</span>
    </div>`;
}

const andList = (xs) => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`);

function hallHtml(h, book) {
  const H = HALLS[h];
  const P = CAMPUSES[H.campus];
  const where = wayToHall(h, HALLS);
  let html = `<div class="sc-hall-head"><h3>${esc(cap(H.name))}${H.also ? ` <span class="sc-hall-also">— ${esc(H.also)}</span>` : ''}</h3>
    <p class="sc-hall-where">${esc(H.subject ?? '')}${H.subject ? ' · ' : ''}${esc(cap(where))}${H.campus === 'commons' && H.mark ? `, ${esc(H.mark)}` : ''}${P && !String(where).includes(P.name) ? ` — ${esc(P.name)}` : ''}.</p>
    <p class="sc-hall-rooms">${hallRooms(h)}</p></div>`;
  const classes = classesOfHall(h);
  // by subject (two codes of one subject under one heading), each by level
  const subj = (c) => deptName(deptOf(c));
  const depts = [...new Set(classes.map(subj))];
  for (const d of depts) {
    if (depts.length > 1) html += `<h4 class="sc-dept">${esc(d)}</h4>`;
    let level = null;
    const these = classes.filter((k) => subj(k) === d).sort((a, b) => LEVEL_ORDER(a) - LEVEL_ORDER(b));
    for (const c of these) {
      if (c.level !== level) {
        level = c.level;
        html += `<p class="sc-level">${esc(levelLine(h, level))}${level === 'basic' && these.filter((k) => k.level === 'basic').every((k) => isGenEd(k.id)) ? ` · ${esc(GEN_ED.name)}` : ''}</p>`;
      }
      html += classHtml(c, book);
    }
  }
  return html;
}

// a list of classes as chips, each with how far he has got (filled: finished)
function programRow(ids, book) {
  return ids
    .map((id) => {
      const c = classById(id);
      if (!c) return ''; // (a degree may name a class the catalogue does not hold yet)
      const p = classProgress(book, id);
      const state = p.finished ? 'done' : p.heard || p.test?.tries ? 'begun' : '';
      return `<span class="sc-chip ${state}" title="${esc(c.title)}, on ${esc(peakOf(c.campus))} — ${esc(p.word)}">${esc(c.code)}${state === 'done' ? ' ✓' : ''}</span>`;
    })
    .join('');
}
// a degree's classes taught on other peaks than its own, as a line: "Also on Highstrand Commons: BIO 101, CHEM 101." ('' if none)
// (a real degree sends a student across campus; here, across the bridges — he should see where before he goes)
function elsewhereLine(ids, home) {
  const by = new Map();
  for (const id of ids) {
    const c = classById(id);
    if (c && c.campus !== home) by.set(c.campus, [...(by.get(c.campus) ?? []), id]);
  }
  return [...by].map(([campus, list]) => `Also on ${esc(peakOf(campus))}: ${esc(codeRange(list))}.`).join(' ');
}
const finishedOf = (ids, book) => ids.filter((id) => finishedClass(book, id)).length;
const peakOf = (c) => CAMPUSES[c]?.name ?? '';

// his own studies: what he has taken on, each counted
function mineHtml(book) {
  const major = majorById(book?.major);
  const minor = majorById(book?.minor);
  const field = majorById(book?.phd?.field);
  const ge = GEN_ED.classes;
  let html = `<div class="sc-degree mine"><h4 class="sc-dept">Your studies</h4>`;
  if (!major && !minor && !field) html += `<p class="sc-blurb">${book?.track === 'gened' ? 'General education for now — no major yet.' : 'No major chosen yet.'} Any counselor can help you choose: there is one in every college.</p>`;
  if (major) {
    const ids = degreeOf(major.id);
    html += `<p class="sc-blurb"><span class="sc-mine">your major</span> <b>${esc(major.name)}</b> — ${finishedOf(ids, book)} of ${ids.length} classes finished, on ${esc(peakOf(major.campus))}.${elsewhereLine(ids, major.campus) ? ` ${elsewhereLine(ids, major.campus)}` : ''}</p><p class="sc-chips">${programRow(ids, book)}</p>`;
  }
  html += `<p class="sc-blurb"><span class="sc-gened">${esc(GEN_ED.short)}</span> ${esc(GEN_ED.name)} — ${finishedOf(ge, book)} of ${ge.length} finished. ${esc(GEN_ED.about)} Taught ${esc(GEN_ED.where)}, on ${esc(peakOf('commons'))}.</p><p class="sc-chips">${programRow(ge, book)}</p>`;
  if (minor) {
    const ids = minorOf(minor.id);
    html += `<p class="sc-blurb"><span class="sc-mine">your minor</span> <b>${esc(minor.name)}</b> — ${finishedOf(ids, book)} of ${ids.length} finished.</p><p class="sc-chips">${programRow(ids, book)}</p>`;
  }
  if (field) {
    const deg = degreeOf(field.id);
    const grad = DOCTORAL.classes;
    html += `<p class="sc-blurb"><span class="sc-mine">your doctorate</span> <b>${esc(DOCTORAL.title(field.name))}</b> — ${book.phd.attested ? `its degree done (on your word)` : `its degree: ${finishedOf(deg, book)} of ${deg.length} finished`}; ${esc(DOCTORAL.college)}: ${finishedOf(grad, book)} of ${grad.length}.</p><p class="sc-chips">${book.phd.attested ? '' : programRow(deg.filter((id) => !degreeOf(major?.id).includes(id)), book)}${programRow(grad, book)}</p>`;
  }
  return `${html}</div>`;
}

// the PhD and the J.D., explained
function doctorateHtml(book) {
  const jd = MAJORS.find((m) => m.kind === 'professional');
  return `<div class="sc-degree">
    <h4 class="sc-dept">The doctorate — ${esc(DOCTORAL.short)}</h4>
    <p class="sc-blurb">${esc(DOCTORAL.about)} Any field may lead to one: its degree first (finished here, or already finished elsewhere — on your honor), then ${esc(codeRange(DOCTORAL.classes))} at ${esc(DOCTORAL.college)} on ${esc(peakOf(classById(DOCTORAL.classes[0])?.campus ?? 'commons'))}. Ask any counselor to begin one.</p>
    <p class="sc-chips">${programRow(DOCTORAL.classes, book)}</p>
    ${jd ? `<p class="sc-blurb"><b>The J.D.</b> is the law’s own doctorate — a professional degree, the one a lawyer needs before the bar exam. It is a major of its own on ${esc(peakOf(jd.campus))}: ${esc(jd.name)}.</p>` : ''}
  </div>`;
}

// one degree: its classes, its minor, its careers; his own marked
function degreeHtml(m, book, { campus = m.campus } = {}) {
  const ids = degreeOf(m.id);
  const tags = [];
  if (majorById(book?.major)?.id === m.id) tags.push('your major');
  if (majorById(book?.minor)?.id === m.id) tags.push('your minor');
  if (majorById(book?.phd?.field)?.id === m.id) tags.push('your doctorate’s field');
  const careers = careersOf(m.id);
  const minor = m.kind === 'professional' ? [] : minorOf(m.id); // (the J.D. is no one's minor: counselorTalk.js)
  const also = elsewhereLine(ids, m.campus);
  return `<div class="sc-degree${tags.length ? ' mine' : ''}">
      <h4 class="sc-dept">${esc(m.name)}${m.kind === 'professional' ? ' <span class="sc-gened">professional doctorate</span>' : ''}${tags.map((t) => ` <span class="sc-mine">${esc(t)}</span>`).join('')}</h4>
      <p class="sc-blurb">${esc(m.about)} ${m.campus !== campus ? `Taught on ${esc(peakOf(m.campus))}.` : `Taught in ${esc(m.hall)}.`}</p>
      <p class="sc-chips">${programRow(ids, book)}</p>
      <span class="sc-meta">${finishedOf(ids, book)} of ${ids.length} finished · plus general education${minor.length ? ` · as a minor: ${esc(codeRange(minor))}` : ''}</span>
      ${also ? `<span class="sc-meta">${also}</span>` : ''}
      ${careers.length ? `<span class="sc-meta sc-careers">Careers: ${esc(careers.join(' · '))}</span>` : ''}
    </div>`;
}

// the Degrees view: his studies, the doctorate, then a peak's degrees — or, with words
// in the search box, every degree in the university that has them
// words as the search compares them: lower case, accents and doubled spaces gone ("Español" → "espanol")
const plainWords = (s) => String(s ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\s+/g, ' ').trim();

function degreesHtml(book, campus, query) {
  const q = plainWords(query);
  let html = '';
  if (!q) html += mineHtml(book) + doctorateHtml(book);
  if (q) {
    // a degree's name, what it is, its careers, its peak — or a class code it holds ("acct 101")
    const code = q.replace(/\s+/g, '');
    const hits = MAJORS.filter((m) => m.open && ([m.name, m.about, ...(m.careers ?? []), CAMPUSES[m.campus]?.name ?? '', CAMPUSES[m.campus]?.plain ?? ''].some((s) => plainWords(s).includes(q)) || (/\d/.test(code) && (m.degree ?? []).some((id) => id === code))));
    // the doctorate is no major of a peak: asked for by name, its own box comes first
    const phd = /^(ph\.?d\.?|doctor(ate|al)?|graduate|grad)\b/.test(q) || (q.length >= 3 && plainWords(DOCTORAL.short).includes(q));
    if (phd) html += doctorateHtml(book);
    if (!hits.length) return html || `<p class="sc-empty">No degree matches “${esc(query)}”. Try a subject, a job, a class’s code, or a college’s name.</p>`;
    for (const c of RING) {
      const here = hits.filter((m) => m.campus === c);
      if (!here.length) continue;
      html += `<p class="sc-level">${esc(peakOf(c))} — ${esc(CAMPUSES[c].plain)}</p>`;
      html += here.map((m) => degreeHtml(m, book)).join('');
    }
    return html;
  }
  const P = CAMPUSES[campus];
  html += `<p class="sc-level">${esc(P.name)} — ${esc(P.plain)} · ${esc(P.college)}</p>`;
  html += majorsOfCampus(campus).filter((m) => m.open).map((m) => degreeHtml(m, book, { campus })).join('');
  return html;
}

const cap = (s) => String(s).charAt(0).toUpperCase() + String(s).slice(1);

// the hall of the class he should go to next (his plan's first unfinished), or general education's
function hallOfNext(book) {
  const next = planOf(book).find((id) => classById(id) && !finishedClass(book, id));
  return hallOfClass(next ?? GEN_ED.start[0]) ?? hallFor(book ?? {});
}

export function openCatalogue({ hall = null, campus = null } = {}) {
  if (open) open.close();
  const book = school();
  // where it opens: a hall, the Degrees, a peak, else the hall of his next class
  let view = hall === 'degrees' ? 'degrees' : 'hall';
  let h = HALLS[hall] ? hall : null;
  // (the Degrees open on his major's peak, as its button does)
  let peak = h ? HALLS[h].campus : CAMPUSES[campus] ? campus : view === 'degrees' ? majorById(book?.major)?.campus ?? null : null;
  if (!h) {
    const mine = hallOfNext(book);
    if (!peak || HALLS[mine]?.campus === peak) h = mine;
    peak ??= HALLS[h]?.campus ?? 'commons';
  }
  const hallsOn = (c) => hallsOfCampus(c).filter((x) => classesOfHall(x).length);
  if (!h || HALLS[h]?.campus !== peak) h = hallsOn(peak)[0] ?? null;
  let query = '';
  return new Promise((resolve) => {
    const root = mount(`
      <h2>Course Catalogue</h2>
      <p class="sc-sub">${esc(UNIVERSITY.name)} — ten colleges on one mountain. Sit at any desk in a classroom to begin; classes build on each other, but you may sit in on any of them.</p>
      <div class="sc-peaks" role="tablist" aria-label="Colleges">${RING.map((c) => `<button data-peak="${c}" role="tab" title="${esc(CAMPUSES[c].college)}"><b>${esc(CAMPUSES[c].name)}</b><span>${esc(CAMPUSES[c].plain.replace(/^the /, ''))}</span></button>`).join('')}<button data-peak="degrees" class="sc-peak-degrees" role="tab" title="Your studies and every degree"><b>Degrees</b><span>majors, minors, PhD</span></button></div>
      <div class="sc-tabs" role="tablist" data-halls></div>
      <div class="sc-find hidden" data-find><input type="search" data-search placeholder="Search every degree — a subject, a job, a college…" aria-label="Search the degrees" /></div>
      <div class="sc-body" data-body></div>
      <div class="sc-foot"><span class="sc-left" data-count></span><button class="sc-btn primary" data-close>Close</button></div>`);
    const body = root.querySelector('[data-body]');
    const tabs = root.querySelector('[data-halls]');
    const find = root.querySelector('[data-find]');
    const search = root.querySelector('[data-search]');
    const count = root.querySelector('[data-count]');
    const tabName = (x) => HALLS[x].tab ?? HALLS[x].subject ?? cap(HALLS[x].short);
    const countLine = () => (query.trim() ? '' : `${majorsOfCampus(peak).filter((m) => m.open).length} degrees on ${peakOf(peak)}`);
    const draw = () => {
      const b = school();
      // the tabs are drawn afresh: a tab that had the focus hands it to the one now chosen
      // (else it falls to the bare page, and Esc and the arrows are no longer the sheet's)
      const tabFocused = tabs.contains(document.activeElement);
      root.querySelectorAll('[data-peak]').forEach((x) => {
        const on = view === 'degrees' ? x.dataset.peak === 'degrees' : x.dataset.peak === peak;
        x.classList.toggle('on', on);
        x.setAttribute('aria-selected', String(on));
      });
      if (view === 'degrees') {
        // the peaks above choose whose degrees are listed (the Degrees button: his own peak's)
        tabs.innerHTML = RING.map((c) => `<button data-degrees="${c}" role="tab" class="${c === peak ? 'on' : ''}" aria-selected="${c === peak}" title="${esc(CAMPUSES[c].plain)}">${esc(CAMPUSES[c].name)}</button>`).join('');
        find.classList.remove('hidden');
        body.innerHTML = degreesHtml(b, peak, query);
        count.textContent = countLine();
      } else {
        const list = hallsOn(peak);
        tabs.innerHTML = list.map((x) => `<button data-hall="${x}" role="tab" class="${x === h ? 'on' : ''}" aria-selected="${x === h}" title="${esc(cap(HALLS[x].name))}">${esc(tabName(x))}</button>`).join('');
        find.classList.add('hidden');
        body.innerHTML = h ? hallHtml(h, b) : '<p class="sc-empty">No classes are taught at this college yet.</p>';
        count.textContent = `${peakOf(peak)}: ${classesOfCampus(peak).length} classes in ${list.length} hall${list.length === 1 ? '' : 's'}`;
      }
      body.scrollTop = 0;
      if (tabFocused) (tabs.querySelector('.on') ?? root.querySelector('[data-close]')).focus();
    };
    draw();
    const close = () => {
      unmount(root);
      open = null;
      resolve();
    };
    root.addEventListener('click', (e) => {
      const p = e.target.closest('[data-peak]');
      if (p) {
        if (p.dataset.peak === 'degrees') {
          view = 'degrees';
          peak = majorById(school()?.major)?.campus ?? peak;
        } else {
          view = 'hall';
          peak = p.dataset.peak;
          h = hallsOn(peak)[0] ?? null;
        }
        return draw();
      }
      const d = e.target.closest('[data-degrees]');
      if (d) {
        peak = d.dataset.degrees;
        query = '';
        search.value = '';
        return draw();
      }
      const t = e.target.closest('[data-hall]');
      if (t) {
        h = t.dataset.hall;
        draw();
      }
    });
    search.addEventListener('input', () => {
      query = search.value;
      body.innerHTML = degreesHtml(school(), peak, query);
      count.textContent = countLine();
    });
    root.querySelector('[data-close]').addEventListener('click', close);
    root.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (e.target === search && search.value) {
          search.value = '';
          query = '';
          draw();
          return;
        }
        close();
      } else if (e.target === search) return;
      // ← → between the halls of a peak (or the peaks of the Degrees)
      else if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        const step = e.key === 'ArrowRight' ? 1 : -1;
        if (view === 'degrees') {
          peak = RING[(RING.indexOf(peak) + step + RING.length) % RING.length];
          query = ''; // (as a peak's tab clicked: its degrees, not the search's)
          search.value = '';
        } else {
          const list = hallsOn(peak);
          if (list.length < 2) return;
          h = list[(list.indexOf(h) + step + list.length) % list.length];
        }
        draw();
      }
    });
    open = { root, close };
    root.querySelector('[data-close]').focus();
  });
}

// the catalogue's pages as HTML, for a check in plain node (no DOM): a hall's, and the Degrees'
export const catalogueHtml = { hall: (h, book = school()) => hallHtml(h, book), degrees: (campus, query = '', book = school()) => degreesHtml(book, campus, query), mine: (book = school()) => mineHtml(book) };

// where each class is taught: "the Quill Room, downstairs · Professor Marsh" — kept for
// classroom.js, which has always set its own way of saying it (the catalogue says it with roomLine)
let roomName = (id) => {
  const r = ROOMS[id];
  return r ? `${r.name}, ${r.floor ? 'upstairs' : 'downstairs'} · ${r.teacher.short}` : '';
};
export function setRoomNames(fn) {
  roomName = fn;
}
export const roomNameOf = (id) => roomName(id);
