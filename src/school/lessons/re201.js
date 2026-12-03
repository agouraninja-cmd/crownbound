// RE 201 — Real Estate Finance. Professor Marisol Quintanilla, the Closing
// Room, in the Land Office. Four lessons and the final test; the shape is
// written at the top of ./index.js.

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 're201-1',
    title: 'How a mortgage works: principal, interest, amortization',
    minutes: 13,
    goals: [
      'Say what a mortgage and a note are, and what principal and interest are',
      'Work out the interest in any month and the principal paid',
      'Explain why early payments are mostly interest, and what a shorter term does',
    ],
    steps: [
      {
        say: "Welcome to Real Estate Finance. Most sales depend on a loan, so whoever understands the loan understands the deal. Let's open one up.",
        board: {
          title: 'How a Mortgage Works',
          lines: [
            'The note and the mortgage',
            'Principal and interest',
            'The payment, and amortization',
            'Short term or long term',
          ],
        },
      },
      { say: 'A home loan is two documents. The note is the borrower\'s promise to repay.' },
      { say: 'The mortgage, or deed of trust in some states, pledges the house as security.' },
      { say: 'If the borrower stops paying, the lender can foreclose: sell the house to recover the loan.' },
      { say: 'That security is why home loans cost less than credit cards.' },
      {
        say: 'Two words run everything. Principal is the amount borrowed, the balance still owed. Interest is the price of borrowing it.',
        board: {
          title: 'Interest each month',
          lines: [
            'Principal = the balance still owed',
            'Annual rate ÷ 12 = monthly rate',
            'Interest this month = balance × monthly rate',
            '$300,000 at 6%: 6% ÷ 12 = 0.5% a month',
            '0.005 × $300,000 = $1,500 of interest in month 1',
          ],
        },
      },
      { say: 'A standard mortgage has a level payment, the same every month for the whole term.' },
      { say: 'Each payment covers that month\'s interest first. Whatever is left cuts the balance.' },
      {
        say: 'The level payment comes from a formula. You will use a calculator, but you should see what is in it.',
        board: {
          title: 'The payment formula',
          lines: [
            'M = P × r / (1 − (1 + r)^−n)',
            'P = loan, r = monthly rate, n = number of payments',
            '$300,000, 6%, 30 years: r = 0.005, n = 360',
            'M = $1,798.65 a month',
            'Shortcut: 6% for 30 years is about $5.996 per $1,000 borrowed',
          ],
        },
      },
      {
        check: {
          ask: 'Over the life of a standard mortgage, what happens to the share of each payment that goes to principal?',
          replies: [
            'It stays the same every month',
            'It grows as the balance falls and less interest is owed',
            'It shrinks as the balance falls',
            'It is zero until the last year',
          ],
          right: 1,
          why: 'The payment is level, but interest is charged on a falling balance. So the interest share shrinks and the principal share grows.',
        },
      },
      { say: 'Paying a loan down on that schedule is called amortizing it.' },
      { say: 'A table that lists every payment, its interest, its principal and the new balance is an amortization schedule.' },
      { say: 'Come to the demonstration table. I have the schedule for the loan on the board, and we will walk its first months.' },
      {
        lab: {
          title: 'Walking an amortization schedule',
          at: 0,
          intro: 'The loan is $300,000 at 6% for 30 years. I have the schedule laid out. Follow the balance down, month by month.',
          steps: [
            {
              do: 'Set the loan on the table',
              see: '$300,000 at 6% a year for 30 years is 360 monthly payments. By the formula, the level payment is $1,798.65 a month.',
            },
            {
              do: 'Work out month 1 interest',
              ask: 'What is the interest in month 1?',
              replies: ['$150.00', '$18,000.00', '$1,500.00'],
              right: 2,
              why: 'The monthly rate is 6% ÷ 12 = 0.5%. 0.5% of $300,000 is $1,500. The mistake is using the yearly 6%, which gives $18,000.',
            },
            {
              do: 'Split the first payment',
              ask: 'How much of the first $1,798.65 reduces the balance?',
              replies: ['$298.65', '$1,500.00', '$1,798.65'],
              right: 0,
              why: 'Payment minus interest: $1,798.65 − $1,500.00 = $298.65 of principal. The balance becomes $299,701.35.',
            },
            {
              do: 'Do month 2',
              see: 'Interest is 0.5% of $299,701.35, or $1,498.51. So $300.14 goes to principal. The balance is now $299,401.21. Principal is up by about $1.49.',
            },
            {
              do: 'Jump ahead five years',
              see: 'After 60 payments you have paid about $107,900. The balance is about $279,160, so only about $20,800 of principal is gone. Early on, most of every payment is interest.',
            },
            {
              do: 'Compare the first and last years',
              ask: 'In the last year of this loan, which part of each payment is bigger?',
              replies: ['Principal', 'Interest', 'They are equal'],
              right: 0,
              why: 'The balance is almost gone, so the interest charged is tiny and nearly the whole payment cuts the balance. The schedule flips over the life of the loan.',
            },
          ],
          record: 'In your own words: why is so little principal paid in the first years of a 30-year loan?',
          after: 'Now you know why selling in year three barely dents the balance. That surprises most owners.',
        },
      },
      {
        say: 'Term matters too. A shorter term means a higher payment but far less interest in total. Compare two ways to borrow the same $300,000 at 6%.',
        board: {
          title: '15 years vs. 30 years',
          lines: [
            '30 years: $1,798.65 a month, 360 payments',
            '   total interest ≈ $347,500',
            '15 years: $2,531.57 a month, 180 payments',
            '   total interest ≈ $155,700',
            '(Real 15-year rates are often lower still.)',
          ],
        },
      },
      { say: 'The 15-year costs $733 more each month and saves about $191,800 in interest.' },
      { say: 'The 30-year is easier on the monthly budget. Neither is right for everyone.' },
      {
        check: {
          ask: 'Two buyers borrow the same $300,000 at 6%: one for 30 years, one for 15. Who pays less in total interest?',
          replies: [
            'Neither; the totals are equal',
            'The 30-year buyer, because the payment is lower',
            'The 15-year buyer, by roughly $190,000',
            'The 15-year buyer, by only a few hundred dollars',
          ],
          right: 2,
          why: 'Interest is charged on the balance for the whole time it is owed. Half as many years, on a balance that falls faster, means far less interest, about $155,700 against $347,500.',
        },
      },
      { say: 'One more word. Lenders quote P&I, principal and interest. The full monthly cost is PITI:' },
      { say: 'add property taxes and homeowners insurance, which are often collected in escrow.' },
      {
        solve: {
          title: 'Interest in the first month',
          prompt: 'A buyer takes a $240,000 mortgage at 6.5% a year, 30 years. How much of the first payment is interest?',
          answer: 1300,
          unit: 'dollars',
          hints: [
            'Divide the annual rate by 12: 6.5% ÷ 12 is about 0.5417% a month.',
            'Interest = balance × monthly rate = $240,000 × 0.065 ÷ 12.',
          ],
          solution: 'Monthly rate = 6.5% ÷ 12 = 0.0054167. Interest = $240,000 × 0.0054167 = $1,300 (or $240,000 × 0.065 = $15,600 a year, ÷ 12 = $1,300).',
          after: 'Thirteen hundred. Month 1 is always the biggest interest bill of the loan.',
        },
      },
      {
        solve: {
          title: 'The monthly payment',
          prompt: 'Use the shortcut: a 30-year loan at 7% costs about $6.653 a month per $1,000 borrowed. What is the monthly P&I payment on a $200,000 loan at 7%?',
          answer: 1330.6,
          tolerance: 1,
          unit: 'dollars',
          hints: [
            '$200,000 is 200 thousands. Multiply 200 by the payment per $1,000.',
            '200 × $6.653 = about $1,330.60.',
          ],
          solution: '$200,000 ÷ $1,000 = 200. 200 × $6.653 = $1,330.60. (The formula gives the same: r = 0.07 ÷ 12, n = 360.)',
          after: 'Right. A lender\'s calculator does this instantly, but now you can check it.',
        },
      },
      {
        note: {
          prompt: 'In your own words: how is the interest for one month calculated, and why does the principal share grow over time?',
          example: 'Interest = balance × annual rate ÷ 12. The payment stays the same, but the balance falls, so interest falls and more of the payment goes to principal.',
        },
      },
      { pause: 'Any questions? If the schedule did not click, ask now. Everything else in this class stands on it.' },
    ],
    recap: [
      'A mortgage loan is a note (the promise) plus a mortgage or deed of trust (the house as security).',
      'Monthly interest is the balance times the annual rate divided by 12. The rest of the payment reduces principal.',
      'Early payments are mostly interest. Amortization shifts that toward principal as the balance falls.',
      'A shorter term has a higher payment and far less total interest. PITI adds taxes and insurance to P&I.',
    ],
    words: [
      { term: 'principal', means: 'the amount borrowed, or the balance still owed' },
      { term: 'interest', means: 'the price of borrowing money, charged on the balance' },
      { term: 'amortization', means: 'paying a loan off with level payments that cover interest then principal' },
      { term: 'note', means: "the borrower's written promise to repay the loan" },
      { term: 'deed of trust', means: 'a document used in some states instead of a mortgage to pledge the house' },
      { term: 'P&I', means: 'the principal and interest portion of the monthly payment' },
      { term: 'PITI', means: 'principal, interest, taxes and insurance: the full monthly housing cost' },
    ],
    homework: {
      deed: 'Build a 3-month amortization table for a loan of your choice',
      how: 'Pick a house price, a 10% down payment and a rate you see in the news. Find the loan amount and use any online mortgage calculator for the monthly payment. By hand, compute interest, principal and new balance for months 1, 2 and 3. Then compare your numbers with the calculator\'s schedule.',
      link: 'https://www.consumerfinance.gov/owning-a-home/',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 're201-2',
    title: 'Qualifying a buyer: down payment, LTV, DTI and credit',
    minutes: 13,
    goals: [
      'Calculate loan-to-value and say when mortgage insurance is needed',
      'Calculate front-end and back-end debt-to-income ratios',
      'Say how credit scores and history affect a loan',
    ],
    steps: [
      {
        say: 'A lender asks one question: will this loan be repaid? Today you will learn the main numbers it uses to answer.',
        board: {
          title: 'Qualifying a Buyer',
          lines: [
            'Down payment and LTV',
            'Mortgage insurance',
            'DTI: income against debts',
            'Credit scores',
          ],
        },
      },
      { say: 'Underwriters think in four Cs: capacity to pay, capital (savings), collateral (the house) and credit. Each number we learn today measures one of them.' },
      {
        say: 'Start with the down payment and LTV, loan-to-value: the loan as a percent of the home\'s value, using the lower of price and appraisal.',
        board: {
          title: 'Loan-to-value (LTV)',
          lines: [
            'LTV = loan ÷ lower of price or appraised value',
            'Price $400,000, down payment 10% ($40,000)',
            'Loan = $360,000',
            'LTV = 360,000 ÷ 400,000 = 90%',
            'Down payment % = 100% − LTV (when price = value)',
          ],
        },
      },
      {
        check: {
          ask: 'A home is priced at $300,000 but appraises at $290,000. Which value does the lender use to calculate LTV?',
          replies: ['$300,000, the price', '$290,000, the lower one', 'The average, $295,000', 'The tax value'],
          right: 1,
          why: 'Lenders use the lower of price and appraisal. If the appraisal is low, the buyer must pay the difference in cash, or the deal must change.',
        },
      },
      { say: 'A lower LTV means more of the buyer\'s own money is at stake, so less risk for the lender. That buys better terms.' },
      {
        say: 'Conventional loans with an LTV over 80% need mortgage insurance, called PMI. It protects the lender, not you, and you pay for it.',
        board: {
          title: 'Mortgage insurance',
          lines: [
            'Conventional loan, down payment under 20% → PMI',
            'PMI protects the lender if the borrower defaults',
            'You may ask to cancel at 80% of the original value',
            'Federal law ends it at 78% of the original value',
            '(You must be current on payments.)',
          ],
        },
      },
      { say: 'Down payments can be small. Many conventional programs allow 3% down for first-time buyers, FHA 3.5% and VA nothing. The next lesson compares them.' },
      {
        say: 'Now DTI, debt-to-income: your monthly debts divided by gross monthly income, before taxes. Lenders look at two versions.',
        board: {
          title: 'Debt-to-income (DTI)',
          lines: [
            'Front-end = housing payment ÷ gross monthly income',
            'Back-end = ALL monthly debts ÷ gross monthly income',
            'Count: housing (PITI + HOA), car, student, card minimums',
            'Do not count: utilities, groceries, phone, car insurance',
          ],
        },
      },
      { say: 'Gross means before taxes. Lenders do not use take-home pay. And a credit card counts as its minimum monthly payment, not the balance.' },
      {
        solve: {
          title: 'Back-end DTI',
          prompt: 'A buyer earns $7,500 a month before taxes. Planned housing payment (PITI): $2,100. Car loan: $350. Student loan: $250. Credit card minimums: $100. What is the back-end DTI, as a percent?',
          answer: 37.3,
          tolerance: 0.3,
          unit: '%',
          hints: [
            'Add all the monthly debts, including the new housing payment: 2,100 + 350 + 250 + 100.',
            'Total debts are $2,800. Divide by $7,500 and multiply by 100.',
          ],
          solution: 'Debts: 2,100 + 350 + 250 + 100 = $2,800 a month. 2,800 ÷ 7,500 = 0.3733, or 37.3%.',
          after: 'Thirty-seven percent. Most lenders would be comfortable with that.',
        },
      },
      { say: 'What is a good number? These are guidelines, not laws.' },
      { say: 'Many conventional loans allow a back-end DTI up to about 45%, sometimes 50%. FHA often starts around 43%.' },
      { say: 'The old safe rule is 28/36: housing at most 28% of gross income, and all debts at most 36%.' },
      { say: 'Both limits must hold. Dev is about to run into them at the wall of listings.' },
      {
        lab: {
          title: 'Dev runs his numbers',
          at: 2,
          intro: 'Dev wants a house with a $2,000 payment. Walk over to the wall of listings and work out whether his numbers hold up.',
          steps: [
            {
              do: "Read Dev's pay stub",
              see: 'Gross pay is $6,500 a month before taxes. A lender uses the gross figure, not the smaller take-home deposit.',
            },
            {
              do: 'List his other debts',
              see: 'A car loan of $350, a student loan of $250, and a credit card minimum of $100. That is $700 a month. His utilities and groceries do not count.',
            },
            {
              do: 'Work out his back-end DTI at $2,000',
              ask: 'If his housing payment is $2,000, what is his back-end DTI?',
              replies: ['41.5%', '30.8%', '10.8%'],
              right: 0,
              why: '$2,000 + $700 = $2,700. $2,700 ÷ $6,500 = 41.5%. The 30.8% figure is only the front-end ratio: $2,000 ÷ $6,500.',
            },
            {
              do: 'Test the 28/36 guideline',
              ask: 'Under 28/36, what is the most he should plan to pay for housing?',
              replies: ['$1,640', '$1,820', '$2,000'],
              right: 0,
              why: '28% of $6,500 is $1,820. 36% of $6,500 is $2,340, less $700 of other debts is $1,640. Both limits must hold, so the lower one, $1,640, rules.',
            },
            {
              do: 'Hear how Dev decided',
              see: 'Dev says: "A lender might have approved $2,000. I chose a house near $1,640. I want to sleep at night." Qualifying is what the lender allows. Affording is what you choose.',
            },
          ],
          record: 'In your own words: why might a buyer choose a smaller payment than the lender approves?',
          after: 'Approved is not the same as comfortable. Say that to your clients.',
        },
      },
      {
        say: 'Last, credit. A credit score, usually a FICO score from 300 to 850, summarizes how reliably you repay. Higher means lower rates.',
        board: {
          title: 'What makes a FICO score',
          lines: [
            'Payment history: 35%',
            'Amounts owed (how much credit you use): 30%',
            'Length of credit history: 15%',
            'New credit: 10%',
            'Credit mix: 10%',
          ],
        },
      },
      { say: 'Typical floors: about 620 for conventional loans, and 580 for FHA with 3.5% down.' },
      { say: 'VA sets no minimum, but lenders do. Past that, a better score earns a better rate.' },
      {
        check: {
          ask: 'A buyer wants to raise his score before applying. Which step helps most?',
          replies: [
            'Close his oldest card account',
            'Open several new cards to build history fast',
            'Pay every bill on time and pay card balances down',
            'Take a few new loans to improve his mix',
          ],
          right: 2,
          why: 'Payment history and amounts owed are 65% of the score. New accounts add inquiries and cut average age. Closing an old card shortens history.',
        },
      },
      {
        solve: {
          title: 'LTV with a low appraisal',
          prompt: 'A buyer agrees to pay $350,000 and borrows $315,000. The appraisal comes in at $340,000. What is the LTV, as a percent?',
          answer: 92.6,
          tolerance: 0.2,
          unit: '%',
          hints: [
            'The lender uses the lower of price and appraisal, which is $340,000.',
            '$315,000 ÷ $340,000 = 0.926.',
          ],
          solution: 'Value for LTV = lower of $350,000 and $340,000 = $340,000. LTV = 315,000 ÷ 340,000 = 0.9265, or 92.6%. At the price it would have been 90%.',
          after: 'Ninety-two six, not ninety. A low appraisal changes the whole loan.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what are LTV and DTI, and what does each tell a lender?',
          example: 'LTV is the loan divided by the home value: how much of the buyer\'s own money is in it. DTI is monthly debts divided by gross income: whether the buyer can afford the payments.',
        },
      },
      { pause: 'Any questions? Ratios feel dry, but they decide whether a family gets the house.' },
    ],
    recap: [
      'LTV is the loan divided by the lower of price or appraisal. Conventional loans over 80% LTV need PMI.',
      'DTI divides monthly debts by gross monthly income. Front-end is housing alone; back-end is all debts.',
      'Common guidelines: back-end DTI near 43 to 45%, sometimes more with strong factors. The old safe rule is 28/36.',
      'A FICO score runs 300 to 850. Payment history and amounts owed matter most; typical floors are about 620 conventional, 580 FHA.',
    ],
    words: [
      { term: 'loan-to-value (LTV)', means: 'the loan divided by the lower of the price or the appraised value' },
      { term: 'PMI', means: 'private mortgage insurance, paid by the borrower to protect the lender when LTV exceeds 80%' },
      { term: 'debt-to-income (DTI)', means: 'monthly debt payments divided by gross monthly income' },
      { term: 'front-end ratio', means: 'the housing payment divided by gross monthly income' },
      { term: 'back-end ratio', means: 'all monthly debt payments, housing included, divided by gross monthly income' },
      { term: 'FICO score', means: 'a credit score from 300 to 850 that summarizes repayment history' },
      { term: 'underwriting', means: "the lender's process of deciding whether to approve a loan" },
    ],
    homework: {
      deed: 'Calculate your own DTI and a house payment you could afford',
      how: 'Write your gross monthly income and your monthly debt payments (car, student loans, card minimums). Compute your DTI as it is now. Then find the largest housing payment that keeps your back-end DTI at or under 36%, then at 43%. Compare the two and note which one feels comfortable to you.',
      link: 'https://www.consumerfinance.gov/owning-a-home/',
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 're201-3',
    title: 'Loan types: conventional, FHA, VA and adjustable',
    minutes: 13,
    goals: [
      'Tell conventional, FHA, VA and USDA loans apart',
      'Work out an FHA upfront mortgage insurance premium',
      'Explain how an adjustable-rate mortgage and its caps work',
    ],
    steps: [
      {
        say: 'There is no single mortgage. There are families of them, built for different buyers. Know the families and you can fit the loan to the person.',
        board: {
          title: 'Loan Types',
          lines: [
            'Conventional',
            'FHA',
            'VA (and USDA)',
            'Fixed-rate vs. adjustable-rate',
          ],
        },
      },
      { say: 'A conventional loan is not insured or guaranteed by the government.' },
      { say: 'If it meets the guidelines of Fannie Mae and Freddie Mac, and is under the loan limit, it is conforming.' },
      { say: 'FHFA sets the conforming loan limit each year, and it is higher in costly areas.' },
      { say: 'A loan above it is a jumbo loan, with stricter rules. Look up the current limit.' },
      { say: 'FHA loans are insured by the Federal Housing Administration.' },
      { say: 'The insurance protects the lender, so lenders take on buyers with less cash and weaker credit.' },
      {
        say: 'FHA is friendly to first-time buyers but charges for it. Copy the basics, and remember the numbers are the current rules and can change.',
        board: {
          title: 'FHA basics',
          lines: [
            '3.5% down with a credit score of 580 or more',
            'Upfront mortgage insurance premium (MIP): 1.75% of the loan',
            'Plus an annual MIP, paid monthly',
            'Usually stays for the loan\'s life if under 10% down',
          ],
        },
      },
      {
        say: 'VA loans are for eligible veterans, service members and some surviving spouses. The Department of Veterans Affairs guarantees part of the loan.',
        board: {
          title: 'VA basics',
          lines: [
            'Often no down payment',
            'No monthly mortgage insurance',
            'A one-time VA funding fee (waived for some veterans)',
            'Needs a certificate of eligibility; must be a home you live in',
          ],
        },
      },
      { say: 'A USDA loan is for modest-income buyers in eligible rural areas, again with no down payment. Check the map and the income limits.' },
      {
        check: {
          ask: 'A veteran has little savings and wants a loan with nothing down and no monthly mortgage insurance. Which fits?',
          replies: ['FHA loan', 'VA loan', 'Jumbo loan', 'Conventional with 5% down'],
          right: 1,
          why: 'VA loans usually need no down payment and have no monthly mortgage insurance, only the one-time funding fee. FHA needs 3.5% down and annual MIP.',
        },
      },
      {
        solve: {
          title: 'FHA upfront premium',
          prompt: 'A buyer purchases a $300,000 home with an FHA loan and puts down 3.5%. The upfront MIP is 1.75% of the base loan. How much is the upfront MIP?',
          answer: 5066.25,
          tolerance: 1,
          unit: 'dollars',
          hints: [
            'The down payment is 3.5% of $300,000 = $10,500. The base loan is the price minus that.',
            'Base loan = $289,500. Multiply by 0.0175.',
          ],
          solution: 'Down payment = 0.035 × 300,000 = $10,500. Base loan = $289,500. Upfront MIP = 0.0175 × 289,500 = $5,066.25, usually added to the loan.',
          after: 'About five thousand dollars, usually rolled into the loan. Buyers should see that number early.',
        },
      },
      { say: 'Next, how the rate behaves. A fixed-rate mortgage keeps the same rate and the same P&I for the whole term. That is certainty.' },
      {
        say: 'An adjustable-rate mortgage, an ARM, starts with a fixed period and then the rate changes. Here is how to read one.',
        board: {
          title: 'Reading an ARM',
          lines: [
            '5/1 ARM: fixed 5 years, then adjusts every 1 year',
            '(Newer ARMs often adjust every 6 months: 5/6)',
            'New rate = index + margin',
            'Caps 2/2/5: first +2, later +2, lifetime +5 over start',
          ],
        },
      },
      { say: 'The index is a market rate the loan follows. The margin is the lender\'s fixed add-on. Caps limit how far the rate can move at each step and in total.' },
      {
        solve: {
          title: 'The first adjustment',
          prompt: 'A 5/1 ARM starts at 5.0% with caps of 2/2/5. At the first adjustment, the index is 5.1% and the margin is 2.75%. What is the new rate?',
          answer: 7,
          unit: '%',
          hints: [
            'Index plus margin is 5.1% + 2.75% = 7.85%. That is the fully indexed rate.',
            'But the first-adjustment cap is 2 points over the start: 5.0% + 2 = 7.0%. The cap wins.',
          ],
          solution: 'Fully indexed = 5.1 + 2.75 = 7.85%. The initial cap lets it rise at most 2 points from 5.0%, so the rate is 7.0%. (Lifetime cap: never above 10.0%.)',
          after: 'Seven. The cap saved the borrower 0.85 points that year, but the rest comes at the next adjustment.',
        },
      },
      {
        check: {
          ask: 'What is the main risk of an ARM for a buyer who plans to stay in the home for 20 years?',
          replies: [
            'The payment can rise a lot after the fixed period',
            'The loan can never be paid off early',
            'The lender can change the loan amount',
            'The house must be sold after the fixed period',
          ],
          right: 0,
          why: 'After the fixed period the rate follows the market, so the payment can jump (payment shock). An ARM suits someone who expects to sell or refinance before then.',
        },
      },
      { say: 'Now let me hand you four buyers. Dev has been collecting them at the wall of listings. Match each one to a loan.' },
      {
        lab: {
          title: 'Which loan fits which buyer?',
          at: 2,
          intro: 'Four buyers, four situations. Dev has their sheets at the wall of listings. Match each buyer to the loan that fits.',
          steps: [
            {
              do: 'Read Ana\'s sheet',
              ask: 'Ana is a retired Army veteran with no savings for a down payment. Which loan?',
              replies: ['VA', 'Jumbo', 'Conventional with 20% down'],
              right: 0,
              why: 'Ana likely qualifies for a VA loan, which usually needs no down payment and no monthly mortgage insurance.',
            },
            {
              do: 'Read Ben\'s sheet',
              ask: 'Ben has a 590 credit score and has saved 3.5% of the price. Which is most likely to work?',
              replies: ['Conventional (needs 620)', 'FHA', 'Jumbo'],
              right: 1,
              why: 'FHA allows 3.5% down with a score of 580 or higher. Most conventional loans want at least 620.',
            },
            {
              do: 'Read Cara\'s sheet',
              ask: 'Cara expects to move in three years and wants the lowest early payment. Which might fit?',
              replies: ['A jumbo fixed loan', 'A 30-year fixed-rate loan', 'A 5/1 ARM'],
              right: 2,
              why: 'An ARM usually starts with a lower rate. If she sells before the fixed period ends, she may never see an adjustment. She should still check the caps.',
            },
            {
              do: 'Read Eli\'s sheet',
              ask: 'Eli wants to borrow $900,000 where the conforming limit is lower. What is the loan called?',
              replies: ['A jumbo loan', 'An FHA loan', 'A VA loan'],
              right: 0,
              why: 'A loan above the conforming limit is a jumbo loan. Lenders often want more cash and a higher score for it.',
            },
          ],
          record: 'In your own words: which buyer would you put in an ARM, and what would you tell them first?',
          after: 'No loan is best in general. The best one is the one that fits the person in front of you.',
        },
      },
      {
        note: {
          prompt: 'In your own words: one sentence on each loan type: conventional, FHA, VA, and ARM.',
          example: 'Conventional: no government backing, PMI under 20% down. FHA: low down payment with MIP. VA: veterans, usually no down payment. ARM: a fixed period, then the rate adjusts within caps.',
        },
      },
      { pause: 'Any questions on the loan families? A client will ask you to compare them, so be ready.' },
    ],
    recap: [
      'Conventional loans have no government backing; a conforming loan is within the yearly limit, and a loan above it is jumbo.',
      'FHA allows 3.5% down with a 580 score but charges an upfront and an annual MIP.',
      'VA loans for eligible veterans usually need no down payment or monthly mortgage insurance, only a funding fee.',
      'An ARM is fixed for a set period, then moves to index plus margin, held in check by caps.',
    ],
    words: [
      { term: 'conforming loan', means: "a conventional loan within Fannie Mae and Freddie Mac's guidelines and the yearly loan limit" },
      { term: 'jumbo loan', means: 'a loan larger than the conforming loan limit' },
      { term: 'FHA loan', means: 'a loan insured by the Federal Housing Administration' },
      { term: 'MIP', means: 'the mortgage insurance premium charged on FHA loans' },
      { term: 'VA loan', means: 'a loan partly guaranteed by the Department of Veterans Affairs for eligible borrowers' },
      { term: 'ARM', means: 'an adjustable-rate mortgage whose rate changes after a fixed period' },
      { term: 'index and margin', means: "an ARM's new rate is a market index plus the lender's fixed margin" },
      { term: 'rate cap', means: 'a limit on how much an ARM rate can rise at one adjustment or over the loan' },
    ],
    homework: {
      deed: 'Compare three loan types for one imaginary buyer on paper',
      how: 'Invent a buyer: income, savings, credit score, how long they will stay. Use a lender\'s or a government website to find the current rules and sample rates for a conventional, an FHA and a VA or ARM loan. Make a small table of down payment, mortgage insurance and the payment. Write which you would recommend and why.',
      link: 'https://www.consumerfinance.gov/owning-a-home/',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 're201-4',
    title: 'Points, APR and reading the Closing Disclosure',
    minutes: 13,
    goals: [
      'Work out the break-even point on discount points',
      'Say what APR measures and when it helps',
      'Read the main lines of a Loan Estimate and a Closing Disclosure',
    ],
    steps: [
      {
        say: 'You can find a great rate and still get a bad deal, because the rate is not the whole price. Today: the other costs, and the form that shows them.',
        board: {
          title: 'Points, APR and Closing Papers',
          lines: [
            'Points: paying now for a lower rate',
            'APR: the true yearly cost',
            'The Loan Estimate and Closing Disclosure',
            'Reading page 2 line by line',
          ],
        },
      },
      { say: 'Closing costs are everything a buyer pays besides the down payment. A common rule of thumb is two to five percent of the price. It varies a lot.' },
      {
        say: 'A point is one percent of the loan. Discount points are prepaid interest: you pay now and get a lower rate for the life of the loan.',
        board: {
          title: 'Discount points',
          lines: [
            '1 point = 1% of the loan amount',
            '$300,000 loan: 1 point = $3,000',
            'Rate drops, say, from 6.5% to 6.25%',
            'Payment: $1,896.20 → $1,847.15, saving $49.05 a month',
            'Break-even = cost ÷ monthly saving = 3,000 ÷ 49.05 ≈ 61 months',
          ],
        },
      },
      { say: 'Points pay off only if you keep the loan past break-even. Sell or refinance sooner and you lost money.' },
      { say: 'That is the question to ask every buyer: how long will you stay?' },
      {
        solve: {
          title: 'Break-even on a point',
          prompt: 'On a $400,000 loan, one point costs $4,000 and lowers the rate from 6.75% to 6.5%. That cuts the payment from $2,594.39 to $2,528.27. After how many months does the point pay for itself?',
          answer: 60.5,
          tolerance: 1,
          unit: 'months',
          hints: [
            'The monthly saving is the old payment minus the new one: 2,594.39 − 2,528.27.',
            'The saving is $66.12. Divide the $4,000 cost by it.',
          ],
          solution: 'Saving = 2,594.39 − 2,528.27 = $66.12 a month. Break-even = 4,000 ÷ 66.12 ≈ 60.5 months, about 5 years. Stay longer and it pays off.',
          after: 'About five years. Before you buy points, ask how long the buyer will really stay.',
        },
      },
      {
        check: {
          ask: 'A buyer expects to move in two years. A $4,000 point would save her about $66 a month, so break-even is five years. What should she do?',
          replies: [
            'Wait for rates to fall',
            'Buy as many points as she can',
            'Buy them anyway to lower the rate',
            'Skip the points, because she would sell before they pay off',
          ],
          right: 3,
          why: 'A point pays back only past break-even. At two years she would have paid $4,000 to save only about $1,600. She should skip the points.',
        },
      },
      {
        say: 'APR, the annual percentage rate, rolls the interest rate and certain lender fees into one yearly figure. It is always at least the note rate.',
        board: {
          title: 'APR',
          lines: [
            'APR = yearly cost of the loan including some fees',
            'Included: interest, points, origination fees, mortgage insurance',
            'Not included: appraisal, title, most third-party fees',
            'Compare APRs on similar loans (same term and type)',
          ],
        },
      },
      { say: 'A loan with a lower rate and heavy fees can have a higher APR than one with a higher rate and no fees.' },
      { say: 'APR lets you see that. It is not perfect for comparing a fixed loan to an ARM.' },
      { say: 'Two federal forms protect the buyer. The Loan Estimate arrives within three business days of applying.' },
      { say: 'It is the same form at every lender, so you can shop.' },
      {
        say: 'The Closing Disclosure is the final bill. In the U.S., buyers on most home loans get it three business days before closing. See page 2.',
        board: {
          title: 'Closing cost details',
          lines: [
            'A Origination charges   B Services you cannot shop for',
            'C Services you can shop for   D = A + B + C (loan costs)',
            'E Taxes and fees   F Prepaids   G Initial escrow   H Other',
            'I = E + F + G + H (other costs)',
            'J Total closing costs = D + I',
          ],
        },
      },
      { say: 'Prepaids are things like the first year of homeowners insurance and interest from closing to the month\'s end.' },
      { say: 'Initial escrow is the cushion for taxes and insurance.' },
      { say: 'Gloria has a Closing Disclosure for Dev\'s friend. Let\'s read it together at the closing table.' },
      {
        lab: {
          title: 'Reading a Closing Disclosure',
          at: 1,
          intro: 'This is pages 2 and 3 of a realistic Closing Disclosure. We will add up the sections the way a buyer should before signing.',
          steps: [
            {
              do: 'Read sections A through C',
              see: 'A. Origination charges: $3,980. B. Services you cannot shop for: $1,150 (appraisal, credit report). C. Services you can shop for: $2,300 (title services).',
            },
            {
              do: 'Add them up for section D',
              ask: 'What is D, total loan costs?',
              replies: ['$3,980', '$6,280', '$7,430'],
              right: 2,
              why: 'D is A + B + C: $3,980 + $1,150 + $2,300 = $7,430.',
            },
            {
              do: 'Read sections E through H',
              see: 'E. Taxes and government fees: $1,280. F. Prepaids: $2,640. G. Initial escrow payment: $2,100. H. Other: $1,250. Section I adds E through H.',
            },
            {
              do: 'Find J, total closing costs',
              ask: 'Section I is $7,270 and D is $7,430. What is J?',
              replies: ['$7,430', '$14,700', '$7,270'],
              right: 1,
              why: 'J is D + I: $7,430 + $7,270 = $14,700. The first number alone leaves out the prepaids, taxes and escrow.',
            },
            {
              do: 'Work out the cash to close',
              ask: 'Price $320,000, loan $288,000, $5,000 deposit paid, $3,000 seller credit. Cash to close?',
              replies: ['$38,700', '$46,700', '$14,700'],
              right: 0,
              why: 'Down payment $32,000 + closing costs $14,700 − deposit $5,000 − credit $3,000 = $38,700. (A real form has other small adjustments.)',
            },
          ],
          record: 'In your own words: what would you check on page 1 and page 2 before signing?',
          after: 'Compare it to the Loan Estimate, line by line. If something grew, ask why before you sign.',
        },
      },
      { say: 'Some numbers cannot grow after the Loan Estimate, like the lender\'s own origination charges.' },
      { say: 'Others may grow only a little. A buyer should compare the two forms.' },
      { say: 'A big change restarts the three-day wait: the APR rising more than one eighth of a point, a new loan product, or a new prepayment penalty.' },
      {
        check: {
          ask: 'Two days before closing, the lender adds a prepayment penalty to the loan. What happens?',
          replies: [
            'A new Closing Disclosure is needed and a new three-day wait begins',
            'Nothing; the buyer can sign anyway',
            'The loan is cancelled',
            'The seller must pay the penalty',
          ],
          right: 0,
          why: 'Adding a prepayment penalty is one of the changes that requires a corrected Closing Disclosure and a new three-business-day wait before closing.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words what APR tells a buyer that the interest rate does not.',
          look: ['fees', 'points', 'yearly', 'cost', 'compare'],
          model: 'The interest rate is only the price of the money. APR includes certain fees such as points and mortgage insurance, spread into a yearly rate, so it shows a more complete cost and helps compare similar loans.',
        },
      },
      { pause: 'Any questions? Read your own Closing Disclosure someday and you will remember this room.' },
    ],
    recap: [
      'A point is 1% of the loan. Break-even is the cost of points divided by the monthly payment saved.',
      'APR folds interest and certain fees into one yearly figure. Use it to compare similar loans.',
      'The Loan Estimate comes within three business days of the application, the Closing Disclosure at least three before closing.',
      'On page 2, D is loan costs (A+B+C), I is other costs (E to H), and J is the total closing costs (D+I).',
    ],
    words: [
      { term: 'point', means: 'a fee equal to 1% of the loan amount' },
      { term: 'discount points', means: 'points paid at closing to buy a lower interest rate' },
      { term: 'break-even', means: 'the time it takes for savings to repay what you paid up front' },
      { term: 'APR', means: 'annual percentage rate: interest plus certain fees as a yearly rate' },
      { term: 'Loan Estimate', means: 'the standard form given within three business days of applying' },
      { term: 'Closing Disclosure', means: 'the final form of loan terms and costs, given at least three business days before closing' },
      { term: 'prepaids', means: 'costs paid ahead at closing, like homeowners insurance and prepaid interest' },
    ],
    homework: {
      deed: 'Find a sample Loan Estimate or Closing Disclosure and read page 2',
      how: 'Search the web for the CFPB\'s sample Loan Estimate or Closing Disclosure. Find sections A through J on page 2 and add them up yourself. Then write one question you would ask a lender about it, and compute the break-even on any points shown.',
      link: 'https://www.consumerfinance.gov/owning-a-home/',
    },
  },
];

export const EXAM = [
  {
    ask: 'A borrower has a $200,000 loan at 6% a year. How much of the first payment is interest?',
    replies: ['$12,000', '$1,000', '$100', '$10,000'],
    right: 1,
    why: 'The monthly rate is 6% ÷ 12 = 0.5%. 0.5% of $200,000 is $1,000. Using the yearly rate gives $12,000.',
  },
  {
    ask: 'Why does a 30-year loan build equity slowly in the first years?',
    replies: [
      'The payment is only interest for the first years',
      'The lender takes some payments for fees',
      'Principal is not paid until year 10',
      'Most of each early payment is interest, because the balance is high',
    ],
    right: 3,
    why: 'Interest is charged on the balance. When the balance is high, interest takes most of the level payment, and only the remainder reduces principal.',
  },
  {
    ask: 'Compared with a 30-year loan at the same rate, a 15-year loan has:',
    replies: [
      'A lower payment and less total interest',
      'A higher payment and more total interest',
      'A higher payment and much less total interest',
      'The same payment and less interest',
    ],
    right: 2,
    why: 'Paying off in half the time requires a bigger payment, but interest accrues on a shrinking balance for far fewer years.',
  },
  {
    ask: 'A buyer agrees to pay $500,000, the appraisal is $480,000, and she borrows $400,000. What is the LTV?',
    replies: ['83.3%', '80.0%', '96.0%', '75.0%'],
    right: 0,
    why: 'The lender uses the lower value, $480,000. 400,000 ÷ 480,000 = 0.833, or 83.3%. Using the price would give 80%.',
  },
  {
    ask: 'A buyer earns $8,000 a month before taxes and has $2,400 in monthly debts, housing included. What is her back-end DTI?',
    replies: ['20%', '33%', '24%', '30%'],
    right: 3,
    why: '$2,400 ÷ $8,000 = 0.30, or 30%. Back-end DTI includes every monthly debt, including the new housing payment.',
  },
  {
    ask: 'Which pair of rules describes the "28/36" guideline?',
    replies: [
      'Housing at most 28% of gross income; all debts at most 36%',
      'Housing at most 36%; all debts at most 28%',
      'Down payment 28% and closing costs 36%',
      'Loan terms of 28 or 36 years',
    ],
    right: 0,
    why: 'The 28/36 guideline caps the front-end ratio at 28% and the back-end ratio at 36% of gross monthly income. Both must hold.',
  },
  {
    ask: 'A buyer with a 600 credit score and 3.5% saved wants a first home. Which loan is most likely to work?',
    replies: ['A jumbo loan', 'A conventional loan with 20% down', 'An FHA loan', 'An interest-only loan'],
    right: 2,
    why: 'FHA allows 3.5% down with a 580 score or higher. A jumbo loan needs stronger credit and more cash.',
  },
  {
    ask: 'A buyer puts 3.5% down on a $200,000 FHA purchase. What is the upfront MIP at 1.75% of the base loan?',
    replies: ['$3,500', '$3,377.50', '$7,000', '$6,755'],
    right: 1,
    why: 'Down payment: $7,000. Base loan: $193,000. 1.75% × $193,000 = $3,377.50. Using the price gives $3,500.',
  },
  {
    ask: 'A 5/1 ARM starts at 4.5% with 2/2/5 caps. At the first adjustment the fully indexed rate is 8.0%. What rate applies?',
    replies: ['6.5%', '8.0%', '9.5%', '4.5%'],
    right: 0,
    why: 'The first-adjustment cap allows only 2 points over the start, 4.5% + 2 = 6.5%. The fully indexed 8.0% is more than the cap allows.',
  },
  {
    ask: 'Section J of the Closing Disclosure, total closing costs, equals which sum?',
    replies: ['A + B + C', 'E + F + G', 'D + I', 'The down payment plus the loan'],
    right: 2,
    why: 'D is total loan costs (A+B+C) and I is total other costs (E through H). J is D + I.',
  },
];
