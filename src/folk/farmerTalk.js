import { CONFIG } from '../state/config.js';
import { chat, canChat } from './chat.js';
import {
  getState, heroName, meetFolk, folkMet, dailyDeeds, unfinishedDeeds,
  farmJob, farmStage, farmStanding, hireFarmHand, farmLessonDue, teachFarmRule, farmTaught, farmWarnings, answerFarmCall,
  farmFired, farmAskBack, farmTerms, canSetFarmTerms, setFarmTerms, farmShare,
} from '../state/state.js';
import { FARMING_JOBS, JOB_WORDS, RULES, rulesOf } from '../state/farming.js';

// What Roger the farmer says (The Farmer's Hand, 2026-12-12): the first
// meeting, the taking-on of a hand, the lessons, a visit after — and the words
// round THE CALL, which the hand makes at the field before a job is begun
// (theCall: main.js runs it at the ridge, with Roger wherever he is). Each is
// a script for the speech box (ui/talk.js); main.js stages the talk around it.
// WHAT he teaches — the rules of the farming year, their lessons, their cases —
// is src/state/farming.js; this file is the man round them.
//
// He is older, gruff, and says a thing once: which is the whole of how he
// keeps a hand. A rule broken once he puts right and warns of; the same rule
// broken again and the hand is off his field. He was the village's thatcher
// until 2026-12-12 (his sayings were a roof's then; they are a field's now).
//
// What a talk SETTLES — a hand taken on, a lesson taught, a call answered, a
// place given back — is settled before the line that tells of it is said: a
// talk left under that line (Esc) has still done it.
//
// His speech is plain "you", plain modern English, American spelling (but
// "plough", as the game spells it). Nothing here names a year, a century or a
// country, nor anything he could not have. A line of his is kept to about 118
// letters (two rows of the box) whatever the hand's name.

const T = CONFIG.folk.farmer;
const FARM = CONFIG.farm;
const STRANGER = 'The farmer'; // what the box calls him until he has given his name
const ID = 'farmer';
const dark = (hour) => hour >= 19 || hour < 5;
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const days = (n) => (n === 1 ? 'a day' : `${n} days`);
const list = (words) => (words.length <= 1 ? words.join('') : `${words.slice(0, -1).join(', ')} and ${words.at(-1)}`);
const NUMBER = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
const count = (n) => NUMBER[n] ?? String(n);

// His first words to a stranger, by how he is found: 'work' (at the fence, or about his yard), 'rest' (on his
// bench), 'afoot', or 'door' (come to a knock). He calls to no one: these open the introduction.
export const firstWords = (at, hour = 12) => ({
  who: STRANGER,
  text:
    at === 'door'
      ? dark(hour)
        ? 'Who’s knocking at this hour? — Hm. You’ll be the one who took the old hovel by the green.'
        : 'Yes? — Hm. You’ll be the one who took the old hovel by the green.'
      : 'Hm. You’ll be the one who took the old hovel by the green, I’d say.',
  aside: at === 'door' ? 'The door opens.' : at === 'rest' ? 'He looks up from the peg he is whittling.' : 'He looks you over slowly, the way he would look over a field.',
});

// ---------- the taking-on ----------

// He offers the work, and the terms: yes makes him a hand (and goes straight on to the day's work).
// Returns true if he was taken on.
async function takeOn(t, name) {
  await t.say(name, 'Then hear the terms, because I say a thing once.');
  await t.say(name, `${cap(count(FARM.wage))} coins for a day’s work done, ${count(FARM.harvestPay)} when the wheat comes in. One job a day: the field sets the pace, not us.`);
  await t.say(name, 'I show you each job before you touch it. After that the thinking is yours: look at the field, and say what it needs.');
  const yes = await t.say(name, 'Get it wrong, and I put it right and tell you why. Once. Make the same mistake twice, and you’re off my field.', {
    replies: ['Fair enough. I’m your hand.', 'Let me think about it.'],
  });
  if (yes !== 0) {
    await t.say(name, 'Think, then. The field isn’t going anywhere. Neither am I.');
    return false;
  }
  hireFarmHand(); // (before the line that tells of it)
  await t.say(name, 'Good. Then you’re my hand, and I’m the one who pays you. Not the miller: he only grinds what we grow.');
  return true;
}

