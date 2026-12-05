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
  // ───────────────────────── 5 ─────────────────────────
  {
    id: 're203-5',
    title: 'Screening comps: six sales, three keepers',
    minutes: 13,
    goals: [
      'Screen a messy pile of sales and keep a reason for every choice',
      'Adjust three keepers to a subject and total their adjustments',
      'Pick the comps that deserve the most weight',
    ],
    steps: [
      {
        say: 'Real data is messy. Today you sort a pile of sales the way an appraiser does: keep a few, reject the rest, and write down why.',
        board: {
          title: 'Screening Comps',
          lines: [
            'Unit 1 gave you the five tests; today you use them',
            'Six candidate sales, three keepers',
            'The screening log: a reason for every choice',
            'Adjusting the keepers and totaling the changes',
          ],
        },
      },
      { say: 'Dev’s subject is 14 Alder Lane: 1,700 sq ft, 3 bed, 2 bath, two-car garage, built 1998, average condition. He pulled six sales nearby.' },
      {
        say: 'Here are five of them. Read each one and ask the five tests: closed, recent, near, similar, arm’s length.',
        board: {
          title: 'Candidate sales',
          lines: [
            'A: 2 mo ago, 0.3 mi, 1,750 sq ft, 2-car, sold $342,000',
            'B: 5 mo ago, 0.6 mi, 1,650 sq ft, 2-car, sold $333,000',
            'C: 1 mo ago, 0.2 mi, bank-owned, needs a roof, $270,000',
            'D: 1 mo ago, 0.1 mi, sold to the seller’s cousin, $250,000',
            'E: 3 wk ago, 0.4 mi, 1,700 sq ft, 1-car, sold $336,000',
          ],
        },
      },
      { say: 'The sixth, F, is a house nearby that is under contract and asking $349,000. A contract is not a sale. It can still fall through, so F is out.' },
      {
        check: {
          ask: 'Sale D went to the seller’s cousin for far under what similar houses brought. Why is it out?',
          replies: [
            'It is too close to the subject',
            'It was not an arm’s-length sale',
            'It sold too recently',
            'Its price is too low to matter',
          ],
          right: 1,
          why: 'Relatives do not bargain the way strangers do. A family deal is not evidence of what the open market would pay.',
        },
      },
      { say: 'Sale C was bank-owned and needs a roof. Appraisers may use distressed sales where they are typical in the area. Here they are rare, so C is set aside.' },
      {
        say: 'Now the habit that protects you: a screening log. For every sale, keep or out, and one line of reason.',
        board: {
          title: 'The screening log',
          lines: [
            'A: keep. Closed, recent, near, similar',
            'B: keep, but older, so it needs a time adjustment',
            'C: out. Distressed in a market of normal sales',
            'D: out. Family sale, not arm’s length',
            'E: keep. F: out, only under contract',
          ],
        },
      },
      { say: 'The log shows a reviewer you chose comps by the rules. Picking comps to reach a number you wanted is cherry-picking, a serious ethics breach.' },
      {
        check: {
          ask: 'A seller hopes for a high value. You choose only the three highest nearby sales that loosely fit. What is wrong?',
          replies: [
            'Nothing; any three sales will do',
            'You chose the comps to reach a number instead of letting the data decide',
            'High sales are always stale',
            'Three comps is too few',
          ],
          right: 1,
          why: 'Comps come first and the value follows. Choosing sales to fit a wished-for number is the reverse, and a reviewer will see it.',
        },
      },
      { say: 'The nearest sale is not always the best. A house across a busy road or in another school zone may be a different market. Same area beats same mile.' },
      {
        lab: {
          title: 'Sorting two more sheets at the wall',
          at: 2,
          intro: 'Come to the wall of listings. Gloria pinned two more sheets, and we need to decide what to do with each.',
          steps: [
            { do: 'Read sheets G and H', see: 'Sheet G: same street, 1,700 sq ft, sold 14 months ago for $318,000. Sheet H: 2,600 sq ft with a pool, 1.5 miles away across the highway, sold last week for $455,000.' },
            {
              do: 'Decide about sheet G',
              ask: 'What is the best use of sheet G?',
              replies: [
                'Throw it out: anything over a year old is useless',
                'Keep it in reserve, adjusted for time, and lean on newer sales',
                'Make it the main comp because it is on the same street',
              ],
              right: 1,
              why: 'Old sales can still help when sales are few, once adjusted for time. But newer sales are better evidence, so they carry the weight.',
            },
            {
              do: 'Decide about sheet H',
              ask: 'Why is sheet H a poor comp?',
              replies: [
                'It sold too recently',
                'It is much bigger, has a pool and sits across a highway: too many big adjustments',
                'High prices are never comps',
              ],
              right: 1,
              why: 'Every difference needs an adjustment, and every adjustment is a guess. A comp that needs a pile of big ones is weak evidence.',
            },
            { do: 'Read what Gloria wrote', see: 'On the wall: the more and the bigger the adjustments, the less a comp should count. A comp that needs a lot of help is not really a comp.' },
          ],
          record: 'In your own words: one reason you would drop a sale from a pile of candidates.',
          after: 'Good. Screening well is half the job. The rest is arithmetic, and now you can trust your inputs.',
        },
      },
      {
        say: 'Back to Alder Lane. Here are the three keepers adjusted. The market pays $60 a sq ft, a garage bay is worth $6,000, and prices rose 0.5% a month.',
        board: {
          title: 'Three keepers, adjusted',
          lines: [
            'A: $342,000 + $3,420 time − $3,000 size = $342,420',
            'B: $333,000 + $8,325 time + $3,000 size = $344,325',
            'E: $336,000 + $6,000 for a second garage bay = $342,000',
            'E sold 3 weeks ago, so no time adjustment',
            'Indications: $342,420, $344,325 and $342,000',
          ],
        },
      },
      { say: 'Check A. It sold two months ago: 2 × 0.5% = 1% of $342,000 = $3,420. It has 50 more sq ft, so subtract 50 × $60 = $3,000.' },
      { say: 'Check E. Same size and very recent, but one garage bay short of the subject’s two. The subject is better, so add $6,000.' },
      { say: 'Now yours: comp B. It sold five months ago, which is 2.5%, and it is 50 sq ft smaller than the subject.' },
      {
        solve: {
          title: 'Adjust comp B to Alder Lane',
          prompt: 'Subject: 1,700 sq ft. Comp B sold 5 months ago for $333,000 and has 1,650 sq ft. Market: $60 a sq ft, prices up 0.5% a month. What is comp B’s adjusted price?',
          answer: 344325,
          tolerance: 50,
          unit: 'dollars',
          accept: ['$344,325', '344325'],
          hints: [
            'Time first: 5 months × 0.5% = 2.5% of $333,000 = $8,325.',
            'Comp B is 50 sq ft smaller than the subject, so add 50 × $60 = $3,000.',
          ],
          solution: 'Time: 333,000 × 2.5% = +8,325 → 341,325. Size: the comp is smaller, so add 50 × $60 = +3,000. 341,325 + 3,000 = $344,325.',
          after: 'Right. Older comp, rising market, smaller comp: both adjustments add.',
        },
      },
      {
        say: 'Total the changes on each comp. The net adds them with their signs. The gross adds them ignoring signs, and tells you how much work the comp needed.',
        board: {
          title: 'Net and gross adjustments',
          lines: [
            'Net: add the signed amounts',
            'Gross: add the amounts, ignoring the signs',
            'A: gross $6,420, net +$420',
            'B: gross $11,325, net +$11,325',
            'Big totals mean the comp is weaker evidence',
          ],
        },
      },
      {
        check: {
          ask: 'Comp A needed $6,420 of adjustments and comp B needed $11,325. Which should count more?',
          replies: [
            'B, since it needed the most work',
            'A, which needed fewer and smaller changes',
            'Both the same',
            'Neither; adjusted prices are only guesses',
          ],
          right: 1,
          why: 'Fewer and smaller adjustments mean less guessing. A is also nearer and newer, so it leads.',
        },
      },
      {
        note: {
          prompt: 'Write your own screening log for the six sales: keep or out, with one reason each.',
          example: 'A keep (closed, near). C out (distressed in a normal market). D out (family sale). F out (only under contract).',
        },
      },
      { pause: 'Any questions so far? The screening log feels like extra work until the day a reviewer asks why a sale was left out.' },
      { say: 'Your three indications are $342,420, $344,325 and $342,000. That is tight. Next lesson you learn where the rates behind them come from.' },
    ],
    recap: [
      'Screen every candidate sale with the five tests, and write one line of reason for each keep or reject.',
      'Never choose comps to reach a number. Choose them by the rules and let the value follow.',
      'Adjust each comp to the subject, then total the net and gross adjustments.',
      'The comp that needs the fewest and smallest adjustments gets the most weight.',
    ],
    words: [
      { term: 'Screening log', means: 'A note of keep or reject, with a reason, for every candidate sale' },
      { term: 'Distressed sale', means: 'A forced sale, such as a foreclosure, often at a discount' },
      { term: 'Cherry-picking', means: 'Choosing only the comps that support a number you wanted' },
      { term: 'Gross adjustment', means: 'The total of a comp’s adjustments, ignoring signs' },
      { term: 'Net adjustment', means: 'The total of a comp’s adjustments, with their signs' },
    ],
    homework: {
      deed: 'Screen six real sales near a home and log keep or out with reasons',
      how: '1. Pick a home you know: your own, a relative’s, or one for sale that you see from the street. 2. On a free sold-homes site or your county records, find six sales nearby in the last year. 3. For each, write keep or out and one line of reason from the five tests. 4. Mark the three you would lean on most, and say why. Save the page.',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 're203-6',
    title: 'Finding the rates: paired and repeat sales',
    minutes: 13,
    goals: [
      'Find a dollar adjustment from paired sales',
      'Find a monthly market-change rate from a repeat sale',
      'Judge when a pair is clean enough to use',
    ],
    steps: [
      {
        say: 'Last time I handed you the rates. Today you learn to dig them out of the market yourself. A rate should never come from a guess or a builder’s bill.',
        board: {
          title: 'Where the Numbers Come From',
          lines: [
            'Paired sales: two sales that differ by one thing',
            'Repeat sales: one house sold twice',
            'Several pairs, not one',
            'The mistakes that make a rate wrong',
          ],
        },
      },
      { say: 'A paired sale compares two sales that match in everything but one feature. The gap in price is what the market paid for that feature.' },
      {
        say: 'Here is a clean pair. Same street, same plan, same month, and one extra bath.',
        board: {
          title: 'Paired sales: a third bath',
          lines: [
            'Sale 1: 1,600 sq ft, 2 bath, sold $318,000',
            'Sale 2: same plan, 3 bath, sold $327,000',
            'Both closed in the same month, same street',
            'Gap: $9,000 for the extra bath',
            'One pair is a clue, not a rate',
          ],
        },
      },
      { say: 'One pair is only a clue. One buyer may have overpaid or loved the kitchen. Find three or four pairs and look for where they cluster.' },
      {
        check: {
          ask: 'Which pair best shows what a fireplace is worth?',
          replies: [
            'Two houses that both have fireplaces, of different sizes',
            'The same plan, sold the same month, one with a fireplace and one without',
            'A big house with a fireplace and a small house without',
            'A new house with one and an old house without',
          ],
          right: 1,
          why: 'Only one thing may differ. If size, age or date differ too, you cannot tell what the fireplace did.',
        },
      },
      { say: 'Time works the same way. Find a house that sold twice and see how much the market moved in between. That is a repeat sale.' },
      {
        say: 'Here is the arithmetic. Copy it down.',
        board: {
          title: 'Repeat sales: market change',
          lines: [
            'A house sold 12 months ago for $250,000',
            'It sold again now for $265,000',
            'Change: $15,000 ÷ $250,000 = 6%',
            '6% ÷ 12 months = 0.5% a month',
            'Use houses that were not remodeled between sales',
          ],
        },
      },
      { say: 'Watch out. If the owner remodeled between sales, the gain is not the market. A distressed first sale also makes the jump look too big.' },
      {
        lab: {
          title: 'Pairing sales on the table',
          at: 0,
          intro: 'Come to the demonstration table. Gloria laid out sale cards. Let us find what a bath is worth from the market.',
          steps: [
            { do: 'Read the four cards', see: 'Card 1: 1,600 sq ft ranch, 2 bath, $306,000. Card 2: same plan, 3 bath, $315,000. Card 3: same plan, 2 bath, $310,000. Card 4: same plan, 3 bath, $317,000. All closed in one month.' },
            {
              do: 'Pair cards 1 and 2',
              ask: 'What does that pair say a bath is worth?',
              replies: ['$9,000', '$315,000', '$6,000'],
              right: 0,
              why: '$315,000 − $306,000 = $9,000. The plan and the month match, so the gap is the bath.',
            },
            {
              do: 'Pair cards 3 and 4',
              ask: 'What does the second pair say?',
              replies: ['$12,000', '$7,000', '$627,000'],
              right: 1,
              why: '$317,000 − $310,000 = $7,000. A second pair is what turns a clue into a pattern.',
            },
            {
              do: 'Choose a number',
              ask: 'The pairs say $9,000 and $7,000. Which is a sensible adjustment?',
              replies: ['$16,000, the two added', 'About $8,000, the middle', '$315,000', '$2,000, the difference'],
              right: 1,
              why: 'Take the middle of the pattern. Adding the pairs would count one bath twice.',
            },
            { do: 'Read card 5', see: 'Card 5: the same plan with 3 baths and a new roof, sold $330,000. Gloria sets it aside: it differs in two ways, so its gap would mix the bath and the roof.' },
          ],
          record: 'In your own words: why a pair may differ by only one thing.',
          after: 'That is how a paired-sales adjustment is born: several clean pairs, and the middle of what they say.',
        },
      },
      { say: 'Write your notes as you go: which pairs you used and which you threw out. A rate with no notes is only an opinion.' },
      { say: 'Gloria’s card 5 is the usual trap. People love a big pair, but a pair is only as good as its single difference.' },
      {
        say: 'Put it together into a short routine for any feature, whether baths, garages or time.',
        board: {
          title: 'Choosing the rate',
          lines: [
            'List every pair or repeat sale you can find',
            'Throw out pairs with a second difference',
            'Take the middle of what is left',
            'Round it, and keep your notes',
            'A rate for a $300,000 home may fail for a $900,000 home',
          ],
        },
      },
      { say: 'Some adjustments are dollar amounts, like a garage bay. Time is usually a percent of the price, and size is dollars per square foot.' },
      {
        check: {
          ask: 'A comp sold 4 months ago for $300,000. Prices have fallen 1% a month since. What does the time adjustment do?',
          replies: [
            'Adds $12,000, because the comp is older',
            'Subtracts $12,000, because prices were higher then',
            'Subtracts $3,000',
            'Nothing: no time adjustment in a falling market',
          ],
          right: 1,
          why: 'Four months at 1% is 4% of $300,000, or $12,000. The market has since fallen, so today the same house would sell for less.',
        },
      },
      {
        solve: {
          title: 'The monthly rate from a repeat sale',
          prompt: 'A house sold 12 months ago for $250,000 and sold again today for $265,000. Nothing about it changed. By how many percent a month did the market move?',
          answer: 0.5,
          tolerance: 0.02,
          unit: '% a month',
          accept: ['0.5%', '.5', '0.50'],
          hints: [
            'First find the total change: $265,000 − $250,000 = $15,000. As a share of $250,000, that is 6%.',
            'Spread 6% over 12 months: 6 ÷ 12.',
          ],
          solution: '15,000 ÷ 250,000 = 0.06, or 6%. 6% ÷ 12 months = 0.5% a month.',
          after: 'Yes. That 0.5% is the rate we have been using. Now you know where such a number lives.',
        },
      },
      {
        solve: {
          title: 'Adjust a comp in a falling market',
          prompt: 'A comp sold 4 months ago for $350,000, in a market falling 0.5% a month. It has one more bath than the subject, worth $8,000. What is its adjusted price?',
          answer: 335000,
          tolerance: 50,
          unit: 'dollars',
          accept: ['$335,000', '335000'],
          hints: [
            'Time: 4 × 0.5% = 2% of $350,000 = $7,000. The market fell, so subtract it.',
            'The comp has an extra bath that the subject lacks, so it is better: subtract another $8,000.',
          ],
          solution: 'Time: 350,000 × 2% = 7,000, subtracted → 343,000. Bath: the comp is better, so subtract 8,000. 343,000 − 8,000 = $335,000.',
          after: 'Good. Both signs go the same way here: older in a falling market, and better than the subject.',
        },
      },
      {
        check: {
          ask: 'One pair says a pool is worth $20,000. But the pool house also had a new roof. What do you do?',
          replies: [
            'Use $20,000',
            'Set that pair aside: it differs in two ways',
            'Add the roof’s cost to the pool',
            'Use the pool’s cost to build',
          ],
          right: 1,
          why: 'The gap mixes two features, so you cannot tell what the pool alone is worth. Look for a cleaner pair.',
        },
      },
      {
        explain: {
          ask: 'Explain why a single pair of sales is a clue and not a rate, and what you do about it.',
          look: ['pair', 'several', 'cluster', 'middle', 'one difference'],
          model: 'One pair can be skewed by one buyer or a second difference. I find several clean pairs that differ in only one feature, throw out the muddy ones, and take the middle of the rest.',
        },
      },
      { pause: 'Any questions? Pairing is a detective skill. It gets easier once you have done it with real data.' },
      { say: 'These rates drive your whole grid. Next lesson we run the cost approach with real numbers.' },
    ],
    recap: [
      'A paired sale differs in one feature only; the price gap is what the market paid for it.',
      'Use several pairs, throw out any with a second difference, and take the middle.',
      'A repeat sale of an unchanged house gives the market’s movement; divide by the months to get a monthly rate.',
      'In a falling market, an older comp is adjusted down; in a rising one, up.',
    ],
    words: [
      { term: 'Paired sales', means: 'Two sales that differ in one feature; the gap is that feature’s value' },
      { term: 'Repeat sale', means: 'The same property sold twice, showing how the market moved' },
      { term: 'Market-conditions rate', means: 'The percent a month that prices are rising or falling' },
      { term: 'Clean pair', means: 'A pair of sales with only one difference between them' },
    ],
    homework: {
      deed: 'Find one repeat sale and one pair of sales, and work out two rates',
      how: '1. On a sold-homes site or your county records, find a house that sold twice within three years with no sign of remodeling. 2. Compute the percent change and the percent a month. 3. Find two similar sales that differ mainly by one feature, such as a garage or a bath, and compute the gap. 4. Write one line on how sure you are of each rate, and why. Save the page.',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 're203-7',
    title: 'The cost approach with real figures',
    minutes: 14,
    goals: [
      'Build a cost-approach value from per-square-foot costs and an effective age',
      'Apply the cost-to-cure test to a repair',
      'Avoid the three classic mistakes in depreciating',
    ],
    steps: [
      {
        say: 'Unit 1 gave you the formula. Today you run it with real figures and learn where the mistakes hide.',
        board: {
          title: 'The Cost Approach, with Numbers',
          lines: [
            'Cost new, from a cost per square foot',
            'Effective age and economic life',
            'Curable or not: the cost-to-cure test',
            'Land, and the mistakes that sink a cost value',
          ],
        },
      },
      { say: 'Start with cost new. Builders and cost guides quote a cost per square foot. Multiply by the area, then add the garage and other items at their rates.' },
      {
        say: 'Here is a house we will carry through the lesson. Copy the figures.',
        board: {
          title: 'Cost new of the improvements',
          lines: [
            'House: 1,800 sq ft × $135 = $243,000',
            'Garage: 480 sq ft × $45 = $21,600',
            'House and garage, cost new: $264,600',
            'Driveway and yard, after wear: $9,000',
            'Land, from vacant-lot sales: $80,000',
          ],
        },
      },
      { say: 'These per-foot figures are made up for practice. Real ones come from local builders’ quotes or a cost service, and they differ from town to town.' },
      {
        say: 'Next, depreciation by age. Appraisers use effective age, not just actual age.',
        board: {
          title: 'Effective age',
          lines: [
            'Actual age: years since it was built (20)',
            'Effective age: how old it looks and works (15)',
            'A new roof and windows lower the effective age',
            'Neglect can raise it above the actual age',
            'Economic life: how long it should last (60 years)',
          ],
        },
      },
      { say: 'Depreciation by the age-life method is effective age divided by economic life. Fifteen over sixty is 25%. Take 25% of $264,600 and you get $66,150.' },
      {
        say: 'Now the whole value. Follow each line down.',
        board: {
          title: 'The whole value by cost',
          lines: [
            'Cost new, house and garage: $264,600',
            'Less 25% depreciation: −$66,150 = $198,450',
            'Plus driveway and yard after wear: $9,000',
            'Plus land: $80,000',
            'Value by the cost approach: $287,450',
          ],
        },
      },
      {
        check: {
          ask: 'An appraiser wants to depreciate the land by 25% too, because the house is 20 years old. Is that right?',
          replies: [
            'Yes; everything on the lot wears out',
            'No; land does not wear out, so it is not depreciated',
            'Yes, but by half as much',
            'Only if the lot is sloped',
          ],
          right: 1,
          why: 'Land is not used up the way a building is. Depreciation applies only to the improvements.',
        },
      },
      { say: 'Some wear is curable. The test: cure it if the repair costs less than the value it adds. A $9,000 roof that adds $12,000 should be fixed.' },
      { say: 'If a cure costs more than it adds, skip it and deduct the value lost, not the repair bill. A $15,000 kitchen redo that adds $11,000 is that case.' },
      {
        check: {
          ask: 'A new water heater costs $1,200 and adds $900 of value. How do you treat the old one?',
          replies: [
            'Curable, since it is worn',
            'Not worth curing: it costs more than it adds',
            'Add $1,200 to the value',
            'Ignore it; heaters never count',
          ],
          right: 1,
          why: 'The cure-or-not test compares cost with the value added. Here the cure costs more than the gain, so the loss in value is what you deduct.',
        },
      },
      { say: 'Three mistakes: depreciating the land, counting wear twice (in the age-life figure and as a repair), and using actual age after a remodel.' },
      {
        lab: {
          title: 'Running the cost sheet',
          at: 0,
          intro: 'Come to the demonstration table. The cost sheet for the house we just discussed lies open. Let us run it step by step.',
          steps: [
            { do: 'Read the cost sheet', see: 'House: 1,800 sq ft at $135. Garage: 480 sq ft at $45. Driveway and yard worth $9,000 after wear. Land: $80,000 from vacant-lot sales.' },
            {
              do: 'Work out cost new',
              ask: 'What is the cost new of the house and garage together?',
              replies: ['$243,000', '$264,600', '$285,000'],
              right: 1,
              why: '1,800 × 135 = 243,000, and 480 × 45 = 21,600. Together: $264,600.',
            },
            { do: 'Set the effective age', see: 'The house is 20 years old, but it has a new roof and windows eight years ago. Gloria sets the effective age at 15, with an economic life of 60 years.' },
            {
              do: 'Find the depreciation',
              ask: 'What share of cost new is the depreciation?',
              replies: ['15%', '33%', '25%'],
              right: 2,
              why: 'Effective age divided by economic life: 15 ÷ 60 = 25%.',
            },
            {
              do: 'Add it all up',
              ask: 'What is the value by the cost approach?',
              replies: ['$198,450', '$266,000', '$287,450'],
              right: 2,
              why: '264,600 − 66,150 = 198,450. Add the yard, 9,000, and the land, 80,000: $287,450.',
            },
          ],
          record: 'In your own words: why effective age can differ from actual age.',
          after: 'That is the full method with real figures. Everything is a multiplication or a subtraction, but each input is a judgment.',
        },
      },
      {
        check: {
          ask: 'A 40-year-old house was gutted and rebuilt inside 6 years ago and is well kept. Its effective age is probably…',
          replies: [
            'Well under 40',
            'Exactly 40',
            'Over 40',
            'Zero, since the land is new',
          ],
          right: 0,
          why: 'Effective age follows condition and usefulness. A house modernized and kept up acts younger than its years.',
        },
      },
      {
        solve: {
          title: 'A cost-approach value',
          prompt: 'The replacement cost new of a house and garage is $300,000. Its effective age is 12 years and its economic life 50. The land is worth $70,000. There are no site improvements. What is the value by the cost approach?',
          answer: 298000,
          tolerance: 100,
          unit: 'dollars',
          accept: ['$298,000', '298000'],
          hints: [
            'Depreciation share: 12 ÷ 50 = 24%. Of $300,000, that is $72,000.',
            'Cost new less depreciation is $228,000. Then add the land.',
          ],
          solution: '12 ÷ 50 = 24%. 24% × 300,000 = 72,000. 300,000 − 72,000 = 228,000. Add land 70,000: $298,000.',
          after: 'Right. Notice that the land is added at full value, never depreciated.',
        },
      },
      { say: 'Whenever the cost approach disagrees with your sales comparison by much, suspect the depreciation first. It is the softest number in the method.' },
      {
        note: {
          prompt: 'Write the cost approach in one line of your own, and one mistake you must avoid.',
          example: 'Land + (cost new − depreciation). Never depreciate the land, and never use actual age after a big remodel.',
        },
      },
      { pause: 'Any questions? Effective age is the idea students find slippery. Ask now.' },
      { say: 'Good. Next lesson we bring all three approaches together and learn to check our own work before anyone else does.' },
    ],
    recap: [
      'Cost new comes from a cost per square foot times the area, plus the garage and other items at their own rates.',
      'Depreciation by age-life is effective age divided by economic life, applied to the improvements only.',
      'Cure a repair when it costs less than the value it adds; otherwise deduct the lost value.',
      'Do not depreciate land, double-count wear, or use actual age after a remodel.',
    ],
    words: [
      { term: 'Effective age', means: 'How old a building looks and works, whatever the calendar says' },
      { term: 'Economic life', means: 'How many years a building should stay useful' },
      { term: 'Cost to cure', means: 'What a repair costs, compared with the value it adds' },
      { term: 'Site improvements', means: 'Driveway, landscaping and other work on the land' },
      { term: 'Double counting', means: 'Deducting the same wear twice' },
    ],
    homework: {
      deed: 'Run a practice cost approach on a home you know',
      how: '1. Choose a home you know. Find its living area, garage size and age from county records or a listing. 2. Find a cost per square foot from a local builder’s website or a cost guide, and write down the source. 3. Estimate land value from vacant-lot sales or the assessor’s land line. 4. Pick an effective age and economic life, and say why. 5. Compute the value. This is a practice figure, not an estimate for insurance or sale.',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 're203-8',
    title: 'Multipliers, reconciling and checking your work',
    minutes: 14,
    goals: [
      'Find a usable GRM when the data holds an odd one out',
      'Run five checks on a valuation before it leaves your desk',
      'Find and fix errors in a draft grid',
    ],
    steps: [
      {
        say: 'Time to bring it together: a rent multiplier on messy data, a reconciliation, and the habit that separates good appraisers from poor ones: checking.',
        board: {
          title: 'Multipliers, Reconciling, Checking',
          lines: [
            'The GRM from rentals that sold, with an odd one out',
            'Weighing three values',
            'Five checks before you hand a value to anyone',
            'Finding errors in a draft',
          ],
        },
      },
      { say: 'Four rentals sold on one street. Their prices and rents give four GRMs. Three land near 150 to 160, and one sits at 200.' },
      {
        say: 'Compute each one. The GRM is the price divided by the monthly rent.',
        board: {
          title: 'Four GRMs',
          lines: [
            '$180,000 ÷ $1,200 = 150',
            '$200,000 ÷ $1,250 = 160',
            '$150,000 ÷ $1,000 = 150',
            '$260,000 ÷ $1,300 = 200, sold after a full remodel',
            'Use the cluster, not the odd one',
          ],
        },
      },
      { say: 'The 200 is not wrong, just different. A remodeled house sold for a remodeled price. Ask why an outlier is odd before you drop it.' },
      { say: 'The cluster gives a working GRM. Pick a figure inside it, here 155, and note which sale you set aside and why.' },
      { say: 'A warning: the GRM works only where rentals are common. In a town where nearly everyone owns, rentals are few, and the multiplier is weak.' },
      {
        check: {
          ask: 'Rents and prices give GRMs of 150, 155, 160 and 240. What is the right way to treat the 240?',
          replies: [
            'Average it in with the rest',
            'Find out why it is odd before using or dropping it',
            'Use only the 240',
            'Drop the 150',
          ],
          right: 1,
          why: 'An outlier is a question, not an answer. It may be a remodel, a family deal or a typing error, and you decide only once you know.',
        },
      },
      {
        say: 'Reconciling is judgment you can defend, not a formula. Weigh each approach by its data and its fit; the weights just show your thinking.',
        board: {
          title: 'Weights for one house',
          lines: [
            'Sales comparison: $340,000 × 70% = $238,000',
            'Cost approach: $330,000 × 20% = $66,000',
            'Income approach: $320,000 × 10% = $32,000',
            'Total: $336,000',
            'Write down why sales comparison leads',
          ],
        },
      },
      {
        say: 'Now the five checks. Run them every time, on every file, in this order.',
        board: {
          title: 'Five checks before you finish',
          lines: [
            'Math: add every column twice',
            'Signs: better comp subtract, worse comp add',
            'Terms: concessions out, time brought to your date',
            'Range: the final value sits inside the adjusted comps',
            'Story: could you explain each choice to a stranger?',
          ],
        },
      },
      { say: 'The range check catches most big errors. If adjusted comps run $334,000 to $342,000, a final value of $352,000 is wrong, and you must find out why.' },
      {
        check: {
          ask: 'Adjusted comps are $334,000, $337,000 and $339,000. Which final value passes the range check?',
          replies: ['$345,000', '$336,000', '$330,000', '$352,000'],
          right: 1,
          why: 'The final opinion should sit inside what the adjusted comps say. $336,000 does; the others fall outside the range.',
        },
      },
      { say: 'In this lab a trainee left a draft grid on the table. It has errors. Read it the way a reviewer would.' },
      {
        lab: {
          title: 'A draft with errors',
          at: 1,
          intro: 'Come to the closing table. Subject: 1,700 sq ft. Market: $60 a sq ft. The draft below has mistakes. Find them.',
          steps: [
            { do: 'Read the draft', see: 'Comp 1: sold $330,000, 100 sq ft bigger, draft adds $6,000 = $336,000. Comp 2: sold $340,000 with $8,000 seller help, draft adds $2,000 = $342,000. Comp 3: $337,000. Final: $352,000.' },
            {
              do: 'Check comp 1’s sign',
              ask: 'What is wrong with comp 1?',
              replies: [
                'Nothing at all',
                'It is larger than the subject, so the $6,000 should come off, not go on',
                'The rate should be $6,000 a foot',
              ],
              right: 1,
              why: 'A bigger comp is better than the subject. We subtract. The trainee added.',
            },
            {
              do: 'Correct comp 1',
              ask: 'What is comp 1’s corrected adjusted price?',
              replies: ['$324,000', '$336,000', '$330,000'],
              right: 0,
              why: '$330,000 − $6,000 = $324,000.',
            },
            {
              do: 'Correct comp 2',
              ask: 'Take out the seller’s $8,000 help and keep the $2,000. What is comp 2 now?',
              replies: ['$342,000', '$350,000', '$334,000'],
              right: 2,
              why: '$340,000 − $8,000 = $332,000, plus the $2,000 = $334,000. The draft never took the concession out.',
            },
            {
              do: 'Judge the final value',
              ask: 'Corrected comps are $324,000, $334,000 and $337,000. Which final value fits?',
              replies: ['$352,000, as drafted', 'About $334,000, inside the range', '$380,000'],
              right: 1,
              why: 'The draft’s $352,000 sat above every corrected comp. The range check would have caught it, and comps 2 and 3 are closest.',
            },
          ],
          record: 'In your own words: which of the five checks would have caught each error.',
          after: 'Three errors, found by re-doing steps and not by guessing. That is how real reviewers read a report.',
        },
      },
      { say: 'Notice what you did: you re-did each step with a rule in your hand. That is all checking is.' },
      {
        solve: {
          title: 'A value from a GRM',
          prompt: 'The cluster of GRMs is 150 and 160, and you use the middle, 155. The subject would rent for $1,400 a month. What is its value by the GRM?',
          answer: 217000,
          tolerance: 100,
          unit: 'dollars',
          accept: ['$217,000', '217000'],
          hints: [
            'Value = GRM × monthly rent.',
            '155 × 1,400. Try 150 × 1,400 first, then add 5 × 1,400.',
          ],
          solution: '155 × 1,400 = $217,000. Remember what the GRM ignores: vacancy, repairs, taxes and insurance.',
          after: 'Good. It is a rough tool, so it earns only a small weight for an owner-occupied house.',
        },
      },
      {
        solve: {
          title: 'Gross adjustment of a comp',
          prompt: 'A comp’s adjustments are +$3,000 for time, −$5,000 for size and +$4,000 for a garage. What is its gross adjustment?',
          answer: 12000,
          tolerance: 50,
          unit: 'dollars',
          accept: ['$12,000', '12000'],
          hints: [
            'Gross ignores the signs. Add 3,000, 5,000 and 4,000.',
            'Net, for comparison, is 3,000 − 5,000 + 4,000 = +$2,000.',
          ],
          solution: 'Gross: 3,000 + 5,000 + 4,000 = $12,000. The net is only +$2,000, which hides how much work the comp needed.',
          after: 'Yes. A small net can hide a big gross, so look at both.',
        },
      },
      {
        check: {
          ask: 'You find a mistake in one figure after the report is drafted. What do you do?',
          replies: [
            'Hope no one notices',
            'Fix it, redo everything that depended on it, and check again',
            'Fix only that figure',
            'Change the final value so it still looks right',
          ],
          right: 1,
          why: 'A wrong figure spreads. Everything built on it must be redone, and the checks run again from the top.',
        },
      },
      {
        note: {
          prompt: 'Write your own five-check list for any valuation, in your own words.',
          example: 'Re-add the math. Check each sign. Take out concessions. Put the value inside the comps’ range. Explain it to a friend.',
        },
      },
      { pause: 'Any questions before the next unit? We leave the classroom problems and go to the real job.' },
      { say: 'That finishes the practice unit. Next: how professionals do this for pay, starting with the order that lands in an appraiser’s inbox.' },
    ],
    recap: [
      'An outlier GRM is a question to answer before you use or drop it.',
      'Reconcile by weights that you can explain, and write down the reason for the lead approach.',
      'Run five checks: math, signs, terms, range and story.',
      'Gross adjustments show how much work a comp needed, which a small net can hide.',
    ],
    words: [
      { term: 'Outlier', means: 'A figure far from the rest, which needs an explanation' },
      { term: 'Range check', means: 'Making sure the final value sits inside the adjusted comps' },
      { term: 'Reconciliation', means: 'Weighing the approaches into one opinion of value' },
      { term: 'Reviewer', means: 'A person who reads a report to find errors' },
    ],
    homework: {
      deed: 'Run the five checks on your own comps and reconcile in a paragraph',
      how: '1. Take three comps and their adjustments from an earlier homework. 2. Re-add every column by hand. Check each sign. Check time and concessions. 3. Compute the gross and net adjustment for each comp. 4. Check that your final value sits inside the adjusted comps. 5. Write a paragraph of 60 words or more saying which comp you leaned on and why. Keep it.',
    },
  },
  // ───────────────────────── 9 ─────────────────────────
  {
    id: 're203-9',
    title: 'The engagement: client, scope and independence',
    minutes: 14,
    goals: [
      'Name the elements of an appraisal assignment',
      'Tell who the client is and what no one may ask of you',
      'Write a short professional reply that accepts an order',
    ],
    steps: [
      {
        say: 'Now the real job. An appraisal starts with an order, and what you do with that order decides whether your report is worth anything.',
        board: {
          title: 'The Engagement',
          lines: [
            'Who the client is and what the report is for',
            'The elements of an assignment',
            'The scope of work',
            'Independence: what no one may ask of you',
          ],
        },
      },
      { say: 'Here is the case. An appraisal management company, an AMC, emails you an order. It handles orders for a lender. The lender is your client.' },
      { say: 'The buyer often pays the fee at closing, but the buyer is not your client. The order names the client; through an AMC it is normally the lender.' },
      {
        say: 'Every assignment has the same parts. Write them down before you do any work.',
        board: {
          title: 'The assignment elements',
          lines: [
            'Client and intended users: who may rely on the report',
            'Intended use: for example, a loan decision',
            'Type of value and effective date: market value, as of when',
            'The property and the rights appraised: fee simple',
            'Scope of work: what you will do to reach the value',
          ],
        },
      },
      { say: 'Fee simple means full ownership, the most complete rights, as in RE 101. You state it so everyone knows what is being valued.' },
      { say: 'The effective date is the day the value applies to. For a loan, it is usually the day you inspect the home.' },
      {
        check: {
          ask: 'Which of these is NOT one of the elements of an assignment?',
          replies: [
            'The effective date',
            'The intended use',
            'The value the buyer hopes for',
            'The property rights appraised',
          ],
          right: 2,
          why: 'The value is the result of the work. Nobody’s hope belongs in the assignment. The date, the use and the rights do.',
        },
      },
      { say: 'Scope of work is how much research and inspection the job needs. Too little, and the value is not credible. You must do what the use requires.' },
      { say: 'The rules are USPAP, the Uniform Standards of Professional Appraisal Practice. The Appraisal Foundation publishes them; a state license requires them.' },
      {
        check: {
          ask: 'A lender orders an appraisal through an AMC. The buyer pays the fee at closing. Who is the client?',
          replies: [
            'The buyer',
            'The seller',
            'The lender that engaged the appraiser',
            'The real estate agent',
          ],
          right: 2,
          why: 'The client is the party who engages you, here the lender acting through the AMC. Paying the fee does not change that.',
        },
      },
      {
        say: 'Now what stays out of the job. These are the lines that keep an appraiser honest, and keep the license.',
        board: {
          title: 'What stays out of the job',
          lines: [
            'No target value: you never work toward a number',
            'No fee that depends on the value you report',
            'No pressure from the agent, lender or owner',
            'Only jobs you are competent to do',
            'Tell the client if you valued this home in the last 3 years',
          ],
        },
      },
      { say: 'The order may include the sale contract. Read it as data. The price tells you what two people agreed to, not what the evidence supports.' },
      {
        lab: {
          title: 'The order that arrived',
          at: 1,
          intro: 'Come to the closing table. Gloria has printed an order for 14 Alder Lane. Read it like an appraiser who wants to keep her license.',
          steps: [
            { do: 'Read the order', see: 'Client: Summit Lending, through an AMC. Purpose: purchase loan. Fee: $525, due in 5 days. The contract at $360,000 is attached. A note says: “Buyer needs $360k or the deal dies.”' },
            {
              do: 'Find the problem',
              ask: 'What does the note break?',
              replies: [
                'The rule that you may not work toward a target value',
                'The rule that the fee must be paid first',
                'The rule that contracts may not be attached',
              ],
              right: 0,
              why: 'An appraiser reports what the evidence supports. A note that sets the number you must reach is pressure, and you must not accept it.',
            },
            {
              do: 'Name the client',
              ask: 'Who is your client here?',
              replies: ['The buyer, who needs the loan', 'The lender, through the AMC', 'The seller'],
              right: 1,
              why: 'The lender engaged the work through the AMC. Your duty runs to the client and to the honesty of the report, not to anyone’s deadline.',
            },
            { do: 'Use the contract', see: 'Gloria underlines it. You must read and analyze the contract, since it is part of the data. But it is one fact among many, never the answer you are told to find.' },
          ],
          record: 'In your own words: why a target value breaks the job, whoever asks for it.',
          after: 'Good. Notice that you could accept the order and still refuse the note. Both are professional.',
        },
      },
      {
        check: {
          ask: 'An order says, “Value must be at least $360,000 or the loan falls through.” What is the right response?',
          replies: [
            'Hit the number, because the lender asked',
            'Do not work toward it; report what the evidence shows, or decline the job',
            'Ask the buyer to approve the number',
            'Raise your fee',
          ],
          right: 1,
          why: 'You may never take a job with a predetermined value. You report what the evidence supports, or you decline.',
        },
      },
      { say: 'Competence matters too. A home appraiser should not take a farm or a shopping center. If you are unsure, say so, or ask for help before you accept.' },
      { say: 'Deadlines count too. Many appraisers decline jobs with too little time to do them well. A rushed value is a weak one.' },
      {
        say: 'Last piece: the reply. An employer expects a short, clear email that confirms what you accept and what you will and will not do.',
        board: {
          title: 'A good reply email',
          lines: [
            'Confirm you accept, and the due date',
            'State the effective date and intended use as you read them',
            'Disclose any prior work on the property',
            'Say you report the value the evidence supports',
            'Short, polite, specific',
          ],
        },
      },
      {
        code: {
          title: 'Reply to the order',
          kind: 'write',
          prompt: 'Write your reply to the AMC’s order for 14 Alder Lane. Confirm you accept, give the effective date and intended use as you read them, say you have not appraised it in the past three years, and say you report what the evidence supports, not a target.',
          starter: 'Thanks for the order. I will get you the number you need by Friday.',
          tests: [
            { name: 'Between 60 and 140 words', words: [60, 140] },
            { name: 'Names the effective date', uses: 'effective date', flags: 'i' },
            { name: 'Names the intended use', uses: 'intended use', flags: 'i' },
            { name: 'Says no work on it in three years', uses: '(three|3) years', flags: 'i' },
            { name: 'Refuses a target value', uses: 'target', flags: 'i' },
            { name: 'Promises the evidence, not a number', uses: 'evidence', flags: 'i' },
          ],
          hints: [
            'Open with thanks and an acceptance, and say you can meet the due date.',
            'Then give the effective date and the intended use as you read them in the order.',
            'Close by stating the three-year disclosure and that you will not work toward any target.',
          ],
          solution: 'Hello, and thank you for the order on 14 Alder Lane. I accept it and can deliver the report by the due date you gave. As I read it, the intended use is a purchase loan decision for Summit Lending, and the effective date is the day of my inspection. I have not appraised this property in the past three years, and I have no interest in it. I will report the opinion of value that the evidence supports. I cannot work toward a target value, so please remove the note about needing a set number. Please tell me if any detail above is wrong.',
          after: 'That is an email an employer would be glad to receive: polite, specific, and firm on the one thing that matters.',
        },
      },
      {
        note: {
          prompt: 'In your own words: the elements of an assignment, and one thing you may never accept.',
          example: 'Client, users, use, type of value, effective date, property and rights, scope. I may never accept a target value.',
        },
      },
      { pause: 'Any questions? The ethics of this work come up in every interview, so ask now.' },
      { say: 'Keep that email and the assignment list. Next lesson we go out to the house itself.' },
    ],
    recap: [
      'An assignment names the client, users, use, type of value, effective date, property rights and scope of work.',
      'The client is the party who engages you, not whoever pays the fee.',
      'Never work toward a target value, take a fee tied to the value, or give in to pressure.',
      'A short reply email confirms what you accept, discloses prior work, and states that the evidence decides the value.',
    ],
    words: [
      { term: 'AMC', means: 'Appraisal management company: it passes a lender’s orders to appraisers' },
      { term: 'USPAP', means: 'The Uniform Standards of Professional Appraisal Practice' },
      { term: 'Intended use', means: 'What the client will use the report for, such as a loan decision' },
      { term: 'Effective date', means: 'The day the stated value applies to' },
      { term: 'Scope of work', means: 'The research and inspection needed to reach a credible value' },
      { term: 'Fee simple', means: 'The fullest kind of ownership of real estate' },
    ],
    homework: {
      deed: 'Write an assignment sheet and reply for a pretend order on a home',
      how: '1. Pick a home you know; your own works. 2. On one page, list the seven assignment items: client, intended users, intended use, type of value, effective date, property and rights, scope of work. 3. Add one red flag an order could contain and how you would answer it. 4. Write the reply email in under 120 words. Keep the page in a project folder.',
      link: 'https://www.appraisalfoundation.org',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 're203-10',
    title: 'Inspecting, measuring and rating the property',
    minutes: 14,
    goals: [
      'Say what an appraiser does on a visit, and what an inspection is not',
      'Measure gross living area from a sketch',
      'Read the C1–C6 condition ratings',
    ],
    steps: [
      {
        say: 'You have the order. Now you visit 14 Alder Lane. What you see and measure there goes into every number that follows.',
        board: {
          title: 'Inspecting and Measuring',
          lines: [
            'What an appraiser does on a visit',
            'Measuring living area the standard way',
            'Condition and quality ratings',
            'Safety, and what an inspection is not',
          ],
        },
      },
      { say: 'Arrive on time, show your ID, and be polite and neutral. Never tell the owner what you think the value is. You have not finished the work.' },
      {
        say: 'Here is what you do on the visit. A checklist keeps you from forgetting a room.',
        board: {
          title: 'On the visit',
          lines: [
            'Walk every room you can reach, and the outside',
            'Measure the outside of the house',
            'Photograph front, rear, street, kitchen and baths',
            'Note condition, updates and anything that looks unsafe',
            'Ask the owner what was improved, and when',
          ],
        },
      },
      { say: 'Photos belong to the report. Do not post a home’s photos online or share them with anyone but your client.' },
      { say: 'You are not a home inspector. You note what you see. You do not test the furnace, open walls or climb on the roof, and the report says so.' },
      { say: 'If you see a safety problem, such as a missing stair rail, you note it. The lender decides whether repairs are needed before the loan.' },
      {
        check: {
          ask: 'The owner asks you whether the furnace is safe. What do you say?',
          replies: [
            'It looks fine, no need to test it',
            'I am not a home inspector; a licensed inspector can tell you',
            'I will test it now',
            'I will lower the value if it is old',
          ],
          right: 1,
          why: 'An appraisal is not an inspection. A licensed inspector tests systems; you describe what you can see and measure.',
        },
      },
      { say: 'Now measuring. Living area is measured at the outside of the house, floor by floor. Only finished, heated space above the ground counts.' },
      {
        say: 'This is gross living area, GLA. Many lenders expect the national measuring standard, ANSI Z765. Check the one your client names.',
        board: {
          title: 'Gross living area (GLA)',
          lines: [
            'Measure the outside of each finished floor',
            'Multiply length by width, then add the parts',
            'Count finished, heated space above ground',
            'Leave out garage, porches and basement',
            'A basement is reported on its own line, below grade',
          ],
        },
      },
      {
        check: {
          ask: 'Which of these is counted in gross living area?',
          replies: [
            'A finished basement below ground',
            'An attached two-car garage',
            'A finished second floor',
            'A covered front porch',
          ],
          right: 2,
          why: 'Finished, heated space above ground counts. A basement, a garage and a porch are valued, but not as living area.',
        },
      },
      { say: 'If the county says 1,700 sq ft and you measure 1,560, say so and use your own. At $60 a sq ft, a 140 sq ft slip is $8,400 of value.' },
      {
        lab: {
          title: 'Measuring the model house',
          at: 0,
          intro: 'Come to the demonstration table. A model house stands there with its dimensions marked. Let us measure it as you would on site.',
          steps: [
            { do: 'Read the dimensions', see: 'First floor: 40 ft by 30 ft. Second floor, finished: 30 ft by 20 ft. Attached garage: 22 by 22. Finished basement below ground: 800 sq ft.' },
            {
              do: 'Find the first floor',
              ask: 'What is the first floor’s area?',
              replies: ['140 sq ft', '1,200 sq ft', '1,720 sq ft'],
              right: 1,
              why: '40 × 30 = 1,200 sq ft. Length times width, measured on the outside.',
            },
            {
              do: 'Find the second floor',
              ask: 'What is the second floor’s area?',
              replies: ['600 sq ft', '50 sq ft', '1,200 sq ft'],
              right: 0,
              why: '30 × 20 = 600 sq ft.',
            },
            {
              do: 'Add up the GLA',
              ask: 'What is the gross living area?',
              replies: ['1,800 sq ft', '2,600 sq ft', '2,284 sq ft'],
              right: 0,
              why: '1,200 + 600 = 1,800. The 2,600 wrongly adds the basement. The 2,284 wrongly adds the garage.',
            },
            { do: 'Write down the basement', see: 'Gloria writes “800 sq ft, finished, below grade” on its own line. It adds value, but it is reported apart from GLA.' },
          ],
          record: 'In your own words: what counts as gross living area and what does not.',
          after: 'That is exactly how a measuring sketch becomes a number in a report.',
        },
      },
      {
        say: 'Next, ratings. On residential forms in the U.S., condition runs from C1 to C6 and quality from Q1 to Q6. Lower numbers are better.',
        board: {
          title: 'Condition ratings, roughly',
          lines: [
            'C1: new, never lived in',
            'C2: like new, recently renovated',
            'C3: well kept, little wear',
            'C4: kept up, some minor repairs needed',
            'C5 and C6: obvious to severe deferred repairs',
          ],
        },
      },
      { say: 'Quality is about how well and with what a home was built: custom cabinets and stone counters against builder basics. It is rated apart from condition.' },
      {
        check: {
          ask: 'One home is rated C2 and another C5. Which is in better condition?',
          replies: [
            'C5, because a higher number is better',
            'They are the same',
            'C2, because a lower number is better',
            'Neither; ratings cover only the outside',
          ],
          right: 2,
          why: 'C1 is the best and C6 the worst. A C2 home is like new, and a C5 has clear deferred repairs.',
        },
      },
      {
        solve: {
          title: 'Gross living area from a sketch',
          prompt: 'A house has a first floor of 36 ft by 28 ft and a finished second floor of 28 ft by 24 ft. It also has an attached garage, an open porch and a finished basement of 600 sq ft. What is its gross living area?',
          answer: 1680,
          tolerance: 5,
          unit: 'sq ft',
          accept: ['1,680', '1680 sq ft'],
          hints: [
            'Multiply each floor: 36 × 28 and 28 × 24.',
            'Add the two floors only. Leave out the garage, porch and basement.',
          ],
          solution: '36 × 28 = 1,008. 28 × 24 = 672. 1,008 + 672 = 1,680 sq ft. The garage, porch and basement are not in the GLA.',
          after: 'Good. Report the basement on its own line, and you are done.',
        },
      },
      {
        explain: {
          ask: 'Explain what counts toward gross living area and why the appraiser measures the outside.',
          look: ['finished', 'above', 'basement', 'garage', 'outside'],
          model: 'GLA is finished, heated space above ground, measured on the outside of each floor so everyone gets the same figure. A basement, garage and porch are left out and reported separately.',
        },
      },
      { pause: 'Any questions? Measuring looks easy until you do it on a real house. Ask what worries you.' },
      { say: 'Good. Measure, photograph, note. Next lesson: finding comps and building the grid in a spreadsheet.' },
    ],
    recap: [
      'On a visit you walk, measure, photograph and note condition. You do not test systems, so an appraisal is not an inspection.',
      'Gross living area is finished, heated space above ground, measured on the outside floor by floor.',
      'Garage, porches and basements are valued but not counted in GLA; a basement has its own line.',
      'Condition runs C1 to C6 and quality Q1 to Q6; lower numbers are better.',
    ],
    words: [
      { term: 'GLA', means: 'Gross living area: finished space above ground, measured outside' },
      { term: 'Below grade', means: 'Below ground level, as most of a basement is' },
      { term: 'Deferred maintenance', means: 'Repairs that were put off and now show' },
      { term: 'ANSI Z765', means: 'The national standard for measuring the size of houses' },
      { term: 'Condition rating', means: 'C1 to C6, from new to seriously worn' },
    ],
    homework: {
      deed: 'Measure your home’s living area and photograph it like an appraiser',
      how: '1. With a tape or a phone measuring app, measure the outside of each finished floor of your home or a relative’s. Stay on the ground: no ladders, no roofs. 2. Multiply and add to find the GLA, leaving out the garage, porches and any basement. 3. Compare it with the county or listing figure and note any gap. 4. Photograph the front, rear, street and kitchen. 5. Give the condition a rating, C1 to C6, with one reason.',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 're203-11',
    title: 'Comps research and the adjustment grid in a spreadsheet',
    minutes: 14,
    goals: [
      'Say where comps come from and how to verify a sale',
      'Lay out an adjustment grid in a spreadsheet',
      'Use formulas for adjustments, totals and a median',
    ],
    steps: [
      {
        say: 'Every comp starts as a row of data. Today you learn where it comes from, how to trust it, and how to build the grid in a spreadsheet.',
        board: {
          title: 'Data and the Grid',
          lines: [
            'Where appraisers find sales',
            'Verifying a sale before you trust it',
            'The adjustment grid in a spreadsheet',
            'Formulas that do the arithmetic for you',
          ],
        },
      },
      { say: 'Professionals use the MLS, the multiple listing service, plus the county recorder and assessor, whose records are public.' },
      { say: 'Public sold-home websites help a student, but their data can be wrong or late. Treat every figure as a lead until you check it.' },
      {
        say: 'Verifying means checking a sale against a second source. Here is the list.',
        board: {
          title: 'Verifying a sale',
          lines: [
            'Price and date: match the MLS and the recorded deed',
            'Terms: concessions, financing, a rush sale',
            'Condition at sale: photos and remarks',
            'Days on the market: long or short?',
            'Buyer and seller: related parties?',
          ],
        },
      },
      { say: 'In some states, such as Texas, the price does not appear in public records. There you ask the agent, the MLS, or one of the parties to the sale.' },
      {
        check: {
          ask: 'The MLS shows $330,000, but the recorded deed shows $321,000. What do you do?',
          replies: [
            'Use whichever is higher',
            'Average the two',
            'Find out why; it could be an error or items sold with the house',
            'Use the deed and ignore the MLS',
          ],
          right: 2,
          why: 'A gap is a question. It may be a typing error, a personal-property deal or something else, and you need the true figure before you adjust.',
        },
      },
      {
        lab: {
          title: 'Verifying a sheet',
          at: 2,
          intro: 'Come to the wall of listings. Dev found a sheet that looks perfect. Let us verify it before it goes on a grid.',
          steps: [
            { do: 'Read sheet X', see: 'Sheet X: sold $330,000, closed 2 months ago, 4 days on the market. Remarks: “seller paid $9,000 toward buyer costs; buyer is the seller’s niece.”' },
            {
              do: 'Find the bigger warning',
              ask: 'Which detail could make this sale unusable as a comp?',
              replies: ['The $9,000 seller help', 'The niece as buyer', '4 days on the market'],
              right: 1,
              why: 'A related buyer may mean the sale was not at arm’s length. Seller help can be adjusted for, but a family deal may not be usable.',
            },
            {
              do: 'Suppose it was arm’s length',
              ask: 'How would you treat the $9,000?',
              replies: ['Leave it alone', 'Subtract it from the price, as a concession', 'Add it to the price'],
              right: 1,
              why: 'The seller’s help propped up the price. Taking it out shows what the house sold for without it.',
            },
            { do: 'Read Gloria’s note', see: 'She writes: verified by phone with the listing agent, with the date and name. A verified source is what makes a comp defensible.' },
          ],
          record: 'In your own words: two things you would check about any sale before using it.',
          after: 'Good. Ten minutes of checking can save a whole report.',
        },
      },
      { say: 'MLS data is licensed. Use it for the job and do not pass it around. And a grid never uses a neighborhood’s race or religion. That is illegal.' },
      { say: 'Now the grid. Rows are the features. Columns are the subject and each comp. One cell per adjustment, and a line for the total.' },
      {
        say: 'Here is the layout. Copy it into a blank spreadsheet in Excel or Google Sheets.',
        board: {
          title: 'The grid',
          lines: [
            'Column B: the subject. Columns C, D, E: the comps',
            'Row 3: sale price. Row 4: size in square feet',
            'Rows 5 to 8: size, time, garage, condition adjustments',
            'Row 9: adjusted price = price plus the adjustments',
            'Put each rate in its own cell, not inside a formula',
          ],
        },
      },
      { say: 'Keep each rate in a cell of its own, say F1 for dollars per square foot. Then one change updates the grid, and a reviewer sees your assumptions.' },
      { say: 'The size adjustment is subject minus comp, times the rate. A bigger comp gives a negative number, which subtracts. The sign takes care of itself.' },
      {
        check: {
          ask: 'Subject size is in B4, comp size in C4, the rate in F1. Which formula gives the size adjustment?',
          replies: ['=(B4-C4)*F1', '=(C4-B4)*F1', '=B4*C4*F1', '=C4/F1'],
          right: 0,
          why: 'Subject minus comp, times the rate. A bigger comp gives a negative result, so the adjustment subtracts, as the rule says.',
        },
      },
      {
        solve: {
          title: 'What the formula shows',
          prompt: 'The subject’s size, 1,700, is in B4. The comp’s, 1,640, is in C4. The rate, 60, is in F1. What number does =(B4-C4)*F1 show?',
          answer: 3600,
          tolerance: 5,
          unit: 'dollars',
          accept: ['$3,600', '3600'],
          hints: [
            'First compute B4 minus C4: 1,700 − 1,640.',
            'That is 60 square feet. Multiply by the rate, 60.',
          ],
          solution: '1,700 − 1,640 = 60. 60 × 60 = 3,600. The comp is smaller, so the result is positive: add $3,600.',
          after: 'Right. A smaller comp gives a positive adjustment, as it should.',
        },
      },
      {
        say: 'A few more formulas are all you need for the whole grid.',
        board: {
          title: 'Formulas to know',
          lines: [
            '=(B4-C4)*F1   size adjustment',
            '=SUM(C5:C8)   net adjustment',
            '=SUMPRODUCT(ABS(C5:C8))   gross adjustment',
            '=C3+SUM(C5:C8)   adjusted price',
            '=MEDIAN(C9:E9)   the middle indication',
          ],
        },
      },
      {
        solve: {
          title: 'The middle of three indications',
          prompt: 'Three adjusted prices sit in C9, D9 and E9: $342,420, $344,325 and $342,000. What does =MEDIAN(C9:E9) show?',
          answer: 342420,
          tolerance: 50,
          unit: 'dollars',
          accept: ['$342,420', '342420'],
          hints: [
            'The median is the middle number when they are in order.',
            'Order them: 342,000, 342,420, 344,325. Pick the middle.',
          ],
          solution: 'In order: 342,000, 342,420, 344,325. The middle one is $342,420.',
          after: 'Yes. The median shrugs off one odd comp, which is why appraisers like it as a check.',
        },
      },
      {
        check: {
          ask: 'Why keep the rate in a cell like F1 instead of typing 60 into every formula?',
          replies: [
            'Formulas will not accept typed numbers',
            'One change updates the whole grid, and the assumption is visible',
            'It makes the file smaller',
            'Rates must be hidden from reviewers',
          ],
          right: 1,
          why: 'A rate in its own cell can be changed once and checked by anyone. Typed into formulas, it hides.',
        },
      },
      { say: 'Save every version of the file, and write the source of each figure beside it. Six months later, a reviewer may ask.' },
      {
        note: {
          prompt: 'Write two things you would verify about any sale before putting it on a grid.',
          example: 'The price against a second source, and whether the buyer and seller were related or the seller paid costs.',
        },
      },
      { pause: 'Any questions? If formulas are new, try them in a real spreadsheet tonight. Ask me now what is unclear.' },
    ],
    recap: [
      'Comps come from the MLS and public records; treat each figure as a lead until a second source confirms it.',
      'Verify price, date, terms, condition, days on market and whether the parties were related.',
      'Lay the grid out with the subject and comps in columns, features in rows, and each rate in its own cell.',
      'Formulas do the sums: size adjustment, SUM for net, SUMPRODUCT(ABS()) for gross and MEDIAN for the middle.',
    ],
    words: [
      { term: 'MLS', means: 'Multiple listing service: the shared database of listings and sales' },
      { term: 'Recorder', means: 'The county office where deeds are recorded' },
      { term: 'Verify', means: 'Confirm a fact with a second source' },
      { term: 'Adjustment grid', means: 'A table of the subject and comps with each adjustment' },
      { term: 'Median', means: 'The middle value of a list in order' },
    ],
    homework: {
      deed: 'Build a three-comp adjustment grid in a spreadsheet with formulas',
      how: '1. In Google Sheets or Excel, make columns for a subject and three comps, and rows for price, size, time, garage and condition. 2. Put each rate in its own cell. 3. Write formulas for each adjustment, the net, the gross and the adjusted price. 4. Under each comp, note where you verified its data. 5. Save a copy.',
      link: 'https://docs.google.com/spreadsheets',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 're203-12',
    title: 'Writing it up: reconciliation, reviews and push-back',
    minutes: 14,
    goals: [
      'Write a reconciliation paragraph that a reader can check',
      'Answer a request to reconsider a value with evidence',
      'Tell an appraisal from a CMA, a review and an AVM',
    ],
    steps: [
      {
        say: 'Your value is done. Now you tell it to someone. The report, and what you say when someone pushes back, are where trust is won or lost.',
        board: {
          title: 'Writing It Up',
          lines: [
            'The reconciliation paragraph',
            'When the client asks for a second look',
            'Appraisal, review, CMA and AVM',
            'Holding your ground, politely',
          ],
        },
      },
      { say: 'The heart of the report is the reconciliation: a short paragraph saying which approach you trusted, the range you found, the final value and the date.' },
      {
        say: 'Build it from these parts, in this order.',
        board: {
          title: 'A reconciliation paragraph',
          lines: [
            'The indications: sales, cost, income, each in dollars',
            'Which approach led, and the reason',
            'Which comps you leaned on, and why',
            'The final opinion of value, with the effective date',
            'No hedging: say what the data show',
          ],
        },
      },
      { say: 'Notice it never says “I feel”. It says what the data show. A reader should be able to check every sentence against your grid.' },
      { say: 'Now push-back. The underwriter writes: value $335,000, contract $350,000, and the agent sent three higher sales. Can you reconsider?' },
      { say: 'That is a request for reconsideration of value, an ROV. It is normal and allowed. What matters is how you handle it.' },
      {
        check: {
          ask: 'Which new information could properly change a value in an ROV?',
          replies: [
            'The buyer says he loves the house',
            'A closed, arm’s-length sale you missed, once analyzed and adjusted',
            'The contract price',
            'A neighbor’s house that is under contract',
          ],
          right: 1,
          why: 'Only evidence moves a value: a real, closed sale that fits, adjusted like any comp. Feelings, the contract and pending sales do not.',
        },
      },
      {
        say: 'Here is how you answer an ROV, step by step.',
        board: {
          title: 'Answering a reconsideration',
          lines: [
            'Read each new sale: closed, near, recent, arm’s length',
            'Adjust it like any comp, with your own rates',
            'If it holds up, add it and weigh it',
            'If the value stays, say why in plain words',
            'Change the value for evidence, never for pressure',
          ],
        },
      },
      { say: 'An agent’s comps are often bigger, newer or nicer, so after adjusting, they land near your value. That is not a failure. It is the system working.' },
      {
        solve: {
          title: 'Adjusting the agent’s comp',
          prompt: 'The agent’s comp sold for $360,000 four weeks ago. It has 200 sq ft more than the subject and a pool worth $10,000 that the subject lacks. At $60 a sq ft, what is its adjusted price?',
          answer: 338000,
          tolerance: 50,
          unit: 'dollars',
          accept: ['$338,000', '338000'],
          hints: [
            'The comp is bigger and has a pool, so it is better than the subject. Subtract.',
            'Size: 200 × $60 = $12,000. Pool: $10,000. Subtract both from $360,000.',
          ],
          solution: '200 × 60 = 12,000. 360,000 − 12,000 − 10,000 = $338,000. That is close to the $335,000 value, so the new comp supports it.',
          after: 'There it is. The “higher” sale actually supports the value you reached.',
        },
      },
      { say: 'If a missed sale is real and good, change the value and say why. Both outcomes are honest. Changing it only because someone is upset is not.' },
      { say: 'Keep a written record of every request to change a value. If anyone pressures you, you may report it to your state’s appraiser board.' },
      {
        check: {
          ask: 'The agent calls three times and says the deal will die. Which reply is right?',
          replies: [
            'Raise the value to save the deal',
            'Politely explain that evidence sets the value, and ask for any closed comps in writing',
            'Stop answering any messages',
            'Report the agent to the seller',
          ],
          right: 1,
          why: 'Stay courteous and specific. You welcome evidence in writing, and you do not move for pressure.',
        },
      },
      {
        say: 'Last, know which kind of value opinion you are looking at. Documents wear different names, and people mix them up.',
        board: {
          title: 'Four kinds of value opinion',
          lines: [
            'Appraisal: a licensed appraiser, USPAP, a visit, signed',
            'Review: another appraiser checks a report',
            'CMA or BPO: an agent’s price opinion, not an appraisal',
            'AVM: a computer estimate from data, with no visit',
            'Know which one a document is',
          ],
        },
      },
      { say: 'Online estimates, like a Zestimate, are AVMs. They are quick and fine as a rough start, but they have not seen the roof, the kitchen or the street.' },
      {
        check: {
          ask: 'A website shows a computer estimate of $410,000 for a house. What is it?',
          replies: [
            'An appraisal',
            'An AVM, which no one has inspected',
            'A CMA by an agent',
            'An assessment',
          ],
          right: 1,
          why: 'It is an automated valuation model: statistics on public data, with no visit and no signature.',
        },
      },
      {
        code: {
          title: 'Reconcile 14 Alder Lane',
          kind: 'write',
          prompt: 'Write a reconciliation paragraph for 14 Alder Lane. Sales comparison indicates $342,000, the cost approach $337,000 and the income approach $330,000. The effective date is March 3. Say which approach led and why, and state your final value.',
          starter: 'The house is worth about $340,000.',
          tests: [
            { name: 'Between 70 and 150 words', words: [70, 150] },
            { name: 'Gives all four dollar figures', count: '\\$\\d{3},\\d{3}', min: 4 },
            { name: 'Names the sales comparison approach', uses: 'sales comparison', flags: 'i' },
            { name: 'States the effective date with “as of”', uses: 'as of', flags: 'i' },
            { name: 'Keeps to data, no “I feel”', lacks: '\\bI (feel|think)\\b', flags: 'i' },
          ],
          hints: [
            'Start by listing the three indications with their dollar amounts.',
            'Say which approach you weighted most and why: plentiful, close sales for a house like this.',
            'End with your final opinion of value, “as of March 3”, rounded sensibly.',
          ],
          solution: 'The sales comparison approach indicates $342,000, the cost approach $337,000 and the income approach $330,000. I gave the sales comparison approach the most weight because buyers of homes like this one shop by comparing recent sales, and I found three closed sales within half a mile that needed only small adjustments. The cost approach supports the result but depends on an estimate of depreciation. The income approach carries the least weight because few homes in this area are rented. Based on this evidence, my opinion of the market value of the subject as of March 3 is $340,000.',
          after: 'That paragraph does what a reader needs: the numbers, the reasoning and the date, in a few clear lines.',
        },
      },
      {
        explain: {
          ask: 'Explain how an appraiser should answer an agent who sends higher comps and asks for a bump.',
          look: ['evidence', 'adjust', 'closed', 'pressure', 'change'],
          model: 'I read each new sale, check it was closed and at arm’s length, and adjust it like any comp. If it supports a different value I change it and say why; if not, I explain. I never change a value for pressure.',
        },
      },
      { pause: 'Any questions? This unit ends here, so ask anything about the job before we start your project.' },
      { say: 'You can now take an order, measure a house, build a grid and defend a value. Next you do a whole project, start to finish, on a real home.' },
    ],
    recap: [
      'A reconciliation paragraph gives the indications, the lead approach and why, and the final value with its effective date.',
      'An ROV is answered with evidence: adjust each new sale like any comp, then keep or change the value and say why.',
      'A value changes for evidence and never for pressure; keep a written record of every request.',
      'An appraisal, a review, a CMA or BPO and an AVM are different things; know which one you hold.',
    ],
    words: [
      { term: 'ROV', means: 'Reconsideration of value: a request to look again with new evidence' },
      { term: 'CMA', means: 'Comparative market analysis: an agent’s price opinion, not an appraisal' },
      { term: 'BPO', means: 'Broker price opinion: a price opinion by a broker or agent' },
      { term: 'AVM', means: 'Automated valuation model: a computer estimate with no visit' },
      { term: 'Review appraisal', means: 'A second appraiser’s check of a report' },
    ],
    homework: {
      deed: 'Write a reconciliation paragraph and a polite reply to a pushy request',
      how: '1. Take your own three comps and indications from earlier homework. 2. Write a reconciliation paragraph of 70 to 150 words: the indications, which approach led, why, and the final value as of a date. 3. Imagine an agent writes: “Please bump the value so the deal closes.” Write a reply of three to five sentences that is polite and says evidence sets the value. 4. Save both.',
    },
  },
  // ───────────────────────── 13 ─────────────────────────
  {
    id: 're203-13',
    title: 'Your project: plan a practice valuation',
    minutes: 13,
    goals: [
      'Choose a subject home that makes a good practice project',
      'Write an assignment sheet and a scope for yourself',
      'Plan four sittings and name the weak spots in advance',
    ],
    steps: [
      {
        say: 'For this last unit you do one real project, start to finish: a practice valuation of a home you know. It is yours to keep and to show.',
        board: {
          title: 'Your Project',
          lines: [
            'A practice valuation of one real home',
            'Four lessons: plan, do, check, finish',
            'Choose a subject with enough sales',
            'Write the assignment and the scope',
            'Every lesson ends with real work you keep',
          ],
        },
      },
      { say: 'Be clear what it is. It is practice, not an appraisal, and never used for a loan, a sale or advice to anyone. Only a licensed appraiser does that.' },
      { say: 'Pick the subject: your own home, a relative’s with permission, or a home for sale that you view from the street. Never go on private land uninvited.' },
      {
        say: 'Here is what makes a good subject. A strange house makes a hard project.',
        board: {
          title: 'A good subject',
          lines: [
            'A common type: a house, not a farm or a mansion',
            'At least six closed sales in the last year within a mile',
            'Facts you can learn: size, age, beds, baths, lot',
            'You can see it, or have photos of it',
            'You can stay neutral: no hope of a number',
          ],
        },
      },
      {
        check: {
          ask: 'Which home makes the best practice subject?',
          replies: [
            'A one-of-a-kind castle on a hill',
            'A 1,600 sq ft ranch with many recent sales nearby',
            'A 40-acre ranch with a barn',
            'A house whose facts you cannot learn',
          ],
          right: 1,
          why: 'A common house with plenty of close, recent sales gives you comps and facts to work with. Unusual properties are for experts.',
        },
      },
      { say: 'Write the assignment as a professional would: the purpose, the effective date, the rights valued and the scope. It is your own order to yourself.' },
      {
        say: 'Here is the sheet. Every line is a decision you make before collecting any data.',
        board: {
          title: 'Your assignment sheet',
          lines: [
            'Subject: address, size, age, beds, baths, lot',
            'Purpose: learning; practice valuation only',
            'Effective date: today’s date',
            'Rights valued: fee simple',
            'Scope: three comps, sales comparison plus a cost check',
          ],
        },
      },
      { say: 'Scope keeps you honest and finished: three closed comps, one cost check, one reconciliation. You can always do more later.' },
      { say: 'List your sources before you start: the county assessor for facts, a sold-homes site for sales, a cost guide for costs, and your own tape and camera.' },
      {
        check: {
          ask: 'Why fix the effective date before you collect any sales?',
          replies: [
            'The law requires it for homework',
            'It fixes the day the value is for, so time adjustments have a clear target',
            'It lets you choose the sales afterward',
            'It makes the value higher',
          ],
          right: 1,
          why: 'Every time adjustment brings a sale forward to one date. Without a stated date, you have nowhere to bring it.',
        },
      },
      {
        say: 'Plan the work in four sittings and put them on your calendar as deeds. Small sittings get finished.',
        board: {
          title: 'Your timetable',
          lines: [
            'Sitting 1: plan and assignment sheet (today)',
            'Sitting 2: sales, screening and the grid',
            'Sitting 3: cost check, tests and fixes',
            'Sitting 4: reconcile, one page, résumé lines',
          ],
        },
      },
      { say: 'Name your risks now. Few sales? Widen the search and say so. Unusual features? Note what you could not adjust. Naming weak spots helps.' },
      { say: 'A student of mine, Ana, chose her aunt’s house, a 1,550 sq ft ranch. She found eleven closed sales within a mile. You may find fewer; that is fine.' },
      { say: 'Save everything in one folder: the sheet, links, photos and the grid. You will use all of it in lesson sixteen.' },
      {
        code: {
          title: 'Write your scope paragraph',
          kind: 'write',
          prompt: 'Write the scope paragraph of your plan in your own words. Say it is a practice valuation, give the purpose, the effective date, the rights valued, and what you will do (comps and a cost check).',
          starter: 'I will find out what my house is worth.',
          tests: [
            { name: 'Between 50 and 130 words', words: [50, 130] },
            { name: 'Calls itself a practice valuation', uses: 'practice valuation', flags: 'i' },
            { name: 'Gives an effective date', uses: 'effective date', flags: 'i' },
            { name: 'Names the rights: fee simple', uses: 'fee simple', flags: 'i' },
            { name: 'Mentions the cost check', uses: 'cost', flags: 'i' },
          ],
          hints: [
            'Begin by saying what this is: a practice valuation, not an appraisal.',
            'Give the purpose, the effective date and the rights you value.',
            'Finish with what you will do: three comps, a cost check and a reconciliation.',
          ],
          solution: 'This is a practice valuation of my family’s home, a three-bedroom ranch, and not an appraisal. The purpose is learning, and it will not be used for a loan, a sale or advice to anyone. The effective date is today, May 6. I will value the fee simple rights, meaning full ownership. I will choose three closed sales from the last twelve months within one mile, adjust each to the subject, and check the result with a cost approach. I will then reconcile the two into one value and a range.',
          after: 'That is a clear scope. Anyone reading it knows what you did and what you did not.',
        },
      },
      {
        check: {
          ask: 'Few good sales exist within a mile of your subject. What is the honest thing to do?',
          replies: [
            'Make up a sale to fill the gap',
            'Widen the search and say so in the scope',
            'Use only the highest sale',
            'Skip the project',
          ],
          right: 1,
          why: 'Widening the radius or the months is normal. Writing it down is what keeps it honest.',
        },
      },
      {
        note: {
          prompt: 'Write the subject you chose and two facts about it you still need to find.',
          example: 'My aunt’s ranch. I still need its exact living area and the date its roof was replaced.',
        },
      },
      { pause: 'Any questions about the project? Better to ask now, before you choose a subject that is too hard.' },
      { say: 'Good plan. Next lesson you gather the sales and build the grid, and we follow Ana’s numbers alongside yours.' },
    ],
    recap: [
      'The project is one practice valuation of a real home, never used for a loan, a sale or advice.',
      'A good subject is a common house with at least six close, recent sales and facts you can learn.',
      'The assignment sheet fixes the purpose, effective date, rights and scope before any data is collected.',
      'Plan four sittings and name the weak spots, such as few sales, before you start.',
    ],
    words: [
      { term: 'Practice valuation', means: 'A learning exercise in valuing a home, not an appraisal' },
      { term: 'Assignment sheet', means: 'Your written statement of purpose, date, rights and scope' },
      { term: 'Scope', means: 'How much work you will do to reach a credible value' },
      { term: 'Weak spot', means: 'A known limit in your data or method, named in advance' },
    ],
    homework: {
      deed: 'Write your project plan and assignment sheet',
      how: '1. Pick your subject: your own home, a relative’s with permission, or a house for sale seen from the street. 2. Write the assignment sheet: address, size, age, beds, baths, purpose, effective date, rights, scope. 3. List your three sources and your four sittings. 4. Write the scope paragraph with “practice valuation” in it. 5. Start a project folder and save the page. About 40 minutes.',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 're203-14',
    title: 'Your project: gather, screen and adjust',
    minutes: 14,
    goals: [
      'Collect and screen candidate sales with a written log',
      'Mark every rate as found or assumed',
      'Read a finished grid for range, gross and net adjustments',
    ],
    steps: [
      {
        say: 'This is the working sitting. You gather, screen, adjust and read. Follow your plan, and write down every choice as you go.',
        board: {
          title: 'Do It',
          lines: [
            'Collect candidate sales and screen them',
            'Build the grid in your spreadsheet',
            'Find your rates from pairs and repeat sales',
            'Read the result: range and best comps',
          ],
        },
      },
      { say: 'Step one: collect eight to ten closed sales. For each, record price, date, distance, size, beds, baths, garage and condition from the remarks.' },
      {
        say: 'Step two: screen them with a log, as you did in lesson five.',
        board: {
          title: 'Your screening log',
          lines: [
            'One row per candidate sale',
            'Keep or out',
            'The reason, from the five tests',
            'Aim to keep three to five',
            'Rank the keepers by likeness to the subject',
          ],
        },
      },
      {
        check: {
          ask: 'You have ten sales and want the best three. How do you choose?',
          replies: [
            'Pick the three highest prices',
            'Screen with the five tests, then rank by likeness and fewest adjustments',
            'Pick the three nearest, whatever they are',
            'Take the first three on the site',
          ],
          right: 1,
          why: 'The tests remove the weak ones, and likeness decides among the rest. Price should never be the reason.',
        },
      },
      { say: 'Step three: your rates. Look for pairs and repeat sales in your data. If you find none, use a rate from an agent or this class, and call it assumed.' },
      {
        say: 'Mark each rate so a reader knows how firm it is.',
        board: {
          title: 'Marking your rates',
          lines: [
            '“From pairs”: you found it in the sales',
            '“Assumed”: a placeholder, clearly flagged',
            'Keep each rate in its own cell',
            'Write the source beside it',
          ],
        },
      },
      { say: 'Save a screenshot of each sale’s source page. Your folder should let a stranger redo every number.' },
      {
        say: 'Here is Ana’s first comp. Her subject: 1,550 sq ft, 3 bed, 2 bath, one-car garage.',
        board: {
          title: 'Ana’s first comp',
          lines: [
            'Comp 1: $276,000, 1,600 sq ft, 3 months ago, 2-car',
            'Rates: $55 a sq ft, $5,000 a garage bay, 0.4% a month',
            'Time +$3,312, size −$2,750, garage −$5,000',
            'Adjusted: 276,000 + 3,312 − 2,750 − 5,000 = $271,562',
            'Gross $11,062, net −$4,438',
          ],
        },
      },
      {
        solve: {
          title: 'Adjust Ana’s second comp',
          prompt: 'Ana’s subject has 1,550 sq ft. Her comp 2 sold 2 months ago for $270,000, has 1,510 sq ft and the same garage. Rates: $55 a sq ft and 0.4% a month. What is its adjusted price?',
          answer: 274360,
          tolerance: 50,
          unit: 'dollars',
          accept: ['$274,360', '274360'],
          hints: [
            'Time: 2 × 0.4% = 0.8% of $270,000 = $2,160. It sold earlier in a rising market, so add.',
            'The comp is 40 sq ft smaller than the subject, so add 40 × $55 = $2,200.',
          ],
          solution: 'Time: 270,000 × 0.8% = +2,160. Size: the comp is smaller, so add 40 × 55 = +2,200. 270,000 + 2,160 + 2,200 = $274,360.',
          after: 'Right. Ana’s third comp came to $268,900, so her three indications are $271,562, $274,360 and $268,900.',
        },
      },
      { say: 'Ana’s range is about $5,500 wide, and her first comp sits in the middle. A narrow range is a sign your work is steady.' },
      { say: 'Round sensibly. Adjustments to the nearest $100 or $500 look honest. A figure like $2,347.51 claims a precision that no one has.' },
      {
        lab: {
          title: 'Reading Ana’s grid',
          at: 0,
          intro: 'Come to the demonstration table. Ana’s three comps are laid out as cards. Let us read the grid together.',
          steps: [
            { do: 'Read the totals', see: 'Comp 1: gross $11,062, net −$4,438. Comp 2: gross $4,360, net +$4,360. Comp 3: gross $7,900, net +$2,100.' },
            {
              do: 'Find the smallest changes',
              ask: 'Which comp needed the smallest adjustments?',
              replies: ['Comp 1', 'Comp 2', 'Comp 3'],
              right: 1,
              why: 'Comp 2 has the smallest gross, $4,360. Gross is what shows how much work a comp needed.',
            },
            {
              do: 'Choose the lead comp',
              ask: 'Which comp deserves the most weight?',
              replies: ['Comp 3, the lowest price', 'Comp 1, since it is in the middle', 'Comp 2, with the fewest changes'],
              right: 2,
              why: 'Weight follows how little guessing a comp needed, not its price and not its place in the range.',
            },
            {
              do: 'Handle the big one',
              ask: 'Comp 1 had the biggest gross, $11,062. What should Ana do?',
              replies: ['Drop it from the file', 'Keep it, give it the least weight, and say why', 'Hide the adjustments'],
              right: 1,
              why: 'A weak comp is still evidence. Keep it, weigh it lightly and explain, and the file stays honest.',
            },
            { do: 'See Ana’s notes', see: 'Beside each comp she wrote its gross, its net, its source and the rates used. Anyone can follow her work from the page alone.' },
          ],
          record: 'In your own words: what gross and net each tell you about a comp.',
          after: 'That is how a finished grid is read: by the weight of each comp, not by its price alone.',
        },
      },
      { say: 'Watch the signs. If every comp needs a big upward adjustment, the subject has something your comps lack, or your comps are poor. Look again.' },
      {
        check: {
          ask: 'Every one of your comps needed a large upward adjustment. What does that suggest?',
          replies: [
            'The subject differs in a way you have not captured, or the comps are poor',
            'Nothing at all',
            'The market is perfect',
            'Prices must be falling',
          ],
          right: 0,
          why: 'Adjustments should roughly balance. A one-way pile means a systematic difference, and you should look for it.',
        },
      },
      { say: 'If one comp needs a huge adjustment, ask first whether you picked the wrong comp, not whether you have the wrong rate.' },
      {
        note: {
          prompt: 'Write the steps you will take tonight to build your own grid, in order.',
          example: 'Collect ten sales, screen them, find rates, fill the grid, total net and gross, read the range.',
        },
      },
      { pause: 'Any questions before you work on your own? Your data will be messier than Ana’s, and that is normal.' },
      { say: 'Your turn: do the same on your own subject. The numbers will be yours.' },
      { say: 'In the next lesson we test your work: a cost check, a stress test of your rates and a hunt for errors.' },
    ],
    recap: [
      'Collect eight to ten sales, screen them with a written log, and keep three to five.',
      'Mark every rate “from pairs” or “assumed”, keep it in its own cell and write its source.',
      'Total each comp’s net and gross; give the most weight to the comp with the fewest changes.',
      'A one-way pile of big adjustments means a systematic difference: look for it before you finish.',
    ],
    words: [
      { term: 'Screening log', means: 'Your written keep-or-out reasons for each sale' },
      { term: 'Assumed rate', means: 'A placeholder rate, clearly flagged as not found in the data' },
      { term: 'Lead comp', means: 'The comp given the most weight' },
      { term: 'False precision', means: 'Showing more exactness than the data can support' },
    ],
    homework: {
      deed: 'Collect and screen your sales, then build your adjustment grid',
      how: '1. Collect eight to ten closed sales near your subject, with price, date, size, beds, baths and garage. Save a screenshot of each source. 2. Write your screening log: keep or out, with a reason. 3. Build the grid in a spreadsheet with each rate in its own cell, marked “from pairs” or “assumed”. 4. Compute net, gross and the adjusted price for three keepers. 5. Note which comp should lead and why. About 45 minutes.',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 're203-15',
    title: 'Your project: check, stress-test and improve',
    minutes: 14,
    goals: [
      'Cross-check a value with a cost approach',
      'Test how much a change in a rate moves the value',
      'Find and fix errors, and list the limits of your work',
    ],
    steps: [
      {
        say: 'A good first draft is not yet a good valuation. Today you test yours: a second method, a stress test and a hunt for your own mistakes.',
        board: {
          title: 'Check and Improve',
          lines: [
            'A cost approach as a second opinion',
            'What if your rates are wrong? Sensitivity',
            'The five checks and an error hunt',
            'Asking a real person to read it',
          ],
        },
      },
      {
        say: 'Start with a second opinion. Run a cost approach on your subject, using the method from lesson seven.',
        board: {
          title: 'Cost check on your subject',
          lines: [
            'Land: vacant-lot sales or the assessor’s land figure',
            'Cost new: cost per sq ft × area, plus the garage',
            'Depreciation: effective age ÷ economic life',
            'Add the site improvements and the land',
            'Compare with your sales-comparison value',
          ],
        },
      },
      { say: 'The two methods rarely match exactly. A gap of a few percent is normal. A gap of 20% means something is off in one of them, and you must find it.' },
      {
        check: {
          ask: 'Your sales comparison says $272,000 and your cost approach says $255,000. What is the first step?',
          replies: [
            'Average them without comment',
            'Look for the cause in each: land, cost per foot, depreciation, comps',
            'Throw out the cost approach',
            'Raise the cost estimate until it matches',
          ],
          right: 1,
          why: 'A gap is a clue. The cause is usually one soft number, often the depreciation or the land.',
        },
      },
      {
        say: 'Now stress-test the grid. Change one rate at a time and see what moves.',
        board: {
          title: 'Sensitivity: how fragile is it?',
          lines: [
            'Change one rate and watch the adjusted price',
            'Size $55 → $65 on a 50 sq ft gap: only $500',
            'Time 0.4% → 0.6% over 3 months on $276,000: about $1,650',
            'Big changes in value mean a fragile result',
            'Report a range, not a false exact number',
          ],
        },
      },
      { say: 'If a small change in a rate swings the value a lot, your value is fragile. If large changes barely move it, you can lean on it.' },
      {
        solve: {
          title: 'How much a rate moves a comp',
          prompt: 'A comp has 100 sq ft more than the subject. You used $55 a sq ft, but the market may be nearer $65. How much would that change the comp’s adjusted price?',
          answer: 1000,
          tolerance: 5,
          unit: 'dollars',
          accept: ['$1,000', '1000'],
          hints: [
            'The rate changes by $65 − $55 = $10 a square foot.',
            'Multiply that $10 by the 100 sq ft difference.',
          ],
          solution: '65 − 55 = 10 dollars a sq ft. 10 × 100 = $1,000. On a $270,000 comp that is under 0.4%.',
          after: 'Small. That is the kind of result that says the value is steady.',
        },
      },
      {
        check: {
          ask: 'You change a rate a lot and the value barely moves. What does that tell you?',
          replies: [
            'The value is fairly steady',
            'The grid is broken',
            'Rates never matter',
            'The comps must be wrong',
          ],
          right: 0,
          why: 'If big changes in a rate hardly move the answer, the answer does not depend much on that rate. You can lean on it.',
        },
      },
      { say: 'Now your error hunt. Re-add every column. Check every sign, the dates and the concessions. Check the range. Then read it aloud as if to a stranger.' },
      {
        say: 'Do it in this order every time. The order matters, because early errors spread.',
        board: {
          title: 'Error hunt, in order',
          lines: [
            'Add every column twice, once by hand',
            'Signs: better comp subtract, worse comp add',
            'Terms: concessions out, time brought to your date',
            'Facts: sizes and dates against the source page',
            'Range: your final value sits inside the adjusted comps',
          ],
        },
      },
      {
        lab: {
          title: 'Reviewing a friend’s file',
          at: 1,
          intro: 'Come to the closing table. Ana swapped files with Dev, and his has problems. Read it as a reviewer would.',
          steps: [
            { do: 'Read Dev’s comp 2', see: 'Dev’s subject: 1,700 sq ft. His comp 2 has 1,500 sq ft and sold $300,000 five months ago. He adds $12,000 for size at $60 and nothing for time. His source for every fact is “the website”.' },
            {
              do: 'Check the size adjustment',
              ask: 'Is his size adjustment in the right direction?',
              replies: ['Yes: the comp is smaller, so add', 'No: it should be subtracted', 'No: size is never adjusted'],
              right: 0,
              why: 'The comp has 200 sq ft less than the subject, so it is worse and we add: 200 × $60 = $12,000. Dev got that one right.',
            },
            {
              do: 'Find the missing adjustment',
              ask: 'Prices rose 0.4% a month. What time adjustment is missing on $300,000 over 5 months?',
              replies: ['$1,200', '$6,000', '$12,000'],
              right: 1,
              why: '5 × 0.4% = 2%. 2% of $300,000 = $6,000, added because the comp sold earlier in a rising market.',
            },
            {
              do: 'Fix the source',
              ask: 'What should replace “the website” as his source?',
              replies: [
                'The county record or MLS, with the date and a saved screenshot',
                'Nothing: a website is enough',
                'A friend’s memory',
              ],
              right: 0,
              why: 'A named, dated, saved source lets anyone verify the fact. “The website” cannot be checked.',
            },
            { do: 'See the fixed comp', see: 'Dev’s corrected comp 2: $300,000 + $12,000 + $6,000 = $318,000. Gloria says a reviewer who finds errors is doing you a favor. Say thank you.' },
          ],
          record: 'In your own words: two errors that checking would catch in your own file.',
          after: 'Two mistakes found by reading with a checklist. Do the same to your own file tonight.',
        },
      },
      { say: 'Get a real reader. A friend, a licensed agent or an appraiser might read your page for ten minutes. Ask what is unclear and what they would check.' },
      { say: 'Ask only about your practice file, and thank them. You are learning, not asking anyone to put a value on a house for a real use.' },
      {
        check: {
          ask: 'Which is the best question to ask a licensed agent who reads your practice page?',
          replies: [
            'What is the exact value of this house, for a sale?',
            'Where would you check my work first, and what is unclear?',
            'Can you sign this so I can use it for a loan?',
            'Will you tell me what the neighbors paid?',
          ],
          right: 1,
          why: 'A good reader finds your weak spots. The other questions ask for a real-world use or private information that a practice file cannot give.',
        },
      },
      { say: 'Write a short list of limits: what you could not verify, adjust or inspect. Real reports have a section for assumptions and limiting conditions.' },
      { say: 'Then fix, and run the checks again from the top. A fix in one cell can break another. Keep your first draft too; it shows what you improved.' },
      {
        explain: {
          ask: 'Explain what sensitivity means in valuation, and why a range is more honest than one number.',
          look: ['change', 'rate', 'range', 'steady', 'honest'],
          model: 'Sensitivity is how much the value moves when I change a rate. If it moves little, the result is steady. A range shows that every input is a judgment, so it is more honest than a single exact figure.',
        },
      },
      { pause: 'Any questions? Next time you finish the project, so tell me now what still feels unsettled.' },
      { say: 'Fix what you found, flag what you could not fix, and note what you could not adjust. In lesson sixteen you finish and show it.' },
    ],
    recap: [
      'A cost approach is a second opinion; a gap of a few percent is normal and a large gap means a soft input somewhere.',
      'Sensitivity tests change one rate at a time to see how fragile the value is.',
      'Run the error hunt in order: math, signs, terms, facts, range.',
      'Ask a real reader about your practice file, list your limits, and fix and recheck.',
    ],
    words: [
      { term: 'Sensitivity', means: 'How much the value moves when one input changes' },
      { term: 'Cross-check', means: 'Testing a result with a second method' },
      { term: 'Limiting conditions', means: 'The stated limits of what the work covers' },
      { term: 'Peer review', means: 'Another person reading your work to find faults' },
    ],
    homework: {
      deed: 'Run a cost check, test your rates and fix the errors in your grid',
      how: '1. Run a cost approach on your subject with sourced figures. 2. Compare it with your sales-comparison value and note the gap in percent. 3. Change your two biggest rates and record how far the value moves. 4. Run the five-check error hunt, fix what you find, and note each fix. 5. Write three lines of limits. Optionally ask a friend or an agent to read it for ten minutes. About 45 minutes.',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 're203-16',
    title: 'Your project: finish, show it and name it',
    minutes: 14,
    goals: [
      'Finish a one-page practice report with a value and range',
      'Name the project honestly on a résumé, in a portfolio and in an interview',
      'Say how appraisers are licensed and where to learn next',
    ],
    steps: [
      {
        say: 'You have a checked grid and a cost cross-check. Now you finish it, make it presentable, and learn how to talk about it truthfully.',
        board: {
          title: 'Finish and Show',
          lines: [
            'Reconcile and state your value and range',
            'The one-page practice report',
            'Résumé, portfolio and interview',
            'Where to go next',
          ],
        },
      },
      { say: 'Reconcile. Say which approach led, give your range, and state one value, rounded sensibly, usually to the nearest thousand dollars for a home.' },
      {
        say: 'Then put it on one page. A stranger should follow it without you in the room.',
        board: {
          title: 'The one-page report',
          lines: [
            'Top: subject, date, “practice valuation, not an appraisal”',
            'Middle: the grid and the cost check',
            'The reconciliation paragraph with the final value and range',
            'Bottom: assumptions, limits and sources',
            'One page, readable at a glance',
          ],
        },
      },
      { say: 'Keep the disclaimer on the page. It protects you and anyone who reads it. Never let a practice page pass for a real appraisal.' },
      {
        check: {
          ask: 'A friend wants to attach your practice page to a loan application. What do you say?',
          replies: [
            'Fine, it is accurate',
            'No: it is a practice valuation, and only a licensed appraiser can provide one for a loan',
            'Yes, if you add your signature',
            'Yes, but raise the value first',
          ],
          right: 1,
          why: 'A loan needs a licensed appraiser’s report. Your page is practice, and it must never be used as anything else.',
        },
      },
      { say: 'Now how to name it. On a résumé, one honest bullet beats a vague claim. Say what you did, the method, the numbers and the result.' },
      {
        say: 'Build each bullet from the same parts.',
        board: {
          title: 'A strong résumé bullet',
          lines: [
            'Start with a verb: valued, screened, adjusted, reconciled',
            'Name the method and the number of comps',
            'Give a number or a result',
            'Say “practice valuation” where it is true',
            'Never claim a license you do not hold',
          ],
        },
      },
      { say: 'For example: “Completed a practice valuation of a 1,550 sq ft home: screened ten sales, adjusted three, cross-checked by cost.” True and specific.' },
      {
        check: {
          ask: 'Which résumé line about your project is honest and strong?',
          replies: [
            'Licensed appraiser with a record of valuations',
            'Appraised homes for lenders',
            'Practice valuation of a home: screened 10 sales, adjusted 3, cross-checked by cost',
            'Expert in real estate pricing',
          ],
          right: 2,
          why: 'It says what you did, how, and how much, and it is true. The others claim a license, a job or an expertise you do not have.',
        },
      },
      { say: 'In a portfolio, show the page, the grid and a note on what you learned. In an interview, tell a story: question, data, surprise, answer.' },
      {
        say: 'Practice the story until it takes thirty seconds.',
        board: {
          title: 'Telling it in an interview',
          lines: [
            'Question: what was the home worth, and how sure were you?',
            'Method: screened sales, adjusted, cross-checked',
            'Surprise: one thing the data taught you',
            'Result: your range, and what you would do better',
            'Thirty seconds is enough',
          ],
        },
      },
      { say: 'To appraise for pay in the U.S. you need a state license: coursework, supervised trainee experience and an exam. Your state’s board lists the rules.' },
      { say: 'Other doors: brokerage in RE 204, where pricing a listing uses all you learned, or investment analysis in RE 301, where income is the whole game.' },
      {
        code: {
          title: 'Write your résumé bullets',
          kind: 'write',
          prompt: 'Write three résumé bullets about your practice valuation, each its own paragraph. Start each with a verb, include numbers, use the words “practice valuation” at least once, and claim no license.',
          starter: 'Appraiser. Good with houses.',
          tests: [
            { name: 'Three bullets, each its own paragraph', paragraphs: [3, 3] },
            { name: 'Between 40 and 110 words', words: [40, 110] },
            { name: 'Says “practice valuation”', uses: 'practice valuation', flags: 'i' },
            { name: 'Includes numbers', count: '\\d', min: 2 },
            { name: 'Claims no license', lacks: '\\b(licensed|certified)\\b', flags: 'i' },
          ],
          hints: [
            'Put a blank line between the bullets so each is its own paragraph.',
            'Start each with a verb such as Completed, Built or Reconciled, and add a number like “10 sales” or “1,550 sq ft”.',
            'Leave out “licensed” and “certified”: you are describing practice work.',
          ],
          solution: 'Completed a practice valuation of a 1,550 sq ft home, screening ten recent sales and adjusting three to the subject.\n\nBuilt a spreadsheet grid with formulas for size, time and garage adjustments, and tested how rate changes moved the value.\n\nReconciled sales comparison and cost approach into one value with a range, and wrote a one-page report with sources and limits.',
          after: 'Three honest, specific lines. Any hiring manager can tell what you did, and none of it is a stretch.',
        },
      },
      {
        check: {
          ask: 'An interviewer asks, “How sure were you of your value?” Which answer is best?',
          replies: [
            'I was completely certain',
            'About $272,000, comps within 2% of each other, and here is what could move it',
            'I have no idea',
            'It is not possible to be sure',
          ],
          right: 1,
          why: 'A good answer gives the number, the evidence for it and the honest limits. False certainty and shrugging both sound weak.',
        },
      },
      {
        note: {
          prompt: 'Tell your project as a thirty-second story: the question, the data, the surprise, the answer.',
          example: 'I asked what my aunt’s house was worth. I screened ten sales, found a pattern, and learned that time adjustments mattered most.',
        },
      },
      { pause: 'Any last questions? Ask about the project, the work, or what to learn next.' },
      { say: 'That finishes the class. You can value a home three ways, work a real job, and show a project that is truly yours. Well done.' },
    ],
    recap: [
      'Finish with a reconciliation, one rounded value and a range, on one page with the disclaimer, assumptions and sources.',
      'A practice page must never be used for a loan, a sale or advice; only a licensed appraiser provides those.',
      'Name the project honestly: a verb, the method, the numbers, and “practice valuation”; claim no license.',
      'In the U.S., appraisers are state-licensed through coursework, supervised experience and an exam; RE 204 and RE 301 are the next steps.',
    ],
    words: [
      { term: 'Portfolio', means: 'A set of your work that you can show to others' },
      { term: 'Disclaimer', means: 'A line stating what a document is not' },
      { term: 'Trainee appraiser', means: 'A person learning under a licensed appraiser’s supervision' },
      { term: 'Appraiser board', means: 'The state body that licenses appraisers' },
    ],
    homework: {
      deed: 'Finish your one-page practice report and write your résumé bullets',
      how: '1. Reconcile your approaches into one rounded value with a range. 2. Lay out one page: subject, date, “practice valuation, not an appraisal”, the grid, the cost check, the reconciliation, limits and sources. 3. Write three résumé bullets with numbers and no license claim. 4. Practice the thirty-second story aloud once and record it on your phone. 5. Save everything in your project folder. About 45 minutes.',
      link: 'https://www.appraisalfoundation.org',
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
  {
    ask: 'Which candidate sale should be dropped when valuing a 3-bed ranch?',
    replies: [
      'A similar house closed 3 weeks ago, 0.4 miles away',
      'A similar house that is under contract but not yet closed',
      'A similar house closed 2 months ago, 0.3 miles away and a little larger',
      'A similar house closed 5 months ago, 0.6 miles away and a little smaller',
    ],
    right: 1,
    why: 'A contract is not a sale, and it can still fall through. A comp must be closed. The other three are closed, near and similar enough to adjust.',
  },
  {
    ask: 'A comp sold 6 months ago for $300,000. The market has fallen 1% a month since. What is its price after the time adjustment?',
    replies: ['$318,000', '$306,000', '$282,000', '$294,000'],
    right: 2,
    why: 'Six months at 1% is 6% of $300,000, or $18,000. The market has fallen, so subtract: $282,000.',
  },
  {
    ask: 'Subject size is in B2 (1,700), a comp’s size is in C2 (1,780), and the rate per square foot is in F1. Which formula gives the comp’s size adjustment?',
    replies: ['=(B2-C2)*F1', '=(C2-B2)*F1', '=B2*C2*F1', '=C2/F1'],
    right: 0,
    why: 'Subject minus comp, times the rate. The comp is bigger, so the answer is negative, and it subtracts. The reverse gives the wrong sign.',
  },
  {
    ask: 'The cost new of the improvements is $320,000, their effective age is 10 years, economic life 50 years, and the land is $90,000. What is the cost-approach value?',
    replies: ['$410,000', '$256,000', '$282,000', '$346,000'],
    right: 3,
    why: '10 ÷ 50 = 20%, and 20% of $320,000 is $64,000. So $320,000 − $64,000 = $256,000. Add the land, $90,000: $346,000.',
  },
  {
    ask: 'Replacing a worn-out roof costs $9,000 and adds $12,000 of value. How is that wear treated?',
    replies: [
      'Not curable, since it costs a lot',
      'Curable: it costs less than the value it adds',
      'Ignored, since roofs do not depreciate',
      'Curable only if the owner is selling',
    ],
    right: 1,
    why: 'The test is cost against the value added. A $9,000 cure that adds $12,000 pays for itself, so the wear is curable.',
  },
  {
    ask: 'Which of these is NOT counted in gross living area?',
    replies: [
      'A finished second floor',
      'The finished first floor',
      'A finished basement below ground',
      'A heated bedroom wing on the first floor',
    ],
    right: 2,
    why: 'GLA is finished, heated space above ground. A basement below grade is valued and reported, but on its own line.',
  },
  {
    ask: 'An order says the buyer needs a value of at least $400,000 or the loan fails. What should the appraiser do?',
    replies: [
      'Decline to work toward it; report what the evidence supports, or turn down the job',
      'Aim for $400,000 and report it',
      'Ask the buyer to confirm the number',
      'Report $400,000 and add a note',
    ],
    right: 0,
    why: 'An appraiser may not take a job with a predetermined value. The evidence sets the value, and anything else is pressure.',
  },
  {
    ask: 'An agent asks for reconsideration of a $335,000 value, sending three higher sales. What should drive any change in the value?',
    replies: [
      'The contract price',
      'The fact that the deal may fail',
      'The agent’s persistence',
      'Closed, arm’s-length sales that hold up after adjustment',
    ],
    right: 3,
    why: 'Only evidence moves a value. If the new sales are closed, fit and survive adjustment, they count. Pressure and the contract do not.',
  },
  {
    ask: 'Adjusted comps are $334,000, $337,000 and $339,000. A draft puts the final value at $348,000. What is the best next step?',
    replies: [
      'Leave it; a higher value is safer',
      'Find the error: the final value should sit inside the range of the adjusted comps',
      'Average it with a higher listing',
      'Round it up to $350,000',
    ],
    right: 1,
    why: 'The range check: the final opinion should fall among the adjusted comps. A figure outside them means something is wrong.',
  },
  {
    ask: 'Which résumé line about a practice valuation project is honest and strong?',
    replies: [
      'Licensed appraiser with a record of valuations',
      'Appraised homes for lenders',
      'Practice valuation of a home: screened 10 sales, adjusted 3, cross-checked by cost',
      'Expert in real estate pricing',
    ],
    right: 2,
    why: 'It says what was done, how and how much, and it is true. The others claim a license, a job or an expertise the student does not have.',
  },
];
