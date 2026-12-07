// THE WORDS RULE for everything a player reads in Martia, as ONE checker that every place's node harness runs
// its lines through (the master design §9; the project notes' Plain Speech and no-religion rules). A dev tool,
// not the game. PURE: it imports nothing of the game, and importing it runs nothing and prints nothing.
// Owner: the LEAD (laid by the settle step, 2026-12-07, from the lead's own draft; a builder who finds a word
// wrongly faulted or wrongly passed says so in its report and does not edit this file).
//
//   import { checkLine, checkLines, stringsIn, lettersOf } from './martia-words.mjs';
//   checkLine('Hot pies! Hot as the forge!')                 → []  (a sound line), else what is wrong, one string a fault
//   checkLine(text, { max: 60 })                             a reply's limit instead of a speech-box line's 118
//   checkLines(listOfStrings, { max: 118, where: 'stalls' }) → how many were read; THROWS, listing every fault
//   stringsIn(DATA)                                          → every string anywhere inside a data object
//   lettersOf(text)                                          → its length as the speech box counts it
//
//   node scripts/bench/martia-words.mjs                      its self-test: `all good: …`, exit 1 on a fault
//
// WHAT IS A FAULT
//   · more than `max` letters (118: a speech-box line), a {name}-style fill counted as 8;
//   · RELIGION, and none by the back door (§9's banned list, the sweep's, and the minced oaths that stand in
//     for it), an oath by anything ("By the forge!", "I swear by …"), a feast day's name, a tomb, a tolling bell
//     (the city's CLOCK strikes the hour; the club is a wine cellar);
//   · ARCHAIC speech (Plain Speech: write it as a person would say it today);
//   · BRITISH spelling — what a player reads is spelled the American way. ONE word is the game's own and stays:
//     "plough" (the project notes: it runs through the whole game), so "plow" is the fault;
//   · a REAL place, people or time (no real year, century or country), a year-like number;
//   · things the setting does not have (gunpowder, electricity), and slang that is not of it;
//   · the city's old name; a doubled space; a double hyphen for a dash; an empty line; a line that is no string
//     at all (a row whose words are missing);
//   · XP, streak or stamina spoken of beside coins or prizes (the sacred rule): to be looked at.
// The lists are deliberately strict: a harmless idiom that trips one ("not a soul about") is to be REWORDED, not
// excused. Names of people and places are the writer's own — but a name that trips a list is another name.
import { pathToFileURL } from 'node:url';

