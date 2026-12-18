// The speech box: how the folk of the village are talked with (src/folk/).
//
// It is not a panel. The world keeps moving behind it — she goes on breathing,
// the fire burns — and nothing is paused; main.js only withholds the keys from
// the player while a talk is staged, as it does abed and in the opening.
//
// A talk is a script: an async function handed the box, which says a line and
// waits for him.
//
//   runTalk(async (t) => {
//     await t.say('A neighbour', 'Are you my new neighbour?');           // her line; on when he presses on
//     const i = await t.say('A neighbour', 'Well?', { replies: ['I am.', 'No.'] });  // …or answers: which one
//     const name = await t.say('Mabel', 'And yours?', { ask: { lead: 'My name is', max: 20 } });  // …or writes
//     await t.pause(400);
//   });
//
// E, Enter, Space or a click on the box moves a line on (the first press only
// finishes the writing of it). Replies: 1–9, or ↑ ↓ and Enter, or a click.
// Esc, or the box's own "Leave" button, ends the talk from anywhere: the
// step being waited on is refused with LEFT, the script stops where it stood,
// and runTalk() answers false.
//
// The box has a quiet form too — callOut(): a line said TO him while the keys
// are still his (her hail to a stranger across the green, a word at parting).
// It takes no key and no click, and goes away by itself.
//
// A talk may ROAM (runTalk's `roam`: a class at Highstrand, where he walks the
// room while the professor teaches): while roam.on() the movement keys are the
// game's, not the box's — W and S no longer move a reply menu (↑ ↓ and the
// digits still do), Space is left to the game (unless roam.takesSpace() — he
// sits at a desk, where it is no leap), and E moves the talk on only
// while roam.takesE() says the game has nothing of its own for it (a desk to
// sit at, a display to read, a station to go to).
//
// A line may wait on the world (`until`: a promise): it is said, and stands
// until the promise settles (his walk to a station, a sheet he is working
// on) — a press does not move it on. With `replies` beside it he may answer
// instead: say() then answers the reply's index, or else whatever `until`
// resolved to. A narrator's line (`narrate: true`) has no name over it and is
// set in italics: what he sees, not what anyone says.
//
// A reply may be a string (his line, as ever) or { text, price?, off? } (Martia's
// stalls and taverns, CORE-body 2026-12-07): the text, then its price ("3 coins")
// after it; `off` greys it out and it cannot be picked (by digit, arrow, Enter or
// click). The box reads no save: whoever says the line decides what is off (the
// city's glue sets `off` where the price is more than his purse). A talk whose
// replies are all strings is drawn and answered byte for byte as before.
// SPOKEN ALOUD (2026-12-15, speech.js): every line a speaker says is said in their own voice, and the box is its
// subtitles — the whole line at once, not written out letter by letter. Once it has been said, a line with nothing
// to answer moves the talk on by itself (a beat later: CONFIG.speech.beat) unless that is switched off in the
// settings; E / Enter / Space still move on at once, cutting the voice short, and choosing a reply or writing an
// answer cuts it too. The narrator's lines and his own are not spoken. runTalk's `voice(who, step)` may say
// false to keep a line silent (a class with a phrase of another language on the screen). With the voices off, or a
// browser that cannot speak, the box is as it always was.
import { sfx } from './audio.js';
import { CONFIG } from '../state/config.js';
import { voicesMoveOn } from '../state/prefs.js';
import { speakLine, stopSpeaking, speakingNow, whenSaid } from './speech.js';

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
// a reply's own words, and whether it may not be picked (a string: its words, never off)
const replyText = (r) => (typeof r === 'string' ? r : String(r?.text ?? ''));
const replyOff = (r) => typeof r === 'object' && r !== null && !!r.off;
const replyPrice = (r) => (typeof r === 'object' && r !== null && Number.isFinite(r.price) ? `<em class="talk-price">${r.price === 1 ? '1 coin' : `${r.price} coins`}</em>` : '');
// a reply of many, as a button: a string exactly as it always was; a priced or put-off one with its price and its grey
function replyButton(r, i, on) {
  if (typeof r === 'string') return `<button data-reply="${i}"${i === on ? ' class="on"' : ''}><kbd>${i + 1}</kbd><span>${esc(r)}</span></button>`;
  const off = replyOff(r);
  const cls = [i === on && !off ? 'on' : '', off ? 'off' : ''].filter(Boolean).join(' ');
  return `<button data-reply="${i}"${cls ? ` class="${cls}"` : ''}${off ? ' aria-disabled="true"' : ''}><kbd>${i + 1}</kbd><span>${esc(replyText(r))}</span>${replyPrice(r)}</button>`;
}

