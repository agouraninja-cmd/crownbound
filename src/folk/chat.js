// Free talk with a friend: "Talk about something else…" on a visit to Mabel,
// Agnes or Roger. He types whatever he likes; they answer in their own voice
// (src/ai/voices.js). An empty answer — Enter on an empty box — takes him back
// to the talk's own questions. Every way it can fail ends in their written
// words: the talk never hangs on the network.
//
// Pays nothing, costs nothing in the game: a friend is not a quest.
import { CONFIG } from '../state/config.js';
import { heroName, rememberTalk } from '../state/state.js';
import { speak, voicesReady } from '../ai/voices.js';

// what each says, written: the opening, back to the questions, when the thread
// is lost, and when they have talked long enough for one visit
const WORDS = {
  flaxwife: {
    open: (him) => `Talk to me while I sew, ${him}. What’s on your mind?`,
    back: 'Anything else I can do for you?',
    lost: 'Sorry — I lost my thread there, and not the linen kind. Ask me again another time.',
    tired: 'I’d better get back to this hem before the light goes. Come by again soon — I mean it.',
    thinking: 'She draws her needle through, thinking.',
  },
  clerkwife: {
    open: (him) => `The peas can wait a minute, ${him}. What’s on your mind?`,
    back: 'Anything else to tell me?',
    lost: 'Hm? Sorry — I was counting in my head. Tell me again another time.',
    tired: 'I’ve talked more than I’ve shelled. Come by again of an evening — I’ll be here.',
    thinking: 'She turns a pod over in her fingers.',
  },
  weaver: {
    open: (him) => `Talk to me while I spin, ${him}. What’s on your mind?`,
    back: 'Anything else?',
    lost: 'Sorry — the thread broke, and so did my train of thought. Ask me again another time.',
    tired: 'I’ve talked more than I’ve spun. Come back tomorrow — I mean it.',
    thinking: 'She lets the spindle turn, thinking.',
  },
  chandler: {
    open: (him) => `Sit and talk, ${him}. My hands know the rushes without me.`,
    back: 'Anything else?',
    lost: 'Hm? Sorry — I was somewhere else. Tell me again another time.',
    tired: 'It’s getting late for talking. Come by again tomorrow?',
    thinking: 'She turns a rush over in her fingers.',
  },
  farmer: {
    open: (him) => `Talk away, ${him}. A field teaches a man to listen.`,
    back: 'Anything else?',
    lost: 'Eh? The wind took that. Tell me again another day.',
    tired: 'That’s enough talk for one day. The wheat won’t grow any faster for it. Come back tomorrow.',
    thinking: 'He rubs his beard.',
  },
};

const tidy = (text) =>
  String(text ?? '')
    .replace(/[\u0000-\u001f\u007f]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, CONFIG.voices.maxSaid);

// May this neighbour be talked with freely now? (the game's server in, and today's replies not spent)
export const canChat = (id) => !!WORDS[id] && voicesReady();

// The free talk. Answers the line the visit's own questions are asked under,
// once he has done.
export async function chat(t, id, { at, now }) {
  const w = WORDS[id];
  const name = CONFIG.folk[id].name;
  const history = []; // this talk's exchanges, oldest first
  let line = w.open(heroName() || 'neighbor');
  for (let turn = 0; ; turn++) {
    if (turn >= CONFIG.voices.turns) return w.tired;
    const said = await t.say(name, line, {
      ask: { lead: 'You', max: CONFIG.voices.maxSaid, placeholder: 'Say anything — or leave it empty to stop', button: 'Say it', optional: true, clean: tidy },
    });
    if (!said) return w.back;
    const reply = await t.wait(name, speak(id, { said, history, at, now }), { aside: w.thinking, hint: `${name} is thinking…` });
    if (!reply?.lines) return reply?.spent ? w.tired : w.lost;
    history.push({ you: said, them: reply.text });
    if (history.length > CONFIG.voices.turns) history.shift();
    rememberTalk(id, said, reply.text);
    for (const l of reply.lines.slice(0, -1)) await t.say(name, l);
    line = reply.lines.at(-1);
  }
}
