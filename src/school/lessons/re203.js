// RE 203 — Appraisal & Valuation. Professor Marisol Quintanilla, the Closing Room, in
// the Land Office. Four lessons and the final test; the shape is written at the top of ./index.js.

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 're203-1',
    title: 'Market value and what moves it',
    minutes: 13,
    goals: [
      'Define market value and tell it apart from price, cost and assessed value',
      'Name the four forces that move value and the principles appraisers use',
      'Apply the four tests of highest and best use',
    ],
    steps: [
      {
        say: 'Every loan, listing price, tax bill and insurance policy rests on someone\'s opinion of value. Today we learn what that opinion means.',
        board: {
          title: 'Market Value and What Moves It',
          lines: [
            'Value, price and cost are three different things',
            'The definition of market value',
            'Four forces that move value',
            'Principles appraisers lean on',
            'Highest and best use',
          ],
        },
      },
      { say: 'Cost is what it takes to build something. Price is what one buyer actually paid. Value is an opinion of what it is worth. They can all differ.' },
      {
        say: 'Appraisers work from a standard definition of market value. Copy it down. Each phrase in it does a job.',
        board: {
          title: 'Market value',
          lines: [
            'The most probable price in a competitive, open market',
            'Buyer and seller informed, each acting prudently',
            'Reasonable time on the market, no undue pressure',
            'Cash or typical financing, no special deals or concessions',
            'Always stated as of a specific date',
          ],
        },
      },
      { say: 'Say a father sells his house to his daughter at half price. A real sale, but not market evidence: nobody bargained at arm\'s length.' },
      {
        say: 'You will hear several kinds of value. Keep them straight, because a document that says "value" may mean any of them.',
        board: {
          title: 'Kinds of value',
          lines: [
            'Market value: the most probable price, as defined above',
            'Market price: what this property actually sold for',
            'Assessed value: the county\'s figure for property tax',
            'Insurable value: the cost to rebuild, land left out',
            'Investment value: worth to one particular buyer',
          ],
        },
      },
      {
        check: {
          ask: 'A house is assessed at $280,000 for tax. Similar nearby houses sell for about $350,000. What is the best evidence of its market value?',
          replies: [
            'The $280,000 assessment, because it is official',
            'The nearby sales near $350,000, adjusted for differences',
            'The owner\'s hope, whatever it is',
            'The cost of the house when it was built',
          ],
          right: 1,
          why: 'Market value comes from the market. Assessments follow the county\'s own formula and schedule, and can lag behind sales by years.',
        },
      },
      { say: 'Now what moves value. At bottom it is supply and demand. Demand needs desire and money. Supply is slow: houses take months to build.' },
      {
        say: 'Appraisers sort the forces into four groups. A common memory aid is PEGS. Copy it down.',
        board: {
          title: 'The four forces (PEGS)',
          lines: [
            'Physical: size, age, condition, lot, surroundings',
            'Economic: jobs, wages, interest rates, houses for sale',
            'Governmental: zoning, property taxes, codes, services',
            'Social: population, household size, what people want',
            'Value moves when any one of them moves',
          ],
        },
      },
      { say: 'Rates show it. A $300,000 30-year loan at 5% costs about $1,610 a month; at 7%, about $1,996. Buyers afford less, so demand softens.' },
      {
        say: 'Appraisers also lean on a few old principles. They are habits of thought more than formulas.',
        board: {
          title: 'Principles of value',
          lines: [
            'Substitution: no one pays more than an equal alternative costs',
            'Contribution: a feature is worth what it adds to value',
            'Conformity: value is highest when houses are alike',
            'Progression and regression: neighbors lift or drag a house',
          ],
        },
      },
      { say: 'Contribution surprises people. A $40,000 luxury kitchen does not add $40,000. On a street of modest homes it may add far less.' },
      {
        check: {
          ask: 'A buyer wants a $90,000 renovation on the best house in a street of modest homes. Which principle warns him?',
          replies: [
            'Substitution: buyers will pay any price for it',
            'Progression: modest homes will lift it',
            'Regression: its neighbors will drag its value down',
            'Conformity: a house should be the biggest on its street',
          ],
          right: 2,
          why: 'Regression: the most expensive house in a modest area is held back by its surroundings. Progression is the reverse, a modest house lifted by better neighbors.',
        },
      },
      {
        say: 'One more idea. Highest and best use is the use of a property that is worth the most. An appraiser tests four things, in this order.',
        board: {
          title: 'Highest and best use',
          lines: [
            '1. Legally permissible: zoning and deed restrictions allow it',
            '2. Physically possible: the site can hold it',
            '3. Financially feasible: it pays more than it costs',
            '4. Maximally productive: of those, the one worth the most',
            'Tested as if vacant, and as improved',
          ],
        },
      },
      {
        lab: {
          title: 'Reading the wall of listings',
          at: 2,
          intro: 'Come to the wall of listings. Dev is house hunting. Let\'s read these the way an appraiser would.',
          steps: [
            { do: 'Read sheets A and B', see: 'A: 3 bed, 2 bath, 1,500 sq ft, built 2005, $300,000, quiet street by a park. B: the same house in the same town, but its back fence is on a busy highway, $255,000.' },
            {
              do: 'Work out B\'s price per square foot',
              ask: 'What is sheet B\'s price per square foot?',
              replies: ['$17', '$170', '$255'],
              right: 1,
              why: '$255,000 ÷ 1,500 sq ft = $170. Price per square foot is a quick way to line up homes of different sizes.',
            },
            {
              do: 'Name the force behind the gap',
              ask: 'The two houses differ by $45,000. Which force best explains it?',
              replies: [
                'Economic: B is in a different job market',
                'Physical: same house, worse surroundings (highway noise)',
                'Governmental: B pays a higher tax rate',
              ],
              right: 1,
              why: 'Same town, same house. What differs is the surroundings, a physical force. Buyers will not pay as much to live beside a highway.',
            },
            { do: 'Read sheet C', see: 'C: a half-acre vacant lot between two houses, zoned for single-family homes. The owner plans a 20-unit apartment block on it.' },
            {
              do: 'Test the plan',
              ask: 'Which test of highest and best use does the plan fail first?',
              replies: [
                'Legally permissible: the zoning allows only single-family homes',
                'Physically possible: a half acre cannot hold any building',
                'Financially feasible: apartments never pay',
              ],
              right: 0,
              why: 'The tests go in order, and the first is the law. Unless the zoning changes, nothing else about the plan matters.',
            },
          ],
          record: 'In your own words: one thing that makes two similar houses differ in value.',
          after: 'That is the first habit of appraising: when two houses differ in value, find out why.',
        },
      },
      {
        solve: {
          title: 'A first guess from price per square foot',
          prompt: 'A house like yours, with 1,500 sq ft, just sold for $285,000. Your house has 1,650 sq ft. At the same price per square foot, what is a rough first guess of its value?',
          answer: 313500,
          tolerance: 100,
          unit: 'dollars',
          accept: ['$313,500', '313500'],
          hints: [
            'First find the price per square foot: $285,000 ÷ 1,500.',
            'That is $190 a square foot. Multiply by your 1,650 square feet.',
          ],
          solution: '$285,000 ÷ 1,500 = $190 per sq ft. $190 × 1,650 = $313,500. It is only a first guess: it ignores every other difference between the two houses.',
          after: 'Good. Treat it as a screening number, never as the answer. Next lesson we do it properly.',
        },
      },
      { pause: 'Any questions so far? Price versus value is the idea that trips up the most students. Ask now.' },
      {
        note: {
          prompt: 'In your own words: why a home\'s price, cost and market value can all be different numbers.',
          example: 'Price is one actual sale. Cost is what it takes to build. Market value is the most probable price in an open market, as of a date.',
        },
      },
      { say: 'Next, the approach appraisers trust most for homes: comparing sales. See you at the next lesson.' },
    ],
    recap: [
      'Market value is the most probable price in an open, competitive market, with informed buyers and sellers, as of a date.',
      'Price, cost, assessed value and market value are different numbers that answer different questions.',
      'Physical, economic, governmental and social forces move value, through supply and demand.',
      'Highest and best use must be legal, possible and feasible first, and then the most productive.',
    ],
    words: [
      { term: 'Market value', means: 'The most probable price in an open market, as of a date' },
      { term: 'Highest and best use', means: 'The legal, possible, feasible use that makes the property worth the most' },
      { term: 'Substitution', means: 'No one pays more than an equally good alternative costs' },
      { term: 'Regression', means: 'A house loses value among lesser neighbors' },
      { term: 'Assessed value', means: 'The county\'s value figure used to compute property tax' },
      { term: 'Arm\'s length', means: 'A sale between unrelated parties, each bargaining for themselves' },
    ],
    homework: {
      deed: 'Pick a nearby home for sale and name the forces behind its price',
      how: 'On any home search website, pick one listing near you. Write four lines, one each for the physical, economic, governmental and social forces that you think help or hurt its price. Then find its price per square foot.',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 're203-2',
    title: 'Sales comparison: choosing and adjusting comps',
    minutes: 14,
    goals: [
      'Choose comparable sales that really compare',
      'Adjust each comp toward the subject, in the right direction',
      'Weigh the adjusted prices into one indication of value',
    ],
    steps: [
      {
        say: 'For homes, buyers behave like shoppers. They compare. So the sales comparison approach does exactly that, with arithmetic.',
        board: {
          title: 'Sales Comparison',
          lines: [
            'The subject is the property being valued',
            'Comps are similar properties that sold',
            'Adjust each comp until it matches the subject',
            'Weigh the adjusted prices',
          ],
        },
      },
      {
        say: 'Choosing comps comes first. A bad comp ruins the work however good your math is. Five tests, copy them down.',
        board: {
          title: 'Choosing comps',
          lines: [
            'Sold (closed), not merely listed or pending',
            'Recent: lenders often want sales within about six months',
            'Near: the same neighborhood and market',
            'Similar: size, age, style, condition, use',
            'Arm\'s length: no family deals or pressured sales',
          ],
        },
      },
      { say: 'Lenders usually want at least three closed comps; check their guidelines. Listings show the competition, not the value.' },
      {
        check: {
          ask: 'You are valuing a 3-bed ranch house. Which of these is the best comp?',
          replies: [
            'A ranch sold 2 months ago, 0.4 miles away',
            'The ranch next door, listed last week and unsold',
            'A ranch on the same street that sold 3 years ago',
            'A ranch sold last month 30 miles away',
          ],
          right: 0,
          why: 'It is closed, recent, near and similar. A listing is only an asking price; three years is stale; thirty miles is a different market.',
        },
      },
      {
        say: 'No two houses match. So you adjust. The golden rule: adjust the comp toward the subject. The subject is the standard, and it never changes.',
        board: {
          title: 'Which way to adjust',
          lines: [
            'The subject is the standard; we adjust the COMP',
            'Comp better than the subject: subtract',
            'Comp worse than the subject: add',
            'Ask: what would this comp have sold for if it matched?',
          ],
        },
      },
      { say: 'Say the comp has a pool and the subject does not. Its buyer paid extra for it. Take that extra out: subtract. A comp lacking a feature gets an add.' },
      {
        lab: {
          title: 'Where do adjustments come from?',
          at: 0,
          intro: 'Come to the demonstration table. I laid out two sale cards. Let\'s find out what a feature is worth, from the market itself.',
          steps: [
            { do: 'Read the two cards', see: 'Card 1: a ranch, 1,600 sq ft, 3 bed, 2 bath, two-car garage, sold for $296,000. Card 2: the house next door, same plan, no garage, sold for $288,000. Both closed the same month.' },
            {
              do: 'Subtract one from the other',
              ask: 'What does the market say a garage is worth here?',
              replies: ['$8,000', '$296,000', '$18,000'],
              right: 0,
              why: 'The houses are identical but for the garage, so the $8,000 difference is the garage. That is a paired-sales adjustment.',
            },
            { do: 'Check a second pair', see: 'Another pair on the street: $301,000 with a garage and $294,000 without. That is $7,000. Appraisers pair many sales until a pattern settles around $7,000 to $8,000.' },
            {
              do: 'Compare it to a builder\'s bill',
              ask: 'The garage cost $18,000 to build. Which figure goes in the adjustment?',
              replies: ['The $18,000 it cost to build', 'About $8,000, what the market pays for it'],
              right: 1,
              why: 'Adjustments follow what buyers pay, not what things cost. Cost and value of a feature can differ a lot.',
            },
          ],
          record: 'In your own words: how a paired sale tells you what one feature is worth.',
          after: 'That is the engine of the whole approach: adjustments come from what the market pays.',
        },
      },
      { say: 'Adjust in a sensible order. Terms of sale and the date come first. Then the physical features: size, rooms, garage, condition.' },
      {
        say: 'Two adjustments come first. Time: if prices rise half a percent a month, an older sale needs a lift. Concessions: seller-paid costs prop the price up.',
        board: {
          title: 'The first adjustments',
          lines: [
            'Market conditions (time): +0.5% a month in a rising market',
            'Seller concessions: subtract the amount the seller paid',
            'Then the features: size, rooms, garage, condition',
            'Adjustments come from paired sales, not from cost',
          ],
        },
      },
      {
        check: {
          ask: 'A comp sold for $300,000, but the seller paid $9,000 of the buyer\'s closing costs. How would you treat that?',
          replies: [
            'Leave it; concessions never matter',
            'Add $9,000, because the buyer got a gift',
            'Subtract about $9,000: the price was propped up',
            'Throw the comp out for good',
          ],
          right: 2,
          why: 'A concession inflates the price. Taking out the amount shows what the house sold for without the help. Check lender rules for the exact method.',
        },
      },
      {
        say: 'Now a full example. The subject: 1,800 sq ft, 2 baths, two-car garage. Here the market pays $60 a square foot, and prices rose 0.5% a month.',
        board: {
          title: 'Three comps adjusted to the subject',
          lines: [
            'Comp 1: $300,000, +6,000 size, +6,000 time = $312,000',
            'Comp 2: $318,000, −6,000 size, +5,000 garage = $317,000',
            'Comp 3: $329,000, −8,000 for a third bath = $321,000',
            'Range $312,000 to $321,000',
            'Comp 3 needed the fewest changes; lean on it',
          ],
        },
      },
      { say: 'Walk through comp 1. It is 100 sq ft smaller, so add 100 × $60 = $6,000. It sold 4 months ago: 4 × 0.5% = 2% of $300,000 = $6,000.' },
      { say: 'Comp 2 is 100 sq ft bigger, so subtract $6,000. Its one-car garage is worse than the subject\'s two-car, so add $5,000.' },
      { say: 'Comp 3 is the same size and sold this month, but has an extra bath, better than the subject\'s two, so subtract $8,000.' },
      { say: 'You do not average blindly. The comp needing the fewest and smallest adjustments is the most reliable. Big adjustments are a warning sign.' },
      {
        solve: {
          title: 'Adjust a comp',
          prompt: 'The subject has 1,500 sq ft and no fireplace. A comp sold 6 months ago for $240,000. It has 1,600 sq ft and a fireplace. Market: $50 a sq ft, a fireplace adds $3,000, prices up 0.5% a month. What is the comp\'s adjusted price?',
          answer: 239200,
          tolerance: 50,
          unit: 'dollars',
          accept: ['$239,200', '239200'],
          hints: [
            'Time first: 6 months × 0.5% = 3% of $240,000 = +$7,200.',
            'Comp is 100 sq ft bigger: subtract $5,000. It has a fireplace the subject lacks: subtract $3,000.',
          ],
          solution: 'Time: 240,000 × 3% = +7,200 → 247,200. Size: 100 × $50 = −5,000. Fireplace: −3,000. 247,200 − 5,000 − 3,000 = $239,200.',
          after: 'Right. Every sign matches the rule: better comp, subtract; worse comp, add; time to the present.',
        },
      },
      { pause: 'Any questions? Direction of the adjustment is where most students slip. Ask now rather than at the exam.' },
      {
        explain: {
          ask: 'Explain why an appraiser adjusts the comparable sale and never the subject property.',
          look: ['subject', 'standard', 'comp', 'match', 'adjust'],
          model: 'The subject is what we are valuing, so it is the standard. We ask what each comp would have sold for if it matched the subject, so we adjust the comp: subtract for features it has extra, add for features it lacks.',
        },
      },
      { say: 'Good. In the next lesson we value from the other direction: what would it cost to build?' },
    ],
    recap: [
      'Good comps are closed, recent, near, similar and arm\'s length.',
      'Adjust the comp toward the subject: subtract if the comp is better, add if it is worse.',
      'Adjustments come from paired sales and the market, not from what things cost.',
      'The comp needing the fewest, smallest adjustments gets the most weight.',
    ],
    words: [
      { term: 'Subject', means: 'The property being appraised' },
      { term: 'Comparable (comp)', means: 'A similar property that recently sold' },
      { term: 'Adjustment', means: 'A dollar change that makes a comp match the subject' },
      { term: 'Paired sales', means: 'Two sales differing in one feature; the gap is that feature\'s value' },
      { term: 'Concession', means: 'Money the seller gives the buyer, such as paying closing costs' },
      { term: 'Market conditions', means: 'The time adjustment for a rising or falling market' },
    ],
    homework: {
      deed: 'Find three sold comps for a home and adjust each by hand',
      how: 'Pick a home you know. On a home search site or your county records, find three similar homes that sold in the last six months. List the differences with the subject, assign a dollar adjustment to each from your own judgment, and compute three adjusted prices.',
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 're203-3',
    title: 'The cost approach and depreciation',
    minutes: 14,
    goals: [
      'Build a value by the cost approach: land plus depreciated improvements',
      'Name physical, functional and external depreciation, curable or not',
      'Estimate depreciation by the age-life method',
    ],
    steps: [
      {
        say: 'Here is another way to value a property. Ask what it would cost to build it new today, take off what wear has done, and add the land.',
        board: {
          title: 'The Cost Approach',
          lines: [
            'Substitution: why pay more than building one costs?',
            'Land plus improvements, less depreciation',
            'Three kinds of depreciation',
            'The age-life method',
          ],
        },
      },
      {
        say: 'It shines on new buildings and special-purpose ones, like a church, with few sales to compare. Insurance is based on it too.',
        board: {
          title: 'The formula',
          lines: [
            '1. Value the land as if vacant (use sales of vacant land)',
            '2. Estimate the cost to build the improvements new',
            '3. Subtract depreciation',
            '4. Add the land value',
            'Value = Land + (Cost new − Depreciation)',
          ],
        },
      },
      { say: 'Cost new has two flavors. Reproduction cost is an exact replica. Replacement cost is the same use in modern materials. Usually we use replacement.' },
      { say: 'A cost estimate counts direct costs (labor, materials), indirect costs (permits, design, financing) and the builder\'s profit for the risk.' },
      {
        say: 'Here is the whole method once, with numbers. The depreciation line, 15 ÷ 60, is explained in a minute. Copy it down.',
        board: {
          title: 'Worked example: the whole value',
          lines: [
            'Cost new: 2,000 sq ft × $120 = $240,000',
            'Depreciation: age 15 ÷ life 60 = 25%; 25% × 240,000 = $60,000',
            'Depreciated building: 240,000 − 60,000 = $180,000',
            'Land (from vacant-lot sales): $70,000',
            'Indicated value: $180,000 + $70,000 = $250,000',
          ],
        },
      },
      { say: 'In appraisal, depreciation means any loss of value, from any cause. It is not the tax deduction an accountant takes.' },
      {
        say: 'There are three causes of lost value. Learn to tell them apart on sight.',
        board: {
          title: 'Three kinds of depreciation',
          lines: [
            'Physical deterioration: wear, age, deferred repairs',
            'Functional obsolescence: a flaw in design or layout',
            'External obsolescence: a problem outside the property',
            'Curable: the fix costs less than the value it adds',
            'Incurable: the fix costs more than it adds, or cannot be done',
          ],
        },
      },
      { say: 'External obsolescence is always incurable by the owner. You cannot repair a noisy highway or a closed factory down the road.' },
      { say: 'Why does the owner pay for external trouble? Because buyers will not pay full price to live beside a noisy highway or a closed factory.' },
      {
        lab: {
          title: 'Walk the model house',
          at: 0,
          intro: 'Come to the demonstration table. I built a model house and tagged what is wrong with it. Let\'s sort the problems.',
          steps: [
            { do: 'Look over the model', see: 'Three tags hang on the model. Tag 1: a dripping kitchen faucet. Tag 2: the only way into the second bedroom is through the first. Tag 3: a rail line 100 feet behind the back fence.' },
            {
              do: 'Sort tag 1',
              ask: 'The dripping faucet is which kind of depreciation?',
              replies: ['Physical deterioration', 'Functional obsolescence', 'External obsolescence'],
              right: 0,
              why: 'Worn plumbing is physical deterioration: ordinary wear on something in the house.',
            },
            {
              do: 'Sort tag 2',
              ask: 'A bedroom reached only through another bedroom is which kind?',
              replies: ['Physical deterioration', 'Functional obsolescence', 'External obsolescence'],
              right: 1,
              why: 'Nothing is worn out. The layout is the flaw, and a poor layout is functional obsolescence.',
            },
            {
              do: 'Sort tag 3',
              ask: 'The rail line is which kind, and can the owner cure it?',
              replies: [
                'Physical; yes, repaint the fence',
                'Functional; yes, build a wall',
                'External; no, it is outside the property',
              ],
              right: 2,
              why: 'Its cause is off the lot, so it is external, and always incurable for the owner.',
            },
            {
              do: 'Apply the cure test',
              ask: 'The $150 faucet repair would add about $400 of value. Curable or incurable?',
              replies: ['Curable: it costs less than it adds', 'Incurable: any repair is incurable'],
              right: 0,
              why: 'The cure test: if fixing costs less than the value it restores, the problem is curable. The fix pays for itself.',
            },
          ],
          record: 'In your own words: the difference between functional and external obsolescence.',
          after: 'Exactly right. An appraiser walks every house with those three questions in mind.',
        },
      },
      {
        say: 'Now how to put a dollar figure on depreciation. The age-life method uses effective age: how old the building acts, not how old the calendar says.',
        board: {
          title: 'Age-life method',
          lines: [
            'Effective age: how old the building seems, given its condition',
            'Economic life: how long it should remain useful',
            'Depreciation % = effective age ÷ economic life',
            'Depreciation $ = that % × cost new',
            'Land never depreciates; it is added at the end',
          ],
        },
      },
      { say: 'A 40-year-old house with a new roof, wiring and kitchen may have an effective age of 15. A neglected 10-year-old house might be 25.' },
      {
        check: {
          ask: 'A 40-year-old house was fully updated last year and looks and works like a 15-year-old one. Which age feeds the age-life formula?',
          replies: [
            'The actual age, 40, always',
            'The effective age, 15',
            'The average, 27.5',
            'The age of its neighbors',
          ],
          right: 1,
          why: 'The method follows condition and usefulness, which is what effective age records. Actual age matches only when the house has aged normally.',
        },
      },
      {
        check: {
          ask: 'Apply the cure test. A worn roof needs a $9,000 replacement, and a house with a new roof is worth about $7,000 more. Curable or incurable?',
          replies: [
            'Curable: roofs can always be replaced',
            'Incurable: the cure costs more than the value it adds',
            'External: roofs sit outside the walls',
            'Functional: the roof has a poor layout',
          ],
          right: 1,
          why: 'The cure test compares the cost of the fix with the value it restores. $9,000 to gain $7,000 does not pay, so by this test it counts as incurable, though the cause is physical wear.',
        },
      },
      {
        solve: {
          title: 'How much depreciation',
          prompt: 'A home would cost $300,000 to build new today. Its effective age is 18 years and its economic life is 60 years. How much depreciation, in dollars, by the age-life method?',
          answer: 90000,
          tolerance: 50,
          unit: 'dollars',
          accept: ['$90,000', '90000'],
          hints: [
            'Depreciation percent = 18 ÷ 60.',
            '18 ÷ 60 = 30%. Now take 30% of $300,000.',
          ],
          solution: '18 ÷ 60 = 0.30. 0.30 × $300,000 = $90,000 of depreciation. The depreciated building is worth $210,000.',
          after: 'Yes. Note that the land does not appear anywhere in that math. Now the whole value.',
        },
      },
      {
        solve: {
          title: 'The whole value by cost',
          prompt: 'New cost: 1,600 sq ft at $150 a sq ft. Effective age 20, economic life 50. Vacant land nearby sells for about $90,000. What is the value by the cost approach?',
          answer: 234000,
          tolerance: 100,
          unit: 'dollars',
          accept: ['$234,000', '234000'],
          hints: [
            'Cost new = 1,600 × $150. Depreciation is 20 ÷ 50 of that.',
            'Cost new $240,000; 40% depreciation is $96,000, leaving $144,000. Add the land.',
          ],
          solution: '1,600 × 150 = $240,000. 20 ÷ 50 = 40%; 0.40 × 240,000 = $96,000. Building: 240,000 − 96,000 = $144,000. Plus land $90,000 = $234,000.',
          after: 'Correct. Four steps, same every time: land, cost new, depreciation, add back the land.',
        },
      },
      { pause: 'Questions? Depreciation words are easy to mix up. Tell me which one still feels slippery.' },
      {
        note: {
          prompt: 'In your own words: why the cost approach works best for new buildings and is hardest for old ones.',
          example: 'New buildings have almost no depreciation, so cost new is nearly the value. For old ones I have to guess wear, layout and outside problems, and each guess adds error.',
        },
      },
      { say: 'Last lesson next: income, and how to bring three answers together into one honest opinion.' },
    ],
    recap: [
      'Cost approach: value = land + (cost new − depreciation).',
      'Depreciation in appraisal is any loss of value: physical, functional or external.',
      'A problem is curable when the cure costs less than the value it restores; external problems are always incurable for the owner.',
      'Age-life method: effective age ÷ economic life, times cost new. Land is not depreciated.',
    ],
    words: [
      { term: 'Replacement cost', means: 'Cost to build a building of equal use with modern materials' },
      { term: 'Reproduction cost', means: 'Cost to build an exact replica' },
      { term: 'Physical deterioration', means: 'Loss of value from wear and age' },
      { term: 'Functional obsolescence', means: 'Loss of value from a flaw in design or layout' },
      { term: 'External obsolescence', means: 'Loss of value from causes outside the property' },
      { term: 'Effective age', means: 'How old a building acts, given its condition' },
      { term: 'Economic life', means: 'How long a building stays useful' },
    ],
    homework: {
      deed: 'Estimate the cost-approach value of a home you know',
      how: 'Pick a home. Look up a typical local building cost per square foot (a builder\'s website, or a free cost estimator). Choose an effective age and an economic life. Find the land value from nearby vacant lots. Run the four steps on paper.',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 're203-4',
    title: 'Income, rent multipliers and reconciling to one value',
    minutes: 14,
    goals: [
      'Estimate value with a gross rent multiplier',
      'Reconcile three indications into one opinion of value',
      'Explain what happens when an appraisal comes in below the contract price',
    ],
    steps: [
      {
        say: 'Our third approach asks what an investor would pay for the income. Then the real craft: choosing one answer from three.',
        board: {
          title: 'Income and Reconciliation',
          lines: [
            'The income approach and the gross rent multiplier',
            'Reconciling three values into one',
            'What appraisers must never do',
            'When the appraisal falls short of the price',
          ],
        },
      },
      { say: 'People who buy rentals are buying a stream of rent. The income approach turns rent into value. For a house, the quick tool is the GRM.' },
      {
        say: 'The GRM is a ratio you find from rentals that sold. Copy this down.',
        board: {
          title: 'Gross rent multiplier (GRM)',
          lines: [
            'GRM = sales price ÷ monthly gross rent',
            'Value = GRM × the subject\'s monthly rent',
            'Find the GRM from comparable homes that sold as rentals',
            'Gross: it ignores vacancy and operating expenses',
          ],
        },
      },
      {
        say: 'Three comparable rentals sold. We find each one\'s GRM and take the pattern.',
        board: {
          title: 'GRM example',
          lines: [
            '$180,000 ÷ $1,500 rent = 120',
            '$195,000 ÷ $1,600 rent = 121.9',
            '$168,000 ÷ $1,400 rent = 120',
            'Pattern: a GRM near 120',
            'Subject rents for $1,550: 120 × 1,550 = $186,000',
          ],
        },
      },
      { say: 'Use market rent, what the subject would rent for, not just its present lease. Compare like with like. Treat the answer as a cross-check.' },
      { say: 'The GRM is crude, since expenses vary. Bigger buildings use net operating income and a cap rate. That comes later, in RE 301.' },
      {
        check: {
          ask: 'A rental house sold for $210,000 and rents for $1,500 a month. What is its GRM?',
          replies: ['140', '12.5', '7.1', '0.7%'],
          right: 0,
          why: 'GRM = price ÷ monthly rent = 210,000 ÷ 1,500 = 140. Use monthly rent for every comp. Some books use yearly rent (the GIM); either way, keep one basis.',
        },
      },
      {
        say: 'Now reconciliation. You have up to three indications of value. Do not average them. Weigh them by how reliable each is for this property.',
        board: {
          title: 'Reconciling',
          lines: [
            'Weigh by reliability, not by habit',
            'Ask: how good was the data for this approach?',
            'Ask: how well does the approach fit this property?',
            'Owner-occupied home: sales comparison leads',
            'Rental building: income leads; new building: cost supports',
          ],
        },
      },
      {
        say: 'Say sales comparison gives $320,000, cost $310,000, income $300,000. For an owner-occupied house, sales comparison gets the most weight.',
        board: {
          title: 'Reconciliation by weights',
          lines: [
            'Sales comparison: $320,000 × 70% = $224,000',
            'Cost approach: $310,000 × 20% = $62,000',
            'Income approach: $300,000 × 10% = $30,000',
            'Total = $316,000',
            'Weights show your thinking; they are judgment, not law',
          ],
        },
      },
      { say: 'The final number is an opinion as of a date, for a stated client and purpose. Appraisers follow USPAP and are licensed by their state.' },
      {
        check: {
          ask: 'For a 30-year-old owner-occupied house in a neighborhood with many recent sales, which approach usually deserves the most weight?',
          replies: [
            'The income approach, because every house could be rented',
            'The cost approach, because costs are measurable',
            'The assessed value from the county',
            'The sales comparison approach',
          ],
          right: 3,
          why: 'Buyers of homes shop by comparing sales, and the data is plentiful. The cost approach depends on estimating depreciation, which is hard on old houses.',
        },
      },
      { say: 'A final check on the output: the value should make sense. If one approach is far from the others, go back and find out why.' },
      { say: 'Two firm rules. An appraiser stays independent: no one may pressure a number. Valuing by neighbors\' race or other protected traits is illegal.' },
      {
        lab: {
          title: 'The appraisal that came in low',
          at: 1,
          intro: 'Come to the closing table. Gloria has a file where the appraisal fell short of the contract price. It happens often.',
          steps: [
            { do: 'Read the file', see: 'Contract price: $350,000. The lender lends 80% of the price or the appraised value, whichever is lower. The buyer planned a $70,000 down payment. The appraisal arrives at $335,000.' },
            {
              do: 'Find the new loan',
              ask: 'What is the largest loan the lender will make now?',
              replies: ['$280,000', '$268,000', '$335,000'],
              right: 1,
              why: '80% of the LOWER figure, $335,000, is $268,000. The lender does not lend against a price the appraisal does not support.',
            },
            {
              do: 'Find the cash gap',
              ask: 'To close at $350,000, how much cash does the buyer now need?',
              replies: ['$70,000', '$15,000', '$82,000'],
              right: 2,
              why: '$350,000 − $268,000 = $82,000. That is $12,000 more than the $70,000 the buyer planned.',
            },
            { do: 'List the ways forward', see: 'Gloria writes: the seller lowers the price toward $335,000; the buyer pays the gap in cash; they split it; or the buyer asks the lender for a reconsideration of value with better comps.' },
            {
              do: 'Ask about the exit',
              ask: 'Which contract term lets the buyer walk away and get the deposit back?',
              replies: [
                'An appraisal contingency',
                'A larger down payment',
                'A lower interest rate',
              ],
              right: 0,
              why: 'An appraisal contingency (RE 202) lets the buyer cancel or renegotiate if the appraisal falls short. Without one, the deposit may be at risk.',
            },
          ],
          record: 'In your own words: why a lender uses the lower of price or appraised value.',
          after: 'That is why appraisers matter: they sit between a handshake and a loan.',
        },
      },
      {
        solve: {
          title: 'Reconcile three values',
          prompt: 'Sales comparison indicates $300,000, the cost approach $290,000 and the income approach $280,000. For this house you weight them 70%, 20% and 10%. What is the reconciled value?',
          answer: 296000,
          tolerance: 100,
          unit: 'dollars',
          accept: ['$296,000', '296000'],
          hints: [
            'Multiply each value by its weight.',
            '$300,000 × 0.70 = $210,000. $290,000 × 0.20 = $58,000. $280,000 × 0.10 = $28,000.',
          ],
          solution: '210,000 + 58,000 + 28,000 = $296,000. The weights make your judgment visible.',
          after: 'Yes. In real reports many appraisers just explain the weighting in words. Same thinking.',
        },
      },
      {
        solve: {
          title: 'Value from a GRM',
          prompt: 'Similar rentals sell at a GRM of 125. The subject would rent for $1,800 a month. What is its value by the gross rent multiplier?',
          answer: 225000,
          tolerance: 100,
          unit: 'dollars',
          accept: ['$225,000', '225000'],
          hints: [
            'Value = GRM × monthly rent.',
            '125 × $1,800.',
          ],
          solution: '125 × $1,800 = $225,000.',
          after: 'Right. Short and handy, and always checked against the other approaches.',
        },
      },
      { pause: 'Any questions on the whole class so far? This is the time to ask before the final test.' },
      {
        explain: {
          ask: 'Explain in your own words why an appraiser reconciles three values instead of averaging them.',
          look: ['reliable', 'weight', 'data', 'fit', 'property'],
          model: 'The approaches are not equally reliable for every property. I weigh each by how good its data is and how well it fits the property type, so the best evidence counts most. A plain average would treat weak data like strong.',
        },
      },
      { say: 'That is appraisal: a careful opinion, backed by evidence, honest to the client. You are ready for the final test.' },
    ],
    recap: [
      'The GRM is sales price ÷ monthly gross rent; value is GRM × the subject\'s monthly rent.',
      'Reconcile by weighing the approaches for reliability and fit, not by plain averaging.',
      'Appraisers are licensed, follow USPAP, and must stay independent and free of bias.',
      'A lender lends on the lower of price or appraised value, so a low appraisal opens a cash gap.',
    ],
    words: [
      { term: 'GRM', means: 'Gross rent multiplier: sales price ÷ monthly gross rent' },
      { term: 'Reconciliation', means: 'Weighing several indications of value into one opinion' },
      { term: 'USPAP', means: 'The national professional standards for appraisers' },
      { term: 'Appraisal contingency', means: 'A contract term letting the buyer act if the appraisal is low' },
      { term: 'Market rent', means: 'What the property would rent for in the open market' },
    ],
    homework: {
      deed: 'Compute the GRM for three rental homes and value a fourth',
      how: 'On a rental or home search site, find three nearby homes that recently sold and what similar homes rent for. Compute each price ÷ monthly rent. Find a typical GRM, then value a home using its likely rent.',
    },
  },
];

export const EXAM = [
  {
    ask: 'Which sale is the best evidence of market value?',
    replies: [
      'A mother sells her house to her son for 60% of what it is worth',
      'A bank sells a foreclosed home at a one-day auction to a cash buyer',
      'Two unrelated people negotiate on the open market for several weeks',
      'An owner sells in a day because a court order forces the sale',
    ],
    right: 2,
    why: 'Market value needs informed buyers and sellers, each acting prudently, with reasonable time and no undue pressure. A family deal or a forced sale fails.',
  },
  {
    ask: 'The city rezones a neighborhood to allow only large-lot homes, and values there shift. Which force acted?',
    replies: ['Governmental', 'Social', 'Economic', 'Physical'],
    right: 0,
    why: 'Zoning is a government action. The four forces are physical, economic, governmental and social.',
  },
  {
    ask: 'A vacant lot is zoned residential, fits a house, and a house would cost less to build than it sells for. Which test could still fail?',
    replies: [
      'Legally permissible',
      'Physically possible',
      'Maximally productive: another use may be worth more',
      'None; a home must be its highest use',
    ],
    right: 2,
    why: 'Legal, physical and feasible are met. The last test asks which feasible use is worth the most. A different allowed use might beat a house.',
  },
  {
    ask: 'The subject has 3 bathrooms. A comp has 2 and sold for $300,000. Each bath is worth $8,000. What is the comp\'s adjusted price?',
    replies: ['$292,000', '$308,000', '$300,000', '$316,000'],
    right: 1,
    why: 'The comp is worse than the subject, so add $8,000 to bring it up to match: $308,000. Subtract only when the comp is better.',
  },
  {
    ask: 'For one house, sales comparison indicates $400,000, cost $380,000 and income $360,000. An appraiser weights them 60%, 30% and 10%. Reconciled value?',
    replies: ['$390,000', '$380,000', '$400,000', '$370,000'],
    right: 0,
    why: '0.60 × 400,000 = 240,000; 0.30 × 380,000 = 114,000; 0.10 × 360,000 = 36,000. Total $390,000. A plain average, $380,000, ignores which approach is most reliable.',
  },
  {
    ask: 'Two identical houses sold the same month: $412,000 with a finished basement, $397,000 without. What does paired sales say the basement adds?',
    replies: [
      'What it cost the builder to finish it',
      '$412,000',
      'Nothing, since the sales differ',
      '$15,000',
    ],
    right: 3,
    why: 'With one feature different, the price gap is its market value: $412,000 − $397,000 = $15,000. Cost is not the same as value.',
  },
  {
    ask: 'A building would cost $200,000 to build new, has $50,000 of depreciation, and sits on $60,000 of land. Its value by the cost approach?',
    replies: ['$210,000', '$250,000', '$190,000', '$310,000'],
    right: 0,
    why: 'Land + (cost new − depreciation) = 60,000 + (200,000 − 50,000) = $210,000.',
  },
  {
    ask: 'A new landfill opens 200 feet from a house. What kind of depreciation is that, and can the owner cure it?',
    replies: [
      'Physical deterioration, which is curable',
      'External obsolescence, which the owner cannot cure',
      'Functional obsolescence, which a remodel cures',
      'It is not depreciation, since the house is unchanged',
    ],
    right: 1,
    why: 'A cause outside the property is external obsolescence, and the owner cannot fix it. The house loses value although it was not touched.',
  },
  {
    ask: 'Similar rental homes sold at about 150 times their monthly rent. A subject would rent for $1,400. Its value by the GRM?',
    replies: ['$9,333', '$150,000', '$210,000', '$1,400'],
    right: 2,
    why: 'Value = GRM × monthly rent = 150 × 1,400 = $210,000.',
  },
  {
    ask: 'A contract price is $400,000. The home appraises at $380,000 and the loan is 80% of the lower figure. What is the loan?',
    replies: ['$320,000', '$300,000', '$380,000', '$304,000'],
    right: 3,
    why: 'The lender uses the lower of price or value: 80% × $380,000 = $304,000. At the full price it would have been $320,000, so there is a $16,000 gap.',
  },
];
