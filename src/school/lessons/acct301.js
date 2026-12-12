// ACCT 301 — Taxation. Professor Imelda Strzelecki, the Balance Room, in the Counting House.
// Sixteen lessons in four units and the final test; the shape is written at the top of ./index.js.
// The brackets and the standard deduction used for practice are SIMPLIFIED numbers made up for
// the lessons (the real figures change every year, and the lessons say so); the rates of the
// business entities and the rules named are the real federal ones.

export const LESSONS = [
  // ───────────────────────── 1 ─────────────────────────
  {
    id: 'acct301-1',
    title: 'How the federal income tax is built',
    minutes: 13,
    goals: [
      'Follow the steps from gross income to tax owed or refund',
      'Compute tax from progressive brackets, slice by slice',
      'Tell a marginal rate from an effective rate',
    ],
    steps: [
      {
        say: 'Welcome to Taxation. For most people, income tax is one of the biggest bills of the year. Good news: it is a formula, and you can follow it.',
        board: {
          title: 'ACCT 301 · Taxation',
          lines: [
            'The federal income tax is a formula, not a mystery',
            'Same steps for everyone; only the inputs differ',
            'Today: the steps, the brackets, two kinds of rate',
          ],
        },
      },
      {
        say: 'Here is the whole thing in one picture. It is the shape of Form 1040, the return most Americans file every spring.',
        board: {
          title: 'The 1040 in one picture',
          lines: [
            'Gross income',
            '− adjustments           = Adjusted gross income (AGI)',
            '− standard or itemized deduction = TAXABLE INCOME',
            'Tax from the rate table, then − credits',
            '− payments already made = refund, or balance due',
          ],
        },
      },
      { say: 'Gross income is everything you receive from any source, unless the law says it does not count. Wages, interest, business profit, gains on investments.' },
      { say: 'Adjustments are a short list of subtractions made first. What is left is AGI, adjusted gross income. Many limits on the form are tied to it.' },
      { say: 'Next, a deduction: the standard one or itemized, whichever is larger. What remains is taxable income, the number the rates are applied to.' },
      {
        say: 'Now the key idea: the tax is progressive. Higher slices of income are taxed at higher rates. A rate applies to a slice, never to your whole income.',
        board: {
          title: 'Practice brackets (single filer)',
          lines: [
            '10% on taxable income from $0 to $10,000',
            '12% on the slice from $10,000 to $40,000',
            '22% on everything above $40,000',
            'Made-up for practice. Real table: 7 rates, 10% to 37%.',
            'The IRS publishes the real numbers each year.',
          ],
        },
      },
      {
        say: 'Taxable income of $50,000. The first $10,000 at 10%. The next $30,000 at 12%. The last $10,000 at 22%. Add the three slices.',
        board: {
          title: 'Taxable income $50,000',
          lines: [
            '10,000 × 10% = $1,000',
            '30,000 × 12% = $3,600',
            '10,000 × 22% = $2,200',
            'Total tax = $6,800',
          ],
        },
      },
      {
        check: {
          ask: 'Sam’s taxable income rises from $39,000 to $41,000, crossing into the 22% bracket. What is taxed at 22%?',
          replies: ['Only the $1,000 above $40,000', 'All $41,000', 'The whole $2,000 raise', 'Nothing until $50,000'],
          right: 0,
          why: 'Only the slice above $40,000 is taxed at 22%. Everything below keeps its old rate, so a raise never leaves you with less take-home than before.',
        },
      },
      {
        say: 'Two rates, two questions. The marginal rate is the rate on your next dollar. The effective rate is total tax divided by taxable income.',
        board: {
          title: 'Marginal vs effective',
          lines: [
            'Marginal = rate on the top slice (here 22%)',
            'Effective = tax ÷ taxable income',
            '6,800 ÷ 50,000 = 13.6%',
            'Marginal drives the decision to earn or deduct one more dollar',
          ],
        },
      },
      {
        check: {
          ask: 'A taxpayer owes $9,000 on taxable income of $60,000, and the top slice is taxed at 22%. What is the effective rate?',
          replies: ['22%', '9%', '15%', '12%'],
          right: 2,
          why: 'Effective rate = 9,000 ÷ 60,000 = 15%. The 22% is only the marginal rate, on the top slice. In a progressive system the effective rate is lower than the top marginal rate.',
        },
      },
      {
        say: 'Credits come after the tax is figured. A credit subtracts from the tax itself. Then you compare the result with what you already paid during the year.',
      },
      {
        say: 'Most people pay during the year through withholding from each paycheck, set by the W-4 form. Self-employed people send estimated payments instead.',
        board: {
          title: 'The settle-up',
          lines: [
            'Tax owed − credits = total tax',
            'Total tax − withholding and estimates = result',
            'Paid more than owed: refund',
            'Paid less than owed: balance due',
            'Deadline: April 15 (next business day if a weekend)',
          ],
        },
      },
      { say: 'A refund is not a gift. It is your own money, lent to the government all year at no interest. A big refund usually means too much was withheld.' },
      { say: 'Filing status matters too: single, married jointly or separately, head of household. It changes the brackets and the standard deduction.' },
      { say: 'An extension gives you until October to FILE the return. It does not give you until October to PAY. Tax owed is still due in April.' },
      {
        lab: {
          title: 'Building Dana’s return, line by line',
          at: 1,
          intro: 'Come over to the great ledgers. Tomas has Dana’s year laid out: pay stubs, a bank notice and a loan statement. Let’s build her return.',
          steps: [
            { do: 'Add up what Dana earned', see: 'Wages $48,000 and bank interest $200. Tomas writes the total in the ledger: gross income $48,200.' },
            {
              do: 'Subtract the student loan interest adjustment',
              ask: 'Dana paid $600 of student loan interest, an adjustment. What is her AGI?',
              replies: ['$48,800', '$48,200', '$47,600'],
              right: 2,
              why: 'An adjustment comes off gross income: 48,200 − 600 = $47,600. Adding it would be a sign mistake.',
            },
            {
              do: 'Take the standard deduction',
              ask: 'Practice standard deduction: $15,000. What is her taxable income?',
              replies: ['$33,200', '$32,600', '$47,600'],
              right: 1,
              why: 'The deduction comes off AGI, not gross income: 47,600 − 15,000 = $32,600. Starting from gross income would give 33,200, the usual slip.',
            },
            { do: 'Read the tax off the brackets', see: 'First $10,000 at 10% is $1,000. The other $22,600 at 12% is $2,712. Total tax: $3,712. Dana has no credits.' },
            {
              do: 'Compare with what her job withheld',
              ask: 'Her employer withheld $4,300 over the year. What happens?',
              replies: ['She owes $588', 'She owes $3,712', 'She gets a $588 refund'],
              right: 2,
              why: 'She paid 4,300 against a tax of 3,712. The 588 difference comes back as a refund.',
            },
          ],
          record: 'In your own words: in what order do gross income, AGI, taxable income and tax come, and what happens at each step?',
          after: 'That is Form 1040, start to finish. Every return, simple or huge, runs on this same ladder.',
        },
      },
      {
        solve: {
          title: 'Tax on $62,000',
          prompt: 'Using the practice brackets (10% to $10,000, 12% from $10,000 to $40,000, 22% above $40,000), what is the tax on taxable income of $62,000?',
          answer: 9440,
          tolerance: 1,
          unit: 'dollars',
          accept: ['$9,440'],
          hints: [
            'Work slice by slice. The first slice is $10,000 at 10%.',
            'The second slice is $30,000 at 12% = $3,600. The top slice is $62,000 − $40,000.',
            'The top slice is $22,000 at 22% = $4,840. Add 1,000 + 3,600 + 4,840.',
          ],
          solution: '10,000 × 10% = 1,000. 30,000 × 12% = 3,600. (62,000 − 40,000) × 22% = 22,000 × 22% = 4,840. Total = 1,000 + 3,600 + 4,840 = $9,440.',
          after: 'The effective rate is 9,440 ÷ 62,000, about 15.2%, well under the 22% marginal rate.',
        },
      },
      { note: { prompt: 'In your own words: why can moving into a higher bracket never, by itself, cost you take-home pay?', example: 'Only the new slice is taxed at the higher rate…' } },
      { pause: 'Any questions about the steps, the brackets or the two kinds of rate?' },
    ],
    recap: [
      'Gross income, less adjustments, is AGI; less the deduction, it is taxable income.',
      'Brackets are progressive: each rate applies only to its own slice of income.',
      'Marginal rate is the rate on the next dollar; effective rate is total tax divided by taxable income.',
      'Credits come off the tax; withholding is what you already paid, and the difference is a refund or a balance due.',
    ],
    words: [
      { term: 'gross income', means: 'everything received from any source, unless the law excludes it' },
      { term: 'AGI', means: 'adjusted gross income: gross income less the adjustments' },
      { term: 'taxable income', means: 'AGI less the deduction; the amount the rates are applied to' },
      { term: 'marginal rate', means: 'the rate on your next dollar of taxable income' },
      { term: 'effective rate', means: 'total tax divided by taxable income' },
      { term: 'withholding', means: 'tax taken from each paycheck and sent to the IRS for you' },
      { term: 'filing status', means: 'single, married filing jointly, and so on; sets brackets and deduction' },
    ],
    homework: {
      deed: 'Read your latest pay stub and find gross pay and federal withholding',
      how: 'Get your last pay stub. Write down gross pay, federal income tax withheld and the Social Security and Medicare lines. Divide the federal withholding by gross pay to see what share is taken. Try the IRS Tax Withholding Estimator to see if it looks right.',
      link: 'https://www.irs.gov/individuals/tax-withholding-estimator',
    },
  },

  // ───────────────────────── 2 ─────────────────────────
  {
    id: 'acct301-2',
    title: 'Income, deductions and credits for individuals',
    minutes: 13,
    goals: [
      'Sort items into income, excluded, adjustment, deduction and credit',
      'Choose between the standard and itemized deduction',
      'Explain why a credit beats a deduction of the same size',
    ],
    steps: [
      {
        say: 'Last time you learned the lines of the formula. Today: what goes into each line, and three tools that lower your tax in different ways.',
        board: {
          title: 'Three ways to pay less',
          lines: [
            'Exclusion: the item is never counted as income',
            'Deduction: lowers the income the rates apply to',
            'Credit: lowers the tax itself, dollar for dollar',
          ],
        },
      },
      {
        say: 'Gross income is broad. Wages, tips, interest, dividends, business profit, rent, unemployment benefits and gambling winnings are all taxable.',
        board: {
          title: 'Usually taxable',
          lines: [
            'Wages, salary, tips, bonuses',
            'Interest and dividends',
            'Business and side-gig profit',
            'Rent, unemployment pay, gambling winnings',
            'Gains from selling investments',
          ],
        },
      },
      { say: 'Side-gig money counts even if no form arrives. A 1099 only reports income. It does not create it. Income is taxable whether or not a form is sent.' },
      {
        say: 'The law excludes some items. A gift you receive is not your income. Life insurance paid at a death is not. Neither is most of an inheritance.',
        board: {
          title: 'Usually NOT income',
          lines: [
            'Gifts and inheritances you receive',
            'Life insurance paid because of a death',
            'Interest on most state and local bonds (for federal tax)',
            'Rules have limits: check the IRS if unsure',
          ],
        },
      },
      {
        check: {
          ask: 'Maya’s aunt gives her $2,000 for graduation, and Maya earns $300 doing yard work for neighbors with no form. What is taxable income from these?',
          replies: ['$2,300', '$2,000', '$300', '$0'],
          right: 2,
          why: 'The gift is excluded from the person who receives it. The $300 is income even without a form. Taxable: $300.',
        },
      },
      {
        say: 'Investments. Buy a stock for $1,000, sell it for $1,600, and you have a $600 gain. Nothing is taxed until you sell.',
        board: {
          title: 'Capital gains',
          lines: [
            'Gain = sale price − basis (what you paid)',
            'Held MORE than a year: long-term, lower rates (0/15/20%)',
            'Held a year or less: short-term, taxed like wages',
            'No sale, no tax on the rise in value',
          ],
        },
      },
      { say: 'That is why holding period matters. A sale at 11 months is taxed like wages. Waiting past a year can cut the rate. Check the date, not just the price.' },
      { say: 'Now adjustments. They come off gross income even with the standard deduction. Examples: IRA or HSA contributions, some student loan interest.' },
      { say: 'Many adjustments have limits and phase-outs, so check the year’s rules. A self-employed person also adjusts for half of their self-employment tax.' },
      {
        say: 'Next, the choice. Itemize only if your itemized total beats the standard deduction. Most households end up taking the standard one.',
        board: {
          title: 'Standard or itemize?',
          lines: [
            'Itemized: mortgage interest, state and local taxes (capped),',
            'charity, large medical costs above 7.5% of AGI',
            'Add them up and compare with the standard deduction',
            'Take whichever is LARGER; practice standard: $15,000',
          ],
        },
      },
      {
        check: {
          ask: 'Practice standard deduction is $15,000. Lee has mortgage interest $9,000, state taxes $6,000 and charity $1,500. What is best?',
          replies: ['Standard: $15,000', 'Itemize: $16,500', 'Both: $31,500', 'Itemize: $9,000 only'],
          right: 1,
          why: 'Itemized total is 9,000 + 6,000 + 1,500 = $16,500, which beats $15,000 by $1,500. You take one or the other, never both.',
        },
      },
      {
        say: 'Credits are the strongest tool. A deduction of $1,000 for someone at a 22% marginal rate saves $220. A credit of $1,000 saves $1,000.',
        board: {
          title: 'Deduction vs credit, $1,000 each',
          lines: [
            'Deduction × 22% marginal rate = $220 saved',
            'Credit = $1,000 saved',
            'A credit is worth the same to everyone',
            'A deduction is worth more at higher rates',
          ],
        },
      },
      { say: 'Some credits are nonrefundable: they cut your tax to zero at most. Refundable ones can pay you the leftover, as a refund bigger than the tax you owed.' },
      { say: 'Real ones you may meet: the child tax credit, the earned income credit for lower earnings, and education credits like the American Opportunity credit.' },
      { say: 'Credits usually shrink as income rises, called a phase-out, and each has rules. Never assume you qualify. Read the IRS page for the year.' },
      {
        lab: {
          title: 'Sorting a pile of tax papers',
          at: 0,
          intro: 'Come to the demonstration table. Tomas has a pile of papers from a student’s year. We will decide where each one goes on the return.',
          steps: [
            {
              do: 'Pick up a birthday check from a grandmother',
              ask: 'A $300 check as a gift. Where does it go?',
              replies: ['Gross income', 'Not income: a gift received', 'A credit'],
              right: 1,
              why: 'A gift is excluded from the person who receives it, so it never reaches gross income.',
            },
            { do: 'Pick up the bank’s interest notice', see: 'Form 1099-INT says $120. Interest is taxable, so it goes straight into gross income, even though the bank only sent a small form.' },
            {
              do: 'Pick up a college tuition statement',
              ask: 'It shows $2,500 paid in a first-year student’s tuition. How might it help?',
              replies: ['As gross income', 'Possible education credit, if eligible', 'It cannot help at all'],
              right: 1,
              why: 'Tuition can qualify for an education credit, like the American Opportunity credit, if the student and parent meet the rules. Check eligibility before claiming.',
            },
            {
              do: 'Pick up a mortgage interest statement',
              ask: 'It shows $8,000 of interest. When does it lower the tax?',
              replies: ['Only if itemizing beats the standard deduction', 'Always, even when taking the standard', 'Never; interest is not deductible'],
              right: 0,
              why: 'Mortgage interest is an itemized deduction. It helps only when total itemized deductions exceed the standard deduction.',
            },
          ],
          record: 'Which paper in your own life belongs in each pile: income, excluded, adjustment, deduction, credit?',
          after: 'Five piles, five jobs. Sorting correctly is half of preparing any return.',
        },
      },
      {
        solve: {
          title: 'From wages to taxable income',
          prompt: 'Jo’s W-2 shows wages of $60,000. She earned $400 of bank interest and paid $600 of student loan interest (an adjustment). Practice standard deduction: $15,000. What is her taxable income?',
          answer: 44800,
          tolerance: 1,
          unit: 'dollars',
          accept: ['$44,800'],
          hints: [
            'Gross income first: add the wages and the interest.',
            'Gross income is $60,400. The adjustment comes off next to give AGI.',
            'AGI is $59,800. Subtract the $15,000 standard deduction.',
          ],
          solution: 'Gross income = 60,000 + 400 = 60,400. AGI = 60,400 − 600 = 59,800. Taxable income = 59,800 − 15,000 = $44,800.',
        },
      },
      {
        solve: {
          title: 'Credit versus deduction',
          prompt: 'Pat is at a 22% marginal rate. How much MORE tax does a $2,000 credit save than a $2,000 deduction?',
          answer: 1560,
          tolerance: 1,
          unit: 'dollars',
          accept: ['$1,560'],
          hints: [
            'The credit saves its full $2,000.',
            'The deduction saves 22% of $2,000.',
            'Deduction saves $440. Subtract it from $2,000.',
          ],
          solution: 'Credit saves $2,000. Deduction saves 22% × 2,000 = $440. Difference: 2,000 − 440 = $1,560.',
          after: 'That gap is why a credit is called the stronger tool.',
        },
      },
      { note: { prompt: 'In your own words: explain the difference between a deduction and a credit to a friend, with a dollar example.', example: 'A $1,000 deduction saves…' } },
      { pause: 'Questions about what counts as income, or choosing between the standard and itemized deduction?' },
    ],
    recap: [
      'Income is taxable unless the law excludes it; gifts received are excluded, side-gig money is not.',
      'Adjustments lower AGI; then take the larger of the standard or itemized deduction.',
      'A credit cuts the tax dollar for dollar; a deduction is worth only your marginal rate times its size.',
      'Credits may be refundable or not, and many phase out as income rises, so read the rules for the year.',
    ],
    words: [
      { term: 'exclusion', means: 'an item the law says is not counted as income' },
      { term: 'adjustment', means: 'a subtraction from gross income that lowers AGI' },
      { term: 'itemized deduction', means: 'a list of eligible costs, used if larger than the standard deduction' },
      { term: 'credit', means: 'a dollar-for-dollar reduction of the tax itself' },
      { term: 'refundable credit', means: 'a credit that can pay you more than the tax you owed' },
      { term: 'basis', means: 'what you paid for an asset; the starting point for gain or loss' },
      { term: 'capital gain', means: 'profit from selling an asset for more than its basis' },
    ],
    homework: {
      deed: 'Sort one year of your own papers into income, adjustment, deduction, credit',
      how: 'Open last year’s tax papers or a pay stub, bank statements and a tuition bill. Make five labeled piles or a short list: income, excluded, adjustment, deduction, credit. If you have no return, use the IRS’s interactive tax assistant to ask whether one item counts.',
      link: 'https://www.irs.gov/help/ita',
    },
  },

  // ───────────────────────── 3 ─────────────────────────
  {
    id: 'acct301-3',
    title: 'Business entities and how each is taxed',
    minutes: 14,
    goals: [
      'Say how a sole proprietor, partnership, S corporation and C corporation are taxed',
      'Compute self-employment tax and corporate double taxation',
      'Explain why an LLC is a legal form, not a tax category',
    ],
    steps: [
      {
        say: 'Businesses pay tax too, and how depends on their legal form. One question sorts them all: who pays, the business or the owner?',
        board: {
          title: 'Who pays the tax?',
          lines: [
            'Pass-through: the income flows to the owners’ own returns',
            'Separate taxpayer: the business pays its own tax',
            'Today: sole proprietor, LLC, partnership, S corp, C corp',
          ],
        },
      },
      { say: 'A sole proprietor is one person running a business with no separate legal form. For tax, you and the business are one.' },
      {
        say: 'It goes on Schedule C of your 1040. You are taxed on the profit whether or not you take the cash out. And you owe self-employment tax on top.',
        board: {
          title: 'Self-employment (SE) tax',
          lines: [
            'Pays Social Security and Medicare, both halves',
            'Rate: 12.4% + 2.9% = 15.3%',
            'Applied to 92.35% of net earnings',
            'Half of the SE tax is deductible on your own return',
          ],
        },
      },
      {
        say: 'An employee pays half of this, 7.65%, and the employer pays the other half. A self-employed person pays both. It surprises new freelancers.',
        board: {
          title: 'Profit $100,000, sole proprietor',
          lines: [
            '100,000 × 92.35% = 92,350',
            '92,350 × 15.3% = $14,129.55 SE tax',
            'Plus regular income tax on the profit',
            '(Below the Social Security wage limit; check the year)',
          ],
        },
      },
      {
        check: {
          ask: 'A freelancer nets $40,000. Compared with what a $40,000 employee pays out of his own pay, how big is her Social Security and Medicare tax?',
          replies: ['The same', 'About double: both halves are paid', 'Zero: none applies to freelancers', 'Half as much'],
          right: 1,
          why: 'The employee pays 7.65% and the employer the other 7.65%. The freelancer pays both halves, 15.3%, on 92.35% of the profit. They can deduct half of it.',
        },
      },
      {
        say: 'Now the LLC, a limited liability company. It is a legal form: it can protect your personal assets from the business’s debts. It is not a tax category.',
        board: {
          title: 'LLC: taxed as what you pick',
          lines: [
            'One owner: taxed as a sole proprietor by default',
            'Two or more owners: taxed as a partnership by default',
            'May elect to be taxed as a corporation instead',
            'Liability shield is state law; tax is federal choice',
          ],
        },
      },
      { say: 'A partnership files Form 1065 to report its income, but pays no income tax itself. Each partner gets a Schedule K-1 and pays tax on their share.' },
      {
        check: {
          ask: 'Ana owns half of a partnership that earned $60,000 and kept all of it in the bank. What does Ana report?',
          replies: ['Nothing until the cash is paid out', '$30,000, her share', '$60,000', '$0, since the partnership pays the tax'],
          right: 1,
          why: 'Partners are taxed on their share of the profit as it is earned, not when cash is distributed. Ana reports $30,000 from her K-1.',
        },
      },
      { say: 'A partner is taxed on their share of profit even if the partnership kept the cash. Owners sometimes call that phantom income.' },
      {
        say: 'A C corporation is a separate taxpayer. The federal rate is a flat 21%. The profit left over belongs to the company until it pays a dividend.',
        board: {
          title: 'C corporation, profit $100,000',
          lines: [
            'Corporate tax: 21% × 100,000 = $21,000',
            'Left after tax: $79,000',
            'Paid out as a dividend, the owner is taxed AGAIN',
            'At an assumed 15% dividend rate: $11,850',
            'Total: $32,850, or 32.85% of the profit',
          ],
        },
      },
      { say: 'That is double taxation: once at the company, once on the dividend. It is the price of a form that can sell shares to many investors.' },
      { say: 'The S corporation fixes that. It is a tax election, on Form 2553, that lets a corporation pass its income to its owners like a partnership.' },
      { say: 'It has limits: a U.S. company, no more than 100 shareholders, one class of stock, and eligible owners such as individuals and certain trusts.' },
      {
        check: {
          ask: 'An S corporation earns $80,000 and pays no dividend. Who owes income tax on that $80,000?',
          replies: ['The corporation, at 21%', 'No one until a dividend is paid', 'The owners, on their own returns', 'The state only'],
          right: 2,
          why: 'An S corporation passes income through. Owners are taxed on their share via a K-1 whether or not cash is paid out.',
        },
      },
      {
        say: 'The S corp’s trick is payroll. An owner who works must be paid a reasonable salary. Payroll tax applies to the salary, but not to the leftover profit.',
        board: {
          title: 'Rough comparison, profit $100,000',
          lines: [
            'Sole proprietor: SE tax about $14,130',
            'S corp, $50,000 salary: payroll tax $7,650 (15.3%)',
            'The remaining profit is paid as distributions',
            'But: extra payroll and filing costs, and the salary must be fair',
          ],
        },
      },
      { say: 'Reasonable means what you would pay a stranger to do your job. A tiny salary and a huge distribution is a known audit target. Do not game it.' },
      { say: 'There is no single best form. It depends on profit, liability, investors and your state’s taxes. Before you choose one, sit down with a CPA.' },
      {
        lab: {
          title: 'The entity files in the vault',
          at: 2,
          intro: 'Come over to the vault door. Behind it are four folders, one per business. We will match each one to the form it files and who pays.',
          steps: [
            {
              do: 'Open folder one: a bike repair stand, one owner',
              ask: 'No LLC, no corporation. What goes with the owner’s return?',
              replies: ['Schedule C', 'Form 1120', 'Form 1065'],
              right: 0,
              why: 'A sole proprietor’s profit is reported on Schedule C of the owner’s Form 1040. Form 1120 is the C corporation’s return and 1065 is the partnership’s.',
            },
            {
              do: 'Open folder two: a food truck LLC with two owners',
              ask: 'It made no election. What do the owners receive?',
              replies: ['A dividend check taxed at 21%', 'A Schedule K-1 with their share', 'Nothing; the LLC pays all tax'],
              right: 1,
              why: 'A two-owner LLC is a partnership by default. It files Form 1065 and gives each owner a K-1; the owners pay the tax.',
            },
            {
              do: 'Open folder three: a large company with many shareholders',
              ask: 'It is a C corporation. Who is taxed?',
              replies: ['Only the shareholders', 'No one, until it is sold', 'The company at 21%, and shareholders again on dividends'],
              right: 2,
              why: 'A C corporation is a separate taxpayer at a flat 21%. Dividends it pays out are taxed again on the shareholder’s return.',
            },
            { do: 'Open folder four: an S election form', see: 'Form 2553 is clipped to the IRS’s letter of acceptance. The company will file Form 1120-S and send each owner a K-1. Beatrix notes the owner’s salary line: it must be reasonable.' },
          ],
          record: 'Which form would you pick for a small business of your own, and what would it cost you in tax and in paperwork?',
          after: 'Same profit, four ways to be taxed. Form follows what the owners need.',
        },
      },
      {
        solve: {
          title: 'Self-employment tax',
          prompt: 'A sole proprietor has net profit of $100,000, below the Social Security wage limit. Using 92.35% of earnings and a 15.3% rate, what is the SE tax? Round to the nearest dollar.',
          answer: 14130,
          tolerance: 1,
          unit: 'dollars',
          accept: ['$14,130', '14129.55', '$14,129.55'],
          hints: [
            'First find the part of profit that is taxed: 92.35% of $100,000.',
            'That is $92,350. Now apply the combined rate.',
            '92,350 × 0.153 = 14,129.55.',
          ],
          solution: 'Net earnings for SE tax = 100,000 × 0.9235 = 92,350. SE tax = 92,350 × 15.3% = $14,129.55, about $14,130.',
        },
      },
      {
        solve: {
          title: 'The double tax',
          prompt: 'A C corporation earns $100,000 and pays 21%, then pays all the rest as a dividend taxed at 15%. What is the total tax, corporate plus dividend?',
          answer: 32850,
          tolerance: 1,
          unit: 'dollars',
          accept: ['$32,850'],
          hints: [
            'Corporate tax first: 21% of $100,000.',
            'After $21,000 of tax, $79,000 is left to pay out.',
            'The dividend tax is 15% × 79,000. Add both taxes.',
          ],
          solution: 'Corporate tax = 21% × 100,000 = 21,000. Dividend = 79,000. Dividend tax = 15% × 79,000 = 11,850. Total = 21,000 + 11,850 = $32,850.',
          after: 'Nearly a third of the profit. That is the cost of the second layer.',
        },
      },
      { explain: { ask: 'In your own words: why is an LLC not a tax category, and how can an LLC owner end up taxed three different ways?', look: ['legal', 'default', 'sole proprietor', 'partnership', 'elect', 'S corporation'], model: 'An LLC is a state legal form that shields personal assets. For taxes it is taxed by default like a sole proprietor (one owner) or a partnership (more), and it may elect to be taxed as an S or C corporation.' } },
      { pause: 'Questions about the forms, SE tax or how the S corporation works?' },
    ],
    recap: [
      'A sole proprietor’s profit goes on Schedule C and bears 15.3% self-employment tax on 92.35% of it.',
      'An LLC is a legal form; by default it is taxed as a sole proprietor or a partnership, and may elect corporate treatment.',
      'A C corporation pays a flat 21%, and its dividends are taxed again; an S corporation passes income to its owners.',
      'An S corp owner must take a reasonable salary; do not shrink it just to cut payroll tax.',
    ],
    words: [
      { term: 'pass-through', means: 'a business whose income is taxed on its owners’ returns' },
      { term: 'self-employment tax', means: 'Social Security and Medicare tax paid by the self-employed, 15.3%' },
      { term: 'partnership', means: 'a business of two or more owners; files Form 1065 and gives K-1s' },
      { term: 'Schedule K-1', means: 'the form giving a partner or S corp owner their share of income' },
      { term: 'C corporation', means: 'a corporation taxed on its own at a flat 21%' },
      { term: 'S corporation', means: 'a corporation that elected to pass income through to owners' },
      { term: 'double taxation', means: 'tax on profit at the company, then on the dividend to the owner' },
      { term: 'reasonable salary', means: 'pay an S corp owner would earn for the work done' },
    ],
    homework: {
      deed: 'Look up how a small business you know is organized and how it is taxed',
      how: 'Pick a small business you know, such as a local shop or a freelancer you could ask. Find or ask: sole proprietor, LLC, S corp or other? Then list which form its owner files. The IRS page on business structures shows the forms each one uses.',
      link: 'https://www.irs.gov/businesses/small-businesses-self-employed/business-structures',
    },
  },

  // ───────────────────────── 4 ─────────────────────────
  {
    id: 'acct301-4',
    title: 'Tax planning and the ethics of avoidance',
    minutes: 13,
    goals: [
      'Tell avoidance from evasion and name the penalties for evasion',
      'Use basic legal planning: pre-tax savings, timing, holding periods and losses',
      'Apply the test of substance and good records',
    ],
    steps: [
      {
        say: 'Last lesson of the unit, and the one that keeps you out of trouble. Planning means arranging your real affairs, within the law, so the tax is lower.',
        board: {
          title: 'Three words, one line',
          lines: [
            'Avoidance: legal use of the rules to pay less',
            'Evasion: illegal: hiding or lying to pay less',
            'The line is truth, not cleverness',
          ],
        },
      },
      { say: 'Avoidance is not shady. Using a retirement account is avoidance. So is taking a credit you really qualify for. The law offers these on purpose.' },
      { say: 'Evasion is willful: hiding cash income, inventing deductions, keeping two sets of books, claiming a child who is not yours.' },
      {
        say: 'The price of evasion is steep. Even an honest, careless error can cost you. Here are the real consequences, in order of seriousness.',
        board: {
          title: 'What it costs',
          lines: [
            'Tax owed plus interest from the original due date',
            'Accuracy-related penalty: 20% of the underpayment',
            'Civil fraud penalty: 75% of the underpayment',
            'Criminal tax evasion is a federal felony',
            'No time limit on the IRS to examine a fraudulent return',
          ],
        },
      },
      { say: 'Normally the IRS has three years from filing to examine a return. Six if you left out over a quarter of your income. For fraud, no limit.' },
      {
        check: {
          ask: 'A freelancer is paid $3,000 in cash for a job and decides not to report it because no form was sent. What is this?',
          replies: ['Avoidance, since no form arrived', 'A gray area', 'Evasion: income is taxable with or without a form', 'Fine if it is under $5,000'],
          right: 2,
          why: 'Income is taxable whether or not a form is sent. Knowingly leaving it out is evasion, and there is no safe threshold.',
        },
      },
      {
        say: 'Now the legal tools. The biggest for most people is retirement saving. A traditional 401(k) or IRA contribution lowers taxable income now.',
        board: {
          title: 'Legal planning tools',
          lines: [
            'Retirement: traditional 401(k)/IRA now, taxed later',
            'Roth: no deduction now, tax-free qualified withdrawals',
            'HSA: deduction, growth and medical use tax-favored',
            'Hold investments over a year; harvest losses',
            'Claim credits you truly earn; limits change yearly',
          ],
        },
      },
      {
        say: 'A $5,000 traditional contribution at a 22% marginal rate cuts this year’s tax by $1,100. It is a deferral: withdrawals count as income later.',
        board: {
          title: '$5,000 pre-tax contribution',
          lines: [
            '5,000 × 22% = $1,100 less tax this year',
            'Withdrawals later are taxed as ordinary income',
            'Smart if your rate later is lower than now',
            'Roth flips it: pay now, nothing owed later',
          ],
        },
      },
      {
        say: 'Investments. A loss on a sale offsets gains. If losses beat gains, up to $3,000 a year can offset other income, and the rest carries forward.',
      },
      {
        check: {
          ask: 'A business owner at a 24% marginal rate makes a $2,000 pre-tax retirement contribution. About how much does this year’s tax fall?',
          replies: ['$2,000', '$480', '$24', '$1,520'],
          right: 1,
          why: 'The contribution lowers taxable income by $2,000, and 24% of that is $480. It is a deferral: the later withdrawals are taxed.',
        },
      },
      { say: 'The catch is the wash-sale rule. Buy the same security within 30 days before or after the sale and the loss is disallowed for now.' },
      { say: 'Timing is legal too. A cash-basis business that pays a real bill in December, not January, can deduct it a year sooner. The bill must be real.' },
      { say: 'Substance over form. A deal done only to cut taxes, with no business purpose, can be ignored. The test: would you do it with no tax benefit?' },
      { say: 'Records are your defense. Keep receipts, mileage logs and the papers behind every number. Keep returns and support at least three years.' },
      {
        say: 'A word to the future preparer. Signing a return says it is true to your knowledge. A client’s wish to pay less does not excuse a false one.',
        board: {
          title: 'Beatrix’s three questions',
          lines: [
            'Would this hold up if an agent read my whole file?',
            'Would I be at ease if it were in the paper?',
            'Could I explain the business reason in one sentence?',
            'If not: slow down. Ask a CPA.',
          ],
        },
      },
      {
        lab: {
          title: 'Avoidance or evasion? Four real cases',
          at: 0,
          intro: 'Come to the demonstration table. Beatrix has four case files. Decide each one: planning, or a problem?',
          steps: [
            {
              do: 'Read case one: a café owner',
              ask: 'The owner runs a family vacation through the business as a “conference trip.” What is it?',
              replies: ['Avoidance: smart planning', 'Evasion or fraud: a personal cost disguised as a business one'],
              right: 1,
              why: 'A deduction needs a real business purpose. Labeling a family vacation as business is a false deduction, and a common audit finding.',
            },
            {
              do: 'Read case two: a freelancer’s IRA',
              ask: 'A freelancer puts $4,000 into a traditional IRA before the deadline. What is it?',
              replies: ['Evasion', 'Legal planning, within the account’s limits'],
              right: 1,
              why: 'The law created the IRA to encourage saving. Using it within the limits is plain avoidance. Check the year’s contribution limit and any income phase-outs.',
            },
            {
              do: 'Read case three: a stock sold at a loss',
              ask: 'An investor sells a losing stock, then rebuys the same stock a week later to claim the loss. Allowed?',
              replies: ['Yes, the loss counts at once', 'No: the wash-sale rule disallows the loss for now'],
              right: 1,
              why: 'Buying the same security within 30 days of the sale triggers the wash-sale rule. The loss is postponed. Selling and buying something different is allowed.',
            },
            { do: 'Read case four: the missing records', see: 'An audited owner claims $9,000 of travel but has no log or receipts. Beatrix: “An honest expense you cannot prove can still be disallowed, and a 20% penalty may follow.”' },
          ],
          record: 'Which case was closest to being a real temptation for you, and what record or rule would keep you straight?',
          after: 'Plan boldly inside the rules and keep proof of everything. That is the whole craft.',
        },
      },
      {
        solve: {
          title: 'What a pre-tax contribution saves',
          prompt: 'Rey is at a 22% marginal rate and puts $5,000 into a traditional 401(k). How much does his tax fall this year?',
          answer: 1100,
          tolerance: 1,
          unit: 'dollars',
          accept: ['$1,100'],
          hints: [
            'The contribution lowers taxable income by its full amount.',
            'The saving is the contribution times the marginal rate.',
            '5,000 × 0.22.',
          ],
          solution: 'Taxable income falls by $5,000. At a 22% marginal rate the tax falls by 5,000 × 22% = $1,100. It is a deferral: withdrawals are taxed later.',
        },
      },
      {
        solve: {
          title: 'The cost of carelessness',
          prompt: 'A return understates tax by $4,000 and the accuracy-related penalty of 20% applies. What is the penalty alone, not counting the tax or interest?',
          answer: 800,
          tolerance: 1,
          unit: 'dollars',
          accept: ['$800'],
          hints: [
            'The penalty is a share of the underpayment.',
            'Take 20% of $4,000.',
            '0.20 × 4,000.',
          ],
          solution: 'Penalty = 20% × 4,000 = $800. You would also owe the $4,000 itself and interest, so the full cost is above $4,800.',
          after: 'A penalty that size usually costs more than the care that would have prevented it.',
        },
      },
      { note: { prompt: 'In your own words: where is the line between avoidance and evasion, and what test would you use to stay on the right side?', example: 'Avoidance uses the rules as they are written; evasion…' } },
      { pause: 'Questions about planning, the penalties or the ethics?' },
    ],
    recap: [
      'Avoidance is legal planning; evasion is willfully hiding or falsifying, and it carries penalties up to a felony.',
      'Retirement accounts, timing, holding periods and losses are standard legal tools; read the limits for the year.',
      'A deal needs real substance, and a deduction needs a record you can show.',
      'A preparer who signs a return vouches for it; a client’s wish is no excuse for a false number.',
    ],
    words: [
      { term: 'tax avoidance', means: 'using the rules as written to legally pay less' },
      { term: 'tax evasion', means: 'willfully hiding or lying to pay less; illegal' },
      { term: 'deferral', means: 'putting off tax to a later year, not removing it' },
      { term: 'wash-sale rule', means: 'a loss is disallowed if you rebuy the same security within 30 days' },
      { term: 'accuracy-related penalty', means: 'a 20% penalty on a substantial underpayment' },
      { term: 'substance over form', means: 'a deal needs a real purpose beyond cutting tax' },
    ],
    homework: {
      deed: 'Set up a place to keep tax records and list what you should save',
      how: 'Make one folder, paper or digital, called Taxes with this year’s date. Put in it your pay stubs, 1099 or W-2 forms when they arrive, and receipts for anything you may deduct. Write a short list of the records the IRS would want to see to back each deduction.',
      link: 'https://www.irs.gov/businesses/small-businesses-self-employed/how-long-should-i-keep-records',
    },
  },
  // ═════════════════════ UNIT 2 · PRACTICE ═════════════════════

  // ───────────────────────── 5 ─────────────────────────
  {
    id: 'acct301-5',
    title: 'Practice: a whole return, status and dependents',
    minutes: 13,
    goals: [
      'Pick the right filing status from the facts of a household',
      'Run a family’s return from W-2 to refund, with a child credit',
      'Catch the five slips people really make on a simple return',
    ],
    steps: [
      {
        say: 'Unit two: practice. You know the ladder from lesson one. Today you climb it with real households, harder ones, until it feels routine.',
        board: {
          title: 'ACCT 301 · Practice: A Whole Return',
          lines: [
            'Unit 2: the same skills, harder cases',
            'Today: filing status, dependents, a child credit',
            'Worked example, then one you do, then one alone',
          ],
        },
      },
      { say: 'The first choice on a return is filing status. It decides which brackets and which standard deduction apply.' },
      { say: 'So a wrong status throws off every line after it, however careful the arithmetic.' },
      {
        say: 'Status is set by your situation on the last day of the year. Married on December 31 means married for the whole year, for this purpose.',
        board: {
          title: 'Five filing statuses',
          lines: [
            'Single · Married filing jointly · Married filing separately',
            'Head of household: unmarried, pays over half the home’s cost,',
            '  and a qualifying person lives there over half the year',
            'Qualifying surviving spouse: up to two years after a death,',
            '  with a dependent child',
          ],
        },
      },
      { say: 'Head of household is the one people miss. It has wider brackets and a bigger standard deduction than single.' },
      { say: 'A single parent who keeps up a home for a child usually qualifies. Filing as single by habit costs real money.' },
      {
        check: {
          ask: 'Rosa is divorced, her two children live with her all year, and she pays all the costs of the home. What is her likely status?',
          replies: ['Single', 'Head of household', 'Married filing separately', 'Married filing jointly'],
          right: 1,
          why: 'She is unmarried, pays more than half the cost of the home, and qualifying children live with her. That is head of household, which beats single.',
        },
      },
      { say: 'Next, dependents. A qualifying child is usually your child, stepchild, sibling or their descendant.' },
      { say: 'The child must live with you over half the year, and be under 19, or under 24 and a full-time student, or any age if permanently disabled.' },
      {
        say: 'For the child tax credit, the child must be under 17 at year end and have a Social Security number. The real amount is set by law.',
        board: {
          title: 'Practice numbers, head of household',
          lines: [
            'Standard deduction: $22,500 (practice)',
            '10% to $15,000 · 12% from $15,000 to $55,000',
            '22% above $55,000',
            'Child tax credit: $2,000 a child (practice)',
            'Real figures change yearly: IRS publishes them',
          ],
        },
      },
      {
        say: 'Worked example. Rosa earns $55,000 in wages, with one child of 12. Taxable income: 55,000 less 22,500 is 32,500.',
        board: {
          title: 'Rosa, head of household',
          lines: [
            'Taxable income: 55,000 − 22,500 = 32,500',
            'Tax: 15,000 × 10% = 1,500; 17,500 × 12% = 2,100',
            'Tax before credits: $3,600',
            'Child tax credit: − 2,000 → $1,600',
            'Withheld $2,400 → refund $800',
          ],
        },
      },
      {
        check: {
          ask: 'Rosa’s son turns 17 in October. What happens to her child tax credit for that year?',
          replies: ['Nothing; he was 16 most of the year', 'She loses it for him; he is not under 17 at year end', 'It doubles', 'It becomes a deduction'],
          right: 1,
          why: 'The test is his age on December 31. At 17 he no longer qualifies for the child tax credit, though a smaller credit for other dependents may apply.',
        },
      },
      { say: 'Now the slips. Preparers see the same five again and again. Learn them once and you will catch them in your own work and in others’.' },
      {
        say: 'Run your eye down this list every time you finish a return. It takes one minute and catches most of what goes wrong.',
        board: {
          title: 'Five common slips',
          lines: [
            'Deduction taken from gross income, not AGI',
            'Top bracket applied to the whole income',
            'Both standard and itemized taken',
            'Interest or side income left off',
            'Wrong status, or a dependent claimed by two people',
          ],
        },
      },
      { say: 'A dependent claimed on two returns is caught by the IRS’s computers. The second return filed electronically is usually rejected.' },
      {
        lab: {
          title: 'The Ortiz return, checked line by line',
          at: 1,
          intro: 'Come to the great ledgers. Tomas has drafted the Ortiz return, and Beatrix suspects a slip. Let’s check it the way a reviewer would.',
          steps: [
            { do: 'Read the household facts', see: 'Lena Ortiz, unmarried, one daughter of 9 living with her all year. Wages $48,000, bank interest $300. Tomas filed her as single.' },
            {
              do: 'Check the filing status',
              ask: 'What should her status be?',
              replies: ['Single, as filed', 'Head of household', 'Married filing jointly'],
              right: 1,
              why: 'She is unmarried, keeps up the home, and her daughter lives with her. Head of household gives her a larger deduction and wider brackets.',
            },
            {
              do: 'Check the income line',
              ask: 'Tomas wrote gross income $48,000. Is that right?',
              replies: ['Yes', 'No: the $300 interest is missing; it is $48,300'],
              right: 1,
              why: 'Interest is taxable even when the form is small. Gross income is 48,000 + 300 = $48,300.',
            },
            { do: 'Recompute with the right status', see: 'Taxable: 48,300 − 22,500 = 25,800. Tax: 1,500 + 10,800 × 12% = 1,500 + 1,296 = $2,796. Less the $2,000 child credit: $796.' },
            {
              do: 'Compare with withholding',
              ask: 'Her job withheld $1,900. What is the result now?',
              replies: ['Refund of $1,104', 'Balance due of $796', 'Refund of $1,900'],
              right: 0,
              why: 'She paid 1,900 against a tax of 796. The difference, $1,104, comes back as a refund.',
            },
          ],
          record: 'Which of the five slips did the Ortiz draft have, and which one do you think you are most likely to make?',
          after: 'Two small slips, one big change in her refund. That is why every return gets a second pair of eyes.',
        },
      },
      {
        solve: {
          title: 'Kai’s return, on your own',
          prompt: 'Kai is single. Wages $38,000, bank interest $500. He has a qualifying high-deductible health plan and put $1,000 into an HSA on his own (an adjustment). His itemized costs total $5,000. Practice standard deduction $15,000; brackets 10% to $10,000, 12% from $10,000 to $40,000. He had $2,900 withheld. What is his refund?',
          answer: 400,
          unit: 'dollars',
          accept: ['$400'],
          hints: [
            'Gross income is 38,500. AGI comes after the HSA adjustment.',
            'AGI is 37,500. The standard deduction beats $5,000 itemized. Taxable income is 22,500.',
            'Tax is 1,000 + 12,500 × 12% = 2,500. Refund is 2,900 − 2,500.',
          ],
          solution: 'Gross 38,000 + 500 = 38,500. AGI 38,500 − 1,000 = 37,500. Standard 15,000 beats 5,000, so taxable is 22,500. Tax: 10,000 × 10% = 1,000, plus 12,500 × 12% = 1,500, total 2,500. Refund 2,900 − 2,500 = $400.',
          after: 'Five steps, no slips. That is a clean return.',
        },
      },
      { note: { prompt: 'In your own words: write a one-minute review checklist you would run on any return before it is signed.', example: '1. Is the status right for December 31?…' } },
      { pause: 'Questions on filing status, dependents or the child credit?' },
    ],
    recap: [
      'Filing status is set by the facts on December 31 and drives the brackets and deduction.',
      'Head of household needs an unmarried taxpayer, over half the home’s cost, and a qualifying person living there.',
      'The child tax credit needs a child under 17 at year end with a Social Security number.',
      'Check every return for the five common slips before it is signed.',
    ],
    words: [
      { term: 'head of household', means: 'an unmarried filer who keeps up a home for a qualifying person' },
      { term: 'qualifying child', means: 'a child who meets the relationship, residence, age and support tests' },
      { term: 'dependent', means: 'a person you may claim, who can bring credits and status' },
      { term: 'child tax credit', means: 'a credit for each qualifying child under 17 at year end' },
      { term: 'review', means: 'a second check of a return against the source papers before filing' },
    ],
    homework: {
      deed: 'Work out your own filing status and dependents with the IRS assistant',
      how: 'Open the IRS Interactive Tax Assistant and answer “What is my filing status?” for your own household. Then run “Whom may I claim as a dependent?” Write down the answers and one reason for each. If your situation is unusual, note the question you would bring to a VITA volunteer or a tax professional.',
      link: 'https://www.irs.gov/help/ita/what-is-my-filing-status',
    },
  },
  // ───────────────────────── 6 ─────────────────────────
  {
    id: 'acct301-6',
    title: 'Practice: gains, losses and basis',
    minutes: 13,
    goals: [
      'Find basis correctly, with costs and reinvested dividends',
      'Net short-term and long-term gains and losses',
      'Apply the $3,000 loss limit and carry the rest forward',
    ],
    steps: [
      {
        say: 'Today: investments. You met gains in lesson two. Now the harder cases, with several sales in one year, some up and some down.',
        board: {
          title: 'ACCT 301 · Practice: Gains and Losses',
          lines: [
            'Gain or loss = amount realized − basis',
            'Short-term: held one year or less',
            'Long-term: held MORE than one year',
            'Today: basis, netting, the loss limit',
          ],
        },
      },
      { say: 'Start with basis, because most errors live there. Basis is what you paid, plus the costs of buying, such as a commission.' },
      { say: 'Amount realized is the sale price less the costs of selling. Gain is the amount realized less the basis.' },
      { say: 'Here is the costly slip. Dividends you reinvest buy more shares, and you were taxed on them already. Each one adds to your basis.' },
      { say: 'Forget to add them and you pay tax on the same dollars twice: once as a dividend, again as a gain. Your broker usually tracks this, but check it.' },
      {
        say: 'Other kinds of basis to know. These come up in real families every year.',
        board: {
          title: 'Basis in special cases',
          lines: [
            'Inherited: value on the date of death (stepped up)',
            'Gift: usually the giver’s own basis carries over',
            'Reinvested dividends: added to basis',
            'Wash sale: the disallowed loss adds to the new shares’ basis',
          ],
        },
      },
      {
        say: 'The holding period starts the day after you buy. Sell on the one-year anniversary and it is still short-term. Wait one more day.',
      },
      {
        check: {
          ask: 'Jen bought shares on March 3 of one year and sold them on March 3 of the next. How is the gain treated?',
          replies: ['Long-term: she held a full year', 'Short-term: she held exactly one year, not more', 'It is not taxed', 'It depends on the price'],
          right: 1,
          why: 'Long-term needs MORE than one year, counted from the day after purchase. Selling on the anniversary is exactly one year, so the gain is short-term.',
        },
      },
      {
        say: 'Now netting, done in three moves. Short-term items net together. Long-term items net together. Then the two results net against each other.',
        board: {
          title: 'Netting, worked example',
          lines: [
            'Short: gain 2,000, loss 5,000 → net −3,000',
            'Long: gain 4,000, loss 1,000 → net +3,000',
            'Combined: −3,000 + 3,000 = 0',
            'Nothing taxed, nothing deducted this year',
          ],
        },
      },
      { say: 'If the combined result is a gain, the long-term part gets the lower rates of 0, 15 or 20 percent. Short-term gain is taxed like wages.' },
      {
        say: 'If the result is a loss, up to $3,000 a year comes off your other income. The rest carries forward, with no end date.',
        board: {
          title: 'A net loss',
          lines: [
            'Up to $3,000 a year against wages and other income',
            '($1,500 if married filing separately)',
            'The rest carries forward to later years',
            'Carryovers keep their short or long character',
          ],
        },
      },
      {
        check: {
          ask: 'Omar has a net capital loss of $10,000 this year and no gains. How much reduces his other income this year?',
          replies: ['$10,000', '$3,000', '$0', '$7,000'],
          right: 1,
          why: 'The yearly limit is $3,000. The other $7,000 carries forward to offset gains, or $3,000 a year of income, in later years.',
        },
      },
      { say: 'Sales are reported on Form 8949 and summed on Schedule D. Your broker sends a 1099-B with each sale, the dates and usually the basis.' },
      { say: 'Always check the 1099-B basis. For old shares or shares moved between brokers it may be blank or wrong, and a blank basis can be read as zero.' },
      { say: 'One more you will meet: selling your main home. Owned and lived in two of the last five years, up to $250,000 of gain is excluded.' },
      {
        solve: {
          title: 'Basis with reinvested dividends',
          prompt: 'Ty bought 100 shares for $2,000 plus a $10 commission. Over the years $300 of dividends were reinvested in more shares. He sells all of them for $3,500, paying a $10 commission. What is his gain?',
          answer: 1180,
          tolerance: 1,
          unit: 'dollars',
          accept: ['$1,180'],
          hints: [
            'Basis = purchase price + commission + reinvested dividends.',
            'Basis is 2,000 + 10 + 300 = 2,310. Amount realized is 3,500 − 10.',
            'Gain = 3,490 − 2,310.',
          ],
          solution: 'Basis = 2,000 + 10 + 300 = 2,310. Amount realized = 3,500 − 10 = 3,490. Gain = 3,490 − 2,310 = $1,180. Leaving out the dividends would overstate the gain by $300.',
        },
      },
      {
        solve: {
          title: 'The loss carried forward',
          prompt: 'This year Ana has a short-term gain of $1,000, a short-term loss of $6,000 and a long-term loss of $2,000. She is single. How much of her loss carries forward to next year?',
          answer: 4000,
          tolerance: 1,
          unit: 'dollars',
          accept: ['$4,000'],
          hints: [
            'Net the short-term items first: 1,000 − 6,000.',
            'Net short-term is −5,000; net long-term is −2,000; combined −7,000.',
            'She may deduct $3,000 this year. The rest carries forward.',
          ],
          solution: 'Short-term: 1,000 − 6,000 = −5,000. Long-term: −2,000. Combined: −7,000. Deduct 3,000 this year; 7,000 − 3,000 = $4,000 carries forward.',
          after: 'Write the carryover down. Next year’s return needs it, and software only knows it if you tell it.',
        },
      },
      { explain: { ask: 'In your own words: why do reinvested dividends raise your basis, and what goes wrong if you forget them?', look: ['basis', 'already taxed', 'dividend', 'gain', 'twice'], model: 'A reinvested dividend was taxed as income the year it was paid and then bought more shares, so it is part of what you paid. If you leave it out of basis, your gain looks larger and you pay tax on the same money twice.' } },
      { pause: 'Questions on basis, holding periods or netting?' },
    ],
    recap: [
      'Basis is cost plus buying costs, plus reinvested dividends; check the broker’s 1099-B figure.',
      'Long-term means held more than one year, counted from the day after you buy.',
      'Net short with short, long with long, then the two together.',
      'A net loss offsets up to $3,000 of other income a year; the rest carries forward.',
    ],
    words: [
      { term: 'amount realized', means: 'the sale price less the costs of selling' },
      { term: 'holding period', means: 'how long you owned an asset, from the day after purchase' },
      { term: 'netting', means: 'combining gains and losses by type to find the net result' },
      { term: 'capital loss carryover', means: 'loss above the yearly limit, used in later years' },
      { term: 'Form 1099-B', means: 'the broker’s report of each sale, with dates and often basis' },
      { term: 'stepped-up basis', means: 'an inherited asset’s basis reset to its value at death' },
    ],
    homework: {
      deed: 'Net a set of practice trades in a spreadsheet, with basis and holding periods',
      how: 'Make a spreadsheet with columns: asset, date bought, date sold, cost, costs of buying and selling, reinvested dividends, sale price. Enter six made-up trades, some short and some long, some gains and some losses. Add columns for basis, gain or loss, and short or long. Net them and find any $3,000 deduction and carryover. Use paper trades only, never real money.',
      link: 'https://www.irs.gov/taxtopics/tc409',
    },
  },

  // ───────────────────────── 7 ─────────────────────────
  {
    id: 'acct301-7',
    title: 'Practice: a side business on Schedule C',
    minutes: 14,
    goals: [
      'Sort expenses into deductible business costs and personal ones',
      'Use the standard mileage rate and the simplified home office method',
      'Carry Schedule C profit to self-employment tax',
    ],
    steps: [
      {
        say: 'Today: the side business. Millions of people freelance, tutor, drive or sell online. Their profit goes on Schedule C, and so do their expenses.',
        board: {
          title: 'ACCT 301 · Practice: Schedule C',
          lines: [
            'Gross receipts − business expenses = net profit',
            'Net profit → income tax AND self-employment tax',
            'Every dollar of real expense saves both',
            'Today: what counts, mileage, home office',
          ],
        },
      },
      { say: 'The test for an expense: it must be ordinary and necessary for your business.' },
      { say: 'Ordinary means common and accepted in your trade. Necessary means helpful and appropriate. It does not have to be indispensable.' },
      { say: 'Personal costs never count, even if you think about work while paying them. Groceries, your gym, your own clothes for daily wear: personal.' },
      { say: 'Mixed use is split. If your phone is used 40% for business, 40% of the bill is a business cost. Keep a note of how you worked out the share.' },
      {
        say: 'Driving is the big one for many. The IRS sets a standard mileage rate each year. For practice we will use 70 cents a mile.',
        board: {
          title: 'Business miles',
          lines: [
            'Standard rate × business miles (practice: $0.70)',
            'Home to a client or between job sites: counts',
            'Home to your regular workplace: commuting, never counts',
            'Keep a log: date, where, why, miles',
          ],
        },
      },
      {
        check: {
          ask: 'A tutor drives 10 miles from home to a student’s house, then 10 miles home. At the practice rate, what is the deduction for the trip?',
          replies: ['$7', '$14', '$0: driving never counts', '$20'],
          right: 1,
          why: 'Driving from home to a client and back is business travel when home is the main place of business. 20 miles × $0.70 = $14. Commuting to a regular job would not count.',
        },
      },
      {
        say: 'The home office. Part of your home used regularly and only for the business may be deducted. A kitchen table you eat at does not qualify.',
        board: {
          title: 'Home office, simplified method',
          lines: [
            '$5 per square foot of the office',
            'Up to 300 square feet: at most $1,500',
            'Regular AND exclusive business use',
            'The regular method uses real costs; more records',
          ],
        },
      },
      { say: 'Business meals with a client are generally 50% deductible, with a record of who and why. Lunch alone on a work day is personal.' },
      { say: 'Equipment: a laptop or a tool used for the business. Small items can usually be deducted in the first year. Big assets may be depreciated instead.' },
      { say: 'Keep every receipt. A cost you cannot prove can be disallowed in an audit, however real it was.' },
      {
        say: 'Worked example. Maya designs logos. She had $42,000 of receipts. Watch each cost go in.',
        board: {
          title: 'Maya’s Schedule C',
          lines: [
            'Receipts $42,000 · software $1,200 · laptop $1,500',
            'Miles 2,000 × 0.70 = $1,400 · office 150 sq ft × $5 = $750',
            'Client lunches $400 × 50% = $200',
            'Expenses $5,050 → net profit $36,950',
            'SE tax: 36,950 × 92.35% × 15.3% = $5,220.87',
          ],
        },
      },
      { say: 'Half of her SE tax, about $2,610, comes off her income as an adjustment.' },
      { say: 'Many owners also get a deduction of up to 20% of qualified business income. It has limits, so check the year’s rules.' },
      {
        check: {
          ask: 'Maya also paid for a weekend spa trip “to recharge for clients.” Is it a business expense?',
          replies: ['Yes: rest helps the business', 'No: it is personal, not ordinary and necessary', 'Half of it', 'Only if she paid by business card'],
          right: 1,
          why: 'Rest is a personal cost however helpful. Paying with the business card changes nothing; the nature of the cost decides.',
        },
      },
      {
        lab: {
          title: 'Sorting Maya’s shoebox of receipts',
          at: 1,
          intro: 'Come to the great ledgers. Maya dropped off a shoebox. Tomas has six receipts laid out. Decide each one as her preparer would.',
          steps: [
            {
              do: 'Pick up the design software bill',
              ask: 'A $100 a month design program used only for clients. Deductible?',
              replies: ['Yes, in full', 'No, software is personal', 'Only half'],
              right: 0,
              why: 'Software used only for the business is ordinary and necessary. It goes on Schedule C in full.',
            },
            {
              do: 'Pick up the phone bill',
              ask: 'A $60 monthly phone bill, used 40% for business by her own log. What counts each month?',
              replies: ['$60', '$24', '$0'],
              right: 1,
              why: 'Mixed use is split by business share: 40% × 60 = $24 a month.',
            },
            { do: 'Read the mileage log', see: 'Dated trips to clients, the print shop and a conference. One line says “groceries.” Beatrix strikes it out: personal errands do not count, even on a work day.' },
            {
              do: 'Pick up a streaming service bill',
              ask: 'She says she watches films “for design ideas.” Deductible?',
              replies: ['Yes', 'No: personal entertainment'],
              right: 1,
              why: 'A general streaming service is personal. A stretched claim like this is a classic audit finding.',
            },
          ],
          record: 'Write the rule you would use to decide a mixed or doubtful expense, and the record you would keep to prove it.',
          after: 'Claim every real cost, prove each one, and leave the stretches alone. That is the whole of Schedule C.',
        },
      },
      {
        solve: {
          title: 'A tutor’s net profit',
          prompt: 'Dev tutors and earned $18,000. He drove 3,000 business miles (practice rate $0.70), bought $300 of supplies, uses a 200 sq ft room only for tutoring (simplified method, $5 a sq ft), and his $600 phone bill is 50% business. What is his net profit?',
          answer: 14300,
          tolerance: 1,
          unit: 'dollars',
          accept: ['$14,300'],
          hints: [
            'Miles: 3,000 × 0.70. Office: 200 × 5. Phone: half of 600.',
            'Expenses: 2,100 + 300 + 1,000 + 300.',
            'Expenses total 3,700. Net profit = 18,000 − 3,700.',
          ],
          solution: 'Miles 3,000 × 0.70 = 2,100. Supplies 300. Office 200 × 5 = 1,000. Phone 50% × 600 = 300. Total 3,700. Net profit 18,000 − 3,700 = $14,300.',
        },
      },
      {
        solve: {
          title: 'Dev’s self-employment tax',
          prompt: 'Dev’s net profit is $14,300. Using 92.35% of profit and a 15.3% rate, what is his SE tax? Round to the cent or the dollar.',
          answer: 2020.53,
          tolerance: 1,
          unit: 'dollars',
          accept: ['$2,020.53', '2021', '$2,021'],
          hints: [
            'First 92.35% of 14,300.',
            'That is 13,206.05. Now times 15.3%.',
            '13,206.05 × 0.153.',
          ],
          solution: '14,300 × 0.9235 = 13,206.05. 13,206.05 × 0.153 = $2,020.53. Half of it, about $1,010, is an adjustment on his return.',
          after: 'Every dollar of real expense he logged cut both his income tax and this SE tax.',
        },
      },
      { note: { prompt: 'In your own words: list the records a side business should keep for miles, a home office and meals.', example: 'Mileage log with date, place, purpose…' } },
      { pause: 'Questions on expenses, mileage or the home office?' },
    ],
    recap: [
      'A business expense must be ordinary and necessary; personal costs never count, and mixed use is split.',
      'Business miles use the IRS rate for the year; commuting to a regular workplace never counts.',
      'The simplified home office is $5 a square foot up to 300, for space used regularly and only for business.',
      'Net profit bears income tax and SE tax; half the SE tax is an adjustment.',
    ],
    words: [
      { term: 'Schedule C', means: 'the form for a sole proprietor’s receipts, expenses and profit' },
      { term: 'ordinary and necessary', means: 'common in the trade and helpful to the business; the test for an expense' },
      { term: 'standard mileage rate', means: 'the IRS amount per business mile, set each year' },
      { term: 'commuting', means: 'travel between home and a regular workplace; never deductible' },
      { term: 'home office', means: 'part of a home used regularly and only for the business' },
      { term: 'mixed use', means: 'an item used partly for business; only the business share counts' },
    ],
    homework: {
      deed: 'Start a mileage and expense log for a side job or a made-up one',
      how: 'Make a sheet or spreadsheet with two tabs. Miles: date, from, to, purpose, miles. Expenses: date, vendor, amount, business share, what it was for. Fill in one real week of a side job, or a sample week for a business you might start. Total both and multiply miles by the IRS rate on its standard mileage page.',
      link: 'https://www.irs.gov/tax-professionals/standard-mileage-rates',
    },
  },

  // ───────────────────────── 8 ─────────────────────────
  {
    id: 'acct301-8',
    title: 'Practice: paying as you go and checking your work',
    minutes: 13,
    goals: [
      'Work out quarterly estimated payments with the safe harbor',
      'Fix withholding with the W-4 before the year ends',
      'Check a finished return against the forms and last year',
    ],
    steps: [
      {
        say: 'Last practice lesson. The tax is paid during the year, not in April. Today: how to pay the right amount on time, and how to check a finished return.',
        board: {
          title: 'ACCT 301 · Practice: Paying and Checking',
          lines: [
            'Employees: withholding from each paycheck',
            'Self-employed: quarterly estimated payments',
            'Pay too little through the year: a penalty',
            'Then: check every return before it is filed',
          ],
        },
      },
      { say: 'If you expect to owe $1,000 or more when you file, after withholding and credits, you generally must make estimated payments.' },
      {
        say: 'There are four due dates. Notice they are not evenly spaced. The fourth falls in January of the following year.',
        board: {
          title: 'Estimated tax due dates',
          lines: [
            'April 15 · June 15 · September 15 · January 15',
            'Next business day if on a weekend or holiday',
            'Form 1040-ES, or pay online with IRS Direct Pay',
            'Late or short: a penalty that works like interest',
          ],
        },
      },
      { say: 'You do not need to guess the year perfectly. The safe harbor rules protect you from the penalty if you pay enough on time.' },
      {
        say: 'Pay the smaller of 90% of this year’s tax or 100% of last year’s. If last year’s AGI was over $150,000, it is 110% of last year’s.',
        board: {
          title: 'Safe harbor, worked example',
          lines: [
            'Maya expects this year’s tax: $9,000',
            'Last year’s total tax: $6,000 (AGI under $150,000)',
            '90% × 9,000 = 8,100 · 100% × 6,000 = 6,000',
            'Smaller: $6,000 → $1,500 each quarter',
            'Any balance is due April 15, with no penalty',
          ],
        },
      },
      {
        check: {
          ask: 'Raj’s tax last year was $12,000 with AGI of $90,000. He expects $20,000 this year. What total estimated payments keep him safe?',
          replies: ['$18,000', '$12,000', '$13,200', '$20,000'],
          right: 1,
          why: '90% of 20,000 is 18,000; 100% of last year is 12,000. The smaller, $12,000, is the safe harbor. The 110% rule applies only above $150,000 of AGI.',
        },
      },
      { say: 'The safe harbor avoids the penalty, not the tax. Raj will still owe the other $8,000 in April. Tell clients to set it aside.' },
      { say: 'Employees fix the same problem with the W-4. Step 4(c) lets you add an extra amount to withhold from each paycheck.' },
      { say: 'A useful rule: withholding counts as paid evenly through the year, whenever it was taken.' },
      { say: 'So a W-4 change in the fall can still cure a shortfall. An estimated payment made late cannot do that; it counts on the day it is paid.' },
      {
        check: {
          ask: 'In September, Li finds she will be $2,000 short. She has 8 paychecks left. What could she add on her W-4, line 4(c), per paycheck?',
          replies: ['$250', '$200', '$2,000', '$166'],
          right: 0,
          why: '2,000 ÷ 8 = $250 a paycheck. Because withholding counts as paid evenly, this late fix can avoid an underpayment penalty.',
        },
      },
      {
        say: 'Now the check. Before any return is filed, a careful preparer ties each number back to a source and asks if the result makes sense.',
        board: {
          title: 'Checking a finished return',
          lines: [
            'Tie wages to W-2 box 1, withholding to box 2',
            'Tie every 1099 and every sale to the return',
            'Compare with last year: what changed, and why?',
            'Is the effective rate reasonable?',
            'Names, SSNs and bank numbers: letter by letter',
          ],
        },
      },
      { say: 'Most rejected e-filed returns fail on a name or Social Security number that does not match, or a dependent already claimed. Check those first.' },
      { say: 'Found a mistake after filing? File Form 1040-X. A refund claim is due within three years of filing, or two years of paying, if later.' },
      {
        solve: {
          title: 'Quarterly payment by the safe harbor',
          prompt: 'Sofia is a freelancer with no withholding. Last year her total tax was $7,200 and her AGI was $70,000. This year she expects $10,000 of tax. Paying the safe harbor in four equal parts, what is each quarterly payment?',
          answer: 1800,
          tolerance: 1,
          unit: 'dollars',
          accept: ['$1,800'],
          hints: [
            'Find 90% of this year’s tax and 100% of last year’s.',
            '90% × 10,000 = 9,000; 100% × 7,200 = 7,200. Take the smaller.',
            '7,200 ÷ 4.',
          ],
          solution: '90% × 10,000 = 9,000. 100% × 7,200 = 7,200 (AGI under $150,000, so 100%). The smaller is 7,200. Each quarter: 7,200 ÷ 4 = $1,800. She still owes the rest, $2,800, by April 15.',
        },
      },
      {
        solve: {
          title: 'High earner’s safe harbor',
          prompt: 'Ben’s AGI last year was $210,000 and his total tax was $40,000. He expects $55,000 this year. What TOTAL must he pay during the year to be in the safe harbor?',
          answer: 44000,
          tolerance: 1,
          unit: 'dollars',
          accept: ['$44,000'],
          hints: [
            'His AGI was over $150,000, so the prior-year test is 110%.',
            '110% × 40,000 = 44,000. Compare with 90% × 55,000.',
            '90% × 55,000 = 49,500. Take the smaller.',
          ],
          solution: 'Prior-year test at 110%: 1.10 × 40,000 = 44,000. Current-year test: 0.90 × 55,000 = 49,500. The smaller is $44,000.',
          after: 'Same rule, one extra step for high earners. Check last year’s AGI before you pick the percentage.',
        },
      },
      { note: { prompt: 'In your own words: how would you set up a freelancer to pay the right amount each quarter without stress?', example: 'Find last year’s total tax, divide by four…' } },
      { pause: 'Questions on estimates, the W-4 or checking a return?' },
    ],
    recap: [
      'Expecting to owe $1,000 or more generally means quarterly estimates: April, June, September and January.',
      'Safe harbor: the smaller of 90% of this year’s tax or 100% of last year’s (110% above $150,000 AGI).',
      'Withholding counts as paid evenly, so a W-4 change late in the year can fix a shortfall.',
      'Tie every number to a source form, compare with last year, then file; amend with Form 1040-X.',
    ],
    words: [
      { term: 'estimated tax', means: 'tax paid in quarterly installments by people without enough withholding' },
      { term: 'safe harbor', means: 'a payment level that avoids the underpayment penalty' },
      { term: 'Form W-4', means: 'the form that tells an employer how much tax to withhold' },
      { term: 'Form 1040-ES', means: 'the worksheet and vouchers for estimated tax payments' },
      { term: 'Form 1040-X', means: 'the amended return, used to correct a filed one' },
    ],
    homework: {
      deed: 'Run the IRS Tax Withholding Estimator for your own pay and record the result',
      how: 'Gather your latest pay stub and last year’s return if you filed one. Run the IRS Tax Withholding Estimator (it takes about 15 minutes and stores nothing). Write down the projected refund or balance due and what it suggests for your W-4. If you freelance, work out your four safe-harbor payments on paper instead. Change your W-4 only if you are sure.',
      link: 'https://www.irs.gov/individuals/tax-withholding-estimator',
    },
  },
  // ═════════════════════ UNIT 3 · ON THE JOB ═════════════════════

  // ───────────────────────── 9 ─────────────────────────
  {
    id: 'acct301-9',
    title: 'On the job: the new client intake',
    minutes: 13,
    goals: [
      'Run a client intake with an organizer and a document checklist',
      'Keep a client’s information private and secure, as the law requires',
      'Ask the follow-up questions that due diligence demands',
    ],
    steps: [
      {
        say: 'Unit three: on the job. For four lessons you work as a junior preparer at a small tax practice. Today a new client walks in.',
        board: {
          title: 'ACCT 301 · On the Job: The Intake',
          lines: [
            'Client: Priya, a nurse with an online craft shop',
            'Moved from Ohio to Texas in July',
            'Your job: gather, ask, protect, then prepare',
          ],
        },
      },
      { say: 'Before any number is entered, the firm sends an engagement letter: what you will prepare, for which year, the fee, and what the client supplies.' },
      { say: 'Then the organizer: a questionnaire on life changes, income, dependents, accounts and expenses. Firms and software makers each have their own.' },
      {
        say: 'Here is the checklist Priya gets. Notice it asks for last year’s return. It shows carryovers and is the best guide to what may be missing.',
        board: {
          title: 'Priya’s document checklist',
          lines: [
            'Photo ID; Social Security cards for everyone on the return',
            'W-2 from the hospital; 1099-K or sales report from the shop',
            'Shop costs: materials, fees, shipping, receipts',
            'Last year’s return; moving dates; bank info for refund',
            'Any IRS or state letters received',
          ],
        },
      },
      { say: 'Anyone paid to prepare a federal return must have a PTIN, a preparer tax ID from the IRS, renewed every year. It goes on every return they sign.' },
      {
        check: {
          ask: 'Priya says her shop “didn’t make much,” and no form came. What do you do?',
          replies: ['Leave the shop off the return', 'Ask for her sales and cost records and report the profit', 'Guess a number', 'Tell her to wait for a form'],
          right: 1,
          why: 'Income counts with or without a form. You ask for the records, work out the real profit, and report it. Leaving it off would be a false return you signed.',
        },
      },
      {
        say: 'Now privacy. Tax files hold everything a thief wants. The law puts real duties on preparers to protect them.',
        board: {
          title: 'Protecting client data',
          lines: [
            'No use or sharing of return info without written consent',
            '(IRC section 7216: criminal penalties)',
            'A written security plan is required for tax pros',
            'Secure portal, not plain email, for documents',
            'Strong passwords and two-factor login',
          ],
        },
      },
      { say: 'Plain email is like a postcard. Ask clients to upload documents through the firm’s secure portal, and never send a full SSN in a message.' },
      {
        say: 'Due diligence means you may not ignore what looks wrong. If an answer seems odd or incomplete, you must ask more, and write down the answer.',
        board: {
          title: 'Due diligence',
          lines: [
            'Odd, incomplete or inconsistent? Ask more.',
            'Write down the question, the answer and the date',
            'Keep the notes with the file',
            'Credits and head of household: Form 8867',
          ],
        },
      },
      { say: 'For some credits and for head of household status, paid preparers must document their questions on Form 8867. Skipping it brings penalties per return.' },
      {
        check: {
          ask: 'Priya wants to claim her 20-year-old nephew as a dependent. What should you do first?',
          replies: ['Claim him; she knows best', 'Ask the residence, age, student and support facts and note the answers', 'Refuse to discuss it', 'Claim him on two returns to be safe'],
          right: 1,
          why: 'A dependent must meet set tests. You ask the questions, record the answers, and claim him only if the tests are met. That is due diligence.',
        },
      },
      { say: 'Her move matters for the state, not the federal return. She will likely file a part-year resident return in Ohio. Texas has no state income tax.' },
      { say: 'State rules differ a lot. A preparer checks each state’s own instructions every year, and says so when a case is outside what they know.' },
      { say: 'Last, the side business. A self-employed person owes SE tax once net earnings reach $400 for the year. Below that, none.' },
      {
        lab: {
          title: 'Opening Priya’s file in the vault',
          at: 2,
          intro: 'Come to the vault door. Every client file is kept here, locked. Beatrix will walk you through opening Priya’s the right way.',
          steps: [
            { do: 'Check the signed engagement letter', see: 'Signed and dated. It covers her federal and state returns for last year, the fee, and her duty to supply complete records.' },
            {
              do: 'Read the email from Priya',
              ask: 'She emailed a photo of her Social Security card. What do you do?',
              replies: ['Reply with thanks and keep the email', 'Move it into the secure file, delete it from email, and send her the portal link', 'Forward it to Tomas'],
              right: 1,
              why: 'Plain email is not secure. Save it in the protected file, remove it from the inbox, and ask her to use the portal from now on.',
            },
            {
              do: 'Read the marketing request',
              ask: 'The firm’s partner wants client emails for a mailing about investments. May you use Priya’s?',
              replies: ['Yes, she is a client', 'Only with her written consent, under section 7216'],
              right: 1,
              why: 'Using return information for anything else, even marketing, needs the client’s written consent in the required form.',
            },
            { do: 'Lock the file and log the access', see: 'Beatrix writes the date, your name and why the file was opened in the access log. Every look at a file leaves a record.' },
          ],
          record: 'In your own words: list three habits that keep client tax data safe.',
          after: 'Trust is the firm’s real product. One leaked file can end a practice.',
        },
      },
      {
        solve: {
          title: 'Priya’s shop profit',
          prompt: 'Priya’s shop sold $6,000 of goods. The platform kept fees of 9% of sales. She spent $2,100 on materials and $360 on shipping. What is her net profit?',
          answer: 3000,
          tolerance: 1,
          unit: 'dollars',
          accept: ['$3,000'],
          hints: [
            'Fees: 9% of $6,000.',
            'Fees are $540. Add the materials and shipping.',
            'Costs total 3,000. Net profit = 6,000 − 3,000.',
          ],
          solution: 'Fees: 9% × 6,000 = 540. Costs: 540 + 2,100 + 360 = 3,000. Net profit: 6,000 − 3,000 = $3,000. It is over $400, so SE tax applies: about $424.',
          after: 'A small shop, but real income. Now it is on the return, and so are its costs.',
        },
      },
      { note: { prompt: 'In your own words: write the five questions you would ask any new client before preparing a return.', example: 'Did anything change this year: marriage, a move, a child…' } },
      { pause: 'Questions on the intake, privacy or due diligence?' },
    ],
    recap: [
      'Start with an engagement letter, an organizer, a document checklist and last year’s return.',
      'Paid preparers need a PTIN and must protect client data; use of return info needs written consent.',
      'Due diligence: ask when facts look odd or incomplete, and write down the answers.',
      'Income counts without a form; SE tax applies once net self-employment earnings reach $400.',
    ],
    words: [
      { term: 'engagement letter', means: 'the agreement saying what a preparer will do, for when, and the fee' },
      { term: 'tax organizer', means: 'a questionnaire that gathers a client’s facts and papers' },
      { term: 'PTIN', means: 'preparer tax identification number, required of every paid preparer' },
      { term: 'due diligence', means: 'the duty to ask and record when facts seem odd or incomplete' },
      { term: 'section 7216', means: 'the law forbidding preparers to use or share return info without consent' },
      { term: 'part-year resident', means: 'someone who lived in a state for only part of the year' },
    ],
    homework: {
      deed: 'Build your own tax organizer and document checklist for this year',
      how: 'Write a one-page organizer for yourself: life changes this year, every job and side income, accounts that pay interest, education costs, gifts to charity, and any letters from the IRS or your state. Under it, list each document you will need and where it will come from. Store it in your Taxes folder. Put no full SSN on it.',
      link: 'https://www.irs.gov/individuals/steps-to-take-now-to-get-a-jump-on-next-years-taxes',
    },
  },

  // ───────────────────────── 10 ─────────────────────────
  {
    id: 'acct301-10',
    title: 'On the job: a freelancer’s first-year plan',
    minutes: 14,
    goals: [
      'Project a freelancer’s year of tax from expected profit',
      'Set safe-harbor quarterly payments and a set-aside habit',
      'Explain the plan to the client in a clear email',
    ],
    steps: [
      {
        say: 'Today’s client: Marcus, a video editor. He left a salaried job in January to freelance. His friend got a big surprise bill, and Marcus is worried.',
        board: {
          title: 'ACCT 301 · On the Job: A Freelancer’s Plan',
          lines: [
            'Client: Marcus, freelance video editor, first year',
            'Last year: W-2 job, total tax $5,000, AGI $62,000',
            'This year: expects $60,000 of profit, no withholding',
            'Your job: project, plan payments, explain',
          ],
        },
      },
      { say: 'First, why freelancers get surprised. Nobody withholds for them, and SE tax arrives on top of income tax. Two taxes, no paycheck deductions.' },
      { say: 'A projection is a rough return for the year ahead, built in a spreadsheet. It does not need to be exact. It needs to be close and honest.' },
      {
        say: 'Here is the projection, using our practice standard deduction and brackets, and ignoring other deductions for now.',
        board: {
          title: 'Marcus: projected tax',
          lines: [
            'SE tax: 60,000 × 92.35% × 15.3% = $8,477.73',
            'AGI: 60,000 − half SE tax 4,238.87 = 55,761.13',
            'Taxable: 55,761.13 − 15,000 = 40,761.13',
            'Income tax: 1,000 + 3,600 + 761.13 × 22% = 4,767.45',
            'Total ≈ $13,245',
          ],
        },
      },
      { say: 'So Marcus faces about $13,245 for the year, against $5,000 last year. The jump is mostly SE tax and the lost withholding. Not a mistake. Just new.' },
      {
        check: {
          ask: 'What total must Marcus pay during the year to meet the safe harbor?',
          replies: ['$13,245', '$11,921, 90% of this year', '$5,000, 100% of last year', '$5,500, 110% of last year'],
          right: 2,
          why: 'The smaller of 90% of this year (about 11,921) or 100% of last year (5,000; his AGI was under $150,000). So $5,000, or $1,250 a quarter.',
        },
      },
      { say: 'But the safe harbor only avoids the penalty. About $8,245 more will still be due next April. The real danger is spending it before then.' },
      {
        say: 'So the plan has two parts: the safe-harbor payments on the dates, and a set-aside habit on every client payment he receives.',
        board: {
          title: 'Marcus’s plan',
          lines: [
            'Pay $1,250 by Apr 15, Jun 15, Sep 15 and Jan 15',
            'Move 22% of every client payment to a tax savings account',
            '13,245 ÷ 60,000 ≈ 22% of profit',
            'Pay through IRS Direct Pay or his IRS online account',
            'Re-project in June and September',
          ],
        },
      },
      { say: 'Rules of thumb you will hear say 25 to 30% for freelancers. That is a safe start, but a projection for the client beats a rule of thumb.' },
      {
        check: {
          ask: 'Why should Marcus re-project in June and September?',
          replies: ['The IRS requires it', 'His real profit may differ from the guess, and the plan should follow it', 'Rates change every quarter', 'It resets the safe harbor'],
          right: 1,
          why: 'A projection is only as good as its guess. If business grows, he sets more aside; if it slows, less. The rates do not change mid-year.',
        },
      },
      { say: 'Next year will be harder: last year’s tax will then be his freelance tax, so the safe harbor will be closer to the real bill.' },
      {
        say: 'Now the hardest part of the job: telling him. A good client email is short, gives the number, says what to do and when, and invites questions.',
        board: {
          title: 'A client email that works',
          lines: [
            'Bottom line first: the number',
            'The plan: amounts and dates',
            'Why, in one or two plain sentences',
            'An open door: questions welcome',
          ],
        },
      },
      { say: 'Avoid jargon he will not know, and never bury the action. Dates and dollar amounts go where his eye lands first.' },
      { say: 'And mind the line of your role. You may explain tax. Whether he should invest the set-aside money is a question for a licensed advisor.' },
      {
        solve: {
          title: 'The set-aside share',
          prompt: 'A client projects $13,200 of total tax on $55,000 of freelance profit. What percentage of each payment should she set aside? Round to the nearest whole percent.',
          answer: 24,
          unit: 'percent',
          accept: ['24%'],
          hints: [
            'Divide the projected tax by the projected profit.',
            '13,200 ÷ 55,000 = 0.24.',
            'As a percent, that is …',
          ],
          solution: '13,200 ÷ 55,000 = 0.24, so 24% of every payment goes to the tax account.',
        },
      },
      {
        code: {
          title: 'The plan, in an email to Marcus',
          kind: 'write',
          prompt: 'Write Marcus a short email (three or more paragraphs, 90 to 200 words). Give his projected tax, his four $1,250 payments and their dates, the set-aside share, and invite his questions.',
          starter: 'Hi Marcus,\n\nYou will owe a lot of tax. Pay it.\n',
          tests: [
            { name: 'Greets him by name', uses: '^(Hi|Hello|Dear) Marcus', flags: 'i' },
            { name: 'Gives the projected tax ($13,245)', uses: '13,?245' },
            { name: 'Gives the quarterly payment ($1,250)', uses: '1,?250' },
            { name: 'Names the April due date', uses: 'April 15', flags: 'i' },
            { name: 'Gives the set-aside share', uses: '22 ?(%|percent)', flags: 'i' },
            { name: 'Invites questions', uses: 'question', flags: 'i' },
            { name: '90 to 200 words', words: [90, 200] },
            { name: 'Three paragraphs or more', paragraphs: [3, null] },
          ],
          hints: [
            'Open with the bottom line: the projected tax and why it is higher than last year.',
            'Then the plan: $1,250 by April 15, June 15, September 15 and January 15, and 22% of each payment set aside.',
            'Close by inviting questions and offering to re-project in June.',
          ],
          solution: 'Hi Marcus,\n\nI have projected your tax for this year. On about $60,000 of freelance profit, you will owe roughly $13,245 in total. It is higher than last year because no one withholds for you now and you pay self-employment tax for Social Security and Medicare.\n\nHere is the plan. Pay $1,250 by April 15, June 15, September 15 and January 15. Those four payments meet the safe harbor, so there is no underpayment penalty. The rest, about $8,245, is due next April. To be ready, move 22% of every client payment into a separate savings account for taxes.\n\nLet’s check the numbers again in June. If you have any questions, reply here or call me.\n\nBest,\nYour preparer',
          review: 'Is the bottom line first? Are the amounts and dates exact and easy to find? Is it plain enough for a client with no tax training?',
          after: 'That is a client email a manager would sign off on: the number, the plan, the dates, and an open door.',
        },
      },
      { explain: { ask: 'In your own words: why can a freelancer meet the safe harbor and still owe a large bill in April?', look: ['safe harbor', 'penalty', 'last year', 'balance', 'set aside'], model: 'The safe harbor only protects against the underpayment penalty. If it is based on last year’s smaller tax, the rest of this year’s tax is still owed in April, so the freelancer needs to set money aside.' } },
      { pause: 'Questions on projections, payments or writing to a client?' },
    ],
    recap: [
      'A projection is a rough return for the year ahead; freelancers owe SE tax plus income tax with no withholding.',
      'Safe-harbor payments avoid the penalty; the rest is still due in April.',
      'A set-aside share, from the projection, makes April painless; re-project during the year.',
      'Tell the client the number, the dates and the action first, in plain words.',
    ],
    words: [
      { term: 'projection', means: 'an estimate of a year’s tax, built before the year is over' },
      { term: 'set-aside', means: 'a share of each payment saved for tax' },
      { term: 'IRS Direct Pay', means: 'the IRS’s free way to pay tax from a bank account online' },
      { term: 'IRS online account', means: 'a taxpayer’s secure IRS page showing balances and payments' },
    ],
    homework: {
      deed: 'Project a year of freelance tax in a spreadsheet and plan the four payments',
      how: 'In a spreadsheet, enter a freelance profit (your own side income or a made-up $40,000). Compute SE tax, half of it as an adjustment, the standard deduction and the tax from this year’s real IRS brackets. Add a row for safe-harbor payments and their four dates, and the set-aside percentage. Save it in your Taxes folder.',
      link: 'https://www.irs.gov/businesses/small-businesses-self-employed/estimated-taxes',
    },
  },
  // ───────────────────────── 11 ─────────────────────────
  {
    id: 'acct301-11',
    title: 'On the job: answering an IRS notice',
    minutes: 13,
    goals: [
      'Read a CP2000 notice and find what the IRS thinks is missing',
      'Tell a real IRS letter from a scam',
      'Answer by the deadline with the right documents',
    ],
    steps: [
      {
        say: 'A client calls in a panic. An envelope from the IRS. Today you learn to read one calmly and answer it well. Most are routine.',
        board: {
          title: 'ACCT 301 · On the Job: An IRS Notice',
          lines: [
            'Client: Helen, a teacher, got a CP2000 notice',
            'It proposes $2,200 more tax for last year',
            'Your job: read it, check it, answer it on time',
          ],
        },
      },
      { say: 'Step one: is it real? The IRS starts nearly every contact by mail. It does not open with a call, a text or an email demanding payment.' },
      {
        say: 'Scammers copy the IRS’s look and voice. These signs give them away every time.',
        board: {
          title: 'Signs of a scam',
          lines: [
            'Demands payment now by gift card, wire or crypto',
            'Threatens arrest or deportation',
            'First contact by phone, text or social media',
            'Check: your IRS online account, or IRS.gov numbers',
            'Never call a number printed only in the message',
          ],
        },
      },
      {
        check: {
          ask: 'Helen also got a text: “IRS: final notice, pay $2,200 in gift cards today or face arrest.” What is it?',
          replies: ['A real IRS demand', 'A scam: the IRS never asks for gift cards', 'A state tax notice', 'A CP2000 by text'],
          right: 1,
          why: 'The IRS never demands gift cards or threatens arrest by text. Report it to the IRS and the FTC, and do not reply.',
        },
      },
      { say: 'Her paper letter is real: the notice number CP2000 is printed in the corner, and the same notice shows in her IRS online account.' },
      { say: 'Still unsure? Call the IRS on a number from IRS.gov, never one from a message, and ask them to confirm the notice.' },
      { say: 'A CP2000 is not an audit and not yet a bill. It says the income other people reported to the IRS does not match the return. It proposes a change.' },
      {
        say: 'Read it in this order. Every notice has the same parts, and the deadline is the one you must never miss.',
        board: {
          title: 'Reading a CP2000',
          lines: [
            'Which tax year, and what item does not match',
            'Who reported it: here, a 1099-B from her broker',
            'The proposed tax, penalty and interest',
            'The response date: usually 30 days',
            'Response form: agree, partly agree, or disagree',
          ],
        },
      },
      { say: 'Helen sold shares for $10,000 and left the sale off her return. Her 1099-B showed no basis, so the IRS treated all $10,000 as gain.' },
      { say: 'At her 22% rate, that is $2,200. But she paid $8,500 for those shares eight months earlier. Her real gain is only $1,500.' },
      {
        check: {
          ask: 'What should Helen send back?',
          replies: ['Payment of $2,200 to be safe', 'Nothing; it is only a proposal', 'The form marked partly agree, with proof of her $8,500 basis', 'A new tax return for this year'],
          right: 2,
          why: 'She did leave off a sale, so she partly agrees. With her purchase confirmation proving the basis, the tax falls to the real gain. Ignoring it is the worst choice.',
        },
      },
      { say: 'If no answer arrives by the date, the IRS sends a notice of deficiency. Then there are 90 days to go to Tax Court, or the tax is assessed.' },
      {
        say: 'Who may speak for her? With Form 2848, a power of attorney, a CPA, an enrolled agent or an attorney may represent her before the IRS.',
        board: {
          title: 'Who may represent a client',
          lines: [
            'CPAs, enrolled agents, attorneys: any matter',
            'Form 2848: power of attorney to represent',
            'Form 8821: permission only to see her records',
            'A junior preparer drafts; a licensed person signs',
          ],
        },
      },
      { say: 'Send copies, never originals, by a trackable method or the IRS’s upload link if the notice gives one. Keep a copy of every page you send.' },
      {
        lab: {
          title: 'Answering Helen’s CP2000',
          at: 2,
          intro: 'Come to the vault door. Helen’s file and her notice are inside. Beatrix will check your response before it goes out.',
          steps: [
            {
              do: 'Find the response date',
              ask: 'The notice is dated March 4 and gives 30 days. About when must the answer reach the IRS?',
              replies: ['Early April', 'Next year', 'Whenever she files next'],
              right: 0,
              why: 'Thirty days from March 4 is early April. If more time is needed, call the number on the notice before the date and ask.',
            },
            { do: 'Pull the purchase confirmation', see: 'The broker’s trade confirmation: 100 shares bought eight months before the sale, for $8,500 with fees. That is her basis.' },
            {
              do: 'Mark the response form',
              ask: 'Which box?',
              replies: ['I agree', 'I partially agree', 'I do not agree at all'],
              right: 1,
              why: 'The sale was truly left off, so she owes tax on the real gain. She disagrees only with the amount, which is what partial agreement is for.',
            },
            { do: 'Write the cover letter and log it', see: 'One page: the notice number, the tax year, the corrected gain of $1,500 with the confirmation attached. Beatrix logs the date sent and the tracking number.' },
          ],
          record: 'In your own words: what are the three things you check first on any IRS letter?',
          after: 'Calm, on time, with proof. That turns a frightening letter into a routine fix.',
        },
      },
      {
        solve: {
          title: 'The tax Helen really owes',
          prompt: 'Helen sold shares for $10,000 that she bought eight months earlier for $8,500. She is at a 22% marginal rate. How much extra tax does she really owe on the sale, before interest?',
          answer: 330,
          unit: 'dollars',
          accept: ['$330'],
          hints: [
            'Her gain is the sale price less her basis.',
            'The gain is $1,500, short-term, taxed like wages.',
            '1,500 × 22%.',
          ],
          solution: 'Gain = 10,000 − 8,500 = 1,500. Held eight months, it is short-term, so 22% applies: 1,500 × 0.22 = $330, not the $2,200 proposed.',
          after: 'One document saved her $1,870. That is why basis records are worth keeping for as long as you own the asset.',
        },
      },
      { note: { prompt: 'In your own words: write the steps you would follow the day a client sends you any IRS letter.', example: '1. Check it is real in the IRS online account…' } },
      { pause: 'Questions on notices, scams or representation?' },
    ],
    recap: [
      'The IRS starts contact by mail and never demands gift cards, wires or crypto or threatens arrest.',
      'A CP2000 proposes changes when reported income does not match the return; it is not yet a bill.',
      'Answer by the response date: agree, partly agree or disagree, with copies of proof.',
      'CPAs, enrolled agents and attorneys may represent a client with Form 2848.',
    ],
    words: [
      { term: 'CP2000', means: 'an IRS notice proposing changes when third-party reports do not match a return' },
      { term: 'notice of deficiency', means: 'the IRS letter that gives 90 days to petition the Tax Court' },
      { term: 'Form 2848', means: 'a power of attorney letting a representative act for a taxpayer' },
      { term: 'enrolled agent', means: 'a tax professional licensed by the IRS to represent taxpayers' },
      { term: 'information return', means: 'a form like a W-2 or 1099 that third parties send to the IRS' },
    ],
    homework: {
      deed: 'Write a one-page plan for handling an IRS letter and save scam warnings',
      how: 'Read the IRS page on understanding your notice or letter and the one on tax scams. Write a one-page plan: how you will check a letter is real, where your records are, who you would call for help, and the scam signs to watch for. If you are able, set up your own IRS online account to see what it shows.',
      link: 'https://www.irs.gov/individuals/understanding-your-irs-notice-or-letter',
    },
  },

  // ───────────────────────── 12 ─────────────────────────
  {
    id: 'acct301-12',
    title: 'On the job: employee or contractor?',
    minutes: 14,
    goals: [
      'Apply the IRS common-law tests to decide how a worker is classified',
      'Name the year-end forms and deadlines for employees and contractors',
      'Advise a client honestly in a short written note',
    ],
    steps: [
      {
        say: 'Today’s client: Rosie, who owns a bakery. She is hiring two helpers and wants to “just pay them as contractors” to skip payroll.',
        board: {
          title: 'ACCT 301 · On the Job: Classifying Workers',
          lines: [
            'Client: Rosie’s Bakery, hiring two helpers',
            'Her plan: call them contractors, no payroll',
            'Your job: apply the tests, name the costs, advise',
          ],
        },
      },
      { say: 'The label in a contract does not decide it. The facts of the work do. The question is who controls how the work is done.' },
      {
        say: 'The IRS groups the facts into three kinds. No single fact decides; you weigh them together.',
        board: {
          title: 'The common-law tests',
          lines: [
            'Behavioral: does the business control how, when, where?',
            'Financial: who supplies tools, bears loss, sets prices?',
            'Relationship: benefits, ongoing work, core to the business?',
            'Unsure? Form SS-8 asks the IRS to decide',
            'States have their own tests, some stricter',
          ],
        },
      },
      { say: 'Rosie’s helpers work set shifts in her kitchen, with her ovens, following her recipes, indefinitely. That is control, and it points one way.' },
      {
        check: {
          ask: 'Rosie’s helpers work her hours, in her shop, with her equipment and her methods. How are they likely classified?',
          replies: ['Independent contractors', 'Employees', 'Partners', 'Volunteers'],
          right: 1,
          why: 'She controls how, when and where they work and supplies everything. Under the common-law tests they are employees.',
        },
      },
      { say: 'Compare the sign painter who did her window. He set his price, brought his own brushes, chose his hours and serves many shops. A contractor.' },
      {
        say: 'The difference in paperwork is large. Here is what each one needs, and the deadlines that come with it.',
        board: {
          title: 'Forms for each',
          lines: [
            'Employee: W-4 and I-9 at hire; payroll each period',
            'Quarterly Form 941; W-2 to worker by January 31',
            'Contractor: W-9 at hire for the tax ID',
            '1099-NEC by January 31 once pay reaches the year’s limit',
            'No W-9 number? Backup withholding at 24%',
          ],
        },
      },
      { say: 'For employees the employer withholds income tax and the worker’s 7.65%, and pays a matching 7.65% plus federal and state unemployment tax.' },
      { say: 'That cost is why owners are tempted. But misclassify an employee and the business can owe the back taxes it should have paid.' },
      { say: 'Penalties and interest come on top, and state labor agencies can add their own. It is rarely cheaper in the end.' },
      { say: 'The worker is hurt too: no unemployment insurance, no workers’ compensation, and the full 15.3% SE tax on their own return.' },
      {
        check: {
          ask: 'A contractor painted the bakery sign and was paid enough to need a 1099-NEC. When is it due to him?',
          replies: ['April 15', 'January 31', 'With Rosie’s own return', 'Only if he asks'],
          right: 1,
          why: 'Forms 1099-NEC and W-2 are due to the worker, and to the government, by January 31. Collect a W-9 when the work starts so you have his tax ID then.',
        },
      },
      {
        say: 'Your advice has an ethical line. You may show the costs plainly. You may not help design a label to dodge payroll for people who are employees.',
        board: {
          title: 'What a good advisor says',
          lines: [
            'The facts make them employees',
            'Here is the real cost, and how to budget it',
            'A payroll service handles the filing',
            'Contractors are fine for truly independent work',
            'Labor law questions: an employment attorney',
          ],
        },
      },
      { say: 'Payroll sounds hard, but a payroll service or software handles the withholding, deposits, Form 941 and W-2s for a small monthly fee.' },
      {
        solve: {
          title: 'The employer’s share',
          prompt: 'Rosie will pay her two helpers $30,000 in wages in total this year. What is her employer share of Social Security and Medicare at 7.65%?',
          answer: 2295,
          tolerance: 1,
          unit: 'dollars',
          accept: ['$2,295'],
          hints: [
            'The employer’s share is 7.65% of the wages.',
            '30,000 × 0.0765.',
            'That is 2,295.',
          ],
          solution: 'Employer share = 30,000 × 7.65% = $2,295, plus federal and state unemployment tax. This is the real cost she should budget, not a reason to misclassify.',
        },
      },
      {
        code: {
          title: 'A note to Rosie',
          kind: 'write',
          prompt: 'Write Rosie a short note (two or more paragraphs, 70 to 180 words). Say whether her helpers are employees or contractors and why, the main cost and forms, and what she should do next.',
          starter: 'Rosie, call them contractors and nobody will check.',
          tests: [
            { name: 'Says they are employees', uses: '\\bemployees?\\b', flags: 'i' },
            { name: 'Gives a reason about control', uses: 'control|hours|equipment|recipes', flags: 'i' },
            { name: 'Names the W-2', uses: 'W-2' },
            { name: 'Names the January 31 deadline', uses: 'January 31', flags: 'i' },
            { name: 'Recommends a next step', uses: 'payroll (service|software|provider)', flags: 'i' },
            { name: 'Does not advise misclassifying', lacks: 'nobody will check', flags: 'i' },
            { name: '70 to 180 words', words: [70, 180] },
            { name: 'Two paragraphs or more', paragraphs: [2, null] },
          ],
          hints: [
            'Lead with the answer: under the IRS tests, your helpers are employees.',
            'Then why: you set their hours, they use your equipment and recipes. Then the cost (about 7.65% of wages, plus unemployment tax) and the W-2s due January 31.',
            'End with the next step: a payroll service, and an employment attorney for any labor-law question.',
          ],
          solution: 'Hi Rosie,\n\nUnder the IRS tests, your two helpers are employees, not contractors. You set their hours, they work in your kitchen with your equipment, and they follow your recipes. That level of control is what makes someone an employee.\n\nThat means payroll. You will withhold their income tax and their share of Social Security and Medicare, and pay your own share of about 7.65% of wages, about $2,295 a year, plus unemployment tax. You will file Form 941 each quarter and give each helper a W-2 by January 31.\n\nI suggest a payroll service; it handles all of this for a small monthly fee. For any labor-law questions, talk to an employment attorney.\n\nBest,\nYour preparer',
          review: 'Is the answer clear in the first lines? Is the reason grounded in the facts of control? Is it honest about the cost without pushing her toward a dodge?',
          after: 'Clear, honest, practical. A note like that protects the client and her workers.',
        },
      },
      { explain: { ask: 'In your own words: why does it matter who controls the work, and who is harmed when an employee is called a contractor?', look: ['control', 'employee', 'payroll', 'unemployment', 'penalties', 'worker'], model: 'The law treats someone as an employee when the business controls how, when and where they work. Calling an employee a contractor skips payroll taxes, so the business can owe back taxes and penalties, and the worker loses unemployment and workers’ compensation and pays both halves of Social Security and Medicare.' } },
      { pause: 'Questions on the tests, the forms or advising a client?' },
    ],
    recap: [
      'Classification depends on the facts of control: behavioral, financial and relationship.',
      'Employees need W-4, I-9, payroll, Form 941 and a W-2; contractors need a W-9 and, past the limit, a 1099-NEC.',
      'W-2s and 1099-NECs are due to workers and the government by January 31.',
      'Misclassifying costs back taxes and penalties; advise honestly and send labor-law questions to an attorney.',
    ],
    words: [
      { term: 'independent contractor', means: 'a worker who controls how the job is done and runs their own business' },
      { term: 'common-law tests', means: 'the IRS’s behavioral, financial and relationship factors for classification' },
      { term: 'Form W-9', means: 'the form a contractor gives to supply a taxpayer ID number' },
      { term: 'Form 1099-NEC', means: 'the form reporting pay to a nonemployee' },
      { term: 'Form 941', means: 'the employer’s quarterly federal payroll tax return' },
      { term: 'backup withholding', means: '24% withheld from a payee who gives no valid tax ID' },
    ],
    homework: {
      deed: 'Classify three real jobs you know as employee or contractor, with reasons',
      how: 'Pick three jobs you or people you know have held: a shift job, a gig app, a babysitting or tutoring job. For each, write one line for each of the behavioral, financial and relationship tests, then your call: employee or contractor. Compare with the IRS page on the topic. Note any case where your state’s rule might differ.',
      link: 'https://www.irs.gov/businesses/small-businesses-self-employed/independent-contractor-self-employed-or-employee',
    },
  },
  // ═════════════════════ UNIT 4 · YOUR PROJECT ═════════════════════

  // ───────────────────────── 13 ─────────────────────────
  {
    id: 'acct301-13',
    title: 'Your project: plan your own tax file',
    minutes: 12,
    goals: [
      'Choose the project: a projection and tax plan for your own year',
      'List the records and the year’s real IRS figures you will need',
      'Turn year-to-date pay into a full-year estimate',
    ],
    steps: [
      {
        say: 'Four lessons, one project, and it is yours to keep. You will build a projection of your own tax for this year and a one-page plan to improve it.',
        board: {
          title: 'ACCT 301 · Your Project: Plan It',
          lines: [
            'The project: your own tax projection and plan',
            'Step 1, today: plan it',
            'Step 2 build it · 3 check and improve it · 4 show it',
          ],
        },
      },
      { say: 'Why this one? It uses every unit of this class, it can save you real money, and it is the same work a preparer does for paying clients.' },
      { say: 'Use your own year if you have any income: a job, a side gig, interest. If you have none yet, build a realistic made-up household and say so plainly.' },
      {
        say: 'Scope it before you start. A small project that is finished beats a big one that stalls. Here is what it will contain.',
        board: {
          title: 'What you will hand in',
          lines: [
            '1. A document checklist for the year',
            '2. A projection sheet: income to refund or balance due',
            '3. A check against the IRS Withholding Estimator',
            '4. A one-page plan: two or three legal moves, with dates',
          ],
        },
      },
      { say: 'Next, the records. Last year’s return if you filed one, your latest pay stub, any 1099s so far, and notes of any side income and its costs.' },
      { say: 'Put them all in the Taxes folder you made in lesson four. A project with its sources in one place is a project you can check.' },
      {
        check: {
          ask: 'Which record is most useful for projecting a wage earner’s year in the fall?',
          replies: ['Last year’s grocery receipts', 'The latest pay stub, with year-to-date pay and withholding', 'A bank’s ad for a savings account', 'Next year’s W-2'],
          right: 1,
          why: 'The pay stub shows year-to-date gross pay and tax withheld. From those you can estimate the whole year.',
        },
      },
      {
        say: 'Now the real numbers. In class we used practice brackets. Your project uses this year’s real ones, published by the IRS the fall before.',
        board: {
          title: 'Real figures to look up',
          lines: [
            'This year’s brackets for your filing status',
            'This year’s standard deduction',
            'Any credit you may qualify for, and its limits',
            'Source: IRS.gov, “tax inflation adjustments”',
            'Write the source and date beside each number',
          ],
        },
      },
      { say: 'Projecting from a pay stub is simple: divide year-to-date pay by the months worked, then multiply by twelve. Do the same for withholding.' },
      {
        say: 'Watch for what does not repeat evenly: a bonus, a raise, a job ending, unpaid months. Adjust for what you know is coming.',
        board: {
          title: 'Annualizing a pay stub',
          lines: [
            'Through September: pay $27,000, withheld $2,250',
            'Full year: 27,000 × 12 ÷ 9 = $36,000',
            'Withholding: 2,250 × 12 ÷ 9 = $3,000',
            'Then add any bonus or change you know of',
          ],
        },
      },
      {
        check: {
          ask: 'Through June, Ada earned $21,000. A $2,000 bonus is promised for December. What is a fair full-year estimate?',
          replies: ['$21,000', '$42,000', '$44,000', '$23,000'],
          right: 2,
          why: '21,000 × 12 ÷ 6 = 42,000 of regular pay, plus the $2,000 bonus that will not repeat: $44,000.',
        },
      },
      { say: 'Privacy matters even here. Your project will be shown later. Keep full SSNs, account numbers and employer IDs out of the file you will share.' },
      { say: 'And know the edge of the project. If your year is complicated, such as a business sale or a home sale, note it and plan to see a professional.' },
      { say: 'Set your dates now: build it this week, check it the next, show it after. Put the four steps on your own calendar, or in your Crownbound journal.' },
      {
        solve: {
          title: 'A full year from a pay stub',
          prompt: 'Your pay stub through August (8 months) shows year-to-date gross pay of $30,400. Assuming the rest of the year pays the same each month, what is the full-year gross pay?',
          answer: 45600,
          tolerance: 1,
          unit: 'dollars',
          accept: ['$45,600'],
          hints: [
            'Find the monthly average first: 30,400 ÷ 8.',
            'That is $3,800 a month.',
            '3,800 × 12.',
          ],
          solution: '30,400 ÷ 8 = 3,800 a month. 3,800 × 12 = $45,600 for the year.',
          after: 'That one line starts your projection. Do the same for withholding.',
        },
      },
      { note: { prompt: 'Write your project plan: whose year, which records you have and which you still need, and the dates for the next three steps.', example: 'My own year: one job, a little tutoring income…' } },
      { pause: 'Questions about the project before you start gathering?' },
    ],
    recap: [
      'The project is your own tax projection and a one-page plan of legal moves.',
      'Gather last year’s return, your latest pay stub, any 1099s and side-income notes.',
      'Use this year’s real IRS figures, with the source written beside each.',
      'Annualize year-to-date pay and withholding, and adjust for known changes.',
    ],
    words: [
      { term: 'year-to-date', means: 'the total so far this year, shown on a pay stub' },
      { term: 'annualize', means: 'to stretch a part-year figure into a full-year estimate' },
      { term: 'scope', means: 'what a project will and will not include' },
      { term: 'inflation adjustments', means: 'the yearly IRS changes to brackets, deductions and limits' },
    ],
    homework: {
      deed: 'Gather your records and this year’s real IRS figures for your tax project',
      how: 'In your Taxes folder, collect your latest pay stub, last year’s return (if any) and any 1099s or side-income notes. Look up this year’s brackets and standard deduction for your filing status on IRS.gov and write them down with the page and date. Annualize your pay and withholding. If you have no income, write a made-up household and label it.',
      link: 'https://www.irs.gov/newsroom',
    },
  },

  // ───────────────────────── 14 ─────────────────────────
  {
    id: 'acct301-14',
    title: 'Your project: build the projection',
    minutes: 13,
    goals: [
      'Lay out a projection sheet that follows the 1040’s order',
      'Compute tax from brackets with spreadsheet formulas',
      'Find the projected refund or balance due',
    ],
    steps: [
      {
        say: 'Step two: build it. Today your projection takes shape in a spreadsheet. The layout follows the same ladder you learned in lesson one.',
        board: {
          title: 'ACCT 301 · Your Project: Build It',
          lines: [
            'One row per line of the 1040 ladder',
            'Inputs in one color, formulas in another',
            'Every input has a source note beside it',
          ],
        },
      },
      {
        say: 'Here is the sheet. Keep inputs at the top and formulas below, so a change in one input flows through everything.',
        board: {
          title: 'Projection sheet layout',
          lines: [
            'Inputs: wages, interest, side profit, adjustments',
            'AGI = income − adjustments',
            'Taxable = AGI − MAX(standard, itemized)',
            'Tax by bracket − credits = total tax',
            'Payments − total tax = refund (+) or due (−)',
          ],
        },
      },
      { say: 'Use a formula for every computed cell. A number typed over a formula is the most common spreadsheet error, and it hides until something changes.' },
      { say: 'The bracket tax is the trickiest. Give each bracket its own row: the slice of income that falls in it, times its rate.' },
      {
        say: 'Here is the slice formula, with taxable income in B9 and the practice brackets. Swap in this year’s real limits for your project.',
        board: {
          title: 'Tax by slice, in a sheet',
          lines: [
            'Slice 1: =MIN(B9,10000)*10%',
            'Slice 2: =MAX(MIN(B9,40000)-10000,0)*12%',
            'Slice 3: =MAX(B9-40000,0)*22%',
            'Tax: =SUM of the three slices',
            'Test it on $50,000: it must give $6,800',
          ],
        },
      },
      {
        check: {
          ask: 'Why test the bracket formulas on $50,000 before trusting them?',
          replies: ['The IRS requires it', 'You already know the answer there, $6,800, so a wrong formula shows at once', 'Spreadsheets are slower with big numbers', 'It sets the marginal rate'],
          right: 1,
          why: 'Testing a formula on a case with a known answer is how professionals catch errors. If it does not give $6,800, fix it before using it.',
        },
      },
      { say: 'If you have side income, add a block for it: receipts, expenses, net profit, then SE tax and the half-SE adjustment, as in lesson seven.' },
      { say: 'Credits come next, only those you truly qualify for. Write the rule you checked in a note cell. A credit with no note is a guess.' },
      {
        say: 'Payments are your projected withholding for the whole year, plus any estimated payments already made. The difference is your result.',
        board: {
          title: 'The bottom of the sheet',
          lines: [
            'Total tax (after credits)',
            'Payments: full-year withholding + estimates paid',
            'Result = payments − total tax',
            'Positive: refund · Negative: balance due',
          ],
        },
      },
      {
        check: {
          ask: 'Your sheet shows total tax $2,320 and full-year withholding $3,000. What is the result?',
          replies: ['$680 balance due', '$680 refund', '$5,320 refund', '$2,320 due'],
          right: 1,
          why: 'Payments 3,000 minus tax 2,320 leaves $680 paid in excess, which comes back as a refund.',
        },
      },
      { say: 'A refund is not automatically good. A big one means money lent for free. A balance due of $1,000 or more may bring a penalty.' },
      { say: 'Write which you have in a note at the foot of the sheet. Next lesson you will decide what, if anything, to change.' },
      { say: 'Save a copy with the date in the name. When you check it next week, you will want to see what changed and why.' },
      { say: 'If a spreadsheet is new to you, a free one works: Google Sheets or LibreOffice Calc. Paper and a calculator also work for a simple year.' },
      {
        solve: {
          title: 'Your projected tax',
          prompt: 'A single filer projects $36,000 of wages and nothing else. Using the practice standard deduction ($15,000) and brackets (10% to $10,000, 12% from $10,000 to $40,000), what is the total tax?',
          answer: 2320,
          tolerance: 1,
          unit: 'dollars',
          accept: ['$2,320'],
          hints: [
            'Taxable income = 36,000 − 15,000.',
            'Taxable is 21,000. First slice: 10,000 × 10% = 1,000.',
            'Second slice: 11,000 × 12% = 1,320. Add.',
          ],
          solution: 'Taxable = 36,000 − 15,000 = 21,000. Tax = 10,000 × 10% + 11,000 × 12% = 1,000 + 1,320 = $2,320.',
        },
      },
      {
        solve: {
          title: 'Refund or balance due',
          prompt: 'The same filer’s pay stub showed $2,250 withheld through September (9 months). Annualize the withholding and compare with the $2,320 tax. What is the projected refund?',
          answer: 680,
          unit: 'dollars',
          accept: ['$680'],
          hints: [
            'Annualize: 2,250 × 12 ÷ 9.',
            'Full-year withholding is $3,000.',
            '3,000 − 2,320.',
          ],
          solution: 'Withholding: 2,250 × 12 ÷ 9 = 3,000. Refund = 3,000 − 2,320 = $680.',
          after: 'That is your first result. Next lesson we check it and look for legal ways to improve it.',
        },
      },
      { explain: { ask: 'In your own words: why do you test a spreadsheet formula on a case whose answer you already know?', look: ['known', 'answer', 'formula', 'error', 'trust'], model: 'If the formula gives the answer I already know for that case, I can trust it on new inputs. If it does not, the formula has an error, and I find it before it spoils every result that uses it.' } },
      { pause: 'Questions on building the sheet or the formulas?' },
    ],
    recap: [
      'Lay the projection out in the 1040’s order, inputs on top and formulas below.',
      'Compute bracket tax slice by slice, and test the formulas on a known case.',
      'Add side-business and credit blocks only where they truly apply, with notes.',
      'Payments less total tax gives the projected refund or balance due.',
    ],
    words: [
      { term: 'input cell', means: 'a cell holding a figure you enter from a source' },
      { term: 'formula cell', means: 'a cell computed from other cells; never typed over' },
      { term: 'test case', means: 'an input whose right answer is known, used to check a formula' },
      { term: 'balance due', means: 'tax still owed after all payments' },
    ],
    homework: {
      deed: 'Build your tax projection sheet and find your projected result',
      how: 'In a free spreadsheet, build your projection: inputs with source notes, AGI, deduction, bracket slices with this year’s real limits, credits with the rule checked, payments, and the result. Test the bracket formulas on a case you can work by hand. Save it with today’s date in the file name.',
      link: 'https://www.irs.gov/filing/federal-income-tax-rates-and-brackets',
    },
  },
  // ───────────────────────── 15 ─────────────────────────
  {
    id: 'acct301-15',
    title: 'Your project: check it and improve it',
    minutes: 13,
    goals: [
      'Check your projection against the source papers and the IRS estimator',
      'Find and fix the errors a reviewer would find',
      'Value two or three legal moves in dollars at your marginal rate',
    ],
    steps: [
      {
        say: 'Step three: check and improve. A projection nobody checked is a guess. Today you review your own as a senior preparer would, then make it better.',
        board: {
          title: 'ACCT 301 · Your Project: Check and Improve',
          lines: [
            'Check: sources, formulas, a second tool',
            'Improve: legal moves, each valued in dollars',
            'Keep a change log: what changed and why',
          ],
        },
      },
      { say: 'Start with the sources. Every input cell should tie to a document: a pay stub, a 1099, a log. Tick each one as you trace it.' },
      {
        say: 'Then run your review list from lessons five and eight. These are the faults that turn up in nearly every first draft.',
        board: {
          title: 'Reviewer’s list',
          lines: [
            'Is every number traced to a source?',
            'Any formula typed over with a number?',
            'Right year’s brackets and standard deduction?',
            'Deduction taken from AGI, not gross?',
            'Effective rate reasonable next to last year?',
          ],
        },
      },
      { say: 'Next, a second tool. Run the IRS Tax Withholding Estimator with the same facts. If your result and its result are close, good.' },
      { say: 'If they differ a lot, do not average them. Find the reason. Usually it is a credit, a missed income item or a wrong figure on one side.' },
      {
        check: {
          ask: 'Your sheet says a $680 refund; the IRS estimator says $90 due. What do you do first?',
          replies: ['Average them: about $295 refund', 'Trust whichever looks better', 'Compare line by line to find what differs, then fix the error', 'Ignore the estimator'],
          right: 2,
          why: 'A gap that size means one side has a wrong input or a missing item. Find it line by line. Averaging two numbers, one of them wrong, gives a third wrong number.',
        },
      },
      {
        say: 'Write each fix in a change log: the date, what was wrong, what you changed. It shows your thinking, and it is what auditors and reviewers expect.',
        board: {
          title: 'A change log',
          lines: [
            'Date · what was wrong · what you changed',
            'Nov 2 · deduction was last year’s · updated from IRS.gov',
            'Nov 2 · tax cell typed over · formula restored',
            'Nov 3 · tied to estimator within $20',
          ],
        },
      },
      { say: 'Then try a what-if. Change one input, a bonus or more side income, and watch the result move. It shows which numbers matter most.' },
      {
        say: 'Now improve. A legal move is valued by what it saves. For a deduction or pre-tax saving, that is the amount times your marginal rate.',
        board: {
          title: 'Legal moves to test',
          lines: [
            'Pre-tax 401(k) or traditional IRA: amount × marginal rate',
            'HSA, if your health plan qualifies',
            'A credit you truly qualify for: full amount',
            'W-4 change: aim the result near zero',
            'Better records for real business costs',
          ],
        },
      },
      { say: 'Look up the Saver’s Credit too. Lower earners who put money in a retirement account may get a credit for part of it. Check the year’s income limits.' },
      {
        check: {
          ask: 'Your marginal rate is 12%. A $2,000 traditional IRA contribution would save about how much tax this year?',
          replies: ['$2,000', '$240', '$120', '$440'],
          right: 1,
          why: '2,000 × 12% = $240. It is a deferral: withdrawals in retirement are taxed. Saving is the reason to do it; the tax cut is the bonus.',
        },
      },
      { say: 'Only list moves you would really make. A move you cannot afford, or one that needs a business you do not have, does not belong in your plan.' },
      { say: 'Mind the limits too. Each account has a yearly contribution cap, and some phase out at higher incomes. Write the limit you checked beside the move.' },
      { say: 'And keep advice in its lane. Which fund to buy inside the account is an investment question, for you or a licensed advisor, not this plan.' },
      {
        lab: {
          title: 'Beatrix reviews your projection',
          at: 1,
          intro: 'Bring your sheet to the great ledgers. Beatrix reviews every projection in the firm. She will go through yours the same way.',
          steps: [
            {
              do: 'Hand over the sheet',
              ask: 'Beatrix clicks the tax cell and sees “2320” typed, not a formula. Why does it matter?',
              replies: ['It does not', 'Change an input and the tax will not update', 'Typed numbers are rounded'],
              right: 1,
              why: 'A typed-over formula freezes the result. Change any income line and the tax stays wrong. She restores the formula.',
            },
            {
              do: 'Check the standard deduction',
              ask: 'The cell holds last year’s amount. What should it hold?',
              replies: ['Last year’s, since it is known', 'This year’s, from the IRS’s published figures', 'Any round number'],
              right: 1,
              why: 'A projection for this year uses this year’s figures. The amount changes every year with inflation.',
            },
            { do: 'Compare with the IRS estimator', see: 'With both fixes, your sheet and the estimator now agree within $20. Beatrix writes “tied to estimator” and the date in the change log.' },
            {
              do: 'Value the IRA move',
              ask: 'At a 12% marginal rate, a $1,500 traditional IRA contribution saves about…',
              replies: ['$180', '$1,500', '$150'],
              right: 0,
              why: '1,500 × 12% = $180 off this year’s tax, and $1,500 more saved for retirement.',
            },
          ],
          record: 'Write your change log: each error found, how you fixed it, and the legal move you will make.',
          after: 'Two small faults found, one move valued. That is a reviewed projection, ready to act on.',
        },
      },
      {
        solve: {
          title: 'What a move is worth',
          prompt: 'Your marginal rate is 22%. You plan to raise your pre-tax 401(k) contributions by $3,000 for the rest of the year. About how much does this year’s tax fall?',
          answer: 660,
          unit: 'dollars',
          accept: ['$660'],
          hints: [
            'A pre-tax contribution lowers taxable income by its full amount.',
            'The saving is the amount times the marginal rate.',
            '3,000 × 0.22.',
          ],
          solution: '3,000 × 22% = $660 less tax this year. If the extra contributions would push you into a lower bracket, check the slice: part might be saved at 12%.',
        },
      },
      { note: { prompt: 'Write your change log and your two or three legal moves, each with its dollar value and the date you will act.', example: 'Fixed: standard deduction was last year’s…' } },
      { pause: 'Questions on reviewing your sheet or valuing a move?' },
    ],
    recap: [
      'Trace every input to a source and run the reviewer’s list before trusting the result.',
      'Check against the IRS Withholding Estimator, and explain any large gap rather than averaging.',
      'Value a deduction or pre-tax saving at your marginal rate; a credit at its full amount.',
      'Keep a change log, and plan only moves you would really make.',
    ],
    words: [
      { term: 'tie out', means: 'to match a number to its source document' },
      { term: 'change log', means: 'a dated list of every fix and why it was made' },
      { term: 'Saver’s Credit', means: 'a credit for lower earners who save for retirement' },
      { term: 'sensitivity', means: 'how much a result moves when one input changes' },
    ],
    homework: {
      deed: 'Review your projection, compare it with the IRS estimator and log the fixes',
      how: 'Run the reviewer’s list on your sheet, tracing every input to a document. Run the IRS Tax Withholding Estimator with the same facts and explain any gap of more than about $100. Fix what is wrong and write a dated change log. Value two or three legal moves in dollars at your marginal rate.',
      link: 'https://www.irs.gov/individuals/tax-withholding-estimator',
    },
  },

  // ───────────────────────── 16 ─────────────────────────
  {
    id: 'acct301-16',
    title: 'Your project: finish it and show it',
    minutes: 13,
    goals: [
      'Write a one-page tax plan with dates and act on it',
      'Present the project safely, without private data',
      'Describe it for a résumé or interview, and choose what to learn next',
    ],
    steps: [
      {
        say: 'Last step: finish and show. Today the projection becomes a one-page plan you act on, and a piece of work you can show an employer.',
        board: {
          title: 'ACCT 301 · Your Project: Finish and Show',
          lines: [
            'Finish: the one-page plan, and act on it',
            'Show: a clean copy with no private data',
            'Next: where this skill can take you',
          ],
        },
      },
      {
        say: 'The plan fits on one page. Someone who never saw your sheet should understand it in a minute.',
        board: {
          title: 'The one-page plan',
          lines: [
            'The bottom line: projected tax and result',
            'The moves: each with its dollar value',
            'The dates: W-4 change, payments, filing',
            'The records: where they are kept',
            'Review date: when you will re-project',
          ],
        },
      },
      { say: 'Then act. A plan that sits in a folder saves nothing. Put each date on your calendar and make the first change this week.' },
      { say: 'If your result was a big refund or a balance due, a new W-4 at work is the usual fix. Change it only after the projection has been checked.' },
      {
        say: 'When you file, free help exists. Know your options before you pay for software you may not need.',
        board: {
          title: 'Filing for free or nearly',
          lines: [
            'IRS Free File: guided software, under an income limit',
            'VITA: free help from IRS-certified volunteers',
            'TCE: free help focused on people 60 and older',
            'Check eligibility on IRS.gov each year',
          ],
        },
      },
      {
        check: {
          ask: 'You want to show your project in a portfolio. What should the shared copy leave out?',
          replies: ['The bracket formulas', 'Your SSN, account numbers and employer IDs', 'The change log', 'The legal moves'],
          right: 1,
          why: 'Keep the method, formulas, log and plan: they show your skill. Remove anything a thief could use. Replace real figures with round ones if you prefer.',
        },
      },
      { say: 'For the shared copy, many people swap their real numbers for a made-up household of the same shape. The skill shows just the same.' },
      { say: 'Now name it. On a résumé, one line with a verb, a tool and a result. In an interview, a short story: the task, what you did, what happened.' },
      {
        say: 'Here are lines that are true of this project. Keep the numbers real for your own version.',
        board: {
          title: 'Saying it on a résumé',
          lines: [
            'Built a personal tax projection model in a spreadsheet',
            'Tied every input to source documents; kept a change log',
            'Checked it against the IRS Withholding Estimator',
            'Planned legal moves worth about $X a year',
          ],
        },
      },
      {
        check: {
          ask: 'Which résumé line is strongest?',
          replies: ['Did my taxes', 'Good with numbers', 'Built a tax projection in a spreadsheet and found $660 of legal savings', 'Interested in tax'],
          right: 2,
          why: 'It names what you built, the tool and a result in dollars. The others say nothing an employer can check or picture.',
        },
      },
      { say: 'What next? Volunteering with VITA is the best first step. The IRS trains and certifies volunteers for free, online, and you help real families file.' },
      { say: 'For a career, the enrolled agent exam, three parts, licenses you to represent taxpayers before the IRS. The CPA exam covers tax in its REG section.' },
      { say: 'And in this hall, Auditing comes next. Tax asks what the law requires; auditing asks whether the numbers can be trusted.' },
      { say: 'Whatever you choose, re-run this projection every fall. Each year it takes less time, and each year it saves you a surprise in April.' },
      {
        solve: {
          title: 'The plan’s new bottom line',
          prompt: 'Your checked projection showed a $680 refund at a 12% marginal rate. You add one move: a $2,000 traditional IRA contribution. What is the new projected refund?',
          answer: 920,
          unit: 'dollars',
          accept: ['$920'],
          hints: [
            'First value the move: 2,000 × 12%.',
            'It saves $240 of tax, and withholding is unchanged.',
            '680 + 240.',
          ],
          solution: 'The IRA saves 2,000 × 12% = 240 of tax. Payments stay the same, so the refund grows by 240: 680 + 240 = $920. A W-4 change could then bring it nearer zero.',
        },
      },
      {
        code: {
          title: 'Your project in one paragraph',
          kind: 'write',
          prompt: 'Write a portfolio summary of your project in one or two paragraphs (50 to 140 words): what you built, how you checked it, what you found, and one dollar figure. Include no private numbers such as an SSN.',
          starter: 'I did my taxes.',
          tests: [
            { name: 'Names the projection', uses: 'projection', flags: 'i' },
            { name: 'Says how it was checked', uses: 'check|review|estimator|tied', flags: 'i' },
            { name: 'Gives a dollar figure', uses: '\\$\\d' },
            { name: 'Names a legal move', uses: 'IRA|401\\(k\\)|HSA|W-4|credit', flags: 'i' },
            { name: 'No Social Security number', lacks: '\\d{3}-\\d{2}-\\d{4}' },
            { name: '50 to 140 words', words: [50, 140] },
            { name: 'One or two paragraphs', paragraphs: [1, 2] },
          ],
          hints: [
            'Start with what you built: a tax projection for one year, in a spreadsheet.',
            'Then how you checked it (sources, the IRS Withholding Estimator) and what you fixed.',
            'End with the result and one move in dollars: a $2,000 IRA saving $240, for example.',
          ],
          solution: 'I built a one-year federal tax projection in a spreadsheet, following the order of Form 1040, with every input tied to a source document. I tested the bracket formulas on a known case and checked the result against the IRS Tax Withholding Estimator, fixing two errors along the way and recording them in a change log.\n\nThe projection showed a refund of about $680. I then valued legal moves at my marginal rate and chose a $2,000 traditional IRA contribution, which saves about $240 this year. The final one-page plan lists each action with its date.',
          review: 'Is it concrete: a tool, a check and a dollar result? Is it honest about what was done? Is there no private data?',
          after: 'That paragraph is ready for a portfolio, a cover letter or the first answer in an interview.',
        },
      },
      { explain: { ask: 'In your own words: tell an interviewer about your tax project in four or five sentences.', look: ['projection', 'spreadsheet', 'checked', 'estimator', 'saved', 'plan'], model: 'I projected my own tax for the year in a spreadsheet built on the 1040’s order. I tied every number to a document and checked the result against the IRS estimator, which caught two errors. Then I valued legal moves at my marginal rate and chose one worth about $240. I turned it into a one-page plan with dates and acted on it.' } },
      { pause: 'Any last questions on the project, filing, or where to go from here?' },
    ],
    recap: [
      'Finish with a one-page plan: the result, the moves in dollars, the dates, the records, a review date.',
      'Act on it: calendar the dates, and change the W-4 only after checking.',
      'Show a clean copy with no private data; name it with a verb, a tool and a result.',
      'Next steps: VITA volunteering, the enrolled agent exam, the CPA exam, and Auditing.',
    ],
    words: [
      { term: 'VITA', means: 'Volunteer Income Tax Assistance: free return help from IRS-certified volunteers' },
      { term: 'IRS Free File', means: 'free guided tax software offered through the IRS under an income limit' },
      { term: 'redact', means: 'to remove private details from a document before sharing it' },
      { term: 'REG', means: 'the CPA exam section that covers federal taxation and business law' },
    ],
    homework: {
      deed: 'Finish your one-page tax plan, act on its first step and save a shareable copy',
      how: 'Write your one-page plan: the projected result, two or three moves with dollar values, the dates, where records are kept and a review date. Put the dates on your calendar and take the first action this week. Make a redacted copy for a portfolio and write one résumé line. If you are curious, read about volunteering with VITA.',
      link: 'https://www.irs.gov/individuals/irs-tax-volunteers',
    },
  },
];