// ---------- the day's work, and the lessons ----------

// what the field is waiting on, once today's work on it is over (by the job that comes next)
const WAITS = {
  till: 'The sheaves are drying on the stubble. Nothing to do today but let the wind work. Come tomorrow.',
  sow: 'The ground’s turned. Let it settle a night, and we sow tomorrow.',
  tend: 'The seed’s in and covered. It wants a night in the ground before you look at it again.',
  reap: 'The weeding’s done. You can’t hurry wheat, so don’t stand there watching it. Come tomorrow.',
};

// One rule taught: his lines for it, the rule his to keep as the last of them begins.
async function teach(t, name, rule) {
  for (const line of rule.lesson.slice(0, -1)) await t.say(name, line);
  teachFarmRule(rule.id); // (taught, before the last line is said: a talk left under it has still heard the rule)
  await t.say(name, rule.lesson.at(-1));
}

// "What's the work today?" — the lesson, if one is owed before the job; else what the job is, or what the field
// is waiting on. Returns his last line (the menu's).
async function todaysWork(t, name) {
  const f = getState().farm;
  const job = farmJob();
  // (a day the field was left: rightly, on his own call — or sent home off it, the rule broken)
  if (!job && f.rested) return f.call?.result === 'right' ? 'You left the field alone today, and you were right to. That was the day’s work. Look at it again tomorrow.' : 'Not today. I’m still putting right what you did to it. Come back tomorrow, and look before you touch.';
  if (!job) return WAITS[farmStage()];
  const J = JOB_WORDS[job];
  const rule = farmLessonDue();
  if (rule) {
    const first = rulesOf(job)[0] === rule;
    await t.say(name, first ? `Today the field wants ${J.name}. You’ve not done that for me yet, so listen before you touch anything.` : `${cap(J.name)} again. You know some of it. Here is the next thing, and it matters as much as the last.`);
    await teach(t, name, rule);
    return 'That’s the rule. Now go and look at the field, and tell it what it needs. I’ll be watching.';
  }
  if (f.done.length || Object.keys(f.part).length) return `The ${J.name} is begun and not finished. Finish it: ${count(FARM.rows - f.done.length)} ridges to go.`;
  return `${cap(J.name)}. You’ve been taught. Go and look at the field before you lift a tool, and tell it what it needs today.`;
}

// "Teach me again…": a job is chosen, and every rule of it he has been taught is said over.
async function teachAgain(t, name) {
  const taught = farmTaught();
  if (!taught.length) return 'I’ve taught you nothing yet. Ask me what the work is today.';
  const jobs = FARMING_JOBS.filter((j) => taught.some((r) => r.job === j));
  const pick = await t.say(name, 'Which part of it? I’d rather say a thing twice than mend it twice.', {
    replies: [...jobs.map((j) => `About ${JOB_WORDS[j].the}.`), 'Never mind.'],
  });
  if (pick >= jobs.length) return 'Then get on.';
  const rules = taught.filter((r) => r.job === jobs[pick]);
  for (const [i, rule] of rules.entries()) {
    const lines = i === rules.length - 1 ? rule.lesson.slice(0, -1) : rule.lesson;
    for (const [k, line] of lines.entries()) await t.say(name, line, k === 0 ? { aside: rule.name } : {});
  }
  return rules.at(-1).lesson.at(-1);
}