// the first reply that may be picked — 0 for a talk of strings (as always); -1 if every one is off
const firstPickable = (replies) => (replies?.some?.(replyOff) ? replies.findIndex((r) => !replyOff(r)) : 0);

export const LEFT = Symbol('the talk was left');
// the step in hand called off from outside (jump(): the test world's way to skip ahead in a lesson)
export const JUMPED = Symbol('the step was jumped');

const PACE = 60; // letters a second, as a line writes itself out
const SETTLE = 300; // ms a fresh line is deaf to the keys: the press that brought it up is not also its answer
const calm = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

let root, whoEl, asideEl, lineEl, answerEl, hintEl;
let live = null; // the talk in hand: { step, left, onVoice, you, roam } — step is what the script is waiting on
let called = null; // a line called out to him, the keys still his: { who, timer }
let pen = null; // the line being written out: { text, t0, shown, done }
let raf = 0;

// ---------- the writing of a line ----------

function write() {
  if (!pen) return;
  const n = Math.min(pen.text.length, Math.floor(((performance.now() - pen.t0) / 1000) * PACE));
  if (n !== pen.shown) {
    pen.shown = n;
    lineEl.innerHTML = `${esc(pen.text.slice(0, n))}<span class="talk-unwrit">${esc(pen.text.slice(n))}</span>`;
  }
  if (n < pen.text.length) {
    raf = requestAnimationFrame(write);
  } else if (pen.done) {
    const done = pen.done;
    pen.done = null;
    done();
  }
}

// Write `text` out letter by letter, then done(). A line already part-written
// in the box (her hail, as the talk takes it up) goes on from where it stood.
function takeUpPen(text, done, whole = false) {
  cancelAnimationFrame(raf);
  const sofar = pen && pen.text === text ? Math.max(pen.shown, 0) : 0;
  pen = { text, t0: calm() || whole ? -1e9 : performance.now() - (sofar / PACE) * 1000, shown: -1, done };
  write();
}

const written = () => !!pen && pen.shown >= pen.text.length;

function head(who, aside) {
  whoEl.textContent = who;
  whoEl.classList.toggle('hidden', !who);
  asideEl.textContent = aside;
  asideEl.classList.toggle('hidden', !aside);
}

function showBox(form) {
  root.dataset.talk = form;
  root.classList.remove('hidden');
}

function hideBox() {
  cancelAnimationFrame(raf);
  pen = null;
  root.classList.add('hidden');
  delete root.dataset.talk;
}

// ---------- a line called out to him ----------

// The quiet form. who / text / aside as a line of a talk; hint: a word under
// it ("E — answer her"); seconds: how long it stands (0: until whoever called
// it takes it back with hush() — a call that is counted by the world's clock,
// not the wall's). Nothing while a talk is in hand.
export function callOut(who, text, { aside = '', hint = '', seconds = 9 } = {}) {
  if (live) return;
  hush();
  const mine = (called = { who, timer: 0 });
  head(who, aside);
  answerEl.innerHTML = '';
  hintEl.textContent = hint;
  document.body.classList.add('called');
  showBox('call');
  const spoken = speakLine(who, text, { aside, tag: 'call' });
  takeUpPen(text, null, spoken);
  // it stands its time — and, spoken, until it has been said (the subtitle does not leave before the voice)
  if (seconds > 0) mine.timer = setTimeout(() => (spoken ? whenSaid(() => called === mine && hush()) : hush()), seconds * 1000);
}

// …and taken back (it has stood its time; he has walked on; a talk begins)
export function hush() {
  if (!called) return;
  clearTimeout(called.timer);
  called = null;
  document.body.classList.remove('called');
  if (!live) hideBox();
}

export const calling = () => called !== null;

// ---------- a line of a talk, and what he may do about it ----------

