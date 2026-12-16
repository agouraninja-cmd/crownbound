import './school.css';
import { runTalk, leave as leaveTalk, jump as jumpTalk, JUMPED } from '../ui/talk.js';
import { toast } from '../ui/toasts.js';
import { sfx } from '../ui/audio.js';
import { esc, rich } from './rich.js';
import { CLASSES, ROOMS, classById, stationsOf } from './catalogue.js';
import { lessonsOf, lessonIds, lessonCount, loadLessons, loadAll, examOf, UNITS, unitOf } from './lessons/index.js';
import { classProgress, finishedClass } from './progress.js';
import { runLab, runSolve, runPhrase, runSpeak, runTranslate, runListen, closeSteps, languageName, phraseShown } from './steps.js';
import { runTest } from './exam.js';
import { writeNote, openNotebook, notebookOpen, setRoomNames } from './notebook.js';
import { openAsk, askOpen, holdV, closeAsk } from './askbox.js';
import { hush } from './voice.js';
import { speakLine, stopSpeaking, voicesSummary } from '../ui/speech.js';
import { voicesOn, setVoicesOn } from '../state/prefs.js';
import { SCHOOL, classRoaming } from './session.js';
import { askTeacher, reviewExplanation, reviewWriting, teacherReady, NO_ANSWER } from '../ai/teacher.js';
import {
  school, lessonDone, finishLesson, resumeAt, keepPlace, savedCode, keepCode, tallyCheck,
  keepQuestion, metProfessor, meetProfessor, heroName, postDaily, calendarDays, deedsOn, dayRoom, dayFullWords,
  assignHomework, homeworkOf,
} from '../state/state.js';
import { lessonEndLine } from './homework.js';

// The classroom: a lesson taught, start to finish. He sits at a desk (main.js
// seats him and turns the eye to the front); the professor greets him, asks
// which class and which lesson, and teaches it from its script
// (./lessons/ — a class's file is fetched as he sits down in its room, and
// waited for only if he chooses faster than it comes; what the menus count is
// read from the manifest): a line at a time in the speech box, the slate board at the
// front written up as she goes (and copied, readable, onto the board card at
// the side of the screen), quick questions to answer, notes to write in his
// own words, an idea to explain back, problems worked on the slate on his
// desk (computer.js, full screen) — or, in an English class, pieces written at
// his writing desk (writer.js, opened through the same openSlate, where the
// professor reads his draft: teacher.js reviewWriting) — and pauses for his
// questions. At the end:
// what to remember, the homework — into his journal if he likes —, a set of
// practice questions on it left in his notebook (homework.js), and, the first
// time through, the lesson itself logged as a deed of Wisdom.
//
// He may ask at any moment: Q opens the question box, and holding V asks
// aloud (voice.js). N opens the notebook, B shows or hides the board card.
// Esc (or Leave) walks out of the lesson; his place is kept, and the next
// time he sits down in that room the lesson begins where he left it.
//
// He is FREE TO MOVE while the lesson goes on (RUNTIME §2.1): a movement key
// stands him up, and he may walk the room and look about, the lesson going on
// in the speech box (which then leaves him his movement keys: talk.js `roam`).
// The keys are the class's only while his hands are on something — a note,
// the question box, the slate, a problem's sheet, a word to type — and through
// a final test, which he takes seated and stays seated for (session.js
// classHoldsKeys: main.js reads it). Walking out of the room pauses the lesson,
// his place kept, as Esc does (main.js watches the room's box: pauseClass()).
// The new kinds of step — a lab at a station, a problem, a language's four —
// are run by ./steps.js; the final test by ./exam.js.
//
//   holdClass({ room, classroom, scholar, openSlate, logDeed, where, seated, seat, deskView, takesE, begin })
//       → Promise<boolean>
//       room: the room's id ('wren', …) · classroom: the place's classrooms[room] (its board, its
//         stations, its box) · scholar: the professor's figure (turned to the board as she writes)
//       openSlate(exercise, opts) → Promise<{ passed, code }> (computer.js; a 'write' exercise opens the writing desk)
//       logDeed(text) → { ok, why? }: today's deed posted and done (main.js knows the board)
//       where() → {x, y, z}: where he stands · seated() → is he at a desk
//       seat() → Promise<boolean>: walk him to a desk of the room and sit him (for a test)
//       deskView(): the eye brought round behind him to the board (a test begins)
//       takesE() → may the speech box have E (the game has nothing of its own at hand for it)
//       begin: { test: classId } — straight to that class's final test (the test world's "school test")
//   pauseClass()    walked out of the room: the lesson paused, his place kept (main.js)
//   jumpToLab()     the test world's "school lab": on to the next lab step of the lesson in hand
//   classInSession() → { room, lesson, step } | null
//   speakingNow()   the room whose professor is mid-line (her lips, main.js)
//   inClass()

setRoomNames((id) => {
  const r = ROOMS[id];
  return r ? `${r.name}, ${r.floor ? 'upstairs' : 'downstairs'} · ${r.teacher.short}` : '';
});

