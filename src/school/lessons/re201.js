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
            'The loan is canceled',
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
  // ───────────────────────── 5 ─────────────────────────
  {
    id: 're201-5',
    title: 'Practice: balances, extra payments and rate changes',
    minutes: 13,
    goals: [
      'Split any month’s payment into interest and principal by hand',
      'Say what extra principal payments and a quarter point of rate really do',
      'Check a payment or balance against a second source before trusting it',
    ],
    steps: [
      {
        say: "Welcome to Practice. In unit one you learned how a mortgage works. Now you will use it on loans that look like real ones, until it is automatic.",
        board: {
          title: 'Practice: Payments and Balances',
          lines: [
            'Split a payment: interest, then principal',
            'The balance after five years',
            'Extra payments and what they buy',
            'Catching your own mistakes',
          ],
        },
      },
      { say: "Today's loan: $225,000 at 6.25% for 30 years. That is a typical size for a first home in many parts of the country." },
      {
        say: 'First the payment. Use the shortcut from unit one. At 6.25% for 30 years, the payment is about $6.157 a month for every $1,000 borrowed.',
        board: {
          title: 'The loan on the table',
          lines: [
            'Loan $225,000, 6.25% a year, 30 years',
            '$225,000 ÷ $1,000 = 225',
            '225 × $6.157 = about $1,385 (calculator: $1,385.36)',
            'Monthly rate = 6.25% ÷ 12 = 0.5208%',
          ],
        },
      },
      { say: 'Now split month 1. Interest is the whole balance times the monthly rate. Do this one yourself.' },
      {
        solve: {
          title: 'Month 1 interest',
          prompt: 'A $225,000 loan at 6.25% a year, 30 years. How much of the first payment is interest? Give dollars and cents.',
          answer: 1171.88,
          tolerance: 0.5,
          unit: 'dollars',
          hints: [
            'Interest = balance × annual rate ÷ 12. The balance in month 1 is the full $225,000.',
            '$225,000 × 0.0625 = $14,062.50 a year. Divide by 12.',
          ],
          solution: '$225,000 × 0.0625 = $14,062.50 a year. ÷ 12 = $1,171.88. Principal paid in month 1 = 1,385.36 − 1,171.88 = $213.48.',
          after: 'So the first payment cuts the balance by only $213.48. The new balance is $224,786.52.',
        },
      },
      {
        say: 'Here is what the schedule says after five years. The numbers are from a standard amortization calculator, and you can check them the same way.',
        board: {
          title: 'After 60 payments',
          lines: [
            'You have paid 60 × $1,385.36 = $83,122',
            'Balance left: about $210,009',
            'Principal gone: only about $14,991',
            'So about $68,100 of what you paid was interest',
          ],
        },
      },
      {
        check: {
          ask: 'An owner sells after five years at exactly the price she paid. Roughly how much of her $225,000 loan does she still owe?',
          replies: ['About $210,000', 'About $142,000', 'About $175,000', 'About $225,000, nothing has been paid'],
          right: 0,
          why: 'Early payments are mostly interest, so only about $15,000 of principal is gone after five years. Selling costs come on top, so some sellers get no cash at all.',
        },
      },
      { say: 'Now extra payments. Money sent beyond the payment can go straight to principal. That cuts the balance, so every later month charges less interest.' },
      { say: 'Two cautions. Tell the servicer to apply extra money to principal only. And check your note for a prepayment penalty, which is rare today.' },
      { say: "Let's see what $200 a month extra does. Come to the demonstration table and walk it through." },
      {
        lab: {
          title: 'What $200 extra a month does',
          at: 0,
          intro: 'Same loan: $225,000 at 6.25%, 30 years. I will set up the schedule twice, once as written and once with $200 extra every month.',
          steps: [
            {
              do: 'Set the loan as written',
              see: 'The payment is $1,385.36 for 360 months. Total interest over the full term is about $273,700, more than the house loan itself.',
            },
            {
              do: 'Add $200 to every payment',
              see: 'The payment you send is now $1,585.36. The first month still charges $1,171.88 of interest, so $413.48 goes to principal instead of $213.48.',
            },
            {
              do: 'Read the new payoff date',
              ask: 'About how long does the loan last with the extra $200?',
              replies: ['About 30 years, extra money cannot change the term', 'About 21 years and 7 months', 'About 10 years'],
              right: 1,
              why: 'The loan is paid off after 259 payments, about 21 years and 7 months. The extra money keeps shrinking the balance, and a smaller balance charges less interest.',
            },
            {
              do: 'Count the interest saved',
              ask: 'The total interest falls to about $185,100. How much is saved?',
              replies: ['About $88,600', 'About $12,000', 'About $200'],
              right: 0,
              why: '$273,700 − $185,100 is about $88,600. The extra payments total about $51,800 over the 259 months. So the extra money more than pays for itself in interest saved.',
            },
            {
              do: 'Ask what the extra money could do elsewhere',
              see: 'An owner with a high-interest card should pay that off first. Paying a 6.25% loan early is a safe, certain return, but it is not the only good use of money. This is a choice, not a rule.',
            },
          ],
          record: 'In your own words: why does an extra payment early in the loan save so much more than one late in the loan?',
          after: 'Extra principal early is the most powerful, and the one you can control. Now let’s talk about mistakes.',
        },
      },
      {
        say: 'Here are the mistakes I see most. Copy them down. Almost every wrong answer in this class comes from one of them.',
        board: {
          title: 'Common slips',
          lines: [
            'Using the yearly rate for one month (÷ 12 forgotten)',
            'Taking interest on the original loan, not the balance',
            'Comparing a 15-year and a 30-year payment as if equal',
            'Counting P&I as the whole housing cost',
            'Rounding the rate early (6.25% is not 6%)',
          ],
        },
      },
      { say: 'Rates matter more than people feel. A quarter point sounds tiny. Try it on a larger loan.' },
      {
        solve: {
          title: 'A quarter point on $400,000',
          prompt: 'A buyer borrows $400,000 for 30 years. At 6.25% the payment is $6.157 per $1,000; at 6.5% it is $6.321 per $1,000. How much more is the monthly payment at 6.5%?',
          answer: 65.6,
          tolerance: 1,
          unit: 'dollars a month',
          hints: [
            '$400,000 is 400 thousands. Find each payment: 400 × the rate for that percent.',
            '400 × 6.321 = $2,528.40 and 400 × 6.157 = $2,462.80. Subtract.',
          ],
          solution: '400 × $6.321 = $2,528.40. 400 × $6.157 = $2,462.80. The difference is $65.60 a month, or about $788 a year, and about $23,600 over 30 years if the loan runs full term.',
          after: 'Sixty-five dollars a month for a quarter point. That is why people shop lenders.',
        },
      },
      {
        say: 'How do you check your own work? Before you trust any payment or balance, run four quick tests. Write them down.',
        board: {
          title: 'Check your own work',
          lines: [
            '1. Month 1 interest = loan × rate ÷ 12. Does it match?',
            '2. Payment minus interest = principal. Is it positive?',
            '3. Does a calculator or second source agree?',
            '4. Is the total paid over the term about right?',
            'If two sources differ, find out why before going on.',
          ],
        },
      },
      { say: 'A lender’s estimate and your math can differ by a few dollars. A difference of a hundred dollars means something is wrong, so stop and find it.' },
      {
        check: {
          ask: 'Your hand math says the payment on a loan is $1,385. A calculator says $1,520. What do you do first?',
          replies: [
            'Use the higher one, to be safe',
            'Use the lower one, it is your own work',
            'Look for which input differs: loan, rate, term, or taxes and insurance added',
            'Average the two',
          ],
          right: 2,
          why: 'A gap that big has a cause. Often the calculator added taxes and insurance, or a different rate or term was typed in. Find the cause before using either number.',
        },
      },
      {
        note: {
          prompt: 'In your own words: write the checks you will run on any payment or balance before you trust it.',
          example: 'Month 1 interest equals loan times rate over 12. Payment minus interest is the principal. A second source gives about the same payment.',
        },
      },
      { pause: 'Any questions? If the lab surprised you, ask. Nearly everyone is surprised by how much extra principal saves.' },
    ],
    recap: [
      'Month 1 interest is the balance times the annual rate divided by 12. The rest of the payment is principal.',
      'After five years of a 30-year loan only a small share of principal is gone. Selling early pays little of it back.',
      'Extra principal early saves a lot of interest. Tell the servicer to apply it to principal and check for a prepayment penalty.',
      'A quarter point of rate is real money. Check any number against a second source before trusting it.',
    ],
    words: [
      { term: 'servicer', means: 'the company that collects your payments and manages the loan' },
      { term: 'prepayment penalty', means: 'a fee some loans charge for paying off early' },
      { term: 'payoff', means: 'the amount needed to pay a loan off completely on a given day' },
      { term: 'extra principal', means: 'money paid beyond the required payment and applied to the balance' },
      { term: 'sanity check', means: 'a quick test that shows whether an answer is in the right range' },
    ],
    homework: {
      deed: 'Test what extra principal does on a loan you choose',
      how: '1) Pick a loan: $200,000 at a rate you saw in the news, 30 years. 2) Use any online mortgage calculator with an extra-payment box. 3) Write down the payoff time and total interest with $0 extra, $100 extra and $300 extra. 4) Check month 1 interest by hand: loan × rate ÷ 12. 5) Save the three results as a small table.',
      link: 'https://www.consumerfinance.gov/owning-a-home/',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 're201-6',
    title: 'Practice: how much house, and what trips up a loan',
    minutes: 13,
    goals: [
      'Work backward from income and debts to a top monthly payment, loan and price',
      'Say how one debt payment changes how much a buyer can borrow',
      'Name the usual things that trip up an application and how to prepare for them',
    ],
    steps: [
      {
        say: 'In unit one you used LTV and DTI to test a house. Today you reverse it: start from the buyer, and find the house that fits.',
        board: {
          title: 'How Much House?',
          lines: [
            'From income to a top housing payment',
            'From payment to loan to price',
            'What each debt costs in loan size',
            'What trips up an application',
          ],
        },
      },
      { say: 'Meet Maya. She earns $96,000 a year before taxes. Her debts are a car loan of $420, a student loan of $310 and a card minimum of $90.' },
      {
        say: 'Work in this order. Gross monthly income first, then both ratio limits, then take her other debts out of the second one.',
        board: {
          title: "Maya's top payment",
          lines: [
            'Gross monthly income: $96,000 ÷ 12 = $8,000',
            'Front-end 28%: $8,000 × 0.28 = $2,240',
            'Back-end 36%: $8,000 × 0.36 = $2,880',
            'Other debts: 420 + 310 + 90 = $820',
            '$2,880 − $820 = $2,060 is the lower limit, so it rules',
          ],
        },
      },
      { say: 'Her top housing payment is $2,060. But that is PITI, not just P&I. Taxes and insurance come out first.' },
      {
        solve: {
          title: 'The loan Maya can carry',
          prompt: 'Maya’s top PITI is $2,060. Property tax is $4,200 a year and insurance is $1,440 a year. At 6.5% for 30 years, the payment is $6.321 per $1,000. What is the largest loan her P&I budget supports?',
          answer: 251540,
          tolerance: 600,
          unit: 'dollars',
          hints: [
            'Taxes and insurance per month: (4,200 + 1,440) ÷ 12 = $470. Subtract that from $2,060.',
            'P&I room is $1,590. Divide by 6.321 and multiply by 1,000.',
          ],
          solution: '($4,200 + $1,440) ÷ 12 = $470 a month. $2,060 − $470 = $1,590 for P&I. $1,590 ÷ $6.321 per $1,000 = 251.5 thousand, about $251,540.',
          after: 'A little over $251,000. And the house costs more than the loan, which is the next step.',
        },
      },
      {
        say: 'The loan is not the price. If Maya puts 10% down, the loan is 90% of the price, so divide the loan by 0.90 to get the price.',
        board: {
          title: 'From loan to price',
          lines: [
            'Down payment 10% → loan = 90% of the price',
            'Price = loan ÷ 0.90',
            'Down payment 5% → price = loan ÷ 0.95',
            'Closing costs are extra cash on top',
          ],
        },
      },
      { say: 'Her down payment is cash she must have saved, and so are closing costs. The ratios only tell you about monthly money, not savings.' },
      {
        solve: {
          title: 'From loan to price',
          prompt: 'Maya’s largest loan is about $251,540 and she plans 10% down. What is the highest purchase price, rounded to the nearest $100?',
          answer: 279500,
          tolerance: 600,
          unit: 'dollars',
          hints: [
            'A 10% down payment means the loan is 90% of the price: loan = 0.90 × price.',
            'Price = loan ÷ 0.90 = 251,540 ÷ 0.9.',
          ],
          solution: 'Price = $251,540 ÷ 0.90 = $279,489, about $279,500. The down payment is about $27,950, plus closing costs on top.',
          after: 'About $279,500. Remember that is a ceiling, not a target.',
        },
      },
      {
        check: {
          ask: 'Maya pays off her $90-a-month card before applying. Her back-end limit is the one that rules. What does that change do?',
          replies: [
            'Nothing, since the front-end limit is what counts',
            'It raises her top housing payment by $90',
            'It lowers her top housing payment by $90',
            'It raises her income by $90',
          ],
          right: 1,
          why: 'Her back-end limit is the one that rules, so every dollar of other debt she removes becomes a dollar of room for housing, up to the front-end limit.',
        },
      },
      {
        say: 'Here is a rule of thumb that makes it concrete. At 6.5%, each $1 of monthly payment supports about $158 of loan.',
        board: {
          title: 'Debt costs loan size',
          lines: [
            'At 6.5% for 30 years: $6.321 a month per $1,000',
            '$1 a month supports about $158 of loan',
            '$100 a month of debt = about $15,800 of loan',
            'So $400 of car payment ≈ $63,000 of house',
          ],
        },
      },
      {
        solve: {
          title: 'What a car payment costs',
          prompt: 'At 6.5% for 30 years ($6.321 per $1,000), how much more loan does a buyer qualify for by paying off a $150-a-month car loan before applying? Assume the back-end ratio rules.',
          answer: 23730,
          tolerance: 300,
          unit: 'dollars',
          hints: [
            'The $150 a month becomes extra room in the P&I budget.',
            '$150 ÷ $6.321 per $1,000 = 23.7 thousand.',
          ],
          solution: '$150 ÷ 6.321 = 23.73, so about $23,730 of extra loan. A small debt costs a big chunk of house.',
          after: 'So debts matter more than they seem. Many lenders say: pay off small, high-payment debts before you apply.',
        },
      },
      { say: 'Now the listings. Come to the wall of listings. Maya marked three houses. Test each against her $2,060 limit, with taxes, insurance and HOA.' },
      {
        lab: {
          title: "Testing Maya's three listings",
          at: 2,
          intro: 'Maya will put 10% down at 6.5%. Her top PITI is $2,060 a month. For each listing, add P&I, taxes and insurance, and any HOA.',
          steps: [
            {
              do: 'Test listing A: $265,000 house, no HOA',
              see: 'Loan $238,500. P&I is about $1,507. Taxes and insurance run about $470. Total about $1,977, under her $2,060.',
            },
            {
              do: 'Test listing B: $255,000 condo, $240 HOA',
              ask: 'The condo loan is $229,500: P&I about $1,451, taxes and insurance about $400, HOA $240. Does it fit?',
              replies: ['Yes, the price is the lowest', 'No, the total is about $2,091, over her limit', 'Yes, HOA dues are not counted'],
              right: 1,
              why: 'Lenders count HOA dues in the housing payment. $1,451 + $400 + $240 is about $2,091, so the cheapest listing is over her limit.',
            },
            {
              do: 'Test listing C: $289,000 house, no HOA',
              ask: 'Loan $260,100: P&I about $1,644 plus $470 in taxes and insurance is about $2,114. Does it fit?',
              replies: ['Yes, it is close enough', 'No, it is over by about $54', 'Yes, if she skips insurance'],
              right: 1,
              why: 'It is over her $2,060 limit. A lender could still approve with strong factors, but then Maya is stretched, which is her choice and not a rule.',
            },
            {
              do: 'Pick the best fit',
              see: 'Listing A fits with about $80 to spare. The condo, with the lowest price, costs the most per month. Price alone never answers the question; payment does.',
            },
          ],
          record: 'In your own words: why can the cheapest listing cost the most each month?',
          after: 'Always compare total monthly cost, not price. Dues and taxes change the picture.',
        },
      },
      {
        say: 'Even a qualified buyer can be tripped up on the way to closing. Here are the usual causes. Many of them are easy to fix if you know early.',
        board: {
          title: 'What trips up a loan',
          lines: [
            'Big unexplained deposits: lenders ask where it came from',
            'A new car or card before closing',
            'A job change, or hours or income that dropped',
            'A down payment gift with no gift letter',
            'A low appraisal',
          ],
        },
      },
      { say: 'Self-employed buyers face one more. Lenders usually average income over two years of tax returns, so a bad recent year counts against them.' },
      { say: 'Most of these are fixed by planning. Keep your paperwork tidy, keep your bank records clear, and tell your lender before you do anything big.' },
      { say: 'A good loan officer will often give a buyer a to-do list months ahead. You can do the same for your own clients one day.' },
      {
        check: {
          ask: 'A buyer’s parent wants to give her $15,000 toward the down payment. What should she do before the money moves?',
          replies: [
            'Ask the lender what it needs, usually a signed gift letter and a paper trail',
            'Put cash in her account in small amounts so it is not noticed',
            'Say nothing, since gifts are never asked about',
            'Wait until after closing',
          ],
          right: 0,
          why: 'Lenders must know where down payment money comes from. A gift letter says it is a gift, not a loan, and bank records show the transfer. Hiding it can sink a loan.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words how you would find a buyer’s top price, starting from salary and debts.',
          look: ['gross', 'debts', 'payment', 'taxes', 'loan'],
          model: 'Start with gross monthly income. Apply the front-end and back-end limits and take the lower housing amount after other debts. Subtract taxes and insurance for P&I, turn that into a loan with the rate, then divide by the share financed to get a price.',
        },
      },
      { pause: 'Any questions? This is the exact work a loan officer does first. When it makes sense, tell me, and we go on.' },
    ],
    recap: [
      'Start with gross monthly income. Apply both ratio limits. After other debts, the lower housing payment rules.',
      'Subtract taxes and insurance to get P&I, turn it into a loan with the rate, then divide by the share financed for the price.',
      'Small monthly debts cost a lot of loan: about $158 of loan for each $1 a month at 6.5%.',
      'Dues, gifts, new credit, job changes and appraisals are the usual trouble spots. Prepare for them early.',
    ],
    words: [
      { term: 'HOA dues', means: 'regular fees to a homeowners association, counted in the housing payment' },
      { term: 'gift letter', means: 'a signed note saying money for the down payment is a gift, not a loan' },
      { term: 'ceiling', means: 'the highest price or payment a buyer can carry' },
      { term: 'compensating factor', means: 'a strength, like savings or a long job, that can offset a high ratio' },
    ],
    homework: {
      deed: 'Find your own top payment from your income and debts',
      how: '1) Write your gross monthly income, the figure before taxes. If you have no job yet, use a made-up one. 2) List every monthly debt payment. 3) Work out 28% and 36% of your income and the lower housing amount after debts. 4) Subtract $400 for taxes and insurance and turn the rest into a loan with the 6.5% factor, $6.32 of payment per $1,000 borrowed. 5) Save the page.',
      link: 'https://www.consumerfinance.gov/owning-a-home/',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 're201-7',
    title: 'Practice: fitting the loan to the buyer',
    minutes: 13,
    goals: [
      'Work out the cost of FHA mortgage insurance and the VA funding fee',
      'Compare what two loans cost each month and in cash up front',
      'Measure payment shock on an adjustable-rate loan',
    ],
    steps: [
      {
        say: 'Last time you found how much a buyer can borrow. Now you match the buyer to a loan, with numbers instead of slogans.',
        board: {
          title: 'Fitting the Loan',
          lines: [
            'FHA: the premium, upfront and yearly',
            'VA: the funding fee',
            'Two loans side by side',
            'Adjustable-rate payment shock',
          ],
        },
      },
      { say: 'Lenders sell loans on the monthly payment. Your job is to see the cash needed today and the cost over the years. Start with FHA.' },
      { say: 'One honest note: the rates and fees I quote are the ones in force as I teach. They change, so always check HUD, VA and your lender for today’s.' },
      {
        say: 'FHA insurance has two parts: an upfront premium, usually added to the loan, and a yearly premium paid monthly. Rates change, so check HUD.',
        board: {
          title: 'FHA, $250,000 home, 3.5% down',
          lines: [
            'Down payment: $250,000 × 0.035 = $8,750',
            'Base loan: $241,250',
            'Upfront MIP at 1.75%: $4,221.88',
            'Loan with MIP added: $245,471.88',
            'Yearly MIP (assume 0.55%): about $110.57 a month',
          ],
        },
      },
      { say: 'Notice the buyer owes more than the base loan. The upfront premium is financed, so interest is charged on it too.' },
      { say: 'Also notice what the yearly premium is figured on: the base loan, not the loan with the upfront premium added. Small detail, real money.' },
      {
        solve: {
          title: 'FHA yearly premium',
          prompt: 'On the $250,000 home, the base loan is $241,250. Assume the yearly MIP is 0.55% of the base loan, paid monthly. What is the monthly MIP?',
          answer: 110.57,
          tolerance: 0.5,
          unit: 'dollars a month',
          hints: [
            'Yearly MIP = 0.55% of $241,250.',
            '$241,250 × 0.0055 = $1,326.88 a year. Divide by 12.',
          ],
          solution: '$241,250 × 0.0055 = $1,326.88 a year. ÷ 12 = $110.57 a month. Add it to P&I, taxes and insurance for the full payment.',
          after: 'About $110 a month. That is the price of the low down payment.',
        },
      },
      {
        say: 'Now VA. Eligible veterans can often buy with nothing down and pay no monthly mortgage insurance. They pay a one-time funding fee.',
        board: {
          title: 'VA funding fee',
          lines: [
            'One-time fee, a percent of the loan',
            'Lower with a bigger down payment',
            'Higher for a second or later use',
            'Some veterans are exempt, such as many with a disability rating',
            'Check VA’s current table',
          ],
        },
      },
      { say: 'The fee can usually be rolled into the loan, like FHA’s upfront premium. That is convenient, but it is borrowed money and it earns interest.' },
      {
        solve: {
          title: 'VA funding fee',
          prompt: 'A veteran buying a $300,000 home with no down payment, using the VA loan for the first time, pays a funding fee of 2.15%. How much is the fee?',
          answer: 6450,
          unit: 'dollars',
          hints: [
            'Fee = 2.15% of the loan. With no down payment, the loan is the full $300,000.',
            '$300,000 × 0.0215.',
          ],
          solution: '$300,000 × 0.0215 = $6,450. It can usually be rolled into the loan. A bigger down payment lowers the percent; check VA’s current table.',
          after: 'About $6,450, which is real money. And it is not charged to exempt veterans.',
        },
      },
      {
        check: {
          ask: 'Why can an FHA loan cost more over time than a conventional loan with the same rate?',
          replies: [
            'FHA loans charge a higher interest rate by law',
            'The upfront premium is financed and the yearly premium is paid for many years',
            'FHA needs a larger down payment',
            'FHA loans never have a fixed rate',
          ],
          right: 1,
          why: 'The upfront premium raises the loan, and the yearly premium keeps being paid, often for the life of the loan. That is the price of the 3.5% down payment and flexible credit rules.',
        },
      },
      { say: 'Now compare two real choices side by side. Priya is buying the same $250,000 home. Use these sample rates. They are for practice, not today’s market.' },
      {
        lab: {
          title: 'Priya: FHA or conventional?',
          at: 1,
          intro: 'Priya’s score is 700. FHA: 6.0%, 3.5% down. Conventional: 6.25%, 5% down, with PMI. Compare them at the closing table.',
          steps: [
            {
              do: 'Work out the FHA payment',
              see: 'Loan with MIP: $245,472 at 6.0% gives P&I of about $1,472. Add monthly MIP of about $111 to get roughly $1,582. Cash down: $8,750.',
            },
            {
              do: 'Work out the conventional payment',
              see: 'Loan $237,500 at 6.25% gives P&I of about $1,462. Suppose PMI is 0.8% a year, about $158 a month. Total about $1,621. Cash down: $12,500.',
            },
            {
              do: 'Compare the monthly cost',
              ask: 'Which option has the lower monthly payment?',
              replies: ['Conventional, by about $39', 'FHA, by about $39', 'They are exactly equal'],
              right: 1,
              why: '$1,582 against $1,621, so FHA is about $39 a month lower here, with $3,750 less cash down.',
            },
            {
              do: 'Look past year one',
              ask: 'What can Priya do later that she cannot do easily with FHA?',
              replies: ['Cancel PMI once her balance is low enough', 'Skip insurance', 'Deduct the premium from the price'],
              right: 0,
              why: 'Conventional PMI can be cancelled at 80% of the original value and ends at 78%. FHA yearly premiums often last much longer, so refinancing is the usual way out.',
            },
            {
              do: 'Hear the honest answer',
              see: 'Neither is always cheaper. It depends on score, rate and down payment, and the PMI figure above is a guess. Priya should get real quotes from lenders in writing before she decides.',
            },
          ],
          record: 'In your own words: what would you want to know before choosing between these two loans?',
          after: 'There is no best loan, only the best loan for this buyer. Get real quotes, then compare.',
        },
      },
      {
        say: 'Last, adjustable loans. The danger is payment shock, the jump when the rate resets. Caps of 2/2/5: 2 at first, 2 a year after, 5 in all.',
        board: {
          title: '5/1 ARM payment shock',
          lines: [
            'Loan $300,000, start rate 5.5%, 30 years',
            'Payment at start: about $1,703.37',
            'After 60 payments the balance is about $277,382',
            'First adjustment: rate can rise at most 2, to 7.5%',
            'New payment: 25 years left at 7.5%',
          ],
        },
      },
      {
        solve: {
          title: 'The jump at the first reset',
          prompt: 'The balance is $277,382 with 25 years left. The rate rises from 5.5% to 7.5%, and the new payment is about $2,049.83 against the old $1,703.37. By how much does the monthly payment rise?',
          answer: 346.46,
          tolerance: 1,
          unit: 'dollars a month',
          hints: [
            'Subtract the old payment from the new one.',
            '2,049.83 − 1,703.37.',
          ],
          solution: '$2,049.83 − $1,703.37 = $346.46 a month, a rise of about 20%. If the index were higher, the lifetime cap of 10.5% (5.5 + 5) is the limit.',
          after: 'More than $340 a month in one jump. That is why you test an ARM at its worst case.',
        },
      },
      { say: 'The test for any adjustable loan: can the buyer afford the payment at the cap? If not, the loan is a bet on selling or refinancing in time.' },
      { say: 'Refinancing is not guaranteed. It needs a good credit score, enough equity and rates that cooperate. Never count on it as the plan.' },
      {
        check: {
          ask: 'Which buyer is the best match for a 5/1 ARM?',
          replies: [
            'A family planning to stay thirty years on a tight budget',
            'A buyer expecting a move in three or four years who could afford the cap',
            'A buyer who cannot afford even the starting payment',
            'A buyer who does not read the loan papers',
          ],
          right: 1,
          why: 'The lower start rate pays off if the buyer leaves before the reset. But the buyer must still afford the capped payment in case plans change.',
        },
      },
      {
        note: {
          prompt: 'In your own words: for one buyer you imagine, write which loan type you would look at first and the one number you would check.',
          example: 'A buyer with 3% saved and a 640 score: look at FHA first, and check the total monthly cost with MIP included.',
        },
      },
      { pause: 'Any questions? Loan types are about trade-offs. Ask now if any of them still feels like a slogan.' },
    ],
    recap: [
      'FHA has an upfront premium, usually financed, and a yearly premium paid monthly. Check HUD for the current rates.',
      'VA loans usually need no down payment and no monthly mortgage insurance, but charge a one-time funding fee.',
      'Compare loans by monthly cost and by cash needed, using real written quotes, not slogans.',
      'Test an ARM at its capped payment. Payment shock is the risk, so know the worst case.',
    ],
    words: [
      { term: 'upfront MIP', means: 'the one-time FHA premium, usually added to the loan' },
      { term: 'funding fee', means: 'the one-time fee on a VA loan, lower with more down' },
      { term: 'payment shock', means: 'a big jump in the payment when an adjustable rate resets' },
      { term: 'worst case', means: 'the payment if the rate rises to its cap' },
      { term: 'financed', means: 'added to the loan and repaid with interest' },
    ],
    homework: {
      deed: 'Compare two loan types for an imaginary buyer in writing',
      how: '1) Invent a buyer with a price, a down payment and a credit score. 2) Find two loan types that could fit, using the CFPB site or a lender site for current rules. 3) For each, write the down payment, the monthly cost with insurance and the cash needed. 4) Write two sentences on which you would choose and why. 5) Save the page.',
      link: 'https://www.consumerfinance.gov/owning-a-home/',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 're201-8',
    title: 'Practice: points, cash to close and who owes what',
    minutes: 13,
    goals: [
      'Find the break-even on points and the cash needed at closing',
      'Say which closing costs may not rise, and what a lender must do when one does',
      'Spot an error by comparing a Loan Estimate and a Closing Disclosure',
    ],
    steps: [
      {
        say: 'In unit one you read the closing papers. Now you do the arithmetic on them, because this is where buyers lose money by not checking.',
        board: {
          title: 'Closing: Do the Math',
          lines: [
            'Points and their break-even',
            'Cash to close',
            'Tolerances: what may not rise',
            'Comparing two forms',
          ],
        },
      },
      { say: 'Start with points. A lender offers a $360,000 loan at 6.5%. For one point, 1% of the loan, the rate drops to 6.25%.' },
      {
        say: 'Work it in three moves. The cost of the point, the monthly saving, and the months to earn it back.',
        board: {
          title: 'Break-even on one point',
          lines: [
            'Cost: 1% × $360,000 = $3,600',
            '6.5%: payment $2,275.44 a month',
            '6.25%: payment $2,216.58 a month',
            'Monthly saving: about $58.86',
            'Break-even: $3,600 ÷ $58.86 = about 61 months',
          ],
        },
      },
      {
        solve: {
          title: 'Break-even on a point',
          prompt: 'One point costs $3,600 and cuts the payment by $58.86 a month. How many months until the buyer breaks even? Give months to one decimal.',
          answer: 61.2,
          tolerance: 0.6,
          unit: 'months',
          hints: [
            'Break-even months = cost ÷ monthly saving.',
            '$3,600 ÷ $58.86.',
          ],
          solution: '$3,600 ÷ $58.86 = 61.2 months, about five years and one month. Staying longer than that earns money; leaving sooner loses it.',
          after: 'Sixty-one months. If the buyer might move in three years, skip the point.',
        },
      },
      { say: 'Points also count only if the buyer keeps this loan. A refinance or a sale ends the saving, and the points paid are gone.' },
      {
        check: {
          ask: 'A buyer expects to sell in three years. A point would break even in five. What is the sound choice?',
          replies: [
            'Skip the point',
            'Buy the point, since lower rates always win',
            'Buy two points to be safe',
            'Ask the seller to pay the buyer’s loan',
          ],
          right: 0,
          why: 'After three years the buyer has saved less than the point cost, and then the loan ends. The point is a loss unless the loan is kept past break-even.',
        },
      },
      { say: 'Now cash to close. This is the number buyers worry about most, and it is more than the down payment.' },
      {
        say: 'Cash to close adds the down payment, closing costs and prepaid items. Then it subtracts money already paid and any credits.',
        board: {
          title: 'Cash to close',
          lines: [
            'Down payment',
            '+ Closing costs (lender, title, recording)',
            '+ Prepaid items and escrow deposits',
            '− Earnest money already paid',
            '− Credits from the seller or lender',
          ],
        },
      },
      {
        solve: {
          title: 'Cash due at closing',
          prompt: 'A $300,000 home, 10% down. Closing costs are $9,000 and prepaids and escrow deposits are $3,200. The buyer already paid $6,000 in earnest money and the seller gives a $5,000 credit. How much cash is due at closing?',
          answer: 31200,
          unit: 'dollars',
          hints: [
            'Down payment is $30,000. Add closing costs and prepaids to it.',
            '30,000 + 9,000 + 3,200 = 42,200. Subtract the earnest money and the credit.',
          ],
          solution: '$30,000 + $9,000 + $3,200 = $42,200. Minus the $6,000 earnest money and $5,000 credit: $31,200 due at closing.',
          after: '$31,200. Notice the buyer needs far more than the $30,000 down payment alone.',
        },
      },
      {
        check: {
          ask: 'A buyer’s lender says closing costs will be 3% of a $300,000 price. What is the best way to treat that figure?',
          replies: [
            'As exact, and plan to the dollar',
            'As an estimate to plan around, then check it on the Loan Estimate',
            'As a limit the lender cannot exceed',
            'As the same for every buyer',
          ],
          right: 1,
          why: 'A percent is a rule of thumb. The Loan Estimate gives the real list. Closing costs vary by state, loan and lender, so plan with a range and check the form.',
        },
      },
      { say: 'Cash to close is what Dev worried about. He had $30,000 saved for a $30,000 down payment and almost forgot the rest.' },
      { say: 'Next, tolerances. Federal rules limit how far some costs may rise between the Loan Estimate and the Closing Disclosure. There are three groups.' },
      { say: 'The idea is simple: a lender may not lowball an estimate to win your business and then raise it at the table.' },
      {
        say: 'Know which group a fee falls in. The lender must repay any excess within 60 days after closing.',
        board: {
          title: 'Tolerance groups',
          lines: [
            'Zero: lender’s own fees, transfer taxes. May not rise',
            'Ten percent: recording fees, and services you could shop for',
            '   and used a provider on the lender’s list. All together',
            '   may rise 10% in total',
            'No limit: prepaid interest, insurance, escrow deposits',
          ],
        },
      },
      {
        solve: {
          title: 'The ten percent group',
          prompt: 'On the Loan Estimate, recording fees and services the buyer could shop for added up to $1,200. On the Closing Disclosure the same group adds up to $1,360. How much must the lender refund?',
          answer: 40,
          unit: 'dollars',
          hints: [
            'The group may rise 10% in total: 10% of $1,200 is $120, so the limit is $1,320.',
            'Refund = $1,360 − $1,320.',
          ],
          solution: '10% of $1,200 = $120, so the most allowed is $1,320. The Closing Disclosure shows $1,360, which is $40 over. The lender must refund $40.',
          after: 'Forty dollars. The point is not the money. It is that you know to check.',
        },
      },
      { say: 'Gloria has two forms on the table for one buyer, a Loan Estimate and the Closing Disclosure. Find what does not match.' },
      { say: 'Do it in order: loan terms first, then lender charges, then the other costs, then cash to close at the bottom.' },
      {
        lab: {
          title: 'Spot the error: the estimate and the final',
          at: 1,
          intro: 'Same buyer, same loan. The Loan Estimate was dated three weeks ago. The Closing Disclosure came today. Compare them at the closing table.',
          steps: [
            {
              do: 'Compare the loan terms on page one',
              see: 'Loan $270,000, rate 6.25%, P&I $1,662.46 on both forms. The rate and payment match, which is the first thing to check.',
            },
            {
              do: 'Compare the lender’s own origination charge',
              ask: 'The estimate shows $2,700; the closing form shows $3,150. What does that mean?',
              replies: ['Normal, fees always rise a little', 'A problem: the lender’s own charges may not rise, so ask for a correction', 'Fine, if the buyer signs'],
              right: 1,
              why: 'Origination charges are in the zero-tolerance group. A $450 rise needs a fix from the lender, usually a credit at closing.',
            },
            {
              do: 'Compare the prepaid interest',
              ask: 'Prepaid interest rose from $480 to $620 because the closing date moved. Is that out of tolerance?',
              replies: ['Yes, it must be refunded', 'No, prepaid interest has no limit and changes with the date', 'Yes, but only over $1,000'],
              right: 1,
              why: 'Prepaid interest depends on the day of closing, so it is in the no-limit group. Ask why it changed, but a correction is not owed.',
            },
            {
              do: 'Compare the cash to close',
              see: 'The estimate said $34,100. The final says $34,690. That is $590 more: $140 of prepaid interest, which is allowed, and the $450 origination rise, which the lender must cure.',
            },
          ],
          record: 'In your own words: which line items would you check first on a Closing Disclosure, and why?',
          after: 'Do this every time. Most closings are fine. The few that are not need a person who looked.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words how a buyer decides whether to pay for a discount point.',
          look: ['break-even', 'months', 'stay', 'saving', 'cost'],
          model: 'Divide the cost of the point by the monthly saving to get the months to break even. If the buyer expects to keep the loan longer than that, the point pays off; if they might sell or refinance sooner, it does not.',
        },
      },
      { pause: 'Any questions? This was the arithmetic of closing day. Tell me which part you want to see again.' },
    ],
    recap: [
      'Break-even on a point is its cost divided by the monthly saving. Keep the loan longer than that and it pays.',
      'Cash to close is down payment, closing costs and prepaids, less earnest money and credits. It is more than the down payment.',
      'Zero-tolerance fees may not rise; a ten-percent group may rise 10% in total; prepaids and insurance have no limit.',
      'Compare the Loan Estimate and Closing Disclosure line by line. A lender must refund an excess in a limited group.',
    ],
    words: [
      { term: 'break-even', means: 'the time it takes for a saving to repay what it cost' },
      { term: 'cash to close', means: 'the total money the buyer must bring to closing' },
      { term: 'earnest money', means: 'a deposit paid when an offer is accepted, credited at closing' },
      { term: 'tolerance', means: 'how much a fee may rise between the estimate and the final form' },
      { term: 'cure', means: 'a lender’s fix, such as a refund, when a fee rose more than allowed' },
      { term: 'prepaids', means: 'interest, taxes and insurance paid ahead at closing' },
    ],
    homework: {
      deed: 'Compute break-even and cash to close on a sample loan',
      how: '1) Pick a house price, a 10% down payment and a rate. 2) Using a lender’s rate sheet or the news, find one rate with no points and one rate lower with one point. 3) Work out the monthly payments and the break-even in months. 4) List your own cash to close using 3% of the price for closing costs. 5) Save the page and keep it for your project.',
      link: 'https://www.consumerfinance.gov/owning-a-home/',
    },
  },
  // ───────────────────────── 9 ─────────────────────────
  {
    id: 're201-9',
    title: 'On the job: the pre-approval and the loan application',
    minutes: 13,
    goals: [
      'Say what a pre-approval is and what documents a lender needs for one',
      'Work out a borrower’s monthly income from hourly pay and from bonuses',
      'Write a clear document checklist to a buyer, in the right role',
    ],
    steps: [
      {
        say: 'Welcome to the job. Each lesson from here is one real case from a working week. Today Marcus walks in for a pre-approval.',
        board: {
          title: 'On the Job: The Pre-Approval',
          lines: [
            'Pre-qualified or pre-approved?',
            'The application and the documents',
            'Counting the borrower’s income',
            'Who may say what, and the follow-up',
          ],
        },
      },
      { say: 'Marcus is 31 and works full time at a warehouse. He has never owned a home. He wants to make offers in a month, and he wants to know his number first.' },
      {
        say: 'The first word to get straight. People say pre-qualified and pre-approved as if they were the same. They are not.',
        board: {
          title: 'Two different things',
          lines: [
            'Pre-qualified: a quick estimate from what he tells you',
            '   No documents checked. A rough guess.',
            'Pre-approved: the lender checks documents and credit',
            '   A letter, for a set amount, with conditions',
          ],
        },
      },
      { say: 'A seller’s agent trusts a pre-approval letter far more. That is why Dev in the first lesson went for one before he looked at a house.' },
      {
        say: 'The borrower fills out the Uniform Residential Loan Application, the URLA or Form 1003: jobs, income, debts, assets and the property.',
        board: {
          title: 'The documents (U.S., typical)',
          lines: [
            'Pay stubs for the last 30 days',
            'W-2s for the last two years',
            'Two months of bank statements, every page',
            'Two years of tax returns (more if self-employed)',
            'Photo ID, and permission to pull credit',
          ],
        },
      },
      { say: 'Why every page of the bank statements? Because the lender reads each line. A blank page is a missing page, and a missing page stops the file.' },
      { say: 'Credit is pulled with the borrower’s written permission. It is a hard inquiry, and it can dip the score by a few points.' },
      { say: 'Good news: mortgage inquiries within a short window, often 14 to 45 days depending on the model, count as one for scoring. Shopping is safe.' },
      {
        check: {
          ask: 'Marcus asks if applying to three lenders in two weeks will wreck his score. What is the best answer?',
          replies: [
            'Yes, each one drops it a lot, so pick one',
            'Mortgage inquiries in a short window usually count as one, so shopping is fine',
            'Lenders never check credit',
            'Only the first lender may check it',
          ],
          right: 1,
          why: 'Scoring models treat several mortgage inquiries in a short window as one, so comparing lenders costs little. The window length depends on the model, so keep it to a few weeks.',
        },
      },
      {
        check: {
          ask: 'Marcus gives you his pay stub, a list of his bank balances typed from memory, and says he is "about $40,000 under budget". What do you have?',
          replies: [
            'A pre-approval, since he says he qualifies',
            'Not even a full pre-qualification, and no pre-approval until documents are checked',
            'A pre-approval, if his credit is good',
            'A signed contract',
          ],
          right: 1,
          why: 'A pre-approval needs documents the lender verifies and a credit check. What he told you is a start. It may support a rough estimate, but nothing a seller would rely on.',
        },
      },
      { say: 'Now income, which is where most files go wrong. Lenders count what is steady and likely to continue, in gross monthly dollars.' },
      {
        solve: {
          title: 'Hourly pay to monthly income',
          prompt: 'Marcus earns $24.50 an hour and works 40 hours a week, 52 weeks a year. What is his gross monthly income, to the nearest dollar?',
          answer: 4247,
          tolerance: 2,
          unit: 'dollars',
          hints: [
            'Yearly pay = hourly rate × hours per week × 52.',
            '$24.50 × 40 × 52 = $50,960 a year. Divide by 12.',
          ],
          solution: '$24.50 × 40 hours = $980 a week. × 52 = $50,960 a year. ÷ 12 = $4,246.67 a month, about $4,247.',
          after: 'About $4,247. Gross, before taxes. Never use his take-home pay.',
        },
      },
      { say: 'Bonus, overtime or commission income is counted too, but only with a history. Usually the lender averages two years.' },
      {
        solve: {
          title: 'Averaging a bonus',
          prompt: 'Marcus got a year-end bonus of $6,000 two years ago and $9,000 last year. A lender averages the two years. How much monthly income does the bonus add?',
          answer: 625,
          unit: 'dollars a month',
          hints: [
            'Average the two bonuses: add them and divide by 2.',
            '($6,000 + $9,000) ÷ 2 = $7,500 a year. Divide by 12.',
          ],
          solution: '$6,000 + $9,000 = $15,000. ÷ 2 = $7,500 a year. ÷ 12 = $625 a month. If the bonus were falling, a lender might use less, or none.',
          after: 'So $625 a month, on top of his base pay. A falling bonus would be counted more cautiously.',
        },
      },
      {
        say: 'Who may say what matters. In the U.S., people who take applications or negotiate loan terms for pay need a loan originator license (an NMLS number).',
        board: {
          title: 'Stay in your role',
          lines: [
            'Licensed lender: takes the application, quotes the loan',
            'Agent: refers the buyer, explains in general terms',
            'Never promise approval or a rate',
            'Treat every applicant by the same rules',
            'NMLS Consumer Access lists licensed originators',
          ],
        },
      },
      { say: 'The Equal Credit Opportunity Act bars discrimination in credit by race, religion, sex, marital status, age and other protected traits.' },
      { say: 'In practice: the same documents, the same questions, the same rules for everyone. Write the checklist once, and send it to every buyer.' },
      { say: 'Your job after the meeting is a follow-up email. A clear list of documents and a date saves days. Let’s write one now.' },
      {
        code: {
          kind: 'write',
          title: 'The document checklist email',
          prompt: 'Write the email to Marcus after the meeting. Ask for the documents (pay stubs, W-2s, bank statements, tax returns), give a date, and say what happens next. Do not promise he will be approved.',
          starter: 'Hi Marcus, send me your stuff so I can get you approved.',
          tests: [
            { name: '90 to 220 words', words: [90, 220] },
            { name: 'Asks for pay stubs', uses: 'pay\\s*stubs?', flags: 'i' },
            { name: 'Asks for W-2s', uses: 'W-?2', flags: 'i' },
            { name: 'Asks for bank statements', uses: 'bank statements?', flags: 'i' },
            { name: 'Asks for tax returns', uses: 'tax returns?', flags: 'i' },
            { name: 'Gives a date or deadline', uses: '\\b(by|before)\\b[^.]{0,30}\\b(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday|[A-Z][a-z]+ \\d{1,2})\\b' },
            { name: 'Does not promise approval', lacks: 'guarantee|you.?ll be approved|you will be approved|definitely approved', flags: 'i' },
            { name: 'Has a greeting and a sign-off in separate lines', paragraphs: [3, null] },
          ],
          hints: [
            'Open with thanks for meeting, then a short list: pay stubs (last 30 days), W-2s (two years), bank statements (two months, every page), tax returns (two years).',
            'Give a date: "by Friday, March 7". Then say the next step: you will review the file, and the lender will check credit before any letter is issued.',
          ],
          solution: 'Hi Marcus,\n\nThank you for meeting with me today. To start your pre-approval, please send me these documents:\n\n- Your last 30 days of pay stubs\n- W-2s for the last two years\n- Two months of bank statements, every page\n- Your last two years of tax returns\n\nIf you can send them by Friday, March 7, I can review them early next week. Once everything is in, the lender will check your credit and the documents, and then tell you the amount and the conditions. I cannot promise an outcome until that review is done, but I will tell you where you stand as soon as I can.\n\nCall or text me any time with questions.\n\nSara',
          review: 'The professor looks for: a clear list of the four documents, a date, a next step, plain tone, and no promise of approval.',
          after: 'That email saves days. A buyer who knows exactly what to bring comes back with it.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words the difference between pre-qualified and pre-approved, and why a seller cares.',
          look: ['documents', 'verified', 'credit', 'letter', 'estimate'],
          model: 'Pre-qualification is a quick estimate from what the buyer says, with nothing checked. Pre-approval means the lender has verified documents and credit and issued a letter for a set amount, so a seller can trust the offer will not fall apart over financing.',
        },
      },
      { pause: 'Any questions? Next time we follow Marcus through the appraisal and underwriting. This is where deals get tested.' },
    ],
    recap: [
      'A pre-approval is a lender’s check of documents and credit, in a letter. A pre-qualification is only an estimate.',
      'A file needs pay stubs, W-2s, bank statements, tax returns and ID. Income is gross, and bonuses are usually averaged over two years.',
      'Only licensed originators quote loan terms. Agents refer and explain, never promise approval, and treat every buyer the same.',
      'A clear follow-up email with a document list and a date saves days.',
    ],
    words: [
      { term: 'pre-approval', means: 'a lender’s written decision, after checking documents and credit, to lend up to a set amount' },
      { term: 'URLA (Form 1003)', means: 'the standard U.S. home loan application' },
      { term: 'hard inquiry', means: 'a credit check done for a loan application' },
      { term: 'NMLS', means: 'the national system that licenses mortgage loan originators' },
      { term: 'gross income', means: 'income before taxes and deductions' },
    ],
    homework: {
      deed: 'Write your own document checklist for a loan application',
      how: '1) List the documents a lender would ask you for: pay stubs, W-2s, bank statements, tax returns, ID. 2) Find where each is for you, and write what you would have to find or order. 3) Look up a licensed lender at NMLS Consumer Access and write down what its page shows. 4) Write the follow-up email you would send a buyer. 5) Save both.',
      link: 'https://www.nmlsconsumeraccess.org',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 're201-10',
    title: 'On the job: appraisal, underwriting and the rate lock',
    minutes: 13,
    goals: [
      'Say what happens in underwriting and what conditions are',
      'Work out the cash gap when an appraisal comes in low, and the options',
      'Tell a buyer clearly what not to do before closing',
    ],
    steps: [
      {
        say: 'Marcus got his pre-approval, found a house and the seller accepted. The contract says $310,000. Now the loan has to survive underwriting.',
        board: {
          title: 'On the Job: From Contract to Clear',
          lines: [
            'The appraisal',
            'Underwriting and conditions',
            'The rate lock',
            'What a buyer must not do',
          ],
        },
      },
      { say: 'After the contract, the lender orders an appraisal from an independent appraiser. It says what the house is worth, since the house secures the loan.' },
      { say: 'The buyer pays for it, usually a few hundred dollars. It is for the lender’s protection, though the buyer may get a copy.' },
      {
        say: 'Now the call every agent dreads. The appraisal comes back at $300,000. The price is $310,000. Remember that the loan uses the lower number.',
        board: {
          title: 'The appraisal gap',
          lines: [
            'Price $310,000, 10% down: loan $279,000',
            'Appraised at $300,000: loan 90% = $270,000',
            'The difference comes from the buyer’s cash',
            'Or the price comes down',
          ],
        },
      },
      {
        solve: {
          title: 'The cash gap',
          prompt: 'Marcus’s contract price is $310,000 and he borrows 90%. The appraisal is $300,000, and the loan is still 90% of the lower value. How much more cash must Marcus bring if the price does not change?',
          answer: 9000,
          unit: 'dollars',
          hints: [
            'The original loan is 90% of $310,000. The new loan is 90% of $300,000.',
            '$279,000 − $270,000.',
          ],
          solution: 'Original loan: 0.90 × $310,000 = $279,000. New loan: 0.90 × $300,000 = $270,000. The gap, $9,000, must come out of Marcus’s pocket, in addition to his planned down payment.',
          after: 'Nine thousand dollars. And that is the whole reason the contract has a clause for this.',
        },
      },
      {
        say: 'There are several ways forward. Which one makes sense depends on the contract and the people. Copy the options down.',
        board: {
          title: 'When the appraisal is low',
          lines: [
            'Ask the seller to lower the price to the value',
            'Split the gap: seller lowers, buyer adds cash',
            'Buyer pays the gap in cash',
            'Ask for a reconsideration with better comparable sales',
            'Cancel, if the contract allows (RE 202 covers this)',
          ],
        },
      },
      { say: 'A reconsideration of value is a polite request, with comparable sales the appraiser may have missed. It sometimes works, and it costs only time.' },
      {
        check: {
          ask: 'The appraisal is $10,000 under the contract price. Which step is wrong for the agent or loan officer?',
          replies: [
            'Look at the contract for the appraisal clause',
            'Tell the buyer the options in plain terms',
            'Ask the appraiser to change the value to match the price',
            'Offer comparable sales for a reconsideration',
          ],
          right: 2,
          why: 'Pressuring an appraiser to hit a number is improper and can be illegal. A reconsideration with new evidence is fine. A demand for a specific value is not.',
        },
      },
      { say: 'Next the underwriter reads the whole file: income, assets, credit, the property, and the title. The decision is one of four.' },
      {
        say: 'Learn the vocabulary, because you will hear it every week.',
        board: {
          title: 'Underwriting decisions',
          lines: [
            'Approved with conditions: yes, once these are met',
            'Suspended: not enough information yet',
            'Denied: not approved (a written reason is required)',
            'Clear to close: every condition is met',
          ],
        },
      },
      { say: 'Almost every loan has conditions: things the lender still needs, like a document, a letter or a repair. It is a work list, not a refusal.' },
      {
        check: {
          ask: 'The underwriter marks Marcus’s file “approved with conditions”. What does that mean?',
          replies: [
            'He was denied, and must reapply',
            'He is approved once he meets the listed conditions',
            'The loan is already funded',
            'The price must change',
          ],
          right: 1,
          why: 'Approved with conditions is a yes that depends on a to-do list. When every condition is met, the file is clear to close.',
        },
      },
      { say: 'Come to the closing table. I have Marcus’s conditions list. Work through it as the loan officer would.' },
      {
        lab: {
          title: 'Marcus’s conditions list',
          at: 1,
          intro: 'The underwriter approved Marcus with five conditions. Go down the list, and decide what each one needs, and what to tell Marcus.',
          steps: [
            {
              do: 'Read the first condition: a $4,000 deposit',
              ask: 'A $4,000 deposit appeared in his account last month. What does the lender need?',
              replies: ['Nothing, it is his money', 'A paper trail: where the money came from', 'Proof he will not do it again'],
              right: 1,
              why: 'Lenders must know the source of large deposits. A transfer from his savings, a paycheck or a signed gift letter answers it. A pile of cash with no history cannot be used.',
            },
            {
              do: 'Read the second condition: proof of insurance',
              see: 'The lender needs homeowners insurance bound before closing, since the house is its security. Marcus calls an insurance agent for a quote and gives the policy to the lender.',
            },
            {
              do: 'Read the third condition: verify his job',
              ask: 'Marcus asks if he can switch jobs next week for more pay. What do you say?',
              replies: ['Fine, more pay can only help', 'Please wait until after closing, or tell the lender first', 'Switch, and do not mention it'],
              right: 1,
              why: 'Lenders check employment again shortly before closing. A new job can mean a new review of the file. Do not change jobs, or hide a change, without talking to the lender.',
            },
            {
              do: 'Read the fourth condition: the title commitment',
              see: 'The title company reports a lien on the property from an unpaid contractor. The seller must clear it at or before closing. That is a title issue, covered in RE 202, but the lender will not fund until it is cleared.',
            },
            {
              do: 'Read the fifth condition: no new credit',
              ask: 'Marcus wants to finance furniture on a store card. What do you say?',
              replies: ['Go ahead, the loan is approved', 'Wait until after closing', 'Open it, but only for small amounts'],
              right: 1,
              why: 'New credit changes debt ratios and the score, and lenders often pull credit again before closing. Furniture can wait a few weeks.',
            },
          ],
          record: 'In your own words: which of these five conditions would you remind a buyer of first, and how?',
          after: 'Most conditions are easy if the buyer knows early. A call that says why helps more than a list.',
        },
      },
      { say: 'One more tool, the rate lock. A lender promises the buyer’s rate for a set time, often 30, 45 or 60 days, while the loan is processed.' },
      { say: 'Without a lock, the rate floats with the market and can go up or down. A longer lock may cost a little more.' },
      {
        solve: {
          title: 'A lock extension',
          prompt: 'Marcus’s lock expires before closing because of the title delay. His lender charges 0.125% of the loan to extend the lock. The loan is $279,000. What is the extension fee?',
          answer: 348.75,
          tolerance: 0.5,
          unit: 'dollars',
          hints: [
            'A fee of 0.125% means 0.00125 × the loan.',
            '$279,000 × 0.00125.',
          ],
          solution: '0.125% = 0.00125. $279,000 × 0.00125 = $348.75. Some lenders charge by the day, and some offer a lock long enough to avoid it. Ask before locking.',
          after: 'About $349. A delay is not the buyer’s fault, but the fee still arrives. Ask about extensions at the start.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words what a loan condition is and why most loans have some.',
          look: ['underwriter', 'document', 'needs', 'before closing', 'approved'],
          model: 'A condition is something the underwriter still needs before the loan can close, such as a document, proof of insurance or a cleared title item. Almost every loan has some, because the lender checks the file closely. It is a work list, not a refusal.',
        },
      },
      { pause: 'Any questions? Tell the buyer early and in plain words, and most files close on time.' },
    ],
    recap: [
      'The loan uses the lower of price and appraisal. A low appraisal leaves a cash gap; the buyer and seller work out the options.',
      'Never press an appraiser for a number. A reconsideration with better comparable sales is the proper request.',
      'Underwriting ends in approved with conditions, suspended, denied or clear to close. Conditions are a work list.',
      'Until closing: do not move large sums, change jobs or open new credit without telling the lender. Ask about a rate lock’s length and extension fee.',
    ],
    words: [
      { term: 'appraisal', means: 'an independent opinion of a property’s value, ordered by the lender' },
      { term: 'underwriter', means: 'the person who decides whether a loan is approved' },
      { term: 'condition', means: 'something the underwriter needs before the loan can close' },
      { term: 'clear to close', means: 'the lender’s word that every condition is met' },
      { term: 'rate lock', means: 'a lender’s promise to hold an interest rate for a set time' },
      { term: 'reconsideration of value', means: 'a request for an appraiser to review the value with new comparable sales' },
    ],
    homework: {
      deed: 'Write a one-page "do not do this before closing" list',
      how: '1) Write a one-page guide a friend could follow between contract and closing. 2) Include: no big unexplained deposits, no new credit, no job change without telling the lender, keep paying bills on time, answer the lender quickly. 3) For each item, add one sentence on why. 4) Add what to do if the appraisal comes in low. 5) Save it and, if you can, show it to someone and ask what is unclear.',
      link: 'https://www.consumerfinance.gov/owning-a-home/',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 're201-11',
    title: 'On the job: shopping three Loan Estimates for a client',
    minutes: 13,
    goals: [
      'Compare three Loan Estimates by net cost, not just the payment',
      'Read page 3 of a Loan Estimate: total paid, principal paid and APR',
      'Tell a client your recommendation in plain words, with the assumptions',
    ],
    steps: [
      {
        say: 'Priya has a $300,000 loan in mind and three Loan Estimates in her inbox, one from each lender she called. She asks: which one is cheapest?',
        board: {
          title: 'On the Job: Comparing Estimates',
          lines: [
            'Getting the estimates',
            'The page that compares them',
            'Net cost over the years she stays',
            'Telling her, and what you assumed',
          ],
        },
      },
      { say: 'The federal rule: a lender must give a Loan Estimate within three business days of an application. Priya can apply to several and compare.' },
      { say: 'Shopping is encouraged, and credit inquiries for the same kind of loan in a short window count as one for scoring. So the cost of comparing is small.' },
      { say: 'The Loan Estimate is a standard form, so the three look alike. That is the point. Line them up, and compare the same lines.' },
      {
        say: 'Know where to look. Page 1 has the loan terms and the monthly payment. Page 2 has the costs, in lettered sections. Page 3 has the comparisons.',
        board: {
          title: 'The Loan Estimate, in short',
          lines: [
            'Page 1: rate, payment, cash to close',
            'Page 2 A: origination charges (lender’s own)',
            'Page 2 B and C: services, shoppable or not',
            'Page 2 E–H: taxes, prepaids, escrow deposits',
            'Page 3: total paid in 5 years, principal paid, APR',
          ],
        },
      },
      { say: 'Here are Priya’s three, boiled down. Same $300,000 loan, 30 years, same day. Only the lender differs.' },
      {
        say: 'A 6.25% with no points, B 6.0% with one point, C 6.125% with no points but high fees. Copy the numbers into a table.',
        board: {
          title: 'Priya’s three estimates',
          lines: [
            'A: 6.25%, no points, lender fees $2,400, P&I $1,847.15',
            'B: 6.0%, points $3,000, fees $2,400, P&I $1,798.65',
            'C: 6.125%, no points, fees $4,800, P&I $1,822.83',
            'Ranked on payment alone: B, C, A',
          ],
        },
      },
      {
        check: {
          ask: 'Priya says: "Lender B has the lowest payment, so it is cheapest." What is the problem with that?',
          replies: [
            'Nothing, the payment is the cost',
            'B charges a point up front, so the payment alone leaves out a $3,000 cost',
            'B’s rate is the highest',
            'The payment never matters',
          ],
          right: 1,
          why: 'B’s lower payment is paid for with a $3,000 point. Cost is the payment plus what she pays up front, over the time she keeps the loan.',
        },
      },
      { say: 'Page 3 gives two five-year figures: the total you will have paid, and the principal you will have paid off. The second is not lost. It is equity.' },
      {
        say: 'So net cost over five years is what she paid, minus the principal she paid off. That is money gone for good.',
        board: {
          title: 'Net cost in five years',
          lines: [
            'Total paid = upfront costs + 60 payments',
            'Net cost = total paid − principal paid off',
            'A: paid $113,229, principal $19,988 → net $93,241',
            'C: paid $114,170, principal $20,409 → net $93,761',
          ],
        },
      },
      {
        solve: {
          title: 'Net cost of lender B',
          prompt: 'For lender B, Priya pays $5,400 up front ($3,000 point plus $2,400 fees) and 60 payments of $1,798.65. The Loan Estimate says $20,837 of principal is paid off in 5 years. What is her net cost over five years?',
          answer: 92482,
          tolerance: 3,
          unit: 'dollars',
          hints: [
            'Total paid = 5,400 + 60 × 1,798.65. Then subtract the principal paid off.',
            '60 × 1,798.65 = 107,919. Add 5,400, then subtract 20,837.',
          ],
          solution: '60 × $1,798.65 = $107,919. Plus $5,400 up front = $113,319 total paid. Minus $20,837 of principal paid off = $92,482 net cost.',
          after: 'So B’s net cost is $92,482, about $760 below A’s, if she keeps the loan five years.',
        },
      },
      { say: 'B wins by about $760 over five years. C, with the middle rate and high fees, costs the most. The payment alone would have hidden that.' },
      {
        solve: {
          title: 'When does B start winning?',
          prompt: 'B costs $3,000 more up front than A, and its payment is $48.50 a month lower ($1,847.15 − $1,798.65). Ignoring principal, how many months until the lower payment repays the extra cost? One decimal.',
          answer: 61.9,
          tolerance: 0.6,
          unit: 'months',
          hints: [
            'Break-even months = extra cost ÷ monthly saving.',
            '$3,000 ÷ $48.50.',
          ],
          solution: '$3,000 ÷ $48.50 = 61.9 months, a little over five years. (Counting the extra principal B pays off, B pulls slightly ahead at about five years.)',
          after: 'About 62 months. So B is only better if Priya stays about five years or more.',
        },
      },
      {
        check: {
          ask: 'Priya says she may move in two years for work. Which estimate would you point her to?',
          replies: [
            'B, because it has the lowest rate',
            'A, with no points and lower upfront cost',
            'C, since it is in the middle',
            'None, she should wait',
          ],
          right: 1,
          why: 'If she leaves in two years, B’s point has not paid back. A costs less up front and loses little. How long she will keep the loan is the question that decides it.',
        },
      },
      { say: 'APR is on page 3 too. It folds the rate and some fees into one yearly number. It compares similar loans, but assumes you keep the loan to the end.' },
      { say: 'If she might sell or refinance early, the five-year figures are more honest than the APR. Show her both, and say which one you used.' },
      { say: 'Now the report. A good recommendation is short, names the winner and says what would change your mind.' },
      {
        explain: {
          ask: 'Say in your own words how you would explain to Priya which lender to choose, and what you assumed.',
          look: ['net cost', 'five years', 'stay', 'point', 'assumed'],
          model: 'If you keep the loan about five years or more, B costs least on net, because the point pays for itself. If you may move in two years, A is cheaper. I assumed the same loan, the same day and the five-year figures on page 3.',
        },
      },
      { pause: 'Any questions? When you hand a client numbers, always say what you assumed. Then they can check you.' },
    ],
    recap: [
      'A lender must give a Loan Estimate within three business days of an application. Shopping several lenders is allowed and encouraged.',
      'Page 1 has terms, page 2 the costs in lettered sections, page 3 the five-year totals and the APR.',
      'Net cost is total paid minus principal paid off. The lowest payment is not always the cheapest loan.',
      'The right answer depends on how long the client keeps the loan. State your assumptions when you recommend.',
    ],
    words: [
      { term: 'Loan Estimate', means: 'the standard form of loan terms and costs, given within three business days of applying' },
      { term: 'origination charges', means: 'the lender’s own fees for making the loan' },
      { term: 'net cost', means: 'what is paid minus the principal paid off, which is money not recovered' },
      { term: 'APR', means: 'a yearly rate that folds in the interest and some fees' },
      { term: 'assumption', means: 'a stated condition your answer depends on' },
    ],
    homework: {
      deed: 'Compare three estimates in a table and write a recommendation',
      how: '1) Open the CFPB’s sample Loan Estimate and find pages 1 to 3. 2) Make three versions with numbers you choose: different rate, points and fees, for the same loan. 3) In a spreadsheet, compute total paid and net cost over 5 years for each. 4) Write three sentences: which wins, for whom, and what you assumed. 5) Save the sheet.',
      link: 'https://www.consumerfinance.gov/owning-a-home/',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 're201-12',
    title: 'On the job: closing week, the wire and the first payment',
    minutes: 13,
    goals: [
      'Walk a buyer through the closing week in order',
      'Say how to avoid wire fraud and why it matters',
      'Work out prepaid interest, escrow and the date of the first payment',
    ],
    steps: [
      {
        say: 'The loan is clear to close. Marcus’s closing is on June 18. This lesson is the week before and the day itself, where costly mistakes happen.',
        board: {
          title: 'On the Job: Closing Week',
          lines: [
            'The Closing Disclosure and the walk-through',
            'The wire, and fraud',
            'Closing day, in order',
            'Escrow and the first payment',
          ],
        },
      },
      { say: 'At least three business days before closing, Marcus gets the Closing Disclosure. You compare it with his Loan Estimate, just as you practiced.' },
      { say: 'Most buyers also do a final walk-through the day before closing or that morning, to see the home is in the agreed condition and repairs are done.' },
      { say: 'Next, the money. Marcus needs a certified or wired sum for his cash to close. How he sends it is the riskiest part of the week.' },
      {
        say: 'Criminals watch for closings. They email fake wiring instructions that look like the title company’s. Buyers have lost whole down payments this way.',
        board: {
          title: 'Wire fraud: the rules',
          lines: [
            'Wire instructions are NEVER changed by email',
            'Call the title company on a number you already had',
            '   (their website, or early paperwork, not the email)',
            'Verify every account number out loud',
            'If it goes wrong: call the bank at once, report to IC3.gov',
          ],
        },
      },
      { say: 'Sending money fast matters. Banks can sometimes recall a wire if told within hours, so a call right away is the best chance.' },
      {
        check: {
          ask: 'The day before closing, an email arrives, from an address that looks right, saying the wire account has changed. What do you do?',
          replies: [
            'Send the money, since the deadline is close',
            'Reply to the email and ask if it is real',
            'Call the title company on a number you already had, and confirm before sending anything',
            'Send half now and half later',
          ],
          right: 2,
          why: 'Replying to the email reaches the same criminal. Always verify by phone using a number from a trusted source you found before the email.',
        },
      },
      { say: 'Now closing day. Marcus brings a government photo ID. Documents are signed, some before a notary. Then funds are sent and the deed is recorded.' },
      {
        say: 'Signing comes first. Funding follows once the lender confirms the papers. The deed is recorded at the county office. Then he gets the keys.',
        board: {
          title: 'Closing day, in order',
          lines: [
            '1. Photo ID checked, names match',
            '2. Final Closing Disclosure compared',
            '3. Sign the note and the mortgage or deed of trust',
            '4. Lender funds, title company pays out',
            '5. Deed recorded at the county office, then keys',
          ],
        },
      },
      {
        check: {
          ask: 'Why does the buyer compare his cash to close with the final Closing Disclosure, not the Loan Estimate?',
          replies: [
            'The Loan Estimate is always wrong',
            'Costs can change after the estimate, so the final form has the real figure',
            'The Closing Disclosure is only for the seller',
            'Banks require both to match exactly',
          ],
          right: 1,
          why: 'The estimate was a promise of a range. The Closing Disclosure is the final figure. Compare to it, and ask about any large change before signing.',
        },
      },
      { say: 'Come to the closing table. Gloria will walk Marcus through the day. Follow along and answer as his agent would.' },
      {
        lab: {
          title: 'Marcus’s closing day',
          at: 1,
          intro: 'The papers are laid out. Marcus is nervous. Walk him through the day in order, and answer his questions.',
          steps: [
            {
              do: 'Check his ID and the names',
              see: 'Gloria checks Marcus’s photo ID and that his name on every document is spelled the same as on the ID. A mismatch can delay recording.',
            },
            {
              do: 'Compare the final Closing Disclosure',
              ask: 'The cash to close on the form is $38,400. His cashier’s check is $38,400. What do you check?',
              replies: ['Nothing, they match', 'That the figures match the final form signed today, in case anything changed', 'Ask Gloria for a discount'],
              right: 1,
              why: 'Cash to close can change right up to the table. Compare the number to the form he is signing, not the one from last week.',
            },
            {
              do: 'Sign the note and the mortgage',
              ask: 'Marcus asks what he is signing. What is right?',
              replies: ['The note is his promise to repay; the mortgage or deed of trust pledges the house', 'Both are the same page', 'A form that sets his rate for the next ten years'],
              right: 0,
              why: 'The note is the promise to repay. The mortgage or deed of trust secures it with the house. He is entitled to understand before he signs.',
            },
            {
              do: 'Wait for funding and recording',
              see: 'The lender sends the money to the title company, which pays the seller and the other costs. The deed and mortgage are recorded at the county office. Then Gloria hands Marcus the keys.',
            },
          ],
          record: 'In your own words: which part of closing day would you most want a buyer to understand beforehand?',
          after: 'A buyer who knows the order is calm. A calm buyer asks the right question at the right time.',
        },
      },
      { say: 'Two numbers close out the week. Prepaid interest at closing, and the escrow account that follows.' },
      {
        say: 'Prepaid interest covers the days from closing to the end of that month. The first payment is due later, and pays interest for the month before it.',
        board: {
          title: 'Dates and interest',
          lines: [
            'Closing June 18: pay interest for the rest of June',
            'Daily interest = loan × rate ÷ 365',
            '$279,000 at 6.25%: about $47.77 a day',
            'First payment due August 1 (it covers July)',
            'No payment is due on July 1',
          ],
        },
      },
      {
        solve: {
          title: 'Prepaid interest',
          prompt: 'Marcus’s loan is $279,000 at 6.25%. He closes on June 18, and the lender charges 12 days of prepaid interest at $47.77 a day. What is the charge, to the nearest dollar?',
          answer: 573,
          tolerance: 1,
          unit: 'dollars',
          hints: [
            'Daily interest is given. Multiply by the number of days.',
            '12 × $47.77.',
          ],
          solution: '12 × $47.77 = $573.24, about $573. (The daily figure is $279,000 × 0.0625 ÷ 365 = $47.77.) Lenders differ on whether they count the day of closing, so read the form.',
          after: 'About $573. And remember the first payment, August 1, is about six weeks after closing.',
        },
      },
      {
        solve: {
          title: 'The escrow cushion',
          prompt: 'Marcus’s taxes are $3,900 a year and insurance is $1,500 a year, collected by the servicer in escrow. A servicer may keep a cushion of up to two months of escrow payments. What is the most the cushion could be?',
          answer: 900,
          unit: 'dollars',
          hints: [
            'Monthly escrow = (taxes + insurance) ÷ 12.',
            '($3,900 + $1,500) ÷ 12 = $450. Two months is twice that.',
          ],
          solution: '($3,900 + $1,500) ÷ 12 = $450 a month. Two months of that is $900, the most a servicer may hold as a cushion. Each year the servicer re-checks the account and may change the payment.',
          after: 'Nine hundred. And remember, taxes and insurance change, so the escrow payment can move even on a fixed-rate loan.',
        },
      },
      { say: 'Last, a note on servicing. Marcus’s loan may be sold or transferred to a new servicer. He must be told in writing, and his terms do not change.' },
      { say: 'Your last job: a short note to the buyer for the week of closing, with the three things that must happen. Write it as if it were going to Marcus.' },
      {
        code: {
          kind: 'write',
          title: 'The closing-week message',
          prompt: 'Write a short message to Marcus for closing week. Tell him to bring photo ID, how he will send the money safely (call to verify wire instructions), and what to expect on closing day.',
          starter: 'Closing is soon. Bring your stuff and send the money.',
          tests: [
            { name: '90 to 200 words', words: [90, 200] },
            { name: 'Mentions photo ID', uses: '\\b(photo ID|ID)\\b' },
            { name: 'Mentions the wire or cashier’s check', uses: 'wire|cashier', flags: 'i' },
            { name: 'Says to call and verify', uses: '\\bcall(ing)?\\b', flags: 'i' },
            { name: 'Warns about changed instructions by email', uses: 'email', flags: 'i' },
            { name: 'Says what happens at closing: sign, fund or keys', uses: 'sign|fund|keys', flags: 'i' },
            { name: 'Three or more sentences', sentences: [3, null] },
          ],
          hints: [
            'Start with what to bring: a government photo ID and the funds for cash to close.',
            'Then the safety rule: if anyone emails new wire instructions, call the title company on a number you already have before sending money.',
          ],
          solution: 'Hi Marcus,\n\nClosing is on June 18 at 10 a.m. at the title company. Please bring a government photo ID.\n\nTo send your cash to close, use a wire or a cashier’s check. Wire fraud is real. If anyone emails you new wiring instructions, do not act on them. Call the title company on the phone number from its website, or the number you already have, and confirm the account out loud before you send a cent.\n\nAt closing you will sign the note and mortgage, and the title company will confirm funding with the lender. Once the deed is recorded, you get the keys. It usually takes about an hour to sign.\n\nCall me with any question before then.\n\nSara',
          review: 'The professor looks for: the ID, the wire-safety step by phone, a plain description of closing day, and a calm tone.',
          after: 'Short, clear and safe. A buyer who reads that will not be caught by a fake email.',
        },
      },
      {
        note: {
          prompt: 'In your own words: write the steps of closing week in order, and the one rule about sending money.',
          example: 'Review the Closing Disclosure, walk the house, verify wire details by phone, bring ID, sign, funding, recording, keys. Never trust new wiring instructions sent by email.',
        },
      },
      { pause: 'Any questions? Closing is the end of one job and the start of a loan that runs for years. Tell me what is still fuzzy.' },
    ],
    recap: [
      'The Closing Disclosure arrives at least three business days ahead. Compare it, do the walk-through, and bring a photo ID.',
      'Wire instructions are never changed by email. Verify by phone with a number you already had. Act fast if a wire goes wrong.',
      'On closing day he signs, the lender funds, the deed is recorded and he gets the keys.',
      'Prepaid interest covers the rest of the closing month. The first payment is due about six weeks out. Escrow holds taxes and insurance, and may change.',
    ],
    words: [
      { term: 'walk-through', means: 'the buyer’s final look at the home before closing' },
      { term: 'wire fraud', means: 'a scam that diverts a buyer’s closing money with fake instructions' },
      { term: 'funding', means: 'the lender sending the loan money to closing' },
      { term: 'recording', means: 'filing the deed and mortgage at the county office' },
      { term: 'escrow account', means: 'money the servicer holds to pay taxes and insurance for you' },
      { term: 'servicer', means: 'the company that collects payments and manages the loan' },
    ],
    homework: {
      deed: 'Write your own closing-week checklist and wire-safety rule',
      how: '1) Write a checklist for the week before closing: Closing Disclosure review, walk-through, ID, funds. 2) Write the wire-safety rule in your own words, with the phone step. 3) Look up your state’s or county’s recording office and write its name. 4) Add a line on what to do if a wire is sent to a wrong account. 5) Save it as a page you could hand a friend.',
      link: 'https://www.consumerfinance.gov/owning-a-home/',
    },
  },
  // ───────────────────────── 13 ─────────────────────────
  {
    id: 're201-13',
    title: 'Your project: plan a home-loan readiness file',
    minutes: 13,
    goals: [
      'Say what a home-loan readiness file holds and the question it answers',
      'Gather your own numbers: income, debts, savings and a credit report',
      'Write a one-page project brief with a goal, a price range and a plan',
    ],
    steps: [
      {
        say: 'Welcome to your project. For four lessons you will build one real thing in your own life, a home-loan readiness file. It is yours to keep.',
        board: {
          title: 'Your Project: A Readiness File',
          lines: [
            'The question the file answers',
            'What goes in it',
            'Your own numbers, gathered',
            'A one-page plan',
          ],
        },
      },
      { say: 'The question: if I wanted to buy a home in about five years, what could I afford, what would the loan look like, and what would I need to do first?' },
      { say: 'You do not have to be ready to buy. People who buy well usually started years before. A file like this turns a vague wish into numbers.' },
      {
        say: 'Here is the whole project, in four sittings. The homework in each lesson is one step of it.',
        board: {
          title: 'The four sittings',
          lines: [
            '13  Plan it: brief and your numbers',
            '14  Do it: build the spreadsheet',
            '15  Check and improve it',
            '16  Finish it and show it',
          ],
        },
      },
      {
        say: 'The file has five parts: a brief, your numbers, an affordability sheet, a loan comparison with an amortization table, and a one-page summary.',
        board: {
          title: 'What goes in the file',
          lines: [
            '1. Brief: goal, timeline, price range',
            '2. Inputs: income, debts, savings, credit',
            '3. Affordability: top payment, loan and price',
            '4. Loans: payment, amortization, 2 or 3 options',
            '5. Summary: one page for a person to read',
          ],
        },
      },
      { say: 'Use a spreadsheet, Excel or Google Sheets, either is fine. If you have no income yet, use your best honest guess or a parent’s example, and label it.' },
      { say: 'Start with the target. Look at real listings in the area you might live, on a public listing site, and note three prices. That is your price range.' },
      {
        check: {
          ask: 'Which is the best way to pick the price range for your file?',
          replies: [
            'The most expensive home you like the look of',
            'Prices of three real homes you would consider in an area you might live',
            'The maximum a lender would approve, with nothing else',
            'A number from a friend',
          ],
          right: 1,
          why: 'Real listings anchor the file. A lender’s maximum only tells you what is allowed, not what is wise. Your brief should say which you chose and why.',
        },
      },
      { say: 'Now your numbers. You need gross income, a list of monthly debt payments, savings, and your credit.' },
      {
        say: 'You can see your credit reports free. Each of the three bureaus gives you a free report, and the official site is the one below.',
        board: {
          title: 'Gather your inputs',
          lines: [
            'Gross monthly income (before taxes)',
            'Every monthly debt payment: car, student, cards (minimums)',
            'Savings: how much, and where',
            'Credit reports: annualcreditreport.com (free)',
            'Your approximate credit score band',
          ],
        },
      },
      { say: 'Be careful with look-alike sites that charge for reports or sign you up for trials. Go to the official site yourself, and never click an emailed link.' },
      { say: 'Read your own report closely. Check that every account is yours, and note anything wrong so you can dispute it before you apply.' },
      {
        check: {
          ask: 'You search for your free credit report and find a site that asks for a card number to “unlock” it. What do you do?',
          replies: [
            'Enter the card, since it is probably fine',
            'Leave, and go to the official annualcreditreport.com yourself',
            'Pay, then cancel later',
            'Give them your Social Security number by email',
          ],
          right: 1,
          why: 'The official federal site is free and does not need a card. Look-alike sites may charge you or sign you up for trials, so type the official address yourself.',
        },
      },
      {
        solve: {
          title: 'A savings plan',
          prompt: 'A buyer targets a $240,000 home with 5% down. Closing costs are 3% of the price. She has saved $3,000 and saves $450 a month. How many months until she has the down payment and closing costs?',
          answer: 36,
          unit: 'months',
          hints: [
            'Down payment 5% of $240,000 plus closing costs 3% of $240,000.',
            '$12,000 + $7,200 = $19,200. Subtract the $3,000 saved, then divide by $450.',
          ],
          solution: '5% of $240,000 = $12,000. 3% = $7,200. Total $19,200. Less $3,000 saved = $16,200. $16,200 ÷ $450 = 36 months. (She should also keep an emergency fund separate.)',
          after: 'Thirty-six months, three years. That is a plan, and it can be improved. Now put it on paper.',
        },
      },
      { say: 'Now the one-page brief. It is the first page of the file, and it keeps you on track. Short is good.' },
      {
        code: {
          kind: 'write',
          title: 'Your project brief',
          prompt: 'Write the brief for your home-loan readiness file: your goal and timeline, a price range based on real homes, the numbers you will gather, and what the finished file will show. Use plain words.',
          starter: 'I want to buy a house.',
          tests: [
            { name: '80 to 200 words', words: [80, 200] },
            { name: 'States a timeline', uses: '\\b(year|years|months?|by 20\\d\\d)\\b', flags: 'i' },
            { name: 'Gives a price range with numbers', uses: '\\$\\s?\\d' },
            { name: 'Names the inputs: income and debts', uses: 'income', flags: 'i' },
            { name: 'Names debts', uses: 'debts?|payments?', flags: 'i' },
            { name: 'Says what the finished file will show', uses: 'file|summary|spreadsheet', flags: 'i' },
            { name: 'Three or more sentences', sentences: [3, null] },
          ],
          hints: [
            'Say when you might buy (in about five years), where, and the price range from three real listings, with dollar figures.',
            'List what you will gather (income, debts, savings, credit report) and what the finished file will show: your top payment, loan options and a one-page summary.',
          ],
          solution: 'My goal is to be ready to buy a home in about five years, in the city where I work now. Three homes I would consider are listed between $210,000 and $260,000, so I will plan around $240,000. I will gather my gross monthly income, my monthly debts and payments, my savings, and my credit reports. Then I will build a spreadsheet that shows the top payment I can carry, the loan and cash I would need, and two or three loan options side by side. The finished file will end with a one-page summary I can show to someone I trust.',
          review: 'The professor looks for: a timeline, a price range with numbers, the inputs named, and what the file will show.',
          after: 'A clear brief makes the rest easy. Pin it to the front of your file.',
        },
      },
      {
        note: {
          prompt: 'In your own words: write your own goal, your timeline and the one number you are most unsure about.',
          example: 'I want to be ready to buy in five years. I am least sure about my future income, so I will test a few figures.',
        },
      },
      { pause: 'Any questions about the project? Next time you build the spreadsheet. Tell me now if the plan feels too big.' },
    ],
    recap: [
      'The project is a home-loan readiness file: a brief, your inputs, an affordability sheet, a loan comparison and a one-page summary.',
      'Anchor the price range in real listings, and gather your gross income, debts, savings and credit reports.',
      'Use the official free credit report site yourself. Check every account and dispute anything wrong early.',
      'A savings plan turns a price into months. Write a short brief so the project stays on track.',
    ],
    words: [
      { term: 'readiness file', means: 'a set of numbers and a plan that shows how ready you are to take a loan' },
      { term: 'inputs', means: 'the facts a model starts from, such as income and debts' },
      { term: 'credit report', means: 'a record of your credit accounts and payments kept by a credit bureau' },
      { term: 'brief', means: 'a short page stating a project’s goal and plan' },
      { term: 'emergency fund', means: 'savings kept for surprises, separate from a down payment' },
    ],
    homework: {
      deed: 'Project step 1: write your brief and gather your numbers',
      how: '1) Write your one-page brief, as you drafted it in class. 2) Find three real listings in an area you might live, and note their prices. 3) Write your gross monthly income, monthly debts, savings and an estimated credit score band. 4) Get your free credit reports from the official site and check each account is yours. 5) Make a folder called "Home-Loan File" and save all of it there. Never put a Social Security number or an account number in the file. If you have no income yet, use an honest guess and label it.',
      link: 'https://www.annualcreditreport.com',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 're201-14',
    title: 'Your project: build the spreadsheet',
    minutes: 13,
    goals: [
      'Set up an inputs sheet and compute a payment with a spreadsheet formula',
      'Build a few rows of an amortization table with formulas',
      'Work out the front-end ratio for a real price range',
    ],
    steps: [
      {
        say: 'Today you do it. You will turn your brief and your numbers into a working spreadsheet, using the same math you practiced by hand.',
        board: {
          title: 'Project Step 2: Build It',
          lines: [
            'The Inputs sheet',
            'The payment formula',
            'The amortization rows',
            'The affordability check',
          ],
        },
      },
      { say: 'Use one workbook with four tabs: Inputs, Affordability, Loan and Summary. Keep every number in one place, and point to it with cell references.' },
      { say: 'The rule: type each number once, in the Inputs tab, and point to it everywhere else. A number typed inside a formula is a future mistake.' },
      {
        say: 'Here is a sample Inputs tab. Yours will have your own figures, and a label beside each one.',
        board: {
          title: 'Inputs (a sample)',
          lines: [
            'Price: $240,000    Down payment: 5%',
            'Loan: = price × (1 − down%)  →  $228,000',
            'Rate: 6.5%    Term: 30 years',
            'Taxes + insurance: $480 a month',
            'Gross monthly income: $7,500',
          ],
        },
      },
      { say: 'Label every cell, and write the units: dollars, percent, years. In six months you will not remember what a bare 6.5 meant.' },
      {
        say: 'The payment comes from one built-in function. In Excel and Google Sheets it is PMT: monthly rate, number of payments, and the loan as a negative.',
        board: {
          title: 'The payment formula',
          lines: [
            '=PMT(rate/12, years*12, -loan)',
            'Rate is the annual rate, divided by 12',
            'The loan is negative so the answer comes out positive',
            '$228,000 at 6.5%, 30 years → $1,441.12',
          ],
        },
      },
      {
        solve: {
          title: 'Check the payment by hand',
          prompt: 'Your sheet says the payment is $1,441.12 on $228,000 at 6.5% for 30 years. Check it with the shortcut: $6.321 per $1,000. What do you get?',
          answer: 1441.2,
          tolerance: 1.5,
          unit: 'dollars',
          hints: [
            '$228,000 is 228 thousands. Multiply 228 by 6.321.',
            '228 × 6.321 = about $1,441.',
          ],
          solution: '228 × $6.321 = $1,441.19. It agrees with the sheet’s $1,441.12 within a few cents of rounding, so the formula is probably right.',
          after: 'They agree. Always check one formula by hand, and then you can trust the rest.',
        },
      },
      { say: 'Now the amortization table. Each row is one month, with columns for payment, interest, principal and the balance after.' },
      {
        say: 'Come to the demonstration table. We will build the first rows together, formula by formula, the way you will in your own sheet.',
      },
      {
        lab: {
          title: 'Building the amortization rows',
          at: 0,
          intro: 'The loan is $228,000 at 6.5% for 30 years. Imagine a blank sheet in front of you. We will fill in the first rows.',
          steps: [
            {
              do: 'Type the starting balance',
              see: 'In the first row, the balance before payment is the loan: $228,000. Everything after points back to this cell and the one above.',
            },
            {
              do: 'Write the interest formula',
              ask: 'Which formula gives month 1 interest, if the balance is in B5 and the annual rate in B2?',
              replies: ['=B5*B2', '=B5*B2/12', '=B2/12'],
              right: 1,
              why: 'Interest is the balance times the monthly rate, which is the annual rate divided by 12. Without the divide-by-12 you get a year of interest.',
            },
            {
              do: 'Work out principal',
              see: 'Interest = $228,000 × 6.5% ÷ 12 = $1,235.00. Principal = payment − interest = $1,441.12 − $1,235.00 = $206.12.',
            },
            {
              do: 'Write the next balance',
              ask: 'After month 1, what is the new balance?',
              replies: ['$228,000.00', '$227,793.88', '$226,558.90'],
              right: 1,
              why: 'The balance falls by the principal only: $228,000 − $206.12 = $227,793.88. Subtracting the whole payment is a classic mistake.',
            },
            {
              do: 'Copy the row down',
              see: 'Select the row and drag down. Each row’s interest uses the balance above it. After a few rows, the principal part grows each month by exactly as much as the interest part falls, because the payment stays the same.',
            },
          ],
          record: 'In your own words: what are the formulas for interest, principal and the new balance in each row?',
          after: 'Three formulas, copied down. That is the whole table. Now do it in your own sheet.',
        },
      },
      {
        check: {
          ask: 'You copy your row down and the balance column goes negative before row 360. What is the most likely cause?',
          replies: [
            'The loan is paid off early, which is normal',
            'A wrong rate or term in the payment formula, or a typed number that did not update',
            'The sheet is too long',
            'Principal and interest were swapped on purpose',
          ],
          right: 1,
          why: 'A correct 30-year table reaches zero at the 360th payment. A negative balance means an input is wrong. Check the rate, the term and any typed numbers.',
        },
      },
      { say: 'Then the Affordability tab. It takes your income and debts, and tests your price range against the ratio limits.' },
      {
        solve: {
          title: 'Front-end ratio at the planned price',
          prompt: 'Your sheet shows P&I of $1,441.12. Add $480 for taxes and insurance and $133 for monthly mortgage insurance. With gross income of $7,500 a month, what is the front-end ratio?',
          answer: 27.4,
          tolerance: 0.2,
          unit: '%',
          hints: [
            'Add the three parts of the housing payment: 1,441.12 + 480 + 133.',
            'The total is $2,054.12. Divide by $7,500.',
          ],
          solution: '$1,441.12 + $480 + $133 = $2,054.12. $2,054.12 ÷ $7,500 = 0.2739, or 27.4%. That is under the 28% guideline, but only just.',
          after: 'Twenty-seven four, just under 28. A small change would push it over, so test that next time.',
        },
      },
      { say: 'Add your own debts, and the back-end ratio. If either ratio is over the guideline, do not hide it. It is the most useful thing your file shows.' },
      { say: 'Finally, the Loan tab holds two or three options side by side. Use the same inputs and change only one thing at a time.' },
      {
        say: 'For example, a 30-year loan, a 15-year loan, and a smaller down payment. Then the differences you see come from one cause each.',
        board: {
          title: 'Loan options side by side',
          lines: [
            'Option A: 30 years, 5% down',
            'Option B: 15 years, 5% down',
            'Option C: 30 years, 10% down',
            'Columns: payment, cash needed, total interest, ratio',
          ],
        },
      },
      {
        check: {
          ask: 'Why change only one input at a time when comparing loan options?',
          replies: [
            'It makes the sheet look neater',
            'Then any difference in the result comes from that one change',
            'Spreadsheets cannot handle two changes',
            'Lenders require it',
          ],
          right: 1,
          why: 'If you change the term and the down payment together, you cannot tell which caused the new payment. One change at a time keeps the comparison honest.',
        },
      },
      { say: 'Label each option with its inputs, so a reader sees at a glance what differs. A table with no labels is a puzzle.' },
      {
        explain: {
          ask: 'Explain in your own words why every number should be typed once in the Inputs tab.',
          look: ['once', 'reference', 'change', 'mistake', 'formula'],
          model: 'If each number lives in one cell and every formula points to it, a change in one place updates everything. A number typed inside several formulas is easy to forget, and then the sheet quietly disagrees with itself.',
        },
      },
      { pause: 'Any questions? If a formula would not behave, bring the exact error. We fix it next time.' },
    ],
    recap: [
      'Keep every input in one tab and point to it with cell references. Label every cell with units.',
      'The payment is =PMT(rate/12, years*12, -loan). Check one result by hand with the per-$1,000 shortcut.',
      'Each amortization row: interest = balance × rate ÷ 12, principal = payment − interest, new balance = balance − principal.',
      'The affordability tab tests your price range against the front-end and back-end ratios. Show the result honestly.',
    ],
    words: [
      { term: 'cell reference', means: 'a formula’s pointer to another cell, such as B5, so values update together' },
      { term: 'PMT', means: 'the spreadsheet function that finds a loan payment' },
      { term: 'amortization table', means: 'a list of every payment with its interest, principal and remaining balance' },
      { term: 'input tab', means: 'the sheet where all starting numbers are typed once' },
      { term: 'copy down', means: 'extending a formula to many rows by dragging it' },
    ],
    homework: {
      deed: 'Project step 2: build your inputs, payment and first 12 rows',
      how: '1) Open Excel or Google Sheets and make four tabs: Inputs, Affordability, Loan and Summary. 2) Put your real numbers in Inputs and label every cell. 3) In Loan, compute the payment with PMT, then build 12 amortization rows with formulas. 4) In Affordability, compute your front-end and back-end ratios at your price range. 5) Check the payment by hand against the per-$1,000 shortcut and save the file.',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 're201-15',
    title: 'Your project: check, test and improve it',
    minutes: 13,
    goals: [
      'Run sanity checks that catch the common spreadsheet errors',
      'Test how the answer changes if the rate, price or income changes',
      'Ask a real person to review your file, and use what they find',
    ],
    steps: [
      {
        say: 'A sheet that looks right can still be wrong. Today you check yours, stress it and improve it, as professionals do before sending anything.',
        board: {
          title: 'Project Step 3: Check and Improve',
          lines: [
            'Sanity checks',
            'Stress tests: what if the rate rises?',
            'Hunting an error',
            'A second pair of eyes',
          ],
        },
      },
      { say: 'The most expensive errors in finance are small ones that nobody checked. A wrong cell can change a loan by thousands of dollars.' },
      {
        say: 'Start with sanity checks. These are quick tests that tell you whether a result is in the right range, before you trust it.',
        board: {
          title: 'Sanity checks for a loan sheet',
          lines: [
            'Month 1 interest = loan × rate ÷ 12?',
            'Does the balance hit $0 at the last payment?',
            'Do all the principal amounts add up to the loan?',
            'Does a calculator give the same payment?',
            'Are all units right: percent, years, months?',
          ],
        },
      },
      { say: 'Run each check and write down the result, even if it passes. Evidence of a check is worth more than a feeling that it is fine.' },
      {
        check: {
          ask: 'The principal column of a complete 30-year schedule should add up to which amount?',
          replies: [
            'The total interest',
            'The total of all payments',
            'The original loan',
            'Zero',
          ],
          right: 2,
          why: 'Every dollar of principal repaid reduces the loan, so the whole column adds up to the amount borrowed. If it does not, something is broken.',
        },
      },
      { say: 'Come to the demonstration table. Here is a sheet with an error planted in it. Find it the way you would in your own file.' },
      {
        lab: {
          title: 'Find the broken cell',
          at: 0,
          intro: 'A student’s sheet gives a payment of $1,441.12 but a month 1 interest that looks too big. Check it step by step.',
          steps: [
            {
              do: 'Read the interest cell',
              see: 'The sheet says month 1 interest is $14,820.00 on a $228,000 loan at 6.5%. The payment is only $1,441.12, so interest cannot be bigger than the payment.',
            },
            {
              do: 'Test it by hand',
              ask: 'What should month 1 interest be?',
              replies: ['$1,235.00', '$14,820.00', '$123.50'],
              right: 0,
              why: '$228,000 × 0.065 ÷ 12 = $1,235.00. The $14,820 is a full year of interest, which is what you get without the divide-by-12.',
            },
            {
              do: 'Find the formula',
              see: 'The cell holds =B5*B2. It should be =B5*B2/12, or the rate should be divided by 12 before it is used. Fixing one cell and copying down fixes every row.',
            },
            {
              do: 'Check the end of the table',
              ask: 'After the fix, what should the balance be after payment 360?',
              replies: ['About $228,000', 'Zero, or within a few cents', 'About $114,000'],
              right: 1,
              why: 'A full 30-year schedule ends at zero. A few cents of rounding is normal. A big leftover would mean another error.',
            },
          ],
          record: 'In your own words: how did the hand check show where the error was?',
          after: 'The error was one missing divide-by-12. One check found it, because you knew what the answer should look like.',
        },
      },
      { say: 'Next, stress tests. Your sheet gives one answer for one set of inputs. Real life changes the inputs.' },
      {
        say: 'Try the rate up half a point, the price up ten percent, and the income down. See which one hurts most.',
        board: {
          title: 'Stress tests',
          lines: [
            'Rate +0.5 point: how much more is the payment?',
            'Price +10%: does the ratio still hold?',
            'Income −10%: do you still qualify?',
            'Taxes and insurance +15%',
            'Write down the first test that breaks the plan',
          ],
        },
      },
      {
        solve: {
          title: 'A half point more',
          prompt: 'The loan is $228,000. At 6.5% the payment is $6.321 per $1,000. At 7.0% it is $6.653 per $1,000. How much more is the monthly payment at 7.0%?',
          answer: 75.7,
          tolerance: 1,
          unit: 'dollars a month',
          hints: [
            'Subtract the two per-$1,000 figures, then multiply by 228.',
            '(6.653 − 6.321) × 228.',
          ],
          solution: '6.653 − 6.321 = 0.332 per $1,000. × 228 = $75.70 a month, about $908 a year.',
          after: 'About seventy-six dollars a month for a half point. Put that in your file.',
        },
      },
      {
        solve: {
          title: 'Does the ratio still hold?',
          prompt: 'At 7.0%, P&I is $1,516.89. Add $480 for taxes and insurance and $133 for mortgage insurance. Gross income is $7,500 a month. What is the front-end ratio now?',
          answer: 28.4,
          tolerance: 0.2,
          unit: '%',
          hints: [
            'Total housing = 1,516.89 + 480 + 133.',
            '$2,129.89 ÷ $7,500.',
          ],
          solution: '$1,516.89 + $480 + $133 = $2,129.89. ÷ $7,500 = 0.284, or 28.4%. That is just over the 28% guideline, so the plan is tight at 7%.',
          after: 'Twenty-eight four, just over the guideline. So the plan is fragile. That is what the file is for.',
        },
      },
      { say: 'Write down what you find. If a half point breaks the plan, say so, and say what you would change: a smaller price, more down or less debt.' },
      {
        say: 'Here is a table you can copy into your sheet to keep the tests tidy.',
        board: {
          title: 'A stress-test table',
          lines: [
            'Case | Payment | Front-end | Back-end | Holds?',
            'Base | ______ | ______ | ______ | yes / no',
            'Rate +0.5 | ______ | ______ | ______ | yes / no',
            'Price +10% | ______ | ______ | ______ | yes / no',
            'Income −10% | ______ | ______ | ______ | yes / no',
          ],
        },
      },
      { say: 'Fill every cell, even when it passes. A row of yeses is a result too, and it tells a reader how much room you have.' },
      {
        check: {
          ask: 'Your stress test shows the plan breaks at 7.0%. What is the best thing to put in the file?',
          replies: [
            'Nothing, hide the failing case',
            'The failing case, and what you would change to fix it',
            'Only the best case',
            'A note saying rates never rise',
          ],
          right: 1,
          why: 'A file is useful because it is honest. The failing case shows the real risk, and your fix shows you thought it through.',
        },
      },
      { say: 'Last, a second pair of eyes. Ask someone you trust to read your file: a friend, a parent, a teacher, or a real lender or agent if you know one.' },
      { say: 'Give them one job: find anything unclear or wrong. Do not ask for approval. Ask what confused them, then fix what they point at.' },
      {
        note: {
          prompt: 'In your own words: write the three checks you ran on your own sheet, and the one stress test that mattered most.',
          example: 'I checked month 1 interest by hand, that the balance ends at zero, and that the payment matches a calculator. The half-point test mattered most.',
        },
      },
      { pause: 'Any questions? Next time you finish the file and learn to show it. Bring your best questions about what you found.' },
    ],
    recap: [
      'Run sanity checks: month 1 interest by hand, balance ends at zero, principal adds up to the loan, a calculator agrees.',
      'A missing divide-by-12 is the classic error. Find an error by testing a cell against what it should be.',
      'Stress-test the rate, price, income and taxes. Report the case that breaks the plan and what you would change.',
      'Ask a real person to find what is unclear, then fix it. Honest files are the useful ones.',
    ],
    words: [
      { term: 'sanity check', means: 'a quick test that shows whether a result is in a sensible range' },
      { term: 'stress test', means: 'trying worse inputs to see whether a plan still works' },
      { term: 'sensitivity', means: 'how much an answer changes when one input changes' },
      { term: 'peer review', means: 'having another person check your work' },
      { term: 'rounding', means: 'shortening a number, which can leave small differences' },
    ],
    homework: {
      deed: 'Project step 3: check your sheet and run three stress tests',
      how: '1) Run these checks on your sheet and write each result: month 1 interest by hand, balance reaches zero, principal adds to the loan, calculator agrees. 2) Fix anything that fails. 3) Run three stress tests: rate +0.5 point, price +10%, income −10%. Write the payment and ratio for each. 4) Ask one person to read your file and tell you what is unclear. 5) Save a "Checks" tab with the results.',
      link: 'https://www.consumerfinance.gov/owning-a-home/',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 're201-16',
    title: 'Your project: finish it, show it and what comes next',
    minutes: 13,
    goals: [
      'Write a one-page summary of your file that a person can use',
      'Name the project honestly on a résumé or in an interview',
      'Say what to learn next in real estate finance',
    ],
    steps: [
      {
        say: 'You have a working file, checked and stress-tested. Today you finish it, learn to show it, and look at where it can take you.',
        board: {
          title: 'Project Step 4: Finish and Show',
          lines: [
            'The one-page summary',
            'Showing it to a person',
            'Naming it on a résumé',
            'What to learn next',
          ],
        },
      },
      { say: 'The summary is what most people will read. Nobody will open your tabs. They will read one page, and if it is clear, they may ask for more.' },
      {
        say: 'A good summary answers four questions, in this order. Copy them down.',
        board: {
          title: 'The one-page summary',
          lines: [
            '1. What is the goal, and the price range?',
            '2. What payment and cash does it need?',
            '3. What did the stress tests show?',
            '4. What is the next step, and by when?',
            'State your assumptions in one line',
          ],
        },
      },
      { say: 'Use real numbers, with the assumptions beside them. A reader should know the rate, the term and the date you used, since rates change.' },
      {
        solve: {
          title: 'Numbers for the summary',
          prompt: 'For the sample loan of $228,000 at 6.5% for 30 years, how much of the first payment is interest? A reader will want to see this line.',
          answer: 1235,
          unit: 'dollars',
          hints: [
            'Interest = balance × annual rate ÷ 12.',
            '$228,000 × 0.065 ÷ 12.',
          ],
          solution: '$228,000 × 0.065 = $14,820 a year. ÷ 12 = $1,235. Of the $1,441.12 payment, $206.12 reduces the balance.',
          after: 'Twelve thirty-five. A summary that shows this teaches the reader something.',
        },
      },
      { say: 'Keep the tone plain and honest. This is a plan, not a promise. Say what you would do if the numbers got worse.' },
      {
        check: {
          ask: 'Which opening sentence is best for the summary?',
          replies: [
            'I will definitely buy a house in five years.',
            'A $240,000 target at 6.5%: about $2,054 a month and $19,200 cash',
            'Real estate is a great investment.',
            'This file is long and detailed.',
          ],
          right: 1,
          why: 'It states the target, the assumptions, the payment and the cash needed, in numbers a reader can check. The others make claims or say nothing.',
        },
      },
      { say: 'Now write it. Aim for a page, about a hundred words to start. Use your own numbers, or the sample ones if you are still gathering yours.' },
      {
        code: {
          kind: 'write',
          title: 'Your one-page summary',
          prompt: 'Write the summary of your readiness file: the target and assumptions, the payment and cash needed, what the stress tests showed, and your next step. Use real numbers.',
          starter: 'I looked at some homes and ran some numbers.',
          tests: [
            { name: '70 to 180 words', words: [70, 180] },
            { name: 'Uses at least four numbers or dollar figures', count: '\\$?\\d[\\d,.]*%?', min: 4 },
            { name: 'States an assumption', uses: 'assum|as of|at a rate|based on', flags: 'i' },
            { name: 'Mentions the stress test', uses: 'stress|if (the )?rate|rises?|half a point|\\+0\\.5', flags: 'i' },
            { name: 'Names a next step', uses: 'next|plan to|will', flags: 'i' },
            { name: 'Does not promise an outcome', lacks: 'guarantee|definitely|for sure|can.t lose', flags: 'i' },
            { name: 'Four or more sentences', sentences: [4, null] },
          ],
          hints: [
            'First sentence: the target price, the down payment, the rate and the date. Then the payment and the cash needed.',
            'Then the stress test result in one sentence, and last the next step: save $450 a month, check credit, and look again in six months.',
          ],
          solution: 'My target is a $240,000 home with 5% down, assuming a 6.5% rate on a 30-year loan as of this month. The payment would be about $2,054 with taxes and insurance, and I would need about $19,200 in cash for the down payment and closing costs. A stress test at 7.0% raises the payment by about $76 a month and pushes my housing ratio just over 28%, so the plan is tight. My next step is to save $450 a month, pay down one debt, and rebuild this file in six months.',
          review: 'The professor looks for: a clear target with assumptions, real numbers, the stress test result, and a concrete next step with no promises.',
          after: 'That page is something a lender, a parent or a future you can use. Keep it with the file.',
        },
      },
      { say: 'Show the file to a person. A real conversation will teach you more than another hour alone. Ask what they would check, and thank them.' },
      {
        say: 'On a résumé, be honest about what it is. A personal project is a fine thing to list, as long as you call it that.',
        board: {
          title: 'Naming it honestly',
          lines: [
            'Résumé: Home-loan readiness model (personal project)',
            '   Built a spreadsheet to compute payments, DTI and',
            '   amortization, and stress-tested rate and price changes.',
            'Say "personal project" so no one thinks it was a job',
            'Be ready to explain every number in it',
          ],
        },
      },
      { say: 'In an interview, tell it as a short story. What question did you ask, what did you build, what did you find, and what would you improve?' },
      { say: 'You can say: I checked my sheet by hand, found one mistake, and my stress test showed the plan was tight at 7%. That shows you check your work.' },
      {
        say: 'What to learn next. Each step opens a door, and each has real rules for your state.',
        board: {
          title: 'Where this leads',
          lines: [
            'RE 202: contracts and law, the other half of a deal',
            'RE 203: how a home’s value is found',
            'RE 301: leases, NOI and investment math',
            'A state real estate license: course and exam',
            'A loan originator license (NMLS): check your state',
          ],
        },
      },
      { say: 'Licenses differ by state, so check your state’s real estate commission and the NMLS. Don’t take applications or negotiate loans for pay unlicensed.' },
      {
        check: {
          ask: 'A friend asks which loan she should take. You have finished this class but hold no license. What is the right response?',
          replies: [
            'Tell her which one, since you know the math',
            'Show her how to compare, and suggest she talk to a licensed lender',
            'Pick one at random',
            'Say loans are all the same',
          ],
          right: 1,
          why: 'Teaching a friend how to compare is fine. Taking applications or negotiating terms for others needs a U.S. license, and a licensed lender can quote her real loans.',
        },
      },
      {
        explain: {
          ask: 'Explain in your own words what you built, what it showed and what you would improve.',
          look: ['spreadsheet', 'payment', 'stress', 'assumptions', 'improve'],
          model: 'I built a spreadsheet that finds the payment, the cash I need and my debt ratios for a price range. The stress tests showed the plan is tight if the rate rises. I would improve it by saving more and cutting a debt, and by rebuilding it with fresh numbers.',
        },
      },
      { pause: 'Any questions? You have done real work. Tell me one thing in your file you are proud of, and what you would do differently.' },
    ],
    recap: [
      'A one-page summary answers: the goal and price, the payment and cash needed, what the stress tests showed, and the next step.',
      'State your assumptions with the numbers, since rates and prices change. Make a plan, not a promise.',
      'Name the project honestly as a personal project on a résumé. Be ready to explain every number.',
      'Next: RE 202, 203 and 301, then licensing. Check your state’s rules. Never take applications or negotiate loans for others unlicensed.',
    ],
    words: [
      { term: 'summary page', means: 'a one-page overview of a longer piece of work' },
      { term: 'assumption', means: 'a stated condition your numbers depend on' },
      { term: 'portfolio', means: 'a small collection of your work you can show to others' },
      { term: 'personal project', means: 'work you did on your own, listed honestly as such' },
      { term: 'next step', means: 'the one thing to do after finishing a plan' },
    ],
    homework: {
      deed: 'Project step 4: finish the summary page and show it to someone',
      how: '1) Write your one-page summary with the four parts: goal, payment and cash, stress test, next step. 2) Put your assumptions on it with the date. 3) Write one résumé line for the project, labeled a personal project. 4) Show the file to one person and write down their questions. 5) Save everything in your Home-Loan File folder and make a copy somewhere safe. Show a person the summary page only, with no account or Social Security numbers on it.',
      link: 'https://www.nmlsconsumeraccess.org',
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
  {
    ask: 'A buyer takes a $180,000 loan at 7.2% a year, 30 years. What is the interest part of the first monthly payment?',
    replies: ['$12,960', '$90', '$1,080', '$1,296'],
    right: 2,
    why: 'Monthly interest is the balance times the annual rate divided by 12: $180,000 × 0.072 ÷ 12 = $1,080. Using the whole year’s rate gives $12,960.',
  },
  {
    ask: 'A borrower wants extra money each month to cut the loan faster. What should she make sure of?',
    replies: [
      'The servicer applies the extra to principal, and the loan has no prepayment penalty',
      'The extra is sent as a second payment to the lender’s other office',
      'The extra is always applied to next month’s interest',
      'Extra payments never change the payoff date',
    ],
    right: 0,
    why: 'Extra money only helps if it reduces principal. Tell the servicer to apply it that way, and check the note for a prepayment penalty.',
  },
  {
    ask: 'A buyer earns $6,000 a month gross and has $500 of other monthly debts. Under the 28/36 guideline, what is the most she should plan to pay for housing?',
    replies: ['$1,680', '$2,160', '$1,160', '$1,660'],
    right: 3,
    why: '28% of $6,000 is $1,680. 36% is $2,160, less $500 of debts is $1,660. Both limits must hold, so the lower, $1,660, rules.',
  },
  {
    ask: 'A buyer takes an FHA loan with a base loan of $200,000. The upfront mortgage insurance premium is 1.75% of the base loan. How much is it?',
    replies: ['$350', '$3,500', '$35,000', '$1,750'],
    right: 1,
    why: '1.75% of $200,000 is $3,500. It is usually added to the loan, so the buyer pays interest on it too.',
  },
  {
    ask: 'The contract price is $250,000 and the buyer borrows 90%. The appraisal is $240,000, and the loan is 90% of the lower value. How much more cash does the buyer need if the price stays?',
    replies: ['$9,000', '$10,000', '$24,000', '$0'],
    right: 0,
    why: 'The loan falls from 90% of $250,000 ($225,000) to 90% of $240,000 ($216,000). The $9,000 difference must come from the buyer.',
  },
  {
    ask: 'A discount point costs $2,400 and lowers the payment by $40 a month. How long until the buyer breaks even?',
    replies: ['24 months', '40 months', '96 months', '60 months'],
    right: 3,
    why: 'Break-even is cost divided by the monthly saving: $2,400 ÷ $40 = 60 months. The point pays off only if the loan is kept longer than that.',
  },
  {
    ask: 'A buyer makes a $20,000 down payment. Closing costs are $6,000 and she has already paid $5,000 in earnest money. What cash is due at closing?',
    replies: ['$26,000', '$31,000', '$21,000', '$20,000'],
    right: 2,
    why: 'Add down payment and closing costs: $26,000. Subtract the $5,000 already paid. $21,000 is due at the table.',
  },
  {
    ask: 'On the Closing Disclosure, the lender’s own origination charge is $400 higher than on the Loan Estimate, with no change in the loan. What is the proper response?',
    replies: [
      'It is allowed, since fees always rise',
      'The buyer must pay it or the loan fails',
      'Ask the lender to correct it, because this charge may not rise',
      'It is allowed if the buyer is told on closing day',
    ],
    right: 2,
    why: 'The lender’s own origination charges are in the zero-tolerance group. If one rises, the lender must cure the excess, usually with a credit or refund.',
  },
  {
    ask: 'The day before closing, an email arrives with new wiring instructions for the title company. What should the buyer do?',
    replies: [
      'Reply to the email to confirm it',
      'Send the wire, since the deadline is tomorrow',
      'Forward it to a friend',
      'Call the title company on a number found independently, and confirm before sending',
    ],
    right: 3,
    why: 'Fake wiring emails cost buyers whole down payments. A reply reaches the criminal. Verify by phone, using a number from the company’s own website or earlier paperwork.',
  },
  {
    ask: 'A buyer compares two loan estimates for five years. One has the lower payment but a $3,000 point. What is the best way to decide?',
    replies: [
      'Pick the lowest payment',
      'Compare net cost, total paid minus principal paid off, for the years she will keep the loan',
      'Pick the loan with the most fees, since it must be better',
      'Pick the higher rate to be safe',
    ],
    right: 1,
    why: 'The payment alone leaves out the point. Net cost over the time she stays, with principal paid off counted as equity, shows what each loan really costs.',
  },
];
