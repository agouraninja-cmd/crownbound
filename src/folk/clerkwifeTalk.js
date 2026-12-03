import { CONFIG } from '../state/config.js';
import { getState, heroName, setHeroName, cleanName, meetFolk, folkMet, noticedToday, markNoticed, logMoney, monthTally, loggedToday, vowCoinUnbanked, putVowCoinBy } from '../state/state.js';
import { todayStr } from '../state/dates.js';
import { chat, canChat } from './chat.js';

// What the clerk's wife says. Agnes keeps the household's purse as her husband
// keeps the Exchequer's, and her part in the game is to make the day book easy
// to keep: tell her what coin came in, went out or was put by today, and she
// cuts it into her tally — which is logMoney(), the very entry the Treasury's
// "Today" card makes. She pays nothing for it, and asks nothing: the two
// purses never mix (the sacred rule), and the money is the player's own.
//
// Each export is a script for the speech box (ui/talk.js); main.js stages the
// talk around it. Her speech is plain "you", as Mabel's is, and since
// 2026-12-02 (the owner's request) the narrator's toasts are plain modern
// English too: no thee, thou or old words — don't put them back. A line of
// hers is kept to what the box holds in two rows (about 118 letters).
// Nothing here may name a year, a century or a country.
// (The owner, 2026-11-30: "give the clerk a wife, who lives in his house with
// him" — and chose, of four roles offered, "she keeps the household purse".)

const F = CONFIG.folk.clerkwife;
const STRANGER = 'A woman'; // what the box calls her until she has given her name
const ID = 'clerkwife';
const dark = (hour) => hour >= 19 || hour < 5;
const money = (n) => Math.round(n).toLocaleString(); // as the Treasury writes it
const MONTH_NAMES = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

// A sum as he writes it: figures (a coin sign or a thousands comma allowed),
// more than nothing — the answer as a string, or '' to have it asked again.
export function cleanAmount(text) {
  const n = Number(String(text).replace(/[^0-9.]/g, ''));
  if (!Number.isFinite(n) || n <= 0 || n >= 1e9) return '';
  return String(Math.round(n * 100) / 100);
}

// the three kinds of notch she cuts, as the day book knows them
const KINDS = {
  in: { ask: 'Coin came in.', how: 'Coin in — good. How much?', lead: 'It was', said: 'in' },
  out: { ask: 'Coin went out.', how: 'Out it went, then. How much?', lead: 'It was', said: 'out' },
  save: { ask: 'I put some aside.', how: 'Now that’s the best kind of notch. How much did you put aside?', lead: 'I put aside', said: 'put aside' },
};

// what this month's tally comes to, said plainly
function monthSoFar() {
  const t = monthTally(todayStr().slice(0, 7));
  const month = MONTH_NAMES[new Date().getMonth()];
  return `${month} so far: ${money(t.earned)} in, ${money(t.spent)} out, ${money(t.saved)} put aside.`;
}

// how many notches she has cut for him today
function notchesToday() {
  const today = todayStr();
  return getState().treasury.log.filter((e) => e.date === today && e.kind !== 'fix').length;
}
const NUMBER_WORDS = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten'];

// Her first words to a stranger, by how he has found her: 'bench' (she looks up
// from her peas), 'afoot' (met on her way) or 'door' (come to his knock). A man
// Mabel has named is no stranger to the green's talk.
export const firstWords = (at, hour = 12) => {
  const known = heroName();
  const who = known ? `You’ll be ${known}, from the hovel. Mabel has told me about you.` : 'You’ll be the one who has taken the hovel by the fire.';
  const lead = at === 'door' ? (dark(hour) ? 'At this hour? — Oh. ' : 'Yes? — Oh. ') : '';
  return {
    who: STRANGER,
    text: `${lead}${who} Good ${hour < 12 ? 'morning' : dark(hour) ? 'evening' : 'day'} to you.`,
    aside: at === 'door' ? 'The door opens a hand’s width, then wide.' : at === 'afoot' ? 'She stops, her bowl on her hip.' : 'She looks up from a bowl of peas.',
  };
};

