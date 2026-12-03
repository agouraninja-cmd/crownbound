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
];
