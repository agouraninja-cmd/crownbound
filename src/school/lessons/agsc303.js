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
];
