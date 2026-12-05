// HCA 302 — Healthcare Finance. Professor Chidinma Ezeigwe, the Stewardship
// Room in the Commonweal Hall at Heartsease (stations: the demonstration table,
// the whiteboard wall; Winston the hospital controller). Reading a nonprofit
// hospital's balance sheet, statement of operations and cash flows, with three
// working ratios; gross charges to net revenue, payer mix, margin and what
// nonprofit status means; a department budget, FTEs, flex budgets and
// variances; pricing, contracts, break-even and a capital purchase by payback
// and the time value of money. One practice hospital, Millbrook, runs through
// the class (figures in millions). United States practice, as it is today. The
// shape of a lesson is in ./index.js.

const PAUSE = 'Any questions so far? Ask me anything — hold V to talk, or type it.';

export const LESSONS = [
  // ───────────────────────────────────────────────────────────── Lesson 1
  {
    id: 'hca302-1',
    title: 'Reading a hospital’s financial statements',
    minutes: 13,
    goals: [
      'Find assets, liabilities and net assets on a hospital’s balance sheet',
      'Read operating income off its statement of operations',
      'Work three ratios: current ratio, days in receivables and days cash on hand',
    ],
    steps: [
      {
        say: 'Welcome back to the Stewardship Room, and to HCA 302. You know debits and credits from accounting. Today you read a hospital’s numbers.',
        board: {
          title: 'HCA 302 · Lesson 1: The Statements',
          lines: [
            'Balance sheet: what it owns and owes on one day',
            'Statement of operations: a year’s revenue and expenses',
            'Cash flows: where the cash came from and went',
            'Three ratios that tell you how healthy it is',
          ],
        },
      },
      { say: 'We’ll use one practice hospital all term: Millbrook Community Hospital, a nonprofit. Every figure today is in millions of dollars.' },
      {
        say: 'Start with the balance sheet. It is a snapshot. The equation is the one you know, with one change in the last word.',
        board: {
          title: 'Millbrook · Balance sheet ($ millions)',
          lines: [
            'Cash 30 · Patient receivables, net 24 · Supplies, other 6',
            'Current assets 60 · Buildings and equipment, net 140',
            'TOTAL ASSETS 200',
            'Current liabilities 40 · Long-term debt 75 → 115',
            'NET ASSETS 85 (assets − liabilities)',
          ],
        },
      },
      { say: 'A company has owners’ equity. A nonprofit has no owners, so the leftover is net assets: 200 − 115 = 85. It is the hospital’s cushion.' },
      { say: 'Patient receivables are what patients and insurers owe but haven’t paid. They are “net” because we already subtracted what we don’t expect to collect.' },
      {
        say: 'Now the statement of operations. It is the income statement, for a year. Read it from the top.',
        board: {
          title: 'Millbrook · Operations ($ millions)',
          lines: [
            'Net patient service revenue 180 · Other revenue 10 → 190',
            'Salaries and benefits 105 · Supplies 40 · Other 30',
            'Depreciation 8 · Interest 4 → expenses 187',
            'OPERATING INCOME 190 − 187 = 3',
            'Investment income 5 → excess of revenues over expenses 8',
          ],
        },
      },
      { say: 'Notice that salaries and benefits are more than half of expenses. That is true in most hospitals, and it is why a schedule is a money decision.' },
      { say: 'Operating income is what the hospital earned from caring for patients. The investment income below it comes from the cushion, not from care.' },
      {
        check: {
          ask: 'A hospital’s total assets are $300 million and its liabilities are $180 million. What are its net assets?',
          replies: ['$480 million', '$120 million', '$180 million', '$300 million'],
          right: 1,
          why: 'Assets − liabilities = net assets: 300 − 180 = 120. Adding them would double count. Net assets is what remains if every debt were paid.',
        },
      },
      {
        say: 'Now three ratios. They turn a page of numbers into a verdict. Copy them down, with Millbrook’s own answers beside each.',
        board: {
          title: 'Three ratios',
          lines: [
            'Current ratio = current assets ÷ current liabilities',
            'Millbrook: 60 ÷ 40 = 1.5',
            'Days in receivables = net receivables ÷ (revenue ÷ 365)',
            'Millbrook: 24 ÷ (180 ÷ 365) = 24 ÷ 0.493 ≈ 49 days',
            'Days cash = cash ÷ ((expenses − depreciation) ÷ 365)',
          ],
        },
      },
      { say: 'Current ratio asks: can it pay this year’s bills? Above 1 means yes. Days in receivables asks how long it waits to be paid: 49 here. Lower is better.' },
      {
        check: {
          ask: 'A hospital’s current ratio is 0.8. What does that say?',
          replies: ['It is very safe', 'Its debts are all paid', 'Its current assets don’t cover this year’s bills', 'It earned an 80% margin'],
          right: 2,
          why: 'Below 1 means current liabilities exceed current assets. The hospital may need to borrow, sell something or delay payments. It is a warning, not yet a failure.',
        },
      },
      { say: 'Days cash on hand asks how long it could run with no money coming in. Depreciation is a non-cash expense, so we take it out of the daily cost.' },
      {
        solve: {
          title: 'Days cash on hand',
          prompt: 'Millbrook has $30 million in cash. Its operating expenses are $187 million, of which $8 million is depreciation. Find days cash on hand, to the nearest day.',
          answer: 61,
          tolerance: 1,
          unit: 'days',
          hints: [
            'Subtract the non-cash depreciation: 187 − 8 = 179 million a year in cash expenses.',
            'Divide by 365 for a day: 179 ÷ 365 ≈ 0.49 million a day.',
            'Cash ÷ daily expenses: 30 ÷ 0.49 ≈ 61.',
          ],
          solution: 'Cash expenses = 187 − 8 = $179 million a year. Per day = 179 ÷ 365 = $0.4904 million. Days cash = 30 ÷ 0.4904 ≈ 61 days. Millbrook could pay its bills for about two months with no new money.',
          after: 'Sixty-one days. Boards watch this number. Lenders often put a minimum in the loan agreement.',
        },
      },
      {
        lab: {
          title: 'Why cash isn’t income',
          at: 1,
          intro: 'Come to the whiteboard wall. Winston has the cash flow statement next to the operations statement. They tell different stories.',
          steps: [
            {
              do: 'Start with the excess of revenues over expenses',
              see: 'Winston writes 8: Millbrook’s year-end surplus from the statement of operations. It is an accounting figure, not a pile of cash.',
            },
            {
              do: 'Add back the non-cash expense',
              ask: 'Depreciation of $8 million was subtracted but no cash left. Roughly how much cash did operations produce (ignoring receivables and payables)?',
              replies: ['$0 million', '$8 million', '$16 million'],
              right: 2,
              why: 'The surplus of 8 plus the 8 of depreciation that never left the bank is about 16. Depreciation lowers income but not cash. That is why cash flow and income differ.',
            },
            {
              do: 'Subtract the new equipment',
              see: 'Winston writes “Investing: −14.” Millbrook bought a new monitor system and a roof, paid in cash. Buying equipment is not an expense that year. It shows up here.',
            },
            {
              do: 'Subtract the loan repayment',
              ask: 'Millbrook repaid $5 million of debt. Which section of the cash flow statement holds that?',
              replies: ['Operating activities', 'Investing activities', 'Financing activities'],
              right: 2,
              why: 'Operating is the daily business, investing is buying or selling long-lived assets, and financing is borrowing and repaying debt. Debt repayment is financing.',
            },
          ],
          record: 'In your own words: why can a hospital show a surplus and still run short of cash?',
          after: 'A surplus on paper can still be a cash crunch, because of equipment bought and debt repaid. Watch both statements.',
        },
      },
      {
        explain: {
          ask: 'In your own words: what do the current ratio, days in receivables and days cash each tell a board?',
          look: ['bills', 'collect', 'days', 'cash'],
          model: 'The current ratio says whether short-term assets cover short-term bills. Days in receivables says how long it takes to collect what is owed. Days cash says how long the hospital could run on cash alone.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: where Millbrook’s revenue comes from, and what “nonprofit” does and does not mean.' },
    ],
    recap: [
      'A balance sheet shows assets, liabilities and net assets on one day. A nonprofit has net assets, not owners’ equity.',
      'The statement of operations shows revenue minus expenses: operating income from care, then investment income below it.',
      'Current ratio = current assets ÷ current liabilities. Days in receivables and days cash on hand both divide by a day’s revenue or cash cost.',
      'Surplus is not cash. Depreciation is subtracted but not paid; equipment and debt payments hit cash but not income.',
    ],
    words: [
      { term: 'net assets', means: 'a nonprofit’s assets minus its liabilities, the counterpart of owners’ equity' },
      { term: 'current ratio', means: 'current assets divided by current liabilities; above 1 means it can cover this year’s bills' },
      { term: 'days in receivables', means: 'net receivables divided by a day’s revenue: how long it takes to be paid' },
      { term: 'days cash on hand', means: 'cash divided by a day’s cash expenses: how long the hospital could run with no income' },
      { term: 'operating income', means: 'revenue from operating the hospital minus operating expenses' },
      { term: 'depreciation', means: 'a non-cash expense spreading an asset’s cost over its useful life' },
      { term: 'cash flow statement', means: 'a report of cash from operating, investing and financing activities' },
    ],
    homework: {
      deed: 'Pull a real hospital’s financial summary and find three numbers',
      how: 'Search “[a hospital near you] Form 990” on ProPublica’s Nonprofit Explorer. Find total revenue, total expenses and net assets. Compute revenue minus expenses, and say in two sentences whether it earned a surplus.',
      link: 'https://projects.propublica.org/nonprofits/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 2
  {
    id: 'hca302-2',
    title: 'Revenue, margins and nonprofit status',
    minutes: 13,
    goals: [
      'Trace a bill from gross charges to the net revenue the hospital keeps',
      'Compute a weighted payment from a payer mix, and an operating margin',
      'Explain what nonprofit status means, including charity care',
    ],
    steps: [
      {
        say: 'Last time: the statements. Today: the top line. Where does Millbrook’s $180 million of patient revenue actually come from?',
        board: {
          title: 'Lesson 2: Revenue and Margins',
          lines: [
            'Gross charges to net revenue',
            'Payer mix: who pays, and how much each pays',
            'Margin: what is left, as a percent',
            'What “nonprofit” means',
          ],
        },
      },
      { say: 'Every hospital keeps a price list called the chargemaster. A chest X-ray might be listed at $400. Almost nobody pays that.' },
      { say: 'Medicare pays its own set rate. An insurer pays a negotiated rate. The gap between list price and what is allowed is the contractual adjustment.' },
      {
        say: 'Watch one claim go down the stairs from list price to cash.',
        board: {
          title: 'One claim, down the stairs',
          lines: [
            'Gross charge (the list price): $10,000',
            'Contractual adjustment: −$6,200',
            'Net patient revenue (allowed amount): $3,800',
            'Insurer pays $3,040, patient owes $760',
            'Revenue is $3,800, not $10,000',
          ],
        },
      },
      { say: 'Millbrook’s gross charges were about $600 million. After contractual adjustments, its net patient revenue was $180 million. List price is not revenue.' },
      { say: 'Now payer mix. Different payers pay different rates for the same service. So who your patients are changes your revenue, whatever the volume.' },
      {
        say: 'Here is how to turn a mix into one number: weight each payer’s rate by its share of patients.',
        board: {
          title: 'Weighted payment',
          lines: [
            'Payments for one procedure: Medicare $8,000',
            'Medicaid $6,000 · Commercial $12,000',
            'Mix: Medicare 40% · Medicaid 20% · Commercial 40%',
            '0.40×8,000 + 0.20×6,000 + 0.40×12,000',
            '= 3,200 + 1,200 + 4,800 = $9,200 average',
          ],
        },
      },
      {
        solve: {
          title: 'The average payment',
          prompt: 'A procedure pays $9,000 from Medicare, $5,000 from Medicaid and $13,000 from commercial insurance. The mix is 50% Medicare, 20% Medicaid and 30% commercial. What is the average payment?',
          answer: 9400,
          unit: 'dollars',
          accept: ['$9,400', '9400.00'],
          hints: [
            'Multiply each rate by its share: 0.50 × 9,000, 0.20 × 5,000, 0.30 × 13,000.',
            'That gives 4,500, 1,000 and 3,900.',
            'Add them: 4,500 + 1,000 + 3,900.',
          ],
          solution: 'Medicare: 0.50 × 9,000 = 4,500. Medicaid: 0.20 × 5,000 = 1,000. Commercial: 0.30 × 13,000 = 3,900. Total = $9,400. The shares add to 100%, so this is the weighted average.',
          after: 'Move ten points of the mix from commercial to Medicaid and watch the average fall. That is why payer mix matters as much as volume.',
        },
      },
      {
        check: {
          ask: 'Patients shift: fewer commercially insured, more on Medicaid, same volume. What happens to the hospital’s average payment?',
          replies: ['It rises', 'It falls', 'It stays the same', 'It cannot be known without the volume'],
          right: 1,
          why: 'Medicaid usually pays less than commercial insurance, so more Medicaid patients pull the weighted average down. The volume is unchanged here, so the answer follows from the mix alone.',
        },
      },
      {
        check: {
          ask: 'A hospital lists $20,000 of gross charges for a stay. Contractual adjustments are $14,000. What is the net patient revenue?',
          replies: ['$20,000', '$14,000', '$6,000', '$34,000'],
          right: 2,
          why: 'Net revenue is the list price minus the contractual adjustment: 20,000 − 14,000 = 6,000. The $14,000 is the part never expected to be collected.',
        },
      },
      {
        say: 'Now margin. It is the portion of every revenue dollar left after expenses. Copy the formula and Millbrook’s.',
        board: {
          title: 'Margin',
          lines: [
            'Operating margin = operating income ÷ operating revenue',
            'Millbrook: 3 ÷ 190 = 1.6%',
            'Total margin = excess of revenues over expenses ÷ all revenue',
            'Millbrook: 8 ÷ (190 + 5) = 4.1%',
            'Thin margins are common: often only a few percent.',
          ],
        },
      },
      {
        solve: {
          title: 'Operating margin',
          prompt: 'A hospital has $250 million in operating revenue and $245 million in operating expenses. What is its operating margin, in percent?',
          answer: 2,
          unit: '%',
          accept: ['2%', '2.0'],
          hints: [
            'Operating income is revenue minus expenses: 250 − 245.',
            'Divide the $5 million by the $250 million of revenue.',
          ],
          solution: 'Operating income = 250 − 245 = $5 million. Margin = 5 ÷ 250 = 0.02 = 2%. Two cents of every revenue dollar is left after paying for care.',
          after: 'Two percent. That small cushion has to pay for new equipment, buildings and a bad year.',
        },
      },
      { say: 'So what does nonprofit mean? Millbrook has no owners, and no one takes its profit home. Surplus stays and is spent on the hospital.' },
      {
        say: 'Here is the bargain a nonprofit makes with the public. Copy it down.',
        board: {
          title: 'Nonprofit status (501(c)(3))',
          lines: [
            'No owners or shareholders; surplus is reinvested',
            'Exempt from federal income tax; donors may deduct gifts',
            'Often exempt from property tax (varies by state)',
            'In return: community benefit, and a financial aid policy',
            'Reported to the IRS each year on Form 990',
          ],
        },
      },
      { say: 'It still needs a margin. “No margin, no mission.” A hospital must replace a CT scanner every several years and repay its bonds.' },
      { say: 'Federal law requires a nonprofit hospital to have a written financial assistance policy and to assess community health needs every three years.' },
      {
        lab: {
          title: 'Charity care or bad debt?',
          at: 0,
          intro: 'Come to the demonstration table. Winston has two unpaid bills here. They look alike. The accounting treats them differently.',
          steps: [
            {
              do: 'Read the first unpaid bill',
              see: 'A mother of three, income below the hospital’s aid limit, received emergency care. Her aid application was approved. The hospital does not bill her.',
            },
            {
              do: 'Name the first',
              ask: 'The hospital provided care it never expected to be paid for, under its aid policy. What is this?',
              replies: ['Bad debt', 'Charity care', 'A contractual adjustment'],
              right: 1,
              why: 'Charity care is care given free or at reduced charge to patients who qualify under the financial assistance policy. The hospital never expected payment, so it isn’t counted as revenue.',
            },
            {
              do: 'Read the second unpaid bill',
              see: 'A patient with a good income and insurance got a bill for his share and just never paid it. Collection letters went out. The balance sits unpaid.',
            },
            {
              do: 'Name the second',
              ask: 'The patient could pay, but didn’t. How is that classified?',
              replies: ['Charity care', 'Bad debt', 'A donation'],
              right: 1,
              why: 'Bad debt is an amount the patient was expected to pay but didn’t. The difference between the two is ability to pay, and the hospital’s intent when it provided the service.',
            },
          ],
          record: 'In your own words: how are charity care and bad debt different?',
          after: 'Charity care is mission. Bad debt is a collection failure. Today much bad debt is netted out of revenue, but the idea is the same.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what is the difference between a hospital’s gross charges and its net patient revenue?',
          example: 'Gross charges are the list prices. Net revenue is what the hospital is allowed to collect after contractual adjustments with Medicare and insurers. The gap can be most of the list price.',
        },
      },
      { pause: PAUSE },
      { say: 'Next time: you take the keys. A budget for one department, and how to explain it when the real numbers don’t match.' },
    ],
    recap: [
      'Gross charges are list prices. Contractual adjustments reduce them to net patient revenue, the amount the hospital is actually allowed to collect.',
      'Payer mix sets the average payment: weight each payer’s rate by its share of patients.',
      'Operating margin = operating income ÷ operating revenue. Small margins are common, and they fund equipment and a cushion.',
      'A nonprofit has no owners and keeps its surplus. It gets tax exemption in return for community benefit, including charity care.',
    ],
    words: [
      { term: 'chargemaster', means: 'a hospital’s list of prices for every service, before any payer’s adjustment' },
      { term: 'contractual adjustment', means: 'the difference between the list price and the amount a payer’s contract allows' },
      { term: 'payer mix', means: 'the share of a hospital’s patients covered by each payer: Medicare, Medicaid, commercial, self-pay' },
      { term: 'operating margin', means: 'operating income as a percent of operating revenue' },
      { term: 'charity care', means: 'care given free or at reduced charge to patients who qualify, never expected to be paid' },
      { term: 'bad debt', means: 'an amount a patient was expected to pay but did not' },
      { term: 'community benefit', means: 'what a nonprofit hospital gives back in exchange for its tax exemption' },
    ],
    homework: {
      deed: 'Find a real hospital’s financial assistance policy and summarize it',
      how: 'Search “[a hospital near you] financial assistance policy.” Every nonprofit hospital must post it. Write down the income limit as a percent of the federal poverty level, what discount applies, and how a patient applies. Five lines.',
      link: 'https://www.irs.gov/charities-non-profits/financial-assistance-policy-and-emergency-medical-care-policy-section-501r4',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 3
  {
    id: 'hca302-3',
    title: 'Budgeting a department and variance analysis',
    minutes: 13,
    goals: [
      'Build a department’s labor budget from FTEs, wages and benefits',
      'Separate a variance caused by volume from one caused by spending',
      'Say whether a variance is favorable or unfavorable and ask why',
    ],
    steps: [
      {
        say: 'Now you take a department. A budget is a plan with numbers on it. It starts from a guess about how busy you’ll be.',
        board: {
          title: 'Lesson 3: Budgets and Variances',
          lines: [
            '1. Forecast the volume',
            '2. Staff it: hours, FTEs, wages, benefits',
            '3. Add supplies and other costs',
            '4. Compare actual to plan; explain the gaps',
          ],
        },
      },
      { say: 'Winston is sketching one right now. Volume comes first. A clinic that sees 1,000 visits a month and one that sees 1,200 need different plans.' },
      { say: 'Labor is the big line. Managers think in FTEs: full-time equivalents. One FTE is 2,080 paid hours a year, which is 40 hours for 52 weeks.' },
      {
        say: 'To budget the labor, multiply it out. Then add benefits, which are a percent on top of wages.',
        board: {
          title: 'Labor budget',
          lines: [
            '1 FTE = 2,080 paid hours a year',
            'Wages = FTEs × 2,080 × hourly rate',
            'Add benefits: wages × (1 + benefit rate)',
            'Example: 2 FTE × 2,080 × $30 = $124,800',
            'With 25% benefits: $124,800 × 1.25 = $156,000',
          ],
        },
      },
      {
        solve: {
          title: 'Budget the nurses',
          prompt: 'A clinic budgets 3 FTE nurses at $40 an hour. Benefits add 25% on top of wages. What is the annual labor budget for the nurses?',
          answer: 312000,
          unit: 'dollars',
          accept: ['$312,000', '312000.00'],
          hints: [
            'Hours: 3 FTE × 2,080 = 6,240 hours.',
            'Wages: 6,240 × $40 = $249,600.',
            'Benefits are 25% on top: multiply by 1.25.',
          ],
          solution: 'Hours = 3 × 2,080 = 6,240. Wages = 6,240 × $40 = $249,600. With benefits: $249,600 × 1.25 = $312,000.',
          after: 'Notice the benefits were a quarter of the wage cost. People forget them, and the budget comes up short.',
        },
      },
      { say: 'Staffing follows volume through scheduling. A manager adds or cuts hours. Overtime for hourly staff generally costs time and a half past 40 a week.' },
      {
        check: {
          ask: 'A manager cuts one FTE paid $30 an hour. Benefits are 20% of wages. What is the annual saving?',
          replies: ['$62,400', '$31,200', '$2,080', '$74,880'],
          right: 3,
          why: '2,080 × $30 = $62,400 in wages. Add 20% for benefits: $74,880. Saving only the wages undercounts the benefit cost that goes away too.',
        },
      },
      { say: 'Supplies are different. They move with volume. See twice as many patients, use about twice the gloves. Labor, in the short run, mostly stays put.' },
      { say: 'The year goes by. Now compare. A variance is the actual minus the budget. Whether it is good depends on which line it is.' },
      {
        say: 'Favorable and unfavorable. Learn this, because people mix them up.',
        board: {
          title: 'Favorable or unfavorable?',
          lines: [
            'Expense: actual below budget → favorable',
            'Expense: actual above budget → unfavorable',
            'Revenue: actual above budget → favorable',
            'Revenue: actual below budget → unfavorable',
            'A variance is a question, not a verdict.',
          ],
        },
      },
      {
        check: {
          ask: 'A department’s supply budget was $50,000. It spent $46,000. What is that variance?',
          replies: ['$4,000 unfavorable', '$4,000 favorable', '$46,000 favorable', '$54,000 unfavorable'],
          right: 1,
          why: 'Spending below budget on an expense is favorable: 50,000 − 46,000 = 4,000. But ask why. Maybe efficiency, or maybe fewer patients, or maybe a needed supply wasn’t bought.',
        },
      },
      {
        check: {
          ask: 'Visits ran 20% over plan, and supplies per visit were exactly as budgeted. Against the flex budget, what is the spending variance?',
          replies: ['Zero: it matches the flex budget', 'A large unfavorable one', 'A large favorable one', 'It cannot be known'],
          right: 0,
          why: 'Supplies cost the planned amount for each visit, so actual equals the flex budget. The raw overage is all volume, and the manager did nothing wrong.',
        },
      },
      {
        say: 'Here’s the trap. Your clinic budgeted 1,000 visits. You saw 1,200. Supplies cost more. Is that bad spending?',
        board: {
          title: 'Supplies: budget vs actual',
          lines: [
            'Budget: 1,000 visits × $20 = $20,000',
            'Actual: 1,200 visits, $26,400 spent',
            'Raw variance: $6,400 over budget',
            'Part of it is just 200 extra visits',
            'Flex budget: what the budget would be at 1,200 visits',
          ],
        },
      },
      { say: 'The flex budget is the fix. Re-run it at the real volume: 1,200 × $20 = $24,000. That is what supplies should cost for that many visits.' },
      { say: 'Now two variances. Actual minus flex: $26,400 − $24,000 = $2,400. That is spending. Flex minus original budget: $4,000. That is volume.' },
      {
        solve: {
          title: 'Split the variance',
          prompt: 'Budget: 500 visits at $30 of supplies each ($15,000). Actual: 600 visits and $19,200 of supplies. What is the spending variance: actual minus the flex budget at 600 visits?',
          answer: 1200,
          unit: 'dollars (unfavorable)',
          accept: ['$1,200', '1200 unfavorable', '1,200 U'],
          hints: [
            'Flex budget: 600 visits × $30.',
            'That is $18,000. The actual was $19,200.',
            'Actual − flex = 19,200 − 18,000.',
          ],
          solution: 'Flex budget = 600 × $30 = $18,000. Spending variance = $19,200 − $18,000 = $1,200 unfavorable. The rest of the raw gap, $18,000 − $15,000 = $3,000, is volume: more visits. Total raw variance: $4,200.',
          after: 'Of $4,200 over, $3,000 was simply busier days. The real question is the $1,200.',
        },
      },
      {
        lab: {
          title: 'Explaining a variance to the CFO',
          at: 1,
          intro: 'Back to the whiteboard wall. Winston has a variance report. You must explain it to the CFO. Let’s do it the right way.',
          steps: [
            {
              do: 'Read the raw variance',
              see: 'Winston circles “Supplies: $6,400 over budget.” In a meeting, that line alone would sound like overspending.',
            },
            {
              do: 'Draw the flex budget',
              ask: 'Visits were 20% over plan. What should you do first?',
              replies: ['Cut next month’s supplies by 20%', 'Re-run the budget at the real volume', 'Ignore the variance'],
              right: 1,
              why: 'Compare actual spending to what the budget allows at the real volume. Otherwise you punish a busy department for being busy.',
            },
            {
              do: 'Read what is left',
              see: 'After flexing, $2,400 is left: about $2 more supplies per visit than planned. That is the number to explain, not $6,400.',
            },
            {
              do: 'Find the cause',
              ask: 'Which cause would you check first for $2 more of supplies per visit?',
              replies: ['A price increase from the supplier', 'Why there were 200 extra visits', 'The building’s paint color'],
              right: 0,
              why: 'A per-visit overage points to price or use per visit: supplier price, waste or a change in practice. Start with the supplier invoices; volume is already out of the number.',
            },
          ],
          record: 'Write two sentences you would say to the CFO about this variance.',
          after: 'Volume you can’t control. Spending you can. Separate them, and your answer sounds like a manager and not an excuse.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why compare actual costs to a flex budget instead of only the original budget?',
          look: ['volume', 'flex', 'busy', 'spending'],
          model: 'The original budget assumed a certain volume. If volume changed, costs that move with volume change too, so the raw gap blends volume and spending. A flex budget removes the volume effect, leaving the part the manager controls.',
        },
      },
      { pause: PAUSE },
      { say: 'Last lesson next time: prices, contracts and the big purchases, where one decision commits millions.' },
    ],
    recap: [
      'Start a budget with volume. Labor = FTEs × 2,080 hours × wage, plus benefits as a percent on top. One FTE is 2,080 paid hours a year.',
      'A variance is actual minus budget. Over budget on an expense, or under on revenue, is unfavorable. It is a question to ask, not a verdict.',
      'A flex budget re-runs the budget at the actual volume. Spending variance = actual − flex. Volume variance = flex − original.',
      'Explain variances to a CFO by separating what volume did from what spending did.',
    ],
    words: [
      { term: 'FTE', means: 'full-time equivalent: 2,080 paid hours a year, the unit staffing is budgeted in' },
      { term: 'variance', means: 'the difference between actual and budget, favorable or unfavorable' },
      { term: 'favorable variance', means: 'an expense below budget, or revenue above budget' },
      { term: 'unfavorable variance', means: 'an expense above budget, or revenue below budget' },
      { term: 'flex budget', means: 'the budget recalculated at the actual volume of activity' },
      { term: 'volume variance', means: 'the part of a variance caused by more or fewer patients than planned' },
      { term: 'spending variance', means: 'actual cost minus the flex budget: the part not explained by volume' },
    ],
    homework: {
      deed: 'Build a one-month budget for something you manage, and track it',
      how: 'Pick your own monthly spending in one category, or a club’s. Write a budget with a volume guess and a per-unit cost. At month’s end, compute actual minus budget, then actual minus a flex budget. Two lines on what you learned.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 4
  {
    id: 'hca302-4',
    title: 'Pricing, contracts and capital decisions',
    minutes: 14,
    goals: [
      'Explain how a hospital’s prices are really set, by contract or by rule',
      'Compute a break-even volume from fixed costs and contribution margin',
      'Judge a capital purchase by payback and by the time value of money',
    ],
    steps: [
      {
        say: 'Last lesson. A budget runs a year. A capital decision runs a decade. Before that, how a hospital’s prices are really set.',
        board: {
          title: 'Lesson 4: Pricing and Capital',
          lines: [
            'How prices are set: contracts and rules',
            'Fixed and variable costs; break-even',
            'A capital purchase: payback',
            'The time value of money',
          ],
        },
      },
      { say: 'Hospitals rarely pick prices. Medicare sets rates by formula, and each state sets Medicaid’s. A hospital takes them or stops taking those patients.' },
      { say: 'Insurers negotiate. Contracts often set price as a percent of Medicare’s rate: say 120 percent, or far more for a hospital with leverage.' },
      { say: 'Leverage decides those talks. A must-have hospital in a town can ask for more. A small hospital with a rival next door has less to bargain with.' },
      { say: 'Since 2021, hospitals must post their prices online. Since 2022, the No Surprises Act protects patients from surprise bills for emergency care.' },
      {
        check: {
          ask: 'A contract pays 120% of Medicare for a service. Medicare pays $5,000. The hospital’s full cost is $5,800. What does the hospital make on one service?',
          replies: ['A $200 gain', 'A $200 loss', 'A $800 gain', 'A $1,000 gain'],
          right: 0,
          why: '120% of 5,000 is 6,000. Subtract the $5,800 cost: a $200 gain, about 3%. At this price a small rise in cost wipes out the gain, which is why contracts matter so much.',
        },
      },
      {
        say: 'To decide whether to open something new, you need to know how costs behave. Some stay put. Some move with every patient.',
        board: {
          title: 'Fixed, variable and break-even',
          lines: [
            'Fixed cost: same whatever the volume (rent, salaries)',
            'Variable cost: grows with each visit (supplies)',
            'Contribution margin = payment − variable cost per visit',
            'Break-even visits = fixed cost ÷ contribution margin',
            'Example: $600,000 ÷ ($150 − $50) = 6,000 visits',
          ],
        },
      },
      { say: 'Each visit contributes toward the fixed costs. Once the contributions add up to the fixed cost, you break even. Every visit after that is surplus.' },
      {
        solve: {
          title: 'Break-even for a new clinic',
          prompt: 'A new clinic has $450,000 a year in fixed costs. Each visit brings $140 in payment and uses $50 in variable cost. How many visits a year to break even?',
          answer: 5000,
          unit: 'visits',
          hints: [
            'Contribution per visit = $140 − $50.',
            'That is $90. Divide the fixed cost by it.',
            'Break-even = 450,000 ÷ 90.',
          ],
          solution: 'Contribution margin = 140 − 50 = $90 a visit. Break-even visits = 450,000 ÷ 90 = 5,000. About 417 visits a month. Fewer, and the clinic loses money; more, and it earns.',
          after: 'Now ask the real question: can this community supply 5,000 visits? That is a demand question, and it decides the case.',
        },
      },
      { say: 'Now a capital purchase: equipment or a building that lasts years. The simplest test is payback: how long until it earns its cost back?' },
      {
        say: 'Copy down the formula, with an example.',
        board: {
          title: 'Payback period',
          lines: [
            'Payback = cost ÷ annual net cash it brings in',
            'Example: an $800,000 ultrasound suite',
            'It nets $250,000 a year after its running costs',
            'Payback = 800,000 ÷ 250,000 = 3.2 years',
          ],
        },
      },
      {
        solve: {
          title: 'Payback on a scanner',
          prompt: 'A scanner costs $1,500,000. It will do 3,000 scans a year, each bringing $200 more in payment than its variable cost. A service contract costs $150,000 a year. What is the payback in years?',
          answer: 3.33,
          tolerance: 0.05,
          unit: 'years',
          hints: [
            'Annual contribution: 3,000 scans × $200.',
            'That is $600,000. Subtract the $150,000 service contract.',
            'Net per year is $450,000. Divide the $1,500,000 by that.',
          ],
          solution: 'Contribution = 3,000 × $200 = $600,000 a year. Less service contract $150,000 = $450,000 net. Payback = 1,500,000 ÷ 450,000 ≈ 3.33 years.',
          after: 'About three and a third years. Whether that is acceptable depends on how long the scanner lasts and how sure we are of 3,000 scans.',
        },
      },
      { say: 'Payback is quick but crude. It ignores what happens after the cost is back, and it treats a dollar next year the same as a dollar today.' },
      {
        say: 'That second flaw has a name: the time value of money. A dollar now is worth more than a dollar later, because it can earn interest.',
        board: {
          title: 'Time value of money',
          lines: [
            'Present value = future amount ÷ (1 + rate) for one year',
            '$110 a year from now, at 10%: $110 ÷ 1.10 = $100',
            'So $100 today equals $110 next year',
            'Capital decisions discount future cash to today’s value',
          ],
        },
      },
      {
        lab: {
          title: 'Two requests, one budget',
          at: 0,
          intro: 'Come to the demonstration table. Winston has two capital requests, and money for only one. Let’s weigh them.',
          steps: [
            {
              do: 'Read the first request: a scanner',
              see: 'Cost $1,200,000. It nets about $500,000 a year after running costs. Payback is 1,200,000 ÷ 500,000 = 2.4 years.',
            },
            {
              do: 'Read the second request: a clinic in a poor neighborhood',
              see: 'Cost $900,000. It nets about $300,000 a year. Payback is 900,000 ÷ 300,000 = 3 years. Many of its patients are on Medicaid or uninsured.',
            },
            {
              do: 'Compare on payback alone',
              ask: 'On payback alone, which request wins?',
              replies: ['The scanner, at 2.4 years', 'The clinic, at 3 years', 'They tie'],
              right: 0,
              why: 'A shorter payback is better on this one test. But payback is only one test, and the board should hear what it leaves out.',
            },
            {
              do: 'Add what payback leaves out',
              ask: 'Which point is a good reason to still consider the clinic?',
              replies: ['Its payback is shorter than the scanner’s', 'It serves the hospital’s community-benefit mission', 'Payback is the only valid test'],
              right: 1,
              why: 'A nonprofit weighs mission along with money. The clinic extends access and may head off costly emergency visits. The board chooses, but should see both the numbers and the mission.',
            },
          ],
          record: 'Which would you fund, and how would you explain it to the board?',
          after: 'Numbers frame the choice. Mission and risk still decide it. Good finance people say both.',
        },
      },
      {
        check: {
          ask: 'At a 10% discount rate, what is $1,100 received one year from now worth today?',
          replies: ['$1,210', '$1,000', '$1,090', '$990'],
          right: 1,
          why: 'Present value = 1,100 ÷ 1.10 = 1,000. Money later is worth less than money now, so we divide by one plus the rate. Multiplying would go the wrong way.',
        },
      },
      {
        explain: {
          ask: 'In your own words: one thing a payback calculation tells you, and one thing it leaves out.',
          look: ['years', 'cost', 'time', 'after'],
          model: 'Payback tells you how many years until the purchase earns back its cost, which is a quick gauge of risk. It leaves out what the project earns after payback and the time value of money, so it should not be the only test.',
        },
      },
      { pause: PAUSE },
      { say: 'That is HCA 302: the statements, revenue and margin, the budget and its variances, prices and capital choices. Numbers in service of care. Well done.' },
    ],
    recap: [
      'Medicare and Medicaid set their rates by rule. Commercial prices are negotiated, often as a percent of Medicare, and leverage decides them.',
      'Break-even visits = fixed cost ÷ contribution margin, where contribution margin is payment minus variable cost per visit.',
      'Payback = cost ÷ annual net cash. It is quick but ignores later earnings and the time value of money.',
      'Present value = future amount ÷ (1 + rate). A nonprofit weighs mission along with the numbers.',
    ],
    words: [
      { term: 'fixed cost', means: 'a cost that stays the same whatever the volume, such as rent or a salaried staff' },
      { term: 'variable cost', means: 'a cost that grows with each unit of service, such as supplies' },
      { term: 'contribution margin', means: 'payment minus variable cost per unit; what each unit adds toward fixed costs' },
      { term: 'break-even', means: 'the volume at which total contribution equals fixed cost' },
      { term: 'capital budget', means: 'the plan for big purchases that last years, such as equipment and buildings' },
      { term: 'payback period', means: 'the years it takes a purchase to earn back its cost' },
      { term: 'present value', means: 'what a future amount of money is worth today at a given interest rate' },
    ],
    homework: {
      deed: 'Work out a break-even for something real and say if it is believable',
      how: 'Pick a small business or club you know (a tutoring service, a food stand). List its fixed monthly costs and the price and variable cost per sale. Compute the break-even sales per month. Then write one line on whether that many sales is realistic.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 5
  {
    id: 'hca302-5',
    title: 'Comparing two hospitals with ratios',
    minutes: 13,
    goals: [
      'Work four measures for a second hospital and set them beside the first',
      'Catch the usual mistakes in a ratio before you trust it',
      'Say in two sentences which hospital looks stronger, and why',
    ],
    steps: [
      {
        say: 'Welcome to Practice. Unit one gave you the tools. Now you sharpen them on a second hospital, one with some trouble in its numbers.',
        board: {
          title: 'Lesson 5 · Ratios on Riverside',
          lines: [
            'Riverside Regional: Millbrook’s neighbor, also a nonprofit',
            'The same four measures, new numbers',
            'A side-by-side verdict',
            'The mistakes that spoil a ratio',
          ],
        },
      },
      {
        say: 'Riverside Regional sits across the river from Millbrook. Figures are in millions of dollars again. Here are its statements, shortened.',
        board: {
          title: 'Riverside · the numbers ($ millions)',
          lines: [
            'Cash 18 · Net receivables 30 · Supplies, other 7 → 55',
            'Current liabilities 44 · Net patient revenue 240',
            'Other revenue 12 → operating revenue 252',
            'Expenses 258, of which depreciation 12',
            'Operating income 252 − 258 = −6',
          ],
        },
      },
      { say: 'Start with the current ratio, current assets over current liabilities. Riverside has 55 against 44. That is 1.25. Millbrook was 1.5.' },
      { say: 'Days in receivables uses net patient revenue, not total revenue. Riverside: 240 ÷ 365 is about $0.66 million a day. Thirty ÷ 0.66 is about 46 days.' },
      { say: 'Riverside collects a little faster than Millbrook’s 49 days. That is the one ratio where it comes out ahead. Keep that in mind.' },
      { say: 'Now days cash on hand. You do this one yourself. Remember what comes out of the expenses before you divide by 365.' },
      {
        solve: {
          title: 'Riverside’s days cash on hand',
          prompt: 'Riverside has $18 million in cash. Its operating expenses are $258 million, of which $12 million is depreciation. Find days cash on hand, to the nearest day.',
          answer: 27,
          tolerance: 1,
          unit: 'days',
          hints: [
            'Take out the non-cash depreciation first: 258 − 12 = 246 million a year.',
            'A day of cash expenses is 246 ÷ 365, about 0.674 million.',
            'Cash ÷ daily expenses: 18 ÷ 0.674 is about 27.',
          ],
          solution: 'Cash expenses = 258 − 12 = $246 million a year. Per day = 246 ÷ 365 = $0.674 million. Days cash = 18 ÷ 0.674 ≈ 27 days. Millbrook had 61.',
          after: 'Twenty-seven days. Less than a month of cushion. That number will worry a lender.',
        },
      },
      {
        say: 'Last one: operating margin. Minus 6 over 252 is about minus 2.4 percent. Riverside lost money caring for patients this year. Put them side by side.',
        board: {
          title: 'Millbrook against Riverside',
          lines: [
            'Current ratio: 1.5 vs 1.25',
            'Days in receivables: 49 vs 46',
            'Days cash on hand: 61 vs 27',
            'Operating margin: +1.6% vs −2.4%',
            'Read all four together, never one alone.',
          ],
        },
      },
      {
        check: {
          ask: 'On which of the four measures does Riverside come out better than Millbrook?',
          replies: ['Current ratio', 'Days cash on hand', 'Operating margin', 'Days in receivables'],
          right: 3,
          why: 'Riverside collects in 46 days against 49, so it gets paid slightly faster. It is weaker on the other three. A lender would look at all four, not just the good one.',
        },
      },
      { say: 'A subtle point: an operating loss of $6 million isn’t $6 million of cash going out. The $12 million of depreciation was subtracted but never paid.' },
      {
        lab: {
          title: 'Does a loss mean no cash?',
          at: 1,
          intro: 'Come to the whiteboard wall. Winston has Riverside’s two columns up, and a question that trips up new analysts.',
          steps: [
            {
              do: 'Read the operating loss',
              see: 'Winston writes −6 at the bottom of Riverside’s statement of operations. Depreciation of 12 is already inside the expenses.',
            },
            {
              do: 'Add back the non-cash expense',
              ask: 'About how much cash did Riverside’s operations produce, ignoring receivables and payables?',
              replies: ['−$6 million', '+$6 million', '+$18 million'],
              right: 1,
              why: 'The loss of 6 plus the 12 of depreciation that never left the bank is about +6. Operations still produced a little cash, but not enough for new equipment.',
            },
            {
              do: 'Add the capital bill',
              see: 'Winston writes “Roof and imaging: $20 million over three years.” At about $6 million a year, operations cover only a part of that.',
            },
            {
              do: 'Ask what worries a lender',
              ask: 'Which finding would worry a lender most?',
              replies: ['Days in receivables of 46', 'Days cash of 27 with a big bill ahead', 'A current ratio above 1'],
              right: 1,
              why: 'Low cash with a large capital need leaves little room for a bad month. Collecting in 46 days is fine, and a ratio above 1 means the short-term bills are covered.',
            },
          ],
          record: 'In your own words: why can a hospital lose money on operations and still pay its bills for a while?',
          after: 'That is the gap between income and cash. Boards need to see both.',
        },
      },
      {
        say: 'Before you trust any ratio, run it through a short list of mistakes. Each one has fooled someone who was in a hurry.',
        board: {
          title: 'Mistakes that spoil a ratio',
          lines: [
            'Gross charges used for receivables days (use net revenue)',
            'Depreciation left in days cash (take it out)',
            'Gross receivables used instead of net',
            'Dollars compared across big and small hospitals (use ratios)',
            'One year-end snapshot that hides a seasonal low',
          ],
        },
      },
      { say: 'Now one on your own. A smaller hospital, call it Hospital C. Remember to divide the receivables by revenue per day.' },
      { say: 'And when a ratio comes out strange, do not just round it. Go back and check which line you picked, because the wrong line is the usual culprit.' },
      {
        solve: {
          title: 'Hospital C’s days in receivables',
          prompt: 'Hospital C has $20 million in net patient receivables and $146 million in net patient revenue for the year. What are its days in receivables?',
          answer: 50,
          unit: 'days',
          hints: [
            'Revenue per day is 146 ÷ 365.',
            '146 ÷ 365 = 0.4 million a day.',
            'Receivables ÷ revenue per day: 20 ÷ 0.4.',
          ],
          solution: 'Revenue per day = 146 ÷ 365 = $0.4 million. Days in receivables = 20 ÷ 0.4 = 50 days.',
          after: 'Fifty days. Slower than Riverside and a little slower than Millbrook.',
        },
      },
      {
        check: {
          ask: 'A student gets days in receivables of about 15 for Millbrook by dividing by gross charges of $600 million. What went wrong?',
          replies: ['He should have used net patient revenue', 'He should have used expenses', 'He should have used cash', 'Nothing; 15 is correct'],
          right: 0,
          why: 'Receivables are net of the discounts, so the revenue beneath them must be net too: 24 ÷ (180 ÷ 365) ≈ 49. Gross charges are a list price that nobody pays.',
        },
      },
      {
        explain: {
          ask: 'In two sentences: is Riverside stronger or weaker than Millbrook, and what is your best evidence?',
          look: ['weaker', 'cash', 'margin', 'days'],
          model: 'Riverside looks weaker. Its days cash is 27 against 61 and it lost money on operations, while its faster collections are the only measure where it leads.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'That’s the habit I want: work each ratio, compare, and name the mistake you avoided. Next time we do the same for revenue and payer mix.' },
    ],
    recap: [
      'Work all four measures, then read them together. One good ratio never settles whether a hospital is healthy.',
      'Use net patient revenue for receivable days, take depreciation out of cash expenses, and use net receivables.',
      'An operating loss is not a cash loss: depreciation is subtracted but never paid out.',
      'Compare hospitals by ratios, not dollars, so size does not fool you.',
    ],
    words: [
      { term: 'net receivables', means: 'what is owed to the hospital, after the amounts not expected to be collected' },
      { term: 'days cash on hand', means: 'how many days of cash expenses the hospital’s cash would cover' },
      { term: 'operating loss', means: 'expenses of caring for patients exceed the revenue earned from it' },
      { term: 'capital need', means: 'the cost of the roofs, scanners and buildings a hospital must replace over time' },
      { term: 'covenant', means: 'a promise in a loan agreement, such as keeping days cash above a set number' },
    ],
    homework: {
      deed: 'Compare two real nonprofit hospitals’ finances from their IRS filings',
      how: '1. On the page linked below, search for two nonprofit hospitals near you and open each one’s latest Form 990. 2. Write down total revenue, total expenses and net assets for each. 3. Compute each one’s margin: (revenue − expenses) ÷ revenue. 4. Compute net assets divided by total expenses. 5. Write two sentences saying which looks stronger and what you could not tell from these numbers alone.',
      link: 'https://projects.propublica.org/nonprofits/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 6
  {
    id: 'hca302-6',
    title: 'Payer mix, net revenue and margin under pressure',
    minutes: 13,
    goals: [
      'Work a weighted average payment across four payers',
      'Measure what a shift in payer mix does to revenue and operating income',
      'Check a revenue figure against the common mistakes',
    ],
    steps: [
      {
        say: 'Last time was ratios. This time is the top line again, with more at stake. Riverside’s revenue depends on who walks in the door.',
        board: {
          title: 'Lesson 6 · Payer Mix at Work',
          lines: [
            'A weighted payment across four payers',
            'A mix shift: ten points from commercial to Medicaid',
            'From the average payment to revenue to income',
            'Checks that catch a wrong answer',
          ],
        },
      },
      {
        say: 'Riverside had about 8,000 inpatient stays last year. Here is what each kind of payer pays for one typical stay, and each one’s share of patients.',
        board: {
          title: 'Riverside · one typical stay',
          lines: [
            'Medicare, 45% of patients: $11,000',
            'Medicaid, 15%: $7,000',
            'Commercial, 35%: $16,000',
            'Self-pay, 5%: $1,000 collected on average',
            'Shares total 100%',
          ],
        },
      },
      { say: 'Self-pay is low because many uninsured patients pay little or nothing. The $1,000 is an average of the few who pay and the many who don’t.' },
      { say: 'Hold on to one idea: the shares are the weights. A payer with a big share and a modest rate can matter more than a rich payer with a tiny share.' },
      { say: 'Weight each rate by its share, then add: 4,950 plus 1,050 plus 5,600 plus 50. That is $11,650 for the average Riverside stay.' },
      { say: 'Now your turn, on a different hospital. Take it one payer at a time and write each product down before you add.' },
      {
        solve: {
          title: 'The average payment, four payers',
          prompt: 'A hospital’s mix is 40% Medicare ($10,000), 20% Medicaid ($6,000), 35% commercial ($15,000) and 5% self-pay ($800 collected). What is the average payment per stay?',
          answer: 10490,
          unit: 'dollars',
          accept: ['$10,490', '10490.00'],
          hints: [
            'Multiply each rate by its share: 0.40 × 10,000, 0.20 × 6,000, 0.35 × 15,000, 0.05 × 800.',
            'That gives 4,000, 1,200, 5,250 and 40.',
            'Add the four products.',
          ],
          solution: 'Medicare 0.40 × 10,000 = 4,000. Medicaid 0.20 × 6,000 = 1,200. Commercial 0.35 × 15,000 = 5,250. Self-pay 0.05 × 800 = 40. Total = $10,490.',
          after: 'Ten thousand four hundred ninety. Keep this hospital in mind, we will shake it next.',
        },
      },
      {
        check: {
          ask: 'A student averages $10,000, $6,000, $15,000 and $800 with no weights and gets $7,950. What did he leave out?',
          replies: ['The volume of each stay', 'The share of patients each payer represents', 'The hospital’s expenses', 'The price list'],
          right: 1,
          why: 'An average of rates treats every payer as equal in size. Weighting by each payer’s share of patients is what makes the figure match what the hospital actually collects.',
        },
      },
      {
        say: 'Now some pressure. A big employer closes and its workers lose insurance. See what ten points moving from commercial to Medicaid does to Riverside.',
        board: {
          title: 'Riverside · a ten-point shift',
          lines: [
            'New mix: Medicare 45 · Medicaid 25 · Commercial 25 · Self 5',
            '4,950 + 1,750 + 4,000 + 50 = $10,750',
            'Before: $11,650. Down $900 on every stay.',
            'At 8,000 stays: $7.2 million less revenue',
            'Same patients, same work, less money',
          ],
        },
      },
      { say: 'Here is the shortcut: ten points times the gap between the rates. Sixteen thousand minus seven thousand is nine thousand; ten percent of it is $900.' },
      {
        solve: {
          title: 'A five-point shift',
          prompt: 'Back to the hospital with the average of $10,490. Five points of the mix move from commercial ($15,000) to Medicaid ($6,000). At 6,000 stays a year, how much less revenue does it collect in a year?',
          answer: 2700000,
          unit: 'dollars',
          accept: ['$2,700,000', '2.7 million', '$2.7 million'],
          hints: [
            'The gap between the two rates is 15,000 − 6,000 = 9,000.',
            'Five points of it: 0.05 × 9,000 = $450 less per stay.',
            'Times 6,000 stays a year.',
          ],
          solution: 'Gap = 15,000 − 6,000 = 9,000. Five points of the mix: 0.05 × 9,000 = $450 less per stay. 450 × 6,000 = $2,700,000 less revenue a year.',
          after: 'Two point seven million from a five-point shift. That’s why finance teams watch the mix every month.',
        },
      },
      { say: 'Costs didn’t move. The same patients need the same nurses and the same beds. So lost revenue comes straight off the bottom line.' },
      { say: 'This is why finance teams ask admissions about the mix every month. It is an early warning, long before the year-end statements show it.' },
      {
        check: {
          ask: 'Revenue is $200 million, expenses $196 million. A worse mix cuts revenue by $3 million; costs hold. What is the new operating margin?',
          replies: ['2.0%', '0.5%', '1.0%', '−1.0%'],
          right: 1,
          why: 'Income falls from 4 to 1 million, and revenue is now 197 million. 1 ÷ 197 is about 0.5%. A 1.5-point drop in margin takes a thin 2% down to almost nothing.',
        },
      },
      {
        lab: {
          title: 'A hundred claims, eight denied',
          at: 0,
          intro: 'Come to the demonstration table. Winston has a stack of a hundred claims. Insurers sometimes refuse to pay, and that is revenue too.',
          steps: [
            {
              do: 'Count the denials',
              see: 'Each claim has an allowed amount of $3,800. Eight of the hundred came back denied for missing prior authorization.',
            },
            {
              do: 'Price the loss if none are fixed',
              ask: 'If all eight stay denied, how much net revenue is lost?',
              replies: ['$30,400', '$3,800', '$304,000'],
              right: 0,
              why: 'Eight denied claims at $3,800 each is 8 × 3,800 = $30,400. A denial is not a discount. It is revenue earned and not paid.',
            },
            {
              do: 'Appeal them',
              see: 'The billing team appeals all eight. Half are overturned, because the authorization was on file and just not matched.',
            },
            {
              do: 'Price the loss that remains',
              ask: 'After the appeals, how much is still lost?',
              replies: ['$30,400', '$15,200', '$7,600'],
              right: 1,
              why: 'Four claims stayed denied: 4 × 3,800 = $15,200. The appeals recovered $15,200. A small process fix upstream, getting authorizations right the first time, is worth even more.',
            },
          ],
          record: 'Which would you work on first, the appeals or the front-end authorizations, and why?',
          after: 'Revenue is protected by clean claims, not only by good contracts.',
        },
      },
      {
        say: 'Before you hand in any revenue figure, run these five checks. They take a minute and catch most wrong answers.',
        board: {
          title: 'Checks that catch a wrong revenue figure',
          lines: [
            'Do the shares add to 100%?',
            'Does the average lie between the lowest and highest rate?',
            'Revenue = average × volume; do the units match?',
            'Is net revenue below gross charges? It always is.',
            'Does the direction and size of a change make sense?',
          ],
        },
      },
      {
        explain: {
          ask: 'In your own words: why can a hospital with the same volume and the same costs end up with a thinner margin?',
          look: ['mix', 'Medicaid', 'average', 'revenue'],
          model: 'If more of its patients are covered by payers that pay less, such as Medicaid, the average payment falls. Volume and costs stay the same, so the lost revenue comes straight off the margin.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Good. You now work a payer mix the way a finance analyst does. Next, we turn to a department’s budget.' },
    ],
    recap: [
      'Weight each payer’s payment by its share of patients; shares must total 100% and the answer must sit between the lowest and highest rate.',
      'A shift of x points from one payer to another changes the average by x times the gap between the two rates.',
      'With costs unchanged, lost revenue comes straight off operating income, so a thin margin can vanish.',
      'A denied claim is revenue earned but not paid. Clean claims protect revenue as much as good contracts do.',
    ],
    words: [
      { term: 'weighted average', means: 'an average in which each value counts in proportion to its share' },
      { term: 'mix shift', means: 'a change in the share of patients each payer represents' },
      { term: 'denial', means: 'an insurer’s refusal to pay a claim, often for a missing authorization or a coding error' },
      { term: 'prior authorization', means: 'an insurer’s approval of a service before it is given' },
      { term: 'self-pay', means: 'a patient with no coverage who pays the hospital directly' },
    ],
    homework: {
      deed: 'Work a weighted average and a mix shift for something real',
      how: '1. Pick something with groups that pay different prices: a club with member and guest rates, an event with ticket types, a side job with two kinds of customers. 2. List each group, its price and its share of the whole. 3. In a spreadsheet, compute the weighted average price per customer. 4. Move ten points of the mix from the higher group to the lower one and recompute. 5. Write one sentence on what the shift cost per customer and over a year.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 7
  {
    id: 'hca302-7',
    title: 'Budgets, overtime and flex budgets, worked',
    minutes: 13,
    goals: [
      'Build a department budget from volume, staffing, supplies and fixed cost',
      'Price overtime and split a variance into volume and spending',
      'Check a budget by adding it back up',
    ],
    steps: [
      {
        say: 'Last unit you learned what a budget and a variance are. Today you build one from scratch, then check it the way a controller would.',
        board: {
          title: 'Lesson 7 · A Budget, Start to Finish',
          lines: [
            'Forecast the volume',
            'Staff it, then price the labor',
            'Add supplies and fixed costs',
            'Flex the budget when the actual volume arrives',
          ],
        },
      },
      {
        say: 'Our case is Millbrook’s outpatient lab. Next year it expects 24,000 tests. One technician handles about 8,000 tests a year. Here is the full budget.',
        board: {
          title: 'Millbrook lab · next year’s budget',
          lines: [
            '24,000 tests ÷ 8,000 per tech = 3 FTE',
            'Wages: 3 × 2,080 × $32 = $199,680',
            'With 25% benefits: $249,600',
            'Supplies: 24,000 × $6 = $144,000',
            'Other fixed cost $60,000 → total $453,600',
          ],
        },
      },
      { say: 'One honest caution. A full-time person is paid for 2,080 hours, but vacation, sick days and holidays are among them. Often ten to fifteen percent.' },
      { say: 'So the hours actually worked are fewer than 2,080. A lab that must be covered every day often needs a little more than the head-count the math gives.' },
      { say: 'Staffing starts with a rule of thumb: how much work one person handles in a year. Someone gives you that number, and you test it against what you see.' },
      {
        solve: {
          title: 'Budget a clinic’s front desk',
          prompt: 'A clinic expects 18,000 visits. One front-desk person handles 6,000 visits a year and is paid $28 an hour. Benefits add 20% to wages. What is the annual labor budget?',
          answer: 209664,
          unit: 'dollars',
          accept: ['$209,664', '209664.00'],
          hints: [
            'FTE needed: 18,000 ÷ 6,000 = 3.',
            'Wages: 3 × 2,080 × $28 = $174,720.',
            'Benefits are 20% on top: multiply by 1.20.',
          ],
          solution: 'FTE = 18,000 ÷ 6,000 = 3. Wages = 3 × 2,080 × 28 = $174,720. With benefits: 174,720 × 1.20 = $209,664.',
          after: 'Two hundred nine thousand. Benefits were over $34,000 of that, which is easy to forget.',
        },
      },
      { say: 'Now overtime. When the work outruns the schedule, hourly staff are paid time and a half past forty hours in a week. That is 1.5 times the hourly rate.' },
      {
        solve: {
          title: 'Price the overtime',
          prompt: 'A nurse earning $35 an hour works 60 hours of overtime at time and a half. What is the overtime pay, wages only?',
          answer: 3150,
          unit: 'dollars',
          accept: ['$3,150', '3150.00'],
          hints: [
            'Overtime rate: 35 × 1.5 = $52.50 an hour.',
            'Then multiply by the 60 hours.',
          ],
          solution: 'Overtime rate = 35 × 1.5 = $52.50. 52.50 × 60 = $3,150.',
          after: 'Three thousand one hundred fifty. A steady stream of overtime can cost more than hiring, which is a reason to watch it.',
        },
      },
      { say: 'Whether overtime or a new hire is cheaper depends on how long the extra work lasts. A busy month calls for overtime. A busy year calls for a hire.' },
      {
        check: {
          ask: 'Which is generally true of a budget’s fixed costs, such as rent and a salaried manager, when volume runs 10% over plan?',
          replies: ['They rise by 10%', 'They fall by 10%', 'They stay about the same in the short run', 'They double'],
          right: 2,
          why: 'Fixed costs do not move with volume in the short run, while variable ones like supplies do. That is why a flex budget changes supplies and leaves rent alone.',
        },
      },
      {
        say: 'The year ends. The lab ran 27,000 tests, not 24,000, and spent $170,100 on supplies. Is that bad? Flex the budget to find out.',
        board: {
          title: 'Supplies: flex the budget',
          lines: [
            'Static budget: 24,000 × $6 = $144,000',
            'Flex budget: 27,000 × $6 = $162,000',
            'Actual spending: $170,100',
            'Volume variance: 162,000 − 144,000 = $18,000',
            'Spending variance: 170,100 − 162,000 = $8,100 unfavorable',
          ],
        },
      },
      { say: 'The total gap is $26,100. Eighteen thousand of it is just more tests. Only $8,100 is real overspending, and that is the part to ask about.' },
      {
        say: 'A good manager’s next move is a question, not a conclusion. Here are the first things to ask about a spending variance.',
        board: {
          title: 'Asking about a spending variance',
          lines: [
            'Did the price of the supply go up?',
            'Was there waste, or an expired stock thrown away?',
            'Were the cases heavier or more complex than planned?',
            'Was it a one-time buy, or will it repeat?',
            'Who can tell me? Ask them before you write it up.',
          ],
        },
      },
      {
        solve: {
          title: 'Fewer visits, but over budget?',
          prompt: 'A therapy clinic budgeted 5,000 visits at $8 of supplies each. It had 4,500 visits and spent $38,000. What is the spending variance against the flex budget, in dollars?',
          answer: 2000,
          unit: 'dollars',
          accept: ['$2,000', '2000.00'],
          hints: [
            'Flex budget: 4,500 × $8.',
            '4,500 × 8 = $36,000.',
            'Actual minus flex: 38,000 − 36,000. Is it favorable or unfavorable?',
          ],
          solution: 'Flex budget = 4,500 × 8 = $36,000. Actual $38,000 − $36,000 = $2,000 over, unfavorable. The raw gap to the original budget of $40,000 looks favorable, but that hides the overspending.',
          after: 'Unfavorable by two thousand, though it looked favorable. That is why we flex.',
        },
      },
      {
        check: {
          ask: 'Spending variance: $2,000 unfavorable. Volume variance: $4,000 favorable. What is the total against the original budget?',
          replies: ['$6,000 unfavorable', '$2,000 favorable', '$2,000 unfavorable', '$6,000 favorable'],
          right: 1,
          why: 'Favorable 4,000 less unfavorable 2,000 is 2,000 favorable. The total always equals the volume and spending variances added together, a quick way to check your work.',
        },
      },
      {
        note: {
          prompt: 'Write the three steps you take to flex a budget, in your own words.',
          example: '1. Multiply the planned cost per unit by the actual volume. 2. Compare actual spending to that. 3. Ask why.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Last habit: add your budget back up and check that the parts sum to the whole. Most budget errors are found by simple addition.' },
      { say: 'And keep your working. A budget with its arithmetic showing can be checked by your boss in a minute. One without it gets argued about for an hour.' },
    ],
    recap: [
      'FTEs = volume ÷ what one person handles; wages = FTEs × 2,080 × rate; then add the benefit percent on top.',
      'Overtime is paid at 1.5 times the rate, and paid time off means worked hours are fewer than paid hours.',
      'Flex budget = planned cost per unit × actual volume. Spending variance = actual − flex; volume variance = flex − static.',
      'Check: volume and spending variances add up to the total. A variance that looks favorable can hide overspending.',
    ],
    words: [
      { term: 'static budget', means: 'the budget set at the planned volume, before the year begins' },
      { term: 'flex budget', means: 'the budget recalculated at the volume that actually happened' },
      { term: 'volume variance', means: 'the part of a gap caused by doing more or less work than planned' },
      { term: 'spending variance', means: 'the part of a gap caused by paying more or less than planned for the work' },
      { term: 'overtime', means: 'hours past forty in a week, paid at one and a half times the rate' },
    ],
    homework: {
      deed: 'Build a flex budget for a real activity and check it a week later',
      how: '1. Pick an activity with a changing volume: an event, a stand, a club meeting, or your own weekly groceries. 2. In a spreadsheet list its fixed costs and its cost per unit. 3. Build a budget for a planned volume. 4. After a week, enter the actual volume and spending. 5. Add a flex column and compute the volume and spending variances. 6. Check that the two add up to the total gap.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 8
  {
    id: 'hca302-8',
    title: 'Break-even, payback and present value, worked',
    minutes: 13,
    goals: [
      'Find the break-even volume, including a target surplus',
      'Compute payback and the present value of a stream of cash',
      'Say whether a project passes both tests, and where the answers can mislead',
    ],
    steps: [
      {
        say: 'Today is the last practice lesson, and the biggest numbers. Riverside is thinking about a new infusion clinic. We test it three ways.',
        board: {
          title: 'Lesson 8 · Three Tests of a New Clinic',
          lines: [
            'Break-even volume',
            'Break-even with a target surplus',
            'Payback, and present value',
            'Where each test can mislead you',
          ],
        },
      },
      {
        say: 'First, break-even. The clinic has $720,000 of fixed cost a year. A visit brings $210 and uses $60 of variable cost. Here is the arithmetic.',
        board: {
          title: 'Infusion clinic · break-even',
          lines: [
            'Contribution margin = 210 − 60 = $150 a visit',
            'Break-even = 720,000 ÷ 150',
            '= 4,800 visits a year',
            'With a $60,000 surplus target: 780,000 ÷ 150',
            '= 5,200 visits',
          ],
        },
      },
      { say: 'A hospital wants a surplus to replace equipment, so it adds that target to the fixed cost before dividing. Break-even is a floor, not a goal.' },
      { say: 'Break-even is only as good as its inputs. A payment set too high, or a variable cost left out, moves the answer a long way. Test your inputs first.' },
      {
        solve: {
          title: 'Break-even with a target',
          prompt: 'A clinic has $300,000 of fixed cost. Each visit pays $120 and uses $45 of variable cost. How many visits does it need to earn a $30,000 surplus?',
          answer: 4400,
          unit: 'visits',
          hints: [
            'Contribution margin: 120 − 45 = $75 a visit.',
            'Add the target to the fixed cost: 300,000 + 30,000 = 330,000.',
            'Divide by the contribution margin.',
          ],
          solution: 'Contribution margin = 120 − 45 = $75. Fixed cost plus target = 300,000 + 30,000 = $330,000. 330,000 ÷ 75 = 4,400 visits.',
          after: 'Forty-four hundred visits. Notice the target pushed the answer past plain break-even of 4,000.',
        },
      },
      {
        check: {
          ask: 'A manager divides fixed cost by the $120 payment instead of the $75 contribution margin. How will her break-even compare with the right one?',
          replies: ['Too high', 'Too low', 'The same', 'It cannot be told'],
          right: 1,
          why: 'Dividing by the larger $120 gives a smaller number of visits. It forgets that each visit also uses $45 of supplies, so the clinic looks like it breaks even too soon.',
        },
      },
      {
        say: 'Next, the machine. The clinic needs $480,000 of equipment that brings $200,000 a year of net cash for three years. Test it two ways.',
        board: {
          title: 'The equipment, two tests',
          lines: [
            'Payback = 480,000 ÷ 200,000 = 2.4 years',
            'PV of year 1 at 8%: 200,000 ÷ 1.08 = $185,185',
            'Year 2: 200,000 ÷ 1.08² = $171,468',
            'Year 3: 200,000 ÷ 1.08³ = $158,766',
            'Total PV = $515,419 · minus cost = $35,419',
          ],
        },
      },
      { say: 'That last figure is net present value: the cash coming in, valued today, minus the cost. Positive means the project earns more than 8%.' },
      { say: 'Each year’s cash is discounted once per year it waits: year two ÷ 1.08 twice, year three three times. A common slip is to discount only once.' },
      {
        solve: {
          title: 'Net present value',
          prompt: 'A $420,000 project returns $180,000 a year for three years. At 10%, the discount factors are 0.9091, 0.8264 and 0.7513 for years 1, 2 and 3. What is the net present value?',
          answer: 27630,
          tolerance: 30,
          unit: 'dollars',
          accept: ['$27,630'],
          hints: [
            'Multiply each year’s $180,000 by its factor: about 163,640, 148,750 and 135,230.',
            'Add them: about $447,620 of present value.',
            'Subtract the cost paid today, $420,000.',
          ],
          solution: 'PV = 180,000 × (0.9091 + 0.8264 + 0.7513) = 180,000 × 2.4868 = about $447,620. NPV = 447,620 − 420,000 = about $27,600. Positive, so the project beats a 10% return.',
          after: 'About twenty-seven thousand positive. It earns more than the ten percent we asked of it.',
        },
      },
      { say: 'Always ask what happens if the cash comes in twenty percent lower than forecast. A project with a thin NPV can turn negative on a small miss.' },
      {
        check: {
          ask: 'In an NPV calculation, year 3’s cash at 10% is divided by:',
          replies: ['1.10 once', '1.10 three times over (1.10³)', '3.10', '1.30'],
          right: 1,
          why: 'Cash that arrives in year 3 waits three years, so it is discounted three times: ÷ 1.10³ = ÷ 1.331. Dividing once, or adding 10% three times, gets the wrong value.',
        },
      },
      {
        say: 'Now where the tests mislead. Payback is quick and easy to explain, but it can look fine on a project that is not. Compare two machines.',
        board: {
          title: 'Two machines, same cost $300,000',
          lines: [
            'A: $150,000 a year for 2 years, then it wears out',
            'B: $100,000 a year for 6 years',
            'Payback: A = 2 years · B = 3 years',
            'Total cash: A = $300,000 · B = $600,000',
            'Payback picks A. Present value picks B.',
          ],
        },
      },
      {
        check: {
          ask: 'Machine A pays back in 2 years then stops; B pays back in 3 and runs 6 years. Which does payback favor, and is that wise?',
          replies: ['B, and it is wise', 'A, and it may not be wise', 'A, and it is certainly wise', 'Neither; payback cannot compare'],
          right: 1,
          why: 'Payback favors A for its shorter wait, yet A returns only its cost and nothing more. B earns twice its cost. Payback ignores everything after the payback date.',
        },
      },
      { say: 'Use them together. Payback tells you the wait, NPV the value created, break-even the volume you must reach. Mission still decides.' },
      {
        explain: {
          ask: 'In your own words: why would a finance director ask for both a payback and an NPV on a big purchase?',
          look: ['payback', 'present', 'after', 'risk'],
          model: 'Payback shows how long the money is at risk, and NPV shows whether the project creates value after discounting everything it earns. Payback alone ignores what happens after the payback date.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'You did the arithmetic by hand today, and that is on purpose. In the job you will use a spreadsheet, but you must know what it is doing.' },
      { say: 'That closes Practice. You can read statements, work revenue, build a budget and test a purchase. Next unit, you work as the pros do.' },
    ],
    recap: [
      'Break-even visits = fixed cost ÷ contribution margin; add a surplus target to the fixed cost to find the volume you actually need.',
      'Net present value = the present value of each year’s cash, discounted once per year of waiting, minus the cost paid today.',
      'Payback measures the wait; it ignores what comes after, so it can favor a project that earns no more than its cost.',
      'Use break-even, payback and NPV together, then let mission and risk decide.',
    ],
    words: [
      { term: 'contribution margin', means: 'payment minus variable cost per visit, what each visit adds toward fixed cost' },
      { term: 'target surplus', means: 'the margin a hospital aims to earn above its costs' },
      { term: 'discount rate', means: 'the yearly rate used to shrink future cash back to today’s value' },
      { term: 'discount factor', means: 'one divided by one plus the rate, raised to the year, for example 0.9091 at 10% for year 1' },
      { term: 'net present value', means: 'the present value of a project’s cash flows minus its cost today' },
    ],
    homework: {
      deed: 'Test a real purchase with break-even and net present value',
      how: '1. Pick something real you might buy to earn money or save money: a used camera for photo jobs, a mower for yard work, a better laptop for freelancing. Do not buy it. 2. Write its cost, its yearly net cash (money made or saved, minus running costs) and how many years it will last. 3. In a spreadsheet compute the payback. 4. Use the NPV function with a 10% rate on the yearly cash amounts only, then subtract the cost outside the function, because NPV discounts every number you give it, to get the net present value. 5. Write two sentences: would you buy it, and what could make the numbers wrong?',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 9
  {
    id: 'hca302-9',
    title: 'Audited statements and the Form 990: a board member asks',
    minutes: 14,
    goals: [
      'Say what an auditor’s opinion does and does not tell you',
      'Find a hospital’s loan promises and its community benefit in public filings',
      'Answer a board member’s question in a short, honest email',
    ],
    steps: [
      {
        say: 'Welcome to On the Job. From now on every lesson is one task, the way it lands on a desk. Today a county board member has a question for you.',
        board: {
          title: 'Lesson 9 · The Board Member’s Question',
          lines: [
            'The case: Riverside asks the county to back a loan',
            'The tools: audited statements, notes, Form 990, Schedule H',
            'The standard: honest limits on what the numbers say',
            'The result: a short email she can use',
          ],
        },
      },
      { say: 'Dana Reyes sits on the county board. Riverside wants the county to guarantee a loan, and she emails you: “Is Riverside healthy? Plain answer, please.”' },
      { say: 'Where do you look? Not at rumor. A hospital with large loans has its statements audited each year by an independent CPA firm.' },
      {
        say: 'An audited report has a few parts. Learn the order, because the answer to Dana is spread across them.',
        board: {
          title: 'What is in an audited report',
          lines: [
            'Auditor’s report: the opinion, about a page',
            'Statements: balance sheet, operations, net assets, cash flows',
            'The notes: loan terms, charity care, risks and promises',
            'Read the opinion first, then the notes, then the numbers',
          ],
        },
      },
      { say: 'The usual opinion is unqualified (newer reports say “unmodified”): clean. The auditor says the statements fairly present the hospital’s position.' },
      { say: 'A paragraph saying there is “substantial doubt” the hospital can keep operating is a going-concern warning. It is a red flag.' },
      {
        check: {
          ask: 'An audit report is unqualified and has no going-concern paragraph. What does that tell you?',
          replies: ['The hospital is financially strong', 'The statements are fairly presented and no doubt about continuing was raised', 'The hospital will repay its loans', 'The hospital earned a surplus'],
          right: 1,
          why: 'A clean opinion is about whether the numbers are reliable, not whether they are good. A hospital can have an unqualified opinion and still be weak. You still have to read the numbers.',
        },
      },
      { say: 'Bond-financed hospitals also post statements on EMMA, a free site run by the Municipal Securities Rulemaking Board. Tax filings are public too.' },
      {
        say: 'Every nonprofit files a Form 990 with the IRS, and hospitals add a Schedule H. It reports what the hospital gave back to the community.',
        board: {
          title: 'Schedule H, in plain words',
          lines: [
            'Financial assistance at cost: charity care',
            'Unpaid cost of Medicaid: what care cost beyond what it paid',
            'Community health programs and education',
            'Add them and compare to total expenses',
            'Bad debt is reported apart, and is not community benefit',
          ],
        },
      },
      { say: 'Never judge from one hospital alone. The same measure for three nearby hospitals tells you far more than a single figure does.' },
      {
        solve: {
          title: 'Community benefit as a share of expenses',
          prompt: 'Riverside’s total expenses are $258 million. Schedule H shows $3.0 million of financial assistance at cost, $7.0 million of unpaid Medicaid cost and $2.0 million of community programs. What share of expenses is that, to one decimal?',
          answer: 4.7,
          tolerance: 0.1,
          unit: '%',
          accept: ['4.7%'],
          hints: [
            'Add the three categories: 3.0 + 7.0 + 2.0.',
            'That is $12.0 million of community benefit.',
            'Divide by total expenses: 12 ÷ 258.',
          ],
          solution: 'Community benefit = 3.0 + 7.0 + 2.0 = $12.0 million. Share of expenses = 12 ÷ 258 = 0.0465, about 4.7%.',
          after: 'Four point seven percent. Compare that with two or three hospitals, and the number starts to mean something.',
        },
      },
      {
        check: {
          ask: 'Which of these is reported as community benefit on Schedule H?',
          replies: ['Marketing spending', 'Executive pay', 'A bill a patient could pay but did not', 'Care given free under the aid policy'],
          right: 3,
          why: 'Financial assistance at cost is community benefit. Bad debt, a bill the patient was expected to pay, is reported apart. Marketing and pay are ordinary expenses.',
        },
      },
      { say: 'The notes hold the promises. A loan often has a covenant, like keeping days cash above a minimum. Break it and the lender can step in.' },
      {
        solve: {
          title: 'How far from the covenant?',
          prompt: 'Riverside’s loan requires at least 60 days cash on hand. Its cash expenses are $246 million a year (about $0.674 million a day) and it has $18 million cash. How many millions of dollars short is it?',
          answer: 22.4,
          tolerance: 0.2,
          unit: '$ million',
          hints: [
            'Cash needed for 60 days: 60 × 0.674 = about $40.4 million.',
            'It has $18 million.',
            'The shortfall is 40.4 − 18.',
          ],
          solution: 'Cash needed = 60 × 0.674 = about $40.4 million. Shortfall = 40.4 − 18 = about $22.4 million.',
          after: 'About twenty-two million short. That is what the board member most needs to hear.',
        },
      },
      {
        lab: {
          title: 'Read the auditor’s report',
          at: 1,
          intro: 'Come to the whiteboard wall. Winston has pinned up Riverside’s audited report. Let’s read it the way a banker does.',
          steps: [
            {
              do: 'Read the opinion',
              see: 'The auditors give an unqualified opinion: the statements present fairly, in all material respects. There is no going-concern paragraph.',
            },
            {
              do: 'Decide what that means',
              ask: 'What does the clean opinion tell Dana?',
              replies: ['The numbers can be relied on', 'Riverside’s cash is strong', 'The loan is safe'],
              right: 0,
              why: 'A clean opinion says the statements are fairly presented. It does not say the hospital is healthy or that a loan is safe. Those answers come from the numbers and the notes.',
            },
            {
              do: 'Open the note on debt',
              see: 'The note lists a bank loan with a covenant: days cash on hand of at least 60. Riverside’s figure for the year is 27.',
            },
            {
              do: 'Choose the honest summary',
              ask: 'Which is the fairest one-line summary for Dana?',
              replies: ['Riverside is fine; the audit was clean', 'Riverside’s statements are reliable, but its cash is well under its loan covenant', 'Riverside is about to close'],
              right: 1,
              why: 'It states what is known: reliable statements, and a covenant problem. The first claim overreaches and the third goes beyond the evidence.',
            },
          ],
          record: 'What question would you ask Riverside’s CFO before the county votes?',
          after: 'Good analysis is just this: say what the documents show, and no more.',
        },
      },
      {
        say: 'Now write to Dana. Lead with the answer, give two numbers as your reasons, and say plainly what you cannot tell. She will read the first lines only.',
        board: {
          title: 'An email a board member can use',
          lines: [
            'Line 1: the plain answer, in one sentence',
            'Lines 2–3: two numbers, each with its meaning',
            'Line 4: what you cannot tell from public records',
            'Close: what you would ask next',
          ],
        },
      },
      {
        code: {
          title: 'Reply to Dana',
          kind: 'write',
          prompt: 'Write a reply to Dana in four to seven sentences. Lead with a plain answer, give at least two numbers from Riverside’s records, and say what you cannot tell.',
          starter: 'Dana, Riverside is probably fine.',
          tests: [
            { name: 'Between 60 and 140 words', words: [60, 140] },
            { name: 'Four to seven sentences', sentences: [4, 7] },
            { name: 'Uses at least two numbers', count: '\\d+', min: 2 },
            { name: 'Mentions cash', uses: 'cash' },
            { name: 'Says what is not known', uses: '(can.t|cannot|do not know|don.t know|unclear|not sure|unknown)', flags: 'i' },
          ],
          hints: [
            'Open with the answer: reliable statements but weak cash.',
            'Use two numbers: 27 days cash against a 60-day covenant, and a margin or a shortfall.',
            'End with what you cannot tell, such as whether the lender will waive the covenant.',
          ],
          solution: 'Dana, Riverside’s audited statements are reliable, but its cash is weak. Its audit was clean, with no going-concern warning. Its loan requires 60 days of cash on hand, and it has only 27, about $22 million short. It also lost about $6 million on operations this year. I cannot tell from public records whether the bank will waive the covenant. I would ask the CFO for her plan to rebuild cash before the county votes.',
          review: 'The professor looks for a plain first sentence, two correct numbers with their meaning, an honest limit on what the records show, and a next question.',
          after: 'That is an email she can take into a meeting. Short, specific and honest about its limits.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why does a clean audit opinion not mean a hospital is healthy?',
          look: ['reliable', 'numbers', 'fair', 'cash'],
          model: 'A clean opinion says the statements are fairly presented, so the numbers can be trusted. It says nothing about whether those numbers are good, so the cash and the covenants must still be read.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Keep your sources. Write down where each number came from and which year, so that anyone, including you next spring, can check your answer.' },
      { say: 'One last rule: use public records for a public question. Anything inside the hospital, like a draft budget, stays inside unless you’re told to share.' },
    ],
    recap: [
      'An unqualified opinion means the statements are fairly presented; a going-concern paragraph is a red flag. Neither says the hospital is strong.',
      'Read the auditor’s page first, then the notes, where loan covenants and other promises hide, then the numbers.',
      'Form 990 Schedule H adds financial assistance, unpaid Medicaid cost and community programs; bad debt is reported apart.',
      'Answer a board member with the plain answer first, two numbers, and what you cannot tell.',
    ],
    words: [
      { term: 'audit', means: 'an independent CPA firm’s examination of whether a hospital’s statements are fairly presented' },
      { term: 'unqualified opinion', means: 'the auditor’s clean verdict: the statements are fairly presented' },
      { term: 'going concern', means: 'a warning that there is substantial doubt the hospital can keep operating' },
      { term: 'Schedule H', means: 'the part of a hospital’s Form 990 that reports community benefit and charity care' },
      { term: 'covenant', means: 'a promise in a loan agreement, such as keeping days cash above a minimum' },
      { term: 'EMMA', means: 'a free website where bond-financed hospitals post their disclosures' },
    ],
    homework: {
      deed: 'Read a real hospital’s Form 990 and email its main facts to someone',
      how: '1. On the page linked below, search for a nonprofit hospital near you and open its latest Form 990. A hospital that belongs to a larger system may be filed under the system’s name, and government-run hospitals do not file a 990, so try another if you cannot find one. 2. Record total revenue, total expenses and net assets. 3. If the page links the full return, find Schedule H and write down its financial assistance and Medicaid shortfall lines. 4. Compute community benefit as a share of total expenses. 5. Write a five-sentence email to a friend or family member, with the answer first, two numbers and one thing you cannot tell. Send it or save it as a draft.',
      link: 'https://projects.propublica.org/nonprofits/',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 10
  {
    id: 'hca302-10',
    title: 'The monthly variance review: a manager’s report',
    minutes: 14,
    goals: [
      'Build a budget-to-actual report with a flex column and flags',
      'Decide which variances need an explanation, using a rule',
      'Write a short explanation to a director with a plan',
    ],
    steps: [
      {
        say: 'Today’s task is the one managers do every month: the budget review. The finance system sends you a report, and your director wants to hear about it.',
        board: {
          title: 'Lesson 10 · The Monthly Review',
          lines: [
            'The case: Imani runs Millbrook Family Clinic',
            'The tools: a budget-to-actual report, a spreadsheet',
            'The standard: explain the big variances, honestly',
            'The result: a short note to the director',
          ],
        },
      },
      { say: 'Imani manages the clinic. At month end she gets a budget-to-actual report from the general ledger. Each line is an account in her cost center.' },
      { say: 'A cost center is a department the books track on its own. Everything charged to the clinic lands in one place, and she is accountable for it.' },
      {
        say: 'Here is her month. Budget was 1,000 visits. The clinic saw 1,120. Revenue was budgeted at $130 a visit and supplies at $9.',
        board: {
          title: 'Family Clinic · month end',
          lines: [
            'Net revenue: budget $130,000 · actual $142,100',
            'Salaries and benefits: budget $52,000 · actual $55,300',
            'Supplies: budget $9,000 · actual $10,600',
            'Visits: budget 1,000 · actual 1,120',
            'Flex both revenue and supplies at 1,120 visits',
          ],
        },
      },
      { say: 'Notice what we will not do: set $142,100 against $130,000 and call it a win. More visits bring more revenue. The flex budget tells the truth.' },
      { say: 'First flex the lines that move with volume. Revenue flexes to 1,120 × $130, which is $145,600. Supplies flex to 1,120 × $9, which is $10,080.' },
      {
        solve: {
          title: 'The supplies spending variance',
          prompt: 'Using the figures on the board, what is the clinic’s supplies spending variance against the flex budget, in dollars?',
          answer: 520,
          unit: 'dollars',
          accept: ['$520', '520.00'],
          hints: [
            'The flex budget for supplies is 1,120 × $9 = $10,080.',
            'Actual spending was $10,600.',
            'Actual minus flex: 10,600 − 10,080. Is it favorable?',
          ],
          solution: 'Flex = 1,120 × 9 = $10,080. Actual $10,600 − $10,080 = $520 over, unfavorable.',
          after: 'Five hundred twenty. Small, and mostly just a busier month.',
        },
      },
      {
        solve: {
          title: 'The revenue against the flex',
          prompt: 'The flex revenue is $145,600. Actual revenue was $142,100. By how many dollars did revenue fall short of the flex budget?',
          answer: 3500,
          unit: 'dollars',
          accept: ['$3,500', '3500.00'],
          hints: [
            'Subtract actual from flex.',
            '145,600 − 142,100.',
          ],
          solution: 'Flex revenue $145,600 − actual $142,100 = $3,500 short, unfavorable. The clinic earned about $126.88 a visit instead of $130, which suggests a lower-paying mix of patients.',
          after: 'Thirty-five hundred short of the flex. More visits, but each paid less than planned.',
        },
      },
      { say: 'Do not explain every line. Most departments use a rule: explain any variance over a set percent and a set dollar amount. Say, over 5% and over $2,000.' },
      {
        check: {
          ask: 'Salaries were budgeted at $52,000 and ran $55,300. Does the 5% and $2,000 rule flag that line?',
          replies: ['No: it is under 5%', 'No: it is under $2,000', 'Yes: $3,300 is over $2,000 and about 6.3%', 'Yes, because it is a salary'],
          right: 2,
          why: 'The gap is $3,300, which passes $2,000, and 3,300 ÷ 52,000 is about 6.3%, which passes 5%. Both tests must be passed. Revenue is only 2.4% off the flex and supplies only $520, so each fails one test.',
        },
      },
      {
        say: 'In a spreadsheet the rule is one formula. Copy these. You will use them for real in a moment.',
        board: {
          title: 'The report in a spreadsheet',
          lines: [
            'Variance $:   =C2-B2   (actual minus budget)',
            'Variance %:   =D2/B2',
            'Flag:  =IF(AND(ABS(D2)>2000, ABS(E2)>0.05),"Explain","")',
            'Format the % column as a percent',
            'Never type over a formula with a number',
          ],
        },
      },
      {
        lab: {
          title: 'Triage the report',
          at: 0,
          intro: 'Come to the demonstration table. Winston has printed Imani’s report. Let’s do what she does first: decide where to spend her time.',
          steps: [
            {
              do: 'Apply the rule to each line',
              ask: 'Which lines does the 5% and $2,000 rule flag?',
              replies: ['Only salaries and benefits', 'Revenue and supplies', 'All three lines'],
              right: 0,
              why: 'Only salaries pass both tests. Revenue is 2.4% off the flex and supplies are $520 off. Spend your time where the money is.',
            },
            {
              do: 'Ask the right person',
              see: 'Imani asks her scheduler. Two nurses were out sick and the clinic covered the gap with $2,400 of overtime.',
            },
            {
              do: 'Judge whether it will repeat',
              ask: 'The overtime came from two sick calls. What should Imani do about next month?',
              replies: ['Check whether sick calls are still high and plan coverage', 'Ignore it; it is over', 'Hire two more nurses at once'],
              right: 0,
              why: 'A one-time cause may not repeat, but a quick check tells you. Hiring two people on a single month’s variance would be an overreaction.',
            },
            {
              do: 'Keep patients out of it',
              see: 'The report names no patients. A budget review needs totals, not people, and patient information stays out of finance reports unless it is truly needed.',
            },
          ],
          record: 'Which of the three lines would you most want to understand better, and who would you ask?',
          after: 'Triage first, then explain. That saves hours every month.',
        },
      },
      {
        say: 'A good explanation has the same parts every time. Learn them, and you can write one in five minutes.',
        board: {
          title: 'What a good explanation holds',
          lines: [
            'What happened, with a dollar figure',
            'Why, from the person who knows',
            'Whether it will repeat',
            'What I will do about it',
            'No names, no blame, no guesses stated as facts',
          ],
        },
      },
      { say: 'Now the note to her director. Say what happened, why, and what she will do. No excuses, no hiding. A bad number reported early is a small thing.' },
      {
        code: {
          title: 'Write the note to the director',
          kind: 'write',
          prompt: 'Write a note of three to five sentences to the director. Say how the month went, explain the salaries variance, and say what the clinic will do next month.',
          starter: 'Salaries were over.',
          tests: [
            { name: 'Between 45 and 110 words', words: [45, 110] },
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'Gives a dollar figure', uses: '\\$\\d' },
            { name: 'Names overtime as the cause', uses: 'overtime' },
            { name: 'Says what happens next', uses: '(next month|will |plan|going to)', flags: 'i' },
            { name: 'Does not blame a person', lacks: '(fault|blame|lazy)', flags: 'i' },
          ],
          hints: [
            'Open with the month: more visits than planned, revenue per visit lower.',
            'Salaries ran $3,300 over, with $2,400 of that overtime to cover two sick calls.',
            'Finish with a plan, such as checking coverage for next month.',
          ],
          solution: 'The clinic saw 1,120 visits against a plan of 1,000, though revenue per visit was a little below plan. Salaries ran $3,300 over budget, and $2,400 of that was overtime to cover two nurses who were out sick. I expect that to ease, and I will review next month’s coverage with the scheduler by the 10th. I will report back at the next review.',
          review: 'The professor looks for the month in one line, a cause with a dollar figure, and a next step, with no blame.',
          after: 'Short, factual, with a plan. A director can act on that.',
        },
      },
      {
        check: {
          ask: 'Why is it better for a manager to report a bad variance herself, first?',
          replies: ['It avoids having to explain it', 'It shows control and gives time to fix it', 'Directors dislike numbers', 'It makes the variance smaller'],
          right: 1,
          why: 'A variance you flag early looks like management. The same variance found by someone else looks like a surprise. Early notice also leaves time to act.',
        },
      },
      {
        note: {
          prompt: 'In your own words, write the three parts of a variance explanation.',
          example: 'What happened (with a dollar figure), why it happened, and what I will do about it.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Keep each month’s report and your note. Over a year the pattern tells you more than any single month, and your director will notice the care.' },
      { say: 'A report is only as good as the care behind it. Check your formulas, keep a copy, and never change a figure to make it look better.' },
    ],
    recap: [
      'A cost center is a department the books track alone; the budget-to-actual report shows each account’s budget, actual and variance.',
      'Flex the lines that move with volume before judging them, then use a rule, such as 5% and $2,000, to decide what needs an explanation.',
      'An explanation has three parts: what happened with a figure, why, and what will be done. It never blames a person.',
      'Report a bad variance early and keep patients’ names out of finance reports.',
    ],
    words: [
      { term: 'cost center', means: 'a department whose revenue and costs the books track as one unit' },
      { term: 'general ledger', means: 'the master record of all of a hospital’s accounts' },
      { term: 'budget-to-actual report', means: 'a report showing, line by line, what was planned and what happened' },
      { term: 'threshold', means: 'the size at which a variance must be explained, for example 5% and $2,000' },
      { term: 'overtime', means: 'hours past forty in a week, paid at one and a half times the rate' },
    ],
    homework: {
      deed: 'Build a variance report with a flag formula for last month’s spending',
      how: '1. In a spreadsheet, list five spending categories of your own last month (food, transport, phone, fun, other). 2. Next to each, write a budget you would have set and the actual from your bank statement or app. 3. Add formulas for variance in dollars, variance in percent and a flag: =IF(AND(ABS(D2)>20, ABS(E2)>0.1),"Explain",""). 4. For each flagged line write one sentence on why. 5. Save the sheet and keep it.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 11
  {
    id: 'hca302-11',
    title: 'Prices and payer contracts: a counteroffer',
    minutes: 14,
    goals: [
      'Turn a percent-of-Medicare offer into dollars and a yearly change',
      'Compare accepting an offer with walking away, using contribution',
      'Name the price rules that protect patients and the terms besides price',
    ],
    steps: [
      {
        say: 'Today’s task is one of the highest-stakes ones in a hospital: answering an insurance company’s offer. Your director has handed you a proposal.',
        board: {
          title: 'Lesson 11 · The Payer’s Offer',
          lines: [
            'The case: BlueRiver Health Plan cuts Millbrook’s imaging rate',
            'The tools: Medicare rates, a rate sheet, a contribution estimate',
            'The standards: price transparency, fair billing',
            'The result: a counteroffer your director can send',
          ],
        },
      },
      { say: 'BlueRiver is a commercial health plan. It pays Millbrook 175% of what Medicare pays for outpatient imaging. Now it proposes to cut that to 150%.' },
      { say: 'Commercial rates are often written as a percent of Medicare. Medicare publishes its rates in public fee schedules, so anyone can do this arithmetic.' },
      {
        say: 'Here are the facts. Copy them down. The service group is imaging, and BlueRiver sends Millbrook about 2,000 of them a year.',
        board: {
          title: 'The offer',
          lines: [
            'Medicare rate for the service group: $200',
            'Today: 175% → $350 each',
            'Offer: 150% → $300 each',
            'Volume from BlueRiver: 2,000 a year',
            'Variable cost per service: $120',
          ],
        },
      },
      {
        solve: {
          title: 'What the offer costs',
          prompt: 'Today BlueRiver pays $350 per service. The offer is $300. At 2,000 services a year, how much revenue does Millbrook lose each year if it accepts?',
          answer: 100000,
          unit: 'dollars',
          accept: ['$100,000', '100000.00'],
          hints: [
            'The cut per service is 350 − 300 = $50.',
            'Multiply by 2,000 services.',
          ],
          solution: 'Cut per service = 350 − 300 = $50. 50 × 2,000 = $100,000 less revenue a year. Costs do not change, so it is $100,000 less contribution too.',
          after: 'A hundred thousand a year. Real money, but that is not the whole picture.',
        },
      },
      { say: 'Keep every figure in the same unit. A monthly rate against a yearly volume is how contract models go wrong, so write the unit beside each number.' },
      { say: 'The other side: what if Millbrook says no and BlueRiver drops it from its network? Patients would go elsewhere. Think in contribution, not revenue.' },
      {
        solve: {
          title: 'The contribution if it accepts',
          prompt: 'At $300 a service with $120 variable cost, what yearly contribution does Millbrook keep from BlueRiver’s 2,000 services?',
          answer: 360000,
          unit: 'dollars',
          accept: ['$360,000', '360000.00'],
          hints: [
            'Contribution per service: 300 − 120 = $180.',
            'Multiply by 2,000.',
          ],
          solution: 'Contribution per service = 300 − 120 = $180. 180 × 2,000 = $360,000 a year. Walking away would lose that, if every patient left and none came back.',
          after: 'Three hundred sixty thousand a year. That is what is at risk if talks end.',
        },
      },
      {
        check: {
          ask: 'The offer leaves $360,000 of contribution a year. Walking away may leave none. Does the arithmetic say to accept the offer exactly as written?',
          replies: ['Yes: any contribution beats none', 'No: the numbers alone never decide it, and a counter may do better', 'Yes: lower prices win volume', 'No: always refuse the first offer'],
          right: 1,
          why: 'Accepting beats losing the whole volume, but this is a negotiation. Other payers watch the rate, and some patients may stay out of network. Counter first, with the arithmetic in hand.',
        },
      },
      {
        check: {
          ask: 'A rate sheet says 150% of Medicare. Medicare’s rate for one service is $80. What does the plan pay for it?',
          replies: ['$120', '$80', '$150', '$230'],
          right: 0,
          why: '1.50 × 80 = $120. A percent-of-Medicare rate is a multiplier on the public fee schedule. The $230 adds the percent to the rate instead of multiplying.',
        },
      },
      {
        say: 'Rates are only part of a contract. Before you counter, read the other terms. Each one moves money.',
        board: {
          title: 'Terms besides the price',
          lines: [
            'How fast the plan pays: 30, 45 or 60 days',
            'Yearly rate increases, often a percent or two',
            'Denial and appeal rules, and authorizations',
            'The length of the contract and who may end it',
            'Carve-outs: services paid at a separate rate',
          ],
        },
      },
      {
        lab: {
          title: 'Read the rate sheet',
          at: 1,
          intro: 'Come to the whiteboard wall. Winston has the proposed contract’s rate sheet. Let’s read what is in it, not just the price.',
          steps: [
            {
              do: 'Convert the offer to dollars',
              ask: 'The rate sheet says 150% of the Medicare rate of $200. What is the payment?',
              replies: ['$200', '$300', '$350'],
              right: 1,
              why: '1.50 × 200 = $300. Read a percent-of-Medicare rate as a multiplier of the public rate.',
            },
            {
              do: 'Read the payment-speed term',
              see: 'Today BlueRiver pays within 30 days. The proposal says 60.',
            },
            {
              do: 'Predict what it does to cash',
              ask: 'What happens to Millbrook’s days in receivables if payments slow from 30 to 60 days?',
              replies: ['They rise', 'They fall', 'They stay the same'],
              right: 0,
              why: 'Waiting longer to be paid means more owed to the hospital at any moment. Days in receivables rise. It is a cost in cash, though not a cut in the rate.',
            },
            {
              do: 'Pick what to ask for',
              see: 'Winston writes three asks: keep the 30-day payment, a 3% yearly increase, and a clear appeal process for denials.',
            },
          ],
          record: 'Which term, besides the rate, would you protect first, and why?',
          after: 'A good counter has several moves in it. Rate is only one of them.',
        },
      },
      {
        solve: {
          title: 'A counter at 160% of Medicare',
          prompt: 'Millbrook counters at 160% of the $200 Medicare rate. Compared with today’s $350 each, how much revenue does it give up a year at 2,000 services?',
          answer: 60000,
          unit: 'dollars',
          accept: ['$60,000', '60000.00'],
          hints: [
            '160% of $200 is $320 a service.',
            'The cut from today is 350 − 320 = $30.',
            'Multiply by 2,000.',
          ],
          solution: '1.60 × 200 = $320. Cut = 350 − 320 = $30 per service. 30 × 2,000 = $60,000 less revenue a year, against $100,000 on BlueRiver’s offer.',
          after: 'Sixty thousand. That is a counter you can defend with numbers, and it leaves room to meet in the middle.',
        },
      },
      {
        say: 'Before any counter goes out, run this short list. Each item has cost somebody real money.',
        board: {
          title: 'Before you send a counter',
          lines: [
            'Is the Medicare rate the right year and the right service?',
            'Is every figure yearly, and the unit written beside it?',
            'Did I use contribution, not revenue, for the walk-away?',
            'Did I read the payment speed and the denial terms?',
            'Could I explain every number to my director?',
          ],
        },
      },
      { say: 'Price rules protect patients too. Hospitals must post their standard charges and negotiated rates online, in a computer-readable file.' },
      { say: 'The No Surprises Act limits surprise bills in emergencies and from out-of-network doctors at in-network hospitals. Check the current rules.' },
      { say: 'A nonprofit hospital may not charge an aid-eligible patient more than it generally bills insured patients. Ethics and law agree.' },
      {
        explain: {
          ask: 'In your own words: why should the hospital look at contribution, not only revenue, when an offer comes in?',
          look: ['contribution', 'cost', 'walk', 'volume'],
          model: 'Revenue ignores what the services cost. Contribution shows what each service adds toward fixed cost after variable cost, so it shows what is truly lost if the volume leaves or the rate falls.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Your director makes the call. Your job is numbers she can trust and a counter she can send. That is the craft of the contract analyst.' },
    ],
    recap: [
      'A percent-of-Medicare rate is a multiplier of a public fee schedule: 150% of $200 is $300.',
      'Compare accepting with walking away in contribution (payment minus variable cost), times volume.',
      'Read the whole rate sheet: speed of payment, yearly increases, denial rules, term and carve-outs all move money.',
      'Posted prices, the No Surprises Act and fair-billing rules for aid-eligible patients protect patients; check the current rules.',
    ],
    words: [
      { term: 'payer contract', means: 'an agreement setting what a health plan pays a hospital for its services' },
      { term: 'percent of Medicare', means: 'a rate written as a multiple of what Medicare pays for the same service' },
      { term: 'in-network', means: 'a hospital or doctor that has a contract with the patient’s health plan' },
      { term: 'carve-out', means: 'a service paid under a separate rate in a contract' },
      { term: 'price transparency', means: 'the rule that hospitals must post their standard charges and negotiated rates' },
      { term: 'chargemaster', means: 'the hospital’s master list of full list prices' },
    ],
    homework: {
      deed: 'Look up a real hospital’s posted prices for one service and compare them',
      how: '1. Choose a common service, such as a chest X-ray or a basic blood panel. 2. Search the web for “[a hospital near you] standard charges” or “price transparency” and open its price page. 3. Find that service’s gross charge, its cash price and what at least two insurers pay, if listed. 4. Write the numbers in a small table. 5. Write two sentences on how wide the range is and what you could not find. If the file is too big to open, look for the hospital’s “shoppable services” page instead. Do not share personal health information.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 12
  {
    id: 'hca302-12',
    title: 'The capital request: making the case for a machine',
    minutes: 14,
    goals: [
      'Add up the full cost of a purchase, including the hidden parts',
      'Work payback and present value, and test what happens if cash falls short',
      'Write a one-paragraph case a capital committee can use',
    ],
    steps: [
      {
        say: 'Today is what this class has built to: you ask for money. Millbrook’s radiology manager wants a new ultrasound system, and you help write the case.',
        board: {
          title: 'Lesson 12 · The Capital Request',
          lines: [
            'The case: a new ultrasound system, quoted at $300,000',
            'The tools: the request form, payback, present value',
            'The standards: full cost, honest risk, mission',
            'The result: a paragraph for the capital committee',
          ],
        },
      },
      { say: 'Hospitals fund big purchases through a capital budget. Departments send requests, and a capital committee, often led by the CFO, ranks them.' },
      {
        say: 'Most forms ask the same things. Here is the shape of a good request. Copy it down.',
        board: {
          title: 'A capital request has six parts',
          lines: [
            'The need: why now, what happens if we do nothing',
            'The options: buy, lease, refurbish, wait',
            'The full cost: equipment plus install, training, service',
            'The return: payback and present value, with a miss case',
            'The risks, and the mission: who is served',
          ],
        },
      },
      { say: 'The sales quote says $300,000, which is the equipment. Installation, room changes and training add $25,000. The quote is never the whole bill.' },
      { say: 'Here is how the committee reads a request: the bottom line first, then the risk, then whether you were straight with them. Honesty is the whole game.' },
      {
        solve: {
          title: 'Payback on the full cost',
          prompt: 'The full up-front cost is $325,000. The system is forecast to bring $75,000 a year of net cash after all its running costs. What is the payback, in years to one decimal?',
          answer: 4.3,
          tolerance: 0.05,
          unit: 'years',
          hints: [
            'Payback is cost divided by yearly net cash.',
            '325,000 ÷ 75,000.',
          ],
          solution: '325,000 ÷ 75,000 = 4.33 years. If the quote alone had been used, the answer would have looked like 4.0.',
          after: 'Four point three years. The system is expected to last five, so there is not much room.',
        },
      },
      { say: 'Next, present value. At 8%, five years of $75,000 is worth 75,000 × 3.9927. A spreadsheet’s PV function does this in one line.' },
      {
        solve: {
          title: 'How far short is the value?',
          prompt: 'Five years of $75,000 at 8% has a present value of 75,000 × 3.9927. The full cost is $325,000. By how many dollars does the present value fall short of the cost?',
          answer: 25547,
          tolerance: 300,
          unit: 'dollars',
          hints: [
            'Present value: 75,000 × 3.9927 = about $299,450.',
            'Cost minus present value: 325,000 − 299,450.',
          ],
          solution: 'PV = 75,000 × 3.9927 = about $299,453. Shortfall = 325,000 − 299,453 = about $25,547. The net present value is about −$25,500: as forecast, the system does not quite earn 8%.',
          after: 'About twenty-five thousand short. As the request stands, it is a hair below the hurdle.',
        },
      },
      {
        check: {
          ask: 'The net present value is slightly negative at 8%. What should the manager do with the request?',
          replies: ['Withdraw it at once', 'Hide the install costs', 'Look for a better option or a stronger case, and say so honestly', 'Raise the forecast volume until it passes'],
          right: 2,
          why: 'A slightly negative NPV is a reason to look at options like leasing, refurbishing or sharing the machine, and to weigh mission. Padding the forecast would be dishonest and would hurt her credibility.',
        },
      },
      { say: 'Next, the miss case. Forecasts run high more often than low. A committee will ask: what if the cash comes in twenty percent below your number?' },
      {
        solve: {
          title: 'If the cash comes in 20% short',
          prompt: 'If net cash is 20% below the $75,000 forecast, what is the payback on the $325,000 cost, in years to one decimal?',
          answer: 5.4,
          tolerance: 0.05,
          unit: 'years',
          hints: [
            'Twenty percent below $75,000 is 0.80 × 75,000 = $60,000.',
            '325,000 ÷ 60,000.',
          ],
          solution: 'Net cash = 0.80 × 75,000 = $60,000. Payback = 325,000 ÷ 60,000 = 5.4 years, longer than the five-year life. The system would not pay for itself.',
          after: 'Five point four years, past the machine’s life. That is the risk the committee needs to see.',
        },
      },
      { say: 'A thin or negative number is not the end. It starts a better question: what would have to be true for this to work? First, a trap to avoid.' },
      {
        check: {
          ask: 'A manager raises her forecast from 3,000 to 4,000 scans only so the NPV turns positive. What is wrong with that?',
          replies: ['It is allowed if no one checks', 'The forecast should come from evidence, not from what makes the answer pass', 'Higher volume lowers payback', 'Nothing; forecasts are only guesses'],
          right: 1,
          why: 'A forecast should rest on referrals, trends and history. Changing it to get the answer you want is dishonest, and committees remember it the next time you ask.',
        },
      },
      {
        lab: {
          title: 'The options table',
          at: 0,
          intro: 'Come to the demonstration table. Winston has three ways to meet the same need. Showing options makes a request stronger.',
          steps: [
            {
              do: 'Lay out the three options',
              see: 'Winston writes: buy new, $325,000 all in; lease new, $70,000 a year for five years; buy a refurbished unit, $190,000 all in, with a shorter warranty.',
            },
            {
              do: 'Total the lease',
              ask: 'What is the total lease payment over five years?',
              replies: ['$70,000', '$350,000', '$280,000'],
              right: 1,
              why: '5 × $70,000 = $350,000 in total, but at 8% those year-end payments are worth only about $279,000 today, under the $325,000 up front. A lease also shifts obsolescence risk.',
            },
            {
              do: 'Weigh the refurbished unit',
              ask: 'Which is the main risk of the refurbished option?',
              replies: ['It costs more up front', 'More downtime and a shorter warranty', 'It cannot make images'],
              right: 1,
              why: 'A refurbished unit is cheaper, but it may fail sooner and the warranty is shorter. Downtime for a scanner costs revenue and delays care, so it belongs in the case.',
            },
            {
              do: 'Add what the numbers leave out',
              see: 'Winston adds a note: the current machine is 11 years old, and its maker will soon stop supplying parts. Some states also need approval for big equipment, so the team should check state rules.',
            },
          ],
          record: 'Which option would you recommend, and what is the one risk you would name?',
          after: 'Numbers frame the choice and the options show judgment. Both belong on the page.',
        },
      },
      {
        say: 'These are honest ways to strengthen a thin case. Notice that none of them changes the facts, only the plan.',
        board: {
          title: 'Ways to strengthen a thin case',
          lines: [
            'Lower the cost: refurbished, or a smaller model',
            'Raise volume only on evidence: referrals, waiting lists',
            'Share the machine with a neighboring clinic',
            'Lease it, to cut the up-front risk',
            'Say plainly if mission alone justifies it',
          ],
        },
      },
      { say: 'Mission matters too. The old machine serves the clinic’s prenatal patients, and safe, timely scans for them belong in the case, in plain words.' },
      {
        say: 'Now put it into a paragraph. A committee reads many requests. Yours must be clear in thirty seconds. Use this order.',
        board: {
          title: 'The case in a paragraph',
          lines: [
            'The need, in one sentence',
            'The full cost and the return, with payback',
            'The miss case: what if cash is 20% lower?',
            'The mission, and the option you recommend',
          ],
        },
      },
      {
        code: {
          title: 'Write the capital case',
          kind: 'write',
          prompt: 'Write a five-to-eight sentence case for the ultrasound request. Give the full cost, the payback, the risk if cash falls short, and the mission.',
          starter: 'Radiology needs a new ultrasound.',
          tests: [
            { name: 'Between 70 and 170 words', words: [70, 170] },
            { name: 'Five to eight sentences', sentences: [5, 8] },
            { name: 'Gives a dollar figure', uses: '\\$\\d' },
            { name: 'Mentions payback', uses: 'payback' },
            { name: 'Names a risk', uses: 'risk' },
            { name: 'Names the patients or mission', uses: '(patients|mission|community|prenatal)', flags: 'i' },
          ],
          hints: [
            'Begin with the need: the machine is 11 years old and parts are ending.',
            'Give the full cost of $325,000 and a payback of 4.3 years, five if cash falls short.',
            'End with the mission: prenatal patients, and the option you recommend.',
          ],
          solution: 'Radiology’s ultrasound system is 11 years old, and its maker will soon stop supplying parts. A new system costs $325,000 in all, including installation and training. As forecast, it pays back in about 4.3 years of a five-year life. The main risk is volume: if cash is 20% lower, payback stretches to 5.4 years and the system would not pay for itself. For that reason we also priced a lease and a refurbished unit. The machine is the only one serving our prenatal patients, so keeping it reliable is part of our mission. I recommend the lease, to limit the risk.',
          review: 'The professor looks for the full cost, payback with a miss case, a named risk, the mission and a recommendation.',
          after: 'That paragraph is honest about the downside and has a recommendation. Committees trust that.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why list the options and the miss case instead of just asking for the machine?',
          look: ['options', 'risk', 'honest', 'committee'],
          model: 'Showing options and what happens if the forecast is wrong shows the committee that you looked at the choice honestly. It builds trust and lets them pick the best way to meet the need.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'One more rule: disclose any tie to the vendor. Gifts from sellers are governed by hospital policy and by law, and the committee must trust the case.' },
    ],
    recap: [
      'A capital request names the need, the options, the full cost, the return with a miss case, and the risks and mission.',
      'Full cost includes installation, training and service, not just the quote.',
      'Payback and present value both matter; test the case with cash 20% below forecast.',
      'Be honest about weak numbers, show options, and disclose any tie to the vendor.',
    ],
    words: [
      { term: 'capital request', means: 'a department’s written case for a big purchase, sent to the capital committee' },
      { term: 'capital committee', means: 'the group that ranks capital requests against a fixed budget' },
      { term: 'full cost', means: 'the equipment plus installation, training and other costs of getting it working' },
      { term: 'lease', means: 'paying yearly to use equipment instead of buying it' },
      { term: 'miss case', means: 'the version of the numbers where results come in below forecast' },
    ],
    homework: {
      deed: 'Write a one-page capital case for a real purchase in your life',
      how: '1. Pick a purchase that would earn or save money for you, a club or a family business: a laptop, a printer, a sewing machine. Do not buy it yet. 2. Find its full cost, including accessories, setup and a service plan, and name one cheaper option. 3. In a spreadsheet compute payback and the present value at 8% with the PV function. 4. Redo both with the yearly return 20% lower. 5. Write a one-page case in the order of the board: need, full cost and return, miss case, mission and recommendation.',
    },
  },
  // ───────────────────────────────────────────────────────────── Lesson 13
  {
    id: 'hca302-13',
    title: 'Plan your project: a budget for something you run',
    minutes: 13,
    goals: [
      'Choose a real small operation to budget, and the activity you will count',
      'Write a plan with fixed and variable lines and a target surplus',
      'Set the rule for which variances you will explain, before you start',
    ],
    steps: [
      {
        say: 'Welcome to Your Project. For four lessons you build one real thing: a budget and variance workbook for something you actually run. You will keep it.',
        board: {
          title: 'Lesson 13 · Plan It',
          lines: [
            'Choose something real, with money moving',
            'Name the activity you will count',
            'Budget it: fixed lines, variable lines, a target',
            'Set your rule for explaining a variance',
          ],
        },
      },
      { say: 'The real thing can be small: a club’s fund, a side job like tutoring or yard work, an event, a team’s dues, or your own household for a month.' },
      { say: 'It is the same work as a hospital department, at a size you can finish. And it shows an employer something true: you can plan, track and explain.' },
      {
        say: 'Here is how to choose. If your pick fails one of these, pick another.',
        board: {
          title: 'Pick the project',
          lines: [
            'Money moves in or out every week',
            'You can see the records: receipts, an app, a statement',
            'There is something to count: sessions, orders, meetings',
            'Four weeks is long enough to show a variance',
            'It is yours, or you have the treasurer’s permission',
          ],
        },
      },
      { say: 'Do not wait for the perfect project. A modest one you finish teaches more than a grand one you drop in the second week.' },
      { say: 'A rule of the trade: use only your own money, or a group’s money with its treasurer’s say-so. Never put account numbers or passwords in a file.' },
      {
        say: 'Our example is Sam, a college student who tutors on weekends. He plans four weeks, with twelve sessions at $30. Look at his plan.',
        board: {
          title: 'Sam’s four-week plan',
          lines: [
            'The driver: tutoring sessions, planned 12',
            'Revenue: 12 × $30 = $360',
            'Variable cost, transport: 12 × $4 = $48',
            'Fixed cost, materials: $20',
            'Planned surplus: 360 − 48 − 20 = $292',
          ],
        },
      },
      {
        check: {
          ask: 'In Sam’s plan, which cost is fixed for the four weeks?',
          replies: ['Transport, $4 a session', 'Materials, $20', 'Revenue, $30 a session', 'Tips'],
          right: 1,
          why: 'The $20 of materials does not change with the number of sessions. Transport rises with each session, so it is variable. Revenue is not a cost.',
        },
      },
      { say: 'Now you try one. Mia sells baked goods at a weekend market. Work out her plan the way Sam’s was worked out.' },
      {
        solve: {
          title: 'Mia’s planned surplus',
          prompt: 'Mia plans to sell 40 items at $3 each. Ingredients cost $1 per item, and her table fee is a fixed $15. What is her planned surplus?',
          answer: 65,
          unit: 'dollars',
          accept: ['$65', '65.00'],
          hints: [
            'Revenue: 40 × $3 = $120.',
            'Variable cost: 40 × $1 = $40.',
            'Revenue − variable − fixed: 120 − 40 − 15.',
          ],
          solution: 'Revenue = 40 × 3 = $120. Ingredients = 40 × 1 = $40. Table fee = $15. Surplus = 120 − 40 − 15 = $65.',
          after: 'Sixty-five dollars. A real plan, with the arithmetic showing.',
        },
      },
      { say: 'Sam also wants a goal: a $200 surplus. That is the target-surplus break-even from Practice, at a size you can do in your head.' },
      {
        solve: {
          title: 'Sessions for Sam’s goal',
          prompt: 'Sam’s fixed cost is $20. Each session brings $30 and costs $4 in transport. How many sessions must he teach to earn a $200 surplus? Round up to a whole session.',
          answer: 9,
          unit: 'sessions',
          hints: [
            'Each session adds 30 − 4 = $26 of contribution.',
            'He must cover fixed cost plus the goal: 20 + 200 = $220.',
            '220 ÷ 26 is about 8.5. You cannot teach half a session.',
          ],
          solution: 'Contribution per session = 30 − 4 = $26. Needed = 20 + 200 = $220. 220 ÷ 26 = 8.46, so he needs 9 sessions.',
          after: 'Nine. His plan of twelve leaves some room, but not a lot.',
        },
      },
      { say: 'Last planning step: your rule for what to explain. Set it now, so you can’t talk yourself out of looking later. For small sums: over 10% and over $5.' },
      {
        check: {
          ask: 'Which is the best volume driver for a club’s snack budget?',
          replies: ['Members attending each meeting', 'The color of the room', 'Last year’s total', 'The treasurer’s mood'],
          right: 0,
          why: 'A driver is the activity that makes variable cost rise and fall. Snacks are bought per person, so attendance is the activity to count.',
        },
      },
      {
        say: 'Your plan page holds five things. Put them at the top of a spreadsheet tab called Plan, one number to a cell, so you can change it once.',
        board: {
          title: 'Your plan page',
          lines: [
            'Name, and the dates of your four weeks',
            'The driver and the planned volume',
            'Each line, marked fixed or variable, with its amount',
            'Planned surplus, and the target you want',
            'Your rule: explain over ___% and over $___',
          ],
        },
      },
      {
        code: {
          title: 'Write your project statement',
          kind: 'write',
          prompt: 'Write three to five sentences saying what you will budget, the four weeks it covers, what you will count, and the surplus you plan for.',
          starter: 'I will budget something.',
          tests: [
            { name: 'Between 40 and 110 words', words: [40, 110] },
            { name: 'Three to five sentences', sentences: [3, 5] },
            { name: 'Says what you will count', uses: '(count|track|driver|sessions|orders|meetings|events)', flags: 'i' },
            { name: 'Gives a time period', uses: '(week|month|days)', flags: 'i' },
            { name: 'Gives a number for the plan', uses: '\\$?\\d' },
          ],
          hints: [
            'Say the thing: my tutoring, my club’s fund, my household.',
            'Give the dates, such as the four weeks starting on Monday.',
            'Name the driver and a planned surplus with a dollar figure.',
          ],
          solution: 'For four weeks starting Monday, I will budget my weekend tutoring. I will count the sessions I teach, and I plan twelve at $30 each. My costs are $4 of transport per session and $20 of materials. I plan a surplus of $292 and want at least $200. I will explain any variance over 10% and over $5.',
          review: 'The professor looks for a real project, a period, a driver, a plan figure, and a rule for explaining variances.',
          after: 'That is a project statement. Put it at the top of your Plan tab.',
        },
      },
      {
        note: {
          prompt: 'Write your project’s volume driver, and one reason it is the right thing to count.',
          example: 'Sessions taught, because transport is paid per session.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Your homework today is the plan itself. Do it for real, with your real numbers. Next time, you put in what actually happens.' },
    ],
    recap: [
      'A good project is real, has money moving each week, has records you can see and something countable to drive the costs.',
      'List each cost as fixed or variable, compute the planned surplus, and find the volume needed for your target.',
      'Set your rule for explaining a variance before you begin, such as over 10% and over $5.',
      'Use only your own money, or a group’s with permission, and never store account numbers or passwords in the file.',
    ],
    words: [
      { term: 'volume driver', means: 'the activity you count that makes variable cost rise and fall' },
      { term: 'planned surplus', means: 'revenue minus all costs, as planned before the period begins' },
      { term: 'assumption', means: 'a number your plan rests on, such as sessions planned or price per session' },
      { term: 'plan tab', means: 'the spreadsheet page that holds your assumptions in single cells' },
    ],
    homework: {
      deed: 'Pick your project, write its statement and build its budget tab',
      how: '1. Choose a real project that passes the five tests on the board. 2. Write a three-to-five sentence project statement: what, which four weeks, what you will count, planned surplus. 3. In a spreadsheet, make a tab called Plan. Put the statement at the top. 4. List each line as fixed or variable with its amount, the planned volume, the planned surplus and your target. 5. Add your rule for explaining a variance. Save the file and name it with your project and the dates.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 14
  {
    id: 'hca302-14',
    title: 'Do it: log the real numbers and build the report',
    minutes: 14,
    goals: [
      'Record real actuals in a log with a consistent set of categories',
      'Build a report that pulls from the log and flexes the budget',
      'Compute volume, spending and surplus variances from your own data',
    ],
    steps: [
      {
        say: 'Now the doing. A budget is a promise. This lesson is where you start keeping score, with real numbers from your own project.',
        board: {
          title: 'Lesson 14 · Do It',
          lines: [
            'Collect the actuals from real records',
            'A log tab and a report tab',
            'Flex the budget to the volume you really had',
            'Find the variances, and the one that matters',
          ],
        },
      },
      { say: 'Actuals come from records, not memory: receipts, a payment app’s history, a bank statement, the treasurer’s book. No record? Start one today.' },
      {
        say: 'Keep a log. One row for each thing that happened, entered within a few days, never from memory at the end of the month.',
        board: {
          title: 'The workbook, three tabs',
          lines: [
            'Plan: your assumptions, one per cell',
            'Log: date · line · amount · note',
            'Report: budget, flex, actual, variance, flag',
            'The Report reads the Plan and the Log',
            'Change a number once, in one place',
          ],
        },
      },
      { say: 'The Report adds the Log by line with a formula called SUMIF: add the log amounts whose line matches this name. Then nothing needs retyping.' },
      { say: 'Do the log a little at a time: five minutes on a Sunday evening beats an hour of guessing at the end. Small, regular and honest is the habit.' },
      { say: 'Consistent names matter. If you write “bus” on Monday and “transport” on Friday, SUMIF sees two different lines and your total comes up short.' },
      {
        lab: {
          title: 'Tidy a raw log',
          at: 0,
          intro: 'Come to the demonstration table. Winston has Sam’s raw log from week one. It is messy, which is normal. We will tidy it, one row at a time.',
          steps: [
            {
              do: 'Sort a bus fare into its line',
              ask: 'Sam paid $6 to ride to a session. Which budget line gets it?',
              replies: ['Transport', 'Materials', 'Revenue'],
              right: 0,
              why: 'Fares to a session are transport, a variable cost of the sessions. Putting it under another name would make SUMIF miss it.',
            },
            {
              do: 'Decide about a personal expense',
              see: 'Sam also bought himself a $12 pizza after a session. It is in his receipts, so it is in the pile.',
            },
            {
              do: 'Judge the pizza',
              ask: 'Does the pizza belong in the project’s log?',
              replies: ['Yes, as materials', 'No: it is a personal expense, not a cost of tutoring', 'Yes, as transport'],
              right: 1,
              why: 'The log holds what the project cost. A personal meal is not a cost of tutoring. Mixing the two makes the project look worse than it was.',
            },
            {
              do: 'Mark an estimate',
              see: 'Sam forgot to log a $4 bus fare from Saturday. He enters it with the note “about $4, estimated.” An honest estimate marked as one is fine.',
            },
          ],
          record: 'What is one expense in your project that you might be tempted to leave out or fold into another line?',
          after: 'Clean rows, clear names and honest notes. The report is only as good as the log.',
        },
      },
      {
        check: {
          ask: 'Why enter each expense in the log within a few days, rather than at the end of the month?',
          replies: ['Memory fades and receipts get lost, so totals drift from the truth', 'Spreadsheets only work on weekends', 'It makes the budget bigger', 'It is required by law'],
          right: 0,
          why: 'Records fade fast. A few days’ delay is fine, but a month’s delay turns the log into a guess, and a guess is not an actual.',
        },
      },
      {
        say: 'Here are Sam’s four weeks. He taught ten sessions, not twelve. Some of the plan did not happen, and that is exactly why we flex.',
        board: {
          title: 'Sam · plan against actual',
          lines: [
            'Sessions: plan 12 · actual 10',
            'Revenue: plan $360 · actual $305 (one $5 tip)',
            'Transport: plan $48 · actual $46',
            'Materials: plan $20 · actual $24',
            'Surplus: plan $292 · actual $235',
          ],
        },
      },
      {
        say: 'You can lay the whole method out as one short table. Here it is for Sam. Notice the three columns.',
        board: {
          title: 'Sam · the flex table',
          lines: [
            'Revenue: plan 360 · flex 300 · actual 305',
            'Transport: plan 48 · flex 40 · actual 46',
            'Materials: plan 20 · flex 20 · actual 24',
            'Surplus: plan 292 · flex 240 · actual 235',
            'Volume gap 52 (292 − 240) · spending gap 5 (240 − 235)',
          ],
        },
      },
      { say: 'Against the plan, the surplus is $57 short. But he taught two fewer sessions, so part of that is just volume. The flex budget separates the two.' },
      {
        solve: {
          title: 'Sam’s flex surplus',
          prompt: 'Flex Sam’s plan to the ten sessions he really taught: revenue $30 a session, transport $4 a session, materials a fixed $20. What surplus does the flex budget show?',
          answer: 240,
          unit: 'dollars',
          accept: ['$240', '240.00'],
          hints: [
            'Revenue at ten sessions: 10 × $30 = $300.',
            'Transport: 10 × $4 = $40. Materials: $20.',
            'Revenue − transport − materials: 300 − 40 − 20.',
          ],
          solution: 'Revenue = 10 × 30 = $300. Transport = 10 × 4 = $40. Materials = $20. Flex surplus = 300 − 40 − 20 = $240.',
          after: 'Two hundred forty. That is what the plan would have produced for ten sessions.',
        },
      },
      { say: 'Against that, the actual surplus was $235, only $5 short. So of the $57 gap, $52 was fewer sessions, and just $5 was how the money behaved.' },
      {
        check: {
          ask: 'Sam’s surplus was $57 under plan, but $5 under the flex budget. What does that tell him?',
          replies: ['He overspent badly', 'Most of the gap came from teaching fewer sessions, not from spending', 'The plan was wrong about prices', 'The flex budget is mistaken'],
          right: 1,
          why: 'The flex budget moves the plan to the volume that really happened. Most of the gap, $52, was volume, and only $5 came from how money behaved.',
        },
      },
      { say: 'Now one for you. Mia’s market weekend: she planned 40 items but sold 36. Her ingredients cost $40. Flex her ingredients first.' },
      {
        solve: {
          title: 'Mia’s ingredient variance',
          prompt: 'Mia’s ingredients were budgeted at $1 per item. She sold 36 items and spent $40 on ingredients. What is her spending variance against the flex budget, in dollars?',
          answer: 4,
          unit: 'dollars',
          hints: [
            'Flex ingredients: 36 × $1.',
            'That is $36.',
            'Actual minus flex: 40 − 36. Favorable or not?',
          ],
          solution: 'Flex = 36 × 1 = $36. Actual $40 − $36 = $4 over, unfavorable. Perhaps she bought for 40 and did not sell all of it.',
          after: 'Four dollars over, and a good question to ask: did she buy for the plan, not for the sales?',
        },
      },
      { say: 'Read the report in order: volume, then the lines that move with it, then the fixed lines, then the surplus. Ask “why” of anything that gets a flag.' },
      {
        explain: {
          ask: 'In your own words: why do you build a flex column instead of comparing your actual to the plan?',
          look: ['volume', 'plan', 'flex', 'happened'],
          model: 'The plan assumed a volume that may not have happened. The flex column moves the plan to the volume that actually occurred, so what is left in the gap is how the money behaved.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Your homework: put your real actuals in the log and build the report. Even two weeks of real data is worth more than a perfect plan with none.' },
    ],
    recap: [
      'Take actuals from records, enter them in a log within days, and use the same line names as the budget.',
      'Keep three tabs: Plan, Log and Report, with the Report reading the others by formula such as SUMIF.',
      'Flex the plan to the volume that really happened, then split the gap into volume and spending.',
      'Keep personal items out of the project’s log, and mark any estimate as an estimate.',
    ],
    words: [
      { term: 'log', means: 'a list with one row for each thing that happened: date, line, amount and note' },
      { term: 'SUMIF', means: 'a spreadsheet formula that adds the amounts whose label matches a given name' },
      { term: 'actuals', means: 'what really happened, taken from records' },
      { term: 'estimate', means: 'an amount you did not record but are fairly sure of, which you mark as such' },
    ],
    homework: {
      deed: 'Log your real numbers for at least two weeks and build the report tab',
      how: '1. Open your workbook. Add a Log tab with the columns date, line, amount and note. 2. Enter every real income and cost of your project so far, using exactly the line names from your Plan. 3. Make a Report tab with columns budget, flex, actual and variance (actual minus flex) for each line. 4. For actual use =SUMIF(Log!B:B,"Transport",Log!C:C), changing the name for each line. 5. Make the flex column with your actual volume times each variable amount; a fixed line keeps its plan amount. 6. Save the file.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 15
  {
    id: 'hca302-15',
    title: 'Check and improve: tie out, test and revise',
    minutes: 13,
    goals: [
      'Tie your workbook’s totals to the records you took them from',
      'Find the usual formula mistakes by checking, not by hope',
      'Explain a flagged variance and revise your plan from what you learned',
    ],
    steps: [
      {
        say: 'You have a workbook with real numbers in it. Before anyone sees it, you check it. Professionals do this every time, and it is where trust is earned.',
        board: {
          title: 'Lesson 15 · Check and Improve',
          lines: [
            'Tie out: do your totals match the records?',
            'Test the formulas, with your own hands',
            'Explain the flagged variances',
            'Revise the plan from what you learned',
          ],
        },
      },
      { say: 'Tying out means comparing your total to an outside source. Does the log’s transport add up to the receipts? Does revenue match the account?' },
      { say: 'If it does not tie, do not guess. Find the difference. A small gap you can explain is fine. A small gap you ignore is how a large one starts.' },
      {
        say: 'Here is a case. Sam’s transport receipts add up to $46. His report says $39. Seven dollars are missing, and the formula is the first suspect.',
        board: {
          title: 'Sam’s transport, found short',
          lines: [
            'Log rows: 6, 8, 5, 7, 6, 7, 7 → receipts total $46',
            'The report cell: =SUM(C2:C7)',
            'It covers six rows. The log has seven.',
            'The last row, $7, is left out',
            'Fix: =SUMIF over the whole column, or extend the range',
          ],
        },
      },
      {
        solve: {
          title: 'How much was missed?',
          prompt: 'Sam’s log has seven transport amounts: 6, 8, 5, 7, 6, 7, 7. His formula adds only the first six. How many dollars does it leave out?',
          answer: 7,
          unit: 'dollars',
          hints: [
            'The first six add to 39.',
            'The total of all seven is 46.',
            'The difference is the seventh row.',
          ],
          solution: 'The seven amounts total 46. The first six total 6 + 8 + 5 + 7 + 6 + 7 = 39. The formula missed 46 − 39 = $7, the last row.',
          after: 'Seven dollars, found in a minute by tying out. A formula that stops one row short is one of the commonest mistakes there is.',
        },
      },
      {
        say: 'Learn this short list. Each item has wrecked a spreadsheet somebody trusted.',
        board: {
          title: 'The usual formula mistakes',
          lines: [
            'A range that stops short, or starts late',
            'A number typed over a formula',
            'A sign flipped: actual − budget, one way throughout',
            'Names that differ: “bus” and “transport”',
            'A percent calculated on the wrong base',
          ],
        },
      },
      {
        check: {
          ask: 'A total is typed as a plain number over what was a formula. Why is that dangerous?',
          replies: ['It makes the sheet slow', 'It will not update when the data changes, and no one can see it was typed', 'It changes the font', 'It is allowed in any report'],
          right: 1,
          why: 'A typed number looks like a formula’s result but never updates. Next month’s data changes, and the total silently stays wrong.',
        },
      },
      {
        lab: {
          title: 'Break the workbook',
          at: 1,
          intro: 'Come to the whiteboard wall. Winston has Sam’s workbook up. Your job is to break it, on purpose. A checker hunts for what is wrong.',
          steps: [
            {
              do: 'Spot-check one line by hand',
              ask: 'Sam’s report says revenue $305. His log has ten sessions at $30 and a $5 tip. What does a hand check give?',
              replies: ['$300', '$305', '$310'],
              right: 1,
              why: 'Ten sessions at $30 is $300, plus the $5 tip is $305. The hand check ties to the report, so that line passes.',
            },
            {
              do: 'Check the signs',
              see: 'Transport actual is $46 and the flex is $40. The variance cell shows +6. In this sheet variance means actual minus flex, so for a cost a plus means unfavorable.',
            },
            {
              do: 'Judge the percent',
              ask: 'Materials ran $4 over a $20 budget. What percent over is that?',
              replies: ['4%', '20%', '24%'],
              right: 1,
              why: '4 ÷ 20 = 20%. The percent uses the budget as its base. Dividing by the actual of $24 would give 17% and understate the miss.',
            },
            {
              do: 'Apply your rule',
              see: 'Sam’s rule is over 10% and over $5. Transport is $6 and 15%, so it is flagged. Materials is 20% but only $4, so it is not.',
            },
          ],
          record: 'Which of the five mistakes on the board are you most likely to make in your own workbook?',
          after: 'Every check you run is one fewer thing for a skeptical reader to find first.',
        },
      },
      { say: 'Do not hide the checks. A workbook with its checks showing earns more trust than one that only claims to be right.' },
      { say: 'Now explain what the rule flags. Transport ran $6 over the flex. Ask the question you would ask a manager: what happened?' },
      { say: 'Sam’s answer: two sessions were across town, so the bus cost more. That is a cause, and it suggests a plan change: budget $4.60 a session, not $4.' },
      {
        solve: {
          title: 'The percent over',
          prompt: 'Transport ran $6 over a flex budget of $40. By what percent is that, against the flex budget?',
          answer: 15,
          unit: '%',
          accept: ['15%'],
          hints: [
            'The percent is the variance divided by the flex.',
            '6 ÷ 40.',
          ],
          solution: '6 ÷ 40 = 0.15, which is 15%. Over Sam’s 10% and $5 rule, so it is flagged.',
          after: 'Fifteen percent. Now you know what to do with the plan.',
        },
      },
      { say: 'Improving is the point. Change the plan from what you learned: a better rate, a fixed cost you forgot, a volume you overestimated.' },
      {
        say: 'When you revise, change the plan, not the actuals. The actuals are what happened. Only the plan may learn.',
        board: {
          title: 'Revise honestly',
          lines: [
            'Never change an actual to fit the plan',
            'Change the plan for the next period, and say why',
            'Keep the old plan beside the new one',
            'Write the change in the change log',
            'Date every change',
          ],
        },
      },
      { say: 'Ask one other person to read your workbook. Tell them to find what is wrong. A good reviewer will find something in ten minutes, and you will be glad.' },
      {
        note: {
          prompt: 'Write three things you checked in your workbook, and the one thing you changed in the plan.',
          example: 'Tied the total to receipts, checked the signs, checked a range. Changed transport to $4.60 a session.',
        },
      },
      {
        check: {
          ask: 'You ask a friend to review your workbook. What should you ask her to do?',
          replies: ['Tell you it looks great', 'Try to find a number or formula that is wrong', 'Copy it for her own project', 'Fix it without telling you'],
          right: 1,
          why: 'A reviewer is most useful when she is trying to break it. A friend who only says “looks great” has not helped you find anything.',
        },
      },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'Keep a short change log: what you changed and why. When someone asks how you know it is right, that log is your answer.' },
    ],
    recap: [
      'Tie out: compare each total to the records it came from, and find the cause of any difference.',
      'Look for the usual mistakes: ranges that stop short, typed-over formulas, flipped signs, mismatched names and the wrong base for a percent.',
      'Explain what your rule flags, then revise the plan from what you learned.',
      'Ask someone to try to break your workbook, and keep a change log.',
    ],
    words: [
      { term: 'tie out', means: 'to compare a total in your work with the outside records it came from' },
      { term: 'spot-check', means: 'to recompute one line by hand to see if the sheet agrees' },
      { term: 'change log', means: 'a short list of what you changed in a workbook and why' },
      { term: 'reviewer', means: 'someone who reads your work looking for what is wrong' },
    ],
    homework: {
      deed: 'Tie out your workbook, test three formulas and have someone review it',
      how: '1. Add a Checks tab. 2. Tie out: for revenue and each cost line, write your report’s total, the total from your receipts or statement and the difference. 3. Spot-check three report cells by adding the log rows by hand. 4. Look at your report for each of the five usual mistakes. 5. Ask one person to find anything wrong in it, and write down what they found. 6. Add a change log tab listing at least one change to your plan and why.',
    },
  },

  // ───────────────────────────────────────────────────────────── Lesson 16
  {
    id: 'hca302-16',
    title: 'Finish and show it: summary, résumé and interview',
    minutes: 14,
    goals: [
      'Write a one-page summary a reader can use in a minute',
      'Describe the project truthfully on a résumé and in an interview',
      'Name what to learn next to move toward healthcare finance',
    ],
    steps: [
      {
        say: 'Last lesson of Healthcare Finance. You have a plan, real numbers and a checked workbook. Now you finish it, show it and say what you did.',
        board: {
          title: 'Lesson 16 · Finish and Show It',
          lines: [
            'A one-page summary',
            'A résumé line that is true and specific',
            'A sixty-second story for an interview',
            'What to learn next',
          ],
        },
      },
      { say: 'Before you write, decide who will read it: a club treasurer, a parent, a future boss. The reader decides what to leave out.' },
      { say: 'People who read a finance report have little time. They read the top first. Put the answer there, then the proof, then the next step.' },
      {
        say: 'Here is Sam’s one page. Copy its parts for your own.',
        board: {
          title: 'The one-page summary',
          lines: [
            'Headline: what happened, in one sentence',
            'Three numbers: plan, flex, actual surplus',
            'Two variances, each explained',
            'One recommendation for the next four weeks',
            'Where the numbers came from, and what is estimated',
          ],
        },
      },
      { say: 'Sam’s headline: “I taught ten sessions, not twelve, and earned a $235 surplus, $5 below what ten sessions should produce.” Plain, and complete.' },
      {
        solve: {
          title: 'The percent in the headline',
          prompt: 'Sam’s surplus was $235 against a flex surplus of $240. How far below the flex budget was it, as a percent of the flex, to one decimal?',
          answer: 2.1,
          tolerance: 0.1,
          unit: '%',
          accept: ['2.1%'],
          hints: [
            'The gap is 240 − 235 = $5.',
            'Divide by the flex budget: 5 ÷ 240.',
          ],
          solution: 'Gap = 240 − 235 = $5. 5 ÷ 240 = 0.0208, about 2.1%. Against the original plan of $292 the gap is $57, or 19.5%, but the flex tells the fair story.',
          after: 'Two point one percent. A fair number, and one a reader can trust.',
        },
      },
      {
        check: {
          ask: 'Which number belongs in the summary’s headline comparison, and why?',
          replies: ['The plan, because it is the first number', 'The flex budget, because it fits the volume that really happened', 'Last year’s result, because it is longer', 'The best week, because it is flattering'],
          right: 1,
          why: 'The flex budget compares like with like. The plan assumed a volume that did not happen, and a best week is cherry-picking. Fair comparisons build trust.',
        },
      },
      {
        say: 'Now the résumé. Employers read a line in seconds. A good one has an action, the thing, and a number. And it is true.',
        board: {
          title: 'A résumé line, built',
          lines: [
            'Action: built, tracked, analyzed, reduced',
            'The thing: a four-week budget in a spreadsheet',
            'The number: ten sessions, a $5 gap to flex',
            'True, and nothing more',
            'Never claim a hospital job you did not have',
          ],
        },
      },
      { say: 'Be ready to show the workbook if asked. A line you can back up with a file is worth ten that you cannot.' },
      { say: 'Honesty is the rule. You did not run a hospital department. You ran a small budget the way one is run. Say that, and let the skill speak.' },
      {
        code: {
          title: 'Write your résumé line',
          kind: 'write',
          prompt: 'Write one or two sentences for a résumé that describe your project: an action, the thing you built or tracked, and at least one real number.',
          starter: 'Responsible for budgeting.',
          tests: [
            { name: 'Between 18 and 50 words', words: [18, 50] },
            { name: 'One or two sentences', sentences: [1, 2] },
            { name: 'Starts with an action word', uses: '^\\s*(Built|Created|Tracked|Analyzed|Budgeted|Compared|Designed|Managed|Reconciled|Tied)', flags: 'i' },
            { name: 'Has a number', uses: '\\d' },
            { name: 'Avoids empty phrases', lacks: '(responsible for|hard-working|hardworking|team player)', flags: 'i' },
          ],
          hints: [
            'Start with a verb: Built, Tracked or Compared.',
            'Name the thing: a four-week budget in a spreadsheet, with a flex column.',
            'End with a real number from your own workbook.',
          ],
          solution: 'Built and tracked a four-week budget for a tutoring side job in a spreadsheet, flexing it to actual sessions taught. Tied totals to receipts and explained a 15% transport variance, which led me to revise the plan.',
          review: 'The professor looks for an action verb, the thing built, a real number, truth, and no empty phrases.',
          after: 'That is a line a hiring manager can picture. It is specific and it is true.',
        },
      },
      { say: 'An interviewer will ask about it. Use four beats: the situation, your task, what you did and what happened. About a minute, with one number.' },
      {
        explain: {
          ask: 'Say, in your own words, your project in under a minute: the situation, what you did and what happened.',
          look: ['budget', 'tracked', 'variance', 'learned'],
          model: 'I ran a small tutoring job and needed to know if it paid. I built a four-week budget, tracked every dollar, flexed it to the sessions I really taught, and found a transport variance that led me to change my plan.',
        },
      },
      {
        check: {
          ask: 'An interviewer asks what you learned. Which answer is best?',
          replies: ['Nothing; it was easy', 'That my first budget was wrong, so I tied it out and revised the plan', 'That budgets are always right', 'That I should not track expenses'],
          right: 1,
          why: 'Honest learning shows judgment. Saying the plan was wrong, then how you checked and fixed it, is exactly what a finance employer wants to hear.',
        },
      },
      {
        say: 'Where next? HFMA, the Healthcare Financial Management Association, offers courses and a certification for finance people. Its site is free to browse.',
        board: {
          title: 'What to learn next',
          lines: [
            'Spreadsheets: formulas, PivotTables, charts',
            'Accounting, and cost accounting for health care',
            'HCA 303 and 304: law, ethics, quality and operations',
            'HFMA courses, and a hospital volunteer or finance internship',
            'A work-study role in a campus or clinic business office',
          ],
        },
      },
      { say: 'Put the summary where people can see it: a portfolio folder, or a PDF to attach to applications. Keep the workbook behind it as proof.' },
      { pause: 'Any questions so far? Ask me anything — hold V to talk, or type it.' },
      { say: 'You started with a hospital’s balance sheet. You finish with something you built and can show. That is how the numbers become work. Well done.' },
    ],
    recap: [
      'A one-page summary leads with the answer: the headline, three numbers (plan, flex, actual), two explained variances and one recommendation.',
      'Compare actual to the flex budget in a headline, not to a plan the volume did not follow.',
      'A résumé line has an action, the thing you did and a real number, and it is true. Never claim work you did not do.',
      'Tell the project in four beats: situation, task, action, result, and say what you learned.',
    ],
    words: [
      { term: 'one-page summary', means: 'a single page leading with the answer, then the numbers, the explanations and a recommendation' },
      { term: 'portfolio', means: 'a folder or page of work you can show to an employer or a school' },
      { term: 'résumé line', means: 'a one-sentence description of something you did: an action, the thing and a number' },
      { term: 'HFMA', means: 'the Healthcare Financial Management Association, a professional group for healthcare finance' },
    ],
    homework: {
      deed: 'Finish the summary, write two résumé lines and tell it to one person',
      how: '1. Open your checked workbook. 2. Write a one-page summary: a headline, plan, flex and actual surplus, two explained variances, one recommendation and your sources. Save it as a PDF. 3. Write two résumé lines about the project, each with an action, the thing and a real number. 4. Say the project aloud in under a minute using four beats, and record it on your phone if you like. 5. Show the summary and tell the story to one person, and ask what was unclear. 6. Save everything in one folder. If the money was a group’s, ask its treasurer before you share the summary.',
      link: 'https://www.hfma.org/',
    },
  },
];

// ─────────────────────────────────────────────────────────────── The final test
export const EXAM = [
  {
    ask: 'A hospital has current assets of $48 million and current liabilities of $32 million. What is its current ratio?',
    replies: ['0.67', '15', '1.5', '1.67'],
    right: 2,
    why: 'Current ratio = current assets ÷ current liabilities = 48 ÷ 32 = 1.5. Above 1 means it can cover its short-term bills. The 0.67 turns the fraction upside down.',
  },
  {
    ask: 'A hospital has $30 million in net receivables and $365 million a year of net patient revenue. What are its days in receivables?',
    replies: ['30 days', '12 days', '365 days', '3 days'],
    right: 0,
    why: 'Revenue per day = 365 ÷ 365 = $1 million. Receivables of $30 million is 30 days of revenue. That is how long, on average, it waits to be paid.',
  },
  {
    ask: 'Cash is $25 million. Operating expenses are $200 million a year, including $17.5 million of depreciation. What are days cash on hand?',
    replies: ['45 days', '46 days', '125 days', '50 days'],
    right: 3,
    why: 'Cash expenses = 200 − 17.5 = $182.5 million a year, or $0.5 million a day. 25 ÷ 0.5 = 50 days. Depreciation is non-cash, so it is removed.',
  },
  {
    ask: 'A patient with a good income and insurance never pays his $400 share. A mother who qualifies for the hospital’s aid is never billed. How are the two classified?',
    replies: ['Both charity care', 'His is bad debt; hers is charity care', 'His is charity care; hers is bad debt', 'Both bad debt'],
    right: 1,
    why: 'Bad debt is a bill the patient was expected to pay and didn’t. Charity care is care given free or reduced to someone who qualifies under the financial assistance policy.',
  },
  {
    ask: 'A hospital has $250 million of operating revenue and $245 million of operating expenses. What is the operating margin?',
    replies: ['2%', '5%', '20%', '98%'],
    right: 0,
    why: 'Operating income = 250 − 245 = $5 million. Margin = 5 ÷ 250 = 2%. The 98% is expenses as a share of revenue, the opposite of the margin.',
  },
  {
    ask: 'What best describes a nonprofit hospital’s bargain with the public?',
    replies: ['It may not earn a surplus', 'It pays dividends to donors', 'Tax exemption in return for community benefit, with surplus reinvested', 'It is owned by the government'],
    right: 2,
    why: 'A nonprofit has no owners and keeps its surplus for the hospital. It is exempt from federal income tax in exchange for community benefit. It needs a margin to replace equipment and repay debt.',
  },
  {
    ask: 'A department budgeted 500 visits at $30 of supplies each. It had 600 visits and spent $19,200. What is the spending variance against the flex budget?',
    replies: ['$1,200 favorable', '$1,200 unfavorable', '$4,200 unfavorable', '$3,000 favorable'],
    right: 1,
    why: 'Flex budget = 600 × 30 = $18,000. Actual $19,200 minus $18,000 is $1,200 over, which is unfavorable. The $4,200 raw gap mixes in $3,000 caused by more visits.',
  },
  {
    ask: 'A clinic budgets 4 FTE staff at $50 an hour, with benefits adding 20% to wages. What is its annual labor budget?',
    replies: ['$416,000', '$332,800', '$520,000', '$499,200'],
    right: 3,
    why: 'Hours = 4 × 2,080 = 8,320. Wages = 8,320 × $50 = $416,000. With benefits, × 1.20 = $499,200. $416,000 leaves benefits out.',
  },
  {
    ask: 'A new clinic has $450,000 in fixed costs. Each visit brings $140 and uses $50 in variable costs. How many visits are needed to break even?',
    replies: ['5,000', '3,214', '9,000', '2,368'],
    right: 0,
    why: 'Contribution margin is 140 − 50 = $90. Break-even = 450,000 ÷ 90 = 5,000 visits. Dividing by the $140 payment forgets the variable cost.',
  },
  {
    ask: 'A $900,000 piece of equipment nets $300,000 a year after its running costs. What is its payback period?',
    replies: ['0.33 years', '1.5 years', '2.7 years', '3 years'],
    right: 3,
    why: 'Payback = cost ÷ annual net cash = 900,000 ÷ 300,000 = 3 years. The 0.33 turns the fraction upside down. Payback ignores what the equipment earns after year 3 and the time value of money.',
  },
  {
    ask: 'A hospital has $21 million in cash and $190 million of operating expenses, including $10 million of depreciation. What are its days cash on hand?',
    replies: ['40 days', '43 days', '91 days', '10 days'],
    right: 1,
    why: 'Take out the non-cash depreciation: 190 − 10 = 180 million a year, or 0.493 million a day. 21 ÷ 0.493 is about 43 days. Leaving depreciation in gives 40.',
  },
  {
    ask: 'Ten points of a hospital’s mix move from commercial insurance, paying $14,000 a stay, to Medicaid, paying $6,000. By how much does the average payment fall?',
    replies: ['$8,000', '$1,400', '$80', '$800'],
    right: 3,
    why: 'The gap between the two rates is 14,000 − 6,000 = 8,000. Ten points of it is 0.10 × 8,000 = $800 less per stay, at the same volume and cost.',
  },
  {
    ask: 'A clinic budgeted 2,000 visits at $5 of supplies each. It had 1,800 visits and spent $9,500. What is the spending variance against the flex budget?',
    replies: ['$500 unfavorable', '$500 favorable', '$1,000 unfavorable', '$1,000 favorable'],
    right: 0,
    why: 'Flex budget = 1,800 × 5 = $9,000. Actual $9,500 is $500 over, which is unfavorable. Against the original $10,000 it looks $500 favorable, which hides the overspending.',
  },
  {
    ask: 'A clinic has $90,000 of fixed cost. A visit pays $85 and uses $25 of variable cost. How many visits does it need for an $18,000 surplus?',
    replies: ['1,500 visits', '1,271 visits', '1,800 visits', '4,320 visits'],
    right: 2,
    why: 'Contribution margin = 85 − 25 = $60. Fixed cost plus the target is 90,000 + 18,000 = 108,000. 108,000 ÷ 60 = 1,800 visits. The 1,500 forgets the surplus target.',
  },
  {
    ask: 'A hospital’s audit report includes a going-concern paragraph. What does it say?',
    replies: ['The auditors have substantial doubt the hospital can keep operating', 'The hospital has more cash than it needs', 'The statements were not fairly presented', 'The hospital is closing next month'],
    right: 0,
    why: 'A going-concern paragraph is a warning of substantial doubt that the hospital can continue. It is not a closing notice, and it is a separate matter from whether the statements are fair.',
  },
  {
    ask: 'A manager must explain any variance over 5% and over $1,000. Which line must she explain?',
    replies: ['$20,000 budget, $20,900 actual', '$40,000 budget, $41,500 actual', '$15,000 budget, $16,200 actual', '$4,000 budget, $4,300 actual'],
    right: 2,
    why: 'Only $15,000 to $16,200 passes both tests: $1,200 is over $1,000 and 8% is over 5%. The $1,500 line is only 3.75%, and the other two miss the dollar test.',
  },
  {
    ask: 'A plan pays 120% of a $150 Medicare rate for 1,500 services a year. Variable cost is $90 a service. What yearly contribution does that leave?',
    replies: ['$270,000', '$135,000', '$45,000', '$90,000'],
    right: 1,
    why: 'Payment = 1.20 × 150 = $180. Contribution = 180 − 90 = $90 a service. 90 × 1,500 = $135,000. The $270,000 is revenue, and contribution is what is left after variable cost.',
  },
  {
    ask: 'A $200,000 machine needs $15,000 for installation and training. It brings $50,000 a year of net cash. What is the payback?',
    replies: ['4.0 years', '3.5 years', '5.0 years', '4.3 years'],
    right: 3,
    why: 'Use the full cost: 200,000 + 15,000 = $215,000. Payback = 215,000 ÷ 50,000 = 4.3 years. Using only the quote gives 4.0 and flatters the request.',
  },
  {
    ask: 'Your workbook’s transport total is $39, but your receipts add up to $46. What do you check first?',
    replies: ['Whether to round the receipts', 'Whether to lower the budget', 'Whether the variance is favorable', 'Whether the total’s formula covers every row'],
    right: 3,
    why: 'A gap between a total and its source usually means a formula that stops short or a missing row. Find the cause before you do anything else with the number.',
  },
  {
    ask: 'Which résumé line is both honest and strong for a student who tracked a club’s budget for a month?',
    replies: ['Responsible for finances at a large healthcare organization', 'Expert in healthcare finance with years of experience', 'Built and tracked a four-week club budget in a spreadsheet, flexing it to actual attendance', 'Saved the club thousands of dollars through budgeting'],
    right: 2,
    why: 'It names an action, the real thing and the method, and claims nothing untrue. The others overstate the work or claim results that never happened.',
  },
];
