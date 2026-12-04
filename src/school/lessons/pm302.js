// PM 302 — Property Budgets & Owner Reporting. Professor Bayo Oyelaran, the Model
// Apartment, in the Land Office. Four lessons and the final test; the shape is
// written at the top of ./index.js. Stations: 0 the demonstration table, 1 the
// leasing desk (Rosa), 2 the model unit (Hector, the water heater).

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 'pm302-1',
    title: 'Collecting rent: ledgers, late fees and delinquency',
    minutes: 13,
    goals: [
      'Post charges, payments and late fees on a resident ledger',
      'Apply a lease’s late-fee terms and read a running balance',
      'Measure delinquency and read an aging report',
    ],
    steps: [
      {
        say: 'Welcome back. You have learned to fill a building. Now the money side. A building that is full but unpaid is only a nice-looking problem.',
        board: {
          title: 'Collecting Rent',
          lines: [
            'The resident ledger: one page per household',
            'Due date, grace period and late fee',
            'Delinquency and the aging report',
            'A routine that collects without drama',
          ],
        },
      },
      { say: 'When I ran the night shift, I thought rent just showed up. Then I bought the building. Rent is a process, and it has to be run every month.' },
      {
        say: 'The core record is the resident ledger. One per household. Every charge and every payment is a line, and the last number is what they owe.',
        board: {
          title: 'A resident ledger',
          lines: [
            'Date · What · Charge · Payment · Balance',
            'Apr 1 · April rent · 1,200 · · 1,200',
            'Apr 3 · Payment · · 1,000 · 200',
            'Charges push the balance up. Payments pull it down.',
          ],
        },
      },
      { say: 'Never edit an old line. A mistake is fixed with a new line that reverses it. That way the history is honest, and an auditor can follow it.' },
      {
        say: 'The lease sets the terms. Rent is due on a day, usually the 1st. Some leases give a grace period, and a late fee follows if rent is unpaid at its end.',
        board: {
          title: 'Late-fee terms (from the lease)',
          lines: [
            'Rent due the 1st · grace through the 5th',
            'Fee: 5% of monthly rent, posted on the 6th',
            'Fee must be in the lease, and lawful',
            'Many states cap fees or set a grace period: check yours',
          ],
        },
      },
      {
        check: {
          ask: 'The lease charges 5% of monthly rent as a late fee. Rent is $1,500. A resident is $100 short on the 6th. What fee is posted?',
          replies: ['$5, which is 5% of the $100 shortfall', '$75, which is 5% of the $1,500 rent', 'None, because only $100 is late', '$100, the amount that is short'],
          right: 1,
          why: 'This lease sets the fee as a percent of the monthly rent, so it is $75 no matter how small the shortfall. Always read how the fee is defined.',
        },
      },
      {
        lab: {
          title: 'Posting one household’s ledger',
          at: 1,
          intro: 'Come to the leasing desk. Rosa has unit 3B’s ledger open. Rent is $1,200, grace runs through the 5th, and the fee is 5% of rent.',
          steps: [
            {
              do: 'Post April’s rent charge on the 1st',
              see: 'A new line: Apr 1, April rent, charge 1,200. The balance column reads $1,200.',
            },
            {
              do: 'Post the resident’s payment on the 3rd',
              see: 'The resident pays $1,000 by money order. Payment 1,000 goes in the payment column and the balance drops to $200. Not paid in full.',
            },
            {
              do: 'Check the ledger on the 6th',
              ask: 'It is the 6th and $200 of April’s rent is still unpaid. What do you post?',
              replies: ['A $60 late fee, 5% of the $1,200 rent', 'A $10 late fee, 5% of the $200 owed', 'Nothing, because the resident paid most of it'],
              right: 0,
              why: 'The lease says 5% of monthly rent, posted when rent is not paid in full after the grace period. 5% of $1,200 is $60. The balance becomes $260.',
            },
            {
              do: 'Post May’s rent charge on the 1st',
              see: 'Another line: May rent, charge 1,200. The balance is now $260 plus $1,200, which is $1,460.',
            },
            {
              do: 'Post a $1,200 payment on May 2nd',
              ask: 'The resident pays $1,200 on May 2nd. What balance does the ledger show?',
              replies: ['$0, because a full month was paid', '$260, the unpaid April rent and the fee', '$1,460, because the payment is not posted yet'],
              right: 1,
              why: '$1,460 − $1,200 = $260. The resident is still one short payment behind. If payments clear the oldest charge first, May is now the month that is $260 short.',
            },
          ],
          record: 'In your own words: why does one short payment keep showing up on the ledger month after month?',
          after: 'That is the job: post what happened, nothing more, and let the ledger tell the story.',
        },
      },
      { say: 'Rosa makes it look easy, but the ledger is only as good as the habit. Post every payment the day it arrives, with the date it came in.' },
      { say: 'Which charge does a payment pay first? Many leases say the oldest first. If so, a household that starts behind will stay behind. Check your lease.' },
      { say: 'Now measure the whole building. Delinquency is rent that is owed and unpaid past its due date. The rate tells the owner how healthy collections are.' },
      {
        say: 'The aging report sorts everything unpaid by how long it has been owed. Old money is hard money. The longer a debt sits, the less likely it is paid.',
        board: {
          title: 'Aging report (unpaid rent)',
          lines: [
            'Current · 1–30 days · 31–60 · 61–90 · over 90',
            'Delinquency rate = unpaid rent ÷ rent billed',
            'Billed $66,000, unpaid $3,300 → 5%',
            'Bad debt: unpaid rent written off as never to be collected',
          ],
        },
      },
      {
        check: {
          ask: 'A household’s February rent, due Feb 1, is still unpaid on March 15. In which column of the aging report does it sit?',
          replies: ['Current', '1–30 days', '31–60 days', '61–90 days'],
          right: 2,
          why: 'February 1 to March 15 is 42 or 43 days. That is in the 31–60 column. Most managers act long before then; the report shows where the follow-up failed.',
        },
      },
      {
        say: 'A good routine is calm and the same every month. A reminder before the due date, a fee on the 6th, a call, then written notice in your state’s form.',
      },
      {
        solve: {
          title: 'The delinquency rate',
          prompt: 'A building bills $66,000 in rent for March. By the 10th, $62,700 has been paid. What is the delinquency rate, as a percent of rent billed?',
          answer: 5,
          tolerance: 0.1,
          unit: 'percent',
          accept: ['5%', '5.0'],
          hints: [
            'Unpaid rent = billed minus paid = $66,000 − $62,700.',
            'Unpaid is $3,300. Divide by what was billed, $66,000, then multiply by 100.',
          ],
          solution: 'Unpaid = 66,000 − 62,700 = $3,300. Rate = 3,300 ÷ 66,000 = 0.05 = 5%.',
          after: 'Five percent. Owners watch that number month to month. A jump says something changed.',
        },
      },
      { say: 'One firm rule. Never lock out a household or shut off a utility to force payment. That is called self-help, and it is illegal in most places.' },
      { pause: 'Questions about ledgers, fees or the aging report before we go on?' },
      { say: 'Rent is also the owner’s income. Every unpaid dollar is a dollar missing from the bottom line we will build in the next lesson.' },
      { say: 'Ending a tenancy for nonpayment is a court process. That is PM 301. Your job here is to keep the record so clean that the court has nothing to doubt.' },
      {
        note: {
          prompt: 'In your own words: why is the resident ledger never edited, only added to?',
          example: 'The history must be honest. If a line was wrong, a new line reverses it, so anyone can see what happened and when.',
        },
      },
    ],
    recap: [
      'A ledger is one page per household: dated charges, payments and a running balance. Fix mistakes with a new line.',
      'Late fees must be in the lease and lawful. Read whether the fee is a flat amount or a percent of rent, and when it posts.',
      'Delinquency rate is unpaid rent divided by rent billed. The aging report sorts what is owed by how old it is.',
      'Collect on a routine, and never use self-help: no lockouts and no utility shutoffs.',
    ],
    words: [
      { term: 'resident ledger', means: 'the record of every charge and payment for one household, with a running balance' },
      { term: 'grace period', means: 'the days after the due date before a late fee may be charged, if the lease allows it' },
      { term: 'late fee', means: 'a charge in the lease for rent not paid in full by the end of the grace period' },
      { term: 'delinquency', means: 'rent that is owed and unpaid past its due date' },
      { term: 'aging report', means: 'a list of unpaid amounts sorted by how many days they are overdue' },
      { term: 'bad debt', means: 'rent written off because it will not be collected' },
      { term: 'self-help', means: 'forcing payment by lockout or utility shutoff; illegal in most places' },
    ],
    homework: {
      deed: 'Build a 3-month rent ledger on paper for one made-up household',
      how: 'Pick a rent, a due date, a grace period and a late fee. Write a ledger with date, description, charge, payment and balance columns. Make the household pay late once and short once. Post the late fee, carry the balance forward, and check the last balance by adding every charge and subtracting every payment.',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 'pm302-2',
    title: 'Building the annual operating budget',
    minutes: 14,
    goals: [
      'Lay out a budget from gross potential rent down to NOI',
      'Set each line from the last twelve months plus known changes',
      'Separate controllable from non-controllable expenses',
    ],
    steps: [
      {
        say: 'Every autumn the owner asks: what will this building make next year? Your budget is the answer, and the yardstick you will be held to.',
        board: {
          title: 'The Annual Operating Budget',
          lines: [
            'Income lines, down to what is really collected',
            'Expense lines, one at a time',
            'The bottom line: net operating income',
            'Starting from actuals, not from guesses',
          ],
        },
      },
      {
        say: 'The budget has a fixed shape. Start with the most the units could earn. Subtract what you will not collect, add other income: effective gross income.',
        board: {
          title: 'From rent roll to NOI',
          lines: [
            'Gross potential rent (GPR): every unit × rent × 12',
            '− vacancy and credit loss',
            '+ other income (laundry, parking, fees)',
            '= effective gross income (EGI)',
            '− operating expenses = net operating income (NOI)',
          ],
        },
      },
      { say: 'NOI leaves out the loan payment, depreciation and big replacements. It measures what the building does, not how the owner paid for it.' },
      {
        say: 'Now the method that separates a budget from a wish. Start from the last twelve months of actual results. Adjust each line for what you already know.',
        board: {
          title: 'How to set a line',
          lines: [
            'Last 12 months of actuals, line by line',
            'Add known changes: a quote, a rate, a lease, a wage',
            'Then, for what is left, a modest estimate',
            'Write the reason beside every line',
          ],
        },
      },
      {
        check: {
          ask: 'Last year’s insurance cost $21,000. The renewal quote just arrived at $23,100. What do you budget?',
          replies: ['$21,000, because that was the cost last year', '$21,630, which is last year plus 3%', '$23,100, because the quote is already known', '$22,050, which is the average of the two'],
          right: 2,
          why: 'A known number beats an estimate. The renewal is a quote you can bank on, so it goes in the budget, with a note saying where it came from.',
        },
      },
      { say: 'Owners often approve the budget in writing before the year begins. After that, it is the agreed plan, and changes need a conversation.' },
      { say: 'Income comes off the rent roll. Each lease has an end date. Budget rent at its current amount until the lease ends, then at your planned renewal rent.' },
      {
        lab: {
          title: 'Walking the unit for budget lines',
          at: 2,
          intro: 'Come to the model unit. Hector knows where a budget really lives: in the walls and the utility closet. Let’s find the lines.',
          steps: [
            {
              do: 'Check the water heater’s age label',
              see: 'The tag says it is nine years old. A tank heater lasts about ten years. It will probably need replacing within a year or so.',
            },
            {
              do: 'Decide how to plan for it',
              ask: 'This building has forty tanks, each good for about ten years. How should the budget plan for replacing them?',
              replies: ['Wait for each to fail and absorb the cost that month', 'Save a little each year in a capital reserve', 'Payroll'],
              right: 1,
              why: 'Replacements are big, rare and predictable. Saving a little each year in a reserve keeps the operating budget steady. Lesson 4 shows how.',
            },
            {
              do: 'Look at the furnace filter and the kitchen drip',
              see: 'Hector changes filters on a schedule. The drip under the sink is a small, normal repair. These are routine: repairs and maintenance.',
            },
            {
              do: 'Count what a turn costs',
              see: 'When a household leaves: clean, paint, patch, new smoke alarm battery. Hector prices one turn at about $900. That is a lab planning number, not a quote.',
            },
            {
              do: 'Budget the turn line',
              ask: 'The building has 40 units and about 20% turn each year. At $900 a turn, what does the turn line total?',
              replies: ['$3,600', '$7,200', '$36,000'],
              right: 1,
              why: '20% of 40 units is 8 turns. 8 × $900 = $7,200. Budgeting by count × cost is far better than a round number.',
            },
          ],
          record: 'In your own words: name one expense you would budget from a count × cost, and one you would take from a quote.',
          after: 'Good. Budgets built from counts and quotes survive questions. Budgets built from hope do not.',
        },
      },
      {
        say: 'Here is a full budget for a 40-unit building. Every number comes from a rent roll, a quote or last year’s actuals. Copy it down.',
        board: {
          title: 'A 40-unit budget (per year)',
          lines: [
            'GPR 40 × $1,250 × 12 = $600,000 · vacancy 6% = −$36,000',
            'Other income +$14,400 → EGI = $578,400',
            'Taxes 62,000 · insurance 21,000 · utilities 48,000',
            'Repairs 36,000 · payroll 58,000 · fee 5% of EGI 28,920',
            'Admin 9,000 · contracts 18,000 → total 280,920 · NOI 297,480',
          ],
        },
      },
      { say: 'Two ratios help. Expenses divided by EGI is the expense ratio: here 280,920 ÷ 578,400, about 49%. Expenses per unit: 280,920 ÷ 40 is $7,023 a year.' },
      {
        say: 'Owners and lenders compare those ratios with similar buildings. A number far from normal is a question you should answer before they ask.',
      },
      {
        solve: {
          title: 'Budget a 24-unit building to NOI',
          prompt: '24 units at $1,500 a month. Vacancy and credit loss 5% of potential rent. Other income $9,000 a year. Expenses: taxes $41,000, insurance $14,500, utilities $30,000, repairs $26,000, payroll $38,000, admin $7,500, contracts $12,000, plus a management fee of 5% of EGI. What is NOI?',
          answer: 229430,
          tolerance: 5,
          unit: 'dollars',
          accept: ['$229,430'],
          hints: [
            'GPR = 24 × 1,500 × 12 = $432,000. Vacancy is 5% of that. Add other income to get EGI.',
            'EGI is $419,400. The fee is 5% of EGI = $20,970. Add all the expenses (about $189,970) and subtract from EGI.',
          ],
          solution: 'GPR 432,000 − vacancy 21,600 + other 9,000 = EGI 419,400. Fee 5% × 419,400 = 20,970. Expenses: 41,000+14,500+30,000+26,000+38,000+7,500+12,000+20,970 = 189,970. NOI = 419,400 − 189,970 = $229,430.',
          after: 'That is a complete operating budget. Now it just has to come true.',
        },
      },
      {
        say: 'Some lines you can manage and some you cannot. Taxes and insurance are mostly set by others. Repairs, payroll and supplies you steer every day.',
        board: {
          title: 'Controllable or not?',
          lines: [
            'Mostly set by others: taxes, insurance, utility rates',
            'Steered by you: repairs, supplies, contracts, marketing',
            'Judge yourself on the controllable lines',
            'Give the owner early warning on the rest',
          ],
        },
      },
      {
        check: {
          ask: 'The county raises the property tax bill by $4,000, and the budget runs over. Is that a failure of management control?',
          replies: ['Yes, the manager should have prevented it', 'Not really, taxes are non-controllable, but warn the owner early', 'No, so no one needs to be told', 'Yes, because taxes are always the manager’s job'],
          right: 1,
          why: 'Taxes are set by the county. A manager cannot control them, but can watch for reassessments, help appeal when warranted, budget what is known, and tell the owner early.',
        },
      },
      { say: 'Phase the budget by month, too: heating in winter, landscaping in summer, taxes when billed. Then each month has its own yardstick.' },
      {
        explain: {
          ask: 'In your own words: why start each budget line from last year’s actuals plus known changes, instead of adding 3% to last year’s budget?',
          look: ['actual', 'known', 'quote', 'real', 'estimate'],
          model: 'Last year’s actuals show what the building really cost. Known changes, like a quote or a new lease, are facts. A flat 3% ignores both and carries old guesses forward.',
        },
      },
      { pause: 'Questions on the budget layout, or how you would set a line?' },
      { say: 'Next time: the monthly report. Your budget becomes the yardstick, and you will explain, in plain words, why the real numbers moved away from it.' },
    ],
    recap: [
      'A budget runs from GPR, less vacancy and credit loss, plus other income, to EGI, less expenses, to NOI.',
      'Set each line from the last twelve months of actuals, then add known changes: quotes, rates, leases and wages.',
      'Count × cost is a better method than a round number. Write the reason next to every line.',
      'Judge yourself on controllable lines. Warn the owner early about taxes, insurance and utility rates.',
    ],
    words: [
      { term: 'operating budget', means: 'the yearly plan of income and expenses for running a property' },
      { term: 'gross potential rent', means: 'the rent if every unit were rented at its asking rent all year' },
      { term: 'effective gross income', means: 'potential rent minus vacancy and credit loss, plus other income' },
      { term: 'net operating income', means: 'effective gross income minus operating expenses; before debt and depreciation' },
      { term: 'expense ratio', means: 'operating expenses divided by effective gross income' },
      { term: 'controllable expense', means: 'a cost the manager can steer, like repairs or supplies' },
      { term: 'actuals', means: 'what was really collected or spent, as opposed to what was budgeted' },
    ],
    homework: {
      deed: 'Draft a one-year budget for a property you know',
      how: 'Pick a small rental (your building, a friend’s, or a made-up four-unit). List the units and rents. Choose a vacancy percent and one other income line. List at least six expense lines and set each from a quote, a count × cost, or a guess you label as a guess. Calculate EGI, total expenses, NOI and the expense ratio.',
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 'pm302-3',
    title: 'The monthly owner report and variances',
    minutes: 14,
    goals: [
      'List what a monthly owner report contains',
      'Compute a variance in dollars and percent and call it favorable or not',
      'Write a variance explanation that gives cause, timing and action',
    ],
    steps: [
      {
        say: 'An owner who gets no news imagines the worst. A report each month, on time and in plain words, is the best insurance a manager has.',
        board: {
          title: 'The Monthly Owner Report',
          lines: [
            'What goes in the package',
            'Variances: actual against budget',
            'Favorable or unfavorable',
            'Explaining each one in plain words',
          ],
        },
      },
      {
        say: 'Most agreements set the report’s due date, often the 10th to the 15th after month end. Check yours. A late report is a red flag by itself.',
        board: {
          title: 'The package',
          lines: [
            'Cover letter: the month in one paragraph',
            'Income statement: budget vs. actual, month and year to date',
            'Rent roll, occupancy and the aging report',
            'Bank reconciliation and trust account balances',
            'Maintenance, capital projects and what is coming',
          ],
        },
      },
      { say: 'Think of the report as the owner’s window onto the building. Every number in it should be one you could back with a document.' },
      { say: 'The heart is the budget-against-actual statement. Each line shows what you planned, what happened, and the gap. That gap is the variance.' },
      {
        say: 'Variance is actual minus budget. Whether that is good depends on the line. More income than planned is good. More expense than planned is not.',
        board: {
          title: 'Reading a variance',
          lines: [
            'Variance $ = actual − budget',
            'Variance % = variance ÷ budget',
            'Income above budget: favorable (F)',
            'Expense above budget: unfavorable (U)',
          ],
        },
      },
      {
        check: {
          ask: 'Utilities were budgeted at $4,000 and came in at $3,700. What is the variance?',
          replies: ['+$300, unfavorable', '−$300, favorable', '−$300, unfavorable', '+$300, favorable'],
          right: 1,
          why: 'Actual minus budget is 3,700 − 4,000 = −300. A lower expense is good for the owner, so the negative sign is favorable here. Sign and meaning are separate.',
        },
      },
      {
        lab: {
          title: 'Reading October’s report',
          at: 0,
          intro: 'Come to the demonstration table. October’s owner statement is laid out. We will read it like the owner will.',
          steps: [
            {
              do: 'Read the rent line',
              see: 'Rent: budget $50,000, actual $48,200. The variance is −$1,800, or −3.6%. Income below budget is unfavorable.',
            },
            {
              do: 'Read the repairs line',
              ask: 'Repairs: budget $3,000, actual $4,500. What is the variance, and what kind?',
              replies: ['+$1,500, 50%, unfavorable', '+$1,500, 33%, favorable', '−$1,500, 50%, favorable'],
              right: 0,
              why: 'Actual minus budget is +$1,500. Divide by the budget, not the actual: 1,500 ÷ 3,000 is 50%. More expense than planned is unfavorable.',
            },
            {
              do: 'Read the late fees and other income line',
              see: 'Budget $1,500, actual $1,900. Variance +$400, +26.7%. Income above budget is favorable, but it came from late fees. Ask whether that is good news.',
            },
            {
              do: 'Choose which variances need a note',
              ask: 'The owner’s rule: explain any line off by more than 10% and $500. Which lines need a note?',
              replies: ['Rent and repairs only', 'Repairs only', 'Every line on the page'],
              right: 1,
              why: 'Rent is off 3.6%, not over 10%. Repairs: 50% and $1,500, over both. Late fees are +$400, under $500. A threshold keeps the report readable.',
            },
          ],
          record: 'In your own words: why would an owner want a note on the repairs line but not the rent line?',
          after: 'Good. A report that explains everything explains nothing. Set the threshold with the owner.',
        },
      },
      { say: 'The year-to-date column matters as much as the month. One bad month in a good year is a bump. Three in a row is a trend.' },
      {
        say: 'Next, why the gap exists. A timing variance is just money landing in a different month. A permanent variance will still be there at year end.',
        board: {
          title: 'Timing vs. permanent',
          lines: [
            'Timing: the annual insurance bill paid in March, not spread',
            'Permanent: a water heater replaced for $1,380',
            'Timing washes out by year end. Permanent does not.',
            'Say which one it is, and what it does to the year',
          ],
        },
      },
      {
        check: {
          ask: 'Taxes are paid in two installments, but budgeted over 12 months. The first installment’s month shows a big overage. What do you tell the owner?',
          replies: ['It is a timing variance that evens out when the budget catches up', 'It is a permanent overrun', 'The tax bill was a mistake', 'Nothing, the owner never reads it'],
          right: 0,
          why: 'The yearly total is unchanged. Only the month the money moved did. Saying so in the note keeps a harmless gap from looking like a problem.',
        },
      },
      { say: 'Percent lets you compare lines of different size. Five hundred dollars matters on a $1,000 line and means almost nothing on a $50,000 line.' },
      {
        solve: {
          title: 'A variance in percent',
          prompt: 'Utilities were budgeted at $4,200 for the month. The actual bill was $5,040. What is the variance as a percent of the budget? Give the number only.',
          answer: 20,
          tolerance: 0.1,
          unit: 'percent',
          accept: ['20%', '+20', '20.0'],
          hints: [
            'Variance = actual − budget = 5,040 − 4,200.',
            'The variance is $840. Divide by the budget, $4,200, not the actual.',
          ],
          solution: 'Variance = 5,040 − 4,200 = $840 over. 840 ÷ 4,200 = 0.20 = 20%. It is unfavorable, and well over a 10% threshold.',
          after: 'Twenty percent. That one gets a note.',
        },
      },
      {
        say: 'A good explanation has four parts. What happened, in specific words. Whether it will repeat. What you did or will do. What it means for the year.',
        board: {
          title: 'A variance note, in four parts',
          lines: [
            '1. What happened: specific, with a dollar figure',
            '2. One-time or continuing?',
            '3. What you did or will do about it',
            '4. Effect on the year, if any',
          ],
        },
      },
      { say: 'Bad: “Repairs over budget due to repairs.” That says nothing. Good: “Repairs ran $1,500 over because a water heater failed.” Now you try.' },
      {
        code: {
          title: 'Explain a variance to an owner',
          kind: 'write',
          prompt: 'October repairs ran $1,500 (50%) over budget. The water heater in unit 4B failed on October 12 and was replaced for $1,380. The other $120 was routine. Write the note to the owner: 40 to 110 words.',
          starter: 'Repairs were over budget due to repairs. Please advise.',
          tests: [
            { name: 'Between 40 and 110 words', words: [40, 110] },
            { name: 'Names the cause: the water heater', uses: 'water heater', flags: 'i' },
            { name: 'Gives the $1,380 cost', uses: '1,380' },
            { name: 'Says whether it will repeat', uses: 'one-time|one time|not repeat|not recur|not expected to|unlikely to (repeat|recur|happen again)|not happen again|isolated', flags: 'i' },
            { name: 'Says what you did or will do', uses: "\\b(I|we)(\\u2019ve|'ve| will| have| did| replaced| checked| inspected| plan| am| are| had)", flags: 'i' },
            { name: 'Avoids the empty “due to repairs”', lacks: 'due to repairs|because of repairs', flags: 'i' },
          ],
          hints: [
            'Start with the number and the cause: the gap, then the water heater in unit 4B and its $1,380 cost.',
            'Say plainly that it is a one-time cost, then one sentence beginning “I have” or “I will” about what you are checking next.',
          ],
          solution: 'Repairs were $1,500 (50%) over budget in October. The cause was the water heater in unit 4B, which failed on October 12 and was replaced for $1,380. The other $120 was routine work. This is a one-time cost and should not repeat this year. I have checked the age of the other heaters in the building and will report any that are near the end of their life.',
          review: 'Look for: a specific cause with the dollar figure, a clear statement of whether it repeats, one concrete action, and plain language with no jargon or blame.',
          after: 'That is a note an owner can read in ten seconds and not call you about.',
        },
      },
      { say: 'Read your note aloud before you send it. If a reasonable owner would ask a follow-up question, answer it in the note.' },
      { say: 'Tone matters. State bad news early and flatly, never on page six. An owner can forgive a surprise cost. A surprise that arrives late is harder.' },
      { pause: 'Questions on variances, thresholds or the package?' },
      {
        note: {
          prompt: 'In your own words: what are the four parts of a good variance note?',
          example: 'What happened with a dollar figure, whether it repeats, what I did or will do, and what it means for the year.',
        },
      },
    ],
    recap: [
      'The owner report has a cover note, budget-vs-actual statement, rent roll, aging, reconciliation and a look ahead.',
      'Variance = actual − budget; percent = variance ÷ budget. Above budget is favorable for income and unfavorable for expense.',
      'Set a threshold with the owner, such as 10% and $500, and explain every line over it.',
      'A good note gives the specific cause, whether it repeats, what you are doing, and the effect on the year.',
    ],
    words: [
      { term: 'variance', means: 'the difference between actual and budget for a line' },
      { term: 'favorable variance', means: 'income above budget or an expense below budget' },
      { term: 'unfavorable variance', means: 'income below budget or an expense above budget' },
      { term: 'timing variance', means: 'a difference caused by when money moves, which evens out by year end' },
      { term: 'year to date', means: 'the total from the start of the fiscal year through this month' },
      { term: 'owner statement', means: 'the monthly report of income, expenses and cash for one owner’s property' },
    ],
    homework: {
      deed: 'Write variance notes for three made-up budget lines',
      how: 'Invent a monthly budget with five lines. Give each line an actual that differs. Compute the dollar and percent variance and mark each F or U. For the three largest, write a four-part note: what happened, one-time or continuing, action, effect on the year. Read each aloud: could an owner act on it?',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 'pm302-4',
    title: 'Reserves, capital plans and trust accounts',
    minutes: 14,
    goals: [
      'Tell a repair from a capital replacement and plan a reserve',
      'Work out the yearly reserve contribution for a building component',
      'Explain why trust money is kept apart and how it is reconciled',
    ],
    steps: [
      {
        say: 'Roofs do not leak on a schedule you like. They leak in the one month the owner has no cash. A reserve is how you give the roof a savings account.',
        board: {
          title: 'Reserves and Trust Accounts',
          lines: [
            'Repair or replacement?',
            'The capital reserve and a reserve study',
            'Funding it year by year',
            'Trust accounts and reconciliation',
          ],
        },
      },
      {
        say: 'A repair keeps something working. A replacement or major upgrade makes it new or extends its life. Repairs are operating; replacements are capital.',
        board: {
          title: 'Expense or capital?',
          lines: [
            'Patch a roof leak: repair, operating expense',
            'Replace the roof: capital, from the reserve',
            'Fix a faucet: operating. New boiler: capital.',
            'Capital items are big, rare and last for years',
          ],
        },
      },
      { say: 'Owners set a dollar limit: below it, even a replacement may go through repairs. The CPA makes that call. For planning, think big, rare, long-lived.' },
      {
        check: {
          ask: 'A manager resurfaces the parking lot for $38,000, which should last about 15 years. How is it treated?',
          replies: ['A repair, paid from this month’s operating budget', 'Payroll', 'A capital item, paid from the reserve', 'Not budgeted at all'],
          right: 2,
          why: 'It is large, rare and lasts for years. Paying it from the reserve keeps the operating budget steady and the NOI honest.',
        },
      },
      {
        say: 'To plan the reserve, list every major component, how long it lasts, how old it is and what a replacement costs. That list is a reserve study.',
        board: {
          title: 'A reserve study (one line)',
          lines: [
            'Component: roof',
            'Replacement cost today: $90,000',
            'Useful life 20 years · age 12 · remaining 8',
            'Reserve already saved: $24,000',
          ],
        },
      },
      { say: 'Lenders often ask for a reserve of a few hundred dollars per unit per year. That is a place to start. The building’s own study is the real answer.' },
      {
        say: 'Two ways to fund it. Straight-line: cost divided by life, so $90,000 ÷ 20 is $4,500 a year. Or catch-up: what remains divided by the years left.',
        board: {
          title: 'Funding the roof',
          lines: [
            'Straight-line: 90,000 ÷ 20 = $4,500 a year',
            'Should have saved by now: 12 × 4,500 = $54,000',
            'Actually saved: $24,000 · behind by $30,000',
            'Catch-up: (90,000 − 24,000) ÷ 8 = $8,250 a year',
          ],
        },
      },
      { say: 'When a reserve is behind, tell the owner now. The choices: save more each year, borrow later, or leave the bill for the next owner. Be honest.' },
      {
        lab: {
          title: 'Reserve line for the water heater',
          at: 2,
          intro: 'Back to the model unit. Hector, the water heater. This one is a single unit’s tank, and a building of forty has forty of them.',
          steps: [
            {
              do: 'Read the valve and the age tag',
              see: 'The brass relief valve is its safety. The tag shows nine years of age. A tank heater lasts about ten years. A drip at the base means it is nearly done.',
            },
            {
              do: 'Ask Hector the installed price',
              see: 'Hector prices a replacement, tank and labor, at about $1,600. That is our planning figure for this lab, not a market quote. Get real quotes locally.',
            },
            {
              do: 'Compute the straight-line contribution',
              ask: 'Cost $1,600, life 10 years. What should the building set aside per heater each year?',
              replies: ['$16', '$160', '$1,600'],
              right: 1,
              why: '$1,600 ÷ 10 years = $160 per heater per year. Across 40 heaters that is $6,400 a year, set aside whether or not a heater fails this year.',
            },
            {
              do: 'Check the smoke alarm’s date',
              see: 'The date on the back is nine years ago. A smoke alarm wears out and the whole unit is replaced ten years after its date. This one goes on the list too.',
            },
            {
              do: 'Decide which list it belongs on',
              ask: 'The smoke alarm costs about $30. Is it a reserve item or an operating item?',
              replies: ['Reserve, because it wears out in ten years', 'Operating, because it is small and cheap'],
              right: 1,
              why: 'It is a small cost, so it is a normal supplies or maintenance line. But the replacement date is still tracked, because the schedule is a safety duty.',
            },
          ],
          record: 'In your own words: why set money aside for a heater that has not failed yet?',
          after: 'Exactly. A reserve is paying a bill early in small pieces so it never arrives all at once.',
        },
      },
      {
        solve: {
          title: 'The catch-up reserve for a roof',
          prompt: 'A roof will cost $90,000 to replace. It has 8 years of life left, and $24,000 is already reserved for it. How much should be set aside each year over the remaining 8 years, ignoring inflation and interest?',
          answer: 8250,
          tolerance: 1,
          unit: 'dollars a year',
          accept: ['$8,250', '8250.00'],
          hints: [
            'First find how much is still needed: the cost minus what is already saved.',
            'You still need $66,000. Divide by the 8 remaining years.',
          ],
          solution: 'Still needed: 90,000 − 24,000 = $66,000. Spread over 8 years: 66,000 ÷ 8 = $8,250 a year. Costs rise, so update the plan every year.',
          after: 'Yes. And update the number yearly: costs and the roof’s condition both change.',
        },
      },
      {
        say: 'Now money that is never yours. Deposits and, in many states, the owner’s collected rent sit in a trust account, apart from the manager’s own funds.',
        board: {
          title: 'Trust accounts',
          lines: [
            'Separate bank account, labeled as a trust account',
            'Holds deposits and owner funds, never the manager’s own',
            'Never pay operating bills from deposits',
            'Rules differ by state: check your license law',
          ],
        },
      },
      { say: 'The manager’s fee is taken out only when it is earned and the agreement allows it. Taking it early is also a way to mix funds.' },
      { say: 'Mixing your own money with trust money is commingling. Using trust money for anything else, even for a day, is conversion. Both can cost a license.' },
      {
        say: 'Once a month you prove the account is right. It is called a three-way reconciliation. Three numbers must agree.',
        board: {
          title: 'Three-way reconciliation',
          lines: [
            '1. The bank statement, adjusted for outstanding items',
            '2. The trust account’s book balance',
            '3. The total of every household’s deposit ledger',
            'All three equal, or find the difference today',
          ],
        },
      },
      {
        solve: {
          title: 'Reconcile the deposit account',
          prompt: 'Deposits held now: 30 households at $1,000 and 8 at $1,500. A $350 refund check is already posted to the ledgers and the book but not yet cashed. The bank statement shows $42,350. What is the adjusted bank balance, and does it match the ledgers? Give the adjusted balance.',
          answer: 42000,
          tolerance: 1,
          unit: 'dollars',
          accept: ['$42,000'],
          hints: [
            'Ledgers total: 30 × 1,000 plus 8 × 1,500.',
            'Ledgers = $42,000. The uncashed check will come out of the bank, so subtract $350 from the statement.',
          ],
          solution: 'Ledgers: 30,000 + 12,000 = $42,000. Adjusted bank balance: 42,350 − 350 outstanding check = $42,000. It matches. The three numbers agree.',
          after: 'Balanced. If it had not, you would stop and find out why before anything else.',
        },
      },
      {
        check: {
          ask: 'The reconciliation is $200 short. The manager says she will cover it from her own account at some point. What is wrong?',
          replies: ['Nothing, because the money will be restored', 'A shortage under $500 may be ignored', 'The owner should cover it', 'The shortage must be found and fixed now, and never left to float'],
          right: 3,
          why: 'Trust money belongs to others and the books must prove it, every month. A shortage means someone’s money is missing, however small. Find it, fix it, document it.',
        },
      },
      { say: 'Review the study every year. Prices rise, a roof ages faster than expected, and an inspection can move a date forward. A study is a living document.' },
      { pause: 'Questions on reserves or trust accounts before we finish?' },
      {
        note: {
          prompt: 'In your own words: why do reserves and trust accounts both protect the owner from surprises?',
          example: 'A reserve pays for big replacements slowly so no bill arrives at once. A trust account makes sure deposits and rent are still there when they are owed.',
        },
      },
    ],
    recap: [
      'A repair keeps something working; a big, rare, long-lived replacement is capital and comes from the reserve.',
      'A reserve study lists each component’s cost, useful life, age and savings. Straight-line is cost ÷ life; catch-up is what remains ÷ years left.',
      'Deposits and, in many states, owner funds go in a separate trust account. Never commingle, never convert.',
      'Each month reconcile three ways: the bank, the book and the households’ ledgers must agree.',
    ],
    words: [
      { term: 'capital expenditure', means: 'a large, rare cost that replaces or improves a major component and lasts for years' },
      { term: 'reserve', means: 'money set aside each year for future capital replacements' },
      { term: 'reserve study', means: 'a list of a building’s components with their cost, life, age and savings' },
      { term: 'useful life', means: 'how many years a component is expected to last' },
      { term: 'trust account', means: 'a separate bank account for deposits and owner funds held for others' },
      { term: 'conversion', means: 'using trust money for something other than its purpose, even briefly' },
      { term: 'three-way reconciliation', means: 'checking that the bank, the book balance and the ledgers all agree' },
    ],
    homework: {
      deed: 'Make a five-line reserve study for a building you know',
      how: 'List five components: roof, water heater or boiler, paving, flooring, appliances. For each, estimate a replacement cost (look up a local contractor’s price range), a useful life and an age. Calculate cost ÷ life for each and add the column to find a yearly reserve for the building. Divide by the number of units.',
    },
  },
];

export const EXAM = [
  {
    ask: 'A lease sets a late fee of 5% of monthly rent. Rent is $1,000 and a household pays $900 by the end of the grace period. What late fee is posted?',
    replies: ['$5', '$100', 'None, because most was paid', '$50'],
    right: 3,
    why: 'The fee is defined as 5% of the monthly rent, so 5% × $1,000 = $50. The size of the shortfall does not change it. Always read how the lease defines the fee.',
  },
  {
    ask: 'On a resident ledger, a payment was posted to the wrong household by mistake. What is the right fix?',
    replies: ['Add reversing lines so the history stays honest', 'Erase the line', 'Edit the amount quietly', 'Wait until year end'],
    right: 0,
    why: 'Ledgers are added to, never rewritten. A reversing line and a correct line show what happened and when, which is what an auditor or a judge wants.',
  },
  {
    ask: 'A building billed $80,000 in rent and collected $76,000 by the 10th. What is the delinquency rate?',
    replies: ['4%', '5.3%', '5%', '95%'],
    right: 2,
    why: 'Unpaid is $4,000. 4,000 ÷ 80,000 = 5%. Divide by what was billed, not by what was collected.',
  },
  {
    ask: 'To budget next year’s property insurance, you have last year’s bill and a signed renewal quote that is higher. What do you use?',
    replies: ['Last year’s bill plus 3%', 'Last year’s bill', 'The renewal quote', 'The average of the two'],
    right: 2,
    why: 'A known quote beats an estimate. The budget should carry the quote, with a note saying where it came from.',
  },
  {
    ask: 'A 20-unit building has GPR of $360,000, vacancy and credit loss of 5%, and other income of $6,000. What is its effective gross income?',
    replies: ['$342,000', '$348,000', '$360,000', '$366,000'],
    right: 1,
    why: 'Vacancy is $18,000. 360,000 − 18,000 + 6,000 = $348,000. Other income is added after vacancy is taken out.',
  },
  {
    ask: 'Repairs were budgeted at $2,500 and came in at $3,000. What is the variance?',
    replies: ['+$500, 20%, unfavorable', '+$500, 16.7%, favorable', '−$500, 20%, favorable', '+$500, 20%, favorable'],
    right: 0,
    why: 'Actual minus budget is +$500. 500 ÷ 2,500 is 20% of the budget. An expense above budget is unfavorable.',
  },
  {
    ask: 'The annual insurance bill is paid in March but budgeted evenly across twelve months. In March the insurance line is far over budget. What kind of variance is this?',
    replies: ['A permanent variance', 'A favorable variance', 'A fraud warning', 'A timing variance that evens out by year end'],
    right: 3,
    why: 'The total for the year is unchanged; only the month it was paid moved. Say that in the note so the owner is not alarmed.',
  },
  {
    ask: 'Replacing a roof costs $120,000, has a 20-year life and is 8 years old. With nothing yet saved, what does the straight-line plan say should have been saved so far?',
    replies: ['$6,000', '$48,000', '$72,000', '$120,000'],
    right: 1,
    why: 'Straight-line is $120,000 ÷ 20 = $6,000 a year. After 8 years the reserve should hold 8 × $6,000 = $48,000.',
  },
  {
    ask: 'A manager pays this month’s payroll from the account that holds residents’ security deposits, planning to repay it next week. What is this?',
    replies: ['Good cash management', 'A reserve transfer', 'Conversion of trust funds, which is not allowed', 'A timing variance'],
    right: 2,
    why: 'Deposits belong to the residents. Using them for any other purpose, even briefly and with every intention to repay, is conversion.',
  },
  {
    ask: 'In a three-way reconciliation of a trust account, which of these three must agree?',
    replies: ['The bank balance, the book balance and the ledgers’ total', 'The budget, the actuals and the variance', 'The rent roll, the lease and the aging report', 'The owner, the manager and the lender'],
    right: 0,
    why: 'The adjusted bank statement, the account’s own book balance and the sum of each household’s deposit ledger must all be equal. Any gap means money is unaccounted for.',
  },
];