function ready() {
  const s = live.step;
  s.ready = performance.now();
  root.dataset.talk = 'ready';
  if (!s.voiced) live.onVoice?.(s.who, false);
  if (s.replies?.length === 1) {
    // one thing to say: his own line, under his own name
    const r = s.replies[0];
    answerEl.innerHTML =
      typeof r === 'string'
        ? `<button class="talk-mine on" data-reply="0"><i>${esc(live.you())}</i><span>${esc(r)}</span></button>`
        : `<button class="talk-mine${replyOff(r) ? ' off' : ' on'}" data-reply="0"${replyOff(r) ? ' aria-disabled="true"' : ''}><i>${esc(live.you())}</i><span>${esc(replyText(r))}</span>${replyPrice(r)}</button>`;
    hintEl.textContent = 'E / Enter — say it';
  } else if (s.replies) {
    answerEl.innerHTML = s.replies.map((r, i) => replyButton(r, i, s.on)).join('');
    answerEl.classList.toggle('many', s.replies.length >= 6); // (six and more stand in two columns, so the box does not hide the one he talks with)
    hintEl.textContent = `1–${s.replies.length}, or ↑ ↓ and Enter`;
  } else if (s.ask) {
    answerEl.innerHTML = `
      <div class="talk-ask">
        <span>${esc(s.ask.lead ?? '')}</span>
        <input type="text" data-talk-input maxlength="${s.ask.max ?? 24}" placeholder="${esc(s.ask.placeholder ?? '')}" value="${esc(s.ask.value ?? '')}"
          dir="auto" autocomplete="off" autocapitalize="${s.ask.number || s.ask.plain ? 'off' : 'words'}"${s.ask.number ? ' inputmode="decimal"' : ''} enterkeyhint="done" spellcheck="false" />
        <button class="primary" data-talk-say>${esc(s.ask.button ?? 'Say it')}</button>
      </div>`;
    hintEl.textContent = s.ask.optional ? 'Enter — say it, or leave it empty' : 'Enter — say it';
    const input = answerEl.querySelector('input');
    let fresh = false; // a key still held from the line before must not write itself into the box
    input.addEventListener('keydown', (e) => {
      e.stopPropagation(); // what he writes must reach nothing else in the game
      if (e.isComposing || e.keyCode === 229) return; // a key that belongs to an input method (its Enter accepts a word, not the name)
      if (e.repeat && !fresh) {
        e.preventDefault();
        return;
      }
      fresh = true;
      if (e.key === 'Enter') answerAsk();
      else if (e.key === 'Escape') leave();
    });
    input.addEventListener('keyup', (e) => e.stopPropagation());
    // a click on the scene must not take the quill out of his hand while the question stands
    input.addEventListener('blur', () => setTimeout(() => live?.step === s && input.isConnected && input.focus(), 0));
    // the quill is put in his hand a moment late, so the key that brought the
    // question up is not written into it
    s.focus = setTimeout(() => input.focus(), 350);
  } else if (s.until) {
    hintEl.textContent = s.hint ?? '';
  } else {
    hintEl.innerHTML = '<span class="talk-more">▸</span> E / Enter — continue';
  }
  if (s.hint && (s.replies || s.ask)) hintEl.textContent = s.hint;
}

function begin(step) {
  live.step = step;
  answerEl.classList.remove('many');
  if (step.kind === 'wait') {
    // they are thinking what to say: the box stands with an ellipsis until the answer comes
    hush();
    cancelAnimationFrame(raf);
    pen = null;
    head(step.who, step.aside);
    lineEl.innerHTML = '<span class="talk-thinking">…</span>';
    answerEl.innerHTML = '';
    hintEl.textContent = step.hint;
    showBox('waiting');
    step.promise.then(
      (value) => live?.step === step && settle(value),
      () => live?.step === step && settle(null)
    );
    return;
  }
  if (step.kind === 'pause') {
    step.timer = setTimeout(() => {
      if (live?.step === step) settle();
    }, step.ms);
    return;
  }
  hush();
  head(step.who, step.aside);
  lineEl.classList.toggle('talk-narrate', !!step.narrate);
  answerEl.innerHTML = '';
  hintEl.textContent = '';
  showBox('writing');
  step.t0 = performance.now();
  step.talk = live; // (whose line: a voice that ends after its talk is over tells no later talk of it)
  step.voiced = !step.narrate && !!step.who && sayAloud(step);
  if (!step.narrate) live.onVoice?.(step.who, true);
  if (step.until) {
    // the line stands until the world answers: his walk, his sheet
    Promise.resolve(step.until).then(
      (value) => live?.step === step && settle(value),
      () => live?.step === step && settle(null)
    );
  }
  takeUpPen(step.text, ready, step.voiced);
}

