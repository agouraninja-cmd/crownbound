// Master Gervase's own words (The Four Masters): the artificer of the glade in the wood south-east
// of the village. He built siege engines for the king at Kingsholt; now he builds stranger things.
// Gruff, half-deaf from his own machines, and delighted by anyone who asks how a thing works.
//
// His trestle table, his stool and his awning stand in the glade. His great bench, his forge and
// his practice gallery are in the workshop UNDER it, behind a stone that opens to three knocks —
// and that is NEVER said to a man he has not shown the stone (`f.shown`): not to a stranger, not to
// another master's squire, not to his own before the showing — nor hinted at (no "mind the rocks").
// The words for his squire before it speak only of "where I work" and "the way in", which he is
// about to show him — not of the great bench nor the gallery, which are down there (the brief: never
// named to a man not shown the stone). Nothing but the glade is ever tried at above: his squire is
// sent down to the gallery to try an art (there are no targets in the glade).
// Every part here is read by src/ascent/mentorTalk.js (its head says what `f` holds).
// A line is within 118 letters whatever the man's name (20 letters at most).
import { masterWho } from '../../state/config.js';

const WHO = masterWho('gervase');

export const VOICE = {
  id: 'gervase',
  he: 'he',
  him: 'him',
  his: 'his',
  friend: 'lad',
  stranger: 'the craftsman',
  place: 'the glade',
  home: 'his glade, in the wood south-east of the village',
  waitsAt: 'in his glade',
  bench: (shown) => (shown ? `the great bench in ${WHO}’s workshop, under his glade` : `the bench where ${WHO} works. Ask him to show you the way`),
  // his squire only, and the stone shown afterwards by the glue: "Come. I'll show you how to get in."
  showLine: () => 'Come. I’ll show you how to get in.',
  showFirst: () => 'You don’t know the way in yet. Ask, and I’ll show you.',

  // ---------- meeting him ----------
  introduce: (f, why) =>
    why === 'crown'
      ? [`Eh? I am ${WHO}. I build things. Never built a king — but I know a good one when it’s finished.`]
      : why === 'pupil'
        ? [`Eh? Speak up. I am ${WHO}. I build things.`]
        : [`Eh? Speak up. I am ${WHO}. I built engines for the king at Kingsholt, before my ears went.`, f.squire && why === 'offer' ? 'Now I build things for myself, and train a squire when one turns up. You’re one, I hear.' : 'Now I build things for myself, and train a squire when one turns up.'],

  // ---------- a man not yet a Squire ----------
  notYet: () => 'You’re no Squire yet. Eh. Nobody starts as one.',
  teaches: () => ['Engines are mine. But I teach the lot — cuts, spells, the sorcerer’s tricks. A good master can.', 'Ask me how a thing works, and you’ll have a friend for life.'],
  mentorIs: () => [
    'A mentor? Your master. A Squire picks one, once, and that’s that. There are four of us out here.',
    'Your master teaches you everything — blades, spells, engines, the lot. Sends you on work. Crowns you, if you last.',
  ],
  becomeSquire: (f) => `Same way you build anything: one piece at a time. ${f.lv}`,
  meanwhile: () => 'Until then, keep out from under my feet. And come back when you are one.',
  peasantAgain: (f) => `Eh? Oh — you again. ${f.lv}`,
  peasantAsk: () => 'Anything else? Speak up.',
  othersLead: () => 'Three others take squires in this wood. They teach what I teach. Worse, mostly.',
  othersEnd: () => 'Go and look at them. Then come back. Ha!',

  // ---------- the offer: a Squire with no master ----------
  rankGreet: (f) => (f.squire ? 'A Squire, eh? Good. And nobody’s squire yet.' : `A ${f.rank}, and no master? Huh. Late, but there it is.`),
  offerPlace: () => 'Here in my glade, my squires learn the lot — cuts, spells, engines. Not only my own trade.',
  crownFirst: () => 'A crown waiting, eh? Your master puts it on. Pick one first.',
  offerAsk: () => 'Well? What do you want to know?',
  warnLead: () => 'Before you say yes — listen. How a thing works matters more than what it does.',
  warning: (f) => ({
    grows: 'Every art grows with its own virtue. An engine with Intelligence, a cut with Athleticism, and so on.',
    deeds: 'And only real deeds raise a virtue. Done out there, logged at the Quest Board. No shortcuts. I looked.',
    neglect: 'Let a virtue rust, and its arts stay weak. Like a gear nobody oils.',
    title: !f.tie.length
      ? `Your strongest virtue now is ${f.V}, at ${f.level}. That makes you ${f.anTitle}, and you’d dress like one.`
      : f.tieMine
        ? `Your ${f.tieWords} stand level now, at ${f.level}. Here you’d be called ${f.anTitle}.`
        : `Your ${f.tieWords} stand level now, at ${f.level}. For now you’d be called ${f.anTitle}.`,
    follows: 'If another virtue passes it, your title and your coat go with it.',
    six: 'Six arts ready to hand, any six you know. Pick them like tools.',
    one: 'One master, for good. No changing later. Pick the one you want beside you.',
  }),
  sure: () => 'Eh? Are you sure? Say it loud.',
  thinkAgain: () => 'Think, then. Measure twice.',
  notToday: () => 'Go on, then. I’ll be here, building.',
  chosen: (f) => ({
    done: `Ha! Done, then. You’re my squire, ${f.friend}. Don’t make me regret it.`,
    outfit: `${f.tie.length ? `You get ${f.anTitle}’s colors, like I said.` : `Your strongest virtue is ${f.V}, so you get ${f.anTitle}’s colors.`} Here, put it on.${f.finer ? ' Better ones come later.' : ''}`,
    crown: 'And that crown of yours. Come back when you’re ready for it, and I’ll put it on you.',
  }),
  firstLesson: () => 'Right. Your first lesson.',

  // ---------- a lesson ----------
  first: {
    artificer: 'Good! Something worth making. Listen close — and if you can’t hear me, shout. I can’t hear me either.',
    sword: 'I’m no swordsman. But a sword is a lever with an edge, and I know levers.',
    wizard: 'Spells aren’t my trade. But a spell is like an engine: you aim it, you load it, you let it go.',
    sorcerer: 'The power in you is nothing I built. Pity. I’d like to see the inside of it.',
  },
  frames: {
    artificer: ['Ha! Now you’re asking how a thing works. That is the only question worth asking.', 'Another engine. Build it slow. Use it fast.'],
    sword: ['Another cut. The knights think it’s a mystery. It’s weight and timing, nothing else.', 'Footwork. Same as a trebuchet: it’s all in what you plant first.'],
    wizard: ['A spell. I can’t do it, but I can tell you why it works when it does.', 'More of the wizards’ work. Loud, I’m told. I wouldn’t know.'],
    sorcerer: ['More of your own power. Not near my awning, if you please.', 'Sorcery. No gears in it at all. It annoys me.'],
  },
  arts: {
    springald: 'This one I built for the king at Kingsholt, ten times the size. The small ones work better.',
    arbalest: 'The great one. I built a dozen of these for the king. Mind your fingers on the crank.',
  },
  firstSpell: (f) => [
    'Here — a wand. Spells go through a wand, a spell book or a staff. X swaps which one you’re holding.',
    'Hold one, and F throws a spark. Wand’s quick, book’s thrifty, staff hits hardest. Tools for jobs.',
    f.handsNow
      ? `You’re ${f.anRank} already: your bare hand can cast the lesser spells. The great ones want the proper tool.`
      : `Once you’re ${f.anHandsFrom}, the lesser spells will come from your bare hand. The great ones never will.`,
  ],
  // where an art is tried: down in his gallery (his glade has nothing to try it on) — once his
  // squire knows the way in
  tryLine: (art, f) =>
    !f.shown
      ? 'You’ll try it where I work, once you know the way in.'
      : art.path === 'sword'
        ? 'Go down and try it in the gallery. The targets there have taken worse.'
        : art.path === 'wizard'
          ? 'Go down and try it on a target in the gallery. Not on my engines.'
          : art.path === 'sorcerer'
            ? 'Go down and try it in the gallery — and nowhere near my forge.'
            : 'Go down and see it working.',
  toBench: (art, f) => (f.shown ? `To the great bench, then. Build the ${art.name}, and bring it back working. I’ll know if it isn’t.` : `You’ll build the ${art.name} where I work. You don’t know the way there yet.`),

  // ---------- his squire's visit ----------
  greeting: (f) => (f.late ? 'Eh? Oh — you. Late, but I’m still at it. What is it?' : `Eh? Oh — ${f.friend}. What is it? Speak up.`),
  grown: () => 'Ha — you’ve been at it! I have something new for you.',
  unbuilt: (art, f) => (f.shown ? `You haven’t built the ${art.name} yet. The great bench is below. What is it?` : `You haven’t built the ${art.name} yet. What is it?`),
  whatElse: () => 'What else? Speak up.',
  which: () => 'Which one? Pick.',
  notNow: () => 'Suit yourself.',
  rule: (f) => [
    'Every art grows with its own virtue. An engine with Intelligence, a cut with Athleticism.',
    'A spell with Wisdom. A sorcerer’s power with Influence.',
    'I teach an art when its virtue reaches its level. Every level after that, it hits harder. Simple.',
    'And only real deeds raise a virtue. Done out there, logged at the Quest Board.',
    f.title
      ? `You wear ${f.anTitle}’s colors because ${f.V} is your strongest virtue. Another passes it, you change coats.`
      : 'You wear the colors of your strongest virtue. Another passes it, you change coats.',
  ],
  nextReady: (names) => `${names} — you’re ready now. Ask me.`,
  waitingFirst: (art, f) => (f.shown ? `Build the ${art.name} first. The great bench is waiting.` : `Build the ${art.name} first, once I’ve shown you the way in.`),
  onlyWay: () => 'Only one way to get there: the work. I checked.',
  allDone: () => 'That’s everything. Every art there is. Keep your virtues climbing — the arts climb with them.',
  noWork: () => 'Nothing today. Go and do your deeds.',
  parting: (f) => (f.wounded ? 'You’re bleeding on my glade. Go home and mend.' : 'Off you go. Make something of the day.'),

  // ---------- another master's squire ----------
  pupilGreet: (f) => `Eh? Oh — ${f.m.who}’s squire. I heard.`,
  whereMaster: (f) => `${f.m.He}’s in ${f.m.home}. Go and bother ${f.m.him}.`,
  crownElsewhere: (f) => `A crown for you, they say. ${f.m.who} will put it on you. Not me.`,
  placeLine: () => 'My glade. My table, my stool, my awning, and whatever I’m building this week. Mind the engine.',
  notMine: (f) => [`Teach you? No. You have a master — ${f.m.who}. One to a squire.`],

  // ---------- the Coronation ----------
  crownLines: (f) => [`${f.Name}! ${f.kingAt} levels of virtue, and every one of them made by hand.`, 'Nobody gave you this. Nobody can take it apart. The village wants to see it done.'],
  crownAsk: () => 'There is a crown waiting for you. Are you ready?',
  crownLater: () => 'Then when you are. A crown doesn’t rust.',
  callOuts: (f) => ({
    caption: `The men of ${f.village} have come out to ${WHO}’s glade. Every door in the village stands open.`,
    kneel: 'Down you go. Kneel.',
    over: ['You came here with empty hands. You built all of this yourself, a day at a time.', 'By that work, and by no other right —'],
    rise: `— rise, King${f.name ? ` ${f.name}` : ''} of ${f.kingdom}.`,
  }),

  // ---------- the stone's first showing (staged by the glue: ascent.js showTheStone) ----------
  // said only to his squire, as he is shown the way in: what he knocks on, and what follows
  showing: {
    knock: 'This is the way in. Knock on it, as you would knock on a door. Go on.',
    opens: 'Three knocks. It knows a hand.',
    below: 'It shuts behind you once you’re down. Pull the lever down there, and it opens again.',
  },

  // ---------- an art tried before him ----------
  praise: (art) => ['Ha! It works. Of course it works.', `${art.name}! Did it make a noise? I didn’t hear it. Good.`, 'Good. Now do it again, and watch what you did.', 'That is a thing well made. Again.'],
};
