import './school.css';
import { esc, rich } from './rich.js';
import { sfx } from '../ui/audio.js';
import { rightAnswer, rightTranslation, heardClose } from './answercheck.js';
import { speak, hush, voiceFor, voicesReady, voiceSupported, hearOnce } from './voice.js';
import { writeNote } from './notebook.js';

// The new kinds of step a lesson may hold (the format is written at the top of
// ./lessons/index.js; RUNTIME §2.2–2.4): a lab at one of the room's stations,
// a problem worked on paper, and a language class's four — a phrase said, a
// phrase he says, a translation typed, a sentence heard. classroom.js runs a
// lesson and hands each of these steps here with its context:
//
//   ctx = {
//     t        the speech box (ui/talk.js)
//     say(text, opts)   a line of the professor's (her name over it)
//     T        the professor: { name, short, woman, subject, room, lang }
//     lesson   the lesson in hand
//     hands(fn) → fn's promise: his hands are busy while it runs (the keys held: classroom.js)
//     station(i) → { x, y, z, label, radius, facing } | null      the room's station i, in the world
//     near(st) → boolean           he stands at it
//     arrive(st) → { promise, cancel() }   settles when he comes to it
//     setLab(lab | null)           what main.js shows: the waymark over the station, E "go to …"
//     scholar                      the professor's figure (turnTo / turnBack)
//   }
//
//   runLab(ctx, lab) · runSolve(ctx, solve) · runPhrase(ctx, p) · runSpeak(ctx, p)
//   runTranslate(ctx, x) · runListen(ctx, x)
//   roomCard({ title, sub, text, lines }) → Promise   a display read, or a few words from someone in
//                                                      the room: a small card over the scene
//
// Every one of them can be finished with no voice, no microphone and no AI.

const PRAISE = ['Right.', 'Exactly right.', 'Yes — well done.', 'That’s it.', 'Good.'];
const pick = (list) => list[Math.floor(Math.random() * list.length)];

// a question tried until it is right (a lab's reading, a heard sentence): the `why` said after
async function untilRight(say, q, { aside = '' } = {}) {
  let tries = 0;
  for (;;) {
    const r = await say(q.ask, { replies: q.replies, aside });
    tries++;
    if (r === q.right) {
      sfx.questDone();
      return `${tries === 1 ? pick(PRAISE) : 'There it is.'} ${q.why ?? ''}`.trim();
    }
    await say(tries === 1 ? 'Not quite. Look again.' : 'Not that one either — think it through once more.');
  }
}

// ---------- a lab, at a station ----------

export async function runLab(ctx, lab) {
  const { t, say, T } = ctx;
  const st = ctx.station(lab.at ?? 0);
  try {
    if (st) {
      ctx.setLab({ station: st, waiting: true, title: lab.title });
      ctx.scholar?.turnTo?.(st.x, st.z);
      if (!ctx.near(st)) {
        const arrival = ctx.arrive(st);
        const r = await say(lab.intro, { until: arrival.promise, replies: ['Show me from here'], hint: `Walk to ${st.label} — or press E to go there` }).finally(() => arrival.cancel());
        if (r === 0) await say(`All right — watch from where you are. Picture yourself at ${st.label}.`);
      } else {
        await say(lab.intro);
      }
      ctx.setLab({ station: st, waiting: false, title: lab.title });
    } else {
      // a room with no stations: the lab is done where he stands, in words
      ctx.setLab({ station: null, waiting: false, title: lab.title });
      await say(lab.intro);
      await say('We’ll do it right here, at the demonstration table. Follow along.');
    }

    // the steps, each a button with its words; what he sees after it is told as a narrator tells it
    let before = { text: `${lab.title}. Go ahead — one step at a time.`, narrate: false };
    for (const step of lab.steps) {
      const opts = { replies: [step.do], aside: lab.title };
      if (before.narrate) await t.say('', before.text, { ...opts, narrate: true });
      else await say(before.text, opts);
      sfx.page();
      if (step.see !== undefined) before = { text: step.see, narrate: true };
      else before = { text: await untilRight(say, step, { aside: lab.title }), narrate: false };
    }
    if (before.narrate) await t.say('', before.text, { narrate: true });
    else await say(before.text);

    if (lab.record) {
      const r = await say(lab.record, { replies: ['Write it in my notebook', 'Skip it for now'] });
      if (r === 0) {
        const text = await ctx.hands(() => writeNote({ prompt: lab.record, lesson: ctx.lesson.id, title: `Lab notes — ${lab.title}` }));
        if (text) await say('Good. A lab is only as good as its notes.');
      }
    }
    if (lab.after) await say(lab.after);
  } finally {
    ctx.setLab(null);
    ctx.scholar?.turnBack?.();
  }
}

