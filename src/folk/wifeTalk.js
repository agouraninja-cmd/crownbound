import { CONFIG } from '../state/config.js';
import {
  heroName,
  wifeId,
  childNews,
  announceChild,
  expecting,
  child,
  childStage,
  nameChild,
  wifeDeeds,
  wifeSets,
  wifeAsked,
  markWifeAsked,
  tomorrowStr,
  dailyDeeds,
} from '../state/state.js';
import { chat, canChat } from './chat.js';

// What his wife says, at home (Bonds & Bloodline: src/folk/wife.js). Her part
// in his life, as the owner asked it: each evening she asks what he means to do
// tomorrow, and sets it in his journal for tomorrow (state.js wifeSets — a deed she set
// wears `wife: true`); the next day she asks how it went. She also tells him
// her news (a child on the way), asks him to name the child, and talks.
//
// Nothing she says pays anything; a deed she set pays what any deed pays, when
// he does it. Plain modern American English; a line within the box's two rows;
// no year, century or country. Each wife speaks in her own voice: Isabel quick
// and teasing, Beatrice quieter and wry.

const clip = (text, n = 30) => (text.length > n ? `${text.slice(0, n - 1).trimEnd()}…` : text);
const lc = (text) => text.charAt(0).toLowerCase() + text.slice(1); // (his deed, said back inside a sentence)
const dark = (hour) => hour >= 19 || hour < 5;
const dayNo = () => {
  const d = new Date();
  return (d.getFullYear() * 12 + d.getMonth()) * 31 + d.getDate();
};
const pick = (list) => list[dayNo() % list.length];
const them = (sex) => (sex === 'son' ? { they: 'he', them: 'him', their: 'his', kid: 'boy' } : { they: 'she', them: 'her', their: 'her', kid: 'girl' });

const VOICE = {
  weaver: {
    hello: {
      bench: (him) => `There you are, ${him}. I’ve spun half a fleece waiting for you.`,
      hearth: (him) => `Come in out of the dark, ${him}. Supper’s in the pot, and so am I, nearly.`,
    },
    howAreYou: ['Busy. Happy. Don’t tell anyone — I have a reputation.', 'Father came by. He says the hovel needs a new roof. I said it needs a new husband. I’m joking.', 'Good. I talked to Mabel half the morning. She says hello, and that you look thin.'],
    news: [
      { line: 'Sit down a moment. No — sit. I have something to tell you.', reply: 'What is it?' },
      { line: 'There are going to be three of us. Soon.', aside: 'She is trying not to grin, and failing.' },
    ],
    nameAsk: (sex) => `${sex === 'son' ? 'He' : 'She'} needs a name, and I’ve been calling ${sex === 'son' ? 'him' : 'her'} “the loud one.” You choose.`,
    named: (name) => `${name}. Yes. Say it to ${name}, so ${name} knows it.`,
  },
  chandler: {
    hello: {
      bench: (him) => `Hello, love. Sit a minute? The rushes won’t mind.`,
      hearth: (him) => `There you are, ${him}. I kept the fire up for you.`,
    },
    howAreYou: ['Content. That’s a strange thing to be, and I’m it.', 'Father brought candles. A whole bundle. I think he misses me.', 'Tired, a little. Happy, a lot.'],
    news: [
      { line: 'I have something to tell you, and I’ve been holding it in all day.', reply: 'Tell me.' },
      { line: 'We’re going to have a baby.', aside: 'She takes your hand and puts it where the news is.' },
    ],
    nameAsk: (sex) => `${sex === 'son' ? 'He' : 'She'} needs a name. I’ve thought of a dozen. You choose — then I can stop.`,
    named: (name) => `${name}. I like it. Hello, ${name}.`,
  },
};

// ---------- what she holds him to ----------

// How today's went: the deeds she set last night, read out of his journal.
async function reviewToday(t, her, now) {
  const set = wifeDeeds();
  if (!set.length) return;
  markWifeAsked('today');
  const done = set.filter((q) => q.completed);
  const left = set.filter((q) => !q.completed);
  if (done.length === set.length) {
    await t.say(her, done.length === 1 ? `You said you’d ${lc(clip(done[0].text))} — and you did. Good.` : `Everything you told me last night — done, all ${done.length}. I’m proud of you.`);
    return;
  }
  if (done.length) await t.say(her, `${clip(done[0].text)}: done. Good.`);
  const late = now.hour >= 21;
  await t.say(her, late ? `${clip(left[0].text)} didn’t happen today. That’s all right. Tomorrow’s another one.` : `${clip(left[0].text)} is still waiting. There’s time yet — go on, I’ll be here.`);
}

// Tomorrow: what he will do, set in his journal for tomorrow in his own words.
async function planTomorrow(t, her) {
  const max = CONFIG.bonds.tomorrowMax;
  const already = wifeDeeds(tomorrowStr()).length;
  if (already >= max) {
    await t.say(her, 'Tomorrow’s already full of things you promised me. That’s plenty.');
    return;
  }
  let set = 0;
  let lead = 'What does tomorrow hold? Tell me one thing you’ll do, and I’ll hold you to it.';
  while (already + set < max) {
    const text = await t.say(her, lead, {
      ask: { lead: 'Tomorrow I’ll', max: 60, optional: true, placeholder: set ? 'or leave it empty — that’s all' : 'e.g. go to the gym', button: 'Hold me to it' },
    });
    if (!text) break;
    if (!wifeSets(text)) {
      await t.say(her, 'Tomorrow’s page in your journal is full already. That’s plenty for one day.');
      break;
    }
    set += 1;
    lead = already + set < max ? 'Good. Anything else?' : '';
  }
  markWifeAsked('tomorrow');
  const list = wifeDeeds(tomorrowStr());
  if (!set) await t.say(her, list.length ? 'Then we’ll stick with what you told me before.' : 'Nothing? Then rest tomorrow. You’re allowed.');
  else {
    const said = list.map((q) => clip(q.text, 24)).join(', ');
    // (three deeds at their longest fill the box's two rows: then the last few words are left off)
    await t.say(her, `Tomorrow, then: ${said}. It’s in your journal.${said.length <= 52 ? ' I’ll ask how it went.' : ''}`);
  }
}

