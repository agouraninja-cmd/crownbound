// The Five Paths (v5's Four Paths, The Four Masters; five since The Five Virtues, 2026-12-14): the
// five ways of fighting, each grown from one virtue:
//   Athleticism → the Swordsman · Wisdom → the Wizard (spells AND sorcery: one kind since 2026-12-14)
//   Intelligence → the Artificer · Influence → the Dragic (dark magic) · Mindfulness → the Meric
// At the rank of Squire he chooses one of the five masters as his MENTOR, for the
// whole game (CONFIG.masters). Each master teaches ONLY his own kind — Sir Warin the
// swordsman's arts, Dame Idonea the wizard's, Master Gervase the artificer's, Lady
// Basilia the dragic's, Elder Oswin the meric's — to any squire, his own or another's (One Kind
// Each), so a squire may still learn all five kinds, a master a kind: each art once ITS OWN virtue
// has reached the art's level, and each strikes harder
// with every level of that virtue — so an art is only as strong as the real work
// behind it, and the arts of a virtue he neglects stay weak. His TITLE (and the
// outfit he wears) is the path of his strongest virtue (titleOf). None of it ever
// changes which real deeds count: every deed still trains whatever virtue it trains.
//
// Pure data and reckoning: loads in plain node (the smoke suite, the guide).
// The arts' effects are carried out by src/combat/arts.js; the numbers that
// belong to no one art (power a level, armor, health, the foci, the bare hand) are CONFIG.paths.

import { CONFIG } from './config.js';

export const PATH_ORDER = ['sword', 'wizard', 'artificer', 'dragic', 'meric'];

export const PATHS = {
  sword: {
    id: 'sword',
    name: 'Swordsman',
    virtue: 'ath',
    line: 'Steel, sweat and footwork. No magic at all — and a coat of good mail to make up for it.',
    fights: 'You fight up close with the weapon in your hand, and learn cuts no peasant knows. A lunge, a whirl, a blade of wind thrown from a swing, and strikes made from the air.',
    grows: 'It grows with Athleticism: lifting, sport, hard labor.',
  },
  wizard: {
    id: 'wizard',
    name: 'Wizard',
    virtue: 'wis',
    line: 'Spells and sorcery, learned by study: cast through a wand, a spell book or a staff — or thrown from your bare hand.',
    fights: 'You fight from a distance with magic you know by heart. Through your wand, book or staff a spell lands at its full strength. From your bare hand it lands softer, and is ready again sooner.',
    grows: 'It grows with Wisdom: study, reading, coursework, coding.',
  },
  artificer: {
    id: 'artificer',
    name: 'Artificer',
    virtue: 'int',
    line: 'A maker of weapons and machines: the crossbow, the snare, the fire pot, the bolt-thrower.',
    fights: 'You fight with things you have built, and win before the fight starts. The ground made cruel, the trap already set, the engine that shoots while you step aside.',
    grows: 'It grows with Intelligence: strategy, judgment, solving problems, money.',
  },
  dragic: {
    id: 'dragic',
    name: 'Dragic',
    virtue: 'inf',
    line: 'Dark magic: power over minds, over shadow, and over your own shape.',
    fights: 'You fight with your mind. You hear what a foe means to do, and bend the weak to your will. You walk unheard, step through shadow, and leave false selves behind you. In time you fly, and wear another body.',
    grows: 'It grows with Influence: business, leading, dealing with people.',
  },
  meric: {
    id: 'meric',
    name: 'Meric',
    virtue: 'mnd',
    line: 'The living world answers you: you heal, you bind and pierce with vines, and you take wood, water, fire and lightning into your own body.',
    fights: 'You are the hardest of all to bring down: the most health and the best defense of any kind. You close wounds, your own and your friends’. Seeds you throw grow into vines that hold a foe or run him through. And what stands near you, you can take into yourself and let out again.',
    grows: 'It grows with Mindfulness: making your bed, meditating, planning your day, eating well, washing, chores, journaling.',
  },
};

// The wizard's three spellcasters. Each bends a spell's power, its wait and its cost. (His bare
// hand casts every spell too, from the first day: softer, and ready again sooner — CONFIG.paths.hands.)
export const FOCI = {
  wand: { id: 'wand', name: 'Wand', power: 0.9, cooldown: 0.75, cost: 1, tell: 'Quick: spells are ready again sooner, and hit a little softer.' },
  book: { id: 'book', name: 'Spell book', power: 1, cooldown: 1.1, cost: 0.6, tell: 'Thrifty: a spell read from the page costs far less stamina, and is a little slower to gather again.' },
  staff: { id: 'staff', name: 'Staff', power: 1.3, cooldown: 1.2, cost: 1.1, tell: 'Mighty: spells hit hardest, cost a little more stamina, and take longer to gather again.' },
};
export const FOCUS_ORDER = ['wand', 'book', 'staff'];

const S = 'sword';
const W = 'wizard';
const A = 'artificer';
const D = 'dragic';
const M = 'meric';