// no religion, and none by the back door. (Single words: a plural -s / -es and a possessive are faulted too.)
const RELIGION = [
  'church', 'chapel', 'abbey', 'abbot', 'abbess', 'minster', 'cathedral', 'monastery', 'priory', 'convent', 'nunnery', 'cloister', 'monk', 'nun',
  'friar', 'priest', 'priestess', 'bishop', 'vicar', 'parson', 'rector', 'deacon', 'chaplain', 'cleric', 'clergy', 'pope', 'preacher',
  'saint', 'saintly', 'holy', 'unholy', 'holiness', 'hallowed', 'consecrated', 'god', 'goddess', 'godly', 'godforsaken', 'godsend', 'godspeed', 'goddamn', 'deity', 'almighty',
  'pray', 'prayed', 'praying', 'prayer', 'bless', 'blessed', 'blessing', 'heaven', 'heavenly', 'paradise', 'afterlife', 'deities', 'monasteries', 'heresies',
  'hell', 'hellish', 'hellfire', 'devil', 'devilish', 'demon', 'angel', 'angelic', 'soul', 'sin', 'sinned', 'sinning', 'sinner', 'sinful',
  'sermon', 'parish', 'pilgrim', 'pilgrimage', 'shrine', 'temple', 'mosque', 'synagogue', 'pagoda', 'altar', 'relic', 'miracle',
  'faith', 'worship', 'worshiped', 'worshipped', 'worshiper', 'amen', 'crusade', 'crusader', 'graveyard', 'churchyard', 'tomb', 'crypt', 'catacomb',
  'gospel', 'bible', 'scripture', 'psalm', 'hymn', 'divine', 'sacred', 'sacrament', 'religion', 'religious', 'heresy', 'heretic', 'prophet', 'messiah',
  'damn', 'damned', 'damnation', 'crucifix', 'rosary', 'steeple', 'belfry', 'penance', 'tithe', 'halo', 'christ', 'jesus',
  'christmas', 'xmas', 'noel', 'easter', 'michaelmas', 'candlemas', 'lammas', 'whitsun', 'martinmas', 'hallowmas', 'halloween', 'epiphany', 'pentecost',
  'shrovetide', 'yule', 'sabbath', 'ramadan', 'passover', 'hanukkah', 'diwali',
  'baptize', 'baptized', 'christen', 'christened', 'omen', 'heathen', 'pagan', 'idol',
  // (the independent check, 2026-12-07) what a whole-word match walks past — the banned word inside a longer one —
  // and the plain synonyms of what §9 bans ("graveyard" is banned: so is "cemetery")
  'godless', 'godlike', 'godawful', 'ungodly', 'demigod', 'godfather', 'godmother', 'godson', 'goddaughter', 'godchild', 'godparent',
  'hellbent', 'hellhole', 'hellhound', 'hellcat', 'hellion', 'soulless', 'soulful', 'soulmate', 'heavenward', 'archangel', 'daredevil', 'bedevil', 'bedeviled', 'devilry',
  'demonic', 'sainted', 'sainthood', 'priestly', 'priesthood', 'monkish', 'churchgoer', 'churchman', 'prayerful', 'miraculous', 'worshiping', 'worshipping',
  'baptism', 'christening', 'tombstone', 'gravestone', 'headstone', 'cemetery', 'mausoleum', 'sepulcher', 'sepulchre',
  'blasphemy', 'blasphemous', 'sacrilege', 'pious', 'piety', 'devout', 'congregation', 'cult', 'cultist', 'martyr', 'martyrdom', 'apostle', 'disciple',
  'cherub', 'seraph', 'templar', 'paladin', 'acolyte', 'zealot', 'missionary', 'evangelist', 'pulpit', 'chalice', 'censer', 'vespers', 'matins', 'liturgy', 'requiem',
  'benediction', 'absolution', 'confessional', 'communion', 'eucharist', 'tabernacle', 'sanctify', 'sanctified', 'sanctity', 'salvation', 'savior', 'saviour',
  'resurrect', 'resurrected', 'resurrection', 'reincarnation', 'exorcism', 'exorcise', 'purgatory', 'perdition', 'brimstone', 'hallelujah', 'alleluia', 'hosanna',
  'druid', 'shaman', 'rabbi', 'imam', 'guru', 'buddha', 'nirvana', 'karma', 'allah', 'mecca', 'koran', 'quran', 'torah', 'voodoo',
  // the minced oaths that stand in for the words above
  // ("darn" is a needle's word too: only the oath is the fault — see the phrases)
  'gosh', 'golly', 'jeez', 'geez', 'egad', 'gadzooks', 'lordy', 'heck', 'dang',
  'blimey', 'crikey', 'cripes', 'criminy', 'jiminy', 'jeepers', 'strewth', 'doggone', 'dagnabbit', 'tarnation', 'bejesus', 'begad',
];
// (two plain words that are also the calendar's and the altar's: faulted unless used in one of the plain ways below)
const RELIGION_AMBIGUOUS = ['lent', 'mass'];
const AMBIGUOUS_OK = { lent: /\blent (him|her|me|you|us|them|it|a|an|the|his|my|your|our|their|out)\b/i, mass: /\b(a|the) mass of\b/i };
const RELIGION_PHRASES = [
  'good heavens', 'pray tell', 'bless you', 'by the saints', 'by the gods', 'by jove', 'order of the', 'knightly order', 'for heaven', 'rest in peace',
  'good lord', 'lord knows', 'dear lord', 'oh lord', 'lord above', 'lord have mercy', 'goodness gracious', 'thank goodness', 'for goodness', 'goodness knows', 'my goodness',
  'feast day', 'all hallows', 'candles in rows', 'rows of candles', 'row of candles',
  'tolling bell', 'bell tolls', 'bells toll', 'bell tolled', 'bells tolled', 'toll the bell', 'tolls the hour', 'tolled the hour', 'bell tower',
  'market cross', 'stone cross', 'wayside cross', 'sign of the cross', 'crossed himself', 'crossed herself', 'crosses himself', 'crosses herself', 'burial vault',
  'i swear by', 'swear by the', 'by my oath', 'on my oath', 'upon my oath', 'is my witness', 'so help me',
  'darn it', 'darn you', 'darn right', 'gosh darn', 'well, darn',
  // (the independent check, 2026-12-07) an oath sworn ON something; an order of knights by any wording; a cross as a
  // THING that stands somewhere (to cross a square, a cross look and a crossroads are plain words and pass); the
  // minced forms of hell and the devil
  'swear on my', 'swear upon my', 'swear on the', 'swore on my', 'upon my word', 'upon my honor',
  'order of knights', 'order of knighthood', 'order of chivalry', 'knights of the order',
  'old cross', 'at the cross', 'by the cross', 'to the cross', 'village cross', 'town cross', 'high cross', 'cross of stone',
  'in blazes', 'to blazes', 'the blazes', 'the dickens', 'the deuce', 'pete’s sake', "pete's sake", 'kingdom come', 'the good book',
];
// an oath by anything, cried out: "By the forge!", "By my beard!", "By all the gears!"
// (one to three words and a shout: "By the way, …" and "By the time he got there it was gone!" are no oaths)
const OATH = /(^|[.!?…]\s+|[“"‘']\s*)by (the|my|all|every|our|his|her)( [a-z'’-]+){1,3}!/i;
// …and the same oath said quietly, with a comma, where a sentence begins: "By my beard, that is fine work.",
// "On my honor, I never touched it." (Only at a sentence's head, and only by the things an oath is sworn by: "I
// stand by my word", "it is by my hammer" and "an attempt on my life" are plain speech and pass.)
const OATH_QUIET = /(^|[.!?…]\s+|[“"‘']\s*)(by|on|upon) my (beard|sword|blade|hammer|anvil|honor|life|troth|crown|word|oath|mother['’]s \w+|father['’]s \w+)\s*[,:;—–-]/i;

// plain modern speech: nothing archaic (Plain Speech, 2026-12-02)
const ARCHAIC = ['thee', 'thou', 'thy', 'thine', 'hath', 'doth', 'dost', 'hast', 'hadst', 'didst', 'wert', 'art thou', 'ere', "'tis", "'twas", 'tis', 'twas', 'nay', 'aye', 'forsooth',
  'prithee', 'milord', "m'lord", 'milady', "m'lady", 'yonder', 'yon', 'whence', 'whither', 'wherefore', 'verily', 'anon', 'methinks', 'ye', 'oft', 'betwixt', 'naught', 'mayhap',
  'perchance', 'hither', 'thither', 'goodly', 'morrow', 'abed', 'sirrah', 'knave', 'zounds', 'huzzah', 'alas', 'fie', 'hark', 'unto', 'twain', 'beseech',
  'shalt', 'wilt', 'canst', 'wouldst', 'couldst', 'shouldst', 'mayst', 'mayest', 'knowest', 'sayest', 'goest', 'comest', 'seest',
  'goeth', 'cometh', 'maketh', 'taketh', 'giveth', 'saith', 'sayeth', 'knoweth', 'runneth', 'passeth',
  "ne'er", "o'er", "e'er", 'well met', 'heartbeats'];

// American spelling ("plough" is not here: it is the game's own word)
const BRITISH = ['colour', 'colours', 'coloured', 'colourful', 'neighbour', 'neighbours', 'neighbouring', 'neighbourhood', 'armour', 'armoured', 'armourer', 'favour', 'favours', 'favoured',
  'favourite', 'favourites', 'honour', 'honours', 'honoured', 'honourable', 'labour', 'labours', 'labourer', 'harbour', 'rumour', 'rumours', 'humour', 'flavour', 'flavours',
  'flavoured', 'savour', 'savoury', 'vigour', 'valour', 'parlour', 'odour', 'splendour', 'endeavour', 'behaviour', 'clamour', 'vapour', 'grey', 'greys', 'greyer',
  'centre', 'centres', 'centred', 'theatre', 'theatres', 'metre', 'metres', 'litre', 'litres', 'fibre', 'sabre', 'sombre', 'spectre', 'calibre', 'lustre', 'meagre', 'manoeuvre',
  'defence', 'offence', 'pretence', 'travelled', 'travelling', 'traveller', 'travellers', 'jewellery', 'jeweller', 'jewelled', 'levelled', 'marvelled', 'marvellous',
  'quarrelled', 'signalled', 'modelled', 'counsellor', 'duelling', 'duelled', 'duellist', 'duellists', 'skilful', 'wilful', 'fulfil', 'woollen',
  'whilst', 'amongst', 'towards', 'storey', 'storeys', 'kerb', 'kerbs', 'tyre', 'tyres', 'cheque', 'programme', 'aluminium', 'mould', 'sceptre', 'cosy', 'moustache',
  'draught', 'draughts', 'gaol', 'sulphur', 'practise', 'licence', 'realise', 'realised', 'recognise', 'recognised', 'apologise', 'organise', 'organised', 'specialise',
  'civilised', 'learnt', 'spelt', 'smelt of', 'queue', 'queues', 'queuing', 'fortnight',
  // (the independent check, 2026-12-07; and every word of this list is now faulted in the plural too: "harbours", "armourers")
  'armoury', 'armouries', 'colouring', 'favouring', 'honouring', 'labouring', 'neighbourly', 'flavouring', 'saviour', 'candour', 'fervour', 'rigour', 'ardour', 'rancour', 'demeanour',
  'greyish', 'greying', 'storeyed', 'gaoler', 'waggon', 'spanner', 'judgement', 'enquire', 'enquiry', 'enquiries', 'analyse', 'analysed', 'paralysed',
  'chiselled', 'rivalled', 'unrivalled', 'equalled', 'cancelled', 'labelled', 'fuelled', 'shovelled', 'tunnelled', 'channelled', 'counselled', 'revelled', 'grovelling',
  'apologised', 'organiser', 'criticise', 'emphasise', 'memorise', 'summarise', 'specialised', 'authorise', 'authorised', 'patronise', 'sympathise', 'idolise'];
const GAME_WORD = ['plow', 'plows', 'plowed', 'plowing', 'plowman']; // (the game says "plough")

// no real place, people, year or century
const REAL = ['england', 'english', 'britain', 'british', 'scotland', 'scottish', 'ireland', 'irish', 'france', 'french', 'spain', 'spanish', 'italy', 'italian', 'germany', 'german',
  'dutch', 'russia', 'russian', 'china', 'chinese', 'japan', 'japanese', 'india', 'indian', 'persia', 'persian', 'arabia', 'arabian', 'turkish',
  'america', 'american', 'europe', 'european', 'asia', 'africa', 'rome', 'roman', 'greece', 'greek', 'egypt', 'egyptian', 'viking', 'norse', 'saxon', 'norman', 'byzantine', 'samurai',
  'century', 'centuries', 'medieval', 'middle ages', 'renaissance', 'london', 'paris', 'venice', 'venetian', 'damascus', 'toledo'];

// things the setting does not have, and slang that is not of it
const MODERN = ['gun', 'gunpowder', 'pistol', 'rifle', 'cannon', 'bullet', 'electric', 'electricity', 'computer', 'phone', 'internet', 'robotics',
  'laser', 'plastic', 'okay', 'ok', 'awesome', 'guys', 'dude'];
// ("cool" is the quench's own word at a forge: only the slang is the fault)
const MODERN_PHRASES = ['cool!', "that's cool", 'that’s cool', 'so cool', 'pretty cool', 'very cool', 'really cool', 'how cool', 'way cool'];

// what the city was called until 2026-12-07
const OLD_NAME = ['hollin'];

// a word (or a phrase) standing alone — not inside a longer word; an apostrophe ends a word as a space does, so
// "god's" and "thee'll" are faulted with "god" and "thee". `more` faults a plural too (church → churches, gun → guns)
const esc = (w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const word = (w, more = false) => new RegExp(`(^|[^a-z])${esc(w)}${more ? '(?:e?s)?' : ''}($|[^a-z])`, 'i');
const TABLES = [
  ['religion', RELIGION, true], ['religion', RELIGION_AMBIGUOUS, false], ['religion', RELIGION_PHRASES, false], ['archaic', ARCHAIC, false],
  ['British spelling', BRITISH, true], ['the game says “plough”', GAME_WORD, false], ['a real place or time', REAL, true],
  ['not of this world', MODERN, true], ['not of this world', MODERN_PHRASES, false], ['the city’s old name', OLD_NAME, false],
].map(([why, list, more]) => [why, list.map((w) => [w, word(w, more)])]);

// the letters of a line as the speech box counts them: {name}-style fills are counted as 8 letters each
export const lettersOf = (text) => String(text ?? '').replace(/\{[a-z]+\}/gi, 'xxxxxxxx').length;

// → [] for a sound line, else one short string for each thing wrong with it
export function checkLine(text, { max = 118 } = {}) {
  // (a row of a talk whose words are missing — undefined, null, a number, an object — is never a sound line:
  // String(undefined) would read as the plain word "undefined")
  if (typeof text !== 'string') return [`not a line of text (${text === null ? 'null' : typeof text})`];
  const faults = [];
  const s = text;
  if (!s.trim()) return ['an empty line'];
  if (lettersOf(s) > max) faults.push(`${lettersOf(s)} letters (the limit is ${max})`);
  for (const [why, list] of TABLES) {
    for (const [w, re] of list) {
      if (!re.test(s)) continue;
      if (AMBIGUOUS_OK[w] && AMBIGUOUS_OK[w].test(s)) continue;
      faults.push(`${why}: "${w}"`);
    }
  }
  if (OATH.test(s) || OATH_QUIET.test(s)) faults.push('religion: an oath by something ("By the … !", "By my …, ")');
  if (/\b(1[0-9]{3}|20[0-9]{2})\b/.test(s) && !/\b(1[0-9]{3}|20[0-9]{2}) coins\b/i.test(s)) faults.push('a year-like number');
  if (/--/.test(s)) faults.push('a double hyphen for a dash');
  if (/\s{2,}/.test(s)) faults.push('a doubled space');
  if (/\bXP\b|\bstreak\b|\bstamina\b/i.test(s) && /\b(buy|buys|bought|sell|sells|sold|pay|pays|paid|costs?|coins?|win|wins|won|prize|prizes)\b/i.test(s)) faults.push('speaks of XP, streak or stamina beside coins or prizes (the sacred rule): check it');
  return faults;
}

// every line of a list; throws ONE Error listing every fault (so a harness fails loudly). → how many were read
export function checkLines(lines, { max = 118, where = 'lines' } = {}) {
  const bad = [];
  let n = 0;
  for (const line of lines) {
    n++;
    const f = checkLine(line, { max });
    if (f.length) bad.push(`  "${String(line).slice(0, 140)}" — ${f.join('; ')}`);
  }
  if (bad.length) throw new Error(`${where}: ${bad.length} of ${n} lines break the words rule:\n${bad.join('\n')}`);
  return n;
}

// every string found anywhere inside a data object (arrays, nested objects), for a quick sweep of a data file
export function stringsIn(value, out = []) {
  if (typeof value === 'string') out.push(value);
  else if (Array.isArray(value)) for (const v of value) stringsIn(v, out);
  else if (value && typeof value === 'object') for (const k of Object.keys(value)) stringsIn(value[k], out);
  return out;
}

// ---------- run alone: the self-test (never on an import) ----------
if (typeof process !== 'undefined' && process.argv?.[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const faults = [];
  // sound lines: none may be faulted
  const good = [
    'Hot pies! Hot as the forge!', 'The usual, {name}?', 'He lent me a hammer once.', 'Soup or stew?', 'That will be 1600 coins.',
    'A mass of gears, and every one of them turning.', 'Quench it, then let it cool on the rack.', 'The plough wants a new share.', 'Stand by the door, please.',
    'By the way, your horse is ready.', 'The clock strikes nine.', 'Her armor is for show today.', 'Welcome to Martia.', 'Don’t cross him: he holds the ladder’s top rung.',
    'The wine cellar is down the stair.', 'I toll no one. Ride on.', 'Gray stone, tall houses, and the noise of the Strip.', 'The best combat robot wins the ribbon.',
    'Your streak is your own business. Soup?', 'She darns socks at the third stall.', 'x'.repeat(118),
    // (near misses of the lists the independent check added: plain words that must stay plain)
    'Cross the square to the smithy.', 'A cross look from the cook.', 'The crossroads are busy.', 'Stand by my side.', 'By my count, that is three.',
    'An order of pies for table two.', 'Godfrey keeps the gate.', 'The faithful old horse.', 'The cook will smelt nothing today.', 'Take the stairs to the second story.',
    'I stand by my word.', 'The tongs are by my hammer, on the bench.', 'There was an attempt on my life, once.', 'By my reckoning, two days.',
  ];
  for (const g of good) if (checkLine(g).length) faults.push(`WRONGLY FAULTED: “${g.slice(0, 60)}” — ${checkLine(g).join('; ')}`);
  // bad lines: each must be faulted, and for the reason given
  const bad = [
    ['Bless you, traveller.', 'religion'], ['What the hell was that?', 'religion'], ['A fine grey morning.', 'British'], ['Thou art late.', 'archaic'],
    ['Not a soul about.', 'religion'], ['x'.repeat(119), 'letters'], ['Good heavens!', 'religion'], ['Back in 1250 it was.', 'year'],
    ['Two churches and a chapel.', 'religion'], ['God’s teeth, man!', 'religion'], ["The gods' own luck.", 'religion'], ['By the forge! That is a blade.', 'oath'],
    ['“By my beard!” he roars.', 'oath'], ['I swear by the anvil.', 'swear by'], ['The bell tolls the hour.', 'religion'], ['It is as quiet as a tomb down there.', 'religion'],
    ['Come back at Michaelmas.', 'religion'], ['He gave it up for Lent.', 'religion'], ['They went to mass.', 'religion'], ['Thank goodness you came.', 'religion'],
    ['Well met, friend.', 'archaic'], ['He is abed by nine.', 'archaic'], ['Mind the plow.', 'plough'], ['The duelling floor is free.', 'British'],
    ['Walk towards the gate.', 'British'], ['Fine Damascus steel.', 'real'], ['In the Roman style.', 'real'], ['That is so cool.', 'not of this world'],
    ['Okay, okay.', 'not of this world'], ['The road to Hollin Cross.', 'old name'], ['Two  spaces.', 'doubled space'], ['A dash -- like this.', 'double hyphen'],
    ['Win the race and gain 20 XP.', 'sacred'], ['   ', 'empty'], ['Three guns and a cannon.', 'not of this world'], ['Darn it, the pot boiled over.', 'religion'],
    // (the independent check's: the banned word inside a longer one, the plain synonym, the oath with a comma)
    ['A tombstone, cracked.', 'religion'], ['The old cemetery gate.', 'religion'], ['A godless hour to be up.', 'religion'], ['A daredevil on a gray mare.', 'religion'],
    ['By my beard, that is fine work.', 'oath'], ['On my honor, I never touched it.', 'oath'], ['“Upon my word, a fine horse.”', 'religion'], ['I swear on my life it was here.', 'religion'],
    ['The Order of Knights meets here.', 'religion'],
    ['Meet me at the old cross.', 'religion'], ['What in blazes was that?', 'religion'], ['A miraculous escape.', 'religion'], ['Hallelujah, the pies are out.', 'religion'],
    ['Two armourers on this street.', 'British'], ['The harbours are full.', 'British'], ['The city armoury is shut.', 'British'], ['A chiselled edge.', 'British'],
    [undefined, 'not a line'], [null, 'not a line'], [7, 'not a line'], [{ text: 'Soup?' }, 'not a line'],
  ];
  for (const [b, why] of bad) {
    const f = checkLine(b);
    const shown = String(typeof b === 'string' ? b : JSON.stringify(b)).slice(0, 60);
    if (!f.length) faults.push(`WRONGLY PASSED: “${shown}”`);
    else if (!f.some((x) => x.toLowerCase().includes(why.toLowerCase()))) faults.push(`FAULTED FOR THE WRONG REASON: “${shown}” — ${f.join('; ')} (wanted: ${why})`);
  }
  // the master design §9's own banned list (and the project notes' no-religion rule), ONE WORD AT A TIME: each, alone
  // in a plain sentence, must be faulted as religion — so that no word of the list can be dropped unseen
  const NINE = ['church', 'chapel', 'abbey', 'minster', 'monk', 'nun', 'priest', 'bishop', 'saint', 'holy', 'god', 'gods', 'pray', 'prayer', 'bless', 'blessing',
    'heaven', 'heavens', 'hell', 'devil', 'angel', 'soul', 'sin', 'sermon', 'parish', 'pilgrim', 'shrine', 'temple', 'altar', 'relic', 'miracle', 'faith', 'worship', 'amen',
    'good heavens', 'pray tell', 'bless you', 'by the saints', 'crusade', 'graveyard', 'holy day', 'feast day', 'burial vault', 'candles in rows', 'tolling bell', 'market cross'];
  for (const w of NINE) if (!checkLine(`It is the ${w} of it.`).some((f) => f.startsWith('religion'))) faults.push(`WRONGLY PASSED: §9’s banned “${w}”, alone in a line`);
  // the helpers
  if (lettersOf('Hello, {name}.') !== 16) faults.push(`lettersOf counts a fill as ${lettersOf('Hello, {name}.') - 8}, not 8`);
  if (checkLine('x'.repeat(61), { max: 60 }).length !== 1 || checkLine('x'.repeat(60), { max: 60 }).length !== 0) faults.push('checkLine does not take a limit of its own');
  const found = stringsIn({ a: 'one', b: ['two', { c: 'three', n: 4 }], d: null });
  if (found.join() !== 'one,two,three') faults.push(`stringsIn found ${found.join()}`);
  if (checkLines(['Soup or stew?', 'Hot pies!'], { where: 'self-test' }) !== 2) faults.push('checkLines does not say how many lines it read');
  let threw = '';
  try {
    checkLines(['Soup or stew?', 'Bless you.', 'Good heavens!'], { where: 'self-test' });
  } catch (e) {
    threw = e.message;
  }
  if (!/^self-test: 2 of 3 lines/.test(threw)) faults.push(`checkLines does not throw with every fault listed: “${threw.split('\n')[0]}”`);
  if (faults.length) {
    console.error(`THE WORDS RULE: ${faults.length} FAULT${faults.length === 1 ? '' : 'S'}\n  · ${faults.join('\n  · ')}`);
    process.exit(1);
  }
  console.log(`all good: the words rule passes ${good.length} sound lines, faults ${bad.length} bad ones each for its own reason and each of §9’s ${NINE.length} banned words alone, and its helpers count, sweep and throw as they say`);
}
