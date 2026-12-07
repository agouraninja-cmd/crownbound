// ACCT 201 — Intermediate Accounting I. Professor Imelda Strzelecki, the Balance Room,
// in the Counting House. Four lessons and the final test; the shape is written at the
// top of ./index.js. The running case is Marlow Cycles, a bike shop.

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 'acct201-1',
    title: 'Revenue recognition and the income statement',
    minutes: 13,
    goals: [
      'Apply the five steps of revenue recognition to a simple contract',
      'Allocate a bundled price and recognize revenue at the right time',
      'Lay out a multi-step income statement from net sales to net income',
    ],
    steps: [
      {
        say: 'Welcome to Intermediate Accounting. Last year you learned how to record. This year you learn the rules for when and how much.',
        board: {
          title: 'ACCT 201 · Revenue Recognition',
          lines: [
            'The core idea: record revenue when you EARN it',
            'Not when the cash arrives, not when the order is placed',
            'The five steps, then the income statement',
          ],
        },
      },
      { say: 'Why does timing matter? A year’s profit depends on which revenue lands in that year. Two honest companies can differ by timing alone.' },
      {
        say: 'The U.S. standard, ASC 606: recognize revenue when you transfer a promised good or service, for the amount you expect to receive.',
        board: {
          title: 'The five steps of ASC 606',
          lines: [
            '1. Identify the contract',
            '2. Identify the performance obligations (promises)',
            '3. Determine the transaction price',
            '4. Allocate the price to each obligation',
            '5. Recognize revenue as each obligation is satisfied',
          ],
        },
      },
      { say: 'A performance obligation is a distinct promise. Selling a bike is one promise. Selling a bike plus three years of free tune-ups is two.' },
      {
        say: 'Marlow Cycles sells an e-bike with a three-year service plan for one price, $1,350. On their own, the bike sells for $1,140 and the plan for $360.',
        board: {
          title: 'The bundle: price $1,350',
          lines: [
            'Standalone prices: bike $1,140, plan $360, total $1,500',
            'Bundle price is $150 less than the sum',
            'Allocate the price in proportion to standalone prices',
          ],
        },
      },
      {
        say: 'Bike share: 1,140 ÷ 1,500 = 76%. Plan share: 24%. Apply those to the $1,350 actually charged.',
        board: {
          title: 'Allocation',
          lines: [
            'Bike: 76% × 1,350 = $1,026',
            'Plan: 24% × 1,350 = $324',
            'Total: $1,350  ✓',
          ],
        },
      },
      { say: 'The bike is handed over at the sale: $1,026 is revenue that day. The plan is delivered over 36 months, so its $324 is earned slowly, $9 a month.' },
      {
        check: {
          ask: 'Marlow sells the bundle on October 1. By December 31, how much of the $324 plan revenue has been earned?',
          replies: ['$324, because it was paid up front', '$0, until the plan ends', '$27 for three months', '$81 for a quarter of the plan'],
          right: 2,
          why: 'The plan earns $9 a month. Three months, October to December, is $27. The rest, $297, is unearned revenue: a liability, because Marlow still owes service.',
        },
      },
      {
        say: 'Cash received before the service is performed is not revenue. It is unearned revenue, a liability. Each month some of it moves into revenue.',
        board: {
          title: 'The plan, from sale to year end',
          lines: [
            'Oct 1  Dr Cash 324 · Cr Unearned Revenue 324',
            'Each month  Dr Unearned Revenue 9 · Cr Service Revenue 9',
            'Dec 31: revenue 27; unearned revenue left 297',
          ],
        },
      },
      { say: 'The opposite also happens. A shop delivers first and gets paid later. Revenue is still recorded when delivered, with an account receivable.' },
      {
        check: {
          ask: 'A customer pays $1,200 on November 1 for a 12-month service contract. How much revenue is recognized by December 31?',
          replies: ['$1,200', '$200', '$100', '$0'],
          right: 1,
          why: '$1,200 ÷ 12 = $100 a month. Two months, November and December, make $200. The other $1,000 is unearned revenue at year end.',
        },
      },
      {
        say: 'Now where it all lands. A multi-step income statement walks from sales down to profit, with a subtotal at each step.',
        board: {
          title: 'Marlow Cycles · Income Statement',
          lines: [
            'Net sales 475,000 (500,000 less 20,000 returns, 5,000 discounts)',
            'Cost of goods sold 285,000',
            'Gross profit       190,000',
            'Operating expenses 120,000   → Operating income 70,000',
            'Interest expense 10,000; tax at 21%; Net income $47,400',
          ],
        },
      },
      { say: 'Gross profit is net sales less the cost of what you sold: 190,000, or 40% of net sales. Operating income is what the business earns from operating.' },
      { say: 'Interest sits below operating income: it comes from how the business is financed, not run. Then income tax, then net income.' },
      {
        lab: {
          title: 'Sorting a contract into promises',
          at: 0,
          intro: 'Come over to the demonstration table. Here is a real-looking contract: a bike, a helmet, a one-year tune-up pass. Let’s find the promises.',
          steps: [
            { do: 'Read the contract’s three items', see: 'Bike $900, helmet $60, tune-up pass $120 for twelve months. One signature, one total: $1,080. Professor Strzelecki taps the page: “Step one done. Now find the promises.”' },
            {
              do: 'Decide how many performance obligations there are',
              ask: 'The helmet and tune-ups are sold separately in the shop too. How many promises?',
              replies: ['One, because there is one contract', 'Three, because each is distinct and sold on its own'],
              right: 1,
              why: 'Each item can be used on its own, and Marlow sells each separately, so each is a distinct promise. One contract can hold many obligations.',
            },
            { do: 'Set the three standalone prices side by side', see: 'They add to $1,080, the same as the contract price, so each item gets exactly its own price. No discount to spread.' },
            {
              do: 'Decide when each is earned',
              ask: 'The bike and helmet are handed over at signing; the pass lasts a year. How is revenue timed?',
              replies: ['All $1,080 at signing', 'Bike and helmet $960 at signing; pass $120 over 12 months', 'All $1,080 over 12 months'],
              right: 1,
              why: 'Goods are earned when handed over. The tune-up service is earned as it is provided, $10 a month. The $120 starts as unearned revenue.',
            },
          ],
          record: 'Describe a purchase you made that bundled a product with a service. Which promise was earned right away, and which over time?',
          after: 'Distinct promises, each earned when delivered. That one idea sorts almost every contract.',
        },
      },
      {
        solve: {
          title: 'Allocating the bundle',
          prompt: 'Marlow sells the e-bike and plan together for $1,350. Standalone prices: bike $1,140, plan $360. How much of the price is allocated to the bike?',
          answer: 1026,
          unit: 'dollars',
          accept: ['$1,026'],
          hints: [
            'The bike is 1,140 of the 1,500 total standalone value.',
            'Multiply 1,350 by 1,140 ÷ 1,500, which is 0.76.',
          ],
          solution: 'Share = 1,140 ÷ (1,140 + 360) = 0.76. Bike = 0.76 × 1,350 = $1,026. The plan gets the remaining $324.',
          after: '$1,026 at the sale, $324 over three years.',
        },
      },
      {
        solve: {
          title: 'Revenue earned in the year',
          prompt: 'The bundle was sold on October 1. The bike’s $1,026 is recognized at sale; the $324 plan is earned evenly over 36 months. Total revenue from this sale through December 31?',
          answer: 1053,
          unit: 'dollars',
          accept: ['$1,053'],
          hints: [
            'The plan earns 324 ÷ 36 = $9 a month. How many months have passed?',
            'October to December is 3 months: $27. Add the $1,026.',
          ],
          solution: 'Plan revenue = 9 × 3 = $27. Total = 1,026 + 27 = $1,053. Unearned revenue at December 31 = 324 − 27 = $297.',
          after: '$1,053 on this year’s statement. The $297 will come in over the next two years and nine months.',
        },
      },
      { pause: 'Any questions so far? Unearned revenue and the allocation step trip up many students, so ask now if either is fuzzy.' },
      {
        note: {
          prompt: 'In your own words: when is revenue recognized, and why is cash received early not revenue yet?',
          example: 'Revenue is recognized when the promised good or service is delivered. Cash received early is a liability, unearned revenue, because the company still owes the customer something.',
        },
      },
      { say: 'Timing is everything in this class. Next: the assets that sit behind revenue, cash, receivables and inventory, and how we measure each.' },
    ],
    recap: [
      'Revenue is recognized when a performance obligation is satisfied, for the amount the company expects to receive (ASC 606).',
      'Allocate a bundled price by standalone selling prices; recognize each part when it is delivered.',
      'Cash received before delivery is unearned revenue, a liability that shrinks as the work is done.',
      'A multi-step income statement runs from net sales to gross profit, operating income, pre-tax income and net income.',
    ],
    words: [
      { term: 'performance obligation', means: 'a distinct promise in a contract to transfer a good or service' },
      { term: 'transaction price', means: 'the amount a company expects to receive for what it promises' },
      { term: 'unearned revenue', means: 'cash received before the work is done; a liability' },
      { term: 'gross profit', means: 'net sales minus cost of goods sold' },
      { term: 'operating income', means: 'gross profit minus operating expenses' },
      { term: 'standalone selling price', means: 'the price at which a company sells a good or service on its own' },
    ],
    homework: {
      deed: 'Trace the revenue timing in one real subscription or bundle',
      how: 'Find a real contract you have: a gym membership, a phone plan with a device, a streaming plan, a tuition payment. List the promises. Say when each would be recognized as revenue by the seller, and what part, if any, you paid before it was delivered.',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 'acct201-2',
    title: 'Cash, receivables and inventory',
    minutes: 14,
    goals: [
      'Reconcile a bank balance with the books and say which items need an entry',
      'Estimate bad debts with the allowance method',
      'Compute cost of goods sold and ending inventory under FIFO, LIFO and average cost',
    ],
    steps: [
      {
        say: 'Three assets today, in the order a customer meets them: the cash you collect, the receivables you are owed, and the inventory you sell.',
        board: {
          title: 'ACCT 201 · Cash, Receivables, Inventory',
          lines: [
            'Cash: the bank reconciliation',
            'Receivables: the allowance for bad debts',
            'Inventory: FIFO, LIFO, average cost',
          ],
        },
      },
      { say: 'Cash first. Marlow’s books and its bank statement almost never agree on the last day of the month. A bank reconciliation explains why.' },
      {
        say: 'The bank has things the books do not yet know, and the books have things the bank does not yet know. Reconcile both sides to one true balance.',
        board: {
          title: 'Bank reconciliation, June 30',
          lines: [
            'Bank: 5,200 + deposit in transit 800 − checks out 600 = 5,400',
            'Books: 5,500 − bank fee 15 − bounced check 85 = 5,400',
            'Both sides now say $5,400 of true cash',
          ],
        },
      },
      { say: 'Deposits in transit and outstanding checks are bank-side timing: nothing to record. Fees and bounced checks are news to the books: entries.' },
      {
        check: {
          ask: 'The bank statement shows a $40 service charge Marlow has not yet recorded. What does Marlow do?',
          replies: ['Nothing; it is a bank-side timing item', 'Add $40 to the bank balance', 'Debit Bank Fees Expense, credit Cash $40', 'Credit Bank Fees Expense, debit Cash $40'],
          right: 2,
          why: 'The fee is real and the books do not know it yet. Record the expense and reduce Cash by $40. Fixing the bank side would be wrong, since the bank already counted it.',
        },
      },
      {
        say: 'Receivables. Marlow lets some customers pay later, and some never pay. You should not wait until you know which. You estimate now.',
        board: {
          title: 'The allowance method',
          lines: [
            'Estimate uncollectible accounts at period end',
            'Dr Bad Debt Expense · Cr Allowance for Doubtful Accounts',
            'Allowance is a contra-asset against Accounts Receivable',
            'Net realizable value = A/R − Allowance',
          ],
        },
      },
      {
        say: 'Suppose receivables total $200,000 and experience says 4% will not be collected. The allowance should end at $8,000.',
        board: {
          title: 'Percent of receivables',
          lines: [
            'Required allowance: 4% × 200,000 = $8,000',
            'Allowance now has a $1,500 credit balance',
            'Expense = 8,000 − 1,500 = $6,500',
            'A/R 200,000 − allowance 8,000 = net 192,000',
          ],
        },
      },
      { say: 'The expense is only the top-up to reach the target. If the allowance already had a $500 debit balance, the expense would be $8,500.' },
      { say: 'When a specific customer is finally written off, debit the allowance and credit receivables. No new expense: the cost was already recorded.' },
      {
        say: 'Inventory now. Costs change over the year, so which unit did you sell? FIFO says the first cost in leaves first. LIFO says the last. Average blends.',
        board: {
          title: 'Marlow’s helmets, June',
          lines: [
            'Begin: 100 units at $10   = $1,000',
            'Buy:   200 units at $12   = $2,400',
            'Buy:   100 units at $14   = $1,400',
            'Available: 400 units, $4,800. Sold 250 at month end',
          ],
        },
      },
      {
        say: 'FIFO: the oldest 250 units are sold. LIFO: the newest 250. Average cost: $4,800 ÷ 400 = $12 each, for all of them.',
        board: {
          title: 'Three answers, one fact',
          lines: [
            'FIFO COGS: 100×10 + 150×12 = 2,800   ending 2,000',
            'LIFO COGS: 100×14 + 150×12 = 3,200   ending 1,600',
            'Average:   250 × 12 = 3,000          ending 1,800',
          ],
        },
      },
      { say: 'Prices rose, so FIFO charges the cheap old units to expense: lower COGS, higher profit. LIFO does the reverse and shrinks taxable profit.' },
      { say: 'In the U.S., LIFO is allowed; under international standards it is not. Companies also write inventory down when its value falls below cost.' },
      {
        check: {
          ask: 'In a period of rising prices, which method gives the HIGHEST ending inventory on the balance sheet?',
          replies: ['LIFO', 'FIFO', 'They are all identical', 'Weighted average'],
          right: 1,
          why: 'FIFO leaves the newest, most expensive units in inventory: $2,000 here, against $1,800 for average and $1,600 for LIFO.',
        },
      },
      {
        lab: {
          title: 'Peeling the cost layers',
          at: 1,
          intro: 'Come over to the great ledgers. Tomas has stacked the helmet purchases in layers. Let’s see which ones leave the shelf.',
          steps: [
            { do: 'Look at the three stacked layers', see: 'Oldest layer at the bottom: 100 at $10. Then 200 at $12. Newest on top: 100 at $14. Four hundred helmets, $4,800 of cost.' },
            { do: 'Sell 250, taking the oldest first (FIFO)', see: 'Tomas lifts the whole $10 layer, 100 helmets, and 150 from the $12 layer. Cost moved to expense: $2,800. Left: 50 at $12 and 100 at $14.' },
            {
              do: 'Reset and sell 250, taking the newest first (LIFO)',
              ask: 'What cost of goods sold does LIFO give?',
              replies: ['$2,800', '$3,000', '$3,200'],
              right: 2,
              why: 'The newest 100 at $14 = $1,400, then 150 at $12 = $1,800. Total $3,200. The $10 layer never leaves.',
            },
            {
              do: 'Compare the profits',
              ask: 'Sales were identical. Which method reports the higher profit?',
              replies: ['FIFO, because cost of goods sold is lower', 'LIFO, because cost of goods sold is lower', 'Equal, because sales are equal'],
              right: 0,
              why: 'FIFO expenses $2,800, LIFO $3,200. Lower expense, higher profit: FIFO by $400. Same helmets, same cash, different reported income.',
            },
          ],
          record: 'Say in your own words why FIFO and LIFO give different profits when the physical goods are the same.',
          after: 'No method creates or destroys cost. They only decide how much sits on the income statement and how much on the balance sheet.',
        },
      },
      {
        solve: {
          title: 'Bad debt expense',
          prompt: 'A/R at year end is $150,000. Experience says 3% will not be collected. The Allowance already has a credit balance of $1,000. What is bad debt expense for the year?',
          answer: 3500,
          unit: 'dollars',
          accept: ['$3,500'],
          hints: [
            'Find the allowance you need: 3% of 150,000.',
            'Need 4,500. The allowance already holds 1,000. The expense is the difference.',
          ],
          solution: 'Required allowance = 0.03 × 150,000 = $4,500. Existing credit balance $1,000. Expense = 4,500 − 1,000 = $3,500. Net receivables = 150,000 − 4,500 = $145,500.',
          after: '$3,500, enough to bring the allowance to its target.',
        },
      },
      {
        solve: {
          title: 'FIFO cost of goods sold',
          prompt: 'Begin: 80 units at $5. Bought 120 units at $6. Sold 140 units. FIFO cost of goods sold?',
          answer: 760,
          unit: 'dollars',
          accept: ['$760'],
          hints: [
            'FIFO sells the oldest first: all 80 of the $5 units.',
            'The other 60 come from the $6 units: 80 × 5 = 400, plus 60 × 6 = 360.',
          ],
          solution: 'Oldest 80 units at $5 = $400. The remaining 60 sold come from the $6 batch: 60 × 6 = $360. COGS = $760. Ending: 60 units at $6 = $360.',
          after: '$760 to expense, $360 still on the shelf as inventory.',
        },
      },
      { pause: 'Any questions so far? We covered three assets quickly, so ask about whichever still feels slippery.' },
      {
        explain: {
          ask: 'Explain the allowance method and why it is better than waiting to write off a customer who never pays.',
          look: ['estimate', 'expense', 'allowance', 'same period', 'matching'],
          model: 'The allowance method estimates bad debts at year end and records the expense in the same period as the sales that caused them, so profit is not overstated. The write-off later just uses up the allowance.',
        },
      },
      { say: 'Next lesson: the long-lived assets, the machines and buildings that give value for years, and how to spread their cost.' },
    ],
    recap: [
      'A bank reconciliation fixes both sides to one true cash balance. Only the books’ items, such as fees and bounced checks, need entries.',
      'The allowance method estimates bad debts at year end: expense = needed allowance − current credit balance.',
      'FIFO, LIFO and average cost split the same total cost between cost of goods sold and ending inventory.',
      'In rising prices FIFO gives lower COGS and higher profit; LIFO the reverse.',
    ],
    words: [
      { term: 'bank reconciliation', means: 'a schedule that explains the difference between the bank’s balance and the books’' },
      { term: 'allowance for doubtful accounts', means: 'a contra-asset estimating receivables that will not be collected' },
      { term: 'net realizable value', means: 'receivables less the allowance; what is expected to be collected' },
      { term: 'FIFO', means: 'first-in, first-out: the oldest costs go to cost of goods sold first' },
      { term: 'LIFO', means: 'last-in, first-out: the newest costs go to cost of goods sold first' },
      { term: 'weighted-average cost', means: 'total cost of goods available divided by total units available' },
    ],
    homework: {
      deed: 'Reconcile one real bank statement and one inventory story',
      how: 'Part one: take your last bank statement and your own records, a spending app or a notebook. List a deposit or check that had not yet cleared and any fee you had not noted, then adjust both sides to one balance. Part two: invent three purchases of one item at rising prices and compute FIFO and average cost of goods sold for a sale of some of them.',
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 'acct201-3',
    title: 'Property, plant and equipment',
    minutes: 13,
    goals: [
      'Decide what goes into the cost of an asset and what is expensed',
      'Compute depreciation by straight-line, double-declining-balance and units-of-production',
      'Record the sale of an asset and find the gain or loss',
    ],
    steps: [
      {
        say: 'Marlow buys a bike-frame machine. It will help make money for years. Today: what it costs, how to spread that cost, and what happens when it is sold.',
        board: {
          title: 'ACCT 201 · Property, Plant, Equipment',
          lines: [
            'Cost: everything to get it ready for use',
            'Depreciation: spreading cost over useful life',
            'Disposal: gain or loss',
          ],
        },
      },
      { say: 'The first rule: capitalize, meaning put on the balance sheet, every reasonable cost to acquire the asset and get it ready to work.' },
      {
        say: 'Marlow’s machine: invoice price $48,000, freight $1,500, installation $2,000 and a test run $500. The first year’s insurance is $900.',
        board: {
          title: 'Cost of the machine',
          lines: [
            'Invoice price           $48,000',
            'Freight in                1,500',
            'Installation              2,000',
            'Testing                     500',
            'Capitalized cost        $52,000   (insurance $900 is expensed)',
          ],
        },
      },
      { say: 'The test: was the cost needed to get the machine ready? Freight, setup and testing, yes. Insurance covers a period of use, so it is an expense.' },
      {
        check: {
          ask: 'Marlow pays $300 to oil and adjust the machine after a year of use, and $5,000 to add a second work station that raises output. How are they treated?',
          replies: ['Both capitalized', 'Both expensed', '$300 expensed; $5,000 capitalized', '$300 capitalized; $5,000 expensed'],
          right: 2,
          why: 'Routine upkeep keeps the machine as it was, so it is an expense. A cost that adds capacity or extends life is an improvement and is capitalized.',
        },
      },
      {
        say: 'A machine wears out. Depreciation spreads its cost over the years it serves. It is allocation, not market value. Inputs: cost, salvage, life.',
        board: {
          title: 'Straight-line depreciation',
          lines: [
            'Cost $52,000; salvage $4,000; life 8 years',
            'Depreciable base = 52,000 − 4,000 = $48,000',
            'Per year = 48,000 ÷ 8 = $6,000',
            'Dr Depreciation Expense · Cr Accumulated Depreciation',
          ],
        },
      },
      { say: 'Accumulated depreciation is a contra-asset. The asset stays on the books at cost; book value is cost minus accumulated depreciation.' },
      {
        say: 'Some machines do their best work early. Double-declining-balance takes twice the straight-line rate on book value, ignoring salvage at first.',
        board: {
          title: 'Double-declining-balance',
          lines: [
            'Rate = 2 × (1 ÷ 8) = 25%',
            'Year 1: 25% × 52,000 = $13,000   book value 39,000',
            'Year 2: 25% × 39,000 = $9,750    book value 29,250',
            'Never depreciate below salvage',
          ],
        },
      },
      {
        say: 'If wear follows use, not time, use units of production: a rate per unit. $48,000 over 240,000 units is $0.20 a unit.',
        board: {
          title: 'Units of production',
          lines: [
            'Rate = (cost − salvage) ÷ total units = 48,000 ÷ 240,000',
            '= $0.20 per unit',
            '36,000 units this year → 36,000 × 0.20 = $7,200',
          ],
        },
      },
      { say: 'Depreciation rests on estimates of life and salvage. If they prove wrong, the company changes them going forward, not for past years.' },
      { say: 'Three methods, three patterns, all legal. The company picks the one that matches how the asset gives value, and applies it consistently.' },
      {
        say: 'Disposal. After three years of straight-line, accumulated depreciation is $18,000, so book value is $34,000. Compare that with the cash received.',
        board: {
          title: 'Sale after 3 years',
          lines: [
            'Book value = 52,000 − 18,000 = $34,000',
            'Sold for $30,000 → loss of $4,000',
            'Sold for $37,000 → gain of $3,000',
            'Gain or loss = proceeds − book value',
          ],
        },
      },
      { say: 'To record it: debit Cash 30,000, Accumulated Depreciation 18,000 and Loss 4,000. Credit Machine 52,000. Both machine accounts go to zero.' },
      {
        check: {
          ask: 'An asset costing $20,000 has $15,000 of accumulated depreciation. It is sold for $6,000. What is the result?',
          replies: ['Loss of $14,000', 'Gain of $1,000', 'Loss of $1,000', 'Gain of $6,000'],
          right: 1,
          why: 'Book value = 20,000 − 15,000 = $5,000. Proceeds of $6,000 minus $5,000 is a $1,000 gain. Depreciation was a little too fast.',
        },
      },
      {
        lab: {
          title: 'The asset register',
          at: 2,
          intro: 'Come over to the vault door. Marlow’s asset register is kept in the vault. Let’s read one line the way an auditor would.',
          steps: [
            { do: 'Read the machine’s cost line', see: 'Cost $52,000, bought January 2, salvage $4,000, life 8 years, straight-line. Beatrix: “I check these against the invoices first.”' },
            { do: 'Read the end-of-year columns', see: 'Year 1: expense $6,000, accumulated $6,000, book value $46,000. Year 2: accumulated $12,000, book value $40,000.' },
            {
              do: 'Predict the book value after year 3',
              ask: 'What is the book value at the end of year 3?',
              replies: ['$34,000', '$28,000', '$40,000'],
              right: 0,
              why: 'Accumulated depreciation is 3 × 6,000 = $18,000. 52,000 − 18,000 = $34,000. Salvage is the floor only at the end of life.',
            },
            {
              do: 'Test the register against the sale',
              ask: 'The machine sells for $30,000 after year 3. What does the register show?',
              replies: ['A gain of $4,000', 'A loss of $4,000', 'A loss of $22,000'],
              right: 1,
              why: 'Proceeds of $30,000 are $4,000 below the book value of $34,000. That is a loss. The register’s cost and accumulated columns are removed at the sale.',
            },
          ],
          record: 'Say why book value is not the same as what the asset could sell for today.',
          after: 'Book value is a record of cost not yet used up, not a market price. That is why gains and losses appear at disposal.',
        },
      },
      {
        solve: {
          title: 'Straight-line depreciation',
          prompt: 'A copier costs $12,500, has a salvage value of $500 and a 4-year life. What is annual straight-line depreciation?',
          answer: 3000,
          unit: 'dollars',
          accept: ['$3,000'],
          hints: [
            'Depreciable base is cost minus salvage.',
            '12,500 − 500 = 12,000. Divide by 4 years.',
          ],
          solution: 'Depreciable base = 12,500 − 500 = $12,000. Annual depreciation = 12,000 ÷ 4 = $3,000.',
          after: '$3,000 a year, four years running.',
        },
      },
      {
        solve: {
          title: 'Double-declining-balance, year 2',
          prompt: 'A delivery van costs $30,000, has a 5-year life and a $3,000 salvage value. Using double-declining-balance, what is depreciation in year 2?',
          answer: 7200,
          unit: 'dollars',
          accept: ['$7,200'],
          hints: [
            'Rate is 2 ÷ 5 = 40%. Year 1 expense is 40% of the full cost.',
            'Year 1: 12,000. Book value 18,000. Year 2 is 40% of 18,000.',
          ],
          solution: 'Rate = 2 × 1/5 = 40%. Year 1 = 0.40 × 30,000 = $12,000; book value $18,000. Year 2 = 0.40 × 18,000 = $7,200. Salvage is ignored in the rate.',
          after: '$7,200. Notice year 2 is smaller than year 1: the method front-loads the expense.',
        },
      },
      { pause: 'Any questions so far? Which costs get capitalized is where many real-world judgment calls arise, so ask freely.' },
      {
        note: {
          prompt: 'In your own words: why does the accountant spread the cost of a machine over many years instead of expensing it all at purchase?',
          example: 'The machine helps earn revenue for years. Matching a piece of its cost to each year’s revenue gives a fairer yearly profit than charging it all in the first year.',
        },
      },
      { say: 'One more tool before the unit ends: the time value of money. Some of these numbers are earned over years, and a dollar later is worth less.' },
    ],
    recap: [
      'Capitalize every cost to acquire an asset and get it ready for use; expense routine upkeep and the first year’s insurance.',
      'Depreciation allocates cost over useful life: straight-line (even), double-declining (front-loaded), units-of-production (by use).',
      'Book value = cost − accumulated depreciation; it is not market value.',
      'Gain or loss on sale = proceeds − book value.',
    ],
    words: [
      { term: 'capitalize', means: 'record a cost as an asset instead of expensing it now' },
      { term: 'depreciation', means: 'allocating an asset’s cost to expense over its useful life' },
      { term: 'accumulated depreciation', means: 'a contra-asset: all depreciation recorded so far on an asset' },
      { term: 'salvage value', means: 'the estimated amount an asset is worth at the end of its life' },
      { term: 'book value', means: 'cost minus accumulated depreciation' },
      { term: 'double-declining-balance', means: 'an accelerated method using twice the straight-line rate on book value' },
    ],
    homework: {
      deed: 'Depreciate one thing you own three different ways',
      how: 'Pick a laptop, bike or phone you own. Write what it cost, how long you expect it to last, and a salvage value. Build a three-year table of straight-line and double-declining-balance depreciation, with book value each year. Then compare your table with what it would really sell for today.',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 'acct201-4',
    title: 'Time value of money in accounting',
    minutes: 13,
    goals: [
      'Compute future and present value of a single amount',
      'Compute the present value of a stream of equal payments',
      'Explain why accounting uses present value for notes, bonds and leases',
    ],
    steps: [
      {
        say: '$1,000 today or $1,000 in three years? Today: you could save it, invest it or pay off a debt. That preference is the time value of money.',
        board: {
          title: 'ACCT 201 · Time Value of Money',
          lines: [
            'A dollar now is worth more than a dollar later',
            'Interest is the price of waiting',
            'Future value, present value, annuities',
          ],
        },
      },
      { say: 'Accountants care because many items are promises over time: a note receivable, a loan, a lease, a pension. To record them fairly, we must discount.' },
      {
        say: 'Future value: what money today grows to. $1,000 at 6% a year, compounded yearly. Each year’s interest earns interest too.',
        board: {
          title: 'Future value',
          lines: [
            'FV = PV × (1 + r)^n',
            'Year 1: 1,000 × 1.06 = $1,060',
            'Year 2: 1,060 × 1.06 = $1,123.60',
            'Year 3: 1,123.60 × 1.06 = $1,191.02',
          ],
        },
      },
      { say: 'Notice the interest each year: $60, then $63.60, then $67.42. Simple interest would be $60 every year. Compounding is interest on interest.' },
      {
        say: 'Present value runs it backward: what a future amount is worth today. Divide by the growth factor. This is discounting.',
        board: {
          title: 'Present value',
          lines: [
            'PV = FV ÷ (1 + r)^n',
            'FV $1,000 in 3 years at 6%',
            'PV = 1,000 ÷ 1.191016 = $839.62',
            'Check: 839.62 × 1.191016 ≈ 1,000',
          ],
        },
      },
      {
        check: {
          ask: 'If the interest rate rises, what happens to the present value of $5,000 due in four years?',
          replies: ['It rises, because the rate is higher', 'It falls, because you discount by more', 'It stays the same', 'It falls only if the term is longer'],
          right: 1,
          why: 'A higher rate means a bigger divisor, so today’s value shrinks. At 5% it is $4,113.51; at 10% only $3,415.07.',
        },
      },
      {
        say: 'Many payments are streams: a loan paid monthly, rent paid yearly. A level stream at the end of each period is an ordinary annuity.',
        board: {
          title: 'Present value of an annuity',
          lines: [
            '$1,000 at the end of each of 3 years, 6%',
            'Each payment discounted, then added, or in one step:',
            'PV = pmt × (1 − (1+r)^−n) ÷ r',
            '= 1,000 × (1 − 0.839619) ÷ 0.06 = $2,673.01',
          ],
        },
      },
      { say: 'In real work you use a spreadsheet. =PV(0.06, 3, -1000) gives 2,673.01 and =FV(0.06, 3, 0, -1000) gives 1,191.02.' },
      { say: 'An annuity due pays at the start of each period, so each payment is worth a little more. This lesson uses the ordinary kind, paid at the end.' },
      { say: 'Watch the rate and the period match. Monthly payments need a monthly rate, the annual rate divided by 12, and the number of months.' },
      {
        say: 'Why accounting needs this: Marlow sells bikes to a school that will pay $12,000 in two years, no interest. Is the sale worth $12,000 today?',
        board: {
          title: 'A zero-interest note',
          lines: [
            'Market rate for such a customer: 10%',
            'PV = 12,000 ÷ 1.10² = 12,000 ÷ 1.21 = $9,917.36',
            'Sales revenue today: $9,917.36',
            'Interest revenue over 2 years: $2,082.64',
          ],
        },
      },
      { say: 'The $2,082.64 gap is hidden interest. It is earned as time passes: year one is 10% of $9,917.36, which is $991.74.' },
      { say: 'One real-world note: a customer note due within about a year is usually not split like this, as the effect is small. Longer terms are discounted.' },
      {
        check: {
          ask: 'You can take $10,000 now or $11,000 in a year. Your money earns 8% elsewhere. Which has the higher value today?',
          replies: ['$10,000 now, by $186', 'They are equal', '$11,000 in a year, by $1,000', '$11,000 in a year, by $186'],
          right: 3,
          why: '11,000 ÷ 1.08 = $10,185.19, which is $185.19 more than $10,000. So waiting wins here, by about $186 in today’s dollars.',
        },
      },
      {
        lab: {
          title: 'Growing and shrinking money',
          at: 0,
          intro: 'Come over to the demonstration table. I have stacked coins to show a thousand dollars growing at 6%. Let’s read the growth.',
          steps: [
            { do: 'Read the stack after year 1', see: '$1,000 of coins plus a small new stack of $60. Total $1,060. Professor Strzelecki: “Interest is just a new pile.”' },
            { do: 'Read the stack after year 2', see: 'The base is now $1,060, so the new pile is $63.60, not $60. Total $1,123.60. The extra $3.60 is interest on interest.' },
            {
              do: 'Predict year 3',
              ask: 'What does the stack total after year 3?',
              replies: ['$1,180.00', '$1,191.02', '$1,200.00'],
              right: 1,
              why: '1,123.60 × 1.06 = $1,191.02. Simple interest would have given $1,180; compounding adds $11.02 more.',
            },
            {
              do: 'Run the stack in reverse',
              ask: 'The $1,191.02 is promised in 3 years. At 6%, what is it worth today?',
              replies: ['$1,000.00', '$839.62', '$1,191.02'],
              right: 0,
              why: 'Discounting undoes growth: 1,191.02 ÷ 1.191016 = $1,000. Future value and present value are the same fact told from two ends.',
            },
          ],
          record: 'Explain in your own words why a promise of $1,000 in three years is worth less than $1,000 today.',
          after: 'Growth forward, discounting backward. Every bond, lease and loan in the next class uses this.',
        },
      },
      {
        solve: {
          title: 'Present value of a note',
          prompt: 'A customer signs a note to pay $12,000 in two years with no interest. The market rate is 10% a year. What is the present value of the note?',
          answer: 9917.36,
          tolerance: 1,
          unit: 'dollars',
          accept: ['$9,917.36', '9917'],
          hints: [
            'PV = FV ÷ (1 + r)^n. What is 1.10 squared?',
            '1.10² = 1.21. Divide 12,000 by 1.21.',
          ],
          solution: '1.10² = 1.21. PV = 12,000 ÷ 1.21 = $9,917.36. The remaining $2,082.64 is interest revenue to be earned over the two years.',
          after: '$9,917.36 is the true value of that sale today.',
        },
      },
      {
        solve: {
          title: 'Present value of payments',
          prompt: 'A company will receive $5,000 at the end of each year for 3 years. At 6%, what is the present value? Use the factor 2.673012 for 3 years at 6%.',
          answer: 13365.06,
          tolerance: 1,
          unit: 'dollars',
          accept: ['$13,365.06', '13365'],
          hints: [
            'This is an ordinary annuity. PV = payment × annuity factor.',
            '5,000 × 2.673012.',
          ],
          solution: 'PV = 5,000 × 2.673012 = $13,365.06. The $15,000 of total cash is worth less today because most of it arrives later.',
          after: '$13,365. The same math values a loan, a lease or a bond, as you will see next course.',
        },
      },
      { pause: 'Any questions so far? Compounding and discounting are two directions of one idea, so ask if the direction is not yet automatic.' },
      {
        explain: {
          ask: 'Explain to a friend why a company records a no-interest note receivable at less than the face amount.',
          look: ['present value', 'interest', 'discount', 'time', 'later'],
          model: 'Money due later is worth less today. A note with no stated interest still carries hidden interest, so the company records the present value and earns the difference as interest over the life of the note.',
        },
      },
      { say: 'That closes Intermediate Accounting I. Next time, the financing side: bonds, leases, taxes, equity and the cash flow statement.' },
    ],
    recap: [
      'Future value = PV × (1 + r)^n; present value = FV ÷ (1 + r)^n. They are the same relationship from two ends.',
      'The present value of an ordinary annuity = payment × (1 − (1+r)^−n) ÷ r.',
      'Rate and periods must match: monthly payments need a monthly rate and a count of months.',
      'Accounting uses present value to record notes, bonds and leases at what the promised cash is worth today.',
    ],
    words: [
      { term: 'time value of money', means: 'the idea that a dollar today is worth more than a dollar later' },
      { term: 'compound interest', means: 'interest that is earned on earlier interest as well as on the principal' },
      { term: 'future value', means: 'what an amount today grows to at a given rate' },
      { term: 'present value', means: 'what a future amount is worth today at a given discount rate' },
      { term: 'discounting', means: 'finding present value by dividing by the growth factor' },
      { term: 'ordinary annuity', means: 'equal payments made at the end of each period' },
    ],
    homework: {
      deed: 'Value a real choice using present value',
      how: 'Find a real choice with money at different times: paying in full or in installments, a rebate now or later, a 0% financing offer. Pick a reasonable interest rate you could earn or pay. Compute the present value of each option with a spreadsheet’s PV function or the formulas, and say which is cheaper.',
    },
  },
  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'acct201-5',
    title: 'Revenue practice: returns, rebates and work over time',
    minutes: 13,
    goals: [
      'Recognize revenue net of expected returns and rebates',
      'Measure revenue on a long job with the cost-to-cost method',
      'Spot the timing and amount mistakes people really make',
    ],
    steps: [
      {
        say: 'Unit one gave you the five steps. Now the messy cases, where the price is not final and the work takes months. Practice starts here.',
        board: {
          title: 'ACCT 201 · Revenue Practice',
          lines: [
            'Returns and rebates shrink the price you can count',
            'Some work is earned a little each month',
            'Then you hunt for the mistakes',
          ],
        },
      },
      { say: 'Marlow sells helmets to a school on account, with a 30-day right to return them. From past years, about 5% of helmets come back.' },
      {
        say: 'You cannot count revenue you expect to hand back. Record the sale net of returns, and park the rest in a refund liability.',
        board: {
          title: 'Expected returns: 200 helmets at $60',
          lines: [
            'Billed: 200 × $60 = $12,000 (Dr Accounts Receivable)',
            'Expected returns: 5% × $12,000 = $600',
            'Revenue $11,400 · Refund liability $600',
            'Cost $35 each: expense 190 × 35 = $6,650',
            'The 10 helmets expected back stay an asset: $350',
          ],
        },
      },
      { say: 'At each period end you re-check the estimate. If 12 come back instead of 10, you adjust. An estimate is an honest guess, updated with real data.' },
      {
        check: {
          ask: 'Marlow sells 400 jerseys at $50 with 3% expected returns. How much revenue is recognized at the sale?',
          replies: ['$20,000', '$19,400', '$19,000', '$600'],
          right: 1,
          why: '3% of $20,000 is $600, so revenue is 20,000 − 600 = $19,400. The $600 sits in a refund liability, not in revenue.',
        },
      },
      { say: 'A rebate works the same way. Marlow tells a team shop it gets 4% back if it buys over $10,000 this year. If likely, book sales at the lower price.' },
      {
        check: {
          ask: 'A team shop buys $30,000 of gear this year and will very likely earn its 4% rebate. How much revenue does Marlow report?',
          replies: ['$28,800', '$30,000', '$1,200', '$31,200'],
          right: 0,
          why: '4% of $30,000 is $1,200, and the rebate is likely, so the real price is 30,000 − 1,200 = $28,800. Counting $30,000 overstates revenue.',
        },
      },
      { say: 'Returns and rebates both rest on estimates, so keep the evidence: past return rates, the contract’s terms and what the customer has bought so far.' },
      { say: 'Now work that is earned over time. Marlow builds a bike-share kiosk on a customer’s land for $24,000. The customer controls it as it goes up.' },
      {
        say: 'Because the customer controls the asset as it is built, revenue is earned along the way. Measure progress as cost to date over total expected cost.',
        board: {
          title: 'Cost-to-cost, year 1',
          lines: [
            'Contract price: $24,000',
            'Expected total cost: $16,000',
            'Cost to date $6,000 → 6,000 ÷ 16,000 = 37.5%',
            'Revenue: 37.5% × 24,000 = $9,000',
            'Cost $6,000 → profit so far $3,000',
          ],
        },
      },
      { say: 'Next year costs reach $12,000. That is 75% complete, so revenue to date is $18,000. This year’s revenue is $18,000 less the $9,000 counted.' },
      { say: 'If the estimate of total cost changes, the percentage changes. You do not rewrite the past. You make a catch-up adjustment in the current period.' },
      {
        say: 'Before the lab, here is the hit list. These are the slips auditors find again and again in revenue.',
        board: {
          title: 'Four revenue mistakes',
          lines: [
            'Counting cash received as revenue',
            'Ignoring returns on a policy you know exists',
            'Recognizing a whole bundle on day one',
            'Never updating the cost estimate on a long job',
          ],
        },
      },
      {
        check: {
          ask: 'A customer prepays $9,000 for a three-month job Marlow has not started. What belongs in revenue today?',
          replies: ['$9,000', '$3,000', '$4,500', '$0, because it is unearned revenue'],
          right: 3,
          why: 'No work has been done, so nothing is earned. The $9,000 is a liability, unearned revenue, until Marlow performs the job.',
        },
      },
      {
        lab: {
          title: 'Auditing a revenue ledger',
          at: 0,
          intro: 'Come over to the demonstration table. Beatrix has pulled four ledger lines for you to test. Some are right and some are not.',
          steps: [
            { do: 'Read the four ledger lines', see: 'One: a $1,200 yearly membership booked as revenue at signing. Two: $12,000 of helmets, no returns estimate. Three: $10,000 of kiosk revenue, the amount billed. Four: a rebate customer at full price.' },
            {
              do: 'Test line one',
              ask: 'The membership runs 12 months from signing. What is wrong with line one?',
              replies: ['Nothing; the cash was received', 'Most of it is unearned and should be spread over 12 months', 'It should be an expense'],
              right: 1,
              why: 'The service is delivered month by month, so $100 a month is revenue. The rest begins as unearned revenue, a liability.',
            },
            {
              do: 'Test line three',
              ask: 'The kiosk is 37.5% complete by cost-to-cost and the price is $24,000. What revenue is right?',
              replies: ['$10,000, the amount billed', '$9,000', '$24,000'],
              right: 1,
              why: '37.5% × 24,000 = $9,000. Billing schedules do not set revenue. Progress does.',
            },
            {
              do: 'Fix line two',
              ask: 'Marlow’s policy says 5% of helmets come back. What revenue should the $12,000 show?',
              replies: ['$11,400', '$12,000', '$600'],
              right: 0,
              why: '5% of $12,000 is $600. Revenue is 12,000 − 600 = $11,400, and the $600 is a refund liability.',
            },
          ],
          record: 'Which of the four mistakes are you most likely to make? Write one habit that would catch it.',
          after: 'Auditors do exactly this. They test a few lines for timing and amount, and the errors show themselves.',
        },
      },
      {
        solve: {
          title: 'Revenue net of returns',
          prompt: 'Marlow sells 300 bike lights on account at $20 each. Past experience says 4% will be returned. How much revenue is recognized at the sale?',
          answer: 5760,
          unit: 'dollars',
          accept: ['$5,760'],
          hints: [
            'Total billed is 300 × 20.',
            'Returns are 4% of that: 6,000 × 0.04 = 240. Take it off.',
          ],
          solution: 'Billed = 300 × 20 = $6,000. Expected returns = 0.04 × 6,000 = $240, held as a refund liability. Revenue = 6,000 − 240 = $5,760.',
          after: '$5,760 in revenue, $240 waiting as a refund liability.',
        },
      },
      {
        solve: {
          title: 'Revenue on a long job',
          prompt: 'Marlow signs a $50,000 repair-station contract. Expected total cost is $40,000, and $10,000 has been spent so far. By cost-to-cost, what revenue is recognized to date?',
          answer: 12500,
          unit: 'dollars',
          accept: ['$12,500'],
          hints: [
            'Progress is cost to date over expected total cost.',
            '10,000 ÷ 40,000 = 25%. Apply it to the price.',
          ],
          solution: 'Progress = 10,000 ÷ 40,000 = 25%. Revenue to date = 25% × 50,000 = $12,500. Cost so far is $10,000, so profit to date is $2,500.',
          after: '$12,500 so far, whatever has been billed.',
        },
      },
      { pause: 'Any questions so far? Returns and cost-to-cost are the two ideas people mix up first, so ask now if either is fuzzy.' },
      {
        note: {
          prompt: 'In your own words: why is revenue on a long job tied to progress and not to when the customer is billed?',
          example: 'Billing is just a payment schedule. Revenue follows the work the customer has received, measured here by cost to date over total expected cost.',
        },
      },
      { say: 'Next up: receivables and cash, with aging schedules, write-offs and a bank reconciliation that has an error hiding in it.' },
    ],
    recap: [
      'Expected returns and likely rebates reduce revenue at the sale; the amount set aside is a refund liability.',
      'On a job earned over time, progress = cost to date ÷ expected total cost, and revenue to date = progress × price.',
      'A changed cost estimate is a catch-up in the current period; earlier years are not rewritten.',
      'Cash received early is unearned revenue until the work is done.',
    ],
    words: [
      { term: 'variable consideration', means: 'any part of a price that may change, such as returns or rebates' },
      { term: 'refund liability', means: 'the amount a company expects to give back to customers' },
      { term: 'rebate', means: 'a price cut earned later, such as a volume discount' },
      { term: 'cost-to-cost', means: 'progress measured as cost to date over expected total cost' },
      { term: 'catch-up adjustment', means: 'a change booked in the current period when an estimate changes' },
    ],
    homework: {
      deed: 'Test one real purchase for revenue timing and returns',
      how: '1. Pick a recent purchase with a return window or a prepaid part: an online order, a gym or phone plan, a textbook rental. 2. Find the seller’s return or cancellation terms. 3. Write five lines: what the seller promised, what part you paid before it was delivered, what part the seller could count as revenue today, and what share it might expect back. 4. Save it as a page or note you can show.',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'acct201-6',
    title: 'Receivables practice: aging, write-offs, reconciliations',
    minutes: 13,
    goals: [
      'Build an aging schedule and set the allowance from it',
      'Record write-offs and recoveries without double counting',
      'Reconcile a bank statement that holds an error and a bounced check',
    ],
    steps: [
      {
        say: 'Same assets as unit one, tougher cases. Today receivables and cash, where one small slip can hide in the books for months.',
        board: {
          title: 'ACCT 201 · Receivables Practice',
          lines: [
            'Aging: a different rate for each age',
            'Write-offs and recoveries',
            'A bank reconciliation with an error in it',
          ],
        },
      },
      { say: 'Unit one used one rate for all receivables. Real companies age them. The older an invoice, the less likely it is paid, so its rate is higher.' },
      {
        say: 'Customers owe Marlow $120,000 in receivables. Sort them by how long they are past due, then apply a rate from experience to each bucket.',
        board: {
          title: 'Aging schedule: $120,000',
          lines: [
            'Current      80,000 × 1%  =    800',
            '1–30 days    25,000 × 4%  =  1,000',
            '31–60 days   10,000 × 10% =  1,000',
            'Over 60       5,000 × 30% =  1,500',
            'Required allowance: $4,300',
          ],
        },
      },
      { say: 'The schedule gives the target balance for the allowance, not the expense. The expense is the target less what the allowance already holds.' },
      {
        say: 'Look at the two cases. A credit balance is already part of the way there. A debit balance means write-offs ran ahead of the estimates.',
        board: {
          title: 'From target to expense',
          lines: [
            'Target allowance: $4,300',
            'Existing CREDIT balance 900 → expense 3,400',
            'Existing DEBIT balance 400 → expense 4,700',
            'A debit balance is cleared first, then the target built',
          ],
        },
      },
      {
        check: {
          ask: 'The aging schedule gives a target allowance of $5,000. The allowance has a $300 DEBIT balance. What is bad debt expense?',
          replies: ['$4,700', '$5,000', '$5,300', '$300'],
          right: 2,
          why: 'A debit balance has to be cleared first: $300 to reach zero, then $5,000 more to reach the target. Expense = $5,300.',
        },
      },
      { say: 'Now a write-off. Marlow decides a $700 invoice will never be paid. Debit the allowance, credit receivables, $700.' },
      { say: 'Net receivables do not change. The receivable and the allowance both fall by $700, and no expense is booked. The cost was recorded when you estimated.' },
      { say: 'If that customer later pays, reverse the write-off first, debit receivables and credit the allowance. Then record the cash as an ordinary collection.' },
      {
        check: {
          ask: 'Marlow writes off a specific $500 invoice against the allowance. What happens to net realizable value of receivables?',
          replies: ['It falls by $500', 'It does not change', 'It rises by $500', 'It falls by $250'],
          right: 1,
          why: 'Receivables and the allowance both drop by $500, so the difference is the same. The expense was booked earlier, when the allowance was set.',
        },
      },
      { say: 'Cash next, with extra pieces. Bank items and book items go on separate sides, and only the book side needs journal entries.' },
      {
        say: 'Marlow’s July statement. Work each side to a true balance. One check was written for $230 but booked as $320.',
        board: {
          title: 'Reconciliation, July 31',
          lines: [
            'Bank 8,420 + in transit 1,350 − checks out 2,010 = 7,760',
            'Books 7,830 − fee 25 − bounced check 140 + interest 5',
            'Check written 230, booked 320: add back 90',
            'Books: 7,830 − 25 − 140 + 5 + 90 = 7,760',
            'Both sides agree at $7,760',
          ],
        },
      },
      { say: 'A bounced check, called NSF, is a customer’s check the bank could not collect. The books must put the receivable back: debit receivables, credit cash.' },
      { say: 'The error is a transposition: 230 became 320. The gap, 90, divides evenly by nine. That is the first test when numbers do not tie.' },
      {
        say: 'Two traps to avoid. Do not make entries for deposits in transit or outstanding checks. And do not expense a bad debt a second time at the write-off.',
        board: {
          title: 'Receivables slips',
          lines: [
            'Entries for timing items that are bank-side only',
            'Expense booked again at the write-off',
            'Forgetting whether the allowance began as debit or credit',
            'Putting the bank’s fee on the bank side',
          ],
        },
      },
      {
        solve: {
          title: 'Reconciled cash',
          prompt: 'The bank balance is $8,420. Deposits in transit are $1,350. Outstanding checks are $2,010. What is the true cash balance?',
          answer: 7760,
          unit: 'dollars',
          accept: ['$7,760'],
          hints: [
            'Start from the bank balance. Deposits in transit will be added by the bank.',
            'Outstanding checks will be subtracted. 8,420 + 1,350 − 2,010.',
          ],
          solution: 'Adjusted bank balance = 8,420 + 1,350 − 2,010 = $7,760. The books should land at the same figure after their own entries.',
          after: '$7,760. If the books say anything else, find the difference.',
        },
      },
      {
        solve: {
          title: 'Allowance from an aging',
          prompt: 'Current $60,000 at 2%, 1–30 days past due $20,000 at 5%, over 30 days $10,000 at 20%. The allowance has a $1,100 credit balance. What is bad debt expense?',
          answer: 3100,
          unit: 'dollars',
          accept: ['$3,100'],
          hints: [
            'Find the target: 1,200 + 1,000 + 2,000.',
            'Target is $4,200. Subtract the $1,100 already there.',
          ],
          solution: 'Target = 60,000 × 2% + 20,000 × 5% + 10,000 × 20% = 1,200 + 1,000 + 2,000 = $4,200. Expense = 4,200 − 1,100 = $3,100.',
          after: '$3,100 brings the allowance to $4,200.',
        },
      },
      { pause: 'Any questions so far? The debit-or-credit starting balance is the part that trips people, so ask if you are unsure how it changes the expense.' },
      {
        explain: {
          ask: 'Explain why a write-off does not reduce profit when it happens, and where the cost of the bad debt was recorded.',
          look: ['allowance', 'estimate', 'expense', 'net', 'earlier'],
          model: 'The expense was booked earlier, when the allowance was estimated. The write-off only moves the amount between the receivable and the allowance, so net receivables and profit do not change then.',
        },
      },
      { say: 'Next: inventory with a perpetual record, write-downs, and the way a counting error echoes into the next year.' },
    ],
    recap: [
      'An aging schedule applies a higher rate to older invoices; the total is the target allowance.',
      'Bad debt expense = target allowance minus the allowance’s credit balance (plus a debit balance).',
      'A write-off moves cost between receivable and allowance with no new expense; a recovery reverses it first.',
      'Reconcile each side to one balance; transposed digits leave a gap divisible by nine.',
    ],
    words: [
      { term: 'aging schedule', means: 'receivables sorted by how long past due, each bucket with its own rate' },
      { term: 'write-off', means: 'removing a receivable you will not collect, against the allowance' },
      { term: 'recovery', means: 'cash collected on an account that was written off' },
      { term: 'NSF check', means: 'a check returned unpaid because the account lacked funds' },
      { term: 'deposit in transit', means: 'cash the books have counted that the bank has not yet recorded' },
      { term: 'outstanding check', means: 'a check the books have counted that the bank has not yet paid' },
      { term: 'transposition', means: 'a slip of swapped digits; the error divides evenly by nine' },
    ],
    homework: {
      deed: 'Build an aging schedule in a spreadsheet and test it',
      how: '1. Open Excel or Google Sheets. 2. Type ten made-up invoices with amounts and due dates spread over the last 90 days. 3. Add a column with =TODAY()-duedate for days past due, and a second column that puts each invoice in a bucket: current, 1–30, 31–60 or over 60. 4. Pick a rate for each bucket, total the allowance, and write one line on how much you would expect to lose. 5. Save the file.',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'acct201-7',
    title: 'Inventory practice: perpetual cards and write-downs',
    minutes: 14,
    goals: [
      'Keep a perpetual cost record under FIFO and moving average',
      'Write inventory down to net realizable value when it loses value',
      'Trace how a counting error moves profit across two years',
    ],
    steps: [
      {
        say: 'Unit one found cost of goods sold once, at month end. Shops that track every sale keep a running card instead. Let us practice that.',
        board: {
          title: 'ACCT 201 · Inventory Practice',
          lines: [
            'Perpetual records: cost moves with every sale',
            'Write-downs when value falls below cost',
            'Counting errors travel across two years',
          ],
        },
      },
      { say: 'A perpetual system updates inventory and cost of goods sold at each sale. FIFO gives the same answer perpetual or periodic. Average cost does not.' },
      {
        say: 'Marlow’s tire card for the month. Keep the cost layers straight and everything else follows.',
        board: {
          title: 'Marlow’s tire card',
          lines: [
            'Begin: 100 tires at $10 = $1,000',
            'Buy: 100 at $12 = $1,200 → 200 units, $2,200',
            'Sell 120 · then buy 120 at $14 = $1,680',
            'Then sell 100 more',
            'Total cost available: $3,880',
          ],
        },
      },
      { say: 'FIFO, first sale: 100 tires at $10 and 20 at $12. That is $1,240, and 80 tires at $12, worth $960, stay on the card.' },
      { say: 'FIFO, second sale of 100 tires: the 80 at $12 first, then 20 of the newest at $14. That costs $960 plus $280, so $1,240 again.' },
      {
        say: 'Moving average recomputes the average cost after every purchase. Each sale then goes out at the current average.',
        board: {
          title: 'Moving average',
          lines: [
            'After buy 2: 200 units, $2,200, average $11',
            'Sell 120 at $11 = $1,320 → 80 left, $880',
            'Buy 120 at $14 → 200 units, $2,560, average $12.80',
            'Sell 100 at $12.80 = $1,280',
            'COGS $2,600 · ending 100 units, $1,280',
          ],
        },
      },
      { say: 'FIFO: COGS $2,480, ending inventory $1,400. Average: COGS $2,600, ending $1,280. Both add to $3,880. The method moves cost. It never makes any.' },
      {
        check: {
          ask: 'In a perpetual system using moving average, a new purchase arrives at a different price. What happens to the average cost per unit?',
          replies: ['It is recomputed from total cost over total units', 'It stays at the old average', 'It becomes the new purchase price', 'It resets to the oldest cost'],
          right: 0,
          why: 'The average blends old and new: total cost on hand divided by total units on hand. It changes with each purchase, not each sale.',
        },
      },
      { say: 'Write-downs. Inventory must not sit above what it can recover. In the U.S., FIFO and average inventory is carried at the lower of cost and NRV.' },
      {
        say: 'Net realizable value, NRV, is the expected selling price less the cost to finish and sell. If it is below cost, write the difference off.',
        board: {
          title: 'Lower of cost and NRV',
          lines: [
            'NRV = expected price − cost to sell',
            'Jackets: cost $90 each, 40 on hand',
            'Expected price $85, selling cost $10 → NRV $75',
            'Write-down: (90 − 75) × 40 = $600',
            'Dr Loss on write-down · Cr Inventory',
          ],
        },
      },
      { say: 'The write-down is booked when the value falls, not when the jackets sell. If prices rebound later, U.S. rules do not let you write them back up.' },
      { say: 'LIFO inventory keeps an older rule, lower of cost or market. Most small companies use FIFO or average, so NRV is the one you will meet most.' },
      { say: 'Last, counting errors. If ending inventory is too high, cost of goods sold is too low, and profit is too high that year.' },
      {
        say: 'The mistake does not stay put. Next year’s beginning inventory carries it forward, and the second year reverses it.',
        board: {
          title: 'Ending inventory overstated, year 1',
          lines: [
            'Year 1 ending inventory too high by $2,000',
            'Year 1: COGS too low, profit too high by $2,000',
            'Year 2: beginning inventory too high → COGS too high',
            'Year 2 profit too low by $2,000',
            'After year 2 the balance sheet is right again',
          ],
        },
      },
      {
        check: {
          ask: 'Ending inventory is understated by $3,000 in year 1 and the mistake is not repeated. What is the effect on year 1 profit before tax?',
          replies: ['Overstated by $3,000', 'Understated by $3,000', 'No effect', 'Understated by $6,000'],
          right: 1,
          why: 'Ending inventory too low means too much cost went to expense. COGS is overstated by $3,000, so profit is understated by $3,000.',
        },
      },
      {
        check: {
          ask: 'Goods shipped FOB shipping point on December 29 arrive on January 3. Who owns them on December 31?',
          replies: ['The seller', 'The buyer', 'The carrier', 'Nobody, until they arrive'],
          right: 1,
          why: 'Under FOB shipping point, ownership passes when the goods leave the seller. The buyer counts them as inventory even though they are on the truck.',
        },
      },
      {
        lab: {
          title: 'The perpetual cost card',
          at: 1,
          intro: 'Come over to the great ledgers. Tomas keeps a cost card for the tires. Let us post the month’s sales to it, one at a time.',
          steps: [
            { do: 'Post the first sale under FIFO', see: 'Tomas strikes the $10 layer and 20 units of the $12 layer. Cost to expense: $1,240. The card shows 80 tires at $12 left.' },
            {
              do: 'Post the second purchase',
              ask: 'After the purchase of 120 at $14, what is on the card?',
              replies: ['200 units: 80 at $12 and 120 at $14', '200 units, all at $14', '120 units at $14'],
              right: 0,
              why: 'The old $12 tires are still there. 80 × 12 = 960, plus 120 × 14 = 1,680, so $2,640 for 200 units.',
            },
            {
              do: 'Post the second sale of 100 units',
              ask: 'What does FIFO charge to expense?',
              replies: ['$1,400', '$1,240', '$1,280'],
              right: 1,
              why: 'The 80 tires at $12 go first, $960, then 20 at $14, $280. Total $1,240.',
            },
            { do: 'Compare with the moving-average card', see: 'The average card reads $1,280 for the same sale. Total cost is $3,880 either way. Only the split between expense and inventory differs.' },
          ],
          record: 'Say in your own words why FIFO and average cost can disagree even though every unit and every price is the same.',
          after: 'Same tires, same cash, two cost cards. That is why a company must say which method it uses.',
        },
      },
      {
        solve: {
          title: 'Cost of a sale at average cost',
          prompt: 'Begin: 50 units at $8. Buy 50 more at $12. Then sell 60 units. Using the average cost of all 100 units, what is the cost of the 60 sold?',
          answer: 600,
          unit: 'dollars',
          accept: ['$600'],
          hints: [
            'Total cost is 50 × 8 + 50 × 12. Divide by 100 units.',
            'The average is $10 a unit. Multiply by 60.',
          ],
          solution: 'Total cost = 400 + 600 = $1,000 for 100 units, so $10 each. Cost of 60 sold = 60 × 10 = $600. Ending: 40 units, $400.',
          after: '$600 to expense, $400 left on the shelf.',
        },
      },
      {
        solve: {
          title: 'Write-down to NRV',
          prompt: 'Marlow holds 25 rain jackets that cost $80 each. The expected price is $78, and it costs $8 to sell each one. What is the total write-down?',
          answer: 250,
          unit: 'dollars',
          accept: ['$250'],
          hints: [
            'NRV = expected price − cost to sell.',
            'NRV is $70, $10 under cost. Multiply by 25 jackets.',
          ],
          solution: 'NRV = 78 − 8 = $70 per jacket. Cost is $80, so the write-down is $10 × 25 = $250. Inventory is then carried at 25 × 70 = $1,750.',
          after: '$250 loss now, booked when the value fell.',
        },
      },
      { pause: 'Any questions so far? Perpetual average cost and the NRV write-down are the two pieces students most often tangle, so ask about either one.' },
      {
        note: {
          prompt: 'In your own words: why does a counting error in one year correct itself in the next?',
          example: 'Ending inventory in year 1 is beginning inventory in year 2. The same wrong number lowers profit in year 2 by what it raised in year 1, so after two years the totals match.',
        },
      },
      { say: 'Next: the machines and vans, partial years, changed estimates, and how to price something bought on installments.' },
    ],
    recap: [
      'A perpetual card updates cost at every sale; FIFO matches periodic FIFO, while average cost is recomputed at each purchase.',
      'Under U.S. GAAP, FIFO and average inventory is carried at the lower of cost and NRV; a write-down is not reversed later.',
      'An ending-inventory error flips profit in year 1 and back in year 2.',
      'FOB shipping point: the buyer owns the goods once they leave the seller.',
    ],
    words: [
      { term: 'perpetual inventory', means: 'a record that updates inventory and cost of goods sold at every sale' },
      { term: 'moving-average cost', means: 'average cost recomputed after each purchase' },
      { term: 'net realizable value', means: 'expected selling price less the cost to finish and sell' },
      { term: 'write-down', means: 'lowering an asset’s book value because it has lost value' },
      { term: 'cutoff', means: 'deciding which period a transaction belongs to' },
      { term: 'FOB shipping point', means: 'terms under which the buyer owns goods once they leave the seller' },
    ],
    homework: {
      deed: 'Keep a FIFO cost card for something you buy in bulk',
      how: '1. Pick something you buy more than once at different prices: printer paper, coffee, snacks, a cable. 2. Find two or three real receipts or order emails. 3. Make a cost card in a spreadsheet: each purchase with units and price. 4. Pretend you used up a set number of units and work out the cost used under FIFO. 5. Add one line on what you would do if the item went on sale below your cost. Save the file.',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'acct201-8',
    title: 'Depreciation practice: part years, new estimates, loans',
    minutes: 13,
    goals: [
      'Depreciate an asset bought partway through the year',
      'Change a depreciation estimate going forward without restating the past',
      'Price an asset bought on installments at the present value of its payments',
    ],
    steps: [
      {
        say: 'Unit one gave you three depreciation methods. Real assets are bought on October 1, not January 1, and their lives change. Today is practice.',
        board: {
          title: 'ACCT 201 · Depreciation Practice',
          lines: [
            'Part-year depreciation',
            'Changing an estimate',
            'Buying on installments',
          ],
        },
      },
      { say: 'Marlow buys a paint booth for $60,000 on October 1. Salvage value is $6,000, the life is six years, and the method is straight-line.' },
      {
        say: 'A full year costs $9,000. The first year holds only three months and the last holds the other nine. The total still equals the depreciable base.',
        board: {
          title: 'Part-year depreciation',
          lines: [
            '(60,000 − 6,000) ÷ 6 = $9,000 a year',
            'Year 1: 3 of 12 months → 9,000 × 3/12 = $2,250',
            'Years 2 to 6: $9,000 each',
            'Year 7: only 9 months → $6,750',
            'Total: 2,250 + 45,000 + 6,750 = $54,000',
          ],
        },
      },
      { say: 'Many companies use a convention, such as a full month for anything bought by the 15th. Whatever the rule, it is applied to every asset the same way.' },
      {
        check: {
          ask: 'A $24,000 machine with no salvage and a 4-year life is bought on April 1. What is straight-line depreciation for the first calendar year?',
          replies: ['$6,000', '$4,500', '$1,500', '$3,000'],
          right: 1,
          why: 'A full year is 24,000 ÷ 4 = $6,000. April to December is 9 months, so 6,000 × 9/12 = $4,500.',
        },
      },
      { say: 'Estimates change. Take a different machine, bought January 1 for $60,000 with $6,000 salvage and a six-year life. That is $9,000 a year.' },
      {
        say: 'After three years, book value is $33,000. Now the engineer says it will run five more years, and salvage is $3,000.',
        board: {
          title: 'Change in estimate',
          lines: [
            'Book value after 3 years: 60,000 − 27,000 = $33,000',
            'New estimate: 5 more years, salvage $3,000',
            'New depreciation: (33,000 − 3,000) ÷ 5 = $6,000',
            'Do NOT restate years 1 to 3',
            'The change starts this year and runs forward',
          ],
        },
      },
      { say: 'This is a change in estimate, handled going forward only. The old estimate was reasonable with what you knew, so you do not go back and fix it.' },
      { say: 'A real error, such as a wrong formula, is corrected back. A new method, like straight-line to declining balance, is also handled going forward.' },
      {
        check: {
          ask: 'Which is a change in estimate: learning a machine will last longer than planned, or finding that a wrong formula was used for three years?',
          replies: ['Both are changes in estimate', 'Neither is a change in estimate', 'Only the longer life; the formula is an error', 'Only the formula; the longer life is an error'],
          right: 2,
          why: 'New information about the future is a change in estimate, applied going forward. A formula that was wrong all along is an error, corrected back.',
        },
      },
      { say: 'Next, spending after the purchase. A repair keeps an asset working and is expensed. An improvement adds life or capacity and is capitalized.' },
      {
        say: 'Run the test on each item. Does it only keep the asset as it was, or does it make it last longer or do more?',
        board: {
          title: 'Repair or improvement?',
          lines: [
            'Oil change on the delivery van → expense',
            'New tires to keep it running → expense',
            'Engine adding three years of life → capitalize',
            'Shelving that raises capacity → capitalize',
          ],
        },
      },
      { say: 'Last, installments. Marlow buys a van and pays $5,000 at the end of each year for four years. The van’s cost is the present value of the payments.' },
      {
        say: 'You met present value in unit one. Use the annuity factor for 8% and four years. The payments total $20,000, but the cost is far less.',
        board: {
          title: 'Cash price of the van',
          lines: [
            '8%, four payments of $5,000 at year ends',
            'Annuity factor (8%, 4 years) = 3.3121',
            'Cost = 5,000 × 3.3121 ≈ $16,561',
            'Year-1 interest = 8% × 16,561 ≈ $1,325',
            '$20,000 paid − $16,561 cost = $3,439 interest in all',
          ],
        },
      },
      { say: 'The interest part of each payment shrinks every year, because the balance owed shrinks. That is why you cannot just record all $20,000 as the cost.' },
      {
        check: {
          ask: 'A truck is bought for four annual payments of $10,000, and the interest rate is 6%. At what amount is the truck recorded?',
          replies: ['$40,000, the sum of the payments', '$10,000, the first payment', '$34,651, the present value of the payments', '$25,000, the average payment'],
          right: 2,
          why: 'An installment purchase is recorded at the present value of its payments, 10,000 × 3.4651 = $34,651. The rest is interest.',
        },
      },
      {
        solve: {
          title: 'Changing the life',
          prompt: 'A machine bought for $40,000, no salvage, with an 8-year life has run 2 years on straight-line. It now looks good for 6 more years, still no salvage. What is the new yearly depreciation?',
          answer: 5000,
          unit: 'dollars',
          accept: ['$5,000'],
          hints: [
            'Find book value first: two years at 40,000 ÷ 8.',
            'Book value is 30,000. Spread it over the 6 remaining years.',
          ],
          solution: 'Old depreciation = 40,000 ÷ 8 = $5,000 a year. After 2 years, book value = 40,000 − 10,000 = $30,000. New depreciation = 30,000 ÷ 6 = $5,000.',
          after: '$5,000 again. A new estimate, no restating.',
        },
      },
      {
        solve: {
          title: 'Cost of an installment purchase',
          prompt: 'Marlow buys a trailer and will pay $3,000 at the end of each year for 5 years at 6%. The annuity factor is 4.2124. At what amount is the trailer recorded?',
          answer: 12637.2,
          tolerance: 2,
          unit: 'dollars',
          accept: ['$12,637', '12637.20'],
          hints: [
            'The cost is the present value of the payments, not their sum.',
            'Multiply the payment by the annuity factor: 3,000 × 4.2124.',
          ],
          solution: 'Cost = present value = 3,000 × 4.2124 = $12,637.20. Payments total $15,000, so $2,362.80 of what is paid is interest over the five years.',
          after: '$12,637 on the balance sheet, the rest is interest to come.',
        },
      },
      { pause: 'Any questions so far? Changing an estimate and pricing an installment purchase use different ideas, so ask if either feels shaky.' },
      {
        note: {
          prompt: 'Write the steps you follow when an asset’s remaining life changes, in your own words.',
          example: 'Find book value now. Decide the new remaining life and salvage. Divide book value minus salvage by the remaining life. Start this year, and do not touch earlier years.',
        },
      },
      { say: 'That closes the practice unit. Next you step into the job: a month-end close for a small client, with real tools and a real deadline.' },
    ],
    recap: [
      'Part-year depreciation is the full-year amount times months over twelve; the last year picks up the rest.',
      'A change in estimate is spread forward: (book value − new salvage) ÷ remaining life. An error is corrected back.',
      'Repairs are expensed; improvements that add life or capacity are capitalized.',
      'An installment purchase is recorded at the present value of its payments, and the rest is interest.',
    ],
    words: [
      { term: 'convention', means: 'a standard rule, such as a full month for purchases by the 15th' },
      { term: 'change in estimate', means: 'a new view of the future, applied going forward only' },
      { term: 'prospective', means: 'applied to the current and later periods, not to the past' },
      { term: 'repair', means: 'spending that keeps an asset working as it was; an expense' },
      { term: 'improvement', means: 'spending that adds life or capacity; capitalized' },
      { term: 'installment purchase', means: 'a purchase paid in equal payments over time' },
    ],
    homework: {
      deed: 'Depreciate something you own, then change its life',
      how: '1. Pick something you own that you paid for: a phone, laptop or bike. 2. In a spreadsheet, enter its cost, a salvage value and a life in years. 3. Make a straight-line table by year, then a double-declining-balance table beside it. 4. After year 2, pretend you will keep it two years longer and recompute the going-forward depreciation. 5. Write one line comparing the methods. Save the file.',
    },
  },
  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'acct201-9',
    title: 'On the job: the month-end close for a small client',
    minutes: 14,
    goals: [
      'Work a month-end close checklist from bank reconciliation to statements',
      'Post the adjusting entries a close needs and see their effect on profit',
      'Tell a client the result in a short email and hold the line on honest estimates',
    ],
    steps: [
      {
        say: 'Welcome to the job. You are a junior accountant at a small firm. Your client, Dana Marlow, wants October’s statements by the tenth.',
        board: {
          title: 'ACCT 201 · On the Job: The Close',
          lines: [
            'The client: Dana Marlow, owner of Marlow Cycles',
            'Your job: October’s numbers by the 10th',
            'Tools: bookkeeping software, a spreadsheet, a checklist',
          ],
        },
      },
      { say: 'Firms like yours use bookkeeping software, often QuickBooks Online, with a bank feed, plus Excel or Google Sheets for the schedules.' },
      { say: 'The software records only what it is told. The close is the routine that makes the numbers true, done in the same order every month.' },
      {
        say: 'Here is the checklist. Each step leaves a trail: a printout, a schedule, a support file you can point to if anyone asks.',
        board: {
          title: 'The month-end close checklist',
          lines: [
            '1. Reconcile bank and card accounts',
            '2. Review receivables and write-offs',
            '3. Count or confirm inventory',
            '4. Post adjusting entries',
            '5. Run the trial balance, then the statements',
          ],
        },
      },
      { say: 'Say the bank rec ties out and the receivables are reviewed. October profit before adjustments is $14,200. Five adjustments are still missing.' },
      {
        say: 'You have the support for each one. Notice that some raise profit and some lower it.',
        board: {
          title: 'October adjustments',
          lines: [
            'Unearned plan revenue now earned: +600 revenue',
            'October insurance, never booked: −200',
            'Wages earned but unpaid at Oct 31: −900',
            'Depreciation on shop equipment: −1,000',
            'Bad debt estimate from the aging: −350',
          ],
        },
      },
      { say: 'Start at $14,200. Add the $600. Subtract $200, $900, $1,000 and $350. Adjusted profit is $12,350, not the $14,200 the software first showed.' },
      {
        check: {
          ask: 'A $2,400 insurance bill was paid August 1 for 12 months and booked to Prepaid Insurance. What is the monthly adjusting entry?',
          replies: ['$2,400 expense', '$200 expense', '$0, nothing is due', '$600 expense'],
          right: 1,
          why: '2,400 ÷ 12 = $200 a month. Debit Insurance Expense $200 and credit Prepaid Insurance $200, every month of the policy.',
        },
      },
      { say: 'After the entries comes the trial balance. Total debits must equal total credits. If they do not, the close is not done, whatever the deadline says.' },
      {
        check: {
          ask: 'Wages of $900 have been earned by staff but will be paid in November. What is the adjusting entry at October 31?',
          replies: ['Debit Wages Expense, credit Wages Payable $900', 'Debit Wages Payable, credit Cash $900', 'Debit Cash, credit Wages Expense $900', 'No entry until it is paid'],
          right: 0,
          why: 'The work was done in October, so the expense belongs in October. The unpaid amount is a liability, Wages Payable, until the cash goes out.',
        },
      },
      { say: 'Now the human side. Dana says: “The bank reviews my numbers this week. Skip the bad debt entry so my profit looks stronger.”' },
      { say: 'You say no, kindly. The estimate comes from Marlow’s own history, and leaving it out makes the statements wrong. Your name is on this work.' },
      {
        say: 'These are the standards you work under. They are not red tape. They are why a bank or a buyer will trust what you hand over.',
        board: {
          title: 'Rules of the road',
          lines: [
            'Estimates follow evidence and are used every month',
            'Never change a number to hit a target',
            'Keep support for every entry',
            'Whoever records cash should not also deposit it',
            'When unsure, ask a senior before you post',
          ],
        },
      },
      {
        check: {
          ask: 'The owner asks you to skip a justified bad debt entry so the bank sees higher profit. What is the right response?',
          replies: ['Skip it this once and fix it next month', 'Book half of it as a compromise', 'Explain that history supports it, book it, and tell your senior', 'Move the amount into inventory so profit is unaffected'],
          right: 2,
          why: 'An estimate based on evidence is not optional. Shading it to please a lender is misleading, and you tell your senior so the firm is not surprised.',
        },
      },
      {
        lab: {
          title: 'Working the close folder',
          at: 2,
          intro: 'Come over to the vault door. The firm keeps client files here, and the Marlow close folder is open on the shelf.',
          steps: [
            { do: 'Open the folder', see: 'A checklist with five lines and a trial balance. Four lines are ticked. The fifth, post adjusting entries, is blank, and the trial balance has not been run since.' },
            {
              do: 'Read the trial balance',
              ask: 'Debits are $184,300 and credits are $184,030. What does that mean for the close?',
              replies: ['It is fine; the gap is small', 'Something is wrong; find it before the statements', 'Add $270 to any credit account to match'],
              right: 1,
              why: 'A trial balance must balance exactly. A plug hides the error. The gap, 270, divides by nine, so look for swapped digits first.',
            },
            { do: 'Hunt the gap', see: 'You find a credit of $630 that was posted as $360. The difference is 270. Fixed, debits and credits both read $184,300.' },
            {
              do: 'Choose your email’s opening line',
              ask: 'Which line should open the email that carries the statements to Dana?',
              replies: ['October profit is $12,350. Here is what changed from $14,200.', 'Here are the numbers; let me know if you have questions.', 'Profit looks great; no need to read the details.'],
              right: 0,
              why: 'Lead with the headline number and what moved it. A busy owner reads the first line and may read nothing else.',
            },
          ],
          record: 'Write the first two sentences of your email to Dana: the result, then the biggest reason it moved.',
          after: 'Checklist, trial balance, honest estimate, clear email. That is a close.',
        },
      },
      {
        solve: {
          title: 'Adjusted profit',
          prompt: 'Profit before adjustments is $14,200. Adjustments: +$600 revenue earned, −$200 insurance, −$900 wages, −$1,000 depreciation, −$350 bad debt. What is adjusted profit?',
          answer: 12350,
          unit: 'dollars',
          accept: ['$12,350'],
          hints: [
            'Add what raises profit, then subtract each expense.',
            '14,200 + 600 = 14,800. Then take off 200, 900, 1,000 and 350.',
          ],
          solution: '14,200 + 600 − 200 − 900 − 1,000 − 350 = $12,350. Revenue adjustments raise profit and expense adjustments lower it.',
          after: '$12,350, a number Dana can defend to a bank.',
        },
      },
      {
        solve: {
          title: 'Prepaid insurance balance',
          prompt: 'A $3,600 insurance premium was paid January 1 for 12 months and booked to Prepaid Insurance. After the October adjusting entry, what is the Prepaid Insurance balance?',
          answer: 600,
          unit: 'dollars',
          accept: ['$600'],
          hints: [
            'The monthly cost is 3,600 ÷ 12. Ten months have been used.',
            'Used so far: 10 × 300 = 3,000. What is left of the 3,600?',
          ],
          solution: 'Monthly insurance = 3,600 ÷ 12 = $300. Through October, ten months = $3,000 expensed. Prepaid balance = 3,600 − 3,000 = $600, two months to go.',
          after: '$600 left, two months of cover still unused.',
        },
      },
      { pause: 'Any questions so far? Think of it from Dana’s side as well as the accountant’s, and ask about either one.' },
      {
        explain: {
          ask: 'Explain to Dana, in plain words, why October’s profit dropped from $14,200 to $12,350.',
          look: ['adjustments', 'wages', 'depreciation', 'earned', 'accurate'],
          model: 'The first number left out costs that belong to October: wages earned but not paid, depreciation, October’s insurance and bad debts. We also counted $600 of service revenue earned. The new number is a far more accurate October profit.',
        },
      },
      { say: 'Next case: the year-end aging report, where you build the schedule in a spreadsheet and call the allowance with judgment.' },
    ],
    recap: [
      'A close is a checklist done in the same order every month, with a support trail for every step.',
      'Adjusting entries make the month’s revenue and expense true; the trial balance must balance exactly, with no plugs.',
      'Estimates follow evidence. Never shade one to please a lender or hit a target.',
      'Lead a client’s email with the headline number and the reason it moved.',
    ],
    words: [
      { term: 'month-end close', means: 'the routine that makes a month’s books complete and correct' },
      { term: 'adjusting entry', means: 'an entry at period end that puts revenue and expense in the right period' },
      { term: 'trial balance', means: 'a list of every account’s balance, with debits equal to credits' },
      { term: 'accrued wages', means: 'wages earned by staff but not yet paid, a liability' },
      { term: 'support', means: 'the paper or file behind an entry, such as an invoice or a schedule' },
      { term: 'segregation of duties', means: 'splitting tasks so no one person can both do and hide an error or theft' },
    ],
    homework: {
      deed: 'Write and run a month-end checklist for your own money',
      how: '1. Choose a real activity with money in and out: your budget, a side job, or a club you help with. 2. Write a five-to-eight-line close checklist for one month (reconcile the account, list what is owed to you and by you, note prepaid and unpaid items, set aside depreciation on anything big). 3. Run the checklist once for last month and tick each line. 4. Write a two-sentence summary email to yourself or the person involved. Save the checklist and the summary.',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'acct201-10',
    title: 'On the job: an aging report and a collections note',
    minutes: 13,
    goals: [
      'Build an aging in a spreadsheet and tie it to the ledger',
      'Set the allowance using history and judgment about a specific customer',
      'Write a firm, polite collections note and keep your estimates honest',
    ],
    steps: [
      {
        say: 'New client: Alder & Finch Supply, a restaurant-supply wholesaler. Your boss is the controller, Lena Ruiz. It is the week after year end.',
        board: {
          title: 'ACCT 201 · On the Job: Receivables',
          lines: [
            'Client: Alder & Finch Supply, a wholesaler',
            'Boss: Lena Ruiz, the controller',
            'Task: the year-end aging and the allowance',
          ],
        },
      },
      { say: 'Lena emails: “Export the open invoices, age them as of December 31, and tell me what the allowance should be.” That is a normal Monday.' },
      { say: 'The accounting system exports a CSV file of open invoices: customer, invoice number, amount, due date. You open it in Excel or Google Sheets.' },
      {
        say: 'Four spreadsheet tools do nearly all of the work. Learn them once and every aging you meet will be a ten-minute job.',
        board: {
          title: 'The aging sheet',
          lines: [
            'Days past due = report date − due date',
            '=DATE(2026,12,31)-D2 for the days in row 2',
            'IF puts each row in a bucket: current, 1–30, 31–60, 61+',
            'SUMIFS adds the dollars in each bucket',
            'A pivot table does the same in a few clicks',
          ],
        },
      },
      {
        say: 'Six open invoices at December 31. Harbor Grill’s $4,200 is not due until January 10, so it is current.',
        board: {
          title: 'Open invoices, December 31',
          lines: [
            'Current: Harbor Grill 4,200',
            '1–30: Pike Street 2,800 (11 days) · Delta Deli 3,000 (26)',
            '31–60: Oak & Ember 6,500 (36 days past due)',
            '61+: Pike Street 1,500 (61) · Harbor Grill 2,000 (92)',
            'Total $20,000',
          ],
        },
      },
      { say: 'The buckets add to $20,000, and that must equal accounts receivable in the ledger. If it does not, stop and find out why before going on.' },
      {
        check: {
          ask: 'Your aging totals $20,300, but the ledger’s accounts receivable shows $20,000. What do you do?',
          replies: ['Use the aging total and move on', 'Use the ledger and ignore the aging', 'Add $300 to the allowance', 'Find the $300 difference before relying on either'],
          right: 3,
          why: 'Two records of the same asset must agree. A gap might be a missing invoice, a mispost or an unrecorded payment, and the allowance is only as good as the aging.',
        },
      },
      { say: 'Rates come from history, not hunches: the share of each bucket that was never collected over past years. Here they are 1%, 5%, 15% and 40%.' },
      {
        say: 'Apply each rate to its bucket and add. That is the statistical answer, before any judgment.',
        board: {
          title: 'Allowance from the aging',
          lines: [
            '4,200 × 1% = 42',
            '5,800 × 5% = 290',
            '6,500 × 15% = 975',
            '3,500 × 40% = 1,400',
            'Target allowance: $2,707',
          ],
        },
      },
      { say: 'The allowance has a $1,200 credit balance, so expense would be 2,707 − 1,200 = $1,507. But a good staff accountant does not stop at the formula.' },
      {
        check: {
          ask: 'Pike Street Café has one invoice 11 days late and another 61 days late. Why look at the customer and not only the buckets?',
          replies: ['It does not matter; buckets are enough', 'Only the newest invoice counts', 'A customer far behind on one invoice may be a risk on all of them', 'Customers with two invoices are always written off'],
          right: 2,
          why: 'Buckets are averages. Looking at the customer shows patterns, such as one that pays old bills slowly, that a rate cannot see.',
        },
      },
      { say: 'Oak & Ember owes $6,500, 36 days late. You phone the sales rep, who says the restaurant closed in November. That is news.' },
      { say: 'That is a specific loss, not a statistical one. Reserve that invoice in full and age the rest at the usual rates.' },
      {
        say: 'The new target is higher. Notice that one fact moved the answer from $2,707 to $8,232.',
        board: {
          title: 'Judgment applied',
          lines: [
            'Oak & Ember reserved in full: 6,500',
            'Current 4,200 × 1% = 42',
            '1–30 days 5,800 × 5% = 290',
            '61+ days 3,500 × 40% = 1,400',
            'Target allowance: $8,232',
          ],
        },
      },
      { say: 'Expense is 8,232 less the $1,200 already there, so $7,032. Net receivables are $20,000 less $8,232, which is $11,768.' },
      {
        check: {
          ask: 'The sales rep tells you a customer owing $5,000 has closed. How should the allowance change?',
          replies: ['Remove the customer from the books silently', 'Not at all; stay with the percentages', 'Reserve every account at 100%', 'Reserve that account specifically and age the rest as usual'],
          right: 3,
          why: 'Known facts about a specific account beat averages. Reserve it, keep the rest on the historical rates, and note the source in your support.',
        },
      },
      { say: 'The ethics are plain. Set the allowance on evidence. Not low to flatter profit, and not high to save profit for a later year. Both are manipulation.' },
      {
        say: 'Last, the collections note for Pike Street’s old invoice. Keep it friendly, specific and honest, with a clear way to pay.',
        board: {
          title: 'A collections note',
          lines: [
            'Subject: Invoice 4417, $1,500, was due October 31',
            'Lead with the facts, never a threat or blame',
            'Offer a way: a call, a payment link, a payment plan',
            'Keep a copy in the account’s file',
            'Consumer debts are regulated: follow your firm’s policy',
          ],
        },
      },
      {
        solve: {
          title: 'Allowance with a closed customer',
          prompt: 'Current invoices are $50,000 at 1%. 1–30 days past due is $20,000 at 5%. One $8,000 invoice belongs to a customer that closed and is reserved in full. What is the target allowance?',
          answer: 9500,
          unit: 'dollars',
          accept: ['$9,500'],
          hints: [
            'Apply the rates to the two buckets. The closed customer is its own line.',
            '500 + 1,000 = 1,500. Add the full $8,000.',
          ],
          solution: 'Current: 50,000 × 1% = $500. 1–30 days: 20,000 × 5% = $1,000. Closed customer reserved in full: $8,000. Target = 500 + 1,000 + 8,000 = $9,500.',
          after: '$9,500, with the closed customer’s loss counted in full.',
        },
      },
      {
        solve: {
          title: 'Days past due',
          prompt: 'A $2,000 invoice was due on November 18. As of December 31, how many days past due is it?',
          answer: 43,
          unit: 'days',
          hints: [
            'Count the days left in November after the 18th.',
            'November has 30 days: 12 days left, then add all 31 days of December.',
          ],
          solution: 'From November 18 to November 30 is 12 days. Add December’s 31 days. 12 + 31 = 43 days past due, so it sits in the 31–60 bucket.',
          after: '43 days, the 31–60 bucket.',
        },
      },
      { pause: 'Any questions so far? Ask about the spreadsheet formulas, the judgment call or how the note should sound.' },
      {
        explain: {
          ask: 'Write the email to Lena in your own words: the allowance number, the main reason for it, and what backs it up.',
          look: ['allowance', 'Oak & Ember', 'closed', 'history', 'support'],
          model: 'The recommended allowance is $8,232 on $20,000 of receivables. It reserves Oak & Ember’s $6,500 in full because the restaurant closed, and the rest at our historical rates. The aging sheet and my call notes are attached.',
        },
      },
      { say: 'Next case: the year-end inventory count, where Beatrix watches you count and tests whether the paper trail holds.' },
    ],
    recap: [
      'An aging sheet uses days past due, buckets and SUMIFS or a pivot table, and its total must tie to the ledger.',
      'Rates come from history; specific facts about a customer override the average.',
      'Allowance expense = target allowance minus the credit balance already held.',
      'A good collections note is factual, courteous and clear about how to pay; estimates are never shaded either way.',
    ],
    words: [
      { term: 'control account', means: 'the general ledger total that a detailed list must agree with' },
      { term: 'CSV file', means: 'a plain text export of a table, opened in a spreadsheet' },
      { term: 'pivot table', means: 'a spreadsheet tool that groups and totals rows by a chosen column' },
      { term: 'specific reserve', means: 'an allowance set aside for one account you know is in trouble' },
      { term: 'collections note', means: 'a polite written reminder asking a customer to pay an overdue bill' },
    ],
    homework: {
      deed: 'Age twelve invoices with SUMIFS and write the collections note',
      how: '1. In Excel or Google Sheets, type twelve made-up invoices: customer, amount, due date. 2. Compute days past due with a date formula and bucket each row with IF. 3. Use SUMIFS or a pivot table to total each bucket, and check the total against your own control figure. 4. Pick rates, compute the allowance, and mark one invoice as a closed customer reserved in full. 5. Write a three-sentence collections note for the oldest invoice. Save the sheet and the note.',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'acct201-11',
    title: 'On the job: the year-end count and the audit trail',
    minutes: 14,
    goals: [
      'Take part in a physical count and reconcile it to the books',
      'Find shrinkage and cutoff errors and record the entry',
      'Follow an audit trail and report what you found in a short memo',
    ],
    steps: [
      {
        say: 'Today you are on the count team at Alder & Finch’s warehouse. An outside auditor, Beatrix, will watch how you do it.',
        board: {
          title: 'ACCT 201 · On the Job: The Count',
          lines: [
            'Client: Alder & Finch, warehouse count Dec 31',
            'Your role: count team, then reconciler',
            'Papers: count tags, receiving reports, a stock report',
          ],
        },
      },
      { say: 'Even with a perpetual system, companies count physically at least once a year. The software records what should be there. The count finds what is.' },
      {
        say: 'Good counts are planned. These rules exist so no unit is counted twice or missed, and so nobody can quietly tidy the answer.',
        board: {
          title: 'Before the count',
          lines: [
            'Prenumbered count tags, every one accounted for',
            'Teams of two: one counts, one records',
            'Counters are not the people who keep the stock',
            'Stop receiving and shipping, or log every move',
            'Mark damaged or old stock as such',
          ],
        },
      },
      { say: 'Each tag shows the item, location, quantity and the counters’ initials. A second person recounts a sample. Differences are noted, never erased.' },
      { say: 'The team’s count, at cost, is $179,200. The stock report says $184,000 but omits a $6,000 shipment: FOB shipping point, shipped December 29.' },
      {
        say: 'That shipment is Alder & Finch’s on December 31, though it is still on a truck. Add it to the books and to accounts payable, then compare.',
        board: {
          title: 'Reconciling count to books',
          lines: [
            'Stock report 184,000',
            '+ goods in transit, FOB shipping point 6,000',
            '= Book inventory 190,000',
            'Count 179,200 + goods in transit 6,000 = 185,200',
            'Difference: 4,800 = shrinkage',
          ],
        },
      },
      { say: 'Shrinkage is stock lost to theft, damage, spoilage or miscounting. Here it is $4,800, about 2.5% of book. The entry cuts the books to the real stock.' },
      { say: 'Debit cost of goods sold, or a shrinkage account, $4,800. Credit inventory $4,800. Profit falls, and the balance sheet shows the true stock.' },
      {
        check: {
          ask: 'The count is $4,800 below the books. What is the adjusting entry?',
          replies: ['Debit Inventory, credit COGS $4,800', 'Debit COGS, credit Inventory $4,800', 'Debit Cash, credit Inventory $4,800', 'No entry; the books are right and the count is wrong'],
          right: 1,
          why: 'The stock is gone, so inventory falls by $4,800 and the cost goes to expense. Trusting the books over a careful count ignores the evidence.',
        },
      },
      { say: 'Cutoff is the other danger. If last-minute receipts or shipments fall in the wrong year, inventory and profit are both wrong. Auditors test it first.' },
      {
        check: {
          ask: 'Goods bought FOB shipping point left the supplier December 30 and reached the dock January 2. How are they treated at December 31?',
          replies: ['Included as goods in transit', 'Left out of December inventory', 'Counted as January sales', 'Returned to the vendor'],
          right: 0,
          why: 'Under FOB shipping point the buyer owns the goods once they ship. They belong in December inventory and payables, even though no one counted them.',
        },
      },
      {
        say: 'Beatrix follows documents, not hunches. One purchase leaves four pieces of paper, and she checks that the four tell the same story.',
        board: {
          title: 'The audit trail',
          lines: [
            'Purchase order: who asked for the goods',
            'Receiving report: what arrived, and when',
            'Vendor invoice: what was billed',
            'Payment: what left the bank',
            'All four match in item, amount and date',
          ],
        },
      },
      { say: 'When a link is missing, that is where she digs. A bill with no receiving report might mean goods never came, or a purchase nobody approved.' },
      { say: 'The honest rules: count what is there, not what should be. Never fill a blank tag to make a total work. Report theft or pressure to your supervisor.' },
      { say: 'Then you write the controller a short memo: the count, the shrinkage rate, the cutoff items found, and a suggestion.' },
      { say: 'A good suggestion is cycle counts: a few fast-moving items every week. Finding a $200 problem in March beats finding a $4,800 one in December.' },
      {
        check: {
          ask: 'During the count, a tag for a pallet is blank and the total is $300 short of the books. What do you do?',
          replies: ['Fill in the tag so it matches the books', 'Leave the pallet out and say nothing', 'Count the pallet, write the real count and initial it', 'Ask the warehouse manager what number to write'],
          right: 2,
          why: 'The count must show what is there. Writing the books’ number, or one a manager suggests, defeats the whole point of counting.',
        },
      },
      {
        lab: {
          title: 'Walking the count with the auditor',
          at: 2,
          intro: 'Come over to the vault door. Beatrix has the warehouse tags and the paper trail spread out. Let us walk it as she would.',
          steps: [
            { do: 'Test a random tag', see: 'Beatrix pulls tag 118: 26 bike pumps at $14 each. You count the shelf yourself and find 24 pumps.' },
            {
              do: 'Decide what to write',
              ask: 'What is the right move on tag 118?',
              replies: ['Record 24 on a recount line, initialed, and keep the 26 visible', 'Leave 26, because tags are final', 'Erase the 26 and write 24'],
              right: 0,
              why: 'Corrections are shown, not hidden. The two-pump gap, $28, goes on the difference list for the controller.',
            },
            { do: 'Pull a purchase to trace', see: 'An invoice for $3,150 of pedal sets. There is a purchase order and a vendor invoice, but no receiving report.' },
            {
              do: 'Judge the missing paper',
              ask: 'What does the missing receiving report suggest?',
              replies: ['Nothing; the invoice is enough', 'The goods may not have arrived; ask before the bill is paid', 'The invoice is certainly fake'],
              right: 1,
              why: 'Only a receiving report proves goods came in. It does not prove fraud, but it is exactly the question to ask before paying.',
            },
          ],
          record: 'Name one document in the audit trail and say what it proves that the others do not.',
          after: 'Counts and paper trails are how a number earns trust.',
        },
      },
      {
        solve: {
          title: 'Count plus goods in transit',
          prompt: 'The count team’s total is $64,000. Goods bought FOB shipping point worth $2,500 are on a truck and were not counted. What is correct ending inventory, assuming nothing else?',
          answer: 66500,
          unit: 'dollars',
          accept: ['$66,500'],
          hints: [
            'Under FOB shipping point, who owns the goods on the truck?',
            'The buyer does. Add them to the count: 64,000 + 2,500.',
          ],
          solution: 'The buyer owns goods shipped FOB shipping point, so they belong in inventory though uncounted. 64,000 + 2,500 = $66,500.',
          after: '$66,500, with the truck’s goods included.',
        },
      },
      {
        solve: {
          title: 'Shrinkage',
          prompt: 'A warehouse’s book inventory is $90,000. The count, plus goods in transit it owns, comes to $87,300. How much is shrinkage?',
          answer: 2700,
          unit: 'dollars',
          accept: ['$2,700'],
          hints: [
            'Shrinkage is the book figure less what is really there.',
            '90,000 − 87,300.',
          ],
          solution: 'Shrinkage = book − actual = 90,000 − 87,300 = $2,700. Entry: Dr COGS (or Shrinkage) 2,700, Cr Inventory 2,700.',
          after: '$2,700 to expense and out of inventory.',
        },
      },
      { pause: 'Any questions so far? Ask about the count rules, the in-transit goods or what the auditor is looking for.' },
      {
        explain: {
          ask: 'Explain why a company with a perpetual inventory system still does a physical count.',
          look: ['perpetual', 'should', 'actual', 'shrinkage', 'theft', 'errors'],
          model: 'A perpetual system shows what the records say should be there. Theft, damage, spoilage and errors make the real stock differ, and only a physical count finds that, so the books can be adjusted to the actual amount.',
        },
      },
      { say: 'Next case: fixed assets, a written capitalization policy and the asset register that keeps them straight.' },
    ],
    recap: [
      'A physical count finds what is actually on hand; tags are prenumbered, counted in pairs and corrected openly.',
      'Reconcile the count to the books, including goods in transit the buyer owns; the gap is shrinkage, expensed with a credit to inventory.',
      'The audit trail is order, receiving report, invoice and payment; a missing link is where questions start.',
      'Report the count, shrinkage rate and cutoff items in a short memo, and suggest cycle counts.',
    ],
    words: [
      { term: 'physical count', means: 'counting the goods on hand to check the records' },
      { term: 'shrinkage', means: 'inventory lost to theft, damage, spoilage or miscounting' },
      { term: 'cutoff test', means: 'a check that transactions near year end fall in the right period' },
      { term: 'audit trail', means: 'the chain of documents that supports one transaction' },
      { term: 'cycle count', means: 'counting a few items often instead of everything once a year' },
      { term: 'count tag', means: 'a numbered slip that records what was counted at one spot' },
    ],
    homework: {
      deed: 'Count ten things you keep in stock and reconcile them',
      how: '1. Choose ten items you stock at home, such as pantry goods, school supplies or tools you own. 2. Write down what your records or last shopping list say you should have. 3. Count each one yourself, then compare. 4. List every difference and your best explanation: used, lost, miscounted or never bought. 5. Write a short memo of three sentences: the total difference, the biggest cause and one habit you will change. Save the list and memo.',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'acct201-12',
    title: 'On the job: fixed assets, policy and the asset register',
    minutes: 13,
    goals: [
      'Apply a capitalization policy to a stack of invoices',
      'Keep an asset register and compute its first-year depreciation',
      'Resist pressure to capitalize costs that should be expensed',
    ],
    steps: [
      {
        say: 'Back to Marlow. Dana bought several things in the fourth quarter and sent you the invoices. Your task: decide what is an asset and what is an expense.',
        board: {
          title: 'ACCT 201 · On the Job: Fixed Assets',
          lines: [
            'Client: Marlow Cycles, fourth-quarter purchases',
            'Task: capitalize or expense, then update the register',
            'Tools: a written policy, an asset register in Excel',
          ],
        },
      },
      { say: 'You do not decide by feel. The firm has a capitalization policy, a written rule. Marlow’s: capitalize anything over $2,500 that lasts over a year.' },
      {
        say: 'Here is the pile of invoices. Test each one against the policy and against the repair-or-improvement question from last unit.',
        board: {
          title: 'The invoices',
          lines: [
            'Paint booth $14,800, lasts 7 years',
            'Laptop $1,900, lasts 3 years',
            'Air compressor $3,200, lasts 5 years',
            'Van brake repair $420',
            'Van engine overhaul $4,500, adds two years of life',
          ],
        },
      },
      { say: 'The booth is an asset. The laptop is not: it is under the threshold, so it is expensed even though it lasts years. A threshold keeps the books clean.' },
      { say: 'The compressor is an asset. The brakes are a repair, an expense. The engine overhaul adds life, so it is capitalized and depreciated.' },
      { say: 'Capitalized: 14,800 + 3,200 + 4,500 = $22,500. Expensed: 1,900 + 420 = $2,320. Together that is the $24,820 Dana spent.' },
      {
        check: {
          ask: 'Marlow capitalizes items over $2,500 that last more than a year. A $2,200 printer expected to last five years is bought. What is the treatment?',
          replies: ['Capitalize it; it lasts five years', 'Expense it; it is under the threshold', 'Capitalize half of it', 'Record it as inventory'],
          right: 1,
          why: 'The policy has two tests and the printer fails the dollar test. Applying a threshold consistently is what makes the books comparable.',
        },
      },
      { say: 'Tax has a cousin: the IRS’s de minimis safe harbor lets small businesses expense items under a set amount. Ask a tax pro what applies.' },
      { say: 'Books and tax returns often differ. Marlow’s statements use straight-line. For tax, the IRS has its own schedules, MACRS, in IRS Publication 946.' },
      {
        say: 'Every asset gets a row in a register, usually a spreadsheet. Its total must agree with the ledger, the same tie-out you did for receivables.',
        board: {
          title: 'The asset register',
          lines: [
            'ID tag · description · date in service · cost',
            'Life · salvage · method · yearly depreciation',
            'Accumulated depreciation · book value',
            'One row per asset, updated each period',
            'Total ties to the ledger accounts',
          ],
        },
      },
      {
        say: 'Depreciation starts when an asset goes into service, not when it is paid for. Here are the first-year numbers for two of the purchases.',
        board: {
          title: 'Fourth-quarter depreciation',
          lines: [
            'Booth: (14,800 − 800) ÷ 7 = $2,000 a year',
            'In service Oct 1: 3 months → $500',
            'Compressor: (3,200 − 200) ÷ 5 = $600 a year',
            'In service Nov 1: 2 months → $100',
            'Quarter total: $600',
          ],
        },
      },
      { say: 'Each asset also gets a physical tag with its ID number. Once a year someone walks the shop and checks that every row has a machine to match.' },
      {
        check: {
          ask: 'A $4,500 engine overhaul adds two years to a delivery van’s life. How is it treated?',
          replies: ['Expense it; all repairs are expenses', 'Expense it; it is on a vehicle', 'Capitalize and depreciate it, since it adds life', 'Capitalize it and never depreciate it'],
          right: 2,
          why: 'Spending that adds life or capacity is capitalized. It then depreciates over the new remaining life like any other asset.',
        },
      },
      { say: 'Disposals go in the register too: the date, the proceeds, and the gain or loss against book value. A sold booth left in it overstates assets.' },
      { say: 'The ethics. In 2002 WorldCom was caught booking ordinary line costs as assets, off the income statement. Never capitalize just to raise profit.' },
      {
        check: {
          ask: 'A manager asks you to capitalize a $600 repair so profit looks better before a bank review. What is the best response?',
          replies: ['Say the policy calls it an expense, and take any pressure to your supervisor', 'Capitalize it, since a manager asked', 'Capitalize half of it', 'Do it now and reverse it next year'],
          right: 0,
          why: 'The policy decides, not the request. Pressure to change a classification is exactly what a supervisor needs to hear about.',
        },
      },
      { say: 'Your result is a one-page memo to Dana: what was capitalized and why, what was expensed, the depreciation for the quarter, and the register updated.' },
      {
        solve: {
          title: 'Capitalize or expense',
          prompt: 'Policy: capitalize items over $2,500 lasting over a year. Items: a $9,000 oven (8 years), a $2,600 mixer (6 years), a $2,000 tablet (3 years) and a $350 repair. What total is capitalized?',
          answer: 11600,
          unit: 'dollars',
          accept: ['$11,600'],
          hints: [
            'Which items pass the $2,500 test? A repair is never capitalized.',
            'The oven and the mixer pass. Add them.',
          ],
          solution: 'The oven ($9,000) and mixer ($2,600) are over the threshold and last more than a year. The tablet is under it and the repair is an expense. Capitalized = $11,600.',
          after: '$11,600 on the balance sheet, $2,350 expensed.',
        },
      },
      {
        solve: {
          title: 'First-year depreciation',
          prompt: 'An oven costs $12,800, with $800 salvage and a 5-year life, straight-line. It goes into service September 1. What is depreciation through December 31?',
          answer: 800,
          unit: 'dollars',
          accept: ['$800'],
          hints: [
            'Yearly depreciation is (cost − salvage) ÷ life.',
            'That is $2,400 a year. September to December is 4 months.',
          ],
          solution: 'Yearly = (12,800 − 800) ÷ 5 = $2,400. Four months = 2,400 × 4/12 = $800.',
          after: '$800 for the first four months.',
        },
      },
      { pause: 'Any questions so far? Ask about the policy, the register or how to handle a manager who disagrees.' },
      {
        note: {
          prompt: 'List the questions you ask before capitalizing a cost, in your own words.',
          example: 'Does it last more than a year? Is it over the policy threshold? Does it add life or capacity, or just keep the asset working? Is there support for the cost?',
        },
      },
      { say: 'That closes On the Job. Next comes your own project: a small set of books for something real in your life, done in four steps.' },
    ],
    recap: [
      'A capitalization policy sets a dollar threshold and a life test; apply it the same way to every purchase.',
      'Repairs are expensed; improvements that add life or capacity are capitalized and depreciated from the in-service date.',
      'An asset register has a row per asset, ties to the ledger, and is checked against the real assets once a year.',
      'Book depreciation and tax depreciation (MACRS) can differ; never classify a cost to raise profit.',
    ],
    words: [
      { term: 'capitalization policy', means: 'a written rule for which costs become assets and which are expenses' },
      { term: 'threshold', means: 'the dollar amount below which a cost is expensed' },
      { term: 'asset register', means: 'a list of every fixed asset with its cost, life and book value' },
      { term: 'in-service date', means: 'the date an asset is ready for use; depreciation starts here' },
      { term: 'MACRS', means: 'the tax depreciation system used in the U.S.' },
      { term: 'disposal', means: 'selling or scrapping an asset, with a gain or loss' },
    ],
    homework: {
      deed: 'Make an asset register and a capitalization policy for yourself',
      how: '1. List five things you own that cost over a threshold you pick, such as $100, and that last more than a year. 2. In a spreadsheet, give each a row: tag number, description, date bought, cost, life, salvage. 3. Add yearly and to-date depreciation formulas and a book value column. 4. Write a three-line personal capitalization policy. 5. Note one thing you would expense under it. The IRS guide to depreciation is at the link if you want to see how tax rules differ.',
      link: 'https://www.irs.gov/publications/p946',
    },
  },
  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'acct201-13',
    title: 'Your project: plan a one-month set of books',
    minutes: 13,
    goals: [
      'Choose a real activity and set the scope and month of your books',
      'Gather source records and draw up a chart of accounts',
      'Write a one-page policy sheet for revenue, estimates, stock and equipment',
    ],
    steps: [
      {
        say: 'Four lessons, one project. You will keep a one-month set of books for a real money activity of your own, and finish with a package you can show.',
        board: {
          title: 'ACCT 201 · Your Project: Plan It',
          lines: [
            'The project: a one-month set of books for something real',
            'Step 1, today: plan it',
            'Step 2 do it · 3 check it · 4 show it',
          ],
        },
      },
      { say: 'Pick an activity with real money moving: a side job, selling things online, tutoring, a club or team treasury you help with, or your own household.' },
      { say: 'If it is a club or someone else’s money, ask permission first, and keep names and account numbers out of anything you share.' },
      {
        say: 'Scope first. A small, finished set of books beats a big one that stalls. One activity, one month, and only the pieces that really apply.',
        board: {
          title: 'Scope: choose before you start',
          lines: [
            'One activity, one month, one set of books',
            'Revenue? Receivables? Stock? Equipment? Prepaids?',
            'Write which apply and mark the rest “none”',
            'Under 40 transactions is plenty',
            'Not every skill from unit two will be needed',
          ],
        },
      },
      { say: 'Real engagements start the same way, with a scope note. It says what you will do, for what period, from what records, so nobody is surprised.' },
      { say: 'Next, the source records. Every entry needs support: bank or app statements, receipts, invoices, a sales log, a loan statement, photos of receipts.' },
      {
        say: 'Gather them in one folder now. If a record is missing, note it. A gap you name is honest. A gap you hide is a problem later.',
        board: {
          title: 'Source records checklist',
          lines: [
            'Bank or payment app statement for the month',
            'Receipts and invoices, paid and unpaid',
            'A list of what you hold: stock or equipment',
            'Anything paid ahead: subscriptions, insurance',
            'Anything owed or owing at month end',
          ],
        },
      },
      { say: 'Then a chart of accounts, the list of accounts you will use. Ten to fifteen is enough, each with a clear name and a normal side, debit or credit.' },
      {
        say: 'Start from this list and cut whatever you do not need. A tutor paid on the spot has no receivables, and that is fine.',
        board: {
          title: 'A starter chart of accounts',
          lines: [
            'Assets: Cash · Receivables · Inventory · Equipment',
            'Contra: Allowance · Accumulated Depreciation',
            'Liabilities: Unearned Revenue · Payables · Loan',
            'Equity: Owner’s Capital · Owner’s Draws',
            'Revenue and expenses: sales, COGS, supplies, fees',
          ],
        },
      },
      {
        check: {
          ask: 'You pay $120 on May 1 for a three-month software plan used in your activity. What is the best first home for the $120?',
          replies: ['Prepaid expense, an asset used up month by month', 'Expense, all in May', 'Revenue', 'Owner’s capital'],
          right: 0,
          why: 'The plan lasts three months, so $40 a month will be expensed as it is used. Until then the unused part is an asset, a prepaid expense.',
        },
      },
      { say: 'Now the policy sheet. One page, four short paragraphs: when you count revenue, how you judge bad debts, your stock method, and your equipment rule.' },
      {
        say: 'Choose rules that fit your activity and write “not applicable” where something does not. Then keep to the rules all month.',
        board: {
          title: 'The policy sheet',
          lines: [
            'Revenue: when earned, not when paid; say how you decide',
            'Bad debts: a simple rule, or “none: paid on the spot”',
            'Stock: FIFO or average cost, one only',
            'Equipment: threshold, life, straight-line, salvage',
            'Same rules all month; no switching to flatter profit',
          ],
        },
      },
      {
        check: {
          ask: 'Your policy sheet expenses anything under $50. When do you apply that rule?',
          replies: ['Only when it helps profit', 'Only to equipment you like', 'Only at month end', 'To every purchase, the same way, all month'],
          right: 3,
          why: 'A policy applied only when convenient is not a policy. Consistent rules are what make a month comparable to the next one.',
        },
      },
      { say: 'Last, a plan. Put four dates in your calendar: plan, record, check, show. Four sittings, each finished before the next begins.' },
      { say: 'You have done every piece of this in units two and three. The new part is doing it yourself, on your own records, with nobody handing you numbers.' },
      {
        check: {
          ask: 'Which record best supports the entry “received $60 for tutoring on June 4”?',
          replies: ['A photo of a lunch receipt', 'A deposit record or a note from the payer', 'Nothing is needed for small amounts', 'The chart of accounts'],
          right: 1,
          why: 'Support shows the money really arrived and when. A deposit in your app or a message from the payer is enough for a small business like yours.',
        },
      },
      {
        lab: {
          title: 'Sorting a shoebox of records',
          at: 0,
          intro: 'Come over to the demonstration table. Tomas has emptied a client’s shoebox of papers onto it. Your job is to sort them into a plan.',
          steps: [
            { do: 'Lay out the papers', see: 'Bank statements, a few receipts, an unpaid $400 invoice to a customer, a loan letter, and a note: “bought a camera, $900.”' },
            {
              do: 'Place the unpaid invoice',
              ask: 'The $400 invoice is money a customer owes the business. Which account tracks it?',
              replies: ['Cash', 'Accounts Receivable', 'Inventory'],
              right: 1,
              why: 'Revenue is earned when the work is done, so a receivable records what the customer still owes.',
            },
            {
              do: 'Place the camera',
              ask: 'The camera will be used for three years. With a $250 threshold, what is it?',
              replies: ['Equipment, an asset to depreciate', 'Supplies expense', 'Revenue'],
              right: 0,
              why: 'It is over the threshold and lasts more than a year, so it is capitalized and depreciated.',
            },
            { do: 'List what is missing', see: 'Tomas writes “missing” beside a lunch receipt and the loan’s payment schedule. He does not guess at either.' },
          ],
          record: 'List the records you will gather for your own project and which one you expect to be hardest to find.',
          after: 'Sorted papers, named accounts and honest gaps. That is a plan.',
        },
      },
      {
        solve: {
          title: 'Plan the depreciation',
          prompt: 'Your project owns a $900 camera, no salvage, a 3-year life, straight-line. What is monthly depreciation?',
          answer: 25,
          unit: 'dollars',
          accept: ['$25'],
          hints: [
            'Straight-line is cost minus salvage over the life. The life is 36 months.',
            '900 ÷ 36.',
          ],
          solution: 'Depreciable base = 900 − 0 = $900. Life = 3 × 12 = 36 months. Monthly depreciation = 900 ÷ 36 = $25.',
          after: '$25 a month goes on your plan.',
        },
      },
      {
        solve: {
          title: 'Prepaid at month end',
          prompt: 'You pay $180 on June 1 for a six-month software plan. At June 30, how much is still prepaid?',
          answer: 150,
          unit: 'dollars',
          accept: ['$150'],
          hints: [
            'The plan costs 180 ÷ 6 each month.',
            'One month is used, $30. Take it off the $180.',
          ],
          solution: 'Monthly cost = 180 ÷ 6 = $30. After June, 180 − 30 = $150 is still prepaid, five months to go.',
          after: '$150 prepaid, $30 expense for June.',
        },
      },
      { pause: 'Any questions so far? Ask about choosing an activity, what to put on the policy sheet, or what to do about missing records.' },
      {
        note: {
          prompt: 'Write your project’s scope in two sentences: the activity, the month, and which pieces apply.',
          example: 'I will keep the books for my tutoring work for June. It has sales, one camera, a prepaid software plan and supplies, but no inventory or loans.',
        },
      },
      { say: 'Your homework is this step of the project, done in real life. Next lesson you turn the records into entries and a trial balance.' },
    ],
    recap: [
      'A scope note names the activity, the month, the records and which pieces apply.',
      'Every entry needs a source record; name any gap instead of hiding it.',
      'A chart of accounts of ten to fifteen accounts is enough for a small set of books.',
      'A one-page policy sheet fixes the rules before you record, and you keep to them all month.',
    ],
    words: [
      { term: 'scope note', means: 'a short statement of what you will do, for which period and from what records' },
      { term: 'source record', means: 'a document that proves a transaction, such as a statement or receipt' },
      { term: 'chart of accounts', means: 'the list of accounts a set of books uses' },
      { term: 'accounting policy', means: 'a written rule for how a kind of transaction is recorded' },
      { term: 'prepaid expense', means: 'a cost paid ahead of use, held as an asset until used' },
    ],
    homework: {
      deed: 'Project step 1: scope, records, chart of accounts, policy sheet',
      how: '1. Choose your activity and month (ask permission if it is not only yours). 2. Write a two-sentence scope note and list which pieces apply: sales, receivables, stock, equipment, prepaids, loans. 3. Gather the month’s records into one folder, and list any that are missing. 4. In a spreadsheet, make a chart of accounts of ten to fifteen accounts. 5. Write a one-page policy sheet with four short paragraphs. Save the folder: this is the start of your package.',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'acct201-14',
    title: 'Your project: record the month and make adjustments',
    minutes: 14,
    goals: [
      'Journalize a month of real transactions with debits equal to credits',
      'Post adjusting entries for prepaids, depreciation and estimates',
      'Build a trial balance in a spreadsheet that checks itself',
    ],
    steps: [
      {
        say: 'Step two. You have a scope, records and a policy sheet. Today you turn the records into entries and build a trial balance.',
        board: {
          title: 'ACCT 201 · Your Project: Do It',
          lines: [
            'Today: record the month',
            'Journal → adjustments → ledger → trial balance',
            'Every line has a document behind it',
          ],
        },
      },
      { say: 'Set up one spreadsheet with three tabs: Journal, Ledger and Trial Balance. A journal is the date-by-date list of entries. Keep it plain.' },
      {
        say: 'Each entry has two or more lines, and its debits equal its credits. A cell at the bottom checks the whole journal for you.',
        board: {
          title: 'The journal layout',
          lines: [
            'Date · account · debit · credit · note · document',
            'Debits equal credits in every entry',
            'Dr Cash 60 · Cr Tutoring Revenue 60',
            'Dr Supplies 18 · Cr Cash 18',
            'Check cell: total debits − total credits = 0',
          ],
        },
      },
      { say: 'Enter every transaction in date order and put the document’s name in the last column. Entering from memory is how errors start.' },
      { say: 'Watch the check cell. If it is not zero, find the entry before you do anything else. One lopsided line is easy to catch now and hard to catch later.' },
      { say: 'Transactions are only half the work. Now the month-end adjustments you practiced for Dana, at your own size.' },
      {
        say: 'Go down your policy sheet and ask what applies. Each adjustment is an entry with a note showing how you computed it.',
        board: {
          title: 'Adjustments for a small activity',
          lines: [
            'Prepaid: a $180 six-month plan paid June 1 → $30 a month',
            'Unearned: money taken for a service not yet done',
            'Depreciation: $900 camera ÷ 36 months = $25',
            'Estimate: bad debts only if you sell on credit',
            'Accrual: costs used but unpaid, like a phone bill',
          ],
        },
      },
      { say: 'For the plan, 180 ÷ 6 is 30, so debit Software Expense 30 and credit Prepaid Expense 30. The note says how you worked it out.' },
      { say: 'For the camera, debit Depreciation Expense 25 and credit Accumulated Depreciation 25. Your policy sheet already said how, so you only apply it.' },
      {
        check: {
          ask: 'You paid $180 on June 1 for a six-month plan, booked to Prepaid Expense. What is the adjusting entry at June 30?',
          replies: ['Debit Software Expense 180, credit Cash 180', 'Debit Software Expense 30, credit Prepaid Expense 30', 'Debit Prepaid Expense 30, credit Software Expense 30', 'No entry is needed'],
          right: 1,
          why: 'One of six months is used, so $30 moves from the asset to expense. The other $150 stays prepaid for the months ahead.',
        },
      },
      { say: 'Then the ledger, the account-by-account running total. In a spreadsheet, SUMIFS pulls every debit and credit for an account out of the journal.' },
      {
        say: 'The trial balance lists every account once. Its two columns must total the same, because every entry balanced.',
        board: {
          title: 'The trial balance',
          lines: [
            'One row per account, from your chart',
            'Debit and credit columns pulled with SUMIFS',
            'Totals at the bottom must be equal',
            'Not equal? Look for a one-sided entry first',
            'Then swapped digits: the gap divides by nine',
          ],
        },
      },
      { say: 'If it is off, do not plug it. Check that every entry has both sides, then look for a number typed backward. A plug hides what you are hunting.' },
      {
        check: {
          ask: 'Your trial balance shows debits of $2,415 and credits of $2,370. The gap is $45. What do you check first?',
          replies: ['Add $45 to cash', 'Look for swapped digits or a one-sided entry', 'Delete the newest entry', 'Round both totals'],
          right: 1,
          why: '45 divides evenly by nine, so swapped digits are likely, such as 61 typed as 16. A plug would hide the error and make the books wrong.',
        },
      },
      { say: 'When you find the error, fix it and write a note beside it saying what was wrong. That note is part of your audit trail.' },
      {
        lab: {
          title: 'Posting to the ledger',
          at: 1,
          intro: 'Come over to the great ledgers. Tomas keeps a small client’s June ledger. Post the entries and watch the trial balance take shape.',
          steps: [
            { do: 'Read the journal aloud', see: 'June 1: Dr Prepaid 180, Cr Cash 180. June 4: Dr Cash 60, Cr Tutoring Revenue 60. June 9: Dr Supplies 18, Cr Cash 18.' },
            {
              do: 'Post to the Cash account',
              ask: 'Cash starts at $500. What is its balance after the three entries?',
              replies: ['$380', '$362', '$758'],
              right: 1,
              why: '500 − 180 + 60 − 18 = $362. Cash falls with the plan and supplies and rises with the tutoring payment.',
            },
            { do: 'Total the three entries', see: 'Debits are $258 and credits are $258. Each entry balances, which is why the whole ledger will.' },
            {
              do: 'Post the camera depreciation',
              ask: 'Which accounts take the $25 of June depreciation?',
              replies: ['Debit Depreciation Expense, credit Accumulated Depreciation', 'Debit Equipment, credit Cash', 'Debit Cash, credit Depreciation Expense'],
              right: 0,
              why: 'Depreciation is an expense that reduces the camera’s book value through the contra account, Accumulated Depreciation. No cash moves.',
            },
          ],
          record: 'Say in your own words how the journal, the ledger and the trial balance are related.',
          after: 'Journal first, ledger from the journal, trial balance from the ledger. Each is a check on the one before.',
        },
      },
      {
        solve: {
          title: 'The tutoring month',
          prompt: 'Cash starts at $500. You receive $360 for tutoring, pay $180 for a six-month plan, and pay $45 for supplies. What is the ending Cash balance?',
          answer: 635,
          unit: 'dollars',
          accept: ['$635'],
          hints: [
            'Money in adds to cash. Money out takes away from it.',
            '500 + 360 = 860. Now subtract 180 and 45.',
          ],
          solution: 'Cash = 500 + 360 − 180 − 45 = $635. The plan and supplies are cash out even though the plan is expensed over six months.',
          after: '$635 in cash, which your bank or app must also show.',
        },
      },
      {
        solve: {
          title: 'June’s adjusting expenses',
          prompt: 'At June 30 you adjust for the plan paid June 1 ($180 for six months) and the camera ($900 over 36 months). What is the total of the two adjusting expenses for June?',
          answer: 55,
          unit: 'dollars',
          accept: ['$55'],
          hints: [
            'The plan is 180 ÷ 6 a month. The camera is 900 ÷ 36 a month.',
            '30 plus 25.',
          ],
          solution: 'Software expense = 180 ÷ 6 = $30. Depreciation = 900 ÷ 36 = $25. Total = 30 + 25 = $55.',
          after: '$55 of June expense, and neither entry moves any cash.',
        },
      },
      { pause: 'Any questions so far? Ask about the journal layout, the formulas or an adjustment that you are not sure applies to your activity.' },
      {
        note: {
          prompt: 'Write the order you will work in, and the check that follows each stage.',
          example: 'Journal, then check that debits equal credits. Adjustments, then check each against the policy sheet. Ledger, then trial balance, which must total the same.',
        },
      },
      { say: 'Your homework is step two: record the real month and run your trial balance. Next time we check it, test it and improve it.' },
    ],
    recap: [
      'A journal lists every entry in date order with its document; debits equal credits in each one.',
      'Adjusting entries make the month true: prepaids used up, depreciation, unearned revenue earned, unpaid costs accrued.',
      'The ledger totals each account, and the trial balance must balance without a plug.',
      'When you find an error, fix it and write a note about what was wrong.',
    ],
    words: [
      { term: 'journal', means: 'the date-by-date list of entries, each with debits and credits' },
      { term: 'ledger', means: 'the running total of each account, built from the journal' },
      { term: 'trial balance', means: 'every account’s balance listed, with debits equal to credits' },
      { term: 'accumulated depreciation', means: 'a contra-asset holding all depreciation recorded so far' },
      { term: 'plug', means: 'a made-up number added to force totals to match; never do it' },
    ],
    homework: {
      deed: 'Project step 2: record the month and run the trial balance',
      how: '1. In your project spreadsheet, make tabs for Journal, Ledger and Trial Balance. 2. Enter each real transaction from your records, with its document name and a check cell that must read zero. 3. Add your month-end adjustments, with a note showing the arithmetic for each. 4. Use SUMIFS to build the ledger totals and the trial balance. 5. If it does not balance, find the error without plugging it, and write a note on what you found. Save the file.',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'acct201-15',
    title: 'Your project: check it, test it and improve it',
    minutes: 14,
    goals: [
      'Tie your books to outside records and explain any difference',
      'Test how much your policy choices move profit',
      'Fix errors openly and record what you changed',
    ],
    steps: [
      {
        say: 'Step three. Every accountant checks their own work before anyone else sees it. Today you check, test and improve your books.',
        board: {
          title: 'ACCT 201 · Your Project: Check It',
          lines: [
            'Do not trust your first draft',
            'Tie out · test · fix · note',
            'Every check leaves a trail',
          ],
        },
      },
      { say: 'Start with the ties. Cash in your books must equal your bank or app balance once you list the timing items, as in the unit-one reconciliation.' },
      {
        say: 'Then the other balances you can see with your own eyes. Each one has a real thing to compare against.',
        board: {
          title: 'The tie-out list',
          lines: [
            'Cash = bank or app balance, after timing items',
            'Receivables = unpaid invoices on hand',
            'Inventory = a quick count at cost',
            'Equipment = the asset register',
            'Loan = the lender’s statement',
          ],
        },
      },
      {
        check: {
          ask: 'Your books show cash of $1,240. The bank shows $1,355, and you wrote one $115 check that has not cleared. What do you conclude?',
          replies: ['The books are wrong by $115', 'The bank is wrong', 'They agree once the outstanding check is counted', 'Add $115 to revenue'],
          right: 2,
          why: 'Bank balance 1,355 less the $115 check that has not cleared is $1,240, exactly your books. Nothing needs fixing.',
        },
      },
      { say: 'When something does not tie, write the difference and the reason, even if you cannot find it. “Unexplained, $12” is honest. A plug is not.' },
      { say: 'Second check: does it make sense? Look at the numbers as a stranger would. Are expenses a normal share of sales? Is the margin near what you expect?' },
      {
        say: 'These quick tests catch things that totals cannot. A balanced trial balance can still hold a wrong number.',
        board: {
          title: 'Quick reasonableness tests',
          lines: [
            'Gross margin = (sales − cost of goods) ÷ sales',
            'Expenses as a share of sales: any shock?',
            'Any account with a balance on the wrong side?',
            'Any negative cash or negative inventory?',
            'Any entry far bigger than the rest?',
          ],
        },
      },
      { say: 'Third, the what-if test. Your policy choices move profit. Try the alternatives and see by how much, so you know what your numbers depend on.' },
      {
        say: 'Take the camera. Straight-line charges $300 in year one. Double-declining charges two-thirds of $900, which is $600.',
        board: {
          title: 'What-if on one asset',
          lines: [
            'Camera $900, 3 years, no salvage',
            'Straight-line, year 1: $300',
            'Double-declining, year 1: 2/3 × 900 = $600',
            'Difference in year-1 profit: $300',
            'One month: $25 versus $50',
          ],
        },
      },
      { say: 'If FIFO versus average changes your profit by a few dollars, say so. If a choice moves it a lot, that is the number a reader most needs to know about.' },
      {
        check: {
          ask: 'You switch your camera from straight-line to double-declining balance. Year-1 depreciation goes from $300 to $600. What happens to year-1 profit?',
          replies: ['It rises by $300', 'It falls by $300', 'It does not change', 'It falls by $600'],
          right: 1,
          why: 'Depreciation is an expense. $300 more of it means $300 less profit, though no extra cash leaves the business.',
        },
      },
      {
        say: 'While you check, hunt for the mistakes this whole class warned about. Keep the list beside you.',
        board: {
          title: 'The hunt list',
          lines: [
            'Cash counted as revenue before it is earned',
            'Returns or bad debts forgotten',
            'A prepaid expensed all at once',
            'Equipment expensed against your own threshold',
            'Depreciation left out',
          ],
        },
      },
      { say: 'Fix what you find, then write a change note: what was wrong, what you changed, and the effect on profit. Clients and auditors both want to see them.' },
      { say: 'A before and after is the best proof: “Draft profit was $410. After fixes it is $365, because I missed $45 of prepaid software.” Checkable.' },
      {
        check: {
          ask: 'You find a $900 camera was expensed, but your policy says to capitalize anything over $250. What do you do?',
          replies: ['Leave it; the totals balance', 'Delete the camera from the records', 'Change the policy to $1,000', 'Fix the entry, add the depreciation and write a change note'],
          right: 3,
          why: 'The policy decides. Fix the entry, record the depreciation it should have had, and note the change and its effect on profit.',
        },
      },
      {
        lab: {
          title: 'Hunting a nine-dollar gap',
          at: 2,
          intro: 'Come over to the vault door. A student’s project folder is open here, and its trial balance is off. Let us find out why.',
          steps: [
            { do: 'Read the trial balance', see: 'Debits are $1,386 and credits are $1,377. The gap is $9, and Tomas smiles. “Divisible by nine. Look for swapped digits.”' },
            {
              do: 'Scan the journal',
              ask: 'Which entry is the likely culprit?',
              replies: ['The entry with a debit of 54 and a credit of 45', 'The entry with a debit of 60 and a credit of 60', 'The opening balance', 'Any entry; it does not matter'],
              right: 0,
              why: 'Debit 54 and credit 45 do not match, and 54 and 45 are the same digits swapped. A balanced entry could not cause the gap.',
            },
            { do: 'Correct it', see: 'The credit is retyped as 54. Debits and credits now both read $1,377. The student writes a change note beside the line.' },
            {
              do: 'Write the note',
              ask: 'Which change note is best?',
              replies: ['Nothing; it is fixed', 'June 9: credit typed as 45, corrected to 54, so the entry balances', 'Deleted the June 9 entry', 'Profit changed by $9'],
              right: 1,
              why: 'A good note names the date, what was wrong, and what changed. A reader should never have to guess.',
            },
          ],
          record: 'Name one check from today that you will run on your own books, and when.',
          after: 'Nine dollars, one swapped pair, one honest note. That is how a good set of books stays good.',
        },
      },
      {
        solve: {
          title: 'The size of the slip',
          prompt: 'A debit of $54 was typed as $45. By how much is the trial balance off?',
          answer: 9,
          unit: 'dollars',
          accept: ['$9'],
          hints: [
            'Subtract the typed number from the true one.',
            '54 − 45.',
          ],
          solution: 'The true amount is 54 and the typed amount is 45. The gap is 54 − 45 = $9, and it divides evenly by nine, the signature of swapped digits.',
          after: '$9, always a multiple of nine.',
        },
      },
      {
        solve: {
          title: 'A what-if on a laptop',
          prompt: 'A $1,200 laptop, no salvage, has a 4-year life. Straight-line gives $300 in year one. Double-declining balance uses twice the straight-line rate. What is its year-1 depreciation?',
          answer: 600,
          unit: 'dollars',
          accept: ['$600'],
          hints: [
            'The straight-line rate is 1 ÷ 4 = 25%. Double it.',
            '50% of $1,200.',
          ],
          solution: 'Straight-line rate = 25%. Double-declining rate = 50%. Year one = 50% × 1,200 = $600, double the straight-line $300.',
          after: '$600, so year-1 profit would be $300 lower.',
        },
      },
      { pause: 'Any questions so far? Ask about a tie-out that is not working or a policy choice you are not sure how to test.' },
      {
        explain: {
          ask: 'Explain what a change note is and why you write one every time you fix something.',
          look: ['what was wrong', 'changed', 'effect', 'trail', 'trust'],
          model: 'A change note says what was wrong, what you changed and how it affected profit. It leaves a trail so a reader can trust the final numbers and see that nothing was hidden or plugged.',
        },
      },
      { say: 'Your homework is step three: tie out, test and fix your own books. Next lesson you finish the package and learn to show it.' },
    ],
    recap: [
      'Tie each balance to an outside record: bank, invoices, a count, the register, the lender.',
      'Run reasonableness tests, because a balanced trial balance can still hold a wrong number.',
      'Test your policy choices with a what-if, and tell the reader which choice moves profit most.',
      'Fix errors openly with a change note: what was wrong, what changed, and the effect on profit.',
    ],
    words: [
      { term: 'tie-out', means: 'checking a balance against an outside record' },
      { term: 'reasonableness test', means: 'a quick look at whether numbers make sense' },
      { term: 'what-if test', means: 'trying another policy to see how much profit changes' },
      { term: 'change note', means: 'a short record of what was wrong, what changed and its effect' },
      { term: 'unexplained difference', means: 'a gap you could not trace, stated honestly' },
    ],
    homework: {
      deed: 'Project step 3: tie out, test, fix and write change notes',
      how: '1. Compare your cash to your bank or app balance and list any timing items. 2. Tie receivables, stock and equipment to whatever real record you have. 3. Compute gross margin and expenses as a share of sales, and note anything odd. 4. Try one alternative policy, such as double-declining depreciation or average cost, and write how much profit moves. 5. Fix every error and write a change note for each. Save the checked file.',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'acct201-16',
    title: 'Your project: finish it, show it and use it',
    minutes: 13,
    goals: [
      'Write the cover memo and one-page statements for your package',
      'Describe the project on a résumé and in an interview, truthfully',
      'Choose your next step in accounting',
    ],
    steps: [
      {
        say: 'Step four. The books are checked. Today you finish the package and learn how to talk about it honestly.',
        board: {
          title: 'ACCT 201 · Your Project: Show It',
          lines: [
            'The package: statements, memo, books, policies',
            'Then: résumé line, interview story, next steps',
            'Every claim must be true and checkable',
          ],
        },
      },
      {
        say: 'Start with the statements. An income statement for the month and a balance sheet at month end, both straight from your trial balance.',
        board: {
          title: 'Your two statements',
          lines: [
            'Income statement: revenue − cost of sales − expenses = profit',
            'Balance sheet: assets = liabilities + equity',
            'Profit flows into equity, so the sheet must balance',
            'Label every page: name, month, “unaudited”',
            'Round to whole dollars and stay consistent',
          ],
        },
      },
      { say: 'Add one word: “unaudited.” It tells readers nobody outside you has checked the numbers. Being honest about limits is a mark of a professional.' },
      {
        check: {
          ask: 'A friend asks whether your project books are audited. What is the honest answer?',
          replies: ['Yes, I checked them carefully', 'Audited means any book that has been checked', 'Yes, by me, so that counts', 'No, they are unaudited; I reviewed them myself and documented how'],
          right: 3,
          why: 'An audit is an independent examination. A careful self-check is valuable, but call it what it is: unaudited, with your checks documented.',
        },
      },
      {
        say: 'Next, the cover memo. One page, so a busy reader gets the story from the first paragraph.',
        board: {
          title: 'The cover memo',
          lines: [
            'Purpose: what these books are, and the period',
            'Result: profit, cash and the one number that matters',
            'Policies: the choices that moved the numbers',
            'What you checked and what is still unexplained',
            'What you would do next month',
          ],
        },
      },
      { say: 'Write it as Lena or Dana would want to read it: short, specific, with numbers. “Profit was $260 on sales of $360” beats “the month went well.”' },
      {
        check: {
          ask: 'Which is the best opening for a memo to a reader who knows nothing about your activity?',
          replies: ['Here is a long story of how I learned accounting.', 'June books for my tutoring: sales $360, profit $260, cash $635.', 'Everything is fine.', 'Please see attached.'],
          right: 1,
          why: 'It says what the document is, the period and the headline numbers in one line. A reader can stop there and still know the result.',
        },
      },
      { say: 'Now put it to work. A project like this shows evidence you can do the job, which is worth more to an employer than a line saying you took a class.' },
      {
        say: 'Build the résumé line from four parts and never claim more than you did.',
        board: {
          title: 'A résumé line, built',
          lines: [
            'Verb + what + how much + the tool',
            'Prepared a month-end close for a tutoring practice',
            'Reconciled cash; adjusted prepaids and depreciation',
            'Built a trial balance in Google Sheets from 36 entries',
            'Never claim more: no “CPA,” no “audited”',
          ],
        },
      },
      { say: 'Keep it true and keep it specific. A line anyone could check against your files is the best kind to put on a résumé.' },
      { say: 'A portfolio piece needs hygiene. Remove account numbers, full names of people, addresses and anything the owner did not agree to share.' },
      {
        check: {
          ask: 'You are putting your project in a portfolio. What do you remove first?',
          replies: ['Bank account numbers and private names', 'The statements', 'The policy sheet', 'The change notes'],
          right: 0,
          why: 'Statements, policies and change notes are what show your skill. Account numbers and private names are what could cause harm if shared.',
        },
      },
      {
        say: 'In an interview, tell it as a story. Interviewers remember a mistake you caught, because it shows you check your work.',
        board: {
          title: 'Your sixty-second story',
          lines: [
            'Situation: one month of books for a real activity',
            'Action: scope, entries, adjustments, trial balance',
            'A catch: a $9 gap traced to a typo; a missed prepaid',
            'Result: statements, a memo, a change note',
            'What you would do differently next time',
          ],
        },
      },
      { say: 'Say it aloud twice. You are not reciting. You are practicing so the facts come in order when you are nervous.' },
      { say: 'Next is ACCT 202. A U.S. CPA license usually needs 150 semester hours and an exam; rules vary, so check your state board.' },
      { say: 'Keep practicing the tools too. Spreadsheets first, then bookkeeping software such as QuickBooks or Xero. Skills plus a finished project beat either.' },
      {
        code: {
          title: 'Your résumé line',
          kind: 'write',
          prompt: 'Write one résumé line for your project. Start with a strong verb, say what you did, and include a number and the tool you used.',
          starter: 'Responsible for doing the books.',
          tests: [
            { name: 'Between 10 and 35 words', words: [10, 35] },
            { name: 'Starts with an action verb', uses: '^\\s*(Prepared|Built|Reconciled|Recorded|Created|Kept|Produced|Designed|Maintained|Analyzed|Documented|Tested|Tracked|Compiled|Journalized|Adjusted|Reviewed|Organized|Calculated|Completed|Managed|Developed|Set)\\b' },
            { name: 'Includes a number', uses: '\\d' },
            { name: 'Makes no claim to be a CPA or audited', lacks: '\\b(CPA|audited)\\b', flags: 'i' },
          ],
          hints: [
            'Begin with a verb like Prepared, Built or Reconciled.',
            'Add what you did and the tool: Google Sheets or Excel. Then a number, such as how many entries.',
          ],
          solution: 'Prepared a one-month set of books for a small tutoring practice in Google Sheets: 36 journal entries, adjusting entries and a trial balance.',
          review: 'Look for a strong opening verb, a specific thing built, a real number and the tool, with no claim bigger than the work.',
          after: 'A line like that tells a reader exactly what you can do.',
        },
      },
      {
        solve: {
          title: 'Profit for the month',
          prompt: 'June sales are $360. Expenses: software $30, camera depreciation $25, supplies $45. What is profit?',
          answer: 260,
          unit: 'dollars',
          accept: ['$260'],
          hints: [
            'Add the three expenses first.',
            'Expenses are $100. Take them off the $360.',
          ],
          solution: 'Expenses = 30 + 25 + 45 = $100. Profit = 360 − 100 = $260.',
          after: '$260, the number for the first line of your memo.',
        },
      },
      {
        solve: {
          title: 'The balance sheet',
          prompt: 'At month end your assets are $1,100 and your liabilities are $300. What must equity be?',
          answer: 800,
          unit: 'dollars',
          accept: ['$800'],
          hints: [
            'The accounting equation is assets = liabilities + equity.',
            '1,100 − 300.',
          ],
          solution: 'Assets = liabilities + equity, so equity = 1,100 − 300 = $800. If your statements say anything else, something does not tie.',
          after: '$800, and the sheet balances.',
        },
      },
      { pause: 'Any questions so far? Ask about the memo, the résumé or how to tell the story without overselling it.' },
      {
        note: {
          prompt: 'In one sentence each: what the project was, what you caught, and what you would do differently.',
          example: 'I kept a month of books for my tutoring. I caught a swapped-digit slip and a missed prepaid. Next time I will record weekly so errors are smaller.',
        },
      },
      { say: 'That finishes your project and the class. Keep the package. It is real work, and it is yours.' },
    ],
    recap: [
      'A finished package has an income statement, a balance sheet, the books, the policy sheet and a one-page memo, labeled “unaudited.”',
      'A cover memo leads with the result and the headline numbers, then policies, checks and what is unexplained.',
      'A résumé line is verb, what, how much and tool, and claims nothing beyond the work.',
      'Remove private numbers and names from anything you share, and tell the project as a short story with a mistake caught.',
    ],
    words: [
      { term: 'income statement', means: 'a report of revenue, expenses and profit for a period' },
      { term: 'balance sheet', means: 'a report of assets, liabilities and equity at one date' },
      { term: 'unaudited', means: 'not examined by an independent auditor' },
      { term: 'cover memo', means: 'a short note that explains a package of numbers' },
      { term: 'portfolio', means: 'a collection of your work that you can show to others' },
    ],
    homework: {
      deed: 'Project step 4: finish the package and show it to one person',
      how: '1. Make an income statement and balance sheet from your trial balance, labeled with your name, the month and “unaudited.” 2. Write a one-page cover memo that opens with the result. 3. Write your résumé line and record yourself telling the sixty-second story on your phone. 4. Remove account numbers and private names from anything you will share. 5. Show the package to one real person, such as a teacher, friend or family member, and send a message asking for one thing to improve. Keep the package and the reply.',
    },
  },
];

export const EXAM = [
  {
    ask: 'Marlow receives $2,400 on March 1 for a 12-month service contract starting that day. How much revenue has it earned by December 31?',
    replies: ['$2,400', '$200', '$0', '$2,000'],
    right: 3,
    why: '$2,400 ÷ 12 = $200 a month. March to December is 10 months, so $2,000 is revenue. The other $400 is still unearned revenue.',
  },
  {
    ask: 'A bundle sells for $900. Standalone prices: product $800, service $400. How much is allocated to the product?',
    replies: ['$600', '$800', '$450', '$900'],
    right: 0,
    why: 'Total standalone is $1,200. Product share is 800 ÷ 1,200 = two thirds, so 900 × 2/3 = $600. The service gets $300.',
  },
  {
    ask: 'Net sales are $300,000, cost of goods sold $180,000 and operating expenses $70,000. What is operating income?',
    replies: ['$120,000', '$50,000', '$230,000', '$110,000'],
    right: 1,
    why: 'Gross profit = 300,000 − 180,000 = $120,000. Operating income = 120,000 − 70,000 = $50,000.',
  },
  {
    ask: 'On a bank reconciliation, which item requires a journal entry on the company’s books?',
    replies: ['A deposit in transit', 'An outstanding check', 'A check that bounced for non-sufficient funds', 'Nothing; the bank fixes its own errors'],
    right: 2,
    why: 'The bounced check reduces the company’s true cash and the books do not know it yet. Deposits in transit and outstanding checks are timing items on the bank side.',
  },
  {
    ask: 'Receivables are $80,000, and 5% are expected to be uncollectible. The allowance has a $1,200 credit balance. What is bad debt expense?',
    replies: ['$4,000', '$1,200', '$2,800', '$5,200'],
    right: 2,
    why: 'Needed allowance = 0.05 × 80,000 = $4,000. The account already holds $1,200 of credit, so the expense is 4,000 − 1,200 = $2,800.',
  },
  {
    ask: 'Costs are rising. A company has 50 units at $4 then buys 50 at $6, and sells 60. What is FIFO cost of goods sold?',
    replies: ['$300', '$260', '$240', '$320'],
    right: 1,
    why: 'FIFO takes the oldest first: 50 × 4 = $200, then 10 × 6 = $60. Total $260. LIFO would be 50 × 6 + 10 × 4 = $340.',
  },
  {
    ask: 'A machine costs $40,000, has a $4,000 salvage value and a 6-year life. What is straight-line depreciation per year?',
    replies: ['$6,000', '$6,667', '$7,333', '$5,500'],
    right: 0,
    why: 'Depreciable base = 40,000 − 4,000 = $36,000. 36,000 ÷ 6 = $6,000 a year. Using the full cost would give $6,667.',
  },
  {
    ask: 'An asset with a book value of $9,000 is sold for $7,500. What is recorded?',
    replies: ['A gain of $1,500', 'A loss of $1,500', 'A loss of $9,000', 'No entry for the difference'],
    right: 1,
    why: 'Gain or loss = proceeds − book value = 7,500 − 9,000 = −$1,500, a loss. Cash is not the same as book value.',
  },
  {
    ask: 'At 8%, what is the future value of $2,000 in two years, compounded annually?',
    replies: ['$2,320.00', '$2,160.00', '$2,332.80', '$2,400.00'],
    right: 2,
    why: '2,000 × 1.08² = 2,000 × 1.1664 = $2,332.80. Simple interest would give $2,320; compounding earns interest on interest.',
  },
  {
    ask: 'A buyer signs a note for $15,000 due in two years with no interest, when the market rate is 10%. At what amount is the sale recorded?',
    replies: ['$15,000', '$12,000', '$18,150', '$12,397'],
    right: 3,
    why: 'Present value = 15,000 ÷ 1.10² = 15,000 ÷ 1.21 = $12,397. The $2,603 difference is interest revenue earned over the two years, not sales revenue.',
  },
  {
    ask: 'Marlow sells 250 sweatshirts at $40 each on account. About 6% are expected to come back. How much revenue is recognized at the sale?',
    replies: ['$10,000', '$9,400', '$600', '$9,600'],
    right: 1,
    why: '250 × 40 = $10,000. Expected returns are 6% of that, $600, held as a refund liability. Revenue is 10,000 − 600 = $9,400.',
  },
  {
    ask: 'A $90,000 contract has an expected total cost of $60,000. Costs to date are $15,000. By cost-to-cost, how much revenue is recognized to date?',
    replies: ['$15,000', '$30,000', '$60,000', '$22,500'],
    right: 3,
    why: 'Progress = 15,000 ÷ 60,000 = 25%. Revenue to date = 25% × 90,000 = $22,500, whatever has been billed.',
  },
  {
    ask: 'An aging schedule gives a target allowance of $6,000. The allowance already has a $1,500 credit balance. What is bad debt expense?',
    replies: ['$4,500', '$6,000', '$7,500', '$1,500'],
    right: 0,
    why: 'Expense is the top-up to the target: 6,000 − 1,500 = $4,500. Booking the full $6,000 would overshoot the allowance.',
  },
  {
    ask: 'A trial balance is off by $27, with debits larger. What is the best first step?',
    replies: ['Add $27 to a credit account', 'Delete the largest entry', 'Look for swapped digits or a one-sided entry', 'Round the totals'],
    right: 2,
    why: '27 divides by nine, so swapped digits, such as 63 typed as 36, are likely, and so is a one-sided entry. A plug would hide the error.',
  },
  {
    ask: 'Goods bought FOB shipping point left the supplier December 30 and reached the dock January 2. How are they treated at December 31?',
    replies: ['Excluded until they arrive', 'Included in December inventory as goods in transit', 'Counted as January sales', 'They belong to the supplier'],
    right: 1,
    why: 'Under FOB shipping point the buyer owns the goods once they ship, so they belong in December inventory and payables though no one counted them.',
  },
  {
    ask: 'Ending inventory is understated by $3,000 in year 1 and nothing else is wrong. What is the effect on year 1 profit?',
    replies: ['Understated by $3,000', 'Overstated by $3,000', 'No effect', 'Understated by $6,000'],
    right: 0,
    why: 'Ending inventory too low means too much cost went to expense. COGS is overstated by $3,000, so profit is understated by $3,000.',
  },
  {
    ask: 'Marlow holds 100 helmets that cost $60 each. The expected price is $70 and selling costs $15 each. What write-down reaches the lower of cost and NRV?',
    replies: ['$0', '$1,500', '$1,000', '$500'],
    right: 3,
    why: 'NRV = 70 − 15 = $55, which is $5 under cost. The write-down is 5 × 100 = $500. Using the price alone would wrongly give no write-down.',
  },
  {
    ask: 'A machine has a book value of $24,000, a $4,000 salvage value, and now 4 more years of expected life. What is yearly depreciation going forward?',
    replies: ['$6,000', '$7,000', '$5,000', '$4,000'],
    right: 2,
    why: 'A change in estimate is spread forward: (24,000 − 4,000) ÷ 4 = $5,000 a year. Earlier years are not restated.',
  },
  {
    ask: 'Under a policy that capitalizes items over $2,500 lasting over a year, which of these is capitalized?',
    replies: ['A $400 repair to the van', 'A $6,000 oven expected to last ten years', 'A $1,800 laptop', 'An oil change'],
    right: 1,
    why: 'The oven passes both tests, over the threshold and lasting more than a year. The others are repairs or under the threshold, so they are expensed.',
  },
  {
    ask: 'A client asks you to leave out a bad debt entry that history supports so the bank sees a higher profit. What should you do?',
    replies: ['Leave it out this once', 'Book half of it as a compromise', 'Move the cost into inventory', 'Explain that it is supported, book it and tell your senior'],
    right: 3,
    why: 'An estimate based on evidence is not optional. Shading it to please a lender misleads the reader, and your senior should hear about the pressure.',
  },
];
