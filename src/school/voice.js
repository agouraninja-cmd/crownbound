// The voice: push to talk, and a teacher who can read her answers aloud.
//
// Hold V (or hold the microphone button) and speak; let go and what was heard
// is handed on as text, the same as if it had been typed. It is the browser's
// own speech recognition (the Web Speech API) — Chrome and Edge have it, and
// send the sound to their maker's speech service to be turned into words;
// Firefox has none, and there the button says so and typing is the way.
// Nothing is recorded or kept by the game: only the words come back.
//
//   voiceSupported()                    can this browser hear at all
//   listen({ onInterim, onFinal, onError })  → { stop() }
//       starts hearing at once; onInterim(text) as the words come (for a live
//       caption), onFinal(text) once after stop() with everything heard
//       ('' if nothing was), onError(words) if the microphone was refused or
//       the service failed — words fit to show him
//   holdToTalk(el, handlers)            the same, on pointer-hold of an element
//   speak(text) / hush() / speaking()   the teacher's voice (speechSynthesis)

const Recognition = typeof window !== 'undefined' ? window.SpeechRecognition || window.webkitSpeechRecognition : null;

export const voiceSupported = () => !!Recognition;

const ERRORS = {
  'not-allowed': 'The microphone was refused. Allow it in the browser’s address bar to talk, or type instead.',
  'service-not-allowed': 'This browser won’t let pages use speech. Type your question instead.',
  'audio-capture': 'No microphone was found. Type your question instead.',
  network: 'The browser’s speech service couldn’t be reached. Type your question instead.',
};

export function listen({ onInterim = () => {}, onFinal = () => {}, onError = () => {} } = {}) {
  if (!Recognition) {
    onError('This browser can’t hear speech (Chrome and Edge can). Type your question instead.');
    onFinal('');
    return { stop() {} };
  }
  const rec = new Recognition();
  rec.lang = navigator.language || 'en-US';
  rec.continuous = true;
  rec.interimResults = true;
  let heard = ''; // the settled words
  let passing = ''; // the words still being made out
  let done = false;
  const finish = () => {
    if (done) return;
    done = true;
    onFinal(`${heard} ${passing}`.replace(/\s+/g, ' ').trim());
  };
  rec.onresult = (e) => {
    passing = '';
    for (let i = e.resultIndex; i < e.results.length; i++) {
      const r = e.results[i];
      if (r.isFinal) heard += ' ' + r[0].transcript;
      else passing += ' ' + r[0].transcript;
    }
    onInterim(`${heard} ${passing}`.replace(/\s+/g, ' ').trim());
  };
  rec.onerror = (e) => {
    if (e.error === 'no-speech' || e.error === 'aborted') return; // nothing said: onend still finishes
    onError(ERRORS[e.error] ?? 'Speech didn’t work just then. Try again, or type it.');
  };
  rec.onend = finish;
  try {
    rec.start();
  } catch {
    onError('Speech didn’t start. Try again, or type it.');
    finish();
  }
  return {
    stop() {
      try {
        rec.stop(); // the last words arrive, then onend
      } catch {
        finish();
      }
      // a service that never answers the stop still lets him go on
      setTimeout(finish, 2500);
    },
  };
}

// Pointer-hold on an element: pressed, it listens; let go (or the pointer
// leaves it), it stops and onFinal has the words. Returns a detach function.
export function holdToTalk(el, handlers) {
  let live = null;
  const down = (e) => {
    if (live || e.button > 0) return;
    e.preventDefault();
    el.classList.add('listening');
    live = listen({
      ...handlers,
      onFinal: (t) => {
        el.classList.remove('listening');
        live = null;
        handlers.onFinal?.(t);
      },
    });
  };
  const up = () => live?.stop();
  el.addEventListener('pointerdown', down);
  el.addEventListener('pointerup', up);
  el.addEventListener('pointerleave', up);
  return () => {
    el.removeEventListener('pointerdown', down);
    el.removeEventListener('pointerup', up);
    el.removeEventListener('pointerleave', up);
    up();
  };
}

// ---------- the teacher's voice ----------

const synth = typeof window !== 'undefined' ? window.speechSynthesis : null;

export const canSpeak = () => !!synth;

export function speak(text, { woman = true } = {}) {
  if (!synth) return;
  synth.cancel();
  const u = new SpeechSynthesisUtterance(String(text).replace(/`/g, ''));
  u.rate = 1.02;
  // an English voice of the right sort if the machine has one; else its default
  const voices = synth.getVoices().filter((v) => /^en/i.test(v.lang));
  const want = woman ? /female|woman|samantha|zira|aria|jenny|libby|sonia|susan|karen|moira/i : /male|man|daniel|david|guy|ryan|george|alex|fred/i;
  u.voice = voices.find((v) => want.test(v.name)) ?? voices[0] ?? null;
  synth.speak(u);
}

export const hush = () => synth?.cancel();
export const speaking = () => !!synth?.speaking;
