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
        say: 'There are two families of propagation. Seed usually mixes genes from two parents, so seedlings differ. A clone is an exact copy of one plant.',
        board: {
          title: 'Seed vs clone',
          lines: [
            'Seed: cheap, many at once, usually a little different',
            'Seed: can give new varieties and tough, varied plants',
            'Clone (cutting, graft, layer): an exact copy',
            'Apples do not come true from seed: the fruit is a surprise',
          ],
        },
      },
      { say: 'Self-pollinating tomatoes and lettuce come nearly true from seed. A named apple or rose is cloned. Marisol: sow an apple seed, expect a sour one.' },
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
      { say: 'Rooting hormone is an auxin, a kind of plant hormone that helps roots form. The usual one is IBA, indole-3-butyric acid.' },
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
              ask: 'Finn holds out the hormone jar. What is the safe way to dip?',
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
            'Tubers: potato seed pieces with 1–2 eyes each (no roots yet)',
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
  // ───────────────────────────── 5 ─────────────────────────────
  {
    id: 'hort202-5',
    title: 'Timing seeds backward from the last frost',
    minutes: 12,
    goals: [
      'Work out a sowing date by counting back from the last frost',
      'Spot damping-off, leggy seedlings and shock before they cost you a tray',
      'Harden seedlings off on a day-by-day schedule',
    ],
    steps: [
      {
        say: 'Welcome back to the Potting Gallery. In Lesson 1 you sowed a tray. Today you learn when to sow it, and how to bring it through to the garden.',
        board: {
          title: 'HORT 202 · Lesson 5: Seed timing',
          lines: ['Count backward from the last frost', 'Three seedling problems and their fixes', 'Hardening off, day by day', 'Keep a seed log'],
        },
      },
      { say: 'Every seed has a calendar. Sow too early and you hold crowded, leggy plants indoors. Sow too late and the crop misses its season.' },
      { say: 'Gardeners work from one anchor: the average date of the last spring frost. Your county extension office or a frost-date chart gives it for your area.' },
      { say: 'It is an average. A frost can still come a week later, so tender plants wait until after it, and you watch the forecast.' },
      {
        say: 'Seed packets speak in weeks before that date. You count backward on a calendar.',
        board: {
          title: 'Working backward',
          lines: ['Packet: sow indoors 6 weeks before last frost', 'Last frost date here: May 10', '6 weeks = 42 days', 'May 10 minus 42 days = March 29', 'Sow on March 29; plant out after frost'],
        },
      },
      { say: 'Not every crop waits for frost. Lettuce, kale and broccoli tolerate a light frost and can go out a few weeks early. Tomatoes and peppers cannot.' },
      {
        check: {
          ask: 'The last frost is June 1. A packet says sow 8 weeks before. About when do you sow?',
          replies: ['Early April', 'Early May', 'The first week of June', 'Mid-March'],
          right: 0,
          why: 'Eight weeks is 56 days. June 1 minus 56 days lands on April 6. Mid-March would be about ten weeks before, and early May only four.',
        },
      },
      {
        say: 'First, damping-off: a seedling pinches at the soil line, tips over and dies. Water molds in wet, cool, crowded mix cause it.',
        board: {
          title: 'Three seedling problems',
          lines: ['Damping-off: pinched stem; use clean trays, fresh mix', 'Water from below; give air; do not overwater', 'Leggy: tall, pale, floppy; too little light', 'Shock: wilting or bleaching after going outside', 'Cure for shock: harden off slowly'],
        },
      },
      { say: 'Leggy seedlings stretch toward weak light. A March windowsill is often too dim. A shop light two to four inches above the tops works.' },
      { say: 'Run the light about 14 to 16 hours a day on a cheap timer. Raise the light as the plants grow, so the leaves never touch it.' },
      {
        check: {
          ask: 'Your tomato seedlings are tall, pale and leaning toward the window. What is the best fix?',
          replies: ['Water them more', 'Put them in the freezer overnight', 'Add a light two to four inches above them', 'Bury them deeper in dry mix'],
          right: 2,
          why: 'Leggy growth means weak light. A close light for 14 to 16 hours gives sturdier plants. More water would add damping-off risk.',
        },
      },
      {
        say: 'Hardening off toughens plants. Indoor leaves are thin, so wind and direct sun can scorch them. Give them a little longer outdoors each day.',
        board: {
          title: 'A hardening-off week',
          lines: ['Days 1-2: shade, sheltered spot, 2 hours', 'Days 3-4: morning sun, 4 to 5 hours', 'Days 5-6: most of the day, in sun and wind', 'Day 7 or 8: out all day; plant on a cloudy day', 'Bring them in if frost or hard wind is forecast'],
        },
      },
      {
        solve: {
          title: 'Count back to the sowing date',
          prompt: 'Peppers: sow indoors 8 weeks before the last frost. Last frost is April 30. Which March date do you sow? Type the day number only.',
          answer: 5,
          unit: 'March (day)',
          hints: ['8 weeks is 56 days. Count back from April 30.', 'April 30 minus 30 days is March 31. You still have 26 days to go back.'],
          solution: 'April 30 minus 56 days: back 30 days is March 31, then 26 more is March 5. Sow on March 5.',
          after: 'Write that date on your calendar and set a reminder a week ahead.',
        },
      },
      {
        lab: {
          title: 'Reading a seedling rack',
          at: 0,
          intro: 'Come to the demonstration table. Marisol has three trays that went wrong. Tell me why.',
          steps: [
            { do: 'Look at the first tray', see: 'A few seedlings lie flat, their stems thin and brown at the soil line. The mix is soaked and a gray fuzz sits on the top.' },
            { do: 'Name the problem', ask: 'What is this, and what first step helps?', replies: ['Shock; water more', 'Damping-off; stop overwatering and give air', 'Leggy growth; fertilize heavily'], right: 1, why: 'Wet mix and stagnant air let water molds kill stems at the soil line. Water from below, let the top dry, and run a small fan.' },
            { do: 'Look at the second tray', see: 'The stems are three inches tall, thin and pale, and every plant leans toward the window.' },
            { do: 'Fix the third tray', ask: 'Leaves bleached white after one day outdoors in strong sun. How should these have been moved outside?', replies: ['All at once, to save time', 'Gradually, in shade first, over a week', 'Never; keep them indoors forever'], right: 1, why: 'Thin indoor leaves burn in direct sun. Shade first and a longer stay each day lets them grow a tougher surface.' },
          ],
          record: 'In your own words: which problem could you prevent with better timing, and which with better care?',
          after: 'Each of those trays could have been saved by a note in a log.',
        },
      },
      {
        say: 'Last habit: keep a seed log. The date sown, the lot, the days to sprout and how many survived. The next season you will not rely on memory.',
        board: {
          title: 'A seed log, one row a tray',
          lines: ['Crop and variety, seed lot or packet year', 'Date sown, number sown', 'Date first sprouts; count at 2 weeks', 'Date hardened off; date planted out', 'Notes: what went wrong'],
        },
      },
      {
        check: {
          ask: 'You sowed 72 cells and 54 plants reached the garden. What was the survival rate?',
          replies: ['54 percent', '75 percent', '133 percent', '18 percent'],
          right: 1,
          why: '54 divided by 72 is 0.75, or 75 percent. It is the number to put in the log and compare next year.',
        },
      },
      {
        note: {
          prompt: 'Pick a vegetable you might grow. Write its sowing date by counting back from your last frost, and one problem to watch for.',
          example: 'Tomato: sow six weeks before frost; watch for leggy plants.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Timing and care make seed propagation a plan. Good growers rarely guess about dates.' },
    ],
    recap: [
      'Count backward from the average last frost: weeks on the packet times seven days, then back on the calendar.',
      'Damping-off comes from wet, stagnant mix. Leggy seedlings come from weak light. Shock comes from moving outdoors too fast.',
      'Harden off over about a week: shade first, then sun and wind, a longer stay each day.',
      'A seed log turns a failed tray into a lesson you can use next season.',
    ],
    words: [
      { term: 'last frost date', means: 'the average date of the final spring frost in your area' },
      { term: 'damping-off', means: 'seedlings collapsing at the soil line from water molds in wet mix' },
      { term: 'leggy', means: 'tall, thin, pale growth from too little light' },
      { term: 'hardening off', means: 'toughening seedlings by giving them more outdoor time each day' },
      { term: 'survival rate', means: 'the percent of plants that live to the stage you count' },
    ],
    homework: {
      deed: 'Make a sowing calendar for three crops you could grow',
      how: '1. Look up your average last frost date (search for your county extension office or a frost-date chart). 2. Choose three crops and read how many weeks before frost each packet or extension page says to sow. 3. Count back on a calendar and write the three sowing dates and the hardening-off start dates. 4. Save it as a page or a spreadsheet and put the dates on your phone calendar.',
    },
  },

  // ───────────────────────────── 6 ─────────────────────────────
  {
    id: 'hort202-6',
    title: 'Fixing failed cuttings and comparing treatments',
    minutes: 13,
    goals: [
      'Diagnose why a cutting failed from what you can see',
      'Prepare a hormone dip from a stock solution',
      'Compare two treatments fairly with a small trial',
    ],
    steps: [
      {
        say: 'Back at the mist bed. In Lesson 2 you took cuttings. Today we look at the ones that fail, and learn to test what works.',
        board: {
          title: 'HORT 202 · Lesson 6: Cuttings in practice',
          lines: ['Read a failed cutting', 'Dilution on a new stock', 'A fair trial: change one thing', 'Counting and comparing results'],
        },
      },
      { say: 'A failed cutting tells you why if you look. The base, the leaves and the mix are three clues.' },
      {
        say: 'Here are the usual causes. Learn to read them from the clue, as a nurse reads a chart.',
        board: {
          title: 'Reading a failed cutting',
          lines: ['Black, mushy base: rot; mix too wet, tools dirty', 'Dry, crisp leaves: it dried out; mist missed it', 'Callus but no roots: too cold, or wrong wood', 'Leaves yellow and drop: low light or old cutting', 'Gray fuzz on leaves: mold; air too still, too wet'],
        },
      },
      { say: 'Before you blame the plant, check the basics: mix that drains, a clean blade and mist that reaches every leaf.' },
      { say: 'Callus without roots is common. The cut healed but roots did not start. Bottom heat of about 70 to 75 degrees Fahrenheit in the mix often helps.' },
      { say: 'Cleanliness stops many failures. Wipe knives and pruners with rubbing alcohol between plants, and use fresh, clean mix and trays.' },
      {
        check: {
          ask: 'A cutting has a firm white callus at its base but no roots after four weeks, and the mix is cold. What is the best next step?',
          replies: ['Give gentle bottom heat', 'Soak it in a bucket', 'Dip it in bleach', 'Cut it shorter and leave it as is'],
          right: 0,
          why: 'Callus shows the plant is alive and trying. Many species need warm mix to start roots. Soaking or bleach would harm it.',
        },
      },
      { say: 'Now hormone work on a new bottle. Many liquid concentrates are sold as a percent, and the label gives the dilution. The label always comes first.' },
      {
        say: 'You use the same formula as before, stock times volume equals target times final volume. Try one with a different stock strength.',
        board: {
          title: 'Dilution, one more time',
          lines: ['Stock x V = target x final volume', 'Stock 8,000 ppm; target 2,000 ppm; final 400 mL', '8,000 x V = 2,000 x 400', 'V = 800,000 / 8,000 = 100 mL of stock', 'Add 300 mL of water'],
        },
      },
      {
        solve: {
          title: 'A weaker dip from a new stock',
          prompt: 'Your stock is 5,000 ppm IBA. You need 300 mL of a 1,000 ppm dip for soft cuttings. How many mL of stock?',
          answer: 60,
          unit: 'mL',
          hints: ['5,000 x V = 1,000 x 300.', 'V = 300,000 / 5,000.'],
          solution: '5,000 x V = 1,000 x 300, so V = 60 mL of stock. Add 240 mL of water for 300 mL in all.',
          after: 'Wear gloves, and always label the bottle with strength and date.',
        },
      },
      { say: 'Does hormone really help? Do not guess. A trial answers it. Change one thing, keep everything else the same.' },
      {
        say: 'A fair trial has a few rules. People often skip them, then believe a result that was just luck.',
        board: {
          title: 'A fair trial',
          lines: ['Change one thing: hormone or none', 'Same plant, same mix, same place, same day', 'At least 10 to 20 cuttings in each group', 'Label each group; count on a fixed date', 'Rooted percent = rooted / stuck x 100'],
        },
      },
      {
        check: {
          ask: 'Group A has hormone and sits in a warm room. Group B has none and sits in a cold hall. Why is the trial weak?',
          replies: ['It has too few labels', 'Two things differ, so you cannot tell which caused the result', 'Hormone cannot be tested', 'Group A is too big'],
          right: 1,
          why: 'Both the hormone and the temperature changed. If A rooted better you cannot say why. Change only one thing at a time.',
        },
      },
      {
        lab: {
          title: 'The hormone trial at the mist bed',
          at: 2,
          intro: 'Come to the mist bed. Finn ran a trial on coleus: 20 cuttings dipped, 20 left plain. Count with me.',
          steps: [
            { do: 'Check the labels', see: 'Two trays side by side. Tray A says "IBA, 1,000 ppm", tray B says "no dip". Same mix, same shelf, stuck the same day.' },
            { do: 'Pull the cuttings from tray A', see: 'You tip each cutting out gently. Seventeen have roots an inch or more long. Three have none.' },
            { do: 'Count tray B', see: 'In tray B, fourteen cuttings have roots, though shorter and fewer. Six are bare.' },
            { do: 'Work out the difference', ask: 'Tray A rooted 17 of 20 and tray B 14 of 20. What are the rooted percents?', replies: ['85 and 70 percent', '17 and 14 percent', '70 and 85 percent'], right: 0, why: '17 / 20 = 0.85 and 14 / 20 = 0.70. The rate with hormone is 15 points higher; roots were also longer.' },
            { do: 'Decide what it means', ask: 'With only 20 cuttings each, what can you honestly say?', replies: ['Hormone proved best forever', 'Hormone helped here; repeat before trusting it widely', 'The trial means nothing'], right: 1, why: 'Small trials give hints. A repeat with the same result is far stronger evidence.' },
          ],
          record: 'In your own words: why do you label the trays and count on a fixed date?',
          after: 'Good growers trust a log, not a feeling.',
        },
      },
      {
        say: 'Easy plants like coleus or mint root with or without hormone. It matters most for slow, woody ones like holly or rosemary.',
        board: {
          title: 'Hormone: who needs it',
          lines: ['Easy: coleus, mint, pothos; often roots in water', 'Medium: geranium, hydrangea; hormone helps speed', 'Slow, woody: holly, rosemary, boxwood; helps a lot', 'Powder, gel or liquid: follow the label', 'Throw out leftover dip; never return it to the jar'],
        },
      },
      {
        explain: {
          ask: 'In your own words: how would you set up a fair test of rooting in water against rooting in potting mix?',
          look: ['same', 'plant', 'label', 'count', 'one'],
          model: 'Take cuttings from one plant, ten into water and ten into mix. Change only the medium. Keep light and temperature the same, label both groups, and count the rooted ones on a set date.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'A trial turns an opinion into a number you can trust. That habit will serve you in any trade.' },
    ],
    recap: [
      'Read the clue: black mush is rot, dry crisp leaves mean it dried out, callus alone often means too cold.',
      'Dilute with stock x volume = target x final volume, and always read the label first.',
      'A fair trial changes one thing, uses 10 to 20 cuttings a group, and counts on a fixed date.',
      'A small trial gives a hint, not proof. Repeat it before you rely on the result.',
    ],
    words: [
      { term: 'callus', means: 'the healing tissue that forms over a cut before roots appear' },
      { term: 'bottom heat', means: 'gentle warmth under the rooting mix to speed root growth' },
      { term: 'ppm', means: 'parts per million; a way to say how strong a solution is' },
      { term: 'trial', means: 'a test that changes one thing and compares the result' },
      { term: 'control', means: 'the group left untreated, kept for comparison' },
    ],
    homework: {
      deed: 'Run a small rooting trial: water against mix',
      how: '1. Choose an easy plant you own (pothos, coleus, mint or spider plant). 2. Cut 6 matching pieces and put 3 in a jar of water and 3 in damp mix in a cup. 3. Label both, put them side by side on a bright sill, and keep a log. 4. After two to three weeks, count rooted ones in each and write the percents.',
    },
  },

  // ───────────────────────────── 7 ─────────────────────────────
  {
    id: 'hort202-7',
    title: 'Making grafts take: wood, cuts and care',
    minutes: 13,
    goals: [
      'Collect, store and size scion wood correctly',
      'Judge a graft cut and a wrapped union',
      'Look after a new graft and remove suckers',
    ],
    steps: [
      {
        say: 'Over to the grafting bench. You know the whip-and-tongue cut. Today is what decides whether it takes: the wood, the cut and the weeks after.',
        board: {
          title: 'HORT 202 · Lesson 7: Grafts that take',
          lines: ['Scion wood: when, how and where to keep it', 'Judging the cut and the wrap', 'Aftercare: shoots, suckers, the union', 'Why compatibility limits you'],
        },
      },
      { say: 'Scion wood is cut in winter while the tree is dormant. Pick last summer\'s growth, about pencil thick, with plump buds from a healthy tree.' },
      { say: 'Keep it cold and slightly damp until you graft. Wrap the sticks in damp paper towel in a sealed bag, label them, and store them in the refrigerator.' },
      { say: 'The rootstock wakes up later. Graft in late winter or early spring, just before the buds swell, with the scion still dormant.' },
      {
        say: 'A scion piece normally carries three or four buds. Count and plan before you cut.',
        board: {
          title: 'Cutting up scion wood',
          lines: ['Use firm, pencil-thick wood from last year', 'Discard the thin, soft tip', 'Each piece: 3 or 4 buds, about 6 in', 'Slanted cut at the bottom, just below a bud', 'Mark which end is up'],
        },
      },
      {
        solve: {
          title: 'How many scions from one stick?',
          prompt: 'A scion stick is 30 inches long. You discard the thin top 6 inches. Each scion piece is 6 inches. How many pieces do you get?',
          answer: 4,
          unit: 'pieces',
          hints: ['Subtract the discarded tip first.', '24 inches divided by 6 inches.'],
          solution: '30 minus 6 leaves 24 inches. 24 divided by 6 is 4 pieces.',
          after: 'Cut a few extra pieces in case a bud is dead or the cut goes wrong.',
        },
      },
      { say: 'Now the join. The cambium is the thin green layer under the bark. If the scion\'s cambium touches the rootstock\'s, they knit. If not, they both die.' },
      { say: 'If the scion is thinner than the stock, slide it to one side so cambium lines up on that side. The edges matter more than the middle.' },
      {
        check: {
          ask: 'A rootstock is thicker than the scion. How do you line them up?',
          replies: ['Center the scion exactly', 'Slide the scion to one edge so the cambium touches on that side', 'Leave a gap and fill it with tape', 'Turn the scion upside down'],
          right: 1,
          why: 'The cambium is a thin ring at the edge. Matching one side keeps live tissue touching. Centering leaves both sides short.',
        },
      },
      {
        say: 'The wrap keeps the cut from drying and holds it tight. Stretch the tape as you wind it, from the bottom up, and cover all the cut surfaces.',
        board: {
          title: 'A good graft union',
          lines: ['Cuts smooth, made in one stroke', 'Cambium touching on at least one side', 'Wrapped snug from bottom to top', 'Scion tip sealed with wax or tape', 'Label with variety and date'],
        },
      },
      {
        lab: {
          title: 'Judging grafts at the bench',
          at: 1,
          intro: 'Come to the grafting bench. Marisol has three grafts made a month ago. Judge each one.',
          steps: [
            { do: 'Look at the first graft', see: 'Buds on the scion are green and swelling. The tape is snug. A thin line of callus shows at the join.' },
            { do: 'Decide its status', ask: 'This graft is most likely:', replies: ['Dead', 'Taking well', 'Too new to tell at all'], right: 1, why: 'Green swelling buds and callus at the join mean the two sides are connected. Keep it protected and watch it.' },
            { do: 'Look at the second graft', see: 'The scion bud opened a little and then shriveled. Under the tape the cut is brown and dry, and a gap shows on one side.' },
            { do: 'Find the cause', ask: 'Why did the second graft fail?', replies: ['Too much water in the tape', 'The cambium did not touch, or the cut dried out', 'The variety is wrong'], right: 1, why: 'Buds can open on stored energy even when the join has failed. A gap or a dried cut cuts the supply, and the shoot dies.' },
            { do: 'Look at the third graft', see: 'Below the union, the rootstock has pushed out a vigorous green shoot with big leaves.' },
            { do: 'Handle the sucker', ask: 'What should you do with the shoot below the join?', replies: ['Let it grow, it helps', 'Cut it off cleanly', 'Wrap it with tape'], right: 1, why: 'Rootstock shoots take the energy and grow into the wrong variety. Remove them as soon as you see them.' },
          ],
          record: 'In your own words: how can you tell a graft that is taking from one that has failed?',
          after: 'Grafting rewards patience and clean work.',
        },
      },
      {
        say: 'Aftercare matters. Shelter the graft from hard sun and wind. Check weekly, remove suckers, and loosen the tape when the stem swells.',
        board: {
          title: 'Aftercare for a new graft',
          lines: ['Weeks 1-4: shelter from hard sun and wind', 'Water the stock; do not soak the union', 'Remove suckers below the union', 'Cut or loosen tape when the stem swells', 'Keep the union above the soil line'],
        },
      },
      { say: 'Practice makes the cut. Marisol cuts a hundred a winter, and each one gets faster and cleaner than the last.' },
      { say: 'Keep the union above ground. If soil covers it on a dwarfing apple, the scion may root, and the tree can lose its dwarf effect.' },
      { say: 'Last: compatibility. Grafts work among closely related plants, usually the same species or genus. An apple takes on apple or crabapple, not on an oak.' },
      {
        check: {
          ask: 'Which graft is most likely to work?',
          replies: ['A pear scion on an oak stock', 'A peach scion on a cherry stock', 'An apple scion on an apple rootstock', 'A tomato scion on a maple'],
          right: 2,
          why: 'Close relatives share tissue that can knit. Apple on apple rootstock is the standard. Peach on cherry is a different species and often fails.',
        },
      },
      {
        note: {
          prompt: 'Write the steps you would follow from collecting scion wood to checking the graft, in your own words.',
          example: 'Cut dormant wood, store cool, graft late winter, wrap, protect, remove suckers.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
    ],
    recap: [
      'Cut scion wood while dormant, store it damp and cold, and graft in late winter or early spring.',
      'The cambiums must touch. If the stock is thicker, line them up on one side.',
      'A good wrap holds the cut tight and moist. A gap or a dried cut kills the graft even if buds open.',
      'Remove suckers, keep the union above the soil, and only graft close relatives.',
    ],
    words: [
      { term: 'scion wood', means: 'dormant twigs saved to be grafted onto a rootstock' },
      { term: 'cambium', means: 'the thin green growing layer under the bark that must touch to knit' },
      { term: 'sucker', means: 'a shoot growing from the rootstock below the graft' },
      { term: 'union', means: 'the spot where scion and rootstock join' },
      { term: 'compatible', means: 'closely enough related for a graft to take' },
    ],
    homework: {
      deed: 'Practice graft cuts on twigs and judge them',
      how: '1. Cut four pencil-thick twigs of the same kind from a tree or shrub (willow, apple, forsythia) with permission. 2. With a sharp, clean knife, cut two matching slanted faces for a whip graft, cutting away from your hands on a steady board, and keep fingers behind the blade. 3. Hold the pieces together and look at whether the green cambium lines up. 4. Photograph the cuts and write what you would change.',
    },
  },

  // ───────────────────────────── 8 ─────────────────────────────
  {
    id: 'hort202-8',
    title: 'Planning a propagation year',
    minutes: 12,
    goals: [
      'Match each method to its best season on a yearly calendar',
      'Choose a method for a realistic list of plants',
      'Work out how many trays or cuttings an order needs',
    ],
    steps: [
      {
        say: 'You have all the tools now. Today you plan a whole year, as a nursery manager must.',
        board: {
          title: 'HORT 202 · Lesson 8: A propagation year',
          lines: ['Each method has its season', 'Choose by plant, scale and speed', 'Count tray and cutting needs', 'Keep records so next year is easier'],
        },
      },
      { say: 'Every method has a best season. Work with the plant\'s own rhythm and you spend less effort and lose fewer plants.' },
      {
        say: 'Here is a rough yearly calendar for a temperate climate. Local timing shifts, so check your extension office.',
        board: {
          title: 'A yearly calendar',
          lines: ['Winter: hardwood cuttings; collect scion wood', 'Late winter: grafting; start slow seeds indoors', 'Spring: seeds, softwood cuttings, division', 'Summer: semi-hardwood cuttings; layering', 'Fall: division, hardwood cuttings, seed collecting'],
        },
      },
      { say: 'Fall is also the time to collect seed from plants that will come true, and to start cold-needing seeds so winter does the stratifying for you.' },
      {
        check: {
          ask: 'It is mid-January. Which job fits the season best?',
          replies: ['Take softwood cuttings of coleus outdoors', 'Divide spring bulbs in flower', 'Cut dormant scion wood for grafting', 'Layer a rose stem in summer heat'],
          right: 2,
          why: 'Dormant scion wood is collected in winter. Softwood cuttings, flowering divisions and summer layering belong to other seasons.',
        },
      },
      { say: 'Now choose a method for a list of plants. Ask three things: do you need an exact copy, how many do you need, and how fast?' },
      {
        say: 'Run the list through that test. Many choices are easy once you ask.',
        board: {
          title: 'Choosing for a list',
          lines: ['100 marigolds, any mix: seed', '30 coleus, same colors: cuttings', 'A named apple tree: graft or bud', 'A big hosta clump: division', 'A rare rhododendron, one plant: layering'],
        },
      },
      {
        check: {
          ask: 'A customer wants six plants identical to one prized red geranium. Which method?',
          replies: ['Seed from its flowers', 'Stem cuttings', 'Grafting onto an oak', 'Waiting for it to self-seed'],
          right: 1,
          why: 'Seed would give varied colors. Cuttings copy the parent exactly and geraniums root easily.',
        },
      },
      { say: 'Next, numbers. A buyer orders plants, but not all your seedlings or cuttings survive. You need extra at the start.' },
      {
        say: 'Work backward from the order. Divide by the survival rate, then count trays.',
        board: {
          title: 'From order to trays',
          lines: ['Plants to deliver: 360', 'Expected survival: 80 percent (0.80)', 'Start with 360 / 0.80 = 450 plants', 'A tray holds 72 cells', 'Trays = 450 / 72 = 6.25, so 7 trays'],
        },
      },
      {
        solve: {
          title: 'How many trays?',
          prompt: 'An order is for 540 plants. You expect 90 percent to survive. Trays hold 72 cells. How many trays do you start? Round up to whole trays.',
          answer: 9,
          unit: 'trays',
          hints: ['Start with 540 divided by 0.90 plants.', '600 plants divided by 72 per tray is 8.33; trays come whole.'],
          solution: '540 / 0.90 = 600 plants to start. 600 / 72 = 8.33, and you cannot sow a third of a tray, so 9 trays.',
          after: 'Always round up, never down.',
        },
      },
      {
        lab: {
          title: 'Match the plant to the method',
          at: 0,
          intro: 'Come to the demonstration table. Marisol laid out five plant cards and five trays. Match them.',
          steps: [
            { do: 'Read the first card', see: 'It says: wild lupine, hard seed coat, cold needed. Beside it a tray with a file and damp sand.' },
            { do: 'Match the method', ask: 'What prepares lupine seed best?', replies: ['Nick or soak the coat, then sow', 'Take stem cuttings', 'Graft it onto a rootstock'], right: 0, why: 'Hard-coated seed needs the coat broken so water can enter. Lupines do not graft or root from stems well.' },
            { do: 'Read the second card', see: 'It reads: named pear, grown for fruit, wanted in ten copies. A bundle of dormant scions lies next to it.' },
            { do: 'Choose its method', ask: 'How do you make ten copies of this pear?', replies: ['Sow its seeds', 'Graft scions onto pear rootstocks', 'Divide the trunk'], right: 1, why: 'Seed would not come true, and a trunk cannot be divided. Grafting copies the variety onto suitable roots.' },
            { do: 'Read the third card', see: 'It reads: spider plant with long runners with small plants on them. A pot of damp mix stands waiting.' },
            { do: 'Pin a plantlet', see: 'You press one plantlet onto the mix with a bent wire. In a few weeks roots will form and you can cut the runner.' },
          ],
          record: 'In your own words: which method did you find easiest to match, and why?',
          after: 'Matching method to plant is most of the craft.',
        },
      },
      { say: 'Timing is part of the skill too. A cutting taken in the wrong month can fail with perfect technique.' },
      { say: 'Records close the loop. Keep one sheet a batch: method, date, number started, number that lived, and what you would change.' },
      { say: 'In a year you will know your own survival rates, and your orders will be exact.' },
      {
        explain: {
          ask: 'In your own words: how would you decide on a method for a plant you have never propagated?',
          look: ['copy', 'many', 'season', 'extension', 'trial'],
          model: 'I would ask whether I need an exact copy, how many I need, and what season it is. I would check an extension guide for that plant and try a small trial first.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next you move from practice to the working nursery. The same skills, with real orders.' },
    ],
    recap: [
      'Each method has a season: hardwood in winter, grafts in late winter, seeds and softwood in spring, semi-hardwood in summer, division in fall.',
      'Choose by whether you need an exact copy, how many, and how fast.',
      'Work from the order: divide by survival rate, then divide by cells a tray and round up.',
      'A one-sheet record per batch makes next year\'s numbers exact.',
    ],
    words: [
      { term: 'survival rate', means: 'the share of plants that live from start to delivery' },
      { term: 'cell tray', means: 'a tray of small cells, often 72, for growing plugs' },
      { term: 'true to type', means: 'coming out the same as its parent' },
      { term: 'batch', means: 'one group started together and tracked as one' },
    ],
    homework: {
      deed: 'Plan a year of propagation for five plants you know',
      how: '1. List five plants you grow or would like to grow. 2. For each, write the method you would use and the season. 3. Look up each one on a university extension page to check. 4. Make a 12-month chart in a spreadsheet or on paper showing when each job happens, and save it.',
      link: 'https://www.extension.org',
    },
  },
  // ───────────────────────────── 9 ─────────────────────────────
  {
    id: 'hort202-9',
    title: 'The seed order and the germination log',
    minutes: 13,
    goals: [
      'Read a seed tag and know what each line tells you',
      'Work out how many seeds and packets an order needs',
      'Write a clear order message to a manager',
    ],
    steps: [
      {
        say: 'Welcome to the working half of the course. Today you do what a nursery hand does every winter: work out the seed order.',
        board: {
          title: 'HORT 202 · Lesson 9: The seed order',
          lines: ['The case: a market farm needs 1,500 pepper plants', 'Read the seed tag', 'Order math in a spreadsheet', 'Tell the manager what you need'],
        },
      },
      { say: 'Here is the case. Dana runs a small market farm with a greenhouse. She asks you: how many pepper seeds do we order to grow 1,500 plants?' },
      {
        say: 'Start with the tag. Every packet tells you what you are buying, and a good grower reads all of it.',
        board: {
          title: 'Reading a seed tag',
          lines: ['Crop and variety name', 'Lot number: for tracing a problem', 'Germination percent and the test date', 'Seed count or weight in the packet', 'Days to maturity, spacing, sowing notes'],
        },
      },
      { say: 'In the U.S., seed sold across state lines carries its germination percent and test date. Old seed from a drawer may sprout well below its label.' },
      { say: 'Some seed is treated with fungicide and dyed pink, blue or green. Wear gloves, wash up, and never eat treated seed or feed it to animals.' },
      {
        check: {
          ask: 'A packet of seed is dyed bright pink. What does that tell you?',
          replies: ['It is a special flower variety', 'It was treated with a chemical, so handle with gloves', 'It is organic', 'It is extra fresh'],
          right: 1,
          why: 'Dye is a warning that the seed carries a fungicide. Handle it with care and keep it from children, pets and food.',
        },
      },
      {
        say: 'Now the math. Growers put it in a spreadsheet, such as Excel or Google Sheets, so a change of one number updates the whole order.',
        board: {
          title: 'Order math in a sheet',
          lines: ['A: Plants wanted = 1,500', 'B: Germination on tag = 75 percent (0.75)', 'C: Seeds to sow = A / B = 2,000', 'D: Seeds per packet = 500; price $6', 'E: Packets = C / D = 4; cost = 4 x $6 = $24'],
        },
      },
      {
        solve: {
          title: 'Price the pepper order',
          prompt: 'Dana wants 1,500 pepper plants. The tag says 75 percent germination, 500 seeds a packet, $6 a packet. What does the seed cost, in dollars?',
          answer: 24,
          unit: 'dollars',
          hints: ['Seeds to sow = 1,500 divided by 0.75.', '2,000 seeds is four packets of 500. Four packets at $6.'],
          solution: '1,500 / 0.75 = 2,000 seeds. 2,000 / 500 = 4 packets. 4 x $6 = $24.',
          after: 'In a sheet that is one formula, so Dana can change the number of plants and see the cost.',
        },
      },
      {
        say: 'A careful grower adds a cushion. Some seedlings are lost to damping-off, bad cells or a dropped tray. Ten percent extra is common, never a guess.',
        board: {
          title: 'A cushion on the order',
          lines: ['Seeds to meet the count = plants / germination', '900 plants at 90 percent: 1,000 seeds', 'Cushion of 10 percent: 100 more seeds', 'Order 1,100 seeds', 'Round up to whole packets'],
        },
      },
      {
        check: {
          ask: 'You need 900 plants and the germination is 90 percent. You want a 10 percent cushion on top. About how many seeds?',
          replies: ['900', '1,000', '1,100', '1,200'],
          right: 2,
          why: '900 / 0.90 = 1,000 seeds to meet the count. Ten percent extra makes 1,100.',
        },
      },
      { say: 'Also compare prices by cost per thousand seeds, not by packet. A cheap packet may hold only 25 seeds, and a larger one hold 1,000.' },
      {
        lab: {
          title: 'Reading three seed tags',
          at: 0,
          intro: 'Come to the demonstration table. Marisol laid out three tags from three pepper seed lots. Pick the best buy.',
          steps: [
            { do: 'Read tag A', see: 'Lot 1188. Germination 92 percent, tested last month. 100 seeds for $4.50. Seeds are plain tan.' },
            { do: 'Read tag B', see: 'Lot 0204. Germination 61 percent, tested three years ago. 100 seeds for $2.00. A note: "packed for an earlier year".' },
            { do: 'Work out live seeds', ask: 'Plant all 100 seeds from each lot. Which is the safer buy for a big order?', replies: ['Tag A: about 92 sprouts for $4.50', 'Tag B: about 61 sprouts for $2.00', 'They are the same'], right: 0, why: 'B is cheaper per sprout, about 3.3 cents against 4.9, but it is old and may fall further. For a 1,500-plant order a reliable lot is worth a few dollars more.' },
            { do: 'Read tag C', see: 'Lot 7745. Germination 88 percent, seed dyed blue, a warning about handling.' },
            { do: 'Decide on handling', ask: 'What do you do before handling tag C?', replies: ['Put on gloves and wash hands after', 'Taste a seed to check', 'Nothing; blue is only color'], right: 0, why: 'Treated seed carries a fungicide. Gloves and washing keep it off your skin and mouth.' },
          ],
          record: 'In your own words: what three things on a tag decide whether you buy a lot?',
          after: 'Reading the tag well is what separates a careful order from a hopeful one.',
        },
      },
      { say: 'Seed also has a shelf life. Keep leftover seed cool, dry and labeled with its lot and date, and test it before you trust it next year.' },
      { say: 'Before the lab, one more habit: write the plan down, so you and Dana agree on the numbers before any money is spent.' },
      { say: 'Now tell Dana. A good order message is short: what you need, how many, from where, what it costs, and when it must arrive.' },
      {
        code: {
          title: 'The order message',
          kind: 'write',
          prompt: 'Write a short message to Dana asking her to approve the pepper seed order. Include the plants wanted, the germination rate, how many seeds and packets you need, and the cost.',
          starter: 'Hi Dana, I ordered some seeds. Thanks.',
          tests: [
            { name: 'Between 50 and 130 words', words: [50, 130] },
            { name: 'Mentions the germination rate', uses: 'germination', flags: 'i' },
            { name: 'Gives the cost with a dollar sign', uses: '\\$\\s?\\d' },
            { name: 'Mentions how many seeds or packets', uses: 'packets?|seeds', flags: 'i' },
            { name: 'Asks for approval', uses: 'approv|\\bok\\b|okay|confirm|let me know', flags: 'i' },
          ],
          hints: ['Open with the need: 1,500 pepper plants for spring.', 'Then give the numbers: 75 percent germination, 2,000 seeds, 4 packets, $24.', 'End by asking her to approve before you order.'],
          solution: 'Hi Dana, for the spring greenhouse we need 1,500 pepper plants. The seed tag shows 75 percent germination, so we should order 2,000 seeds, which is 4 packets of 500. The cost is $24 in all, and I can order today. I suggest adding one extra packet as a cushion for losses. Please approve and I will place the order so it arrives before our March sowing date. Thanks, Sam',
          after: 'Short, with numbers and a clear ask: a manager can say yes in thirty seconds.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why divide the plants you want by the germination rate to find seeds to buy?',
          look: ['germination', 'sprout', 'divide', 'fewer', 'percent'],
          model: 'Only a share of the seeds sprout, so you need more seeds than plants. Dividing the plants wanted by the germination rate gives how many seeds will produce that many.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Next, the cuttings house, where hygiene and records matter as much as skill.' },
    ],
    recap: [
      'A seed tag gives lot, germination percent, test date and count. Colored seed is treated, so wear gloves.',
      'Seeds to order = plants wanted / germination rate, plus a cushion of around ten percent.',
      'Compare lots by what a live sprout costs, not by the packet price alone.',
      'An order message is short, with the numbers, the cost, the date and a clear request to approve.',
    ],
    words: [
      { term: 'seed lot', means: 'a batch of seed from one source and harvest, with a number for tracing' },
      { term: 'treated seed', means: 'seed coated with a fungicide, often dyed so it is easy to see' },
      { term: 'cushion', means: 'extra seed or plants ordered to cover expected losses' },
      { term: 'spreadsheet', means: 'a program like Excel or Google Sheets that does math from cell formulas' },
    ],
    homework: {
      deed: 'Build a seed order sheet for a garden you could plant',
      how: '1. Choose three vegetables and decide how many plants of each you want. 2. Find the germination rate and seeds per packet and price from a seed catalog page or packet. 3. Put them in a Google Sheet or Excel with a formula for seeds and packets and the cost. 4. Add a 10 percent cushion and save the sheet.',
    },
  },

  // ───────────────────────────── 10 ─────────────────────────────
  {
    id: 'hort202-10',
    title: 'Running a cutting house: hygiene, cost and handoff',
    minutes: 13,
    goals: [
      'Run a morning check of a mist bed and a cutting house',
      'Work out what a rooted cutting costs',
      'Write a shift handoff a coworker can act on',
    ],
    steps: [
      {
        say: 'Today the case is a garden center. In March it must root 1,200 coleus and geranium cuttings for the spring sales. You are on the team.',
        board: {
          title: 'HORT 202 · Lesson 10: The cutting house',
          lines: ['Morning round: mist, mix, heat, disease', 'Hygiene and the safety data sheet', 'What a rooted cutting costs', 'The shift handoff'],
        },
      },
      { say: 'Start with the morning round. Finn walks the mist bed before anything else. A cutting without roots cannot recover from a morning of neglect.' },
      {
        say: 'Here is the round. Take it in the same order each day, so nothing is skipped.',
        board: {
          title: 'The morning round',
          lines: ['Mist timer and nozzles: running, none clogged', 'Mix: damp, not soggy, not dry at the edges', 'Temperature: bottom heat and the air', 'Look for black bases, mold, aphids, gnats', 'Remove dead cuttings and write it down'],
        },
      },
      {
        say: 'Hygiene keeps the house healthy. These habits cost nothing and prevent most disease.',
        board: {
          title: 'Hygiene habits',
          lines: ['Wash hands before touching cuttings', 'Wipe knives with alcohol between plants', 'Pour dip into a dish; never back into the jar', 'Use new or cleaned trays and fresh mix', 'Keep hoses and tools off the floor'],
        },
      },
      { say: 'Remove dead or sick cuttings right away. A rotting cutting spreads fungus to its neighbors, so it goes in a bag and out of the house.' },
      { say: 'Stock plants matter too. Take cuttings only from healthy, labeled parent plants, and keep the pot labels with the batch so you can trace a problem.' },
      {
        check: {
          ask: 'You find one black, mushy cutting in the middle of a tray. What do you do first?',
          replies: ['Leave it to see what happens', 'Pull it out, bag it, and wash your hands and tools', 'Spray the whole tray with water', 'Move the tray into the sun'],
          right: 1,
          why: 'Rot spreads. Removing the cutting stops it, and clean hands and tools keep you from carrying it on.',
        },
      },
      {
        check: {
          ask: 'You are about to use a cleaner on the benches. Where do you find how to handle it safely?',
          replies: ['In its safety data sheet', 'In a seed catalog', 'On the mist timer', 'In a coworker\'s memory'],
          right: 0,
          why: 'The SDS lists hazards, protective gear and first aid for a product. Employers keep them available. A coworker\'s memory may be wrong.',
        },
      },
      { say: 'Chemicals bring rules. Everything you use, from hormone to cleaners, has a safety data sheet, an SDS, kept where workers can read it.' },
      { say: 'For pest sprays in the U.S., the label is the law: crop, rate and protective gear are on it. Follow it exactly, or do not spray.' },
      {
        say: 'Money next. A manager wants a cost per rooted plant. Work it out from labor, materials and how many survive.',
        board: {
          title: 'Cost per rooted cutting',
          lines: ['Cuttings stuck: 1,200; a worker sticks 150 an hour', 'Labor: 1,200 / 150 = 8 hours at $18 = $144', 'Materials (mix, trays, hormone, labels): $96', 'Rooted: 90 percent = 1,080 plants', 'Cost = ($144 + $96) / 1,080'],
        },
      },
      {
        solve: {
          title: 'Cost per rooted plant',
          prompt: 'Labor is $144 and materials are $96. 1,200 cuttings were stuck and 90 percent rooted. What is the cost for each rooted plant, in dollars, to the nearest cent?',
          answer: 0.22,
          tolerance: 0.01,
          unit: 'dollars',
          hints: ['Total cost is $144 + $96.', '$240 divided by the 1,080 plants that rooted.'],
          solution: '$144 + $96 = $240. 90 percent of 1,200 is 1,080 plants. $240 / 1,080 = about $0.22 each.',
          after: 'If the rooting rate fell to 70 percent, the cost would climb. That is why the morning round pays.',
        },
      },
      {
        lab: {
          title: 'The morning round at the mist bed',
          at: 2,
          intro: 'Come to the mist bed. Finn gave you his checklist. Do the round and tell me what you would report.',
          steps: [
            { do: 'Check the mist', see: 'The timer is running, but one nozzle at the corner is clogged. The cuttings under it are limp and the mix is dry.' },
            { do: 'Decide what to do', ask: 'What is the right response?', replies: ['Clear or replace the nozzle and hand-mist the dry corner', 'Ignore it until tomorrow', 'Turn the whole bed off'], right: 0, why: 'A cutting with no roots depends on mist. Fix the nozzle now and hand-mist so the dry corner does not die.' },
            { do: 'Check the bases', see: 'In the third row two cuttings are black and soft at the base; the rest are firm and green.' },
            { do: 'Check for pests', see: 'Tiny black flies hover over the mix, and a yellow sticky card nearby is dotted with them.' },
            { do: 'Name the likely pest', ask: 'Small black flies over a wet mix are most likely:', replies: ['Honeybees', 'Fungus gnats, a sign the mix stays too wet', 'Pollinators'], right: 1, why: 'Fungus gnats breed in wet mix. Letting the top dry between mistings, and sticky cards, help control them.' },
          ],
          record: 'In your own words: what would you tell the next shift about this bed?',
          after: 'You found a clog, rot and gnats in one round. That is the job.',
        },
      },
      { say: 'Last, the handoff. When your shift ends, the next person needs to know what happened and what to do, without asking you.' },
      {
        code: {
          title: 'A shift handoff note',
          kind: 'write',
          prompt: 'Write a handoff note for the next shift. Say what you found at the mist bed, what you fixed, and what still needs doing tomorrow.',
          starter: 'Mist bed was fine.',
          tests: [
            { name: 'Between 40 and 120 words', words: [40, 120] },
            { name: 'Says what was found', uses: 'nozzle|rot|gnats|black', flags: 'i' },
            { name: 'Says what was done', uses: 'cleared|replaced|removed|fixed|hand-misted', flags: 'i' },
            { name: 'Says what is left to do', uses: 'tomorrow|next|still|needs', flags: 'i' },
          ],
          hints: ['Start with what you found, in one or two plain sentences.', 'Then say what you did about it.', 'End with a task for tomorrow, with a number or a place.'],
          solution: 'Found one clogged nozzle at the east corner and two rotten cuttings in row three. I cleared the nozzle and removed the two cuttings, then hand-misted the dry corner. Gnats are showing on the sticky cards. Tomorrow please check the east corner first, let the top of the mix dry a little between mistings, and count rooted cuttings in rows one to four. Call me if more turn black.',
          after: 'A clear handoff keeps a nursery running when you are not there.',
        },
      },
      {
        note: {
          prompt: 'Write your own morning-round checklist for a bed of cuttings, five items long, in the order you would check them.',
          example: 'Mist, mix, bases, pests, record.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'The round also tells you about the people downstream: each healthy tray you hand over is a customer who comes back.' },
      { say: 'Good nurseries are not run on luck. They are run on rounds, records and clear notes.' },
    ],
    recap: [
      'A morning round covers mist, mix, temperature and disease, in the same order daily, and pulls dead cuttings out at once.',
      'Safety data sheets and pesticide labels are part of the job. The label is the law in the U.S.',
      'Cost per rooted plant = (labor + materials) / number rooted, so a higher rooting rate lowers it.',
      'A handoff says what you found, what you did and what is left to do.',
    ],
    words: [
      { term: 'stock plant', means: 'a healthy parent plant kept to supply cuttings' },
      { term: 'safety data sheet (SDS)', means: 'the document that tells how to handle a chemical safely' },
      { term: 'fungus gnat', means: 'a small fly whose larvae live in constantly wet mix' },
      { term: 'handoff', means: 'a note passing the work and its status to the next shift' },
    ],
    homework: {
      deed: 'Write a one-page care checklist for a bed of cuttings',
      how: '1. Start a few cuttings at home (see earlier homework) or choose a houseplant you own. 2. Write a daily checklist of five items to check. 3. Do it for five days and note any problem and what you did. 4. Write a short handoff note a family member could follow if they had to water for you.',
    },
  },

  // ───────────────────────────── 11 ─────────────────────────────
  {
    id: 'hort202-11',
    title: 'Grafted trees, plant patents and customers',
    minutes: 13,
    goals: [
      'Recommend a rootstock and variety mix for a customer',
      'Recognize a patented plant and what it means for propagation',
      'Work out the money in a batch of grafts',
    ],
    steps: [
      {
        say: 'Today the case is a customer. A homeowner wants fruit from a small yard and asks the nursery for apple trees. You will advise her.',
        board: {
          title: 'HORT 202 · Lesson 11: Grafted trees',
          lines: ['The case: a small yard and three apple varieties', 'Rootstock sets size and anchorage', 'Pollination partners', 'Plant patents, and the money in a batch'],
        },
      },
      { say: 'Her first question is: how big will the tree get? The scion gives the fruit, but the rootstock mostly sets the size.' },
      {
        say: 'Rootstocks come in sizes. Nurseries name them by code, and a tag or catalog gives the expected size.',
        board: {
          title: 'Apple rootstocks, roughly',
          lines: ['Dwarf (M.9 and similar): about 8 to 10 ft', 'Semi-dwarf: about 12 to 16 ft', 'Standard: 20 ft or more, slow to fruit', 'Dwarfs fruit sooner but need stakes', 'Check the catalog for each code'],
        },
      },
      { say: 'A dwarf tree has weak anchorage. It needs a stake for life, and the graft union must stay above the soil as you saw in Lesson 7.' },
      { say: 'Her yard is small. A dwarf or semi-dwarf is the honest recommendation, and fruit sooner as a bonus. A standard would outgrow the yard.' },
      {
        check: {
          ask: 'The customer has room for two small trees and wants fruit in two to three years. Which rootstock fits?',
          replies: ['Standard', 'Dwarf, staked', 'Wild seedling', 'Oak'],
          right: 1,
          why: 'Dwarf rootstocks stay small and fruit early. They need a stake. Standard trees grow large and wait many years to bear.',
        },
      },
      { say: 'A good adviser also asks what the customer likes to eat. A tree of a variety she dislikes is a poor sale, however well it is grafted.' },
      { say: 'Next, pollination. Most apples need pollen from a different variety that blooms at the same time. One tree alone often gives little fruit.' },
      { say: 'Options: two different varieties, a nearby crabapple, or a multi-variety tree with several scions grafted onto one trunk. Each has trade-offs.' },
      {
        say: 'Now the rule that surprises beginners. Many modern varieties are patented. The patent covers making copies, and grafting makes copies.',
        board: {
          title: 'Plant patents, in the U.S.',
          lines: ['A plant patent protects a new, asexually propagated variety', 'It lasts 20 years from the filing', 'The tag may say PP number or "propagation prohibited"', 'Grafting or rooting a patented plant needs a license', 'Older, unpatented varieties are free to propagate'],
        },
      },
      {
        check: {
          ask: 'A customer brings a scion of a tree whose tag says "PP, propagation prohibited". She wants you to graft ten copies to sell. What do you say?',
          replies: ['Yes, grafting is free for everyone', 'No, not without a license from the patent owner', 'Yes, if you change the label', 'Yes, but only on Tuesdays'],
          right: 1,
          why: 'A patent covers copying by grafting or cuttings. A nursery needs a license to propagate to sell. Unpatented heirlooms are fine.',
        },
      },
      {
        say: 'Last, the nursery\'s money. It grafts in winter, grows trees a year or more, then sells. Work out what a batch earns before growing costs.',
        board: {
          title: 'Money in a batch of grafts',
          lines: ['Grafts made: 100; cost to make each: $9', 'Take rate: 80 percent, so 80 trees', 'Sale price: $28 a tree', 'Income: 80 x $28 = $2,240', 'Less cost to make: 100 x $9 = $900; left $1,340'],
        },
      },
      {
        solve: {
          title: 'What a batch of grafts earns',
          prompt: 'A nursery makes 200 grafts at $9 each. 75 percent take and each tree sells for $30. What is left after the cost to make the grafts, in dollars?',
          answer: 2700,
          unit: 'dollars',
          hints: ['75 percent of 200 trees take.', '150 trees at $30 is the income. Subtract 200 x $9.'],
          solution: '150 trees x $30 = $4,500. Cost: 200 x $9 = $1,800. $4,500 - $1,800 = $2,700 before growing costs.',
          after: 'A better take rate is the cheapest way to raise this number.',
        },
      },
      {
        lab: {
          title: 'Reading a customer order at the bench',
          at: 1,
          intro: 'Come to the grafting bench. Marisol has a customer order and three scions. Check what you can do.',
          steps: [
            { do: 'Read the order', see: 'The card says: "Two dwarf apples for a small yard, one for eating, one for baking, with a pollination partner."' },
            { do: 'Pick the rootstock', ask: 'Which rootstock goes on the card?', replies: ['A dwarf apple rootstock', 'A standard rootstock'], right: 0, why: 'A small yard needs a dwarf. A standard would grow far too large.' },
            { do: 'Check the first scion tag', see: 'The tag reads "Heirloom, 1800s variety, no patent." It is cut, labeled and cool in a damp bag.' },
            { do: 'Check the second scion tag', see: 'The tag reads "PP 31,xxx, unauthorized propagation prohibited". The nursery has no license for it.' },
            { do: 'Choose what to do', ask: 'What do you do with the second scion?', replies: ['Graft it anyway', 'Do not graft it; offer a licensed tree or another variety', 'Peel off the tag'], right: 1, why: 'Without a license you cannot copy a patented variety. Offer a licensed grafted tree from a licensed nursery or choose an unpatented variety.' },
          ],
          record: 'In your own words: why do the rootstock and the variety tags both matter to a customer?',
          after: 'You advised on size, pollination and the law in one visit.',
        },
      },
      {
        note: {
          prompt: 'In your own words: list the three questions you would ask a customer before recommending a fruit tree.',
          example: 'How much room? How soon do you want fruit? What varieties do you like?',
        },
      },
      { say: 'Now answer her in writing. A customer remembers a clear reply.' },
      {
        code: {
          title: 'A reply to the customer',
          kind: 'write',
          prompt: 'Write a short reply to the customer. Recommend dwarf trees, say why, and mention that she needs two varieties for pollination.',
          starter: 'Thanks for asking. We have apples.',
          tests: [
            { name: 'Between 50 and 130 words', words: [50, 130] },
            { name: 'Recommends dwarf trees', uses: 'dwarf', flags: 'i' },
            { name: 'Mentions pollination or two varieties', uses: 'pollinat|two varieties|different variet', flags: 'i' },
            { name: 'Mentions staking or space', uses: 'stake|space|yard|room', flags: 'i' },
          ],
          hints: ['Open by saying what you recommend: dwarf trees.', 'Give the reason: they stay small and fruit sooner.', 'Add the tip about two varieties for pollination and a stake.'],
          solution: 'Thanks for your note. For a small yard I recommend two dwarf apple trees on a dwarfing rootstock. They stay about eight to ten feet tall and bear fruit in two or three years. Please plant two different varieties that bloom at the same time, so they pollinate each other. Dwarf trees need a stake, and the graft union must stay above the soil. I can reserve both trees for you this week.',
          after: 'Clear, honest and short. That is how nurseries keep customers.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Propagation is a trade with law and money in it. Next, how clean stock keeps a business alive.' },
    ],
    recap: [
      'The rootstock mostly sets the tree\'s size. Dwarfs are small, fruit early and need stakes.',
      'Most apples need a second variety blooming at the same time, or a multi-variety tree, for good fruit.',
      'A plant patent covers making copies by grafting or cuttings for 20 years. Sell copies only with a license.',
      'A batch\'s income is takes x price, less the cost to make every graft, so take rate matters.',
    ],
    words: [
      { term: 'rootstock code', means: 'the name, like M.9, that tells you how large the tree will grow' },
      { term: 'pollination partner', means: 'a different variety blooming at the same time to supply pollen' },
      { term: 'plant patent', means: 'legal protection for a new variety that is copied by cuttings or grafts' },
      { term: 'take rate', means: 'the percent of grafts that join and live' },
    ],
    homework: {
      deed: 'Write advice for a yard: which fruit tree and which rootstock',
      how: '1. Choose a fruit tree a friend or family member might plant. 2. Look up on a university extension page the sizes available and the pollination needs. 3. Write a half-page recommendation like the one in class. 4. Note whether any variety you name is patented, and send the note to the person.',
      link: 'https://www.extension.org',
    },
  },

  // ───────────────────────────── 12 ─────────────────────────────
  {
    id: 'hort202-12',
    title: 'Clean stock, quarantine and the lab report',
    minutes: 13,
    goals: [
      'Explain how clean stock and quarantine protect a nursery',
      'Work out contamination and yield from a culture lab batch',
      'Write a short report on a batch problem',
    ],
    steps: [
      {
        say: 'Today the case is a tissue culture lab. A batch of jars has gone wrong, and the manager wants a report before lunch.',
        board: {
          title: 'HORT 202 · Lesson 12: Clean stock',
          lines: ['Clean stock starts the whole chain', 'Sterile technique at the bench', 'Quarantine and moving plants', 'Contamination math and a report'],
        },
      },
      { say: 'Remember Lesson 2: a cutting is a clone and carries its parent\'s disease. That is why a nursery works so hard on clean stock.' },
      {
        say: 'Clean stock is a chain. Each step protects the one after it, and one weak link ruins the lot.',
        board: {
          title: 'The clean-stock chain',
          lines: ['Source: healthy or certified parent plants', 'Quarantine: new plants kept apart and watched', 'Clean tools, clean mix, clean trays', 'Records: lot numbers on every batch', 'Inspection: look, then act early'],
        },
      },
      { say: 'Quarantine means new plants stay apart from the rest for a few weeks. If something is wrong, it shows before it reaches the whole house.' },
      { say: 'Rules also cover moving plants. States inspect nurseries and some pests have quarantines. Check your state before shipping plants across lines.' },
      {
        check: {
          ask: 'A grower buys 20 new plants and puts them right in among the stock. A week later, several are covered in aphids. What was missed?',
          replies: ['Hardening off', 'A quarantine period to watch new plants apart', 'A rooting hormone', 'A longer mist cycle'],
          right: 1,
          why: 'New plants can carry pests and disease. Keeping them apart for a few weeks lets you see problems before they spread.',
        },
      },
      {
        say: 'In a tissue culture lab, sterile technique matters even more. The jar gel feeds mold and bacteria faster than it feeds the plant.',
        board: {
          title: 'Sterile technique',
          lines: ['Wash hands, wear clean gloves and a lab coat', 'Work in a laminar flow hood or still, clean air', 'Wipe the bench with 70 percent alcohol', 'Sterilize tools, then cool before use', 'Open jars as briefly as you can'],
        },
      },
      {
        say: 'Watch for the signs. A trained eye reads a jar quickly.',
        board: {
          title: 'Signs in a culture jar',
          lines: ['Clear gel, green shoots: healthy', 'Fuzzy white, gray or green growth: mold', 'Slimy pink, yellow or cloudy: bacteria', 'Brown gel around a shoot: the plant is stressed', 'Glassy, wet-looking shoots: too humid or too much hormone'],
        },
      },
      { say: 'When a jar is contaminated you throw it out sealed. Opening it in the room spreads spores to the shelf, and every nearby jar is at risk.' },
      {
        check: {
          ask: 'A jar shows pink slime on the gel. What do you do?',
          replies: ['Open it to smell and check', 'Seal it and throw it out, then record it', 'Pour the gel into the sink', 'Move it next to the clean jars'],
          right: 1,
          why: 'Opening a contaminated jar releases spores. Remove it sealed and log its lot so you can see a pattern.',
        },
      },
      { say: 'Always log the date, the lot, who worked the bench and what you saw. Patterns only show up in records.' },
      { say: 'Now the numbers. A manager wants the contamination rate, and then how many plantlets the clean jars should produce.' },
      {
        solve: {
          title: 'Contamination rate',
          prompt: 'A lab started 240 jars. After two weeks, 18 are contaminated. What percent of the jars are contaminated?',
          answer: 7.5,
          tolerance: 0.1,
          unit: 'percent',
          hints: ['Divide the contaminated jars by the jars started.', '18 divided by 240, then times 100.'],
          solution: '18 / 240 = 0.075, which is 7.5 percent.',
          after: 'A few percent is common. A sudden jump means something in the process changed.',
        },
      },
      {
        solve: {
          title: 'Plantlets from clean jars',
          prompt: 'Of the 240 jars, 18 are thrown out. Each clean jar will yield 6 plantlets. How many plantlets is that?',
          answer: 1332,
          unit: 'plantlets',
          hints: ['First work out how many clean jars remain.', '222 clean jars times 6.'],
          solution: '240 - 18 = 222 clean jars. 222 x 6 = 1,332 plantlets.',
          after: 'The manager can now tell the customer how many plants are really coming.',
        },
      },
      {
        lab: {
          title: 'The culture shelf inspection',
          at: 0,
          intro: 'Come to the demonstration table. Marisol set out three shelves of culture jars. Inspect each one, then report.',
          steps: [
            { do: 'Look at shelf one', see: 'Twelve jars, all clear. Small green shoots stand in clean, pale gel. Labels show one lot number.' },
            { do: 'Look at shelf two', see: 'Two jars hold a fuzzy white growth on the gel. Both carry the same lot number as the jars beside them.' },
            { do: 'Decide', ask: 'Two jars from the same lot are moldy. What do you do first?', replies: ['Seal and remove the two, and check that lot and the tools used', 'Ignore it; two is nothing', 'Open them to look closer'], right: 0, why: 'Remove them sealed. Then check that lot, since a shared lot or tool may be the cause.' },
            { do: 'Look at shelf three', see: 'A jar is labeled in pencil, smudged, with no lot number you can read.' },
            { do: 'Handle the label', ask: 'Why is the smudged label a problem?', replies: ['It looks untidy only', 'You cannot trace the jar back to its source or batch', 'Pencil is toxic'], right: 1, why: 'Without a lot number you cannot find the source of a problem. Use waterproof labels with the date and lot.' },
          ],
          record: 'In your own words: what makes a lab\'s records useful after something goes wrong?',
          after: 'Clean habits and clear labels make a problem small instead of a disaster.',
        },
      },
      { say: 'Now write it up. A short report should say what happened, how big it is, what you did, and what happens next.' },
      {
        code: {
          title: 'A short batch report',
          kind: 'write',
          prompt: 'Write a short report to your manager about the batch: 240 jars, 18 contaminated. Give the rate, what you did, and what you will do next.',
          starter: 'Some jars had problems.',
          tests: [
            { name: 'Between 50 and 130 words', words: [50, 130] },
            { name: 'Gives the rate or numbers', uses: '7\\.5|18|240' },
            { name: 'Says what was done', uses: 'removed|discarded|sealed|threw|checked', flags: 'i' },
            { name: 'Says what comes next', uses: 'next|will|plan|going to', flags: 'i' },
          ],
          hints: ['Give the facts first: how many jars and how many failed.', 'Say what you did with the bad jars.', 'End with the next step, such as checking the lot or the tools.'],
          solution: 'Of 240 jars started two weeks ago, 18 are contaminated, a rate of 7.5 percent. I sealed and removed those jars, and I wiped the shelf with alcohol. Eight of the 18 share one lot number, so I will check that lot and the tools used on it. The 222 clean jars should give about 1,332 plantlets. I will report again on Friday after the next inspection.',
          after: 'Numbers, action, next step: the shape of a good report.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do clean stock and quarantine protect a nursery?',
          look: ['clone', 'disease', 'apart', 'spread', 'inspect'],
          model: 'Cuttings and tissue culture copy the parent, including its disease. Starting with clean stock and keeping new plants apart lets you catch problems before they spread through the whole nursery.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'You can now do the daily work of a propagator. Next comes a project of your own.' },
    ],
    recap: [
      'Cuttings and tissue culture copy disease too, so start from clean stock and quarantine new plants.',
      'Sterile technique keeps mold out: clean hands, alcohol, sterile tools, jars opened briefly.',
      'Contamination rate = contaminated / started x 100. Yield = clean units x the yield each.',
      'A good report gives the numbers, what you did and the next step.',
    ],
    words: [
      { term: 'quarantine', means: 'keeping new or suspect plants apart to watch for pests and disease' },
      { term: 'clean stock', means: 'parent plants checked and kept free of disease' },
      { term: 'contamination', means: 'unwanted mold or bacteria growing in a culture jar' },
      { term: 'laminar flow hood', means: 'a bench with filtered air that keeps the work area clean' },
      { term: 'lot number', means: 'a code that traces a plant or jar back to its source' },
    ],
    homework: {
      deed: 'Inspect your plants for pests and write a short report',
      how: '1. Look closely at every houseplant or garden plant you own, with a magnifying glass or phone camera. 2. Note any pests (aphids, gnats, mealybugs) or disease signs and photograph them. 3. Keep any new plant apart for two weeks. 4. Write a half-page report: what you found, what you did, what you will check next.',
    },
  },
  // ───────────────────────────── 13 ─────────────────────────────
  {
    id: 'hort202-13',
    title: 'Project: plan a propagation trial',
    minutes: 13,
    goals: [
      'Choose a plant, a method and a question your project will answer',
      'Work out how many cuttings the plan needs',
      'Write a one-page plan with dates and a log',
    ],
    steps: [
      {
        say: 'Now the project. Over four lessons you will make twelve new plants of your own, and test one idea along the way. Today you plan it.',
        board: {
          title: 'HORT 202 · Lesson 13: Plan the trial',
          lines: ['The project: 12 new plants and a fair test', 'Pick the plant and the question', 'Count the cuttings, set the dates', 'Write the plan and the log sheet'],
        },
      },
      { say: 'The project is small and real. Cut from one plant, test two ways of rooting, and keep every plant that works. It costs almost nothing.' },
      {
        say: 'First, pick the plant. It must be easy, it must be yours to cut, and it must not be patented.',
        board: {
          title: 'Choosing the parent plant',
          lines: ['Easy to root: pothos, coleus, mint, tradescantia', 'A healthy plant you own, or a friend\'s with permission', 'No plant tag saying PP or propagation prohibited', 'Never cut from parks or public gardens', 'Look for a plant with at least 20 healthy stems'],
        },
      },
      { say: 'Keep the project small on purpose. Sixteen cuttings you check carefully teach more than a hundred you forget about.' },
      { say: 'Write the question as a sentence you could answer with a number: Do more cuttings root in water or in mix after four weeks?' },
      { say: 'Second, pick a question. Your trial compares two things, and only one thing differs. Water against potting mix is a good first question.' },
      { say: 'Other fair questions: with rooting powder against without, a cutting with two leaves against four, or a cutting under a clear bag against uncovered.' },
      {
        check: {
          ask: 'Which pair makes the best fair trial for your project?',
          replies: ['Six cuttings in water on a sill against six in mix in a dark closet', 'Six cuttings in water against six in mix, same sill, same day, same size', 'Six pothos in water against six mint in mix', 'One cutting each way'],
          right: 1,
          why: 'Only the medium differs. The first and third change several things at once, and one cutting each is too few to tell luck from effect.',
        },
      },
      {
        say: 'Third, count your cuttings. Plan for some to fail, so you start with more than the twelve plants you want.',
        board: {
          title: 'How many cuttings?',
          lines: ['Goal: 12 plants', 'Expected success: 75 percent (0.75)', 'Cuttings = 12 / 0.75 = 16', 'Two groups of 8: 8 in water, 8 in mix', 'Round up if it does not divide evenly'],
        },
      },
      {
        solve: {
          title: 'How many cuttings to take',
          prompt: 'You want 15 plants and expect 75 percent of your cuttings to root. How many cuttings do you take?',
          answer: 20,
          unit: 'cuttings',
          hints: ['Divide the plants wanted by the success rate.', '15 divided by 0.75.'],
          solution: '15 / 0.75 = 20 cuttings. With two groups, 10 go in each.',
          after: 'Use the same arithmetic for your own project.',
        },
      },
      {
        say: 'Fourth, dates. Easy cuttings usually show roots in two to four weeks, so plan a check at two weeks and a final count at four.',
        board: {
          title: 'The project calendar',
          lines: ['Day 0: take cuttings, set up, photograph', 'Day 3 and 7: quick look, note problems', 'Day 14: first count and gentle tug test', 'Day 28: final count; pot up the rooted ones', 'Day 35 to 42: hardened and shown'],
        },
      },
      {
        check: {
          ask: 'You want 9 plants and expect 75 percent of cuttings to root. About how many cuttings should you take?',
          replies: ['9', '12', '15', '18'],
          right: 1,
          why: '9 / 0.75 = 12. Taking only 9 would give about 7 plants, and 18 is more than you need.',
        },
      },
      { say: 'Fifth, the log. A sheet or notebook with a row for each check: date, group, how many rooted, what you saw, and what you changed.' },
      {
        lab: {
          title: 'Judging a plan at the table',
          at: 0,
          intro: 'Come to the demonstration table. Marisol has three student plans pinned up. Tell me which one is ready.',
          steps: [
            { do: 'Read plan A', see: 'Plan A: "Take some cuttings of my plant and see what happens." No numbers, no dates, no question.' },
            { do: 'Judge plan A', ask: 'What is the main problem with plan A?', replies: ['It is too short to read', 'It has no question, count or dates to check against', 'It uses an easy plant'], right: 1, why: 'Without a question, a count and dates there is nothing to compare. You cannot tell later whether it worked.' },
            { do: 'Read plan B', see: 'Plan B: pothos, 8 cuttings in water and 8 in mix, same sill, stuck on March 3, counted March 17 and March 31, logged on a sheet.' },
            { do: 'Judge plan B', ask: 'Is plan B ready to start?', replies: ['Yes: one change, a count and dates', 'No: pothos is too hard', 'No: it needs 100 cuttings'], right: 0, why: 'It changes one thing, has enough cuttings for a first trial, and has dates and a log. It is ready.' },
            { do: 'Read plan C', see: 'Plan C: coleus from a plant tagged "PP, propagation prohibited". Twelve cuttings, two ways.' },
            { do: 'Judge plan C', ask: 'What should the student change?', replies: ['Nothing', 'Use an unpatented plant or one with a license', 'Use 100 cuttings'], right: 1, why: 'A patented plant should not be copied without a license, even in a small trial. Pick an unpatented variety.' },
          ],
          record: 'In your own words: what makes plan B a good plan?',
          after: 'A plan that can be checked is half the project done.',
        },
      },
      {
        explain: {
          ask: 'In your own words: describe your project in two sentences, with the plant, the two groups and the question.',
          look: ['cuttings', 'water', 'mix', 'compare', 'weeks'],
          model: 'I will take 16 pothos cuttings and root 8 in water and 8 in mix on the same sill. I want to see which method gives more rooted cuttings after four weeks.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Share the plan with someone, even a friend. Saying it aloud shows what you forgot, and a witness makes you finish.' },
      { say: 'Your homework is the plan. Write it, get a plant ready, and set the dates on your phone.' },
    ],
    recap: [
      'Pick an easy, unpatented plant you may cut, and a question with only one thing changed.',
      'Cuttings to take = plants wanted / expected success rate, split evenly into two groups.',
      'A calendar of checks at about 3, 7, 14 and 28 days, and a log, turn the project into evidence.',
      'A good plan names the plant, the groups, the count, the dates and how you will judge success.',
    ],
    words: [
      { term: 'parent plant', means: 'the plant the cuttings are taken from' },
      { term: 'group', means: 'a set of cuttings that get the same treatment' },
      { term: 'log', means: 'a dated record of what you did and saw' },
      { term: 'success rate', means: 'the percent of cuttings that root' },
    ],
    homework: {
      deed: 'Write a one-page plan for your propagation trial',
      how: '1. Choose an unpatented, easy plant you own (or a friend\'s, with permission). 2. Write the question, the two groups, the number of cuttings (use plants wanted / 0.75) and your start date. 3. List check dates at days 3, 7, 14 and 28. 4. Make a log table with date, group, rooted count and notes. Save or print the plan.',
    },
  },

  // ───────────────────────────── 14 ─────────────────────────────
  {
    id: 'hort202-14',
    title: 'Project: take and set the cuttings',
    minutes: 13,
    goals: [
      'Take, label and set up two matched groups of cuttings',
      'Keep a log and photographs from day zero',
      'Spot early trouble and respond without spoiling the test',
    ],
    steps: [
      {
        say: 'Today you do it. The plan is in your hand. This lesson is how to take the cuttings cleanly and set the test up so it is fair.',
        board: {
          title: 'HORT 202 · Lesson 14: Do the trial',
          lines: ['Prepare: clean tools, labels, jars, mix', 'Take matched cuttings in one sitting', 'Set both groups and photograph', 'Check and log, without meddling'],
        },
      },
      { say: 'Prepare everything first. Cuttings dry out quickly, so you want the jars, the mix, the labels and a damp towel ready before you cut.' },
      {
        say: 'Here is the order. Do it in one sitting, so every cutting starts at the same moment.',
        board: {
          title: 'Setting up, in order',
          lines: ['1. Wipe knife or scissors with alcohol; wash jars', '2. Label jars or cups: group, date, your name', '3. Cut four-inch tips just below a node, all alike', '4. Strip the lowest leaves; keep two or three', '5. Set half in water, half in damp mix; photograph'],
        },
      },
      { say: 'Keep a few spare cuttings in water, in case one of yours is damaged while you work. A spare is cheap insurance.' },
      { say: 'Make the cuttings alike. Same length, same number of leaves, same age of stem. If group A gets the best ones, the trial is already unfair.' },
      { say: 'A trick is to take them in pairs. Cut two matching stems side by side, and flip a coin for which goes to which group.' },
      {
        check: {
          ask: 'You cut sixteen cuttings. The thickest eight look best. How do you split them into two groups?',
          replies: ['Put the thickest eight in the group you hope wins', 'Put them in pairs and flip a coin for each pair', 'Use only the thickest eight', 'Put all the thin ones in water'],
          right: 1,
          why: 'Pairing and a coin flip share the good and the poor cuttings evenly. Favoring a group builds the answer into the setup.',
        },
      },
      { say: 'Water cuttings: use a clean jar, enough water to cover the bottom node, no leaves under water, and change the water every few days.' },
      { say: 'Mix cuttings: a damp, airy mix such as potting mix with perlite, a hole made first with a pencil, and the pot kept moist but never soggy.' },
      {
        solve: {
          title: 'When to check',
          prompt: 'You set the cuttings on March 3. Your plan has the first count at day 14. Which date in March is that? Type the day number only.',
          answer: 17,
          unit: 'March (day)',
          hints: ['Add 14 days to March 3.', 'March 3 plus 14 is March 17.'],
          solution: 'March 3 + 14 days = March 17. The day 28 check falls on March 31.',
          after: 'Put both dates in your phone with an alarm.',
        },
      },
      {
        say: 'Your log: write what you did on day zero in detail, and take photographs from the same angle each time. Then your week-two notes mean something.',
        board: {
          title: 'The day-zero entry',
          lines: ['Date and time, plant and parent plant', 'Number in each group, and how you split them', 'Where they sit: window, light, temperature', 'Water change dates for the water group', 'Photographs of both groups, side by side'],
        },
      },
      {
        lab: {
          title: 'Setting up the trial at the mist bed',
          at: 2,
          intro: 'Come to the mist bed. Finn laid out a trial like yours. Set it up, and watch what he warns you about.',
          steps: [
            { do: 'Label the two trays', see: 'You write "A: water" and "B: mix", the date, and your initials in marker on tape, and stick one label to each tray.' },
            { do: 'Take the cuttings in pairs', see: 'You cut two matching tips from each stem and flip a coin to choose which one goes to A and which to B.' },
            { do: 'Handle a poor cutting', ask: 'One cutting has a bruised stem. What do you do?', replies: ['Use it for group A only', 'Drop it from the trial and cut another to match', 'Hide the bruise with tape'], right: 1, why: 'A bruised stem would unfairly handicap one group. Replace it with a matching cutting and note it in the log.' },
            { do: 'Meet the first problem on day three', see: 'In group B one cutting has wilted and drooped. The mix is a little dry on top.' },
            { do: 'Respond', ask: 'What is the right response?', replies: ['Water the mix lightly for the whole group, and log it', 'Move only the wilted cutting to a better spot', 'Throw out the whole group'], right: 0, why: 'Treat the group the same way so the test stays fair, and note what you did. Moving one cutting would change the test.' },
          ],
          record: 'In your own words: why do you fix a problem for the whole group and write it down?',
          after: 'You can help the plants and keep the test honest at the same time.',
        },
      },
      {
        say: 'Keep conditions steady and equal for both groups. These are the things that quietly spoil a trial.',
        board: {
          title: 'What spoils a fair trial',
          lines: ['One group nearer the window or the heater', 'Water changed for one group but not the other', 'Counting early for one group, late for another', 'Swapping cuttings between groups midway', 'Not writing down what you changed'],
        },
      },
      { say: 'Do not poke at the roots every day. Pulling a cutting to look breaks tender roots. Wait for the check dates, and use a gentle tug test.' },
      {
        check: {
          ask: 'On day 5 a leaf on one cutting turns yellow and drops. The others look fine. What is the best move?',
          replies: ['Pull the cutting out to see the roots', 'Note it in the log and wait for the check date', 'Change the whole setup', 'Add rooting hormone to only that cutting'],
          right: 1,
          why: 'One yellow leaf is common as a cutting adjusts. Log it, keep the conditions steady and look again on schedule.',
        },
      },
      {
        note: {
          prompt: 'Write your day-zero log entry in your own words: what you cut, how you split it, and where it sits.',
          example: 'March 3: 16 pothos tips in pairs by coin flip; 8 in water, 8 in mix; east window.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Set it up well and then let time work. Your plants will tell you the rest in two weeks.' },
    ],
    recap: [
      'Get everything ready before you cut, and work in one sitting so every cutting starts together.',
      'Make the cuttings alike, and split them in pairs with a coin flip so neither group gets the best.',
      'A day-zero log with photographs and the setup details makes your later results mean something.',
      'Fix a problem for the whole group, write it down, and avoid pulling cuttings out to look.',
    ],
    words: [
      { term: 'matched pair', means: 'two similar cuttings split between groups for fairness' },
      { term: 'node', means: 'the spot on a stem where a leaf joins; roots form near it' },
      { term: 'perlite', means: 'light white volcanic glass that keeps mix airy' },
      { term: 'tug test', means: 'a gentle pull on a cutting to feel whether roots hold it' },
    ],
    homework: {
      deed: 'Take and set your cuttings, with a day-zero log and photos',
      how: '1. Clean your knife or scissors with rubbing alcohol and wash your jars or cups. 2. Take your cuttings in matching pairs and flip a coin to split them into two labeled groups. 3. Set them up as planned and place them side by side on a bright sill. 4. Photograph both groups, write the day-zero entry in your log, and put your check dates in your phone.',
    },
  },

  // ───────────────────────────── 15 ─────────────────────────────
  {
    id: 'hort202-15',
    title: 'Project: count, compare and improve',
    minutes: 13,
    goals: [
      'Count rooted cuttings and work out a rate for each group',
      'Tell a real difference from luck and say what to try next',
      'Pot up the rooted cuttings without damaging them',
    ],
    steps: [
      {
        say: 'It has been two to four weeks. Today you read the evidence: count, compare, decide, and pot up the plants that made it.',
        board: {
          title: 'HORT 202 · Lesson 15: Count and compare',
          lines: ['Count rooted cuttings in each group', 'Compare the rates; judge the gap', 'Learn what went wrong, then improve', 'Pot up the rooted ones'],
        },
      },
      { say: 'Start with the tug test. Hold the stem gently and pull a little. A rooted cutting resists. One with no roots slides free.' },
      { say: 'Then look. Lift one from the water or tip one out of the mix. Count it as rooted if its roots are about half an inch long.' },
      {
        say: 'Set a rule before you count and use it for every cutting. Otherwise your own hopes will decide what counts.',
        board: {
          title: 'Counting rule, written down',
          lines: ['Rooted: white roots at least 1/2 inch long', 'Alive but unrooted: green, no roots yet', 'Dead: black, mushy or dry', 'Count each group the same day', 'Record all three counts and take photos'],
        },
      },
      {
        check: {
          ask: 'You count a cutting that is green but has no roots yet. How should your rule treat it?',
          replies: ['As rooted', 'As alive but unrooted, counted separately', 'As dead', 'Leave it out of the log'],
          right: 1,
          why: 'It is not rooted by your rule, but it is not dead either. A third count keeps the result honest and shows who may root late.',
        },
      },
      { say: 'Work out the percent for each group: rooted divided by cuttings in the group, times one hundred.' },
      {
        solve: {
          title: 'Compare the two groups',
          prompt: 'Group A (water): 7 of 8 rooted. Group B (mix): 5 of 8 rooted. By how many percentage points does A beat B?',
          answer: 25,
          unit: 'points',
          hints: ['7 of 8 is 87.5 percent. Work out B too.', '5 of 8 is 62.5 percent. Subtract.'],
          solution: 'A: 7 / 8 = 87.5 percent. B: 5 / 8 = 62.5 percent. The gap is 25 percentage points.',
          after: 'Now ask whether 25 points is a real difference or luck.',
        },
      },
      { say: 'Do the counting with a friend if you can. A second pair of eyes catches the cutting you were hoping to see rooted.' },
      {
        say: 'Keep the results clear in one small table, so you can use it in your report.',
        board: {
          title: 'A results table',
          lines: ['Group A (water): 8 cuttings, 7 rooted, 1 dead', 'Group B (mix): 8 cuttings, 5 rooted, 3 dead', 'Rooted percent: A 87.5, B 62.5', 'Gap: 25 percentage points', 'Notes: what you saw and changed'],
        },
      },
      { say: 'With only eight in a group, one cutting is 12.5 points. A gap of one or two cuttings could be luck, but a large gap is more convincing.' },
      {
        check: {
          ask: 'Group A rooted 5 of 8 and Group B rooted 4 of 8. What can you honestly say?',
          replies: ['A is proven better', 'The gap is one cutting, so it could easily be luck', 'B is proven better', 'The trial failed'],
          right: 1,
          why: 'One cutting separates the groups. With eight in a group, that is within chance. Repeat the trial before drawing a firm conclusion.',
        },
      },
      {
        say: 'Look at your failures too. Each failed cutting is a clue about what to change.',
        board: {
          title: 'From result to next step',
          lines: ['Many black bases: mix too wet, or dirty tools', 'Many dried up: more humidity, a bag or dome', 'Alive but no roots: wait, add warmth', 'One group clearly ahead: use it, then repeat', 'Equal groups: use the easier method'],
        },
      },
      {
        lab: {
          title: 'Reading a results sheet at the mist bed',
          at: 2,
          intro: 'Come to the mist bed. Finn has two trays from a trial like yours, and a results sheet. Read them.',
          steps: [
            { do: 'Count tray A', see: 'Tray A, water: 6 of 8 cuttings have white roots over half an inch long, one is alive without roots, one is black at the base.' },
            { do: 'Count tray B', see: 'Tray B, mix: 7 of 8 have roots, one is alive without roots, none are black.' },
            { do: 'Work out the rates', ask: 'What are the rooted percents for A and B?', replies: ['75 and 87.5 percent', '6 and 7 percent', '87.5 and 75 percent'], right: 0, why: '6 / 8 = 75 percent and 7 / 8 = 87.5 percent. The gap is one cutting.' },
            { do: 'Judge the gap', ask: 'What is the fair conclusion?', replies: ['Mix is clearly better', 'Mix looks slightly better, but one cutting is within luck', 'Water cannot work'], right: 1, why: 'A one-cutting gap is not strong evidence. Say so and repeat the trial, or choose the easier method.' },
            { do: 'Pot up the winners', see: 'You lift each rooted cutting by its leaf, never the stem, set it in a small pot of damp mix, and water it in gently.' },
          ],
          record: 'In your own words: what would you change if you ran the trial again?',
          after: 'An honest conclusion beats an exciting one.',
        },
      },
      { say: 'Pot up in a clean pot with drainage and fresh mix. Roots grown in water are delicate, so keep the mix moist at first.' },
      { say: 'Keep the new pots out of hot sun for a week. Roots are small and cannot yet supply a big leaf area in the wind.' },
      {
        code: {
          title: 'Write your finding',
          kind: 'write',
          prompt: 'Write your result for the trial: the two groups, the rooted counts and percents, what you conclude and what you would try next.',
          starter: 'Both groups did fine.',
          tests: [
            { name: 'Between 50 and 140 words', words: [50, 140] },
            { name: 'Gives counts or percents', uses: '\\d+\\s*(of|out of|/|%|percent)', flags: 'i' },
            { name: 'Names the two groups', uses: 'water|mix|hormone|group', flags: 'i' },
            { name: 'Says what to try next', uses: 'next|repeat|again|try|would', flags: 'i' },
          ],
          hints: ['Start with the counts: how many rooted in each group.', 'Say what the gap means, and be honest if it is small.', 'End with what you would do next time.'],
          solution: 'In group A (water), 6 of 8 cuttings rooted, or 75 percent. In group B (mix), 7 of 8 rooted, or 87.5 percent. The gap is one cutting, so I cannot say mix is truly better. I would repeat the trial with twelve cuttings in each group and keep everything else the same. Next time I will also change the water twice a week and log the dates.',
          after: 'Plain numbers and an honest next step: that is what a result looks like.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is a one-cutting difference in a small trial weak evidence?',
          look: ['luck', 'small', 'repeat', 'chance', 'more'],
          model: 'With only a few cuttings in each group, one lucky or unlucky cutting changes the percent a lot. A repeat or a larger trial would show whether the gap is real.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Your last lesson is how to finish and show the work. It is the part that turns a project into something people will believe.' },
    ],
    recap: [
      'Use a written counting rule, then count rooted, alive and dead cuttings in each group on the same day.',
      'Rate = rooted / group size x 100. Compare the groups by the gap in percentage points.',
      'A one- or two-cutting gap in a small trial can be luck, so say so and repeat the test.',
      'Pot rooted cuttings by the leaf in clean pots with drainage, and shelter them from hot sun for a week.',
    ],
    words: [
      { term: 'percentage points', means: 'the plain difference between two percents, such as 87.5 and 62.5' },
      { term: 'counting rule', means: 'a definition written before counting so results are consistent' },
      { term: 'evidence', means: 'results that support or weaken a conclusion' },
      { term: 'pot up', means: 'move a rooted cutting into its own pot' },
    ],
    homework: {
      deed: 'Count your results, work out the rates and pot up the winners',
      how: '1. On your check date write your counting rule, then count rooted, alive and dead cuttings in each group. 2. Work out the percent for each and the gap in points. 3. Write three honest sentences: what you found, how sure you are, what you would try next. 4. Pot up the rooted cuttings in clean pots with drainage and photograph both groups again.',
    },
  },

  // ───────────────────────────── 16 ─────────────────────────────
  {
    id: 'hort202-16',
    title: 'Project: finish, show and what comes next',
    minutes: 13,
    goals: [
      'Harden off and finish your new plants',
      'Present the project as a one-page report and a story',
      'Name your skills for a résumé and choose a next step',
    ],
    steps: [
      {
        say: 'You have plants and a result. Today you finish the project, learn to show it, and look at where this skill can take you.',
        board: {
          title: 'HORT 202 · Lesson 16: Finish and show it',
          lines: ['Harden off and settle your plants', 'A one-page report with photos', 'Résumé line and interview story', 'Where to learn next'],
        },
      },
      { say: 'Finish the plants first. Your potted cuttings need a gentle move toward their final home, just as seedlings do in Lesson 5.' },
      {
        say: 'If they will live outdoors, harden them off over a week. If they will live indoors, move them slowly to their brightest spot and keep the mix damp.',
        board: {
          title: 'Finishing the plants',
          lines: ['Indoor plants: move slowly to their final light', 'Outdoor plants: harden off over about a week', 'Water when the top inch of mix is dry', 'Feed lightly once the new leaves grow', 'Label each pot with plant, method and date'],
        },
      },
      {
        solve: {
          title: 'What the project saved',
          prompt: 'You spent $9 on mix and pots and grew 12 new plants. Buying 12 similar plants would cost $4 each. How many dollars did the project save?',
          answer: 39,
          unit: 'dollars',
          hints: ['12 plants at $4 each is what buying would cost.', '$48 minus the $9 you spent.'],
          solution: '12 x $4 = $48. $48 - $9 = $39 saved.',
          after: 'Keep the number in your report. People like a result with a figure.',
        },
      },
      { say: 'Now the report. It is one page, written for someone who was not there: the question, the method, the result and what you learned.' },
      {
        say: 'This is the shape of a one-page report. Any lab, nursery or class would recognize it.',
        board: {
          title: 'A one-page report',
          lines: ['Title and date; plant and parent plant', 'Question: what you wanted to find out', 'Method: groups, numbers, setup in two sentences', 'Results: counts, percents, one or two photographs', 'Conclusion and next step: honest and short'],
        },
      },
      {
        check: {
          ask: 'Which line belongs in the Results part of your report?',
          replies: ['I think water is a nicer way to root cuttings', 'Water: 7 of 8 rooted, 87.5 percent; mix: 5 of 8, 62.5 percent', 'I took the cuttings in March', 'Next year I will buy a bigger jar'],
          right: 1,
          why: 'Results state what was counted. Opinions belong in the conclusion, setup facts in the method and plans in the next step.',
        },
      },
      {
        check: {
          ask: 'Which résumé line is the best?',
          replies: ['Good with plants', 'Propagated 16 pothos cuttings in a controlled trial; rooted 12 in four weeks', 'Hard worker who likes gardens', 'Did a plant thing in class'],
          right: 1,
          why: 'It starts with a verb, says what was done and ends with numbers an employer can ask about. The others are claims with no evidence.',
        },
      },
      { say: 'Next, tell the story out loud. Interviewers ask: tell me about something you did. A simple pattern works: situation, task, action, result.' },
      {
        say: 'Practice that pattern with your project. Keep it to about a minute and put a number in the result.',
        board: {
          title: 'Telling it in an interview',
          lines: ['Situation: I wanted to propagate plants cheaply', 'Task: test two rooting methods fairly', 'Action: 16 cuttings, matched pairs, a log, counts', 'Result: 12 plants, 87.5 vs 62.5 percent, $39 saved', 'Lesson: small trials need repeating'],
        },
      },
      {
        lab: {
          title: 'Building a portfolio page',
          at: 0,
          intro: 'Come to the demonstration table. Marisol has a student project laid out. Help her put it together.',
          steps: [
            { do: 'Lay out the photos', see: 'Day 0, day 14 and day 28 photos of both groups, each with a date and a label, laid in order.' },
            { do: 'Choose the lead picture', ask: 'Which photo should lead the page?', replies: ['The healthiest pots at the end, beside the day-zero setup', 'A blurry close-up', 'Only the day-zero setup'], right: 0, why: 'A before and after pair shows what you did and what came of it at a glance.' },
            { do: 'Read the draft caption', see: 'It reads: "I propagated plants and they grew." It has no counts, no dates and no method.' },
            { do: 'Improve the caption', ask: 'Which caption is better?', replies: ['16 pothos cuttings, 8 in water and 8 in mix; 12 rooted by day 28', 'Plants are nice', 'My project'], right: 0, why: 'A good caption gives the what, the how many and the result in one line.' },
          ],
          record: 'In your own words: what three things should every project photo caption include?',
          after: 'A tidy page with real numbers sells your work better than a long speech.',
        },
      },
      {
        say: 'Now the résumé line. Start with a verb, say what you did, and end with a number. Be honest: say it was a personal project.',
        board: {
          title: 'A résumé line, plainly',
          lines: ['Start with a verb: Propagated, Tested, Documented', 'Say what you did and how many', 'End with the result', 'Example: Propagated 16 pothos cuttings in a', 'controlled trial; rooted 12 and saved $39'],
        },
      },
      {
        code: {
          title: 'Your résumé line',
          kind: 'write',
          prompt: 'Write two résumé lines about your propagation project. Each should start with a verb, include a number, and be honest about what you did.',
          starter: 'Grew plants.',
          tests: [
            { name: 'Between 20 and 70 words', words: [20, 70] },
            { name: 'Has at least two numbers', count: '\\d+', min: 2 },
            { name: 'Uses an action verb', uses: 'propagat|tested|rooted|documented|compared|grew|logged|potted', flags: 'i' },
            { name: 'Has two lines', paragraphs: [1, 3] },
          ],
          hints: ['Start each line with a verb such as Propagated or Compared.', 'Put in a count, like how many cuttings or how many rooted.', 'Keep each line to a single idea.'],
          solution: 'Propagated 16 pothos cuttings in a controlled trial, rooting 12 plants in four weeks.\nCompared water and potting mix with a written log, finding 87.5 and 62.5 percent success, and saved $39.',
          after: 'Short, factual and checkable. An employer can ask about every word of that.',
        },
      },
      { say: 'Where next? Many states run Master Gardener programs through their extension service: you train, then volunteer. Check your state.' },
      { say: 'Community colleges teach horticulture, and nurseries hire seasonal help. Each new trial, like a graft with a local group, adds to your story.' },
      {
        note: {
          prompt: 'Write the next propagation project you would try, and the one thing you want to learn from it.',
          example: 'Grafting an apple twig at a local workshop, to see how the union forms.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Whatever you do next, keep the log habit. The grower who writes things down improves every season.' },
      { say: 'You now have a skill, a result and a story. That is a good place to stand.' },
    ],
    recap: [
      'Finish by moving plants slowly to their final light or outdoors, with clear labels on every pot.',
      'A one-page report holds the question, method, results with numbers, and an honest conclusion.',
      'Tell the project as situation, task, action and result, with a number in the result.',
      'A résumé line starts with a verb, says what you did, and ends with a real number.',
    ],
    words: [
      { term: 'portfolio', means: 'a collection of your work and photos shown to others' },
      { term: 'résumé', means: 'a one-page list of your skills, work and projects' },
      { term: 'extension service', means: 'a university program that teaches growers and gardeners' },
      { term: 'Master Gardener', means: 'a volunteer trained by an extension program to help gardeners' },
    ],
    homework: {
      deed: 'Finish the project: report, résumé lines and one person told',
      how: '1. Harden off or settle your plants and label each pot. 2. Write a one-page report: title, question, method, results with numbers, conclusion, next step, with two photos. 3. Write two résumé-style lines about it. 4. Show or send the report to one person, or give a plant away, and ask what they would like to know more about.',
      link: 'https://www.extension.org',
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
  {
    ask: 'The last frost is May 20 and a packet says to sow indoors 4 weeks before it. About when do you sow?',
    replies: ['April 8', 'May 6', 'April 22', 'March 25'],
    right: 2,
    why: 'Four weeks is 28 days. May 20 minus 28 days is April 22. May 6 is only two weeks before, and March 25 is eight.',
  },
  {
    ask: 'Seedlings pinch at the soil line and fall over. The mix is wet and the air is still. What is the cause?',
    replies: ['Damping-off in wet, stagnant mix', 'Too much light', 'Rooting hormone too strong', 'Seeds sown too shallow'],
    right: 0,
    why: 'Water molds thrive in wet mix with no airflow. Water from below, let the top dry and add a gentle fan.',
  },
  {
    ask: 'Softwood cuttings under a dome have soft, black bases. What is the most likely cause?',
    replies: ['Too much light', 'Hormone that is too weak', 'Seed that was too old', 'A mix that is too wet and badly drained, so the bases rot'],
    right: 3,
    why: 'Black, mushy bases are rot from a soggy, airless mix or dirty tools. Use a well-drained mix and clean knives.',
  },
  {
    ask: 'You have a 10,000 ppm IBA stock and need 250 mL of a 2,000 ppm dip. How much stock do you measure?',
    replies: ['25 mL', '50 mL', '125 mL', '200 mL'],
    right: 1,
    why: '10,000 x V = 2,000 x 250, so V = 50 mL. Add 200 mL of water to make 250 mL.',
  },
  {
    ask: 'How should dormant scion wood be kept until grafting time?',
    replies: ['In a dry bag on a warm shelf', 'Frozen solid in a dry bag', 'In damp paper in a sealed, labeled bag in the refrigerator', 'In a jar of water on a sunny sill'],
    right: 2,
    why: 'Scion wood must stay cool, damp and dormant. Warmth wakes the buds, drying kills them, and freezing solid damages them.',
  },
  {
    ask: 'You want 600 plants and the seed tag says 80 percent germination. About how many seeds should you sow, before any cushion?',
    replies: ['750', '600', '480', '800'],
    right: 0,
    why: '600 / 0.80 = 750. Sowing 600 would give only about 480 plants.',
  },
  {
    ask: 'A customer asks you to graft ten copies of a tree whose tag says "PP, propagation prohibited". What is correct?',
    replies: ['Anyone may copy any plant by grafting', 'Plant patents only cover seeds', 'A patent expires after one season', 'You may copy it only with the patent owner\'s license'],
    right: 3,
    why: 'A plant patent covers copies made by grafting or cuttings. Without a license a nursery should not propagate it for sale.',
  },
  {
    ask: 'A lab started 250 culture jars and 10 became contaminated. What is the contamination rate?',
    replies: ['2.5 percent', '4 percent', '10 percent', '25 percent'],
    right: 1,
    why: '10 / 250 = 0.04, or 4 percent. A sudden rise above the usual rate would be a sign to check the process.',
  },
  {
    ask: 'A nursery stuck 800 cuttings and 75 percent rooted. Labor and materials cost $150 in all. What did each rooted plant cost?',
    replies: ['$0.19', '$0.20', '$0.25', '$0.30'],
    right: 2,
    why: '75 percent of 800 is 600 rooted plants. $150 / 600 = $0.25 each.',
  },
  {
    ask: 'In your own project comparing rooting in water and in mix, what makes the comparison fair?',
    replies: ['Change only the rooting medium and keep everything else the same', 'Change the plant, the mix and the light together', 'Use one cutting in each group', 'Count roots on whatever day you remember'],
    right: 0,
    why: 'A fair test changes one thing. With the same plant, size, light and count date, a difference can be traced to the medium.',
  },
];