let live = null; // the class in session: { room, lesson, step, ... }
let speakingRoom = null;
const prefs = { board: true }; // (her lines are read aloud by the speech box itself since 2026-12-15: the game's own Voices setting)
try {
  Object.assign(prefs, JSON.parse(localStorage.getItem('crownbound_classroom') ?? '{}'));
} catch {
  // the defaults
}
const keepPrefs = () => {
  try {
    localStorage.setItem('crownbound_classroom', JSON.stringify(prefs));
  } catch {
    // only the preference is lost
  }
};

export const inClass = () => live !== null;
export const speakingNow = () => speakingRoom;
// (the same, kept where the game reads it each frame: session.js)
const mirror = () => {
  SCHOOL.inClass = live !== null;
  SCHOOL.speaking = speakingRoom;
  SCHOOL.room = live?.room ?? null;
  if (!live) {
    SCHOOL.lab = null;
    SCHOOL.test = false;
    SCHOOL.hands = 0;
  }
};

// his hands on something (a note, the question box, the slate, a problem, a word to type): the keys are the
// class's while fn's promise runs — he stands still, the eye stays — and his again after (main.js reads it)
async function hands(fn) {
  SCHOOL.hands++;
  try {
    return await fn();
  } finally {
    SCHOOL.hands = Math.max(0, SCHOOL.hands - 1);
  }
}

export const classInSession = () => (live ? { room: live.room, lesson: live.lesson?.id ?? null, step: live.step, testing: SCHOOL.test } : null);

// walked out of the room (main.js, the room's box): the lesson paused, his place kept, as Esc does
export function pauseClass() {
  if (!live || SCHOOL.test) return false;
  live.walkedOut = true;
  leaveTalk();
  return true;
}

// The test world's "school lab": the step in hand is called off and the lesson
// goes on at its next lab. Answers what was done, in words.
export function jumpToLab() {
  if (!live?.lesson || live.finishing) return 'Sit at a desk and begin a lesson first.';
  if (SCHOOL.test) return 'Not during a test.';
  const steps = live.lesson.steps;
  const at = steps.findIndex((s, i) => i > live.step && s.lab);
  const back = at < 0 ? steps.findIndex((s, i) => i >= live.step && s.lab) : at;
  if (back < 0) return `There is no lab left in “${live.lesson.title}”.`;
  live.jumpTo = back;
  if (!jumpTalk()) live.jumpTo = null;
  return live.jumpTo === null ? 'Wait for the line to finish, then try again.' : `On to the lab: “${steps[back].lab.title}”.`;
}

// ---------- the lesson bar and the board card ----------

let bar = null;
let card = null;

function showBar(title, sub) {
  bar ??= document.createElement('div');
  bar.id = 'sc-bar';
  bar.className = 'sc-card';
  bar.innerHTML = `
    <div class="sc-bar-title">
      <div class="sc-bar-class">${esc(sub)}</div>
      <div class="sc-bar-lesson">${esc(title)}</div>
      <div class="sc-bar-track"><div class="sc-bar-fill"></div></div>
    </div>
    <div class="sc-bar-tools">
      <button class="sc-btn" data-act="ask" title="Ask your professor anything — Q, or hold V and speak">Ask <kbd>Q</kbd><kbd>V</kbd></button>
      <button class="sc-btn" data-act="notes" title="Your notebook">Notebook <kbd>N</kbd></button>
      <button class="sc-btn${prefs.board ? ' on' : ''}" data-act="board" title="The board, written out">Board <kbd>B</kbd></button>
      ${voicesSummary().can ? `<button class="sc-btn${voicesOn() ? ' on' : ''}" data-act="voice" title="Every line spoken aloud, the box as its subtitles (the Voices setting)">Voices</button>` : ''}
      <button class="sc-btn quiet" data-act="leave" title="Leave the lesson — your place is kept">Leave <kbd>Esc</kbd></button>
    </div>`;
  if (!bar.isConnected) document.body.appendChild(bar);
  bar.onclick = (e) => {
    const act = e.target.closest('[data-act]')?.dataset.act;
    if (act) tool(act);
  };
}

function setProgress(k) {
  const fill = bar?.querySelector('.sc-bar-fill');
  if (fill) fill.style.width = `${Math.round(Math.min(1, Math.max(0, k)) * 100)}%`;
}

function showCard(board) {
  if (!board) return;
  card ??= document.createElement('div');
  card.id = 'sc-board';
  const lines = board.lines?.length ? `<ul>${board.lines.map((l) => `<li>${rich(l).replace(/^<p>|<\/p>$/g, '')}</li>`).join('')}</ul>` : '';
  const code = board.code ? `<pre class="sc-code">${esc(board.code)}</pre>` : '';
  const body = board.html ?? `${lines}${code}`;
  card.innerHTML = `<h3>${esc(board.title)}</h3>${body}<div class="sc-board-foot"><button data-copy-board>Copy the board into my notebook</button></div>`;
  // the copy is offered as a page already filled in: the board's words, his to trim
  card.querySelector('[data-copy-board]').onclick = () => copyBoard(board);
  card.classList.toggle('hidden', !prefs.board);
  if (!card.isConnected) document.body.appendChild(card);
}

