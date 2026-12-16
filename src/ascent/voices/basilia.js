// Lady Basilia's own words (The Four Masters; the DRAGIC's master since The Five Virtues, 2026-12-14):
// the lady of the hall in the wood south-west of the village. She holds the hall, and every guest in
// it, with her voice — poised, amused, exact. Influence is command of people, and she commands. What
// she teaches is dark magic: power over minds, over shadow, and over one's own shape (paths.js, the
// dragic's eleven arts: Mind Speech, Shadow Step, Hush, Read Mind, Unseen Hand, False Selves, Aura
// Blast, Dominion, Shape Shift, Flight, Body Switch) — "dark" as the inside of a head is dark, not
// wicked. She teaches it and nothing else, to any squire (One Kind Each, 2026-12-12).
//
// She was the sorcerer's master until that day. Sorcery is the wizard's now (Dame Idonea teaches the
// bolts, the fire and the shout): nothing here speaks of it as hers. The flame she holds in her open
// palm as she talks (figure.js) is, by her own account, not there: he sees it because she wishes it.
//
// Her walled court is open to the sky behind a gate: her great brazier and two straw men stand in it.
// Her hall behind it holds her dais and chair, the hangings, a third straw man and the bench.
// Every part here is read by src/ascent/mentorTalk.js (its head says what `f` holds).
// A line is within 118 letters whatever the man's name (20 letters at most).
import { MASTER_ORDER, masterWho } from '../../state/config.js';
import { inWords } from '../../state/paths.js';

