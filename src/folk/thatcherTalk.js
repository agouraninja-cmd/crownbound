import { CONFIG } from '../state/config.js';
import { chat, canChat } from './chat.js';
import { getState, heroName, meetFolk, folkMet, dailyDeeds, unfinishedDeeds, farmJob, thatchLaid } from '../state/state.js';

// What the thatcher says: the introduction, and a friend's visit after. Each
// is a script for the speech box (ui/talk.js); main.js stages the talk around
// it. He is older than the woman of the flax garth, and gruff, and he says a
// thing once: most of what he has to give is sayings about a job done a piece
// at a time — which is how his own roof is going on, a course a day.
//
// His speech is plain "you", as hers is, and since 2026-12-02 (the owner's
// request) the narrator's toasts are plain modern English too: no thee, thou
// or old words — don't put them back. A craft word (yealm, leggett, spars,
// course) is said with what it means the first time it comes up.
// Nothing here may name a year, a century or a country, nor anything he could
// not have. A line of his is kept to about 118 letters (two rows of the box).

const T = CONFIG.folk.thatcher;
const STRANGER = 'The thatcher'; // what the box calls him until he has given his name
const ID = 'thatcher';
const dark = (hour) => hour >= 19 || hour < 5;
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

// His first words to a stranger, by where he is found: 'roof' (called down
// from his ladder), 'stool', 'afoot', or 'door' (come to a knock). Called out
// He calls to no one: these open the introduction, once the stranger has come up to him.
export const firstWords = (at, hour = 12) => ({
  who: STRANGER,
  text:
    at === 'roof'
      ? 'You there, below! Yes, you. You’ll be the one who took the old hovel by the green.'
      : at === 'door'
        ? dark(hour)
          ? 'Who’s knocking at this hour? — Hm. You’ll be the one who took the old hovel by the green.'
          : 'Yes? — Hm. You’ll be the one who took the old hovel by the green.'
        : 'Hm. You’ll be the one who took the old hovel by the green, I’d say.',
  aside: at === 'roof' ? 'A man calls down from the roof.' : at === 'door' ? 'The door opens.' : at === 'afoot' ? 'He stops, and looks you over.' : 'He looks up from the thatching pegs in his lap.',
});

// The first meeting. at: how he was found — 'ground' when he has come down off
// his roof for it (main.js calls down his "Hold there" first). He asks no name:
// the man tells his own, if he has one (Mabel is the one who asks it).
export async function introduce(t, { at, now }) {
  const name = T.name;
  const first = firstWords(at === 'ground' ? 'roof' : at, now.hour);
  if (at === 'ground') {
    await t.say(first.who, 'There. I don’t shout my business across a lane. You’ll be the one who took the old hovel by the green.', { aside: 'He wipes his hands on his tunic.', replies: ['I am. And you’d be the thatcher, by the look of that roof.'] });
  } else {
    await t.say(first.who, first.text, { aside: first.aside, replies: [at === 'door' ? 'I am. Forgive the knock — you’d be the thatcher?' : 'I am. And you’d be the thatcher, by the look of that roof.'] });
  }
  // He never asks a name: the man gives his own, if he has one yet (told first to the flax garth — Mabel asks it).
  const hero = heroName();
  await t.say(name, `Half of it says so, anyway. ${name}. I’ve roofed every house in this village but my own — and now I’m on mine.`, {
    replies: [hero ? `Good to meet you, ${name}. I’m ${hero}.` : `Good to meet you, ${name}.`],
  });
  if (hero) {
    await t.say(name, folkMet('flaxwife') ? `${hero}. ${CONFIG.folk.flaxwife.name}’s spoken of you. She’s a fair judge of people — I’ll take her word for you.` : `${hero}. Well. I’ll remember it.`);
  }
  meetFolk(ID, `Met ${name}, the thatcher by the field lane`);
  await t.say(name, `I’ll tell you what I tell every man with a new roof over him${hero ? `, ${hero}` : ''}. Free, and worth it.`);
  await t.say(name, 'A roof doesn’t go on in a day. One course — a row of straw — then the next. Don’t step back to look till it’s done.', {
    replies: ['Good advice. I’ll remember it.'],
  });
  await t.say(name, at === 'stool' ? 'Come by when you like. Up there by day, here in the evening.' : 'Come by when you like. I’m up there from first light — shout, and I’ll come down. Watch the ladder.', {
    replies: [`Goodbye, ${name}.`],
  });
}

// ---------- after they have met ----------

function greeting(hour, at, him) {
  const Him = cap(him);
  if (at === 'ground') return `${Him}. You’ve had me down off my roof — it had better be worth the climb.`;
  if (at === 'door') return dark(hour) ? `Who’s — oh. It’s you, ${him}. It’s late, and I was in bed. What is it?` : `${Him}. Come to my door, have you? What is it?`;
  if (at === 'afoot') return `${Him}. I’m between one thing and the next — go on.`;
  if (hour < T.down) return `${Him}. Mind the spars — those pegs are sharper than they look.`;
  return `Evening, ${him}. Sit on the ground if you like. It’s free.`;
}