async function copyBoard(board) {
  const words = [...(board.lines ?? []), ...(board.code ? [board.code] : [])].join('\n');
  const pending = writeNote({ prompt: `From the board — ${board.title}. Keep it as it is, or put it in your own words.`, lesson: live?.lesson?.id ?? null, title: 'Copy the board', button: 'Save to my notebook' });
  // fill the page with the board's words (the sheet is on the page by now)
  const ta = document.querySelector('.sc-overlay [data-text]');
  if (ta) ta.value = words;
  await pending;
}

function hideScreens() {
  bar?.remove();
  card?.remove();
  closeAsk();
  closeSteps();
}

function tool(act) {
  if (!live) return;
  // in a test: no notebook, no questions, no board card — only Leave
  if (SCHOOL.test && act !== 'leave' && act !== 'voice') return;
  if (act === 'ask') askNow();
  else if (act === 'notes') {
    if (!notebookOpen()) hands(() => openNotebook());
  } else if (act === 'board') {
    prefs.board = !prefs.board;
    keepPrefs();
    card?.classList.toggle('hidden', !prefs.board);
    bar?.querySelector('[data-act="board"]')?.classList.toggle('on', prefs.board);
  } else if (act === 'voice') {
    setVoicesOn(!voicesOn());
    if (!voicesOn()) {
      stopSpeaking();
      hush();
    }
    bar?.querySelector('[data-act="voice"]')?.classList.toggle('on', voicesOn());
  } else if (act === 'leave') {
    leaveTalk();
  }
}

// ---------- questions ----------

function teacherOf(room) {
  const r = ROOMS[room];
  return { ...r.teacher, room, lang: r.lang ?? null, language: r.lang ? languageName(r.lang) : null };
}

// what the professor knows of where the lesson stands, for the AI
function lessonFacts() {
  if (!live?.lesson) return null;
  const c = classById(live.lesson.id.split('-')[0]);
  return { ...live.lesson, classCode: c.code, classTitle: c.title };
}

async function answer(question, code = null) {
  const T = teacherOf(live.room);
  const history = live.asked.slice(-3);
  const r = await askTeacher({ teacher: T, lesson: lessonFacts(), step: { board: live.board, said: live.said }, question, code, history });
  if (r.text) {
    live.asked.push({ q: question, a: r.text });
    keepQuestion({ lesson: live.lesson?.id ?? null, q: question, a: r.text });
    speakLine(T.short, r.text, { tag: 'teacher' }); // (her answer, read aloud in her own voice)
    return r;
  }
  return { text: null, said: NO_ANSWER[r.why] ?? NO_ANSWER.error };
}

function askNow(first = '', { byV = false } = {}) {
  if (!live || SCHOOL.test) return Promise.resolve();
  const T = teacherOf(live.room);
  if (askOpen()) return openAsk({ teacher: T.short, onAsk: (q) => answer(q), first, log: live.asked.slice(-4), byV });
  return hands(() => openAsk({ teacher: T.short, onAsk: (q) => answer(q), first, log: live.asked.slice(-4), byV }));
}

// Q, N, B and V while the class is in session (not while he is writing somewhere)
const typing = (t) => t instanceof HTMLInputElement || t instanceof HTMLTextAreaElement || t?.isContentEditable;
let vHeld = false;
function onKey(e) {
  if (!live || SCHOOL.test || e.ctrlKey || e.metaKey || e.altKey || typing(e.target) || notebookOpen() || document.querySelector('#slate-root, .slate-root, [data-slate-root], #sc-solve, #sc-roomcard')) return;
  if (e.code === 'KeyV' && !e.repeat) {
    e.preventDefault();
    vHeld = true;
    if (!askOpen()) askNow('', { byV: true });
    holdV(true); // the box is open now: talking goes straight into it
  } else if (e.code === 'KeyQ' && !e.repeat) {
    e.preventDefault();
    askNow();
  } else if (e.code === 'KeyN' && !e.repeat) {
    e.preventDefault();
    hands(() => openNotebook());
  } else if (e.code === 'KeyB' && !e.repeat) {
    e.preventDefault();
    tool('board');
  }
}
function onKeyUp(e) {
  if (e.code === 'KeyV' && vHeld) {
    vHeld = false;
    holdV(false);
  }
}
window.addEventListener('keydown', onKey);
window.addEventListener('keyup', onKeyUp);

// ---------- the board ----------

function writeBoard(board) {
  live.board = board;
  live.classroom.board.write(board);
  showCard(board);
  // she turns to the board to write it, then back to the class
  const s = live.scholar;
  const b = live.classroom.board.group.position;
  s.turnTo(b.x, b.z);
  clearTimeout(live.turnBack);
  live.turnBack = setTimeout(() => s.turnBack(), 1500);
  sfx.page();
}

// ---------- what she says ----------

const PRAISE = ['Right.', 'Exactly right.', 'Yes — well done.', 'That’s it.', 'Good.'];
const KEEP = ['Good — that’s yours now.', 'Nicely put. Keep it.', 'Good note.', 'That will help you later.'];
const pick = (list) => list[Math.floor(Math.random() * list.length)];

// one line said, the way every line of the class is: read aloud if he asked, her lips moving
function sayer(t, name) {
  return (text, opts) => {
    live.said = text;
    return t.say(name, text, opts);
  };
}

