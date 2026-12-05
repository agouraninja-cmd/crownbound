// BA 304 — Applied Business Analytics. Professor Dmitri Kellerhals, the Data
// Room, in the Goldmark Exchange. Four lessons and the final test; the shape is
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
];
