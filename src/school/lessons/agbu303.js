// AGBU 303 — Agricultural Finance & Credit. Professor Walter Dunmore, the
// Counting Loft in the Mill & Machine Shed (stations: the demonstration table,
// the price board; Nell the farm loan officer stands at the price board).
// The farm balance sheet and cash flow plan, loans and interest and how a
// lender decides, the credit programs open to farmers (Farm Credit, USDA's
// Farm Service Agency), and leasing versus buying with the limits on debt.
// American farm finance, as it is today. The shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'agbu303-1',
    title: 'Farm financial statements: balance sheet and cash flow',
    minutes: 13,
    goals: [
      'Build a farm balance sheet and find net worth',
      'Work out working capital, the current ratio and debt-to-asset',
      'Lay out a cash flow plan and find the ending cash',
    ],
    steps: [
      {
        say: 'Welcome to the Counting Loft, and to AGBU 303. I’m Professor Dunmore. I lent money to farmers for years, and I always looked at the books first.',
        board: {
          title: 'AGBU 303 · Lesson 1: Farm Financial Statements',
          lines: [
            'Balance sheet: what the farm owns and owes, on one day',
            'Cash flow: where the money moves across a year',
            'Why a lender wants both',
          ],
        },
      },
      { say: 'Look at the farm ledger on the wall. A farm can be rich on paper and poor in cash. Two statements show you both sides of that.' },
      { say: 'First, the balance sheet. Think of it as a photograph of the farm on one day, usually the end of the year.' },
      {
        say: 'Here is Dale’s farm, a grain farm, on December 31. Start with what he owns.',
        board: {
          title: 'Dale’s farm · what it owns (assets)',
          lines: [
            'Current: cash, grain in the bin, seed paid ahead  $200,000',
            'Machinery and equipment                           $300,000',
            'Land                                            $1,200,000',
            'Total assets                                    $1,700,000',
          ],
        },
      },
      { say: 'Assets are things of value the farm owns. Current assets turn into cash within a year: bank money, grain to be sold, inputs paid ahead.' },
      {
        say: 'Now what he owes, and what is left. The leftover is the number a lender cares about most.',
        board: {
          title: 'Dale’s farm · what it owes (liabilities)',
          lines: [
            'Current: operating loan, bills, principal due: $160,000',
            'Long-term: equipment loan and land mortgage  $520,000',
            'Total liabilities $680,000',
            'Net worth = assets − liabilities = $1,020,000',
          ],
        },
      },
      { say: 'Liabilities are debts. Net worth is what remains if you sold everything and paid everything off. It is the farm’s equity, and it is the owner’s stake.' },
      { say: 'Notice what counts as current. Only the part of a loan due in the next twelve months. The rest of the mortgage sits in long-term.' },
      {
        check: {
          ask: 'On Dale’s balance sheet, land is at market value. It rises $100,000 and his debts do not change. What happens to his net worth?',
          replies: ['Nothing, because he did not sell', 'It falls, because land taxes rise', 'It rises $100,000 and so does his cash', 'It rises $100,000, but no cash came in'],
          right: 3,
          why: 'A market-value balance sheet counts what the land is worth, so equity rises. But nothing was sold, so the bank balance is the same. That gap is why we need a second statement.',
        },
      },
      {
        say: 'Lenders turn the balance sheet into three quick health checks.',
        board: {
          title: 'Three health checks',
          lines: [
            'Working capital = current assets − current liabilities',
            'Current ratio = current assets ÷ current liabilities',
            'Debt-to-asset = total liabilities ÷ total assets',
            'Dale: $40,000 · 1.25 · 40%',
          ],
        },
      },
      { say: 'Working capital is the cushion for this year’s bills. Dale has $200,000 against $160,000: $40,000. As a ratio, that is 1.25.' },
      { say: 'Debt-to-asset says how much of the farm the lenders financed. $680,000 over $1,700,000 is 40 percent. The other 60 percent is Dale’s.' },
      {
        check: {
          ask: 'A farm has $90,000 in current assets and $120,000 in current liabilities. What does that say?',
          replies: ['The current ratio is 1.33, so it is fine', 'Working capital is −$30,000: it cannot cover this year’s bills from current assets', 'Net worth must be negative', 'Debt-to-asset must be above 100%'],
          right: 1,
          why: '90,000 − 120,000 is −30,000, and the ratio is 0.75, below 1. Net worth and debt-to-asset also depend on land and machinery, which these numbers do not include.',
        },
      },
      {
        lab: {
          title: 'Two pages of one farm',
          at: 0,
          intro: 'Come to the demonstration table. Dale left both of his statements open here. Read them side by side.',
          steps: [
            {
              do: 'Read the balance sheet',
              see: 'Net worth: $1,020,000. Land is $1.2 million of $1.7 million in assets. On paper, Dale is a wealthy farmer.',
            },
            {
              do: 'Find where the wealth sits',
              ask: 'Most of Dale’s net worth is tied up in what?',
              replies: ['Cash in the bank', 'Land and machinery', 'Grain in the bin'],
              right: 1,
              why: 'Land and machinery are $1.5 million of the $1.7 million. They do not turn into cash unless he sells them, and he needs them to farm.',
            },
            {
              do: 'Turn to the cash flow page',
              see: 'A column of dollars with months at the top: cash in from crop sales, cash out for seed, rent, wages, taxes and loan payments, and a line for cash left at the end.',
            },
            {
              do: 'Check the March loan payment',
              ask: 'Which page tells Dale if he can make a loan payment in March?',
              replies: ['The cash flow page', 'The balance sheet', 'Neither one'],
              right: 0,
              why: 'A loan payment is made in cash on a date. The cash flow plan shows what cash is on hand then. The balance sheet shows only one day.',
            },
          ],
          record: 'In your own words: how can a farm with a big net worth still be short of cash?',
          after: 'That gap is where good farms get into trouble, and where good lenders look hardest.',
        },
      },
      {
        say: 'The cash flow plan follows one simple pattern, usually month by month, written before the year starts.',
        board: {
          title: 'The cash flow plan',
          lines: [
            'Beginning cash',
            '+ Cash in: crop and livestock sales, other income',
            '− Cash out: inputs, fuel, labor, rent, taxes, family, loans',
            '= Ending cash',
          ],
        },
      },
      { say: 'Crops pay once or twice a year, but bills come monthly. So farms borrow an operating loan in spring and repay it at harvest.' },
      { say: 'From accounting class: loan principal is cash out but not an expense. Depreciation is an expense but not cash out.' },
      {
        solve: {
          title: 'Dale’s cash flow for the year',
          prompt: 'Dale starts with $50,000 cash. Cash in: crops $520,000, other $15,000. Cash out: inputs $190,000, fuel and repairs $60,000, labor $40,000, rent $70,000, family living $60,000, taxes $25,000, loan payments $130,000. What is his ending cash?',
          answer: 10000,
          tolerance: 0,
          unit: 'dollars',
          hints: [
            'Add all the cash in, then add all the cash out. Do not forget the loan payments.',
            'In: 520,000 + 15,000 = 535,000. Out: 190 + 60 + 40 + 70 + 60 + 25 + 130 = 575 thousand.',
            'Ending cash = 50,000 + 535,000 − 575,000.',
          ],
          solution: 'Cash in = 520,000 + 15,000 = 535,000. Cash out = 190,000 + 60,000 + 40,000 + 70,000 + 60,000 + 25,000 + 130,000 = 575,000. Net = −40,000. Ending cash = 50,000 − 40,000 = $10,000.',
          after: 'Net worth over a million, and $10,000 cash after a year. A lender sees that and asks about next spring’s operating loan.',
        },
      },
      { note: { prompt: 'In your own words: what does a balance sheet show, and what does a cash flow plan show?', example: 'The balance sheet shows ... on one day. The cash flow plan shows ... over a year.' } },
      { pause: PAUSE },
    ],
    recap: [
      'A balance sheet lists assets and liabilities; net worth is assets minus liabilities.',
      'Working capital, current ratio and debt-to-asset are the quick health checks.',
      'A farm can have high net worth and still run short of cash.',
      'The cash flow plan runs beginning cash plus cash in, minus cash out, to ending cash.',
    ],
    words: [
      { term: 'asset', means: 'something of value the farm owns' },
      { term: 'liability', means: 'a debt the farm owes' },
      { term: 'net worth', means: 'assets minus liabilities: the owner’s equity' },
      { term: 'working capital', means: 'current assets minus current liabilities' },
      { term: 'current ratio', means: 'current assets divided by current liabilities' },
      { term: 'debt-to-asset', means: 'total liabilities divided by total assets' },
      { term: 'cash flow plan', means: 'a budget of cash in and cash out, by month, for the year ahead' },
    ],
    homework: {
      deed: 'Write your own one-page balance sheet and find your net worth',
      how: 'On paper or in a spreadsheet, list what you own (cash, car, savings, belongings at a fair resale value) and what you owe (loans, cards). Subtract. Then work out your debt-to-asset ratio.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'agbu303-2',
    title: 'Loans, interest and how lenders decide',
    minutes: 13,
    goals: [
      'Find the interest on a short loan and the payment on a term loan',
      'Split a loan payment into interest and principal',
      'Say how a lender judges a farm loan: the five Cs and repayment capacity',
    ],
    steps: [
      {
        say: 'Last time we built the books. Now somebody has to lend against them. Today: what a loan costs, and how a lender decides to say yes.',
        board: {
          title: 'AGBU 303 · Lesson 2: Loans, Interest, Lenders',
          lines: [
            'The three numbers of a loan',
            'Interest on an operating loan, payments on a term loan',
            'The five Cs and the coverage ratio',
          ],
        },
      },
      {
        say: 'Every loan has three numbers: how much, what it costs, and how long.',
        board: {
          title: 'Three numbers',
          lines: [
            'Principal: the amount borrowed',
            'Rate: the yearly cost, as a percent of principal',
            'Term: how long you take to pay it back',
            'Simple interest = principal × rate × time (in years)',
          ],
        },
      },
      { say: 'Start with an operating loan. Borrow $100,000 in April at 8 percent, and repay it all in January. That is nine months.' },
      { say: 'Nine months is 0.75 of a year. 100,000 × 0.08 × 0.75 is $6,000 in interest, so you repay $106,000. The rate is always yearly.' },
      {
        check: {
          ask: 'A farmer borrows $50,000 at 6 percent for six months. How much interest does she owe?',
          replies: ['$3,000', '$300', '$1,500', '$150'],
          right: 2,
          why: 'Six months is half a year. 50,000 × 0.06 × 0.5 = $1,500. $3,000 would be a full year.',
        },
      },
      { say: 'Land and equipment are bought with term loans, repaid in equal payments over years. Each payment is part interest, part principal.' },
      {
        say: 'Here is $100,000 borrowed at 6 percent, repaid in ten equal payments, one a year.',
        board: {
          title: 'A term loan, year by year',
          lines: [
            '$100,000 at 6%, 10 yearly payments of $13,586.80',
            'Year 1 interest: 100,000 × 0.06 = $6,000.00',
            'Year 1 principal: 13,586.80 − 6,000 = $7,586.80',
            'Balance after year 1: $92,413.20',
          ],
        },
      },
      { say: 'Early payments are mostly interest. As the balance falls, interest shrinks and more of each payment pays the loan down.' },
      { say: 'A spreadsheet finds the payment with PMT: rate, number of payments, amount. PMT(0.06, 10, −100000) gives that $13,586.80.' },
      {
        solve: {
          title: 'Interest in year 2',
          prompt: 'After year 1 the loan balance is $92,413.20, and the rate is still 6% a year. How much of the second yearly payment is interest?',
          answer: 5544.79,
          tolerance: 0.5,
          unit: 'dollars',
          hints: [
            'Interest is always the balance at the start of the year times the rate.',
            'Multiply 92,413.20 by 0.06.',
          ],
          solution: 'Interest = balance × rate = 92,413.20 × 0.06 = $5,544.79. The rest of the $13,586.80 payment, $8,042.01, pays down principal.',
          after: 'Year 1 interest was $6,000. Year 2 is lower, so more of the same payment goes to principal.',
        },
      },
      { say: 'Now the harder question: will this farmer actually repay? Nell works at the price board. Go and look at one of her files.' },
      {
        lab: {
          title: 'Nell’s loan file',
          at: 1,
          intro: 'Nell, our farm loan officer, has a file open at the price board. She will show you what she checks, and in what order.',
          steps: [
            {
              do: 'Read the application',
              see: 'A farmer wants $300,000 for a combine. Nell turns past the land list and goes straight to the cash flow plan. “Payments come out of cash,” she says.',
            },
            {
              do: 'Read her five-C card',
              see: 'Character: his record of paying. Capacity: cash to repay. Capital: net worth. Collateral: what secures the loan. Conditions: the purpose, prices and the market.',
            },
            {
              do: 'Work the coverage ratio',
              ask: 'The farm has $150,000 of cash available after expenses. The loan payments would be $120,000 a year. What is cash available ÷ payments?',
              replies: ['1.25', '0.80', '30,000'],
              right: 0,
              why: '150,000 ÷ 120,000 = 1.25. It says the farm brings in $1.25 of cash for each $1 due. Many lenders want 1.25 or more, though it varies.',
            },
            {
              do: 'Ask what the land is for',
              ask: 'A mortgage on the farm’s land answers which of the five Cs most directly?',
              replies: ['Character', 'Collateral', 'Conditions'],
              right: 1,
              why: 'Collateral is the asset that secures the loan. It is a backup if the loan is not repaid. It does not tell you whether the farmer will repay.',
            },
            {
              do: 'Ask about a bad year',
              see: 'Nell runs the plan again with lower yields and lower prices. “If the loan still works in a bad year, I sleep fine,” she says. “If it only works in a perfect year, I pass.”',
            },
          ],
          record: 'In your own words: why does Nell test the plan with a bad year?',
          after: 'Good lenders lend to a plan, not to land. Remember her bad-year test; we use it again in lesson 4.',
        },
      },
      {
        say: 'Put Nell’s method on one board.',
        board: {
          title: 'How a lender decides',
          lines: [
            'First: can cash flow repay it? (capacity)',
            'Coverage ratio = cash available ÷ loan payments',
            'Many lenders want 1.25 or more (it varies by lender)',
            'Collateral is the backup, not the plan',
            'Rate depends on risk: stronger borrowers pay less',
          ],
        },
      },
      { say: 'A lender does not want your land. Foreclosing is slow and costly. The plan for repayment has to come from the farm’s cash flow.' },
      {
        check: {
          ask: 'A borrower owns excellent land but the coverage ratio is 0.9. What is the lender most likely to do?',
          replies: ['Approve it, because the land is the security', 'Approve it at a lower rate', 'Hesitate or ask for a smaller loan or changes to the plan', 'Ask for a longer personal reference'],
          right: 2,
          why: 'A ratio below 1 means the farm does not bring in enough cash for the payments. The land is only a backup. The lender will want the plan changed.',
        },
      },
      { say: 'Last piece: fixed versus variable rates. A fixed rate stays the same for the term. A variable rate moves with the market, up or down.' },
      {
        check: {
          ask: 'A farm will borrow for a long term. Rates are low and expected to rise. Which choice protects the farm?',
          replies: ['A fixed rate', 'A variable rate', 'It makes no difference', 'A shorter payment history'],
          right: 0,
          why: 'A fixed rate locks in today’s low rate. A variable rate would rise with the market. If rates fell instead, the variable rate would have been cheaper.',
        },
      },
      {
        explain: {
          ask: 'Explain to a friend why a lender looks at cash flow before the land.',
          look: ['cash flow', 'repay', 'collateral', 'backup'],
          model: 'Loans are repaid with cash, not land. The lender checks the farm’s cash flow against the payments. Land is collateral, a backup if the loan fails.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Simple interest is principal times rate times time in years.',
      'On a term loan each payment is part interest and part principal; interest is the starting balance times the rate.',
      'Lenders weigh character, capacity, capital, collateral and conditions, and check repayment from cash flow first.',
      'Coverage ratio is cash available divided by loan payments; collateral is the backup.',
    ],
    words: [
      { term: 'principal', means: 'the amount borrowed, not counting interest' },
      { term: 'term loan', means: 'a loan repaid over several years in scheduled payments' },
      { term: 'operating loan', means: 'a short loan for a year’s costs, repaid after harvest' },
      { term: 'five Cs of credit', means: 'character, capacity, capital, collateral and conditions' },
      { term: 'collateral', means: 'an asset pledged to secure a loan' },
      { term: 'coverage ratio', means: 'cash available for debt divided by the loan payments due' },
      { term: 'fixed rate', means: 'an interest rate that stays the same for the term' },
    ],
    homework: {
      deed: 'Work out the payment and first-month interest on a real loan by hand',
      how: 'Pick a real loan (a car, student or home loan you or a family member has, or a made-up one). Compute month-1 interest as balance × rate ÷ 12, then check the payment with a spreadsheet’s PMT or a free loan calculator.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'agbu303-3',
    title: 'Government and cooperative credit programs',
    minutes: 12,
    goals: [
      'Name the main sources of farm credit and how they differ',
      'Explain what a cooperative lender and a USDA guarantee are',
      'Compare two loans by their total cost',
    ],
    steps: [
      {
        say: 'Farming needs a lot of money for a long time, and banks were not always willing. So the country built lenders just for agriculture. Meet them.',
        board: {
          title: 'AGBU 303 · Lesson 3: Credit Programs',
          lines: [
            'Commercial banks, the Farm Credit System, USDA’s FSA',
            'Cooperative lending and patronage refunds',
            'Direct loans, guaranteed loans and what a guarantee covers',
          ],
        },
      },
      {
        say: 'Farm credit comes from four main sources.',
        board: {
          title: 'Where farm credit comes from',
          lines: [
            'Commercial banks: take deposits, lend, know the town',
            'Farm Credit System: farmer-owned cooperative lenders',
            'USDA Farm Service Agency (FSA): direct and guaranteed loans',
            'Input dealers: seed and fertilizer on account until harvest',
          ],
        },
      },
      { say: 'Many rural banks lend heavily to farms. They fund loans with local deposits, and the loan officer often knows your family.' },
      { say: 'The Farm Credit System is a national network of lending cooperatives owned by their borrowers. Congress created it in 1916.' },
      { say: 'It does not take deposits. It raises money by selling bonds to investors, and lends it on through local associations.' },
      { say: 'A borrower buys a little stock in the association and becomes a part owner. In a good year it may pay a patronage refund: profit shared back.' },
      { say: 'That is the cooperative idea: owned by the people who use it and run for their benefit. A refund is never guaranteed, so do not plan on it.' },
      {
        check: {
          ask: 'A farmer borrows from a Farm Credit association and later receives a check called a patronage refund. What is it?',
          replies: ['A government grant he does not repay', 'A fee the lender charges for late payments', 'A share of the association’s profit, paid to its borrower-owners', 'A bonus for planting a certain crop'],
          right: 2,
          why: 'The association is owned by its borrowers. When it earns a profit, it may return part to the owners in proportion to how much they borrowed.',
        },
      },
      { say: 'The USDA’s Farm Service Agency lends too. Its direct loans are mainly for farmers who cannot get enough credit elsewhere on fair terms.' },
      {
        say: 'FSA does two main kinds of lending. The second is the one that surprises students.',
        board: {
          title: 'FSA loans',
          lines: [
            'Direct: FSA lends its own money and services the loan',
            'Guaranteed: a bank or Farm Credit lends; FSA backs it',
            'Microloans: small direct loans, simpler paperwork',
            'Special help for beginning farmers and small farms',
            'Dollar limits are set by law and change: look them up',
          ],
        },
      },
      { say: 'A guarantee means FSA promises to cover part of the lender’s loss if the borrower fails. Say 90 percent. The exact share varies by loan type.' },
      {
        say: 'Work an example. A bank lends $300,000 under a 90 percent guarantee. The farm fails and the bank loses $100,000.',
        board: {
          title: 'A guarantee in numbers',
          lines: [
            'Loan: $300,000, guarantee 90%',
            'Bank’s loss after collecting what it can: $100,000',
            'FSA pays 90% × $100,000 = $90,000',
            'Bank still bears $10,000',
          ],
        },
      },
      {
        check: {
          ask: 'Why does the government guarantee only part of the loss, not all of it?',
          replies: ['It lacks the money to pay more', 'So the bank still has something to lose and screens borrowers carefully', 'Because farmers pay the rest back to the bank', 'Because the guarantee is a type of grant'],
          right: 1,
          why: 'If the bank carried no risk, it might lend carelessly. Keeping a share of the loss keeps its judgment sharp, which is also good for the farmer who gets a sound loan.',
        },
      },
      {
        lab: {
          title: 'Three farmers, three doors',
          at: 0,
          intro: 'Come to the demonstration table. Three loan folders are open here. Decide which door each farmer should knock on first.',
          steps: [
            {
              do: 'Read Maya’s folder',
              ask: 'Maya is 27, has no land, and wants to start a small hay business. Banks say her records are too thin. Which door fits?',
              replies: ['An FSA beginning farmer or microloan', 'A bank’s large land loan', 'A futures contract'],
              right: 0,
              why: 'FSA direct lending exists for beginning farmers who cannot get enough credit elsewhere. The bank already said no, and a futures contract is not a loan.',
            },
            {
              do: 'Read Tom’s folder',
              ask: 'Tom has strong books and wants a long-term loan for nearby farmland, from a lender in the business of farmland loans. Which door fits?',
              replies: ['An FSA microloan', 'A Farm Credit association or ag bank', 'Trade credit from a seed dealer'],
              right: 1,
              why: 'Long-term farmland loans are the Farm Credit System’s core business, and ag banks make them too. A microloan is far too small, and trade credit is for short-term inputs.',
            },
            {
              do: 'Read Rosa’s folder',
              ask: 'Rosa’s bank will lend, but wants more security than she has. What might make the bank say yes?',
              replies: ['A longer term, with no payments for years', 'Paying the rate in advance', 'An FSA guarantee on part of the loan'],
              right: 2,
              why: 'A guarantee covers most of the bank’s possible loss, so the bank can lend to someone with less collateral. The other two do not reduce the bank’s risk.',
            },
            {
              do: 'Check the fine print',
              see: 'All three folders ask for the same papers: a balance sheet, a cash flow plan and tax returns. The books from lesson 1 are the ticket in the door.',
            },
          ],
          record: 'In your own words: which of the three doors would you try first for a farm of your own, and why?',
          after: 'None of these is free money. Each is a loan that must be repaid, and each depends on a good plan.',
        },
      },
      {
        say: 'One more habit. Compare total cost, not the rate alone. A lender may add an origination fee: a one-time charge, a percent of the loan.',
        board: {
          title: 'Compare total cost',
          lines: [
            'Interest + fees + any required stock or points',
            'Patronage refunds may lower the cost, but are not promised',
            'Compare over the same amount and the same time',
          ],
        },
      },
      { say: 'Do not confuse credit with cost-share. USDA conservation programs help pay for practices like fencing or erosion control. They are not loans.' },
      {
        solve: {
          title: 'Which loan costs less?',
          prompt: 'You borrow $200,000 for one year, interest only. Lender A charges 7.5% with no fees. Lender B charges 7% plus a 1% origination fee on the loan. How much cheaper is Lender A?',
          answer: 1000,
          tolerance: 0,
          unit: 'dollars',
          hints: [
            'Find each lender’s total cost: interest plus any fee.',
            'A: 200,000 × 0.075. B: 200,000 × 0.07 plus 200,000 × 0.01.',
            'A = $15,000. B = $14,000 + $2,000 = $16,000.',
          ],
          solution: 'A: 200,000 × 0.075 = $15,000. B: interest 200,000 × 0.07 = $14,000, plus a fee of 200,000 × 0.01 = $2,000, so $16,000. A is cheaper by $1,000.',
          after: 'The lower rate lost. Always add the fees.',
        },
      },
      { note: { prompt: 'In your own words: which credit source would fit a farm you know, and why?', example: 'I would start with ... because ...' } },
      { pause: PAUSE },
    ],
    recap: [
      'Farm credit comes from banks, the borrower-owned Farm Credit System, USDA’s FSA and input dealers.',
      'A cooperative lender is owned by its borrowers and may pay a patronage refund, which is never guaranteed.',
      'FSA lends directly, mainly to those who cannot get credit elsewhere, or guarantees part of a lender’s loss.',
      'Compare loans by total cost: interest plus fees, not the rate alone.',
    ],
    words: [
      { term: 'Farm Credit System', means: 'a national network of lending cooperatives owned by their borrowers' },
      { term: 'cooperative', means: 'a business owned and run by the people who use it' },
      { term: 'patronage refund', means: 'a share of a cooperative’s profit returned to its members' },
      { term: 'Farm Service Agency', means: 'the USDA agency that makes and guarantees farm loans' },
      { term: 'guaranteed loan', means: 'a loan from a private lender with part of the loss backed by the government' },
      { term: 'origination fee', means: 'a charge, as a percent of the loan, for setting it up' },
    ],
    homework: {
      deed: 'Find two farm lenders near a place you know and list what each offers',
      how: 'Search for a Farm Credit association and a local ag bank near a rural place you know. Read the loan types on each site. Then open FSA’s farm loans pages and note the loan types for beginning farmers.',
      link: 'https://www.fsa.usda.gov',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'agbu303-4',
    title: 'Leasing versus buying, and debt limits',
    minutes: 14,
    goals: [
      'Compare leasing and buying a machine by total cost',
      'Weigh renting against buying land',
      'Test a farm’s debt with a bad-year stress test',
    ],
    steps: [
      {
        say: 'Last lesson of the unit: how to decide whether to buy or rent, and how much debt a farm can carry before it is too much.',
        board: {
          title: 'AGBU 303 · Lesson 4: Lease or Buy, and Debt Limits',
          lines: [
            'Lease versus buy for equipment',
            'Rent versus own for land',
            'Debt limits and a bad-year stress test',
          ],
        },
      },
      { say: 'A big tractor is a big decision. You can buy it with cash or a loan, or you can lease it: pay a yearly fee for use and give it back.' },
      { say: 'Leasing needs no big down payment, but you own nothing at the end. Buying ties up money, and you keep the tractor and what it is worth.' },
      {
        say: 'Compare total cost over the same period. Here is a $180,000 tractor and a five-year horizon.',
        board: {
          title: 'Lease or buy: a $180,000 tractor, 5 years',
          lines: [
            'Buy: pay $180,000 now, sell for $90,000 in year 5',
            '   Net cost of owning: $90,000',
            'Money tied up: 5% × $180,000 × 5 years = $45,000',
            'Buy: $90,000 + $45,000 = $135,000',
            'Lease: $21,000 × 5 years = $105,000',
          ],
        },
      },
      { say: 'The money you tie up has a cost: interest if you borrowed it, or what the cash could have earned elsewhere. That is easy to forget.' },
      { say: 'In this case leasing costs $30,000 less. But the answer flips if the tractor holds its value better. That is why you run the numbers every time.' },
      {
        check: {
          ask: 'Same tractor, same lease. But the tractor will sell for $120,000 in year 5, not $90,000. Which is true?',
          replies: ['Buying is now much more expensive', 'Leasing is $30,000 cheaper still', 'Buying and leasing cost the same: $105,000', 'The tractor’s resale value does not matter'],
          right: 2,
          why: 'Owning costs $180,000 − $120,000 = $60,000, plus $45,000 for the money tied up: $105,000. That equals the lease. A higher resale value favors buying.',
        },
      },
      {
        say: 'Money is not the whole picture. Ask your tax preparer, and read the lease.',
        board: {
          title: 'What the simple model leaves out',
          lines: [
            'Tax: owning may allow depreciation deductions',
            'Leases may cap hours of use, with fees past the cap',
            'Repairs and who pays for them',
            'Can you buy it at the end, and at what price?',
            'The model ignores when each dollar is paid',
          ],
        },
      },
      {
        lab: {
          title: 'Rent or own the land?',
          at: 0,
          intro: 'Come to the demonstration table. Dale is looking at 160 acres for sale next door, at an example price of $10,000 an acre.',
          steps: [
            {
              do: 'Read the price and the rent',
              see: 'The land sells for $10,000 an acre. Neighbors rent similar land for $250 an acre a year. Property tax is $80 an acre. Dale would borrow at 7%.',
            },
            {
              do: 'Work the yearly cost of owning',
              ask: 'If Dale borrows all $10,000 an acre at 7%, interest plus tax per acre each year is about what?',
              replies: ['$330', '$780', '$1,000'],
              right: 1,
              why: '10,000 × 0.07 = $700 interest, plus $80 tax = $780 an acre. Renting costs $250. Owning costs $530 an acre more each year in cash.',
            },
            {
              do: 'Ask where the payoff comes from',
              ask: 'Why would anyone buy at that price, given the cash cost?',
              replies: ['Land values may rise over time, which adds to wealth', 'Rent is never lower than ownership costs', 'Banks forgive land loans'],
              right: 0,
              why: 'Land’s return has two parts: the rent you save or earn, and any change in the price. Appreciation is a hope, not a promise, and it does not pay this year’s loan.',
            },
            {
              do: 'Run a bad year',
              see: 'If prices drop, Dale still owes the full loan payment. Renters can walk away at lease end. Owners with big loans may have to sell into a weak market.',
            },
          ],
          record: 'In your own words: when might renting land make more sense than buying it?',
          after: 'Owning land builds wealth, but it can starve the farm of cash. Many strong farms rent most of what they work.',
        },
      },
      {
        say: 'Now debt limits. How much borrowing is too much? Lenders give you two guides, and both are rules of thumb.',
        board: {
          title: 'Rules of thumb for debt',
          lines: [
            'Debt-to-asset: under 30% strong · 30–60% caution · over 60% weak',
            'Coverage ratio: 1.25 or more is the common ask',
            'Test it with a bad year, not a good one',
            'These vary by lender and farm type: use them as a guide',
          ],
        },
      },
      { say: 'The debt-to-asset ratio shows how exposed the balance sheet is. The coverage ratio shows whether cash flow can keep up with payments.' },
      {
        check: {
          ask: 'A farm owns $2,000,000 in assets and owes $1,500,000. What is its debt-to-asset ratio, and how does it rate on the rule of thumb?',
          replies: ['25%, strong', '60%, caution', '75%, strong', '75%, weak'],
          right: 3,
          why: '1,500,000 ÷ 2,000,000 = 0.75, or 75 percent. Over 60 percent is weak on the rule of thumb, meaning a bad year or a drop in land values can wipe out its equity quickly.',
        },
      },
      {
        say: 'Back to Nell’s bad-year test. Ask: if revenue falls, can we still make the payments? Let’s run one.',
        board: {
          title: 'The stress test',
          lines: [
            'Start with the normal year',
            'Cut revenue (or yields, or prices) by a set percent',
            'Keep costs and loan payments the same',
            'Recompute cash available ÷ payments',
          ],
        },
      },
      {
        solve: {
          title: 'A bad-year stress test',
          prompt: 'A farm normally takes in $600,000 and has $450,000 of cash costs, leaving $150,000 for debt payments of $120,000 a year. If revenue falls 10% and costs stay the same, what is the new coverage ratio? Round to two decimals.',
          answer: 0.75,
          tolerance: 0.01,
          hints: [
            'First find the new revenue: 10% less than $600,000.',
            'New revenue is $540,000. Cash available = revenue minus the $450,000 of costs.',
            '540,000 − 450,000 = 90,000. Divide by the $120,000 of payments.',
          ],
          solution: 'New revenue = 600,000 × 0.90 = 540,000. Cash available = 540,000 − 450,000 = 90,000. Coverage = 90,000 ÷ 120,000 = 0.75. Normal coverage was 1.25.',
          after: 'A 10 percent drop took the farm from comfortable to short. That is how thin the margin really is.',
        },
      },
      { say: 'If coverage falls below 1 in a bad year, the farm must cut costs, sell something or borrow more. None of those is a plan. Borrow less.' },
      { say: 'If trouble comes, talk to your lender early. Lenders, FSA included, can often restructure a loan if they hear before payments are missed.' },
      {
        explain: {
          ask: 'Explain why a farm’s debt should be tested against a bad year.',
          look: ['bad year', 'payments', 'revenue', 'coverage'],
          model: 'Good years hide risk. A bad year shows whether cash flow can still cover the payments, which is what keeps the farm and the loan alive.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Compare lease and buy by total cost, counting the cost of the money tied up and the resale value.',
      'Owning land brings appreciation but can cost far more in cash than renting.',
      'Rules of thumb: debt-to-asset under 30 percent is strong, over 60 percent weak; coverage of 1.25 or more.',
      'A stress test asks if the payments still work when revenue falls. Talk to your lender early.',
    ],
    words: [
      { term: 'lease', means: 'a contract to use equipment or land for a fee, then give it back' },
      { term: 'resale value', means: 'what an asset can be sold for later' },
      { term: 'appreciation', means: 'a rise in an asset’s price over time' },
      { term: 'stress test', means: 'rerunning a plan with a bad year to see if it survives' },
      { term: 'debt service', means: 'the principal and interest due on loans' },
      { term: 'restructure', means: 'change a loan’s terms so the borrower can keep paying' },
    ],
    homework: {
      deed: 'Run a lease-versus-buy comparison on a real machine',
      how: 'Pick a tractor, truck or other equipment. Look up a used price and what similar ones sell for after five years. Make up a fair lease payment. Work out total cost both ways, the way we did on the board.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A farm has $300,000 in assets and $120,000 in liabilities. What is its net worth?',
    replies: ['$180,000', '$420,000', '$120,000', '$300,000'],
    right: 0,
    why: 'Net worth is assets minus liabilities: 300,000 − 120,000 = $180,000. Adding them, or reading off one side, is a common slip.',
  },
  {
    ask: 'A farmer is rich in land but out of cash in March. Which statement was built to spot that problem?',
    replies: ['The balance sheet', 'The cash flow plan', 'A land appraisal', 'The net worth line'],
    right: 1,
    why: 'The cash flow plan shows cash in and out by month, so it shows when cash will run short. The balance sheet shows one day, and land value is not cash.',
  },
  {
    ask: 'A farmer borrows $80,000 at 6.5 percent for nine months. How much interest does she owe?',
    replies: ['$5,200', '$520', '$4,333', '$3,900'],
    right: 3,
    why: 'Interest = principal × rate × time: 80,000 × 0.065 × 0.75 = $3,900. $5,200 would be a full year.',
  },
  {
    ask: 'In the early years of a term loan, which is true of each payment?',
    replies: ['It is mostly principal', 'It is half and half', 'It is mostly interest', 'It is all interest'],
    right: 2,
    why: 'Interest is the balance times the rate, and the balance is highest at the start. As the balance falls, more of each payment goes to principal.',
  },
  {
    ask: 'A lender sees a borrower with strong collateral but weak cash flow. What does the lender mostly worry about?',
    replies: ['Whether the loan can be repaid from the farm’s cash flow', 'Whether the land can be sold', 'Whether the rate is fixed', 'Whether the farmer lives nearby'],
    right: 0,
    why: 'Capacity, the ability to repay from cash flow, comes first. Collateral is only the backup if repayment fails.',
  },
  {
    ask: 'Cash available for debt is $90,000 a year and loan payments are $72,000. What is the coverage ratio?',
    replies: ['0.80', '1.25', '1.80', '18,000'],
    right: 1,
    why: '90,000 ÷ 72,000 = 1.25. It is cash available divided by the payments due.',
  },
  {
    ask: 'What is true of the Farm Credit System?',
    replies: ['It is a bank owned by the federal government', 'It takes deposits like a local bank', 'It is a network of lending cooperatives owned by their borrowers', 'It lends only to beginning farmers'],
    right: 2,
    why: 'The Farm Credit System’s associations are owned by the farmers who borrow from them. It funds loans by selling bonds, not by taking deposits.',
  },
  {
    ask: 'A bank lends $200,000 under a 90 percent FSA guarantee. It loses $50,000 when the loan fails. How much does the guarantee cover?',
    replies: ['$50,000', '$5,000', '$180,000', '$45,000'],
    right: 3,
    why: 'The guarantee covers 90 percent of the loss: 0.90 × 50,000 = $45,000. The bank still bears $5,000.',
  },
  {
    ask: 'Lender A charges 6% on $100,000 for a year with a $1,500 fee. Lender B charges 6.5% with no fee. Which costs less?',
    replies: ['B, by $1,000', 'A, because the rate is lower', 'They cost the same', 'B, by $500'],
    right: 0,
    why: 'A costs $6,000 + $1,500 = $7,500. B costs $6,500, so B is cheaper by $1,000. The fee outweighed the lower rate.',
  },
  {
    ask: 'A farm owns $1,000,000 in assets and owes $800,000. By the usual rule of thumb, how is its debt-to-asset ratio rated?',
    replies: ['Strong, under 30%', 'Weak, over 60%', 'Caution, 30 to 60%', 'It cannot be rated without income'],
    right: 1,
    why: '800,000 ÷ 1,000,000 = 80 percent, which is over 60 percent. Lenders see little room for a bad year.',
  },
];
