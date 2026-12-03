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
];
