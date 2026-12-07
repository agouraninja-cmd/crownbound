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
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'agbu303-5',
    title: 'Balance sheets: harder cases and the usual mistakes',
    minutes: 12,
    goals: [
      'Sort a messy list into current and long-term, assets and liabilities',
      'Find the errors that make a balance sheet lie',
      'Work net worth and the ratios on a fresh farm',
    ],
    steps: [
      {
        say: 'Welcome back to the Counting Loft. Unit one taught you the statements. This unit makes you quick and careful with them, on messier farms.',
        board: {
          title: 'AGBU 303 · Lesson 5: Balance Sheets, Harder Cases',
          lines: [
            'Sorting a messy list: current, intermediate, long-term',
            'The mistakes that make a balance sheet lie',
            'Net worth and the ratios, worked twice',
          ],
        },
      },
      { say: 'Real farms do not hand you a clean list. You get a shoebox, a bank statement and a loan letter. Your job is to put every item in its place.' },
      { say: 'Three buckets help. Current: cash or due within a year. Intermediate: machinery and breeding stock. Long-term: land and buildings.' },
      {
        say: 'Here is Hannah’s hay and vegetable farm on December 31. First her assets, sorted by how fast they turn to cash.',
        board: {
          title: 'Hannah’s farm · assets, Dec 31',
          lines: [
            'Current: cash 18,000 · hay sold, unpaid 22,000',
            'Current: hay and feed on hand 60,000 · seed paid ahead 15,000',
            'Current total: $115,000',
            'Machinery $210,000 · Land $480,000',
            'Total assets: $805,000',
          ],
        },
      },
      { say: 'Notice the unpaid hay. Money a customer owes you is an asset called accounts receivable. It is not cash yet, but it will be soon.' },
      {
        say: 'Now her debts. This is where beginners slip, so look at the first line.',
        board: {
          title: 'Hannah’s farm · liabilities, Dec 31',
          lines: [
            'Current: bills 14,000 · interest owed so far 6,000',
            'Current: operating loan 55,000 · term loan due this year 24,000',
            'Current total: $99,000',
            'Long-term: rest of the term loans $300,000',
            'Total liabilities: $399,000',
          ],
        },
      },
      { say: 'Interest owed so far is real. If the loan runs from March to the next March, interest has built up that nobody has paid. That is accrued interest.' },
      { say: 'Net worth is 805,000 minus 399,000: $406,000. Working capital is 115,000 minus 99,000: $16,000. The current ratio is about 1.16.' },
      { say: 'Debt-to-asset is 399 over 805, about 50 percent. By the rule of thumb from lesson four, that is caution. Equity-to-asset is the other half.' },
      {
        check: {
          ask: 'Hannah’s balance sheet shows total assets of $805,000 and net worth of $406,000. What is her equity-to-asset ratio?',
          replies: ['About 50 percent', 'About 5 percent', 'About 100 percent', 'About 20 percent'],
          right: 0,
          why: 'Equity is net worth. 406,000 ÷ 805,000 is about 0.50. It always adds to 100 percent with debt-to-asset: what the lenders own plus what you own is the whole farm.',
        },
      },
      {
        say: 'Now the mistakes. I have seen every one of these in a real loan file. Copy this list; you will check your own work against it.',
        board: {
          title: 'Five ways a balance sheet lies',
          lines: [
            'Whole mortgage listed as current (only this year’s part is)',
            'Accrued interest and unpaid bills left out',
            'Land at an old price, or machinery at a hopeful one',
            'Personal items mixed in with the farm’s',
            'Assets and debts from two different dates',
          ],
        },
      },
      { say: 'Lenders usually want land at current market value, and also the cost basis, which is what you paid. Cost basis is the number your tax return uses.' },
      {
        check: {
          ask: 'A farmer lists a $300,000 mortgage as one current liability. Payments due this year are $20,000. What is the effect?',
          replies: ['None: it is all one loan', 'Current liabilities are overstated by $280,000, so working capital looks terrible', 'Net worth rises by $280,000', 'Assets are overstated by $280,000'],
          right: 1,
          why: 'Only the $20,000 due in twelve months is current. Listing all $300,000 there makes working capital look far worse than it is. Net worth does not change, since total debt is the same.',
        },
      },
      {
        solve: {
          title: 'Fix the working capital',
          prompt: 'A farm lists current assets of $150,000. Under current liabilities it lists bills and the operating loan, $60,000, plus its whole $400,000 mortgage, of which only $30,000 is due this year. What is the corrected working capital?',
          answer: 60000,
          tolerance: 0,
          unit: 'dollars',
          hints: [
            'Only the part of the mortgage due this year belongs in current liabilities.',
            'Corrected current liabilities are the $60,000 plus the $30,000 that is due.',
            'Working capital = 150,000 − 90,000.',
          ],
          solution: 'Corrected current liabilities = 60,000 + 30,000 = 90,000. Working capital = 150,000 − 90,000 = $60,000. As first listed it was −$310,000, which would have scared any lender.',
          after: 'Same farm, same debt. One sorting mistake turned a comfortable farm into a disaster on paper.',
        },
      },
      {
        solve: {
          title: 'What was left out',
          prompt: 'A statement shows assets of $900,000 and liabilities of $350,000. It left out $8,000 of accrued interest and $5,000 of unpaid bills. What is the corrected net worth?',
          answer: 537000,
          tolerance: 0,
          unit: 'dollars',
          hints: [
            'Both missing items are debts, so liabilities go up.',
            'Corrected liabilities = 350,000 + 8,000 + 5,000.',
            'Net worth = 900,000 − 363,000.',
          ],
          solution: 'Corrected liabilities = 350,000 + 8,000 + 5,000 = 363,000. Net worth = 900,000 − 363,000 = $537,000. The first version overstated it by $13,000.',
          after: 'Leaving out debts is the way to flatter yourself and fool nobody. Lenders check.',
        },
      },
      { say: 'Land and machinery are the big ones, so check their values first. A 10 percent error on land moves net worth more than every bill combined.' },
      { say: 'A habit to take to work: after you build a statement, read it back as the lender would and ask, "What would I question here?" Fix it before they ask.' },
      { note: { prompt: 'In your own words: which of the five mistakes would you be most likely to make, and how will you catch it?', example: 'I would most likely ... so I will check ... before I hand it in.' } },
      { pause: PAUSE },
    ],
    recap: [
      'Sort every item by how fast it turns to cash or comes due: only the part of a loan due this year is current.',
      'Accrued interest, unpaid bills and receivables belong on the sheet, on the right side.',
      'Net worth plus debt always equals total assets, so equity-to-asset and debt-to-asset add to 100 percent.',
      'Read your own statement as the lender would, and fix the weak spots first.',
    ],
    words: [
      { term: 'accounts receivable', means: 'money customers owe the farm for what it has sold' },
      { term: 'accrued interest', means: 'interest that has built up on a loan but has not been paid yet' },
      { term: 'equity-to-asset', means: 'net worth divided by total assets: the owner’s share of the farm' },
      { term: 'market value', means: 'what an asset would sell for today' },
      { term: 'cost basis', means: 'what was paid for an asset; the number tax returns use' },
    ],
    homework: {
      deed: 'Rebuild your personal balance sheet with current and long-term parts',
      how: '1. Open your lesson 1 balance sheet, or start a new one on paper or in a spreadsheet. 2. Split what you own into current (cash, money owed to you) and long-term (car, savings you will not touch). 3. Split what you owe into due within a year and later; add any unpaid bills and interest owed. 4. Work out net worth, working capital and debt-to-asset. 5. Write one line: what would a lender question here?',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'agbu303-6',
    title: 'Cash flow plans month by month, and the operating loan',
    minutes: 13,
    goals: [
      'Build a seasonal cash flow and find the peak borrowing',
      'Place each item in the month the cash really moves',
      'Catch the common errors in a cash flow plan',
    ],
    steps: [
      {
        say: 'Last time we checked a balance sheet. Today we do the statement that actually predicts a farm’s trouble: the cash flow plan, one season at a time.',
        board: {
          title: 'AGBU 303 · Lesson 6: Cash Flow and the Operating Loan',
          lines: [
            'Cash moves in a season: out in spring, in at harvest',
            'Peak borrowing and the cushion',
            'Errors that ruin a cash flow plan',
          ],
        },
      },
      { say: 'A farm spends before it earns. Seed, fertilizer and rent are paid in spring. The crop is sold in fall. The gap is filled by an operating loan.' },
      {
        say: 'Picture the year as a bowl. Cash drains out through spring and summer, hits bottom just before harvest, and refills in the fall.',
        board: {
          title: 'The shape of a farm’s year',
          lines: [
            'Spring: inputs and rent go out, little comes in',
            'Summer: fuel, labor, repairs keep going out',
            'Fall: the crop is sold, cash floods in',
            'The operating loan fills the bowl until then',
          ],
        },
      },
      {
        say: 'Here is Hannah’s plan by quarter. Cash in and cash out are already totaled from her monthly sheet.',
        board: {
          title: 'Hannah’s cash flow by quarter ($)',
          lines: [
            'Start of year cash: 20,000',
            'Jan–Mar: in 40,000 · out 100,000 · net −60,000',
            'Apr–Jun: in 30,000 · out 140,000 · net −110,000',
            'Jul–Sep: in 70,000 · out 90,000 · net −20,000',
            'Oct–Dec: in 330,000 · out 70,000 · net +260,000',
          ],
        },
      },
      { say: 'Track the running cash. After quarter one it is minus 40,000. After two, minus 150,000. After three, minus 170,000. Then harvest pays.' },
      { say: 'Check your arithmetic by adding all four quarters: net for the year is −60 −110 −20 +260 = +70 thousand, so she ends with 90,000 on hand.' },
      { say: 'Cash cannot really go negative, so the operating loan fills the hole. The deepest point is the peak borrowing: the line of credit she must ask for.' },
      { say: 'Smart farmers keep a cushion, a minimum cash balance, so a late check or a repair does not break the plan. Say Hannah wants $10,000 on hand.' },
      {
        solve: {
          title: 'Peak borrowing',
          prompt: 'Using Hannah’s quarters: she starts with $20,000 and wants at least $10,000 cash at all times. What operating loan balance does she need at the lowest point, before any interest?',
          answer: 180000,
          tolerance: 0,
          unit: 'dollars',
          hints: [
            'Find the lowest running cash: it is after the third quarter.',
            'Running cash after Q3 is 20,000 − 60,000 − 110,000 − 20,000.',
            'Cash is −170,000, so to hold +10,000 she must borrow 170,000 plus 10,000.',
          ],
          solution: 'Running cash: 20 − 60 = −40; −40 − 110 = −150; −150 − 20 = −170 (thousand). To end the quarter with $10,000, she borrows 170,000 + 10,000 = $180,000.',
          after: 'Note the peak comes just before harvest, not in spring. Many farmers ask for a line that is too small because they look only at the first quarter.',
        },
      },
      {
        check: {
          ask: 'Hannah’s plan shows net cash of +$260,000 in the last quarter. What should she do with it first?',
          replies: ['Spend it on new equipment', 'Pay the operating loan back to zero, then plan the rest', 'Move it all to her family account', 'Nothing, since it is a profit'],
          right: 1,
          why: 'An operating loan is meant to be repaid out of the harvest. After that, the leftover covers term loan payments, taxes and next spring’s costs. Spending first is how farms end up borrowing again.',
        },
      },
      {
        say: 'Timing is where plans go wrong. Put each item in the month the money actually moves, not the month you earned it or thought about it.',
        board: {
          title: 'Place cash in the right month',
          lines: [
            'Seed and fertilizer: when paid, often spring',
            'Rent: on the date in the lease',
            'Crop sales: when the check arrives, not when it is hauled',
            'Loan payments: the due date',
            'Estimated taxes: the quarterly due dates',
          ],
        },
      },
      { say: 'Two more mistakes: counting depreciation as cash out, and leaving out loan principal. From unit one, depreciation is not cash and principal is.' },
      {
        solve: {
          title: 'Correct the plan',
          prompt: 'A plan shows net cash for the year of +$30,000. It counted $25,000 of depreciation as cash out, and it left out a $40,000 loan principal payment. What is the correct net cash?',
          answer: 15000,
          tolerance: 0,
          unit: 'dollars',
          hints: [
            'Depreciation is not cash out, so add it back.',
            'Principal is cash out, so take it away.',
            '30,000 + 25,000 − 40,000.',
          ],
          solution: 'Add back depreciation: 30,000 + 25,000 = 55,000. Subtract the principal payment: 55,000 − 40,000 = $15,000. The plan was off by $15,000, in the wrong direction.',
          after: 'Two small mistakes, and the plan was too hopeful by half. Always walk down the list of cash out and ask, "Did money actually leave?"',
        },
      },
      {
        check: {
          ask: 'A plan has the whole $330,000 crop sale in October, but the buyer pays in January. What is the problem?',
          replies: ['None: a sale is a sale', 'It makes the October cash look too high and the peak loan too small', 'It lowers the farm’s net worth', 'It means the crop is worth less'],
          right: 1,
          why: 'Cash flow follows the check, not the sale. Putting money in the wrong month hides the borrowing the farm will really need, and the line runs out before the buyer pays.',
        },
      },
      {
        say: 'Before you trust a plan, run this short list down the page.',
        board: {
          title: 'Cash flow plan checklist',
          lines: [
            'Does beginning cash equal last period’s ending cash?',
            'Are taxes, insurance and family living all in?',
            'Is loan principal in, and depreciation out?',
            'Are sales in the month the check arrives?',
            'Are prices a little lower and costs a little higher?',
          ],
        },
      },
      { say: 'One last habit: plan with prices a little lower than today’s and costs a little higher. A plan that works only at today’s best price is a wish.' },
      { note: { prompt: 'In your own words: why is the peak of the operating loan usually just before harvest?', example: 'The peak comes late because ... keeps adding up until ...' } },
      { pause: PAUSE },
    ],
    recap: [
      'A cash flow plan runs through the season; the lowest running cash sets the peak borrowing.',
      'Add a cushion: a minimum cash balance so small surprises do not break the plan.',
      'Put each item in the month the money moves; sales count when paid, loan principal counts as cash out.',
      'Depreciation is not cash out; and plan with cautious prices, not the best ones.',
    ],
    words: [
      { term: 'running cash', means: 'the cash balance after each period’s in and out are added up' },
      { term: 'peak borrowing', means: 'the highest operating loan balance the plan needs' },
      { term: 'line of credit', means: 'a loan limit you can draw from and repay as needed' },
      { term: 'cushion', means: 'a minimum cash balance kept in case something goes wrong' },
      { term: 'timing', means: 'the month in which money actually moves' },
    ],
    homework: {
      deed: 'Plan one real month of your money by week and find the lowest point',
      how: '1. Open your bank app or last statement. 2. In a spreadsheet or on paper, list cash in and cash out for the next four weeks, in the week each will really move (rent, pay, phone, subscriptions). 3. Start with today’s balance and keep a running total for each week. 4. Mark the lowest week and how much cushion you keep. 5. Write one thing to move if the low point is too low.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'agbu303-7',
    title: 'Loan payments: monthly math, terms and extra payments',
    minutes: 13,
    goals: [
      'Find a monthly payment and the first month’s interest',
      'Compare a longer term with a shorter one',
      'Say what an extra payment saves, and read a rate honestly',
    ],
    steps: [
      {
        say: 'In unit one we used yearly payments. Real loans are mostly monthly. Today you practice the math you would do at a loan officer’s desk.',
        board: {
          title: 'AGBU 303 · Lesson 7: Loan Payment Math',
          lines: [
            'Monthly rate = yearly rate ÷ 12',
            'Number of payments = years × 12',
            'Term, extra payments and the true cost',
          ],
        },
      },
      { say: 'A loan officer does this all day. The numbers are not hard. The slips are in the units, so slow down on those.' },
      { say: 'The usual slip is mixing units. If the payments are monthly, the rate must be monthly and the count must be in months too.' },
      {
        say: 'Take a $120,000 loan at 6 percent, repaid over 15 years of monthly payments. Set it up first.',
        board: {
          title: '$120,000 at 6%, 15 years, monthly',
          lines: [
            'Monthly rate: 6% ÷ 12 = 0.5% = 0.005',
            'Number of payments: 15 × 12 = 180',
            'Spreadsheet: =PMT(0.005, 180, −120000)',
            'Payment: $1,012.63',
            'Month 1 interest: 120,000 × 0.005 = $600.00',
          ],
        },
      },
      { say: 'Month one: interest is $600. The payment is $1,012.63, so $412.63 pays down the loan. Same pattern as unit one, only twelve times a year.' },
      { say: 'Total paid over 180 payments is about $182,273. That is the $120,000 you borrowed plus about $62,273 in interest. Interest is the price of time.' },
      {
        check: {
          ask: 'Quarterly payments, 10 years, 8 percent a year. What do you type into a payment formula as the rate per period and the number of periods?',
          replies: ['0.08 and 10', '0.02 and 40', '0.0067 and 120', '0.04 and 20'],
          right: 1,
          why: 'Four payments a year means 8 ÷ 4 = 2 percent per period and 10 × 4 = 40 periods. Always match the rate and the count to how often you pay.',
        },
      },
      { say: 'Now stretch the term. Same loan over 20 years instead of 15. The payment falls, and everyone likes that. Look at the cost.' },
      {
        say: 'Compare the two side by side.',
        board: {
          title: 'Same $120,000 at 6%: 15 years or 20?',
          lines: [
            '15 years: pay $1,012.63 a month, interest about $62,270',
            '20 years: pay $859.72 a month, interest about $86,330',
            'Longer term: $152.91 less a month',
            'Longer term: about $24,060 more interest',
          ],
        },
      },
      { say: 'A longer term eases cash flow today and costs more in total. Farms with thin cash often choose it on purpose. Just know the price.' },
      {
        solve: {
          title: 'First month’s interest',
          prompt: 'A farm borrows $90,000 for a new baler at 7.2% a year, with monthly payments. How much of the first month’s payment is interest?',
          answer: 540,
          tolerance: 0,
          unit: 'dollars',
          hints: [
            'First find the monthly rate: 7.2% divided by 12.',
            'The monthly rate is 0.6 percent, or 0.006.',
            'Interest = 90,000 × 0.006.',
          ],
          solution: 'Monthly rate = 7.2% ÷ 12 = 0.6% = 0.006. Interest = 90,000 × 0.006 = $540.',
          after: 'Always interest first, from the balance at the start of the month. Whatever is left of the payment reduces the loan.',
        },
      },
      {
        solve: {
          title: 'The monthly payment',
          prompt: 'Same $90,000 baler loan at 7.2%, but now repaid over 5 years, 60 monthly payments. Use a spreadsheet’s PMT, =PMT(0.006, 60, −90000). What is the monthly payment?',
          answer: 1790.61,
          tolerance: 0.5,
          unit: 'dollars',
          hints: [
            'Open a spreadsheet or a loan calculator. Rate per month 0.006, 60 payments, amount 90,000.',
            'PMT gives a negative number when the amount is entered as positive. Ignore the sign.',
            'The answer is about one thousand seven hundred and ninety dollars.',
          ],
          solution: 'PMT with rate 0.006, 60 periods and 90,000 gives about $1,790.61 a month. Over 60 payments that is about $107,437, so interest is about $17,437.',
          after: 'Notice how much of that is interest. Machinery loans are short for a reason: the machine wears out while you pay.',
        },
      },
      { say: 'Extra payments are the farmer’s friend. On the 15-year loan, an extra $100 a month goes straight to principal, since interest is only on the balance.' },
      { say: 'It pays the loan off in about 13 years, 156 payments instead of 180, and saves about $9,400 in interest. Check your loan allows it without a penalty.' },
      {
        check: {
          ask: 'A lender advertises 6 percent but charges a 2 percent fee up front. Why does the APR come out higher than 6 percent?',
          replies: ['APR is always the same as the rate', 'APR counts the fee as part of the cost of borrowing', 'APR only counts the first year', 'APR is the lender’s profit margin'],
          right: 1,
          why: 'The annual percentage rate folds certain fees into the cost, so the same loan shows a higher APR than its rate. Compare APRs when fees differ, and ask what is included.',
        },
      },
      {
        say: 'Put the checks on one board so you can run them every time.',
        board: {
          title: 'Check every loan calculation',
          lines: [
            'Rate and count match how often you pay',
            'Month 1 interest = balance × monthly rate',
            'Payment is bigger than month 1 interest',
            'Total interest = payment × count − amount borrowed',
          ],
        },
      },
      { say: 'Two checks every time: does the payment make sense for the size of the loan, and does month one’s interest equal balance times the monthly rate?' },
      {
        explain: {
          ask: 'Explain to a friend why a longer loan term lowers the payment but costs more in total.',
          look: ['interest', 'longer', 'balance', 'payment'],
          model: 'A longer term spreads the same principal over more months, so each payment is smaller. But the balance stays high longer, so more interest builds up, and the total cost is higher.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'For monthly payments use the monthly rate (yearly ÷ 12) and the count in months.',
      'Month one’s interest is the balance times the monthly rate; the rest of the payment pays principal.',
      'A longer term lowers the payment and raises the total interest; an extra payment does the opposite.',
      'APR folds fees into the rate, so compare APRs when fees differ.',
    ],
    words: [
      { term: 'amortization', means: 'paying a loan off in scheduled payments over time' },
      { term: 'PMT', means: 'the spreadsheet function that finds a loan payment' },
      { term: 'APR', means: 'annual percentage rate: the yearly cost of a loan including certain fees' },
      { term: 'prepayment', means: 'paying extra on a loan ahead of schedule' },
      { term: 'monthly rate', means: 'the yearly rate divided by 12' },
    ],
    homework: {
      deed: 'Compare two terms for a real loan in a spreadsheet',
      how: '1. Pick a loan you or a family member has, or a made-up $25,000 loan at 6%. 2. In a spreadsheet, use =PMT(rate/12, years*12, -amount) for two different terms, such as 5 and 8 years. 3. For each, multiply the payment by the number of payments and subtract the loan to get total interest. 4. Add a third line with an extra $50 a month and note how many months it saves. 5. Write the lesson in one sentence.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'agbu303-8',
    title: 'Lease or buy, land payments and stress tests, harder cases',
    minutes: 14,
    goals: [
      'Work a lease with hour limits against buying, in dollars',
      'Stress a farm with two bad things at once',
      'Find how far revenue can fall before the payments fail',
    ],
    steps: [
      {
        say: 'We finish the practice unit by going back to lesson four’s two big questions, with the catches that real contracts add.',
        board: {
          title: 'AGBU 303 · Lesson 8: Lease, Buy and Stress, Harder',
          lines: [
            'A lease with a limit on hours',
            'Stress testing two things at once',
            'The break-even: how far can revenue fall?',
          ],
        },
      },
      { say: 'Remember the tractor? Buying cost us $135,000 over five years, and leasing at $21,000 a year cost $105,000. Leasing looked like the winner.' },
      { say: 'Now read the lease more closely. This one allows 600 hours of use a year. Past that, you pay $60 for every extra hour.' },
      {
        say: 'Say the farm really uses the tractor 750 hours a year. Work out what the contract costs.',
        board: {
          title: 'The lease with a limit',
          lines: [
            'Allowed: 600 hours a year. Farm uses: 750',
            'Extra hours: 150 a year',
            'Extra fee: 150 × $60 = $9,000 a year',
            'Over 5 years: $45,000',
            'Lease total: 105,000 + 45,000 = $150,000',
          ],
        },
      },
      {
        solve: {
          title: 'Lease or buy, with hours',
          prompt: 'The tractor costs $135,000 to own over five years, counting the money tied up. The lease is $105,000 plus an extra-hour fee of $9,000 a year. How much cheaper is buying than leasing?',
          answer: 15000,
          tolerance: 0,
          unit: 'dollars',
          hints: [
            'Add the fees for five years to the lease payments.',
            'The fees are 9,000 × 5 = 45,000, so leasing costs 150,000.',
            '150,000 − 135,000.',
          ],
          solution: 'Extra-hour fees = 9,000 × 5 = 45,000. Lease total = 105,000 + 45,000 = 150,000. Buying is cheaper by 150,000 − 135,000 = $15,000.',
          after: 'The same lease that looked $30,000 cheaper turned into $15,000 more expensive. The fine print decided it, so read it.',
        },
      },
      {
        check: {
          ask: 'The farm will use the tractor only 450 hours a year. What does that do to the lease comparison?',
          replies: ['The lease gets cheaper than $105,000', 'The lease total stays $105,000, since the limit is not passed', 'The lease gets more expensive', 'Buying becomes free'],
          right: 1,
          why: 'Under the limit there is no extra fee, so the lease costs its $105,000. Under-use does not usually earn a refund, so a lease is best when usage is steady and near the limit.',
        },
      },
      { say: 'Lease or buy is never only about price. Ask who pays for repairs and what happens at the end of the lease before you sign.' },
      { say: 'On to stress tests. Last time we cut revenue only. Real bad years often hit yields and prices together. Let us do both.' },
      {
        say: 'Here is a 500-acre grain farm. Costs and payments do not shrink when the crop does.',
        board: {
          title: 'A 500-acre farm, normal year',
          lines: [
            'Yield 180 bushels an acre · price $4.50',
            'Revenue: 500 × 180 × 4.50 = $405,000',
            'Cash costs $300,000 · loan payments $70,000',
            'Cash available: 405,000 − 300,000 = $105,000',
            'Coverage: 105,000 ÷ 70,000 = 1.50',
          ],
        },
      },
      {
        solve: {
          title: 'A two-part bad year',
          prompt: 'The same farm has a bad year: yields fall 10% and the price falls 10%. Costs and payments stay the same. The new revenue is $328,050. What is the new coverage ratio, to two decimals?',
          answer: 0.4,
          tolerance: 0.01,
          hints: [
            'Cash available is the new revenue minus the cash costs of $300,000.',
            '328,050 − 300,000 = 28,050.',
            'Divide 28,050 by the loan payments of 70,000.',
          ],
          solution: 'Revenue is 405,000 × 0.9 × 0.9 = 328,050. Cash available = 328,050 − 300,000 = 28,050. Coverage = 28,050 ÷ 70,000 = about 0.40.',
          after: 'Two 10 percent drops cut revenue by 19 percent, and the cash left for debt by almost three quarters. Bad things multiply.',
        },
      },
      { say: 'Always write down your assumptions. Which numbers did you cut, and which did you hold fixed? A stress test with no stated assumptions proves nothing.' },
      { say: 'A bad year hits harder than the headline. Cutting yield 10 percent and price 10 percent is a revenue cut of 19 percent, not 20, and not 10.' },
      {
        check: {
          ask: 'Why does a 19 percent fall in revenue cut cash available by about 73 percent?',
          replies: ['Because the lender raises the rate', 'Because costs and loan payments stay fixed, so the whole loss comes out of what is left', 'Because taxes rise', 'Because the formula adds the percentages'],
          right: 1,
          why: 'Costs and payments do not shrink in a bad year. The full loss of revenue comes out of cash available, so a modest cut in revenue can wipe out most of the margin.',
        },
      },
      {
        say: 'One more tool: the break-even revenue. How low can revenue fall before cash available just covers the payments, a coverage of 1.0?',
        board: {
          title: 'The break-even revenue',
          lines: [
            'Needed: costs 300,000 + payments 70,000 = $370,000',
            'Normal revenue: $405,000',
            'Room: 405,000 − 370,000 = $35,000',
            'As a share of revenue: 35,000 ÷ 405,000 = 8.6%',
          ],
        },
      },
      { say: 'This farm can lose only 8.6 percent of its revenue before it cannot pay. That is the number a lender wants, and the one a farmer should know cold.' },
      { say: 'What helps? Lower costs, a smaller loan, crop insurance, or a price locked in ahead. Each is a choice you can plan before the year starts.' },
      { note: { prompt: 'In your own words: what are two ways a farm could widen its room before payments fail?', example: 'It could ... or ... because ...' } },
      { pause: PAUSE },
    ],
    recap: [
      'Read lease limits and fees: a lease that looks cheaper can cost more once extra-use fees are added.',
      'A stress test should cut yield and price together, with costs and payments held fixed.',
      'Break-even revenue is costs plus payments; the room above it is how far revenue can fall.',
      'Know your room as a percent. It tells you how much risk a farm can carry.',
    ],
    words: [
      { term: 'overage fee', means: 'a charge for using a leased machine past its limit' },
      { term: 'fixed cost', means: 'a cost that stays the same when income falls' },
      { term: 'break-even revenue', means: 'the revenue at which cash available just covers the payments' },
      { term: 'margin', means: 'the room between what comes in and what must go out' },
      { term: 'crop insurance', means: 'a policy that pays when yield or revenue falls below a set level' },
    ],
    homework: {
      deed: 'Stress-test a small budget of your own with two bad things at once',
      how: '1. Write a simple yearly budget for a real or imagined small business: income, costs, loan or other fixed payments. 2. Work out cash available and coverage (cash available ÷ payments). 3. Cut income by two things together, such as 10% fewer sales and a 10% lower price. 4. Redo coverage. 5. Find the break-even income and write what percent of income you can lose.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'agbu303-9',
    title: 'On the job: the loan packet and the cover email',
    minutes: 13,
    goals: [
      'List the documents a lender asks a farm for, and why',
      'Read a Schedule F and adjust cash-basis income toward accrual',
      'Write a short, honest cover email for a loan request',
    ],
    steps: [
      {
        say: 'Unit three is the job. Today you sit on the borrower’s side of the desk: a farmer needs an operating loan and you are the one who builds the packet.',
        board: {
          title: 'AGBU 303 · Lesson 9: The Loan Packet',
          lines: [
            'The case: Maria’s 600-acre corn and soybean farm',
            'The documents a lender asks for, and why',
            'Schedule F, cash versus accrual, and the cover email',
          ],
        },
      },
      { say: 'Maria farms 600 acres of corn and soybeans. Her bank has handled her operating loan for years. This spring she wants a $150,000 line of credit.' },
      { say: 'A loan officer cannot say yes from a phone call. She needs paper. A good packet answers the five Cs before the officer asks.' },
      {
        say: 'Here is what a lender asks a farm for. You will see this list at any ag bank or Farm Credit association, with small differences.',
        board: {
          title: 'The loan packet',
          lines: [
            'Signed request: how much, for what, repaid how',
            'Balance sheet (market value) and cash flow plan',
            'Tax returns for the last three years, with Schedule F',
            'List of debts: lender, balance, rate, payment',
            'Machinery list, crop insurance and land lease copies',
          ],
        },
      },
      { say: 'The lender will also ask your permission to pull a credit report. That is normal. Sign it only for a lender you are actually applying to.' },
      { say: 'The tax return matters most. Farm income goes on Schedule F, called Profit or Loss From Farming. It attaches to the personal tax return, Form 1040.' },
      { say: 'Many farms file on the cash method: income counts when received, expenses when paid. That is simple, but it can swing the profit up or down.' },
      {
        check: {
          ask: 'Maria pays $60,000 for next year’s seed in December and files on the cash method. What happens to this year’s Schedule F profit?',
          replies: ['It is higher, since she has more assets', 'It is lower, because the expense counts when paid', 'It does not change', 'It is higher, because seed is not an expense'],
          right: 1,
          why: 'On the cash method the expense counts in the year it is paid, so this year’s profit looks lower, and next year’s higher. Lenders adjust for it to see the true picture.',
        },
      },
      {
        say: 'So lenders adjust cash income toward accrual: they add what was earned but not yet received, and subtract what was owed but not yet paid.',
        board: {
          title: 'From cash income to accrual income',
          lines: [
            'Start: net farm income on Schedule F (cash method)',
            '+ Increase in grain and crop inventory',
            '+ Increase in inputs paid for ahead',
            '− Increase in bills owed but unpaid',
            '= Net farm income, accrual adjusted',
          ],
        },
      },
      {
        solve: {
          title: 'Adjust the income',
          prompt: 'Maria’s Schedule F shows cash income $410,000 and expenses $355,000. Her unsold grain rose $30,000 and inputs paid ahead rose $5,000. Her unpaid bills rose $12,000. What is her accrual-adjusted net farm income?',
          answer: 78000,
          tolerance: 0,
          unit: 'dollars',
          hints: [
            'First find the cash profit: income minus expenses.',
            'Cash profit is 410,000 − 355,000 = 55,000.',
            'Add 30,000 and 5,000, then subtract 12,000.',
          ],
          solution: 'Cash profit = 410,000 − 355,000 = 55,000. Adjust: +30,000 inventory, +5,000 prepaid, −12,000 unpaid bills. 55,000 + 35,000 − 12,000 = $78,000.',
          after: 'The cash method understated her by $23,000. A lender who reads only the tax return would misjudge her.',
        },
      },
      { say: 'One more document: the debt list. Lenders want every loan, with who holds it, the balance, the rate and the payment. They will find any you leave out.' },
      {
        solve: {
          title: 'Total scheduled payments',
          prompt: 'Maria’s debts: tractor loan, $8,400 a year. Land mortgage, $22,500 a year. Truck loan, $450 a month. What are her total scheduled loan payments for the year?',
          answer: 36300,
          tolerance: 0,
          unit: 'dollars',
          hints: [
            'One payment is monthly. Turn it into a yearly figure first.',
            '450 × 12 = 5,400.',
            '8,400 + 22,500 + 5,400.',
          ],
          solution: 'Truck loan = 450 × 12 = 5,400 a year. Total = 8,400 + 22,500 + 5,400 = $36,300 a year.',
          after: 'Mixing months and years in a debt list is a classic error. A lender will catch it, and trust you a little less.',
        },
      },
      { say: 'Ethics matter here. Giving a lender false or incomplete information on an application is not just bad manners. It can be a crime.' },
      {
        say: 'Last piece: the cover email. It is short, so the loan officer can see the request in half a minute and open your attachments.',
        board: {
          title: 'The cover email',
          lines: [
            'Subject: Operating line request, Maria Ortiz Farms',
            'What: $150,000 line, April to January, for crop inputs',
            'Repaid from the fall crop; the plan’s cash flow is attached',
            'Attached: statements, tax returns, plan, debts, insurance',
            'Close: offer to meet, and give a phone number',
          ],
        },
      },
      {
        check: {
          ask: 'Maria’s debt list leaves out a small truck loan she thinks does not count. What is the likely result?',
          replies: ['Nothing: it is small', 'The lender finds it on the credit report and trusts her other numbers less', 'Her coverage ratio rises, so she is approved', 'The truck loan is cancelled'],
          right: 1,
          why: 'Credit reports show loans. A missing one looks like hiding, even if it was a mistake, and a lender then doubts every other number. List every debt.',
        },
      },
      { say: 'Notice what it does not do. It does not oversell. It states the amount, the use and the repayment source, and then gets out of the way.' },
      {
        explain: {
          ask: 'Explain to a new farmer why the lender asks for three years of tax returns, not just one.',
          look: ['pattern', 'trend', 'year', 'income'],
          model: 'One year can be unusually good or bad. Three years show a pattern: how steady income is, and how the farm does in good and bad years. Lenders lend to the pattern.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A loan packet has a signed request, statements, tax returns, a debt list and supporting papers.',
      'Farm income goes on Schedule F; the cash method can swing profit, so lenders adjust toward accrual.',
      'List every debt, in the same units, with balance, rate and payment.',
      'A cover email states the amount, the use and the repayment source, honestly and briefly.',
    ],
    words: [
      { term: 'Schedule F', means: 'the tax form that reports a farm’s profit or loss' },
      { term: 'cash method', means: 'counting income when received and expenses when paid' },
      { term: 'accrual', means: 'counting income when earned and expenses when owed' },
      { term: 'line of credit', means: 'a loan limit you can draw from and repay as needed' },
      { term: 'packet', means: 'the set of documents sent to a lender with a loan request' },
      { term: 'debt schedule', means: 'a list of every loan with lender, balance, rate and payment' },
    ],
    homework: {
      deed: 'Draft a loan packet checklist and cover email for a pretend loan',
      how: '1. Pick a small pretend venture: a market garden, a hay field, a cattle share, or your own idea. 2. Imagine a $20,000 loan to start it. 3. Write a checklist of the documents from today’s board, and mark which you could really produce today. 4. Draft a cover email of five or six lines in the style on the board. 5. Save both in one file. Do not send it to a real lender.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'agbu303-10',
    title: 'On the job: underwriting a loan and writing the credit memo',
    minutes: 14,
    goals: [
      'Work a lender’s repayment capacity and coverage ratio',
      'Measure the collateral against the loan',
      'Write the short credit memo that recommends yes, no or yes with conditions',
    ],
    steps: [
      {
        say: 'Now we change chairs. Today you are the loan analyst, Nell’s job. Maria’s packet is on your desk, and the committee meets Friday.',
        board: {
          title: 'AGBU 303 · Lesson 10: Underwriting a Loan',
          lines: [
            'Repayment capacity: the cash left for debt',
            'Coverage ratio and collateral margin',
            'The credit memo and conditions',
          ],
        },
      },
      { say: 'Maria’s request is a $240,000 term loan for a machine shed and a combine. Her operating line was fine; this is the bigger, longer commitment.' },
      { say: 'Underwriting means judging the risk. The tools are the ones you know. The skill is using them in order and writing the result for a committee.' },
      { say: 'Start with repayment capacity: how much cash the farm really has left over to pay term debt, after the family has lived and taxes are paid.' },
      {
        say: 'Here is a standard way to build it. Many lenders use a version of this, so the details can differ by lender.',
        board: {
          title: 'Repayment capacity',
          lines: [
            'Net farm income (accrual adjusted)',
            '+ Non-farm income + depreciation + interest on term debt',
            '− Family living − income and self-employment taxes',
            '= Cash available to repay term debt',
            'Coverage = that ÷ scheduled term payments',
          ],
        },
      },
      {
        say: 'Before you run the numbers, set down the file the way a committee will read it. Strengths and weaknesses both go on the page.',
        board: {
          title: 'What a committee reads',
          lines: [
            'The request and its purpose',
            'Repayment: coverage ratio, and how it holds in a bad year',
            'Security: collateral and liens',
            'Character: record with this and other lenders',
          ],
        },
      },
      { say: 'Why add back depreciation and interest? Depreciation is not cash out. Interest is already part of the payment, so counting it twice would be unfair.' },
      {
        solve: {
          title: 'Maria’s coverage ratio',
          prompt: 'Net farm income $78,000. Non-farm income $20,000. Depreciation $35,000. Interest on term debt $24,000. Family living $60,000. Income and self-employment taxes $12,000. Scheduled term debt payments $70,000. What is the coverage ratio, to two decimals?',
          answer: 1.21,
          tolerance: 0.01,
          hints: [
            'Add the four things that go in: 78,000, 20,000, 35,000 and 24,000.',
            'That is 157,000. Subtract family living and taxes: 72,000.',
            'Cash available is 85,000. Divide by 70,000.',
          ],
          solution: 'Add: 78,000 + 20,000 + 35,000 + 24,000 = 157,000. Subtract: 60,000 + 12,000 = 72,000. Cash available = 85,000. Coverage = 85,000 ÷ 70,000 = about 1.21.',
          after: 'Just under the common 1.25 target. That is not a no. It is a question: what would make the plan safer?',
        },
      },
      {
        check: {
          ask: 'Maria’s coverage is 1.21, a little under the lender’s 1.25 target. Which response is most reasonable?',
          replies: ['Decline at once', 'Approve with no conditions', 'Recommend approval with conditions, such as crop insurance and a lower cost plan', 'Ask Maria to sell her land'],
          right: 2,
          why: 'A near miss on a strong record is a reason to add safeguards, not to refuse or ignore it. Conditions that cut risk, like insurance, let the committee say yes responsibly.',
        },
      },
      {
        check: {
          ask: 'A farm’s coverage ratio is 1.05 in a normal year. A bad year cuts cash available by a third. Roughly where does it land?',
          replies: ['About 1.4', 'About 0.70', 'About 1.05 still', 'About 0.35'],
          right: 1,
          why: 'A third off 1.05 is about 0.70, since 1.05 × 2/3 is 0.70. A ratio below 1 means the payments are not covered, so a lender asks for a stronger plan.',
        },
      },
      { say: 'Here is a rule of the trade: the first time a ratio falls short, check the inputs before you blame the borrower. Many a bad ratio is a typing mistake.' },
      { say: 'Next, collateral. Lenders do not lend the full value of an asset. They lend a share of it, called an advance rate, to leave room for a drop in price.' },
      {
        lab: {
          title: 'The collateral worksheet',
          at: 1,
          intro: 'Come to the price board. Nell has Maria’s collateral worksheet pinned up. Work through it as she would, line by line.',
          steps: [
            {
              do: 'Read the land line',
              see: 'Land: market value $300,000. Nell’s sheet, as an example, lends 75 percent against land. Advance value: $225,000.',
            },
            {
              do: 'Read the equipment line',
              ask: 'Equipment is worth $100,000, and the example advance rate is 60 percent. What is its advance value?',
              replies: ['$40,000', '$60,000', '$160,000'],
              right: 1,
              why: '100,000 × 0.60 = $60,000. Equipment loses value faster than land, so lenders lend a smaller share against it.',
            },
            {
              do: 'Total the collateral',
              ask: 'The loan is $240,000. The land and equipment advance values total $285,000. What is the margin?',
              replies: ['$45,000 of cushion', '$45,000 short', 'Exactly zero'],
              right: 0,
              why: '285,000 − 240,000 = $45,000 of cushion. Collateral is covered. But Nell reminds you it is the backup, not the reason to lend.',
            },
            {
              do: 'Read Nell’s margin note',
              see: 'She writes: "Collateral adequate. Repayment capacity slightly short. Recommend approve with conditions." Then she lists the conditions on a new line.',
            },
          ],
          record: 'In your own words: what is the difference between repayment capacity and collateral?',
          after: 'Capacity is how the loan gets repaid. Collateral is what the lender falls back on. You need both, but capacity comes first.',
        },
      },
      {
        solve: {
          title: 'The collateral margin',
          prompt: 'A $180,000 loan is secured by land worth $220,000 and a combine worth $80,000. The lender advances 75% of land value and 60% of equipment value. How much collateral margin is there?',
          answer: 33000,
          tolerance: 0,
          unit: 'dollars',
          hints: [
            'Find each advance value: value times advance rate.',
            'Land: 220,000 × 0.75 = 165,000. Equipment: 80,000 × 0.60 = 48,000.',
            'Total 213,000, minus the 180,000 loan.',
          ],
          solution: 'Land: 220,000 × 0.75 = 165,000. Combine: 80,000 × 0.60 = 48,000. Total 213,000. Margin = 213,000 − 180,000 = $33,000.',
          after: 'Positive margin means the loan is fully covered at those advance rates. A negative one means the lender wants more security.',
        },
      },
      { say: 'Conditions have names. A covenant is a promise in the loan: keeping crop insurance, sending yearly statements, or asking before taking new debt.' },
      {
        say: 'Now the memo. A good one is a page. A committee member reads the first four lines and knows what you recommend.',
        board: {
          title: 'The credit memo',
          lines: [
            'Request: $240,000 term loan for equipment and a shed',
            'Strengths: 12-year record, collateral margin $45,000',
            'Concern: coverage 1.21, under the 1.25 target',
            'Recommend: approve with conditions below',
            'Conditions: crop insurance, yearly statements, no new debt',
          ],
        },
      },
      { say: 'Ethics again. A lender must judge the numbers and the plan. A federal law, the Equal Credit Opportunity Act, bans discrimination in credit.' },
      { note: { prompt: 'Write a two-line recommendation for a farm with a coverage of 1.1 and strong collateral. What would you ask for?', example: 'Recommend ... because ... Conditions: ...' } },
      { pause: PAUSE },
    ],
    recap: [
      'Repayment capacity is income plus depreciation and interest, less family living and taxes, divided by scheduled payments.',
      'Lenders lend only a share of an asset’s value, so collateral margin is advance value minus the loan.',
      'Collateral is the backup; the plan to repay from cash flow comes first.',
      'A credit memo gives the request, strengths, concerns, a recommendation and conditions on one page.',
    ],
    words: [
      { term: 'underwriting', means: 'judging the risk of a loan and deciding whether to make it' },
      { term: 'repayment capacity', means: 'the cash a farm has left to pay its loans' },
      { term: 'advance rate', means: 'the share of an asset’s value a lender will lend against' },
      { term: 'covenant', means: 'a promise in a loan agreement, such as keeping insurance' },
      { term: 'credit memo', means: 'the short report that recommends approving or declining a loan' },
    ],
    homework: {
      deed: 'Write a one-page credit memo for the pretend loan from last lesson',
      how: '1. Take your pretend venture and its $20,000 request. 2. Invent reasonable numbers: income, costs, family living, payments. 3. Work out the coverage ratio the way we did today. 4. Invent some collateral and work out the margin with advance rates of 75% for land and 60% for equipment. 5. Write the memo in the five-line form on the board and add one condition.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'agbu303-11',
    title: 'On the job: beginning farmers, FSA, liens and crop insurance',
    minutes: 13,
    goals: [
      'Prepare for a visit to the county FSA office',
      'Size a loan request to a list of real needs',
      'Say what a lien, a UCC filing and crop insurance do for a lender',
    ],
    steps: [
      {
        say: 'Not every farmer has twelve years of records. Today’s case is Jamal, 28, who wants to start growing vegetables on twenty leased acres.',
        board: {
          title: 'AGBU 303 · Lesson 11: Starting Out With FSA',
          lines: [
            'Jamal’s case: no land, short record, a real plan',
            'The county FSA office and what to bring',
            'Liens, UCC filings and crop insurance',
          ],
        },
      },
      { say: 'Jamal’s bank said his record is too thin. That is exactly the farmer FSA’s direct loans were designed for. So his next stop is the county FSA office.' },
      { say: 'FSA has an office in most farm counties, called a USDA Service Center. Start at farmers.gov to find yours. Call first and ask what to bring.' },
      {
        say: 'Direct loans are for people who cannot get credit elsewhere on fair terms. Expect the staff to ask about that, and about your experience.',
        board: {
          title: 'What FSA staff will ask',
          lines: [
            'Can you get credit elsewhere? A bank’s refusal helps',
            'Farming experience or training: be ready to describe it',
            'A farm plan: what you grow, where, and for whom',
            'Balance sheet and cash flow, even if small',
            'Beginning-farmer programs have rules: check current terms',
          ],
        },
      },
      { say: 'Be honest about what you do not know. A beginning farmer who says "here is my plan and here is where I need advice" does better than one who bluffs.' },
      {
        check: {
          ask: 'Jamal’s bank turned him down for lack of record. How does that affect his FSA application?',
          replies: ['It disqualifies him', 'It helps show he could not get credit elsewhere', 'It does not matter at all', 'It means he must repay the bank first'],
          right: 1,
          why: 'Direct loans are meant for those who cannot get enough credit elsewhere on fair terms. A refusal is useful evidence. Keep the letter or email and bring it.',
        },
      },
      {
        say: 'Here is Jamal’s start-up list, which becomes his request. Every line is something he can point to and price.',
        board: {
          title: 'Jamal’s start-up needs (example numbers)',
          lines: [
            'Used tractor and tools',
            'Seed, plant starts and supplies',
            'Land rent and insurance for the year',
            'A cash cushion for surprises',
          ],
        },
      },
      { say: 'Next, size the request. A lender wants to see a request built from a list of needs, not a round number pulled from the air.' },
      {
        solve: {
          title: 'Size the request',
          prompt: 'Jamal needs a used tractor and tools, $22,000. Seed and supplies, $14,000. Land rent and insurance, $9,000. He also wants a $5,000 cash cushion. What total should he request?',
          answer: 50000,
          tolerance: 0,
          unit: 'dollars',
          hints: [
            'Add each need on the list. The cushion counts too.',
            '22,000 + 14,000 + 9,000 is 45,000.',
            'Add the 5,000 cushion.',
          ],
          solution: 'Equipment 22,000 + seed and supplies 14,000 + rent and insurance 9,000 + cushion 5,000 = $50,000.',
          after: 'A request built from a list is easy for a loan officer to defend to a committee. A guess is not.',
        },
      },
      { say: 'Now security. A lender gets a claim on what you buy, called a lien. A lien means the lender is paid first from that asset if the loan is not repaid.' },
      {
        say: 'Liens are recorded so everyone can see them. The paper and the place depend on what is pledged.',
        board: {
          title: 'How a lien is recorded',
          lines: [
            'Land: a mortgage or deed of trust, recorded at the county',
            'Equipment, crops, livestock: a UCC-1 financing statement',
            'The UCC-1 is filed with the state, in the borrower’s name',
            'Lenders search for earlier liens before they lend',
            'When the loan is repaid, the lien is released',
          ],
        },
      },
      { say: 'UCC stands for Uniform Commercial Code. You do not file these yourself. Your lender does. But you must know that a lien exists and what it covers.' },
      {
        check: {
          ask: 'Jamal buys a tractor with a loan and the lender files a UCC-1 on it. What does that mean for Jamal?',
          replies: ['He cannot ever sell the tractor', 'The lender holds a recorded claim on the tractor until the loan is paid', 'The tractor now belongs to the lender', 'The loan is forgiven'],
          right: 1,
          why: 'The tractor is still his to use. The lien is a recorded claim that gets the lender paid first if the loan fails. Selling it needs the lender’s release.',
        },
      },
      { say: 'Lenders also want crop insurance. It pays if yield or revenue falls below a set level, and it protects the loan as well as the farmer.' },
      { say: 'It is sold through licensed agents and backed by USDA’s Risk Management Agency. Premiums and coverage vary. Ask an agent, and read the policy.' },
      {
        solve: {
          title: 'Cost after a patronage refund',
          prompt: 'A Farm Credit borrower pays 7% on an average balance of $400,000. The association later pays a patronage refund of 0.5% of the average balance. What is the effective rate after the refund, as a percent?',
          answer: 6.5,
          tolerance: 0.05,
          unit: 'percent',
          hints: [
            'Interest paid is 7% of 400,000. The refund is 0.5% of 400,000.',
            'Interest 28,000, refund 2,000, so the net cost is 26,000.',
            'Divide 26,000 by 400,000.',
          ],
          solution: 'Interest = 400,000 × 0.07 = 28,000. Refund = 400,000 × 0.005 = 2,000. Net = 26,000. 26,000 ÷ 400,000 = 6.5 percent.',
          after: 'The refund trims the cost, but it is never promised. Plan on the 7 percent.',
        },
      },
      { say: 'Last, a note on tone. Loan officers and FSA staff want farmers to succeed. Ask questions, follow up in writing and keep copies of everything you send.' },
      { note: { prompt: 'In your own words: write three questions you would ask at the county FSA office as a beginning farmer.', example: 'I would ask ... and ... and ...' } },
      { pause: PAUSE },
    ],
    recap: [
      'Direct FSA loans are for farmers who cannot get fair credit elsewhere, so a bank’s refusal helps; ask about current terms.',
      'Build the request from a list of real needs, including a cash cushion.',
      'A lien is a recorded claim: a mortgage for land, a UCC-1 financing statement for equipment and crops.',
      'Crop insurance protects the loan as well as the farmer; a patronage refund is never promised.',
    ],
    words: [
      { term: 'lien', means: 'a recorded claim on an asset that gets a lender paid first' },
      { term: 'UCC-1', means: 'the financing statement that records a lien on equipment or crops' },
      { term: 'mortgage', means: 'a loan secured by land or buildings, recorded at the county' },
      { term: 'beginning farmer', means: 'a farmer new to farming, often under about ten years in; check the rules' },
      { term: 'Risk Management Agency', means: 'the USDA agency behind federal crop insurance' },
      { term: 'service center', means: 'the local USDA office where FSA staff meet farmers' },
    ],
    homework: {
      deed: 'Find your nearest USDA service center and list what to bring',
      how: '1. Go to farmers.gov and use the service center locator for a county near you or your family. 2. Write down the office address and phone number. 3. Read the page on farm loans. 4. Make a bring-list of documents, with a line on what you would say about your experience. 5. Save it as a one-page checklist. No need to call.',
      link: 'https://www.farmers.gov',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'agbu303-12',
    title: 'On the job: the year-end review, variances and restructuring',
    minutes: 14,
    goals: [
      'Compare a plan with what actually happened',
      'Explain a shortfall to a lender and ask early for help',
      'Weigh the cost of stretching out a loan',
    ],
    steps: [
      {
        say: 'The loan is made. A year goes by. Now the part nobody likes: sitting across from the lender with plan in one hand and results in the other.',
        board: {
          title: 'AGBU 303 · Lesson 12: The Year-End Review',
          lines: [
            'Plan versus actual: the variance',
            'Telling a lender bad news well',
            'Restructuring: what it fixes and what it costs',
          ],
        },
      },
      { say: 'Our case is a dairy farm, run by Sam and Priya. Milk prices fell during the year. They have a meeting with the loan officer next week.' },
      { say: 'Before the meeting they gather the year’s numbers: bank statements, milk checks, feed bills and the original plan. Records first, as always.' },
      { say: 'The tool is a variance: actual minus plan, line by line. It turns "it was a bad year" into numbers you can talk about.' },
      {
        lab: {
          title: 'Plan versus actual',
          at: 0,
          intro: 'Come to the demonstration table. Sam and Priya’s plan and their actual results are laid out side by side. Read them like the loan officer will.',
          steps: [
            {
              do: 'Read the cash in',
              see: 'Planned cash in: $1,200,000. Actual cash in: $1,098,000. Milk prices ran lower than the plan assumed.',
            },
            {
              do: 'Read the cash out',
              see: 'Planned cash out: $1,090,000. Actual cash out: $1,115,000. Feed cost more than planned, and a repair came up.',
            },
            {
              do: 'Work the net',
              ask: 'What was planned net cash, and what was the actual net cash?',
              replies: ['+110,000 planned, −17,000 actual', '+110,000 planned, +17,000 actual', '−110,000 planned, −17,000 actual'],
              right: 0,
              why: 'Planned: 1,200,000 − 1,090,000 = +110,000. Actual: 1,098,000 − 1,115,000 = −17,000. A planned surplus became a shortfall.',
            },
            {
              do: 'Find the biggest cause',
              ask: 'Of the $127,000 shortfall against plan, which was the larger cause?',
              replies: ['Lower income of $102,000', 'Higher costs of $25,000', 'They were equal'],
              right: 0,
              why: 'Cash in fell 102,000 and cash out rose 25,000, which together make the 127,000. Price drove most of it, which helps in explaining it.',
            },
          ],
          record: 'In your own words: why is it more useful to say "income was $102,000 under plan" than "it was a bad year"?',
          after: 'Numbers let you and the lender work on the same problem. A vague story makes the lender guess.',
        },
      },
      {
        solve: {
          title: 'The shortfall',
          prompt: 'Planned cash in was $1,200,000 and planned cash out $1,090,000. Actual cash in was $1,098,000 and actual cash out $1,115,000. How much lower was the actual net cash than the planned net cash?',
          answer: 127000,
          tolerance: 0,
          unit: 'dollars',
          hints: [
            'Find planned net and actual net separately.',
            'Planned net is +110,000. Actual net is −17,000.',
            'The gap is 110,000 plus 17,000.',
          ],
          solution: 'Planned net = 1,200,000 − 1,090,000 = 110,000. Actual net = 1,098,000 − 1,115,000 = −17,000. Gap = 110,000 − (−17,000) = $127,000.',
          after: 'Passing through a negative number is where slips happen. Say it in words: they went from a $110,000 surplus to a $17,000 hole.',
        },
      },
      {
        say: 'How do you tell a lender bad news? Early, plainly and with a plan. Here is the order a loan officer likes.',
        board: {
          title: 'Telling the lender bad news',
          lines: [
            'Call before the payment is missed, not after',
            'Say what happened, with the variance numbers',
            'Say what you already changed: costs cut, feed bought cheaper',
            'Bring a revised cash flow plan for next year',
            'Then ask: what options are there?',
          ],
        },
      },
      {
        say: 'Think of the meeting as a short report. Four parts, in this order, and a loan officer will follow every word.',
        board: {
          title: 'The year-end meeting, in four parts',
          lines: [
            '1. Where we ended, with the key numbers',
            '2. What caused the gap',
            '3. What we have already done about it',
            '4. What we ask from the lender',
          ],
        },
      },
      { say: 'A lender who hears early has options. One who finds out from a missed payment has far fewer, and starts to doubt your other numbers too.' },
      {
        check: {
          ask: 'Sam sees in October that he will miss the November payment. What is the best move?',
          replies: ['Wait and see if prices recover', 'Pay late and say nothing', 'Call the loan officer now with numbers and a plan', 'Stop opening the lender’s mail'],
          right: 2,
          why: 'Early contact keeps options open: a short deferral, a restructure or a new plan. A surprise damages trust and shrinks the choices.',
        },
      },
      { say: 'Lenders have seen bad years before. What they are judging is not the bad year but how you handle it.' },
      { say: 'One option is restructuring: changing the loan’s terms, most often by stretching the term so the yearly payment is smaller.' },
      {
        say: 'Say Sam and Priya owe $120,000 on equipment, at 6 percent, with five years left. The lender offers to stretch it to eight.',
        board: {
          title: 'Stretching $120,000 at 6%',
          lines: [
            '5 years left: payment about $28,488 a year',
            '8 years: payment about $19,324 a year',
            'Payment falls by about $9,163 a year',
            'Total interest: about $22,438 against about $34,595',
            'About $12,157 more interest in the long run',
          ],
        },
      },
      {
        solve: {
          title: 'The relief and its price',
          prompt: 'Stretching a $120,000 loan at 6% from five years to eight lowers the yearly payment from $28,488 to $19,324. By how much does the yearly payment fall, to the nearest dollar?',
          answer: 9164,
          tolerance: 2,
          unit: 'dollars',
          hints: [
            'Subtract the new payment from the old one.',
            '28,488 minus 19,324.',
            'The difference is about nine thousand one hundred sixty-four dollars.',
          ],
          solution: '28,488 − 19,324 = $9,164 a year (about $9,163 using unrounded figures). Over eight years the extra interest is roughly $12,000.',
          after: 'Relief now, cost later. That is a fair trade when cash is short, if you know you are making it.',
        },
      },
      { say: 'Other tools help too: a short deferral, a new operating line, a USDA guarantee, or selling something not needed. Ask the lender what fits.' },
      {
        check: {
          ask: 'Why might a lender prefer to restructure a farm’s loan rather than foreclose?',
          replies: ['It earns the lender more fees', 'Foreclosure is slow and costly, and a working farm can repay', 'The law forbids foreclosure', 'The farmer then owes nothing'],
          right: 1,
          why: 'A working farm that repays slowly is worth more to the lender than a forced sale. The farmer who comes early, with numbers, is the one who gets that chance.',
        },
      },
      { say: 'Finally, your team: an accountant, a crop insurance agent, the lender, maybe an extension adviser. Tools: a spreadsheet, QuickBooks or FINPACK.' },
      {
        explain: {
          ask: 'Explain to a farmer why bringing the lender a revised plan matters, not only the bad news.',
          look: ['plan', 'trust', 'early', 'options'],
          model: 'A revised plan shows you understand what went wrong and how you will fix it. That builds trust and gives the lender something to say yes to.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A variance is actual minus plan; break a shortfall into income and cost causes.',
      'Tell a lender bad news early, with numbers, what you have changed and a revised plan.',
      'Stretching a loan cuts the yearly payment but raises the total interest, so know the price.',
      'Your team is the lender, an accountant, an insurance agent and good records.',
    ],
    words: [
      { term: 'variance', means: 'the difference between what happened and what was planned' },
      { term: 'restructure', means: 'change a loan’s terms so the borrower can keep paying' },
      { term: 'deferral', means: 'a lender’s agreement to delay a payment' },
      { term: 'shortfall', means: 'the amount by which results fall below the plan' },
      { term: 'extension adviser', means: 'a university agent who helps farmers with practical questions' },
    ],
    homework: {
      deed: 'Write a plan-versus-actual page for one month of your own money',
      how: '1. Make a one-month budget now, or use a budget you already made. 2. At the end of the month, or for last month, write what really happened for income and the four biggest costs. 3. Make a table: plan, actual, variance. 4. Mark the biggest cause of any gap. 5. Write three sentences you would say to a lender about it, with one change you will make.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'agbu303-13',
    title: 'Your project: plan a loan-ready package',
    minutes: 13,
    goals: [
      'Choose a small enterprise and say what the finished package holds',
      'Gather numbers with a source for each one',
      'Work a break-even and a low case on example numbers',
    ],
    steps: [
      {
        say: 'Unit four is yours. Over four lessons you build one real thing: a loan-ready financial package for a small enterprise. Today we plan it.',
        board: {
          title: 'AGBU 303 · Lesson 13: Plan Your Project',
          lines: [
            'The project: a loan-ready package for a small enterprise',
            'What goes in it, and what does not',
            'Numbers with sources, and a low case',
          ],
        },
      },
      { say: 'Pick an enterprise small enough to finish: a quarter-acre market garden, a few laying hens, honey, hay, or a side business you already run.' },
      { say: 'It can be real or practice. If you do not farm, build it from real prices, such as seed catalogs and what your local farmers market charges.' },
      { say: 'Nothing here needs real money. You are not borrowing. You are building the package a lender would want, and learning how it feels from the inside.' },
      {
        say: 'Here is what the finished package holds. Each part is something you learned in this class.',
        board: {
          title: 'The package: six parts',
          lines: [
            '1. Assumptions page: every number and where it came from',
            '2. Opening balance sheet',
            '3. Twelve-month cash flow plan',
            '4. Loan payment, coverage and a stress test',
            '5. One-page summary and a cover email',
          ],
        },
      },
      { say: 'Allow about half an hour a sitting. Four sittings, four lessons. Small steps, done in real life, beat one big weekend that never happens.' },
      { say: 'Lesson 14 builds parts one to three and the loan payment. Lesson 15 checks and stress-tests. Lesson 16 finishes the summary and the email.' },
      { say: 'The assumptions page comes first. A lender does not trust numbers that arrive without a source, and neither should you.' },
      {
        check: {
          ask: 'You plan to sell a vegetable at $4 a pound because it sounds right. What should the assumptions page show?',
          replies: ['Nothing: a guess is fine', 'The price, where you found it, and the date', 'Only the total revenue', 'A higher price, to be safe'],
          right: 1,
          why: 'Every number needs a source and a date, such as a market price list you looked at. A lender can check a sourced number, and you can update it later.',
        },
      },
      {
        say: 'Good sources are public and free. Write the name of the source next to each number.',
        board: {
          title: 'Where to find honest numbers',
          lines: [
            'University extension crop and livestock budgets',
            'USDA Market News and local market price lists',
            'Seed, feed and supply catalogs: the real prices',
            'Equipment dealers and used listings',
            'A farmer who will talk with you for ten minutes',
          ],
        },
      },
      { say: 'Use three versions of the key numbers: a low case, a base case and a high case. Plan from the base, but know what the low case does to you.' },
      {
        say: 'Here is a practice enterprise with example numbers only. Do not copy them. Find your own.',
        board: {
          title: 'Example enterprise (made-up numbers)',
          lines: [
            'Sells 3,000 units a year at $6 each: revenue $18,000',
            'Variable cost per unit: $2.50',
            'Fixed costs: $5,250 a year',
            'Profit at 3,000 units: $5,250',
          ],
        },
      },
      {
        solve: {
          title: 'The break-even',
          prompt: 'In the example, each unit sells for $6 and costs $2.50 to produce. Fixed costs are $5,250 a year. How many units must be sold to break even?',
          answer: 1500,
          tolerance: 0,
          unit: 'units',
          hints: [
            'Each unit leaves $6 minus $2.50 toward the fixed costs.',
            'That is $3.50 a unit.',
            'Break-even units = 5,250 ÷ 3.50.',
          ],
          solution: 'Each unit contributes 6.00 − 2.50 = 3.50. Break-even = fixed costs ÷ contribution = 5,250 ÷ 3.50 = 1,500 units.',
          after: 'Half of the planned sales just cover the costs. That is the cushion this enterprise has, and it is worth knowing before you start.',
        },
      },
      {
        solve: {
          title: 'The low case',
          prompt: 'In a low case, the example sells 1,800 units at $5.00 each. Variable cost stays $2.50 a unit and fixed costs stay $5,250. How big is the loss for the year?',
          answer: 750,
          tolerance: 0,
          unit: 'dollars',
          hints: [
            'Revenue is 1,800 × 5.00.',
            'Revenue 9,000. Variable costs are 1,800 × 2.50 = 4,500.',
            '9,000 − 4,500 − 5,250 is negative.',
          ],
          solution: 'Revenue = 1,800 × 5 = 9,000. Variable costs = 1,800 × 2.50 = 4,500. Fixed costs = 5,250. Profit = 9,000 − 4,500 − 5,250 = −750, a loss of $750.',
          after: 'Two modest changes turned $5,250 of profit into a loss. Plan for the low case, and hope for the base case.',
        },
      },
      {
        check: {
          ask: 'Which project choice is best for a first loan-ready package?',
          replies: ['A 500-acre grain farm with 40 numbers', 'A small enterprise with about a dozen numbers you can source', 'An idea with no numbers yet', 'Whatever has the highest profit'],
          right: 1,
          why: 'Small and finishable beats big and half done. A dozen sourced numbers is enough to practice every step in this class, and you can grow it later.',
        },
      },
      { say: 'Keep it safe and legal. Sign nothing, borrow nothing and promise no one a return. If you pursue it in real life, see a lender or an adviser first.' },
      { note: { prompt: 'In your own words: which enterprise will you use, and why is it small enough to finish?', example: 'I will use ... because it needs only ... numbers.' } },
      { pause: PAUSE },
    ],
    recap: [
      'The package has an assumptions page, a balance sheet, a twelve-month cash flow, a loan and stress test, and a summary with an email.',
      'Choose an enterprise small enough to finish, built on real, sourced prices.',
      'Write a source and a date next to every number, and keep low, base and high cases.',
      'Break-even units are fixed costs divided by what each unit contributes after variable cost.',
    ],
    words: [
      { term: 'assumption', means: 'a number you plan with, such as a price or a yield' },
      { term: 'variable cost', means: 'a cost that rises with each unit produced' },
      { term: 'fixed cost', means: 'a cost that stays the same however much you sell' },
      { term: 'break-even', means: 'the sales at which income just covers all costs' },
      { term: 'low case', means: 'a cautious version of the plan with weaker prices or yields' },
    ],
    homework: {
      deed: 'Project step 1: choose your enterprise and build the assumptions page',
      how: '1. Choose your enterprise in one line. 2. In a spreadsheet, start an Assumptions tab with about twelve numbers: prices, yields or sales, seed or feed, equipment, rent, insurance, labor, supplies. 3. Give each a low, base and high value. 4. Beside each, write the source and the date you looked. 5. Mark the three numbers you are least sure of.',
      link: 'https://farmdoc.illinois.edu',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'agbu303-14',
    title: 'Your project: build the statements, cash flow and loan',
    minutes: 14,
    goals: [
      'Set up a spreadsheet where every number comes from one page',
      'Build an opening balance sheet and a twelve-month cash flow',
      'Find the loan payment and the lowest cash month',
    ],
    steps: [
      {
        say: 'Today you build. Your assumptions page from last lesson drives everything, so a change in one number flows through the whole package.',
        board: {
          title: 'AGBU 303 · Lesson 14: Build It',
          lines: [
            'One assumptions tab feeds every other tab',
            'Opening balance sheet',
            'Twelve-month cash flow and the loan payment',
          ],
        },
      },
      { say: 'Open a new spreadsheet in Excel or Google Sheets. Copy your assumptions tab in from last lesson. Everything else hangs off it.' },
      { say: 'The first rule of a good spreadsheet: never type a number twice. Type it once on the assumptions tab and point to it from everywhere else.' },
      {
        say: 'Set up the tabs, and label every row with its unit: dollars, units, percent, months.',
        board: {
          title: 'The workbook',
          lines: [
            'Tab 1 Assumptions: the numbers, with sources',
            'Tab 2 Balance: opening assets, debts, net worth',
            'Tab 3 Cash: twelve months, running cash',
            'Tab 4 Loan: payment, interest, coverage',
          ],
        },
      },
      { say: 'The opening balance sheet is the day you start: what you own, what you owe, and the loan that begins it. Use the lesson five sorting.' },
      {
        check: {
          ask: 'An enterprise starts with $2,500 in cash, $4,500 of tools and a $5,000 loan taken at the start. What is the opening net worth?',
          replies: ['$12,000', '$7,000', '$2,000', '$5,000'],
          right: 2,
          why: 'Assets are 2,500 + 4,500 = 7,000. The only debt is the loan, 5,000. Net worth = 7,000 − 5,000 = $2,000. Adding the loan to assets is a common mistake.',
        },
      },
      { say: 'Now the cash flow tab: twelve columns with beginning cash, cash in, cash out, ending cash. Each ending cash is the next month’s beginning.' },
      {
        say: 'Here are the example enterprise’s monthly net amounts, after loan payments. You will work with your own.',
        board: {
          title: 'Example monthly net cash ($)',
          lines: [
            'Start of year cash: 2,500',
            'Jan −300 · Feb −500 · Mar −700 · Apr −200',
            'May +500 · Jun +1,000 · Jul +1,300 · Aug +1,200',
            'Sep +800 · Oct +1,000 · Nov −350 · Dec −380',
          ],
        },
      },
      {
        solve: {
          title: 'The lowest cash',
          prompt: 'Starting with $2,500, add the example monthly net amounts one by one. What is the lowest ending cash balance of the year?',
          answer: 800,
          tolerance: 0,
          unit: 'dollars',
          hints: [
            'Keep a running total, month by month.',
            'Jan 2,200 · Feb 1,700 · Mar 1,000 and then April.',
            'The lowest point comes after April, before income picks up.',
          ],
          solution: 'Running cash: Jan 2,200, Feb 1,700, Mar 1,000, Apr 800, May 1,300, Jun 2,300, Jul 3,600, Aug 4,800, Sep 5,600, Oct 6,600, Nov 6,250, Dec 5,870. The lowest is $800 in April.',
          after: 'The lowest month matters most. This enterprise nearly runs dry in spring, so a late sale could be trouble.',
        },
      },
      {
        solve: {
          title: 'The year-end cash',
          prompt: 'Using the same monthly amounts and the $2,500 start, what is the ending cash at the end of December?',
          answer: 5870,
          tolerance: 0,
          unit: 'dollars',
          hints: [
            'Add all twelve monthly nets, then add the start cash.',
            'The months below zero total −2,430 and the rest total 5,800.',
            'The running total after November is 6,250. Subtract December’s 380.',
          ],
          solution: 'Sum of nets: −300 −500 −700 −200 +500 +1,000 +1,300 +1,200 +800 +1,000 −350 −380 = 3,370. Ending cash = 2,500 + 3,370 = $5,870.',
          after: 'Two ways to the same answer: the running total and the sum. If they ever differ, you have found a mistake.',
        },
      },
      { say: 'Next the loan tab. If you plan to borrow, set the amount, rate, term and the monthly payment with PMT. Link them to your assumptions, not typed again.' },
      {
        solve: {
          title: 'The loan payment',
          prompt: 'Your enterprise borrows $5,000 at 8% a year, repaid over 36 monthly payments. Use =PMT(0.08/12, 36, −5000). What is the monthly payment?',
          answer: 156.68,
          tolerance: 0.5,
          unit: 'dollars',
          hints: [
            'The monthly rate is 0.08 divided by 12.',
            'Thirty-six payments, amount 5,000. PMT returns a negative number.',
            'The payment is a little over one hundred fifty-six dollars.',
          ],
          solution: 'PMT(0.08/12, 36, −5000) is about $156.68 a month. Over a year that is about $1,880, the number your coverage ratio will use.',
          after: 'Yearly payments of about $1,880 go into the coverage test next lesson.',
        },
      },
      {
        say: 'Here is how the cash flow rows look, so you can build yours the same way.',
        board: {
          title: 'The cash flow tab, row by row',
          lines: [
            'Row 1 Beginning cash (month 1 = opening cash)',
            'Row 2 Cash in: sales, other income',
            'Row 3 Cash out: costs, loan payment, owner draw',
            'Row 4 Ending cash = row 1 + row 2 − row 3',
            'Next month’s beginning = this month’s ending',
          ],
        },
      },
      { say: 'Label as you go. A tab with unlabeled rows is a puzzle for the next person, and the next person is you in three weeks.' },
      {
        check: {
          ask: 'Your January beginning cash on the cash flow tab is $2,500, but the balance sheet says $2,000. What do you do?',
          replies: ['Leave it: they are different tabs', 'Find which is right and link both to the one assumptions cell', 'Average the two', 'Delete the balance sheet'],
          right: 1,
          why: 'The same fact must have one home. Find the right figure, put it on the assumptions page and point both tabs at it, so they can never disagree.',
        },
      },
      { say: 'If a number is missing, put in your best low-case estimate and mark it in color. A visible gap is better than a hidden guess.' },
      { say: 'Do not worry about making it pretty yet. Make it correct first. Lesson 15 is for checking, and lesson 16 is for polish.' },
      {
        explain: {
          ask: 'Explain why every number in the workbook should be typed in only one place.',
          look: ['one place', 'change', 'update', 'mistake'],
          model: 'If a number lives in one place, changing it updates everything that uses it. Typed in several places, the copies drift apart and mistakes creep in.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'Put every number on one assumptions tab and point to it from the other tabs.',
      'The opening balance sheet is assets minus debts, with the starting loan counted as a debt.',
      'The cash flow tab runs month to month; each ending cash becomes the next beginning cash, and the lowest month matters most.',
      'Find the loan payment with PMT, using the monthly rate and the number of months.',
    ],
    words: [
      { term: 'workbook', means: 'a spreadsheet file with several linked tabs' },
      { term: 'cell reference', means: 'a formula pointing to another cell instead of retyping its number' },
      { term: 'opening balance sheet', means: 'assets and debts on the day the enterprise starts' },
      { term: 'ending cash', means: 'the cash left at the end of a month' },
      { term: 'label', means: 'a name and unit written beside a row so anyone can read it' },
    ],
    homework: {
      deed: 'Project step 2: build the workbook with the three statements and the loan',
      how: '1. In your spreadsheet, add tabs Balance, Cash and Loan beside Assumptions. 2. Build the opening balance sheet using formulas that point to Assumptions. 3. Build a twelve-month cash flow with beginning cash, in, out and ending cash. 4. On Loan, set an amount, rate and term, and find the payment with PMT. 5. Note your lowest cash month and its amount.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'agbu303-15',
    title: 'Your project: check it, stress-test it and improve it',
    minutes: 13,
    goals: [
      'Run an error check on your own workbook',
      'Stress-test the plan and read the coverage ratio',
      'Improve the plan and have someone else read it',
    ],
    steps: [
      {
        say: 'You have a workbook that gives answers. Do they deserve trust? Today you check it as a skeptic would, then make it stronger.',
        board: {
          title: 'AGBU 303 · Lesson 15: Check and Improve',
          lines: [
            'Error checks: do the pages agree?',
            'The stress test and coverage ratio',
            'Fixes, and a fresh pair of eyes',
          ],
        },
      },
      { say: 'Do this in order. First make sure it is right, then see how it breaks, then make it harder to break. That is how the pros work.' },
      { say: 'Mistakes in a spreadsheet are quiet. A wrong number looks exactly like a right one. So we use checks that make mistakes noisy.' },
      {
        say: 'Run this list on your workbook. Each question has a yes or no answer.',
        board: {
          title: 'Error check list',
          lines: [
            'Ending cash of one month equals the next month’s start',
            'Cash on the balance sheet equals cash on the cash flow',
            'Loan principal is cash out; depreciation is not',
            'Months and years are not mixed in one formula',
            'Totals match when added another way',
          ],
        },
      },
      {
        solve: {
          title: 'Find the error',
          prompt: 'A sheet shows beginning cash $2,500, cash in $21,000, cash out $15,000 and an ending cash of $8,500. It forgot $1,880 of loan payments and a $1,200 owner draw. What should the ending cash be?',
          answer: 5420,
          tolerance: 0,
          unit: 'dollars',
          hints: [
            'First check the sheet’s own math: 2,500 + 21,000 − 15,000.',
            'That is 8,500, so the sheet is right as far as it goes.',
            'Now subtract the two things it left out.',
          ],
          solution: 'The sheet’s own math is right: 2,500 + 21,000 − 15,000 = 8,500. It missed $1,880 of loan payments and $1,200 of owner draw. Correct ending = 8,500 − 1,880 − 1,200 = $5,420.',
          after: 'The arithmetic was perfect and the answer was still wrong. A check has to ask whether anything is missing, not only whether the sums add.',
        },
      },
      { say: 'Now the stress test. Use the coverage ratio from lesson 10: cash available divided by loan payments. Hold costs and payments fixed, as always.' },
      {
        say: 'The example enterprise again. Revenue $18,000, cash costs $12,750, yearly loan payments about $1,880.',
        board: {
          title: 'Stress test, example enterprise',
          lines: [
            'Normal: 18,000 − 12,750 = 5,250 available',
            'Coverage: 5,250 ÷ 1,880 = about 2.79',
            'Revenue falls 25%: 13,500',
            'Stressed: 13,500 − 12,750 = 750 available',
          ],
        },
      },
      {
        solve: {
          title: 'The stressed coverage',
          prompt: 'In the example, revenue falls 25% to $13,500. Cash costs stay $12,750 and yearly loan payments stay $1,880. What is the coverage ratio, to two decimals?',
          answer: 0.4,
          tolerance: 0.01,
          hints: [
            'Cash available is the stressed revenue minus the cash costs.',
            '13,500 − 12,750 = 750.',
            'Divide 750 by 1,880.',
          ],
          solution: 'Cash available = 13,500 − 12,750 = 750. Coverage = 750 ÷ 1,880 = about 0.40. It fell from 2.79 to 0.40.',
          after: 'Strong at normal and weak when stressed. That is not a failure. It is information, and now you can act on it.',
        },
      },
      {
        check: {
          ask: 'The stressed coverage is 0.40. Which improvement does the most to help?',
          replies: ['Make the sheet prettier', 'Cut cash costs, borrow less or raise a safer price', 'Remove the stress test', 'Round the numbers up'],
          right: 1,
          why: 'Only changes to the real numbers help: lower costs, a smaller loan, or a better price. Cosmetic changes or hiding the stress test make the plan look better without making it safer.',
        },
      },
      { say: 'Improve by trying one change at a time and rerunning the test. Cut costs and the ratio moves. Cut the loan and it moves again. See which helps most.' },
      {
        say: 'Here is how to ask a reader for help, so you get something useful back instead of "looks good."',
        board: {
          title: 'Ask your reader three things',
          lines: [
            'What do you think this enterprise sells, and for how much?',
            'Which number surprises you most?',
            'What would you want to know before lending money?',
          ],
        },
      },
      { say: 'Then compare to a benchmark. Check a few of your numbers against a real source, such as an extension budget. Anything far off needs a reason or a fix.' },
      {
        check: {
          ask: 'Your yield assumption is double what a local extension budget shows. What is the best next step?',
          replies: ['Keep it: your farm is special', 'Find out why, and either document the reason or use a more typical number', 'Raise it more', 'Delete the benchmark'],
          right: 1,
          why: 'A number far from the benchmark may be a typo, a different crop or real skill. A lender will ask. Check it, then explain it or correct it.',
        },
      },
      { say: 'Save each version of the workbook with a date in its name. If a change makes things worse, you can go back to the last good one.' },
      { say: 'The strongest check is another person. Ask someone who has never seen it to read the summary and tell you what they think the numbers mean.' },
      { say: 'Where they get confused, you have found what to fix. Do not defend the sheet. Write down each question they ask and answer it on the page.' },
      { note: { prompt: 'In your own words: what is the most likely error in your own workbook, and how will you check for it?', example: 'The most likely error is ... so I will check ... by ...' } },
      { pause: PAUSE },
    ],
    recap: [
      'Check that pages agree, that no cost is missing, and that months and years are not mixed.',
      'A sheet can add up perfectly and still be wrong if something is left out.',
      'Stress-test with costs and payments fixed, then improve one real number at a time and retest.',
      'Compare to a benchmark and ask a fresh reader to explain your numbers back to you.',
    ],
    words: [
      { term: 'error check', means: 'a test that shows when two parts of a workbook disagree' },
      { term: 'sensitivity', means: 'how much an answer changes when an assumption changes' },
      { term: 'benchmark', means: 'a trusted figure to compare your numbers against' },
      { term: 'owner draw', means: 'money the owner takes out of the business for personal use' },
      { term: 'peer review', means: 'having another person read your work and point out what is unclear' },
    ],
    homework: {
      deed: 'Project step 3: stress-test the workbook, fix errors and get one reader',
      how: '1. Run the error check list on your workbook and fix anything that fails. 2. Add a Stress tab: cut revenue 25% (or sales and price together), hold costs and payments fixed, and find the coverage ratio. 3. Try one improvement, such as lower cost or a smaller loan, and rerun. 4. Compare three numbers to a real source. 5. Show a friend or family member your summary and write down their three questions.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'agbu303-16',
    title: 'Your project: finish it, show it and put it to work for you',
    minutes: 13,
    goals: [
      'Write a one-page summary and a cover email',
      'Say the project in two minutes and in one résumé line',
      'Name what to learn next',
    ],
    steps: [
      {
        say: 'Last lesson. Your workbook has been checked and stressed. Now you make it something others will want to read, and learn to talk about it.',
        board: {
          title: 'AGBU 303 · Lesson 16: Finish and Show It',
          lines: [
            'The one-page summary and the cover email',
            'The two-minute pitch',
            'Résumé line, interview answer, what next',
          ],
        },
      },
      { say: 'A busy reader will not open your workbook first. They read one page. If that page is clear, they will open the rest.' },
      {
        say: 'The one page, in the order a lender or a mentor reads it.',
        board: {
          title: 'The one-page summary',
          lines: [
            'What it is, and what you ask for, in two sentences',
            'Key numbers: revenue, costs, cash available, payment',
            'Coverage: normal year and the stressed year',
            'Biggest risk and what you will do about it',
            'What is attached: workbook, assumptions with sources',
          ],
        },
      },
      { say: 'Keep your writing plain. Short sentences, numbers with units, no jargon your reader has not met. If a friend cannot follow it, rewrite it.' },
      { say: 'Put the answer first and the support after. A reader who stops after the first two lines should know what you want.' },
      {
        check: {
          ask: 'Which opening line works best at the top of your summary?',
          replies: ['I have always loved gardens', 'A plan for a quarter-acre garden needing a $5,000 loan over 36 months', 'Here are some numbers', 'Please read all the attachments'],
          right: 1,
          why: 'It says what the enterprise is, how much is asked and how it is repaid, in one line. The reader knows at once what they are judging.',
        },
      },
      {
        say: 'Then the two-minute pitch. Say it out loud once or twice, with a timer. It follows the same order as the page.',
        board: {
          title: 'The two-minute pitch',
          lines: [
            'What: one sentence about the enterprise',
            'Need: the amount and what it buys',
            'Plan: the key numbers and the repayment',
            'Risk: the stress test, and your answer to it',
            'Ask: what you want the listener to do next',
          ],
        },
      },
      {
        solve: {
          title: 'Improve the stressed coverage',
          prompt: 'The example enterprise stresses to revenue $13,500 with cash costs $12,750 and payments $1,880. After finding $1,500 of savings in cash costs, what is the stressed coverage ratio, to two decimals?',
          answer: 1.2,
          tolerance: 0.01,
          hints: [
            'New cash costs are 12,750 minus 1,500.',
            'New cash available is 13,500 − 11,250 = 2,250.',
            'Divide 2,250 by 1,880.',
          ],
          solution: 'New cash costs = 12,750 − 1,500 = 11,250. Cash available = 13,500 − 11,250 = 2,250. Coverage = 2,250 ÷ 1,880 = about 1.20.',
          after: 'From 0.40 to 1.20 by changing one number. Telling that story in an interview shows exactly what you learned.',
        },
      },
      {
        say: 'A cover email is the same shape as lesson 9, with your own project in it.',
        board: {
          title: 'The cover email for your project',
          lines: [
            'Subject: loan-ready package, name of enterprise',
            'What it is, the amount, and the use, in one line',
            'Coverage: normal year and the stressed year',
            'Attached: summary PDF and the workbook',
            'Close: offer to answer questions',
          ],
        },
      },
      { say: 'Now name it for the real world. Employers and lenders like what you did, how you did it and a number that shows the result.' },
      {
        code: {
          title: 'Write the résumé line',
          kind: 'write',
          prompt: 'Write one résumé bullet for your project. Start with a strong verb, say what you built, and include a number from your own project.',
          starter: 'Helped with a farm finance project and worked on some numbers.',
          tests: [
            { name: 'Between 18 and 50 words', words: [18, 50] },
            { name: 'One or two sentences', sentences: [1, 2] },
            { name: 'Uses a strong verb (built, prepared, calculated, analyzed, designed, created)', uses: '\\b(built|prepared|calculated|analyzed|designed|created)\\b', flags: 'i' },
            { name: 'Includes at least one number', uses: '\\d' },
            { name: 'Avoids "helped with", "worked on" and "responsible for"', lacks: '(helped with|worked on|responsible for)', flags: 'i' },
          ],
          hints: [
            'Start with a verb like Built or Prepared, not "Helped with".',
            'Say what the package holds: balance sheet, cash flow, loan payment, stress test.',
            'End with a result in numbers, such as a coverage ratio or a revenue drop you tested.',
          ],
          solution: 'Built a loan-ready financial package for a quarter-acre market garden: opening balance sheet, 12-month cash flow, loan payment schedule and a stress test showing 0.40 coverage at a 25% revenue drop.',
          review: 'Look for a strong opening verb, a clear description of what was built and at least one real number. Penalize vague phrases such as helped with or worked on.',
          after: 'A line like that tells an employer what you can do. Put it under projects on your résumé and in your portfolio.',
        },
      },
      { say: 'Keep the whole package in a folder you can open on any computer. Back it up. A project nobody can find again is no use on a résumé.' },
      { say: 'For an interview, use a simple story. The situation, what you did, the problem you found, and what changed. Your stress test is the heart of it.' },
      {
        check: {
          ask: 'An interviewer asks, "Tell me about a time you found a problem in your work." Which answer is strongest?',
          replies: ['I never really make mistakes', 'My stress test showed coverage of 0.40, so I cut costs and brought it to 1.20', 'I did a farm project', 'It was hard, but I finished'],
          right: 1,
          why: 'It names the problem with a number, the action and the result. That is a complete story, and it shows you check your own work, which is the point of this class.',
        },
      },
      { say: 'Where next? AGBU 301 teaches farm business planning. AGBU 304 covers leases and business structures. AG 201 explains your price assumptions.' },
      { say: 'This skill points toward farm lending, FSA or Farm Credit work, farm accounting and managing a farm’s money. Try an internship or a farm visit.' },
      {
        explain: {
          ask: 'Explain what you built in this project and what you would do differently next time.',
          look: ['cash flow', 'stress', 'coverage', 'sources'],
          model: 'I built a package with sourced assumptions, a balance sheet, a cash flow, a loan payment and a stress test. Next time I would gather more local numbers and test more bad-year cases.',
        },
      },
      { pause: PAUSE },
    ],
    recap: [
      'A one-page summary puts the request first, then the key numbers, the stress test and the main risk.',
      'A two-minute pitch follows the same order: what, need, plan, risk and ask.',
      'A strong résumé line starts with a verb, says what you built and includes a real number.',
      'Tell the story of what your own checking found and fixed; that is what employers want to hear.',
    ],
    words: [
      { term: 'summary page', means: 'a one-page overview that lets a busy reader see the request and numbers' },
      { term: 'pitch', means: 'a short spoken case for a plan or a request' },
      { term: 'portfolio', means: 'a collection of your work that you can show to others' },
      { term: 'résumé bullet', means: 'one line on a résumé that says what you did and what it achieved' },
      { term: 'behavioral question', means: 'an interview question that asks for a story from your past' },
    ],
    homework: {
      deed: 'Project step 4: finish the package, summary, email and your story',
      how: '1. Write the one-page summary in the order on the board and save the package as a PDF with the workbook. 2. Write a five or six line cover email in the style of lesson 9. 3. Record yourself giving the two-minute pitch on your phone and listen once. 4. Write your résumé line and a three-sentence interview story about the stress test. 5. Send the package to a friend, mentor or instructor, not a lender.',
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
  {
    ask: 'A farm lists a $250,000 mortgage as a current liability, though only $18,000 is due this year. What is the effect on working capital?',
    replies: ['None: it is all one loan', 'It is overstated by $18,000', 'It is understated by $232,000, because too much debt is called current', 'It rises by $250,000'],
    right: 2,
    why: 'Only the $18,000 due in twelve months is current. Calling all $250,000 current counts $232,000 too much, making working capital look far worse than it is.',
  },
  {
    ask: 'A farm starts the year with $30,000 cash. Net cash is −$50,000, −$90,000, +$10,000 and +$180,000 over four quarters. What peak operating loan is needed, ignoring interest and holding no cushion?',
    replies: ['$110,000', '$140,000', '$100,000', '$90,000'],
    right: 0,
    why: 'Running cash: −20,000 after Q1, −110,000 after Q2, −100,000 after Q3. The lowest is −110,000, so the peak loan is $110,000. Q1 alone would suggest too little.',
  },
  {
    ask: 'A loan of $40,000 at 9 percent a year has monthly payments. How much of the first month’s payment is interest?',
    replies: ['$3,600', '$360', '$30', '$300'],
    right: 3,
    why: 'The monthly rate is 9% ÷ 12 = 0.75 percent. Interest = 40,000 × 0.0075 = $300. $3,600 is a full year’s interest.',
  },
  {
    ask: 'A $100,000 tractor lease costs $20,000 a year for 5 years, plus an overage fee of $5,000 a year. Owning costs $110,000 over the same time. Which is cheaper?',
    replies: ['Leasing, by $15,000', 'Buying, by $15,000', 'Leasing, by $10,000', 'They cost the same'],
    right: 1,
    why: 'The lease costs 5 × (20,000 + 5,000) = $125,000. Owning costs $110,000, so buying is cheaper by $15,000. The overage fee reversed the simple comparison.',
  },
  {
    ask: 'A farm takes in $500,000, has $380,000 of cash costs and $100,000 of loan payments. Revenue falls 10 percent and costs and payments stay the same. What is the coverage ratio?',
    replies: ['1.20', '1.00', '0.90', '0.70'],
    right: 3,
    why: 'New revenue is $450,000. Cash available = 450,000 − 380,000 = 70,000. Coverage = 70,000 ÷ 100,000 = 0.70. A 10 percent fall cut the margin by more than 40 percent.',
  },
  {
    ask: 'A farm files on the cash method and pays next year’s seed in December. How does that show on this year’s Schedule F, and how do lenders treat it?',
    replies: ['It lowers this year’s profit, and lenders adjust toward accrual to see the true picture', 'It raises this year’s profit, so lenders ignore it', 'It does not change profit', 'It is not allowed on the cash method'],
    right: 0,
    why: 'On the cash method an expense counts when paid, so this year’s profit looks lower. Lenders add back prepaid inputs and similar items to adjust toward accrual income.',
  },
  {
    ask: 'A loan is $100,000. It is secured by land worth $150,000 at a 75 percent advance rate and equipment worth $50,000 at 60 percent. What is the collateral margin?',
    replies: ['$50,000', '$30,000', '$42,500', '$12,500'],
    right: 2,
    why: 'Land: 150,000 × 0.75 = 112,500. Equipment: 50,000 × 0.60 = 30,000. Total 142,500. Margin = 142,500 − 100,000 = $42,500.',
  },
  {
    ask: 'A lender files a UCC-1 financing statement on a farmer’s new combine. What does it do?',
    replies: ['It transfers ownership to the lender', 'It records the lender’s claim on the combine until the loan is repaid', 'It forgives part of the loan', 'It guarantees the farmer’s crop price'],
    right: 1,
    why: 'A UCC-1 is a public record of a lender’s lien. The farmer still owns and uses the combine, but the lender is paid first from it if the loan fails.',
  },
  {
    ask: 'A dairy farmer sees in October that the November loan payment cannot be made. What is the best first move?',
    replies: ['Call the lender now, with numbers and a revised plan', 'Wait and see if milk prices recover', 'Pay late and say nothing', 'Ask a neighbor to cover it quietly'],
    right: 0,
    why: 'Lenders have many options for a borrower who calls early with a plan: a deferral, a restructure or a new line. A surprise missed payment closes most of them.',
  },
  {
    ask: 'For a project package, you plan a $4 price because it seems about right. Which is the best way to handle that assumption?',
    replies: ['Leave it unsourced to keep the page short', 'Raise it to look more profitable', 'Delete it and pick whatever the sheet needs', 'Record where a real price came from and test a low and a high case'],
    right: 3,
    why: 'A sourced number can be checked and updated, and a low and high case show how much the plan depends on it. An unsourced guess is what a lender distrusts most.',
  },
];
