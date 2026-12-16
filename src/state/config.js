export const CONFIG = {
  saveKey: 'crownbound_save',

  // Names on the Map of the Kingdom (M). The village is the one place the
  // player walks; the kingdom around it is drawn on the map only.
  realm: {
    kingdom: 'Aldermere',
    village: 'Brackenley', // the Chronicler is told to name it in every entry
    lake: 'Lake Laney', // the great lake at the kingdom's heart
  },
  saveVersion: 15, // v2 monthly; v3 sleep; v4 sleep ledger; v5 shop; v6 the earned Coronation; v7 the reckoning; v8 the chronicle; v9 the chest; v10 the virtues renamed; v11 Intelligence starts at level 1; v12 the miller's strip; v13 the daily money book; v14 several deeds a day; v15 the fifth virtue, Mindfulness — and the ranks a level higher for it

  xpPerLevel: 100, // next level costs 100 × current level

  // By the sum of his FIVE virtues' levels (each begins at 1: a newcomer's sum is 5). Each rank stands one
  // level higher than it did with four virtues (4 · 12 · 25 · 45 · 70), so that the fifth virtue's first
  // level raised nobody's rank and the road to each is as long as it was (The Five Virtues, 2026-12-14).
  ranks: [
    { title: 'Peasant', totalLevels: 5 },
    { title: 'Squire', totalLevels: 13 },
    { title: 'Knight', totalLevels: 26 },
    { title: 'Lord', totalLevels: 46 },
    { title: 'King', totalLevels: 71 },
  ],

  rewards: {
    // A daily deed pays by how long it is set for on the calendar (2026-12-03, the
    // owner: "every 15 minute of a task is 5xp"): xpPer15 for each quarter hour —
    // an hour is 20 XP. A deed with no length (set before the calendar, or not yet
    // given a time) counts as `minutes`. The coins are the same for every deed.
    daily: { xpPer15: 5, coins: 10, minutes: 60 },
    weekly: { xp: 200, coins: 50 },
    monthly: { xp: 300, coins: 150 },
    ratCoins: 2,
    // a savings goal won when a month closes: Intelligence XP only — never coins (the two purses never mix)
    goalXp: 300,
  },

  quests: {
    calendarDays: 7, // days the journal's calendar offers: today and the six after it
    quarter: 15, // the calendar's step: a deed starts on a quarter hour and lasts so many of them
    maxMinutes: 480, // the longest one deed may be set for (8 hours)
    dayMinutes: 960, // a day's deeds, together, may take at most 16 hours; a deed with no length counts as rewards.daily.minutes
  },

  // The voices (2026-12-15, the owner: "make all of the NPCs actually speak instead of you having to read. but
  // with subtitles"): every line said in the speech box is spoken aloud by the browser's own voices
  // (speechSynthesis — free, nothing downloaded, nothing sent to the game's server), each speaker in a voice of
  // their own; the box is its subtitles (src/ui/speech.js). The player's own lines and the narrator's are not
  // spoken. `ages`: pitch and rate by age; `jitter`: how far each speaker is set apart from the next (by a hash of
  // their name, so the same person sounds the same on every load); `cast`: a few voices set by hand (by the name
  // the box shows; `pick`: which of the machine's voices of their sex, counted round — so the masters and the folk
  // are not given the same one by chance); `beat`: ms between a line said and the next, when lines move on by
  // themselves.
  speech: {
    volume: 0.9,
    beat: 650,
    rate: 1.0,
    ages: {
      child: { pitch: 1.3, rate: 1.06 },
      young: { pitch: 1.08, rate: 1.03 },
      adult: { pitch: 1.0, rate: 1.0 },
      old: { pitch: 0.86, rate: 0.9 },
    },
    jitter: { pitch: 0.08, rate: 0.05 },
    cast: {
      'Sir Warin': { sex: 'm', age: 'old', pitch: 0.9, pick: 1 },
      'Dame Idonea': { sex: 'f', age: 'adult', pitch: 0.94, rate: 0.94, pick: 0 },
      'Master Gervase': { sex: 'm', age: 'old', pitch: 0.8, rate: 0.92, pick: 0 },
      'Lady Basilia': { sex: 'f', age: 'adult', pitch: 0.97, pick: 1 },
      'Elder Oswin': { sex: 'm', age: 'old', pitch: 0.93, rate: 0.85, pick: 2 },
      'The miller': { sex: 'm', age: 'old', pick: 0 },
      Roger: { sex: 'm', age: 'old', pitch: 0.84, pick: 2 },
      Mabel: { sex: 'f', age: 'young', pick: 2 },
      Agnes: { sex: 'f', age: 'adult', pick: 1 },
      Isabel: { sex: 'f', age: 'young', pitch: 1.1, pick: 0 },
      Beatrice: { sex: 'f', age: 'young', pitch: 1.02, rate: 0.97, pick: 2 },
      Hugh: { sex: 'm', age: 'adult', pick: 1 },
      'Aldous Penn': { sex: 'm', age: 'old', pick: 2 },
    },
  },

  // The deed's hour (2026-12-03, the owner: "add a reminder when a deed's hour comes
  // and make it so you cant play the game during that hour unless you are at school
  // in the game"). While a deed's time runs and it is not done, the game is locked —
  // anywhere but at Highstrand University — until it is marked done or its time is
  // over. A reminder comes `ahead` minutes before (in the game, and on the device
  // when its notifications are allowed) and again as it starts.
  lock: {
    ahead: 10, // minutes before a deed starts that the first reminder comes
    every: 5, // seconds between looks at the clock (a hidden tab is slowed to one a minute)
  },

  // The lock's words of encouragement: one line written for the deed by the AI,
  // through the game's server (src/ai/motivator.js), asked once a deed and kept on it.
  // If the server can't be reached, or it fails, a written line stands in. About 0.003¢ a line.
  motivator: {
    model: 'claude-haiku-5-5',
    thinking: { type: 'disabled' },
    maxTokens: 90,
    timeoutMs: 8000,
  },

  stamina: {
    // doubled 2026-12-03 (the owner: "double stamina overall now to make up for not
    // being able to play during your task hour" — the deed lock, CONFIG.lock)
    baseCap: 480,
    questCap: 960, // cap for the rest of the day once the day's first deed is done
    attackCost: 5,
    dodgeCost: 8,
    // the legs draw on the pool too, per second of moving on the ground
    // (a crouched shuffle counts as walking). Spent dry, he is done for the
    // day: he walks himself home to his cot and play resumes on the morrow.
    walkDrain: 0.25,
    sprintDrain: 1,
    homewardPace: 0.8, // the weary walk home, as a share of walkSpeed
  },

  // The cot marks a bedtime; the next game load judges it against the dawn.
  // The journal's Sleep page (2026-12-12): he writes when he means to be in bed and
  // up, and the game asks after the night whether he was. A tool — it pays nothing.
  // (The cot's bedtime and the Well-Rested bonus, which paid Wisdom, are gone.)
  sleep: {
    bed: '22:30', // what the plan's two boxes offer before he has written his own
    wake: '06:30',
    hours: 7, // a night's rest, as the herb-wife speaks of it
  },

  // The goods he may own: weapons for the hand, comforts for the hovel, bread for
  // the larder. The peddler who sold them by the path is gone (2026-12-12): they
  // are to come from the source — fought for, earned, or bought where they are
  // made — and nothing sells them yet. Owned ones still show (rack, hovel,
  // chest); `price` is what she asked, kept for whatever comes next. The sacred
  // rule still holds: coins buy comfort and swagger, never virtue.
  shop: {
    items: [
      // wares for the hand (gear; damage/reach read by main.js)
      { id: 'cudgel', name: 'an oak cudgel', flavor: 'Twice the argument of a stick.',
        price: 300, category: 'hand', once: true, damage: 2, tier: 1 },
      { id: 'quarterstaff', name: 'a quarterstaff', flavor: 'Six feet of persuasion, squire-trained.',
        price: 1000, category: 'hand', once: true, damage: 3, reach: 0.25, tier: 2, minRank: 'Squire' },
      { id: 'sword', name: 'an arming sword', flavor: 'A knight’s blade, forged by the smith in town and carried here in sacking.',
        price: 2500, category: 'hand', once: true, damage: 4, reach: 0.3, tier: 3, minRank: 'Knight' },
      { id: 'mace', name: 'a flanged mace', flavor: 'Iron and brass. A lord carries it as a sign that his word holds.',
        price: 5000, category: 'hand', once: true, damage: 5, reach: 0.1, tier: 4, minRank: 'Lord' },
      // wares for the home (visible hovel upgrades)
      { id: 'rug', name: 'a wool rug', flavor: 'Dyed deep red with madder root. The floor forgives.',
        price: 250, category: 'home', once: true },
      { id: 'door', name: 'door paint', flavor: 'A door the color of oxblood says someone lives here on purpose.',
        price: 300, category: 'home', once: true },
      { id: 'window', name: 'a glass pane', flavor: 'Real glass, hauled from the city unbroken. Mostly.',
        price: 400, category: 'home', once: true },
      { id: 'garden', name: 'a garden plot', flavor: 'Seed, string, and somewhere for the mornings to go.',
        price: 600, category: 'home', once: true },
      { id: 'bolster', name: 'a feather bolster', flavor: 'Goose down in striped linen, and a blue coverlet besides. Your back will thank you.',
        price: 350, category: 'home', once: true },
      { id: 'hens', name: 'a pair of hens', flavor: 'Two brown hens to scratch about your door. They come with opinions.',
        price: 400, category: 'home', once: true },
      { id: 'cloth', name: 'a painted cloth', flavor: 'Linen painted with a hunt in the greenwood, to hang on your wall.',
        price: 500, category: 'home', once: true },
      // small comforts
      { id: 'loaf', name: 'a hearty loaf', flavor: 'Warm bread heals what the road takes out of you.',
        price: 10, category: 'comforts', once: false },
      { id: 'trophy', name: 'a mounted rat', flavor: 'Proof of past bounties, stuffed and staring.',
        price: 60, category: 'comforts', once: true },
      { id: 'lantern', name: 'a candle lantern', flavor: 'A little light for the doorpost.',
        price: 120, category: 'comforts', once: true },
    ],
  },

  // The chest by the cot keeps the larder; the hand holds one weapon and the peg rack by the door the rest;
  // loaves wait in its larder until eaten (a full
  // heal, wounded only). Still the sacred rule — bread mends HP, nothing more.
  chest: {
    larderCap: 6, // loaves the chest can keep at once
    stick: { id: 'stick', name: 'the trusty stick', flavor: 'It has never let you down. It has never impressed anyone either.' },
  },

  // The game's server, where the AI's key lives (server.js; src/ai/line.js).
  // Every AI call below goes there, and the server asks Anthropic under the
  // owner's key: no player gives one (since 2026-12-03). The server keeps a
  // day's budget of its own (render.yaml).
  ai: {
    server: 'https://crownbound-sage.onrender.com', // the Render service's address (render.yaml) — change both together
    restMs: 5 * 60 * 1000, // a server that says "not now" (its budget spent) is left alone this long
  },

  // The Sage: AI judgment of which virtue a deed trains (the Anthropic API,
  // through the game's server). He names a daily deed's virtue when it is set
  // on the calendar (its colour), and a bounty's or a campaign's when it is
  // completed. Every failure path falls back to the player's own choice.
  sage: {
    model: 'claude-haiku-5-5', // haiku is the thrifty choice — a one-word verdict needs no Opus
    // The owner's limit (2026-12-02): a judgment is asked only while it costs
    // under this many CENTS ($0.00005). Priced before asking, reckoned high
    // (src/ai/sage.js estimateCents): at most ~0.003¢ for a deed of 120 letters.
    maxCents: 0.005,
    price: { input: 0.1, output: 0.5 }, // dollars a million tokens — Haiku 5.5's; change them with the model
    thinking: { type: 'disabled' }, // thinking is paid as output; a sort needs none (null for a model that refuses 'disabled')
    maxTokens: 8, // "ath inf" is three or four tokens
    timeoutMs: 8000, // past this the player chooses
  },

  // The neighbours' own words (src/ai/voices.js): Mabel, Agnes and Roger talk
  // freely with him — he types, they answer in character — through the
  // game's server. Every reply is priced before it is asked (as the sage's judgments
  // are) and the day's replies are counted on the device, so a talk can never
  // run up a bill: at Haiku's prices a reply is about 0.03¢.
  voices: {
    model: 'claude-haiku-5-5',
    price: { input: 0.1, output: 0.5 }, // dollars a million tokens — change them with the model
    thinking: { type: 'disabled' }, // a reply of a sentence or three needs no thinking (paid as output)
    maxTokens: 160, // a reply is 1–3 short sentences; this is its ceiling
    maxCents: 0.1, // a reply that would cost this much or more ($0.001) is never asked
    perDay: 60, // replies a day, all the neighbours together (the device's count) — at most ~6¢ a day
    turns: 10, // things he may say in one talk before they get back to their work
    memory: 12, // exchanges each one remembers of earlier talks (kept in the save)
    maxSaid: 200, // letters he may type in one go
    timeoutMs: 15000, // past this they lose the thread, and the written words carry on
  },

  // The Chronicler: one short weekly entry of medieval prose from the ledgers
  // (src/ai/chronicler.js). He writes through the game's server, quietly
  // after boot — prose gets more room and more patience than a verdict.
  chronicler: {
    model: 'claude-haiku-5-5',
    thinking: { type: 'disabled' }, // Haiku 5.5 thinks unless told not to, and would spend the 400 on it
    maxTokens: 400,
    timeoutMs: 30000, // off the critical path; a later load is the retry
  },

  // The professors of Highstrand University, when he asks them something
  // (src/ai/teacher.js): through the game's server. A question is worth a good
  // answer, so it goes to Sonnet 5.5 at medium effort (the owner's choice,
  // 2026-12-02) — about a cent an answer (the cost of each is shown in the
  // classroom). Sonnet 5.5 thinks before it answers unless told otherwise
  // (adaptive thinking, its default), and the thinking is paid as output and
  // counts toward maxTokens. For a fraction of the cost: model
  // 'claude-haiku-5-5', price { input: 0.1, output: 0.5 }, effort 'low'.
  teacher: {
    model: 'claude-sonnet-5-5',
    effort: 'medium', // how hard it thinks before answering (low · medium · high)
    fallbacks: true, // a refused question is re-asked on the model the API picks for it
    price: { input: 2, output: 10 }, // dollars a million tokens — Sonnet 5.5's; change them with the model
    maxTokens: 4000, // the thinking and the answer together (only what is used is paid); answers are asked to be short
    timeoutMs: 45000,
  },

  // The library's tutors (src/ai/tutor.js, The Tutors and the Quiet Rooms, 2026-12-13): the same model
  // as the professors, through the game's server — so the server's rules (keyed by model and the most
  // max_tokens any use of it asks) need no change — but at LOW effort: a tutor's turn is a short one.
  // Unlike the professors, every answer is priced high before it is asked and never asked at `maxCents`
  // or more, and at most `perDay` are asked a day on the device (counted outside the save, as the folk's
  // are): one visitor's day on the server is shared by every AI use. `turns` exchanges of one sitting are
  // sent back with each question (the server takes 40 messages at most). Keep `price` the teacher's.
  tutor: {
    model: 'claude-sonnet-5-5',
    effort: 'low',
    fallbacks: true,
    price: { input: 2, output: 10 },
    maxTokens: 3000,
    maxCents: 5,
    perDay: 40,
    turns: 10,
    timeoutMs: 45000,
  },

  // A class's final test at Highstrand, taken seated at a desk: `questions` of
  // them drawn from the class’s EXAM (twenty written for each class — their shape
  // is at the top of src/school/lessons/index.js), `pass` of those right to
  // pass, and any number of tries.
  // `homework`: the set of practice questions a lesson heard leaves in his notebook (src/school/homework.js:
  // built from that lesson's own checks, problems, translations and words, and one from an earlier lesson —
  // never from the final test's pool). `practice`: a tutor's practice test, drawn from the lessons heard,
  // as many questions as the real one and the same share to pass — never recorded as the test.
  // Neither pays anything (only a lesson's first hearing is logged as a deed).
  school: {
    test: { questions: 12, pass: 9 },
    homework: { items: 5 },
    practice: { questions: 12 },
  },

  // The roads of the kingdom (src/ui/journey.js): the places he can go now —
  // Brackenley, Hollin Cross (the market town to the east, where the horse
  // dealer is) and Highstrand University on the summit of the Grimfells, by
  // the road north from Hollin Cross along the west shore of the lake. A
  // journey is a few seconds on the map, on foot or on horseback; a horse is
  // the fastest way (the owner, 2026-12-02), bought from the dealer at Hollin
  // Cross. Coins buy the horse — comfort, never virtue (the sacred rule).
  travel: {
    horse: { price: 150 },
    // On horseback in the one world, Brackenley to Hollin Cross (player.js's ride
    // mode, 2026-12-03): his pace at each gait, in units a second (a man walks 4.2
    // and runs 6.9). The horse buys TIME, never stamina: every pace ridden costs
    // what a pace walked costs (stamina.walkDrain / player.walkSpeed), whatever the gait.
    ride: {
      walk: 3.2, // C held
      canter: 8.5, // a movement key
      gallop: 14, // with Shift
      back: 1.3, // reined back: a way more than ~125° behind him
      accel: 6, // gathering pace, units a second, each second
      brake: 10, // easing off
      turn: [2.4, 1.0], // how fast he can be turned, rad a second, at a stand … at a gallop
      reach: 2.2, // E at the horse from this far off (his middle)
    },
    // seconds the journey takes, each way, on foot and riding
    seconds: {
      'village-hollin': { walk: 8, ride: 3.5 },
      'hollin-campus': { walk: 22, ride: 7 },
    },
    // Between the ten peaks of Highstrand (the owner, 2026-12-03: "you will take a
    // blimp to get to each one of them … Kind of like a bus, you have to pay 10
    // coin to use the blimp. So create bridges or walkways to go from campus to
    // campus"). The blimp flies from any peak's dock to any other for a fare —
    // speed and comfort, never virtue (the sacred rule); the flight is told on the
    // peaks map for `seconds`. The bridges join each peak to its two neighbours
    // round the ring, and are free: walking to the sky gate at a bridge's middle
    // crosses it (a short fade of `crossing` seconds).
    blimp: { fare: 10, seconds: 6 },
    bridge: { crossing: 1.6 },
    // how many peaks are kept built at once (the one he is on and the most recent others):
    // a peak is heavy, so the rest are let go (dispose()) and built again when next wanted
    keepPeaks: 3,
  },

  // Mouse feel: camera radians per counted mouse pixel. The chosen feel is a
  // device preference picked in the Tome, kept OUTSIDE the save (prefs.js) —
  // a chronicle carried to another machine shouldn't drag this mouse along.
  mouse: {
    defaultFeel: 'steady',
    feels: [
      { id: 'gentle', name: 'Gentle', sens: 0.0015 },
      { id: 'steady', name: 'Steady', sens: 0.0024 },
      { id: 'swift', name: 'Swift', sens: 0.0038 },
    ],
  },

  // The eye on the keys, for a laptop with no mouse: ← → turn the view, ↑ ↓
  // tilt it, − = draw it back and near. Speeds are at the Steady feel; the
  // Tome's feel scales them as it scales the mouse.
  keyLook: {
    turn: 2.2, // radians a second, held
    tilt: 1.1, // radians a second, held
    zoom: 7, // units a second, held
    ease: 12, // how fast a held key comes up to speed and a let-go one stops (a tap nudges)
  },

  player: {
    maxHp: 20,
    regenPerSecond: 0.35, // out-of-combat trickle
    regenDelay: 5, // seconds after taking damage
    walkSpeed: 4.2,
    sprintMult: 1.65,
    crouchMult: 0.45, // hold C — a careful, low shuffle
    // The body has weight: speed is gathered and shed at these rates
    // (units/s²), not handed over at a keypress.
    accel: 26, // pushing off — full sprint from a standstill takes ~¼s
    brake: 32, // easing off or turning back — a sprint slides to a stop in under a stride
    airAccel: 7, // steering in mid-leap: a nudge, momentum does the rest
    climbDrag: 0.9, // share of pace a climb costs per unit of grade (a 20% hill: 18% slower)
    descentGain: 0.4, // ...and what a descent lends
    turnLerp: 12,
    jumpSpeed: 6.8, // peak ≈ 0.8 units — a strong human leap, not a superhero
    jumpWindup: 0.09, // the knees load this long before the feet leave the ground
    gravity: 28,
    landKeep: 0.8, // share of ground speed kept through a touchdown
    dodgeSpeed: 9, // the roll's average pace: it dives in faster and tumbles out slower
    dodgeDuration: 0.45,
    dodgeTapWindow: 0.25, // double-tap a movement key within this to roll
    attackDamage: 1,
    attackRange: 1.9,
    attackArcDeg: 110,
    attackDuration: 0.34,
    comboWindow: 0.9, // a swing begun within this of the last one chains to the next kind of blow
    // Standing still by the campfire, he sits down to warm himself. Looks only:
    // no rule or reward hangs on it. Any key or click stands him up again.
    sitDelay: 2, // seconds standing still near the fire before he sits
    sitNear: 2.0, // ...near meaning within this of the fire's middle (the spawn, 2.2 away, is just outside)
    sitSeat: 1.45, // where he settles from the fire's middle; nearer than this and he shuffles back
    sitDown: 0.9, // seconds to lower himself to the ground
    sitUp: 0.45, // seconds to get back on his feet
  },

  // Water (the university's pond under its waterfall, and its stream): how he
  // wades, swims, ducks under, dives and climbs out (src/player/player.js —
  // player.waterAt names the surface; the village has none). Swimming costs no
  // stamina and has no swing in it. Depths are of the water about his feet;
  // speeds are units a second.
  swim: {
    wadeDepth: 0.25, // deeper than this about his feet he is wading: slowed, splashing underfoot, no roll
    swimDepth: 1.1, // ...and deeper than this he swims
    standDepth: 0.95, // swimming, he finds his feet once it is this shallow again
    wadeMult: 0.5, // his pace at the deepest wading, as a share of the land's (shin-deep costs little)
    float: 1.15, // treading water: his feet this far under the surface, head and shoulders out
    speed: 1.9, // the breaststroke
    fastSpeed: 3.0, // the crawl (Shift)
    accel: 3.2, // how fast a stroke gathers pace (units a second, each second)
    brake: 1.8, // ...and how slowly the water takes it away again: he glides
    turn: 2.4, // how fast he comes round in the water (rad a second) — gentler than on land
    strokeTime: 1.25, // seconds one breaststroke takes
    crawlTime: 1.0, // seconds both arms of the crawl take
    treadTime: 1.9, // seconds one sweep of treading water takes
    surge: 0.3, // how much each breaststroke's kick and pull push him on, and the glide lets him slow
    underDepth: 1.0, // ducked under (hold C): this much further down than treading water
    underMax: 6, // seconds he can stay under before he must come up for air
    hoistReach: 0.9, // Space swimming: a ledge or step this high above the surface, just ahead, is climbed out onto
    hoistTime: 0.75, // seconds the climb out takes
    entryDepth: 1.0, // a fall into water shallower than this lands on the bottom (with a splash); deeper, he goes in
    diveHeight: 2.5, // falling from higher than this above deep water, he turns head first
    diveFromLedge: 0.6, // ...or leaping (Space) toward water from a ledge this high above it
    diveDepth: 1.6, // the water must be this deep where he will come down for him to dive into it
    plunge: { base: 0.3, perSpeed: 0.13, max: 3.2 }, // how far under a fall takes him: base + perSpeed × his speed, at most max (never through the bottom)
  },

  rats: {
    count: 3,
    hp: 3,
    speed: 2.6,
    aggroRange: 6,
    leashRange: 14,
    biteRange: 0.9,
    biteDamage: 1,
    biteCooldown: 1.3,
    wanderRadius: 5,
  },
  // The paths (v5, The Ascension Arc; The Four Masters; five since The Five Virtues): what belongs to
  // no one art. The arts themselves — their costs, waits and blows — are src/state/paths.js. He may learn
  // the arts of every path, each from its own master; each strikes with its OWN path's virtue.
  paths: {
    minRank: 'Squire', // the rank at which he chooses his mentor (one of CONFIG.masters, for the whole game)
    powerPerLevel: 0.05, // each level of an art's own virtue past the first adds this to that art's power
    // spells, devices and sorcery have no weapon to grow with (a sword is bought): they grow with his rank instead
    rankPower: { Peasant: 1, Squire: 1, Knight: 1.6, Lord: 2.2, King: 2.6 },
    // a sword art's blows — and a trained man's plain swing (he has a mentor) — are the weapon in his
    // hand PLUS this, by his rank: a trained arm makes a stick dangerous, and good steel in it better still
    edge: { Peasant: 0, Squire: 1, Knight: 2, Lord: 3, King: 4 },
    // the share of every blow his outfit turns aside as a Squire, a Knight and a Lord (a King wears a Lord's).
    // He wears his TITLE's outfit (the path of his strongest virtue). The meric's is the best of all (the
    // owner: "the highest defence and health out of any fighting style"): bark and living wood, grown to
    // him. The swordsman's mail is next: the outfit of a man whose strength is in his arm, not in magic.
    armor: {
      meric: [0.36, 0.52, 0.68],
      sword: [0.3, 0.45, 0.6],
      artificer: [0.2, 0.3, 0.4],
      dragic: [0.12, 0.2, 0.28],
      wizard: [0.1, 0.18, 0.25],
    },
    // …and his health, by his title, against a man's own (player.js maxHp, 20): the meric's alone is more
    health: { meric: 1.5 },
    // A wizard's spell thrown from a BARE HAND (his weapon in the other, or nothing at all): any spell, at
    // any rank, at this share of its power — and ready again in this share of its wait ("less powerful and
    // more frequent", the owner). Through the wand, the book or the staff it has its full strength (FOCI).
    hands: { power: 0.7, cooldown: 0.6 },
    aimCone: 0.45, // rad either side of where the camera looks, within which an art turns itself on the nearest foe
    aimRange: 24, // …and no further off than this
    hang: 0.4, // an art done in the air: he falls at this share of his weight while he is at it
  },
  // The Ascension (v5): one piece of work a rank, given by his mentor. Each is won by
  // arms, or — with Wisdom enough — by wits. They pay coin and a name, never virtue.
  //   at / side: where along the east road it lies (paces from the village, and off to one side)
  //   wits: the level of Wisdom at which the other way through is open
  arc: {
    wolves: { rank: 'Squire', pay: 60, wits: 4, at: 111, side: 9, pack: 4 }, // pack: the wolves that follow the big gray one
    boar: { rank: 'Knight', pay: 120, wits: 8, at: 202, side: -10 },
    militia: { rank: 'Knight', friends: 8, max: 6 }, // villagers who must know him before they will muster; how many come
    bandits: { rank: 'Lord', pay: 250, wits: 12, at: 234, side: 11, band: 5 }, // band: the men about their chief
    leash: 34, // foes forget him this far from their own ground, and go back
    grudge: 8, // …but not while a blow of his is this fresh (s): it comes for him then from farther off…
    reach: 48, // …but never past this: here it gives him up, whole again (Hollin Cross's first houses stand 27–45 from the camp: a foe goes round them)
    rally: 5, // one of a band set upon brings the rest: they come this long (s), though the fight is out of their own sight
    muster: 62, // a band whose work is taken is there once he comes this near its ground…
    dismiss: 92, // …and gone — whole again, the next time — once he is this far off (44 past the reach: never from under his eyes)
  },
  // The foes of the Ascension (their bodies: src/combat/foeMesh.js; their wits: src/combat/foes.js).
  //   hp · speed (running) · prowl (at ease) · damage a blow · windup (the warning before it, s) ·
  //   cooldown (between blows) · notice (how far off it sees him)
  foes: {
    // (He has player.maxHp — 20 — and a rat's bite is 1: a wolf's is a rat's and a half, and five wolves
    //  about a man who stands still will have him down in a few breaths. The blows are for stepping out of.)
    wolf: { hp: 8, speed: 6.2, prowl: 1.3, damage: 1.5, windup: 0.5, cooldown: 1.7, notice: 13 },
    alpha: { hp: 22, speed: 6.6, prowl: 1.4, damage: 3, windup: 0.55, cooldown: 1.8, notice: 15 },
    // the boar charges in a straight line: charge (its pace then), run (how far), and a long warning
    boar: { hp: 95, speed: 3.4, prowl: 0.9, damage: 5, windup: 0.95, cooldown: 2.2, notice: 14, charge: 10, run: 15 },
    bandit: { hp: 80, speed: 4.4, prowl: 1.1, damage: 4, windup: 0.55, cooldown: 1.8, notice: 14 },
    chief: { hp: 260, speed: 4.2, prowl: 1.0, damage: 6.5, windup: 0.65, cooldown: 1.9, notice: 14 },
    militia: { hp: 40, speed: 4.6, prowl: 1.2, damage: 5, windup: 0.45, cooldown: 1.5, notice: 16 },
  },

  // How strong a mind is, in XP, for the dragic's arts that weigh one against his own (state.js totalXp:
  // every point of XP he has ever earned, all five virtues together). Dominion and the Body Switch take a
  // creature with less than HALF his XP; the Aura Blast fells one with less than FOUR FIFTHS of it (each
  // art's own `under`, src/state/paths.js). A villager's or a master's mind can be heard and spoken to,
  // never taken (`folk`: what a neighbor's is counted at, for the reading of it).
  minds: {
    rat: 15,
    wolf: 400,
    alpha: 1500,
    militia: 2500,
    bandit: 5000,
    boar: 6000,
    chief: 20000,
    folk: 2000,
  },

  // The miller's night (src/scene/millerday.js): by the player's own clock he
  // walks his rounds from `up` and goes into his shed behind the granary to
  // sleep at `abed`, shutting the door after him.
  miller: {
    up: 6,
    abed: 21,
  },

  // The wheat field: Roger the farmer's, worked one job per real day — till,
  // sow, tend, reap — so the crop grows only across the days you turn up.
  // It pays the purse and never a virtue: no XP is earned in the field.
  // Since The Farmer's Hand (2026-12-12) Roger takes him on, teaches him each
  // job's rules (src/state/farming.js), and holds him to them: a rule broken
  // once is put right and warned of; the same rule broken again, he is turned
  // off the field for `firedDays`.
  farm: {
    rows: 10, // ridges in the field; a day's job is every one of them
    wage: 4, // coins for a finished day of tilling, sowing or weeding — and for a day the field was rightly left alone
    harvestPay: 20, // coins when the wheat is brought in (on a day wage)
    // …or he works for a SHARE of the crop instead of a wage (chosen before a crop's first furrow): nothing
    // by the day, and at harvest `full`, less `perSlip` for every rule he broke on that crop (never under 0)
    share: { full: 60, perSlip: 15 },
    firedDays: 3, // days turned off the field before Roger will hear of taking him back
    strokeTime: 0.5, // seconds each blow of the hoe (cast of seed, cut of the sickle) takes
    workPace: 1.6, // how fast he works his way along a ridge, a step between blows (units a second; a ridge is ~18)
    workReach: 0.75, // how far ahead of him each blow lands
    // The plough by the gate: E takes its handles, and it tills a ridge at a
    // steady walk instead of blow by blow. Same job, same pay — only quicker.
    haulPace: 0.62, // share of his walking pace with the plough in his hands
    haulTurn: 2.4, // how fast the plough comes round (rad a second)
    haulBack: 1.8, // drawing it backward to the head of a ridge (units a second)
    ploughPace: 3.0, // along the ridge with the share in the earth (units a second)
    ploughBeat: 0.25, // seconds between counts of the earth turned behind the share
  },

  // The character's own name: asked of him by the first neighbour he meets,
  // and his to rewrite in the Tome.
  hero: {
    nameMax: 20, // letters a name may run to
    // His height and age, set when the character is made (the opening's
    // "Who are you?", or the Tome) and shown in how he looks (playerMesh.js
    // lookFor). Looks only: no speed, reach or stamina changes with either.
    height: { min: 24, max: 84, base: 67 }, // inches: 2 ft to 7 ft; `base` is the height the figure is built at (5 ft 7)
    age: { min: 13, max: 99 }, // years
    looks: { height: 67, age: 25 }, // a save that never set them looks as he always did
  },

  // The masters (The Four Masters, 2026-12-07; five since The Five Virtues, 2026-12-14): teachers in
  // the Brackenwood, one for each kind of fighting. A Squire chooses ONE of them as his mentor, for
  // the whole game; his mentor gives him the Ascension's work and crowns him. Since One Kind Each
  // (2026-12-12) every master teaches ONLY his own kind — to any squire, his own or another's.
  //   honor: the word before the name ("Sir Warin", "Dame Idonea")
  //   path:  the kind of fighting the master teaches, and the only one (src/state/paths.js PATHS)
  //   reach: E at the master from this far off · watch: the master turns to a man this near
  masters: {
    warin: { name: 'Warin', honor: 'Sir', path: 'sword', reach: 2.7, watch: 9 },
    idonea: { name: 'Idonea', honor: 'Dame', path: 'wizard', reach: 2.7, watch: 9 },
    gervase: { name: 'Gervase', honor: 'Master', path: 'artificer', reach: 2.7, watch: 9 },
    basilia: { name: 'Basilia', honor: 'Lady', path: 'dragic', reach: 2.7, watch: 9 },
    oswin: { name: 'Oswin', honor: 'Elder', path: 'meric', reach: 2.7, watch: 9 },
  },

  // The Vow (state.js, src/state/vow.js, src/ui/vow.js): a thing he has sworn
  // off or cut down, kept at the candle on the hovel's shelf. It pays nothing
  // and takes nothing — no XP, coin, streak or stamina either way.
  vow: {
    candleMinutes: 10, // the candle lit when the pull comes burns this long (most pulls crest and fade within a quarter of an hour or so; another can be lit)
    limitMax: 50, // the most times a week a cut-down vow may allow
    keptBackMax: 365, // the days already kept that may be counted when it is sworn
    insteadMax: 8, // his own things to do instead, kept
    plansMax: 3, // if-then plans, kept
    chipsKept: 6, // the times and places it learns from him, kept (each)
  },

  // The clerk of the Exchequer lives in the wayside house on the north knoll
  // and keeps the day's hours (src/scene/clerk.js): out of his door and up to
  // his counter in the morning, home again at dusk, and soon abed — his fire
  // banked and his windows dark. The Treasury is not his to shut: E at the
  // counter opens it at any hour, he there or not (most sittings are evening
  // ones). Hours by the player's own clock.
  clerk: {
    comes: 7, // he sets out from his door for the booth
    leaves: 18.5, // dusk: he shuts his ledger and walks home
    abed: 20, // his windows go dark: he is abed till `rises`
    rises: 6.5, // his fire stirred again, before he sets out
    pace: 1.0, // his walk, units a second
  },

  // The folk: villagers with a name, a home, a day of their own and a memory
  // of him (the owner's word for them: "elite NPCs") — as against the
  // villagers who only nod (the clerk, the miller).
  // Each lives in src/folk/.
  folk: {
    // The spinner of the flax garth, the house the hovel looks out on: the
    // first of them, and his first friend. By day she is often on the bench
    // at her door, sewing; else she is within, and comes to a knock.
    flaxwife: {
      name: 'Mabel',
      hail: 4.6, // a stranger who comes this near is called to — the keys still his: he may answer, or walk on
      callFor: 9, // seconds her call stands…
      callGone: 7.5, // …unless he goes this far off first (E answers it from anywhere nearer). Once he has been
      //               this far off she will call to him again the next time he comes by.
      reach: 2.4, // how near her he may press E to talk — and, once she has called to him, how near brings the talk on of itself
      knock: 1.7, // how near the middle of her doorstep, to knock
      notice: 6, // she looks up at him from this far
      company: 6.5, // she does not get up and go while he is this near
      // Her day, by the clock: indoors before `up` and after `abed`, and for
      // her dinner. Between, the day goes by in slots of `slot` minutes, and
      // in each she is out on her bench or indoors by a chance of that day's
      // own — likelier out while the sun is up than after it has set, when
      // she sews by a rushlight.
      up: 6,
      abed: 22,
      dinner: [12, 12.67],
      slot: 20,
      outByDay: 0.72,
      outByNight: 0.4,
      pace: 0.7, // her walk along her own wall, units a second (her stride is short: her feet keep to the ground they are put on)
    },
    // The farmer, at the farmhouse by the wheat field's gate (he was the
    // thatcher until The Farmer's Hand, 2026-12-12): Roger. The field is his.
    // By day he is about his yard and at the field's fence; of an evening on
    // the bench by his door; at night within, and a knock brings him to the
    // door. He takes a man on as his hand, teaches him how wheat is farmed and
    // pays him (src/folk/farmer.js his body, farmerTalk.js his words,
    // src/state/farming.js what he teaches). Gruff, and says a thing once.
    farmer: {
      name: 'Roger',
      reach: 2.6, // how near him E is offered
      knock: 1.7, // how near the middle of his doorstep, to knock
      up: 5.5, // out at his door, and to work
      rest: 19, // the day's work put by: to the bench at his door
      abed: 22, // in at his door
    },
    // The clerk's wife, of the wayside house: she keeps the household's purse
    // as he keeps the Exchequer's, and she will cut what came and went today
    // into her tally — that is, into the Treasury's day book (clerkwifeTalk.js).
    // By day she is often on the bench by her door, shelling peas from the
    // garth; else she is within, and comes to a knock. She does not call out
    // to strangers: a newcomer greets her (E).
    clerkwife: {
      name: 'Agnes',
      husband: 'Walter', // the clerk, as she calls him (no one else in the village names him)
      reach: 2.4, // how near her he may press E to talk
      knock: 1.7, // how near the middle of her doorstep, to knock
      notice: 6, // she looks up at him from this far
      company: 6.5, // she does not get up and go while he is this near
      // Her day, as Mabel's is reckoned (housewife.js outByClock): up with the
      // clerk, abed when he is (CONFIG.clerk.abed — keep the two together:
      // their windows go dark then), in for her dinner, and between, out on her
      // bench by a chance of each slot.
      up: 6.5,
      abed: 20,
      // …but she sits up a while after he has gone to bed: from `abed` she is
      // within and a knock still brings her, till `sleeps`, when she goes to her
      // bed, their windows go dark and a knock gets no answer until she is up.
      sleeps: 22,
      dinner: [12, 12.67],
      slot: 25,
      outByDay: 0.62,
      outByNight: 0.35,
      pace: 0.7,
    },
    // Two young women of the village, each at home with a parent who is never
    // seen. Isabel, the weaver's daughter (src/scene/houses/weaver.js), stands at
    // her door spinning for her father's loom; Beatrice, the chandler's daughter
    // (houses/chandler.js), sits peeling rushes for his rushlights. Each is one
    // of the folk (src/folk/maiden.js): a day by the clock, a door, words of her
    // own. What else may come of knowing one is `bonds`, below — and is never
    // told anywhere in the game.
    weaver: {
      name: 'Isabel',
      father: 'Hamo', // the weaver, at his loom within (heard, never seen)
      chore: 'spin', // what she does at her door, standing (chores.js)
      reach: 2.4,
      knock: 1.7,
      notice: 6,
      company: 6.5,
      up: 6,
      abed: 21.5,
      dinner: [12, 12.67],
      slot: 25,
      outByDay: 0.7,
      outByNight: 0.3,
      pace: 0.74,
    },
    chandler: {
      name: 'Beatrice',
      father: 'Nicholas', // the chandler, dipping tallow within (never seen)
      reach: 2.4,
      knock: 1.7,
      notice: 6,
      company: 6.5,
      up: 6.5,
      abed: 21,
      dinner: [12.25, 13],
      slot: 20,
      outByDay: 0.68,
      outByNight: 0.35,
      pace: 0.72,
    },
  },

  // Bonds & Bloodline. Nothing here is told to the player, on any sheet: it is
  // what a man finds out for himself by keeping company with one of the two
  // young women above. Days are real local days. "Days kept" are days on which
  // he did at least one daily deed — counted, never reset (no streak to lose).
  // None of it pays anything: no XP, coin, streak or stamina.
  bonds: {
    fond: 3, // days he has talked with her before a kind word of his lands
    walk: 3, // days kept since she grew fond, and…
    walkVisits: 2, // …days he has come to her since, before she will walk out with him
    walks: 3, // evenings walked out together before a question can be asked
    kept: 7, // days kept since they first walked out, before she will say yes
    banns: 3, // days from her yes to the wedding
    expecting: 14, // days kept after the wedding before a child is on the way
    born: 10, // days from then till it is born
    toddles: 21, // days old: out of the cradle and on its feet
    grown: 56, // days old: a child who follows him about out of doors
    evening: 17, // from this hour his wife asks what tomorrow holds
    tomorrowMax: 3, // deeds she will hold him to, a day
    follow: 9, // the child keeps within this of him, out of doors near home
  },

  // The householders: the folk of the other twenty-one houses. Who each one
  // is — their name and trade, their hours, their work about the yard — is
  // src/folk/households.js, one entry a house; these are what they all share.
  householders: {
    notice: 5.5, // they look up at a man this near
    reach: 2.3, // …and may be spoken to from this near
    knock: 1.6, // how near the middle of a doorstep, to knock
    far: 60, // beyond this from him a figure is moved, but its joints are turned only now and then
    nodEvery: 25, // seconds between their nods told of in a toast: a walk down a lane is not a column of them
  },

  // The Great Theater on Highstrand Commons (src/scene/campus/theater.js): its shows, by the player's own clock.
  // Watching pays nothing and nothing about a show is saved. Each show: { id, title, kind, what (the playbill's
  // words), days (0 Sunday … 6 Saturday), hour (clock hours, a number or a list), minutes (a sitting's length: its
  // acts go round again while it lasts), also: [{ days, hour }] (more sittings, the weekend matinees), cast
  // { id: { name, woman, seat?, dancing? } }, acts: [{ name, backdrop, props, len, beats }] }.
  // A beat: { t (seconds into the act), … } and one of
  //   say: '…' (a caption; who: a cast id, or none for the announcer; sing: true for a sung line) ·
  //   who + at: mark (stand there at once: the curtain is shut) · who + enter: mark, to: mark (walk on) ·
  //   who + to: mark (walk) · who + exit: mark (walk off and go) · who + hide: true · who + face: 'audience' |
  //   'back' | 'left' | 'right' | a cast id | a mark · who + do: a chore (chores.js), 'juggle', or null ·
  //   who + bow: true · curtain: 'open' | 'close' · tune: a stage tune (audio.js sfx.stageTune) · applause: true.
  // `who` may be a list ('all': the whole cast), and `to` a list paired with it. The marks: center, left, right,
  // far-left, far-right, upcenter, back, back-left, back-right, front, front-left, front-right, front-far-left,
  // front-far-right, ring-1…ring-4 (a circle about the middle), wing-left, wing-right (offstage) — left and right
  // as the audience sees them. Backdrops: village, kitchen, drape, night, harvest, hall. Props: goose, sluice,
  // table, oven, sign, harp, stool, drum, lectern, lectern2, candle, sheaf, sheaf2 (each at a mark, or
  // { at, dx, dz }).
  theater: {
    sitting: 8, // minutes a sitting lasts when a show gives none
    heard: 30, // paces from the stage within which its music is heard (quiet, louder the nearer)
    pace: 1.25, // a performer's walking pace on the stage (paces a second)
    rehearsal: { from: 10, to: 22, minutes: [25, 40] }, // between shows: two of the play's cast run lines, at these minutes of these hours
    shows: [
      {
        id: 'miller',
        title: 'The Miller’s Daughter',
        kind: 'play',
        what: 'a play in three scenes',
        days: [0, 1, 2, 3, 4, 5, 6],
        hour: [19],
        minutes: 8,
        also: [{ days: [0, 6], hour: [14] }],
        cast: { hob: { name: 'Hob', woman: false }, rose: { name: 'Rose', woman: true }, pruett: { name: 'Dame Pruett', woman: true } },
        acts: [
          {
            name: 'Scene One: The Wheel Stops',
            backdrop: 'village',
            props: { sluice: 'back-left', goose: { at: 'back-left', dx: 0.2, dz: 0.1 } },
            len: 66,
            beats: [
              { t: 0, who: 'hob', at: 'right' },
              { t: 0, who: 'hob', face: 'back-left' },
              { t: 1, say: 'Scene One: The Wheel Stops. A summer morning at the mill.' },
              { t: 3, curtain: 'open' },
              { t: 3.5, tune: 'play' },
              { t: 6, who: 'hob', face: 'audience' },
              { t: 6.5, who: 'hob', say: 'Not one turn of the wheel all morning. Something is sitting on my sluice gate.' },
              { t: 11, who: 'rose', enter: 'wing-left', to: 'left' },
              { t: 11, who: 'rose', do: 'basket' },
              { t: 13.5, who: 'rose', say: 'It’s a goose, Father. A very large, very calm goose.' },
              { t: 17.5, who: 'hob', face: 'rose' },
              { t: 18, who: 'hob', say: 'Then shoo it off! The whole village is waiting on flour.' },
              { t: 22, who: 'rose', do: 'scatter' },
              { t: 22.5, who: 'rose', say: 'I asked her nicely. She looked at me like I owed her money.' },
              { t: 27, who: 'pruett', enter: 'wing-right', to: 'front-right' },
              { t: 29.5, who: 'pruett', say: 'Hob! Where is my flour? I have twelve loaves to bake and a wedding on Saturday.' },
              { t: 34.5, who: 'hob', face: 'pruett' },
              { t: 34.5, who: 'hob', do: 'reach' },
              { t: 35, who: 'hob', say: 'Take it up with the goose, Dame Pruett!' },
              { t: 39, who: 'pruett', face: 'back-left' },
              { t: 39, who: 'pruett', do: 'oversee' },
              { t: 39.5, who: 'pruett', say: 'I am not arguing with a goose. Not again. Not after last spring.' },
              { t: 45, who: 'rose', do: null },
              { t: 45, who: 'rose', say: 'What happened last spring?' },
              { t: 48, who: 'pruett', face: 'rose' },
              { t: 48, who: 'pruett', say: 'We don’t talk about last spring.' },
              { t: 52, who: 'hob', do: 'oversee' },
              { t: 52, who: 'hob', say: 'No flour, no bread, no wedding cake. That goose will be the ruin of us.' },
              { t: 57.5, who: 'rose', face: 'audience' },
              { t: 58, who: 'rose', say: 'Unless… we don’t need the mill today at all.' },
              { t: 62, curtain: 'close' },
              { t: 65, who: 'all', hide: true },
            ],
          },
          {
            name: 'Scene Two: Rose Has an Idea',
            backdrop: 'kitchen',
            props: { table: 'center', oven: 'back-right' },
            len: 66,
            beats: [
              { t: 0, who: 'rose', at: 'upcenter' },
              { t: 0, who: 'rose', do: 'knead' },
              { t: 1, say: 'Scene Two: Rose Has an Idea. The mill’s kitchen, an hour later.' },
              { t: 3, curtain: 'open' },
              { t: 3.5, tune: 'play' },
              { t: 6, who: 'rose', say: 'If the mill can’t grind today, I’ll bake with what’s in the bins: rye, barley and a little honey.' },
              { t: 12, who: 'hob', enter: 'wing-right', to: 'right' },
              { t: 14.5, who: 'hob', say: 'Rose, you can’t bake. You’re a miller’s daughter.' },
              { t: 19, who: 'rose', do: null },
              { t: 19, who: 'rose', face: 'hob' },
              { t: 19.5, who: 'rose', say: 'I’ve watched flour leave this house every day of my life. I’d like to see where it goes.' },
              { t: 25, who: 'hob', to: 'center-right' },
              { t: 27, who: 'rose', do: 'setdown' },
              { t: 27.5, who: 'rose', say: 'Try it. It’s still warm.' },
              { t: 31, who: 'rose', do: null },
              { t: 31, who: 'hob', do: 'tend' },
              { t: 34, who: 'hob', say: '…Rose. This is the best bread I have ever eaten.' },
              { t: 38.5, who: 'hob', face: 'audience' },
              { t: 38.5, who: 'hob', say: 'Don’t tell your mother I said that.' },
              { t: 42, who: 'rose', say: 'Mother told me the same thing about Grandmother’s bread.' },
              { t: 47, who: 'hob', do: null },
              { t: 47, who: 'hob', face: 'rose' },
              { t: 47.5, who: 'hob', say: 'Bake another dozen. I’ll carry them to the green myself.' },
              { t: 52, who: 'rose', face: 'audience' },
              { t: 52, who: 'rose', do: 'reach' },
              { t: 52.5, who: 'rose', say: 'A bakery at the mill! Why didn’t anyone think of this sooner?' },
              { t: 57.5, who: 'hob', say: 'Because no goose ever sat on the sluice gate before.' },
              { t: 62, curtain: 'close' },
              { t: 65, who: 'all', hide: true },
            ],
          },
          {
            name: 'Scene Three: The Goose Stays',
            backdrop: 'village',
            props: { sluice: 'back-left', goose: { at: 'back-left', dx: 0.2, dz: 0.1 }, sign: 'back-right' },
            len: 56,
            beats: [
              { t: 0, who: 'pruett', at: 'left' },
              { t: 0, who: 'hob', at: 'right' },
              { t: 1, say: 'Scene Three: The Goose Stays. The village green, on the wedding day.' },
              { t: 3, curtain: 'open' },
              { t: 3.5, tune: 'play' },
              { t: 6, who: 'pruett', face: 'hob' },
              { t: 6, who: 'pruett', say: 'Hob, these rolls are wonderful. Who made them?' },
              { t: 10, who: 'hob', do: 'oversee' },
              { t: 10, who: 'hob', say: 'My daughter did. It turns out the goose did us a favor.' },
              { t: 15, who: 'rose', enter: 'wing-left', to: 'center' },
              { t: 17.5, who: 'rose', say: 'We moved the sluice gate a foot to the left. The goose can keep the old one.' },
              { t: 22.5, who: 'pruett', face: 'rose' },
              { t: 22.5, who: 'pruett', say: 'A mill that grinds and a bakery that bakes. This village will never go hungry.' },
              { t: 28, who: 'hob', face: 'back-left' },
              { t: 28, who: 'hob', say: 'And a goose to guard them both. Nobody will sneak past her with a sack.' },
              { t: 33.5, who: 'rose', face: 'audience' },
              { t: 33.5, who: 'rose', say: 'Thank you all for coming. Mind the goose on your way out.' },
              { t: 38, who: ['hob', 'rose', 'pruett'], to: ['front-right', 'front', 'front-left'] },
              { t: 38, who: 'all', do: null },
              { t: 42, who: 'all', bow: true },
              { t: 42, applause: true },
              { t: 45.5, who: 'all', bow: true },
              { t: 47, tune: 'bow' },
              { t: 48.5, who: ['hob', 'rose', 'pruett'], to: ['right', 'center', 'left'] },
              { t: 51, curtain: 'close' },
              { t: 55, who: 'all', hide: true },
            ],
          },
        ],
      },
      {
        id: 'concert',
        title: 'An Evening of Strings and Song',
        kind: 'concert',
        what: 'a concert of harp, fiddle, drum and song',
        days: [0, 1, 3, 5],
        hour: [20],
        minutes: 8,
        also: [{ days: [0], hour: [15] }],
        cast: { maud: { name: 'Maud', woman: true, seat: true }, piers: { name: 'Piers', woman: false }, wren: { name: 'Wren', woman: true, dancing: true }, tobin: { name: 'Tobin', woman: false } },
        acts: [
          {
            name: 'The Lark at Morning',
            backdrop: 'drape',
            props: { harp: { at: 'left', dx: 0.55, dz: -0.35 }, drum: { at: 'far-right', dx: 0.6 } },
            len: 58,
            beats: [
              { t: 0, who: 'maud', at: 'left' },
              { t: 0, who: 'piers', at: 'center-right' },
              { t: 0, who: 'tobin', at: 'far-right' },
              { t: 1, say: 'An Evening of Strings and Song. Please welcome Maud on the harp and Piers on the fiddle.' },
              { t: 4, curtain: 'open' },
              { t: 6, who: 'maud', do: 'plait' },
              { t: 6, who: 'piers', do: 'tally' },
              { t: 6, tune: 'lark' },
              { t: 7, say: '“The Lark at Morning,” an old tune about the first bird up over the fields.' },
              { t: 20, tune: 'lark' },
              { t: 34, tune: 'lark' },
              { t: 48, who: ['maud', 'piers'], do: null },
              { t: 49, who: 'piers', bow: true },
              { t: 49, applause: true },
            ],
          },
          {
            name: 'The River Song',
            backdrop: 'drape',
            props: { harp: { at: 'left', dx: 0.55, dz: -0.35 }, drum: { at: 'far-right', dx: 0.6 } },
            len: 60,
            beats: [
              { t: 0, who: 'wren', enter: 'wing-left', to: 'front' },
              { t: 3, say: 'And now Wren, with “The River Song.”' },
              { t: 4, who: 'maud', do: 'plait' },
              { t: 4.5, tune: 'river' },
              { t: 5, who: 'wren', do: 'tend' },
              { t: 6, who: 'wren', sing: true, say: 'Down by the river where the willows lean,' },
              { t: 11, who: 'wren', sing: true, say: 'I left my worries in the water green.' },
              { t: 16, who: 'wren', sing: true, say: 'The water took them and it never came back,' },
              { t: 21, who: 'wren', sing: true, say: 'so I walked home lighter down the miller’s track.' },
              { t: 26, tune: 'river' },
              { t: 27, who: 'wren', sing: true, say: 'Now when the day is heavy and the work is long,' },
              { t: 32, who: 'wren', sing: true, say: 'I take my troubles to the river song.' },
              { t: 38, who: 'wren', do: 'reach' },
              { t: 38, who: 'wren', say: 'Sing it with me if you know it!' },
              { t: 42, tune: 'river' },
              { t: 43, who: 'wren', sing: true, say: 'Down by the river where the willows lean…' },
              { t: 50, who: ['wren', 'maud'], do: null },
              { t: 51, who: 'wren', bow: true },
              { t: 51, applause: true },
              { t: 55, who: 'wren', to: 'front-left' },
            ],
          },
          {
            name: 'The Mill Jig',
            backdrop: 'drape',
            props: { harp: { at: 'left', dx: 0.55, dz: -0.35 }, drum: { at: 'far-right', dx: 0.6 } },
            len: 56,
            beats: [
              { t: 0, say: 'To finish, “The Mill Jig.” Clap along if you like.' },
              { t: 3, who: 'tobin', do: 'hammer' },
              { t: 3, who: 'piers', do: 'tally' },
              { t: 3, who: 'maud', do: 'plait' },
              { t: 3, tune: 'jig' },
              { t: 5, who: 'wren', do: 'scatter' },
              { t: 6, who: 'wren', to: 'front-left' },
              { t: 11, who: 'wren', to: 'front-right' },
              { t: 16, who: 'wren', to: 'front' },
              { t: 17, tune: 'jig' },
              { t: 21, who: 'wren', to: 'front-left' },
              { t: 26, who: 'wren', to: 'front' },
              { t: 31, tune: 'jig' },
              { t: 40, who: 'all', do: null },
              { t: 41, who: ['piers', 'tobin', 'wren'], to: ['front-right', 'front-far-right', 'front-left'] },
              { t: 44, who: 'all', bow: true },
              { t: 44, applause: true },
              { t: 47, tune: 'bow' },
              { t: 48, who: ['piers', 'tobin', 'wren'], to: ['center-right', 'far-right', 'center'] },
              { t: 51, curtain: 'close' },
              { t: 55, who: 'all', hide: true },
            ],
          },
        ],
      },
      {
        id: 'talent',
        title: 'Highstrand Talent Night',
        kind: 'talent',
        what: 'a talent show with four acts',
        days: [2, 4, 6],
        hour: [20],
        minutes: 8,
        also: [{ days: [6], hour: [15] }],
        cast: { barty: { name: 'Barty', woman: false }, nell: { name: 'Nell', woman: true }, osric: { name: 'Osric', woman: false }, joan: { name: 'Old Joan', woman: true, seat: true }, kit: { name: 'Kit', woman: false, dancing: true } },
        acts: [
          {
            name: 'Welcome',
            backdrop: 'drape',
            props: {},
            len: 20,
            beats: [
              { t: 0.5, who: 'barty', enter: 'wing-right', to: 'front' },
              { t: 4, who: 'barty', do: 'scatter' },
              { t: 4, who: 'barty', say: 'Good evening, Highstrand! Welcome to Talent Night. Four brave students, one stage, no refunds.' },
              { t: 10, who: 'barty', say: 'First up: she studies engineering and has never dropped a ball. Please welcome Nell!' },
              { t: 15, applause: true },
              { t: 15.5, who: 'barty', do: null },
              { t: 15.5, who: 'barty', exit: 'wing-right' },
            ],
          },
          {
            name: 'Nell Juggles',
            backdrop: 'drape',
            props: {},
            len: 40,
            beats: [
              { t: 0, who: 'nell', at: 'center' },
              { t: 1, curtain: 'open' },
              { t: 3, who: 'nell', do: 'juggle' },
              { t: 3, tune: 'circus' },
              { t: 5, who: 'nell', say: 'Three balls is easy. Watch this.' },
              { t: 12, who: 'nell', say: 'Now, behind the back… almost. Let’s call that one a warm-up.' },
              { t: 19, tune: 'circus' },
              { t: 22, who: 'nell', say: 'This one is for my mother, who said juggling would never pay the rent. She was right!' },
              { t: 30, who: 'nell', do: null },
              { t: 30.5, who: 'nell', bow: true },
              { t: 30.5, applause: true },
              { t: 34, curtain: 'close' },
              { t: 37, who: 'nell', hide: true },
            ],
          },
          {
            name: 'Osric Sings',
            backdrop: 'drape',
            props: {},
            len: 52,
            beats: [
              { t: 0, who: 'barty', enter: 'wing-right', to: 'front' },
              { t: 3, who: 'barty', say: 'Next, a song about a sheep. I’m told it’s mostly true. Osric!' },
              { t: 7, who: 'barty', exit: 'wing-right' },
              { t: 7, who: 'osric', at: 'center' },
              { t: 8, curtain: 'open' },
              { t: 10, tune: 'sheep' },
              { t: 10.5, who: 'osric', do: 'tend' },
              { t: 11, who: 'osric', sing: true, say: 'I had a sheep named Daisy, the cleverest you’d meet;' },
              { t: 16, who: 'osric', sing: true, say: 'she learned to open gates and walk straight down the street.' },
              { t: 21, who: 'osric', sing: true, say: 'She ate the reeve’s best cabbage and the baker’s finest bun,' },
              { t: 26, who: 'osric', sing: true, say: 'and when they came to find her, she was napping in the sun.' },
              { t: 32, who: 'osric', do: 'reach' },
              { t: 32, who: 'osric', say: 'Everybody! Baa!' },
              { t: 36, who: 'osric', do: null },
              { t: 36.5, who: 'osric', bow: true },
              { t: 36.5, applause: true },
              { t: 41, curtain: 'close' },
              { t: 44, who: 'osric', hide: true },
            ],
          },
          {
            name: 'Old Joan’s Story',
            backdrop: 'night',
                        len: 54,
            beats: [
              { t: 0, who: 'barty', enter: 'wing-right', to: 'front' },
              { t: 3, who: 'barty', say: 'Our next guest has been telling stories longer than this theater has stood. Old Joan!' },
              { t: 8, who: 'barty', exit: 'wing-right' },
              { t: 8, who: 'joan', at: 'center' },
              { t: 9, curtain: 'open' },
              { t: 11, who: 'joan', do: 'scatter' },
              { t: 11, who: 'joan', say: 'This is the story of the day the pig became reeve.' },
              { t: 16, who: 'joan', say: 'Nobody voted for the pig. It just sat in the reeve’s chair and would not get up.' },
              { t: 22, who: 'joan', say: 'So the village said, fine. Let the pig choose where the new well goes.' },
              { t: 28, who: 'joan', do: 'oversee' },
              { t: 28, who: 'joan', say: 'The pig walked to the muddiest spot in the valley and lay down.' },
              { t: 34, who: 'joan', say: 'They dug right there. And that, my dears, is the sweetest water for miles.' },
              { t: 40, who: 'joan', do: null },
              { t: 40, who: 'joan', say: 'Never underestimate a pig.' },
              { t: 44, who: 'joan', bow: true },
              { t: 44, applause: true },
              { t: 48, curtain: 'close' },
              { t: 51, who: 'joan', hide: true },
            ],
          },
          {
            name: 'Kit Dances',
            backdrop: 'drape',
            props: {},
            len: 64,
            beats: [
              { t: 0, who: 'barty', enter: 'wing-right', to: 'front' },
              { t: 3, who: 'barty', say: 'To close the night, a dance so fast I get dizzy just watching. Kit!' },
              { t: 8, who: 'barty', exit: 'wing-right' },
              { t: 8, who: 'kit', at: 'center' },
              { t: 9, curtain: 'open' },
              { t: 10, tune: 'jig' },
              { t: 10.5, who: 'kit', do: 'scatter' },
              { t: 12, who: 'kit', to: 'left' },
              { t: 16, who: 'kit', to: 'right' },
              { t: 20, who: 'kit', to: 'center' },
              { t: 23, who: 'kit', do: 'reach' },
              { t: 23, who: 'kit', to: 'front' },
              { t: 24, tune: 'jig' },
              { t: 27, who: 'kit', to: 'back' },
              { t: 31, who: 'kit', do: 'scatter' },
              { t: 31, who: 'kit', to: 'left' },
              { t: 35, who: 'kit', to: 'right' },
              { t: 39, who: 'kit', to: 'center' },
              { t: 42, who: 'kit', do: null },
              { t: 43, who: 'kit', bow: true },
              { t: 43, applause: true },
              { t: 45, who: 'barty', enter: 'wing-right', to: 'front-right' },
              { t: 45, who: ['nell', 'osric', 'joan'], enter: 'wing-left', to: ['left', 'center-left', 'back'] },
              { t: 47, who: 'kit', to: 'front' },
              { t: 49, who: ['nell', 'osric', 'joan'], to: ['front-far-left', 'front-left', 'front-far-right'] },
              { t: 50, who: 'barty', say: 'Give them all a hand! Goodnight, everyone, and get home safe.' },
              { t: 55, who: 'all', bow: true },
              { t: 55, applause: true },
              { t: 56, tune: 'bow' },
              { t: 58, who: ['barty', 'nell', 'osric', 'joan', 'kit'], to: ['right', 'far-left', 'left', 'far-right', 'center'] },
              { t: 60.5, curtain: 'close' },
              { t: 63.5, who: 'all', hide: true },
            ],
          },
        ],
      },
      {
        id: 'poetry',
        title: 'Words by Lamplight',
        kind: 'poetry',
        what: 'an evening of poems',
        days: [1, 3, 5],
        hour: [18],
        minutes: 8,
        also: [{ days: [2, 4, 6, 0], hour: [22] }],
        cast: { elsie: { name: 'Elsie', woman: true }, tam: { name: 'Tam', woman: false } },
        acts: [
          {
            name: 'Bread',
            backdrop: 'night',
            props: { candle: { at: 'front', dx: -0.4 } },
            len: 40,
            beats: [
              { t: 0, who: 'elsie', at: 'center' },
              { t: 1, say: 'Words by Lamplight. Tonight’s poets are Elsie Barrow and Tam Reed.' },
              { t: 4, curtain: 'open' },
              { t: 5, tune: 'soft' },
              { t: 7, who: 'elsie', say: 'This one is called “Bread.”' },
              { t: 10.5, who: 'elsie', do: 'tend' },
              { t: 11, who: 'elsie', say: 'My grandmother’s hands knew the weight of a loaf' },
              { t: 16, who: 'elsie', say: 'the way a shepherd knows the weight of rain.' },
              { t: 21, who: 'elsie', say: 'She never measured. She just knew.' },
              { t: 26, who: 'elsie', say: 'I measure everything, and I am still learning.' },
              { t: 31, who: 'elsie', do: null },
              { t: 32, who: 'elsie', bow: true },
              { t: 32, applause: true },
              { t: 35, who: 'elsie', exit: 'wing-left' },
            ],
          },
          {
            name: 'Monday',
            backdrop: 'night',
            props: { candle: { at: 'front', dx: -0.4 } },
            len: 40,
            beats: [
              { t: 0, who: 'tam', enter: 'wing-right', to: 'center' },
              { t: 4, who: 'tam', say: 'Mine is short. It’s called “Monday.”' },
              { t: 8, who: 'tam', do: 'scatter' },
              { t: 8.5, who: 'tam', say: 'The week stands up and stretches like a dog.' },
              { t: 13.5, who: 'tam', say: 'I make a list. The list makes me.' },
              { t: 18.5, who: 'tam', say: 'By Friday, we are friends again.' },
              { t: 24, who: 'tam', do: null },
              { t: 24.5, who: 'tam', say: 'That’s all of it. Mondays are short when you write about them.' },
              { t: 30, who: 'tam', bow: true },
              { t: 30, applause: true },
              { t: 34, who: 'tam', to: 'right' },
            ],
          },
          {
            name: 'The Hill',
            backdrop: 'night',
            props: { candle: { at: 'front', dx: -0.4 } },
            len: 52,
            beats: [
              { t: 0, who: 'elsie', enter: 'wing-left', to: 'left' },
              { t: 3.5, who: 'elsie', say: 'We wrote the last one together. It’s called “The Hill.”' },
              { t: 7, tune: 'soft' },
              { t: 8, who: 'tam', say: 'Halfway up, the hill is the whole world.' },
              { t: 13, who: 'elsie', say: 'At the top, the world is only a hill.' },
              { t: 18, who: 'tam', say: 'I carried a stone all the way up.' },
              { t: 23, who: 'elsie', say: 'I carried a song. It weighed less.' },
              { t: 28, who: 'tam', face: 'elsie' },
              { t: 28, who: 'elsie', face: 'tam' },
              { t: 28.5, who: 'tam', say: 'We sat. The sun went down. We walked home in the dark…' },
              { t: 34, who: 'elsie', say: '…and the dark was kind.' },
              { t: 39, who: ['tam', 'elsie'], to: ['front-right', 'front-left'] },
              { t: 42.5, who: 'all', bow: true },
              { t: 42.5, applause: true },
              { t: 45, who: ['tam', 'elsie'], to: ['right', 'left'] },
              { t: 47.5, curtain: 'close' },
              { t: 51, who: 'all', hide: true },
            ],
          },
        ],
      },
      {
        id: 'dance',
        title: 'The Harvest Dance',
        kind: 'dance',
        what: 'the farming year in a dance, from sowing to the last sheaf',
        days: [0, 2, 4, 6],
        hour: [18],
        minutes: 8,
        also: [{ days: [1, 3, 5], hour: [22] }, { days: [0, 6], hour: [16] }],
        cast: {
          anna: { name: 'Anna', woman: true, dancing: true },
          cole: { name: 'Cole', woman: false, dancing: true },
          ivy: { name: 'Ivy', woman: true, dancing: true },
          roland: { name: 'Roland', woman: false, dancing: true },
        },
        acts: [
          {
            name: 'The Sowing',
            backdrop: 'harvest',
            props: { sheaf: 'back-left', sheaf2: 'back-right' },
            len: 48,
            beats: [
              { t: 0, who: ['anna', 'cole', 'ivy', 'roland'], at: ['ring-1', 'ring-2', 'ring-3', 'ring-4'] },
              { t: 1, say: 'The Harvest Dance: the farming year, from the sowing to the last sheaf.' },
              { t: 3, curtain: 'open' },
              { t: 4, tune: 'dance' },
              { t: 5, who: 'all', do: 'scatter' },
              { t: 7, who: ['anna', 'cole', 'ivy', 'roland'], to: ['ring-2', 'ring-3', 'ring-4', 'ring-1'] },
              { t: 10.5, who: ['anna', 'cole', 'ivy', 'roland'], to: ['ring-3', 'ring-4', 'ring-1', 'ring-2'] },
              { t: 14, who: ['anna', 'cole', 'ivy', 'roland'], to: ['ring-4', 'ring-1', 'ring-2', 'ring-3'] },
              { t: 17.5, who: ['anna', 'cole', 'ivy', 'roland'], to: ['ring-1', 'ring-2', 'ring-3', 'ring-4'] },
              { t: 20, tune: 'dance' },
              { t: 21, who: 'all', do: 'reach' },
              { t: 21.5, say: 'First the seed goes into the ground, by hand, a fistful at a time.' },
              { t: 24, who: ['anna', 'cole', 'ivy', 'roland'], to: ['ring-4', 'ring-1', 'ring-2', 'ring-3'] },
              { t: 27.5, who: ['anna', 'cole', 'ivy', 'roland'], to: ['ring-3', 'ring-4', 'ring-1', 'ring-2'] },
              { t: 31, who: ['anna', 'cole', 'ivy', 'roland'], to: ['ring-2', 'ring-3', 'ring-4', 'ring-1'] },
              { t: 34.5, who: ['anna', 'cole', 'ivy', 'roland'], to: ['ring-1', 'ring-2', 'ring-3', 'ring-4'] },
              { t: 38, who: 'all', do: null },
              { t: 39, who: 'all', face: 'audience' },
              { t: 40, who: 'all', bow: true },
              { t: 40, applause: true },
            ],
          },
          {
            name: 'The Reaping',
            backdrop: 'harvest',
            props: { sheaf: 'back-left', sheaf2: 'back-right' },
            len: 46,
            beats: [
              { t: 0, tune: 'dance' },
              { t: 0.5, say: 'Then the long days of summer, and the reaping, row by row.' },
              { t: 2, who: ['anna', 'cole', 'ivy', 'roland'], to: ['front-far-left', 'front-left', 'front-right', 'front-far-right'] },
              { t: 6, who: 'all', do: 'gather' },
              { t: 11, who: 'all', do: null },
              { t: 11.5, who: ['anna', 'cole', 'ivy', 'roland'], to: ['back-left', 'center-left', 'center-right', 'back-right'] },
              { t: 15, who: 'all', do: 'gather' },
              { t: 16, tune: 'dance' },
              { t: 20, who: 'all', do: null },
              { t: 20.5, who: ['anna', 'cole', 'ivy', 'roland'], to: ['front-far-left', 'front-left', 'front-right', 'front-far-right'] },
              { t: 24.5, who: 'all', do: 'gather' },
              { t: 29.5, who: 'all', do: 'scatter' },
              { t: 30, who: ['anna', 'cole', 'ivy', 'roland'], to: ['ring-1', 'ring-2', 'ring-3', 'ring-4'] },
              { t: 32, tune: 'dance' },
              { t: 34, who: ['anna', 'cole', 'ivy', 'roland'], to: ['ring-2', 'ring-3', 'ring-4', 'ring-1'] },
              { t: 38, who: ['anna', 'cole', 'ivy', 'roland'], to: ['ring-3', 'ring-4', 'ring-1', 'ring-2'] },
              { t: 42, who: 'all', do: null },
            ],
          },
          {
            name: 'The Last Sheaf',
            backdrop: 'harvest',
            props: { sheaf: 'back-left', sheaf2: 'back-right' },
            len: 46,
            beats: [
              { t: 0, say: 'And last of all, the harvest home, with everyone dancing together.' },
              { t: 1, tune: 'jig' },
              { t: 2, who: 'all', do: 'reach' },
              { t: 3, who: ['anna', 'cole', 'ivy', 'roland'], to: ['ring-4', 'ring-1', 'ring-2', 'ring-3'] },
              { t: 6, who: ['anna', 'cole', 'ivy', 'roland'], to: ['ring-1', 'ring-2', 'ring-3', 'ring-4'] },
              { t: 9, who: ['anna', 'cole', 'ivy', 'roland'], to: ['ring-2', 'ring-3', 'ring-4', 'ring-1'] },
              { t: 12, who: ['anna', 'cole', 'ivy', 'roland'], to: ['ring-3', 'ring-4', 'ring-1', 'ring-2'] },
              { t: 15, tune: 'jig' },
              { t: 15, who: ['anna', 'cole', 'ivy', 'roland'], to: ['ring-4', 'ring-1', 'ring-2', 'ring-3'] },
              { t: 18, who: ['anna', 'cole', 'ivy', 'roland'], to: ['ring-1', 'ring-2', 'ring-3', 'ring-4'] },
              { t: 21, who: 'all', do: null },
              { t: 22, who: ['anna', 'cole', 'ivy', 'roland'], to: ['front-far-left', 'front-left', 'front-right', 'front-far-right'] },
              { t: 26, who: 'all', face: 'audience' },
              { t: 27, who: 'all', bow: true },
              { t: 27, applause: true },
              { t: 30.5, who: 'all', bow: true },
              { t: 32, tune: 'bow' },
              { t: 34, who: ['anna', 'cole', 'ivy', 'roland'], to: ['ring-1', 'ring-2', 'ring-3', 'ring-4'] },
              { t: 38, curtain: 'close' },
              { t: 42, who: 'all', hide: true },
            ],
          },
        ],
      },
      {
        id: 'debate',
        title: 'The Great Debate: Cats or Dogs?',
        kind: 'debate',
        what: 'a comedy debate',
        days: [0, 1, 2, 3, 4, 5, 6],
        hour: [21],
        minutes: 8,
        also: [{ days: [0, 6], hour: [17] }],
        cast: { hester: { name: 'Dame Hester', woman: true }, ned: { name: 'Ned', woman: false }, ada: { name: 'Ada', woman: true } },
        acts: [
          {
            name: 'Opening Statements',
            backdrop: 'hall',
            props: { lectern: { at: 'right', dx: 0.6 }, lectern2: { at: 'left', dx: 0.6 } },
            len: 64,
            beats: [
              { t: 0, who: 'ned', at: 'right' },
              { t: 0, who: 'ada', at: 'left' },
              { t: 0, who: 'hester', at: 'back' },
              { t: 2, curtain: 'open' },
              { t: 2.5, tune: 'fanfare' },
              { t: 4, who: 'hester', do: 'scatter' },
              { t: 4, who: 'hester', say: 'Welcome to the Great Debate. Tonight’s question: which is better, a cat or a dog?' },
              { t: 10, who: 'hester', say: 'For the cats, Ned Fowler. For the dogs, Ada Thorne. Ned, you may begin.' },
              { t: 15, who: 'hester', do: null },
              { t: 16, who: 'ned', do: 'scatter' },
              { t: 16, who: 'ned', say: 'A cat is clean, quiet and independent. A cat will never wake you at dawn to go outside.' },
              { t: 22, who: 'ada', face: 'ned' },
              { t: 22, who: 'ada', say: 'A cat will wake you at dawn to complain about breakfast.' },
              { t: 27, who: 'hester', face: 'ada' },
              { t: 27, who: 'hester', say: 'Ada, please wait your turn.' },
              { t: 31, who: 'ned', say: 'A cat keeps the mice out of the grain. What does a dog keep out?' },
              { t: 36, who: 'ada', do: 'reach' },
              { t: 36, who: 'ada', say: 'Wolves! Thieves! The tax collector!' },
              { t: 40.5, who: 'hester', face: 'audience' },
              { t: 41, who: 'hester', say: 'Ada, your opening statement, please.' },
              { t: 44.5, who: 'ned', do: null },
              { t: 45, who: 'ada', do: 'scatter' },
              { t: 45, who: 'ada', say: 'A dog is loyal. A dog is happy to see you every single time you come home.' },
              { t: 51, who: 'ned', face: 'ada' },
              { t: 51, who: 'ned', say: 'A dog is happy to see the mail carrier, too. A dog has no standards.' },
              { t: 56, applause: true },
              { t: 57, who: 'hester', say: 'We’ll take a short break while everyone calms down.' },
              { t: 60, who: 'all', do: null },
              { t: 61, curtain: 'close' },
            ],
          },
          {
            name: 'Rebuttals',
            backdrop: 'hall',
            props: { lectern: { at: 'right', dx: 0.6 }, lectern2: { at: 'left', dx: 0.6 } },
            len: 62,
            beats: [
              { t: 0, who: 'all', face: 'audience' },
              { t: 2, curtain: 'open' },
              { t: 4, who: 'hester', say: 'Round two. Ned, what does a cat do for a family?' },
              { t: 9, who: 'ned', say: 'It sits on whatever you are reading, so you know it loves you.' },
              { t: 15, who: 'ada', say: 'A dog brings you a stick, so you know it loves you.' },
              { t: 20, who: 'ned', face: 'ada' },
              { t: 20, who: 'ned', say: 'A dog brings you a stick covered in mud and puts it on your bed.' },
              { t: 26, who: 'ada', do: 'oversee' },
              { t: 26, who: 'ada', say: 'That is a gift. Some of us know how to accept a gift.' },
              { t: 32, who: 'hester', do: 'reach' },
              { t: 32, who: 'hester', say: 'Final points! Ned?' },
              { t: 35, who: 'hester', do: null },
              { t: 35, who: 'ned', face: 'audience' },
              { t: 35, who: 'ned', say: 'Cats built this university. Just ask any cat. It will tell you so.' },
              { t: 41, who: 'hester', say: 'Ada?' },
              { t: 43, who: 'ada', do: null },
              { t: 43, who: 'ada', say: 'Raise your hand if a happy dog has ever made your day.' },
              { t: 49, who: 'hester', say: 'That is… a lot of hands.' },
              { t: 53, who: 'ned', do: 'oversee' },
              { t: 53, who: 'ned', say: 'That’s not fair. Cats don’t have hands.' },
              { t: 57, applause: true },
              { t: 58, who: 'all', do: null },
              { t: 59, curtain: 'close' },
            ],
          },
          {
            name: 'The Verdict',
            backdrop: 'hall',
            props: { lectern: { at: 'right', dx: 0.6 }, lectern2: { at: 'left', dx: 0.6 } },
            len: 46,
            beats: [
              { t: 2, curtain: 'open' },
              { t: 3, tune: 'fanfare' },
              { t: 4.5, who: 'hester', say: 'The judges have decided. The winner is… whichever one is sitting on your lap right now.' },
              { t: 11, who: 'ned', face: 'ada' },
              { t: 11, who: 'ada', face: 'ned' },
              { t: 11.5, who: 'ned', say: 'I can live with that.' },
              { t: 15, who: 'ada', say: 'So can I. Truce?' },
              { t: 19, who: ['ned', 'ada', 'hester'], to: ['front-right', 'front-left', 'front'] },
              { t: 22.5, who: 'all', face: 'audience' },
              { t: 23, who: 'hester', say: 'Goodnight, everyone. Be kind to your animals, and to each other.' },
              { t: 29, who: 'all', bow: true },
              { t: 29, applause: true },
              { t: 32, tune: 'bow' },
              { t: 34, who: ['ned', 'ada', 'hester'], to: ['right', 'left', 'back'] },
              { t: 38, curtain: 'close' },
              { t: 42, who: 'all', hide: true },
            ],
          },
        ],
      },
    ],
    // between shows, now and then: two of the play's cast run their lines on the open stage
    rehearsalScript: {
      cast: ['hob', 'rose'],
      len: 64,
      beats: [
        { t: 0, who: 'hob', at: 'center-right' },
        { t: 0, who: 'rose', at: 'center-left' },
        { t: 0, who: ['hob', 'rose'], do: 'tally' },
        { t: 1, curtain: 'open' },
        { t: 4, who: 'hob', say: 'Not one turn of the wheel all morning. Something is sitting on my… what’s my line?' },
        { t: 10, who: 'rose', say: '“Sluice gate.” You always forget “sluice gate.”' },
        { t: 15, who: 'hob', do: null },
        { t: 15, who: 'hob', face: 'audience' },
        { t: 15.5, who: 'hob', say: 'Not one turn of the wheel all morning. Something is sitting on my sluice gate.' },
        { t: 21, who: 'rose', do: null },
        { t: 21, who: 'rose', to: 'left' },
        { t: 23, who: 'rose', say: 'It’s a goose, Father. A very large, very calm goose.' },
        { t: 28, who: 'hob', face: 'rose' },
        { t: 28, who: 'hob', say: 'Then shoo it off! The whole village… no, wait. Then shoo it off!' },
        { t: 34, who: 'rose', do: 'scatter' },
        { t: 34, who: 'rose', say: 'Let’s take it again from the top. And slower, so the back row can hear you.' },
        { t: 40, who: 'rose', do: null },
        { t: 40, who: ['hob', 'rose'], to: ['center-right', 'center-left'] },
        { t: 43, who: ['hob', 'rose'], do: 'tally' },
        { t: 44, who: 'hob', say: 'Did we ever decide what happened last spring?' },
        { t: 50, who: 'rose', say: 'The goose knows. The goose isn’t telling.' },
        { t: 56, who: ['hob', 'rose'], do: null },
        { t: 58, who: ['hob', 'rose'], face: 'audience' },
      ],
    },
  },

  // The sky keeps the hour of the player's own clock: the sun rises and sets
  // at fixed clock hours wherever he plays; the season sets only how high it rides.
  sky: {
    sunrise: 6, // the clock hour the sun clears the eastern hills (dawn's colours come before it)
    sunset: 18, // the clock hour the sun meets the western hills (the golden hour comes before it)
    latitude: 45, // degrees north of the equator: how high the sun rides, season by season
    refresh: 5, // seconds between repaints of the sky and its light (the sun moves a hair in that time)
  },

  campfireTiers: [
    { minStreak: 30, name: 'roaring' },
    { minStreak: 7, name: 'healthy' },
    { minStreak: 1, name: 'small' },
    { minStreak: 0, name: 'embers' },
  ],
};

