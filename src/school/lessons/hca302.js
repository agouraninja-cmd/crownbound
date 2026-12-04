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
];
