// AGSC 303 — Agricultural Systems Capstone. Professor Kekoa Alapai, the
// Hayloft in the Great Barn (stations: the demonstration table, the farm map,
// the watershed model; Leilani the extension educator). One realistic case
// farm, Bell Creek Farm (the Lindqvists: 400 acres, 30 beef cows), carried
// through all four lessons: gathering the data, soil, crop and animal plans,
// a partial budget and risk, and presenting the plan to a panel. Every number
// is chosen for practice, not measured; the student is told so where it
// matters. The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'agsc303-1',
    title: 'Choosing a farm case and gathering data',
    minutes: 13,
    goals: [
      'Say what data you need before you can advise a farm',
      'Build a one-page snapshot of a case farm',
      'Combine field data correctly with a weighted average',
    ],
    steps: [
      {
        say: 'Welcome to the capstone. For four lessons we’ll work one farm, start to finish, the way an adviser would. I’m Professor Alapai. Let’s meet it.',
        board: {
          title: 'AGSC 303 · Lesson 1: The Case',
          lines: [
            'Meet Bell Creek Farm',
            'What data to gather, and from where',
            'A one-page snapshot',
            'Weighted averages across fields',
          ],
        },
      },
      { say: 'A good adviser doesn’t arrive with answers. She arrives with questions, a notebook and boots. The recommendation comes last.' },
      {
        say: 'Here’s our case. It’s realistic, but made up, so the numbers are for practice. Ruth and Ben Lindqvist farm 400 acres in a river valley.',
        board: {
          title: 'Bell Creek Farm (practice case)',
          lines: [
            'Ruth and Ben Lindqvist; 400 acres; Ben works part-time off farm',
            'Cropland 300 ac: Field A 110, Field B 90, Field C 100',
            'Pasture 60 ac; woods and waterways 40 ac',
            '30 beef cows (calves sold in the fall); debt $380,000',
            'Corn-soybean rotation; Bell Creek runs by Field B',
          ],
        },
      },
      { say: 'For your own capstone, pick a family farm you know, a university farm or a published case study. Ask permission before using a real family’s data.' },
      {
        say: 'Now, where does data come from? Start with what exists, then go and look.',
        board: {
          title: 'Where the data comes from',
          lines: [
            'Soil maps: USDA Web Soil Survey (free, online)',
            'Field maps and acres: the county FSA office, farm records',
            'Yields: yield-monitor files, scale tickets, 3–5 years',
            'Money: balance sheet, income statement, loan papers',
            'Walking the fields: slopes, wet spots, fence, the creek',
          ],
        },
      },
      { say: 'The Web Soil Survey, from USDA’s conservation agency (NRCS), shows each patch of ground: soil type, slope, drainage and what it suits.' },
      { say: 'Records give numbers. Walking gives meaning. A yield average can’t tell you the low corner floods every spring. You see that standing in it.' },
      { say: 'And talk to the family. Goals and limits are data too. How many hours can they work? What debt is too much? What do they refuse to change?' },
      {
        check: {
          ask: 'Ruth says, “I’d like a calmer spring.” Which kind of information is this?',
          replies: ['A measured field fact', 'A goal or limit that shapes the plan', 'A soil property'],
          right: 1,
          why: 'It tells you what the family wants and can bear. A plan that doubles spring work, however profitable, will not fit their life.',
        },
      },
      {
        lab: {
          title: 'Reading Bell Creek Farm’s map',
          at: 1,
          intro: 'Come over to the farm map. It’s the Lindqvists’ own: fields, soils, slopes and the creek. Read it before you decide anything.',
          steps: [
            {
              do: 'Find the creek',
              see: 'Bell Creek curls along the south edge of Field B and then runs through the woods and out past Field C. A narrow strip of grass runs on part of one bank. Much of the other bank is bare.',
            },
            {
              do: 'Read the slope arrows',
              ask: 'Field B has arrows pointing down an 8 percent slope toward the creek. What concerns you most there?',
              replies: ['Erosion and runoff reaching the creek', 'It is too flat to drain', 'Nothing: slopes are fine'],
              right: 0,
              why: 'Water running down an 8 percent slope picks up soil and carries it into the creek, unless something slows it. Field B needs a look.',
            },
            {
              do: 'Read Field C’s soil label',
              ask: 'Field C is flat clay loam that the survey marks “somewhat poorly drained.” What do you expect?',
              replies: ['Wet springs that delay planting', 'Severe erosion', 'Very dry summers'],
              right: 0,
              why: 'Flat, heavy soil holds water. It can be wet when the farm wants to plant, and slow to drain after rain.',
            },
            {
              do: 'Mark what you do not know',
              see: 'You put three notes on the map: “Is there drain tile (buried pipe) in Field C?”, “Soil test dates?”, “Calving month?” Leilani says: “That list is as important as the facts. Now you know what to ask.”',
            },
          ],
          record: 'In your own words: one thing the map tells you, and one thing it can’t.',
          after: 'Facts, and the gaps in them. A good adviser keeps both lists.',
        },
      },
      {
        say: 'Now organize it. A one-page snapshot puts the case on a single sheet: land, crops, animals, labor, money, goals, limits and open questions.',
        board: {
          title: 'The one-page snapshot',
          lines: [
            'Land and soils: acres, slope, drainage, problems',
            'Crops and yields; animals and numbers',
            'Labor, machines, buildings',
            'Money: income, costs, debt',
            'Goals, limits and open questions',
          ],
        },
      },
      { say: 'Separate facts from opinions. “Field B erodes” is only an opinion until you have a slope, a soil and a number. Mark what you assumed.' },
      {
        say: 'One more tool: the weighted average. Bell Creek’s corn yields over five years: Field A is 200, B is 178 and C is 190 bushels an acre.',
        board: {
          title: 'Weighted average yield',
          lines: [
            'Field A: 110 ac × 200 = 22,000 bu',
            'Field B:  90 ac × 178 = 16,020 bu',
            'Field C: 100 ac × 190 = 19,000 bu',
            'Total 57,020 bu ÷ 300 ac = 190.1 bu/acre',
            'Not the plain mean of 200, 178, 190 (189.3)',
          ],
        },
      },
      { say: 'Why weight by acres? A bigger field counts more. The plain average treats a 90-acre field like a 110-acre one, and gets the total wrong.' },
      {
        check: {
          ask: 'A 10-acre field yields 100 bu/acre and a 90-acre field yields 200. The farm’s weighted average is closest to…',
          replies: ['150 bu/acre', '190 bu/acre', '100 bu/acre'],
          right: 1,
          why: '10 × 100 = 1,000 and 90 × 200 = 18,000. Total 19,000 on 100 acres: 190. The big field dominates, as it should. The plain mean, 150, hides that.',
        },
      },
      {
        solve: {
          title: 'Farm soybean yield, weighted',
          prompt: 'Bell Creek’s five-year soybean yields: Field A (110 ac) 60 bu/acre, Field B (90 ac) 52, Field C (100 ac) 56. If all 300 acres were soybeans, what is the farm’s weighted average yield, to the tenth?',
          answer: 56.3,
          tolerance: 0.1,
          unit: 'bu/acre',
          hints: [
            'Multiply each field’s acres by its yield. A: 110 × 60.',
            'A 6,600, B 4,680, C 5,600. Add them.',
            'Total 16,880 bushels. Divide by 300 acres.',
          ],
          solution: '110 × 60 = 6,600; 90 × 52 = 4,680; 100 × 56 = 5,600. Total: 16,880 bu. 16,880 ÷ 300 = 56.27, about 56.3 bu/acre. (The plain mean, 56.0, is slightly off.)',
        },
      },
      {
        note: {
          prompt: 'Choose a farm or garden you know. List five facts you would gather first and where you would find each.',
          example: 'Soil type — Web Soil Survey. Acres per field — the farmer’s records. Yields for five years — scale tickets.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: plans for the soil, the crops and the cows, and the first rule of a farm plan: the parts have to fit each other.' },
    ],
    recap: [
      'Gather before you advise: soil maps, field records, yields, financial statements, the family’s goals and limits, and what you see walking the fields.',
      'A one-page snapshot puts the case together and lists what is still unknown. Separate facts from assumptions.',
      'Combine fields with a weighted average, so each field counts in proportion to its acres.',
    ],
    words: [
      { term: 'case farm', means: 'a real or realistic farm studied as a whole to make a plan' },
      { term: 'Web Soil Survey', means: 'USDA’s free online soil maps with each soil’s slope, drainage and use' },
      { term: 'snapshot', means: 'a one-page summary of a farm’s land, crops, animals, money, goals and unknowns' },
      { term: 'weighted average', means: 'an average where each value counts in proportion to its size, such as acres' },
      { term: 'drainage class', means: 'how quickly a soil sheds water, from well drained to poorly drained' },
      { term: 'constraint', means: 'a limit a plan must respect, such as labor, money or land tenure' },
    ],
    homework: {
      deed: 'Look up a soil map of a farm or yard you know',
      how: 'Go to the USDA Web Soil Survey, mark an area of interest around a farm, field or even a yard, and run the soil map. Write down the main soil types, their slope and drainage class, and one thing that tells you about what to grow there.',
      link: 'https://websoilsurvey.nrcs.usda.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'agsc303-2',
    title: 'Soil, crop and animal plans for the case',
    minutes: 14,
    goals: [
      'Estimate soil loss with a simple equation and test practices against it',
      'Plan hay for a cow herd',
      'Check that soil, crop and animal plans fit one another',
    ],
    steps: [
      {
        say: 'Back at Bell Creek. You have the snapshot. Now the plans: soil first, then crops, then the cows. And how they fit together.',
        board: {
          title: 'Lesson 2: Soil, Crop and Animal Plans',
          lines: [
            'Soil: how much is Field B losing, and what would help',
            'Crops: a rotation that fits the fields',
            'Animals: feed for 30 cows',
            'Fit: do the plans help or fight each other?',
          ],
        },
      },
      { say: 'Soil first, because everything else sits on it. Field B is on an 8 percent slope beside the creek. How much soil is it losing? We can estimate.' },
      {
        say: 'The Revised Universal Soil Loss Equation, RUSLE, multiplies five factors. NRCS conservationists use it, in its RUSLE2 software, to plan fields.',
        board: {
          title: 'Soil loss: A = R × K × LS × C × P',
          lines: [
            'A: tons of soil lost per acre per year',
            'R: rainfall energy.  K: how easily the soil erodes',
            'LS: slope length and steepness',
            'C: cover and tillage (lower is better)',
            'P: support practices like contour farming',
          ],
        },
      },
      {
        say: 'Practice numbers for Field B: R 150, K 0.30, LS 1.6. With conventional tillage (plowing), C is 0.30. Then A = 150 × 0.30 × 1.6 × 0.30 = 21.6 tons.',
        board: {
          title: 'Field B today (practice numbers)',
          lines: [
            '150 × 0.30 × 1.6 = 72',
            'Conventional tillage, C = 0.30: 72 × 0.30 = 21.6 tons/ac/yr',
            'No-till, C = 0.10: 72 × 0.10 = 7.2 tons/ac/yr',
            'Tolerable loss (“T”): about 3–5 tons/ac/yr',
          ],
        },
      },
      { say: 'T is the tolerable soil loss: the most a field can lose a year and keep producing indefinitely. Most soils: 3 to 5 tons. Say Field B’s is 5.' },
      { say: 'No-till drops Field B to 7.2. Better, but still above T. We need another factor. Contour farming, a support practice, cuts P to about 0.5–0.6.' },
      {
        solve: {
          title: 'Soil loss with two practices',
          prompt: 'Field B: R 150, K 0.30, LS 1.6. Plan: no-till (C = 0.10) plus contour farming (P = 0.5 for practice). What is the estimated soil loss in tons per acre per year? (Practice numbers; Field B’s T is 5.)',
          answer: 3.6,
          tolerance: 0.05,
          unit: 'tons/acre/year',
          hints: [
            'Multiply R × K × LS first: 150 × 0.30 × 1.6.',
            'That is 72. Now multiply by C = 0.10.',
            '72 × 0.10 = 7.2. Multiply by P = 0.5.',
          ],
          solution: '150 × 0.30 × 1.6 = 72. × C 0.10 = 7.2. × P 0.5 = 3.6 tons/acre/year, under a T of 5. (Real R, K, LS, C and P values come from NRCS tables and software.)',
          after: 'Under T. Neither practice got there alone; the two together did.',
        },
      },
      {
        lab: {
          title: 'Rain on Field B',
          at: 2,
          intro: 'Come to the watershed model. Leilani built a little Field B and Bell Creek in the tray. Let’s see what a rainstorm does.',
          steps: [
            {
              do: 'Pour “rain” on bare soil',
              see: 'The water runs fast down the slope. A brown stain follows it into the creek channel. Leilani puts a white cup under the outlet: it fills with muddy water.',
            },
            {
              do: 'Add a strip of grass along the creek',
              see: 'You lay a strip of felt grass along the bank and pour again. The water slows and soaks in. The cup under the outlet shows clearer water, with soil caught in the strip.',
            },
            {
              do: 'Read the lesson of the strip',
              ask: 'The grass strip trapped much of the soil but did not stop the erosion higher up the slope. What should the plan do besides a buffer?',
              replies: ['Reduce erosion on the field too (no-till, cover)', 'Remove the strip', 'Nothing more is needed'],
              right: 0,
              why: 'A buffer catches what leaves the field, but the soil is already moving. Practices in the field keep it in place. A plan uses both.',
            },
            {
              do: 'Compare the two cups',
              see: 'Muddy and clear, side by side. “That’s a picture for your panel,” Leilani says. “People remember what they see.”',
            },
          ],
          record: 'In your own words: why does a good soil plan use practices in the field and at its edge?',
          after: 'Keep the soil home, and catch what leaves. Two lines of defense.',
        },
      },
      {
        say: 'Crops now. In a rotation, soybeans fix nitrogen with help from root bacteria, so the corn after them needs less purchased nitrogen.',
        board: {
          title: 'The crop plan',
          lines: [
            'Rotation: corn, soybeans (maybe a small grain)',
            'Match crops to fields: wet clay, steep slope',
            'Soil tests set lime and fertilizer, not guesses',
            'Check timing: planting and harvest labor',
          ],
        },
      },
      {
        check: {
          ask: 'Why does corn after soybeans usually need less nitrogen fertilizer than corn after corn?',
          replies: ['Soybeans leave nitrogen from the air that they fixed', 'Soybeans make the soil wetter', 'Corn roots are smaller after soybeans'],
          right: 0,
          why: 'Soybean roots host bacteria that fix nitrogen from the air. Part of it remains for the next crop. That is why a rotation saves fertilizer.',
        },
      },
      { say: 'Match crops to fields. Wet clay in Field C may need tile drains, buried pipes, first. Steep ground may suit sod better than row crops.' },
      {
        say: 'Animals. Thirty cows on 60 acres of pasture works out to two acres a cow in the grazing season. In winter they eat stored hay, and you must plan it.',
        board: {
          title: 'Hay for the winter (practice numbers)',
          lines: [
            'Cow eats about 30 lb of dry matter a day',
            'Dry matter: lb per day × cows × days',
            'A round bale: 1,200 lb, about 88% dry matter',
            'Allow 15% waste: usable = 0.85 × dry matter in the bale',
          ],
        },
      },
      {
        solve: {
          title: 'How many bales for the winter?',
          prompt: 'Thirty cows eat 30 lb of dry matter a day for 120 days. A 1,200-lb round bale is 88% dry matter, and 15% is wasted. How many bales are needed? Round to the nearest bale.',
          answer: 120,
          tolerance: 1,
          unit: 'bales',
          hints: [
            'Total dry matter: 30 cows × 30 lb × 120 days.',
            '108,000 lb. One bale holds 1,200 × 0.88 = 1,056 lb of dry matter.',
            'Usable per bale: 1,056 × 0.85 = 897.6 lb. Divide 108,000 by it.',
          ],
          solution: '30 × 30 × 120 = 108,000 lb dry matter. Per bale: 1,200 × 0.88 = 1,056; usable 1,056 × 0.85 = 897.6. 108,000 ÷ 897.6 = 120.3, so about 120 bales.',
          after: 'That’s a number the Lindqvists can price: hay they bale themselves, or hay they buy.',
        },
      },
      { say: 'Now the fit. Calving in April might clash with spring planting. Manure from the cows could feed Field A. Plans must work together.' },
      { say: 'Fit also means money and machines. A plan that needs a new drill the farm cannot afford is a wish. Check what the farm already owns first.' },
      {
        check: {
          ask: 'The crop plan needs all hands for planting in late April. The cows calve in April. What should the adviser do?',
          replies: ['Ignore it: the plans are separate', 'Flag the clash and suggest moving calving, hiring help or changing the plan', 'Cancel the cattle'],
          right: 1,
          why: 'A plan that can’t be worked is not a plan. Name the clash and offer ways to fix it: shift calving earlier, add help or change a crop.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why should soil, crop and animal plans be made together and not one at a time?',
          look: ['fit', 'labor', 'manure', 'feed', 'timing'],
          model: 'They share land, labor, money and timing. Cows make manure for the crop fields, the crops make feed, and both need labor in the same weeks. A plan that helps one part but strains another may fail.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: what it costs, and what could go wrong. A good plan has numbers and a plan B.' },
    ],
    recap: [
      'RUSLE estimates soil loss: A = R × K × LS × C × P. Compare it to the tolerable loss T, and test practices by changing C and P.',
      'Use practices in the field (no-till, cover) and at its edge (buffers). A rotation with soybeans saves purchased nitrogen.',
      'Plan hay from the herd’s dry matter need, and check that soil, crop and animal plans fit in land, labor and timing.',
    ],
    words: [
      { term: 'RUSLE', means: 'Revised Universal Soil Loss Equation: estimates soil lost per acre per year' },
      { term: 'tolerable soil loss (T)', means: 'the most soil a field can lose a year and still keep its productivity indefinitely' },
      { term: 'contour farming', means: 'tilling and planting across the slope, along its contour, so the rows slow runoff' },
      { term: 'rotation', means: 'growing different crops in a planned order on the same field' },
      { term: 'dry matter', means: 'what feed weighs once its water is taken out' },
      { term: 'stocking rate', means: 'how many animals a given pasture area supports' },
    ],
    homework: {
      deed: 'Find the soil loss factors for a real county',
      how: 'Search your state NRCS or extension site for “RUSLE2” or “soil erosion tolerable T value” and read how the factors are used. Write down the T value for one soil from the Web Soil Survey, and how no-till would change the C factor.',
      link: 'https://www.nrcs.usda.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'agsc303-3',
    title: 'Economics and risk of the plan',
    minutes: 14,
    goals: [
      'Work out a partial budget for one change',
      'Find a breakeven price and test a plan against a price drop',
      'Name the risks of a plan and ways to lessen them',
    ],
    steps: [
      {
        say: 'You have a plan that helps the soil. Now the question every lender and every farmer asks: what does it cost, and what happens if things go wrong?',
        board: {
          title: 'Lesson 3: What It Costs, What Could Go Wrong',
          lines: [
            'The partial budget: only what changes',
            'Breakeven price',
            'Testing a price drop',
            'Risks and what to do about them',
          ],
        },
      },
      { say: 'A farm plan is a change, so budget the change. A partial budget counts only what the plan adds or removes, not the whole farm’s costs.' },
      {
        say: 'Four boxes. Two push net income up, two push it down.',
        board: {
          title: 'The partial budget',
          lines: [
            'UP: added returns   + costs saved',
            'DOWN: added costs   + returns lost',
            'Net change = (added returns + costs saved)',
            '            − (added costs + returns lost)',
          ],
        },
      },
      {
        say: 'Try it on Field B: no-till and a rye cover crop, per acre. Practice numbers, in dollars.',
        board: {
          title: 'Field B: no-till + rye, per acre',
          lines: [
            'Added costs: rye seed, seeding, termination  $38',
            'Returns lost: corn yield drag 3 bu × $4.40 = $13.20',
            'Costs saved: tillage fuel, labor, repairs  $16',
            'Added returns: conservation cost-share payment  $25',
          ],
        },
      },
      {
        solve: {
          title: 'Net change, per acre',
          prompt: 'Added returns $25 and costs saved $16. Added costs $38 and returns lost $13.20. What is the net change in income per acre? (A loss is negative.)',
          answer: -10.2,
          tolerance: 0.05,
          unit: 'dollars an acre',
          accept: ['-$10.20', '-10.20', '-10.2'],
          hints: [
            'Add the two upward boxes: 25 + 16.',
            'Add the two downward boxes: 38 + 13.20.',
            'Up is $41, down is $51.20. Subtract.',
          ],
          solution: 'Up: $25 + $16 = $41. Down: $38 + $13.20 = $51.20. Net: $41 − $51.20 = −$10.20 an acre. On 90 acres: −$918 a year.',
          after: 'A small loss, after cost-share. So is the plan dead? Not necessarily. We’ll come back to that.',
        },
      },
      { say: 'The partial budget shows cash. It doesn’t show the soil kept, the creek protected or the land’s long-term value. Say both.' },
      { say: 'Before spending, check where help exists: conservation programs may pay part of a practice for a few years. The local NRCS office knows which.' },
      {
        check: {
          ask: 'The partial budget shows −$10.20 an acre. What should an honest adviser say?',
          replies: [
            'The plan is bad: drop it',
            'It costs about $918 a year; say the benefits cash misses, and ways to cut the cost',
            'The budget must be wrong: redo it until it is positive',
          ],
          right: 1,
          why: 'Show the cash cost plainly, then the benefits it doesn’t count, and options to reduce the cost. Never adjust numbers to get a pleasing answer.',
        },
      },
      {
        say: 'Next, breakeven. The breakeven price is the price at which the crop just covers its costs. Total cost per acre divided by yield.',
        board: {
          title: 'Breakeven and margin (corn, per acre)',
          lines: [
            'Total cost $780 an acre; yield 195 bu',
            'Breakeven price = $780 ÷ 195 = $4.00 a bushel',
            'At $4.40: revenue 195 × 4.40 = $858',
            'Margin = $858 − $780 = $78 an acre',
          ],
        },
      },
      { say: 'Now stress-test. What if corn falls 15 percent? New price: 4.40 × 0.85 = $3.74, below breakeven. The margin turns negative.' },
      {
        solve: {
          title: 'A 15% price drop',
          prompt: 'Corn: 195 bu/acre at $4.40 with a total cost of $780 an acre. The price falls 15%. What is the margin per acre, to the tenth? (A loss is negative.)',
          answer: -50.7,
          tolerance: 0.2,
          unit: 'dollars an acre',
          accept: ['-$50.70', '-50.70'],
          hints: [
            'New price: 4.40 × 0.85 = $3.74.',
            'New revenue: 195 × 3.74 = $729.30.',
            'Subtract the $780 cost.',
          ],
          solution: 'Price: 4.40 × 0.85 = $3.74. Revenue: 195 × 3.74 = $729.30. Margin: $729.30 − $780 = −$50.70 an acre.',
          after: 'A 15 percent drop turns a $78 profit into a loss of about $51. That’s why you test before you commit.',
        },
      },
      {
        check: {
          ask: 'A crop’s total cost is $700 an acre and the yield is 175 bu. What is its breakeven price?',
          replies: ['$3.50', '$4.00', '$4.50'],
          right: 1,
          why: '$700 ÷ 175 bu = $4.00 a bushel. Any price above that makes money; any price below loses.',
        },
      },
      {
        lab: {
          title: 'Best case, expected, bad case',
          at: 0,
          intro: 'Come to the demonstration table. Leilani set three jars of tokens: the best case, the expected case and the bad case for the plan.',
          steps: [
            {
              do: 'Tip out the expected jar',
              see: 'It holds a small shortfall: the plan costs the farm about $918 a year. “That’s what we budgeted,” Leilani says.',
            },
            {
              do: 'Tip out the bad jar',
              see: 'Corn drops, the cover crop fails to establish in a dry fall, and the cost-share is delayed a year. The jar is nearly empty. Leilani holds up the farm’s cash reserve: one small bag.',
            },
            {
              do: 'Decide what to do',
              ask: 'The bad case would strain the farm’s cash. What is the wisest response?',
              replies: ['Start on 30 acres first and keep a cash reserve', 'Do all 90 acres at once and hope', 'Skip the plan and ignore the erosion'],
              right: 0,
              why: 'A pilot limits the cost if it goes wrong, and gives real results from this farm. A reserve covers a bad year. Both lower the risk.',
            },
            {
              do: 'Tip out the best jar',
              see: 'Prices hold, the rye holds down weeds and the cows graze it in spring. The jar overflows. “It can happen. But plan for the middle and survive the bottom.”',
            },
          ],
          record: 'In your own words: why look at the bad case before you act?',
          after: 'The best case is a bonus. The bad case is the one you have to survive.',
        },
      },
      {
        say: 'Name the risks. Production: weather, pests. Price: markets move. Financial: interest rates, debt. People: illness, a family disagreement.',
        board: {
          title: 'Risks and responses',
          lines: [
            'Production: crop insurance, good timing, diverse crops',
            'Price: contracts, storage, margin protection',
            'Financial: cash reserve, lower debt, lender talks early',
            'People: backup plan, written agreements',
          ],
        },
      },
      { say: 'Lenders watch a few numbers. One is the debt-to-asset ratio: debts divided by assets. Lower is safer; a high one leaves little room for a bad year.' },
      { say: 'Change a plan in stages. Do the cheapest, safest steps first, watch the results for a season, and then take the next one. Slow can be wise.' },
      {
        note: {
          prompt: 'Name three things that could go wrong with a farm plan you know, and one way to lessen each.',
          example: 'A drought: crop insurance. Corn prices fall: sell part ahead. A tractor breaks: keep a repair fund.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: putting it all in front of a panel, and defending it.' },
    ],
    recap: [
      'A partial budget adds up what a change brings in and saves, then subtracts what it costs and loses: the net change.',
      'Breakeven price is total cost divided by yield. Test the plan at a lower price to see how thin the margin is.',
      'Name the risks (production, price, financial, people), pilot small and keep a reserve. Report cash costs honestly beside benefits cash can’t show.',
    ],
    words: [
      { term: 'partial budget', means: 'a budget of only what a change adds or removes' },
      { term: 'breakeven price', means: 'the price at which revenue just covers cost: total cost divided by yield' },
      { term: 'margin', means: 'revenue minus cost per unit, such as per acre' },
      { term: 'sensitivity test', means: 'checking how a result changes if a price or yield changes' },
      { term: 'pilot', means: 'a small first trial of a plan before doing it everywhere' },
      { term: 'debt-to-asset ratio', means: 'total debts divided by total assets; lower is safer' },
    ],
    homework: {
      deed: 'Do a partial budget for a change you could make',
      how: 'Pick a small change (a garden bed, a bigger flock, a new tool). On paper, fill in the four boxes with real prices, and work out the net change. Then change one price by 15 percent and see what happens.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'agsc303-4',
    title: 'Presenting the plan to a panel',
    minutes: 14,
    goals: [
      'Organize a plan as a short, clear presentation',
      'Choose what to do first by comparing payback',
      'Write and defend a recommendation honestly',
    ],
    steps: [
      {
        say: 'Last lesson of the capstone. You’ve studied the farm, planned the soil, crops and cows, and budgeted the change. Now say it so people can act.',
        board: {
          title: 'Lesson 4: Presenting to a Panel',
          lines: [
            'The shape of a good presentation',
            'What to do first: payback',
            'Writing the summary',
            'Taking questions honestly',
          ],
        },
      },
      { say: 'A panel is busy. In real life it might be a farm family, a lender and an extension agent. They’ll give you ten minutes. Lead with what you recommend.' },
      {
        say: 'Here’s a shape that works: answer first, then the reasons.',
        board: {
          title: 'A ten-minute plan',
          lines: [
            '1. The farm and its goals (one minute)',
            '2. The main problem, with a number',
            '3. Your recommendation, and what to do first',
            '4. Costs, benefits, and the risks',
            '5. Next steps, then questions',
          ],
        },
      },
      { say: 'Use one or two numbers a listener can hold: “Field B loses about 21 tons an acre a year; our plan brings that near 4.” Don’t read a table aloud.' },
      { say: 'Pick the problem that matters most. A farm has many problems. A plan that fixes everything at once fixes nothing. Choose a first step.' },
      { say: 'Show the plan on one picture if you can: a map with the fields marked, or a chart of the numbers. A listener remembers what she sees.' },
      {
        say: 'To choose, compare payback: the years a change takes to repay its cost from the yearly gain.',
        board: {
          title: 'Payback',
          lines: [
            'Payback (years) = cost ÷ yearly gain',
            'Action A: cost $2,000, gain $800 a year → 2.5 years',
            'Action B: cost $9,000, gain $4,500 a year → 2 years',
            'Shorter payback usually goes first',
          ],
        },
      },
      { say: 'Say what you will measure after you start: soil loss, yield, cost, hours. A plan with no way to check it cannot be improved.' },
      { say: 'Payback isn’t the only test. Fixing erosion may never pay back in cash, but the family may still decide it matters. Say so out loud.' },
      {
        check: {
          ask: 'Your plan’s cash payback is 12 years, but it saves a creek the family loves. What do you do?',
          replies: ['Hide the 12 years', 'State the 12 years plainly and name the creek as a reason the family might still choose it', 'Drop the plan'],
          right: 1,
          why: 'Honest numbers and honest values both belong. The family decides, with the full picture in front of them.',
        },
      },
      {
        solve: {
          title: 'Which comes first?',
          prompt: 'Action A: cost $2,400, gain $600 a year. Action B: cost $12,000, gain $4,000 a year. Action C: cost $5,000, gain $2,000 a year. Which has the shortest payback? Type the letter.',
          answer: 'C',
          accept: ['c', 'Action C'],
          hints: [
            'Payback is cost divided by yearly gain, for each.',
            'A is 4 years, B is 3, C is 2.5.',
            'The smallest number of years wins.',
          ],
          solution: 'A: 2,400 ÷ 600 = 4 years. B: 12,000 ÷ 4,000 = 3 years. C: 5,000 ÷ 2,000 = 2.5 years. C has the shortest payback, though A is the cheapest.',
        },
      },
      {
        check: {
          ask: 'A plan’s opening sentence is a long history of the farm. What should the adviser change?',
          replies: ['Nothing: history builds trust', 'Lead with the recommendation and the main reason', 'Cut all numbers'],
          right: 1,
          why: 'A panel wants the answer first. Put history in a sentence, then say what you recommend and why. Details can follow.',
        },
      },
      {
        lab: {
          title: 'The mock panel',
          at: 0,
          intro: 'Come to the demonstration table. Leilani will play the lender, the farmer and the extension agent. Present Bell Creek’s plan in your head, and answer.',
          steps: [
            {
              do: 'Open with your recommendation',
              ask: 'Which opening is best?',
              replies: ['“Start on Field B: no-till and rye, about $10 an acre, piloted on 30 acres.”', '“Bell Creek has many fields and a long history.”', '“I looked at many things.”'],
              right: 0,
              why: 'It says what to do, where, what it costs and how to start safely, in one breath.',
            },
            {
              do: 'Answer the lender',
              ask: 'The lender asks: “What if corn drops 15 percent?” Which answer is best?',
              replies: ['“It won’t.”', '“I tested it: corn would lose about $51 an acre, so we keep a reserve and pilot first.”', '“Let me get back to you.”'],
              right: 1,
              why: 'It shows you tested the risk, gives a number and states the safeguard. Don’t promise what you can’t control.',
            },
            {
              do: 'Answer the farmer',
              ask: 'Ruth asks: “Will this make me money?” The honest answer is…',
              replies: ['“Yes, certainly.”', '“Not in cash at first: about −$10 an acre, but it protects your soil.”', '“Money isn’t important.”'],
              right: 1,
              why: 'Give the real cash number, and the benefit it doesn’t show. Trust comes from honesty, especially when the news isn’t good.',
            },
            {
              do: 'Take a question you can’t answer',
              see: 'Leilani asks about the tile in Field C, which the case never settled. You say: “I don’t know yet. I’d check the farm’s records and the county office, and tell you by Friday.” She nods.',
            },
          ],
          record: 'In your own words: how do you answer a question you can’t answer?',
          after: 'Say what you know, what you don’t, and how you’ll find out. Panels respect that more than a bluff.',
        },
      },
      {
        say: 'Now put it on paper. A one-paragraph summary is the most-read part of any plan. Many people will read only that.',
        board: {
          title: 'The summary paragraph',
          lines: [
            'The problem, with a number',
            'The recommendation and what comes first',
            'The cost',
            'The main risk, and the safeguard',
            'Four to six sentences',
          ],
        },
      },
      {
        code: {
          title: 'Write the summary for Bell Creek',
          kind: 'write',
          prompt: 'Write 4 to 6 sentences for the panel: the main problem (Field B’s erosion, 21.6 tons an acre a year), your first step, the yearly cost (about $918 for all of Field B), and the main risk and safeguard.',
          starter: 'Bell Creek Farm should do better.',
          tests: [
            { name: 'Four to six sentences', sentences: [4, 6] },
            { name: 'Between 70 and 170 words', words: [70, 170] },
            { name: 'Names Field B', uses: 'Field B' },
            { name: 'Gives numbers', count: '\\d', min: 4 },
            { name: 'Names the risk', uses: 'risk', flags: 'i' },
            { name: 'Says what to do first', uses: 'first|start|begin|pilot', flags: 'i' },
          ],
          hints: [
            'Open with the problem and its number: Field B loses 21.6 tons an acre a year under conventional tillage.',
            'Then say what to do first, and what it costs: about $918 a year for all of Field B, after cost-share.',
            'End with the main risk (a low corn price) and the safeguard (a pilot and a reserve).',
          ],
          solution: 'Bell Creek Farm’s biggest problem is soil loss on Field B, which erodes at an estimated 21.6 tons an acre a year under conventional tillage. We recommend starting there with no-till and a rye cover crop, adding contour farming to bring the loss under 4 tons, within what the soil can tolerate. The change costs about $918 a year on all of Field B after cost-share, mostly for seed and a small yield drag. The main risk is a low corn price, so we would pilot it on 30 acres first and keep a cash reserve. If the pilot works, we would expand to all of Field B the next year.',
          review: 'The problem with a number, a clear first recommendation, the honest yearly cost, the main risk with a safeguard, and a short paragraph a busy panel could act on.',
          after: 'If you gave that paragraph to a farm family, they could decide. That’s the goal.',
        },
      },
      { say: 'Last, honesty. You’re advising people’s livelihoods. State your assumptions, say what you don’t know, and never bend a number to flatter a plan.' },
      {
        explain: {
          ask: 'Explain in your own words how you would decide what Bell Creek Farm should do first, and why.',
          look: ['payback', 'erosion', 'cost', 'risk', 'pilot'],
          model: 'Start with the problem that matters most, soil loss on Field B. Compare the options by cost, benefit and payback, test risks such as a price drop, and begin with a small pilot so a bad year does not threaten the farm.',
        },
      },
      { pause: PAUSE },
      { say: 'That’s the capstone. You can look at a whole farm, plan it, price it and defend it. Real farm advisers do exactly this. Go and do it for a real farm.' },
    ],
    recap: [
      'Present with the recommendation first, one or two numbers a listener can hold, then costs, benefits, risks and next steps.',
      'Choose what to do first by comparing payback, cost divided by yearly gain, and say aloud what cash doesn’t capture.',
      'Be honest: give the real cost, the risk and what you don’t know, and say how you will find out.',
    ],
    words: [
      { term: 'payback period', means: 'the years a change takes to repay its cost from its yearly gain' },
      { term: 'recommendation', means: 'the action you advise, stated clearly with its reason' },
      { term: 'assumption', means: 'a number or fact you took as true without measuring it' },
      { term: 'safeguard', means: 'a step that limits the damage if a risk happens' },
      { term: 'executive summary', means: 'a short opening summary of a plan, often the only part people read' },
      { term: 'stakeholder', means: 'a person affected by a plan, such as the family, the lender or a neighbor' },
    ],
    homework: {
      deed: 'Present a small plan aloud to a real person',
      how: 'Choose a small change in your home, garden or a farm you know. Write a five-sentence summary: the problem with a number, what to do first, the cost, the main risk and the safeguard. Read it to someone and ask what they would want to know.',
    },
  },

  // ═════════════════════════════════════════ Unit 2 · Practice (lessons 5–8)

  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'agsc303-5',
    title: 'Practice: cleaning a farm’s data',
    minutes: 13,
    goals: [
      'Spot the errors real farm records hold before you use them',
      'Use an Olympic average to tame a freak year',
      'Turn wet bushels into dry, sellable bushels',
    ],
    steps: [
      {
        say: 'Unit 2 is practice. Same skills as unit 1, harder material. Today: the data itself. Real records are messy, and a plan built on bad numbers is bad.',
        board: {
          title: 'Lesson 5: Cleaning the Data',
          lines: [
            'The usual errors in farm records',
            'A freak year: the Olympic average',
            'Wet bushels and dry bushels',
            'Checking a sheet before you trust it',
          ],
        },
      },
      { say: 'In unit 1 the Lindqvists handed us tidy numbers. Real families hand you a shoebox: scale tickets, a yield-monitor file, a notebook, a memory.' },
      { say: 'None of that is a criticism of them. They farm for a living; they don’t keep records for an adviser. Tidying is your job, done with them.' },
      {
        say: 'These are the errors I saw most as an extension agent. Look for every one before you calculate anything.',
        board: {
          title: 'Errors to hunt for',
          lines: [
            'Mixed units: acres and hectares, tons and pounds',
            'Wet weights mixed with dry (moisture not stated)',
            'A field counted twice, or a year missing',
            'One freak year treated as normal',
            'Typos: 1,800 bu/acre is not a yield',
          ],
        },
      },
      { say: 'Let’s hunt for them on a real sheet. Bring your pencil, and don’t fix anything without asking the family what really happened.' },
      {
        lab: {
          title: 'Checking the Lindqvists’ yield sheet',
          at: 1,
          intro: 'Come to the farm map. Leilani pinned the Lindqvists’ five-year yield sheet beside it. Let’s check it field by field.',
          steps: [
            {
              do: 'Add up the field acres',
              ask: 'The sheet lists Field A 110, B 90, C 100 and “Creek field” 90. The map shows 300 acres of crop. What is wrong?',
              replies: ['“Creek field” is Field B under another name, counted twice', 'The map is wrong', 'Nothing: 390 acres is fine'],
              right: 0,
              why: 'Families give fields nicknames. The 90-acre field by the creek is Field B. Counting it twice would add 90 acres that do not exist.',
            },
            {
              do: 'Read Field C’s 2023 line',
              see: 'It says 1,870. Every other normal year is near 190. Ruth laughs: “That’s a slip of the pen. It was 187.” You fix it and note who confirmed it.',
            },
            {
              do: 'Read the 2022 line',
              ask: 'Every field yielded about 120 in 2022, the drought year. What should you do with it?',
              replies: ['Keep it, but stop it from swinging the average', 'Delete it: it never happened', 'Use only 2022, to be safe'],
              right: 0,
              why: 'Droughts happen, so the year is real data about risk. But one freak year should not drag the normal yield down. Handle it with care, not an eraser.',
            },
            {
              do: 'Check the moisture column',
              see: 'Two years list corn “as delivered,” with no moisture given. Ben finds the scale tickets: 19 and 21 percent. You write it on the sheet.',
            },
          ],
          record: 'In your own words: which error would have misled the plan most, and why?',
          after: 'Four errors on one sheet. That’s normal. Checking is part of the job, not an insult to the family.',
        },
      },
      { say: 'Write down every fix and who confirmed it. If someone asks why your average differs from the family’s, you can show the trail.' },
      {
        say: 'Now the freak year. One tool is the Olympic average: drop the highest and the lowest years, then average the rest. USDA uses it in farm programs.',
        board: {
          title: 'Olympic average (Field C corn)',
          lines: [
            'Five years: 187, 196, 120, 205, 185',
            'Drop the high (205) and the low (120)',
            'Average the middle three: 187, 196, 185',
            '568 ÷ 3 = 189.3 bu/acre',
            'Plain mean, with the drought: 178.6',
          ],
        },
      },
      { say: 'So Field C’s normal year is about 189, close to the 190 the family quoted in unit 1. The drought hides in the plain mean.' },
      { say: 'The Olympic average is a fair “normal year” to plan with. The drought still matters: we’ll use it later, as the bad case in a risk test.' },
      {
        check: {
          ask: 'Five years of yields: 60, 62, 30, 58, 70. What is the Olympic average?',
          replies: ['56', '60', '62'],
          right: 1,
          why: 'Drop 70 and 30. The middle three are 60, 62 and 58: 180 ÷ 3 = 60. The plain mean, 56, is pulled down by the bad year.',
        },
      },
      {
        say: 'Moisture next. Corn is priced at a standard moisture, 15.5 percent. Wetter corn is part water, and the buyer pays only for the dry part.',
        board: {
          title: 'Shrinking wet corn to 15.5%',
          lines: [
            'Dry bu = wet bu × (100 − moisture) ÷ (100 − 15.5)',
            'Example: 1,000 bu at 19%',
            '1,000 × 81 ÷ 84.5 = 958.6 bu',
            'Elevators may also take a small handling shrink',
          ],
        },
      },
      {
        solve: {
          title: 'Dry bushels from a wet harvest',
          prompt: 'Ben delivered 10,000 bushels of corn at 21% moisture. Using dry bu = wet bu × (100 − moisture) ÷ (100 − 15.5), how many bushels is that at 15.5%? Round to the nearest bushel.',
          answer: 9349,
          tolerance: 2,
          unit: 'bushels',
          hints: [
            '100 − 21 = 79, and 100 − 15.5 = 84.5.',
            'Multiply 10,000 by 79, then divide by 84.5.',
            '790,000 ÷ 84.5 = 9,349.1.',
          ],
          solution: '10,000 × (100 − 21) ÷ (100 − 15.5) = 10,000 × 79 ÷ 84.5 = 9,349 bushels. About 650 bushels of the weight was water.',
          after: 'Six and a half percent of the load was water. Mix wet and dry numbers and every yield is wrong.',
        },
      },
      {
        check: {
          ask: 'Two years of yields: one from dry scale tickets, one from a wet yield-monitor total. What should you do first?',
          replies: ['Average them as they are', 'Put both at the same moisture before comparing', 'Keep only the higher one'],
          right: 1,
          why: 'Numbers must share a unit before they share a calculation. Convert both to 15.5 percent moisture, then compare.',
        },
      },
      { say: 'Most yield monitors can report dry bushels for you, if someone set the moisture sensor and calibrated it. Ask whether they did.' },
      { say: 'One habit to keep: guess the answer before you calculate. If you expect about 190 and the sheet says 1,870, you catch it in a second.' },
      {
        note: {
          prompt: 'Write your own checklist of four things to check on any farm data sheet before you use it.',
          example: 'Acres add up to the map. Every year present. Units the same. No number ten times its neighbors.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: a nutrient plan for Field A, using the soybeans and the cows’ manure, and the mistake that floods a field with phosphorus.' },
    ],
    recap: [
      'Check records before using them: acres that add up, one name a field, the same units and moisture, and no typo ten times too big.',
      'An Olympic average drops the highest and lowest years to give a fair normal yield; keep the bad year for the risk test.',
      'Corn is sold at 15.5% moisture: dry bushels = wet bushels × (100 − moisture) ÷ 84.5.',
    ],
    words: [
      { term: 'Olympic average', means: 'an average taken after dropping the highest and the lowest values' },
      { term: 'standard moisture', means: 'the moisture a crop is priced at; 15.5% for corn in the U.S.' },
      { term: 'shrink', means: 'the weight taken off wet grain to reach the standard moisture' },
      { term: 'scale ticket', means: 'the receipt from an elevator showing a load’s weight, moisture and grade' },
      { term: 'outlier', means: 'a value far from the others: a freak year, or a typo' },
      { term: 'audit trail', means: 'a record of each correction made to data and who confirmed it' },
    ],
    homework: {
      deed: 'Clean a real data set and log every fix you make',
      how: 'Take any set of numbers you keep: a fuel log, grocery receipts, a garden’s harvest weights or a sports record, with at least eight entries. Check it with your four-point list from the lesson. Fix what you can, note each fix and its reason in a column, then work out the plain mean and the Olympic average. Save the sheet.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'agsc303-6',
    title: 'Practice: a nutrient plan for Field A',
    minutes: 14,
    goals: [
      'Work out fertilizer needed after credits from soybeans and manure',
      'Convert a nutrient rate into pounds of a real fertilizer',
      'Catch the phosphorus mistake in manure plans',
    ],
    steps: [
      {
        say: 'Today we practice a nutrient plan for Field A’s corn. You saw that soybeans leave nitrogen. Now we count it, along with the cows’ manure.',
        board: {
          title: 'Lesson 6: A Nutrient Plan',
          lines: [
            'Start from the rate the soil test and the state suggest',
            'Subtract credits: soybeans, manure',
            'Buy only the rest',
            'The 4Rs, and the phosphorus trap',
          ],
        },
      },
      { say: 'Every nutrient plan starts with a soil test: a sample from each field, sent to a lab every three or four years. Guessing costs money.' },
      { say: 'The starting rate comes from your state’s land-grant university. Many Corn Belt states publish a calculator for the most profitable nitrogen rate.' },
      { say: 'For practice, say the guide gives 150 pounds of nitrogen an acre for corn after soybeans. The soybean credit is already in that number.' },
      {
        say: 'The manure is the second credit. A manure test, not a guess, tells you its nutrients. Only part of manure’s nitrogen is available the first year.',
        board: {
          title: 'Field A corn (practice numbers)',
          lines: [
            'Guide rate, corn after soybeans: 150 lb N/acre',
            'Manure test: 4 lb available N per ton, first year',
            'Spread 15 tons/acre: 15 × 4 = 60 lb N credit',
            'Fertilizer N needed: 150 − 60 = 90 lb/acre',
          ],
        },
      },
      { say: 'Fertilizer is sold as a product, not as pure nitrogen. Urea is 46 percent nitrogen, so each pound of urea carries 0.46 pounds of N.' },
      { say: 'The three numbers on a bag are its grade: percent nitrogen, phosphate and potash, in that order. 46-0-0 is urea. 11-52-0 is MAP.' },
      {
        solve: {
          title: 'Pounds of urea an acre',
          prompt: 'Field A needs 90 lb of fertilizer nitrogen an acre. Urea is 46% nitrogen (46-0-0). How many pounds of urea an acre should be applied? Answer to the tenth.',
          answer: 195.7,
          tolerance: 0.3,
          unit: 'lb urea/acre',
          hints: [
            'Each pound of urea holds 0.46 lb of N.',
            'Pounds of product = pounds of N ÷ 0.46.',
            '90 ÷ 0.46.',
          ],
          solution: 'Product = nutrient ÷ fraction in the product. 90 ÷ 0.46 = 195.7 lb of urea an acre. (Using 90 lb of urea would supply only 41 lb of N.)',
          after: 'Mix up the nutrient and the product and you under-feed the crop by half. It happens on real farms.',
        },
      },
      {
        check: {
          ask: 'A field needs 50 lb of phosphate (P₂O₅) an acre. The fertilizer is 11-52-0. About how many pounds of product?',
          replies: ['About 26 lb', 'About 96 lb', 'About 455 lb'],
          right: 1,
          why: 'The middle number is phosphate: 52%. Product = 50 ÷ 0.52 = 96 lb. It also brings about 11 lb of nitrogen, which belongs in the plan.',
        },
      },
      {
        say: 'Now the trap. Manure carries nitrogen and phosphorus in about the same amounts, but corn needs far more nitrogen than phosphorus.',
        board: {
          title: 'The phosphorus trap',
          lines: [
            'Manure spread to meet all the corn’s N…',
            '…often gives two to four times the P it needs',
            'Extra P builds up and runs off to the creek',
            'Fix: spread to meet P, add N as fertilizer',
            'Rotate manure around fields; test soil every 3–4 yr',
          ],
        },
      },
      { say: 'Phosphorus in streams feeds algae blooms. That’s why many states make larger livestock farms follow a written nutrient management plan.' },
      {
        lab: {
          title: 'Manure and the rain',
          at: 2,
          intro: 'Come to the watershed model. Leilani has a little Field A beside the creek. Let’s see when manure stays and when it leaves.',
          steps: [
            {
              do: 'Spread “manure” on thawed soil, then rain',
              see: 'The dark grains settle into the loose soil. The rain soaks in. A little brown water reaches the grass strip and is caught there. The creek stays nearly clear.',
            },
            {
              do: 'Spread it on frozen soil, then rain',
              ask: 'Leilani freezes the soil tray and spreads again before the rain. What do you predict?',
              replies: ['Much of it washes off toward the creek', 'It soaks in faster than before', 'Nothing changes'],
              right: 0,
              why: 'Frozen ground can’t take water in. Rain or melting snow carries the manure across the surface to the nearest water. Many states limit spreading on frozen or snowy ground.',
            },
            {
              do: 'Spread it right beside the creek',
              see: 'Even on thawed soil, the strip next to the water turns brown fast. Leilani points to a flag set back from the bank: “Plans set a setback from water. Check your state’s distance.”',
            },
          ],
          record: 'In your own words: when and where should manure not be spread?',
          after: 'Right rate, right time, right place. The 4Rs are not a slogan: you just watched each one matter.',
        },
      },
      {
        say: 'That lab was the 4Rs of nutrient stewardship: the right source, the right rate, the right time and the right place.',
        board: {
          title: 'The 4Rs',
          lines: [
            'Right source: the product that fits the need',
            'Right rate: from soil tests and the state guide',
            'Right time: close to when the crop takes it up',
            'Right place: in the root zone, away from water',
          ],
        },
      },
      {
        check: {
          ask: 'Which plan follows the 4Rs best?',
          replies: [
            'All the nitrogen in one fall dose, on frozen ground',
            'Manure tested, rate cut for credits, spread on thawed soil away from the creek',
            'The same rate as last year, to be safe',
          ],
          right: 1,
          why: 'It uses a test, credits the manure, spreads at a sensible time and keeps away from water. Habit and “just to be safe” extra are how nutrients end up in creeks.',
        },
      },
      { say: 'Check your work the quick way: 195.7 pounds of urea × 0.46 = 90 pounds of N. Plus 60 from manure is 150. It matches the guide.' },
      {
        explain: {
          ask: 'In your own words: why should a plan that uses manure often be built to meet phosphorus, not nitrogen?',
          look: ['phosphorus', 'nitrogen', 'build up', 'runoff', 'fertilizer'],
          model: 'Manure has roughly as much phosphorus as nitrogen, but corn needs much more nitrogen. Spreading enough to meet the nitrogen overloads the soil with phosphorus, which builds up and runs off. So spread to meet phosphorus and add the rest of the nitrogen as fertilizer.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: the cows again, on grass this time. How many days will the pasture feed them, and how to measure it with a frame and a scale.' },
    ],
    recap: [
      'Start from a soil test and the state guide’s rate, subtract credits for soybeans and tested manure, and buy only the rest.',
      'Pounds of product = pounds of nutrient ÷ its fraction: 90 lb of N is 195.7 lb of urea (46-0-0).',
      'Manure spread for nitrogen overloads phosphorus; spread for phosphorus, top up nitrogen, and keep off frozen ground and away from water.',
      'The 4Rs: right source, rate, time and place.',
    ],
    words: [
      { term: 'nitrogen credit', means: 'nitrogen supplied by a previous crop or manure that lowers the fertilizer needed' },
      { term: 'fertilizer grade', means: 'three numbers giving the percent of N, P₂O₅ and K₂O, such as 46-0-0' },
      { term: 'manure test', means: 'a lab analysis of manure’s nutrients, used to set its rate' },
      { term: '4Rs', means: 'nutrient stewardship: right source, rate, time and place' },
      { term: 'setback', means: 'a distance from water or wells where manure or fertilizer may not be spread' },
      { term: 'nutrient management plan', means: 'a written plan of what nutrients go on each field, when and how much' },
    ],
    homework: {
      deed: 'Find your state’s nitrogen guide and do one nutrient calculation',
      how: 'Search your state’s land-grant extension site for its corn nitrogen rate guide or calculator (or a garden fertilizer guide). Write down the suggested rate for one situation. Then take a real fertilizer label, from a store shelf or a website, and work out how many pounds of product that rate takes for one acre, or for 100 square feet of garden. Keep the page. Do the math only: don’t apply anything.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'agsc303-7',
    title: 'Practice: how long will the pasture last?',
    minutes: 13,
    goals: [
      'Measure standing forage with a frame and a scale',
      'Work out how many grazing days a pasture holds',
      'Avoid the common mistakes in grazing plans',
    ],
    steps: [
      {
        say: 'Last unit you planned winter hay. Today the other half of the year: 30 cows and their calves on Bell Creek’s 60 acres of pasture.',
        board: {
          title: 'Lesson 7: The Pasture Budget',
          lines: [
            'How much grass is out there?',
            'How much can the herd use?',
            'How many days will it last?',
            'Mistakes that empty a pasture early',
          ],
        },
      },
      { say: 'A grazing plan is a feed budget, just like the hay. Supply on one side, demand on the other, both in pounds of dry matter.' },
      { say: 'Get it wrong and the cows run out of grass in August, and the family feeds winter hay in summer. That’s an expensive mistake.' },
      {
        say: 'You can measure supply yourself. Clip the grass inside a one-square-foot frame, dry it, weigh it in grams. Multiply by 96 for pounds per acre.',
        board: {
          title: 'Clipping a square foot',
          lines: [
            'An acre is 43,560 square feet',
            '1 gram per sq ft × 43,560 ÷ 453.6 = 96 lb/acre',
            'Pounds DM per acre ≈ dry grams × 96',
            'Clip 10 or more spots and average them',
          ],
        },
      },
      {
        lab: {
          title: 'Clipping the pasture',
          at: 0,
          intro: 'Come to the demonstration table. Leilani brought clipped grass from five spots in the pasture, already dried. Let’s weigh it.',
          steps: [
            {
              do: 'Weigh the five dried samples',
              see: 'The scale reads 58, 66, 61, 55 and 70 grams. One spot was by the water tank and looks trampled. Another was in a lush low corner.',
            },
            {
              do: 'Average them',
              ask: 'The samples add up to 310 grams. What is the average per square foot?',
              replies: ['62 grams', '31 grams', '310 grams'],
              right: 0,
              why: '310 ÷ 5 = 62 grams per square foot, the average across all five spots.',
            },
            {
              do: 'Turn it into pounds per acre',
              ask: 'At 62 grams per square foot, about how much dry matter stands on an acre?',
              replies: ['About 600 lb', 'About 6,000 lb', 'About 60,000 lb'],
              right: 1,
              why: '62 × 96 = 5,952 lb per acre: about 6,000 pounds of dry matter standing in the pasture.',
            },
            {
              do: 'Ask about the samples',
              see: 'Leilani says: “Five spots is a start, but I’d clip ten, picked at random, not where the grass looks best. Then the average speaks for the whole pasture.”',
            },
          ],
          record: 'In your own words: why clip many random spots rather than one good one?',
          after: 'That’s how grazing specialists check a pasture. A frame, scissors, a paper bag and a kitchen scale.',
        },
      },
      { say: 'Now demand. A cow with her calf eats about 30 to 35 pounds of dry matter a day, depending on her size. We’ll use 32 for practice.' },
      { say: 'A rough rule: a cow eats dry matter of about 2.5 percent of her body weight a day, a little more while she nurses a calf.' },
      {
        say: 'And the rule people forget: the herd can’t use it all. Some is trampled, some soiled, and grass needs leaves left to regrow.',
        board: {
          title: 'Grazing days (practice numbers)',
          lines: [
            'Standing: 6,000 lb DM/acre × 60 acres = 360,000 lb',
            'Use about half: “take half, leave half”',
            'Usable: 360,000 × 0.5 = 180,000 lb',
            'Demand: 30 pairs × 32 lb = 960 lb a day',
            'Days = usable ÷ demand per day',
          ],
        },
      },
      {
        solve: {
          title: 'Days on one grazing pass',
          prompt: 'Usable forage is 180,000 lb of dry matter. Thirty cow-calf pairs each eat 32 lb of dry matter a day. How many days will the pasture feed them? Answer to the tenth.',
          answer: 187.5,
          tolerance: 0.5,
          unit: 'days',
          hints: [
            'Daily demand: 30 × 32.',
            '960 lb a day.',
            '180,000 ÷ 960.',
          ],
          solution: 'Demand = 30 × 32 = 960 lb a day. Days = 180,000 ÷ 960 = 187.5 days. That is one pass over the grass standing now, not counting regrowth.',
          after: 'That’s if the grass were all there at once. In real life it grows, slows in summer and regrows. So we check and adjust.',
        },
      },
      {
        check: {
          ask: 'A plan uses 100% of the standing forage instead of about 50%. What goes wrong?',
          replies: ['Nothing: the herd eats it all', 'The pasture runs out about twice as fast as planned, and regrows slowly', 'The cows eat less'],
          right: 1,
          why: 'Much of the forage is lost to trampling, and some must be left to regrow. Counting it all doubles the days on paper, and the grass is gone in half the time.',
        },
      },
      { say: 'Other common mistakes: forgetting that calves grow and eat more each month, and planning for spring growth in the slow weeks of late summer.' },
      { say: 'So walk the pasture every week or two. If the grass is going faster than planned, move sooner, or bring hay out early before it’s grazed bare.' },
      {
        say: 'Rotational grazing helps. Split the pasture into paddocks, move the herd every few days, and give each paddock weeks of rest to regrow.',
        board: {
          title: 'Rotational grazing',
          lines: [
            'Split 60 acres into paddocks: say eight of 7.5 acres',
            'Move the herd every 3–4 days',
            'Each paddock rests while the herd is elsewhere',
            'Leave 3–4 inches of leaf to regrow from',
          ],
        },
      },
      {
        check: {
          ask: 'Why give a grazed paddock a rest of several weeks?',
          replies: ['So the plants can regrow leaves and roots before the next grazing', 'To let the fence settle', 'So the herd forgets where it is'],
          right: 0,
          why: 'Leaves feed the roots. Grazed again too soon, a plant shrinks, the pasture thins and weeds move in. Rest lets it rebuild.',
        },
      },
      { say: 'Moving cows every few days takes labor and fence. Remember Ruth wants a calmer spring. Polywire and a reel make a move take minutes.' },
      { say: 'Finally, check your own answer. 187 days for 60 acres and 30 pairs: is that sensible? It means two acres a pair. That matches unit 1.' },
      {
        note: {
          prompt: 'Write the pasture budget in four lines: supply, the share usable, demand per day, and days. Use your own numbers or ours.',
          example: '6,000 lb/acre × 60 acres. Half usable: 180,000. 960 lb a day. About 187 days.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: the money again, with harder budgets, and the habits that catch your own mistakes before a lender does.' },
    ],
    recap: [
      'Measure forage by clipping square-foot frames at random spots: dry grams × 96 = pounds of dry matter per acre.',
      'Grazing days = usable forage (about half of what stands) ÷ the herd’s daily dry matter.',
      'Common mistakes: counting all the forage, forgetting calves grow, and expecting spring growth in late summer. Rest paddocks to regrow.',
    ],
    words: [
      { term: 'forage', means: 'plants eaten by grazing animals: grass, legumes and the hay made from them' },
      { term: 'utilization rate', means: 'the share of standing forage the herd actually eats; about half is a common target' },
      { term: 'cow-calf pair', means: 'a cow and her nursing calf, counted together in grazing plans' },
      { term: 'rotational grazing', means: 'moving the herd between paddocks so each one rests and regrows' },
      { term: 'paddock', means: 'one fenced section of a pasture, grazed in turn' },
      { term: 'forage clip', means: 'cutting, drying and weighing the plants in a measured frame to estimate yield' },
    ],
    homework: {
      deed: 'Clip one square foot of grass and work it out in lb per acre',
      how: 'With permission, mark a one-foot square (four sticks or a cardboard frame) on a lawn, pasture or weedy lot. Clip everything inside down to about two inches with scissors and put it in a paper bag. Let it dry for a few days in a warm, dry place, weigh it on a kitchen scale in grams, and multiply by 96. Write the result and take a photo of the spot.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'agsc303-8',
    title: 'Practice: budgets, and checking your own work',
    minutes: 14,
    goals: [
      'Find a breakeven yield as well as a breakeven price',
      'Work a farm’s debt-to-asset ratio and say what it means',
      'Use three habits that catch errors in your own math',
    ],
    steps: [
      {
        say: 'Last practice lesson. Money again, and the habits that catch your own mistakes. In unit 1 you found a breakeven price. Now its twin.',
        board: {
          title: 'Lesson 8: Budgets You Can Trust',
          lines: [
            'Breakeven yield',
            'Debt-to-asset, worked',
            'Per acre or whole farm?',
            'Three habits for checking your work',
          ],
        },
      },
      {
        say: 'The breakeven yield is how many bushels you must grow to cover your costs at a given price. Total cost per acre divided by the price.',
        board: {
          title: 'Breakeven yield',
          lines: [
            'Breakeven yield = cost per acre ÷ price',
            'Corn: $780 an acre ÷ $4.40 = 177.3 bu',
            'Normal year (Field C, Olympic average) ≈ 189 bu',
            'Cushion: about 12 bu, only about 6%',
          ],
        },
      },
      { say: 'A cushion of six percent is thin. A dry July can take that in a week. So what if the price is a little lower, too?' },
      {
        solve: {
          title: 'Breakeven yield at a lower price',
          prompt: 'Corn costs $780 an acre to grow. If the price is $4.20 a bushel, what yield in bushels per acre just covers the cost? Answer to the tenth.',
          answer: 185.7,
          tolerance: 0.2,
          unit: 'bu/acre',
          hints: [
            'Breakeven yield = cost per acre ÷ price.',
            '780 ÷ 4.20.',
            'It is a little under 186.',
          ],
          solution: '780 ÷ 4.20 = 185.7 bu/acre. With a normal year of about 189, the cushion is only about 3 bushels.',
          after: 'Twenty cents off the price ate most of the cushion. That’s why we test.',
        },
      },
      { say: 'Price and yield are the two levers. A lender wants to know both breakevens, and how close the farm’s normal year is to each.' },
      { say: 'And costs are a third lever. Cut $20 an acre and the breakeven yield at $4.20 falls by almost five bushels. Every lever counts.' },
      {
        say: 'Now the balance sheet. Bell Creek owes $380,000. Its land, cattle and machines are worth $1,900,000, for practice.',
        board: {
          title: 'Debt-to-asset, worked',
          lines: [
            'Debt-to-asset = total liabilities ÷ total assets',
            '$380,000 ÷ $1,900,000 = 0.20, or 20%',
            'A common benchmark: under 30% is strong',
            'Over about 60% is weak',
          ],
        },
      },
      {
        solve: {
          title: 'After a big loan',
          prompt: 'Bell Creek owes $380,000 on assets of $1,900,000. It borrows $150,000 to buy a building worth $150,000. What is the new debt-to-asset ratio, as a percent to the tenth?',
          answer: 25.9,
          tolerance: 0.1,
          unit: '%',
          hints: [
            'Both sides grow: debt and assets each rise by $150,000.',
            'Debt $530,000. Assets $2,050,000.',
            '530,000 ÷ 2,050,000, times 100.',
          ],
          solution: 'Debt: 380,000 + 150,000 = 530,000. Assets: 1,900,000 + 150,000 = 2,050,000. 530,000 ÷ 2,050,000 = 0.2585, about 25.9%. Still under 30%, but closer.',
        },
      },
      { say: 'A common mistake there: adding the loan to the debt but forgetting the building on the asset side. Every loan buys something, or pays something.' },
      { say: 'The other classic error: per acre against whole farm. Minus $10.20 an acre sounds small. On 90 acres it is $918. Always say which you mean.' },
      {
        check: {
          ask: 'A partial budget says “net change +$12.” Before you report it, what must you check?',
          replies: ['Whether it is per acre, per cow or for the whole farm', 'Whether $12 is a lucky number', 'Nothing: a positive number is good news'],
          right: 0,
          why: '$12 an acre on 300 acres is $3,600. $12 for the whole farm is a rounding error. The unit changes the decision.',
        },
      },
      {
        say: 'Three habits catch most errors before anyone else sees them.',
        board: {
          title: 'Check your own work',
          lines: [
            '1. Estimate first: what answer would be sensible?',
            '2. Carry the units: $ per acre × acres = $',
            '3. Work it backward: does the answer give the start?',
            'Then have one other person check the key number',
          ],
        },
      },
      {
        check: {
          ask: 'You find a breakeven yield of 1,857 bushels an acre. What do your habits tell you?',
          replies: ['Report it: the math was done', 'It fails the estimate; look for a decimal slip, then work it backward', 'Round it to 2,000'],
          right: 1,
          why: 'Corn yields near 190; 1,857 is ten times too big. The estimate catches it, and working backward (1,857 × $4.20 is not $780) confirms the slip.',
        },
      },
      { say: 'Working backward is quick: 185.7 bushels × $4.20 = $780. It matches the cost, so the answer is right. Ten seconds of checking.' },
      { say: 'And keep a copy of your inputs beside the answer. When a price changes next month, you can redo the budget in a minute.' },
      { say: 'In a spreadsheet, the same habits apply. Label every column with its unit, and add a check cell that works one answer backward.' },
      {
        explain: {
          ask: 'Explain the difference between a breakeven price and a breakeven yield, and why a plan needs both.',
          look: ['cost', 'price', 'yield', 'cushion', 'divide'],
          model: 'The breakeven price is cost per acre divided by yield: the lowest price that covers costs. The breakeven yield is cost per acre divided by price: the fewest bushels that cover costs. Prices and yields both move, so a plan needs to know how close a normal year is to each.',
        },
      },
      { pause: PAUSE },
      { say: 'That’s practice done. In unit 3 we work as advisers do: a first farm visit, conservation programs, a lender, and the hazards of the work.' },
    ],
    recap: [
      'Breakeven yield = cost per acre ÷ price; breakeven price = cost per acre ÷ yield. Know how close a normal year is to each.',
      'Debt-to-asset = liabilities ÷ assets. A loan raises both sides; under about 30% is commonly counted strong.',
      'Estimate first, carry the units, work the answer backward, and say per acre or whole farm.',
    ],
    words: [
      { term: 'breakeven yield', means: 'the yield that just covers cost at a given price: cost per acre ÷ price' },
      { term: 'balance sheet', means: 'a list of what a business owns (assets) and owes (liabilities) on one date' },
      { term: 'liabilities', means: 'what a business owes: loans, unpaid bills' },
      { term: 'assets', means: 'what a business owns: land, animals, machines, cash, grain' },
      { term: 'cushion', means: 'how far a normal year sits above breakeven' },
      { term: 'sanity check', means: 'a quick estimate to see whether an answer is sensible' },
    ],
    homework: {
      deed: 'Find a breakeven for something you could sell or make',
      how: 'Pick something you could sell: baked goods, lawn mowing, eggs, a craft. List what one batch or one job costs you, with real prices. Work out the breakeven price for your batch and the breakeven number of sales at a price you choose. Check each answer by working it backward, and write both checks down.',
      link: 'https://www.extension.iastate.edu/agdm/',
    },
  },

  // ═════════════════════════════════════ Unit 3 · On the Job (lessons 9–12)

  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'agsc303-9',
    title: 'On the job: the first farm visit',
    minutes: 14,
    goals: [
      'Prepare for a farm visit with an intake call and the right maps',
      'Follow the steps of the NRCS conservation planning process',
      'Write a clear follow-up email after a visit',
    ],
    steps: [
      {
        say: 'Unit 3: on the job. Each lesson is a case like the ones on a real adviser’s desk. Today, the phone rings at the extension office.',
        board: {
          title: 'Lesson 9: The First Farm Visit',
          lines: [
            'The intake call',
            'Safety and biosecurity on the visit',
            'The NRCS planning process',
            'Notes, privacy and the follow-up email',
          ],
        },
      },
      { say: 'In my years as a county agent, most work started this way: a worried voice, a problem in the field, and “Can someone come and look?”' },
      {
        say: 'Here is the caller. A new case, made up for practice, but every piece of it is common.',
        board: {
          title: 'The Haddads (practice case)',
          lines: [
            'Maria and Sam Haddad, 60 acres, bought two years ago',
            '15 ac vegetables for a farmers market; 40 ac hay',
            'The call: a gully is cutting across the hay field',
            'It grows after every storm; it’s now knee-deep',
            'They are new to farming and want to do it right',
          ],
        },
      },
      {
        say: 'On the intake call, get the facts before you drive out.',
        board: {
          title: 'The intake call',
          lines: [
            'Who, where, and the best way to reach them',
            'What is the problem, and since when?',
            'What have they tried already?',
            'What do they want the land to do?',
            'Ask for maps, photos and any records',
          ],
        },
      },
      { say: 'Before the visit, pull the Web Soil Survey and an aerial photo. You arrive knowing the soils, the slopes and where water should run.' },
      {
        say: 'On the farm, you are a guest on someone’s workplace. A few rules keep everyone safe, and keep diseases from riding from farm to farm on your boots.',
        board: {
          title: 'On the visit',
          lines: [
            'Ask before entering a barn, pen or field',
            'Clean boots, or wear disposable covers, between farms',
            'Keep clear of running machines and chemicals',
            'Leave every gate as you found it',
          ],
        },
      },
      {
        check: {
          ask: 'You visit a dairy in the morning and the Haddads’ farm, which has a few goats, after lunch. What should you do between them?',
          replies: ['Nothing: you only touched the boots to the ground', 'Clean your boots or use fresh disposable covers', 'Visit the goats first next time, and skip cleaning'],
          right: 1,
          why: 'Mud and manure on boots and tires can carry animal diseases between farms. Cleaning boots, or fresh covers, between farms is a standard courtesy and a real safeguard.',
        },
      },
      {
        say: 'NRCS planners follow a nine-step conservation planning process in three phases. It’s the same shape we used for Bell Creek.',
        board: {
          title: 'NRCS planning process',
          lines: [
            'Understand: problems, objectives, inventory, analysis',
            'Solve: form alternatives, evaluate them',
            'The farmer decides (step 7)',
            'Act: put the plan in place, then evaluate it',
          ],
        },
      },
      { say: 'Notice who makes the decision in step 7: the farmer, not you. Your job is clear choices with honest numbers. The land is theirs.' },
      {
        lab: {
          title: 'Walking the Haddads’ hay field',
          at: 1,
          intro: 'Come to the farm map. Leilani sketched the Haddads’ hay field. Walk it with me, and look up the slope before you look at the gully.',
          steps: [
            {
              do: 'Follow the gully uphill',
              see: 'The gully starts at a culvert under the county road. The road ditch sends a whole slope’s rain through that pipe, straight into a low swale in the hay field.',
            },
            {
              do: 'Name the cause',
              ask: 'What is causing the gully?',
              replies: ['Concentrated water from the culvert running down a natural swale', 'The hay was cut too short', 'Moles under the field'],
              right: 0,
              why: 'Water gathered into one path has the force to cut soil. The swale is where it naturally runs, so that’s where the gully forms.',
            },
            {
              do: 'Choose a practice',
              ask: 'Which practice fits a swale that carries concentrated runoff?',
              replies: ['A grassed waterway, shaped and seeded to carry the water', 'A cover crop on the vegetable beds', 'More fertilizer on the hay'],
              right: 0,
              why: 'A grassed waterway is a broad, shaped channel kept in dense grass. It carries the water without cutting the soil. NRCS calls it practice 412.',
            },
            {
              do: 'Decide who designs it',
              see: 'Leilani says: “A waterway needs a survey and a design for the flow it carries. NRCS staff or a qualified engineer does that. You don’t guess the size.”',
            },
          ],
          record: 'In your own words: why look uphill of a gully before you choose a fix?',
          after: 'Fix the cause, not only the hole. The culvert also means a call to the county road department, who own it.',
        },
      },
      { say: 'Take notes as you go: what you saw, where, and what the family said. Photos with the place written beside them save arguments later.' },
      { say: 'Their information is private. USDA agencies are bound by law to protect a producer’s data, and a good adviser keeps the same rule by habit.' },
      {
        check: {
          ask: 'A neighbor asks you how much debt the Haddads have and what their yields are. What do you say?',
          replies: ['Give the numbers: neighbors share', 'Say that you keep each family’s information private', 'Hint at it without saying the numbers'],
          right: 1,
          why: 'Farm records are private business information. Share nothing without the family’s permission, and hints count as sharing.',
        },
      },
      { say: 'Within a day or two, send a follow-up email. It confirms what you saw and who does what next. Keep it short, plain and kind.' },
      {
        code: {
          title: 'The follow-up email to the Haddads',
          kind: 'write',
          prompt: 'Write a follow-up email to Maria and Sam Haddad (80 to 180 words): thank them, say what caused the gully, name the practice that may fix it, and give the next step with who does it and when.',
          starter: 'Hi, your field has a gully. Bye.',
          tests: [
            { name: 'Between 80 and 180 words', words: [80, 180] },
            { name: 'Greets them', uses: '^(Dear|Hi|Hello)', flags: 'i' },
            { name: 'Names the cause: the culvert', uses: 'culvert', flags: 'i' },
            { name: 'Names the practice', uses: 'waterway', flags: 'i' },
            { name: 'Gives a day or date for the next step', uses: 'Monday|Tuesday|Wednesday|Thursday|Friday|next week|by \\w+ \\d', flags: 'i' },
            { name: 'Three or more sentences', sentences: [3, null] },
          ],
          hints: [
            'Open with a thank-you, then one sentence on the cause: water from the road culvert runs down the swale.',
            'Name the fix in plain words: a grassed waterway, a broad grassy channel. Then the next step: you will ask NRCS to survey it, by a named day.',
          ],
          solution: 'Hi Maria and Sam,\n\nThank you for walking the hay field with me on Tuesday. The gully starts at the county road culvert, which sends a whole slope’s rain into the low swale in your field. The fix that usually works is a grassed waterway: a broad, shaped channel kept in thick grass that carries the water without cutting the soil. It needs a survey and a design, so I will ask the local NRCS office to visit and will call you by Friday with a date. Separately, you may want to tell the county road department about the culvert. Please call me with any questions.\n\nBest,\nKekoa',
          review: 'Warm and plain, the cause named, the practice explained in everyday words, and a next step with who and when.',
          after: 'They know what happened, what may fix it and what happens next. That is a good follow-up.',
        },
      },
      {
        note: {
          prompt: 'List the five questions you would ask on an intake call, in your own order.',
          example: 'Where is the farm? What is the problem? Since when? What have you tried? What do you want the land to do?',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: the Lindqvists apply for conservation money. Programs, practice standards, and what you may and may not promise.' },
    ],
    recap: [
      'An intake call gets the who, where, what, since when and what they want; pull soil maps and aerial photos before you go.',
      'On a farm: ask before entering, clean boots between farms, avoid machines and chemicals, leave gates as found.',
      'NRCS planning runs: understand the problem, form and evaluate alternatives, the farmer decides, then act and evaluate.',
      'Keep a family’s information private, and follow up within days with the cause, the options and the next step.',
    ],
    words: [
      { term: 'intake call', means: 'the first call with a new client to learn the problem before a visit' },
      { term: 'biosecurity', means: 'steps that keep diseases from spreading between animals and farms' },
      { term: 'gully', means: 'a channel cut into soil by concentrated running water, too deep to till across' },
      { term: 'grassed waterway', means: 'a broad, shaped channel kept in grass to carry runoff without erosion' },
      { term: 'culvert', means: 'a pipe that carries water under a road or lane' },
      { term: 'conservation planning process', means: 'NRCS’s nine steps from understanding a problem to checking a plan' },
    ],
    homework: {
      deed: 'Do an intake interview and send a follow-up note',
      how: 'Ask a family member or friend about a real problem with a yard, garden, farm or home project. Use your five intake questions and take notes. Then, within a day, send them a short follow-up message: what you heard, one option to look into, and a next step with a day. Keep the notes and the message. Offer ideas to look into, not professional advice.',
      link: 'https://www.nrcs.usda.gov/getting-assistance/conservation-technical-assistance',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'agsc303-10',
    title: 'On the job: conservation programs and standards',
    minutes: 14,
    goals: [
      'Say what EQIP, CSP and CRP each do',
      'Find the practice standard behind a conservation practice',
      'Estimate a cost-share contract without promising it',
    ],
    steps: [
      {
        say: 'Back to Bell Creek. Ruth calls: “You said there might be help paying for the Field B plan. Where do we start?” Today we answer her.',
        board: {
          title: 'Lesson 10: Programs and Standards',
          lines: [
            'Three conservation programs',
            'Practice standards and their codes',
            'What a contract might pay',
            'What an adviser may and may not promise',
          ],
        },
      },
      { say: 'Conservation programs come from the Farm Bill. The two agencies are NRCS, which plans and pays for practices, and FSA, which runs CRP.' },
      { say: 'The first stop is the county USDA Service Center, where NRCS and FSA usually share an office. Planning help from NRCS is free.' },
      {
        say: 'Three programs come up most.',
        board: {
          title: 'Three programs',
          lines: [
            'EQIP: pays part of the cost of new practices',
            'CSP: pays to keep and raise conservation already done',
            'CRP: rent for taking sensitive land out of crops',
            'All voluntary; all by application and contract',
          ],
        },
      },
      { say: 'EQIP is the Environmental Quality Incentives Program. A farmer applies, NRCS ranks the applications, and funded ones get a contract.' },
      { say: 'EQIP usually pays after the practice is installed and checked against the standard. The farm pays first, so cash flow matters.' },
      {
        check: {
          ask: 'The Lindqvists want help with their first cover crops and no-till on Field B. Which program fits best?',
          replies: ['EQIP, which helps pay for adopting new practices', 'CRP, which retires the field from crops', 'No program covers cover crops'],
          right: 0,
          why: 'EQIP is built for adopting new practices on working land. CRP takes land out of production for years, which is not what Field B needs.',
        },
      },
      {
        say: 'Every practice has a standard: a document that says what the practice is, where it fits and how it must be done. Each has a code number.',
        board: {
          title: 'Practice standards (NRCS codes)',
          lines: [
            '329 Residue and tillage management, no-till',
            '340 Cover crop    330 Contour farming',
            '412 Grassed waterway    590 Nutrient management',
            '390/391 Riparian herbaceous cover / forest buffer',
            'Find them in the Field Office Technical Guide',
          ],
        },
      },
      { say: 'The standards are national, with state versions. Use your state’s. In a plan, name each practice by its code, so everyone means the same thing.' },
      {
        lab: {
          title: 'The right practice in the right place',
          at: 2,
          intro: 'Come to the watershed model. Leilani set out little signs with practice codes. Place each where it belongs on Bell Creek’s tray.',
          steps: [
            {
              do: 'Place 329 and 340',
              see: 'You set no-till and cover crop on Field B itself: they protect the soil where the rain lands. Leilani nods: “In the field.”',
            },
            {
              do: 'Place 391 or 390',
              ask: 'Where does a riparian buffer belong?',
              replies: ['Along the creek bank, between the field and the water', 'In the middle of Field C', 'Around the farmhouse'],
              right: 0,
              why: '“Riparian” means beside a stream. A strip of grass or trees there catches soil and nutrients before they reach the water, and shades and steadies the bank.',
            },
            {
              do: 'Place 590',
              ask: 'Nutrient management belongs where?',
              replies: ['On every field that gets fertilizer or manure', 'Only on the creek', 'Only on the pasture'],
              right: 0,
              why: 'A nutrient management plan covers each field that receives nutrients. It’s the written version of the 4Rs from lesson 6.',
            },
            {
              do: 'Pour the rain',
              see: 'Field B sheds far less muddy water than in lesson 2, and the buffer catches most of what leaves. The cup at the outlet is nearly clear.',
            },
          ],
          record: 'Write the codes you placed and one sentence on what each does.',
          after: 'In the field, at its edge, and on paper. A good conservation plan uses all three.',
        },
      },
      {
        say: 'Now the money. Each state publishes a payment schedule with rates for each practice. These rates are made up, for practice only.',
        board: {
          title: 'An EQIP contract (practice rates)',
          lines: [
            'Cover crop (340): $55 an acre a year, 3 years',
            'No-till (329): $20 an acre a year, 3 years',
            'Field B: 90 acres',
            'Check your state’s real payment schedule',
          ],
        },
      },
      {
        solve: {
          title: 'What the contract might pay',
          prompt: 'Using the practice rates: cover crop $55 an acre a year and no-till $20 an acre a year, both on Field B’s 90 acres for 3 years. What is the total the contract might pay over the 3 years?',
          answer: 20250,
          tolerance: 1,
          unit: 'dollars',
          accept: ['$20,250'],
          hints: [
            'Per acre per year: 55 + 20.',
            '$75 an acre a year × 90 acres.',
            '$6,750 a year × 3 years.',
          ],
          solution: '$55 + $20 = $75 an acre a year. × 90 acres = $6,750 a year. × 3 years = $20,250, if the application is funded and the practices are installed to standard.',
          after: 'That is an estimate, not a promise. Funding depends on ranking, money available and the work passing inspection.',
        },
      },
      { say: 'This is where advisers get into trouble. Never tell a family “you’ll get this money.” Say “you may qualify; here is how it’s decided.”' },
      {
        check: {
          ask: 'Ben asks, “So we’re getting $20,250?” What is the honest reply?',
          replies: [
            '“Yes, it’s guaranteed.”',
            '“It’s an estimate if you’re funded. Applications are ranked, and pay follows the work.”',
            '“Probably more; they always pay extra.”',
          ],
          right: 1,
          why: 'Promising funds you don’t control can sink a family’s plan. Give the estimate, how decisions are made, and when payment comes.',
        },
      },
      { say: 'Also check the fine print with the family: how long the contract runs, what they must keep doing, and what happens if they stop.' },
      { say: 'Programs, rates and rules change with each Farm Bill and each year. Check the current details at the office every time, not from memory.' },
      {
        explain: {
          ask: 'In your own words: what is a practice standard, and why should a plan name practices by their standard?',
          look: ['standard', 'code', 'how', 'where', 'same'],
          model: 'A practice standard is NRCS’s written description of a conservation practice: what it is, where it fits and how it must be done. Naming a practice by its standard and code means the family, NRCS and any contractor agree on exactly what will be built and checked.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: a meeting at the bank. How a lender reads a farm, and whether the Lindqvists should buy a no-till drill or hire one.' },
    ],
    recap: [
      'EQIP helps pay to adopt new practices, CSP pays to maintain and raise conservation, and CRP rents sensitive land out of crops.',
      'Each practice has an NRCS standard and code (340 cover crop, 329 no-till, 412 grassed waterway, 590 nutrient management).',
      'Estimate a contract from your state’s payment schedule, and never promise it: applications are ranked and pay follows the finished work.',
    ],
    words: [
      { term: 'EQIP', means: 'Environmental Quality Incentives Program: NRCS help paying for new conservation practices' },
      { term: 'CSP', means: 'Conservation Stewardship Program: payments to maintain and raise existing conservation' },
      { term: 'CRP', means: 'Conservation Reserve Program: FSA rental payments for taking sensitive land out of crops' },
      { term: 'practice standard', means: 'NRCS’s written rules for what a conservation practice is and how it is done' },
      { term: 'payment schedule', means: 'a state’s list of program payment rates for each practice' },
      { term: 'riparian buffer', means: 'a strip of grass, shrubs or trees along a stream that protects the water' },
    ],
    homework: {
      deed: 'Read one real NRCS practice standard and summarize it',
      how: 'Find the NRCS conservation practice standards online (search “NRCS conservation practice standards”). Choose one: cover crop 340, grassed waterway 412 or another. Read its purposes and where it applies. Write a five-sentence summary in plain words a farmer would understand, and note one requirement that surprised you.',
      link: 'https://www.nrcs.usda.gov/resources/guides-and-instructions/conservation-practice-standards',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'agsc303-11',
    title: 'On the job: the lender’s review',
    minutes: 14,
    goals: [
      'Name the three financial statements a farm lender reads',
      'Work out working capital and the current ratio',
      'Compare owning a machine with hiring the work done',
    ],
    steps: [
      {
        say: 'Today’s case: Ben and Ruth have a meeting with their loan officer. Ben wants a $60,000 no-till drill. They ask you to help them prepare.',
        board: {
          title: 'Lesson 11: At the Lender’s Desk',
          lines: [
            'The three statements a lender reads',
            'Liquidity: can the farm pay its bills this year?',
            'Own the drill, or hire the work?',
            'Your part, and where it stops',
          ],
        },
      },
      {
        say: 'A farm lender reads three statements. Bring all three, accurate and up to date. A messy file costs trust before a word is said.',
        board: {
          title: 'Three statements',
          lines: [
            'Balance sheet: what the farm owns and owes, one date',
            'Income statement: a year’s revenue, costs and profit',
            'Cash flow plan: money in and out, month by month',
            'Plus tax returns, and the plan for the loan',
          ],
        },
      },
      { say: 'Lenders often sort current items from long-term ones. Current means turning into cash, or coming due, within twelve months.' },
      { say: 'Lenders also talk about the five Cs of credit: character, capacity, capital, collateral and conditions. Our statements answer most of them.' },
      {
        say: 'From that come two liquidity measures: can the farm pay what comes due this year, with room to spare?',
        board: {
          title: 'Liquidity (practice numbers)',
          lines: [
            'Current assets: cash, grain, calves to sell: $180,000',
            'Current liabilities: operating loan, bills due: $120,000',
            'Working capital = $180,000 − $120,000 = $60,000',
            'Current ratio = current assets ÷ current liabilities',
            'A common benchmark: 2.0+ strong, under 1.3 weak',
          ],
        },
      },
      {
        solve: {
          title: 'Bell Creek’s current ratio',
          prompt: 'Bell Creek has $180,000 of current assets and $120,000 of current liabilities. What is its current ratio? Give the decimal.',
          answer: 1.5,
          tolerance: 0.01,
          hints: [
            'Current ratio = current assets ÷ current liabilities.',
            '180,000 ÷ 120,000.',
            'It is between 1 and 2.',
          ],
          solution: '180,000 ÷ 120,000 = 1.5. The farm has $1.50 of current assets for every dollar due this year: in the middle band: workable, but not strong.',
        },
      },
      { say: 'Now the drill. Paying $60,000 cash would cut working capital to zero. That’s one reason a family borrows, or looks at hiring the work.' },
      { say: 'But first ask a plainer question. Does the farm need to own a drill at all? Many small farms hire this work from a neighbor.' },
      {
        say: 'Owning a machine costs money every year, even parked: it loses value, ties up money, needs repair, insurance and a shed. Those are fixed costs.',
        board: {
          title: 'Own or hire? (practice numbers)',
          lines: [
            'Owning: fixed costs $8,000 a year',
            'Plus running it: $6 an acre (fuel, labor, wear)',
            'Hiring a neighbor’s drill: $22 an acre',
            'Breakeven acres = fixed ÷ (hire rate − running cost)',
          ],
        },
      },
      {
        solve: {
          title: 'Breakeven acres for the drill',
          prompt: 'Owning the drill costs $8,000 a year in fixed costs plus $6 an acre to run. Hiring the work costs $22 an acre. At how many acres a year do owning and hiring cost the same?',
          answer: 500,
          tolerance: 1,
          unit: 'acres',
          hints: [
            'Each acre you do yourself saves $22 − $6 against hiring.',
            'That is $16 an acre.',
            '$8,000 ÷ $16.',
          ],
          solution: 'Each acre owned saves 22 − 6 = $16 against hiring. Fixed costs of $8,000 ÷ $16 = 500 acres. Bell Creek plants about 300, so hiring is cheaper on cost alone.',
          after: 'Under 500 acres, hiring wins on cost. But cost isn’t the only thing a farmer weighs.',
        },
      },
      { say: 'The other thing is timeliness. A hired drill comes when the neighbor is free. A week late can cost yield. Put that on the table too.' },
      {
        check: {
          ask: 'Bell Creek plants 300 acres, under the 500-acre breakeven. What is the fairest summary for Ben?',
          replies: [
            '“Buy it: new machines always pay.”',
            '“Hiring is cheaper on cost; owning buys timeliness. Can a neighbor come on time?”',
            '“Never borrow for machines.”',
          ],
          right: 1,
          why: 'Give the number and the trade-off it leaves out. Whether a hired drill arrives on time is a fact Ben can find out, and it may decide the question.',
        },
      },
      { say: 'If a commercial lender says no, FSA, a USDA agency, makes farm loans to family farms, with programs for beginning farmers. Worth knowing.' },
      { say: 'Now your lane. You help the family understand their numbers. You don’t sign, you don’t speak for the bank, and the decision is theirs.' },
      { say: 'Help them rehearse instead. If the loan officer asks why they want the drill, they should answer in their own words, with the numbers in hand.' },
      {
        check: {
          ask: 'The loan officer asks you, the adviser, to guarantee the farm will repay. What do you do?',
          replies: ['Agree, to help the family', 'Decline: you explain the plan and numbers, and the borrowers answer for the loan', 'Ask for a fee first'],
          right: 1,
          why: 'An adviser explains and prepares. Repayment is a matter between the borrowers and the lender. Promising it puts you in a role you can’t honestly fill.',
        },
      },
      {
        note: {
          prompt: 'Write the three statements a lender wants, and one question the lender is answering with each.',
          example: 'Balance sheet: is the farm solvent? Income statement: does it make a profit? Cash flow: can it pay each month?',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: the hard parts of the job. The hazards on a farm, the ethics of advice, and the final report you hand the family.' },
    ],
    recap: [
      'Lenders read the balance sheet, the income statement and a monthly cash flow plan, plus tax returns and the loan’s purpose.',
      'Working capital = current assets − current liabilities; current ratio = current assets ÷ current liabilities (2.0+ is commonly strong).',
      'Own or hire: breakeven acres = fixed costs ÷ (hire rate − running cost); then weigh timeliness. The family and lender decide; you explain.',
    ],
    words: [
      { term: 'income statement', means: 'a record of a year’s revenue, expenses and profit' },
      { term: 'cash flow plan', means: 'a month-by-month projection of money coming in and going out' },
      { term: 'working capital', means: 'current assets minus current liabilities: money to run the year' },
      { term: 'current ratio', means: 'current assets divided by current liabilities; a liquidity measure' },
      { term: 'custom hire', means: 'paying someone with their own machine to do field work' },
      { term: 'timeliness', means: 'doing field work at the right moment; delays can cost yield' },
    ],
    homework: {
      deed: 'Do an own-or-hire breakeven for a tool in your life',
      how: 'Choose a tool you could buy or rent or hire out: a lawn mower, a carpet cleaner, a pressure washer, a ride service against a car. Find a real price to buy, a guess at yearly upkeep, and a real price to rent or hire. Work out the breakeven number of uses a year, then write two non-money things that matter (time, storage, timeliness). Keep the page.',
      link: 'https://www.fsa.usda.gov/resources/programs/farm-loan-programs',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'agsc303-12',
    title: 'On the job: safety, ethics and the handoff',
    minutes: 14,
    goals: [
      'Spot the deadliest hazards a farm plan can create or touch',
      'Name the ethical lines of advising, and when to refer',
      'Write the handoff that ends a job well',
    ],
    steps: [
      {
        say: 'Last case lesson. Before you hand the Lindqvists their plan, two checks every good adviser makes: is it safe, and is my advice honest?',
        board: {
          title: 'Lesson 12: Safety, Ethics, Handoff',
          lines: [
            'The hazards that kill on farms',
            'A safety walk',
            'The ethics of advice, and when to refer',
            'The handoff',
          ],
        },
      },
      { say: 'Farming is one of the most dangerous jobs in the U.S. Any plan that adds a machine, a bin or a manure system adds a hazard. Name it.' },
      {
        say: 'The big hazards, and the standard safeguards.',
        board: {
          title: 'The deadliest hazards',
          lines: [
            'Tractor rollovers: a ROPS frame, and the seatbelt on',
            'PTO shafts: shields in place, never step over one',
            'Grain bins: never enter while grain flows',
            'Manure pits: deadly gases; no entry without training',
            'Children: keep them away from machines and work areas',
          ],
        },
      },
      { say: 'Tractor overturns are a leading cause of death on farms. A rollover protective structure with the seatbelt worn saves nearly every driver.' },
      { say: 'Flowing grain can bury an adult in seconds. Bin entry needs the equipment locked out, a harness and a lifeline, and someone watching outside.' },
      { say: 'Manure pits and storage can hold hydrogen sulfide, a gas that can kill in a few breaths. Never enter one, and never go in after someone who fell.' },
      { say: 'Call 911 instead. Many people who die in pits and bins went in to rescue someone else. Trained rescuers bring air and equipment.' },
      {
        check: {
          ask: 'Your plan adds a used tractor for pulling the no-till drill. Which safety point belongs in the plan?',
          replies: ['None: tractors are routine', 'It must have a ROPS frame and a seatbelt, worn every time', 'Paint it a bright color'],
          right: 1,
          why: 'Older tractors may lack a rollover protective structure. ROPS kits exist for many models. A ROPS with a seatbelt is the single best protection against the most common way farmers die.',
        },
      },
      {
        lab: {
          title: 'A safety walk round the farmyard',
          at: 0,
          intro: 'Come to the demonstration table. Leilani set up a model of Bell Creek’s farmyard. Walk it as a safety reviewer would.',
          steps: [
            {
              do: 'Look at the tractor by the shed',
              see: 'An older tractor with no rollover frame. A small seat for a child is bolted to its fender.',
            },
            {
              do: 'Judge the fender seat',
              ask: 'What is the right call on the child’s fender seat?',
              replies: ['Remove it: no extra riders on a tractor', 'Keep it, with a cushion', 'Fine if the child holds on'],
              right: 0,
              why: 'Extra riders falling from tractors are a well-known cause of child deaths on farms. The rule is one seat, one rider.',
            },
            {
              do: 'Look at the grain auger',
              see: 'The shield over the auger’s intake is missing, and the switch is by the bin door with no lock.',
            },
            {
              do: 'Decide what to write',
              ask: 'What goes in the plan about the auger?',
              replies: ['Replace the shield and add a lockout to the power switch', 'Nothing: it’s old', 'Tell the family to be careful'],
              right: 0,
              why: 'Fix the hazard itself. A shield and a lockout prevent the injury; “be careful” doesn’t. Name the fix and who does it.',
            },
          ],
          record: 'Write the three hazards you found and the fix for each.',
          after: 'Three findings, three fixes. Put them in the plan in plain words, not in small print.',
        },
      },
      {
        say: 'Now ethics. Advisers are trusted with money and land. A few lines are firm.',
        board: {
          title: 'The ethics of advice',
          lines: [
            'Disclose any interest: do you sell what you advise?',
            'Keep the family’s information private',
            'State assumptions; never bend a number',
            'Stay in your lane, and refer',
          ],
        },
      },
      { say: 'Disclosure matters because many people who advise farmers also sell seed, chemicals or machines. That can be fine, if it is said out loud.' },
      { say: 'Honesty includes bad news. If the plan’s first year costs money, say so first and plainly, before the good news, not after.' },
      {
        say: 'Know when to send the family to someone else. Some questions need a licensed professional.',
        board: {
          title: 'When to refer',
          lines: [
            'Structures, dams, waterways: an engineer or NRCS',
            'Leases, inheritance, contracts: an attorney',
            'Taxes: a tax professional',
            'Sick animals: a veterinarian',
            'Restricted-use pesticides: a certified applicator',
          ],
        },
      },
      {
        check: {
          ask: 'Ruth asks how to split the farm between her children in her will. What should you do?',
          replies: ['Draft the will for her', 'Say it’s a legal question and suggest an attorney who knows farm estates', 'Tell her what you would do'],
          right: 1,
          why: 'Wills and estates are legal work. You can say why planning early matters, then refer her to an attorney. Extension offices often run farm succession workshops too.',
        },
      },
      { say: 'Last, the handoff. A job ends well when the family has the plan, knows the first three steps, and knows who to call for each.' },
      {
        code: {
          title: 'The handoff note to the Lindqvists',
          kind: 'write',
          prompt: 'Write a handoff note (90 to 190 words) to Ruth and Ben: the plan in one sentence, the first three steps as a numbered list with who does each and when, the one safety fix to make first, and how to reach you.',
          starter: 'Here is your plan. Good luck.',
          tests: [
            { name: 'Between 90 and 190 words', words: [90, 190] },
            { name: 'A numbered list of three steps', count: '^\\s*\\d[.)]', min: 3, flags: 'm' },
            { name: 'Names a safety fix', uses: 'ROPS|shield|lockout|seatbelt|rollover', flags: 'i' },
            { name: 'Says who to contact', uses: 'call|email|phone|reach', flags: 'i' },
            { name: 'Names Field B', uses: 'Field B' },
          ],
          hints: [
            'Open with the plan in one sentence: no-till, a rye cover crop and contour farming on Field B, piloted on 30 acres.',
            'Then three numbered steps, each with a name and a month, and one line on the safety fix and how to reach you.',
          ],
          solution: 'Dear Ruth and Ben,\n\nYour plan in one sentence: protect Field B with no-till, a rye cover crop and contour farming, starting with a 30-acre pilot.\n\nYour first three steps:\n1. Ben calls the NRCS office this month to apply for EQIP before the ranking date.\n2. Ruth books a neighbor’s no-till drill for the pilot by March 1.\n3. Together, you test Field A’s soil and the manure in April, for the nutrient plan.\n\nOne safety fix comes before any of it: put the shield back on the grain auger and add a lockout to its switch. If you keep the older tractor, fit a ROPS frame and always wear the seatbelt.\n\nThe full plan and the numbers are attached. Call or email me anytime with questions, and I will check in after planting.\n\nKekoa',
          review: 'A one-sentence plan, three concrete numbered steps with owners and dates, the safety fix put first, and an open door.',
          after: 'A family can act on that tomorrow. That’s the test of a handoff.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why should an adviser disclose it if they sell products they recommend?',
          look: ['trust', 'interest', 'disclose', 'decide', 'honest'],
          model: 'If I earn money when the family buys what I recommend, my advice could be bent by that, even without meaning it. Saying so out loud lets the family weigh my advice fairly and decide with the full picture, and it keeps their trust.',
        },
      },
      { pause: PAUSE },
      { say: 'That ends the casework. In unit 4 you do it in real life: one plan for a real place you know, carried from start to finish.' },
    ],
    recap: [
      'Name the hazards a plan touches: tractor rollovers (ROPS and a seatbelt), PTO shafts, grain bins, manure pit gases, children near work.',
      'Fix hazards at the source: shields, lockouts, no extra riders. “Be careful” is not a safeguard.',
      'Disclose your interests, keep information private, never bend a number, and refer legal, engineering, tax and animal health questions.',
      'A good handoff gives the plan in one sentence, the first steps with owners and dates, and how to reach you.',
    ],
    words: [
      { term: 'ROPS', means: 'rollover protective structure: a frame that protects a tractor driver if it overturns' },
      { term: 'PTO', means: 'power take-off: a spinning shaft that drives implements from a tractor' },
      { term: 'lockout', means: 'locking a machine’s power off so it can’t start while someone works on it' },
      { term: 'engulfment', means: 'being buried in flowing grain, often fatal within minutes' },
      { term: 'conflict of interest', means: 'when an adviser could gain from the advice they give' },
      { term: 'handoff', means: 'the document and talk that pass a finished plan to the people who carry it out' },
    ],
    homework: {
      deed: 'Do a safety walk of a real workplace or home and write the fixes',
      how: 'Walk a garage, shed, kitchen, farmyard or workshop you are allowed in, as a safety reviewer. Don’t touch or test anything: just look. Write three hazards you see, the fix for each (a guard, a lock, a rule, moving something), and who should do it. Share it with the person responsible.',
      link: 'https://www.cdc.gov/niosh/agriculture/',
    },
  },

  // ═════════════════════════════════ Unit 4 · Your Project (lessons 13–16)

  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'agsc303-13',
    title: 'Your project: choose a place and plan the plan',
    minutes: 13,
    goals: [
      'Choose a real place and get the owner’s permission',
      'Write one main question and the data you need to answer it',
      'Set a schedule you can keep',
    ],
    steps: [
      {
        say: 'Unit 4 is yours. For four lessons you make one real plan for one real place, the way we did for Bell Creek. Today: plan the plan.',
        board: {
          title: 'Lesson 13: Plan Your Project',
          lines: [
            'Choose a real place, with permission',
            'One main question',
            'The data you need, and where it is',
            'A schedule you can keep',
          ],
        },
      },
      { say: 'The four lessons: plan it, do it, check and improve it, finish and show it. At the end you hand the owner a one-page plan and give a short talk.' },
      {
        say: 'First, the place. It must be real, and you must be able to visit it twice.',
        board: {
          title: 'Choosing the place',
          lines: [
            'A farm you know, or a family garden',
            'A school, church or community garden',
            'A backyard, a 4-H or FFA project, a small orchard',
            'You need the owner’s permission and access',
          ],
        },
      },
      { say: 'Small is not a lesser project. A backyard garden has soil, water, plants, money and people: the same systems as Bell Creek, at a smaller scale.' },
      { say: 'Ask permission in writing, even a text. Say what you will do (look, measure, ask questions, write a plan) and what you won’t: change anything.' },
      {
        say: 'Next, one main question. A plan that answers everything answers nothing, as we said in lesson 4.',
        board: {
          title: 'A good main question',
          lines: [
            'Too wide: “How can this farm be better?”',
            'Good: “How can this 600-sq-ft garden grow more',
            '  vegetables with less hand-watering?”',
            'Good: “Should the pasture be split into paddocks?”',
            'It names a place, a change and a measure',
          ],
        },
      },
      {
        check: {
          ask: 'Which is the best main question for your project?',
          replies: [
            '“What is wrong with agriculture?”',
            '“Would mulch and drip lines cut the watering time of Grandma’s 400-sq-ft garden?”',
            '“How do plants grow?”',
          ],
          right: 1,
          why: 'It names the place, the change and how you will measure it (watering time). The others are too wide for one plan to answer.',
        },
      },
      { say: 'Write the scope too: what’s in and what’s out. “The vegetable beds, not the lawn.” Scope keeps a project finishable.' },
      {
        say: 'Then the data list. You know it from unit 1.',
        board: {
          title: 'Your data list',
          lines: [
            'Soil: Web Soil Survey, or a home soil test kit',
            'Area: measured on the visit, or a map’s tool',
            'What grows now, and how well; costs and prices',
            'The owner’s goals, limits, time and budget',
            'Photos and a sketch map',
          ],
        },
      },
      { say: 'Pick the tool from this class that fits your question: soil loss, a nutrient rate, a feed or pasture budget, a partial budget, a breakeven.' },
      {
        check: {
          ask: 'The question is whether to add drip irrigation to a garden. Which tool from the class fits best?',
          replies: ['RUSLE soil loss', 'A partial budget of what drip adds, saves and costs', 'A hay bale count'],
          right: 1,
          why: 'Drip is a change, and a partial budget counts only what a change adds or removes. Its cost, the water and time saved, and any extra harvest go in the boxes.',
        },
      },
      { say: 'Now the time. Be honest and add a spare week: weather, a busy owner and slow replies happen to every project.' },
      {
        solve: {
          title: 'Hours for the project',
          prompt: 'Your plan: a site visit (40 min), the soil survey online (10 min), the owner interview (15 min), the numbers (30 min), writing the plan (25 min) and the talk (15 min). How many hours in all?',
          answer: 2.25,
          tolerance: 0.01,
          unit: 'hours',
          hints: [
            'Add the minutes first.',
            '40 + 10 + 15 + 30 + 25 + 15.',
            '135 minutes ÷ 60.',
          ],
          solution: '40 + 10 + 15 + 30 + 25 + 15 = 135 minutes. 135 ÷ 60 = 2.25 hours: about 45 minutes for each of the next three lessons’ homework.',
          after: 'Two and a quarter hours over three weeks. Doable, if it is on your calendar.',
        },
      },
      {
        code: {
          title: 'Write your project charter',
          kind: 'write',
          prompt: 'Write your project charter in 60 to 150 words: the place and its owner, that you have (or will ask) permission, your main question, what is out of scope, and your finish date.',
          starter: 'I will make a farm plan.',
          tests: [
            { name: 'Between 60 and 150 words', words: [60, 150] },
            { name: 'Names the kind of place', uses: 'garden|farm|yard|plot|field|pasture|orchard', flags: 'i' },
            { name: 'Mentions permission', uses: 'permission|agreed|said yes|okay', flags: 'i' },
            { name: 'Asks a question', uses: '\\?' },
            { name: 'Gives a finish date', uses: 'by |week|month|Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday', flags: 'i' },
          ],
          hints: [
            'Start with the place and the owner, and say they agreed (or when you will ask).',
            'Then the main question, written as a question, one line on scope, and a finish date.',
          ],
          solution: 'My project is my aunt Lisa’s vegetable garden behind her house, about 600 square feet in six raised beds. She gave me permission to visit twice, measure, take photos and ask questions. My main question is: would mulch and drip lines cut her watering time without lowering the harvest? The lawn and the fruit trees are out of scope. I will gather the data this week, finish the plan in three weeks, and present it to her by the end of the month.',
          review: 'A real place and owner, permission, one measurable question, a clear scope and a date.',
          after: 'That is a charter. Everything you do next answers to it.',
        },
      },
      {
        note: {
          prompt: 'Write the place you chose, the owner, and the day you will ask (or asked) for permission.',
          example: 'Aunt Lisa’s garden. Lisa. I’ll text her tonight and visit Saturday.',
        },
      },
      { say: 'Keep everything in one folder from today: notes, photos, numbers, drafts. That folder becomes your portfolio piece.' },
      { pause: PAUSE },
      { say: 'Your homework is the first step done in real life. Next time, the visit and the numbers.' },
    ],
    recap: [
      'Choose a real place you can visit twice, and get the owner’s permission in writing, saying what you will and won’t do.',
      'Write one main question that names the place, the change and a measure, and state what is out of scope.',
      'List the data and its sources, pick the class tool that fits, and schedule the hours with a spare week.',
    ],
    words: [
      { term: 'project charter', means: 'a short statement of a project’s place, question, scope, owner and finish date' },
      { term: 'scope', means: 'what a project covers and what it leaves out' },
      { term: 'main question', means: 'the one decision a plan is built to answer' },
      { term: 'stakeholder consent', means: 'the owner’s permission to study and plan their place' },
      { term: 'portfolio piece', means: 'a finished piece of work kept to show employers or schools' },
    ],
    homework: {
      deed: 'Choose your project place, get permission and write the charter',
      how: '1. Pick a real farm, garden, yard or plot you can visit twice. 2. Ask the owner for permission by text or email, saying what you will do and that you won’t change anything. 3. Write your charter: place, owner, main question, scope and finish date. 4. Make a project folder and save the charter and the owner’s yes in it.',
      link: 'https://websoilsurvey.nrcs.usda.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'agsc303-14',
    title: 'Your project: the visit and the numbers',
    minutes: 14,
    goals: [
      'Gather data online and on a site visit',
      'Measure an area by pacing and turn it into acres',
      'Build your snapshot and run one tool from the class',
    ],
    steps: [
      {
        say: 'Today you do the work. Most of it happens outside this room: online, on the site and with the owner. Let’s plan each part.',
        board: {
          title: 'Lesson 14: Do It',
          lines: [
            'Online first',
            'The site visit: walk, measure, photograph',
            'The owner interview',
            'The snapshot, and one tool run',
          ],
        },
      },
      {
        say: 'Start online, before the visit, so you arrive knowing what to look for.',
        board: {
          title: 'Online first',
          lines: [
            'Web Soil Survey: soil names, drainage, slope',
            'An aerial photo of the place',
            'Frost dates and rainfall from your state extension',
            'Prices from receipts, a store or a seed catalog',
          ],
        },
      },
      { say: 'For a small garden the soil map may show one soil type. That’s fine. Write it down, and look for what the yard itself tells you.' },
      {
        say: 'Then the visit. Walk the whole place before you measure anything.',
        board: {
          title: 'The visit',
          lines: [
            'Walk it all, then sketch a map with a north arrow',
            'Measure with a tape, or by pacing',
            'Photos, each captioned with where and what',
            'Water: where it runs, where it stands',
            'Stay off ladders and machines; touch no chemicals',
          ],
        },
      },
      { say: 'Pacing is a field skill. Count your steps over a known distance once, and you carry a measuring tape in your legs.' },
      {
        lab: {
          title: 'Pacing and the sketch map',
          at: 1,
          intro: 'Come to the farm map. Leilani laid a 100-foot tape on the floor beside it. Let’s calibrate your pace and draw a map.',
          steps: [
            {
              do: 'Walk the 100-foot tape, counting steps',
              ask: 'You take 40 steps over 100 feet. How long is one of your steps?',
              replies: ['2.5 feet', '4 feet', '0.4 feet'],
              right: 0,
              why: '100 feet ÷ 40 steps = 2.5 feet a step. Now any distance you pace is steps × 2.5.',
            },
            {
              do: 'Pace the length of a bed',
              ask: 'A garden bed takes 24 of your steps. How long is it?',
              replies: ['About 60 feet', 'About 24 feet', 'About 10 feet'],
              right: 0,
              why: '24 steps × 2.5 feet = 60 feet. Pace it twice and average, since steps vary.',
            },
            {
              do: 'Draw the north arrow first',
              see: 'Leilani says: “Always the arrow first. Sun, shade and slope only make sense when the reader knows which way is north.”',
            },
            {
              do: 'Mark the water',
              see: 'You draw an arrow where the downspout empties and a blue patch where puddles stand after rain. “That’s worth more than a page of soil data,” she says.',
            },
          ],
          record: 'Write your own step length once you’ve measured it at home.',
          after: 'A pace, a map, an arrow, the water. You can survey a small place with nothing else.',
        },
      },
      {
        say: 'Guides give rates per acre, or per 1,000 square feet. So turn your measured area into acres. An acre is 43,560 square feet.',
        board: {
          title: 'Area into acres',
          lines: [
            'Area in square feet = length × width',
            'Acres = square feet ÷ 43,560',
            'Per 1,000 sq ft = square feet ÷ 1,000',
            'Check: a football field is about 1.3 acres',
          ],
        },
      },
      {
        solve: {
          title: 'A garden in acres',
          prompt: 'You paced a community garden at 120 feet by 90 feet. How many acres is it? Answer to three decimals.',
          answer: 0.248,
          tolerance: 0.001,
          unit: 'acres',
          hints: [
            'Square feet first: 120 × 90.',
            '10,800 square feet.',
            '10,800 ÷ 43,560.',
          ],
          solution: '120 × 90 = 10,800 square feet. 10,800 ÷ 43,560 = 0.248 acres, about a quarter acre.',
          after: 'A quarter acre. A guide rate of 100 pounds an acre means about 25 pounds here.',
        },
      },
      { say: 'Next, interview the owner: their goals, limits, time, budget, and what they won’t change. Ruth’s “calmer spring” was the key to Bell Creek.' },
      { say: 'Ask open questions and then be quiet. “What would make this place easier for you?” gets more than “Do you want drip lines?”' },
      { say: 'Then build your snapshot: one page, the same headings as Bell Creek’s. Land and soil, what grows, people and time, money, goals, open questions.' },
      {
        check: {
          ask: 'The owner says the back bed “never does well.” How does that go in your snapshot?',
          replies: ['As a measured fact', 'As the owner’s observation, with a question to check (shade? water? soil?)', 'Leave it out: it’s only an opinion'],
          right: 1,
          why: 'It is real information, but not yet a measurement. Record it as what the owner saw, and add the questions that would explain it.',
        },
      },
      { say: 'Now run your one tool. Write the inputs, the formula, the answer and your backward check, the way you did in lesson 8.' },
      { say: 'If a number is missing, don’t stall. Use a reasonable figure, write where it came from, mark it “assumed,” and ask the owner later.' },
      {
        check: {
          ask: 'You don’t know the garden’s yearly tomato harvest. What should you do?',
          replies: ['Make up a number and say nothing', 'Use a reasonable figure from a guide, mark it assumed, and ask the owner', 'Stop the project'],
          right: 1,
          why: 'Plans always have gaps. A marked assumption with a source can be checked and fixed later. A hidden one can’t.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why walk and sketch the whole place before measuring any one part?',
          look: ['whole', 'water', 'map', 'north', 'see'],
          model: 'Walking it all first shows how the parts connect: where water runs, where shade falls and which way the slope goes. The sketch map with a north arrow then lets every measurement and photo be placed, and it shows problems no single number would.',
        },
      },
      { pause: PAUSE },
      { say: 'Your homework is the visit and the numbers, done in real life. Next time we check them, and make the plan better.' },
    ],
    recap: [
      'Look online first (soil survey, aerial photo, local climate, prices), then walk the whole place and sketch a map with a north arrow.',
      'Calibrate your pace over a known distance; acres = square feet ÷ 43,560.',
      'Interview the owner, build a one-page snapshot, run one tool from the class, and mark every assumption with its source.',
    ],
    words: [
      { term: 'pacing', means: 'measuring distance by counting steps of a known length' },
      { term: 'sketch map', means: 'a hand-drawn plan of a place with a north arrow and the key features' },
      { term: 'area of interest', means: 'the outline you draw in the Web Soil Survey to get a soil report' },
      { term: 'square foot', means: 'a square one foot on each side; 43,560 make an acre' },
      { term: 'observation', means: 'something seen or reported but not measured' },
    ],
    homework: {
      deed: 'Visit your project site, measure it and build the snapshot',
      how: 'About 45 minutes. 1. Run the Web Soil Survey for the place and save the soil report (10 min). 2. Visit with the owner’s okay: walk it all, sketch a map with a north arrow, pace the areas and take captioned photos. 3. Ask the owner your interview questions while you are there: goals, limits, time and budget. 4. That evening, fill in the one-page snapshot from your notes. Stay off ladders and machines.',
      link: 'https://websoilsurvey.nrcs.usda.gov/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'agsc303-15',
    title: 'Your project: check it and make it better',
    minutes: 14,
    goals: [
      'Check your numbers and test them against a bad case',
      'Get a review from the owner and an expert',
      'Use feedback to improve the plan, and keep a record of changes',
    ],
    steps: [
      {
        say: 'You have a draft: a snapshot, a tool run, a recommendation. Today we make it trustworthy. A first draft is never the plan.',
        board: {
          title: 'Lesson 15: Check and Improve',
          lines: [
            'Check the numbers',
            'Test a bad case',
            'Get a review',
            'Improve, and log what changed',
          ],
        },
      },
      {
        say: 'First, the three habits from lesson 8. Did you estimate first? Do the units carry through? Does the answer, worked backward, give the start?',
        board: {
          title: 'Check every number',
          lines: [
            'Estimate first: is the answer sensible?',
            'Units carried: per bed, per acre, per year?',
            'Worked backward: does it give the start?',
            'Sourced: a receipt, a map, a measure, or “assumed”',
          ],
        },
      },
      { say: 'Watch for the classic slip: a cost paid once mixed with costs paid every year. Spread a one-time cost over its useful life.' },
      { say: 'Then check the facts against your sources. Every number in the plan should point to a receipt, a map, a measurement or a marked assumption.' },
      {
        say: 'Next, put your change in a partial budget, as we did for Field B. Here’s a garden example to work with.',
        board: {
          title: 'Drip lines for a garden (practice)',
          lines: [
            'Added returns: 400 lb more tomatoes × $3.00 = $1,200',
            'Costs saved: water $60 + hand-watering time $90',
            'Added costs: drip parts, timer, upkeep: $650 a year',
            'Returns lost: none',
            'Net change: $1,350 − $650 = +$700 a year',
          ],
        },
      },
      { say: 'Now the bad case. What if tomatoes sell for 15 percent less? Change one number, leave the rest, and see how the result moves.' },
      {
        solve: {
          title: 'The drip plan at a lower price',
          prompt: 'Drip adds 400 lb of tomatoes, saves $60 of water and $90 of time, and costs $650 a year. If the tomato price falls 15% from $3.00 a pound, what is the new net change per year?',
          answer: 520,
          tolerance: 1,
          unit: 'dollars a year',
          accept: ['$520', '+520', '+$520'],
          hints: [
            'New price: 3.00 × 0.85.',
            '$2.55 × 400 lb = $1,020 of added returns.',
            '1,020 + 150 − 650.',
          ],
          solution: 'Price: 3.00 × 0.85 = $2.55. Added returns: 400 × 2.55 = $1,020. Up: 1,020 + 60 + 90 = $1,170. Net: 1,170 − 650 = +$520 a year. Still positive.',
          after: 'It survives the bad case. Now test the harvest: what if it’s only 200 pounds more?',
        },
      },
      {
        say: 'Then list the risks, the way we did for Bell Creek, and one safeguard for each.',
        board: {
          title: 'Risks in your plan',
          lines: [
            'Production: weather, pests, a bad season',
            'Price: what you buy or sell costs more or less',
            'People and time: the owner busy, help not found',
            'Safety: anything the plan adds that could hurt someone',
          ],
        },
      },
      {
        check: {
          ask: 'Your plan works at today’s prices but loses money if the harvest is half what you assumed. What should you do?',
          replies: ['Hide the harvest test', 'Say so, and suggest a small trial first, such as two beds', 'Raise the assumed harvest until it works'],
          right: 1,
          why: 'Report the weak point and lower the risk with a pilot, as at Bell Creek. Changing an assumption to get a nicer answer is bending a number.',
        },
      },
      { say: 'Now a review. Show the draft to the owner first: are the facts right, and do they want this? Then, if you can, ask one expert.' },
      { say: 'Your county extension office answers questions for free. Many run a Master Gardener help line. For farm conservation, the local NRCS office.' },
      {
        lab: {
          title: 'The draft review',
          at: 0,
          intro: 'Come to the demonstration table. Leilani will review a student’s draft the way an extension agent would. Watch what she marks.',
          steps: [
            {
              do: 'Hand her the draft',
              see: 'She reads the summary first and nods. Then she circles a harvest figure: “Where did 400 pounds come from?” The draft doesn’t say.',
            },
            {
              do: 'Read her second mark',
              see: 'Next to “$650” she writes: “a year, or once?” The parts are bought once and last a few years, but the draft mixes the two.',
            },
            {
              do: 'Choose the first fix',
              ask: 'Which should the student fix first?',
              replies: ['Add the source of the 400-pound figure and mark it assumed if needed', 'Change the font', 'Delete the risk section'],
              right: 0,
              why: 'The main number in the plan needs a source. Without it, the reader can’t trust the result, however neat the math.',
            },
            {
              do: 'Thank her',
              see: 'She smiles: “Every plan I ever wrote came back with circles. That’s the review working, not you failing.”',
            },
          ],
          record: 'Write down the two marks she made and how you would answer each.',
          after: 'A review finds what you can’t see in your own work. Ask for one on everything that matters.',
        },
      },
      { say: 'Feedback is data. Write each comment down, then what you changed, or why you didn’t. That record shows how the plan got better.' },
      {
        check: {
          ask: 'The owner says, “I don’t want plastic drip lines in my garden.” What is the right response?',
          replies: ['Insist: the numbers say drip', 'Take it as a constraint and look at another option, such as mulch or soaker hoses', 'Drop the whole project'],
          right: 1,
          why: 'The owner’s limits are data, as Ruth’s “calmer spring” was. Find the best plan inside them, and say what it costs or gains against the first idea.',
        },
      },
      { say: 'Last, cut. Anything that doesn’t help answer the main question comes out. A shorter plan is read; a long one is filed.' },
      {
        note: {
          prompt: 'Write your change log: each piece of feedback, and what you changed because of it.',
          example: 'Owner: no plastic. → Switched to mulch and soaker hoses. Leilani: source the harvest. → Added the seed catalog figure, marked assumed.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: the last lesson. The one-page plan, the talk, and how to put this project on a résumé.' },
    ],
    recap: [
      'Check your numbers with the three habits, and point every figure to a source or mark it assumed.',
      'Test a bad case (a 15% price drop, half the harvest) and name one safeguard for each risk, such as a small trial.',
      'Get the owner’s review and one expert’s, treat their limits as data, keep a change log and cut what doesn’t serve the question.',
    ],
    words: [
      { term: 'draft', means: 'an early version of a plan, written to be reviewed and improved' },
      { term: 'peer review', means: 'having someone else check your work before it is final' },
      { term: 'change log', means: 'a list of changes made to a plan and the reason for each' },
      { term: 'bad case', means: 'a test of the plan with worse prices or yields than expected' },
      { term: 'Master Gardener', means: 'a trained extension volunteer who answers home garden questions' },
    ],
    homework: {
      deed: 'Test your plan, get a review and log the changes',
      how: 'About 45 minutes. 1. Run your one tool from the class on your snapshot’s numbers. 2. Check each number with the three habits and note its source. 3. Run it again with one number 15% worse. 4. Show the draft to the owner (a call or a photo of the page is fine) and, if you like, send your county extension office one question about it. 5. Write a change log and revise the plan.',
      link: 'https://www.nifa.usda.gov/about-nifa/how-we-work/extension/cooperative-extension-system',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'agsc303-16',
    title: 'Your project: finish it and show it',
    minutes: 14,
    goals: [
      'Finish a one-page plan and present it in five minutes',
      'Describe the project on a résumé and in an interview',
      'Choose what to learn next',
    ],
    steps: [
      {
        say: 'Last lesson of the class. Today your project is finished, shown to the owner, and turned into something you can take to an interview.',
        board: {
          title: 'Lesson 16: Finish and Show',
          lines: [
            'The one-page plan',
            'The five-minute talk',
            'Your résumé and portfolio',
            'What to learn next',
          ],
        },
      },
      {
        say: 'The one page has a fixed order. A reader should know your answer after the first paragraph.',
        board: {
          title: 'The one-page plan',
          lines: [
            'Title, place, owner, date',
            'Summary: problem, recommendation, cost, risk',
            'Snapshot and the key numbers',
            'First steps: who does what, by when',
            'Safety notes, assumptions and sources',
          ],
        },
      },
      { say: 'Use the summary paragraph from lesson 4. Many readers read only that paragraph, so it must stand alone.' },
      {
        say: 'Then the talk. Five minutes, with the owner, maybe the family. The shape from lesson 4, shorter.',
        board: {
          title: 'The five-minute talk',
          lines: [
            'Answer first: what you recommend',
            'One picture: your sketch map or a photo',
            'Two numbers the listener can hold',
            'The risk and the safeguard',
            'The first step, then questions',
          ],
        },
      },
      { say: 'Practice it aloud twice, with a timer. Most people run long the first time. Cut until it fits.' },
      {
        check: {
          ask: 'Which is the best first sentence for your talk?',
          replies: [
            '“So, I looked at a lot of things about your garden.”',
            '“I recommend mulch and soaker hoses: about two hours less watering a week.”',
            '“Gardens have a long history.”',
          ],
          right: 1,
          why: 'It gives the recommendation and its main benefit with a number, in one breath. Everything after supports it.',
        },
      },
      { say: 'After the talk, ask the owner what they plan to do, and offer to check back in a month. That’s step 9 of the planning process: evaluate.' },
      { say: 'Now, your résumé. This was real work: a site study, analysis and a plan for a real client. Name it like work, and be honest about its size.' },
      {
        say: 'A strong résumé line has an action verb, what you did, its scale and its result.',
        board: {
          title: 'On a résumé',
          lines: [
            'Agricultural Systems Capstone project',
            '• Surveyed a 600-sq-ft garden: soils, water, sketch map',
            '• Built a partial budget and a 15% downside test',
            '• Presented a one-page plan the owner adopted',
            'Verbs: surveyed, analyzed, built, presented',
          ],
        },
      },
      {
        code: {
          title: 'Write your résumé entry',
          kind: 'write',
          prompt: 'Write a résumé entry for your project: a title line, then three bullet lines (each starting with “-” or “•”), each with an action verb and at least one number. 25 to 80 words.',
          starter: 'Did a project about a garden.',
          tests: [
            { name: 'Between 25 and 80 words', words: [25, 80] },
            { name: 'Three bullet lines', count: '^\\s*[-•]', min: 3, flags: 'm' },
            { name: 'Has numbers', count: '\\d+', min: 3 },
            { name: 'Uses action verbs', uses: 'surveyed|analyzed|built|measured|presented|designed|planned|interviewed|calculated|mapped', flags: 'i' },
          ],
          hints: [
            'Title line first: “Agricultural Systems Capstone: garden water plan.”',
            'Then three bullets: what you measured (with its size), what you analyzed (with a number) and what you presented (with a result).',
          ],
          solution: 'Agricultural Systems Capstone: garden water plan\n- Surveyed a 600-sq-ft, six-bed garden: soil report, sketch map and 40 captioned photos\n- Built a partial budget for mulch and soaker hoses, with a 15% downside test\n- Presented a one-page plan to the owner, who adopted it; estimated savings 2 hours of watering a week',
          review: 'Three bullets, each led by a strong verb, with real numbers and a result, and no claim bigger than the project was.',
          after: 'That reads like work, because it was. Keep the plan in your portfolio beside it.',
        },
      },
      { say: 'For a portfolio, keep the one-page plan, the sketch map and a few photos. Ask the owner before sharing, and remove private details.' },
      {
        say: 'In an interview, tell it as a story with four parts, called STAR.',
        board: {
          title: 'STAR, for interviews',
          lines: [
            'Situation: the place and its problem',
            'Task: your main question',
            'Action: what you measured, built and tested',
            'Result: the plan, and what the owner did',
          ],
        },
      },
      {
        check: {
          ask: 'An interviewer asks about a time you solved a problem. Which part of STAR should get the most time?',
          replies: ['The Situation, in full detail', 'The Action: what you did and how you decided', 'Your favorite crop'],
          right: 1,
          why: 'Interviewers want to see how you work. Set the scene in a sentence or two, then spend your time on what you did, and finish with the result.',
        },
      },
      { say: 'What next? Farm advisers often earn the Certified Crop Adviser credential, from the American Society of Agronomy: exams plus years of experience.' },
      { say: 'For experience, look at internships with NRCS, extension and your local soil and water conservation district, or volunteer as a Master Gardener.' },
      {
        explain: {
          ask: 'Tell your project as a STAR story in four or five sentences, the way you would in an interview.',
          look: ['situation', 'question', 'measured', 'budget', 'result'],
          model: 'My aunt’s garden took hours of hand-watering a week. My question was whether mulch and soaker hoses could cut that without losing harvest. I mapped and measured the beds, checked the soil survey, and built a partial budget with a 15% downside test. I presented a one-page plan, and she put it in that spring.',
        },
      },
      { pause: PAUSE },
      { say: 'That’s the capstone, and the whole program. You can look at a real place, plan it, price it, check it and show it. Go do it for someone.' },
    ],
    recap: [
      'A one-page plan leads with a summary that stands alone, then the numbers, first steps with owners and dates, safety and sources.',
      'A five-minute talk gives the answer first, one picture, two numbers, the risk, the first step, then questions.',
      'Name the project honestly on a résumé with verbs, numbers and a result; tell it in interviews as STAR.',
      'Next: the Certified Crop Adviser credential, internships with NRCS, extension or conservation districts, and volunteer work.',
    ],
    words: [
      { term: 'STAR', means: 'Situation, Task, Action, Result: a way to tell a work story in an interview' },
      { term: 'portfolio', means: 'a collection of finished work you can show employers' },
      { term: 'Certified Crop Adviser', means: 'a professional credential for crop advisers, from the American Society of Agronomy' },
      { term: 'conservation district', means: 'a local government unit that helps landowners conserve soil and water' },
      { term: 'action verb', means: 'a verb that names what you did, such as surveyed, built or presented' },
    ],
    homework: {
      deed: 'Finish your one-page plan and present it to the owner',
      how: 'About 45 minutes. 1. Finish the one-page plan in the order from the lesson. 2. Practice the five-minute talk aloud once with a timer. 3. Present it to the owner and write down their questions and what they plan to do. 4. Write your three-line résumé entry and save the plan, map and photos in your portfolio folder (private details removed). 5. Set a reminder to check back in a month.',
      link: 'https://www.certifiedcropadviser.org/',
    },
  },
];

export const EXAM = [
  {
    ask: 'Before advising a farm, which is the BEST first step?',
    replies: [
      'Gather soil, yield and money data, and learn the family’s goals and limits',
      'Choose a recommendation',
      'Buy new equipment',
      'Write the presentation',
    ],
    right: 0,
    why: 'A recommendation comes last. First learn the land, the records and what the family wants and can bear.',
  },
  {
    ask: 'Two fields: 40 acres yielding 150 bu/acre and 160 acres yielding 200 bu/acre. The weighted average yield is…',
    replies: [
      '175 bu/acre',
      '190 bu/acre',
      '180 bu/acre',
      '200 bu/acre',
    ],
    right: 1,
    why: '40 × 150 = 6,000 and 160 × 200 = 32,000. Total 38,000 bu on 200 acres: 190. The plain mean (175) ignores field size.',
  },
  {
    ask: 'A field’s estimated soil loss is 12 tons an acre a year, and its T is 4. Which change cuts the loss to about T?',
    replies: [
      'Raising K',
      'Lengthening the slope',
      'Lower C from 0.30 to 0.10 (tillage to no-till)',
      'Planting the same crop every year',
    ],
    right: 2,
    why: 'Lowering C to a third of its value cuts 12 to 4. K and slope length are hard to change, and they would raise the loss.',
  },
  {
    ask: 'R 100, K 0.40, LS 1.0, C 0.20, P 1.0. Estimated soil loss in tons per acre per year is…',
    replies: [
      '4',
      '40',
      '0.8',
      '8',
    ],
    right: 3,
    why: '100 × 0.40 = 40; × 1.0 = 40; × 0.20 = 8; × 1.0 = 8 tons an acre a year.',
  },
  {
    ask: 'Why does soybean-corn rotation reduce the nitrogen fertilizer a farm must buy?',
    replies: [
      'Corn fixes nitrogen',
      'Soil makes more nitrogen when it is dry',
      'Soybeans fix nitrogen from the air and leave some for the next crop',
      'It doesn’t reduce it',
    ],
    right: 2,
    why: 'Bacteria in soybean roots fix nitrogen, and some remains for the corn that follows.',
  },
  {
    ask: '20 cows eat 30 lb of dry matter a day for 100 days. A bale holds 900 lb of usable dry matter. How many bales are needed?',
    replies: [
      '67',
      '60',
      '100',
      '75',
    ],
    right: 0,
    why: '20 × 30 × 100 = 60,000 lb. 60,000 ÷ 900 = 66.7, so about 67 bales.',
  },
  {
    ask: 'In a partial budget, which belongs in the “costs saved” box?',
    replies: [
      'Cover crop seed',
      'A yield loss',
      'A cost-share payment',
      'Lower tillage fuel and labor after switching to no-till',
    ],
    right: 3,
    why: 'Costs saved are costs the farm no longer pays because of the change. Seed is an added cost; yield loss is a return lost; cost-share is an added return.',
  },
  {
    ask: 'Total cost is $600 an acre and yield is 150 bu. The breakeven price is…',
    replies: [
      '$3.00',
      '$4.00',
      '$5.00',
      '$90',
    ],
    right: 1,
    why: '$600 ÷ 150 bu = $4.00 a bushel: the price at which revenue just covers cost.',
  },
  {
    ask: 'A lender asks what happens if prices fall. The best answer is…',
    replies: [
      'A tested number from a sensitivity check, and a safeguard such as a pilot and a reserve',
      'Prices never fall that far',
      'I will answer later',
      'Don’t worry about it',
    ],
    right: 0,
    why: 'Showing that you tested the risk, with a number and a safeguard, builds trust. Promises you cannot keep destroy it.',
  },
  {
    ask: 'Option X costs $3,000 and gains $1,000 a year. Option Y costs $5,000 and gains $2,500 a year. Which has the shorter payback?',
    replies: [
      'X, at 3 years',
      'Y, at 2.5 years',
      'Y, at 2 years',
      'They are equal',
    ],
    right: 2,
    why: 'X: 3,000 ÷ 1,000 = 3 years. Y: 5,000 ÷ 2,500 = 2 years. Y repays its cost sooner.',
  },
  {
    ask: 'Five years of corn yields: 150, 170, 90, 180 and 160 bu/acre. What is the Olympic average?',
    replies: [
      '150 bu/acre',
      '160 bu/acre',
      '170 bu/acre',
      '175 bu/acre',
    ],
    right: 1,
    why: 'Drop the highest (180) and the lowest (90). The middle three, 150, 170 and 160, average 480 ÷ 3 = 160.',
  },
  {
    ask: 'A field needs 120 lb of fertilizer nitrogen an acre. Urea is 46-0-0. About how many pounds of urea an acre?',
    replies: [
      '55 lb',
      '120 lb',
      '166 lb',
      '261 lb',
    ],
    right: 3,
    why: 'Pounds of product = pounds of nutrient ÷ its fraction: 120 ÷ 0.46 = 260.9, about 261 lb of urea.',
  },
  {
    ask: 'Manure is spread at a rate that meets all of a corn crop’s nitrogen. What is the usual problem?',
    replies: [
      'Far more phosphorus than the crop needs builds up and can run off to water',
      'Too little phosphorus for the crop',
      'The corn gets no nitrogen at all',
      'There is no problem with that rate',
    ],
    right: 0,
    why: 'Manure has roughly as much phosphorus as nitrogen, but corn needs much more nitrogen. Meeting the N overloads the P, so plans often spread for P and add N as fertilizer.',
  },
  {
    ask: 'A pasture holds 100,000 lb of usable dry matter. Twenty-five cow-calf pairs each eat 32 lb a day. How many grazing days is that?',
    replies: [
      '80 days',
      '100 days',
      '125 days',
      '250 days',
    ],
    right: 2,
    why: 'Demand: 25 × 32 = 800 lb a day. 100,000 ÷ 800 = 125 days.',
  },
  {
    ask: 'A crop costs $720 an acre to grow and sells for $4.00 a bushel. What is its breakeven yield?',
    replies: [
      '160 bu/acre',
      '172 bu/acre',
      '2,880 bu/acre',
      '180 bu/acre',
    ],
    right: 3,
    why: 'Breakeven yield = cost per acre ÷ price: 720 ÷ 4.00 = 180 bushels an acre.',
  },
  {
    ask: 'A farm has $200,000 of current assets and $160,000 of current liabilities. What is its current ratio?',
    replies: [
      '0.8',
      '1.25',
      '$40,000',
      '1.6',
    ],
    right: 1,
    why: 'Current ratio = current assets ÷ current liabilities = 200,000 ÷ 160,000 = 1.25. (The $40,000 is working capital.)',
  },
  {
    ask: 'A family asks whether their EQIP application will pay $20,000. What is the honest answer?',
    replies: [
      'Yes, it is guaranteed once they apply',
      'No program ever pays for conservation',
      'It is an estimate if funded: applications are ranked, and payment follows work done to standard',
      'They should promise NRCS a bigger project',
    ],
    right: 2,
    why: 'EQIP applications are ranked against available money, and payments usually follow the practice installed to its standard. Give the estimate and how it is decided, never a promise.',
  },
  {
    ask: 'A worker collapses in a manure storage pit. What should a person at the edge do?',
    replies: [
      'Call 911 and stay out; trained rescuers bring air and equipment',
      'Climb in at once to pull them out',
      'Wait and see if they wake up',
      'Pour water into the pit',
    ],
    right: 0,
    why: 'Pits can hold gases such as hydrogen sulfide that kill in a few breaths. Many who die went in to rescue someone. Call 911 and keep others out.',
  },
  {
    ask: 'An adviser who sells seed recommends a seed variety to a farm family. What should the adviser do?',
    replies: [
      'Say nothing about selling it',
      'Refuse ever to recommend seed',
      'Raise the price to cover the advice',
      'Disclose that they sell it, so the family can weigh the advice',
    ],
    right: 3,
    why: 'A possible conflict of interest is not always wrong, but it must be said out loud. Disclosure lets the family decide with the full picture.',
  },
  {
    ask: 'Which is the best main question for a one-semester farm or garden plan?',
    replies: [
      'How can agriculture be improved?',
      'What is soil?',
      'Would mulch and soaker hoses cut watering time in this 600-sq-ft garden without lowering the harvest?',
      'Everything about the farm, all at once',
    ],
    right: 2,
    why: 'A good question names the place, the change and a measure, so one plan can answer it. The others are too wide or are not decisions.',
  },
];
