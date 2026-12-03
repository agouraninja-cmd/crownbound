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
];
