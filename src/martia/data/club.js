// THE DENTED HELM'S DATA — src/martia/data/club.js. Owner: CLUB. PURE (no DOM, no three): every tuning number of
// the bar and the knights' club and EVERY WORD a player reads there (the club's district src/martia/club.js and
// its site src/scene/martia/sites/bar.js read it; the bench scripts/bench/club.node.mjs runs every string through
// scripts/bench/martia-words.mjs). LAZY: reached only through the Martia chunk.
//
// Plain modern American English; a speech-box line ≤ 118 letters, a reply ≤ 60; no religion, no real place or
// year. A line that fills in his name has a second form that reads without one (facts().name may be ''). Fills:
// {name} his name · {knight} a knight's short name ("Sir Merrick") · {n} a number · {deed} his own words, quoted ·
// {a} {b} the dice.

// ------------------------------------------------------------------------------------------------ the numbers
export const NUMBERS = {
  near: 60, // his people are made, stepped and shown only while he is within this of the bar's ground
  figures: { bar: 8, vault: 6 }, // the most of this district's people shown at once (R22): never both rooms at once
  // (the bar room: five by day, and three drinkers at night — RULINGS R43, review 5-9; the glue's R39 cap of 15
  // figures in any view stands over it)
  drinkers: { from: 18, to: 2 }, // the night's three drinkers sit in the bar room from this hour to that (it wraps)
  price: 4, // a drink or a barley water
  minStamina: 60, // no bout begins with less
  touches: 3, // first to three
  untouchable: 1.2, // seconds after any touch when neither side can score
  stakes: [0, 5, 10, 15], // the ladder bout's stakes, at evens
  fade: 0.8, // seconds of dark going down the stair or up it, and into the ring
  ladderPerDay: 1,
  gossipPerDay: 5, // the lines of gossip a day (picked by a seed of the date)
  showEvery: 0.6, // seconds between two looks at whether the knights' show bout may begin
  clashNear: 14, // the show bout's clash is heard within this of him
  sitTalkAfter: 0.6, // seconds after he sits before the table talks to him
};

// the five rungs of the ladder (windup / cooldown / speed / open), and the fifth's feint: one windup in four broken off.
// Tuned by a human hand (RULINGS R38; PEOPLE, 2026-12-15: scripts/bench/duel-hand.mjs, proved in spar.node.mjs and
// club.node.mjs): a patient man at the keys who sees it a quarter of a second late wins rungs 1–4 every time and the
// fifth about two bouts in three; at a fifth of a second, all five. Rung 4's window was 0.5 and rung 5's 0.4 (and
// its windup 0.4): no man who sees it late can step in, turn and land a swing (0.19 s) inside those.
export const RUNGS = [
  { windup: 0.7, cooldown: 2.0, speed: 4.0, open: 1.0 },
  { windup: 0.6, cooldown: 1.8, speed: 4.3, open: 0.8 },
  { windup: 0.52, cooldown: 1.6, speed: 4.6, open: 0.65 },
  { windup: 0.45, cooldown: 1.4, speed: 4.9, open: 0.6 },
  { windup: 0.38, cooldown: 1.2, speed: 5.2, open: 0.6 },
];
export const FEINT = { every: 4, at: 0.5 }; // the fifth rung: one windup in each run of `every` broken off at `at` of it

