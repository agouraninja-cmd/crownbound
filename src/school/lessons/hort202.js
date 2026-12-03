// HORT 202 — Plant Propagation. Professor Lucia Valdivieso, the Potting Gallery (the
// Glasshouse, Greenmantle). Seed propagation and dormancy; cuttings and rooting hormones;
// grafting and budding; layering, division and tissue culture. Its stations: 0 the
// demonstration table (the germination trial, the divisions, the culture jars), 1 the grafting
// bench (Marisol, the knives and tape), 2 the mist bed (the cuttings; Finn's timers).
// The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'hort202-1',
    title: 'Seed propagation and dormancy',
    minutes: 13,
    goals: [
      'Say when a plant should be grown from seed and when it should not',
      'Break the three common kinds of seed dormancy',
      'Work out how many seeds to sow from a germination rate',
    ],
    steps: [
      {
        say: "Welcome back to the Potting Gallery. This term you learn to make plants, and the oldest way begins with a seed.",
        board: {
          title: 'HORT 202 · Lesson 1: Seeds and dormancy',
          lines: [
            'Seed or clone: two ways to make a plant',
            'Dormancy: a live seed that will not sprout',
            'Scarify, stratify, or give it light',
            'Sowing and the germination test',
          ],
        },
      },
      {
        say: 'There are two families of propagation. Seed mixes genes from two parents, so no two seedlings are quite alike. A clone is an exact copy of one plant.',
        board: {
          title: 'Seed vs clone',
          lines: [
            'Seed: cheap, many at once, each one a little different',
            'Seed: can give new varieties and tough, varied plants',
            'Clone (cutting, graft, layer): an exact copy',
            'Apples do not come true from seed: the fruit is a surprise',
          ],
        },
      },
      { say: 'So marigolds, tomatoes and lettuce come from seed, while a named apple or a prized rose is cloned. Marisol says: sow an apple seed, expect a sour one.' },
      { say: 'You met germination in Plant Science: a seed needs water, oxygen and warmth. Today is how a grower makes that happen on schedule.' },
      {
        say: 'Warmth first. Each crop has a range it likes. Get it wrong and the tray sits there.',
        board: {
          title: 'Germination temperature, roughly',
          lines: [
            'Cool crops: lettuce, spinach, pansy: 60s °F',
            'Warm crops: tomato, pepper, marigold: 70s to mid-80s °F',
            'Lettuce can refuse to sprout above about 80°F',
            'Always read the packet: it names its own range',
          ],
        },
      },
      { say: 'Now the puzzle. Sometimes a healthy seed with water and warmth does nothing. That is dormancy: it waits for a sign that it is safe to grow.' },
      {
        say: 'Wild seeds use dormancy to avoid sprouting in a warm spell right before winter. A grower learns to give each seed the sign it is waiting for.',
        board: {
          title: 'Three kinds of dormancy',
          lines: [
            'Hard coat (sweet pea, morning glory): scarify, or nick the coat',
            'Needs cold, damp weeks (apple, many perennials): stratify',
            'Needs light (petunia, snapdragon): press on top, do not bury',
            'Or the seed is just old: test it first',
          ],
        },
      },
      {
        check: {
          ask: 'Hard-coated sweet pea seeds sit on damp paper for two weeks and barely swell. What should you try?',
          replies: ['Put them in the freezer for a month', 'Nick the coat with a file, or soak in warm water', 'Bury them deeper in dry mix'],
          right: 1,
          why: 'A hard coat keeps water out. Nicking it (scarifying) or soaking in warm water lets water in. The cold treatment is for a different kind of dormancy.',
        },
      },
      { say: 'To stratify is to give a seed a cold, damp spell, like a winter. Mix it with damp sand or peat in a bag in the refrigerator, not the freezer.' },
      { say: 'Most seeds that need it take weeks to a few months at 34 to 41°F. Apples are about two to three months. Check each species and watch for mold.' },
      {
        check: {
          ask: 'Petunia seed is as fine as dust. How should you sow it?',
          replies: ['Press it onto the surface of damp mix, uncovered', 'Bury it an inch deep', 'Stratify it for three months first'],
          right: 0,
          why: 'Tiny seed has little energy to push up through soil, and petunias need light to sprout. Press it onto the surface and keep it moist.',
        },
      },
      {
        say: 'Depth matters. A rule of thumb: cover a seed about two to three times its own thickness. Very fine seed gets pressed on the surface.',
        board: {
          title: 'Sowing basics',
          lines: [
            'Fine, moist, well-drained mix; not wet',
            'Depth: about 2–3 × the seed\'s thickness',
            'Dust-fine seed (petunia): on the surface, pressed in',
            'Keep damp and warm; cover with a clear dome until sprouts',
          ],
        },
      },
      {
        say: 'Not every seed lives. Old seed loses vigor, so test a sample. The germination rate tells you how many to sow.',
        board: {
          title: 'The germination test',
          lines: [
            '10 or 20 seeds in a folded damp paper towel, in a bag, warm',
            'Count sprouts after the packet\'s days',
            'Germination % = sprouted ÷ tested × 100',
            'Seeds to sow = plants wanted ÷ germination rate',
          ],
        },
      },
      {
        solve: {
          title: 'How many seeds to sow?',
          prompt: 'You want 120 seedlings. Your seed lot germinates at 75 percent. How many seeds should you sow?',
          answer: 160,
          unit: 'seeds',
          hints: [
            'Only 75 percent of the seeds will sprout. 120 is 75 percent of what number?',
            'Divide 120 by 0.75.',
          ],
          solution: 'Seedlings = seeds × germination rate, so seeds = 120 ÷ 0.75 = 160. Multiplying 120 by 1.25 would come up short, since 1 ÷ 0.75 is about 1.33.',
          after: 'Growers also sow a few extra to choose the strongest seedlings.',
        },
      },
      {
        lab: {
          title: 'Seed trial: test, nick and match',
          at: 0,
          intro: 'Come to the demonstration table. Marisol set up a germination test and a tray of sweet peas. Count what happened.',
          steps: [
            {
              do: 'Open the folded towel after seven days',
              see: 'Of 20 seeds laid in the damp towel, small white roots have come out of 15. Five lie unchanged.',
            },
            {
              do: 'Work out the germination rate',
              ask: 'Fifteen of twenty seeds sprouted. What is the germination percentage?',
              replies: ['15 percent', '75 percent', '133 percent'],
              right: 1,
              why: '15 ÷ 20 = 0.75, which is 75 percent. A rate above 100 percent is impossible, and 15 percent is just the count.',
            },
            {
              do: 'Check the untouched sweet peas',
              see: 'Twenty hard sweet pea seeds on damp paper for a week: only a few have swelled. The rest are as hard and small as the day they went in.',
            },
            {
              do: 'Nick the coats of twenty more with a file',
              see: 'Each nick goes through the coat, away from the small scar where the embryo sits. By the next day nearly all have swelled fat with water.',
            },
            {
              do: 'Read an apple seed packet',
              ask: 'It says "stratify 60 to 90 days at 34 to 41°F." What do you do?',
              replies: ['Mix with damp peat in a bag in the refrigerator for about two to three months', 'Nick the coat with a file', 'Soak overnight in boiling water'],
              right: 0,
              why: 'The packet describes a cold, damp spell. A refrigerator provides it. Boiling would kill the embryo, and nicking is for hard coats.',
            },
          ],
          record: 'In your own words: how can you tell a dead seed from a dormant one, and what would you do about each?',
          after: 'A germination test costs a paper towel and a week. It saves a whole tray of disappointment.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a grower propagate a named apple by grafting and not by planting its seeds?',
          look: ['seed', 'different', 'clone', 'same'],
          model: 'Apple seeds carry genes from two parents, so each seedling is a new, different tree and the fruit is a surprise. Grafting makes a clone, which has exactly the same fruit as the tree it came from.',
        },
      },
      { pause: PAUSE },
      { say: 'Seeds are patient. Give each the right sign, and count what comes up.' },
    ],
    recap: [
      'Seeds give variety and numbers; clones give exact copies. Named apples are cloned because their seeds do not come true.',
      'Dormancy is a live seed waiting for a sign: scarify a hard coat, stratify one that needs cold and damp, surface-sow one that needs light.',
      'Cover most seed about two to three times its thickness; dust-fine seed stays on the surface.',
      'Seeds to sow = plants wanted ÷ germination rate. Test old seed first.',
    ],
    words: [
      { term: 'propagation', means: 'making new plants from seeds or parts of plants' },
      { term: 'clone', means: 'a plant that is an exact genetic copy of its parent' },
      { term: 'dormancy', means: 'a pause in which a living seed will not sprout until it gets the right sign' },
      { term: 'scarify', means: 'to nick or scratch a hard seed coat so water can enter' },
      { term: 'stratify', means: 'to hold seeds in cold, damp conditions for weeks so they will sprout' },
      { term: 'germination rate', means: 'the percent of seeds that sprout under good conditions' },
    ],
    homework: {
      deed: 'Run a germination test on seeds you own',
      how: 'Take 10 seeds from an old packet. Fold them into a damp paper towel, slip it into a bag and keep it warm (top of the refrigerator works). After the packet\'s listed days, count the sprouted seeds and work out the percent. Then work out how many seeds you would sow for 20 plants.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'hort202-2',
    title: 'Cuttings and rooting hormones',
    minutes: 13,
    goals: [
      'Take and prepare a stem cutting correctly',
      'Explain what rooting hormone does and how to use it safely',
      'Dilute a rooting hormone stock to a target strength',
    ],
    steps: [
      {
        say: "Come stand by the mist bed. Finn's timers click every few minutes. Look at those cuttings: no roots at all, and they are still alive.",
        board: {
          title: 'HORT 202 · Lesson 2: Cuttings',
          lines: [
            'A cutting makes new roots: a clone of its parent',
            'Types: soft, semi-hard, hard, leaf, root',
            'Steps: cut, strip, dip, stick, mist',
            'Hormone strength is a dilution problem',
          ],
        },
      },
      { say: 'A stem cutting is a piece of plant you teach to grow roots. Every cutting from one plant is a clone, so you can make a hundred identical geraniums.' },
      {
        say: 'Cuttings are named by how mature the wood is. Young wood roots fast but wilts fast. Older wood is slower but tougher.',
        board: {
          title: 'Kinds of cutting',
          lines: [
            'Softwood: new spring growth; roots in weeks, wilts fast',
            'Semi-hardwood: late summer (boxwood, holly, rosemary)',
            'Hardwood: bare winter stems (grape, willow)',
            'Leaf: African violet; the leaf grows plantlets',
            'Root: horseradish, some blackberries',
          ],
        },
      },
      { say: 'How does a stem make roots? The wound heals into callus, and roots form near it. Cut just below a node, where a leaf joins, for the best start.' },
      {
        say: 'Here is the whole routine. Get it into your hands.',
        board: {
          title: 'Taking a stem cutting',
          lines: [
            '1. 4–6 in tip from a healthy plant, sharp clean knife',
            '2. Cut just below a node',
            '3. Strip the lower leaves; halve very big leaves',
            '4. Dip the base in rooting hormone; tap off the extra',
            '5. Stick into moist, airy mix; keep humid, warm, bright',
          ],
        },
      },
      { say: 'Make the cut with a sharp, clean knife or pruners. A crushed stem heals badly, and a dirty blade carries disease from plant to plant.' },
      { say: 'Why strip leaves? Leaves give energy, but with no roots they lose water fast. Keep a few, and mist the rest so they do not dry out.' },
      { say: 'Roots form best in a mix that is damp but airy, such as perlite with peat. Soggy mix drowns a cutting before it can root.' },
      { say: 'Rooting hormone is a close relative of auxin, a natural plant hormone. The usual active ingredient is IBA, indole-3-butyric acid.' },
      { say: 'It comes as powder, gel or liquid. Pour a little into a separate dish and dip from that. Dipping into the jar can spread disease to the whole supply.' },
      {
        check: {
          ask: 'Several softwood cuttings in a dome turn black and mushy at the base. What is the most likely cause?',
          replies: ['Too little sun', 'Mix that is too wet and badly drained, so the stems rot', 'Too much hormone only'],
          right: 1,
          why: 'Black, soft bases are rot from a wet, airless mix. Use a coarse, well-drained mix and water lightly. Too much hormone can also burn, but rot is the classic cause.',
        },
      },
      {
        say: 'Strength matters. Harder, older wood takes stronger hormone, soft wood a weaker one. Strengths are quoted as percent or parts per million.',
        board: {
          title: 'Hormone strength and dilution',
          lines: [
            '1% = 10,000 ppm. A 0.3% powder is 3,000 ppm',
            'Dilution: stock strength × stock volume = target × final volume',
            'Make 200 mL of 2,000 ppm from 10,000 ppm stock:',
            '10,000 × V = 2,000 × 200, so V = 40 mL of stock',
            'Add water to reach 200 mL (160 mL here)',
          ],
        },
      },
      {
        solve: {
          title: 'Diluting a rooting dip',
          prompt: 'You have a 10,000 ppm IBA stock. You need 500 mL of a 1,000 ppm dip. How many mL of stock do you measure out?',
          answer: 50,
          unit: 'mL',
          hints: [
            'Use stock strength × stock volume = target strength × final volume.',
            '10,000 × V = 1,000 × 500. So V = 500,000 ÷ 10,000.',
          ],
          solution: '10,000 × V = 1,000 × 500, so V = 50 mL of stock. Add 450 mL of water for a total of 500 mL at 1,000 ppm.',
          after: 'Always follow the product label first. Strengths and carrier liquids differ.',
        },
      },
      {
        lab: {
          title: 'At the mist bed: cut, dip, root',
          at: 2,
          intro: 'Come over to the mist bed. Finn has coleus parent plants and a tray of cuttings stuck three weeks ago. We will take some, then check them.',
          steps: [
            {
              do: 'Cut a coleus tip below a node',
              see: 'You take a four-inch tip with a sharp knife, cutting just below where a pair of leaves joins the stem. The cut is clean, not squashed.',
            },
            {
              do: 'Strip and dip',
              ask: 'Marisol holds out the hormone jar. What is the safe way to dip?',
              replies: ['Pour a little into a dish, dip from the dish, and throw out the leftover', 'Dip straight into the jar and put the rest back', 'Skip hormone; coleus never needs it'],
              right: 0,
              why: 'A dish keeps the jar clean. Dipping into the jar can spread disease to every cutting later. Coleus roots without hormone, but hormone speeds and evens it out.',
            },
            {
              do: 'Stick it in the mix under the mist',
              see: 'You make a hole with a pencil first so the hormone is not scraped off. The cutting goes in, you firm the mix, and the mist hisses over the leaves.',
            },
            {
              do: 'Test the three-week-old cuttings',
              see: 'You tug one gently and it resists. Slip it from the tray: white roots about an inch long. A cutting that comes out with no resistance has not rooted yet.',
            },
            {
              do: 'Judge the failed one',
              ask: 'One cutting is shriveled and brown, hanging dry. Its mix was bone dry. What happened?',
              replies: ['The mist missed it and it dried out before roots formed', 'It had too many roots', 'It was rooted too deep'],
              right: 0,
              why: 'With no roots, a cutting depends on humid air and a moist mix. A dry spot in the mist killed it. Check timers and coverage every day.',
            },
          ],
          record: 'In your own words: why does a cutting without roots still need water, and how does the mist bed give it some?',
          after: 'That is a cutting bench in a day. Everything you do is protecting a plant with no roots.',
        },
      },
      {
        check: {
          ask: 'A gardener roots cuttings from a shrub that carries a virus. What do the new plants carry?',
          replies: ['Nothing; roots are new', 'Only a weaker form of it', 'The same virus, because a cutting is a clone'],
          right: 2,
          why: 'A clone copies everything, including a disease in the plant sap. That is why nurseries start from clean, healthy stock.',
        },
      },
      {
        note: {
          prompt: 'Pick a plant you know and write which kind of cutting you would take, in which season, and one thing you would do to keep it from drying out.',
          example: 'Rosemary, semi-hardwood in late summer, under a clear dome.',
        },
      },
      { pause: PAUSE },
      { say: 'Sharp tool, node, strip, dip, stick, humidity. Run that in your head until it is a reflex.' },
    ],
    recap: [
      'A cutting is a clone. Softwood roots fast; semi-hardwood and hardwood are tougher and slower.',
      'Cut just below a node, strip lower leaves, dip in hormone from a separate dish, stick in airy mix, keep humid.',
      'IBA rooting hormone is quoted as percent or ppm: 1 percent is 10,000 ppm. Dilute with stock × volume = target × volume.',
      'Rotted bases mean a wet mix; shriveled cuttings mean dry air. A clone also copies a disease.',
    ],
    words: [
      { term: 'node', means: 'the spot on a stem where a leaf or bud attaches' },
      { term: 'callus', means: 'a lump of tissue that forms over a wound, where new roots may start' },
      { term: 'auxin', means: 'a plant hormone that helps roots form' },
      { term: 'IBA', means: 'indole-3-butyric acid, the usual active ingredient in rooting hormone' },
      { term: 'softwood cutting', means: 'a cutting of new, tender spring growth' },
      { term: 'hardwood cutting', means: 'a cutting of mature, leafless winter stems' },
    ],
    homework: {
      deed: 'Root three cuttings from a plant you can reach',
      how: 'Choose a pothos, coleus, mint or similar easy plant. Cut three four-inch pieces just below a node, strip the lowest leaves, and stand them in a jar of water on a bright windowsill or stick them in damp perlite under a clear bag. Check every few days and write down when roots show.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'hort202-3',
    title: 'Grafting and budding',
    minutes: 13,
    goals: [
      'Name the scion, the rootstock and the union, and say why growers graft',
      'Describe how to make a whip-and-tongue graft',
      'Explain why the cambium layers must touch',
    ],
    steps: [
      {
        say: "Come over to the grafting bench. Marisol keeps her knives sharper than a barber's, and the tape is already cut.",
        board: {
          title: 'HORT 202 · Lesson 3: Grafting and budding',
          lines: [
            'Scion on rootstock: two plants made one',
            'Why growers graft',
            'The cambium match',
            'Whip-and-tongue, bud grafts, and timing',
          ],
        },
      },
      { say: 'Grafting joins two plants. The scion is the top, a piece of the variety you want. The rootstock is the roots below. Where they meet is the union.' },
      {
        say: 'Why graft? Because the best top and the best roots are often not the same plant.',
        board: {
          title: 'Why graft',
          lines: [
            'Apples and many fruit trees do not come true from seed',
            'Rootstock can make the tree dwarf, hardy or disease-resistant',
            'Fruit starts sooner on a graft than on a seedling',
            'Grapes: American rootstocks resist the root pest phylloxera',
            'Tomatoes: grafted onto vigorous disease-resistant roots',
          ],
        },
      },
      { say: 'Rootstocks are named and numbered. For apples, M.9 is a dwarfing rootstock and gives a small tree you can pick from the ground.' },
      { say: 'A graft works only if the plants knit. The key is the cambium, a thin green layer under the bark that makes new tissue. The two must touch.' },
      { say: 'When they touch, callus grows across the join, and new wood and bark reconnect the pipes. If they do not touch, the scion dries out and dies.' },
      {
        check: {
          ask: 'A grafter pushes a scion against a rootstock, but only bark touches bark on the outside. Why will the graft likely fail?',
          replies: ['The wood is too hard', 'The cambium layers do not meet, so the two cannot knit', 'It needs more leaves'],
          right: 1,
          why: 'Only the cambium makes the new tissue that fuses the two. If the two green layers do not touch, nothing connects them.',
        },
      },
      {
        say: 'The classic dormant graft is the whip-and-tongue. It suits scion and rootstock of nearly the same thickness, about pencil size.',
        board: {
          title: 'Whip-and-tongue graft',
          lines: [
            '1. One long slanting cut on each, 2–3 × the wood\'s width',
            '2. A short slit into each cut face, about a third down',
            '3. Slide the tongues together, interlocked',
            '4. Match the cambium on at least one side',
            '5. Wrap tight with grafting tape, leave buds free',
          ],
        },
      },
      { say: 'Always cut away from your body and your free hand. A grafting knife is sharp enough to hurt you before you notice.' },
      {
        say: 'Timing is the other half. Cut scion wood while dormant in winter and keep it cool and damp. Graft in late winter, as the rootstock starts to wake.',
        board: {
          title: 'Bud grafting (budding)',
          lines: [
            'Uses one bud instead of a whole scion: saves wood',
            'Summer, when the bark "slips" off easily',
            'T-budding: a T-cut in the bark; slide the bud in; wrap',
            'Used for roses, peaches and citrus',
            'The bud sprouts the next spring, after the top is cut',
          ],
        },
      },
      { say: 'After grafting: keep the union above the soil line. Bury it and the scion grows roots of its own, and you lose the dwarfing and the hardiness.' },
      { say: 'Cut off any shoots from the rootstock below the union. They are suckers, they grow fast, and they will steal from the graft.' },
      {
        lab: {
          title: 'A whip-and-tongue graft at the bench',
          at: 1,
          intro: 'Come to the grafting bench. Marisol hands you a rootstock whip and a dormant apple scion. Make your graft slowly and cleanly.',
          steps: [
            {
              do: 'Choose the scion',
              ask: 'The rootstock is a little under pencil thick. Which scion do you pick?',
              replies: ['One about the same thickness', 'One much thicker', 'One much thinner than a matchstick'],
              right: 0,
              why: 'Matching thickness lets the cambium rings line up. A much thicker or thinner scion leaves too little contact.',
            },
            {
              do: 'Make the slanting cut',
              see: 'You slice the end of the rootstock in one stroke, about two to three times as long as the wood is wide. A clean face shows a thin green line along the edge. That is the cambium.',
            },
            {
              do: 'Cut the tongue in each piece',
              see: 'A short slit goes down into each cut face, about a third of the way from the tip. Slide the two together and the tongues lock like fingers.',
            },
            {
              do: 'Line them up',
              ask: 'The scion is slightly thinner than the rootstock. How do you line them up?',
              replies: ['Center it so there is a gap on both sides', 'Line up the cambium on one side exactly', 'Leave the cambium out of contact'],
              right: 1,
              why: 'With unequal widths you cannot match both sides, so match one side exactly. That guarantees the two green layers touch.',
            },
            {
              do: 'Wrap with grafting tape',
              see: 'You wrap from the bottom, snug and overlapping, leaving the buds free. Marisol labels it with the variety and the date.',
            },
          ],
          record: 'In your own words: what are the three things you would check before wrapping a graft?',
          after: 'In about a month, if the union took, the bud swells and breaks. Nurseries do this thousands of times a winter.',
        },
      },
      {
        check: {
          ask: 'A gardener plants a grafted dwarf apple with the union two inches below the soil. What is likely to happen?',
          replies: ['Nothing; the union can be anywhere', 'The scion may root, and the tree may lose its dwarfing', 'The rootstock will die at once'],
          right: 1,
          why: 'Buried scion wood can form its own roots. Then the tree grows to its natural, large size and the rootstock\'s effect is lost.',
        },
      },
      {
        solve: {
          title: 'How many trees from a graft batch?',
          prompt: 'A nursery grafts 200 rootstocks. 85 percent of grafts take. Then 4 percent of the living trees die the first season. How many trees are left?',
          answer: 163,
          tolerance: 1,
          unit: 'trees',
          hints: [
            'First: 200 × 0.85 grafts that take.',
            '170 trees take; 4 percent of them die, so 96 percent remain. 170 × 0.96 = ?',
          ],
          solution: '200 × 0.85 = 170 grafts take. 4 percent of those die, so 170 × 0.96 = 163.2. About 163 trees.',
          after: 'Nurseries plan their order with numbers like these: sell what survives.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why must the cambium of the scion touch the cambium of the rootstock?',
          look: ['cambium', 'new tissue', 'connect', 'callus'],
          model: 'The cambium is the layer that makes new wood and bark. Where the two cambium layers touch, callus grows across and rebuilds the connecting tissue, so water and sugar flow between scion and rootstock.',
        },
      },
      { pause: PAUSE },
      { say: 'A graft is a quiet bet: a clean cut, a tight wrap, and a month of patience.' },
    ],
    recap: [
      'A graft joins a scion (the top variety) to a rootstock (the roots); the join is the union.',
      'Growers graft for true-to-type fruit, dwarfing, hardiness and disease resistance.',
      'The cambium layers must touch. For whip-and-tongue, use matching thickness and line up at least one side.',
      'Graft dormant wood in late winter; bud in summer when bark slips. Keep the union above ground and remove rootstock suckers.',
    ],
    words: [
      { term: 'scion', means: 'the piece of the desired variety that forms the top of a graft' },
      { term: 'rootstock', means: 'the root system, with a short trunk, that a scion is grafted onto' },
      { term: 'graft union', means: 'the place where scion and rootstock are joined' },
      { term: 'cambium', means: 'the thin green layer under bark that makes new wood and bark' },
      { term: 'budding', means: 'a graft that uses a single bud instead of a piece of stem' },
      { term: 'sucker', means: 'a shoot that grows from the rootstock below the union' },
    ],
    homework: {
      deed: 'Watch a grafting demonstration and write the steps',
      how: 'Find a video from a university extension service or a nursery showing a whip-and-tongue graft. Watch it twice. Write the steps in your own words and note where the cambium shows. If you can, practice the cut on two willow twigs from the yard.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'hort202-4',
    title: 'Layering, division and tissue culture',
    minutes: 13,
    goals: [
      'Say how layering, runners and division make new plants',
      'Describe the four stages of tissue culture',
      'Choose the right propagation method for a given plant',
    ],
    steps: [
      {
        say: "Last lesson was precision with a knife. Today is the gentle end of propagation, and then a leap into the laboratory.",
        board: {
          title: 'HORT 202 · Lesson 4: Layering, division, tissue culture',
          lines: [
            'Layering: roots form while still on the parent',
            'Division: split a clump',
            'Tissue culture: thousands from a few cells',
            'Choosing the right method',
          ],
        },
      },
      { say: 'Layering is the safest trick in propagation. The new plant makes roots while it is still attached to the parent, which keeps feeding it.' },
      {
        say: 'Layering has three common forms.',
        board: {
          title: 'Layering',
          lines: [
            'Simple: bend a low stem, wound it, bury it, pin it down',
            'Tip layering: blackberry tips root where they touch soil',
            'Air layering: ring the stem, wrap moist moss, seal in plastic',
            'Cut it free once roots fill the wrap or the soil',
          ],
        },
      },
      { say: 'Strawberries and spider plants do it themselves. Runners carry little plantlets on a long stem. Pin one into a pot and cut the runner once it roots.' },
      {
        say: 'Division is the easiest of all. Dig up a crowded clump and split it, so each piece has roots and buds or shoots.',
        board: {
          title: 'Division',
          lines: [
            'Hosta, daylily, ornamental grass, iris, mums',
            'Every 3–5 years, or when the middle dies out',
            'Spring or fall, when the plant is not blooming',
            'Each piece needs roots and at least one bud or shoot',
            'Potatoes: cut seed pieces with 1–2 eyes each',
          ],
        },
      },
      {
        check: {
          ask: 'A hosta clump has grown huge and bare in the middle. Which method is the simplest way to make more plants?',
          replies: ['Tissue culture', 'Division: dig it and split it into pieces with roots and buds', 'T-budding in summer'],
          right: 1,
          why: 'Hosta, daylily and similar perennials form clumps. Splitting each clump gives pieces that already have roots and buds. Tissue culture is overkill here.',
        },
      },
      { say: 'Now the laboratory. Tissue culture, also called micropropagation, grows plants from tiny pieces on a gel inside sterile jars.' },
      {
        say: 'The gel holds minerals, sugar, vitamins and plant hormones. One shoot tip can become thousands of identical plants, clean if the start was.',
        board: {
          title: 'The four stages',
          lines: [
            '1. Establish: a clean shoot tip into a sterile jar',
            '2. Multiply: split the new shoots over and over',
            '3. Root: move shoots to a rooting gel',
            '4. Acclimate: move to mix under humidity and harden',
          ],
        },
      },
      { say: 'Hormones steer it. More cytokinin than auxin pushes shoots to multiply. More auxin pushes roots to form. That balance was worked out in the 1950s.' },
      { say: 'Everything must be sterile. The sugary gel feeds bacteria and mold faster than a plant, so workers wash the tissue and sterilize their tools.' },
      { say: 'Tissue culture is used for orchids, bananas, strawberries and seed potatoes, wherever a business needs thousands of identical, clean plants.' },
      {
        solve: {
          title: 'Multiplying shoots',
          prompt: 'One shoot is cut into 5 shoots each cycle. A lab runs 4 cycles. How many shoots does it have at the end, starting from one?',
          answer: 625,
          unit: 'shoots',
          hints: [
            'Each cycle multiplies the count by 5. After one cycle there are 5.',
            'That is 5 × 5 × 5 × 5. Work it two at a time: 25, then 25 × 25.',
          ],
          solution: 'Each cycle multiplies by 5, so after 4 cycles there are 5⁴ = 5 × 5 × 5 × 5 = 625 shoots.',
          after: 'Exponential growth is why tissue culture is a business. A few more cycles and you have tens of thousands.',
        },
      },
      {
        lab: {
          title: 'From the jar to the mist bed',
          at: 2,
          intro: 'Come to the mist bed. A tray of rooted plantlets just came out of their jars. They are about to meet real air for the first time.',
          steps: [
            {
              do: 'Open a culture jar',
              see: 'The gel smells faintly sweet. Tiny plantlets stand upright, each with white roots in the gel. The leaves are pale and soft.',
            },
            {
              do: 'Rinse the gel off the roots',
              see: 'You rinse the sticky agar away with lukewarm water. Left on, it would feed mold on the new mix.',
            },
            {
              do: 'Plant them in mix under a humidity dome',
              ask: 'Why must the plantlets sit in high humidity for their first week or two?',
              replies: ['Their leaves have a thin waxy coat and lose water fast', 'They need to stay sterile forever', 'They cannot use light yet'],
              right: 0,
              why: 'Plants grown in a sealed jar have thin cuticles and leaky leaf pores. In dry air they wilt in minutes, so they must be toughened gradually.',
            },
            {
              do: 'Lift the dome a little more each day',
              see: 'By the end of ten days the dome is off. The new leaves are thicker and greener. This is acclimatization, and it is the stage where plants are most often lost.',
            },
          ],
          record: 'In your own words: why are plantlets from tissue culture so delicate when they leave the jar?',
          after: 'Hardening off plugs, seedlings and tissue culture follows the same rule: air, light and dryness a little at a time.',
        },
      },
      {
        say: 'Last, the real skill: choosing the method. Look at what you need and match it.',
        board: {
          title: 'Choosing a method',
          lines: [
            'Many plants, variety does not matter: seed',
            'Exact copy, easy to root: cuttings',
            'Exact copy of a tree, special roots: graft or bud',
            'Few plants, hard to root: layering',
            'A clump: division · thousands, clean: tissue culture',
          ],
        },
      },
      {
        check: {
          ask: 'A business wants 5,000 identical, disease-free strawberry plants a year. Which method fits best?',
          replies: ['Tissue culture', 'Seed', 'Air layering', 'Grafting onto a rootstock'],
          right: 0,
          why: 'Tissue culture makes thousands of clean, identical plants. Seed would give variable plants, and air layering and grafting are too slow and fiddly at this scale.',
        },
      },
      {
        note: {
          prompt: 'Pick three plants you know. For each, write which propagation method you would use and why.',
          example: 'A hosta by division; basil by cuttings; a named apple by grafting.',
        },
      },
      { pause: PAUSE },
      { say: 'You have the whole toolbox now. The craft is choosing the lightest tool that works.' },
    ],
    recap: [
      'Layering roots a stem while it is still attached: simple, tip or air layering. Runners are layering a plant does itself.',
      'Divide clumps in spring or fall so each piece has roots and a bud or shoot.',
      'Tissue culture runs establish, multiply, root, acclimate. Cytokinin pushes shoots, auxin pushes roots, and everything must be sterile.',
      'Choose a method by need: seed for numbers, cuttings for easy clones, grafts for trees, division for clumps, tissue culture for thousands.',
    ],
    words: [
      { term: 'layering', means: 'rooting a stem while it is still attached to the parent plant' },
      { term: 'runner', means: 'a creeping stem that grows plantlets, as in strawberry' },
      { term: 'division', means: 'splitting a clump into pieces that each have roots and shoots' },
      { term: 'tissue culture', means: 'growing plants from tiny pieces on sterile gel in jars; also micropropagation' },
      { term: 'cytokinin', means: 'a plant hormone that pushes shoots to multiply' },
      { term: 'acclimatization', means: 'gradually toughening plants for outdoor air after a sheltered start' },
    ],
    homework: {
      deed: 'Divide or layer a plant and note the method',
      how: 'Find a plant that spreads: a hosta, daylily, mint, strawberry or spider plant. Divide a clump so each piece has roots and a bud, or pin a runner to damp soil in a pot. Water it, label it with the date, and check in a week to see whether it has taken.',
    },
  },
];

export const EXAM = [
  {
    ask: 'Sweet pea seeds sit on damp paper and do not swell. What kind of dormancy is the likely cause, and the fix?',
    replies: ['A hard seed coat; nick or soak it', 'Needs cold; freeze it', 'Needs light; bury it deep', 'The seeds are always dead'],
    right: 0,
    why: 'A hard coat keeps water out. Scarifying with a file or soaking in warm water lets it in.',
  },
  {
    ask: 'You want 90 seedlings and your seed germinates at 75 percent. How many seeds should you sow?',
    replies: ['68', '90', '120', '150'],
    right: 2,
    why: 'Seeds = 90 ÷ 0.75 = 120. Sowing 90 would give only about 68 seedlings.',
  },
  {
    ask: 'What does it mean to stratify apple seeds?',
    replies: ['Chip the seed coat', 'Hold them in cold, damp conditions for weeks', 'Soak them in hot water', 'Plant them in full sun'],
    right: 1,
    why: 'Stratification imitates winter: a cold, damp spell that breaks the dormancy of many tree and perennial seeds.',
  },
  {
    ask: 'Why do growers pour rooting hormone into a separate dish rather than dipping cuttings into the jar?',
    replies: ['The hormone works faster that way', 'It keeps disease from spreading through the supply', 'The jar is too small for stems', 'It makes the hormone stronger'],
    right: 1,
    why: 'Dipping into the jar can contaminate all the hormone. A dish keeps the jar clean.',
  },
  {
    ask: 'You need 200 mL of a 2,000 ppm dip from a 10,000 ppm stock. How much stock do you measure?',
    replies: ['20 mL', '100 mL', '160 mL', '40 mL'],
    right: 3,
    why: '10,000 × V = 2,000 × 200, so V = 40 mL of stock, plus 160 mL of water.',
  },
  {
    ask: 'Why does a stem cutting with no roots need mist or a humid dome?',
    replies: ['Its leaves lose water and it cannot take any up yet', 'Roots grow only in water', 'Mist feeds it nitrogen', 'Cuttings need cold'],
    right: 0,
    why: 'Without roots, the cutting cannot replace water it loses from its leaves, so humid air protects it until roots form.',
  },
  {
    ask: 'In a graft, which layer must the scion and rootstock match?',
    replies: ['The outer bark', 'The pith at the center', 'The cambium', 'The tape'],
    right: 2,
    why: 'The cambium is the thin green layer that makes new tissue. If the two cambium layers touch, the graft can knit.',
  },
  {
    ask: 'A grafted dwarf apple is planted with its union buried below the soil. What may happen?',
    replies: ['The tree stays dwarf forever', 'Nothing at all', 'The scion roots and the tree may grow to full size', 'It grows no leaves'],
    right: 2,
    why: 'Buried scion wood can make its own roots. Then the tree escapes the dwarfing rootstock.',
  },
  {
    ask: 'A gardener wants more plants from a crowded daylily clump. Which is the simplest method?',
    replies: ['Tissue culture', 'Air layering', 'Grafting', 'Division'],
    right: 3,
    why: 'Daylilies grow in clumps. Digging and dividing gives pieces that already have roots and buds.',
  },
  {
    ask: 'In tissue culture, which hormone balance pushes shoots to multiply?',
    replies: ['More auxin than cytokinin', 'No hormones at all', 'Only gibberellin', 'More cytokinin than auxin'],
    right: 3,
    why: 'More cytokinin pushes shoot growth and multiplication; more auxin pushes roots to form.',
  },
];