// "How do I stand with you?" — his harvests, his warnings, his terms.
async function standing(t, name) {
  const f = getState().farm;
  const crops = f.crops ?? 0;
  await t.say(name, crops ? `You’ve brought in ${count(crops)} harvest${crops === 1 ? '' : 's'} with me, and I’ve taught you ${count(farmTaught().length)} of the ${count(RULES.length)} things I know.` : `No harvest in yet. I’ve taught you ${count(farmTaught().length)} of the ${count(RULES.length)} things I know. Ask me again when you’ve seen a year round.`);
  const warned = farmWarnings();
  if (!warned.length) await t.say(name, 'I’ve had no cause to warn you about anything. Keep it so.');
  else {
    // (his warnings, a line's worth at a time: a careless hand may have a dozen)
    const rows = [];
    for (const r of warned) {
      if (rows.length && `${rows.at(-1).join(', ')}, ${r.mistake}`.length <= 72) rows.at(-1).push(r.mistake);
      else rows.push([r.mistake]);
    }
    for (const [i, row] of rows.entries()) await t.say(name, `${i ? 'And about' : 'I’ve warned you about'} ${list(row)}.`);
    await t.say(name, 'Once each. There is no second warning for any of them.');
  }
  return farmTerms() === 'share'
    ? `You’re working this crop for a share. As it stands, that’s ${farmShare()} coins at harvest.`
    : `You’re on the day wage: ${count(FARM.wage)} coins a working day, ${count(FARM.harvestPay)} at harvest.`;
}

// "About my pay…": the wage or a share of the crop, struck before a crop's first furrow.
async function aboutPay(t, name) {
  const S = FARM.share;
  await t.say(name, `Two ways I pay a hand. The wage: ${count(FARM.wage)} coins each working day, ${count(FARM.harvestPay)} at harvest. Good crop or bad.`);
  await t.say(name, `Or a share: nothing by the day, and ${S.full} coins when the wheat is in. Less ${S.perSlip} for each mistake I had to mend on it.`);
  if (!canSetFarmTerms()) {
    return farmTerms() === 'share' ? 'We shook on a share for this crop, and it stands till the wheat is in. Ask me again on the stubble.' : 'This crop is on the wage, and that stands till the wheat is in. Ask me again when the field’s in stubble.';
  }
  const pick = await t.say(name, 'The wage is safe. A share pays a man who knows his work and costs one who doesn’t. Choose before the first furrow.', {
    replies: ['The day wage.', 'A share of the crop.', 'Leave it as it is.'],
  });
  if (pick === 2 || pick === undefined) return farmTerms() === 'share' ? 'A share it stays.' : 'The wage it stays.';
  setFarmTerms(pick === 1 ? 'share' : 'wage');
  return pick === 1 ? 'A share, then. Now every mistake comes out of your own purse. That sharpens a man.' : 'The wage. Steady coin. Nothing wrong with steady.';
}

// Turned off the field, he asks for his place back.
async function askBack(t, name) {
  const fired = farmFired();
  if (!fired) return 'You’re my hand already. Get on.';
  if (fired.daysLeft > 0) return `Not yet. I’m still mending what you did. Ask me in ${days(fired.daysLeft)}.`;
  const rule = fired.rule;
  farmAskBack(); // (before the line that tells of it)
  await t.say(name, 'Hm. I’ve done your work and my own since you went, and I’m too old for both.');
  await t.say(name, 'I’ll take you back. But hear me: every warning I gave you stands. All of them. The slate isn’t clean.');
  if (rule) {
    await t.say(name, `And the thing you broke twice: ${rule.name.charAt(0).toLowerCase()}${rule.name.slice(1)}. I’ll say it once more, and then never again.`);
    for (const line of rule.lesson) await t.say(name, line);
  }
  return 'That’s all of it. You’re my hand again. Don’t make me sorry.';
}

// ---------- the first meeting ----------