export function campfireTier(streak) {
  return CONFIG.campfireTiers.find((t) => streak >= t.minStreak).name;
}

// The five masters in the order their paths are told (src/state/paths.js PATH_ORDER):
// the swordsman, the wizard, the artificer, the dragic, the meric.
export const MASTER_ORDER = ['warin', 'idonea', 'gervase', 'basilia', 'oswin'];
// A master as he is named: "Sir Warin", "Dame Idonea", "Master Gervase", "Lady Basilia", "Elder Oswin".
export const masterWho = (id) => {
  const m = Object.hasOwn(CONFIG.masters, id) ? CONFIG.masters[id] : null;
  return m ? `${m.honor} ${m.name}` : '';
};
// The kind a master teaches (his path id), and the master who teaches a kind: each teaches his own and
// no other (One Kind Each). null for anything that is not one of them.
export const pathOfMaster = (id) => (Object.hasOwn(CONFIG.masters, id) ? CONFIG.masters[id].path : null);
export const masterOfPath = (pathId) => MASTER_ORDER.find((id) => CONFIG.masters[id].path === pathId) ?? null;

export function rankForTotalLevels(total) {
  let current = CONFIG.ranks[0].title;
  for (const r of CONFIG.ranks) if (total >= r.totalLevels) current = r.title;
  return current;
}

// The road to the next rank, for the HUD's bar. `stats` is the save's
// { key: { level, xp } }. Each level's XP counts as a fraction of a level, so
// the bar moves with every deed, not only on a level-up. At the top rank,
// next is null.
export function rankProgress(stats) {
  const all = Object.values(stats);
  const total = all.reduce((a, s) => a + s.level, 0);
  const exact = all.reduce((a, s) => a + s.level + Math.min(1, s.xp / (CONFIG.xpPerLevel * s.level)), 0);
  const ranks = CONFIG.ranks;
  const i = ranks.findIndex((r) => total < r.totalLevels);
  if (i === -1) return { next: null, total, need: 0, frac: 1 };
  const from = i === 0 ? 0 : ranks[i - 1].totalLevels;
  const to = ranks[i].totalLevels;
  return {
    next: ranks[i].title,
    total,
    to,
    need: to - total,
    frac: Math.max(0, Math.min(1, (exact - from) / (to - from))),
  };
}