const WHO = masterWho('basilia');
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const ALL = inWords(MASTER_ORDER.length); // "five": the masters who take squires in the wood
const REST = inWords(MASTER_ORDER.length - 1); // "four": the others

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
            f.squire && why === 'offer' ? 'The flame in my hand is not there. You see it because I wish it. I teach that — to squires.' : 'The flame in my hand is not there. You see it because I wish it. I teach that.',
          ],

  // ---------- a man not yet a Squire ----------
  notYet: () => 'You are not a Squire yet. You mean to be. I can hear it from here.',
  teaches: () => ['Dark magic. Those who use it are called Dragics. Minds, shadow, and your own shape: it is all I teach.', 'Dark, because it is done where no one sees it: inside a head. Yours, or someone else’s.'],
  mentorIs: () => [
    `A mentor is the master you choose to stand beside. ${cap(ALL)} of us take squires in this wood. A Squire chooses once.`,
    'Each of us teaches our own kind, to any squire. Your mentor sends you where you are needed, and crowns you.',
  ],
  becomeSquire: (f) => `By doing the work, and letting it show. ${f.lv}`,
  meanwhile: () => 'Until then the straw men in my court are free to anyone. They never mind.',
  peasantAgain: (f) => `Welcome back, ${f.friend}. ${f.lv}`,
  peasantAsk: () => 'Is there anything else?',
  othersLead: () => `${cap(REST)} others take squires in this wood. Each teaches a kind of their own. Ask them how they do it.`,
  othersEnd: () => 'See them all. Then come back, and choose me.',

  // ---------- the offer: a Squire with no master ----------
  rankGreet: (f) => (f.squire ? 'A Squire. I heard. And no one has claimed you yet.' : `A ${f.rank}, and no master yet. That can be put right.`),
  offerPlace: () => 'My squires learn in my court and my hall: dark magic. Minds, shadow and shape. My own kind, and only mine.',
  crownFirst: () => 'You have earned a crown, I hear. Your master will set it on your head — so choose one.',
  offerAsk: () => 'Ask me anything. I like a question.',
  warnLead: () => 'Before you say yes, hear how this works. I would rather you choose me knowing.',
  warning: (f) => ({
    grows: 'Every art grows with its own virtue. My power with Influence, a cut with Athleticism, a spell with Wisdom.',
    deeds: 'Nothing raises a virtue but real deeds of that kind, done in your own life and logged in your journal.',
    neglect: 'Neglect a virtue, and its arts stay weak. People notice. So do wolves.',
    // (over a tie, two lines: five virtues' names leave no room for the title beside them)
    title: !f.tie.length
      ? `Today your strongest virtue is ${f.V}, at ${f.level}. That makes you ${f.anTitle}, and you would dress as one.`
      : [`Today your ${f.tieWords} stand level, at ${f.level}.`, f.tieMine ? `In my court, you would be ${f.anTitle}.` : `For now, you would be ${f.anTitle}.`],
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
  // dark magic only (One Kind Each): the first he learns (Mind Speech), and a story of her own for every art
  // after it. `frames` are for an art with no story (none now: a new one's).
  first: 'We begin quietly. Everything I teach begins inside your own head, and goes out from there.',
  frames: ['More of what is yours. It is a matter of will: decide that it is so, and do not blink.', 'You have done a little of this all your life without knowing it. Now do it on purpose.'],
  arts: {
    shadowstep: 'I have not walked the length of my own hall in years. This is why.',
    hush: 'A full hall is never quiet. Unless I wish it. Then you could hear a moth land.',
    readmind: 'I knew why you had come before you reached my gate. This is how.',
    grasp: 'I once moved a whole hall with this. Only a little. They still talk about it.',
    doubles: 'I have sat through whole feasts that I did not attend. No one has ever noticed.',
    aura: 'This is the one I use most. Not on wolves — on guests who stay too long.',
    dominate: 'This one I teach slowly, and I watch what you do with it. A mind is not a toy.',
    shapeshift: 'There is a gray cat about this hall that no one feeds. Think about that.',
    flight: 'I know every roof in this wood from above. Yours wants mending.',
    bodyswitch: 'I have done this three times in my life. Twice, I was glad to come home.',
  },
  // where an art is tried: in her court, among the straw men (the Unseen Hand's stones are thrown AT one)
  tryLine: (art) =>
    art.does.some((piece) => piece.kind === 'hurl')
      ? 'Now show me. A straw man will do — and not my brazier. That fire is mine.'
      : 'Now show me. Here in my court. The straw men will not tell anyone what they saw.',

  // ---------- her squire's visit ----------
  greeting: (f) => (f.late ? `${f.Friend}. The hall is quiet at this hour. I like that. What is it?` : `${f.Friend}. Welcome back to my court. What is it?`),
  grown: () => 'You have grown. I could hear it before you reached the gate. There is something new for you.',
  unbuilt: (art) => `The ${art.name} is still not built. My bench is in the hall. What is it?`,
  whatElse: () => 'What else?',
  rule: (f) => [
    'Every art grows with its own virtue. My power with Influence, a cut with Athleticism.',
    'A spell with Wisdom. An engine with Intelligence. A Meric’s healing with Mindfulness.',
    'I teach my arts when your Influence reaches each one’s level. Every level after that makes them stronger.',
    'The other kinds, their own masters teach. The same way: each when its own virtue is ready.',
    'Nothing raises a virtue but real deeds of that kind, done out there and logged in your journal.',
    f.title
      ? `You wear ${f.anTitle}’s colors: ${f.V} is your strongest virtue. Let another pass it, and you change them.`
      : 'You wear the colors of your strongest virtue. Let another pass it, and you change them.',
  ],
  nextReady: (names) => `You are ready for ${names}. Ask, and I will teach you.`,
  waitingFirst: (art) => `First, build the ${art.name} at the bench in my hall.`,
  onlyWay: () => 'You know how to get there. Do the work, and let it show.',
  allDone: () => 'You know every art I teach. Every level of Influence makes them stronger. Go and gain them.',
  noWork: () => 'Nothing for you today. Your journal is full of work.',
  parting: (f) => (f.wounded ? 'You are hurt. Go home, and let someone look after you for once.' : 'Go on. Do your deeds — and let people see you do them.'),

  // ---------- another master's squire ----------
  pupilGreet: (f) => `You are ${f.m.who}’s squire. I know. I know most things that happen in this wood.`,
  whereMaster: (f) => `${f.m.He} is in ${f.m.home}.`,
  crownElsewhere: (f) => `There is a crown waiting for you. ${f.m.who} will set it on your head. I will come and watch.`,
  placeLine: () => 'My hall, and my court. The straw men are for anyone’s practice. The brazier is for me.',
  anySquire: (f) => `I teach dark magic to any squire who can keep a secret. The work and the crown are ${f.m.who}’s.`,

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
  praise: (art) => ['Yes. Like that. I felt it from here.', `${art.name}. Good. Now do it as though it cost you nothing.`, 'Good. Again — and this time, do not frown.', 'There. Never let them see you try. Only see you do.'],
};