export const EXAM = [
  {
    ask: 'Taxable income is $30,000. Practice brackets: 10% to $10,000, 12% from $10,000 to $40,000. What is the tax?',
    replies: [
      '$3,400',
      '$3,000',
      '$3,600',
      '$3,700',
    ],
    right: 0,
    why: 'First $10,000 at 10% is $1,000. The next $20,000 at 12% is $2,400. Total $3,400. Applying one rate to the whole amount would be a mistake.',
  },
  {
    ask: 'Which of these is generally NOT included in your gross income?',
    replies: [
      'Bank interest',
      'Tips from waiting tables',
      'Profit from a weekend side business',
      'A graduation gift from an aunt',
    ],
    right: 3,
    why: 'A gift is excluded from the person who receives it. Interest, tips and side-business profit are all taxable, with or without a form.',
  },
  {
    ask: 'You sell a stock held for 8 months at a profit. How is the gain taxed?',
    replies: [
      'It is not taxed until you spend the money',
      'At the lower long-term rates',
      'Like ordinary income, as a short-term gain',
      'It is excluded by law',
    ],
    right: 2,
    why: 'Held a year or less is short-term and taxed like wages. Holding more than a year gets the lower long-term rates.',
  },
  {
    ask: 'A taxpayer at a 24% marginal rate has a choice: a $1,000 deduction or a $300 credit. Which saves more tax?',
    replies: [
      'The deduction: $1,000 beats $300',
      'The credit: $300 beats $240',
      'They save the same',
      'Neither has any effect on tax',
    ],
    right: 1,
    why: 'The deduction saves 24% × 1,000 = $240. The credit saves its full $300. A credit is dollar for dollar; a deduction is only a share.',
  },
  {
    ask: 'A freelancer nets $100,000 and owes about $14,130 in SE tax. Why so much?',
    replies: [
      'Freelancers pay income tax twice',
      'It is a penalty for not having an employer',
      'It replaces income tax for the self-employed',
      'They pay both the employee and employer halves of Social Security and Medicare',
    ],
    right: 3,
    why: 'SE tax is 15.3%, both halves of Social Security and Medicare, on 92.35% of net earnings. It is in addition to income tax.',
  },
  {
    ask: 'Two friends form an LLC and make no tax election. How is it taxed by default?',
    replies: [
      'As a C corporation at 21%',
      'As a sole proprietorship',
      'As a partnership, with a K-1 for each owner',
      'No one owes tax on its profit',
    ],
    right: 2,
    why: 'A multi-member LLC is a partnership by default: it files Form 1065 and the owners pay tax on their K-1 shares.',
  },
  {
    ask: 'A C corporation earns $100,000, pays the 21% federal rate and distributes the rest as a dividend. What is the main tax drawback?',
    replies: [
      'The profit is taxed at the company and again as a dividend',
      'Owners pay self-employment tax on all profit',
      'It cannot have more than 100 shareholders',
      'The corporation cannot deduct salaries',
    ],
    right: 0,
    why: 'Double taxation: the company pays 21%, then the shareholder pays tax on the dividend. The 100-shareholder limit belongs to S corporations.',
  },
  {
    ask: 'An S corporation owner works full time but takes a $5,000 salary and $95,000 in distributions to avoid payroll tax. What is the problem?',
    replies: [
      'Nothing; distributions are always tax-free',
      'S corporations may not pay salaries',
      'The salary must be reasonable, and the IRS can reclassify the distributions',
      'It is only a problem for partnerships',
    ],
    right: 2,
    why: 'An owner who works must be paid a reasonable salary. A token salary is a known audit target, and the IRS can treat part of the distributions as wages.',
  },
  {
    ask: 'An investor sells a losing stock and buys the same stock back after 10 days. What happens to the loss?',
    replies: [
      'It is deducted fully this year',
      'It is disallowed for now by the wash-sale rule',
      'It becomes a tax credit',
      'It is taxed as income',
    ],
    right: 1,
    why: 'Buying the same security within 30 days before or after the sale triggers the wash-sale rule, and the loss is postponed.',
  },
  {
    ask: 'Which action is tax evasion rather than avoidance?',
    replies: [
      'Contributing to a traditional 401(k)',
      'Choosing the larger of the standard or itemized deduction',
      'Holding an investment past a year before selling',
      'Leaving $8,000 of cash income off a return on purpose',
    ],
    right: 3,
    why: 'Willfully leaving taxable income off a return is evasion. The other three are legal uses of the rules as written.',
  },
  {
    ask: 'Ella is unmarried, pays all the costs of her home, and her 10-year-old son lives with her all year. Which filing status usually fits?',
    replies: ['Head of household', 'Single', 'Married filing separately', 'Qualifying surviving spouse'],
    right: 0,
    why: 'Unmarried, paying over half the cost of the home, with a qualifying child living there: head of household, with wider brackets and a bigger standard deduction than single.',
  },
  {
    ask: 'Ty bought shares for $2,000 and later reinvested $300 of dividends in more shares. He sells everything for $3,000, no fees. What is his gain?',
    replies: ['$1,000', '$700', '$1,300', '$300'],
    right: 1,
    why: 'Reinvested dividends were taxed already and add to basis: 2,000 + 300 = 2,300. Gain = 3,000 − 2,300 = $700. Leaving them out would tax the $300 twice.',
  },
  {
    ask: 'A single investor has a net capital loss of $8,000 this year and no gains. What happens to it?',
    replies: ['All $8,000 is deducted this year', 'It is lost for good', '$3,000 reduces other income; $5,000 carries forward', '$8,000 becomes a credit'],
    right: 2,
    why: 'Up to $3,000 of net capital loss a year offsets other income. The rest carries forward to later years, with no end date.',
  },
  {
    ask: 'A freelance designer drives from home to a client’s office and back, 30 miles in all. Her home is her main place of business. How is the trip treated?',
    replies: ['Commuting, never deductible', 'Deductible only if she has a 1099', 'Half deductible', 'Business mileage, deductible at the IRS rate'],
    right: 3,
    why: 'Travel from a home that is the main place of business to a client is business travel. Commuting to a regular workplace is what is never deductible.',
  },
  {
    ask: 'Last year Noor’s total tax was $8,000 on AGI of $95,000. This year she expects $12,000 of tax. What total estimated payments meet the safe harbor?',
    replies: ['$12,000', '$8,000', '$10,800', '$8,800'],
    right: 1,
    why: 'The smaller of 90% of this year (10,800) or 100% of last year (8,000). Her AGI was under $150,000, so the 110% rule does not apply: $8,000.',
  },
  {
    ask: 'A new client emails you a photo of her Social Security card. What should a preparer do?',
    replies: ['Save it to the secure file, delete the email, and send her the secure portal link', 'Reply asking for her bank PIN too', 'Forward it to a coworker for safekeeping', 'Print it and leave it on the desk'],
    right: 0,
    why: 'Plain email is not secure. Preparers must protect client data: move it into the protected file, clear it from email, and use a secure portal from then on.',
  },
  {
    ask: 'A client gets a CP2000 notice proposing tax on a stock sale she left off her return. Her broker did not report her basis. What is the best response?',
    replies: ['Ignore it; it is only a proposal', 'Pay the full amount at once', 'File next year’s return early', 'Answer by the date, partly agreeing, with proof of her basis'],
    right: 3,
    why: 'She did leave off the sale, but the IRS treated all proceeds as gain. Answering on time with her purchase records cuts the tax to the real gain.',
  },
  {
    ask: 'Which of these is a sign that an “IRS” contact is a scam?',
    replies: ['A letter that names a notice number', 'A notice that also shows in your IRS online account', 'A text demanding payment today in gift cards', 'A letter giving 30 days to respond'],
    right: 2,
    why: 'The IRS starts contact by mail and never demands gift cards, wire transfers or crypto, or threatens arrest. The other three describe real notices.',
  },
  {
    ask: 'A bakery’s helpers work set shifts, in the bakery, with its ovens and recipes, with no end date. How are they likely classified?',
    replies: ['Independent contractors, if their contract says so', 'Employees, because the business controls the work', 'Partners in the bakery', 'Contractors, if paid weekly'],
    right: 1,
    why: 'Classification follows the facts of control, not the label. The business sets how, when and where they work and supplies everything: employees.',
  },
  {
    ask: 'You test your projection sheet’s bracket formulas on taxable income of $50,000, where the right tax is known to be $6,800. Why?',
    replies: ['A formula that gives the known answer can be trusted on new inputs', 'The IRS requires a test case', 'It sets the marginal rate', 'It annualizes the pay stub'],
    right: 0,
    why: 'Testing on a case with a known answer is how professionals catch formula errors before they spoil every result that uses them.',
  },
];