// ------------------------------------------------------------------------------------------------ the knights
// In the ladder's order (rung 1 … 5). `look` names the duelist's row in foeMesh.js; `dress` is his townfolk look
// (the same heraldry); `post` 'ring' | 'seat0' | 'seat1' | 'casksS' | 'casksN' says where he stands or sits.
export const KNIGHTS = [
  {
    key: 'corwin',
    name: 'Sir Corwin Ashby',
    short: 'Sir Corwin',
    label: 'Talk with Sir Corwin',
    look: 'duel-1',
    dress: { field: 0x3f5f8a, tincture: 0xe8e2d0, device: 'chevron', chin: 'short' },
    post: 'ring',
    manner: 'brisk and fair: he keeps the ring',
    lines: [
      'Corwin Ashby. I keep the ring. Fair bouts, clean touches, and nobody leaves here bleeding.',
      'Watch his windup. The moment his blow comes, he is open. That is your moment too.',
      'I have refereed a thousand bouts in this cellar. I have only lost my temper twice.',
    ],
  },
  {
    key: 'edric',
    name: 'Sir Merrick Mallow',
    short: 'Sir Merrick',
    label: 'Talk with Sir Merrick',
    look: 'duel-2',
    dress: { field: 0x2f6b4a, tincture: 0xc9a43a, device: 'bars', chin: 'short' },
    post: 'seat0',
    manner: 'jolly',
    lines: [
      'Sit, sit! The bench is warm and the wine is cheap. Well, cheap for a cellar.',
      'Ha! Another knight! Every new face is one more man to laugh at my jokes.',
      'Have you heard the one about the lord of Wendham and his mill wheel? No? He has. Many times.',
    ],
  },
  {
    key: 'roland',
    name: 'Sir Talbot Teague',
    short: 'Sir Talbot',
    label: 'Talk with Sir Talbot',
    look: 'duel-3',
    dress: { field: 0x7a2f2a, tincture: 0xc9a43a, device: 'chevron', chin: 'long' },
    post: 'casksS',
    manner: 'proud of his mustache',
    lines: [
      'Admire it if you like. Six years of care, this mustache. It has never lost a bout.',
      'I wax it with beeswax and a drop of lamp oil. Don’t tell Sir Hamon. He would only tease.',
      'In the ring, keep your chin up. It keeps the mustache out of harm’s way.',
    ],
  },
  {
    key: 'piers',
    name: 'Sir Hamon Hartley',
    short: 'Sir Hamon',
    label: 'Talk with Sir Hamon',
    look: 'duel-4',
    dress: { field: 0x5a4a6e, tincture: 0xe8e2d0, device: 'bars', chin: 'none' },
    post: 'seat1',
    manner: 'dry wit',
    lines: [
      'Hamon Hartley. I would get up, but the bench and I have an understanding.',
      'Sir Talbot’s mustache has its own chair at this table. We are not allowed to sit in it.',
      'I hear everything said in this cellar. Most of it twice. Some of it I even remember.',
    ],
  },
  {
    key: 'osric',
    name: 'Sir Ewart Thorne',
    short: 'Sir Ewart',
    label: 'Talk with Sir Ewart',
    look: 'duel-5',
    dress: { field: 0x1f2a36, tincture: 0xb8bcc0, device: 'chevron', chin: 'long', hair: 0xb4b4b0, beard: 0xb4b4b0 },
    post: 'casksN',
    manner: 'the old gray master',
    lines: [
      'Ewart Thorne. I held a sword before your father could walk. My knees remember every bout.',
      'Watch the man’s shoulders, not his blade. The shoulders tell you what is coming.',
      'Strike when he is open, not when you are impatient. Patience wins more bouts than strength.',
      'I am the last rung of the ladder. Most never reach me. The ones who do, I remember.',
    ],
  },
];

// ------------------------------------------------------------------------------------------------ the bar room
export const BAR = {
  barkeep: {
    name: 'Alys',
    meet: 'martia:club-barkeep',
    hello: 'Welcome in! An ale or a barley water? Four coins, either one.',
    replies: { ale: 'An ale, please.', barley: 'A barley water, please.', no: 'Not now.' },
    ale: 'There you are. Mind the foam, it bites.',
    barley: 'Barley water, cold from the cellar. A good choice at any hour.',
    short: 'That’s four coins, friend. Come back when your purse is a little heavier.',
    bye: 'Any time. I’ll be right here.',
  },
  doorman: {
    name: 'Garth',
    meet: 'martia:club-doorman',
    hello: 'Hello, friend. The stair goes down to the knights’ club, and it’s for knights only.',
    short: 'You’re {n} levels short of Knight. Come back when you’ve made it, and I’ll hold the door.',
    shortOne: 'You’re one level short of Knight. So close! Come back soon, and I’ll hold the door.',
    unsworn: 'You have the levels, but not the title yet. Come back once you’ve been made a knight.',
    // his first pass, in his own rank's words (RULINGS R43, review owner-6: a Lord is no "A knight!")
    welcome: {
      knight: 'A knight! Welcome to the club under the Dented Helm. You’re a member now, for good.',
      lord: 'My lord! You honor our little stair. Welcome to the club under the Dented Helm. You’re a member now, for good.',
      king: 'Your Majesty! Here, at the Dented Helm? Welcome to the club downstairs. You’re a member now, for good.',
    },
    welcome2: 'Mind the stair. And what’s said down there stays down there.',
    reply: 'Fair enough.',
  },
  patrons: [
    {
      name: 'Hetty',
      lines: [
        'The carts from Saltmouth came in late again. Fish all over the east road, I hear.',
        'My husband says he’ll be a knight one day. He says it every night, right about here.',
      ],
    },
    {
      name: 'Old Rudd',
      lines: [
        'I sat at this table before the helm on the sign got its dent. Don’t ask me how it got it.',
        'They say the dent was a lord’s head. Others say it was the other way around. I say more ale.',
      ],
    },
    {
      name: 'Wenna',
      lines: [
        'The knights downstairs talk about the lords all night, they say. I’d give a lot to listen in.',
        'Garth won’t let me down the stair. I asked nicely. I asked rudely. Same answer.',
      ],
    },
  ],
};

