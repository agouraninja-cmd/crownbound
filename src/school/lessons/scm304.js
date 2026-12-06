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
        say: 'Welcome back to the Warehouse. Everything in a chain, what to buy, make and ship, starts with a guess about what customers will want.',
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
        say: 'Each site needs its own safety stock. For equal sites with independent demand, the total grows with the square root of the number of sites.',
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
      { say: 'Researchers named it in the 1990s. A well-known case was diapers: babies use them steadily, yet orders to the factory swung.' },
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
          intro: 'Come over to the demonstration table. Three crates stand in a row: retailer, distributor and factory, with shoppers in front. Let us run one week.',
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
      { say: 'The circular idea closes the loop. Instead of make, use, throw away, goods are repaired, reused, remade or recycled. Returns, from SCM 303, feed it.' },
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

  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'scm304-5',
    title: 'Forecast drills: seasons and the tracking signal',
    minutes: 14,
    goals: [
      'Work out seasonal indexes and use them to share out a yearly forecast',
      'Compute a tracking signal and know when it calls for action',
      'Catch the forecasting mistakes people really make',
    ],
    steps: [
      {
        say: 'Welcome to unit two. In unit one you learned the methods. Now we use them on messier data, until you can do them without me.',
        board: {
          title: 'SCM 304 · Lesson 5: Forecast drills',
          lines: [
            'Unit 2: practice until you are sure',
            'Seasonal indexes: worked, then yours',
            'The tracking signal',
            'Mistakes people really make',
          ],
        },
      },
      { say: 'Real demand has seasons. Ice cream peaks in summer, coats in winter. A plain moving average ignores that, so it is always a step behind.' },
      {
        say: 'Here is the method. Divide each season by the average season. That ratio is its index. Then share out a yearly forecast by the indexes.',
        board: {
          title: 'Worked example: seasonal indexes',
          lines: [
            'Quarterly sales: Q1 80, Q2 120, Q3 150, Q4 50',
            'Average quarter = 400 ÷ 4 = 100',
            'Index = quarter ÷ average: 0.8, 1.2, 1.5, 0.5',
            'Next year 480 → average 120 → Q3 = 120 × 1.5 = 180',
          ],
        },
      },
      { say: 'With several years of data, average each quarter’s index over the years. One year alone can fool you with a strike or a storm.' },
      {
        check: {
          ask: 'A store’s December index is 1.6, and the average month next year is forecast at 500 units. What is the December forecast?',
          replies: ['500', '800', '312'],
          right: 1,
          why: '500 × 1.6 = 800. The index says December runs 60% above an average month.',
        },
      },
      {
        solve: {
          title: 'Your turn: a seasonal forecast',
          prompt: 'A garden shop sold, by quarter: Q1 60, Q2 180, Q3 100, Q4 60. Next year it expects 520 units in all. Using this year’s seasonal indexes, what is the Q2 forecast?',
          answer: 234,
          unit: 'units',
          hints: [
            'Find the average quarter this year (400 ÷ 4) and Q2’s index. Then find next year’s average quarter.',
            'Q2 index = 180 ÷ 100 = 1.8. Next year’s average quarter = 520 ÷ 4 = 130. Multiply.',
          ],
          solution: 'Average quarter = 400 ÷ 4 = 100. Q2 index = 180 ÷ 100 = 1.8. Next year’s average quarter = 520 ÷ 4 = 130. Q2 forecast = 130 × 1.8 = 234 units.',
          after: 'The shop’s spring rush is now in the plan, not a surprise.',
        },
      },
      { say: 'Check yours the quick way. Four quarterly indexes must add to exactly 4, twelve monthly ones to 12. If they do not, a sum is off.' },
      { say: 'A trick worth knowing: divide each actual by its index. What is left is deseasonalized demand, and a real trend underneath shows itself.' },
      {
        say: 'MAD and bias from unit one combine into one alarm, the tracking signal: the running sum of errors divided by the MAD.',
        board: {
          title: 'The tracking signal',
          lines: [
            'Running sum of errors (actual − forecast)',
            'Divided by the MAD',
            'Inside about ±4: keep the forecast',
            'Outside ±4: it leans one way; find out why',
            'Check it every period',
          ],
        },
      },
      {
        lab: {
          title: 'Six months of rain boots',
          at: 2,
          intro: 'Come to the manifest desk. The scanner has printed six months of forecasts and sales for rain boots. Let us test the forecast.',
          steps: [
            {
              do: 'Read the printout',
              see: 'Errors, actual minus forecast, for six months: +5, +8, +6, +9, +7, +11. Every one is positive.',
            },
            {
              do: 'Add up the errors',
              ask: 'What is the running sum of errors after six months?',
              replies: ['46', '7.7', '0'],
              right: 0,
              why: '5 + 8 + 6 + 9 + 7 + 11 = 46. The errors all push the same way, so they pile up instead of canceling.',
            },
            {
              do: 'Divide by the MAD',
              ask: 'The MAD is 46 ÷ 6 = 7.7. What is the tracking signal, and what does it say?',
              replies: [
                'About 6: past +4, so the forecast runs low',
                'About 0.2: all is well',
                'About 46: it cannot be judged',
              ],
              right: 0,
              why: '46 ÷ 7.7 ≈ 6.0. That is past +4, so the forecast is biased low and needs fixing.',
            },
            {
              do: 'Look for the cause',
              see: 'The boots moved to the front of the store in month one. Demand rose and the old forecast never caught up. Raise the baseline and the signal falls back.',
            },
          ],
          record: 'In your own words: why do errors that all lean one way set off the tracking signal?',
          after: 'Planners check this signal every period. It is the cheapest way to catch a forecast that has stopped fitting.',
        },
      },
      {
        check: {
          ask: 'A forecast’s running sum of errors is −30 and its MAD is 10. What is the tracking signal?',
          replies: [
            '−3: inside the limits, but keep watching',
            '+3: the forecast runs low',
            '−30: far out of limits',
          ],
          right: 0,
          why: '−30 ÷ 10 = −3. It is inside ±4, so there is no alarm yet. The minus sign says it leans high, so watch it.',
        },
      },
      {
        say: 'Now the mistakes. Each one looks fine on a chart, which is why it survives. Learn to look for them in your own work.',
        board: {
          title: 'Mistakes planners really make',
          lines: [
            'Forecasting from shipments, not true demand',
            'Leaving promotions and stockouts in the history',
            'Reporting MAD with no bias',
            'Judging a method on the data it was fit to',
            'Trusting a model nobody has checked',
          ],
        },
      },
      { say: 'Forecasting from shipments is the sneakiest. If you ran out, you shipped less than people wanted, so the history understates true demand.' },
      { say: 'So when an item was out of stock, mark it and estimate what would have sold. Otherwise next year’s forecast comes up short again.' },
      {
        solve: {
          title: 'A tracking signal on your own',
          prompt: 'Five weeks of errors, actual minus forecast, were −4, −6, −2, −5 and −8. What is the tracking signal?',
          answer: -5,
          tolerance: 0.05,
          accept: ['-5.0'],
          hints: [
            'Add the signed errors for the running sum. Then average their sizes, without signs, for the MAD.',
            'Running sum = −25. MAD = 25 ÷ 5 = 5. Divide the sum by the MAD.',
          ],
          solution: 'Running sum = −4 − 6 − 2 − 5 − 8 = −25. MAD = (4 + 6 + 2 + 5 + 8) ÷ 5 = 5. Tracking signal = −25 ÷ 5 = −5, outside the ±4 limits.',
          after: 'Minus five: the forecast was too high every week. Lower the level; do not just add stock.',
        },
      },
      { say: 'Notice the size of that answer. When every error has the same sign, the signal equals the number of periods. Five weeks, five.' },
      {
        note: {
          prompt: 'Write the checks you will run on any forecast before you hand it in.',
          example: 'Clean history? Indexes add up? MAD, bias and tracking signal inside ±4?',
        },
      },
      { pause: PAUSE },
      { say: 'So today in one line: share out a yearly number by the seasons, and let the tracking signal tell you when the forecast has slipped.' },
    ],
    recap: [
      'A seasonal index is a season’s demand divided by the average season. Indexes average exactly 1.',
      'Share out a yearly forecast by multiplying the average period by each index.',
      'Tracking signal = running sum of errors ÷ MAD. Outside about ±4, the forecast leans and needs fixing.',
      'Forecast true demand, not shipments: flag promotions and stockouts in the history.',
    ],
    words: [
      { term: 'seasonal index', means: 'a season’s demand divided by the average season’s demand' },
      { term: 'deseasonalized demand', means: 'actual demand divided by its seasonal index, to show the trend underneath' },
      { term: 'tracking signal', means: 'the running sum of forecast errors divided by the MAD; an alarm for bias' },
      { term: 'true demand', means: 'what customers wanted, including sales lost when stock ran out' },
    ],
    homework: {
      deed: 'Find seasonal indexes for a real product in public search data',
      how: 'Open Google Trends and search a seasonal product, such as sunscreen or snow shovels, for the United States over the past five years. Search interest stands in for demand here; it is not sales, so say so in your note. Read off the interest for each month of one full year (or average the months across years). Work out the twelve monthly indexes in a sheet or on paper, check that they add to 12, and write one line on which months a store should stock up for.',
      link: 'https://trends.google.com/trends/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'scm304-6',
    title: 'Site drills: scoring and costing locations',
    minutes: 13,
    goals: [
      'Score sites with a weighted factor rating',
      'Find the break-even volume between two sites’ costs',
      'Avoid the usual mistakes in a site study',
    ],
    steps: [
      {
        say: 'In lesson two the center of gravity gave you a starting zone. Today you choose between real sites, by score and by cost.',
        board: {
          title: 'SCM 304 · Lesson 6: Site drills',
          lines: [
            'Weighted factor rating',
            'Total cost: fixed plus variable',
            'The break-even volume',
            'Checking a site study',
          ],
        },
      },
      { say: 'Most site choices end between two or three places, and each is better at something. You need a fair way to weigh them.' },
      {
        say: 'A weighted factor rating scores each site from 1 to 10 on each factor, multiplies by the factor’s weight, and adds. Weights add to one.',
        board: {
          title: 'Worked example: factor rating',
          lines: [
            'Weights: cost .4, access .3, labor .2, risk .1',
            'Site A scores 8, 6, 7, 9 → 3.2+1.8+1.4+0.9 = 7.3',
            'Site B scores 6, 9, 8, 7 → 2.4+2.7+1.6+0.7 = 7.4',
            'B edges ahead: so close that you look harder',
          ],
        },
      },
      { say: 'Look how close that is. A gap of 0.1 is inside the guesswork in the scores. When it is that tight, a cost study decides.' },
      {
        check: {
          ask: 'A team sets its weights after seeing the scores, and its favorite site wins. What is wrong?',
          replies: [
            'Nothing: the math is right',
            'The weights were bent to fit the answer, so the score proves nothing',
            'They should have used more factors',
          ],
          right: 1,
          why: 'Weights are the strategy and must be set first. Set after the scores, they can be nudged until any site wins.',
        },
      },
      {
        solve: {
          title: 'Your turn: score a site',
          prompt: 'Weights: cost 0.5, access 0.3, risk 0.2. Site C scores 7 on cost, 9 on access and 5 on risk. What is its weighted score?',
          answer: 7.2,
          tolerance: 0.01,
          hints: [
            'Multiply each score by its weight, then add the three products.',
            '0.5 × 7 = 3.5, 0.3 × 9 = 2.7, 0.2 × 5 = 1.0. Add them.',
          ],
          solution: '0.5 × 7 + 0.3 × 9 + 0.2 × 5 = 3.5 + 2.7 + 1.0 = 7.2.',
          after: 'Right. And you can check the weights: 0.5 + 0.3 + 0.2 = 1.',
        },
      },
      { say: 'Check yours that way every time. If the weights add to 1.1, every score is inflated and sites with different factors cannot be compared.' },
      {
        say: 'Now cost. Each site has fixed costs, like rent, and variable costs per unit, like labor and freight. Which is cheaper depends on volume.',
        board: {
          title: 'Worked example: break-even volume',
          lines: [
            'Site A: $300,000 a year fixed + $20 a unit',
            'Site B: $500,000 a year fixed + $15 a unit',
            'Equal when 300,000 + 20V = 500,000 + 15V',
            'V = 200,000 ÷ 5 = 40,000 units',
            'Below 40,000 pick A; above it pick B',
          ],
        },
      },
      { say: 'The fixed costs differ by $200,000 and the unit costs by $5. Divide one gap by the other and you have the volume where they tie.' },
      {
        check: {
          ask: 'Using the board, the firm plans 60,000 units a year. Which site is cheaper?',
          replies: ['Site A', 'Site B', 'They tie'],
          right: 1,
          why: 'Above 40,000, B’s lower unit cost wins. A: 300,000 + 1,200,000 = $1.5 million. B: 500,000 + 900,000 = $1.4 million.',
        },
      },
      {
        solve: {
          title: 'Your turn: a break-even volume',
          prompt: 'Site X costs $250,000 a year plus $12 a unit. Site Y costs $400,000 a year plus $9 a unit. At what yearly volume do they cost the same?',
          answer: 50000,
          unit: 'units',
          accept: ['50,000'],
          hints: [
            'Find the gap in fixed costs and the gap in unit costs.',
            'Fixed gap = $150,000. Unit gap = $3. Divide.',
          ],
          solution: '250,000 + 12V = 400,000 + 9V, so 3V = 150,000 and V = 50,000 units. Check: X = 250,000 + 600,000 = $850,000; Y = 400,000 + 450,000 = $850,000.',
          after: 'Plugging the answer back into both lines is the check. They must tie to the dollar.',
        },
      },
      {
        say: 'Now the mistakes that sink site studies. Each has put a real plant in the wrong place.',
        board: {
          title: 'Mistakes in a site study',
          lines: [
            'Weights set after the scores',
            'Volume taken as certain: test high and low',
            'Freight out to customers left out',
            'Tax breaks counted, their strings ignored',
            'One year judged, not the ten the site will run',
          ],
        },
      },
      { say: 'Test your answer at a low and a high volume. If the same site wins at both, you can sleep. If it flips, the forecast is the real decision.' },
      { say: 'Tax breaks are real money, but they often come with job targets. Read what must be hired, and what must be paid back if you miss.' },
      { say: 'And count freight out to customers. A cheap site far from its buyers can lose on delivery what it saved on rent.' },
      {
        explain: {
          ask: 'In your own words: when should a factor rating decide a site, and when should a cost study?',
          look: ['weights', 'scores', 'close', 'fixed', 'variable', 'volume'],
          model: 'A factor rating weighs things that are hard to price, like access and risk. When the scores are close or the money is large, a cost study of fixed and variable costs at the expected volume decides, tested at a high and a low volume.',
        },
      },
      { pause: PAUSE },
      { say: 'So today in one line: set weights first, cost every site at several volumes, and check that the break-even really ties.' },
    ],
    recap: [
      'A weighted factor rating multiplies each score by its weight and adds; weights add to 1 and are set first.',
      'Total cost = fixed + unit cost × volume. The break-even volume is the fixed gap ÷ the unit-cost gap.',
      'Below the break-even the low-fixed site wins; above it, the low-unit-cost site.',
      'Test at high and low volumes, count freight out, and read the strings on any tax break.',
    ],
    words: [
      { term: 'weighted factor rating', means: 'scoring options on several factors, each multiplied by a weight, then adding' },
      { term: 'fixed cost', means: 'a cost that stays the same whatever the volume, like rent' },
      { term: 'variable cost', means: 'a cost that rises with each unit handled or made' },
      { term: 'break-even volume', means: 'the volume at which two options cost the same' },
      { term: 'clawback', means: 'a clause that makes a firm repay an incentive if it misses its promises' },
    ],
    homework: {
      deed: 'Score and cost two real places with a factor rating and a break-even',
      how: 'Pick a real choice between two places in your life: two gyms, two grocery stores or two laundromats. Write four factors and their weights first. Score each place from 1 to 10 and compute the weighted totals. Then write each one’s yearly cost as fixed (a membership) plus variable (travel or fees per visit), and find the number of visits where they tie. Write half a page on which you would choose and at what use it would flip.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'scm304-7',
    title: 'Bullwhip drills: measure it and shrink it',
    minutes: 14,
    goals: [
      'Compute a bullwhip ratio from sales and order data',
      'Show how a shorter lead time shrinks the cushion and the swings',
      'Match each cause of the bullwhip to its own fix',
    ],
    steps: [
      {
        say: 'Lesson three showed the whip crack. Today you measure it in real numbers and work out which fix fits which chain.',
        board: {
          title: 'SCM 304 · Lesson 7: Bullwhip drills',
          lines: [
            'Measure it: the bullwhip ratio',
            'Lead time and the cushion',
            'Match each cause to its fix',
            'Check before you blame',
          ],
        },
      },
      { say: 'Remember the measure from lesson three: variance of orders over variance of demand. Above one, the chain is amplifying.' },
      {
        say: 'Variance is the square of the standard deviation. In a spreadsheet, VAR.S gives a variance and STDEV.S a standard deviation.',
        board: {
          title: 'Worked example: the ratio',
          lines: [
            'Weekly sales: standard deviation 10',
            'Weekly orders to the supplier: standard deviation 18',
            'Ratio = 18² ÷ 10² = 324 ÷ 100 = 3.24',
            'Orders swing over three times as much as sales',
          ],
        },
      },
      { say: 'The most common slip is to divide the standard deviations and stop. That gives 1.8, not 3.24. Square first, or use VAR.S directly.' },
      {
        check: {
          ask: 'Sales have a standard deviation of 20, and orders one of 40. What is the bullwhip ratio?',
          replies: ['2', '4', '20'],
          right: 1,
          why: '40² ÷ 20² = 1,600 ÷ 400 = 4. Dividing the deviations gives 2, the common slip.',
        },
      },
      {
        solve: {
          title: 'Your turn: a ratio from data',
          prompt: 'A distributor’s weekly orders have a variance of 900. The sales it serves have a standard deviation of 12. What is the bullwhip ratio?',
          answer: 6.25,
          tolerance: 0.01,
          hints: [
            'The orders are already given as a variance. Turn the sales standard deviation into a variance by squaring it.',
            '12² = 144. Divide 900 by 144.',
          ],
          solution: 'Variance of sales = 12² = 144. Ratio = 900 ÷ 144 = 6.25. Orders vary more than six times as much as sales.',
          after: 'Watch which numbers are variances and which are deviations. Data sheets mix them.',
        },
      },
      {
        say: 'Now lead time, with the safety stock rule from SCM 303. The cushion grows with the square root of the lead time.',
        board: {
          title: 'Lead time and the cushion',
          lines: [
            'Safety stock = z × σ(weekly demand) × √(lead time)',
            'z 1.65 (about 95% of cycles), σ 20, lead time 4 weeks',
            '1.65 × 20 × √4 = 66 units',
            'Cut lead time to 1 week: 1.65 × 20 × 1 = 33',
          ],
        },
      },
      { say: 'A bigger cushion means each change in the forecast moves the target stock more, so orders swing more. Short lead times calm the whip.' },
      { say: 'That is one reason firms pay more to buy from suppliers nearer home, a move often called nearshoring.' },
      {
        lab: {
          title: 'Batching on the table',
          at: 0,
          intro: 'Come to the demonstration table. The same three crates, but now the retailer orders only once every four weeks. Watch the factory.',
          steps: [
            {
              do: 'Set the week',
              see: 'Shoppers buy a steady 100 a week. The retailer saves its orders and sends one every fourth week.',
            },
            {
              do: 'Read the factory’s order book',
              ask: 'What does the factory see over four weeks?',
              replies: ['100, 100, 100, 100', '400, 0, 0, 0', '200, 0, 200, 0'],
              right: 1,
              why: 'Four weeks of 100 arrive as one order of 400, then nothing. Sales were flat, but the orders spike.',
            },
            {
              do: 'Order every week instead',
              ask: 'The retailer now orders weekly. What does the factory see?',
              replies: ['100 each week', '400 once a month', 'It cannot tell'],
              right: 0,
              why: 'Smaller, more frequent orders show demand as it really is. Freight per order rises, so firms often share trucks across products.',
            },
            {
              do: 'Stagger four stores',
              see: 'Four stores each order 400 once a month, but each in a different week. The factory now sees about 400 every week. The lumps cancel out.',
            },
          ],
          record: 'In your own words: how can stores keep cheap monthly orders and still spare the factory the spikes?',
          after: 'Batching saves on ordering and freight, so firms rarely give it up. They stagger it, and share the real sales beside it.',
        },
      },
      { say: 'Notice the lab: shoppers never changed. Every spike the factory saw was made by the way the orders were placed.' },
      {
        say: 'Now matching. A fix works only on its own cause. Diagnose before you prescribe.',
        board: {
          title: 'Match the cause to the fix',
          lines: [
            'Forecasting from orders → share POS data',
            'Big, rare orders → smaller lots, staggered days',
            'Deals and forward buying → steady everyday prices',
            'Shortage gaming → allocate by past sales',
            'Long lead times → shorten them',
          ],
        },
      },
      {
        check: {
          ask: 'A supplier runs a 15% off deal every quarter. Retailers stock up during it, then buy almost nothing. Which fix fits best?',
          replies: [
            'Allocate stock by past sales',
            'Steady prices, or deals paid only on units sold to shoppers',
            'Order in bigger lots',
          ],
          right: 1,
          why: 'This is forward buying caused by price swings. Steady prices, or deals paid on what sells through to shoppers, remove the reason to stock up.',
        },
      },
      { say: 'Before you blame the bullwhip, check the data. A true change in shopper demand, such as a new store opening, also lifts orders. That is no whip.' },
      {
        solve: {
          title: 'Shorter lead time, smaller cushion',
          prompt: 'Weekly demand has a standard deviation of 30 units, and the firm uses z = 1.65. Lead time falls from 9 weeks to 4 weeks. By how many units does safety stock fall?',
          answer: 49.5,
          tolerance: 0.5,
          unit: 'units',
          hints: [
            'Work out safety stock at each lead time: z × σ × √(lead time). √9 = 3 and √4 = 2.',
            'At 9 weeks: 1.65 × 30 × 3 = 148.5. At 4 weeks: 1.65 × 30 × 2 = 99. Subtract.',
          ],
          solution: 'Before: 1.65 × 30 × √9 = 148.5. After: 1.65 × 30 × √4 = 99. Safety stock falls by 148.5 − 99 = 49.5 units, a third of the cushion.',
          after: 'Lead time cuts pay twice: a smaller cushion to hold, and calmer orders upstream.',
        },
      },
      { say: 'Check it: √9 to √4 is 3 to 2, a cut of one third. One third of 148.5 is 49.5. When a quick ratio agrees with the long sum, trust it.' },
      {
        note: {
          prompt: 'Pick one cause of the bullwhip. Write how you would spot it in a data sheet, and the fix you would propose.',
          example: 'Batching: orders come in lumps on fixed days. Fix: smaller, staggered orders.',
        },
      },
      { pause: PAUSE },
      { say: 'So today in one line: square before you divide, match each cause to its own fix, and shorten lead times wherever you can.' },
    ],
    recap: [
      'Bullwhip ratio = variance of orders ÷ variance of demand. Square standard deviations before dividing.',
      'Safety stock = z × σ × √(lead time), so shorter lead times shrink the cushion and the swings.',
      'Batching makes flat sales look lumpy; staggering orders across stores smooths what the supplier sees.',
      'Match the fix to the cause, and rule out a true change in demand first.',
    ],
    words: [
      { term: 'variance', means: 'a measure of spread: the square of the standard deviation' },
      { term: 'VAR.S', means: 'the spreadsheet function for the variance of a sample' },
      { term: 'lead time', means: 'the time from placing an order to receiving it' },
      { term: 'staggered ordering', means: 'spreading different buyers’ orders across different days or weeks' },
      { term: 'everyday low pricing', means: 'keeping a steady low price instead of running frequent deals' },
    ],
    homework: {
      deed: 'Measure the bullwhip in your own kitchen',
      how: 'Pick one item you use steadily, such as coffee, milk or eggs. From receipts or order history, list how much you bought each week for six to eight weeks. Beside it, write your best honest estimate of how much you used each week; it will vary a little. In a spreadsheet, use VAR.S on both columns and divide buying by using. (If your use column is the same every week, its variance is zero and the ratio cannot be computed: you have found an item where all the swing is in the buying.) Write two lines: is your ratio above 1, and which cause from today explains it?',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'scm304-8',
    title: 'Risk and footprint drills',
    minutes: 14,
    goals: [
      'Score and rank risks in a risk register',
      'Value a safeguard that lowers a risk rather than removes it',
      'Compare the emissions of a mixed truck and rail route',
    ],
    steps: [
      {
        say: 'Last drill lesson. Lesson four gave you expected loss and emissions. Today you use them as a planner does, on several risks at once.',
        board: {
          title: 'SCM 304 · Lesson 8: Risk and footprint drills',
          lines: [
            'A risk register, scored and ranked',
            'A safeguard that lowers a risk',
            'Emissions across a mixed route',
            'Checking units and pieces',
          ],
        },
      },
      { say: 'Remember: expected loss is chance times cost, and transport emissions are tonnes times kilometers times a factor for the mode.' },
      {
        say: 'A risk register lists each risk with how likely and how bad it is, each scored 1 to 5. Multiply, rank, and give the top ones an owner.',
        board: {
          title: 'A risk register',
          lines: [
            'Each risk: what, likelihood 1–5, impact 1–5',
            'Score = likelihood × impact',
            'Port strike 3 × 4 = 12 · Fire 1 × 5 = 5',
            'Sole supplier fails 2 × 5 = 10',
            'Rank by score; give each an owner',
          ],
        },
      },
      { say: 'The scores are judgment, not measurement. Their value is the ranking and the talk they start, so have two or three people score them.' },
      { say: 'A register is a living sheet. Review it every quarter, and again after any near miss.' },
      {
        check: {
          ask: 'One risk scores likelihood 4 and impact 3. Another scores likelihood 2 and impact 5. Which ranks higher?',
          replies: [
            'The first: 12 against 10',
            'The second, because impact always matters most',
            'They tie',
          ],
          right: 0,
          why: '4 × 3 = 12 and 2 × 5 = 10, so the first ranks higher. Many firms also flag any impact of 5 for a plan of its own.',
        },
      },
      {
        say: 'Most safeguards do not remove a risk. They shrink it. Then the benefit is the expected loss before minus the expected loss after.',
        board: {
          title: 'Worked example: a partial safeguard',
          lines: [
            'Flood: 20% a year × $250,000 = $50,000 expected',
            'A flood barrier cuts the chance to 5%: $12,500',
            'Benefit = $50,000 − $12,500 = $37,500 a year',
            'The barrier costs $30,000 a year: worth it',
          ],
        },
      },
      {
        solve: {
          title: 'Your turn: a backup supplier',
          prompt: 'A part’s sole supplier has a 15% yearly chance of an outage that would cost you $200,000. A backup supplier would cut that loss to $40,000. What is the backup’s yearly benefit, before its own cost?',
          answer: 24000,
          unit: 'dollars',
          accept: ['$24,000', '24,000'],
          hints: [
            'The chance stays 15%; the cost of the event changes. Find the expected loss before and after.',
            'Before: 0.15 × $200,000 = $30,000. After: 0.15 × $40,000 = $6,000. Subtract.',
          ],
          solution: 'Before: 0.15 × $200,000 = $30,000. After: 0.15 × $40,000 = $6,000. Benefit = $30,000 − $6,000 = $24,000 a year.',
          after: 'If the backup costs $20,000 a year, it pays, but narrowly. A small change in that 15% could flip it.',
        },
      },
      {
        lab: {
          title: 'Two routes for the crates',
          at: 1,
          intro: 'Come over to the crates and pallets. Hadiza has 20 tonnes bound for a city 1,000 km away. We will price its carbon two ways.',
          steps: [
            {
              do: 'Read the routes',
              see: 'Route one: truck the whole 1,000 km. Route two: truck 50 km to a rail yard, rail 900 km, then truck the last 50 km.',
            },
            {
              do: 'Price route one',
              ask: 'At the practice truck factor of 0.10 kg per tonne-km, what does route one emit?',
              replies: ['200 kg', '2,000 kg', '20,000 kg'],
              right: 1,
              why: '20 × 1,000 × 0.10 = 2,000 kg CO₂e.',
            },
            {
              do: 'Price route two',
              ask: 'Rail uses a practice factor of 0.03. The trucks run 100 km in all. What does route two emit?',
              replies: ['740 kg', '540 kg', '1,100 kg'],
              right: 0,
              why: 'Rail: 20 × 900 × 0.03 = 540 kg. Trucks: 20 × 100 × 0.10 = 200 kg. Total 740 kg, about 63% less than route one.',
            },
            {
              do: 'Weigh the trade-off',
              see: 'Route two takes about two days longer and needs a careful handoff at the yard. For goods that can wait, many firms take it. Urgent orders go by truck.',
            },
          ],
          record: 'In your own words: when would you choose the slower, lower-carbon route?',
          after: 'Truck and rail together is called intermodal. It is common for long hauls, and the container moves between them unopened.',
        },
      },
      {
        say: 'Now checking. Most errors in these sums are not in the method. They are in the units and the missing pieces.',
        board: {
          title: 'Checking risk and carbon numbers',
          lines: [
            'Tonnes, not kilograms; kilometers, not miles',
            'One source of factors, its name and year noted',
            'Every leg counted, the last mile too',
            'Percentages as decimals: 15% is 0.15',
            'A second person checks the top three risks',
          ],
        },
      },
      { say: 'A mile is 1.609 km and a U.S. short ton is 0.907 tonnes. American data often comes in miles and short tons, so convert before you multiply.' },
      {
        check: {
          ask: 'A shipment is 10 short tons going 100 miles. About how many tonne-km is that?',
          replies: ['1,000', 'About 1,460', 'About 620'],
          right: 1,
          why: '10 × 0.907 = 9.07 tonnes and 100 × 1.609 = 160.9 km. 9.07 × 160.9 ≈ 1,459 tonne-km.',
        },
      },
      { say: 'If an answer looks ten times too big or too small, check the units first. That is where most slips hide.' },
      { say: 'Report the footprint per unit too. If the load is 20,000 boxed lamps, 740 kg is 37 grams each. Managers and customers understand a number per item.' },
      { say: 'Keep both kinds of number in the register: the score to rank the risks, and the expected loss in dollars to decide what to spend.' },
      {
        explain: {
          ask: 'In your own words: how do you value a safeguard that lowers a risk but does not remove it?',
          look: ['expected loss', 'before', 'after', 'chance', 'cost'],
          model: 'Work out the expected loss without it, chance times cost, and the expected loss with it. The difference is the yearly benefit. If that is more than the safeguard costs a year, it pays on cost alone.',
        },
      },
      { pause: PAUSE },
      { say: 'So today in one line: rank risks, value a safeguard by the loss it removes, and count every leg of a route in the same units.' },
    ],
    recap: [
      'A risk register scores likelihood × impact, ranks the risks, and gives each top one an owner.',
      'A partial safeguard is worth the expected loss before minus the expected loss after.',
      'A truck-rail route can cut transport emissions sharply for goods that can wait a little longer.',
      'Convert miles and short tons first, note your factor source, and count every leg.',
    ],
    words: [
      { term: 'risk register', means: 'a list of risks with likelihood, impact, score, owner and safeguards' },
      { term: 'likelihood', means: 'how probable a risk is, often scored 1 to 5' },
      { term: 'impact', means: 'how much harm a risk would do if it happened, often scored 1 to 5' },
      { term: 'intermodal', means: 'freight that moves in one container across two or more modes, such as truck and rail' },
      { term: 'tonne-km', means: 'one metric ton moved one kilometer; the unit for freight emissions' },
    ],
    homework: {
      deed: 'Build a five-line risk register for your own household or job',
      how: 'List five things that could stop something you rely on: your internet, your commute, a key grocery, a paycheck, a laptop. Score each for likelihood and impact from 1 to 5, multiply, and rank them. For the top one, write a safeguard, what it costs a year, and a rough expected loss before and after. Keep it as a one-page sheet.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'scm304-9',
    title: 'On the job: the demand planner’s month',
    minutes: 14,
    goals: [
      'Walk through a demand planner’s monthly cycle and its tools',
      'Measure forecast accuracy with MAPE and forecast value added',
      'Write the demand summary email a manager can act on',
    ],
    steps: [
      {
        say: 'Unit three is the job itself. Today you are the demand planner at a coffee roaster that sells bags of coffee to grocery chains.',
        board: {
          title: 'SCM 304 · Lesson 9: The demand planner',
          lines: [
            'Unit 3: the work as it is done',
            'Case: a coffee roaster’s monthly forecast',
            'Tools: the planning sheet and the S&OP meeting',
            'Forecast value added',
            'The email to your manager',
          ],
        },
      },
      { say: 'Demand planner is a real job title. Planners work in spreadsheets, often beside planning software such as SAP, Oracle or Kinaxis.' },
      { say: 'You will also see demand planning analyst and forecast analyst. The work is the same: a number the business can plan on.' },
      {
        say: 'The work runs on a monthly rhythm set by S&OP, from lesson one. Here is a typical month.',
        board: {
          title: 'The planner’s month',
          lines: [
            'Week 1: load last month’s sales and clean them',
            'Week 2: run the statistical forecast; review exceptions',
            'Week 3: meet sales and marketing; agree changes',
            'Week 4: present the demand review at S&OP',
          ],
        },
      },
      { say: 'Excel’s FORECAST.ETS function runs exponential smoothing with a season, so a first forecast takes minutes. The judgment takes the rest.' },
      { say: 'Nobody reviews thousands of items by hand. You sort by exception: items whose tracking signal is past ±4, or whose errors cost the most.' },
      {
        lab: {
          title: 'The exception report',
          at: 2,
          intro: 'Come to the manifest desk. The scanner has printed this month’s exception report for the roaster. Let us work it as a planner would.',
          steps: [
            {
              do: 'Read the report',
              see: 'Three items flagged. Dark roast: tracking signal +5.2. Decaf: −4.6. Holiday blend: a new item with no history at all.',
            },
            {
              do: 'Ask about the dark roast',
              ask: 'Dark roast has sold above forecast for five months. What is the first thing to check?',
              replies: [
                'Whether a new customer or more stores were added',
                'Whether to cut the price',
                'Whether the scanner is broken',
              ],
              right: 0,
              why: 'A steady positive signal usually means demand really changed. Ask sales: a new chain, more stores, a better shelf? Then raise the baseline.',
            },
            {
              do: 'Plan the holiday blend',
              ask: 'The holiday blend has no history. What is the best way to forecast it?',
              replies: [
                'Use last year’s similar blend, scaled for today’s store count',
                'Forecast zero until it sells',
                'Copy the dark roast forecast',
              ],
              right: 0,
              why: 'A new item borrows the history of a like item, adjusted for what differs. It is called forecasting by analogy, and it is standard for launches.',
            },
            {
              do: 'Note the decaf',
              see: 'Decaf has sold below forecast for months. A grocery chain dropped it in March. You lower the baseline and write the reason in the comment column.',
            },
          ],
          record: 'In your own words: why should every change to a forecast carry a written reason?',
          after: 'Comments are how next year’s planner, or you in six months, will know why the numbers moved.',
        },
      },
      {
        say: 'Now a check planners use widely: forecast value added, or FVA. Every step that touches the forecast should make it more accurate. Measure it.',
        board: {
          title: 'Forecast value added (FVA)',
          lines: [
            'Compare each step’s error with the step before',
            'Naive forecast (last month’s actual): MAPE 30%',
            'Statistical forecast: MAPE 22%',
            'After sales overrides: MAPE 25%',
            'The overrides made it worse: find out why',
          ],
        },
      },
      { say: 'MAPE is the mean absolute percent error: each error’s size divided by its actual, then averaged. It lets you compare big and small items.' },
      {
        solve: {
          title: 'MAPE for three items',
          prompt: 'Actual sales were 200, 250 and 100 cases. The forecasts were 180, 260 and 120. What is the MAPE, in percent? Round to one decimal.',
          answer: 11.3,
          tolerance: 0.05,
          unit: 'percent',
          hints: [
            'For each item, divide the size of the error by the actual. Then average the three percents.',
            '20 ÷ 200 = 10%, 10 ÷ 250 = 4%, 20 ÷ 100 = 20%. Average them.',
          ],
          solution: 'Errors: 20, 10, 20. Percent errors: 20 ÷ 200 = 10%, 10 ÷ 250 = 4%, 20 ÷ 100 = 20%. MAPE = (10 + 4 + 20) ÷ 3 = 11.3%.',
          after: 'Notice the small item carries the biggest percent. That is MAPE’s weak spot.',
        },
      },
      { say: 'So be careful with MAPE when actuals are tiny. An item that sold 2 and was forecast 4 shows a 100% error. Many planners weight by volume.' },
      {
        check: {
          ask: 'The statistical forecast had a MAPE of 18%. After the sales team’s changes it was 21%. What does FVA tell you?',
          replies: [
            'The sales input added value',
            'The changes made the forecast worse, so review how overrides are made',
            'MAPE cannot compare the two',
          ],
          right: 1,
          why: 'FVA is the drop in error a step brings. Here the error rose 3 points, so the overrides hurt. Find which ones, and why, before the next cycle.',
        },
      },
      { say: 'Ethics belongs here too. A planner is often pressed to raise a forecast to hit a target. Forecast what you expect, and show the target beside it.' },
      {
        check: {
          ask: 'Your manager asks you to set the forecast at the sales target, which is 20% above what the data shows. What should you do?',
          replies: [
            'Change it quietly',
            'Keep the forecast honest and show the target and the gap beside it',
            'Refuse to share any forecast',
          ],
          right: 1,
          why: 'A forecast is a prediction and a target is a goal. Mixing them hides risk. Show both, and the gap becomes a decision S&OP makes in the open.',
        },
      },
      {
        say: 'Last, you tell someone. The result goes in a short email before the meeting. Lead with the number, then the reasons, then the asks.',
        board: {
          title: 'The demand summary email',
          lines: [
            'Subject: May forecast up 4%, two risks',
            'First line: the headline number and its change',
            'Then: the biggest changes and their reasons',
            'Then: the risks, and what you need decided',
            'Last: last month’s accuracy, MAPE and bias',
          ],
        },
      },
      {
        code: {
          title: 'The demand summary',
          kind: 'write',
          prompt: 'Write a short email to your manager on next month’s coffee forecast, in 50 to 150 words: the total and its change, one reason, one risk, and last month’s accuracy.',
          starter: '',
          tests: [
            { name: 'Between 50 and 150 words', words: [50, 150] },
            { name: 'Gives a percent', uses: '\\d+(\\.\\d+)?\\s?%' },
            { name: 'Gives a reason', uses: '\\b(because|due to|since|reason|driven by)\\b', flags: 'i' },
            { name: 'Names a risk', uses: 'risk', flags: 'i' },
            { name: 'Reports accuracy', uses: 'MAPE|error|accura|bias', flags: 'i' },
          ],
          hints: [
            'Open with the number: “Next month’s forecast is 12,400 bags, up 4% on this month.”',
            'Then one reason (a new chain’s stores), one risk (a promotion not yet confirmed), and a line on accuracy: “Last month’s MAPE was 11%, bias near zero.”',
          ],
          solution: 'Hi Jordan, next month’s forecast is 12,400 bags, up 4% on this month. Most of the rise is dark roast, because a new grocery chain added it to 40 stores. I lowered decaf after a chain dropped it in March. One risk: the holiday blend launch is forecast by analogy with last year’s blend, so it could miss by a wide margin either way. Please confirm by Thursday whether marketing’s November promotion is going ahead. Last month’s MAPE was 11%, with bias near zero.',
          review: 'Look for the number and its change first, a real reason, an honest risk, a clear ask, and an accuracy figure. Short and plain.',
          after: 'Good. Your manager can walk into S&OP with that and nothing else.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what is forecast value added, and why do planners track it?',
          look: ['error', 'step', 'naive', 'override', 'better', 'worse'],
          model: 'FVA compares the error of the forecast before and after each step, such as the statistical model or a sales override. A step that does not cut the error is wasted effort or does harm, so planners keep the steps that help and fix or drop the rest.',
        },
      },
      { pause: PAUSE },
      { say: 'So today in one line: let the statistics do the first pass, work the exceptions, measure each step’s value, and tell it plainly.' },
    ],
    recap: [
      'A demand planner runs a monthly cycle: clean the data, run the forecast, work the exceptions, present at S&OP.',
      'Review by exception: tracking signals past ±4 and the costliest errors first. New items are forecast by analogy.',
      'MAPE averages percent errors. FVA checks that each step, such as an override, really cuts the error.',
      'Keep forecast and target apart, and lead the summary email with the number, reasons, risks and asks.',
    ],
    words: [
      { term: 'demand planner', means: 'the person who builds and owns a company’s demand forecast' },
      { term: 'MAPE', means: 'mean absolute percent error: the average of each error’s size divided by its actual' },
      { term: 'forecast value added (FVA)', means: 'the change in forecast error that each step of the process brings' },
      { term: 'naive forecast', means: 'a benchmark forecast: next period equals the last actual' },
      { term: 'forecasting by analogy', means: 'forecasting a new item from the history of a similar one' },
      { term: 'override', means: 'a manual change to a statistical forecast' },
    ],
    homework: {
      deed: 'Score two forecasts with MAPE and send a demand summary email',
      how: 'Use the eight weeks you tracked in lesson one, or any weekly number you have. Make two forecasts for weeks 4 to 8: the naive one (last week’s actual) and a three-week moving average. Work out each one’s MAPE. Which adds value over naive? Then write a 50 to 150 word summary email with next week’s forecast, a reason, a risk and the accuracy, and send it to yourself or a study partner.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'scm304-10',
    title: 'On the job: a second warehouse for an online shop',
    minutes: 14,
    goals: [
      'Frame a client’s network question and ask for the right data',
      'Compare running your own site with hiring a 3PL',
      'Lead a one-page memo with the recommendation',
    ],
    steps: [
      {
        say: 'Today a client calls. She runs an online shop selling yoga gear from one warehouse in Ohio, and customers out West say delivery is slow.',
        board: {
          title: 'SCM 304 · Lesson 10: A network study',
          lines: [
            'Case: an online shop with one warehouse',
            'The data: orders by ZIP code, zones, costs',
            'Our own site, or a 3PL?',
            'The one-page memo',
          ],
        },
      },
      { say: 'Her question: should we open a second warehouse in the West, or hire a third-party logistics firm, a 3PL, to hold stock there for us?' },
      {
        say: 'Do not open a map first. Ask for data. A network study is only as good as the order file behind it.',
        board: {
          title: 'The data you ask for',
          lines: [
            'Last year’s orders with ship-to ZIP codes',
            'Parcel cost by zone, and days in transit',
            'Units per order and the top-selling items',
            'Today’s warehouse costs, fixed and per order',
            'The growth plan for the next two to three years',
          ],
        },
      },
      { say: 'U.S. parcel carriers price ground shipping by zone, counted by distance from the shipping point. Zone 2 is near; zone 8 is across the country.' },
      { say: 'So orders from Ohio to California pay zone 8 rates and wait about four or five days by ground. A western site makes many of them zone 2 to 4.' },
      {
        check: {
          ask: 'Of 100,000 orders a year, 35,000 go to the West Coast. Which first step makes the best case?',
          replies: [
            'Price those orders at today’s zones and at a western site’s zones',
            'Pick a city with good weather',
            'Ask a competitor where it built',
          ],
          right: 0,
          why: 'The saving comes from those 35,000 orders shipping shorter. Price them both ways, then set the gain against the cost of a second site.',
        },
      },
      {
        lab: {
          title: 'Reading a 3PL’s quote',
          at: 1,
          intro: 'Come to the crates and pallets. Hadiza has a 3PL’s quote on her clipboard. Let us read it the way a careful buyer would.',
          steps: [
            {
              do: 'Read the quote',
              see: 'Receiving: $40 a pallet. Storage: $20 a pallet a month. Pick and pack: $3 an order. The client would keep 50 pallets in the West and ship 3,000 orders a month there.',
            },
            {
              do: 'Work out the storage',
              ask: 'What does storage cost a month?',
              replies: ['$1,000', '$2,000', '$100'],
              right: 0,
              why: '50 pallets × $20 = $1,000 a month.',
            },
            {
              do: 'Add pick and pack',
              ask: 'With 3,000 orders at $3 each, what do storage plus pick and pack cost a month?',
              replies: ['$9,000', '$10,000', '$4,000'],
              right: 1,
              why: '3,000 × $3 = $9,000, plus $1,000 for storage: $10,000 a month, before receiving and postage.',
            },
            {
              do: 'Read the fine print',
              see: 'A monthly minimum of $2,500, a fee for each return handled, and 90 days’ notice to leave. Those terms matter as much as the rates.',
            },
          ],
          record: 'In your own words: what besides the rates would you check in a 3PL’s quote?',
          after: 'A 3PL turns fixed costs into per-order costs. That suits a small, growing shop that cannot yet fill a building.',
        },
      },
      {
        say: 'This is lesson six’s break-even again. A 3PL is the low-fixed, high-variable site. A building of your own is the opposite.',
        board: {
          title: 'Our own site, or a 3PL?',
          lines: [
            'Own: big fixed cost, low cost per order, full control',
            '3PL: small fixed cost, higher cost per order, fast start',
            'Low or uncertain volume → usually a 3PL',
            'High, steady volume → your own site may win',
            'Find the break-even, as in lesson 6',
          ],
        },
      },
      {
        solve: {
          title: 'Own site or 3PL?',
          prompt: 'A western site of your own would cost $18,000 a month fixed plus $1.50 an order. A 3PL charges $1,000 a month for storage plus $3.00 an order. At how many orders a month do they cost the same? Round to the nearest whole order.',
          answer: 11333,
          tolerance: 1,
          unit: 'orders',
          accept: ['11,333'],
          hints: [
            'Fixed gap: $18,000 − $1,000. Per-order gap: $3.00 − $1.50.',
            '$17,000 ÷ $1.50 = 11,333 orders a month.',
          ],
          solution: '18,000 + 1.5V = 1,000 + 3V, so 1.5V = 17,000 and V ≈ 11,333 orders a month. Below that, the 3PL is cheaper.',
          after: 'At 3,000 orders a month the client is far below that point. The 3PL wins today.',
        },
      },
      { say: 'So the 3PL wins now. Write down when to look again: say, when western orders pass eight thousand a month for three months running.' },
      { say: 'Set the 3PL’s cost against what it replaces: postage saved, faster delivery, and the Ohio handling those orders no longer need. Count both sides.' },
      {
        check: {
          ask: 'Which point belongs in the memo, beyond cost?',
          replies: [
            'Two sites need more safety stock in total than one, by the square-root rule',
            'Two sites always cut total stock',
            'The 3PL’s office has nice furniture',
          ],
          right: 0,
          why: 'Two sites hold more total safety stock than one, as you saw in lesson two. Faster delivery has a stock price to pay, and the memo should say so.',
        },
      },
      { say: 'Speak to the human side as well. A new site means jobs somewhere, and closing one means jobs lost. Treat people fairly and give fair notice.' },
      { say: 'In the U.S., the WARN Act generally requires 60 days’ notice before a plant closing or mass layoff at employers with 100 or more workers.' },
      {
        say: 'Then the memo. Your client is busy. Put the answer in the first line and the numbers that prove it right below.',
        board: {
          title: 'The one-page memo',
          lines: [
            'The recommendation in one sentence, first',
            'Why: the two or three numbers that decide it',
            'Risks, and what would change the answer',
            'The next step, its owner and a date',
          ],
        },
      },
      {
        note: {
          prompt: 'Write the first two lines of your memo to the client: the recommendation and the main reason.',
          example: 'Use a 3PL in the West for now. At 3,000 orders a month it costs far less than our own site.',
        },
      },
      { pause: PAUSE },
      { say: 'So today in one line: ask for the order file, price both options at today’s and tomorrow’s volume, and lead the memo with the answer.' },
    ],
    recap: [
      'A network study starts from the order file: ZIP codes, zones, transit days and costs.',
      'U.S. parcel rates rise with zone, by distance; a second site turns far zones into near ones.',
      'A 3PL has low fixed and high per-order costs. Use the break-even to know when your own site would win.',
      'Lead the memo with the recommendation, then the deciding numbers, risks and next step.',
    ],
    words: [
      { term: '3PL', means: 'a third-party logistics firm that stores, packs and ships goods for other companies' },
      { term: 'shipping zone', means: 'a carrier’s band of distance from the origin that sets the parcel price' },
      { term: 'pick and pack', means: 'taking items off the shelf and packing them for an order' },
      { term: 'fulfillment', means: 'everything from receiving an order to delivering it' },
      { term: 'WARN Act', means: 'a U.S. law that generally requires 60 days’ notice of large layoffs and plant closings' },
    ],
    homework: {
      deed: 'Price one parcel to three distances and write a two-line memo',
      how: 'Open the USPS postage price calculator. Price the same 2-pound box from your ZIP code to a nearby ZIP, one about 500 miles away and one across the country. Note the price and the delivery days for one ground service. Put the numbers in a small table, then write a two-line memo: where would a second warehouse help a seller in your town most, and why.',
      link: 'https://postcalc.usps.com/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'scm304-11',
    title: 'On the job: planning with a retail partner',
    minutes: 14,
    goals: [
      'Read the store sales and stock data a retailer shares',
      'Plan a promotion with a partner so it does not whip the chain',
      'Know what data may be shared, and with whom',
    ],
    steps: [
      {
        say: 'Today you are the planner at a snack maker. Your biggest customer is a grocery chain with 200 stores, and its buyer has just called.',
        board: {
          title: 'SCM 304 · Lesson 11: Working with a retailer',
          lines: [
            'Case: a snack maker and a grocery chain',
            'Shared data: EDI and supplier portals',
            'Planning a promotion together',
            'What you may share, and with whom',
          ],
        },
      },
      { say: 'The buyer wants a big price promotion in June. Lesson three warned you: deals cause forward buying and a whip. Today you plan it together.' },
      {
        say: 'Firms exchange business documents by EDI, electronic data interchange, in standard formats. In North America the standard is called X12.',
        board: {
          title: 'Documents of the trade: EDI',
          lines: [
            '850: the purchase order',
            '852: product activity, sales and stock by store',
            '856: the advance ship notice',
            '810: the invoice',
          ],
        },
      },
      { say: 'Many big retailers also run supplier portals with store-level sales. The data you wanted in lesson three is often there for the asking.' },
      {
        lab: {
          title: 'The 852 report',
          at: 2,
          intro: 'Come to the manifest desk. Marcus has printed the chain’s weekly 852 report for your pretzels. Let us read it together.',
          steps: [
            {
              do: 'Read the report',
              see: 'For each store: units sold this week, units on hand, units on order. Store 114 sold 60 and has 8 on hand. Store 37 sold 20 and has 140 on hand.',
            },
            {
              do: 'Look at store 114',
              ask: 'Store 114 sells about 60 a week and has 8 on hand. What is the risk?',
              replies: [
                'It will run out within a day or so',
                'It holds too much stock',
                'There is none',
              ],
              right: 0,
              why: '8 units against 60 a week is about a day of stock. Without a delivery soon it runs out, and lost sales will later look like low demand.',
            },
            {
              do: 'Look at store 37',
              ask: 'Store 37 has 140 on hand and sells 20 a week. How many weeks of stock is that?',
              replies: ['2', '7', '14'],
              right: 1,
              why: '140 ÷ 20 = 7 weeks. Too much in one store while another runs dry is a case for changing their orders.',
            },
            {
              do: 'Add up the chain',
              see: 'Across all 200 stores, sales hold near 9,000 a week, yet the chain’s orders to you swing from 4,000 to 16,000. The bullwhip, live on one sheet.',
            },
          ],
          record: 'In your own words: what can a supplier see in store sales data that it cannot see in orders?',
          after: 'This is why sharing point-of-sale data is the first fix. You just read the whip off one report.',
        },
      },
      {
        say: 'Here is how partners plan a promotion. The aim is to sell more to shoppers, not to fill the chain’s back rooms.',
        board: {
          title: 'Planning a promotion together',
          lines: [
            'Agree the dates and expected lift early',
            'Forecast the lift from past promotions',
            'Build stock ahead; ship to stores in waves',
            'Pay the deal on units sold to shoppers',
            'Review after: lift, leftovers, the dip',
          ],
        },
      },
      { say: 'Paying the deal only on units scanned at checkout, called a scan-based promotion, removes the reward for forward buying.' },
      {
        solve: {
          title: 'The cost of forward buying',
          prompt: 'A chain normally buys 1,000 cases a month and sells them all. During a deal it buys 3,000 at once to last three months. Holding costs $0.50 per case a month. Counting stock left at the end of each month, what extra holding cost does it pay?',
          answer: 1500,
          unit: 'dollars',
          accept: ['$1,500', '1,500'],
          hints: [
            'After month 1, 2,000 cases are left. After month 2, 1,000. After month 3, none. Normally none are left.',
            '(2,000 + 1,000) × $0.50.',
          ],
          solution: 'End of month 1: 2,000 cases left. End of month 2: 1,000. End of month 3: 0. Extra case-months = 3,000. Cost = 3,000 × $0.50 = $1,500.',
          after: 'And that is only the chain’s part. Your plant made three months of pretzels in one burst, then sat idle.',
        },
      },
      { say: 'Your plant paid too: overtime to make three months at once, then idle lines. Count both sides of the dock when you judge a deal.' },
      {
        check: {
          ask: 'A promotion lifted shopper sales 40% for two weeks. Afterward sales ran 15% below normal for three weeks. What is that fall called?',
          replies: [
            'The bullwhip ratio',
            'A post-promotion dip, as shoppers use up what they stocked',
            'A new downward trend',
          ],
          right: 1,
          why: 'Shoppers stock up too, then buy less. A fair review counts the dip against the lift before calling the promotion a success.',
        },
      },
      { say: 'Count it: a 40% lift for two weeks is 0.8 weeks of extra sales. A 15% dip for three weeks takes back 0.45. The real gain is 0.35 weeks.' },
      { say: 'Notice how CPFR from lesson three looks in practice: one shared calendar, one forecast, and one review afterward.' },
      { say: 'Now the rules. Sharing sales and plans with your own customer is ordinary business. Sharing them with a competitor is a different matter.' },
      {
        say: 'In the U.S., competitors who agree on prices or split up customers can break antitrust law. Keep partner data with the partner it came from.',
        board: {
          title: 'What you may share',
          lines: [
            'With your customer: sales, stock, forecasts',
            'Under a confidentiality agreement (an NDA)',
            'With a competitor: never prices, plans or customers',
            'Unsure? Ask your legal team first',
          ],
        },
      },
      {
        check: {
          ask: 'A rival snack maker’s planner offers to swap promotion calendars and prices with you. What should you do?',
          replies: [
            'Swap them; it helps both chains',
            'Swap only the prices',
            'Decline, and tell your manager or legal team',
          ],
          right: 2,
          why: 'Swapping prices or plans with a competitor can be illegal collusion under U.S. antitrust law. Decline, and report it inside your company.',
        },
      },
      {
        explain: {
          ask: 'In your own words: how do a supplier and a retailer plan a promotion so it does not whip the chain?',
          look: ['share', 'data', 'scan', 'forward buying', 'dip', 'waves'],
          model: 'They agree the dates and lift early from shared sales data, build stock ahead and ship it in waves, and pay the deal only on units sold to shoppers so there is no reason to forward buy. Afterward they count the dip against the lift.',
        },
      },
      { pause: PAUSE },
      { say: 'So today in one line: read the shared data, plan the deal with the partner, pay on what shoppers buy, and keep rivals out of it.' },
    ],
    recap: [
      'EDI sends standard documents: 850 order, 852 sales and stock, 856 ship notice, 810 invoice.',
      'Store-level sales show what orders hide: stores about to run out, stores with weeks of extra stock.',
      'Plan promotions together, ship in waves, pay on scanned sales, and count the post-promotion dip.',
      'Share data with your partner under an NDA; never share prices or plans with a competitor.',
    ],
    words: [
      { term: 'EDI', means: 'electronic data interchange: business documents sent between firms in standard formats' },
      { term: '852 report', means: 'the EDI product activity document: sales, stock and orders by store' },
      { term: 'scan-based promotion', means: 'a deal paid only on units scanned at checkout' },
      { term: 'post-promotion dip', means: 'the fall in sales after a promotion, while shoppers use up what they bought' },
      { term: 'antitrust law', means: 'law against agreements that restrain competition, such as price fixing' },
      { term: 'NDA', means: 'a non-disclosure agreement: a contract to keep shared information confidential' },
    ],
    homework: {
      deed: 'Write a one-page promotion plan for a real deal in a store ad',
      how: 'Open your grocery store’s weekly ad online and pick one deal. Imagine you are its supplier. On one page write: the dates, a guessed lift and post-promotion dip, how much stock to build and when to ship it, how the deal should be paid (scan-based or not), and the three numbers you would review afterward. Save it.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'scm304-12',
    title: 'On the job: a risk and carbon report',
    minutes: 14,
    goals: [
      'Look past tier one to find hidden concentration',
      'Count transport emissions to a standard and record the sources',
      'Write the opening of a risk report a director can act on',
    ],
    steps: [
      {
        say: 'Last case. A supplier’s plant burned last month, and your operations director wants a report on the chain’s risks and its transport footprint.',
        board: {
          title: 'SCM 304 · Lesson 12: Risk and carbon report',
          lines: [
            'Case: a fire, and a director’s request',
            'Map the tiers; find hidden concentration',
            'Count transport emissions to a standard',
            'Forced labor and the law',
            'The report’s first page',
          ],
        },
      },
      { say: 'The fire hit a tier-two supplier, a firm that supplies your supplier. Most companies know tier one well and tier two barely at all.' },
      {
        say: 'Here is the trap. Three suppliers look safe. Then you ask where they buy, and all three use the same chip plant.',
        board: {
          title: 'Hidden concentration',
          lines: [
            'Tier 1: three different board makers',
            'Tier 2: all three buy chips from one plant',
            'Three suppliers on paper, one in fact',
            'Ask tier 1: who are your key suppliers?',
          ],
        },
      },
      {
        check: {
          ask: 'Your three suppliers of a part all buy one key material from the same plant. How many real sources do you have?',
          replies: ['Three', 'One', 'None'],
          right: 1,
          why: 'All three stop if that plant stops. Variety at tier one can hide a single point of failure at tier two.',
        },
      },
      { say: 'The international standard for business continuity is ISO 22301. You need not be certified to use its idea: plan, practice, improve.' },
      { say: 'For each critical part the plan names the backup, the stock to hold, who calls whom, and how long you can last. Rehearse it once a year.' },
      {
        solve: {
          title: 'Margin at risk',
          prompt: 'Chips: recover 12 weeks, survive 5, 400 units a week at $15 margin. Cables: recover 8 weeks, survive 3, 600 units a week at $10 margin. Cases: recover 4 weeks, survive 6. What is the total margin at risk across the three?',
          answer: 72000,
          unit: 'dollars',
          accept: ['$72,000', '72,000'],
          hints: [
            'For each part, the gap is recover minus survive, never below zero. Lost margin = gap × units a week × margin.',
            'Chips: 7 × 400 × $15 = $42,000. Cables: 5 × 600 × $10 = $30,000. Cases: no gap.',
          ],
          solution: 'Chips: (12 − 5) × 400 × $15 = $42,000. Cables: (8 − 3) × 600 × $10 = $30,000. Cases recover in 4 weeks with 6 weeks of stock, so $0. Total = $72,000.',
          after: 'Chips lead the list. That is the first line of your report.',
        },
      },
      { say: 'Notice the cases: they recover before your stock runs out, so they cost nothing. A good report says what is safe, not only what is not.' },
      {
        say: 'Now carbon. Most firms count the three scopes from lesson four with the GHG Protocol. Freight that others haul for you is scope 3.',
        board: {
          title: 'Counting transport emissions',
          lines: [
            'GHG Protocol: the common standard for the scopes',
            'Freight hauled by others for you: scope 3',
            'Tonne-km × a published factor, by mode',
            'Note each factor’s source and year',
            'Carrier data beats averages: ask for it',
          ],
        },
      },
      { say: 'In the U.S., the EPA’s SmartWay program helps shippers and carriers measure freight emissions and compare carriers. Joining is free.' },
      { say: 'Reporting rules are changing. California passed laws in 2023 requiring large companies to disclose emissions. Check what applies to yours.' },
      {
        say: 'Ethics is part of the job, and in the U.S. it is also law. Goods made with forced labor may be stopped at the border.',
        board: {
          title: 'Forced labor and the law',
          lines: [
            'A supplier code of conduct: wages, hours, safety',
            'Audits and worker interviews, not just paperwork',
            'U.S. law bars imports made with forced labor',
            'Since 2022, goods tied to Xinjiang are presumed barred',
          ],
        },
      },
      {
        check: {
          ask: 'Customs holds your shipment, saying an input may come from a region tied to forced labor. What helps you most?',
          replies: [
            'A phone promise from your supplier',
            'A lower price next time',
            'Documents tracing each input back to its source',
          ],
          right: 2,
          why: 'Under U.S. rules the importer must show where inputs came from. Tracing documents, built before trouble, are what clear goods.',
        },
      },
      { say: 'Then the report. A director reads the first page. Put the biggest risks, what each could cost, and your asks on it.' },
      {
        code: {
          title: 'The opening of the risk report',
          kind: 'write',
          prompt: 'Write the opening paragraph of your report to the director, in 50 to 140 words: the biggest risk you found, what it could cost, and the action you recommend, with an owner or a date.',
          starter: '',
          tests: [
            { name: 'Between 50 and 140 words', words: [50, 140] },
            { name: 'Puts a dollar figure on it', uses: '\\$\\s?\\d' },
            { name: 'Names the weak spot', uses: 'tier|single|sole|one plant|one source', flags: 'i' },
            { name: 'Makes a recommendation', uses: 'recommend', flags: 'i' },
            { name: 'Gives an owner or a date', uses: '\\b(by|before|owner|owns|lead|within)\\b', flags: 'i' },
          ],
          hints: [
            'Lead with the finding: “Our biggest risk is a single chip plant behind all three board suppliers.”',
            'Then the cost (up to $42,000 in lost margin), the action (qualify a second chip source, hold four more weeks of boards), and who does it by when.',
          ],
          solution: 'Our biggest risk is hidden at tier two: all three of our board suppliers buy chips from one plant. If it stopped, we would recover in about 12 weeks but could last only 5, putting about $42,000 of margin at risk. I recommend two steps. First, purchasing qualifies a second chip source by the end of next quarter. Second, we hold four more weeks of finished boards until then, at about $6,000 a year. Cable risk, about $30,000, is covered on page two.',
          review: 'Look for the risk named plainly, a dollar figure, a clear recommendation, and an owner or date. Short sentences; the finding first.',
          after: 'That paragraph gets a decision. Everything else in the report supports it.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why is a list of tier-one suppliers not enough to judge a chain’s risk?',
          look: ['tier two', 'same', 'plant', 'hidden', 'single point'],
          model: 'Several tier-one suppliers can all depend on the same tier-two plant or region, so the variety is only on paper. You have to ask suppliers who supplies them to find the real single points of failure.',
        },
      },
      { pause: PAUSE },
      { say: 'So today in one line: look past tier one, count carbon to a standard with sources, know the law, and lead the report with risks and asks.' },
    ],
    recap: [
      'Hidden concentration: several suppliers at tier one can share one plant at tier two. Ask who supplies them.',
      'Margin at risk = (time to recover − time to survive) × weekly units × margin, part by part.',
      'Count freight emissions with the GHG Protocol as scope 3, noting each factor’s source and year.',
      'U.S. law bars goods made with forced labor; trace inputs to their source before trouble comes.',
    ],
    words: [
      { term: 'tier-two supplier', means: 'a supplier to one of your direct suppliers' },
      { term: 'hidden concentration', means: 'many suppliers on paper that depend on one source underneath' },
      { term: 'business continuity plan', means: 'a written plan for keeping critical work going through a disruption' },
      { term: 'GHG Protocol', means: 'the most widely used standard for counting a company’s greenhouse gas emissions' },
      { term: 'SmartWay', means: 'a free U.S. EPA program for measuring and cutting freight emissions' },
      { term: 'traceability', means: 'being able to show where each input came from, step by step' },
    ],
    homework: {
      deed: 'Summarize a real company’s supply chain risks and emissions on one page',
      how: 'Pick a large company you buy from and find its latest sustainability or impact report on its website (most are free PDFs). Note its scope 1, 2 and 3 emissions, the share that is scope 3, and what it says about supplier risk and forced labor. Write a one-page note to an imaginary director: the three facts that matter most, one question you would ask the company, and where each number came from.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'scm304-13',
    title: 'Your project: plan a real supply plan',
    minutes: 14,
    goals: [
      'Choose a real item to plan for and find its history',
      'Name the four parts of the supply plan and how each will be judged',
      'Write a data plan and schedule four sittings',
    ],
    steps: [
      {
        say: 'For the last four lessons you build one real thing and keep it: a supply plan for an item that you, your home or a group really stocks.',
        board: {
          title: 'SCM 304 · Lesson 13: Plan your supply plan',
          lines: [
            'Unit 4: one real project, four sittings',
            'Pick an item you or a group really stocks',
            'Find twelve or more periods of history',
            'The four parts of the plan',
          ],
        },
      },
      {
        say: 'The plan has four parts, one for each sitting. Everything from this class goes into one of them.',
        board: {
          title: 'The supply plan',
          lines: [
            '1. The history, cleaned and noted',
            '2. The forecast: two methods, MAD and bias',
            '3. Reorder point, safety stock, a backup source',
            '4. One page and a chart to show it',
            'Four sittings: plan, do, check, finish',
          ],
        },
      },
      { say: 'This is a demand planner’s work at a small scale, from start to finish. That is exactly why it is worth showing to an employer.' },
      { say: 'Good picks: coffee or pet food at home, paper and toner at a small office, snacks for a club, or stock at a family shop that says yes.' },
      {
        say: 'You need history: twelve or more weeks or months of how much was used or sold. It is usually hiding in places like these.',
        board: {
          title: 'Where history hides',
          lines: [
            'Online order pages: dates and quantities',
            'Card and bank statements',
            'Store loyalty app receipts',
            'Invoices, with the owner’s permission',
            'A log you start today',
          ],
        },
      },
      { say: 'If no history exists, start a log today and use it for the rest of the project. A short real history beats a long invented one.' },
      { say: 'Choose your period. Weekly fits fast items, like milk. Monthly fits slow ones, like printer paper. Match how often you reorder.' },
      { say: 'Two rules. Use other people’s data only with their permission. And skip medicine, or anything where running short could hurt someone.' },
      {
        check: {
          ask: 'Which pick fits the project best?',
          replies: [
            'Coffee at home, with 14 months of online orders',
            'A competitor’s sales numbers found on a forum',
            'A friend’s prescription refills',
          ],
          right: 0,
          why: 'It is yours, it has history, and running short costs only a trip to the store. The others are not yours to use, or are health matters.',
        },
      },
      {
        lab: {
          title: 'Sam’s dog food',
          at: 0,
          intro: 'Come to the demonstration table. Sam volunteers at a dog shelter and wants to plan its dry food. His notes are here. Let us plan with him.',
          steps: [
            {
              do: 'Read Sam’s notes',
              see: 'The shelter buys 40-pound bags. The manager shared 15 months of invoices. The supplier takes about a week to deliver. Twice last winter they ran out.',
            },
            {
              do: 'Choose the period',
              ask: 'Should Sam forecast by week or by month?',
              replies: [
                'By month: the invoices are monthly, and so are the orders',
                'By hour',
                'By year',
              ],
              right: 0,
              why: 'Match the period to the data and to how often decisions are made. Monthly invoices and monthly orders mean monthly buckets.',
            },
            {
              do: 'Clean the history',
              ask: 'One month shows triple the usual bags. A donor paid for a stock-up. What should Sam do?',
              replies: [
                'Note it, and spread it over the months it was used',
                'Delete the whole year',
                'Leave it as it is',
              ],
              right: 0,
              why: 'Those bags were used over several months. Spread or flag them, like the TV ad in lesson one, so the history shows real use.',
            },
            {
              do: 'Mark the stockouts',
              see: 'Sam marks the two winter months when food ran out. The invoices there understate the need, so he writes an estimate beside each, as in lesson five.',
            },
            {
              do: 'Set the measures',
              see: 'Sam writes his targets: a forecast MAD under 3 bags a month, bias near zero, and no stockouts next winter. Each can be checked at the end.',
            },
          ],
          record: 'In your own words: why did Sam write his measures before building the forecast?',
          after: 'A plan with its measures set first is honest. At the end you will know whether it worked.',
        },
      },
      {
        say: 'Write the data plan before you collect. It keeps you from changing the rules once the numbers are in.',
        board: {
          title: 'Your data plan',
          lines: [
            'Item, unit and period (week or month)',
            'Where each number comes from',
            'Events to flag: sales, stockouts, guests',
            'Lead time: from order to delivery',
            'Measures of success, set now',
          ],
        },
      },
      {
        solve: {
          title: 'How much is at stake?',
          prompt: 'Sam’s shelter uses about 18 bags of dry food a month at $52 a bag. What does it spend on dry food in a year?',
          answer: 11232,
          unit: 'dollars',
          accept: ['$11,232', '11,232'],
          hints: [
            'Find the bags a year first: bags a month times 12.',
            '18 × 12 = 216 bags. Multiply by $52.',
          ],
          solution: 'Bags a year = 18 × 12 = 216. Spend = 216 × $52 = $11,232.',
          after: 'Over eleven thousand dollars, and two stockouts. That plan deserves an evening.',
        },
      },
      { say: 'Sizing the spend tells you how much care the plan deserves. Even a few percent saved, or one stockout avoided, is worth an evening.' },
      {
        check: {
          ask: 'When should you set the measures that will judge your forecast?',
          replies: [
            'Afterward, to match the results',
            'Now, before you build it',
            'Never; just look at the chart',
          ],
          right: 1,
          why: 'Measures set first are evidence. Set afterward, they can be bent to fit whatever happened.',
        },
      },
      { say: 'Plan four sittings of thirty to forty-five minutes, and put them in your calendar. Save your file after each one, with the date.' },
      {
        note: {
          prompt: 'Name your project: the item, where its history will come from, its lead time, and why you chose it.',
          example: 'Coffee at home: 14 months of online orders, 2-day delivery, and I run out too often.',
        },
      },
      { pause: PAUSE },
      { say: 'So today in one line: pick a real item, gather its history with permission, flag the events, and set your measures before you forecast.' },
    ],
    recap: [
      'The project: a supply plan with history, a scored forecast, a reorder point with a backup, and one page to show.',
      'Pick an item you or a group really stocks, with twelve or more periods of history, used with permission.',
      'Flag promotions, stock-ups and stockouts in the history before forecasting.',
      'Write the data plan and the measures of success before you collect, and book four sittings.',
    ],
    words: [
      { term: 'supply plan', means: 'a written plan for how much of an item to keep and when to reorder it' },
      { term: 'data plan', means: 'a list of what data to collect, from where, and how it will be judged' },
      { term: 'stockout', means: 'running out of an item when it is wanted' },
      { term: 'period', means: 'the time bucket a forecast uses, such as a week or a month' },
    ],
    homework: {
      deed: 'Choose your supply-plan item and gather its history',
      how: '1. Choose an item you, your home or a group really stocks, with permission if it is not yours. 2. Collect twelve or more weeks or months of how much was bought or used, from orders, statements or invoices, into a spreadsheet. 3. Flag any sales, stock-ups or stockouts in a notes column. 4. Write the lead time, the yearly spend, and two or three measures of success. 5. Put three more sittings in your calendar. Save it as Part 1.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'scm304-14',
    title: 'Your project: build the forecast and the plan',
    minutes: 14,
    goals: [
      'Build a forecast sheet that scores two methods side by side',
      'Turn the forecast error into a safety stock and a reorder point',
      'Name a backup source and a simple reorder rule',
    ],
    steps: [
      {
        say: 'Today is the doing sitting. Open a spreadsheet beside you. By the end of the homework your plan will have real numbers in it.',
        board: {
          title: 'SCM 304 · Lesson 14: Build your plan',
          lines: [
            'Lay out the sheet',
            'Two forecasts, scored side by side',
            'Safety stock from the forecast error',
            'Reorder point and a backup source',
          ],
        },
      },
      {
        say: 'Lay it out like this. One row per period, with the notes column beside the numbers so events stay with their data.',
        board: {
          title: 'The sheet',
          lines: [
            'A: period · B: actual · C: notes on events',
            'D: 3-period moving average · E: its error',
            'F: smoothing, α 0.3 · G: its error',
            'Below: MAD and bias for each method',
            'Pick the lower MAD, as long as bias is small',
          ],
        },
      },
      { say: 'In a spreadsheet, AVERAGE gives the moving average, ABS takes the size of an error, and one formula copied down does the smoothing.' },
      { say: 'If you use Excel, FORECAST.ETS can be a third method, as in lesson nine. Score it the same way, never on trust.' },
      { say: 'Score every method over the same periods. The moving average needs three periods to start, so begin all the scores at period four.' },
      {
        check: {
          ask: 'Moving average: MAD 2.8, bias +0.3. Smoothing: MAD 2.4, bias +2.1. Which would you pick?',
          replies: [
            'Smoothing, because its MAD is lower',
            'The moving average: nearly the same error, and far less lean',
            'Neither can be judged',
          ],
          right: 1,
          why: 'A bias of +2.1 against a MAD of 2.4 means smoothing runs low almost every period, so you would keep running short. A steady lean matters more than a small MAD gap.',
        },
      },
      {
        say: 'Now the plan. The forecast error sets the cushion. A rule of thumb: the standard deviation of the errors is about 1.25 times the MAD.',
        board: {
          title: 'Worked example: Sam’s safety stock',
          lines: [
            'Monthly MAD 2.4 bags → σ ≈ 1.25 × 2.4 = 3.0',
            'Lead time 1 week ≈ 0.25 month → √0.25 = 0.5',
            'z 1.65 → safety stock = 1.65 × 3.0 × 0.5 ≈ 2.5 → 3',
            'Reorder point = 18 × 0.25 + 3 = 7.5 → 8 bags',
          ],
        },
      },
      { say: 'The reorder point is from SCM 303: expected use during the lead time, plus safety stock. When stock falls to it, you order.' },
      {
        solve: {
          title: 'Your turn: a reorder point',
          prompt: 'An office uses 20 reams of paper a week on average. Its forecast MAD is 4 reams a week. Delivery takes 4 weeks. With z = 1.65 and σ ≈ 1.25 × MAD, what is the reorder point, in reams?',
          answer: 96.5,
          tolerance: 0.5,
          unit: 'reams',
          hints: [
            'σ = 1.25 × 4 = 5. Safety stock = 1.65 × 5 × √4. Use during the lead time = 20 × 4.',
            'Safety stock = 1.65 × 5 × 2 = 16.5. Use during lead time = 80. Add them.',
          ],
          solution: 'σ ≈ 1.25 × 4 = 5 reams. Safety stock = 1.65 × 5 × √4 = 16.5. Use during the lead time = 20 × 4 = 80. Reorder point = 80 + 16.5 = 96.5, so order at 97 reams.',
          after: 'Round safety stock up, not down. Half a ream does not exist, and the round-up is cheap insurance.',
        },
      },
      { say: 'Check it: 96.5 reams is just under five weeks of use, for a four-week wait. A cushion of a little under a week feels right.' },
      {
        lab: {
          title: 'Sam’s shelf',
          at: 1,
          intro: 'Come to the crates and pallets. Hadiza has stacked Sam’s dog food as the shelter’s shelf. Let us test his reorder point.',
          steps: [
            {
              do: 'Count the shelf',
              see: 'Eleven bags on the shelf. The reorder point is 8. The shelter uses about 4 or 5 bags a week.',
            },
            {
              do: 'Run a week',
              ask: 'Five bags are used this week. Stock is now 6. What should happen?',
              replies: [
                'Order now: stock is below the reorder point',
                'Wait until the shelf is empty',
                'Order only at the end of the month',
              ],
              right: 0,
              why: 'Stock has crossed 8, so an order goes out. It arrives in about a week, and the cushion covers a heavier week meanwhile.',
            },
            {
              do: 'Try the backup',
              ask: 'The usual supplier is out of stock. What should a good plan already hold?',
              replies: [
                'A second seller of the same food, its price and lead time',
                'Nothing: wait it out',
                'A plan to switch the dogs to a new food at once',
              ],
              right: 0,
              why: 'A backup found in calm times costs one call in a crisis. Sudden food changes can upset a dog’s stomach, so the same food from a second seller is best.',
            },
            {
              do: 'Write the trigger',
              see: 'Sam tapes a card to the shelf: when 8 bags remain, order 18 from the usual supplier; if it is out, call the backup. Anyone can follow it.',
            },
          ],
          record: 'In your own words: why should the reorder rule be simple enough for anyone to follow?',
          after: 'A plan works only if people use it. A card on the shelf beats a perfect sheet nobody opens.',
        },
      },
      {
        say: 'Last part today: the backup. Lesson four’s single point of failure is your one store or one brand. Find the second before you need it.',
        board: {
          title: 'Your backup source',
          lines: [
            'Who else sells the same item',
            'Their price, lead time and minimum order',
            'How to order: a link or a phone number',
            'When to switch: the trigger',
          ],
        },
      },
      {
        check: {
          ask: 'Your item comes from one online store and one brand. What is the single point of failure?',
          replies: [
            'Your spreadsheet',
            'Your reorder point',
            'The one store, and the one brand if it is hard to replace',
          ],
          right: 2,
          why: 'If that store runs out or stops shipping, you have no supply. Name a second seller, and a substitute brand if the item allows one.',
        },
      },
      { say: 'Keep the sheet honest. Never change an actual to make a forecast look good. Fix the forecast, and say why in the notes column.' },
      { say: 'Then set the order size. Ordering a month’s use at a time is a fine start; SCM 303’s order-quantity model can refine it later.' },
      {
        explain: {
          ask: 'In your own words: how does your forecast error decide your safety stock?',
          look: ['MAD', 'error', 'safety stock', 'lead time', 'z'],
          model: 'The bigger the forecast error, the more cushion I need. I turn the MAD into a standard deviation by multiplying by 1.25, then safety stock is z times that times the square root of the lead time. The reorder point is use during the lead time plus that cushion.',
        },
      },
      { pause: PAUSE },
      { say: 'So today in one line: score two methods, turn the error into a cushion, set the reorder point, and name the backup.' },
    ],
    recap: [
      'Score two or more methods over the same periods with MAD and bias; avoid a method that leans.',
      'σ ≈ 1.25 × MAD. Safety stock = z × σ × √(lead time), rounded up.',
      'Reorder point = expected use during the lead time + safety stock.',
      'Write a simple reorder rule and a backup source with price, lead time and how to order.',
    ],
    words: [
      { term: 'reorder point', means: 'the stock level at which a new order is placed' },
      { term: 'safety stock', means: 'extra stock held to cover forecast error and late deliveries' },
      { term: 'z value', means: 'the number of standard deviations of cushion held; 1.65 covers about 95% of cycles' },
      { term: 'backup source', means: 'a second supplier found in advance, ready to use if the first fails' },
    ],
    homework: {
      deed: 'Build your forecast sheet, reorder point and backup source',
      how: 'Open your Part 1 sheet. 1. Add a three-period moving average and exponential smoothing with alpha 0.3, each with an error column. 2. Work out MAD and bias for both over the same periods, and pick one. 3. Turn the MAD into safety stock (σ ≈ 1.25 × MAD, z = 1.65, your lead time) and a reorder point. 4. Find a backup seller: its price, lead time and how to order. 5. Write your reorder rule in one sentence. Save it as Part 2.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'scm304-15',
    title: 'Your project: check and improve your plan',
    minutes: 14,
    goals: [
      'Test your forecast on held-out periods it never saw',
      'Read the errors to find what the plan missed',
      'Make one change, re-test it and log it',
    ],
    steps: [
      {
        say: 'Today you check your own work as a careful planner would. A plan that has never been tested is only a hope.',
        board: {
          title: 'SCM 304 · Lesson 15: Check and improve',
          lines: [
            'Test on periods the method has not seen',
            'Tracking signal and bias, again',
            'A second pair of eyes',
            'Change one thing, then measure again',
          ],
        },
      },
      { say: 'The strongest test is a holdout. Hide the last three or four periods, forecast them from the rest, then compare with what really happened.' },
      {
        say: 'Here is the layout. The method is chosen on the early months, then judged on the late ones, as if you were living through them.',
        board: {
          title: 'A holdout test',
          lines: [
            'History: 15 months',
            'Fit and choose on months 1–11',
            'Forecast months 12–15 without peeking',
            'Score MAD and bias on those four alone',
            'That is the error to plan with',
          ],
        },
      },
      { say: 'Why bother? Any method looks good on the data it was tuned to. The holdout shows how it does on the future, the only test that counts.' },
      { say: 'Keep a benchmark too: the naive forecast, next period equals last. If your method cannot beat it on the holdout, it adds no value.' },
      {
        lab: {
          title: 'Sam’s holdout',
          at: 2,
          intro: 'Come to the manifest desk. Sam has hidden his last four months and printed the test. Let us read it with him.',
          steps: [
            {
              do: 'Read the test',
              see: 'Forecast for the hidden months: 18, 18, 18, 18 bags. Actual: 19, 21, 22, 24. Errors: +1, +3, +4, +6.',
            },
            {
              do: 'Work out the bias',
              ask: 'What is the bias on the holdout?',
              replies: ['+3.5', '0', '−3.5'],
              right: 0,
              why: '(1 + 3 + 4 + 6) ÷ 4 = 3.5. Every error is positive and growing: the forecast is too low.',
            },
            {
              do: 'Find the tracking signal',
              ask: 'The MAD is also 3.5, since every error is positive. What is the tracking signal after four months?',
              replies: ['1', '4', '14'],
              right: 1,
              why: 'Running sum 14 ÷ MAD 3.5 = 4. It has reached the limit: the forecast has stopped fitting.',
            },
            {
              do: 'Ask the manager',
              see: 'The shelter added six kennels in the fall. Demand now has a trend, which a flat average cannot follow. Sam adds a trend and re-runs the test.',
            },
            {
              do: 'Re-score the change',
              see: 'With a trend, the holdout errors are −1, +1, 0, +1. MAD falls from 3.5 to 0.75 and bias to 0.25. Sam keeps the change and notes the reason.',
            },
          ],
          record: 'In your own words: why did Sam change only one thing before re-testing?',
          after: 'One change, one test, one note. That is how you improve a plan and know why it improved.',
        },
      },
      {
        say: 'Read your errors as a doctor reads a chart. Their pattern tells you which part of the plan to change.',
        board: {
          title: 'Improve one thing at a time',
          lines: [
            'Errors all one sign → the level or trend is off',
            'Errors swing with the calendar → add a season',
            'Ran out, forecast fine → lead time or cushion',
            'Too much left over → cushion too big, or bias',
          ],
        },
      },
      {
        check: {
          ask: 'Your forecast was accurate, but you ran out twice when deliveries came late. What should you change first?',
          replies: [
            'The forecasting method',
            'The lead time in your reorder point, or your safety stock',
            'Nothing: it was bad luck',
          ],
          right: 1,
          why: 'The forecast was not the problem. Use the real, longer lead time, or hold more cushion for late deliveries.',
        },
      },
      {
        solve: {
          title: 'Score a holdout',
          prompt: 'Four holdout months had forecasts of 30, 32, 34 and 36. The actuals were 33, 30, 37 and 35. What is the MAD?',
          answer: 2.25,
          tolerance: 0.01,
          hints: [
            'Errors are actual minus forecast. Drop the signs, add, and divide by 4.',
            'Errors: +3, −2, +3, −1. Sizes: 3, 2, 3, 1. Sum 9.',
          ],
          solution: 'Errors: 33 − 30 = 3, 30 − 32 = −2, 37 − 34 = 3, 35 − 36 = −1. Sizes add to 9. MAD = 9 ÷ 4 = 2.25.',
          after: 'Now the bias: (3 − 2 + 3 − 1) ÷ 4 = +0.75. Small, and it changes sign.',
        },
      },
      { say: 'A small bias that changes sign, like that +0.75, marks a forecast worth keeping. Write both numbers in your file.' },
      { say: 'Then a second pair of eyes. Ask someone who knows the item to read your plan, and ask them: what would make this fail?' },
      { say: 'The person who uses the item often knows what the data cannot: a guest coming, a diet change, a store about to close.' },
      {
        check: {
          ask: 'A friend reviewing your plan finds a formula that skipped two rows. What is the right response?',
          replies: [
            'Hide it: the total looks fine',
            'Start the whole project over',
            'Fix it, re-run the numbers, and log the fix with the date',
          ],
          right: 2,
          why: 'An error found is a gift. Fix it, re-run, and log the change, so the file shows what changed and why.',
        },
      },
      {
        say: 'Before you finish, check the sheet itself. Spreadsheet errors are common, even at big firms. A short list catches most of them.',
        board: {
          title: 'Check your sheet',
          lines: [
            'Every formula covers the right rows',
            'Two rows checked by hand',
            'Units the same everywhere: bags, not pounds',
            'Dates in order, none missing',
            'A change log with dates and reasons',
          ],
        },
      },
      { say: 'Watch the real world too. Over the coming weeks, log each order and any stockout against your plan. That is a live test.' },
      {
        note: {
          prompt: 'Write the one change you will make to your plan, the reason, and how you will know whether it helped.',
          example: 'Add a trend: holdout bias is +3.5. Keep it if MAD falls below 2.',
        },
      },
      { pause: PAUSE },
      { say: 'So today in one line: test on months the method never saw, read the errors, change one thing, and log every fix.' },
    ],
    recap: [
      'A holdout test forecasts hidden recent periods and scores only those: the honest measure of error.',
      'Beat the naive forecast, or the method adds no value.',
      'Read the error pattern: one sign means level or trend; calendar swings mean a season; late deliveries mean lead time.',
      'Change one thing at a time, re-test, get a second reader, and keep a dated change log.',
    ],
    words: [
      { term: 'holdout', means: 'recent data kept hidden while a forecast is built, then used to test it' },
      { term: 'backtest', means: 'testing a method on past data as if living through it' },
      { term: 'change log', means: 'a dated list of every change to a plan and why it was made' },
      { term: 'benchmark', means: 'a simple standard, such as the naive forecast, that a method must beat' },
    ],
    homework: {
      deed: 'Backtest your forecast, get a review and log one improvement',
      how: 'Open your Part 2 sheet. 1. Hide your last three or four periods, forecast them from the rest, and score MAD and bias on them alone; do the same for the naive forecast. 2. Read the error pattern and make one change. Re-test and keep it only if it helps. 3. Ask someone who knows the item to read the plan and tell you what could make it fail. 4. Run the sheet checklist. 5. Write every change in a dated change log. Save it as Part 3.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'scm304-16',
    title: 'Your project: finish and show your plan',
    minutes: 13,
    goals: [
      'Write a one-page supply plan with one clear chart',
      'Describe the project on a résumé and in an interview',
      'Choose what to learn next in supply chain analytics',
    ],
    steps: [
      {
        say: 'Last lesson. Today you finish the plan, make it easy to read, and learn to talk about it to someone who might hire you.',
        board: {
          title: 'SCM 304 · Lesson 16: Finish and show it',
          lines: [
            'The one-page plan',
            'A chart that tells the story',
            'Your résumé line and interview story',
            'What to learn next',
          ],
        },
      },
      {
        say: 'A manager reads one page. Put the decision first, then the numbers behind it, then the risks and what you learned.',
        board: {
          title: 'The one page',
          lines: [
            'Item, period, and the decision it supports',
            'Forecast: method, holdout MAD and bias',
            'Reorder point, safety stock, order size',
            'Top risk and the backup source',
            'What changed after review; results so far',
          ],
        },
      },
      { say: 'Add one chart: actuals as one line, the forecast as a second, and the holdout months shaded. A reader should see the fit in five seconds.' },
      { say: 'Label the axes with units, and title the chart with the finding, not the topic. Not “Dog food use” but “Use is rising about a bag a month.”' },
      {
        check: {
          ask: 'Which chart title is best for your plan?',
          replies: [
            'Chart 1',
            'Forecast and actual',
            'Use is rising about a bag a month, and the new forecast follows it',
          ],
          right: 2,
          why: 'A title that states the finding tells the reader what to see. A label only names the topic.',
        },
      },
      { say: 'Share it with care. Ask before you share anyone else’s data, and leave out names or costs a group would keep private, or show percentages.' },
      {
        say: 'On a résumé, a project goes under Projects. Lead with a verb, include a number, and claim only what you truly did.',
        board: {
          title: 'Your résumé lines',
          lines: [
            'An action verb, what you built, a number',
            'Built a monthly forecast from 15 months of data',
            'Cut holdout error (MAD) from 3.5 to 0.75 bags',
            'Set a reorder point and a backup supplier',
            'List it under Projects',
          ],
        },
      },
      {
        code: {
          title: 'Your résumé lines',
          kind: 'write',
          prompt: 'Write two résumé bullet lines for your project, 20 to 70 words in all: what you built, with a number, and the result or decision it supports. Start each line with an action verb.',
          starter: 'I did a project about dog food for a shelter.',
          tests: [
            { name: 'Between 20 and 70 words', words: [20, 70] },
            { name: 'Includes a number', uses: '\\d' },
            { name: 'Mentions the forecast', uses: 'forecast', flags: 'i' },
            { name: 'Starts with an action verb', uses: '^(Built|Created|Designed|Developed|Forecast|Analyzed|Planned|Reduced|Cut|Set)\\b', flags: 'm' },
            { name: 'No “I” or “my”, as résumés are written', lacks: '\\b(I|my|My)\\b' },
          ],
          hints: [
            'Drop “I”. Start with a verb such as Built, Analyzed or Cut, and add a real number from your file.',
            'For example: “Built a monthly demand forecast from 15 months of invoices for a dog shelter.” Then a second line with the result.',
          ],
          solution: 'Built a monthly demand forecast for a dog shelter’s food from 15 months of invoices, tested on 4 held-out months.\nCut forecast error (MAD) from 3.5 to 0.75 bags and set a reorder point and backup supplier to prevent winter stockouts.',
          review: 'Look for action verbs, real numbers, plain words, and claims no bigger than the work. Two lines, no “I”.',
          after: 'Those two lines say more than “good with Excel” ever could.',
        },
      },
      { say: 'In an interview, tell it as a story: the situation, the task, what you did, and the result. Interviewers call this the STAR method.' },
      {
        check: {
          ask: 'An interviewer asks about your project. Which answer is strongest?',
          replies: [
            'I made a spreadsheet about dog food',
            'The shelter ran out twice, so I built and tested a forecast and set a reorder point',
            'I used advanced AI to optimize their entire supply chain',
          ],
          right: 1,
          why: 'It follows situation, task, action and result with real detail. The last answer overstates; never claim more than you did.',
        },
      },
      {
        say: 'Then the next step. Here is what working planners learn next. Pick one and give it an hour a week.',
        board: {
          title: 'What to learn next',
          lines: [
            'Excel deeper: pivot tables, FORECAST.ETS, Solver',
            'SQL to pull order data; Python or R to model it',
            'ASCM certificates: CPIM, CSCP, CLTD',
            'Planning software: SAP, Oracle, Kinaxis',
          ],
        },
      },
      { say: 'ASCM, the Association for Supply Chain Management, offers the CPIM for planning and the CSCP for the whole chain. Employers know both.' },
      { say: 'Entry jobs to search for: demand planner, supply planner, inventory analyst, buyer, logistics analyst. Your project fits every one.' },
      { say: 'Keep watching the plan. Check it against real use each month for a season. Real results are the best line on any résumé.' },
      {
        explain: {
          ask: 'In your own words: what did your project show about your item, and what would you do differently next time?',
          look: ['forecast', 'error', 'holdout', 'reorder', 'backup'],
          model: 'My forecast missed a rising trend until the holdout test showed a steady positive bias. Adding the trend cut the error, and the reorder point and backup supplier should stop stockouts. Next time I would start a clean log sooner and record stockouts as they happen.',
        },
      },
      { pause: PAUSE },
      { say: 'So today in one line: one clear page, one honest chart, one true story. You can plan a supply chain, and now you can show it.' },
    ],
    recap: [
      'One page: the decision first, then forecast accuracy, the reorder plan, the top risk and what changed.',
      'One chart, titled with the finding: actuals, forecast and the holdout shaded.',
      'Résumé lines start with a verb and carry a real number; interview stories follow STAR.',
      'Next: deeper Excel, SQL or Python, and an ASCM certificate such as the CPIM.',
    ],
    words: [
      { term: 'STAR method', means: 'telling a work story as situation, task, action and result' },
      { term: 'ASCM', means: 'the Association for Supply Chain Management, which offers the CPIM, CSCP and CLTD' },
      { term: 'CPIM', means: 'Certified in Planning and Inventory Management, an ASCM certificate' },
      { term: 'portfolio', means: 'a collection of real work you can show to an employer' },
    ],
    homework: {
      deed: 'Finish your one-page supply plan and share it',
      how: '1. Write the one page: item and decision, forecast method with holdout MAD and bias, reorder point, safety stock and order size, top risk and backup, and what changed after review. 2. Add one chart with actuals, forecast and the holdout shaded, titled with your finding. 3. Write two résumé lines. 4. Share the page with the person or group whose item it is, or with a friend, and note one piece of feedback. Save it all as Part 4.',
      link: 'https://www.ascm.org/',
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
  {
    ask: 'Quarterly sales were 90, 110, 140 and 60. What is the seasonal index of the third quarter?',
    replies: ['1.4', '0.71', '140', '1.0'],
    right: 0,
    why: 'Average quarter = 400 ÷ 4 = 100. Q3 index = 140 ÷ 100 = 1.4: the third quarter runs 40% above an average one.',
  },
  {
    ask: 'A forecast’s running sum of errors, actual minus forecast, is +36 and its MAD is 6. What is the tracking signal, and what does it say?',
    replies: [
      '0.17: all is well',
      '6: outside about ±4, so the forecast runs too low',
      '6: the forecast runs too high',
      '36: no limit applies',
    ],
    right: 1,
    why: '36 ÷ 6 = 6, past the usual ±4 limit. A positive sum means actuals beat the forecast, so it runs low and needs fixing.',
  },
  {
    ask: 'Site A costs $200,000 a year plus $10 a unit. Site B costs $350,000 a year plus $7 a unit. At what yearly volume do they cost the same?',
    replies: ['30,000', '35,000', '50,000', '150,000'],
    right: 2,
    why: 'Fixed gap $150,000 ÷ unit gap $3 = 50,000 units. Below that A is cheaper; above it B is.',
  },
  {
    ask: 'Weekly sales have a standard deviation of 15 and the orders they cause have one of 45. What is the bullwhip ratio?',
    replies: ['3', '9', '30', '0.33'],
    right: 1,
    why: 'Square first: 45² ÷ 15² = 2,025 ÷ 225 = 9. Dividing the deviations gives 3, the common slip.',
  },
  {
    ask: 'A risk has a 10% yearly chance of a $300,000 loss. A safeguard cuts the chance to 4%. What is its yearly benefit before its own cost?',
    replies: ['$12,000', '$30,000', '$6,000', '$18,000'],
    right: 3,
    why: 'Expected loss before: 0.10 × $300,000 = $30,000. After: 0.04 × $300,000 = $12,000. Benefit = $18,000 a year.',
  },
  {
    ask: 'The statistical forecast’s MAPE was 20%. After the sales team’s overrides it was 24%. What does forecast value added say?',
    replies: [
      'The overrides improved it by 4 points',
      'MAPE cannot be compared across steps',
      'The statistical model should be dropped',
      'The overrides made the forecast worse, so review them',
    ],
    right: 3,
    why: 'FVA is the drop in error a step brings. The error rose 4 points, so the overrides hurt and should be reviewed.',
  },
  {
    ask: 'An online seller ships 2,000 orders a month to a new region and expects slow growth. Which is usually the better first step there?',
    replies: [
      'Use a 3PL: low fixed cost while volume is small',
      'Build its own warehouse at once',
      'Close its first warehouse',
      'Ship every order by air',
    ],
    right: 0,
    why: 'A 3PL trades fixed costs for per-order fees, which suits low or uncertain volume. Own sites win only above the break-even volume.',
  },
  {
    ask: 'A competitor’s planner offers to swap price and promotion plans with you. What should you do?',
    replies: [
      'Accept: it helps the whole chain',
      'Swap only the prices',
      'Decline and tell your manager or legal team, since it can break U.S. antitrust law',
      'Swap them through a third party',
    ],
    right: 2,
    why: 'Sharing prices or plans with a competitor can be illegal collusion. Data goes to your own customer under an NDA, never to a rival.',
  },
  {
    ask: 'Your three suppliers of a circuit board all buy their chips from the same plant. What is this?',
    replies: [
      'Hidden concentration: one point of failure at tier two',
      'A healthy, diverse supply base',
      'A bullwhip effect',
      'Scope 3 emissions',
    ],
    right: 0,
    why: 'Three suppliers on paper depend on one plant in fact. If it stops, all three stop. Ask tier one who supplies them.',
  },
  {
    ask: 'Why test a forecast on recent months that were held out while it was built?',
    replies: [
      'It makes the MAD smaller',
      'It removes seasonality',
      'Any method fits its own data well; the holdout tests it on data it has not seen',
      'U.S. law requires it',
    ],
    right: 2,
    why: 'A method tuned to the data always looks good on that data. Scoring hidden periods is the honest measure of future error.',
  },
];