// ---------- a problem, worked on paper ----------

let sheet = null; // the problem's sheet while it is open: { root, close }

// The sheet: the prompt, one box, its unit, Check, Hint (one at a time), and
// "Show me how" (the worked steps) — offered at once, and shown by itself after
// two wrong tries. → Promise<{ right, tries, hints, shown }> when he goes back to the lesson.
export function openSolve(solve, { teacher = 'the professor' } = {}) {
  sheet?.close();
  return new Promise((resolve) => {
    const root = document.createElement('div');
    root.id = 'sc-solve';
    root.className = 'sc-card';
    root.innerHTML = `
      <h3>${esc(solve.title)}</h3>
      <div class="sc-solve-prompt">${rich(solve.prompt)}</div>
      <div class="sc-solve-row">
        <input type="text" data-answer autocomplete="off" spellcheck="false" aria-label="Your answer" placeholder="Your answer" />
        ${solve.unit ? `<span class="sc-solve-unit">${esc(solve.unit)}</span>` : ''}
        <button class="sc-btn primary" data-check>Check</button>
      </div>
      <p class="sc-solve-said" data-said aria-live="polite">Work it out on paper first, then type your answer.</p>
      <ol class="sc-solve-hints" data-hints></ol>
      <div class="sc-solve-how hidden" data-how><b>How it’s done:</b> ${rich(solve.solution ?? '')}</div>
      <div class="sc-solve-foot">
        <button class="sc-btn" data-hint>Hint</button>
        <button class="sc-btn" data-show>Show me how</button>
        <span class="sc-left"></span>
        <button class="sc-btn quiet" data-back>Back to the lesson <kbd>Esc</kbd></button>
      </div>`;
    // what is typed here is his, and moves nothing in the game
    root.addEventListener('keydown', (e) => e.stopPropagation());
    root.addEventListener('keyup', (e) => e.stopPropagation());
    document.body.appendChild(root);
    document.body.classList.add('talk-held');
    // the speech box keeps off his keys while the sheet is up — even when a box opened over it (the
    // question box, the notebook, from the lesson bar) lets go of them as it shuts
    const held = new MutationObserver(() => document.body.classList.contains('talk-held') || document.body.classList.add('talk-held'));
    held.observe(document.body, { attributes: true, attributeFilter: ['class'] });
    // a key pressed with the focus off the sheet (a click on the scene took it) is the sheet's again:
    // Esc goes back to the lesson, anything else is put in the answer box (unless another box has it)
    const stray = (e) => {
      if (root.contains(document.activeElement) || /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName ?? '') || document.querySelector('.sc-overlay, #sc-ask')) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        done();
      } else if (e.key !== 'Tab' && !e.ctrlKey && !e.metaKey && !e.altKey) (input.disabled ? root.querySelector('[data-check]') : input).focus();
    };
    window.addEventListener('keydown', stray, true);
    const input = root.querySelector('[data-answer]');
    const said = root.querySelector('[data-said]');
    const hintsEl = root.querySelector('[data-hints]');
    const how = root.querySelector('[data-how]');
    const hintBtn = root.querySelector('[data-hint]');
    let tries = 0;
    let hints = 0;
    let shown = false;
    let right = false;
    const showHow = () => {
      shown = true;
      how.classList.remove('hidden');
      root.querySelector('[data-show]').disabled = true;
    };
    const done = () => {
      if (!root.isConnected) return;
      held.disconnect();
      window.removeEventListener('keydown', stray, true);
      root.remove();
      sheet = null;
      if (!document.querySelector('.sc-overlay, #sc-ask')) document.body.classList.remove('talk-held');
      resolve({ right, tries, hints, shown });
    };
    const check = () => {
      if (right) return done();
      const v = input.value.trim();
      if (!v) {
        said.textContent = 'Type an answer first.';
        input.focus();
        return;
      }
      tries++;
      if (rightAnswer(v, solve)) {
        right = true;
        sfx.questDone();
        said.textContent = `Right — ${v}${solve.unit && !/[a-z]/i.test(v) ? ` ${solve.unit}` : ''}.`;
        said.className = 'sc-solve-said right';
        input.disabled = true;
        root.querySelector('[data-check]').textContent = 'Back to the lesson';
        root.querySelector('[data-check]').focus();
        return;
      }
      said.className = 'sc-solve-said wrong';
      said.textContent = tries === 1 ? 'Not quite. Check your working — or take a hint.' : 'Still not it. Here is how it’s done — follow it, then try again.';
      if (tries >= 2 && !shown) showHow();
      input.select();
    };
    hintBtn.onclick = () => {
      const list = solve.hints ?? [];
      if (hints >= list.length) return;
      const li = document.createElement('li');
      li.innerHTML = rich(list[hints]).replace(/^<p>|<\/p>$/g, '');
      hintsEl.appendChild(li);
      hints++;
      if (hints >= list.length) hintBtn.disabled = true;
      input.focus();
    };
    if (!(solve.hints ?? []).length) hintBtn.disabled = true;
    root.querySelector('[data-show]').onclick = () => {
      showHow();
      input.focus();
    };
    root.querySelector('[data-check]').onclick = check;
    root.querySelector('[data-back]').onclick = done;
    input.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter') return;
      // (no default: the right answer moves the quill to "Back to the lesson", and the same Enter's
      // keypress would press it — the sheet gone before "Right" was read)
      e.preventDefault();
      check();
    });
    root.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') done();
    });
    sheet = { root, close: done };
    setTimeout(() => input.focus(), 350); // (late, so the key that brought it up is not typed into it)
    void teacher;
  });
}