// One row an art.
//   slot    1, 2, 3 …: its place in its path's order (the arts of a path are taught in it — six for the
//           swordsman, the artificer and the meric, twelve for the wizard, eleven for the dragic); or 'basic' (F,
//           with a spellcaster in hand) or 'air' (F in the air) — those two are never on a key. Which
//           arts he carries on the keys 1–6 is his own choice, kept in the save (state.js keysOf).
//   level   the level of its path's virtue at which its path's master will teach it
//   cost    stamina · cooldown seconds
//   cast    how it is done: anim (a pose set in playerAnim.js ARTS), time (seconds he is at it),
//           air (may be begun in the air), show (an implement drawn for it), turn (he may turn while he is at it),
//           again (pressed while it lasts, the same key ends it: a shape, a flight, a thing taken in)
//           straight (he goes the way he LOOKS, never drawn toward a foe near that line: the Shadow Step)
//           — every one of the wizard's arts may be cast from a bare hand (CONFIG.paths.hands) or a spellcaster
//   does    what happens, each piece at its moment t (seconds into the cast) — carried out by arts.js
//   weapon: true on a piece → its dmg multiplies the weapon in his hand; otherwise dmg is the art's own
//   tell    one line for the Character page · lesson: the lines that teach it (how it is done) — said by
//           its path's master, who frames it in his own voice (src/ascent/voices/)
export const ARTS = [
  // ───────────────────────── the swordsman ─────────────────────────
  {
    id: 'lunge', path: S, slot: 1, name: 'Lunge', level: 1, cost: 5, cooldown: 3,
    cast: { anim: 'thrust', time: 0.5 },
    does: [{ t: 0.14, kind: 'dash', dist: 3.4, dur: 0.16, width: 1.0, dmg: 1.6, weapon: true, knock: 3 }],
    tell: 'A thrust that carries you {dash.dist} paces forward, through whatever stands in the way.',
    lesson: [
      'A peasant swings and hopes. You will learn to arrive. Point first, back foot driving.',
      'Don’t reach with the arm. Throw your whole weight down the line and let the point lead it.',
    ],
  },
  {
    id: 'whirl', path: S, slot: 2, name: 'Whirlwind', level: 3, cost: 6, cooldown: 5,
    cast: { anim: 'spin', time: 0.62 },
    does: [
      { t: 0.18, kind: 'strike', range: 2.5, arc: 360, dmg: 1.2, weapon: true, knock: 4 },
      { t: 0.38, kind: 'strike', range: 2.5, arc: 360, dmg: 0.8, weapon: true, knock: 3 },
    ],
    tell: 'A full turn with the blade out: everything around you is cut {#strike} times and thrown back.',
    lesson: [
      'One man in front of you is a duel. Three around you is a Tuesday. This is for Tuesdays.',
      'Turn from the hips, not the shoulders. Keep the blade level and your eyes ahead of it.',
    ],
  },
  {
    id: 'rising', path: S, slot: 3, name: 'Rising Cut', level: 5, cost: 8, cooldown: 6,
    cast: { anim: 'rise', time: 0.46 },
    does: [{ t: 0.12, kind: 'strike', range: 2.2, arc: 130, dmg: 1.5, weapon: true, knock: 2, lift: 9.4 }],
    tell: 'An upward cut that takes you off the ground. In the air, F brings you down in a Falling Cut.',
    lesson: [
      'Now the one they talk about by the fire. Cut upward, and let the cut carry you off your feet.',
      'You will hang there a breath. Use it: swing again in the air and come down like a dropped anvil.',
    ],
  },
  {
    id: 'falling', path: S, slot: 'air', with: 'rising', name: 'Falling Cut', level: 5, cost: 5, cooldown: 0.4,
    cast: { anim: 'fall', time: 0.3, air: true },
    does: [{ t: 0, kind: 'plunge', speed: 17, burst: { radius: 2.4, dmg: 2.1, weapon: true, knock: 5, look: 'dust' } }],
    tell: 'F in the air: you drop blade first, and the ground around you takes the blow.',
  },
  {
    id: 'edge', path: S, slot: 4, name: 'Wind’s Edge', level: 8, cost: 9, cooldown: 5,
    cast: { anim: 'wave', time: 0.5, air: true },
    does: [{ t: 0.2, kind: 'bolt', look: 'crescent', from: 'weapon', speed: 23, range: 15, radius: 1.1, dmg: 1.3, weapon: true, pierce: 99, knock: 2 }],
    tell: 'A cut so fast the air carries it on: a blade of wind that flies {bolt.range} paces through all it meets.',
    lesson: [
      'There is no magic in this. A cut fast enough keeps going after the steel stops.',
      'Snap it. All of it at the very end. If your arm isn’t sore tomorrow, you did it wrong.',
    ],
  },
  {
    id: 'flash', path: S, slot: 5, name: 'Flash Step', level: 12, cost: 10, cooldown: 8,
    cast: { anim: 'flash', time: 0.5 },
    does: [{ t: 0.1, kind: 'dash', dist: 6.5, dur: 0.11, width: 1.3, dmg: 2.2, weapon: true, knock: 2, ghost: true }],
    tell: '{^dash.dist} paces in a blink, cutting everything you pass. Nothing can touch you on the way.',
    lesson: [
      'You have the legs for this now. One step — but all of your strength spent in it at once.',
      'They will see you here, and then see you behind them. What happened between is your business.',
    ],
  },
  {
    id: 'storm', path: S, slot: 6, name: 'Storm of Blades', level: 18, cost: 14, cooldown: 16,
    cast: { anim: 'flurry', time: 1.25 },
    does: [
      { t: 0.12, kind: 'strike', range: 2.7, arc: 150, dmg: 0.9, weapon: true, knock: 1 },
      { t: 0.26, kind: 'strike', range: 2.7, arc: 150, dmg: 0.9, weapon: true, knock: 1 },
      { t: 0.4, kind: 'strike', range: 2.7, arc: 150, dmg: 0.9, weapon: true, knock: 1 },
      { t: 0.54, kind: 'strike', range: 2.7, arc: 150, dmg: 0.9, weapon: true, knock: 1 },
      { t: 0.68, kind: 'strike', range: 2.7, arc: 150, dmg: 0.9, weapon: true, knock: 1 },
      { t: 0.82, kind: 'strike', range: 2.7, arc: 150, dmg: 0.9, weapon: true, knock: 1 },
      { t: 1.0, kind: 'bolt', look: 'crescent', from: 'weapon', speed: 24, range: 12, radius: 1.6, dmg: 2.2, weapon: true, pierce: 99, knock: 6 },
    ],
    tell: '{^#strike} cuts faster than the eye, and one more that leaves your blade as a wave of wind.',
    lesson: [
      'Few can do this: {#strike} cuts in a breath, and a last one thrown. It comes from the legs, not the arm.',
      'Don’t count the cuts. If you can count them, they are too slow. Let the last one go.',
    ],
  },

  // ───────────────────────── the wizard ─────────────────────────
  // Spells and sorcery, one kind (2026-12-14): twelve arts, taught in this order. Any of them is cast through
  // the spellcaster in his hand (FOCI) at its full strength — or from his bare hand, softer and sooner ready
  // again (CONFIG.paths.hands).
  {
    id: 'spark', path: W, slot: 'basic', name: 'Spark', level: 1, cost: 3, cooldown: 0,
    cast: { anim: 'flick', time: 0.36 },
    does: [{ t: 0.16, kind: 'bolt', look: 'spark', from: 'tip', speed: 26, range: 16, radius: 0.35, dmg: 2.2 }],
    tell: 'F with your wand, book or staff in hand: a quick spark of light, as often as you like.',
  },
  {
    id: 'firebolt', path: W, slot: 1, name: 'Firebolt', level: 1, cost: 5, cooldown: 2.5,
    cast: { anim: 'cast', time: 0.5 },
    does: [{ t: 0.24, kind: 'bolt', look: 'fire', from: 'tip', speed: 20, range: 20, radius: 0.45, dmg: 4.5, burn: { dps: 1, t: 3 } }],
    tell: 'A bolt of fire that flies {bolt.range} paces and leaves what it hits burning.',
    lesson: [
      'Fire first. It is the simplest spell there is, and the most honest: it goes where it is sent.',
      'A spell is a thing you know so well you could say it in your sleep. Point, and mean it.',
    ],
  },
  {
    id: 'wild', path: W, slot: 2, name: 'Wild Bolt', level: 2, cost: 5, cooldown: 2,
    cast: { anim: 'palm', time: 0.42 },
    does: [{ t: 0.18, kind: 'bolt', look: 'wild', from: 'off', speed: 19, range: 11, radius: 0.5, dmg: 4, spread: 0.07, knock: 2 }],
    tell: 'Raw power thrown from your open palm. Not far, not neat — and quick to come again.',
    lesson: [
      'Not every spell lives on a page. This one is your own will, thrown: an open hand is enough.',
      'Open hand. Don’t think about the spell — think about the thing you want moved. Then let go.',
    ],
  },
  {
    id: 'frost', path: W, slot: 3, name: 'Frost Shard', level: 3, cost: 6, cooldown: 4,
    cast: { anim: 'cast', time: 0.5 },
    does: [{ t: 0.24, kind: 'bolt', look: 'frost', from: 'tip', speed: 24, range: 20, radius: 0.4, dmg: 3.5, pierce: 1, slow: { k: 0.5, t: 4 } }],
    tell: 'A shard of ice that passes through the first thing it hits, and slows whatever it touches.',
    lesson: [
      'Fire is for ending a fight. Cold is for choosing where it happens.',
      'A thing that is slow is a thing you can walk away from. Remember that when there are five of them.',
    ],
  },
  {
    id: 'push', path: W, slot: 4, name: 'Force Push', level: 4, cost: 6, cooldown: 6,
    cast: { anim: 'shove', time: 0.5 },
    does: [{ t: 0.2, kind: 'burst', at: 'self', radius: 4.6, arc: 110, dmg: 2.5, knock: 9, stun: 1, look: 'force' }],
    tell: 'A shove of force from both hands: everything in front of you is thrown back and stunned.',
    lesson: [
      'You have moved a cart that did not want to move. This is the same thing, done to a wolf.',
      'Both hands. Push from your belly, the way you would shove a stuck cart.',
    ],
  },
  {
    id: 'ward', path: W, slot: 5, name: 'Ward', level: 5, cost: 8, cooldown: 14,
    cast: { anim: 'raise', time: 0.6 },
    does: [{ t: 0.3, kind: 'ward', dur: 7, guard: 0.6 }],
    tell: 'A shell of light around you: for {ward.dur} seconds, most of every blow is turned aside.',
    lesson: [
      'Mail is worn all day. A ward is worn only when it is needed — so you must know when that is.',
      'Raise it BEFORE the teeth arrive, not after. It lasts {ward.dur} seconds, about as long as a held breath.',
    ],
  },
  {
    id: 'flames', path: W, slot: 6, name: 'Burning Hands', level: 6, cost: 8, cooldown: 9,
    cast: { anim: 'fan', time: 1.7, turn: true },
    does: [{ t: 0.15, kind: 'cone', dur: 1.5, tick: 0.2, range: 4.3, arc: 70, dmg: 1.1, burn: { dps: 1.5, t: 3 }, look: 'flame' }],
    tell: 'A fan of fire from your spread fingers, held for a breath and a half. Turn to sweep it.',
    lesson: [
      'This one frightens people. It should frighten you a little too. That is how you keep your eyebrows.',
      'Thumbs together, fingers wide. Hold it and turn with it. It is over sooner than you would like.',
    ],
  },
  {
    id: 'fireball', path: W, slot: 7, name: 'Fireball', level: 8, cost: 9, cooldown: 8,
    cast: { anim: 'cast', time: 0.7 },
    does: [
      {
        t: 0.38, kind: 'bolt', look: 'fireball', from: 'tip', speed: 14, range: 18, radius: 0.6, dmg: 3,
        burst: { radius: 3, dmg: 7, knock: 4, burn: { dps: 1.5, t: 4 }, look: 'fire' },
      },
    ],
    tell: 'A ball of fire that bursts where it lands and burns everything {bolt.burst.radius} paces round.',
    lesson: [
      'This is the first of the great spells. A bare hand can throw it, but the wand, the book or the staff throws it better.',
      'It is slow in the air. Throw it where they are GOING to be. And never, ever at your own feet.',
    ],
  },
  {
    id: 'shout', path: W, slot: 8, name: 'Commanding Shout', level: 10, cost: 9, cooldown: 14,
    cast: { anim: 'roar', time: 0.7 },
    does: [{ t: 0.25, kind: 'burst', at: 'self', radius: 7.5, arc: 360, dmg: 0, fear: 4.5, look: 'shout' }],
    tell: 'One word with all your will behind it. Every foe within {burst.radius} paces turns and runs.',
    lesson: [
      'A captain can stop a rout with one word. With the power behind it, one word can break a pack.',
      'It does not matter what the word is. It matters that nothing in you doubts it.',
    ],
  },
  {
    id: 'chain', path: W, slot: 9, name: 'Chain Lightning', level: 12, cost: 10, cooldown: 10,
    cast: { anim: 'cast', time: 0.6 },
    does: [{ t: 0.3, kind: 'chain', range: 13, jumps: 4, hop: 6.5, dmg: 6.5, stun: 0.7 }],
    tell: 'Lightning that strikes the nearest foe and leaps to {chain.jumps} more, stunning each.',
    lesson: [
      'Lightning does not like to stop. Give it one enemy and it will go looking for his friends.',
      'So let them bunch up first. Patience is half of wizardry. The other half is also patience.',
    ],
  },
  {
    id: 'stormstep', path: W, slot: 10, name: 'Storm Step', level: 14, cost: 10, cooldown: 9,
    cast: { anim: 'flash', time: 0.5 },
    does: [
      { t: 0.1, kind: 'burst', at: 'self', radius: 2.4, arc: 360, dmg: 5, stun: 0.5, look: 'lightning' },
      { t: 0.12, kind: 'blink', dist: 7.5 },
      { t: 0.16, kind: 'burst', at: 'self', radius: 2.4, arc: 360, dmg: 5, stun: 0.5, look: 'lightning' },
    ],
    tell: 'You are gone in a crack of lightning and stand {blink.dist} paces on. Both places are struck.',
    lesson: [
      'There is no showing this one. You step, and the storm carries you {blink.dist} paces.',
      'Lightning where you were, lightning where you land. Try not to land in a tree.',
    ],
  },
  {
    id: 'tempest', path: W, slot: 11, name: 'Tempest', level: 16, cost: 14, cooldown: 22,
    cast: { anim: 'roar', time: 1.35 },
    does: [
      { t: 0.3, kind: 'burst', at: 'self', radius: 3.6, arc: 360, dmg: 6, knock: 5, look: 'tempest' },
      { t: 0.65, kind: 'burst', at: 'self', radius: 6, arc: 360, dmg: 6, knock: 6, look: 'tempest' },
      { t: 1.0, kind: 'burst', at: 'self', radius: 8.5, arc: 360, dmg: 6, knock: 7, stun: 0.8, look: 'tempest' },
    ],
    tell: '{^#burst} rings of storm roll out from you, each wider than the last, throwing down all they reach.',
    lesson: [
      'There is weather in you. When you are angry, the air changes. Today you change it on purpose.',
      'Let it out in {#burst} breaths. And warn anyone near you first.',
    ],
  },
  {
    id: 'starfall', path: W, slot: 12, name: 'Starfall', level: 18, cost: 14, cooldown: 22,
    cast: { anim: 'raise', time: 1.1 },
    does: [{ t: 0.5, kind: 'rain', dist: 9, radius: 4.5, count: 8, over: 2.2, burst: { radius: 2.1, dmg: 8, knock: 3, look: 'star' } }],
    tell: '{^rain.count} stars pulled down onto the ground ahead of you.',
    lesson: [
      'The last of the great spells. You do not throw it: you ask the sky for {rain.count} stars, and it sends them.',
      'Ask clearly, and then stand well back. They come down ahead of you, and they do not choose sides.',
    ],
  },

  // ───────────────────────── the artificer ─────────────────────────
  {
    id: 'crossbow', path: A, slot: 1, name: 'Crossbow', level: 1, cost: 4, cooldown: 3.2,
    cast: { anim: 'aim', time: 0.62, show: 'crossbow' },
    does: [{ t: 0.4, kind: 'bolt', look: 'quarrel', from: 'tip', speed: 36, range: 24, radius: 0.3, dmg: 5.5, knock: 2 }],
    tell: 'A quarrel from the crossbow you built: hard, flat and far. The wait is the winding of it.',
    lesson: [
      'A sword takes ten years to learn. This takes an afternoon to learn and a week to build. Build it well.',
      'Every part you cut true is a part that will not fail you. Span it with your foot in the stirrup.',
    ],
  },
  {
    id: 'caltrops', path: A, slot: 2, name: 'Caltrops', level: 3, cost: 5, cooldown: 10,
    cast: { anim: 'scatter', time: 0.5 },
    does: [{ t: 0.24, kind: 'zone', dist: 3.2, radius: 2.7, dur: 12, tick: 0.5, dmg: 0.6, slow: { k: 0.5, t: 1.2 }, look: 'caltrops' }],
    tell: 'A scatter of iron spikes on the ground ahead: whatever crosses is cut and slowed.',
    lesson: [
      'Four spikes, forged so that one always points up however it falls. Ugly. Cheap. It has won wars.',
      'Throw them where the enemy must come, then be somewhere else. The ground will do your fighting.',
    ],
  },
  {
    id: 'firepot', path: A, slot: 3, name: 'Fire Pot', level: 5, cost: 8, cooldown: 9,
    cast: { anim: 'lob', time: 0.6 },
    does: [
      {
        t: 0.3, kind: 'bolt', look: 'pot', from: 'hand', lob: true, speed: 13, range: 9, radius: 0.4, dmg: 0,
        burst: {
          radius: 2.8, dmg: 5.5, knock: 3, burn: { dps: 1.5, t: 4 }, look: 'fire',
          zone: { radius: 2.4, dur: 5, tick: 0.5, dmg: 1, burn: { dps: 1.5, t: 2 }, look: 'fire' },
        },
      },
    ],
    tell: 'A clay pot of pitch and quicklime, lobbed {bolt.range} paces: it bursts into fire that goes on burning.',
    lesson: [
      'Pitch, quicklime, a rag and a clay pot. Mix it out of doors, and you will never have to learn why.',
      'Lob it high. It bursts where it lands and the ground burns after. Mind which way the wind sits.',
    ],
  },
  {
    id: 'snare', path: A, slot: 4, name: 'Snare', level: 8, cost: 6, cooldown: 8,
    cast: { anim: 'set', time: 0.8 },
    does: [{ t: 0.5, kind: 'trap', dur: 90, radius: 0.95, root: 5, dmg: 4, max: 2, look: 'snare' }],
    tell: 'A sprung trap at your feet. The first foe into it is held {trap.root} seconds; a great boar breaks out sooner.',
    lesson: [
      'A trap is a blow you strike an hour before the fight. It never tires and it never misses.',
      'Set it where they will run, not where they stand. You may have {trap.max} set at a time.',
    ],
  },
  {
    id: 'springald', path: A, slot: 5, name: 'Springald', level: 12, cost: 10, cooldown: 30,
    cast: { anim: 'set', time: 1.0 },
    does: [{ t: 0.7, kind: 'turret', dur: 22, every: 1.5, range: 15, bolt: { look: 'quarrel', speed: 36, range: 18, radius: 0.3, dmg: 5.5, knock: 2 } }],
    tell: 'A small bolt-thrower set on the ground. For {turret.dur} seconds it shoots the nearest foe by itself.',
    lesson: [
      'A siege engine made small enough to carry: twisted rope, two arms, and a bolt laid between them.',
      'Set it down and it shoots by itself while you do something cleverer. That is the artificer’s whole craft.',
    ],
  },
  {
    id: 'arbalest', path: A, slot: 6, name: 'Great Arbalest', level: 18, cost: 14, cooldown: 20,
    cast: { anim: 'aim', time: 1.3, show: 'crossbow' },
    does: [{ t: 1.0, kind: 'bolt', look: 'heavy', from: 'tip', speed: 44, range: 30, radius: 0.6, dmg: 16, pierce: 99, knock: 8 }],
    tell: 'A steel-bowed monster wound with a crank. One bolt, {bolt.range} paces, through everything in its way.',
    lesson: [
      'A steel bow no man could span by hand, and a crank so that he need not. You made the thing that makes it possible.',
      'Wind it all the way. Line up as many of them as you can. One bolt.',
    ],
  },

  // ───────────────────────── the dragic ─────────────────────────
  // Dark magic (2026-12-14): power over minds, shadow and his own shape. Eleven arts, by Influence. Two of
  // them weigh a mind against his own: `under` is the share of HIS XP (state.js totalXp) a creature's XP
  // (CONFIG.minds) must be below for the art to take it — half for a mind commanded or a body taken, four
  // fifths for the Aura Blast.
  {
    id: 'mindspeech', path: D, slot: 1, name: 'Mind Speech', level: 1, cost: 2, cooldown: 4,
    cast: { anim: 'temple', time: 0.7 },
    does: [{ t: 0.35, kind: 'speak', range: 40 }],
    tell: 'You speak into a mind up to {speak.range} paces off, walls or no walls, and hear what it answers.',
    lesson: [
      'A voice does not need air. Think of the one you mean to reach, and say it without opening your mouth.',
      'They answer the same way. The first time, it feels like remembering something you were never told.',
    ],
  },
  {
    id: 'shadowstep', path: D, slot: 2, name: 'Shadow Step', level: 2, cost: 6, cooldown: 6,
    cast: { anim: 'flash', time: 0.45, air: true, straight: true },
    // dist paces at Influence `from`, `more` for every level after; at `anywhere`, any place he has stood before
    does: [{ t: 0.14, kind: 'port', dist: 10, more: 3, from: 2, anywhere: 20 }],
    tell: 'You step out of the world and back in ahead of you: {port.dist} paces at Influence {port.from}, {port.more} more for every level after. At Influence {port.anywhere}, crouch (C) as you step and choose any place you have stood before.',
    lesson: [
      'Behind every shadow is the same place. Step into it here, and out of it over there.',
      '{^port.dist} paces is all you can hold at first. Every level of Influence carries you farther. Mind where you come out.',
    ],
  },
  {
    id: 'hush', path: D, slot: 3, name: 'Hush', level: 3, cost: 6, cooldown: 24,
    cast: { anim: 'temple', time: 0.7 },
    // hear: the share of its notice a foe keeps while it lasts (he is unheard: it must all but see him)
    does: [{ t: 0.35, kind: 'hush', dur: 20, hear: 0.3 }],
    tell: 'You dull every ear around you. For {hush.dur} seconds nothing hears you come: a foe must all but touch you to notice you.',
    lesson: [
      'Nobody hears with their ears. They hear with their minds. Tell the minds around you there is nothing to hear.',
      'It lasts {hush.dur} seconds, and a blow ends the secret. Until then you can walk up to a wolf and count its teeth.',
    ],
  },
  {
    id: 'readmind', path: D, slot: 4, name: 'Read Mind', level: 4, cost: 3, cooldown: 3,
    cast: { anim: 'temple', time: 0.7 },
    does: [{ t: 0.35, kind: 'read', range: 22 }],
    tell: 'You look into the mind before you, up to {read.range} paces off: what it means to do, how strong it is beside you, and whether it would bend to you.',
    lesson: [
      'Look at a creature until you stop seeing it and start hearing it. What it wants. What it fears. What it will do.',
      'You will feel how strong it is beside you, too. That is worth knowing before you try to command it.',
    ],
  },
  {
    id: 'grasp', path: D, slot: 5, name: 'Unseen Hand', level: 5, cost: 7, cooldown: 6,
    cast: { anim: 'raise', time: 0.9 },
    does: [{ t: 0.3, kind: 'hurl', count: 3, every: 0.16, ring: 1.5, bolt: { look: 'stone', speed: 22, range: 18, radius: 0.4, dmg: 3.2, knock: 4, stun: 0.4 } }],
    tell: 'You move things by thinking of it: {hurl.count} stones rise from the ground around you and fly at what you look at.',
    lesson: [
      'Your hand is only a habit. Reach for a stone without it. It does not know the difference.',
      '{^hurl.count} at once is enough for now. Lift them, look at what you want struck, and let them go.',
    ],
  },
  {
    id: 'doubles', path: D, slot: 6, name: 'False Selves', level: 7, cost: 8, cooldown: 24,
    cast: { anim: 'shove', time: 0.6 },
    does: [{ t: 0.25, kind: 'decoy', count: 2, dur: 12 }],
    tell: '{^decoy.count} illusions of yourself step out of you and walk off. For {decoy.dur} seconds foes go for them as readily as for you.',
    lesson: [
      'People see what they expect to see. Give them a little more of you than there is.',
      'A false self cannot strike, and one touch ends it. But a wolf that bites air has turned its back on you.',
    ],
  },
  {
    id: 'aura', path: D, slot: 7, name: 'Aura Blast', level: 9, cost: 12, cooldown: 30,
    cast: { anim: 'roar', time: 0.8 },
    does: [{ t: 0.3, kind: 'burst', at: 'self', radius: 9, arc: 360, dmg: 0, sleep: 10, under: 0.8, look: 'aura' }],
    tell: 'Your will bursts out {burst.radius} paces round. Anyone with less than {%burst.under} of your XP drops senseless for {burst.sleep} seconds.',
    lesson: [
      'Everyone has a will. Yours is bigger than most. Stop holding it in, all at once, and see who is left standing.',
      'The weak drop where they stand, for {burst.sleep} seconds. The strong only blink. Know which is which first.',
    ],
  },
  {
    id: 'dominate', path: D, slot: 8, name: 'Dominion', level: 11, cost: 10, cooldown: 30,
    cast: { anim: 'palm', time: 0.7 },
    does: [{ t: 0.3, kind: 'thrall', range: 16, dur: 20, under: 0.5 }],
    tell: 'You take hold of a mind up to {thrall.range} paces off. If it has less than {%thrall.under} of your XP, it fights for you for {thrall.dur} seconds.',
    lesson: [
      'A weaker mind is a door left open. Walk in and take the chair. For a while, what it does is what you want.',
      'It must have less than half your strength, or it throws you out. And it remembers afterward. Be elsewhere.',
    ],
  },
  {
    id: 'shapeshift', path: D, slot: 9, name: 'Shape Shift', level: 13, cost: 10, cooldown: 30,
    cast: { anim: 'kneel', time: 0.8, again: true },
    // the shape of the creature he looks at, within `range` (a great one lends its kind's) — or `form`, with none
    does: [{ t: 0.5, kind: 'shift', form: 'wolf', range: 22, dur: 30 }],
    tell: 'You put on the shape of the creature you look at — a wolf’s, if you look at none — for {shift.dur} seconds. Its own kind take you for one of theirs until you strike, and F is its bite. The same key turns you back.',
    lesson: [
      'Your shape is a thing you were told about yourself, and believed. Tell yourself another story. A wolf’s, say.',
      'Look at a creature and take its shape: its kind will let you pass. It lasts {shift.dur} seconds. No arts while you wear it.',
    ],
  },
  {
    id: 'flight', path: D, slot: 10, name: 'Flight', level: 15, cost: 12, cooldown: 30,
    cast: { anim: 'raise', time: 0.6, again: true },
    does: [{ t: 0.4, kind: 'fly', dur: 12, height: 5, swift: 1.6 }],
    tell: 'You leave the ground: {fly.dur} seconds in the air, {fly.height} paces up, out of reach of tooth and blade. The same key sets you down.',
    lesson: [
      'The ground only holds you because you agree with it. Stop agreeing. Rise slowly, and do not look down at first.',
      'Nothing on the ground can reach you up there. It lasts {fly.dur} seconds, and the ground is patient.',
    ],
  },
  {
    id: 'bodyswitch', path: D, slot: 11, name: 'Body Switch', level: 18, cost: 14, cooldown: 45,
    cast: { anim: 'palm', time: 0.8, again: true },
    does: [{ t: 0.4, kind: 'swap', range: 16, dur: 15, under: 0.5 }],
    tell: 'You change bodies with a creature up to {swap.range} paces off that has less than {%swap.under} of your XP. For {swap.dur} seconds its body is yours, and yours stands safe where you left it.',
    lesson: [
      'The last and the darkest. You do not command the creature. You become it, and it wakes in you and cannot move.',
      'Its legs are yours, and its teeth. Walk it where you want it. After {swap.dur} seconds, each goes home.',
    ],
  },

  // ───────────────────────── the meric ─────────────────────────
  // The living world's own (2026-12-14): healing, vines, and the element at hand taken into his body. Six
  // arts, by Mindfulness. (His title's defense and health are CONFIG.paths.armor and CONFIG.paths.health.)
  {
    id: 'mend', path: M, slot: 1, name: 'Mending', level: 1, cost: 6, cooldown: 8,
    cast: { anim: 'raise', time: 0.7 },
    does: [{ t: 0.35, kind: 'heal', amount: 6, radius: 6 }],
    tell: 'You close wounds: your own, and those of every friend within {heal.radius} paces.',
    lesson: [
      'Everything alive is already trying to mend. You only lend it your whole attention, for one breath.',
      'Hands open. Breathe out slowly. Your own hurts close first, then those of any friend standing near you.',
    ],
  },
  {
    id: 'vines', path: M, slot: 2, name: 'Binding Vines', level: 3, cost: 6, cooldown: 9,
    cast: { anim: 'scatter', time: 0.5 },
    does: [
      {
        t: 0.24, kind: 'bolt', look: 'seed', from: 'hand', lob: true, speed: 14, range: 10, radius: 0.3, dmg: 0,
        burst: { radius: 3, dmg: 1, root: 5, look: 'vines' },
      },
    ],
    tell: 'A handful of seeds thrown {bolt.range} paces. Where they land vines leap up and tie every foe to the ground for {bolt.burst.root} seconds.',
    lesson: [
      'A seed is patience with a shell on it. You are going to ask it to hurry, just this once.',
      'Throw them where the foe will stand. The vines hold what they catch for {bolt.burst.root} seconds. Use them.',
    ],
  },
  {
    id: 'absorb', path: M, slot: 3, name: 'Absorb', level: 5, cost: 6, cooldown: 3,
    cast: { anim: 'kneel', time: 0.9, again: true },
    // What he may take in, within `range` of him, and carry for `dur` seconds at most: while it is part of
    // him it gives `held`; the same key lets it out as `out` (a piece like any other, struck with his power).
    does: [
      {
        t: 0.5, kind: 'absorb', range: 5, dur: 90,
        elements: {
          wood: { name: 'wood', held: { guard: 0.35 }, out: { kind: 'burst', at: 'self', radius: 5, arc: 360, dmg: 6, root: 4, look: 'vines' } },
          water: { name: 'water', held: { regen: 1 }, out: { kind: 'burst', at: 'self', radius: 6, arc: 120, dmg: 4, knock: 9, slow: { k: 0.5, t: 4 }, look: 'wave' } },
          fire: { name: 'fire', held: { sear: 1.5 }, out: { kind: 'burst', at: 'self', radius: 5, arc: 360, dmg: 7, knock: 3, burn: { dps: 1.5, t: 4 }, look: 'fire' } },
          lightning: { name: 'lightning', held: { swift: 1.35 }, out: { kind: 'chain', range: 13, jumps: 4, hop: 6.5, dmg: 7, stun: 0.8 } },
        },
      },
    ],
    tell: 'You take what stands within {absorb.range} paces into your own body — a tree, water, fire, lightning — and it is part of you until you let it out. The same key lets it out.',
    lesson: [
      'You are not apart from the wood, the water or the fire. Stand by one, breathe in, and let it come into you.',
      'A tree sinks into the ground and rises in your body. You carry it until you breathe it out. Then it strikes.',
    ],
  },
  {
    id: 'thorn', path: M, slot: 4, name: 'Thorn Spear', level: 8, cost: 9, cooldown: 10,
    cast: { anim: 'rise', time: 0.6 },
    // kill: a foe held fast or senseless is run through and dies of it — all but the great ones
    does: [{ t: 0.3, kind: 'spike', range: 14, dmg: 9, kill: true }],
    tell: 'A vine as sharp as a spear stabs up under the foe you look at, up to {spike.range} paces off. One that is held fast or senseless it kills outright — all but the greatest.',
    lesson: [
      'The same vine that holds can pierce. This is the hard lesson: a gardener prunes, and does not look away.',
      'On a foe held fast, or senseless, it is one clean thrust and over. On one that is free, it only wounds.',
    ],
  },
  {
    id: 'grove', path: M, slot: 5, name: 'Living Grove', level: 12, cost: 10, cooldown: 26,
    cast: { anim: 'raise', time: 0.9 },
    does: [{ t: 0.45, kind: 'zone', here: 'self', radius: 5, dur: 10, tick: 1, dmg: 0.5, mend: 1.5, slow: { k: 0.45, t: 1.5 }, look: 'grove' }],
    tell: 'The ground around you comes alive {zone.radius} paces round for {zone.dur} seconds. You and your friends are healed in it, and foes wade through roots.',
    lesson: [
      'Now ask the whole ground at once. Not to strike. To live, as hard as it can, all around you.',
      'Stand in it and you mend, and so do your friends. Your foes find every root in the wood round their ankles.',
    ],
  },
  {
    id: 'wrath', path: M, slot: 6, name: 'Wrath of the Wood', level: 18, cost: 14, cooldown: 24,
    cast: { anim: 'raise', time: 1.25 },
    does: [
      { t: 0.4, kind: 'burst', at: 'self', radius: 8, arc: 360, dmg: 2, root: 6, look: 'vines' },
      { t: 0.95, kind: 'spikes', radius: 8, dmg: 10, kill: true },
    ],
    tell: 'Vines burst from the ground {burst.radius} paces round, hold every foe for {burst.root} seconds, and then run each of them through.',
    lesson: [
      'I hoped you would never need this. Everything you have grown, all at once, and none of it gentle.',
      'First it holds them. Then it runs them through. Be very sure before you ask the wood for this.',
    ],
  },
];