// ------------------------------------------------------------------------------------------------ the club's talk
// THE GOSSIP — the old king at Kingsholt (never named) and the lords known by their seats: fond, rude, funny, never cruel.
export const GOSSIP = [
  'The old king at Kingsholt fell asleep at his own feast again. Snored right through the toast to his health.',
  'They say the king still counts the silver spoons himself after every dinner. All of them. Twice.',
  'The king has a new crown. Same as the old one, but heavier. He says it helps him think.',
  'The lord of Fellgate rides to court with soot on his collar and calls it the mark of honest work.',
  'Fellgate’s lord tried to dig a mine under his own garden. Found a well and three of his own boots.',
  'Fellgate’s lord laughs like a rockfall. You hear it first, and then you feel it in your boots.',
  'The lady of Saltmouth can smell a bad herring across the harbor. Her husband can’t, sadly for him.',
  'The lord of Saltmouth names every ship after his wife. There are eleven ships. She hates every name.',
  'Saltmouth’s lord sailed out to see a whale once. Came back with a cold and a very small fish.',
  'In Saltmouth they pay the lord in salt fish. His cellar smells like low tide all year round.',
  'The lord of Wendham feeds the ducks on the Wend every morning. The ducks think they own the town now.',
  'Wendham’s lord built a new watermill, then forgot which way the river runs. The miller set him right.',
  'They say Wendham’s lord writes poems about his mill wheel. Long ones. He reads them aloud at dinner.',
  'The lord of Coldbrook wears three cloaks in summer. In winter he wears four and a sheep.',
  'Coldbrook’s lord counts his sheep at night to fall asleep. Trouble is, he owns twelve thousand.',
  'Coldbrook sent the king a wheel of cheese so strong the guards wouldn’t carry it inside.',
  'The king asked Coldbrook for wool. Coldbrook sent wool, a shepherd and a very confused dog.',
  'Fellgate and Saltmouth argued at court over whose town smells worse. The king said both. He was right.',
  'The king’s new horse won’t let him mount from the left. Or the right. He walks a good deal these days.',
  'At the last council the king asked for a short meeting. It ran past midnight. Wendham read a poem.',
  'The lord of Saltmouth has a parrot that only says “More salt.” He says it’s the cleverest bird alive.',
  'Fellgate’s lord challenged the king’s cook to a pie contest. Lost, and ate every pie to prove a point.',
  'The king keeps a list of who bowed lowest at his birthday. Wendham’s lord bowed so low he tipped over.',
  'Coldbrook’s lord came to court in new boots. They squeaked every step. The king had him walk the hall twice.',
  'The lady of Wendham runs that town, and everyone knows it but the lord. He’s happier that way.',
  'Saltmouth’s lord says he can steer a ship by moonlight. His captains say so too, but quietly.',
  'The king tried to learn the lute this winter. The palace cats have moved to the stables.',
  'Fellgate’s lord has a beard you could lose a hammer in. His smiths say they have, twice.',
  'Coldbrook’s lord can name every one of his sheep. He can’t remember his own nephews’ names.',
  'The king’s taster says the soup at Kingsholt is the best in the land. He would know. He eats it first.',
  'Wendham’s lord fell in the river at the mill feast. Said he meant to. Nobody believed him, but we clapped.',
  'The lords raced to the king’s gate last spring. Saltmouth came last. He stopped to buy fish.',
  'When the king laughs, the whole court laughs. When he sneezes, they sneeze too, just to be safe.',
  'Fellgate’s lord brought the king a lump of iron as a gift. The king uses it to hold his door open.',
  'Coldbrook’s lord says the moor wind keeps him young. It has done fine work on his ears, anyway.',
  'The lord of Saltmouth got seasick in a rowboat in the harbor. On a calm day. Tied to the dock.',
  'The king’s beard is so long now that a page carries the end of it on feast nights. A very tired page.',
  'Wendham’s lord asked the king for a bridge. The king sent a rowboat and a note: “Close enough.”',
  'Fellgate’s lord wears his old mining helmet to bed. His wife says it’s the only time he’s quiet.',
  'Coldbrook’s lord tried to dance at the king’s feast. Three people stepped aside, and one fell in the soup.',
  'Saltmouth and Wendham both claim the best eel pie. The king tried both and has not been the same since.',
  'The old king can still beat any of us at chess. He just takes the whole afternoon to do it.',
  'They say the king hides sweets in his crown. That would explain why he’s so fond of hats.',
  'Coldbrook’s lord sends the king a poem every winter. It’s always about the cold. It’s always long.',
  'Fellgate’s lord shaved half his beard for a wedding, lost heart, and went just like that.',
  'The king once knighted a man by mistake while swatting a fly. The man was thrilled. So was the fly.',
];

