import { CONFIG } from '../state/config.js';
import { chat, canChat } from './chat.js';
import { getState, heroName, setHeroName, cleanName, meetFolk, folkMet, dailyDeeds, unfinishedDeeds, farmJob, farmStanding, noticedToday, markNoticed } from '../state/state.js';

// What the woman of the flax garth says: the introduction, and what a friend
// says on every visit after. Each is a script for the speech box (ui/talk.js):
// it says her lines and waits on his. main.js stages the talk around it — the
// keys, the eye, where the two of them stand.
//
// Her speech is plain "you", as the owner drafted her lines — and since
// 2026-12-02 (the owner: "cut the old english vocabulary turn it to modern")
// the narrator's toasts are plain modern English too: no thee, thou or old
// words anywhere. Don't put them back.
// Nothing here may name a year, a century or a country — nor anything she
// could not have: a spinning wheel, scissors that cross, a thimble, a dyer in
// this village (the wool on her pole is dyed, by whom she does not say).
// A line of hers is kept to what the box holds in two rows (about 118
// letters), so the box does not grow and shrink under the reader.

const F = CONFIG.folk.flaxwife;
const STRANGER = 'A neighbor'; // what the box calls her until she has given her name
const ID = 'flaxwife';
const dark = (hour) => hour >= 19 || hour < 5; // the hour is late (whether her rushlight burns is asked of the lamp itself: `lit`)

// Her first words to a stranger, by how he has found her: 'bench' (she looks
// up from her sewing), 'afoot' (met on her way between bench and door) or
// 'door' (she has come to his knock). They are called out to him as he comes
// near (main.js, the box's quiet form), and are the introduction's first line.
export const firstWords = (at, hour = 12) => ({
  who: STRANGER,
  text:
    at !== 'door'
      ? 'Well now — I haven’t seen your face before. Are you my new neighbor?'
      : dark(hour)
        ? 'Who’s knocking this late? — Oh. I haven’t seen your face before. Are you my new neighbor?'
        : 'Yes? — Oh. I haven’t seen your face before. Are you my new neighbor?',
  aside: at === 'door' ? (dark(hour) ? 'A bar scrapes back. The door opens.' : 'The door opens.') : at === 'afoot' ? 'She stops, her work under her arm.' : 'She looks up from her sewing.',
});

// The first meeting. They have MET once he has given his name — an
// introduction left before that is simply had again.
export async function introduce(t, { at, now }) {
  const her = F.name;
  const first = firstWords(at, now.hour);
  // (a man who has walked this land a while did not come yesterday)
  const came = getState().daysPlayed <= 10 ? 'I’ve only just come here from afar' : 'I came here from afar, not so long ago';
  await t.say(first.who, first.text, {
    aside: first.aside,
    replies: [`I am. ${came} — and spent the last of my coin on the hovel over there.`],
  });
  const given = await t.say(her, `Ah, I see. A roof and an empty purse — there are worse beginnings. My name is ${her}. And what is yours?`, {
    ask: { lead: 'My name is', max: CONFIG.hero.nameMax, value: heroName(), clean: cleanName, button: 'Say it', empty: 'She waits for your name.' },
  });
  setHeroName(given);
  meetFolk(ID, `Met ${her}, the neighbor at the flax garth`);
  const near = at === 'door' ? 'a knock away, or out on my bench' : 'here on my bench, or a knock away';
  await t.say(her, `Good to meet you, ${heroName()}. Need anything? Just ask. I’m never far — ${near}.`, {
    replies: [`Thank you, ${her}. Goodbye.`],
  });
}

// ---------- after they have met ----------

// her greeting, by the hour and by where he has found her (lit: her rushlight is burning)
function greeting(hour, at, him, lit) {
  const Him = him.charAt(0).toUpperCase() + him.slice(1); // (at the head of a sentence: the word that stands in for a name he has not got begins small)
  if (at === 'door') return dark(hour) ? `${Him}? At this hour? Well — you’ve got me at the door now. What is it?` : `${Him}! Good day to you. I was minding the pot — what brings you to my door?`;
  // (stopped on her way, she may be going out to her bench or in to her pot: the line is true of both)
  if (at === 'afoot') return dark(hour) ? `${Him}! You’re out late. Say it here — I’m between my door and my bench.` : `Good day to you, ${him}. You’ve caught me between my bench and my pot.`;
  if (lit) return `Still outside, ${him}? So am I. My light and I have a little left in us yet.`;
  if (hour < 11) return `Good morning, ${him}. The light is kind to a needle this early.`;
  if (hour < 17) return `Good day to you, ${him}. You find me where you left me — one seam further on.`;
  return `Good evening, ${him}. I’m chasing the last of the light with this hem.`;
}

