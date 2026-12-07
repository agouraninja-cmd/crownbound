// Sir Warin's words (v5): the knight who keeps the training yard north-west of
// the green (by the Map's compass). Scripts for the speech box (ui/talk.js), as the folk's are: each takes
// `t` (say / pause) and `w`, what the words want of the world (below).
//   peasant(t, w)    a man not yet a Squire: who he is, and what a path is
//   choosing(t, w)   the choosing of a path — with its warning — and the first lesson
//   visit(t, w)      a squire's visit: a new art taught, what comes next, the work he has
// Plain modern English (Plain Speech); a line within about 118 letters whatever
// the name or the virtue. He pays nothing and sells nothing: he teaches.
//
// w = {
//   name        the man's name, or ''
//   rank        his rank · stats: { ath|int|wis|inf: { level } } · levelsToSquire
//   path        his path's id or null · level: his path virtue's level · learned: { id: date }
//   choose(id)  takes the path (state.js choosePath) → true
//   teach(art)  the art learned (state.js learnArt) → true · bench: true if it must be built at the bench first
//   work()      the Ascension's work: { lines: [...], replies: [{ label, run }] } from src/ascent/arc.js
//   bring(id)   the outfit put on / the first things handed over (looks only)
// }
import { CONFIG } from '../state/config.js';
import { STAT_NAMES } from '../state/state.js';
import { PATHS, PATH_ORDER, FOCI, artsOf, artStatus, nextLesson, nextLocked, an, armorTier } from '../state/paths.js';

export const WHO = `Sir ${CONFIG.knight.name}`;
const you = (w) => w.name || 'You';
const neighbor = (w) => w.name || 'friend';
const virtueOf = (id) => STAT_NAMES[PATHS[id].virtue];

// ---------- a peasant comes by ----------
export async function peasant(t, w) {
  if (!w.met) {
    await t.say(WHO, `So you’re the one who took the hovel. I am ${WHO}. I train squires here — when there are any.`);
    const what = await t.say(WHO, 'You are not one yet. But you could be.', {
      replies: ['What do you teach?', 'How do I become a Squire?'],
    });
    if (what === 0) {
      await t.say(WHO, 'Four paths. The sword. The wizard’s spells. The artificer’s machines. The sorcerer’s own power.');
      await t.say(WHO, 'One to a squire, chosen once. And each is only as strong as the real work behind it.');
    }
    await t.say(WHO, `The same way anyone becomes anything: do the work. ${levelsLine(w)}`);
    await t.say(WHO, 'Until then the pells are free. Hit them all you like. They never complain.');
    return;
  }
  await t.say(WHO, `${levelsLine(w)} Go and do your deeds, ${neighbor(w)}. I will be here.`);
}
const levelsLine = (w) =>
  w.levelsToSquire === 1 ? 'One more virtue level and you are a Squire.' : `${w.levelsToSquire} more virtue levels and you are a Squire.`;

// ---------- the choosing ----------
// The warning is the point of it: he hears how a path grows BEFORE he may say yes.
// (A man may come to it late: a save already a Knight, a Lord or a King when the paths came is
// greeted as what he is, not as a new Squire.)
export async function choosing(t, w) {
  const squire = w.rank === CONFIG.paths.minRank;
  if (!w.met) await t.say(WHO, squire ? `I am ${WHO}. I train squires — and you, I hear, are one now.` : `I am ${WHO}. I train squires here. You are past that, I hear — but not past learning.`);
  await t.say(WHO, squire ? `A Squire. Good. Then it is time you chose what kind, ${neighbor(w)}.` : `A ${w.rank}, and no path yet. Then it is past time you chose one, ${neighbor(w)}.`);
  await t.say(WHO, 'There are four paths. Each one grows out of ONE of your virtues. Hear them before you choose.');
  for (;;) {
    const pick = await t.say(WHO, 'Which would you hear about?', {
      replies: [...PATH_ORDER.map((id) => `The ${PATHS[id].name} (${virtueOf(id)})`), 'How does a path grow?', 'Not today'],
    });
    if (pick === PATH_ORDER.length + 1) {
      await t.say(WHO, 'Then think on it. The yard is not going anywhere, and neither am I.');
      return null;
    }
    if (pick === PATH_ORDER.length) {
      await rule(t, w, null);
      continue;
    }
    const id = PATH_ORDER[pick];
    const P = PATHS[id];
    const level = w.stats[P.virtue].level;
    await t.say(WHO, `The ${P.name}. ${P.line}`);
    for (const line of sentences(P.fights)) await t.say(WHO, line);
    const want = await t.say(WHO, `${P.grows} Yours stands at level ${level}.`, {
      replies: [`I choose the ${P.name}`, 'Tell me about the others'],
    });
    if (want !== 0) continue;
    // the warning: how the leveling works, and that it is for good
    await t.say(WHO, 'Before you say yes, hear how this works. I will not have you blaming me in a year.');
    await rule(t, w, id);
    const sure = await t.say(WHO, `One path, for good. There is no changing it later. Are you sure?`, {
      replies: [`I understand. I choose the ${P.name}.`, 'Let me think again'],
    });
    if (sure !== 0) continue;
    if (!w.choose(id)) return null;
    w.bring(id);
    await t.say(WHO, `Then it is done. You are ${an(P.name)} of ${CONFIG.realm.village}. Put this on — you should look the part.`, {
      aside: `You have chosen the path of the ${P.name}.`,
    });
    if (id === 'wizard') {
      await t.say(WHO, 'Three things to cast through: a wand, a spell book, a staff. X changes which one is in your hand.');
      await t.say(WHO, `The wand is quick. The book is thrifty. The staff hits hardest. Learn which you want when.`);
    }
    if (id === 'sorcerer') await t.say(WHO, 'You need nothing in your hand. Keep your weapon in one, and cast with the other.');
    if (id === 'artificer') await t.say(WHO, 'That bench by the east rail is yours now. What you learn from me, you will build there.');
    if (id === 'sword') {
      // (a Lord or a King who comes to the paths late already wears the finest there is)
      await t.say(WHO, `That is the heaviest coat I have${armorTier(w.rank) < armorTier('King') ? ', and you will get heavier ones' : ''}. You have no magic to hide behind.`);
      await t.say(WHO, 'Every art I teach strikes with what is in your hand. A trained arm makes a stick dangerous. Good steel, more so.');
    }
    await t.say(WHO, 'Now. Your first lesson.');
    return id;
  }
}

