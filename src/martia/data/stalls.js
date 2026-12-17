// THE STRIP'S DATA — every tuning number and every word a player reads on the Strip, at Gate Square, at Clock
// Square and at both gates' guard posts. Owner: STRIP (the strip builder). PURE: it imports only the pure config
// (the city's name, the loaf's price, the larder's cap are READ there, never typed here) and loads in plain node.
// LAZY: reached only through the Martia chunk (src/martia/stalls.js and src/scene/martia/sites/strip.js import it;
// nothing of the first load may).
//
// What it holds:
//   STALL ROWS   one row per Strip pitch of plan.STALLS (stall0…stall23): who keeps it (a name, woman or man, a chore
//                of townfolk.js / chores.js that needs no tool in hand), what it sells or shows (`ware`: what the site
//                heaps on its counter), its label (the E prompt), and its words. A FOOD row has `bite` { text, price }
//                (3–8 coins, eaten at once: DATA.heal HP), `greet`, `eat`, `hale` (hale, he eats for pleasure) and
//                `calls` (the call-outs: a tag over the head through ctx.hail). The BAKER's row (DATA.baker) also sells
//                the loaf for the larder (its price CONFIG.shop.items 'loaf', its cap CONFIG.chest.larderCap). A GOODS
//                row has `look` (a look, a price he names), the reply DATA.words.notToday and `bye`: nothing is sold.
//   GUARDS       the two at the South Gate and the two at the North Gate: a name, a line by day, a line by night;
//                the first South Gate guard tells a newcomer the city's one rule (DATA.words.rule).
//   BOARDS       the city map's lines at Gate Square and at Clock Square: {r1} {r2} {r3} {r4} {bar} {square}
//                {racecourse} are the plan's own names of those sites (plan.SITES[id].name), filled by stalls.js.
//   NUMBERS      the hours, the hail's limits, the figure budget, the spots' radii, the awnings' swing, the clock.
// Every string here is run through scripts/bench/martia-words.mjs by scripts/bench/stalls.node.mjs.
import { CONFIG } from '../../state/config.js';

const CITY = CONFIG.realm.city;
const LOAF = CONFIG.shop.items.find((i) => i.id === 'loaf');

