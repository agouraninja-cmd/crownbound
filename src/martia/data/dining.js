// THE RESTAURANTS' DATA — src/martia/data/dining.js. Owner: DINING (with src/martia/dining.js and its site
// src/scene/martia/sites/restaurants.js). PURE: no imports, nothing drawn, nothing run; it loads in plain node.
// LAZY: reached only through the Martia chunk (the district, and the site, which reads LABELS and HOUSES).
//
// Every tuning number and EVERY WORD a player reads in the four restaurants of Martia:
//   r1 The Merry Ladle (lively, a roast house)       r3 The Juggling Goose (lively, a pie counter)
//   r2 Quick Plate (brisk, soup and bread)           r4 The Starting Post (brisk, noodle bowls, by the racecourse)
// No cuisine is named for a country. Plain modern American English; a speech-box line ≤ 118 letters, a reply or a
// label ≤ 60 (scripts/bench/martia-words.mjs checks every string here). A "{name}" fill is his name ('' when none:
// every line that carries one has a twin without it); "{deed}" is his own words, said as a quotation and never
// built into a sentence (RULINGS R26), cut at a word with "..." when the line would run over 118 letters.
//
// A meal mends HP and NOTHING else (the sacred rule): a plate +NUMBERS.plate HP for 10–12 coins, a feast to full
// for 20–25 coins. "Just looking, thanks" costs nothing.

export const NUMBERS = {
  plate: 10, // HP a plate mends (never past full)
  priceRange: { plate: [10, 12], feast: [20, 25] }, // DESIGN §6
  tableH: 0.76, // the table's top (roomkit.js TABLE_H): the dish is set down on it
  dishAhead: 0.42, // …this far before the seat along its facing (where the table draws his plate)
  figures: 5, // RULINGS R22: the waiter and the diners, shown only in the ONE house he is in or near
  doorShow: 12, // …a house he is not in counts as his while he is within this of its door
  make: 40, // a house's people are made (one an update) once he is within this of its ground
  near: 60, // …and stepped only within this; beyond it hidden
  hours: { open: 11, close: 23 }, // the lively kitchens are worked 11:00–22:59; outside it a sleepy cook, a short card
  usualFrom: 2, // meals eaten in a house before it knows his usual (so: from his third visit)
  maxVisits: 99999,
  pace: { lively: 1.5, brisk: 1.3 }, // DESIGN §6 (the lively waiter's skip is a quicker walk: RULINGS R30)
  takeDish: 0.6, // seconds at the hatch, taking the dish from the cook (lively)
  spin: 0.6, // the lively flourish: a whole turn with the dish held high, then the dish set down
  bow: 1.4, // …then a bow, and only then the second talk
  setDown: 0.7, // seconds for the brisk waiter to set the bowl down off his tray
  retry: 0.3, // a talk the game would not open yet (it closed one a moment ago) is asked again after this
  retries: 40,
  limit: { lively: 60, brisk: 12 }, // the most seconds seated, from sitting down to the parting line, every line skipped
  diners: { open: [2, 4], sleepy: [1, 2], brisk: [2, 4] }, // seated diners a house holds, dealt by the date and hour
  gesture: [4, 9], // a diner eats or drinks every this many seconds (seeded)
  grid: 0.2, // the waiter's way is found on a grid of this cell over the room's floor
  waiterR: 0.32, // …kept this clear of every collider
  seatR: 0.28, // …and of every chair (chairs have no collider) by this plus waiterR
};

export const ORDER = ['r1', 'r2', 'r3', 'r4'];

export const LABELS = {
  sit: 'Sit down',
};

// What every house shares
export const COMMON = {
  youEat: 'You eat.', // a narrator's line: the HP is given as it is said
  hale: 'You weren’t hungry, but it’s far too good to leave.', // narrated, when he was hale already
  quick: 'You eat it in a few quick bites.', // a toast: the dish was down and the meal cut short (the meal is his)
  cut: '...', // a long deed in a toast is cut at a word and closed with this
  reload: 'Your last meal was cut short. Your {coins} coins are back.', // a toast: a price handed back after a reload
};

const PLATE = 'plate';
const FEAST = 'feast';