// The first meeting: who she is, and what she offers. If he has no name yet
// (Mabel has not had it from him), she asks it, as Mabel would.
export async function introduce(t, { at, now }) {
  const her = F.name;
  const first = firstWords(at, now.hour);
  await t.say(first.who, first.text, { aside: first.aside, replies: ['I am. Good day to you.'] });
  if (!heroName()) {
    const given = await t.say(her, `I’m ${her}, ${F.husband}’s wife — he keeps the Exchequer by the path. And what do they call you?`, {
      ask: { lead: 'My name is', max: CONFIG.hero.nameMax, value: heroName(), clean: cleanName, button: 'Say it', empty: 'She waits for your name.' },
    });
    setHeroName(given);
    meetFolk(ID, `Met ${her}, the clerk’s wife`);
    await t.say(her, `Good to meet you, ${heroName()}. ${F.husband} keeps the big ledger: the months, the goals, the month-end accounts.`);
  } else {
    meetFolk(ID, `Met ${her}, the clerk’s wife`);
    await t.say(her, `I’m ${her}, ${F.husband}’s wife — he keeps the Exchequer by the path. The big ledger, the months, the goals.`);
  }
  await t.say(her, 'I keep the little one: what comes into this house and what goes out of it, day by day. Here — this tally stick.', {
    aside: 'She lifts the notched stick at her belt.',
    replies: ['Why every day?'],
  });
  await t.say(her, 'Because nobody remembers a Tuesday by the month’s end. A penny written the day it goes is a penny you can find again.');
  await t.say(her, `Come by in the evening, ${heroName()}, and tell me what came and went. I’ll mark it down for ${F.husband}’s book.`, {
    replies: [`I will. Thank you, ${her}.`],
  });
  return visit(t, { at, now, line: 'Anything to tell me today, while you’re here? Or another time — I’m not going anywhere.' });
}

// ---------- after they have met ----------

function greeting(hour, at, him, now) {
  const Him = him.charAt(0).toUpperCase() + him.slice(1);
  const n = notchesToday();
  const ask = n ? `${NUMBER_WORDS[n] ?? n} notch${n === 1 ? '' : 'es'} today already — any more?` : 'Any coin come or gone today?';
  // (kept to the box's two rows with a name of 20 letters and the longest ask)
  if (at === 'door' && now.husbandAbed) return `${Him}? At this hour — ${F.husband} is asleep. Speak softly. ${ask}`;
  if (at === 'door') return dark(hour) ? `${Him}? Come in out of the dark — no, the step will do. ${ask}` : `${Him}! Come for the tally? ${ask}`;
  if (at === 'afoot') return `Good day, ${him}. You’ve caught me between bench and pot. ${ask}`;
  if (now.husbandHome && !dark(hour)) return `Good evening, ${him}. ${F.husband}’s home by the fire, so tell me. ${ask}`;
  if (hour < 11) return `Good morning, ${him}. The peas won’t shell themselves. ${ask}`;
  if (hour < 17) return `Good day to you, ${him}. ${ask}`;
  return `Good evening, ${him}. The day’s done, and the purse knows it. ${ask}`;
}

// what her husband does with what she cuts, and how to undo a mistake
const THE_TALLY = [
  'Every notch I cut goes into the day book at his counter: under Today, with the month added up below.',
  `When the month ends, ${F.husband} closes it himself — what came in, what went out, what was put aside — and seals it.`,
  'If I cut a notch wrong, it can be struck out at his counter: there is a little cross beside each one.',
  'It pays nothing and it costs nothing. Your purse is your own business — I only count it.',
];

// One notch: how much (and, if he likes, what for) — then cut, and read back.
async function cut(t, kind, now) {
  const k = KINDS[kind];
  const amount = Number(
    await t.say(F.name, k.how, {
      ask: { lead: k.lead, max: 12, number: true, clean: cleanAmount, placeholder: 'e.g. 20', button: 'That much', empty: 'She waits — how much? (a number)' },
    }),
  );
  const note = await t.say(F.name, 'And what for? A word will do — or nothing, if you’d rather not say.', {
    ask: { lead: 'For', max: 40, optional: true, placeholder: kind === 'in' ? 'wages' : kind === 'out' ? 'bread' : 'a rainy day', button: 'Mark it' },
  });
  logMoney(kind, amount, note);
  now.onCut?.(kind, amount); // (main.js: the coin's chink)
  const tr = getState().treasury;
  if (kind === 'save') {
    const toGo = tr.goal - tr.current;
    return tr.goal > 0
      ? toGo > 0
        ? `Cut: ${money(amount)} put aside. ${money(toGo)} to go to ${tr.name || 'your goal'}.`
        : `Cut: ${money(amount)} put aside — and your goal is reached! ${F.husband} seals it when the month closes.`
      : `Cut: ${money(amount)} put aside. Name a goal at ${F.husband}’s counter, and he’ll tell you how far is left.`;
  }
  return `Cut: ${money(amount)} ${k.said}${note ? `, for ${note}` : ''}.`;
}