export const solveOpen = () => sheet !== null;

export async function runSolve(ctx, solve) {
  const { say } = ctx;
  const working = ctx.hands(() => openSolve(solve, { teacher: ctx.T.short }));
  let r;
  try {
    r = await say(`A problem: “${solve.title}”. Work it out on paper, then type your answer.`, { until: working, hint: 'The problem is on your sheet' });
  } catch (err) {
    sheet?.close(); // (the step called off — left, or the test world's jump on: the sheet, and the keys it holds, go with it)
    throw err;
  }
  const res = r ?? (await working);
  if (res?.right) await say(solve.after ?? (res.tries === 1 && !res.hints ? pick(PRAISE) + ' First try.' : 'Right. That’s how it’s done.'));
  else if (res?.shown) await say('That’s all right. You’ve seen how it’s done — try one like it on your own later.');
  else await say('We’ll leave it there. Come back to problems like it when you’re ready.');
}

// ---------- the language steps ----------

const LANG_NAMES = (() => {
  try {
    return new Intl.DisplayNames(['en'], { type: 'language' });
  } catch {
    return null;
  }
})();
export const languageName = (lang) => {
  const base = String(lang ?? '').split(/[-_]/)[0];
  try {
    return LANG_NAMES?.of(base) ?? base;
  } catch {
    return base;
  }
};

let card = null; // the phrase card over the scene

// The phrase card: the words large, how they are said, what they mean — and
// "Hear it again" when the machine has a voice for the language. `hidden`:
// heard, not shown (a listening step), until the card is told to show it.
function showPhrase({ text, say: sounds = '', means = '' }, { lang, hidden = false, heading = '' } = {}) {
  card?.remove();
  card = document.createElement('div');
  card.id = 'sc-phrase';
  card.className = 'sc-card';
  card.lang = lang ?? '';
  const voiced = !!voiceFor(lang);
  card.innerHTML = `
    ${heading ? `<div class="sc-phrase-head">${esc(heading)}</div>` : ''}
    <div class="sc-phrase-text" lang="${esc(lang ?? '')}" dir="auto">${hidden ? '<span class="sc-phrase-ear">Listen…</span>' : esc(text)}</div>
    ${!hidden && sounds ? `<div class="sc-phrase-say">${esc(sounds)}</div>` : ''}
    ${!hidden && means ? `<div class="sc-phrase-means">“${esc(means)}”</div>` : ''}
    <div class="sc-phrase-heard" data-heard></div>
    ${voiced ? '<button class="sc-btn" data-again>Hear it again</button>' : ''}`;
  card.querySelector('[data-again]')?.addEventListener('click', () => speak(text, { lang }));
  document.body.appendChild(card);
  return card;
}

