// BA 304 — Applied Business Analytics. Professor Dmitri Kellerhals, the Data
// Room, in the Goldmark Exchange. Sixteen lessons in four units and the final test; the shape is
// written at the top of ./index.js. The data in the lessons are made up to
// teach with.

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 'ba304-1',
    title: 'Customer analytics and segmentation',
    minutes: 13,
    goals: [
      'Score customers by recency, frequency and spend, and group them into segments',
      'Say what makes a segment useful rather than just a chart',
      'Compute churn, customer lifetime value and payback time',
    ],
    steps: [
      {
        say: "Welcome to Applied Business Analytics. Here you stop practicing and start working. First subject: your customers. An average customer is a fiction.",
        board: {
          title: 'Customer Analytics',
          lines: [
            'Who are your customers, really?',
            'RFM: recency, frequency, monetary',
            'Segments you can act on',
            'Churn and customer lifetime value',
          ],
        },
      },
      { say: 'Say the average customer spends $40. Nobody is average. Segmentation splits customers into groups that behave alike, to treat them differently.' },
      {
        say: 'The oldest and most useful recipe is RFM. Three questions about every customer.',
        board: {
          title: 'RFM: three questions',
          lines: [
            'Recency: days since the last purchase',
            'Frequency: number of purchases in the past year',
            'Monetary: total spend in the past year',
            'Score each from 1 to 5, then combine',
            'Low recency is good; high frequency and spend are good',
          ],
        },
      },
      {
        say: 'Three customers from a made-up shop. What would you do with each?',
        board: {
          title: 'Three customers',
          lines: [
            'Ana: last bought 5 days ago, 14 orders, $820',
            'Ben: last bought 200 days ago, 9 orders, $610',
            'Cy: last bought 12 days ago, 1 order, $35',
            'Ana: a champion. Ben: once loyal, now slipping',
            'Cy: new, or a one-time visitor?',
          ],
        },
      },
      {
        check: {
          ask: 'Ben spent $610 last year, but not in 200 days. What is the best next step?',
          replies: ['A win-back note that asks what changed', 'Ignore him: his total is high', 'Send him exactly what Ana gets', 'Remove him from the list'],
          right: 0,
          why: 'High past spend with a long silence is a customer at risk of being lost. Reach out and find out why. His past total does not mean he is still buying.',
        },
      },
      { say: 'Good segments pass five tests. If you cannot say what you would do differently for a group, the group is just a chart.' },
      {
        say: 'Copy the five tests. They apply to any segmentation, from RFM to fancy clustering.',
        board: {
          title: 'Is a segment useful?',
          lines: [
            'Measurable: you can tell who is in it',
            'Substantial: big enough to be worth a plan',
            'Distinct: behaves differently from the others',
            'Actionable: you know what you would do',
            'Stable: people do not hop in and out weekly',
          ],
        },
      },
      { say: 'Software can find groups for you, with methods like clustering. But a human still has to check the groups mean something and name them.' },
      {
        lab: {
          title: 'Finding segments in customer data',
          at: 1,
          intro: 'Come over to the data wall. Corinne has plotted purchases against spend for two thousand customers, made-up numbers.',
          steps: [
            { do: 'Plot purchases against spend', see: 'A dense cluster of few purchases and low spend. A thin band of frequent big spenders. And a clump of high spend with few purchases: a few big one-off orders.' },
            { do: 'Circle three groups', see: 'Corinne draws loops: loyal regulars, occasional small shoppers, and big one-off buyers. Each loop gets a count, and the one-off group is small but pays a lot.' },
            {
              do: 'Study the big one-off group',
              ask: 'What is the most useful thing to learn about them?',
              replies: ['Why they bought once, and whether they would again', 'Nothing: they spent a lot', 'Their average age'],
              right: 0,
              why: 'A big first order that never repeats is a puzzle with money in it. Maybe a gift, a business buyer, or a bad experience. The answer decides what you do.',
            },
            {
              do: 'Check the groups against next month',
              ask: 'Why does Corinne do this before using the segments?',
              replies: ['To name them nicely', 'To see whether the groups hold up and keep behaving differently', 'To add more groups'],
              right: 1,
              why: 'A segment that falls apart next month is not a segment. Stable, distinct groups are what you can plan around.',
            },
          ],
          record: 'In your own words: what makes a customer segment worth acting on?',
          after: 'Corinne says to name each group by what you will do, not by what it looks like.',
        },
      },
      { say: 'Now the thing every subscription or repeat-purchase business tracks. Churn is the share of customers who leave in a period.' },
      {
        say: 'From churn you can estimate how long a customer stays, and what that customer is worth.',
        board: {
          title: 'Customer lifetime value (simple)',
          lines: [
            'Expected lifetime = 1 ÷ monthly churn',
            'Churn 4% a month: 1 ÷ 0.04 = 25 months',
            'Margin per customer per month: $20',
            'Lifetime value = 20 × 25 = $500',
            'Margin means profit before acquisition cost',
          ],
        },
      },
      { say: 'This is a simple version. It assumes steady churn and ignores that later money is worth less. For a first estimate it is useful, if you say so.' },
      {
        solve: {
          title: 'Customer lifetime value',
          prompt: 'A service keeps a margin of $30 a month per customer. Each month 2.5% of customers cancel. Using lifetime = 1 ÷ churn, what is the lifetime value of a customer?',
          answer: 1200,
          unit: 'dollars',
          hints: [
            'Lifetime = 1 ÷ 0.025.',
            'That is 40 months. Multiply by the $30 monthly margin.',
          ],
          solution: 'Expected lifetime = 1 ÷ 0.025 = 40 months. Lifetime value = $30 × 40 = $1,200.',
          after: 'About $1,200. That is the most you could sensibly spend to win this customer.',
        },
      },
      {
        check: {
          ask: 'Churn doubles from 2% to 4% a month, with the same monthly margin. What happens to lifetime value?',
          replies: ['It doubles', 'It is cut in half', 'It does not change', 'It falls to a quarter'],
          right: 1,
          why: 'Lifetime is 1 ÷ churn: 50 months at 2% but only 25 at 4%. The same margin over half the months is half the value.',
        },
      },
      {
        solve: {
          title: 'Payback on acquisition cost',
          prompt: 'It costs $150 in marketing to win one customer, who then brings a margin of $20 a month. How many months until the customer has paid back the $150?',
          answer: 7.5,
          tolerance: 0.1,
          unit: 'months',
          hints: [
            'Payback is cost divided by monthly margin.',
            '150 ÷ 20.',
          ],
          solution: 'Payback = acquisition cost ÷ monthly margin = 150 ÷ 20 = 7.5 months. Customers who leave before month 7.5 cost you money.',
          after: 'Seven and a half months. If the customer stays 25 months, the cost is repaid more than three times.',
        },
      },
      { say: 'One more tool: cohorts. Group customers by the month they joined and track who is still active. Do new customers stay as long as old ones did?' },
      {
        check: {
          ask: 'The January cohort kept 60% of its customers after three months. The February cohort kept 45%. What is the best reading?',
          replies: ['Customers are getting better', 'Newer customers are leaving faster: find out what changed', 'The cohorts are different sizes, so nothing can be said', 'Averages hide nothing here'],
          right: 1,
          why: 'Same age, lower retention. Something changed between the two months, such as the product, the offer or the kind of customer. A blended average would have hidden it.',
        },
      },
      {
        note: {
          prompt: 'In your own words: why is a segment only useful if you can say what you would do differently?',
          example: 'If every group gets the same message, the groups changed nothing. A segment earns its place when it changes an action.',
        },
      },
      { pause: 'Any questions? Lifetime value rests on a few assumptions, so ask about them now.' },
      { say: 'Know your customers, then count what they are worth. Next lesson: the price you charge them.' },
    ],
    recap: [
      'RFM scores each customer by recency, frequency and spend. Together they sort champions from slipping buyers.',
      'A useful segment is measurable, substantial, distinct, actionable and stable.',
      'Lifetime = 1 ÷ monthly churn. Lifetime value = monthly margin × lifetime. Payback = acquisition cost ÷ monthly margin.',
      'Cohorts reveal changes that a blended average hides.',
    ],
    words: [
      { term: 'segmentation', means: 'splitting customers into groups that behave alike' },
      { term: 'RFM', means: 'recency, frequency and monetary value: three scores for each customer' },
      { term: 'churn', means: 'the share of customers who leave in a period' },
      { term: 'customer lifetime value', means: 'the total margin a customer is expected to bring' },
      { term: 'margin', means: 'revenue minus the direct cost of serving the customer' },
      { term: 'cohort', means: 'a group of customers who joined in the same period' },
      { term: 'acquisition cost', means: 'what it costs to win one new customer' },
    ],
    homework: {
      deed: 'Segment the places you spend money, by recency, frequency and spend',
      how: 'List eight places you bought from in the last year, such as stores, apps and restaurants. For each, write the days since your last purchase, the number of purchases and the total spent. Score each from 1 to 5 on the three measures. Which are your champions, which are slipping, and what would a business do about each?',
      link: 'https://www.khanacademy.org/economics-finance-domain/microeconomics',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 'ba304-2',
    title: 'Pricing and revenue analytics',
    minutes: 14,
    goals: [
      'Compute price elasticity and say what it means for revenue',
      'Work out how much volume a price cut must win to pay for itself',
      'Read a price test by profit, not only by revenue',
    ],
    steps: [
      {
        say: 'Price touches every sale a business makes. Today we ask how to set it with evidence, not with a guess or a habit.',
        board: {
          title: 'Pricing and Revenue Analytics',
          lines: [
            'Revenue = price × quantity',
            'Price elasticity',
            'Profit, not just revenue',
            'Testing a price with data',
          ],
        },
      },
      {
        say: 'First the arithmetic. Revenue is not profit, and the difference matters when you change a price.',
        board: {
          title: 'Revenue and profit',
          lines: [
            'Revenue = price × quantity',
            'Unit margin = price − unit cost',
            'Profit = unit margin × quantity − fixed costs',
            'Price $10, cost $6, 1,000 sold',
            'Revenue $10,000; profit before fixed costs $4,000',
          ],
        },
      },
      { say: 'Raise the price and each sale pays more, but fewer sales happen. Which wins depends on how sensitive your customers are. That sensitivity has a name.' },
      {
        say: 'Price elasticity of demand compares the percent change in quantity with the percent change in price.',
        board: {
          title: 'Price elasticity of demand',
          lines: [
            'E = % change in quantity ÷ % change in price',
            'Price $20 → $22 is +10%; units 500 → 450 is −10%',
            'E = −10 ÷ 10 = −1.0',
            '|E| above 1: elastic (customers react a lot)',
            '|E| below 1: inelastic (they barely react)',
          ],
        },
      },
      {
        check: {
          ask: 'A coffee shop raises its price 10% and sales fall 4%. What are E and the effect on revenue?',
          replies: ['E = −0.4: revenue rises', 'E = −0.4: revenue falls', 'E = −2.5: revenue rises', 'E = −2.5: revenue falls'],
          right: 0,
          why: 'E = −4 ÷ 10 = −0.4: inelastic. Revenue is 1.10 × 0.96 = 1.056 times what it was, up 5.6%. When demand is inelastic, a price rise raises revenue.',
        },
      },
      {
        solve: {
          title: 'Estimate an elasticity',
          prompt: 'A shop raises a price from $8 to $10, and weekly units fall from 1,000 to 900. Using simple percent changes, what is the price elasticity E?',
          answer: -0.4,
          tolerance: 0.01,
          hints: [
            'Price change: (10 − 8) ÷ 8 = +25%. Quantity change: (900 − 1000) ÷ 1000 = −10%.',
            'E = −10 ÷ 25.',
          ],
          solution: 'Price rose 25%. Quantity fell 10%. E = −10 ÷ 25 = −0.4. Demand is inelastic here: customers hardly reacted.',
          after: 'E = −0.4. These customers barely noticed. But revenue is not profit yet.',
        },
      },
      { say: 'A price cut raises units but cuts the margin on each. So ask: how many more sales do I need just to break even on the cut?' },
      {
        say: 'Copy this. The answer surprises most people.',
        board: {
          title: 'Break-even on a price cut',
          lines: [
            'Price $10, cost $6: margin $4',
            'Cut to $9: margin $3',
            'To earn the same profit: units × 3 = old units × 4',
            'Needed units = 4 ÷ 3 = 1.33 times the old: up 33%',
            'A 10% price cut needs a 33% volume gain',
          ],
        },
      },
      {
        solve: {
          title: 'Does the discount pay?',
          prompt: 'A product sells for $20 with a unit cost of $10. A discount drops the price to $18. By what percent must units sold rise just to keep the same total profit?',
          answer: 25,
          tolerance: 0.1,
          unit: 'percent',
          hints: [
            'Old margin: 20 − 10 = $10. New margin: 18 − 10 = $8.',
            'Needed units = 10 ÷ 8 = 1.25 times the old.',
          ],
          solution: 'Old margin $10, new margin $8. To keep profit, units must rise by 10 ÷ 8 = 1.25 times, an increase of 25%.',
          after: 'Up 25%. A 10% price cut here needs a quarter more customers just to stand still.',
        },
      },
      { say: 'Elasticity varies by product and customer. Coupons draw price-sensitive buyers, but also give a discount to people who would have paid full price.' },
      {
        lab: {
          title: 'Reading a price test',
          at: 1,
          intro: 'Come over to the data wall. Corinne ran a price test on a website. Visitors were assigned a price by chance.',
          steps: [
            { do: 'Read the test', see: 'Control, $10: 400 of 10,000 visitors bought. Test, $11: 340 of 10,000 bought. Unit cost is $6 in both.' },
            { do: 'Compute revenue per visitor', see: 'Control: 4.0% × $10 = $0.40. Test: 3.4% × $11 = $0.374. Revenue per visitor fell with the higher price.' },
            {
              do: 'Compute profit per visitor',
              ask: 'Control: 4.0% × $4. Test: 3.4% × $5. Which price earned more per visitor?',
              replies: ['$10: it had more buyers', '$11: the higher margin outweighed the lost sales', 'They tied exactly'],
              right: 1,
              why: 'Control: 0.04 × 4 = $0.16. Test: 0.034 × 5 = $0.17. Revenue fell, yet profit rose. Revenue alone points the wrong way here.',
            },
            { do: 'Check the noise', see: 'The profit gap is one cent a visitor, which could be chance at this sample size. The drop in buyers, 4.0% to 3.4%, is more clearly real: z is about 2.2.' },
            {
              do: 'Decide what to recommend',
              ask: 'What should Corinne recommend?',
              replies: ['Switch to $11 at once: profit is up and the result is certain', 'Run the test longer, since the profit gain is small, and watch repeat purchases', 'Switch to $9: more buyers always wins'],
              right: 1,
              why: 'A one-cent edge may be noise, and a higher price can cost repeat customers and reviews. Promising, not proven: collect more data.',
            },
          ],
          record: 'In your own words: why was revenue the wrong measure for this price test?',
          after: 'Corinne says to choose the metric before the test, and to make it profit.',
        },
      },
      {
        say: 'A good price test is a small experiment. Copy the checklist.',
        board: {
          title: 'Price test checklist',
          lines: [
            'Randomize who sees which price, by chance',
            'Pick the metric first: profit per visitor',
            'Decide the sample size before you start',
            'Do not stop the moment it looks good',
            'Watch repeat buying, returns and reviews too',
          ],
        },
      },
      { say: 'Check company rules and the law before testing prices on customers. Many firms test only on new visitors, or test different offers instead.' },
      { say: 'Price also signals quality. A price far below rivals can make a good product look cheap, so test the message as well as the number.' },
      { say: 'One more idea: tiers. Offer good, better and best, and customers sort themselves by how much they value the product. Each pays near their own limit.' },
      {
        check: {
          ask: 'A manager says: revenue fell after the price rise, so the rise failed. What is the best response?',
          replies: ['Agreed: revenue is the only goal', 'Revenue rises whenever price rises', 'Not necessarily: profit could still be higher', 'Revenue cannot fall after a price rise'],
          right: 2,
          why: 'Fewer sales at a higher margin can earn more profit even though revenue fell. Judge a price by profit, and by what happens to repeat buyers.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words why a price cut needs a bigger percent gain in volume than the size of the cut.',
          look: ['margin', 'profit', 'each sale', 'volume', 'break even'],
          model: 'A price cut shrinks the margin on every sale, and the margin is a small part of the price. To earn the same total profit you must make up the lost margin with more sales, which takes a bigger percent rise.',
        },
      },
      { pause: 'Any questions? Elasticity and break-even are the two worth getting solid.' },
      { say: 'Price is a lever, and you can test it. Next lesson: finding waste and weighing risk.' },
    ],
    recap: [
      'Revenue is price times quantity. Profit uses the margin: price minus unit cost.',
      'Elasticity = % change in quantity ÷ % change in price. Inelastic demand means a price rise raises revenue.',
      'To hold profit, a price cut needs volume of old margin ÷ new margin times the old: a gain far larger than the cut.',
      'Judge a price test by profit per visitor, with a random split, enough data and a look at repeat buying.',
    ],
    words: [
      { term: 'price elasticity', means: 'the percent change in quantity for a one percent change in price' },
      { term: 'inelastic', means: 'customers barely change what they buy when the price moves' },
      { term: 'elastic', means: 'customers react strongly to a price change' },
      { term: 'unit margin', means: 'the price minus the unit cost' },
      { term: 'break-even volume', means: 'the sales needed to earn the same profit after a change' },
      { term: 'A/B test', means: 'an experiment that gives two versions to groups chosen by chance' },
    ],
    homework: {
      deed: 'Work out what a real sale would have to win to pay for itself',
      how: 'Find a real current discount, like 20% off. Assume a margin you think is reasonable, such as 40%. The extra volume needed is d ÷ (margin − d), here 0.20 ÷ 0.20 = 100%. Redo it for margins of 30% and 60% and write what you notice about how the answer changes.',
      link: 'https://www.khanacademy.org/economics-finance-domain/microeconomics/elasticity-tutorial',
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 'ba304-3',
    title: 'Operations and risk analytics',
    minutes: 14,
    goals: [
      'Find the few causes behind most of a problem with a Pareto chart',
      'Tell normal variation from a signal with control limits',
      'Set safety stock, and weigh a risk by its expected loss',
    ],
    steps: [
      {
        say: 'Operations analytics asks: where do we lose time, money or product? Risk analytics asks: what could go wrong, and what is it worth to prevent?',
        board: {
          title: 'Operations and Risk Analytics',
          lines: [
            'Find the waste: Pareto analysis',
            'Is the process in control?',
            'Inventory and safety stock',
            'Risk: probability times impact',
          ],
        },
      },
      {
        say: 'A made-up online shop has 400 returns last month. Count them by cause.',
        board: {
          title: 'Returns by cause (400 total)',
          lines: [
            'Wrong size: 240',
            'Damaged in transit: 90',
            'Arrived late: 60',
            'Other: 10',
          ],
        },
      },
      { say: 'Sort the causes biggest first and add up the running share. That is a Pareto analysis. Often a few causes account for most of the trouble, but check.' },
      {
        solve: {
          title: 'Share of the top two causes',
          prompt: 'Using the table: wrong size 240, damaged 90, late 60, other 10, of 400 returns. What percent of returns come from the top two causes?',
          answer: 82.5,
          tolerance: 0.1,
          unit: 'percent',
          hints: [
            'The top two are wrong size and damaged: 240 + 90.',
            '330 out of 400. Divide, then write it as a percent.',
          ],
          solution: 'Top two: 240 + 90 = 330. 330 ÷ 400 = 0.825, or 82.5%. The first alone is 60%.',
          after: 'Two causes, 82.5% of the problem. That tells you where to start.',
        },
      },
      {
        check: {
          ask: 'Wrong size is 240 returns at $8 each. Damaged is 90 returns at $40 each. Which of these two causes costs more in total?',
          replies: ['Wrong size: it has more returns', 'Damaged: 90 × $40 = $3,600 beats 240 × $8 = $1,920', 'They cost the same', 'There is no way to tell'],
          right: 1,
          why: 'Counting is not costing. Damaged returns are fewer but cost five times as much each. Rank causes by total cost, then by how hard they are to fix.',
        },
      },
      { say: 'Now variation. A packing line averages 12 minutes an order, and some orders take 9, some 15. Is a 16 a problem, or just the usual wobble?' },
      {
        say: 'A control chart answers that. Draw the mean, then limits three standard deviations either side.',
        board: {
          title: 'A control chart',
          lines: [
            'Pack time: mean 12 min, SD 2 min (a stable stretch)',
            'Upper limit: 12 + 3 × 2 = 18',
            'Lower limit: 12 − 3 × 2 = 6',
            'A point outside, or a long run on one side: investigate',
            'Inside the limits: leave the process alone',
          ],
        },
      },
      { say: 'Chasing every wiggle makes things worse. A point inside the limits is normal variation. Change the process, not the worker, unless a signal says so.' },
      {
        check: {
          ask: 'The limits are 6 to 18 minutes. Today one order took 16 minutes. What is the right reaction?',
          replies: ['Scold the packer', 'Rebuild the line at once', 'Nothing special: it is inside the limits, so it is normal variation', 'Treat it as the new average'],
          right: 2,
          why: '16 minutes is within the limits of a stable process. Reacting to it adds noise. A point outside 6 to 18, or a long run on one side of the mean, is a real signal.',
        },
      },
      {
        say: 'Next, inventory. Too little stock loses sales. Too much ties up cash. Safety stock covers the wobble in demand while you wait for supply.',
        board: {
          title: 'Safety stock',
          lines: [
            'Safety stock = z × SD per day × √(lead time in days)',
            'z = 1.65 for about a 95% chance of not running out',
            'Reorder point = demand over lead time + safety stock',
            'The square root: daily wobbles partly cancel',
            'It assumes days are roughly independent',
          ],
        },
      },
      {
        lab: {
          title: 'Reorder point and safety stock',
          at: 2,
          intro: 'Come to the model whiteboard. Bao is working out when to reorder a best-selling item.',
          steps: [
            { do: 'Write the demand', see: 'Demand averages 100 a day with a standard deviation of 10 a day. The supplier takes 4 days to deliver.' },
            {
              do: 'Work out demand over the lead time',
              ask: 'Average demand over the 4 days is 400. What is the SD of demand over 4 days?',
              replies: ['20, which is 10 × √4', '40, which is 10 × 4', '10, the same as one day'],
              right: 0,
              why: 'Good days and bad days partly cancel, so the SD of a total grows with the square root of the days, not the days: 10 × 2 = 20.',
            },
            { do: 'Add a safety margin for a 95% service level', see: 'Safety stock = 1.65 × 20 = 33 units. Reorder when stock falls to 400 + 33 = 433 units.' },
            {
              do: 'Make the supplier slower',
              ask: 'Lead time rises from 4 days to 16. What happens to safety stock?',
              replies: ['It doubles, to about 66', 'It quadruples, to about 132', 'It stays at 33'],
              right: 0,
              why: 'SD over 16 days is 10 × √16 = 40, twice 20. Safety stock = 1.65 × 40 = 66. Four times the lead time needs twice the cushion.',
            },
          ],
          record: 'In your own words: why does safety stock grow with the square root of the lead time?',
          after: 'Bao says the formula is easy; the hard part is getting an honest standard deviation.',
        },
      },
      {
        solve: {
          title: 'Compute safety stock',
          prompt: 'Daily demand has a standard deviation of 15 units. The lead time is 9 days. For a 95% service level z = 1.65. Compute safety stock = z × SD × √lead time, to the nearest tenth.',
          answer: 74.3,
          tolerance: 0.5,
          unit: 'units',
          hints: [
            'The square root of 9 days is 3.',
            'SD over the lead time: 15 × 3 = 45. Multiply by 1.65.',
          ],
          solution: 'SD over lead time = 15 × √9 = 15 × 3 = 45. Safety stock = 1.65 × 45 = 74.25, about 74 units.',
          after: 'About 74 units of cushion. It is the price of a 95% chance of never running out.',
        },
      },
      { say: 'Corinne\'s rule for any operations number: compared with what? Last month, last year, a rival, or the process\'s own limits.' },
      { say: 'Risk next. Two numbers describe it: how likely, and how bad. Multiply them and you get the expected loss.' },
      {
        say: 'Expected loss tells you roughly what a fix is worth. Follow this one.',
        board: {
          title: 'Risk and expected loss',
          lines: [
            'Expected loss = probability × impact',
            'Supplier fails: 5% a year × $200,000 = $10,000',
            'A second supplier costs $6,000 a year, cuts the risk to 1%',
            'New expected loss: 1% × $200,000 = $2,000',
            'Saves $8,000 a year for $6,000: worth a look',
          ],
        },
      },
      { say: 'Expected loss has limits. Probabilities are guesses, and a rare disaster can sink a firm even if its expected loss is small. Use ranges and scenarios.' },
      {
        check: {
          ask: 'A flood has a 2% chance a year of causing $500,000 of damage. Insurance costs $6,000 a year. What does expected loss say?',
          replies: ['Expected loss is $10,000 a year, so insurance at $6,000 may be worth buying', 'Expected loss is $1,000, so skip insurance', 'Expected loss is $500,000', 'Expected loss cannot be computed'],
          right: 0,
          why: '0.02 × $500,000 = $10,000 a year. Insurance at $6,000 costs less, and it also removes the chance of a loss big enough to threaten the business.',
        },
      },
      {
        note: {
          prompt: 'In your own words: how would you find the biggest source of waste in something you do each week?',
          example: 'List each cause with a count or a cost, sort biggest first, and look at the top two. Start with the one that is both big and cheap to fix.',
        },
      },
      { pause: 'Any questions? Control limits and safety stock both rest on the standard deviation, so ask if that part is hazy.' },
      { say: 'That is operations and risk: count the causes, respect the wobble, and price what could go wrong. Next, the capstone.' },
    ],
    recap: [
      'A Pareto analysis ranks causes by count or, better, by cost. A few causes often dominate.',
      'Control limits at mean ± 3 SD separate normal variation from signals. Do not chase points inside them.',
      'Safety stock = z × daily SD × √(lead time days). Reorder point = lead-time demand + safety stock.',
      'Expected loss = probability × impact. It roughly prices a fix, but rare disasters need scenarios.',
    ],
    words: [
      { term: 'Pareto analysis', means: 'ranking causes from biggest to smallest to find where to focus' },
      { term: 'control chart', means: 'a chart of a process over time with limits that mark normal variation' },
      { term: 'common-cause variation', means: 'the normal wobble in a stable process' },
      { term: 'safety stock', means: 'extra inventory held to cover surprises in demand or delivery' },
      { term: 'lead time', means: 'the days between placing an order and receiving it' },
      { term: 'expected loss', means: 'the probability of a bad event times its cost' },
    ],
    homework: {
      deed: 'Run a Pareto analysis on your own spending or your own time',
      how: 'Take a month of spending by category, or a week of how you spent your time. Sort the categories from biggest to smallest and compute the running share. How many categories make up about 80%? Write what you would try to change first, and why that one.',
      link: 'https://asq.org/quality-resources/pareto',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 'ba304-4',
    title: 'Capstone: a data project for a real decision',
    minutes: 14,
    goals: [
      'Turn a vague worry into a decision, a question and a metric',
      'Audit data for what is missing, and test a result against its uncertainty',
      'Write a one-page recommendation with a number, a risk and a next step',
    ],
    steps: [
      {
        say: 'Employers hire analysts who finish. Anyone can run a model. Few can take a vague worry to a decision someone acts on. That is today.',
        board: {
          title: 'Capstone: A Data Project',
          lines: [
            'Start with the decision, not the data',
            'Plan: metric, data, method',
            'Do the analysis and test your own doubts',
            'Recommend, with numbers and limits',
          ],
        },
      },
      {
        say: 'Five steps, in order. Skip one and the project tends to fail at the end, when it is expensive to fix.',
        board: {
          title: 'The five steps',
          lines: [
            '1. The decision, and who makes it',
            '2. The question and the metric',
            '3. The data you have, and what is missing',
            '4. The analysis, with checks',
            '5. The recommendation, on one page',
          ],
        },
      },
      { say: 'Our case, made up. A subscription-box owner says: customers keep leaving, do something. That is a worry, not a question yet.' },
      { say: 'Turn it into a decision: should we give a $10 credit to subscribers likely to cancel? If you cannot name the decision, you are not ready.' },
      { say: 'Then pick a metric before you see results: how many more at-risk subscribers are still subscribed after three months, net of the cost of the credit.' },
      {
        check: {
          ask: 'Which is the best framing for the owner\'s worry?',
          replies: ['Analyze everything we know about subscribers', 'Should we offer a $10 credit to at-risk subscribers, judged by who stays?', 'Why is the world so fickle?', 'Build a model that predicts everything'],
          right: 1,
          why: 'A good question names a decision, a group and a way to judge the result. The others are topics, and could keep an analyst busy forever without helping anyone choose.',
        },
      },
      {
        say: 'Step three is a data audit. Ask these before you trust a single number. Remember the bomber map: who is missing?',
        board: {
          title: 'Data audit questions',
          lines: [
            'Where did it come from, and how recent is it?',
            'What does each column really mean?',
            'How much is missing, duplicated or odd?',
            'Who is NOT in this data?',
            'Does a quick plot match what the business knows?',
          ],
        },
      },
      {
        lab: {
          title: 'Planning the project on one board',
          at: 2,
          intro: 'Come to the model whiteboard. Bao has written the owner\'s worry at the top. Let us plan the project beneath it.',
          steps: [
            { do: 'Write the decision at the top', see: 'Offer a $10 credit to at-risk subscribers, or not. Metric: subscribers still active after three months, minus the credit\'s cost.' },
            { do: 'List the data and its gaps', see: 'Orders, cancellations, support tickets, and a satisfaction survey. The gap: the survey went only to current subscribers.' },
            {
              do: 'Think about the survey gap',
              ask: 'The survey reached only people who are still subscribed. What is the risk?',
              replies: ['It misses the unhappy people who already left, so satisfaction looks too good', 'None: more data is always better', 'It overstates cancellations'],
              right: 0,
              why: 'Like the planes that never came back, the missing customers hold the answer. A survey of survivors flatters the product.',
            },
            { do: 'Choose the comparison', see: 'Offer the credit to a random half of the at-risk list. Keep the other half as a control. Compare how many are still subscribed after three months.' },
            {
              do: 'Defend the control group',
              ask: 'Why keep a random control group?',
              replies: ['It makes the test cheaper', 'So every customer gets the credit', 'Without it you cannot tell the credit\'s effect from what would have happened anyway'],
              right: 2,
              why: 'Some at-risk customers would have stayed regardless. Only a comparison group shows how many the credit actually saved.',
            },
          ],
          record: 'In your own words: write the decision, the metric and the comparison for the project.',
          after: 'Bao says a project plan should fit on a board. If it does not, it is not a plan yet.',
        },
      },
      { say: 'Step four: the analysis. Start simple. Compare two groups. A plain comparison you can explain beats a clever model you cannot.' },
      {
        say: 'The test has run for three months. Here are the made-up results, with the numbers that matter for the decision.',
        board: {
          title: 'The test result',
          lines: [
            'Credit group: 1,000 at-risk subscribers, 300 left',
            'Control group: 1,000 at-risk subscribers, 350 left',
            'Churn: 30% against 35%, five points lower',
            'The credit costs $10 per subscriber offered',
            'A saved subscriber is worth $300 in margin',
          ],
        },
      },
      {
        solve: {
          title: 'Net benefit of the credit',
          prompt: 'Offering the credit to 1,000 at-risk subscribers saved 50 of them (350 − 300 cancellations). The credit cost $10 for each of the 1,000 offered, and each saved subscriber is worth $300 in margin. What is the net benefit in dollars?',
          answer: 5000,
          unit: 'dollars',
          hints: [
            'Value of the saved subscribers: 50 × $300.',
            'That is $15,000. The credit cost 1,000 × $10.',
          ],
          solution: 'Value of 50 saved subscribers = 50 × $300 = $15,000. Cost = 1,000 × $10 = $10,000. Net benefit = $15,000 − $10,000 = $5,000.',
          after: 'Plus $5,000. But a good analyst asks how sure that number is.',
        },
      },
      { say: 'Five points is an estimate from one sample. Break-even is $10,000 ÷ $300: about 33 saved, or 3.3 points. How far could the true gap be from 5?' },
      {
        say: 'The standard error of the gap is about 2.1 points, so the 95% interval is 0.9 to 9.1. Test the decision at both ends: sensitivity.',
        board: {
          title: 'Sensitivity',
          lines: [
            'Break-even: 10,000 ÷ 300 = 33 saved, or 3.3 points',
            'Test result: 5 points; 95% interval about 0.9 to 9.1',
            'Best case: 91 saved: +$17,300',
            'Worst case: 9 saved: −$7,300',
            'Honest summary: probably pays, not certain',
          ],
        },
      },
      {
        check: {
          ask: 'The break-even is 3.3 points. The test found 5 points, with an interval of about 0.9 to 9.1. What is the fairest conclusion?',
          replies: ['The credit certainly pays for itself', 'The credit certainly loses money', 'The credit probably pays, but the interval includes losing outcomes, so stage the rollout', 'The test says nothing'],
          right: 2,
          why: 'The estimate is above break-even, but the interval reaches below it. Say that it probably pays, say how it could fail, and choose a next step that limits the risk.',
        },
      },
      {
        say: 'Step five: the recommendation. Lead with the answer. Give one number, the main risk, and the next step. A page, no jargon.',
        board: {
          title: 'The one-page recommendation',
          lines: [
            'First: what you recommend',
            'Then: the one number that supports it',
            'Then: the main risk, honestly stated',
            'Then: the next step and who does it',
            'Everything else goes in an appendix',
          ],
        },
      },
      {
        code: {
          title: 'Write the recommendation',
          kind: 'write',
          prompt: 'Write a recommendation of 4 to 7 sentences for the box owner. Facts: the $10 credit cut cancellations among at-risk subscribers from 35% to 30%; offered to 1,000 it nets about $5,000; the true effect could be as low as one point, which would lose money. Lead with your advice, give a number, name the risk and end with a next step.',
          starter: 'The analysis was interesting and shows that the credit may have some effect. More research is needed before anything is decided.',
          tests: [
            { name: 'Four to seven sentences', sentences: [4, 7] },
            { name: 'Between 50 and 140 words', words: [50, 140] },
            { name: 'States a recommendation (recommend, should or offer)', uses: '\\b(recommend|recommendation|should|offer|offering)\\b', flags: 'i' },
            { name: 'Gives at least one number', uses: '\\d' },
            { name: 'Names the risk (risk, could be, might or but)', uses: '\\b(risk|could be|might|uncertain|but|however)\\b', flags: 'i' },
            { name: 'Ends with a next step (first, then, next, half or pilot)', uses: '\\b(first|then|next|half|pilot|month)\\b', flags: 'i' },
            { name: 'No filler such as "interesting"', lacks: '\\binteresting\\b', flags: 'i' },
          ],
          hints: [
            'Start with the advice itself: I recommend offering the credit, in stages.',
            'Then the number: cancellations fell from 35% to 30%, worth about $5,000 per 1,000 offered. Then the risk: the true effect could be as low as one point.',
            'End with a next step, such as rolling out to half the list first and checking after a month.',
          ],
          solution: 'I recommend offering the $10 credit to at-risk subscribers, but in stages. In our test it cut cancellations from 35% to 30%, which saves about 50 subscribers per 1,000 offered and nets about $5,000 after the credit\'s cost. The risk is that the true effect could be as low as one point, and at that size the credit would lose money. So I would roll it out to half of the at-risk list first. Then I would check retention after one month before offering it to everyone.',
          review: 'The professor looks for advice up front, one clear number, an honest statement of the risk, and a concrete next step, in plain language.',
          after: 'Advice first, then the number, the risk and the step. A busy owner can act on that.',
        },
      },
      { say: 'Two last habits. Keep notes so someone else could repeat your work, including where the data came from. And list your assumptions for doubters.' },
      {
        explain: {
          ask: 'Explain in your own words why a good project plan names the decision before it touches the data.',
          look: ['decision', 'question', 'metric', 'action', 'data'],
          model: 'Without a decision, there is nothing to judge the analysis by, and you can drown in data that changes no one\'s action. Naming the decision first tells you which metric and which data matter.',
        },
      },
      { pause: 'Any questions? This is the last lesson of the class, so ask what is left.' },
      { say: 'You can frame a decision, audit data, test your own result and write it up. That is a real work sample. Do one on your own data.' },
    ],
    recap: [
      'Start from the decision, then the question and the metric. The data come after.',
      'Audit the data: source, meaning, gaps, and above all who is missing.',
      'Test the result against its uncertainty, and run best and worst cases against the break-even.',
      'Write one page: the advice, one number, the main risk and a next step, in plain words.',
    ],
    words: [
      { term: 'decision', means: 'the choice the analysis is meant to help someone make' },
      { term: 'metric', means: 'the number you will judge the result by, chosen before you look' },
      { term: 'data audit', means: 'checking where data came from, what it means and what is missing' },
      { term: 'survivorship bias', means: 'drawing conclusions from only the cases that remain, ignoring those that dropped out' },
      { term: 'sensitivity analysis', means: 'checking how the decision changes if the numbers are better or worse' },
      { term: 'break-even', means: 'the result at which a decision neither gains nor loses money' },
    ],
    homework: {
      deed: 'Write a one-page recommendation on a real decision from your own data',
      how: 'Pick a small real decision, such as which subscription to cancel or whether a habit pays off. State the decision, the metric and the data you have. Do a simple comparison with your own numbers. Write the page: the advice, one number, the main risk and the next step.',
      link: 'https://www.khanacademy.org/economics-finance-domain/core-finance',
    },
  },

  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'ba304-5',
    title: 'Segmentation practice: RFM scores and cohort tables',
    minutes: 14,
    goals: [
      'Score a customer list by RFM using fifths, the right way round',
      'Read a cohort retention table down its columns, not across its rows',
      'Compute lifetime value on margin, and catch the revenue mistake',
    ],
    steps: [
      {
        say: 'Practice day. You met RFM, churn and lifetime value in lesson one. Now we use them on messier lists until the moves are automatic.',
        board: {
          title: 'Segmentation Practice',
          lines: [
            'Score RFM with fifths',
            'Read a cohort table',
            'Lifetime value on margin, not revenue',
            'Catch the mistakes before your manager does',
          ],
        },
      },
      { say: 'How do you turn “days since last purchase” into a score from 1 to 5? The common way is fifths, also called quintiles.' },
      {
        say: 'Sort the customers by one measure and cut the list into five equal groups. Watch the direction for recency.',
        board: {
          title: 'Scoring by fifths',
          lines: [
            'Sort 1,000 customers by spend: top 200 get a 5',
            'Next 200 get a 4, and so on down to 1',
            'Recency is reversed: fewest days = 5',
            'Do the same for frequency',
            'Read the three digits: 5-5-5 is a champion',
          ],
        },
      },
      { say: 'The classic slip is scoring recency like spend, so that the customers who left long ago get a 5. Always ask: is a big number good here?' },
      { say: "Fifths also struggle with ties. If half your customers bought exactly once, frequency cannot split evenly. Give ties the same score and say so." },
      {
        check: {
          ask: 'A customer scores R = 1, F = 5, M = 5. What does that mean?',
          replies: ['A new customer trying you out', 'A big, frequent buyer who has not bought in a long time', 'A champion buying right now', 'A small buyer who is about to leave'],
          right: 1,
          why: 'High frequency and spend, lowest recency. This was one of your best customers and has gone quiet. It is the classic win-back case.',
        },
      },
      {
        say: 'Now a cohort table. Each row is the month customers joined. Each column is how many months since they joined.',
        board: {
          title: 'Retention by cohort (share still active)',
          lines: [
            'Joined     Month 1   Month 2   Month 3',
            'January     80%       68%       60%',
            'February    78%       64%       55%',
            'March       70%       52%       ?',
            'Read DOWN a column: same age, different start',
          ],
        },
      },
      { say: 'Reading across a row tells you how one cohort fades. Reading down a column compares cohorts at the same age. Down is where the news is.' },
      {
        solve: {
          title: 'A cohort’s retention',
          prompt: 'In March, 400 customers joined. Three months later, 248 of them are still active. What share of the March cohort is retained at month 3, as a percent?',
          answer: 62,
          unit: '%',
          hints: [
            'Retention = still active ÷ joined.',
            '248 ÷ 400, then times 100.',
          ],
          solution: 'Retention = 248 ÷ 400 = 0.62, or 62%. Compare it with January’s 60% and February’s 55% at the same age.',
          after: 'Sixty-two percent. March started weaker in month one but held on better by month three.',
        },
      },
      { say: "Two cautions. The newest cohorts have empty squares because they are not old enough yet. And a small cohort wobbles a lot from month to month." },
      {
        lab: {
          title: 'Reading a cohort heat map',
          at: 1,
          intro: 'Come to the data wall. Corinne has shaded a year of cohorts: darker squares mean more customers still active. Made-up data again.',
          steps: [
            { do: 'Look down the month-3 column', see: 'The squares are dark for January to May, then turn pale from June on. Younger cohorts lose more customers by month three.' },
            {
              do: 'Find what changed in June',
              ask: 'Corinne’s notes say a 50%-off sign-up offer began in June. What is the most likely story?',
              replies: ['The offer drew bargain hunters who leave once the discount ends', 'The product got worse in every way', 'The cohorts are the wrong size'],
              right: 0,
              why: 'A deep discount wins customers who came for the price. They leave when it ends. The offer raised sign-ups and lowered quality.',
            },
            { do: 'Split June’s cohort by offer and no offer', see: 'Customers who joined without the offer keep 61% at month 3, like the spring. Those who used it keep 38%.' },
            {
              do: 'Choose the next step',
              ask: 'What should the analyst suggest?',
              replies: ['Stop all sign-up offers', 'Compare the lifetime value of offer customers with the cost of the offer', 'Hide the pale squares'],
              right: 1,
              why: 'Offer customers may still be worth having if their value beats the discount. Price the trade-off before you kill the offer.',
            },
          ],
          record: 'In your own words: why did splitting the June cohort tell you more than the heat map alone?',
          after: 'That is the move: see a change in a column, then split the cohort to find who changed.',
        },
      },
      { say: "When one cohort looks different, ask how it was won. Offers, ad channels and seasons all leave their mark on the customers they bring." },
      { say: 'Last, lifetime value. People love to compute it on revenue because revenue is the number on the dashboard. That overstates it badly.' },
      {
        say: 'Margin is what is left after the cost of serving the customer. Lifetime value counts margin, never the price.',
        board: {
          title: 'Revenue vs. margin',
          lines: [
            'Subscription: $50 a month',
            'Cost to serve: $30 a month, so margin = $20',
            'Churn 5% a month: lifetime = 20 months',
            'Wrong: 50 × 20 = $1,000',
            'Right: 20 × 20 = $400',
          ],
        },
      },
      {
        solve: {
          title: 'Lifetime value on margin',
          prompt: 'A meal-kit box sells for $60 a month. Food, packing and shipping cost $45 a month per customer. Each month 6% of customers cancel. Using lifetime = 1 ÷ churn, what is the lifetime value, to the nearest dollar?',
          answer: 250,
          tolerance: 1,
          unit: 'dollars',
          hints: [
            'Margin = $60 − $45 = $15 a month.',
            'Lifetime = 1 ÷ 0.06 ≈ 16.7 months. Multiply by $15.',
          ],
          solution: 'Margin = 60 − 45 = $15 a month. Lifetime = 1 ÷ 0.06 = 16.67 months. Value = 15 × 16.67 = $250. On revenue it would be a misleading $1,000.',
          after: 'Two hundred fifty dollars, not a thousand. Spend $400 to win this customer and you lose money on each one.',
        },
      },
      { say: "The same goes for payback. Divide the acquisition cost by the monthly margin, never by the monthly price." },
      {
        check: {
          ask: 'A team says each customer is worth $1,000, computed as price × lifetime. Ads cost $300 per new customer. What should you ask first?',
          replies: ['Can we spend more on ads?', 'Was that $1,000 revenue or margin?', 'Which color is the dashboard?', 'How many customers do we have?'],
          right: 1,
          why: 'If it is revenue, the true value may be far lower, maybe below the $300 ad cost. Check the margin before anyone raises the ad budget.',
        },
      },
      {
        explain: {
          ask: 'Explain to a new teammate why you read a cohort table down its columns.',
          look: ['same age', 'compare', 'cohort', 'change'],
          model: 'Each column holds cohorts at the same age, like month three. Reading down compares them fairly, so a drop shows that something changed for newer customers.',
        },
      },
      { pause: 'Any questions? Fifths, cohorts and margin are the three places beginners slip most, so ask now.' },
      { say: 'Next practice day is pricing: elasticity, break-even volume and reading a price test by profit.' },
    ],
    recap: [
      'Score RFM by fifths: sort, cut into five equal groups. Recency is reversed, so the most recent buyers get a 5.',
      'In a cohort table, read down a column to compare cohorts at the same age. Then split a weak cohort to find who changed.',
      'Lifetime value uses margin: price minus the cost to serve. Using revenue can overstate it several times.',
    ],
    words: [
      { term: 'quintile', means: 'one fifth of a sorted list; used to turn a measure into a 1–5 score' },
      { term: 'cohort table', means: 'a grid of retention with join months as rows and months since joining as columns' },
      { term: 'retention rate', means: 'the share of a cohort still active after a given time' },
      { term: 'heat map', means: 'a table shaded so that larger numbers look darker' },
      { term: 'cost to serve', means: 'the direct cost of supplying one customer for a period' },
    ],
    homework: {
      deed: 'Build a small cohort table from a real list you keep',
      how: '1. Pick a list with start dates, such as subscriptions you have signed up for, apps you installed, or members of a club you run. 2. In a spreadsheet, give each item a start month and mark, for months 1, 2 and 3, whether it was still in use. 3. Make a table with start months as rows and months since start as columns, showing the share still active. 4. Read down each column and write two sentences on what you see. Save the file.',
      link: 'https://support.google.com/docs/answer/1272900',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'ba304-6',
    title: 'Pricing practice: elasticity, break-even and price tests',
    minutes: 14,
    goals: [
      'Compute an elasticity with the midpoint method',
      'Work out the volume a discount must win to keep profit level',
      'Read a price test by profit per visitor, with its traps',
    ],
    steps: [
      {
        say: 'Pricing practice. Lesson two gave you elasticity and break-even. Today you work them on realistic numbers and learn where people go wrong.',
        board: {
          title: 'Pricing Practice',
          lines: [
            'Midpoint elasticity',
            'Break-even volume for a discount',
            'Profit per visitor in a test',
            'The traps: novelty, mix and margin',
          ],
        },
      },
      { say: 'First, a small fix to elasticity. Percent changes depend on which end you start from. The midpoint method uses the average as the base.' },
      { say: "Why bother? From $4 to $5 is a 25% rise, but from $5 back to $4 is a 20% fall. The midpoint gives one answer both ways." },
      {
        say: 'Here is the midpoint method worked through on a coffee price.',
        board: {
          title: 'Midpoint elasticity',
          lines: [
            '% change = change ÷ average of old and new',
            'Price $4.00 → $5.00: 1.00 ÷ 4.50 = 22.2%',
            'Cups 500 → 400: −100 ÷ 450 = −22.2%',
            'Elasticity = −22.2% ÷ 22.2% = −1.0',
            'Near −1: revenue barely moves',
          ],
        },
      },
      {
        solve: {
          title: 'A midpoint elasticity',
          prompt: 'A gym raises its day pass from $10 to $12. Daily passes sold fall from 220 to 180. Using the midpoint method, what is the price elasticity? Give a negative number to two decimals.',
          answer: -1.1,
          tolerance: 0.02,
          accept: ['-1.10'],
          hints: [
            'Price change: 2 ÷ 11 = 18.2%. Quantity change: −40 ÷ 200 = −20%.',
            'Elasticity = −20% ÷ 18.2%.',
          ],
          solution: 'Price: (12 − 10) ÷ 11 = 0.182. Quantity: (180 − 220) ÷ 200 = −0.20. Elasticity = −0.20 ÷ 0.182 = −1.10. Slightly elastic.',
          after: 'About −1.1. Revenue barely moved, so the question becomes profit.',
        },
      },
      { say: 'Elasticity tells you about revenue. Your manager cares about profit. A discount must win enough extra units to make up for the thinner margin.' },
      {
        say: 'The break-even rule you met, used on a real discount.',
        board: {
          title: 'Break-even volume for a discount',
          lines: [
            'Old margin × old units = new margin × new units',
            'Price $20, cost $12: margin $8',
            '15% off: price $17, margin $5',
            'New units ÷ old = 8 ÷ 5 = 1.6',
            'Units must rise 60% just to break even',
          ],
        },
      },
      {
        solve: {
          title: 'How much must volume rise?',
          prompt: 'A candle sells for $25 and costs $15 to make. The shop plans a 20% discount, so the price becomes $20. By what percent must units rise to keep the same total margin?',
          answer: 100,
          unit: '%',
          hints: [
            'Old margin = $10. New margin = $20 − $15 = $5.',
            'New units ÷ old units = 10 ÷ 5.',
          ],
          solution: 'Old margin = 25 − 15 = $10. New margin = 20 − 15 = $5. Units must be 10 ÷ 5 = 2 times as many: up 100% just to break even.',
          after: 'Double the sales to stand still. That is why deep discounts on thin margins are dangerous.',
        },
      },
      { say: "Discounts can still make sense: to clear old stock, win customers who come back, or match a rival. Name the reason and check it later." },
      {
        check: {
          ask: 'A 20% discount on a high-margin product and on a low-margin product. Which needs the bigger rise in units to break even?',
          replies: ['The high-margin product', 'The low-margin product', 'They need the same rise', 'Neither needs a rise'],
          right: 1,
          why: 'The discount eats a bigger share of a thin margin. A 20% cut can halve a low margin, which needs double the units, but trims a fat margin only a little.',
        },
      },
      { say: 'Now a test. Two prices, shown to random visitors. You compare profit per visitor, because conversion and order size both move.' },
      {
        say: 'Here is a test read the right way.',
        board: {
          title: 'Price test, 5,000 visitors each',
          lines: [
            'A: $30, cost $18, 200 buy: margin 200 × 12 = $2,400',
            'B: $36, cost $18, 160 buy: margin 160 × 18 = $2,880',
            'Profit per visitor: A $0.48, B $0.58',
            'B sells fewer but earns more',
            'Check: enough sales? a full week? repeat buying?',
          ],
        },
      },
      {
        solve: {
          title: 'Profit per visitor',
          prompt: 'In a test, price C is $45 with a unit cost of $25. Out of 4,000 visitors, 120 buy. What is the profit per visitor, in dollars?',
          answer: 0.6,
          tolerance: 0.01,
          unit: 'dollars',
          accept: ['0.60', '$0.60'],
          hints: [
            'Margin per sale = $45 − $25 = $20.',
            'Total margin = 120 × $20 = $2,400. Divide by 4,000 visitors.',
          ],
          solution: 'Margin per sale = 45 − 25 = $20. Total = 120 × 20 = $2,400. Per visitor = 2,400 ÷ 4,000 = $0.60.',
          after: 'Sixty cents a visitor. Now you can rank C against A and B on the same scale.',
        },
      },
      { say: "Randomize who sees which price, by visitor rather than by day, so that weekends and paydays land in both arms equally." },
      { say: 'Three traps. Novelty: a new price looks odd for a week. Mix: one arm got more weekend traffic. And a too-short test that stops on a lucky day.' },
      {
        check: {
          ask: 'A price test is stopped on day 2 because B is ahead. What is the main risk?',
          replies: ['B was ahead by luck, and the lead may vanish with more days', 'The test cost too much', 'Visitors saw both prices', 'Nothing: two days is plenty'],
          right: 0,
          why: 'Stopping the moment a lead appears picks a lucky moment. Decide the length in advance, usually at least a full week, and do not peek-and-stop.',
        },
      },
      {
        note: {
          prompt: 'In your own words: why do we judge a price test by profit per visitor rather than by sales or revenue?',
          example: 'A higher price can sell fewer but earn more on each. Profit per visitor counts both the buyers lost and the margin gained, on the same base.',
        },
      },
      { pause: 'Any questions? Break-even volume surprises people every time, so if the 100% felt odd, ask.' },
      { say: 'Next practice day: operations and risk numbers, with the slips that make a plant manager stop trusting you.' },
    ],
    recap: [
      'Midpoint elasticity: each percent change uses the average of old and new as its base, so the answer is the same in both directions.',
      'Break-even volume for a discount = old margin ÷ new margin. Thin margins need huge rises.',
      'Judge a price test by profit per visitor, run for a set time, at least a full week, and watch for novelty and mix.',
    ],
    words: [
      { term: 'midpoint method', means: 'computing a percent change against the average of the old and new values' },
      { term: 'break-even volume', means: 'the sales needed after a price change to earn the same total margin' },
      { term: 'profit per visitor', means: 'total margin in a test arm divided by the visitors who saw it' },
      { term: 'novelty effect', means: 'a short-lived change in behavior because something is new' },
      { term: 'peeking', means: 'checking a test early and stopping when it looks good, which favors luck' },
    ],
    homework: {
      deed: 'Check a real store discount: how much must sales rise to break even?',
      how: '1. Find a real sale offer, online or in a shop window. 2. Guess the unit cost: many retailers pay around half the regular price, so say so as your assumption. 3. Work out the margin before and after the discount. 4. Compute how much units must rise to keep the same margin. 5. Write three sentences: is the sale likely to pay, and what else might the store want from it, like clearing old stock?',
      link: 'https://www.khanacademy.org/economics-finance-domain/microeconomics/elasticity-tutorial',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'ba304-7',
    title: 'Operations practice: waste, limits and stock',
    minutes: 14,
    goals: [
      'Rank causes by cost, not count, in a Pareto analysis',
      'Spot a run that signals a shift even inside the control limits',
      'Compute a reorder point and an expected loss on realistic numbers',
    ],
    steps: [
      {
        say: 'Operations practice. You know Pareto charts, control limits, safety stock and expected loss. Today we apply them to a small warehouse.',
        board: {
          title: 'Operations Practice',
          lines: [
            'Pareto by cost, not by count',
            'Signals inside the limits',
            'Reorder point from real numbers',
            'Expected loss of a fix',
          ],
        },
      },
      { say: 'A Pareto chart counted by events can point you at the wrong cause. A frequent cheap problem may matter less than a rare expensive one.' },
      { say: "Costing each error takes work: refunds, reshipping, staff time, a lost customer. Use rough numbers if you must, and write your assumptions down." },
      {
        say: 'The warehouse’s shipping errors last quarter, counted and costed.',
        board: {
          title: 'Errors: count vs. cost',
          lines: [
            'Wrong label: 300 errors × $4 = $1,200',
            'Wrong item: 80 errors × $35 = $2,800',
            'Damaged box: 40 errors × $90 = $3,600',
            'By count, labels lead. By cost, damage leads',
            'Fix what costs most, if it is fixable',
          ],
        },
      },
      {
        check: {
          ask: 'By count, wrong labels are the top cause. By cost, damaged boxes are. Which should the manager tackle first, other things equal?',
          replies: ['Wrong labels, because there are more of them', 'Damaged boxes, because they cost the most', 'Whichever was reported last', 'Neither until next quarter'],
          right: 1,
          why: 'The goal is to cut the loss, so rank by cost. If labels were nearly free to fix, that might change the order, so ask what each fix costs too.',
        },
      },
      { say: 'Control charts next. A point outside mean ± 3 SD is a signal. So is a run: eight points in a row on one side of the mean.' },
      {
        say: 'Why a run counts: if the process is stable, each point is above or below the mean like a coin flip.',
        board: {
          title: 'A run of eight',
          lines: [
            'Stable process: above or below is about 50/50',
            'Eight in a row on one side: 2 × 0.5⁸',
            '= 2 × 0.0039 ≈ 0.8% by chance',
            'So a run of eight says the mean has moved',
            'Look for what changed when the run began',
          ],
        },
      },
      {
        lab: {
          title: 'A shift hiding inside the limits',
          at: 1,
          intro: 'Come to the data wall. Bao has plotted daily packing time at the warehouse with its limits of 11 to 29 minutes.',
          steps: [
            { do: 'Scan for points outside the limits', see: 'None. Every day sits between 11 and 29 minutes.' },
            { do: 'Look for runs', see: 'From the 12th on, nine days in a row sit above the mean of 20, between 21 and 26 minutes.' },
            {
              do: 'Decide what it means',
              ask: 'What does the run of nine tell you?',
              replies: ['Nothing: all points are inside the limits', 'The average has probably shifted up since the 12th', 'The limits are wrong and must be widened'],
              right: 1,
              why: 'Nine in a row above the mean is very unlikely by chance. The process has changed even though no single day looks alarming.',
            },
            { do: 'Check the log for the 12th', see: 'A new box supplier started on the 12th. The boxes come flat and take longer to fold.' },
          ],
          record: 'In your own words: how can a process be out of control with no point outside the limits?',
          after: 'Bao says the chart did its job: it pointed at a date, and the date pointed at a cause.',
        },
      },
      { say: "Other run rules exist, such as six points in a row rising or falling. Your team should pick its rules in advance and write them down." },
      { say: 'Stock now. You know safety stock. The reorder point adds the average demand over the lead time on top.' },
      {
        say: 'One worked case, and then yours.',
        board: {
          title: 'Reorder point',
          lines: [
            'Demand 50 a day, SD 8 a day, lead time 9 days',
            'Lead-time demand: 50 × 9 = 450',
            'Safety: 1.65 × 8 × √9 = 1.65 × 24 = 39.6',
            'Reorder at about 490 units',
            'Common slip: forgetting the square root',
          ],
        },
      },
      {
        solve: {
          title: 'Compute a reorder point',
          prompt: 'A part sells 30 a day with a daily SD of 6. The supplier takes 16 days. For a 95% service level use z = 1.65. Reorder point = demand over the lead time + z × SD × √lead time. What is it, to the nearest whole unit?',
          answer: 520,
          tolerance: 1,
          unit: 'units',
          hints: [
            'Lead-time demand = 30 × 16 = 480. The square root of 16 is 4.',
            'Safety stock = 1.65 × 6 × 4 = 39.6. Add it to 480.',
          ],
          solution: 'Lead-time demand = 30 × 16 = 480. SD over lead time = 6 × √16 = 24. Safety = 1.65 × 24 = 39.6. Reorder point = 480 + 39.6 ≈ 520 units.',
          after: 'About 520. Forget the square root and you would hold 158 units of safety stock instead of 40.',
        },
      },
      { say: 'Last, the price of a fix. Packing tables with padding cost $2,000. They should cut damaged boxes, now 40 a quarter at $90, by half.' },
      { say: "Payback is a simple screen. It ignores what happens after the payback, so for bigger projects add the total savings over a year or two." },
      {
        solve: {
          title: 'Is the fix worth it?',
          prompt: 'Damaged boxes cost $3,600 a quarter (40 × $90). Padded tables costing $2,000 once would cut damage by half. How many quarters until the tables pay for themselves?',
          answer: 1.11,
          tolerance: 0.02,
          unit: 'quarters',
          accept: ['1.1'],
          hints: [
            'Half of $3,600 is saved each quarter.',
            'Payback = $2,000 ÷ $1,800.',
          ],
          solution: 'Savings = 0.5 × 3,600 = $1,800 a quarter. Payback = 2,000 ÷ 1,800 = 1.11 quarters, a little over three months.',
          after: 'Paid back in about a quarter. That is a fix most managers will sign.',
        },
      },
      {
        check: {
          ask: 'Your reorder point uses lead time 9 days, but the supplier lately takes 9 to 15. What is the honest fix?',
          replies: ['Keep 9: it is the contract', 'Use the lead time you really see, and widen the cushion for its wobble', 'Remove safety stock entirely', 'Order every day'],
          right: 1,
          why: 'A plan built on the promised lead time fails when the real one is longer. Use the observed lead time, and remember that a wobbly lead time needs more cushion.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what is the difference between ranking causes by count and ranking them by cost?',
          example: 'Count shows what happens most often. Cost shows what hurts most. A rare but expensive problem can be the one worth fixing first.',
        },
      },
      { pause: 'Any questions? Runs and square roots are the two ideas people forget under pressure.' },
      { say: 'Next time: checking your own work. The mistakes that make good analysts look careless, and how to catch them before anyone else does.' },
    ],
    recap: [
      'Rank Pareto causes by cost as well as count. A rare expensive problem can beat a frequent cheap one.',
      'Eight or more points in a row on one side of the mean signal a shift, even inside the limits.',
      'Reorder point = demand over the lead time + safety stock. Use the lead time you really see.',
      'Price a fix by its payback: cost ÷ savings per period.',
    ],
    words: [
      { term: 'reorder point', means: 'the stock level at which you place a new order' },
      { term: 'lead time', means: 'the time from placing an order to having the goods' },
      { term: 'run', means: 'several points in a row on one side of the mean, a sign of a shift' },
      { term: 'payback period', means: 'how long a fix takes to save as much as it cost' },
      { term: 'service level', means: 'the chance of not running out during a lead time' },
    ],
    homework: {
      deed: 'Cost-rank the problems in one of your own routines',
      how: '1. Pick a routine you repeat, such as getting ready for school, cooking dinner, or a shift at work. 2. For a week, take two minutes a day to log every hitch: a lost item, a missed bus, a forgotten ingredient. 3. For each kind, write the count and the minutes or dollars it cost. 4. Rank them by count and by cost in a spreadsheet. 5. Choose one fix and estimate its payback. Save the log.',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'ba304-8',
    title: 'Practice: checking your own work',
    minutes: 13,
    goals: [
      'Tie out totals and row counts so a join or a filter cannot fool you',
      'Say percent and percentage points correctly, and weight averages properly',
      'Catch Simpson’s paradox before it reaches a slide',
    ],
    steps: [
      {
        say: 'Last practice day. Analysts are trusted for being right, not for being fast. One wrong number on a slide and people doubt every other number.',
        board: {
          title: 'Checking Your Own Work',
          lines: [
            'Tie out: do the parts add to the whole?',
            'Percent vs. percentage points',
            'Averages of averages',
            'Simpson’s paradox',
            'The sense check',
          ],
        },
      },
      {
        say: 'First, tie out. Before you show any split, check that it adds back to a number someone else already trusts.',
        board: {
          title: 'Tie-out checks',
          lines: [
            'Segment totals add up to the company total',
            'Rows before and after a join: did any multiply?',
            'Your revenue matches finance’s for the month',
            'Customers in exactly one segment each',
            'Write each check in the file, with its result',
          ],
        },
      },
      { say: 'If your segments’ revenue adds up to more than total revenue, someone is counted twice. Usually a join matched one customer to two rows.' },
      {
        check: {
          ask: 'You join 5,000 orders to a customer table and get 5,240 rows. What is the most likely cause?',
          replies: ['Some customers appear twice in the customer table', 'Orders were lost in the join', 'The join worked perfectly', 'The spreadsheet rounded'],
          right: 0,
          why: 'A join should keep one row per order. Extra rows mean a key matched more than once, often a customer listed twice. Fix it before summing anything.',
        },
      },
      {
        say: 'Next, words that change numbers. Percent and percentage points are not the same thing, and managers notice.',
        board: {
          title: 'Percent vs. percentage points',
          lines: [
            'Churn goes from 4% to 5%',
            'That is +1 percentage point',
            'It is also a 25% rise: 1 ÷ 4',
            'Say which one you mean, every time',
          ],
        },
      },
      {
        solve: {
          title: 'A relative change',
          prompt: 'A checkout change lifts conversion from 2.0% to 2.5%. By what percent did conversion rise, relative to where it started?',
          answer: 25,
          unit: '%',
          hints: [
            'The change is 0.5 percentage points.',
            'Relative change = 0.5 ÷ 2.0.',
          ],
          solution: 'The change is 2.5 − 2.0 = 0.5 percentage points. Relative to the start: 0.5 ÷ 2.0 = 0.25, a 25% rise.',
          after: 'Half a point, or a quarter more. Both are true. Say which, and you will never be misquoted.',
        },
      },
      { say: 'Averages of averages are the next trap. A store with few orders counts the same as a store with many, unless you weight them.' },
      { say: 'The rule is simple. Go back to the totals, add them up, and divide once. Rates, prices and averages all follow it.' },
      {
        solve: {
          title: 'A weighted average order',
          prompt: 'Store 1 had 100 orders averaging $40. Store 2 had 300 orders averaging $20. What is the average order value across both stores?',
          answer: 25,
          unit: 'dollars',
          hints: [
            'Total sales = 100 × 40 + 300 × 20.',
            'That is $10,000 over 400 orders.',
          ],
          solution: 'Total = 4,000 + 6,000 = $10,000. Orders = 400. Average = 10,000 ÷ 400 = $25. The simple average of $40 and $20 would say $30, which is wrong.',
          after: 'Twenty-five, not thirty. Always go back to totals and divide once.',
        },
      },
      {
        say: 'Now the strangest one. A coupon can win in every region and still lose overall. Look at these made-up results.',
        board: {
          title: 'Simpson’s paradox: coupon response',
          lines: [
            'North: A 90 of 300 (30%), B 20 of 50 (40%)',
            'South: A 10 of 100 (10%), B 60 of 400 (15%)',
            'B wins in both regions',
            'Total: A 100 of 400 (25%), B 80 of 450 (18%)',
            'A wins overall',
          ],
        },
      },
      { say: 'How? Coupon B went mostly to the South, where everyone responds less. The total mixes the coupon’s effect with where it was sent.' },
      { say: 'The cure is a fair test: assign coupons at random, so each region gets the same mix. When you cannot, compare within each group.' },
      {
        check: {
          ask: 'Within every store, sales per hour rose. Across all stores together, sales per hour fell. What should you suspect?',
          replies: ['A data error, for sure', 'The mix shifted: more hours went to slower stores', 'Sales per hour cannot be measured', 'Nothing: totals are always right'],
          right: 1,
          why: 'That is Simpson’s paradox. If hours moved toward low-selling stores, the total can fall while every store improves. Check the mix before you report the total.',
        },
      },
      { say: 'Last, the sense check. Is the number about the right size? A lifetime value above what a customer earns in a year should make you stop.' },
      { say: 'Compare with something you know. If a shop of 2,000 customers shows $5 million a year from one segment, that is $2,500 each. Does that fit?' },
      { say: 'And get a second pair of eyes. Hand a teammate your file and your method in writing. If they cannot rebuild your number, neither can you next month.' },
      {
        note: {
          prompt: 'In your own words: write the three checks you will run on every analysis before you show it.',
          example: 'Do the parts add up to a trusted total? Did any join change my row count? Is the number the right size compared with something I know?',
        },
      },
      { pause: 'Any questions? Simpson’s paradox puzzles everyone the first time, so if it still feels like a trick, ask.' },
      { say: 'Unit two is done. Next we go on the job: a real request from a marketing manager, with real tools and real stakes.' },
    ],
    recap: [
      'Tie out every split to a trusted total, and check row counts before and after each join.',
      '4% to 5% is one percentage point and a 25% rise. Say which you mean.',
      'Average from totals, not averages of averages, unless the groups are the same size.',
      'Simpson’s paradox: a mix shift can flip a result. Randomize, or compare within groups.',
    ],
    words: [
      { term: 'tie out', means: 'checking that your parts add up to a total someone already trusts' },
      { term: 'percentage point', means: 'the plain difference between two percents, such as 4% to 5%' },
      { term: 'weighted average', means: 'an average where each group counts by its size' },
      { term: 'Simpson’s paradox', means: 'a trend in every group that reverses when the groups are combined' },
      { term: 'sense check', means: 'asking whether a number is about the size it should be' },
    ],
    homework: {
      deed: 'Audit one of your past analyses with the three checks',
      how: '1. Open a spreadsheet you made in this class or another, or a budget you keep. 2. Tie out: do the parts add up to the total? 3. Check every percent: is it a percent change or percentage points? 4. Find any average of averages and redo it from totals. 5. Write a short list of what you checked and anything you fixed, and save it with the file.',
      link: 'https://www.khanacademy.org/math/statistics-probability',
    },
  },

  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'ba304-9',
    title: 'On the job: the win-back campaign and its holdout',
    minutes: 14,
    goals: [
      'Set up a campaign with a random holdout group so its effect can be measured',
      'Compute incremental lift and incremental profit, not just response',
      'Report the result to a manager in a short, honest email',
    ],
    steps: [
      {
        say: 'On the job now. Each lesson this unit is a real kind of request. Today, a marketing manager at an online pet-supply shop.',
        board: {
          title: 'The Win-Back Request',
          lines: [
            '“Send lapsed customers a 20% coupon.',
            'Then show me it worked.”',
            'Lapsed: bought before, nothing in 120 days',
            'Tools: CRM export, SQL, a spreadsheet',
          ],
        },
      },
      { say: 'You know RFM. Lapsed customers have a poor recency score but a decent frequency. You pull them with a query from the customer database, or an export.' },
      {
        say: 'Before the coupons go out, write the plan down so nobody can move the goalposts later.',
        board: {
          title: 'Written before launch',
          lines: [
            'Audience: lapsed 120+ days, valid email, not unsubscribed',
            'Metric: purchases within 4 weeks, and margin',
            'Holdout: random 10%',
            'Success: margin beats the discount given away',
          ],
        },
      },
      { say: 'Why write it first? Because once results come in, it is tempting to pick whichever metric looks best. A plan made in advance keeps you honest.' },
      { say: 'Here is the trap. Some lapsed customers would have come back anyway. If you count every return as the coupon’s doing, you overstate it.' },
      {
        say: 'So you hold some back. A random slice gets no coupon. The difference between the two groups is what the coupon caused.',
        board: {
          title: 'Holdout design',
          lines: [
            '8,000 lapsed customers',
            'Random 90%: get the coupon (7,200)',
            'Random 10%: get nothing (800): the holdout',
            'Decide the metric and the length first',
            'Lift = coupon group rate − holdout rate',
          ],
        },
      },
      {
        check: {
          ask: 'The manager wants the holdout to be the customers with no email address. Why is that a bad holdout?',
          replies: ['It is too small', 'They differ from the others, so the comparison is unfair', 'A holdout must be half the list', 'It is a fine holdout'],
          right: 1,
          why: 'Customers without email may shop differently in every way. A holdout must be chosen at random from the same list, or the gap measures the difference in people, not the coupon.',
        },
      },
      { say: 'Commercial email has rules. In the U.S., the CAN-SPAM Act requires an honest subject, your postal address and a working unsubscribe link.' },
      { say: 'Opt-outs must be honored within ten business days. Never mail anyone who unsubscribed. Some countries are stricter and ask for consent first.' },
      {
        lab: {
          title: 'Reading the holdout result',
          at: 1,
          intro: 'Come to the data wall. Corinne has the results four weeks after the coupons went out. Made-up numbers, as always.',
          steps: [
            { do: 'Read the coupon group', see: '7,200 got the coupon. 504 bought: a 7.0% response rate. The manager has already put 7% on a slide.' },
            { do: 'Read the holdout', see: '800 got nothing. 32 bought anyway: a 4.0% rate.' },
            {
              do: 'Work out the lift',
              ask: 'How many purchases did the coupon actually cause?',
              replies: ['504', 'About 216: 3 points × 7,200', '32'],
              right: 1,
              why: 'Without the coupon about 4% would have bought anyway: 288 of the 7,200. The coupon caused the other 3 points, about 216 purchases.',
            },
            { do: 'Price the coupon', see: 'Every one of the 504 buyers used the 20% off, including the 288 who would have paid full price. That discount is a real cost.' },
          ],
          record: 'In your own words: why is the 7% response rate not the coupon’s effect?',
          after: 'Corinne says the holdout is the cheapest insurance in marketing. Without it you are guessing.',
        },
      },
      {
        say: 'Now profit. Orders average $60 with a 40% margin, so $24 a full-price order. The coupon takes $12 off every redeemed order.',
        board: {
          title: 'Incremental profit',
          lines: [
            'Extra orders caused: 216 × ($24 − $12) = $2,592',
            'Discount given to buyers who would have bought:',
            '288 × $12 = $3,456',
            'Net: $2,592 − $3,456 = −$864',
            'Before email and design costs',
          ],
        },
      },
      {
        solve: {
          title: 'Lift from a holdout',
          prompt: 'A reminder email went to 9,000 customers and 540 bought. A random holdout of 1,000 got nothing and 40 bought. How many extra purchases did the email cause among the 9,000?',
          answer: 180,
          unit: 'purchases',
          hints: [
            'Emailed rate = 540 ÷ 9,000 = 6%. Holdout rate = 40 ÷ 1,000 = 4%.',
            'Lift = 2 points. Multiply 0.02 by 9,000.',
          ],
          solution: 'Emailed: 6%. Holdout: 4%. Lift = 2 percentage points. Extra purchases = 0.02 × 9,000 = 180. The other 360 would have bought anyway.',
          after: 'One hundred eighty. A third of the buyers, not all of them.',
        },
      },
      { say: 'The coupon lost money even though 7% bought. That is a hard thing to tell a manager who already likes the slide. Tell it plainly and kindly.' },
      {
        check: {
          ask: 'The coupon group bought at 7% and the holdout at 4%. What share of the coupon group’s buyers would have bought anyway?',
          replies: ['None of them', 'About four in seven', 'About three in seven', 'All of them'],
          right: 1,
          why: 'Four of every seven points would have happened without the coupon. Only the extra three were caused by it, yet all seven got the discount.',
        },
      },
      { say: 'Offer a next step, not just bad news. A smaller discount, or the coupon only for high-value lapsed customers, might pay. Test it with a holdout.' },
      {
        code: {
          title: 'Email the result to the manager',
          kind: 'write',
          prompt: 'Write a short email to the marketing manager with the coupon result: the lift over the holdout, the net profit, and one next step.',
          starter: 'Hi, the campaign got 7% response which is great!',
          tests: [
            { name: 'Between 60 and 140 words', words: [60, 140] },
            { name: 'Mentions the holdout or the group that got nothing', uses: '\\b(holdout|hold-out|control|no coupon|got nothing)\\b', flags: 'i' },
            { name: 'Gives the lift in points or extra orders', uses: '\\b(3|three)\\s*(percentage\\s*)?points?\\b|\\b216\\b', flags: 'i' },
            { name: 'States the profit result', uses: '\\b(lost|loss|net|profit)\\b', flags: 'i' },
            { name: 'Suggests a next step', uses: '\\b(next|suggest|recommend|propose|test)\\b', flags: 'i' },
            { name: 'Does not call 7% the coupon’s effect', lacks: '7% response which is great', flags: 'i' },
          ],
          hints: [
            'Lead with the answer: the coupon caused about 216 extra orders, 3 points over the holdout.',
            'Then the money: after the discount given to people who would have bought anyway, it lost about $864.',
            'End with a next step: test a 10% coupon, or the coupon only for high-value lapsed customers, with a holdout again.',
          ],
          solution: 'Hi Dana,\n\nThe win-back coupon caused about 216 extra orders. The coupon group bought at 7%, but the random holdout that got nothing bought at 4%, so the lift is 3 percentage points. After the discount we gave to customers who would have bought anyway, the campaign lost about $864 in margin.\n\nI recommend we test a 10% coupon for our high-value lapsed customers next month, with a holdout again. I can have the plan to you Friday.\n\nThanks,\nSam',
          review: 'Look for the answer first, the lift against the holdout, the profit result stated plainly, a kind tone and a concrete next step.',
          after: 'That email tells the truth and keeps the manager moving. That is the job.',
        },
      },
      {
        explain: {
          ask: 'Explain to the manager, in two sentences, why you need a holdout group.',
          look: ['random', 'anyway', 'compare', 'caused'],
          model: 'Some customers would have bought even without the coupon. A random group that gets nothing shows that baseline, so the difference is what the coupon really caused.',
        },
      },
      { pause: 'Any questions? Holdouts feel like lost sales to managers. Ask if you want help defending one.' },
      { say: 'Next on the job: a price increase for a subscription business, and the rules that keep pricing honest and legal.' },
    ],
    recap: [
      'A random holdout shows what would have happened anyway. Lift = treated rate − holdout rate.',
      'Count the discount given to people who would have bought anyway. Response is not profit.',
      'U.S. commercial email needs an honest subject, a postal address and a working unsubscribe honored within ten business days.',
      'Report bad news plainly, with a next step and a test to try.',
    ],
    words: [
      { term: 'holdout group', means: 'a random slice of the audience that gets nothing, to show the baseline' },
      { term: 'incremental lift', means: 'the extra response caused by a campaign, over the holdout' },
      { term: 'lapsed customer', means: 'someone who bought before but not in a set period' },
      { term: 'CRM', means: 'customer relationship management software, where customer records live' },
      { term: 'CAN-SPAM Act', means: 'the U.S. law setting rules for commercial email' },
      { term: 'response rate', means: 'the share of people reached who took the action' },
    ],
    homework: {
      deed: 'Find a holdout hidden in a real offer you received',
      how: '1. Look through your own email or texts for a marketing offer, such as a coupon or a “we miss you” message. 2. Write who sent it and what it asked you to do. 3. Describe how the company could have measured it with a holdout: who gets nothing, how many, and what it would compare. 4. Check the email for an unsubscribe link and a postal address. Save your notes as a short document.',
      link: 'https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'ba304-10',
    title: 'On the job: reviewing a subscription price rise',
    minutes: 14,
    goals: [
      'Model a price rise in three scenarios with extra churn',
      'Find the most customers a price rise can lose and still pay',
      'Name the legal and honest limits on how prices are set and shown',
    ],
    steps: [
      {
        say: 'A new case. The finance director of a project-management software company wants to raise the monthly plan from $12 to $14. She asks you first.',
        board: {
          title: 'The Price Review',
          lines: [
            '10,000 subscribers at $12 a month',
            'Proposed: $14 a month',
            'Cost to serve: $4 per subscriber a month',
            'Question: what churn can we afford?',
          ],
        },
      },
      { say: 'You know break-even from the discount case. A price rise is the same arithmetic the other way: how many customers can you lose and still gain?' },
      {
        say: 'Work it on margin, not revenue.',
        board: {
          title: 'Break-even loss for a price rise',
          lines: [
            'Old margin: $12 − $4 = $8',
            'New margin: $14 − $4 = $10',
            'Customers can fall to 8 ÷ 10 = 80% of before',
            'So up to 20% may leave before profit falls',
            'On revenue alone you would say 14%, too cautious',
          ],
        },
      },
      {
        solve: {
          title: 'The most customers a rise can lose',
          prompt: 'A plan costs $20 a month and costs $8 a month to serve. The company raises it to $24. What is the largest percent of subscribers it can lose and still keep the same total margin?',
          answer: 25,
          unit: '%',
          hints: [
            'Old margin = $12. New margin = $16.',
            'Customers can fall to 12 ÷ 16 = 75% of before.',
          ],
          solution: 'Old margin = 20 − 8 = $12. New = 24 − 8 = $16. The new count can be 12 ÷ 16 = 0.75 of the old. So up to 25% can leave before margin falls.',
          after: 'Twenty-five percent. Now the question is whether churn will really rise that much, which needs evidence.',
        },
      },
      { say: 'Where does the evidence come from? Past price changes, a test on new sign-ups only, a survey of willingness to pay, and what rivals charge.' },
      {
        lab: {
          title: 'Building the scenario table',
          at: 2,
          intro: 'Come to the model whiteboard. Bao is laying out a scenario table, the way finance teams build them in a spreadsheet.',
          steps: [
            { do: 'Set the base case', see: 'Today: 10,000 × $8 = $80,000 margin a month. Every scenario is compared to this.' },
            { do: 'Fill the three scenarios', see: 'Best: 3% leave, 9,700 × $10 = $97,000. Middle: 8% leave, $92,000. Worst: 15% leave, $85,000.' },
            {
              do: 'Read the worst case',
              ask: 'Even if 15% leave, what happens to monthly margin?',
              replies: ['It falls below $80,000', 'It still rises, to $85,000', 'It cannot be known'],
              right: 1,
              why: '8,500 × $10 = $85,000, still above $80,000. The worst case you think likely sits inside the 20% break-even.',
            },
            { do: 'Add the cell finance asks for', see: 'Bao adds the break-even row: 20% churn gives exactly $80,000. Anyone can see how far each case is from it.' },
          ],
          record: 'In your own words: why show three scenarios and a break-even instead of one forecast?',
          after: 'Bao says a single number invites an argument. A range with a break-even invites a decision.',
        },
      },
      {
        check: {
          ask: 'The company’s past price rise of 10% lost 4% of customers within three months. What is the best use of that fact?',
          replies: ['Ignore it, since it is old', 'Use it to anchor the middle scenario, noting the rise is now bigger', 'Assume exactly 4% again', 'Use it as the worst case'],
          right: 1,
          why: 'Your own history is the best evidence you have. But a 17% rise is bigger than 10%, so expect more churn and say so. History anchors; it does not decide.',
        },
      },
      { say: 'Many firms soften a rise: keep current customers on the old price for a while, called grandfathering, or offer a cheaper yearly plan.' },
      {
        say: 'Grandfathering has a cost too. Write it into the scenario table so the decision shows it.',
        board: {
          title: 'Softening the rise',
          lines: [
            'Grandfather current users for 6 months',
            'Margin gain starts later: lost gain in the meantime',
            'Fewer angry cancellations, kinder to loyal users',
            'Yearly plan at a discount: locks customers in',
          ],
        },
      },
      { say: 'Now the rules. Pricing has hard legal limits, and an analyst who builds the model should know them.' },
      {
        say: 'Five lines you must never cross, in the U.S. Other countries have similar rules.',
        board: {
          title: 'Pricing: the hard lines',
          lines: [
            'Never agree prices with competitors: price fixing',
            'A “was” price must be a real former price',
            'Show the full price; no hidden or surprise fees',
            'Renewals: clear notice and an easy way to cancel',
            'No prices based on race, sex or other protected traits',
          ],
        },
      },
      { say: 'Price fixing is a crime under the Sherman Act. Even sharing future prices with a rival can land a firm in court. Keep rivals’ prices to public data.' },
      { say: 'Many states have automatic-renewal laws that require clear notice before a renewal and a simple way to cancel. Check the rules in your state.' },
      {
        check: {
          ask: 'A rival’s sales manager emails you offering to share next quarter’s price list in exchange for yours. What do you do?',
          replies: ['Trade lists: it is just data', 'Decline, and tell your manager or legal team', 'Accept theirs but do not send yours', 'Post both lists online'],
          right: 1,
          why: 'Swapping future prices with a rival can be treated as price fixing. Do not take part, and report it so the company can respond properly.',
        },
      },
      { say: 'Your output is one slide: the three scenarios, the break-even line, the evidence behind the middle case, and a recommendation with a check date.' },
      {
        note: {
          prompt: 'In your own words: how would you explain the break-even churn of a price rise to a finance director?',
          example: 'If fewer than 20% of customers leave, we earn more margin than now. Our history suggests closer to 8%, so the rise likely pays, but we should check in three months.',
        },
      },
      { pause: 'Any questions? The legal lines matter as much as the math. Ask if any of them is unclear.' },
      { say: 'Next on the job: an operations dashboard and a risk register for a distribution center.' },
    ],
    recap: [
      'For a price rise, customers can fall to old margin ÷ new margin of before. Work on margin, not revenue.',
      'Show best, middle and worst scenarios with the break-even line, anchored on your own history.',
      'Never agree or swap prices with rivals; “was” prices must be real; show all fees; make renewals clear.',
    ],
    words: [
      { term: 'scenario analysis', means: 'working out results under best, middle and worst assumptions' },
      { term: 'break-even churn', means: 'the share of customers a price rise can lose before margin falls' },
      { term: 'grandfathering', means: 'letting current customers keep an old price for a time' },
      { term: 'price fixing', means: 'rivals agreeing on prices, which is illegal under antitrust law' },
      { term: 'reference price', means: 'a “was” or “compare at” price shown beside the sale price' },
      { term: 'automatic renewal', means: 'a subscription that renews and charges again unless cancelled' },
    ],
    homework: {
      deed: 'Model a real price rise on a subscription you pay for',
      how: '1. Pick a subscription you or your family pay for and find its current price. 2. Imagine a 15% rise. 3. Make a scenario table in a spreadsheet for the company: guess a cost to serve (say so), then best, middle and worst churn. 4. Work out the break-even churn. 5. Read the service’s cancellation steps: how easy are they? Write three sentences on what you found.',
      link: 'https://www.ftc.gov/advice-guidance/competition-guidance/guide-antitrust-laws/dealings-competitors/price-fixing',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'ba304-11',
    title: 'On the job: an operations dashboard and a risk register',
    minutes: 14,
    goals: [
      'Define the core KPIs of a warehouse so everyone counts them the same way',
      'Compute inventory turns and days of inventory',
      'Score risks in a risk register and pick the ones to act on',
    ],
    steps: [
      {
        say: 'New case. The manager of a regional distribution center wants a weekly dashboard and a list of what could go wrong. She has asked you for both.',
        board: {
          title: 'The Distribution Center',
          lines: [
            '“One page every Monday: are we healthy?”',
            '“And what keeps you up at night?”',
            'Data: the warehouse system and the shipping log',
            'Tools: a spreadsheet, or Power BI or Tableau',
          ],
        },
      },
      { say: 'You know control charts and Pareto. A dashboard puts a handful of measures in one place, each with a target and last week beside it.' },
      {
        say: 'Five KPIs most warehouses track. Every one needs a written definition, or two shifts will count it two ways.',
        board: {
          title: 'Warehouse KPIs',
          lines: [
            'On-time shipping: orders shipped by promised date',
            'Order accuracy: orders with no wrong item or count',
            'Fill rate: units shipped ÷ units ordered',
            'Inventory turns: cost of goods sold ÷ avg inventory',
            'Cost per order: total operating cost ÷ orders',
          ],
        },
      },
      {
        check: {
          ask: 'Day shift counts an order as on time if it leaves by midnight. Night shift counts it if it leaves by the carrier pickup. What do you do?',
          replies: ['Report both and let readers choose', 'Agree one written definition with the manager and recompute both shifts', 'Use whichever is higher', 'Drop the KPI'],
          right: 1,
          why: 'Two definitions make two numbers that cannot be compared. Fix the definition with the person who owns the KPI, write it on the dashboard, and recompute.',
        },
      },
      {
        say: 'Turns tell you how fast stock moves. Days of inventory turns that into a time anyone understands.',
        board: {
          title: 'Turns and days of inventory',
          lines: [
            'Cost of goods sold last year: $3,000,000',
            'Average inventory at cost: $500,000',
            'Turns = 3,000,000 ÷ 500,000 = 6 a year',
            'Days of inventory = 365 ÷ 6 ≈ 61 days',
            'Higher turns: less cash sitting on shelves',
          ],
        },
      },
      {
        solve: {
          title: 'Days of inventory',
          prompt: 'A warehouse sold goods that cost $4,800,000 last year. Its average inventory, at cost, was $600,000. How many days of inventory does it hold? Use 365 days.',
          answer: 45.6,
          tolerance: 0.3,
          unit: 'days',
          hints: [
            'Turns = 4,800,000 ÷ 600,000.',
            'That is 8 turns. Days = 365 ÷ 8.',
          ],
          solution: 'Turns = 4,800,000 ÷ 600,000 = 8 a year. Days of inventory = 365 ÷ 8 = 45.6 days.',
          after: 'About 46 days. Compare it with last year and with what similar warehouses hold.',
        },
      },
      { say: 'A dashboard number alone is useless. Show the target, last week and the trend. Color only what needs attention, so the eye goes there.' },
      { say: 'Fill rate and days of inventory pull against each other. Hold less stock and you may ship short. Show them side by side so the trade-off is seen.' },
      { say: 'One warning about targets. Push a pick-rate target too hard and people skip safety steps. In the U.S., OSHA expects work to be safe, quota or not.' },
      { say: 'Some states, such as California, now limit warehouse quotas and require them to be explained to workers. Check your state before setting one.' },
      { say: 'Now the second request: what could go wrong. Analysts keep a risk register, one row per risk, scored and owned.' },
      { say: 'A register does not predict the future. It makes sure the big risks have been thought about before they happen, when fixes are cheap.' },
      {
        say: 'A simple risk register. Likelihood and impact are each scored 1 to 5, and the score is their product.',
        board: {
          title: 'Risk register',
          lines: [
            'Risk | Likelihood | Impact | Score | Owner | Action',
            'Main carrier strike: 2 × 5 = 10',
            'Conveyor breaks down: 3 × 4 = 12',
            'Peak-season staff short: 4 × 3 = 12',
            'Act first on the highest scores',
          ],
        },
      },
      {
        lab: {
          title: 'Scoring the risk register',
          at: 2,
          intro: 'Come to the model whiteboard. Corinne has the distribution center’s risks on cards. We will score them and pick two to act on.',
          steps: [
            { do: 'Score a new risk', see: 'The only forklift charger fails: likelihood 2, impact 4, score 8. Corinne notes there is no spare.' },
            {
              do: 'Compare two with the same score',
              ask: 'The conveyor and the staffing risk both score 12. Which should get a plan first?',
              replies: ['The one with a cheap, quick fix', 'Neither: 12 is too low', 'The one listed first'],
              right: 0,
              why: 'Equal scores are a tie. Break it with cost and speed of the fix: a spare conveyor motor on the shelf may cost little and remove most of the risk.',
            },
            { do: 'Price the top risk', see: 'The carrier strike: about a 5% chance this year, costing $300,000 in late orders. Expected loss = $15,000 a year.' },
            {
              do: 'Weigh a backup carrier contract at $9,000 a year',
              ask: 'It would cut the strike loss to near zero. Is it worth considering?',
              replies: ['Yes: it costs less than the $15,000 expected loss', 'No: a strike is unlikely', 'Only if a strike has happened before'],
              right: 0,
              why: 'It costs $9,000 to remove about $15,000 of expected loss, and it protects against a big shock. That is worth taking to the manager.',
            },
          ],
          record: 'In your own words: how would you break a tie between two risks with the same score?',
          after: 'A risk register is a living list. Corinne reviews it every quarter and whenever something nearly goes wrong.',
        },
      },
      {
        check: {
          ask: 'Why does each risk in the register get a named owner?',
          replies: ['So someone is blamed later', 'So someone is responsible for watching it and acting', 'Because the spreadsheet needs a column', 'Owners score the risk higher'],
          right: 1,
          why: 'A risk with no owner is watched by no one. The owner tracks it, keeps the plan ready, and raises the alarm if it grows.',
        },
      },
      { say: 'The Monday output: one page, five KPIs with targets and trends, and the top three risks with owners. Under it, one line on what changed and why.' },
      {
        explain: {
          ask: 'Explain to the manager what “days of inventory” tells her, in plain words.',
          look: ['days', 'stock', 'sell', 'cash'],
          model: 'It is how many days our stock would last at the usual pace of sales. Fewer days means less cash tied up on shelves, but too few risks running out.',
        },
      },
      { pause: 'Any questions? KPI definitions cause more arguments than any formula. Ask if one is unclear.' },
      { say: 'Next, the last on-the-job lesson: privacy, fairness, and handing your work to someone else.' },
    ],
    recap: [
      'Write a definition for every KPI and keep it on the dashboard. Show each with its target, last week and its trend.',
      'Turns = cost of goods sold ÷ average inventory. Days of inventory = 365 ÷ turns.',
      'A risk register scores likelihood × impact, names an owner and an action, and is reviewed often.',
      'Targets must not push people past safe work. Some states limit warehouse quotas; check yours.',
    ],
    words: [
      { term: 'KPI', means: 'key performance indicator: a measure a team is judged by' },
      { term: 'fill rate', means: 'the share of units ordered that were shipped' },
      { term: 'inventory turns', means: 'how many times stock is sold and replaced in a year' },
      { term: 'days of inventory', means: 'how long current stock would last at the usual pace' },
      { term: 'risk register', means: 'a list of risks, each scored, owned and given an action' },
      { term: 'OSHA', means: 'the U.S. agency that sets and enforces workplace safety rules' },
    ],
    homework: {
      deed: 'Build a five-row risk register for something you run',
      how: '1. Pick something you are responsible for: a club event, a trip, your schoolwork this term, or a part-time job task. 2. List five things that could go wrong. 3. Score each for likelihood and impact from 1 to 5 and multiply. 4. Give each an owner, even if it is you, and one action. 5. Save it as a spreadsheet and set a date to review it.',
      link: 'https://www.osha.gov/warehousing',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'ba304-12',
    title: 'On the job: privacy, fairness and the handoff',
    minutes: 14,
    goals: [
      'Handle customer data with the least personal detail the job needs',
      'Check segments and scores for unfair or illegal proxies',
      'Write a handoff note so someone else can run your work',
    ],
    steps: [
      {
        say: 'Last on-the-job case. Your segmentation is going to the marketing team, who will use it every month. Before it leaves your hands, three checks.',
        board: {
          title: 'Before It Leaves Your Hands',
          lines: [
            'Privacy: only the data the job needs',
            'Fairness: no protected traits, no proxies',
            'Handoff: someone else can run it',
          ],
        },
      },
      { say: 'Customer data is personal data. Names, emails, addresses and purchase histories belong to people who trusted the company with them.' },
      { say: 'Most data leaks are not clever hacks. They are a spreadsheet emailed to the wrong person or left in a shared folder. Habits prevent them.' },
      {
        say: 'Privacy laws set the floor. Which apply depends on where your customers live.',
        board: {
          title: 'Privacy rules, in brief',
          lines: [
            'EU and UK: GDPR, a lawful reason for every use',
            'California: CCPA/CPRA, rights to know, delete, opt out',
            'Many other U.S. states have similar laws',
            'Check which apply with your legal team',
            'Your company’s privacy policy is a promise',
          ],
        },
      },
      { say: 'The habit that keeps you safe everywhere is data minimization. Take only the columns the question needs, and keep them only as long as needed.' },
      {
        say: 'In practice it looks like this.',
        board: {
          title: 'Minimize the data',
          lines: [
            'Swap names and emails for a customer ID',
            'Keep the key that links IDs to people locked away',
            'Report groups, not individuals',
            'Hide groups too small to be anonymous',
            'Delete working copies when done',
          ],
        },
      },
      { say: 'Removing names is not enough on its own. A famous study found zip code, birth date and sex alone could identify most Americans.' },
      {
        check: {
          ask: 'Marketing asks for a list of every customer’s name, email, birth date and full purchase history, “just in case.” What is the best reply?',
          replies: ['Send it all: they are colleagues', 'Ask what they will do with it, and send only what that needs', 'Refuse to send anything ever', 'Post it to the shared drive'],
          right: 1,
          why: 'Minimization means the purpose decides the columns. Often an ID, a segment and an email for the campaign are enough. “Just in case” is how data leaks begin.',
        },
      },
      { say: 'Next, fairness. Segments that decide who gets a better price, a loan or a job can break the law if they lean on protected traits.' },
      { say: 'U.S. laws bar discrimination by race, sex, national origin and other traits in lending, housing and hiring. Each law lists its own traits.' },
      {
        say: 'Leaving the column out is not enough. Other columns can stand in for it.',
        board: {
          title: 'Watch for proxies',
          lines: [
            'Zip code can track race',
            'First name can track sex or ethnicity',
            'Test: do outcomes differ by group?',
            'If yes, find out why before you use it',
          ],
        },
      },
      {
        check: {
          ask: 'A model that sets loan offers never uses race, but its best predictor is zip code. What is the honest next step?',
          replies: ['Nothing: race is not in it', 'Check whether offers differ by race through zip code, with legal help', 'Add race to make it accurate', 'Hide the zip code column from the report'],
          right: 1,
          why: 'Zip code can act as a stand-in for race, and lending law looks at outcomes as well as inputs. Measure the effect and involve legal or compliance before use.',
        },
      },
      { say: 'Last, the handoff. Work that only you can run is a risk to the team. Write it down so a new person could refresh it next month without you.' },
      { say: 'A good handoff note has five parts: where the data comes from, the steps in order, what the outputs mean, known limits, and who to ask.' },
      {
        code: {
          title: 'Write the handoff note',
          kind: 'write',
          prompt: 'Write a handoff note for the monthly customer segmentation: where the data comes from, how to refresh it, what each segment means, one known limit, and who to ask.',
          starter: 'Just run the file, it should work.',
          tests: [
            { name: 'Between 70 and 160 words', words: [70, 160] },
            { name: 'Names the data source', uses: '\\b(export|database|CRM|query|SQL|table|source)\\b', flags: 'i' },
            { name: 'Gives refresh steps', uses: '\\b(step|first|then|refresh|run|update)\\b', flags: 'i' },
            { name: 'Says what a segment means', uses: '\\b(segment|champion|lapsed|slipping|group)\\b', flags: 'i' },
            { name: 'States a known limit', uses: '\\b(limit|caution|caveat|does not|doesn\'t|missing|only)\\b', flags: 'i' },
            { name: 'Says who to ask', uses: '\\b(ask|contact|questions|owner|reach)\\b', flags: 'i' },
            { name: 'Has at least four sentences', sentences: [4, null] },
          ],
          hints: [
            'Start with the source: a monthly export from the CRM, customer ID only, no names.',
            'Then the steps: run the query, paste into the workbook, refresh the pivot, check the tie-out to total revenue.',
            'End with a limit and a contact: customers who joined this month have no recency yet; questions to the analytics team.',
          ],
          solution: 'Source: the monthly CRM export of orders by customer ID, with no names or emails. Steps: first run the saved query for the last 12 months, then paste it into the Data tab, refresh the pivot, and check that segment revenue ties out to the month’s total. Segments: champions bought recently and often; slipping customers were frequent but quiet for 90 days; lapsed have not bought in 120 days. Limit: customers who joined this month only have one order, so they all score low on frequency. Owner: the analytics team; ask Sam with any questions.',
          review: 'Look for the source, numbered or ordered steps including a tie-out, plain meanings for each segment, an honest limit and a contact.',
          after: 'Someone new could run that next month. That is what a professional handoff looks like.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what would you check before sending customer data to another team?',
          example: 'What they need it for, the fewest columns that does it, IDs instead of names, no tiny groups, and how long they will keep it.',
        },
      },
      { pause: 'Any questions? Privacy and fairness rules vary by place, so when in doubt, ask your legal team. Ask me now, too.' },
      { say: 'That ends the on-the-job unit. Next, your own project, from question to recommendation, over four lessons.' },
    ],
    recap: [
      'Minimize: take only the data the job needs, use IDs instead of names, report groups, and delete working copies.',
      'GDPR, CCPA/CPRA and other state laws set rules; check which apply with your legal team.',
      'Leaving out a protected trait is not enough: test for proxies like zip code and check outcomes by group.',
      'A handoff note gives the source, the steps, what each segment means, a known limit and who to ask.',
    ],
    words: [
      { term: 'personal data', means: 'any information that can be tied to a particular person' },
      { term: 'data minimization', means: 'collecting and keeping only the data a task really needs' },
      { term: 'pseudonymize', means: 'replace names with IDs, keeping the link stored separately and secured' },
      { term: 'proxy variable', means: 'a column that stands in for another, such as zip code for race' },
      { term: 'protected trait', means: 'a characteristic the law shields from discrimination, such as race or sex' },
      { term: 'handoff note', means: 'a document that lets someone else run and understand your work' },
    ],
    homework: {
      deed: 'Write a handoff note for a task only you know how to do',
      how: '1. Pick a task you do regularly that others depend on: a spreadsheet you update, a club newsletter, a chore at work. 2. Write where its inputs come from, the steps in order, what the output means, one thing that can go wrong, and who to ask. 3. Keep it under a page. 4. Give it to someone and ask if they could do the task from it. Note what they said.',
      link: 'https://oag.ca.gov/privacy/ccpa',
    },
  },

  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'ba304-13',
    title: 'Project 1: plan an analysis for a real decision',
    minutes: 14,
    goals: [
      'Choose a real decision in your own life, club or side work that data can settle',
      'Set the metric, the baseline and the break-even before you collect anything',
      'Write a one-page project plan with a check that could prove you wrong',
    ],
    steps: [
      {
        say: 'Your project starts today. Over four lessons you will take one real decision from question to recommendation, and keep the work to show employers.',
        board: {
          title: 'Your Project',
          lines: [
            'One real decision, start to finish',
            '13 Plan   14 Do',
            '15 Check and improve   16 Finish and show',
            'Each homework is that step, done in real life',
          ],
        },
      },
      { say: 'You know the five capstone steps from lesson four, from the decision to the one-page recommendation. Now you carry them through on something real.' },
      {
        say: 'Pick one of three tracks, matching this class’s three parts. Choose the one with a decision you genuinely face.',
        board: {
          title: 'Choose a track',
          lines: [
            'Customers: a club’s members or a side gig’s buyers',
            'Pricing: a rate you charge, such as tutoring',
            'Operations: waste in a routine or a household',
            'It must end in a choice someone will make',
          ],
        },
      },
      { say: 'Use only data that is yours, or that you have permission to use. If a club or a family business shares records, ask for IDs instead of names.' },
      { say: 'Pricing projects stay with things you sell yourself, like tutoring, baked goods or used items. Never test prices on money you cannot afford to lose.' },
      {
        say: 'Here is a worked plan, for a student named Maya who tutors math.',
        board: {
          title: 'Maya’s plan',
          lines: [
            'Decision: raise my rate from $25 to $30 an hour?',
            'Metric: profit per inquiry, after $5 travel per hour',
            'Baseline: last 20 inquiries, 12 booked',
            'Test: quote $30 to the next 20 inquiries',
            'Check: if bookings fall below the break-even, stay',
          ],
        },
      },
      { say: 'Notice the metric is chosen first. If Maya picked it after seeing the data, she could always find a number that agreed with her.' },
      { say: 'Maya also writes who decides: she does. For a family shop, it would be the owner. An analysis with no decider has no ending.' },
      { say: 'Her baseline: 12 of 20 inquiries booked, 60%. Each booked hour earns $25 minus $5 travel, or $20. So each inquiry is worth 0.6 × $20 = $12.' },
      {
        solve: {
          title: 'The break-even booking rate',
          prompt: 'Maya earns $12 per inquiry now. At $30 an hour with $5 travel, each booked hour earns $25. What booking rate, as a percent, would earn exactly $12 per inquiry?',
          answer: 48,
          unit: '%',
          hints: [
            'Booking rate × $25 must equal $12.',
            '12 ÷ 25.',
          ],
          solution: 'Rate × 25 = 12, so rate = 12 ÷ 25 = 0.48, or 48%. If more than 48% of inquiries book at $30, the rise pays.',
          after: 'Forty-eight percent. Now Maya knows the line before she collects a single new inquiry.',
        },
      },
      {
        check: {
          ask: 'Why set the break-even before collecting the new data?',
          replies: ['It makes the math easier later', 'So the result is judged against a line chosen in advance, not bent to fit', 'Because the data might be lost', 'It is not needed at all'],
          right: 1,
          why: 'A line drawn in advance cannot be moved to suit the result. It is the same reason a holdout and a metric are written before launch.',
        },
      },
      {
        lab: {
          title: 'Sharpening a project plan',
          at: 2,
          intro: 'Come to the model whiteboard. Bao wants to plan a project on his family’s food shop, and his first draft is vague.',
          steps: [
            { do: 'Read his first draft', see: '“Find out about our customers and help the shop.” No decision, no metric, no data named.' },
            {
              do: 'Pin down a decision',
              ask: 'Which is the best decision to build the project on?',
              replies: ['Understand the customers better', 'Whether to start a punch-card for regulars this spring', 'Make the shop successful'],
              right: 1,
              why: 'A punch-card is a yes-or-no choice with a date. The others are hopes, and no analysis can finish them.',
            },
            { do: 'Name the data and permission', see: 'Bao’s mother agrees to share a year of till receipts with card numbers replaced by codes. No names leave the shop.' },
            {
              do: 'Choose the metric',
              ask: 'Which metric fits the punch-card decision?',
              replies: ['Total likes on the shop’s page', 'How often regulars return, and the margin per visit', 'The shop’s rent'],
              right: 1,
              why: 'A punch-card aims to bring regulars back more often. Visit frequency and the margin per visit show whether the free item it gives away pays.',
            },
          ],
          record: 'In your own words: what made Bao’s second plan finishable when the first was not?',
          after: 'Bao’s plan now fits on half a page, and his mother can say yes or no at the end.',
        },
      },
      { say: 'Your plan has the same parts: the decision and who makes it, the metric, the baseline, the break-even, the data and its permission, and the check.' },
      {
        say: 'And a calendar. Projects stall without dates.',
        board: {
          title: 'The plan on one page',
          lines: [
            'Decision and decider · Metric · Baseline',
            'Break-even or threshold, set now',
            'Data: source, permission, at least 30 rows',
            'Check that could prove you wrong',
            'Dates: collect by __, analyze by __, show by __',
          ],
        },
      },
      {
        check: {
          ask: 'You will analyze a club’s attendance sheet. What should you do with members’ names?',
          replies: ['Keep them, for accuracy', 'Ask permission and replace names with codes before analyzing', 'Post them with the results', 'Guess the names that are missing'],
          right: 1,
          why: 'Codes keep the analysis possible and protect the members. Ask the club first, and keep any list linking codes to names private.',
        },
      },
      {
        note: {
          prompt: 'In your own words: write your project’s decision, its metric and the line that would change your answer.',
          example: 'Decision: should I keep my gym membership? Metric: cost per visit. Line: if I go fewer than six times a month, a day pass is cheaper.',
        },
      },
      { pause: 'Any questions about choosing your project? A small, real decision beats a big vague one every time.' },
      { say: 'Your homework is the plan itself. Next lesson you collect, clean and analyze the data.' },
      { say: 'Show your plan to the decider before you start. If they would not act on the answer, change the question now, not after the work.' },
    ],
    recap: [
      'Pick a real decision someone will make: about customers, a price you set, or waste in a routine.',
      'Choose the metric and baseline first, and set the break-even or threshold before you collect data.',
      'Use only your own data or data shared with permission, with codes in place of names.',
      'Write it on one page with a check that could prove you wrong, and dates.',
    ],
    words: [
      { term: 'decision owner', means: 'the person who will make the choice your analysis informs' },
      { term: 'baseline', means: 'how things stand now, before any change' },
      { term: 'threshold', means: 'the line set in advance that will decide the answer' },
      { term: 'project plan', means: 'one page naming the decision, metric, data, check and dates' },
      { term: 'permission', means: 'the owner’s agreement that you may use their data' },
    ],
    homework: {
      deed: 'Project step 1: write the one-page plan for your real decision',
      how: '1. Choose your track and a real decision with a date. 2. Write the metric, the baseline and the break-even or threshold. 3. Name the data, where it comes from, and get permission if it is not yours; plan codes for any names. 4. Write the check that could prove you wrong. 5. Add dates to collect, analyze and show. Save it as “Project plan”.',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'ba304-14',
    title: 'Project 2: collect, clean and analyze',
    minutes: 14,
    goals: [
      'Collect your data with a written log of what you did',
      'Clean it and tie it out before you trust any total',
      'Compute your key number and compare it with your threshold',
    ],
    steps: [
      {
        say: 'Step two: the work itself. Your plan is written. Today you collect, clean and analyze, and the number you compute meets the line you drew.',
        board: {
          title: 'Project 2: Do It',
          lines: [
            'Collect: at least 30 rows, as planned',
            'Clean, with a log of every change',
            'Tie out to a total you trust',
            'Compute the key number',
            'Compare it with the threshold',
          ],
        },
      },
      { say: 'Collect exactly what the plan names. If the data turns out different, change the plan on paper first, then collect. Do not drift.' },
      { say: 'Keep a raw copy you never touch. Do every change on a working copy, so you can always go back and see what you started with.' },
      { say: 'Write the date and source on each file the day you collect it. A month from now you will not remember where the numbers came from.' },
      {
        say: 'Your cleaning log is a list of every change, with how many rows it touched.',
        board: {
          title: 'A cleaning log',
          lines: [
            'Start: 214 receipts',
            'Removed 6 test sales the till made: 208',
            'Removed 3 duplicates: 205',
            'Fixed 11 dates typed as text',
            'Total sales ties to the bank deposits: yes',
          ],
        },
      },
      {
        lab: {
          title: 'Tying out a project data set',
          at: 1,
          intro: 'Come to the data wall. Corinne is checking Maya’s tutoring log before Maya analyzes it.',
          steps: [
            { do: 'Count the rows', see: 'Maya’s log lists 41 inquiries. Her plan said 20 before the change and 20 after, so one row is extra.' },
            { do: 'Look for duplicates', see: 'One parent wrote twice about the same student on the same day. Maya marks it a duplicate and logs it: 40 rows.' },
            {
              do: 'Tie out the money',
              ask: 'The log says $1,150 earned. Her payment app says $1,100. What next?',
              replies: ['Use the bigger number', 'Find the $50 gap before analyzing', 'Average them'],
              right: 1,
              why: 'A gap means a row is wrong or missing. Here a lesson was logged but cancelled. Fix it and note it, then the totals agree.',
            },
            { do: 'Split by price', see: 'At $25: 20 inquiries, 12 booked. At $30: 20 inquiries, 11 booked. Both sides now have clean, tied-out counts.' },
          ],
          record: 'In your own words: why tie out your data before computing the answer?',
          after: 'Corinne says a tie-out takes five minutes and saves the whole project. Do it every time.',
        },
      },
      { say: 'Now analyze, with the tool that fits your track. Customers: an RFM score or a cohort table. Pricing: profit per inquiry. Operations: a costed Pareto.' },
      { say: 'Most of this is a pivot table: rows for the group, values for the count and the sum. You have built pivots before. Use one here.' },
      {
        say: 'Maya’s result, worked through.',
        board: {
          title: 'Maya’s result',
          lines: [
            'At $25: 12 of 20 booked = 60% × $20 = $12.00',
            'At $30: 11 of 20 booked = 55% × $25 = ?',
            'Threshold: 48% booking rate',
            'Per inquiry: compare the two',
          ],
        },
      },
      {
        solve: {
          title: 'Profit per inquiry at the new rate',
          prompt: 'At $30 an hour, with $5 travel per hour, each booked hour earns $25. Maya booked 11 of 20 inquiries. What is her profit per inquiry, in dollars?',
          answer: 13.75,
          tolerance: 0.01,
          unit: 'dollars',
          hints: [
            'Booking rate = 11 ÷ 20 = 55%.',
            '0.55 × $25.',
          ],
          solution: 'Booking rate = 11 ÷ 20 = 0.55. Profit per inquiry = 0.55 × 25 = $13.75, above the $12.00 baseline and above the 48% line.',
          after: 'Thirteen seventy-five against twelve dollars. Above the line, but only on twenty inquiries each, as you will check next time.',
        },
      },
      {
        check: {
          ask: 'Maya’s result is above her threshold. What should she NOT do yet?',
          replies: ['Write down the result', 'Announce the decision is proven beyond doubt', 'Note how many inquiries it rests on', 'Save the clean file'],
          right: 1,
          why: 'Twenty inquiries a side is a small sample. The result points one way, but it needs the checks of the next step before anyone calls it proven.',
        },
      },
      { say: 'Make one chart for your key comparison. A simple bar chart with two or three bars, labeled, is usually best. Title it with the finding.' },
      {
        say: 'A chart title can state the finding, so a busy reader gets it from the title alone.',
        board: {
          title: 'Title the finding',
          lines: [
            'Weak: “Bookings by rate”',
            'Strong: “At $30, profit per inquiry rose to $13.75”',
            'Label both bars with their values',
            'Mark the threshold as a line',
          ],
        },
      },
      { say: 'Save three files: the raw data, the working file with its log, and a short note of your number against your threshold.' },
      { say: 'Write the result in one sentence now, while it is fresh: the number, the threshold, and how many rows it rests on.' },
      {
        check: {
          ask: 'Your data turned out to have 22 rows, not the 30 you planned. What is the honest move?',
          replies: ['Copy some rows to reach 30', 'Use the 22, say so, and collect more if you can', 'Drop the project', 'Invent the missing rows'],
          right: 1,
          why: 'Never pad data. Say what you have, treat the result as less sure, and keep collecting if time allows. Honest small data beats invented big data.',
        },
      },
      {
        explain: {
          ask: 'Explain what your cleaning log is for, as if to someone checking your project.',
          look: ['change', 'rows', 'raw', 'check'],
          model: 'It lists every change I made to the raw data and how many rows each one touched, so anyone can follow from the raw file to my result and check it.',
        },
      },
      { pause: 'Any questions about your own data? Messy data is normal. Ask if something does not fit the plan.' },
      { say: 'Next time we try to break your result: sensitivity, small samples and who is missing. Then you improve it.' },
    ],
    recap: [
      'Collect what the plan names. Keep a raw copy and work on a copy, with a log of every change.',
      'Tie out your totals to a trusted source before you analyze.',
      'Compute your key number with the tool your track needs, and compare it with the threshold you set.',
      'Never pad data. If you have less, say so.',
    ],
    words: [
      { term: 'raw copy', means: 'the data exactly as collected, never edited' },
      { term: 'cleaning log', means: 'a list of every change made to the data and the rows it touched' },
      { term: 'key number', means: 'the one figure your decision turns on' },
      { term: 'pivot table', means: 'a spreadsheet tool that groups rows and sums or counts them' },
    ],
    homework: {
      deed: 'Project step 2: collect, clean and analyze your data',
      how: '1. Collect the data your plan names, at least 30 rows if you can. 2. Save an untouched raw copy. 3. Clean a working copy and keep a log of each change with its row count. 4. Tie out a total to a trusted source, such as a bank app or a receipt total. 5. Compute your key number and compare it with your threshold. 6. Make one labeled chart. Save all three files.',
      link: 'https://support.google.com/docs/answer/1272900',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'ba304-15',
    title: 'Project 3: check it, break it, improve it',
    minutes: 14,
    goals: [
      'Find how much your data would have to change to flip the decision',
      'Run best and worst cases and look for who is missing',
      'Improve the analysis and write honest caveats',
    ],
    steps: [
      {
        say: 'Step three. You have a number. Today you try hard to break it, because a result that survives your own attack is one you can stand behind.',
        board: {
          title: 'Project 3: Check and Improve',
          lines: [
            'How fragile is the result?',
            'Best and worst cases',
            'Who is missing?',
            'A second reader',
            'Improve, then write the caveats',
          ],
        },
      },
      { say: 'You met sensitivity analysis in lesson four. Now you use it on your own result, where it is much harder to be fair.' },
      {
        say: 'Four ways a result breaks. Check each one on your own project.',
        board: {
          title: 'Four ways a result breaks',
          lines: [
            'Small sample: a few rows could flip it',
            'Assumptions: a cost or a rate you guessed',
            'Who is missing: the cases you never saw',
            'Timing: something else changed at the same time',
          ],
        },
      },
      { say: 'Start with the sample. Maya has 20 inquiries a side. At that size one booking moves her rate by five percentage points.' },
      { say: 'So ask the blunt question: how many results would have to change for the decision to flip?' },
      {
        solve: {
          title: 'How fragile is it?',
          prompt: 'Maya’s threshold is a 48% booking rate. At $30 she booked 11 of 20 inquiries. How many fewer bookings out of 20 would put her below 48%?',
          answer: 2,
          unit: 'bookings',
          hints: [
            '48% of 20 is 9.6, so she needs at least 10 bookings to stay at or above it.',
            'With 9 she is at 45%. From 11 down to 9 is how many?',
          ],
          solution: '48% of 20 = 9.6. Ten bookings (50%) clears it; nine (45%) does not. From 11 to 9 is 2 fewer bookings.',
          after: 'Two bookings. The result points the right way, but it hangs on very little.',
        },
      },
      { say: 'Two bookings is fragile. The honest fix is not to argue; it is to collect more. Twenty more inquiries at $30 would make it far sturdier.' },
      {
        say: 'Next, the assumptions. Change each one you guessed and see if the answer holds.',
        board: {
          title: 'Maya’s sensitivity table',
          lines: [
            'Base: travel $5 — $12.00 vs. $13.75 per inquiry',
            'Travel $8: $10.20 vs. $12.10 — $30 still wins',
            'Bookings at $30 only 9 of 20: $11.25 — $25 wins',
            'The answer turns on bookings, not on travel',
          ],
        },
      },
      {
        lab: {
          title: 'Looking for who is missing',
          at: 2,
          intro: 'Come to the model whiteboard. Corinne is reading Maya’s log the way a skeptical manager would.',
          steps: [
            { do: 'Ask what was logged', see: 'Maya logged inquiries she answered. She missed some messages during a busy week and never logged them.' },
            {
              do: 'Ask when the $30 inquiries came',
              ask: 'Most of the $30 inquiries arrived in the two weeks before final exams. Why does that matter?',
              replies: ['It does not', 'Parents may book more before exams at any price, which flatters the $30 result', 'Exams lower prices'],
              right: 1,
              why: 'Demand rises before exams. The higher rate met a busier season, so some of its good result may be the season, not the price.',
            },
            { do: 'Plan the fix', see: 'Maya will keep quoting $30 through a quiet month and log every message, answered or not. If bookings stay above 48%, the case is much stronger.' },
          ],
          record: 'In your own words: what might be missing from your own project’s data?',
          after: 'Corinne says the question “what else changed at the same time?” has saved her from more bad advice than any formula.',
        },
      },
      {
        check: {
          ask: 'Your project shows a big gain, but the new period was also a holiday month. What is the best next step?',
          replies: ['Report the gain as it is', 'Compare with the same month last year, or extend into a normal month', 'Delete the holiday rows only from the new period', 'Assume holidays do not matter'],
          right: 1,
          why: 'A holiday can lift results on its own. Comparing like with like, or running into a normal month, separates the change from the season.',
        },
      },
      { say: 'Then a second reader. Give a friend your raw file, your log and your one-sentence result. Ask them to rebuild the number.' },
      {
        say: 'Improve what the checks showed. Then write the caveats plainly.',
        board: {
          title: 'Improve, then caveat',
          lines: [
            'Fix errors the second reader found',
            'Add data where the result was fragile',
            'Caveat: “based on 20 inquiries a side”',
            'Caveat: “the $30 period fell before exams”',
            'Say what would change your mind',
          ],
        },
      },
      {
        check: {
          ask: 'Your friend cannot get your number from your raw file and log. What does that tell you?',
          replies: ['Your friend made a mistake', 'Your log is missing a step, or your number has an error', 'The data is fine', 'Logs do not matter'],
          right: 1,
          why: 'If someone careful cannot rebuild it, a step is undocumented or something is wrong. Find it now, before the decider does.',
        },
      },
      { say: 'Sometimes the checks change your answer. That is not failure. An analyst who changes her mind for good reasons is the one people trust.' },
      { say: 'Caveats are not an apology. They tell the decider how much weight the number can bear, so the choice is made with open eyes.' },
      {
        note: {
          prompt: 'In your own words: write the two biggest caveats on your own project’s result, and what would change your mind.',
          example: 'Based on only 22 weeks of data, and the new routine started in the same month I changed jobs. If the next month looks the same as before, I would drop it.',
        },
      },
      { pause: 'Any questions about breaking your own result? It is uncomfortable. It is also the job.' },
      { say: 'Next, the last lesson: finish the page, show it to the decider, and name the work on a résumé.' },
    ],
    recap: [
      'Ask how many results would have to change to flip the decision. If it is very few, collect more.',
      'Change each guessed number to see if the answer holds. Look for what else changed at the same time.',
      'Have a second reader rebuild your number from the raw file and log.',
      'Improve what the checks found, then write caveats that say how much the number can bear.',
    ],
    words: [
      { term: 'fragile result', means: 'a result that a few changed data points would reverse' },
      { term: 'confounder', means: 'something else that changed at the same time and could explain the result' },
      { term: 'second reader', means: 'another person who checks your work by rebuilding it' },
      { term: 'caveat', means: 'a plain warning about the limits of a result' },
    ],
    homework: {
      deed: 'Project step 3: stress-test your result, improve it and add caveats',
      how: '1. Work out how many rows would have to change to flip your decision. 2. Change each guessed number to its best and worst value and see if the answer holds. 3. List who or what might be missing, and what else changed in the same period. 4. Give a friend your raw file and log, and ask them to rebuild your key number. 5. Fix what you find and write two or three caveats. Save the updated files.',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'ba304-16',
    title: 'Project 4: finish, show it and name it on a résumé',
    minutes: 14,
    goals: [
      'Finish a one-page recommendation and show it to the person who decides',
      'Describe the project on a résumé and in an interview',
      'Choose what to learn next as an analyst',
    ],
    steps: [
      {
        say: 'The last step. Your analysis is checked. Today you finish the page, show it to the decider, and turn it into proof of what you can do.',
        board: {
          title: 'Project 4: Finish and Show',
          lines: [
            'The one-page recommendation',
            'A three-minute talk to the decider',
            'A résumé line and a portfolio folder',
            'An interview story',
            'What to learn next',
          ],
        },
      },
      { say: 'You wrote a one-page recommendation in lesson four. Now you write it in real life, about your own decision, with the checks behind it.' },
      {
        say: 'The page, from top to bottom.',
        board: {
          title: 'The one-page recommendation',
          lines: [
            'The advice, in the first sentence',
            'The key number against the threshold',
            'One chart, titled with the finding',
            'The main risk and the caveats',
            'The next step, and a date to check again',
          ],
        },
      },
      { say: 'Maya’s first line: “Keep quoting $30, and check again after a quiet month. Profit per inquiry rose from $12.00 to $13.75, above my 48% line.”' },
      { say: 'Then show it. Even if the decider is you, say it aloud to someone. If the decider is a club or a family shop, book ten minutes with them.' },
      {
        say: 'A talk to a decider has four parts and fits in three minutes.',
        board: {
          title: 'The three-minute talk',
          lines: [
            'The answer: what I recommend',
            'Why: the key number and the chart',
            'The risk: what could make it wrong',
            'The ask: the decision, and when to check',
          ],
        },
      },
      {
        check: {
          ask: 'You have three minutes with the club treasurer. How should you open?',
          replies: ['With how you cleaned the data', 'With your recommendation and the one number behind it', 'With a list of every chart you made', 'With the caveats'],
          right: 1,
          why: 'Deciders want the answer first. The method and the caveats come after, and only as much as they ask for.',
        },
      },
      { say: 'Now make the work count beyond this decision. Employers hire analysts who can finish a project. Yours is the proof.' },
      {
        say: 'A strong résumé line follows a simple pattern: a verb, what you did, how, and the result in a number.',
        board: {
          title: 'The résumé line',
          lines: [
            'Verb + what + how + result',
            '“Tested a tutoring rate rise on 40 inquiries;',
            'profit per inquiry rose 15%, from $12.00 to $13.75”',
            'Real numbers only, ones you can explain',
          ],
        },
      },
      {
        code: {
          title: 'Write your résumé line and summary',
          kind: 'write',
          prompt: 'Write one résumé line for an applied analytics project, then a two- or three-sentence summary for a portfolio page. Use a real-sounding project with a number.',
          starter: 'Did a project about data.',
          tests: [
            { name: 'Between 40 and 110 words', words: [40, 110] },
            { name: 'Starts with a strong verb', uses: '^\\s*(Tested|Analyzed|Built|Segmented|Measured|Modeled|Reduced|Cut|Found|Led|Designed|Priced|Identified)\\b', flags: 'i' },
            { name: 'Includes a number', uses: '\\d' },
            { name: 'Names a method', uses: '\\b(test|segment|segmentation|RFM|cohort|Pareto|break-even|sensitivity|holdout|pivot|analysis)\\b', flags: 'i' },
            { name: 'States a result or decision', uses: '\\b(rose|fell|cut|saved|increased|reduced|recommended|decided|result)\\b', flags: 'i' },
            { name: 'At least three sentences', sentences: [3, null] },
          ],
          hints: [
            'Begin the line with a verb: Tested, Analyzed, Segmented.',
            'Put the result as a number: “profit per inquiry rose 15%” or “cut weekly waste by 2 hours”.',
            'Then the summary: the decision, the method, the result and one caveat, in two or three sentences.',
          ],
          solution: 'Tested a tutoring rate rise on 40 inquiries with a break-even set in advance; profit per inquiry rose 15%, from $12.00 to $13.75.\n\nI faced a real decision: whether to raise my tutoring rate. I set a 48% booking threshold before collecting data, tied out my log to my payment app, and ran a sensitivity check. I recommended keeping the higher rate and testing it through a quiet month, since the first test fell before exams.',
          review: 'Look for an opening verb, a real number, the method named, the result or decision, and an honest caveat in the summary.',
          after: 'That line tells an employer you can finish a project and measure it. Keep it true and be ready to explain every number.',
        },
      },
      { say: 'For a portfolio, put the page, chart, cleaning log and anonymized data in one folder, a PDF or a GitHub repository. Remove names first.' },
      { say: 'In interviews, tell it as a story: the situation, the task, what you did, and the result. It is called STAR, and interviewers listen for it.' },
      {
        check: {
          ask: 'An interviewer asks, “Tell me about a time data changed your mind.” Which project detail answers best?',
          replies: ['The software you used', 'How your sensitivity or season check changed or tempered your recommendation', 'How long the project took', 'That your first answer was right'],
          right: 1,
          why: 'They want to hear that you doubt yourself for good reasons. The check that changed your view, and what you did next, is exactly that story.',
        },
      },
      {
        say: 'What to learn next, in roughly the order analysts use them.',
        board: {
          title: 'What to learn next',
          lines: [
            'SQL: pulling data from databases',
            'A dashboard tool: Power BI or Tableau',
            'Python with pandas, for bigger data',
            'Experiments and A/B testing in depth',
            'A certificate, such as Google Data Analytics',
          ],
        },
      },
      { say: 'The five steps you used on one tutoring rate are the same ones a retailer uses on a thousand prices. Only the size of the data changes.' },
      {
        explain: {
          ask: 'Explain your project in three sentences, as you would to an interviewer.',
          look: ['decision', 'data', 'result', 'check'],
          model: 'I had to decide whether to raise my tutoring rate. I set a break-even before collecting forty inquiries, cleaned and tied out the data, and tested how fragile it was. Profit per inquiry rose, so I kept the rate but extended the test into a quiet month.',
        },
      },
      { pause: 'Any last questions, about your project, your résumé or what comes next? This is the moment to ask.' },
      { say: 'That is Applied Business Analytics. You can finish a project from question to recommendation, and doubt yourself in the right places. Go use it.' },
    ],
    recap: [
      'The page puts the advice first, then the key number against the threshold, one chart, the risk and a next step.',
      'Show it in three minutes: the answer, why, the risk and the ask.',
      'Résumé line: verb, what, how and a real number. Tell it in interviews as situation, task, action, result.',
      'Next: SQL, a dashboard tool, Python with pandas, and experiments in depth.',
    ],
    words: [
      { term: 'recommendation', means: 'the advice your analysis supports, stated first' },
      { term: 'portfolio', means: 'a folder or site of finished work samples you can show employers' },
      { term: 'STAR', means: 'situation, task, action, result: a way to tell a work story' },
      { term: 'SQL', means: 'the standard language for pulling data from databases' },
      { term: 'pandas', means: 'a Python library for working with tables of data' },
    ],
    homework: {
      deed: 'Project step 4: finish the page, show the decider, and write the résumé line',
      how: '1. Write the one-page recommendation: advice first, the key number against the threshold, one chart, the risk and a next step with a date. 2. Show it in three minutes to the decider, or to a friend if the decider is you, and note what they decided. 3. Write your résumé line and a short summary. 4. Put the page, chart, log and anonymized data in a portfolio folder or a GitHub repository.',
      link: 'https://grow.google/certificates/data-analytics/',
    },
  },
];

export const EXAM = [
  {
    ask: 'A customer bought 20 times last year, spent $900, but has not bought in 150 days. What does RFM say about her?',
    replies: ['She is a champion: all three scores are high', 'She was a strong customer but is now slipping: recency is poor', 'She is a new customer', 'She has already churned permanently'],
    right: 1,
    why: 'Frequency and spend were high, but 150 days of silence is poor recency. She is a customer at risk worth a win-back effort, not a champion and not yet lost.',
  },
  {
    ask: 'A customer brings $25 a month in margin, and 5% of customers cancel each month. Using lifetime = 1 ÷ churn, what is the lifetime value?',
    replies: ['$125', '$1,250', '$500', '$20'],
    right: 2,
    why: 'Lifetime = 1 ÷ 0.05 = 20 months. Value = $25 × 20 = $500.',
  },
  {
    ask: 'Winning a customer costs $240 and brings a margin of $30 a month. How long is the payback?',
    replies: ['8 months', '10 months', '6 months', '12 months'],
    right: 0,
    why: 'Payback = acquisition cost ÷ monthly margin = 240 ÷ 30 = 8 months.',
  },
  {
    ask: 'A segment is big and clearly different, but the company has no plan that would treat it any differently. What is wrong with it?',
    replies: ['It is not measurable', 'It is not stable', 'It is not actionable', 'It is not substantial'],
    right: 2,
    why: 'A segment earns its place when it changes what you do. If there is no different action, it is a chart and not a strategy.',
  },
  {
    ask: 'A seller cuts a price by 10% and sees units rise 4%. Revenue is 0.90 × 1.04 = 0.936 of before. What is the price elasticity?',
    replies: ['E = −0.4', 'E = −4', 'E = −2.5', 'E = +0.4'],
    right: 0,
    why: 'E = % change in quantity ÷ % change in price = +4 ÷ −10 = −0.4. Demand is inelastic, so the cut lowered revenue.',
  },
  {
    ask: 'A product sells at $40 with a unit cost of $20. A discount cuts the price to $35. By what percent must units rise to hold the same profit?',
    replies: ['25%', '33%', '14%', '50%'],
    right: 1,
    why: 'Old margin $20, new margin $15. Needed units = 20 ÷ 15 = 1.33 times, an increase of 33%. A 12.5% price cut needs a 33% volume gain.',
  },
  {
    ask: 'In a price test, the higher price had lower revenue per visitor but higher profit per visitor, by a hair. What is the best next step?',
    replies: ['Adopt the higher price right away', 'Reject it, since revenue fell', 'Ignore the test', 'Run it longer and watch repeat buying before deciding'],
    right: 3,
    why: 'Profit is the right measure, and it favors the higher price. But a tiny gap can be chance, and a higher price may cost repeat customers. Collect more evidence.',
  },
  {
    ask: 'A packing line has a mean of 20 minutes and an SD of 3. Using control limits at mean ± 3 SD, which time signals a problem?',
    replies: ['24 minutes', '14 minutes', '17 minutes', '31 minutes'],
    right: 3,
    why: 'The limits are 20 ± 9: 11 to 29 minutes. 31 is outside. The other times are within the normal wobble of the process.',
  },
  {
    ask: 'Daily demand has an SD of 8 units, the lead time is 4 days, and z = 1.65. What is the safety stock?',
    replies: ['26 units', '53 units', '13 units', '33 units'],
    right: 0,
    why: 'SD over lead time = 8 × √4 = 16. Safety stock = 1.65 × 16 = 26.4, about 26 units. Using 4 instead of its square root would give 53.',
  },
  {
    ask: 'A survey of a product was sent only to current customers and shows high satisfaction. Which problem does this most resemble?',
    replies: ['Overfitting a model', 'Too small a margin of error', 'Survivors only: customers who left are missing from the data', 'Using the mean instead of the median'],
    right: 2,
    why: 'Like the bomber map, the missing group, customers who already left, holds the bad news. Surveying only survivors makes the product look better than it is.',
  },
  {
    ask: 'You score recency by fifths for 1,000 customers. Which customers should get a recency score of 5?',
    replies: ['The 200 with the most days since their last purchase', 'The 200 who spent the most', 'Every customer who bought at least once', 'The 200 with the fewest days since their last purchase'],
    right: 3,
    why: 'Recency is scored the other way round from spend: fewer days since the last purchase is better, so the most recent fifth gets a 5.',
  },
  {
    ask: 'In a cohort retention table, rows are join months and columns are months since joining. How do you compare cohorts fairly?',
    replies: ['Read down a column, so every cohort is the same age', 'Read across the newest row only', 'Average the whole table into one number', 'Compare the first and last squares'],
    right: 0,
    why: 'Each column holds cohorts at the same age. Reading down it shows whether newer customers stay as long as older ones did.',
  },
  {
    ask: 'A subscription sells for $40 a month and costs $25 a month to serve. Each month 5% cancel. Using lifetime = 1 ÷ churn, what is the lifetime value?',
    replies: ['$800', '$300', '$500', '$1,300'],
    right: 1,
    why: 'Margin = 40 − 25 = $15. Lifetime = 1 ÷ 0.05 = 20 months. Value = 15 × 20 = $300. Using the $40 price would give a misleading $800.',
  },
  {
    ask: 'An item sells for $30 and costs $20. A 25% discount drops the price to $22.50. By how much must units rise to keep the same total margin?',
    replies: ['25%', '33%', '300%', '75%'],
    right: 2,
    why: 'Margin falls from $10 to $2.50, a quarter of what it was. Units must be four times as many, a 300% rise, just to break even.',
  },
  {
    ask: 'Coupon B beats coupon A in every region, yet A wins in the total. B was sent mostly to the region where everyone responds less. What is this?',
    replies: ['A rounding error', 'A novelty effect', 'Proof that B is worse', 'Simpson’s paradox: the mix of regions flipped the total'],
    right: 3,
    why: 'The total mixes the coupon’s effect with where it was sent. Compare within regions, or randomize who gets which coupon.',
  },
  {
    ask: 'An email went to 10,000 customers and 8% bought. A random holdout that got nothing bought at 5%. How many purchases did the email cause?',
    replies: ['About 300', '800', '500', 'About 1,300'],
    right: 0,
    why: 'Lift = 8% − 5% = 3 percentage points. 0.03 × 10,000 = 300. The other 500 buyers would have bought anyway.',
  },
  {
    ask: 'A plan priced at $10 costs $5 a month to serve. It rises to $12. About what share of subscribers can leave before total margin falls?',
    replies: ['About 17%', 'About 50%', 'About 29%', 'None at all'],
    right: 2,
    why: 'Margin goes from $5 to $7. Customers can fall to 5 ÷ 7 = 71% of before, so about 29% can leave. Using revenue alone would give a too-cautious 17%.',
  },
  {
    ask: 'A warehouse’s cost of goods sold was $3,650,000 last year and its average inventory at cost was $500,000. About how many days of inventory does it hold?',
    replies: ['7 days', '50 days', '73 days', '137 days'],
    right: 1,
    why: 'Turns = 3,650,000 ÷ 500,000 = 7.3 a year. Days of inventory = 365 ÷ 7.3 = 50 days.',
  },
  {
    ask: 'A model for loan offers leaves race out, but zip code is its strongest input. Why is that still a concern?',
    replies: ['Zip codes change too often', 'Zip code makes the model slower', 'Loan offers cannot use any address data', 'Zip code can stand in for race, so outcomes may differ by race anyway'],
    right: 3,
    why: 'A proxy can carry the same pattern as the trait left out. Check outcomes by group, with legal or compliance help, before using it.',
  },
  {
    ask: 'Your project result clears your threshold, but two changed data points out of forty would flip it. What is the best way to report it?',
    replies: ['Call the decision proven', 'Drop the project as a failure', 'Give the recommendation, say it is fragile, and collect more data', 'Remove the rows that weaken it'],
    right: 2,
    why: 'A fragile result can still guide a choice, but the decider must know how little it rests on. Say so plainly and plan more data. Never remove inconvenient rows.',
  },
];
