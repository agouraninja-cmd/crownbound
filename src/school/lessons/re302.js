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
  // ───────────────────────── 5 ─────────────────────────
  {
    id: 're302-5',
    title: 'Sizing a site when several rules compete',
    minutes: 13,
    goals: [
      'Find which zoning limit really caps the building on a lot',
      'Turn a lot into gross area, rentable area and a unit count',
      'Check a site sheet for the mistakes people really make',
    ],
    steps: [
      {
        say: 'In lesson 1 you sized a site with FAR. A real lot has four or five rules at once, and the smallest answer wins. Today you practice that.',
        board: {
          title: 'RE 302 · Lesson 5: Sizing a Site',
          lines: [
            'FAR is only one ceiling',
            'Coverage × stories is another',
            'Parking can cap the units too',
            'The smallest answer is the answer',
          ],
        },
      },
      { say: 'Two new rules. Lot coverage is the share of the lot that the building’s footprint may cover. The height limit says how many stories you may stack.' },
      {
        say: 'Worked case. A lot is 20,000 square feet. FAR is 2.5, coverage is 40% and height is 4 stories. Run all three and keep the smallest.',
        board: {
          title: 'Worked case: lot 20,000 sf',
          lines: [
            'FAR: 20,000 × 2.5 = 50,000 sf',
            'Footprint: 20,000 × 40% = 8,000 sf',
            'Height: 8,000 × 4 stories = 32,000 sf',
            'The smallest wins: 32,000 sf gross',
          ],
        },
      },
      { say: 'FAR alone would allow 50,000. But footprint and height only let you stack 32,000. You design to the lowest ceiling, not the first one you find.' },
      {
        say: 'Now from gross area to units. Halls, stairs and walls take a share, so only the efficiency percentage of the gross area can be rented.',
        board: {
          title: 'From gross to units',
          lines: [
            'Gross 32,000 sf × 85% = 27,200 sf rentable',
            '27,200 ÷ 800 sf per unit = 34 units',
            'Always round DOWN to whole units',
          ],
        },
      },
      {
        check: {
          ask: 'A lot is 10,000 sq ft. FAR is 3.0, coverage is 50% and height is 2 stories. What is the most gross floor area?',
          replies: ['30,000 sq ft', '15,000 sq ft', '10,000 sq ft', '5,000 sq ft'],
          right: 2,
          why: 'FAR allows 30,000. Coverage gives a 5,000 sq ft footprint, and two stories make 10,000. The lowest of the three, 10,000, is the real ceiling.',
        },
      },
      {
        say: 'Parking is the rule people forget. A space with its aisle takes about 300 to 350 sq ft, and a city may require one or more per unit.',
        board: {
          title: 'Parking can cap the units',
          lines: [
            '34 units × 1 space = 34 spaces',
            '34 × 330 sf = 11,220 sf of paving',
            'Lot left after footprint: 20,000 − 8,000 = 12,000 sf',
            'It fits, but only 780 sf is left for everything else',
          ],
        },
      },
      { say: 'Setbacks work quietly. If they leave a buildable area smaller than the footprint you want, the footprint shrinks. So does everything stacked above it.' },
      { say: 'One more unit is real money. If a finished unit is worth $250,000, a four-unit mistake in the site sheet is a million dollars.' },
      { say: 'So write every assumption on the sheet: lot area, each limit, efficiency, unit size. A reviewer should be able to redo your math in five minutes.' },
      {
        lab: {
          title: 'Fitting a unit inside the numbers',
          at: 2,
          intro: 'Come to the model unit. This 800 square foot apartment is what we divide the gross area by, so let’s see what it really takes to build one.',
          steps: [
            {
              do: 'Walk the unit and its hallway',
              see: 'Kitchen, bath, bedroom and living room make up 800 sq ft inside the walls. Out in the corridor, the stairs and the utility closet are rented by nobody, but you still build them.',
            },
            {
              do: 'Work out the gross area of one unit',
              ask: 'The building is 85% efficient. About how much gross floor area does one 800 sq ft unit really use?',
              replies: ['About 680 sq ft', 'About 800 sq ft', 'About 940 sq ft'],
              right: 2,
              why: '800 ÷ 0.85 is about 941. Dividing by the efficiency turns a rentable unit into the gross area you must build and pay for.',
            },
            {
              do: 'Look at the water heater closet',
              see: 'The tank, the breaker panel and the pipe chase take room that no tenant rents. A good plan stacks the wet rooms so one shaft serves them all.',
            },
            {
              do: 'Compare two plans',
              ask: 'Plan A is 85% efficient and Plan B is 80%. Same gross area. Which one holds more rentable space?',
              replies: ['Plan A', 'Plan B', 'They are equal'],
              right: 0,
              why: 'More of Plan A’s gross area is rentable, so it rents more apartments for the same construction cost. Efficiency is money.',
            },
          ],
          record: 'In your own words: why divide by efficiency to find what one unit costs to build?',
          after: 'Good. Gross area is what you pay to build. Rentable area is what you can charge for.',
        },
      },
      {
        check: {
          ask: 'A lot is 100 ft by 200 ft. The city requires you to give up a 10 ft strip along the 200 ft street side. What should you check before using FAR?',
          replies: ['Nothing, FAR uses the original 20,000 sq ft', 'Whether the code measures lot area after the 2,000 sq ft strip is given up', 'Whether to skip FAR', 'Whether neighbors like the street'],
          right: 1,
          why: 'Many codes measure FAR on the lot left after a dedication, here about 18,000 sq ft, but codes differ. Read the code’s definition of lot area first.',
        },
      },
      {
        solve: {
          title: 'How many units fit?',
          prompt: 'A lot is 15,000 sq ft. FAR is 3.0, coverage is 50% and height is 3 stories. The rentable share is 80% and the average unit is 750 sq ft. How many units fit? Round down.',
          answer: 24,
          unit: 'units',
          hints: [
            'Run all three limits. FAR gives 45,000. What do coverage and height give?',
            'Footprint 7,500 × 3 stories = 22,500, the lowest. Then 80% of it, divided by 750.',
          ],
          solution: 'FAR: 15,000 × 3.0 = 45,000. Footprint: 7,500 × 3 = 22,500, the lowest. Rentable: 0.80 × 22,500 = 18,000. Units: 18,000 ÷ 750 = 24.',
          after: 'Twenty-four. Notice FAR was not the rule that decided it. That is why you run them all.',
        },
      },
      { say: 'Now check that answer against parking, the way you would at work. A site sheet is not done until every rule has had its turn.' },
      {
        solve: {
          title: 'What does the parking allow?',
          prompt: 'On that same lot the footprint takes 7,500 sq ft and the rest is paving. A parking space with its aisle takes 300 sq ft, and the city requires 1.5 spaces per unit. How many units can the parking support? Round down.',
          answer: 16,
          unit: 'units',
          hints: [
            'How much of the lot is left after the footprint? How many spaces fit in it?',
            '7,500 ÷ 300 = 25 spaces. Divide by 1.5 spaces per unit and round down.',
          ],
          solution: 'Paving area = 15,000 − 7,500 = 7,500 sq ft. Spaces = 7,500 ÷ 300 = 25. Units = 25 ÷ 1.5 = 16.7, so 16.',
          after: 'Sixteen, not twenty-four. Parking is the cap. That is why developers study garages, shared parking or a parking reduction.',
        },
      },
      {
        check: {
          ask: 'Parking caps your site at 16 units, though the building rules allow 24. What is the best next step?',
          replies: ['Ignore the parking rule', 'Price underground parking, ask about a reduction, or compare the cost with 16 units', 'Shrink every unit to 300 sq ft', 'Add stories beyond the height limit'],
          right: 1,
          why: 'Good developers price the options. Structured parking costs a lot per space, so sometimes 16 units is the better deal. Ignoring a rule just delays the bad news.',
        },
      },
      {
        say: 'Five mistakes show up on site sheets again and again. Learn to look for them before a lender or a planner does.',
        board: {
          title: 'Site sheet mistakes',
          lines: [
            'Gross and rentable area mixed up',
            'Only one rule checked',
            'Parking and setbacks forgotten',
            'Lot area not checked: dedications, easements',
            'Units rounded up instead of down',
          ],
        },
      },
      { say: 'To check yourself, work backward. 24 units × 750 sq ft ÷ 80% should land near the gross area you started with. If it does not, you slipped somewhere.' },
      { pause: 'Any questions on competing rules, efficiency or parking?' },
      {
        note: {
          prompt: 'In your own words: list the rules that can cap the size of a building on a lot, and say which one you are most likely to forget.',
          example: 'FAR, coverage, height, setbacks and parking. I would most likely forget parking, because it limits units without limiting the building.',
        },
      },
    ],
    recap: [
      'Run every limit, FAR, coverage times stories, setbacks and parking, and design to the smallest answer.',
      'Gross area × efficiency = rentable area. Divide by the unit size and round down to whole units.',
      'Parking can cap units below what the building rules allow. Price the options before choosing.',
      'Check lot area for dedications and easements, and test your result by working backward.',
    ],
    words: [
      { term: 'lot coverage', means: 'the share of a lot that a building’s footprint may cover' },
      { term: 'footprint', means: 'the ground area a building covers' },
      { term: 'efficiency', means: 'the share of gross floor area that can be rented' },
      { term: 'gross floor area', means: 'all the floor area of a building, including halls and stairs' },
      { term: 'dedication', means: 'land a developer must give to the city, such as a strip for a wider street' },
    ],
    homework: {
      deed: 'Size a real lot against FAR, coverage, height and parking',
      how: '1. Pick a vacant or underused lot in your town. 2. Find its lot size on the county assessor’s website and its zone on the city’s zoning map. 3. Find the zone’s FAR, lot coverage, height limit and parking rule in the city code. 4. Work out the gross area each rule allows and circle the smallest. 5. Assume 85% efficiency and 800 sq ft units to get a unit count, then check it against parking. Save the one-page worksheet.',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 're302-6',
    title: 'Building the budget line by line',
    minutes: 13,
    goals: [
      'Fill a development budget with every line in the right bucket',
      'Estimate the interest a construction loan will cost',
      'Check a budget for missing lines and an unreasonable total',
    ],
    steps: [
      {
        say: 'Lesson 2 gave you the three buckets. Today you fill them line by line, the way a lender’s analyst will check your work.',
        board: {
          title: 'RE 302 · Lesson 6: The Budget, Line by Line',
          lines: [
            'Land and its closing costs',
            'Hard: building, site work, contingency',
            'Soft: design, fees, legal, interest',
            'Cross-check the total',
          ],
        },
      },
      {
        say: 'Our case is last lesson’s 24-unit building, 22,500 gross square feet. Assume its parking works out, say by a reduction. Here is its budget.',
        board: {
          title: 'The 24-unit budget',
          lines: [
            'Land $1,200,000',
            'Hard: building $3,600,000 + site work $400,000',
            'Contingency 5% of hard = $200,000',
            'Soft costs = $900,000',
            'Total development cost = $6,300,000',
          ],
        },
      },
      { say: 'Hard cost starts as gross area times a price per square foot. 22,500 × $160 is $3.6 million. Site work, like paving and utilities, is its own line.' },
      { say: 'Where does $160 come from? From recent bids on similar nearby buildings, or a builder’s early estimate. A number off the internet is only a guess.' },
      { say: 'Builders quote in different ways: a lump sum, a price per square foot, or prices per item. Ask for the form that lets you compare bids.' },
      {
        say: 'Soft costs are several lines, not one. Here is how the $900,000 breaks down for this building.',
        board: {
          title: 'Soft costs, $900,000',
          lines: [
            'Design and engineering, 6% of hard: $240,000',
            'Permits and impact fees, 24 × $10,000: $240,000',
            'Legal, title, insurance, taxes: $120,000',
            'Loan fees and interest during the build: $300,000',
          ],
        },
      },
      {
        check: {
          ask: 'Which of these is a soft cost?',
          replies: ['The roof trusses', 'The sod and trees at the entrance', 'Builder’s risk insurance during construction', 'The concrete for the parking lot'],
          right: 2,
          why: 'Insurance is a cost of creating the building, not a part of it. Trusses, landscaping and paving are all things you can touch, so they are hard costs.',
        },
      },
      {
        lab: {
          title: 'Sorting the lines in the model unit',
          at: 2,
          intro: 'Come to the model unit. Hector and I will walk through it and sort what we see into the budget’s buckets.',
          steps: [
            {
              do: 'Look at the cabinets, counters and floors',
              see: 'Cabinets, counters, appliances and flooring are hard costs, the finishes. A budget often lists them as a finish allowance per unit.',
            },
            {
              do: 'Place the model unit’s furniture',
              ask: 'The furniture and decor in this model exist to help lease the building. Where do they go?',
              replies: ['Hard costs', 'Soft costs, as marketing and pre-opening', 'Land'],
              right: 1,
              why: 'They are not part of the building. They are a leasing expense, so they are soft costs. First budgets often forget them.',
            },
            {
              do: 'Walk out to the front entrance',
              see: 'Paving, walks, sod and trees are site work, a hard cost. So are the utility lines from the street to the building.',
            },
            {
              do: 'Price a utility connection',
              ask: 'The water utility charges a one-time capacity fee for each new apartment. Which bucket?',
              replies: ['Hard cost, because it is about water', 'Soft cost, usually, since it is a fee paid to a utility', 'It is free'],
              right: 1,
              why: 'A fee paid to a city or a utility usually goes in soft costs. The pipe that carries the water is a hard cost. The fee for the right to connect is not.',
            },
          ],
          record: 'In your own words: name two soft costs that are easy to forget.',
          after: 'Those forgotten lines add up. A budget with a missing line is a loan you did not know you were taking.',
        },
      },
      { say: 'Interest is the soft cost that surprises beginners. The loan is not drawn all at once, so you pay on a growing balance, not the full amount.' },
      {
        say: 'A fast estimate: assume the average balance is about 55% of the loan, and charge interest for the whole build and lease-up. A lender will refine it.',
        board: {
          title: 'Estimating the interest reserve',
          lines: [
            'Loan $3,000,000 · average balance about 55%',
            'Average balance = $1,650,000',
            'Rate 8% → $132,000 a year',
            '15 months = 1.25 years → $165,000',
          ],
        },
      },
      {
        solve: {
          title: 'Interest during construction',
          prompt: 'A construction loan is $4,000,000 at 7.5%. The average balance is about 55% of the loan, and construction plus lease-up lasts 18 months. What is the estimated interest?',
          answer: 247500,
          tolerance: 500,
          unit: 'dollars',
          accept: ['$247,500'],
          hints: [
            'Average balance = 55% of the loan. Then a year of interest on it.',
            '2,200,000 × 0.075 = 165,000 a year. Eighteen months is 1.5 years.',
          ],
          solution: 'Average balance = 0.55 × 4,000,000 = 2,200,000. A year of interest = 2,200,000 × 0.075 = 165,000. For 1.5 years: $247,500.',
          after: 'About a quarter million dollars, before the first apartment is rented. It belongs in the budget.',
        },
      },
      {
        check: {
          ask: 'A first-time developer’s budget has hard costs of $4,000,000, soft costs of 5% of that, and no contingency. What would a lender’s analyst say?',
          replies: ['It looks lean and efficient', 'Soft costs look too low and there is no cushion for surprises', 'Add more rent to the plan', 'Nothing is wrong'],
          right: 1,
          why: 'Soft costs usually run closer to 15–25% of hard costs once design, fees, insurance and interest are in. With no contingency, any surprise comes out of the owner’s pocket.',
        },
      },
      { say: 'Cross-check the total. Divide it by the number of units and by gross square feet. $6,300,000 over 24 units is $262,500 a unit.' },
      { say: 'Land is more than its price. Add closing costs, legal fees and the interest or taxes you pay while you own it and wait for approvals.' },
      { say: 'Contingency covers surprises you cannot yet name, like bad soil. Changes the owner asks for later are not surprises, and they get their own line.' },
      {
        solve: {
          title: 'Cost per unit',
          prompt: 'A 20-unit building has land of $900,000, hard costs of $3,000,000, contingency of $150,000 and soft costs of $750,000. What is the total development cost per unit?',
          answer: 240000,
          tolerance: 100,
          unit: 'dollars',
          accept: ['$240,000'],
          hints: [
            'Add all four lines first to get the total cost.',
            'The total is $4,800,000. Divide by 20 units.',
          ],
          solution: 'Total = 900,000 + 3,000,000 + 150,000 + 750,000 = $4,800,000. Per unit = 4,800,000 ÷ 20 = $240,000.',
          after: 'Now compare that with a recent local project of the same kind. If yours is far cheaper, a line is probably missing.',
        },
      },
      {
        say: 'Keep the budget in a spreadsheet, one row per line, with columns for the basis, the amount and the source. Anyone should be able to follow your logic.',
        board: {
          title: 'Budget checks',
          lines: [
            'Every line has a basis and a source',
            'Cost per unit and per sq ft look reasonable',
            'Contingency on hard costs; soft costs 15–25%',
            'Interest is estimated, not guessed',
          ],
        },
      },
      { pause: 'Questions on the lines, the interest or the cross-checks?' },
      {
        explain: {
          ask: 'In your own words: how would you check that a development budget is complete and reasonable?',
          look: ['missing', 'per unit', 'compare', 'source', 'contingency', 'interest'],
          model: 'I would make sure every bucket has its lines, including interest, fees and insurance. I would divide the total by units and square feet and compare it with a similar local project, and I would note a source for each number.',
        },
      },
    ],
    recap: [
      'Hard cost is area × a price per square foot plus site work. Get the price from local bids, not from a guess.',
      'Soft costs are many lines: design, permits and fees, legal, insurance, taxes, marketing, loan fees and interest.',
      'Interest estimate: loan × about 55% average balance × rate × years of build and lease-up.',
      'Cross-check the total per unit and per square foot against a similar local project.',
    ],
    words: [
      { term: 'site work', means: 'the paving, utilities, grading and landscaping outside the building walls' },
      { term: 'finish allowance', means: 'a budgeted amount for cabinets, counters, flooring and fixtures' },
      { term: 'interest reserve', means: 'money in the budget set aside to pay the construction loan’s interest' },
      { term: 'basis', means: 'the reason or source behind a number in a budget' },
      { term: 'capacity fee', means: 'a one-time charge by a utility for connecting a new building' },
    ],
    homework: {
      deed: 'Build a line-by-line budget for a small project in a spreadsheet',
      how: '1. Invent a 12-unit building of about 10,000 gross sq ft. 2. Open a spreadsheet and make columns for Line, Basis, Amount and Source. 3. Fill land, hard costs, contingency and at least six soft-cost lines. 4. Find one real price per square foot, such as from a published local cost guide, or a local builder’s ballpark, and write it as the source. 5. Add the total, the cost per unit and per square foot. Save the file.',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 're302-7',
    title: 'The pro forma under stress: sensitivity and break-even',
    minutes: 14,
    goals: [
      'Build a stabilized pro forma and test it with yield and spread',
      'Run a stress test and a break-even on a project',
      'Name the levers to pull when a project does not pencil',
    ],
    steps: [
      {
        say: 'We carry the 24-unit building to its income. A pro forma is the projected income for a stabilized year, and every line in it needs a reason.',
        board: {
          title: 'RE 302 · Lesson 7: Pro Forma and Stress Tests',
          lines: [
            'Rent, vacancy, expenses, NOI',
            'Yield, spread and margin',
            'Stress tests and break-even',
            'What to do when it does not pencil',
          ],
        },
      },
      {
        say: 'Start with rent, take off vacancy, then expenses. What remains is net operating income, the same NOI you used in RE 301.',
        board: {
          title: 'The 24-unit pro forma',
          lines: [
            'Rent: 24 × $2,000 × 12 = $576,000',
            'Vacancy and credit loss 5% = −$28,800',
            'Effective gross income = $547,200',
            'Operating expenses = −$187,200',
            'NOI = $360,000',
          ],
        },
      },
      { say: 'Those expenses are about $650 per unit per month: taxes, insurance, repairs, management, utilities. They come from similar buildings, not from hope.' },
      {
        say: 'Now run the three tests from lesson 2 on the $6,300,000 budget you built last time.',
        board: {
          title: 'Does it pencil?',
          lines: [
            'Yield on cost = 360,000 ÷ 6,300,000 = 5.71%',
            'Market cap rate 5.5%: spread is 0.21 points',
            'Value = 360,000 ÷ 0.055 = $6,545,455',
            'Profit = $245,455, or 3.9% of cost',
            'Target: spread 1+ point, margin 15%+',
          ],
        },
      },
      {
        check: {
          ask: 'This project has a spread of 0.21 points and a margin of 3.9%. What does that say?',
          replies: ['Build it, it makes money', 'It does not pencil; there is too little cushion for the risk', 'The cap rate must be wrong', 'The spread is too big'],
          right: 1,
          why: 'The building is worth only a little more than it costs, and costs and rents can easily move that much. A good deal pays you for the risk of building.',
        },
      },
      { say: 'When a project does not pencil, you have four honest levers: cut cost, raise rent with evidence, pay less for land, or redesign. Wishing is no lever.' },
      {
        say: 'The residual from lesson 2 shows the land lever. Value ÷ 1.15 is the most total cost can be for a 15% margin. Here the land is worth about $590,000.',
      },
      { say: 'The seller wants $1,200,000. The model says about $590,000. That gap is your negotiation, and the model is your reason.' },
      {
        lab: {
          title: 'Testing the rent assumption',
          at: 1,
          intro: 'Come to the leasing desk. The pro forma says $2,000 a month. Rosa knows whether the market agrees, so let’s ask.',
          steps: [
            {
              do: 'Read Rosa’s comps',
              see: 'Older buildings nearby rent at about $1,850. A three-year-old building asks $2,050, but it gives one month free on every 12-month lease.',
            },
            {
              do: 'Compute the effective rent',
              ask: 'What is the three-year-old building’s effective rent, spreading one free month over the year?',
              replies: ['$2,050', '$1,879', '$1,750'],
              right: 1,
              why: 'The renter pays 11 × $2,050 = $22,550 over 12 months, which is $1,879 a month. Effective rent counts the concession; the sign does not.',
            },
            {
              do: 'Ask Rosa about new-building premiums',
              see: 'Rosa says new buildings can ask more than older ones. But she wants the premium proven by what renters actually sign, not hoped for.',
            },
            {
              do: 'Choose the rent to underwrite',
              ask: 'Our building opens next to 300 competing new units. What should the pro forma assume?',
              replies: ['$2,000, since ours is new', 'About $1,880 effective, until lease-up shows more', '$2,400, to match luxury towers'],
              right: 1,
              why: 'Use the best nearby evidence, effective rent, and let results raise it later. A pro forma built on hoped-for rent only moves the problem to opening day.',
            },
          ],
          record: 'In your own words: why use effective rent and not the sign price in a pro forma?',
          after: 'Right. Evidence from comps beats hope every time.',
        },
      },
      { say: 'At $1,880 the rent falls about 6%. Because expenses barely move, NOI falls about 9%. Small changes in rent swing NOI a lot, and so the value.' },
      {
        say: 'A stress test changes the numbers on purpose, in the bad direction, all at once. If the deal survives, it has room for a bad day.',
        board: {
          title: 'A stress test: three bad things at once',
          lines: [
            'Costs +10%: $6,300,000 → $6,930,000',
            'NOI −5%: $360,000 → $342,000',
            'Yield on cost = 342,000 ÷ 6,930,000 = 4.94%',
            'That is below the 5.5% cap rate: value is under cost',
          ],
        },
      },
      {
        solve: {
          title: 'Stress the yield',
          prompt: 'A project costs $5,000,000 and earns NOI of $350,000. Test it: costs rise 10% and NOI falls 5%. What is the yield on cost now? Give the percent.',
          answer: 6.05,
          tolerance: 0.05,
          unit: 'percent',
          accept: ['6.05%'],
          hints: [
            'Work out the new cost and the new NOI first.',
            'Cost = 5,500,000. NOI = 332,500. Divide NOI by cost.',
          ],
          solution: 'New cost = 5,000,000 × 1.10 = 5,500,000. New NOI = 350,000 × 0.95 = 332,500. Yield = 332,500 ÷ 5,500,000 = 6.05%.',
          after: 'It fell from 7.0% to 6.05%. Whether that is enough depends on the market cap rate, so always compare.',
        },
      },
      { say: 'Break-even asks the other question: how bad can it get before profit is zero? For a stabilized building, that is when value equals cost.' },
      {
        solve: {
          title: 'Break-even NOI',
          prompt: 'A project costs $5,000,000. The market cap rate is 5.5%. What NOI makes the finished value exactly equal to the cost, so profit is zero?',
          answer: 275000,
          tolerance: 500,
          unit: 'dollars',
          accept: ['$275,000'],
          hints: [
            'Value = NOI ÷ cap rate. Set the value equal to the cost.',
            'NOI = cost × cap rate = 5,000,000 × 0.055.',
          ],
          solution: 'Value = NOI ÷ cap rate. For value to equal cost, NOI = cost × cap rate = 5,000,000 × 0.055 = $275,000.',
          after: 'If the plan says $350,000, there is a cushion of $75,000 of NOI before profit disappears. That is a number worth knowing.',
        },
      },
      {
        check: {
          ask: 'An analyst assumes the building sells at a 5.0% cap rate because rates may fall, though today’s market cap rate is 5.5%. What is wrong?',
          replies: ['Nothing, it is a good assumption', 'It counts on a market change that may not come; use today’s rate or a bit higher', 'Cap rates cannot be below 6%', 'Cap rates do not affect value'],
          right: 1,
          why: 'A lower cap rate raises the value on paper. If the market does not move, the profit vanishes. Careful analysts use today’s cap rate, or a little higher, for the sale.',
        },
      },
      { say: 'One more slip: using NOI from a half-empty first year. The pro forma uses a stabilized year. The empty months are already a cost in the budget.' },
      {
        say: 'Put these rules on one card. An honest pro forma shows its stress test right beside the base case, so the reader sees the cushion and the risk.',
        board: {
          title: 'Rules for an honest pro forma',
          lines: [
            'Rents from comps, effective not sign price',
            'Expenses from similar buildings, not wishes',
            'Today’s cap rate, or a bit higher',
            'Show the stress test beside the base case',
          ],
        },
      },
      { pause: 'Questions on the pro forma, the stress test or the break-even?' },
      {
        note: {
          prompt: 'In your own words: name two ways a pro forma can fool its author, and how you would guard against each.',
          example: 'Using sign rent instead of effective rent, so I check comps for concessions. Using a lower exit cap rate than today’s, so I use today’s or higher.',
        },
      },
    ],
    recap: [
      'Pro forma: rent, less vacancy, less expenses, gives NOI. Test it with yield on cost, spread and margin.',
      'When a project does not pencil, cut cost, raise rent with evidence, pay less for land or redesign. Do not just hope.',
      'A stress test raises cost, cuts NOI and checks the yield. Break-even NOI equals cost × cap rate.',
      'Use effective rent and today’s cap rate, and show the stress test beside the base case.',
    ],
    words: [
      { term: 'pro forma', means: 'a projection of a building’s income and expenses for a stabilized year' },
      { term: 'effective rent', means: 'the rent actually paid after concessions such as a free month' },
      { term: 'stress test', means: 'changing the numbers for the worse to see if a deal still works' },
      { term: 'break-even', means: 'the point where profit is exactly zero' },
      { term: 'underwrite', means: 'to analyze a deal and set the numbers you will rely on' },
    ],
    homework: {
      deed: 'Stress-test a pro forma with three rent and cost cases',
      how: '1. Open the budget you built in lesson 6 or invent one. 2. Make a pro forma: rent for each unit from three real rental listings near a lot you know, 5% vacancy, expenses of about 35% of income. 3. Compute NOI, yield on cost and the spread over a cap rate you assume and label. 4. Add a stress case with costs up 10% and NOI down 5%. 5. Write two sentences on whether it pencils. Save the sheet.',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 're302-8',
    title: 'The capital stack, draws and the takeout: a second case',
    minutes: 14,
    goals: [
      'Split a project’s cost into loan and equity and read a draw request',
      'Size a takeout loan when the value limit or the DSCR limit rules',
      'Measure equity returns with the equity multiple and see what delay costs',
    ],
    steps: [
      {
        say: 'You met the stack in lesson 4. Now you run it on a fresh case and read the paper that moves the money. Same 24-unit building, new questions.',
        board: {
          title: 'RE 302 · Lesson 8: Stack, Draws and Takeout',
          lines: [
            'Split the cost into loan and equity',
            'Read a draw request',
            'Size the takeout loan',
            'Measure the return on equity',
          ],
        },
      },
      {
        say: 'The 24-unit building costs $6,300,000. The lender offers 60% of cost, and equity covers the rest and goes in first.',
        board: {
          title: 'The 24-unit stack',
          lines: [
            'Loan: 60% × 6,300,000 = $3,780,000',
            'Equity: 40% = $2,520,000',
            'Land and early soft costs use equity first',
            'Then the loan pays the builder in draws',
          ],
        },
      },
      { say: 'Equity goes first on purpose. If the project stalls, the owners have lost money before the bank has lost any. That is what the lender is buying.' },
      {
        check: {
          ask: 'A project costs $9,000,000 and the lender offers 65% loan-to-cost. How much equity is needed?',
          replies: ['$3,150,000', '$5,850,000', '$3,500,000', '$900,000'],
          right: 0,
          why: 'The loan is 65% × $9,000,000 = $5,850,000. Equity is the other 35%: $3,150,000.',
        },
      },
      {
        say: 'Each month the builder sends a pay application, a bill for work done. The lender’s inspector checks the work, then the loan pays, less retainage.',
        board: {
          title: 'One month’s draw',
          lines: [
            'Builder bills for work in place: $400,000',
            'Retainage 10% held back: −$40,000',
            'Draw paid: $360,000',
            'The inspector confirms the work before money moves',
          ],
        },
      },
      {
        lab: {
          title: 'Reading a draw request',
          at: 0,
          intro: 'Come to the demonstration table. This month’s draw request is laid out. Read it the way the lender’s inspector would.',
          steps: [
            {
              do: 'Read the schedule of values',
              see: 'Each trade has a line: foundation 100% complete, framing 60%, plumbing rough-in 40%, roofing 0%. The amounts billed sit beside the percentages.',
            },
            {
              do: 'Check the roofing line',
              ask: 'Roofing is 0% done, but the builder billed 20% of its price. What does the inspector do?',
              replies: ['Pay it; the roof is coming', 'Cut that line from this month’s draw until the work is done', 'Pay double'],
              right: 1,
              why: 'A construction loan pays for work in place. Paying for a roof that does not exist leaves the owner with less money left to finish the building.',
            },
            {
              do: 'Look at the lien waivers',
              see: 'Stapled to the request are lien waivers: signed papers where the builder and subcontractors say they have been paid through the last draw and give up lien rights for it.',
            },
            {
              do: 'Ask why waivers matter',
              ask: 'Why does the lender ask for lien waivers with each draw?',
              replies: ['To collect extra fees', 'So a paid subcontractor cannot later claim a lien on the property for the same work', 'To lower the interest rate'],
              right: 1,
              why: 'In the U.S., an unpaid subcontractor can file a lien on the property. Waivers show each payment reached the people who did the work.',
            },
          ],
          record: 'In your own words: why does the lender pay only for work in place?',
          after: 'Yes. The money should always match the building, never run ahead of it.',
        },
      },
      {
        solve: {
          title: 'Size a draw',
          prompt: 'The builder bills $480,000 for work in place this month. Retainage is 10%. How much does the draw pay?',
          answer: 432000,
          tolerance: 100,
          unit: 'dollars',
          accept: ['$432,000'],
          hints: [
            'Retainage is 10% of the bill, held back this month.',
            '10% of 480,000 is 48,000. Subtract it.',
          ],
          solution: 'Retainage = 0.10 × 480,000 = $48,000. Draw = 480,000 − 48,000 = $432,000.',
          after: 'The $48,000 stays held. It is released when the work is finished and accepted.',
        },
      },
      { say: 'The builder’s contract matters too. With a guaranteed maximum price, the builder bears costs above the cap. With cost-plus, the owner does.' },
      {
        say: 'When the building is stable, a takeout loan replaces the construction loan. The lower of two limits sets its size, so always compute both.',
        board: {
          title: 'Takeout for the 24-unit building',
          lines: [
            'NOI $360,000 ÷ DSCR 1.25 = $288,000 debt service',
            '$288,000 ÷ 7.0% loan constant = $4,114,286',
            'Value test: 65% × $6,545,455 = $4,254,545',
            'The lower rules: $4,114,286',
          ],
        },
      },
      { say: 'The takeout is $4.11 million and the construction loan was $3.78 million. The difference, about $334,000, can come back to the equity.' },
      {
        solve: {
          title: 'Which limit rules?',
          prompt: 'A stabilized building has NOI of $240,000 and a value of $3,600,000. The lender needs a DSCR of 1.20 and a loan of at most 70% of value. The loan constant is 7.5%. What is the largest takeout loan?',
          answer: 2520000,
          tolerance: 1000,
          unit: 'dollars',
          accept: ['$2,520,000'],
          hints: [
            'Find both limits: one from the DSCR and one from 70% of value.',
            'DSCR: 240,000 ÷ 1.20 ÷ 0.075 = 2,666,667. Value: 0.70 × 3,600,000. Take the lower.',
          ],
          solution: 'DSCR limit: 240,000 ÷ 1.20 = 200,000 of debt service; 200,000 ÷ 0.075 = 2,666,667. Value limit: 0.70 × 3,600,000 = 2,520,000. The lower rules: $2,520,000.',
          after: 'This time the value limit ruled, not the DSCR. You never know until you compute both.',
        },
      },
      {
        check: {
          ask: 'The takeout loan comes out smaller than the construction loan it must repay. What happens at the payoff?',
          replies: ['The bank forgives the gap', 'The owners must bring cash, or sell, to cover the difference', 'The city pays it', 'The tenants pay it'],
          right: 1,
          why: 'A shortfall at takeout is common when a building stabilizes below plan. The owners must add cash, extend the loan or sell. That is why developers keep reserves.',
        },
      },
      {
        say: 'Equity cares about profit compared with the cash it put in. The equity multiple is cash back over cash in. A simple case, ignoring selling costs.',
        board: {
          title: 'Return on equity',
          lines: [
            'Cost $10,000,000: equity $4,000,000, loan $6,000,000',
            'Sold for $12,000,000, loan repaid',
            'Cash back = 12,000,000 − 6,000,000 = $6,000,000',
            'Multiple = 6,000,000 ÷ 4,000,000 = 1.5x',
          ],
        },
      },
      {
        solve: {
          title: 'The equity multiple',
          prompt: 'A project costs $8,000,000. Equity is $3,200,000 and the loan is $4,800,000. It sells for $10,400,000 and the loan is repaid. Ignoring selling costs, what is the equity multiple?',
          answer: 1.75,
          tolerance: 0.01,
          accept: ['1.75x'],
          hints: [
            'Cash back is the sale price minus the loan repaid.',
            '10,400,000 − 4,800,000 = 5,600,000. Divide by the equity put in.',
          ],
          solution: 'Cash back = 10,400,000 − 4,800,000 = 5,600,000. Multiple = 5,600,000 ÷ 3,200,000 = 1.75x.',
          after: 'The equity got back 1.75 times its money. Remember to ask how long it took.',
        },
      },
      { say: 'A multiple ignores time. 1.5 times in two years beats 1.5 times in six. IRR, from RE 301, adds the clock. Look at both before you judge a deal.' },
      { say: 'Delay hits equity first. Three extra months on a fully drawn $3,780,000 loan at 7.5% costs $70,875 in interest, all of it out of profit.' },
      { say: 'Lenders also charge a loan fee, often a point or so of the loan, paid at closing. It is a soft cost, and it belongs in the budget from the start.' },
      { say: 'Whoever funds the draws watches three things: work in place, money left to finish, and the schedule. When the three disagree, a problem has started.' },
      { pause: 'Any questions on draws, the takeout or equity returns?' },
      {
        explain: {
          ask: 'In your own words: why might the takeout loan not cover the construction loan?',
          look: ['NOI', 'value', 'limit', 'DSCR', 'cash', 'shortfall'],
          model: 'The takeout is sized by the lower of the DSCR limit and the value limit. If rents or value come in below plan, the new loan is smaller than the old one, and the owners must bring cash for the gap.',
        },
      },
    ],
    recap: [
      'Equity goes in first and the loan pays in monthly draws for work in place, less retainage, backed by lien waivers.',
      'The takeout loan is the lower of the DSCR limit and the value limit. If it is smaller than the construction loan, the owners cover the gap.',
      'Equity multiple = cash back ÷ cash in. It ignores time, so pair it with IRR.',
      'Delay costs interest on the whole loan, and it comes out of the equity’s profit.',
    ],
    words: [
      { term: 'pay application', means: 'the builder’s monthly bill for work completed' },
      { term: 'schedule of values', means: 'a list breaking the building’s price into its trades and parts' },
      { term: 'lien waiver', means: 'a signed paper giving up a lien claim for work already paid' },
      { term: 'guaranteed maximum price', means: 'a contract in which the builder bears costs above an agreed cap' },
      { term: 'equity multiple', means: 'total cash returned to equity divided by the cash it put in' },
    ],
    homework: {
      deed: 'Build a one-page stack, draw and takeout sheet for a project',
      how: '1. Take the budget from lesson 6 or 7 (or invent a project near $5,000,000). 2. Make a table: loan at 60% of cost, equity for the rest. 3. Write one month’s draw as an example: a bill for work in place, 10% retainage, and the amount paid. 4. Size a takeout loan with an assumed NOI, DSCR 1.25, a loan constant you label, and 65% of value, and say which limit rules. 5. Compute the equity multiple if it sold at your value. Save the sheet.',
    },
  },
  // ───────────────────────── 9 ─────────────────────────
  {
    id: 're302-9',
    title: 'The listing in your inbox: screening a site for a partner',
    minutes: 13,
    goals: [
      'Screen a broker’s site with free public records before spending money',
      'Compare an asking price by price per buildable square foot',
      'Write a clear go / no-go note to a partner',
    ],
    steps: [
      {
        say: 'This is how real deals start: an email from a broker. “0.75 acre, multifamily zoning, asking $1.2 million.” You have a day to reply.',
        board: {
          title: 'RE 302 · Lesson 9: The Listing in Your Inbox',
          lines: [
            'A broker sends a site',
            'Public records first, from the street',
            'Price per buildable square foot',
            'A go / no-go note to your partner',
          ],
        },
      },
      { say: 'First, remember a broker works for the seller. Be polite and clear, but their job is the best price for the seller.' },
      { say: 'Your own numbers are your protection. Here is what a pro does with the email.' },
      { say: 'Start with public records. They are free: the county assessor’s parcel viewer, and the city’s zoning map and code.' },
      {
        say: 'Each source answers one question. Work down the list and keep notes as you go.',
        board: {
          title: 'The public records pass',
          lines: [
            'Assessor: lot size, owner, taxes, sale history',
            'City map and code: zone, FAR, height, parking',
            'FEMA flood map: is any of it in a flood zone?',
            'Utility maps and street view: access, services',
            'Look from the street. Never trespass.',
          ],
        },
      },
      {
        say: 'Then put it on one page. You are not buying yet. You are deciding whether the site deserves real money for a study.',
        board: {
          title: 'One-page screening sheet',
          lines: [
            'Site: size, zone, FAR, buildable square feet',
            'Ask per buildable sf against recent land sales',
            'Risks: flood, access, utilities, soil',
            'Unknowns to ask the broker',
            'Recommendation and next step',
          ],
        },
      },
      {
        lab: {
          title: 'Screening the broker’s site',
          at: 0,
          intro: 'Come to the demonstration table. The broker’s site is laid out beside the public records. Let’s screen it together.',
          steps: [
            {
              do: 'Read the assessor and zoning sheets',
              see: 'Assessor: 0.75 acre, which is 32,670 sq ft. Zoned MF-2 with a FAR of 1.2. A creek runs along the back, and the flood map clips the rear corner.',
            },
            {
              do: 'Work out what the zoning allows',
              ask: 'What is the most gross floor area the zoning allows?',
              replies: ['32,670 sq ft', '39,204 sq ft', '48,000 sq ft'],
              right: 1,
              why: '32,670 × 1.2 = 39,204 sq ft. That figure, not the lot size, is what the site can hold, and it is what the price should be compared against.',
            },
            {
              do: 'Compare the price with recent sales',
              ask: 'The ask is $1,200,000. Nearby sites sold for $24 to $29 per buildable sq ft. What is the ask per buildable sq ft?',
              replies: ['About $31, above the recent sales', 'About $27, in line', 'About $37'],
              right: 0,
              why: '1,200,000 ÷ 39,204 is about $30.60. That is above the $24 to $29 range, so the seller is asking for more than the market recently paid.',
            },
            {
              do: 'Look at the flood map',
              ask: 'A corner of the lot is in a flood zone. What do you do?',
              replies: ['Nothing, it is only a corner', 'Find out how much buildable area it affects and ask the city what it means for building', 'Walk away from every flood site'],
              right: 1,
              why: 'A small corner may only change where you put a parking lot. A large one can kill a project. Measure it and ask the city before you decide.',
            },
            {
              do: 'List your questions for the broker',
              see: 'Utilities at the street? Any easements? Any earlier approvals? Why is the owner selling now? Good questions cost nothing and often reveal the seller’s real situation.',
            },
          ],
          record: 'In your own words: why compare the price with what the zoning allows, and not with the lot’s acres?',
          after: 'Good. Land is worth what it lets you build. A site can be cheap per acre and still be dear per building.',
        },
      },
      { say: 'Price per buildable square foot is a common yardstick for land. Price per acre hides how big a building the zoning really allows on it.' },
      {
        solve: {
          title: 'Price per buildable square foot',
          prompt: 'A site asks $1,500,000, and its zoning lets you build 50,000 sq ft. What is the asking price per buildable square foot?',
          answer: 30,
          tolerance: 0.1,
          unit: 'dollars',
          accept: ['$30'],
          hints: [
            'Divide the price by the buildable area.',
            '1,500,000 ÷ 50,000.',
          ],
          solution: 'Price per buildable sq ft = 1,500,000 ÷ 50,000 = $30.',
          after: 'Thirty dollars. Now you can lay it beside any other site’s price, whatever its size.',
        },
      },
      {
        solve: {
          title: 'From acres to buildable area',
          prompt: 'A site is 0.4 acre. One acre is 43,560 sq ft, and the zoning FAR is 2.5. How many square feet of building does the zoning allow?',
          answer: 43560,
          tolerance: 5,
          unit: 'sq ft',
          accept: ['43,560'],
          hints: [
            'Turn the acres into square feet first.',
            '0.4 × 43,560 = 17,424 sq ft. Multiply by the FAR.',
          ],
          solution: 'Lot area = 0.4 × 43,560 = 17,424 sq ft. Buildable = 17,424 × 2.5 = 43,560 sq ft.',
          after: 'A neat result: a 0.4 acre lot at FAR 2.5 holds exactly one acre’s worth of floor area.',
        },
      },
      {
        check: {
          ask: 'The broker writes, “Another buyer is looking, so decide today.” What is the best reply?',
          replies: ['Sign today to be safe', 'Stay interested, ask for the survey and utility facts, and answer after your own review', 'Offer a higher price at once', 'Stop answering'],
          right: 1,
          why: 'Pressure is a tactic. A site worth buying survives a few days of checking. You can stay polite and interested while you do your own review.',
        },
      },
      { say: 'If it still looks good, you send a letter of intent, an LOI. It sets out your price, deposit and timing. It is usually not binding.' },
      {
        say: 'A letter of intent for land covers a short list of terms. Each one protects you while you study the site.',
        board: {
          title: 'What a letter of intent says',
          lines: [
            'Price and how it is paid',
            'A deposit, refundable during the study period',
            'A study period, often 60 to 120 days',
            'A contingency on the approvals you need',
            'A closing date',
          ],
        },
      },
      {
        check: {
          ask: 'In a land letter of intent, why make the deposit refundable during the study period?',
          replies: ['So the seller can keep it', 'So you can walk away if the site fails your checks', 'Because banks require it', 'To lower the price'],
          right: 1,
          why: 'The study period exists to find problems: soil, utilities, flood, approvals. A refundable deposit means a bad finding costs you time, not the deposit.',
        },
      },
      { say: 'Developers work in small towns of people who remember who dealt fairly. That reputation is worth more than any one deal.' },
      { say: 'Honesty is your capital. Never claim money you do not have, and never mislead a seller about what the land could become.' },
      { say: 'Keep a log of every call and email about the site: date, who and what was said. If the deal grows, that log saves a lot of arguments.' },
      {
        code: {
          title: 'The go / no-go email',
          kind: 'write',
          prompt: 'A partner funds your studies. Write a short email about the broker’s site: say what the zoning allows, how the asking price per buildable sq ft compares with recent sales, one risk, your recommendation and the next step. 80 to 170 words.',
          starter: 'Great site, you have to buy it. It cannot lose.',
          tests: [
            { name: 'Between 80 and 170 words', words: [80, 170] },
            { name: 'At least 5 sentences', sentences: [5, null] },
            { name: 'Says what the zoning allows (zoning or FAR)', uses: 'zoning|FAR', flags: 'i' },
            { name: 'Compares price per buildable square foot', uses: 'per (buildable )?(sq|square)', flags: 'i' },
            { name: 'Names a risk or unknown', uses: 'risk|concern|flood|unknown', flags: 'i' },
            { name: 'Gives a recommendation', uses: 'recommend|propose|suggest', flags: 'i' },
            { name: 'Promises no sure thing', lacks: 'can.t lose|cannot lose|guarantee|sure thing', flags: 'i' },
          ],
          hints: [
            'Open with the site, its asking price and what the zoning lets you build. Then give the price per buildable square foot and say how it compares with recent sales.',
            'Name one real risk, such as the flood corner, say what you recommend (an offer, a study period) and end with what you will do next.',
          ],
          solution: 'Hi Sam, a broker sent us a 0.75 acre site asking $1,200,000. The zoning allows a FAR of 1.2, so about 39,204 square feet of building. That is roughly $31 per buildable square foot, a little above the $24 to $29 that nearby sites sold for. The main risk is the flood zone that clips the rear corner, and we do not yet know how much buildable area it takes. I recommend we offer about $1,000,000, with a 90 day study period and a deposit that is refundable until approvals. Next, I will get a survey quote and ask the city about the flood zone. Can we talk tomorrow?',
          review: 'Look for: the zoning result in buildable square feet, a price per buildable square foot compared with real sales, one concrete risk, a clear recommendation and a next step. No hype, no promises.',
          after: 'That is an email a partner can act on in two minutes, and it shows the work behind it.',
        },
      },
      { pause: 'Questions on the records, the price check or the letter of intent?' },
      {
        note: {
          prompt: 'In your own words: name three public records you would check on a site, and what each one tells you.',
          example: 'The assessor, for lot size and owner. The zoning code, for what I can build. The flood map, for whether the ground is risky.',
        },
      },
    ],
    recap: [
      'Screen a site with free public records: assessor, zoning code, flood map and utility maps, looking from the street.',
      'Compare the ask in price per buildable square foot against recent land sales. Acres hide what the zoning allows.',
      'A letter of intent states price, a refundable deposit, a study period and approval contingencies. It is usually not binding.',
      'Write a one-page go / no-go with the numbers, one risk, a recommendation and a next step. Be honest and unhurried.',
    ],
    words: [
      { term: 'broker', means: 'a licensed agent who finds and negotiates deals, here working for the seller' },
      { term: 'assessor', means: 'the county office that records each parcel’s size, owner and tax value' },
      { term: 'buildable square feet', means: 'the floor area the zoning lets you build on a site' },
      { term: 'letter of intent', means: 'a short, usually non-binding outline of the terms a buyer proposes' },
      { term: 'study period', means: 'the time after a contract is signed to investigate a site before committing' },
    ],
    homework: {
      deed: 'Screen one real site from public records and write a go / no-go note',
      how: '1. Pick a vacant lot in your town and view it only from the street. 2. On the county assessor’s site, note its size, owner and taxes. 3. On the city’s zoning map and code, find its zone, FAR and height limit. 4. Check the FEMA flood map for the address. 5. Compute the buildable square feet, and a price per buildable sq ft if you can find a recent sale of a nearby lot. 6. Write the 120-word go / no-go note and save it with your notes.',
      link: 'https://msc.fema.gov/portal/home',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 're302-10',
    title: 'Meeting the city: pre-application, staff reports and fees',
    minutes: 13,
    goals: [
      'Prepare for a pre-application meeting with a city planner',
      'Read a staff report and turn its conditions into budget lines',
      'Count the real cost of fees and the wait for approval',
    ],
    steps: [
      {
        say: 'Say you have an option on the site. Before you spend $100,000 on drawings, ask the city a few questions. Many cities offer a pre-application meeting.',
        board: {
          title: 'RE 302 · Lesson 10: Meeting the City',
          lines: [
            'The pre-application meeting',
            'The application package',
            'Reading a staff report',
            'Fees, conditions and time',
          ],
        },
      },
      { say: 'The planner who meets you works for the city and the public, not for you. Be prepared, be honest and listen. Planners remember who wastes their time.' },
      {
        say: 'Go in with a short package and leave with answers. Here is what to bring.',
        board: {
          title: 'Bring to the pre-application meeting',
          lines: [
            'A simple site plan sketch and a unit count',
            'The approval you think you need',
            'A short list of questions',
            'A note-taker, and a thank-you email afterward',
          ],
        },
      },
      { say: 'Good questions: Does the comprehensive plan fit? Which approvals do I need? What fees apply? How long does it take?' },
      {
        check: {
          ask: 'A staff report says a rezoning is “consistent with the comprehensive plan.” Why does that matter?',
          replies: ['It means the building is free', 'Rezonings should follow the city’s long-range plan, so it makes approval easier', 'It sets the rents', 'It replaces the public hearing'],
          right: 1,
          why: 'The comprehensive plan is the city’s long-range vision. In many states a rezoning must be consistent with it, so a request that fits the plan is far easier to approve.',
        },
      },
      {
        say: 'After the meeting comes a formal application. The package varies by city, but it usually has these parts.',
        board: {
          title: 'The application package',
          lines: [
            'Application form and fee',
            'Site plan and early building drawings',
            'Traffic study by a licensed traffic engineer',
            'Utility letters; drainage and environmental reports',
            'Neighbor notice, as the city requires',
          ],
        },
      },
      { say: 'Many of those need licensed professionals: an engineer for drainage, a traffic engineer for the study, an architect for drawings. You hire them.' },
      {
        lab: {
          title: 'Reading a staff report',
          at: 0,
          intro: 'Come to the demonstration table. A staff report for a project like ours is laid out. This is the document every council member reads.',
          steps: [
            {
              do: 'Read the first page',
              see: 'The request: rezone 1.2 acres from R-2 to MF-2 and build 40 apartments. Staff recommends approval with 12 conditions.',
            },
            {
              do: 'Find where condition 4 goes',
              ask: 'Condition 4 says the developer must pay $50,000 toward a traffic signal nearby. Where does that go in the budget?',
              replies: ['Hard cost', 'Soft cost, as a fee to the city', 'Nowhere'],
              right: 1,
              why: 'It is a payment to the city that comes with the approval, not part of the building. Budget it as a soft cost, and expect conditions like it on many projects.',
            },
            {
              do: 'Read condition 9',
              see: 'Condition 9 requires a landscaped buffer along the back lot line next to the houses. Your engineer estimates the buffer at about $40,000, and it takes two parking spaces.',
            },
            {
              do: 'Decide how to respond',
              ask: 'What do you do with a condition that costs money and parking?',
              replies: ['Ignore it', 'Budget it, show the lost spaces, and ask staff if another design could meet it', 'Appeal at once'],
              right: 1,
              why: 'Conditions are real costs. Put them in the numbers, then talk with staff early about alternatives. Fighting everything makes the next conversation harder.',
            },
            {
              do: 'Read what the neighbors wrote',
              see: 'Eleven letters came in. Most are about traffic and height. Staff answered each in the report, which shows the neighbors’ concerns are being heard.',
            },
          ],
          record: 'In your own words: how does a staff report change your budget and your design?',
          after: 'Right. A staff report is a to-do list and a price list. Read every condition as money.',
        },
      },
      {
        solve: {
          title: 'The city’s total charges',
          prompt: 'A 40-unit project pays an impact fee of $8,500 per unit, gets a $12,000 credit for an old house torn down, and must pay $50,000 toward a traffic signal. What are the total charges?',
          answer: 378000,
          tolerance: 100,
          unit: 'dollars',
          accept: ['$378,000'],
          hints: [
            'Impact fees are per unit. Multiply first, then subtract the credit.',
            '40 × 8,500 = 340,000. Subtract 12,000, then add 50,000.',
          ],
          solution: 'Impact fees = 40 × 8,500 = 340,000. Less the credit: 328,000. Plus the signal payment of 50,000: $378,000.',
          after: 'Nearly $400,000 in charges, or about $9,450 a unit. They are easy to underestimate.',
        },
      },
      { say: 'Time is the quiet cost. Remember lesson 3: while you wait for approvals you carry the land. This time we count the property tax too.' },
      {
        solve: {
          title: 'The cost of the wait',
          prompt: 'Land costing $1,500,000 is financed at 7% interest only, and property tax is 1.2% of its cost a year. Approvals take 8 months. What does the wait cost in interest plus tax?',
          answer: 82000,
          tolerance: 100,
          unit: 'dollars',
          accept: ['$82,000'],
          hints: [
            'Work out a year of interest and a year of tax, then add them.',
            '105,000 + 18,000 = 123,000 a year. Take 8/12 of it.',
          ],
          solution: 'Interest = 1,500,000 × 0.07 = 105,000 a year. Tax = 1,500,000 × 0.012 = 18,000. Together 123,000. For 8 months: 123,000 × 8/12 = $82,000.',
          after: 'About $10,000 a month, just to wait. Every month you save by preparing well pays you back.',
        },
      },
      {
        check: {
          ask: 'The planner says the project will probably need a traffic study. When should you order it?',
          replies: ['After the hearing', 'Early, since it takes weeks and its findings can shape the design', 'Never', 'Only if a neighbor asks'],
          right: 1,
          why: 'A traffic study takes time, and if it finds a problem you would rather learn that before the drawings are finished. Early studies are cheap compared with late redesigns.',
        },
      },
      { say: 'If staff proposes a condition you cannot meet, say so early, in writing, with an alternative. Surprises in the hearing room cost goodwill.' },
      { say: 'Know the rules about talking to decision makers. In many places, council members may not discuss a pending case privately. Ask the planner.' },
      { say: 'Do not play a licensed professional yourself: let the engineer sign the engineering and the architect the plans. It is the law and good sense.' },
      { say: 'Everything you tell the city must be true. A false statement in an application can put an approval at risk, and it can end a career.' },
      {
        say: 'End every meeting with a plan. A short email the next day shows you were listening, and it gives you a record of what the city said.',
        board: {
          title: 'After the meeting',
          lines: [
            'Send a thank-you email within a day',
            'Restate what you heard and what you will do',
            'Add every fee and condition to the budget',
            'Update the schedule: how many months?',
          ],
        },
      },
      { pause: 'Questions on the meeting, the staff report or the fees?' },
      {
        explain: {
          ask: 'In your own words: why meet the planner before paying for full drawings?',
          look: ['cost', 'early', 'approval', 'questions', 'planner', 'risk'],
          model: 'The planner can tell me which approvals I need, which departments will object and what fees apply, before I have spent much. Learning that early costs almost nothing, and learning it after full drawings can cost a lot.',
        },
      },
    ],
    recap: [
      'A pre-application meeting is cheap insurance: bring a sketch and questions, listen, and send a thank-you email.',
      'A staff report lists the request, the recommendation and the conditions. Treat every condition as a budget line and a design change.',
      'City charges include impact fees per unit, credits and payments such as a share of a traffic signal.',
      'The wait costs interest and property tax every month. Prepare well and be truthful in every filing.',
    ],
    words: [
      { term: 'pre-application meeting', means: 'an early meeting with city planners before a formal application' },
      { term: 'comprehensive plan', means: 'a city’s long-range plan for how land will be used' },
      { term: 'staff report', means: 'the planners’ written review and recommendation sent to the deciding board' },
      { term: 'conditions of approval', means: 'requirements the city attaches to granting an approval' },
      { term: 'traffic study', means: 'a licensed engineer’s analysis of the trips a project will add' },
    ],
    homework: {
      deed: 'Prepare for a pre-application meeting: email draft and fee list',
      how: '1. Find your city or county planning department’s page on pre-application meetings or development review. 2. Note what it offers, what it costs and how to book. 3. For a made-up 12-unit project, write the short email you would send to request the meeting. Do not send it unless you really have a project. 4. Write eight questions you would ask. 5. Find the fee schedule and list the application fee and the impact fee per apartment. Save it all as one file.',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 're302-11',
    title: 'The lender package and the investor update',
    minutes: 14,
    goals: [
      'Build a sources-and-uses table that balances',
      'List what a lender wants in a package from a developer',
      'Write an honest investor update when something goes wrong',
    ],
    steps: [
      {
        say: 'Money is the next conversation, with two audiences. A lender wants to be repaid. Investors want a return. Both want the truth, early.',
        board: {
          title: 'RE 302 · Lesson 11: Lenders and Investors',
          lines: [
            'Sources and uses',
            'The lender package',
            'Staying honest with investors',
            'The monthly update',
          ],
        },
      },
      {
        say: 'Our case is a 36-unit building that costs $8,400,000. Start with the one table every lender reads first: where the money comes from and where it goes.',
        board: {
          title: 'Sources and uses',
          lines: [
            'Uses: land, hard, soft, contingency, interest = $8,400,000',
            'Source: construction loan, 62.5% = $5,250,000',
            'Source: equity, 37.5% = $3,150,000',
            'Sources must equal uses, to the dollar',
          ],
        },
      },
      { say: 'If your sources do not equal your uses, nothing else on the page will be believed. Check this one table three times before you send anything.' },
      {
        check: {
          ask: 'A lender sees sources of $8,100,000 and uses of $8,400,000. What is wrong?',
          replies: ['Nothing', 'There is a $300,000 gap; every use must be funded before the lender will go on', 'Uses should always be smaller', 'The lender will fill the gap'],
          right: 1,
          why: 'Sources must equal uses. A gap means the project cannot be finished, and no lender wants to start a building that is short of money.',
        },
      },
      {
        say: 'Then the package itself. Lenders expect a folder, and a first-time developer should bring everything in it, neatly.',
        board: {
          title: 'The lender package',
          lines: [
            'Budget with a basis for each line',
            'Pro forma with rent comps and a stress case',
            'Plans, approvals and the builder’s contract',
            'Your track record and financial statement',
            'Phase I report, survey and title commitment',
          ],
        },
      },
      { say: 'The lender will order its own appraisal and an engineer to review the budget. It will also ask for guarantees from you.' },
      {
        solve: {
          title: 'How much equity?',
          prompt: 'A building’s total uses are $7,200,000. The lender offers 65% of cost. How much equity must the sources include?',
          answer: 2520000,
          tolerance: 100,
          unit: 'dollars',
          accept: ['$2,520,000'],
          hints: [
            'If the loan is 65%, equity is the other share.',
            '35% × 7,200,000.',
          ],
          solution: 'Equity share = 100% − 65% = 35%. Equity = 0.35 × 7,200,000 = $2,520,000.',
          after: 'And the table balances: $4,680,000 of loan plus $2,520,000 of equity is $7,200,000.',
        },
      },
      {
        lab: {
          title: 'Defending the lease-up plan',
          at: 1,
          intro: 'Come to the leasing desk. The lender’s analyst asked how fast this building can fill. Rosa and I will answer with evidence.',
          steps: [
            {
              do: 'Read Rosa’s record',
              see: 'Rosa’s last two new buildings leased 7 and 9 apartments a month through the first year. She keeps the sheets.',
            },
            {
              do: 'Test the plan against the record',
              ask: 'The pro forma plans 12 leases a month. What will the lender’s analyst say?',
              replies: ['That is great news', 'The record says 7 to 9, so you must show why 12 is possible', 'Lease even faster'],
              right: 1,
              why: 'Plans are judged against real results. A pace above the track record needs a reason, such as less competition. Otherwise lenders cut it back themselves.',
            },
            {
              do: 'Reset the plan at 8 a month',
              ask: 'The building has 36 units, and stabilization is 90%, which is about 33 units. At 8 leases a month, about how many months?',
              replies: ['3 months', '5 months', '9 months'],
              right: 1,
              why: '33 ÷ 8 is just over 4, so plan 5 months. Each month of interest and unrented units is real money, so the slower plan costs more.',
            },
            {
              do: 'Find the cost of carrying the building',
              ask: 'While the building fills, it earns less than it costs to carry. Where does the budget cover that?',
              replies: ['Nowhere', 'In the interest reserve and an operating reserve', 'In hard costs'],
              right: 1,
              why: 'Lease-up has its own money: the interest reserve for the loan and often an operating reserve for the early deficit. Without them the owners must find cash fast.',
            },
          ],
          record: 'In your own words: why do lenders compare your lease-up plan with a track record?',
          after: 'Yes. A believable pace beats an impressive one. Lenders trust plans that look like the past.',
        },
      },
      { say: 'Now the people who put in equity. Raising money from others is regulated. Offering a share of profits usually counts as selling a security.' },
      { say: 'That takes a securities lawyer. Many people learn by working for a developer first, then partner on a small project. In class, you practice on paper.' },
      {
        say: 'Once money is in, you report to it. A monthly update takes thirty minutes to write and saves a thousand worries.',
        board: {
          title: 'The monthly investor update',
          lines: [
            'Progress: percent complete against the schedule',
            'Budget: spent, committed and contingency left',
            'Problems found, and what you are doing about them',
            'Next month, and any decision you need',
          ],
        },
      },
      { say: 'Keep the update’s numbers the same as the lender’s: the same budget lines and the same dates. Two versions of the truth cause trouble.' },
      {
        solve: {
          title: 'How much contingency is used?',
          prompt: 'A project has a contingency of $300,000, of which $90,000 has been spent. The building is 70% complete. What percent of the contingency is used?',
          answer: 30,
          tolerance: 0.5,
          unit: 'percent',
          accept: ['30%'],
          hints: [
            'Divide the amount spent by the whole contingency.',
            '90,000 ÷ 300,000.',
          ],
          solution: 'Used = 90,000 ÷ 300,000 = 0.30, or 30%.',
          after: 'Thirty percent used at 70% complete is a healthy sign. Compare the two numbers every month.',
        },
      },
      {
        check: {
          ask: 'A project is 40% complete and 80% of its contingency is spent. How should the update treat that?',
          replies: ['Leave it out', 'Say plainly that contingency is outrunning the work, why, and your plan', 'Say that everything is fine', 'Wait for the lender to ask'],
          right: 1,
          why: 'Contingency running ahead of progress is the clearest early warning. Investors can work with a problem they know about. They cannot forgive one that was hidden.',
        },
      },
      { say: 'Equity partners rarely read every page. They read the first paragraph of your update, so make it the true summary of the month.' },
      { say: 'A first-time developer often needs a partner with a track record, or a guarantor, before a lender says yes. That is normal, not a failure.' },
      { say: 'Bad news early is a problem you solve together. Bad news late feels like a betrayal. Investors forgive overruns far more easily than surprises.' },
      {
        code: {
          title: 'An honest investor update',
          kind: 'write',
          prompt: 'The building is 40% complete, 80% of the contingency is spent because rock was found in the excavation, and the schedule slipped three weeks. Write a short, honest update paragraph: progress, budget, the problem and your plan. 70 to 150 words.',
          starter: 'Everything is going great and there is nothing to worry about.',
          tests: [
            { name: 'Between 70 and 150 words', words: [70, 150] },
            { name: 'At least 4 sentences', sentences: [4, null] },
            { name: 'Says the percent complete (40)', uses: '40|forty', flags: 'i' },
            { name: 'Mentions the contingency', uses: 'contingency', flags: 'i' },
            { name: 'Names the cause (rock)', uses: 'rock', flags: 'i' },
            { name: 'Says what happens next', uses: 'plan|will|next|ask', flags: 'i' },
            { name: 'Does not hide or spin it', lacks: 'nothing to worry|everything is (going )?great|no problem', flags: 'i' },
          ],
          hints: [
            'Say first how far along the building is and how far the schedule slipped. Then explain the cause in plain words: the rock.',
            'Give the budget fact: how much of the contingency is spent. End with what you are doing about it and when they will hear from you next.',
          ],
          solution: 'The building is 40 percent complete, and the schedule has slipped about three weeks. The cause is rock found during excavation, which took more time and money than expected. About 80 percent of our contingency is now spent, which is more than we planned at this stage. We have asked the builder for a firm price on the remaining work and will review every other line for savings. If the price holds, we expect to finish within the budget with a small cushion. I will send the builder’s revised schedule and a new budget next week, and I am glad to talk by phone before then.',
          review: 'Look for: percent complete, the real cause, the contingency fact stated plainly, a concrete plan and a date for the next news. No spin, no blame, no hiding.',
          after: 'That is a paragraph an investor can trust, because it says the hard part first.',
        },
      },
      { pause: 'Questions on the package, the sources and uses or the update?' },
      {
        note: {
          prompt: 'In your own words: what does a lender need to see before trusting a first-time developer?',
          example: 'A balanced sources and uses, a budget with sources, rents backed by comps, approvals in hand and a builder with a firm price. Also a partner with a track record.',
        },
      },
    ],
    recap: [
      'Sources must equal uses to the dollar. With a 65% loan, equity is the other 35% of total cost.',
      'A lender package holds the budget, pro forma and stress case, plans, approvals, builder’s contract, track record and reports.',
      'Plans are judged against track records, so use a lease-up pace that looks like real results.',
      'Raising equity is regulated, so use a lawyer. Update investors monthly and tell bad news early and plainly.',
    ],
    words: [
      { term: 'sources and uses', means: 'a table of where a project’s money comes from and what it pays for' },
      { term: 'track record', means: 'the record of projects a developer has finished and how they went' },
      { term: 'personal guarantee', means: 'a promise by a person to repay a loan if the project cannot' },
      { term: 'operating reserve', means: 'cash set aside to cover a new building’s early shortfalls' },
      { term: 'security', means: 'an investment in which people put in money expecting profit from others’ work' },
    ],
    homework: {
      deed: 'Make a sources-and-uses table and a one-page lender summary',
      how: '1. Use a project budget of your own, from lesson 6, or invent one near $6,000,000. This is practice only: do not ask anyone for money. 2. In a spreadsheet, list the uses and the sources (a loan at 60 to 65% and equity) and prove they are equal. 3. Write a one-page summary with the site, the units, the budget, the NOI and the yield on cost. 4. List five documents a lender would ask for next. 5. Save the sheet and the page.',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 're302-12',
    title: 'Building it: change orders, pay apps and the handoff',
    minutes: 14,
    goals: [
      'Handle an RFI and a change order as the owner’s representative',
      'Check a pay application and know what retainage does',
      'Run a punch list and hand the building to the property manager',
    ],
    steps: [
      {
        say: 'Construction is the builder’s job, but it is the owner’s money. So developers hire an owner’s representative to watch cost, schedule and quality.',
        board: {
          title: 'RE 302 · Lesson 12: Building It',
          lines: [
            'The owner’s representative',
            'RFIs, change orders and pay apps',
            'Inspections and the punch list',
            'Handoff to the property manager',
          ],
        },
      },
      { say: 'Three kinds of paper move all day on a site: RFIs, change orders and pay applications. Learn what each does and who signs it.' },
      {
        say: 'Each has a job, and each leaves a record. Without the record, a dispute becomes one person’s word against another’s.',
        board: {
          title: 'The paper of construction',
          lines: [
            'RFI: builder asks a question about the drawings',
            'Change order: a signed change in price or time',
            'Pay application: monthly bill, AIA G702 and G703',
            'Lien waivers: signed with every payment',
          ],
        },
      },
      { say: 'A real moment: the excavator hits an old buried foundation. The builder sends an RFI, then a change order for $85,000. You must decide quickly.' },
      { say: 'A good owner’s rep asks: Was it knowable? Is the price fair? Is there a cheaper fix? Does it delay the schedule? Then they decide in writing.' },
      {
        check: {
          ask: 'A builder says, “We found a buried foundation. I’ll do the extra work now and bill you later.” What is the right reply?',
          replies: ['Fine, go ahead', 'Stop; any change in price or time needs a signed change order first', 'Pay twice the amount', 'Fire the builder'],
          right: 1,
          why: 'Work done before a signed change order leaves the price and the need open to argument later. Agree to the change in writing before it starts, except in an emergency.',
        },
      },
      {
        say: 'When a change order arrives, take it apart the same way every time. The same four questions work on a $5,000 change and an $85,000 one.',
        board: {
          title: 'Evaluating a change order',
          lines: [
            'What happened, in plain words',
            'Price: labor, materials and the builder’s markup',
            'Days added to the schedule',
            'Paid from contingency, or does the budget change?',
          ],
        },
      },
      {
        solve: {
          title: 'The contingency that is left',
          prompt: 'A project has a contingency of $200,000. $60,000 is already used, and the $85,000 change order is approved. How much contingency remains?',
          answer: 55000,
          tolerance: 100,
          unit: 'dollars',
          accept: ['$55,000'],
          hints: [
            'Subtract everything used or approved from the contingency.',
            '60,000 + 85,000 = 145,000. Subtract from 200,000.',
          ],
          solution: 'Used or approved = 60,000 + 85,000 = 145,000. Remaining = 200,000 − 145,000 = $55,000.',
          after: 'Only $55,000 left, with the building not yet framed. That is the kind of number an update must report.',
        },
      },
      { say: 'Safety first: a construction site is the builder’s to control. Visit only with the superintendent, in a hard hat, boots and a vest.' },
      {
        solve: {
          title: 'Retainage held',
          prompt: 'The builder’s contract is $4,000,000. So far $2,400,000 has been billed, and 10% retainage is held on every bill. How much retainage is being held?',
          answer: 240000,
          tolerance: 100,
          unit: 'dollars',
          accept: ['$240,000'],
          hints: [
            'Retainage is a share of what has been billed.',
            '10% of 2,400,000.',
          ],
          solution: 'Retainage held = 0.10 × 2,400,000 = $240,000.',
          after: 'That $240,000 is the builder’s incentive to finish and fix defects. It is released only at the end.',
        },
      },
      {
        lab: {
          title: 'The punch list walk',
          at: 2,
          intro: 'Come to the model unit. The building is nearly finished. Hector and I will walk it with a punch list, the list of items still to fix.',
          steps: [
            {
              do: 'Read the punch list',
              see: 'Forty items: scuffed paint, a sticking cabinet door, a loose pull, a missing outlet cover, and a smoke alarm lying on the counter, not on the ceiling.',
            },
            {
              do: 'Decide what must be done before move-in',
              ask: 'Which item must be fixed before anyone can move in?',
              replies: ['The scuffed paint', 'The sticking cabinet door', 'The smoke alarm that is not installed'],
              right: 2,
              why: 'Life-safety items are not cosmetic. Smoke alarms are required by code, and the inspector will not sign off on the building without them working.',
            },
            {
              do: 'Open the utility closet',
              see: 'Hector points at the water heater. The pipe from its relief valve has a cap on the end, put there to keep the floor dry.',
            },
            {
              do: 'Decide what to do about the cap',
              ask: 'The relief valve’s pipe is capped. What should happen?',
              replies: ['Leave it; it looks neat', 'Remove the cap now and tell the builder and the inspector: it is a safety device', 'Paint it'],
              right: 1,
              why: 'The relief valve must be free to open. A capped pipe defeats the safety that stops a water heater from bursting. Safety items come before everything else on the list.',
            },
            {
              do: 'Get the final inspection',
              see: 'The city’s final inspection passes, and a certificate of occupancy is issued. Rosa can sign leases at last.',
            },
          ],
          record: 'In your own words: how do you sort a punch list between safety items and cosmetic ones?',
          after: 'That is the order: safety, then function, then looks. A certificate of occupancy only means it is legal to move in, not that it is finished.',
        },
      },
      {
        check: {
          ask: 'At completion the builder asks for the retainage. What must come first?',
          replies: ['Nothing, pay it', 'The punch list finished, final lien waivers and inspections passed', 'A one-year wait', 'A new price'],
          right: 1,
          why: 'Retainage is held until the work is complete and accepted. Releasing it earlier gives away the owner’s last leverage over unfinished and defective work.',
        },
      },
      { say: 'Never climb into anything you were not shown, and never work on a site yourself without training. Walking one safely is a skill.' },
      { say: 'Builders usually warrant their work for a year after completion. Keep a list of every defect that shows up, and report each one before the year ends.' },
      {
        say: 'Then the handoff. This is where development meets PM 202. Give the manager the knowledge, not only the keys.',
        board: {
          title: 'The handoff to the property manager',
          lines: [
            'Keys, access codes and as-built drawings',
            'Warranties and equipment manuals',
            'Where every shutoff valve and breaker is',
            'Vendor list and the builder’s contacts',
            'A walk-through with the maintenance team',
          ],
        },
      },
      { say: 'Take photos at every visit, dated, of the work and of any problem. Photos settle arguments about what was where before the drywall went up.' },
      { say: 'Write a short weekly report: work done, money spent, changes, problems, next week’s plan. It becomes the project’s memory in any dispute.' },
      { pause: 'Questions on change orders, pay applications or the handoff?' },
      {
        explain: {
          ask: 'In your own words: why must a change order be signed before the work starts?',
          look: ['signed', 'price', 'time', 'agreement', 'dispute', 'budget'],
          model: 'A signed change order records the new price and the new time before anyone spends money. Without it, the builder and owner can disagree later about what was agreed, and the budget can slip without anyone deciding.',
        },
      },
    ],
    recap: [
      'The owner’s rep watches cost, schedule and quality. RFIs ask questions, change orders change price or time, and pay applications bill monthly.',
      'Take any change order apart the same way: what happened, price, days, and how it is paid. Sign before work starts.',
      'Retainage is released only after the punch list, final lien waivers and inspections. Safety items on a punch list come first.',
      'Hand the building to the property manager with drawings, warranties, manuals and a walk-through.',
    ],
    words: [
      { term: 'RFI', means: 'a request for information: the builder’s written question about the plans' },
      { term: 'change order', means: 'a signed agreement to change a construction contract’s price or time' },
      { term: 'punch list', means: 'the list of small items left to fix before a building is accepted' },
      { term: 'as-built drawings', means: 'plans updated to show the building as it was really built' },
      { term: 'owner’s representative', means: 'the person who protects the owner’s interests during construction' },
    ],
    homework: {
      deed: 'Observe a building going up and write a weekly owner’s report',
      how: '1. Find a building under construction near you and watch it only from the public sidewalk. Never enter the fence. 2. Note what stage it is at, and find the posted permit sign if there is one. 3. Look up its permit on the city’s online permit portal and note the stated value and the dates. 4. Write the one-page weekly report you would write as an owner’s rep: work seen, stage, any visible problems, a question for the builder and next week’s plan. Save it.',
    },
  },
  // ───────────────────────── 13 ─────────────────────────
  {
    id: 're302-13',
    title: 'Your project, step 1: choose the site and the question',
    minutes: 12,
    goals: [
      'Choose a real, small site you can study from public records',
      'Write one clear question your study will answer',
      'Plan four sittings and set up a project folder',
    ],
    steps: [
      {
        say: 'For the next four lessons you build one thing of your own: a feasibility study of a small project on a real site in your town. No money at risk.',
        board: {
          title: 'RE 302 · Lesson 13: Plan Your Project',
          lines: [
            'The project in one sentence',
            'Choose one real site',
            'What you will produce',
            'Four sittings, four steps',
          ],
        },
      },
      {
        say: 'You will finish with a short memo and a spreadsheet. Here is what the project is and what it is not.',
        board: {
          title: 'Your project: a feasibility memo',
          lines: [
            'A real parcel, studied from public records only',
            'A small project: 4 to 12 apartments, or a cottage',
            'A budget, a pro forma and a stress test',
            'A two-page memo with a clear answer: go or no-go',
          ],
        },
      },
      { say: 'You keep it. It is real work, the same steps a developer’s analyst takes in the first week of a new deal, and it can sit in a portfolio.' },
      { say: 'Choose the site first. Pick a vacant lot, a parking lot or a tired building on a street you know.' },
      { say: 'Small is better, since you must finish in four sittings. A site you can see from the sidewalk is best.' },
      {
        say: 'A good practice site has a few things in common. Check each one before you commit to it.',
        board: {
          title: 'A good practice site',
          lines: [
            'Vacant or underused, so the question is real',
            'Zoning information easy to find online',
            'Small: under about one acre',
            'Public records available for it',
            'Visible from a public street',
          ],
        },
      },
      { say: 'The rules of the game: stay on public streets, use only public records, and do not contact the owner or the neighbors. This is a study, not an offer.' },
      {
        check: {
          ask: 'Which lot is the best choice for this project?',
          replies: ['A 60-acre parcel outside town', 'A 0.3 acre vacant lot you can see from the sidewalk, with zoning online', 'A private yard behind a locked gate', 'A lot in another country'],
          right: 1,
          why: 'Small, visible and well documented. A huge parcel is a different job, and you must never enter private property or gates to study a site.',
        },
      },
      {
        lab: {
          title: 'Comparing candidate sites',
          at: 0,
          intro: 'Come to the demonstration table. Three candidate lots are laid out. Let’s pick the best one for a first project.',
          steps: [
            {
              do: 'Read the three candidates',
              see: 'Lot A: 0.25 acre, vacant, zoned for apartments, on a bus line. Lot B: 0.3 acre, vacant, zoned for houses only. Lot C: 2 acres, zoned industrial, a former gas station.',
            },
            {
              do: 'Pick the cleanest question',
              ask: 'Which lot gives a first project the cleanest question?',
              replies: ['Lot A', 'Lot B', 'Lot C'],
              right: 0,
              why: 'Lot A already allows apartments, so you can test the numbers directly. B would need a rezoning, which is a project of its own, and C may be contaminated and is too big.',
            },
            {
              do: 'Draft the question',
              ask: 'Which question is the best one for the study?',
              replies: ['Is this a good lot?', 'Would a 10-unit apartment building pencil on Lot A at today’s costs and rents?', 'Will the neighbors like it?'],
              right: 1,
              why: 'A good question names the project, the site and the test. “Pencil” has a yes or no answer that you can reach with numbers.',
            },
            {
              do: 'Plan your sittings',
              see: 'Rosa slides over a card. Sitting 1: plan. Sitting 2: the numbers. Sitting 3: check them. Sitting 4: finish and show. Put each on your calendar now.',
            },
          ],
          record: 'In your own words: what makes a good project question?',
          after: 'Good. A clear question is half the study. The numbers will answer it for you.',
        },
      },
      { say: 'A good question names the project, the site and the test. “Would ten apartments pencil here?” can be answered with numbers.' },
      {
        solve: {
          title: 'Size Lot A',
          prompt: 'Lot A is 0.25 acre (one acre is 43,560 sq ft). FAR is 1.0, coverage is 60% and height is 3 stories. The rentable share is 80% and the average unit is 750 sq ft. How many units fit? Round down and ignore parking.',
          answer: 11,
          unit: 'units',
          hints: [
            'Lot area = 0.25 × 43,560. Run FAR, and footprint times stories, and keep the lowest.',
            'Lot 10,890. FAR gives 10,890; footprint 6,534 × 3 = 19,602. Lowest is 10,890. Then 80%, then ÷ 750.',
          ],
          solution: 'Lot = 0.25 × 43,560 = 10,890 sq ft. FAR: 10,890. Footprint: 6,534 × 3 = 19,602. Lowest: 10,890. Rentable: 0.80 × 10,890 = 8,712. Units: 8,712 ÷ 750 = 11.6, so 11.',
          after: 'Eleven. A fine size: big enough to matter, small enough to finish.',
        },
      },
      {
        say: 'Here is the plan for the four sittings. Each one has a job, and each lesson’s homework is that step done in real life.',
        board: {
          title: 'The four sittings',
          lines: [
            '13 Plan: site, question, list of what to find',
            '14 Do: site sheet, budget, pro forma',
            '15 Check: stress test, a second opinion',
            '16 Finish: memo, summary, show it',
          ],
        },
      },
      { say: 'Why a paper study? Real projects start exactly this way. The first week of a deal is questions and spreadsheets, long before anyone digs.' },
      { say: 'Write down every assumption as you go. Mark each guess “assumption” and note where it came from. A reader should never have to wonder.' },
      {
        check: {
          ask: 'You do not know the cap rate for your town. What is the honest way to handle it?',
          replies: ['Pick one quietly', 'State a labeled assumption, say where it came from and test it higher and lower', 'Leave the cap rate out', 'Use the lowest one so the project looks good'],
          right: 1,
          why: 'Honest work shows what is assumed and how much it matters. Testing higher and lower tells the reader how much the answer depends on the guess.',
        },
      },
      { say: 'Keep one folder, one spreadsheet and one notes file for the project. Put the date in the file names. You will be glad of it in lesson 16.' },
      { pause: 'Any questions about the project, the site rules or the plan?' },
      {
        note: {
          prompt: 'In your own words: write the one-sentence question your project will answer.',
          example: 'Would a 10-unit apartment building pencil on the vacant lot at 5th and Oak at today’s costs and rents?',
        },
      },
    ],
    recap: [
      'The project is a paper feasibility study of one small real site: a budget, a pro forma, a stress test and a two-page memo.',
      'Choose a small, visible, well-documented site, and use only public records. Do not contact the owner or enter the property.',
      'Write a question that names the project, the site and the test, so the numbers can answer it.',
      'Plan four sittings, label every assumption and keep one project folder.',
    ],
    words: [
      { term: 'feasibility study', means: 'an early analysis of whether a project can work, before real money is spent' },
      { term: 'assumption', means: 'a number or fact you estimate and label, because you cannot yet know it' },
      { term: 'parcel', means: 'a single lot of land with its own record at the county' },
      { term: 'underused site', means: 'land with a use far below what its zoning would allow' },
    ],
    homework: {
      deed: 'Choose your project site and write your one-sentence question',
      how: '1. Choose a small vacant or underused site you can see from a public street. Do not enter it or contact its owner. 2. On the county assessor’s site, record its address, parcel number and lot size. 3. On the city’s zoning map, record its zone and the zone’s FAR, coverage, height and parking rules if you can find them. 4. Write your one-sentence project question. 5. Put four sittings on your calendar. 6. Save it all in a new project folder.',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 're302-14',
    title: 'Your project, step 2: the site sheet, budget and pro forma',
    minutes: 14,
    goals: [
      'Build a five-tab spreadsheet from site to pro forma',
      'Turn rent listings into one defensible rent',
      'Source and label every assumption in the sheet',
    ],
    steps: [
      {
        say: 'Today you do the work. Open your spreadsheet and build it in the order a developer would: site, rents, costs, income, tests.',
        board: {
          title: 'RE 302 · Lesson 14: Do the Numbers',
          lines: [
            'The site sheet: what fits',
            'Rents from real listings',
            'The budget, then the pro forma',
            'Label every assumption',
          ],
        },
      },
      {
        say: 'Five tabs are enough. Keep them simple, and give each one a single job.',
        board: {
          title: 'The order of the sheet',
          lines: [
            'Tab 1 Site: lot, rules, units',
            'Tab 2 Rents: five comps, effective rent',
            'Tab 3 Budget: land, hard, soft, contingency',
            'Tab 4 Pro forma: NOI, yield, spread, margin',
            'Tab 5 Assumptions: every guess and its source',
          ],
        },
      },
      { say: 'Start with the site tab. Put in the rules from lesson 5: FAR, coverage, height and parking. The smallest result sets the units. Round down.' },
      { say: 'Do the budget before the pro forma. You cannot judge the income until you know what the income must pay back.' },
      {
        say: 'Then rents. Find five similar apartments for rent near your lot on public listing sites.' },
      { say: 'Note rent, size, age and any free month for each. Use the median, not the best.',
      },
      {
        lab: {
          title: 'Pulling rent comps',
          at: 1,
          intro: 'Come to the leasing desk. Rosa has five listings for apartments near a practice site. Let’s turn them into one rent for the pro forma.',
          steps: [
            {
              do: 'Read the five listings',
              see: 'Asking rents for similar one-bedrooms of 700 to 800 sq ft: $1,850, $1,900, $2,000, $1,950 and $2,100. The $2,100 unit is brand new and gives one free month on a 12-month lease.',
            },
            {
              do: 'Find the effective rent of the new unit',
              ask: 'What is the effective monthly rent of the $2,100 unit, spreading the free month over 12?',
              replies: ['$2,100', '$1,925', '$1,750'],
              right: 1,
              why: '11 × $2,100 = $23,100 over 12 months, which is $1,925 a month. The pro forma should use what a renter really pays.',
            },
            {
              do: 'Pick one rent for the sheet',
              ask: 'The effective rents are now $1,850, $1,900, $1,925, $1,950 and $2,000. Which rent should the pro forma use?',
              replies: ['$2,000, the highest', '$1,925, the median', '$1,850, always the lowest'],
              right: 1,
              why: 'The median ignores one unusual listing in either direction. Use evidence from the middle, then test a lower rent in the stress case.',
            },
            {
              do: 'Compare like with like',
              see: 'Rosa reminds you: note each building’s age, size and what rent includes, such as parking or utilities. Do not compare a new building with a tired one without saying so.',
            },
          ],
          record: 'In your own words: why use the median of effective rents and not the best listing?',
          after: 'Good. The best listing is the one the seller wants you to see. The median is what the market says.',
        },
      },
      {
        solve: {
          title: 'The median rent',
          prompt: 'Five similar apartments rent for $1,600, $1,750, $1,700, $1,900 and $1,650 a month. What is the median rent?',
          answer: 1700,
          tolerance: 1,
          unit: 'dollars',
          accept: ['$1,700'],
          hints: [
            'Put the five rents in order from low to high.',
            '1,600, 1,650, 1,700, 1,750, 1,900. Take the middle one.',
          ],
          solution: 'In order: 1,600, 1,650, 1,700, 1,750, 1,900. The middle value is $1,700.',
          after: 'The average would be $1,720, pulled up by the one high listing. The median is steadier.',
        },
      },
      {
        say: 'Now costs. Each number needs a basis, and the basis should be something you can name. This is what to use for a first pass.',
        board: {
          title: 'Cost assumptions',
          lines: [
            'Hard: price per sq ft × gross area + site work',
            'Soft: about 20–25% of hard',
            'Contingency: 5–10% of hard',
            'Land: recent sales of similar lots, not a guess',
          ],
        },
      },
      {
        check: {
          ask: 'Which is an honest way to estimate hard cost for your practice study?',
          replies: ['One internet article, stated as fact', 'A local builder’s ballpark or a cost guide, labeled an assumption with its source', 'Whatever makes the yield look best', 'The cheapest price per sq ft in the country'],
          right: 1,
          why: 'A study is only as good as its sources. A local ballpark or a published guide can be cited, and the reader can judge it. Say it is an assumption.',
        },
      },
      { say: 'For land, look at recent sales of similar lots from public records or a broker. The assessor’s value is only a rough guide.' },
      { say: 'Then use the residual from lesson 2 to see what you could afford to pay for the land.' },
      {
        say: 'Then the pro forma. Put it on one tab so a reader can follow it from top to bottom.',
        board: {
          title: 'The pro forma on one tab',
          lines: [
            'Rent × units × 12 = gross income',
            'Less 5% vacancy = effective gross income',
            'Less expenses, about 35% = NOI',
            'Yield on cost = NOI ÷ total cost',
            'Spread over your labeled cap rate',
          ],
        },
      },
      {
        solve: {
          title: 'The NOI of a small building',
          prompt: 'A small building has 8 units at $2,000 a month. Vacancy is 5% and operating expenses are 35% of effective gross income. What is the NOI?',
          answer: 118560,
          tolerance: 50,
          unit: 'dollars',
          accept: ['$118,560'],
          hints: [
            'Gross income = 8 × 2,000 × 12. Then take off the vacancy.',
            '192,000 less 5% = 182,400. Expenses are 35% of that. Subtract them.',
          ],
          solution: 'Gross = 8 × 2,000 × 12 = 192,000. Vacancy 5%: 182,400. Expenses 35%: 63,840. NOI = 182,400 − 63,840 = $118,560.',
          after: 'That is the number your yield on cost is built on. Now you see why the rent matters so much.',
        },
      },
      {
        check: {
          ask: 'Your pro forma uses the best rent you found. A reviewer asks why. What is the right fix?',
          replies: ['Nothing; it is fine', 'Use the median of effective rents and show a lower case in the stress test', 'Raise it to match the newest building', 'Delete the rent line'],
          right: 1,
          why: 'A rent taken from the top of the range makes the project look better than the evidence supports. The median, plus a stress case, is honest and defensible.',
        },
      },
      { say: 'Do not let the sheet look more certain than it is. Round to the nearest thousand. A cost of $2,173,481 looks exact, but the truth is a range.' },
      { say: 'Cite sources in a column: “web listing, date,” “builder ballpark, called Tuesday,” “city code, section.” That column makes it real work.' },
      { say: 'If a number is missing, do not invent it. Say what you assumed, why, and what range you tested. An honest gap beats false precision.' },
      { pause: 'Questions on the tabs, the rents or the costs?' },
      {
        explain: {
          ask: 'In your own words: why label every assumption in a feasibility study?',
          look: ['assumption', 'source', 'reader', 'honest', 'test', 'range'],
          model: 'Because the reader needs to know which numbers are facts and which are guesses. If I label each one and say where it came from, someone else can check it and see how much my answer depends on it.',
        },
      },
    ],
    recap: [
      'Build five tabs in order: site, rents, budget, pro forma and assumptions. Do the budget before the pro forma.',
      'Use the median of effective rents from five similar listings, and compare like with like.',
      'Each cost has a named basis: a builder ballpark or cost guide, a percent for soft costs, a contingency and recent land sales.',
      'Round, cite a source for each number and label guesses honestly. Never invent a missing number.',
    ],
    words: [
      { term: 'median', means: 'the middle value when numbers are put in order' },
      { term: 'comps', means: 'comparable properties used to judge rent or value' },
      { term: 'basis', means: 'the stated reason or source behind a number' },
      { term: 'effective gross income', means: 'rent collected after vacancy and credit loss' },
    ],
    homework: {
      deed: 'Build your project’s five-tab spreadsheet from site to pro forma',
      how: '1. Open a spreadsheet and make five tabs: Site, Rents, Budget, Pro forma and Assumptions. 2. Site: enter the lot size and rules from your last homework and work out the units. 3. Rents: find five similar apartments for rent near your site, record rent, size and any free month, and compute the median effective rent. 4. Budget: fill land, hard, soft and contingency with a basis for each. 5. Pro forma: compute NOI, yield on cost, and the spread over a labeled cap rate. 6. In Assumptions, list every guess with its source.',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 're302-15',
    title: 'Your project, step 3: check it, stress it, ask someone',
    minutes: 13,
    goals: [
      'Check a feasibility sheet for arithmetic and reasonableness errors',
      'Build a sensitivity table and find the break-even rent',
      'Ask a real professional a polite, specific question',
    ],
    steps: [
      {
        say: 'A first draft is never done. Today you try to break your own study and find its weakest point.',
        board: {
          title: 'RE 302 · Lesson 15: Check and Improve',
          lines: [
            'Check the arithmetic',
            'Stress test and break-even',
            'Find the weakest assumption',
            'Ask a real person to review it',
          ],
        },
      },
      { say: 'Every real analyst does this before anyone else sees the work.' },
      {
        say: 'Go in this order. Cheap checks come first, because they catch the most mistakes.',
        board: {
          title: 'Checks, in order',
          lines: [
            '1 Math: totals, units, percents, signs',
            '2 Reasonableness: cost per unit, rent per sq ft',
            '3 Stress test: costs up, rents down',
            '4 Break-even: how bad before profit is zero',
            '5 A person who is not you reads it',
          ],
        },
      },
      { say: 'Math first. Re-add the budget by hand. Check every percent was taken from the right base.' },
      { say: 'A formula that points at the wrong cell is the most common spreadsheet error.' },
      { say: 'Then reasonableness. Cost per unit and rent per square foot should look like real projects in your town. If they do not, find out why.' },
      {
        check: {
          ask: 'Your sheet shows a total cost of $60,000 per unit for a new building in an expensive city. What should you do?',
          replies: ['Celebrate; the project is cheap', 'Suspect a missing line or too low a price, and compare with local projects', 'Lower the rent to match', 'Nothing'],
          right: 1,
          why: 'A cost far below similar projects usually means something is missing, like soft costs, interest or site work. Find the gap before anyone else does.',
        },
      },
      {
        solve: {
          title: 'The cost sensitivity',
          prompt: 'A building costs $1,800,000 and earns NOI of $118,560. If the cost rises 10%, what is the yield on cost? Give the percent.',
          answer: 5.99,
          tolerance: 0.05,
          unit: 'percent',
          accept: ['5.99%'],
          hints: [
            'First the new cost, 10% higher.',
            '1,980,000. Divide 118,560 by it.',
          ],
          solution: 'New cost = 1,800,000 × 1.10 = 1,980,000. Yield = 118,560 ÷ 1,980,000 = 5.99%.',
          after: 'The yield fell from 6.59% to 5.99%. Whether that is still enough depends on your cap rate.',
        },
      },
      {
        say: 'A sensitivity table lays the stress tests on one page. Rows change one input, columns change another, and each cell shows the yield.',
        board: {
          title: 'A sensitivity table',
          lines: [
            'Rows: rent −10%, −5%, base',
            'Columns: cost base, +5%, +10%',
            'Each cell: yield on cost',
            'Mark cells below your cap rate',
            'It is a map of where the deal breaks',
          ],
        },
      },
      {
        lab: {
          title: 'Reading a sensitivity table',
          at: 0,
          intro: 'Come to the demonstration table. A table of yields is laid out for a project like yours. It shows where the deal breaks.',
          steps: [
            {
              do: 'Read three cells',
              see: 'Assumed cap rate: 5.5%. Base case yield: 6.6%. Rent −5% with costs +5%: 6.0%. Rent −10% with costs +10%: 5.4%.',
            },
            {
              do: 'Find the weak cell',
              ask: 'Which of those three cells falls below the 5.5% cap rate?',
              replies: ['The base case', 'Rent −5%, costs +5%', 'Rent −10%, costs +10%'],
              right: 2,
              why: 'At 5.4% the yield is below the cap rate, so the building would be worth less than it cost. That cell is where the deal breaks.',
            },
            {
              do: 'Say what it means',
              ask: 'What does that tell a reader of your memo?',
              replies: ['The project has no risk', 'The project has a modest cushion, which the memo should state plainly', 'The table can be ignored'],
              right: 1,
              why: 'The project survives a 5% miss on both rent and cost, but not 10%. Saying that plainly is more useful than saying the project is safe or risky.',
            },
            {
              do: 'Mark the cells',
              see: 'Rosa shades the cells under 5.5% in red. The shape of the red area shows which input hurts most, and that is where to look for more evidence.',
            },
          ],
          record: 'In your own words: what does a sensitivity table show that a single number cannot?',
          after: 'Right. One number sounds sure. A table shows how far the answer can be pushed.',
        },
      },
      {
        solve: {
          title: 'The break-even rent',
          prompt: 'A project costs $1,800,000 and has 8 units. You need a 6.5% yield on cost. Vacancy is 5% and expenses are 35% of effective income. What monthly rent per unit is required?',
          answer: 1974,
          tolerance: 3,
          unit: 'dollars a month',
          accept: ['$1,974'],
          hints: [
            'NOI needed = cost × 6.5%. Work backward from NOI to the rent.',
            'NOI 117,000 ÷ 0.65 = 180,000 effective income. ÷ 0.95 = gross. Then ÷ 96 unit-months.',
          ],
          solution: 'NOI needed = 1,800,000 × 0.065 = 117,000. Effective income = 117,000 ÷ 0.65 = 180,000. Gross = 180,000 ÷ 0.95 = 189,474. Rent = 189,474 ÷ (8 × 12) = about $1,974.',
          after: 'If the market median is $1,925, you are $49 short. That gap tells you where to dig.',
        },
      },
      { say: 'Find your weakest assumption: the one that moves the answer most if it is a little wrong. For most projects it is rent or hard cost.' },
      { say: 'Fixing a weak spot is not a failure of the study. It is the study working. A weakness you found is better than one a lender finds.' },
      { say: 'To firm it up, ask someone who knows: a leasing agent about rents, a builder about cost, a planner about zoning.' },
      { say: 'Many people will answer a polite, specific question in five minutes.' },
      {
        say: 'Asking well is a skill. Here is how to do it so people want to help again.',
        board: {
          title: 'Asking a real person',
          lines: [
            'Be specific: one question, one number',
            'Say it is a study, not an offer',
            'Thank them and say what you learned',
            'Never present their answer as an endorsement',
            'Never pose as a buyer or a client',
          ],
        },
      },
      {
        check: {
          ask: 'You email a local leasing agent. Which message is best?',
          replies: ['I want to buy your building. Price?', 'Class study: do 700 sq ft one-bedrooms near Main St rent near $1,900?', 'Send me all your rent data.', 'Tell me if my project is a good investment.'],
          right: 1,
          why: 'It is honest about being a study, asks one specific question and is easy to answer. The others pose as a buyer, ask for too much, or ask for advice no one should give blind.',
        },
      },
      { say: 'Then fix what you find. Change the number, note why, and keep a short log: “Rent $2,000 to $1,925 after a leasing agent’s reply, Tuesday.”' },
      { pause: 'Questions on the checks, the table or the break-even?' },
      {
        note: {
          prompt: 'In your own words: which assumption in your study is the weakest, and how will you firm it up?',
          example: 'My hard cost per square foot, since I only have an online guide. I will ask a local builder for a ballpark and note the date.',
        },
      },
    ],
    recap: [
      'Check in order: the arithmetic, reasonableness of cost per unit and rent per square foot, a stress test, break-even, then a reader who is not you.',
      'A sensitivity table shows the yield for combinations of cost and rent changes. Mark the cells below your cap rate.',
      'Break-even rent: work backward from the NOI you need, through expenses and vacancy, to rent per unit.',
      'Ask a real person one specific question, say it is a study, and log every change you make.',
    ],
    words: [
      { term: 'sensitivity table', means: 'a grid showing how a result changes when two inputs change' },
      { term: 'reasonableness check', means: 'comparing a number with real projects to see if it makes sense' },
      { term: 'break-even rent', means: 'the rent at which a project just meets a target yield' },
      { term: 'weakest assumption', means: 'the guess that, if wrong, moves the answer the most' },
    ],
    homework: {
      deed: 'Stress-test your study and ask one real person a question',
      how: '1. Re-add your budget by hand and fix any error. 2. Compare your cost per unit and rent per sq ft with at least one real local project or listing. 3. Add a three-by-three sensitivity table (rent and cost) on your pro forma tab and shade the cells below your cap rate. 4. Compute your break-even rent. 5. Write a short paragraph naming your weakest assumption. 6. Send one polite, specific question about it to a real local professional, and say it is a study. Log their answer and any change you make.',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 're302-16',
    title: 'Your project, step 4: finish it, show it, build on it',
    minutes: 13,
    goals: [
      'Write the answer-first memo and one-page summary of a study',
      'Describe the project honestly on a résumé and in an interview',
      'Choose what to learn next to keep growing in development',
    ],
    steps: [
      {
        say: 'Last sitting. Work that nobody sees does nothing for you. Today you finish the study, write it in two pages and learn to talk about it.',
        board: {
          title: 'RE 302 · Lesson 16: Finish and Show',
          lines: [
            'The two-page memo',
            'The one-page summary',
            'Résumé, portfolio and interview',
            'What to learn next',
          ],
        },
      },
      {
        say: 'The memo has a simple order. A reader should be able to stop after the first paragraph and still know your answer.',
        board: {
          title: 'The two-page memo',
          lines: [
            'The answer first: go or no-go, with three numbers',
            'The site and what the zoning allows',
            'Budget and pro forma, summarized',
            'Stress test, risks and the weakest assumption',
            'Recommendation and the next step',
          ],
        },
      },
      { say: 'Put the answer first. A busy reader should know in ten seconds: go or no-go, yield on cost, spread and margin.' },
      { say: 'The details follow for anyone who wants them.' },
      { say: 'Show the cushion honestly. “Yield on cost is 6.4%, and it stays above the 5.5% assumed cap rate unless costs rise over 10%.” That earns trust.' },
      {
        check: {
          ask: 'Which is the best opening line for a feasibility memo?',
          replies: ['This project will be amazing.', 'Go. Ten units on Lot A yield 6.4% on cost, against a 5.5% assumed cap rate.', 'Many factors were considered.', 'I worked hard on this memo.'],
          right: 1,
          why: 'It gives the answer and the key numbers in one line. The others offer hype, vagueness or effort, none of which a reader can use to decide.',
        },
      },
      {
        lab: {
          title: 'The sixty-second pitch',
          at: 0,
          intro: 'Come to the demonstration table. You will present your study as you would to a partner, in sixty seconds. Let’s check the order of what you say.',
          steps: [
            {
              do: 'Plan the minute',
              ask: 'Which order serves a partner best?',
              replies: ['History of the site, then the numbers', 'Answer, key numbers, main risk, then what you need', 'The risk first, then the answer'],
              right: 1,
              why: 'Lead with the answer so the listener knows where you are going. Then the numbers that support it, the main risk, and the decision or help you need.',
            },
            {
              do: 'Take the partner’s interruption',
              see: 'The partner interrupts: “What if costs rise 10%?” You open your sensitivity table, and the answer is on the page.',
            },
            {
              do: 'Answer well',
              ask: 'What is the best answer?',
              replies: ['I did not test that.', 'Yield drops to about 6%, still above the cap rate, but thin; I would get a builder bid.', 'That will not happen.'],
              right: 1,
              why: 'It gives a number from the table, says what it means and names the next step. Admitting a gap is fine. Waving away a risk is not.',
            },
            {
              do: 'End with the ask',
              see: 'Rosa nods. A pitch ends with one clear request: “Can I take this to a builder for a bid this week?” A vague ending wastes the minute you earned.',
            },
          ],
          record: 'In your own words: why lead a pitch with the answer?',
          after: 'Good. Answer, numbers, risk, ask. You can use that shape for almost any report.',
        },
      },
      { say: 'Now the line that sells you. Describe the work honestly. It was a self-directed study, not a job.' },
      { say: 'Say what you did with numbers, and never pretend it was an employer’s project.' },
      {
        say: 'A résumé line is one or two short sentences. These are the parts that make it work.',
        board: {
          title: 'Naming it on a résumé',
          lines: [
            'Start with a verb: analyzed, sized, modeled',
            'Name the project and one real number',
            'Say what you tested: stress test, break-even',
            'Keep it to one or two sentences',
            'Label it: self-directed study',
          ],
        },
      },
      {
        code: {
          title: 'Your résumé line',
          kind: 'write',
          prompt: 'Write a résumé entry of one or two sentences, 30 to 75 words, for your project: start with a strong verb, name the project and one real number, say what you stress-tested, and label it as a self-directed study.',
          starter: 'Responsible for real estate stuff and helped with a project.',
          tests: [
            { name: 'Between 30 and 75 words', words: [30, 75] },
            { name: 'One to three sentences', sentences: [1, 3] },
            { name: 'Starts with a strong verb', uses: '^\\W*(Analyzed|Sized|Modeled|Built|Evaluated|Underwrote|Prepared|Tested)', flags: 'i' },
            { name: 'Includes a real number', uses: '\\d' },
            { name: 'Says what was tested', uses: 'stress|break-even|sensitivity', flags: 'i' },
            { name: 'Labels it self-directed', uses: 'self-directed|independent|class project', flags: 'i' },
            { name: 'Avoids weak phrases', lacks: 'responsible for|helped with|team player', flags: 'i' },
          ],
          hints: [
            'Start with a verb such as Analyzed or Sized, then name what you studied, for example a 10-unit apartment building on a vacant lot.',
            'Add one number from your work, such as the yield on cost, say what you stress-tested, and end by labeling it a self-directed study.',
          ],
          solution: 'Analyzed the feasibility of a 10-unit apartment building on a vacant 0.25 acre lot in a self-directed study, building a budget of about $2.4 million and a pro forma showing a 6.4% yield on cost. Stress-tested costs and rents and found the project stays above a 5.5% cap rate through a 10% cost overrun.',
          review: 'Look for: a strong verb, the project named, at least one real number, what was tested, an honest label as self-directed, and nothing that suggests a paid job.',
          after: 'That line is honest and specific. A hiring manager can ask you about every word of it.',
        },
      },
      { say: 'In an interview you will hear, “Tell me about a project.” Use a simple shape: the question, what you did, what you found and what you would do next.' },
      { say: 'Be ready for “What went wrong?” An honest answer is a strength: “My first rent was too high. A leasing agent corrected me, so I used effective rents.”' },
      {
        check: {
          ask: 'An interviewer asks about your study. Which answer is strongest?',
          replies: ['It was easy.', 'I tested whether ten units pencil on a local lot, and flagged a thin margin.', 'I would rather not say.', 'Everyone makes memos like this.'],
          right: 1,
          why: 'It states the question, the method and an honest finding in one breath. It also invites a follow-up question, which is what a good interview answer should do.',
        },
      },
      { say: 'Where to show it: a short portfolio page or a PDF folder with the memo, the spreadsheet and the one-page summary.' },
      { say: 'Remove private details, such as owner names you looked up.' },
      {
        say: 'To grow, build the skills this study showed you need. Here is a short list for a person starting out in development.',
        board: {
          title: 'What to learn next',
          lines: [
            'Spreadsheets, well: formulas, tables, checks',
            'Construction basics: plans, schedules, bids',
            'Appraisal and market analysis (RE 203)',
            'Contracts and land-use law (RE 202)',
            'Meet people: planning and development events',
          ],
        },
      },
      { say: 'And meet people. Local groups, including the district councils of the Urban Land Institute, hold open events on planning and development.' },
      { say: 'Go, listen, introduce yourself and send a thank-you note.' },
      { say: 'The honest summit: this study does not make you a developer. It shows you can think like one, with numbers and with care.' },
      { pause: 'Any last questions on the memo, the résumé line or what comes next?' },
      {
        explain: {
          ask: 'In your own words: what should a reader see first in your feasibility memo, and why?',
          look: ['answer', 'go', 'yield', 'spread', 'busy', 'numbers'],
          model: 'The answer first: go or no-go with the key numbers, such as yield on cost and spread. A busy reader may only read the first paragraph, and the details can follow for anyone who wants to check the work.',
        },
      },
    ],
    recap: [
      'Write a two-page memo answer-first: go or no-go with three numbers, then site, budget, pro forma, stress test and next step.',
      'In a pitch, say the answer, the key numbers, the main risk and what you need. Keep the sensitivity table ready.',
      'On a résumé, use a strong verb, a real number and what you tested, and label it a self-directed study.',
      'Show it in a portfolio, remove private details, and keep learning: spreadsheets, construction, appraisal, contracts, and people.',
    ],
    words: [
      { term: 'memo', means: 'a short written report to a decision-maker, with the answer first' },
      { term: 'portfolio', means: 'a collection of your work to show a hiring manager or client' },
      { term: 'self-directed', means: 'done on your own initiative rather than as paid or assigned work' },
      { term: 'pitch', means: 'a short talk that asks someone to back or approve a plan' },
    ],
    homework: {
      deed: 'Finish your memo, one-page summary and résumé line',
      how: '1. Write the two-page memo in the order from the board: answer first, then site, budget and pro forma, stress test and risks, and your recommendation. 2. Cut it to a one-page summary with the three key numbers. 3. Write your résumé line and one honest answer to “Tell me about a project.” 4. Remove owners’ names and any private details. 5. Save the memo, the spreadsheet and the summary together in one folder and show them to one real person.',
      link: 'https://www.uli.org',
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
  {
    ask: 'A lot is 12,000 sq ft. FAR is 2.0, coverage is 50% and height is 3 stories. What is the most gross floor area?',
    replies: ['24,000 sq ft', '12,000 sq ft', '18,000 sq ft', '6,000 sq ft'],
    right: 2,
    why: 'FAR allows 24,000. The footprint is 6,000 sq ft, and three stories make 18,000. The lowest of the limits, 18,000, is the real ceiling.',
  },
  {
    ask: 'A staff report requires the developer to pay $60,000 toward a nearby road upgrade. Where does it go in the budget?',
    replies: ['Hard cost', 'Land cost', 'Contingency', 'Soft cost'],
    right: 3,
    why: 'A payment to the city that comes with an approval is a soft cost. It is not part of the building. Conditions like it belong in the budget early.',
  },
  {
    ask: 'A $2,000,000 construction loan is at 8%. Its average balance is about 55% of the loan, and the build and lease-up last 12 months. About what is the interest?',
    replies: ['$160,000', '$88,000', '$44,000', '$110,000'],
    right: 1,
    why: 'Average balance = 0.55 × 2,000,000 = 1,100,000. A year of interest at 8% is $88,000. Paying on the full loan would overstate it.',
  },
  {
    ask: 'A project costs $4,000,000 and earns NOI of $280,000. Costs rise 10% and NOI falls 5%. What is the yield on cost now?',
    replies: ['6.05%', '7.0%', '6.65%', '5.5%'],
    right: 0,
    why: 'New cost = 4,400,000. New NOI = 266,000. Yield = 266,000 ÷ 4,400,000 = 6.05%, down from 7.0%.',
  },
  {
    ask: 'A project costs $6,000,000 and the market cap rate is 5%. What NOI makes the finished value exactly equal the cost, so profit is zero?',
    replies: ['$250,000', '$330,000', '$300,000', '$360,000'],
    right: 2,
    why: 'Value = NOI ÷ cap rate, so NOI = cost × cap rate = 6,000,000 × 0.05 = $300,000. Any NOI below that means the building is worth less than it cost.',
  },
  {
    ask: 'A project’s total uses are $5,000,000 and the lender offers 60% of cost. What equity makes sources equal uses?',
    replies: ['$3,000,000', '$2,000,000', '$2,500,000', '$1,000,000'],
    right: 1,
    why: 'The loan is 60% × 5,000,000 = 3,000,000. Equity is the remaining 40%: $2,000,000. Sources must equal uses to the dollar.',
  },
  {
    ask: 'A builder bills $250,000 for work in place this month, and 5% retainage is held back. How much does the draw pay?',
    replies: ['$225,000', '$250,000', '$262,500', '$237,500'],
    right: 3,
    why: 'Retainage = 5% × 250,000 = 12,500. The draw pays 250,000 − 12,500 = $237,500. The retainage is released when the work is complete and accepted.',
  },
  {
    ask: 'A stabilized building has NOI of $200,000 and a value of $2,800,000. The lender needs a DSCR of 1.25 and a loan of at most 70% of value, with an 8% loan constant. What is the largest takeout loan?',
    replies: ['$1,960,000', '$2,000,000', '$2,500,000', '$2,800,000'],
    right: 0,
    why: 'The DSCR limit is 200,000 ÷ 1.25 ÷ 0.08 = 2,000,000. The value limit is 0.70 × 2,800,000 = 1,960,000. The lower one rules: $1,960,000.',
  },
  {
    ask: 'The builder finds rock and says, “I’ll start the extra work now and bill you later.” What is the best reply?',
    replies: ['Go ahead', 'Offer a bonus', 'Wait a year', 'Stop until a signed change order sets the price and time'],
    right: 3,
    why: 'Any change in price or time should be agreed in writing before the work starts, except in a real emergency. Otherwise the budget slips and disputes follow.',
  },
  {
    ask: 'How should a self-directed feasibility study appear on a résumé?',
    replies: ['As a job at a development firm', 'Labeled a self-directed study, with a verb, a real number and what you tested', 'Left off, since it is not a job', 'With the lot owner’s name and address'],
    right: 1,
    why: 'Honest labeling with a specific result is what a hiring manager can trust and ask about. Private details about real owners should be removed.',
  },
];