// ---------- a lesson's steps ----------

async function teach(t, lesson, from = 0) {
  const T = teacherOf(live.room);
  const say = sayer(t, T.short);
  const steps = lesson.steps;
  live.lesson = lesson;
  live.asked = [];
  live.finishing = false;
  const c = classById(lesson.id.split('-')[0]);
  const n = lessonsOf(c.id).indexOf(lesson) + 1;
  showBar(`Lesson ${n}: ${lesson.title}`, `${c.code} · ${T.short}`);

  // picking up where he left off: the last board is put back up first
  if (from > 0) {
    const lastBoard = [...steps.slice(0, from + 1)].reverse().find((s) => s.board)?.board;
    if (lastBoard) writeBoard(lastBoard);
    await say(`Welcome back. We were in the middle of “${lesson.title}”. Let’s pick it up.`);
  }

  // what the new kinds of step (steps.js) are handed
  const ctx = {
    t,
    say,
    T,
    lesson,
    hands,
    scholar: live.scholar,
    station: (i) => stationAt(i),
    near: (st) => near(st),
    arrive: (st) => arrival(st),
    setLab: (lab) => (SCHOOL.lab = lab ? { room: live.room, ...lab } : null),
  };

  for (let i = from; i < steps.length; i++) {
    const s = steps[i];
    live.step = i;
    keepPlace(lesson.id, i);
    setProgress(i / (steps.length + 4));
    try {
      await runStep(ctx, s, i, c, n);
    } catch (err) {
      if (err !== JUMPED) throw err;
    }
    // the test world's "school lab": on to the lab
    if (live.jumpTo != null) {
      i = live.jumpTo - 1;
      live.jumpTo = null;
    }
  }
  // (the next lesson, if he wants it now: holdClass teaches it straight on)
  return finish(say, lesson, c, n);
}

async function runStep(ctx, s, i, c, n) {
  const { say, lesson, T } = ctx;
  if (s.say !== undefined) {
    if (s.board) writeBoard(s.board);
    await say(s.say);
  } else if (s.pause !== undefined) {
    const r = await say(s.pause, { replies: ['I have a question', 'No questions — let’s go on'] });
    if (r === 0) {
      await askNow();
      await say(pick(['Good question.', 'Keep asking like that.', 'I like that question.']) + ' On we go.');
    }
  } else if (s.note) {
    const r = await say(s.note.prompt, { replies: ['Write it in my notebook', 'Skip it for now'] });
    if (r === 0) {
      const text = await hands(() => writeNote({ prompt: s.note.prompt, example: s.note.example ?? '', lesson: lesson.id }));
      if (text) await say(pick(KEEP));
    }
  } else if (s.check) {
    await check(say, lesson, s.check);
  } else if (s.explain) {
    await explain(say, lesson, s.explain, T);
  } else if (s.code) {
    await exercise(say, lesson, i, s.code, c, n);
  } else if (s.lab) {
    await runLab(ctx, s.lab);
  } else if (s.solve) {
    await runSolve(ctx, s.solve);
  } else if (s.phrase) {
    await runPhrase(ctx, s.phrase);
  } else if (s.speak) {
    await runSpeak(ctx, s.speak);
  } else if (s.translate) {
    await runTranslate(ctx, s.translate);
  } else if (s.listen) {
    await runListen(ctx, s.listen);
  } else {
    // a kind of step this classroom does not run (yet): passed over, never a stop
    console.warn(`${lesson.id}, step ${i + 1}: the classroom does not know this kind of step (${Object.keys(s).join(', ') || 'empty'}) — passed over`);
  }
}

// ---------- the room's stations ----------

// Station i of the room, in the world: the place's own (a peak's kit puts one at
// each catalogue station), named as the catalogue names it. A lab whose station
// the room has not got is held at its first; a room with none at all, where he stands.
function stationAt(i) {
  const list = live?.classroom?.stations;
  if (!Array.isArray(list) || !list.length) return null;
  const used = list[i] ? i : 0;
  const st = list[used];
  const names = stationsOf(live.room);
  return { radius: 1.3, ...st, label: st.label ?? names[used] ?? names[0] ?? 'the demonstration table' };
}

function near(st) {
  const p = live?.where?.();
  if (!p || !st) return true;
  return Math.hypot(p.x - st.x, p.z - st.z) <= (st.radius ?? 1.3) && Math.abs((p.y ?? 0) - (st.y ?? p.y ?? 0)) < 1.5;
}

// settles when he comes to the station (walking, or E: main.js walks him there)
function arrival(st) {
  let timer = 0;
  const promise = new Promise((resolve) => {
    timer = setInterval(() => {
      if (!live) return clearInterval(timer);
      if (near(st)) {
        clearInterval(timer);
        resolve('arrived');
      }
    }, 150);
  });
  return { promise, cancel: () => clearInterval(timer) };
}

