// Sir Warin's own words (The Four Masters): the old knight who keeps the training yard in the
// wood south of the village. v5's Sir Warin (his talk was trainerTalk.js, retired by this
// change), re-cut for the new rules: he no longer hands a squire ONE path — he is one of five
// masters (five since The Five Virtues, 2026-12-14: Elder Oswin, the meric's, is the fifth, and Lady
// Basilia's kind is the dragic's dark magic), each of whom teaches his own kind and no other (One Kind
// Each, 2026-12-12: Sir Warin the sword, to any squire) — and his yard has moved out of the village
// into the Brackenwood, turned to its path. How many masters there are is read from MASTER_ORDER.
//
// Plain, dry, kind under it. He rode eleven years beside a wizard, sat out sieges, and drills.
// His yard: the pells, the straw butt at its end, the workbench, his tent.
// Every part here is read by src/ascent/mentorTalk.js, which puts them in order, adds what the
// narrator says (the asides) and fills `f`, the facts of the moment (see the head of mentorTalk.js).
// A line is within 118 letters whatever the man's name (20 letters at most).
import { MASTER_ORDER, masterWho } from '../../state/config.js';
import { inWords } from '../../state/paths.js';

const WHO = masterWho('warin');
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const ALL = inWords(MASTER_ORDER.length); // "five": the masters who take squires in the wood
const REST = inWords(MASTER_ORDER.length - 1); // "four": the others

