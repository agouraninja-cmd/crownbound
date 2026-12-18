// THE ARTIFICERS' SQUARE, IN NUMBERS AND WORDS — every tuning number and every word a player reads at the square:
// the contests' timetable and beats, the judges and their remarks, the nine inventions shown on the stage (each with
// a WORKS and a MISFIRES ending), the eight stalls' inventors and what they pitch, the curio stall and its
// wind-up songbird, the notice board, the labels and the test world's row. Owner: SQUARE (the
// square builder). PURE: plain data, no import, loads in plain node; src/martia/contestClock.js composes the
// contests' lines from it, src/martia/contest.js plays them, src/scene/martia/sites/square.js reads the stall
// inventors' labels.
//
// The words rule (scripts/bench/martia-words.mjs checkLine): plain modern American English, a caption or a speech-box
// line within 118 letters (a caption is "Name: words" — the name counts), a reply within 60, no religion, no real
// year or country, nothing that is a gun (springs, torsion, clockwork and steam only). Fills: {time} "2:30 PM",
// {title} a purpose's title, {name}, {invention}, {a}/{an}… as the composer names them.

export const DATA = {
  // ---------------------------------------------------------------- the timetable (contestClock.js)
  schedule: {
    first: 10 * 60, // the first contest: 10:00 (minutes after midnight)
    last: 22 * 60 + 45, // the last: 22:45
    every: 15, // one every quarter hour: 52 a day
  },
  // the beats of one contest, in seconds from its start: the opening, three demonstrations, the finale (173 s in all)
  timing: {
    opening: { bell: 0, purpose: 5 },
    firstBlock: 11, // the first demonstration begins
    block: 44, // each demonstration and its three scores
    demo: { intro: 0, wind: 5, act: 12, outcome: 18, react: 25, judges: [31, 35, 39] },
    finale: { scores: 0, totals: 5, winner: 11, thanks: 18, next: 24, end: 30 },
  },
  chance: { works: 0.6 }, // how often a demonstration works (by a seed of the date and the slot)
  scores: { works: [6, 9], misfire: [2, 5] }, // a judge's plain score, before his own leaning

  // ---------------------------------------------------------------- the three purposes (the owner's own words)
  purposes: {
    weapon: { title: 'the best long-ranged weapon', call: 'Today: build the best long-ranged weapon!' },
    cyberware: { title: 'the best piece of cyberware', call: 'Today: build the best piece of cyberware!' },
    robot: { title: 'the best combat robot', call: 'Today: build the best combat robot!' },
  },
  purposeOrder: ['weapon', 'cyberware', 'robot'],

  // ---------------------------------------------------------------- the judges (the first is the head judge)
  judges: [
    {
      id: 'quill',
      name: 'Rufus Quill',
      manner: 'the showman',
      woman: false,
      lean: { works: 0, misfire: 2 }, // he loves a spectacle, working or not
      works: [
        'What a show! The crowd loved it, and so did I.',
        'Bravo! Simply bravo!',
        'Now that is how you win a crowd.',
        'Magnificent! Do it again at my birthday.',
        'I felt that one in my boots. Splendid!',
        'Smooth as butter, loud as a trumpet. Lovely.',
      ],
      misfire: [
        'It did not work, but what a spectacle!',
        'A disaster, but a beautiful one.',
        'I have not laughed so hard all week. Points for that.',
        'Wrong, but magnificently wrong.',
        'The crowd will talk about this for days!',
        'It failed with real style. I respect that.',
      ],
    },
    {
      id: 'stroud',
      name: 'Hilde Stroud',
      manner: 'the stern engineer',
      woman: true,
      lean: { works: -1, misfire: -1 },
      works: [
        'Sound work. The fittings are tight.',
        'It works. I checked the springs. Good springs.',
        'Clean build. Nothing wasted.',
        'Efficient. I have no notes. Well, one note.',
        'Well made. The gearing is honest.',
        'It did what it said. Rare on this square.',
      ],
      misfire: [
        'It failed. Check your escapement.',
        'A loose pin. I could see it from here.',
        'Too much spring, not enough sense.',
        'Your gearing is backward. Literally backward.',
        'It worked in your workshop. It must work here.',
        'Promising. Not today, though.',
      ],
    },
    {
      id: 'wren',
      name: 'Bertil Wren',
      manner: 'the kindly old maker',
      woman: false,
      lean: { works: 1, misfire: 1 },
      works: [
        'Lovely work. I wish I had built it.',
        'Beautifully done. Your teacher would be proud.',
        'That made an old maker very happy.',
        'Fine, fine work. Keep going.',
        'Oh, well done! I clapped on the inside.',
        'A joy to watch. Truly.',
      ],
      misfire: [
        'Do not be sad. My first machine set my own hair on fire.',
        'Every great machine fails first. Keep at it.',
        'So close! Tighten that spring and come back.',
        'I liked it anyway. The idea is a good one.',
        'A failure is only a first draft, friend.',
        'Next time it will work. I can tell.',
      ],
    },
  ],
  numbers: ['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten'],

  // ---------------------------------------------------------------- the nine inventions, three to a purpose
  // maker: the artificer who shows it (a townfolk 'artificer': woman, brass 'arm' | 'leg' | null)
  // intro / worksSay / misfireSay / thanks: said by the maker; wind / act / works / misfire: told (a caption)
  inventions: {
    bolt: {
      purpose: 'weapon',
      name: 'the Spring-Arm Bolt Thrower',
      maker: { name: 'Inga Fenwick', woman: true, brass: 'arm' },
      intro: 'My Spring-Arm Bolt Thrower! Two springs, a long arm and a sight. It hits what you look at.',
      wind: 'Inga cranks the spring arm back, click by click, and lays a bolt in the groove.',
      act: 'She sights the straw target at the far end of the stage and pulls the lever.',
      works: 'Thwack! The bolt flies the whole stage and stands quivering in the middle of the target.',
      misfire: 'The arm swings round the wrong way. The bolt pins its own little banner to the boards.',
      worksSay: 'Dead center. I did say it hits what you look at!',
      misfireSay: 'Well. It hit what it was looking at.',
      thanks: 'Thank you! The springs get all the credit. I only wound them.',
      sound: { works: 'thud', misfire: 'twang' },
    },
    lobber: {
      purpose: 'weapon',
      name: 'the Torsion Pebble Lobber',
      maker: { name: 'Edwy Coggins', woman: false, brass: null },
      intro: 'The Torsion Pebble Lobber! Twisted rope, a throwing arm, and a basket of river pebbles.',
      wind: 'Edwy twists the rope skein tight with a long wooden key. It creaks like an old door.',
      act: 'He aims at the barrel at the far end of the stage and knocks out the pin.',
      works: 'The arm snaps up. The pebble sails high, drops, and lands in the barrel with a fine clunk.',
      misfire: 'The arm snaps straight up. The pebble flies high, and comes down on Edwy’s own hat.',
      worksSay: 'In the barrel! From here it could hit a barrel two streets away.',
      misfireSay: 'Ow. That is why I wear the hat.',
      thanks: 'I will take the ribbon home and lob it onto the shelf. Thank you!',
      sound: { works: 'thud', misfire: 'clink' },
    },
    harpoon: {
      purpose: 'weapon',
      name: 'the Steam Harpoon',
      maker: { name: 'Sorrel Vane', woman: true, brass: 'leg' },
      intro: 'My Steam Harpoon! A boiler, a brass tube and a harpoon on a long rope. It throws far.',
      wind: 'Sorrel stokes the little boiler. The gauge climbs, and the whistle begins to hum.',
      act: 'She aims the tube at the wooden post and opens the valve.',
      works: 'Whoosh! The harpoon flies out on its rope and bites deep into the post.',
      misfire: 'A sad puff of steam. The harpoon slides out of the tube and flops onto the boards.',
      worksSay: 'And the rope means you get your harpoon back. Very thrifty.',
      misfireSay: 'It is shy in front of a crowd. At home it goes much farther.',
      thanks: 'Thank you! I will stoke the boiler in your honor tonight.',
      sound: { works: 'whoosh', misfire: 'creak' },
    },
    grip: {
      purpose: 'cyberware',
      name: 'the Clockwork Grip Arm',
      maker: { name: 'Gunter Brask', woman: false, brass: 'arm' },
      intro: 'The Clockwork Grip Arm! Strap it on, and your hand grips like a vise. Watch this walnut.',
      wind: 'Gunter straps the brass arm over his own and winds the key at the elbow.',
      act: 'He sets a walnut on the block, but first he reaches out to shake Rufus Quill’s hand.',
      works: 'A firm, kind shake. Then crack! The walnut splits clean in two, and the brass fingers open again.',
      misfire: 'The grip closes on Rufus Quill’s hand, and will not let go. They shake, and shake, and shake.',
      worksSay: 'One walnut, cracked. I also do jars, doors and stubborn boots.',
      misfireSay: 'Sorry, sir! There is a spring for this. Somewhere.',
      thanks: 'Thank you! I would shake all your hands, but perhaps not today.',
      sound: { works: 'snap', misfire: 'creak' },
    },
    lens: {
      purpose: 'cyberware',
      name: 'the Far-Seer Lens',
      maker: { name: 'Lise Penhallow', woman: true, brass: null },
      intro: 'The Far-Seer! A brass lens for the eye that sees across the square. Watch me read the board.',
      wind: 'Lise straps the brass eyepiece on and turns the dial. The tube slides out, and out.',
      act: 'She turns toward the notice board on the far side of the square and squints.',
      works: 'She reads the notice board aloud, every word, from across the square. The crowd checks. She is right.',
      misfire: 'The tube slides out too far. The lens pops off the end and rolls across the stage.',
      worksSay: 'And the pie stall is out of plums. I can see that too.',
      misfireSay: 'Has anyone seen a lens? Small, round, very expensive?',
      thanks: 'Thank you! I could see I would win from all the way over there.',
      sound: { works: 'clink', misfire: 'clink' },
    },
    boots: {
      purpose: 'cyberware',
      name: 'the Spring-Heel Boots',
      maker: { name: 'Hux Rowley', woman: false, brass: 'leg' },
      intro: 'Spring-Heel Boots! A coiled spring in each heel. One step, and you are over the fence.',
      wind: 'Hux winds each heel tight and bounces gently on his toes to warm the springs.',
      act: 'He crouches, eyes the tall crate, and jumps.',
      works: 'Boing! He sails up, lands neatly on top of the crate, and bows.',
      misfire: 'Boing! Boing! Boing! He bounces, and bounces, and cannot stop.',
      worksSay: 'Light as a feather! Well, heavy as a crate, but light as a feather.',
      misfireSay: 'Could someone please hold my elbow? Anyone?',
      thanks: 'Thank you! I would jump for joy, but I am still wearing the boots.',
      sound: { works: 'thud', misfire: 'twang' },
    },
    walker: {
      purpose: 'robot',
      name: 'the Brass Walking Automaton',
      maker: { name: 'Mags Ironside', woman: true, brass: null },
      intro: 'Meet Sir Clank, my walking automaton! Brass, clockwork, and very brave. He fights straw men.',
      wind: 'Mags winds the great key in Sir Clank’s back. His gears begin to tick.',
      act: 'Sir Clank turns to face the straw man and marches, step by heavy step.',
      works: 'He raises one brass fist and knocks the straw man’s head clean off. The crowd roars.',
      misfire: 'He marches the other way, straight off the front of the stage, and lands with a clang.',
      worksSay: 'Good knight, Sir Clank! I mean, good night, straw man.',
      misfireSay: 'He was sure the straw man went that way.',
      thanks: 'Sir Clank thanks you too. He is too modest to say so.',
      sound: { works: 'thud', misfire: 'clink' },
    },
    ram: {
      purpose: 'robot',
      name: 'the Steam Ram',
      maker: { name: 'Bevis Kettleby', woman: false, brass: 'arm' },
      intro: 'The Steam Ram! A boiler on wheels with a head like a bull. It flattens anything in its way.',
      wind: 'Bevis lights the firebox. Steam hisses from every joint, and the little chimney puffs.',
      act: 'He points the ram at the straw man and pulls the throttle.',
      works: 'It charges across the stage and flattens the straw man in one butt. Straw everywhere!',
      misfire: 'The wheels spin. It turns in circles, faster and faster, puffing like a kettle.',
      worksSay: 'Flat as a pancake. I will sweep up the straw, I promise.',
      misfireSay: 'It is very good at circles. Is there a prize for circles?',
      thanks: 'Thank you all! The Steam Ram would toot, but it is out of steam.',
      sound: { works: 'thud', misfire: 'whoosh' },
    },
    boxer: {
      purpose: 'robot',
      name: 'the Clockwork Boxer',
      maker: { name: 'Rilla Sprocket', woman: true, brass: 'arm' },
      intro: 'Tinny Tock, the Clockwork Boxer! Two spring fists and no fear at all. Watch him go.',
      wind: 'Rilla winds the key on Tinny Tock’s back. His fists twitch, and he bobs from foot to foot.',
      act: 'Tinny Tock squares up to the padded dummy and throws a jab.',
      works: 'Jab, jab, jab! The dummy wobbles, rocks and topples over. Tinny Tock raises both fists.',
      misfire: 'His punches get slower, and slower. He sits down and lets out a long puff of steam, like a snore.',
      worksSay: 'Light on his feet, heavy with his fists. That is my Tock.',
      misfireSay: 'He trains very hard. He also naps very hard.',
      thanks: 'Thank you! Tinny Tock will be unbearable about this.',
      sound: { works: 'thud', misfire: 'whoosh' },
    },
  },

  // ---------------------------------------------------------------- the head judge's lines, and the told ones
  lines: {
    bell: 'Gather round, gather round! The contest is about to begin!',
    scoresIn: 'The scores are in! Let us count them up.',
    totals: 'The totals: {a} {an}, {b} {bn}, {c} {cn}.', // (told: the three makers and their sums — never "Name: n",
    // which a caption reader takes for that maker speaking)
    winner: 'And the winner is {name}, with {invention}!',
    winnerMisfire: 'And the winner is {name}, with {invention}! It failed, but it failed the best.',
    next: 'Next contest at {time}: {title}. Do come back!',
    last: 'That was the last contest today. Come back tomorrow at 10 AM!',
  },

  // ---------------------------------------------------------------- the stalls round the edge (plan.STALLS art0…art7)
  // Each pitch doubles as the entry in the player's chest. Keep the id stable across releases:
  // a save records a date against it, never the item's price, name, or place in a stall's rotation.
  stalls: {
    art0: {
      name: 'Cade Brack',
      woman: false,
      brass: 'arm',
      label: 'Cade Brack’s inventions',
      pitches: [
        {
          id: 'stirringPot', name: 'Self-Stirring Pot', price: 12,
          use: 'Stir soup', sound: 'splash', result: 'The spoon spins. A carrot lands in your pocket.',
          pitch: 'The Self-Stirring Pot! Wind it up, set it on the fire, and it stirs your soup all day. Twelve coins.',
          flaw: 'It does stir a little fast. Wear a hat and stand well back. The ceiling never quite recovers.',
          bye: 'Fair enough. I am fitting a slower spring this week.',
        },
        {
          id: 'bellows', name: 'Pocket Bellows', price: 3,
          use: 'Give a puff', sound: 'swing', result: 'Your soup cools. So does the far wall.',
          pitch: 'Pocket Bellows! Soup too hot? One squeeze and it cools in a blink. Only three coins.',
          flaw: 'Squeeze gently, though. Squeeze hard and the soup cools on your face.',
          bye: 'Gently is the trick. Come back when you have practiced.',
        },
      ],
    },
    art1: {
      name: 'Tilda Wren',
      woman: true,
      brass: null,
      label: 'Tilda Wren’s curios',
      curio: true,
      pitches: [
        {
          id: 'rooster', name: 'Clockwork Rooster', price: 20,
          use: 'Set the alarm', sound: 'horn', result: 'One bright crow wakes you up. Two more, just to be safe.',
          pitch: 'The Clockwork Rooster! It crows at dawn, every dawn, without fail. Twenty coins.',
          flaw: 'Also at noon, at supper, and twice at midnight. I cannot find where it keeps its schedule.',
          bye: 'Father says it is a rooster with ambition.',
        },
      ],
    },
    art2: {
      name: 'Fennick Holt',
      woman: false,
      brass: 'leg',
      label: 'Fennick Holt’s inventions',
      pitches: [
        {
          id: 'boots', name: 'Homeward Boots', price: 30,
          use: 'Set them loose', sound: 'step', result: 'They march straight back into the chest and wipe their soles.',
          pitch: 'Homeward Boots! Wear them anywhere, and at closing time they walk you home. Thirty coins.',
          flaw: 'They walk home at closing time whether you are in them or not. Mine left without me last night.',
          bye: 'If you see a pair of boots walking down Gear Street, they are mine.',
        },
        {
          id: 'chair', name: 'Up-and-Away Chair', price: 15,
          use: 'Trip the spring', sound: 'thud', result: 'The cushion hits the rafters. You land on your feet!',
          pitch: 'The Up-and-Away Chair! When supper is done, a spring stands you up. No more dozing. Fifteen coins.',
          flaw: 'It decides when supper is done. Usually at the soup.',
          bye: 'Eat fast. That is my advice.',
        },
      ],
    },
    art3: {
      name: 'Greer Quirk',
      woman: true,
      brass: null,
      label: 'Greer Quirk’s inventions',
      pitches: [
        {
          id: 'toast', name: 'Self-Buttering Toast Rack', price: 8,
          use: 'Butter toast', sound: 'tap', result: 'Two golden slices pop up. The table gleams with butter.',
          pitch: 'The Self-Buttering Toast Rack! Butter on both sides of every slice, no knife needed. Eight coins.',
          flaw: 'And the table. And the plates. And, if you sit close, your sleeves.',
          bye: 'A tablecloth helps. A rain cloak helps more.',
        },
        {
          id: 'cradle', name: 'Self-Rocking Cradle', price: 25,
          use: 'Rock it', sound: 'creak', result: 'The cradle rocks itself halfway to the kitchen.',
          pitch: 'The Self-Rocking Cradle! Wind it, and it rocks the baby to sleep. Twenty-five coins.',
          flaw: 'It rocks so well that it wanders. Put the baby down in the nursery, and find it in the kitchen.',
          bye: 'The baby loves it, mind you. The best-traveled baby in the city.',
        },
      ],
    },
    art4: {
      name: 'Wyn Pell',
      woman: false,
      brass: null,
      label: 'Wyn Pell’s inventions',
      pitches: [
        {
          id: 'windmill', name: 'Windmill Hat', price: 10,
          use: 'Spin the sails', sound: 'swing', result: 'The breeze lifts your hair and scatters your papers.',
          pitch: 'The Windmill Hat! A little windmill on top keeps the rain off and cools your head. Ten coins.',
          flaw: 'In a strong wind it lifts you clean off the ground. I spent all of Tuesday on a roof.',
          bye: 'Wear it on calm days, and keep near a lamp post.',
        },
        {
          id: 'snore', name: 'Snore Catcher', price: 12,
          use: 'Let it out', sound: 'growl', result: 'All those snores escape in one enormous rumble.',
          pitch: 'The Snore Catcher! It catches your snores in a bellows, so the house sleeps in peace. Twelve coins.',
          flaw: 'Then it lets them all out at noon, at once. It sounds like a bear in a barrel.',
          bye: 'My neighbors have asked me to stop. Twice.',
        },
      ],
    },
    art5: {
      name: 'Everard Lark',
      woman: false,
      brass: 'arm',
      label: 'Everard Lark’s inventions',
      pitches: [
        {
          id: 'rover', name: 'Brass Rover', price: 40,
          use: 'Play fetch', sound: 'yelp', result: 'He brings back your stick and a very surprised chicken.',
          pitch: 'Brass Rover, the clockwork dog! He fetches anything you throw. Forty coins.',
          flaw: 'He fetches anything, full stop. I have four of my neighbor’s chickens and his front gate.',
          bye: 'I am giving the gate back. The chickens like it here.',
        },
        {
          id: 'scarer', name: 'Bird-Scarer', price: 15,
          use: 'Scare birds', sound: 'clash', result: 'The sparrows take off. So does the farmer’s hat.',
          pitch: 'The Bird-Scarer! It flaps its brass arms and rattles. No bird will touch your garden. Fifteen coins.',
          flaw: 'No farmer will touch it either. It chased mine across two fields.',
          bye: 'Wonderful at scaring. A little too wonderful.',
        },
      ],
    },
    art6: {
      name: 'Clem Ashby',
      woman: true,
      brass: 'leg',
      label: 'Clem Ashby’s inventions',
      pitches: [
        {
          id: 'quill', name: 'Steam Quill', price: 20,
          use: 'Write a letter', sound: 'page', result: '“Dear friend, sorry about the soup.” Signed and sent!',
          pitch: 'The Steam Quill! Tell it your letter, and it writes it out in a perfect hand. Twenty coins.',
          flaw: 'Then it folds it, seals it and sends it before you can read it over. Even the angry ones.',
          bye: 'I sent three apologies this week, for letters I never meant to send.',
        },
        {
          id: 'knocker', name: 'Automatic Knocker', price: 6,
          use: 'Knock', sound: 'knock', result: 'Three neat taps. Still nobody there.',
          pitch: 'The Automatic Knocker! It knocks on your door for your guests, so they need not. Six coins.',
          flaw: 'It knocks whether anyone is there or not. All night. Very politely.',
          bye: 'Nobody in my house has slept since I fitted it. Still, very polite.',
        },
      ],
    },
    art7: {
      name: 'Clary Marrow',
      woman: true,
      brass: 'arm',
      label: 'Clary Marrow’s inventions',
      pitches: [
        {
          id: 'picker', name: 'Pickle Picker', price: 5,
          use: 'Pick a pickle', sound: 'squeak', result: 'The tongs snatch a pickle and fling it out the window.',
          pitch: 'The Pickle Picker! Spring tongs pull a pickle from the jar, no fingers needed. Five coins.',
          flaw: 'It does pull them out. Very fast. I lost two pickles through a window yesterday.',
          bye: 'The baker caught one. He was not pleased.',
        },
        {
          id: 'brush', name: 'Wind-Up Hairbrush', price: 9,
          use: 'Brush hair', sound: 'reap', result: 'Your hair shines. The brush starts on the rug.',
          pitch: 'The Wind-Up Hairbrush! A hundred strokes a minute, and your hair will shine. Nine coins.',
          flaw: 'It does not know when to stop. Look at my hair. This is after one go.',
          bye: 'I am working on a brake. And on my hair.',
        },
      ],
    },
  },
  // the talks' replies (each within 60 letters; every talk has a free one: RULINGS R31)
  replies: {
    catch: 'And the catch?',
    notNow: 'Not now.',
    pass: 'I’ll pass, thanks.',
    enter: 'Can I enter a contest?',
    who: 'Who are the judges?',
    readOn: 'Read on.',
    done: 'Done.',
  },
  sale: {
    buy: 'Buy {name}',
    other: 'Show me the {name}.',
    tryAgain: 'Try my {name} again.',
    short: 'A few coins short. I’ll keep this one for you.',
    sold: 'Sold! I’ll send it to the chest beside your cot. Open it at home to try it out.',
    toast: '{name} is yours. Look in your chest at home.',
  },
  notNowBye: 'Come back soon. It gets better every week.',

  // ---------------------------------------------------------------- the curio stall and its singing bird
  curio: {
    stall: 'art1',
    price: 180, // the wind-up songbird (a home good: it sits on the hovel's shelf and sings as he comes in)
    greet: 'Curios that truly work! I’ve even got a rooster with a spring in its tail.',
    greetOwned: 'How is your songbird? One to a home, I always say. Two would only argue.',
    buy: 'The wind-up songbird.',
    compassAsk: 'The pocket compass?',
    spyglassAsk: 'The spyglass?',
    newAsk: 'Show me the Clockwork Rooster.',
    sold: 'Wound and wrapped. Set it on a shelf at home, and it sings whenever you come in.',
    soldToast: 'The wind-up songbird is yours. It waits for you on your hovel’s shelf.',
    short: 'Short of coins? The bird will wait. It is very patient. It is clockwork.',
    compass: 'A fine pocket compass. Not for sale yet: it points at the pie stall, wherever you stand.',
    spyglass: 'Not for sale yet. It sees for miles, but everything comes out upside down.',
    bye: 'Come back any time. The bird says so too.',
  },

  // ---------------------------------------------------------------- the judges' bench (E between contests)
  judgesTalk: {
    // ({time} is at its longest "10 AM tomorrow", after the day's last contest: this line is then 117 letters)
    first: 'Rufus Quill, head judge! Welcome to the Artificers’ Square. Next contest: {time}, {title}.',
    greet: 'Welcome back! Next contest at {time}: {title}. The benches have the best view.',
    enterNo: 'Not yet, I am afraid. Entries for outsiders open when the guild has its new rules written.',
    enterMore: 'Until then, watch and cheer. The cheering is free, and we need plenty of it.',
    who: 'I am the showman. Hilde Stroud checks the engineering. Bertil Wren has built everything twice.',
    busy: 'Hush! The judges are judging. Watch from the benches.',
  },
  // ---------------------------------------------------------------- the notice board (drawn, and read on E)
  board: {
    title: 'Contests of Invention',
    every: 'Every quarter hour, 10 AM to 10:45 PM',
    now: 'Now: {title}',
    next: 'Next: {time}, {title}',
    tomorrow: 'Next: tomorrow at {time}, {title}',
    who: 'The board',
  },
  watch: {
    on: 'The contest is on: {title}. Watch the stage!',
    next: 'Next contest at {time}: {title}. Take a bench to watch.',
  },
  benchTaken: 'Someone is already sitting there.',
  labels: {
    judges: 'The judges’ bench',
    board: 'Read the contest board',
    watch: 'Watch the stage',
    seat: 'Sit and watch',
  },

  // ---------------------------------------------------------------- the people (RULINGS R22)
  figures: {
    max: 10, // the square's ceiling of shown figures (R22's 8, raised by R38 for the watchers)
    within: 40, // none shown while he is farther than this from the square's ground
    rerank: 0.5, // seconds between choices of who is shown
    watchers: 4, // townsfolk who sit on the benches and clap while a contest runs (what is left of the ten, R38)
  },
  hear: 36, // captions and sounds reach him within this of the stage, or anywhere on the square's ground
  drawWithin: 70, // the stage's moving pieces are written only while he is this near

  // ---------------------------------------------------------------- the test world's one row (RULINGS R13)
  command: {
    usage: 'contest go | next | start <slot 0-51 | weapon | cyberware | robot>',
    about: 'The Artificers’ Square: stand before the stage, pin the clock just before the next contest, or start one by hand.',
  },
};