// …and when the member who sits is a Lord or a King: the table hushes for ONE line, then knows him
export const HUSH = {
  lord: '…and the harvest looks fine, and what lovely weather we’re having, my lord. Truly lovely.',
  king: '…and the harvest looks fine, and what lovely weather we’re having, Your Majesty. Truly lovely.',
  known: 'Oh, it’s only {name}. He was one of us before he was one of them. Carry on.',
  knownNameless: 'Oh, it’s only our old friend. He was one of us before he was one of them. Carry on.',
};
// the gossip, some of it now about HIM (kindly): each with a form that reads without his name
export const TEASE = [
  { named: '{name} used to sit right there and grumble about the lords. Now look at him.', nameless: 'He used to sit right there and grumble about the lords. Now look at him.' },
  { named: 'Careful what you say, lads. {name} might put us all to work building a bridge.', nameless: 'Careful what you say, lads. Our friend here might put us all to work building a bridge.' },
  { named: 'Remember when {name} lost three bouts in a row to Sir Ewart? He blamed his boots.', nameless: 'Remember when our friend lost three bouts in a row to Sir Ewart? He blamed his boots.' },
  { named: 'Does all that fine cloth itch, {name}? It looks like it itches.', nameless: 'Does all that fine cloth itch, friend? It looks like it itches.' },
  { named: '{name} still owes Sir Merrick a drink from before he went up in the world. We haven’t forgotten.', nameless: 'Our friend still owes Sir Merrick a drink from before he went up in the world. We haven’t forgotten.' },
  { named: 'Tell us, {name}, do the great and grand really talk about the weather all day?', nameless: 'Tell us, friend, do the great and grand really talk about the weather all day?' },
  { named: 'Mind your manners, Hamon. {name} dines with the great and grand now. He might tell on you.', nameless: 'Mind your manners, Hamon. Our friend dines with the great and grand now. He might tell on you.' },
];

