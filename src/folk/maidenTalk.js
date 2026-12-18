import { CONFIG } from '../state/config.js';
import {
  getState,
  heroName,
  meetFolk,
  folkMet,
  dailyDeeds,
  courtOf,
  noteCourtVisit,
  courtKindWord,
  courtWalkReady,
  walkOut,
  courtAskReady,
  betroth,
  weddingDue,
  sweetheart,
  wifeId,
} from '../state/state.js';
import { todayStr } from '../state/dates.js';
import { chat, canChat } from './chat.js';

// What the two young women say: Isabel, the weaver's daughter, and Beatrice,
// the chandler's daughter (src/folk/maiden.js). Each export is a script for the
// speech box (ui/talk.js), or a line for a toast; main.js stages the talk.
//
// Bonds & Bloodline lives here, and is never told anywhere else. A friend's
// visit has a kind word among its replies, worded afresh each day — the sort
// of thing a man says to a girl he likes. Early on she laughs it off; once he
// has come by on enough days (CONFIG.bonds.fond) it lands. After that she will
// walk out with him — once he has kept some days since (deeds done: a girl
// notices a man who keeps his word) — and after enough walks and days kept,
// a question may be asked, and answered. Then a wedding (main.js), and she
// comes home with him (wife.js, wifeTalk.js). Nothing of it pays or takes
// anything. Her refusals are kind, and say only what a girl would say.
//
// Plain modern American English, as every line in the game; a line within the
// box's two rows (about 118 letters, with a name of 20). No year, century or
// country. She never asks his name (only Mabel does): he tells it her.