// how a path grows — said in the choosing (id: the path he is about to take) and whenever he asks
async function rule(t, w, id) {
  const P = id ? PATHS[id] : null;
  const V = P ? virtueOf(id) : 'its virtue';
  await t.say(WHO, `A path is only as strong as ${P ? `your ${V}` : V}. I teach each art when ${P ? 'it' : 'that virtue'} reaches the art’s level.`);
  await t.say(WHO, `And every level of ${P ? V : 'it'} makes every art strike harder. Level one hits like a boy. Level twenty, like a siege.`);
  await t.say(WHO, `Nothing raises ${P ? V : 'a virtue'} but real deeds of that kind, done out there and logged at the Quest Board.`);
  if (P) {
    const level = w.stats[P.virtue].level;
    const [bestKey, best] = Object.entries(w.stats).sort((a, b) => b[1].level - a[1].level)[0];
    if (bestKey === P.virtue || best.level === level) {
      await t.say(WHO, `Your ${V} is level ${level} — the strongest thing in you. That is the right reason to choose.`);
    } else {
      await t.say(WHO, `Your ${V} is level ${level}. Your ${STAT_NAMES[bestKey]} is ${best.level}. Ask yourself which you will still be doing next year.`);
    }
    await t.say(WHO, `Choose the ${P.name} and then neglect your ${V}, and you will be a poor ${P.name} for the rest of your days.`);
  } else {
    await t.say(WHO, 'So choose the path of the thing you will truly keep doing. Not the one that sounds grandest.');
  }
}

// ---------- a lesson ----------
// He teaches the art (it is learned as he finishes — nothing is lost by walking off
// under his last words: the art is his, or waits at the bench, BEFORE they are said),
// and sends the squire to try it. Returns the art taught, or null.
export async function lesson(t, w, art) {
  for (const line of art.lesson) await t.say(WHO, line);
  if (w.atBench(art)) {
    // an artificer builds what he is taught: the art is his once it is made, at the bench
    w.build(art);
    await t.say(WHO, `To the bench, then, and build the ${art.name}. Come back and show me what you have made.`, {
      aside: `Build the ${art.name} at the workbench by the east rail.`,
    });
    return art;
  }
  if (!w.teach(art)) return null;
  const more = art.id === 'rising' ? ' In the air, F is the Falling Cut.' : '';
  await t.say(WHO, tryLine(art), { aside: `You have learned ${art.name}. Press ${art.slot} to use it.${more}` });
  return art;
}
const tryLine = (art) =>
  art.path === 'sword'
    ? 'Now show me. On the pell — it has taken worse than you.'
    : art.path === 'wizard'
      ? 'Now show me. The straw butt at the west end. It has been set on fire before.'
      : art.path === 'sorcerer'
        ? 'Now show me. A pell will do. Stand a little further back than you think.'
        : 'Now show me it working.';