// at: how he was found. He asks no name: the man tells his own, if he has one (Mabel is the one who asks it).
export async function introduce(t, { at, now }) {
  const name = T.name;
  const first = firstWords(at, now.hour);
  await t.say(first.who, first.text, { aside: first.aside, replies: [at === 'door' ? 'I am. Forgive the knock — you’d be the farmer?' : 'I am. And you’d be the farmer. Is that your wheat?'] });
  const hero = heroName();
  await t.say(name, `Every ridge of it. ${name}. My father farmed this field, and his father before him, and now it has me.`, {
    replies: [hero ? `Good to meet you, ${name}. I’m ${hero}.` : `Good to meet you, ${name}.`],
  });
  if (hero) {
    await t.say(name, folkMet('flaxwife') ? `${hero}. ${CONFIG.folk.flaxwife.name}’s spoken of you. She’s a fair judge of people. I’ll take her word for you.` : `${hero}. Well. I’ll remember it.`);
  }
  meetFolk(ID, `Met ${name}, the farmer by the wheat field`);
  await t.say(name, 'I’ll tell you what I tell everyone. A field doesn’t care what you meant to do. Only what you did, and when.');
  if (farmStanding() !== 'stranger') {
    // (a save that worked the field before he was its farmer: he knows the hand already)
    await t.say(name, 'Come by when you like. I’m at the fence most of the day, and on my bench in the evening.', { replies: [`Goodbye, ${name}.`] });
    return;
  }
  const want = await t.say(name, `I could use a hand, if it comes with a head. ${cap(count(FARM.wage))} coins a day, ${count(FARM.harvestPay)} at harvest. I’d teach you the work.`, {
    replies: ['I’d be glad of the work.', `Not just now. Goodbye, ${name}.`],
  });
  if (want !== 0) return;
  if (!(await takeOn(t, name))) return;
  const line = await todaysWork(t, name);
  await t.say(name, line, { replies: [`Goodbye, ${name}.`] });
}

// ---------- after they have met ----------

function greeting(hour, at, him) {
  const Him = cap(him);
  const stand = farmStanding();
  if (stand === 'fired') return at === 'door' ? `You. At my door. I’ve no work for you, ${him}. You know why.` : `You. I’ve no work for you, ${him}. You know why.`;
  if (at === 'door') return dark(hour) ? `Who’s — oh. It’s you, ${him}. It’s late, and I was in bed. What is it?` : `${Him}. Come to my door, have you? What is it?`;
  if (at === 'afoot') return `${Him}. I’m between one job and the next. Go on.`;
  if (at === 'rest') return hour >= 17 || hour < 5 ? `Evening, ${him}. Sit on the ground if you like. It’s free.` : `${Him}. A man can sit down at noon. What is it?`;
  return stand === 'hand' ? `${Him}. Come to work, or come to talk?` : `${Him}. Looking at my wheat, are you? Look all you like.`;
}

// the saying for a day with nothing in particular to say: one a day, by the day
const SAYINGS = [
  'Measure a job by what’s done, not by what’s left. What’s left always looks bigger from the gate.',
  'Rain comes whether you’re ready or not. So be a little readier each day. That’s all farming is.',
  'A crooked furrow gets ploughed twice. Better slow and straight than quick and over again.',
  'Every loaf in this village began as one handful of seed, thrown by somebody who turned up.',
  'You won’t feel any taller for a day’s work. You’ll feel it at harvest, when the barn is full.',
  'A man who waits for perfect weather never sows anything. Read the day you’ve got, and use it.',
];

// A word of advice, by how his day stands: the first of these that holds.
// now: { hour, wounded } from main.js. (Never the streak's count.)
function advice(now) {
  const deeds = dailyDeeds();
  if (now.wounded) return 'You’re hurt, lad. See to that first. Nobody ploughs with a lame ox.';
  if (unfinishedDeeds().length) return 'You’ve a job left from yesterday. Too big, was it? Then cut it in two. Nobody ploughs a field in one furrow.';
  if (deeds.length && !deeds.some((d) => d.completed)) return 'There’s a deed in your journal, waiting. Don’t stand looking at the whole field. Plough the first furrow.';
  if (!deeds.length) return 'Nothing in your journal today? Write one thing down. Just the one. One ridge sown is still a ridge sown.';
  if (now.hour >= 21 || now.hour < 4) return 'It’s late. Go to your cot. A tired man sows crooked, and the field remembers it all year.';
  if (farmStanding() === 'hand' && farmJob()) return 'My field wants working, and you’re my hand. A ridge at a time. There’s no other way a field gets done.';
  const day = Math.floor(new Date(getState().createdAt).getTime() / 86400000) + getState().daysPlayed;
  return SAYINGS[day % SAYINGS.length];
}