// A number, as a sentence says it: "fifteen", "twenty-two", "six and a half" (to the nearest half).
const ONES = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
const TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
export function inWords(n) {
  const halves = Math.round(n * 2);
  const whole = Math.floor(halves / 2);
  if (!Number.isFinite(n) || whole < 1 || whole > 99) return String(n);
  const words = whole < 20 ? ONES[whole] : TENS[Math.floor(whole / 10)] + (whole % 10 ? `-${ONES[whole % 10]}` : '');
  return halves % 2 ? `${words} and a half` : words;
}

// The numbers an art's `tell` (and its lesson) gives are READ OUT OF ITS OWN ROW, so re-tuning a
// row cannot leave its words lying. A hole in the line names a piece of `does` by its kind and then
// the number wanted — `{bolt.range}`, `{bolt.burst.radius}` — or counts the pieces of a kind,
// `{#strike}`; a `^` first gives it a capital, to begin a sentence. (The first piece of that
// kind is the one read.) A `%` gives a share of one as people say it: `{%burst.under}` of 0.8 is "four fifths".
const SHARES = { 0.25: 'a quarter', 0.5: 'half', 0.75: 'three quarters', 0.8: 'four fifths' };
function told(art, line) {
  return line.replace(/\{(\^?)([#%]?)([\w.]+)\}/g, (hole, capital, mark, what) => {
    const count = mark === '#';
    const [kind, ...keys] = what.split('.');
    const pieces = art.does.filter((piece) => piece.kind === kind);
    const value = count ? pieces.length : keys.reduce((at, key) => at?.[key], pieces[0]);
    if (typeof value !== 'number' || (count && !value)) throw new Error(`paths.js: a line of ${art.id}'s asks for ${hole}, and its row has no such number`);
    if (mark === '%' && !SHARES[value]) throw new Error(`paths.js: a line of ${art.id}'s asks for ${hole}, a share paths.js has no words for`);
    const words = mark === '%' ? SHARES[value] : inWords(value);
    return capital ? words[0].toUpperCase() + words.slice(1) : words;
  });
}
for (const art of ARTS) {
  art.tell = told(art, art.tell);
  if (art.lesson) art.lesson = art.lesson.map((line) => told(art, line));
}

// v5's saves (ONE path, its six arts on the keys 1–6 in their order): what stood on each key then. The
// wizard's list has since grown to twelve, and v5's sorcerer is no path now — his arts are the wizard's.
export const V5_KEYS = {
  sword: ['lunge', 'whirl', 'rising', 'edge', 'flash', 'storm'],
  wizard: ['firebolt', 'frost', 'ward', 'fireball', 'chain', 'starfall'],
  artificer: ['crossbow', 'caltrops', 'firepot', 'snare', 'springald', 'arbalest'],
  sorcerer: ['wild', 'push', 'flames', 'shout', 'stormstep', 'tempest'],
};
// …and the title such a save holds now (settled at once by his virtues: state.js migrate): a v5 sorcerer's
// path grew from Influence, and Influence's kind is the dragic's
export const V5_TITLE = { sword: 'sword', wizard: 'wizard', artificer: 'artificer', sorcerer: 'dragic' };

// an artificer's device: taught by Master Gervase, and his only once it is built at his MENTOR's workbench
export const builtAtBench = (art) => !!art && art.path === 'artificer' && typeof art.slot === 'number';

// "a Swordsman", "an Artificer": a path's name with its article, for a sentence
export const an = (name) => `${/^[AEIOU]/i.test(name) ? 'an' : 'a'} ${name}`;

const BY_ID = Object.fromEntries(ARTS.map((a) => [a.id, a]));
export const artById = (id) => BY_ID[id] ?? null;

// a path's arts in the order they are learned: its numbered six
export const artsOf = (pathId) => ARTS.filter((a) => a.path === pathId && typeof a.slot === 'number').sort((a, b) => a.slot - b.slot);
// the arts that come with another (the Falling Cut is taught with the Rising Cut)
export const artsWith = (id) => ARTS.filter((a) => a.with === id);

// How an art stands for him: 'learned', 'ready' (its master will teach it now) or
// 'locked' (its virtue is not yet high enough). `learned` is the save's map of ids;
// `virtueLevel` is the level of the ART'S OWN path's virtue.
export function artStatus(art, virtueLevel, learned = {}) {
  if (learned[art.with ?? art.id]) return 'learned';
  // a path's basic (the Spark) comes with the first numbered art of its path
  if (art.slot === 'basic') return artsOf(art.path).some((a) => learned[a.id]) ? 'learned' : 'locked';
  return virtueLevel >= art.level ? 'ready' : 'locked';
}


// ───────────── The masters: every path's arts, each by its own virtue ─────────────
// Each master teaches his own path's arts and no other's (CONFIG.masters[id].path), to any
// squire. Within a path they come in their order (`slot`); each is taught once ITS OWN virtue
// reaches the art's level.

// The five virtues' levels from the save's stats: { ath, int, wis, inf, mnd }.
export const levelsOf = (stats) => Object.fromEntries(Object.keys(stats).map((k) => [k, stats[k].level]));

// Every numbered art (41: six, twelve, six, eleven, six), the paths in their order and each path's in its own.
export const allNumbered = () => PATH_ORDER.flatMap((id) => artsOf(id));

// The next art of a path he has not learned (its first, in order), or null when he has them all.
export function nextOf(pathId, learned = {}) {
  return artsOf(pathId).find((a) => !learned[a.id]) ?? null;
}

// What the masters can teach him now: up to five arts, one a path, in PATH_ORDER — each
// path's next, if its virtue has reached it, and each from that path's own master. `only`,
// a path id, keeps that path's alone: what ONE master can teach him. While a device waits to
// be built at the bench (`building`), no other device is taught; the other paths' arts still are.
export function teachable(levels, learned = {}, building = null, only = null) {
  const out = [];
  for (const id of PATH_ORDER) {
    if (only && id !== only) continue;
    const art = nextOf(id, learned);
    if (!art) continue;
    if ((levels[PATHS[id].virtue] ?? 0) < art.level) continue;
    if (building && builtAtBench(art)) continue;
    out.push(art);
  }
  return out;
}

// What comes after: for each path whose next art is not yet within his reach, that art,
// its virtue and the level it wants — in PATH_ORDER (`only`, a path id: that path's alone).
export function upcoming(levels, learned = {}, only = null) {
  const out = [];
  for (const id of PATH_ORDER) {
    if (only && id !== only) continue;
    const art = nextOf(id, learned);
    if (!art) continue;
    const virtue = PATHS[id].virtue;
    if ((levels[virtue] ?? 0) >= art.level) continue;
    out.push({ art, path: id, virtue, level: art.level });
  }
  return out;
}

// His TITLE: the path of his strongest virtue — the one at the highest LEVEL. A tie keeps
// the title he has (`current`); a title chosen anew (none yet, or his was passed) goes to
// the virtue at the top that is `prefer`'s (his mentor's own path), else to the one with
// the most XP toward its next level, else the first in PATH_ORDER.
// `stats` is the save's { ath: { level, xp }, … }.
export function titleOf(stats, current = null, prefer = null) {
  const levelOf = (id) => stats[PATHS[id].virtue]?.level ?? 1;
  const top = Math.max(...PATH_ORDER.map(levelOf));
  const leaders = PATH_ORDER.filter((id) => levelOf(id) === top);
  if (current && leaders.includes(current)) return current;
  if (prefer && leaders.includes(prefer)) return prefer;
  let best = leaders[0];
  let most = -1;
  for (const id of leaders) {
    const s = stats[PATHS[id].virtue] ?? { level: 1, xp: 0 };
    const k = s.xp / (CONFIG.xpPerLevel * s.level);
    if (k > most) {
      most = k;
      best = id;
    }
  }
  return best;
}

// Ranks, as the paths count them: 0 Peasant (no path yet), 1 Squire, 2 Knight, 3 Lord, 4 King.
const RANK_STEP = { Peasant: 0, Squire: 1, Knight: 2, Lord: 3, King: 4 };
export const rankStep = (rank) => RANK_STEP[rank] ?? 0;
// the armor a rank wears: 0 a Squire's, 1 a Knight's, 2 a Lord's (and a King's, under his crown)
export const armorTier = (rank) => Math.min(2, Math.max(0, rankStep(rank) - 1));
