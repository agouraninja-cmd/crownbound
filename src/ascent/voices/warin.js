// Sir Warin's own words (The Four Masters): the old knight who keeps the training yard in the
// wood south of the village. v5's Sir Warin (his talk was trainerTalk.js, retired by this
// change), re-cut for the new rules: he no longer hands a squire ONE path — he is one of four
// masters, any of whom teaches every art — and his yard has moved out of the village into the
// Brackenwood, turned to its path.
//
// Plain, dry, kind under it. He rode eleven years beside a wizard, sat out sieges, and drills.
// His yard: the pells, the straw butt at its end, the workbench, his tent.
// Every part here is read by src/ascent/mentorTalk.js, which puts them in order, adds what the
// narrator says (the asides) and fills `f`, the facts of the moment (see the head of mentorTalk.js).
// A line is within 118 letters whatever the man's name (20 letters at most).
import { masterWho } from '../../state/config.js';

const WHO = masterWho('warin');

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
    'Every kind of fighting there is. The sword is mine. But I teach the spells and the engines too, and the rest.',
    'I rode eleven years beside a wizard. You learn a great deal that way, and you never forget it.',
  ],
  mentorIs: () => [
    'A Squire chooses one master to train him. Once, for good. Four of us take squires in this wood.',
    'Your master teaches you every art there is, sends you where there is work, and crowns you if you get that far.',
  ],
  becomeSquire: (f) => `The same way anyone becomes anything: do the work. ${f.lv}`,
  meanwhile: () => 'Until then the pells are free. Hit them all you like. They never complain.',
  peasantAgain: (f) => `Back again, ${f.friend}. ${f.lv}`,
  peasantAsk: () => 'Anything else?',
  othersLead: () => 'Three others take squires in this wood. Each teaches what I teach, in a way of their own.',
  othersEnd: () => 'Go and see them all, if you like. A good choice is worth a walk.',

  // ---------- the offer: a Squire with no master ----------
  rankGreet: (f) => (f.squire ? `A Squire. Good. Then it is time you chose a master, ${f.friend}.` : `A ${f.rank}, and no master yet. Then it is past time you chose one, ${f.friend}.`),
  offerPlace: () => 'My squires drill here, at the pells and the straw butt. Every kind of fighting there is, not only mine.',
  crownFirst: () => 'There is a crown owed you, I hear. A master sets it on a king’s head — so choose one first.',
  offerAsk: () => 'What would you know?',
  warnLead: () => 'Before you say yes, hear how this works. I will not have you blaming me in a year.',
  // the warning, in parts (mentorTalk.js says them in order, and the line of war after `one`)
  warning: (f) => ({
    grows: 'Every art I teach grows with its own virtue. A cut grows with Athleticism, a spell with Wisdom, and so on.',
    deeds: 'Nothing raises a virtue but real deeds of that kind, done out there and logged at the Quest Board.',
    neglect: 'Neglect a virtue, and the arts that grow from it stay weak. Level one hits like a boy. Level twenty, like a siege.',
    title: !f.tie.length
      ? `Your strongest virtue is ${f.V}, at ${f.level}. That makes you ${f.anTitle} — and you would dress like one.`
      : f.tieMine
        ? `Your ${f.tieWords} stand level, at ${f.level}. Beside me you would be called ${f.anTitle}.`
        : `Your ${f.tieWords} stand level, at ${f.level}. For now you would be called ${f.anTitle}.`,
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
  // the first art of a kind he learns from me, the arts after it, and a few with a story of their own
  first: {
    sword: 'Steel, then. Every cut I teach strikes with what is in your hand. A trained arm makes a stick dangerous.',
    wizard: 'I am no wizard. But I rode eleven years beside one, and I know how every one of these is done.',
    artificer: 'I have no head for engines. But I have sat outside enough castles to know how they are built.',
    sorcerer: 'What a sorcerer has, no one can teach. It is in you or it is not. But I can aim it.',
  },
  frames: {
    sword: ['The sword’s own art, and mine. Watch my feet, not my blade.', 'Another cut. Drill it every day for a week and it is yours for life.'],
    wizard: ['Another of my wizard’s. He showed me this one by a campfire, to pass the time.', 'A spell. I can’t cast it, but I watched it cast for eleven years. Listen.'],
    artificer: ['Siege work. Dull for months, and then it wins the war in an afternoon.', 'An engineer’s trick. I have seen it save more men than any sword.'],
    sorcerer: ['I have stood beside sorcerers in a fight. Stand farther back than they tell you.', 'More of what is in you. I only aim it.'],
  },
  arts: {
    storm: 'I have taught this to four people in my life. Two of them could do it. Let us see about you.',
    ward: 'My wizard wore cloth, and I wore forty pounds of mail. He needed a better plan for being hit.',
    starfall: 'My wizard did this once, at a river crossing. Nobody on either bank spoke for some time after.',
    springald: 'A siege engineer showed me this, the winter we sat outside a castle doing nothing.',
    shout: 'I have seen a captain stop a rout with one word. He was no sorcerer. Say yours louder.',
    stormstep: 'This I cannot show you, and I would not if I could.',
    tempest: 'Warn me first, when you try this one. I am an old man, and I startle.',
  },
  // his first spell: the wand, what X does, the Spark, and when a bare hand will do
  firstSpell: (f) => [
    'Take this wand. A spell wants something to go through: a wand, a spell book or a staff. X changes which one you hold.',
    'With one of them in your hand, F throws a spark. The wand is quick, the book thrifty, the staff the hardest hitter.',
    f.handsNow
      ? `You are ${f.anRank} already: your bare hand can cast the lesser spells. The great ones still want the staff or its like.`
      : `Once you are ${f.anHandsFrom}, the lesser spells will come from your bare hand. The great ones always want your spellcaster.`,
  ],
  tryLine: (art) =>
    art.path === 'sword'
      ? 'Now show me. On the pell — it has taken worse than you.'
      : art.path === 'wizard'
        ? 'Now show me. The straw butt at the end of the yard. It has been set on fire before.'
        : art.path === 'sorcerer'
          ? 'Now show me. A pell will do. Stand a little farther back than you think.'
          : 'Now show me it working.',
  toBench: (art) => `To the bench, then, and build the ${art.name}. Come back and show me what you have made.`,

  // ---------- his squire's visit ----------
  greeting: (f) => (f.late ? `Late for drill, ${f.friend}. But I am awake. What is it?` : `Back again, ${f.friend}. Good. What is it?`),
  grown: () => 'You have grown. I have something new for you.',
  unbuilt: (art) => `You have not built the ${art.name} yet. The bench is in the yard. What is it?`,
  whatElse: () => 'What else?',
  which: () => 'Which one?',
  notNow: () => 'Then later. It will keep.',
  rule: (f) => [
    'Every art grows with its own virtue: a cut with Athleticism, a spell with Wisdom.',
    'An engine grows with Intelligence. A sorcerer’s power with Influence.',
    'I teach each one when its virtue reaches the art’s level. And every level makes those arts strike harder.',
    'Nothing raises a virtue but real deeds of that kind, done out there and logged at the Quest Board.',
    f.title
      ? `You wear ${f.anTitle}’s colors: ${f.V} is your strongest virtue. Let another pass it, and you change coats.`
      : 'You wear the colors of your strongest virtue. Let another pass it, and you change coats.',
  ],
  nextReady: (names) => `Ready now: ${names}. Ask me to teach you.`,
  waitingFirst: (art) => `The ${art.name} first: build it at the bench. Then we will see.`,
  onlyWay: () => 'And you know the only way to get them. Real deeds — out there, not in here.',
  allDone: () => 'You have every art I can teach. From here it is only your virtues: each level still makes them stronger.',
  noWork: () => 'Nothing for you today. The board is your work.',
  parting: (f) => (f.wounded ? 'You are bleeding. Bread and your bed — and then back to work.' : 'Go on, then. Do the work. It is the only thing that has ever worked.'),

  // ---------- another master's squire ----------
  pupilGreet: (f) => `You are ${f.m.who}’s squire, I hear. A good master. Better than some.`,
  whereMaster: (f) => `${f.m.He} is in ${f.m.home}, if you are looking.`,
  crownElsewhere: (f) => `There is a crown waiting for you, I hear. ${f.m.who} will set it on your head, not I.`,
  placeLine: () => 'This is my yard. Anyone may hit the pells, squire or not. They never complain.',
  notMine: (f) => [`No. ${f.m.who} is your master, and a squire has one. That is how it is done.`],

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