export const VOICE = {
  id: 'warin',
  he: 'he',
  him: 'him',
  his: 'his',
  friend: 'friend',
  stranger: 'the knight',
  place: 'the training yard',
  home: 'his training yard, in the wood south of the village',
  waitsAt: 'in the training yard',
  bench: () => `the workbench in ${WHO}’s training yard`,

  // ---------- meeting him ----------
  introduce: (f, why) =>
    why === 'crown'
      ? [`I am ${WHO}. I train squires in this yard. I have never trained a king — but I know how one is made.`]
      : why === 'offer'
        ? [f.squire ? `I am ${WHO}. I train squires — and you, I hear, are one now.` : `I am ${WHO}. I train squires here. You are past that, I hear — but not past learning.`]
        : why === 'pupil'
          ? [`I am ${WHO}. This yard is mine, and the squires in it.`]
          : [`So you’re the one who took the hovel. I am ${WHO}. I train squires here — when there are any.`],

  // ---------- a man not yet a Squire ----------
  notYet: () => 'You are not one yet. But you could be.',
  teaches: () => [
    'The sword, and only the sword. Every cut there is, and the footwork under it.',
    'I rode eleven years beside a wizard. I watched every spell he cast, and I teach none of them. Steel is mine.',
  ],
  mentorIs: () => [
    `A Squire chooses one master to train him. Once, for good. ${cap(ALL)} of us take squires in this wood.`,
    'Each of us teaches his own kind, to any squire. Your master sends you where there is work, and crowns you.',
  ],
  becomeSquire: (f) => `The same way anyone becomes anything: do the work. ${f.lv}`,
  meanwhile: () => 'Until then the pells are free. Hit them all you like. They never complain.',
  peasantAgain: (f) => `Back again, ${f.friend}. ${f.lv}`,
  peasantAsk: () => 'Anything else?',
  othersLead: () => `${cap(REST)} others take squires in this wood. Each teaches a kind of fighting that I do not.`,
  othersEnd: () => 'Go and see them all, if you like. A good choice is worth a walk.',

  // ---------- the offer: a Squire with no master ----------
  rankGreet: (f) => (f.squire ? `A Squire. Good. Then it is time you chose a master, ${f.friend}.` : `A ${f.rank}, and no master yet. Then it is past time you chose one, ${f.friend}.`),
  offerPlace: () => 'My squires drill here, at the pells and the straw butt. I teach the sword, and only the sword.',
  crownFirst: () => 'There is a crown owed you, I hear. A master sets it on a king’s head — so choose one first.',
  offerAsk: () => 'What would you know?',
  warnLead: () => 'Before you say yes, hear how this works. I will not have you blaming me in a year.',
  // the warning, in parts (mentorTalk.js says them in order, and the line of war after `one`)
  warning: (f) => ({
    grows: 'Every art grows with its own virtue. A cut grows with Athleticism, a spell with Wisdom, and so on.',
    deeds: 'Nothing raises a virtue but real deeds of that kind, done out there and logged in your journal.',
    neglect: 'Neglect a virtue, and the arts that grow from it stay weak. Level one hits like a boy. Level twenty, like a siege.',
    // (over a tie, two lines: five virtues' names leave no room for the title beside them)
    title: !f.tie.length
      ? `Your strongest virtue is ${f.V}, at ${f.level}. That makes you ${f.anTitle} — and you would dress like one.`
      : [`Your ${f.tieWords} stand level, at ${f.level}.`, f.tieMine ? `Beside me you would be called ${f.anTitle}.` : `For now you would be called ${f.anTitle}.`],
    follows: 'Let another virtue pass it, and your title and your coat change with it.',
    six: 'You carry six arts at the ready, whatever you know. Which six is up to you.',
    one: 'One master, for good. There is no changing it later. Choose the one you want beside you.',
  }),
  sure: () => 'So. Are you sure?',
  thinkAgain: () => 'Then think on it. The yard is not going anywhere, and neither am I.',
  notToday: () => 'Then go and look at the others. Come back if you want me.',
  chosen: (f) => ({
    done: `Then it is done. You are my squire, ${f.friend}, and I am your master.`,
    outfit: `${f.tie.length ? `You will wear ${f.anTitle}’s colors, as I said.` : `Your strongest virtue is ${f.V}: you will wear ${f.anTitle}’s colors.`} Put this on.${f.finer ? ' Finer will come as you rise.' : ''}`,
    crown: 'And your crown. Come back when you are ready for it, and I will set it on your head.',
  }),
  firstLesson: () => 'Now. Your first lesson.',

  // ---------- a lesson ----------
  // the sword's arts only (One Kind Each): the first he learns, the cuts after it, and one with a story
  first: 'Steel, then. Every cut I teach strikes with what is in your hand. A trained arm makes a stick dangerous.',
  frames: ['The sword’s own art, and mine. Watch my feet, not my blade.', 'Another cut. Drill it every day for a week and it is yours for life.'],
  arts: {
    storm: 'I have taught this to four people in my life. Two of them could do it. Let us see about you.',
  },
  tryLine: () => 'Now show me. On the pell — it has taken worse than you.',

  // ---------- his squire's visit ----------
  greeting: (f) => (f.late ? `Late for drill, ${f.friend}. But I am awake. What is it?` : `Back again, ${f.friend}. Good. What is it?`),
  grown: () => 'You have grown. I have something new for you.',
  unbuilt: (art) => `You have not built the ${art.name} yet. The bench is in the yard. What is it?`,
  whatElse: () => 'What else?',
  rule: (f) => [
    'Every art grows with its own virtue: a cut with Athleticism, a spell with Wisdom.',
    'An engine grows with Intelligence. Dark magic with Influence. A Meric’s healing with Mindfulness.',
    'I teach a cut when your Athleticism reaches its level. And every level after makes it strike harder.',
    'The other kinds, their own masters teach. The same way: each when its own virtue is ready.',
    'Nothing raises a virtue but real deeds of that kind, done out there and logged in your journal.',
    f.title
      ? `You wear ${f.anTitle}’s colors: ${f.V} is your strongest virtue. Let another pass it, and you change coats.`
      : 'You wear the colors of your strongest virtue. Let another pass it, and you change coats.',
  ],
  nextReady: (names) => `Ready now: ${names}. Ask me to teach you.`,
  waitingFirst: (art) => `The ${art.name} first: build it at the bench. Then we will see.`,
  onlyWay: () => 'And you know the only way to get them. Real deeds — out there, not in here.',
  allDone: () => 'You have every cut I can teach. From here it is your Athleticism: each level still makes them stronger.',
  noWork: () => 'Nothing for you today. Your journal is your work.',
  parting: (f) => (f.wounded ? 'You are bleeding. Bread and your bed — and then back to work.' : 'Go on, then. Do the work. It is the only thing that has ever worked.'),

  // ---------- another master's squire ----------
  pupilGreet: (f) => `You are ${f.m.who}’s squire, I hear. A good master. Better than some.`,
  whereMaster: (f) => `${f.m.He} is in ${f.m.home}, if you are looking.`,
  crownElsewhere: (f) => `There is a crown waiting for you, I hear. ${f.m.who} will set it on your head, not I.`,
  placeLine: () => 'This is my yard. Anyone may hit the pells, squire or not. They never complain.',
  anySquire: (f) => `I teach the sword to any squire who asks. The work and the crown are ${f.m.who}’s to give.`,

  // ---------- the Coronation ----------
  crownLines: (f) => [`${f.Name}. ${f.kingAt} levels of virtue — and every one of them a real day’s work.`, 'Nobody gave you this, and nobody can take it back. The village is ready to see it done.'],
  crownAsk: () => 'There is a crown waiting for you. Are you ready?',
  crownLater: () => 'Then when you are. It has waited this long.',
  callOuts: (f) => ({
    caption: `The men of ${f.village} have come out to the training yard. Every door in the village stands open.`,
    kneel: 'Kneel.',
    over: ['You came here with nothing. You did the work — day after day, when no one was watching.', 'By those deeds, and by no other right —'],
    rise: `— rise, King${f.name ? ` ${f.name}` : ''} of ${f.kingdom}.`,
  }),

  // ---------- an art tried before him ----------
  praise: (art) => [`That is it. ${art.name}. Again, until you can do it tired.`, 'Good. Now do it a hundred times more.', `There. You will not forget ${art.name} now.`, 'Hm. Not bad at all. Again.'],
};
