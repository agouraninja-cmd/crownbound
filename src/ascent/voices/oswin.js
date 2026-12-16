// Elder Oswin's own words (The Five Virtues, 2026-12-14): the MERIC's master, an old man who lives
// alone in a grove in the wood north-west of the village. A healer and a grower of things: calm, plain,
// unhurried, kind, a little dry. He holds that strength is made of small things done on purpose every
// day — a bed made, a floor swept, a meal eaten sitting down — and that the living world answers a man
// who pays attention. Mindfulness is his virtue. He teaches the meric's craft and nothing else, to any
// squire (One Kind Each): Mending, Binding Vines, Absorb, Thorn Spear, Living Grove, Wrath of the Wood.
// (His body, src/ascent/bodies.js: white-bearded, in a moss-green gown with a seed pouch at his rope
// girdle, leaning on his staff by the spring.)
//
// NO RELIGION (the owner's rule for the whole game): he is no monk, priest or hermit-saint, and he never
// speaks of God, prayer, blessing, spirits or souls. He is a man who looks after a grove.
//
// His grove (src/scene/masters/grove.js): a spring in a ring of stones, a fire ring, a great oak and an
// oak the lightning struck (so a squire can practice taking in water, fire, wood and lightning), two beds
// of herbs, three figures of straw and withy to try an art on, and his split-log table — the bench where
// his own squire builds a device Master Gervase has taught him.
// Every part here is read by src/ascent/mentorTalk.js (its head says what `f` holds).
// A line is within 118 letters whatever the man's name (20 letters at most).
import { MASTER_ORDER, masterWho } from '../../state/config.js';
import { inWords } from '../../state/paths.js';

const WHO = masterWho('oswin');
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const ALL = inWords(MASTER_ORDER.length); // "five": the masters who take squires in the wood
const REST = inWords(MASTER_ORDER.length - 1); // "four": the others
// what an art's first piece is (paths.js `does`): a wound closed, living ground, a thing taken in — or a blow
const kindOf = (art) => art.does[0]?.kind;

