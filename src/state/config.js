export const CONFIG = {
  saveKey: 'crownbound_save',

  // Names on the Map of the Kingdom (M). The village is the one place the
  // player walks; the kingdom around it is drawn on the map only.
  realm: {
    kingdom: 'Aldermere',
    village: 'Brackenley', // the Chronicler is told to name it in every entry
    lake: 'Lake Laney', // the great lake at the kingdom's heart
  },
  saveVersion: 14, // v2 monthly; v3 sleep; v4 sleep ledger; v5 shop; v6 the earned Coronation; v7 the reckoning; v8 the chronicle; v9 the chest; v10 the virtues renamed; v11 Intelligence starts at level 1; v12 the miller's strip; v13 the daily money book; v14 several deeds a day

  xpPerLevel: 100, // next level costs 100 × current level

  ranks: [
    { title: 'Peasant', totalLevels: 4 },
    { title: 'Squire', totalLevels: 12 },
    { title: 'Knight', totalLevels: 25 },
    { title: 'Lord', totalLevels: 45 },
    { title: 'King', totalLevels: 70 },
  ],

  rewards: {
    // A daily deed pays by how long it is set for on the calendar (2026-12-03, the
    // owner: "every 15 minute of a task is 5xp"): xpPer15 for each quarter hour —
    // an hour is 20 XP. A deed with no length (set before the calendar, or not yet
    // given a time) counts as `minutes`. The coins are the same for every deed.
    daily: { xpPer15: 5, coins: 10, minutes: 60 },
    weekly: { xp: 100, coins: 50 },
    monthly: { xp: 300, coins: 150 },
    ratCoins: 2,
    // a savings goal won when a month closes: Intelligence XP only — never coins (the two purses never mix)
    goalXp: 300,
  },

  quests: {
    dailyMax: 5, // deeds the board will take in one day; each pays the daily reward in full
    calendarDays: 7, // days the Quest Board's calendar offers: today and the six after it
    quarter: 15, // the calendar's step: a deed starts on a quarter hour and lasts so many of them
    maxMinutes: 480, // the longest one deed may be set for (8 hours)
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
  sleep: {
    minHours: 7, // a real night's rest
    maxHours: 13, // the bedtime must be from last night, not days ago
    wakeByHour: 8, // back at the game by 08:00 local to count as rising with the dawn
    wisXp: 10,
    coins: 10,
    staminaBonus: 80, // extra cap (and pool) for the rest of the day (doubled with the caps, 2026-12-03)
  },

  // The Chapwoman's Cart. The sacred rule: coins buy comfort and swagger,
  // never virtue — no XP, no streak repair, no stamina is ever for sale.
  // She keeps her cart by the path every day from `opens` till `closes` (hours
  // by the player's own clock). She walks her mule up the east road a little
  // before `opens`, timed to be set up on the hour, and leads it on down the
  // west road at `closes` (src/scene/cartday.js is her timetable).
  shop: {
    opens: 8, // 8 AM
    closes: 17, // 5 PM
    pace: 1.2, // how fast she and the mule walk the road, units a second (he walks 4.2)
    // Her stock turns over day by day (src/state/stock.js): bread every day,
    // and of everything else a share, so that each ware comes round once in
    // every `rotation` days. ?stock=all (and the test world's `stock all`)
    // has her carry everything.
    always: ['loaf'],
    rotation: 3,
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
  // loaves bought from the chapwoman wait in its larder until eaten (a full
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

  dummy: {
    // Athleticism XP per hit by hits-so-far-today: heavily diminishing, hard cap
    xpForHit(hitsToday) {
      if (hitsToday < 10) return 2;
      if (hitsToday < 25) return 1;
      return 0;
    },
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
  // The Four Paths (v5, The Ascension Arc): what belongs to no one art. The arts
  // themselves — their costs, waits and blows — are src/state/paths.js.
  paths: {
    minRank: 'Squire', // the rank at which a path is chosen, once and for good
    powerPerLevel: 0.05, // each level of the path's virtue past the first adds this to every art's power
    // spells and devices have no weapon to grow with (a sword is bought): they grow with his rank instead
    rankPower: { Peasant: 1, Squire: 1, Knight: 1.6, Lord: 2.2, King: 2.6 },
    // a swordsman's blows are the weapon in his hand PLUS this, by his rank: a trained arm makes
    // a stick dangerous, and good steel in it better still
    edge: { Peasant: 0, Squire: 1, Knight: 2, Lord: 3, King: 4 },
    // the share of every blow his outfit turns aside as a Squire, a Knight and a Lord (a King wears a Lord's).
    // The swordsman's is the best: he has no magic to hide behind.
    armor: {
      sword: [0.3, 0.45, 0.6],
      artificer: [0.2, 0.3, 0.4],
      sorcerer: [0.12, 0.2, 0.28],
      wizard: [0.1, 0.18, 0.25],
    },
    handsFrom: 'Knight', // from this rank a wizard may cast his lesser spells bare-handed…
    handsPower: 0.7, // …at this share of their power (his spellcaster does better, and the great spells need it)
    aimCone: 0.45, // rad either side of where the camera looks, within which an art turns itself on the nearest foe
    aimRange: 24, // …and no further off than this
    hang: 0.4, // an art done in the air: he falls at this share of his weight while he is at it
  },
  // The Ascension (v5): one piece of work a rank, given by Sir Warin. Each is won by
  // arms, or — with Wisdom enough — by wits. They pay coin and a name, never virtue.
  //   at / side: where along the east road it lies (paces from the village, and off to one side)
  //   wits: the level of Wisdom at which the other way through is open
  arc: {
    wolves: { rank: 'Squire', pay: 60, wits: 4, at: 111, side: 9 },
    boar: { rank: 'Knight', pay: 120, wits: 8, at: 202, side: -10 },
    militia: { rank: 'Knight', friends: 8, max: 6 }, // villagers who must know him before they will muster; how many come
    bandits: { rank: 'Lord', pay: 250, wits: 12, at: 234, side: 11 },
    leash: 34, // foes forget him this far from their own ground, and go back
    muster: 62, // a band whose work is taken is there once he comes this near its ground…
    dismiss: 92, // …and gone — whole again, the next time — once he is this far off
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

  // The miller's night (src/scene/millerday.js): by the player's own clock he
  // walks his rounds from `up` and goes into his shed behind the granary to
  // sleep at `abed`, shutting the door after him.
  miller: {
    up: 6,
    abed: 21,
  },

  // The miller's strip: a wheat field worked one job per real day — till,
  // sow, tend, reap — so the crop grows only across the days you turn up.
  // It pays the purse and never a virtue: no XP is earned in the field.
  farm: {
    rows: 10, // ridges in the strip; a day's job is every one of them
    wage: 4, // coins for a finished day of tilling, sowing or weeding
    harvestPay: 20, // coins when the wheat is brought in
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
  },

  // Sir Warin (src/folk/trainer.js, trainerTalk.js): the knight who keeps the training
  // yard east of the green. He takes a Squire through the choosing of his path and
  // teaches every art of it. He is "Sir <name>" wherever he is named.
  knight: {
    name: 'Warin',
    reach: 2.7, // E at him from this far off
    watch: 9, // he turns his head to a man this near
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
  // villagers who only nod (the clerk, the miller, the keeper of the cart).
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
    // The thatcher, by the field lane: up on his own roof from first light,
    // new-laying the front slope a course a day, down his ladders for another
    // yealm now and then. Gruff, and full of sayings about getting a job done
    // a piece at a time. Of an evening he sits on his stool at the door
    // pointing spars; at night he is within, and comes to a knock.
    thatcher: {
      name: 'Roger',
      hail: 5.5, // from up there he sees a stranger coming further off than she does
      callFor: 9,
      callGone: 8,
      reach: 2.6, // how near him (or the foot of his ladder, while he is up it) E is offered
      knock: 1.7,
      notice: 7,
      company: 6.5, // he does not go up, come down or go in while he is this near (not for the clock, anyway)
      up: 7, // out of his door and up his ladder
      down: 18, // down off the roof when the sun is: to his stool by the door
      abed: 21, // in at his door
      pace: 0.8, // his walk, units a second
      climb: 0.5, // up or down a ladder, units a second (his hips' rise)
      trip: [55, 95], // seconds of work on the roof between trips down for another yealm
      // His front slope: `first` courses down as the house was built, `courses`
      // in all (eight strakes of three — the house's own file counts them too),
      // and `perDay` more each real day from the day a save first sees it.
      roof: { first: 12, courses: 24, perDay: 1 },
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