async function check(say, lesson, c) {
  let tries = 0;
  for (;;) {
    const r = await say(c.ask, { replies: c.replies });
    tries++;
    if (r === c.right) {
      tallyCheck(lesson.id, tries === 1);
      sfx.questDone();
      await say(`${tries === 1 ? pick(PRAISE) : 'There it is.'} ${c.why}`);
      return;
    }
    if (tries >= 2) {
      tallyCheck(lesson.id, false);
      await say(`Not quite — it’s “${c.replies[c.right]}”. ${c.why}`);
      return;
    }
    await say(`Not quite. Think about it once more.`);
  }
}

async function explain(say, lesson, x, T) {
  const r = await say(x.ask, { replies: ['Explain it — type it or say it', 'Show me how you’d put it first'] });
  if (r === 1) {
    await say(`Here’s how I’d put it: ${x.model}`);
    const r2 = await say('Now try it in your own words — it’s how it sticks.', { replies: ['All right, I’ll try', 'Skip it for now'] });
    if (r2 === 1) return;
  }
  const answerText = await hands(() => writeNote({ prompt: x.ask, lesson: lesson.id, title: 'Explain it back', button: 'Hand it in' }));
  if (!answerText) {
    await say('That’s all right. Try it later — your notebook will remind you.');
    return;
  }
  if (teacherReady()) {
    const reading = reviewExplanation({ teacher: T, lesson: lessonFacts(), ask: x.ask, model: x.model, answer: answerText });
    // (the line stands while she reads, so the talk has it in hand: Esc leaves at once, and is not also the settings')
    const fb = await say('Let me read what you wrote…', { until: reading, hint: 'She is reading…' });
    if (fb?.text) {
      keepQuestion({ lesson: lesson.id, q: `Explain: ${x.ask}\n\nMy answer: ${answerText}`, a: fb.text });
      await say(fb.text);
      return;
    }
  }
  // the server away, or no answer: she shows hers, and he compares
  const hits = x.look.filter((w) => answerText.toLowerCase().includes(String(w).toLowerCase()));
  await say(hits.length >= Math.ceil(x.look.length / 2) ? 'Good — you’ve got the heart of it.' : 'Thank you. Compare yours with mine.');
  await say(`Here’s how I’d put it: ${x.model}`);
}

// A problem worked at his desk: the slate for code, the writing desk for a
// writing exercise (kind 'write') — the same door (openSlate) for both.
async function exercise(say, lesson, i, x, c, n) {
  const write = x.kind === 'write';
  const desk = write ? 'my writing desk' : 'my slate';
  const was = savedCode(lesson.id, i);
  const r = await say(`${was?.passed ? (write ? 'You finished this one before' : 'You solved this one before') : write ? 'Time to write, at your writing desk' : 'Time for your slate'}: “${x.title}”.`, { replies: [was?.passed ? `Open ${desk} again` : `Open ${desk}`, 'Skip it for now'] });
  if (r === 1) {
    await say('All right. It will be waiting in this lesson when you come back.');
    return;
  }
  const T = teacherOf(live.room);
  const res = await hands(() => live.openSlate(x, {
    heading: `${c.code} · Lesson ${n} — ${lesson.title}`,
    saved: was?.code ?? null,
    teacher: T.short,
    onSave: (code) => keepCode(lesson.id, i, code, false),
    onAsk: async (q, code) => {
      const a = await answer(q, code);
      return a.text ?? a.said;
    },
    // the writing desk's "Ask the professor": a reading of his draft
    onReview: write ? (text) => readDraft(T, lesson, x, text) : undefined,
    onNotebook: () => openNotebook(),
  }));
  keepCode(lesson.id, i, res?.code ?? was?.code ?? '', !!res?.passed);
  if (res?.passed) {
    sfx.levelUp();
    await say(x.after ?? (write ? 'Well done. That’s real writing, and it’s yours.' : 'Well done. That’s real code, and you wrote it.'));
  } else {
    await say(`That’s all right — your ${write ? 'draft' : 'code'} is kept. Come back to it whenever you like.`);
  }
}

// the professor reads what he wrote (teacher.js reviewWriting); kept in the notebook's questions
async function readDraft(T, lesson, x, text) {
  const r = await reviewWriting({ teacher: T, lesson: lessonFacts(), exercise: x, text });
  if (r.why === 'away') return { text: null, said: 'I can’t read drafts just now. Until I can, the checks and the model answer will guide you.' };
  if (!r.text) return { text: null, said: NO_ANSWER[r.why] ?? NO_ANSWER.error };
  keepQuestion({ lesson: lesson.id, q: `Please read my draft of “${x.title}”.`, a: r.text });
  speakLine(T.short, r.text, { tag: 'teacher' });
  return r;
}

