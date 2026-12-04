// ACCT 301 — Taxation. Professor Imelda Strzelecki, the Balance Room, in the Counting House.
// Four lessons and the final test; the shape is written at the top of ./index.js.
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
];