// ---------- the line said aloud ----------

// Say the step's line in its speaker's voice — or take up the very line a neighbour has just called out to him (her
// hail, as the talk begins), without saying it twice. True if it is (or was just) being said.
function sayAloud(step) {
  if (live.voice && live.voice(step.who, step) === false) return false;
  const now = speakingNow();
  if (now && now.tag === 'call' && now.who === step.who && now.text === step.text && (!now.ended || performance.now() - now.endedAt < 4000)) {
    whenSaid((how) => spoken(step, how));
    return true;
  }
  return speakLine(step.who, step.text, { voiceAs: step.voiceAs, emotion: step.emotion, aside: step.aside, onEnd: (how) => spoken(step, how) });
}

// The voice is done with the line: the lips stop, and a line said to its end with nothing to answer moves the talk
// on by itself a beat later — if it is still the line in hand, the talk has not been left, and no sheet of his
// stands over the talk (the notebook, a question to a professor: body.talk-held — it waits for them). A line cut
// off (another voice took over, the professor answering his question) or one the browser would not say waits for
// his press, as every line did before the voices.
function spoken(step, how = 'said') {
  if (step.spoken) return;
  step.spoken = true;
  step.how = how;
  if (!live || live !== step.talk) return;
  live.onVoice?.(step.who, false);
  if (how !== 'said' || live.step !== step || live.left || step.replies || step.ask || step.until || !voicesMoveOn()) return;
  const go = () => {
    if (live?.step !== step || live.left) return;
    if (document.body.classList.contains('talk-held')) step.timer = setTimeout(go, 400);
    else settle();
  };
  step.timer = setTimeout(go, CONFIG.speech.beat);
}

// he moved on before the voice had done: it stops
function cutVoice(s) {
  if (s?.voiced && !s.spoken) stopSpeaking();
}

function settle(value) {
  const s = live.step;
  clearTimeout(s.focus);
  clearTimeout(s.timer);
  live.step = null;
  answerEl.innerHTML = '';
  hintEl.textContent = '';
  s.resolve(value);
}

function answerAsk() {
  const s = live.step;
  const input = answerEl.querySelector('input');
  const said = s.ask.clean ? s.ask.clean(input.value) : input.value.trim();
  if (!said && s.ask.optional && !input.value.trim()) {
    cutVoice(s);
    return settle(''); // nothing written, and nothing was needed
  }
  if (!said) {
    // nothing written: the question stands, and says so
    input.value = '';
    input.focus();
    hintEl.textContent = s.ask.empty ?? 'Write something first.';
    input.classList.remove('wanted');
    void input.offsetWidth; // so the pulse runs again
    input.classList.add('wanted');
    return;
  }
  cutVoice(s);
  settle(said);
}

// (dir: the way to look on for one that may be picked, past any that is off)
function highlight(i, dir = 1) {
  const s = live.step;
  const n = s.replies.length;
  let k = (i + n) % n;
  for (let tries = 0; tries < n && replyOff(s.replies[k]); tries++) k = (k + dir + n) % n;
  if (replyOff(s.replies[k])) return; // (every one is off: nothing to light)
  s.on = k;
  answerEl.querySelectorAll('[data-reply]').forEach((b, k) => {
    b.classList.toggle('on', k === s.on);
    if (k === s.on) b.scrollIntoView?.({ block: 'nearest' }); // (a long list scrolls within a small screen's box)
  });
}

// E, Enter, Space, or a click on the parchment
function press() {
  const s = live?.step;
  if (!s || s.kind !== 'say') return;
  const now = performance.now();
  if (!written()) {
    if (now - s.t0 > 120) pen.t0 = -1e9; // the rest of the line at once (write() is already on its way)
    return;
  }
  if (now - s.ready < SETTLE) return;
  if (s.replies) {
    // (a deliberate choice: none is taken till he has picked one — a press on its own only says so)
    if (s.on < 0 || replyOff(s.replies[s.on])) hintEl.textContent = `Choose one: 1–${s.replies.length}, or ↑ ↓ then Enter`;
    else {
      cutVoice(s);
      settle(s.on);
    }
  } else if (s.ask) answerEl.querySelector('input').focus();
  else if (!s.until) {
    cutVoice(s);
    settle();
  }
}