function hidePhrase() {
  card?.remove();
  card = null;
}

// a phrase on the screen (its voice is not to be talked over: classroom.js reads her lines aloud only without one)
export const phraseShown = () => card !== null;

const heardLine = (words) => {
  const el = card?.querySelector('[data-heard]');
  if (el) el.textContent = words;
};

// is there a voice for the language? (the voices come late in some browsers: wait a moment for them once)
async function voiced(lang) {
  if (voiceFor(lang)) return true;
  await voicesReady();
  return !!voiceFor(lang);
}

export async function runPhrase(ctx, p) {
  const lang = ctx.T.lang;
  const canHear = await voiced(lang);
  showPhrase(p, { lang });
  try {
    if (canHear) speak(p.text, { lang });
    // (heard again from the keys too: the card's button is only the mouse's)
    let line = canHear ? 'Listen — then say it after me.' : 'Here it is. Read it aloud after me, the way the guide says.';
    for (let again = 0; ; again++) {
      const r = await ctx.say(line, { aside: p.means ? `“${p.means}”` : '', replies: canHear && again < 6 ? ['Go on', 'Hear it again'] : null });
      if (r !== 1) break;
      speak(p.text, { lang });
      line = 'Once more. Say it after me.';
    }
  } finally {
    hidePhrase();
  }
}

export async function runSpeak(ctx, p) {
  const { say } = ctx;
  const lang = ctx.T.lang;
  const canHear = await voiced(lang);
  const mic = voiceSupported();
  showPhrase(p, { lang, heading: 'Your turn — say it aloud' });
  try {
    if (canHear) speak(p.text, { lang });
    let line = mic ? 'Your turn. Say it, and I’ll listen.' : 'Your turn. Say it out loud — really say it.';
    for (let attempt = 0; attempt < 6; attempt++) {
      const replies = mic ? ['Say it now — I’m listening', 'I said it aloud'] : ['I said it aloud'];
      if (canHear) replies.push('Hear it again');
      const r = await say(line, { replies });
      if (replies[r] === 'Hear it again') {
        speak(p.text, { lang });
        line = 'Once more, then your turn.';
        continue;
      }
      if (replies[r] === 'I said it aloud') {
        await say(pick(['Good. Saying it is how it sticks.', 'Good — out loud is the only way.', 'Well done.']));
        return;
      }
      // heard: the microphone, in the room's language
      hush();
      heardLine('Listening…');
      // (a line in hand while the microphone listens: Esc, or the Leave button, ends the lesson at once — a
      // narrator's line, so it is never read aloud into the microphone)
      const listening = hearOnce({ lang, seconds: 6, onInterim: (w) => heardLine(`“${w}”`) });
      const heard = (await ctx.hands(() => ctx.t.say('', 'Listening…', { narrate: true, until: listening, hint: 'Say it now' }))) ?? { text: '', error: '' };
      if (heard.text && heardClose(heard.text, p.text)) {
        heardLine(`“${heard.text}” ✓`);
        sfx.questDone();
        await say(pick(['That’s it — I understood you perfectly.', 'Good! That was clear.', 'Yes — that’s how it sounds.']));
        return;
      }
      heardLine(heard.text ? `I heard: “${heard.text}”` : heard.error.replace(/,? or type(?: it)?(?: instead)?\.$/, '.').replace(/\s*Type [^.]*\.$/, '') || 'I didn’t catch anything.');
      line = heard.text ? 'Close. Try it once more — slowly.' : heard.error ? 'The microphone isn’t working just now. Say it aloud anyway, then tell me.' : 'I didn’t hear you. Try once more, a little louder.';
    }
    await say('Good effort. Keep saying it to yourself today.');
  } finally {
    hush();
    hidePhrase();
  }
}