// what she is making, and what all of it about her house is
const HER_WORK = [
  'A hem, today. I spin my own thread, and I sew for half the village — there’s always an elbow through a sleeve.',
  'The flax by my wall is this year’s: pulled up, never cut, then sunk in the pit out back until the stalk rots off.',
  'You’ll have smelled the pit. Everyone does. Two weeks of that — then dried, beaten, combed, and only then spun.',
  'The colors on the pole are wool, dyed with plants: madder red, weld yellow, woad blue. Linen takes only the blue.',
  'And when all of that is done, there’s still a hem. There’s always a hem.',
];

// How she came by her house: she is a widow, and keeps it by free bench —
// the custom of the manor by which a widow holds her husband's land for her
// life. (The owner, 2026-11-30: "make Mabel a widow who tells her story".)
// Told whole, each time she is asked, as her work is.
const HER_STORY = [
  'This house was my husband’s, and his father’s before him. His name was Hugh. He’s been in the churchyard four winters.',
  'A fever took him in the lean weeks before harvest. Three days, and gone. None of our children lived past the cradle.',
  'The lord took our cow for the heriot — when a tenant dies, his best animal goes to the lord. That was a hard morning.',
  'But by the custom of the manor a widow keeps her husband’s land while she lives. Free bench, they call it.',
  'So it’s all mine for life — as long as I pay rent each fall, at Michaelmas, and work the lord’s harvest.',
  'Hugh grew barley here. I planted it all with flax. Spinning and sewing pay the rent better than barley ever did.',
  'Men have come asking — the reeve’s brother, twice. A man with land wants a wife; a widow with land is better still.',
  'But if I marry, the land goes with me to him. As I am, it’s mine, and so is every penny my thread brings in.',
  'I loved Hugh. I don’t need another. There — now you know more about me than half the village does.',
];

// What she has noticed of his deeds — a friend who sees the board on her way
// past and says so, once a day, by name, and kindly: never a scolding, never
// a count of days missed beyond "two". The first of these that holds:
//   a deed that had slipped and is done today — she is glad of it;
//   a deed left undone yesterday, still waiting at the board;
//   a deed carried back that has now gone undone two days or more;
//   a deed carried back once — a second day for it (and its when & where).
// (The owner, 2026-12-01: "add 7 mabel noticing" — the seventh idea of the list
// he was first given: Mabel brings up yesterday's undone deed, gently.)
const clip = (text, n) => (text.length > n ? `${text.slice(0, n - 2).trimEnd()}…` : text);
const quoted = (text) => `“${clip(text, 34)}”`; // a deed's words kept short enough for her two rows
export function notice() {
  const deeds = dailyDeeds();
  const back = deeds.find((d) => d.completed && d.missed);
  if (back) return `I saw ${quoted(back.text)} is done at last. That one had been hanging about you — well done, truly.`;
  const waiting = unfinishedDeeds()[0];
  if (waiting) return `${quoted(waiting.text)} was left on the board, wasn’t it? No shame in that. Carry it, or cut it smaller.`;
  const stuck = deeds.find((d) => !d.completed && d.missed >= 2);
  if (stuck) return `${quoted(stuck.text)} again? It has followed you a while. Make it small enough to start before supper.`;
  const again = deeds.find((d) => !d.completed && d.missed);
  if (again) return again.plan ? `${quoted(again.text)} is back, I see — ${clip(again.plan, 30)}, you said. I’ll hold you to it.` : `${quoted(again.text)} is back on the board, I see. Good — it gets a second day. When will you do it?`;
  return null;
}