// The coin his vow kept (the candle on his shelf: state.js) — a day of it, at
// what a day of it costs, for every clean day — that he has not yet put by.
// She asks after it once a day, at the start of a visit; it is cut in as
// savings, the same entry as "I put some by". She knows only "your vow", never
// its words. (2026-12-01: "Agnes could ask: what you'd have spent on it — put it by?")
const coin = (n) => Number(n).toLocaleString(undefined, { maximumFractionDigits: 2 });
async function putByVow(t, now, him) {
  const her = F.name;
  const rest = vowCoinUnbanked();
  const hello = now.hour < 11 ? 'Good morning' : now.hour < 17 ? 'Good day' : 'Good evening';
  const pick = await t.say(her, `${hello}, ${him}. Your vow kept ${coin(rest)} from going out these past days — will you put it aside?`, {
    replies: ['Put it all aside.', 'Some of it.', 'Not today.'],
  });
  if (pick === 2) return 'As you like — it keeps. Anything else today?';
  let amount = rest;
  if (pick === 1) {
    amount = Number(
      await t.say(her, `How much of the ${coin(rest)}, then?`, {
        ask: {
          lead: 'I put aside',
          max: 12,
          number: true,
          clean: (text) => {
            const a = cleanAmount(text);
            return a && Number(a) <= rest ? a : '';
          },
          placeholder: 'e.g. 20',
          button: 'That much',
          empty: `She waits — a sum up to ${coin(rest)}.`,
        },
      }),
    );
  }
  const entry = putVowCoinBy(amount);
  if (!entry) return 'Anything else today?';
  now.onCut?.('save', entry.amount); // (main.js: the coin's chink)
  return `Cut: ${coin(entry.amount)} put aside, kept by your vow. That’s savings, not luck. Anything else today?`;
}

// A friend's visit: her greeting, and what he tells or asks until he goes.
export async function visit(t, { at, now, line = null }) {
  const her = F.name;
  const him = heroName() || 'neighbor';
  // the coin his vow kept, asked after once a day (not on the day they meet: she has her tally to show)
  if (!line && folkMet(ID) && vowCoinUnbanked() > 0 && !noticedToday(ID)) {
    markNoticed(ID);
    line = await putByVow(t, now, him);
  }
  line ??= greeting(now.hour, at, him, now);
  let explained = false;
  let cuts = 0;
  for (;;) {
    const asks = [
      ...Object.entries(KINDS).map(([id, k]) => ({ id, text: k.ask })),
      !explained && { id: 'tally', text: `What does ${F.husband} do with it?` },
      canChat(ID) && { id: 'chat', text: 'Talk about something else…' }, // (free talk: src/ai/voices.js, through the game's server)
      { id: 'bye', text: cuts || notchesToday() ? `That’s all. Goodbye, ${her}.` : `Nothing today. Goodbye, ${her}.` },
    ].filter(Boolean);
    const pick = asks[await t.say(her, line, { replies: asks.map((a) => a.text) })];
    if (pick.id === 'bye') return;
    if (pick.id === 'chat') {
      line = await chat(t, ID, { at, now });
    } else if (KINDS[pick.id]) {
      await t.say(her, await cut(t, pick.id, now));
      cuts += 1;
      line = `${monthSoFar()} Anything else?`;
    } else {
      explained = true;
      for (const said of THE_TALLY.slice(0, -1)) await t.say(her, said);
      line = THE_TALLY.at(-1);
    }
  }
}

// her word after him as he goes
export const parting = (hour) => {
  const him = heroName() || 'neighbor';
  return dark(hour) ? `Good night, ${him}. Mind the hens in the dark.` : `Take care, ${him}. Tomorrow’s coin, tomorrow evening.`;
};

// ---------- the narrator's part (toasts: plain modern English, as every line is) ----------

// he comes near her bench, a friend
export const looksUp = (hour, lit) =>
  lit ? `${F.name} looks up from her bowl by the small flame, and nods.` : loggedToday() ? `${F.name} looks up from her peas, and smiles.` : `${F.name} looks up from her peas, and lifts her tally stick to you.`;
// a stranger comes near her bench
export const strangerNod = 'A woman shelling peas at the clerk’s door looks up, and nods.';
// he turned away before they had met
export const turnsBack = (at) => (at === 'door' ? 'The woman draws her door to.' : at === 'afoot' ? 'The woman goes on her way.' : 'The woman goes back to her peas.');
export const befriended = () => `${F.name}, the clerk’s wife, will keep your day’s coin in her tally.`;
// a knock after she has gone to her bed: no one comes
export const asleep = () =>
  `No one comes. The house is dark — ${F.name} and ${F.husband} are asleep. The clerk’s counter keeps the day’s coin at any hour.`;
