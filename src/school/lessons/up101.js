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
];
