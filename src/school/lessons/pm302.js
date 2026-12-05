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
  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'pm302-5',
    title: 'Harder ledgers: bounced checks, proration and credits',
    minutes: 12,
    goals: [
      'Reverse a bounced payment and post the lease’s fees in order',
      'Prorate rent for a partial month',
      'Show free months and prepaid rent without hiding what is owed',
    ],
    steps: [
      {
        say: 'Welcome to Practice. In unit one you learned the ledger on an easy month. Real ledgers get messy, and today we work the mess.',
        board: {
          title: 'Practice: the messy ledger',
          lines: [
            'A check that bounces',
            'Move-ins in the middle of a month',
            'Free months and prepaid rent',
            'Checking a balance twice',
          ],
        },
      },
      {
        say: 'Start with a bounced check. A resident pays January’s $1,200 on the 4th. On the 9th the bank returns it. Watch what the ledger does.',
        board: {
          title: 'A returned check, line by line',
          lines: [
            'Jan 1 · January rent · charge 1,200 · balance 1,200',
            'Jan 4 · Check 3071 · payment 1,200 · balance 0',
            'Jan 9 · Check 3071 returned · +1,200 · balance 1,200',
            'Jan 9 · Returned-check fee (lease) · +40 · 1,240',
            'Jan 9 · Late fee, 5% of rent · +60 · balance 1,300',
          ],
        },
      },
      { say: 'Nothing was erased. The returned check is a new line that puts the debt back, so anyone can see when the money failed to arrive.' },
      { say: 'The late fee posts because rent was not paid in full when grace ended. A bounced check is not a payment. The lease must allow both fees.' },
      {
        check: {
          ask: 'A $1,200 rent check posted Jan 3 is returned unpaid Jan 8. The lease sets a $40 returned-check fee. What do you post first?',
          replies: ['Delete the Jan 3 payment line', 'A $1,200 reversal of the payment, then the $40 fee', 'Only the $40 fee', 'Nothing until the resident is called'],
          right: 1,
          why: 'The money never arrived, so a new line reverses the payment and the debt comes back. The fee follows. The original line stays, because the history must be honest.',
        },
      },
      { say: 'Put the reason on every line: “Returned check 3071, lease section 4.” Months later, a manager, a resident or a judge can follow the trail.' },
      { say: 'Many managers then accept only certified funds or money orders for a time. That must be in the lease or a written policy, applied to everyone alike.' },
      { say: 'Next, a mid-month move-in. Rent for a partial month is prorated by the days lived there. Count the days with care: the move-in day counts.' },
      {
        say: 'Here is the method. Divide the monthly rent by the days in that month, then multiply by the days of occupancy. Your lease names the method.',
        board: {
          title: 'Proration',
          lines: [
            'Rent $1,500 · move-in on the 19th · a 30-day month',
            'Days lived: the 19th through the 30th = 12',
            'Daily rate: 1,500 ÷ 30 = $50',
            'First month: 12 × 50 = $600',
            'Common slip: 30 − 19 = 11 days. The 19th counts.',
          ],
        },
      },
      {
        solve: {
          title: 'Prorate a move-in',
          prompt: 'Rent is $1,800 a month. A household moves in on the 11th of a 30-day month. Using days of occupancy, what is the prorated first month’s rent?',
          answer: 1200,
          tolerance: 1,
          unit: 'dollars',
          accept: ['$1,200', '1200.00'],
          hints: [
            'Count the days from the 11th through the 30th, including both ends.',
            'That is 20 days. The daily rate is 1,800 ÷ 30 = $60. Multiply by 20.',
          ],
          solution: 'Days: 11th to 30th inclusive = 20. Daily rate = 1,800 ÷ 30 = $60. 20 × 60 = $1,200.',
          after: 'Right. The usual mistake is 19 days. Count both ends.',
        },
      },
      {
        say: 'Two more cases need care: a free month and prepaid rent. Both put numbers on the ledger that are not a plain charge or a plain payment.',
        board: {
          title: 'Credits on a ledger',
          lines: [
            'Free month: charge 1,250 and credit −1,250, balance 0',
            'Prepaid rent: a credit balance, owed back to the household',
            'Deposits are not rent: they sit in the trust account',
            'A credit is not income yet: apply it or refund it',
          ],
        },
      },
      {
        lab: {
          title: 'Three odd ledgers on Rosa’s desk',
          at: 1,
          intro: 'Come to the leasing desk. Rosa has three ledgers that do not look like the textbook. Let’s read each one correctly.',
          steps: [
            {
              do: 'Open unit 5A: first month free',
              see: 'Rent $1,250, first month free. The manager posts BOTH the $1,250 charge and a $1,250 concession credit. The balance is 0, and the owner can see what the free month cost.',
            },
            {
              do: 'Open unit 6D: prepaid rent',
              ask: 'Unit 6D paid $2,400 on April 1 for April and May. Rent is $1,200. After April’s charge posts, what does the ledger show?',
              replies: ['A $1,200 balance owed', 'A $1,200 credit balance: May is prepaid', 'A zero balance'],
              right: 1,
              why: '$2,400 paid less $1,200 charged leaves a $1,200 credit. That money is for May. It is held on the ledger, not counted as May income until May.',
            },
            {
              do: 'Open unit 2C: a fee left over',
              ask: '2C owes a $60 fee from last month. Rent is $1,200 and the lease applies payments to rent first. 2C pays $1,200. What is the balance?',
              replies: ['$0', '$60', '$1,200'],
              right: 1,
              why: 'The payment clears the rent, and the $60 fee remains. Had the lease paid the oldest charge first, $60 of this month’s rent would be left over and could draw a new late fee.',
            },
            {
              do: 'Ask Rosa how she proves a ledger',
              see: 'Rosa adds every charge, subtracts every payment and credit, and compares the total to the last balance. Then a coworker reads the balance back. Two people, one number.',
            },
          ],
          record: 'In your own words: why post a free month as a charge and a credit rather than not posting it?',
          after: 'Good. The ledger should show what happened, including what you gave away.',
        },
      },
      { say: 'When a household pays in cash, give a written receipt the same day and post it that day. Cash without a record is the fastest road to a dispute.' },
      {
        say: 'A word on fees stacking up. A late fee charged because an earlier late fee went unpaid is called pyramiding. Many states ban or limit it. Check yours.',
      },
      {
        solve: {
          title: 'A returned check, in dollars',
          prompt: 'Rent is $1,500. The resident’s check is posted, then returned. The lease charges a $35 returned-check fee and a late fee of 5% of rent. What does the resident owe after both fees post?',
          answer: 1610,
          tolerance: 1,
          unit: 'dollars',
          accept: ['$1,610'],
          hints: [
            'The returned check puts the full $1,500 back on the ledger.',
            'The late fee is 5% of $1,500, which is $75. Add $1,500, $35 and $75.',
          ],
          solution: 'Rent back on ledger 1,500 + returned-check fee 35 + late fee (5% × 1,500) 75 = $1,610.',
          after: 'Yes. Write the lease section next to each fee line, so nobody has to ask why it is there.',
        },
      },
      {
        check: {
          ask: 'The owner offers one month free on a 12-month lease at $1,250. How should it appear in your records?',
          replies: ['Lower the rent to $1,146 a month for the year', 'Post the rent charge and a matching concession credit', 'Do not post rent for the first month', 'Treat it as vacancy for that month'],
          right: 1,
          why: 'Posting both keeps the real rent visible and shows the concession as a cost. A lower rent hides it, and calling it vacancy is wrong, since the unit is occupied.',
        },
      },
      { say: 'A clue for a typing slip: if you are off by an amount divisible by 9, two digits may have swapped, like 540 entered as 450. A clue, not proof.' },
      {
        note: {
          prompt: 'In your own words: how do you tell a free month, a prepaid month and a late month apart on a ledger?',
          example: 'A free month shows a charge and a matching credit. Prepaid rent shows a credit balance. A late month shows an unpaid balance and, if the lease allows, a fee.',
        },
      },
      { pause: 'Questions about returned checks, proration or credits before you go?' },
      { say: 'Ledgers feed the owner’s monthly report. Every number in it should trace back to a ledger line you can point to.' },
      { say: 'Your homework is one messy month, done properly on paper. Make it hard on yourself and check it twice.' },
    ],
    recap: [
      'A returned check is reversed with a new line, never erased. Then the lease’s returned-check fee and late fee, if allowed, are posted.',
      'Prorate by the days lived, counting the move-in day: rent ÷ days in the month × days of occupancy.',
      'A free month is a charge plus a concession credit. Prepaid rent is a credit balance, not this month’s income.',
      'Check every ledger by adding charges and subtracting payments and credits, then have a second person read the balance.',
    ],
    words: [
      { term: 'proration', means: 'charging rent for only the days of a partial month' },
      { term: 'returned-check fee', means: 'a charge in the lease for a payment the bank sends back unpaid' },
      { term: 'concession', means: 'a price break given to win a lease, such as a free month' },
      { term: 'credit balance', means: 'a ledger balance where the household has paid more than it owes' },
      { term: 'pyramiding', means: 'charging a late fee on an unpaid late fee; limited or banned in many states' },
    ],
    homework: {
      deed: 'Work one messy month on a practice ledger and prove its balance',
      how: '1. Invent a household with rent between $1,000 and $1,600 and a 30-day month. 2. The household moves in on the 14th, so prorate rent by days. 3. Add: a check that is returned on the 20th, the lease’s two fees, and a later payment of part of what is owed. 4. Write every line with date, description, charge, payment and balance. 5. Check the last balance by adding all charges and subtracting all payments, and ask a friend to read it back.',
    },
  },

  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'pm302-6',
    title: 'Budgets from messy actuals',
    minutes: 13,
    goals: [
      'Take one-time items out of last year’s actuals before budgeting',
      'Add known changes to a line and write the reason beside it',
      'Test a finished budget with a few simple ratios',
    ],
    steps: [
      {
        say: 'In unit one you built a clean budget. Real numbers come messy: a burst pipe, a rate hike, a lease that ends in June. Today we budget from the mess.',
        board: {
          title: 'Budgets from messy actuals',
          lines: [
            'Normalize: take one-time items out',
            'Add what you already know is coming',
            'Phase the lease dates and the turns',
            'Test the result before the owner does',
          ],
        },
      },
      { say: 'Take the repairs line. Last year’s total is a pile of small jobs and a few big ones. The big, odd ones need a closer look before you trust the total.' },
      {
        say: 'Rule one is to normalize. Last year’s actuals include one-time costs that will not repeat. Take them out of the base, then adjust for what you know.',
        board: {
          title: 'Normalizing the repairs line',
          lines: [
            'Last year’s repairs, actual: $44,000',
            'Less a one-time sewer-line repair: −$9,500',
            'Normal base: $34,500',
            'Known change: vendor rates up 4% → × 1.04 = $35,880',
          ],
        },
      },
      { say: 'Keep a note of what you took out and why. If the sewer line fails again, the owner will want the evidence that it was a one-time event.' },
      { say: 'Income gets the same treatment. A one-time insurance payout or a forfeited deposit is not rent, so it does not belong in next year’s base.' },
      {
        check: {
          ask: 'Which item should come out of last year’s actuals before you use them as a base for next year?',
          replies: ['Monthly water and sewer bills', 'A one-time $9,500 sewer-line repair', 'Seasonal heating costs', 'Routine furnace filter changes'],
          right: 1,
          why: 'Routine and seasonal costs repeat, so they stay. A one-time event is not a pattern. Take it out and note it, and budget a reserve if it could happen again.',
        },
      },
      {
        solve: {
          title: 'Budget the utilities line',
          prompt: 'Last year’s utilities were $48,000: $30,000 for water and sewer, $18,000 for trash and common electric. The city announced a 6% increase for water and sewer only. What do you budget?',
          answer: 49800,
          tolerance: 5,
          unit: 'dollars',
          accept: ['$49,800'],
          hints: [
            'Only the $30,000 part rises. Multiply it by 1.06.',
            '30,000 × 1.06 = 31,800. Add the unchanged $18,000.',
          ],
          solution: 'Water and sewer 30,000 × 1.06 = 31,800. Trash and electric stay 18,000. Total $49,800.',
          after: 'Good. A rate that applies to part of a line should be applied only to that part.',
        },
      },
      { say: 'Payroll works the same way. If an employee leaves or a wage rises on a known date, budget the real dates and amounts, plus payroll taxes.' },
      {
        say: 'Income has the same problem. Leases end and renew at new rents, so rent changes during the year. Budget each lease at its own number.',
        board: {
          title: 'Rent by lease date',
          lines: [
            'List every lease with its end date and renewal rent',
            'Months before the end: today’s rent',
            'Months after: the planned renewal rent',
            'Add the turn: downtime days and a cost per turn',
          ],
        },
      },
      {
        solve: {
          title: 'Budget rent with a renewal',
          prompt: 'A 10-unit building: 6 units pay $1,000 all year. The other 4 pay $1,000 until June 30 and renew at $1,050 from July 1. What is gross rent for the year?',
          answer: 121200,
          tolerance: 5,
          unit: 'dollars',
          accept: ['$121,200'],
          hints: [
            'The six steady units pay 6 × 1,000 × 12.',
            'The other four: 6 months at 1,000 plus 6 months at 1,050, each times 4 units. Then add.',
          ],
          solution: 'Six units: 6 × 1,000 × 12 = 72,000. Four units: 4 × (6 × 1,000 + 6 × 1,050) = 4 × 12,300 = 49,200. Total $121,200.',
          after: 'Yes. Putting every lease on its own line, with its own date, is what makes a rent budget hold up.',
        },
      },
      {
        lab: {
          title: 'Vacancy from the rent roll',
          at: 1,
          intro: 'Come to the leasing desk. Rosa has a rent roll open. We will build the vacancy line from facts, not from a round number.',
          steps: [
            {
              do: 'Count the leases ending this year',
              see: 'The rent roll shows 40 units, and 8 leases end this year. Those eight units will turn over.',
            },
            {
              do: 'Ask Rosa how long a unit sits empty',
              see: 'Rosa says her average is 21 days from move-out to the next move-in, counting cleaning and showing. This is a lab planning number. Use your own building’s history.',
            },
            {
              do: 'Work out the vacancy from turns alone',
              ask: '8 turns of 21 days is 168 unit-days. The building has 40 × 365 = 14,600 unit-days. What share is empty because of turns?',
              replies: ['About 1.2%', 'About 5.3%', 'About 21%'],
              right: 0,
              why: '168 ÷ 14,600 is about 1.2%. The 6% in a typical budget also covers longer vacancies, units held off the market for work, and credit loss. Name the parts.',
            },
            {
              do: 'Write the reason beside the line',
              see: 'Rosa types: “Vacancy 4%: turns 1.2%, longer empty periods 1.8%, credit loss 1.0%. Based on last 24 months.” An owner can argue with that, which is the point.',
            },
          ],
          record: 'In your own words: why is “vacancy 6%” a weaker budget line than a line that shows its parts?',
          after: 'A budget line with its reasons beside it survives questions. A bare percentage does not.',
        },
      },
      { say: 'Turn costs belong in the budget too: the number of turns times the cost of one, as you did in unit one with Hector’s $900.' },
      { say: 'With no history, as for a new building or a new manager, use similar buildings and say so. Label every guess so it can be improved later.' },
      {
        say: 'Now test the finished budget. Three quick measures catch most errors before the owner does.',
        board: {
          title: 'Three sanity checks',
          lines: [
            'Expense ratio: expenses ÷ EGI, against last year',
            'Expenses per unit, against similar buildings',
            'Each line as a % of EGI: any that jumped?',
            'A large move needs a stated reason',
          ],
        },
      },
      {
        check: {
          ask: 'Your new budget shows property taxes 15% lower than last year, and you filed no appeal. What do you do?',
          replies: ['Keep it, since lower is good for the owner', 'Find the reason, such as a reassessment notice, before the owner asks', 'Raise it to last year’s number without checking', 'Delete the line'],
          right: 1,
          why: 'A big unexplained move is usually an error or a missing document. Find the notice or the typo. A number you cannot explain is a risk, even a favorable one.',
        },
      },
      {
        explain: {
          ask: 'In your own words: why take one-time items out of the actuals, and why write the reason beside each line?',
          look: ['one-time', 'repeat', 'reason', 'owner', 'question'],
          model: 'One-time costs would otherwise carry into next year as if they repeat. Writing the reason lets the owner see where each number came from, and lets you defend it.',
        },
      },
      { say: 'Walk the owner through the budget in a meeting, not only in an email. Bring the reasons. You will be asked about the three biggest changes.' },
      { pause: 'Any questions about normalizing, rent timing or the ratios?' },
      { say: 'Next time we practice the monthly report with year-to-date numbers and forecasts. Your homework today is to budget one real line from real bills.' },
    ],
    recap: [
      'Take one-time items out of last year’s actuals, note them, then add the changes you already know about.',
      'Budget each lease at its own rent for its own months, and build vacancy from turns, days empty and credit loss.',
      'Apply a rate increase only to the part of the line it covers.',
      'Test a budget with the expense ratio, expenses per unit and each line’s share of income, and explain any big move.',
    ],
    words: [
      { term: 'normalize', means: 'adjust past numbers by removing one-time items so they show the usual level' },
      { term: 'unit-days', means: 'units multiplied by days; a way to measure how much time a building sat empty' },
      { term: 'credit loss', means: 'rent billed that is never collected' },
      { term: 'turn', means: 'the work and downtime between one household leaving and the next arriving' },
      { term: 'sanity check', means: 'a quick test that shows whether a result is in the right range' },
    ],
    homework: {
      deed: 'Normalize and budget one expense line from 12 months of real bills',
      how: '1. Gather twelve months of one of your own household bills: electric, water, internet or phone (log in to your account or ask the person who pays it). 2. List the twelve amounts in a table. 3. Circle any one-time item, such as a deposit or a repair, and remove it from the base. 4. Add one known change, for example a rate announcement on the bill. 5. Write next year’s budget for that line with a one-sentence reason beside it.',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'pm302-7',
    title: 'Year to date, forecasts and variance notes',
    minutes: 13,
    goals: [
      'Read year-to-date variances and tell a bump from a trend',
      'Forecast the year from actuals so far plus the budget still to come',
      'Write a short variance note an owner can act on',
    ],
    steps: [
      {
        say: 'You can write a variance note for one month. Practice is a whole year: three months in a row, a trend, a forecast, and a note that stands up.',
        board: {
          title: 'The year-to-date view',
          lines: [
            'YTD budget, YTD actual, YTD variance',
            'One bad month or a trend?',
            'Forecast = actual so far + budget remaining',
            'A note that answers the next question',
          ],
        },
      },
      { say: 'Agreements usually ask for the report monthly. Year to date goes in every one, so the owner reads the year and not only the month.' },
      {
        say: 'Year to date adds the months from January to now. It smooths out timing. A line can be far off in one month and fine over the year.',
        board: {
          title: 'Repairs through September',
          lines: [
            'Annual budget $36,000 → $3,000 a month',
            'YTD budget (9 months): $27,000',
            'YTD actual: $31,500',
            'Variance: +$4,500 · 16.7% · unfavorable',
          ],
        },
      },
      { say: 'Then the question every owner asks: where will we end the year? That is the forecast. It is not a promise, but it is an honest best estimate.' },
      {
        say: 'The simple method for a forecast: what has really happened, plus what is still budgeted. Change the remaining months only if you know a reason.',
        board: {
          title: 'The forecast',
          lines: [
            'Forecast = YTD actual + budget for the months left',
            '31,500 + (3 months × 3,000) = $40,500',
            'Annual budget $36,000 → forecast over by $4,500',
            'Say if you expect the rest to run hot or cool',
          ],
        },
      },
      {
        check: {
          ask: 'Through June, repairs are 20% over budget. Which forecast method is the simplest honest one?',
          replies: ['Use the annual budget as the forecast', 'YTD actual plus the budget for the remaining months', 'Double the YTD actual', 'Leave the forecast blank'],
          right: 1,
          why: 'It keeps what really happened and does not guess about the rest. Adjust the remaining months only for a known reason. Doubling the YTD ignores seasons and one-time items.',
        },
      },
      { say: 'Never hide a forecast overage. Owners plan cash and loans around your numbers, and a late surprise costs more trust than the money itself.' },
      {
        solve: {
          title: 'Forecast the utilities',
          prompt: 'Utilities are budgeted at $48,000 a year, $4,000 a month. Actual spending through June is $26,400. Forecast the year as YTD actual plus the budget for the remaining months.',
          answer: 50400,
          tolerance: 5,
          unit: 'dollars',
          accept: ['$50,400'],
          hints: [
            'Six months remain. The remaining budget is 6 × 4,000.',
            '6 × 4,000 = 24,000. Add the YTD actual of 26,400.',
          ],
          solution: 'Remaining budget: 6 × 4,000 = 24,000. Forecast = 26,400 + 24,000 = $50,400, which is $2,400 over the $48,000 budget.',
          after: 'Good. Now you can tell the owner the year is likely $2,400 over, and why.',
        },
      },
      {
        solve: {
          title: 'An income variance',
          prompt: 'Laundry income was budgeted at $10,800 year to date but came in at $9,450. By what percent is actual below the budget? Give the number only.',
          answer: 12.5,
          tolerance: 0.1,
          unit: 'percent',
          accept: ['12.5%'],
          hints: [
            'Variance in dollars is 10,800 − 9,450.',
            'That is 1,350. Divide by the budget, 10,800, and multiply by 100.',
          ],
          solution: '10,800 − 9,450 = 1,350 short. 1,350 ÷ 10,800 = 0.125 = 12.5% below budget. For income, below budget is unfavorable.',
          after: 'Yes. Always divide by the budget, never by the actual.',
        },
      },
      {
        say: 'Sign matters, so mark every line F for favorable or U for unfavorable, and nobody reads a variance backward.',
        board: {
          title: 'Favorable or unfavorable',
          lines: [
            'Income above budget: favorable (F)',
            'Income below budget: unfavorable (U)',
            'Expense above budget: unfavorable (U)',
            'Expense below budget: favorable (F), if nothing was skipped',
          ],
        },
      },
      {
        lab: {
          title: 'A trend on the demonstration table',
          at: 0,
          intro: 'Come to the table. Three months of the repairs line are laid out, with Hector’s work orders beside them. Is this a bump or a trend?',
          steps: [
            {
              do: 'Read the three months of repairs',
              see: 'Budget is $3,000 a month. Actuals: Aug $3,400, Sep $3,800, Oct $4,300. Each month is further over: +$400, +$800, +$1,300.',
            },
            {
              do: 'Judge the pattern',
              ask: 'The overage grows every month. What does that tell you?',
              replies: ['Three unrelated one-off events', 'A trend: something is getting worse', 'A timing variance that will reverse', 'Nothing, since each month is small'],
              right: 1,
              why: 'A steady climb has a cause. One bad month is a bump, but three rising months in a row mean something is wearing out.',
            },
            {
              do: 'Read Hector’s work orders',
              see: 'Hector’s work orders show nine of the last twelve calls were plumbing in building B, mostly clogs and small leaks from the same old supply and drain lines.',
            },
            {
              do: 'Decide what to tell the owner',
              ask: 'Which message does the owner most need?',
              replies: ['Repairs are high; we will watch it', 'The trend, its cause, and options with costs: patch, or replace the lines', 'Cut the repairs budget so it balances', 'Raise rents to cover it'],
              right: 1,
              why: 'The owner needs the cause and a choice with numbers. Patching has a running cost, and replacing the lines is a capital decision for the reserve.',
            },
          ],
          record: 'In your own words: what made this a trend rather than a bump?',
          after: 'Good. You did not just report the number. You found the reason and offered a choice.',
        },
      },
      { say: 'Hector worked in order: numbers first, then work orders, then a decision. The numbers show where to look, and the work orders show why.' },
      { say: 'Never write “we are watching it” and stop. Say what you are watching, what would make you act, and when you will report again.' },
      { say: 'Now the writing. A note that works has four parts: what happened, will it repeat, what you did, and what it means for the year.' },
      {
        code: {
          title: 'A variance note for gas',
          kind: 'write',
          prompt: 'December gas was budgeted at $2,500 and came in at $3,400, which is $900 or 36% over. The cause was a stretch of 12 days far colder than normal. It should not repeat in January’s budget, you lowered thermostats in empty units, and the year is $900 over on this line. Write the note to the owner in 45 to 110 words.',
          starter: 'Gas is over budget due to gas.',
          tests: [
            { name: '45 to 110 words', words: [45, 110] },
            { name: 'States the overage: $900', uses: '900' },
            { name: 'States the percent: 36%', uses: '36 ?%|36 percent', flags: 'i' },
            { name: 'Gives the cause: the cold weather', uses: 'cold|weather', flags: 'i' },
            { name: 'Says what you did', uses: 'thermostat', flags: 'i' },
            { name: 'Between 3 and 7 sentences', sentences: [3, 7] },
          ],
          hints: [
            'Start with the number: December gas ran $900, or 36%, over the $2,500 budget.',
            'Then the cause (twelve very cold days), whether it repeats, what you did (thermostats in empty units), and the effect on the year.',
          ],
          solution: 'December gas ran $900, or 36%, over its $2,500 budget. The cause was twelve days of weather far colder than normal, which raised heating use in every building. I do not expect it to repeat in January’s budget. In the meantime I lowered the thermostats in empty units. The year now stands $900 over on this line, and I will watch the next bill.',
          review: 'Look for the dollar and percent overage, a specific cause, whether it repeats, a step taken, and what it does to the year. Penalize vague wording like “due to usage”.',
          after: 'That is a note an owner can read in fifteen seconds and not need to call you.',
        },
      },
      { say: 'Read your note as the owner would. Does it answer why, will it happen again, and so what? If not, add a sentence.' },
      { say: 'A favorable expense variance is not always good news. A line under budget can mean work was skipped, so ask what was not done.' },
      {
        check: {
          ask: 'Rent income was budgeted at $50,000 and $49,000 came in. Which description is right?',
          replies: ['A favorable variance of $1,000', 'An unfavorable variance of $1,000, or 2%', 'An unfavorable variance of 2% of actual', 'No variance, since it is close'],
          right: 1,
          why: 'Income below budget is unfavorable. The variance is $1,000 on a $50,000 budget, so 2%. Percent is always of the budget.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what is the difference between a bump and a trend, and what should the owner be told in each case?',
          example: 'A bump is one month off, often timing, and gets a short note. A trend is several months moving the same way and needs a cause and a choice.',
        },
      },
      { pause: 'Questions about forecasts, trends or the note before we finish?' },
      { say: 'Homework: take a real bill history of your own and run the same checks. The skill is the same whether the building has forty units or one.' },
    ],
    recap: [
      'Year to date adds the months so far and smooths out timing. Variance is actual minus budget, as a percent of the budget.',
      'A forecast is YTD actual plus the budget for the months left. Change the remaining months only for a known reason.',
      'One bad month is a bump. Several in a row moving the same way is a trend, and a trend needs a cause and a choice for the owner.',
      'A good note gives what happened, whether it repeats, what you did and what it means for the year.',
    ],
    words: [
      { term: 'year to date', means: 'the total from the start of the year through the latest closed month' },
      { term: 'forecast', means: 'the best estimate of where the year will end, from actuals so far plus the plan for the rest' },
      { term: 'trend', means: 'several months in a row moving in the same direction' },
      { term: 'favorable variance', means: 'income above budget or an expense below budget' },
      { term: 'unfavorable variance', means: 'income below budget or an expense above budget' },
    ],
    homework: {
      deed: 'Run a YTD variance and forecast on 6 months of one real bill',
      how: '1. Take six months of one of your own bills or spending categories, such as groceries or a phone plan. 2. Set a monthly budget for it (choose a reasonable number). 3. Build a table: month, budget, actual, variance, YTD variance. 4. Forecast the year as YTD actual plus the budget for the remaining six months. 5. Write a four-part note (what happened, will it repeat, what you did or will do, what it means for the year) in 50 to 100 words.',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'pm302-8',
    title: 'Reserves with inflation, reconciling and proof',
    minutes: 13,
    goals: [
      'Raise a replacement cost for inflation and fund it over the years left',
      'Reconcile a bank account with outstanding checks and deposits in transit',
      'Run quick tests that catch errors in a spreadsheet',
    ],
    steps: [
      {
        say: 'Your reserve plan in unit one ignored inflation, and your reconciliation was easy. Today we make both realistic, and learn how to prove our own work.',
        board: {
          title: 'Reserves, reconciling and proof',
          lines: [
            'Costs rise: inflate the replacement price',
            'The bank rarely matches the book on the day',
            'Deposits in transit and outstanding checks',
            'Four quick tests for any spreadsheet',
          ],
        },
      },
      {
        say: 'A roof that costs $90,000 today will not cost $90,000 in eight years. Raise the cost by an assumed inflation rate, then fund that larger number.',
        board: {
          title: 'The roof with inflation',
          lines: [
            'Cost today $90,000 · 8 years left · 3% a year',
            'Future cost: 90,000 × 1.03⁸ ≈ $114,000',
            'Already reserved: $24,000',
            'Still needed: 114,000 − 24,000 = $90,000 ÷ 8 ≈ $11,250 a year',
          ],
        },
      },
      { say: 'The 3% is an assumption. Label it, use a figure you can defend, and revisit it yearly as real quotes come in. We ignore interest here.' },
      { say: 'If the reserve account really earns interest, you may count it, and the plan should say so. Count none you cannot show on a statement.' },
      {
        solve: {
          title: 'Fund a parking lot',
          prompt: 'A parking lot costs $38,000 to resurface today and will be done in 5 years. Assume 3% inflation a year, nothing saved so far, and ignore interest. What should be set aside each year? (1.03⁵ ≈ 1.1593)',
          answer: 8810,
          tolerance: 10,
          unit: 'dollars a year',
          accept: ['$8,810'],
          hints: [
            'First the future cost: 38,000 × 1.1593.',
            'That is about $44,053. Divide by 5 years.',
          ],
          solution: 'Future cost 38,000 × 1.1593 ≈ 44,053. Nothing saved, so 44,053 ÷ 5 ≈ $8,810 a year.',
          after: 'Yes. The inflation adds roughly 16% to the bill. Ignoring it leaves the reserve short.',
        },
      },
      {
        lab: {
          title: 'Hector’s appliance count',
          at: 2,
          intro: 'Come to the model unit. Hector has a clipboard and a question: how much should we save each year for the kitchen appliances in all forty units?',
          steps: [
            {
              do: 'Read the refrigerator’s tag',
              see: 'The tag shows the refrigerator is 11 years old. Hector plans on about 13 years for a refrigerator. These are lab planning figures, not promises.',
            },
            {
              do: 'Ask Hector the installed price',
              see: 'A replacement refrigerator, delivered and installed, is about $900 in Hector’s planning. Get real quotes before you commit any real budget.',
            },
            {
              do: 'Compute the yearly set-aside',
              ask: 'Forty refrigerators at $900 each, with a 13-year life. What should the building set aside each year, straight-line?',
              replies: ['About $69', 'About $2,769', 'About $36,000'],
              right: 1,
              why: '40 × $900 = $36,000. Divided by 13 years, about $2,769 a year for the whole building.',
            },
            {
              do: 'Check how far behind it is',
              ask: 'These refrigerators are 11 of 13 years old and nothing is saved. How much per year to catch up over the 2 years left?',
              replies: ['About $2,769', 'About $9,000', 'About $18,000'],
              right: 2,
              why: '$36,000 over the 2 years left is $18,000 a year. Starting late costs much more, so tell the owner the day you see it.',
            },
          ],
          record: 'In your own words: why does starting a reserve late make each year’s contribution so much bigger?',
          after: 'Right. A reserve is cheapest the day it starts.',
        },
      },
      { say: 'The same method works for every component: cost, life, age, then the yearly set-aside. A spreadsheet adds the whole list in one column.' },
      {
        say: 'Now the bank. The statement and your book rarely agree on a given day. Two things explain most of it: checks still floating and deposits on the way.',
        board: {
          title: 'Adjusting the bank balance',
          lines: [
            'Bank statement balance',
            '+ deposits in transit (made, not yet on the statement)',
            '− outstanding checks (written, not yet cashed)',
            '= adjusted bank balance, which must equal the book',
          ],
        },
      },
      {
        solve: {
          title: 'Adjust the bank balance',
          prompt: 'The bank statement shows $51,200. A deposit of $2,500 was made on the 30th and is not yet on it. Two checks, $1,800 and $450, are outstanding. What is the adjusted bank balance?',
          answer: 51450,
          tolerance: 1,
          unit: 'dollars',
          accept: ['$51,450'],
          hints: [
            'Add the deposit in transit to the statement balance.',
            '51,200 + 2,500 = 53,700. Subtract both outstanding checks, 1,800 + 450.',
          ],
          solution: '51,200 + 2,500 − 1,800 − 450 = $51,450. This should equal the book balance and the ledgers’ total.',
          after: 'Good. If it does not match the book, the difference is a problem to find today.',
        },
      },
      { say: 'Then compare three numbers: the adjusted bank, the book and the ledgers. If two match and one is off, that one tells you where to look.' },
      {
        say: 'Now the tests for your own work. Four checks catch most spreadsheet errors, and each takes a minute.',
        board: {
          title: 'Four tests for any spreadsheet',
          lines: [
            'Add it across and down: the two totals must agree',
            'Estimate in your head: is it the right size?',
            'Change one input: does the output move the right way?',
            'Use formulas, not typed totals. Ask someone to read it.',
          ],
        },
      },
      { say: 'The head estimate is the best test there is. Spend ten seconds on it before any report leaves your desk.' },
      {
        check: {
          ask: 'A cell shows annual rent of $54,000 for 4 units at $1,250 a month. What does a head estimate say?',
          replies: ['It looks right', 'It should be about $60,000, so look for a typed-over or missing cell', 'It should be about $15,000', 'It should be about $5,000'],
          right: 1,
          why: '4 × $1,250 × 12 = $60,000. A $6,000 gap is too big to be rounding. Look for a typed-over formula or a missing month.',
        },
      },
      {
        check: {
          ask: 'A reconciliation is off by exactly $270. What is a likely cause worth checking first?',
          replies: ['Rounding in the spreadsheet', 'A transposed entry, such as 630 typed as 360', 'The owner’s review', 'A missing deposit in transit of $27'],
          right: 1,
          why: '630 − 360 = 270, and any difference divisible by 9 is a clue to swapped digits. It is not proof, but check the entries for a swap before anything else.',
        },
      },
      { say: 'When you cannot find a difference, do not plug it. A hidden plug line is the first step toward trouble. Keep looking, and ask a second person.' },
      {
        explain: {
          ask: 'In your own words: why should a reserve plan include inflation, and why should the inflation rate be labeled an assumption?',
          look: ['inflation', 'cost', 'assumption', 'revisit', 'quote'],
          model: 'Replacement costs rise, so the savings must aim at the future price. The rate is a guess, so it is labeled and revisited each year as real quotes come in.',
        },
      },
      { say: 'Good professionals sign and date every reconciliation, and a reviewer signs too. That signature is a promise that someone looked.' },
      { pause: 'Questions about inflation, the adjusted balance or the tests?' },
      { say: 'Homework is a small reconciliation of your own account. It is real practice, and you leave with proof.' },
    ],
    recap: [
      'Raise a replacement cost for inflation, subtract what is saved, and spread the rest over the years left. Label the rate as an assumption.',
      'Starting a reserve late makes each year’s set-aside much larger. Tell the owner as soon as you see it.',
      'Adjusted bank balance = statement + deposits in transit − outstanding checks, and it must equal the book.',
      'Prove a spreadsheet: add across and down, estimate in your head, change one input, use formulas, and get a second reader. Never plug a gap.',
    ],
    words: [
      { term: 'inflation', means: 'the rise in prices over time, which makes a future replacement cost more' },
      { term: 'deposit in transit', means: 'money deposited but not yet shown on the bank statement' },
      { term: 'outstanding check', means: 'a check written and recorded but not yet cashed' },
      { term: 'adjusted bank balance', means: 'the statement balance corrected for deposits in transit and outstanding checks' },
      { term: 'plug', means: 'a made-up entry used to force a total to match; never acceptable' },
    ],
    homework: {
      deed: 'Reconcile your own bank account for one month and keep the page',
      how: '1. Download or print last month’s statement for your checking or savings account. 2. In your own record (a notebook, app or sheet), list that month’s deposits and payments. 3. Mark items in your record that are not yet on the statement: deposits in transit, outstanding payments. 4. Calculate the adjusted statement balance and compare it to your record. 5. If they differ, find the difference and write one sentence on what it was.',
    },
  },
  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'pm302-9',
    title: 'A collections call from the owner',
    minutes: 13,
    goals: [
      'Pull the right reports and read an aging report for a cause',
      'Run a collections routine that treats every household the same',
      'Write an owner update with the number, the cause and a plan',
    ],
    steps: [
      {
        say: 'Welcome to On the Job. From here each lesson is one real case, told the way a working manager would handle it. Today an owner calls.',
        board: {
          title: 'The owner’s call',
          lines: [
            'A real question from a real owner',
            'The reports you pull before you answer',
            'What the numbers say and why',
            'The reply, the plan and the follow-up',
          ],
        },
      },
      { say: 'Ms. Delgado owns Willow Court, forty units at $1,250. On the 12th she writes: “Collections look slow. What is going on?” She deserves an answer today.' },
      { say: 'Most managers use property management software, such as AppFolio, Buildium or Yardi. Ledgers and reports live there, so know what each report says.' },
      {
        say: 'Never answer an owner from memory. Pull the reports, read them, and then reply. These are the ones you reach for.',
        board: {
          title: 'The reports you pull',
          lines: [
            'Rent roll: each unit, rent, lease dates',
            'Aging or delinquency report: who owes, how old',
            'Resident ledger: every line for one household',
            'Collections summary: billed, collected, rate',
            'Deposit ledger: money held in trust',
          ],
        },
      },
      {
        say: 'Here is Willow Court’s March. Read it the way you would at your desk, before you write a word to the owner.',
        board: {
          title: 'March at Willow Court',
          lines: [
            'Billed: 40 units × $1,250 = $50,000',
            'Collected by the 10th: $46,500',
            'Unpaid: $3,500, owed by 7 households. Last month: 4%.',
            'Aging: 1–30 days $2,500 · 31–60 $750 · 61–90 $250',
          ],
        },
      },
      {
        solve: {
          title: 'The delinquency rate',
          prompt: 'Willow Court billed $50,000 for March and $3,500 is unpaid on the 12th. What is the delinquency rate, as a percent of rent billed? Give the number only.',
          answer: 7,
          tolerance: 0.1,
          unit: 'percent',
          accept: ['7%', '7.0'],
          hints: [
            'Divide the unpaid amount by the amount billed.',
            '3,500 ÷ 50,000 = 0.07. Multiply by 100.',
          ],
          solution: '3,500 ÷ 50,000 = 0.07, which is 7%. Last month was 4%, so it is up three points.',
          after: 'Seven percent, up from four. Three points of this building’s rent is $1,500. That is why she wrote.',
        },
      },
      {
        check: {
          ask: 'What does the aging report tell Ms. Delgado that the 7% rate alone does not?',
          replies: ['How old the unpaid money is, and which households owe it', 'How much rent to charge next year', 'Whether the budget is right', 'Which residents to evict'],
          right: 0,
          why: 'The rate is one number. The aging report shows whether the debt is fresh or getting old, and who owes it. That is what tells you where to act.',
        },
      },
      { say: 'Look at the 31–60 day column: $750, unpaid since February. Learn why before the owner asks: a dispute, a job loss, a missed notice, no follow-up.' },
      {
        lab: {
          title: 'Working the aging report with Rosa',
          at: 1,
          intro: 'Come to the leasing desk. Rosa has the March aging report on screen, sorted oldest first. Let’s find out what happened.',
          steps: [
            {
              do: 'Read the top line of the report',
              see: 'Unit 8C owes $750 in the 31–60 day column. The ledger note says the resident lost hours at work and called on the 3rd. No follow-up is logged.',
            },
            {
              do: 'Ask Rosa what happened',
              see: 'Rosa: “I took the call and meant to follow up. I did not write it down.” The gap is the log, not the resident. A call that is not logged did not happen, as far as the owner can see.',
            },
            {
              do: 'Decide how to answer 8C’s request for a plan',
              ask: '8C asks to pay the $750 in installments. What do you do?',
              replies: ['Agree by phone and trust the resident', 'Offer a written plan within the agreement’s limits, signed, and log it', 'Refuse and begin eviction at once', 'Waive the debt quietly'],
              right: 1,
              why: 'A written, signed plan protects everyone and gives a date to check. Offer the same choice to any household in the same spot. Do not waive debt without the owner’s say.',
            },
            {
              do: 'Write the plan into the ledger notes',
              see: 'The note reads: “Plan: $250 on the 1st and 15th, three payments, signed Mar 12, check Apr 2.” Three payments of $250 clear the $750. Anyone can now follow it.',
            },
          ],
          record: 'In your own words: why does a collections call need to be logged the same day?',
          after: 'Good. The log is what lets you tell an owner the truth with confidence.',
        },
      },
      {
        say: 'Rosa’s routine is the same for every household. That is the point. Unequal treatment in who gets a call or notice can become a fair housing problem.',
        board: {
          title: 'A routine, the same for everyone',
          lines: [
            'Day 2: friendly reminder by text or email',
            'Day 6: a phone call, and the lease terms explained',
            'Day 8: written notice, in your state’s form',
            'Log every contact: date, how, what was said',
            'Never: threats, lockouts, shutoffs',
          ],
        },
      },
      { say: 'Notices to pay or leave, and any court step, follow your state’s rules. That is PM 301. Your email to the owner reports; it does not threaten.' },
      {
        say: 'Now your reply. Lead with the number, because she asked about the number. Then the cause, then your plan, then when she will hear from you again.',
      },
      {
        code: {
          title: 'Reply to the owner',
          kind: 'write',
          prompt: 'Write Ms. Delgado’s reply in 60 to 130 words. March delinquency is 7%, $3,500 owed by 7 households, up from 4% last month. $2,500 is under 30 days old, $750 is 31 to 60 days and $250 is 61 to 90 days. You have started reminders and calls, offered one household a written payment plan, and expect $2,000 more by month end. You will report again in the April package.',
          starter: 'Collections are slow. I am working on it.',
          tests: [
            { name: '60 to 130 words', words: [60, 130] },
            { name: 'States the rate: 7%', uses: '7 ?%|7 percent', flags: 'i' },
            { name: 'States the dollars: $3,500', uses: '3,500' },
            { name: 'Compares with last month: 4%', uses: '4 ?%|4 percent', flags: 'i' },
            { name: 'Mentions the payment plan', uses: 'plan', flags: 'i' },
            { name: 'Says when you will report again', uses: 'April', flags: 'i' },
          ],
          hints: [
            'Open with the number: delinquency is 7% in March, $3,500 across 7 households, up from 4%.',
            'Then the age of the debt, what you have done (reminders, calls, a written plan), what you expect by month end, and when you will report next.',
          ],
          solution: 'Ms. Delgado, March delinquency is 7%, or $3,500 owed by 7 households, up from 4% last month. Most of it, $2,500, is under 30 days old. About $750 is 31 to 60 days old and $250 is older, and I am working the oldest first. We have sent reminders and made calls, and I offered one household a written payment plan. I expect about $2,000 more by month end. I will report the result in the April package.',
          review: 'Look for the number first, the age of the debt, specific actions, an expected result and a date for the next report. Penalize threats, blame, or vague words like “working on it”.',
          after: 'She can read that in half a minute and know what is happening. That is the job.',
        },
      },
      { say: 'Keep a collections log with every household’s contacts: date, how, and what was said. It protects the resident, the owner and you.' },
      { say: 'Send it today. Then do what you said, and put the result in next month’s package. A promise, then the result, is how an owner learns to trust you.' },
      {
        check: {
          ask: 'A neighbor of 8C, also three weeks behind, has never asked for a plan. Which treatment is right?',
          replies: ['No follow-up until she asks', 'Phone her more often because she seems less reliable', 'The same routine and the same offer of a plan', 'Skip the notice because she is quiet'],
          right: 2,
          why: 'The routine does not depend on who the household is or how they behave. The same reminders, calls and options go to everyone in the same situation.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what are the parts of a good collections update to an owner?',
          example: 'The rate and dollars, the age of what is owed, what I have done, what I expect, and when I will report again.',
        },
      },
      { pause: 'Questions about the reports, the routine or the email before we move on?' },
      { say: 'Next time the owner wants next year’s budget in a spreadsheet. We will build it in a way another person can open, check and trust.' },
    ],
    recap: [
      'Never answer an owner from memory: pull the rent roll, aging report, ledgers and collections summary first.',
      'The aging report shows how old the debt is and who owes it. A rate alone does not.',
      'Run the same routine for every household, log every contact, and never use threats, lockouts or shutoffs.',
      'An owner update gives the number, the cause, what you have done, what you expect and when you will report next.',
    ],
    words: [
      { term: 'rent roll', means: 'a list of every unit with its resident, rent and lease dates' },
      { term: 'collections summary', means: 'a report of rent billed, rent collected and the delinquency rate' },
      { term: 'payment plan', means: 'a written, signed agreement to pay an overdue balance in installments' },
      { term: 'collections log', means: 'a dated record of every reminder, call and notice to a household' },
      { term: 'property management software', means: 'a program that holds ledgers, leases and reports, such as AppFolio, Buildium or Yardi' },
    ],
    homework: {
      deed: 'Write an owner’s collections update from a practice aging report',
      how: '1. Make an aging table for ten made-up households, using unit numbers and never real names, with amounts in current, 1–30, 31–60 and 61–90 days. 2. Work out the total unpaid, and the delinquency rate against a billed total you choose. 3. Write a reply to an imaginary owner of 70 to 120 words with the rate, the age of the debt, what you did, what you expect and when you will report next. 4. Read it aloud and cut anything vague. 5. Keep the page, or ask a friend or teacher to read it.',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'pm302-10',
    title: 'Building the budget in Excel or Google Sheets',
    minutes: 13,
    goals: [
      'Lay out a budget workbook with inputs, a rent roll and a monthly budget',
      'Write formulas that point at inputs instead of typed numbers',
      'Check, name and share the file without exposing private data',
    ],
    steps: [
      {
        say: 'It is October. Ms. Delgado wants next year’s budget by November 15, in a spreadsheet she can open on her phone. Excel or Google Sheets will do.',
        board: {
          title: 'The budget in a spreadsheet',
          lines: [
            'A layout another person can follow',
            'Inputs once, formulas everywhere',
            'Checks that catch your own mistakes',
            'A file that is named, shared and safe',
          ],
        },
      },
      {
        say: 'The layout comes first. One workbook, a few tabs, and every number findable. If she cannot find where a number came from, she will not trust it.',
        board: {
          title: 'The layout',
          lines: [
            'Assumptions: units, rents, vacancy %, increases',
            'Rent roll: one row per unit',
            'Budget: one row per line, twelve months across',
            'After December: total, per unit, % of EGI, note',
            'Notes: where every number came from',
          ],
        },
      },
      { say: 'One rule above all: type a number once. Rent, vacancy and the fee rate live in input cells. Every other number is a formula that points to them.' },
      {
        say: 'These are the formulas you will write most. Each one is plain arithmetic that the sheet repeats for you.',
        board: {
          title: 'Formulas that do the work',
          lines: [
            '=B2*B3*12 → units × rent × 12',
            '=B2*B3*12*(1-B4) → rent after vacancy',
            '=SUM(C5:C16) → twelve months into a year',
            '=C10/C$6 → share of EGI; the $ locks the row',
            'Inputs in blue, formulas in black',
          ],
        },
      },
      { say: 'Protect the cells that hold formulas if the file will be shared for editing, so a stray keystroke cannot overwrite one.' },
      { say: 'Blue for inputs and black for formulas is a habit from finance. It tells the next reader which cells they may change and which they must leave alone.' },
      {
        solve: {
          title: 'Read a formula',
          prompt: 'B2 holds 40 units, B3 holds a rent of 1,250 and B4 holds 6%. What number does =B2*B3*12*(1-B4) display?',
          answer: 564000,
          tolerance: 1,
          unit: 'dollars',
          accept: ['$564,000'],
          hints: [
            '40 × 1,250 × 12 is the gross rent for the year.',
            'That is 600,000. Multiply by (1 − 0.06) = 0.94.',
          ],
          solution: '40 × 1,250 × 12 = 600,000. Times 0.94 = $564,000, the rent left after 6% vacancy.',
          after: 'Right. And if you change B4, the answer changes by itself. That is the whole point.',
        },
      },
      {
        check: {
          ask: 'A teammate typed 600000 straight into the gross rent cell instead of a formula. The rent changes to $1,300. What happens?',
          replies: ['It updates by itself', 'The cell turns red', 'The sheet warns him', 'It stays at 600,000, so every total below it is wrong'],
          right: 3,
          why: 'A typed number is frozen. The sheet cannot know it was meant to follow the rent. Totals, NOI and everything the owner reads will be off, and nothing will warn you.',
        },
      },
      {
        lab: {
          title: 'Building the sheet at the table',
          at: 0,
          intro: 'Come to the demonstration table. A blank sheet is up on the slate. We will build Willow Court’s budget the way you would at work.',
          steps: [
            {
              do: 'Set up the assumptions block',
              see: 'Four input cells appear, in blue: units 40, rent $1,250, vacancy 6%, management fee 5% of EGI. Everything else will point back to these.',
            },
            {
              do: 'Write the gross rent formula',
              ask: 'Which formula keeps the sheet alive when the rent changes?',
              replies: ['=40*1250*12', '=B2*B3*12', '=B2+B3+12'],
              right: 1,
              why: 'It points at the input cells, so the number follows them. The first has the numbers typed inside it, which is just as frozen as a typed value.',
            },
            {
              do: 'Change the vacancy to 8% and watch',
              see: 'EGI falls by $12,000, which is 2% of $600,000. The 5% fee falls by $600, so NOI falls by $11,400, not $12,000. Trying inputs is how you learn a budget’s weak points.',
            },
            {
              do: 'Check the annual column against the months',
              ask: 'The twelve months of expenses add up to $280,920, but the typed annual column reads $280,290. What is the likely cause?',
              replies: ['Two digits swapped when it was typed', 'Rounding', 'A new expense was added', 'The owner edited it'],
              right: 0,
              why: '280,920 and 280,290 differ by 630, which is divisible by 9 and points to swapped digits. Replace the typed total with a SUM formula so it cannot drift again.',
            },
          ],
          record: 'In your own words: why are your inputs in one place and everything else a formula?',
          after: 'That is how a budget survives a change of heart. Change one cell and the whole workbook follows.',
        },
      },
      {
        say: 'Before you send it, five habits. They take five minutes and spare you most embarrassments.',
        board: {
          title: 'Before you send it',
          lines: [
            'Name it: “Willow Court Budget 2027 v1, Oct 12”',
            'Remove names, phones and account numbers',
            'Share view-only by link, not by loose attachment',
            'Set the print area to one page wide',
            'Keep your own copy and re-read the totals',
          ],
        },
      },
      { say: 'A budget needs unit numbers and rents, not residents’ names, phone numbers or account numbers. If it is not needed, it is not in the file.' },
      { say: 'Check the print preview. Many owners print, and a budget that runs onto six pages or cuts off a column looks careless.' },
      { say: 'Add a column beside the budget for last year’s actual and one for the change. The owner will want to compare, and then she will not need to ask.' },
      {
        solve: {
          title: 'A share of income',
          prompt: 'Insurance is $23,100 and effective gross income is $578,400. The formula =C10/C6 shows that line as a percent of EGI. What percent does it show, to one decimal?',
          answer: 4,
          tolerance: 0.1,
          unit: 'percent',
          accept: ['4.0%', '4.0'],
          hints: [
            'Divide the insurance by the EGI.',
            '23,100 ÷ 578,400 ≈ 0.0399. Multiply by 100.',
          ],
          solution: '23,100 ÷ 578,400 ≈ 0.0399, which is 4.0%. The sheet formats it as a percent for you.',
          after: 'Four percent. A line’s share of income is how an owner compares one building with another.',
        },
      },
      {
        check: {
          ask: 'The annual column is typed by hand and is $300 off from the twelve months. What fix stops it happening again?',
          replies: ['Retype it more carefully', 'Hide the column', 'Replace it with a SUM of the twelve months', 'Edit one month to match'],
          right: 2,
          why: 'A formula cannot disagree with its own months. Retyping or editing a month only hides the problem, and it will return the next time a number changes.',
        },
      },
      { say: 'When you send the file, add three lines in the email: what changed from last year, your biggest risk, and the one question you need her to answer.' },
      {
        explain: {
          ask: 'In your own words: why type each number once, and point every formula at it?',
          look: ['once', 'formula', 'change', 'input', 'wrong'],
          model: 'If a number is typed in many places, one change leaves the others old and the totals wrong. With one input and formulas pointing at it, everything updates together.',
        },
      },
      { pause: 'Questions about the layout, the formulas or sharing the file?' },
      { say: 'Next time the building needs a roof, and a lender is asking questions. We will make the capital plan and compare bids.' },
    ],
    recap: [
      'Lay the workbook out as assumptions, rent roll, monthly budget and notes, so every number can be traced.',
      'Type each input once, and let formulas point to it. A number typed inside a formula is as frozen as a typed value.',
      'Test the sheet by changing one input, adding across and down, and replacing typed totals with SUM.',
      'Name versions, strip private data, share view-only, and tell the owner what changed and what you need from her.',
    ],
    words: [
      { term: 'input cell', means: 'a cell holding an assumption that you type and others may change' },
      { term: 'formula', means: 'a cell that calculates its value from other cells and updates by itself' },
      { term: 'cell reference', means: 'a formula’s pointer to another cell, such as B3' },
      { term: 'absolute reference', means: 'a reference with a $ sign, like C$6, that stays put when copied' },
      { term: 'version', means: 'a saved copy with a name and date so changes can be traced' },
    ],
    homework: {
      deed: 'Build a one-tab practice budget in Google Sheets with formulas',
      link: 'https://www.google.com/sheets/about/',
      how: '1. Open a free Google Sheet (or Excel). 2. Make an assumptions block in blue: 4 units, rent $1,100, vacancy 5%, a management fee of 8% of EGI. 3. Build rows for gross rent, vacancy, other income, EGI, six expense lines you choose, total expenses and NOI, all as formulas. 4. Add a percent-of-EGI column. 5. Change the vacancy to 10% and note in one sentence what happened to NOI. 6. Name the file with a version, and share it view-only or save it as a PDF.',
    },
  },

  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'pm302-11',
    title: 'The capital plan, bids and the lender’s questions',
    minutes: 14,
    goals: [
      'Turn a condition report and a lender’s minimum into a reserve plan',
      'Compare three bids on what they include, not only the total',
      'Handle approvals, emergencies and vendor ethics properly',
    ],
    steps: [
      {
        say: 'Willow Court’s loan comes due next year. The lender asks for a replacement reserve plan and a recent property condition assessment. Two documents.',
        board: {
          title: 'Capital plans and bids',
          lines: [
            'The lender’s two requests',
            'The condition walk and the plan',
            'Three bids, compared fairly',
            'Approvals, emergencies and honest vendors',
          ],
        },
      },
      { say: 'A property condition assessment, or PCA, is an inspector’s report. It lists the building’s parts, their condition and likely costs ahead.' },
      { say: 'You do not write a PCA, and you do not argue with it. You read it, and you plan from it, together with your own work orders.' },
      {
        say: 'A PCA sorts the work by how soon it is needed. Your reserve plan takes its lists and turns them into yearly dollars.',
        board: {
          title: 'From the report to your plan',
          lines: [
            'Immediate repairs: do now, from operating or owner funds',
            'Near term, 1–3 years: put in the reserve plan',
            'Long term: replace at the end of life',
            'Compare it with your own reserve study',
            'Lenders set a minimum per unit per year',
          ],
        },
      },
      { say: 'Read it as a map and not a verdict. It is a snapshot with estimates. Your work orders show how the building really behaves, so use both.' },
      {
        solve: {
          title: 'The lender’s minimum',
          prompt: 'The lender requires at least $300 per unit per year in reserves. Willow Court has 40 units. Your own reserve study says the building needs $18,650 a year. How many dollars a year above the lender’s minimum is your study?',
          answer: 6650,
          tolerance: 1,
          unit: 'dollars a year',
          accept: ['$6,650'],
          hints: [
            'The lender’s minimum is 300 × 40.',
            'That is $12,000. Subtract it from $18,650.',
          ],
          solution: 'Lender minimum: 300 × 40 = $12,000. Your study: $18,650. The difference is 18,650 − 12,000 = $6,650 a year.',
          after: 'Right. The lender’s number is a floor. Yours is the one the building actually needs.',
        },
      },
      {
        check: {
          ask: 'The lender’s minimum is $12,000 a year. Your study says $18,650. Which number do you recommend the owner budget?',
          replies: ['$12,000, so NOI looks better', '$18,650, and explain that the lender’s figure is only a floor', '$15,325, the average', 'Neither, until the roof fails'],
          right: 1,
          why: 'Your study reflects the building. Meeting the lender’s floor but ignoring the real need only moves the bill to a later year, and an owner should be told so.',
        },
      },
      {
        lab: {
          title: 'The condition walk with Hector',
          at: 2,
          intro: 'Come to the model unit. Hector does the walk that feeds the PCA and your plan. We look at the closet first.',
          steps: [
            {
              do: 'Look at the breaker panel’s cover, without opening it',
              see: 'Hector photographs the label and the cover and stops there. Only a licensed electrician works inside a panel. Rust, scorch marks or a buzzing sound means call one now.',
            },
            {
              do: 'Photograph the water heater’s tag and base',
              see: 'A tank nine years old with a slow drip at its base. The tag shows its date. Hector notes both, with the unit number, the date and a photo.',
            },
            {
              do: 'Rate the water heater for the plan',
              ask: 'A nine-year-old tank with a slow drip at the base. What rating does it get?',
              replies: ['Good: no action', 'Near term: plan to replace it, and watch for leaks', 'Ignore until it floods', 'Replace all forty this week'],
              right: 1,
              why: 'It is near the end of its life and already weeping. It goes on the near-term list with a budget. A heavier leak would turn it into an emergency repair.',
            },
            {
              do: 'Write the plan line',
              see: 'The line reads: “Water heaters · 40 units · about 9 of 10 years · $1,600 each · $64,000 near term.” That is 40 × $1,600. A photo of each tag backs it up.',
            },
          ],
          record: 'In your own words: what goes into a plan line, and what backs it up?',
          after: 'Good. A line with a count, an age, a cost and a photo is hard to argue with.',
        },
      },
      { say: 'Keep every bid, invoice, certificate and approval for a project in one folder. A year later, that folder is your defense.' },
      { say: 'Photos should show the unit, the date and the label. A picture of a tag is worth a paragraph. Keep them in a folder named for the building and year.' },
      { say: 'Now spending. Your management agreement sets a limit, often a few thousand dollars, that you may spend without asking. Above it, get written approval.' },
      {
        say: 'For a bigger job, work the same steps every time. That is what makes the choice fair, and what protects you if someone asks later.',
        board: {
          title: 'Bids, step by step',
          lines: [
            'Write one scope, and send it to three vendors',
            'Get each one’s license, insurance and W-9',
            'Compare what each includes, not only the total',
            'Owner approves in writing; an email counts',
            'Changes need a written change order',
          ],
        },
      },
      {
        solve: {
          title: 'Compare three roof bids',
          prompt: 'A bids $88,000 including tear-off and haul-away. B bids $79,500 but tear-off and haul-away are extra, estimated at $12,000. C bids $90,500 including everything. What is the lowest comparable total?',
          answer: 88000,
          tolerance: 1,
          unit: 'dollars',
          accept: ['$88,000'],
          hints: [
            'B’s price leaves things out. Add its extra work to compare fairly.',
            'B is really 79,500 + 12,000 = 91,500. Now compare it with A and C.',
          ],
          solution: 'B with the extras is 79,500 + 12,000 = $91,500. A is $88,000 and C is $90,500, so A is the lowest comparable total.',
          after: 'The lowest sticker price was not the lowest cost. That is why you write one scope for all.',
        },
      },
      {
        check: {
          ask: 'The agreement’s limit is $2,500. A $4,200 repair that is not an emergency comes up. What do you do?',
          replies: ['Do the work and tell the owner afterward', 'Split it into two invoices of $2,100', 'Get the bids and the owner’s written approval first', 'Skip the work'],
          right: 2,
          why: 'Above the limit, the owner decides in writing. Splitting an invoice to stay under the limit is dodging the agreement, and it can end the relationship.',
        },
      },
      {
        say: 'Emergencies are the exception. When people or property are in danger, you act first and tell the owner the same day, with photos and the bill.',
        board: {
          title: 'Emergency or not?',
          lines: [
            'Emergency: flooding, a gas smell, fire, no heat in cold weather',
            'Gas smell: leave, then call the utility or 911',
            'Not an emergency: a drip, a cosmetic repair',
            'Protect people first, then call the owner',
            'Keep photos, the bill and your notes',
          ],
        },
      },
      { say: 'Ethics, plainly: never take a gift, kickback or discount from a vendor for yourself. If you or a relative own a stake in one, tell the owner.' },
      {
        check: {
          ask: 'The lowest bid comes from a company owned by your brother-in-law. What do you do?',
          replies: ['Hire them quietly, since they are cheapest', 'Tell the owner in writing about the relationship and let her decide', 'Throw out the bid and say nothing', 'Ask the company for a discount for you'],
          right: 1,
          why: 'A relationship is not forbidden, but hiding it is. Disclosure lets the owner decide with open eyes. A personal discount is a kickback.',
        },
      },
      {
        note: {
          prompt: 'In your own words: why compare what three bids include and not only what they cost?',
          example: 'A low bid can leave out work that another includes. Until the scopes match, the totals cannot be compared fairly.',
        },
      },
      { pause: 'Questions about the plan, bids or approvals before we go on?' },
      { say: 'Next time is year-end. The owner’s CPA wants records, and the books have to tell the truth.' },
    ],
    recap: [
      'A condition assessment sorts work by urgency. Your reserve plan turns the near-term and long-term lists into yearly dollars.',
      'A lender’s minimum is a floor. Budget what your own study says the building needs, and explain the difference.',
      'Write one scope, get three bids with license, insurance and a W-9, and compare what each includes.',
      'Above the spending limit the owner approves in writing. Emergencies get action first and a same-day report. Disclose conflicts; never take kickbacks.',
    ],
    words: [
      { term: 'property condition assessment', means: 'an inspector’s report on a building’s parts, their condition and likely costs' },
      { term: 'scope of work', means: 'a written list of exactly what a job includes' },
      { term: 'W-9', means: 'a tax form a vendor fills out so you have their name and tax number' },
      { term: 'change order', means: 'a written, approved change to a job’s scope and price' },
      { term: 'conflict of interest', means: 'a personal stake that could affect a business decision' },
      { term: 'kickback', means: 'a secret payment or gift for steering business to a vendor; never allowed' },
    ],
    homework: {
      deed: 'Get two price ranges for one home service and compare what each includes',
      how: '1. Choose a service your own or a family member’s home might need, such as gutter cleaning or a water heater check. 2. Write a three-line scope of what you want. 3. Ask two local companies for a ballpark by phone or web form, and write down what each includes. If you cannot reach two, use two published price pages and label them as such. 4. Make a table: company, price, what is included, what is extra, license or insurance mentioned. 5. Write two sentences on which is the better value and why. Do not hire anyone unless you really need the work.',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'pm302-12',
    title: 'Year-end close and the CPA handoff',
    minutes: 13,
    goals: [
      'List what a CPA needs from a manager at year-end',
      'Tell cash basis from accrual and prove year-end cash',
      'Keep honest books and hand them over clearly',
    ],
    steps: [
      {
        say: 'It is January. Willow Court’s CPA, Mr. Alvarez, sends a request list for the owner’s tax return. The owner files it. You hand over records.',
        board: {
          title: 'Year-end and the CPA',
          lines: [
            'The package a CPA asks for',
            'Cash basis and accrual, in plain words',
            'Proving the year’s cash',
            'Honest books and a clear handoff',
          ],
        },
      },
      { say: 'You do not give tax advice. Depreciation, deductions and filing belong to the CPA. Your work is complete, accurate, labeled records on time.' },
      {
        say: 'Here is what a CPA usually wants from the manager of a rental. Your agreement may add to it, so read the request list line by line.',
        board: {
          title: 'The year-end package',
          lines: [
            'Twelve monthly bank reconciliations, signed',
            'Annual budget against actual, by line',
            'Rent roll and deposit ledger at December 31',
            'Vendor list with W-9s and the year’s payments',
            'Invoices and approvals for every capital item',
          ],
        },
      },
      { say: 'The IRS expects forms for payments to many vendors above a yearly amount. That amount has changed over time, so check the current figure with the CPA.' },
      { say: 'This is why you collect a W-9 from every vendor before the first payment. Chasing one in January, after the vendor has moved on, is slow and awkward.' },
      { say: 'Cash or accrual? Cash basis counts money when it moves. Accrual counts income when earned and costs when owed. The CPA decides which.' },
      {
        say: 'One December shows the difference. Whichever basis you use, say so at the top of every report.',
        board: {
          title: 'One December, two ways',
          lines: [
            'December rent billed: $50,000',
            'A resident pays $1,300 on Dec 28 for January',
            'Cash basis: it counts in December, when received',
            'Accrual: it belongs to January, the month earned',
            'Say which basis the report uses',
          ],
        },
      },
      {
        check: {
          ask: 'A resident pays January’s $1,300 on December 28. On a cash-basis report, which month shows that income?',
          replies: ['January', 'December', 'Neither month', 'Both months'],
          right: 1,
          why: 'Cash basis follows the money. It arrived in December, so December shows it. Under accrual, it would be January’s. Either way, a report should say which basis it uses.',
        },
      },
      {
        solve: {
          title: 'Prove the year’s cash',
          prompt: 'Opening cash was $18,000. Collections were $571,000. Expenses paid were $283,500. $18,000 was moved to the reserve account, and $250,000 went to the owner. What is closing cash?',
          answer: 37500,
          tolerance: 1,
          unit: 'dollars',
          accept: ['$37,500'],
          hints: [
            'Start with opening cash and add collections.',
            '18,000 + 571,000 = 589,000. Subtract the expenses, the reserve transfer and the owner’s draw.',
          ],
          solution: '18,000 + 571,000 − 283,500 − 18,000 − 250,000 = $37,500. It must equal the adjusted bank balance.',
          after: 'Good. A cash proof shows that every dollar went somewhere you can name.',
        },
      },
      { say: 'A cash proof shows the bank agrees with your story: opening cash plus collections, less payments, transfers and draws, equals closing cash.' },
      {
        solve: {
          title: 'The year against the budget',
          prompt: 'Willow Court’s budgeted NOI was $297,480. Actual NOI was $311,000. By what percent did actual beat the budget? Give the number only, to one decimal.',
          answer: 4.5,
          tolerance: 0.1,
          unit: 'percent',
          accept: ['4.5%'],
          hints: [
            'Variance in dollars is 311,000 − 297,480.',
            'That is 13,520. Divide by the budget, 297,480, and multiply by 100.',
          ],
          solution: '311,000 − 297,480 = 13,520. 13,520 ÷ 297,480 ≈ 0.0454, which is about 4.5% above budget. For NOI, above budget is favorable.',
          after: 'A good year. Now explain why, because the owner will ask whether it will repeat.',
        },
      },
      {
        say: 'The books must be honest every month, and above all at year-end. Most trouble in this trade starts with small shortcuts.',
        board: {
          title: 'Honest books',
          lines: [
            'Post every bill in the month it belongs to',
            'Never plug a difference to make it balance',
            'Correct an error out loud, in writing, at once',
            'Keep records as long as the law requires',
            'Never pay a vendor you cannot document',
          ],
        },
      },
      {
        check: {
          ask: 'September’s reconciliation is off by $300 and you cannot find it. The CPA wants the package tomorrow. What do you do?',
          replies: ['Post a $300 plug to miscellaneous', 'Send it and say nothing', 'Send it with a note naming the difference, and keep looking', 'Delete September'],
          right: 2,
          why: 'A plug hides a problem, and silence hides it from the person who relies on you. Name the difference plainly, say you are finding it, and finish the search.',
        },
      },
      { say: 'Records need keeping for years after the year ends. Your state’s license law and the CPA set the length, and many managers keep seven years or more.' },
      {
        code: {
          title: 'The cover note to the CPA',
          kind: 'write',
          prompt: 'Write the cover note to Mr. Alvarez in 55 to 130 words. Attached: twelve signed monthly reconciliations, the annual budget-against-actual, the December rent roll, the deposit ledger ($42,000 held for 38 households), and the vendor list with W-9s. One vendor’s W-9 is still missing and you are chasing it. A $38,000 parking lot resurfacing is attached with invoices. Offer a call.',
          starter: 'Attached are the books for the year.',
          tests: [
            { name: '55 to 130 words', words: [55, 130] },
            { name: 'Mentions the reconciliations', uses: 'reconcil', flags: 'i' },
            { name: 'Mentions the W-9s', uses: 'W-9', flags: 'i' },
            { name: 'Mentions the deposit ledger', uses: 'deposit', flags: 'i' },
            { name: 'Mentions the parking lot', uses: 'parking', flags: 'i' },
            { name: 'Offers a call', uses: 'call', flags: 'i' },
          ],
          hints: [
            'Say what is attached first: the twelve signed reconciliations, the budget-against-actual, the rent roll and the deposit ledger.',
            'Then what is unusual (one missing W-9, the $38,000 parking lot with its invoices) and offer a call.',
          ],
          solution: 'Mr. Alvarez, attached are Willow Court’s twelve signed bank reconciliations, the annual budget against actual, the December 31 rent roll, and the deposit ledger showing $42,000 held for 38 households. The vendor list with W-9s is included, but one W-9 is still missing and I am chasing it. The $38,000 parking lot resurfacing is attached with its invoices. I am happy to walk you through any of it on a call.',
          review: 'Look for what is attached, what is unusual and unfinished, and a way to follow up. Penalize vagueness and anything that sounds like tax advice.',
          after: 'He can start work without writing back. That is what a good handoff does.',
        },
      },
      { say: 'Offer a call, and do not only send files. Ten minutes of talk saves a dozen emails, and it is how you learn what the CPA will want next year.' },
      {
        explain: {
          ask: 'In your own words: why does a manager give the CPA records, not tax advice?',
          look: ['CPA', 'records', 'advice', 'license', 'accurate'],
          model: 'Taxes are the CPA’s trained and licensed work. The manager supplies accurate, complete, labeled records so the CPA can do it, and does not guess at tax rules.',
        },
      },
      { pause: 'Questions about the package, cash proof or honest books before we finish?' },
      { say: 'Next is your own project: a budget and owner reports of your own, built across four lessons. Start thinking about which building you will use.' },
    ],
    recap: [
      'At year-end give the CPA signed reconciliations, budget against actual, a rent roll and deposit ledger, vendor W-9s and capital invoices.',
      'Cash basis counts money when it moves; accrual counts it when earned or owed. Say which basis every report uses.',
      'Prove the year’s cash: opening plus collections, less payments, transfers and draws, must equal closing cash and the bank.',
      'Keep books honest: no plugs, post in the right month, correct errors at once, keep records for the required years, and leave tax advice to the CPA.',
    ],
    words: [
      { term: 'cash basis', means: 'accounting that counts income and expenses when money moves' },
      { term: 'accrual basis', means: 'accounting that counts income when earned and expenses when owed' },
      { term: 'cash proof', means: 'a check that opening cash plus receipts less payments equals closing cash' },
      { term: 'owner draw', means: 'money paid out of the property’s account to the owner' },
      { term: 'record retention', means: 'keeping documents for the number of years the law and the CPA require' },
    ],
    homework: {
      deed: 'Write a year-end records checklist for a small practice rental',
      link: 'https://www.irs.gov/publications/p527',
      how: '1. Skim the contents of IRS Publication 527, Residential Rental Property, at the link. 2. List the records a CPA would need for a small rental: income, expenses, deposits, vendors, capital items. 3. For each, write where it would come from (a ledger, a bank, a vendor’s invoice or W-9). 4. Mark each one done, missing or not applicable for a practice building you made up. 5. Write two sentences on what you would do about the biggest gap. Do not give tax advice; this is a checklist only.',
    },
  },
  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'pm302-13',
    title: 'Plan it: choose a building and scope the package',
    minutes: 12,
    goals: [
      'Choose a small building and gather the facts a budget needs',
      'Mark every number as a sourced fact or a labeled assumption',
      'Write a scope for the package and plan four sittings to finish it',
    ],
    steps: [
      {
        say: 'This unit is yours. Across four lessons you build one thing: a budget and owner reports for a small rental building. You keep it, and you can show it.',
        board: {
          title: 'Your project',
          lines: [
            'One project across four lessons',
            'A 12-month budget and three owner reports',
            'For a small building you choose',
            'Something you keep, and can show',
          ],
        },
      },
      { say: 'Be honest about what it is. You are not managing a real building yet. It is a practice package from real public facts and clearly labeled assumptions.' },
      { say: 'Why a building and not a made-up list of numbers? Because real constraints, like a real tax bill and a real rent, are what make the practice honest.' },
      {
        say: 'First, pick the building. Big enough to be real, small enough to finish. Four to eight units is about right.',
        board: {
          title: 'Pick the building',
          lines: [
            '4 to 8 units: real, but finishable',
            'A for-sale listing near you, or one you invent from real rents',
            'Public facts: units, asking rents, taxes, year built',
            'Use unit letters, never residents’ names',
            'Name it, for example “Maple Street Fourplex (sample)”',
          ],
        },
      },
      { say: 'A for-sale listing is a good start. It often gives the units, current rents and last year’s taxes. Treat them as claims to check, as a lender would.' },
      { say: 'If you cannot find one, invent a building, but take every rent from real nearby rental listings. Similar units for rent nearby are called comps.' },
      {
        say: 'Every number in your package needs a home. Know where each one comes from before you build, and you will not be guessing at midnight.',
        board: {
          title: 'Where each number comes from',
          lines: [
            'Rents: three comparable local listings per unit type',
            'Taxes: the county’s public record, or the listing',
            'Insurance and utilities: a quote, a rate page, or an estimate',
            'Fee, vacancy, reserves: assumptions you label as such',
            'No number without a source or a label',
          ],
        },
      },
      {
        solve: {
          title: 'Gross rent for a fourplex',
          prompt: 'The Maple Street Fourplex has four units renting for $1,100, $1,100, $1,200 and $1,350 a month. What is its gross potential rent for a year?',
          answer: 57000,
          tolerance: 1,
          unit: 'dollars',
          accept: ['$57,000'],
          hints: [
            'Add the four monthly rents first.',
            'That is $4,750 a month. Multiply by 12.',
          ],
          solution: '1,100 + 1,100 + 1,200 + 1,350 = 4,750 a month. 4,750 × 12 = $57,000 a year.',
          after: 'That is your first number, and now it has a source: the rent roll.',
        },
      },
      {
        check: {
          ask: 'Which is the strongest source for what a unit should rent for?',
          replies: ['The seller’s claim in the listing', 'What you would like it to be', 'Three similar units listed for rent nearby', 'The highest rent you saw'],
          right: 2,
          why: 'Comps are real prices asked for similar places. The seller’s claim has a motive and your hopes have none. The highest listing is a cherry-pick.',
        },
      },
      { say: 'Facts and assumptions are different, and your sheet must show which is which. Use a column that says Fact or Assumption. Owners always ask.' },
      {
        solve: {
          title: 'Loss to lease',
          prompt: 'The four units rent for $4,750 a month in all. Comparable listings suggest market rent for the same units is $4,900 a month. What is the building’s loss to lease for a year?',
          answer: 1800,
          tolerance: 1,
          unit: 'dollars',
          accept: ['$1,800'],
          hints: [
            'Loss to lease is the market rent minus the rent in place.',
            '4,900 − 4,750 = 150 a month. Multiply by 12.',
          ],
          solution: 'Market rent 4,900 − actual 4,750 = 150 a month. 150 × 12 = $1,800 a year of rent the leases leave on the table.',
          after: 'It is not lost money you collected. It is rent you could ask at renewal. Owners like to see it named.',
        },
      },
      { say: 'Choose something you can finish. A small project done beats a big one half done. If it feels too big, drop a unit and keep the quality.' },
      {
        say: 'Four sittings of about thirty to forty-five minutes each. Put them on your calendar now, and write down your finish date.',
        board: {
          title: 'Your four sittings',
          lines: [
            '1 Plan: building, facts, scope',
            '2 Do: rent roll, budget, reserve tab',
            '3 Check: what-ifs, practice months, a reader',
            '4 Finish: packet, résumé line, a 90-second story',
          ],
        },
      },
      { say: 'Tell one person your finish date. A date and a witness make you much more likely to finish. It can be a friend, a teacher or a family member.' },
      {
        check: {
          ask: 'Which detail should NOT appear in a package you will show other people?',
          replies: ['Unit letters and their rents', 'The list of assumptions', 'Where each rent came from', 'Real residents’ names and phone numbers'],
          right: 3,
          why: 'A budget needs units and rents, not people. Private details do not belong in anything you share, and a practice package needs none.',
        },
      },
      {
        code: {
          title: 'Write your scope statement',
          kind: 'write',
          prompt: 'Write your project’s scope statement in 40 to 100 words. Say what building it is (use the sample fourplex if you have not chosen one), what the package holds, and that its numbers are labeled facts, assumptions or practice figures.',
          starter: 'My project is about a building.',
          tests: [
            { name: '40 to 100 words', words: [40, 100] },
            { name: 'Names the size of the building', uses: '(\\d+|four|five|six|seven|eight)[- ]?unit|fourplex|fiveplex|sixplex', flags: 'i' },
            { name: 'Mentions the budget', uses: 'budget', flags: 'i' },
            { name: 'Mentions the owner reports', uses: 'owner report', flags: 'i' },
            { name: 'Says numbers are labeled assumptions', uses: 'assum', flags: 'i' },
            { name: 'Says the actuals are practice or sample', uses: 'practice|sample', flags: 'i' },
          ],
          hints: [
            'Start with the building: Maple Street Fourplex is a sample four-unit rental building built from public listings.',
            'Then list what the package holds (a twelve-month budget, a reserve plan, three monthly owner reports) and say how numbers are labeled.',
          ],
          solution: 'Maple Street Fourplex is a sample four-unit rental building, built from public listings and clearly labeled assumptions. My package has a twelve-month operating budget, a rent roll, a reserve plan and three monthly owner reports with variance notes. Every number is marked as a fact with its source or as an assumption, and the actual figures in the reports are practice numbers that I made up.',
          review: 'Look for the building and its size, the parts of the package, and honest labeling of facts, assumptions and practice numbers. Penalize claims of real clients or real money.',
          after: 'That paragraph is the top of your portfolio page. Keep it.',
        },
      },
      {
        note: {
          prompt: 'In your own words: what is the difference between a fact and an assumption in your project, and how will you show it?',
          example: 'A fact has a source, such as a listing or a public record. An assumption is my own estimate. I will label each number in a column called Fact or Assumption.',
        },
      },
      { pause: 'Questions about the building, the sources or the plan before you go?' },
      { say: 'Your homework is the plan itself: the building, its facts and your scope. The next lesson builds the spreadsheet on top of it.' },
    ],
    recap: [
      'Pick a building of four to eight units from a real listing, or invent one from real nearby rents, and use unit letters, never names.',
      'Give every number a source or a label. Facts have sources; assumptions are your estimates and say so.',
      'Rents come from comps: several similar units listed nearby, not the seller’s claim or your hopes.',
      'Write a scope, set four sittings and a finish date, and tell someone. A finished small project beats a big unfinished one.',
    ],
    words: [
      { term: 'comps', means: 'comparable properties used to judge what rent or price is reasonable' },
      { term: 'loss to lease', means: 'the gap between market rent and the rent leases actually charge' },
      { term: 'assumption', means: 'an estimate you choose, labeled as one' },
      { term: 'scope statement', means: 'a short description of what a project will and will not include' },
    ],
    homework: {
      deed: 'Choose your building, gather its facts and write your scope statement',
      how: '1. Find a for-sale listing of a 4 to 8 unit building near you, or invent one and collect three comparable rental listings per unit type. 2. Make a facts sheet: units (use letters), rent for each, taxes if listed, year built. 3. Add a column that says Fact (with its source) or Assumption for every row. 4. Write your scope statement in 40 to 100 words. 5. Choose your finish date and tell one person. Do not copy a listing’s photos or residents’ details into your work.',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'pm302-14',
    title: 'Build it: the rent roll, budget and reserve tab',
    minutes: 13,
    goals: [
      'Build a rent roll and a twelve-month budget with formulas',
      'Add a reserve tab from a list of the building’s components',
      'Run the three checks on your own sheet before calling it done',
    ],
    steps: [
      {
        say: 'Today you build. Use the layout from the spreadsheet lesson, in a fresh workbook. The goal is a working draft, not a perfect one.',
        board: {
          title: 'Build it',
          lines: [
            'Tabs: Assumptions, Rent Roll, Budget, Reserve, Notes',
            'Inputs in blue, formulas in black',
            'Month by month, not only a year',
            'Checks before you call it done',
          ],
        },
      },
      { say: 'Start with the Assumptions tab. Vacancy, management fee, rent increase and inflation each get one blue cell and a note on where the number came from.' },
      {
        say: 'Here is the Maple Street example as far as effective gross income. Build the same chain with your own numbers.',
        board: {
          title: 'The Maple Street example, to EGI',
          lines: [
            'Gross potential rent: $4,750 × 12 = $57,000',
            'Vacancy and credit loss, 5% of GPR',
            'Other income: $600 a year',
            'EGI = GPR − vacancy + other income',
            'Expenses next, line by line',
          ],
        },
      },
      {
        solve: {
          title: 'The fourplex’s NOI',
          prompt: 'GPR $57,000; vacancy 5% of GPR; other income $600. Expenses: taxes $7,800, insurance $3,200, utilities $2,400, repairs $4,200, admin $600, landscaping $900, and a management fee of 8% of EGI. What is NOI?',
          answer: 31270,
          tolerance: 5,
          unit: 'dollars',
          accept: ['$31,270'],
          hints: [
            'EGI = 57,000 − 5% of 57,000 + 600. The fee is 8% of that EGI.',
            'EGI is $54,750 and the fee is $4,380. Add all the expenses and subtract from EGI.',
          ],
          solution: 'EGI = 57,000 − 2,850 + 600 = 54,750. Fee = 8% × 54,750 = 4,380. Expenses = 7,800 + 3,200 + 2,400 + 4,200 + 600 + 900 + 4,380 = 23,480. NOI = 54,750 − 23,480 = $31,270.',
          after: 'That is the number the owner cares about most. Yours will differ, and that is fine.',
        },
      },
      { say: 'Phase the months: taxes in installments, insurance when billed, heat in winter, landscaping in summer. Each month then gets a fair yardstick.' },
      {
        solve: {
          title: 'Phasing a tax bill',
          prompt: 'The fourplex’s $7,800 of property tax is paid in two equal installments, one in April and one in October. What is the taxes budget through the end of June?',
          answer: 3900,
          tolerance: 1,
          unit: 'dollars',
          accept: ['$3,900'],
          hints: [
            'How many installments fall before July?',
            'Only April’s. Each installment is half of $7,800.',
          ],
          solution: 'Two equal installments are 7,800 ÷ 2 = $3,900 each. Only April’s falls by June 30, so the YTD budget is $3,900.',
          after: 'Right. Spread evenly, May would look fine and April would look ruined. Phasing keeps the variances honest.',
        },
      },
      {
        check: {
          ask: 'Why phase the budget by month instead of dividing each line by twelve?',
          replies: ['So each month has its own fair yardstick', 'To make the year total bigger', 'Because owners require twelve tabs', 'To hide timing differences'],
          right: 0,
          why: 'Costs land in particular months, so a flat spread makes a normal month look off and an odd month look fine. Phasing makes each variance mean something.',
        },
      },
      {
        lab: {
          title: 'The reserve list at the model unit',
          at: 2,
          intro: 'Come to the model unit. Hector will help you list the parts that belong on your building’s reserve tab.',
          steps: [
            {
              do: 'List the parts a reserve covers',
              see: 'Roof, water heaters, furnaces or boilers, paving, flooring, appliances and smoke alarms. Hector’s test: big, rare, and long-lived. A part that is none of those is an operating cost.',
            },
            {
              do: 'Find a typical life for each',
              ask: 'Where should you take a component’s useful life from?',
              replies: ['A guess', 'The maker’s data, an industry guide or the building’s own records', 'Whatever is cheapest', 'The seller'],
              right: 1,
              why: 'A life needs a source. Makers publish expected lives, reserve-study guides give typical ones, and your own records show what happened here.',
            },
            {
              do: 'Handle a part whose age is unknown',
              see: 'Hector writes “unknown: inspect” in the age column and uses a cautious estimate, flagged as an assumption. An honest gap is better than a confident guess.',
            },
            {
              do: 'Choose the near-term list',
              ask: 'Four water heaters, $1,600 each, a 10-year life, aged 3, 3, 9 and 9. Which go on the near-term list?',
              replies: ['All four', 'The two nine-year-old tanks', 'The two three-year-old tanks', 'None of them'],
              right: 1,
              why: 'The two nine-year tanks have about a year left. The three-year ones are far from replacement, so they only add to the yearly set-aside.',
            },
          ],
          record: 'In your own words: how do you decide whether a part belongs on the reserve tab?',
          after: 'Good. Now your reserve tab has real rows and honest labels.',
        },
      },
      {
        say: 'The reserve tab has a few columns, and the math is the same as in unit one. A spreadsheet just does it for every row at once.',
        board: {
          title: 'The reserve tab',
          lines: [
            'Part · count · cost each · useful life · age',
            'Years left = life − age',
            'Yearly set-aside = total cost ÷ life',
            'Behind? Catch-up = (cost − saved) ÷ years left',
            'Add inflation as one labeled assumption',
          ],
        },
      },
      {
        check: {
          ask: 'Your NOI shows $31,270. You change the vacancy input to 10%. What should NOI do?',
          replies: ['Stay at $31,270', 'Rise, because there are fewer expenses', 'Fall, since EGI falls and the fee falls only a little', 'Become zero'],
          right: 2,
          why: 'EGI falls by $2,850, and the 8% fee falls by only $228, so NOI falls by $2,622. If NOI does not move the right way, a formula is broken.',
        },
      },
      {
        say: 'Three checks before you call a sheet done. Each takes a minute, and you write down what you found.',
        board: {
          title: 'Three checks before it is done',
          lines: [
            'Add across and down: the totals must agree',
            'Estimate in your head: is the size right?',
            'Change one input: does NOI move the right way?',
            'Write down what you found and fixed',
          ],
        },
      },
      { say: 'Do not copy a formula you do not understand. If you cannot say what a cell does in one sentence, break it into helper cells you can check.' },
      { say: 'Keep the sheet simple. Twenty lines you understand beat sixty you copied. A reader should never need you in the room to follow it.' },
      { say: 'Work in order: assumptions, rent roll, income, expenses, then the reserve. Each tab feeds the next, so a mistake early spreads to everything after it.' },
      { say: 'Write the source or the assumption in the Notes tab as you go, not at the end. By the end of the week you will not remember where a number came from.' },
      { say: 'Save a version after each sitting: “Maple Street v1 (build)” and a one-line note of what changed. Version history is your lab notebook.' },
      {
        note: {
          prompt: 'In your own words: name two cells in your sheet that are inputs and two that are formulas, and say why.',
          example: 'Vacancy and rent are inputs I type once. EGI and NOI are formulas that follow them.',
        },
      },
      { pause: 'Questions about the tabs, the formulas or the reserve before you build?' },
      { say: 'Next time you break it on purpose, add three practice months, and let a real person read it. That is how it gets good.' },
    ],
    recap: [
      'Build five tabs: Assumptions, Rent Roll, Budget, Reserve and Notes. Inputs in blue, formulas in black, sources in the notes.',
      'Phase the budget by month so taxes, insurance and heat fall in the months they are really paid.',
      'The reserve tab lists big, rare, long-lived parts with a sourced life; an unknown age is marked and estimated openly.',
      'Before it is done: add across and down, estimate in your head, change one input, and write down what you found.',
    ],
    words: [
      { term: 'workbook', means: 'one spreadsheet file with several tabs' },
      { term: 'phasing', means: 'spreading a budget across the months in which costs and income really fall' },
      { term: 'near-term list', means: 'parts that will probably need replacing in the next one to three years' },
      { term: 'helper cell', means: 'a cell that holds a middle step of a calculation so it is easy to check' },
    ],
    homework: {
      deed: 'Build the first working version of your budget workbook',
      how: '1. Open a new Google Sheet or Excel file and add five tabs: Assumptions, Rent Roll, Budget, Reserve, Notes. 2. Put your inputs in blue on Assumptions, with a source or label beside each. 3. Build the rent roll, then a twelve-month budget down to NOI, all with formulas, phased by month where costs are uneven. 4. Build the reserve tab for at least five parts with a source for each life. 5. Run the three checks and write what you found in Notes. 6. Save it as “v1 (build)”.',
    },
  },

  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'pm302-15',
    title: 'Stress-test it, add practice months and get it read',
    minutes: 13,
    goals: [
      'Run what-ifs on vacancy and repairs and rank what moves NOI',
      'Write practice owner reports with a variance note and a forecast',
      'Get a real reader’s questions and turn them into fixes',
    ],
    steps: [
      {
        say: 'A budget you built is a guess until you have tried to break it. Today you stress it, add three practice months and put it in front of a real reader.',
        board: {
          title: 'Test it',
          lines: [
            'What-ifs: which inputs hurt most?',
            'Three practice months of actuals',
            'A real person reads it',
            'Fix it, and write down what changed',
          ],
        },
      },
      { say: 'Start with what-ifs. Move one input at a time and watch NOI. The inputs that move it most are the ones the owner should hear about first.' },
      {
        solve: {
          title: 'What if vacancy doubles?',
          prompt: 'The fourplex has GPR of $57,000 and a management fee of 8% of EGI. Vacancy rises from 5% to 10%. By how many dollars does NOI fall?',
          answer: 2622,
          tolerance: 3,
          unit: 'dollars',
          accept: ['$2,622'],
          hints: [
            'EGI falls by 5% of GPR, because vacancy rose five points.',
            'That is $2,850. The fee falls by 8% of it, $228. NOI falls by the difference.',
          ],
          solution: 'EGI falls 5% × 57,000 = 2,850. The fee falls 8% × 2,850 = 228. NOI falls 2,850 − 228 = $2,622.',
          after: 'Now you can tell an owner what a bad year of vacancy costs, in dollars.',
        },
      },
      {
        say: 'Put your what-ifs in a small table on the Notes tab, then rank them. The top item is the risk you tell the owner about.',
        board: {
          title: 'A what-if table',
          lines: [
            'Base case: NOI $31,270',
            'Vacancy 5% → 10%: NOI falls $2,622',
            'Repairs up 20% ($840): NOI falls $840',
            'Rank them: which hurts most?',
          ],
        },
      },
      {
        say: 'Next, practice actuals. Choose them by a rule so they feel real: most lines near budget, a few that differ, and one planted surprise.',
        board: {
          title: 'Three practice months',
          lines: [
            'Month 1: most lines within 5% of budget',
            'Month 2: a plumbing repair, $1,200 over',
            'Month 3: back near budget, with one late payer',
            'Mark every page “Practice numbers”',
            'Write each month’s variance notes in four parts',
          ],
        },
      },
      {
        solve: {
          title: 'Forecast the repairs',
          prompt: 'The fourplex’s repairs are budgeted at $4,200 a year, $350 a month. After three months actual repairs are $2,100. Forecast the year as YTD actual plus the budget for the remaining months.',
          answer: 5250,
          tolerance: 1,
          unit: 'dollars',
          accept: ['$5,250'],
          hints: [
            'Nine months remain. The budget for them is 9 × 350.',
            '9 × 350 = 3,150. Add the 2,100 already spent.',
          ],
          solution: 'Remaining budget: 9 × 350 = 3,150. Forecast = 2,100 + 3,150 = $5,250, which is $1,050 over the $4,200 budget.',
          after: 'That is the number your month-3 report will carry.',
        },
      },
      {
        check: {
          ask: 'A reader says, “I can’t tell which numbers are real.” What should you fix?',
          replies: ['Nothing; readers skim', 'Use a larger font', 'Mark each number as fact, assumption or practice, with its source', 'Remove the notes tab'],
          right: 2,
          why: 'Honest labels are what let a reader trust the page. They cost one column and they answer the question before it is asked.',
        },
      },
      {
        lab: {
          title: 'Auditing the sheet at the table',
          at: 0,
          intro: 'Come to the demonstration table. A budget sheet is up with some planted mistakes. Find them the way a reviewer would.',
          steps: [
            {
              do: 'Add the twelve months and compare with the annual column',
              ask: 'The months add to $23,480 but the annual cell reads $23,840. What is the likely cause?',
              replies: ['A typed total with two digits swapped', 'Rounding', 'A real new expense', 'Inflation'],
              right: 0,
              why: '23,480 and 23,840 differ by 360, which is divisible by 9, and the digits 4 and 8 are swapped. Replace the typed total with a SUM formula.',
            },
            {
              do: 'Raise the rent in unit A by $50 a month',
              see: 'GPR rises $600 a year, but NOI rises only about $524: vacancy takes 5% of the gain, and the 8% fee takes a bit more. If NOI had gone up the full $600, a formula would be wrong.',
            },
            {
              do: 'Estimate the gross rent in your head',
              ask: 'The GPR cell reads 5,700. The rent roll is $4,750 a month. What is wrong?',
              replies: ['It is right', 'A dropped zero: 4,750 × 12 is 57,000', 'It is monthly rent', 'It is after vacancy'],
              right: 1,
              why: '4,750 × 12 is 57,000. The cell is ten times too small. A ten-second head estimate catches what a long review might miss.',
            },
            {
              do: 'Write down what you found',
              see: 'The audit note lists three lines: the cell, what was wrong, and the fix. That list is a fine thing to show an employer.',
            },
          ],
          record: 'In your own words: which check would have caught the most mistakes in your own sheet?',
          after: 'Good. Reviewers and auditors do exactly this all day.',
        },
      },
      { say: 'Auditing is a skill of its own. Reviewers do it all day, and a person who audits her own work first is a person employers trust with the next one.' },
      { say: 'Rerun your three checks after every fix. A fix can break something else, and the last change is the one most likely to be wrong.' },
      {
        say: 'Now a real reader. Give the one-page owner report to someone who is not you, and ask them three things.',
        board: {
          title: 'Three questions for your reader',
          lines: [
            'What did you understand from it?',
            'What would you ask me?',
            'What could you decide with this page?',
            'Write down answers; do not argue',
          ],
        },
      },
      { say: 'Do not defend your page. Write down what they say. Their questions are your fixes, and if they ask the same thing twice, the page is the problem.' },
      {
        code: {
          title: 'The month-3 summary',
          kind: 'write',
          prompt: 'Write the summary paragraph of the month-3 report in 50 to 120 words. Repairs are $2,100 against a $1,050 budget for three months, mainly a $1,200 plumbing repair in unit B in month 2, with other repairs a little under budget. Other lines are within 5%. The year’s repairs forecast is $5,250 against $4,200. You will watch the plumbing in that building.',
          starter: 'Repairs were over budget.',
          tests: [
            { name: '50 to 120 words', words: [50, 120] },
            { name: 'States the repairs actual: 2,100', uses: '2,100' },
            { name: 'States the budget: 1,050', uses: '1,050' },
            { name: 'Gives the forecast: 5,250', uses: '5,250' },
            { name: 'Names the cause: plumbing', uses: 'plumbing', flags: 'i' },
            { name: 'Between 3 and 7 sentences', sentences: [3, 7] },
          ],
          hints: [
            'Open with the three-month repairs: $2,100 against a $1,050 budget.',
            'Then the cause (a $1,200 plumbing repair in unit B), the other lines, the $5,250 year forecast against $4,200, and what you will watch.',
          ],
          solution: 'Through month 3, repairs are $2,100 against a budget of $1,050. The $1,050 overage comes mainly from a $1,200 plumbing repair in unit B in month 2, a single event, with other repairs a little under budget. Every other line is within 5% of budget. The forecast for repairs this year is $5,250 against a $4,200 budget, assuming normal months for the rest of the year. I will keep an eye on the plumbing in that building and report any repeat.',
          review: 'Look for the numbers, the specific cause, whether it repeats, the forecast against the budget and a plan. Penalize vague wording.',
          after: 'That paragraph is what an owner reads first.',
        },
      },
      {
        check: {
          ask: 'Month 2 repairs ran $1,200 over because of a one-time leak, and the other months are on budget. What should the note say about the year?',
          replies: ['Nothing, since one month is small', 'The year is fine because repairs are cheap', 'Raise the repairs budget by 50%', 'The year is forecast about $1,200 over on repairs, caused by the leak'],
          right: 3,
          why: 'With the other months at budget, the forecast carries the $1,200 as an overage. Say so plainly, with the cause, so the owner can plan.',
        },
      },
      { say: 'Write one line about what you learned about your own building: the single item that moves NOI most. It becomes the headline of your cover letter.' },
      { say: 'Keep a fix list: what the reader said, what you changed, and the date. Employers like to hear that you used feedback, and the list shows it.' },
      { say: 'Put the practice label where no one can miss it: in the header or the title of each page, not only in a note at the bottom.' },
      { say: 'Save a new version, “Maple Street v2 (checked)”, once the fixes are in. Next time you finish and present it.' },
      {
        note: {
          prompt: 'In your own words: which what-if hurt NOI the most in your project, and what would you tell an owner about it?',
          example: 'Vacancy hurt most: doubling it cost about $2,600 of NOI. I would tell the owner and show our plan to keep units filled.',
        },
      },
      { pause: 'Questions about the what-ifs, the practice months or the reader before you go?' },
    ],
    recap: [
      'Stress-test by moving one input at a time and rank which moves NOI most. That is the risk the owner hears first.',
      'Practice actuals follow a rule, are labeled “Practice numbers”, and each month gets a four-part variance note and a forecast.',
      'Audit your own sheet: add across and down, estimate in your head and change one input. Rerun the checks after every fix.',
      'Give a real reader three questions, write down their answers without arguing, and keep a fix list.',
    ],
    words: [
      { term: 'what-if', means: 'changing one input to see how the results move' },
      { term: 'sensitivity', means: 'how much a result changes when one input changes' },
      { term: 'practice numbers', means: 'made-up actual figures used to rehearse a report, clearly labeled' },
      { term: 'audit note', means: 'a short record of what was checked, what was wrong and what was fixed' },
    ],
    homework: {
      deed: 'Test your workbook, add 3 practice months and get a reader’s notes',
      how: '1. Run two what-ifs on your sheet (vacancy and repairs) and list how NOI changes in a small table. 2. Create three practice months of actuals by a rule, labeled “Practice numbers”, with one planted surprise. 3. Write a four-part variance note for the surprise and a year forecast for that line. 4. Ask a friend, relative or teacher to read your one-page report and give you three answers to the three questions. 5. Make a fix list of what they said and what you changed, then save “v2 (checked)”.',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'pm302-16',
    title: 'Finish it: the packet, the résumé line and your story',
    minutes: 12,
    goals: [
      'Assemble a clean owner packet and export it to PDF',
      'Write a truthful résumé line and portfolio description',
      'Tell the project in about ninety seconds and name what to learn next',
    ],
    steps: [
      {
        say: 'Today you finish. A finished small thing beats an unfinished big one. By the end you will have a packet, a résumé line and a story you can tell.',
        board: {
          title: 'Finish and show',
          lines: [
            'The owner packet, as a PDF',
            'The résumé and portfolio lines',
            'The 90-second story',
            'What to learn next',
          ],
        },
      },
      {
        say: 'The packet is what you would send an owner. Four short pages, each doing one job.',
        board: {
          title: 'The owner packet',
          lines: [
            'Page 1: cover letter, with the headline, a risk and a decision',
            'Page 2: budget summary, EGI to NOI',
            'Page 3: month-3 statement with variance notes',
            'Page 4: reserve plan and the assumptions list',
            'Every page: “Sample, practice numbers”',
          ],
        },
      },
      { say: 'Export it to a PDF so it looks the same on every screen. In Google Sheets, set the print area, then choose File, Download, PDF. Check every page.' },
      { say: 'The cover letter is the part people read. Three short paragraphs: the headline number, the one risk, and the one decision you need from the owner.' },
      {
        solve: {
          title: 'The expense ratio',
          prompt: 'The fourplex’s total expenses are $23,480 and its EGI is $54,750. What is the expense ratio, as a percent to one decimal? Give the number only.',
          answer: 42.9,
          tolerance: 0.1,
          unit: 'percent',
          accept: ['42.9%'],
          hints: [
            'The expense ratio is expenses divided by EGI.',
            '23,480 ÷ 54,750 ≈ 0.4289. Multiply by 100.',
          ],
          solution: '23,480 ÷ 54,750 ≈ 0.4289, which is 42.9%. Put it on page 2 of your packet.',
          after: 'Good. A summary page gives the ratio and the NOI together.',
        },
      },
      {
        solve: {
          title: 'Expenses per unit',
          prompt: 'The same building has 4 units and $23,480 of expenses. What are the expenses per unit per year, in dollars?',
          answer: 5870,
          tolerance: 1,
          unit: 'dollars',
          accept: ['$5,870'],
          hints: [
            'Divide the total expenses by the number of units.',
            '23,480 ÷ 4.',
          ],
          solution: '23,480 ÷ 4 = $5,870 per unit per year. Owners and lenders compare this number across buildings.',
          after: 'Put this next to the expense ratio on your summary page.',
        },
      },
      {
        say: 'Now the résumé line. It has a pattern: an action verb, what you made, its size, and the tool. And it must be true.',
        board: {
          title: 'A résumé line',
          lines: [
            'Verb + what + size + tool',
            '“Built a budget and owner reports for a sample building”',
            'Say sample or practice',
            'Never imply real clients, real money or trust funds',
            'The interview must match the page',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé line is both honest and strong?',
          replies: ['Managed a 4-unit building and its trust accounts', 'Property management expert', 'Built a budget and owner reports for a sample 4-unit building in Sheets; modeled NOI', 'Did a project about buildings'],
          right: 2,
          why: 'It has a verb, a size, a tool and results, and it says sample. The first claims work you did not do. The others say nothing a reader can use.',
        },
      },
      { say: 'Where it goes: a Projects section of a résumé, a PDF link on a professional profile, or a one-page portfolio. Remove anything private.' },
      { say: 'In an interview, tell it in sixty to ninety seconds: the situation, what you did, the result and what you learned. Practice twice aloud, with a timer.' },
      {
        code: {
          title: 'Your résumé line',
          kind: 'write',
          prompt: 'Write one résumé bullet of 18 to 45 words about the project. Begin with an action verb, include a number, name the tool, and say that it is a sample or practice project.',
          starter: 'I did a project about buildings.',
          tests: [
            { name: '18 to 45 words', words: [18, 45] },
            { name: 'Starts with an action verb', uses: '^\\s*(Built|Created|Designed|Prepared|Developed|Modeled|Wrote)', flags: 'i' },
            { name: 'Includes a number', uses: '\\d' },
            { name: 'Names a tool', uses: 'Sheets|Excel|spreadsheet', flags: 'i' },
            { name: 'Says it is a sample or practice project', uses: 'sample|practice', flags: 'i' },
          ],
          hints: [
            'Start with a verb such as Built, then say what you made and how big it was.',
            'Name the tool (Google Sheets or Excel) and the word sample, and include one figure such as the NOI or the number of units.',
          ],
          solution: 'Built a twelve-month operating budget, reserve plan and three monthly owner reports for a sample 4-unit rental building in Google Sheets, modeling NOI of $31,270 and a plan for five components.',
          review: 'Look for an action verb, size, a figure, the tool and honest labeling. Penalize anything that suggests real clients or real money.',
          after: 'That is one line that tells the truth and still earns a second look.',
        },
      },
      {
        check: {
          ask: 'An interviewer asks, “Did you manage that building?” What is the best answer?',
          replies: ['Yes, I managed it for a year', 'It is confidential', 'Sort of', 'No. It is a sample I built from public listings to practice the money side of managing'],
          right: 3,
          why: 'Honesty with a good story beats a claim that falls apart in the next question. You did real work. Say what it was.',
        },
      },
      {
        say: 'And then what? The project is a start. Here is where to go next.',
        board: {
          title: 'What to learn next',
          lines: [
            'PM 301: fair housing and landlord-tenant law',
            'RE 301: what a building is worth',
            'Tutorials from AppFolio, Buildium or Yardi',
            'Check your state’s license rules before managing for pay',
            'Reuse your sheet as a template on a new building',
          ],
        },
      },
      { say: 'Send the packet to someone real: a teacher, a relative who owns property, or your draft reader. Feedback on a finished piece is worth ten on a draft.' },
      { say: 'Read the packet once as the owner would, on paper or a phone. If anything makes you squint or scroll sideways, fix it before anyone else sees it.' },
      { say: 'Keep your sheet as a template. Next time a new building takes a quarter of the work, and you will do it better. Back up the files in two places.' },
      {
        explain: {
          ask: 'In your own words, tell the project in under ninety seconds: what it is, what you did, what it shows and what you learned.',
          look: ['sample', 'budget', 'owner', 'practice', 'learned'],
          model: 'It is a sample four-unit building. I built a twelve-month budget, a reserve plan and three practice owner reports from public listings with labeled assumptions. It showed me how NOI moves, and I learned to check my own work and explain each variance.',
        },
      },
      { pause: 'Any last questions about the packet, the résumé line or what comes next?' },
      { say: 'That is Property Budgets and Owner Reporting. You can now explain a building’s money to the person who owns it. Take the final test when ready.' },
    ],
    recap: [
      'The owner packet is four pages: a cover letter, a budget summary, a month-3 statement, and the reserve plan with assumptions. Label it sample.',
      'A résumé line has a verb, what you made, its size and the tool, and says sample or practice. Never imply real clients or real money.',
      'Tell the project in sixty to ninety seconds: situation, what you did, result and what you learned. Answer honestly when asked if it was real.',
      'Next: fair housing and landlord-tenant law, what a building is worth, a real software system, and your state’s license rules.',
    ],
    words: [
      { term: 'owner packet', means: 'the set of pages sent to an owner: letter, summary, statement and plan' },
      { term: 'portfolio', means: 'a small collection of your own work you can show to others' },
      { term: 'expense ratio', means: 'expenses divided by effective gross income, shown as a percent' },
      { term: 'action verb', means: 'a strong word that starts a résumé line, such as built or prepared' },
    ],
    homework: {
      deed: 'Finish the packet as a PDF, write your résumé line and tell it aloud',
      how: '1. Assemble the four-page owner packet and label each page “Sample, practice numbers”. 2. Export it to PDF and check every page. 3. Write one résumé bullet in the pattern verb + what + size + tool, saying sample or practice. 4. Time yourself telling the project aloud in 60 to 90 seconds, twice. 5. Send the PDF to one real person for a last reaction, and keep a backup in a second place.',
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
  {
    ask: 'A resident’s $1,500 rent check posted on January 3 is returned unpaid on January 9. The lease sets a $35 returned-check fee. Ignoring any late fee, what does the resident owe after the reversal and the fee?',
    replies: ['$35', '$1,500', '$1,535', '$3,035'],
    right: 2,
    why: 'The returned check puts the full $1,500 back on the ledger, and the fee adds $35. The original payment line stays, and a new line reverses it.',
  },
  {
    ask: 'Rent is $1,200 for a 30-day month. A household moves in on the 21st. Counting the move-in day, what is the prorated first month’s rent?',
    replies: ['$360', '$400', '$440', '$1,200'],
    right: 1,
    why: 'The 21st through the 30th is 10 days. The daily rate is 1,200 ÷ 30 = $40, and 10 × 40 = $400. Nine days is the usual slip.',
  },
  {
    ask: 'Last year’s repairs were $30,000, including a one-time $6,000 flood repair. Vendor rates are up 5%. What is a sound repairs budget for next year?',
    replies: ['$31,500', '$30,000', '$25,200', '$24,000'],
    right: 2,
    why: 'Take out the one-time repair to get $24,000, then add the known 5% increase: 24,000 × 1.05 = $25,200. Note what you removed and why.',
  },
  {
    ask: 'Utilities are budgeted at $4,000 a month. Actual spending through July, seven months, is $29,000. Forecasting as YTD actual plus the budget for the remaining months, where does the year end?',
    replies: ['$48,000', '$49,000', '$51,000', '$58,000'],
    right: 1,
    why: 'Five months remain at $4,000 each, which is $20,000. Add the $29,000 already spent for $49,000, which is $1,000 over the $48,000 budget.',
  },
  {
    ask: 'A fence costs $10,000 to replace today and will be replaced in 2 years. Assume 5% inflation a year, nothing saved and no interest. What yearly set-aside funds it? (1.05 squared is 1.1025.)',
    replies: ['$5,513', '$5,000', '$5,250', '$11,025'],
    right: 0,
    why: 'The future cost is 10,000 × 1.1025 = $11,025. Spread over 2 years with nothing saved, that is about $5,513 a year. Ignoring inflation leaves the reserve short.',
  },
  {
    ask: 'A bank statement shows $20,000. There is a $1,500 deposit in transit and $700 of outstanding checks. What is the adjusted bank balance?',
    replies: ['$17,800', '$19,200', '$22,200', '$20,800'],
    right: 3,
    why: 'Add the deposit in transit and subtract the outstanding checks: 20,000 + 1,500 − 700 = $20,800. That must equal the book balance.',
  },
  {
    ask: 'An owner emails asking why collections are slow this month. What do you do first?',
    replies: ['Reply from memory today', 'Pull the aging report and rent roll, read them, then reply with the number, the cause and a plan', 'Wait for the monthly report', 'Tell her not to worry'],
    right: 1,
    why: 'Never answer from memory. The reports show how old the debt is and who owes it, and the owner needs a number, a cause, what you are doing and when you will report next.',
  },
  {
    ask: 'Three bids for the same job: A is $50,000 and includes disposal. B is $44,000 with disposal extra, about $7,500. C is $47,000 and includes everything. What is the lowest comparable total?',
    replies: ['$44,000', '$51,500', '$47,000', '$50,000'],
    right: 2,
    why: 'B with disposal is $51,500. Compared fairly, C at $47,000 is lowest. Always write one scope for all bidders and compare what each includes.',
  },
  {
    ask: 'A roofing vendor offers you a free weekend trip if the owner’s next roof job goes to him. What do you do?',
    replies: ['Accept if his bid is good', 'Accept, and give the owner half', 'Decline without telling anyone', 'Decline, and tell the owner about the offer'],
    right: 3,
    why: 'A gift for steering business is a kickback. Decline it and tell the owner, who should know a vendor tried it. Hiding it, or accepting, betrays the person you work for.',
  },
  {
    ask: 'You built a budget and three monthly reports for a sample four-unit building from public listings, using made-up actuals. Which résumé line describes it honestly?',
    replies: ['Built a budget and owner reports for a sample 4-unit building; actuals were practice figures', 'Managed a 4-unit building’s owner reporting', 'Handled $300,000 in rent for owners', 'Expert in trust accounting'],
    right: 0,
    why: 'The honest line says sample and practice. The others claim real clients, money or expertise you do not have, and the next interview question would expose them.',
  },
];
