// SCM 304 — Supply Chain Analytics & Strategy. Professor Ezekiel Mwangangi, the
// Warehouse (the Guild Hall, Goldmark). Forecasting and demand planning (moving
// average, exponential smoothing, MAD and bias, S&OP), network design (the
// factors in a location, the center of gravity, the square-root rule for safety
// stock), the bullwhip effect and coordination (four causes, the fixes, a worked
// amplification), and sustainable and resilient chains (emissions by mode,
// time-to-recover and time-to-survive, expected loss against the cost of a
// second source). Recurring numbers:
//   Forecast: MA3 on 100, 110, 105, 120, 115, 125 → errors 15, 3.33, 11.67, MAD 10.
//   Exponential smoothing α .3: F 100, actual 110 → 103; actual 105 → 103.6.
//   Center of gravity: (10,30)×200, (50,10)×100, (30,50)×300 → (26.7, 36.7).
//   Bullwhip, stock target 2× forecast, sales 100 → 110: orders 130 → 190 → 370.
//   Emissions: 10 t × 800 km truck 0.10 kg → 800 kg; ship 0.015 → 120 kg.
//   Resilience: expected loss 10% × $180,000 = $18,000 against a $12,000 second source.
// Its stations: 0 the demonstration table (the bullwhip crate), 1 the crates and
// pallets (Hadiza), 2 the manifest desk (Marcus: the scanner's log; a bill of
// materials). BUS 201 gives the statistics; SCM 301 the chain and its risks; SCM
// 303 the warehouse and the inventory models. The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'scm304-1',
    title: 'Forecasting and demand planning',
    minutes: 13,
    goals: [
      'Make a moving-average and an exponential-smoothing forecast',
      'Measure forecast error with MAD and spot a bias',
      'Describe how forecasts feed a demand plan',
    ],
    steps: [
      {
        say: 'Welcome to the capstone of the supply chain series. Everything else, what to buy, make and ship, starts with a guess about what customers will want.',
        board: {
          title: 'SCM 304 · Lesson 1: Forecasting',
          lines: [
            'A forecast is a number plus an error',
            'Moving average and exponential smoothing',
            'Error: MAD and bias',
            'From forecast to a demand plan',
          ],
        },
      },
      { say: 'A forecast is never exact. The right question is not whether it is wrong. It is how wrong, and whether it leans one way.' },
      { say: 'Methods are of two kinds. Qualitative ones ask people: sales staff, experts, customers. Quantitative ones use past numbers. A good plan uses both.' },
      {
        say: 'Past demand has a few parts. Learn to see them in a chart of sales.',
        board: {
          title: 'What a demand history holds',
          lines: [
            'Level: the typical amount',
            'Trend: a steady climb or fall',
            'Seasonality: a pattern that repeats, like summer',
            'Noise: random bumps nobody can predict',
          ],
        },
      },
      {
        say: 'The simplest forecast averages the last few weeks. A three-week moving average forecasts next week as the mean of the three latest weeks.',
        board: {
          title: 'Moving average and error',
          lines: [
            'Weeks 1–6 actual: 100, 110, 105, 120, 115, 125',
            'Week 4 forecast: (100+110+105) ÷ 3 = 105. Actual 120.',
            'Error = actual − forecast = 15',
            'Weeks 5 and 6: errors 3.3 and 11.7',
            'MAD = (15 + 3.3 + 11.7) ÷ 3 = 10',
          ],
        },
      },
      { say: 'MAD is the mean absolute deviation: the average size of the errors, ignoring sign. Here the forecast is off by about 10 units a week.' },
      { say: 'A moving average weights old weeks as much as new ones. Exponential smoothing gives recent weeks more say, with one number, alpha.' },
      {
        say: 'The new forecast is alpha times the latest actual, plus one minus alpha times the old forecast. Small alpha is steady. Large alpha reacts fast.',
        board: {
          title: 'Exponential smoothing, alpha = 0.3',
          lines: [
            'New forecast = α × actual + (1 − α) × old forecast',
            'Old forecast 100, actual 110: 0.3×110 + 0.7×100 = 103',
            'Then actual 105: 0.3×105 + 0.7×103 = 103.6',
            'Bigger α follows demand faster and noise too',
          ],
        },
      },
      {
        check: {
          ask: 'A product’s demand jumps up and stays there. Alpha is 0.1 in one forecast and 0.8 in another. Which catches the jump faster?',
          replies: [
            'The 0.1 forecast: it is the steadier one',
            'The 0.8 forecast, though it also chases random noise',
            'Both catch it at the same speed',
          ],
          right: 1,
          why: 'A big alpha puts most weight on the latest number, so it moves fast. The price is that a random bump also moves it.',
        },
      },
      {
        lab: {
          title: 'The scanner’s log',
          at: 2,
          intro: 'Come over to the manifest desk. The brass scanner has printed eight weeks of umbrella sales at one store. Let us build a forecast from it.',
          steps: [
            {
              do: 'Read the printout',
              see: 'Eight weeks of umbrellas sold: 40, 42, 41, 43, 95, 44, 42, 45. Week 5 stands out, far above the rest.',
            },
            {
              do: 'Ask about week 5',
              ask: 'The manager says a TV ad ran in week 5. What should the forecaster do with the 95?',
              replies: [
                'Take 95 as the new normal and forecast near it',
                'Note it as a one-time promotion and keep it from lifting the baseline',
                'Throw away weeks 1 to 4',
              ],
              right: 1,
              why: 'The 95 has a known cause that will not repeat. Flag the promotion, adjust the baseline, and plan the next ad on its own.',
            },
            {
              do: 'Average the last three weeks',
              ask: 'The last three weeks sold 44, 42 and 45. What is the three-week moving average?',
              replies: ['42.0', '43.7', '44.5'],
              right: 1,
              why: '(44 + 42 + 45) ÷ 3 = 131 ÷ 3 = 43.7. That is next week’s forecast.',
            },
            {
              do: 'Look at the days of the week',
              see: 'Split by day, Saturdays run about twice a weekday. A weekly number hides this, so the store’s staffing and stock need a day-of-week pattern as well.',
            },
          ],
          record: 'In your own words: why should a known one-time event be taken out of the history before forecasting?',
          after: 'The scanner’s data is the starting point. Cleaning it, flagging events and finding the pattern is most of the job.',
        },
      },
      {
        say: 'Now a second error measure. MAD hides direction. Bias is the average of the signed errors, actual minus forecast.',
        board: {
          title: 'Bias',
          lines: [
            'Bias = average of (actual − forecast)',
            'Positive: forecasts too low, so you run short',
            'Negative: forecasts too high, so you pile up stock',
            'A good forecast has bias near zero',
          ],
        },
      },
      {
        check: {
          ask: 'Forecasts were 120, 110, 130 and actuals were 100, 105, 115. What is the bias, as actual minus forecast?',
          replies: [
            '−13.3: forecasts were too high every week',
            '+13.3: forecasts were too low',
            '0: the errors cancel out',
          ],
          right: 0,
          why: 'Errors: −20, −5, −15. Their average is −13.3. Every forecast was above the actual, so the planner overestimated and stock piled up.',
        },
      },
      {
        solve: {
          title: 'Mean absolute deviation',
          prompt: 'Four weeks of forecasts were 50, 60, 55 and 65. The actual sales were 56, 57, 63 and 64. What is the MAD?',
          answer: 4.5,
          tolerance: 0.05,
          unit: 'units',
          hints: [
            'Find the error for each week as actual minus forecast, then drop the signs.',
            'The errors are 6, −3, 8 and −1. Their sizes are 6, 3, 8 and 1. Add and divide by 4.',
          ],
          solution: 'Errors = 56−50 = 6, 57−60 = −3, 63−55 = 8, 64−65 = −1. Absolute errors: 6, 3, 8, 1. Sum = 18. MAD = 18 ÷ 4 = 4.5 units.',
          after: 'The bias here is +2.5, a little low. MAD and bias together tell more than either alone.',
        },
      },
      { say: 'One more rule. A forecast for a whole product line beats one for a single color and size, and a forecast for next week beats one for next year.' },
      {
        say: 'Companies turn forecasts into a plan in a monthly meeting, sales and operations planning, or S&OP. Sales, supply and finance agree on one number.',
        board: {
          title: 'S&OP: one set of numbers',
          lines: [
            'Demand review: what will we sell?',
            'Supply review: what can we make and ship?',
            'Close the gap: overtime, stock, or say no',
            'One plan that everyone follows',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words: why measure a forecast’s error and its bias?',
          look: ['error', 'bias', 'MAD', 'too high', 'too low'],
          model: 'The error tells you how far off the forecast typically is, so you can size a buffer. Bias tells you whether it leans one way. A forecast that is always high stacks up stock, and one that is always low causes shortages.',
        },
      },
      { pause: PAUSE },
      { say: 'So today in one line: forecast from clean history, report the error with the number, and watch for bias.' },
    ],
    recap: [
      'A forecast is a number with an error. Use judgment and numbers together.',
      'A moving average uses equal weights. Exponential smoothing weights recent data more, by alpha.',
      'MAD is the average size of the errors. Bias is the average signed error and shows which way it leans.',
      'S&OP is the monthly meeting where sales, supply and finance agree on one plan.',
    ],
    words: [
      { term: 'forecast', means: 'an estimate of future demand' },
      { term: 'moving average', means: 'the mean of the latest few periods, used as the next forecast' },
      { term: 'exponential smoothing', means: 'a forecast that weights recent data more, using a smoothing number alpha' },
      { term: 'MAD', means: 'mean absolute deviation: the average size of the forecast errors' },
      { term: 'bias', means: 'the average signed forecast error; it shows a lean to high or low' },
      { term: 'seasonality', means: 'a pattern in demand that repeats each year, week or day' },
      { term: 'S&OP', means: 'sales and operations planning: the monthly process that sets one demand and supply plan' },
    ],
    homework: {
      deed: 'Forecast something from your own history and score the error',
      how: 'Pick a number you can track weekly, such as your spending on food, steps or hours of study. Write down eight weeks of it. Forecast weeks 4 to 8 with a three-week moving average, then work out the error for each week, the MAD and the bias. Write one line about what the bias says.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'scm304-2',
    title: 'Network design and where to build',
    minutes: 13,
    goals: [
      'List the factors that decide where a plant or warehouse goes',
      'Find a center of gravity from demand points and volumes',
      'Explain why fewer warehouses hold less safety stock',
    ],
    steps: [
      {
        say: 'Where you put a factory or warehouse is a ten-year decision. Once the concrete is poured, it is very costly to move. So we use numbers.',
        board: {
          title: 'SCM 304 · Lesson 2: Network design',
          lines: [
            'Factors: cost, access, risk, people',
            'Weight-losing and weight-gaining goods',
            'Center of gravity',
            'How many sites? The square-root rule',
          ],
        },
      },
      { say: 'A network is the set of plants, warehouses and the lanes between them. Design asks: how many sites, where, and what does each one do?' },
      {
        say: 'The factors fall in groups. No site wins on all of them, so the weights depend on the business.',
        board: {
          title: 'What decides a location',
          lines: [
            'Cost: land, labor, energy, taxes and incentives',
            'Access: nearness to customers and suppliers, ports, highways',
            'Risk: floods, politics, a single point of failure',
            'People: skills and the labor supply',
          ],
        },
      },
      { say: 'Here is an old rule of thumb. Look at what the process does to weight and bulk. It tells you which end of the chain to sit near.' },
      {
        say: 'If the process loses weight, build near the source. If it gains bulk or weight, build near the customer.',
        board: {
          title: 'Weight-losing against weight-gaining',
          lines: [
            'Sugar: roughly 6 to 7 tons of beets make 1 ton of sugar',
            'Build near the beet fields; ship the light sugar',
            'Bottled drinks: mostly water, bulky to ship',
            'Bottle near the customers; ship the concentrate',
          ],
        },
      },
      {
        check: {
          ask: 'A mill turns heavy ore into a much lighter metal. Where does the rule of thumb put the mill?',
          replies: [
            'Near the customers, since metal is valuable',
            'It makes no difference where',
            'Near the mine, where the ore is',
          ],
          right: 2,
          why: 'The process loses weight, so shipping the ore far costs a lot. Build near the mine and ship the lighter product.',
        },
      },
      {
        say: 'To place one warehouse among customers, the center of gravity method finds the spot nearest the most volume. Weight each point by its demand.',
        board: {
          title: 'Center of gravity',
          lines: [
            'x = Σ(volume × x) ÷ Σ(volume), same for y',
            'Stores: (10,30) vol 200 · (50,10) vol 100 · (30,50) vol 300',
            'x = (2,000 + 5,000 + 9,000) ÷ 600 = 26.7',
            'y = (6,000 + 1,000 + 15,000) ÷ 600 = 36.7',
            'Start the search near (26.7, 36.7)',
          ],
        },
      },
      { say: 'Notice the answer leans toward the big store at (30, 50), because it ships the most. The center is pulled toward the heavy demand.' },
      { say: 'This is a starting point. The spot may be in a lake or on a hillside. Then you look at real roads, land and costs nearby.' },
      {
        check: {
          ask: 'The center of gravity falls in the middle of a lake. What should you do?',
          replies: [
            'Build a dock there and use the lake',
            'Treat it as a starting zone, then check real roads, land and costs',
            'Drop the method; it has failed',
          ],
          right: 1,
          why: 'The method only tells you where demand pulls. The real site comes from nearby usable land, roads and prices.',
        },
      },
      {
        solve: {
          title: 'Where does the warehouse go?',
          prompt: 'Three stores are at map points A (20, 20) volume 100, B (60, 20) volume 300 and C (40, 60) volume 100. What is the x coordinate of the center of gravity?',
          answer: 48,
          hints: [
            'Multiply each store’s x by its volume, add the three products, and divide by the total volume of 500.',
            'The products are 2,000, 18,000 and 4,000. Their sum is 24,000. Divide by 500.',
          ],
          solution: 'x = (20 × 100 + 60 × 300 + 40 × 100) ÷ (100 + 300 + 100) = (2,000 + 18,000 + 4,000) ÷ 500 = 24,000 ÷ 500 = 48. (The y coordinate is 28.)',
          after: 'B holds most of the demand, so the center sits close to it. It is at (48, 28).',
        },
      },
      { say: 'Now the question of how many warehouses. More sites bring the goods closer, so delivery is faster and cheaper per order. But there is a catch.' },
      {
        say: 'Each site needs its own safety stock. The total does not just add up. For equal sites it grows with the square root of the number of sites.',
        board: {
          title: 'The square-root rule',
          lines: [
            'Total safety stock grows with √(number of sites)',
            '1 warehouse holds 1,000 units of safety stock',
            '4 equal warehouses hold about 1,000 × √4 = 2,000',
            '9 equal warehouses hold about 3,000',
            'Delivery cost falls; stock cost rises',
          ],
        },
      },
      { say: 'So the best number of sites balances two lines. Transport falls as you add sites. Stock and building costs rise. The lowest total is the answer.' },
      {
        check: {
          ask: 'A firm has four equal warehouses and merges them into one. By the square-root rule, what happens to total safety stock?',
          replies: [
            'It falls by half',
            'It falls to a quarter',
            'It stays the same',
          ],
          right: 0,
          why: 'Total safety stock scales with √N. Going from 4 sites to 1 changes √4 = 2 into √1 = 1, so it falls by half. It also slows delivery to some customers.',
        },
      },
      { say: 'Real network design uses software with thousands of customers. But the questions are these, and the logic is the one you just did by hand.' },
      {
        note: {
          prompt: 'Think of a store, a clinic or a gym near you. Write why you think it stands where it does, using two or three of the factors.',
          example: 'The gym sits near a bus stop and a big apartment block: access.',
        },
      },
      { pause: PAUSE },
      { say: 'So today in one line: let weight and demand pull the site, then let real costs and risks have the last word.' },
    ],
    recap: [
      'Location depends on cost, access, risk and people, weighted by the business.',
      'Weight-losing processes sit near the source; weight-gaining ones near the customer.',
      'The center of gravity weights each demand point by its volume, and gives a starting zone, not a final site.',
      'Total safety stock rises with the square root of the number of sites, so more sites cost more stock.',
    ],
    words: [
      { term: 'network design', means: 'deciding the number, place and role of plants and warehouses' },
      { term: 'center of gravity', means: 'the point found by weighting demand locations by their volume' },
      { term: 'weight-losing', means: 'a process that makes a lighter product, so it is built near the source' },
      { term: 'square-root rule', means: 'total safety stock rises with the square root of the number of equal sites' },
      { term: 'single point of failure', means: 'one site or supplier whose loss would stop the chain' },
    ],
    homework: {
      deed: 'Find the center of gravity of five places you go to',
      how: 'On a map, mark five places you visit and how often you go in a month. Lay a grid over the map, read each place’s x and y, weight by trips, and work out the center of gravity. Compare it with where you live and write one line about what it would mean for a store.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'scm304-3',
    title: 'The bullwhip effect and coordination',
    minutes: 14,
    goals: [
      'Explain how a small change in sales grows as it moves back the chain',
      'Name the four causes of the bullwhip effect',
      'Choose actions that reduce it',
    ],
    steps: [
      {
        say: 'Look at the bullwhip crate on the table. Flick a whip at the handle and the tip cracks far harder. A supply chain does the same with orders.',
        board: {
          title: 'SCM 304 · Lesson 3: The bullwhip effect',
          lines: [
            'Small swings at the shop become big ones upstream',
            'Four causes',
            'Fixes: share data, smooth orders, steady prices',
            'Coordination across firms',
          ],
        },
      },
      { say: 'Researchers described it in the 1990s from real data. Diaper sales were steady, since babies use them steadily, yet orders to the factory swung.' },
      { say: 'The effect is that orders are more variable than sales, and the variability gets worse at each step toward the factory. Nobody planned it.' },
      {
        say: 'Each link makes a sensible decision. It forecasts from the orders it receives, and holds stock to cover them. Put those together and watch.',
        board: {
          title: 'The rule each link follows',
          lines: [
            'Forecast = the latest demand it sees',
            'Target stock = 2 × forecast',
            'Order = demand + the change in target stock',
            'Each link sees only the orders from the next one down',
          ],
        },
      },
      {
        lab: {
          title: 'The chain on the table',
          at: 0,
          intro: 'Come over to the demonstration table. Four crates stand in a row: shop, retailer, distributor and factory. Let us run one week.',
          steps: [
            {
              do: 'Set the steady state',
              see: 'Shoppers buy 100 a week. Every link holds 2 weeks of stock, 200, and every link orders 100 a week. The chain is calm.',
            },
            {
              do: 'Shoppers buy 110 this week',
              see: 'A 10% rise in sales. The retailer now forecasts 110 and wants 220 in stock. That is 20 more than it held.',
            },
            {
              do: 'Work out the retailer’s order',
              ask: 'The retailer must cover this week’s sales and add the extra 20. What does it order?',
              replies: ['110', '120', '130'],
              right: 2,
              why: 'Order = demand + change in target stock = 110 + 20 = 130. A 10% rise in sales is already a 30% rise in orders.',
            },
            {
              do: 'Work out the distributor’s order',
              ask: 'The distributor sees 130, forecasts 130 and wants 260 in stock, up from 200. What does it order?',
              replies: ['130', '160', '190'],
              right: 2,
              why: 'Order = 130 + (260 − 200) = 190. The 30% jump has become 90%.',
            },
            {
              do: 'Read the factory’s order',
              see: 'The factory sees 190, wants 380 in stock, up from 200, and orders 190 + 180 = 370. A 10% change in sales became a 270% jump at the factory.',
            },
            {
              do: 'Show every link the real sales',
              see: 'If each link planned from the shoppers’ real 110 instead of its neighbor’s orders, the swings would shrink a lot. Seeing the real demand is the cure.',
            },
          ],
          record: 'In your own words: why does each link’s sensible decision still produce a wild swing at the factory?',
          after: 'No one was foolish. Each link just saw a bigger swing than the one before and reacted to it.',
        },
      },
      {
        say: 'We can measure it. The bullwhip ratio is the variance of a link’s orders divided by the variance of the demand it sees. Above one means amplification.',
        board: {
          title: 'The bullwhip ratio',
          lines: [
            'Ratio = variance of orders ÷ variance of demand',
            'Ratio of 1: no amplification. Above 1: a bullwhip.',
            'Demand standard deviation 10, orders 25',
            'Ratio = 25² ÷ 10² = 625 ÷ 100 = 6.25',
          ],
        },
      },
      {
        say: 'Four causes explain most of it. Each one has a fix.',
        board: {
          title: 'Four causes and their fixes',
          lines: [
            'Reading orders as demand → share real sales data',
            'Order batching → smaller, more frequent orders',
            'Price swings, forward buying → steady everyday prices',
            'Rationing and gaming → allocate by past sales',
          ],
        },
      },
      {
        check: {
          ask: 'A shop sells a steady 50 a day, but orders arrive from it in one lump every month. Which cause is this?',
          replies: [
            'Order batching: lumps of orders hide smooth sales',
            'Price swings',
            'Rationing and gaming',
          ],
          right: 0,
          why: 'The shop orders in big lumps to save order costs, so the supplier sees spikes and gaps though sales are smooth. That is batching.',
        },
      },
      { say: 'Length matters too. The longer an order takes to arrive, the bigger the cushion each link holds, and the bigger the cushion, the bigger the swing.' },
      { say: 'Price promotions add to it. A supplier runs a sale, shops buy months ahead, then stop buying. Orders swing; shoppers’ demand does not.' },
      { say: 'Rationing causes it as well. When a hot item is short, buyers order more than they need, expecting a cut. Then demand eases and the orders vanish.' },
      { say: 'Notice that all four causes are rational for the firm that does them. That is why the cure is a deal between firms, not a lecture to one.' },
      {
        say: 'Fixes come from coordination. Firms agree to act as one chain, not as separate guessers.',
        board: {
          title: 'Coordination tools',
          lines: [
            'Share point-of-sale data up the chain',
            'Vendor-managed inventory: the supplier plans the stock',
            'Collaborative planning and forecasting (CPFR)',
            'Shorter lead times; a buyback for unsold stock',
          ],
        },
      },
      {
        check: {
          ask: 'Which single action best tames a bullwhip in a chain?',
          replies: [
            'Each link adds a larger safety cushion',
            'Every link sees the shoppers’ actual sales data',
            'Every link orders less often, in bigger lots',
          ],
          right: 1,
          why: 'The swing starts because each link reacts to its neighbor’s orders. Sharing real sales gives all of them the same truth. Bigger cushions and bigger lots make it worse.',
        },
      },
      {
        solve: {
          title: 'The distributor’s order',
          prompt: 'Each link forecasts the demand it sees and holds 1.5 weeks of that demand as stock. Shoppers’ sales rise from 100 to 120. The retailer orders 150. What does the distributor order?',
          answer: 225,
          unit: 'units',
          hints: [
            'The distributor sees demand of 150, so its target stock moves from 1.5 × 100 to 1.5 × 150.',
            'Target goes from 150 to 225, a change of 75. Order = demand + change in target stock.',
          ],
          solution: 'Retailer check: target 1.5 × 120 = 180, up 30 from 150, so it orders 120 + 30 = 150. Distributor: demand 150, target 1.5 × 150 = 225, up 75 from 150. Order = 150 + 75 = 225.',
          after: 'Sales rose 20%, the retailer’s orders 50%, and the distributor’s 125%.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what is the bullwhip effect, and what is the one thing that most reduces it?',
          look: ['orders', 'variability', 'upstream', 'share', 'demand data'],
          model: 'The bullwhip effect is orders getting more variable, not less, as they move back the chain from the shopper to the factory. Sharing the real sales data so every link plans from the same demand is the best single fix.',
        },
      },
      { pause: PAUSE },
      { say: 'So today in one line: swings grow because each link reacts to the last, and the cure is a chain that sees real demand together.' },
    ],
    recap: [
      'The bullwhip effect: orders vary more than sales, and the swings grow at each step upstream.',
      'Four causes: reading orders as demand, batching, price swings and forward buying, and rationing with gaming.',
      'The bullwhip ratio is variance of orders ÷ variance of demand. Above 1 means amplification.',
      'Share real sales data, use vendor-managed inventory, order in smaller lots, keep prices steady and cut lead times.',
    ],
    words: [
      { term: 'bullwhip effect', means: 'the growth of order swings as they move back from shoppers to the factory' },
      { term: 'order batching', means: 'ordering in infrequent lumps rather than steadily' },
      { term: 'forward buying', means: 'buying extra at a low promotional price, then not buying later' },
      { term: 'vendor-managed inventory', means: 'an arrangement where the supplier plans and refills the buyer’s stock' },
      { term: 'CPFR', means: 'collaborative planning, forecasting and replenishment: partners planning together from shared data' },
      { term: 'point of sale (POS)', means: 'the checkout record of what actually sold' },
    ],
    homework: {
      deed: 'Play the free online Beer Distribution Game or run it with paper',
      how: 'Search for an online version of the Beer Distribution Game, a classroom exercise made at MIT in the 1960s, and play one round in each chain role if you can. If you cannot find one, use paper: three friends or three columns, each ordering from the next. Write down what happened to orders as they moved back, and which of the four causes you saw.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'scm304-4',
    title: 'Sustainable and resilient supply chains',
    minutes: 14,
    goals: [
      'Estimate a shipment’s carbon emissions by mode',
      'Find the single points of failure in a chain',
      'Weigh the cost of a safeguard against the expected loss',
    ],
    steps: [
      {
        say: 'Two big questions face every chain now. Can it keep going when something breaks? And can it keep going without damaging the planet?',
        board: {
          title: 'SCM 304 · Lesson 4: Resilient and sustainable chains',
          lines: [
            'Resilience: surviving a surprise',
            'Sustainability: lasting without harm',
            'Emissions by mode, and the three scopes',
            'Expected loss against the cost of a safeguard',
          ],
        },
      },
      { say: 'Surprises happened. An earthquake and tsunami hit Japan in 2011 and shut the plants that made certain parts, so carmakers worldwide slowed or stopped.' },
      { say: 'In March 2021 a container ship ran aground and blocked the Suez Canal for about six days. Hundreds of ships waited. One accident held up world trade.' },
      {
        say: 'For years chains were built lean: little stock, few suppliers, lowest cost. Lean works until it breaks. Resilience pays a little for that day.',
        board: {
          title: 'Ways to build resilience',
          lines: [
            'Redundancy: extra stock, spare capacity, a second source',
            'Flexibility: parts that two plants can make',
            'Visibility: know your suppliers’ suppliers',
            'Plan: practice the bad day before it comes',
          ],
        },
      },
      { say: 'Two numbers guide the plan. Time to recover is how long a failed site takes to return. Time to survive is how long your stock and backups can hold.' },
      {
        lab: {
          title: 'The bill of materials',
          at: 2,
          intro: 'Come over to the manifest desk. Marcus has the bill of materials for a bike light. We will look for the weak spot.',
          steps: [
            {
              do: 'Read the bill of materials',
              see: 'Shell: three plants make it. LED: two plants. Circuit board: one plant in one city, and no backup supplier is qualified.',
            },
            {
              do: 'Find the weak spot',
              ask: 'Which part is the biggest risk to the chain?',
              replies: ['The shell', 'The LED', 'The circuit board'],
              right: 2,
              why: 'The board has one source in one place, so one flood or fire stops every light. That is a single point of failure.',
            },
            {
              do: 'Test a flood',
              ask: 'The board plant floods. It needs 10 weeks to recover and your stock lasts 3 weeks. How many weeks are you short?',
              replies: ['3', '7', '10'],
              right: 1,
              why: 'Time to recover is 10, time to survive is 3. The gap is 10 − 3 = 7 weeks of missing boards.',
            },
            {
              do: 'Price a safeguard',
              ask: 'A second board maker costs $12,000 a year. A flood costs $180,000 and has a 10% chance each year. Is it worth it?',
              replies: [
                'Yes: the expected loss of $18,000 a year is more than $12,000',
                'No: 10% is too small to matter',
                'No: only certain losses count',
              ],
              right: 0,
              why: 'Expected loss = 0.10 × $180,000 = $18,000 a year. The safeguard costs $12,000, so it pays if it truly prevents the loss. A rare event can still cost the most.',
            },
          ],
          record: 'In your own words: how would you find the single points of failure in a product you use?',
          after: 'Marcus pencils two fixes: qualify a second maker, or hold more boards. Neither is free, so the numbers pick one.',
        },
      },
      {
        say: 'Let us put numbers on a shortage. You sell a part that earns margin each week. A gap between recovery and survival is lost margin.',
        board: {
          title: 'Cost of a gap',
          lines: [
            'Time to recover 6 weeks, time to survive 4 weeks',
            'Gap = 6 − 4 = 2 weeks without supply',
            'Weekly demand 200 units, margin $10 a unit',
            'Lost margin = 2 × 200 × $10 = $4,000',
          ],
        },
      },
      {
        solve: {
          title: 'A seven-week outage',
          prompt: 'A single supplier of a part is out for 7 weeks. Your stock covers 4 weeks of demand. Weekly demand is 500 units and you earn $12 a unit. What margin do you lose?',
          answer: 18000,
          unit: 'dollars',
          accept: ['$18,000', '18,000'],
          hints: [
            'First find how many weeks you have no supply: the outage minus the weeks your stock covers.',
            'The gap is 7 − 4 = 3 weeks. Multiply by 500 units and $12.',
          ],
          solution: 'Gap = 7 − 4 = 3 weeks. Lost units = 3 × 500 = 1,500. Lost margin = 1,500 × $12 = $18,000.',
          after: 'Add the customers who do not come back, and the true loss is bigger. That is what a safeguard is for.',
        },
      },
      {
        check: {
          ask: 'A plant has a 5% yearly chance of a $400,000 outage. A safeguard that prevents it costs $30,000 a year. What should you conclude?',
          replies: [
            'Buy it, because $400,000 is a huge loss',
            'On cost alone, skip it: the expected loss is $20,000, less than $30,000',
            'Buy it, because $20,000 is more than $30,000',
          ],
          right: 1,
          why: 'Expected loss = 0.05 × $400,000 = $20,000, less than $30,000. On cost alone, skip it, unless a shutdown would also cost customers or life and safety.',
        },
      },
      {
        say: 'Now the planet. The standard way to count a company’s greenhouse gases sorts them into three scopes.',
        board: {
          title: 'The three scopes',
          lines: [
            'Scope 1: from the company’s own fuel and vehicles',
            'Scope 2: from the electricity it buys',
            'Scope 3: all else in its chain: suppliers, shipping, use',
            'For many firms, scope 3 is the largest part',
          ],
        },
      },
      {
        say: 'Transport emissions are weight times distance times a factor for the mode. Real factors come from published databases. These round ones are practice.',
        board: {
          title: 'Emissions of a shipment',
          lines: [
            'kg CO₂e = tonnes × km × factor',
            'Practice factors: truck 0.10, ship 0.015 kg per tonne-km',
            '10 t × 800 km by truck: 10 × 800 × 0.10 = 800 kg',
            '10 t × 800 km by ship: 10 × 800 × 0.015 = 120 kg',
          ],
        },
      },
      { say: 'Air is higher still, many times the truck per tonne-km. So moving goods by sea, rail and full trucks is one of the quickest ways to cut a footprint.' },
      { say: 'But do not guess. A nearby supplier is not always greener. For many foods, how it is grown matters far more than how far it travels.' },
      {
        check: {
          ask: 'Using the practice factor of 0.015 kg per tonne-km for ships, how much CO₂e does 5 tonnes shipped 2,000 km produce?',
          replies: ['150 kg', '15 kg', '1,500 kg', '10,000 kg'],
          right: 0,
          why: '5 × 2,000 × 0.015 = 150 kg. Multiply tonnes, kilometers and the factor. 1,500 would be a slip of a decimal place.',
        },
      },
      { say: 'The circular idea closes the loop. Instead of make, use, throw away, goods are repaired, reused, remade or recycled. Returns from last class feed it.' },
      { say: 'Design for this up front. A product that comes apart in one step is easier to repair, and one made of one material is easier to recycle.' },
      {
        note: {
          prompt: 'Pick a product you use. Write its single points of failure, and one thing that could make its chain greener.',
          example: 'Phone: one chip maker is a weak spot. Take-back could cut waste.',
        },
      },
      { pause: PAUSE },
      { say: 'So today in one line: protect the chain with options priced by expected loss, and count its footprint across all the scopes.' },
    ],
    recap: [
      'Lean chains are cheap until they break. Resilience adds redundancy, flexibility, visibility and practice.',
      'The gap in a disruption is time to recover minus time to survive. Lost margin = gap × weekly demand × margin.',
      'Weigh a safeguard by expected loss: probability × cost of the event, set against its yearly price.',
      'Count emissions across three scopes. Transport emissions = tonnes × km × factor, and the mode matters most.',
    ],
    words: [
      { term: 'resilience', means: 'the ability of a chain to keep working through and recover from a disruption' },
      { term: 'time to recover', means: 'how long a failed site takes to return to normal' },
      { term: 'time to survive', means: 'how long a chain can meet demand after a failure, using stock and other sources' },
      { term: 'expected loss', means: 'the chance of an event times its cost' },
      { term: 'scope 3 emissions', means: 'greenhouse gases from a company’s suppliers, shipping and the use of its products' },
      { term: 'circular economy', means: 'a system where goods are repaired, reused, remade and recycled instead of discarded' },
    ],
    homework: {
      deed: 'Map the chain of one product and name its weakest link',
      how: 'Choose a product you own, such as a pair of shoes or a phone. Look up where its brand says it is made, and find what you can about where its main parts come from. Draw the chain on paper with arrows. Mark every point with only one known source and write which would hurt most if it failed and why.',
    },
  },
];

export const EXAM = [
  {
    ask: 'Forecasts of 27, 31 and 30 were made for actuals of 30, 28 and 35. What is the MAD?',
    replies: ['3.0', '3.7', '4.3', '11.0'],
    right: 1,
    why: 'Errors: 3, −3, 5. Sizes 3, 3, 5 add to 11. MAD = 11 ÷ 3 = 3.7 units.',
  },
  {
    ask: 'Using exponential smoothing with alpha 0.4, last forecast 50 and actual demand 60, what is the new forecast?',
    replies: ['52', '56', '54', '58'],
    right: 2,
    why: 'New forecast = 0.4 × 60 + 0.6 × 50 = 24 + 30 = 54. It moves 40% of the way from 50 toward 60.',
  },
  {
    ask: 'A forecaster’s average error, computed as actual minus forecast, is +12 units a week. What does this show?',
    replies: [
      'The forecasts run too high',
      'The forecasts are accurate',
      'The forecasts are too low, a bias that causes shortages',
      'The forecasts have no error',
    ],
    right: 2,
    why: 'A positive actual-minus-forecast means demand beat the forecast on average. Forecasts lean low, so the firm runs short.',
  },
  {
    ask: 'Two stores are at (10, 10) with volume 3 and (50, 10) with volume 1. What is the x coordinate of the center of gravity?',
    replies: ['30', '25', '40', '20'],
    right: 3,
    why: 'x = (10 × 3 + 50 × 1) ÷ (3 + 1) = 80 ÷ 4 = 20. It sits closer to the bigger store.',
  },
  {
    ask: 'A firm replaces nine equal regional warehouses with one. By the square-root rule, what happens to total safety stock?',
    replies: [
      'It falls to one third',
      'It falls to one ninth',
      'It stays the same',
      'It falls by about 10%',
    ],
    right: 0,
    why: 'Total safety stock scales with √N. √9 = 3 and √1 = 1, so it falls to one third. Customers farther from the one site may wait longer.',
  },
  {
    ask: 'A plant bottles a drink that is mostly water and bulky to ship. Where does the rule of thumb put the plant?',
    replies: [
      'Near the customers',
      'Near the source of the flavor concentrate',
      'On a remote island',
      'Next to the ocean',
    ],
    right: 0,
    why: 'The product gains bulk and weight in the process, so ship the light concentrate far and bottle near the customers.',
  },
  {
    ask: 'Each link holds 2 weeks of its demand as stock. Sales rise from 50 to 60, and the retailer forecasts 60. What does the retailer order?',
    replies: ['60', '70', '100', '80'],
    right: 3,
    why: 'Target stock moves from 100 to 120, up 20. Order = 60 + 20 = 80. A 20% rise in sales is a 60% rise in the order.',
  },
  {
    ask: 'Which action does most to reduce the bullwhip effect?',
    replies: [
      'Sharing actual point-of-sale data with every link',
      'Holding bigger safety stocks at every link',
      'Ordering monthly instead of weekly',
      'Running frequent price promotions',
    ],
    right: 0,
    why: 'Each link reacts to its neighbor’s orders. Common sales data removes the guesswork. Larger lots and promotions add to the swings.',
  },
  {
    ask: 'A sole supplier is out for 9 weeks. Stock covers 6 weeks. Weekly demand is 100 units at $20 margin. What margin is lost?',
    replies: ['$4,000', '$18,000', '$12,000', '$6,000'],
    right: 3,
    why: 'Gap = 9 − 6 = 3 weeks. Lost units = 300. Lost margin = 300 × $20 = $6,000.',
  },
  {
    ask: 'Using 0.10 kg CO₂e per tonne-km for trucks, how much does a 12-tonne load trucked 500 km produce?',
    replies: ['60 kg', '600 kg', '6,000 kg', '120 kg'],
    right: 1,
    why: '12 × 500 × 0.10 = 600 kg. Tonnes times kilometers times the factor.',
  },
];