async function finish(say, lesson, c, n) {
  live.finishing = true;
  setProgress(0.92);
  writeBoard({ title: 'What to remember', lines: lesson.recap.slice(0, 5) });
  await say('Let’s sum up what we did today.');
  for (const r of lesson.recap) await say(r);
  if (lesson.words?.length) {
    // a language lesson's words are its vocabulary: on the board card with how each is said
    if (lesson.words.some((w) => w.say)) showCard({ title: 'New words', lines: lesson.words.map((w) => `${w.term}${w.say ? ` (${w.say})` : ''} — ${w.means}`) });
    await say(`The new words — ${lesson.words.map((w) => w.term).slice(0, 6).join(', ')} — are in your notebook now.`);
  }

  // the homework, with its steps on the board card
  const hw = lesson.homework;
  writeBoard({ title: 'Homework', lines: [hw.deed] });
  showCard({ title: 'Homework', html: `<p><b>${esc(hw.deed)}</b></p>${rich(hw.how)}${hw.link ? `<p><a href="${esc(hw.link)}" target="_blank" rel="noopener" style="color:#e6c06a">${esc(hw.link)}</a></p>` : ''}` });
  // (heard for the first time: marked heard only once the deed has been offered, below — a class left, walked out
  // of or reloaded at the homework or at the offer is offered it again, never lost and never paid twice)
  const first = !lessonDone(lesson.id);
  if (!first) finishLesson(lesson.id);
  setProgress(1);
  // (Software Engineering's homework is as often a person, a sketch or a team as a computer)
  // (code is done on his own computer; everything else — an essay, a lab at the sink, a word in Spanish, a talk with
  // a banker — is done in real life, out in the world)
  const where = /^CS\b/.test(c.code) ? 'on your own computer' : /english/i.test(teacherOf(live.room).subject ?? '') ? 'outside the game' : 'in real life';
  const hr = await say(`Your homework, ${where}: ${hw.deed}. The steps are on your board card.`, { replies: ['Put it in my journal for tomorrow', 'Put it in my journal for today', 'Not now'] });
  if (hr < 2) {
    const days = calendarDays();
    const date = hr === 0 ? days[1] ?? days[0] : days[0];
    const q = postDaily(hw.deed, { date, virtues: ['wis'] });
    await say(q ? `It’s in your journal for ${hr === 0 ? 'tomorrow' : 'today'}, in Wisdom’s yellow. Do it in real life, then mark it done.` : dayFullWords(dayRoom(deedsOn(date)).left, { today: hr !== 0, name: 'Tomorrow' }));
  }
  // the in-game homework: a set of practice questions on this lesson, given once (homework.js deals it
  // afresh each time it is done) and waiting in his notebook — one line, nothing to choose. It pays
  // nothing, and it never marks the lesson heard: the first hearing is still marked below, after the offer.
  const given = assignHomework(lesson.id);
  await say(lessonEndLine(given ? 'new' : homeworkOf(lesson.id)?.done ? 'done' : 'waiting'));
  if (first) {
    const lr = await say('You studied today. Shall I sign your journal for it?', { replies: ['Yes — log this lesson as a deed of Wisdom', 'No, thank you'] });
    finishLesson(lesson.id);
    if (lr === 0) {
      const done = live.logDeed(`Studied ${c.code}: ${lesson.title}`);
      await say(done.ok ? 'Signed. Wisdom grows by what you actually do.' : done.why ?? 'Your journal would not take it just now.');
    }
  }
  const all = lessonsOf(c.id);
  const next = all[n] ?? null;
  if (!next) {
    const book = school();
    if (finishedClass(book, c.id)) {
      await say(`That was the last lesson of ${c.code}, and you have passed its test. You finished the class, ${heroName() || 'friend'}. Be proud of that.`);
      return null;
    }
    const heardAll = lessonIds(c.id).every((id) => lessonDone(id));
    if (!heardAll) {
      await say(`That was the last lesson of ${c.code}. A few earlier ones are still to hear — then its final test.`);
      return null;
    }
    const r = await say(`That was the last lesson of ${c.code}, ${heroName() || 'friend'}. All that’s left is its final test — whenever you’re ready.`, { replies: ['Take the final test now', 'Another day'] });
    if (r === 0) await finalTest(say, c);
    return null;
  }
  const r = await say(`Next time: “${next.title}”.`, { replies: ['Start it now', 'That’s enough for today'] });
  return r === 0 ? next : null;
}

// ---------- the final test ----------

// He takes it seated at a desk of the room, and stays seated (session.js
// testing(): main.js keeps the keys and the eye). Not seated: asked to take a
// seat — E at any desk of the room, or "Sit me down" walks him to one.
async function finalTest(say, c) {
  if (!live.seated?.()) {
    const r = await say('Take a seat first — the test is taken at a desk.', { replies: ['Sit me down', 'Not now'], until: live.seated ? waitSeated() : undefined, hint: 'Sit at any desk — or choose' });
    if (r === 1) return null;
    if (r === 0 && !live.seated?.()) {
      // (said while he is walked there, so the talk has a line in hand: Esc, or walking out, ends it at once)
      const sat = await say('This way — take this desk.', { until: Promise.resolve(live.seat?.() ?? false), hint: 'A movement key stops the walk' });
      if (!sat) {
        await say('Sit down at any desk of the room when you’re ready, then ask me for the test again.');
        return null;
      }
    }
  }
  live.deskView?.();
  const T = teacherOf(live.room);
  const pool = examOf(c.id) ?? [];
  card?.classList.add('hidden');
  showBar(`Final test`, `${c.code} · ${T.short}`);
  setProgress(0);
  // during the test the bar keeps only Leave (Ask, Notebook, Board and Voices do nothing then: school.css), and
  // the wall board is wiped to the test's name — the last lesson's homework is not left up over it
  bar?.classList.add('testing');
  live.classroom?.board?.write?.({ title: `${c.code} · Final test`, lines: ['No notes. No questions.', 'Take your time.'] }, { atOnce: true });
  // seated he stays, from the moment the test is put to him ("Ready?") — not only once it has begun: else a
  // movement key while he decides stands him up, and "Begin the test" has him take it on his feet
  SCHOOL.test = true;
  closeAsk();
  try {
    return await runTest(
      {
        say,
        scholar: live.scholar,
        seats: live.classroom?.seats ?? [],
        setTest: (on) => {
          SCHOOL.test = !!on;
          if (on) {
            closeAsk();
            stopSpeaking('teacher');
            hush();
          }
        },
      },
      c,
      pool
    );
  } finally {
    SCHOOL.test = false;
    bar?.classList.remove('testing');
    card?.classList.toggle('hidden', !prefs.board);
  }
}