// A visit: his greeting, then what he is asked until the man takes his leave.
export async function visit(t, { at, now }) {
  const name = T.name;
  const him = heroName() || 'neighbor';
  let line = greeting(now.hour, at, him);
  const asked = new Set();
  for (;;) {
    const stand = farmStanding();
    const asks = [
      stand === 'stranger' && !asked.has('hire') && { id: 'hire', text: 'I’m looking for work.' },
      stand === 'fired' && { id: 'back', text: 'Will you take me back?' },
      stand === 'hand' && !asked.has('work') && { id: 'work', text: 'What’s the work today?' },
      stand === 'hand' && farmTaught().length > 0 && { id: 'again', text: 'Teach me again…' },
      stand === 'hand' && !asked.has('stand') && { id: 'stand', text: 'How do I stand with you?' },
      stand === 'hand' && !asked.has('pay') && { id: 'pay', text: 'About my pay…' },
      !asked.has('help') && { id: 'help', text: 'Any advice for me?' },
      canChat(ID) && { id: 'chat', text: 'Talk about something else…' }, // (free talk: src/ai/voices.js, through the game's server)
      { id: 'bye', text: `Goodbye, ${name}.` },
    ].filter(Boolean);
    const pick = asks[await t.say(name, line, { replies: asks.map((a) => a.text) })];
    if (pick.id === 'bye') return;
    if (pick.id === 'chat') {
      line = await chat(t, ID, { at, now });
      continue;
    }
    if (pick.id !== 'back' && pick.id !== 'again') asked.add(pick.id);
    if (pick.id === 'hire') {
      await t.say(name, 'Are you, now. I could use a pair of hands on that field, if they come with a head.');
      line = (await takeOn(t, name)) ? await todaysWork(t, name) : 'Was there something else?';
    } else if (pick.id === 'work') line = await todaysWork(t, name);
    else if (pick.id === 'again') line = await teachAgain(t, name);
    else if (pick.id === 'stand') line = await standing(t, name);
    else if (pick.id === 'pay') line = await aboutPay(t, name);
    else if (pick.id === 'back') line = await askBack(t, name);
    else line = advice(now);
  }
}

// ---------- the call, at the field ----------

// Before a job is begun the hand looks at the field and says what he will do. The script: what he finds (the
// narrator), his answer, and Roger's word on it — who has been watching from `from`: 'near' (out of doors,
// at the fence or about his yard) or 'house' (within, or at his door). Returns { go }: true if the work is
// to begin now (false: the field is left today, he was sent home, or he is off the field).
// What his answer comes to is settled (state.js answerFarmCall) the moment it is given.
export async function theCall(t, call, { from = 'near' } = {}) {
  const name = T.name;
  const { rule, kase } = call;
  for (const sign of kase.signs.slice(0, -1)) await t.say('', sign, { narrate: true });
  const pick = await t.say('', kase.signs.at(-1), { narrate: true, replies: kase.options.map((o) => o.say), hint: 'What will you do?' });
  const out = answerFarmCall(pick);
  if (!out) return { go: false };
  const watching = from === 'house' ? `A shutter bangs open at the farmhouse. ${name} has been watching.` : `${name} has been watching from the fence.`;
  if (out.result === 'right') {
    for (const [i, line] of kase.right.entries()) await t.say(name, line, i === 0 ? { aside: watching } : {});
    if (out.rest) await t.say(name, out.coins ? `Here’s your day’s wage all the same. Knowing when to keep off a field is the work. (+${out.coins}c)` : 'No wage on a share, mind. But a field left alone on the right day is coin at harvest.');
    return { go: !out.rest };
  }
  if (out.result === 'meh') {
    for (const [i, line] of (kase.meh ?? []).entries()) await t.say(name, line, i === 0 ? { aside: watching } : {});
    return { go: true };
  }
  // the rule broken: he puts it right — and warns him, or turns him off
  const begun = from === 'house' ? 'You have hardly begun when a shutter bangs open at the farmhouse.' : `You have hardly begun when ${name} shouts from the fence.`;
  for (const [i, line] of rule.fix.entries()) await t.say(name, line, { emotion: 'angry', aside: i === 0 ? begun : '' });
  if (out.result === 'fired') {
    await t.say(name, `I warned you about ${rule.mistake}. Once. I told you there’d be no second time.`);
    await t.say(name, `You’re off my field. Go on. If you still want the work in ${days(FARM.firedDays)}, come and ask me. Not before.`);
    return { go: false };
  }
  await t.say(name, `That’s your one warning for ${rule.mistake}. Do it again and you’re off my field.`);
  if (out.rest) {
    await t.say(name, 'Now go home. There’s no work on this field today, and no wage for it either. Come back tomorrow.');
    return { go: false };
  }
  await t.say(name, 'Now do it the right way. Go on. I’m watching.');
  return { go: true };
}

