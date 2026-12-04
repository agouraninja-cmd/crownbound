// RE 302 — Real Estate Development. Professor Bayo Oyelaran, the Model
// Apartment, in the Land Office. Four lessons and the final test; the shape is
// written at the top of ./index.js. Stations: 0 the demonstration table, 1 the
// leasing desk (Rosa), 2 the model unit (Hector, the utility closet).

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 're302-1',
    title: 'The idea and the site: market, zoning, due diligence',
    minutes: 14,
    goals: [
      'Test an idea against the market before spending real money',
      'Use zoning numbers (FAR, setbacks, density) to size what a site can hold',
      'List the due diligence checks that come before closing on land',
    ],
    steps: [
      {
        say: 'Every building was once a vacant lot and an idea. Developers are the people who can tell a good idea from a good story, and today we learn how.',
        board: {
          title: 'RE 302 · Lesson 1: The Idea and the Site',
          lines: [
            'Is there demand? The market study',
            'What may be built? Zoning',
            'What lies under and around the site?',
            'Due diligence before you commit',
          ],
        },
      },
      { say: 'Do this in order. A cheap site with no demand is still a bad deal, and a perfect market with the wrong zoning is a dead end.' },
      { say: 'I got into development by accident. The building where I worked nights had a parking lot next to it. I started asking what else the lot could be.' },
      {
        say: 'Start with the market. Developers ask four questions before they fall in love with a site.',
        board: {
          title: 'The market study',
          lines: [
            'Demand: jobs and population growing or shrinking?',
            'Rents and vacancy of comparable buildings',
            'Supply: what is already under construction nearby?',
            'Absorption: how many units rent per month?',
          ],
        },
      },
      {
        lab: {
          title: 'Reading the market from the comps',
          at: 1,
          intro: 'Come to the leasing desk. Rosa has a comp sheet for the neighborhood where we might build. Let’s see what the market says.',
          steps: [
            {
              do: 'Read the three nearby buildings',
              see: 'Building X: rent $2.10 per sq ft a month, 4% vacant. Building Y: $2.05, 5% vacant. Building Z, much older: $1.60, 12% vacant.',
            },
            {
              do: 'Interpret the newer buildings',
              ask: 'The two newer buildings are nearly full at higher rents. What does that suggest?',
              replies: ['Demand for new apartments here exceeds supply', 'Renters here dislike new buildings', 'The market is oversupplied'],
              right: 0,
              why: 'Low vacancy and strong rents in comparable, newer buildings are the classic sign of unmet demand. Z’s weaker numbers show that age and quality matter.',
            },
            {
              do: 'Check what is coming',
              see: 'The planning office’s list shows 300 apartments under construction within a mile. All will finish during our building’s first year of leasing.',
            },
            {
              do: 'Decide what the pipeline means',
              ask: 'The market absorbs about 25 new units a month. 300 are coming. What should the pro forma assume?',
              replies: ['Nothing, since demand is strong', 'Slower lease-up and possibly concessions', 'Higher rents to stand out'],
              right: 1,
              why: '300 ÷ 25 is 12 months of demand already spoken for by other buildings. Ours will compete for the same renters, so plan for a slower fill and perhaps free rent.',
            },
          ],
          record: 'In your own words: why does supply under construction matter as much as current vacancy?',
          after: 'Exactly. The buildings you see are the market of yesterday. The ones under construction are the market you will open into.',
        },
      },
      {
        say: 'Next, what the law lets you build. Zoning is the city’s rulebook for each parcel. Learn its handful of numbers and you can size a site in minutes.',
        board: {
          title: 'What zoning controls',
          lines: [
            'Use: what activities are allowed',
            'Density: units per acre, or floor area ratio (FAR)',
            'Height, setbacks, lot coverage, parking',
            'Overlays can add rules on top of the base zone',
          ],
        },
      },
      {
        say: 'FAR is floor area ratio: total building floor area divided by lot area. A FAR of 2.0 on a 40,000-square-foot lot allows 80,000 square feet.',
        board: {
          title: 'Sizing a site',
          lines: [
            'Lot 40,000 sf × FAR 2.0 = 80,000 sf gross',
            'Efficiency 85%: halls and stairs eat the rest',
            '80,000 × 0.85 = 68,000 sf rentable',
            '68,000 ÷ 850 sf per unit = 80 units',
          ],
        },
      },
      {
        check: {
          ask: 'A lot is 20,000 sq ft and zoned for a FAR of 3.0. How much total building floor area is the most it allows?',
          replies: ['20,000 sq ft', '30,000 sq ft', '60,000 sq ft', '66,667 sq ft'],
          right: 2,
          why: 'FAR × lot area = 3.0 × 20,000 = 60,000 sq ft. Height and setback rules may stop you short of it, but FAR sets the ceiling on area.',
        },
      },
      { say: 'The numbers are only a ceiling. A good designer then fits real units, stairs, parking and a fire truck’s turning circle inside it.' },
      { say: 'Zoning can bind in other ways. Setbacks keep buildings back from the lot lines. A height cap or a parking rule can limit the units before FAR does.' },
      {
        say: 'The best use of a site must pass four tests, called highest and best use. Zoning is only the first. Pass all four, or the idea is not ready.',
        board: {
          title: 'Highest and best use',
          lines: [
            '1. Legally permissible: zoning and covenants allow it',
            '2. Physically possible: soil, slope, size, access',
            '3. Financially feasible: it earns more than it costs',
            '4. Maximally productive: the best of those that pass',
          ],
        },
      },
      {
        solve: {
          title: 'How many apartments fit?',
          prompt: 'A lot is 30,000 sq ft. Zoning allows a FAR of 2.5. About 80% of the floor area will be rentable, and the average unit is 800 sq ft. How many units fit?',
          answer: 75,
          unit: 'units',
          hints: [
            'First the total floor area: lot area × FAR.',
            '30,000 × 2.5 = 75,000 sq ft. Take 80% of it, then divide by 800.',
          ],
          solution: 'Gross area = 30,000 × 2.5 = 75,000 sq ft. Rentable = 0.80 × 75,000 = 60,000 sq ft. Units = 60,000 ÷ 800 = 75.',
          after: 'Seventy-five. In ten minutes, you know what the site can hold. Now see if the ground will let you.',
        },
      },
      {
        say: 'Now the ground. A site that looks perfect can hide expensive trouble. Due diligence is the careful checking you do before you are committed.',
        board: {
          title: 'Due diligence checklist',
          lines: [
            'Title search and a land survey: who owns it, what binds it',
            'Environmental report (Phase I): past use, contamination',
            'Soils and slope: can it carry the building?',
            'Utilities: water, sewer, power at the property line?',
            'Flood zone, wetlands, access and traffic',
          ],
        },
      },
      { say: 'A Phase I environmental assessment reviews records and visits the site to learn its past use. If it finds a concern, a Phase II tests the soil.' },
      {
        check: {
          ask: 'A site is cheap because there is no sewer line to the property. What is the right way to treat that fact?',
          replies: ['Ignore it, since utilities can be added anytime', 'Price the cost and time of bringing sewer to the site', 'Assume the city will pay', 'Walk away from every cheap site'],
          right: 1,
          why: 'Missing utilities can cost hundreds of thousands and take months. A good developer prices them, then decides if the low land price still makes the deal work.',
        },
      },
      {
        say: 'How you buy matters, too. Developers rarely close on land first. They sign a contract with a long study period and a refundable deposit.',
      },
      {
        check: {
          ask: 'A developer’s contract says the deposit is refundable until the city approves the rezoning. Why?',
          replies: ['To let the seller keep the deposit', 'So the developer is not stuck with land that cannot be built on', 'So the city takes a share', 'It is required by every state'],
          right: 1,
          why: 'Approval is uncertain, and the land is only worth the price if the project can be built. The contingency moves the entitlement risk to the seller, at least for a while.',
        },
      },
      { pause: 'Questions on market, zoning or due diligence before we go on?' },
      {
        note: {
          prompt: 'In your own words: list three things you would check on a site before buying it, and why each matters.',
          example: 'Zoning, because it limits what I can build. A Phase I report, because contamination is expensive. Utilities, because bringing them in costs time and money.',
        },
      },
    ],
    recap: [
      'Test demand first: jobs, rents, vacancy, absorption and the supply already under construction nearby.',
      'FAR × lot area is the total floor area allowed. Take the efficiency share for rentable space, then divide by unit size.',
      'Highest and best use is legal, physically possible, financially feasible and the most productive.',
      'Due diligence: title, survey, environmental, soils, utilities and flood. Buy with a refundable deposit until approvals come.',
    ],
    words: [
      { term: 'zoning', means: 'a city’s rules for what may be built on each parcel and how big' },
      { term: 'floor area ratio (FAR)', means: 'total building floor area divided by the lot area' },
      { term: 'setback', means: 'the required distance between a building and the lot line' },
      { term: 'absorption', means: 'how many units or square feet of space are leased in a period' },
      { term: 'highest and best use', means: 'the use that is legal, possible, feasible and the most productive' },
      { term: 'due diligence', means: 'the careful investigation of a property before you are committed to buy' },
      { term: 'Phase I environmental assessment', means: 'a review of a site’s records and past use to find contamination risk' },
    ],
    homework: {
      deed: 'Size one real vacant lot from its zoning',
      how: 'Pick a vacant or underused lot in your town. Find its zoning on the city’s online zoning map and its code for maximum FAR or units per acre. Find the lot size on the county assessor’s site. Compute the total floor area allowed, and the units it might hold at 85% efficiency and 850 sq ft a unit.',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 're302-2',
    title: 'Does it pencil? The development budget and pro forma',
    minutes: 14,
    goals: [
      'Build a development budget from land, hard costs and soft costs',
      'Compute yield on cost, the development spread and profit margin',
      'Work backward from finished value to what the land is worth',
    ],
    steps: [
      {
        say: 'There is an old saying in this trade: does it pencil? It means, on paper, does the money work. Today you learn to answer that for any project.',
        board: {
          title: 'RE 302 · Lesson 2: Does It Pencil?',
          lines: [
            'The development budget: land, hard, soft',
            'The finished building’s value',
            'Yield on cost and the development spread',
            'Working backward to what the land is worth',
          ],
        },
      },
      {
        say: 'A development budget has three big buckets, plus a cushion. The first is land. The second, hard costs. The third, everything else, called soft costs.',
        board: {
          title: 'The development budget',
          lines: [
            'Land: price plus closing and carrying costs',
            'Hard costs: site work and the building itself',
            'Soft costs: design, permits, fees, legal, insurance, interest',
            'Contingency: a cushion on hard costs, often 5–10%',
          ],
        },
      },
      {
        lab: {
          title: 'Hard costs and soft costs',
          at: 2,
          intro: 'Come to the model unit. Hector has opened the utility closet. Everything in these walls was a line in someone’s budget.',
          steps: [
            {
              do: 'Look at the panel, pipes and water heater',
              see: 'Breaker panel, copper and plastic pipe, a water heater, drywall over studs. Anything you can touch in the finished building is a hard cost: materials and the labor that installs them.',
            },
            {
              do: 'Think about the architect’s drawings',
              ask: 'The architect’s fee for the plans. Hard cost or soft cost?',
              replies: ['Hard cost', 'Soft cost'],
              right: 1,
              why: 'Soft costs are what it takes to create and finance the building that you cannot touch: design, engineering, legal, insurance, interest and fees.',
            },
            {
              do: 'Think about the permits and city fees',
              ask: 'Building permit fees and the city’s impact fees. Hard or soft?',
              replies: ['Hard cost', 'Soft cost'],
              right: 1,
              why: 'Fees paid to the city are soft costs. Impact fees can be large, since cities charge them to help pay for roads, water, parks and schools the new homes will use.',
            },
            {
              do: 'Estimate this building’s hard cost',
              ask: 'The building has 80,000 sq ft of gross floor area and builders quote about $150 a sq ft. What is the hard cost?',
              replies: ['$1,200,000', '$12,000,000', '$120,000,000'],
              right: 1,
              why: '80,000 × $150 = $12,000,000. Hard cost per gross square foot is the figure developers keep in their heads. It differs a lot by place and building type.',
            },
          ],
          record: 'In your own words: how would you tell a hard cost from a soft cost?',
          after: 'Hard is what you can touch. Soft is what it took to get there. Keep both in the budget or the deal lies to you.',
        },
      },
      {
        say: 'Here is the 80-unit project’s whole budget. Soft costs here run 20% of hard costs, with the contingency set aside on top.',
        board: {
          title: 'Total development cost',
          lines: [
            'Land $2,000,000',
            'Hard cost $12,000,000 + 5% contingency $600,000',
            'Soft costs 20% of hard = $2,400,000',
            'Total development cost = $17,000,000',
          ],
        },
      },
      { say: 'Hard cost per square foot differs a lot by city and building type. Use quotes from local builders, never a number from the internet alone.' },
      { say: 'Soft costs include the interest on the construction loan. You pay interest for the whole build, so it must be in the budget before the first brick.' },
      {
        say: 'Now the other side: what is it worth finished? Run its NOI at stabilization, then divide by the market cap rate, as you did in RE 301.',
        board: {
          title: 'The finished value',
          lines: [
            'Stabilized NOI $1,200,000',
            'Market cap rate 6.0%',
            'Value = 1,200,000 ÷ 0.06 = $20,000,000',
            'Profit = value − cost = $3,000,000',
          ],
        },
      },
      {
        say: 'Developers use three tests. Yield on cost: NOI divided by total cost. Spread over the market cap rate. And margin: profit divided by cost.',
        board: {
          title: 'Does it pencil?',
          lines: [
            'Yield on cost = NOI ÷ total cost = 7.06%',
            'Spread = 7.06% − 6.0% = about 1.06 points',
            'Margin on cost = 3,000,000 ÷ 17,000,000 = 17.6%',
            'Rule of thumb: spread of 1–2 points, margin of 15% or more',
          ],
        },
      },
      {
        check: {
          ask: 'A project costs $10,000,000 to build and will earn NOI of $700,000. The market cap rate is 6.5%. What is the development spread?',
          replies: ['0.5 points', '7 points', 'There is no spread', '1 point'],
          right: 0,
          why: 'Yield on cost = 700,000 ÷ 10,000,000 = 7.0%. The spread over the 6.5% cap rate is 0.5 points: thin, so a small cost overrun could wipe it out.',
        },
      },
      {
        solve: {
          title: 'Yield on cost',
          prompt: 'A project will cost $12,000,000 in total. Its stabilized NOI is projected at $900,000. What is the yield on cost? Give the percent.',
          answer: 7.5,
          tolerance: 0.05,
          unit: 'percent',
          accept: ['7.5%'],
          hints: [
            'Yield on cost = NOI ÷ total development cost.',
            '900,000 ÷ 12,000,000 = 0.075.',
          ],
          solution: 'Yield on cost = 900,000 ÷ 12,000,000 = 0.075 = 7.5%.',
          after: 'Seven and a half. Against a 6% market, that is a healthy spread, if every cost number holds.',
        },
      },
      { say: 'The contingency is not a slush fund. It covers surprises in the ground and the walls, and a careful owner spends it only with a reason.' },
      { say: 'Why demand a spread? The building is not built yet. Costs can rise, rents can fall, years can pass. The spread pays you for that risk.' },
      {
        say: 'Last tool: work backward. Land is the cost you can still negotiate. Start from the finished value and ask what the land can cost for your margin.',
        board: {
          title: 'The residual land value',
          lines: [
            'Value $20,000,000. Required margin on cost: 25%',
            'Max total cost = 20,000,000 ÷ 1.25 = $16,000,000',
            'Hard + contingency + soft = $15,000,000',
            'Most you can pay for land = $1,000,000',
          ],
        },
      },
      {
        solve: {
          title: 'What can the land cost?',
          prompt: 'A finished project will be worth $18,000,000. You require a 20% profit margin on cost. Hard cost, contingency and soft costs total $12,500,000. What is the most you can pay for the land?',
          answer: 2500000,
          tolerance: 1000,
          unit: 'dollars',
          accept: ['$2,500,000'],
          hints: [
            'A 20% margin on cost means value = cost × 1.20. Find the most the total cost can be.',
            'Max total cost = 18,000,000 ÷ 1.20 = $15,000,000. Subtract the $12,500,000 of other costs.',
          ],
          solution: 'Maximum total cost = 18,000,000 ÷ 1.20 = $15,000,000. Land = 15,000,000 − 12,500,000 = $2,500,000.',
          after: 'That is the number to put in the offer. It protects the margin before a shovel is lifted.',
        },
      },
      {
        check: {
          ask: 'A seller wants $3,000,000 for land that the residual math says is worth $2,500,000 to you. What is the sound move?',
          replies: ['Pay it, and hope costs fall', 'Offer less or walk away, since the margin is gone', 'Raise the rents in the model until it works', 'Skip the contingency'],
          right: 1,
          why: 'If you must pay more, the margin you wanted disappears. Raising rents or cutting contingency just hides the problem. Be willing to walk.',
        },
      },
      { say: 'Stress-test it. Raise costs 10% and cut rents 5%. If the deal still has a profit, it has room for a bad day. If not, it is a bet, not a plan.' },
      { say: 'Notice what we did not do. We never began with a rent we wished for. Every number came from a quote, a comparable sale or a rule you can check.' },
      { pause: 'Questions on the budget, yield on cost or the residual?' },
      {
        explain: {
          ask: 'In your own words: why does a developer want yield on cost to be higher than the market cap rate?',
          look: ['risk', 'spread', 'profit', 'cost', 'cap rate', 'value'],
          model: 'If you build for a 7% yield and the market values buildings at a 6% cap rate, the building is worth more than it cost. The gap pays the developer for the risk and work of building it.',
        },
      },
    ],
    recap: [
      'A development budget is land, hard costs (what you can touch), soft costs (design, fees, interest) and a contingency.',
      'Value at completion is stabilized NOI ÷ market cap rate. Profit is value minus total cost.',
      'Yield on cost = NOI ÷ cost. A good deal has a spread over the cap rate, often 1–2 points, and a healthy margin.',
      'Work backward: value ÷ (1 + required margin) is the most the total cost can be. Subtract other costs to get the land price.',
    ],
    words: [
      { term: 'hard costs', means: 'the costs of site work and building materials and labor' },
      { term: 'soft costs', means: 'design, permits, fees, legal, insurance, financing and other non-construction costs' },
      { term: 'contingency', means: 'a cushion in the budget for unexpected costs' },
      { term: 'total development cost', means: 'land plus hard and soft costs, including contingency and interest' },
      { term: 'yield on cost', means: 'stabilized NOI divided by total development cost' },
      { term: 'development spread', means: 'yield on cost minus the market cap rate' },
      { term: 'residual land value', means: 'what land is worth after subtracting every other cost and profit from the finished value' },
    ],
    homework: {
      deed: 'Make a one-page development pro forma for a 10-unit building',
      how: 'Pick a made-up 10-unit building. Estimate land, hard cost (area × a per-square-foot figure from a local builder or an online cost guide), soft costs as a percent, and 5% contingency. Estimate rents and NOI. Compute total cost, yield on cost, value at a cap rate you choose, margin and the spread. Then raise costs 10% and see whether it still pencils.',
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 're302-3',
    title: 'Entitlements: approvals, neighbors and the city',
    minutes: 14,
    goals: [
      'Tell by-right, rezoning, conditional use and variance apart',
      'Describe the path from application to permit and the cost of delay',
      'Write a clear, honest note to neighbors about a proposed project',
    ],
    steps: [
      {
        say: 'Entitlements are the legal right to build. Getting them is often the hardest part of development, and it is mostly a conversation with people.',
        board: {
          title: 'RE 302 · Lesson 3: Entitlements',
          lines: [
            'By right, or by approval?',
            'The kinds of approval',
            'The public process and the neighbors',
            'The cost of time',
          ],
        },
      },
      {
        say: 'If your project follows every zoning rule, it is allowed by right: the city must approve plans that meet the code. Anything else needs a decision.',
        board: {
          title: 'Kinds of approval',
          lines: [
            'By right: meets the code, only technical review',
            'Rezoning: changes what the zone allows',
            'Conditional use permit: a listed use, on conditions',
            'Variance: relief from a size rule because of the land',
          ],
        },
      },
      { say: 'Cities differ. Some decide at staff level, some at a board, some by council vote. Learn yours before you promise anyone a timeline.' },
      { say: 'A variance is for a hardship caused by the land, such as an odd-shaped lot. “I want more units” is not a hardship. That is a rezoning request.' },
      {
        check: {
          ask: 'A lot is zoned for single-family homes. A developer wants an 80-unit apartment building. What does the project need?',
          replies: ['A building permit only', 'A rezoning, or another approval that allows apartments', 'A variance on the lot’s shape', 'Nothing, it is allowed by right'],
          right: 1,
          why: 'The zone does not allow apartments at all, so the use must be changed. A variance rarely can, and a permit only follows an approved plan.',
        },
      },
      {
        lab: {
          title: 'Walking a project through the city',
          at: 0,
          intro: 'Come to the demonstration table. The city’s zoning map is spread out, with our parcel marked. Let’s take the project through step by step.',
          steps: [
            {
              do: 'Find the parcel’s zone on the map',
              see: 'The parcel is shaded R-2, which allows houses and duplexes only. Our plan is an 80-unit apartment building, which is not allowed in R-2.',
            },
            {
              do: 'Choose the approval route',
              ask: 'The use is not allowed in the zone. Which request fits?',
              replies: ['A variance on the setback', 'A rezoning to a zone that allows apartments', 'A permit for a house'],
              right: 1,
              why: 'A rezoning changes the zone itself. Variances relax a dimension for a hardship. A variance rarely adds a use the zone excludes, and a house permit never does.',
            },
            {
              do: 'Follow the public hearing path',
              see: 'The planning staff reviews the application. The planning commission holds a public hearing and recommends. The city council votes. Steps differ by city, so check yours.',
            },
            {
              do: 'Prepare for the neighbors’ questions',
              ask: 'At the hearing, neighbors worry about traffic. What is the strongest response?',
              replies: ['Say traffic is not your concern', 'Bring a traffic study and offer changes you can really make', 'Ask the neighbors to leave'],
              right: 1,
              why: 'Real data and real changes build trust. Dismissing concerns hardens opposition, and councils notice who listened.',
            },
            {
              do: 'Look at what comes after approval',
              see: 'Entitled does not mean built. Next come construction drawings, the building permit, inspections along the way and a certificate of occupancy before anyone moves in.',
            },
          ],
          record: 'In your own words: why is “rezoning” the right request when the zone does not allow your use?',
          after: 'Right. Know which door to knock on, and you save months.',
        },
      },
      {
        say: 'Other approvals may follow: site plan or design review, a subdivision map, and in some states a review of environmental effects. Places differ a lot.',
        board: {
          title: 'The road to a building',
          lines: [
            'Zoning approval: rezoning, permit or by right',
            'Site plan and design review',
            'Construction drawings and building permit',
            'Inspections, then the certificate of occupancy',
          ],
        },
      },
      { say: 'The city may ask for something in return, like a road improvement, a park or some affordable apartments. It is negotiated, and it goes in the budget.' },
      {
        say: 'Time costs money. Every month in approvals, you carry the land. The interest, taxes and option fees keep running while nothing is built.',
        board: {
          title: 'The cost of delay',
          lines: [
            'Land $2,400,000 financed at 6% interest only',
            'Interest per year = $144,000',
            'Per month = $12,000',
            '6 months of delay = $72,000, before taxes and fees',
          ],
        },
      },
      {
        solve: {
          title: 'What does a delay cost?',
          prompt: 'A developer carries $2,400,000 of land with an interest-only loan at 6% a year. The rezoning takes 6 months longer than planned. How much extra interest does the delay cost?',
          answer: 72000,
          tolerance: 10,
          unit: 'dollars',
          accept: ['$72,000'],
          hints: [
            'Interest for a year = loan × rate. Then take 6/12 of a year.',
            '2,400,000 × 0.06 = $144,000 a year. Half of that.',
          ],
          solution: 'Yearly interest = 2,400,000 × 0.06 = $144,000. For 6 months, 144,000 × 6/12 = $72,000.',
          after: 'And that is only interest. Add property taxes, option fees and lawyers, and a delay costs even more.',
        },
      },
      {
        check: {
          ask: 'A developer finds out early that neighbors strongly oppose the height. What is the smartest next step?',
          replies: ['Wait for the hearing and see', 'Meet the neighbors early and listen, then adjust the design if it is feasible', 'Hire a louder lawyer', 'Cancel the project at once'],
          right: 1,
          why: 'Early conversations cost little and reveal what matters. A modest design change, like stepping down the height, can save months of conflict.',
        },
      },
      {
        say: 'Here is how hearings are won. Not by volume, but by preparation. Walk in with these four things.',
        board: {
          title: 'Before the hearing',
          lines: [
            'A clear one-page summary of the project',
            'Data: traffic, shadow and parking studies',
            'Changes you already made after listening',
            'Letters of support, and a plain answer to each concern',
          ],
        },
      },
      { say: 'A conditional use permit is common for things like a daycare or a restaurant in a residential zone. The city says yes, with rules attached.' },
      { say: 'Neighbors are not enemies. They live there, and they will live next to your building for decades. Treat their concerns as information, not as noise.' },
      { say: 'Keep your promises in writing. A condition you agreed to at the hearing becomes part of the approval, and the city can enforce it.' },
      { say: 'Cities are also not villains. A council has many voices to weigh and rules to follow. Your job is to make the right decision the easy one to defend.' },
      {
        code: {
          title: 'A note to the neighbors',
          kind: 'write',
          prompt: 'You plan 80 apartments on an empty lot near homes. Write a short note to the neighbors: say what you propose, name two concerns they may have, say how you will address them, and invite them to a meeting. 60 to 130 words.',
          starter: 'We are building apartments. Don’t worry, it will be fine.',
          tests: [
            { name: 'Between 60 and 130 words', words: [60, 130] },
            { name: 'Says what is proposed (apartments or homes)', uses: 'apartment|homes|units', flags: 'i' },
            { name: 'Names two concerns (traffic, parking, height, noise…)', count: 'traffic|parking|height|noise|shadow|construction', min: 2, flags: 'i' },
            { name: 'Invites them to meet, call or write', uses: 'meet|call|email|write|questions|feedback|join', flags: 'i' },
            { name: 'At least 4 sentences', sentences: [4, null] },
            { name: 'Does not dismiss them', lacks: 'don.t worry|nimby', flags: 'i' },
          ],
          hints: [
            'Open with what you plan and where, in one sentence. Then say what neighbors may worry about, in their words.',
            'Give a concrete step for each concern, such as a traffic study or a lower building near their homes, then invite them to a meeting.',
          ],
          solution: 'Dear neighbors, we plan to build 80 apartments on the empty lot on Mill Street, and we want you to hear it from us first. We know you may worry about traffic, parking and the height of the building. Our traffic study is finished, the building steps down to three stories next to your homes, and every apartment gets a parking space. We will hold a public meeting on the first Tuesday of next month, and you can also email or call me with any question. We would like to build something you are glad to live near.',
          review: 'Look for: plain words, a specific proposal, concerns named as the neighbors would name them, a concrete response to each, and a real invitation. No spin or dismissal.',
          after: 'That is a note that opens a conversation instead of starting a fight.',
        },
      },
      { pause: 'Questions on approvals, the process or the neighbors?' },
      {
        note: {
          prompt: 'In your own words: what is the difference between a variance and a rezoning?',
          example: 'A rezoning changes what the zone allows, such as houses to apartments. A variance relaxes one dimension, like a setback, because of a hardship in the land.',
        },
      },
    ],
    recap: [
      'By right: plans meet the code. Rezoning changes the zone, a conditional use adds a listed use on conditions, a variance eases a size rule.',
      'The path often runs staff, planning commission, then council. After approval: building permit, inspections and a certificate of occupancy.',
      'Every month of delay costs interest, taxes and fees. Interest = loan × rate × the part of a year.',
      'Meet neighbors early, listen, bring data and make real changes. Treat concerns as information.',
    ],
    words: [
      { term: 'entitlements', means: 'the legal approvals that give the right to build a project' },
      { term: 'by right', means: 'allowed under existing zoning, needing only technical review' },
      { term: 'rezoning', means: 'a change to the zone, and so to what is allowed on the land' },
      { term: 'conditional use permit', means: 'permission for a listed use in a zone, with conditions attached' },
      { term: 'variance', means: 'relief from a dimensional rule because of a hardship caused by the land' },
      { term: 'impact fee', means: 'a charge on new development to help pay for roads, water, parks or schools' },
      { term: 'certificate of occupancy', means: 'the city’s sign-off that a finished building may be used' },
    ],
    homework: {
      deed: 'Read one real zoning staff report and list its conditions',
      how: 'Search your city or county planning department site for a recent staff report or hearing agenda on a rezoning or apartment project. Note the request, the zone before and after, the staff’s recommendation, what neighbors said and any conditions attached. Write three sentences: what was asked, what concerns came up, and how you would have answered them.',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 're302-4',
    title: 'The capital stack, construction and lease-up',
    minutes: 14,
    goals: [
      'Lay out a capital stack: construction loan, other capital and equity',
      'Describe how construction draws and a permanent takeout work',
      'Plan a lease-up and know what stabilization means',
    ],
    steps: [
      {
        say: 'You have a site, a budget and approvals. Now you need seventeen million dollars and a building that fills. This is the money, the build, the move-in.',
        board: {
          title: 'RE 302 · Lesson 4: Capital, Construction, Lease-Up',
          lines: [
            'The capital stack: who puts in what',
            'Construction draws, interest and risk',
            'Lease-up and stabilization',
            'The permanent loan that takes it out',
          ],
        },
      },
      {
        say: 'The capital stack is the money that pays for the project, in layers. The bottom layer is paid first. The top layer takes the risk and the reward.',
        board: {
          title: 'The capital stack ($17,000,000)',
          lines: [
            'Senior construction loan 60% = $10,200,000 (safest)',
            'Mezzanine or preferred equity 10% = $1,700,000',
            'Common equity (developer + investors) 30% = $5,100,000',
            'Equity is paid last, but keeps the profit',
          ],
        },
      },
      { say: 'Mezzanine debt and preferred equity sit between the loan and common equity. They cost more than the loan, and less than common equity expects.' },
      { say: 'Lenders size a construction loan as a share of cost, called loan-to-cost. About 55–70% is common, depending on the market and the developer’s record.' },
      {
        check: {
          ask: 'A project costs $20,000,000. The lender will lend 65% of cost. How much equity is needed from other sources?',
          replies: ['$6,500,000', '$7,000,000', '$13,000,000', '$14,000,000'],
          right: 1,
          why: 'The loan is 65% × $20,000,000 = $13,000,000. The other 35%, $7,000,000, must come as equity or other capital.',
        },
      },
      {
        say: 'Equity goes in first. Then the loan funds monthly draws as work is finished. The lender’s inspector confirms progress before each draw.',
        board: {
          title: 'How a construction loan works',
          lines: [
            'Equity first, then the loan funds draws',
            'Interest-only on the amount drawn so far',
            'Retainage: 5–10% held back until the work is complete',
            'An interest reserve in the budget pays the interest',
          ],
        },
      },
      { say: 'The builder’s contract matters. A fixed price or guaranteed maximum price puts overrun risk on the builder. Cost-plus leaves it with the owner.' },
      {
        say: 'The risks pile up. Cost overruns, delays, bad weather, a rise in rates, a soft market on opening day. That is why the equity layer asks for profit.',
      },
      {
        lab: {
          title: 'Opening day and the first leases',
          at: 1,
          intro: 'Come to the leasing desk. The building is finished. Rosa is about to open the doors. This is lease-up: filling the building for the first time.',
          steps: [
            {
              do: 'Check the first month’s numbers',
              see: 'Rosa has signed 6 leases in the first month, against a plan of 8. The model unit and the leasing office are open, and brokers are touring.',
            },
            {
              do: 'Compute how long to reach 90%',
              ask: 'The building has 80 units. At 6 leases a month, how long to reach 72 units, which is 90%?',
              replies: ['9 months', '12 months', '15 months'],
              right: 1,
              why: '72 ÷ 6 = 12 months. The plan assumed 8 a month, or 9 months. A slow fill costs more interest and delays the permanent loan.',
            },
            {
              do: 'Look at the concession on the board',
              see: 'To speed up leasing, Rosa offers one month free on a 12-month lease at $1,800 a month. The sign says “$1,800.” The resident really pays less.',
            },
            {
              do: 'Compute the effective rent',
              ask: 'One free month on a 12-month lease at $1,800 a month. What is the effective monthly rent?',
              replies: ['$1,800', '$1,650', '$1,500'],
              right: 1,
              why: 'The resident pays 11 × $1,800 = $19,800 over 12 months. $19,800 ÷ 12 = $1,650. Concessions lower the real rent, so the pro forma must count them.',
            },
            {
              do: 'Ask when the building counts as stabilized',
              see: 'Lenders usually call it stabilized once occupancy has held at a target, often around 90–93%, for several months, with rents and expenses at their normal levels.',
            },
          ],
          record: 'In your own words: why does a slow lease-up cost the developer more than the missing rent?',
          after: 'Yes. The interest keeps running and the permanent loan waits for stabilization.',
        },
      },
      {
        say: 'Once stabilized, the developer replaces the construction loan with a permanent loan, the takeout. Two tests size it, and the smaller one rules.',
        board: {
          title: 'Sizing the permanent loan',
          lines: [
            'NOI $1,200,000 · DSCR minimum 1.25 · loan constant 7.5%',
            'Max debt service = 1,200,000 ÷ 1.25 = $960,000',
            'By DSCR: 960,000 ÷ 0.075 = $12,800,000',
            'By value: 65% × $20,000,000 = $13,000,000 → lower rules',
          ],
        },
      },
      {
        solve: {
          title: 'The size of the takeout loan',
          prompt: 'A stabilized building has NOI of $1,200,000 and is worth $20,000,000. The lender requires a DSCR of 1.25 or more and a loan of at most 65% of value. The loan constant is 7.5%. What is the largest loan?',
          answer: 12800000,
          tolerance: 1000,
          unit: 'dollars',
          accept: ['$12,800,000'],
          hints: [
            'Work out both limits. One comes from DSCR, one from the value.',
            'DSCR limit: 1,200,000 ÷ 1.25 = 960,000 of debt service, ÷ 0.075 = 12,800,000. Value limit: 13,000,000. Take the lower.',
          ],
          solution: 'DSCR test: 1,200,000 ÷ 1.25 = $960,000 maximum debt service; 960,000 ÷ 0.075 = $12,800,000. Value test: 0.65 × 20,000,000 = $13,000,000. The smaller limit rules: $12,800,000.',
          after: 'That loan repays the $10.2 million construction loan and leaves cash for the equity.',
        },
      },
      {
        check: {
          ask: 'The construction loan comes due, but the building is only 60% leased and the permanent lender will not fund. What is the risk?',
          replies: ['None, since the loan renews itself', 'The developer may not be able to repay it and must extend, refinance or lose it', 'The city takes the building', 'The tenants pay the loan'],
          right: 1,
          why: 'A construction loan is short term. If the building has not stabilized, the developer needs more time or cash, or the lender can take the project.',
        },
      },
      {
        solve: {
          title: 'How long to fill a building?',
          prompt: 'A new building has 150 units. Stabilization is 90% occupancy. The leasing team signs 9 leases a month. How many months from the first lease to stabilization?',
          answer: 15,
          unit: 'months',
          hints: [
            '90% of 150 units is how many units?',
            '135 units. Divide by 9 leases a month.',
          ],
          solution: 'Stabilized units = 0.90 × 150 = 135. Months = 135 ÷ 9 = 15.',
          after: 'Fifteen months of interest to carry. This is why lease-up is in the budget from day one.',
        },
      },
      { say: 'Developers also guarantee. Lenders often ask for a completion guarantee, which makes the developer personally answer for finishing the building.' },
      { say: 'At the end, a developer has three choices. Sell the stabilized building, hold it for the income, or refinance and pull out cash while keeping it.' },
      { say: 'All of it traces back to the first lesson. The site, the market, the cost, the approvals and the money. A failure in any one can sink the other four.' },
      { say: 'That is the whole trip: an idea, a site, a budget, approvals, money, a build and a fill. Real developers do it once, then do it again.' },
      { pause: 'Questions on the stack, the draws or the lease-up?' },
      {
        explain: {
          ask: 'In your own words: why does the equity layer of the capital stack demand a higher return than the senior loan?',
          look: ['risk', 'paid last', 'loan', 'equity', 'return', 'profit'],
          model: 'The loan is paid first, from the first dollars, and has a lien on the property. Equity is paid only after the loan, so it takes the losses first. It asks for a higher return for that risk.',
        },
      },
    ],
    recap: [
      'The capital stack layers a senior loan, mezzanine or preferred capital and equity. The loan is safest and paid first. Equity takes the most risk.',
      'Equity goes in first, then the loan pays in monthly draws verified by an inspector, with retainage held back and an interest reserve in the budget.',
      'Lease-up is the first fill of a new building. Concessions lower effective rent. Stabilization is occupancy held at a target for several months.',
      'The permanent loan replaces the construction loan, sized by the lower of the DSCR limit and the value limit.',
    ],
    words: [
      { term: 'capital stack', means: 'the layers of money that fund a project, from senior loan to equity' },
      { term: 'loan-to-cost', means: 'the loan as a share of total project cost' },
      { term: 'draw', means: 'a payment from a construction loan as work is completed' },
      { term: 'retainage', means: 'a share of each payment to the builder held back until the work is finished' },
      { term: 'lease-up', means: 'the first period of renting a new building until it is full' },
      { term: 'stabilization', means: 'when a new building’s occupancy and income have settled at their target level' },
      { term: 'takeout loan', means: 'the permanent loan that pays off the construction loan' },
    ],
    homework: {
      deed: 'Sketch a capital stack and lease-up plan for a project',
      how: 'Take the budget you built in lesson 2 (or invent one of about $10,000,000). Set a construction loan at 60% of cost, a mezzanine layer of 10% and equity for the rest. List each layer in dollars. Then write a lease-up plan: number of units, leases per month, months to 90% and the interest you will carry each month, at 8% on an average half-drawn loan.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A lot has 50,000 sq ft and zoning with a FAR of 1.5. About 80% of the floor area is rentable and units average 750 sq ft. About how many units?',
    replies: ['80', '64', '100', '125'],
    right: 0,
    why: 'Gross area = 50,000 × 1.5 = 75,000 sq ft. Rentable = 0.80 × 75,000 = 60,000 sq ft. 60,000 ÷ 750 = 80 units.',
  },
  {
    ask: 'Which of these is part of the four tests of highest and best use?',
    replies: ['Whether neighbors like it', 'Whether it is financially feasible', 'Whether a lender has approved it', 'Whether it is the cheapest to build'],
    right: 1,
    why: 'The four tests are legally permissible, physically possible, financially feasible and maximally productive. Feasible means the income more than covers the cost.',
  },
  {
    ask: 'What does a Phase I environmental site assessment do?',
    replies: ['Tests soil in the ground for chemicals', 'Gets the city’s approval', 'Reviews the site’s records and past use for contamination risk', 'Estimates construction cost'],
    right: 2,
    why: 'A Phase I is a records review and visit. Only if it finds a concern does a Phase II take soil and water samples.',
  },
  {
    ask: 'The architect’s fee, impact fees, legal fees and interest on the construction loan are all examples of:',
    replies: ['Hard costs', 'Land costs', 'Soft costs', 'Contingency'],
    right: 2,
    why: 'Soft costs are the non-construction costs of creating and financing a building. Hard costs are the materials and labor of the building itself.',
  },
  {
    ask: 'A project costs $8,000,000 and projects stabilized NOI of $600,000. The market cap rate is 6%. What is the yield on cost?',
    replies: ['6.0%', '13.3%', '75%', '7.5%'],
    right: 3,
    why: '600,000 ÷ 8,000,000 = 0.075, or 7.5%. It is 1.5 points above the 6% market cap rate, the development spread.',
  },
  {
    ask: 'A finished project will be worth $12,000,000. You require a 20% margin on cost, and other costs total $8,500,000. What is the most to pay for the land?',
    replies: ['$1,500,000', '$1,000,000', '$2,000,000', '$3,500,000'],
    right: 0,
    why: 'Max total cost = 12,000,000 ÷ 1.20 = $10,000,000. Land = 10,000,000 − 8,500,000 = $1,500,000.',
  },
  {
    ask: 'A developer owns land zoned for houses and wants apartments. Which request fits?',
    replies: ['A variance on the lot’s shape', 'A rezoning', 'A certificate of occupancy', 'A draw request'],
    right: 1,
    why: 'A rezoning changes what the zone allows. A variance relaxes a dimension for a hardship of the land, and rarely adds a use the zone excludes.',
  },
  {
    ask: 'The city takes 4 months longer than planned to approve a project. The developer carries $3,000,000 of land at 6% interest only. What is the extra interest?',
    replies: ['$20,000', '$30,000', '$180,000', '$60,000'],
    right: 3,
    why: 'Yearly interest = 3,000,000 × 0.06 = $180,000. Four months is a third of a year: $60,000. Taxes and fees come on top.',
  },
  {
    ask: 'In a construction loan, why is retainage held back from payments to the builder?',
    replies: ['To keep the builder motivated to finish and fix defects', 'To lower the loan’s interest rate', 'To pay the city’s fees', 'To fund the developer’s profit'],
    right: 0,
    why: 'Holding back 5–10% until the work is complete and accepted gives the builder a reason to finish and correct problems.',
  },
  {
    ask: 'A stabilized building has NOI of $900,000. A lender needs a DSCR of at least 1.25 and the loan constant is 7%. The DSCR limit on the loan is about:',
    replies: ['$8.0 million', '$10.3 million', '$12.9 million', '$16.1 million'],
    right: 1,
    why: 'Maximum debt service = 900,000 ÷ 1.25 = $720,000. Divide by 0.07 to get about $10.3 million. A value test could lower it further.',
  },
];
