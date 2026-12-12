import './school.css';
import { esc, rich } from './rich.js';
import { voiceSupported, listen } from './voice.js';

// A question for the professor: a box at the side of the classroom where he
// writes it — or holds V, or the microphone, and says it — and her answer is
// written under it. The questions and answers of the lesson stay in the box
// while it is open (and are kept in the notebook, by whoever asks: classroom.js).
//
//   openAsk({ teacher, onAsk, first }) → Promise   closed when he goes back to the lesson
//      teacher: her short name · onAsk(question) → Promise<{ text, cents } | { text: null, said }>
//      first: a question to send at once (what he said holding V)
//   askOpen(), askListening()
//   holdV(on): V held / let go, from the game's keys (classroom.js) — talking while the box is open
//   In the box itself V talks while he is not writing: from anywhere in it but the text box, and from the
//   text box while it is empty (a V tapped there and let go at once is typed: a question may begin with v)

let box = null; // { root, close, send, listenStart, listenStop }
const TAP_MS = 260; // V let go sooner than this, in the empty box: a letter typed, not a question said

export const askOpen = () => box !== null;

export function openAsk({ teacher = 'the professor', onAsk, first = '', log = [], byV: byVOpening = false }) {
  if (box) {
    if (first) box.send(first);
    return box.done;
  }
  let resolveDone;
  const done = new Promise((r) => (resolveDone = r));
  const root = document.createElement('div');
  root.id = 'sc-ask';
  root.className = 'sc-card';
  root.innerHTML = `
    <h3>Ask ${esc(teacher)}</h3>
    <p class="sc-ask-hint">Anything about the lesson — no question is too small. ${voiceSupported() ? 'Hold <b>V</b> (or the button) and speak, or type.' : 'Type it below.'}</p>
    <div class="sc-ask-log" data-log aria-live="polite"></div>
    <div class="sc-heard" data-heard></div>
    <div class="sc-ask-row">
      <input type="text" data-q maxlength="600" placeholder="Type your question…" aria-label="Your question" />
      <button class="sc-btn primary" data-send>Ask</button>
    </div>
    <div class="sc-ask-foot">
      ${voiceSupported() ? '<button class="sc-btn sc-mic" data-mic>Hold to talk <kbd>V</kbd></button>' : '<span></span>'}
      <button class="sc-btn quiet" data-close>Back to the lesson <kbd>Esc</kbd></button>
    </div>`;
  document.body.appendChild(root);
  document.body.classList.add('talk-held');
  const logEl = root.querySelector('[data-log]');
  const input = root.querySelector('[data-q]');
  const heard = root.querySelector('[data-heard]');
  let busy = false;

  for (const h of log) addPair(h.q, h.a);

  function addPair(q, a, cents) {
    const qEl = document.createElement('p');
    qEl.className = 'sc-q';
    qEl.textContent = q;
    const aEl = document.createElement('div');
    aEl.className = 'sc-a';
    aEl.innerHTML = `<span class="sc-who">${esc(teacher)}</span>${rich(a)}${cents ? `<span class="sc-cost">${cents < 0.1 ? 'under a tenth of a cent' : `${cents.toFixed(2)}¢`}</span>` : ''}`;
    logEl.append(qEl, aEl);
    logEl.scrollTop = logEl.scrollHeight;
    return aEl;
  }

  async function send(text) {
    const q = String(text ?? input.value).trim();
    if (!q || busy) return;
    busy = true;
    input.value = '';
    const qEl = document.createElement('p');
    qEl.className = 'sc-q';
    qEl.textContent = q;
    const aEl = document.createElement('div');
    aEl.className = 'sc-a thinking';
    aEl.innerHTML = `<span class="sc-who">${esc(teacher)}</span>${esc(teacher)} thinks for a moment…`;
    logEl.append(qEl, aEl);
    logEl.scrollTop = logEl.scrollHeight;
    try {
      const r = await onAsk(q);
      aEl.classList.remove('thinking');
      aEl.innerHTML = `<span class="sc-who">${esc(teacher)}</span>${rich(r.text ?? r.said)}${r.cents ? `<span class="sc-cost">${r.cents < 0.1 ? 'under a tenth of a cent' : `${r.cents.toFixed(2)}¢`}</span>` : ''}`;
    } catch (e) {
      aEl.classList.remove('thinking');
      aEl.textContent = 'Something went wrong with that question. Try again.';
      console.warn('[ask]', e);
    }
    logEl.scrollTop = logEl.scrollHeight;
    busy = false;
    input.focus();
  }

  // holding to talk: the words heard go straight to her as a question
  let live = null;
  let byV = false; // the listening was begun by V held down (let go of V, it stops — wherever the focus is)
  let vDown = 0; // when V went down in the empty box (a tap of it, let go at once, is the letter v typed)
  let quiet = false; // a listening called off unheard: nothing is said of it
  function listenStart() {
    if (live || !voiceSupported()) return;
    root.querySelector('[data-mic]')?.classList.add('listening');
    heard.textContent = 'Listening…';
    let me = null;
    me = live = listen({
      onInterim: (t) => {
        if (live === me) heard.textContent = t || 'Listening…'; // (never a late word of a listening already over)
      },
      onError: (w) => (heard.textContent = w),
      onFinal: (t) => {
        root.querySelector('[data-mic]')?.classList.remove('listening');
        live = null;
        if (quiet) {
          quiet = false;
          heard.textContent = '';
          return;
        }
        if (t) {
          heard.textContent = '';
          send(t);
          if (document.activeElement !== input) input.focus({ preventScroll: true });
        } else {
          if (heard.textContent === 'Listening…') heard.textContent = 'I didn’t catch that — hold V and try again, or type it.';
          input.focus({ preventScroll: true }); // nothing heard: the box is his to type in
        }
      },
    });
  }
  function listenStop() {
    byV = false;
    live?.stop();
  }
  // V only tapped in the empty box, not held: it was the letter he meant
  function listenCancel() {
    byV = false;
    if (live) {
      quiet = true;
      live.stop();
    }
  }
  const mic = root.querySelector('[data-mic]');
  if (mic) {
    mic.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      listenStart();
    });
    mic.addEventListener('pointerup', listenStop);
    mic.addEventListener('pointerleave', listenStop);
  }

  function close() {
    if (!box) return;
    listenStop();
    root.remove();
    box = null;
    if (!document.querySelector('.sc-overlay')) document.body.classList.remove('talk-held');
    resolveDone();
  }

  root.querySelector('[data-send]').addEventListener('click', () => send());
  root.querySelector('[data-close]').addEventListener('click', close);
  root.addEventListener('keydown', (e) => {
    e.stopPropagation(); // his words reach nothing else
    // V held to talk: its repeats are not written into the box
    if (e.code === 'KeyV' && byV) {
      e.preventDefault();
      return;
    }
    if (e.key === 'Enter' && e.target === input) send();
    if (e.key === 'Escape') close();
    // V held while not writing — and in the box while it is still empty (the owner, 2026-12-12: "the press V to
    // speak to the teacher doesnt work": after the first question the box kept the focus, and every V after it
    // was typed into it as a letter) — talk. A V tapped there and let go at once is still the letter v.
    const empty = e.target === input && !input.value && !e.shiftKey;
    if (e.code === 'KeyV' && !e.repeat && !e.ctrlKey && !e.metaKey && !e.altKey && voiceSupported() && (e.target !== input || empty)) {
      e.preventDefault();
      byV = true;
      vDown = e.target === input ? performance.now() : 0;
      listenStart();
    }
  });
  root.addEventListener('keyup', (e) => {
    e.stopPropagation();
    if (e.code !== 'KeyV' || !byV) return;
    if (vDown && performance.now() - vDown < TAP_MS && e.target === input) {
      listenCancel();
      input.value += 'v';
    } else listenStop();
    vDown = 0;
  });

  // begun by V from the game's keys: the box listens at once, and the focus waits till he lets go
  const listenV = () => {
    byV = true;
    listenStart();
  };
  box = { root, close, send, listenStart, listenStop, listenV, done };
  if (first) send(first);
  else if (!byVOpening) setTimeout(() => input.focus(), 60);
  return done;
}

// V from the game's own keys while the box is open but not focused
export function holdV(on) {
  if (!box) return;
  if (on) box.listenV();
  else box.listenStop();
}

export const closeAsk = () => box?.close();