export const VOICE = {
  id: 'oswin',
  he: 'he',
  him: 'him',
  his: 'his',
  friend: 'neighbor',
  stranger: 'the healer',
  place: 'the grove',
  home: 'his grove, in the wood north-west of the village',
  waitsAt: 'in his grove',
  bench: () => `the split-log table in ${WHO}’s grove`,

  // ---------- meeting him ----------
  introduce: (f, why) =>
    why === 'crown'
      ? [`I am ${WHO}. I have grown a good many things in this grove. Never a king. It seems one grew anyway.`]
      : why === 'pupil'
        ? [`I am ${WHO}. I look after this grove, and it looks after me.`]
        : [
            `I am ${WHO}. I look after this grove, and it looks after me.`,
            f.squire && why === 'offer' ? 'I mend what is hurt, and I grow things. A squire, now and then. You are one, I hear.' : 'I mend what is hurt, and I grow things. A squire, now and then.',
          ],

  // ---------- a man not yet a Squire ----------
  notYet: () => 'You are not a Squire yet. There is no hurry. Nothing here is in a hurry.',
  teaches: () => [
    'The Meric’s craft, and only that: to mend what is hurt, and to ask green things for their help.',
    'And to take wood, water, fire or lightning into yourself, and carry it a while. It is plain work, and slow.',
  ],
  mentorIs: () => [
    `A mentor is the master a Squire chooses to walk beside. Once, for good. ${cap(ALL)} of us take squires in this wood.`,
    'Each of us teaches our own kind, to any squire. Your mentor finds you work, and one day may crown you.',
  ],
  becomeSquire: (f) => `A day at a time. Make your bed. Do your deeds. Write them down. ${f.lv}`,
  meanwhile: () => 'Until then, the spring is free to anyone, and so are the withy figures. Sit. Or hit something.',
  peasantAgain: (f) => `${f.Friend}. Sit, if you like. ${f.lv}`,
  peasantAsk: () => 'Anything more? Take your time.',
  othersLead: () => `${cap(REST)} others take squires in this wood. Each teaches a kind I do not. All of them are worth the walk.`,
  othersEnd: () => 'Go and sit a while with each of them. You will know.',

  // ---------- the offer: a Squire with no master ----------
  rankGreet: (f) => (f.squire ? 'A Squire. Good. And no master yet. There is no hurry in that, either.' : `A ${f.rank}, and no master yet. Well. Things ripen when they ripen.`),
  offerPlace: () => 'Here in the grove I teach the Meric’s craft: mending, vines, and what wood, water and fire will lend. Only that.',
  crownFirst: () => 'There is a crown waiting for you, I hear. A master sets it on your head. So choose one first.',
  offerAsk: () => 'Ask what you like. I have the whole day.',
  warnLead: () => 'Before you say yes, hear how this works. Slowly. It matters.',
  warning: (f) => ({
    grows: 'Every art grows with its own virtue. Mine with Mindfulness, a cut with Athleticism, a spell with Wisdom.',
    deeds: 'And nothing raises a virtue but real deeds of that kind. Small ones, done on purpose, logged in your journal.',
    neglect: 'Leave a virtue untended, and its arts stay weak. Like a garden bed nobody weeds.',
    // (over a tie, two lines: five virtues' names leave no room for the title beside them)
    title: !f.tie.length
      ? `Today your strongest virtue is ${f.V}, at ${f.level}. That makes you ${f.anTitle}, and you would dress as one.`
      : [`Today your ${f.tieWords} stand level, at ${f.level}.`, f.tieMine ? `In this grove, you would be called ${f.anTitle}.` : `For now, you would be called ${f.anTitle}.`],
    follows: 'If another virtue passes it, your title and your coat change with it.',
    six: 'You carry six arts at the ready, of any kind you know. Choose them as you would pack for a long walk.',
    one: 'One master, for good. That does not change. Choose the one you want beside you.',
  }),
  sure: () => 'Breathe once, all the way out. Now. Are you sure?',
  thinkAgain: () => 'Good. Sleep on it. Most things look clearer after a made bed and a meal.',
  notToday: () => 'Then go and meet the others. The grove will be here. So will I.',
  chosen: (f) => ({
    done: `Then it is done. You are my squire, ${f.friend}. We will go slowly, and get far.`,
    outfit: `${f.tie.length ? `You wear ${f.anTitle}’s colors, as I said.` : `Your strongest virtue is ${f.V}, so you wear ${f.anTitle}’s colors.`} Here.${f.finer ? ' Finer will come, in its season.' : ''}`,
    crown: 'And your crown. Come back when you are ready for it, and I will set it on your head.',
  }),
  firstLesson: () => 'Now. Your first lesson. Sit down.',

  // ---------- a lesson ----------
  // the meric's craft only (One Kind Each): the first he learns (Mending), and a story of his own for every
  // art after it. `frames` are for an art with no story (none now: a new one's).
  first: 'We begin with mending. Learn to close a wound before you learn to make one.',
  frames: ['The next thing. It asks nothing new of you. Only more attention than you gave the last.', 'You are ready for this because of how you have been living. Not because of anything I say.'],
  arts: {
    vines: 'I am never without a pouch of seeds. An old habit. It has stopped more than one wolf at the edge of this grove.',
    absorb: 'See the oak the lightning struck? I stood beside it that night. That is how I learned this one.',
    thorn: 'I do not like this one. I teach it because the wood is not always kind, and you should not be helpless.',
    grove: 'This grove was bare ground once. I asked it to grow, every morning, for most of my life. Now you ask.',
    wrath: 'Sit down first. This is the last thing I have to teach, and I have used it once.',
  },
  // where an art is tried: a wound closed or the ground brought alive, by the spring; a thing taken in, at
  // the spring, the fire ring or the struck oak; a blow, on the withy figures
  tryLine: (art) =>
    kindOf(art) === 'absorb'
      ? 'Now show me. The spring, the fire ring or the struck oak. Take one in, and let it out at a withy figure.'
      : kindOf(art) === 'heal' || kindOf(art) === 'zone'
        ? 'Now show me. Here, by the spring. You have a scratch somewhere. Everyone does.'
        : 'Now show me. On a withy figure. I will weave it back together afterward. I always do.',

  // ---------- his squire's visit ----------
  greeting: (f) => (f.late ? `${f.Friend}. Up late. The grove is at its best now. What is it?` : `${f.Friend}. Sit down. What is it?`),
  grown: () => 'You have been keeping your days well. It shows. I have something new for you.',
  unbuilt: (art) => `The ${art.name} is not built yet. My split-log table is free. What is it?`,
  whatElse: () => 'What else? There is time.',
  rule: (f) => [
    'Every art grows with its own virtue. Mine with Mindfulness. A cut with Athleticism.',
    'A spell with Wisdom. An engine with Intelligence. Dark magic with Influence.',
    'I teach my arts as your Mindfulness reaches each one’s level. Every level after that makes them stronger.',
    'The other kinds, their own masters teach. The same way: each when its own virtue is ready.',
    'Nothing raises a virtue but real deeds of that kind. Small ones count. Log them in your journal.',
    f.title
      ? `You wear ${f.anTitle}’s colors because ${f.V} is your strongest virtue. If another passes it, they change.`
      : 'You wear the colors of your strongest virtue. If another passes it, they change.',
  ],
  nextReady: (names) => `You are ready for ${names}. Ask when you like.`,
  waitingFirst: (art) => `First build the ${art.name}, at my split-log table. One thing at a time.`,
  onlyWay: () => 'There is one way there. A day at a time, and each day on purpose.',
  allDone: () => 'You have all I can teach. Keep your days well. Every level of Mindfulness still makes it stronger.',
  noWork: () => 'Nothing today. Tend your own days. That is work enough.',
  parting: (f) => (f.wounded ? 'You are hurt. Rest does most of my work for me. Home, a meal, and your bed.' : 'Go on. Make your bed tomorrow. Everything else starts there.'),

  // ---------- another master's squire ----------
  pupilGreet: (f) => `You are ${f.m.who}’s squire. Good. ${f.m.He} will keep you busy.`,
  whereMaster: (f) => `${f.m.He} is in ${f.m.home}.`,
  crownElsewhere: (f) => `There is a crown waiting for you, I hear. ${f.m.who} will set it on your head. I will walk over for that.`,
  placeLine: () => 'My grove. The spring, the fire ring, the withy figures: anyone may use them. Mind the herb beds.',
  anySquire: (f) => `I teach the Meric’s craft to any squire with the patience for it. The work and the crown are ${f.m.who}’s.`,

  // ---------- the Coronation ----------
  crownLines: (f) => [`${f.Name}. ${f.kingAt} levels of virtue. Every one of them grown a day at a time.`, 'Nobody gave you this, and nobody can take it away. The village is ready to see it done.'],
  crownAsk: () => 'There is a crown waiting for you. Are you ready?',
  crownLater: () => 'Then when you are. A crown does not wither.',
  callOuts: (f) => ({
    caption: `The men of ${f.village} have come out to ${WHO}’s grove. Every door in the village stands open.`,
    kneel: 'Kneel.',
    over: ['You came here with nothing. You tended your days, one after another, when no one was watching.', 'By those deeds, and by no other right —'],
    rise: `— rise, King${f.name ? ` ${f.name}` : ''} of ${f.kingdom}.`,
  }),

  // ---------- an art tried before him ----------
  praise: (art) => ['There. You felt that. So did the grove.', `${art.name}. Good. Now do it again, slower.`, 'Yes. That was done on purpose. It shows.', 'Good. No hurry. Again.'],
};