// ---------- a squire's visit ----------
export async function visit(t, w) {
  const P = PATHS[w.path];
  const V = virtueOf(w.path);
  // what he has to teach now — but not an artificer's device already taught and waiting at the bench
  // (w.building): that one is built before anything more is taught, and is not taught twice
  const toTeach = () => {
    const art = nextLesson(w.path, w.level, w.learned);
    return art && art.id !== w.building ? art : null;
  };
  let next = toTeach();
  const waiting = w.building ? nextLesson(w.path, w.level, w.learned) : null;
  // (w.opening: his first words when the talk has already begun — a crown put off for another day)
  let first = w.opening ?? (next ? `You have grown. ${V} ${w.level}. I have something new for you.` : waiting?.id === w.building ? unbuilt(waiting) : greeting(w));
  for (;;) {
    next = toTeach();
    const menu = [];
    if (next) menu.push({ label: `Teach me ${next.name}`, id: 'teach' });
    menu.push({ label: 'What comes next?', id: 'next' });
    menu.push({ label: 'Is there work for me?', id: 'work' });
    menu.push({ label: 'How does my path grow?', id: 'rule' });
    menu.push({ label: 'Goodbye', id: 'bye' });
    const pick = menu[await t.say(WHO, first, { replies: menu.map((m) => m.label) })].id;
    first = 'What else?';
    if (pick === 'bye') {
      await t.say(WHO, parting(w));
      return;
    }
    if (pick === 'teach') {
      const taught = await lesson(t, w, next);
      if (taught) return taught; // (off he goes to try it)
    } else if (pick === 'next') {
      await comesNext(t, w, P, V);
    } else if (pick === 'rule') {
      await rule(t, w, w.path);
    } else if (pick === 'work') {
      const done = await work(t, w);
      if (done === 'leave') return;
    }
  }
}

const unbuilt = (art) => `You have not built the ${art.name} yet. The bench is by the east rail. What is it?`;
const greeting = (w) =>
  w.hour >= 20 || w.hour < 5 ? `Late for drill, ${neighbor(w)}. But I am awake. What is it?` : `Back again, ${neighbor(w)}. Good. What is it?`;
const parting = (w) => (w.wounded ? 'You are bleeding. Bread, and your bed. Then come back.' : 'Go on, then. Do the work. It is the only thing that has ever worked.');

async function comesNext(t, w, P, V) {
  const arts = artsOf(w.path);
  const ready = arts.filter((a) => artStatus(a, w.level, w.learned) === 'ready');
  const locked = nextLocked(w.path, w.level, w.learned);
  if (ready.length) {
    if (ready[0].id === w.building) await t.say(WHO, `The ${ready[0].name} first: the bench is by the east rail. Then we will see.`);
    else await t.say(WHO, `${ready[0].name} — and you are ready for it now. Ask me to teach you.`);
    return;
  }
  if (!locked) {
    await t.say(WHO, `You have every art I can teach you. From here it is only your ${V}: each level still makes them stronger.`);
    return;
  }
  const short = locked.level - w.level;
  await t.say(WHO, `${locked.name}. ${locked.tell}`);
  await t.say(WHO, `I teach it when your ${V} is level ${locked.level}. You are at ${w.level}: ${short === 1 ? 'one more level' : `${short} more levels`}.`);
  await t.say(WHO, `And you know the only way to get them. Real ${V} — out there, not in here.`);
}

// the Ascension's work: what he has for a man of this rank (src/ascent/arc.js writes it)
async function work(t, w) {
  const job = w.work();
  for (let i = 0; i < job.lines.length - 1; i++) await t.say(WHO, job.lines[i]);
  const last = job.lines[job.lines.length - 1];
  if (!job.replies?.length) {
    await t.say(WHO, last);
    return null;
  }
  const pick = await t.say(WHO, last, { replies: job.replies.map((r) => r.label) });
  const after = job.replies[pick].run?.();
  if (after?.lines) for (const line of after.lines) await t.say(WHO, line, after.aside ? { aside: after.aside } : undefined);
  return after?.leave ? 'leave' : null;
}

// a long sentence or two cut into the box's lines: at sentence ends, each within 118 letters
function sentences(text) {
  const out = [];
  let line = '';
  for (const s of text.match(/[^.!?—]+[.!?]+|[^.!?]+—|[^.!?]+$/g) ?? [text]) {
    const piece = s.trim();
    if (line && (line + ' ' + piece).length > 116) {
      out.push(line);
      line = piece;
    } else {
      line = line ? `${line} ${piece}` : piece;
    }
  }
  if (line) out.push(line);
  return out;
}

// what the narrator says of him (main.js toasts)
// (where the yard lies is told by the Map's compass — layout.js NORTH — as the Map draws it)
export const YARD = 'the training yard, north-west of the green';
export const became = () => `You are a ${CONFIG.paths.minRank}. ${WHO} is waiting for you in ${YARD}.`;
export const owes = () => `${WHO} is waiting in ${YARD}: it is time you chose your path.`;
export const hasLesson = (art) => `${WHO} has a new art for you: ${art.name}.`;
export const toBuild = (art) => `Yours to build: the ${art.name}, at the workbench in the training yard by the east rail.`;
export const praise = (art) =>
  [`That is it. ${art.name}. Again, until you can do it tired.`, 'Good. Now do it a hundred times more.', `There. You will not forget ${art.name} now.`, 'Hm. Not bad at all. Again.'][
    Math.floor(Math.random() * 4)
  ];
export const focusLine = (id) => (id ? `${FOCI[id].name} in hand. ${FOCI[id].tell}` : null);