// his word after him as he goes
export const parting = (hour, at) => {
  if (farmStanding() === 'fired') return 'Go on.';
  if (hour >= 21 || hour < 5) return 'Good night. Bar your door against the damp.';
  if (at === 'work') return 'Right. The wheat won’t watch itself.';
  return hour >= 17 ? 'Evening, then. Mind the lane in the dark.' : 'Go on, then.';
};

// ---------- the narrator's part (toasts: plain modern English, as every line is) ----------

export const STRANGER_SEEN = 'A man in a straw hat leans on the fence of the wheat field, out past the granary.'; // a word at a load, until they have met
export const looks = (stance) => (stance === 'rest' ? `${T.name} looks up from his whittling, and grunts a greeting.` : `${T.name} looks round from his work, and lifts a hand.`);
export const turnsBack = (at) => (at === 'door' ? 'The farmer shuts his door.' : at === 'rest' ? 'The farmer goes back to his whittling.' : 'The farmer turns back to his work.');
export const named = () => `You are known in ${CONFIG.realm.village} as ${heroName()}.`;
export const befriended = () => `You have a friend in ${CONFIG.realm.village}: ${T.name}, the farmer by the wheat field.`;

// What the field says to a man who presses E at a ridge and may not work it (main.js): he is no hand of
// Roger's, is turned off, or is owed a lesson first. `where`: how Roger is to be found ('out' | 'in').
export const notHired = (where) => (where === 'in' ? `This is ${T.name} the farmer’s wheat. Knock at the farmhouse by the gate and ask him for work.` : `This is ${T.name} the farmer’s wheat. Ask him for work before you touch it.`);
export const turnedOff = () => {
  const fired = farmFired();
  if (!fired) return '';
  return fired.daysLeft > 0 ? `${T.name} has turned you off his field. He won’t hear of taking you back for ${days(fired.daysLeft)} yet.` : `${T.name} has turned you off his field. Ask him to take you back.`;
};
export const lessonFirst = (job, where) => `${T.name} hasn’t shown you ${JOB_WORDS[job].the} yet. ${where === 'in' ? 'Knock at the farmhouse' : 'Talk to him'} before you begin.`;
// once today's work on the field is over: what it is waiting on (the job that comes next)
export const fieldWaits = () => {
  const f = getState().farm;
  if (f.rested && f.call?.result === 'right') return 'You left the field alone today, and rightly. Look at it again tomorrow.';
  if (f.rested) return 'There is no more work on the field today. Come back tomorrow.';
  return { till: 'The sheaves are drying. The field rests until tomorrow.', sow: 'The turned earth needs to settle. Sow it tomorrow.', tend: 'The seed is resting in the ground. Come back tomorrow.', reap: 'The shoots are clean of weeds. Wheat can’t be hurried — come back tomorrow.' }[farmStage()];
};
// the day's pay, told as the last ridge is finished
export const paid = (job, coins, terms) => {
  const done = { till: 'The field is tilled.', sow: 'The seed is in the ground.', tend: 'The shoots are clear of weeds.', reap: 'The wheat is in.' }[job];
  if (terms === 'share') return job === 'reap' ? `${done} ${T.name} counts out your share of the crop. (+${coins}c)` : `${done} No wage today: your share comes at harvest.`;
  return job === 'reap' ? `${done} ${T.name} pays you for the harvest. (+${coins}c)` : `${done} ${T.name} pays you a day’s wage. (+${coins}c)`;
};