export async function runTranslate(ctx, x) {
  const { say } = ctx;
  const answer = x.accept?.[0] ?? '';
  let tries = 0;
  for (;;) {
    const typed = await ctx.hands(() =>
      say(x.ask, {
        ask: { max: 160, placeholder: 'Type it here', button: 'Check', optional: true, plain: true },
        hint: 'Enter — check it · leave it empty to see the answer',
      })
    );
    if (typed && rightTranslation(typed, x)) {
      sfx.questDone();
      await say(`${pick(PRAISE)} “${answer}”.`);
      return;
    }
    tries++;
    if (!typed || tries >= 2) {
      await say(`${typed ? 'Not quite. ' : ''}It’s “${answer}”. Say it to yourself once, then we’ll go on.`);
      return;
    }
    await say(x.hint ? `Not quite. A hint: ${x.hint}` : 'Not quite. Try once more.');
  }
}

export async function runListen(ctx, x) {
  const lang = ctx.T.lang;
  const canHear = await voiced(lang);
  // heard, not shown — shown when the machine has no voice for the language
  showPhrase({ text: x.text }, { lang, hidden: canHear, heading: canHear ? 'Listen' : 'Read it (no voice for this language on this device)' });
  try {
    if (canHear) speak(x.text, { lang });
    // tried until right; "Hear it again" is a reply of its own (the keys' way to the card's button)
    let tries = 0;
    let line;
    for (;;) {
      const replies = canHear ? [...x.replies, 'Hear it again'] : x.replies;
      const r = await ctx.say(x.ask, { replies });
      if (canHear && r === x.replies.length) {
        speak(x.text, { lang });
        continue;
      }
      tries++;
      if (r === x.right) {
        sfx.questDone();
        line = `${tries === 1 ? pick(PRAISE) : 'There it is.'} ${x.why ?? ''}`.trim();
        break;
      }
      await ctx.say(tries === 1 ? 'Not quite. Listen once more.' : 'Not that one either — listen again.');
      if (canHear) speak(x.text, { lang });
    }
    // shown at the end, so he sees what he heard
    showPhrase({ text: x.text }, { lang, heading: 'You heard' });
    await ctx.say(line);
  } finally {
    hush();
    hidePhrase();
  }
}

// everything this file has on the screen, taken down (the class left mid-step)
export function closeSteps() {
  sheet?.close();
  hidePhrase();
  hush();
}

// ---------- a display read, or a few words from someone in the room ----------

let shown = null;

// A small card over the scene: a display's words, or someone's lines one a
// press ("Next", then "Close"). E, Enter or Esc moves it on / closes it.
export function roomCard({ title = '', sub = '', text = '', lines = null } = {}) {
  shown?.close();
  return new Promise((resolve) => {
    const root = document.createElement('div');
    root.id = 'sc-roomcard';
    root.className = 'sc-card';
    const said = lines?.length ? lines : [text];
    let i = 0;
    const draw = () => {
      root.innerHTML = `
        ${title ? `<h3>${esc(title)}</h3>` : ''}
        ${sub ? `<div class="sc-roomcard-sub">${esc(sub)}</div>` : ''}
        <div class="sc-roomcard-text">${rich(said[i] ?? '')}</div>
        <div class="sc-roomcard-foot"><span class="sc-left">${said.length > 1 ? `${i + 1} of ${said.length}` : ''}</span>
          <button class="sc-btn primary" data-next>${i < said.length - 1 ? 'Next ▸' : 'Close'} <kbd>E</kbd></button></div>`;
      root.querySelector('[data-next]').onclick = next;
    };
    const close = () => {
      window.removeEventListener('keydown', onKey, true);
      root.remove();
      shown = null;
      if (!document.querySelector('.sc-overlay, #sc-ask, #sc-solve')) document.body.classList.remove('talk-held');
      resolve();
    };
    const next = () => {
      if (i < said.length - 1) {
        i++;
        sfx.page();
        draw();
      } else close();
    };
    const born = performance.now();
    // (taken in the capture phase, and kept: the E that read it must not also do something in the world)
    const onKey = (e) => {
      if (!['KeyE', 'Enter', 'Escape', 'Space'].includes(e.code) && e.key !== 'Enter' && e.key !== 'Escape') return;
      e.preventDefault();
      e.stopPropagation();
      if (e.repeat || performance.now() - born < 250) return;
      if (e.key === 'Escape') close();
      else next();
    };
    window.addEventListener('keydown', onKey, true);
    draw();
    document.body.appendChild(root);
    document.body.classList.add('talk-held');
    shown = { close };
  });
}
