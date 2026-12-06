// CM 201 — Construction Estimating. Professor Remy Thibodeaux, the Site, in the
// Builders’ Yard at Keystone. Four lessons and the final test; the shape is
// written at the top of ./index.js.
//
// Every price in these lessons is an EXAMPLE number, chosen to make the
// arithmetic clear. Real prices come from supplier quotes, a company’s own
// records and cost books, and they change.

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 'cm201-1',
    title: 'The quantity takeoff: counting what the plans show',
    minutes: 14,
    goals: [
      'Take off a slab, a footing and a wall of studs from plan dimensions',
      'Convert between feet, inches and cubic yards without slipping',
      'Add a waste allowance and round to what you actually order',
    ],
    steps: [
      {
        say: 'Welcome to Estimating. Bid too high and you lose the job. Bid too low and you win it, then lose money. Both start with the same first step.',
        board: {
          title: 'The Quantity Takeoff',
          lines: [
            'Takeoff: measure and count what the plans show',
            'No prices yet, only quantities',
            'Units: EA, LF, SF, CY',
            'Waste, then round to what you can order',
          ],
        },
      },
      { say: 'An estimate is a price made before the work. A takeoff lists its quantities: how much concrete, how many studs. Wrong quantities mean wrong prices.' },
      {
        say: 'Every quantity is one of four kinds. Write the unit on every line you ever take off.',
        board: {
          title: 'Four kinds of quantity',
          lines: [
            'EA (each): doors, windows, fixtures',
            'LF (linear feet): footings, pipe, trim',
            'SF (square feet): drywall, slab area, roofing',
            'CY (cubic yards): concrete, excavation',
            '1 CY = 3 ft x 3 ft x 3 ft = 27 cubic feet',
          ],
        },
      },
      { say: 'Plans give thickness in inches and lengths in feet. Divide inches by 12 first. Mixing the two is the classic way to be off by a factor of twelve.' },
      {
        say: 'Here is a slab. Copy every step, and notice the units on each line.',
        board: {
          title: 'Slab: 30 ft x 40 ft x 4 in thick',
          lines: [
            'Area = 30 x 40 = 1,200 SF',
            'Thickness = 4 ÷ 12 = 0.333 ft',
            'Volume = 1,200 x 0.333 = 400 cubic feet',
            '400 ÷ 27 = 14.8 CY',
            'Add 5% waste: 14.8 x 1.05 = 15.6 CY to order',
          ],
        },
      },
      {
        check: {
          ask: 'A continuous footing runs 100 feet. It is 2 feet wide and 1 foot deep. How much concrete, before waste?',
          replies: ['200 CY', '7.4 CY', '14.8 CY', '74 CY'],
          right: 1,
          why: 'Volume = 100 x 2 x 1 = 200 cubic feet. Divide by 27: 7.4 CY. The answer of 200 forgot to convert cubic feet to cubic yards.',
        },
      },
      { say: 'Waste is real: concrete spills, forms bulge, the ground is never flat. A few percent is common for concrete; lumber and drywall run higher, near ten.' },
      {
        say: 'Now counting. Studs are counted from the length of the wall and the spacing. Use the fence-post rule: count the spaces first, then add one.',
        board: {
          title: 'Studs in a 24 ft wall, 16 in on center',
          lines: [
            'Spaces = 24 x 12 ÷ 16 = 18',
            'Studs = spaces + 1 = 19',
            'Then add: extra studs at corners and at openings',
            'Then add waste: a few boards are always bad',
          ],
        },
      },
      { say: 'Eighteen spaces need nineteen studs, like eighteen gaps need nineteen fence posts. Being off by one is the most common counting error in a takeoff.' },
      {
        say: 'Do it the same way every time, so you can find your own mistakes.',
        board: {
          title: 'Takeoff habits',
          lines: [
            'Same order every time: trade by trade, left to right',
            'Mark each item on a copy of the plans as you count it',
            'A unit on every line: item, quantity, unit',
            'Check dimensions against the scale on the sheet',
            'Never trust your memory: write it down',
          ],
        },
      },
      { say: 'Keep a takeoff sheet with columns: item, description, quantity, unit. Another estimator should be able to pick it up and follow every number.' },
      { pause: 'Questions so far? Units and the plus-one rule trip people up more than anything else in this class, so ask now.' },
      { say: 'Many estimators skip deducting small openings, since the cutouts are mostly waste anyway. Your company’s rule decides. Pick one and stay consistent.' },
      {
        check: {
          ask: 'On a plan drawn at ¼ inch = 1 foot, a wall measures 6 inches. How long is it in real life?',
          replies: ['1.5 feet', '6 feet', '24 feet', '12 feet'],
          right: 2,
          why: 'Each ¼ inch is one foot, so there are 4 feet per inch of plan. 6 inches x 4 = 24 feet. Reading it as 6 feet ignores the scale entirely.',
        },
      },
      { say: 'Lumber has a quirk. It is sold by nominal size, but priced by the board foot. Come to the materials bench, and let Amos show you what that means.' },
      {
        lab: {
          title: 'Board feet at the materials bench',
          at: 2,
          intro: 'Come to the materials bench. Amos has a stack of lumber and a price sheet. A board foot is 1 inch thick by 12 inches by 12 inches.',
          steps: [
            {
              do: 'Pick up a 2x4x8 and read its tag',
              see: 'The tag says 2x4x8. The board measures 1½ by 3½ inches, but lumber is priced by the nominal 2 by 4. The formula: board feet = thickness (in) x width (in) x length (ft) ÷ 12.',
            },
            {
              do: 'Work out the board feet in a 2x4x8',
              ask: 'Thickness 2, width 4, length 8. How many board feet?',
              replies: ['64', '5.33', '2.67'],
              right: 1,
              why: '2 x 4 x 8 = 64, then ÷ 12 = 5.33 board feet. The raw 64 forgot to divide by 12.',
            },
            {
              do: 'Pick up a 2x10x16 floor joist',
              ask: 'How many board feet in a 2x10x16?',
              replies: ['26.7', '320', '13.3'],
              right: 0,
              why: '2 x 10 x 16 = 320, ÷ 12 = 26.7 board feet. Longer, wider boards add up fast.',
            },
            {
              do: 'Price it from the sheet: $600 per thousand board feet',
              ask: 'About what does one 2x10x16 cost?',
              replies: ['$160', '$16', '$1.60'],
              right: 1,
              why: '26.7 board feet x $600 ÷ 1,000 = $16.00. Prices are quoted per thousand board feet, so divide by 1,000.',
            },
          ],
          record: 'In your own words: what a board foot is, and why a 2x4 is not 2 inches by 4.',
          after: 'Board feet are how the lumberyard prices. Now the estimator can translate any frame into a price.',
        },
      },
      {
        solve: {
          title: 'A garage slab',
          prompt: 'A garage slab is 24 ft by 24 ft and 5 inches thick. Add 5% waste. How many cubic yards of concrete do you order?',
          answer: 9.33,
          tolerance: 0.05,
          unit: 'cubic yards',
          hints: [
            'Area = 24 x 24 = 576 SF. Thickness = 5 ÷ 12 ft.',
            '576 x (5 ÷ 12) = 240 cubic feet. Divide by 27, then multiply by 1.05.',
          ],
          solution: 'Area = 576 SF. Volume = 576 x 5/12 = 240 cubic feet. 240 ÷ 27 = 8.89 CY. Add 5% waste: 8.89 x 1.05 = 9.33 CY. A supplier would round the order, perhaps to 9.5 yards.',
          after: 'About 9.3 yards. Suppliers sell by the quarter or half yard, so you would call it in as 9½ and not 9.',
        },
      },
      {
        solve: {
          title: 'Drywall for a room',
          prompt: 'A room is 14 ft by 12 ft with 8 ft walls. Hang the walls only, using 4x8 sheets (32 SF each) and 10% waste. Ignore openings. How many sheets do you order, rounded up to whole sheets?',
          answer: 15,
          unit: 'sheets',
          hints: [
            'Perimeter = 2 x (14 + 12) = 52 LF. Wall area = 52 x 8 = 416 SF.',
            '416 x 1.10 = 457.6 SF. Divide by 32, then round up to whole sheets.',
          ],
          solution: 'Perimeter 52 LF x 8 ft = 416 SF. Add 10% waste: 457.6 SF. 457.6 ÷ 32 = 14.3 sheets, which rounds up to 15, because you cannot order a third of a sheet.',
          after: 'Fifteen. Always round up on materials. A short order stops the crew.',
        },
      },
      {
        note: {
          prompt: 'In your own words: why we take off quantities before pricing, and what the plus-one rule is for.',
          example: 'Prices on wrong quantities are wrong. Studs are spaces plus one, like fence posts. I write a unit on every line and check my scale.',
        },
      },
    ],
    recap: [
      'A takeoff is quantities only: each, linear feet, square feet and cubic yards. Write a unit on every line.',
      'Convert inches to feet by dividing by 12. Divide cubic feet by 27 for cubic yards.',
      'Studs are spaces plus one. Add corners, openings and waste, and round up to what you can order.',
      'Lumber is priced by the board foot: thickness x width x length ÷ 12, using nominal inches and length in feet.',
    ],
    words: [
      { term: 'takeoff', means: 'measuring and counting the quantities of material a set of plans shows' },
      { term: 'unit of measure', means: 'what a quantity is counted in: EA, LF, SF or CY' },
      { term: 'cubic yard (CY)', means: '27 cubic feet; the unit concrete is bought in' },
      { term: 'waste factor', means: 'extra added to a quantity for spills, cuts and bad pieces' },
      { term: 'board foot', means: 'a volume of wood 1 inch thick, 12 inches wide and 12 inches long' },
      { term: 'on center', means: 'the spacing of framing measured from the middle of one member to the next' },
    ],
    homework: {
      deed: 'Take off a real room: paint area and flooring in square feet',
      how: 'Measure a room at home with a tape: length, width, ceiling height, and each door and window. Write the floor area in SF, the wall area in SF, and the wall area with the openings subtracted. Then work out how many 4x8 drywall sheets it would take with 10% waste. Put a unit on every line.',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 'cm201-2',
    title: 'Pricing labor, material and equipment',
    minutes: 14,
    goals: [
      'Price material with waste, delivery and tax',
      'Turn a production rate and a wage into a labor cost',
      'Pick the cheapest way to rent a piece of equipment',
    ],
    steps: [
      {
        say: 'You have quantities. Now you put dollars on them. Every direct cost falls into one of three bins. Today we price all three.',
        board: {
          title: 'Three Direct Costs',
          lines: [
            'Material: quantity x unit price (+ waste, delivery, tax)',
            'Labor: hours x loaded hourly rate',
            'Equipment: rented or owned, by the day',
            'A subcontractor’s price holds all three (next lesson)',
          ],
        },
      },
      { say: 'Start with material. Get a unit price from a supplier’s quote or a cost book such as RSMeans. Quotes expire and prices move, so write the date down.' },
      {
        say: 'Material is quantity times unit price. Then come the extras that people forget.',
        board: {
          title: 'Material cost',
          lines: [
            'Quantity with waste, rounded up',
            'x unit price',
            '+ delivery charge, if it is not in the price',
            '+ sales tax (states differ: check yours)',
            '20 sheets at $14.50 = $290; 6% tax: $307.40',
          ],
        },
      },
      { say: 'Labor starts with productivity: how much work a person or a crew does in an hour. Divide the quantity by the production rate and you have labor hours.' },
      {
        say: 'A worker is not paid only the wage. Taxes, insurance and benefits come on top. The wage plus those costs is the loaded rate.',
        board: {
          title: 'Labor cost',
          lines: [
            'Hours = quantity ÷ production rate',
            'Loaded rate = wage x (1 + burden)',
            'Wage $30, burden 40%: 30 x 1.40 = $42 an hour',
            '3,000 SF at 150 SF per hour = 20 hours',
            '20 hours x $42 = $840',
          ],
        },
      },
      { say: 'Burden varies by trade, state and the company’s insurance record. Real numbers come from payroll. Here we use round ones.' },
      { say: 'Keep your own records. What a job really cost, hour by hour, is the best production data you will ever get. Cost books are a start, not the end.' },
      {
        check: {
          ask: 'A crew sets 120 SF of siding per labor-hour. How many labor-hours for 2,400 SF?',
          replies: ['0.05', '20', '288,000', '2,520'],
          right: 1,
          why: 'Hours = quantity ÷ production rate = 2,400 ÷ 120 = 20. The 288,000 trap is multiplying instead of dividing: more output per hour means fewer hours.',
        },
      },
      { say: 'Production rates are the soft spot of every estimate. Cost books assume average conditions. Cold, rain and hurry slow a crew. Estimators adjust.' },
      { say: 'Equipment is owned, at an hourly cost, or rented by the day, week or month. Add fuel, an operator and hauling: getting it there is mobilization.' },
      {
        say: 'With rentals, price every block that covers the time and pick the cheapest. A week often costs well under five days.',
        board: {
          title: 'Choosing the rental',
          lines: [
            'Excavator: $400 a day, $1,200 a week',
            'Needed for 4 working days',
            '4 days x $400 = $1,600',
            '1 week = $1,200: cheaper, even though it runs longer',
            'Add operator, fuel, delivery and pickup',
          ],
        },
      },
      {
        check: {
          ask: 'A scaffold rents at $90 a day, $300 a week or $800 a month. You need it for 10 calendar days. What is the cheapest way?',
          replies: ['$900, ten daily rentals', 'One week plus three days: $570', 'One month: $800', 'Two weekly rentals: $600'],
          right: 1,
          why: 'A week is $300 and three extra days are $270, for $570. Ten daily rentals cost $900, a month is $800, and two weeks, $600, pay for days you do not need.',
        },
      },
      { pause: 'Questions about loaded rates and rentals? The next problem puts them together, so now is the time.' },
      { say: 'Estimators roll labor, material and equipment into one unit price, like dollars per SF of drywall. A unit price is a small estimate.' },
      {
        say: 'Here is a unit price built up from its three parts. The labor line is hours per SF, the flip of SF per hour. All prices are examples.',
        board: {
          title: 'Unit price: hanging drywall, per SF (example)',
          lines: [
            'Material (board, screws): $0.55 per SF',
            'Labor: 0.007 hr x $42 = $0.29 per SF',
            'Equipment (lift, tools): $0.03 per SF',
            'Unit price = 0.55 + 0.29 + 0.03 = $0.87 per SF',
            '4,000 SF x $0.87 = $3,480',
          ],
        },
      },
      {
        lab: {
          title: 'Timing a crew at the frame',
          at: 1,
          intro: 'Come to the house frame. Amos and Renata are framing a wall. Grab a stopwatch and we will measure a production rate for real.',
          steps: [
            {
              do: 'Time the crew framing one wall',
              see: 'The wall is 12 feet long and 8 feet high. Two carpenters, Amos and Renata, build the whole frame, plates and studs, in 1 hour 30 minutes.',
            },
            {
              do: 'Work out the labor hours',
              ask: 'Two people worked 1.5 hours. How many labor-hours is that?',
              replies: ['1.5', '3', '0.75'],
              right: 1,
              why: 'Labor hours count people times time: 2 people x 1.5 hours = 3 labor-hours. A crew-hour is a different thing, so always say which one.',
            },
            {
              do: 'Turn it into a production rate',
              ask: 'The wall is 12 x 8 = 96 SF. How many SF per labor-hour?',
              replies: ['32', '64', '288'],
              right: 0,
              why: '96 SF ÷ 3 labor-hours = 32 SF per labor-hour. That is your rate for wall framing, in this crew and these conditions.',
            },
            {
              do: 'Predict a longer wall',
              ask: 'A 60-foot wall, 8 feet high, at the same rate. How many labor-hours?',
              replies: ['15', '5', '30'],
              right: 0,
              why: '60 x 8 = 480 SF. 480 ÷ 32 = 15 labor-hours. At a loaded $42 an hour that is $630.',
            },
          ],
          record: 'In your own words: how to turn a stopwatch reading into a production rate for an estimate.',
          after: 'That is how production rates are born: watch real work, count people and time, and divide.',
        },
      },
      {
        solve: {
          title: 'Labor for a floor deck',
          prompt: 'A crew lays 1,800 SF of floor sheathing at 90 SF per labor-hour. The wage is $28 an hour and the burden is 35%. What is the labor cost?',
          answer: 756,
          unit: 'dollars',
          hints: [
            'Hours = 1,800 ÷ 90. Loaded rate = 28 x 1.35.',
            '20 hours x $37.80 an hour.',
          ],
          solution: 'Hours = 1,800 ÷ 90 = 20. Loaded rate = $28 x 1.35 = $37.80. Cost = 20 x $37.80 = $756.',
          after: '$756 in labor. It is the loaded rate, not the wage, that goes into the estimate.',
        },
      },
      {
        solve: {
          title: 'Plywood with waste and tax',
          prompt: 'The takeoff needs 40 sheets of plywood. Add 8% waste and round up to whole sheets. Each sheet costs $38, and sales tax is 7%. What is the total cost?',
          answer: 1789.04,
          tolerance: 1,
          unit: 'dollars',
          hints: [
            '40 x 1.08 = 43.2 sheets. Round up to 44.',
            '44 x $38 = $1,672. Then multiply by 1.07.',
          ],
          solution: '40 x 1.08 = 43.2, so buy 44 sheets. 44 x $38 = $1,672. Tax at 7%: $1,672 x 1.07 = $1,789.04. Tax rules differ by state, so check which materials yours taxes.',
          after: '$1,789. Round up the sheets before pricing, because the supplier will not sell 43.2.',
        },
      },
      {
        explain: {
          ask: 'Explain why an estimate uses a loaded labor rate and not just the wage.',
          look: ['burden', 'taxes', 'insurance', 'benefits', 'wage'],
          model: 'The wage is only part of what an employee costs. Payroll taxes, insurance and benefits add to it. The loaded rate is the wage plus that burden, and it is the true cost of an hour.',
        },
      },
    ],
    recap: [
      'Material cost is quantity with waste, rounded up, times unit price, plus delivery and sales tax where it applies.',
      'Labor hours are quantity divided by the production rate. Cost is hours times the loaded rate: wage plus burden.',
      'Rented equipment: price day, week and month blocks, choose the cheapest that covers the time, and add operator, fuel and hauling.',
      'A unit price rolls labor, material and equipment into one dollar figure per unit, and production rates come from measured work.',
    ],
    words: [
      { term: 'unit price', means: 'the cost of one unit of work in place, such as dollars per SF' },
      { term: 'production rate', means: 'how much work is done per labor-hour or crew-hour' },
      { term: 'labor-hour', means: 'one person working one hour' },
      { term: 'burden', means: 'taxes, insurance and benefits added on top of a wage' },
      { term: 'loaded rate', means: 'the wage plus the burden: the true hourly cost of labor' },
      { term: 'mobilization', means: 'bringing equipment and people to the site, and taking them away' },
    ],
    homework: {
      deed: 'Price one real material list and one real hour of labor',
      how: 'Pick a small project at home, like painting a room or building a shelf. Write the materials with quantities and add 10% waste. Look up unit prices at a hardware store’s website, and total them with local sales tax. Then estimate the hours, multiply by a $30 wage with 35% burden, and write one sentence on which guess is least sure.',
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 'cm201-3',
    title: 'Subcontractor quotes, overhead and profit',
    minutes: 14,
    goals: [
      'Level competing subcontractor quotes so the low one is really the low one',
      'Tell job overhead from home office overhead',
      'Work out a price from a margin, and say why markup and margin differ',
    ],
    steps: [
      {
        say: 'A general contractor often self-performs little. Specialty subs do most of the work. So a big part of the estimate is other people’s quotes.',
        board: {
          title: 'Subs, Overhead, Profit',
          lines: [
            'Subcontractors: most of the price on many jobs',
            'Leveling: compare quotes on equal scope',
            'Overhead: job and home office',
            'Markup vs margin',
          ],
        },
      },
      { say: 'Quotes come in different forms and scopes. The lowest number may just be the one that leaves the most out. Comparing them fairly is leveling.' },
      {
        say: 'To level, write down the scope every bidder must cover, and price whatever a quote leaves out.',
        board: {
          title: 'Leveling quotes',
          lines: [
            'Read each quote’s inclusions and exclusions',
            'List the full scope that has to be covered',
            'Add the price of anything a quote leaves out',
            'Compare the adjusted totals, never the headlines',
            'Check allowances, alternates, taxes and bonds',
          ],
        },
      },
      { say: 'Three electrical quotes. A is $48,000 but excludes fixtures, about $4,000. B is $51,500, complete. C is $46,000 but excludes trenching, $7,500.' },
      {
        say: 'Put them on one footing. Add what each one left out.',
        board: {
          title: 'Leveled electrical quotes',
          lines: [
            'A: 48,000 + 4,000 fixtures = $52,000',
            'B: $51,500, complete',
            'C: 46,000 + 7,500 trenching = $53,500',
            'The low bid on paper was C. Leveled, it is B.',
          ],
        },
      },
      {
        check: {
          ask: 'Plumbing: A bids $30,000 including permits. B bids $27,500 but excludes a $1,800 permit and $2,200 of excavation. Who is lower after leveling?',
          replies: ['B, at $27,500', 'A, at $30,000', 'B, at $29,300', 'They tie at $31,500'],
          right: 1,
          why: 'B leveled is 27,500 + 1,800 + 2,200 = $31,500. A stays at $30,000, so A is lower by $1,500. The headline number is not the price.',
        },
      },
      { say: 'Other traps: a quote on old plans, one that expired, one that ignores an addendum. And a sub who has failed before is not cheap at any price.' },
      { say: 'Now overhead. These are costs that belong to no single material. They split in two, and an estimate has to carry both.' },
      {
        say: 'Job overhead is what the project itself consumes. Home office overhead is what the company costs to keep open.',
        board: {
          title: 'Two kinds of overhead',
          lines: [
            'Job overhead (general conditions): the super, trailer,',
            '  temporary power, dumpsters, cleanup, job insurance',
            'Home office overhead: rent, office staff, accounting,',
            '  software, the company trucks',
            'Job overhead is priced for this job; home office is spread',
          ],
        },
      },
      { say: 'Job overhead grows with the job’s length: a super costs so much a month. Home office overhead is usually spread as a percentage of every job.' },
      { say: 'Contingency is money for risks you can see but not price: rising costs, a takeoff slip. It is sized to the risk. Incomplete plans call for more.' },
      { say: 'Profit is not what is left over. It is put in the number on purpose: the reward for the risk and the money tied up. No profit means borrowed time.' },
      {
        say: 'A percentage can be added on top of cost, or taken from the price. They sound alike, and they are different.',
        board: {
          title: 'Markup vs margin',
          lines: [
            'Markup: % added to cost.  Price = cost x (1 + markup)',
            'Margin: % of the price kept.  Price = cost ÷ (1 − margin)',
            'Cost $900,000, 10% markup: price $990,000',
            'Cost $900,000, 10% margin: price $1,000,000',
            '10% markup is only a 9.09% margin',
          ],
        },
      },
      { pause: 'Questions? Markup versus margin is the one that costs real money when it is confused, so ask until it is clear.' },
      {
        check: {
          ask: 'A job costs $80,000. You want a 20% margin. What price do you charge?',
          replies: ['$96,000', '$100,000', '$120,000', '$104,000'],
          right: 1,
          why: 'Margin is a share of the price: 80,000 ÷ (1 − 0.20) = $100,000. A 20% markup would give $96,000, which is only a 16.7% margin.',
        },
      },
      {
        lab: {
          title: 'Leveling roofing quotes',
          at: 0,
          intro: 'Come to the demonstration table. Renata has three roofing quotes spread out. Bid day is three weeks off, but we need the real low number now.',
          steps: [
            {
              do: 'Read quote A',
              see: 'A bids $18,400. It includes tear-off, disposal of the old roofing, new flashing and the shingles. It lists nothing as excluded.',
            },
            {
              do: 'Read quote B, and add what it leaves out',
              ask: 'B bids $16,900 but excludes disposal ($1,100) and flashing ($650). What is B, leveled?',
              replies: ['$16,900', '$18,650', '$17,550'],
              right: 1,
              why: '16,900 + 1,100 + 650 = $18,650. B looked $1,500 cheaper than A, and is really $250 more.',
            },
            {
              do: 'Read quote C',
              ask: 'C bids $17,500 and covers everything A does. Which is the low quote now?',
              replies: ['A', 'B', 'C'],
              right: 2,
              why: 'A is $18,400, B leveled is $18,650, and C is $17,500 with the same scope. C is lowest.',
            },
            {
              do: 'Check the fine print on C',
              ask: 'C’s quote is good for 10 days, and bid day is three weeks away. What do you do?',
              replies: ['Ask C to extend it in writing, or carry a risk allowance', 'Use it as is; a quote is a quote', 'Drop roofing from the bid'],
              right: 0,
              why: 'An expired quote is a number nobody has to honor. Ask for an extension in writing, or add money for the risk that the price rises.',
            },
          ],
          record: 'In your own words: three things you would check on a subcontractor quote before using its price.',
          after: 'Scope, expiration, and a fair comparison. That is the job of leveling, and it is where bids are won or lost.',
        },
      },
      {
        solve: {
          title: 'Leveling drywall quotes',
          prompt: 'Drywall quotes: A is $62,000 but excludes taping and finishing ($9,500). B is $70,000, complete. C is $64,200 but excludes corner bead ($1,300). What is the lowest leveled quote?',
          answer: 65500,
          unit: 'dollars',
          hints: [
            'A leveled = 62,000 + 9,500 = $71,500. B stays at $70,000.',
            'C leveled = 64,200 + 1,300. Compare all three.',
          ],
          solution: 'A: 62,000 + 9,500 = $71,500. B: $70,000. C: 64,200 + 1,300 = $65,500. C is lowest. A looked cheaper than B on paper and was not.',
          after: 'C at $65,500. It was neither the lowest nor the highest on the headline. The leveled numbers tell the story.',
        },
      },
      {
        solve: {
          title: 'Price from a margin',
          prompt: 'The total cost of a job is $1,200,000. You want a gross margin of 8% of the price. What price do you bid, to the nearest dollar?',
          answer: 1304348,
          tolerance: 50,
          unit: 'dollars',
          hints: [
            'Margin is a share of the price, so price = cost ÷ (1 − 0.08).',
            '1,200,000 ÷ 0.92.',
          ],
          solution: 'Price = 1,200,000 ÷ (1 − 0.08) = 1,200,000 ÷ 0.92 = $1,304,348. Check: 8% of that is $104,348, and 1,304,348 − 104,348 = 1,200,000. An 8% markup would give only $1,296,000.',
          after: 'About $1.304 million. Margin takes slightly more than markup for the same percentage.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what leveling means, and the difference between markup and margin.',
          example: 'Leveling is adding what each quote leaves out so they cover the same scope. Markup is a percent of cost; margin is a percent of price, so the same percent gives a smaller profit as markup.',
        },
      },
    ],
    recap: [
      'Level subcontractor quotes: list the full scope, price what each quote leaves out, and compare the adjusted totals.',
      'Check a quote’s expiration, addenda, taxes and bond, and the sub’s record, not only its number.',
      'Job overhead (general conditions) is priced for the job; home office overhead is spread across all jobs. Contingency covers foreseeable risk.',
      'Markup is a percent of cost; margin is a percent of price. A 10% markup is only a 9.09% margin.',
    ],
    words: [
      { term: 'leveling', means: 'adjusting competing quotes so they cover the same scope before comparing' },
      { term: 'scope', means: 'exactly what work a quote or contract covers' },
      { term: 'general conditions', means: 'job overhead: the super, trailer, power, cleanup and other costs of running the site' },
      { term: 'home office overhead', means: 'the company’s own running costs, spread over its jobs' },
      { term: 'contingency', means: 'money held in the price for risks you can foresee but not price' },
      { term: 'markup', means: 'a percent added to cost to reach a price' },
      { term: 'margin', means: 'the share of the price that is kept as profit' },
    ],
    homework: {
      deed: 'Level two real quotes for a household job',
      how: 'Get two or three written quotes for something real: a haircut package, a repair, moving help, a phone plan. Make a table of what each one includes and excludes. Add the price of anything a quote leaves out, and decide which is the best deal. Then work out the markup and margin of one price versus its cost if you know it.',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 'cm201-4',
    title: 'Bid day: assembling and checking the number',
    minutes: 14,
    goals: [
      'Assemble a bid from direct cost through overhead, contingency and profit',
      'Run the checks that catch a wrong number before it goes out',
      'Say what bid forms, addenda and bid bonds are for',
    ],
    steps: [
      {
        say: 'Bid day is when every piece of the estimate becomes one number, and that number has an exact deadline. This is where the class comes together.',
        board: {
          title: 'Bid Day',
          lines: [
            'The stack: direct cost up to the bid price',
            'Check the number before it leaves the room',
            'Addenda, bid forms and bonds',
            'The last hour, and what to learn after',
          ],
        },
      },
      { say: 'Public work often has a hard deadline. A bid that arrives a minute late is typically returned unopened. Nobody cares how good it was.' },
      { say: 'Start at the bottom. Add the self-performed labor, material and equipment, and each subcontractor’s leveled price. That total is the direct cost.' },
      {
        say: 'Then the extras stack on top, in the order your company sets. Each one lands on a different base.',
        board: {
          title: 'The stack',
          lines: [
            'Direct cost: labor, material, equipment, subs',
            '+ General conditions (job overhead)',
            '+ Contingency, a % of the running total',
            '+ Home office overhead, a % of the running total',
            '+ Profit, a % of the running total = bid price',
          ],
        },
      },
      { say: 'The order matters because each percent lands on a bigger number than the one before. Your company’s rule is the rule. Use it the same way every time.' },
      {
        say: 'Here is the whole stack with example numbers. Copy it. We will do a new one together in a minute.',
        board: {
          title: 'A worked bid',
          lines: [
            'Direct cost                          $1,000,000',
            '+ General conditions $80,000   = $1,080,000',
            '+ 3% contingency $32,400        = $1,112,400',
            '+ 5% home office $55,620        = $1,168,020',
            '+ 6% profit $70,081                = $1,238,101',
          ],
        },
      },
      { say: 'Now the check. Before a number goes out, ask whether it is reasonable. Divide by the building’s area and compare with your last similar jobs.' },
      {
        check: {
          ask: 'An 8,000 SF building bids at $154 per SF. Your last three similar jobs came in at $138, $142 and $146 per SF. What should you do first?',
          replies: ['Submit it; higher is safer', 'Find out what is different: scope, a sub’s number, a mistake', 'Cut the profit until it matches', 'Add 10% to be safe'],
          right: 1,
          why: 'A number far from your history is a question, not an answer. Maybe the job really is harder. Maybe a sub is counted twice. Find out before you change anything.',
        },
      },
      {
        say: 'A few checks catch most errors. Do all of them, every time.',
        board: {
          title: 'Check the number',
          lines: [
            'Cost per SF against your last similar jobs',
            'Each trade as a % of the total: any outliers?',
            'Re-add every sum; have a second person check',
            'Every addendum read and priced',
            'Units: SF vs LF vs EA; feet vs inches',
          ],
        },
      },
      { say: 'Addenda are changes to the plans or specs issued during bidding. Each is acknowledged on the bid form, and priced. Missing one can cost the job.' },
      { say: 'The bid form asks for a lump sum or unit prices. Public jobs often add a bid bond, often 5 percent of the bid: a promise you will sign if you win.' },
      { say: 'In the last hour, subs phone in their best prices. The estimator takes them, levels them and updates the sheet. The final number is made at the table.' },
      { say: 'Never change the bid number without recalculating the stack. A price scribbled on the form that no sheet supports loses money quietly.' },
      {
        check: {
          ask: 'Two minutes before the deadline a plumbing sub phones in a price $22,000 lower than the one on your sheet. What do you do before using it?',
          replies: ['Use it; lower is always better', 'Average it with the old price', 'Confirm its scope matches the leveled scope, and get it in writing', 'Wait for the next call'],
          right: 2,
          why: 'A big last-minute drop may mean the sub dropped scope or missed an addendum. Check it against what you leveled, and get it in writing, before it goes into the bid.',
        },
      },
      { pause: 'Questions on the order or the checks? In a minute we run bid day for real, so ask what feels uncertain.' },
      {
        lab: {
          title: 'Bid day at the table',
          at: 0,
          intro: 'Come to the demonstration table. Renata has the bid sheet and a clock. We have forty minutes, and this is how a real bid day feels.',
          steps: [
            {
              do: 'Add up the sheet and divide by the area',
              ask: 'The total, over the building’s 8,500 SF, is $97 per SF. Your last similar jobs ran from $103 to $108. What is your first move?',
              replies: ['Relax; you will win it', 'Hunt for a missing trade or quantity', 'Raise the profit'],
              right: 1,
              why: 'A number well under your history usually means something is missing, not that you found a bargain. Look for a trade or a quantity left out.',
            },
            {
              do: 'Go down the trades line by line',
              see: 'The roofing line reads $0. The roofing sub’s quote was filed under a different job. Renata digs it out: $42,300. The price per SF moves up to about $102. Closer, and Renata keeps checking.',
            },
            {
              do: 'Read Addendum 2',
              ask: 'Addendum 2 moves an entry door and adds eight outlets. Which numbers may change?',
              replies: ['Electrical, and whoever hangs doors', 'Roofing only', 'None; addenda only change paperwork'],
              right: 0,
              why: 'An addendum changes the work, and so the price. Ask each affected sub to confirm, and write the addendum’s number on the bid form.',
            },
            {
              do: 'Check the envelope',
              see: 'Renata runs down the list: every blank on the form filled, both addenda acknowledged, the bid bond attached, the sum matching the sheet. The clock reads four minutes to deadline.',
            },
          ],
          record: 'In your own words: the checks you would run in the last hour before a bid is due.',
          after: 'Missing trade, addendum, form, bond. A bid is as much about not slipping as it is about the arithmetic.',
        },
      },
      {
        solve: {
          title: 'Assemble the bid',
          prompt: 'Direct cost (subs included) is $2,000,000. General conditions are $160,000. Then add 2% contingency, then 4% home office overhead, then 5% profit, each on the running total. What is the bid price, to the nearest dollar?',
          answer: 2405894,
          tolerance: 100,
          unit: 'dollars',
          hints: [
            '2,000,000 + 160,000 = 2,160,000. Then x 1.02, x 1.04 and x 1.05.',
            '2,160,000 x 1.02 = 2,203,200. Then x 1.04 = 2,291,328.',
          ],
          solution: '2,000,000 + 160,000 = 2,160,000. Contingency 2%: 2,203,200. Overhead 4%: 2,291,328. Profit 5%: 2,405,894.4, so about $2,405,894.',
          after: 'About $2.406 million. Notice how much of it was never a material or a wage. That is why the stack matters.',
        },
      },
      {
        note: {
          prompt: 'In your own words: write a checklist of five things to verify before submitting a bid.',
          example: 'Cost per SF against history; every trade has a price; all addenda acknowledged; math re-added by a second person; form complete and bond attached.',
        },
      },
      { say: 'Win or lose, learn from it. Log every bid and its result, and compare your number to the winner’s. Your old estimates are your best teacher.' },
    ],
    recap: [
      'The bid stack: direct cost, then general conditions, contingency, home office overhead and profit, each applied in your company’s order.',
      'Check the number three ways: cost per SF against history, each trade as a share of the total, and a second person re-adding.',
      'Read and price every addendum, acknowledge it on the form, and fill every blank. Late or incomplete bids can be thrown out.',
      'Last-minute sub prices need the same leveling as the rest. Never change the bid without recalculating the stack.',
    ],
    words: [
      { term: 'direct cost', means: 'the labor, material, equipment and subcontract costs of the work itself' },
      { term: 'bid', means: 'a price offered to do a job, due by a set deadline' },
      { term: 'addendum', means: 'a change to the plans or specs issued while bids are being prepared' },
      { term: 'bid bond', means: 'a guarantee from a surety that the bidder will sign the contract if it wins' },
      { term: 'lump sum', means: 'one total price for the whole scope of work' },
      { term: 'cost per SF', means: 'total cost divided by building area: a quick reasonableness check' },
    ],
    homework: {
      deed: 'Build a mini bid for a household project with a full stack',
      how: 'Pick a small project, such as painting a room or building a raised garden bed. List direct costs: material with tax, your hours at a loaded rate, any tool rental. Add 10% job overhead, 5% contingency and a profit you would want, in that order. Then compare the final price with what you could buy it for ready-made or hired, and write down what the comparison taught you.',
    },
  },
  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'cm201-5',
    title: 'Harder takeoffs: L-shapes, footings and roofs',
    minutes: 13,
    goals: [
      'Break an odd shape into simple pieces and add them up',
      'Take off a footing along the centerline of the wall',
      'Turn a roof’s pitch into its true surface area and squares',
    ],
    steps: [
      {
        say: 'In unit one you took off boxes. Real buildings are not boxes. Today the same skills meet L-shapes, footings under walls and sloped roofs.',
        board: {
          title: 'Practice: harder takeoffs',
          lines: [
            'Odd shape: cut it into rectangles, add or subtract',
            'Footing: length along the wall’s centerline',
            'Roof: footprint x slope factor',
            'Always: unit on every line, waste, then round up',
          ],
        },
      },
      { say: 'The trick for any odd shape is to stop seeing the shape. See rectangles. Find the area of each, then add the pieces or subtract the holes.' },
      {
        say: 'Here is an L-shaped slab. Copy it, and watch that every piece keeps its unit.',
        board: {
          title: 'L-shaped slab, 4 in thick',
          lines: [
            'Main body: 40 x 30 = 1,200 SF',
            'Wing: 20 x 15 = 300 SF',
            'Total = 1,500 SF',
            '1,500 x (4 ÷ 12) = 500 cubic feet = 18.5 CY',
            'Add 5% waste: 19.4 CY to order',
          ],
        },
      },
      {
        check: {
          ask: 'A slab is a 50 ft by 20 ft rectangle with a 10 ft by 10 ft corner cut out. What is its area?',
          replies: ['900 SF', '1,100 SF', '1,000 SF', '800 SF'],
          right: 0,
          why: 'The rectangle is 1,000 SF. The hole is 100 SF. Subtract it: 900 SF. Adding the hole instead gives 1,100, a mistake worth watching for.',
        },
      },
      { say: 'Footings run under the walls. The concrete sits under the middle of the wall, so you measure along the centerline, not the outside edge.' },
      {
        say: 'Say the outside of a house measures 36 ft by 24 ft, with 8-inch walls. The centerline is half a wall thickness inside on every side.',
        board: {
          title: 'Footing along the centerline',
          lines: [
            'Centerline sides: 36 − 0.67 = 35.33 and 24 − 0.67 = 23.33',
            'Length = 2 x (35.33 + 23.33) = 117.3 LF',
            'Footing 24 in wide x 12 in deep = 2 SF of cross-section',
            '117.3 x 2 = 234.7 cubic feet = 8.7 CY',
          ],
        },
      },
      { say: 'Using the outside perimeter of 120 feet would give 8.9 yards. The difference is small, but over a big building it adds up. Pick the right measure.' },
      {
        check: {
          ask: 'A rectangular footing follows the center of the walls. Compared with the outside perimeter, the centerline length is:',
          replies: ['Longer', 'Shorter', 'Always identical', 'Twice as long'],
          right: 1,
          why: 'The centerline sits inside the outside face, so it is shorter. Each corner trims about one wall thickness off the perimeter.',
        },
      },
      { say: 'Now roofs. A roof is bigger than the floor under it, because it slopes. Pitch is written as rise over 12 inches of run, like 6 in 12.' },
      {
        say: 'Roof area is the footprint, including overhangs, times a slope factor. The factor comes from the Pythagorean rule, and cost books print it in a table.',
        board: {
          title: 'Slope factor',
          lines: [
            'Factor = √(rise² + 12²) ÷ 12',
            '4 in 12: 1.054     6 in 12: 1.118',
            '8 in 12: 1.202     12 in 12: 1.414',
            'Roof area = footprint (with overhang) x factor',
            '100 SF of roof = 1 square. Shingles by the square.',
          ],
        },
      },
      { say: 'A steeper roof means more material and more labor, because it is harder to work on. Pitch changes the price, so read it off the elevation sheet.' },
      {
        check: {
          ask: 'A flat footprint is 1,000 SF and the roof pitch is 12 in 12. About how many SF of roof surface is there?',
          replies: ['1,000 SF', '1,207 SF', '1,414 SF', '2,000 SF'],
          right: 2,
          why: 'A 12 in 12 roof has a slope factor of 1.414. 1,000 x 1.414 = 1,414 SF. Using the footprint alone leaves out the whole slope.',
        },
      },
      { say: 'Whatever the shape, the order never changes: break it down, measure each piece, add or subtract, apply the factor, add waste, round up.' },
      { pause: 'Questions on shapes, centerlines or slope factors? Those are the three places I see the most mistakes, so ask now.' },
      { say: 'Roofing is ordered by the square, and shingles come in bundles. Many architectural shingles run three bundles to the square. Check the label.' },
      { say: 'Now come to the house frame, where Renata has the roof framing in view. She will have you read pitch and find the slope factor yourself.' },
      {
        lab: {
          title: 'Reading a roof’s pitch at the frame',
          at: 1,
          intro: 'Come to the house frame. Renata has a rafter set up with a level and a ruler. We will read the pitch, then turn it into roof area.',
          steps: [
            {
              do: 'Level the rafter and measure 12 inches of run',
              see: 'Renata holds a 12-inch level horizontal and measures straight up from its end to the rafter. The ruler reads 8 inches. The pitch is 8 in 12.',
            },
            {
              do: 'Find the slope factor for 8 in 12',
              ask: 'The factor is √(8² + 12²) ÷ 12. Which is closest?',
              replies: ['1.054', '1.202', '1.414'],
              right: 1,
              why: '√(64 + 144) = √208 = 14.42. Divided by 12, that is 1.202. The 1.054 is for a shallower 4 in 12 roof.',
            },
            {
              do: 'Apply it to a 1,000 SF footprint',
              ask: 'About how many SF of roof surface?',
              replies: ['1,000 SF', '1,202 SF', '1,600 SF'],
              right: 1,
              why: '1,000 x 1.202 = 1,202 SF. That is a bit over 12 squares before waste.',
            },
            {
              do: 'Add 10% waste for hips, valleys and cut-offs',
              ask: 'How many squares do you order, rounded up?',
              replies: ['12', '14', '13'],
              right: 1,
              why: '1,202 x 1.10 = 1,322 SF, which is 13.2 squares. You cannot buy 0.2 of a square, so round up to 14. Stopping at 13 leaves the roof short.',
            },
          ],
          record: 'In your own words: why a roof has more area than the floor under it.',
          after: 'Good. Pitch, footprint, factor, waste, round up. Every roof takeoff runs in that order.',
        },
      },
      {
        solve: {
          title: 'An L-shaped patio slab',
          prompt: 'A slab is a 36 ft x 24 ft body plus a 12 ft x 10 ft wing, all 4 inches thick. Add 5% waste. How many cubic yards do you order?',
          answer: 12.76,
          tolerance: 0.05,
          unit: 'cubic yards',
          hints: [
            'Area = 36 x 24 + 12 x 10 = 864 + 120 = 984 SF.',
            '984 x (4 ÷ 12) = 328 cubic feet. Divide by 27 = 12.15 CY, then x 1.05.',
          ],
          solution: 'Area = 864 + 120 = 984 SF. Volume = 984 x 4/12 = 328 cubic feet. 328 ÷ 27 = 12.15 CY. With 5% waste: 12.76 CY. A supplier would likely take 13 yards.',
          after: 'About 12.8 yards. Notice the order is a half yard or so above the raw figure. Always round up.',
        },
      },
      {
        solve: {
          title: 'Squares of shingles',
          prompt: 'A roof is 6 in 12 (slope factor 1.118). The footprint with overhangs is 40 ft x 28 ft. Allow 10% waste. How many squares do you order, rounded up to a whole square?',
          answer: 14,
          unit: 'squares',
          hints: [
            'Footprint = 40 x 28 = 1,120 SF. Multiply by 1.118 for the roof surface.',
            '1,120 x 1.118 = 1,252 SF. Add 10%, then divide by 100.',
          ],
          solution: '1,120 SF x 1.118 = 1,252 SF. Add 10% waste: 1,377 SF. Divide by 100 SF per square: 13.8 squares. Round up to 14.',
          after: 'Fourteen squares, about 42 bundles. You would write both quantities on the order.',
        },
      },
      {
        note: {
          prompt: 'In your own words: how you turn a strange shape, a footing, or a sloped roof into numbers you can trust.',
          example: 'Cut the shape into rectangles. Measure footings along the center of the wall. Multiply roof footprint by the slope factor, add waste, round up.',
        },
      },
    ],
    recap: [
      'Break an odd shape into rectangles: add the pieces, subtract the holes, and keep a unit on every line.',
      'A footing is measured along the wall’s centerline, which is a little shorter than the outside perimeter.',
      'Roof area is the footprint with overhangs times the slope factor. A 6 in 12 roof is 1.118, an 8 in 12 is 1.202.',
      'Shingles are bought by the square (100 SF). Add waste, then round up to what you can order.',
    ],
    words: [
      { term: 'centerline', means: 'the line down the middle of a wall or footing, used to measure its length' },
      { term: 'pitch', means: 'a roof’s slope, written as inches of rise per 12 inches of run' },
      { term: 'slope factor', means: 'the number that turns a roof’s footprint into its true surface area' },
      { term: 'square', means: 'roofing’s unit: 100 square feet' },
      { term: 'overhang', means: 'the part of the roof that sticks out past the wall' },
    ],
    homework: {
      deed: 'Take off the roof of a real building from a photo and its footprint',
      how: '1) Pick a building you can measure from the ground or find on a free satellite map, such as your home or a shed. 2) Measure the footprint with a tape or the map’s ruler, and add about a foot of overhang on each side. 3) Estimate the pitch from a photo of the gable end: count the rise against 12 units of run. 4) Look up the slope factor in the board above. 5) Write the roof area, squares with 10% waste, and the bundles. Keep the sheet. Do not climb onto any roof.',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'cm201-6',
    title: 'Finishes takeoff: walls, paint, floors and tile',
    minutes: 12,
    goals: [
      'Subtract doors and windows from a wall area when the rule says to',
      'Convert paint area into gallons, with coats',
      'Order flooring and tile by the box, with waste',
    ],
    steps: [
      {
        say: 'Finish work is where the owner looks every day, and where small mistakes show. Today we take off the finish trades with the same habits as before.',
        board: {
          title: 'Practice: finish takeoffs',
          lines: [
            'Wall area = perimeter x height, minus big openings',
            'Paint: SF x coats ÷ coverage per gallon',
            'Floor: SF + waste, then ÷ SF per box',
            'Round up on anything you buy in a package',
          ],
        },
      },
      { say: 'Start with the walls of a room. Gross wall area is the perimeter times the ceiling height. Then deduct the openings that are large enough to matter.' },
      {
        say: 'Here is a bedroom, 16 ft by 12 ft, with 8-foot walls, one door and two windows. Notice you work in feet and square feet only.',
        board: {
          title: 'Room 16 x 12 x 8, net wall area',
          lines: [
            'Perimeter = 2 x (16 + 12) = 56 LF',
            'Gross wall = 56 x 8 = 448 SF',
            'Door 3 x 6.67 = 20 SF; two windows 3 x 4 = 24 SF',
            'Openings = 44 SF',
            'Net wall = 448 − 44 = 404 SF',
          ],
        },
      },
      {
        check: {
          ask: 'A door is 3 ft wide and 6 ft 8 in tall. What is its area?',
          replies: ['18 SF', '20 SF', '9.67 SF', '24 SF'],
          right: 1,
          why: '6 ft 8 in is 6.67 ft. 3 x 6.67 = 20 SF. Using 6 feet gives 18. Using 6.8, which treats 8 inches as 0.8 feet, is another trap.',
        },
      },
      { say: 'Deducting openings is a company rule. Many deduct big ones and skip small ones. Paint often deducts doors and windows; drywall often does not.' },
      {
        say: 'Paint is sold by the gallon, and a gallon covers a stated area per coat, often about 350 to 400 SF. The label says. Two coats is common.',
        board: {
          title: 'Paint gallons',
          lines: [
            'Gallons = (net SF x coats) ÷ coverage per gallon',
            '404 SF x 2 coats = 808 SF',
            '808 ÷ 350 = 2.3 gallons',
            'Buy 3 gallons',
            'Add ceiling, trim and primer as separate lines',
          ],
        },
      },
      { say: 'A gallon is a package, and you cannot buy half of one. That is why every finish quantity ends the same way: round up to what the store sells.' },
      { say: 'Ceilings, doors, trim and primer are not on that line. Each is its own item with its own area. Missing them is the classic paint error.' },
      {
        check: {
          ask: 'Walls need 800 SF per coat, two coats, with paint covering 400 SF per gallon. How many gallons, to the nearest whole gallon?',
          replies: ['2', '4', '8', '3'],
          right: 1,
          why: '800 x 2 = 1,600 SF of coverage. 1,600 ÷ 400 = 4 gallons. Forgetting the second coat gives 2, which leaves the room half painted.',
        },
      },
      {
        say: 'Flooring and tile are bought by the box. Each box covers a stated number of SF. Add waste, and divide, and round up to whole boxes.',
        board: {
          title: 'Flooring boxes',
          lines: [
            'Room: 12 x 15 = 180 SF',
            'Waste for cuts: 10% → 198 SF',
            'Box covers 20 SF',
            '198 ÷ 20 = 9.9 boxes',
            'Order 10 boxes',
          ],
        },
      },
      { say: 'Waste depends on the room. A plain rectangle with long planks wastes little. Many corners, closets and angles waste more, so adjust the percent.' },
      { say: 'Tile wastes more: diagonals and small rooms can run fifteen percent. Buy all boxes at once, from one dye lot, and keep a spare.' },
      {
        check: {
          ask: 'A bathroom floor is 100 SF. You add 15% waste for tile. Each box covers 12.5 SF. How many boxes?',
          replies: ['8', '9', '10', '12'],
          right: 2,
          why: '100 x 1.15 = 115 SF. 115 ÷ 12.5 = 9.2 boxes. You cannot buy 0.2 of a box, so round up to 10.',
        },
      },
      { say: 'Price comes later. Today the question is only how many gallons and boxes. Get the quantity right, and the price is multiplication.' },
      { pause: 'Questions on openings, coats or boxes? Next you do two takeoffs of your own, so now is the time to ask.' },
      { say: 'Write your assumptions at the top of the sheet: coverage, waste, openings rule. When one changes, you change one cell, not a hundred lines.' },
      {
        solve: {
          title: 'Paint for a living room',
          prompt: 'Room is 14 ft x 12 ft with 8 ft walls, one 20 SF door and one 15 SF window. Two coats of paint covering 350 SF per gallon. Gallons to buy, rounded up?',
          answer: 3,
          unit: 'gallons',
          hints: [
            'Perimeter = 52 LF. Gross wall = 52 x 8 = 416 SF.',
            'Net = 416 − 35 = 381 SF. Two coats: 762 SF. Divide by 350, round up.',
          ],
          solution: 'Perimeter = 2 x (14 + 12) = 52 LF. Gross wall = 416 SF. Net after 35 SF of openings = 381 SF. Two coats = 762 SF. 762 ÷ 350 = 2.18 gallons. Round up: 3.',
          after: 'Three gallons. A fourth for ceiling and trim would be a separate line, with its own area.',
        },
      },
      {
        solve: {
          title: 'Laminate flooring',
          prompt: 'A room is 18 ft x 11 ft. Laminate comes in boxes of 22.5 SF. Allow 10% waste. How many boxes do you order, rounded up?',
          answer: 10,
          unit: 'boxes',
          hints: [
            'Area = 18 x 11 = 198 SF. Add 10%.',
            '198 x 1.10 = 217.8 SF. Divide by 22.5 and round up.',
          ],
          solution: 'Area = 198 SF. With 10% waste = 217.8 SF. 217.8 ÷ 22.5 = 9.68 boxes. Round up to 10.',
          after: 'Ten boxes. Without the waste, nine would have been just short.',
        },
      },
      {
        note: {
          prompt: 'In your own words: write the rule you will follow for deductions and waste on finish takeoffs, and why.',
          example: 'Deduct openings over 20 SF on paint, not on drywall. 10% waste on floors, 15% on tile. Round up. Write the rule at the top of the sheet.',
        },
      },
    ],
    recap: [
      'Net wall area is perimeter x height minus the openings your company’s rule says to deduct.',
      'Paint gallons = net SF x coats ÷ coverage per gallon, rounded up. Ceilings, trim and primer are separate lines.',
      'Floors and tile are bought by the box: add waste, divide by the box’s coverage, and round up.',
      'Write your waste and deduction rules at the top of the sheet so they are the same on every line.',
    ],
    words: [
      { term: 'net area', means: 'the area left after openings such as doors and windows are subtracted' },
      { term: 'coverage', means: 'how many square feet one gallon of paint covers in one coat' },
      { term: 'coat', means: 'one layer of paint over the whole surface' },
      { term: 'dye lot', means: 'a batch of tile or flooring colored together; boxes from different lots can differ' },
      { term: 'assumption', means: 'a rule or number written down so every line of the estimate uses it the same way' },
    ],
    homework: {
      deed: 'Take off paint and flooring for a real room in your home',
      how: '1) Measure the room: length, width, ceiling height, and each door and window. 2) Write the gross wall area, the openings, and the net wall area. 3) Look up a real can of paint on a store website and read its coverage per gallon. 4) Work out gallons for two coats, rounded up. 5) Look up a flooring product, read its SF per box, and work out the boxes with 10% waste. Keep the sheet with all your assumptions at the top.',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'cm201-7',
    title: 'Crew rates and production on bigger quantities',
    minutes: 13,
    goals: [
      'Build a crew’s loaded hourly rate from wages and burden',
      'Turn crew rate and production into a unit cost',
      'Adjust production for weather and difficult conditions',
    ],
    steps: [
      {
        say: 'Work rarely gets done by one person. Crews build buildings. So estimators price labor by the crew, and today you will build a crew rate from scratch.',
        board: {
          title: 'Practice: crew rates',
          lines: [
            'Crew rate = sum of wages x (1 + burden)',
            'Hours = quantity ÷ production per crew-hour',
            'Labor cost = crew-hours x crew rate',
            'Unit cost = crew rate ÷ production',
          ],
        },
      },
      { say: 'Say a crew has two carpenters at $32 and one laborer at $24. Add the wages first, then apply the burden once to the total. Same answer, less work.' },
      {
        say: 'Here is the crew rate, with a burden of 40 percent. Keep the units: dollars per crew-hour.',
        board: {
          title: 'Crew rate',
          lines: [
            'Wages: 32 + 32 + 24 = $88 per crew-hour',
            'Burden 40%: 88 x 1.40 = $123.20 per crew-hour',
            'Production: 60 SF of wall framing per crew-hour',
            'Unit cost = 123.20 ÷ 60 = $2.05 per SF',
          ],
        },
      },
      {
        check: {
          ask: 'A three-person crew earns $25, $25 and $20 an hour. The burden is 40%. What is the crew rate per crew-hour?',
          replies: ['$70', '$98', '$140', '$32.67'],
          right: 1,
          why: 'Wages add up to $70. With 40% burden: 70 x 1.40 = $98 per crew-hour. The $32.67 is a per-person average, a different thing.',
        },
      },
      { say: 'Notice the two kinds of hours. A crew-hour is one hour of the whole crew working. A labor-hour is one person working an hour. Always say which one.' },
      { say: 'Production rates come from your own records, a company’s history, or a cost book. They are for average conditions, and conditions are rarely average.' },
      {
        say: 'Conditions change production. Estimators adjust it with a factor, so a hard day does not blow the budget.',
        board: {
          title: 'Adjusting production',
          lines: [
            'Cold, rain or snow: slower hands, more breaks',
            'Tight access, upper floors: more carrying',
            'Overtime: more hours, but less output per hour',
            'Adjusted rate = normal rate x factor (say 0.80)',
            '60 SF/hr x 0.80 = 48 SF/hr: 25% more hours',
          ],
        },
      },
      {
        check: {
          ask: 'A crew normally places 40 SF per crew-hour. Rain cuts that to 75%. How many crew-hours for 600 SF?',
          replies: ['15', '20', '22.5', '30'],
          right: 1,
          why: '40 x 0.75 = 30 SF per crew-hour. 600 ÷ 30 = 20 crew-hours. The 15 is the dry-weather answer.',
        },
      },
      {
        say: 'Equipment can ride on the crew rate too. A crew with a lift or a mixer adds that machine’s hourly cost to the same line.',
        board: {
          title: 'Crew rate with equipment',
          lines: [
            'Crew labor with burden: $123.20 per crew-hour',
            'Small lift, rented: $12 per hour',
            'Crew with equipment: $135.20 per crew-hour',
            'Divide by production as before',
          ],
        },
      },
      { say: 'Bigger quantities need extra care. A mistake in the rate is multiplied by every square foot. Ten percent off on 20,000 SF is a very large number.' },
      {
        check: {
          ask: 'A crew costs $98 per crew-hour and places 49 SF per crew-hour. What is the labor cost per SF?',
          replies: ['$0.50', '$2.00', '$4.00', '$4,802'],
          right: 1,
          why: '98 ÷ 49 = $2.00 per SF. Dividing the other way gives 0.5, which is square feet per dollar, a different thing.',
        },
      },
      { pause: 'Questions about crew rates or production factors? You are about to time a crew yourself, so this is the moment to ask.' },
      { say: 'Round carefully. Keep cents in the crew rate, and round only the final price. Early rounding on a big quantity grows into real money.' },
      { say: 'Your own records are best. After each job, divide what was built by the hours it took, and keep it. After a dozen jobs you have real production rates.' },
      { say: 'A rate you timed yourself is worth more than a rate from a book, because it includes your crew, your tools and your site.' },
      { say: 'Come to the house frame. Amos and Renata are sheathing a wall. You will time it, build their crew rate and find a unit cost.' },
      {
        lab: {
          title: 'A crew rate for wall sheathing',
          at: 1,
          intro: 'Come to the house frame. Two carpenters and Amos are nailing plywood sheathing on the wall. Grab the stopwatch.',
          steps: [
            {
              do: 'Time the crew on 24 sheets of 4x8 sheathing',
              see: 'Two carpenters ($32 an hour each) and Amos ($22 an hour) finish 24 sheets in 4 hours. Each sheet is 32 SF, so that is 768 SF.',
            },
            {
              do: 'Build the loaded crew rate with 40% burden',
              ask: 'Wages are 32 + 32 + 22 = $86. With 40% burden, what is the crew rate?',
              replies: ['$86', '$120.40', '$172.40'],
              right: 1,
              why: '86 x 1.40 = $120.40 per crew-hour. The $86 forgot the burden; $172.40 added 100% of it.',
            },
            {
              do: 'Find the crew’s production',
              ask: '768 SF in 4 crew-hours. How many SF per crew-hour?',
              replies: ['192', '64', '3,072'],
              right: 0,
              why: '768 ÷ 4 = 192 SF per crew-hour. The 64 divides by the 12 labor-hours instead, which is a valid rate, but a different one.',
            },
            {
              do: 'Turn it into a labor cost per SF',
              ask: 'Crew rate ÷ production: $120.40 ÷ 192. About what per SF?',
              replies: ['$0.63', '$1.60', '$0.06'],
              right: 0,
              why: '120.40 ÷ 192 = $0.627, about $0.63 per SF. A bigger job at the same rate is priced by multiplying by this figure.',
            },
          ],
          record: 'In your own words: the difference between a crew-hour and a labor-hour.',
          after: 'Now you can price any quantity of sheathing. Keep that sheet: it is your own production record.',
        },
      },
      {
        solve: {
          title: 'Flatwork crew cost',
          prompt: 'A slab crew has two finishers at $30 and two laborers at $22, burden 35%. They place 100 SF per crew-hour. What is the labor cost of a 2,500 SF slab?',
          answer: 3510,
          tolerance: 2,
          unit: 'dollars',
          hints: [
            'Wages = 30 + 30 + 22 + 22 = $104. Burden: x 1.35 = crew rate per crew-hour.',
            'Hours = 2,500 ÷ 100 = 25 crew-hours. Multiply by the crew rate.',
          ],
          solution: 'Wages = $104. With burden: 104 x 1.35 = $140.40 per crew-hour. Hours = 2,500 ÷ 100 = 25. Cost = 25 x 140.40 = $3,510.',
          after: 'About $3,510, or $1.40 per SF. Next you adjust for a cold week.',
        },
      },
      {
        solve: {
          title: 'The cold-weather adjustment',
          prompt: 'The same slab crew (rate $140.40 per crew-hour) is slowed by cold to 80% of its normal 100 SF per crew-hour. Labor cost for the 2,500 SF slab, to the nearest dollar?',
          answer: 4388,
          tolerance: 2,
          unit: 'dollars',
          hints: [
            'Adjusted production = 100 x 0.80 = 80 SF per crew-hour.',
            'Hours = 2,500 ÷ 80 = 31.25. Multiply by 140.40.',
          ],
          solution: 'Production = 80 SF per crew-hour. Hours = 2,500 ÷ 80 = 31.25. Cost = 31.25 x 140.40 = $4,387.50, about $4,388, nearly $880 more than in good weather.',
          after: 'A cold week adds about 25% to labor. A bid that ignores it loses money quietly.',
        },
      },
      {
        note: {
          prompt: 'In your own words: how you would build a crew rate and adjust it for a hard job.',
          example: 'Add the crew’s wages, apply burden once, divide by production for a unit cost. Multiply production by a factor under 1 when conditions are bad.',
        },
      },
    ],
    recap: [
      'Crew rate = total crew wages x (1 + burden), in dollars per crew-hour. Unit cost = crew rate ÷ production per crew-hour.',
      'A crew-hour is the whole crew for an hour; a labor-hour is one person. Say which one.',
      'Adjust production for cold, rain, access and overtime. A factor of 0.80 means 25% more hours.',
      'Your own job records are the best production data; a cost book is where you begin.',
    ],
    words: [
      { term: 'crew rate', means: 'what a whole crew costs per hour, wages plus burden' },
      { term: 'crew-hour', means: 'one hour of work by the whole crew together' },
      { term: 'labor-hour', means: 'one hour of work by one person' },
      { term: 'production rate', means: 'how much work a crew does in an hour, such as SF per crew-hour' },
      { term: 'productivity factor', means: 'a multiplier that slows or speeds the normal production rate' },
      { term: 'burden', means: 'payroll taxes, insurance and benefits added on top of wages' },
    ],
    homework: {
      deed: 'Time yourself doing a real household task and get a production rate',
      how: '1) Pick a safe, small task you do anyway, such as painting one wall of a room, assembling flat-pack furniture or laying down a floor mat. 2) Measure the quantity (SF, or number of pieces). 3) Time yourself with a phone stopwatch, with breaks excluded. 4) Divide quantity by hours for your rate. 5) Pick a wage you think the work is worth, add 40% burden, and work out a cost per unit. Write the result on one page with the date.',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'cm201-8',
    title: 'Checking your own work: the error hunt',
    minutes: 12,
    goals: [
      'Run a rough check before and after a detailed takeoff',
      'Name the five most common takeoff errors and where they hide',
      'Compare an estimate with history to catch a number that is off',
    ],
    steps: [
      {
        say: 'Everybody makes mistakes. Good estimators have habits that catch them early. Today you learn checks that find your errors before the owner does.',
        board: {
          title: 'The error hunt',
          lines: [
            'Rough check: a quick estimate you can do in your head',
            'Unit check: do the units come out right?',
            'Order check: is the answer the right size?',
            'History check: cost per SF against your past jobs',
          ],
        },
      },
      { say: 'The best check is made before the detailed work. A rough number in your head tells you the size of the answer. Then the detail has to land near it.' },
      {
        say: 'Concrete has a useful rule of thumb. One cubic yard covers a certain area, depending on thickness. Memorize this table.',
        board: {
          title: 'One cubic yard covers',
          lines: [
            '3 in thick: 108 SF',
            '4 in thick: 81 SF',
            '6 in thick: 54 SF',
            '8 in thick: 40.5 SF',
            'So a 1,200 SF slab, 4 in: about 1,200 ÷ 81 = 14.8 CY',
          ],
        },
      },
      {
        check: {
          ask: 'You have a 4-inch patio of 810 SF. Using the rule that a yard covers 81 SF at 4 inches, about how many yards?',
          replies: ['10', '81', '1', '27'],
          right: 0,
          why: '810 ÷ 81 = 10 CY. If your detailed takeoff gave 270 or 0.37, you would know at once that something was wrong.',
        },
      },
      {
        say: 'Five mistakes cause most bad takeoffs. Learn their names, so you can look for them one by one.',
        board: {
          title: 'The five usual mistakes',
          lines: [
            '1. Unit slip: inches vs feet, CF vs CY',
            '2. Off by one: the fence-post count',
            '3. Double count or a missed item',
            '4. Decimal point in the wrong place',
            '5. Waste left out, or added twice',
          ],
        },
      },
      { say: 'When you review, hunt one mistake at a time. A glance for everything finds little. A pass for decimals, then one for units, finds a lot.' },
      {
        check: {
          ask: 'A sheet says: $0.87 per SF x 4,000 SF = $34,800. What is wrong?',
          replies: ['Nothing; it looks fine', 'Waste was not added', 'The decimal point: the answer should be $3,480', 'The unit price is too low'],
          right: 2,
          why: '0.87 x 4,000 = 3,480. The sheet’s figure is ten times too big. A decimal slip is easy to spot with an order check: $0.87 times a few thousand cannot reach $34,800.',
        },
      },
      { say: 'Next the history check. Divide your total by the building’s area and compare with your past jobs of the same kind. A big gap is a question to answer.' },
      {
        say: 'A gap does not mean you are wrong. It means you should find out why. Maybe the job is special. Maybe you are missing something.',
        board: {
          title: 'History check',
          lines: [
            'Total $412,000 ÷ 3,200 SF = $128.75 per SF',
            'Your last three similar jobs: $150 to $165 per SF',
            'Gap: more than 14% under the low end',
            'Ask: what did I leave out? what is different?',
          ],
        },
      },
      { say: 'Also check by trade. If framing is twice its usual share of the total, or electrical is zero, you have found something to look at.' },
      { say: 'Checking takes minutes. A missed error costs a job or a profit. The estimators who last are the ones who check every time.' },
      { pause: 'Questions on these checks? Next you hunt errors in a real sheet at the table, so ask before we start.' },
      { say: 'Keep a log of your own errors. After ten jobs you will see that you make the same two or three mistakes, and you will know where to look.' },
      { say: 'A second pair of eyes is the best tool. Fresh eyes see the digit you stopped seeing. Offer your sheet to someone, and take theirs gladly.' },
      { say: 'Come to the demonstration table. Renata has a takeoff sheet with errors hidden in it, and you are the reviewer.' },
      {
        lab: {
          title: 'Hunting errors in a takeoff sheet',
          at: 0,
          intro: 'Come to the demonstration table. Renata has a sheet of four takeoff lines. Each has a mistake, and you will find which kind.',
          steps: [
            {
              do: 'Line 1: 24 ft wall, studs 16 in on center: 18 studs',
              ask: '24 x 12 ÷ 16 = 18. What is the mistake?',
              replies: ['Off by one: 18 spaces need 19 studs', 'Wrong unit', 'Decimal point'],
              right: 0,
              why: 'That is the number of spaces, not studs. Add one: 19 studs. This is the fence-post error.',
            },
            {
              do: 'Line 2: slab 20 x 30 x 4 in = 2,400 CF = 88.9 CY',
              ask: 'What went wrong?',
              replies: ['Waste missing', 'Inches not divided by 12', 'It is correct'],
              right: 1,
              why: '600 SF x 4 = 2,400 forgot to convert 4 inches to 0.333 feet. The right volume is 200 CF, 7.4 CY. The rule agrees: 600 ÷ 81 = 7.4.',
            },
            {
              do: 'Line 3: a 2x4x8 board has 64 board feet',
              ask: 'How many board feet does it have?',
              replies: ['5.33', '64', '16'],
              right: 0,
              why: '2 x 4 x 8 = 64, then divide by 12: 5.33 board feet. The 64 forgot the divide.',
            },
            {
              do: 'Line 4: roof 1,000 SF footprint at 6 in 12: 1,000 SF of roof',
              ask: 'What is missing?',
              replies: ['The slope factor: about 1,118 SF', 'The deduction for the chimney', 'Nothing'],
              right: 0,
              why: 'A sloped roof is bigger than its footprint. 1,000 x 1.118 = 1,118 SF. This is a missed item, not a math slip.',
            },
          ],
          record: 'In your own words: which of the five mistakes you are most likely to make, and what check will catch it.',
          after: 'Four mistakes, four different kinds. That is why you check for one at a time.',
        },
      },
      {
        solve: {
          title: 'Use the 81 rule',
          prompt: 'Using one cubic yard per 81 SF at 4 inches thick, how many cubic yards does a 2,430 SF slab need, before waste?',
          answer: 30,
          unit: 'cubic yards',
          hints: [
            'Divide the area by 81.',
            '2,430 ÷ 81 = ?',
          ],
          solution: '2,430 ÷ 81 = 30 CY. Check with the long way: 2,430 x (4 ÷ 12) = 810 CF, and 810 ÷ 27 = 30.',
          after: 'Thirty yards. A rule of thumb gives the same answer in one line. That is what makes it a good check.',
        },
      },
      {
        solve: {
          title: 'How far off history?',
          prompt: 'Your bid is $412,000 for a 3,200 SF house. Your similar jobs started at $150 per SF. How many dollars is your bid under the lowest job on your history?',
          answer: 68000,
          unit: 'dollars',
          hints: [
            'At $150 per SF the house would be 3,200 x 150.',
            '3,200 x 150 = $480,000. Subtract your bid.',
          ],
          solution: '3,200 x $150 = $480,000. The bid is $412,000, so it is $68,000 under the low end. Go and find what is missing before submitting.',
          after: '$68,000 under. That is not a bargain, it is a flag.',
        },
      },
      {
        note: {
          prompt: 'In your own words: write your own personal checklist of three checks to run on every estimate.',
          example: 'Rough check before and after. Units on every line. Cost per SF against history. A second person to re-add.',
        },
      },
    ],
    recap: [
      'Make a rough estimate first. A rule such as 81 SF per yard at 4 inches tells you the size of the answer.',
      'Most takeoff errors are one of five: unit slip, off by one, double count or miss, decimal point, waste.',
      'Check for one kind of mistake at a time, and ask a second person to look.',
      'Divide the total by the area and compare it with past jobs. A big gap is a question, not a conclusion.',
    ],
    words: [
      { term: 'rule of thumb', means: 'a quick approximation you can do in your head to test a detailed answer' },
      { term: 'order of magnitude', means: 'the rough size of a number: tens, hundreds or thousands' },
      { term: 'unit slip', means: 'a mistake from mixing units, such as inches and feet' },
      { term: 'reasonableness check', means: 'asking whether an answer is the right size before trusting it' },
      { term: 'history check', means: 'comparing an estimate with the cost per SF of similar past jobs' },
    ],
    homework: {
      deed: 'Find the mistakes in your own earlier takeoff with a fresh check',
      how: '1) Take one takeoff you made in this class (your room, your slab, your roof). 2) Redo it from scratch on a clean page without looking. 3) Compare the two answers and find every difference. 4) For each, name which of the five mistakes it was, or say it was a rounding choice. 5) Add a rule-of-thumb check to the sheet. Keep both versions.',
    },
  },
  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'cm201-9',
    title: 'On the job: the homeowner’s kitchen refresh',
    minutes: 14,
    goals: [
      'Write a scope of work with inclusions, exclusions and allowances',
      'Price a small remodel from labor, materials and subs, plus markup',
      'Tell the homeowner the price in a clear proposal email',
    ],
    steps: [
      {
        say: 'Now the real work. Dana wants her kitchen refreshed. A remodeler gets requests like this every week, and the estimate is what she sees first.',
        board: {
          title: 'On the job: a kitchen refresh',
          lines: [
            'Walk the job and write the scope',
            'Price what is known; carry allowances for what is not',
            'Add overhead and profit',
            'Send a clear proposal, in writing',
          ],
        },
      },
      { say: 'The first job is not arithmetic. It is listening. You walk the kitchen with Dana and write down exactly what she wants done, and what she does not.' },
      {
        say: 'That list is the scope of work. It is the most important page of the estimate, because the price only means something against a stated scope.',
        board: {
          title: 'Scope of work, Dana’s kitchen',
          lines: [
            'In: demo old cabinets and counters; haul away',
            'In: install new cabinets Dana picks; new countertop',
            'In: backsplash tile, 30 SF; paint walls; move two outlets',
            'Out: appliances, flooring, new windows, permit fee',
          ],
        },
      },
      { say: 'Measure before you quote. A quote from memory of a kitchen, or from a photo, has no quantities behind it, and quantities are the whole job.' },
      { say: 'The exclusions matter as much as the inclusions. A homeowner who thinks the new floor was included will be unhappy when it is not. Write it down.' },
      {
        check: {
          ask: 'Dana says, ‘And of course you will do the floors.’ Floors are not in your scope. What is the best move?',
          replies: ['Say nothing and absorb it', 'Add it silently', 'Tell her it is outside the quote and offer to price it as an option', 'Tell her contractors never do floors'],
          right: 2,
          why: 'A clear exclusion, offered as a priced option, keeps the job honest and gives the homeowner a choice. Silence is how disputes start.',
        },
      },
      { say: 'Dana has not chosen cabinets, so you carry an allowance: a fixed amount for that item, adjusted once she picks.' },
      {
        say: 'Here is the estimate. Cabinets are an allowance. Subs bring their own prices. All the numbers are examples.',
        board: {
          title: 'Dana’s kitchen: direct costs',
          lines: [
            'Demo and disposal $450; cabinet allowance $6,000',
            'Install labor 24 hr x $45 = $1,080; countertop sub $3,200',
            'Backsplash 30 SF x $14 = $420; paint $350',
            'Electrician sub $1,150; plumber sub $780',
            'Direct total = $13,430',
          ],
        },
      },
      {
        say: 'Now add overhead and profit. This remodeler uses 10 percent overhead and then 10 percent profit, each on the running total.',
        board: {
          title: 'From cost to price',
          lines: [
            '13,430 x 1.10 = $14,773 with overhead',
            '14,773 x 1.10 = $16,250 with profit',
            'Round for the proposal: $16,250',
            'Allowance changes carry the same markup',
          ],
        },
      },
      {
        check: {
          ask: 'Dana picks cabinets that cost $1,400 more than the $6,000 allowance. With the shop’s 21% total markup, how much does the price rise?',
          replies: ['$1,400', '$1,694', '$1,610', '$294'],
          right: 1,
          why: 'The markup covers overhead and profit on every dollar spent: 1,400 x 1.21 = $1,694. Passing on only $1,400 gives away the markup.',
        },
      },
      { say: 'Many states require a license above a dollar limit, and a written contract. Check your state. Estimators learn these rules early.' },
      { pause: 'Questions about scope, allowances or the markup? In a moment you write the part Dana reads first, so ask now.' },
      { say: 'Price the allowance honestly. If a nice cabinet runs $9,000 and you carry $4,000, the surprise comes later and lands on your reputation.' },
      { say: 'The proposal is how the number reaches the customer. It states the scope, the price, the exclusions, how long the price holds, and how to accept.' },
      { say: 'Come to the demonstration table. Renata has Dana’s notes and a laptop. You are going to prepare the scope and the proposal.' },
      {
        lab: {
          title: 'The scope sheet and the proposal',
          at: 0,
          intro: 'Come to the demonstration table. Renata has Dana’s notes in front of her. We will turn them into a scope, a number and an email.',
          steps: [
            {
              do: 'Read Dana’s notes',
              see: 'Dana wants new cabinets (not yet chosen), a quartz top, a 30 SF tile backsplash and fresh paint. She also asks, in passing, about moving the sink. The sink is plumbing, and not on her list.',
            },
            {
              do: 'Decide how to carry the cabinets',
              ask: 'Dana has not picked cabinets. What do you carry in the price?',
              replies: ['Nothing; she will pay later', 'An allowance, to be adjusted when she chooses', 'The most expensive cabinet'],
              right: 1,
              why: 'An allowance gives a fair price now and a clear rule for later. The price moves up or down by the difference, with markup.',
            },
            {
              do: 'Handle the sink request',
              ask: 'Moving the sink is not in the scope. What does the proposal do?',
              replies: ['Include it free', 'List it as an exclusion, with an option price offered', 'Leave it out of the document'],
              right: 1,
              why: 'Putting it in writing, with an option price, protects both of you. Leaving it unmentioned invites an argument later.',
            },
            {
              do: 'Check what the proposal must contain',
              ask: 'Which item is least necessary in the proposal email?',
              replies: ['The scope and exclusions', 'The price and how long it holds', 'Your opinion of Dana’s taste'],
              right: 2,
              why: 'A proposal states facts: scope, price, exclusions, validity, acceptance. Opinions of taste belong nowhere in it.',
            },
            {
              do: 'Write the email’s first lines',
              see: 'Renata drafts: ‘Dana, thank you for walking the job with me. The attached proposal is $16,250 for the scope listed, including a $6,000 cabinet allowance. It holds for 30 days. To accept, sign and return page 2.’',
            },
          ],
          record: 'In your own words: why the exclusions and the allowance are in the proposal.',
          after: 'Scope, allowance, exclusions, price, validity. A homeowner can read that and decide.',
        },
      },
      {
        solve: {
          title: 'The kitchen price',
          prompt: 'Direct costs are $13,430. Add 10% overhead and then 10% profit, each on the running total. What is the price, to the nearest dollar?',
          answer: 16250,
          tolerance: 1,
          unit: 'dollars',
          hints: [
            'Overhead: 13,430 x 1.10.',
            '14,773 x 1.10 gives the price.',
          ],
          solution: '13,430 x 1.10 = 14,773. Then x 1.10 = 16,250.30, so about $16,250.',
          after: 'About $16,250. The number is the end of a chain of choices, each one written down.',
        },
      },
      {
        solve: {
          title: 'When the allowance is blown',
          prompt: 'Dana picks cabinets costing $7,400 against the $6,000 allowance. With a 21% total markup, how much is added to the price?',
          answer: 1694,
          tolerance: 1,
          unit: 'dollars',
          hints: [
            'The difference is 7,400 − 6,000.',
            '1,400 x 1.21.',
          ],
          solution: '7,400 − 6,000 = 1,400. With markup: 1,400 x 1.21 = $1,694. The new price is $16,250 + $1,694 = $17,944.',
          after: '$1,694 added. This is why allowances exist.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what goes in a scope of work, and why an exclusion matters as much as an inclusion.',
          example: 'The scope says what is in and what is out. An exclusion stops the customer assuming something is included, and prevents disputes.',
        },
      },
    ],
    recap: [
      'The scope of work comes first: what is included, what is excluded, and which items are allowances.',
      'Direct costs add up labor, material and subs; then overhead and profit give the price.',
      'An allowance is a fixed amount for an item not yet chosen. The price adjusts, with markup, when the item is picked.',
      'A proposal states scope, price, exclusions, how long it holds and how to accept, in writing.',
    ],
    words: [
      { term: 'scope of work', means: 'the written list of what a contract includes and does not include' },
      { term: 'exclusion', means: 'something the quote does not cover, stated in writing' },
      { term: 'allowance', means: 'a set amount carried for an item the owner has not yet chosen' },
      { term: 'proposal', means: 'the written offer: scope, price, terms and how to accept' },
      { term: 'option', means: 'an extra item priced separately for the customer to accept or decline' },
    ],
    homework: {
      deed: 'Write a scope sheet and priced proposal for a small refresh of one room',
      how: '1) Choose one room of your home, a bathroom or kitchen. 2) List a small refresh: what is in the scope and what is out. 3) Measure and take off the quantities. 4) Price each item from store websites or your own hours at a loaded rate. 5) Add 10% overhead and then 10% profit. 6) Write one page: scope, exclusions, one allowance, the price and how long it holds. Do not do the work; this is an estimate only.',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'cm201-10',
    title: 'On the job: the estimate in a spreadsheet',
    minutes: 12,
    goals: [
      'Lay out a takeoff and pricing sheet in Excel or Google Sheets',
      'Use formulas, absolute references and ROUNDUP correctly',
      'Hand the sheet to a colleague so it can be checked and reused',
    ],
    steps: [
      {
        say: 'Estimators work in a spreadsheet, usually Excel or Google Sheets. Renata wants the takeoff for a small addition as a sheet she can check.',
        board: {
          title: 'On the job: the estimating sheet',
          lines: [
            'Assumptions in cells at the top, used by every formula',
            'One row per item: quantity, unit, waste, price',
            'Formulas, never typed answers',
            'A total, and a note of who checked it',
          ],
        },
      },
      { say: 'A spreadsheet is a calculator that remembers its steps. The risk: a typed number looks just like a formula, and nobody can see why.' },
      {
        say: 'Here is a layout many estimators use. Put the rules at the top, so one change updates every row below.',
        board: {
          title: 'Layout',
          lines: [
            'B1: waste = 10%     B2: markup = 15%',
            'Columns: Item | Qty | Unit | Order qty | Unit price | Cost',
            'Order qty: =ROUNDUP(B5*(1+$B$1)/32,0), 32 SF a sheet',
            'Cost: =D5*E5',
            'Total: =SUM(F5:F12), Price: =F13*(1+$B$2)',
          ],
        },
      },
      {
        say: 'Rows tell a story. Keep one item to a row and read it left to right: what it is, how much, in what unit, at what price.',
        board: {
          title: 'One item, one row',
          lines: [
            'Drywall 1/2 in | 1,200 | SF | 42 sheets | $14.50 | $609',
            'Item | Qty | Unit | Order | Price | Cost',
            'Never mix two items or two units in one cell',
            'Blank rows are fine; hidden rows are not',
          ],
        },
      },
      { say: 'ROUNDUP rounds up, always. You need it for materials, because you cannot buy part of a package. The final zero means round to a whole number.' },
      {
        check: {
          ask: 'A sheet holds 41.25 sheets in a cell. Which formula gives the order, in whole sheets?',
          replies: ['=ROUND(41.25,0)', '=ROUNDUP(41.25,0)', '=INT(41.25)', '=41.25'],
          right: 1,
          why: 'ROUNDUP gives 42. ROUND gives 41, which is short; INT also gives 41. Materials always round up.',
        },
      },
      { say: 'Notice the dollar signs in $B$1. They lock a reference, so when you copy the formula down, it keeps pointing at the same assumption cell.' },
      {
        say: 'Without the dollar signs the reference slides down with the row. That is a quiet and very common error. Look at what happens.',
        board: {
          title: 'Absolute and relative references',
          lines: [
            'Row 5: =B5*(1+B1)   Copied to row 6: =B6*(1+B2)',
            'B2 is the markup, not the waste: the wrong number',
            'Row 5: =B5*(1+$B$1)  Row 6: =B6*(1+$B$1)',
            'Press F4 (Excel) to add the dollar signs',
          ],
        },
      },
      {
        check: {
          ask: 'You copy =B5*(1+B1) from row 5 down to row 6. What does row 6 now say?',
          replies: ['=B6*(1+B1)', '=B6*(1+B2)', '=B5*(1+B1)', '=B6*(1+$B$1)'],
          right: 1,
          why: 'Both references slide down one row, so B1 becomes B2. The cell now points at the wrong number. Dollar signs, $B$1, would keep it fixed.',
        },
      },
      { say: 'Good habits. Never type a number into a formula cell. Keep one unit per column. Label every sheet. And do not hide rows or columns without saying so.' },
      { say: 'Estimators also keep files in order. Save with the project name, a date and your initials, and never overwrite an old version a bid went out on.' },
      { say: 'Test your sheet with a small case you can do in your head. If one room gives the wrong sheets, the formula is wrong. Fix it before the big job.' },
      { pause: 'Questions on formulas or layout? You are about to evaluate two real formulas, so ask now if the dollar signs or ROUNDUP are unclear.' },
      { say: 'When you hand the sheet over, say what it covers. A note with the date, the plan set and the assumptions is professional.' },
      { say: 'Excel and Google Sheets use the same formulas for all of this. A skill learned in one carries straight to the other.' },
      {
        solve: {
          title: 'Read the formula',
          prompt: 'B1 holds 0.10 (waste). A cell holds 1,200 SF of drywall in B2. The formula is =ROUNDUP(B2*(1+B1)/32,0), with 32 SF per sheet. What number does it show?',
          answer: 42,
          unit: 'sheets',
          hints: [
            '1,200 x 1.10 = 1,320 SF.',
            '1,320 ÷ 32 = 41.25. ROUNDUP goes up to the next whole number.',
          ],
          solution: '1,200 x (1 + 0.10) = 1,320. 1,320 ÷ 32 = 41.25. ROUNDUP(41.25, 0) = 42 sheets.',
          after: 'Forty-two sheets. You would read that formula the same way on any estimator’s sheet.',
        },
      },
      {
        solve: {
          title: 'The summary rows',
          prompt: 'Three cost cells hold $4,200, $3,150 and $1,830. A total cell is =SUM of them, and the price is the total x (1 + 15%). What is the price, to the nearest dollar?',
          answer: 10557,
          tolerance: 1,
          unit: 'dollars',
          hints: [
            'SUM = 4,200 + 3,150 + 1,830 = 9,180.',
            '9,180 x 1.15.',
          ],
          solution: 'SUM = 9,180. Price = 9,180 x 1.15 = $10,557.',
          after: '$10,557. A reader can follow every number on that sheet to its source, and that is the point.',
        },
      },
      {
        note: {
          prompt: 'In your own words: three rules you will follow in every estimating spreadsheet.',
          example: 'Assumptions in cells at the top. Formulas, not typed totals. A date, initials and a note of what the sheet covers.',
        },
      },
    ],
    recap: [
      'Put assumptions such as waste and markup in cells at the top, and make every row use them.',
      'Use ROUNDUP for anything bought in whole packages, and dollar signs ($B$1) to lock an assumption cell.',
      'Formulas, not typed answers; one unit per column; a label on every sheet.',
      'Save versions with a date and initials, and write what the sheet covers for the next reader.',
    ],
    words: [
      { term: 'formula', means: 'a spreadsheet cell that calculates a value from other cells' },
      { term: 'ROUNDUP', means: 'a spreadsheet function that always rounds a number up' },
      { term: 'absolute reference', means: 'a cell reference with dollar signs, such as $B$1, that stays fixed when copied' },
      { term: 'assumption cell', means: 'a cell holding a rule, such as waste, that other formulas refer to' },
      { term: 'version', means: 'a saved copy of the file at one point in time' },
    ],
    homework: {
      deed: 'Build your own takeoff sheet with formulas and one assumptions block',
      how: '1) Open Google Sheets or Excel. 2) Put waste and markup in two cells at the top. 3) Make columns: item, quantity, unit, order quantity, unit price, cost. 4) Enter at least six items from the room you measured earlier. 5) Use ROUNDUP and a locked reference ($B$1) in the order column, and SUM for the total. 6) Add a note with the date and your initials. Save it as a file or share a link.',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'cm201-11',
    title: 'On the job: the subcontractor bid package',
    minutes: 13,
    goals: [
      'Write a scope letter that gets comparable quotes from subs',
      'Qualify a sub: license, insurance, references and capacity',
      'Level quotes into one table and send a short recommendation',
    ],
    steps: [
      {
        say: 'On most jobs subs do most of the work: electrical, plumbing, drywall, roofing. A general contractor’s estimate is only as good as its sub quotes.',
        board: {
          title: 'On the job: subcontractor quotes',
          lines: [
            'Send each sub the same scope, in writing',
            'Check who they are before you trust their price',
            'Level the quotes on one sheet',
            'Tell your manager which you recommend, and why',
          ],
        },
      },
      { say: 'Renata is bidding a 2,400 SF addition. She needs electrical, plumbing and drywall. She asks you to put the package together and chase the quotes.' },
      {
        say: 'A request for quote, an RFQ, should be the same for every sub. If the scopes differ, the prices cannot be compared.',
        board: {
          title: 'The scope letter',
          lines: [
            'Project, address, plan sheets and the date of the set',
            'Your trade’s scope: what is in, and what is out',
            'Addenda received; bid due date; quote valid for how long',
            'Who to call with questions',
          ],
        },
      },
      { say: 'Give subs enough time. A sub with two days to price a job puts in a high number or none at all. A week is fair for something this size.' },
      { say: 'Send it by email so there is a record. Say clearly that you want the quote in writing, with its inclusions and exclusions, by a stated time.' },
      {
        check: {
          ask: 'Why send every sub the same written scope?',
          replies: ['So they bid the same work and their prices can be compared', 'So they cannot ask questions', 'So the cheapest always wins', 'Because the law requires it'],
          right: 0,
          why: 'If each sub imagines a different scope, you are comparing different jobs. A common written scope puts every quote on the same footing.',
        },
      },
      { say: 'Before you trust a price, qualify the sub. In the U.S. get the license number and check it on the state board’s website.' },
      {
        say: 'A certificate of insurance, a COI, comes from the sub’s insurer and shows what coverage is in force. Also ask for references and current workload.',
        board: {
          title: 'Qualifying a sub',
          lines: [
            'License: number checked with the state board',
            'Insurance: certificate (COI) naming you, with dates',
            'References: two recent jobs of a similar size',
            'Capacity: can they staff it on your schedule?',
          ],
        },
      },
      {
        check: {
          ask: 'A sub is $9,000 below every other quote, but has no license number to give. What do you do?',
          replies: ['Use it; it is the lowest', 'Ask for the license and verify it before any price counts', 'Average it with the others', 'Tell the other subs about it'],
          right: 1,
          why: 'An unlicensed or uninsured sub can leave you liable for their accidents and their errors. A low price that fails qualifying is not a price you can use.',
        },
      },
      { say: 'Never show one sub’s price to another to push it down. That is bid shopping. It is widely seen as unethical, and on public work it can be barred.' },
      { say: 'Now level the quotes. List each sub, what is in and out, and add the missing items so all cover one scope. The adjusted total is the real price.' },
      {
        say: 'Here are three electrical quotes for the addition, leveled in one table. Prices are examples.',
        board: {
          title: 'Leveled electrical, 2,400 SF addition',
          lines: [
            'A: 24,500, excludes permits 1,200 → $25,700',
            'B: 25,900, complete → $25,900',
            'C: 23,000, excludes trenching 2,600, panel 1,900 → $27,500',
            'Lowest leveled: A, then B. C was lowest on paper only.',
          ],
        },
      },
      { say: 'Keep every quote, email and note in the project folder. When someone asks later what a sub included, the answer is in writing.' },
      { pause: 'Questions on RFQs, qualifying or leveling? The next step is to level a real set yourself, so ask what is unclear.' },
      { say: 'Finish with a short note to Renata. Give the number, the sub, the reason and the risks. A manager reads three lines faster than a table.' },
      {
        check: {
          ask: 'Which opening line works best in a note recommending a sub?',
          replies: ['I did a lot of work on this and it was hard.', 'Recommend Sub A at $25,700: lowest leveled, licensed, insured, two good references.', 'Here are some numbers.', 'Maybe A or maybe B, hard to tell.'],
          right: 1,
          why: 'Lead with the recommendation and its reasons. The reader can act at once, and the table sits underneath for anyone who wants it.',
        },
      },
      {
        solve: {
          title: 'Which sub is lowest?',
          prompt: 'Quote A: $24,500, excludes $1,200 of permits. Quote B: $25,900, complete. Quote C: $23,000, excludes $2,600 of trenching and $1,900 for a panel. What is the lowest leveled price?',
          answer: 25700,
          tolerance: 1,
          unit: 'dollars',
          hints: [
            'Level each quote by adding what it leaves out.',
            'A = 25,700; B = 25,900; C = 27,500. Pick the smallest.',
          ],
          solution: 'A: 24,500 + 1,200 = 25,700. B: 25,900. C: 23,000 + 2,600 + 1,900 = 27,500. The lowest leveled is A at $25,700.',
          after: '$25,700. C looked $1,500 cheaper than A on paper, and was $1,800 dearer in fact.',
        },
      },
      {
        solve: {
          title: 'Price from a sub’s unit rate',
          prompt: 'A drywall sub quotes $1.85 per SF, hung, taped and finished. The addition has 3,100 SF of board. What is the quote in dollars?',
          answer: 5735,
          unit: 'dollars',
          hints: [
            'Quantity times unit price.',
            '3,100 x 1.85.',
          ],
          solution: '3,100 x $1.85 = $5,735. Compare it with your own build-up as a check: if the two are far apart, find out why.',
          after: '$5,735. A sub’s unit price is only useful once you know exactly which work it covers.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what you would check about a sub before using their price, and why.',
          example: 'License on the state board, insurance certificate, references, workload. A low price from a sub who fails these is not usable.',
        },
      },
    ],
    recap: [
      'Send every sub the same written scope so quotes are comparable, and ask for quotes in writing.',
      'Qualify a sub: license checked with the state, a certificate of insurance, references and capacity.',
      'Level quotes by adding what each leaves out. The lowest price on paper is often not the lowest leveled.',
      'Do not bid-shop. Tell the manager your recommendation first, with the reasons and risks.',
    ],
    words: [
      { term: 'RFQ', means: 'request for quote: the written scope you send subs to price' },
      { term: 'certificate of insurance', means: 'a document from an insurer showing a company’s coverage (a COI)' },
      { term: 'qualifying', means: 'checking a sub’s license, insurance, references and capacity' },
      { term: 'bid shopping', means: 'using one sub’s price to pressure another to cut theirs' },
      { term: 'leveling', means: 'adjusting quotes so they cover the same scope, then comparing' },
    ],
    homework: {
      deed: 'Write a scope letter and level two real price quotes for a small job',
      how: '1) Pick a small task you could hire out, such as painting one room or cleaning gutters. 2) Write a one-page scope letter: address, what is in, what is out, date. 3) Ask two local businesses for a free written quote through their websites or phone, and say honestly that you are comparing prices. 4) When they reply, list each one’s inclusions and exclusions in a table and level them. 5) Write a three-line recommendation. You do not have to hire anyone. Keep the letter and table.',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'cm201-12',
    title: 'On the job: change orders and the handoff',
    minutes: 12,
    goals: [
      'Price a change order, with its markup, before the work is done',
      'Price a credit for deleted work consistently',
      'Hand the estimate to the project manager as a budget by cost code',
    ],
    steps: [
      {
        say: 'An estimate does not end on bid day. Once the job is won it becomes the budget, and when the owner changes their mind, you price the change.',
        board: {
          title: 'On the job: change and handoff',
          lines: [
            'A change order: written, priced, signed before work',
            'Credits for removed work follow the contract’s rules',
            'The estimate becomes the budget, by cost code',
            'The handoff meeting: assumptions, risks, allowances',
          ],
        },
      },
      { say: 'Dana is two weeks into her kitchen. She asks to add a window over the sink. A good contractor says yes, and prices it before anyone cuts a hole.' },
      {
        say: 'A change order is a written agreement changing the scope and the price. It is signed before the extra work starts, never after.',
        board: {
          title: 'Change order: add a window',
          lines: [
            'Labor: 6 hr x $45 = $270',
            'Window: $640 + 7% tax = $684.80',
            'Header lumber $90; disposal $40',
            'Direct = $1,084.80; contract allows 20% on changes',
            'Change order price = $1,301.76',
          ],
        },
      },
      { say: 'It follows the original pattern: direct cost first, then the markup the contract allows. Check the contract for the exact rate.' },
      {
        check: {
          ask: 'A homeowner asks for extra work and says, ‘Just do it now, we will sort out the money later.’ What is best?',
          replies: ['Start at once; she is a nice person', 'Price it and have it signed before starting', 'Do it and bill double', 'Refuse all changes'],
          right: 1,
          why: 'Work done on a handshake is the usual root of payment disputes. A short signed change order protects the owner and the contractor.',
        },
      },
      { say: 'Keep the change order short. One page: what changes, the price, the time, a line for each signature. Nobody signs what they cannot read quickly.' },
      { say: 'A change can also cost schedule. If adding a window means a week’s wait for it, the change order should say so. Time is money on a job.' },
      { say: 'Changes can go down as well as up. If Dana drops some tile, she gets a credit. The contract should say whether credits carry markup.' },
      {
        say: 'Here is a credit. The contract says changes carry 20 percent, and credits are priced the same way.',
        board: {
          title: 'Credit: delete the backsplash tile (30 SF)',
          lines: [
            '30 SF at $14 per SF = $420 direct',
            'Same 20% as any change: x 1.20',
            'Credit = $504',
            'Net of the two changes: +$1,301.76 − $504 = +$797.76',
          ],
        },
      },
      {
        check: {
          ask: 'The credit is $504, and the window change order is $1,301.76. What is the net change to the contract price?',
          replies: ['+$797.76', '−$797.76', '+$1,805.76', '−$1,805.76'],
          right: 0,
          why: '1,301.76 − 504 = +797.76. The window adds more than the credit takes away, so the price rises by $797.76. Adding the two, $1,805.76, forgets that a credit goes the other way.',
        },
      },
      { say: 'Now the handoff. The estimator’s sheet becomes the project manager’s budget. It is organized by cost code so costs can be tracked against it.' },
      {
        say: 'Many firms use the CSI MasterFormat divisions as cost codes. Each trade has a division number, so costs are comparable job to job.',
        board: {
          title: 'The budget, by cost code (examples)',
          lines: [
            '03  Concrete',
            '06  Wood, plastics, composites',
            '09  Finishes',
            '22  Plumbing     26  Electrical',
          ],
        },
      },
      { say: 'At the handoff you tell the project manager what the number assumes: allowances, risks, exclusions, the subs priced. Ten minutes saves weeks.' },
      { say: 'Keep a log of every change. At the end of the job, the total of all changes tells you how complete the plans were, and how good the estimate was.' },
      { pause: 'Questions on change orders, credits or the handoff? Next you price both a change and a credit, so ask now.' },
      {
        solve: {
          title: 'Price the window change',
          prompt: 'Labor 6 hours at $45. Window $640 plus 7% tax. Header lumber $90. Disposal $40. The contract adds 20% on changes. What is the change order price?',
          answer: 1301.76,
          tolerance: 0.5,
          unit: 'dollars',
          hints: [
            'Window with tax: 640 x 1.07 = 684.80. Labor: 6 x 45 = 270.',
            'Direct = 270 + 684.80 + 90 + 40 = 1,084.80. Then x 1.20.',
          ],
          solution: 'Labor 270 + window 684.80 + lumber 90 + disposal 40 = 1,084.80 direct. With 20%: 1,084.80 x 1.20 = $1,301.76.',
          after: '$1,301.76. Notice the tax was applied to the window before the markup.',
        },
      },
      {
        solve: {
          title: 'Price the credit',
          prompt: 'Dana deletes the whole 30 SF backsplash, priced at $14 per SF. The contract says credits carry the same 20% as changes. What is the credit, in dollars?',
          answer: 504,
          tolerance: 1,
          unit: 'dollars',
          hints: [
            '30 x 14 = 420.',
            '420 x 1.20.',
          ],
          solution: '30 x 14 = $420 direct. With the contract’s 20%: 420 x 1.20 = $504 credit.',
          after: '$504. Follow what your contract says, and apply it the same way every time.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what goes in a change order and what you would tell a project manager at the handoff.',
          example: 'A change order has the work, the price with markup, any time change, and a signature before work starts. At handoff: allowances, risks, exclusions, subs priced.',
        },
      },
    ],
    recap: [
      'A change order is written, priced with the contract’s markup and signed before the extra work starts.',
      'A credit for deleted work is priced by the same rules, and the net change can be up or down.',
      'The estimate becomes the budget, organized by cost code, so spending can be tracked against it.',
      'At handoff, tell the project manager the assumptions, allowances, exclusions and risks behind the number.',
    ],
    words: [
      { term: 'change order', means: 'a signed written change to a contract’s scope and price' },
      { term: 'credit', means: 'a reduction in price for work taken out of the scope' },
      { term: 'cost code', means: 'a number that labels a type of cost so it can be tracked against the budget' },
      { term: 'MasterFormat', means: 'a standard list of construction divisions, such as 03 Concrete and 26 Electrical' },
      { term: 'handoff', means: 'passing the estimate to the project manager, with its assumptions and risks' },
    ],
    homework: {
      deed: 'Price a change order for your own project and write the handoff note',
      how: '1) Take the room proposal you wrote earlier. 2) Invent one change an owner might ask for, such as an extra outlet or a bigger window. 3) Price it: labor hours at a loaded rate, material with tax, then your markup. 4) Price one deletion as a credit. 5) Write the net change. 6) Write a half-page handoff note for a project manager: assumptions, allowances, exclusions and two risks.',
    },
  },
  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'cm201-13',
    title: 'Your project: plan a real room estimate',
    minutes: 12,
    goals: [
      'Choose a real room and write its scope, exclusions and assumptions',
      'Measure it and set up the takeoff sheet',
      'Plan the four sittings of the project, one lesson each',
    ],
    steps: [
      {
        say: 'For the last four lessons you will do one real project, start to finish. You will estimate a refresh of one room in your own home, as a pro would.',
        board: {
          title: 'Your project: a room estimate',
          lines: [
            '13  Plan it: scope, measure, assumptions, sheet',
            '14  Do it: takeoff and pricing',
            '15  Check it: errors, real prices, contingency',
            '16  Show it: proposal, résumé line, interview',
          ],
        },
      },
      { say: 'Why a room? Because every skill in this class shows up in one: quantities, waste, unit prices, labor, tax, checks and a written proposal.' },
      { say: 'The project is an estimate, not a renovation. You do not buy anything or touch a wall. You build the number a contractor would, and you keep the file.' },
      {
        say: 'The room: repaint the walls and lay new floating floor, such as laminate or vinyl plank. It is small enough to finish and big enough to be real.',
        board: {
          title: 'Scope of work (example)',
          lines: [
            'In: prime and paint walls, two coats',
            'In: new floating floor over underlayment',
            'In: remove old floor; haul away',
            'Out: ceiling, trim, furniture, any electrical or plumbing',
          ],
        },
      },
      { say: 'Choose your room today. It may be your bedroom, a living room or a room at a relative’s home with permission. Any room with four walls will do.' },
      {
        check: {
          ask: 'Why does the project write down what is excluded as well as what is included?',
          replies: ['It makes the proposal longer', 'So the price means something against a stated scope', 'To hide costs from the customer', 'It is only for large jobs'],
          right: 1,
          why: 'A price only means something against a stated scope. The exclusions say where the price stops, and stop arguments later.',
        },
      },
      { say: 'Now measure. Use a tape or a phone app and write down length, width, ceiling height, and each door and window, width by height.' },
      {
        say: 'Then write your assumptions at the top of the sheet. The sheet follows them, line by line, and so does anyone who reads it.',
        board: {
          title: 'Assumptions block',
          lines: [
            'Waste: flooring 10%, paint 0%, underlayment 10%',
            'Openings: deduct any of 15 SF or more on paint',
            'Paint: 2 coats at 350 SF per gallon (read the label)',
            'Sales tax: your local rate; price date written down',
          ],
        },
      },
      {
        say: 'Here is the layout of the sheet you will keep building. Lay it out now, so the next lessons only fill it in.',
        board: {
          title: 'The sheet, tab by tab',
          lines: [
            'Tab 1, Assumptions: waste, tax, coverage, rates, dates',
            'Tab 2, Takeoff: item, quantity, unit, waste, order',
            'Tab 3, Pricing: unit price, cost, labor, tax, total',
            'Tab 4, Notes: sources, checks, version list',
          ],
        },
      },
      { say: 'Draw a quick sketch of the room with the dimensions on it. Even on the back of an envelope. A takeoff you cannot trace to a sketch is a guess.' },
      {
        check: {
          ask: 'A room is 12 ft by 15 ft with 8 ft walls. The openings total 50 SF. What is the net wall area?',
          replies: ['432 SF', '382 SF', '482 SF', '180 SF'],
          right: 1,
          why: 'Perimeter = 54 LF, gross wall = 54 x 8 = 432 SF. Subtract 50 SF of openings: 382 SF. The 432 forgot the openings.',
        },
      },
      { say: 'Set up the sheet today too: the assumptions block, columns for item, quantity, unit, waste, order, price and cost, and a total.' },
      { say: 'Fill in only the quantities for now. Prices come in the next lesson. Keeping the steps apart means a mistake in one cannot hide in the other.' },
      { pause: 'Questions about choosing the room or the scope? Plan it well now, because the next three lessons all stand on this one.' },
      { say: 'Save it as room-estimate-v1 with today’s date and your initials. You will make more versions, and you should be able to find the first.' },
      {
        solve: {
          title: 'Net wall area',
          prompt: 'A room is 12 ft x 15 ft with 8 ft walls. A door is 20 SF and two windows are 15 SF each. What is the net wall area to paint?',
          answer: 382,
          unit: 'SF',
          hints: [
            'Perimeter = 2 x (12 + 15) = 54 LF. Gross = 54 x 8.',
            'Gross = 432 SF. Openings = 20 + 15 + 15 = 50 SF.',
          ],
          solution: 'Perimeter 54 LF x 8 ft = 432 SF gross. Openings = 20 + 15 + 15 = 50 SF. Net = 432 − 50 = 382 SF.',
          after: '382 SF. That is your pattern. Do the same with your own room’s numbers.',
        },
      },
      {
        solve: {
          title: 'Flooring boxes',
          prompt: 'The same room is 12 ft x 15 ft. Allow 10% flooring waste. Boxes of laminate cover 20 SF. How many boxes, rounded up?',
          answer: 10,
          unit: 'boxes',
          hints: [
            'Floor = 12 x 15 = 180 SF. Add 10%.',
            '198 SF ÷ 20 = 9.9. Round up.',
          ],
          solution: 'Floor = 180 SF. With 10% waste: 198 SF. 198 ÷ 20 = 9.9 boxes. Round up to 10.',
          after: 'Ten boxes. You will write that quantity in your own sheet in the same way.',
        },
      },
      {
        note: {
          prompt: 'In your own words: which room you chose, what is in and out of your scope, and your key assumptions.',
          example: 'My bedroom: paint walls two coats and lay floating floor. Out: ceiling, trim, furniture. 10% waste on floor, 350 SF per gallon.',
        },
      },
    ],
    recap: [
      'The project is a real estimate of one room: repaint and new floor, in your own home, kept as a file.',
      'Write the scope with inclusions and exclusions, measure every dimension and sketch it.',
      'Put your assumptions at the top: waste, openings rule, coverage, tax and the date.',
      'Lay out the sheet and fill in quantities only. Prices come next lesson.',
    ],
    words: [
      { term: 'project scope', means: 'the written list of what your estimate includes and leaves out' },
      { term: 'assumption', means: 'a rule or number written down so every line uses it the same way' },
      { term: 'takeoff sheet', means: 'the table of items and quantities measured from the room or plans' },
      { term: 'floating floor', means: 'flooring that clicks together and rests on an underlayment, not nailed or glued down' },
    ],
    homework: {
      deed: 'Project step 1: measure your room and write the scope, assumptions and sheet',
      how: '1) Choose the room and sketch it with every dimension. 2) Measure length, width, ceiling height, and each door and window. 3) Write the scope: what is in, what is out. 4) Write the assumptions block at the top of a new sheet in Google Sheets or Excel. 5) Fill in the quantities with formulas: floor SF, net wall SF, paint gallons, flooring boxes. Save it as room-estimate-v1 with the date.',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'cm201-14',
    title: 'Your project: take off and price the room',
    minutes: 13,
    goals: [
      'Price each item from real prices you looked up and dated',
      'Add labor from production rates and a loaded hourly rate',
      'Add tax and total the room estimate on your sheet',
    ],
    steps: [
      {
        say: 'Last time you set up the sheet and the quantities. Today you put prices on them: materials from real stores and labor from production rates.',
        board: {
          title: 'Project step 2: pricing',
          lines: [
            'Material price: from a store site, with the date',
            'Material cost = order quantity x unit price',
            'Labor = hours (quantity ÷ rate) x loaded hourly rate',
            'Tax on materials; total at the bottom',
          ],
        },
      },
      { say: 'Look up three real products on a store website: a plank floor, an underlayment and a gallon of interior paint. Write each price and the date.' },
      { say: 'Prices change and sales come and go. A price without a date is not an estimate input. It is a rumor.' },
      { say: 'Read the package details. The box says how many square feet it covers. The paint can says its coverage. Use those numbers in your sheet, not guesses.' },
      {
        say: 'Here is how the materials build up. These are example prices, so use the ones you find.',
        board: {
          title: 'Materials (example prices)',
          lines: [
            'Flooring: 198 SF x $2.80 = $554.40',
            'Underlayment: 198 SF x $0.35 = $69.30',
            'Paint: 3 gal x $38 = $114.00; primer $30; supplies $40',
            'Materials subtotal = $807.70',
            'Tax at 7%: x 1.07 = $864.24',
          ],
        },
      },
      {
        check: {
          ask: 'Laminate costs $2.80 per SF and you order 198 SF. What does the flooring material cost?',
          replies: ['$504.00', '$554.40', '$5,544.00', '$70.71'],
          right: 1,
          why: '198 x 2.80 = $554.40. The $504 uses the 180 SF of floor and ignores the waste you are really buying.',
        },
      },
      { say: 'Round money only at the end. Keep full figures in the cells and show two decimals, so the total is never off by accumulated pennies.' },
      { say: 'Do not forget small items: primer, tape, drop cloths, disposal. Removing the old floor needs its own labor and dump-fee lines; the example skips them.' },
      { say: 'Notice you price the order quantity, not the net quantity. You pay for the waste, so the waste belongs in the cost.' },
      {
        say: 'Now labor. You will not do the work, but an estimate prices it anyway, so a contractor or you could. Use a production rate and a loaded rate.',
        board: {
          title: 'Labor (example rates)',
          lines: [
            'Floor: 180 SF at 30 SF per labor-hour = 6.0 hr',
            'Paint: 764 SF (2 coats x 382) at 100 SF per hr = 7.64 hr',
            'Total = 13.64 labor-hours',
            'At a loaded $40 per hour: $545.60',
          ],
        },
      },
      {
        say: 'Put the three pieces together on one summary block at the bottom of the sheet, so a reader sees the whole price at a glance.',
        board: {
          title: 'Summary block (example)',
          lines: [
            'Materials with tax: $864.24',
            'Labor: $545.60',
            'Direct total: $1,409.84',
            'Contingency comes next lesson',
          ],
        },
      },
      { say: 'These rates are examples. A cost book or a contractor’s website can give you others. Whatever you use, write the source on the sheet.' },
      {
        check: {
          ask: 'You paint 764 SF in total at a production rate of 100 SF per labor-hour. How many labor-hours?',
          replies: ['0.13', '7.64', '76.4', '764'],
          right: 1,
          why: 'Hours = quantity ÷ rate = 764 ÷ 100 = 7.64. Multiplying instead of dividing gives 76,400, which would be absurd.',
        },
      },
      { pause: 'Questions about prices, production rates or the sheet? You are about to price a room at the materials bench, so ask now.' },
      { say: 'Come to the materials bench. Amos has a price sheet. You will extend the three main items before you do your own.' },
      {
        lab: {
          title: 'Extending the room’s materials',
          at: 2,
          intro: 'Come to the materials bench. Amos has laid out a price sheet for the room: floor, underlayment and paint. You will extend them.',
          steps: [
            {
              do: 'Read the price sheet',
              see: 'Laminate flooring $2.80 per SF; underlayment $0.35 per SF; interior paint $38 per gallon. The room needs 198 SF of each flooring item and 3 gallons of paint.',
            },
            {
              do: 'Extend the laminate',
              ask: '198 SF at $2.80. How much?',
              replies: ['$504.00', '$554.40', '$5,544.00'],
              right: 1,
              why: '198 x 2.80 = $554.40. Check the order of size: about 200 x 3 is $600, so $554 looks right.',
            },
            {
              do: 'Extend the underlayment',
              ask: '198 SF at $0.35. How much?',
              replies: ['$693.00', '$63.00', '$69.30'],
              right: 2,
              why: '198 x 0.35 = $69.30. The $693 has the decimal point in the wrong place, and an order check would catch it: 200 x 0.35 is only about $70.',
            },
            {
              do: 'Extend the paint',
              ask: '3 gallons at $38. How much?',
              replies: ['$114', '$76', '$41'],
              right: 0,
              why: '3 x 38 = $114. That is the line for the walls only; primer and supplies are lines of their own.',
            },
          ],
          record: 'In your own words: why you price the order quantity, not the net quantity.',
          after: 'Quantity, price, extension, order check. Do the same four things on your own sheet.',
        },
      },
      {
        solve: {
          title: 'Materials with tax',
          prompt: 'Flooring $554.40, underlayment $69.30, paint $114.00, primer $30, supplies $40. Sales tax is 7%. What is the materials total, in dollars and cents?',
          answer: 864.24,
          tolerance: 0.5,
          unit: 'dollars',
          hints: [
            'Add the five lines: 554.40 + 69.30 + 114 + 30 + 40.',
            'Subtotal = 807.70. Multiply by 1.07.',
          ],
          solution: '554.40 + 69.30 + 114.00 + 30 + 40 = 807.70. With 7% tax: 807.70 x 1.07 = $864.24.',
          after: '$864.24. Check your sheet’s total against a calculator once, at the end.',
        },
      },
      {
        solve: {
          title: 'Labor for the room',
          prompt: 'Flooring: 180 SF at 30 SF per labor-hour. Painting: 764 SF at 100 SF per labor-hour. The loaded rate is $40 an hour. What is the labor cost?',
          answer: 545.6,
          tolerance: 0.5,
          unit: 'dollars',
          hints: [
            'Floor hours = 180 ÷ 30. Paint hours = 764 ÷ 100.',
            '6.0 + 7.64 = 13.64 hours. Multiply by 40.',
          ],
          solution: 'Floor = 6.0 hr. Paint = 7.64 hr. Total 13.64 hr x $40 = $545.60.',
          after: '$545.60. Even if you do the work yourself, writing a labor line makes the real cost visible.',
        },
      },
      {
        note: {
          prompt: 'In your own words: where each price and rate in your sheet came from, and how you would defend it.',
          example: 'Flooring price from a store website on today’s date; paint coverage from the can. Production rates from a cost guide. Burden is an assumption.',
        },
      },
    ],
    recap: [
      'Price materials from real, dated sources, using the coverage printed on the package.',
      'Price the order quantity, including waste, because you pay for what you buy.',
      'Labor hours = quantity ÷ production rate; cost = hours x a loaded hourly rate.',
      'Add tax to the materials and total the sheet, then write the source of every price on it.',
    ],
    words: [
      { term: 'extension', means: 'quantity multiplied by unit price to get a line’s cost' },
      { term: 'unit price', means: 'the cost of one unit of an item, such as dollars per SF' },
      { term: 'subtotal', means: 'the total of some lines before more are added' },
      { term: 'loaded rate', means: 'an hourly labor rate with payroll costs included' },
      { term: 'source', means: 'where a price or rate came from, written beside it' },
    ],
    homework: {
      deed: 'Project step 2: price your room estimate from real store prices',
      how: '1) Open your room-estimate sheet from last time. 2) Look up real prices on a store website for flooring, underlayment, paint, primer and supplies. Write each price, the product and the date. 3) Extend quantity x price for every line, using the order quantity. 4) Add sales tax. 5) Add labor lines from production rates and a loaded hourly rate; write the source of each rate. 6) Total the sheet and save it as room-estimate-v2.',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'cm201-15',
    title: 'Your project: check and improve the estimate',
    minutes: 12,
    goals: [
      'Run the error checks on your own sheet and fix what you find',
      'Test how much the total moves if waste or prices change',
      'Add a contingency and state your range, not a single guess',
    ],
    steps: [
      {
        say: 'You have a number. Today you try to break it. A good estimator checks, tests and improves before showing anything to anyone.',
        board: {
          title: 'Project step 3: check and improve',
          lines: [
            'Check: rough check, units, order of size',
            'Compare: against real prices and history',
            'Test: what if waste or prices change?',
            'Improve: contingency, a range, fixed errors',
          ],
        },
      },
      { say: 'Start with the checks from unit two. Redo the floor area and the wall area on paper, from your sketch, without looking at the sheet. Do they match?' },
      {
        say: 'Then go down the sheet one mistake at a time: once for units, once for decimals, once for waste and once for items you left out.',
        board: {
          title: 'Your check list',
          lines: [
            'Units: SF, LF, EA, gallons, boxes written on every line',
            'Decimals: does each extension pass an order check?',
            'Waste: counted once, not twice and not never',
            'Missed items: underlayment, primer, supplies, disposal',
          ],
        },
      },
      {
        check: {
          ask: 'A sheet extends 198 SF at $0.35 and shows $693. What is the quickest way to catch it?',
          replies: ['Recalculate it everywhere', 'Ask the store', 'An order check: about 200 x 0.35 is only $70', 'Ignore it; it is small'],
          right: 2,
          why: 'A quick approximation, 200 x 0.35 = 70, tells you $693 is ten times too big. A rough check costs ten seconds and catches a decimal slip.',
        },
      },
      { say: 'Next, compare with the real world. Price the same materials at a second store and see how far apart the two totals are.' },
      {
        say: 'Compare your cost per square foot of floor with a real quote. Many contractors list a typical price per SF, or you can request a free estimate.',
        board: {
          title: 'Compare with the world',
          lines: [
            'Second store: same items, how far apart?',
            'Your cost per SF of floor area = total ÷ 180',
            'A published range or a free written estimate',
            'Gap over about 10%: find out why before trusting either',
          ],
        },
      },
      { say: 'If the gap is an error, fix it and write the fix down. If it is a real difference, write the reason beside the number so nobody has to guess.' },
      { say: 'A gap is not a verdict. A store’s price may be on sale. A contractor’s price includes overhead and profit and yours does not. Name each reason.' },
      {
        check: {
          ask: 'Your total is 40% below a contractor’s free written estimate for the same job. Which reason is most likely?',
          replies: ['The contractor made an error', 'Their price includes overhead and profit, and yours does not', 'Stores are always cheaper', 'Your measurements were wrong by 40%'],
          right: 1,
          why: 'A contractor’s price carries overhead, profit and risk, and often insurance. The gap is partly real. Add those lines to compare like for like.',
        },
      },
      {
        say: 'Now test your sheet. Change waste or a price, and see how far the total moves. That shows which numbers matter and which do not.',
        board: {
          title: 'What if?',
          lines: [
            'Materials +10%: $864.24 → $950.66',
            'Flooring waste 15% instead of 10%: about +$27 with tax',
            'Labor rates +20%: $545.60 → $654.72',
            'Which line moves the total most? Watch that one.',
          ],
        },
      },
      { say: 'Last, a contingency: money for what you cannot see yet. On a clean small job a few percent is common, and more where unknowns are bigger.' },
      { pause: 'Questions on the checks, the comparison or the contingency? Next you run the numbers on a finished sheet, so ask now.' },
      { say: 'Do not treat the contingency as a secret cushion. Show it as its own line, so a reader can see what it covers and argue with it.' },
      { say: 'Then give a range, not a single number. Say ‘about $1,520, likely between $1,400 and $1,700.’ A range is honest, and customers understand it.' },
      { say: 'Save the checked sheet as a new version, and write on it what you changed. Keep v1 and v2. Your file is now an audit trail of how the number improved.' },
      {
        solve: {
          title: 'Add a contingency',
          prompt: 'Materials with tax are $864.24 and labor is $545.60. Add an 8% contingency to the direct total. What is the total, in dollars and cents?',
          answer: 1522.63,
          tolerance: 0.5,
          unit: 'dollars',
          hints: [
            'Direct total = 864.24 + 545.60.',
            '1,409.84 x 1.08.',
          ],
          solution: '864.24 + 545.60 = 1,409.84. With 8% contingency: 1,409.84 x 1.08 = $1,522.63.',
          after: '$1,522.63. Contingency is stated openly, not hidden in the other prices.',
        },
      },
      {
        solve: {
          title: 'Cost per square foot',
          prompt: 'The checked total is $1,522.63 for a 180 SF room. What is the cost per square foot of floor area, to the nearest cent?',
          answer: 8.46,
          tolerance: 0.02,
          unit: 'dollars per SF',
          hints: [
            'Divide the total by the floor area.',
            '1,522.63 ÷ 180.',
          ],
          solution: '1,522.63 ÷ 180 = $8.459, about $8.46 per SF of floor area.',
          after: 'About $8.46 per SF. That is the figure you compare with other people’s numbers.',
        },
      },
      {
        note: {
          prompt: 'In your own words: the checks you ran, what you found and what you changed in your sheet.',
          example: 'I redid the wall area on paper and it matched. I caught a decimal slip in the underlayment line. I added primer and an 8% contingency.',
        },
      },
    ],
    recap: [
      'Redo the quantities from your sketch, then check for one kind of mistake at a time.',
      'Compare your total with a second store, a published range or a free written estimate, and name each reason for a gap.',
      'Test what moves the total: waste, prices and labor rates. Watch the biggest lines.',
      'Add a stated contingency, give a range and save each version with a note of what changed.',
    ],
    words: [
      { term: 'contingency', means: 'money added for risks you can see but cannot yet price' },
      { term: 'sensitivity', means: 'how much the total moves when one number changes' },
      { term: 'range', means: 'a low and a high figure that the real cost is likely to fall between' },
      { term: 'audit trail', means: 'saved versions and notes that show how a number changed' },
    ],
    homework: {
      deed: 'Project step 3: check your estimate and compare it with real prices',
      how: '1) Redo your floor and wall quantities on paper from your sketch and compare. 2) Run the checks: units, decimals, waste, missed items. Fix what you find and write each fix down. 3) Price the same materials at a second store and compare totals. 4) Try the what-if: materials +10%, waste at 15%. 5) Add a contingency of 5 to 10% and write your range. 6) Save it as room-estimate-v3 with a change list.',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'cm201-16',
    title: 'Your project: finish it and show it',
    minutes: 12,
    goals: [
      'Write a one-page proposal from your checked estimate',
      'Describe the project honestly on a résumé and in an interview',
      'Name what to learn next to grow as an estimator',
    ],
    steps: [
      {
        say: 'You have a checked estimate. Today you turn it into something you can show: a one-page proposal, a line for your résumé and a story for an interview.',
        board: {
          title: 'Project step 4: finish and show',
          lines: [
            'A one-page proposal anyone can read',
            'One résumé line, with real numbers',
            'A 60-second interview story',
            'What to learn next',
          ],
        },
      },
      {
        say: 'The proposal is the part the customer reads. It is short, clear and complete. It does not show every line of the sheet.',
        board: {
          title: 'One-page proposal',
          lines: [
            'Project and date; who it is prepared for',
            'Scope: what is included, in a few lines',
            'Exclusions and assumptions in a few lines',
            'Price, how long it holds, how to accept',
          ],
        },
      },
      { say: 'Write it in plain words. A homeowner should not need to know what a takeoff is to understand what they are paying for.' },
      { say: 'Attach the sheet behind it if someone wants the detail. Most customers read the first page only, so the first page has to stand alone.' },
      {
        check: {
          ask: 'Which belongs on the first page of a proposal?',
          replies: ['Every formula in your sheet', 'Your opinion of the customer’s taste', 'Scope, exclusions, price and how long it holds', 'A list of every store you visited'],
          right: 2,
          why: 'The first page states scope, price, exclusions and validity. The formulas and store lists belong in the sheet behind it.',
        },
      },
      { say: 'Now the résumé. Be honest about what this was: a project from a course, not a paid job. A true line about a real project still shows real skill.' },
      {
        say: 'A good résumé line has an action, the tool and a number. Do not claim a job you did not have, or a result you did not measure.',
        board: {
          title: 'The résumé line',
          lines: [
            'Action: built a quantity takeoff and priced estimate',
            'Tool: in Google Sheets, with formulas and a checked total',
            'Number: your real count, such as line items or stores compared',
            'Label it: Course project, not a job',
          ],
        },
      },
      { say: 'Do not say ‘responsible for’ or ‘helped with’. Say what you did. Short, concrete and true is better than long and vague.' },
      {
        check: {
          ask: 'Which résumé line is the best for this project?',
          replies: ['Worked as a professional estimator', 'Responsible for estimates', 'Built a priced room estimate in Google Sheets, checked against two store prices', 'Helped with some construction math'],
          right: 2,
          why: 'It has an action, a tool and something checkable, and it does not claim a job he did not have. The others are false or vague.',
        },
      },
      {
        say: 'For an interview, tell the project as a short story: the problem, what you did, what went wrong, what you learned. Sixty seconds is enough.',
        board: {
          title: 'The 60-second story',
          lines: [
            'Situation: I wanted to price a room remodel',
            'What I did: scope, takeoff, prices, labor, checks',
            'What went wrong: a real slip of yours that a check caught',
            'What I learned: check before showing; state assumptions',
          ],
        },
      },
      { say: 'Keep the file. In a year you can open it, see how you worked, and see how much better your next estimate is. That is how skill builds.' },
      { say: 'Interviewers like a mistake you found and fixed. It shows you check your work, which is exactly what an estimator is paid to do.' },
      { pause: 'Questions about the proposal, the résumé line or the story? Then you write your own line, so ask before we start.' },
      {
        say: 'Where next? Learn a scheduling and cost tool. Real takeoff software such as Bluebeam Revu or PlanSwift measures straight from the plans.',
        board: {
          title: 'What to learn next',
          lines: [
            'Practice: take off real plans from a library or school',
            'Tools: Bluebeam Revu, PlanSwift, Excel or Sheets',
            'Next classes: CM 202 Scheduling, CM 302 Project Management',
            'Credential: ASPE offers a Certified Professional Estimator',
          ],
        },
      },
      { say: 'Jobs often start as assistant estimator, coordinator or project engineer. Learn the trade’s documents and your first real job feels familiar.' },
      {
        code: {
          title: 'Write your résumé line',
          kind: 'write',
          prompt: 'Write one or two sentences for your résumé about the room estimate: an action, the tool, and a number. Label it a course project. Do not claim a job.',
          starter: 'Responsible for helping with estimates.',
          tests: [
            { name: 'One or two sentences', sentences: [1, 2] },
            { name: 'Between 18 and 50 words', words: [18, 50] },
            { name: 'Includes a number', uses: '\\d' },
            { name: 'Mentions the estimate or takeoff', uses: '(estimate|takeoff)', flags: 'i' },
            { name: 'Says it was a course project', uses: 'course project', flags: 'i' },
            { name: 'Avoids ‘responsible for’ and ‘helped’', lacks: '(responsible for|helped)', flags: 'i' },
          ],
          hints: [
            'Start with a verb such as built or priced, not ‘responsible for’.',
            'Name the tool, such as Google Sheets, and give a number such as the line items or stores compared.',
          ],
          solution: 'Course project: built a quantity takeoff and priced estimate for a 180 SF room remodel in Google Sheets, with 12 line items, waste and tax, checked against two store prices.',
          review: 'The professor looks for a clear action verb, a named tool, a checkable number, honest labeling as a course project, and no claim of a paid job.',
          after: 'That line is true, specific and checkable. That is what makes a résumé line work.',
        },
      },
      {
        solve: {
          title: 'If you priced it for a client',
          prompt: 'Your direct total is $1,410. A contractor adds 10% overhead and then 10% profit on the running total. What is the price, to the nearest dollar?',
          answer: 1706,
          tolerance: 1,
          unit: 'dollars',
          hints: [
            '1,410 x 1.10 = 1,551 with overhead.',
            '1,551 x 1.10 = the price.',
          ],
          solution: '1,410 x 1.10 = 1,551. Then x 1.10 = 1,706.10, so about $1,706.',
          after: 'About $1,706. Your sheet’s total was cost. A contractor’s price carries overhead and profit on top.',
        },
      },
      {
        note: {
          prompt: 'In your own words: the 60-second story of your project, including one mistake and what you learned.',
          example: 'I priced a room remodel start to finish. I caught a decimal slip with an order check, and learned to check before sharing a number.',
        },
      },
    ],
    recap: [
      'A one-page proposal states scope, exclusions, assumptions, price, how long it holds and how to accept.',
      'A résumé line has an action, a tool and a number, is labeled a course project, and claims nothing untrue.',
      'Tell the project as a 60-second story with a mistake you caught and what you learned.',
      'Keep growing: real plans, takeoff software, scheduling and project management, and the ASPE credential.',
    ],
    words: [
      { term: 'proposal', means: 'a one-page written offer: scope, price, terms and how to accept' },
      { term: 'portfolio', means: 'a small set of your real work that you can show to others' },
      { term: 'takeoff software', means: 'programs that measure quantities directly from digital plans' },
      { term: 'assistant estimator', means: 'an entry-level estimating job that supports a senior estimator' },
    ],
    homework: {
      deed: 'Project step 4: write your proposal, résumé line and 60-second story',
      how: '1) Take your checked estimate from last time. 2) Write a one-page proposal: project and date, scope, exclusions and assumptions, price with contingency, how long it holds. 3) Write one honest résumé line with an action, a tool and a number, labeled a course project. 4) Write and say aloud your 60-second story. 5) Put the sheet, the proposal and the résumé line in one folder as your portfolio piece. Look up cost estimators in the U.S. Bureau of Labor Statistics’ Occupational Outlook Handbook, read about the job, and note one skill to build next.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A footing is 200 feet long, 18 inches wide and 12 inches deep. How much concrete, in CY, before waste?',
    replies: ['11.1 CY', '300 CY', '100 CY', '8.3 CY'],
    right: 0,
    why: 'Width 18 in = 1.5 ft. Volume = 200 x 1.5 x 1 = 300 cubic feet. 300 ÷ 27 = 11.1 CY. The 300 forgot to convert to yards.',
  },
  {
    ask: 'A wall is 40 feet long with studs 16 inches on center. Before extras at corners and openings, how many studs?',
    replies: ['30', '31', '41', '25'],
    right: 1,
    why: 'Spaces = 40 x 12 ÷ 16 = 30. Studs = spaces + 1 = 31. Thirty forgets the end stud, the fence-post error.',
  },
  {
    ask: 'A takeoff needs 18.2 cubic yards of concrete with waste included. How do you order it?',
    replies: ['Order 18 yards; the missing tenth is just waste', 'Order 17 yards and patch the rest later', 'Order exactly 18.2 so none is left over', 'Round up, say 18.5 yards, as the supplier allows'],
    right: 3,
    why: 'Suppliers sell by the quarter or half yard. Always round up on materials: a short order stops the crew and costs far more than a little extra concrete.',
  },
  {
    ask: 'A 2x6x12 stud-grade board is priced at $720 per thousand board feet. About what does one board cost?',
    replies: ['$4.32', '$43.20', '$8.64', '$86.40'],
    right: 2,
    why: 'Board feet = 2 x 6 x 12 ÷ 12 = 12. Cost = 12 x $720 ÷ 1,000 = $8.64. The price is quoted per thousand board feet.',
  },
  {
    ask: 'Two carpenters spend 6 hours setting 960 SF of sheathing. What is their production rate per labor-hour?',
    replies: ['160 SF', '320 SF', '5,760 SF', '80 SF'],
    right: 3,
    why: 'Labor-hours = 2 x 6 = 12. Rate = 960 ÷ 12 = 80 SF per labor-hour. Using 6 hours gives 160, which treats two people as one.',
  },
  {
    ask: 'A worker earns $25 an hour and the burden is 40%. What loaded rate goes into the estimate?',
    replies: ['$25', '$30', '$35', '$40'],
    right: 2,
    why: 'Loaded rate = 25 x 1.40 = $35 an hour. The wage alone leaves out payroll taxes, insurance and benefits, which are real costs.',
  },
  {
    ask: 'A lift rents for $250 a day or $750 a week. You need it for 4 working days. What is the best choice?',
    replies: ['4 days at $250: $1,000', 'Two days now and two days later', '1 week at $750: cheaper than 4 daily rentals', 'The day and week rates are equal'],
    right: 2,
    why: 'Four days at the daily rate cost $1,000, but the weekly rate is $750. A week often costs less than four or five days, so price every block before choosing.',
  },
  {
    ask: 'Two subs quote the same scope. A is $140,000 with permits excluded ($6,000). B is $144,000 with everything included. Which is lower after leveling?',
    replies: ['A, at $140,000', 'They tie', 'Neither can be compared', 'B: A leveled is $146,000'],
    right: 3,
    why: 'A leveled is 140,000 + 6,000 = $146,000. B is $144,000 complete, so B is lower by $2,000 even though A’s headline was lower.',
  },
  {
    ask: 'Which of these is job overhead (general conditions) and not home office overhead?',
    replies: ['The superintendent’s salary on this site', 'The company’s office rent', 'The estimator’s software subscription', 'The company accountant'],
    right: 0,
    why: 'Job overhead is what this project consumes: the super, trailer, temporary power. Rent, estimating software and accounting belong to the company, and are spread across its jobs.',
  },
  {
    ask: 'A job costs $500,000. To earn a 10% margin on price, what price do you bid?',
    replies: ['$550,000', '$555,556', '$450,000', '$510,000'],
    right: 1,
    why: 'Margin is a share of the price: 500,000 ÷ 0.90 = $555,556. A 10% markup would give $550,000, which is only a 9.09% margin.',
  },
  {
    ask: 'A slab is a 30 ft x 20 ft body plus a 10 ft x 10 ft wing, 6 inches thick. How many cubic yards, before waste?',
    replies: ['13.0 CY', '7.0 CY', '350 CY', '8.6 CY'],
    right: 0,
    why: 'Area = 600 + 100 = 700 SF. Volume = 700 x 0.5 = 350 cubic feet. 350 ÷ 27 = 13.0 CY. The 350 is cubic feet, not yards, and the 8.6 uses 4 inches.',
  },
  {
    ask: 'A house footprint, with overhangs, is 1,200 SF. The roof is 8 in 12 (slope factor 1.202). About how many squares of roof surface, before waste?',
    replies: ['12.0', '16.5', '14.4', '1.4'],
    right: 2,
    why: '1,200 x 1.202 = 1,442 SF, which is 14.4 squares. Using the flat footprint gives 12, which leaves out the slope.',
  },
  {
    ask: 'Net wall area is 600 SF, two coats, and paint covers 300 SF per gallon. How many gallons do you buy?',
    replies: ['2', '4', '6', '8'],
    right: 1,
    why: '600 x 2 = 1,200 SF of coverage. 1,200 ÷ 300 = 4 gallons. Forgetting the second coat gives 2.',
  },
  {
    ask: 'A four-person crew earns $100 an hour in total wages, with 30% burden, and places 65 SF per crew-hour. What is the labor cost per SF?',
    replies: ['$1.54', '$1.50', '$6.50', '$2.00'],
    right: 3,
    why: 'Crew rate = 100 x 1.30 = $130 per crew-hour. 130 ÷ 65 = $2.00 per SF. The $1.54 leaves out the burden.',
  },
  {
    ask: 'A crew normally places 50 SF per crew-hour, but cold weather cuts it to 80%. How many crew-hours do 800 SF take?',
    replies: ['16', '25', '20', '32'],
    right: 2,
    why: 'Adjusted rate = 50 x 0.80 = 40 SF per crew-hour. 800 ÷ 40 = 20 crew-hours. The 16 is the normal-weather answer.',
  },
  {
    ask: 'A kitchen proposal carries a $5,000 cabinet allowance. The owner picks $5,800 cabinets. The shop’s total markup is 25%. How much does the price rise?',
    replies: ['$800', '$1,000', '$1,450', '$5,800'],
    right: 1,
    why: 'The difference is $800. With 25% markup: 800 x 1.25 = $1,000. Passing on only $800 gives away the overhead and profit.',
  },
  {
    ask: 'A: $40,000, excludes $3,000. B: $42,500, complete. C: $38,000, excludes $5,500. Which is the lowest after leveling?',
    replies: ['A, at $40,000', 'C, at $38,000', 'They tie', 'B, at $42,500'],
    right: 3,
    why: 'A leveled is $43,000. C leveled is $43,500. B is $42,500 complete, so B is lowest. The headline low, C, was not.',
  },
  {
    ask: 'A sheet holds 1,000 SF in B2 and 0.08 waste in B1. What does =ROUNDUP(B2*(1+B1)/50,0) show?',
    replies: ['21', '22', '21.6', '20'],
    right: 1,
    why: '1,000 x 1.08 = 1,080. 1,080 ÷ 50 = 21.6. ROUNDUP goes up to 22. INT would give 21, a short order, and ROUND would give 21 whenever the figure ends below .5. Always use ROUNDUP.',
  },
  {
    ask: 'Your project estimate for a room is 40% under the store prices you checked for the same items. What is the first move?',
    replies: ['Be glad you found a bargain', 'Raise the total by 40%', 'Hunt for missed items or a unit slip', 'Delete the store prices'],
    right: 2,
    why: 'A number far from the real world is a question, not a result. Check for a missing item, a decimal slip or a units error before trusting it.',
  },
  {
    ask: 'What belongs on the first page of the project proposal?',
    replies: ['Every formula in the sheet', 'Scope, exclusions, price and how long it holds', 'The names of every store', 'Your opinion of the room'],
    right: 1,
    why: 'A proposal’s first page states scope, exclusions, price and validity so a customer can decide. The formulas live in the sheet behind it.',
  },
];
