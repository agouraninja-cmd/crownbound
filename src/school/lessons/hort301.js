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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'hort301-5',
    title: 'Scheduling a crop backward from market day',
    minutes: 13,
    goals: [
      'Work back from a sale date to a sowing date',
      'Add the greenhouse weeks that a transplant needs',
      'Check a schedule against the last frost date',
    ],
    steps: [
      {
        say: "Unit two is practice. Last unit you learned the parts. Now we work harder cases until you are sure. First skill: counting backward.",
        board: {
          title: 'HORT 301 · Lesson 5: Back-scheduling',
          lines: [
            'Start with the day you want to sell',
            'Subtract days to maturity',
            'Subtract greenhouse weeks for transplants',
            'Check the result against the frost date',
          ],
        },
      },
      { say: "Beginners plant when the weather feels nice and see what happens. A grower starts from a market date and subtracts. Dates are planned, not guessed." },
      {
        say: "Here is the worked case. You want broccoli heads at market on Saturday, June 20. The packet says 60 days to maturity from transplanting.",
        board: {
          title: 'Worked case: broccoli for June 20',
          lines: [
            'Market day: June 20',
            'Maturity: 60 days from transplant',
            'Transplant date: June 20 minus 60 days = April 21',
            'Greenhouse: 5 weeks (35 days) before that',
            'Sow seed in trays: April 21 minus 35 days = March 17',
          ],
        },
      },
      { say: "Count carefully across months. From April 21, nine days reach April 30, thirty-one more reach May 31, and twenty more reach June 20. That is 60." },
      {
        say: "Notice what the packet counts from. Some count from seed, some from transplant. Read that line twice: it moves the date by weeks.",
        board: {
          title: 'Which clock does the packet use?',
          lines: [
            'From transplant: add greenhouse weeks before it',
            'From direct sowing: sow on the date you count back to',
            'Cool crops grow slowly in cold weather',
            'Add 3–7 buffer days to every harvest date',
          ],
        },
      },
      {
        check: {
          ask: "A packet says 55 days to maturity from direct sowing. You want the first pick on July 15. Which sowing date works?",
          replies: ["May 21", "June 15", "July 1", "April 1"],
          right: 0,
          why: "July 15 minus 55 days is May 21. June 15 would give only 30 days, and the crop would not be ready by July 15.",
        },
      },
      { say: "Weather bends the numbers. Days to maturity assume ordinary weather. A cool spring can add a week, so growers pad the schedule a few days." },
      { say: "Frost is the other limit. Tender crops like tomatoes, peppers and squash go out only after the average last frost date. Your plan must respect it." },
      {
        say: "Work the tomato case. Say the last frost is May 10, and tomatoes are started six to eight weeks before they go out. Count back from that day.",
        board: {
          title: 'Tomatoes against the frost date',
          lines: [
            'Last frost date: May 10 (ask your extension office)',
            'Transplant out: on or just after May 10',
            'Start seed 6–8 weeks before: about March 15–29',
            'Seven weeks is 49 days: May 10 back to March 22',
          ],
        },
      },
      {
        check: {
          ask: "Your last frost date is May 10 and you start peppers 8 weeks before transplanting them on that day. About when do you sow seed?",
          replies: ["March 15", "April 12", "May 3"],
          right: 0,
          why: "Eight weeks is 56 days. May 10 back 56 days is March 15. Peppers grow slowly, which is why they start earliest.",
        },
      },
      { say: "Now the steady supply. A succession plan is a list of dates, one per planting. Write all of them down on the calendar before the season starts." },
      {
        solve: {
          title: 'Count the plantings',
          prompt: 'You sow lettuce every 2 weeks, beginning April 20 and ending with a planting on June 15. April 20 counts as the first. How many plantings is that?',
          answer: 5,
          unit: 'plantings',
          hints: [
            'List them: April 20, then 14 days later, then 14 more.',
            'April 20, May 4, May 18, June 1, June 15.',
          ],
          solution: 'April 20, May 4, May 18, June 1 and June 15. That is 5 plantings, with the first and last both counted.',
          after: 'Counting both ends is the classic slip. Always write the list out.',
        },
      },
      { say: "Keep the calendar where you will see it. A date that lives only in your head gets missed in the busy weeks of May." },
      { say: "Another slip is forgetting the harvest window. Lettuce holds about a week before it toughens. Plan the next planting so it is ready as that one fades." },
      {
        solve: {
          title: 'Cucumbers for market',
          prompt: 'Cucumbers are direct-sown and need 55 days from sowing. You sow on May 21. On what day of July is the first possible harvest? Give the day number.',
          answer: 15,
          hints: [
            'May 21 plus 10 days is May 31.',
            'Thirty more days reach June 30, then 15 more days.',
          ],
          solution: 'May 21 to May 31 is 10 days. May 31 to June 30 is 30 days, 40 so far. 15 more days gives July 15.',
          after: 'Run it forward as a check. If forward and backward agree, the date is right.',
        },
      },
      {
        lab: {
          title: 'Reading a planting calendar',
          at: 0,
          intro: 'Come to the demonstration table. A season calendar lies open here, with some dates already filled in. Check each one like a grower.',
          steps: [
            {
              do: 'Read the first row',
              ask: 'Beets, sown April 8, 55 days to maturity. When is the earliest harvest?',
              replies: ['About June 2', 'About May 8', 'About July 8'],
              right: 0,
              why: 'April 8 plus 55 days is June 2. May 8 is only 30 days. Always add the full count.',
            },
            {
              do: 'Check the tomato row',
              see: 'Tomatoes are marked "transplant April 12." The sheet notes the last frost is May 10. A frost could kill the plants four weeks before that date.',
            },
            {
              do: 'Decide what to do about it',
              ask: 'What is the best fix?',
              replies: ['Move transplanting to about May 10', 'Leave it; tomatoes are tough', 'Move it earlier'],
              right: 0,
              why: 'Tomatoes are frost tender. Set them out near the last frost date, or protect them, and adjust the seed date to match.',
            },
            {
              do: 'Look for the missing buffer',
              see: 'Every harvest date is the earliest possible date. Marisol has penciled in "plus 5 days" beside each. Cold springs and slow plants make that padding worth having.',
            },
          ],
          record: 'In your own words: how do you check that a planting date works for both the market date and the frost date?',
          after: 'A schedule that survives the frost check and the buffer check is one you can trust.',
        },
      },
      {
        note: {
          prompt: 'Pick one vegetable and a market date. Work backward step by step and write the sowing date.',
          example: 'Beets for June 27: 55 days back is May 3; allow 5 days padding, so sow April 28.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: "Start at the market date, subtract the days, respect the frost, and pad a little. Next time we turn those plants into numbers and money." },
    ],
    recap: [
      'Work backward: market date minus days to maturity minus greenhouse weeks gives the sowing date.',
      'Check whether days to maturity count from seed or from transplant. It changes the date by weeks.',
      'Tender crops go out after the last frost date; a plan must pass that check as well as the market check.',
    ],
    words: [
      { term: 'back-scheduling', means: 'working from the sale date backward to find when to sow or plant' },
      { term: 'buffer', means: 'extra days added to a schedule for cold weather or slow growth' },
      { term: 'succession plan', means: 'a dated list of plantings that spreads a harvest across weeks' },
      { term: 'average last frost', means: 'the typical date of the last freezing night in spring in your area' },
    ],
    homework: {
      deed: 'Back-schedule three crops from your own frost date',
      how: "1. Find your average last frost date from your county extension office or a seed company's frost chart.\n2. Pick three vegetables and read their days to maturity and whether they count from seed or transplant.\n3. Choose a market or dinner date for each and count backward to a sowing date.\n4. Put it in a table (crop, sow, transplant, harvest) and check each against the frost date.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'hort301-6',
    title: 'Plants, yield and what a bed earns',
    minutes: 13,
    goals: [
      'Order seed with germination and losses in mind',
      'Estimate what a bed will bring in after culls',
      'Find income per foot of bed',
    ],
    steps: [
      {
        say: "A schedule tells you when. Numbers tell you whether it pays. Three calculations cover most of it: seed to order, pounds to sell, dollars per bed.",
        board: {
          title: 'HORT 301 · Lesson 6: Yield and income',
          lines: [
            'Seed: plants needed ÷ germination rate',
            'Pounds: plants × yield × share that sells',
            'Income: pounds × price',
            'Compare beds by income per foot',
          ],
        },
      },
      { say: "Not every seed sprouts. Germination is the share that does, and it is printed on the packet. A seed lot at 90 percent leaves one in ten ungrown." },
      {
        say: "So to end up with plants, you divide. Need 450 plants and the packet says 90 percent? Divide 450 by 0.9, which gives 500 seeds.",
        board: {
          title: 'Seed to order',
          lines: [
            'Seeds = plants needed ÷ germination rate',
            '450 plants ÷ 0.90 = 500 seeds',
            'Not 450 + 10%, which gives 495',
            'Transplants die too: allow a few extra',
          ],
        },
      },
      {
        check: {
          ask: 'You need 300 pepper plants and the seed lot germinates at 80 percent. How many seeds do you sow?',
          replies: ['240', '375', '320', '300'],
          right: 1,
          why: 'Divide by the rate: 300 ÷ 0.8 = 375. Multiplying by 0.8 or adding 20 percent would leave you short.',
        },
      },
      { say: "Next, how much each plant gives. A tomato plant, a head of lettuce, a foot of carrots: the unit is whatever you sell." },
      { say: "Packet claims and catalog yields are best cases. Your own log is the honest source. Until you have one, estimate low and plan on a thin margin." },
      {
        say: "Then the cull pile. Some harvest is too small, split or blemished to sell. Pack-out is the share that sells.",
        board: {
          title: 'Pack-out',
          lines: [
            'Pack-out = pounds that sell ÷ pounds picked',
            '85% pack-out: 15 of every 100 lb are culls',
            'Pounds sold = pounds picked × pack-out',
            'Track culls by cause: splits, pests, size',
          ],
        },
      },
      { say: "Culls are not always waste. Seconds can go to a stand, a soup kitchen or a canning customer. Still, plan your income on the first-quality share." },
      { say: "Prices move, too. A bunch of radishes in June may sell for more than in August. Use a price you saw at a real market, not the best one." },
      {
        say: "Put it together on one bed: peppers, 100 plants, five pounds of good fruit per plant, sold at three dollars a pound.",
        board: {
          title: 'One bed, start to dollars',
          lines: [
            '100 plants × 5 lb = 500 lb marketable',
            '500 lb × $3.00 = $1,500 income',
            'Bed is 100 ft long: $1,500 ÷ 100 = $15 per foot',
            'Costs are not counted yet; that is lesson 12',
          ],
        },
      },
      {
        solve: {
          title: 'Seed for a lettuce bed',
          prompt: 'A bed needs 450 lettuce plants. The seed germinates at 90 percent. How many seeds should you sow?',
          answer: 500,
          unit: 'seeds',
          hints: [
            'You divide by the germination rate, as a decimal: 0.90.',
            '450 ÷ 0.9 is 500.',
          ],
          solution: '450 ÷ 0.90 = 500 seeds. At 90 percent, 500 seeds give about 450 plants.',
          after: 'In practice you sow a few more and keep the strongest seedlings.',
        },
      },
      {
        check: {
          ask: 'A crop grew 400 pounds, and 15 percent were culls. Which expression gives pounds that sell?',
          replies: ['400 × 0.15', '400 × 0.85', '400 ÷ 0.85'],
          right: 1,
          why: 'If 15 percent are culls, 85 percent sell, so 400 × 0.85 = 340 pounds. 400 × 0.15 is the cull pile.',
        },
      },
      {
        solve: {
          title: 'Tomato bed income',
          prompt: 'A bed grew 400 pounds of tomatoes. 15 percent were culls. The rest sold at $2.50 a pound. What was the income in dollars?',
          answer: 850,
          unit: 'dollars',
          hints: [
            'Find the pounds that sell first: 85 percent of 400.',
            '340 pounds × $2.50.',
          ],
          solution: '400 × 0.85 = 340 pounds sold. 340 × $2.50 = $850.',
          after: 'The bed is 100 feet, so that is $8.50 a foot. Compare crops that way.',
        },
      },
      { say: "Income per foot is how you decide what deserves your beds. A crop with a quick turn, like radishes, may beat a slow one even at a lower price." },
      { say: "Watch the time too. A bed that gives three crops in a year may out-earn one slow crop. Income per bed per season is the fair test." },
      {
        lab: {
          title: 'The harvest sheet',
          at: 0,
          intro: 'Come to the demonstration table. A harvest sheet lies here with weights and sales for three beds. Work it like a grower checking a season.',
          steps: [
            {
              do: 'Read bed A',
              ask: 'Bed A: 200 lb picked, 40 lb culled, sold at $2 a pound. What is the income?',
              replies: ['$320', '$400', '$80'],
              right: 0,
              why: 'The sold pounds are 200 minus 40, which is 160. 160 × $2 = $320. $400 would count the culls as sales.',
            },
            {
              do: 'Compare the three beds',
              see: 'Bed A earns $3.20 a foot on 100 feet. Bed B earns $5.10 a foot, though it sold for a lower price, because its pack-out was high. Bed C earns $1.80.',
            },
            {
              do: 'Read the pattern',
              ask: 'Bed B has a lower price but higher income. What explains it?',
              replies: ['More of its harvest was marketable', 'Its soil was sandier', 'It was closer to the road'],
              right: 0,
              why: 'Fewer culls means more pounds sold. Pack-out can matter as much as price, so it is worth tracking.',
            },
          ],
          record: 'In your own words: why is income per foot a fairer comparison than total income?',
          after: 'Now the sheet tells you which beds to repeat and which to rethink.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do you divide by the germination rate instead of adding a percent to the seed count?',
          look: ['germination', 'divide', 'plants', 'rate'],
          model: 'The germination rate is the share of seeds that sprout, so sprouts equal seeds times the rate. To get a target number of plants you reverse it and divide the target by the rate.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: "Seed, pounds, dollars, and the foot of bed as your yardstick. Keep real records and next year's guesses turn into facts." },
    ],
    recap: [
      'Seeds to order = plants needed ÷ germination rate, as a decimal.',
      'Pounds that sell = pounds picked × pack-out, the share that is not culled.',
      'Income = pounds sold × price; income per foot of bed lets you compare crops fairly.',
    ],
    words: [
      { term: 'germination rate', means: 'the share of seeds that sprout, printed on the packet' },
      { term: 'pack-out', means: 'the share of a harvest that is good enough to sell' },
      { term: 'cull', means: 'a harvested piece rejected as too small, damaged or blemished' },
      { term: 'income per bed foot', means: 'a bed\'s sales divided by its length, for comparing crops' },
    ],
    homework: {
      deed: 'Price out one imaginary bed in a spreadsheet',
      how: "1. Pick one vegetable and find a typical price per pound or per bunch from a farmers market or grocery listing near you.\n2. Using a seed catalog, find spacing and the germination rate or a typical one.\n3. In Google Sheets or on paper, work out plants, seeds to order, pounds sold with a 15 percent cull, income and income per foot.\n4. Save it as a one-page file.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'hort301-7',
    title: 'Training a young tree through its first three years',
    minutes: 14,
    goals: [
      'Say what to do to a fruit tree in each of its first three years',
      'Spot the pruning mistakes beginners make',
      'Count trees in a row and plan pollinizers',
    ],
    steps: [
      {
        say: "Last time with trees we made the first cuts. Today we follow a tree for three years, then find the errors that cost new growers a decade of fruit.",
        board: {
          title: 'HORT 301 · Lesson 7: Three years of training',
          lines: [
            'Year 1: plant high, head the whip, protect it',
            'Year 2: choose scaffold branches',
            'Year 3: spread, thin and balance',
            'Mistakes to catch before they set',
          ],
        },
      },
      { say: "Plant it right and half the work is done. Keep the graft union two or three inches above soil. Buried, the scion roots and the tree grows too big." },
      { say: "The first year is for roots and framework, not fruit. Pick off the blossoms in year one, and often year two, so energy goes into the tree." },
      {
        say: "Year two, you choose the frame. A central leader tree has one upright trunk and three to five scaffold branches spaced around it and up it.",
        board: {
          title: 'Choosing scaffolds, year 2',
          lines: [
            'Keep one upright leader as the trunk',
            'Keep 3–5 scaffolds spaced around, 6+ in apart up the trunk',
            'Choose wide angles, 45–60° from straight up',
            'Remove branches that grow straight up beside the leader',
            'Cut off any rival to the leader',
          ],
        },
      },
      { say: "Spacing around matters. Scaffolds stacked at one spot make a weak crotch. Spread them like a spiral staircase so each gets light and strength." },
      {
        check: {
          ask: 'A second-year apple has two shoots racing to be the top, both vertical and about equal. What do you do?',
          replies: ['Keep both for a heavier crop', 'Remove one and keep the better leader', 'Cut the tree down to a stump'],
          right: 1,
          why: 'Two equal leaders form a tight V that tends to split. Choose the stronger and cut the other at its base.',
        },
      },
      {
        say: "Year three, you bend and balance. Spreaders and weights pull steep branches outward, and level branches set fruit buds sooner.",
        board: {
          title: 'Year 3: bend and balance',
          lines: [
            'Spread steep branches toward 60° with sticks or weights',
            'Remove water sprouts and rubbing branches',
            'Keep the leader the tallest part of the tree',
            'Let a few fruit set, thinned wide, if the tree is strong',
          ],
        },
      },
      { say: "A tree trained wide holds its crop better. Branches at a narrow angle carry weight poorly and can tear off in wind or under a heavy load." },
      { say: "Now the mistakes. Topping a tree makes a thicket of water sprouts. Stubs invite rot, and cutting flush with the trunk cuts into the branch collar." },
      { say: "The branch collar is the slight swelling where a branch joins. Cut just outside it. That is where the tree seals the wound." },
      {
        say: "Two growths go each year: suckers and water sprouts. Suckers rise from the rootstock below the graft. Water sprouts shoot up from branches.",
        board: {
          title: 'Common pruning mistakes',
          lines: [
            'Topping the leader: makes a thicket, not fruit',
            'Leaving stubs or cutting flush: cut at the branch collar',
            'Taking more than a third in one winter',
            'Pruning heavily in summer on a young tree',
            'Letting suckers grow: they steal from the scion',
          ],
        },
      },
      {
        check: {
          ask: 'A shoot rises from the trunk below the graft union of a dwarf apple. What is it, and what do you do?',
          replies: ['A sucker from the rootstock; remove it at the base', 'A fruit spur; leave it', 'A scaffold branch; train it'],
          right: 0,
          why: 'Growth below the graft comes from the rootstock, which is a different plant. Left alone it steals vigor from the variety you want.',
        },
      },
      { say: "Layout is part of practice. In a row a tree stands at both ends, so the count is the gaps plus one. It is the fence post problem." },
      {
        solve: {
          title: 'Trees in a row',
          prompt: 'A row is 180 feet long and trees are planted 12 feet apart, with a tree at each end of the row. How many trees fit in the row?',
          answer: 16,
          unit: 'trees',
          hints: [
            'First count the gaps: 180 ÷ 12.',
            '15 gaps. A tree stands at the start of each gap, plus one at the very end.',
          ],
          solution: '180 ÷ 12 = 15 gaps. Trees at both ends mean 15 + 1 = 16 trees.',
          after: 'The same trick counts fence posts. Draw it if you are unsure.',
        },
      },
      {
        lab: {
          title: 'Reading a young tree',
          at: 1,
          intro: 'Come to the grafting bench. Marisol has a second-year apple on the bench with her pruners. Read it and decide each cut.',
          steps: [
            {
              do: 'Look over the tree',
              see: 'A central trunk, a bulge at the graft union well above the pot soil, four side branches, two vertical shoots near the top and one sprout low on the rootstock.',
            },
            {
              do: 'Pick the first cut',
              ask: 'Which growth do you remove first?',
              replies: ['The sprout below the graft union', 'The widest side branch', 'The strongest scaffold'],
              right: 0,
              why: 'Rootstock suckers go first. The wide branch and the strong scaffold are exactly what you are keeping.',
            },
            {
              do: 'Handle the two rival shoots',
              ask: 'Two vertical shoots compete at the top. What do you do?',
              replies: ['Cut the weaker one off at its base and keep the other as leader', 'Cut both', 'Tie them together'],
              right: 0,
              why: 'One leader only. Remove the weaker at its base, just outside the branch collar, and leave the stronger to carry on.',
            },
            {
              do: 'Count what you took',
              ask: 'The tree has twelve main shoots. You removed three. Is that within the one-third limit?',
              replies: ['Yes, three is under a third of twelve', 'No, a third of twelve is two', 'Only if you wait a year'],
              right: 0,
              why: 'A third of twelve is four, so three is safe. Staying under a third keeps the tree from a heavy flush of water sprouts.',
            },
          ],
          record: 'In your own words: which growth do you remove first on a young tree, and why?',
          after: 'Good cuts are cheap. Bad ones cost years.',
        },
      },
      {
        note: {
          prompt: 'Write the three cuts you would make on a young apple tree and what each cut is for.',
          example: 'Remove sucker below the graft: stops stealing. Remove rival leader: one trunk. Spread branch: earlier fruit.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: "Plant high, build a frame, cut at the collar, and never take more than a third. Next lesson we look for what goes wrong in the field." },
    ],
    recap: [
      'Plant with the graft union 2–3 inches above ground, and remove first-year blossoms to build the tree.',
      'Choose one leader and 3–5 scaffolds spaced around the trunk at wide angles; remove rivals.',
      'Cut at the branch collar, never leave stubs or top the tree, and remove suckers and water sprouts.',
    ],
    words: [
      { term: 'central leader', means: 'a training style with one upright trunk and scaffold branches around it' },
      { term: 'scaffold', means: 'one of the main side branches that forms the tree\'s frame' },
      { term: 'branch collar', means: 'the swelling where a branch joins the trunk; cut just outside it' },
      { term: 'sucker', means: 'a shoot from the rootstock, below the graft union' },
      { term: 'water sprout', means: 'a fast, straight-up shoot from a branch that bears no useful fruit' },
    ],
    homework: {
      deed: 'Find a fruit tree and read its structure',
      how: "1. Visit a public orchard, a neighbor's tree with permission, or an extension office's training photos online.\n2. Photograph or sketch the tree and mark its leader, scaffolds and any rivals, suckers or water sprouts.\n3. Write the cuts you would make, in order, and which you would leave for next year.\n4. Do not prune a tree that is not yours.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'hort301-8',
    title: 'Scouting, diagnosing and checking your numbers',
    minutes: 13,
    goals: [
      'Scout a crop on a schedule and record what you find',
      'Tell nutrient, water and pest problems apart',
      'Test your own cooling and pH answers for sense',
    ],
    steps: [
      {
        say: "Even a good plan meets trouble. Skilled growers look early and look often. Today you practice finding the cause before you reach for a fix.",
        board: {
          title: 'HORT 301 · Lesson 8: Scout, diagnose, check',
          lines: [
            'Scout weekly on a set route',
            'Look under leaves and at the soil',
            'Name the cause before treating',
            'Test every number for sense',
          ],
        },
      },
      { say: "Scouting means walking the crop with a plan: same day each week, same route, every bed. Check leaf undersides, stems and soil, and write it down." },
      {
        say: "Write counts, not feelings. Eight aphid colonies on twenty plants tells you something. \"Some aphids\" tells you nothing.",
        board: {
          title: 'A scouting route',
          lines: [
            'Same day each week; same path through every bed',
            'Check 10 plants per bed, spread along it',
            'Look under leaves, at stems, at the soil surface',
            'Write counts: pests per 10 plants, % leaves damaged',
            'Photograph anything you cannot name',
          ],
        },
      },
      { say: "A phone photo of a problem is worth a page of description. An extension office can often name a pest or disease from a clear picture." },
      {
        say: "Many problems look alike. Yellow leaves can come from low nitrogen, soggy roots or a virus. Look at the pattern before you decide.",
        board: {
          title: 'Reading the symptoms',
          lines: [
            'Old leaves yellow first, even: often low nitrogen',
            'Yellow, wilted plants in wet soil: roots lack air',
            'Holes in brassica leaves: flea beetles or cabbage worms',
            'Dark sunken spot on tomato bottoms: blossom-end rot',
            'White powder on leaves: powdery mildew',
          ],
        },
      },
      {
        check: {
          ask: 'The lowest leaves on a row of kale turn evenly pale yellow while the new growth stays green, and the soil is not wet. What is the most likely cause?',
          replies: ['Low nitrogen', 'Too much sun', 'Cabbage worms'],
          right: 0,
          why: 'Nitrogen moves from old leaves to new growth, so the old ones yellow first. Pests chew holes, and yellowing without holes points to nutrition.',
        },
      },
      { say: "Blossom-end rot teaches not guessing. It is a calcium shortage in the fruit, usually from uneven watering. Extra calcium in the soil rarely fixes it." },
      { say: "Name the cause, then use the mildest fix: water evenly, add row cover, hand-pick worms, correct the pH. Chemicals are the last step." },
      {
        say: "Soil pH controls what plants can take up. Blueberries want it low and most vegetables want it near neutral. A soil test tells you how far off you are.",
        board: {
          title: 'Soil pH reminders',
          lines: [
            'Most vegetables: about 6.0–7.0',
            'Blueberries: about 4.5–5.5',
            'Lime raises pH; sulfur lowers it',
            'Follow the soil lab\'s amounts, not a guess',
            'Changes are slow; retest in a season',
          ],
        },
      },
      {
        check: {
          ask: 'A soil test for a vegetable bed reads pH 5.2. What does the lab\'s advice most likely say?',
          replies: ['Add lime to raise it toward 6.5', 'Add sulfur to lower it', 'Leave it; vegetables like acid soil'],
          right: 0,
          why: 'Most vegetables want 6 to 7. Soil at 5.2 is too acid, and lime raises the pH. Blueberries are the exception.',
        },
      },
      { say: "Now checking numbers. Before you trust a result, ask whether it can be right. A crop cooled in a 33°F room can never end up colder than 33°F." },
      { say: "Recall half-cooling: the gap between crop and cooler halves in each half-cooling time. After three, only one eighth of the gap is left." },
      {
        solve: {
          title: 'Peaches in the cooler',
          prompt: 'Peaches at 85°F go into a 33°F cooler. Their half-cooling time is 25 minutes. What is their temperature after 75 minutes?',
          answer: 39.5,
          tolerance: 0.3,
          unit: '°F',
          hints: [
            'The gap is 85 − 33 = 52°F. 75 minutes is three half-times.',
            '52 → 26 → 13 → 6.5, then add back the 33°F.',
          ],
          solution: 'Gap = 85 − 33 = 52°F. Three half-times: 52 → 26 → 13 → 6.5. Temperature = 33 + 6.5 = 39.5°F.',
          after: 'Sense check: 39.5 is above 33 and well below 85, so it could be right.',
        },
      },
      { say: "A common slip is to subtract minutes from the temperature, not halve the gap. Another is forgetting to add the cooler's temperature back." },
      {
        lab: {
          title: 'Scouting the mist bed',
          at: 2,
          intro: 'Come to the mist bed. Finn has a scouting sheet and a tray of seedlings with trouble. Find the causes before anyone treats anything.',
          steps: [
            {
              do: 'Look under a leaf',
              see: 'Clusters of tiny green insects crowd the underside of a young pepper leaf, and the leaf above is sticky and curled. Finn counts six clusters on ten plants.',
            },
            {
              do: 'Name the problem',
              ask: 'What are they, and what is the sticky stuff?',
              replies: ['Aphids and their honeydew', 'Mold and its spores', 'Dew from the mist'],
              right: 0,
              why: 'Aphids suck sap and leave sticky honeydew. Mist leaves clear water. Look on the undersides, where aphids hide.',
            },
            {
              do: 'Choose the first step',
              ask: 'What do you do first?',
              replies: ['Record the count, check again in three days and rinse or remove the worst plants', 'Spray every plant at once', 'Ignore it'],
              right: 0,
              why: 'A written count shows whether they are growing. Rinsing or removing hot spots is mild. Heavy spraying comes only if numbers climb.',
            },
            {
              do: 'Check the cooling log',
              ask: 'The log says a crate went from 80°F to 31°F in a 36°F room. Is that possible?',
              replies: ['No, it cannot go below 36°F', 'Yes, it overshoots', 'Yes, with mist'],
              right: 0,
              why: 'A crop only approaches the room temperature. A reading of 31°F means a probe error or a log typo, so recheck before trusting it.',
            },
          ],
          record: 'In your own words: what are the first two things you do when you find a problem on a crop?',
          after: 'Look, count, name the cause, then act gently. That order saves crops and money.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do you write down counts when scouting, instead of just noting that you saw some pests?',
          look: ['count', 'compare', 'week', 'threshold'],
          model: 'Counts can be compared from week to week, so you can see whether a problem is growing and when it crosses the level where action pays. A vague note cannot be compared.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: "That completes practice: dates, dollars, structure and trouble. Next unit we put on a work apron and do this the way growers are paid to." },
    ],
    recap: [
      'Scout on a set route and schedule, look at leaf undersides, and write counts you can compare week to week.',
      'Name the cause (nutrients, water, pests, disease) before acting, and use the mildest fix that works first.',
      'Test results for sense: soil pH needs lime or sulfur by the lab\'s advice, and a cooled crop never goes below the room temperature.',
    ],
    words: [
      { term: 'scouting', means: 'walking a crop on a schedule to look for pests and problems' },
      { term: 'honeydew', means: 'the sticky waste that aphids leave on leaves' },
      { term: 'blossom-end rot', means: 'a dark sunken spot on the fruit\'s bottom, linked to uneven watering and calcium supply' },
      { term: 'row cover', means: 'light fabric laid over a crop to keep out insects and cold' },
      { term: 'threshold', means: 'the pest count at which treating begins to pay' },
    ],
    homework: {
      deed: 'Scout a plant for a week and keep a log',
      how: "1. Pick a houseplant, balcony pot or garden plant you can reach.\n2. On three days that week, check the leaf undersides, stems and soil and write down counts, such as pests per ten leaves, and what you see.\n3. If you find a problem, name your best guess at the cause and the mildest fix, and write what you did.\n4. Keep the log as a photo or file.",
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'hort301-9',
    title: 'The farmers market application and crop plan',
    minutes: 14,
    goals: [
      'Fill in a market vendor application with a crop plan',
      'Build a simple crop plan in a spreadsheet',
      'Write a clear email to a market manager',
    ],
    steps: [
      {
        say: "Unit three is the job. Each lesson is a case from real work. Today you are a new vendor, and a market manager has just sent you an application.",
        board: {
          title: 'HORT 301 · Lesson 9: The market application',
          lines: [
            'The case: a new vendor and a market manager',
            'The paperwork: application, crop plan, insurance',
            'The tool: a spreadsheet crop plan',
            'The result: an email the manager can use',
          ],
        },
      },
      { say: "Managers run a market like a small town fair. They want a good mix of vendors, safe food and people who show up. Your application has to show you can." },
      {
        say: "Most applications ask for the same things. Read yours slowly, because a missed line can delay your first stall by a month.",
        board: {
          title: 'What a vendor application usually asks',
          lines: [
            'Your farm name, address and what you will sell',
            'Where it is grown: producer-only markets check this',
            'Weeks you can attend, and a crop plan by month',
            'Liability insurance: often required (ask the market)',
            'Permits and licenses: state and county rules differ',
          ],
        },
      },
      { say: "Many markets are producer-only: you sell only what you grew yourself, and a manager may visit to see it. Never list what you did not grow." },
      { say: "If you sell by weight, most states require a scale approved for trade, often with an inspection tag. Ask your state agriculture department." },
      { say: "Sales tax and licenses differ by state. Many exempt plain raw produce, but cut or packaged items may be treated differently. Check your state." },
      { say: "Insurance is cheaper than it sounds for a small grower. Some farm bureaus and market associations offer a policy sized for a stall." },
      { say: "Show up the way you apply: on time, set up early, prices on signs and your name on the stall. Managers notice, and good vendors get the better spots." },
      {
        check: {
          ask: 'The application asks whether you grow what you sell. A friend offers to sell you cheap peaches to resell at your stall. What do you do?',
          replies: ['Take them; customers will not know', 'Decline, or ask the manager whether resale is allowed at that market', 'List them as your own'],
          right: 1,
          why: 'Producer-only rules exist so customers know where food comes from. Ask the manager. Passing off bought fruit as your own breaks trust and can get you banned.',
        },
      },
      {
        say: "Now the crop plan, the page managers like best. A spreadsheet works: Google Sheets or Excel, one row per crop, one column per fact.",
        board: {
          title: 'A simple crop plan (spreadsheet columns)',
          lines: [
            'A: Crop · B: Bed feet · C: Plants',
            'D: Sow or plant date · E: First harvest',
            'F: Expected units (heads, bunches, lb)',
            'G: Price per unit · H: Expected sales = F × G',
            'Last row: total, using =SUM(H2:H10)',
          ],
        },
      },
      { say: "Formulas keep the sheet honest. Change a price in one cell and the total updates itself. A hand-typed total goes stale the moment you edit." },
      {
        solve: {
          title: 'Expected sales from a crop plan',
          prompt: 'Your plan lists 360 lettuce heads at $2, 150 radish bunches at $3 and 60 lb of kale at $5. You expect to sell 80 percent of everything. What are the expected sales, in dollars?',
          answer: 1176,
          unit: 'dollars',
          hints: [
            'Add each line first: heads × price, bunches × price, pounds × price.',
            '720 + 450 + 300 = 1,470 if all sells. Now take 80 percent.',
          ],
          solution: 'Lettuce 360 × $2 = $720. Radish 150 × $3 = $450. Kale 60 × $5 = $300. Total $1,470. At 80 percent: $1,470 × 0.8 = $1,176.',
          after: 'Managers like a plan that expects some loss. It shows you have done this before.',
        },
      },
      {
        check: {
          ask: 'In your crop plan sheet, cell H2 should show lettuce sales from the units in F2 and the price in G2. Which formula is right?',
          replies: ['=F2+G2', '=F2*G2', '=F2/G2'],
          right: 1,
          why: 'Sales are units times price, so =F2*G2. Adding or dividing gives numbers with no meaning.',
        },
      },
      {
        lab: {
          title: 'Checking a vendor application',
          at: 0,
          intro: 'Come to the demonstration table. A blank application and a half-finished crop plan lie here. Marisol wants you to catch what is missing.',
          steps: [
            {
              do: 'Read the application',
              see: 'It asks for farm name, crops, grown-on-site statement, weeks attending, insurance proof and a signature. Two lines are blank: insurance and the weeks you can attend.',
            },
            {
              do: 'Decide what is missing',
              ask: 'Which blank line could stop your application most quickly?',
              replies: ['Proof of liability insurance', 'The farm\'s phone number', 'A logo'],
              right: 0,
              why: 'Many markets will not accept a vendor without insurance proof, since a sick customer or a tipped tent could be costly. The market tells you what limit it needs.',
            },
            {
              do: 'Read the crop plan',
              see: 'Cucumbers are listed with a first harvest of June 1, but the sow date column says May 10. Cucumbers need about 55 days. The harvest date cannot be right.',
            },
            {
              do: 'Fix the date',
              ask: 'About when is the earliest cucumber harvest from a May 10 sowing?',
              replies: ['About July 4', 'About June 1', 'About May 31'],
              right: 0,
              why: 'May 10 plus 55 days is July 4. A manager who knows crops will spot a June 1 cucumber at once, and it costs you trust.',
            },
          ],
          record: 'In your own words: what three checks would you make before sending a vendor application?',
          after: 'A tidy, believable application is half of getting the stall.',
        },
      },
      {
        say: "Last, tell the manager. Short and specific wins: who you are, what you will sell, when you start, and that the paperwork is attached.",
        board: {
          title: 'A good email to a manager',
          lines: [
            'Subject: Vendor application, [farm name], produce',
            'Line 1: who you are and what you grow',
            'Line 2: the weeks you can attend',
            'Line 3: what is attached (application, crop plan, insurance)',
            'Close: thank them and give your phone number',
          ],
        },
      },
      {
        code: {
          title: 'Email to the market manager',
          kind: 'write',
          prompt: 'Write a short email to Ms. Ortiz, the manager of the Riverside Market, applying to be a vendor. Say what you grow, which weeks you can attend and what is attached.',
          starter: 'Hi, I want a stall.',
          tests: [
            { name: '60 to 140 words', words: [60, 140] },
            { name: 'Names what you will sell', uses: 'lettuce|radish|kale|tomato|pepper|bean|carrot|vegetable|produce|berr', flags: 'i' },
            { name: 'Says which weeks you can attend', uses: 'week|june|july|august|september|season', flags: 'i' },
            { name: 'Says what is attached', uses: 'attach' },
            { name: 'Greets her by name', uses: 'Ortiz' },
          ],
          hints: [
            'Start with her name, then say who you are and what you grow.',
            'Say when you can be there, for example "every Saturday from June to September".',
            'End by naming what you attached, and thank her.',
          ],
          solution: "Dear Ms. Ortiz,\n\nMy name is Sam Reyes and I run Willow Bend Gardens. I grow lettuce, radishes, kale and tomatoes on a half acre two miles outside town, and I would like to apply for a vendor spot at the Riverside Market.\n\nI can attend every Saturday from June through September. I have attached my application, my crop plan by month and my proof of liability insurance.\n\nThank you for your time. You can reach me any evening at 555-0142.\n\nSam Reyes",
          review: 'Look for a clear greeting, who the writer is, what they sell, the weeks they can attend, and what is attached. Praise brevity and tone. Flag vague claims.',
          after: 'That is a message a busy manager can act on in one reading.',
        },
      },
      {
        note: {
          prompt: 'Write the three things you would check on any vendor application before sending it.',
          example: 'Dates match days to maturity. Insurance proof attached. I only list what I grow.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: "An honest application, a sheet that adds itself up and a clear email. That is how a new vendor gets a stall." },
    ],
    recap: [
      'A vendor application asks what you grow, where, when you attend, and for insurance and permits. Producer-only means you sell only what you grew.',
      'A crop plan is a spreadsheet with one row per crop; sales = units × price, and a SUM formula totals it.',
      'Check your dates against days to maturity, and plan on selling less than everything.',
      'A good email to a manager is short: who you are, what you sell, when, and what is attached.',
    ],
    words: [
      { term: 'producer-only', means: 'a market rule: vendors sell only what they grew or made themselves' },
      { term: 'crop plan', means: 'a table of crops, dates, quantities and expected sales for a season' },
      { term: 'liability insurance', means: 'cover that pays if a customer or visitor is hurt or sickened by your product or stall' },
      { term: 'legal for trade', means: 'a scale approved and sealed so weights can be sold by law' },
      { term: 'vendor', means: 'a person or farm that sells at a market' },
    ],
    homework: {
      deed: 'Build a crop plan sheet and email a real market',
      how: "1. Find a farmers market near you and read its vendor page or application.\n2. In Google Sheets or Excel, build a crop plan for five crops: crop, bed feet, plants, plant date, first harvest, units, price, sales (with formulas) and a total.\n3. Write a short email as if you were applying and save it. Send it only if you truly plan to sell.\n4. Keep the sheet and the email as files.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'hort301-10',
    title: 'Food safety on a small produce farm',
    minutes: 14,
    goals: [
      'Name the main ways produce gets contaminated on a farm',
      'Keep a harvest and wash log that traces a crop',
      'Answer a buyer\'s food safety questions honestly',
    ],
    steps: [
      {
        say: "Today a chef emails you. She wants your lettuce and asks about food safety. Produce is eaten raw, so nothing kills a germ after it leaves.",
        board: {
          title: 'HORT 301 · Lesson 10: Food safety',
          lines: [
            'The case: a chef asks what you do to keep food safe',
            'The risks: people, water, soil, animals, tools',
            'The tool: a harvest and wash log',
            'The result: an honest reply to the buyer',
          ],
        },
      },
      { say: "Germs that make people sick, such as Salmonella, E. coli and Listeria, reach produce from five sources. Learn them as a list." },
      {
        say: "Know the five. Each one has a simple habit that blocks it.",
        board: {
          title: 'Five ways produce gets contaminated',
          lines: [
            'People: dirty hands, working while sick',
            'Water: used on crops or to wash them',
            'Soil amendments: raw manure not aged or composted properly',
            'Animals: wildlife, livestock, pets near the crop',
            'Surfaces: bins, knives, tables, trucks not cleaned',
          ],
        },
      },
      { say: "People first. Workers wash hands with soap for at least 20 seconds before harvest and after the toilet. Anyone with vomiting or diarrhea stays home." },
      { say: "Water second. Water that touches the harvested crop, such as wash water, should be safe to drink. Test your source as the rules or your buyer ask." },
      { say: "Manure third. Raw manure can carry germs, so rules set waits before harvest. Organic rules use 90 or 120 days. Check the current rules." },
      {
        check: {
          ask: 'A crew member has had stomach cramps and diarrhea since last night and wants to harvest lettuce anyway. What is the right call?',
          replies: ['Harvest, but wear gloves', 'Stay home from harvest and food handling until well', 'Harvest only the bunches that will be cooked'],
          right: 1,
          why: 'A sick person can pass germs through hands, even with gloves. Staying out of food handling until well is a basic rule of food safety.',
        },
      },
      {
        say: "In the U.S., the FDA's Produce Safety Rule covers many farms. Very small farms are exempt, and some are partly exempt. Check FDA and your state.",
        board: {
          title: 'Does a rule cover your farm?',
          lines: [
            'Very small sales: exempt, but check the current limit',
            'Mid-size sales: may be partly exempt (qualified exemption)',
            'Larger farms: the full rule applies',
            'States may add rules of their own',
            'Buyers can ask for more than the law does',
          ],
        },
      },
      { say: "Even an exempt farm may be asked for the same practices. Some buyers want a third-party check, often called a GAP audit. Good habits open doors." },
      { say: "Training counts too. Everyone who picks or packs should be shown the rules on day one, and a sign-in sheet proves it happened." },
      {
        say: "Traceability is your safety net. If a customer gets sick, a log lets you say which bed, which day, which crew, and who else bought it.",
        board: {
          title: 'A harvest and wash log: one line per lot',
          lines: [
            'Date and crop · bed or field',
            'Crew member or members who picked',
            'Wash water source and any wash step',
            'Cooler in and out times',
            'Where it went: buyer, market or CSA box',
          ],
        },
      },
      { say: "A lot code ties it together. Write the date and bed on every box, such as 0612-B4. A coded box is traced in minutes, an unmarked one is not." },
      {
        solve: {
          title: 'Where did the lot go?',
          prompt: 'A lot of 200 lettuce heads was picked from bed 4. 80 went to a chef, 70 to a market stall and 50 to CSA boxes. What percent of the lot went to the chef?',
          answer: 40,
          unit: 'percent',
          hints: [
            'Percent = part ÷ whole × 100.',
            '80 ÷ 200 = 0.4.',
          ],
          solution: '80 ÷ 200 = 0.40, which is 40 percent. The log shows exactly who to call if bed 4 turns out to be a problem.',
          after: 'Without a log you would have to call everyone who bought lettuce that week.',
        },
      },
      {
        check: {
          ask: 'What is the main reason to write a lot code on every box you sell?',
          replies: ['It makes the box look professional', 'It lets you trace a crop back to its bed and day, and forward to its buyers', 'It raises the price'],
          right: 1,
          why: 'If something goes wrong, the code lets you find the source and every buyer quickly. That limits harm and protects your farm.',
        },
      },
      {
        lab: {
          title: 'Inspecting a wash station',
          at: 2,
          intro: 'Come to the mist bed. Finn has set up a small wash station with mistakes in it. Walk through it like an inspector and name what is wrong.',
          steps: [
            {
              do: 'Look at the harvest bins',
              see: 'Green crates sit on bare ground by the field. One is also stacked with fertilizer bags, and another still has old soil caked on it.',
            },
            {
              do: 'Name the problem',
              ask: 'What is the main fix for the crates?',
              replies: ['Keep produce crates clean, off the ground and for produce only', 'Paint them white', 'Stack them higher'],
              right: 0,
              why: 'Soil and fertilizer on a crate can contaminate the crop. Clean, food-grade containers that are kept off the ground and used for produce only are the habit to build.',
            },
            {
              do: 'Check the wash water',
              ask: 'The wash tub is filled from a farm pond that has ducks on it. What should you do?',
              replies: ['Use clean, drinkable water for the final wash', 'Add a pinch of salt', 'Keep using the pond'],
              right: 0,
              why: 'Water that touches harvested produce should be safe to drink. A pond with wildlife is not.',
            },
            {
              do: 'Check the hand-wash sink',
              see: 'A bucket with a tap holds water, but there is no soap and no paper towels. A worker is wiping his hands on his jeans.',
            },
          ],
          record: 'In your own words: which of the five contamination sources did you spot at the wash station, and how would you fix each?',
          after: 'Most farm food safety is clean, plain, boring habits done the same way every day.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does produce need more careful handling than cooked food?',
          look: ['raw', 'germs', 'eaten', 'no cooking'],
          model: 'Produce is often eaten raw, so no cooking step kills germs. Anything that touches it before it reaches the customer, such as hands, water, bins or soil, can pass germs along, so prevention has to happen on the farm.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: "Reply to the chef plainly: here is what we do, here is our log, and here is what we do not yet do. Honest and specific beats a promise." },
    ],
    recap: [
      'Produce is eaten raw, so prevention on the farm is the protection: clean hands, safe water, aged manure, animal control, clean surfaces.',
      'Sick workers stay out of food handling; hand washing is at least 20 seconds with soap.',
      'A harvest and wash log with lot codes lets you trace a crop to its bed and its buyers quickly.',
      'Check the FDA Produce Safety Rule and your state for what applies to your farm; buyers may ask for more.',
    ],
    words: [
      { term: 'contamination', means: 'germs or harmful matter reaching food from hands, water, soil, animals or surfaces' },
      { term: 'traceability', means: 'being able to follow a crop back to its source and forward to its buyers' },
      { term: 'lot code', means: 'a short mark, often date and bed, written on a box to identify its batch' },
      { term: 'potable water', means: 'water safe to drink' },
      { term: 'GAP audit', means: 'a third-party check of a farm\'s food safety practices, often asked for by large buyers' },
    ],
    homework: {
      deed: 'Make a harvest and wash log and a handwash sign',
      how: "1. In Google Sheets or on paper, make a log with columns: date, crop, bed or source, picked by, water used, cooled, where it went, lot code.\n2. Fill in one sample day using produce from your garden or from a farmers market, with a lot code like 0612-B4.\n3. Make a handwashing sign for a harvest or wash area (soap, 20 seconds, no sick workers).\n4. Keep both as files or a photo.",
      link: 'https://www.fda.gov/food/food-safety-modernization-act-fsma',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'hort301-11',
    title: 'The orchard work order and spray record',
    minutes: 14,
    goals: [
      'Lay out an orchard\'s year as a calendar of jobs',
      'Read the key limits on a pesticide label',
      'Keep a spray record a manager or inspector would accept',
    ],
    steps: [
      {
        say: "Case for today: a farm manager hands you the keys to a small apple block and says, \"It is yours. Here is the work order, and keep the records.\"",
        board: {
          title: 'HORT 301 · Lesson 11: The orchard work order',
          lines: [
            'The case: a 2-acre apple block and a manager',
            'The year: a calendar of jobs by season',
            'The law: a pesticide label is the rule',
            'The result: a handoff note and a spray record',
          ],
        },
      },
      { say: "Orchards run on a calendar. Each job has a window, and missing one costs you a year of fruit. A written calendar is the first tool of the trade." },
      {
        say: "Here is the apple year in outline. Your local extension service publishes exact dates for your area, so use theirs.",
        board: {
          title: 'The apple year (outline)',
          lines: [
            'Late winter: dormant pruning; clean up and plan',
            'Bloom: hives or bees in place; frost watch',
            'Weeks after bloom: thin fruit early; scout for pests',
            'Summer: scout weekly, mow, water, summer pruning if needed',
            'Late summer to fall: test maturity, pick, cool, store',
          ],
        },
      },
      { say: "Thinning has a short window. Thin soon after bloom to one fruit every six to eight inches, so the tree makes big fruit and next year's buds." },
      { say: "Scouting is what you practiced in unit two. Pheromone traps catch male moths such as codling moth, and the count tells you when a pest is flying." },
      {
        say: "Harvest timing is a skill. Apples are picked when mature, not just when big. Growers read several signs together.",
        board: {
          title: 'Is the apple ready?',
          lines: [
            'Ground color: green fading toward yellow',
            'Seeds: brown, not white',
            'Firmness: a pressure tester or a thumb test',
            'Starch test: iodine stains unripe flesh dark',
            'Taste, and days since full bloom',
          ],
        },
      },
      { say: "Records make this easier each year. Note the bloom date and the harvest date. Next season, the gap predicts when to start testing." },
      { say: "Work orders also list the quiet jobs: mowing under the trees, fixing guards against deer and mice, and pulling dropped fruit that harbors pests." },
      {
        check: {
          ask: 'Your calendar says to thin apples soon after bloom, but you are busy and plan to do it in August. What is the likely result?',
          replies: ['Bigger fruit, since the tree has more to grow', 'Smaller fruit, and more risk of a light crop next year', 'No effect at all'],
          right: 1,
          why: 'Late thinning comes after the tree has spent energy on fruit and next year\'s buds. Early thinning is far more effective.',
        },
      },
      { say: "Now the law. If a spray is used, the label is the law. It names the crops, the amount, and the limits. Using a product against its label is illegal." },
      {
        say: "Four label limits matter most. Read all of them before any product is used, and keep a copy of the label with your records.",
        board: {
          title: 'Reading a pesticide label',
          lines: [
            'Crop and pest: is your crop and pest listed?',
            'Rate: how much per acre, and the maximum per year',
            'REI, restricted-entry interval: wait before people re-enter',
            'PHI, pre-harvest interval: days from last spray to harvest',
            'PPE: the gloves, eyewear and clothing it requires',
          ],
        },
      },
      { say: "Many sprays need a trained or licensed applicator. Check your state rules and let a trained person spray. This course never has you spray anything." },
      {
        solve: {
          title: 'The earliest harvest date',
          prompt: 'The last spray went on August 10. The label says 14 days must pass before harvest. On what day of August is the earliest legal harvest? Give the day number.',
          answer: 24,
          hints: [
            'Count forward 14 days from August 10.',
            'August 10 plus 14 days.',
          ],
          solution: 'August 10 plus 14 days is August 24. The pre-harvest interval counts the days after the spray, so August 24 is the first day to pick.',
          after: 'Put the date on your calendar the same day you spray, not later.',
        },
      },
      {
        check: {
          ask: 'A spray with a 12-hour restricted-entry interval goes on at 7:00 a.m. When may crew members safely re-enter without special protection?',
          replies: ['At 7:30 a.m., after it dries', 'At 7:00 p.m.', 'At 12:00 noon'],
          right: 1,
          why: 'The REI is a minimum wait. Twelve hours after 7 a.m. is 7 p.m. Drying does not end it.',
        },
      },
      {
        lab: {
          title: 'The orchard binder',
          at: 1,
          intro: 'Come to the grafting bench. Marisol has laid out the block\'s binder: a map, a calendar and a spray record. See what a good record looks like.',
          steps: [
            {
              do: 'Read the spray record',
              see: 'Each line has a date, the block, the product, the amount, the applicator\'s name, the label\'s REI and PHI, and the weather. One line is missing the PHI.',
            },
            {
              do: 'Spot the gap',
              ask: 'Why does the missing PHI matter?',
              replies: ['Without it you cannot be sure when harvest is legal', 'It spoils the look of the binder', 'It sets the price of the fruit'],
              right: 0,
              why: 'The PHI sets the earliest legal pick date. Pick early and the fruit may carry too much residue for sale.',
            },
            {
              do: 'Read the calendar',
              see: 'Bloom is near. The calendar says: hives due, frost watch begins, and hold all sprays that harm bees until bloom is over.',
            },
            {
              do: 'Choose what to do first',
              ask: 'A cold night is forecast at full bloom. What is the first task?',
              replies: ['Watch the temperature through the night and follow your frost plan', 'Prune the trees', 'Thin the fruit'],
              right: 0,
              why: 'Open blossoms freeze at only a few degrees below freezing. A frost plan, from temperature checks to protection steps, comes first.',
            },
          ],
          record: 'In your own words: what are three things a good spray record contains, and why does each matter?',
          after: 'A tidy binder is proof you did it right, and it hands the orchard to the next person without loss.',
        },
      },
      {
        note: {
          prompt: 'Write a three-line handoff note for the next person who runs this orchard: what is done, what is next, and what to watch.',
          example: 'Pruned and thinned. Next: scout traps weekly. Watch: fire blight at bloom.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: "A calendar, a label and a record. With those three, you can run any block and prove it was done right." },
    ],
    recap: [
      'An orchard year runs on a calendar: dormant pruning, bloom and frost watch, early thinning, weekly scouting, maturity tests, harvest.',
      'The pesticide label is the law: crop, rate, REI (wait before entering), PHI (days before harvest) and required protective gear.',
      'Count a PHI forward from the spray date to find the earliest legal harvest.',
      'Keep a spray record with the date, block, product, amount, applicator, REI, PHI and weather.',
    ],
    words: [
      { term: 'REI', means: 'restricted-entry interval: time before people may re-enter a sprayed area' },
      { term: 'PHI', means: 'pre-harvest interval: days that must pass between the last spray and harvest' },
      { term: 'PPE', means: 'personal protective equipment, such as gloves and eyewear, that a label requires' },
      { term: 'pheromone trap', means: 'a sticky trap with a scent lure that catches one pest species so you can count it' },
      { term: 'applicator', means: 'the person who applies a pesticide, often needing training or a license' },
    ],
    homework: {
      deed: 'Make a one-year orchard calendar from an extension guide',
      how: "1. Find your state university's extension tree fruit or home orchard guide for one fruit, such as apple.\n2. Build a month-by-month calendar of jobs (pruning, bloom, thinning, scouting, harvest) from it.\n3. Add a blank spray record table with the columns from this lesson.\n4. Do not spray anything. Save the calendar as a one-page file.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'hort301-12',
    title: 'Pricing, pack-out and the grocery buyer',
    minutes: 14,
    goals: [
      'Work out what a pound of produce costs you to grow',
      'Plan harvest quantity from a delivery order',
      'Reply to a wholesale buyer with price, quantity and delivery',
    ],
    steps: [
      {
        say: "The case: a grocery buyer calls and wants 200 pounds of tomatoes a week for eight weeks at $2.40 a pound. Is that a good deal? You need your numbers.",
        board: {
          title: 'HORT 301 · Lesson 12: Pricing and the buyer',
          lines: [
            'The case: 200 lb a week at $2.40 a lb, 8 weeks',
            'Know your cost per pound',
            'Plan for losses between field and truck',
            'Reply in writing: price, quantity, delivery',
          ],
        },
      },
      { say: "Retail at a market is one price. Wholesale is usually lower, because the buyer takes volume and risk. You trade price for steady sales." },
      {
        say: "Know the three channels before you quote a price. Each pays differently and asks something different of you.",
        board: {
          title: 'Three ways to sell',
          lines: [
            'Market stall: highest price, but your time all day',
            'CSA: members pay up front for weekly boxes',
            'Wholesale: lower price, large steady orders',
            'Each needs a different pack, price and schedule',
          ],
        },
      },
      { say: "Never set a price from your head. Start from what it costs you to grow and sell a pound, then add what you need to earn." },
      {
        say: "Cost per pound is simple. Add everything the crop cost, then divide by the pounds you actually sold.",
        board: {
          title: 'Cost per pound',
          lines: [
            'Seed or plants, soil, fertilizer, trellis, row cover',
            'Water and energy · packaging and fuel for delivery',
            'Labor, at least a fair wage for your own hours',
            'Add them up, then divide by pounds sold',
            'Price must beat cost per lb to earn anything',
          ],
        },
      },
      { say: "Counting your own labor is the step most small growers skip. If you leave it out, you work for free and think you profit." },
      {
        solve: {
          title: 'Cost per pound',
          prompt: 'A tomato bed cost $600 to grow, including labor, and produced 400 pounds that sold. What did each pound cost you, in dollars?',
          answer: 1.5,
          tolerance: 0.01,
          unit: 'dollars per pound',
          hints: [
            'Divide the total cost by the pounds sold.',
            '$600 ÷ 400.',
          ],
          solution: '$600 ÷ 400 lb = $1.50 per pound.',
          after: 'At $2.40 a pound that leaves $0.90 a pound. Your own number will be different, and that is what to use.',
        },
      },
      {
        check: {
          ask: 'A grower left out her own labor and said tomatoes cost $1.00 a pound. With labor it is $1.80. What does the real number tell her?',
          replies: ['She should price from $1.00, since labor is free', 'She should price above $1.80 to earn anything', 'Labor should never be counted'],
          right: 1,
          why: 'Her time has value. A price under $1.80 would mean paying to sell. Counting labor shows the true floor.',
        },
      },
      { say: "Now the order. The buyer wants 200 pounds delivered. Some of what you pick is culled or lost in packing, so plan to harvest more." },
      {
        solve: {
          title: 'How much to pick',
          prompt: 'You must deliver 200 pounds. About 12 percent of what you pick is lost to culls and packing. About how many pounds must you pick? Round to the nearest pound.',
          answer: 227,
          tolerance: 1,
          unit: 'pounds',
          hints: [
            'You keep 88 percent of what you pick, so divide by 0.88.',
            '200 ÷ 0.88.',
          ],
          solution: 'You keep 100 − 12 = 88 percent. 200 ÷ 0.88 = 227.3, so pick about 227 pounds.',
          after: 'Multiplying 200 by 1.12 gives 224, which comes up short. Divide by the share you keep.',
        },
      },
      { say: "Pick tomatoes at the stage the buyer wants and keep them above about 50°F. Cold ruins their flavor. Deliver soon after picking." },
      {
        say: "Put the deal in writing. A short message protects both sides. It should say what, how much, how often, the price, delivery and payment.",
        board: {
          title: 'What a written offer covers',
          lines: [
            'Product and grade: vine-ripe slicing tomatoes',
            'Quantity and weeks: 200 lb a week, 8 weeks',
            'Price: $2.40 a pound',
            'Delivery: day, time and place',
            'Invoice and payment terms; who covers rejected boxes',
          ],
        },
      },
      {
        check: {
          ask: 'Which item belongs on an invoice for a produce delivery?',
          replies: ['Only the total owed', 'Date, buyer, items, pounds, price per pound and total', 'Your cost per pound'],
          right: 1,
          why: 'An invoice lists the sale: date, buyer, each item, the quantity, the price and the total. Your own costs are private.',
        },
      },
      {
        lab: {
          title: 'Grading and packing the delivery',
          at: 2,
          intro: 'Come to the mist bed. Finn has a crate of mixed tomatoes. Practice grading and packing the way a buyer will expect.',
          steps: [
            {
              do: 'Sort the crate',
              see: 'Finn separates the tomatoes into three piles: firm and even-colored, a bit soft or small, and split or cracked.',
            },
            {
              do: 'Choose what ships',
              ask: 'Which pile goes in the delivery boxes?',
              replies: ['The firm, even pile', 'All three piles together', 'The split pile'],
              right: 0,
              why: 'The buyer is paying for first quality. Seconds can go to a stand or a cook, never mixed in under a first-quality price.',
            },
            {
              do: 'Pack the boxes',
              ask: 'Where do you write the lot code and the harvest date?',
              replies: ['On every box', 'Only on the invoice', 'Nowhere'],
              right: 0,
              why: 'A code on each box lets the buyer and you trace it if there is a problem, as you learned in the food safety lesson.',
            },
            {
              do: 'Keep them from chilling',
              see: 'The boxes go into a cool shaded room near 55°F, not the 35°F cooler used for lettuce, until the truck comes.',
            },
          ],
          record: 'In your own words: what three steps keep a delivery of tomatoes at first quality?',
          after: 'Buyers reorder from growers whose boxes look the same every week.',
        },
      },
      {
        code: {
          title: 'Reply to the buyer',
          kind: 'write',
          prompt: 'Write a short reply to Jo Park, the produce buyer at Maple Street Market, offering 200 lb of tomatoes a week for 8 weeks at $2.40 a pound, delivered Thursday mornings.',
          starter: 'Okay, I will bring tomatoes.',
          tests: [
            { name: '50 to 130 words', words: [50, 130] },
            { name: 'Names the buyer', uses: 'Park|Jo' },
            { name: 'States the quantity in pounds', uses: '200' },
            { name: 'States the price', uses: '\\$?2\\.40' },
            { name: 'Gives the delivery day', uses: 'Thursday' },
            { name: 'Mentions the eight weeks', uses: '8|eight' },
          ],
          hints: [
            'Greet Jo by name and say what you are offering.',
            'Put the quantity, price and number of weeks in one clear sentence.',
            'Say when you will deliver and how you would like to be paid.',
          ],
          solution: "Hi Jo,\n\nThank you for calling about tomatoes. I can supply 200 pounds of vine-ripe slicing tomatoes a week for 8 weeks at $2.40 a pound.\n\nI would deliver every Thursday morning to your back door, with the harvest date and bed written on each box. I will send an invoice with each delivery, due in 14 days. If you reject a box, please tell me the same day.\n\nPlease let me know if this works for you.\n\nSam Reyes",
          review: 'Check that quantity, price, number of weeks and delivery day are all stated plainly. Praise clear terms; flag any missing detail.',
          after: 'Notice how little is left to argue about. That is a good offer.',
        },
      },
      { say: "A buyer who gets what was promised, on the day promised, is worth ten who pay a little more once. Reliability is your real product." },
      { say: "If you cannot meet an order, say so early. A phone call on Tuesday for a Thursday shortfall keeps a customer. Silence loses one." },
      {
        explain: {
          ask: 'In your own words: why divide the order by the share you keep, instead of adding the loss percent?',
          look: ['divide', 'share', 'lost', 'pounds'],
          model: 'The loss is a share of what you pick, not of what you deliver. If you keep 88 percent, delivered pounds equal picked pounds times 0.88, so you divide the order by 0.88 to find what to pick.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: "Know your cost, plan for losses, deliver first quality, and put it in writing. That turns a call into a customer." },
    ],
    recap: [
      'Cost per pound = total cost, with your own labor, divided by pounds sold. Price must clear it to earn anything.',
      'To deliver a quantity, divide by the share you keep: 200 lb with 12 percent lost means picking about 227 lb.',
      'Ship first quality only, cool it right and write a lot code on every box.',
      'A written offer states product, quantity, price, delivery and payment; an invoice lists date, buyer, items, pounds, price and total.',
    ],
    words: [
      { term: 'wholesale', means: 'selling in volume to a store or restaurant at a lower price than retail' },
      { term: 'cost per pound', means: 'total cost of growing and selling a crop divided by pounds sold' },
      { term: 'shrink', means: 'the share of a harvest lost to culls, packing and spoilage before it is sold' },
      { term: 'invoice', means: 'a bill listing the date, buyer, items, quantity, price and total owed' },
      { term: 'grade', means: 'a quality class set by size, color and defects' },
    ],
    homework: {
      deed: 'Work out cost per pound for something you grow or buy',
      how: "1. Choose a crop you grow, or a vegetable a local farm sells, and look up its price per pound.\n2. For a real or imagined bed, list costs: seed, soil, supplies and your hours at a fair wage per hour.\n3. In a spreadsheet, divide total cost by pounds sold to get cost per pound, then work out how many pounds you must pick to deliver 100 pounds with 10 percent shrink.\n4. Save the sheet.",
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'hort301-13',
    title: 'Plan your own market-bed project',
    minutes: 13,
    goals: [
      'Choose a project small enough to finish and big enough to teach',
      'Write a one-page plan with dates, costs and a goal',
      'Set up a safe site and containers',
    ],
    steps: [
      {
        say: "Unit four is yours. You will grow a small market bed of your own, start to finish, in four steps. Today is step one: the plan.",
        board: {
          title: 'HORT 301 · Lesson 13: Plan the project',
          lines: [
            'The project: a two-crop container bed',
            'Radishes (fast) and leaf lettuce (steady)',
            'Plan · plant · check and improve · harvest and show',
            'Today: the one-page plan',
          ],
        },
      },
      { say: "Why this project? Radishes and leaf lettuce are quick, cool-season and forgiving, and they grow in containers on a balcony or sunny step." },
      { say: "No space? Ask about a community garden plot or a friend's yard. Use clean containers and bagged potting mix, never soil of unknown history." },
      {
        say: "A good project has a goal you can measure. Without one you cannot tell whether it worked. Pick numbers now, and write them down.",
        board: {
          title: 'Project goals (write yours)',
          lines: [
            'Grow: 30 radishes and one container of leaf lettuce',
            'Keep a dated log of every task and what you saw',
            'Harvest by a target date and weigh it',
            'Work out cost per pound',
            'Show it: a one-page report with photos',
          ],
        },
      },
      {
        say: "Choose the site. Radishes and lettuce want four to six hours of sun and handle part shade. Water must be close.",
        board: {
          title: 'Site checklist',
          lines: [
            '4–6 hours of sun; part shade is fine for lettuce',
            'A tap or watering can within a few steps',
            'Out of strong wind and off hot pavement',
            'Safe from pets, children and heavy foot traffic',
            'Somewhere you pass daily, so you will check it',
          ],
        },
      },
      { say: "Containers dry out faster than ground, sometimes in a single warm afternoon. A site you pass every day is the best defense against forgetting." },
      {
        say: "Choose the containers. Depth and drainage matter more than looks. Any clean tub or box will do, if it has holes in the bottom.",
        board: {
          title: 'Containers and mix',
          lines: [
            'At least 8 in deep for radish and lettuce',
            'Drainage holes in the bottom; stand it on bricks or a saucer',
            'Never one that held chemicals, fuel or paint',
            'Bagged potting mix, not garden soil',
            'A label stake or tape for each crop and date',
          ],
        },
      },
      {
        check: {
          ask: 'A friend offers an old bucket with no drainage holes and says it will do for radishes. What do you do?',
          replies: ['Plant anyway; radishes like wet roots', 'Drill or punch drainage holes first, or choose another container', 'Fill it with gravel and skip the holes'],
          right: 1,
          why: 'Without holes, water collects and roots rot. A container needs drainage. Make holes in a clean bucket, or pick another.',
        },
      },
      { say: "Choose dates by back-scheduling, as in lesson five. Radishes take about 25 to 30 days. Leaf lettuce takes 30 to 45, less for baby leaves." },
      { say: "Both crops like cool weather and bolt, running to flower and turning bitter or woody, in summer heat. Plant them in spring or in early fall." },
      {
        solve: {
          title: 'Radishes in a window box',
          prompt: 'A window box is 30 inches long. You sow two rows of radishes along it, each plant owning a 2-inch length of its row. How many radishes will the box hold?',
          answer: 30,
          unit: 'radishes',
          hints: [
            'One row first: 30 inches ÷ 2 inches per plant.',
            '15 plants a row, and there are two rows.',
          ],
          solution: '30 ÷ 2 = 15 plants per row. 2 rows × 15 = 30 radishes.',
          after: 'Thin them to that spacing, and each one will have room to swell.',
        },
      },
      { say: "Count the cost before you spend it. Keep every receipt, because your cost per pound at the end depends on it." },
      { say: "Safety rules: no pesticides, wash your hands before and after, and wash all produce well before eating. If unsure of anything, do not eat it." },
      {
        solve: {
          title: 'The project budget',
          prompt: 'You buy 2 bags of potting mix at $9 each and 2 seed packets at $2 each. The containers are free, from home. What is the total cost, in dollars?',
          answer: 22,
          unit: 'dollars',
          hints: [
            'Mix first: 2 bags × $9.',
            '$18 for mix plus $4 for seed.',
          ],
          solution: '2 × $9 = $18 for mix. 2 × $2 = $4 for seed. Total $22.',
          after: 'Your own total will differ. Write it into the plan.',
        },
      },
      {
        check: {
          ask: 'Which goal can you check at the end of the project?',
          replies: ['Grow lots of vegetables', 'Harvest and weigh both crops by June 30 and work out cost per pound', 'Be a better gardener'],
          right: 1,
          why: 'A measurable goal names what, when and how you will know. The first and third cannot be checked.',
        },
      },
      {
        note: {
          prompt: 'Write your project goal in one sentence: what you will grow, where, by what date, and what you will measure.',
          example: 'Two window boxes of radish and lettuce on my balcony, harvested and weighed by June 30, with cost per pound.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: "A plan with a goal, a site, containers, dates and a budget. Do it today, and next time we plant." },
    ],
    recap: [
      'Choose a project small enough to finish: radishes and leaf lettuce in clean containers with drainage holes and bagged potting mix.',
      'Write a measurable goal with what, when and how you will measure it, and keep every receipt.',
      'Back-schedule from your target date; both crops are cool-season and bolt in summer heat.',
      'Choose a site with four to six hours of sun and water nearby.',
    ],
    words: [
      { term: 'bolting', means: 'a plant running up to flower, which makes lettuce bitter and radishes woody' },
      { term: 'drainage holes', means: 'holes in a container\'s bottom that let extra water out so roots do not rot' },
      { term: 'potting mix', means: 'light bagged growing medium made for containers, not garden soil' },
      { term: 'project goal', means: 'a measurable aim that says what, when and how you will check it' },
    ],
    homework: {
      deed: 'Write your one-page project plan and set up the site',
      how: "1. Choose your site (4–6 hours of sun, water close) and take a photo of it.\n2. Gather two clean containers at least 8 inches deep and punch drainage holes if needed.\n3. Write a one-page plan: your goal sentence, site, containers, sow dates for radish and lettuce (back-scheduled), a budget with prices, and the safety rules you will follow.\n4. Keep the plan and the photo.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'hort301-14',
    title: 'Sow your bed and keep the record',
    minutes: 13,
    goals: [
      'Sow radish and lettuce at the right depth and spacing',
      'Water and label a new planting well',
      'Keep a dated log from the first day',
    ],
    steps: [
      {
        say: "Step two is the doing. Today you fill your containers and sow. Do it slowly, because mistakes made on day one show up in week three.",
        board: {
          title: 'HORT 301 · Lesson 14: Sow and record',
          lines: [
            'Fill and moisten the mix',
            'Sow at the right depth and spacing',
            'Label, water gently, set in the sun',
            'Start the log the same day',
          ],
        },
      },
      { say: "Fill each container with potting mix to an inch below the rim. Wet the mix first, damp like a wrung sponge, so seeds do not wash out." },
      {
        say: "Depth is the classic beginner mistake. Seeds planted too deep use up their energy before reaching light. Plant by the numbers.",
        board: {
          title: 'Sowing by the numbers',
          lines: [
            'Radish: ½ inch deep, 1 inch apart, thin to 2 inches',
            'Leaf lettuce: ¼ inch deep, barely covered',
            'Lettuce: thin to 4 inches for leaves, more for heads',
            'Rows 3 to 4 inches apart in a box',
            'Sow a few extra; you will thin them',
          ],
        },
      },
      { say: "Press the seeds in lightly, cover with a pinch of mix, and water gently with a fine spray. A hard stream washes the seeds away." },
      {
        say: "Label every container with the crop and date, on a stake or tape. In three weeks you will not remember which row came first.",
        board: {
          title: 'The sowing-day checklist',
          lines: [
            'Containers clean, holes open, mix damp',
            'Seed at the right depth and spacing',
            'Label with crop and date',
            'Watered gently; set in the sun',
            'Photo taken and first log line written',
          ],
        },
      },
      { say: "Gentle hands matter. Seedlings are fragile, and a first week of steady, careful watering sets up the whole crop." },
      { say: "Keep extra seed. If sprouts fail or a slug eats one row, a second sowing a week later still saves your schedule." },
      {
        check: {
          ask: 'You sow tiny lettuce seeds a full inch deep, to be safe. What is the likely result?',
          replies: ['Strong early growth', 'Few seedlings, because the seeds cannot reach the light', 'Faster germination'],
          right: 1,
          why: 'Lettuce seed is small and needs light and shallow cover. Buried an inch deep, most seeds run out of energy before they reach the surface.',
        },
      },
      { say: "Water is the daily job. Keep the mix evenly damp. Check by pushing a finger in an inch: if it is dry, water, and if it is wet, wait." },
      { say: "Radishes sprout in three to seven days, lettuce in two to ten. If nothing shows by two weeks, check depth, dryness and the seed's age." },
      {
        say: "Now the log. This is the record that turns a pot of plants into a project. Add a line on sowing day and every time you check.",
        board: {
          title: 'The project log (one line a visit)',
          lines: [
            'Date and time · weather',
            'What you did: sowed, watered, thinned',
            'What you saw: sprouts, color, pests, problems',
            'Amounts: water, minutes spent, money spent',
            'A photo every few days from the same angle',
          ],
        },
      },
      { say: "Log what you saw, not what you hoped. If you cannot say how many sprouts, count them. Honest numbers are the point." },
      {
        check: {
          ask: 'Which log line is most useful three weeks from now?',
          replies: ['Looks fine', 'May 10, cool, 40 sprouts of 60 seeds, top inch dry, watered 1 cup', 'Watered'],
          right: 1,
          why: 'It has a date, the weather, counts and what you did, so you can compare it with later visits. The others tell you nothing you can use.',
        },
      },
      {
        solve: {
          title: 'Seed cost for the bed',
          prompt: 'A radish packet of 200 seeds costs $2.50. You sow 60 seeds. What do those seeds cost, in dollars?',
          answer: 0.75,
          tolerance: 0.01,
          unit: 'dollars',
          hints: [
            'Find the cost of one seed: $2.50 ÷ 200.',
            '60 seeds ÷ 200 seeds, times $2.50.',
          ],
          solution: '60 ÷ 200 = 0.3 of the packet. 0.3 × $2.50 = $0.75.',
          after: 'The rest of the packet stays for the next sowing. Count only what you used, and keep the leftover.',
        },
      },
      {
        lab: {
          title: 'Sowing a test box',
          at: 0,
          intro: 'Come to the demonstration table. A box of damp mix, radish seed, lettuce seed and a log sheet are laid out. Sow it as you will at home.',
          steps: [
            {
              do: 'Check the mix',
              see: 'You squeeze a handful. It holds together and drips a drop or two, like a wrung sponge. It is the right dampness for sowing.',
            },
            {
              do: 'Sow the radishes',
              ask: 'How deep do you press the radish seeds?',
              replies: ['About half an inch', 'About two inches', 'On top, uncovered'],
              right: 0,
              why: 'Radish seed is larger and needs about half an inch of cover. Two inches is too deep, and bare seed dries out.',
            },
            {
              do: 'Sow the lettuce',
              ask: 'Lettuce seeds are tiny. How do you cover them?',
              replies: ['With a thin dusting, about a quarter inch', 'With an inch of mix', 'Not at all, in full sun'],
              right: 0,
              why: 'Lettuce needs light to germinate well. A thin dusting keeps moisture in while letting light through.',
            },
            {
              do: 'Water and label',
              see: 'You mist the surface until it shines, stick in a label reading "Radish, May 3," and write the first line in the log: date, task, mix damp, weather cool.',
            },
          ],
          record: 'In your own words: what are the most common mistakes in sowing, and how will you avoid each?',
          after: 'Done properly, that took ten minutes. Now do the same at home.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why do you write down what you see in a log, rather than trusting your memory?',
          look: ['memory', 'compare', 'date', 'record'],
          model: 'Memory fades and bends, and plants change over days. A dated log lets you compare what happened with the plan, find causes of problems, and prove your results.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: "Damp mix, shallow seed, a label, and a first log line. Sow it at home, then wait and watch. Next time we check what is growing." },
    ],
    recap: [
      'Fill containers to an inch below the rim with damp potting mix; sow radish about half an inch deep and lettuce barely covered.',
      'Label the crop and date, water gently, and keep the mix evenly damp: if the top inch is dry, water.',
      'Radishes sprout in 3–7 days and lettuce in 2–10; if nothing shows in two weeks, check depth and dryness.',
      'Start the log on sowing day, with dates, weather, actions, counts and photos.',
    ],
    words: [
      { term: 'sowing depth', means: 'how far under the mix a seed is planted, usually two to three times its width' },
      { term: 'thinning', means: 'pulling out extra seedlings so the rest have room' },
      { term: 'germination', means: 'a seed sprouting into a seedling' },
      { term: 'project log', means: 'a dated record of what you did and saw on each visit' },
    ],
    homework: {
      deed: 'Sow your containers and write the first log entry',
      how: "1. Fill your containers with damp potting mix to an inch below the rim.\n2. Sow radishes about half an inch deep and lettuce barely covered, as in the lesson; sow a few extra seeds.\n3. Label each container with the crop and date, water gently and set them in the sun.\n4. Start your log: date, weather, what you did, seeds used and money spent. Take a photo.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'hort301-15',
    title: 'Check your crop and improve it',
    minutes: 13,
    goals: [
      'Count germination and compare it with your plan',
      'Diagnose small problems and choose the mildest fix',
      'Write what you will do differently next round',
    ],
    steps: [
      {
        say: "Step three is checking and improving. By now you have sprouts, or you have questions. Either way, this lesson is how you find out what is happening.",
        board: {
          title: 'HORT 301 · Lesson 15: Check and improve',
          lines: [
            'Count what came up',
            'Thin and water by the plan',
            'Scout and diagnose',
            'Decide what to change, and log it',
          ],
        },
      },
      {
        say: "Start with a count. Germination is sprouts divided by seeds sown, times 100. Count each container's seedlings and write down the date.",
        board: {
          title: 'A check-up visit',
          lines: [
            '1. Count sprouts; work out germination percent',
            '2. Thin to the planned spacing',
            '3. Finger-test the mix; water if dry',
            '4. Scout leaf undersides; count pests and damage',
            '5. Photo, log line, one change for next time',
          ],
        },
      },
      { say: "Do this on a set day each week. A short, regular visit catches trouble while it is small, and it keeps the log from going blank." },
      {
        solve: {
          title: 'Your germination rate',
          prompt: 'You sowed 60 radish seeds and counted 42 seedlings. What percent germinated?',
          answer: 70,
          unit: 'percent',
          hints: [
            'Divide sprouts by seeds sown.',
            '42 ÷ 60 is 0.7.',
          ],
          solution: '42 ÷ 60 = 0.70, which is 70 percent germination.',
          after: 'A packet may promise 85 or 90. A low result tells you to check depth, water and heat.',
        },
      },
      { say: "If the count is low, look for the cause: sown too deep, mix too dry or soggy, old seed, or cold or hot weather. Log your best guess." },
      {
        say: "Thinning is the hard part for new growers, since you pull healthy plants. Crowded seedlings stay small. Thin with scissors at the base.",
        board: {
          title: 'Thinning',
          lines: [
            'When: true leaves out, about 1 to 2 inches tall',
            'Radish: leave one plant every 2 inches',
            'Lettuce: leave one every 4 inches for leaves',
            'Snip at the base; do not pull and disturb roots',
            'Eat thinnings: baby lettuce is salad',
          ],
        },
      },
      {
        check: {
          ask: 'Your radish seedlings are an inch apart and thick as grass. The plan says 2 inches. What should you do?',
          replies: ['Leave them; more plants means more radishes', 'Thin them to 2 inches apart by snipping extras at the base', 'Water them more'],
          right: 1,
          why: 'Crowded radishes make leaves but no swollen roots. Thinning to the plan gives each plant room to form a root you can pick.',
        },
      },
      { say: "Scout as you practiced: leaf undersides, stems, soil. Containers often get flea beetles, which chew small holes, plus aphids and slugs. Count them." },
      {
        say: "Match the symptom to the mildest fix. Resist the urge to treat. Most trouble in a small container bed is water, heat or crowding.",
        board: {
          title: 'Symptom and mild fix',
          lines: [
            'Tiny holes in leaves: flea beetles; fine fabric cover or wait',
            'Slime trails, ragged leaves: slugs; hand-pick at dusk',
            'Wilting, mix dry: water; mix wet and wilting: let it drain',
            'Pale leaves, slow growth: a little liquid fertilizer, to label',
            'Flower stalk forming: bolting, heat; harvest now',
          ],
        },
      },
      {
        check: {
          ask: 'Your lettuce looks tall and thin, with a flower stalk starting, after a week of hot weather. What is happening, and what do you do?',
          replies: ['It is bolting; harvest now and move or shade the rest', 'It needs more sun; move it to the hottest spot', 'It has aphids; spray it'],
          right: 0,
          why: 'Heat triggers bolting, and the leaves turn bitter. Pick what you can, shade the rest or sow again in cooler weather.',
        },
      },
      { say: "Next, check the calendar. Count forward from your sowing day and see whether the harvest date still works." },
      { say: "If you are behind, do not panic. A week of cold slows growth, and a second small sowing gives a harvest later without ruining the plan." },
      { say: "Compare your plan and your log side by side. The gaps between what you planned and what happened are exactly where you learn." },
      {
        solve: {
          title: 'Is the harvest date still right?',
          prompt: 'You sowed radishes on April 6. They need 28 days to mature. On what day of May is the earliest harvest? Give the day number.',
          answer: 4,
          hints: [
            'April has 30 days. From April 6, 24 days reach April 30.',
            '28 − 24 = 4 more days, into May.',
          ],
          solution: 'April 6 + 24 days = April 30. 4 more days = May 4. The earliest harvest is May 4.',
          after: 'Cool weather may add a few days, so check the root size, not only the date.',
        },
      },
      { say: "Last, improve. Read your log and pick one change for next time: sow shallower, thin sooner or water steadier. One change, written down." },
      {
        note: {
          prompt: 'Write one problem you found or expect, the likely cause, the mild fix you tried, and one change for next round.',
          example: 'Low germination, 70 percent. Probably too dry. I watered daily. Next round: cover with damp cloth for three days.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: "Count, thin, scout, fix gently, and log it. Then plan your harvest, which is next." },
    ],
    recap: [
      'Germination percent = seedlings counted ÷ seeds sown × 100; a low rate points to depth, water, heat or old seed.',
      'Thin seedlings to the planned spacing by snipping at the base, or crowded plants will not make good roots or leaves.',
      'Match symptoms to the mildest fix: water, shade, row cover, hand-picking. Bolting means harvest now.',
      'Recheck the harvest date against the calendar, and write one change for next time in your log.',
    ],
    words: [
      { term: 'germination percent', means: 'sprouts counted divided by seeds sown, times 100' },
      { term: 'true leaves', means: 'the first leaves that look like the adult plant, after the seed leaves' },
      { term: 'flea beetle', means: 'a tiny jumping beetle that chews small holes in leaves like radish and kale' },
      { term: 'one change', means: 'choosing a single adjustment per round so you can see what it did' },
    ],
    homework: {
      deed: 'Count, thin and scout your bed, then log one change',
      how: "1. Count seedlings in each container and work out the germination percent.\n2. Thin radishes to 2 inches and lettuce to about 4 inches by snipping at the base.\n3. Scout leaf undersides and the mix; write counts of any pests or damage and the mildest fix you used.\n4. Add a log line for the visit with a photo, and write one change you will make next time.",
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'hort301-16',
    title: 'Harvest, report and show your work',
    minutes: 14,
    goals: [
      'Harvest, cool and weigh your crop well',
      'Work out your yield and cost per pound',
      'Describe the project on a résumé and in an interview',
    ],
    steps: [
      {
        say: "Final step: harvest, count and show. A project nobody can see is only yours. One with numbers and photos is something an employer can read.",
        board: {
          title: 'HORT 301 · Lesson 16: Harvest and show',
          lines: [
            'Harvest at the right time and cool it',
            'Weigh it and work out cost per pound',
            'Write a one-page report',
            'Say it on a résumé and in an interview',
          ],
        },
      },
      { say: "Pull radishes when the shoulders are three-quarters to an inch across. Larger roots turn woody and hot. Test one before you pull them all." },
      { say: "Cut lettuce in the morning, when leaves are cool and full of water. Take the outer leaves and leave the center to grow for another cut." },
      {
        say: "Remember unit one: heat shortens shelf life. Cool what you pick right away, then store it as you learned.",
        board: {
          title: 'Harvest and cool, home version',
          lines: [
            'Pick in the cool morning, into a clean bowl',
            'Rinse in cold, clean drinking water',
            'Spin or pat dry; wet leaves rot',
            'Store in the fridge in a bag with a paper towel',
            'Write the date and weight in your log',
          ],
        },
      },
      {
        check: {
          ask: 'You harvest lettuce at 2 p.m. in hot sun and leave it on the counter while you finish other work. What is the likely result?',
          replies: ['It stays crisp and fresh', 'It wilts and loses shelf life quickly', 'It sweetens'],
          right: 1,
          why: 'Picked leaves keep breathing and lose water, faster in heat. Pick cool, rinse in cold water and chill soon.',
        },
      },
      { say: "Weigh it. A kitchen scale in ounces is enough. Sixteen ounces make a pound. Weigh each crop and write both numbers in your log." },
      {
        check: {
          ask: 'Your radishes weigh 8 ounces and your lettuce 24 ounces. What is the total in pounds?',
          replies: ['32 lb', '2 lb', '0.5 lb'],
          right: 1,
          why: '8 + 24 = 32 ounces, and 32 ÷ 16 = 2 pounds. Forgetting to divide by 16 leaves you in ounces.',
        },
      },
      {
        solve: {
          title: 'Your cost per pound',
          prompt: 'Your total yield is 27 ounces and the project cost $22. What was the cost per pound, in dollars? (16 ounces make a pound.)',
          answer: 13.04,
          tolerance: 0.1,
          unit: 'dollars per pound',
          hints: [
            'Change ounces to pounds first: 27 ÷ 16.',
            '27 ÷ 16 = 1.6875 pounds. Now $22 ÷ 1.6875.',
          ],
          solution: '27 ÷ 16 = 1.6875 lb. $22 ÷ 1.6875 = $13.04 per pound.',
          after: 'That looks high, and it is normal. First-round costs include things you reuse.',
        },
      },
      { say: "Write down the number for your own bed, not a number from a packet or a farm. Your own real numbers, even small ones, are what make it yours." },
      { say: "Keep the log with the report. A reader who sees dated entries knows the numbers are yours and not invented." },
      { say: "Be honest about it in your report. A first small bed always costs a lot per pound. Containers and leftover mix and seed carry into the next round." },
      {
        solve: {
          title: 'The second round',
          prompt: 'A second round reuses the containers, the mix and most of the seed, and costs only $4 in new seed. With the same 27 ounces, what is the cost per pound, in dollars?',
          answer: 2.37,
          tolerance: 0.03,
          unit: 'dollars per pound',
          hints: [
            'The yield is still 1.6875 pounds.',
            '$4 ÷ 1.6875.',
          ],
          solution: '$4 ÷ 1.6875 lb = $2.37 per pound.',
          after: 'Spreading set-up costs over several rounds is how real farms think.',
        },
      },
      {
        lab: {
          title: 'Cool and weigh the harvest',
          at: 2,
          intro: 'Come to the mist bed. Finn has radishes and lettuce just picked, a cold tub, a kitchen scale and a log. Finish the harvest properly.',
          steps: [
            {
              do: 'Cool the crop',
              see: 'The radishes go into a cold clean-water bath for ten minutes and their tops stand up again. The lettuce gets a quick rinse.',
            },
            {
              do: 'Dry before storing',
              ask: 'Why do you spin or pat the lettuce dry before bagging it?',
              replies: ['Free water on leaves speeds rot', 'It makes the leaves heavier', 'It adds flavor'],
              right: 0,
              why: 'Leaves that stay wet in a closed bag rot quickly. Dry them and add a paper towel to catch moisture.',
            },
            {
              do: 'Weigh and record',
              ask: 'The scale reads 11 ounces of radishes and 16 of lettuce. What is the total in pounds?',
              replies: ['1.6875 lb', '27 lb', '0.27 lb'],
              right: 0,
              why: '11 + 16 = 27 ounces, and 27 ÷ 16 = 1.6875 pounds. Dividing by 100 or forgetting to divide gives the wrong units.',
            },
            {
              do: 'Write the log line',
              see: 'You write the date, "Harvested radish 11 oz, lettuce 16 oz, cooled and bagged, fridge 38°F," and the cost so far.',
            },
          ],
          record: 'In your own words: what are the steps from field to fridge that keep a small harvest at first quality?',
          after: 'Weights, dates and a cool fridge turn a pot of plants into a result.',
        },
      },
      {
        say: "Now show it. A one-page report has six parts, and with photos and numbers it is a portfolio piece anyone can read in a minute.",
        board: {
          title: 'One-page project report',
          lines: [
            'Goal and plan, in two sentences',
            'What you did, with dates',
            'What happened: counts, problems, fixes',
            'The numbers: yield, cost, cost per pound',
            'What you would change · two photos',
          ],
        },
      },
      {
        say: "On a résumé, say what you did, with a number, in one line that starts with a verb. Do not claim a farm. Be honest.",
        board: {
          title: 'Showing your project',
          lines: [
            'Résumé: one line, a verb, one number',
            'Portfolio: the one-page report and two photos',
            'Interview: situation, task, action, result',
            'Name one mistake and how you fixed it',
            'Never claim more than you did',
          ],
        },
      },
      {
        code: {
          title: 'A résumé line for your project',
          kind: 'write',
          prompt: 'Write one to three sentences for a résumé or portfolio that describe your container-bed project. Start with a verb and include a number.',
          starter: 'I grew plants.',
          tests: [
            { name: '20 to 60 words', words: [20, 60] },
            { name: 'Mentions the crops or container bed', uses: 'radish|lettuce|container|bed', flags: 'i' },
            { name: 'Mentions the record you kept', uses: 'log|record', flags: 'i' },
            { name: 'Includes a number', uses: '\\d' },
          ],
          hints: [
            'Begin with a verb such as planned, grew, tracked or harvested.',
            'Name the crops and mention the log you kept.',
            'Add one number, such as ounces harvested or cost per pound.',
          ],
          solution: 'Planned, planted and harvested a two-crop container market bed of radishes and lettuce. Kept a dated log of sowing, thinning, scouting and weights, harvested 27 ounces, and cut cost per pound from $13.04 to $2.37 by reusing supplies in a second round.',
          review: 'Check that it starts with a verb, names the project and the log, and includes an honest number. Flag any claim bigger than what he did.',
          after: 'Short, honest and numbered. That is a good line.',
        },
      },
      { say: "In an interview, tell it as a story: the situation, your task, what you did and the result. Name a mistake and your fix. Employers like that." },
      {
        explain: {
          ask: 'In your own words: what makes a student project count as real experience to an employer?',
          look: ['numbers', 'record', 'results', 'problem'],
          model: 'It shows a goal, steps and measured results, kept in a record. A clear story with numbers, one problem you met and how you fixed it shows you can plan, do and learn, which an employer values more than the size of the project.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: "Next steps if you like it: a community garden plot, your county extension's Master Gardener program, a farm internship, or HORT 302 and SUST 202 here." },
    ],
    recap: [
      'Harvest radishes at about three-quarters to an inch and cut outer lettuce leaves in the cool morning; cool, dry and chill them promptly.',
      'Weigh in ounces (16 to a pound) and work out cost per pound; first rounds cost more because supplies carry over.',
      'A one-page report has goal, steps, what happened, the numbers and what you would change, with photos.',
      'On a résumé start with a verb and give an honest number; in an interview tell the story with one mistake and its fix.',
    ],
    words: [
      { term: 'cut-and-come-again', means: 'harvesting outer leaves so the plant keeps growing and gives more' },
      { term: 'yield', means: 'the amount harvested, such as ounces or pounds' },
      { term: 'portfolio', means: 'a collection of your work, such as reports and photos, shown to an employer or school' },
      { term: 'Master Gardener', means: 'a volunteer training program run by many county extension offices' },
    ],
    homework: {
      deed: 'Harvest, weigh and finish your report with photos',
      how: "1. Harvest your radishes and lettuce when ready, rinse in cold clean water, dry and refrigerate; weigh each in ounces.\n2. Work out total yield, total cost from your receipts, and cost per pound.\n3. Write a one-page report with goal, steps, what happened, numbers, one change for next time and two photos, plus your résumé line.\n4. Save it as a file you can show; wash produce well before you eat it.",
      link: 'https://attra.ncat.org/',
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
  {
    ask: 'A packet says 28 days to maturity from sowing. You want radishes at market on June 28. On what date do you sow?',
    replies: ['June 14', 'May 31', 'July 26', 'June 28'],
    right: 1,
    why: 'Count back 28 days from June 28 and you reach May 31. June 14 is only 14 days before, and July 26 comes after the market date.',
  },
  {
    ask: 'You need 240 lettuce plants and the seed germinates at 80 percent. How many seeds should you sow?',
    replies: ['192', '250', '288', '300'],
    right: 3,
    why: 'Divide the plants needed by the germination rate: 240 ÷ 0.8 = 300. Multiplying by 0.8 gives 192 and leaves you short.',
  },
  {
    ask: 'A grower picks 500 pounds of squash, culls 10 percent, and sells the rest at $2 a pound. What is the income?',
    replies: ['$900', '$1,000', '$100', '$1,100'],
    right: 0,
    why: 'The pounds that sell are 500 × 0.9 = 450, and 450 × $2 = $900. $1,000 counts the culls as sales.',
  },
  {
    ask: 'A row is 100 feet long with an apple tree at each end and trees 20 feet apart. How many trees are in the row?',
    replies: ['5', '4', '6', '7'],
    right: 2,
    why: '100 ÷ 20 = 5 gaps, and a tree stands at both ends, so 5 + 1 = 6 trees.',
  },
  {
    ask: 'A shoot rises from a young dwarf apple below the graft union. What is it, and what should you do?',
    replies: ['Train it as a scaffold', 'Leave it for extra fruit', 'Prune the leader instead', 'A rootstock sucker; cut it off at its base'],
    right: 3,
    why: 'Growth below the graft comes from the rootstock, not the variety. It steals vigor, so remove it.',
  },
  {
    ask: 'The last spray went on September 5 and its label has a 21-day pre-harvest interval. What is the earliest legal harvest date?',
    replies: ['September 26', 'September 21', 'October 5', 'September 5'],
    right: 0,
    why: 'Count 21 days after September 5 to reach September 26. The interval is a minimum wait before picking.',
  },
  {
    ask: 'A crew member has vomiting and diarrhea and wants to help pick lettuce. What is the right call?',
    replies: ['Wear gloves and harvest', 'Stay out of food handling until well', 'Pick only the crops that will be cooked', 'Wash hands once at the end of the shift'],
    right: 1,
    why: 'A sick person can pass germs even with gloves, and lettuce is eaten raw. They should stay out of food handling until well.',
  },
  {
    ask: 'A tomato bed cost $450 to grow, counting labor, and 300 pounds sold. What was the cost per pound?',
    replies: ['$0.67', '$0.75', '$1.50', '$2.00'],
    right: 2,
    why: 'Divide total cost by pounds sold: $450 ÷ 300 = $1.50. A price below that loses money.',
  },
  {
    ask: 'A buyer wants 90 pounds delivered, and 10 percent of what you pick is lost to culls and packing. How many pounds should you pick?',
    replies: ['100', '99', '81', '90'],
    right: 0,
    why: 'You keep 90 percent of what you pick, so divide: 90 ÷ 0.9 = 100. Adding 10 percent to 90 gives 99, which falls short.',
  },
  {
    ask: 'You sowed 60 radish seeds and counted 42 seedlings. What was the germination percent?',
    replies: ['42%', '60%', '18%', '70%'],
    right: 3,
    why: 'Divide the sprouts by the seeds sown: 42 ÷ 60 = 0.70, or 70 percent. A low result prompts you to check depth, water and heat.',
  },
];