// the table's talk (by E at a table, and as he sits down at one)
export const TABLE = {
  open: 'Pull up a bench. What will it be?',
  replies: { news: 'Any news of the lords?', toast: 'A toast!', dice: 'Throw the dice.', boast: 'Boast of today.', no: 'Not now.' },
  noMore: 'That’s all the news for today. Come back tomorrow, and we’ll have made up some more.',
  who: { you: 'You', room: 'The table' },
};
// a toast: his line, and the room answers
export const TOASTS = [
  { lead: 'To the Dented Helm, and every dent in it!', answer: 'Every dent in it!' },
  { lead: 'To the lords: long may they not hear us!', answer: 'Long may they not hear us!' },
  { lead: 'To Sir Ewart’s knees, still working after all these years!', answer: 'Still working!' },
  { lead: 'To Alys upstairs, who truly runs this house!', answer: 'To Alys!' },
  { lead: 'To friends at the table and fair foes in the ring!', answer: 'Friends and foes!' },
  { lead: 'To Sir Talbot’s mustache, the finest in the land!', answer: 'The finest in the land!' },
];
// a throw of two dice, for nothing at all ({a} and {b} the dice)
export const DICE = {
  sixes: 'Two sixes! The table groans. Sir Hamon checks the dice for lead and finds none.',
  ones: 'Two ones. Sir Merrick laughs so hard he spills his wine. The dice don’t seem to mind.',
  double: 'Double {a}s! Sir Merrick slaps the table and nearly spills his wine.',
  high: '{a} and {b}. A fine throw, and for nothing at all, as the house rules say.',
  low: '{a} and {b}. Sir Talbot throws after you and beats it by a whisker of his mustache.',
  mid: '{a} and {b}. Middling. The dice go around the table and come back to you.',
};
// the boast: today's done deed, read aloud as he wrote it (a quotation, never a sentence built on it)
export const BOAST = {
  named: 'A toast to {name}! Done today: “{deed}”.',
  nameless: 'A toast to our friend! Done today: “{deed}”.',
  none: 'Nothing done today yet? Then tomorrow’s boast will be twice as loud. We’ll save you a seat.',
  answer: 'Hear, hear!',
  cut: '...', // a long deed is cut at a word and closed with this
};

// ------------------------------------------------------------------------------------------------ the challenge
export const CHALLENGE = {
  fresh: 'Fancy a bout? The ladder starts with me: five rungs, five of us, one ladder bout a day.',
  next: 'Next on your ladder is {knight}. One ladder bout a day, and today’s is still yours.',
  // (friendly bouts cost no coins, but every bout wears the gear as a real fight does: RULINGS R43, review gap2-2)
  doneToday: 'You’ve had today’s ladder bout. Friendly bouts against men you’ve met cost no coins, but they wear your gear.',
  beaten: 'You’ve beaten all five of us. Friendly bouts only now, and we’re glad of every one.',
  tired: 'You look worn out, friend. Rest and eat first. No bout here below 60 stamina.',
  busy: 'One bout at a time, friend. Let this one finish first.',
  replies: { ladder: 'Ladder bout.', friendly: 'Friendly bout.', rules: 'What are the rules?', no: 'Not now.' },
  rules: [
    'First to three touches wins. He is open right after his blow, hit or miss, from behind, or while stunned.',
    'Any other blow or spell from his front, he parries, and it does nothing to him. We score touches, not wounds.',
    // (only a plain swing counts toward the blade's parry-break, never an art: RULINGS R46, club.js onHit)
    'Now and then a plain swing of a keen blade of good metal wears through his guard. An art never does.',
    // (what the ring refuses, every kind of it, as How to Play names it: RULINGS R44; club.node.mjs reads arts.js)
    'Steel and spells in the ring. No engines, snares or fire pots, no groves or false selves, no flying off or vanishing.',
    'No changing shape, and his mind and body are his own. A shout scores nothing here.',
    'One ladder bout a day, at a stake of your choosing. Friendly bouts against men you’ve met cost no coins.',
    'Bouts wear gear like real fights. Each blow you land, parried or not, dulls your blade. His blows dent your armor.',
    'Step off the floor and the bout is off: no result, and any stake comes back to you.',
  ],
  stake: 'What’s the stake? Win, and you get it back and as much again. Lose, and the house keeps it.',
  // …said instead while today's purse is spent, or holds less than the top stake (RULINGS R43, review economy-3)
  stakeSpent: 'The stewards have paid out all they may today. Win, and you get your stake back and a ribbon, but no more.',
  stakeShort: 'Your stake? Win, and you get it back and as much again, up to {n} coins today. Lose, and the house keeps it.',
  stakeReply: { 0: 'No stake.', 5: 'Five coins.', 10: 'Ten coins.', 15: 'Fifteen coins.' },
  friendly: 'A friendly bout, then. Who will you face?',
  ready: 'To the start bar, then. {knight} will meet you in the ring.',
  noCoins: 'You don’t have the coins for that stake. Pick another, or none.',
};