// ---------- the scripts ----------

export async function visit(t, { at, now }) {
  const id = wifeId();
  const V = VOICE[id];
  const her = CONFIG.folk[id].name;
  const him = heroName() || 'love';
  const kid = child();
  // her news first, if she has some
  if (childNews()) {
    announceChild();
    await t.say(her, V.news[0].line, { replies: [V.news[0].reply] });
    await t.say(her, V.news[1].line, { emotion: 'happy', aside: V.news[1].aside });
  } else if (kid && !kid.name) {
    const p = them(kid.sex);
    const name = await t.say(her, V.nameAsk(kid.sex), {
      ask: { lead: `Our ${p.kid}’s name`, max: CONFIG.hero.nameMax, placeholder: kid.sex === 'son' ? 'e.g. Wat' : 'e.g. Isolde', button: 'Name them', empty: 'She waits for a name.' },
    });
    const kept = nameChild(name);
    if (kept) await t.say(her, V.named(kept));
  } else {
    await t.say(her, V.hello[at === 'hearth' ? 'hearth' : 'bench'](him));
  }
  // what she holds him to: today's, and then — of an evening — tomorrow's
  if (!wifeAsked('today')) await reviewToday(t, her, now);
  if (now.hour >= CONFIG.bonds.evening && !wifeAsked('tomorrow')) await planTomorrow(t, her);
  let line = dark(now.hour) ? 'Anything else, before we bank the fire?' : 'Anything else?';
  let asked = false;
  for (;;) {
    const k = child();
    const asks = [
      !asked && { id: 'how', text: 'How are you?' },
      k?.name && { id: 'child', text: `How’s ${k.name}?` },
      expecting() && { id: 'baby', text: 'How are you feeling?' },
      { id: 'plan', text: 'Let’s plan tomorrow.' },
      canChat(id) && { id: 'chat', text: 'Talk about something else…' },
      { id: 'bye', text: 'I’ll see you later.' },
    ].filter(Boolean);
    const choice = asks[await t.say(her, line, { replies: asks.map((a) => a.text) })];
    if (choice.id === 'bye') return;
    if (choice.id === 'how') {
      asked = true;
      line = pick(V.howAreYou);
    } else if (choice.id === 'baby') {
      line = id === 'weaver' ? 'Like I swallowed a goose. A happy goose. Ask me again tomorrow.' : 'Hungry, mostly. And very, very patient.';
    } else if (choice.id === 'child') {
      line = childLine(id, k);
    } else if (choice.id === 'plan') {
      if (now.hour < CONFIG.bonds.evening && !wifeDeeds(tomorrowStr()).length) {
        line = 'Tonight, when today’s done. I’ll ask you — you know I will.';
      } else {
        await planTomorrow(t, her);
        line = 'Anything else?';
      }
    } else if (choice.id === 'chat') {
      line = await chat(t, id, { at, now });
    }
  }
}

function childLine(id, k) {
  const p = them(k.sex);
  const stage = childStage();
  if (stage === 'babe') return id === 'weaver' ? `Asleep, for once. Don’t you dare wake ${p.them}.` : `Asleep in the cradle. ${p.they === 'he' ? 'He' : 'She'} has your frown when ${p.they} sleeps.`;
  if (stage === 'toddler') return id === 'weaver' ? `Into everything. ${k.name} ate a beetle today and looked pleased about it.` : `On ${p.their} feet all day, and on ${p.their} bottom half of it.`;
  return id === 'weaver' ? `Out with you, mostly. ${k.name} follows you like a shadow.` : `Asking questions. Mostly about you.`;
}

export const parting = (hour) => {
  const id = wifeId();
  const him = heroName() || 'love';
  if (dark(hour)) return id === 'weaver' ? `Don’t be long, ${him}. The bed’s cold without you.` : `Come home soon, ${him}.`;
  const set = dailyDeeds().filter((q) => q.wife && !q.completed);
  if (set.length) return `Go on — ${lc(clip(set[0].text, 30))}. I’m watching.`;
  return id === 'weaver' ? `Go on, then. Do something I can be proud of.` : `Go on. I’ll be here.`;
};

export const looksUp = () => {
  const id = wifeId();
  const her = CONFIG.folk[id].name;
  return id === 'weaver' ? `${her} looks up from her spinning, and grins at you.` : `${her} looks up from her rushes, and smiles.`;
};

// ---------- the child: a word from it (E at it) ----------

export function childWord() {
  const k = child();
  if (!k) return null;
  const stage = childStage();
  const name = k.name || (k.sex === 'son' ? 'Your son' : 'Your daughter');
  const p = them(k.sex);
  if (stage === 'babe') return { who: name, line: '', aside: `${name} is asleep in the cradle, one fist curled round nothing. ${p.they === 'he' ? 'He' : 'She'} doesn’t wake.` };
  if (stage === 'toddler') return { who: name, line: pick(['Da! Da!', 'Up! Up!', 'Look! A bug!', 'Mine!']), aside: `${name} holds up both arms to be lifted.` };
  return {
    who: name,
    line: pick(['Can I come with you?', 'I fed the hens. Both of them!', 'Mother says you’re working hard today.', 'Race you to the fire!', 'Will you be King one day? Mother says maybe.', 'I found a feather. You can have it.']),
  };
}
