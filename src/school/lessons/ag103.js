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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'ag103-5',
    title: 'Planting right: depth, spacing and how many seeds',
    minutes: 13,
    goals: [
      'Pick a sowing depth from the size of the seed',
      'Work out how many seeds to sow to get the plants you want',
      'Spot the common planting mistakes before they cost you a crop',
    ],
    steps: [
      {
        say: 'Welcome to unit two. You know how a seed wakes up. Now you plant on purpose, with numbers. Most failed gardens fail in the first week, at planting.',
        board: {
          title: 'AG 103 · Lesson 5: Planting right',
          lines: [
            'Depth: how deep to bury the seed',
            'Seeds to sow: allow for seeds that fail',
            'Spacing: room for each plant to grow',
            'The mistakes that ruin a stand',
          ],
        },
      },
      { say: "A seed packet is a small instruction sheet. It gives depth, spacing, days to sprout and days to harvest. Read all four before you plant." },
      { say: 'Start with depth. A seed has only its packed lunch to push a shoot up through the soil. Too deep and the lunch runs out before the shoot sees light.' },
      {
        say: 'Here is the rule of thumb. Bury a seed about two to three times as deep as the seed is wide. Tiny seeds go barely under the surface.',
        board: {
          title: 'Depth rule of thumb',
          lines: [
            'Depth is about 2 to 3 times the seed’s width',
            'A pea or bean is about 1/4 inch wide: plant 1 inch deep',
            'A radish seed is tiny: plant about 1/2 inch deep',
            'A lettuce seed is tinier: barely cover it, 1/8 inch',
            'Follow the packet’s number; use the rule if it is silent',
          ],
        },
      },
      { say: 'Why not deeper to be safe? Deep seed is cooler, has less oxygen and must climb farther. Why not shallower? The top inch dries out fast.' },
      {
        check: {
          ask: 'A gardener sows tiny lettuce seeds 2 inches deep and nothing ever comes up. What is the most likely problem?',
          replies: ['The seeds were too deep to reach the light before their food ran out', 'The seeds got too much light underground', 'Lettuce seeds cannot grow in pots'],
          right: 0,
          why: 'A tiny seed holds very little food. Buried far deeper than two or three times its width, the shoot runs out of energy before it reaches the surface.',
        },
      },
      { say: "Soil temperature matters here too, as you learned in lesson 3. A depth that suits warm soil is wasted if the soil is still cold." },
      { say: 'Next, how many seeds. Not every seed sprouts. You learned germination percentage in lesson 3. Now you use it to plan.' },
      {
        solve: {
          title: 'How many seeds to sow',
          prompt: 'You want 20 pea plants. The packet says 80% germination. Assuming 1 seed makes 1 plant if it sprouts, how many seeds should you sow?',
          answer: 25,
          hints: [
            'Seeds to sow = plants wanted ÷ germination as a decimal.',
            '80% is 0.80. Divide 20 by 0.80.',
          ],
          solution: '20 ÷ 0.80 = 25 seeds. Check it: 80% of 25 is 20.',
          after: 'Farmers do this same division for every seed lot, then add a little for weather.',
        },
      },
      { say: "Seed that is stored badly or kept for years may sprout far worse than its packet says. That is why a home germination test is worth ten minutes." },
      { say: 'Notice the direction of the math. You divide by the germination, you do not multiply. Multiplying 20 by 0.80 gives 16, and you would come up short.' },
      {
        say: 'Spacing is next. Crowded plants shade each other and fight for water and nutrients, the limiting factors from lesson 2.',
        board: {
          title: 'Spacing and thinning',
          lines: [
            'Sow a bit thick, then thin to the final spacing',
            'Thinning: snip extra seedlings at the soil line',
            'Do not pull them. Pulling disturbs the roots next door.',
            'Radish: thin to about 1 inch. Lettuce: about 6 to 8 inches.',
            'Follow the packet. It is written for that variety.',
          ],
        },
      },
      { say: 'Thinning feels cruel the first time. It is not. Two plants in one spot both end up small. One plant with room beats two without.' },
      {
        lab: {
          title: 'Depth trial in the trays',
          at: 2,
          intro: 'Come over to the seed trays. Zuri planted bean seeds in four rows last week, each row at a different depth. Let us read the result.',
          steps: [
            {
              do: 'Check the row sown on the surface',
              see: 'A few seeds have sprouted but roots wave in the air and some have dried out. Fewer than half are growing well.',
            },
            {
              do: 'Check the row sown 1 inch deep',
              see: 'Nearly every seed is up, evenly, with green leaves open and sturdy stems.',
            },
            {
              do: 'Check the row sown 4 inches deep',
              see: 'Only a handful are up, and they are pale and spindly. Zuri digs up a few of the others: they have sprouted but run out of food short of the top.',
            },
            {
              do: 'Pick the best depth',
              ask: 'Which depth would you plant beans at, based on these rows?',
              replies: ['On the surface, to give them light', 'About 1 inch deep', 'About 4 inches deep, to be safe from birds'],
              right: 1,
              why: 'The 1 inch row came up evenly and strong. The surface row dried out and the deep row ran out of food, so the middle depth wins.',
            },
          ],
          record: 'In your own words: what happened to the seeds that were too shallow, and to the ones that were too deep?',
          after: 'That is a real planting trial. A seed company runs trials like it before it prints a depth on a packet.',
        },
      },
      {
        check: {
          ask: 'Spring turns hot and dry right after you sow tiny carrot seeds. They sprout badly. What would help most next time?',
          replies: ['Plant them 3 inches deep', 'Keep the top of the soil damp until they are up', 'Sow them thicker and never water'],
          right: 1,
          why: 'Tiny seeds sit near the surface, which dries quickly. Light, steady watering keeps the sprouting root alive until the plant is established.',
        },
      },
      {
        say: 'Here are the mistakes I see most. Check this list against every planting you do, and you will fix most problems before they start.',
        board: {
          title: 'Planting mistakes checklist',
          lines: [
            'Too deep or too shallow for the seed size',
            'Cold soil: planted before the soil is warm enough',
            'Soil left to dry, or soaked until it is airless',
            'Old seed with no germination test, then no allowance',
            'Not thinning, so every plant stays small',
          ],
        },
      },
      {
        solve: {
          title: 'Your turn: seeds to sow',
          prompt: 'You want 18 bean plants from an older packet that tested at 75% germination. How many seeds should you sow? Round up to a whole seed.',
          answer: 24,
          hints: [
            'Plants wanted ÷ germination as a decimal.',
            '18 ÷ 0.75 = 24.',
          ],
          solution: '18 ÷ 0.75 = 24 seeds. Check: 75% of 24 is 18.',
          after: 'Good. Seed that is older or stored badly needs a bigger allowance, which is why you test it.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do you decide how deep to plant a seed, and how many to sow?',
          look: ['depth', 'width', 'germination', 'divide', 'packet', 'thin'],
          model: 'Plant about two to three times as deep as the seed is wide, or follow the packet. To get a number of plants, divide the plants you want by the germination percentage as a decimal, then thin if too many come up.',
        },
      },
      { pause: PAUSE },
      { say: 'To remember today: depth is two to three seed widths, divide by germination to know how many to sow, and thin to give each plant room.' },
    ],
    recap: [
      'Plant about two to three times as deep as the seed is wide, or follow the packet. Tiny seeds go barely under the surface.',
      'Seeds to sow = plants wanted ÷ germination as a decimal. 20 plants at 80% needs 25 seeds.',
      'Thin crowded seedlings by snipping at the soil line so each plant has room for light, water and nutrients.',
      'Common mistakes: wrong depth, cold soil, soil too dry or too wet, untested old seed, and never thinning.',
    ],
    words: [
      { term: 'sowing depth', means: 'how far under the soil surface a seed is planted' },
      { term: 'thinning', means: 'removing extra seedlings so the ones left have room to grow' },
      { term: 'stand', means: 'the plants that come up and survive in a planted row or field' },
      { term: 'seeding rate', means: 'the number or weight of seeds sown on a given area' },
      { term: 'spacing', means: 'the distance between plants in a row or between rows' },
    ],
    homework: {
      deed: 'Plant a pot of seeds the right way and write down your numbers',
      how: '1. Pick a packet (radish, lettuce, beans or peas) and read the depth, spacing and days to sprout. 2. Write down how many plants you want and work out how many seeds to sow from the germination figure on the packet, or from your own test in lesson 3. 3. Fill a pot with potting mix that has drainage holes. 4. Sow at the packet’s depth, water gently and label the pot with the date. 5. Write down your numbers and keep the pot for the next lessons.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'ag103-6',
    title: 'Measuring growth and running a fair test',
    minutes: 13,
    goals: [
      'Measure and record plant growth in a way someone else could repeat',
      'Set up a fair test that changes one thing at a time',
      'Work out an average and a percent difference from your data',
    ],
    steps: [
      {
        say: 'Gardeners say "this one looks better." Growers prove it with numbers. Today you learn to measure plants and set up a test that does not fool you.',
        board: {
          title: 'AG 103 · Lesson 6: Measuring growth',
          lines: [
            'What to measure and how often',
            'A fair test: change one thing only',
            'Replicates, and the average',
            'Percent difference between two groups',
          ],
        },
      },
      { say: "Write down what you expect before you start. Then your result can surprise you, and that surprise is how you learn something." },
      { say: 'Measure the same way every time. Height is soil surface to the top of the highest leaf, in millimeters or inches. Also count true leaves.' },
      {
        say: 'Write the date on every reading and measure at about the same time of day. Plants droop at midday and perk up at night.',
        board: {
          title: 'A good growth log',
          lines: [
            'Date, plant or pot label, what you measured, the number',
            'Height: soil surface to top of the highest leaf',
            'Count true leaves, not the first seed leaves',
            'One line of notes: color, damage, weather',
            'Same ruler, same method, every time',
          ],
        },
      },
      { say: "A ruler in millimeters beats inches here. Small seedlings grow a few millimeters a day, and inches are too coarse to show it." },
      { say: 'Now a fair test. Say you wonder if a plant grows better in sun than in shade. You must change only the light and keep everything else the same.' },
      {
        say: 'What stays the same? Same seed packet, same soil, same pot size, same watering. If two things differ, you will not know which one caused the result.',
        board: {
          title: 'A fair test',
          lines: [
            'Change ONE thing: the variable (light)',
            'Keep all else the same: soil, pot, water, seed',
            'The control is the plant with the normal setup',
            'Use several plants per group: replicates',
            'Decide what you will measure before you start',
          ],
        },
      },
      {
        check: {
          ask: 'You compare tomatoes in a sunny window and in a closet. The sunny pot also got fertilizer and a bigger pot. Is the test fair?',
          replies: ['Yes, the sunny one got the best of everything', 'No, light, fertilizer and pot size all differ, so you cannot tell what mattered', 'Yes, as long as both are tomatoes'],
          right: 1,
          why: 'Three things differ. A fair test changes only one. Any difference in growth could come from light, fertilizer or room for the roots.',
        },
      },
      { say: "Take a photo each time too, with a ruler beside the plant. A dated picture is a record nobody can argue with, including you later." },
      { say: 'Why several plants per group? One plant can be a dud. Five plants smooth out chance. We combine them with the mean, which is just the average.' },
      {
        solve: {
          title: 'Average height',
          prompt: 'Five radish seedlings in the sunny pot measure 62, 70, 65, 68 and 60 mm after two weeks. What is the mean height in mm?',
          answer: 65,
          unit: 'mm',
          hints: [
            'Add all five heights, then divide by 5.',
            '62 + 70 + 65 + 68 + 60 = 325.',
          ],
          solution: '62 + 70 + 65 + 68 + 60 = 325. Divided by 5 plants, the mean is 65 mm.',
          after: 'Always write down the units with the number. A height with no unit is not a measurement.',
        },
      },
      {
        say: 'Now compare two groups. Percent difference says how much bigger one is. Divide the gap by the group you compare against.',
        board: {
          title: 'Percent difference',
          lines: [
            'Gap = bigger mean − smaller mean',
            'Percent = gap ÷ the comparison mean × 100',
            'Sun 65 mm, shade 52 mm: gap 13 mm',
            '13 ÷ 52 = 0.25, so sun is 25% taller than shade',
            'State which group you divided by',
          ],
        },
      },
      {
        lab: {
          title: 'Reading a two-pot trial',
          at: 2,
          intro: 'Come over to the seed trays. Zuri grew lettuce in two trays under different lights for two weeks. Let us read her data like a grower.',
          steps: [
            {
              do: 'Read the sheet for tray A, under the bright lamp',
              see: 'Five seedlings, with heights in millimeters: 40, 44, 42, 38 and 41. Leaves are deep green.',
            },
            {
              do: 'Read the sheet for tray B, under the dim lamp',
              see: 'Five seedlings: 52, 60, 55, 58 and 50. They are taller but pale, thin and leaning.',
            },
            {
              do: 'Work out the mean for each',
              ask: 'What are the two means, A then B?',
              replies: ['41 mm and 55 mm', '40 mm and 60 mm', '205 mm and 275 mm'],
              right: 0,
              why: 'A: 40 + 44 + 42 + 38 + 41 = 205, divided by 5 is 41. B: 52 + 60 + 55 + 58 + 50 = 275, divided by 5 is 55. The big numbers are totals, not means.',
            },
            {
              do: 'Interpret what you see',
              ask: 'Tray B is taller. Is it healthier?',
              replies: ['Yes, taller always means healthier', 'No, it is stretching toward weak light, thin and pale', 'You cannot tell anything from a plant'],
              right: 1,
              why: 'Plants in weak light stretch, called etiolation. They are tall but thin and pale. Height alone can mislead, so a good log notes color and sturdiness too.',
            },
          ],
          record: 'In your own words: why did tray B grow taller, and why is taller not always better?',
          after: 'That is why a log has a notes column. The numbers tell part of the story, and your eyes tell the rest.',
        },
      },
      { say: "Measure before you decide what the result should be. Wanting one answer can bend a reading without you noticing." },
      { say: 'Be careful with small samples. With five plants, one odd plant can move your mean. If one is very different, write that down and say why you kept it.' },
      {
        solve: {
          title: 'Your turn: percent difference',
          prompt: 'Group X has a mean height of 80 mm and group Y has a mean of 64 mm. How much taller is X than Y, as a percent of Y?',
          answer: 25,
          unit: '%',
          hints: [
            'Gap = 80 − 64 = 16 mm.',
            'Divide the gap by the group you compare against, Y: 16 ÷ 64 = 0.25.',
          ],
          solution: 'Gap is 16 mm. 16 ÷ 64 = 0.25, so X is 25% taller than Y.',
          after: 'Good. If you had divided by 80 you would have got 20%. Always divide by the comparison group.',
        },
      },
      {
        check: {
          ask: 'Which group makes a stronger claim: 2 plants per group, or 10 plants per group?',
          replies: ['2 plants, because it is quicker to measure', '10 plants, since chance matters less with more plants', 'They are equal if the means match'],
          right: 1,
          why: 'More replicates smooth out chance. With only two plants a single dud can change the whole answer.',
        },
      },
      {
        note: {
          prompt: 'Write one thing you could compare in a fair test at home and the one thing you would change.',
          example: 'Compare radish in a sunny window and a dim shelf. I would change only the light. Same seed, soil, pot, water.',
        },
      },
      { pause: PAUSE },
      { say: 'To remember today: measure the same way each time, change one thing, use several plants, and compare means with a percent difference.' },
    ],
    recap: [
      'A growth log records the date, the plant, what you measured, the number with units, and a note on how it looks.',
      'A fair test changes one variable and keeps soil, pot, water and seed the same. The control is the normal setup.',
      'Mean = total ÷ number of plants. Use several plants per group so chance matters less.',
      'Percent difference = gap ÷ the comparison group’s mean × 100. Tall and pale can mean stretching, not health.',
    ],
    words: [
      { term: 'variable', means: 'the one thing you change on purpose in a test' },
      { term: 'control', means: 'the group left at the normal setup, used for comparison' },
      { term: 'replicate', means: 'one of several plants or pots given the same treatment' },
      { term: 'mean', means: 'the average: the total divided by how many values there are' },
      { term: 'etiolation', means: 'pale, stretched growth of a plant that is not getting enough light' },
    ],
    homework: {
      deed: 'Make a growth log and measure one plant three times',
      how: '1. Use the pot you planted in lesson 5, or any houseplant or seedling. 2. Make a log with columns for date, plant, height in mm or inches, true leaf count and notes. 3. Measure from the soil surface to the top of the highest leaf with a ruler. 4. Measure again on two more days, at about the same time of day. 5. Work out how much it grew between your first and last reading, and keep the page.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'ag103-7',
    title: 'Reading a sick plant: symptoms and causes',
    minutes: 13,
    goals: [
      'Describe a plant problem by what you see before guessing a cause',
      'Tell water, light and nutrient problems apart by where they show',
      'Work through a list of causes by checking the cheap ones first',
    ],
    steps: [
      {
        say: 'A yellow leaf is not a diagnosis. It is a symptom, and many causes make it. Good growers do not guess. They look, ask and rule things out.',
        board: {
          title: 'AG 103 · Lesson 7: Reading a sick plant',
          lines: [
            'Describe the symptom first',
            'Where on the plant, and how fast it spreads',
            'Water, light, nutrients, then pests and disease',
            'Check the cheap, easy causes first',
          ],
        },
      },
      { say: 'Describe it plainly: which leaves, what color, which part. "Lower leaves yellow at the edges" tells a lot. "It looks bad" tells nothing.' },
      {
        say: 'Where the symptom shows is a big clue. Some nutrients move from old leaves to new growth when they run short. Others stay put. That sorts the causes.',
        board: {
          title: 'Where it shows: a clue',
          lines: [
            'Old leaves yellow first: nitrogen is short (it moves)',
            'New leaves yellow, veins green: iron is short (it stays)',
            'Whole plant pale and stretched: not enough light',
            'Lower leaves yellow and soft, soil wet: too much water',
            'Wilted, soil dry and crumbly: too little water',
          ],
        },
      },
      { say: "Timing is a clue. A problem that began the week you moved the pot or changed the watering usually came from that change." },
      { say: 'Water is the top cause. Overwatering fills the soil’s pores, the roots lose oxygen, and the plant looks thirsty in a wet pot.' },
      {
        check: {
          ask: 'A houseplant droops, the lower leaves are yellow and the soil is wet and sour-smelling. What should you do first?',
          replies: ['Water it more, since it is drooping', 'Stop watering, check for drainage, and let the soil dry out', 'Add a lot of fertilizer'],
          right: 1,
          why: 'Wet soil with drooping means the roots are short of oxygen, not water. Fertilizer would not fix that and can burn damaged roots.',
        },
      },
      { say: "Spread is a clue too. One sick plant points to its own pot. Every plant in a row at once points to weather, water or soil." },
      { say: 'Test with your finger: push it an inch or two into the soil. Dry and crumbly means water. Cool and damp means wait.' },
      {
        say: 'Next, light. Pale, leggy and leaning toward the window wants more light. Bleached or scorched patches may mean too much.',
        board: {
          title: 'The cheap checks first',
          lines: [
            '1. Soil moisture: finger test, drainage holes',
            '2. Light: how many hours, how bright, any change',
            '3. Temperature: drafts, heaters, cold windows',
            '4. Pests: look under leaves for insects',
            '5. Nutrients: only after the above are ruled out',
          ],
        },
      },
      {
        solve: {
          title: 'Which leaves yellow first?',
          prompt: 'A corn seedling is short of nitrogen. Nitrogen moves from old leaves to new ones. Which leaves turn yellow first: type "old" or "new".',
          answer: 'old',
          hints: [
            'Nitrogen is mobile: the plant moves it to where it is needed most.',
            'The plant takes it from old leaves and sends it to the growing tip.',
          ],
          solution: 'The plant robs its old leaves to feed the new growth, so the older, lower leaves yellow first.',
          after: 'Right. Corn short of nitrogen shows a yellow V on the older leaves, pointing from the tip toward the stem.',
        },
      },
      {
        lab: {
          title: 'Six sick plants',
          at: 0,
          intro: 'Come over to the demonstration table. I have six pots, each with one problem. Use what you know and work down the cheap checks.',
          steps: [
            {
              do: 'Look at pot one: drooping, dry soil that pulls from the pot',
              see: 'Leaves are limp and the soil has shrunk away from the pot edge. After a slow soak, the leaves stand up within the hour.',
            },
            {
              do: 'Look at pot two: pale, tall, leaning stems',
              see: 'The stems are long and thin with small pale leaves, all leaning toward a window across the room.',
            },
            {
              do: 'Look at pot three: yellow lower leaves, green new growth',
              see: 'The oldest leaves are uniformly yellow and some drop off. The top of the plant is small but green. The soil is damp but drains well.',
            },
            {
              do: 'Look at pot four: sticky leaves with tiny insects under them',
              see: 'Through a hand lens you see small green insects clustered on new growth, with sticky residue on the leaves below.',
            },
            {
              do: 'Match pots two and three to their causes',
              ask: 'Which pairing is most likely right for pot two, then pot three?',
              replies: ['Too little light; a nitrogen shortage', 'Too much light; too much water', 'A fungal disease; a pest', 'Cold air; too little water'],
              right: 0,
              why: 'Pale, stretched and leaning is the sign of too little light. Yellow older leaves with green new growth points to a mobile nutrient, nitrogen, running short.',
            },
          ],
          record: 'In your own words: which clue was the most useful for telling one problem from another?',
          after: 'Notice that you never needed a lab test. Looking carefully and ruling things out solved four of six.',
        },
      },
      { say: "Change one thing at a time when you treat it. Fix three things at once and you will never know which one worked." },
      { say: 'If the cheap checks do not settle it, ask for help. Take photos of the whole plant and a close-up to your county extension office.' },
      {
        say: 'Pests and disease come next. Look under the leaves and at the stem, then match what you see to the board.',
        board: {
          title: 'Pest or disease clues',
          lines: [
            'Insects, webbing, sticky residue: a pest',
            'Chewed edges or holes: a chewing pest',
            'Spots with rings, or fuzzy mold: a disease',
            'Whole row hit at once: weather, water or soil first',
            'Take a photo and a sample to extension if unsure',
          ],
        },
      },
      {
        check: {
          ask: 'Only the newest leaves are yellow with green veins, and the soil is fine and moist. Which nutrient is the likely culprit?',
          replies: ['Nitrogen', 'Iron', 'Water', 'Oxygen'],
          right: 1,
          why: 'Iron does not move from old leaves to new, so the shortage shows on new growth, with the veins staying green. It is common in very alkaline soil.',
        },
      },
      {
        solve: {
          title: 'Your turn: weigh the pot',
          prompt: 'A pot weighs 1,300 g just after a good watering and 900 g when it is dry enough to water. Today it weighs 1,000 g. What percent of its usable water is gone?',
          answer: 75,
          unit: '%',
          hints: [
            'Usable water = 1,300 − 900 = 400 g. The water gone so far is 1,300 − 1,000.',
            '300 ÷ 400 = 0.75.',
          ],
          solution: 'Usable water is 1,300 − 900 = 400 g. Gone so far: 1,300 − 1,000 = 300 g. 300 ÷ 400 = 0.75, so 75% is gone.',
          after: 'Growers weigh pots like this to water by need, not by habit. It is a cheap way to avoid overwatering.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how would you work out why a plant has yellow leaves?',
          look: ['where', 'old', 'new', 'water', 'light', 'cheap', 'rule out'],
          model: 'Describe exactly which leaves are yellow. Check the cheap causes first: soil moisture, light and temperature. Old leaves yellow points to nitrogen, new leaves to iron. Rule causes out before adding fertilizer.',
        },
      },
      { pause: PAUSE },
      { say: "Write the symptom, the date and a photo. A sick plant’s history is half the diagnosis, and extension will ask for it." },
      { say: 'To remember today: describe it exactly, notice where it shows, and check water and light before nutrients, pests or disease.' },
    ],
    recap: [
      'Describe a problem by what you see and where: which leaves, what color, how fast. A yellow leaf has many possible causes.',
      'Old leaves yellow first points to a mobile nutrient like nitrogen. New leaves yellow with green veins points to iron.',
      'Drooping with wet soil is often too much water: the roots lack oxygen. Pale and leaning means too little light.',
      'Check cheap causes first: soil moisture, light and temperature. Then pests, then nutrients. Ask extension for help with a sample.',
    ],
    words: [
      { term: 'symptom', means: 'a visible sign of a problem, such as a yellow leaf' },
      { term: 'deficiency', means: 'a shortage of a nutrient the plant needs' },
      { term: 'mobile nutrient', means: 'a nutrient the plant can move from old leaves to new growth, such as nitrogen' },
      { term: 'chlorosis', means: 'yellowing of leaf tissue from a lack of chlorophyll' },
      { term: 'drainage', means: 'how well extra water leaves a pot or soil' },
    ],
    homework: {
      deed: 'Write a plant problem report for one plant at home',
      how: '1. Choose a houseplant or garden plant, or look up photos online if you have none. 2. Photograph it and write down exactly what you see: which leaves, what color, how widespread. 3. Do the finger test on the soil and note your light and temperature. 4. Write the two most likely causes in order and the one cheap thing you would try first. 5. Keep the page. Do not apply fertilizer or sprays just to test a guess.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'ag103-8',
    title: 'Identifying unknown plants step by step',
    minutes: 13,
    goals: [
      'Describe a leaf with the words botanists use',
      'Work through a simple key to narrow down an unknown plant',
      'Say how sure you are and what you would check to be certain',
    ],
    steps: [
      {
        say: 'In lesson 4 you sorted plants by family. Now you meet one you do not know and work out what it is, step by step, the way a field botanist does.',
        board: {
          title: 'AG 103 · Lesson 8: Identifying plants',
          lines: [
            'Look at the whole plant first',
            'Leaf arrangement, shape and edge',
            'Flowers, fruit and the stem',
            'Say how sure you are',
          ],
        },
      },
      { say: "Many weeds are cousins of crops. Knowing a dandelion is a daisy tells you what it shares with lettuce." },
      { say: 'Do not start with a picture search. Start with the plant. Write down what you see, then use a key or a reliable guide to match it.' },
      {
        say: 'First, how the leaves are arranged on the stem. Look at one node, the spot where leaves attach. This single clue rules out a lot.',
        board: {
          title: 'Leaf arrangement',
          lines: [
            'Alternate: one leaf at each node, staggered up the stem',
            'Opposite: two leaves at each node, facing each other',
            'Whorled: three or more leaves around one node',
            'Basal: all leaves from the base. A dandelion rosette.',
            'Maples and mints are opposite. Oaks are alternate.',
          ],
        },
      },
      {
        say: 'Next, the blade. Is it one piece, called simple, or split into leaflets? A pea leaf is compound. A maple leaf is simple, even if it is deeply lobed.',
        board: {
          title: 'The leaf blade',
          lines: [
            'Simple: one blade. Compound: several leaflets on one leaf',
            'Look for a bud at the base of the stalk: that marks one leaf',
            'Edge: smooth, toothed or lobed',
            'Veins: parallel (monocot) or netted (dicot)',
            'Stem: round or square, hairy or smooth',
          ],
        },
      },
      {
        check: {
          ask: 'A leaf has five leaflets spreading from one point on a stalk, and the stalk attaches at a node with a bud at its base. Is the leaf simple or compound?',
          replies: ['Simple, since it is one stalk', 'Compound, since the blade is divided into leaflets', 'Neither, it is a flower'],
          right: 1,
          why: 'A blade divided into separate leaflets is compound. The bud sits where the whole leaf joins the stem, not at the base of each leaflet.',
        },
      },
      { say: "Take photos from three views: the whole plant, one leaf, and the flower. A good photo lets an expert help you later." },
      { say: 'Stems give clues too. Mints and some of their relatives have square stems. Grasses have round, jointed ones. Run your fingers over it.' },
      {
        say: 'Then flowers or fruit if you can find them. Count petals and note color and shape. Many plants are named for certain only by flowers.',
        board: {
          title: 'A simple field key',
          lines: [
            '1. Parallel veins, jointed stem? Likely a grass.',
            '2. Pods, leaflets, root nodules? Likely a legume.',
            '3. Four petals in a cross? Likely a mustard.',
            '4. Head of many tiny flowers? Likely a daisy.',
            '5. Square stem, opposite leaves? Likely a mint.',
          ],
        },
      },
      {
        lab: {
          title: 'Naming three mystery plants',
          at: 0,
          intro: 'Come over to the demonstration table. I pressed three plants from a roadside and left the labels off. Use the key to narrow each one down.',
          steps: [
            {
              do: 'Examine plant one: narrow blades, jointed hollow stem',
              see: 'The leaves are long and narrow with parallel veins and a sheath wrapping the stem. A seed head grows at the top. The roots are a fine mat.',
            },
            {
              do: 'Examine plant two: square stem, opposite leaves',
              see: 'You roll the stem between your fingers and feel four edges. Pairs of toothed leaves face each other, and the crushed leaf smells minty.',
            },
            {
              do: 'Examine plant three: a rosette with a yellow head',
              see: 'All the leaves come from the base. The yellow flower is a head of many tiny flowers. Broken, the stalk oozes a milky sap.',
            },
            {
              do: 'Name the families',
              ask: 'Match plants one, two and three to their families.',
              replies: ['Grass, mint, daisy', 'Mint, grass, daisy', 'Grass, daisy, mint', 'Legume, mint, grass'],
              right: 0,
              why: 'Parallel veins and a jointed stem make a grass. Square stem, opposite leaves and a minty smell make a mint. A head of many tiny flowers over a rosette makes a daisy, here a dandelion.',
            },
          ],
          record: 'In your own words: which clue narrowed each plant down the most?',
          after: 'Notice that you named families, not species. That is the honest limit of a simple key, and it is still useful.',
        },
      },
      { say: "Use a field guide or plant list for your own region. Fewer plants grow near you than in the whole world, so the choices are fewer." },
      { say: 'Honesty matters. Say how sure you are. "Likely a grass, species unknown" is a real answer. A confident wrong name can mislead someone.' },
      { say: 'Some wild plants are poisonous and look like edible ones. Never taste a plant you cannot name for certain, and never trust an app alone.' },
      {
        check: {
          ask: 'An app names a wild plant you found as a harmless edible. You are not sure. What should you do before eating any of it?',
          replies: ['Eat a small piece to test it', 'Check with an expert or a good local guide, and do not eat it until sure', 'Cook it, which makes anything safe'],
          right: 1,
          why: 'Apps make mistakes, and some poisonous plants look like edible ones. Confirm with a local expert or a trusted guide. Cooking does not make every plant safe.',
        },
      },
      {
        solve: {
          title: 'A weed survey',
          prompt: 'You count 40 weeds in a garden bed: 14 grasses, 10 legumes, 8 daisies and the rest mustards. What percent of the weeds are daisies?',
          answer: 20,
          unit: '%',
          hints: [
            'Percent = the part ÷ the whole × 100.',
            '8 ÷ 40 = 0.20.',
          ],
          solution: '8 daisies out of 40 weeds is 8 ÷ 40 = 0.20, or 20%. (The mustards are 40 − 14 − 10 − 8 = 8 as well.)',
          after: 'Groups like this tell a grower which weeds to plan for. A survey is just careful counting.',
        },
      },
      {
        note: {
          prompt: 'Pick a plant near you and describe it in six lines: arrangement, blade, edge, veins, stem and one more clue. Then write how sure you are.',
          example: 'Alternate leaves, simple blade, toothed edge, netted veins, round hairy stem, small white flowers. Fairly sure it is a daisy, not certain.',
        },
      },
      { pause: PAUSE },
      { say: "Keep the key as a habit: the same questions, in the same order, every time. Experts do exactly this." },
      { say: 'To remember today: look at arrangement, blade, stem and flowers, narrow it down with a key, and always say how sure you are.' },
    ],
    recap: [
      'Start with the plant itself: leaf arrangement (alternate, opposite, whorled, basal), then whether the blade is simple or compound.',
      'Edge, veins and stem add clues. Netted veins mean a dicot, parallel veins a monocot, and a square stem points to a mint.',
      'A simple key usually gets you to a family. Flowers or fruit are often needed to reach the species.',
      'State how sure you are. Never eat a wild plant you cannot name with certainty, and do not trust an app alone.',
    ],
    words: [
      { term: 'node', means: 'the spot on a stem where a leaf or leaves attach' },
      { term: 'simple leaf', means: 'a leaf with one undivided blade' },
      { term: 'compound leaf', means: 'a leaf divided into separate leaflets' },
      { term: 'opposite', means: 'leaves that grow in pairs facing each other at a node' },
      { term: 'alternate', means: 'leaves that grow one at a node, staggered up the stem' },
      { term: 'key', means: 'a step-by-step guide that narrows down what an unknown plant is' },
    ],
    homework: {
      deed: 'Describe and identify three plants near you with a key',
      how: '1. Walk around your yard, a park or a sidewalk and pick three different plants. Do not pick rare or protected ones, and take photos instead of picking where in doubt. 2. For each, write the leaf arrangement, simple or compound, edge, veins, stem and any flower. 3. Use the five-step key from this lesson to name a likely family for each. 4. Write how sure you are for each. 5. Keep the page. Do not eat or taste anything you found.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'ag103-9',
    title: 'The greenhouse order: planning a crop of seedlings',
    minutes: 13,
    goals: [
      'Work back from a delivery date to a sowing date',
      'Work out how many trays to sow to fill an order',
      'Write a short production plan and a status note for a manager',
    ],
    steps: [
      {
        say: 'Unit three is the job itself. Today you are a grower at a plant nursery. The manager walks in with an order, and you have to turn it into a plan.',
        board: {
          title: 'AG 103 · Lesson 9: The greenhouse order',
          lines: [
            'The case: 500 tomato plants for May 20',
            'Work back from the date to the sowing day',
            'Seed more than you need: germination is not 100%',
            'Tell the manager the plan in a short note',
          ],
        },
      },
      { say: 'The request: "I promised a landscaper 500 tomato transplants for May 20. Can we do it, and when do you start?" Answer with a date.' },
      { say: 'Growers plan backward. A tomato transplant needs about six to eight weeks from sowing. Check the seed catalog for your variety.' },
      {
        say: 'Count back from the delivery date. Seven weeks is 49 days, so sowing about April 1 fits a May 20 delivery.',
        board: {
          title: 'Working backward',
          lines: [
            'Delivery: May 20. Time to grow: about 7 weeks (49 days)',
            'Sow about April 1. Add a few days of slack for a bad week',
            'Germination: tomato seed likes about 75 to 80°F',
            'Hardening off: 7 to 10 days of gradual outdoor exposure',
            'Local frost dates vary: check your county extension',
          ],
        },
      },
      { say: 'Hardening off gets seedlings used to sun, wind and cool nights over a week or so. Skip it and a soft plant can scorch on day one.' },
      {
        check: {
          ask: 'A grower sows tomatoes on May 1 for a May 20 delivery. What is the problem?',
          replies: ['Tomatoes need no time to grow', 'Only about three weeks is far too little for a transplant-sized plant', 'May is too warm for seeds'],
          right: 1,
          why: 'Tomato seedlings need roughly six to eight weeks. Three weeks gives tiny plants that no customer would buy. Counting backward from the delivery date catches this.',
        },
      },
      { say: "Notice what the manager really needs: a yes or no, a date and a risk. Everything else is detail for later." },
      { say: 'Now the quantity. Not every seed sprouts and not every seedling makes a good plant. You must sow more cells than the number you promise.' },
      {
        solve: {
          title: 'How many trays to sow',
          prompt: 'You need 500 tomato plants. Germination for this lot is 85%, and you sow one seed per cell. A tray has 72 cells. How many whole trays should you sow? Round up.',
          answer: 9,
          unit: 'trays',
          hints: [
            'Cells to sow = plants needed ÷ germination: 500 ÷ 0.85.',
            '500 ÷ 0.85 is about 589 cells. Divide by 72 and round up.',
          ],
          solution: '500 ÷ 0.85 = 588.2, so about 589 cells. 589 ÷ 72 = 8.2, which rounds up to 9 trays (648 cells).',
          after: 'Nine trays is a little over, and that is fine. The extra covers weak seedlings you will cull.',
        },
      },
      {
        say: 'Keep records as you go. A nursery uses a spreadsheet, Excel or Google Sheets, with one row per crop lot.',
        board: {
          title: 'A production sheet',
          lines: [
            'One row per crop lot: variety, sow date, trays',
            'Germination count and the date you took it',
            'Bench temperature, morning and evening',
            'Notes: problems, culls, changes you made',
            'Delivery date and who it is for',
          ],
        },
      },
      {
        lab: {
          title: 'Reading a production sheet',
          at: 2,
          intro: 'Come over to the seed trays. Zuri keeps a production sheet for a spring crop. Let us read it the way a nursery manager would.',
          steps: [
            {
              do: 'Read row one: tomato, sown Apr 1, 9 trays',
              see: 'Notes say 82% of cells emerged by day 7, under heat mats at 78°F. Two trays are marked "uneven."',
            },
            {
              do: 'Read row two: pepper, sown Mar 18, 6 trays',
              see: 'Emergence is slow and spotty at 60°F in the first week. Zuri wrote "moved to heat mat on day 8."',
            },
            {
              do: 'Check the thermometer log',
              see: 'Bench temperatures are near 78°F on the heat mats and 62°F on the bare shelf. Both are written down twice a day.',
            },
            {
              do: 'Find the problem',
              ask: 'Why did the peppers come up slowly and unevenly at first?',
              replies: ['Too much light', 'The seed trays were too cool to germinate well', 'Peppers need no warmth'],
              right: 1,
              why: 'Peppers want warmth to germinate, around 75 to 85°F. At 60°F they sit and sprout unevenly. The temperature log shows the cause.',
            },
          ],
          record: 'In your own words: what three things would you put in a production sheet, and why?',
          after: 'A sheet like this lets a manager see trouble on day eight, not day twenty.',
        },
      },
      { say: "Heat mats under the trays and a thermometer on the bench keep germination even. They are cheap tools with a big effect on the stand." },
      { say: 'Safety counts in a nursery. Wash hands after handling seed and potting mix, read every label, and never promise what plants cannot do.' },
      {
        check: {
          ask: 'Zuri finds that only 70% of a seed lot sprouts. The order needs 500 plants. What is the right response?',
          replies: ['Sow the same number of trays and hope for the best', 'Recalculate with 70%, sow more trays, and tell the manager', 'Cancel the order without telling anyone'],
          right: 1,
          why: 'Recalculate: 500 ÷ 0.70 is about 715 cells, so 10 trays. A grower adjusts the plan and tells the manager early. Silence is the worst choice.',
        },
      },
      {
        say: 'Finally, tell someone. Managers want the facts in a few lines: what you will deliver, when, and the risks. Here is a model note.',
        board: {
          title: 'A short status note',
          lines: [
            'Order: 500 tomato transplants, due May 20',
            'Plan: sow 9 trays Apr 1, harden off from May 10',
            'Risk: seed germinates 85%; I have 1 extra tray',
            'Need from you: confirm the delivery truck for May 20',
            'Next update: Apr 10, after emergence counts',
          ],
        },
      },
      {
        note: {
          prompt: 'Write a three-line status note to a manager for an order of 300 lettuce plants due in 5 weeks. Give the plan, one risk and what you need.',
          example: 'Plan: sow 5 trays in 4 days. Risk: cold nights may slow it. Need: a heated bench slot.',
        },
      },
      { pause: PAUSE },
      { say: 'To remember today: plan backward from the date, sow more than you need, keep a sheet, and tell the manager early.' },
    ],
    recap: [
      'Plan backward: delivery date minus the weeks the crop needs. Tomatoes take about six to eight weeks from sowing to transplant.',
      'Cells to sow = plants needed ÷ germination. 500 plants at 85% means about 589 cells, or 9 trays of 72.',
      'Keep a production sheet in a spreadsheet: variety, sow date, trays, germination, temperature and notes.',
      'Harden seedlings off for 7 to 10 days. Tell the manager the plan, the risk and what you need, early and briefly.',
    ],
    words: [
      { term: 'transplant', means: 'a young plant started in a tray or pot, ready to be moved into the garden or field' },
      { term: 'hardening off', means: 'getting seedlings used to outdoor sun, wind and cooler nights before planting out' },
      { term: 'cell tray', means: 'a seed tray with many small separate cells, one plant to a cell' },
      { term: 'emergence', means: 'the seedlings’ first appearance above the soil' },
      { term: 'production sheet', means: 'a spreadsheet record of each crop lot, with dates, counts and notes' },
    ],
    homework: {
      deed: 'Write a seedling schedule in a spreadsheet',
      how: '1. Choose a crop you could start from seed, such as tomato, pepper, lettuce or marigold. 2. Look up the weeks from sowing to transplant on its seed packet or a seed catalog, and your area’s last spring frost date from your county extension. 3. In a spreadsheet, make columns for task, date and notes. 4. Work backward and list sowing, thinning, hardening off and planting out. 5. Add how many seeds you would sow for 12 plants at 80% germination. Save it as a file.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'ag103-10',
    title: 'The customer’s sick tomato: asking, advising, referring',
    minutes: 13,
    goals: [
      'Ask a customer the questions that narrow down a plant problem',
      'Explain a common problem like blossom end rot in plain words',
      'Know when to refer a problem to extension and how to reply in writing',
    ],
    steps: [
      {
        say: 'Today you work the counter at a garden center. A customer comes in with a bag of tomatoes and a worried face. Your job is to help without guessing.',
        board: {
          title: 'AG 103 · Lesson 10: The customer’s sick tomato',
          lines: [
            'The case: dark sunken spots on the bottom of tomatoes',
            'Ask questions before you advise',
            'Explain the cause in plain words',
            'Refer what you cannot settle, in writing',
          ],
        },
      },
      { say: 'The customer says: "My tomatoes get a dark, leathery patch on the bottom. Is it a disease? Should I spray something?" Do not answer yet. Ask first.' },
      {
        say: 'Good questions are cheap and quick. You are looking for what changed and what is affecting only some plants. Write the answers down as you go.',
        board: {
          title: 'Questions to ask',
          lines: [
            'What plant, and what variety if known?',
            'Where is the spot: on the fruit, the leaf, the stem?',
            'How long has it been going on, and is it spreading?',
            'Pot or ground? How and when do you water?',
            'Any new fertilizer, spray or weather change?',
          ],
        },
      },
      { say: 'The customer answers: young green fruit, dark sunken spot at the blossom end, tomatoes in big pots, watering is sometimes skipped, then heavy.' },
      { say: 'That pattern is blossom end rot. It is a calcium problem inside the fruit, but usually not because the soil lacks calcium. The cause is uneven water.' },
      {
        say: 'Calcium travels in the water the roots take up. When watering swings from dry to soaked, too little reaches the growing fruit.',
        board: {
          title: 'Blossom end rot',
          lines: [
            'Dark, sunken, leathery patch at the fruit’s bottom end',
            'Not a germ: it does not spread from fruit to fruit',
            'Cause: uneven watering limits calcium getting to the fruit',
            'Fix: steady moisture, mulch, and a soil test before adding lime',
            'Damaged fruit will not heal. Pick it off; new fruit can be fine',
          ],
        },
      },
      {
        check: {
          ask: 'A customer wants a fungicide spray for blossom end rot. What is the best answer?',
          replies: ['Sell the strongest spray, since fungus is the cause', 'Explain it is about watering and calcium, not fungus; advise steady water and mulch', 'Tell them to pull out the plant'],
          right: 1,
          why: 'Blossom end rot is not caused by a germ, so a fungicide will not help. Steady watering fixes it. Selling an unneeded spray is poor service.',
        },
      },
      { say: "Never guess in a way that could cost the customer money. A wrong spray costs them twice: the product and the lost time." },
      { say: 'Be honest about what you do not know. "I think it is X, here is how to be sure" beats a confident wrong answer.' },
      {
        solve: {
          title: 'How much water for a bed',
          prompt: 'A 4 ft by 8 ft raised bed needs 1 inch of water a week. One cubic foot holds 7.48 gallons. About how many gallons is 1 inch over the bed? (Hint: 1 inch is 1/12 foot.)',
          answer: 20,
          unit: 'gallons',
          tolerance: 0.5,
          hints: [
            'Area = 4 × 8 = 32 square feet. Volume = area × 1/12 foot.',
            '32 ÷ 12 = 2.67 cubic feet. Multiply by 7.48 gallons per cubic foot.',
          ],
          solution: 'Volume = 32 sq ft × 1/12 ft = 2.67 cubic feet. 2.67 × 7.48 = about 20 gallons for the week.',
          after: 'Now you can tell a customer a real number: about 20 gallons a week for that bed, split over a few waterings.',
        },
      },
      {
        lab: {
          title: 'The counter interview',
          at: 0,
          intro: 'Come over to the demonstration table. I will play the customer with a sick plant. You ask the questions and decide what to say.',
          steps: [
            {
              do: 'Ask what the plant is and where the problem is',
              see: 'A pepper plant with curled, puckered new leaves and some sticky shine on the leaves below them.',
            },
            {
              do: 'Ask what the customer has already done',
              see: 'They sprayed a homemade soap mix twice last week and the stickiness is still there.',
            },
            {
              do: 'Look closely at the underside of a new leaf',
              see: 'Under the hand lens you find a cluster of small soft insects. These are aphids, and the sticky shine is their sugary waste.',
            },
            {
              do: 'Choose the most useful reply',
              ask: 'What is the best next step for the customer?',
              replies: ['A strong systemic pesticide right away', 'Confirm aphids, rinse them off with water, recheck, and read any label before spraying', 'Do nothing, aphids are harmless'],
              right: 1,
              why: 'Start with the gentle options: knock them off with water, check often, and bring in a label-approved product only if needed. The label is the law and sets how to use it safely.',
            },
          ],
          record: 'In your own words: which question gave you the most useful clue, and why?',
          after: 'Notice you named the problem from a look and two questions, not from a catalog of sprays.',
        },
      },
      { say: "A good counter answer has three parts: what it is, what to try first, and how to tell it worked. Keep to that shape." },
      { say: 'Some problems are beyond the counter. If you cannot tell, or a big planting is at stake, refer the customer to the county extension office.' },
      { say: 'Extension offices belong to state universities. They give plant advice and soil tests cheaply, and many run a plant clinic.' },
      {
        check: {
          ask: 'Several tomato plants have yellow leaves with brown rings, and you cannot tell what it is. What is the best move?',
          replies: ['Invent an answer so the customer leaves happy', 'Take photos, bag a sample if allowed, and refer the customer to extension', 'Tell them it is probably nothing and to come back in a year'],
          right: 1,
          why: 'An honest referral with photos and a sample serves the customer better than a bluff. Extension has labs and local knowledge you do not.',
        },
      },
      {
        say: 'Last step: put it in writing. A short follow-up email keeps a record and helps the customer remember. Keep it plain and kind.',
        board: {
          title: 'A follow-up message',
          lines: [
            'Thanks for coming in with your tomatoes today',
            'It looks like blossom end rot, not a disease',
            'Water deeply a few times a week and add mulch',
            'Pick off the damaged fruit; new fruit should be fine',
            'If it continues, your county extension office can help',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words: how would you explain blossom end rot to a customer, and what would you tell them to do?',
          look: ['calcium', 'water', 'uneven', 'mulch', 'not a disease', 'fungicide'],
          model: 'It is not a germ. When watering swings from dry to wet, the fruit does not get enough calcium. Water steadily, add mulch, and pick off the bad fruit. A fungicide will not help.',
        },
      },
      { pause: PAUSE },
      { say: 'To remember today: ask before advising, say what you know and what you do not, refer the hard cases, and follow up in plain writing.' },
    ],
    recap: [
      'Ask first: what plant, where is the symptom, how long, how it is watered, and what changed.',
      'Blossom end rot is a dark sunken patch at the fruit’s bottom end. It comes from uneven watering, not a germ, so a fungicide will not help.',
      'One inch of water on a 4 ft by 8 ft bed is about 20 gallons. A number helps a customer more than "water more."',
      'Be honest about what you do not know. Refer the hard cases, with photos, to your county extension office, and follow up in writing.',
    ],
    words: [
      { term: 'blossom end rot', means: 'a dark, sunken patch at the bottom end of a fruit, from uneven watering limiting calcium' },
      { term: 'extension office', means: 'a local office of a state university that gives free or low-cost farm and garden advice' },
      { term: 'mulch', means: 'a layer of straw, bark or leaves on the soil that holds in moisture' },
      { term: 'aphid', means: 'a small soft insect that sucks plant sap and leaves a sticky residue' },
      { term: 'pesticide label', means: 'the legally binding directions printed on a pesticide product' },
    ],
    homework: {
      deed: 'Interview someone about a plant and write them a reply',
      how: '1. Ask a friend, relative or neighbor who grows anything to tell you about a plant problem, or find a photo of one in a garden forum. 2. Ask five questions from the board and write the answers. 3. Name the most likely cause and how sure you are. 4. Write a short follow-up message like the one in the lesson: what it looks like, what to try, and when to go to extension. 5. Keep the notes and the message. Do not recommend any spray without reading its label.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'ag103-11',
    title: 'Scouting a field: stand counts and the grower’s report',
    minutes: 13,
    goals: [
      'Walk a field in a pattern and take samples that do not mislead',
      'Work out plants per acre from a stand count',
      'Write a short scouting report a grower can act on',
    ],
    steps: [
      {
        say: 'Today you are a crop scout, paid by a grower to walk the fields. A scout counts, looks and reports. The case: corn, two weeks after planting.',
        board: {
          title: 'AG 103 · Lesson 11: Scouting a field',
          lines: [
            'The case: a corn field, is the stand good?',
            'Sample in several places, not just the edge',
            'Count plants and convert to plants per acre',
            'Report what you saw and what to do next',
          ],
        },
      },
      { say: 'The grower phones: "I planted corn two weeks ago. Some patches look thin. Can you check it?" Your answer is a number, not an opinion.' },
      {
        say: 'First, how you walk. The edge of a field is not the field. Walk a W or zigzag across it and stop at five or more spots that are spread out.',
        board: {
          title: 'Scouting basics',
          lines: [
            'Walk a W pattern across the whole field',
            'Stop at 5 or more spots, away from the edges',
            'Write the field name, date and weather',
            'Photograph problems with something for scale',
            'Ask permission, and stay clear of machinery',
          ],
        },
      },
      { say: "A phone with a camera and a notes app is a scout’s main tool. Many also carry a clipboard, a tape measure and flags to mark spots." },
      { say: 'Safety first. Ask permission before you enter and tell someone where you are. Avoid fields recently sprayed until the label’s wait is over.' },
      {
        say: 'Now count. Corn is often in rows 30 inches apart. A row 17 feet 5 inches long is almost exactly 1/1000 of an acre. Count that length.',
        board: {
          title: 'The stand count',
          lines: [
            '30-inch rows: 17 ft 5 in of row = 1/1000 acre',
            'Count every plant in that length of row',
            'Multiply the count by 1,000: plants per acre',
            'Do it at five or more spots and average',
            'Compare with the target for your seed and area',
          ],
        },
      },
      {
        check: {
          ask: 'A scout counts 34 corn plants in 17 ft 5 in of a 30-inch row. About how many plants per acre is that?',
          replies: ['340', '3,400', '34,000', '340,000'],
          right: 2,
          why: 'That length of row is 1/1000 of an acre, so multiply the count by 1,000: 34 × 1,000 = 34,000 plants per acre.',
        },
      },
      { say: 'Corn targets are often in the low to mid 30,000s per acre, but varieties differ. Your seed company and extension give your figure.' },
      {
        solve: {
          title: 'Average stand count',
          prompt: 'A scout counts plants in 1/1000 acre at five sites: 32, 33, 35, 30 and 34. What is the average stand in plants per acre?',
          answer: 32800,
          unit: 'plants per acre',
          hints: [
            'Add the five counts and divide by 5 to get the mean count.',
            '32 + 33 + 35 + 30 + 34 = 164. 164 ÷ 5 = 32.8. Then multiply by 1,000.',
          ],
          solution: 'The counts add to 164. The mean is 164 ÷ 5 = 32.8 plants per 1/1000 acre. Multiplied by 1,000, that is 32,800 plants per acre.',
          after: 'One site alone can mislead. A site count of 30 and one of 35 are 5,000 plants apart, which is why you average.',
        },
      },
      { say: 'Next, growth stage. Corn is staged by counting leaves with a visible collar, the pale band where the blade meets the stalk. Six collars is V6.' },
      {
        lab: {
          title: 'Digging a corn plant',
          at: 1,
          intro: 'Come over to the soil pit. Bram dug up three seedlings from a corn field this morning. A scout reads the roots and the stage, not just the leaves.',
          steps: [
            {
              do: 'Count the collars on the first seedling',
              see: 'You find three leaves with a visible collar and a fourth still wrapped. Bram calls it V3.',
            },
            {
              do: 'Slice the stalk base lengthwise',
              see: 'The growing point is still below the soil surface, in a pale white zone near the base. Bram says that is normal at this stage.',
            },
            {
              do: 'Wash the roots and look at the second seedling',
              see: 'The roots are short and bent sideways, with a hard layer just below the surface where they turn.',
            },
            {
              do: 'Judge the problem',
              ask: 'What is the most likely reason the roots turned sideways?',
              replies: ['A compacted layer they could not push through', 'Too much light', 'The seed was too big'],
              right: 0,
              why: 'Roots that turn at a hard layer point to compaction. It is a problem for water and nutrients later. A scout records it and tells the grower.',
            },
          ],
          record: 'In your own words: what did you learn from the roots that the leaves did not show?',
          after: 'Remember AG 102. Compaction is a soil problem, but you only see it from a plant when you dig.',
        },
      },
      {
        check: {
          ask: 'Four of your five count sites have 33,000 plants per acre and one has 12,000 in a low wet corner. What should the report say?',
          replies: ['Average the five and say the field is thin', 'Report the good stand and name the low corner as a separate problem area', 'Ignore the low corner'],
          right: 1,
          why: 'One bad spot is a local problem such as drainage. Report the field stand and flag the corner with its cause and size. Averaging it in hides both facts.',
        },
      },
      { say: "Come back to the same spots next week. Change over time tells more than one visit, like a growth log for a whole field." },
      { say: "Do not guess at causes you cannot see. Write \"cause not confirmed\" and say what you would check next." },
      { say: 'Now the report. A grower is busy. Put the answer first, the numbers second, and what to do third. Keep it to a few lines and keep it honest.' },
      {
        say: 'Write photos and numbers into a simple form or sheet as you go, so your report is built from notes, not memory.',
        board: {
          title: 'A scouting report',
          lines: [
            'Field: North 40. Corn, planted Apr 28, stage V3',
            'Stand: 32,800 plants/acre (5 sites, range 30–35k)',
            'Problem: low wet corner, about 2 acres, ~12,000/acre',
            'Likely cause: poor drainage; check tile outlet',
            'Next: re-scout in 7 days and check for insects',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words: how do you turn a stand count into plants per acre, and why do you count in more than one place?',
          look: ['row', '1,000', 'acre', 'average', 'sites', 'edge'],
          model: 'Count the plants in a length of row that is 1/1000 acre, such as 17 ft 5 in of a 30-inch row, then multiply by 1,000. Count at several spots across the field and average, because one place can mislead.',
        },
      },
      { pause: PAUSE },
      { say: 'To remember today: sample across the field, count and convert to plants per acre, flag problems separately, and report answer first.' },
    ],
    recap: [
      'Walk a W pattern and stop at five or more spots away from the edges. Write the field, date and weather.',
      'In 30-inch rows, 17 ft 5 in of row is 1/1000 acre: multiply the plant count by 1,000 for plants per acre, and average several sites.',
      'Corn is staged by leaves with a visible collar: six collars is V6. Dig plants to read roots and look for compaction.',
      'Put the answer first in a report: the field, the stand, any problem area and its likely cause, and the next step.',
    ],
    words: [
      { term: 'scouting', means: 'walking a field on a plan to count plants and look for problems' },
      { term: 'stand', means: 'the plants that emerged and survive in a field, counted per acre' },
      { term: 'plants per acre', means: 'the number of plants growing on one acre, found from a count in a small length of row' },
      { term: 'growth stage', means: 'a plant’s step along its life, such as V3 for corn with three collared leaves' },
      { term: 'compaction', means: 'soil pressed so tight that roots, air and water cannot move through it well' },
    ],
    homework: {
      deed: 'Take a plant count in three spots and write a mini report',
      how: '1. Make a one-foot square frame from cardboard or sticks. 2. Choose a lawn, garden bed, planter or any patch of plants you may count. 3. Put the frame down at three spread-out spots and count the plants in each, noting what kind. 4. Work out the average per square foot and multiply by 9 for the number per square yard. 5. Write a five-line report: where, when, counts, average and one thing you noticed. Photograph the frame at each spot.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'ag103-12',
    title: 'Reading a seed label and advising a buyer',
    minutes: 13,
    goals: [
      'Read the parts of a seed tag and what each one tells you',
      'Compare two seed lots by pure live seed and cost',
      'Write a short recommendation for a buyer and explain treated seed safely',
    ],
    steps: [
      {
        say: 'Today you work at a farm and garden store. A customer wants cover crop seed and asks which bag is the better deal. The label has the answer.',
        board: {
          title: 'AG 103 · Lesson 12: Reading a seed label',
          lines: [
            'The case: two bags of cover crop seed',
            'What the tag tells you',
            'Pure live seed: what you really get',
            'Treated seed and safety',
          ],
        },
      },
      { say: 'Seed sold in the U.S. must carry a tag with set facts, and the rules are enforced by your state’s seed laws. Do not buy seed with no tag.' },
      {
        say: 'Here is what a tag tells you. Read it the way you read a nutrition label. The numbers matter more than the picture on the bag.',
        board: {
          title: 'What a seed tag shows',
          lines: [
            'Kind and variety, and the lot number',
            'Pure seed %: the share that is the crop you wanted',
            'Germination %, and the date it was tested',
            'Weed seed and other crop seed %, noxious weeds listed',
            'Inert matter: chaff, dirt and broken seed',
          ],
        },
      },
      { say: "A tag also names the variety. Two bags of one crop can differ in yield, cold hardiness or disease resistance, so the name matters." },
      { say: 'Check the test date. Germination drops as seed ages, and many states require a fresh test within a set number of months. Check your state’s rule.' },
      {
        say: 'Noxious weeds matter. Some weed seeds are legally banned in a state. A few in a bag can start a problem that takes years to fix.',
        board: {
          title: 'Purity and weeds',
          lines: [
            'Pure seed: 98% means 2% is something else',
            'Look at the weed seed line before the price',
            'Noxious weed seed is restricted by state law',
            'Lower purity means you pay for dirt',
            'Ask the seller for the full tag if it is not printed',
          ],
        },
      },
      {
        check: {
          ask: 'A bag says 90% pure seed, 80% germination. Which is true of 100 pounds of it?',
          replies: ['Every pound is crop seed that will sprout', 'About 10 pounds is not the crop, and only about 80% of the seed will sprout', 'Only 80 pounds is crop seed and none of it sprouts'],
          right: 1,
          why: 'Purity says 10% is chaff, weeds or other seed. Germination says 80% of the pure seed will sprout. Both numbers cut what you really get.',
        },
      },
      {
        say: 'To compare bags fairly, combine them into one number: pure live seed, or PLS. Multiply purity by germination as decimals.',
        board: {
          title: 'Pure live seed (PLS)',
          lines: [
            'PLS % = purity % × germination % ÷ 100',
            '98% pure × 90% germination: 88.2% PLS',
            'Bulk pounds needed = PLS pounds wanted ÷ PLS as a decimal',
            'Cost per PLS pound = price per pound ÷ PLS decimal',
            'Compare bags by cost per PLS pound, not sticker price',
          ],
        },
      },
      {
        solve: {
          title: 'Bulk pounds to buy',
          prompt: 'You need 20 pounds of pure live seed per acre. The bag is 98% pure and 90% germination, so PLS is 0.882. How many pounds of bulk seed should you sow per acre?',
          answer: 22.7,
          tolerance: 0.2,
          unit: 'pounds',
          hints: [
            'Bulk pounds = 20 ÷ 0.882.',
            'About 22.68 pounds.',
          ],
          solution: '20 ÷ 0.882 = 22.68, about 22.7 pounds of bulk seed per acre. At only 20 pounds you would be short.',
          after: 'Seed companies and extension list rates in PLS for this reason. A bag’s weight is not its live seed.',
        },
      },
      {
        solve: {
          title: 'Which bag is the better deal',
          prompt: 'Bag A is $1.60 a pound, 96% pure, 85% germination. Bag B is $1.90 a pound, 99% pure, 95% germination. What is bag A’s cost per PLS pound? (Dollars, to the cent.)',
          answer: 1.96,
          tolerance: 0.02,
          unit: 'dollars',
          hints: [
            'PLS for A = 0.96 × 0.85 = 0.816.',
            'Cost per PLS pound = 1.60 ÷ 0.816.',
          ],
          solution: 'A’s PLS is 0.96 × 0.85 = 0.816. $1.60 ÷ 0.816 = $1.96 per PLS pound. B is 0.99 × 0.95 = 0.9405, so $1.90 ÷ 0.9405 = $2.02. A is slightly cheaper per live seed.',
          after: 'The higher-priced bag is not always the better one, and the cheaper bag may carry more weeds. Look at both numbers and the weed line.',
        },
      },
      {
        lab: {
          title: 'Reading three seed tags',
          at: 0,
          intro: 'Come over to the demonstration table. I have laid out three seed tags from a cover crop. Read them the way a buyer should.',
          steps: [
            {
              do: 'Read tag one',
              see: '97% pure seed, 92% germination, tested 3 months ago. Weed seed 0.1%, no noxious weeds listed.',
            },
            {
              do: 'Read tag two',
              see: '90% pure seed, 85% germination, tested 14 months ago. Weed seed 1.5%, with one noxious weed named.',
            },
            {
              do: 'Read tag three',
              see: '99% pure seed, 80% germination, tested 2 months ago. Weed seed 0.0%, no noxious weeds listed. The price is the highest.',
            },
            {
              do: 'Pick for a customer who wants a clean field',
              ask: 'Which tag is the safest choice, and why?',
              replies: ['Tag two, since the test is old', 'Tag one: high purity, strong germination, a recent test and no noxious weeds', 'Tag three, since price shows quality'],
              right: 1,
              why: 'Tag one has high purity and germination, a fresh test and no noxious weeds. Tag two carries a noxious weed and an old test. Price alone does not show quality.',
            },
          ],
          record: 'In your own words: which line on a tag would stop you from buying a bag, and why?',
          after: 'You just did a buyer’s job. A tag read well can save a farm from a weed problem.',
        },
      },
      { say: "Price per bag is a trap. A bag can be cheap because it holds more chaff, more weeds or older seed. Ask what you are really buying." },
      { say: 'Last, treated seed. Many farm seeds carry a fungicide or insecticide coat and a bright dye, pink or blue, so nobody mistakes them for food.' },
      {
        say: 'Treated seed is never for food or feed. Wear gloves, keep it from children, pets and water, and clean up spills as the tag directs.',
        board: {
          title: 'Treated seed safety',
          lines: [
            'Dyed seed is treated: never feed it or eat it',
            'Wear gloves and wash hands after handling',
            'Sweep up spills and follow the tag for disposal',
            'Store it apart from feed and food',
            'The label is the law: read it before you use it',
          ],
        },
      },
      {
        check: {
          ask: 'A farmer has a few pounds of pink treated seed left over. What should he do with it?',
          replies: ['Mix it into chicken feed so it is not wasted', 'Store it labeled and apart from feed, and follow the tag’s disposal directions', 'Pour it down a drain'],
          right: 1,
          why: 'Treated seed must never be fed or eaten and must not reach water. Store it labeled and apart and follow the disposal directions on the tag.',
        },
      },
      {
        note: {
          prompt: 'Write a three-sentence recommendation to a buyer choosing between two bags. Name the bag, the PLS cost and one safety or weed note.',
          example: 'I recommend Bag A at $1.96 per PLS pound. It has a recent test and no noxious weeds listed. Sow 22.7 pounds per acre.',
        },
      },
      { pause: PAUSE },
      { say: "When you advise, say your numbers aloud: purity, germination, PLS and rate per acre. A buyer trusts someone who shows the math." },
      { say: 'To remember today: read purity, germination, test date and weeds, compare by cost per live seed, and treat treated seed with respect.' },
    ],
    recap: [
      'A seed tag shows kind and variety, lot, pure seed %, germination % and its test date, weed and other crop seed, and inert matter.',
      'Pure live seed (PLS) = purity × germination. Bulk pounds needed = PLS pounds wanted ÷ the PLS decimal.',
      'Compare bags by cost per PLS pound and by the weed line, not by sticker price. Noxious weed seed is restricted by state law.',
      'Dyed seed is treated: never for food or feed. Wear gloves, store it apart, and follow the label for disposal.',
    ],
    words: [
      { term: 'pure seed', means: 'the share of a seed lot, by weight, that is the crop named on the tag' },
      { term: 'pure live seed', means: 'purity times germination: the share of a bag that is live seed of the crop' },
      { term: 'inert matter', means: 'chaff, dirt, broken seed and other non-seed material in a lot' },
      { term: 'noxious weed', means: 'a weed whose seed is restricted or banned by law because it is harmful' },
      { term: 'treated seed', means: 'seed coated with a fungicide or insecticide, usually dyed, never for food or feed' },
    ],
    homework: {
      deed: 'Compare three seed packets or bags in a table',
      how: '1. Find three seed packets, bags or online listings of the same kind of seed, such as lawn grass, clover or a vegetable. 2. Make a table with columns for price per ounce or pound, purity, germination, test or pack date, weed seed and notes. 3. Fill it from the tags. 4. Work out the pure live seed and the cost per pure live ounce or pound for each. 5. Write two sentences saying which you would buy and why. Keep the table. Do not buy anything just for this.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'ag103-13',
    title: 'Project: plan your two-pot radish trial',
    minutes: 13,
    goals: [
      'Turn a plant question into a test with one variable and a control',
      'Work out how many seeds and what materials the trial needs',
      'Write a one-page plan with a schedule and a log sheet',
    ],
    steps: [
      {
        say: 'Unit four is yours. In four lessons you plan, run, check and show one real project: a two-pot radish trial. It costs a few dollars.',
        board: {
          title: 'AG 103 · Lesson 13: Plan your trial',
          lines: [
            'The project: two pots, one change, radish seed',
            'Lesson 13: plan it. 14: do it.',
            'Lesson 15: check and improve it. 16: show it.',
            'Today: question, variable, seeds, schedule',
          ],
        },
      },
      { say: 'Why radish? It sprouts in a few days and many varieties are ready in about three to five weeks. You can finish a whole life cycle in one month.' },
      { say: 'Start with a question you can measure. "Do radishes grow better?" is too loose. "Does a radish in sun grow bigger than in shade?" can be tested.' },
      {
        say: 'Choose ONE variable to change. Light is a good first choice: a bright windowsill or sunny spot against a dimmer spot. Everything else stays the same.',
        board: {
          title: 'Your question and variable',
          lines: [
            'Question: does more light make radishes grow bigger?',
            'Variable: light. Bright spot against a dim spot.',
            'Control: the pot in the normal bright spot',
            'Same: seed packet, potting mix, pot size, water',
            'Measure: height, leaves, and root size at harvest',
          ],
        },
      },
      { say: 'Sowing depth also works: half an inch against two inches. Pick one. Change two things and you cannot learn which one mattered.' },
      {
        check: {
          ask: 'A student plans radishes in sun with fertilizer against radishes in shade with no fertilizer. Is the plan fair?',
          replies: ['Yes, it has two clear groups', 'No, light and fertilizer both differ, so the cause cannot be told', 'Yes, because more things changed'],
          right: 1,
          why: 'Two changes mean you cannot tell which one caused a difference. Change only the light and give both pots the same fertilizer, or none.',
        },
      },
      {
        check: {
          ask: "Which of these is a question you can test by measuring?",
          replies: ["Are radishes a nice vegetable?","Do radishes in bright light grow wider roots than radishes in dim light?","Is gardening good for people?"],
          right: 1,
          why: "Only the second names something to change, light, and something to measure, root width. The others are opinions or too broad to test.",
        },
      },
      { say: 'Next, how many plants. Several per pot, so chance averages out. Aim for eight per pot after thinning, then plan the seed.' },
      {
        solve: {
          title: 'Seeds per pot',
          prompt: 'You want 8 radish plants in each pot. The seeds germinate at 85%. How many seeds should you sow per pot? Round up to a whole seed.',
          answer: 10,
          unit: 'seeds',
          hints: [
            'Seeds to sow = plants wanted ÷ germination as a decimal.',
            '8 ÷ 0.85 is about 9.4. You cannot sow part of a seed, so round up.',
          ],
          solution: '8 ÷ 0.85 = 9.41, so sow 10 seeds per pot. If more than 8 come up, thin to 8.',
          after: 'Ten per pot, twenty seeds in all. A pack of radish seed has far more than that.',
        },
      },
      {
        say: 'Now the materials. Everything here is cheap and safe. You need no chemicals, tools or fertilizer. Use what you have, as long as both pots match.',
        board: {
          title: 'Materials for the trial',
          lines: [
            'Two matching pots, 6 inches or more deep, with drainage',
            'Potting mix from a bag, enough to fill both',
            'One packet of radish seed (check the days to harvest)',
            'A saucer under each pot, a measuring cup, a ruler',
            'A notebook or spreadsheet, and a phone for photos',
          ],
        },
      },
      {
        lab: {
          title: 'Judging three trial plans',
          at: 0,
          intro: 'Come over to the demonstration table. Three students handed in plans for a radish trial. Read each one the way a reviewer would.',
          steps: [
            {
              do: 'Read plan A: two pots, one in sun and one in a closet',
              see: 'Same seed, soil and pot, same cup of water daily, five seeds each. The only difference is the light.',
            },
            {
              do: 'Read plan B: sun pot with new soil, shade pot with old soil',
              see: 'Light differs, and so do the soil and the seed packet. The student writes that "the sun pot will win."',
            },
            {
              do: 'Read plan C: one big pot in sun, one small pot in shade',
              see: 'Light differs, and the pot size does too. The student plans to measure only the tallest plant.',
            },
            {
              do: 'Pick the plan to run',
              ask: 'Which plan is the fair test?',
              replies: ['Plan A', 'Plan B', 'Plan C', 'None of them is better'],
              right: 0,
              why: 'Plan A changes only the light. Plans B and C also change soil, seed or pot size. Plan A could use more seeds, but it is the fair one.',
            },
          ],
          record: 'In your own words: what makes a plan fair, and what would you fix in the weakest plan?',
          after: 'A reviewer would send plan A back only to ask for more seeds. It is the one worth running.',
        },
      },
      { say: "Pick a spot for each pot now. A bright window or sunny balcony for A, and a room corner a few feet from the window for B. Keep both away from heaters." },
      { say: 'Now the schedule. Write the dates before you start: sowing, a check every day or two, thinning at about two weeks, harvest by the packet.' },
      {
        say: 'Last, the log sheet. You designed one in lesson 6. Put the same columns in a notebook or spreadsheet, one row per check, with notes.',
        board: {
          title: 'Plan and log sheet',
          lines: [
            'Date, pot (A bright, B dim), seeds up, tallest height',
            'True leaves, color, notes on water and weather',
            'Sowing day, thinning day, planned harvest day',
            'Water: same measured amount per pot',
            'Photo of both pots, with a ruler, each check',
          ],
        },
      },
      { say: 'Write your guess before you start: "I expect the bright pot to grow bigger roots." You need not be right. A guess lets the result teach you.' },
      {
        note: {
          prompt: 'Write your trial question, the one thing you will change, and your guess about what will happen.',
          example: 'Does a radish in bright light grow a bigger root than one in dim light? I change only the light. I guess bright wins.',
        },
      },
      { pause: PAUSE },
      { say: 'To remember today: one question, one variable, matching pots, enough seeds, and a written plan and log sheet before you plant.' },
    ],
    recap: [
      'A testable question names one thing to change and something to measure. Change one variable and keep everything else the same.',
      'Plan 8 plants per pot: seeds to sow = plants wanted ÷ germination, rounded up. 8 at 85% means 10 seeds.',
      'Materials are cheap: two matching pots with drainage, potting mix, a radish packet, saucers, a measuring cup, a ruler and a notebook.',
      'Write a plan with dates, a log sheet and a guess before you plant. A written plan makes the test fair.',
    ],
    words: [
      { term: 'hypothesis', means: 'your written guess about what a test will show, made before the test' },
      { term: 'variable', means: 'the one thing you change on purpose' },
      { term: 'control', means: 'the pot left at the normal setup, used for comparison' },
      { term: 'confounder', means: 'an unplanned difference between groups that could explain the result' },
      { term: 'log sheet', means: 'a page of dated records of what you measured and saw' },
    ],
    homework: {
      deed: 'Write your one-page trial plan and gather your materials',
      how: '1. Write your question, the one variable and your guess. 2. List the matching items that stay the same. 3. Work out the seeds per pot for 8 plants using the packet’s germination or your own test. 4. Write the dates: sowing, checks, thinning and harvest from the packet’s days. 5. Make the log sheet and buy or gather two matching pots with drainage holes, potting mix and radish seed. Save the plan as a page or file.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'ag103-14',
    title: 'Project: plant it and keep the log',
    minutes: 12,
    goals: [
      'Plant both pots the same way and record day zero',
      'Keep a daily routine of water, measure and photo',
      'Thin the seedlings and handle a surprise without ruining the test',
    ],
    steps: [
      {
        say: 'Today is the doing lesson. You sow both pots and start the log. Most of the work is being exact and being steady, not clever.',
        board: {
          title: 'AG 103 · Lesson 14: Plant it and log it',
          lines: [
            'Sow both pots the same way, on the same day',
            'Record day zero before anything grows',
            'A short daily routine: water, look, measure',
            'Thin at two true leaves. Note surprises.',
          ],
        },
      },
      {
        say: 'Sowing day, step by step. Do both pots together so nothing differs by accident, like the day or the hand.',
        board: {
          title: 'Sowing day',
          lines: [
            'Fill both pots to the same height, leave 1 inch of rim',
            'Water the mix until damp, not soaking, in both',
            'Sow 10 seeds spread out, about 1/2 inch deep',
            'Cover, press lightly, label pots A and B with the date',
            'Put A in the bright spot and B in the dim spot',
          ],
        },
      },
      { say: 'Spread the seeds so they do not touch. Seeds that touch become crowded seedlings, and you would be measuring crowding instead of light.' },
      { say: 'Use the same cup to water each pot, and write the amount down. Water is the usual hidden difference in a home trial. A measuring cup removes it.' },
      {
        check: {
          ask: 'You water pot A with a full cup and pot B with a splash because it is in the shade. What have you done to your test?',
          replies: ['Nothing, shade plants need less water', 'Added a second variable, water, so a light result cannot be trusted', 'Made it fairer'],
          right: 1,
          why: 'Now two things differ. Keep water the same by measuring it, and let the light be the only change.',
        },
      },
      { say: "Do not worry about perfect results. A pot that does badly still teaches you something, as long as the log is honest." },
      { say: 'Day zero record: date, pot, seeds sown, depth, mix and place. Describe the light at each spot. Take a photo.' },
      {
        say: 'Keep a routine of two minutes a day. Check moisture with a finger, count seedlings, measure the tallest, and write one line of notes.',
        board: {
          title: 'The daily check',
          lines: [
            'Finger test: damp at 1 inch. Water if dry, same amount.',
            'Count seedlings up in each pot',
            'Measure the tallest in mm once they are up',
            'Photo of both pots with a ruler, about every 3 days',
            'One line of notes: weather, odd things, mistakes',
          ],
        },
      },
      {
        solve: {
          title: 'Emergence percent',
          prompt: 'By day 5, 9 of the 10 seeds in pot A have come up and 7 of 10 in pot B. How many percentage points higher is A’s emergence than B’s?',
          answer: 20,
          unit: 'points',
          hints: [
            'A’s emergence is 9 ÷ 10 = 90%. B’s is 7 ÷ 10 = 70%.',
            'Subtract: 90 − 70.',
          ],
          solution: 'A: 9 ÷ 10 = 90%. B: 7 ÷ 10 = 70%. The difference is 90 − 70 = 20 percentage points.',
          after: 'Percentage points are the plain gap between two percents. Note it, but one early number does not settle the trial.',
        },
      },
      {
        lab: {
          title: 'A trial log with a problem',
          at: 2,
          intro: 'Come over to the seed trays. Zuri runs a pot trial like yours. Her log has a surprise in it. Read it the way you will read your own.',
          steps: [
            {
              do: 'Read days 1 to 4 of her log',
              see: 'Day 3: first seedlings in both pots. Day 4: pot A has 7 up and pot B has 6. Water is recorded as one half cup each.',
            },
            {
              do: 'Read day 6',
              see: 'A note says: "Pot B tipped over. I refilled and re-sowed 3 seeds." No other change is written.',
            },
            {
              do: 'Read day 9',
              see: 'Seedlings in pot B are of two sizes. Zuri has written nothing about which are the re-sown ones.',
            },
            {
              do: 'Decide what she should have done',
              ask: 'What would have kept her data trustworthy?',
              replies: ['Say nothing and measure the tallest only', 'Record the tipping and mark the re-sown plants so they can be left out or noted', 'Throw away both pots and tell no one'],
              right: 1,
              why: 'Accidents happen. An honest log records them and marks the affected plants, so later you can drop them or explain them. Hiding an accident spoils the result.',
            },
          ],
          record: 'In your own words: why is it better to write down an accident than to hide it?',
          after: 'A log with an honest accident in it is worth more than a tidy one that left it out.',
        },
      },
      {
        check: {
          ask: "On day 8, pot A has 9 seedlings up and pot B has only 5. What should you do?",
          replies: ["Quietly re-sow pot B so the counts match","Record the counts, keep watering both the same, and wait before drawing conclusions","Move pot B into full sun to help it catch up"],
          right: 1,
          why: "The slower pot is part of your data. Re-sowing or moving it changes the test. Record it and keep conditions the same.",
        },
      },
      {
        say: 'Thin when the first true leaves open, at about one to two weeks. Snip the weakest at the soil line until each pot has the same count.',
        board: {
          title: 'Thinning your pots',
          lines: [
            'Wait for the first true leaves',
            'Keep the sturdiest seedlings, evenly spaced',
            'Snip the rest at the soil line. Do not pull.',
            'Same count in both pots, such as 8 each',
            'Write down how many you removed from each',
          ],
        },
      },
      { say: "Radish seed often sprouts in three to seven days. The first leaves you see are seed leaves. True leaves come a little later." },
      { say: 'Keep the same number in both pots. If pot B has only seven strong plants, thin A to seven too, and note it. Equal counts keep the comparison fair.' },
      { say: 'Stay clean and safe. Wash your hands after handling potting mix, keep pots from pets and small children, and wash anything you eat.' },
      {
        explain: {
          ask: 'In your own words: how do you keep your test fair on planting day and through the daily checks?',
          look: ['same', 'water', 'measure', 'both', 'log', 'one variable'],
          model: 'Sow both pots the same way on the same day, water with the same measured amount, and change only the light. Record every check, thin to equal counts, and write down any accident.',
        },
      },
      { pause: PAUSE },
      { say: 'To remember today: do both pots alike, measure the water, check daily, thin to equal counts, and write down every surprise.' },
    ],
    recap: [
      'Sow both pots together, 10 seeds each about 1/2 inch deep, same mix, same pot, labeled A and B, and put them in the two light settings.',
      'Water both with the same measured amount. A hidden water difference is the commonest way a home trial is spoiled.',
      'Write day zero and a short daily log: moisture, seedlings up, tallest height, a photo with a ruler and one line of notes.',
      'Thin to equal counts when true leaves open. Write down any accident honestly and mark the plants it touched.',
    ],
    words: [
      { term: 'day zero', means: 'the day of sowing, recorded as the starting point' },
      { term: 'emergence percent', means: 'the share of sown seeds that have come up' },
      { term: 'percentage points', means: 'the plain gap between two percents, such as 90% against 70%' },
      { term: 'true leaves', means: 'the leaves that open after the first seed leaves, shaped like the adult plant’s' },
    ],
    homework: {
      deed: 'Plant both pots and complete day zero and your first checks',
      how: '1. Fill both pots to the same level, water the mix until damp and sow 10 seeds in each at the packet’s depth. 2. Label them A and B with the date and put them in your two light settings. 3. Record day zero with a photo. 4. Check them each day for the next few days, watering both with the same measured amount if dry. 5. Count the seedlings up and write it in the log. Keep the pots for the next two lessons. Wash your hands after handling the mix.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'ag103-15',
    title: 'Project: check your data and improve the trial',
    minutes: 13,
    goals: [
      'Work out means and a percent difference from your own log',
      'Check for anything that could make the result unfair',
      'Say what you would change and write an honest conclusion',
    ],
    steps: [
      {
        say: 'Now you look at what you have. Checking your own work is the skill that sets growers and scientists apart from people who only believe what they hope.',
        board: {
          title: 'AG 103 · Lesson 15: Check and improve',
          lines: [
            'Clean the data and find the means',
            'Percent difference between your two pots',
            'Look for confounders, then say what you would change',
            'Write a conclusion that matches the evidence',
          ],
        },
      },
      { say: 'First read your log from top to bottom. Look for gaps, odd numbers and accidents. Mark them. Do not erase anything. Note what you did about each.' },
      {
        say: 'Then summarize each pot: seedlings up, plants kept, mean height, mean leaf count and, at harvest, mean root width. Same method for both.',
        board: {
          title: 'Summarize each pot',
          lines: [
            'Seedlings up: count and percent of seeds sown',
            'Plants kept after thinning: same number in each pot',
            'Mean height = total of heights ÷ number of plants',
            'Mean true leaves, and mean root width at harvest',
            'Write units: mm or inches, and the date measured',
          ],
        },
      },
      {
        solve: {
          title: 'Mean height of the bright pot',
          prompt: 'Five plants in the bright pot are 78, 82, 75, 80 and 85 mm tall on day 21. The dim pot’s five are 60, 58, 66, 62 and 64 mm. What is the bright pot’s mean height?',
          answer: 80,
          unit: 'mm',
          hints: [
            'Add the five heights, then divide by 5.',
            '78 + 82 + 75 + 80 + 85 = 400.',
          ],
          solution: '78 + 82 + 75 + 80 + 85 = 400. 400 ÷ 5 = 80 mm. (The dim pot: 310 ÷ 5 = 62 mm.)',
          after: 'Good. Write both means in your summary with the units. The next step compares them.',
        },
      },
      {
        solve: {
          title: 'Percent difference',
          prompt: 'The bright pot’s mean is 80 mm and the dim pot’s mean is 62 mm. How much taller is the bright pot, as a percent of the dim pot? Round to the nearest whole percent.',
          answer: 29,
          unit: '%',
          tolerance: 0.6,
          hints: [
            'Gap = 80 − 62 = 18 mm.',
            'Divide by the dim pot, the comparison: 18 ÷ 62 is about 0.29.',
          ],
          solution: 'The gap is 18 mm. 18 ÷ 62 = 0.29, so the bright pot is about 29% taller than the dim pot.',
          after: 'Say which pot you divided by. And remember from lesson 6 that taller is not always healthier. Check color and sturdiness.',
        },
      },
      { say: "Use a spreadsheet if you like. Type heights in a column and let it find the average. Check one average by hand so you trust it." },
      { say: "If your plants are not ready yet, run this check on today’s numbers. You can repeat it at harvest with the same steps." },
      { say: 'Taller is only part of it. With radish, the harvest measure that matters is the root: its width and weight. A leggy pot can be tall with tiny roots.' },
      {
        check: {
          ask: 'The dim pot’s radishes are taller but pale, with roots under half the width of the bright pot’s. What is the fair reading?',
          replies: ['Dim light helped, since the plants are taller', 'The dim plants stretched for light and made small roots, so bright light did better', 'The test is invalid because heights differ'],
          right: 1,
          why: 'Stretching toward weak light gives tall, thin, pale plants. Root size is the real yield for radish, and it favors the bright pot.',
        },
      },
      {
        say: 'Now hunt for confounders, the unplanned differences. Go down this list honestly. Every home trial has some. Naming them is a strength.',
        board: {
          title: 'Confounder check',
          lines: [
            'Did both pots get the same measured water?',
            'Did one pot sit near a heater, a draft or a cold glass?',
            'Same seed, same mix, same depth, same day?',
            'Were the counts the same after thinning?',
            'Any accidents, pests or missed days, and for which pot?',
          ],
        },
      },
      {
        lab: {
          title: 'Reviewing a finished trial',
          at: 0,
          intro: 'Come over to the demonstration table. A student left a finished trial and a draft conclusion. Review it as an honest critic.',
          steps: [
            {
              do: 'Read the data',
              see: 'Bright pot: mean height 80 mm, mean root 22 mm wide. Dim pot: mean 62 mm and root 9 mm. Five plants each.',
            },
            {
              do: 'Read the draft conclusion',
              see: 'It says: "Light makes every radish grow bigger and this proves it for all plants."',
            },
            {
              do: 'Check the notes page',
              see: 'The notes say the dim pot also sat next to a cold window glass and got less water on days 5 and 6.',
            },
            {
              do: 'Judge the conclusion',
              ask: 'What is the best fix to the draft conclusion?',
              replies: ['Leave it, the data are clear', 'Say light seemed to help here, name the cold and water gaps, and suggest a repeat', 'Delete the dim pot’s numbers'],
              right: 1,
              why: 'The data support a modest claim. Cold and uneven water are confounders, five plants is small, and a result about radish does not prove anything about all plants.',
            },
          ],
          record: 'In your own words: which word in the draft claimed too much, and what would you write instead?',
          after: 'Strong, honest wording like "seemed to" and "in this trial" is not weakness. It is what the evidence supports.',
        },
      },
      {
        check: {
          ask: "After thinning, pot A has 10 plants and pot B has 7. What should you do before comparing means?",
          replies: ["Compare them anyway and say nothing","Say the counts differ, or compare equal numbers, and note the effect","Delete the pot with more plants"],
          right: 1,
          why: "Unequal counts can change the result, especially crowding. Be open about it, or thin or choose plants so the counts match.",
        },
      },
      {
        say: 'Then ask what to change: more plants, a thermometer by each pot, water in milliliters, a third light level. Pick the one that helps most.',
        board: {
          title: 'Ideas for next time',
          lines: [
            'More plants or pots: chance matters less',
            'A thermometer beside each pot',
            'Water measured in milliliters, written down',
            'A third light level for a clearer trend',
            'Pick ONE change. Test it next time.',
          ],
        },
      },
      { say: "Write down what surprised you. A surprise means your guess was off, and that is exactly where the learning is." },
      { say: "Be your own tough reviewer. Ask what a skeptic would say about each number, then see whether your notes can answer." },
      { say: 'Count survival too. If 10 were sown, 9 came up and 8 lived to harvest, survival is 80% of seeds sown. Note where the losses happened and in which pot.' },
      {
        note: {
          prompt: 'Write three sentences: what your data show, one confounder you noticed, and one change you would make next time.',
          example: 'Bright pot roots averaged 22 mm against 9 mm. B sat near a cold window. Next time I would use a thermometer at each pot.',
        },
      },
      { pause: PAUSE },
      { say: 'To remember today: summarize both pots the same way, compare with a percent, hunt for confounders, and claim only what the data support.' },
    ],
    recap: [
      'Read the whole log for gaps and accidents. Mark them and note what you did about each. Never erase.',
      'Summarize each pot the same way: seedlings up, plants kept, mean height, mean leaves and mean root width at harvest, with units.',
      'Percent difference = gap ÷ the comparison pot’s mean × 100. For radish the root is the yield, and tall pale plants may just be stretching.',
      'List the confounders and say what you would change. Write a conclusion the data support: "seemed to," "in this trial."',
    ],
    words: [
      { term: 'survival rate', means: 'the share of seeds sown that lived to harvest' },
      { term: 'yield', means: 'the amount of useful crop a plant or area produces' },
      { term: 'conclusion', means: 'what the data show, stated no more strongly than they support' },
      { term: 'replication', means: 'repeating a trial, or using more plants, to check a result' },
    ],
    homework: {
      deed: 'Analyze your log and write a one-paragraph conclusion',
      how: '1. Read your whole log and mark gaps or accidents. 2. For each pot work out seedlings up, plants kept, mean height and mean leaf count from your latest readings. 3. Work out the percent difference between the pots, saying which pot you divided by. 4. List at least two confounders you can think of. 5. Write a paragraph: what you found, how confident you are, and one change for next time. If the plants are not ready yet, use today’s numbers and add a note.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'ag103-16',
    title: 'Project: harvest, finish and show your work',
    minutes: 13,
    goals: [
      'Harvest, measure and record the final results of your trial',
      'Write a one-page summary of the project a stranger could follow',
      'Describe the project on a résumé and in an interview, and name what to learn next',
    ],
    steps: [
      {
        say: 'Last lesson of the class and the last step of your project. A trial that stays in a notebook is half finished. Share it clearly.',
        board: {
          title: 'AG 103 · Lesson 16: Finish and show it',
          lines: [
            'Harvest and the final measurements',
            'A one-page summary with a table and photos',
            'Résumé line, portfolio and interview story',
            'What to learn next',
          ],
        },
      },
      { say: 'Most radishes are ready when the root tops show about an inch across at the soil line. Check your packet’s days to harvest and pull one early to see.' },
      {
        say: 'Harvest both pots on the same day. Pull each plant, rinse off the mix and measure the root width, the root length and the weight on a kitchen scale.',
        board: {
          title: 'Harvest day',
          lines: [
            'Harvest both pots on the same day',
            'Rinse each root; label them A or B',
            'Measure root width in mm and weigh each in grams',
            'Write each number in the log before you eat anything',
            'Photograph both groups side by side with a ruler',
          ],
        },
      },
      {
        check: {
          ask: "At harvest some plants in pot B are too small to pull. What should you do?",
          replies: ["Leave them out of the data and say nothing","Measure all you can, record the small ones as small, and say how many","Swap in bigger radishes from the store"],
          right: 1,
          why: "Small plants are part of the result. Record them honestly. Quietly dropping or swapping plants would make the data say what you hoped.",
        },
      },
      { say: 'Wash radishes well before eating. Grown in bagged mix with clean water, they are fine to eat. Never eat anything moldy.' },
      {
        solve: {
          title: 'Mean root weight',
          prompt: 'Pot A produced 8 radishes with a total weight of 168 g. What was the mean weight of one radish?',
          answer: 21,
          unit: 'grams',
          hints: [
            'Mean = total weight ÷ number of radishes.',
            '168 ÷ 8.',
          ],
          solution: '168 ÷ 8 = 21 g per radish.',
          after: 'Compare it with pot B the same way, and write both with their units in your summary.',
        },
      },
      {
        check: {
          ask: 'You get 21 g mean root weight in A and 7 g in B. What is the right wording for your result?',
          replies: ['Light makes all radishes three times heavier, always', 'In this trial, the bright pot’s radishes averaged three times the weight of the dim pot’s', 'The result is meaningless'],
          right: 1,
          why: 'It is true of your two pots in this trial. Claiming it is always true goes beyond the data. Plain, specific wording is the strongest.',
        },
      },
      {
        say: 'Now the one-page summary. A stranger should be able to follow what you did and repeat it. Use plain headings and keep each part short.',
        board: {
          title: 'One-page summary',
          lines: [
            'Title and date, and your question in one line',
            'Method: pots, seed, soil, the one change, the water',
            'Results: a small table of means and a photo',
            'Conclusion, limits and what you would change',
            'One line on what you learned',
          ],
        },
      },
      {
        say: 'Put a small table in the middle: a row per pot and columns for seedlings up, mean height, root width and weight. People read tables first.',
        board: {
          title: 'The results table',
          lines: [
            'Pot | Up | Mean height | Root width | Weight',
            'A bright | 9/10 | 80 mm | 22 mm | 21 g',
            'B dim | 8/10 | 62 mm | 9 mm | 7 g',
            'Plants kept: 8 each. Water: same, measured.',
            'Limits: one trial, 8 plants, a cold window by B',
          ],
        },
      },
      {
        lab: {
          title: 'Editing a summary',
          at: 0,
          intro: 'Come over to the demonstration table. A student drafted a summary. Edit it with me so a stranger could use it.',
          steps: [
            {
              do: 'Read the draft’s first line',
              see: '"I grew radishes and they got big." There is no question, no variable and no date.',
            },
            {
              do: 'Read its method',
              see: 'It lists the pots and seed but does not say how much water each got or where the pots stood.',
            },
            {
              do: 'Read its conclusion',
              see: '"The experiment worked perfectly and proves light matters for plants." It names no limits.',
            },
            {
              do: 'Choose the most important fix',
              ask: 'Which single edit would make the summary most useful?',
              replies: ['Make it longer with more adjectives', 'State the question, method and limits, and replace the claim with what the data show', 'Add a bigger title'],
              right: 1,
              why: 'A summary someone can repeat and trust names its question, method and limits. A longer summary is not a clearer one.',
            },
          ],
          record: 'In your own words: what are the three things a stranger must find in your summary?',
          after: 'Short, specific and honest is the style of every good lab report and farm report.',
        },
      },
      { say: "Share it with one real person: a friend, a teacher or a gardener. Their first question is the one your summary should answer." },
      { say: 'Now name it for the world. On a résumé, one line is enough. Start with a verb, say what you did, and add a number.' },
      {
        say: 'Here are three ways to show it. Use the one that fits. A résumé line, a portfolio page, and a short story for an interview.',
        board: {
          title: 'Naming your project',
          lines: [
            'Résumé: Ran a controlled two-pot radish trial; logged',
            '   growth for 4 weeks; found 3x root weight in bright light',
            'Portfolio: your one-page summary and a photo pair',
            'Interview: situation, what I did, result, what I learned',
            'Keep every claim honest: say "in my trial"',
          ],
        },
      },
      { say: 'For an interview, tell it as a short story. The question you asked, what you did, what you found, and one thing you would do differently.' },
      { say: 'What next? Soil Science, AG 102, explains your potting mix. Field Crop Production, CROP 201, takes this thinking to corn and soybeans.' },
      {
        explain: {
          ask: 'In your own words: tell your trial as a short story for an interview, in three or four sentences.',
          look: ['question', 'one', 'water', 'result', 'limit', 'learned'],
          model: 'I wondered whether light changes how big radishes grow. I grew two matching pots, changed only the light and watered both the same. The bright pot grew bigger roots, though it was a small trial. Next time I would add more pots.',
        },
      },
      { pause: PAUSE },
      { say: 'To remember today: harvest both pots together, write a clear honest summary, name it plainly, and keep growing what you learn.' },
    ],
    recap: [
      'Harvest both pots on the same day. Measure root width and weight, record them before eating anything, and photograph the two groups together.',
      'A one-page summary has the question, the method, a small results table with a photo, a conclusion with its limits, and what you learned.',
      'Describe the project on a résumé with a verb, what you did and a number. Say "in my trial." Show the summary in a portfolio.',
      'In an interview tell it as a story: the question, what you did, the result and what you would change. Next learn soil science and field crops.',
    ],
    words: [
      { term: 'portfolio', means: 'a collection of your work that you can show to others' },
      { term: 'résumé line', means: 'a short phrase on a résumé that names what you did and its result' },
      { term: 'limits', means: 'the reasons a result may not be fully reliable, such as a small sample' },
      { term: 'harvest index', means: 'a measure of how much of a plant’s weight is the useful part, such as the root' },
    ],
    homework: {
      deed: 'Harvest, write your summary and a résumé line',
      how: '1. Harvest both pots the same day when the roots are ready by your packet or about an inch across. Measure width and weight for each. 2. Fill in the results table with means and units. 3. Write the one-page summary with the five parts from the lesson, plus a photo of both groups with a ruler. 4. Write one résumé line and a four-sentence interview story. 5. Save everything in one folder. Wash radishes before eating, and share your summary with one person.',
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
  {
    ask: 'You want 30 healthy plants from a seed lot that germinates at 75%. Assuming one seed makes one plant, how many seeds should you sow?',
    replies: ['22', '30', '40', '48'],
    right: 2,
    why: '30 ÷ 0.75 = 40. Divide by the germination decimal. Multiplying 30 by 0.75 gives 22, which would leave you short.',
  },
  {
    ask: 'A seed is 4 mm wide. By the rule of thumb, about how deep should it be planted?',
    replies: ['8 to 12 mm', '4 mm only', '40 mm', '60 mm'],
    right: 0,
    why: 'Plant about two to three times as deep as the seed is wide, so 8 to 12 mm. Much deeper and a small seed may run out of food before it reaches the light.',
  },
  {
    ask: 'Which plan is a fair test of whether a fertilizer helps lettuce?',
    replies: ['Fertilized lettuce in sun against unfertilized lettuce in shade', 'Fertilized lettuce in a big pot against unfertilized in a small pot', 'Fertilized lettuce from new seed against unfertilized from old seed', 'Two identical pots with the same seed, soil, light and water, one fertilized'],
    right: 3,
    why: 'Only one thing may differ. The last plan changes just the fertilizer. The others change light, pot size or seed age as well.',
  },
  {
    ask: 'Group P has a mean height of 50 mm and group Q has a mean of 40 mm. How much taller is P than Q, as a percent of Q?',
    replies: ['10%', '25%', '20%', '80%'],
    right: 1,
    why: 'The gap is 10 mm. Divide by the comparison group, Q: 10 ÷ 40 = 0.25, or 25%. Dividing by 50 would give 20%.',
  },
  {
    ask: 'A corn seedling has yellow older leaves while the newest leaves are green. The soil is moist and the light is good. What is the most likely cause?',
    replies: ['An iron shortage', 'Too much light', 'A nitrogen shortage', 'Aphids on the new growth'],
    right: 2,
    why: 'Nitrogen moves from old leaves to new growth, so a shortage shows first on the older leaves. An iron shortage shows on the new leaves.',
  },
  {
    ask: 'A customer’s tomatoes have dark sunken patches at the blossom end, and watering has been irregular. What is the best advice?',
    replies: ['Water steadily, add mulch, and do not expect a fungicide to help', 'Spray a fungicide every week', 'Add a lot of nitrogen fertilizer', 'Pull up the whole plant'],
    right: 0,
    why: 'Blossom end rot comes from uneven watering limiting calcium to the fruit. It is not a germ, so a fungicide will not help.',
  },
  {
    ask: 'A scout counts 28 corn plants in 17 ft 5 in of a 30-inch row, which is 1/1000 acre. About how many plants per acre is that?',
    replies: ['280', '2,800', '280,000', '28,000'],
    right: 3,
    why: 'That length of row is one thousandth of an acre, so multiply by 1,000: 28 × 1,000 = 28,000 plants per acre.',
  },
  {
    ask: 'A seed tag says 95% pure seed and 80% germination. What is the pure live seed percentage?',
    replies: ['75%', '76%', '85%', '87.5%'],
    right: 1,
    why: 'PLS is purity times germination: 0.95 × 0.80 = 0.76, or 76%. Averaging the two numbers gives 87.5%, which is wrong.',
  },
  {
    ask: 'A farmer has leftover pink-dyed seed. Which statement is right?',
    replies: ['It is safe to mix into animal feed', 'It is safe to eat if you wash it', 'It is treated seed and must never be eaten or fed, and should be stored apart and labeled', 'Dye means the seed is old'],
    right: 2,
    why: 'The dye warns that the seed carries a fungicide or insecticide coat. It must never be eaten or fed, and should be stored apart and disposed of as the tag directs.',
  },
  {
    ask: 'In your trial one pot of radishes grew 29% taller than the other, but you had one pot per group. What is the honest conclusion?',
    replies: ['Light seemed to help in this trial, but one pot each is small, so repeat it with more plants or pots', 'Light is proven to make every plant 29% taller', 'The trial is worthless because it was small', 'Shade always kills radishes'],
    right: 0,
    why: 'A small trial can suggest an effect but not prove it for all plants. Honest wording says what the data show, names the limit and proposes a repeat.',
  },
];
