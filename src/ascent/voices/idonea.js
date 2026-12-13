// Dame Idonea's own words (The Four Masters): the wizard of the dark stone house in the wood
// west of the village. Forty winters among her books; patient and dry. She lends her light,
// never a shortcut. She says little, and exactly. She teaches spells and nothing else, to any
// squire (One Kind Each, 2026-12-12).
//
// Her house has two storeys: the practice hall below — her lectern, her work table, the scorched
// post and the pillar with the painted ring — and her books above, where nothing is cast.
// Every part here is read by src/ascent/mentorTalk.js (its head says what `f` holds).
// A line is within 118 letters whatever the man's name (20 letters at most).
import { masterWho } from '../../state/config.js';

const WHO = masterWho('idonea');

export const VOICE = {
  id: 'idonea',
  he: 'she',
  him: 'her',
  his: 'her',
  friend: 'friend',
  stranger: 'the scholar',
  place: 'the stone house',
  home: 'her stone house, in the wood west of the village',
  waitsAt: 'at her stone house',
  bench: () => `the work table in ${WHO}’s stone house`,

  // ---------- meeting her ----------
  introduce: (f, why) =>
    why === 'crown'
      ? [`I am ${WHO}. I have taught squires in this house for forty winters. Never a king. Until now.`]
      : why === 'offer'
        ? [`I am ${WHO}. This house is mine, and the books in it, and the quiet.`, f.squire ? 'I teach squires. You are one now, I hear.' : 'I teach squires. You are past that, I hear. Not past learning.']
        : why === 'pupil'
          ? [`I am ${WHO}. This house is mine, and the books in it, and the quiet.`]
          : [`I am ${WHO}. This house is mine, and the books in it, and the quiet.`, 'I teach squires, when one comes who is worth teaching.'],

  // ---------- a man not yet a Squire ----------
  notYet: () => 'You are not a Squire yet. That can be mended.',
  teaches: () => ['Spells, and only spells. The cuts and the engines are other masters’ work, not mine.', 'Forty winters of reading. Most of it was worth it.'],
  mentorIs: () => [
    'A mentor is the master a squire chooses to learn from. One, for good. Four of us take squires in this wood.',
    'Each of us teaches our own kind, to any squire. Your mentor gives you work. And one day, perhaps, a crown.',
  ],
  becomeSquire: (f) => `By deeds, done and counted. ${f.lv}`,
  meanwhile: () => 'Until then, my practice post is free to anyone who wipes his feet.',
  peasantAgain: (f) => `${f.Friend}. ${f.lv}`,
  peasantAsk: () => 'Was there something else?',
  othersLead: () => 'Three others take squires in this wood. Each teaches a kind that I do not.',
  othersEnd: () => 'Meet them all before you choose. It costs only a walk.',

  // ---------- the offer: a Squire with no master ----------
  rankGreet: (f) => (f.squire ? 'A Squire. Good. And no master yet, I think.' : `A ${f.rank}, and no master yet. Late, but not too late.`),
  offerPlace: () => 'My squires learn in the hall below my books. I teach spells there. Nothing else.',
  crownFirst: () => 'There is a crown waiting for you. A master must set it on your head, so choose one first.',
  offerAsk: () => 'Ask what you came to ask.',
  warnLead: () => 'Before you say yes, hear how it works. I will say it once, exactly.',
  warning: (f) => ({
    grows: 'Each art grows with its own virtue. A spell with Wisdom, a cut with Athleticism, an engine with Intelligence.',
    deeds: 'And nothing raises a virtue but real deeds of that kind, logged in your journal. Not wishing. Not waiting.',
    neglect: 'A virtue you neglect keeps its arts weak. I cannot change that, and neither can you.',
    title: !f.tie.length
      ? `Today your strongest virtue is ${f.V}, at ${f.level}: you would be called ${f.anTitle}, and dressed as one.`
      : f.tieMine
        ? `Today your ${f.tieWords} stand level, at ${f.level}. Here, you would be called ${f.anTitle}.`
        : `Today your ${f.tieWords} stand level, at ${f.level}. For now, you would be called ${f.anTitle}.`,
    follows: 'If another virtue passes it, the title and the coat follow.',
    six: 'Six arts at the ready, of any kind you know. Choose them well.',
    one: 'One master, for good. Choose the one you want beside you.',
  }),
  sure: () => 'Take a breath. Are you sure?',
  thinkAgain: () => 'Good. Thinking is never wasted.',
  notToday: () => 'Go and see the others. I will still be here.',
  chosen: (f) => ({
    done: `Then it is done. You are my squire, ${f.friend}. I do not say that lightly.`,
    outfit: `${f.tie.length ? `You wear ${f.anTitle}’s colors, as I said.` : `Your strongest virtue is ${f.V}, so you wear ${f.anTitle}’s colors.`} Here.${f.finer ? ' You will have finer as you rise.' : ''}`,
    crown: 'And your crown. Come back when you are ready for it, and I will set it on your head.',
  }),
  firstLesson: () => 'Now. Your first lesson.',

  // ---------- a lesson ----------
  // spells only (One Kind Each): the first he learns, the spells after it, and two with a story
  first: 'Your first spell. Learn it the way you would learn a page: slowly, and then all at once.',
  frames: ['Another page. Read it until you could say it in your sleep.', 'Forty winters, and I still do this one carefully. So will you.'],
  arts: {
    starfall: 'I did this once, from my roof. The village thought the sky was falling. It was.',
    ward: 'The first thing a scholar learns: how not to be hit while thinking.',
  },
  firstSpell: (f) => [
    'This wand is yours. A spell wants something to go through: a wand, a spell book or a staff. X changes which.',
    'Hold one, and F throws a spark. The wand is quick. The book is thrifty. The staff strikes hardest.',
    f.handsNow
      ? `You are ${f.anRank} already, so your bare hand can cast the lesser spells. The great ones want your spellcaster.`
      : `Once you are ${f.anHandsFrom}, the lesser spells will come from your bare hand. The great ones never will.`,
  ],
  tryLine: () => 'Now show me. The pillar with the painted ring. Aim for the ring, not my walls.',

  // ---------- her squire's visit ----------
  greeting: (f) => (f.late ? `You keep a scholar’s hours, ${f.friend}. So do I. What is it?` : `${f.Friend}. Come in. What is it?`),
  grown: () => 'You have been working. I can tell. There is something new to teach you.',
  unbuilt: (art) => `The ${art.name} is not built yet. My work table is waiting. What is it?`,
  whatElse: () => 'Something else?',
  rule: (f) => [
    'Each art grows with its own virtue. A spell with Wisdom, a cut with Athleticism.',
    'An engine with Intelligence. A sorcerer’s power with Influence.',
    'I teach a spell when your Wisdom reaches its level. Each level after that makes it strike harder.',
    'The other kinds, their own masters teach. In the same way, each when its own virtue is ready.',
    'Nothing raises a virtue but real deeds of that kind. Done out there, and logged in your journal.',
    f.title
      ? `You wear ${f.anTitle}’s colors because ${f.V} is your strongest virtue. If another passes it, the colors change.`
      : 'You wear the colors of your strongest virtue. If another passes it, the colors change.',
  ],
  nextReady: (names) => `You are ready for ${names} now. Ask.`,
  waitingFirst: (art) => `First, build the ${art.name} at my work table.`,
  onlyWay: () => 'There is no shortcut. I have looked, in every book I own.',
  allDone: () => 'There is nothing left in my books to teach you. Every level of Wisdom still makes the spells stronger.',
  noWork: () => 'Nothing for you today. Your deeds are work enough.',
  parting: (f) => (f.wounded ? 'You are hurt. Go home, eat, sleep. Books will keep. You will not.' : 'Go on. Do your deeds. The books will be here when you come back.'),

  // ---------- another master's squire ----------
  pupilGreet: (f) => `You are ${f.m.who}’s squire. ${f.m.He} will do well by you.`,
  whereMaster: (f) => `${f.m.He} is in ${f.m.home}.`,
  crownElsewhere: (f) => `A crown waits for you, I hear. ${f.m.who} will set it on your head, not I.`,
  placeLine: () => 'My house. Anyone may practice down here. My books are upstairs, and nothing is cast among them.',
  anySquire: (f) => `I teach spells to any squire who will sit still for them. The work and the crown are ${f.m.who}’s.`,

  // ---------- the Coronation ----------
  crownLines: (f) => [`${f.Name}. ${f.kingAt} levels of virtue. I have counted them, and every one was earned.`, 'No one handed you this, and no one can take it back. The village is waiting to see it done.'],
  crownAsk: () => 'There is a crown waiting for you. Are you ready?',
  crownLater: () => 'Then not today. It will keep. So will I.',
  callOuts: (f) => ({
    caption: `The men of ${f.village} have come out to ${WHO}’s door. Every door in the village stands open.`,
    kneel: 'Kneel.',
    over: ['You came to my door knowing nothing. You learned — a page a day, when no one was watching.', 'By those deeds, and by no other right —'],
    rise: `— rise, King${f.name ? ` ${f.name}` : ''} of ${f.kingdom}.`,
  }),

  // ---------- an art tried before her ----------
  praise: (art) => [`${art.name}. Exactly so. Again.`, 'Good. Now do it without thinking about it.', 'That will do. Remember what it felt like.', `There. ${art.name} is yours now. Keep it that way.`],
};