export const DATA = {
  // ---------------------------------------------------------------- numbers
  heal: 4, // HP a bite mends (never past full)
  loaf: { price: LOAF?.price ?? 10, cap: CONFIG.chest.larderCap }, // READ from the config (never typed): the bench checks both
  hours: {
    open: 8, // every stall stands from 8…
    close: 22, // …until 22 (the clock's hour; ctx.clock())
    nightFood: 5, // off those hours one stall in three: the baker, this many other food stalls…
    nightGoods: 2, // …and this many goods stalls (1 + 5 + 2 = 8 of 24)
    nightFrom: 21, // the guards' night line from this hour…
    nightTo: 6, // …until this one
  },
  hail: {
    every: 30, // seconds: at most one stallholder's call this often from the Strip (the glue's own limiter is 6 s)
    within: 25, // a holder calls only within this of him
    margin: 3, // and only while he is on the Strip's ground or this near it
  },
  figures: {
    max: 6, // the strip's ceiling of figures shown at once, guards counted in (RULINGS R22's 8, lowered by R37 (e))
    within: 60, // nobody of the strip is shown beyond this
    rerank: 0.5, // seconds between two choices of who is shown
    guardNear: 30, // he is "by a gate" within this of its post: its two guards are shown first
  },
  radius: { stall: 1.6, guard: 1.3, board: 1.4, bench: 0.8 }, // the spots' reach
  awning: {
    hinge: 2.45, // the let-down flap's hinge, high over the counter's front edge
    length: 1.1, // the flap, from its hinge
    open: 0.26, // radians above level when the stall stands open (a canopy over the buyer)
    shut: -Math.PI / 2, // hanging straight down over the counter when the stall is shut
    speed: 1.4, // radians a second as it is let down or raised
  },
  clock: {
    strikeSeconds: 1.6, // the jack's one blow: the hammer drawn back and brought down on the gong
    gearsWithin: 140, // the gears and hands are moved only while he is this near the tower
    strikeHeard: 120, // the blow is heard (fainter with distance) within this
  },
  baker: 'stall19', // the stall that sells the loaf, and is open at every hour

  // ---------------------------------------------------------------- the Strip's stalls (plan.STALLS: stall0…stall23)
  stalls: {
    // goods at the north end (for looking: their lines and calls name no price, for nothing on them is sold — R43)
    stall0: {
      ware: 'tools',
      label: 'Tad’s tools',
      holder: { name: 'Tad', woman: false, chore: 'oversee' },
      look: 'Good iron. Hammers, a hand saw, a set of chisels. That saw will still cut true when your grandchildren use it.',
      bye: 'They will be here. Iron is patient.',
      calls: ['Tools! Good iron, made to last!', 'Hammers and saws! Go build something!'],
    },
    stall1: {
      ware: 'lamps',
      label: 'Linnet’s lamps',
      holder: { name: 'Linnet', woman: true, chore: 'wipe' },
      look: 'Brass lamps and tin lanterns. This little one burns all night on a cup of oil.',
      bye: 'Come back when the nights get long.',
      calls: ['Lamps! Light your way home!', 'Lanterns! Brass and tin, bright as noon!'],
    },
    stall2: {
      ware: 'rope',
      label: 'Lyle’s rope',
      holder: { name: 'Lyle', woman: false, chore: 'oversee' },
      look: 'Rope, any length you like. Good hemp, laid by hand. Ten paces of it will hold a horse.',
      bye: 'Nobody needs rope until they need rope.',
      calls: ['Rope! It will hold a horse!', 'Good hemp rope! Any length you like!'],
    },
    stall3: {
      ware: 'baskets',
      label: 'Elva’s baskets',
      holder: { name: 'Elva', woman: true, chore: 'weave' },
      look: 'Baskets, woven this week. This one carries a whole market day home.',
      bye: 'Suit yourself. Baskets do not spoil.',
      calls: ['Baskets! Woven this week!', 'Carry more home! Baskets here!'],
    },
    // food down the middle
    stall4: {
      ware: 'sweets',
      label: 'Mopsa’s sweets',
      holder: { name: 'Mopsa', woman: true, chore: 'wipe' },
      bite: { text: 'A bag of honey drops.', price: 3 },
      greet: 'Sweets for the road! Honey drops, sugared nuts, and a ginger twist for the brave.',
      eat: 'You suck a honey drop down to nothing. Sweet, a little smoky, and gone too soon.',
      hale: 'You eat them for the joy of it. Some days call for a honey drop.',
      calls: ['Honey drops! Sweet as a sunny day!', 'Ginger twists! They bite back!', 'Sugar for the walk home!'],
    },
    stall5: {
      ware: 'nuts',
      label: 'Brock’s chestnuts',
      holder: { name: 'Brock', woman: false, chore: 'oversee' },
      bite: { text: 'A cone of hot chestnuts.', price: 4 },
      greet: 'Chestnuts right off the coals. Mind your fingers. They bite.',
      eat: 'You toss hot chestnuts from hand to hand and eat them one by one. Warm all the way down.',
      hale: 'You crack a few for the pleasure of it. The smell alone was worth the coins.',
      calls: ['Hot chestnuts! Hot, hot, hot!', 'Roast nuts! Warm your hands and your belly!', 'Chestnuts by the cone! Shells for free!'],
    },
    stall6: {
      ware: 'cakes',
      label: 'Winifred’s honey cakes',
      holder: { name: 'Winifred', woman: true, chore: 'knead' },
      bite: { text: 'A honey cake.', price: 5 },
      greet: 'Honey cakes, baked at dawn. Still soft in the middle. Go on, smell one.',
      greetAlt: 'Honey cakes, warm from the oven. Soft in the middle and sticky on top. Go on, smell one.', // (hours.js)
      eat: 'You eat the honey cake in three bites and lick your thumb. Soft, sticky, and very good.',
      hale: 'You do not need it. You eat it anyway, slowly, and you are glad you did.',
      calls: ['Honey cakes! Soft as a pillow!', 'Cakes! Baked this morning, gone by noon!', 'One honey cake and the whole day turns kind!'],
    },
    stall7: {
      ware: 'soup',
      label: 'Dulcie’s soup',
      holder: { name: 'Dulcie', woman: true, chore: 'wipe' },
      bite: { text: 'A cup of leek soup.', price: 4 },
      greet: 'Leek and barley soup, hot from the pot. It fixes most things.',
      eat: 'You drink the soup straight from the cup. Hot leeks and barley, and the chill leaves your bones.',
      hale: 'You sip it for the warmth and the salt. Good soup is never wasted.',
      calls: ['Hot soup! It fixes most things!', 'Leek and barley! Warm cup, warm heart!', 'Soup in a cup! Drink it as you walk!'],
    },
    stall8: {
      ware: 'skewers',
      label: 'Bodo’s skewers',
      holder: { name: 'Bodo', woman: false, chore: 'oversee' },
      bite: { text: 'A lamb skewer.', price: 7 },
      greet: 'Lamb on a stick, grilled over charcoal, a pinch of salt. Nothing fancy. Nothing better.',
      eat: 'You pull the lamb off the stick with your teeth. Smoky, salty, and gone in a moment.',
      hale: 'You eat it for the taste. A skewer like that is its own reason.',
      calls: ['Lamb on a stick! Hot off the coals!', 'Skewers! Grilled while you wait!', 'Smell that? That is lunch!'],
    },
    stall9: {
      ware: 'dumplings',
      label: 'Orla’s dumplings',
      holder: { name: 'Orla', woman: true, chore: 'knead' },
      bite: { text: 'Four pork dumplings.', price: 6 },
      greet: 'Pork dumplings, steamed fresh. Four to a plate, and the sauce is free.',
      eat: 'You eat the dumplings one after another, dipping each. Hot, soft, and full of good pork.',
      hale: 'You eat them for no reason but that they are good. Orla nods, pleased.',
      calls: ['Dumplings! Four to a plate!', 'Steamed pork dumplings! Sauce for free!', 'Hot dumplings! Soft as clouds!'],
    },
    stall10: {
      ware: 'fish',
      label: 'Nessa’s fried fish',
      holder: { name: 'Nessa', woman: true, chore: 'wipe' },
      bite: { text: 'Fried fish in bread.', price: 6 },
      greet: 'Fish off this morning’s carts, fried in good fat. On bread, with a squeeze of lemon.',
      greetAlt: 'Fresh fish, fried in good fat. On bread, with a squeeze of lemon.', // (the small hours: hours.js)
      eat: 'You eat the fish in its bread, crisp outside and soft inside. The lemon makes it.',
      hale: 'You eat it slowly for the crunch. Some things are worth a few coins just for the taste.',
      calls: ['Fried fish! Crisp and hot!', 'Fish on bread! Lemon on top!', 'Fresh fish! It was swimming yesterday!'],
    },
    stall11: {
      ware: 'pies',
      label: 'Milo’s hot pies',
      holder: { name: 'Milo', woman: false, chore: 'knead' },
      bite: { text: 'A hot meat pie.', price: 6 },
      greet: 'Meat pies, hot as the forge. Beef and onion today. Careful with the first bite.',
      eat: 'You burn your tongue on the first bite and finish it anyway. Beef, onion, and a good crust.',
      hale: 'You eat a whole pie for the pleasure of it. No regrets.',
      calls: ['Hot pies! Hot as the forge!', 'Beef and onion pies! Fresh from the oven!', 'Pies! Feed a knight for six coins!'],
    },
    stall12: {
      ware: 'sausages',
      label: 'Rolf’s sausages',
      holder: { name: 'Rolf', woman: false, chore: 'oversee' },
      bite: { text: 'A sausage on a roll.', price: 5 },
      greet: 'Sausages, smoked here, grilled here. On a roll with mustard. Point at the one you want.',
      eat: 'You eat the sausage with mustard up to the elbows. Smoky, peppery, very good.',
      hale: 'You eat it for the smoke and the mustard. A sausage needs no reason.',
      calls: ['Sausages! Smoked and grilled!', 'Sausage on a roll! Mustard for free!', 'Get your sausages! Long as your arm!'],
    },
    stall13: {
      ware: 'cheese',
      label: 'Hedda’s cheese',
      holder: { name: 'Hedda', woman: true, chore: 'wipe' },
      bite: { text: 'Cheese and an apple.', price: 5 },
      greet: 'Hard cheese from the hill farms, and an apple to go with it. A meal you can carry.',
      eat: 'You eat the cheese with the apple, a bite of each. Sharp, sweet, and filling.',
      hale: 'You nibble it for the taste. Good cheese is worth slowing down for.',
      calls: ['Cheese! Sharp as a sword!', 'Hill farm cheese! Try a crumb!', 'Cheese and an apple! Lunch in one hand!'],
    },
    stall14: {
      ware: 'griddle',
      label: 'Tamsin’s griddle cakes',
      holder: { name: 'Tamsin', woman: true, chore: 'knead' },
      bite: { text: 'Two griddle cakes with butter.', price: 4 },
      greet: 'Griddle cakes off the hot iron, butter on top. Two for four coins.',
      eat: 'You eat the griddle cakes hot, butter running down your wrist. Simple and very good.',
      hale: 'You eat them for the butter, mostly. Worth every coin.',
      calls: ['Griddle cakes! Butter on top!', 'Hot off the iron! Two for four!', 'Griddle cakes! Hot and buttered!'],
    },
    stall15: {
      ware: 'parsnips',
      label: 'Jory’s roast parsnips',
      holder: { name: 'Jory', woman: false, chore: 'oversee' },
      bite: { text: 'A cone of roast parsnips.', price: 3 },
      greet: 'Parsnips roasted in the coals, with honey and salt. Three coins, and your fingers get sticky.',
      eat: 'You eat the parsnips one by one, hot from the cone. Sweet, salty, sticky. Your chin is a mess.',
      hale: 'You eat them for the sweetness. Worth the honey on your chin.',
      calls: ['Roast parsnips! Honey and salt!', 'Parsnips by the cone! Three coins!', 'Sweet parsnips! Hot from the coals!'],
    },
    stall16: {
      ware: 'fritters',
      label: 'Poppy’s apple fritters',
      holder: { name: 'Poppy', woman: true, chore: 'knead' },
      bite: { text: 'Two apple fritters.', price: 4 },
      greet: 'Apple fritters, fried golden, dusted with sugar. Eat them hot or not at all.',
      eat: 'You eat the fritters hot, sugar everywhere. Apple and crisp dough. Very good.',
      hale: 'You eat one more fritter than you needed. That is how fritters work.',
      calls: ['Apple fritters! Golden and hot!', 'Fritters! Sugar on everything!', 'Hot fritters! Two for four coins!'],
    },
    stall17: {
      ware: 'fruit',
      label: 'Mirren’s fruit',
      holder: { name: 'Mirren', woman: true, chore: 'wipe' },
      bite: { text: 'A ripe pear.', price: 3 },
      greet: 'Apples, pears and plums, picked this week. Crisp ones on the left, sweet ones on the right.',
      eat: 'You eat the pear leaning over the street so the juice misses your boots. Sweet and cold.',
      hale: 'You eat a plum for the pleasure of it. It tastes like summer.',
      calls: ['Fresh fruit! Picked this week!', 'Apples! Pears! Plums!', 'Fruit for the road! Crisp and cold!'],
    },
    stall18: {
      ware: 'stew',
      label: 'Haddon’s stew',
      holder: { name: 'Haddon', woman: false, chore: 'oversee' },
      bite: { text: 'A bowl of beef stew.', price: 8 },
      greet: 'Beef stew, on the fire since dawn. A bowl, a spoon, and a heel of bread.',
      greetAlt: 'Beef stew, slow on the fire for hours. A bowl, a spoon, and a heel of bread.', // (hours.js)
      eat: 'You stand and eat the stew from the bowl. Beef, carrots, gravy. You feel stronger.',
      hale: 'You eat it for the gravy alone. Nobody leaves this pot sad.',
      calls: ['Beef stew! On the fire since dawn!', 'Stew! Bowl, spoon and bread!', 'Hot stew! It sticks to your ribs!'],
    },
    stall19: {
      ware: 'bread',
      label: 'Bryony the baker',
      holder: { name: 'Bryony', woman: true, chore: 'knead' },
      bite: { text: 'A soft roll.', price: 3 },
      loafReply: 'A loaf for my larder.',
      greet: 'Rolls fresh from the oven, and loaves to take home. A loaf keeps well in a larder.',
      eat: 'You eat the roll while it is warm. Plain, soft, and exactly right.',
      hale: 'You eat it for the warmth of it. A fresh roll is never a mistake.',
      loafLaid: 'One loaf for your larder. It will keep. That makes {n} of {cap} at home.',
      larderFull: 'Your larder is full already. Eat a loaf at home first, then come back for another.',
      calls: ['Fresh bread! Out of the oven!', 'Rolls! Soft and warm!', 'Loaves for the larder! They keep for days!'],
    },
    // goods at the south end (for looking, as at the north end: no price named — R43)
    stall20: {
      ware: 'cloth',
      label: 'Rowena’s cloth',
      holder: { name: 'Rowena', woman: true, chore: 'fold' },
      look: 'Wool and linen, dyed here in the city. Feel the blue. Now feel the red. The red is softer, somehow.',
      bye: 'Come back when you want a new coat.',
      calls: ['Cloth! Wool and linen!', 'Fine red cloth! Dyed in the city!'],
    },
    stall21: {
      ware: 'pots',
      label: 'Wilkin’s pots and pans',
      holder: { name: 'Wilkin', woman: false, chore: 'wipe' },
      look: 'Pots and pans, copper and iron. This pan will outlive you, and your children too.',
      bye: 'It will still be here. So will I.',
      calls: ['Pots and pans! They will outlive you!', 'Copper pots! Shiny as new!'],
    },
    stall22: {
      ware: 'brooms',
      label: 'Ulla’s brooms',
      holder: { name: 'Ulla', woman: true, chore: 'oversee' },
      look: 'Brooms and brushes. A good broom lasts for years. Your floor will thank you.',
      bye: 'Your floor can wait, I suppose.',
      calls: ['Brooms! Sweep your troubles out!', 'Brushes and brooms! Bound tight!'],
    },
    stall23: {
      ware: 'leather',
      label: 'Denholm’s leather',
      holder: { name: 'Denholm', woman: false, chore: 'fold' },
      look: 'Belts, purses, and a good pair of gloves. Feel these gloves. Soft as butter.',
      bye: 'Fair enough. Leather keeps.',
      calls: ['Leather! Belts, purses, gloves!', 'Gloves as soft as butter!'],
    },
  },

  // ---------------------------------------------------------------- the guards
  guards: {
    'south-w': {
      gate: 'south',
      name: 'Brann',
      label: 'talk with the guard',
      day: 'Carts in, carts out, and nobody fighting. That is a good day at the gate.',
      night: 'The gate stays open, but we watch it close. Get home safe, and keep to the lit streets.',
      tellsRule: true,
    },
    'south-e': {
      gate: 'south',
      name: 'Stig',
      label: 'talk with the guard',
      day: 'The Strip is straight ahead. Follow your nose. The pies will find you.',
      night: 'Out late, or out early? Most stalls are shut, but the baker keeps a few rolls warm all night.',
    },
    'north-w': {
      gate: 'north',
      name: 'Sefton',
      label: 'talk with the guard',
      day: 'That road north climbs all the way to Highstrand. Fill your water at the fountain first.',
      night: 'It gets cold on the north road at night. If you must go, take a lantern.',
    },
    'north-e': {
      gate: 'north',
      name: 'Dace',
      label: 'talk with the guard',
      day: 'North Gate. Not as busy as the south, which suits me fine.',
      night: 'Quiet night. The clock keeps me company. It strikes, I count, I stay awake.',
    },
  },

  // ---------------------------------------------------------------- the city map boards (a short plain list)
  boards: {
    'city-map': {
      who: 'The city map',
      label: 'read the city map',
      lines: [
        'The Strip: straight ahead, to the north. Food and goods all the way up, on both sides.',
        '{r1}: on the Strip, on the left, near this end. The smith: halfway up, on the right.',
        '{r2}: farther up the Strip, on the right, past the smith.',
        'Clock Square: the top of the Strip, with the clock tower and the fountain. {r3} faces it from the south.',
        '{square}: west from Clock Square, along Gear Street. {bar}: east from Clock Square.',
        '{racecourse}: from Clock Square go east, then south down the side street. {r4} is by its gate.',
        'The North Gate: north from Clock Square, up the avenue. The road beyond climbs to Highstrand.',
      ],
    },
    'city-map-clock': {
      who: 'The city map',
      label: 'read the city map',
      lines: [
        'You are at Clock Square. The Strip runs south from here, down to Gate Square and the South Gate.',
        '{r3}: on this square’s south side, west of the Strip.',
        'Down the Strip: {r2} and the smith on the left, then {r1} on the right.',
        '{square}: west along Gear Street. {bar}: east, on the street off this square’s east side.',
        '{racecourse}: east, then south down the side street. {r4} is by its gate.',
        'The North Gate: up the avenue to the north. The road beyond climbs to Highstrand.',
      ],
    },
  },

  // ---------------------------------------------------------------- the rest of the words
  labels: {
    quest: 'open your journal at the deed board',
    bench: 'sit on the bench',
  },
  words: {
    notNow: 'Not now.',
    notToday: 'Not today.',
    readOn: 'Read on.',
    done: 'That will do.',
    thanks: 'Thanks.',
    goodNight: 'Good night.',
    understood: 'Understood.',
    rule: `Welcome, friend. One rule here: no fighting in ${CITY}’s streets. The Dented Helm keeps a ring for that.`,
    short: 'You are a few coins short for that.',
    benchTaken: 'You cannot sit down just now.',
  },

  // ---------------------------------------------------------------- the test world's one row (RULINGS R13)
  command: {
    usage: 'strip go [gate | clock | north | <stall: stall0…stall23, or a ware such as pies>] | strip list',
    about: `Go to Gate Square, Clock Square, the North Gate or a stall of ${CITY}’s Strip; “strip list”: the stalls open now.`,
  },
};