// A word of advice, by how his day stands: the first of these that holds.
// now: { hour, wounded, lit, cartCloses } from main.js. (Never the streak: the fire may
// be named, the count of days may not.)
function advice(now, noticed = false) {
  const deeds = dailyDeeds();
  if (now.wounded) return 'You’re hurt — I can see it from here. A loaf from the chest by your cot will heal you, or a sleep on the cot itself.';
  if (unfinishedDeeds().length && !noticed) return 'Yesterday’s work is still waiting at the board, I bet. Carry it, cut it smaller, or let it go — but do choose.';
  const planned = deeds.find((d) => !d.completed && d.plan);
  if (planned && !deeds.some((d) => d.completed)) return `You told the board “${planned.plan}” for one of yours. Hold to that — and mark it done after.`;
  if (deeds.length && !deeds.some((d) => d.completed)) return 'There’s a deed of yours on the board, still waiting. Go and do it — then mark it done, and watch your fire catch.';
  if (!deeds.length) return 'Been to the board by the path today? Write up one thing you mean to do. A day asked nothing gives nothing back.';
  if (now.hour >= 21 || now.hour < 1) return 'It’s late, and tomorrow is long. Off to your cot — be up before dawn, and the whole day goes easier.';
  if (now.hour < 4) return 'It’s very late. Off to your cot — there’s little enough of the night left to sleep in.';
  if (farmStanding() === 'stranger' && !folkMet('farmer')) return `${CONFIG.folk.farmer.name} the farmer wants a hand on his wheat field, out past the granary. He teaches the work, and he pays. Go and ask him.`;
  if (farmStanding() === 'hand' && farmJob()) return `${CONFIG.folk.farmer.name}’s wheat field wants you today, out past the granary. A day’s work, a day’s coin — all it asks is that you show up.`;
  if (now.cartCloses) return 'The peddler packs up soon. If you want her bread, go now — and buy what you came for, not what she’s selling.';
  return 'From what I see across the green, you’re doing well enough. Keep it up — and come by when you want company.';
}

// A friend's visit: her greeting, and then what he asks until he takes his leave.
export async function visit(t, { at, now }) {
  const her = F.name;
  const him = heroName() || 'neighbor';
  let line = greeting(now.hour, at, him, now.lit);
  // what she has noticed of his deeds, once a day: said after her greeting
  const seen = noticedToday(ID) ? null : notice();
  if (seen) {
    await t.say(her, line);
    markNoticed(ID);
    line = seen;
  }
  const asked = new Set();
  for (;;) {
    const asks = [
      !asked.has('work') && { id: 'work', text: 'What are you making?' },
      !asked.has('help') && { id: 'help', text: 'I could use some advice.' },
      !asked.has('story') && { id: 'story', text: 'How did you come by this house?' },
      canChat(ID) && { id: 'chat', text: 'Talk about something else…' }, // (free talk: src/ai/voices.js, through the game's server)
      { id: 'bye', text: `Goodbye, ${her}.` },
    ].filter(Boolean);
    const pick = asks[await t.say(her, line, { replies: asks.map((a) => a.text) })];
    if (pick.id === 'bye') return;
    if (pick.id === 'chat') {
      line = await chat(t, ID, { at, now });
      continue;
    }
    asked.add(pick.id);
    if (pick.id === 'work') {
      for (const said of HER_WORK.slice(0, -1)) await t.say(her, said);
      line = HER_WORK.at(-1);
    } else if (pick.id === 'story') {
      for (const said of HER_STORY.slice(0, -1)) await t.say(her, said);
      line = HER_STORY.at(-1);
    } else {
      line = advice(now, !!seen);
    }
  }
}

// her word after him as he goes
export const parting = (hour) => {
  const him = heroName() || 'neighbor';
  if (hour >= 21 || hour < 5) return `Sleep well, ${him} — and bar your door.`;
  return hour >= 17 ? `Good night, ${him}. Mind your step across the green.` : `Take care, ${him}.`;
};

// ---------- the narrator's part (toasts: plain modern English, as every line is) ----------

export const STRANGER_SEEN = 'A woman sits sewing at the house with the dyed yarn under its eaves.'; // a word at a load, until they have met
// he comes near her bench, a friend
export const looksUp = (hour, lit) =>
  lit ? `${F.name} looks up from her seam by the small flame, and lifts a hand.` : hour >= 17 ? `${F.name} holds her needle up to the last of the light, and nods to you.` : `${F.name} looks up from her sewing, and smiles.`;
// he turned away before he had named himself
export const turnsBack = (at) => (at === 'door' ? 'The woman draws her door to.' : at === 'afoot' ? 'The woman goes on her way.' : 'The woman bends to her sewing again.');
export const named = () => `You are known in ${CONFIG.realm.village} as ${heroName()}.`;
export const befriended = () => `You have a friend in ${CONFIG.realm.village}: ${F.name}, of the flax garth.`;