// ------------------------------------------------------------------------------------------------ the bout
export const BOUT = {
  // spar.refusal: said when the ring refuses an art. It names every kind the ring refuses, as How to Play does
  // (its city section; RULINGS R44): an engine, a snare or caltrops, a fire pot, a grove (arts.js ENGINES, and a
  // bolt that leaves fire burning), false selves, flight, the Shadow Step, a shape put on, and a mind or a body taken
  // (arts.js RINGLESS, RULINGS R41). Spells and steel are let be (R43). club.node.mjs checks it against arts.js.
  refusal: 'No engines, snares, fire pots, groves, false selves, flight, vanishing or new shapes. His mind and body are his own.',
  begin: 'First to three touches. Begin!',
  touchHim: ['A touch to you!', 'Touch! Well struck.', 'A clean touch to you.'],
  touchFoe: ['A touch to {knight}.', 'Touch to {knight}. Keep your guard up.', '{knight} scores a touch.'],
  parried: ['Parried.', 'He turns it aside.', 'Blocked. Wait for your opening.'],
  parryBreak: 'Your blade wears through his guard. A touch to you!',
  armorTurn: 'Your armor turns his blow. No touch.',
  win: 'Three touches to you. The bout is yours!',
  loss: 'Three touches to {knight}. A good bout all the same.',
  ladderWin: '{knight} bows. That rung of the ladder is yours.',
  ladderLoss: '{knight} wins this one. Come back tomorrow for another try.',
  beaten: 'That’s all five of us. The ladder is beaten, and the cobalt-steel armor is yours. Well earned.',
  paid: 'The stewards give your stake back and {n} coins more.',
  paidPart: 'The stewards give your stake back and {n} coins more. That’s all the purse holds today.',
  back: 'Your stake comes back to you.',
  ribbon: 'You get a ribbon for the win.',
  stewards: 'The stewards have paid one man all they may today.',
  off: 'The bout is off. No result.',
  offStake: 'The bout is off. No result, and your stake is back in your purse.',
  reloadStake: 'Your stake of {n} coins from a bout that never finished is back in your purse.', // (after a reload: R43 4-3)
  pips: { you: 'You' },
};

// ------------------------------------------------------------------------------------------------ the labels
// (the site's spots: each ≤ 60 letters)
export const LABELS = {
  barkeep: 'Order at the bar',
  stairDown: 'Go down the stair',
  stairUp: 'Go up the stair',
  patron: 'Talk',
  sitBar: 'Sit down',
  sitClub: 'Sit with the knights',
  challenge: 'Talk with Sir Corwin about a bout',
  table: 'Join the table',
};

// ------------------------------------------------------------------------------------------------ the test world
export const COMMAND = {
  usage: 'club bar | in | duel <1-5> | rung <0-5> | reset',
  about: 'The Dented Helm: stand at the bar, go down into the club, fight a rung, set the ladder, or begin a new day.',
  done: {
    bar: 'At the bar of the Dented Helm.',
    in: 'In the knights’ club, a member.',
    duel: 'A bout against rung {n} has begun.',
    rung: 'The ladder now stands at rung {n}.',
    reset: 'A new day at the club: the ladder bout and the hush are fresh.',
  },
  fail: {
    city: 'The city is not here yet. Try "martia load" first.',
    rung: 'Give a rung from 1 to 5.',
    ladder: 'Give a rung from 0 to 5.',
    knight: 'Only a Knight or better may go down. Set the rank first.',
    busy: 'A bout is on. Wait for it to end.',
    word: 'Say club bar, club in, club duel <1-5>, club rung <0-5> or club reset.',
  },
};

// the room ids the site writes (the district tells where he is by them)
export const ROOMS = { bar: 'bar-room', vault: 'club-vault', ring: 'club-ring' };

export const DATA = { NUMBERS, RUNGS, FEINT, KNIGHTS, BAR, GOSSIP, HUSH, TEASE, TABLE, TOASTS, DICE, BOAST, CHALLENGE, BOUT, LABELS, COMMAND, ROOMS };