const clip = (text, n = 34) => (text.length > n ? `${text.slice(0, n - 1).trimEnd()}…` : text);
const dayNo = () => {
  const d = new Date();
  return (d.getFullYear() * 12 + d.getMonth()) * 31 + d.getDate();
};
const pick = (list, salt = 0) => list[(dayNo() + salt) % list.length];
const dark = (hour) => hour >= 19 || hour < 5;
const hello = (hour) => (hour < 11 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening');
const otherName = (id) => {
  const other = wifeId() ?? sweetheart();
  return other && other !== id ? CONFIG.folk[other].name : '';
};
const doneToday = () => dailyDeeds().filter((q) => q.completed);

// ---------- each of them ----------

const ISABEL = CONFIG.folk.weaver;
const BEATRICE = CONFIG.folk.chandler;

const MAIDENS = {
  weaver: {
    F: ISABEL,
    stranger: 'A young woman',
    first: (at, hour) => ({
      text: at === 'door' ? `${dark(hour) ? 'Who’s knocking this late —' : 'Yes? —'} oh. You’re the one who took the hovel by the fire.` : 'Mind the thread! — oh. You’re the one who took the hovel by the fire, aren’t you?',
      aside: at === 'door' ? 'The door opens on a girl with a spindle still in her hand.' : at === 'afoot' ? 'A girl with a distaff under her arm stops in the path.' : 'A girl spinning at the weaver’s door looks round, the spindle still turning.',
    }),
    meetReply: 'That’s me.',
    name: () => `I’m ${ISABEL.name}. My father is ${ISABEL.father}, the weaver — that clatter inside is his loom.`,
    named: (known) => `${known}. I’ll remember that. I don’t forget much.`,
    introEnd: [
      ['I spin his yarn all day, standing here like a heron on one leg.', 'Must be dull.'],
      ['Dull? It’s deadly. So stop and talk to me when you pass. The spindle never talks back.', 'I will.'],
    ],
    work: [
      'Yarn for Father’s loom. He weaves it faster than I can spin it, and tells me so.',
      'Wool, again. Next week, linen, which is worse — it fights you all the way.',
      'This is for a cloak for the reeve. Don’t tell him it’s the second-best wool.',
      'Spinning, and counting the people who walk past without stopping. You’re the first today.',
      'The same as yesterday. Ask me again tomorrow — maybe I’ll have run off by then.',
    ],
    storyAsk: 'Have you ever been away from here?',
    story: [
      `Once, to the fair at ${CONFIG.realm.city}, when I was ten. I got lost and found a man selling sugar. Best day of my life.`,
      'I want to see the sea at Saltmouth, before I’m old. Just once. Father says it’s only water.',
      'I don’t believe him. Nothing that big is only anything.',
    ],
    kind: ['That blue suits you.', 'I came this way just to see you.', 'You’re the best part of my walk.', 'You have a great laugh.', 'I like talking with you.'],
    early: [
      'Do you say that to every girl with a spindle, or only me?',
      'Ha! Flattery doesn’t spin yarn. Try again tomorrow.',
      'Careful — Father can hear through that door, and he has opinions.',
    ],
    took: [
      { line: '…Did you, now.', aside: 'The spindle stops. For once, she has nothing quick to say.' },
      { line: 'Then you’d better keep coming this way, hadn’t you?' },
    ],
    again: ['I know. Say it again anyway.', 'You’ll turn my head, and then who’ll spin?', 'Stop it. No — don’t stop.', 'Hush. The lane has ears.'],
    otherSweet: (name) => `Shouldn’t you be saying that to ${name}?`,
    otherWed: (name) => `${name} is a lucky woman. Go home and tell her so.`,
    walkAsk: 'Walk with me a while?',
    walkUndone: 'Have you done what you set out to do today? Do that first. Then come back and ask me.',
    walkSoon: ['Not today — Father wants this yarn by dark. Ask me another day.', 'Ask me again in a few days. I like being asked twice.', 'Not yet. I’m still deciding whether you’re worth the shoe leather.'],
    walkToday: 'We already walked today. Greedy.',
    walkYes: 'Let me put this down. Father! I’m going out!',
    out: 'You walk out together past the last of the houses, to where the lane gives out into meadow.',
    back: 'The light’s going. Walk me back to my door?',
    home: 'She takes up her spindle again at the door, and doesn’t quite manage to stop smiling.',
    asks: 'There’s something I want to ask you.',
    askSoon: ['Whatever it is, ask me when you’re sure of it. A few more good days, and I’ll know you are.', 'Not yet. Ask me again when you’ve kept a few more of your days.'],
    askGo: 'Go on, then. I’m listening.',
    yes: [
      { line: 'Yes. Yes — of course, yes.', aside: 'The spindle drops and rolls off down the path, and she lets it.' },
      { line: `Give me three days. I’ll tell Father, and finish a dress, and you’ll find us all on the green.` },
    ],
    waiting: (n) => (n === 1 ? 'Tomorrow! Father’s been to the alewife twice already.' : `${n} more days. Father keeps pretending he isn’t pleased.`),
    weddingDay: 'It’s today. Everyone’s waiting on the green. Are you ready?',
    weddingLater: 'Don’t take too long. Mabel has already cried twice.',
  },
  chandler: {
    F: BEATRICE,
    stranger: 'A young woman',
    first: (at, hour) => ({
      text: at === 'door' ? `${dark(hour) ? 'It’s late for candles —' : 'If it’s candles, Father’s inside —'} oh. You’re from the hovel by the fire.` : 'You’re the one in the hovel by the fire, aren’t you? I’ve seen your light.',
      aside: at === 'door' ? 'A dark-haired girl opens the door, a peeled rush in her fingers.' : at === 'afoot' ? 'A dark-haired girl with a bundle of rushes stops on her way.' : 'A dark-haired girl peeling rushes on a low bench looks up.',
    }),
    meetReply: 'That’s me.',
    name: () => `I’m ${BEATRICE.name}. My father’s ${BEATRICE.father}, the chandler — if your rushlight burns well, thank him.`,
    named: (known) => `${known}. Good. Now I can stop calling you “the hovel.”`,
    introEnd: [
      ['Peel a rush, dry it, dip it in fat, and it burns half the night for next to nothing. That’s our whole trade.', 'Clever.'],
      ['Stop and sit when you’re passing. Not on the bench, though — it’s full of rushes.', 'I will.'],
    ],
    work: [
      'Peeling rushes. You leave one strip of green to hold the pith together. That’s the whole secret.',
      'These dry by the end of the week. Then Father dips them, and the whole house smells of mutton fat.',
      'Rushes for the alewife. She burns three a night and swears she burns one.',
      'The same as always. My hands know it so well my head can go wherever it likes.',
      'Counting. Forty peeled, about a thousand to go.',
    ],
    storyAsk: 'What do you think about, out here?',
    story: [
      'The stars, mostly. My mother knew all their names. She died when I was small, and I forgot most of them.',
      'Hob the shepherd knows them too. I’m learning them back, one a night.',
      'That one, low in the east after dark — that’s the one she liked. I still look for it first.',
    ],
    kind: ['That flower crown suits you.', 'I walked the long way just to pass by here.', 'I like talking with you.', 'You have a nice laugh.', 'I was hoping you’d be out today.'],
    early: [
      'That’s a kind thing to say to someone covered in rush pith.',
      'Hm. Have you been at Alice’s ale this early?',
      'Shh — the whole lane can hear you.',
    ],
    took: [
      { line: 'I was hoping you’d say something like that.', aside: 'She looks down at the rush in her hands, and smiles at it.' },
      { line: 'I wasn’t going to be the one to say it first.' },
    ],
    again: ['You keep saying that. Don’t stop.', 'I know. I like hearing it anyway.', 'Careful — I’ll start to believe you.', 'You’re making me drop rushes.'],
    otherSweet: (name) => `Isn’t that something you should be saying to ${name}?`,
    otherWed: (name) => `Say that to ${name}. She’s the one who should hear it.`,
    walkAsk: 'Walk with me a while?',
    walkUndone: 'Get your day’s work done first. I’ll still be here after — ask me then.',
    walkSoon: ['Not today. Ask me again, though — I’d like that.', 'Another day. These rushes have to be in before the dew.', 'Not yet. Keep coming by.'],
    walkToday: 'We already walked today. Tomorrow, maybe.',
    walkYes: 'I’d like that. Let me put these in out of the damp.',
    out: 'You walk out together along the lane, the rushes left to dry and the evening coming on.',
    back: 'It’s getting dark. Walk me home?',
    home: 'She sits back down among her rushes, and hums to herself as you go.',
    asks: 'There’s something I want to ask you.',
    askSoon: ['Ask me when you’re sure. A few more good days, and I’ll know you are.', 'Not yet. I want to know you a little longer first.'],
    askGo: 'Go on, then.',
    yes: [
      { line: 'Yes. I was afraid you’d never ask.', aside: 'She puts down the rush she was holding, very carefully, and takes your hand.' },
      { line: `Give me three days. I want to tell Father properly, and borrow Mabel’s good veil. Then the green.` },
    ],
    waiting: (n) => (n === 1 ? 'Tomorrow. Father has dipped a hundred candles for it. A hundred.' : `${n} more days. I keep losing count of my rushes.`),
    weddingDay: 'It’s today. The whole village is on the green. Are you ready?',
    weddingLater: 'Don’t be long. I can’t sit still.',
  },
};

// ---------- the walks: each a little different, and each about his own life ----------

async function walkTalk(t, id, now) {
  const M = MAIDENS[id];
  const her = M.F.name;
  const n = courtOf(id).walks ?? 0; // walks before this one
  const done = doneToday();
  const epic = getState().quests.epic?.text?.trim();
  if (n % 3 === 0) {
    const replies = done.length ? [`I did this: ${clip(done[0].text, 40)}.`, 'Nothing worth telling.'] : ['Not much yet, honestly.'];
    const r = await t.say(her, id === 'weaver' ? 'So what does a man do all day, when he isn’t spinning?' : 'So tell me — what did you do today?', { replies });
    if (done.length && r === 0) await t.say(her, id === 'weaver' ? 'Good. A day with something done in it sleeps better. Father says that. He’s right, sometimes.' : 'That’s not nothing. Most people just talk about doing things.');
    else await t.say(her, id === 'weaver' ? 'Then tomorrow you’ll have something to tell me. I’ll ask, you know.' : 'Then do one thing tomorrow, and tell me about it. Even a small one.');
    await t.say(her, id === 'weaver' ? MAIDENS.weaver.story[1] : 'I like it out here. In the house it’s all tallow smoke and Father humming the same three songs.');
  } else if (n % 3 === 1) {
    const r = await t.say(her, 'Is there something big you’re working toward? Everyone has one thing.', {
      replies: epic ? [`This: ${clip(epic, 46)}.`, 'I’d rather not say yet.'] : ['Not yet.', 'I’m still working that out.'],
    });
    if (epic && r === 0) await t.say(her, id === 'weaver' ? 'Then I want to hear how it goes. Every bit of it, even the boring parts.' : 'Then I hope you get there. I think you might.');
    else await t.say(her, id === 'weaver' ? 'Find one. You have the look of a man who needs something big to aim at.' : 'You’ll find it. People who keep their days usually do.');
    await t.say(her, id === 'weaver' ? 'Mine’s the sea. And maybe a house where I don’t have to listen to a loom all day.' : 'Mine’s small. A house with a good roof, and somebody to show the stars to.');
  } else {
    await t.say(her, id === 'weaver' ? 'You keep your word, you know. I’ve noticed. Most people don’t.' : 'You keep coming back. I like that about you.', {
      aside: 'Somewhere along the lane, her hand has found yours.',
      replies: ['So do you.'],
    });
    await t.say(her, id === 'weaver' ? 'Ha. I just stand in one place all day. That’s easy to keep.' : 'I’m always on that bench. That’s not much of a promise.');
  }
}

// ---------- the scripts ----------

// The first meeting. She never asks his name: if he has one, he tells it her.
export function introduceFor(id) {
  return async function introduce(t, { at, now }) {
    const M = MAIDENS[id];
    const her = M.F.name;
    const known = heroName();
    const first = M.first(at, now.hour);
    await t.say(M.stranger, first.text, { voiceAs: her, aside: first.aside, replies: [M.meetReply] });
    await t.say(her, M.name(), { replies: [known ? `Good to meet you, ${her}. I’m ${known}.` : `Good to meet you, ${her}.`] });
    meetFolk(id, `Met ${her}, the ${id === 'weaver' ? 'weaver' : 'chandler'}’s daughter`);
    noteCourtVisit(id);
    if (known) await t.say(her, M.named(known));
    for (const [line, reply] of M.introEnd) await t.say(her, line, { replies: [reply] });
    return visitFor(id)(t, { at, now, line: id === 'weaver' ? 'Good. Now — was there something you wanted, or did you just come to watch me spin?' : 'Good. Was there something you wanted? Or just being neighborly?' });
  };
}

function greeting(id, hour, at, him) {
  const M = MAIDENS[id];
  const c = courtOf(id);
  if (c.stage === 'betrothed') {
    if (weddingDue(id)) return M.weddingDay;
    const [y, m, d] = c.weddingOn.split('-').map(Number);
    const [ty, tm, td] = todayStr().split('-').map(Number);
    return M.waiting(Math.round((new Date(y, m - 1, d) - new Date(ty, tm - 1, td)) / 86400000));
  }
  const warm = c.stage === 'fond' || c.stage === 'walking';
  const Him = him.charAt(0).toUpperCase() + him.slice(1); // (where his name — or "neighbor" — begins a sentence)
  if (at === 'door') return dark(hour) ? `${Him}? It’s late. ${warm ? 'I don’t mind.' : 'Is something wrong?'}` : `${Him}! ${warm ? 'I was hoping it was you.' : 'Come to see me?'}`;
  if (c.stage === 'walking') return id === 'weaver' ? `There you are, ${him}. I was starting to think you’d found another lane.` : `${Him}. I saved you a corner of the bench.`;
  if (warm) return id === 'weaver' ? `${hello(hour)}, ${him}. You again. Good.` : `${hello(hour)}, ${him}. I was wondering if you’d come by.`;
  if (at === 'afoot') return `Oh — ${hello(hour).toLowerCase()}, ${him}. You caught me between jobs.`;
  return id === 'weaver' ? `${hello(hour)}, ${him}. Mind the thread.` : `${hello(hour)}, ${him}. Mind the rushes.`;
}

// A friend's visit: her greeting, then what he asks or says until he goes.
export function visitFor(id) {
  return async function visit(t, { at, now, line = null }) {
    const M = MAIDENS[id];
    const her = M.F.name;
    const him = heroName() || 'neighbor';
    noteCourtVisit(id);
    line ??= greeting(id, now.hour, at, him);
    let worked = false;
    let told = false;
    let kindSaid = false;
    let walked = false;
    for (;;) {
      const c = courtOf(id);
      // their wedding day: before anything else, she asks if he is ready
      if (weddingDue(id) && now.wedding) {
        const r = await t.say(her, line, { replies: ['I’m ready.', 'Give me a little while.'] });
        if (r === 0) {
          await now.wedding(id);
          return;
        }
        await t.say(her, M.weddingLater);
        return;
      }
      const warm = c.stage === 'fond' || c.stage === 'walking';
      const asks = [
        !worked && { id: 'work', text: 'What are you working on?' },
        !told && { id: 'story', text: M.storyAsk },
        !kindSaid && c.stage !== 'betrothed' && { id: 'kind', text: pick(M.kind, id === 'weaver' ? 0 : 2) },
        !walked && warm && { id: 'walk', text: M.walkAsk },
        c.stage === 'walking' && (c.walks ?? 0) >= CONFIG.bonds.walks && { id: 'ask', text: M.asks },
        canChat(id) && { id: 'chat', text: 'Talk about something else…' },
        { id: 'bye', text: `Goodbye, ${her}.` },
      ].filter(Boolean);
      const choice = asks[await t.say(her, line, { replies: asks.map((a) => a.text) })];
      if (choice.id === 'bye') return;
      if (choice.id === 'work') {
        worked = true;
        line = pick(M.work);
      } else if (choice.id === 'story') {
        told = true;
        for (const said of M.story.slice(0, -1)) await t.say(her, said);
        line = M.story.at(-1);
      } else if (choice.id === 'kind') {
        kindSaid = true;
        const res = courtKindWord(id);
        if (res === 'took') {
          for (const s of M.took.slice(0, -1)) await t.say(her, s.line, { aside: s.aside });
          line = M.took.at(-1).line;
        } else if (res === 'other') {
          line = wifeId() ? M.otherWed(otherName(id)) : M.otherSweet(otherName(id));
        } else line = res === 'early' ? pick(M.early) : pick(M.again, 1);
      } else if (choice.id === 'walk') {
        walked = true;
        const ready = courtWalkReady(id);
        if (ready === 'today') line = M.walkToday;
        else if (ready === 'other') line = M.otherSweet(otherName(id));
        else if (ready === 'soon') line = doneToday().length ? pick(M.walkSoon) : M.walkUndone;
        else {
          await t.say(her, M.walkYes);
          await now.fade?.(true, M.out);
          await walkTalk(t, id, now);
          walkOut(id);
          await t.say(her, M.back, { replies: ['Of course.'] });
          await now.fade?.(false, M.home);
          line = id === 'weaver' ? 'Same time tomorrow? I’m only asking.' : 'Thank you for the walk. I mean it.';
        }
      } else if (choice.id === 'ask') {
        if (courtAskReady(id) === 'soon') {
          line = pick(M.askSoon);
        } else {
          await t.say(her, M.askGo, { replies: [`Will you marry me, ${her}?`] });
          betroth(id);
          await t.say(her, M.yes[0].line, { emotion: 'happy', aside: M.yes[0].aside });
          await t.say(her, M.yes[1].line, { emotion: 'happy' });
          line = id === 'weaver' ? `Three days, ${him}. Don’t you dare change your mind.` : `Three days, ${him}. I’ll be counting them.`;
        }
      } else if (choice.id === 'chat') {
        line = await chat(t, id, { at, now });
      }
    }
  };
}

// ---------- the narrator's part, and her word after him ----------

export function partingFor(id) {
  return (hour) => {
    const him = heroName() || 'neighbor';
    const c = courtOf(id);
    if (c.stage === 'betrothed') return id === 'weaver' ? `Go on, ${him}. Not long now.` : `Good night, ${him}. Not long now.`;
    if (c.stage === 'walking' || c.stage === 'fond') return id === 'weaver' ? `Come back tomorrow, ${him}. That’s not a question.` : `Come by tomorrow, ${him}?`;
    return dark(hour) ? `Good night, ${him}.` : id === 'weaver' ? `See you, ${him}. Don’t trip on my thread.` : `Bye, ${him}. Mind the rushes on the path.`;
  };
}

export const looksUpFor = (id) => (hour, lit) => {
  const her = MAIDENS[id].F.name;
  const c = courtOf(id);
  if (c.stage === 'walking' || c.stage === 'betrothed') return `${her} sees you coming, and lights up.`;
  if (c.stage === 'fond') return `${her} looks up as you pass, and smiles before she can help it.`;
  if (lit) return `${her} looks up from her work by the small flame, and nods.`;
  return id === 'weaver' ? `${her} looks up from her spindle, and waves it at you.` : `${her} looks up from her rushes, and nods.`;
};
export const strangerNodFor = (id) => (id === 'weaver' ? 'A girl spinning at the weaver’s door glances at you, then back at her thread.' : 'A girl peeling rushes at the chandler’s door looks up at you, and back down.');
export const turnsBackFor = (id) => (at) => (at === 'door' ? 'The girl pushes the door to.' : at === 'afoot' ? 'The girl goes on her way.' : id === 'weaver' ? 'The girl goes back to her spinning.' : 'The girl goes back to her rushes.');
export const befriendedFor = (id) => () => `${MAIDENS[id].F.name}, the ${id === 'weaver' ? 'weaver' : 'chandler'}’s daughter, knows your name now.`;
// a knock at her father's door, once she lives with him at the hovel
export const goneFor = (id) => () => `${MAIDENS[id].F.father} calls through the door: “She lives at your house now, son. Go home!”`;

// every line she might say, for the smoke suite's length check
export const ALL_LINES = (id) => {
  const M = MAIDENS[id];
  const name = 'Wwwwwwwwwwwwwwwwwwww';
  return [
    M.first('bench', 13).text, M.first('door', 13).text, M.first('door', 22).text, M.first('afoot', 13).text,
    M.name(), M.named(name), ...M.introEnd.map((x) => x[0]), ...M.work, ...M.story, ...M.early, ...M.took.map((s) => s.line), ...M.again,
    M.otherSweet(name), M.otherWed(name), M.walkUndone, ...M.walkSoon, M.walkToday, M.walkYes, M.back, ...M.askSoon, M.askGo,
    ...M.yes.map((s) => s.line), M.waiting(1), M.waiting(3), M.weddingDay, M.weddingLater, M.storyAsk, ...M.kind,
  ];
};
export { MAIDENS };