// a box of his own being written in elsewhere (the notebook, a question to a
// professor): its keys are his words, not the talk's
const typingElsewhere = (t) => (t instanceof HTMLInputElement || t instanceof HTMLTextAreaElement || t?.isContentEditable) && !root.contains(t);

function onKey(e) {
  if (!live || e.ctrlKey || e.metaKey || e.altKey) return;
  if (typingElsewhere(e.target) || document.body.classList.contains('talk-held')) return;
  if (e.key === 'Escape') {
    e.preventDefault();
    leave();
    return;
  }
  const s = live.step;
  if (!s || s.kind !== 'say' || e.repeat) return;
  const roaming = !!live.roam?.on?.();
  // roaming: Space is the game's (a leap), and E is the game's while it has something at hand
  // (Space is the talk's again while roam.takesSpace() — in his chair, where it would do nothing for the game)
  if (roaming && ((e.code === 'Space' && !live.roam.takesSpace?.()) || (e.code === 'KeyE' && !live.roam.takesE?.()))) return;
  if (e.key === 'Enter' || e.code === 'Space' || e.code === 'KeyE') {
    // Enter or Space on a button of the box he has tabbed to presses THAT button (its own click: onClick) —
    // and on any button he has TABBED to (its focus shown: a class's "Read aloud", a card's "Hear it again"),
    // which the keys could not otherwise press; one merely clicked keeps no claim on them
    if (e.code !== 'KeyE' && e.target instanceof HTMLButtonElement && (root.contains(e.target) || e.target.matches(':focus-visible'))) return;
    e.preventDefault();
    press();
  } else if (s.replies && s.ready && performance.now() - s.ready >= SETTLE) {
    if (e.key >= '1' && e.key <= '9' && Number(e.key) <= s.replies.length) {
      if (replyOff(s.replies[Number(e.key) - 1])) return; // (greyed: not his to pick)
      highlight(Number(e.key) - 1);
      cutVoice(s);
      settle(s.on);
    } else if (e.code === 'ArrowDown' || (e.code === 'KeyS' && !roaming)) {
      highlight(s.on + 1);
    } else if (e.code === 'ArrowUp' || (e.code === 'KeyW' && !roaming)) {
      highlight(s.on < 0 ? s.replies.length - 1 : s.on - 1, -1);
    }
  }
}

function onClick(e) {
  if (!live) return; // (a line called out takes no click)
  if (e.target.closest('[data-talk-leave]')) {
    leave();
    return;
  }
  const s = live.step;
  if (!s) return;
  const reply = e.target.closest('[data-reply]');
  if (reply && s.replies) {
    if (performance.now() - s.ready < SETTLE) return;
    if (replyOff(s.replies[Number(reply.dataset.reply)])) return; // (greyed: not his to pick)
    highlight(Number(reply.dataset.reply));
    cutVoice(s);
    settle(s.on);
  } else if (e.target.closest('[data-talk-say]')) {
    answerAsk();
  } else if (!e.target.closest('input')) {
    press();
  }
}

// ---------- the script's hold on the box ----------

function step(make) {
  return new Promise((resolve, reject) => {
    if (!live || live.left) {
      reject(LEFT);
      return;
    }
    begin({ ...make, resolve, reject });
  });
}

