// UP 101 — Intro to Urban Planning & Zoning. Professor Linus Hoekstra, the Model City
// (the Sawtooth Studios, Keystone). How cities grow and what planners do, the
// comprehensive plan, reading the zoning map and code, and how a project gets
// approved or stopped. Its stations: 0 the demonstration table, 1 the model city
// (wood blocks to rearrange), 2 the map table (stacked map layers; Marco, the
// city planner). Delphine, the neighborhood advocate, stands near the model city.
// The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'up101-1',
    title: 'How cities grow, and what planners do',
    minutes: 12,
    goals: [
      'Explain how the way people travel shapes the form of a city',
      'Say what a planner does, and who makes the final decision',
      'Work out a density in people per acre',
    ],
    steps: [
      {
        say: 'Welcome to the Model City. I’m Professor Hoekstra. I planned cities for years. Today: why cities look the way they do.',
        board: {
          title: 'UP 101 · Lesson 1: How cities grow',
          lines: [
            'Why cities start where they do',
            'How getting around changes a city’s shape',
            'What planners do, and what they do not',
            'Today’s number: density',
          ],
        },
      },
      { say: 'Cities begin where people can trade: a river crossing, a harbor, a crossroads. Close together, you can reach more people, jobs and shops.' },
      {
        say: 'Then the way people move reshapes the place. Walking cities are compact. Streetcars stretched them into lines. Cars let them spread every which way.',
        board: {
          title: 'Four ways a city stretches',
          lines: [
            'Walking city: dense, mixed, a mile or two across',
            'Streetcar city (late 1800s): growth along the tracks',
            'Car city (1920s on): wide roads, big lots, long trips',
            'After 1945: highways and suburbs; many downtowns emptied',
          ],
        },
      },
      { say: 'Cities also got crowded and dirty. In the early 1900s, rules to separate factories from homes began to appear. That is where zoning comes from.' },
      { say: 'New York passed its first citywide zoning rules in 1916. In 1926 the Supreme Court upheld the idea, in a case from Euclid, Ohio.' },
      {
        check: {
          ask: 'A town built before cars has narrow streets, shops on every corner and homes close together. What best explains that?',
          replies: [
            'People got around on foot, so everything had to be close',
            'Planners in that era liked small lots',
            'Zoning laws required shops on corners',
            'Land was more expensive than it is now',
          ],
          right: 0,
          why: 'When the main way to travel is your own feet, a city has to be compact. The form follows the speed of the fastest common way to get around.',
        },
      },
      {
        say: 'So what does a planner do? Not design buildings. A planner writes the plans, applies the rules and advises the people who vote.',
        board: {
          title: 'What planners do',
          lines: [
            'Long-range: write the comprehensive plan',
            'Current: check projects against the zoning code',
            'Special: transportation, housing, parks, climate',
            'Always: advise. Elected or appointed boards decide.',
          ],
        },
      },
      { say: 'Marco, the planner at the map table, puts it plainly: “I advise; the commission decides.” A planner’s power is in knowing the rules and the facts.' },
      {
        check: {
          ask: 'A planner’s report recommends denying a project. The city council approves it anyway. What happened?',
          replies: [
            'The planner broke the law',
            'Normal: the planner advised and the council decided',
            'The report is thrown out and redone',
            'The planner has to resign',
          ],
          right: 1,
          why: 'Planners advise. The council has the legal power to decide, and it can differ from staff. Staff reports still matter, because they set out the facts and the code.',
        },
      },
      { say: 'The maps we draw are never neutral. Look at the redlining map on the wall. In the 1930s a federal agency colored some neighborhoods red as “risky.”' },
      { say: 'Loans dried up inside the red lines, often where Black or immigrant families lived. Outlawed in 1968, its effects linger.' },
      {
        say: 'Now a number planners use all day: density. How much is there on how much land?',
        board: {
          title: 'Density',
          lines: [
            'density = people ÷ land area',
            '1 square mile = 640 acres',
            'Homes per acre: dwelling units per acre (DU/acre)',
            'Gross density: all land. Net density: only the lots.',
          ],
        },
      },
      { say: 'Gross density counts the streets and parks too. Net density counts only the lots. Same neighborhood, two numbers, so always ask which one.' },
      { say: 'Density is neither good nor bad. It is a tradeoff: more people per acre can support shops and buses, and can mean more traffic.' },
      {
        lab: {
          title: 'Two ways to house 2,000 people',
          at: 1,
          intro: 'Come over to the model city. We have blocks for a town of 2,000 people and one little grocery. Let’s lay it out two ways.',
          steps: [
            {
              do: 'Lay out the compact town',
              see: 'You pack the homes into about 100 acres around a main street, with the shop in the middle. The farthest home is under a third of a mile from the shop.',
            },
            {
              do: 'Spread the same homes into a car town',
              see: 'Same 2,000 people, now on big lots over about 400 acres, with the shop on the edge behind a parking lot. The farthest home is about a mile away.',
            },
            {
              do: 'Compare the walk to the shop',
              ask: 'At about 3 mph, a mile takes 20 minutes on foot. In which town can most people comfortably walk to the shop?',
              replies: ['The compact town', 'The spread-out town', 'Both equally'],
              right: 0,
              why: 'In the compact town almost every home is within a 5 to 6 minute walk. In the spread-out town many homes are 15 to 20 minutes away, so people drive.',
            },
            {
              do: 'Trace the streets and pipes',
              see: 'The spread-out town needs far more road, water pipe and wire to reach the same 2,000 people. Someone has to pay to build it and keep it repaired.',
            },
            {
              do: 'Ask which layout is better',
              ask: 'Is there one right answer?',
              replies: [
                'No: each trades walkability and cost against space and quiet',
                'Yes, compact is always better',
                'Yes, spread out is always better',
              ],
              right: 0,
              why: 'Both are real places people choose. A planner’s job is to show what each choice trades, so a community can decide with its eyes open.',
            },
          ],
          record: 'In your own words: which layout would you rather live in, and what would you give up for it?',
          after: 'That is the oldest argument in planning, and you just made both sides with wood blocks.',
        },
      },
      {
        solve: {
          title: 'Density of a neighborhood',
          prompt: 'A neighborhood has 9,600 people on 480 acres, streets and parks included. What is its gross density in people per acre?',
          answer: 20,
          unit: 'people per acre',
          hints: [
            'Density is people divided by land area. Both numbers are in the question.',
            '9,600 ÷ 480 is 20.',
          ],
          solution: 'Gross density = people ÷ land area = 9,600 ÷ 480 = 20 people per acre. Because it counts streets and parks, the net density on the lots alone would be higher.',
          after: 'Twenty per acre is a walkable neighborhood of small lots, duplexes and a few apartments, not a skyscraper district.',
        },
      },
      {
        check: {
          ask: 'The same neighborhood has 20 people per acre gross but 32 per acre net. Why is net higher?',
          replies: [
            'Net density counts only the lots, so there is less land in the divisor',
            'Net density counts more people',
            'One of the two numbers must be an error',
          ],
          right: 0,
          why: 'Same people, less land: streets and parks are left out of net density. That is why 9,600 people ÷ fewer acres gives a bigger number.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how did the way people travel change the shape of cities?',
          look: ['walking', 'streetcar', 'car', 'spread', 'compact'],
          model: 'When people walked, cities were compact. Streetcars stretched them along their lines. Cars let people live far from jobs and shops, so cities spread out into low-density suburbs.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'The way people get around shapes a city: walking made it compact, cars let it spread.',
      'Zoning began in the early 1900s and was upheld in 1926. Redlining, outlawed in 1968, shows maps are never neutral.',
      'Planners advise; elected or appointed boards decide.',
      'Density is people (or homes) per acre. Always ask whether it is gross or net.',
    ],
    words: [
      { term: 'zoning', means: 'rules that divide a city into districts and say what may be built in each' },
      { term: 'comprehensive plan', means: 'a city’s long-range plan for growth, housing, streets and more' },
      { term: 'density', means: 'people or homes per unit of land, often per acre' },
      { term: 'gross density', means: 'density counted over all the land, including streets and parks' },
      { term: 'net density', means: 'density counted over the lots only' },
      { term: 'redlining', means: 'denying loans in neighborhoods because of who lived there; outlawed in 1968' },
    ],
    homework: {
      deed: 'Find the density of your own neighborhood',
      how: 'Look up your city or county on the Census Bureau’s data site (data.census.gov) or QuickFacts for a population, and look up the land area in square miles. Multiply the square miles by 640 to get acres, then divide the population by the acres. Write down the number, and whether it is gross.',
      link: 'https://www.census.gov/quickfacts/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'up101-2',
    title: 'The comprehensive plan: a city’s promise to itself',
    minutes: 13,
    goals: [
      'Say what a comprehensive plan covers and how goals become actions',
      'Project a population and the homes it will need',
      'Explain how a plan differs from zoning',
    ],
    steps: [
      {
        say: 'Last time we saw how cities grow. Today we look at how a city decides where it is going. That decision lives in the comprehensive plan.',
        board: {
          title: 'UP 101 · Lesson 2: The comprehensive plan',
          lines: [
            'What the plan covers',
            'Vision, goals, policies, actions',
            'Projecting growth',
            'The plan is not the zoning code',
          ],
        },
      },
      { say: 'A comprehensive plan is a city’s long-range guide, looking ten to twenty years ahead. California calls it a general plan.' },
      {
        say: 'It covers the whole city, not one project. Most plans have the same chapters, because most cities juggle the same questions.',
        board: {
          title: 'What a plan covers',
          lines: [
            'Land use: where homes, jobs and parks go',
            'Housing: how many homes, for whom',
            'Transportation: streets, transit, bikes',
            'Public facilities: water, sewer, schools, parks',
            'Environment and the economy',
          ],
        },
      },
      { say: 'The plan starts by asking three questions. Where are we now? Where do we want to be? How do we get there?' },
      { say: 'The answers come from data and from people. Planners count homes, jobs and traffic, and they ask residents what they love and what they want fixed.' },
      {
        say: 'Good plans move from big dreams to small, checkable steps. Each level gets more specific, and the last one has a name and a date on it.',
        board: {
          title: 'From dream to action',
          lines: [
            'Vision: “a walkable downtown”',
            'Goal: a broad aim, such as “more homes near transit”',
            'Policy: a rule of thumb for deciding things',
            'Action: one step, with an owner and a date',
          ],
        },
      },
      {
        check: {
          ask: 'Which of these is an action, not a goal?',
          replies: [
            'Have a healthy urban forest',
            'Plant 500 street trees on arterial streets by 2030',
            'Make the city greener',
            'Value the tree canopy',
          ],
          right: 1,
          why: 'An action is specific: it can be done, assigned and checked. “500 trees by 2030” can be counted. The others are broad aims.',
        },
      },
      {
        say: 'A plan has to guess how many people are coming. Planners project the population, often with a steady yearly growth rate.',
        board: {
          title: 'Projecting growth',
          lines: [
            'future = now × (1 + rate) ^ years',
            'Example: 40,000 people, 2% a year, 5 years',
            '1.02 ^ 5 = 1.104',
            '40,000 × 1.104 = about 44,160 people',
          ],
        },
      },
      { say: 'People need homes, not just numbers. Divide new residents by household size, about 2.5 people in the U.S., to get homes needed.' },
      {
        solve: {
          title: 'Homes for a growing town',
          prompt: 'A town of 40,000 grows 2% a year for 10 years. Use 1.02^10 = 1.219. How many people live there in year 10, to the nearest hundred?',
          answer: 48800,
          tolerance: 100,
          unit: 'people',
          hints: [
            'Use the formula: future = now × (1 + rate)^years. The 1.02^10 is given.',
            '40,000 × 1.219 is close to 48,800.',
          ],
          solution: 'Future = 40,000 × 1.02^10 = 40,000 × 1.219 = 48,760, or about 48,800 people. That is 8,800 new residents; at 2.5 people per household, about 3,500 new homes.',
          after: 'Now you can see why a plan counts homes: 3,500 of them is real land, real streets, real water.',
        },
      },
      { say: 'Projections are guesses. A smart plan checks them every few years, because a recession, a new employer or a new law can bend the line.' },
      { say: 'Plans are adopted in public. The planning commission holds hearings, then the council votes. Most cities update theirs every five to ten years.' },
      {
        say: 'Here is the part people confuse. The plan says where the city wants to go. Zoning is the law that says what you may do on your lot today.',
        board: {
          title: 'Plan vs zoning',
          lines: [
            'Plan: where we want to go. A guide. Long range.',
            'Zoning: the law today. Binding, lot by lot.',
            'Plan map: broad colors, no lot lines',
            'Zoning map: exact lines, exact rules',
            'Many states require zoning to match the plan; check yours',
          ],
        },
      },
      { say: 'Say the plan shows mixed use by the new station, but zoning still says single-family. Nothing can be built until the city rezones.' },
      {
        check: {
          ask: 'A plan’s map shows “mixed use” on a block. The zoning there is single-family only. Can a developer build shops and apartments tomorrow?',
          replies: [
            'Yes, the plan allows it',
            'Yes, if the plan was adopted by the council',
            'No: zoning is what governs the lot until it is changed',
            'No, because plans never matter',
          ],
          right: 2,
          why: 'The plan states intent, not permission. The developer must still get the zoning changed. The plan matters a lot in that decision, but it is not the permit.',
        },
      },
      {
        lab: {
          title: 'Stacking the layers on a plan',
          at: 2,
          intro: 'Come over to the map table, where Marco stacks maps like transparencies. Let’s test one town’s plan against what is really there.',
          steps: [
            {
              do: 'Show the future land use map',
              see: 'The glowing table shows the plan in broad blocks of color: a green park belt, an orange mixed-use strip along Main Street, yellow for neighborhoods.',
            },
            {
              do: 'Add today’s zoning on top',
              see: 'Most of the orange strip lies under a red layer that reads single-family only. The plan says one thing and the law says another.',
            },
            {
              do: 'Add the flood map',
              ask: 'A blue flood layer covers the east end of the orange strip. What should the plan’s next update do?',
              replies: [
                'Ignore it; plans don’t deal with floods',
                'Revisit whether homes belong in the flood area',
                'Rezone everything to industrial',
              ],
              right: 1,
              why: 'A plan that welcomes new homes into a flood zone makes a promise it cannot safely keep. Layers let planners catch conflicts like that before anyone builds.',
            },
            {
              do: 'Add the bus lines',
              see: 'Two bus routes run along the strip. This is why the plan picked it for mixed use: homes and shops where people can reach transit.',
            },
          ],
          record: 'In your own words: what did stacking the layers show that no single map could?',
          after: 'Marco does this every week. No single map tells the truth, but several together get close.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how is a comprehensive plan different from the zoning code?',
          look: ['plan', 'guide', 'zoning', 'law', 'lot'],
          model: 'The plan is a long-range guide for where the city wants to go. Zoning is the binding law for each lot today. Zoning gets changed to carry out the plan.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A comprehensive plan is a long-range guide for the whole city: land use, housing, streets, facilities, environment.',
      'Plans run from vision to goals to policies to actions. An action has an owner and a date.',
      'Projections use future = now × (1 + rate)^years; divide new people by about 2.5 for homes.',
      'The plan is a guide; zoning is the law on each lot. Zoning has to be changed to match the plan.',
    ],
    words: [
      { term: 'future land use map', means: 'the plan’s map of where the city wants homes, jobs and parks' },
      { term: 'goal', means: 'a broad aim in a plan, such as more homes near transit' },
      { term: 'policy', means: 'a guide for decisions that carry out a goal' },
      { term: 'action', means: 'one specific step in a plan, with an owner and a date' },
      { term: 'projection', means: 'an estimate of future population or jobs from a growth rate' },
      { term: 'household', means: 'all the people who live in one home' },
    ],
    homework: {
      deed: 'Read the goals of your city’s comprehensive plan',
      how: 'Search the name of your city or county plus “comprehensive plan” (or “general plan”). Find the chapter list and the future land use map. Write down one goal, one policy and one action about housing or transportation, and say whether the action has a date.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'up101-3',
    title: 'Reading the zoning map and the code',
    minutes: 13,
    goals: [
      'Look up a lot’s district and what it allows',
      'Work out a lot’s setbacks and buildable area',
      'Use floor area ratio and lot coverage',
    ],
    steps: [
      {
        say: 'Today you learn to read the actual rules. Cities hand these out free, and almost nobody reads them. After today, you will.',
        board: {
          title: 'UP 101 · Lesson 3: The zoning map and code',
          lines: [
            'The map gives the district. The code gives the rules.',
            'Uses: what may happen on the lot',
            'Dimensions: setbacks, height, coverage, FAR',
            'A step-by-step way to look up any lot',
          ],
        },
      },
      { say: 'The zoning map colors every parcel with a district. The code says what each district allows. You need both: a map alone says nothing.' },
      {
        say: 'Names differ by city, but families repeat: R for residential (R-1 houses, R-3 apartments), C commercial, I industrial, MU mixed use.',
      },
      { say: 'This is “Euclidean” zoning, after that 1926 case: separate districts for separate uses. Newer codes mix uses more, but the map still looks like this.' },
      {
        say: 'First thing a code tells you is what use is allowed, usually in a table. Three answers are common: yes, yes with conditions, and no.',
        board: {
          title: 'Reading a use table',
          lines: [
            'P = permitted by right',
            'C = conditional: needs a hearing and conditions',
            '(blank) = not allowed',
            'Duplex: R-1 blank · R-3 P · C-2 C',
            'Bakery: R-1 blank · R-3 blank · C-2 P',
          ],
        },
      },
      {
        say: 'Second thing: how big, and where on the lot. These are the dimensional standards. Learn four words: setback, height, coverage, FAR.',
        board: {
          title: 'Dimensional standards',
          lines: [
            'Setback: minimum distance from a lot line to a building',
            'Height: maximum, in feet or stories',
            'Lot coverage: share of the lot buildings may cover',
            'FAR: total floor area ÷ lot area',
          ],
        },
      },
      { say: 'Setbacks leave a rectangle you may build inside: the buildable area. Take front and rear setbacks off the depth, the sides off the width.' },
      {
        say: 'Take a lot 100 feet wide and 150 deep. Front setback 25, sides 10 each, rear 30. Width 100 − 20 = 80. Depth 150 − 25 − 30 = 95.',
        board: {
          title: 'Buildable area example',
          lines: [
            'Lot: 100 ft × 150 ft = 15,000 sq ft',
            'Front 25 · sides 10 and 10 · rear 30',
            'Width: 100 − 10 − 10 = 80 ft',
            'Depth: 150 − 25 − 30 = 95 ft',
            'Buildable area: 80 × 95 = 7,600 sq ft',
          ],
        },
      },
      { say: 'Lot coverage is a separate cap. At 40%, buildings may cover 6,000 of those 15,000 square feet, though the envelope has room for 7,600.' },
      {
        say: 'FAR counts floor area on every floor, so it caps the building’s total size. A 10,000 square foot lot at FAR 2.0 allows 20,000 of floor.',
        board: {
          title: 'Floor area ratio',
          lines: [
            'FAR = total floor area ÷ lot area',
            'Lot 10,000 sq ft, FAR 2.0 → 20,000 sq ft of floor',
            '2 floors covering the whole lot, or',
            '4 floors covering half the lot',
          ],
        },
      },
      {
        check: {
          ask: 'A lot is 5,000 sq ft and the district allows a FAR of 1.2. What is the most floor area the building may have?',
          replies: ['1,200 sq ft', '4,167 sq ft', '6,000 sq ft', '12,000 sq ft'],
          right: 2,
          why: 'Floor area = FAR × lot area = 1.2 × 5,000 = 6,000 sq ft. Dividing by 1.2 turns the ratio upside down, and 12,000 would need a 10,000 sq ft lot.',
        },
      },
      { say: 'Codes also set height, parking, signs and landscaping. Overlay districts lay extra rules on top: historic areas, floodplains, airport zones.' },
      {
        say: 'Here is the routine for any lot. It works in every city, and it takes about ten minutes.',
        board: {
          title: 'How to look up a lot',
          lines: [
            '1. Find the parcel: address or parcel ID',
            '2. Zoning map: what district?',
            '3. Code: use table for that district',
            '4. Code: setbacks, height, coverage, FAR',
            '5. Check overlays and special rules',
          ],
        },
      },
      {
        check: {
          ask: 'You want a bakery in a house in an R-1 district. What is the first thing to check?',
          replies: [
            'The height limit',
            'The setbacks',
            'The use table: is a bakery allowed in R-1?',
            'The parking rule',
          ],
          right: 2,
          why: 'Use comes first. If the use is not allowed, the setbacks and height do not matter. Then you ask whether a conditional use or rezoning is possible.',
        },
      },
      {
        solve: {
          title: 'Buildable area of a lot',
          prompt: 'A lot is 60 ft wide and 120 ft deep. The code sets a front setback of 20 ft, side setbacks of 5 ft each and a rear setback of 25 ft. What is the buildable area, in sq ft?',
          answer: 3750,
          unit: 'sq ft',
          hints: [
            'Width is 60 minus both sides. Depth is 120 minus front and rear.',
            'Width 50 ft, depth 75 ft. Multiply.',
          ],
          solution: 'Width = 60 − 5 − 5 = 50 ft. Depth = 120 − 20 − 25 = 75 ft. Buildable area = 50 × 75 = 3,750 sq ft.',
          after: 'Not the same as the lot. A 7,200 sq ft lot gives a house a space about half that size.',
        },
      },
      {
        lab: {
          title: 'Fitting a building on a lot',
          at: 1,
          intro: 'Come over to the model city. Here is a lot drawn on the table: 8,000 sq ft. Delphine’s street has a FAR cap of 1.5 and 50% coverage.',
          steps: [
            {
              do: 'Place a one-story building',
              see: 'At 50% coverage your footprint can be 4,000 sq ft. One floor of 4,000 sq ft is a FAR of only 0.5, so you are well under the cap.',
            },
            {
              do: 'Stack a second floor',
              see: 'Two floors on the same footprint give 8,000 sq ft of floor area, a FAR of 1.0. The block still fits and the street feels the same.',
            },
            {
              do: 'Stack a third floor',
              ask: 'A third floor makes 12,000 sq ft. What is the FAR, and is it allowed?',
              replies: ['FAR 1.5, exactly at the cap: allowed', 'FAR 3.0, over the cap', 'FAR 0.5, under the cap'],
              right: 0,
              why: '12,000 ÷ 8,000 = 1.5, the cap. Three floors on a 4,000 sq ft footprint reach the 12,000 sq ft this lot allows, unless a height limit stops it first.',
            },
            {
              do: 'Check the height limit',
              see: 'Three floors measure about 33 feet. The district’s 35-foot cap allows it, but a fourth floor would break it. Whichever limit you hit first is the one that matters.',
            },
          ],
          record: 'In your own words: why can a code limit coverage, FAR and height at once, and not just one of them?',
          after: 'Each rule guards something different: yard space, total bulk and how tall it looks from the street.',
        },
      },
      {
        note: {
          prompt: 'Write the five steps of looking up a lot, in your own words, so you can do it on your own street.',
          example: '1. Find the parcel. 2. Find its district on the map. 3. Check the use table. 4. Read the setbacks, height, coverage and FAR. 5. Look for overlays.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'The zoning map gives a lot’s district; the code says what each district allows.',
      'A use table shows what is permitted (P), conditional (C) or not allowed.',
      'Buildable area is the lot minus its setbacks; coverage and FAR cap the building’s size.',
      'Look up a lot in order: parcel, district, use, dimensions, overlays.',
    ],
    words: [
      { term: 'setback', means: 'the minimum distance a building must stand from a lot line' },
      { term: 'lot coverage', means: 'the share of a lot that buildings may cover' },
      { term: 'floor area ratio', means: 'total floor area of a building divided by the lot area (FAR)' },
      { term: 'permitted use', means: 'a use allowed by right in a district' },
      { term: 'conditional use', means: 'a use allowed only after a hearing, with conditions' },
      { term: 'overlay district', means: 'extra rules laid over the base district, such as for floodplains' },
    ],
    homework: {
      deed: 'Look up the zoning of a lot you know',
      how: 'Search your city’s name plus “zoning map” (many cities have a web map where you type an address). Find the district of your home or a favorite store. Then open the city’s zoning code, find that district’s use table, and write down its front setback, height limit and what FAR or coverage it allows.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'up101-4',
    title: 'Getting to yes: permits, variances and hearings',
    minutes: 14,
    goals: [
      'Tell a by-right project from one that needs a variance, a conditional use or a rezoning',
      'Follow a project through review, a staff report and a hearing',
      'Say how a neighbor can take part early and effectively',
    ],
    steps: [
      {
        say: 'You can read the rules. Now the question that decides what gets built: what happens when a project does not fit them exactly?',
        board: {
          title: 'UP 101 · Lesson 4: Getting to yes',
          lines: [
            'By right: meets every rule, no vote',
            'Three ways to ask for more',
            'The path of a request',
            'The staff report and the hearing',
          ],
        },
      },
      { say: 'Most projects need no vote. If a project meets every rule, it is “by right.” Staff check it, the building permit is issued and nobody holds a hearing.' },
      { say: 'A building permit is not zoning. Zoning asks what and where. The building code asks if it is safe: structure, fire exits, wiring.' },
      {
        say: 'When a project does not fit, there are three main ways to ask. Each answers a different problem.',
        board: {
          title: 'Three ways to ask for more',
          lines: [
            'Variance: relief from a dimension on one lot',
            'Conditional use: a use allowed if conditions are met',
            'Rezoning: change the district itself',
            'Appeal: challenge a staff or board decision',
          ],
        },
      },
      { say: 'A variance forgives a dimension: a setback, height or lot size. The owner must show a hardship from the land, like a steep slope.' },
      { say: 'The hardship can’t be self-made or just “I want more money.” Many states bar a variance from changing a use. Check your state.' },
      { say: 'A conditional use, or special use, is one the code lists with a C. The board can add conditions: hours, screening, noise limits.' },
      {
        say: 'A rezoning changes the map or the code’s text. It is a legislative act: the planning commission recommends, the council votes.',
        board: {
          title: 'Variance vs rezoning',
          lines: [
            'Variance: one lot, one dimension, a hardship',
            'Rezoning: new district, new rules, a public policy choice',
            'Variance: board of appeals decides',
            'Rezoning: planning commission advises, council decides',
          ],
        },
      },
      { say: 'Be careful with “spot zoning”: rezoning one lot to benefit its owner, against the plan and its neighbors. Courts can strike it down.' },
      {
        check: {
          ask: 'An owner’s lot is steeply sloped. She asks to build 5 feet closer to the front line than the 25-foot setback. Which path is this?',
          replies: ['Rezoning', 'Variance', 'Conditional use', 'By right'],
          right: 1,
          why: 'It is a dimension, on one lot, with a hardship from the land. That is a variance. A rezoning would change the whole district, and a conditional use is about a kind of use.',
        },
      },
      {
        say: 'Requests follow a path: staff review, notice to neighbors, a staff report, a hearing, a decision and maybe an appeal.',
        board: {
          title: 'The path of a request',
          lines: [
            'Pre-application meeting with staff',
            'Application and staff review',
            'Notice: mail, signs, newspaper, as the law requires',
            'Staff report, then public hearing',
            'Decision, and a window to appeal',
          ],
        },
      },
      {
        say: 'The staff report says three things. The board does not have to agree with staff.',
        board: {
          title: 'A staff report',
          lines: [
            '1. What the applicant is asking for',
            '2. What the code and the plan say',
            '3. What staff recommend, and why',
            'Public record: anyone can read it before the hearing',
          ],
        },
      },
      { say: 'At the hearing, people speak a few minutes each. On a variance or conditional use, the board should rule on facts and the code’s tests.' },
      { say: 'Rezonings are more political, since they are laws. Either way, showing up early with facts changes more minds than showing up angry at the end.' },
      {
        lab: {
          title: 'Sorting four requests',
          at: 0,
          intro: 'Come to the demonstration table. I have four request cards from real kinds of cases. Let’s sort each into the right path.',
          steps: [
            {
              do: 'Read card one: a duplex in R-3',
              see: 'A builder wants a duplex in an R-3 district where the use table shows P. Setbacks, height and FAR all fit. It is by right: staff review it and issue permits.',
            },
            {
              do: 'Read card two: a taproom in a C-2 district',
              ask: 'The use table shows the taproom as C in this district. What happens?',
              replies: ['A hearing, and the board may add conditions', 'It is by right', 'It needs a rezoning'],
              right: 0,
              why: 'C means conditional use: allowed only after a hearing. The board may set hours, deliveries or screening to protect neighbors.',
            },
            {
              do: 'Read card three: apartments in R-1',
              ask: 'A developer wants a 40-unit apartment building in an R-1 district. What is the path?',
              replies: ['Variance', 'Rezoning (and maybe a plan change)', 'By right'],
              right: 1,
              why: 'Apartments are not allowed in R-1. A variance relaxes a dimension, not a use, so this calls for a rezoning, and the plan’s map will matter.',
            },
            {
              do: 'Read card four: a porch on a nonconforming house',
              see: 'The house was built in 1948, before the 20-foot setback rule. It is “nonconforming” or grandfathered: it may stay, but changes that add to the problem often need approval.',
            },
          ],
          record: 'In your own words: how do you tell a variance from a rezoning?',
          after: 'Sorting requests like that is a planner’s first job on a new application.',
        },
      },
      {
        solve: {
          title: 'How big a variance?',
          prompt: 'The code requires a 25-foot front setback. An owner proposes 20 feet. By what percent is the setback reduced?',
          answer: 20,
          unit: 'percent',
          hints: [
            'The reduction is 25 minus 20. Then divide by the required 25.',
            '5 ÷ 25 = 0.20.',
          ],
          solution: 'Reduction = 25 − 20 = 5 feet. 5 ÷ 25 = 0.20, or 20%. Boards often view small percentages more kindly than large ones.',
          after: 'A 20% variance is modest. Now imagine asking for 60%, and see why boards ask hard questions.',
        },
      },
      {
        check: {
          ask: 'A shop opened in 1960 where the code now bans shops. It may stay open. What is that called?',
          replies: ['A variance', 'A nonconforming use (grandfathered)', 'Spot zoning', 'A conditional use'],
          right: 1,
          why: 'It was legal when it opened and the rule changed later, so it may continue. Codes usually limit expanding it or restarting it after a long closing.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what is the difference between a variance and a rezoning?',
          look: ['variance', 'lot', 'hardship', 'rezoning', 'district'],
          model: 'A variance relaxes a rule for one lot because of a hardship from the land. A rezoning changes the district itself, so it opens up new rules for the lot and maybe its neighbors.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A project that meets every rule is by right: staff approve it, no hearing.',
      'A variance relaxes a dimension on one lot for a hardship. A conditional use adds conditions to a listed use. A rezoning changes the district.',
      'The path: staff review, notice, staff report, hearing, decision, appeal.',
      'Staff advise; boards decide. Early, factual input counts for more than late anger.',
    ],
    words: [
      { term: 'by right', means: 'allowed because the project meets every rule; no vote needed' },
      { term: 'variance', means: 'permission to break a dimensional rule on one lot, for a hardship' },
      { term: 'rezoning', means: 'changing a lot’s zoning district, or the code’s text' },
      { term: 'staff report', means: 'the planner’s written summary and recommendation for a board' },
      { term: 'nonconforming use', means: 'a use or building that was legal before the rules changed' },
      { term: 'spot zoning', means: 'rezoning one lot to favor its owner, against the plan' },
    ],
    homework: {
      deed: 'Read a real zoning or planning agenda',
      how: 'Find your city’s planning commission or zoning board page and open the agenda from its last meeting. Pick one item. Write three lines: what the applicant asked for, which kind of request it was (variance, conditional use or rezoning), and what staff recommended.',
    },
  },
  {
    id: "up101-5",
    title: "Looking up a lot like a pro",
    minutes: 13,
    goals: [
      "Find every rule that applies to one lot, base district and overlays",
      "Handle a corner lot with two street sides",
      "Work out a lot’s buildable area and check the answer",
    ],
    steps: [
      {
        say: "Unit two is practice. You know the pieces from lesson three. Today we use them on messier lots, the kind real people own.",
        board: {
          title: "UP 101 · Lesson 5: Looking up a lot",
          lines: [
            "Find the parcel: address, map, parcel number",
            "Base district first, then overlays",
            "Corner lots have two street sides",
            "Buildable area, checked twice",
          ],
        },
      },
      {
        say: "Start with the parcel. Type the address into the city’s parcel viewer or zoning map, then copy the parcel number, often called the APN or PIN.",
      },
      {
        say: "Addresses get typed wrong and streets get renamed. A parcel number points to one piece of land, so it is the safest thing to put on any report.",
      },
      {
        say: "The map gives you a district name, like R-2. Open the zoning code to that district’s page. That page is the list of rules for your lot.",
        board: {
          title: "A lookup, in order",
          lines: [
            "1. Address → parcel number",
            "2. Parcel → base district (R-2)",
            "3. Base district → its page of the code",
            "4. Then overlays and special notes",
          ],
        },
      },
      {
        say: "Then check overlays. An overlay is a second map over the first: flood zone, historic district, airport noise. It adds rules to the base ones.",
      },
      {
        say: "If a base district and an overlay disagree, the code says which one controls. Find that section and read it. Don’t guess.",
      },
      {
        check: {
          ask: "A lot is zoned R-2 and also sits in a historic overlay. Which rules apply?",
          replies: [
            "Only the R-2 rules",
            "Only the overlay’s rules",
            "The R-2 rules plus the overlay’s added rules, unless the code says one controls",
            "None, until a hearing is held",
          ],
          right: 2,
          why: "An overlay adds to the base district. You apply both, and where they conflict you follow the code’s own statement of which one wins.",
        },
      },
      {
        say: "Now corner lots. A corner lot touches two streets, so it has two street sides. Most codes ask for a deeper side setback on the second street.",
        board: {
          title: "A corner lot",
          lines: [
            "Lot: 60 ft on Maple St, 100 ft on 3rd St",
            "Front (Maple): 20 ft",
            "Street side (3rd): 15 ft",
            "Interior side: 5 ft    Rear: 20 ft",
          ],
        },
      },
      {
        say: "Why deeper? Drivers need to see around the corner, and a wall right at the sidewalk feels cramped. Many codes also limit fences near corners.",
      },
      {
        say: "Also look for a short note on the parcel, like “nonconforming lot.” Those notes change what you may build, so read every one before you calculate.",
      },
      {
        say: "Worked example. The width along Maple is 60. Take off the street side, 15, and the interior side, 5. That leaves 40. The depth is 100, less 20 and 20.",
        board: {
          title: "Buildable area",
          lines: [
            "Width: 60 − 15 − 5 = 40 ft",
            "Depth: 100 − 20 − 20 = 60 ft",
            "Area: 40 × 60 = 2,400 sq ft",
            "The lot is 6,000 sq ft. Setbacks leave 40% of it.",
          ],
        },
      },
      {
        say: "A trap: which side of a corner lot is the front? Codes differ. Some say the shorter street frontage. Read the definition, or ask the counter.",
      },
      {
        check: {
          ask: "A corner lot is 70 ft wide on its front street and 100 ft deep. Front 20, street side 15, interior side 5, rear 20. What is the buildable width?",
          replies: ["50 ft","60 ft","45 ft","65 ft"],
          right: 0,
          why: "70 − 15 − 5 = 50. Treating the street side like an ordinary 5-foot side gives 60, and that error is the most common one on corner lots.",
        },
      },
      {
        say: "Always check twice. Draw the lot, shade the setbacks and see if the leftover box looks sane. A tiny or negative number means a mistake.",
      },
      {
        lab: {
          title: "Stacking layers on one lot",
          at: 2,
          intro: "Come to the map table. Marco has one lot on the screen. We will turn on one layer at a time and see what each one adds.",
          steps: [
            {
              do: "Turn on the zoning district layer",
              see: "The lot glows yellow with the label R-2. That one label points to a whole page of the code.",
            },
            {
              do: "Turn on the flood layer",
              ask: "A blue hatch covers the back third of the lot. What does that mean for a builder?",
              replies: [
                "Extra rules apply in that area, such as raised floors",
                "The lot has been rezoned",
                "Nothing, it is only a picture",
              ],
              right: 0,
              why: "A flood overlay adds requirements for building in or near the mapped flood zone. The base district stays. Check the city’s floodplain rules.",
            },
            {
              do: "Turn on the historic layer",
              see: "A thin outline appears around the block. Changes to the front of a house here may need a design review.",
            },
            {
              do: "Read the parcel’s notes",
              ask: "The notes say “nonconforming lot, 4,800 sq ft.” The R-2 minimum is 6,000. What does that usually mean?",
              replies: [
                "The lot was legal when made, so it can often still be built on",
                "The lot can never be built on",
                "The lot must be merged with a neighbor",
              ],
              right: 0,
              why: "Lots made before a minimum was set are usually allowed to stand. Many codes still allow a house on one, sometimes with smaller setbacks. Check your code’s rule.",
            },
          ],
          record: "In your own words: list the layers you check for one lot, in the order you check them.",
          after: "Four layers, one lot, and you now know more than many buyers do.",
        },
      },
      {
        solve: {
          title: "A corner lot’s buildable area",
          prompt: "A corner lot is 50 ft wide on its front street and 100 ft deep. Front setback 20, street side 15, interior side 5, rear 20. What is the buildable area?",
          answer: 1800,
          unit: "square feet",
          hints: [
            "Width first: take the street side and interior side off the 50.",
            "Width is 50 − 15 − 5 = 30. Depth is 100 − 20 − 20 = 60.",
          ],
          solution: "Width 50 − 15 − 5 = 30. Depth 100 − 20 − 20 = 60. Area = 30 × 60 = 1,800 sq ft, on a lot of 5,000 sq ft.",
          after: "Only 36% of the lot is buildable. That is why corner lots feel small.",
        },
      },
      {
        check: {
          ask: "Why put the parcel number on a zoning report instead of only the address?",
          replies: [
            "It names the zoning district",
            "It shows who owns the lot",
            "It is the owner’s tax bill",
            "It never changes and names one piece of land",
          ],
          right: 3,
          why: "Addresses get corrected and streets get renamed. The parcel number stays with the land, so anyone can look up the same lot later.",
        },
      },
      {
        explain: {
          ask: "In your own words: the steps you take to find every rule that applies to one lot.",
          look: ["parcel","district","overlay","code","setbacks"],
          model: "Find the parcel number, read the base district from the map, open that district’s page of the code, then check each overlay for added rules and any notes on the parcel.",
        },
      },
      {
        pause: "Any questions so far? Ask me anything — hold V to talk, or type it.",
      },
    ],
    recap: [
      "Look up a lot in order: parcel number, base district, the code’s page, then overlays and notes.",
      "An overlay adds rules to the base district; the code says which controls in a conflict.",
      "On a corner lot the street side usually has a deeper setback than an interior side.",
      "Check buildable area twice: draw it, and see if the answer looks sane.",
    ],
    words: [
      {
        term: "parcel number",
        means: "the number that names one piece of land; also called APN or PIN",
      },
      {
        term: "overlay district",
        means: "extra rules laid over the base district, like flood or historic",
      },
      {
        term: "corner lot",
        means: "a lot that touches two streets, with two street sides",
      },
      {
        term: "street side",
        means: "the side of a corner lot that faces the second street",
      },
      {
        term: "buildable area",
        means: "the part of a lot left after setbacks are taken off",
      },
    ],
    homework: {
      deed: "Do a full lookup of one lot and find its buildable area",
      how: "1. Pick a lot you know, such as your home. 2. Find its parcel number and zoning district on your city or county web map. 3. Open the code page for that district. 4. Check the map for overlays. 5. Write down the setbacks, then work out the buildable width, depth and area. 6. Draw the lot and the leftover box on paper.",
    },
  },
  {
    id: "up101-6",
    title: "Three limits at once: setbacks, coverage, FAR",
    minutes: 13,
    goals: [
      "Find which of three limits sets the biggest building",
      "Work out how much floor area a lot allows",
      "Avoid the usual mistakes mixing coverage with FAR",
    ],
    steps: [
      {
        say: "Last time we found the buildable box. But a lot has more than one limit, and the tightest one wins. Today you will find which one it is.",
        board: {
          title: "UP 101 · Lesson 6: Three limits at once",
          lines: [
            "Setbacks: where the footprint may stand",
            "Lot coverage: how much of the lot buildings cover",
            "FAR: total floor area for the lot",
            "The tightest limit wins",
          ],
        },
      },
      {
        say: "Our lot is an interior lot, 60 by 100 feet, so 6,000 square feet. It is zoned R-2 with a 20-foot front, 5-foot sides and a 20-foot rear.",
      },
      {
        say: "The R-2 page also says: lot coverage 40 percent, floor area ratio 0.6, height 35 feet. Three more limits, three more numbers to work out.",
        board: {
          title: "R-2 on a 6,000 sq ft lot",
          lines: ["Setbacks: 20 front, 5 sides, 20 rear","Lot coverage: 40%","FAR: 0.6","Height: 35 ft"],
        },
      },
      {
        say: "Step one is the setback box. Width 60 − 5 − 5 is 50. Depth 100 − 20 − 20 is 60. So the footprint could be up to 3,000 square feet.",
      },
      {
        say: "Step two is coverage. Forty percent of 6,000 is 2,400. Buildings may cover no more than that, whatever the setbacks leave free.",
      },
      {
        say: "So the footprint is limited by the smaller of the two. Coverage, 2,400, is tighter than the setback box, 3,000. Coverage rules the footprint.",
        board: {
          title: "Footprint limit",
          lines: [
            "Setback box: 50 × 60 = 3,000 sq ft",
            "Coverage: 0.40 × 6,000 = 2,400 sq ft",
            "Footprint ≤ the smaller one: 2,400 sq ft",
          ],
        },
      },
      {
        check: {
          ask: "A lot is 10,000 sq ft. Its setback box is 4,500 sq ft and coverage is 30 percent. What is the largest footprint?",
          replies: ["4,500 sq ft","3,000 sq ft","7,500 sq ft","1,500 sq ft"],
          right: 1,
          why: "30 percent of 10,000 is 3,000, which is less than the 4,500 box. The smaller limit rules, so 3,000 sq ft.",
        },
      },
      {
        say: "Step three is FAR, the floor area ratio. FAR times lot area is the total floor area allowed on all floors. Here 0.6 × 6,000 is 3,600 square feet.",
      },
      {
        say: "Now the floors. If the footprint is 2,400 and the total is 3,600, a second floor can hold only 1,200. A third floor would break FAR.",
        board: {
          title: "Total floor area",
          lines: [
            "FAR 0.6 × 6,000 = 3,600 sq ft in all",
            "Ground floor: 2,400 sq ft",
            "Second floor: at most 1,200 sq ft",
            "A third floor: nothing left",
          ],
        },
      },
      {
        say: "Notice that the 35-foot height limit would have allowed three floors. FAR said no. A height limit is a ceiling, not a promise.",
      },
      {
        say: "Each of those limits is a ceiling you must stay under. If you are under all of them, and inside the setbacks, the building fits.",
      },
      {
        say: "Each code defines floor area its own way. Some leave out garages, basements or porches. Open the definitions page before you add anything up.",
      },
      {
        check: {
          ask: "A builder wants a two-story house of equal floors on that lot, 2,000 sq ft each. Is it allowed? Coverage cap 2,400, FAR total 3,600.",
          replies: [
            "Yes: 2,000 is under 2,400 and the total, 4,000, is under 3,600",
            "No: the footprint is over coverage",
            "No: the total, 4,000, is over 3,600",
            "Yes: FAR does not count upper floors",
          ],
          right: 2,
          why: "The footprint is fine, but 2 × 2,000 = 4,000 sq ft of floor, which is over the 3,600 allowed. Coverage passes and FAR fails.",
        },
      },
      {
        say: "The two mix people up. Coverage is a share of the lot, seen from above. FAR counts the floor on every level.",
      },
      {
        lab: {
          title: "Three limits on one lot",
          at: 1,
          intro: "Come to the model city. I will mark an R-2 lot with tape and give you blocks. We will build up to each limit and see which one stops us.",
          steps: [
            {
              do: "Tape the setback box",
              see: "You mark a 50-by-60-foot rectangle inside the 60-by-100 lot. It is 3,000 square feet. The tape marks where a wall could stand.",
            },
            {
              do: "Fill the box with blocks",
              ask: "The footprint is 3,000 sq ft, but coverage allows 40% of 6,000. What footprint is allowed?",
              replies: ["3,000 sq ft","2,400 sq ft","3,600 sq ft"],
              right: 1,
              why: "40 percent of 6,000 is 2,400. The setback box is bigger, so coverage is the tighter limit. Take blocks off until you reach 2,400.",
            },
            {
              do: "Stack a second floor",
              see: "The total allowed is 3,600 square feet. The ground floor takes 2,400, so a second floor of 1,200 square feet uses up what FAR allows.",
            },
            {
              do: "Try a 600 sq ft third floor",
              ask: "Could you add a 600 sq ft third floor? The height limit has room.",
              replies: [
                "No: the total would be 4,200, over 3,600",
                "Yes, the height limit allows it",
                "Yes, because upper floors do not count",
              ],
              right: 0,
              why: "2,400 + 1,200 + 600 = 4,200, which is over the 3,600 FAR total. Height was never the tightest limit here.",
            },
            {
              do: "Name the tightest limit",
              see: "Coverage capped the footprint. FAR capped the total. Setbacks and height were looser. The tightest limit on each question is the one that rules.",
            },
          ],
          record: "In your own words: what does each of the three limits control?",
          after: "You just found the buildable envelope the way a planner does. Always ask: which limit binds?",
        },
      },
      {
        solve: {
          title: "The biggest equal-floor house",
          prompt: "A lot is 8,000 sq ft. Coverage is 40%, FAR is 0.5, and the house will have 2 floors of equal size. What is the largest size of one floor, ignoring setbacks?",
          answer: 2000,
          unit: "square feet",
          hints: [
            "Find coverage first: 0.40 × 8,000. Then find the total FAR allows.",
            "Total FAR is 0.5 × 8,000 = 4,000. Two floors share that: 2,000 each. Coverage allows 3,200.",
          ],
          solution: "Coverage allows a footprint of 0.40 × 8,000 = 3,200. FAR allows 0.5 × 8,000 = 4,000 in all, so 2,000 per floor over 2 floors. The smaller, 2,000, rules.",
          after: "FAR set the size, not coverage. The tight limit changes with the lot and the design.",
        },
      },
      {
        note: {
          prompt: "Write the three limits and the one question you ask to find which one rules.",
          example: "Setbacks, coverage, FAR. Ask: which one gives the smallest number?",
        },
      },
      {
        pause: "Any questions so far? Ask me anything — hold V to talk, or type it.",
      },
    ],
    recap: [
      "A lot has several limits at once. Work each out and the smallest one rules.",
      "Coverage is a share of the lot seen from above. FAR is total floor area on all levels divided by lot area.",
      "A height limit is a ceiling, not a promise; FAR may allow fewer floors.",
      "Read the code’s definitions: floor area and coverage are counted differently from place to place.",
    ],
    words: [
      {
        term: "lot coverage",
        means: "the share of a lot that buildings may cover, seen from above",
      },
      {
        term: "floor area ratio",
        means: "total floor area divided by lot area; also called FAR",
      },
      {
        term: "footprint",
        means: "the area a building covers on the ground",
      },
      {
        term: "binding limit",
        means: "the tightest limit, the one that actually decides the size",
      },
    ],
    homework: {
      deed: "Work out the binding limit on a lot you know",
      how: "1. Find the zoning code page for a lot you know. 2. Write the lot size and the setbacks, coverage and FAR. 3. Work out the setback box, the coverage cap and the total floor area. 4. Write which limit binds the footprint and the total floor area. 5. Show the arithmetic on one sheet.",
    },
  },
  {
    id: "up101-7",
    title: "Counting homes and parking spaces",
    minutes: 12,
    goals: [
      "Work out how many homes a lot allows from its area per home",
      "Work out the parking a code requires",
      "Compare designs by homes per acre",
    ],
    steps: [
      {
        say: "Codes limit homes by counting. Today is arithmetic you will use for real: how many homes fit, how much parking is required, and the density.",
        board: {
          title: "UP 101 · Lesson 7: Counting homes and parking",
          lines: [
            "Lot area per home",
            "Parking ratios and rounding",
            "Homes per acre",
            "Checking your own count",
          ],
        },
      },
      {
        say: "Many districts set a minimum lot area per dwelling unit. Say R-3 requires 2,500 square feet of lot for each home. A dwelling unit is one home.",
      },
      {
        say: "Divide the lot by the area per home. Then round down, because a fraction of a home is not allowed. A 10,000 square foot lot gives four homes.",
        board: {
          title: "Homes allowed",
          lines: [
            "R-3: 2,500 sq ft of lot per home",
            "Lot 10,000 sq ft",
            "10,000 ÷ 2,500 = 4 homes",
            "Always round DOWN; check the code",
          ],
        },
      },
      {
        check: {
          ask: "A lot is 9,000 sq ft. The code needs 2,500 sq ft of lot per home. How many homes may you build?",
          replies: ["4","3","3.6","2"],
          right: 1,
          why: "9,000 ÷ 2,500 = 3.6. You may not build 0.6 of a home, so you round down to 3.",
        },
      },
      {
        say: "Next, parking. A code gives a ratio, such as 1.5 spaces per home, or one space for each 300 square feet of a shop.",
      },
      {
        say: "Count the spaces for the whole project, then round up. Six and a half spaces means seven. A code usually rounds up, but check yours.",
      },
      {
        say: "Example: four homes at 1.5 spaces each is six spaces. A space needs roughly 300 square feet with its share of the aisle: 1,800 in all.",
        board: {
          title: "Parking arithmetic",
          lines: [
            "4 homes × 1.5 spaces = 6 spaces",
            "6 spaces × 300 sq ft ≈ 1,800 sq ft",
            "On a 10,000 sq ft lot that is 18% of the land",
            "Some codes also say how many for visitors",
          ],
        },
      },
      {
        say: "Parking is not free to build. Surface spaces use land, and a space in a garage costs far more. That is one reason housing costs follow parking rules.",
      },
      {
        say: "Some cities have lowered or dropped parking minimums, and let builders decide. Others still require them. Always read your own city’s table.",
      },
      {
        check: {
          ask: "A project needs 22.5 parking spaces by the code’s ratio. The code rounds fractions up. How many spaces?",
          replies: ["22","23","22.5","24"],
          right: 1,
          why: "Fractions of a space round up, so 23. Rounding down would leave the project half a space short of the code.",
        },
      },
      {
        say: "Density is the other count. Convert lot area to acres: one acre is 43,560 square feet. Then divide homes by acres.",
        board: {
          title: "Homes per acre",
          lines: [
            "1 acre = 43,560 sq ft",
            "10,000 sq ft = 0.23 acre",
            "4 homes ÷ 0.23 acre ≈ 17 homes/acre",
            "Use net density when only the lot is counted",
          ],
        },
      },
      {
        say: "That 17 per acre feels like townhouses or small apartments, not towers. Numbers like that help you describe a project honestly to neighbors.",
      },
      {
        say: "Compare it with the first unit’s numbers: 20 people per acre was a whole neighborhood, gross. Four homes on one lot is a net, lot-only figure.",
      },
      {
        say: "Common mistakes: forgetting to round down homes and up spaces, using the wrong district’s ratio, and counting a basement unit the code does not allow.",
      },
      {
        solve: {
          title: "Homes per acre",
          prompt: "A 10,000 sq ft lot will hold 4 homes. One acre is 43,560 sq ft. What is the net density in homes per acre, to the nearest tenth?",
          answer: 17.4,
          tolerance: 0.2,
          unit: "homes per acre",
          hints: [
            "Turn the lot into acres: 10,000 ÷ 43,560.",
            "10,000 ÷ 43,560 is about 0.2296 acre. Then 4 ÷ 0.2296.",
          ],
          solution: "10,000 ÷ 43,560 = 0.2296 acre. 4 ÷ 0.2296 = 17.4 homes per acre.",
          after: "About 17 homes per acre: dense enough to feel like a village, low enough for small yards.",
        },
      },
      {
        solve: {
          title: "Required parking for an apartment building",
          prompt: "A building has 18 apartments. The code requires 1.25 parking spaces per apartment and rounds up. How many spaces are required?",
          answer: 23,
          unit: "spaces",
          hints: ["Multiply 18 by 1.25.","18 × 1.25 = 22.5. The code rounds up."],
          solution: "18 × 1.25 = 22.5 spaces. Rounding up gives 23.",
          after: "Twenty-three spaces at about 300 square feet each is nearly 7,000 square feet of pavement.",
        },
      },
      {
        note: {
          prompt: "Write the rule for rounding homes and the rule for rounding parking, and why they differ.",
          example: "Homes round down (no fraction of a home); parking rounds up (never fall short of the minimum).",
        },
      },
      {
        pause: "Any questions so far? Ask me anything — hold V to talk, or type it.",
      },
    ],
    recap: [
      "Homes allowed = lot area ÷ required area per home, rounded down.",
      "Parking required = ratio × units (or floor area), rounded up if the code says so.",
      "One acre is 43,560 square feet; homes per acre = homes ÷ acres.",
      "A parking space takes about 300 sq ft with its share of the aisle, so parking rules shape cost and design.",
    ],
    words: [
      {
        term: "dwelling unit",
        means: "one home: a house, an apartment or a duplex half",
      },
      {
        term: "parking ratio",
        means: "the code’s number of spaces per home or per area of floor",
      },
      {
        term: "acre",
        means: "43,560 square feet of land",
      },
      {
        term: "parking minimum",
        means: "the fewest spaces a code requires for a use",
      },
    ],
    homework: {
      deed: "Count the parking at a real building",
      how: "1. Choose an apartment building, shop or restaurant near you. 2. From the public sidewalk, count its parking spaces. 3. Find the parking ratio for that use in your city’s code. 4. Work out the spaces the code would require and compare. 5. Write the two numbers and one sentence on what you notice.",
    },
  },
  {
    id: "up101-8",
    title: "Checking a project against the code",
    minutes: 14,
    goals: [
      "Check an application’s numbers against a district’s rules",
      "Catch the most common measuring mistakes",
      "Check your own work before you hand it in",
    ],
    steps: [
      {
        say: "Practice finishes with the job planners do most: take an applicant’s numbers and check them against the code. Item by item, pass or fail.",
        board: {
          title: "UP 101 · Lesson 8: Checking a project",
          lines: [
            "The compliance table",
            "The usual mistakes",
            "Pass, fail, or ask",
            "Checking your own check",
          ],
        },
      },
      {
        say: "Every application includes a site plan and a table of its own numbers. A planner builds a second table next to it: the code’s numbers.",
      },
      {
        say: "Here is the district: 80 by 125 ft lot, 10,000 sq ft. Front 20, side 8, rear 25. Coverage 35 percent, FAR 0.5, height 35 feet.",
        board: {
          title: "The code says",
          lines: [
            "Lot: 10,000 sq ft",
            "Setbacks: front 20, side 8, rear 25",
            "Coverage max 35% = 3,500 sq ft",
            "FAR max 0.5 = 5,000 sq ft of floor",
            "Height max 35 ft",
          ],
        },
      },
      {
        say: "The applicant claims: front 22, side 6, rear 30, footprint 3,200, floor area 5,400, height 34. Compare each, one at a time.",
        board: {
          title: "The applicant says",
          lines: [
            "Front 22 ft  → needs ≥ 20",
            "Side 6 ft  → needs ≥ 8",
            "Rear 30 ft  → needs ≥ 25",
            "Footprint 3,200 → needs ≤ 3,500",
            "Floor 5,400 → needs ≤ 5,000; height 34 → ≤ 35",
          ],
        },
      },
      {
        say: "Setbacks are minimums, so more is fine. Coverage, FAR and height are maximums, so less is fine. Know which way each test runs.",
      },
      {
        say: "The report says what passes in a table and what fails in plain words. A planner writes the finding so anyone can check it with a tape measure.",
        board: {
          title: "A finding, written well",
          lines: [
            "Side setback: 6 ft proposed, 8 ft required (§ 17.20.030)",
            "Short by 2 ft. Does not comply.",
            "Name the rule. Give both numbers. Say the gap.",
          ],
        },
      },
      {
        check: {
          ask: "A rear setback is required to be 25 ft, and the plan shows 30 ft. Does it comply?",
          replies: [
            "No, it must be exactly 25",
            "Yes, a setback is a minimum",
            "Only with a variance",
            "No, it is 5 ft too deep",
          ],
          right: 1,
          why: "A setback is the least distance a building may stand from the line. Thirty feet is more than 25, so it complies.",
        },
      },
      {
        say: "The side setback fails by two feet, and the floor area is over FAR by 400 square feet. Those are real findings. Passing items need no comment.",
      },
      {
        say: "Now the mistakes. The first is measuring from the wrong place: a setback runs from the property line, not the curb, the sidewalk or the fence.",
      },
      {
        say: "The second is mixing up which area is counted. FAR counts all floors; coverage counts the footprint. The third is the wrong district, from an old map.",
      },
      {
        say: "The fourth is height. Codes say where to measure it: from the average ground level to the roof’s midpoint or top. Read how yours does it.",
      },
      {
        check: {
          ask: "A site plan measures the front setback from the street curb. What is wrong?",
          replies: [
            "Nothing: the curb is the front line",
            "It should be measured from the building’s center",
            "It should be measured from the property line",
            "It should be measured from the neighbor’s house",
          ],
          right: 2,
          why: "A setback is measured from the property line. The curb is usually inside the right-of-way, so it can make a setback look bigger than it is.",
        },
      },
      {
        say: "When a number can’t be checked, ask. If the plan is unclear, request a corrected drawing. Don’t guess and don’t approve what you can’t verify.",
      },
      {
        lab: {
          title: "The compliance table",
          at: 0,
          intro: "Come to the demonstration table. I have an application and the code’s page. We will check every line and sort pass from fail.",
          steps: [
            {
              do: "Check the side setback",
              ask: "The code needs 8 ft. The plan shows 6 ft. What is the finding?",
              replies: ["Fails, 2 ft short","Passes, it is close enough","Passes, setbacks are maximums"],
              right: 0,
              why: "Setbacks are minimums. Six is less than 8, so the building stands two feet too close to the side line.",
            },
            {
              do: "Check the lot coverage",
              ask: "The footprint is 3,200 sq ft on a 10,000 sq ft lot. Coverage max is 35%. Result?",
              replies: [
                "Passes: 3,200 is under 3,500",
                "Fails: 3,200 is over 3,000",
                "Fails: coverage must equal 35%",
              ],
              right: 0,
              why: "35 percent of 10,000 is 3,500. A footprint of 3,200 is under the maximum, which is 32 percent.",
            },
            {
              do: "Check the floor area",
              ask: "The plan shows 5,400 sq ft of floor. FAR max is 0.5. Result?",
              replies: [
                "Passes, 5,400 is under 10,000",
                "Fails: 5,000 is the most, so it is 400 over",
                "Passes, FAR is only a guide",
              ],
              right: 1,
              why: "0.5 × 10,000 = 5,000 sq ft of floor. The plan is 400 over, which is a real finding.",
            },
            {
              do: "Write the findings",
              see: "You list two failures: the side setback, 2 ft short, and floor area, 400 sq ft over. The rest passes. The applicant can redraw or ask for relief.",
            },
          ],
          record: "In your own words: which of the three limits are minimums and which are maximums?",
          after: "That is a real compliance review. Short, numbered, and checkable by anyone who reads it.",
        },
      },
      {
        solve: {
          title: "How far over FAR?",
          prompt: "A lot is 10,000 sq ft with a FAR limit of 0.5. The plan shows 5,400 sq ft of floor. By how many square feet does it exceed the limit?",
          answer: 400,
          unit: "square feet",
          hints: [
            "Find the most floor area allowed first.",
            "0.5 × 10,000 = 5,000. Then subtract from 5,400.",
          ],
          solution: "Allowed = 0.5 × 10,000 = 5,000 sq ft. Proposed 5,400 − 5,000 = 400 sq ft over.",
          after: "Four hundred feet is about one bedroom and a bath. Small, but the rule is the rule.",
        },
      },
      {
        say: "Last, check your own check. Redo each number a second way, and confirm you used the right district page and the current code.",
      },
      {
        explain: {
          ask: "In your own words: how do you check an application’s numbers, and what mistakes do you watch for?",
          look: ["minimum","maximum","property line","FAR","district"],
          model: "List each rule from the code beside the applicant’s number. Setbacks are minimums; coverage, FAR and height are maximums. Watch for measuring from the wrong place and for the wrong district.",
        },
      },
      {
        pause: "Any questions so far? Ask me anything — hold V to talk, or type it.",
      },
    ],
    recap: [
      "A compliance review lines up each rule from the code against the applicant’s number.",
      "Setbacks are minimums; coverage, FAR and height are maximums.",
      "Common errors: measuring from the curb, mixing coverage and FAR, the wrong district, and the way height is measured.",
      "Check your own work a second way, and ask when a number can’t be verified.",
    ],
    words: [
      {
        term: "compliance review",
        means: "checking a project’s numbers against the code, item by item",
      },
      {
        term: "site plan",
        means: "a drawing of a lot showing buildings, setbacks and parking",
      },
      {
        term: "property line",
        means: "the legal edge of a lot, where setbacks are measured from",
      },
      {
        term: "right-of-way",
        means: "land set aside for a street and its sidewalks and utilities",
      },
    ],
    homework: {
      deed: "Check a home’s numbers against its district rules",
      how: "1. Choose a lot near you and find its district and the code page. 2. Estimate the house’s setback from a public street view, or look up its lot size and building size on your county’s property site. 3. Make a two-column table: the code and the building. 4. Mark each line passes, fails or cannot tell. 5. Write one sentence on why a house may fail without being illegal (it may be older than the rule).",
    },
  },
  {
    id: "up101-9",
    title: "The zoning counter: answering a real question",
    minutes: 13,
    goals: [
      "Answer a resident’s “can I?” question from the code and cite it",
      "Tell what zoning decides from what other agencies decide",
      "Write a clear reply that promises nothing the code does not",
    ],
    steps: [
      {
        say: "Unit three is the job itself. Every planning office has a counter, a phone and an inbox, and the first thing a planner does is answer questions.",
        board: {
          title: "UP 101 · Lesson 9: The zoning counter",
          lines: [
            "A real question comes in",
            "Find the rule, cite the section",
            "Zoning is one approval of several",
            "Write the reply",
          ],
        },
      },
      {
        say: "Here is a real kind of question. Ms. Rivera lives in an R-2 house. She asks: can I run a licensed child care out of my home?",
      },
      {
        say: "Your tools are a planner’s usual three: the city’s zoning map, its parcel viewer, and the municipal code, posted online.",
      },
      {
        say: "First confirm the facts: is the address in R-2, is there an overlay? Then find the use in the code. Child care is often under “home occupations.”",
        board: {
          title: "Answering a question",
          lines: [
            "1. Confirm the parcel and its district",
            "2. Find the use in the use table or definitions",
            "3. Read the conditions word for word",
            "4. Say what the code allows, and cite the section",
          ],
        },
      },
      {
        say: "Say this city allows home occupations by right if three things hold: one employee from elsewhere, no outdoor storage, a sign under two square feet.",
        board: {
          title: "Conditions in section 17.20.040",
          lines: [
            "One employee who lives elsewhere",
            "No outside storage",
            "A sign under 2 square feet",
            "Read every condition word for word",
          ],
        },
      },
      {
        say: "Then the part newcomers forget. Zoning is only one approval. A child care home usually needs a state license too, and the city doesn’t issue it.",
      },
      {
        say: "List the other approvals so she isn’t surprised later. Building, fire and health rules are separate from zoning, and so is a state license.",
        board: {
          title: "Zoning is one approval of several",
          lines: [
            "Zoning: is the use allowed here?",
            "Building code: is the space safe?",
            "State or county license: is the operator approved?",
            "HOA or lease rules: private, not the city’s",
          ],
        },
      },
      {
        check: {
          ask: "A caller asks if her R-2 house may host a home business. The code allows it by right with conditions. What must your answer include?",
          replies: [
            "A promise that the business will succeed",
            "The conditions, the code section, and other approvals she may need",
            "Only the word yes",
            "A referral to a lawyer and nothing else",
          ],
          right: 1,
          why: "A good answer states the rule and its conditions, cites where it is written, and points out other approvals. A bare yes leaves her unprepared.",
        },
      },
      {
        say: "Be careful with promises. A planner can say what the code says today. A planner can’t promise a board will approve, or that the code won’t change.",
      },
      {
        say: "Many counters offer a zoning verification letter. It states a parcel’s district and the uses allowed, on a date. Banks and buyers ask for them.",
      },
      {
        say: "Planners also act under a code of ethics. The one from AICP, the planners’ institute, asks for honesty, fair treatment and clear information.",
      },
      {
        say: "That means the same answer for a developer and for a neighbor. Never hint at what a board will do, and never help one caller more than another.",
      },
      {
        check: {
          ask: "A developer and a neighbor both ask whether a shop is allowed on the same lot. What is right?",
          replies: [
            "Give the developer more detail since he pays fees",
            "Give both the same answer from the same code section",
            "Tell the neighbor to ask the developer",
            "Wait until a hearing to answer either",
          ],
          right: 1,
          why: "Public information is public. Planners answer everyone from the same sources and treat every caller alike. That fairness is what makes the office trusted.",
        },
      },
      {
        say: "Keep a record. Write the date, the parcel number, the code section you read, and what you said. If a question comes back in a year, you can show it.",
      },
      {
        lab: {
          title: "Answer three questions at the counter",
          at: 2,
          intro: "Come to the map table. Marco has three questions that came in today. For each, we will find the rule and say what we would tell the caller.",
          steps: [
            {
              do: "Read question one: a fence",
              ask: "A caller wants a 7-foot fence along her front yard. The code allows 4 ft in front yards. What do you say?",
              replies: [
                "Front-yard fences are limited to 4 ft; a taller one needs relief",
                "Seven feet is fine",
                "Fences are not covered by zoning",
              ],
              right: 0,
              why: "State the limit, cite the section and say what the options are. She may redesign, or ask whether a variance fits her situation.",
            },
            {
              do: "Read question two: a shed",
              see: "A caller asks for a 10-by-12 shed. The code lets sheds up to 120 sq ft stand 5 feet from the rear line without a permit. The caller’s plan fits. You tell him, cite the section and suggest he check the building rules.",
            },
            {
              do: "Read question three: a restaurant",
              ask: "A caller wants a restaurant in an R-2 district. The use table shows no restaurants there. What do you say?",
              replies: [
                "It is not allowed in R-2; options are another district or a rezoning request",
                "Restaurants are allowed everywhere",
                "You will have to approve it",
              ],
              right: 0,
              why: "Say it plainly and give the real next step. Don’t promise a rezoning will pass. Say how to ask for one, and who decides.",
            },
            {
              do: "Log the three answers",
              see: "You write the date, the parcel number, the code section and what you told each caller. A clean log protects the caller and the city.",
            },
          ],
          record: "In your own words: what are the three parts of a good counter answer?",
          after: "Rule, section, next step. You will say that sentence a thousand times in this work.",
        },
      },
      {
        code: {
          title: "Reply to Ms. Rivera",
          kind: "write",
          prompt: "Write a reply email of 80 to 150 words to Ms. Rivera. Her lot is zoned R-2. Section 17.20.040 allows home occupations by right with one nonresident employee, no outside storage and a sign under 2 square feet. A child care home also needs a state license, which the city does not issue. Cite the section, name the state license, offer a written zoning verification, and promise nothing about approval.",
          starter: "Dear Ms. Rivera, Yes, you can definitely run a daycare. I guarantee it will be approved. Thanks.",
          tests: [
            {
              name: "80 to 150 words",
              words: [80,150],
            },
            {
              name: "Names section 17.20.040",
              uses: "17\\.20\\.040",
            },
            {
              name: "Mentions the state license",
              uses: "state",
            },
            {
              name: "Offers a written verification",
              uses: "verification|in writing|letter",
            },
            {
              name: "Opens with a greeting",
              uses: "^(Dear|Hello|Hi) ",
              flags: "i",
            },
            {
              name: "Promises nothing",
              lacks: "guarantee|definitely|promise",
              flags: "i",
            },
          ],
          hints: [
            "Start with “Dear Ms. Rivera,” then say what section 17.20.040 allows and list its three conditions.",
            "Then say the state license is separate and the city does not issue it. Offer a zoning verification letter, and close politely.",
          ],
          solution: "Dear Ms. Rivera,\n\nThank you for your question. Your home is zoned R-2. Under section 17.20.040 of the city code, a home occupation is allowed by right if it has no more than one employee who lives elsewhere, no outside storage, and a sign under 2 square feet.\n\nA child care home also needs a license from the state, and the city does not issue it, so please contact the state licensing office early. The building and fire rules are separate as well.\n\nIf it would help, I can prepare a zoning verification letter for your parcel. Please let me know.\n\nSincerely,\nA planner",
          review: "The professor looks for the code section cited, the conditions stated plainly, other approvals named, and no promise about approval.",
          after: "Clear, honest, and it lets her plan her next steps. That is what the counter is for.",
        },
      },
      {
        note: {
          prompt: "Write the three parts of a good counter answer, in your own words.",
          example: "What the rule says, where it is written, and what she should do next.",
        },
      },
      {
        pause: "Any questions so far? Ask me anything — hold V to talk, or type it.",
      },
    ],
    recap: [
      "A counter answer says what the code allows, cites the section and gives the next step.",
      "Zoning is one approval among several: building, fire, health and state licenses are separate.",
      "Planners answer everyone alike, promise nothing about approvals and keep a record.",
      "A zoning verification letter states a parcel’s district and allowed uses on one date.",
    ],
    words: [
      {
        term: "home occupation",
        means: "a small business run from a home, allowed under set conditions",
      },
      {
        term: "verification letter",
        means: "a city letter stating a parcel’s zoning and allowed uses on a date",
      },
      {
        term: "code section",
        means: "the numbered part of the code where a rule is written",
      },
      {
        term: "by right",
        means: "allowed because it meets every rule; no vote needed",
      },
    ],
    homework: {
      deed: "Ask your city’s planning office one zoning question",
      how: "1. Think of a real question: a fence, a shed, a home business, or what is allowed on a lot you know. 2. Look in the city’s code online and find the section yourself first. 3. Write the answer you expect, with the section number. 4. Send the question to the planning office by email or phone. 5. Compare the reply with your answer. Keep both.",
    },
  },
  {
    id: "up101-10",
    title: "Writing a staff report that a board can use",
    minutes: 14,
    goals: [
      "Set out a request, the facts and the code tests in order",
      "Say which findings a variance needs and check them",
      "Write a recommendation with conditions",
    ],
    steps: [
      {
        say: "The staff report is a planner’s main product. It is how a board learns about a request, so today we build one from a real kind of case.",
        board: {
          title: "UP 101 · Lesson 10: The staff report",
          lines: [
            "The case",
            "The parts of a report",
            "Findings: the tests",
            "Recommendation and conditions",
          ],
        },
      },
      {
        say: "The case: Mr. Okafor owns a 50-by-120 foot lot in R-2. A creek runs along the back. He asks for a 6-foot reduction of the 25-foot rear setback.",
      },
      {
        say: "He wants to add a bedroom. The creek bank means the house can’t move forward, because the front setback and a slope stop it there.",
      },
      {
        say: "Reports follow one order, so boards always know where to look. Facts come before the argument, and the recommendation comes at the end.",
        board: {
          title: "Parts of a staff report",
          lines: [
            "1. Request: what the applicant asks for",
            "2. Background: the site, the zoning, the history",
            "3. Analysis: how the request meets the code’s tests",
            "4. Findings and recommendation, with conditions",
          ],
        },
      },
      {
        say: "Background is facts only: lot size, district, what stands there, and what neighbors have. No opinions yet.",
      },
      {
        say: "Analysis applies the code’s tests. For a variance, most codes ask the same four questions. Your code may word them differently.",
      },
      {
        say: "Each test is a finding. A finding is a short statement that the test is met, and why, with a fact behind it.",
        board: {
          title: "Typical variance findings",
          lines: [
            "A special condition of the lot, not the owner’s wish",
            "Not self-created by the owner",
            "No special privilege compared with neighbors",
            "No harm to neighbors or the public",
          ],
        },
      },
      {
        check: {
          ask: "Mr. Okafor’s lot has a creek bank at the back that limits where the house can go. Which finding does this support?",
          replies: [
            "No special privilege",
            "A special condition of the lot",
            "No harm to neighbors",
            "It was self-created",
          ],
          right: 1,
          why: "The creek bank is a physical feature of the land, not the owner’s preference. That is what the first finding asks for.",
        },
      },
      {
        say: "Be fair. If the facts fail a test, say so. A report that only argues one side loses the board’s trust and may lose in court.",
      },
      {
        say: "Cite every fact. Name the source in the report: a survey, a county record, a site visit, a department. A fact without a source is only a claim.",
      },
      {
        say: "Say you check the block. Four of six homes already stand closer to the rear line than 25 feet. That supports “no special privilege.”",
      },
      {
        say: "Now the recommendation. Staff may recommend approval, approval with conditions, or denial. Say which and tie it to the findings.",
      },
      {
        say: "Conditions are rules attached to an approval. Each should fix a real concern, be clear, and be something staff can check.",
        board: {
          title: "Good conditions",
          lines: [
            "The addition may not be taller than the existing house",
            "No part of the addition within 20 ft of the creek bank",
            "Drainage plan approved by staff before a permit",
            "Variance applies only to this addition",
          ],
        },
      },
      {
        check: {
          ask: "Which is the best condition for the approval?",
          replies: [
            "The owner must be a good neighbor",
            "No part of the addition may be within 20 ft of the creek bank",
            "The addition must look nice",
            "Staff may revisit this whenever they like",
          ],
          right: 1,
          why: "A good condition is specific and checkable. Twenty feet from a mapped bank can be measured. Vague conditions can’t be enforced.",
        },
      },
      {
        lab: {
          title: "Build the report in order",
          at: 0,
          intro: "Come to the demonstration table. I have the pieces of Mr. Okafor’s report on cards. We will lay them in the right order.",
          steps: [
            {
              do: "Lay the request card first",
              see: "It reads: reduce the rear setback from 25 feet to 19 feet to add a 12-by-14 bedroom. One sentence, with numbers.",
            },
            {
              do: "Add the background card",
              ask: "Which belongs in the background?",
              replies: [
                "The lot is 6,000 sq ft in R-2, with a creek along the rear",
                "The addition would be good for the neighborhood",
                "Staff recommends approval",
              ],
              right: 0,
              why: "Background is facts about the site. Opinion and recommendation come later, after the analysis.",
            },
            {
              do: "Add the analysis card",
              see: "It checks each finding, with a fact beside it: a creek bank, four of six neighbors already inside 25 feet, no objection from the fire department.",
            },
            {
              do: "Add the recommendation card",
              ask: "The four findings are met. What is the best recommendation?",
              replies: [
                "Approve with conditions tied to the creek and the drainage",
                "Deny, to be safe",
                "Approve with no conditions",
              ],
              right: 0,
              why: "When the tests are met, approval is supported. Conditions protect the creek and neighbors, and they show the board the risk was weighed.",
            },
          ],
          record: "In your own words: why do the facts come before the recommendation in a report?",
          after: "The board can follow your reasoning in two minutes. That is what a good report does.",
        },
      },
      {
        code: {
          title: "Write the recommendation",
          kind: "write",
          prompt: "Write the recommendation section, 60 to 130 words. The findings are met: a creek bank at the rear, four of six neighbors already inside 25 ft, no objection from the fire department. Recommend approval of a 6 ft rear setback reduction and attach two conditions, one about the creek and one about drainage.",
          starter: "I think the board should just approve it because he seems nice and obviously needs the room.",
          tests: [
            {
              name: "60 to 130 words",
              words: [60,130],
            },
            {
              name: "States a recommendation",
              uses: "recommend",
            },
            {
              name: "Refers to the findings",
              uses: "finding",
            },
            {
              name: "Names conditions",
              uses: "condition",
            },
            {
              name: "Mentions the creek and drainage",
              uses: "creek[\\s\\S]*drainage|drainage[\\s\\S]*creek",
              flags: "i",
            },
            {
              name: "No opinions in the first person",
              lacks: "\\bI think\\b|\\bI feel\\b|obviously|seems nice",
              flags: "i",
            },
          ],
          hints: [
            "Start with “Staff recommends approval of…” and name the 6 ft reduction.",
            "Say the findings are met and why, in one sentence. Then number two conditions: one about the creek and one about drainage.",
          ],
          solution: "Staff recommends approval of the request to reduce the rear setback from 25 feet to 19 feet, subject to the following conditions. The findings are met: the creek bank is a special condition of the lot, four of six neighboring homes already stand inside 25 feet, and the fire department has no objection.\n\nConditions: (1) No part of the addition may stand within 20 feet of the creek bank. (2) A drainage plan must be approved by staff before a building permit is issued.",
          review: "The professor looks for a clear recommendation, a link back to the findings, and conditions that are specific and can be checked.",
          after: "Specific, fair and short. A board member can read that between two other cases.",
        },
      },
      {
        explain: {
          ask: "In your own words: what are the parts of a staff report, and what does a finding do?",
          look: ["request","background","analysis","finding","recommendation"],
          model: "A report gives the request, the background facts, an analysis against the code’s tests, and a recommendation. A finding says a test is met, and gives the fact behind it.",
        },
      },
      {
        pause: "Any questions so far? Ask me anything — hold V to talk, or type it.",
      },
    ],
    recap: [
      "A staff report runs: request, background facts, analysis against the code, recommendation.",
      "Findings are short statements that a code test is met, with a fact behind each one.",
      "A recommendation is approval, approval with conditions, or denial, tied to the findings.",
      "Good conditions are specific, fix a real concern and can be checked by staff.",
    ],
    words: [
      {
        term: "finding",
        means: "a short statement, with a fact behind it, that a code test is met",
      },
      {
        term: "condition",
        means: "a rule attached to an approval, such as a limit or a required plan",
      },
      {
        term: "applicant",
        means: "the person or company asking for a permit or approval",
      },
      {
        term: "background",
        means: "the facts about the site and history, with no opinion",
      },
    ],
    homework: {
      deed: "Write a one-page mini staff report on a real agenda item",
      how: "1. Find a recent planning commission or zoning board agenda for your city and pick a small request. 2. Open its staff report if it is posted. 3. Write your own one page: request, background, analysis, recommendation. 4. Compare yours with the real one. 5. Note one thing the real report did that you didn’t.",
    },
  },
  {
    id: "up101-11",
    title: "Public notice and speaking at a hearing",
    minutes: 13,
    goals: [
      "Say how neighbors are told and how to take part",
      "Make a short, factual statement at a hearing",
      "Name the ethics rules for planners and for decision makers",
    ],
    steps: [
      {
        say: "A project isn’t only paperwork. It is also people. Today: how neighbors are told, how a hearing works, and how to speak so that you’re heard.",
        board: {
          title: "UP 101 · Lesson 11: Notice and the hearing",
          lines: ["Public notice","How a hearing runs","Speaking in two minutes","Ethics at the hearing"],
        },
      },
      {
        say: "Delphine, our neighborhood advocate, has a letter in her hand. A developer wants to build 24 apartments next to her home. She has two weeks.",
      },
      {
        say: "The law sets notice: a letter to nearby owners, a sign on the property and a paper notice. The distance, often a few hundred feet, varies.",
      },
      {
        say: "Notice has to come early enough to matter. Cities post agendas and staff reports online before the meeting. Learn where yours does.",
        board: {
          title: "How people find out",
          lines: [
            "Mailed letter to owners within a set distance",
            "A sign posted on the property",
            "A legal notice in a newspaper or website",
            "The agenda and staff report posted online",
          ],
        },
      },
      {
        say: "A hearing has a rhythm. Staff present first. Then the applicant. Then public comment. Then the board talks, and votes.",
      },
      {
        say: "Each speaker usually gets two or three minutes and a bell. Some boards ask you to sign a card, and to give your name and address.",
        board: {
          title: "At the podium",
          lines: [
            "Say your name and address for the record",
            "Speak to the board, not to the applicant",
            "Keep to your time; hand in written comments too",
            "Be respectful: you may need to work with these people again",
          ],
        },
      },
      {
        say: "Prepare for the bell. Read your statement aloud once with a timer. Two minutes is about 250 words at a normal pace, so cut what won’t fit.",
      },
      {
        check: {
          ask: "Where do you find what staff recommend, before the hearing?",
          replies: [
            "Only at the hearing",
            "In the staff report posted with the agenda",
            "In a letter from the developer",
            "You can’t see it until after the vote",
          ],
          right: 1,
          why: "Staff reports are public documents, posted days before. Read it first. It tells you what the board will be asked, and what staff found.",
        },
      },
      {
        say: "A strong statement fits in two minutes: who you are, your position, one or two facts, and one clear request.",
        board: {
          title: "Two minutes that work",
          lines: [
            "1. Name and where you live",
            "2. Your position: support, oppose, or support with changes",
            "3. One or two facts, not a list of fears",
            "4. One specific request, then thank the board",
          ],
        },
      },
      {
        say: "Specific beats loud. “Please move the trash enclosure from my bedroom windows” can be put in the record and acted on. “This is terrible” can’t.",
      },
      {
        say: "Boards can often change a project with conditions. The most useful public comment often suggests a condition, not only a no.",
      },
      {
        check: {
          ask: "Which statement is most useful to a board?",
          replies: [
            "This project is an insult to our street",
            "I live at 410 Birch. The trash area is 8 ft from my bedroom. I ask for it to move.",
            "Developers never listen",
            "Please just vote no",
          ],
          right: 1,
          why: "It gives a fact, a place and a request the board can write into a condition. Anger gives the board nothing to do.",
        },
      },
      {
        say: "Now ethics. Board members are supposed to decide on the record. Talking privately to one side before such a hearing is an ex parte contact.",
      },
      {
        say: "A member with a personal or money interest must step aside. That is a conflict of interest. Planners follow a code of ethics too.",
      },
      {
        check: {
          ask: "A planning commissioner owns a shop next to the project site. What should she do at the hearing?",
          replies: [
            "Vote, because she knows the area best",
            "Say her interest and step aside from the vote",
            "Lead the discussion",
            "Vote only if the neighbors agree",
          ],
          right: 1,
          why: "A financial interest means a conflict. She should say so on the record and not take part. That protects the decision from being thrown out later.",
        },
      },
      {
        code: {
          title: "Write a two-minute statement",
          kind: "write",
          prompt: "Write a statement of 110 to 220 words for a hearing. You live at 410 Birch Street, next to a proposed 24-unit building. The trash enclosure is planned 8 feet from your bedroom windows. Say who you are, your position, one fact, and ask the board to move the enclosure as a condition. Be respectful.",
          starter: "This is a disaster and the developers are liars. Vote no.",
          tests: [
            {
              name: "110 to 220 words",
              words: [110,220],
            },
            {
              name: "Gives name or address (Birch)",
              uses: "Birch",
            },
            {
              name: "Mentions the trash enclosure",
              uses: "trash",
            },
            {
              name: "Makes a specific request",
              uses: "\\bask\\b",
            },
            {
              name: "Asks for a condition",
              uses: "condition",
            },
            {
              name: "Thanks the board",
              uses: "thank",
              flags: "i",
            },
            {
              name: "No insults",
              lacks: "liar|disaster|idiot|stupid|insult",
              flags: "i",
            },
          ],
          hints: [
            "Open with “Good evening, my name is … and I live at 410 Birch Street.” Then give your position: support with a change.",
            "State the fact (8 feet from your bedroom windows), then “I ask that the board require, as a condition, that the enclosure move…”. End with thanks.",
          ],
          solution: "Good evening, members of the board. My name is Dana Lee, and I live at 410 Birch Street, next door to the proposed building.\n\nI support more homes in our neighborhood, and I support this project with one change. The plans place the trash enclosure 8 feet from my bedroom windows. Trucks will empty it early in the morning, and the smell and noise will reach my home every day.\n\nI ask that the board add a condition requiring the trash enclosure to move to the far side of the lot, at least 50 feet from any neighboring home. The developer’s plan has room for that on the east side.\n\nThank you for your time and for reading the staff report so carefully.",
          review: "The professor looks for a clear position, one concrete fact, a specific request framed as a condition, and a respectful tone.",
          after: "That statement can go straight into the record, and a board can act on every sentence.",
        },
      },
      {
        note: {
          prompt: "Write the four parts of a statement that works at a hearing, in your own words.",
          example: "Who I am; my position; one or two facts; one specific request.",
        },
      },
      {
        pause: "Any questions so far? Ask me anything — hold V to talk, or type it.",
      },
    ],
    recap: [
      "Neighbors are told by mailed letter, a posted sign and a legal notice; agendas and staff reports go online.",
      "A hearing runs staff, applicant, public comment, board discussion, vote.",
      "A good statement: who you are, your position, one or two facts, one specific request.",
      "Decision makers decide on the record and step aside from conflicts of interest.",
    ],
    words: [
      {
        term: "public notice",
        means: "the legal way neighbors and the public are told about a request",
      },
      {
        term: "public comment",
        means: "the time at a hearing when anyone may speak to the board",
      },
      {
        term: "ex parte contact",
        means: "private talk with a decision maker about a pending case",
      },
      {
        term: "conflict of interest",
        means: "a personal or money stake that bars someone from deciding",
      },
      {
        term: "the record",
        means: "everything said and filed in a case, which a decision must rest on",
      },
    ],
    homework: {
      deed: "Watch a planning meeting and write a two-minute statement",
      how: "1. Find a planning commission or council meeting video or live stream for your city. 2. Watch one item from staff presentation to vote, about 20 minutes. 3. Note how long speakers get and who spoke well. 4. Write your own two-minute statement on that item, with a request. 5. You don’t have to send it. Keep it as practice.",
    },
  },
  {
    id: "up101-12",
    title: "Due diligence: what can I build on this lot?",
    minutes: 14,
    goals: [
      "List the checks a buyer should make before buying a lot",
      "Work out how many homes a lot allows",
      "Write the findings as a short memo with limits stated",
    ],
    steps: [
      {
        say: "Last case of the unit. A client wants to buy a lot and build on it. Before she signs, someone must find what she can really build: due diligence.",
        board: {
          title: "UP 101 · Lesson 12: Due diligence on a lot",
          lines: [
            "The client’s question",
            "The checklist",
            "What the numbers allow",
            "A memo that states its limits",
          ],
        },
      },
      {
        say: "The client, Ms. Chen, asks: “Can I build a duplex on this lot?” It sits at 214 Alder Street, 9,000 square feet.",
      },
      {
        say: "Due diligence means checking before you commit. A buyer usually has a few weeks, called a study period, to look into the lot before the sale is final.",
      },
      {
        say: "Zoning is the first question, not the only one. Here are the checks a careful buyer or small developer makes, from the cheapest to the costliest.",
        board: {
          title: "The checklist",
          lines: [
            "Zoning district and use table",
            "Setbacks, coverage, FAR, height",
            "Overlays: flood, historic, steep slope, airport",
            "Utilities: water, sewer, power at the street",
            "Title, easements and survey (an attorney and surveyor)",
          ],
        },
      },
      {
        say: "Start with zoning. The lot is R-3. The use table shows a duplex as permitted by right. The code gives 2,500 sq ft of lot per dwelling unit.",
      },
      {
        say: "Nine thousand divided by 2,500 is 3.6, rounded down to 3. So the code would allow up to three homes, not only two. Check that against the setbacks.",
      },
      {
        check: {
          ask: "A lot is 7,500 sq ft in a district that needs 2,500 sq ft of lot per home. How many homes may be built?",
          replies: ["2","4","3","5"],
          right: 2,
          why: "7,500 ÷ 2,500 = 3 exactly. Lot area per home is only one limit, so you would still check setbacks and coverage.",
        },
      },
      {
        say: "Next, overlays. The FEMA Flood Map Service Center shows whether a lot lies in a mapped flood zone, which can limit building and raise insurance costs.",
      },
      {
        say: "Then utilities. Is there a water main and a sewer line at the street? If not, the cost of bringing them may decide the project.",
      },
      {
        say: "Check the lot’s history too. Are any permits open, or any violations on record? Many counties let you search these online by parcel number.",
        board: {
          title: "What to ask the city",
          lines: [
            "Permits on record for this parcel",
            "Open violations or past complaints",
            "Any pending rezoning or plan change nearby",
            "Planned street or utility work",
          ],
        },
      },
      {
        say: "Some things are not a planner’s to answer. Title, easements and boundaries need a title company, an attorney and a licensed surveyor.",
        board: {
          title: "Who answers what",
          lines: [
            "Planner: zoning, plan, process",
            "Flood map and utility offices: hazards, services",
            "Surveyor: boundaries and easements",
            "Attorney or title company: ownership and liens",
          ],
        },
      },
      {
        check: {
          ask: "Ms. Chen asks whether a neighbor has a right to cross her lot. Who should answer?",
          replies: [
            "The city planner",
            "An attorney or title company, with a survey",
            "The mapping office",
            "Her neighbor",
          ],
          right: 1,
          why: "Easements are legal rights recorded against the land. A planner doesn’t decide them. A title search and a survey show what exists.",
        },
      },
      {
        say: "Write it down for her. A short memo beats a long phone call. It says what you checked, what you found, and what you didn’t check.",
      },
      {
        say: "End the memo with what happens next: who she should call, in what order, and what each will cost her in time. A client wants steps, not only facts.",
      },
      {
        lab: {
          title: "The lot, layer by layer",
          at: 2,
          intro: "Come to the map table. We will put 214 Alder Street on the screen and run Ms. Chen’s checklist, one layer at a time.",
          steps: [
            {
              do: "Find the zoning",
              ask: "The district is R-3 and the use table shows a duplex as P. What does P mean?",
              replies: [
                "Permitted by right: no hearing needed for the use",
                "Prohibited",
                "Permit needed from the board",
              ],
              right: 0,
              why: "P in a use table usually means permitted. Check the code’s own key, because some codes use other letters.",
            },
            {
              do: "Turn on the flood layer",
              see: "The lot is outside the mapped flood zone, but the next lot to the east is inside it. You note that and recommend a flood certificate check as a precaution.",
            },
            {
              do: "Look at the utilities layer",
              ask: "A sewer main runs under Alder Street, but the water line is on the other side. What do you tell her?",
              replies: [
                "Ask the utility what connection costs and rules apply",
                "Utilities don’t matter to zoning, so ignore it",
                "Say the project is dead",
              ],
              right: 0,
              why: "A line close by is good news, but connection fees and distances vary. Ask the utility rather than guessing.",
            },
            {
              do: "Write the open items",
              see: "You list what you did not check: title, easements, boundary survey and soils. You name who can: a title company, a surveyor and an engineer.",
            },
          ],
          record: "In your own words: which checks does a planner do, and which belong to someone else?",
          after: "That is due diligence. The best memos are honest about what they did not check.",
        },
      },
      {
        solve: {
          title: "How many homes may Ms. Chen build?",
          prompt: "The lot is 9,000 sq ft in R-3, which requires 2,500 sq ft of lot per home. How many homes does the code allow on the lot?",
          answer: 3,
          unit: "homes",
          hints: [
            "Divide the lot by the area per home.",
            "9,000 ÷ 2,500 = 3.6. You can’t build 0.6 of a home.",
          ],
          solution: "9,000 ÷ 2,500 = 3.6. Round down, since a fraction of a home isn’t allowed: 3 homes.",
          after: "Three homes allowed, so the duplex she asked about leaves one unit’s worth of room unused.",
        },
      },
      {
        code: {
          title: "Write the memo",
          kind: "write",
          prompt: "Write a short memo of 90 to 160 words to Ms. Chen about 214 Alder Street. Say the lot is R-3 and 9,000 sq ft, a duplex is permitted by right, and the code’s lot-area rule allows up to 3 homes. Say you did not check title, easements or a survey, and name who can. Do not say she can definitely build.",
          starter: "Ms. Chen, you can definitely build a duplex there. No problem at all.",
          tests: [
            {
              name: "90 to 160 words",
              words: [90,160],
            },
            {
              name: "States the district",
              uses: "R-3",
            },
            {
              name: "Says up to 3 homes",
              uses: "\\b3\\b|three",
            },
            {
              name: "Says what was not checked",
              uses: "not checked|did not check|have not checked",
            },
            {
              name: "Names a surveyor or attorney",
              uses: "surveyor|attorney|title company",
            },
            {
              name: "No promises",
              lacks: "definitely|guarantee|no problem",
              flags: "i",
            },
          ],
          hints: [
            "Open with the lot, its district and size, then what the use table shows about duplexes.",
            "Add the arithmetic for three homes. Then a short list of what you did not check, and who can check it.",
          ],
          solution: "To: Ms. Chen\nRe: 214 Alder Street\n\n214 Alder Street is zoned R-3 and is 9,000 square feet. The use table lists a duplex as permitted by right. The code requires 2,500 square feet of lot per home, so it allows up to 3 homes on this lot. Setbacks, coverage and height still need to be checked against your design.\n\nI have not checked title, easements or the property boundaries. A title company or attorney can search title, and a licensed surveyor can mark the boundaries and any easements. I also recommend asking the water utility about connection costs.\n\nThis memo reflects the code as of today and is not a zoning verification letter.",
          review: "The professor looks for the facts stated, the arithmetic, honest limits on what was checked, and no promise that she can build.",
          after: "Facts, numbers and honest limits. A client can act on that, and a lawyer would be glad to see it.",
        },
      },
      {
        note: {
          prompt: "List the checks for a lot and who answers each, in your own words.",
          example: "Zoning: planner. Flood and utilities: those offices. Boundaries: surveyor. Title: attorney.",
        },
      },
      {
        pause: "Any questions so far? Ask me anything — hold V to talk, or type it.",
      },
    ],
    recap: [
      "Due diligence checks a lot before buying: zoning, overlays, utilities, then title and survey.",
      "Homes allowed by lot area = lot area ÷ area per home, rounded down; setbacks and coverage still apply.",
      "A planner answers zoning; surveyors, attorneys and utilities answer what belongs to them.",
      "A good memo states findings, the arithmetic, what wasn’t checked and who can check it.",
    ],
    words: [
      {
        term: "due diligence",
        means: "checking a property before you commit to buy or build",
      },
      {
        term: "easement",
        means: "a recorded right for someone to use part of your land, such as a utility",
      },
      {
        term: "survey",
        means: "a licensed surveyor’s map of a lot’s boundaries and easements",
      },
      {
        term: "study period",
        means: "the weeks a buyer has to check a property before the sale is final",
      },
      {
        term: "flood zone",
        means: "an area on the federal flood map at risk of flooding",
      },
    ],
    homework: {
      deed: "Write a due diligence memo on a lot near you",
      how: "1. Pick a vacant or underused lot near you. 2. Find its parcel number, zoning district and the use table. 3. Check the FEMA Flood Map Service Center (msc.fema.gov) for its flood zone. 4. Work out how many homes the lot-area rule allows. 5. Write a one-page memo with your findings, and list what you did not check and who could.",
      link: "https://msc.fema.gov/portal/home",
    },
  },
  {
    id: "up101-13",
    title: "Project: plan your block report",
    minutes: 12,
    goals: [
      "Choose a small study area you can really walk and look up",
      "List the questions the report will answer",
      "Set up the data sheet and the sources you will use",
    ],
    steps: [
      {
        say: "Unit four is yours. You will make one real thing: a block report, a two-page planning study of a few blocks near you. Today you plan it.",
        board: {
          title: "UP 101 · Lesson 13: Plan your block report",
          lines: [
            "The project: a two-page block report",
            "Choose a study area",
            "Write your questions",
            "Set up your data sheet",
          ],
        },
      },
      {
        say: "A block report asks: what does the code allow on these blocks, what is actually there, and what does the city’s plan want to happen?",
      },
      {
        say: "You will do it in four sittings. Today you plan it. Next you collect the facts. Then you check them. Last you finish and show it.",
      },
      {
        say: "The study area matters most. Too big and you will never finish. Pick one street face: 8 to 20 parcels you can see from the public sidewalk.",
        board: {
          title: "Choosing a study area",
          lines: [
            "8 to 20 parcels, on one or two blocks",
            "Close enough to walk in 20 minutes",
            "Mixed enough to be interesting: homes, a shop, a vacant lot",
            "Public sidewalks only; no trespassing",
          ],
        },
      },
      {
        say: "Good choices: your own street, the blocks around a bus stop, or beside a school. Pick a place you care about, since you will spend hours there.",
      },
      {
        check: {
          ask: "Which study area is best for a first block report?",
          replies: [
            "The whole city, so nothing is left out",
            "One street face of 12 parcels, a short walk from home",
            "A single house",
            "A lot you can’t see from any public sidewalk",
          ],
          right: 1,
          why: "Small and walkable is finishable, and twelve parcels give you enough variety to find patterns. One house tells little, and a whole city never gets done.",
        },
      },
      {
        say: "Write your questions before you collect anything. They keep you from drowning in data. Three or four are plenty.",
        board: {
          title: "Questions the report answers",
          lines: [
            "1. What districts and rules apply to these parcels?",
            "2. What is actually built there, and what use?",
            "3. Does anything stand outside the current rules?",
            "4. What does the plan say, and what would I suggest?",
          ],
        },
      },
      {
        say: "Now the sources. Your parcel viewer gives lot sizes and owners. The zoning map gives districts. The code gives the rules. The plan gives the vision.",
      },
      {
        say: "Add one more source: your own eyes. A short walk with a notebook tells you what no map does: how the street feels, where people walk, what’s empty.",
      },
      {
        say: "Mind privacy. Record buildings, not people. Don’t photograph residents, and don’t go on private land. The public sidewalk is your viewing point.",
      },
      {
        say: "Next is the data sheet. One row per parcel, the same columns for each. A sheet made now saves hours later. Use paper, a spreadsheet, or both.",
        board: {
          title: "Data sheet columns",
          lines: [
            "Address and parcel number",
            "Lot size (sq ft) and zoning district",
            "Current use and number of homes",
            "Building height, setbacks if you can tell",
            "Notes from the walk",
          ],
        },
      },
      {
        check: {
          ask: "Why write your questions before collecting data?",
          replies: [
            "The city requires it",
            "It lets you skip the walk",
            "They keep you collecting only what the report needs",
            "Questions make the report longer",
          ],
          right: 2,
          why: "Without questions, you gather everything and finish nothing. The questions tell you which columns to fill and which facts to leave out.",
        },
      },
      {
        say: "One more decision: when to walk. Daylight, a dry day, a quiet hour. Plan 30 to 45 minutes. Take a clipboard, a pen, and your phone for the map.",
      },
      {
        say: "End today with a one-paragraph plan. It says where, why, which questions, and which sources. If you can’t write it, the plan isn’t ready yet.",
      },
      {
        code: {
          title: "Write your project plan",
          kind: "write",
          prompt: "Write your project plan in 60 to 130 words. Name your study area (a street or blocks you know), say why you chose it, list three questions the block report will answer, and name two sources you will use. Use your real place, or make one up for practice.",
          starter: "I will study some blocks.",
          tests: [
            {
              name: "60 to 130 words",
              words: [60,130],
            },
            {
              name: "Names a study area",
              uses: "street|blocks?|avenue|road",
              flags: "i",
            },
            {
              name: "Gives a reason",
              uses: "because|chose|reason|since",
              flags: "i",
            },
            {
              name: "Lists questions",
              uses: "question",
              flags: "i",
            },
            {
              name: "Names sources",
              uses: "zoning map|parcel|code|plan|walk",
              flags: "i",
            },
            {
              name: "Three or more numbered or lettered questions",
              count: "\\(?[1-3][).]",
              min: 3,
            },
          ],
          hints: [
            "Start with where: “My study area is the north side of Alder Street, 12 parcels between 2nd and 4th.”",
            "Add a sentence on why you chose it, then number three questions, then name two sources, like the zoning map and a walk.",
          ],
          solution: "My study area is the north side of Alder Street between 2nd and 4th, about 12 parcels. I chose it because it is a ten-minute walk from my home and has houses, a corner shop and one vacant lot.\n\nThe block report will answer three questions: (1) What zoning district and rules apply to these parcels? (2) What is actually built there? (3) What does the city’s plan say should happen here?\n\nMy sources will be the city’s zoning map and parcel viewer, the zoning code, the comprehensive plan, and a walk along the sidewalk with a notebook.",
          review: "The professor looks for a small, specific study area, a real reason, three clear questions and named sources.",
          after: "That is a real project plan. Keep it. You will check your report against these questions at the end.",
        },
      },
      {
        note: {
          prompt: "Write the four sittings of the project in your own words and say when you will do each one.",
          example: "Plan today; collect Saturday; check Sunday; finish and share next week.",
        },
      },
      {
        pause: "Any questions so far? Ask me anything — hold V to talk, or type it.",
      },
    ],
    recap: [
      "A block report studies 8 to 20 parcels near you: the rules, what is built, and what the plan says.",
      "Choose a small walkable study area and write three or four questions before collecting anything.",
      "Sources: parcel viewer, zoning map, code, plan, and your own walk from the public sidewalk.",
      "Make the data sheet first: one row per parcel, the same columns for every row.",
    ],
    words: [
      {
        term: "study area",
        means: "the blocks or parcels a planning study looks at",
      },
      {
        term: "parcel viewer",
        means: "a web map that shows lot lines, sizes and owners",
      },
      {
        term: "data sheet",
        means: "a table with one row per parcel and the same columns for each",
      },
      {
        term: "comprehensive plan",
        means: "the city’s long-range plan for growth and land use",
      },
    ],
    homework: {
      deed: "Plan your block report: pick the area, questions and data sheet",
      how: "1. Choose a study area of 8 to 20 parcels you can see from a public sidewalk. 2. Write the plan paragraph from today’s writing desk and keep it. 3. Make the data sheet with columns for address, parcel number, lot size, district, use, homes and notes. 4. List the addresses on it, one per row. 5. Find your city’s zoning map, code and comprehensive plan, and save the links.",
    },
  },
  {
    id: "up101-14",
    title: "Project: collect the facts on your blocks",
    minutes: 13,
    goals: [
      "Look up each parcel’s district and lot size",
      "Observe what is built, from the public sidewalk",
      "Fill a data sheet clean enough to check",
    ],
    steps: [
      {
        say: "Today you fill the data sheet. Two kinds of facts: what the records say, and what you see. Keep them apart, and keep notes on where each came from.",
        board: {
          title: "UP 101 · Lesson 14: Collect the facts",
          lines: [
            "Records: parcel, lot size, district",
            "Observations: what is built, from the sidewalk",
            "Record the source of each fact",
            "Keep the sheet clean",
          ],
        },
      },
      {
        say: "Start at your desk. For each parcel, look up the parcel number, the lot size and the zoning district. Go row by row; it takes about an hour.",
      },
      {
        say: "If a record is missing or looks wrong, write “not found” and move on. Don’t fill a gap with a guess. You can ask the county about it later.",
      },
      {
        say: "Copy exactly what the record says, with the units. A lot size of 6,000 and 0.14 acre are the same lot, but mixing them down a column breaks your math.",
      },
      {
        say: "Save a screenshot or note of each lookup, with the date. Websites change, and your sources should still be there when someone asks.",
        board: {
          title: "Keeping the evidence",
          lines: [
            "Date of each lookup",
            "Which site or code page you used",
            "A screenshot of each district’s rules",
            "One folder, named for the project",
          ],
        },
      },
      {
        say: "Then the code. For each district on your sheet, open its page once and copy the key rules into a small second table.",
        board: {
          title: "A second table: the rules",
          lines: [
            "District name, such as R-2",
            "Minimum lot area, setbacks",
            "Coverage, FAR, height",
            "Permitted and conditional uses",
          ],
        },
      },
      {
        say: "Now the walk. Go in daylight and stay on the public sidewalk. Look at one parcel at a time and fill its row before moving to the next.",
      },
      {
        say: "Record what a person would see: a house or a shop, how many floors, how many front doors, whether there’s a driveway or a fence on the street.",
      },
      {
        check: {
          ask: "From the sidewalk you count three front doors on one house. What do you record?",
          replies: [
            "One home, since it is one building",
            "Three homes, without checking",
            "“3 doors, maybe 3 homes”, to confirm with records",
            "Nothing, because you can’t be sure",
          ],
          right: 2,
          why: "Record what you saw and say how sure you are. A house with three doors may be one home, a triplex or a house with a side entrance. Confirm later with records.",
        },
      },
      {
        say: "Keep facts and guesses apart. “Two floors” is a fact you saw. “Built around 1950” is a guess unless the county record says so.",
      },
      {
        say: "Count the things the report will use. Counts make a report real. A planner at a site visit keeps a tally, and so will you.",
        board: {
          title: "What to count",
          lines: [
            "Homes (or units) on each parcel",
            "Driveways and curb cuts along the street",
            "Street trees and sidewalk gaps",
            "Vacant lots and empty buildings",
            "Bus stops and crossings",
          ],
        },
      },
      {
        say: "Don’t photograph anyone. If someone asks what you are doing, say plainly that you are doing a class project on the neighborhood.",
      },
      {
        lab: {
          title: "Walk the block and fill the sheet",
          at: 1,
          intro: "Come to the model city. This block is made of wood, but we will study it like a real one. We will fill a row, parcel by parcel.",
          steps: [
            {
              do: "Fill the record columns for parcel 1",
              see: "The parcel viewer says 6,000 sq ft, district R-2, owner of record a household. You copy the parcel number and the units exactly.",
            },
            {
              do: "Walk past parcel 2",
              ask: "You see one door, two floors and a detached garage on parcel 2. What belongs in the use column?",
              replies: [
                "Single-family home, 2 floors, detached garage",
                "Duplex, confirmed",
                "Unknown, leave the row empty",
              ],
              right: 0,
              why: "Write what you saw plainly. If you aren’t sure of the legal use, add “to confirm” in the notes and check records later.",
            },
            {
              do: "Note parcel 3",
              see: "The lot is empty except weeds. You write: vacant, 7,200 sq ft, R-2, no building. Vacant lots matter to a block report, since they can be built on.",
            },
            {
              do: "Check parcel 4’s district",
              ask: "Parcel 4 is a corner shop, but the map says R-2, where shops are not listed. How do you record it?",
              replies: [
                "Shop, district R-2, possible nonconforming use, to confirm",
                "Change the district to match the shop",
                "Leave it out of the report",
              ],
              right: 0,
              why: "Never change a record to fit what you see. Write both, flag the mismatch, and check later. An old shop may be a legal nonconforming use.",
            },
            {
              do: "Total the counts",
              see: "Twelve parcels, 11 homes, 1 vacant lot, 1 corner shop, 14 driveways along the street, 2 street trees. Counts like these become your findings.",
            },
          ],
          record: "In your own words: why keep what the record says apart from what you saw?",
          after: "A clean sheet makes the next step easy. Mismatches are not errors, they are your findings.",
        },
      },
      {
        say: "Last, keep the sources. Beside each fact, note where it came from: the viewer, the code page, or your walk, and the date.",
      },
      {
        check: {
          ask: "A parcel viewer says a lot is 6,000 sq ft, but your tape estimate from the sidewalk says about 5,200. What do you write?",
          replies: [
            "5,200, since you saw it",
            "6,000, with a note that it differs from your estimate",
            "The average of the two",
            "Nothing, delete the row",
          ],
          right: 1,
          why: "Use the official record and note the doubt. A sidewalk estimate isn’t a survey. If it matters later, you can ask the county.",
        },
      },
      {
        explain: {
          ask: "In your own words: how do you keep a data sheet honest while you collect it?",
          look: ["record","observed","source","units","confirm"],
          model: "Copy records exactly with their units, write only what I saw as observation, keep a source beside each fact, and flag anything unsure to confirm later instead of guessing.",
        },
      },
      {
        pause: "Any questions so far? Ask me anything — hold V to talk, or type it.",
      },
    ],
    recap: [
      "Fill the sheet in two passes: records from your desk, observations from the public sidewalk.",
      "Copy records exactly, with units; write only what you saw as observation.",
      "Count what the report will use: homes, driveways, trees, vacant lots, bus stops.",
      "Note the source of every fact, and flag mismatches to confirm. They are findings, not errors.",
    ],
    words: [
      {
        term: "record",
        means: "an official fact, like a lot size or district, from the city or county",
      },
      {
        term: "observation",
        means: "something you saw yourself, such as floors or doors",
      },
      {
        term: "curb cut",
        means: "a place where the curb is lowered for a driveway",
      },
      {
        term: "vacant lot",
        means: "a parcel with no building on it",
      },
    ],
    homework: {
      deed: "Fill the data sheet for every parcel in your study area",
      how: "1. At your desk, fill the record columns for every parcel: number, lot size, district. 2. Open each district’s code page and fill the small rules table. 3. Walk the area on the public sidewalk in daylight, about 30 to 45 minutes. 4. Fill the use, homes and notes columns, and your counts. 5. Mark every mismatch for later and note your sources and the date. Stay off private land.",
    },
  },
  {
    id: "up101-15",
    title: "Project: check, test and improve your report",
    minutes: 13,
    goals: [
      "Check your numbers against the code and fix the mistakes",
      "Test what could be built by right on one lot",
      "Find the story your data tells",
    ],
    steps: [
      {
        say: "You have a full sheet. Now the part that makes it good: check it. One wrong number costs trust on every page, so we check before we write.",
        board: {
          title: "UP 101 · Lesson 15: Check and improve",
          lines: [
            "Re-check your numbers",
            "Test a what-if by right",
            "Find the pattern in the data",
            "Fix and note your limits",
          ],
        },
      },
      {
        say: "Start with a spot check. Pick three parcels at random and redo their rows from scratch, from the viewer and the code. If any differ, check them all.",
      },
      {
        say: "Next, units and arithmetic. Keep lot sizes in square feet all the way down, and check each sum a second way, such as on a calculator.",
      },
      {
        say: "Then check each parcel against its district’s rules, as in lesson 8. Mark each: complies, doesn’t, or can’t tell. Remember what each rule is.",
        board: {
          title: "Compliance check",
          lines: [
            "Setbacks: minimums. Coverage, FAR, height: maximums.",
            "Lot size: is it under the district’s minimum?",
            "Use: is it in the use table for this district?",
            "Mark each parcel: complies · doesn’t · can’t tell",
          ],
        },
      },
      {
        say: "When a building doesn’t fit the rules, don’t call it illegal. Many are older than the code. The word is nonconforming; say “appears to be.”",
      },
      {
        check: {
          ask: "Your sheet shows a house 3 ft from the side line in a district needing 5 ft. How should the report put it?",
          replies: [
            "The house violates the code",
            "The house appears to be nonconforming; it may predate the rule",
            "The owner broke the law",
            "Leave it out",
          ],
          right: 1,
          why: "You can’t know the permit history from the sidewalk. “Appears nonconforming” is honest and leaves room for the record. Accusing an owner is neither fair nor safe.",
        },
      },
      {
        say: "Now a what-if. Pick the biggest vacant or underused lot. Work out what could be built there by right, with no hearing, under today’s rules.",
        board: {
          title: "What-if test",
          lines: [
            "Pick the largest vacant or underused lot",
            "Use only today’s rules, with no hearing",
            "Show every step of the arithmetic",
            "Call it a thought experiment, never a design",
          ],
        },
      },
      {
        say: "Use lessons 5 to 7. Find the buildable box, the coverage cap, the FAR limit, and the homes the lot-area rule allows. Show your arithmetic.",
        board: {
          title: "What could be built by right",
          lines: [
            "Lot size and district",
            "Buildable area after setbacks",
            "Coverage cap and FAR total",
            "Homes by lot area and parking required",
          ],
        },
      },
      {
        say: "This is a thought experiment, not a design or advice. Say so in the report. The point is to show what the rules actually allow on your blocks.",
      },
      {
        say: "Then look for the pattern. Compare the parcels. Are there lots larger than the minimum? Many driveways and few trees? More parking than homes?",
      },
      {
        say: "Compare with the plan. If the plan wants walkable and mixed-use here, but the zoning allows only single homes, that gap is a real finding.",
      },
      {
        solve: {
          title: "Net density of your study area",
          prompt: "A study area has 14 homes on parcels totaling 87,120 square feet. One acre is 43,560 sq ft. What is the net density in homes per acre?",
          answer: 7,
          unit: "homes per acre",
          hints: ["First turn the total lot area into acres.","87,120 ÷ 43,560 = 2 acres. Then 14 ÷ 2."],
          solution: "87,120 ÷ 43,560 = 2 acres. 14 homes ÷ 2 acres = 7 homes per acre, net.",
          after: "Seven per acre is typical of a neighborhood of small single-family lots. Say net, since streets are not counted.",
        },
      },
      {
        check: {
          ask: "Your blocks have 7 homes per acre, and the plan says it wants “walkable, mixed-use” here. What is the useful finding?",
          replies: [
            "The plan is wrong",
            "The zoning may need to change before the plan’s vision can happen",
            "The data is wrong",
            "Density does not matter",
          ],
          right: 1,
          why: "Plans state the goal, and zoning is the law. When they differ, someone has to decide which should change. That gap is what a block report is for.",
        },
      },
      {
        say: "Ask for a second pair of eyes. Show your sheet to a friend or a family member. Ask: what is unclear, and what surprises you?",
      },
      {
        say: "Fix what you find, and list what you could not check. A short list of limits makes the report more believable, not less.",
      },
      {
        explain: {
          ask: "In your own words: how do you check a report before you share it?",
          look: ["spot check","units","nonconforming","by right","limits"],
          model: "Redo a few rows from scratch, check units and arithmetic, compare each parcel to the rules and say appears nonconforming when unsure, test one what-if by right, ask someone to read it, and list my limits.",
        },
      },
      {
        pause: "Any questions so far? Ask me anything — hold V to talk, or type it.",
      },
    ],
    recap: [
      "Spot-check three parcels from scratch; if any differ, check them all. Check units and arithmetic twice.",
      "Mark each parcel complies, doesn’t, or can’t tell, and say “appears to be nonconforming” when unsure.",
      "A what-if shows what the rules allow by right. It is a thought experiment, not a design or advice.",
      "Look for the pattern and any gap between the plan and zoning; list your limits.",
    ],
    words: [
      {
        term: "spot check",
        means: "redoing a few items from scratch to see if the rest can be trusted",
      },
      {
        term: "nonconforming",
        means: "legal when built, but not meeting rules adopted later",
      },
      {
        term: "what-if",
        means: "a test of what could be built under today’s rules",
      },
      {
        term: "net density",
        means: "homes per acre counting only the lots",
      },
    ],
    homework: {
      deed: "Check your report’s numbers and run one what-if by right",
      how: "1. Redo three parcels from scratch and fix any difference. 2. Check units and re-add your totals. 3. Mark each parcel complies, doesn’t, or can’t tell against its rules. 4. Pick the largest vacant or underused lot and work out its buildable area, coverage cap, FAR total and homes by lot area. Show the arithmetic. 5. Find the net density, then ask one person to read your sheet and note two questions.",
    },
  },
  {
    id: "up101-16",
    title: "Project: finish, share and use your report",
    minutes: 14,
    goals: [
      "Write the two-page report and a clear summary",
      "Share it with the right people and say it in two minutes",
      "Put it on a résumé and know what to learn next",
    ],
    steps: [
      {
        say: "Last lesson, last sitting. You have checked data and a what-if. Now you turn them into a report, share it, and make it count for you.",
        board: {
          title: "UP 101 · Lesson 16: Finish and share",
          lines: [
            "Two pages: summary first",
            "The parts of the report",
            "Sharing it with people who can use it",
            "Putting it on a résumé; what next",
          ],
        },
      },
      {
        say: "Put the answer first. A busy reader gives you ten seconds. The top of page one says what you found, what it means, and what you suggest.",
      },
      {
        say: "Two pages is enough. A map, one table, three findings, one suggestion, and your limits. Cut everything else.",
        board: {
          title: "The two-page report",
          lines: [
            "Top: summary, three sentences with a number",
            "Map of the study area and a table of the parcels",
            "Three findings, each with a number",
            "One suggestion, small and specific",
            "Limits: what you did not check",
          ],
        },
      },
      {
        say: "Findings are facts with numbers: “Of 12 parcels, 9 are single-family homes and 1 is vacant at 7,200 sq ft.” They’re not feelings.",
      },
      {
        say: "Your suggestion should be small and specific, like “allow corner shops in the R-2 district on this block,” not “fix the neighborhood.”",
      },
      {
        check: {
          ask: "Which is the strongest finding for the report?",
          replies: [
            "The block feels unsafe",
            "Eleven of 12 parcels have driveways onto the street, and there are only 2 street trees",
            "People should walk more",
            "The zoning is bad",
          ],
          right: 1,
          why: "It is specific, countable and checkable. Anyone can verify it with a walk. Feelings and slogans can’t be checked, so they don’t persuade a planner.",
        },
      },
      {
        say: "Add one sentence on limits. “This report is a student study. It isn’t a zoning verification, and it is not legal advice.” Honest limits build trust.",
      },
      {
        say: "Now share it. A report in a drawer helps no one. Find the people who can use it, and ask for something specific.",
        board: {
          title: "Who could use it",
          lines: [
            "Your neighborhood association or block group",
            "The city planning office: a question or a comment",
            "A planning commission agenda item you follow",
            "A teacher, a mentor or a local planner",
          ],
        },
      },
      {
        say: "If you send a comment to the city, keep it short and kind. Attach the report, give your name, and make one request or ask one question.",
      },
      {
        say: "Practice saying it in two minutes. What you studied, the three findings, your suggestion. If you can say it aloud, you understand it.",
      },
      {
        check: {
          ask: "You are asked to describe your project in an interview. What goes first?",
          replies: [
            "A long list of every parcel",
            "What you studied and the main finding with its number",
            "An apology for being new",
            "A joke",
          ],
          right: 1,
          why: "Lead with the question and the answer. A number makes it concrete, and it shows you can finish something real. Details come only if they ask.",
        },
      },
      {
        say: "Now put it to work. A project is proof of skill, which is worth more to an employer than a line saying you took a class.",
        board: {
          title: "On a résumé or portfolio",
          lines: [
            "A résumé line: Studied zoning on 12 parcels; found 9 of 12 …",
            "A portfolio: the two-page PDF and your map",
            "In an interview: the question, the finding, the number",
            "Ask permission before posting anything about others",
          ],
        },
      },
      {
        say: "What next? Geographic Information Systems, to make the maps yourself. Then transportation, housing and public process, in this hall’s next classes.",
      },
      {
        say: "Planning careers often need a degree, and the AICP certification comes later. Your project already shows you can do the first step.",
      },
      {
        code: {
          title: "Write the summary",
          kind: "write",
          prompt: "Write the summary paragraph of your report in 80 to 140 words. Say what you studied, give at least one number, state one finding and make one specific recommendation. Use your own data, or make up believable numbers for practice. No vague words like “maybe.”",
          starter: "I think the neighborhood is kind of nice but maybe could be better.",
          tests: [
            {
              name: "80 to 140 words",
              words: [80,140],
            },
            {
              name: "Includes a number",
              uses: "\\d",
            },
            {
              name: "Says what was studied",
              uses: "parcels?|blocks?|study area",
              flags: "i",
            },
            {
              name: "States a finding",
              uses: "found|finding|shows",
              flags: "i",
            },
            {
              name: "Makes a recommendation",
              uses: "recommend|suggest",
              flags: "i",
            },
            {
              name: "No hedging words",
              lacks: "I think|maybe|kind of|sort of",
              flags: "i",
            },
          ],
          hints: [
            "Open with what you studied and how many parcels: “I studied 12 parcels on Alder Street…”",
            "Then one finding with a number, then “I recommend…” and one specific change.",
          ],
          solution: "I studied 12 parcels on the north side of Alder Street, between 2nd and 4th, using the city’s zoning map, the parcel viewer, the zoning code and a walk along the public sidewalk. All 12 are zoned R-2. I found that eleven are single-family homes, and one is a vacant lot of 7,200 square feet. The net density is 7 homes per acre. The city’s plan calls for walkable, mixed-use streets here, but the R-2 district does not list shops, so the plan cannot be carried out under the current zoning. I recommend that the city consider allowing small corner shops in R-2 on this street. This is a student study and not a zoning verification.",
          review: "The professor looks for a clear opening, a number, a finding, a specific recommendation and honest limits, with no hedging.",
          after: "That paragraph is the report in miniature. A busy planner can act on it in ten seconds.",
        },
      },
      {
        lab: {
          title: "Present it in two minutes",
          at: 0,
          intro: "Come to the demonstration table. I will stand where the commission sits, and you will give me your two minutes. We will tune it step by step.",
          steps: [
            {
              do: "Open with your question and place",
              see: "You say: “I studied 12 parcels on Alder Street. I asked what the code allows, what is built, and what the plan wants.” Ten seconds, no apology.",
            },
            {
              do: "Give the first finding",
              ask: "Which finding should you lead with?",
              replies: [
                "The one with the clearest number and most impact",
                "The one you found first",
                "The most complicated one",
              ],
              right: 0,
              why: "A listener keeps the first thing and forgets the third. Lead with the finding that has a number and that matters most.",
            },
            {
              do: "Make the recommendation",
              see: "You say: “I suggest allowing small corner shops here.” One sentence, one change, no list of ten.",
            },
            {
              do: "Take a question",
              ask: "Someone asks something you didn’t check. What do you say?",
              replies: [
                "“I didn’t check that. Here’s how I would find out.”",
                "Make up an answer",
                "Say the question is not important",
              ],
              right: 0,
              why: "Honesty about limits builds trust. Offering a way to find out shows you know how the work is done.",
            },
          ],
          record: "In your own words: write your two-minute opening in one sentence.",
          after: "Opening, finding, recommendation, honest limits. You can give that talk anywhere.",
        },
      },
      {
        note: {
          prompt: "Write the résumé line for your project in one sentence, with a number in it.",
          example: "Studied zoning on 12 blocks near my home; found 11 of 12 parcels are single homes and wrote a two-page report with one recommendation.",
        },
      },
      {
        pause: "Any questions so far? Ask me anything — hold V to talk, or type it.",
      },
    ],
    recap: [
      "Put the answer first: a two-page report with a summary, a map, a table, three findings, one suggestion and your limits.",
      "Findings are facts with numbers; the recommendation is small and specific.",
      "Share it with people who can use it: a neighborhood group, the planning office, a teacher, a mentor.",
      "On a résumé or in an interview, lead with the question, the finding and the number.",
    ],
    words: [
      {
        term: "finding",
        means: "a fact with a number that your study turned up",
      },
      {
        term: "recommendation",
        means: "one small, specific change you suggest, based on the findings",
      },
      {
        term: "portfolio",
        means: "a collection of your work to show to others",
      },
      {
        term: "limits",
        means: "what a report did not check or cannot claim",
      },
    ],
    homework: {
      deed: "Finish your block report and share it with one person",
      how: "1. Write the two-page report: summary, map, parcel table, three findings, one suggestion, limits. 2. Write the summary paragraph from today’s writing desk. 3. Practice saying it in two minutes aloud, once with a timer. 4. Send it to one real person who could use it, such as a neighbor, a teacher, or the planning office, and make one specific request. 5. Add one résumé line and save the PDF in a folder called portfolio.",
    },
  },
];

export const EXAM = [
  {
    ask: 'A town grew mostly along its streetcar lines, then spread widely in the 1950s. What was the main cause of the later spread?',
    replies: [
      'Cars and highways let people live far from where they worked',
      'Streetcars were banned',
      'Zoning forced large lots',
      'Cities ran out of land downtown',
    ],
    right: 0,
    why: 'The car freed people from the tracks and the walking radius. Highways made long trips fast, so homes could spread in every direction.',
  },
  {
    ask: 'A planner recommends against a rezoning; the planning commission recommends approval; the council approves. Who made the legal decision?',
    replies: ['The planner', 'The council', 'The planning commission', 'The applicant'],
    right: 1,
    why: 'The council has the legal power to rezone. Staff and the commission advise. This is why persuading the deciding body matters.',
  },
  {
    ask: 'A district has 18,000 people on 600 acres, streets and parks included. What is the gross density?',
    replies: ['3 people per acre', '10 people per acre', '30 people per acre', '300 people per acre'],
    right: 2,
    why: '18,000 ÷ 600 = 30 people per acre. Gross density divides by all the land, streets and parks included.',
  },
  {
    ask: 'Which item in a comprehensive plan is an action?',
    replies: [
      'A safe, welcoming city',
      'Housing for all ages',
      'Healthy neighborhoods',
      'Rebuild 12 miles of sidewalk by 2030',
    ],
    right: 3,
    why: 'An action can be done, assigned and checked. The others are broad hopes. Twelve miles by 2030 gives a number and a date.',
  },
  {
    ask: 'A city of 25,000 grows 3% a year. Which is the best estimate of its population in 5 years (1.03^5 ≈ 1.16)?',
    replies: ['26,250', '29,000', '32,000', '75,000'],
    right: 1,
    why: '25,000 × 1.16 = 29,000. Growth compounds, so 3% over 5 years is about 16%, a bit more than 5 × 3%.',
  },
  {
    ask: 'The plan shows “mixed use” along Elm Street. The zoning there is R-1. Which is true?',
    replies: [
      'Shops are now allowed on Elm Street',
      'The plan automatically replaces the zoning',
      'The plan is invalid',
      'Nothing changes until the zoning is amended',
    ],
    right: 3,
    why: 'Zoning is the binding law. The plan states where the city wants to go. The council still has to rezone, and the plan gives a reason to do so.',
  },
  {
    ask: 'A lot is 80 ft wide and 100 ft deep. Setbacks: front 20, sides 10 each, rear 20. What is the buildable area?',
    replies: ['3,600 sq ft', '4,800 sq ft', '6,000 sq ft', '8,000 sq ft'],
    right: 0,
    why: 'Width 80 − 20 = 60. Depth 100 − 20 − 20 = 60. 60 × 60 = 3,600 sq ft. The lot is 8,000 sq ft, but setbacks remove a lot of it.',
  },
  {
    ask: 'A lot is 10,000 sq ft and the FAR limit is 0.8. A builder wants 3 floors of 3,000 sq ft each. Is it allowed?',
    replies: [
      'Yes, since the footprint is under the lot',
      'Yes, since FAR doesn’t count upper floors',
      'No: 9,000 sq ft of floor exceeds the 8,000 allowed',
      'No: FAR must be a whole number',
    ],
    right: 2,
    why: 'FAR counts all floors. 0.8 × 10,000 = 8,000 sq ft of floor allowed, but 3 × 3,000 = 9,000. It is 1,000 over, even though the footprint is small.',
  },
  {
    ask: 'A use table shows a veterinary clinic as C in the C-1 district. What does the C mean?',
    replies: [
      'It is allowed after a hearing, possibly with conditions',
      'It is allowed by right',
      'It is banned',
      'It needs a rezoning',
    ],
    right: 0,
    why: 'C stands for conditional use. The board can add conditions, like hours or noise screening, and may also deny it if the code’s tests are not met.',
  },
  {
    ask: 'A homeowner on an oddly shaped corner lot needs 4 feet less side setback to fit a modest addition. Which request fits?',
    replies: ['A rezoning', 'A text change to the entire code', 'A variance', 'No approval is needed'],
    right: 2,
    why: 'A dimension, one lot, a hardship from the land’s shape: a textbook variance. Rezoning would change the whole district.',
  },
  {
    ask: "A corner lot is 80 ft wide on its front street and 100 ft deep. Front 20, street side 12, interior side 6, rear 20. What is the buildable area?",
    replies: ["4,800 sq ft","3,000 sq ft","3,720 sq ft","4,320 sq ft"],
    right: 2,
    why: "Width 80 − 12 − 6 = 62. Depth 100 − 20 − 20 = 60. 62 × 60 = 3,720 sq ft. Using the interior side on both sides gives the wrong width.",
  },
  {
    ask: "A lot is 8,000 sq ft with coverage 40%, FAR 0.5, and a two-story house of equal floors. What is the largest size of one floor, ignoring setbacks?",
    replies: ["2,000 sq ft","3,200 sq ft","4,000 sq ft","1,600 sq ft"],
    right: 0,
    why: "FAR allows 0.5 × 8,000 = 4,000 sq ft in all, so 2,000 on each of 2 floors. Coverage would allow 3,200, so FAR is the tighter limit.",
  },
  {
    ask: "A lot is in R-1 and also in a floodplain overlay. Which statement is right?",
    replies: [
      "Only the R-1 rules apply",
      "Only the overlay rules apply",
      "The overlay replaces the district",
      "Both apply, and the code says which controls if they conflict",
    ],
    right: 3,
    why: "An overlay adds rules to the base district. You follow both, and where they conflict you follow the code’s statement of which controls.",
  },
  {
    ask: "A building has 18 apartments. The code requires 1.5 parking spaces per apartment and rounds fractions up. How many spaces?",
    replies: ["18","27","28","30"],
    right: 1,
    why: "18 × 1.5 = 27 exactly, so there is nothing to round. Check the ratio against the right district and use before you multiply.",
  },
  {
    ask: "A 12,000 sq ft lot needs 3,000 sq ft of lot per home. How many homes does the code allow?",
    replies: ["3","5","4","36"],
    right: 2,
    why: "12,000 ÷ 3,000 = 4 homes. Setbacks, coverage and parking still apply, so lot area per home is only one test.",
  },
  {
    ask: "A site plan measures the front setback from the street curb. What is the problem?",
    replies: [
      "Setbacks are measured from the property line, not the curb",
      "The curb is too close to the lot",
      "The curb is fine; setbacks use the curb",
      "Setbacks are not measured at all",
    ],
    right: 0,
    why: "A setback is measured from the property line. The curb is inside the street’s right-of-way, so measuring from it can make a setback look larger than it is.",
  },
  {
    ask: "Staff write the recommendation section of a variance report. What makes it strongest?",
    replies: [
      "A personal opinion on the applicant",
      "A list of every neighbor’s feelings",
      "A promise that the board will agree",
      "A clear recommendation tied to the findings, with specific conditions",
    ],
    right: 3,
    why: "Boards need a decision they can act on, a reason, and conditions staff can check. Opinions and promises give them nothing to rely on.",
  },
  {
    ask: "A caller asks whether she may open a shop in her R-2 home. What is the best reply from the counter?",
    replies: [
      "Yes, it will be fine",
      "State what the code allows, cite the section, name other approvals, and offer a written verification",
      "Tell her to ask a lawyer and hang up",
      "Say it depends on the board’s mood",
    ],
    right: 1,
    why: "A good answer states the rule and its conditions, cites where it is written and points to other approvals, without promising approval.",
  },
  {
    ask: "You have two minutes at a hearing. Which opening is most useful to the board?",
    replies: [
      "“I live at 410 Birch. The trash area is 8 ft from my bedroom. I ask that it be moved.”",
      "“This project is a disgrace.”",
      "“Developers never listen.”",
      "“I have many things to say.”",
    ],
    right: 0,
    why: "It gives a name, a fact and a request the board can write into a condition. Anger and vagueness give the board nothing to act on.",
  },
  {
    ask: "Your block report finds a house 3 ft from a side line where 5 ft is required. What is the best wording?",
    replies: [
      "The owner broke the law",
      "Leave it out of the report",
      "The house is illegal and should be fined",
      "The house appears to be nonconforming and may predate the rule; confirm with the city",
    ],
    right: 3,
    why: "From the sidewalk you can’t know the permit history. “Appears nonconforming” is fair and honest, and it names the next step.",
  },
];
