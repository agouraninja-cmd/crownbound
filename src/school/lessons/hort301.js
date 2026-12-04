// HORT 301 — Fruit & Vegetable Production. Professor Lucia Valdivieso, the Potting Gallery
// (the Glasshouse, Greenmantle). Market vegetables bed by bed; orchard sites, pruning and
// pollination; berries, vines and small fruits; harvest, postharvest handling and storage.
// Its stations: 0 the demonstration table (the seed packets and a bed plan, the soil samples),
// 1 the grafting bench (a young whip and the pruning knives), 2 the mist bed (the cooling bath).
// The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'hort301-1',
    title: 'Market vegetable production, bed by bed',
    minutes: 13,
    goals: [
      'Lay out a vegetable bed and count the plants it holds',
      'Rotate crop families so pests and disease do not build up',
      'Plan succession plantings for a steady supply',
    ],
    steps: [
      {
        say: "Welcome to the advanced class. You can grow a plant; now you grow food people pay for. A market garden is a farm run bed by bed.",
        board: {
          title: 'HORT 301 · Lesson 1: Market vegetables',
          lines: [
            'The bed: the unit of a market garden',
            'Families and rotation',
            'Transplant or direct sow, and succession',
            'Counting plants and weeks',
          ],
        },
      },
      { say: 'Small farms grow a lot on a little land with permanent beds: the same strips every year, with paths between them that nobody walks on the bed.' },
      {
        say: 'A common bed is about 30 inches wide and up to 100 feet long. You reach the middle from either side, and tools and tarps all fit the same size.',
        board: {
          title: 'Anatomy of a market bed',
          lines: [
            'Bed: about 30 in wide, up to 100 ft long',
            'Paths: 18 in or so; never walked on the bed',
            'Drip tape: 1 or 2 lines down the bed',
            'Rows across the bed: 1 to 4, by crop',
            'One crop, one plan, one planting date per bed',
          ],
        },
      },
      { say: 'Every vegetable belongs to a plant family, and families share pests and diseases. Repeat a family in one bed and those build up in the soil.' },
      {
        say: 'So you rotate: after a family, wait about three years before it returns to that bed. Learn the main families, since seed catalogs rarely say.',
        board: {
          title: 'Families to know',
          lines: [
            'Nightshade: tomato, pepper, eggplant, potato',
            'Brassica: kale, broccoli, cabbage, radish',
            'Cucurbit: cucumber, squash, melon',
            'Allium: onion, garlic, leek · Carrot family: carrot, parsnip',
            'Legume: bean, pea · Aster: lettuce',
          ],
        },
      },
      {
        check: {
          ask: 'Last year a bed grew tomatoes. This year you want to plant it with something from a different family. Which choice fits?',
          replies: ['Potatoes', 'Peppers', 'Kale', 'Eggplant'],
          right: 2,
          why: 'Tomatoes, potatoes, peppers and eggplant are all nightshades and share diseases and pests. Kale is a brassica, so it breaks the cycle.',
        },
      },
      { say: 'Direct sow or transplant? Carrots, radishes, beans and peas go in as seed. Tomatoes, peppers and broccoli go in as greenhouse-grown plants.' },
      { say: 'Weeds decide whether a bed pays. Mulch, a tarp over a spent bed, and a hoe run every week while weeds are tiny will keep them small.' },
      { say: 'Transplanting wins weeks. A pepper plant set out in May is weeks from fruit, while a seed sown that day would still be sprouting.' },
      {
        check: {
          ask: 'Carrots dislike having their roots disturbed. How should a grower start them?',
          replies: ['Sow seed directly in the bed', 'Transplant large plugs from the greenhouse', 'Start them in water first'],
          right: 0,
          why: 'Carrots grow one long taproot, and moving them bends or breaks it. Direct sow them, and thin the row.',
        },
      },
      { say: 'Keep a plain record of every bed: the crop, planting date, losses and what it sold for. That record becomes next year\'s plan.' },
      {
        say: 'To keep lettuce on the table all summer, you plant a little at a time. That is succession planting: a new bed or row every one to two weeks.',
        board: {
          title: 'Succession and spacing (typical)',
          lines: [
            'Lettuce: a new planting every 1–2 weeks; 8–12 in apart',
            'Radish: 1–2 in apart; ready in about 4 weeks',
            'Days to maturity: on the packet; from seed or transplant',
            'Tender crops go out after the last spring frost',
            'Water: roughly 1 inch a week, rain and drip together',
          ],
        },
      },
      { say: 'Plants per bed is a quick multiplication, and you need it to order seed and to plan sales. Convert the bed length to inches and divide by the spacing.' },
      {
        solve: {
          title: 'Lettuce in one bed',
          prompt: 'A bed is 100 feet long with 3 rows of lettuce, plants 10 inches apart in each row. How many heads does the bed hold?',
          answer: 360,
          unit: 'heads',
          hints: [
            'Change 100 feet to inches first: 100 × 12.',
            '1,200 inches ÷ 10 = 120 plants a row. Now three rows.',
          ],
          solution: '100 ft × 12 = 1,200 in. 1,200 ÷ 10 = 120 plants a row. 3 rows × 120 = 360 heads.',
          after: 'At two dollars a head that bed could bring in $720. Notice you must also plan for losses.',
        },
      },
      {
        lab: {
          title: 'Planning a bed from a seed packet',
          at: 0,
          intro: 'Come to the demonstration table. Marisol laid out seed packets and a bed plan. Read them like a grower.',
          steps: [
            {
              do: 'Read the pepper packet',
              ask: 'It says "60 days to maturity from transplanting." You set out plants on May 10. When is the first harvest?',
              replies: ['About July 9', 'About June 9', 'About May 20'],
              right: 0,
              why: 'Sixty days after May 10 is July 9. If the days counted from seed instead, it would be a different date, so read the packet.',
            },
            {
              do: 'Lay out three rows of lettuce on the bed plan',
              see: 'The rows sit across the 30-inch bed about 10 inches apart. Plants in each row are 10 inches apart, like a grid of dots.',
            },
            {
              do: 'Plan the lettuce supply',
              ask: 'You want lettuce for the market every week for ten weeks. What do you do?',
              replies: ['Plant a little every one to two weeks', 'Plant it all on the first day', 'Plant it twice, in spring and fall'],
              right: 0,
              why: 'Lettuce is ready in a short window, then bolts or toughens. Planting in steps spreads the harvest across weeks.',
            },
            {
              do: 'Choose next year\'s crop for the tomato bed',
              ask: 'Which should follow tomatoes in that bed?',
              replies: ['Peppers', 'Potatoes', 'Bush beans'],
              right: 2,
              why: 'Peppers and potatoes are nightshades like tomatoes. Beans are a legume, so disease cannot carry over, and they add nitrogen to the soil.',
            },
          ],
          record: 'In your own words: why do market gardeners use the same beds every year and still rotate families?',
          after: 'A good bed plan is a map and a calendar in one. You will draw dozens of them.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do growers avoid planting the same crop family in the same bed year after year?',
          look: ['disease', 'pests', 'soil', 'family'],
          model: 'Members of a family share pests and diseases. Those survive in the soil and build up each year the family returns. Rotating to a different family starves them out and also spreads the soil\'s nutrient use.',
        },
      },
      { pause: PAUSE },
      { say: 'Beds, families, dates, spacing. Keep a map of every bed and write what grew where. Next time we climb out of the garden and into the orchard.' },
    ],
    recap: [
      'A market garden runs on permanent beds, about 30 inches wide, with paths between.',
      'Plants in one family share pests. Rotate: do not return a family to the same bed for about three years.',
      'Transplant slow or tender crops; direct-sow carrots, radish and beans. Plant lettuce a little at a time.',
      'Plants per bed = (bed length in inches ÷ spacing) × number of rows.',
    ],
    words: [
      { term: 'permanent bed', means: 'a growing strip that stays in the same place every year, with paths beside it' },
      { term: 'crop rotation', means: 'changing which plant family grows in a bed each year' },
      { term: 'succession planting', means: 'sowing or planting in steps, so a crop is ready over weeks, not all at once' },
      { term: 'days to maturity', means: 'days from seeding or transplanting to the first harvest, as printed on a packet' },
      { term: 'transplant', means: 'a young plant grown elsewhere and set out in the bed' },
      { term: 'last frost date', means: 'the average date of the last freezing night in spring, which differs by place' },
    ],
    homework: {
      deed: 'Draw a bed plan for one 100-foot bed',
      how: 'Choose three vegetables you would sell. On paper, draw one 30-inch by 100-foot bed with rows, spacing and plant count from a seed company\'s page. Note which family each crop belongs to, and write which family you would grow there next year.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'hort301-2',
    title: 'Orchard basics: sites, pruning and pollination',
    minutes: 14,
    goals: [
      'Choose an orchard site that avoids frost and wet feet',
      'Explain why many fruit trees need a pollinizer',
      'Make a heading cut and a thinning cut on a young tree',
    ],
    steps: [
      {
        say: "Move to the grafting bench. Vegetables forgive mistakes in a season. A tree remembers them for thirty years.",
        board: {
          title: 'HORT 301 · Lesson 2: The orchard',
          lines: [
            'Site: sun, drainage and cold air',
            'Zones and chill hours',
            'Pollination: bees, and a partner tree',
            'Pruning and training a young tree',
          ],
        },
      },
      { say: 'Start with the site, because it is the one thing you cannot prune. Fruit trees want full sun, six to eight hours or more, and soil that drains.' },
      { say: 'Cold air behaves like water. On a still frosty night it flows downhill and pools in low spots. Blossoms freeze there while the slope stays safe.' },
      {
        say: 'So a good orchard site sits on a gentle slope, with cold air able to drain away.',
        board: {
          title: 'Orchard site checklist',
          lines: [
            'Full sun: 6–8+ hours',
            'Gentle slope; avoid hollows where cold air pools',
            'Well-drained soil; roots hate standing water',
            'Soil pH about 6.0–6.5 for apples and peaches',
            'Room for the mature tree, and a way to reach it',
          ],
        },
      },
      {
        check: {
          ask: 'A grower has two sites: a low hollow by a creek, and a gentle slope above it. Late spring frosts are common. Which is better for peaches?',
          replies: ['The hollow, because it is sheltered', 'The slope, because cold air drains away', 'Either; frost only matters in winter'],
          right: 1,
          why: 'Peaches bloom early and blossoms freeze at only a few degrees below freezing. Cold air pools in the hollow and drains off the slope.',
        },
      },
      { say: 'Dwarfing rootstocks bring fruit sooner, often in two to four years. Standard trees can take much longer. So growers choose rootstock early.' },
      { say: 'Pick varieties for your climate. USDA hardiness zones are 10°F bands of average coldest winter temperature. Choose trees rated for your zone.' },
      { say: 'Fruit trees need winter cold to wake properly. Chill hours are hours below roughly 45°F. A variety needing more chill than you get blooms poorly.' },
      {
        say: 'Now pollination. A blossom becomes fruit only if pollen reaches it, and bees carry it. Many apples and sweet cherries cannot use their own pollen.',
        board: {
          title: 'Pollination',
          lines: [
            'Most apples need pollen from a different variety',
            'Both must bloom at the same time',
            'Crabapples are good pollen donors',
            'Triploid apples (Jonagold, Mutsu) shed sterile pollen',
            'Peach and sour cherry: usually self-fruitful',
          ],
        },
      },
      {
        check: {
          ask: 'A grower plants six apple trees, all the same variety, and gets very few apples despite many bees. What should she do?',
          replies: ['Prune harder', 'Add a different variety that blooms at the same time', 'Spray more water at bloom'],
          right: 1,
          why: 'Trees of one variety are clones and cannot fertilize each other. A second compatible variety supplies different pollen.',
        },
      },
      {
        say: 'Pruning lets light in, builds strong branches and balances fruit and growth. Prune apples in late winter, dormant, and never take more than a third.',
        board: {
          title: 'Two cuts',
          lines: [
            'Heading cut: cut a shoot back to a bud; makes it branch',
            'Thinning cut: remove a whole branch at its base',
            'Cut ¼ in above an outward bud, slanting away from it',
            'Remove first: dead, diseased, damaged, crossing branches',
            'Train branches wide, about 45–60° from straight up',
          ],
        },
      },
      { say: 'Fruit thinning is the other half. A tree left alone sets too much, the fruit stays small, and some bear only every other year. Thin to a hand\'s width.' },
      {
        say: 'Last, the money side: how many trees fit an acre? Trees need elbow room, which depends on the rootstock.',
        board: {
          title: 'Trees per acre',
          lines: [
            '1 acre = 43,560 ft²',
            'Spacing 15 ft × 20 ft = 300 ft² per tree',
            'Trees per acre = 43,560 ÷ area per tree',
            'Dwarf trees go closer; standard trees need more room',
          ],
        },
      },
      {
        solve: {
          title: 'Trees on an acre',
          prompt: 'You plant semi-dwarf apple trees 15 feet apart in rows 20 feet apart. About how many trees fit on one acre (43,560 ft²)? Round down to a whole tree.',
          answer: 145,
          tolerance: 1,
          unit: 'trees',
          hints: [
            'Each tree owns 15 × 20 square feet.',
            '15 × 20 = 300. Divide 43,560 by 300.',
          ],
          solution: 'Each tree owns 15 × 20 = 300 ft². 43,560 ÷ 300 = 145.2, so about 145 trees. In practice, paths and the edges cut this a little.',
          after: 'Closer spacing means more trees but earlier shade. Choose it with the rootstock, not on a whim.',
        },
      },
      {
        lab: {
          title: 'Heading and thinning a young whip',
          at: 1,
          intro: 'Come to the grafting bench. Marisol has a first-year apple whip, a pair of sharp pruners and a wooden spreader. Make the first cuts.',
          steps: [
            {
              do: 'Look at the new whip',
              see: 'One thin trunk with a bulge near the bottom where the graft union is, and a few small side shoots. The tag names the variety.',
            },
            {
              do: 'Choose the heading cut',
              ask: 'At planting you head the whip. Where do you cut?',
              replies: ['About 30 inches up, just above a bud', 'At the soil line', 'Nowhere; leave it as is'],
              right: 0,
              why: 'Heading the whip makes it branch low, setting the first scaffold branches. Cut just above a bud. Extension offices differ a few inches on height.',
            },
            {
              do: 'Make the cut',
              see: 'You cut a quarter inch above an outward-facing bud, slanting down and away. The bud will push out and the new branch will grow away from the center.',
            },
            {
              do: 'Spot the branch to remove next winter',
              ask: 'Which of these branches do you take out first?',
              replies: ['One crossing and rubbing a neighbor', 'A healthy branch growing out at a wide angle', 'The central leader'],
              right: 0,
              why: 'A rubbing branch wounds both and blocks light. A wide-angle branch is strong, and the leader is the trunk you are building.',
            },
            {
              do: 'Set the spreader',
              see: 'A notched stick pushes a steep branch out toward 60 degrees from vertical. Wide branches carry fruit better and are less likely to split under a heavy crop.',
            },
          ],
          record: 'In your own words: what is the difference between a heading cut and a thinning cut, and what does each do to the tree?',
          after: 'Good training in the first three years pays off for decades.',
        },
      },
      {
        note: {
          prompt: 'Name a fruit tree you would plant. Write what pollinizer it needs, and which of your site\'s features helps or hurts it.',
          example: 'Apple: needs a crabapple or a second variety; my slope drains cold air.',
        },
      },
      { pause: PAUSE },
      { say: 'Site, partner, pruning. Get those three right and a tree will outlast you.' },
    ],
    recap: [
      'Pick an orchard site with full sun, good drainage and a slope that drains cold air away from blossoms.',
      'Choose varieties for your hardiness zone and chill hours.',
      'Most apples need a different variety blooming at the same time. Same-variety trees cannot pollinate each other.',
      'Head a whip at planting, thin out crossing and dead wood, spread branches wide, and thin the fruit.',
    ],
    words: [
      { term: 'frost pocket', means: 'a low spot where cold air settles and freezes blossoms' },
      { term: 'hardiness zone', means: 'a map band of average coldest winter temperature, 10°F wide per zone' },
      { term: 'chill hours', means: 'winter hours below roughly 45°F that a fruit tree needs to bloom well' },
      { term: 'pollinizer', means: 'a tree of a different variety that supplies pollen to another' },
      { term: 'heading cut', means: 'cutting a shoot back to a bud, which makes it branch' },
      { term: 'thinning cut', means: 'removing a whole branch at its base to open the tree to light' },
    ],
    homework: {
      deed: 'Find your hardiness zone and one orchard variety for it',
      how: 'Look up the USDA Plant Hardiness Zone for your zip code on the USDA map. Then find a university extension page for apples or peaches in your state, and write down one variety rated for your zone and what pollinizer it needs.',
      link: 'https://planthardiness.ars.usda.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'hort301-3',
    title: 'Berries, vines and small fruits',
    minutes: 13,
    goals: [
      'Match strawberries, raspberries, blueberries and grapes to a site',
      'Prune summer-bearing and fall-bearing raspberries correctly',
      'Explain why blueberries need acid soil, and what a pH change means',
    ],
    steps: [
      {
        say: "Trees make you wait. Small fruits pay faster. Strawberries and raspberries can fruit within one to two years, and a bed of them fits in a yard.",
        board: {
          title: 'HORT 301 · Lesson 3: Small fruits',
          lines: [
            'Strawberries: crowns and renewal',
            'Raspberries: canes and their pruning',
            'Blueberries: acid soil and pH',
            'Grapes: vines, trellis and hard pruning',
          ],
        },
      },
      {
        say: 'Strawberries first. Types differ by when they fruit. All spread by runners.',
        board: {
          title: 'Strawberries',
          lines: [
            'June-bearing: one big crop in early summer',
            'Everbearing and day-neutral: smaller crops, summer to fall',
            'Plant with the crown level with the soil surface',
            'Pinch the first-year blossoms of June-bearers',
            'Straw mulch keeps berries clean; renew a bed in 3–4 years',
          ],
        },
      },
      { say: 'The crown is the short stem at the base. Plant it too deep and it rots; too shallow and the roots dry out. Soil line right at the middle of the crown.' },
      {
        say: 'Raspberries are tricky because their canes live two years. First-year canes are primocanes. In their second year they are floricanes.',
        board: {
          title: 'Raspberry canes',
          lines: [
            'Summer-bearing: fruit on last year\'s canes (floricanes)',
            'After fruiting, those canes die: cut them out',
            'Fall-bearing: fruit on this year\'s canes (primocanes)',
            'For fall crop only: mow all canes to the ground in late winter',
          ],
        },
      },
      {
        check: {
          ask: 'A summer-bearing raspberry patch has just finished fruiting in July. What do you prune?',
          replies: ['Every cane to the ground', 'Only the canes that just fruited; keep this year\'s new ones', 'Only the new green canes'],
          right: 1,
          why: 'Summer-bearing canes fruit once and die. Cut those out. The new canes will fruit next summer, so keep them.',
        },
      },
      { say: 'Blueberries are fussy about the soil. They want acid soil, pH about 4.5 to 5.5, and moist, airy ground with plenty of organic matter.' },
      { say: 'Plant a patch with two or more varieties. They self-pollinate somewhat, but cross-pollination gives bigger berries and a better crop.' },
      {
        say: 'Soil pH sounds small, but it is a logarithmic scale: each step is ten times. A drop of two steps is a hundredfold change.',
        board: {
          title: 'pH is logarithmic',
          lines: [
            'Each pH unit = 10 × change in acidity (hydrogen ions)',
            'pH 6 is 10 times more acidic than pH 7',
            'pH 5 is 100 times more acidic than pH 7',
            'Blueberries: pH 4.5–5.5. Most vegetables: about 6–7',
            'Elemental sulfur lowers soil pH slowly: test first',
          ],
        },
      },
      {
        solve: {
          title: 'How much more acid?',
          prompt: 'Blueberries want soil near pH 5. A garden bed tests at pH 7. How many times more acidic (more hydrogen ions) is pH 5 than pH 7?',
          answer: 100,
          unit: 'times',
          hints: [
            'Each pH unit is a factor of 10. How many units apart are 5 and 7?',
            'Two units: 10 × 10.',
          ],
          solution: 'The pH values differ by 7 − 5 = 2 units. Each unit is a factor of 10, so 10 × 10 = 100 times more acidic.',
          after: 'That is why you cannot fix a pH 7 bed with one handful of sulfur. It takes months and a soil test.',
        },
      },
      { say: 'Blueberries have shallow roots. A mulch of pine bark or sawdust keeps them moist and cool and helps hold the soil acid.' },
      { say: 'Birds love berries as much as you do. Netting is a standard cost of growing small fruit, so put it in the budget from the start.' },
      { say: 'Grapes are the vine fruit. They climb a trellis of posts and wires. Fruit grows on new shoots that arise from buds on last year\'s canes.' },
      { say: 'So you prune hard every winter, removing most of last year\'s growth, often 80 to 90 percent. An unpruned vine makes leaves and little good fruit.' },
      {
        check: {
          ask: 'A grower is afraid to cut her grapevine hard and leaves most of last year\'s growth. What happens?',
          replies: ['A bigger crop of better fruit', 'No leaves at all', 'Dense shade, many small bunches and poor fruit quality'],
          right: 2,
          why: 'Too many buds make a thicket of shoots that shade each other. The fruit ripens poorly. Hard pruning keeps vines open and the crop in balance.',
        },
      },
      {
        lab: {
          title: 'Matching fruit to soil',
          at: 0,
          intro: 'Come to the demonstration table. Marisol has three bags of soil with pH strips and a plan to plant. Test, then choose.',
          steps: [
            {
              do: 'Test sample A with a pH strip',
              see: 'The strip turns the color for pH 5.0. The soil is dark, peaty and open, with a lot of organic matter.',
            },
            {
              do: 'Choose the crop for sample A',
              ask: 'Which fruit suits this soil?',
              replies: ['Blueberries', 'Grapes', 'Strawberries only'],
              right: 0,
              why: 'Blueberries thrive at pH 4.5 to 5.5 in open, organic soil. Grapes and strawberries prefer a higher pH, around 6 to 6.5.',
            },
            {
              do: 'Test sample B',
              see: 'The strip reads pH 7.3. Leaves from a blueberry planted here the year before are pale yellow with green veins, from iron it cannot take up.',
            },
            {
              do: 'Decide what to do for sample B',
              ask: 'A grower wants blueberries here. What is the sensible step?',
              replies: ['Test the soil, then lower the pH with sulfur well before planting', 'Add lime to raise the pH', 'Plant anyway and fertilize heavily'],
              right: 0,
              why: 'Lime raises pH, the wrong way. Fertilizer does not fix a pH problem. Sulfur works slowly, so test and treat the bed months ahead.',
            },
          ],
          record: 'In your own words: how would you decide which small fruit to plant in a spot of your own?',
          after: 'Match the crop to the site. It is cheaper than changing the site.',
        },
      },
      {
        note: {
          prompt: 'Choose one small fruit you would grow. Write its soil pH range, what it needs to fruit, and one task it needs each year.',
          example: 'Strawberries: pH 6–6.5; crown at soil level; renew the bed every 3–4 years.',
        },
      },
      { pause: PAUSE },
      { say: 'Crown, cane, pH, trellis. Four words, four fruits, four things to get right.' },
    ],
    recap: [
      'Strawberries: set the crown at the soil line, pinch first-year blossoms of June-bearers, and renew beds every few years.',
      'Raspberries: summer-bearing fruit on last year\'s canes (cut them out after fruiting); fall-bearing fruit on this year\'s.',
      'Blueberries want acid soil (pH about 4.5 to 5.5) and more than one variety. Each pH unit is a tenfold change.',
      'Grapes fruit on new shoots from last year\'s canes, so prune hard every winter on a trellis.',
    ],
    words: [
      { term: 'crown', means: 'the short stem at the base of a strawberry plant, where leaves and roots meet' },
      { term: 'floricane', means: 'a raspberry cane in its second year, the one that fruits in summer' },
      { term: 'primocane', means: 'a raspberry cane in its first year' },
      { term: 'acid soil', means: 'soil with a low pH, below 7; blueberries want about 4.5 to 5.5' },
      { term: 'trellis', means: 'posts and wires that hold a vine up in rows' },
      { term: 'June-bearing', means: 'a strawberry that gives one large crop in early summer' },
    ],
    homework: {
      deed: 'Test your soil pH and match a fruit to it',
      how: 'Buy a home pH test kit or get a soil test through your state\'s extension service. Test a spot where you could plant, record the pH, and look up which of strawberries, raspberries, blueberries or grapes fits it best.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'hort301-4',
    title: 'Harvest, postharvest handling and storage',
    minutes: 14,
    goals: [
      'Say when to harvest and which crops keep ripening afterward',
      'Cool produce fast and work out its cooling curve',
      'Choose storage temperature, humidity and companions for common crops',
    ],
    steps: [
      {
        say: "Come to the mist bed. Finn has a tub of ice water and a thermometer. The crop is not done when you pick it. It is only half done.",
        board: {
          title: 'HORT 301 · Lesson 4: Harvest and storage',
          lines: [
            'Harvest at the right stage',
            'Produce is alive and breathing',
            'Cool it fast: field heat and the cooling curve',
            'Storage: temperature, humidity, ethylene, curing',
          ],
        },
      },
      { say: 'Start with picking time. Some crops keep ripening after you pick them, such as tomatoes, apples, pears and peaches. Others only ripen on the plant.' },
      { say: 'Strawberries, grapes, peppers and cucumbers will not sweeten off the plant, so pick at the right stage. A tomato at first blush colors on a counter.' },
      { say: 'Harvested produce is still alive. It breathes, burning sugar and giving off heat. The warmer it is, the faster it breathes and the faster it spoils.' },
      {
        say: 'That is why growers fight field heat, the warmth a crop carries from the sun. Pick in the cool morning, keep it in shade, and cool it quickly.',
        board: {
          title: 'The cold chain',
          lines: [
            'Pick in the cool morning; keep in shade',
            'Remove field heat: cold water, forced air, ice or cooler',
            'Hold at the right temperature and humidity',
            'Handle gently: bruises start rot',
            'Never break the chain between farm and buyer',
          ],
        },
      },
      {
        say: 'Cooling follows a curve. The seven-eighths cooling time removes seven-eighths of the gap between crop and cold. It equals three half-cooling times.',
        board: {
          title: 'The cooling curve',
          lines: [
            'Half-cooling time: time to close half the gap',
            'Crop 90°F, water 40°F: gap = 50°F',
            'After 1 half-time: gap 25 → 65°F',
            'After 2: gap 12.5 → 52.5°F · after 3: gap 6.25 → 46.25°F',
            'Three half-times is the seven-eighths time',
          ],
        },
      },
      {
        solve: {
          title: 'How cool after an hour?',
          prompt: 'Lettuce at 80°F goes into a 36°F cooler. Its half-cooling time is 20 minutes. What is its temperature after one hour?',
          answer: 41.5,
          tolerance: 0.3,
          unit: '°F',
          hints: [
            'The gap is 80 − 36 = 44°F. One hour is three half-cooling times.',
            'The gap halves three times: 44, 22, 11, 5.5. Add the 36°F cooler back.',
          ],
          solution: 'Gap = 80 − 36 = 44°F. Three half-times: 44 → 22 → 11 → 5.5. Temperature = 36 + 5.5 = 41.5°F.',
          after: 'That is why fast cooling matters: most of the gap closes in the first 40 minutes.',
        },
      },
      {
        check: {
          ask: 'A grower puts a crate of warm strawberries in a cooler an hour after picking them in the hot sun, and another at once. Which keeps better, and why?',
          replies: ['The one cooled at once, because respiration slows as it cools', 'The one that waited; it dried out nicely', 'Both the same'],
          right: 0,
          why: 'Warm produce breathes fast and loses quality quickly. Strawberries lose a lot in an hour of heat. The sooner they are cold, the longer they last.',
        },
      },
      { say: 'Not every crop likes cold. Cucumbers, peppers, basil and tomatoes get chilling injury below roughly 50°F: pits, soft spots and lost flavor.' },
      { say: 'Humidity matters too. Leafy greens, carrots and radishes want air near 95 to 100 percent humidity, or they wilt. Onions and garlic want dry air.' },
      {
        say: 'Ethylene is a gas that ripe apples, tomatoes and peaches give off. It speeds ripening and aging in nearby produce. Some crops are very sensitive.',
        board: {
          title: 'Storage at a glance (typical)',
          lines: [
            'Leafy greens, radish: near 32°F, very humid',
            'Tomatoes, peppers, cucumbers, basil: above about 50°F',
            'Apples: near 32°F; keep away from leafy greens',
            'Onions, garlic: cure until necks are dry, then cool and dry',
            'Potatoes: cure 1–2 weeks, then cool, dark, ~40°F+',
          ],
        },
      },
      { say: 'Curing lets skins dry and toughen so a crop stores for months. Potatoes, onions, garlic, squash and sweet potatoes each get a cure of their own.' },
      {
        check: {
          ask: 'A market grower stores apples in the same walk-in cooler as lettuce and the lettuce turns spotty and yellow in a week. What is the likely cause?',
          replies: ['Ethylene from the apples', 'Too little light', 'Too much humidity from the lettuce'],
          right: 0,
          why: 'Apples give off ethylene, which speeds aging and causes spots in lettuce and other greens. Store ethylene producers and sensitive crops apart.',
        },
      },
      {
        lab: {
          title: 'The ice bath at the mist bed',
          at: 2,
          intro: 'Come to the mist bed. Finn has a bunch of radishes just pulled from the sun, a thermometer, a tub of ice water and a tray of limp spinach.',
          steps: [
            {
              do: 'Probe a radish just pulled',
              see: 'The thermometer reads 86°F at the center of the root. Field heat. The leaves are already softening.',
            },
            {
              do: 'Put the bunch in the ice bath',
              see: 'After ten minutes the thermometer reads in the 50s. After twenty minutes it reads close to 40°F. The tops stand up crisp again.',
            },
            {
              do: 'Spot the problem with the spinach',
              ask: 'The spinach is limp and the tray sat in the sun while you worked. What is the first thing to do?',
              replies: ['Move it to shade and cool it, then keep it humid', 'Leave it; spinach is tough', 'Put it in a warm room'],
              right: 0,
              why: 'Wilting is water loss that speeds with heat. Cool it, keep it near saturated air, and sell it soon. Spinach is very perishable.',
            },
            {
              do: 'Decide how to store the cooled radishes',
              ask: 'Where do the radishes go next?',
              replies: ['In a cold, humid cooler, away from apples', 'On a shelf at room temperature', 'In a dry warm shed to cure'],
              right: 0,
              why: 'Radishes keep best near freezing and very humid. Curing is for onions and potatoes, not radishes. Keep them away from ethylene.',
            },
          ],
          record: 'In your own words: why does cooling a crop quickly matter more than storing it perfectly later?',
          after: 'Hydrocooling is simple and cheap, and it is one of the best investments a small farm can make.',
        },
      },
      { say: 'One more piece. Grade and pack with care: sort for size and damage, handle gently, and use clean, drinkable water for washing.' },
      { say: 'In the U.S., food safety rules cover many farms; very small ones may be exempt. Check the FDA Produce Safety Rule and your state first.' },
      {
        explain: {
          ask: 'In your own words: why is a crop that is picked well but handled badly still a bad crop?',
          look: ['cool', 'respiration', 'quality', 'shelf life'],
          model: 'Picked produce is still alive and breathing, so heat and rough handling use up its quality fast. A crop that is not cooled or that is bruised loses shelf life and price, no matter how well it grew.',
        },
      },
      { pause: PAUSE },
      { say: 'Grow it well, pick it right, cool it fast. That is the whole business of fresh produce.' },
    ],
    recap: [
      'Tomatoes, apples and pears keep ripening after picking; strawberries, grapes, peppers and cucumbers do not, so pick them at the right stage.',
      'Produce breathes and warms. Pick cool, shade it, and remove field heat fast: temperature falls by halves each half-cooling time.',
      'Chilling-sensitive crops (cucumber, pepper, basil, tomato) go no colder than about 50°F; greens want near-saturated air.',
      'Ethylene from ripe apples and tomatoes spoils sensitive crops. Cure onions, garlic and potatoes before storing.',
    ],
    words: [
      { term: 'field heat', means: 'warmth a crop carries from the sun and soil when it is picked' },
      { term: 'respiration', means: 'a harvested crop\'s breathing: it burns sugar and gives off heat' },
      { term: 'hydrocooling', means: 'cooling produce quickly with cold water' },
      { term: 'chilling injury', means: 'damage to tender crops stored too cold, though still above freezing' },
      { term: 'ethylene', means: 'a gas given off by ripe fruit that speeds ripening and aging' },
      { term: 'curing', means: 'letting a crop\'s skin dry and toughen so it stores for months' },
      { term: 'cold chain', means: 'keeping produce cold all the way from the field to the buyer' },
    ],
    homework: {
      deed: 'Time how fast something cools in your fridge',
      how: 'Take a warm, safe item, such as a cooked potato or a bottle of room-temperature water, and a kitchen thermometer. Put it in the refrigerator and record its temperature every 20 minutes for an hour. Work out the gap each time and see how it halves.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A bed grew peppers last year. Which crop is the best choice for it this year for rotation?',
    replies: ['Tomatoes', 'Eggplant', 'Potatoes', 'Bush beans'],
    right: 3,
    why: 'Peppers, tomatoes, eggplant and potatoes are all nightshades. Beans belong to a different family, so disease and pests do not carry over.',
  },
  {
    ask: 'A bed is 50 feet long with 2 rows of lettuce, each plant 12 inches apart. How many plants does it hold?',
    replies: ['50', '600', '100', '1,200'],
    right: 2,
    why: '50 feet ÷ 1 foot = 50 plants a row. Two rows hold 100.',
  },
  {
    ask: 'You want lettuce every week for the whole summer. What is the best planting plan?',
    replies: ['Plant it all on one day in spring', 'Plant it only in fall', 'Plant at the last frost and never again', 'Plant a little every one to two weeks'],
    right: 3,
    why: 'Succession planting spreads the harvest: each planting is ready at a different time.',
  },
  {
    ask: 'Why are frost pockets bad places for an orchard?',
    replies: ['Cold air flows downhill and pools there, freezing blossoms', 'The soil is always too dry', 'Bees avoid them', 'They get too much sun'],
    right: 0,
    why: 'On still nights cold air drains downhill and settles in hollows, where open blossoms can freeze.',
  },
  {
    ask: 'A grower plants eight trees of one apple variety and gets little fruit. What is the best fix?',
    replies: ['Add a compatible variety that blooms at the same time', 'Prune off the fruit buds', 'Add more nitrogen', 'Water at bloom'],
    right: 0,
    why: 'Trees of one variety are clones and cannot pollinate each other. A second variety supplies pollen.',
  },
  {
    ask: 'When summer-bearing raspberries finish fruiting, what do you do?',
    replies: ['Cut every cane to the ground', 'Cut out the canes that just fruited and keep the new ones', 'Cut out the new canes only', 'Prune nothing'],
    right: 1,
    why: 'Summer-bearing canes fruit in their second year and then die. The new canes will fruit next summer.',
  },
  {
    ask: 'Soil tests at pH 7. How many times more acidic is pH 5 soil, which blueberries want?',
    replies: ['2 times', '10 times', '100 times', '1,000 times'],
    right: 2,
    why: 'Each pH unit is a tenfold change. Two units apart is 10 × 10 = 100 times.',
  },
  {
    ask: 'Which fruit keeps ripening after it is picked?',
    replies: ['Strawberry', 'Grape', 'Cucumber', 'Pear'],
    right: 3,
    why: 'Pears, like apples and tomatoes, are picked mature and ripen off the plant. Strawberries, grapes and cucumbers do not ripen further.',
  },
  {
    ask: 'A crop is at 90°F. It goes into a 40°F cooler with a half-cooling time of 30 minutes. About what is its temperature after 1 hour?',
    replies: ['52.5°F', '40°F', '65°F', '75°F'],
    right: 0,
    why: 'The gap is 50°F. After two half-times it is 12.5°F, so the crop is 40 + 12.5 = 52.5°F.',
  },
  {
    ask: 'A grower keeps apples with lettuce and the lettuce spots. What is the likely cause?',
    replies: ['Chilling injury', 'Ethylene from the apples', 'Too little humidity', 'Low light'],
    right: 1,
    why: 'Apples give off ethylene, a ripening gas that damages lettuce and other greens.',
  },
];
