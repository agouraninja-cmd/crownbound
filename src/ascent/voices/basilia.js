// Lady Basilia's own words (The Four Masters): the sorcerer of the hall in the wood south-west of
// the village. She holds the hall, and every guest in it, with her voice; she can call fire into
// her open hand, and says the harder trick is getting a room to listen. Influence is command of
// people, and she commands — warmly, and with a dry wit.
//
// Her walled court is open to the sky behind a gate: her great brazier and two practice posts
// stand in it. Her hall behind it holds her dais and chair, the tapestries and the bench.
// Every part here is read by src/ascent/mentorTalk.js (its head says what `f` holds).
// A line is within 118 letters whatever the man's name (20 letters at most).
import { masterWho } from '../../state/config.js';

const WHO = masterWho('basilia');

export const VOICE = {
  id: 'basilia',
  he: 'she',
  him: 'her',
  his: 'her',
  friend: 'my friend',
  stranger: 'the lady',
  place: 'the hall',
  home: 'her hall and its walled court, in the wood south-west of the village',
  waitsAt: 'in her court',
  bench: () => `the bench in ${WHO}’s hall`,

  // ---------- meeting her ----------
  introduce: (f, why) =>
    why === 'crown'
      ? [`I am ${WHO}. This hall has never crowned anyone. It would like to.`]
      : why === 'pupil'
        ? [`${WHO}. This hall is mine, and so is everyone in it while they are here.`]
        : [
            `${WHO}. This hall is mine, and so is everyone in it while they are here.`,
            f.squire && why === 'offer' ? 'I can call fire into my hand. Getting a room to listen is harder. I teach both — to squires.' : 'I can call fire into my hand. Getting a room to listen is harder. I teach both.',
          ],

  // ---------- a man not yet a Squire ----------
  notYet: () => 'You are not a Squire yet. You will be. I can tell.',
  teaches: () => ['Everything. The power in a voice is mine, but I teach the steel and the spells and the engines too.', 'A squire who learns only one kind of fighting has learned half of one.'],
  mentorIs: () => [
    'A mentor is the master you choose to stand beside. Four of us take squires in this wood. A Squire chooses once.',
    'Your mentor teaches you every art there is, sends you where you are needed, and one day crowns you.',
  ],
  becomeSquire: (f) => `By doing the work, and letting it show. ${f.lv}`,
  meanwhile: () => 'Until then my posts are free to anyone. Use them.',
  peasantAgain: (f) => `Welcome back, ${f.friend}. ${f.lv}`,
  peasantAsk: () => 'Is there anything else?',
  othersLead: () => 'Three others take squires in this wood. They teach what I teach. Ask them how they do it.',
  othersEnd: () => 'See them all. Then come back, and choose me.',

  // ---------- the offer: a Squire with no master ----------
  rankGreet: (f) => (f.squire ? 'A Squire. I heard. And no one has claimed you yet.' : `A ${f.rank}, and no master yet. That can be put right.`),
  offerPlace: () => 'My squires learn in my court and my hall: every kind of fighting, not only mine. And how to be heard.',
  crownFirst: () => 'You have earned a crown, I hear. Your master will set it on your head — so choose one.',
  offerAsk: () => 'Ask me anything. I like a question.',
  warnLead: () => 'Before you say yes, hear how this works. I would rather you choose me knowing.',
  warning: (f) => ({
    grows: 'Every art grows with its own virtue. My power with Influence, a cut with Athleticism, a spell with Wisdom.',
    deeds: 'Nothing raises a virtue but real deeds of that kind, done in your own life and logged at the Quest Board.',
    neglect: 'Neglect a virtue, and its arts stay weak. People notice. So do wolves.',
    title: !f.tie.length
      ? `Today your strongest virtue is ${f.V}, at ${f.level}. That makes you ${f.anTitle}, and you would dress as one.`
      : f.tieMine
        ? `Today your ${f.tieWords} stand level, at ${f.level}. In my court, you would be ${f.anTitle}.`
        : `Today your ${f.tieWords} stand level, at ${f.level}. For now, you would be ${f.anTitle}.`,
    follows: 'Let another virtue pass it, and your title and your coat change with it.',
    six: 'You carry six arts at the ready. Choose them as you would choose your friends.',
    one: 'One master, for good. Choose the one you want beside you.',
  }),
  sure: () => 'Look at me, and tell me. Are you sure?',
  thinkAgain: () => 'Take your time. The best choices are made slowly.',
  notToday: () => 'Go and meet the others. Then come back, and choose me.',
  chosen: (f) => ({
    done: `Then it is done. You are my squire, ${f.friend}, and everyone in this wood will know it.`,
    outfit: `${f.tie.length ? `You wear ${f.anTitle}’s colors, as I said.` : `Your strongest virtue is ${f.V}, so you wear ${f.anTitle}’s colors.`} Put them on.${f.finer ? ' Finer will follow.' : ''}`,
    crown: 'And your crown. Come back when you are ready for it, and I will set it on your head.',
  }),
  firstLesson: () => 'Now. Your first lesson.',

  // ---------- a lesson ----------
  first: {
    sorcerer: 'This one is already in you. I am only going to show you where you keep it.',
    sword: 'Steel is not my way. But I have had knights at my table for years, and they talk of nothing else.',
    wizard: 'A scholar’s spell. Spells are learned, not owned — so learn this one well.',
    artificer: 'Engines. I don’t build them. I have bought enough to know how they are made.',
  },
  frames: {
    sorcerer: ['More of what is yours. Say it like you mean it: the power listens to the voice.', 'Every room you walk into, you do this already. Now do it on purpose.'],
    sword: ['A knight’s trick. I have seen it done in my court more often than I would like.', 'Another cut. Make it look easy. That is half of it.'],
    wizard: ['Another scholar’s spell. They work, I’ll give them that.', 'A spell. Learn the words, then forget them, and keep the meaning.'],
    artificer: ['A maker’s trick. Clever people built it. You will build it better.', 'An engine. Build it well. I will not have it fall apart in my court.'],
  },
  arts: {
    shout: 'This is the one I use most. Not on wolves — on guests who stay too long.',
    push: 'I once moved a whole hall with this. Only a little. They still talk about it.',
  },
  firstSpell: (f) => [
    'Take this wand. A spell wants something to go through: a wand, a spell book or a staff. X changes which you hold.',
    'Hold one, and F throws a spark. The wand is quick, the book thrifty, the staff the strongest.',
    f.handsNow
      ? `You are ${f.anRank} already: your bare hand can cast the lesser spells. The great ones want your spellcaster.`
      : `Once you are ${f.anHandsFrom}, the lesser spells will come from your bare hand. Not the great ones.`,
  ],
  tryLine: (art) =>
    art.path === 'sword'
      ? 'Now show me. On one of my posts. Hit it as if it had insulted you.'
      : art.path === 'wizard'
        ? 'Now show me. On a post, please. My brazier has all the fire it needs.'
        : art.path === 'sorcerer'
          ? 'Now show me. On a post — and not at my brazier. That fire is mine.'
          : 'Now show me it working.',
  toBench: (art) => `The bench in my hall is yours for this. Build the ${art.name}, and come and show me.`,

  // ---------- her squire's visit ----------
  greeting: (f) => (f.late ? `${f.Friend}. The hall is quiet at this hour. I like that. What is it?` : `${f.Friend}. Welcome back to my court. What is it?`),
  grown: () => 'You have grown. I can hear it in your voice. There is something new for you.',
  unbuilt: (art) => `The ${art.name} is still not built. My bench is in the hall. What is it?`,
  whatElse: () => 'What else?',
  which: () => 'Which shall it be?',
  notNow: () => 'As you like.',
  rule: (f) => [
    'Every art grows with its own virtue. My power with Influence, a cut with Athleticism.',
    'A spell with Wisdom. An engine with Intelligence.',
    'I teach an art when its virtue reaches the art’s level. Every level after that makes those arts strike harder.',
    'Nothing raises a virtue but real deeds of that kind, done out there and logged at the Quest Board.',
    f.title
      ? `You wear ${f.anTitle}’s colors: ${f.V} is your strongest virtue. Let another pass it, and you change them.`
      : 'You wear the colors of your strongest virtue. Let another pass it, and you change them.',
  ],
  nextReady: (names) => `You are ready for ${names}. Ask, and I will teach you.`,
  waitingFirst: (art) => `First, build the ${art.name} at the bench in my hall.`,
  onlyWay: () => 'You know how to get there. Do the work, and let it show.',
  allDone: () => 'You know every art there is. Every level you gain makes them stronger. Go and gain them.',
  noWork: () => 'Nothing for you today. The board is full of work.',
  parting: (f) => (f.wounded ? 'You are hurt. Go home, and let someone look after you for once.' : 'Go on. Do your deeds — and let people see you do them.'),

  // ---------- another master's squire ----------
  pupilGreet: (f) => `You are ${f.m.who}’s squire. I know. I know most things that happen in this wood.`,
  whereMaster: (f) => `${f.m.He} is in ${f.m.home}.`,
  crownElsewhere: (f) => `There is a crown waiting for you. ${f.m.who} will set it on your head. I will come and watch.`,
  placeLine: () => 'My hall, and my court. The posts are for anyone’s practice. The brazier is for me.',
  notMine: (f) => [`Teach you? You have a master: ${f.m.who}. I don’t take another’s squire.`],

  // ---------- the Coronation ----------
  crownLines: (f) => [`${f.Name}. ${f.kingAt} levels of virtue — and you earned every one, out where no one was watching.`, 'Nobody gave you this, and nobody can take it from you. The village is ready to see it done.'],
  crownAsk: () => 'There is a crown waiting for you. Are you ready?',
  crownLater: () => 'Then when you are. I will keep it warm.',
  callOuts: (f) => ({
    caption: `The men of ${f.village} have come into ${WHO}’s court. Every door in the village stands open.`,
    kneel: 'Kneel.',
    over: ['You came here with nothing, and you made people listen. Day after day, when no one was watching.', 'By those deeds, and by no other right —'],
    rise: `— rise, King${f.name ? ` ${f.name}` : ''} of ${f.kingdom}.`,
  }),

  // ---------- an art tried before her ----------
  praise: (art) => ['Yes. Like that. Everyone in the room felt it.', `${art.name}. Good. Now do it as though someone is watching.`, 'Good. Again — and louder.', 'There. Never let them see you try. Only see you do.'],
};
