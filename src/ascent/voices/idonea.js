// Dame Idonea's own words (The Four Masters): the wizard of the dark stone house in the wood
// west of the village. Forty winters among her books; patient and dry. She lends her light,
// never a shortcut. She says little, and exactly. She teaches spells and nothing else, to any
// squire (One Kind Each, 2026-12-12).
//
// Since The Five Virtues (2026-12-14) the wizard's kind is spells AND the old sorcery, one kind: she
// teaches all twelve (paths.js) — the six that were the sorcerer's among them (Wild Bolt, Force Push,
// Burning Hands, Commanding Shout, Storm Step, Tempest), each framed here in her own voice: the ones
// she did not find in a book. And the bare hand's rule is new (CONFIG.paths.hands): ANY spell may be
// thrown from a bare hand, at ANY rank — softer, and sooner ready again; through the wand, the book or
// the staff it has its full strength. She says it once, exactly, with a squire's first spell
// (f.handPower, f.handWait). Nothing here says a spell NEEDS the spellcaster, or that a rank brings
// the bare hand: neither is so any more.
//
// Her house has two storeys: the practice hall below — her lectern, her work table, the scorched
// post and the pillar with the painted ring — and her books above, where nothing is cast.
// Every part here is read by src/ascent/mentorTalk.js (its head says what `f` holds).
// A line is within 118 letters whatever the man's name (20 letters at most).
import { MASTER_ORDER, masterWho } from '../../state/config.js';
import { artsOf, inWords } from '../../state/paths.js';

const WHO = masterWho('idonea');
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const ALL = inWords(MASTER_ORDER.length); // "five": the masters who take squires in the wood
const REST = inWords(MASTER_ORDER.length - 1); // "four": the others
const SPELLS = inWords(artsOf('wizard').length); // "twelve": every spell she teaches (paths.js)
// a spell that goes out from the caster himself (a ward, a shout, a storm about him, a step): it is tried
// standing by the scorched post — the others are aimed at the pillar's painted ring
const fromHimself = (art) => art.does.every((piece) => piece.at === 'self' || piece.kind === 'ward' || piece.kind === 'blink');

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
  teaches: () => [`Spells, and only spells. ${cap(SPELLS)} of them: some read from a page, some thrown from an open hand.`, 'Forty winters of reading. Most of it was worth it.'],
  mentorIs: () => [
    `A mentor is the master a squire chooses to learn from. One, for good. ${cap(ALL)} of us take squires in this wood.`,
    'Each of us teaches our own kind, to any squire. Your mentor gives you work. And one day, perhaps, a crown.',
  ],
  becomeSquire: (f) => `By deeds, done and counted. ${f.lv}`,
  meanwhile: () => 'Until then, my practice post is free to anyone who wipes his feet.',
  peasantAgain: (f) => `${f.Friend}. ${f.lv}`,
  peasantAsk: () => 'Was there something else?',
  othersLead: () => `${cap(REST)} others take squires in this wood. Each teaches a kind that I do not.`,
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
    // (over a tie, two lines: five virtues' names leave no room for the title beside them)
    title: !f.tie.length
      ? `Today your strongest virtue is ${f.V}, at ${f.level}: you would be called ${f.anTitle}, and dressed as one.`
      : [`Today your ${f.tieWords} stand level, at ${f.level}.`, f.tieMine ? `Here, you would be called ${f.anTitle}.` : `For now, you would be called ${f.anTitle}.`],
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
  // spells only (One Kind Each): the first he learns, and a story of her own for every spell after it —
  // the page-learned ones, and the six that came to her kind from sorcery (the ones no book holds: she
  // came to them late, and says so). `frames` are for a spell with no story (none now: a new one's).
  first: 'Your first spell. Learn it the way you would learn a page: slowly, and then all at once.',
  frames: ['Another page. Read it until you could say it in your sleep.', 'Forty winters, and I still do this one carefully. So will you.'],
  arts: {
    wild: 'This one I did not find in a book. It took me twenty winters to admit that it works.',
    frost: 'I keep my butter with this one, all summer. It has other uses.',
    push: 'I use this one on my door, when my arms are full of books. It also works on wolves.',
    ward: 'The first thing a scholar learns: how not to be hit while thinking.',
    flames: 'I lost a shelf of good books to this one. One shelf. I have not forgiven it.',
    fireball: 'Now we come to the ones I make a squire wait for. You have waited.',
    shout: 'I do not raise my voice. I have not had to in forty winters. This is why.',
    chain: 'Stand away from the candle stand. And from me. This one has opinions about where it goes.',
    stormstep: 'I learned this one late. It is undignified. It has also saved my life twice.',
    tempest: 'This one moves all the air in a room. The last squire I taught it to moved my lectern. Do not.',
    starfall: 'I did this once, from my roof. The village thought the sky was falling. It was.',
  },
  // with his first spell: the wand, X and the spark — and the bare hand, which casts every spell at every
  // rank, softer and sooner ready again (CONFIG.paths.hands, in words: f.handPower, f.handWait)
  firstSpell: (f) => [
    'This wand is yours. A spell has its full strength through a wand, a spell book or a staff. X changes which.',
    'Hold one, and F throws a spark. The wand is quick. The book is thrifty. The staff strikes hardest.',
    `Without one, your bare hand casts every spell: ${f.handPower} as hard, and ready again in ${f.handWait} of the time.`,
  ],
  tryLine: (art) => (fromHimself(art) ? 'Now show me. Stand by the scorched post, well clear of my lectern.' : 'Now show me. The pillar with the painted ring. Aim for the ring, not my walls.'),

  // ---------- her squire's visit ----------
  greeting: (f) => (f.late ? `You keep a scholar’s hours, ${f.friend}. So do I. What is it?` : `${f.Friend}. Come in. What is it?`),
  grown: () => 'You have been working. I can tell. There is something new to teach you.',
  unbuilt: (art) => `The ${art.name} is not built yet. My work table is waiting. What is it?`,
  whatElse: () => 'Something else?',
  rule: (f) => [
    'Each art grows with its own virtue. A spell with Wisdom, a cut with Athleticism.',
    'An engine with Intelligence. Dark magic with Influence. A Meric’s craft with Mindfulness.',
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