export const HOUSES = {
  // ------------------------------------------------------------------------------------------------ THE MERRY LADLE
  r1: {
    key: 'r1',
    name: 'The Merry Ladle',
    manner: 'lively',
    kitchen: 'a roast house',
    waiter: { name: 'Ludo', woman: false, seed: 0xd1e1 },
    menu: [
      { key: 'chicken', text: 'Roast chicken and turnips', price: 11, heal: PLATE },
      { key: 'pork', text: 'Pork with baked apples', price: 12, heal: PLATE },
      { key: 'feast', text: 'The whole roast feast', price: 24, heal: FEAST },
    ],
    sleepyCard: ['chicken'],
    dish: { chicken: 'roast', pork: 'roast', feast: 'feast' },
    lines: {
      greet: 'Welcome to the Merry Ladle, {name}! Sit, sit! You look like someone who needs a roast.',
      greetNameless: 'Welcome to the Merry Ladle! Sit, sit! You look like someone who needs a roast.',
      back: '{name}! You came back! The roast said you would. I didn’t believe it, but here you are!',
      backNameless: 'You came back! The roast said you would. I didn’t believe it, but here you are!',
      sleepy: 'Our cook is half asleep at this hour, so the card is short. The roast is still hot, though!',
      menu: 'So! What will it be?',
      usual: 'The usual, {name}? I could carry it here with my eyes shut. I won’t, but I could!',
      usualNameless: 'The usual? I could carry it here with my eyes shut. I won’t, but I could!',
      gusto: ['Wonderful choice! Back in a flash!', 'Oh, you’ll love it. Hold on to your chair!', 'A plate of joy, coming right up!'],
      looking: 'No trouble at all! Sit as long as you like. The chairs are free, the jokes are free, the roast is not.',
      short: 'Oh! Your purse came up short. No harm done. Come back when it’s fuller!',
      toast: 'Cheers to {name}! Done today: “{deed}”',
      toastNameless: 'Cheers to you! Done today: “{deed}”',
      toastNone: 'Nothing done yet today? The day is still young. A good roast is how big days begin!',
      // …and its twins for later in the day (data/hours.js: dining.js says the first that fits the hour)
      toastNoneAlt: [
        'Nothing done yet today? There’s still time. A good roast is how a big evening begins!',
        'Nothing done yet today? Then tomorrow’s the day. A good roast helps you sleep on it!',
      ],
      parting: [
        'Come back soon! The roast will miss you. So will I, but don’t tell the roast.',
        'Off you go, well fed! Tell your friends. Tell your enemies too. They look hungry.',
        'Thanks for coming! Mind the step, and mind the cook. He hugs people who clean their plates.',
      ],
    },
    recommend: {
      chicken: 'Today I’d go for the roast chicken. Crispy skin, soft middle, and it never once complains!',
      pork: 'The pork with baked apples is singing today. Well, sizzling. Close enough!',
      feast: 'Feeling grand? The whole roast feast! It’s a lot of food. Bring your appetite and maybe a friend.',
    },
    replies: { other: 'Something else, please.', looking: 'Just looking, thanks.' },
    jokes: [
      'Why did the knight bring a ladder to supper? He heard the roast was on the house!',
      'What do you call a knight who’s afraid to fight? Sir Render. Very polite about it, though.',
      'What do you call a knight in a tin can? Sir Dean. He’s packed in tight and smells of fish.',
      'What’s a knight’s favorite cut of beef? The sirloin, of course!',
      'Why was the turnip so good at dueling? It always stood its ground!',
      'Why was the cook arrested? He was caught beating the eggs and whipping the cream!',
      'What did the plate say to the roast? Supper’s on me tonight!',
      'Why did the horse eat with its mouth open? Terrible stable manners.',
      'Why did the goose say no to dessert? It was already stuffed!',
      'What do you call a cow with no legs? Ground beef. What do you call one with two? Lean beef.',
      'What do you call a fake noodle? An impasta! Our cook won’t let one through the door.',
      'Why did the chicken join the band? Because it already had the drumsticks!',
      'Why did the pig join the knights? They needed someone to bring home the bacon.',
      'We had an onion knight in here once. Every duel, the other fellow burst into tears. Never lost.',
      'Why does the mushroom get asked to every feast? He’s a fun guy!',
      'Why don’t eggs tell jokes? They’d crack each other up. Our cook tried it. What a mess.',
      'I asked the cook how he stays so calm. He said he just lets things simmer.',
      'Why was the roast so calm? It had already been through the fire.',
      'What did one pot say to the other? You’re looking hot today!',
      'Why did the bread go to the healer? It was feeling crummy.',
      'An artificer built a pot that stirs itself. It stirred so well it stirred itself out the window.',
      'An artificer built a clockwork chicken. It lays alarm clocks. Breakfast is very loud now.',
      'What did the knight say to the roast chicken? Fowl play will not be tolerated!',
      'What does a knight eat for breakfast? Eggs over easy. Nothing else is easy in armor.',
      'My uncle said the secret to a long life is gravy. He lived to ninety and was very shiny.',
      'What did the gravy say to the spoon? Stop stirring up trouble!',
      'Why did the bread split up with the butter? It needed some space to rise.',
      'Why did the baker ride in the joust? He kneaded the dough!',
      'Why did the cook put a sword in the stew? He wanted it to have a little more bite.',
      'Why did the knight eat his supper in the stable? He wanted a horse-d’oeuvre.',
      'What’s the best way to carve a roast? Ask nicely first. The roast likes manners.',
      'Why did the squire bring a pillow to the kitchen? The cook said the pie needed resting.',
      'Why are artificers bad cooks? They keep adding a second gear to the gravy.',
      'Why did the carrot go to the joust? It heard there’d be a lot of roots cheering.',
      'What’s a knight’s favorite part of supper? The knight-cap. It’s a cup of hot spiced cider.',
      'The cook dropped the gravy boat today. Don’t worry, nobody drowned.',
      'Why did the sausage stop dueling? It knew when it was beaten. Then it got fried.',
      'Why did the cabbage win the race? It was ahead!',
    ],
  },

  // ------------------------------------------------------------------------------------------------ QUICK PLATE
  r2: {
    key: 'r2',
    name: 'Quick Plate',
    manner: 'brisk',
    kitchen: 'a soup-and-bread kitchen',
    waiter: { name: 'Dag', woman: false, seed: 0xd1e2 },
    menu: [
      { key: 'soup', text: 'Soup and bread', price: 10, heal: PLATE },
      { key: 'stew', text: 'Stew and bread', price: 11, heal: PLATE },
      { key: 'big', text: 'The big bowl, extra bread', price: 21, heal: FEAST },
    ],
    dish: { soup: 'bowl', stew: 'bowl', big: 'bigbowl' },
    lines: {
      menu: 'Soup or stew?',
      usual: 'The usual? Yes?',
      serve: 'Bread? Good.',
      parting: ['Next!'],
      looking: 'Fine. Next!',
      short: 'Short? Next time.',
    },
    replies: { other: 'Something else.', looking: 'Just looking, thanks.' },
  },

  // ------------------------------------------------------------------------------------------------ THE JUGGLING GOOSE
  r3: {
    key: 'r3',
    name: 'The Juggling Goose',
    manner: 'lively',
    kitchen: 'a pie counter',
    waiter: { name: 'Dottie', woman: true, seed: 0xd1e3 },
    menu: [
      { key: 'goose', text: 'Goose and leek pie', price: 12, heal: PLATE },
      { key: 'cheese', text: 'Cheese and onion pie', price: 10, heal: PLATE },
      { key: 'feast', text: 'The juggler’s feast of three pies', price: 22, heal: FEAST },
    ],
    sleepyCard: ['cheese'],
    dish: { goose: 'pie', cheese: 'pie', feast: 'pies' },
    lines: {
      greet: 'Hello, {name}, and welcome to the Juggling Goose! The pies are hot, and so is the gossip.',
      greetNameless: 'Hello, and welcome to the Juggling Goose! The pies are hot, and so is the gossip.',
      back: 'Look who’s back! {name}, your chair missed you. I checked.',
      backNameless: 'Look who’s back! Your chair missed you. I checked.',
      sleepy: 'Our cook is napping on a flour sack, so there’s just the one pie at this hour.',
      menu: 'Now then, what can I get you?',
      usual: 'The usual, {name}? I had a feeling. I always have a feeling about pie.',
      usualNameless: 'The usual? I had a feeling. I always have a feeling about pie.',
      gusto: ['Lovely! I’ll fetch it before you can say goose!', 'Ooh, good pick. Back in two flaps!', 'One pie, coming up hot!'],
      looking: 'Just looking is fine! Take a deep breath. That’s the smell of pie, and it’s free.',
      short: 'Oh dear, your purse is light. Never mind, the pie will wait for you!',
      toast: 'Three cheers for {name}! Done today: “{deed}”',
      toastNameless: 'Three cheers for you! Done today: “{deed}”',
      toastNone: 'A quiet day so far? That’s fine. Even geese sit still on the pond sometimes.',
      parting: [
        'Off you go! Mind the goose on the sign. She bites, but only the critics.',
        'Come back soon! We’ll keep a pie warm, and a joke warmer.',
        'Bye now! If anyone asks, the Goose is the best pie in town. If no one asks, tell them anyway.',
      ],
    },
    recommend: {
      goose: 'The goose and leek pie today. Don’t tell the goose. She thinks it’s a leek pie.',
      cheese: 'Try the cheese and onion. It made the cook cry, and she’s tough as old boots!',
      feast: 'The juggler’s feast! Three pies, one plate, and no juggling needed. Unless you want to.',
    },
    replies: { other: 'Something else, please.', looking: 'Just looking, thanks.' },
    jokes: [
      'Why did the goose take up juggling? She was tired of just laying around.',
      'What’s the best thing to put in a pie? Your teeth!',
      'Why did the pie go to the tooth puller? It needed a filling!',
      'Why do geese fly in a V? Because flying in a W takes twice as many geese.',
      'I tried to juggle three pies once. I wore two of them. The third is still up in the rafters.',
      'An artificer built a pie-throwing machine. Very accurate. He no longer owns a clean shirt.',
      'What’s a goose’s least favorite game? Duck, duck, goose. She takes it very personally.',
      'Why was the pie crust so good at jousting? It never flaked out.',
      'A goose walked in and ordered a pie. I asked, “Shall I put it on your bill?” She didn’t laugh.',
      'Why do jugglers make good bakers? They know how to keep a lot of pies in the air.',
      'Our goose juggles three eggs. Not her own. She’s very clear about that.',
      'What do you call a sad pie? A blueberry pie.',
      'Why did the cherry pie say sorry? It knew it had been a little tart.',
      'What did the cook say to the bread dough? I knead you!',
      'Why did the plum go out with the pie? It couldn’t find a date.',
      'A knight asked for a pie as big as his shield. We made one. He used it as a shield. Crumbly fight.',
      'What’s a juggler’s favorite supper? Anything he can catch.',
      'What does a goose say when she’s surprised? Well, I’ll be plucked!',
      'Why did the cook put a clock in the oven? She wanted the pie to be right on time.',
      'What’s the secret to a good crust? Patience. And butter. Mostly butter.',
      'Why did the pie go to school? To be a smarter tart.',
      'Why do knights eat pie with a fork? Their swords keep cutting the table in half.',
      'Why did the goose open a bakery? She had a nest full of dough.',
      'Why don’t pies ever get lost? They always follow the crust.',
      'How do you make a pie go faster? Tell it the knights are coming.',
      'Our cook juggled four pies at the fair. She dropped one. We called it a pie chart.',
      'What do you call a goose with a sword? Sir Honk. Nobody argues with Sir Honk.',
      'Why did the pie blush? It saw the salad dressing.',
      'What did the knight say after his third pie? I yield! Bring me a fourth.',
      'Why did the artificer bake a pie with a spring in it? He wanted it to rise to the occasion.',
      'Why was the pie so good at keeping secrets? It never let anything slip through its crust.',
      'Why did the goose cross the road? To prove she wasn’t chicken.',
      'Why did the juggler quit the kitchen? He kept dropping the plates. Also the cook.',
      'How does a pie say hello? Crust me, it’s good to see you!',
      'Why did the goose sit on the pie? She thought it was a very flat egg.',
      'Why did the onion pie win the talent show? It brought everyone to tears.',
      'Why was the goose so calm at the race? She never lets things ruffle her feathers.',
    ],
  },

  // ------------------------------------------------------------------------------------------------ THE STARTING POST
  r4: {
    key: 'r4',
    name: 'The Starting Post',
    manner: 'brisk',
    kitchen: 'a noodle-bowl house',
    waiter: { name: 'Fay', woman: true, seed: 0xd1e4 },
    menu: [
      { key: 'noodles', text: 'Noodle bowl', price: 11, heal: PLATE },
      { key: 'broth', text: 'Broth with dumplings', price: 12, heal: PLATE },
      { key: 'winner', text: 'The winner’s bowl', price: 23, heal: FEAST },
    ],
    dish: { noodles: 'noodles', broth: 'bowl', winner: 'bigbowl' },
    lines: {
      menu: 'Bowl? Which one?',
      usual: 'Your usual? Quick.',
      serve: 'Hot. Mind fingers.',
      parting: ['Off you go!'],
      looking: 'Fine. Next!',
      short: 'Short? Next time.',
    },
    replies: { other: 'Something else.', looking: 'Just looking, thanks.' },
  },
};

// The test world's row (RULINGS R13: ONE row, the word `dine`, also `dining`)
export const COMMAND = {
  usage: 'dine at <1-4> | dine reset',
  about: 'The restaurants: stand at a free chair of house 1 to 4, or forget his visits and his usual.',
  done: {
    at: 'At a free chair of {house}. Press E to sit.',
    reset: 'The restaurants have forgotten his visits.',
  },
  fail: {
    word: 'Try dine at <1-4> or dine reset.',
    house: 'There are four houses: dine at 1, 2, 3 or 4.',
    city: 'Martia is not built yet. Go there, or try martia load.',
    full: 'Every chair there is taken.',
  },
};

export const DATA = { NUMBERS, ORDER, LABELS, COMMON, HOUSES, COMMAND };
