// THE SMITHY'S DATA — every tuning number and every word a player reads at the smithy: the forge on the Strip's
// east side, its yard and test post, the grindstone and the smith's panel. Owner: SMITHY. PURE: it imports only the
// pure config (the city's name is READ there, never typed here) and loads in plain node. LAZY: reached only through
// the Martia chunk (src/martia/smith.js, src/ui/smith.js and src/scene/martia/sites/smithy.js import it; nothing of
// the first load may).
//
// What it holds:
//   NUMBERS   the forge's hours (worked 8–20; otherwise the apprentice minds the same panel), the figure budget
//             (RULINGS R22: two), the grindstone's act (3 seconds, how far he may step before it is cut short), the
//             test post's spring, the sparks, the hammer's ring, the call-out, the barding shown on the horse-form.
//   WORDS     the spots' labels, the smith's and the apprentice's lines (a first meeting each; the smith's remark on
//             his Athleticism, kind when it is low), the grindstone's lines, and every word of the panel: its
//             tabs, its notes, each refusal (one per reason GEAR's functions give), each toast.
// NOTHING here is a price or a rule of gear: every price, damage, share and gate is read from src/state/gear.js
// (and state.js's mutators) where it is shown. Every string is run through scripts/bench/martia-words.mjs by
// scripts/bench/smith.node.mjs ({name} and the like are filled before a line is shown, and checked filled).
import { CONFIG } from '../../state/config.js';

const CITY = CONFIG.realm.city;

