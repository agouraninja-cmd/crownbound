// ACCT 102 — Managerial Accounting. Professor Imelda Strzelecki, the Balance Room, in
// the Counting House. Four lessons and the final test; the shape is written at the
// top of ./index.js. The running case is Lantern Coffee, a campus coffee cart.

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 'acct102-1',
    title: 'Fixed, variable and mixed costs',
    minutes: 12,
    goals: [
      'Sort a cost as fixed, variable or mixed by how it moves with activity',
      'Explain why cost per unit changes even when a cost does not',
      'Split a mixed cost into its fixed and variable parts with the high-low method',
    ],
    steps: [
      {
        say: 'Welcome to Managerial Accounting. Financial accounting reports to outsiders. This class is for the people inside, who must decide what to do next.',
        board: {
          title: 'ACCT 102 · Cost Behavior',
          lines: [
            'The question: what happens to cost when activity changes?',
            'Fixed: stays the same in total',
            'Variable: rises and falls with activity',
            'Mixed: some of each',
          ],
        },
      },
      { say: 'Meet Lantern Coffee, a cart outside the library. Every cup the owner sells, she spends money. But not every dollar she spends depends on the cups.' },
      {
        say: 'Rent for the cart’s spot is $600 a month. Sell nothing or sell a thousand cups, the rent is $600. That is a fixed cost.',
        board: {
          title: 'Fixed cost: rent $600 a month',
          lines: [
            '0 cups      → $600',
            '1,000 cups  → $600',
            '3,000 cups  → $600',
            'Total stays flat. Cost PER CUP falls as cups rise.',
          ],
        },
      },
      {
        say: 'Now the cup, lid, sleeve, beans and milk. About $0.90 a cup. Sell none, spend none. Sell 1,000, spend $900. That is a variable cost.',
        board: {
          title: 'Variable cost: $0.90 a cup',
          lines: [
            '0 cups      → $0',
            '1,000 cups  → $900',
            '3,000 cups  → $2,700',
            'Total rises in a straight line. Cost PER CUP stays $0.90.',
          ],
        },
      },
      { say: 'Say it carefully, because it trips everyone. Fixed means fixed in TOTAL. Variable means constant PER UNIT. The per-unit view flips.' },
      {
        check: {
          ask: 'Lantern pays $3,000 a month in fixed costs. What is the fixed cost per cup at 2,000 cups, and at 4,000 cups?',
          replies: ['$1.50 at 2,000 cups, $0.75 at 4,000', '$1.50 at both volumes', '$3,000 at both volumes', '$0.75 at 2,000 cups, $1.50 at 4,000'],
          right: 0,
          why: 'Divide the total by the cups: 3,000 ÷ 2,000 = $1.50, and 3,000 ÷ 4,000 = $0.75. The total never moved, so each cup carries less of it.',
        },
      },
      { say: 'Fixed costs do not stay fixed forever. They are fixed within a relevant range, the span of activity the business normally runs in.' },
      { say: 'If Lantern sold 10,000 cups a month, she would need a second cart and another spot. Rent would jump. A fixed cost is fixed only within its range.' },
      {
        say: 'A mixed cost has both parts. Lantern leases a small van for supplies: $300 a month, plus $0.25 for every mile driven.',
        board: {
          title: 'Mixed cost: the van',
          lines: [
            'Total cost = fixed + (rate × activity)',
            '= $300 + $0.25 × miles',
            '1,000 miles → 300 + 250 = $550',
            '3,000 miles → 300 + 750 = $1,050',
          ],
        },
      },
      { say: 'Real bills rarely come labeled. Your electric bill is a fixed service charge plus a rate per kilowatt-hour. That is mixed too.' },
      {
        check: {
          ask: 'A cashier is paid $15 an hour only for hours she works, and the cart opens longer when it is busy. How does this cost behave?',
          replies: ['Fixed, because the wage rate never changes', 'Mixed, because it has a rate and a base', 'Variable with hours worked, and hours follow activity', 'Fixed, because it is paid every month'],
          right: 2,
          why: 'Cost moves in proportion to hours, and hours follow activity, so it is variable. Had she earned a flat salary no matter the hours, it would be fixed.',
        },
      },
      {
        say: 'When you only have two bills, how do you split a mixed cost? The high-low method. Take your highest and lowest activity months and compare.',
        board: {
          title: 'The high-low method',
          lines: [
            'Variable rate = (high cost − low cost) ÷ (high − low activity)',
            'Fixed cost = total cost − (rate × activity)',
            'Use either month for the second step',
          ],
        },
      },
      {
        say: 'Van bills: in March, 1,000 miles cost $550. In May, 3,000 miles cost $1,050. The change in cost over the change in miles is the variable rate.',
        board: {
          title: 'Van bills, worked',
          lines: [
            'Rate = (1,050 − 550) ÷ (3,000 − 1,000) = 500 ÷ 2,000 = $0.25',
            'Fixed = 550 − (0.25 × 1,000) = 550 − 250 = $300',
            'Check with May: 300 + 0.25 × 3,000 = $1,050  ✓',
          ],
        },
      },
      { say: 'It is an estimate. Two months can mislead you if one was strange, so a manager treats it as a good first look, then checks it against more months.' },
      {
        lab: {
          title: 'Sorting Lantern’s bills',
          at: 1,
          intro: 'Come over to the great ledgers. Tomas has pulled Lantern’s bills for two months. Let’s sort every line by how it behaves.',
          steps: [
            { do: 'Compare the rent in a slow and a busy month', see: 'Rent is $600 in both. Tomas circles it: “Same number whatever the sales. Fixed.”' },
            { do: 'Compare the milk bill in both months', see: 'Slow month, 800 cups: $320. Busy month, 2,000 cups: $800. Tomas divides: $0.40 a cup both times. Variable.' },
            {
              do: 'Read the phone bill',
              ask: 'Phone: $25 plan fee, plus $0.10 for each text order. In a month with 200 orders, what is the bill, and how is it classified?',
              replies: ['$25, fixed', '$45, mixed', '$20, variable'],
              right: 1,
              why: '$25 + 0.10 × 200 = $45. A flat part plus a part that moves with orders is a mixed cost.',
            },
            {
              do: 'Predict the next month',
              ask: 'Rent $600, milk $0.40 a cup. Expect 1,500 cups. What do these two costs total?',
              replies: ['$600', '$1,200', '$2,400'],
              right: 1,
              why: 'Rent stays $600. Milk is 0.40 × 1,500 = $600. Together $1,200. Only the variable part scaled with cups.',
            },
          ],
          record: 'Pick a cost from your own life, such as a phone or gym bill. Say whether it is fixed, variable or mixed, and why.',
          after: 'You just did what a cost accountant does first: look at how each cost moves before predicting anything.',
        },
      },
      {
        solve: {
          title: 'Cost per cup at a volume',
          prompt: 'Lantern’s fixed costs are $3,000 a month and its variable cost is $0.90 a cup. At 2,000 cups, what is the total cost per cup?',
          answer: 2.4,
          tolerance: 0.01,
          unit: 'dollars per cup',
          accept: ['$2.40', '2.40'],
          hints: [
            'Total cost is fixed plus variable. Find variable cost for 2,000 cups first.',
            'Variable: 0.90 × 2,000 = $1,800. Total = 3,000 + 1,800 = $4,800. Divide by 2,000 cups.',
          ],
          solution: 'Variable cost = 0.90 × 2,000 = $1,800. Total = 3,000 + 1,800 = $4,800. Per cup = 4,800 ÷ 2,000 = $2.40. That is $1.50 of fixed plus $0.90 of variable.',
          after: '$2.40 a cup. At 4,000 cups it would be $1.65. Watch how fast fixed cost per unit shrinks.',
        },
      },
      {
        solve: {
          title: 'High-low: the delivery van',
          prompt: 'The van cost $620 in a month with 800 miles and $1,020 in a month with 2,400 miles. Use the high-low method. What is the fixed monthly cost?',
          answer: 420,
          unit: 'dollars',
          hints: [
            'Variable rate = (1,020 − 620) ÷ (2,400 − 800).',
            'The rate is $0.25 a mile. Fixed = 620 − 0.25 × 800.',
          ],
          solution: 'Rate = (1,020 − 620) ÷ (2,400 − 800) = 400 ÷ 1,600 = $0.25 per mile. Fixed = 620 − 0.25 × 800 = 620 − 200 = $420. Check: 420 + 0.25 × 2,400 = $1,020.',
          after: 'A $420 base and $0.25 a mile. Now you can forecast any month.',
        },
      },
      { pause: 'Any questions so far? Ask about the relevant range or the high-low method now, because every later lesson builds on both.' },
      {
        note: {
          prompt: 'In your own words: how do fixed, variable and mixed costs behave in total and per unit? Add one example of each.',
          example: 'Fixed stays flat in total, so per unit it falls with volume (rent). Variable grows with volume but is steady per unit (milk). Mixed has both (a phone plan).',
        },
      },
      { say: 'Every tool coming up, break-even, budgets, make-or-buy, begins with this sorting. Sort first, calculate second.' },
    ],
    recap: [
      'A fixed cost stays the same in total as activity changes; a variable cost stays the same per unit. Per-unit views of each flip.',
      'Fixed means fixed within a relevant range. Beyond it, costs step up.',
      'A mixed cost is fixed plus a rate times activity: total = fixed + rate × activity.',
      'The high-low method: rate = change in cost ÷ change in activity, then fixed = cost − rate × activity.',
    ],
    words: [
      { term: 'fixed cost', means: 'a cost that stays the same in total across the relevant range of activity' },
      { term: 'variable cost', means: 'a cost that changes in total in proportion to activity; constant per unit' },
      { term: 'mixed cost', means: 'a cost with a fixed part and a variable part' },
      { term: 'relevant range', means: 'the span of activity over which cost-behavior assumptions hold' },
      { term: 'high-low method', means: 'splitting a mixed cost using the highest and lowest activity levels' },
      { term: 'cost driver', means: 'the activity that causes a variable cost to change, like cups sold or miles driven' },
    ],
    homework: {
      deed: 'Sort the costs of one real activity as fixed, variable or mixed',
      how: 'Pick a costly part of your life: a car, a phone, a hobby or a job. List at least six costs. Mark each fixed, variable or mixed, and name the driver of each variable one. For one mixed cost with two months of bills, run the high-low method and check it on a third month if you can.',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 'acct102-2',
    title: 'Break-even and cost-volume-profit analysis',
    minutes: 13,
    goals: [
      'Compute contribution margin and the break-even point in units and dollars',
      'Find the sales needed to reach a target profit',
      'Judge how much sales can fall before a business loses money',
    ],
    steps: [
      {
        say: 'Last time we sorted costs. Now we use them. The question every owner asks: how many cups must I sell before I stop losing money?',
        board: {
          title: 'ACCT 102 · Break-Even',
          lines: [
            'Contribution margin: what each unit adds toward fixed costs',
            'Break-even: profit is exactly zero',
            'Target profit, margin of safety',
          ],
        },
      },
      {
        say: 'Lantern’s numbers: a latte sells for $4.00. The variable cost, cup, milk, beans, is $1.50. Fixed costs are $3,000 a month.',
        board: {
          title: 'Lantern Coffee, per month',
          lines: [
            'Price per cup:            $4.00',
            'Variable cost per cup:    $1.50',
            'Fixed costs:              $3,000',
          ],
        },
      },
      {
        say: 'Each cup earns $4.00 and uses up $1.50. The $2.50 left over is the contribution margin: what a cup contributes toward fixed costs, then profit.',
        board: {
          title: 'Contribution margin',
          lines: [
            'CM per unit = price − variable cost per unit',
            '= 4.00 − 1.50 = $2.50',
            'CM ratio = CM ÷ price = 2.50 ÷ 4.00 = 62.5%',
          ],
        },
      },
      { say: 'Think of it as filling a bucket. The first cups pay down the $3,000 of fixed costs. Once the bucket is full, every further $2.50 is profit.' },
      {
        say: 'Break-even is the point where the bucket is exactly full. Fixed costs divided by the CM per unit gives the cups.',
        board: {
          title: 'Break-even point',
          lines: [
            'Units = fixed costs ÷ CM per unit',
            '= 3,000 ÷ 2.50 = 1,200 cups',
            'In dollars: 1,200 × 4.00 = $4,800',
            'or fixed ÷ CM ratio = 3,000 ÷ 0.625 = $4,800',
          ],
        },
      },
      {
        check: {
          ask: 'Fixed costs are $9,000. A unit sells for $30 and has $12 of variable cost. What is the break-even point in units?',
          replies: ['300 units', '750 units', '500 units', '900 units'],
          right: 2,
          why: 'CM per unit = 30 − 12 = $18. Break-even = 9,000 ÷ 18 = 500 units. Dividing by the price, 30, would give 300 and ignore variable cost.',
        },
      },
      { say: 'Copy the two steps: price minus variable cost gives CM; fixed costs divided by CM give units. Always in that order.' },
      { say: 'Break-even is not the goal. Nobody opens a cart to make zero. Add the profit you want to the fixed costs, and the same formula works.' },
      {
        say: 'Lantern’s owner wants $2,000 a month. Treat the target like one more fixed cost to cover.',
        board: {
          title: 'Target profit',
          lines: [
            'Units = (fixed costs + target profit) ÷ CM per unit',
            '= (3,000 + 2,000) ÷ 2.50 = 2,000 cups',
            'Revenue needed: 2,000 × $4.00 = $8,000',
          ],
        },
      },
      {
        say: 'Margin of safety asks how far sales can fall before you lose money. If she expects 1,800 cups, she has 600 above break-even.',
        board: {
          title: 'Margin of safety',
          lines: [
            'MOS = expected sales − break-even sales',
            'Units: 1,800 − 1,200 = 600 cups',
            'Dollars: 600 × 4.00 = $2,400',
            'As a %: 600 ÷ 1,800 = 33.3% of expected sales',
          ],
        },
      },
      { say: 'Why a ratio? When a cart sells many drinks at many prices, the CM ratio lets you find break-even in sales dollars without counting every cup.' },
      { say: 'The model is a simplification. It assumes a steady price and a steady cost per unit, and a single product. It is a planning tool, not a prophecy.' },
      {
        check: {
          ask: 'Lantern raises the rent by $600 a month, so fixed costs are $3,600. Price and variable cost are unchanged. What is the new break-even?',
          replies: ['1,200 cups, the same', '1,440 cups', '1,000 cups', '1,800 cups'],
          right: 1,
          why: '3,600 ÷ 2.50 = 1,440 cups. More fixed cost to cover means more cups before profit. Cutting the price would also change the margin, but that is not what changed here.',
        },
      },
      {
        lab: {
          title: 'Reading the break-even table',
          at: 1,
          intro: 'Come over to the great ledgers. Tomas has laid out Lantern’s profit at four sales levels. Let’s find where the cart crosses zero.',
          steps: [
            { do: 'Read the row for 0 cups', see: 'No sales, no variable cost, but rent and wages of $3,000 still due. Profit: −$3,000. Tomas: “That is the most you can lose.”' },
            { do: 'Read the row for 600 cups', see: '600 × $2.50 = $1,500 contribution, less $3,000 fixed. Profit: −$1,500. The bucket is half full.' },
            {
              do: 'Read the row for 1,200 cups',
              ask: 'At 1,200 cups, what is the profit?',
              replies: ['−$3,000', '$0', '$1,500'],
              right: 1,
              why: '1,200 × 2.50 = $3,000 of contribution, which exactly covers the $3,000 of fixed costs. That is break-even.',
            },
            {
              do: 'Predict the row for 1,800 cups',
              ask: 'Now guess the profit at 1,800 cups before reading it.',
              replies: ['$1,500', '$4,500', '$2,500'],
              right: 0,
              why: 'Past break-even every cup adds its $2.50 contribution to profit. 600 extra cups × 2.50 = $1,500. Not $4,500: that would ignore the fixed costs.',
            },
          ],
          record: 'Explain, in your own words, why profit rises $2.50 per cup after break-even but not before.',
          after: 'The table is a model of any small business. Replace the numbers with your own and it still works.',
        },
      },
      {
        solve: {
          title: 'Break-even in units',
          prompt: 'A stand sells smoothies for $6.00 each. Variable cost is $2.40 a smoothie. Fixed costs are $2,700 a month. How many smoothies must it sell to break even?',
          answer: 750,
          unit: 'smoothies',
          hints: [
            'First find the contribution margin per smoothie: price minus variable cost.',
            'CM = 6.00 − 2.40 = $3.60. Divide 2,700 by 3.60.',
          ],
          solution: 'CM per unit = 6.00 − 2.40 = $3.60. Break-even = fixed ÷ CM = 2,700 ÷ 3.60 = 750 smoothies. Check: 750 × 3.60 = $2,700, exactly the fixed costs.',
          after: '750 smoothies. At $6.00 each that is $4,500 of sales just to reach zero.',
        },
      },
      {
        solve: {
          title: 'Units for a target profit',
          prompt: 'The same stand wants a monthly profit of $1,800. Price $6.00, variable cost $2.40, fixed costs $2,700. How many smoothies must it sell?',
          answer: 1250,
          unit: 'smoothies',
          hints: [
            'Add the target to the fixed costs: 2,700 + 1,800.',
            'Divide 4,500 by the $3.60 contribution margin.',
          ],
          solution: '(Fixed + target) ÷ CM = (2,700 + 1,800) ÷ 3.60 = 4,500 ÷ 3.60 = 1,250 smoothies. Check: 1,250 × 3.60 = 4,500; minus 2,700 fixed leaves $1,800.',
          after: 'Another 500 smoothies past break-even earns that $1,800. This is how owners set monthly goals.',
        },
      },
      { pause: 'Any questions so far? The difference between break-even and target profit is worth settling now.' },
      {
        explain: {
          ask: 'Explain contribution margin and break-even as if to a friend who wants to start a small business.',
          look: ['contribution', 'fixed', 'variable', 'covers', 'profit'],
          model: 'Contribution margin is what each sale has left after its own variable cost. Those leftovers first pay the fixed costs. Break-even is when they have covered all of them; after that, each sale adds profit.',
        },
      },
      { say: 'Next lesson we move from "what if" to "what did we plan, and what happened." Budgets, and the art of explaining a gap.' },
    ],
    recap: [
      'Contribution margin per unit = price − variable cost per unit. It is what a sale contributes toward fixed costs, then profit.',
      'Break-even units = fixed costs ÷ CM per unit. Dollars = units × price, or fixed ÷ CM ratio.',
      'Target profit units = (fixed costs + target profit) ÷ CM per unit.',
      'Margin of safety = expected sales − break-even sales: how far sales can fall before a loss.',
    ],
    words: [
      { term: 'contribution margin', means: 'sales price minus variable cost; what a unit adds toward fixed costs and profit' },
      { term: 'CM ratio', means: 'contribution margin divided by sales price, as a percent' },
      { term: 'break-even point', means: 'the sales level at which profit is exactly zero' },
      { term: 'target profit', means: 'the profit a manager wants, treated like an extra fixed cost to cover' },
      { term: 'margin of safety', means: 'how far sales can drop below expected before a loss' },
      { term: 'cost-volume-profit (CVP)', means: 'the model linking costs, sales volume and profit' },
    ],
    homework: {
      deed: 'Find the break-even point of a real or imagined small business',
      how: 'Pick a side business: selling baked goods, mowing lawns, tutoring, reselling online. Estimate price, variable cost per sale and monthly fixed costs. Compute CM per unit, break-even units and dollars, and the units for a profit you would be happy with. Then ask: is that number believable in a month?',
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 'acct102-3',
    title: 'Budgets and variance analysis',
    minutes: 13,
    goals: [
      'Describe how a budget is built, starting with the sales budget',
      'Flex a budget to actual volume before comparing',
      'Calculate variances and label each favorable or unfavorable',
    ],
    steps: [
      {
        say: 'A budget is a plan in numbers. It says what we expect to sell, spend and earn. Then, once the month is over, it becomes a yardstick.',
        board: {
          title: 'ACCT 102 · Budgets and Variances',
          lines: [
            'A budget is a plan; a variance is a gap from it',
            'Static budget: set before the month',
            'Flexible budget: restated at actual volume',
            'Favorable (F) or unfavorable (U)',
          ],
        },
      },
      { say: 'Budgets start with sales, because sales drive everything else. Expected cups decide what to buy, who to schedule, and what to spend.' },
      { say: 'Next, what to buy: sales, plus the stock you want left, minus the stock you have. Sell 2,000, want 300 left, have 200: buy 2,000 + 300 − 200 = 2,100.' },
      {
        check: {
          ask: 'Expected sales are 5,000 units. You start with 400 and want 600 on hand at month end. How many units should you buy?',
          replies: ['5,000', '4,800', '5,200', '6,000'],
          right: 2,
          why: '5,000 + 600 − 400 = 5,200. You must cover the sales and build the stock up by 200. Subtracting the ending stock instead would give 4,800.',
        },
      },
      {
        say: 'Lantern’s master budget for September is built on 2,000 cups. This is the static budget: fixed once the month begins.',
        board: {
          title: 'September static budget (2,000 cups)',
          lines: [
            'Revenue         2,000 × $4.00     $8,000',
            'Variable costs  2,000 × $1.50     $3,000',
            'Fixed costs                       $3,000',
            'Operating profit                  $2,000',
          ],
        },
      },
      {
        say: 'Now the real September. She sold 2,200 cups. Revenue $8,580, variable costs $3,520, fixed costs $3,100. Profit $1,960.',
        board: {
          title: 'September actual (2,200 cups)',
          lines: [
            'Revenue                           $8,580',
            'Variable costs                    $3,520',
            'Fixed costs                       $3,100',
            'Operating profit                  $1,960',
          ],
        },
      },
      { say: 'Profit missed the plan by $40. But she sold 200 more cups than planned. Comparing 2,200 cups of actual to a 2,000-cup budget is not a fair fight.' },
      {
        say: 'The fix is a flexible budget: the same per-cup prices and costs, restated at the ACTUAL 2,200 cups. Then compare like with like.',
        board: {
          title: 'Flexible budget at 2,200 cups',
          lines: [
            'Revenue         2,200 × $4.00     $8,800',
            'Variable costs  2,200 × $1.50     $3,300',
            'Fixed costs (unchanged)           $3,000',
            'Operating profit                  $2,500',
          ],
        },
      },
      {
        say: 'A variance is actual minus budget, then labeled. Higher revenue or lower cost than budget is favorable, F. The reverse is unfavorable, U.',
        board: {
          title: 'Actual vs. flexible budget',
          lines: [
            'Revenue:   8,580 vs 8,800   $220 U',
            'Variable:  3,520 vs 3,300   $220 U',
            'Fixed:     3,100 vs 3,000   $100 U',
            'Profit:    1,960 vs 2,500   $540 U',
          ],
        },
      },
      { say: 'Read it aloud. Price per cup came in under $4.00, maybe discounts. Milk and cups cost more per unit. And something fixed crept up by $100.' },
      {
        say: 'The $40 gap splits into two stories. Selling 200 extra cups was worth $500 favorable. Everything per-unit and fixed went $540 the wrong way.',
        board: {
          title: 'From static budget to actual',
          lines: [
            'Static budget profit                $2,000',
            'Volume effect (flexed − static)     + $500 F',
            'Spending and price effects          − $540 U',
            'Actual profit                       $1,960',
          ],
        },
      },
      {
        check: {
          ask: 'Budgeted cost of cups and milk was $1.50 a cup. Actual was $1.60 a cup on 2,200 cups. What is the variable cost variance?',
          replies: ['$220 favorable', '$300 unfavorable', '$200 unfavorable', '$220 unfavorable'],
          right: 3,
          why: 'Flexed budget: 1.50 × 2,200 = $3,300. Actual: 1.60 × 2,200 = $3,520. Spent $220 more than allowed, so unfavorable. Comparing to a 2,000-cup budget would hide that.',
        },
      },
      { say: 'The key rule: a variance is a question, not a verdict. It tells you where to look. Maybe the supplier raised prices. Maybe waste was high.' },
      {
        lab: {
          title: 'Reading the variance report',
          at: 1,
          intro: 'Come over to the great ledgers. Tomas has Lantern’s September report open. Let’s read it the way a manager would.',
          steps: [
            { do: 'Read the revenue line', see: 'Actual $8,580 against flexed $8,800. Tomas: “Revenue per cup was $3.90, not $4.00. Someone gave out discount coupons.”' },
            {
              do: 'Check the variable cost line',
              ask: 'Actual variable cost per cup was $1.60 against $1.50 budgeted. What kind of question does this variance raise?',
              replies: ['Why did cups and milk cost more per unit?', 'Why did we sell 200 extra cups?', 'Why did rent go up?'],
              right: 0,
              why: 'The variable variance comes from cost per cup, since the volume was already flexed. Look at supplier prices and waste.',
            },
            { do: 'Look at the fixed cost line', see: 'Actual $3,100 against $3,000. A $100 repair on the espresso machine. It will probably not repeat. Tomas notes it for the owner.' },
            {
              do: 'Decide what to do',
              ask: 'Which finding deserves the owner’s attention first?',
              replies: ['The $100 repair, because it is the smallest', 'The $200-plus gaps from price and unit cost, which repeat every month', 'Nothing, because profit was only $40 off'],
              right: 1,
              why: 'The coupon discounts and unit costs repeat with every cup. A one-time repair does not. A small total gap can hide big gaps that happen to cancel each other.',
            },
          ],
          record: 'Write one variance you could investigate in your own budget, and what you would ask.',
          after: 'That is variance analysis: find the gap, ask why, and act on what repeats.',
        },
      },
      {
        solve: {
          title: 'Flex the budget',
          prompt: 'A shop budgets variable cost of $5.00 per unit and fixed costs of $8,000. It sold 1,800 units instead of the budgeted 1,500. What is the flexed budget for variable costs?',
          answer: 9000,
          unit: 'dollars',
          accept: ['$9,000'],
          hints: [
            'Flex means use the actual volume with the budgeted rate.',
            'Multiply $5.00 by 1,800 units. Fixed costs do not flex.',
          ],
          solution: 'Flexed variable cost = 5.00 × 1,800 = $9,000. The fixed $8,000 stays as budgeted. At the static volume of 1,500 it would have been $7,500, which is not the fair comparison.',
          after: 'Now an actual spend of $9,400 would be $400 unfavorable, not $1,900.',
        },
      },
      {
        solve: {
          title: 'Revenue variance',
          prompt: 'Budgeted price was $4.00. Actual revenue was $8,580 on 2,200 cups. By how many dollars did revenue fall short of the flexible budget?',
          answer: 220,
          unit: 'dollars',
          hints: [
            'Flexed revenue is 4.00 × 2,200.',
            '8,800 − 8,580 = ?',
          ],
          solution: 'Flexed revenue = 4.00 × 2,200 = $8,800. Actual = $8,580. The shortfall is 8,800 − 8,580 = $220 unfavorable. Actual price per cup: 8,580 ÷ 2,200 = $3.90.',
          after: '$220 U, which is ten cents a cup. Small per cup, real in total.',
        },
      },
      { pause: 'Any questions so far? Flexing is the step people miss, so ask now if the logic is still hazy.' },
      {
        note: {
          prompt: 'In your own words: why compare actual results to a flexible budget instead of only the original one?',
          example: 'The original budget assumes a volume that did not happen. The flexed budget uses the actual volume, so the gaps show costs and prices, not just a bigger or smaller month.',
        },
      },
      { say: 'Budgets plan and variances inform. Next lesson, what does a product really cost, and should we make a part ourselves or buy it?' },
    ],
    recap: [
      'A budget starts with sales; purchases = sales + desired ending stock − beginning stock.',
      'A static budget is set in advance; a flexible budget restates it at actual volume so comparisons are fair.',
      'Variance = actual − budget, labeled favorable if it helps profit and unfavorable if it hurts.',
      'A variance is a question, not a verdict: it tells a manager where to look.',
    ],
    words: [
      { term: 'static budget', means: 'a budget set at one planned volume and not changed afterward' },
      { term: 'flexible budget', means: 'a budget restated at the actual volume of activity' },
      { term: 'variance', means: 'the difference between an actual result and a budgeted one' },
      { term: 'favorable variance', means: 'a variance that increases profit' },
      { term: 'unfavorable variance', means: 'a variance that decreases profit' },
      { term: 'master budget', means: 'the set of linked budgets for a period, starting with the sales budget' },
    ],
    homework: {
      deed: 'Budget one month of your own money and write a variance note',
      how: 'List your expected income and spending for next month by category. At month end, compare actuals to the budget. Mark each line favorable or unfavorable (more spending than planned on a cost is unfavorable). Pick your biggest variance and write two sentences on why it happened and what you will change.',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 'acct102-4',
    title: 'Product costing and make-or-buy decisions',
    minutes: 13,
    goals: [
      'Build a product cost from materials, labor and applied overhead',
      'Compute a predetermined overhead rate',
      'Decide to make or buy using only the costs that differ',
    ],
    steps: [
      {
        say: 'Two questions a manager must answer. What does one unit of our product really cost? And when a supplier offers a part, should we say yes?',
        board: {
          title: 'ACCT 102 · Product Costs and Decisions',
          lines: [
            'Direct materials, direct labor, overhead',
            'Predetermined overhead rate',
            'Make or buy: only relevant costs count',
          ],
        },
      },
      { say: 'Alder Woodworks builds chairs. A chair’s cost has three parts. Let’s walk the shop floor and name them.' },
      { say: 'Direct materials: the wood and hardware you can trace to a chair. Direct labor: the builders’ wages. Overhead: everything else in the shop.' },
      { say: 'Overhead is the problem child. You cannot point to the dollar of rent inside one chair. So you spread it across chairs with a fair, steady rule.' },
      {
        say: 'The rule is a predetermined overhead rate, set before the year. Estimate the year’s overhead and the year’s activity, here direct labor hours.',
        board: {
          title: 'Predetermined overhead rate',
          lines: [
            'Rate = estimated overhead ÷ estimated activity base',
            'Overhead $60,000; 5,000 direct labor hours',
            'Rate = 60,000 ÷ 5,000 = $12 per labor hour',
          ],
        },
      },
      {
        say: 'Now cost one chair: $38 of materials, 2 labor hours at $20 an hour, and overhead applied at $12 for each of those 2 hours.',
        board: {
          title: 'Cost of one chair',
          lines: [
            'Materials                         $38',
            'Labor: 2 hrs × $20                $40',
            'Overhead: 2 hrs × $12             $24',
            'Product cost                     $102',
          ],
        },
      },
      {
        check: {
          ask: 'Estimated overhead is $90,000 and estimated machine hours are 6,000. A job uses 40 machine hours. How much overhead does it get?',
          replies: ['$150', '$600', '$3,600', '$2,250'],
          right: 1,
          why: 'Rate = 90,000 ÷ 6,000 = $15 per machine hour. 15 × 40 = $600. The $150 is just the rate times ten, not the job.',
        },
      },
      { say: 'Product cost tells you what a chair costs. Pricing it is another step: you need the price to cover the cost and still leave a profit.' },
      { say: 'Now the second question. Alder also builds cabinets, each with a drawer slide: 10,000 a year, made in-house. A supplier offers them at $10.50 each.' },
      {
        say: 'Alder’s books say making each slide costs $14.00. That includes $5.00 of fixed overhead. Is $10.50 obviously the better deal?',
        board: {
          title: 'The slide: books say $14.00',
          lines: [
            'Materials                      $4.00',
            'Labor                          $3.00',
            'Variable overhead              $2.00',
            'Fixed overhead ($50,000/10,000)  $5.00',
            'Total per slide               $14.00',
          ],
        },
      },
      { say: 'No, not yet. A decision looks forward. A cost matters only if it differs between the choices. We call those relevant costs.' },
      {
        say: 'Of the $50,000 fixed overhead, $40,000 is plant rent that continues either way. Only $10,000, the supervisor, goes away if Alder stops making slides.',
        board: {
          title: 'Relevant costs of making',
          lines: [
            'Materials, labor, variable overhead: 4 + 3 + 2 = $9.00',
            'Avoidable fixed: $10,000 ÷ 10,000 = $1.00',
            'Relevant cost to make = $10.00',
            'Unavoidable $40,000 rent: ignore (same either way)',
          ],
        },
      },
      {
        say: 'Compare: make at $10.00 a slide, buy at $10.50. Making costs $5,000 a year less. The $14 on the books was the wrong number to compare.',
        board: {
          title: 'Make or buy, per year',
          lines: [
            'Make: 10,000 × $10.00 = $100,000',
            'Buy:  10,000 × $10.50 = $105,000',
            'Make saves $5,000',
          ],
        },
      },
      {
        check: {
          ask: 'If Alder stopped making slides, the freed space could be rented for $8,000 a year. Now make-or-buy?',
          replies: ['Still make; the rent is irrelevant', 'Buy; making costs $108,000 counting the lost rent', 'Make; the rent adds $0.80 and still wins', 'Buy; the supplier’s price is lower than $14'],
          right: 1,
          why: 'Lost rent is an opportunity cost: $100,000 + $8,000 = $108,000 to make, versus $105,000 to buy. Buying now saves $3,000. The $14 figure is still the wrong yardstick.',
        },
      },
      { say: 'Numbers are not the whole decision. Will the supplier deliver on time? Is quality equal? Do you want to depend on them? Weigh these too.' },
      {
        lab: {
          title: 'Auditing the make-or-buy sheet',
          at: 0,
          intro: 'Come over to the demonstration table. I’ve laid out Alder’s slide costs on index cards. Move each to the right pile: relevant or ignore.',
          steps: [
            { do: 'Place the materials, labor, variable overhead cards', see: 'All three would vanish if Alder stopped making slides, so they go on the relevant pile: $9.00 a slide.' },
            { do: 'Place the plant rent card', see: '$40,000 stays on the bill whether or not the slides are made. It goes on the ignore pile; a brass paperweight comes down on it.' },
            {
              do: 'Place the supervisor’s salary card',
              ask: 'The $10,000 supervisor would be let go if Alder buys slides. Which pile?',
              replies: ['Relevant, because it is avoidable', 'Ignore, because it is a fixed cost'],
              right: 0,
              why: 'Relevant means it changes between the options, not that it is variable. A fixed cost that disappears if you buy is a relevant cost.',
            },
            {
              do: 'Total the relevant pile',
              ask: 'What is the relevant cost per slide to make?',
              replies: ['$9.00', '$10.00', '$14.00'],
              right: 1,
              why: '$9.00 of variable costs plus $1.00 of avoidable fixed cost is $10.00, compared with the supplier’s $10.50.',
            },
          ],
          record: 'In your own words: why is a costly-looking $14 a bad number to base the decision on?',
          after: 'That sorting, relevant or ignore, is the core of every business decision you will make.',
        },
      },
      {
        solve: {
          title: 'The overhead rate',
          prompt: 'Alder estimates next year’s overhead at $84,000 and 6,000 direct labor hours. A custom table takes 3.5 labor hours. How much overhead is applied to it?',
          answer: 49,
          unit: 'dollars',
          accept: ['$49'],
          hints: [
            'Find the rate first: overhead ÷ labor hours.',
            'The rate is $14 per hour. Multiply by 3.5.',
          ],
          solution: 'Rate = 84,000 ÷ 6,000 = $14 per direct labor hour. Overhead applied = 14 × 3.5 = $49.',
          after: '$49 added to that table’s materials and labor. That is its share of the shop.',
        },
      },
      {
        solve: {
          title: 'Make or buy: the savings',
          prompt: 'A firm makes 5,000 parts a year. Avoidable cost to make is $8.40 each. A supplier offers them at $9.00. By how many dollars a year is making cheaper?',
          answer: 3000,
          unit: 'dollars',
          accept: ['$3,000'],
          hints: [
            'Difference per part is 9.00 − 8.40.',
            'Multiply the per-part difference of $0.60 by 5,000.',
          ],
          solution: 'Difference per part = 9.00 − 8.40 = $0.60. Over 5,000 parts that is 0.60 × 5,000 = $3,000 a year in favor of making.',
          after: 'Making saves $3,000, as long as quality and supply are fine.',
        },
      },
      { pause: 'Any questions so far? Relevant cost trips up a lot of people, so now is the time.' },
      {
        explain: {
          ask: 'Explain, as to a shop owner, what makes a cost relevant to a make-or-buy decision.',
          look: ['differ', 'avoid', 'future', 'choices', 'ignore'],
          model: 'A cost is relevant only if it is in the future and differs between making and buying. Costs that continue either way, like rent already committed, are ignored; costs that disappear if we buy count.',
        },
      },
      { say: 'You now have the toolkit: sort costs, find break-even, budget, explain variances, cost products and decide. Use it on any business you meet.' },
    ],
    recap: [
      'Product cost = direct materials + direct labor + applied manufacturing overhead.',
      'Predetermined overhead rate = estimated overhead ÷ estimated activity base; overhead applied = rate × actual activity.',
      'A relevant cost is a future cost that differs between choices. Avoidable costs count; costs that continue either way do not.',
      'Make or buy: compare the avoidable cost of making, plus any opportunity cost, with the price to buy, then weigh quality and supply.',
    ],
    words: [
      { term: 'direct materials', means: 'materials that can be traced to a specific product' },
      { term: 'direct labor', means: 'wages of workers who build the product, traceable to it' },
      { term: 'manufacturing overhead', means: 'factory costs that cannot be traced to a single unit' },
      { term: 'predetermined overhead rate', means: 'estimated overhead divided by estimated activity, set before the period' },
      { term: 'relevant cost', means: 'a future cost that differs between alternatives' },
      { term: 'opportunity cost', means: 'the benefit given up by choosing one option over another' },
    ],
    homework: {
      deed: 'Cost one product and run a make-or-buy on one input',
      how: 'Pick something you make at home or could make, such as a meal, a craft or a small product. List materials, your time at a wage you pick, and a share of overhead like power or workspace. Add them to a unit cost. Then pick one ingredient or part you could buy ready-made, and compare only the costs that would change.',
    },
  },
  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'acct102-5',
    title: 'Practice: scrubbing and splitting messy bills',
    minutes: 12,
    goals: [
      'Remove one-time charges before splitting a mixed cost',
      'Spot a step cost and price it correctly',
      'Test a cost line on a month you left out',
    ],
    steps: [
      {
        say: 'In unit one you learned the tools. Now we sharpen them on real material: bills that arrive unlabeled, uneven and sometimes strange.',
        board: {
          title: 'ACCT 102 · Practice: Messy Bills',
          lines: [
            'Real bills have no labels and some odd lines',
            'Routine: look, plot, split, check',
            'Watch for one-time charges and step costs',
          ],
        },
      },
      { say: 'Lantern’s owner gives Tomas five months of electric bills for the espresso machine. She asks one thing: what will June cost?' },
      {
        say: 'Here is the routine. Look for the driver. Plot the months to see if they line up. Split fixed from variable. Then check the result.',
        board: {
          title: 'The four-step routine',
          lines: [
            '1 Look: what drives this cost?',
            '2 Plot: do the months line up?',
            '3 Split: find the fixed part and the rate',
            '4 Check: test it on a month you left out',
          ],
        },
      },
      {
        say: 'The machine runs per drink, so the driver is cups. Lay the five months side by side and see whether they climb together.',
        board: {
          title: 'Five months of power',
          lines: [
            'Jan   1,000 cups   $210',
            'Feb   1,400 cups   $250',
            'Mar   1,800 cups   $290',
            'Apr   2,600 cups   $370',
            'May   2,700 cups   $530',
          ],
        },
      },
      { say: 'Four months climb together, $10 for every 100 cups. May jumps $160 for only 100 more cups. Something else is hiding in that bill.' },
      { say: 'Tomas calls the utility. May includes a one-time $150 service call to rewire the machine’s outlet. That is not behavior. It is an event.' },
      {
        check: {
          ask: 'What is the best way to handle May’s one-time $150 service fee before using high-low?',
          replies: [
            'Keep it, because the bill really was $530',
            'Take it out and use $380 for May',
            'Drop January instead',
            'Spread it equally across all five months',
          ],
          right: 1,
          why: 'The fee did not come from making more cups, so it says nothing about how power behaves. May’s behavior cost is 530 − 150 = $380. The $150 is still a real expense, just not part of the model.',
        },
      },
      {
        say: 'Now split. High month is May at 2,700 cups, low month is January at 1,000 cups. Use the scrubbed $380 for May.',
        board: {
          title: 'High-low, scrubbed',
          lines: [
            'Rate = (380 − 210) ÷ (2,700 − 1,000) = 170 ÷ 1,700 = $0.10',
            'Fixed = 210 − 0.10 × 1,000 = $110',
            'Model: cost = $110 + $0.10 per cup',
            'Check on March: 110 + 180 = $290  ✓',
          ],
        },
      },
      { say: 'The raw $530 gives a rate near $0.19. At 2,400 cups in June that predicts about $470, over $100 too high. One bad number poisons it.' },
      { say: 'March was not used to build the line, so it is a fair test. It matched exactly. That is step four: always test on a month you left out.' },
      { say: 'A second trap is the step cost: flat for a stretch, then a jump. Each barista costs a flat $1,800 a month, one needed per 1,000 cups or part.' },
      {
        check: {
          ask: 'Lantern expects 2,300 cups. Each barista costs $1,800 a month, one per 1,000 cups or part. What is the monthly barista cost?',
          replies: ['$4,140', '$3,600', '$5,400', '$1,800'],
          right: 2,
          why: '2,300 cups needs 3 baristas, since 2 cover only 2,000. 3 × 1,800 = $5,400. Multiplying 2.3 × 1,800 pretends you can hire part of a person.',
        },
      },
      { say: 'High-low draws one straight line, so it fits a step cost badly over a wide range. When you see jumps, price each step, not the average.' },
      {
        lab: {
          title: 'Scrubbing the bills',
          at: 1,
          intro: 'Come over to the great ledgers. Tomas has more of Lantern’s bills with odd lines in them. Let’s scrub before we split.',
          steps: [
            { do: 'Read the water bill', see: 'Water is $40 every month, whatever the cups. Tomas: “Fixed. No driver, so no need for high-low.”' },
            {
              do: 'Read the card-fee line',
              ask: 'Card fees are 3% of sales, and a cup sells for $4.00. What do fees cost per cup?',
              replies: ['$0.12', '$0.03', '$1.20'],
              right: 0,
              why: '3% of $4.00 is $0.12 a cup. Fees grow with sales, so they are a variable cost.',
            },
            { do: 'Find the odd line', see: 'A $75 late fee sits on April’s rent bill. Tomas pencils “one-time, remove.” It is a real cost, but it does not describe how rent behaves.' },
            {
              do: 'Check the model on June',
              ask: 'The model is $110 + $0.10 a cup. June ended at 2,000 cups, so it predicts $310. June’s real bill is $312. How good is the model?',
              replies: ['Bad, because it must match exactly', 'Good, within 1% on a month it never saw', 'Bad, because one month proves nothing'],
              right: 1,
              why: '$2 off on $312 is under 1%, and June was not used to build the line. That is a good sign. More months would make it stronger still.',
            },
          ],
          record: 'Think of one bill of yours with a one-time charge in it. How would you take that charge out?',
          after: 'Scrub, split, check. That is what an analyst does with a bill before anyone trusts a forecast.',
        },
      },
      {
        solve: {
          title: 'High-low: the print shop',
          prompt: 'A print shop’s machine cost $380 in a month with 1,000 pages and $710 in a month with 4,000 pages. Use high-low. What is the fixed monthly cost?',
          answer: 270,
          unit: 'dollars',
          accept: ['$270'],
          hints: [
            'Rate = (710 − 380) ÷ (4,000 − 1,000).',
            'The rate is $0.11 a page. Fixed = 380 − 0.11 × 1,000.',
          ],
          solution: 'Rate = (710 − 380) ÷ (4,000 − 1,000) = 330 ÷ 3,000 = $0.11 a page. Fixed = 380 − 0.11 × 1,000 = 380 − 110 = $270. Check: 270 + 0.11 × 4,000 = $710.',
          after: '$270 fixed plus $0.11 a page. Now forecast with it.',
        },
      },
      {
        solve: {
          title: 'Forecast with the model',
          prompt: 'Using that cost line, $270 fixed plus $0.11 a page, what will the machine cost in a month with 3,000 pages?',
          answer: 600,
          unit: 'dollars',
          accept: ['$600'],
          hints: [
            'Variable part: 0.11 × 3,000.',
            '0.11 × 3,000 = $330. Add the $270 fixed.',
          ],
          solution: 'Variable = 0.11 × 3,000 = $330. Total = 270 + 330 = $600.',
          after: '$600. 3,000 pages is inside the range you saw, so the forecast is safe. Far outside it, remember the relevant range from lesson one.',
        },
      },
      { pause: 'Any questions so far? Ask about scrubbing a bill or about step costs now, because the next lessons lean on both.' },
      {
        note: {
          prompt: 'In your own words: what are the four steps for splitting a messy bill, and what should you remove before using high-low?',
          example: 'Look for the driver, plot the months, split with high-low, check on a month left out. Remove one-time charges first, because they are not behavior.',
        },
      },
      { say: 'Next time we practice break-even again, this time with more than one product on the menu.' },
    ],
    recap: [
      'Routine for a messy bill: look for the driver, plot, split, then check on a month you left out.',
      'Remove one-time charges before using high-low. They are real expenses but they do not describe cost behavior.',
      'A step cost is flat for a stretch and then jumps. Price each step instead of averaging.',
      'A good model predicts a month it never saw. Test it before you trust it.',
    ],
    words: [
      { term: 'one-time charge', means: 'an unusual cost, like a repair fee, that does not describe how a cost normally behaves' },
      { term: 'step cost', means: 'a cost that stays flat for a range of activity and then jumps to a new level' },
      { term: 'outlier', means: 'a month whose number is far from the pattern of the others' },
      { term: 'forecast', means: 'an estimate of a future cost made from a cost model' },
      { term: 'sanity check', means: 'a quick test that a result is reasonable, like predicting a month not used to build it' },
    ],
    homework: {
      deed: 'Split one of your own real bills and test the result on a spare month',
      how: '1. Pick a bill with a clear driver: electricity (kilowatt-hours), phone data, or a streaming or transit account with usage. 2. Write down 5 or 6 months with the driver beside each. 3. Cross out any one-time charge (a late fee, a setup fee) and note it. 4. Use the highest and lowest months to run high-low. 5. Predict a month you left out and see how close you are. 6. Save a one-page note with the table, the model and the miss.',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'acct102-6',
    title: 'Practice: break-even with two products and what-ifs',
    minutes: 13,
    goals: [
      'Find break-even for a business that sells two products in a set mix',
      'Show how a shift in the mix moves break-even',
      'Re-run a break-even after changing one lever at a time',
    ],
    steps: [
      {
        say: 'Real businesses sell more than one thing. Today we practice break-even with a mix, then change one number at a time to see what matters.',
        board: {
          title: 'ACCT 102 · Practice: A Mix and What-Ifs',
          lines: [
            'Two products, one set of fixed costs',
            'Find the package CM, then the packages needed',
            'Change one lever, then re-run',
          ],
        },
      },
      { say: 'In lesson two Lantern sold only lattes. Now Tomas adds muffins at $2.75 each, costing $1.50 to make. Break-even needs a new twist.' },
      {
        say: 'Each product has its own contribution margin. Fixed costs are still $3,000 a month, shared by both.',
        board: {
          title: 'Two products, per unit',
          lines: [
            'Latte: $4.00 − $1.50 = CM $2.50',
            'Muffin: $2.75 − $1.50 = CM $1.25',
            'Fixed costs: $3,000 a month',
          ],
        },
      },
      { say: 'You cannot divide by just one CM, because the average depends on what is sold. So assume a sales mix, say 3 lattes for every 2 muffins.' },
      {
        say: 'Treat 3 lattes plus 2 muffins as one package. Its contribution margin is the sum of its parts.',
        board: {
          title: 'A package: 3 lattes + 2 muffins',
          lines: [
            '3 × 2.50 = $7.50',
            '2 × 1.25 = $2.50',
            'Package CM = $10.00',
            'Packages = 3,000 ÷ 10.00 = 300',
          ],
        },
      },
      { say: '300 packages means 900 lattes and 600 muffins, 1,500 items. In dollars: 900 × 4.00 plus 600 × 2.75 gives $5,250.' },
      { say: 'Round packages up when the division is not exact. You cannot sell part of a package, and rounding down would leave you just short.' },
      {
        check: {
          ask: 'A stand sells 2 sandwiches for every 1 salad. Sandwich CM is $3, salad CM is $4. What is the CM of one package?',
          replies: ['$7', '$10', '$12', '$3.50'],
          right: 1,
          why: '2 × 3 = 6, plus 1 × 4 = 4, so $10 per package. Adding $3 + $4 forgets there are two sandwiches in every package.',
        },
      },
      { say: 'Now the pitfall. The answer holds only while the mix holds. If customers buy more muffins, which earn less per item, break-even moves.' },
      {
        say: 'Same cart, but customers buy one latte for each muffin. Watch the break-even climb.',
        board: {
          title: 'Same cart, a 1 : 1 mix',
          lines: [
            'Package: 1 latte + 1 muffin',
            'CM = 2.50 + 1.25 = $3.75',
            'Packages = 3,000 ÷ 3.75 = 800',
            'That is 1,600 items, not 1,500',
          ],
        },
      },
      { say: 'A less profitable mix needs more items to break even. Managers watch the mix as closely as the total.' },
      { say: 'Now the what-if. Change one lever at a time, price, variable cost or fixed costs, and push the new number through the same steps.' },
      {
        check: {
          ask: 'Lantern raises the latte price from $4.00 to $4.50, costs unchanged, lattes only. What is the new break-even in cups?',
          replies: ['1,200 cups', '1,500 cups', '1,000 cups', '1,333 cups'],
          right: 2,
          why: 'CM becomes 4.50 − 1.50 = $3.00. 3,000 ÷ 3.00 = 1,000 cups. A price change goes straight into the margin.',
        },
      },
      { say: 'A fifty-cent raise cut break-even by 200 cups. But raise it too far and customers walk. The model cannot tell you where that happens.' },
      {
        lab: {
          title: 'Moving the levers',
          at: 1,
          intro: 'Come over to the great ledgers. Tomas has Lantern’s mix sheet open. Let’s change one number at a time and watch break-even.',
          steps: [
            {
              do: 'Raise fixed costs by $500',
              ask: 'Fixed costs rise from $3,000 to $3,500. The 3 : 2 package still earns $10. How many packages to break even?',
              replies: ['300', '350', '320'],
              right: 1,
              why: '3,500 ÷ 10 = 350 packages. Fixed costs up $500 means 50 more packages.',
            },
            { do: 'Cut muffin cost by $0.25', see: 'Muffin cost falls to $1.25, so its CM is $1.50. The package CM rises to 7.50 + 3.00 = $10.50. Break-even: 3,000 ÷ 10.50, about 286 packages.' },
            {
              do: 'Shift the mix toward muffins',
              ask: 'Customers now buy 1 latte for every 2 muffins. Does break-even need more or fewer items than the 3 : 2 mix?',
              replies: ['Fewer items', 'More items', 'The same'],
              right: 1,
              why: 'That package earns 2.50 + 2 × 1.25 = $5.00 for 3 items, $1.67 an item, down from $2.00. Lower CM per item means more items to cover the same fixed costs.',
            },
            { do: 'Read the sheet', see: 'Tomas writes 1,500 and 1,800 side by side. “The sheet gives a number for each mix. An honest answer is a range, not one figure.”' },
          ],
          record: 'Write which lever you would test first at Lantern, and what could go wrong with it.',
          after: 'Changing one lever at a time is how you learn which one matters most.',
        },
      },
      {
        solve: {
          title: 'Break-even in a mix',
          prompt: 'A stand sells smoothies (CM $3.60) and snack bars (CM $1.20) at 1 smoothie to 2 bars. Fixed costs are $2,700 a month. How many snack bars at break-even?',
          answer: 900,
          unit: 'snack bars',
          hints: [
            'One package is 1 smoothie plus 2 bars. Add their margins.',
            'Package CM = 3.60 + 2 × 1.20 = $6.00. Packages = 2,700 ÷ 6.00. Bars are twice the packages.',
          ],
          solution: 'Package CM = 3.60 + 2 × 1.20 = $6.00. Packages = 2,700 ÷ 6.00 = 450. Bars = 2 × 450 = 900, with 450 smoothies. Check: 450 × 3.60 + 900 × 1.20 = 1,620 + 1,080 = $2,700.',
          after: '900 bars and 450 smoothies. The mix decided the answer.',
        },
      },
      {
        solve: {
          title: 'What if fixed costs rise?',
          prompt: 'Lantern’s fixed costs rise to $3,500. The mix is 3 lattes to 2 muffins and the package CM is $10. How many lattes must it sell to break even?',
          answer: 1050,
          unit: 'lattes',
          accept: ['1,050'],
          hints: [
            'Packages = 3,500 ÷ 10.',
            '350 packages, and each holds 3 lattes.',
          ],
          solution: 'Packages = 3,500 ÷ 10 = 350. Lattes = 3 × 350 = 1,050 (and 700 muffins).',
          after: '1,050 lattes, 150 more than before. Every extra dollar of rent has to be sold back.',
        },
      },
      { pause: 'Any questions so far? The idea of a package trips people up, so ask now if it is still fuzzy.' },
      {
        explain: {
          ask: 'Explain why break-even for two products depends on the mix, as to a friend who sells two things at a fair.',
          look: ['mix', 'package', 'contribution', 'fixed'],
          model: 'Each product adds a different margin, so the average depends on what share of sales each makes up. Bundle them in the usual mix as a package, find its margin, and divide the fixed costs by it. A different mix means a different answer.',
        },
      },
      { say: 'Next we practice budgets again, this time splitting a gap into a price story and a quantity story.' },
    ],
    recap: [
      'For two products, set a mix, find the package CM (the sum of its parts), then break-even packages = fixed costs ÷ package CM.',
      'Round packages up. The answer is only good while the mix stays the same.',
      'A mix with more low-margin items needs more items to break even.',
      'Change one lever at a time (price, variable cost, fixed costs) and push it through the same steps.',
    ],
    words: [
      { term: 'sales mix', means: 'the share of total sales that each product makes up' },
      { term: 'package', means: 'a set of units in the sales mix treated as one unit for break-even' },
      { term: 'package CM', means: 'the contribution margin of one package, the sum of each unit’s margin' },
      { term: 'what-if analysis', means: 'changing one input at a time to see how the result changes' },
    ],
    homework: {
      deed: 'Find break-even for a two-product activity at three different mixes',
      how: '1. Imagine or run a small activity with two products (cookies and brownies at a fair, two kinds of tutoring, two craft items). 2. Estimate price and variable cost of each, and the monthly or event fixed costs. 3. In a spreadsheet find each product’s CM. 4. Compute break-even packages for three mixes, such as 1:1, 2:1 and 1:2. 5. Add one line on which mix you would hope for and why. 6. Save the sheet.',
      link: 'https://www.sba.gov/',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'acct102-7',
    title: 'Practice: price and quantity variances',
    minutes: 13,
    goals: [
      'Split a materials variance into price and quantity parts',
      'Split a labor variance into rate and efficiency parts',
      'Say who can act on each variance and when to investigate',
    ],
    steps: [
      {
        say: 'In lesson three you flexed a budget. That told us a cost ran over. Today the question is why: did we pay more, or did we use more?',
        board: {
          title: 'ACCT 102 · Practice: Price and Quantity',
          lines: [
            'Flex first, then split the gap in two',
            'Price variance: paid more or less per unit',
            'Quantity variance: used more or less than allowed',
            'Labor: rate variance and efficiency variance',
          ],
        },
      },
      { say: 'A standard is the planned amount per unit of product: how much material, how many hours, at what price. It is the yardstick.' },
      {
        say: 'Alder’s dining chair standard. In March the shop built 500 chairs.',
        board: {
          title: 'Alder’s standard for one chair',
          lines: [
            'Oak: 8 board feet at $3.50 = $28.00',
            'Labor: 2 hours at $20 = $40.00',
            'March output: 500 chairs',
            'Allowed oak: 500 × 8 = 4,000 board feet',
          ],
        },
      },
      { say: 'A board foot is a piece of lumber 12 inches by 12 inches and an inch thick. Allowed cost for the oak is 4,000 × $3.50 = $14,000.' },
      { say: 'Actual: the shop bought and used 4,200 board feet at $3.80 each, $15,960. That is $1,960 over the allowed cost. Why?' },
      {
        say: 'Split it. The price variance uses the ACTUAL quantity. The quantity variance uses the STANDARD price.',
        board: {
          title: 'Splitting the materials gap',
          lines: [
            'Price: (3.80 − 3.50) × 4,200 = $1,260 U',
            'Quantity: (4,200 − 4,000) × 3.50 = $700 U',
            'Total: 1,260 + 700 = $1,960 U',
            'Check: 15,960 − 14,000 = 1,960  ✓',
          ],
        },
      },
      { say: 'The two parts must add up to the total. If they do not, one used the wrong quantity or the wrong price. That is your built-in check.' },
      {
        check: {
          ask: 'Standard: 3 pounds per unit at $2.00 a pound. The shop made 400 units and used 1,300 pounds. What is the quantity variance?',
          replies: ['$200 unfavorable', '$200 favorable', '$260 unfavorable', '$100 unfavorable'],
          right: 0,
          why: 'Allowed: 400 × 3 = 1,200 pounds. Used 100 more, at the $2.00 standard price: $200. More than allowed means unfavorable.',
        },
      },
      {
        say: 'Labor splits the same way: rate is pay per hour, efficiency is hours. Alder used 1,080 hours at $21, against 1,000 allowed at $20.',
        board: {
          title: 'Splitting the labor gap',
          lines: [
            'Rate: (21 − 20) × 1,080 = $1,080 U',
            'Efficiency: (1,080 − 1,000) × 20 = $1,600 U',
            'Total: $2,680 U',
            'Check: 22,680 − 20,000 = 2,680  ✓',
          ],
        },
      },
      { say: 'Now ask who can act. Purchasing controls the price of oak. The shop floor controls how much oak is wasted. Same total, different owners.' },
      { say: 'Beware the trap. Cheaper oak may be knottier and cause waste, so a favorable price variance can drive an unfavorable quantity one.' },
      {
        check: {
          ask: 'Allowed labor was 500 hours at a standard rate of $18. The shop used 480 hours. What is the efficiency variance?',
          replies: ['$360 unfavorable', '$360 favorable', '$9,000 favorable', '$36 favorable'],
          right: 1,
          why: '(480 − 500) × 18 = −$360. Fewer hours than allowed helps profit, so it is favorable.',
        },
      },
      { say: 'You will not chase every variance. A common rule is to investigate a gap that is both a meaningful percent and a meaningful dollar amount.' },
      {
        check: {
          ask: 'Oak cost more per board foot than the standard. Which is the best first question to ask?',
          replies: ['Did the shop waste more oak?', 'Did workers take longer on each chair?', 'Did the supplier raise prices, or did we buy a rush order?', 'Did the chair’s design change?'],
          right: 2,
          why: 'A price variance is about what we paid per unit. Look first at the supplier’s price and at how the purchase was made. Waste and hours belong to the quantity and efficiency variances.',
        },
      },
      {
        lab: {
          title: 'Splitting the wood bill',
          at: 1,
          intro: 'Come over to the great ledgers. Tomas has Alder’s next oak bill open beside the shop log. Let’s split the gap.',
          steps: [
            {
              do: 'Compute allowed oak',
              ask: 'The shop built 600 chairs, 8 board feet each by standard. How many board feet were allowed?',
              replies: ['4,800', '600', '4,000'],
              right: 0,
              why: '600 × 8 = 4,800. Allowed quantity comes from actual output, not from what was bought.',
            },
            {
              do: 'Find the price variance',
              ask: 'The shop bought and used 5,000 board feet at $3.40. The standard is $3.50. What is the price variance?',
              replies: ['$500 favorable', '$500 unfavorable', '$100 favorable'],
              right: 0,
              why: '(3.40 − 3.50) × 5,000 = −$500. Paying less than standard helps profit, so it is favorable.',
            },
            {
              do: 'Find the quantity variance',
              ask: 'The shop used 5,000 board feet against 4,800 allowed, at the $3.50 standard. What is the quantity variance?',
              replies: ['$700 unfavorable', '$700 favorable', '$680 unfavorable'],
              right: 0,
              why: '(5,000 − 4,800) × 3.50 = $700 unfavorable. The 200 extra board feet are priced at the standard.',
            },
            { do: 'Read the story', see: 'Net: $500 favorable and $700 unfavorable is $200 unfavorable. Tomas: “Cheaper oak, but the shop log shows more offcuts from knotty boards. Waste ate the saving.”' },
          ],
          record: 'In two sentences, explain why the $200 total hides two different stories.',
          after: 'One total, two causes, two owners. That is why we split it.',
        },
      },
      {
        solve: {
          title: 'Materials price variance',
          prompt: 'A bakery’s standard flour price is $1.10 a pound. It bought and used 2,000 pounds at $1.15 a pound. What is the price variance, in dollars unfavorable?',
          answer: 100,
          unit: 'dollars unfavorable',
          accept: ['$100'],
          hints: [
            'Price variance = (actual price − standard price) × actual quantity.',
            '(1.15 − 1.10) × 2,000.',
          ],
          solution: '(1.15 − 1.10) × 2,000 = 0.05 × 2,000 = $100. Paying more than standard hurts profit, so it is unfavorable.',
          after: 'Five cents a pound looks tiny. Times 2,000 pounds it is $100.',
        },
      },
      {
        solve: {
          title: 'Materials quantity variance',
          prompt: 'Standard: 3 pounds of flour per loaf at $1.10 a pound. The bakery made 600 loaves and used 1,900 pounds. What is the quantity variance, in dollars unfavorable?',
          answer: 110,
          unit: 'dollars unfavorable',
          accept: ['$110'],
          hints: [
            'Allowed pounds = 600 loaves × 3.',
            'Allowed 1,800. Extra pounds: 100. Price them at $1.10.',
          ],
          solution: 'Allowed = 600 × 3 = 1,800 pounds. Used 1,900, so 100 extra. 100 × $1.10 = $110 unfavorable.',
          after: '$110 unfavorable. A manager would ask where 100 pounds of flour went.',
        },
      },
      { pause: 'Any questions so far? The pairing of price with actual quantity and quantity with standard price is worth settling now.' },
      {
        note: {
          prompt: 'In your own words: what does a price variance tell a manager, what does a quantity variance tell, and who can act on each?',
          example: 'Price says we paid more or less per unit, and purchasing can act on it. Quantity says we used more or less than allowed, and the shop floor can act on it.',
        },
      },
      { say: 'Next, job costs and special orders, where the costs you have learned meet a customer’s offer.' },
    ],
    recap: [
      'Materials price variance = (actual price − standard price) × actual quantity. Quantity variance = (actual − allowed quantity) × standard price.',
      'Labor splits the same way: rate variance and efficiency variance. The two parts must add up to the total.',
      'A price variance and a quantity variance have different owners. A cheaper input can cause more waste.',
      'Investigate gaps that are meaningful in both percent and dollars. A variance is a question, not a verdict.',
    ],
    words: [
      { term: 'standard cost', means: 'the planned cost per unit, built from a standard quantity and a standard price' },
      { term: 'price variance', means: 'the difference from paying a different price per unit than the standard' },
      { term: 'quantity variance', means: 'the difference from using more or less material than the standard allows' },
      { term: 'rate variance', means: 'the labor cost difference from paying a different wage rate than standard' },
      { term: 'efficiency variance', means: 'the labor cost difference from working more or fewer hours than allowed' },
    ],
    homework: {
      deed: 'Make a standard cost card for a recipe and split two batches’ variances',
      how: '1. Pick a recipe you cook and write the standard: amount of each main ingredient per batch and a price from your last shopping trip. 2. Cook it twice. Weigh or measure what you really used and write the real price from the receipt. 3. For each ingredient compute the price variance and the quantity variance, marking each favorable or unfavorable. 4. Write two sentences on the biggest one and who (you) can act on it. 5. Save the card and the table.',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'acct102-8',
    title: 'Practice: job costs, overhead true-up and special orders',
    minutes: 13,
    goals: [
      'Build a job cost sheet from materials, time and the overhead rate',
      'Say whether overhead was over- or underapplied for a year',
      'Judge a special order by relevant costs and spare capacity',
    ],
    steps: [
      {
        say: 'Alder builds to order, so every job gets its own cost sheet. Today we use the overhead rate from lesson four and test a customer’s offer against it.',
        board: {
          title: 'ACCT 102 · Practice: Jobs and Special Orders',
          lines: [
            'A job cost sheet: materials, labor, overhead',
            'Overhead applied can differ from overhead spent',
            'A special order is judged on relevant costs',
          ],
        },
      },
      {
        say: 'This year’s rate: estimated overhead of $60,000 over 5,000 direct labor hours is $12 an hour. Job 214 is six chairs.',
        board: {
          title: 'Alder’s rate and Job 214',
          lines: [
            'Rate: $60,000 ÷ 5,000 hours = $12 an hour',
            'Materials from the requisition: $228',
            'Labor from time cards: 12 hours at $20',
          ],
        },
      },
      {
        say: 'Put it on the sheet. Materials plus labor plus overhead applied.',
        board: {
          title: 'Job 214 cost sheet',
          lines: [
            'Materials                        $228',
            'Labor: 12 hrs × $20              $240',
            'Overhead: 12 hrs × $12           $144',
            'Total $612 → $102 a chair',
          ],
        },
      },
      { say: 'A sheet is only as good as the records behind it: the materials requisition and the workers’ time cards. Sloppy time cards make a wrong cost.' },
      {
        check: {
          ask: 'A job uses $500 of materials and 20 labor hours at $18. Overhead is applied at $10 per labor hour. What is the job cost?',
          replies: ['$860', '$1,260', '$1,060', '$1,000'],
          right: 2,
          why: 'Labor: 20 × 18 = $360. Overhead: 20 × 10 = $200. 500 + 360 + 200 = $1,060. Leaving out the overhead would give $860.',
        },
      },
      { say: 'At year end, the rate was only an estimate. Real overhead was $62,400 and the shop worked 5,100 hours, so it applied 5,100 × 12 = $61,200.' },
      {
        say: 'Compare what was spent to what was applied.',
        board: {
          title: 'Over- or underapplied overhead',
          lines: [
            'Actual overhead              $62,400',
            'Applied: 5,100 × $12         $61,200',
            'Actual > applied: UNDERapplied by $1,200',
            'Applied > actual: OVERapplied',
          ],
        },
      },
      { say: 'Underapplied means jobs were charged too little overhead. In a simple case the $1,200 is added to cost of goods sold at year end, a small true-up.' },
      {
        check: {
          ask: 'Overhead applied to jobs was $93,000. Actual overhead was $91,500. What is the result?',
          replies: ['Underapplied by $1,500', 'Overapplied by $1,500', 'Overapplied by $93,000', 'Underapplied by $91,500'],
          right: 1,
          why: 'Applied is more than actual, so jobs were charged $1,500 too much. That is overapplied. The difference is $93,000 − $91,500 = $1,500.',
        },
      },
      { say: 'Now a special order. A hotel offers $90 for each of 200 chairs. Alder’s books say a chair costs $102. Does Alder refuse? Remember relevant costs.' },
      {
        say: 'Break the $102 apart. Of the $24 overhead, some varies with hours and some does not.',
        board: {
          title: 'Where the $102 comes from',
          lines: [
            'Materials $38, labor $40, overhead $24',
            'Overhead $24 = variable $8 + fixed $16',
            'The fixed $16 is spent either way',
            'Relevant cost: 38 + 40 + 8 = $86',
          ],
        },
      },
      { say: 'If the shop has idle time, the hotel order adds only $86 of cost per chair and brings in $90. That is $4 a chair, $800 for the order.' },
      { say: 'But if the shop is full, each hotel chair pushes out a regular sale. Alder sells those at $140. The lost sale is an opportunity cost.' },
      {
        check: {
          ask: 'Alder is at full capacity. A regular chair brings $140 against $86 of relevant cost. Should it take the $90 hotel order?',
          replies: ['Yes, $90 beats the $86 cost', 'Yes, because $90 is near the $102 cost', 'No, because $90 is below the $102 books cost', 'No, each hotel chair gives up $54 of profit to earn $4'],
          right: 3,
          why: 'A regular chair earns 140 − 86 = $54. A hotel chair earns only 90 − 86 = $4. At full capacity the order trades $54 for $4. With idle capacity the answer flips.',
        },
      },
      { say: 'Check the non-numbers too. Will a cheap order tempt regular buyers to ask for the same price? Can the shop deliver on time? Cost is one input.' },
      {
        lab: {
          title: 'Cards for the hotel order',
          at: 0,
          intro: 'Come over to the demonstration table. Tomas has job cards and the hotel’s offer laid out. Let’s work them one by one.',
          steps: [
            { do: 'Total a job card', see: 'Job 221: materials $300, labor 10 hours at $25, overhead at $12 an hour. Tomas adds 300 + 250 + 120 and writes $670.' },
            {
              do: 'Close the year',
              ask: 'Actual overhead was $58,800 and applied overhead was $61,200. How do you describe it?',
              replies: ['Overapplied by $2,400', 'Underapplied by $2,400', 'Underapplied by $58,800'],
              right: 0,
              why: 'Applied exceeds actual by 61,200 − 58,800 = $2,400. Jobs were charged $2,400 too much, so overhead is overapplied.',
            },
            { do: 'Sort the hotel order’s cards', see: 'Materials, labor and variable overhead go on the relevant pile, $86. The fixed $16 goes on the ignore pile. With idle capacity, nothing else is lost.' },
            {
              do: 'Read the result',
              ask: 'With idle capacity, how much does the 200-chair hotel order add to profit?',
              replies: ['$800', '$2,400', '$200'],
              right: 0,
              why: '$90 − $86 = $4 a chair, and 200 × 4 = $800. Judging by the $102 books cost would have thrown away $800.',
            },
          ],
          record: 'Write one question you would ask the hotel before saying yes.',
          after: 'Job costs tell you what a chair costs. Relevant costs tell you whether to say yes.',
        },
      },
      {
        solve: {
          title: 'A job cost sheet',
          prompt: 'Job 230 uses $410 of materials and 15 labor hours at $22 an hour. Overhead is applied at $16 per labor hour. What is the total job cost?',
          answer: 980,
          unit: 'dollars',
          accept: ['$980'],
          hints: [
            'Labor = 15 × 22. Overhead = 15 × 16.',
            'Labor $330, overhead $240. Add the materials.',
          ],
          solution: 'Labor = 15 × 22 = $330. Overhead = 15 × 16 = $240. Total = 410 + 330 + 240 = $980.',
          after: '$980 for Job 230. The overhead is a quarter of it, so leaving it out would be costly.',
        },
      },
      {
        solve: {
          title: 'A special order',
          prompt: 'With idle capacity, a firm gets an order for 300 units at $11.00 each. Variable cost is $9.20 a unit and no fixed cost changes. By how many dollars does the order raise profit?',
          answer: 540,
          unit: 'dollars',
          accept: ['$540'],
          hints: [
            'Extra profit per unit = price − variable cost.',
            '11.00 − 9.20 = $1.80. Multiply by 300.',
          ],
          solution: '(11.00 − 9.20) × 300 = 1.80 × 300 = $540. Fixed costs do not change, so they stay out of it.',
          after: '$540 of added profit, if the capacity really is idle.',
        },
      },
      { pause: 'Any questions so far? Over- and underapplied overhead and the full-capacity case are worth settling now.' },
      {
        explain: {
          ask: 'Explain why Alder may accept an order priced below its full cost of $102, and when it should not.',
          look: ['relevant', 'capacity', 'fixed', 'opportunity'],
          model: 'Only costs that change count. The fixed overhead is spent either way, so with idle capacity any price above the relevant cost adds profit. At full capacity the order costs a regular sale, an opportunity cost, so it may lose.',
        },
      },
      { say: 'That finishes practice. Unit three puts the same tools in the hands of people who do this for a living.' },
    ],
    recap: [
      'A job cost sheet adds materials from requisitions, labor from time cards and overhead applied at the predetermined rate.',
      'Applied overhead above actual is overapplied; below actual is underapplied. The gap is trued up at year end.',
      'A special order is judged on relevant costs. With idle capacity, any price above them adds profit.',
      'At full capacity, a lost regular sale is an opportunity cost that can turn a special order into a loss.',
    ],
    words: [
      { term: 'job cost sheet', means: 'the record that collects the materials, labor and overhead of one job' },
      { term: 'overapplied overhead', means: 'overhead charged to jobs that is more than the overhead really spent' },
      { term: 'underapplied overhead', means: 'overhead charged to jobs that is less than the overhead really spent' },
      { term: 'special order', means: 'a one-time order, often at a price below the usual one' },
      { term: 'idle capacity', means: 'unused ability to produce, such as shop hours nobody is using' },
    ],
    homework: {
      deed: 'Cost one small project you really made, with a time log and an overhead rate',
      how: '1. Pick a small project you do at home: a gift, a batch of cards, a painted shelf, a meal for a crowd. 2. Keep receipts for materials and a stopwatch log of your time. 3. Choose a fair hourly value for your time and a small overhead rate per hour (a share of workspace and power). 4. Fill out a one-page job cost sheet. 5. Imagine a friend offers to pay a price below your total. Note which costs would change if you said yes. 6. Save the sheet.',
    },
  },
  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'acct102-9',
    title: 'On the job: pricing a food truck in a spreadsheet',
    minutes: 13,
    goals: [
      'Set up a break-even sheet with inputs in cells and formulas that point at them',
      'Turn a client’s facts into a price, a break-even and plates per day',
      'Write a short email that leads with the answer and names an assumption',
    ],
    steps: [
      {
        say: 'From here on, we work the way paid analysts do. A friend asks a money question. You answer with a spreadsheet and a clear email.',
        board: {
          title: 'ACCT 102 · On the Job: A Pricing Question',
          lines: [
            'A friend asks: what do I charge, how many must I sell?',
            'Tools: a spreadsheet, a few facts, a clear email',
            'Inputs in labeled cells; formulas point at them',
          ],
        },
      },
      { say: 'Dani is opening a taco truck. She asks you, the friend who took accounting: what should I charge, and how many plates a day do I need?' },
      { say: 'A paid analyst starts the same way. Ask for the facts, then write every number down as an assumption. Never invent a number and bury it in a formula.' },
      {
        say: 'Dani gives you her numbers. One plate is three tacos.',
        board: {
          title: 'What Dani tells you',
          lines: [
            'Plate price: $12.00',
            'Food and packaging: $4.14 a plate',
            'Card fee: 3% of the price',
            'Monthly: truck $1,100, commissary kitchen $650',
            'Insurance $250, phone and POS $100; open 16 days a month',
          ],
        },
      },
      { say: 'Sort first, as always. The card fee is 3% of $12, or $0.36 a plate, so it is variable. Variable is $4.14 + $0.36 = $4.50. Fixed is $2,100.' },
      { say: 'Sales tax is not Dani’s revenue. She collects it for the state and hands it over, so keep it out of price and cost. Check your state’s rules.' },
      {
        say: 'Now the sheet. Typed numbers go on top, each in a labeled cell. Formulas below point at those cells.',
        board: {
          title: 'The sheet: inputs on top, formulas below',
          lines: [
            'B2  Price per plate          12.00',
            'B3  Variable cost per plate   4.50',
            'B4  Fixed costs a month       2100',
            'B5  CM per plate              =B2-B3',
            'B6  Break-even plates         =ROUNDUP(B4/B5,0)',
          ],
        },
      },
      { say: 'A rule of thumb: no typed number inside a formula. Every formula refers to a cell. Change one input and the whole sheet follows.' },
      {
        check: {
          ask: 'Which habit makes a break-even sheet easier to trust and to change?',
          replies: [
            'Type 2100 straight into the break-even formula',
            'Put each number in its own labeled cell and point formulas at it',
            'Hide the inputs so the sheet looks clean',
            'Round every input to the nearest ten',
          ],
          right: 1,
          why: 'With one labeled cell per input, you can see every assumption and change it in one place. Typed numbers inside formulas hide the assumptions and are easy to miss later.',
        },
      },
      { say: 'CM is $7.50 a plate. Break-even is 2,100 ÷ 7.50 = 280 plates. Over 16 open days that is 17.5 a day, so 18, since half a plate cannot sell.' },
      {
        say: 'Dani also wants to pay herself. She names $1,500 a month. Treat it as one more amount to cover.',
        board: {
          title: 'Dani’s numbers',
          lines: [
            'CM = 12.00 − 4.50 = $7.50',
            'Break-even = 2,100 ÷ 7.50 = 280 plates ($3,360)',
            'Per open day: 280 ÷ 16 = 17.5, so 18 plates',
            'For $1,500 a month: 3,600 ÷ 7.50 = 480 plates',
          ],
        },
      },
      {
        check: {
          ask: 'Dani wants $1,500 profit a month at $12 a plate. How many plates a month?',
          replies: ['280', '560', '480', '200'],
          right: 2,
          why: '(2,100 + 1,500) ÷ 7.50 = 3,600 ÷ 7.50 = 480 plates. The profit target is added to the fixed costs, as in lesson two.',
        },
      },
      { say: 'Add what-if rows: $11, $12 and $13, each with its CM and break-even beside it. She picks the price. You show what each choice costs her.' },
      { say: 'A spreadsheet cannot say whether people will buy at $13. Say so. A model shows the arithmetic of a choice, not the future.' },
      { say: 'Last, the email. Lead with the answer, give the numbers that matter, name one assumption, and say what you want her to do next.' },
      {
        code: {
          title: 'Email to Dani',
          kind: 'write',
          prompt: 'Write a short email to Dani, 4 to 7 sentences. Give the break-even of 280 plates, the plates per open day, and one assumption she should test before opening.',
          starter: 'Hi Dani. You need to sell a lot of plates. Costs are high so be careful. Let me know.',
          tests: [
            { name: 'Between 60 and 150 words', words: [60, 150] },
            { name: '4 to 7 sentences', sentences: [4, 7] },
            { name: 'States the 280-plate break-even', uses: '\\b280\\b' },
            { name: 'Gives the plates per open day', uses: '\\b(18|17\\.5)\\b' },
            { name: 'Names an assumption to test', uses: 'assum' },
          ],
          hints: [
            'Lead with the answer: how many plates a month, and about how many each open day.',
            'Then name something you assumed, like the price people will pay, and ask her to test it.',
          ],
          solution: 'Hi Dani, I ran your numbers in a spreadsheet. At $12 a plate you keep $7.50 after food and card fees, so you break even at 280 plates a month, or about 18 plates on each of your 16 open days. To earn $1,500 a month you would need 480 plates, which is 30 a day. I assumed people will buy at $12 and that your food cost stays at $4.14 a plate. Please test the price with a few friends before you commit. Can we look at the sheet together on Friday?',
          review: 'The answer comes first, the numbers are right, one assumption is named, and there is a clear ask. No jargon a friend would not know.',
          after: 'That email works with no sheet open. That is the standard an employer looks for.',
        },
      },
      {
        solve: {
          title: 'Price what-if',
          prompt: 'Dani tries $13 a plate with the same $4.50 variable cost and $2,100 fixed costs. How many plates must she sell to break even? Round up to a whole plate.',
          answer: 248,
          unit: 'plates',
          hints: [
            'CM = 13.00 − 4.50.',
            'CM is $8.50. 2,100 ÷ 8.50 = 247.06, so round up.',
          ],
          solution: 'CM = 13.00 − 4.50 = $8.50. 2,100 ÷ 8.50 = 247.06. You cannot sell 0.06 of a plate, and 247 would fall short, so 248 plates.',
          after: '248 plates, 32 fewer than at $12. Whether people pay $13 is the question the sheet cannot answer.',
        },
      },
      {
        solve: {
          title: 'Plates per open day',
          prompt: 'At $12 a plate, $4.50 variable cost and $2,100 fixed costs, how many plates per open day does Dani need to earn $1,500 profit a month, opening 16 days?',
          answer: 30,
          unit: 'plates a day',
          hints: [
            'Plates a month = (2,100 + 1,500) ÷ 7.50.',
            '480 plates a month. Divide by 16 days.',
          ],
          solution: 'CM = $7.50. Plates = (2,100 + 1,500) ÷ 7.50 = 480 a month. 480 ÷ 16 = 30 plates per open day.',
          after: '30 a day. That is a daily target she can actually watch.',
        },
      },
      { pause: 'Any questions so far? Ask about the sheet’s layout or the email now, because the next cases build on both.' },
      {
        explain: {
          ask: 'Explain to Dani why each number sits in its own cell, and why the card fee counts as a variable cost.',
          look: ['input', 'cell', 'variable', 'change'],
          model: 'Each number sits in its own labeled cell so you can see and change every assumption in one place, and every formula follows. The card fee is a percent of each sale, so it grows with the plates sold. That makes it variable.',
        },
      },
      { say: 'Next case: a manager hands you a report full of red numbers. Which ones deserve her time?' },
    ],
    recap: [
      'Ask for the facts, sort each cost, and put every number in its own labeled input cell. Formulas point at cells, never at typed numbers.',
      'Break-even units = fixed ÷ CM per unit, rounded up. Add the owner’s pay goal to the fixed costs for a profit target.',
      'Turn totals into daily targets a person can watch, and say plainly what the model cannot know, like whether customers will pay.',
      'An email to a client leads with the answer, gives the key numbers, names one assumption and asks for a next step.',
    ],
    words: [
      { term: 'input cell', means: 'a spreadsheet cell where you type an assumption that formulas then use' },
      { term: 'assumption', means: 'a number or fact you are taking as true for the model, to be checked later' },
      { term: 'scenario', means: 'one set of input values, such as a lower price, tried to see its result' },
      { term: 'ROUNDUP', means: 'a spreadsheet function that rounds a number up, used when units cannot be fractions' },
      { term: 'sales tax', means: 'tax collected from customers for the state; not part of the business’s revenue' },
    ],
    homework: {
      deed: 'Price a real idea in a spreadsheet and email the result to someone',
      how: '1. Pick a food or product idea you could really sell, such as snacks, crafts or a tutoring hour. 2. Look up real prices for ingredients or materials and for any fees. 3. Open Google Sheets or Excel. Put price, variable cost and fixed costs in labeled input cells, then add formulas for CM, break-even and units per day. 4. Add three prices side by side. 5. Write a 5-sentence email with the answer, key numbers and one assumption. Send it to a friend, a family member or yourself. 6. Keep the sheet and the sent email.',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'acct102-10',
    title: 'On the job: the monthly variance report',
    minutes: 13,
    goals: [
      'Flex a department budget before reading its variances',
      'Flag the lines that deserve a manager’s time by a written rule',
      'Write a short, fair comment on a variance without guessing the cause',
    ],
    steps: [
      {
        say: 'Each month the books close and managers get a report. Your job is to make it useful: flex it, flag what matters, and explain it in plain words.',
        board: {
          title: 'ACCT 102 · On the Job: The Monthly Report',
          lines: [
            'Actual versus budget, flexed to real volume',
            'Flag lines by a written rule',
            'Explain in plain words, never guess a cause',
          ],
        },
      },
      { say: 'You are the new analyst. Priya runs the shipping department of an online shop. Each month the accounting system sends you her actual costs.' },
      { say: 'Most systems export a cost center report or a general ledger as a CSV file. You open it in Excel or Google Sheets and set it beside the budget.' },
      {
        say: 'March’s budget was built for 4,000 orders.',
        board: {
          title: 'March budget: 4,000 orders',
          lines: [
            'Packing materials   $1.50 an order   $6,000',
            'Carrier fees        $3.50 an order   $14,000',
            'Temp labor          fixed            $3,000',
            'Software            fixed              $800',
            'Total budget                         $23,800',
          ],
        },
      },
      {
        say: 'The shop shipped 3,800 orders. Here is what the ledger shows.',
        board: {
          title: 'March actual: 3,800 orders',
          lines: [
            'Packing materials   $6,540',
            'Carrier fees        $13,300',
            'Temp labor          $4,350',
            'Software              $800',
            'Total actual        $24,990',
          ],
        },
      },
      { say: 'Variance is actual minus budget. For a cost, plus means you spent more, unfavorable. Total: $1,190 over, 5%. Carrier fees look $700 under. A win?' },
      {
        check: {
          ask: 'Orders fell from 4,000 to 3,800. Carrier fees are $3.50 an order and cost $13,300. Was the $700 under budget a real saving?',
          replies: [
            'Yes, the carrier gave a discount',
            'No, fewer orders explain it; per order the fee matched the budget',
            'Yes, any amount under budget is a saving',
            'No, because fixed costs also fell',
          ],
          right: 1,
          why: '3,800 × 3.50 = $13,300, exactly what was spent. No rate changed. Fewer orders did all of it, so the saving is not real.',
        },
      },
      { say: 'So flex first. Per-order costs move with orders. Fixed lines stay put. Rebuild the budget at 3,800 orders, then compare.' },
      {
        say: 'Same actuals, fairer yardstick.',
        board: {
          title: 'Flexed at 3,800 orders',
          lines: [
            'Packing     5,700 vs 6,540    $840 U',
            'Carrier    13,300 vs 13,300     $0',
            'Temp labor  3,000 vs 4,350  $1,350 U',
            'Software      800 vs 800        $0',
            'Total      22,800 vs 24,990  $2,190 U',
          ],
        },
      },
      { say: 'The picture changed. The first total said 5% over. Flexed, it is about 9.6% over, and the favorable line has disappeared.' },
      { say: 'Now decide what to chase. Write a rule: flag a line off by more than 10% and by more than $500. A written rule is fair to everyone.' },
      {
        check: {
          ask: 'Flag a line over 10% AND over $500. Packing: $840 U on $5,700. Temp labor: $1,350 U on $3,000. The others: $0. Which are flagged?',
          replies: ['Packing and temp labor', 'Temp labor only', 'Packing only', 'Carrier and software'],
          right: 0,
          why: 'Packing is 840 ÷ 5,700 = 14.7% and over $500. Temp labor is 45% and over $500. Both pass the rule. Lines with no variance pass nothing.',
        },
      },
      { say: 'Excel helps: a column for variance dollars, one for percent, shading for flagged lines, and a pivot table when the export has hundreds of rows.' },
      { say: 'Before you send anything, check the facts. Ask Priya what happened with temp labor. A variance is a question. Never print a guess as a cause.' },
      { say: 'Ethics: report the numbers as they are. If a manager asks you to hold an unfavorable variance until next month, that is a line you do not cross.' },
      { say: 'Write the comment in three parts: what happened, why if you know it, and what happens next. Keep it short and leave out blame.' },
      {
        lab: {
          title: 'Walking the report',
          at: 1,
          intro: 'Come over to the great ledgers. Tomas has the export open next to Priya’s budget. Let’s build the report together.',
          steps: [
            { do: 'Open the export', see: 'A CSV of about two hundred rows: date, account, vendor, amount. A pivot table in Excel adds them up by account in a few clicks. Tomas checks the total against the ledger.' },
            {
              do: 'Flex the packing line',
              ask: 'Packing is $1.50 an order. At 3,800 orders, what is the flexed budget?',
              replies: ['$5,700', '$6,000', '$5,250'],
              right: 0,
              why: '1.50 × 3,800 = $5,700. The static $6,000 assumed 200 orders that never came.',
            },
            {
              do: 'Read the percent',
              ask: 'Temp labor is $1,350 over a $3,000 budget. What percent over budget is that?',
              replies: ['31%', '45%', '22%'],
              right: 1,
              why: '1,350 ÷ 3,000 = 0.45, or 45%. Divide by the budget, not by the actual.',
            },
            { do: 'Draft the comment', see: 'Tomas types: “Temp labor ran $1,350 (45%) over budget. Cause to confirm with Priya; extra seasonal hires are one possibility. Next step: review March schedules.” He marks the cause unconfirmed.' },
          ],
          record: 'Write one line of your own life you could flex or compare to a plan, and the rule you would use to flag it.',
          after: 'Flex, flag, explain. That is the monthly report, whether the department is shipping or a hospital ward.',
        },
      },
      {
        solve: {
          title: 'Flexed variance',
          prompt: 'A department budgets $2.00 an order for labels. It shipped 5,000 orders instead of the 4,500 budgeted, and label costs were $10,600. What is the variance against the flexed budget, in dollars unfavorable?',
          answer: 600,
          unit: 'dollars unfavorable',
          accept: ['$600'],
          hints: [
            'Flexed budget = 2.00 × 5,000 orders.',
            'Flexed budget is $10,000. Actual is $10,600.',
          ],
          solution: 'Flexed budget = 2.00 × 5,000 = $10,000. Actual = $10,600. Variance = 10,600 − 10,000 = $600 unfavorable. Against the static 4,500-order budget ($9,000) it would wrongly show $1,600.',
          after: '$600 unfavorable, the real gap after volume is removed.',
        },
      },
      {
        solve: {
          title: 'Percent variance',
          prompt: 'Utilities were budgeted at $2,500 and cost $2,850. By what percent of the budget were they over?',
          answer: 14,
          unit: 'percent',
          accept: ['14%'],
          hints: [
            'First the variance in dollars: 2,850 − 2,500.',
            '$350. Divide by the budget, 2,500.',
          ],
          solution: 'Variance = 2,850 − 2,500 = $350. 350 ÷ 2,500 = 0.14, or 14% over budget.',
          after: '14%, comfortably past a 10% flag. A manager would want to know why.',
        },
      },
      { pause: 'Any questions so far? Ask about flexing or about the flagging rule now, because you will use both in your project.' },
      {
        explain: {
          ask: 'Write two plain sentences to a manager explaining a $1,350 temp labor overrun without blaming anyone.',
          look: ['over', 'budget', 'confirm', 'next'],
          model: 'Temp labor was $1,350, or 45%, over budget this month. I am confirming the cause with the team and will share it, along with a plan for next month’s schedule, by Friday.',
        },
      },
      { say: 'Next case: a customer wants a price for a custom job, and you build the quote.' },
    ],
    recap: [
      'Flex the budget to actual volume before reading variances. A favorable line may only reflect fewer units.',
      'Variance = actual − budget; for costs, plus is unfavorable. Percent variance divides by the budget.',
      'Flag lines by a written rule, such as over 10% and over $500, so attention goes where it counts.',
      'Comment in three parts: what happened, why if confirmed, what next. Report numbers honestly and never guess a cause.',
    ],
    words: [
      { term: 'cost center', means: 'a department or unit whose costs are tracked and budgeted' },
      { term: 'general ledger', means: 'the master record of every account and transaction of a business' },
      { term: 'CSV file', means: 'a plain file of rows and commas that spreadsheets can open' },
      { term: 'pivot table', means: 'a spreadsheet tool that sums and groups rows by category in a few clicks' },
      { term: 'materiality', means: 'how large a gap must be to matter to a decision' },
    ],
    homework: {
      deed: 'Build a mini variance report for one month of your own spending',
      how: '1. Choose one month of your spending, or a club’s or household’s. 2. Export your bank or card activity as a CSV if your app allows it, or copy it by hand. Cover account numbers before showing anyone. 3. Group it into 5 to 8 categories with a spreadsheet. 4. Write a budget for each category, as you would have set it in advance. 5. Add columns for variance in dollars and percent, and flag lines over 10% and $25. 6. Write a three-part comment on the biggest flagged line: what, why if you know, what next. 7. Save it.',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'acct102-11',
    title: 'On the job: building a quote for a custom order',
    minutes: 13,
    goals: [
      'Build a quote from a bill of materials, time and the overhead rate',
      'Tell markup from margin and use the right one',
      'Write a quote with scope, price, terms and exclusions',
    ],
    steps: [
      {
        say: 'A customer wants a price before work starts. A quote is cost plus a margin, written down. Today we build one the way Alder’s estimator does.',
        board: {
          title: 'ACCT 102 · On the Job: The Quote',
          lines: [
            'The customer wants a price in writing',
            'Quote = full cost plus a margin',
            'Data: bill of materials, time, overhead rate',
          ],
        },
      },
      { say: 'A restaurant owner asks Alder Woodworks for twelve oak booth benches and wants a price by Friday. The estimator gets to work.' },
      { say: 'First a bill of materials: everything one bench needs, each priced from a supplier’s written quote. No quote, no number.' },
      {
        say: 'One bench’s materials.',
        board: {
          title: 'One bench: bill of materials',
          lines: [
            'Oak, 18 board feet at $6.00     $108',
            'Hardware                          $12',
            'Finish                            $10',
            'Materials per bench              $130',
          ],
        },
      },
      { say: 'Labor next. From the time cards of the last similar job, a bench takes about 6 hours. A shop worker now costs $22 an hour, so $132 a bench.' },
      {
        say: 'Add overhead at the shop’s rate for the new year, $15 per labor hour. Rates are re-estimated each year, the same method as lesson four.',
        board: {
          title: 'One bench, full cost',
          lines: [
            'Materials                        $130',
            'Labor: 6 hrs × $22               $132',
            'Overhead: 6 hrs × $15             $90',
            'Cost: $352 each, $4,224 for twelve',
          ],
        },
      },
      { say: 'Skip overhead and the quote looks cheap, then loses money on every job. Rent, tools and supervision have to be paid by someone.' },
      {
        check: {
          ask: 'A bench costs $352 to build. Alder wants a 25% markup on cost. What price does it quote?',
          replies: ['$440', '$370', '$469', '$352'],
          right: 0,
          why: '25% of 352 is $88, so the price is 352 + 88 = $440. $469 is what you get by dividing by 0.75, which is a 25% margin on price, a different thing.',
        },
      },
      { say: 'Markup is a percent of cost. Margin is a percent of price. A 25% markup is a 20% margin. People mix these up and underprice.' },
      {
        say: 'Same bench, both views.',
        board: {
          title: 'Markup versus margin',
          lines: [
            'Cost $352, price $440, profit $88',
            'Markup = 88 ÷ 352 = 25%',
            'Margin = 88 ÷ 440 = 20%',
            'For a profit, margin is the smaller number',
          ],
        },
      },
      {
        check: {
          ask: 'A job costs $300 and sells for $400. What is the gross margin on price?',
          replies: ['33%', '25%', '30%', '75%'],
          right: 1,
          why: 'Profit is $100. 100 ÷ 400 = 25% margin. The 33% is the markup on cost, 100 ÷ 300. Say which one you mean.',
        },
      },
      { say: 'Now the document. A good quote lists scope, price, deposit, how long the price holds, and what is not included. Vague quotes cause arguments.' },
      {
        say: 'Here is a quote’s skeleton.',
        board: {
          title: 'What a quote says',
          lines: [
            'Scope: 12 oak booth benches, size and finish named',
            'Price: $5,280 for all twelve',
            'Deposit due to start; balance on delivery',
            'Valid for 30 days; changes priced in writing',
            'Not included: installation, sales tax',
          ],
        },
      },
      { say: 'The deposit is the shop’s policy. Check your own state’s rules on contracts and sales tax before you use a form like this.' },
      { say: 'After the job, close the loop. Compare real hours to the quote. If benches took 7 hours, the next quote is wrong. Variances feed the next price.' },
      { say: 'Be honest. Do not pad hours or add charges the customer cannot see. Price the work and a fair profit, and show how you got there.' },
      {
        lab: {
          title: 'Checking the quote before it goes out',
          at: 2,
          intro: 'Come over to the vault door. Tomas keeps the draft quote in the strongbox. Let’s check it line by line before it leaves.',
          steps: [
            { do: 'Check the materials', see: 'The draft shows $130 a bench, matching the supplier’s written quotes. Tomas clips them behind it. “Every number needs a paper behind it.”' },
            {
              do: 'Check the overhead',
              ask: 'The draft leaves out overhead to look cheaper. What happens if Alder wins every job priced this way?',
              replies: [
                'It earns the profit it planned',
                'It covers materials and labor but never repays the shop’s overhead',
                'It makes more money because the price is lower',
              ],
              right: 1,
              why: 'Overhead is real cost: rent, tools, supervision. A price without it can never repay them, however many jobs are won.',
            },
            {
              do: 'Check the markup',
              ask: 'A draft price of $396 on a $352 cost. What is the markup on cost?',
              replies: ['12.5%', '11.1%', '44%'],
              right: 0,
              why: '$396 − $352 = $44, and 44 ÷ 352 = 12.5% markup. The 11.1% is the margin on price, 44 ÷ 396.',
            },
            {
              do: 'Check the terms',
              ask: 'Which line is missing from the draft?',
              replies: ['The color of the logo', 'How long the price holds and what is not included', 'The names of the workers'],
              right: 1,
              why: 'A quote with no validity period and no exclusions invites disputes. Add both before it goes out.',
            },
          ],
          record: 'Write one thing you would put under “not included” on a quote for a job you could do.',
          after: 'A good quote protects the customer and the shop. It is clear because the numbers behind it are.',
        },
      },
      {
        solve: {
          title: 'Quote with a markup',
          prompt: 'Eight bookcases: materials $95 each, 5 labor hours each at $24, overhead applied at $15 per labor hour. Price the job at a 30% markup on cost. What is the total price?',
          answer: 3016,
          unit: 'dollars',
          accept: ['$3,016'],
          hints: [
            'Cost of one bookcase: 95 + 5 × 24 + 5 × 15.',
            'One costs $290, so eight cost $2,320. Multiply by 1.30.',
          ],
          solution: 'Labor = 5 × 24 = $120. Overhead = 5 × 15 = $75. Cost each = 95 + 120 + 75 = $290. Eight cost $2,320. A 30% markup gives 2,320 × 1.30 = $3,016.',
          after: '$3,016, about $377 a bookcase.',
        },
      },
      {
        solve: {
          title: 'Margin, not markup',
          prompt: 'A cabinet costs $400 to build and sells for $500. What is the gross margin, as a percent of price?',
          answer: 20,
          unit: 'percent',
          accept: ['20%'],
          hints: [
            'Profit = price − cost.',
            'Profit is $100. Divide by the price, 500.',
          ],
          solution: 'Profit = 500 − 400 = $100. Margin = 100 ÷ 500 = 20% of price. The markup on cost would be 100 ÷ 400 = 25%.',
          after: '20% margin, 25% markup. Same sale, two different percents.',
        },
      },
      { pause: 'Any questions so far? Markup and margin cause more pricing errors than anything else, so ask now if one is still unclear.' },
      {
        note: {
          prompt: 'Write the scope line of a quote for a job you could really do. Say what is included and what is not.',
          example: 'Ten hours of tutoring in algebra over five weeks, one hour twice a week, at my place or online. Books and exam fees are not included.',
        },
      },
      { say: 'Next case: a manager asks whether to make a part or buy it, and you write the memo.' },
    ],
    recap: [
      'A quote starts from full cost: materials from a bill of materials, labor from time records, overhead at the predetermined rate.',
      'Markup is profit as a percent of cost. Margin is profit as a percent of price. A 25% markup is a 20% margin.',
      'A good quote names scope, price, deposit, how long it holds and what is not included.',
      'After the job, compare actual hours and materials to the quote so the next quote is better.',
    ],
    words: [
      { term: 'bill of materials', means: 'the list of every material one product needs, with quantity and price' },
      { term: 'markup', means: 'profit added to cost, as a percent of cost' },
      { term: 'gross margin', means: 'profit as a percent of the selling price' },
      { term: 'quote', means: 'a written price offered to a customer, with its terms' },
      { term: 'exclusions', means: 'the things a quote says it does not include' },
    ],
    homework: {
      deed: 'Write a one-page quote for a small job you could really do',
      how: '1. Pick a small job within your own skills that is not licensed work: tutoring, a batch of crafts, yard cleanup with your own tools, pet sitting, a poster design. 2. List materials with real prices, estimate your hours and choose an hourly value, and add a small overhead per hour. 3. Choose a markup, then compute the margin it gives. 4. Write the quote: scope, price, deposit if any, how long the price holds, what is not included. 5. Show it to one person and ask if anything is unclear. 6. Keep the quote.',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'acct102-12',
    title: 'On the job: the make-or-buy memo and honest numbers',
    minutes: 13,
    goals: [
      'Prepare a make-or-buy comparison with relevant costs and a flip point',
      'Lay out a one-page decision memo that leads with the recommendation',
      'Handle a request to leave out an unwelcome number honestly',
    ],
    steps: [
      {
        say: 'A manager asks: should we make it or buy it? You answer with a one-page memo. Today you write it, and we meet a hard question about honesty.',
        board: {
          title: 'ACCT 102 · On the Job: The Decision Memo',
          lines: [
            'The manager asks: make it or buy it?',
            'Show relevant costs, risks and the flip point',
            'Lead with the recommendation; be honest with numbers',
          ],
        },
      },
      { say: 'Lantern bakes 3,000 muffins a month. A bakery across town offers to deliver them at $1.50 each. Maya, the owner, asks you for a recommendation.' },
      {
        say: 'First gather what making a muffin really takes.',
        board: {
          title: 'Making a muffin at Lantern',
          lines: [
            'Ingredients                       $0.70',
            'Baker’s hours, cut if we buy      $0.50',
            'Oven electricity                  $0.05',
            'Oven lease $300 a month, locked in all year',
          ],
        },
      },
      { say: 'Relevant costs: 0.70 + 0.50 + 0.05 = $1.25 a muffin. The $300 lease continues either way, so it stays out of the comparison.' },
      {
        say: 'Now the comparison, over a month.',
        board: {
          title: 'The comparison, per month',
          lines: [
            'Make: 3,000 × $1.25 = $3,750',
            'Buy:  3,000 × $1.50 = $4,500',
            'Making is $750 a month cheaper',
            'The $300 lease is the same in both',
          ],
        },
      },
      {
        check: {
          ask: 'Suppose the lease could be ended at no penalty if Lantern buys. How does that change the comparison?',
          replies: [
            'It does not; leases are never relevant',
            'The $300 becomes avoidable, so making costs $4,050 against $4,500',
            'Buying now costs $300 less, so $4,200',
            'It makes the baker’s hours irrelevant',
          ],
          right: 1,
          why: 'An avoidable cost is relevant. Making then costs 3,750 + 300 = $4,050, still under $4,500. Do not subtract the lease from the buy side, which has no oven.',
        },
      },
      { say: 'Good memos also show the flip point: how far must something move before the answer changes? That tells Maya how safe the advice is.' },
      {
        say: 'Two flip points for Lantern.',
        board: {
          title: 'The flip points',
          lines: [
            'Supplier price that ties: $1.25 a muffin',
            'Making costs $1.50 if ingredients reach $0.95',
            'Below $1.25, buying wins on cost',
            'Today making wins by $0.25 a muffin',
          ],
        },
      },
      { say: 'Numbers are not the whole memo. Will the bakery deliver every morning? Is the muffin as good? What if they raise the price next year? List the risks.' },
      { say: 'Now ethics. Maya says, “I would rather not bake. Can you leave the savings out?” Your job is to give her full numbers and let her weigh her wish.' },
      {
        check: {
          ask: 'The owner would rather buy and asks you to leave the $750 saving out of the memo. What do you do?',
          replies: [
            'Leave it out; she is the boss',
            'Shrink the saving so the choice is easier',
            'Refuse to write any memo',
            'Include the full saving and note her preference as a separate factor',
          ],
          right: 3,
          why: 'Honest numbers are the job. She may still choose to buy, but with the full cost in front of her. Hiding or shrinking a figure misleads the decision.',
        },
      },
      { say: 'Management accountants follow a written code, the IMA’s Statement of Ethical Professional Practice. The IMA is a body for management accountants.' },
      { say: 'Keep the memo to one page: recommendation first, then numbers, assumptions, risks and what you need. A busy owner reads the top and acts.' },
      {
        say: 'Here is the layout.',
        board: {
          title: 'One-page memo layout',
          lines: [
            'To, from, date, subject',
            'Recommendation in one sentence',
            'The numbers: relevant costs, saving, flip point',
            'Assumptions and risks',
            'What I need from you, and by when',
          ],
        },
      },
      { say: 'Say “make” or “buy” in the first line. Do not bury it in paragraph four. And date the memo: if prices change, rerun it.' },
      {
        code: {
          title: 'Memo to Maya',
          kind: 'write',
          prompt: 'Write a short memo to Maya, 5 to 8 sentences. Open with your recommendation to make the muffins, give the $750 monthly saving, name the $1.25 flip price and name one risk.',
          starter: 'Maya, the numbers are close. Buying might work. We should talk.',
          tests: [
            { name: 'Between 70 and 170 words', words: [70, 170] },
            { name: '5 to 8 sentences', sentences: [5, 8] },
            { name: 'Recommends making them', uses: '\\bmak(e|ing)\\b' },
            { name: 'States the $750 saving', uses: '750' },
            { name: 'Names the $1.25 flip price', uses: '1\\.25' },
            { name: 'Names a risk', uses: 'risk' },
          ],
          hints: [
            'Open with “my recommendation is to keep making the muffins,” then give the saving.',
            'Say why the lease is left out, name the $1.25 flip price, and name a risk such as ingredient prices.',
          ],
          solution: 'Maya, my recommendation is to keep making the muffins. Relevant costs to make are $1.25 a muffin, which is ingredients, the baker’s hours and oven electricity. The bakery would charge $1.50, so making saves $750 a month on 3,000 muffins. The oven lease of $300 continues either way, so I left it out of the comparison. Buying would only win if the bakery’s price fell below $1.25 a muffin. The main risk is that ingredient prices rise, and making would tie at about $0.95 for ingredients. You may still prefer buying for the time it saves you, and that is a fair choice with these numbers in view. Please tell me by Friday if you want me to ask the bakery for a better price.',
          review: 'The recommendation comes first and is right, the saving and flip price are correct, the lease is explained, one risk is named, and her preference is respected without hiding any number.',
          after: 'Clear, honest and short. A manager can act on that memo in two minutes.',
        },
      },
      {
        solve: {
          title: 'The monthly saving',
          prompt: 'A shop makes 2,000 pastries a month at a relevant cost of $1.10 each. A supplier offers them at $1.45. How many dollars a month cheaper is making?',
          answer: 700,
          unit: 'dollars a month',
          accept: ['$700'],
          hints: [
            'Difference per pastry = 1.45 − 1.10.',
            '$0.35 a pastry, times 2,000.',
          ],
          solution: '(1.45 − 1.10) × 2,000 = 0.35 × 2,000 = $700 a month cheaper to make.',
          after: '$700 a month, or $8,400 a year, subject to quality and supply.',
        },
      },
      {
        solve: {
          title: 'The flip price',
          prompt: 'Relevant costs are $0.60 ingredients, $0.40 labor that goes away if bought and $0.10 power. A $200 monthly oven rent for 2,000 pastries could also be ended if bought. At what supplier price per pastry would buying and making cost the same?',
          answer: 1.2,
          unit: 'dollars per pastry',
          accept: ['$1.20', '1.20'],
          hints: [
            'Add the three per-pastry costs, then the rent per pastry: 200 ÷ 2,000.',
            '0.60 + 0.40 + 0.10 = $1.10, plus $0.10 of avoidable rent.',
          ],
          solution: 'Per-pastry relevant cost = 0.60 + 0.40 + 0.10 = $1.10. Avoidable rent = 200 ÷ 2,000 = $0.10 each. Total = $1.20. At a supplier price of $1.20 the two choices tie.',
          after: '$1.20 is the flip price. Any quote below that and buying wins on cost.',
        },
      },
      { pause: 'Any questions so far? The idea of an avoidable fixed cost and the honest-numbers question are worth settling now.' },
      {
        explain: {
          ask: 'Explain to a busy owner why the oven lease was left out of the make-or-buy comparison, and when it would count.',
          look: ['continue', 'either way', 'avoid', 'relevant'],
          model: 'The lease is paid whether we make or buy, so it does not change between the choices and is not relevant. If we could end it by buying, it would be avoidable, and then it would count against making.',
        },
      },
      { say: 'That ends the on-the-job cases. In unit four you carry one real project from plan to finished piece.' },
    ],
    recap: [
      'A make-or-buy memo compares relevant costs only, shows the flip point and lists the risks and non-cost factors.',
      'Lead with the recommendation in one sentence; then the numbers, assumptions, risks and what you need from the reader.',
      'Honest numbers are the job. A reader’s preference is a factor to note, never a reason to hide or shrink a figure.',
      'Accountants follow written codes of ethics, such as the IMA’s Statement of Ethical Professional Practice.',
    ],
    words: [
      { term: 'avoidable cost', means: 'a cost that would go away if you chose a different option' },
      { term: 'flip point', means: 'the value at which a decision changes from one option to the other' },
      { term: 'sensitivity', means: 'how much an answer changes when an input changes' },
      { term: 'decision memo', means: 'a short written recommendation with the numbers and risks behind it' },
      { term: 'professional ethics', means: 'the rules of honest and fair conduct a profession expects of its members' },
    ],
    homework: {
      deed: 'Write a one-page make-or-buy memo for a real choice in your own life',
      how: '1. Choose a real choice: cooking lunch or buying it, brewing coffee or buying it, doing laundry at home or at a laundromat, making a gift or buying one. 2. List only the costs that change between the two options, and include your time at a value you choose. 3. Compute the cost of each and the difference, and find the flip point. 4. Write a one-page memo to yourself: recommendation first, numbers, assumptions, risks and non-cost factors. 5. Date it and keep it.',
    },
  },
  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'acct102-13',
    title: 'Your project: choosing the activity and the question',
    minutes: 12,
    goals: [
      'Choose a small real activity and write the question your model will answer',
      'List its costs, sort each as fixed or variable and note where each number comes from',
      'Mark which numbers are firm and which are guesses to test',
    ],
    steps: [
      {
        say: 'For four lessons you build one thing and keep it: a cost model of a small real activity, with break-even, a budget and a one-page recommendation.',
        board: {
          title: 'ACCT 102 · Your Project: Plan It',
          lines: [
            'One project, four lessons, yours to keep',
            'A cost and break-even model of something real',
            'Today: choose it, list the costs, name the question',
          ],
        },
      },
      { say: 'Pick an activity small enough to price this week: a club fundraiser, a bake sale, tutoring, reselling, a campus event or a side business.' },
      { say: 'Two rules. It needs a price you could really charge, and costs you can look up. Real prices beat guesses: check a store, a quote or a fee page.' },
      {
        say: 'Next, the question. A model with no question is a spreadsheet looking for a job.',
        board: {
          title: 'A good project question',
          lines: [
            'Weak: “Will it make money?”',
            'Better: “How many must I sell to break even?”',
            'Better: “What price gives $200 at 40 sales?”',
            'Name the decision the model will help you make',
          ],
        },
      },
      { say: 'Priya’s club will sell printed T-shirts at a spring fair. Her question: how many shirts, and at what price, to raise $200? That is our example.' },
      {
        say: 'Here is her first list, from a printer’s quote and the fair’s website.',
        board: {
          title: 'Priya’s first list',
          lines: [
            'Shirt and printing: $7.00 each',
            'Screen setup for the design: $60',
            'Fair table fee: $40',
            'Price she hopes to charge: $15',
          ],
        },
      },
      { say: 'Sort each line, as in lesson one. Shirt and printing grow with every shirt, so they are variable. Setup and the table fee do not, so they are fixed.' },
      {
        check: {
          ask: 'Which cost on Priya’s list is fixed?',
          replies: ['The $7.00 for each shirt', 'The $60 screen setup', 'The $15 price', 'Her $200 goal'],
          right: 1,
          why: 'The setup is paid once, however many shirts she sells. The $7.00 grows with each shirt. The price and the goal are not costs at all.',
        },
      },
      { say: 'Now give each number a source: a printer’s quote, a fee page, last year’s receipt. A number with no source is a guess. Guesses are fine if you say so.' },
      {
        say: 'Priya writes down where each number came from and how sure she is.',
        board: {
          title: 'Sources and how sure',
          lines: [
            '$7.00 a shirt   printer quote       firm',
            '$60 setup       printer quote       firm',
            '$40 table       fair website        firm',
            '$15 price       my own guess        TEST IT',
          ],
        },
      },
      { say: 'The price is her biggest guess, so she plans to ask ten classmates what they would pay. Label your shaky numbers and plan how to test each.' },
      {
        check: {
          ask: 'Priya chose $15 herself. How should her plan treat it?',
          replies: ['As a fixed cost', 'As a fact, since she chose it', 'As an assumption to test with real people', 'As a variable cost'],
          right: 2,
          why: 'A price is only right if people will pay it, and that is not known yet. Mark it an assumption and test it before spending money on shirts.',
        },
      },
      { say: 'Plan your four sittings: today you plan. Next you build the workbook. Then you check and improve it. Last you finish it and show it.' },
      { say: 'Keep the scope small. A model of one product with ten costs, done well, beats a model of a whole business, done badly.' },
      {
        solve: {
          title: 'The first break-even',
          prompt: 'Priya’s plan: price $15, variable cost $7 a shirt, fixed costs $100 (setup $60 plus table $40). How many shirts to break even? Round up.',
          answer: 13,
          unit: 'shirts',
          hints: [
            'CM per shirt = 15 − 7.',
            'CM is $8. 100 ÷ 8 = 12.5, so round up.',
          ],
          solution: 'CM = 15 − 7 = $8. Break-even = 100 ÷ 8 = 12.5 shirts. She cannot sell half a shirt, and 12 would fall short, so 13.',
          after: '13 shirts, a first answer from a plan on one page.',
        },
      },
      {
        solve: {
          title: 'If the price must be lower',
          prompt: 'Classmates say they would pay at most $12. At $12, with the same $7 variable cost and $100 fixed costs, how many shirts to break even?',
          answer: 20,
          unit: 'shirts',
          hints: [
            'CM at $12 is 12 − 7.',
            'CM is $5. Divide 100 by 5.',
          ],
          solution: 'CM = 12 − 7 = $5. Break-even = 100 ÷ 5 = 20 shirts. A $3 drop in price raised break-even from 13 to 20.',
          after: '20 shirts. That is why the price is the number to test first.',
        },
      },
      { pause: 'Any questions so far? Choosing the activity is the hardest part, so ask now if you are unsure your idea is the right size.' },
      {
        note: {
          prompt: 'Write your project question in one sentence, and the decision it will help you make.',
          example: 'How many cookies must I sell at the dorm fair, at $2 each, to cover my costs and earn $60? The decision: whether it is worth doing.',
        },
      },
      { say: 'Do the homework carefully. The next three lessons run on the plan you write today.' },
    ],
    recap: [
      'Choose a small real activity with a price you could charge and costs you can look up.',
      'Write the question and the decision it will help you make before building anything.',
      'Sort every cost as fixed or variable and write down the source of each number.',
      'Mark guesses as assumptions and plan how to test each one, starting with price.',
    ],
    words: [
      { term: 'project question', means: 'the one question a model is built to answer, tied to a decision' },
      { term: 'source', means: 'where a number came from, such as a quote, a receipt or a fee page' },
      { term: 'firm number', means: 'a figure backed by a quote, receipt or posted price' },
      { term: 'scope', means: 'what a project includes and what it leaves out' },
    ],
    homework: {
      deed: 'Write your project plan: activity, question, costs with sources',
      how: '1. Pick a small activity you could really run in the next month. 2. Write your project question and the decision it helps you make. 3. List every cost you can think of, 6 to 12 of them, and mark each fixed or variable. 4. Beside each, write where the number comes from (a quote, a store price, a fee page) and mark guesses. 5. Choose your price and say why. 6. Pick the two assumptions you will test first. 7. Save it as one page named Project Plan.',
      link: 'https://www.sba.gov/business-guide/plan-your-business',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'acct102-14',
    title: 'Your project: building the model in a spreadsheet',
    minutes: 13,
    goals: [
      'Lay out a workbook with inputs, a model and scenarios',
      'Write formulas that find CM, break-even and units for a profit goal',
      'Check a formula by hand and protect the file',
    ],
    steps: [
      {
        say: 'Today you turn the plan into a working workbook. Open a blank sheet in Excel or Google Sheets. Both do the job, and Sheets is free with an account.',
        board: {
          title: 'ACCT 102 · Your Project: Build It',
          lines: [
            'Tab 1 Inputs · Tab 2 Model · Tab 3 Scenarios',
            'Every typed number lives in one labeled cell',
            'Formulas point at cells, never at typed numbers',
          ],
        },
      },
      {
        say: 'Priya builds Tab 1 first. Typed numbers only, each with a label and a unit.',
        board: {
          title: 'Tab 1: Inputs',
          lines: [
            'Price per shirt, dollars          15.00',
            'Variable cost per shirt, dollars   7.00',
            'Screen setup, dollars               60',
            'Table fee, dollars                  40',
            'Signs and bags, dollars             20',
          ],
        },
      },
      { say: 'Signs and bags were not in her plan. She found them on her shopping list as she typed. Building the sheet is how you find a missed cost.' },
      { say: 'Fixed costs total 60 + 40 + 20 = $120. Add a cell for the total with a SUM formula. Label every cell with its unit, dollars or shirts.' },
      {
        say: 'Tab 2 holds the formulas that answer her question.',
        board: {
          title: 'Tab 2: Model formulas',
          lines: [
            'CM per shirt         = Price − Variable cost',
            'Break-even shirts    = ROUNDUP(Fixed ÷ CM, 0)',
            'Break-even dollars   = Break-even shirts × Price',
            'Shirts for a goal    = ROUNDUP((Fixed + Goal) ÷ CM, 0)',
          ],
        },
      },
      { say: 'With $15, $7 and $120 fixed, CM is $8. Break-even is 120 ÷ 8 = 15 shirts, or $225. A $200 goal needs (120 + 200) ÷ 8 = 40 shirts.' },
      {
        check: {
          ask: 'Which formula finds the shirts needed to earn a profit goal?',
          replies: ['=Fixed/CM', '=(Fixed+Goal)/CM, rounded up', '=Goal/Price', '=Fixed*CM'],
          right: 1,
          why: 'The goal is added to the fixed costs, then divided by CM. =Fixed/CM gives break-even only, and =Goal/Price ignores every cost.',
        },
      },
      { say: 'Tab 3 shows three scenarios: a slow day, the expected day and a strong day. Same formulas, different shirt counts.' },
      {
        say: 'Priya’s scenarios.',
        board: {
          title: 'Tab 3: Scenarios',
          lines: [
            'Scenario    Shirts    Profit',
            'Slow           25       $80',
            'Expected       40      $200',
            'Strong         60      $360',
          ],
        },
      },
      { say: 'Check one by hand. Slow: 25 × 8 = 200, less 120 fixed is $80. If the sheet agrees, good. If it does not, one of the two is wrong, so find which.' },
      { say: 'Make it readable. Shade the input cells yellow, name the tabs, and add a notes cell that says where each number came from.' },
      {
        check: {
          ask: 'The price falls to $14, costs unchanged. In a well-built sheet, what must you change?',
          replies: ['The price input cell only', 'Every formula that mentions price', 'Only the profit cells', 'Nothing at all'],
          right: 0,
          why: 'Formulas point at the price cell, so one edit flows everywhere. If you had to hunt through formulas, a number was typed in where it did not belong.',
        },
      },
      { say: 'Save a copy before every big change, named with the date. A saved copy turns a disaster into a ten-second undo.' },
      { say: 'Privacy: share a view-only link, and leave out account numbers or anyone else’s details. Your model should show the logic, not your private life.' },
      {
        lab: {
          title: 'Building the sheet',
          at: 0,
          intro: 'Come over to the demonstration table. Tomas has a laptop open to a blank sheet. Let’s build Priya’s model one cell at a time.',
          steps: [
            { do: 'Type the inputs', see: 'Tomas types each input in its own cell and shades it yellow. “Yellow means typed. Everything else is a formula.”' },
            {
              do: 'Add the fixed total',
              ask: 'Which formula totals setup in B4, table fee in B5 and signs in B6?',
              replies: ['=B4+B5+B6', '=B4*B5*B6', '=B4-B5-B6'],
              right: 0,
              why: 'Fixed costs add up. =SUM(B4:B6) does the same. Multiplying them would give a meaningless number.',
            },
            {
              do: 'Enter break-even',
              ask: 'CM is 8 and fixed costs are 120. What should the break-even cell show?',
              replies: ['15', '960', '12'],
              right: 0,
              why: '120 ÷ 8 = 15 shirts exactly. =ROUNDUP(B7/B8,0) shows 15.',
            },
            {
              do: 'Change the price to $14',
              ask: 'CM becomes $7. What does the break-even cell show after rounding up?',
              replies: ['17', '18', '15'],
              right: 1,
              why: '120 ÷ 7 = 17.14, and you cannot sell part of a shirt, so round up to 18. The sheet moved by itself because the price was an input.',
            },
          ],
          record: 'Describe how you will lay out your own workbook: the tabs and what goes on each.',
          after: 'Inputs, model, scenarios. That layout works for a taco truck and for a hospital budget.',
        },
      },
      {
        solve: {
          title: 'A what-if on cost',
          prompt: 'Priya’s sheet shows fixed costs $120. Price is $14 and variable cost is $7.50. How many shirts to break even, rounding up?',
          answer: 19,
          unit: 'shirts',
          hints: [
            'CM = 14 − 7.50.',
            'CM is $6.50. 120 ÷ 6.50 = 18.46, so round up.',
          ],
          solution: 'CM = 14 − 7.50 = $6.50. 120 ÷ 6.50 = 18.46. Eighteen would fall short, so 19 shirts.',
          after: '19 shirts. Higher cost and lower price both push break-even up.',
        },
      },
      {
        solve: {
          title: 'Shirts for the goal',
          prompt: 'At $15 a shirt and $7 variable cost with $120 fixed, how many shirts earn a $200 profit?',
          answer: 40,
          unit: 'shirts',
          hints: [
            'Add the goal to the fixed costs: 120 + 200.',
            '$320 divided by the $8 CM.',
          ],
          solution: 'CM = $8. Shirts = (120 + 200) ÷ 8 = 320 ÷ 8 = 40.',
          after: '40 shirts, the number on Priya’s Expected row.',
        },
      },
      { pause: 'Any questions so far? Ask about the layout or a formula now, because next time you test everything you built.' },
      {
        note: {
          prompt: 'Describe how your workbook is laid out and one check you will make by hand.',
          example: 'Inputs on tab one, formulas on tab two, three scenarios on tab three. I will check the slow scenario with a pencil and see that it matches.',
        },
      },
      { say: 'Next time you try to break what you built, because finding the error first is how professionals protect themselves.' },
    ],
    recap: [
      'Lay out a workbook as Inputs, Model and Scenarios. Every typed number sits in one labeled cell with a unit.',
      'Formulas: CM = price − variable cost; break-even = ROUNDUP(fixed ÷ CM); units for a goal = ROUNDUP((fixed + goal) ÷ CM).',
      'Check one scenario by hand. If the sheet and the pencil disagree, one of them is wrong.',
      'Save dated copies, share view-only and keep private details out of a shared sheet.',
    ],
    words: [
      { term: 'workbook', means: 'a spreadsheet file made of several tabs, or sheets' },
      { term: 'formula', means: 'a cell entry that calculates from other cells, starting with an equals sign' },
      { term: 'scenario table', means: 'a table of results for several sets of inputs, such as slow, expected and strong' },
      { term: 'view-only link', means: 'a shared link that lets others read a file but not change it' },
    ],
    homework: {
      deed: 'Build your project workbook: inputs, model and three scenarios',
      how: '1. Open Google Sheets or Excel and make a file named with your project and the date. 2. On tab one, type your inputs from your plan, one per labeled cell with its unit, shaded. 3. On tab two, add formulas for fixed total, CM, break-even units and dollars, and units for a profit goal. 4. On tab three, build a slow, expected and strong scenario. 5. Check one scenario with a pencil. 6. Write down any cost you missed while building. 7. Save a dated copy.',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'acct102-15',
    title: 'Your project: testing and improving the model',
    minutes: 13,
    goals: [
      'Test a model by hand, by reason, by sensitivity and against real data',
      'Compare actual results to a plan flexed to real volume',
      'Improve the model and get one other person to review it',
    ],
    steps: [
      {
        say: 'A model you have not tested is a guess in nice clothes. Today you try to break yours, because finding the error first beats having your boss find it.',
        board: {
          title: 'ACCT 102 · Your Project: Check It',
          lines: [
            'Four tests: by hand, by reason, sensitivity, real data',
            'Then improve the weak spots',
            'Ask one person to review it',
          ],
        },
      },
      {
        say: 'Test one is by hand: get the answer a second way. For break-even dollars you can use the CM ratio.',
        board: {
          title: 'Test 1: by hand',
          lines: [
            'Dollars = fixed ÷ CM ratio',
            'CM ratio = 8 ÷ 15 = 0.5333',
            '120 ÷ 0.5333 = $225',
            '15 shirts × $15 = $225  ✓',
          ],
        },
      },
      { say: 'Common sheet errors: a typed number inside a formula, a cost counted twice, monthly mixed with yearly, and a formula that points at the wrong row.' },
      {
        check: {
          ask: 'Break-even by units says 15 shirts at $15. The CM-ratio route says $225. What does that tell you?',
          replies: ['The two routes agree, since 15 × 15 = 225', 'The sheet has an error', 'Dollars and units never agree', 'The price is wrong'],
          right: 0,
          why: '15 shirts at $15 is $225, exactly the second route’s answer. Two different routes giving the same number is good evidence the sheet is right.',
        },
      },
      { say: 'Test two is by reason. Can Priya really sell 15 shirts at a fair? 40? Ask someone who has run a table there. Numbers must pass the smell test.' },
      {
        say: 'Test three is sensitivity: change one input at a time and watch break-even.',
        board: {
          title: 'Test 3: sensitivity',
          lines: [
            'Variable cost up 10% ($7.70): 120 ÷ 7.30 → 17 shirts',
            'Price down to $14: 120 ÷ 7 → 18 shirts',
            'Fixed up $30: 150 ÷ 8 → 19 shirts',
            'Which input hurts most? Watch that one.',
          ],
        },
      },
      { say: 'Sensitivity tells you where to spend your attention. If price is the shaky number, get more evidence on price before you spend a dollar on shirts.' },
      {
        check: {
          ask: 'Priya’s fixed costs rise by $30 to $150. CM stays $8. What is break-even, rounded up?',
          replies: ['15 shirts', '17 shirts', '19 shirts', '21 shirts'],
          right: 2,
          why: '150 ÷ 8 = 18.75, and rounding up gives 19 shirts. Adding $30 of fixed cost needs about four more shirts to cover it.',
        },
      },
      { say: 'Test four is real data. Priya sells 38 shirts. Variable cost came to $7.40 a shirt and fixed costs to $130 after extra bags. Compare to plan.' },
      {
        say: 'Flex the plan to 38 shirts first, then compare, exactly as in lesson three.',
        board: {
          title: 'Plan at 38 shirts versus actual',
          lines: [
            'Plan: 38 × 8 − 120 = $184 profit',
            'Actual revenue: 38 × 15 = $570',
            'Actual variable: 38 × 7.40 = $281.20',
            'Actual fixed: $130 → profit $158.80',
            'Variance: $25.20 unfavorable',
          ],
        },
      },
      { say: 'Split the gap. Shirts cost 40 cents more each: 38 × 0.40 = $15.20. Fixed ran $10 over. Together $25.20. That is lesson-three thinking.' },
      {
        check: {
          ask: 'Priya’s actual profit was $158.80 against a flexed plan of $184. How should she label the variance?',
          replies: ['$25.20 unfavorable', '$25.20 favorable', '$342 favorable', 'No variance, since she made a profit'],
          right: 0,
          why: 'Profit came in $25.20 below the plan, so the variance is unfavorable. Making a profit does not cancel the gap against what was planned.',
        },
      },
      { say: 'Then improve. Put the real $7.40 and $130 into the inputs, rerun, and write down what you learned. A good model gets better each time.' },
      { say: 'Ask one person to review it: a friend, a teacher, someone who works with money. Give them the sheet and one question. Fix what they find.' },
      { say: 'Keep the original and the improved version. The change between them is a good story for an interview.' },
      {
        lab: {
          title: 'Trying to break the model',
          at: 2,
          intro: 'Come over to the vault door. Beatrix keeps the workbook in a strongbox for review, and she will try to break it. Let’s see what she finds.',
          steps: [
            { do: 'Look for typed numbers', see: 'Beatrix finds a 15 typed inside the profit formula. “If the price changes, this cell will not follow.” She replaces it with a reference to the price cell.' },
            {
              do: 'Test an extreme',
              ask: 'She sets variable cost equal to the $15 price. What should the break-even cell say?',
              replies: ['An error or a warning, since CM is zero', 'Zero shirts', '15 shirts'],
              right: 0,
              why: 'CM is $0, so dividing by it gives an error. A good sheet warns instead of showing nonsense. Finding that is a useful catch.',
            },
            {
              do: 'Check the periods',
              ask: 'Someone copies the one-time $40 table fee into three weekly columns. What goes wrong?',
              replies: ['Nothing; a dollar is a dollar', 'A one-time cost is counted three times, inflating the total', 'The fee should be variable'],
              right: 1,
              why: 'A one-time cost counted each week overstates fixed costs. Match every cost to the period it belongs to.',
            },
            { do: 'Read her report', see: 'Her list: one typed number, one missing warning, one period mix-up. All three are fixed in minutes. Tomas: “Found early, they cost almost nothing.”' },
          ],
          record: 'Write the one test you will run first on your own model, and why.',
          after: 'Break it on purpose, in private, and nobody else ever sees the break.',
        },
      },
      {
        solve: {
          title: 'Sensitivity on variable cost',
          prompt: 'Priya’s variable cost rises 10%, from $7.00 to $7.70. Price is $15 and fixed costs are $120. How many shirts to break even, rounding up?',
          answer: 17,
          unit: 'shirts',
          hints: [
            'New CM = 15 − 7.70.',
            'CM is $7.30. 120 ÷ 7.30 = 16.44, so round up.',
          ],
          solution: 'CM = 15 − 7.70 = $7.30. 120 ÷ 7.30 = 16.44. Sixteen would fall short, so 17 shirts, two more than before.',
          after: '17 shirts. A 10% cost rise adds two shirts, so watch that input.',
        },
      },
      {
        solve: {
          title: 'Variance against the plan',
          prompt: 'Planned profit at 38 shirts was $184. Actual revenue was $570, variable costs $281.20 and fixed costs $130. By how many dollars did actual profit fall short of the plan?',
          answer: 25.2,
          tolerance: 0.01,
          unit: 'dollars',
          accept: ['$25.20', '25.20'],
          hints: [
            'Actual profit = revenue − variable − fixed.',
            '570 − 281.20 − 130 = 158.80. Compare to 184.',
          ],
          solution: 'Actual profit = 570 − 281.20 − 130 = $158.80. Shortfall = 184 − 158.80 = $25.20 unfavorable.',
          after: '$25.20 short: $15.20 from per-shirt cost, $10 from fixed costs.',
        },
      },
      { pause: 'Any questions so far? The idea of flexing the plan to actual volume is worth settling before you use it on your own numbers.' },
      {
        explain: {
          ask: 'Explain the four tests of a model and what each one catches.',
          look: ['hand', 'reason', 'sensitivity', 'real'],
          model: 'A hand check gets the same answer a second way and catches formula errors. A reason check asks if the numbers are believable. Sensitivity shows which input matters most. Real data compared to the plan, flexed to actual volume, shows where the model was wrong.',
        },
      },
      { say: 'Next time you finish the project and learn to show it to an employer, a client or a friend.' },
    ],
    recap: [
      'Test a model four ways: by hand (a second route), by reason (is it believable), sensitivity (change one input) and against real data.',
      'Compare real results to a plan flexed to the actual volume, then split the gap into per-unit and fixed parts.',
      'Common errors: typed numbers in formulas, double-counted costs, mixed periods and wrong cell references.',
      'Update the inputs with what you learned, keep both versions and ask someone to review your work.',
    ],
    words: [
      { term: 'sensitivity analysis', means: 'changing one input at a time to see how much the answer moves' },
      { term: 'reasonableness check', means: 'asking whether a result is believable in the real world' },
      { term: 'peer review', means: 'having another person look over your work for errors' },
      { term: 'version', means: 'a saved copy of a file at one point in its improvement' },
    ],
    homework: {
      deed: 'Test your project model four ways and write down what you fixed',
      how: '1. Check break-even a second way, such as by dollars with the CM ratio. 2. Ask one person who knows the activity if your volume and price are believable. 3. Change price, variable cost and fixed costs one at a time and record the break-even each time. 4. If you can run the activity even in a small way, record real results and compute the variance against a plan flexed to real volume. If not, make up a realistic set of results and say so. 5. Ask one person to review your sheet with one question. 6. Save the old and the new versions with a short note on what changed.',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'acct102-16',
    title: 'Your project: showing your work and what comes next',
    minutes: 13,
    goals: [
      'Write a one-page summary a reader can use in two minutes',
      'Turn the project into an honest résumé line and a short interview answer',
      'Name the next steps for learning more management accounting',
    ],
    steps: [
      {
        say: 'Today you finish. A model in a folder helps no one. A one-page summary and a clear sentence about it help you for years.',
        board: {
          title: 'ACCT 102 · Your Project: Show It',
          lines: [
            'Make a one-page summary',
            'Turn the work into a résumé line',
            'Tell it as a short story in an interview',
          ],
        },
      },
      {
        say: 'The summary goes on one page. A reader should know the question and the answer in the first ten seconds.',
        board: {
          title: 'The one-page summary',
          lines: [
            'The question, in one sentence',
            'The answer: break-even, target, margin of safety',
            'The assumptions that matter most',
            'What happened, or what you would do next',
          ],
        },
      },
      { say: 'Priya’s summary opens: to raise $200, sell 40 shirts at $15; break-even is 15. The big assumption is price, tested with ten classmates.' },
      { say: 'Add one small table if it helps: profit at 25, 40 and 60 shirts. Never add a chart that needs a paragraph to explain itself.' },
      { say: 'Before sharing, strip private details. Export to PDF so the formatting holds, and keep the live sheet for yourself.' },
      {
        check: {
          ask: 'What belongs at the very top of a one-page summary?',
          replies: ['The question and the answer', 'A list of every cost', 'Your name in large type', 'The spreadsheet’s formulas'],
          right: 0,
          why: 'A busy reader may read only the top. Put the question and the answer there, and let the details support them below.',
        },
      },
      { say: 'Now the résumé. A good line starts with a strong verb, says what you built and with what tool, and ends with numbers. One or two lines is plenty.' },
      {
        say: 'Compare a weak line to a better one.',
        board: {
          title: 'A résumé line',
          lines: [
            'Weak: “Did a spreadsheet for a club.”',
            'Better: “Built a break-even model in Google Sheets',
            'for a club shirt sale; found 15 shirts to break even',
            'and 40 to raise $200.”',
          ],
        },
      },
      { say: 'Claim only what you did. Say “club fundraiser,” not “company.” Honest and specific is stronger than grand and vague, and interviewers can tell.' },
      { say: 'In an interview, tell it as a short story: situation, task, action, result. Under a minute. Practice it out loud until it sounds like you.' },
      {
        say: 'Priya’s sixty-second answer.',
        board: {
          title: 'A 60-second answer',
          lines: [
            'Situation: our club wanted $200 from a shirt sale',
            'Task: find how many to sell, and at what price',
            'Action: built a model, tested price, checked by hand',
            'Result: sold 38, profit $158.80, learned costs creep',
          ],
        },
      },
      { say: 'Be ready for “what would you change?” Priya says she would count bags and signs from the start and test the price with more people.' },
      {
        check: {
          ask: 'Which résumé line is strongest and honest?',
          replies: [
            'Handled finances for a club',
            'Expert in managerial accounting',
            'Built a break-even model for a club shirt sale; set a 40-shirt goal for $200',
            'Responsible for the club’s profit',
          ],
          right: 2,
          why: 'It starts with a verb, names what was built, and includes real numbers. “Expert” overclaims, and the other two say nothing a reader can check.',
        },
      },
      { say: 'What next? ACCT 201 and 202 go deeper into reporting, and ACCT 302 teaches auditing. Keep practicing in a spreadsheet; it pays in many jobs.' },
      { say: 'Many management accountants go on to earn the Certified Management Accountant credential from the IMA. Check its site for current requirements.' },
      {
        code: {
          title: 'Your résumé line',
          kind: 'write',
          prompt: 'Write one résumé line (one or two sentences) about a model like this. Start with a verb, name the tool and include at least two real numbers.',
          starter: 'Did a spreadsheet for a club.',
          tests: [
            { name: 'Between 15 and 45 words', words: [15, 45] },
            { name: 'One or two sentences', sentences: [1, 2] },
            { name: 'Starts with Built, Created, Designed, Developed or Modeled', uses: '^(Built|Created|Designed|Developed|Modeled)\\b' },
            { name: 'Names the tool: Sheets, Excel or spreadsheet', uses: 'Sheets|Excel|spreadsheet' },
            { name: 'Includes at least two numbers', count: '\\d+', min: 2 },
          ],
          hints: [
            'Start with a verb like Built, then name the model and the tool.',
            'End with the result in numbers, such as how many shirts break even and the goal.',
          ],
          solution: 'Built a break-even model in Google Sheets for a club T-shirt sale, finding that 15 shirts covered costs and 40 shirts raised the $200 goal.',
          review: 'A strong verb, the tool named, honest scope (a club sale), and numbers that a reader can check against the project.',
          after: 'That one line can open a conversation in any interview about numbers.',
        },
      },
      {
        solve: {
          title: 'A break-even price',
          prompt: 'Priya expects to sell only 20 shirts, with variable cost $7 each and fixed costs $120. What price per shirt makes her break even?',
          answer: 13,
          unit: 'dollars',
          accept: ['$13'],
          hints: [
            'Break-even revenue must equal total cost.',
            'Fixed per shirt = 120 ÷ 20 = $6. Add the $7 variable.',
          ],
          solution: 'Fixed cost per shirt = 120 ÷ 20 = $6. Price = 6 + 7 = $13. Check: 20 × 13 = 260, and costs are 20 × 7 + 120 = 260.',
          after: '$13. Worth knowing if the crowd looks small.',
        },
      },
      {
        solve: {
          title: 'Margin of safety',
          prompt: 'Priya plans to sell 40 shirts and breaks even at 15. What is the margin of safety as a percent of planned sales?',
          answer: 62.5,
          unit: 'percent',
          accept: ['62.5%'],
          hints: [
            'Margin of safety in units = 40 − 15.',
            '25 shirts. Divide by 40.',
          ],
          solution: 'Margin of safety = 40 − 15 = 25 shirts. 25 ÷ 40 = 0.625, or 62.5% of planned sales.',
          after: 'Sales could fall 62.5% before a loss. A comfortable cushion.',
        },
      },
      { pause: 'Any questions so far? Ask about the summary, the résumé line or next steps now. This is your last chance in this class.' },
      {
        note: {
          prompt: 'Write your 60-second interview answer for your own project: situation, task, action, result.',
          example: 'Situation: our club wanted $200. Task: find the sales needed. Action: I built and tested a break-even model. Result: it showed 40 shirts at $15, and we sold 38.',
        },
      },
      { say: 'Before every decision, sort the costs and ask what changes. That habit is the best thing you take from this class. Well done.' },
    ],
    recap: [
      'A one-page summary leads with the question and the answer, then the key assumptions and what you would do next.',
      'A strong résumé line has a verb, the tool, an honest scope and real numbers. Claim only what you did.',
      'An interview answer is a short story: situation, task, action, result, in under a minute.',
      'To go further: ACCT 201 and 202, auditing in ACCT 302, spreadsheet practice and, later, the CMA credential.',
    ],
    words: [
      { term: 'one-page summary', means: 'a single page that gives a reader the question, the answer and the key assumptions' },
      { term: 'portfolio', means: 'a collection of your work you can show to an employer or client' },
      { term: 'STAR answer', means: 'an interview story told as situation, task, action and result' },
      { term: 'CMA', means: 'Certified Management Accountant, a credential from the IMA, a professional body for management accountants' },
    ],
    homework: {
      deed: 'Finish your project: one-page summary, résumé line and spoken answer',
      how: '1. Write a one-page summary: your question and answer at the top, then key numbers, assumptions and next steps. 2. Remove private details and export it to PDF. 3. Write one honest résumé line with a verb, the tool and two numbers. 4. Record a sixty-second spoken answer on your phone: situation, task, action, result. Listen once and fix one thing. 5. Send the summary to one person who gave you advice. 6. Keep the workbook, the PDF and the recording together in one folder.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A gym charges a $20 monthly fee plus $2 per class attended. A member attends 8 classes in a month. What is the cost, and how does it behave?',
    replies: ['$16, variable', '$36, mixed', '$20, fixed', '$36, fixed'],
    right: 1,
    why: '$20 + 2 × 8 = $36. A fee that is partly flat and partly tied to usage is a mixed cost.',
  },
  {
    ask: 'A bakery pays $2,400 rent a month. It bakes 1,200 loaves one month and 2,400 the next. What happens to rent per loaf?',
    replies: ['It doubles', 'It stays $2.00', 'It rises to $4.00', 'It halves, from $2.00 to $1.00'],
    right: 3,
    why: 'Fixed cost stays the same in total, so per loaf it is 2,400 ÷ 1,200 = $2.00, then 2,400 ÷ 2,400 = $1.00.',
  },
  {
    ask: 'Using the high-low method: 500 units cost $2,200 and 1,500 units cost $3,200. What is the variable cost per unit?',
    replies: ['$1.00', '$2.13', '$4.40', '$0.50'],
    right: 0,
    why: '(3,200 − 2,200) ÷ (1,500 − 500) = 1,000 ÷ 1,000 = $1.00 per unit. The fixed part is then 2,200 − 500 = $1,700.',
  },
  {
    ask: 'A product sells for $50, has $30 of variable cost, and fixed costs are $10,000. What is the break-even in units?',
    replies: ['200', '333', '500', '1,000'],
    right: 2,
    why: 'CM = 50 − 30 = $20. 10,000 ÷ 20 = 500 units. Using the price, 50, would give 200 and ignore variable costs.',
  },
  {
    ask: 'With a $40 price, $25 variable cost and $6,000 fixed cost, how many units earn a $3,000 profit?',
    replies: ['400 units', '200 units', '1,000 units', '600 units'],
    right: 3,
    why: 'CM = $15. (6,000 + 3,000) ÷ 15 = 600 units. The target profit is added to the fixed costs to cover.',
  },
  {
    ask: 'Expected sales are 2,000 units and break-even is 1,500 units. What is the margin of safety as a percent of expected sales?',
    replies: ['25%', '33%', '75%', '50%'],
    right: 0,
    why: 'MOS = 2,000 − 1,500 = 500 units. 500 ÷ 2,000 = 25% of expected sales. Sales can fall 25% before a loss.',
  },
  {
    ask: 'A budget assumed 1,000 units; 1,200 were sold. Budgeted variable cost is $4 a unit. Actual variable cost was $5,000. What is the variance?',
    replies: ['$200 favorable', '$800 unfavorable', '$200 unfavorable', '$1,000 unfavorable'],
    right: 2,
    why: 'Flex first: 4 × 1,200 = $4,800. Actual $5,000 is $200 more, so unfavorable. Against the unflexed $4,000 it would wrongly look like $1,000.',
  },
  {
    ask: 'You expect to sell 800 units, begin with 100 on hand and want 150 at the end. How many units must be purchased?',
    replies: ['850', '750', '800', '1,050'],
    right: 0,
    why: '800 + 150 − 100 = 850. You need enough for sales and to raise the stock by 50.',
  },
  {
    ask: 'Estimated overhead is $48,000 and estimated direct labor hours are 4,000. A job uses 25 hours. How much overhead is applied?',
    replies: ['$12', '$480', '$1,200', '$300'],
    right: 3,
    why: 'Rate = 48,000 ÷ 4,000 = $12 an hour. 12 × 25 = $300 of overhead for that job.',
  },
  {
    ask: 'Making a part costs $6 in materials and labor plus $2 of rent that continues anyway. A supplier charges $7. Which decision is better and why?',
    replies: ['Buy; $7 is less than $8 of total cost', 'Buy; the supplier is always cheaper', 'Make; $6 relevant cost beats $7', 'Make; the rent must be counted'],
    right: 2,
    why: 'The $2 rent continues either way, so it is not relevant. Relevant cost to make is $6, lower than $7. Making saves $1 a part, quality and supply permitting.',
  },
  {
    ask: 'A power bill is $210 at 1,000 cups and $530 at 2,700 cups, but the $530 includes a one-time $150 repair fee. What should you do before using high-low?',
    replies: ['Use $530, since it is the real bill', 'Use $380 for the busy month, removing the one-time fee', 'Throw out the busy month completely', 'Spread the $150 over every month'],
    right: 1,
    why: 'A one-time fee does not show how a cost behaves. Take it out (530 − 150 = $380) and then split. The fee is still a real expense, just not part of the model.',
  },
  {
    ask: 'A stand sells 2 mugs for every poster. Mug CM is $5, poster CM is $8, and fixed costs are $3,600. How many mugs at break-even?',
    replies: ['720 mugs', '277 mugs', '400 mugs', '200 mugs'],
    right: 2,
    why: 'Package CM = 2 × 5 + 8 = $18. Packages = 3,600 ÷ 18 = 200. Each holds 2 mugs, so 400 mugs. The 200 is packages, and 720 ignores the poster.',
  },
  {
    ask: 'The standard bean price is $2.00 a pound. A cafe bought and used 500 pounds at $2.10. What is the price variance?',
    replies: ['$10 favorable', '$50 favorable', '$10 unfavorable', '$50 unfavorable'],
    right: 3,
    why: '(2.10 − 2.00) × 500 = $50. Paying more than the standard hurts profit, so it is unfavorable. Price variance uses the actual quantity.',
  },
  {
    ask: 'Allowed labor was 100 hours at a $15 standard rate, and the shop used 90 hours. What is the efficiency variance?',
    replies: ['$150 favorable', '$150 unfavorable', '$1,350 favorable', '$15 favorable'],
    right: 0,
    why: '(90 − 100) × 15 = −$150. Fewer hours than allowed helps profit, so it is favorable. Efficiency uses the standard rate.',
  },
  {
    ask: 'Overhead applied to jobs was $41,000 and actual overhead was $40,500. What is the result?',
    replies: ['Underapplied by $500', 'Overapplied by $500', 'Overapplied by $40,500', 'Underapplied by $41,000'],
    right: 1,
    why: 'Applied is more than actual by $500, so jobs were charged too much. That is overapplied overhead.',
  },
  {
    ask: 'With idle capacity, a special order for 100 units pays $6.50 each. Variable cost is $6.00 a unit, full cost is $8.00 and no fixed cost changes. What should the firm do?',
    replies: ['Accept it; it adds $50 to profit', 'Refuse it; $6.50 is below $8.00', 'Accept it; it adds $150 to profit', 'Refuse it; the price is under the usual one'],
    right: 0,
    why: 'Relevant cost is $6.00, so each unit adds $0.50 and 100 units add $50. The $8.00 full cost includes fixed costs that continue either way.',
  },
  {
    ask: 'A custom desk costs $240 to build and sells for $300. What is the markup on cost?',
    replies: ['20%', '80%', '60%', '25%'],
    right: 3,
    why: 'Profit is $60. Markup on cost is 60 ÷ 240 = 25%. The 20% is the margin on price, 60 ÷ 300.',
  },
  {
    ask: 'A price may change in a break-even sheet. Which design means updating the fewest cells?',
    replies: ['The price typed into each formula', 'The price retyped on each tab', 'The price in one labeled input cell that formulas refer to', 'The price in a comment on the sheet'],
    right: 2,
    why: 'With one labeled input cell, a change is made once and every formula follows. Typed numbers hide assumptions and are easy to miss.',
  },
  {
    ask: 'Shipping fees came in $700 under budget, but orders were 5% below plan and the fee per order matched the budget. What is the best conclusion?',
    replies: ['A real saving worth praising', 'Volume explains it; compare to the flexed budget', 'Fees must be fixed costs', 'The budget was too high'],
    right: 1,
    why: 'Fewer orders means fewer fees, so the lower total is not a saving. Flex the budget to actual volume and the variance disappears.',
  },
  {
    ask: 'A manager asks you to leave an unfavorable $2,000 variance out of the report until next month. What is the right response?',
    replies: ['Report it accurately and offer to explain it', 'Leave it out this once', 'Shrink it to $1,000', 'Blame the previous analyst'],
    right: 0,
    why: 'Honest numbers are the job. Report the variance as it is and offer context. Hiding or shrinking a figure misleads the people deciding.',
  },
];
