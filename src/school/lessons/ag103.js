// AG 103 — Plant Science. Professor Adaeze Obiora, the Soil & Seed Room (the Glasshouse,
// Greenmantle). How a plant works (roots, stems, leaves, seeds), photosynthesis and what
// plants need, seeds and germination and the life cycle, and the crop families and how to
// tell them apart. Its stations: 0 the demonstration table, 1 the soil pit (Bram), 2 the
// seed trays (Zuri, her germination trials). The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'ag103-1',
    title: 'How a plant works: roots, stems, leaves, seeds',
    minutes: 12,
    goals: [
      'Name the main plant organs and say what each one does',
      'Tell a taproot from a fibrous root and say which crops have which',
      'Open a seed and name its embryo, its stored food and its coat',
    ],
    steps: [
      {
        say: "Welcome back to the Soil & Seed Room. You know the ground. Now meet what grows in it. I'm Professor Obiora, and this plant has a job for every part.",
        board: {
          title: 'AG 103 · Lesson 1: How a plant works',
          lines: [
            'A plant is a few organs, each with a job',
            'Roots: anchor and absorb',
            'Stems: hold up and carry',
            'Leaves: make food. Seeds: start the next plant',
          ],
        },
      },
      { say: 'Start from the bottom. Roots do two things: they hold the plant in the ground, and they take in water and dissolved minerals.' },
      {
        say: 'The water comes in through root hairs. These are tiny outgrowths of single root cells, and they multiply the surface that touches the soil.',
        board: {
          title: 'Roots',
          lines: [
            'Anchor the plant and absorb water and minerals',
            'Root hairs: huge surface, in the soil’s pore water',
            'Taproot: one thick main root. Carrot, dandelion, soybean.',
            'Fibrous: a mat of many fine roots. Corn, wheat, grasses.',
            'Some roots also store food: carrot, sugar beet',
          ],
        },
      },
      { say: 'A root also needs air. That is why the pore space from AG 102 matters: a flooded or packed soil starves roots of oxygen.' },
      { say: 'Fibrous roots hold topsoil like a net, which is why grass sod is so good at stopping erosion. A taproot reaches deep for water.' },
      {
        say: 'The stem is the plant’s plumbing and its frame. Inside are two kinds of tubes, and every crop you will meet has both.',
        board: {
          title: 'Stems: the plumbing',
          lines: [
            'Xylem: carries water and minerals UP from the roots',
            'Phloem: carries sugar made in the leaves to where it is used',
            'Stems hold leaves up to the light',
            'Some stems store food or grow underground',
          ],
        },
      },
      {
        check: {
          ask: 'A potato is dug from the soil and has "eyes" that sprout new shoots. Which plant organ is it?',
          replies: ['A root, since it grows underground', 'A stem, swollen to store food', 'A seed, since it makes new plants'],
          right: 1,
          why: 'A potato is a tuber, an underground stem. Its eyes are buds set in a pattern along it, as on any stem. A carrot is the real root of the two.',
        },
      },
      { say: 'Leaves are the factories. A flat blade catches light, and thousands of tiny pores called stomata let in carbon dioxide and let out water vapor.' },
      { say: 'Water moving out through those pores, called transpiration, pulls more water up through the xylem. A plant drinks by evaporating.' },
      {
        say: 'Then the seed. A seed holds a baby plant, called the embryo, with a packed lunch and a protective coat. Everything in it is aimed at one job.',
        board: {
          title: 'Inside a seed',
          lines: [
            'Seed coat: protects the seed until conditions are right',
            'Embryo: a tiny plant with a root, a shoot and first leaves',
            'Radicle becomes the root. Plumule becomes the shoot.',
            'Stored food: in cotyledons (bean) or endosperm (corn)',
          ],
        },
      },
      {
        lab: {
          title: 'Opening a seed',
          at: 2,
          intro: 'Come over to the seed trays. Zuri has soaked beans and corn kernels overnight. We are going to open them and see what they hold.',
          steps: [
            {
              do: 'Peel the coat off a soaked bean',
              see: 'The skin slips off easily. Under it the bean splits into two fat halves, held together by a small curved piece at one edge.',
            },
            {
              do: 'Look at the tiny curl between the halves',
              see: 'Zuri points out a pale mini-plant: a small root tip pointing down and two crumpled baby leaves folded up. This is the embryo.',
            },
            {
              do: 'Cut a soaked corn kernel lengthwise',
              see: 'Most of it is a chalky white mass, with a small cream-colored shape pressed against one side. That small shape is the embryo.',
            },
            {
              do: 'Drop iodine on both cut surfaces',
              see: 'Iodine turns blue-black on the bean halves and on the white part of the corn. Wherever there is starch, it goes dark.',
            },
            {
              do: 'Interpret the result',
              ask: 'Why are the bean halves and the corn’s white part full of starch?',
              replies: ['It is the food supply that feeds the embryo until it has leaves', 'It is the coat that protects the seed from water', 'It is the root that will take in minerals'],
              right: 0,
              why: 'Starch is stored energy. The seedling runs on it until its first leaves are open and can make food by themselves, so the seed is truly a packed lunch.',
            },
          ],
          record: 'In your own words: what are the three main parts of a seed, and what does each do?',
          after: 'That starch is also why we eat seeds. Bread, tortillas, rice and beans are all packed lunches.',
        },
      },
      {
        check: {
          ask: 'Which pairing of root type and crop is right?',
          replies: ['Corn: a fibrous root system', 'Carrot: a fibrous root system', 'Wheat: a single taproot', 'Soybean: root hairs only on the stem'],
          right: 0,
          why: 'Grasses such as corn and wheat have fibrous roots. Carrot and soybean are taprooted. Root hairs grow on roots, not stems.',
        },
      },
      { say: 'A seed starts its life with no working leaves, so its first job is to feed itself. The stored food does that until the first leaves open.' },
      { say: 'Plants also have flowers, the organs that make seeds. We meet them again in lessons 3 and 4. For now, remember: no seed, no next crop.' },
      {
        explain: {
          ask: 'In your own words: how does a drop of water get from the soil to a leaf at the top of a tall corn plant?',
          look: ['root', 'xylem', 'transpiration', 'leaf', 'evaporat'],
          model: 'Root hairs take water in from the soil. It moves up through the xylem in the stem. As water evaporates out of the leaf pores in transpiration, it pulls more water up behind it.',
        },
      },
      { pause: PAUSE },
      { say: 'To remember today: roots anchor and absorb, stems carry, leaves make food, and a seed is an embryo with a packed lunch.' },
    ],
    recap: [
      'Roots anchor the plant and absorb water and minerals. Grasses have fibrous roots; carrots and soybeans have taproots.',
      'Xylem carries water and minerals up; phloem carries sugar from the leaves to where it is used.',
      'Leaves have stomata, pores that let in carbon dioxide. Water leaving them, transpiration, pulls water up the plant.',
      'A seed holds an embryo, a food store (cotyledons or endosperm) and a protective coat.',
    ],
    words: [
      { term: 'root hair', means: 'a tiny outgrowth of a root cell that absorbs water and minerals from the soil' },
      { term: 'xylem', means: 'the tubes that carry water and minerals up from the roots' },
      { term: 'phloem', means: 'the tubes that carry sugar from the leaves to the rest of the plant' },
      { term: 'stomata', means: 'tiny pores on a leaf that let carbon dioxide in and water vapor out' },
      { term: 'transpiration', means: 'the loss of water vapor from a leaf, which pulls water up the plant' },
      { term: 'embryo', means: 'the baby plant inside a seed' },
      { term: 'cotyledon', means: 'a seed leaf that stores food for the embryo, or feeds it as it sprouts' },
    ],
    homework: {
      deed: 'Take a plant apart and name every organ',
      how: 'Pull a small weed or buy a bunch of carrots or a head of celery. Find the root, stem and leaf and write one line for each saying what it does. Then stand a celery stalk in water with a few drops of food coloring overnight, cut across it the next day and look for the colored dots, the xylem.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'ag103-2',
    title: 'Photosynthesis, growth and what plants need',
    minutes: 13,
    goals: [
      'Say in plain words what photosynthesis takes in and what it makes',
      'Explain respiration and why a plant does both',
      'Name the things a plant needs and what a limiting factor is',
    ],
    steps: [
      {
        say: "Where does a tree's weight come from? Most people say the soil. Today you learn the answer, and it surprises everyone.",
        board: {
          title: 'AG 103 · Lesson 2: Photosynthesis and growth',
          lines: [
            'How a plant makes its own food',
            'Light + water + carbon dioxide → sugar + oxygen',
            'Respiration: burning that sugar for energy',
            'What limits growth: the scarcest need',
          ],
        },
      },
      { say: 'In the 1600s a man named Jan van Helmont grew a willow in a pot of weighed soil. After five years the tree weighed well over 150 pounds.' },
      { say: 'The soil had lost only a couple of ounces. He thought the water had made the tree. He was only part right: the carbon in the wood came out of the air.' },
      {
        say: 'Here is the whole process in one line. Leaves use light energy to turn carbon dioxide and water into sugar, and they release oxygen.',
        board: {
          title: 'Photosynthesis',
          lines: [
            '6 CO₂ + 6 H₂O + light → C₆H₁₂O₆ + 6 O₂',
            'Carbon dioxide from the air, through the stomata',
            'Water from the soil, up the xylem',
            'Chlorophyll in chloroplasts captures the light',
            'Sugar (glucose) is the product; oxygen is released',
          ],
        },
      },
      { say: 'Chlorophyll is the green pigment. It absorbs red and blue light and reflects green, which is why leaves look green to us.' },
      { say: 'Carbon dioxide is the key. The carbon in wood, grain and stalk was taken from the air by the leaves. The soil supplies water and minerals.' },
      {
        check: {
          ask: 'A tree grows a ton of wood over many years. What is the main source of the carbon in that wood?',
          replies: ['The soil it grows in', 'Carbon dioxide from the air', 'Water from the rain'],
          right: 1,
          why: 'Photosynthesis builds sugar from carbon dioxide and water, and the plant builds its body from that sugar. The soil gives minerals and water, but the carbon came from the air.',
        },
      },
      {
        solve: {
          title: 'Counting oxygen',
          prompt: 'Using the equation 6 CO₂ + 6 H₂O + light → C₆H₁₂O₆ + 6 O₂, how many molecules of oxygen are released for every 3 molecules of glucose made?',
          answer: 18,
          hints: [
            'The equation says 6 O₂ come out for each 1 glucose.',
            'Multiply 6 by 3.',
          ],
          solution: 'One glucose comes with 6 O₂ released. Three glucose molecules release 3 × 6 = 18 molecules of O₂ (and take in 3 × 6 = 18 CO₂).',
          after: 'Every breath you take has some of that oxygen. Plants and the air they work on keep the rest of us alive.',
        },
      },
      {
        say: 'Plants also burn their sugar for energy, just as you do. That is called respiration, and it uses oxygen and gives back carbon dioxide and water.',
        board: {
          title: 'Respiration',
          lines: [
            'C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O + usable energy',
            'The reverse of photosynthesis, in the same living cells',
            'Goes on day and night. Photosynthesis needs light.',
            'A plant grows only when it makes more than it burns',
          ],
        },
      },
      { say: 'By day, photosynthesis wins and the plant gains sugar. At night respiration runs on with no new sugar coming in. A hot night burns a lot.' },
      {
        lab: {
          title: 'Floating leaf discs',
          at: 0,
          intro: 'Come over to the demonstration table. I have a hole punch, a spinach leaf and a syringe. We are going to catch photosynthesis making oxygen.',
          steps: [
            {
              do: 'Punch ten discs from a spinach leaf',
              see: 'Ten little green circles, each the size of a pencil eraser. You drop them in a cup of water and they float on top.',
            },
            {
              do: 'Pull the air out with a syringe',
              see: 'You put the discs in a syringe of baking soda water, cap it and pull the plunger. Bubbles stream out of the discs and soon all ten sink.',
            },
            {
              do: 'Put the cup under a bright lamp',
              see: 'After a few minutes, tiny bubbles cling to the discs and one by one they rise to the top.',
            },
            {
              do: 'Cover an identical cup with a box',
              see: 'In the dark cup the discs stay on the bottom, even after the lamp-lit ones are all floating.',
            },
            {
              do: 'Explain the floating',
              ask: 'Why do the discs under the lamp float?',
              replies: ['Photosynthesis made oxygen gas that buoys them up', 'The lamp’s heat dries them and makes them light', 'The baking soda turns into helium'],
              right: 0,
              why: 'Light drives photosynthesis. The oxygen it releases collects inside the disc and makes it float. The baking soda water supplies carbon dioxide, and the dark cup got no light.',
            },
          ],
          record: 'In your own words: what two things did the discs need before they could make oxygen?',
          after: 'That is a standard classroom test of photosynthesis. Plant scientists use the same idea to compare leaves.',
        },
      },
      {
        say: 'So what does a plant need? Light, carbon dioxide and water for sugar. Warmth so the chemistry runs. Oxygen at its roots. Minerals from the soil.',
        board: {
          title: 'What plants need',
          lines: [
            'Light, carbon dioxide, water',
            'Warmth within a range that suits the crop',
            'Oxygen at the roots, from the soil’s air pockets',
            'Mineral nutrients: nitrogen, phosphorus, potassium and more',
            'Space, so neighbors do not shade or starve each other',
          ],
        },
      },
      { say: 'Growth is not set by everything a plant has. It is set by the one need in shortest supply. That need is called the limiting factor.' },
      {
        check: {
          ask: 'A greenhouse gives tomatoes plenty of water, nutrients and warmth, but the plants stay small and pale in a shady corner. What is likely limiting them?',
          replies: ['Too much water', 'Light', 'Too much oxygen'],
          right: 1,
          why: 'Everything else is plentiful, so the scarcest ingredient, light, sets the pace. Adding more water or fertilizer would not help until the light is fixed.',
        },
      },
      { say: 'Growth itself happens at special tips called meristems, in the root tips and shoot tips. Cells divide there, then stretch, and the plant lengthens.' },
      {
        note: {
          prompt: 'Write the photosynthesis equation in words, then name one limiting factor you have seen hold back a plant.',
          example: 'Carbon dioxide + water + light makes sugar and oxygen. My basil by the window grew toward the light.',
        },
      },
      { pause: PAUSE },
      { say: 'To remember today: leaves make sugar from air and water in the light, the plant burns it for energy, and the scarcest need limits growth.' },
    ],
    recap: [
      'Photosynthesis: 6 CO₂ + 6 H₂O + light → C₆H₁₂O₆ + 6 O₂. The carbon in a plant comes mostly from the air.',
      'Chlorophyll captures light and gives leaves their green color.',
      'Respiration burns sugar for energy day and night. A plant grows when it makes more sugar than it burns.',
      'A limiting factor is the scarcest need, and it sets the pace of growth.',
    ],
    words: [
      { term: 'photosynthesis', means: 'the process in which leaves use light to turn carbon dioxide and water into sugar and oxygen' },
      { term: 'chlorophyll', means: 'the green pigment in leaves that captures light energy' },
      { term: 'respiration', means: 'the burning of sugar with oxygen to release the energy a cell uses' },
      { term: 'limiting factor', means: 'the scarcest thing a plant needs, which sets how fast it can grow' },
      { term: 'meristem', means: 'a growing tip of a plant where cells divide' },
      { term: 'glucose', means: 'the simple sugar a plant makes first in photosynthesis, C₆H₁₂O₆' },
    ],
    homework: {
      deed: 'Run a light test on two houseplants or two bean seedlings',
      how: 'Start two beans in cups of soil, or use two small houseplants of one kind. Put one in a sunny window and one in a dim corner or a closet with a gap of light. Water both the same. After a week, compare height, leaf color and leaf size, and write down what you saw and which factor was limiting.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'ag103-3',
    title: 'Seeds, germination and the life cycle',
    minutes: 13,
    goals: [
      'List what a seed needs to germinate and describe what happens first',
      'Work out a seed lot’s germination percentage',
      'Tell annuals, biennials and perennials apart',
    ],
    steps: [
      {
        say: "Welcome to the seed trays. Zuri has been running germination trials all week. A seed can sleep for years, and then wake up in a day. Let's see how.",
        board: {
          title: 'AG 103 · Lesson 3: Seeds and the life cycle',
          lines: [
            'Germination: a seed wakes and starts to grow',
            'It needs water, air and the right warmth',
            'Germination % tells you if seed is any good',
            'Annual, biennial, perennial: the life cycle',
          ],
        },
      },
      { say: 'A dry seed is nearly asleep. It holds very little water, its chemistry has almost stopped, and it waits.' },
      {
        say: 'Germination is the wake-up. Three things are needed, and for some seeds one or two more. Without any of the three, nothing happens.',
        board: {
          title: 'What a seed needs to germinate',
          lines: [
            'Water: the seed swells (imbibition) and its chemistry starts',
            'Oxygen: the embryo respires, and a waterlogged seed rots',
            'Warmth: each crop has a minimum, an ideal and a maximum',
            'Not needed: light or fertilizer, for most crops',
          ],
        },
      },
      { say: 'Water first. The seed soaks up water and swells, and that cracks the coat. Then enzymes break stored starch into sugar for the embryo to burn.' },
      { say: 'The radicle, the baby root, comes out first. A root before a leaf makes sense: the seedling needs water and an anchor before it can catch light.' },
      { say: 'Then the shoot rises. A bean pulls its two seed leaves up into the light. A corn seedling leaves its seed underground and pushes up one spike.' },
      { say: 'Some seeds will not sprout even when conditions are right. That is dormancy, and it keeps a seed from sprouting in a warm spell just before winter.' },
      {
        check: {
          ask: 'A farmer plants seeds, then a heavy rain leaves the field flooded for a week. Many seeds rot instead of sprouting. Why?',
          replies: ['They got too little water', 'Flooded soil has no oxygen for the embryos to respire', 'The seeds were too warm'],
          right: 1,
          why: 'A germinating seed needs oxygen as well as water. In a flooded soil every pore is full of water, so the embryo suffocates and rots.',
        },
      },
      {
        say: 'Warmth is why planting dates matter. Cool-season crops like peas and spinach sprout in cold soil. Warm-season crops like beans do not.',
        board: {
          title: 'Rough minimum soil temperatures',
          lines: [
            'Peas, spinach, lettuce: about 40°F',
            'Corn: about 50°F',
            'Beans, squash, melons: about 60°F',
            'Below the minimum, seed sits and may rot',
            'Check your state’s planting guides for exact figures',
          ],
        },
      },
      {
        lab: {
          title: 'Germination at three temperatures',
          at: 2,
          intro: 'Come over to the seed trays. Zuri set up three trays a week ago: cool, room temperature and warm. Each holds peas, corn and beans on damp paper.',
          steps: [
            {
              do: 'Check the cool tray (about 45°F)',
              see: 'The peas have small white roots out. The corn and beans have swollen but nothing has come out. Some beans have gone soft and gray.',
            },
            {
              do: 'Check the room tray (about 70°F)',
              see: 'All three have long roots and the first green shoots. The corn is tallest, with the beans and peas just behind.',
            },
            {
              do: 'Check the warm tray (about 85°F)',
              see: 'Fast, but a bit ragged. Roots are long, though a few seeds are moldy and some shoots are thin and pale.',
            },
            {
              do: 'Draw the conclusion',
              ask: 'It is early spring and the soil is 45°F. Which crop is it sensible to plant first?',
              replies: ['Peas', 'Beans', 'Corn'],
              right: 0,
              why: 'Peas germinate in cool soil. Corn and beans sit in cold soil and can rot. The cool tray showed it: only the peas had started.',
            },
          ],
          record: 'In your own words: what does the result tell a farmer about choosing when to plant each crop?',
          after: 'This is why a planting date is not a calendar guess. It follows the soil temperature.',
        },
      },
      { say: 'Seeds are not always good. Old or badly stored seed may be dead. So buyers and farmers measure germination percentage: the share of seeds that sprout.' },
      {
        solve: {
          title: 'Germination percent',
          prompt: 'You lay 50 bean seeds on a damp paper towel in a warm spot. After a week, 44 have sprouted. What is the germination percentage?',
          answer: 88,
          tolerance: 0.5,
          unit: '%',
          hints: [
            'Percent germination is sprouted seeds divided by seeds tested, times 100.',
            '44 ÷ 50 = 0.88.',
          ],
          solution: '44 ÷ 50 = 0.88, which is 88% germination.',
          after: 'Seed labels show this number. A farmer plants more of a seed lot with a lower figure.',
        },
      },
      {
        say: 'A seedling grows, flowers, is pollinated and sets seed, and the cycle closes. How long that takes sorts plants into groups.',
        board: {
          title: 'Life cycles',
          lines: [
            'Annual: seed to seed in one season, then dies. Corn, soybean.',
            'Biennial: leaves the first year, flowers the second. Carrot.',
            'Perennial: lives for years. Alfalfa, apple, asparagus.',
            'Winter annual: sprouts in fall, flowers in spring. Winter wheat.',
          ],
        },
      },
      { say: 'The carrot you eat is a first-year plant. Its root stored food to survive winter. Left in the ground, it would flower the next year and make seed.' },
      {
        check: {
          ask: 'A farmer plants winter wheat in October. It sprouts, stays small over winter, then heads out and ripens in June. What is its life cycle?',
          replies: ['Biennial: it flowers in the second year', 'Winter annual: fall start, finished within about a year', 'Perennial: it lives for many years'],
          right: 1,
          why: 'Winter wheat starts in fall and finishes the next summer, then dies. It is an annual that spans a winter, not a true biennial or perennial.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what three things does a seed need to germinate, and what happens first when it does?',
          look: ['water', 'oxygen', 'warm', 'radicle', 'root', 'swell'],
          model: 'A seed needs water, oxygen and a suitable temperature. It soaks up water and swells, then the radicle, the first root, breaks out and anchors the seedling before the shoot rises.',
        },
      },
      { pause: PAUSE },
      { say: 'To remember today: water, air and warmth wake a seed, the root comes first, and germination percent tells you how good the seed is.' },
    ],
    recap: [
      'A seed needs water, oxygen and suitable warmth to germinate. The radicle, the first root, comes out first.',
      'Each crop has a minimum soil temperature: peas about 40°F, corn about 50°F, beans about 60°F.',
      'Germination % = seeds sprouted ÷ seeds tested × 100. Test an old lot before you plant it.',
      'Annuals finish in one season, biennials in two years, perennials live for many. Winter wheat is a winter annual.',
    ],
    words: [
      { term: 'germination', means: 'the waking of a seed and the start of growth of its root and shoot' },
      { term: 'radicle', means: 'the first root of a seedling, which comes out of the seed first' },
      { term: 'imbibition', means: 'the soaking up of water by a dry seed, making it swell' },
      { term: 'germination percentage', means: 'the share of seeds in a sample that sprout' },
      { term: 'annual', means: 'a plant that completes its life cycle, seed to seed, in one season' },
      { term: 'biennial', means: 'a plant that makes leaves in year one and flowers in year two' },
      { term: 'perennial', means: 'a plant that lives for several years or more' },
    ],
    homework: {
      deed: 'Run your own germination test on a packet of seeds',
      how: 'Take 20 seeds from a packet of beans, peas or any garden seed. Fold them in a damp paper towel, slide it into a plastic bag and keep it somewhere warm, like the top of a fridge. Check daily for a week, count the sprouted ones and work out the germination percentage. Write down the packet’s date if it has one.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'ag103-4',
    title: 'Plant families and how to identify them',
    minutes: 13,
    goals: [
      'Tell monocots from dicots by leaves, flowers and seeds',
      'Name five crop families and a crop from each',
      'Use a simple key to sort plants into families',
    ],
    steps: [
      {
        say: "Last lesson on plants. If you can put a crop in the right family, you can guess what it needs, what eats it and what should follow it in a field.",
        board: {
          title: 'AG 103 · Lesson 4: Plant families',
          lines: [
            'Related plants share traits and troubles',
            'Monocots and dicots: the first split',
            'Five families to learn first',
            'A simple key to tell them apart',
          ],
        },
      },
      { say: 'Scientists name every plant with two Latin words, genus and species. Corn is Zea mays. Soybean is Glycine max. Wheat is Triticum aestivum.' },
      { say: 'Those names are the same worldwide. A farmer in Brazil and one in Iowa may use different common names but mean the same plant.' },
      {
        say: 'The first big split is how many seed leaves the embryo has. That one fact predicts leaves, flowers and roots too.',
        board: {
          title: 'Monocots and dicots',
          lines: [
            'Monocot: one seed leaf. Corn, wheat, rice, onion.',
            'Leaves with parallel veins; fibrous roots',
            'Dicot: two seed leaves. Bean, tomato, sunflower.',
            'Leaves with a net of veins; usually a taproot',
          ],
        },
      },
      {
        check: {
          ask: 'A seedling has one narrow leaf with veins running side by side, and a mat of fine roots. What is it likely to be?',
          replies: ['A dicot, such as a bean', 'A monocot, such as wheat', 'A fern with no seeds'],
          right: 1,
          why: 'Parallel veins and fibrous roots point to a monocot. Beans are dicots with netted veins and two seed leaves.',
        },
      },
      {
        say: 'Now the families. Here are five to learn first, and they cover a great deal of what is grown. Learn them by what you can see.',
        board: {
          title: 'Five crop families',
          lines: [
            'Grass (Poaceae): corn, wheat, rice, oats, sorghum',
            'Legume (Fabaceae): soybean, pea, alfalfa, clover, peanut',
            'Mustard (Brassicaceae): cabbage, canola, radish, mustard',
            'Nightshade (Solanaceae): tomato, potato, pepper',
            'Daisy (Asteraceae): sunflower, lettuce',
          ],
        },
      },
      {
        say: 'Grasses: narrow leaves, jointed stems, fibrous roots, and a flower that is a tassel or head. Wheat, rice and corn feed more people than anything else.',
        board: {
          title: 'Telling the families apart',
          lines: [
            'Grass: parallel veins, jointed stem, fibrous roots',
            'Legume: pods, leaflets, root nodules',
            'Mustard: four petals in a cross, thin pod',
            'Nightshade: five fused petals, often a star',
            'Daisy: one “flower” that is a head of many tiny ones',
          ],
        },
      },
      { say: 'Legumes: seeds in pods, leaves divided into leaflets, and roots with knobs called nodules. Bacteria inside them capture nitrogen from the air.' },
      { say: 'Mustard family: flowers with four petals in a cross. Nightshades: five fused petals, often a star. Many are toxic, like a potato’s green skin.' },
      { say: 'Daisy family: what looks like one flower is a head of many tiny flowers, like a sunflower’s center. Lettuce flowers like that too when it bolts.' },
      {
        check: {
          ask: 'A plant has a four-petaled yellow flower in a cross shape and a long thin seed pod. Which family?',
          replies: ['Grass', 'Mustard', 'Nightshade', 'Daisy'],
          right: 1,
          why: 'Four petals in a cross is the mark of the mustard family, and the thin pod fits too. Canola, cabbage, broccoli and radish are all in it.',
        },
      },
      {
        lab: {
          title: 'Sorting specimens with a key',
          at: 0,
          intro: 'Come over to the demonstration table. I have four labeled trays of specimens. We will use a plain key to sort each one into a family.',
          steps: [
            {
              do: 'Pick up the first specimen: a stem with a head of seeds',
              see: 'Narrow leaves with parallel veins, a jointed hollow stem and a seed head at the tip. A pull on the roots shows a fine fibrous mat.',
            },
            {
              do: 'Pick up the second: a vine with flowers and pods',
              see: 'Feathery divided leaves, pea-like flowers and a long green pod holding round seeds. Its roots carry small round nodules; cut one and it is pink inside.',
            },
            {
              do: 'Pick up the third: a plant with a crowded flower',
              see: 'Look closely. The yellow flower head is a ring of rays around a disk packed with dozens of tiny flowers.',
            },
            {
              do: 'Pick up the fourth: a leafy plant with a pod',
              see: 'Four yellow petals make a cross. Behind it is a thin seed pod on a short stalk.',
            },
            {
              do: 'Name the families',
              ask: 'Match the four specimens, in the order you picked them up.',
              replies: ['Grass, legume, daisy, mustard', 'Grass, legume, mustard, daisy', 'Legume, grass, daisy, mustard', 'Grass, daisy, legume, mustard'],
              right: 0,
              why: 'Parallel veins and a jointed stem: grass. Pod and nodules: legume. A head of many tiny flowers: daisy. Four petals in a cross: mustard.',
            },
          ],
          record: 'In your own words: which one trait is the quickest way you know to recognize each family?',
          after: 'Plant keys work just like this. Botanists use them to put a name on anything growing in a field or a ditch.',
        },
      },
      { say: 'Why does this matter? Relatives share pests and diseases. Corn after corn feeds corn pests. A legume after corn leaves them nothing to eat.' },
      { say: 'It also tells you a plant’s needs. Legumes bring their own nitrogen, grasses are hungry for it, and many nightshades want warm soil.' },
      {
        explain: {
          ask: 'In your own words: why do farmers rotate between plant families instead of growing the same family every year?',
          look: ['pest', 'disease', 'family', 'legume', 'nitrogen', 'rotate'],
          model: 'Plants in one family share pests and diseases, which build up when the same crop grows year after year. Switching families breaks that cycle, and a legume in the mix adds nitrogen for the crop that follows.',
        },
      },
      { pause: PAUSE },
      { say: 'To remember today: count the seed leaves, look at the leaves, flowers and pods, and you can tell a crop’s family and so guess its needs.' },
    ],
    recap: [
      'Every plant has a Latin name of two words, genus and species: Zea mays is corn.',
      'Monocots have one seed leaf, parallel leaf veins and fibrous roots. Dicots have two, netted veins and often a taproot.',
      'Five families: grasses (corn, wheat), legumes (soybean, pea), mustards (canola), nightshades (tomato, potato), daisies (sunflower, lettuce).',
      'Relatives share pests and needs, which is why farmers rotate between families.',
    ],
    words: [
      { term: 'monocot', means: 'a flowering plant whose embryo has one seed leaf, such as corn or wheat' },
      { term: 'dicot', means: 'a flowering plant whose embryo has two seed leaves, such as bean or tomato' },
      { term: 'legume', means: 'a plant of the pea family, with seeds in pods and root nodules that capture nitrogen' },
      { term: 'nodule', means: 'a small knob on a legume root where bacteria turn air nitrogen into a form the plant can use' },
      { term: 'genus', means: 'the first part of a plant’s Latin name, a group of close relatives' },
      { term: 'family', means: 'a larger group of related plants that share traits, such as the grass family' },
    ],
    homework: {
      deed: 'Find and sort ten plants by family at a grocery store',
      how: 'Walk the produce aisle or your pantry and list ten plant foods. For each, write the plant part you eat and its family. Corn, rice, wheat flour and oats are grasses. Beans, peas and peanuts are legumes. Tomato, potato and peppers are nightshades. Cabbage and broccoli are mustards. Lettuce is a daisy.',
    },
  },
];

export const EXAM = [
  {
    ask: 'Which pair of tubes carries water up and sugar around the plant?',
    replies: ['Phloem up, xylem around', 'Xylem up, phloem around', 'Stomata up, root hairs around', 'Xylem up and down, both'],
    right: 1,
    why: 'Xylem carries water and minerals up from the roots. Phloem carries the sugar made in the leaves to where it is used or stored.',
  },
  {
    ask: 'A farmer pulls up a crop and finds a thick central root with a few small side roots and root hairs. What is true of it?',
    replies: ['It has a fibrous root system, like corn', 'It has a taproot, like a soybean or carrot', 'It has no roots, only a bulb', 'It is a monocot, like wheat'],
    right: 1,
    why: 'One thick main root with smaller branches is a taproot. Grasses such as corn and wheat have a fibrous mat instead.',
  },
  {
    ask: 'Which statement about photosynthesis is right?',
    replies: ['It uses oxygen and gives off carbon dioxide', 'It happens only at night', 'It makes sugar from carbon dioxide and water using light', 'It takes most of its carbon from the soil'],
    right: 2,
    why: 'Leaves use light to turn carbon dioxide and water into sugar and oxygen. Most of the carbon comes from the air, not the soil. The first option describes respiration.',
  },
  {
    ask: 'A plant makes 4 molecules of glucose by photosynthesis. How many carbon dioxide molecules did it take in?',
    replies: ['4', '6', '12', '24'],
    right: 3,
    why: 'Each glucose needs 6 CO₂ (6 carbons per glucose). Four glucose molecules need 4 × 6 = 24 molecules of carbon dioxide.',
  },
  {
    ask: 'Plenty of water, nutrients and warmth, but a thick weed canopy shades a young soybean crop and slows it. What is the limiting factor?',
    replies: ['Light', 'Nitrogen', 'Soil temperature', 'Oxygen at the roots'],
    right: 0,
    why: 'The scarcest resource limits growth. Here shade cuts the light, so weeds are removed to free it up.',
  },
  {
    ask: 'Which three things does a seed need to germinate?',
    replies: ['Light, fertilizer and wind', 'Water, oxygen and suitable warmth', 'Sun, soil and carbon dioxide', 'Water, nitrogen and darkness'],
    right: 1,
    why: 'Most seeds need only water, oxygen and a temperature in their range. Light and fertilizer are not needed to start, because the seed has its own food.',
  },
  {
    ask: 'A lot of 200 corn seeds is tested and 170 sprout. What is the germination percentage?',
    replies: ['34%', '85%', '170%', '15%'],
    right: 1,
    why: '170 ÷ 200 = 0.85, or 85%. Divide the sprouted seeds by the total tested, not by the failures.',
  },
  {
    ask: 'A farmer wants to plant in early spring when the soil is still about 42°F. Which crop is the best choice?',
    replies: ['Peas', 'Corn', 'Beans', 'Squash'],
    right: 0,
    why: 'Peas germinate in cool soil, around 40°F. Corn needs about 50°F and beans and squash need about 60°F, so they would sit and may rot.',
  },
  {
    ask: 'Carrots left in the ground through a second year send up flower stalks and make seed. What is their life cycle?',
    replies: ['Annual', 'Winter annual', 'Biennial', 'Perennial'],
    right: 2,
    why: 'A plant that grows leaves and stores food the first year, then flowers in the second, is a biennial.',
  },
  {
    ask: 'A crop has seeds in pods, leaves divided into leaflets and roots with little nodules. Which family is it, and what is its special gift?',
    replies: ['Grass; it needs more nitrogen', 'Mustard; it shades weeds', 'Nightshade; it repels pests', 'Legume; its nodule bacteria capture nitrogen'],
    right: 3,
    why: 'Pods, leaflets and nodules mark a legume. Bacteria in the nodules turn nitrogen gas from the air into a form plants can use.',
  },
];