export const DATA = {
  // ---------------------------------------------------------------- numbers
  hours: { abedFrom: 20, abedTo: 8 }, // the smith sleeps from 20 to 8 (ctx.clock()); the apprentice minds the forge then
  figures: { max: 2, within: 60 }, // RULINGS R22: the smith's share is two; nobody of the smithy is shown beyond 60
  show: { near: 40, far: 46 }, // the district's own things (the barding, the stone, the post, sparks) shown like the furnishing
  grind: {
    seconds: 3, // the act at the grindstone: the coins are taken and the edge honed only as these END
    leave: 1.2, // he may shift this far from where he began before it is cut short (walking off)
    spin: 11, // radians a second of the stone while it turns (it slows to rest after)
    spark: 70, // sparks a second off the stone
    throw: [1, 0.45], // their way off the rim: to the side (the stone's +x) and a little back from him, past his body
    hiss: 0.14, // seconds between two strokes of the stone's hiss
    ringAt: [0.4, 1.4, 2.4], // seconds into the act at which the steel rings on the stone
  },
  anvil: { sparks: 9, heard: 16, volume: 0.32 }, // a burst at each blow of the smith's hammer; heard within 16
  sparks: { max: 64, life: 0.45, speed: 2.6, size: 0.1, fall: 7.5 }, // the one cloud of sparks (no light)
  post: { stiff: 30, damp: 4.6, kick: 3.2, kickPer: 0.9, kickMax: 9, tiltMax: 0.35 }, // the test post's spring (the pells' own numbers)
  hail: { within: 14 }, // the smith calls out once a visit, by day, when he first comes this near
  // the barding on the horse-form: one of these by the day (ctx.clock()'s date), the smith's work on show
  form: { shows: ['bronze', 'soft-steel', 'tempered-steel', 'copper', 'titanium', 'chain', 'aluminum'], cloth: 0x8c3a2e },
  ath: [
    // his Athleticism (ctx.facts().stats.ath: a level and its fraction): the first row whose `below` is above it
    { below: 4, line: 'Thin arms are where every smith starts. Swing a hammer a season and they fill out. What can I make you?' },
    { below: 9, line: 'You carry yourself like someone who lifts things. It shows. What can I make you?' },
    { below: Infinity, line: 'Arms like a smith’s own. Whatever you lift, keep at it. Now, what can I make you?' },
  ],

  // ---------------------------------------------------------------- the people and the spots
  names: { smith: 'Garrick', apprentice: 'Kip' },
  labels: {
    name: 'Garrick’s Forge',
    forge: 'Talk to the smith', forgeNight: 'Talk to the apprentice', grindstone: 'Sharpen your blade',
    seal: 'Touch the brass fingerprint', opening: 'Watch the shields part', enter: 'Enter the Dragics’ hideout',
  },
  words: {
    // the smith, by day
    smithFirst: 'A new face! I’m Garrick, smith of this forge. Blades, armor, a keen edge, a dent beaten out: I do it all.',
    smithBack: 'Back again? The fire’s hot. What can I make you?',
    yard: 'Out back in the yard there’s a post. Hit it all you like. It pays nothing, and it won’t dull your edge.',
    // the apprentice, minding the forge at night
    pipFirst: 'Evening! I’m Kip, the apprentice. Garrick’s asleep, so I mind the forge at night. Same work, same prices.',
    // …and its twins for the small hours and the morning (data/hours.js: smith.js says the one that fits the hour)
    pipFirstAlt: [
      'You’re up late! I’m Kip, the apprentice. Garrick’s asleep, so I mind the forge at night. Same work, same prices.',
      'Morning! I’m Kip, the apprentice. Garrick’s not up yet, so I mind the forge till eight. Same work, same prices.',
    ],
    pipBack: 'Garrick’s asleep. I can sell you anything he would, at his prices.',
    // the replies (every talk has a free one: RULINGS R31)
    showWork: 'Show me your work.',
    testBlade: 'Where can I test a blade?',
    notNow: 'Not now.',
    command: 'Cast {spell} · Make Garrick touch the seal.',
    coax: 'You plant a thought in Garrick’s mind. He turns toward the shields.',
    unlock: 'The brass takes Garrick’s fingerprint. Step up to the opening and press E.',
    refused: 'Your print leaves no mark. Only Garrick’s finger fits. Lady Basilia teaches Mind Speech.',
    hint: 'Only Garrick’s fingerprint fits. Talk to him at the anvil and use {spell}.',
    asleep: 'The lock needs Garrick’s fingerprint. He works from 8 AM to 8 PM. Kip can’t open it.',
    wait: 'The shields are still moving.',
    // the one call-out (a tag over his head through ctx.hail), by day
    hail: 'Fresh steel off the anvil! Come and look.',
    // the grindstone (E at the spot 'grindstone')
    grindStart: 'You hold the blade to the turning stone. Stay put while it sings.',
    grindDone: 'Your {form} is keen again. {price} coins paid.',
    grindOff: 'You stepped away from the stone. Nothing was taken.',
    grindBusy: 'The stone is already turning.',
    grindNone: 'Take a sword or mace in hand first. The stone does nothing for a stick.',
    grindKeen: 'Your {form} is already keen. The stone would only wear it down.',
    grindCoins: 'Sharpening costs {price} coins. You have {have}.',
  },

  // ---------------------------------------------------------------- the panel (src/ui/smith.js)
  panel: {
    purse: 'Your purse',
    coins: '{n} coins',
    tabs: { buy: 'Buy', won: 'Won, never sold', gear: 'Your gear', sharpen: 'Sharpen', mend: 'Mend' },
    where: 'Gear matters in the work a master gives you, in the ring at the Dented Helm, and in whatever comes after.',
    blades: 'A blade’s metal matters in a swordsman’s arts and in anyone’s plain swing.',
    grades: { basic: 'Basic', rare: 'Rare', scarce: 'Scarce', coveted: 'Coveted', legacy: 'Legacy' },
    heads: { sword: 'Swords', mace: 'Maces', armor: 'Armor', barding: 'Horse Armor' },
    // the piece's name in a row and a toast ({m} the metal's name; smith.js pieceName writes "an" before a vowel)
    piece: { sword: 'a {m} sword', mace: 'a {m} mace', armor: '{m} armor', barding: '{m} horse armor' },
    pieceCap: { sword: 'Sword of {m}', mace: 'Mace of {m}', armor: 'Armor of {m}', barding: 'Horse armor of {m}' },
    // what a piece does, in numbers from gear.js
    doesBlade: '{keen} damage when keen, {dull} when dull. Holds its edge for {holds} blows.',
    doesArmor: 'Turns aside {share} of each blow.',
    doesArmorOutfit: 'Turns aside {share} of each blow; with your outfit, {total} in all.',
    doesBarding: 'For show today: she runs no faster for it and is hurt no less.',
    bardingNote: 'Horse armor is for show today. It looks grand, and that is all it does.',
    noHorse: 'Horse armor needs a horse. Hugh sells one at the Foregate, outside the south gate.',
    yours: 'yours',
    worn: 'worn',
    wear: 'Wear',
    forRank: 'for a {rank}',
    short: 'You need {short} more coins.',
    // the high grades: never sold, listed honestly
    wonLines: {
      scarce: 'Won by fighting out in the wide world, never bought.',
      coveted: 'Not yet found anywhere.',
      legacy: 'Not yet found anywhere.',
    },
    wonYours: 'Your won pieces',
    wonNone: 'You have won nothing of these yet.',
    wonTag: 'won',
    neverSold: 'never sold',
    // your gear
    gearNone: 'You own nothing of the smith’s work yet. Buy a piece, and it will be kept here.',
    peddler: 'Your old blade: plain soft steel, never sharpened.',
    sharpLine: 'Edge {sharp}.',
    condLine: 'Repair {cond}.',
    damageLine: '{damage} damage.',
    shareLine: 'Turns aside {share}.',
    putBy: 'Put by',
    reforge: 'Re-forge',
    reforgeIn: 'Re-forge in',
    neverReforged: 'A won piece is never re-forged.',
    // the services
    sharpenWhat: 'A blade honed at the grindstone, whatever its metal: {price} coins. Its edge comes back whole.',
    sharpenHeld: 'In your hand: {what}, edge {sharp}.',
    sharpenNoBlade: 'You have no sword or mace in hand.',
    sharpenSent: 'The grindstone stands at the front of the forge. Press E there.',
    mendWhat: 'Armor mended back to full repair: 1 coin for each hundredth of repair it has lost.',
    mendHeld: 'You wear {what}, in {cond} repair.',
    mendNone: 'You wear no armor to mend.',
    mendButton: 'Mend for {price} coins',
  },

  // ---------------------------------------------------------------- toasts and refusals (one per reason GEAR gives)
  told: {
    bought: 'Bought {what}. {price} coins paid.',
    worn: 'You now wear {what}.',
    putBy: 'You put {what} by. The smith keeps it for you.',
    reforged: 'Re-forged in {mat}. {price} coins paid.',
    mended: 'Your armor is mended. {price} coins paid.',
    why: {
      coins: 'You need {price} coins for that. You have {have}.',
      rank: 'That is for a {need}. Come back when you are one.',
      horse: 'Horse armor needs a horse. Hugh sells one at the Foregate.',
      grade: 'Nothing above rare is ever sold here.',
      unknown: 'There is no such piece.',
      none: 'There is nothing of that kind to work on.',
      won: 'A won piece is never re-forged.',
      same: 'It is already made of {mat}.',
      whole: 'Your armor is already in full repair.',
      keen: 'Your edge is already keen.',
      owned: 'You already own one of those. Wear it instead of buying another.',
      blade: 'A sword or mace is put by only when you wear another of yours in its place.',
    },
  },

  // the test world's one row (RULINGS R13): `smith`
  command: {
    usage: 'smith go | give <slot> <material> | dull | dent | won',
    about: 'The smithy: stand at the forge, get any piece free and worn, dull the blade, dent the armor, get the won pieces.',
  },

  // Hugh's second line at the Foregate to a man who owns a horse (src/folk/dealerTalk.js says it; it is here only so
  // the bench checks the very words: the two are kept the same by the bench)
  hugh: `Want her dressed up for show? The smith on the Strip in ${CITY} makes horse armor. She’ll look grand.`,
};

// a line with its {key}s filled (a key with no value is left as it is, so the bench sees it)
export function fill(text, values = {}) {
  return String(text).replace(/\{(\w+)\}/g, (m, k) => (values[k] === undefined || values[k] === null ? m : String(values[k])));
}