// how the roof goes, from the courses down today
export function roofReport(laid = thatchLaid()) {
  const R = T.roof;
  if (laid >= R.courses) {
    return [
      'Done. Every course of it, eave to ridge. She’ll keep the rain off thirty years, and me under her.',
      'Now I’m sharpening spars — thatching pegs — for the reeve’s barn. There’s always another roof: blessing and curse.',
    ];
  }
  const left = R.courses - laid;
  const days = Math.ceil(left / R.perDay);
  return [
    `${laid} courses down, ${left} to go. One a day — so ${days === 1 ? 'it’s done tomorrow' : `it’s done in ${days} days`}, if my knees hold.`,
    'And that’s the whole trick of it. You don’t thatch a roof. You lay one course, and then you lay another.',
  ];
}

// his craft, when asked what all the straw is
const HIS_WORK = [
  'Wheat straw, drawn out straight and wetted, and bound in yealms — a bundle a man can carry up a ladder one-handed.',
  'I lay them in courses — rows — from eave to ridge, a strake at a time: an arm’s width of roof, then I move the ladder.',
  'Each row is pinned with spars — split hazel, twisted double — then beaten tight with the leggett, a flat wooden bat.',
  'Laid right, rain runs down the straw’s ends and never gets in. Laid wrong, you’re thatching it again in five years.',
];

// the saying for a day with nothing in particular to say: one a day, by the day
const SAYINGS = [
  'Measure a job by what’s done, not by what’s left. What’s left always looks bigger from down here.',
  'Rain comes whether you’re ready or not. So be a little readier each day — that’s all a roof is.',
  'Straw laid crooked gets pulled out. Better slow and straight than quick and twice.',
  'Every roof in this village went on a handful at a time. Mine too, at last.',
  'You won’t feel any taller for a day’s work. You’ll feel it in a year, when the rain stays out.',
  'A man who waits for a dry week to start never thatches anything. Start in the drizzle.',
];

// A word of advice, by how his day stands: the first of these that holds.
// now: { hour, wounded } from main.js. (Never the streak's count.)
function advice(now) {
  const deeds = dailyDeeds();
  if (now.wounded) return 'You’re hurt, lad. See to that first. A roof with a hole in it lets all the rest rot.';
  if (unfinishedDeeds().length) return 'You’ve a job left from yesterday. Too big, was it? Then cut it in two. Nobody lays a whole roof in a morning.';
  if (deeds.length && !deeds.some((d) => d.completed)) return 'There’s a deed in your journal, waiting. Don’t stand looking at the whole of it. Do the first handful.';
  if (!deeds.length) return 'Nothing in your journal today? Write one thing down. Just the one. One row of straw is still a row.';
  if (now.hour >= 21 || now.hour < 4) return 'It’s late. Go to your cot. A tired man lays crooked straw, and pulls it out again in the morning.';
  if (farmJob()) return 'The miller’s strip wants working. A ridge at a time, same as a roof. There’s no other way a field gets done.';
  const day = Math.floor(new Date(getState().createdAt).getTime() / 86400000) + getState().daysPlayed;
  return SAYINGS[day % SAYINGS.length];
}

// A friend's visit: his greeting, then what he is asked until the man takes his leave.
export async function visit(t, { at, now }) {
  const name = T.name;
  const him = heroName() || 'neighbor';
  let line = greeting(now.hour, at, him);
  const asked = new Set();
  for (;;) {
    const asks = [
      !asked.has('roof') && { id: 'roof', text: 'How’s the roof coming along?' },
      !asked.has('help') && { id: 'help', text: 'Any advice for me?' },
      !asked.has('work') && { id: 'work', text: 'What is all this straw?' },
      canChat(ID) && { id: 'chat', text: 'Talk about something else…' }, // (free talk: src/ai/voices.js, through the game's server)
      { id: 'bye', text: `Goodbye, ${name}.` },
    ].filter(Boolean);
    const pick = asks[await t.say(name, line, { replies: asks.map((a) => a.text) })];
    if (pick.id === 'bye') return;
    if (pick.id === 'chat') {
      line = await chat(t, ID, { at, now });
      continue;
    }
    asked.add(pick.id);
    const said = pick.id === 'roof' ? roofReport() : pick.id === 'work' ? HIS_WORK : [advice(now)];
    for (const s of said.slice(0, -1)) await t.say(name, s);
    line = said.at(-1);
  }
}

// his word after him as he goes (`up`: he is going back up his ladder)
export const parting = (hour, up) => {
  if (up) return 'Right. Back up I go.';
  if (hour >= 21 || hour < 5) return 'Good night. Bar your door against the damp.';
  return hour >= 17 ? 'Evening, then. Mind the lane in the dark.' : 'Watch your step.';
};

// ---------- the narrator's part (toasts: plain modern English, as every line is) ----------

export const STRANGER_SEEN = 'A man is at work on a roof by the field lane, laying new straw.'; // a word at a load, until they have met
export const looksDown = (where) =>
  where === 'roof' ? `${T.name} looks down from his ladder, and raises his thatching bat to you.` : `${T.name} looks up from his thatching pegs, and grunts a greeting.`;
export const turnsBack = (at) => (at === 'door' ? 'The thatcher shuts his door.' : at === 'stool' ? 'The thatcher goes back to his pegs.' : at === 'ground' ? 'The thatcher shrugs, and goes back up his ladder.' : 'The thatcher goes on his way.');
export const named = () => `You are known in ${CONFIG.realm.village} as ${heroName()}.`;
export const befriended = () => `You have a friend in ${CONFIG.realm.village}: ${T.name}, the thatcher by the field lane.`;