// settles when he sits down at a desk of the room (polled: main.js knows the desks)
function waitSeated() {
  return new Promise((resolve) => {
    const timer = setInterval(() => {
      if (!live) return clearInterval(timer);
      if (live.seated?.()) {
        clearInterval(timer);
        resolve('seated');
      }
    }, 150);
  });
}

// ---------- the class: greeting, choosing, teaching ----------

function classMenuItems(room) {
  return CLASSES.filter((c) => c.room === room);
}

// how far he is through a class, from the manifest and his tests: no lesson is fetched to say it
// (and what it builds on that he has not finished: a suggestion, "needs CS 101")
const unmet = (c) => (c.needs ?? []).filter((id) => classById(id) && !finishedClass(school(), id));
const progressWord = (c) => {
  const need = unmet(c);
  return `${classProgress(school(), c.id).word}${need.length ? ` · needs ${need.map((id) => classById(id).code).join(', ')}` : ''}`;
};

export async function holdClass({ room, classroom, scholar, openSlate, logDeed, where, seated, seat, deskView, takesE, begin }) {
  if (live) return false;
  live = { room, classroom, scholar, openSlate, logDeed, where, seated, seat, deskView, takesE, lesson: null, step: 0, asked: [], board: null, said: '', walkedOut: false, jumpTo: null };
  mirror();
  const T = teacherOf(room);
  const name = heroName();
  let ended = false;
  let ok = false;
  // the room's lessons are sent for as he sits down: by the time he has been greeted they are in
  loadAll(classMenuItems(room).map((c) => c.id));
  try {
  ok = await runTalk(
    async (t) => {
      const say = sayer(t, T.short);
      // the test world's "school test <class>": straight to it
      if (begin?.test) {
        const c = classById(begin.test);
        if (!lessonsOf(c.id).length && lessonCount(c.id)) await t.wait(T.short, loadLessons(c.id));
        if (!(examOf(c.id) ?? []).length) {
          await say(`${c.code} has no lessons or test on the shelf yet.`);
          return;
        }
        await finalTest(say, c);
        ended = true;
        return;
      }
      if (meetProfessor(room)) {
        await say(`Welcome to ${ROOMS[room].name}. I’m ${T.name}.`);
        await say(T.hello ?? T.about);
        // (this peak's own counselor: at the Commons' gate, on any other peak by its dock)
        const campus = ROOMS[room].campus ?? 'commons';
        if (!metProfessor(campus === 'commons' ? 'counselor' : `advisor:${campus}`)) await say(`You haven’t seen the counselor ${campus === 'commons' ? 'at the gate' : 'by the dock'} yet? No matter — anyone may sit in.`);
        await say('Here’s how my class works: I teach, you answer, you write things down, and you ask me anything — any time. Hold V and just ask. You’re free to stand up and look around while I talk; sit back down whenever you like.');
      } else {
        await say(`${pick(['Welcome back', 'Good to see you', 'Ah, there you are'])}${name ? `, ${name}` : ''}.`);
      }
      // which class, and which lesson
      for (;;) {
        const classes = classMenuItems(room);
        if (!classes.length) {
          await say('No classes are taught in this room yet.');
          return;
        }
        let cls = classes[0];
        if (classes.length > 1) {
          const r = await say('Which class today?', { replies: [...classes.map((c) => `${c.code} — ${c.title} (${progressWord(c)})`), 'Nothing today — I’ll get up'] });
          if (r === classes.length) return;
          cls = classes[r];
        }
        // what it builds on: a suggestion, never a gate
        const missing = unmet(cls);
        if (missing.length) {
          const r = await say(`${cls.code} builds on ${missing.map((id) => classById(id).code).join(', ').replace(/, ([^,]*)$/, ' and $1')}. You may take it anyway — it will just make more sense after.`, { replies: ['Take it anyway', 'Choose another class'] });
          if (r === 1) {
            if (classes.length > 1) continue;
            return;
          }
        }
        // its lessons: here already, most times — else she thinks a moment while they come
        const written = lessonCount(cls.id) > 0;
        const all = !written ? [] : lessonsOf(cls.id).length ? lessonsOf(cls.id) : (await t.wait(T.short, loadLessons(cls.id))) ?? [];
        if (!all.length) {
          // a class in the catalogue whose lessons are not on the shelf yet — or whose
          // file would not come just now (the console says why; the next asking tries again)
          const line = written ? `I can’t get at ${cls.code}’s lessons just now. Give it a moment, then ask me again.` : `${cls.code}’s lessons are still being written. Come back to it soon.`;
          const r = await say(line, { replies: classes.length > 1 ? ['Choose another class', 'Nothing today — I’ll get up'] : ['Nothing today — I’ll get up'] });
          if (r === 0 && classes.length > 1) continue;
          return;
        }
        const resume = school()?.resume;
        const inProgress = resume && all.find((l) => l.id === resume.lesson);
        const heardAll = all.every((l) => lessonDone(l.id));
        const next = all.find((l) => !lessonDone(l.id)) ?? all[0];
        const head = inProgress ?? next;
        // its units (lessons/index.js, THE FOUR UNITS): the menu shows one unit at a time — the one the next lesson is
        // in — and "Another unit…" goes to the others (a class still at its first unit has no such item)
        const unitAt = (l) => unitOf(cls.id, all.indexOf(l) + 1);
        const units = [...new Set(all.map(unitAt))];
        const unitWord = (u) => `Unit ${u + 1} · ${UNITS[u]}`;
        const prog = classProgress(school(), cls.id);
        let showing = unitAt(head);
        let lesson = null;
        for (;;) {
          const inUnit = all.filter((l) => unitAt(l) === showing);
          const shown = (showing === unitAt(head) ? [head, ...inUnit.filter((l) => l !== head)] : inUnit).slice(0, 6);
          // the final test: offered once every lesson has been heard
          const testItem = heardAll ? (prog.test?.passed ? 'Test passed ✓ — take it again' : 'Take the final test') : null;
          const other = units.length > 1 ? 'Another unit…' : null;
          const items = [...(testItem ? [testItem] : []), ...shown.map((l) => `Lesson ${all.indexOf(l) + 1}: ${l.title}${lessonDone(l.id) ? ' ✓' : l === inProgress ? ' (continue)' : ''}`), ...(other ? [other] : []), 'Back'];
          const where = units.length > 1 ? `${unitWord(showing)}. ` : '';
          const lead =
            showing !== unitAt(head)
              ? `${where}Which lesson?`
              : inProgress
                ? `${where}We were partway through “${inProgress.title}”. Pick it up?`
                : heardAll
                  ? prog.test?.passed
                    ? `You’ve heard every lesson of ${cls.code} and passed its test. Hear one again?`
                    : `You’ve heard every lesson of ${cls.code}. Its final test is waiting — or hear a lesson again.`
                  : `${where}Lesson ${all.indexOf(next) + 1}, “${next.title}”, is next. Or choose another.`;
          const r = await say(lead, { replies: items });
          if (r === items.length - 1) break;
          if (testItem && r === 0) {
            await finalTest(say, cls);
            break;
          }
          if (other && r === items.length - 2) {
            const heard = (u) => all.filter((l) => unitAt(l) === u && lessonDone(l.id)).length;
            const of = (u) => all.filter((l) => unitAt(l) === u).length;
            const ur = await say(`${cls.code} has ${units.length} units. Which one?`, { replies: [...units.map((u) => `${unitWord(u)} — ${heard(u)} of ${of(u)} heard`), 'Back'] });
            if (ur < units.length) showing = units[ur];
            continue;
          }
          lesson = shown[r - (testItem ? 1 : 0)];
          break;
        }
        if (!lesson) continue;
        // lesson after lesson, while he wants another
        while (lesson) {
          const from = lesson === inProgress ? resumeAt(lesson.id) : 0;
          lesson = await teach(t, lesson, from);
        }
        ended = true;
        return;
      }
    },
    {
      you: () => heroName() || 'You',
      onVoice: (who, speaking) => {
        speakingRoom = speaking && who === T.short ? room : null;
        mirror();
      },
      // (her lines are English, read in an English voice — the speech box's own — and never over a phrase of the
      // room's language on the screen: speaking cuts off what was being said, and the phrase is the lesson)
      voice: () => !phraseShown(),
      // free to move: the speech box leaves him his movement keys (and E, when the game has something at hand)
      // (and Space, while he sits at a desk: there it is no leap, and the spec's "E / Enter / Space" moves the lesson on)
      roam: { on: () => classRoaming(), takesE: () => live?.takesE?.() ?? true, takesSpace: () => !!live?.seated?.() },
    }
  );
  } finally {
  // over, or left: the screens come down; a lesson left partway keeps its place (keepPlace, each step)
  stopSpeaking('teacher');
  hush();
  hideScreens();
  clearTimeout(live?.turnBack);
  scholar.turnBack();
  speakingRoom = null;
  const was = live;
  live = null;
  mirror();
  if (!ok && was?.lesson) {
    toast(was.walkedOut
      ? `You walked out of ${ROOMS[room].name}. Your place in “${was.lesson.title}” is kept — sit down there to go on.`
      : `Your place in “${was.lesson.title}” is kept — sit down in ${ROOMS[room].name} to go on.`);
  }
  if (ended) toast('Class is over. Your notebook has everything — press N anywhere at the university.');
  }
  return ok;
}