const box = {
  // A line said to him. Left as it is, it waits for him to press on. With
  // `replies` (his own lines) it answers with the one he chose, 0-based; with
  // `ask` ({ lead, max, placeholder, value, button, empty: what the box says
  // of an empty answer, clean(text) → the answer, or '' to refuse it,
  // optional: an empty answer will do (it answers ''), number: a phone's keys
  // for figures, plain: no capital put in for him — a translation }) with what he wrote. `aside` is a line of telling above it ("She looks up from
  // her sewing.").
  //
  // `until` (a promise): the line stands until it settles, and say() answers
  // what it resolved to — unless he chooses one of `replies` first. `hint`:
  // the words under the line in place of the usual ones. `narrate`: a
  // narrator's line, no name over it, in italics (what he sees). `deliberate`: no
  // reply stands chosen till he picks one (a test's question — a press meant to
  // move the last line on must not answer it).
  say: (who, text, { voiceAs, emotion, aside = '', replies = null, ask = null, until = null, hint = null, narrate = false, deliberate = false } = {}) =>
    step({ kind: 'say', voiceAs, emotion, who: narrate ? '' : who, text, aside, replies, ask, until, hint, narrate, on: deliberate && replies?.length > 1 ? -1 : firstPickable(replies), ready: 0 }),
  // a beat in which nothing is said — leaving the talk ends it early, like any step
  pause: (ms) => step({ kind: 'pause', ms }),
  // they think before they speak: the box shows an ellipsis under `who` until
  // `promise` settles, and answers what it resolved to (null if it failed).
  // Leaving the talk meanwhile ends it, as at any step.
  wait: (who, promise, { aside = '', hint = '' } = {}) => step({ kind: 'wait', who, promise, aside, hint }),
  // has he left? (for a script that waits on something of its own between lines)
  left: () => !live || live.left,
};

// The step in hand refused with JUMPED, the talk going on (the test world's
// "school lab": a lesson skipped forward). The script must catch JUMPED itself.
export function jump() {
  const s = live?.step;
  if (!s || live.left) return false;
  cutVoice(s);
  live.step = null;
  answerEl.innerHTML = '';
  clearTimeout(s.focus);
  clearTimeout(s.timer);
  s.reject(JUMPED);
  return true;
}

// Esc, or the game calling the talk off: the script stops at the step it was
// waiting on.
export function leave() {
  if (!live || live.left) return;
  live.left = true;
  stopSpeaking();
  const s = live.step;
  live.step = null;
  answerEl.innerHTML = ''; // (a name box left focused in a hidden box would go on swallowing his keys)
  if (s) {
    clearTimeout(s.focus);
    clearTimeout(s.timer);
    s.reject(LEFT);
  }
}

// Run a talk. script(box) is the conversation. onVoice(who, speaking) is told
// as each line begins to be said and when it has been (her lips, as it were);
// you() is what his own lines are headed with (his name, once he has one).
// roam: { on(), takesE(), takesSpace() } — see "A talk may ROAM" at the top. voice(who, step): false keeps
// that line silent (see "SPOKEN ALOUD").
// The box comes up with the first line said. Answers true if the script ran to
// its end, false if the talk was left.
export async function runTalk(script, { onVoice = null, you = () => 'You', roam = null, voice = null } = {}) {
  if (live) return false;
  live = { step: null, left: false, onVoice, you, roam, voice };
  document.body.classList.add('talking');
  sfx.page();
  try {
    await script(box);
    return true;
  } catch (err) {
    if (err !== LEFT) throw err;
    return false;
  } finally {
    live = null;
    answerEl.innerHTML = '';
    lineEl.classList.remove('talk-narrate');
    document.body.classList.remove('talking');
    if (!called) hideBox();
  }
}

export const talking = () => live !== null;

// what the box shows, for the smoke suite
export const talkShown = () => {
  const s = live?.step;
  if (s?.kind === 'say') return { who: s.who, text: s.text, written: written(), replies: s.replies, asking: !!s.ask, call: false, until: !!s.until, narrate: !!s.narrate, voiced: !!s.voiced, spoken: !!s.spoken, how: s.how ?? null };
  if (s?.kind === 'wait') return { who: s.who, text: '', written: false, replies: null, asking: false, call: false, waiting: true };
  if (called && pen) return { who: called.who, text: pen.text, written: written(), replies: null, asking: false, call: true };
  return null;
};

export function initTalk() {
  root = document.getElementById('talk');
  root.innerHTML = `
    <div class="talk-who" data-talk-who></div>
    <p class="talk-aside" data-talk-aside></p>
    <p class="talk-line" data-talk-line></p>
    <div class="talk-answer" data-talk-answer></div>
    <div class="talk-foot">
      <button class="tr-quiet" data-talk-leave>Leave · Esc</button>
      <span class="talk-hint" data-talk-hint></span>
    </div>`;
  whoEl = root.querySelector('.talk-who');
  asideEl = root.querySelector('.talk-aside');
  lineEl = root.querySelector('.talk-line');
  answerEl = root.querySelector('.talk-answer');
  hintEl = root.querySelector('.talk-hint');
  window.addEventListener('keydown', onKey);
  root.addEventListener('click', onClick);
}
